# Cursor Reversed

An editable reconstruction of the Windows x64 Cursor **3.25.6** client.
The project assembles recovered release JavaScript and matching vendored runtime
dependencies into a runnable client. It is not the authenticated original
TypeScript repository. See [PROVENANCE.md](PROVENANCE.md).

## Build and run

Requirements: Windows x64, Node.js 24+, npm, and several GB of free disk space.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm run build
npm run verify
npm start
```

Close the constructed client before rebuilding. `npm run dev` builds and starts
it. `npm start -- --classic` selects the editor window; `npm start -- --glass`
selects Agents. Pass an absolute workspace path after `--` to open it.
The default launch uses the application's native landing-page routing.

The build reads only files within this project. Python and the original Cursor
installation/recovery folder are unnecessary for ordinary builds.

## Edit the client

- `config/branding.json`: change `agentPlaceholder` (currently
  **Reversed by Quitcool**) and rebuild to customize both workbench variants.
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

## Local state and dependencies

Output is under `dist/`. The launcher creates an isolated `.local/profile/`;
sign in there if you need account-backed features. Existing account state is not
included. WSL 1.0.13 and SSH 1.1.16 extension payloads are included. AI services,
remote hosts, subscriptions, and server-side behavior remain external dependencies.
Fresh profiles start at the welcome page and disable automatic client updates.

`dist/`, `.local/`, `node_modules/`, caches, and logs are ignored. To transfer the
buildable project, include `src/`, `assets/`, `vendor/`, `config/`, `tools/`, both
package manifests, and the documentation. Keep all binary chunks intact.

Read [VULNERABILITY.md](VULNERABILITY.md) for the debugging exposure observed
during recovery, and [PROVENANCE.md](PROVENANCE.md) for origin and scope.

## Contributing and licensing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, source-editing guidance, and
pull request checks. Original reconstruction tooling under `tools/` and original
root documentation are available under the scoped [MIT license](LICENSE).
Recovered client code, shipped assets, imported metadata, and vendored payloads
are excluded and remain subject to their owners' terms. The repository has mixed
licensing; it is not a blanket MIT release of the Cursor client.
