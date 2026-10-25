import fs from 'node:fs';
import { parse } from '@babel/parser';
import { root, inside } from './lib/paths.mjs';
import { bundles, project } from './lib/project.mjs';
import { readJson, hash } from './lib/io.mjs';
import { assemble } from './lib/assemble.mjs';
import { validateBranding } from './lib/branding.mjs';
import { validateLaunch } from './lib/profile.mjs';
const baseline = process.argv.includes('--baseline');
const branding = baseline ? { agentPlaceholder: 'Reversed by Quitcool' } : readJson(inside(root, 'config/branding.json'));
validateBranding(branding);
validateLaunch(readJson(inside(root, 'config/launch.json')));
const records = bundles();
let units = 0, maxBytes = 0;
for (const bundle of records) {
	for (const page of bundle.sourceIndexPages) {
		for (const unit of readJson(inside(root, page))) {
			const size = fs.statSync(inside(root, unit.path)).size;
			if (size > project().sourceFileCeilingBytes) { throw new Error('Oversized source unit: ' + unit.path); }
			maxBytes = Math.max(maxBytes, size); units++;
		}
	}
	const result = assemble(bundle.entry, branding);
	if (baseline && hash(Buffer.from(result.code)) !== bundle.baselineSha256) { throw new Error('Baseline mismatch: ' + bundle.target); }
	if (bundle.syntax === 'javascript') {
		parse(result.code, { sourceType: 'unambiguous', allowReturnOutsideFunction: true,
			allowAwaitOutsideFunction: true, allowNewTargetOutsideFunction: true, attachComment: false });
	}
}
console.log(`Checked ${records.length} assemblies and ${units} source units; maximum ${maxBytes} bytes${baseline ? '; all baseline hashes match' : ''}.`);
