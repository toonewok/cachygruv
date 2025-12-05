#version 300 es
precision highp float;

uniform vec2 resolution;
uniform float time;
in vec2 v_texcoord;
out vec4 FragColor;

#define BG_COLOR vec3(0.0, 0.0, 0.0)
#define CONTOUR_COLOR vec3(219.0/255.0, 198.0/255.0, 110.0/255.0)

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
    vec2 uv = v_texcoord * 20.0;
    uv.x *= resolution.x / resolution.y;
    
    // Убрана анимация движения - сетка остается статичной
    vec2 grid = floor(uv);
    float noise = hash(grid * 0.37);
    
    // Пульсация остается, но без смещения позиции
    float pulse = sin(time * 3.0 + noise * 6.283) * 0.5 + 0.5;
    
    // Контуры ячеек (только границы сетки)
    vec2 f = fract(uv);
    float border = step(0.85, f.x) + step(0.85, f.y);
    border += step(f.x, 0.1) + step(f.y, 0.1);
    
    // Комбинируем пульсацию и границы
    float pattern = max(border, step(0.7, pulse));
    pattern = clamp(pattern, 0.0, 1.0);
    
    vec3 color = mix(BG_COLOR, CONTOUR_COLOR, pattern);
    FragColor = vec4(color, 1.0);
}

