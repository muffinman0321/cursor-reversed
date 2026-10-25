import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parse } from '@babel/parser';
import generatorModule from '@babel/generator';
import { hash, readJson, writeJson } from './io.mjs';
const generate = generatorModule.default ?? generatorModule;
export function extensionIntegrity(app) {
	const filename = path.join(app, 'out/vs/workbench/api/node/extensionHostProcess.js');
	const source = fs.readFileSync(filename, 'utf8');
	const ast = parse(source, { sourceType: 'module' });
	const candidates = [];
	for (const statement of ast.program.body) {
		if (statement.type !== 'VariableDeclaration') { continue; }
		for (const declaration of statement.declarations) {
			if (declaration.init?.type !== 'ObjectExpression') { continue; }
			const keys = declaration.init.properties.map(property => property.key?.value ?? property.key?.name);
			if (keys.includes('anysphere.cursor-always-local') && keys.includes('anysphere.cursor-retrieval')) { candidates.push(declaration.init); }
		}
	}
	if (candidates.length !== 1) { throw new Error('Extension integrity table absent or ambiguous'); }
	const table = candidates[0];
	let checked = 0, changed = 0;
	function visit(node, pieces) {
		for (const property of node.properties) {
			if (property.type !== 'ObjectProperty' || property.computed) { throw new Error('Nonliteral integrity table'); }
			const key = property.key.value ?? property.key.name;
			if (typeof key !== 'string' || /[\\/]/.test(key) || key === '..') { throw new Error('Unsafe integrity path'); }
			const next = [...pieces, key];
			if (property.value.type === 'ObjectExpression') { visit(property.value, next); }
			else if (property.value.type === 'StringLiteral' && /^[a-f0-9]{64}$/.test(property.value.value)) {
				const actual = hash(fs.readFileSync(path.join(app, 'extensions', ...next)));
				checked++;
				if (actual !== property.value.value) { changed++; property.value.value = actual; delete property.value.extra; }
			} else { throw new Error('Unexpected integrity-table value'); }
		}
	}
	for (const property of table.properties) {
		const id = property.key.value ?? property.key.name;
		if (!id.startsWith('anysphere.') || property.value.type !== 'ObjectExpression') { throw new Error('Unknown integrity identity'); }
		visit(property.value, [id.slice('anysphere.'.length)]);
	}
	if (changed) {
		const emitted = source.slice(0, table.start) + generate(table).code + source.slice(table.end);
		parse(emitted, { sourceType: 'module' });
		fs.writeFileSync(filename, emitted);
	}
	return { checkedFiles: checked, updatedHashes: changed, verificationPolicyChanged: false };
}
export function productIntegrity(app) {
	const filename = path.join(app, 'product.json');
	const product = readJson(filename);
	for (const relative of Object.keys(product.checksums ?? {})) {
		if (relative.split('/').includes('..')) { throw new Error('Unsafe product checksum path'); }
		product.checksums[relative] = crypto.createHash('sha256').update(fs.readFileSync(path.join(app, 'out', relative))).digest('base64').replace(/=+$/, '');
	}
	writeJson(filename, product);
}
