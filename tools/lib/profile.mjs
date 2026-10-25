import { parse, modify, applyEdits } from 'jsonc-parser';
import { appearanceSettings } from './branding.mjs';

export function validateLaunch(input) {
	if (!input || typeof input !== 'object' || Array.isArray(input)) { throw new Error('Launch config must be an object'); }
	for (const key of Object.keys(input)) {
		if (!['windowMode', 'restoreWindows', 'startupEditor'].includes(key)) { throw new Error('Unknown launch option: ' + key); }
	}
	const config = { windowMode: 'classic', restoreWindows: 'one', startupEditor: 'none', ...input };
	if (!['classic', 'glass', 'native'].includes(config.windowMode)) { throw new Error('Invalid windowMode'); }
	if (!['one', 'all', 'folders', 'none', 'preserve'].includes(config.restoreWindows)) { throw new Error('Invalid restoreWindows'); }
	if (!['none', 'welcomePage', 'newUntitledFile', 'welcomePageInEmptyWorkbench', 'terminal'].includes(config.startupEditor)) { throw new Error('Invalid startupEditor'); }
	return config;
}
export function launchArguments(input, args = []) {
	const config = validateLaunch(input);
	const explicitMode = args.some(argument => argument === '--classic' || argument === '--glass' || argument.startsWith('--classic=') || argument.startsWith('--glass='));
	return [...(!explicitMode && config.windowMode !== 'native' ? ['--' + config.windowMode] : []), ...args];
}

// Track original values so removing an appearance override restores the user's preference.
export function configureProfile(text, previous = {}, branding, launch) {
	const errors = [];
	const settings = parse(text, errors, { allowTrailingComma: true });
	if (errors.length || !settings || typeof settings !== 'object' || Array.isArray(settings)) { throw new Error('Profile settings contain invalid JSONC; fix them before launching'); }
	const config = validateLaunch(launch);
	const desired = { ...appearanceSettings(branding), 'window.restoreWindows': config.restoreWindows,
		'workbench.startupEditor': config.startupEditor };
	const state = {};
	const formattingOptions = { insertSpaces: true, tabSize: 2, eol: text.includes('\r\n') ? '\r\n' : '\n' };
	function set(key, value) { text = applyEdits(text, modify(text, [key], value, { formattingOptions })); }
	for (const [key, entry] of Object.entries(previous)) {
		if (!(key in desired) && JSON.stringify(settings[key]) === JSON.stringify(entry.applied)) {
			set(key, entry.hadOriginal ? entry.original : undefined);
		}
	}
	for (const [key, value] of Object.entries(desired)) {
		const old = previous[key];
		const unchanged = old && JSON.stringify(settings[key]) === JSON.stringify(old.applied);
		state[key] = { hadOriginal: unchanged ? old.hadOriginal : Object.hasOwn(settings, key),
			original: unchanged ? old.original : settings[key], applied: value };
		set(key, value);
	}
	return { text, state };
}
