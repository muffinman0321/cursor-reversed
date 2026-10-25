"""One-time importer; ordinary builds do not use the original installation/recovery."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument('--client', required=True)
parser.add_argument('--root', required=True)
parser.add_argument('--extensions')
args = parser.parse_args()
client = Path(args.client).resolve(strict=True)
root = Path(args.root).resolve(strict=True)
manifest = json.loads((client / 'recovery-build-files.json').read_text())
rows = manifest['app_files'] + manifest['runtime_files']
payload, bundles, imported = [], [], []
chunk_size = 8 * 1024 * 1024
source_ceiling = 48 * 1024


def hash_file(filename):
    value = hashlib.sha256()
    with filename.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            value.update(block)
    return value.hexdigest()


def store_blob(filename):
    chunks = []
    total = hashlib.sha256()
    with filename.open('rb') as stream:
        for block in iter(lambda: stream.read(chunk_size), b''):
            total.update(block)
            sha = hashlib.sha256(block).hexdigest()
            destination = root / 'vendor/blobs' / (sha + '.bin')
            destination.parent.mkdir(parents=True, exist_ok=True)
            if not destination.exists():
                destination.write_bytes(block)
            chunks.append(sha)
    return {'kind': 'blob', 'chunks': chunks, 'sha256': total.hexdigest(), 'bytes': filename.stat().st_size}


def source_directory(relative, area):
    stem = re.sub(r'[^a-zA-Z0-9._-]', '-', Path(relative).stem)[:60]
    suffix = hashlib.sha256(relative.encode()).hexdigest()[:8]
    return root / 'src' / area / (stem + '-' + suffix)


def split(filename, relative, area, syntax):
    directory = source_directory(relative, area)
    cached = directory / 'bundle.json'
    if cached.exists():
        record = json.loads(cached.read_text(encoding='utf-8'))
        if record['baselineSha256'] == hash_file(filename):
            bundles.append(record)
            return {'kind': 'source', 'entry': record['entry'], 'syntax': syntax, 'baselineSha256': record['baselineSha256']}
    result = subprocess.run(['node', '--max-old-space-size=6144',
                             str(root / 'tools/reconstruct/split-source.mjs'), str(filename),
                             str(directory), str(root), relative, syntax],
                            capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300)
    if result.returncode:
        raise RuntimeError(relative + ': ' + result.stderr[-6000:])
    record = json.loads(result.stdout)
    bundles.append(record)
    return {'kind': 'source', 'entry': record['entry'], 'syntax': syntax, 'baselineSha256': record['baselineSha256']}


for index, row in enumerate(rows):
    relative = row['path']
    filename = client / relative
    if hash_file(filename) != row['sha256']:
        raise RuntimeError('Client changed since its build manifest: ' + relative)
    parts = Path(relative).parts
    first_party_js = relative.startswith('resources/app/') and 'node_modules' not in parts and filename.suffix in ('.js', '.mjs', '.cjs')
    if first_party_js:
        area = 'core' if relative.startswith('resources/app/out/') else 'extensions'
        record = split(filename, relative, area, 'javascript')
        print(f'Source reconstructed: {relative}', flush=True)
    elif 'node_modules' not in parts and filename.suffix.lower() in ('.json', '.css', '.html', '.svg', '.md', '.txt', '.ts', '.tsx', '.proto', '.sh', '.cmd', '.bat'):
        if filename.stat().st_size <= source_ceiling:
            destination = root / 'assets' / relative
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(filename, destination)
            record = {'kind': 'asset', 'source': destination.relative_to(root).as_posix()}
        else:
            record = split(filename, relative, 'data', 'text')
    else:
        record = store_blob(filename)
    payload.append({'path': relative, **record})
    imported.append({'path': relative, 'sha256': row['sha256']})
    if (index + 1) % 3000 == 0:
        print(f'Payload inputs imported: {index + 1}/{len(rows)}', flush=True)

if args.extensions:
    extension_root = Path(args.extensions).resolve(strict=True)
    metadata = json.loads((extension_root / 'extensions.json').read_text(encoding='utf-8'))
    normalized = []
    for item in metadata:
        folder = item['relativeLocation']
        if Path(folder).name != folder:
            raise RuntimeError('Unsafe extension location')
        for directory, dirs, files in os.walk(extension_root / folder, followlinks=False):
            for name in sorted(files):
                filename = Path(directory) / name
                relative = 'extensions/' + filename.relative_to(extension_root).as_posix()
                payload.append({'path': relative, **store_blob(filename)})
        normalized.append({'identifier': item['identifier'], 'version': item['version'],
                           'relativeLocation': folder, 'metadata': item.get('metadata', {})})
    (root / 'config/extensions.json').write_text(json.dumps(normalized, indent=2) + '\n')


def write_pages(name, values):
    directory = root / 'config' / name
    directory.mkdir(parents=True, exist_ok=True)
    pages, group = [], []
    for item in values:
        if group and len(json.dumps(group + [item], indent=2).encode()) > 48 * 1024:
            filename = directory / (str(len(pages)).zfill(4) + '.json')
            filename.write_text(json.dumps(group, indent=2) + '\n', encoding='utf-8')
            pages.append(filename.relative_to(root).as_posix())
            group = []
        group.append(item)
    if group:
        filename = directory / (str(len(pages)).zfill(4) + '.json')
        filename.write_text(json.dumps(group, indent=2) + '\n', encoding='utf-8')
        pages.append(filename.relative_to(root).as_posix())
    return pages


payload_pages = write_pages('payload', payload)
bundle_pages = write_pages('bundles', bundles)
(root / 'config/project.json').write_text(json.dumps({
    'schemaVersion': 1, 'name': 'cursor-reversed', 'clientVersion': '3.25.6',
    'platform': 'win32', 'architecture': 'x64', 'payloadPages': payload_pages,
    'bundlePages': bundle_pages, 'sourceFileCeilingBytes': source_ceiling,
    'vendorChunkCeilingBytes': chunk_size, 'originalTypeScriptRepositoryRecovered': False,
}, indent=2) + '\n')
summary = {'payloadFiles': len(payload), 'sourceBundles': len(bundles),
           'sourceUnits': sum(row['unitCount'] for row in bundles),
           'maximumSourceUnitBytes': max(row['maxUnitBytes'] for row in bundles),
           'vendoredChunks': len(list((root / 'vendor/blobs').glob('*.bin'))),
           'buildReadsOriginalInstallation': False}
(root / 'config/reconstruction.json').write_text(json.dumps(summary, indent=2) + '\n')
print(json.dumps(summary, indent=2))
