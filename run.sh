#!/usr/bin/env bash
# Weekly "3 new AI tools" video. Stops at the first failure and names the step.
#
#   bash run.sh stills   media + voice + a contact sheet to LOOK AT (about 20 s)
#   bash run.sh          everything, ending in out/upload.mp4
#
# The voice is reused while the script is unchanged, so re-running is free.
# Nothing here publishes anything. Posting goes straight to Buffer (README.md).
set -uo pipefail
cd "$(dirname "$0")"
N="node --experimental-strip-types --no-warnings"
step () { echo "=== $1"; shift; "$@" || { echo "PIPELINE FAILED: $*"; exit 1; }; }

[ -d node_modules ] || { echo "PIPELINE FAILED: run npm install first"; exit 1; }
step "media"     $N scripts/media.mjs
step "voiceover" $N scripts/tts.mjs
step "voice check" bash scripts/verify_audio.sh public/voiceover.mp3
step "typecheck" npx tsc --noEmit
step "stills"    $N scripts/render.mjs stills
[ "${1:-}" = "stills" ] && exit 0
step "render"    $N scripts/render.mjs video
step "audio check" bash scripts/verify_mux.sh out/upload.mp4
step "captions"  $N scripts/captions.mjs
ls -lh out/FINAL.mp4 out/upload.mp4
