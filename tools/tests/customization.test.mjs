import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { parse } from 'jsonc-parser';
import { applyBranding, validateBranding, appearanceSettings } from '../lib/branding.mjs';
import { configureProfile, launchArguments } from '../lib/profile.mjs';

const target = 'resources/app/out/vs/workbench/workbench.glass.main.js';
test('literal substitutions escape JavaScript and HTML without cascading', () => {
	const source = '[__CURSOR_REVERSED_AGENT_PLACEHOLDER__, "New Agent", "New Chat", "<div>Open project"]';
	const code = applyBranding(source, target, { agentPlaceholder: 'New Agent', newAgentLabel: 'New Chat',
		newChatLabel: 'Talk "$&" \\ here', openProjectLabel: '<img onerror="bad"> & Open' });
	const values = JSON.parse(JSON.stringify(vm.runInNewContext(code)));
	assert.deepEqual(values, ['New Agent', 'New Chat', 'Talk "$&" \\ here', '<div>&lt;img onerror=&quot;bad&quot;&gt; &amp; Open']);
});
test('branding changes display names but preserves product identity and services', () => {
	const product = { nameShort: 'Cursor', nameLong: 'Cursor', applicationName: 'cursor', urlProtocol: 'cursor', extensionsGallery: { serviceUrl: 'https://example.test' } };
	const result = JSON.parse(applyBranding(JSON.stringify(product), 'resources/app/product.json', { appName: 'Demo', appLongName: 'Demo Editor' }));
	assert.deepEqual(result, { ...product, nameShort: 'Demo', nameLong: 'Demo Editor' });
	assert.equal(applyBranding('"New Agent"', 'resources/app/out/unrelated.js', { newAgentLabel: 'Changed' }), '"New Agent"');
});
test('invalid options fail before writing profile data', () => {
	assert.throws(() => validateBranding({ typo: true }), /Unknown/);
	assert.throws(() => validateBranding({ appearance: { fontSize: 0 } }), /fontSize/);
	assert.throws(() => validateBranding({ appearance: { colorCustomizations: { 'editor.background': 'red' } } }), /colorCustomizations/);
	assert.throws(() => configureProfile('{oops', {}, {}, {}), /JSONC/);
	assert.deepEqual(appearanceSettings({ appearance: { fontSize: 16, zoomLevel: null } }), { 'editor.fontSize': 16 });
});
test('startup restores one editor window without forcing a new window', () => {
	assert.deepEqual(launchArguments({}, []), ['--classic']);
	assert.deepEqual(launchArguments({}, ['--glass', 'C:\\project']), ['--glass', 'C:\\project']);
	assert.deepEqual(launchArguments({ windowMode: 'native' }), []);
	const result = configureProfile('{\n // keep this comment\n "update.mode": "none",\n "window.restoreWindows": "none",\n}', {}, {}, {});
	assert.ok(result.text.includes('// keep this comment'));
	assert.equal(parse(result.text)['window.restoreWindows'], 'one');
	assert.equal(parse(result.text)['workbench.startupEditor'], 'none');
	assert.equal(parse(result.text)['update.mode'], 'none');
});
test('removing an appearance override restores existing settings or preserves later user edits', () => {
	const first = configureProfile('{"editor.fontSize": 13}', {}, { appearance: { fontSize: 18, zoomLevel: 1 } }, {});
	const second = configureProfile(first.text, first.state, { appearance: { fontSize: 20, zoomLevel: 1 } }, {});
	const reset = configureProfile(second.text, second.state, { appearance: { fontSize: null } }, {});
	assert.equal(parse(reset.text)['editor.fontSize'], 13);
	assert.equal(Object.hasOwn(parse(reset.text), 'window.zoomLevel'), false);
	const manual = first.text.replace('18', '15');
	const retained = configureProfile(manual, first.state, {}, {});
	assert.equal(parse(retained.text)['editor.fontSize'], 15);
});
