import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
export const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export const readJson = filename => JSON.parse(fs.readFileSync(filename, 'utf8'));
export function writeJson(filename, value) {
	fs.mkdirSync(path.dirname(filename), { recursive: true });
	fs.writeFileSync(filename, JSON.stringify(value, null, 2) + '\n');
}
export function write(filename, bytes) {
	fs.mkdirSync(path.dirname(filename), { recursive: true });
	fs.writeFileSync(filename, bytes);
}
export function fileHash(filename) {
	const fd = fs.openSync(filename, 'r');
	const digest = crypto.createHash('sha256');
	const buffer = Buffer.allocUnsafe(1024 * 1024);
	try { for (;;) { const length = fs.readSync(fd, buffer); if (!length) { break; } digest.update(buffer.subarray(0, length)); } }
	finally { fs.closeSync(fd); }
	return digest.digest('hex');
}
