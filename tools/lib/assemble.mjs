import fs from 'node:fs';
import path from 'node:path';
import { root, inside } from './paths.mjs';
import { applyBranding } from './branding.mjs';
const pattern = /\/\* @cursor-reversed:include "([^"\r\n]+)" \*\//g;
export function assemble(entry, branding) {
	let sourceUnits = 0;
	function expand(filename, stack = []) {
		if (stack.includes(filename)) { throw new Error('Cyclic source include: ' + filename); }
		if (stack.length > 100) { throw new Error('Source include depth exceeded'); }
		const relative = path.relative(root, filename);
		if (relative.startsWith('..') || path.isAbsolute(relative)) { throw new Error('Source include escaped repository'); }
		sourceUnits++;
		const source = fs.readFileSync(filename, 'utf8');
		return source.replace(pattern, (_, reference) => {
			if (reference.includes('\\') || path.isAbsolute(reference)) { throw new Error('Invalid source include'); }
			return expand(path.resolve(path.dirname(filename), reference), [...stack, filename]);
		});
	}
	const filename = inside(root, entry);
	let code = expand(filename);
	const metadata = path.join(path.dirname(filename), 'bundle.json');
	const target = fs.existsSync(metadata) ? JSON.parse(fs.readFileSync(metadata, 'utf8')).target : '';
	code = applyBranding(code, target, branding);
	return { code, sourceUnits };
}
