import { root, inside } from './paths.mjs';
import { readJson } from './io.mjs';
export function project() { return readJson(inside(root, 'config/project.json')); }
export function pages(names) { return names.flatMap(name => readJson(inside(root, name))); }
export function payload() { return pages(project().payloadPages); }
export function bundles() { return pages(project().bundlePages); }
