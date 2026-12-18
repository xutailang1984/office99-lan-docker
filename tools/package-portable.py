"""Create the cross-platform runtime ZIP from checked, allow-listed files only."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from zipfile import ZipInfo, ZipFile, ZIP_DEFLATED

repo = Path(__file__).resolve().parents[1]
release = repo / "release"
if len(sys.argv) != 2:
    raise SystemExit("Usage: python3 tools/package-portable.py .runtime/output")
out = Path(sys.argv[1]).resolve()
if not out.is_relative_to(repo / ".runtime"):
    raise SystemExit("Select an output folder in .runtime")
out.mkdir(parents=True, exist_ok=True)
subprocess.run(["node", str(release / "tools/verify-docker-release.mjs"), str(release)], check=True)
manifest = json.loads((release / "release-manifest.json").read_bytes())
name = "office99-v" + manifest["version"]
dest = out / (name + ".zip")
if dest.exists():
    raise SystemExit("Output already exists")
extras = [
    "deploy.sh", "deploy.ps1", "START.md", "RELEASE_NOTES.md", "NOTICE.md",
    "docs/ACCEPTANCE-" + manifest["version"] + ".md", "docs/MOBA-COMBAT.md",
    "tools/run-local.mjs", "tools/test-local-deploy.mjs", "tools/smoke-portable.mjs",
    "tools/smoke-portable-browser.mjs", "art/watch/CC0-sources.txt",
    "third-party-licenses/GODOT_COPYRIGHT.txt", "third-party-licenses/THREE-LICENSE.txt",
    "third-party-licenses/OFL.txt", "third-party-licenses/GAME-ICONS-ATTRIBUTION.md",
    "release/release-manifest.json", "docs/MOBA-REVIEW.md", "docs/MOBA-NUMBERS.md",
    "tools/icon.svg",
]
# The offline comparison room is a self-contained viewer. Keep an explicit
# list so a developer's local footage and test results can never be zipped.
extras += ["docs/lineup/" + key for key in (
    "index.html", "room.css", "training.css", "heroes.js", "glyphs.js", "sources.js",
    "matchups.js", "pace.js", "tests.js", "balance.js", "rivals.js", "teams.js",
    "decisions.js", "foley.js", "listening.js", "training.js", "room.js",
    "assets/THREE-LICENSE.txt", "assets/stills.js", "assets/models.js",
    "assets/mobile.js", "assets/stage.js", "assets/sound.js", "SPEC.md",
    "README.md", "RULES.md", "RESEARCH.md", "SOUND.md", "baseline.json",
    "checks.json", "geometry.json", "kpl.json",
)]
for key in extras:
    if not (repo / key).is_file() or (repo / key).is_symlink():
        raise SystemExit("Missing file or symlink: " + key)
sources = {k: k for k in extras}
for key in manifest["files"]:
    sources["release/" + key] = "release/" + key
    if key.startswith("server/"):
        # Mirror exactly the runtime, excluding tests, workstations and dependencies.
        sources[key] = "release/" + key

with ZipFile(dest, "x", compression=ZIP_DEFLATED) as archive:
    for key, source in sorted(sources.items()):
        raw = (repo / source).read_bytes()
        if source.startswith("docs/lineup/") and source.endswith(".md"):
            # Point developer-only references at this release's source tree.
            prefix = "https://github.com/xutailang1984/office99-lan-docker/blob/v" + manifest["version"]
            md = raw.decode("utf-8").replace("](../../tools/", "](" + prefix + "/tools/")
            md = md.replace("](../campus/index.html)", "](../../release/web/campus.html)")
            md = "".join(
                "- 手机分享脚本随完整源码提供。通用包请按[启动指南](../../START.md)部署局域网游戏。\n"
                if "](手机试玩.command)" in line else line for line in md.splitlines(keepends=True)
            )
            raw = md.encode("utf-8")
        rel = source.removeprefix("release/")
        if rel in manifest["files"]:
            if hashlib.sha256(raw).hexdigest() != manifest["files"][rel]["sha256"]:
                raise SystemExit("Changed during packaging: " + source)
        info = ZipInfo(name + "/" + key)
        info.create_system = 3
        info.external_attr = (0o100755 if key == "deploy.sh" else 0o100644) << 16
        archive.writestr(info, raw, compress_type=ZIP_DEFLATED, compresslevel=6)
with ZipFile(dest) as archive:
    if len(archive.namelist()) != len(sources) or archive.testzip():
        raise SystemExit("ZIP verification failed")
print(json.dumps({"archive": dest.name, "files": len(sources), "bytes": dest.stat().st_size,
                  "sha256": hashlib.sha256(dest.read_bytes()).hexdigest()}))
