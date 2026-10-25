import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { root, inside } from './lib/paths.mjs';
import { readJson, writeJson } from './lib/io.mjs';
import { configureProfile, launchArguments } from './lib/profile.mjs';
const executable = inside(root, 'dist/Cursor.exe');
if (!fs.existsSync(executable) || !fs.existsSync(inside(root, '.local/build.json'))) {
	throw new Error('Run npm run build before starting the client.');
}
if (process.platform !== 'win32' || process.arch !== 'x64') { throw new Error('The vendored runtime requires Windows x64.'); }
const profile = inside(root, '.local/profile');
const extensions = inside(root, 'dist/extensions');
fs.mkdirSync(profile, { recursive: true });
fs.mkdirSync(extensions, { recursive: true });
const settings = inside(profile, 'User/settings.json');
const launch = readJson(inside(root, 'config/launch.json'));
const branding = readJson(inside(root, 'config/branding.json'));
const managed = inside(root, '.local/managed-settings.json');
const configured = configureProfile(fs.existsSync(settings) ? fs.readFileSync(settings, 'utf8') : '{\n  "update.mode": "none"\n}\n',
	fs.existsSync(managed) ? readJson(managed) : {}, branding, launch);
fs.mkdirSync(inside(profile, 'User'), { recursive: true });
fs.writeFileSync(settings, configured.text);
writeJson(managed, configured.state);
const extensionIndex = inside(extensions, 'extensions.json');
if (!fs.existsSync(extensionIndex) && fs.existsSync(inside(root, 'config/extensions.json'))) {
	writeJson(extensionIndex, readJson(inside(root, 'config/extensions.json')));
}
const environment = { ...process.env };
delete environment.ELECTRON_RUN_AS_NODE;
const child = spawn(executable, [`--user-data-dir=${profile}`, `--extensions-dir=${extensions}`,
	...launchArguments(launch, process.argv.slice(2))], { cwd: root, detached: true, stdio: 'ignore', env: environment });
child.on('error', error => { console.error(error.message); process.exitCode = 1; });
child.once('spawn', () => {
	writeJson(inside(root, '.local/launch.json'), { pid: child.pid, executable, profile });
	console.log(`Started constructed client (PID ${child.pid}).`);
	child.unref();
});
