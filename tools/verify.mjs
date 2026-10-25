import fs from 'node:fs';
import crypto from 'node:crypto';
import { root, inside } from './lib/paths.mjs';
import { payload, pages } from './lib/project.mjs';
import { readJson, fileHash } from './lib/io.mjs';
import { assemble } from './lib/assemble.mjs';
const build = readJson(inside(root, '.local/build.json'));
const branding = readJson(inside(root, 'config/branding.json'));
if (JSON.stringify(build.branding) !== JSON.stringify(branding)) { throw new Error('Branding changed: rebuild first'); }
let checked = 0;
for (const row of pages(build.manifestPages)) {
	if (fileHash(inside(root, 'dist/' + row.path)) !== row.sha256) { throw new Error('Built file changed: ' + row.path); }
	checked++;
}
// Check source freshness, except the extension host whose table is derived at build time.
for (const row of payload()) {
	const target = inside(root, 'dist/' + row.path);
	if (row.kind === 'source') {
		const actual = crypto.createHash('sha256').update(assemble(row.entry, branding).code).digest('hex');
		if ((build.derivedInputs[row.path] ?? fileHash(target)) !== actual) { throw new Error('Source changed: rebuild ' + row.path); }
	} else if (row.kind === 'asset') {
		if ((build.derivedInputs[row.path] ?? fileHash(target)) !== fileHash(inside(root, row.source))) { throw new Error('Asset changed: rebuild ' + row.path); }
	}
}
const app = inside(root, 'dist/resources/app');
const product = readJson(inside(app, 'product.json'));
for (const [relative, expected] of Object.entries(product.checksums ?? {})) {
	const actual = crypto.createHash('sha256').update(fs.readFileSync(inside(app, 'out/' + relative))).digest('base64').replace(/=+$/, '');
	if (actual !== expected) { throw new Error('Invalid product checksum: ' + relative); }
}
console.log(`Verified ${checked} built files, current assembled sources/assets, and product checksums.`);
