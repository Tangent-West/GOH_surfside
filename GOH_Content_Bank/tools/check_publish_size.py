"""Check staged/tracked file sizes before publishing this GitHub Pages site."""
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[2]
paths = subprocess.check_output(['git', 'ls-files', '-z'], cwd=root).decode().split('\0')
excluded = ('GOH_Content_Bank/Originals/', 'GOH_Content_Bank/imports/', 'GOH_Content_Bank/tools/')
total = 0
for name in paths:
    path = root / name
    if not name or not path.is_file():
        continue
    size = path.stat().st_size
    assert size <= 100 * 1024**2, f'GitHub file limit exceeded: {name}'
    if not name.startswith(excluded):
        total += size
assert total < 1_000_000_000, f'Pages publishing budget exceeded: {total:,} bytes'
print(f'Conservative Pages source size: {total:,} bytes; {1_000_000_000-total:,} bytes below 1 GB.')
