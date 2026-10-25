# Contributing to Cursor Reversed

Thanks for helping improve the reconstruction. Useful contributions include
clearer documentation, source navigation, reproducible build fixes, and focused
client changes with evidence that they work.

This is an independent, unofficial project, not affiliated with Anysphere.
Read [PROVENANCE.md](PROVENANCE.md) and the scoped [LICENSE](LICENSE) first.

## Set up a development copy

Requirements: Windows x64, Node.js 24 or newer, npm, Git, and several GB of free
disk space. Clone the repository to get started:

```powershell
git clone https://github.com/quitcool/cursor-reversed.git
cd cursor-reversed
git switch -c improve-your-feature
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm run build
npm run verify
npm start
```

To submit a pull request, fork `quitcool/cursor-reversed` on GitHub and use your
fork's clone URL instead of the upstream URL above.

Close the constructed client before rebuilding. Builds use this repository's
inputs; they must not depend on an installed Cursor or another recovery folder.
Python is needed only for the one-time importer, not ordinary builds.

## Find and edit the right files

- `tools/`: assembly, build, launch, import, and verification tooling.
- `config/branding.json`: the agent input placeholder customization.
- `src/core/`: extracted main-process, workbench, preload, and worker fragments.
- `src/extensions/`: extracted bundled-extension fragments.
- `src/data/` and `assets/`: editable text resources and configuration.
- `config/payload/` and `config/bundles/`: paged input and assembly indexes.
- `vendor/blobs/`: content-addressed runtime and dependency chunks.

To find an assembly:

```powershell
npm run find-source -- workbench.desktop
npm run find-source -- cursor-mcp/dist/main
```

Follow the reported `index.js` include comments into its `parts/` directory.
Fragments share their assembly's lexical scope. They can contain partial
expressions, strings, or comments, so they are not independent ES modules.
`.literal` continuations must also remain in order. Validate assembled code
rather than trying to execute each fragment separately.

Preserve include markers, ordering, and the 48 KiB source-unit ceiling. Keep the
byte-preserving `.gitattributes` rules for `src/`, `assets/`, and `vendor/`.
Avoid repository-wide formatting or line-ending conversions of recovered code.
Changes to fragment layout or extraction metadata should update the relevant
indexes and explain the transformation. Do not hand-edit hashed vendor chunks;
dependency changes require matching chunk identities, payload metadata, and
provenance.

## First-change walkthrough

For a small local exercise, change `agentPlaceholder` in `config/branding.json`,
close the running client, and run:

```powershell
npm run check
npm run build
npm run verify
npm start
```

Confirm the placeholder appears in the relevant agent UI. Restore personal
branding experiments before submitting an unrelated pull request.

## Validate your changes

For code, assembly, configuration, or payload changes, run `npm run check`,
`npm run build`, and `npm run verify`. Exercise the affected behavior in the
constructed client and record what you observed. Add focused regression tests
when a tooling change needs them; avoid tests that merely duplicate its code.
For documentation-only changes, check accuracy, links, and Markdown rendering;
a full client rebuild is unnecessary.

`npm run check -- --baseline` checks exact imported source bytes. It is useful
for extraction or round-trip investigations; intentional application edits can
make it fail. Do not rewrite baseline hashes just to conceal a changed output.
Describe deliberate byte changes in the pull request.

Verification checks the built manifest, current source/asset freshness, and
product checksums. Builds regenerate extension-integrity data while preserving
its verification policy. Passing these commands does not prove all UI behavior
or remote services work. Distinguish current observations from assumptions and
historical tests. Use your own authorized account for account-backed testing.

## Report bugs and propose larger changes

Before starting a large refactor or dependency update, open an issue describing
the problem and proposed approach. A useful bug report includes:

- Commit SHA, Windows version, Node/npm versions, and the command used.
- Minimal reproduction steps and expected versus observed behavior.
- Whether the problem occurs with a fresh local profile.
- Sanitized error output or a focused screenshot, if relevant.

Do not attach account profiles, tokens, cookies, authorization headers, private
workspace content, or unsanitized debugger captures. Review screenshots and logs
before posting. For a suspected vulnerability, provide a minimal reproduction
without private data or active exploitation; if GitHub private reporting is
enabled, use it for sensitive details. [VULNERABILITY.md](VULNERABILITY.md)
documents the existing debugging observation and its limits.

## Submit a pull request

1. Keep each change focused and explain why it is needed.
2. Update usage or provenance documentation when behavior or inputs change.
3. Include the relevant validation commands, results, and untested cases.
4. Review `git diff` and `git status --short` before committing.
5. Push your branch and open a pull request against `main`.

Keep `dist/`, `.local/`, `node_modules/`, caches, and private logs out of commits.
Avoid unrelated bulk regeneration of extracted source and metadata. Write a
short descriptive commit message, such as `Fix source include path handling`.

## Contribution licensing

By submitting original tooling or root-documentation contributions covered by
[LICENSE](LICENSE), you agree to license your contribution under its scoped MIT
terms and confirm you have the rights to do so. Retain existing copyright and
third-party notices. Changes to recovered application material remain subject
to its owners' terms; this project's MIT license does not relicense that code.
Clearly identify any third-party material and its origin and license.
