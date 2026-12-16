#!/usr/bin/env bash
# Assemble a single local cut with frame-accurate chapter metadata and a stereo AAC mix.
set -euo pipefail
root=${CAMPUS_DIR:-.runtime/campus-20261214}
v=$root/work/movies/$1
dest=$root/deliverables
case "$1" in
 crew) movie=$dest/Office99-heroes.mp4; frames=3150;;
 live) movie=$dest/Office99-live.mp4; frames=1800;;
 tour) movie=$dest/Office99-garden.mp4; frames=2100;;
 repair) movie=$dest/Office99-repair.mp4; frames=420;;
 pairs) movie=$dest/Office99-impact.mp4; frames=1620;;
 *) exit 2;;
esac
ffmpeg -v error -y -i "$v-silent.mp4" -i "$v.flac" -f ffmetadata -i "$v.txt" -map 0:v:0 -map 1:a:0 -map_metadata 2 -map_chapters 2 -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$movie"
ffprobe -v error -show_entries stream=codec_name,width,height,avg_frame_rate,nb_frames,duration,channels,sample_rate,pix_fmt -show_entries format=size,duration:chapter=start_time,end_time:chapter_tags=title -of json "$movie" > "$root/evidence/$1-video.json"
node --input-type=module - "$root/evidence/$1-video.json" "$frames" <<'JS'
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [file,n]=process.argv.slice(2),v=JSON.parse(fs.readFileSync(file)),[a,b]=v.streams;
assert.equal(+a.nb_frames,+n);assert(a.width===1920&&a.height===1080&&a.pix_fmt==='yuv420p'&&b.channels===2&&b.sample_rate==='48000');
assert(Math.abs(a.duration-b.duration)<.012);assert.equal(v.chapters.length,+n===420?2:+n===1620?9:10);
console.log(a.width,a.height,a.nb_frames,b.codec_name,b.duration,v.chapters.length,v.format.size);
JS
ffmpeg -v error -xerror -i "$movie" -map 0:v -map 0:a -f null -
ffmpeg -nostats -i "$movie" -vn -af ebur128=peak=true:framelog=verbose -f null - 2>"$root/logs/$1-loudness.log"
tail -14 "$root/logs/$1-loudness.log"
echo "Checked $movie"
