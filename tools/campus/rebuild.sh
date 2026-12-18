#!/usr/bin/env bash
# Run once from a new private directory. Does not install into the repository
# or replace docs/campus, the previous delivery, a release or a saved game.
set -euo pipefail
cd "$(dirname "$0")/../.."
S=tools/campus
mode=${1:-play}
case "$mode" in play|check|full) ;; *) echo "Usage: $0 [play|check|full]" >&2;exit 2;; esac
raw="$PWD/art/campus/hero-inputs.zip"
export O99_BODIES="${O99_BODIES:-$raw}"
audio="${O99_AUDIO:-$PWD/.runtime/portraits-20261213/deliverables/Office99-audio.zip}"
[[ -f "$O99_BODIES" ]] || { echo "Missing model archive: $O99_BODIES" >&2;exit 1; }
if [[ "$mode" == full ]]; then
  [[ -f "$audio" ]] || { echo "Missing audio archive: $audio" >&2;exit 1; }
  for program in uv ffmpeg ffprobe python3; do command -v "$program" >/dev/null;done
fi
B=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}
G=${GODOT:-/Applications/Godot.app/Contents/MacOS/Godot}
[[ -x "$B" && -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ]]
node -e 'require("node:assert")(+process.versions.node.split(".")[0]>=22)'
if [[ -n "${CAMPUS_DIR:-}" ]]; then
  mkdir "$CAMPUS_DIR" || { echo 'Set CAMPUS_DIR to a new path.' >&2;exit 1; }
  D=$(cd "$CAMPUS_DIR" && pwd -P)
else
  mkdir -p .runtime
  D=$(mktemp -d "$PWD/.runtime/office99-rebuild.XXXXXXXX")
fi
export CAMPUS_DIR="$D" PYTHONDONTWRITEBYTECODE=1
unset REPLAY_TOUCH SHOTS SELECTION FRAMES STAGES REV REPORT TEST_ACTOR CAMPUS_SOFTWARE CAMPUS_CPU
W="$D/work"
mkdir -p "$D"/{deliverables,logs,evidence} "$W"/{core,browser,gdhome}
stamp(){ printf '%s %s\n' "$(date -u +%FT%TZ)" "$*" | tee -a "$D/logs/progress.log"; }
trap 'stamp "failed at line $LINENO (exit $?)"' ERR
exec > >(tee "$D/logs/session.log") 2>&1
stamp "$mode pid=$$ output=$D"
cp "$S"/package*.json "$W/core/"
cp tools/lineup/browser/package*.json "$W/browser/"
for env in core browser; do
  npm --prefix "$W/$env" ci --ignore-scripts --no-audit --no-fund --prefer-offline
done
blender(){ HOME="$W/gdhome" "$B" -b --factory-startup -t 5 --python-exit-code 2 --python "$S/$1.py"; }
run(){ stamp "$1"; node "$S/$1.mjs" "${@:2}"; }
stamp 'Blender: workshop'
blender workshop
run pack
run icons
run build
run phone --check
run check-play
run test-pointer
stamp "playable $D/deliverables/Office99-campus.html"
if [[ "$mode" == play ]];then exit 0;fi
run test-formation
run test-aggro
run siege
run season 32 2400
unset MOTION_SOURCE MOTION_LABEL MOTION_BASELINE
for check in qa test-district test-river test-river-poses test-continuity test-atlas test-player-jungle test-openers test-transfer test-passages test-visibility test-garden test-terrain test-league-routes test-league test-league-terrain test-motion test-cadence plates interface test-exhibits test-closeup test-impact adaptive soak budget benchmark stress;do run "$check";done
CAMPUS_CPU=4 run stress
CAMPUS_SOFTWARE=1 run soft
stamp 'tests completed'
if [[ "$mode" == check ]];then exit 0;fi
run fabrication
stamp 'Blender: map assembly and verification'
blender scene
blender scene_check
stamp 'Godot: verify and capture'
godot(){ HOME="$W/gdhome" CAMPUS_PROOF="$D/evidence" "$G" --path "$W/sources/Godot" "$@"; }
godot --headless --quit-after 55 -- --verify | tee "$D/logs/godot-proof.log"
grep -q 'GARDEN_OK' "$D/logs/godot-proof.log"
godot --disable-vsync --single-window --audio-driver Dummy --quit-after 100 --resolution 1024x620 -- --plates | tee "$D/logs/godot-pictures.log"
grep -q 'GARDEN_PLATES_OK' "$D/logs/godot-pictures.log"
python3 "$S/archive.py"
stamp 'Audio: verify inputs'
mkdir "$W/tracks"
unzip -q "$audio" 'fx/*.flac' 'stems/*.flac' 'masters/score.flac' solo-cues.csv SHA256SUMS -d "$W/tracks"
(
 cd "$W/tracks"
 grep -E '  ((fx|stems)/.*\.flac|masters/score\.flac|solo-cues\.csv)$' SHA256SUMS | shasum -a 256 -c -
)
uv venv --python 3.12 "$W/audioenv"
uv pip install --python "$W/audioenv/bin/python" -r "$S/audio-versions.txt"
export LINEUP_DELIVERY="$D/deliverables"
for tape in crew tour repair pairs live;do
 stamp "Film $tape"
 run filming "$tape"
 "$W/audioenv/bin/python" "$S/audio.py" "$tape"
 bash "$S/mux.sh" "$tape"
done
run replay
run field-audit district
run field-report
run test-field
run gallery
run test-gallery
(cd "$D/deliverables" && shasum -a 256 Office99-* index.html > SHA256SUMS && shasum -a 256 -c SHA256SUMS)
stamp "done $D/deliverables/index.html"
