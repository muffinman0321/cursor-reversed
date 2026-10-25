import test from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '@babel/parser';
import { bundles } from '../lib/project.mjs';
import { assemble } from '../lib/assemble.mjs';

test('every text branding option reaches the actual workbench assemblies and remains valid JavaScript', () => {
	const options = {
		agentPlaceholder: 'Custom input "$&"', agentsWindowTitle: 'Custom Agents', welcomeTitle: 'Custom Welcome',
		newAgentLabel: 'Custom Agent', newChatLabel: 'Custom Chat', openProjectLabel: 'Custom Open',
		newProjectLabel: 'Custom Project', cloneRepoLabel: 'Custom Clone', connectSshLabel: 'Custom SSH',
		recentProjectsLabel: 'Custom Recent', settingsLabel: 'Custom Settings', signInLabel: 'Custom Signin', loadingLabel: 'Custom Loading'
	};
	const matched = new Set();
	const selected = bundles().filter(bundle => /\/workbench\.(?:desktop|glass)\.main\.js$/.test(bundle.target));
	assert.equal(selected.length, 2);
	for (const bundle of selected) {
		const { code } = assemble(bundle.entry, options);
		parse(code, { sourceType: 'unambiguous', attachComment: false });
		for (const [key, value] of Object.entries(options)) {
			if (code.includes(value) || code.includes(JSON.stringify(value))) { matched.add(key); }
		}
	}
	assert.deepEqual([...matched].sort(), Object.keys(options).sort());
});
