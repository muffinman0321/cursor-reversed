import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { root, inside } from './lib/paths.mjs';
import { payload, project } from './lib/project.mjs';
import { readJson, writeJson, write, hash, fileHash } from './lib/io.mjs';
import { assemble } from './lib/assemble.mjs';
import { extensionIntegrity, productIntegrity } from './lib/integrity.mjs';

const dist = inside(root, 'dist');
// Refuse to replace a running executable; the old successful build stays available.
if (fs.existsSync(inside(dist, 'Cursor.exe'))) {
	try { fs.renameSync(inside(dist, 'Cursor.exe'), inside(dist, 'Cursor.exe.build-check')); }
	catch { throw new Error('Close this project\'s running client before rebuilding.'); }
	fs.renameSync(inside(dist, 'Cursor.exe.build-check'), inside(dist, 'Cursor.exe'));
}
fs.rmSync(inside(root, '.local/build.json'), { force: true });
fs.rmSync(dist, {
    recursive: true,
    force: true,
    maxRetries: 10,
    retryDelay: 500
});
fs.mkdirSync(dist, { recursive: true });
const branding = readJson(inside(root, 'config/branding.json'));
const rows = payload(), seen = new Set();
let sourceUnits = 0;
const derivedInputs = {};
for (const [index, row] of rows.entries()) {
	if (seen.has(row.path.toLowerCase())) { throw new Error('Duplicate payload path: ' + row.path); }
	seen.add(row.path.toLowerCase());
	const target = inside(dist, row.path);
	fs.mkdirSync(path.dirname(target), { recursive: true });
	if (row.kind === 'source') {
		const result = assemble(row.entry, branding);
		write(target, result.code);
		if (row.path.endsWith('/extensionHostProcess.js') || row.path === 'resources/app/product.json') {
			derivedInputs[row.path] = hash(Buffer.from(result.code));
		}
		sourceUnits += result.sourceUnits;
	} else if (row.kind === 'asset') {
		fs.copyFileSync(inside(root, row.source), target);
		if (row.path === 'resources/app/product.json') { derivedInputs[row.path] = fileHash(target); }
	} else if (row.kind === 'blob') {
		const digest = crypto.createHash('sha256');
		let size = 0;
		const fd = fs.openSync(target, 'w');
		try {
			for (const sha of row.chunks) {
				if (!/^[a-f0-9]{64}$/.test(sha)) { throw new Error('Invalid blob identity'); }
				const block = fs.readFileSync(inside(root, `vendor/blobs/${sha}.bin`));
				if (hash(block) !== sha) { throw new Error('Corrupt vendor chunk: ' + sha); }
				digest.update(block); size += block.length;
				let offset = 0;
				while (offset < block.length) { offset += fs.writeSync(fd, block, offset, block.length - offset); }
			}
		} finally { fs.closeSync(fd); }
		if (size !== row.bytes || digest.digest('hex') !== row.sha256) { throw new Error('Corrupt payload: ' + row.path); }
	} else { throw new Error('Unknown payload kind: ' + row.kind); }
	if ((index + 1) % 1000 === 0 || index + 1 === rows.length) { console.log(`Assembled ${index + 1}/${rows.length} files`); }
}
const app = inside(dist, 'resources/app');
const integrity = extensionIntegrity(app);
productIntegrity(app);
const manifest = rows.map(row => ({ path: row.path, sha256: fileHash(inside(dist, row.path)) }));
const manifestPages = [];
for (let offset = 0; offset < manifest.length; offset += 100) {
	const name = `.local/build-manifest/${String(manifestPages.length).padStart(4, '0')}.json`;
	writeJson(inside(root, name), manifest.slice(offset, offset + 100)); manifestPages.push(name);
}
const result = { clientVersion: project().clientVersion, payloadFiles: rows.length, sourceUnits,
	branding, integrity, derivedInputs, manifestPages, originalInstallationRequired: false };
writeJson(inside(root, '.local/build.json'), result);
console.log(JSON.stringify({ ...result, manifestPages: manifestPages.length }, null, 2));
