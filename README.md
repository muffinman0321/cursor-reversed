# Cursor Reversed

[![Animated demo: editing the agent placeholder, rebuilding, and launching Cursor Reversed](docs/media/cursor-reversed-edit-build-preview.gif)](https://github.com/quitcool/cursor-reversed/blob/main/docs/media/cursor-reversed-edit-build-demo.mp4)

*Edit → build → launch. Animated preview at normal speed.
[Watch the full recording](https://github.com/quitcool/cursor-reversed/blob/main/docs/media/cursor-reversed-edit-build-demo.mp4)
or [download the MP4](https://github.com/quitcool/cursor-reversed/raw/refs/heads/main/docs/media/cursor-reversed-edit-build-demo.mp4).*

**Cursor, reverse-engineered and reconstructed. Explore the client, edit its
source fragments, and build your own customized Windows client.**

> **Unofficial, independent project. Not affiliated with, endorsed by, or
> sponsored by Anysphere or Cursor. Cursor and related trademarks belong to
> their respective owners.**

[Getting started](#build-and-run) · [Editing guide](#edit-the-client) ·
[Contributing](CONTRIBUTING.md) · [Provenance](PROVENANCE.md) · [License scope](LICENSE)

This project reconstructs the Windows x64 Cursor **3.25.6** client from recovered
release JavaScript and matching vendored runtime dependencies. Its standalone
tooling assembles those inputs into a runnable client. The original private
TypeScript repository and server-side implementation have not been recovered.

## What you can do

- Explore **342 source assemblies** across the workbench, main process, workers,
  bundled extensions, and larger text resources.
- Edit **17,655 extracted source units**, each at most **48 KiB**, instead of
  working directly in giant release bundles.
- Customize UI branding, rebuild locally, and verify output integrity.
- Build from repository inputs without an existing Cursor installation.

The project combines original tooling with recovered third-party materials.
**Only the original tooling and root documentation are covered by the scoped MIT
license.** See [licensing](#contributing-and-licensing) before reusing materials.

## Build and run

Requirements: Windows x64, Node.js 24+, npm, and several GB of free disk space.

```powershell
git clone https://github.com/quitcool/cursor-reversed.git
cd cursor-reversed
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm run build
npm run verify
npm start
```

Close the constructed client before rebuilding. `npm run dev` builds and starts
it. The default launch restores the last editor workspace. `npm start -- --classic`
selects the editor window; `npm start -- --glass` explicitly selects Agents.
Pass an absolute workspace path after `--` to open it.

The build reads only files within this project. Python and the original Cursor
installation/recovery folder are unnecessary for ordinary builds.

The executable is written to `dist/Cursor.exe`. To open a workspace:

```powershell
npm start -- "C:\path\to\your\workspace"
```

## Edit the client

- `config/branding.json`: customize display names, English UI labels, and appearance.
- `config/launch.json`: choose startup mode and workspace restoration.
- `src/core/`: main process, workbench, workers, and preload code.
- `src/extensions/`: bundled extension code.
- `src/data/`: larger configuration, styles, and other text resources.
- `assets/`: small editable resources and configuration.
- `vendor/blobs/`: SHA-256 addressed native/runtime/dependency chunks.
- `config/payload/`: output-path-to-input mappings.
- `tools/`: project build, verification, and navigation utilities.

Find the source entry for an emitted application path:

```powershell
npm run find-source -- workbench.desktop
npm run find-source -- cursor-mcp/dist/main
npm run find-source -- out/main.js
```

Open the reported `index.js` and follow its include comments into `parts/`.
Every extracted unit is at most 48 KiB. These are ordered **shared-scope source
fragments**: some contain partial expressions, strings, or comments and are not
independently executable ES modules. `.literal` files preserve long raw text.
The assembler expands includes without inserting separators, preserving the
original lexical scope and execution order. Edit fragments in that context.
`bundle.json` and its paged indexes describe each assembly.

`npm run check` checks assembled JavaScript syntax and source-unit sizes.
`npm run check -- --baseline` additionally requires exact imported baseline bytes;
intentional source changes can make that optional baseline check fail.
`npm run verify` checks built file hashes, source freshness, and product checksums.
Extension integrity data is regenerated during builds while its verification
policy remains in place.

### Branding options

Text changes in `config/branding.json` require a rebuild:

- `agentPlaceholder`: agent input hint in both workbench variants; its original
  text is `Plan, Build, / for skills, @ for context`.
- `appName` and `appLongName`: product display names. Executable names, protocol
  identity, profiles, icons, and OS installation registrations are not renamed.
- `agentsWindowTitle`: the Agents window display title.
- `welcomeTitle`: English welcome title and its personalized fallback.
- `newAgentLabel` and `newChatLabel`: exact English new-agent/new-chat labels.
- `openProjectLabel`, `newProjectLabel`, `cloneRepoLabel`, `connectSshLabel`:
  landing-page action labels.
- `recentProjectsLabel`, `settingsLabel`, `signInLabel`, `loadingLabel`:
  landing-page text.

Text options target the corresponding release literals. Localized translations
and variants with different wording are not globally renamed. HTML label values
are escaped and inserted as text. Defaults preserve the release wording.

The `appearance` section applies editor/profile settings at the next launch:

- `colorTheme` and `iconTheme`: installed theme names/IDs.
- `fontFamily`, `fontSize` (6–100), and `fontLigatures` (boolean).
- `zoomLevel` (−8 to 8).
- `windowTitle`: an editor title template such as `${rootName} — My Editor`.
- `titleBarStyle`: `native` or `custom`; `sideBarLocation`: `left` or `right`.
- `colorCustomizations`: a map of workbench color IDs to hex colors, for example
  `{ "editor.background": "#111827", "statusBar.background": "#1d4ed8" }`.

`null` means no project override. Removing an applied appearance override
restores the previous user preference if it has not subsequently been changed
manually. Unrelated user settings and JSONC comments are preserved. Settings are
applied by `npm start`; restarting is sufficient for appearance-only changes.
Some settings apply only to the editor UI, and themes/fonts must be installed.

### Restore the last project

`config/launch.json` defaults to:

```json
{
  "windowMode": "classic",
  "restoreWindows": "one",
  "startupEditor": "none"
}
```

This launches the editor, restores its last saved window/workspace, and avoids
opening a welcome tab. The launcher no longer forces `--new-window`. Open a
project and close the app normally once so it can save its session. First launch
without a saved workspace can still show an empty window.

Use `restoreWindows: "all"` to restore all windows, or `"none"` to start without
restoring. `windowMode` also accepts `glass` (Agents) and `native` (release routing).
An explicit `--classic` or `--glass` argument overrides the configured mode.
Explicit workspace arguments take precedence over session restoration. Startup
editor choices include `none`, `welcomePage`, `newUntitledFile`,
`welcomePageInEmptyWorkbench`, and `terminal`.

## Local state and dependencies

Output is under `dist/`. The launcher creates an isolated `.local/profile/`;
sign in there if you need account-backed features. Existing account state is not
included. WSL 1.0.13 and SSH 1.1.16 extension payloads are included. AI services,
remote hosts, subscriptions, and server-side behavior remain external dependencies.
Fresh profiles use last-window restoration and disable automatic client updates.
Startup and appearance settings are managed from project configuration when
using `npm start`, including profiles created by earlier versions of the launcher.

`dist/`, `.local/`, `node_modules/`, caches, and logs are ignored. To transfer the
buildable project, include `src/`, `assets/`, `vendor/`, `config/`, `tools/`, both
package manifests, and the documentation. Keep all binary chunks intact.

Read [VULNERABILITY.md](VULNERABILITY.md) for the debugging exposure observed
during recovery, and [PROVENANCE.md](PROVENANCE.md) for origin and scope.

## Project status and limits

The local build, source-edit/rebuild workflow, syntax checks, baseline source
round trips, and output-integrity verification have been exercised. This is an
experimental reconstruction of a specific release, not an assurance of complete
feature parity or compatibility with future service changes.

- The native runtime and binary dependencies are vendored, not built from source.
- Source units preserve shared lexical scope; they are not recovered original
  TypeScript modules or independently executable ES modules.
- AI and account-backed features still depend on external services and applicable
  subscriptions. This project does not provide free backend access or alter billing.
- Historical feature checks, deferred SSH testing, and untested computer-use
  flows are described in [PROVENANCE.md](PROVENANCE.md).
- Debugging interfaces in the recovery were manually enabled; the observation
  does not establish default-open debugging ports in the shipped client.

## Help improve the project

Useful starting points include source navigation, clearer assembly labels,
focused tooling regression tests, and reproducible feature-validation reports.
For larger changes, [open an issue](https://github.com/quitcool/cursor-reversed/issues)
to discuss the approach first. Include reproduction steps and sanitized output
when reporting a problem.

Follow [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow and pull
request checks. Keep account data, local profiles, and generated output out of
contributions.

## Contributing and licensing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, source-editing guidance, and
pull request checks. Original reconstruction tooling under `tools/` and original
root documentation are available under the scoped [MIT license](LICENSE).
Recovered client code, shipped assets, imported metadata, and vendored payloads
are excluded and remain subject to their owners' terms. The repository has mixed
licensing; it is not a blanket MIT release of the Cursor client.
