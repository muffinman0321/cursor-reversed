import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export function inside(base, relative) {
	if (typeof relative !== 'string' || relative.includes('\\') || path.posix.isAbsolute(relative)
		|| relative.split('/').includes('..')) { throw new Error(`Unsafe project path: ${relative}`); }
	const resolved = path.resolve(base, relative);
	if (resolved !== base && !resolved.startsWith(base + path.sep)) { throw new Error('Path escaped its declared root'); }
	return resolved;
}
