#!/bin/zsh
# All pictures: three lanes of 4-second hardware-encoded segments, then joined. Re-run to resume; "fresh" starts over.
set -e; cd "$(dirname "$0")"; D=../segments
[[ "$1" == fresh ]] && rm -rf $D
pids=(); for l in 0 1 2; do ( for i in {1..12}; do node render.mjs fast $D $l 3 60 && exit 0; done; exit 1 ) & pids+=($!); done; for p in $pids; do wait $p; done
FF=$(python3 -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())")
[[ -z $(ls $D | grep part) ]]; cat $D/*.h264 | $FF -v error -y -r 60 -f h264 -i - -c copy -video_track_timescale 60000 ../picture.mp4
