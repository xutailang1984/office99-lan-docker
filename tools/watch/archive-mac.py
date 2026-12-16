"""Write UTF-8 names with ZIP's language bit and retain Unix launcher permissions."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import sys

source = Path(sys.argv[1])
archive = Path(sys.argv[2])
if not source.is_dir() or source.is_symlink() or not (source / 'SHA256SUMS').is_file():
    raise SystemExit('Expected a complete Mac bundle')
with ZipFile(archive, 'x') as z:
    for f in sorted(source.rglob('*')):
        if f.is_symlink():
            raise SystemExit('Symlinks are not packaged')
        if f.is_dir():
            continue
        entry = ZipInfo(f.relative_to(source.parent).as_posix())
        entry.create_system = 3
        entry.external_attr = (0o100755 if f.stat().st_mode & 0o111 else 0o100644) << 16
        z.writestr(entry, f.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=6)
