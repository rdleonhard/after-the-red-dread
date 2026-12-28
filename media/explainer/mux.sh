#!/bin/zsh
# Picture + mix, levelled for online video (about -15 LUFS, peaks under -1 dB)
set -e; cd "$(dirname "$0")"
FF=$(python3 -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())")
I=$($FF -hide_banner -nostats -i ../mix.wav -af ebur128 -f null - 2>&1 | awk '/I:/{v=$2}END{print v}')
G=$(python3 -c "print(round(-15-($I),2))")
$FF -v error -y -i ../picture.mp4 -i ../mix.wav -map 0:v -map 1:a -c:v libx264 -preset faster -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -af "volume=${G}dB,aresample=176400,alimiter=limit=0.84:attack=3:release=60:level=disabled,aresample=48000" -c:a aac -b:a 256k -movflags +faststart -metadata title="The Layers of the Dread" -shortest ../../the-layers-of-the-dread.mp4
