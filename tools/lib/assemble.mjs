import fs from 'node:fs';
import path from 'node:path';
import { root, inside } from './paths.mjs';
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
	let code = expand(inside(root, entry));
	if (typeof branding.agentPlaceholder !== 'string' || branding.agentPlaceholder.length > 256) {
		throw new Error('config/branding.json agentPlaceholder must be a string of at most 256 characters');
	}
	code = code.replaceAll('__CURSOR_REVERSED_AGENT_PLACEHOLDER__', JSON.stringify(branding.agentPlaceholder));
	return { code, sourceUnits };
}
