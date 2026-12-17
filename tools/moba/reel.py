"""Encode a combat-reel.gd capture with the matching Office99 material cues.

Requires Python 3, NumPy, Node and ffmpeg with libx264. Usage:
python3 tools/moba/reel.py <frames> <new-output.mp4>
"""
from pathlib import Path
import base64
import json
import subprocess
import sys
import tempfile

import numpy as np


def score_bank():
    js = "require('./docs/lineup/assets/sound.js');process.stdout.write(JSON.stringify(globalThis.O99_SOUND))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=Path(__file__).resolve().parents[2]))


RATE = 48000
SAMPLES = RATE // 30


def decode(song, tmp):
    # Use a seekable input so ffmpeg applies MP3 priming and end padding.
    bank = tmp / 'material.mp3'
    bank.write_bytes(base64.b64decode(song))
    raw = subprocess.check_output(['ffmpeg', '-nostdin', '-loglevel', 'error',
                                   '-i', bank, '-ar', str(RATE), '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, '<f4').reshape(-1, 2)


def mix(bank, clips, size, tmp):
    fx, score = (decode(bank[k], tmp) for k in ['fx', 'score'])
    bed = np.tile(score, (1 + size // len(score), 1))[:size] * .24
    bed[:RATE//4] *= np.linspace(0, 1, RATE//4)[:, None]
    bed[-RATE:] *= np.linspace(1, 0, RATE)[:, None]
    voices = 0
    for clip in clips:
        prev = {}
        for tick, name, level, rate in clip['sounds']:
            if tick - prev.get(name, -100) < 2:
                continue
            prev[name] = tick
            assert 0 <= tick < clip['frames']
            at, length = bank['index'][name]
            rate = min(1.55, max(.68, rate))
            start = round((clip['start'] + tick) * SAMPLES)
            count = min(round(length * RATE / rate), size - start)
            ix = at * RATE + rate * np.arange(count)
            x = ix.astype(np.int32)
            samples = fx[x] + (fx[x+1]-fx[x]) * (ix-x)[:, None]
            volume = np.full(count, .82 * min(1., level))
            for ms, side in [(2.1, 1), (11, -1)]:
                n = min(count, round(ms * RATE / 1000))
                volume[::side][:n] *= np.linspace(0, 1, n)
            bed[start:start+count] += samples * volume[:, None]
            voices += 1
    print(f'{len(clips)} clips, {voices} cues, {size/RATE:.3f}s', flush=True)
    assert np.isfinite(bed).all() and voices > 100
    return bed


def encode(folder, target):
    clips = json.loads((folder / 'reel.json').read_text())
    total = sum(row['frames'] for row in clips)
    assert len(list(folder.glob('*.jpg'))) == total and not target.exists()
    heroes = [row for row in clips if row['key'] == 'attack']
    assert len(heroes) == 10
    with tempfile.TemporaryDirectory(dir=folder) as work:
        tmp = Path(work)
        audio = tmp / 'mix.f32'
        mix(score_bank(), clips, SAMPLES * total, tmp).astype('<f4').tofile(audio)
        chapters = tmp / 'chapters.ffmeta'
        with chapters.open('w') as file:
            print(';FFMETADATA1', 'title=办公室的99夜 · 十位英雄', 'artist=Office99', sep='\n', file=file)
            for block, end in zip(heroes, heroes[1:]+[{'start':total}]):
                print('[CHAPTER]', 'TIMEBASE=1/30', f"START={block['start']}",
                      f"END={end['start']}", 'title='+block['name'], sep='\n', file=file)
        subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-stats','-n',
                        '-framerate','30','-i',folder/'%05d.jpg',
                        '-f','f32le','-ar',str(RATE),'-ac','2','-i',audio,
                        '-i',chapters,'-map','0:v','-map','1:a','-map_chapters','2','-map_metadata','2',
                        '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
                        '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
                        '-c:v','libx264','-threads','6','-crf','16','-preset','fast',
                        '-force_key_frames','chapters','-af',
                        'acompressor=threshold=0.35:ratio=5:attack=3:release=110:knee=2.5,volume=5.5dB,alimiter=limit=0.81:level=0:latency=1',
                        '-c:a','aac','-b:a','192k','-movflags','+faststart',target],check=True)


if __name__ == '__main__':
    encode(*map(Path, sys.argv[1:]))
