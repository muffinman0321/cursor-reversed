import { bundles } from './lib/project.mjs';
const query = process.argv.slice(2).join(' ').toLowerCase();
if (!query) { throw new Error('Usage: npm run find-source -- workbench.desktop'); }
for (const bundle of bundles()) {
	if (bundle.target.toLowerCase().includes(query)) {
		console.log(`${bundle.target}\n  ${bundle.entry}\n  ${bundle.unitCount} units`);
	}
}
