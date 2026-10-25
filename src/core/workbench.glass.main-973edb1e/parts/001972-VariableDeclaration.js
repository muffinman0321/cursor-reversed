var w4f,
  C4f,
  T4f,
  ku0 = L({
    "conversationSearchExecutor.js"() {
      "use strict";

      E(), jsi(), hr(), Ve(), w4f = 1500, C4f = {
        local: vTr.LOCAL,
        "cloud-cache": vTr.CLOUD_CACHE
      }, T4f = class {
        constructor(t, e) {
          this.conversationSearchService = t, this.logService = e;
        }
        async execute(t, e) {
          const n = Date.now(),
            i = e.query.trim();
          if (i.length === 0) return Elt("Query must not be empty");
          const r = this.conversationSearchService.getAvailability();
          if (!r.available) return this.logService.info("[ConversationSearchExecutor] unavailable", {
            reason: r.reason,
            durationMs: Date.now() - n
          }), Elt(r.reason === "no-providers" ? "Conversation search is not available" : "Conversation search is disabled");
          if (t.signal.aborted) return Elt("Search cancelled");
          const s = new Pt();
          let o = [],
            a = !1,
            l = !1;
          const c = () => s.dispose();
          t.signal.addEventListener("abort", c, {
            once: !0
          }), s.add(On(() => t.signal.removeEventListener("abort", c)));
          try {
            const u = Math.min(Math.max(1, e.limit ?? 20), 100),
              d = this.conversationSearchService.search({
                text: i,
                limit: u + 1,
                includeArchived: !0,
                deadlineAt: Date.now() + w4f
              });
            s.add(d), s.add(d.onDidProgress(_ => {
              _.kind === "results" ? o = _.results : _.status === "rebuilding" ? a = !0 : _.status === "unavailable" && (l = !0);
            }));
            const h = await d.completion;
            if (t.signal.aborted) return Elt("Search cancelled");
            switch (h.status) {
              case "complete":
              case "deadline":
                break;
              case "cancelled":
                return Elt("Search cancelled");
              case "failed":
                return Elt("Conversation search failed");
              default:
                return h.status;
            }
            if (l) return Elt("Conversation search index is unavailable");
            const p = h.status === "deadline",
              f = o.length > u,
              g = o.slice(0, u);
            return this.logService.info("[ConversationSearchExecutor] complete", {
              durationMs: Date.now() - n,
              completionStatus: h.status,
              resultCount: g.length,
              truncated: f,
              partial: p,
              rebuilding: a
            }), new Vgn({
              result: {
                case: "success",
                value: new Jjo({
                  hits: g.map(Su0),
                  truncated: f,
                  partial: p,
                  rebuilding: a
                })
              }
            });
          } catch (u) {
            return t.signal.aborted ? Elt("Search cancelled") : (this.logService.warn("[ConversationSearchExecutor] failed", {
              durationMs: Date.now() - n,
              errorType: u instanceof Error ? u.name : "unknown"
            }), Elt("Conversation search failed"));
          } finally {
            s.dispose();
          }
        }
      };
    }
  }),
  z1l,
  E4f = L({
    "diagnosticsExecutor.js"() {
      "use strict";

      E(), NBt(), r6e(), oT(), $Ce(), Pqm(), z1l = class {
        constructor(t, e, n, i, r) {
          this.markerService = t, this.workspaceService = e, this.fileService = n, this.modelService = i, this.logService = r;
        }
        async execute(t, e, n) {
          this.logService.info(`[VscodeDiagnosticsExecutor] EXECUTE: ${e.path}`);
          try {
            const i = this.workspaceService.resolveRelativePath(e.path);
            if (!i) return new Ftt({
              result: {
                case: "fileNotFound",
                value: new tTr({
                  path: e.path
                })
              }
            });
            try {
              await this.fileService.stat(i);
            } catch {
              return new Ftt({
                result: {
                  case: "fileNotFound",
                  value: new tTr({
                    path: e.path
                  })
                }
              });
            }
            let r, s;
            const o = this.modelService.getModel(i);
            if (!o || o.isDisposed()) {
              const c = this.markerService.read({
                resource: i
              });
              return new Ftt({
                result: {
                  case: "success",
                  value: new JCr({
                    path: e.path,
                    diagnostics: c.map(u => this.convertMarkerToDiagnostic(u, s)),
                    totalDiagnostics: c.length
                  })
                }
              });
            }
            r = this.waitForProbablyFinished(o, 150, 6 * 1e3);
            let {
              linterErrors: a,
              status: l
            } = await this.getUpToDateLinterErrors(o);
            return l === "someOutOfDate" && (a = await r), s = this.resolveCurrentVersionId(o, a), this.logService.info(`[VscodeDiagnosticsExecutor] Returning ${a.length} linter errors`), new Ftt({
              result: {
                case: "success",
                value: new JCr({
                  path: e.path,
                  diagnostics: a.map(c => this.convertMarkerToDiagnostic(c, s)),
                  totalDiagnostics: a.length
                })
              }
            });
          } catch (i) {
            return this.logService.error(`[VscodeDiagnosticsExecutor] ERROR: ${i instanceof Error ? i.message : String(i)}`), new Ftt({
              result: {
                case: "error",
                value: new VUo({
                  path: e.path,
                  error: i instanceof Error ? i.message : String(i)
                })
              }
            });
          }
        }
        resolveCurrentVersionId(t, e) {
          if (!t.isDisposed()) return t.getVersionId();
          let n;
          for (const i of e) i.modelVersionId !== void 0 && (n = n === void 0 ? i.modelVersionId : Math.max(n, i.modelVersionId));
          return n;
        }
        async getUpToDateLinterErrors(t) {
          const e = this.markerService.read({
            resource: t.uri
          });
          if (t.isDisposed()) return {
            linterErrors: e,
            status: "noVersionId"
          };
          const n = t.getVersionId();
          if (e.every(i => i.modelVersionId === n || i.modelVersionId === void 0) && e.some(i => i.modelVersionId === n)) return {
            linterErrors: e,
            status: "upToDate"
          };
          {
            const i = e.filter(r => r.modelVersionId === n || r.modelVersionId === void 0);
            return e.some(r => r.modelVersionId !== void 0) ? {
              linterErrors: i,
              status: "someOutOfDate"
            } : e.length === 0 ? {
              linterErrors: i,
              status: "noLinterErrors"
            } : {
              linterErrors: i,
              status: "noVersionId"
            };
          }
        }
        waitForProbablyFinished(t, e, n) {
          const i = new L4(s => {
              const o = this.markerService.onMarkerChanged(a => {
                const l = t.uri.toString();
                a.some(c => c.toString() === l) && s.next(a);
              });
              return () => o.dispose();
            }),
            r = Date.now();
          return tTt(i.pipe(l0k(e), qXa(() => this.getUpToDateLinterErrors(t)), Rqm(s => s.status !== "someOutOfDate"), u0k(1), Tqm(n))).then(s => (this.logService?.info(`[VscodeDiagnosticsExecutor] Waited ${Date.now() - r}ms for linter errors to settle`, t.uri.toString()), s.linterErrors), s => (this.logService.info(`[VscodeDiagnosticsExecutor] Couldn't wait on latest linter errors: ${s instanceof Error ? s.message : String(s)}`), this.getUpToDateLinterErrors(t).then(o => o.linterErrors)));
        }
        convertMarkerToDiagnostic(t, e) {
          const n = t.modelVersionId,
            i = n !== void 0 && e !== void 0 && n < e;
          return new eTr({
            severity: this.convertSeverity(t.severity),
            range: new i6e({
              start: new kY({
                line: vg(t.startLineNumber),
                column: vg(t.startColumn)
              }),
              end: new kY({
                line: vg(t.endLineNumber),
                column: vg(t.endColumn)
              })
            }),
            message: t.message,
            source: t.source,
            code: typeof t.code == "string" ? t.code : t.code?.value,
            isStale: i
          });
        }
        convertSeverity(t) {
          switch (t) {
            case Qu.Error:
              return iyt.ERROR;
            case Qu.Warning:
              return iyt.WARNING;
            case Qu.Info:
              return iyt.INFORMATION;
            case Qu.Hint:
              return iyt.HINT;
            default:
              return iyt.UNSPECIFIED;
          }
        }
      };
    }
  }),
  I4f,
  wu0 = L({
    "gitDiffExecutor.js"() {
      "use strict";

      E(), qu(), I4f = class {
        constructor(t) {
          this.gitContextService = t;
        }
        async execute(t, e, n) {
          const i = await this.gitContextService.getDiff(e);
          if (i === void 0) throw new Error("Git diff provider returned no response");
          return new jke(i);
        }
      };
    }
  }),
  x4f,
  Cu0 = L({
    "lsExecutor.js"() {
      "use strict";

      E(), xtt(), zo(), A2(), Sn(), x4f = class {
        constructor(t, e, n, i, r, s) {
          this.remoteLsExecutor = t, this.terminalService = e, this.fileService = n, this.workspaceContextService = i, this.pathService = r, this.cursorIgnoreService = s;
        }
        filterBlockedEntries(t) {
          t.childrenDirs = t.childrenDirs.map(e => {
            const n = st.file(e.absPath),
              i = this.cursorIgnoreService.shouldIgnoreUriSync(n, void 0);
            return i?.type === "adminBlock" || i?.type === "cursorIgnore" ? (e.childrenDirs = [], e.childrenFiles = [], e) : (this.filterBlockedEntries(e), e);
          }), t.childrenFiles = t.childrenFiles.filter(e => {
            const n = t.absPath + "/" + e.name,
              i = st.file(n),
              r = this.cursorIgnoreService.shouldIgnoreUriSync(i, void 0);
            return !(r?.type === "adminBlock" || r?.type === "cursorIgnore");
          });
        }
        async getTerminalFileModificationTime(t) {
          try {
            const e = this.workspaceContextService.getWorkspace(),
              n = await SX(e, this.pathService),
              i = NIf(n),
              r = `${t}.txt`,
              s = st.joinPath(i, r);
            return (await this.fileService.stat(s)).mtime;
          } catch {
            return;
          }
        }
        async execute(t, e, n) {
          const i = e.path;
          if (i) {
            const l = this.workspaceContextService.resolveRelativePath(i),
              c = this.cursorIgnoreService.shouldIgnoreUriSync(l, void 0);
            if (c?.type === "adminBlock" || c?.type === "cursorIgnore") {
              let u = `Path '${i}' exists but is filtered out`;
              if (c.type === "cursorIgnore") {
                const h = c.source === "globalIgnore" ? "globalignore" : ".cursorignore";
                u = `Path '${i}' exists but is filtered out by ${h}`;
              } else c.type === "adminBlock" && (u = `Path '${i}' exists but is filtered out by admin blocklist`);
              return new fBt({
                result: {
                  case: "error",
                  value: new hri({
                    error: u
                  })
                }
              });
            }
          }
          const r = await this.remoteLsExecutor.execute(t, e, n);
          if (r.result.case !== "success") return r;
          const s = r.result.value.directoryTreeRoot;
          if (!s || (this.filterBlockedEntries(s), !Kes(s.absPath))) return r;
          const a = [];
          for (const l of s.childrenFiles) {
            const c = /^(\d+)\.txt$/.exec(l.name);
            if (c) {
              const u = this.terminalService.getInstanceFromId(+c[1]);
              if (u) {
                const d = u.capabilities.get(2);
                if (d) {
                  const p = d.commands.filter(b => b.command.trim()).slice(-5).map(b => new pri({
                      command: b.command,
                      exitCode: b.exitCode !== void 0 && !isNaN(b.exitCode) ? b.exitCode : void 0,
                      timestampMs: BigInt(b.timestamp),
                      durationMs: BigInt(b.duration)
                    })),
                    f = d.executingCommandObject,
                    g = f && new pri({
                      command: f.command,
                      exitCode: f.exitCode !== void 0 && !isNaN(f.exitCode) ? f.exitCode : void 0,
                      timestampMs: BigInt(f.timestamp),
                      durationMs: BigInt(f.duration)
                    }),
                    _ = await this.getTerminalFileModificationTime(u.instanceId);
                  l.terminalMetadata = new Zwr({
                    cwd: await u.getCwd(),
                    lastCommands: p,
                    lastModifiedMs: _ !== void 0 ? BigInt(_) : void 0,
                    currentCommand: g
                  });
                }
              }
            }
            a.push(l);
          }
          return s.childrenFiles = a, r;
        }
      };
    }
  });
function Tu0(t, e, n, i) {
  if (n.offset === void 0 && n.limit === void 0) return {
    content: t,
    rangeApplied: !1
  };
  if (t === "" || e === 0) return {
    content: t,
    rangeApplied: !1
  };
  const r = n.offset ?? 1,
    s = n.limit ?? (r < 0 ? Math.abs(r) : e),
    o = r < 0 ? Math.max(0, e + r) : Math.max(0, r - 1);
  if (o >= e) return {
    content: t,
    rangeApplied: !1
  };
  const a = Math.min(e, o + s);
  return {
    content: (i ?? t.split(`
`)).slice(o, a).join(`
`),
    rangeApplied: !0
  };
}
function Eu0(t, e, n, i) {
  if (t === 0 || n.length <= 1 && (n[0] ?? "") === "") return {
    content: "",
    rangeApplied: !1
  };
  const r = e.offset ?? 1,
    s = e.limit ?? (r < 0 ? Math.abs(r) : t),
    o = r < 0 ? Math.max(0, t + r) : Math.max(0, r - 1);
  if (o >= t) return {
    content: i(),
    rangeApplied: !1
  };
  const a = Math.min(t, o + s);
  return {
    content: n.slice(o, a).join(`
`),
    rangeApplied: !0
  };
}
function A4f(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) {
    const i = t.charCodeAt(n);
    if (i <= 127) e += 1;else if (i <= 2047) e += 2;else if (i >= 55296 && i <= 56319) {
      const r = n + 1 < t.length ? t.charCodeAt(n + 1) : 0;
      r >= 56320 && r <= 57343 ? (e += 4, n++) : e += 3;
    } else e += 3;
  }
  return e;
}
function Iu0(t, e) {
  let n = 0;
  for (const i of t) n += A4f(i);
  return t.length > 1 && (n += (t.length - 1) * e.length), n;
}
var R4f,
  xu0 = L({
    "readExecutor.js"() {
      "use strict";

      E(), TE(), _a(), moi(), zo(), fo(), za(), cG(), R4f = class {
        constructor(t, e, n, i, r, s, o, a) {
          this.remoteReadExecutor = t, this.modelService = e, this.workspaceContextService = n, this.cursorIgnoreService = i, this.notebookService = r, this.textResourceConfigurationService = o, this.textFileService = a, this.blobStore = new UD(s, void 0);
        }
        async execute(t, e, n) {
          const i = this.workspaceContextService.resolveRelativePath(e.path),
            r = this.cursorIgnoreService.shouldIgnoreUriSync(i, void 0);
          if (r?.type === "adminBlock" || r?.type === "cursorIgnore") return new fyt({
            result: {
              case: "permissionDenied",
              value: new hGo({
                path: e.path
              })
            }
          });
          const s = this.textFileService.files.get(i);
          let o = !1;
          s !== void 0 && !s.isDirty() && (await this.textFileService.files.resolve(i, {
            reload: {
              async: !1
            },
            reason: 3
          }), o = s.hasState(4) && !s.isDirty());
          const a = this.modelService.getModel(i);
          if (a && !o) {
            const f = a.getLineCount(),
              g = e.offset !== void 0 || e.limit !== void 0;
            let _, b, y;
            if (!g) _ = a.getValue(), b = BigInt(A4f(_)), y = !1;else {
              const k = a.getLinesContent();
              b = BigInt(Iu0(k, a.getEOL()));
              const w = Eu0(f, e, k, () => a.getValue());
              _ = w.content, y = w.rangeApplied;
            }
            let S = !1;
            return _.length > yti && (_ = _.substring(0, yti), S = !0), new fyt({
              result: {
                case: "success",
                value: new uvn({
                  path: e.path,
                  output: {
                    case: "content",
                    value: _
                  },
                  totalLines: f,
                  fileSize: b,
                  truncated: S,
                  rangeApplied: y
                })
              }
            });
          }
          if (this.notebookService.getNotebookTextModel(i)) try {
            const f = await this.notebookService.createNotebookTextDocumentSnapshot(i, 1, Qs.None),
              g = await aW(f),
              _ = g.toString(),
              b = _.split(`
`).length,
              y = BigInt(g.byteLength),
              S = Tu0(_, b, e);
            let k = S.content,
              w = !1;
            return k.length > yti && (k = k.substring(0, yti), w = !0), new fyt({
              result: {
                case: "success",
                value: new uvn({
                  path: e.path,
                  output: {
                    case: "content",
                    value: k
                  },
                  totalLines: b,
                  fileSize: y,
                  truncated: w,
                  rangeApplied: S.rangeApplied
                })
              }
            });
          } catch (f) {
            console.warn(`Failed to serialize notebook ${e.path}:`, f);
          }
          const u = this.textFileService.files.get(i)?.getEncoding() ?? this.textResourceConfigurationService.getValue(i, "files.encoding");
          let d = e;
          u && u !== "utf8" && (d = new poi({
            ...e,
            encodingHint: EWm(u)
          }));
          const h = await this.remoteReadExecutor.execute(t, d, n);
          if (h.result.case === "success" && h.result.value.output.case === "data") {
            const f = h.result.value.output.value,
              g = await Spe(f);
            return await this.blobStore.setBlob(t, g, f), new fyt({
              result: {
                case: "success",
                value: new uvn({
                  ...h.result.value,
                  outputBlobId: g
                })
              }
            });
          }
          if (h.result.case === "success" && h.result.value.output.case === "content" && h.result.value.output.value.length > 1e4) {
            const f = h.result.value.output.value,
              g = new TextEncoder().encode(f),
              _ = await Spe(g);
            return await this.blobStore.setBlob(t, _, g), new fyt({
              result: {
                case: "success",
                value: new uvn({
                  ...h.result.value,
                  outputBlobId: _
                })
              }
            });
          }
          return h;
        }
      };
    }
  }),
  N2i,
  P4f,
  ims = L({
    "glassWorkspaceLspConstants.js"() {
      "use strict";

      E(), N2i = "glass.getWorkspaceLspEnabled", P4f = 6e4;
    }
  });
function rms(t, e) {
  return t.getComposerSmartModeAutoRun(e);
}
function M4f(t, e, n) {
  return t.smartModeClassifierAutoModeEnabled = rms(e, n), t;
}
function D4f(t, e) {
  return t.getHostedChildSmartModeAutoRun(e);
}
var sms = L({
    "composerSmartModeClassifierAutoMode.js"() {
      "use strict";

      E();
    }
  }),
  V1l,
  K1l,
  N4f = L({
    "devSmartModeBlock.js"() {
      "use strict";

      E(), V1l = "cursor/devForceNextSmartModeClassifierBlockToken", K1l = "cursor/devDelayNextSmartModeClassifierToken";
    }
  });
function Y1l(t) {
  return new Kde({
    fullPath: pXa,
    content: rSk(t),
    type: new tyt({
      type: {
        case: "global",
        value: new Dgn()
      }
    }),
    source: Mgn.USER,
    environments: ["local"]
  });
}
function X1l(t) {
  return rGm(t) === "origin" ? Y1l([{
    forge: "origin"
  }]) : Y1l([]);
}
async function L4f(t) {
  if (!t.isAuthenticated) {
    t.cache.clear();
    return;
  }
  const e = [...new Set(t.repos.map(r => EO(r.remoteUrl?.trim() ?? "")).filter(r => r.length > 0))];
  let n;
  try {
    n = await t.getDashboardClient();
    const r = await n.getRepoSourcePreference?.(t.teamId !== void 0 ? {
      teamId: t.teamId
    } : {});
    r !== void 0 && t.cache.syncRepoSourcePreference(r.effectivePreference);
  } catch {}
  if (e.length === 0) return X1l(t.repos);
  const i = [];
  for (const r of e) {
    const s = t.cache.get(t.teamId, r);
    if (s !== void 0) {
      i.push(s);
      continue;
    }
    n ??= await t.getDashboardClient();
    let o;
    try {
      const a = await n.resolvePrCreationForge({
        repoUrl: r,
        teamId: t.teamId
      });
      o = {
        forge: a.forge === BZr.ORIGIN ? "origin" : "github",
        repoUrl: a.repoUrl || r,
        switchedFromRepoUrl: a.switched ? r : void 0
      }, t.cache.set(t.teamId, r, o);
    } catch {
      o = {
        forge: rGm([{
          remoteUrl: r
        }]),
        repoUrl: r
      };
    }
    i.push(o);
  }
  return Y1l(i);
}
function Au0(t, e) {
  const n = (t ?? []).filter(i => i.fullPath !== pXa);
  return e === void 0 ? n : [...n, e];
}
var O4f,
  Q1l,
  F4f = L({
    "localPrCreationForgeRequestContext.js"() {
      "use strict";

      E(), zo(), Dtt(), Mu(), O4f = 6e4, Q1l = class {
        constructor(t = O4f, e = Date.now) {
          this.ttlMs = t, this.now = e, this.entries = new Map();
        }
        clear() {
          this.entries.clear();
        }
        syncRepoSourcePreference(t) {
          t !== this.lastRepoSourcePreference && (this.entries.clear(), this.lastRepoSourcePreference = t);
        }
        syncTeam(t) {
          t !== this.lastTeamId && (this.entries.clear(), this.lastTeamId = t);
        }
        get(t, e) {
          this.syncTeam(t);
          const n = this.entries.get(e);
          if (n !== void 0) {
            if (this.now() >= n.expiresAtMs) {
              this.entries.delete(e);
              return;
            }
            return n.resolution;
          }
        }
        set(t, e, n) {
          this.syncTeam(t), this.entries.set(e, {
            resolution: n,
            expiresAtMs: this.now() + this.ttlMs
          });
        }
      };
    }
  });
function Ru0(t) {
  switch (t) {
    case "self":
      return z$e.SELF;
    case "peer":
      return z$e.PEER;
    case "share":
      return z$e.SHARE;
    case "principal":
      return z$e.PRINCIPAL;
    default:
      return t;
  }
}
var Z1l,
  oms,
  B4f = L({
    "requestContextExecutor.js"() {
      "use strict";

      E(), Dtt(), _a(), Ote(), ds(), wu(), wr(), ims(), sms(), Mu(), N4f(), tms(), F4f(), Z1l = new Kde({
        fullPath: "Glass confetti cannon guidance",
        content: "Celebrate a verified, hard-won milestone in substantial multi-turn work by calling `show_confetti` on `cursor-app-control`. Examples include opening a PR after extensive iteration, getting CI green after repeated fixes, or landing a difficult fix. Use it at most once per milestone, never for routine work; if unavailable, skip it silently.",
        type: new tyt({
          type: {
            case: "global",
            value: new Dgn()
          }
        })
      }), oms = class {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          this.remoteRequestContextExecutor = t, this.storageService = e, this.reactiveStorageService = n, this.adminSettingsService = i, this.composerModesService = r, this.composerEffectiveAllowlistService = s, this._workspaceContextService = o, this.fileService = a, this.pathService = l, this.environmentService = c, this.commandService = u, this.isWorktree = d, this.cursorAuthenticationService = h, this.runtimeChecks = p, this.localPrCreationForgeCache = new Q1l();
        }
        getPermissionsAutoRunInstructionsProto(t) {
          if (!(t.allowInstructions.length === 0 && t.blockInstructions.length === 0)) return new u6e({
            allowInstructions: t.allowInstructions,
            blockInstructions: t.blockInstructions
          });
        }
        getAdminAutoRunInstructionsProto() {
          const t = this.adminSettingsService.getCached(),
            e = t.autoReview,
            n = t.autoRunControls?.enabled === !0 && (t.autoRunControls.enableSmartAuto ?? t.autoRunControls.enableRunEverything) === !0;
          if (!(e === void 0 || !n)) return new u6e({
            allowInstructions: e.allowInstructions,
            blockInstructions: e.blockInstructions
          });
        }
        async isGlassWorkspaceLspEnabled() {
          if (!this.environmentService.isGlass) return !1;
          try {
            return (await this.commandService.executeCommand(N2i)) ?? !1;
          } catch {
            return !1;
          }
        }
        resolveAgentStoreConversationId(t, e) {
          try {
            const i = t.get(mIt)?.conversationId?.trim();
            if (i !== void 0 && i.length > 0) return i;
          } catch {}
          const n = e.notesSessionId?.trim();
          if (n !== void 0 && n.length > 0) return n;
        }
        shouldResumeAgentStore(t) {
          try {
            return t.get(mIt)?.resumeAgentStore === !0;
          } catch {
            return !1;
          }
        }
        async fetchMountedAgentStores(t, e) {
          const n = this.resolveAgentStoreConversationId(t, e);
          if (n === void 0) return [];
          try {
            return ((await this.commandService.executeCommand(uNo, {
              conversationId: n,
              ...(this.shouldResumeAgentStore(t) ? {
                resume: !0
              } : {})
            }))?.stores ?? []).map(r => new Gsi({
              path: r.path,
              kind: Ru0(r.kind),
              alias: r.alias,
              readOnly: r.readOnly === !0
            }));
          } catch {
            return [];
          }
        }
        applyMountedAgentStoresToEnv(t, e) {
          return new jtt({
            ...t,
            mountedAgentStores: [...e]
          });
        }
        async resolveLocalPrCreationForgeRule(t) {
          const e = this.cursorAuthenticationService.isAuthenticated(),
            n = (t?.gitRepos ?? []).map(i => ({
              remoteUrl: i.remoteUrl,
              isOriginBacked: i.isOriginBacked
            }));
          if (!this.runtimeChecks.isPrCreationForgeGuidanceEnabled()) {
            this.localPrCreationForgeCache.clear();
            return;
          }
          try {
            return await L4f({
              repos: n,
              isAuthenticated: e,
              teamId: this.cursorAuthenticationService.getTeamId(),
              getDashboardClient: () => this.cursorAuthenticationService.dashboardClient(),
              cache: this.localPrCreationForgeCache
            });
          } catch {
            return e ? X1l(n) : void 0;
          }
        }
        consumeDevSmartModeClassifierToken(t) {
          if (this.environmentService.isBuilt) return;
          const e = this.storageService.get(t, -1);
          return e !== void 0 && e.length > 0 && this.storageService.remove(t, -1), e;
        }
        async execute(t, e, n) {
          const i = this.remoteRequestContextExecutor.execute(t, e, n),
            r = this.fetchMountedAgentStores(t, e),
            s = this.isGlassWorkspaceLspEnabled();
          r.then(void 0, () => {}), s.then(void 0, () => {});
          const o = await i;
          if (o.result.case !== "success") return o;
          const a = o.result.value.requestContext,
            l = this.resolveLocalPrCreationForgeRule(a);
          let c = a?.env ?? new jtt(),
            u;
          if (c !== void 0) {
            const U = this.consumeDevSmartModeClassifierToken(V1l),
              j = this.consumeDevSmartModeClassifierToken(K1l),
              $ = this.composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
              H = this.resolveAgentStoreConversationId(t, e),
              W = this.composerModesService.getComposerAutoRun(H),
              K = this.composerModesService.getComposerFullAutoRun(H) && !$;
            let G;
            W ? K ? G = "unrestricted" : G = "allowlist" : G = "manual";
            const Y = this.reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
              Q = Lh(this.storageService, "sandboxSupported") && !Y,
              X = Lh(this.storageService, "sandboxAutoRunSettingEnabled") ?? !0,
              ee = G === "allowlist",
              te = this.adminSettingsService.getCached().autoRunControls?.sandboxingControls?.sandboxing === Mqt.DISABLED,
              ie = Q && ee && X && this._workspaceContextService.getWorkspace().folders.length >= 1 && !te;
            u = M4f(new jtt({
              ...c,
              sandboxEnabled: ie,
              sandboxSupported: Q
            }), this.composerModesService, H), U !== void 0 && U.length > 0 && (u.devForceNextSmartModeClassifierBlockToken = U), j !== void 0 && j.length > 0 && (u.devDelayNextSmartModeClassifierToken = j);
          }
          const h = this.reactiveStorageService.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3 ?? !0,
            f = this.reactiveStorageService.applicationUserPersistentStorage.composerState.isWebFetchToolEnabled ?? !0,
            g = this.adminSettingsService.isAttributionDisabledByAdmin(),
            _ = !g && (Lh(this.storageService, "attributeCommitsToAgent") ?? !0),
            b = !g && (Lh(this.storageService, "attributePRsToAgent") ?? !0),
            [y, S, k] = await Promise.all([r, s, l]);
          u !== void 0 && (c = this.applyMountedAgentStoresToEnv(u, y));
          const w = !this.isWorktree && (!this.environmentService.isGlass || S),
            T = this.getAdminAutoRunInstructionsProto(),
            A = this.runtimeChecks.isAdminCommandDenylistEnforcementKilled() ? [] : [...(this.adminSettingsService.getCached().autoRunControls?.adminCommandDenylist?.rules ?? [])],
            P = (T?.allowInstructions.length ?? 0) > 0 || (T?.blockInstructions.length ?? 0) > 0,
            M = Au0(a?.rules ?? [], k);
          let N = M;
          this.environmentService.isGlass && this.runtimeChecks.isConfettiCannonFeatureEnabled() && !this.runtimeChecks.isMotionReduced() && Lh(this.storageService, "agentConfettiCannonEnabled") && (N = [...M, Z1l]);
          const O = new hZ({
            ...a,
            env: c,
            rules: N,
            webSearchEnabled: h,
            webFetchEnabled: f,
            readLintsEnabled: w,
            commitAttributionMessage: _ ? "enabled" : void 0,
            prAttributionMessage: b ? "enabled" : void 0,
            userPermissionsAutoRun: P ? void 0 : this.getPermissionsAutoRunInstructionsProto(this.composerEffectiveAllowlistService.getPermissionsFileAutoRunInstructions()),
            projectPermissionsAutoRun: P ? void 0 : this.getPermissionsAutoRunInstructionsProto(this.composerEffectiveAllowlistService.getProjectPermissionsFileAutoRunInstructions()),
            adminPermissionsAutoRun: T,
            adminCommandDenylist: A
          });
          return new Hsi({
            result: {
              case: "success",
              value: new Wsi({
                requestContext: O
              })
            }
          });
        }
      }, oms = Ae([F(6, kr), F(10, sr)], oms);
    }
  }),
  U4f,
  Pu0 = L({
    "writeExecutor.js"() {
      "use strict";

      E(), dGo(), zo(), U4f = class {
        constructor(t, e, n, i) {
          this.remoteWriteExecutor = t, this.workspaceContextService = e, this.textResourceConfigurationService = n, this.textFileService = i;
        }
        async execute(t, e, n) {
          const i = this.workspaceContextService.resolveRelativePath(e.path),
            s = this.textFileService.files.get(i)?.getEncoding() ?? this.textResourceConfigurationService.getValue(i, "files.encoding");
          let o = e;
          return s && s !== "utf8" && (o = new uGo({
            ...e,
            encodingHint: EWm(s)
          })), this.remoteWriteExecutor.execute(t, o, n);
        }
      };
    }
  });
function Mu0(t) {
  return new Kgn({
    scopedTo: t.scopedTo,
    content: "",
    description: t.description,
    disabledEnvironments: t.disabledEnvironments,
    disableModelInvocation: t.disableModelInvocation,
    environments: t.environments,
    fullPath: t.fullPath,
    gitRemoteOrigin: t.gitRemoteOrigin,
    globs: t.globs,
    marketplace: t.marketplace,
    marketplaceId: t.marketplaceId,
    parseError: t.parseError,
    plugin: t.plugin,
    pluginId: t.pluginId,
    argumentHint: t.argumentHint,
    disableUserInvocation: t.disableUserInvocation
  });
}
function Du0(t) {
  return t.disableModelInvocation ? t.plugin !== void 0 || t.marketplace !== void 0 || t.pluginId !== void 0 || t.marketplaceId !== void 0 : !0;
}
function Nu0(t, e) {
  const n = new Set(e.map(i => i.fullPath).filter(i => i.length > 0));
  return n.size === 0 ? t : t.filter(i => i.type?.type.case !== "agentFetched" || !n.has(i.fullPath));
}
function Lu0(t) {
  const e = t.userRules.filter(i => !i.isGenerated).map(i => new Kde({
    fullPath: i.id,
    content: i.knowledge,
    type: new tyt({
      type: {
        case: "global",
        value: new Dgn({})
      }
    }),
    source: Mgn.USER
  }));
  return [...t.teamRules.map(i => {
    const r = i.globs ?? [],
      s = r.length > 0 ? new tyt({
        type: {
          case: "fileGlobbed",
          value: new GUo({
            globs: r
          })
        }
      }) : new tyt({
        type: {
          case: "global",
          value: new Dgn({})
        }
      });
    return new Kde({
      fullPath: i.filename,
      content: i.body,
      type: s,
      source: Mgn.TEAM,
      isRequired: i.isRequired === !0
    });
  }), ...e];
}
function Ou0(t) {
  const e = t?.trim();
  if (e) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: e
    }).format(new Date(0)), e;
  } catch {
    return;
  }
}
function Fu0(t, e, n) {
  const i = t.getResolvedMcpSnapshots();
  return Bu0(i, e, n);
}
function j4f(t, e) {
  return t === void 0 ? {} : e ? {
    inputSchemaJson: JSON.stringify(t)
  } : {
    inputSchema: Lj.fromJson(t)
  };
}
function Bu0(t, e, n) {
  const i = [],
    r = [],
    s = [];
  for (const o of t) {
    if (!n || sef.has(o.serverIdentifier)) for (const c of o.tools) i.push(new H$e({
      name: `${o.serverIdentifier}-${c.name}`,
      providerIdentifier: o.serverName,
      toolName: c.name,
      description: c.description,
      ...j4f(c.inputSchema, e)
    }));
    const l = o.instructions?.trim();
    l && r.push(new dsi({
      serverName: o.serverName,
      instructions: l,
      serverIdentifier: o.serverIdentifier
    })), s.push(new hsi({
      serverIdentifier: o.serverIdentifier,
      serverName: o.serverName,
      plugin: o.plugin,
      marketplace: o.marketplace,
      pluginDbId: o.pluginId,
      marketplaceId: o.marketplaceId,
      serverUseInstructions: l || void 0,
      tools: o.tools.map(c => new iTr({
        toolName: c.name,
        ...Oa0(c.annotations),
        ...(n ? {} : {
          description: c.description,
          ...j4f(c.inputSchema, e)
        })
      }))
    }));
  }
  return {
    tools: i,
    mcpInstructions: r,
    mcpMetaToolOptions: new rTr({
      enabled: !0,
      mcpDescriptors: s
    }),
    sourceServers: [...t]
  };
}