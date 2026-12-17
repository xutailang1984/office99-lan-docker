#!/bin/sh
# Run from the repo root. The default check never fetches assets or rebuilds a release.
set -eu
step="${1:-check}"
if [ "$step" = check ]; then
    node tools/moba/sync-guide.mjs --check
    node tools/lineup/pace.mjs --check
    node tools/lineup/verify.mjs --check
    node tools/lineup/document.mjs --check
    node tools/lineup/duel.mjs
    exit 0
fi
: "${LINEUP_DEPS:?Set LINEUP_DEPS to a dedicated directory under .runtime}"
export NODE_PATH="$LINEUP_DEPS/node_modules"
export LINEUP_GEOMETRY="${LINEUP_GEOMETRY:-$LINEUP_DEPS/geometry}"
export LINEUP_OUTPUT="${LINEUP_OUTPUT:-$LINEUP_DEPS/../metrics}"
export LINEUP_DELIVERY="${LINEUP_DELIVERY:-$LINEUP_DEPS/../deliverables}"
export LINEUP_BROWSER="${LINEUP_BROWSER:-$LINEUP_DEPS/../browser}"
export CHROME_BIN="${CHROME_BIN:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
export PYTHONDONTWRITEBYTECODE=1
mkdir -p "$LINEUP_OUTPUT" "$LINEUP_DELIVERY"
PYTHON="${LINEUP_PYTHON:-$LINEUP_DEPS/venv/bin/python}"
GODOT="${GODOT:-/Applications/Godot.app/Contents/MacOS/Godot}"
BLENDER="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}"
case "$step" in
    models)
        for tier in studio light; do
            OFFICE99_VOX_OUT="$LINEUP_GEOMETRY/$tier" OFFICE99_TIER="$tier" \
                "$BLENDER" --background --factory-startup --threads 4 --python-exit-code 2 --python tools/lineup/blender.py
        done
        node tools/lineup/pack.mjs
        sh tools/lineup/build.sh motion
        ;;
    control)
        # Rebuild the new faces on the body grid. Never overwrite the playable assets.
        export OFFICE99_FACE_CONTROL=1 LINEUP_GEOMETRY="$LINEUP_DEPS/control"
        OFFICE99_VOX_OUT="$LINEUP_GEOMETRY/studio" OFFICE99_TIER=studio \
            "$BLENDER" --background --factory-startup --threads 4 --python-exit-code 2 --python tools/lineup/blender.py
        node tools/lineup/pack.mjs
        ;;
    motion)
        "$NODE_PATH/.bin/esbuild" tools/lineup/animate.js --bundle --platform=node --format=esm --target=node22 --outfile="$LINEUP_DEPS/animate.mjs"
        node "$LINEUP_DEPS/animate.mjs"
        ;;
    stage)
        cp "$NODE_PATH/three/LICENSE" docs/lineup/assets/THREE-LICENSE.txt
        "$NODE_PATH/.bin/esbuild" tools/lineup/stage.js --bundle --platform=browser --format=iife --target=es2021 --minify --legal-comments=inline --outfile=docs/lineup/assets/stage.js
        ;;
    sound)
        export OPENBLAS_NUM_THREADS=1 VECLIB_MAXIMUM_THREADS=1
        for task in score effects spotlight; do
            "$PYTHON" -u "tools/lineup/sound/$task.py"
        done
        cp "$LINEUP_DEPS/audio/print/score.mp3" "$LINEUP_DELIVERY/Office99-theme.mp3"
        ffmpeg -v error -y -i "$LINEUP_DEPS/audio/print/reel.wav" -c:a aac -b:a 320k -movflags +faststart \
            -metadata title='Office99 · 九点的天台与同路连招' "$LINEUP_DELIVERY/Office99-mix.m4a"
        ;;
    html)
        node tools/lineup/pace.mjs
        node tools/lineup/verify.mjs
        node tools/lineup/document.mjs
        node tools/lineup/standalone.mjs
        ;;
    posters)
        node tools/lineup/posters.mjs
        ;;
    films)
        node tools/lineup/reel.mjs
        node tools/lineup/reel.mjs --solo
        ;;
    viewer)
        "$PYTHON" tools/lineup/viewer_prepare.py
        mkdir -p "$LINEUP_DEPS/godot"
        HOME="$LINEUP_DEPS/godot" "$GODOT" --headless --path "$LINEUP_DEPS/viewer" --log-file "$LINEUP_OUTPUT/viewer.log" --quit-after 300 -- --verify
        grep -q 'VERIFIED clips=40 tracks=64 markers=392 paired_frames=160' "$LINEUP_OUTPUT/viewer.log"
        if grep -q 'ERROR:' "$LINEUP_OUTPUT/viewer.log"; then exit 1; fi
        ;;
    godot-check)
        mkdir -p "$LINEUP_DEPS/godot"
        printf 'config_version=5\n[application]\nconfig/name="Office99Review"\n' > "$LINEUP_DEPS/godot/project.godot"
        for check in godot_check motion_check; do
            HOME="$LINEUP_DEPS/godot" "$GODOT" --headless --path "$LINEUP_DEPS/godot" --log-file "$LINEUP_OUTPUT/$check.log" \
                --script "$PWD/tools/lineup/$check.gd" -- "$LINEUP_GEOMETRY"
            if grep -q 'ERROR:' "$LINEUP_OUTPUT/$check.log"; then exit 1; fi
        done
        grep -q 'PIVOTS studio heroes=10' "$LINEUP_OUTPUT/godot_check.log"
        grep -q 'PIVOTS light heroes=10' "$LINEUP_OUTPUT/godot_check.log"
        grep -q 'VERIFIED actors=20 clips=40' "$LINEUP_OUTPUT/motion_check.log"
        ;;
    web-check)
        node tools/lineup/fieldtest.mjs
        for test in browser controls held-check audition; do
            LINEUP_RUN="$test-site" node "tools/lineup/$test.mjs"
            LINEUP_RUN="$test-single" node "tools/lineup/$test.mjs" --single
        done
        ;;
    archive)
        "$PYTHON" -u tools/lineup/archive.py
        ;;
    *)
        echo "Choose check, models, control, motion, stage, sound, posters, html, films, viewer, godot-check, web-check or archive." >&2
        exit 2
        ;;
esac
