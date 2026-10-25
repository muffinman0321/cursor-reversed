// Structural source extraction. The build reassembles raw ranges in their shared lexical scope.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from '@babel/parser';
import { hash, write, writeJson } from '../lib/io.mjs';
import { assemble } from '../lib/assemble.mjs';

const [input, outputDirectory, projectRoot, targetPath, syntax = 'javascript'] = process.argv.slice(2);
const MAX = 48 * 1024;
const sourceBytes = fs.readFileSync(input);
const original = new TextDecoder('utf-8', { fatal: true }).decode(sourceBytes);
if (original.includes('/* @cursor-reversed:include ')) { throw new Error('Reserved source include marker already exists'); }
let source = original;
let brandingReplacements = 0;
if (targetPath.endsWith('workbench.desktop.main.js') || targetPath.endsWith('workbench.glass.main.js')) {
	const literal = JSON.stringify('Reversed by Quitcool');
	brandingReplacements = source.split(literal).length - 1;
	source = source.replaceAll(literal, '__CURSOR_REVERSED_AGENT_PLACEHOLDER__');
}
const ast = syntax === 'javascript' ? parse(source, { sourceType: 'unambiguous',
	allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true,
	allowNewTargetOutsideFunction: true, attachComment: false }) : null;
const ignored = new Set(['loc', 'extra', 'comments', 'leadingComments', 'trailingComments', 'innerComments', 'tokens', 'errors']);
const units = [];
let serial = 0;
const relative = filename => path.relative(projectRoot, filename).replaceAll('\\', '/');
const clean = value => String(value).replace(/[^a-zA-Z0-9._-]+/g, '-').slice(0, 42) || 'source';
function label(node, fallback) {
	return clean(node?.id?.name ?? node?.key?.value ?? node?.key?.name ?? node?.type ?? fallback);
}
function children(node) {
	const found = [];
	for (const [key, value] of Object.entries(node ?? {})) {
		if (ignored.has(key)) { continue; }
		for (const child of Array.isArray(value) ? value : [value]) {
			if (child && typeof child === 'object' && typeof child.type === 'string'
				&& Number.isInteger(child.start) && Number.isInteger(child.end) && child.end > child.start) { found.push(child); }
		}
	}
	found.sort((a, b) => a.start - b.start || b.end - a.end);
	const selected = [];
	for (const child of found) {
		if (!selected.length || child.start >= selected[selected.length - 1].end) { selected.push(child); }
	}
	return selected;
}
function include(parent, child) {
	return `/* @cursor-reversed:include "${path.relative(path.dirname(parent), child).replaceAll('\\', '/')}" */`;
}
function allocate(hint, entry = false, continuation = false) {
	if (entry) { return path.join(outputDirectory, syntax === 'javascript' ? 'index.js' : 'index.source'); }
	return path.join(outputDirectory, 'parts', `${String(++serial).padStart(6, '0')}-${clean(hint)}.${continuation ? 'literal' : 'js'}`);
}
function save(filename, text, metadata = {}) {
	const bytes = Buffer.from(text, 'utf8');
	if (bytes.length > MAX) { throw new Error('Source unit ceiling exceeded: ' + filename); }
	write(filename, bytes);
	units.push({ path: relative(filename), bytes: bytes.length, ...metadata });
}
function rawParts(text, filename, hint) {
	let offset = 0;
	const references = [];
	while (offset < text.length) {
		let end = Math.min(text.length, offset + MAX);
		while (Buffer.byteLength(text.slice(offset, end)) > MAX) { end = offset + Math.floor((end - offset) * 0.8); }
		if (end < text.length && /[\uD800-\uDBFF]/.test(text[end - 1])) { end--; }
		const markerStart = text.lastIndexOf('/* @cursor-reversed:include ', end);
		if (markerStart >= offset && text.indexOf('*/', markerStart) + 2 > end) { end = markerStart; }
		const newline = text.lastIndexOf('\n', end - 1);
		if (newline > offset + (end - offset) * 0.7) { end = newline + 1; }
		if (end <= offset) { throw new Error('Could not select a safe continuation boundary'); }
		const child = allocate(hint, false, true);
		const fragment = text.slice(offset, end).replace(/\/\* @cursor-reversed:include "([^"\r\n]+)" \*\//g,
			(_, reference) => include(child, path.resolve(path.dirname(filename), reference)));
		save(child, fragment, { kind: 'raw-continuation', original_context: 'literal/comment/layout continuation' });
		references.push(include(filename, child));
		offset = end;
	}
	const rootText = references.join('');
	if (Buffer.byteLength(rootText) > MAX) { throw new Error('Continuation include list exceeded its ceiling'); }
	save(filename, rootText, { kind: 'continuation-container' });
}
function emit(start, end, nodes, hint, depth = 0, entry = false) {
	if (depth > 100) { throw new Error('Source extraction depth exceeded'); }
	const filename = allocate(hint, entry);
	const text = source.slice(start, end);
	if (Buffer.byteLength(text) <= MAX) {
		save(filename, text, { kind: 'shared-scope-code', original_start: start, original_end: end, hint });
		return filename;
	}
	let direct = nodes.filter(node => node.start >= start && node.end <= end);
	while (direct.length === 1 && direct[0].start === start && direct[0].end === end) { direct = children(direct[0]); }
	if (!direct.length) { rawParts(text, filename, hint); return filename; }
	const groups = [];
	let group = [];
	for (const node of direct) {
		if (group.length && Buffer.byteLength(source.slice(group[0].start, node.end)) > MAX * 0.75) {
			groups.push(group); group = [];
		}
		group.push(node);
		if (Buffer.byteLength(source.slice(node.start, node.end)) > MAX) { groups.push(group); group = []; }
	}
	if (group.length) { groups.push(group); }
	let cursor = start, output = '';
	for (const members of groups) {
		const first = members[0], last = members[members.length - 1];
		const child = emit(first.start, last.end, members.length === 1 ? children(first) : members,
			label(first, hint), depth + 1);
		output += source.slice(cursor, first.start) + include(filename, child);
		cursor = last.end;
	}
	output += source.slice(cursor, end);
	if (Buffer.byteLength(output) > MAX) { rawParts(output, filename, hint + '-layout'); }
	else { save(filename, output, { kind: 'structural-container', original_start: start, original_end: end, hint }); }
	return filename;
}
const entry = emit(0, source.length, ast ? ast.program.body : [], 'entry', 0, true);
const assembled = assemble(relative(entry), { agentPlaceholder: 'Reversed by Quitcool' });
if (Buffer.compare(Buffer.from(assembled.code), sourceBytes) !== 0) { throw new Error('Source extraction changed emitted bytes: ' + targetPath); }
const pages = [];
for (let offset = 0; offset < units.length; offset += 100) {
	const filename = path.join(outputDirectory, 'index', `${String(pages.length).padStart(4, '0')}.json`);
	writeJson(filename, units.slice(offset, offset + 100));
	pages.push(relative(filename));
}
const record = { target: targetPath, entry: relative(entry), syntax, baselineSha256: hash(sourceBytes),
	unitCount: units.length, maxUnitBytes: Math.max(...units.map(unit => unit.bytes)),
	brandingReplacements, sourceIndexPages: pages,
	structure: 'ordered shared-scope source assembly; not independent runtime ES modules' };
writeJson(path.join(outputDirectory, 'bundle.json'), record);
console.log(JSON.stringify(record));
