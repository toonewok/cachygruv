#version 300 es
precision highp float;

//
// ────────────────────────
//   Input / Output
// ────────────────────────
//
in highp vec2 v_texcoord;
in highp vec3 v_pos;

out vec4 fragColor;

//
// ────────────────────────
//   Uniforms
// ────────────────────────
//
uniform sampler2D tex;
uniform float time;

//
// ────────────────────────
//   Tunables
// ────────────────────────
//
#define BORDER_COLOR        vec4(0.0, 0.0, 0.0, 1.0)
#define BORDER_SIZE         0.007
#define BORDER_RADIUS       0.008

#define SAMPLING_RADIUS     1.4
#define NOISE_THRESHOLD     0.04
#define DENOISE_INTENSITY   0.1
#define SUPERSAMPLING_SAMPLES 1.0

#define HDR_BRIGHTNESS      1.2
#define HDR_CONTRAST        1.3
#define HDR_SATURATION      1.3
#define HDR_BLOOM           0.1

#define DISTORTION_AMOUNT   0.003
#define VIGNETTE_RADIUS     0.95

//
// ────────────────────────
//   Randomness helpers
// ────────────────────────
//
float rand(vec2 co) {
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

vec3 rand3(vec2 co) {
    return vec3(rand(co + 0.1), rand(co + 0.2), rand(co + 0.3));
}

//
// ────────────────────────
//   Barrel distortion
// ────────────────────────
//
vec2 applyBarrelDistortion(vec2 uv, float amount) {
    vec2 center = vec2(0.5);
    vec2 offset = uv - center;
    float dist = length(offset);
    offset *= 1.0 + amount * dist * dist;
    return center + offset;
}

//
// ────────────────────────
//   Bilateral filter (simplified)
// ────────────────────────
//
vec3 applyBilateralFilter(vec2 uv, float radius) {
    float weights[9];
    vec2 offsets[9];
    float sigma_spatial = radius;
    float sigma_color = 0.1;

    int i = 0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 offset = vec2(float(x), float(y)) * radius;
            offsets[i] = offset;
            float dist2 = dot(offset, offset);
            weights[i] = exp(-dist2 / (2.0 * sigma_spatial * sigma_spatial));
            i++;
        }
    }

    vec3 center = texture(tex, uv).rgb;
    vec3 sum = vec3(0.0);
    float total = 0.0;

    for (int j = 0; j < 9; j++) {
        vec3 sample = texture(tex, uv + offsets[j]).rgb;
        float color_diff = length(sample - center);
        float color_weight = exp(-color_diff * color_diff / (2.0 * sigma_color * sigma_color));
        float w = weights[j] * color_weight;
        sum += sample * w;
        total += w;
    }

    return sum / total;
}

//
// ────────────────────────
//   Supersampling + denoise
// ────────────────────────
//
vec4 supersample(vec2 uv, float sampleRadius, float noiseThreshold, float denoiseIntensity) {
    vec4 color = texture(tex, uv);
    vec3 noise = rand3(uv + time);
    vec4 noisy = color + vec4(noise * noiseThreshold, 0.0);
    vec4 smooth = vec4(applyBilateralFilter(uv, sampleRadius), color.a);
    return mix(noisy, smooth, denoiseIntensity);
}

//
// ────────────────────────
//   Fake HDR effect
// ────────────────────────
//
vec4 applyFakeHDREffect(vec4 color, float brightness, float contrast, float saturation, float bloom) {
    vec3 c = color.rgb * brightness;
    c = (c - 0.5) * contrast + 0.5;
    float luma = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(vec3(luma), c, saturation);
    c += bloom * vec3(0.8, 0.8, 0.8);
    return vec4(c, color.a);
}

//
// ────────────────────────
//   Adaptive sharpen
// ────────────────────────
//
vec4 applyAdaptiveSharpen(vec2 uv, vec4 color) {
    vec3 base = texture(tex, uv).rgb;
    vec3 blurred = applyBilateralFilter(uv, 1.0);
    vec3 sharpened = mix(blurred, base, 1.5);
    return vec4(sharpened, color.a);
}

//
// ────────────────────────
//   Phosphor glow (blur blend)
// ────────────────────────
//
vec4 applyPhosphorGlow(vec2 uv, vec4 color) {
    vec3 blurred = applyBilateralFilter(uv, 0.01);
    return vec4(mix(color.rgb, blurred, 0.5), color.a);
}

//
// ────────────────────────
//   Chromatic aberration
// ────────────────────────
//
vec4 applyChromaticAberration(vec2 uv, vec4 color) {
    vec2 offset = uv - 0.5;
    vec2 redOffset  =  offset * DISTORTION_AMOUNT;
    vec2 blueOffset = -offset * DISTORTION_AMOUNT;

    float r = texture(tex, uv + redOffset).r;
    float g = texture(tex, uv).g;
    float b = texture(tex, uv + blueOffset).b;

    return vec4(r, g, b, color.a);
}

//
// ────────────────────────
//   Scanlines
// ────────────────────────
//
vec4 applyScanlines(vec2 uv, vec4 color) {
    float scan = sin(uv.y * 1080.0) * 0.08;
    color.rgb -= scan;
    return color;
}

//
// ────────────────────────
//   Border
// ────────────────────────
//
vec4 applyBorder(vec2 tc, vec4 color, float borderSize, vec4 borderColor) {
    float dist_x = min(tc.x, 1.0 - tc.x);
    float dist_y = min(tc.y, 1.0 - tc.y);
    float dist = min(dist_x, dist_y);
    float borderFactor = smoothstep(0.0, borderSize, dist);
    borderFactor = 1.0 - borderFactor;          // 1 at edge, 0 inside
    return mix(color, borderColor, borderFactor);
}

//
// ────────────────────────
//   Glare reduction
// ────────────────────────
//
vec4 reduceGlare(vec4 color) {
    vec3 c = color.rgb;
    c = pow(c, vec3(1.2));
    c = mix(c, pow(c, vec3(0.8)), 0.2);
    return vec4(c, color.a);
}

//
// ────────────────────────
//   Vignette (darken edges)
// ────────────────────────
//
vec4 applyVignette(vec4 color) {
    vec2 center = vec2(0.5);
    float radius = VIGNETTE_RADIUS;
    float softness = 0.5;

    float dist = length(v_texcoord - center);
    float vign = smoothstep(radius, radius - radius * softness, dist);
    float strength = 0.7;

    vec3 outRgb = mix(color.rgb, vec3(0.0), vign * strength);
    return vec4(outRgb, color.a);
}

//
// ────────────────────────
//   Color correction (gamma)
// ────────────────────────
//
vec4 applyColorCorrection(vec4 color) {
    return pow(color, vec4(1.0 / 2.2));
}

//
// ────────────────────────
//   Main
// ────────────────────────
//
void main() {
    vec2 tc_no_dist = v_texcoord;
    vec2 tc = applyBarrelDistortion(tc_no_dist, DISTORTION_AMOUNT);

    vec4 color = supersample(tc, SAMPLING_RADIUS, NOISE_THRESHOLD, DENOISE_INTENSITY);
    color = applyAdaptiveSharpen(tc, color);
    color = applyPhosphorGlow(tc, color);
    color = reduceGlare(color);

    color = mix(applyFakeHDREffect(color, HDR_BRIGHTNESS, HDR_CONTRAST, HDR_SATURATION, HDR_BLOOM),
                color, 0.5);

    color = applyColorCorrection(color);
    color /= SUPERSAMPLING_SAMPLES;

    color = mix(applyChromaticAberration(tc, color), color, 0.25);
    color = mix(color, applyVignette(color), 0.37);

    color = applyBorder(tc_no_dist, color, 1.0 - BORDER_SIZE * BORDER_RADIUS, BORDER_COLOR);
    color = mix(applyBorder(tc, color, BORDER_SIZE, BORDER_COLOR), color, 0.05);
    color = applyScanlines(tc, color);

    fragColor = vec4(color.rgb, 1.0);
}

