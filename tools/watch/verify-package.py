"""Verify the portable archives against the browser build without starting a room."""
from pathlib import Path, PurePosixPath
from zipfile import ZipFile
from hashlib import sha256
import json, os, re, stat, subprocess
from datetime import datetime, timezone

root = Path(__file__).resolve().parents[2]
home = Path(os.environ['WATCH_ROOT']).resolve()
assert home.parent == root/'.runtime' and home.name.startswith('watch-')
dest, ev = home/'deliverables', home/'evidence'
proof = json.loads((home/'web/candidate.json').read_text())
result = {'version': proof['sha256'], 'archives': [], 'checked': datetime.now(timezone.utc).isoformat()}


def digest(data):
    return sha256(data).hexdigest()


def manifest(text):
    entries = {}
    for line in text.splitlines():
        h, name = line.split('  ', 1)
        assert name not in entries and len(h) == 64, name
        entries[name] = h
    return entries


def contents(report, name, play):
    release = json.loads((ev/(report+'.json')).read_text())
    path = dest/release['archive']
    assert digest(path.read_bytes()) == release['sha256']
    with ZipFile(path) as z:
        assert len(z.namelist()) == len(set(z.namelist()))
        hashes = manifest(z.read(name+'/SHA256SUMS').decode())
        count = 0
        for item in z.infolist():
            if play and not item.filename.isascii():
                assert item.flag_bits & 0x800, item.filename
            p = PurePosixPath(item.filename)
            assert p.parts[0] == name and '..' not in p.parts and not p.is_absolute()
            assert not stat.S_ISLNK(item.external_attr >> 16)
            if item.is_dir():
                continue
            rel = str(p.relative_to(name))
            assert all(c not in ('.git', 'data', '.env', 'accounts', 'save.json', 'platform-p1', 'instance.json')
                       for c in p.parts), rel
            if rel == 'SHA256SUMS':
                continue
            data = z.read(item)
            assert hashes[rel] == digest(data), rel
            if play:
                assert data == (dest/name/rel).read_bytes(), rel
                if rel.endswith('.command') or rel == 'Game/bin/node':
                    assert (item.external_attr >> 16) & 0o111, rel
            count += 1
        assert count == len(hashes)
        result['archives'].append(dict(file=path.name, manifestFiles=count, sha256=release['sha256']))
        return hashes


pack = os.environ.get('WATCH_PACKAGE') or 'Office99-守夜'
assert re.fullmatch(r'Office99-守夜(-[0-9]+)?', pack)
files = contents('portable-'+pack, pack, True)
for f, stamp in proof['files'].items():
    assert files['Game/web/'+f] == stamp == digest((home/'web'/f).read_bytes()), f
for f in ['survival/world.mjs', 'server.mjs']:
    assert files['Game/server/'+f] == digest((root/'server'/f).read_bytes())
assert files['Game/web/platform/sim/world.mjs'] == files['Game/server/survival/world.mjs']
guide = (root/'tools/watch/play-guide.txt').read_bytes()
preview = os.environ.get('WATCH_CHANNEL') == 'playfeel'
for command in ['开始办公守夜.command', '局域网组队.command']:
    assert (b' --playfeel ' in (dest/pack/command).read_bytes()) == preview
if preview:
    guide = guide.replace(b'Office99-AfterHours', b'Office99-Playfeel').replace(b'18996', b'18997')
assert files['先读我.txt'] == digest(guide)
for name in ['catalog.mjs', 'lanes.mjs', 'map.mjs', 'wire.mjs', 'world.mjs']:
    assert files['Game/web/moba/sim/'+name] == files['Game/server/moba/'+name] == digest(
        (root/'server/moba'/name).read_bytes()), name
assert files['Game/web/moba/battle-pointer.mjs'] == digest((root/'client/moba-web/battle-pointer.mjs').read_bytes())
result['gamePackage'] = pack
result['preview'] = preview
# finalize_web serializes loadConfig, which resolves the day, crafting and night tables.
config = subprocess.check_output(['node', '--input-type=module', '-e',
    "import {loadConfig} from './server/survival/config.mjs';"
    "process.stdout.write(JSON.stringify(await loadConfig('client/survival/balance.json')));"], cwd=root)
assert files['Game/web/platform/balance.json'] == digest(config)
assert config == (root/'release/web/platform/balance.json').read_bytes()
result['balanceSameAsRelease'] = True
sim = 'Game/web/platform/sim/'
shared = [k for k in files if k.startswith(sim) and k.endswith('.mjs')]
for k in shared:
    assert files[k] == files['Game/server/survival/'+k[len(sim):]], k
result['sharedSimulationFiles'] = len(shared)
result['webFiles'] = len(proof['files'])
if (ev/'source-assets.json').exists():
    assets = contents('source-assets', 'Office99-美术与原声', False)
    for tier, model in json.loads((ev/'models.json').read_text()).items():
        assert assets['Blender/'+tier+'/crew.glb'] == model['sha256']
    game = dest/pack/'Game/web/watch'
    bank = json.loads((game/'bank.json').read_text())
    raw = (game/'desk.bin').read_bytes()
    assert digest(raw) == bank['sha256']
    for rel, (start, size) in bank['files'].items():
        assert digest(raw[start:start+size]) == assets['Audio/'+rel]
    result['recordings'] = len(bank['files'])
if (dest/'SHA256SUMS').exists():
    for rel, h in manifest((dest/'SHA256SUMS').read_text()).items():
        assert Path(rel).name == rel and digest((dest/rel).read_bytes()) == h
result['passed'] = True
(ev/'archive-check.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n')
print(result)
