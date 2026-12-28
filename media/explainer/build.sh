#!/bin/zsh
# Rebuild the film: voice -> cues -> score -> pictures -> final file. Needs macOS, Chrome, Node, python3 + numpy + imageio-ffmpeg.
set -e; cd "$(dirname "$0")"
python3 make_voice.py | head -1; node sfx.mjs; python3 make_mix.py &
./picture.sh fresh
wait
./mux.sh
python3 srt.py; python3 check_rules.py | tail -1
