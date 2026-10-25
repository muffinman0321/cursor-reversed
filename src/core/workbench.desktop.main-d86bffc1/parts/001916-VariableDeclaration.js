var z$h,
  K$h,
  Y$h,
  b3_ = W({
    "conversationSearchExecutor.js"() {
      "use strict";

      I(), VNn(), yi(), we(), z$h = 1500, K$h = {
        local: _Gi.LOCAL,
        "cloud-cache": _Gi.CLOUD_CACHE
      }, Y$h = class {
        constructor(e, t) {
          this.conversationSearchService = e, this.logService = t;
        }
        async execute(e, t) {
          const n = Date.now(),
            i = t.query.trim();
          if (i.length === 0) return w$e("Query must not be empty");
          const r = this.conversationSearchService.getAvailability();
          if (!r.available) return this.logService.info("[ConversationSearchExecutor] unavailable", {
            reason: r.reason,
            durationMs: Date.now() - n
          }), w$e(r.reason === "no-providers" ? "Conversation search is not available" : "Conversation search is disabled");
          if (e.signal.aborted) return w$e("Search cancelled");
          const s = new We();
          let o = [],
            a = !1,
            c = !1;
          const l = () => s.dispose();
          e.signal.addEventListener("abort", l, {
            once: !0
          }), s.add(en(() => e.signal.removeEventListener("abort", l)));
          try {
            const u = Math.min(Math.max(1, t.limit ?? 20), 100),
              h = this.conversationSearchService.search({
                text: i,
                limit: u + 1,
                includeArchived: !0,
                deadlineAt: Date.now() + z$h
              });
            s.add(h), s.add(h.onDidProgress(b => {
              b.kind === "results" ? o = b.results : b.status === "rebuilding" ? a = !0 : b.status === "unavailable" && (c = !0);
            }));
            const p = await h.completion;
            if (e.signal.aborted) return w$e("Search cancelled");
            switch (p.status) {
              case "complete":
              case "deadline":
                break;
              case "cancelled":
                return w$e("Search cancelled");
              case "failed":
                return w$e("Conversation search failed");
              default:
                return p.status;
            }
            if (c) return w$e("Conversation search index is unavailable");
            const g = p.status === "deadline",
              f = o.length > u,
              v = o.slice(0, u);
            return this.logService.info("[ConversationSearchExecutor] complete", {
              durationMs: Date.now() - n,
              completionStatus: p.status,
              resultCount: v.length,
              truncated: f,
              partial: g,
              rebuilding: a
            }), new TGt({
              result: {
                case: "success",
                value: new AJs({
                  hits: v.map(_3_),
                  truncated: f,
                  partial: g,
                  rebuilding: a
                })
              }
            });
          } catch (u) {
            return e.signal.aborted ? w$e("Search cancelled") : (this.logService.warn("[ConversationSearchExecutor] failed", {
              durationMs: Date.now() - n,
              errorType: u instanceof Error ? u.name : "unknown"
            }), w$e("Conversation search failed"));
          } finally {
            s.dispose();
          }
        }
      };
    }
  }),
  N2o,
  X$h = W({
    "diagnosticsExecutor.js"() {
      "use strict";

      I(), Iwt(), j1e(), W_(), Qhe(), ZKd(), N2o = class {
        constructor(e, t, n, i, r) {
          this.markerService = e, this.workspaceService = t, this.fileService = n, this.modelService = i, this.logService = r;
        }
        async execute(e, t, n) {
          this.logService.info(`[VscodeDiagnosticsExecutor] EXECUTE: ${t.path}`);
          try {
            const i = this.workspaceService.resolveRelativePath(t.path);
            if (!i) return new E8e({
              result: {
                case: "fileNotFound",
                value: new eGi({
                  path: t.path
                })
              }
            });
            try {
              await this.fileService.stat(i);
            } catch {
              return new E8e({
                result: {
                  case: "fileNotFound",
                  value: new eGi({
                    path: t.path
                  })
                }
              });
            }
            let r, s;
            const o = this.modelService.getModel(i);
            if (!o || o.isDisposed()) {
              const l = this.markerService.read({
                resource: i
              });
              return new E8e({
                result: {
                  case: "success",
                  value: new QWi({
                    path: t.path,
                    diagnostics: l.map(u => this.convertMarkerToDiagnostic(u, s)),
                    totalDiagnostics: l.length
                  })
                }
              });
            }
            r = this.waitForProbablyFinished(o, 150, 6 * 1e3);
            let {
              linterErrors: a,
              status: c
            } = await this.getUpToDateLinterErrors(o);
            return c === "someOutOfDate" && (a = await r), s = this.resolveCurrentVersionId(o, a), this.logService.info(`[VscodeDiagnosticsExecutor] Returning ${a.length} linter errors`), new E8e({
              result: {
                case: "success",
                value: new QWi({
                  path: t.path,
                  diagnostics: a.map(l => this.convertMarkerToDiagnostic(l, s)),
                  totalDiagnostics: a.length
                })
              }
            });
          } catch (i) {
            return this.logService.error(`[VscodeDiagnosticsExecutor] ERROR: ${i instanceof Error ? i.message : String(i)}`), new E8e({
              result: {
                case: "error",
                value: new yQs({
                  path: t.path,
                  error: i instanceof Error ? i.message : String(i)
                })
              }
            });
          }
        }
        resolveCurrentVersionId(e, t) {
          if (!e.isDisposed()) return e.getVersionId();
          let n;
          for (const i of t) i.modelVersionId !== void 0 && (n = n === void 0 ? i.modelVersionId : Math.max(n, i.modelVersionId));
          return n;
        }
        async getUpToDateLinterErrors(e) {
          const t = this.markerService.read({
            resource: e.uri
          });
          if (e.isDisposed()) return {
            linterErrors: t,
            status: "noVersionId"
          };
          const n = e.getVersionId();
          if (t.every(i => i.modelVersionId === n || i.modelVersionId === void 0) && t.some(i => i.modelVersionId === n)) return {
            linterErrors: t,
            status: "upToDate"
          };
          {
            const i = t.filter(r => r.modelVersionId === n || r.modelVersionId === void 0);
            return t.some(r => r.modelVersionId !== void 0) ? {
              linterErrors: i,
              status: "someOutOfDate"
            } : t.length === 0 ? {
              linterErrors: i,
              status: "noLinterErrors"
            } : {
              linterErrors: i,
              status: "noVersionId"
            };
          }
        }
        waitForProbablyFinished(e, t, n) {
          const i = new yF(s => {
              const o = this.markerService.onMarkerChanged(a => {
                const c = e.uri.toString();
                a.some(l => l.toString() === c) && s.next(a);
              });
              return () => o.dispose();
            }),
            r = Date.now();
          return xCt(i.pipe(sVv(t), jpo(() => this.getUpToDateLinterErrors(e)), XKd(s => s.status !== "someOutOfDate"), aVv(1), Ujv(n))).then(s => (this.logService?.info(`[VscodeDiagnosticsExecutor] Waited ${Date.now() - r}ms for linter errors to settle`, e.uri.toString()), s.linterErrors), s => (this.logService.info(`[VscodeDiagnosticsExecutor] Couldn't wait on latest linter errors: ${s instanceof Error ? s.message : String(s)}`), this.getUpToDateLinterErrors(e).then(o => o.linterErrors)));
        }
        convertMarkerToDiagnostic(e, t) {
          const n = e.modelVersionId,
            i = n !== void 0 && t !== void 0 && n < t;
          return new JWi({
            severity: this.convertSeverity(e.severity),
            range: new G1e({
              start: new q$({
                line: nm(e.startLineNumber),
                column: nm(e.startColumn)
              }),
              end: new q$({
                line: nm(e.endLineNumber),
                column: nm(e.endColumn)
              })
            }),
            message: e.message,
            source: e.source,
            code: typeof e.code == "string" ? e.code : e.code?.value,
            isStale: i
          });
        }
        convertSeverity(e) {
          switch (e) {
            case ac.Error:
              return ott.ERROR;
            case ac.Warning:
              return ott.WARNING;
            case ac.Info:
              return ott.INFORMATION;
            case ac.Hint:
              return ott.HINT;
            default:
              return ott.UNSPECIFIED;
          }
        }
      };
    }
  }),
  Z$h,
  y3_ = W({
    "gitDiffExecutor.js"() {
      "use strict";

      I(), Su(), Z$h = class {
        constructor(e) {
          this.gitContextService = e;
        }
        async execute(e, t, n) {
          const i = await this.gitContextService.getDiff(t);
          if (i === void 0) throw new Error("Git diff provider returned no response");
          return new Hue(i);
        }
      };
    }
  }),
  Q$h,
  S3_ = W({
    "lsExecutor.js"() {
      "use strict";

      I(), YUe(), Il(), UR(), Qt(), Q$h = class {
        constructor(e, t, n, i, r, s) {
          this.remoteLsExecutor = e, this.terminalService = t, this.fileService = n, this.workspaceContextService = i, this.pathService = r, this.cursorIgnoreService = s;
        }
        filterBlockedEntries(e) {
          e.childrenDirs = e.childrenDirs.map(t => {
            const n = Ae.file(t.absPath),
              i = this.cursorIgnoreService.shouldIgnoreUriSync(n, void 0);
            return i?.type === "adminBlock" || i?.type === "cursorIgnore" ? (t.childrenDirs = [], t.childrenFiles = [], t) : (this.filterBlockedEntries(t), t);
          }), e.childrenFiles = e.childrenFiles.filter(t => {
            const n = e.absPath + "/" + t.name,
              i = Ae.file(n),
              r = this.cursorIgnoreService.shouldIgnoreUriSync(i, void 0);
            return !(r?.type === "adminBlock" || r?.type === "cursorIgnore");
          });
        }
        async getTerminalFileModificationTime(e) {
          try {
            const t = this.workspaceContextService.getWorkspace(),
              n = await mH(t, this.pathService),
              i = BPh(n),
              r = `${e}.txt`,
              s = Ae.joinPath(i, r);
            return (await this.fileService.stat(s)).mtime;
          } catch {
            return;
          }
        }
        async execute(e, t, n) {
          const i = t.path;
          if (i) {
            const c = this.workspaceContextService.resolveRelativePath(i),
              l = this.cursorIgnoreService.shouldIgnoreUriSync(c, void 0);
            if (l?.type === "adminBlock" || l?.type === "cursorIgnore") {
              let u = `Path '${i}' exists but is filtered out`;
              if (l.type === "cursorIgnore") {
                const p = l.source === "globalIgnore" ? "globalignore" : ".cursorignore";
                u = `Path '${i}' exists but is filtered out by ${p}`;
              } else l.type === "adminBlock" && (u = `Path '${i}' exists but is filtered out by admin blocklist`);
              return new kkt({
                result: {
                  case: "error",
                  value: new fDn({
                    error: u
                  })
                }
              });
            }
          }
          const r = await this.remoteLsExecutor.execute(e, t, n);
          if (r.result.case !== "success") return r;
          const s = r.result.value.directoryTreeRoot;
          if (!s || (this.filterBlockedEntries(s), !Szi(s.absPath))) return r;
          const a = [];
          for (const c of s.childrenFiles) {
            const l = /^(\d+)\.txt$/.exec(c.name);
            if (l) {
              const u = this.terminalService.getInstanceFromId(+l[1]);
              if (u) {
                const h = u.capabilities.get(2);
                if (h) {
                  const g = h.commands.filter(y => y.command.trim()).slice(-5).map(y => new vDn({
                      command: y.command,
                      exitCode: y.exitCode !== void 0 && !isNaN(y.exitCode) ? y.exitCode : void 0,
                      timestampMs: BigInt(y.timestamp),
                      durationMs: BigInt(y.duration)
                    })),
                    f = h.executingCommandObject,
                    v = f && new vDn({
                      command: f.command,
                      exitCode: f.exitCode !== void 0 && !isNaN(f.exitCode) ? f.exitCode : void 0,
                      timestampMs: BigInt(f.timestamp),
                      durationMs: BigInt(f.duration)
                    }),
                    b = await this.getTerminalFileModificationTime(u.instanceId);
                  c.terminalMetadata = new r8i({
                    cwd: await u.getCwd(),
                    lastCommands: g,
                    lastModifiedMs: b !== void 0 ? BigInt(b) : void 0,
                    currentCommand: v
                  });
                }
              }
            }
            a.push(c);
          }
          return s.childrenFiles = a, r;
        }
      };
    }
  });
function k3_(e, t, n, i) {
  if (n.offset === void 0 && n.limit === void 0) return {
    content: e,
    rangeApplied: !1
  };
  if (e === "" || t === 0) return {
    content: e,
    rangeApplied: !1
  };
  const r = n.offset ?? 1,
    s = n.limit ?? (r < 0 ? Math.abs(r) : t),
    o = r < 0 ? Math.max(0, t + r) : Math.max(0, r - 1);
  if (o >= t) return {
    content: e,
    rangeApplied: !1
  };
  const a = Math.min(t, o + s);
  return {
    content: (i ?? e.split(`
`)).slice(o, a).join(`
`),
    rangeApplied: !0
  };
}
function w3_(e, t, n, i) {
  if (e === 0 || n.length <= 1 && (n[0] ?? "") === "") return {
    content: "",
    rangeApplied: !1
  };
  const r = t.offset ?? 1,
    s = t.limit ?? (r < 0 ? Math.abs(r) : e),
    o = r < 0 ? Math.max(0, e + r) : Math.max(0, r - 1);
  if (o >= e) return {
    content: i(),
    rangeApplied: !1
  };
  const a = Math.min(e, o + s);
  return {
    content: n.slice(o, a).join(`
`),
    rangeApplied: !0
  };
}
function J$h(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    if (i <= 127) t += 1;else if (i <= 2047) t += 2;else if (i >= 55296 && i <= 56319) {
      const r = n + 1 < e.length ? e.charCodeAt(n + 1) : 0;
      r >= 56320 && r <= 57343 ? (t += 4, n++) : t += 3;
    } else t += 3;
  }
  return t;
}
function C3_(e, t) {
  let n = 0;
  for (const i of e) n += J$h(i);
  return e.length > 1 && (n += (e.length - 1) * t.length), n;
}
var eHh,
  T3_ = W({
    "readExecutor.js"() {
      "use strict";

      I(), E1(), Sc(), S2n(), Il(), Lr(), Fo(), y8(), eHh = class {
        constructor(e, t, n, i, r, s, o, a) {
          this.remoteReadExecutor = e, this.modelService = t, this.workspaceContextService = n, this.cursorIgnoreService = i, this.notebookService = r, this.textResourceConfigurationService = o, this.textFileService = a, this.blobStore = new AN(s, void 0);
        }
        async execute(e, t, n) {
          const i = this.workspaceContextService.resolveRelativePath(t.path),
            r = this.cursorIgnoreService.shouldIgnoreUriSync(i, void 0);
          if (r?.type === "adminBlock" || r?.type === "cursorIgnore") return new vtt({
            result: {
              case: "permissionDenied",
              value: new eio({
                path: t.path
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
              v = t.offset !== void 0 || t.limit !== void 0;
            let b, y, w;
            if (!v) b = a.getValue(), y = BigInt(J$h(b)), w = !1;else {
              const x = a.getLinesContent();
              y = BigInt(C3_(x, a.getEOL()));
              const A = w3_(f, t, x, () => a.getValue());
              b = A.content, w = A.rangeApplied;
            }
            let E = !1;
            return b.length > Wwn && (b = b.substring(0, Wwn), E = !0), new vtt({
              result: {
                case: "success",
                value: new YGt({
                  path: t.path,
                  output: {
                    case: "content",
                    value: b
                  },
                  totalLines: f,
                  fileSize: y,
                  truncated: E,
                  rangeApplied: w
                })
              }
            });
          }
          if (this.notebookService.getNotebookTextModel(i)) try {
            const f = await this.notebookService.createNotebookTextDocumentSnapshot(i, 1, ur.None),
              v = await b6(f),
              b = v.toString(),
              y = b.split(`
`).length,
              w = BigInt(v.byteLength),
              E = k3_(b, y, t);
            let x = E.content,
              A = !1;
            return x.length > Wwn && (x = x.substring(0, Wwn), A = !0), new vtt({
              result: {
                case: "success",
                value: new YGt({
                  path: t.path,
                  output: {
                    case: "content",
                    value: x
                  },
                  totalLines: y,
                  fileSize: w,
                  truncated: A,
                  rangeApplied: E.rangeApplied
                })
              }
            });
          } catch (f) {
            console.warn(`Failed to serialize notebook ${t.path}:`, f);
          }
          const u = this.textFileService.files.get(i)?.getEncoding() ?? this.textResourceConfigurationService.getValue(i, "files.encoding");
          let h = t;
          u && u !== "utf8" && (h = new y2n({
            ...t,
            encodingHint: zzd(u)
          }));
          const p = await this.remoteReadExecutor.execute(e, h, n);
          if (p.result.case === "success" && p.result.value.output.case === "data") {
            const f = p.result.value.output.value,
              v = await Poe(f);
            return await this.blobStore.setBlob(e, v, f), new vtt({
              result: {
                case: "success",
                value: new YGt({
                  ...p.result.value,
                  outputBlobId: v
                })
              }
            });
          }
          if (p.result.case === "success" && p.result.value.output.case === "content" && p.result.value.output.value.length > 1e4) {
            const f = p.result.value.output.value,
              v = new TextEncoder().encode(f),
              b = await Poe(v);
            return await this.blobStore.setBlob(e, b, v), new vtt({
              result: {
                case: "success",
                value: new YGt({
                  ...p.result.value,
                  outputBlobId: b
                })
              }
            });
          }
          return p;
        }
      };
    }
  }),
  Qsr,
  tHh,
  O2o = W({
    "glassWorkspaceLspConstants.js"() {
      "use strict";

      I(), Qsr = "glass.getWorkspaceLspEnabled", tHh = 6e4;
    }
  });
function Jsr(e, t) {
  return e.getComposerSmartModeAutoRun(t);
}
function nHh(e, t, n) {
  return e.smartModeClassifierAutoModeEnabled = Jsr(t, n), e;
}
function iHh(e, t) {
  return e.getHostedChildSmartModeAutoRun(t);
}
var eor = W({
    "composerSmartModeClassifierAutoMode.js"() {
      "use strict";

      I();
    }
  }),
  F2o,
  B2o,
  rHh = W({
    "devSmartModeBlock.js"() {
      "use strict";

      I(), F2o = "cursor/devForceNextSmartModeClassifierBlockToken", B2o = "cursor/devDelayNextSmartModeClassifierToken";
    }
  });
function U2o(e) {
  return new yte({
    fullPath: Rpo,
    content: YGv(e),
    type: new rtt({
      type: {
        case: "global",
        value: new pGt()
      }
    }),
    source: hGt.USER,
    environments: ["local"]
  });
}
function $2o(e) {
  return _Kd(e) === "origin" ? U2o([{
    forge: "origin"
  }]) : U2o([]);
}
async function sHh(e) {
  if (!e.isAuthenticated) {
    e.cache.clear();
    return;
  }
  const t = [...new Set(e.repos.map(r => Doe(r.remoteUrl?.trim() ?? "")).filter(r => r.length > 0))];
  let n;
  try {
    n = await e.getDashboardClient();
    const r = await n.getRepoSourcePreference?.(e.teamId !== void 0 ? {
      teamId: e.teamId
    } : {});
    r !== void 0 && e.cache.syncRepoSourcePreference(r.effectivePreference);
  } catch {}
  if (t.length === 0) return $2o(e.repos);
  const i = [];
  for (const r of t) {
    const s = e.cache.get(e.teamId, r);
    if (s !== void 0) {
      i.push(s);
      continue;
    }
    n ??= await e.getDashboardClient();
    let o;
    try {
      const a = await n.resolvePrCreationForge({
        repoUrl: r,
        teamId: e.teamId
      });
      o = {
        forge: a.forge === OVi.ORIGIN ? "origin" : "github",
        repoUrl: a.repoUrl || r,
        switchedFromRepoUrl: a.switched ? r : void 0
      }, e.cache.set(e.teamId, r, o);
    } catch {
      o = {
        forge: _Kd([{
          remoteUrl: r
        }]),
        repoUrl: r
      };
    }
    i.push(o);
  }
  return U2o(i);
}
function E3_(e, t) {
  const n = (e ?? []).filter(i => i.fullPath !== Rpo);
  return t === void 0 ? n : [...n, t];
}
var oHh,
  H2o,
  aHh = W({
    "localPrCreationForgeRequestContext.js"() {
      "use strict";

      I(), Il(), C8e(), $u(), oHh = 6e4, H2o = class {
        constructor(e = oHh, t = Date.now) {
          this.ttlMs = e, this.now = t, this.entries = new Map();
        }
        clear() {
          this.entries.clear();
        }
        syncRepoSourcePreference(e) {
          e !== this.lastRepoSourcePreference && (this.entries.clear(), this.lastRepoSourcePreference = e);
        }
        syncTeam(e) {
          e !== this.lastTeamId && (this.entries.clear(), this.lastTeamId = e);
        }
        get(e, t) {
          this.syncTeam(e);
          const n = this.entries.get(t);
          if (n !== void 0) {
            if (this.now() >= n.expiresAtMs) {
              this.entries.delete(t);
              return;
            }
            return n.resolution;
          }
        }
        set(e, t, n) {
          this.syncTeam(e), this.entries.set(t, {
            resolution: n,
            expiresAtMs: this.now() + this.ttlMs
          });
        }
      };
    }
  });
function I3_(e) {
  switch (e) {
    case "self":
      return kLe.SELF;
    case "peer":
      return kLe.PEER;
    case "share":
      return kLe.SHARE;
    case "principal":
      return kLe.PRINCIPAL;
    default:
      return e;
  }
}
var W2o,
  tor,
  cHh = W({
    "requestContextExecutor.js"() {
      "use strict";

      I(), C8e(), Sc(), Mq(), wi(), sd(), di(), O2o(), eor(), $u(), rHh(), Xsr(), aHh(), W2o = new yte({
        fullPath: "Glass confetti cannon guidance",
        content: "Celebrate a verified, hard-won milestone in substantial multi-turn work by calling `show_confetti` on `cursor-app-control`. Examples include opening a PR after extensive iteration, getting CI green after repeated fixes, or landing a difficult fix. Use it at most once per milestone, never for routine work; if unavailable, skip it silently.",
        type: new rtt({
          type: {
            case: "global",
            value: new pGt()
          }
        })
      }), tor = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          this.remoteRequestContextExecutor = e, this.storageService = t, this.reactiveStorageService = n, this.adminSettingsService = i, this.composerModesService = r, this.composerEffectiveAllowlistService = s, this._workspaceContextService = o, this.fileService = a, this.pathService = c, this.environmentService = l, this.commandService = u, this.isWorktree = h, this.cursorAuthenticationService = p, this.runtimeChecks = g, this.localPrCreationForgeCache = new H2o();
        }
        getPermissionsAutoRunInstructionsProto(e) {
          if (!(e.allowInstructions.length === 0 && e.blockInstructions.length === 0)) return new rTe({
            allowInstructions: e.allowInstructions,
            blockInstructions: e.blockInstructions
          });
        }
        getAdminAutoRunInstructionsProto() {
          const e = this.adminSettingsService.getCached(),
            t = e.autoReview,
            n = e.autoRunControls?.enabled === !0 && (e.autoRunControls.enableSmartAuto ?? e.autoRunControls.enableRunEverything) === !0;
          if (!(t === void 0 || !n)) return new rTe({
            allowInstructions: t.allowInstructions,
            blockInstructions: t.blockInstructions
          });
        }
        async isGlassWorkspaceLspEnabled() {
          if (!this.environmentService.isGlass) return !1;
          try {
            return (await this.commandService.executeCommand(Qsr)) ?? !1;
          } catch {
            return !1;
          }
        }
        resolveAgentStoreConversationId(e, t) {
          try {
            const i = e.get(ort)?.conversationId?.trim();
            if (i !== void 0 && i.length > 0) return i;
          } catch {}
          const n = t.notesSessionId?.trim();
          if (n !== void 0 && n.length > 0) return n;
        }
        shouldResumeAgentStore(e) {
          try {
            return e.get(ort)?.resumeAgentStore === !0;
          } catch {
            return !1;
          }
        }
        async fetchMountedAgentStores(e, t) {
          const n = this.resolveAgentStoreConversationId(e, t);
          if (n === void 0) return [];
          try {
            return ((await this.commandService.executeCommand(Ums, {
              conversationId: n,
              ...(this.shouldResumeAgentStore(e) ? {
                resume: !0
              } : {})
            }))?.stores ?? []).map(r => new YNn({
              path: r.path,
              kind: I3_(r.kind),
              alias: r.alias,
              readOnly: r.readOnly === !0
            }));
          } catch {
            return [];
          }
        }
        applyMountedAgentStoresToEnv(e, t) {
          return new x8e({
            ...e,
            mountedAgentStores: [...t]
          });
        }
        async resolveLocalPrCreationForgeRule(e) {
          const t = this.cursorAuthenticationService.isAuthenticated(),
            n = (e?.gitRepos ?? []).map(i => ({
              remoteUrl: i.remoteUrl,
              isOriginBacked: i.isOriginBacked
            }));
          if (!this.runtimeChecks.isPrCreationForgeGuidanceEnabled()) {
            this.localPrCreationForgeCache.clear();
            return;
          }
          try {
            return await sHh({
              repos: n,
              isAuthenticated: t,
              teamId: this.cursorAuthenticationService.getTeamId(),
              getDashboardClient: () => this.cursorAuthenticationService.dashboardClient(),
              cache: this.localPrCreationForgeCache
            });
          } catch {
            return t ? $2o(n) : void 0;
          }
        }
        consumeDevSmartModeClassifierToken(e) {
          if (this.environmentService.isBuilt) return;
          const t = this.storageService.get(e, -1);
          return t !== void 0 && t.length > 0 && this.storageService.remove(e, -1), t;
        }
        async execute(e, t, n) {
          const i = this.remoteRequestContextExecutor.execute(e, t, n),
            r = this.fetchMountedAgentStores(e, t),
            s = this.isGlassWorkspaceLspEnabled();
          r.then(void 0, () => {}), s.then(void 0, () => {});
          const o = await i;
          if (o.result.case !== "success") return o;
          const a = o.result.value.requestContext,
            c = this.resolveLocalPrCreationForgeRule(a);
          let l = a?.env ?? new x8e(),
            u;
          if (l !== void 0) {
            const G = this.consumeDevSmartModeClassifierToken(F2o),
              j = this.consumeDevSmartModeClassifierToken(B2o),
              q = this.composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
              z = this.resolveAgentStoreConversationId(e, t),
              Y = this.composerModesService.getComposerAutoRun(z),
              X = this.composerModesService.getComposerFullAutoRun(z) && !q;
            let K;
            Y ? X ? K = "unrestricted" : K = "allowlist" : K = "manual";
            const Q = this.reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
              te = ph(this.storageService, "sandboxSupported") && !Q,
              ee = ph(this.storageService, "sandboxAutoRunSettingEnabled") ?? !0,
              ne = K === "allowlist",
              oe = this.adminSettingsService.getCached().autoRunControls?.sandboxingControls?.sandboxing === Zwt.DISABLED,
              ce = te && ne && ee && this._workspaceContextService.getWorkspace().folders.length >= 1 && !oe;
            u = nHh(new x8e({
              ...l,
              sandboxEnabled: ce,
              sandboxSupported: te
            }), this.composerModesService, z), G !== void 0 && G.length > 0 && (u.devForceNextSmartModeClassifierBlockToken = G), j !== void 0 && j.length > 0 && (u.devDelayNextSmartModeClassifierToken = j);
          }
          const p = this.reactiveStorageService.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3 ?? !0,
            f = this.reactiveStorageService.applicationUserPersistentStorage.composerState.isWebFetchToolEnabled ?? !0,
            v = this.adminSettingsService.isAttributionDisabledByAdmin(),
            b = !v && (ph(this.storageService, "attributeCommitsToAgent") ?? !0),
            y = !v && (ph(this.storageService, "attributePRsToAgent") ?? !0),
            [w, E, x] = await Promise.all([r, s, c]);
          u !== void 0 && (l = this.applyMountedAgentStoresToEnv(u, w));
          const A = !this.isWorktree && (!this.environmentService.isGlass || E),
            M = this.getAdminAutoRunInstructionsProto(),
            L = this.runtimeChecks.isAdminCommandDenylistEnforcementKilled() ? [] : [...(this.adminSettingsService.getCached().autoRunControls?.adminCommandDenylist?.rules ?? [])],
            O = (M?.allowInstructions.length ?? 0) > 0 || (M?.blockInstructions.length ?? 0) > 0,
            F = E3_(a?.rules ?? [], x);
          let H = F;
          this.environmentService.isGlass && this.runtimeChecks.isConfettiCannonFeatureEnabled() && !this.runtimeChecks.isMotionReduced() && ph(this.storageService, "agentConfettiCannonEnabled") && (H = [...F, W2o]);
          const B = new DG({
            ...a,
            env: l,
            rules: H,
            webSearchEnabled: p,
            webFetchEnabled: f,
            readLintsEnabled: A,
            commitAttributionMessage: b ? "enabled" : void 0,
            prAttributionMessage: y ? "enabled" : void 0,
            userPermissionsAutoRun: O ? void 0 : this.getPermissionsAutoRunInstructionsProto(this.composerEffectiveAllowlistService.getPermissionsFileAutoRunInstructions()),
            projectPermissionsAutoRun: O ? void 0 : this.getPermissionsAutoRunInstructionsProto(this.composerEffectiveAllowlistService.getProjectPermissionsFileAutoRunInstructions()),
            adminPermissionsAutoRun: M,
            adminCommandDenylist: L
          });
          return new zNn({
            result: {
              case: "success",
              value: new KNn({
                requestContext: B
              })
            }
          });
        }
      }, tor = re([C(6, ei), C(10, Wn)], tor);
    }
  }),
  lHh,
  x3_ = W({
    "writeExecutor.js"() {
      "use strict";

      I(), Jno(), Il(), lHh = class {
        constructor(e, t, n, i) {
          this.remoteWriteExecutor = e, this.workspaceContextService = t, this.textResourceConfigurationService = n, this.textFileService = i;
        }
        async execute(e, t, n) {
          const i = this.workspaceContextService.resolveRelativePath(t.path),
            s = this.textFileService.files.get(i)?.getEncoding() ?? this.textResourceConfigurationService.getValue(i, "files.encoding");
          let o = t;
          return s && s !== "utf8" && (o = new Qno({
            ...t,
            encodingHint: zzd(s)
          })), this.remoteWriteExecutor.execute(e, o, n);
        }
      };
    }
  });
function A3_(e) {
  return new EGt({
    scopedTo: e.scopedTo,
    content: "",
    description: e.description,
    disabledEnvironments: e.disabledEnvironments,
    disableModelInvocation: e.disableModelInvocation,
    environments: e.environments,
    fullPath: e.fullPath,
    gitRemoteOrigin: e.gitRemoteOrigin,
    globs: e.globs,
    marketplace: e.marketplace,
    marketplaceId: e.marketplaceId,
    parseError: e.parseError,
    plugin: e.plugin,
    pluginId: e.pluginId,
    argumentHint: e.argumentHint,
    disableUserInvocation: e.disableUserInvocation
  });
}
function R3_(e) {
  return e.disableModelInvocation ? e.plugin !== void 0 || e.marketplace !== void 0 || e.pluginId !== void 0 || e.marketplaceId !== void 0 : !0;
}
function M3_(e, t) {
  const n = new Set(t.map(i => i.fullPath).filter(i => i.length > 0));
  return n.size === 0 ? e : e.filter(i => i.type?.type.case !== "agentFetched" || !n.has(i.fullPath));
}
function D3_(e) {
  const t = e.userRules.filter(i => !i.isGenerated).map(i => new yte({
    fullPath: i.id,
    content: i.knowledge,
    type: new rtt({
      type: {
        case: "global",
        value: new pGt({})
      }
    }),
    source: hGt.USER
  }));
  return [...e.teamRules.map(i => {
    const r = i.globs ?? [],
      s = r.length > 0 ? new rtt({
        type: {
          case: "fileGlobbed",
          value: new vQs({
            globs: r
          })
        }
      }) : new rtt({
        type: {
          case: "global",
          value: new pGt({})
        }
      });
    return new yte({
      fullPath: i.filename,
      content: i.body,
      type: s,
      source: hGt.TEAM,
      isRequired: i.isRequired === !0
    });
  }), ...t];
}
function P3_(e) {
  const t = e?.trim();
  if (t) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: t
    }).format(new Date(0)), t;
  } catch {
    return;
  }
}
function L3_(e, t, n) {
  const i = e.getResolvedMcpSnapshots();
  return N3_(i, t, n);
}
function uHh(e, t) {
  return e === void 0 ? {} : t ? {
    inputSchemaJson: JSON.stringify(e)
  } : {
    inputSchema: KU.fromJson(e)
  };
}
function N3_(e, t, n) {
  const i = [],
    r = [],
    s = [];
  for (const o of e) {
    if (!n || nah.has(o.serverIdentifier)) for (const l of o.tools) i.push(new bLe({
      name: `${o.serverIdentifier}-${l.name}`,
      providerIdentifier: o.serverName,
      toolName: l.name,
      description: l.description,
      ...uHh(l.inputSchema, t)
    }));
    const c = o.instructions?.trim();
    c && r.push(new _Nn({
      serverName: o.serverName,
      instructions: c,
      serverIdentifier: o.serverIdentifier
    })), s.push(new bNn({
      serverIdentifier: o.serverIdentifier,
      serverName: o.serverName,
      plugin: o.plugin,
      marketplace: o.marketplace,
      pluginDbId: o.pluginId,
      marketplaceId: o.marketplaceId,
      serverUseInstructions: c || void 0,
      tools: o.tools.map(l => new nGi({
        toolName: l.name,
        ...b2_(l.annotations),
        ...(n ? {} : {
          description: l.description,
          ...uHh(l.inputSchema, t)
        })
      }))
    }));
  }
  return {
    tools: i,
    mcpInstructions: r,
    mcpMetaToolOptions: new iGi({
      enabled: !0,
      mcpDescriptors: s
    }),
    sourceServers: [...e]
  };
}