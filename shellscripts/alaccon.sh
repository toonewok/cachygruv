
convert_alac()
{
	for f in *.m4a; do ffmpeg -i "$f" "${f%.m4a}.flac"; sngcnt=$((sngcnt + 1)); rm "$f"; done;
}






musicdir=$HOME/Music
m4adirs=$(find "$musicdir" -type f -name "*.m4a" -exec dirname {} \;)
m4adirs=$(printf "%s\n" "$m4adirs" | sort -u)
sngcnt=0
while IFS= read -r dir; do

	cd "$dir"
	convert_alac

done <<< "$m4adirs"
echo done.....number of tracks converted - $sngcnt
