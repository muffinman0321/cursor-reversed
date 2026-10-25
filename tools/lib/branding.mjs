const textDefaults = {
	agentPlaceholder: 'Reversed by Quitcool',
	appName: 'Cursor',
	appLongName: 'Cursor',
	agentsWindowTitle: 'Cursor Agents',
	welcomeTitle: 'Welcome to Cursor',
	newAgentLabel: 'New Agent',
	newChatLabel: 'New Chat',
	openProjectLabel: 'Open project',
	newProjectLabel: 'New project',
	cloneRepoLabel: 'Clone repo',
	connectSshLabel: 'Connect via SSH',
	recentProjectsLabel: 'Recent projects',
	settingsLabel: 'Settings',
	signInLabel: 'Sign in',
	loadingLabel: 'Loading...'
};
const appearanceRules = {
	colorTheme: ['string', 'workbench.colorTheme'],
	iconTheme: ['string', 'workbench.iconTheme'],
	fontFamily: ['string', 'editor.fontFamily'],
	fontSize: [[6, 100], 'editor.fontSize'],
	fontLigatures: ['boolean', 'editor.fontLigatures'],
	zoomLevel: [[-8, 8], 'window.zoomLevel'],
	windowTitle: ['string', 'window.title'],
	titleBarStyle: [['native', 'custom'], 'window.titleBarStyle'],
	sideBarLocation: [['left', 'right'], 'workbench.sideBar.location'],
	colorCustomizations: ['colors', 'workbench.colorCustomizations']
};
export function validateBranding(input) {
	if (!input || typeof input !== 'object' || Array.isArray(input)) { throw new Error('Branding must be an object'); }
	for (const key of Object.keys(input)) {
		if (!Object.hasOwn(textDefaults, key) && key !== 'appearance') { throw new Error('Unknown branding option: ' + key); }
	}
	const result = { ...textDefaults, ...input, appearance: input.appearance ?? {} };
	for (const key of Object.keys(textDefaults)) {
		if (typeof result[key] !== 'string' || !result[key].trim() || result[key].length > 256 || /[\r\n\0]/.test(result[key])) {
			throw new Error(`branding.${key} must be a nonempty single-line string of at most 256 characters`);
		}
	}
	if (!result.appearance || typeof result.appearance !== 'object' || Array.isArray(result.appearance)) { throw new Error('appearance must be an object'); }
	for (const [key, value] of Object.entries(result.appearance)) {
		const rule = Object.hasOwn(appearanceRules, key) ? appearanceRules[key][0] : undefined;
		if (!rule) { throw new Error('Unknown appearance option: ' + key); }
		if (value === null) { continue; }
		let valid;
		if (Array.isArray(rule)) {
			valid = typeof rule[0] === 'number' ? typeof value === 'number' && Number.isFinite(value) && value >= rule[0] && value <= rule[1] : rule.includes(value);
		} else if (rule === 'colors') {
			valid = value && typeof value === 'object' && !Array.isArray(value) && Object.entries(value).every(([name, color]) =>
				/^[a-zA-Z][\w.]*$/.test(name) && typeof color === 'string' && /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(color));
		} else { valid = typeof value === rule && (rule !== 'string' || value.length <= 512); }
		if (!valid) { throw new Error('Invalid appearance option: ' + key); }
	}
	return result;
}
export function appearanceSettings(input) {
	const { appearance } = validateBranding(input);
	return Object.fromEntries(Object.entries(appearance).filter(([, value]) => value !== null)
		.map(([key, value]) => [appearanceRules[key][1], value]));
}
const escapeHtml = value => value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

// Replace complete, exact English literals, not identifiers or generated template text.
function replaceLiterals(code, replacements) {
	const patterns = [...replacements.keys()].sort((a, b) => b.length - a.length)
		.map(value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
	return patterns.length ? code.replace(new RegExp(patterns.join('|'), 'g'), match => replacements.get(match)) : code;
}
export function applyBranding(source, target, input) {
	const branding = validateBranding(input);
	const replacements = new Map([['__CURSOR_REVERSED_AGENT_PLACEHOLDER__', JSON.stringify(branding.agentPlaceholder)]]);
	function replaceLiteral(before, after) {
		if (before === after) { return; }
		const encoded = JSON.stringify(after);
		replacements.set(JSON.stringify(before), encoded);
		replacements.set("'" + before.replaceAll('\\', '\\\\').replaceAll("'", "\\'") + "'", encoded);
	}
	const code = source;
	if (target === 'resources/app/product.json') {
		if (branding.appName === 'Cursor' && branding.appLongName === 'Cursor') { return code; }
		const product = JSON.parse(code);
		product.nameShort = branding.appName;
		product.nameLong = branding.appLongName;
		return JSON.stringify(product, null, 2) + '\n';
	}
	const workbench = /\/workbench\.(?:desktop|glass)\.main\.js$/.test(target);
	if (workbench || target === 'resources/app/out/main.js') {
		replaceLiteral('Cursor Agents', branding.agentsWindowTitle);
	}
	if (!workbench) { return replaceLiterals(code, replacements); }
	for (const [key, original] of [['newAgentLabel', 'New Agent'], ['newChatLabel', 'New Chat'], ['welcomeTitle', 'Welcome to Cursor']]) {
		replaceLiteral(original, branding[key]);
	}
	replaceLiteral('Welcome to Cursor, {0}', branding.welcomeTitle + ', {0}');
	for (const [key, original] of [['openProjectLabel', 'Open project'], ['newProjectLabel', 'New project'],
		['cloneRepoLabel', 'Clone repo'], ['connectSshLabel', 'Connect via SSH']]) {
		replaceLiteral('<div>' + original, '<div>' + escapeHtml(branding[key]));
	}
	replaceLiteral('<div><div><div><span>Recent projects</span></div></div><div>',
		'<div><div><div><span>' + escapeHtml(branding.recentProjectsLabel) + '</span></div></div><div>');
	for (const [key, original, prefix] of [
		['settingsLabel', 'Settings', '<div class="flex gap-1.5 translate-x-[34px]"><div class="text-xs text-description-foreground font-light"></div><div class="flex flex-row gap-1.5 items-center text-description-foreground"><span class="w-0.5 h-0.5 rounded-full bg-description-foreground inline-block"></span><span class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80">'],
		['signInLabel', 'Sign in', '<div class="text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80 text-description-foreground translate-x-[34px]">'],
		['loadingLabel', 'Loading...', '<div class="text-xs text-description-foreground font-light opacity-50 translate-x-[34px]">']
	]) { replaceLiteral(prefix + original, prefix + escapeHtml(branding[key])); }
	return replaceLiterals(code, replacements);
}
