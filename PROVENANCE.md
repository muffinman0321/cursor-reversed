# Provenance and reconstruction boundaries

## Target

- Cursor client: 3.25.6, Windows x64.
- Matching Electron runtime: 42.10.0.
- Runtime executable SHA-256:
  `e4983437e3b76fd9c99e6b8d3cf7c7d4237fed22203de9e97bc3a52804d5e2cb`.
- Reported `commit`: `f0df777c412b670d09e3eaf214967d779e67c080`.
- Reported `realCommit`: `f0df777c412b670d09e3eaf214967d779e67c088`.

## What the project contains

Recovered release JavaScript, readable release-code replacements from the prior
local reconstruction, editable text resources, and matching vendored binaries and
dependencies. First-party-path JavaScript includes bundled third-party code;
the path grouping is not a claim of exclusive authorship.

The one-time importer checked each application/runtime input against the prior
reconstruction's SHA-256 manifest. Source extraction checked exact reassembly for
each imported source. Metadata records baseline hashes, output paths, source
unit indexes, and byte ceilings. Branding is a deliberate customization.
Runtime/dependency chunks are content-addressed and validated when assembled.

This does not recover original private TypeScript, original source organization,
original variable names, unpublished build tooling, backend implementation, or
complete original schemas. Fragment labels are structural extraction aids.
The project tooling is newly authored; its build produces a release-derived
client rather than compiling Electron or native dependencies from source.

## Validation scope

Earlier checks on the preceding recovered client exercised editing/saving,
search, terminal, language services, chat, agent file writing, Tab acceptance,
a fixture MCP roundtrip, and an Ubuntu WSL remote terminal. Those are historical
checks on that client, not exhaustive current-project runtime parity proof.
SSH connection testing was deferred; full computer-use flows were not tested.
The current project's build and check commands validate their stated local
assembly and integrity properties. Account-backed behavior requires runtime
validation with an appropriate account and service availability.

## Licensing and distribution

The scoped [LICENSE](LICENSE) grants MIT terms for original reconstruction
tooling under `tools/` and original root documentation, to the extent of their
authors' rights. It excludes recovered application code, shipped assets, imported
payload metadata, vendored dependencies, and generated client output.

Cursor/Anysphere and other owners retain their rights in their shipped code,
assets, trademarks, binaries, and dependencies. This reconstruction does not
grant redistribution rights or apply a blanket open-source license to those
materials. Original shipped license and third-party notice payloads are retained
in the build. Evaluate the applicable terms before distributing the project.

Private account profiles, credentials, browser storage, and private validation
captures are not project inputs. Generated local profiles belong in `.local/`
and must not be included in a source upload.
