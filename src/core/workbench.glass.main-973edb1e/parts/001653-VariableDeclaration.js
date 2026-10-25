var YZm,
  XZm,
  QZm,
  ZZm,
  XJa,
  JZm,
  eJm,
  QJa,
  EE,
  tJm,
  mis,
  IA = L({
    "controlled.ts"() {
      "use strict";

      E(), Ef(), SCe(), Zse(), zo(), KZm(), YZm = sie("SimpleControlledExecManager"), XZm = "agentStoreConflict", QZm = O4("agent_exec.controlled.exec.duration_ms", {
        description: "Duration of controlled exec operations in milliseconds",
        labelNames: ["exec_case"]
      }), ZZm = ype("agent_exec.controlled.exec.success", {
        description: "Count of successful controlled exec operations",
        labelNames: ["exec_case"]
      }), XJa = ype("agent_exec.controlled.exec.error", {
        description: "Count of failed controlled exec operations",
        labelNames: ["exec_case"]
      }), JZm = 3e3, eJm = {
        computerUseArgs: "Computer use is not enabled for this environment, so the Computer tool and the computerUse subagent cannot run here. Do not retry computer actions; verify with non-GUI methods (automated tests, shell commands) instead. (No computer-use handler is registered on this exec daemon.)",
        recordScreenArgs: "Screen recording is not enabled for this environment, so recordings cannot be captured here. Do not retry; skip the recording and present other evidence instead. (No record-screen handler is registered on this exec daemon.)"
      }, QJa = class extends Error {
        constructor(t) {
          super(t), this.name = "ControlledExecDisposedError";
        }
      }, EE = class {
        constructor(t, e, n) {
          this.exec = t, this.deserializeArgs = e, this.serializeResult = n;
        }
        handle(t, e) {
          const n = this.deserializeArgs(e);
          if (n === void 0) return;
          const {
            id: i,
            args: r
          } = n;
          async function* s(o) {
            const a = performance.now(),
              l = [],
              c = await o.exec.execute(t, r, {
                execId: e.execId,
                hookContextCollector: l,
                deliverAgentStoreConflictNotices: e.acceptHookAdditionalContexts === !0
              }),
              u = o.serializeResult(i, c);
            u.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - a)), l.length > 0 && (u.hookAdditionalContexts = l), yield u;
          }
          return s(this);
        }
      }, tJm = class {
        constructor(t, e, n) {
          this.exec = t, this.deserializeArgs = e, this.serializeStream = n;
        }
        handle(t, e) {
          const n = this.deserializeArgs(e);
          if (n === void 0) return;
          const {
            id: i,
            args: r
          } = n;
          async function* s(o) {
            const a = performance.now(),
              l = [],
              c = o.exec.execute(t, r, {
                execId: e.execId,
                hookContextCollector: l,
                deliverAgentStoreConflictNotices: e.acceptHookAdditionalContexts === !0
              });
            try {
              for await (const u of c) {
                const d = o.serializeStream(i, u);
                d.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - a)), yield d;
              }
            } finally {
              const u = l.filter(d => d.hookEventName === XZm);
              u.length > 0 && (yield new m6e({
                id: i,
                hookAdditionalContexts: u
              }));
            }
          }
          return s(this);
        }
      }, mis = class Idy {
        constructor(e) {
          this.handlers = [], this.runningExecs = new Map();
          const n = e?.includeGitStderrInThrows ?? !1;
          this.includeGitStderrInThrows = typeof n == "function" ? n : () => n;
        }
        register(e) {
          this.handlers.push(e);
        }
        handleControlMessage(e) {
          if (e.message.case === "abort") {
            const n = e.message.value.id,
              i = this.runningExecs.get(n);
            i && i();
          }
        }
        handle(e, n) {
          const [i, r] = e.withCancel();
          this.runningExecs.set(n.id, r);
          const s = n.message.case ?? "unknown";
          for (const c of this.handlers) {
            const u = c.handle(i, n);
            if (u === void 0) continue;
            const d = u,
              h = wCi();
            let p;
            const f = () => {
              p = setTimeout(() => {
                h.write(new Eve({
                  message: {
                    case: "heartbeat",
                    value: new wGo({
                      id: n.id
                    })
                  }
                })).then(f).catch(() => {});
              }, JZm);
            };
            f();
            const g = performance.now();
            return (async () => {
              try {
                for await (const b of d) await h.write(b);
                await h.write(new Eve({
                  message: {
                    case: "streamClose",
                    value: new kEr({
                      id: n.id
                    })
                  }
                })), ZZm.increment(i, 1, {
                  exec_case: s
                });
              } catch (b) {
                if (b instanceof mCe) return;
                XJa.increment(i, 1, {
                  exec_case: s
                }), await h.write(new Eve({
                  message: {
                    case: "throw",
                    value: new wEr({
                      id: n.id,
                      error: b instanceof Error ? uAk(b.message, b, {
                        includeStderr: this.includeGitStderrInThrows()
                      }) : "Unknown error",
                      stackTrace: b instanceof Error ? b.stack : void 0,
                      errorCode: hAk(b)
                    })
                  }
                }));
              } finally {
                const b = performance.now() - g;
                QZm.histogram(i, b, {
                  exec_case: s
                }), clearTimeout(p), h.close(), this.runningExecs.delete(n.id), r();
              }
            })(), h;
          }
          this.runningExecs.delete(n.id), r();
          const o = n.message.case,
            a = (o === void 0 ? void 0 : eJm[o]) ?? `No handler found for server message of type ${o}`;
          YZm.error(e, a, {
            messageCase: o
          }), XJa.increment(e, 1, {
            exec_case: s
          });
          async function* l() {
            yield new Eve({
              message: {
                case: "throw",
                value: new wEr({
                  id: n.id,
                  error: a
                })
              }
            }), yield new Eve({
              message: {
                case: "streamClose",
                value: new kEr({
                  id: n.id
                })
              }
            });
          }
          return l();
        }
        static fromResources(e, n) {
          const i = new Idy(n);
          for (const [r, s] of e.entries()) r.registerControlledImplementation(s, i);
          return i;
        }
      };
    }
  }),
  nJm,
  iJm,
  IE,
  rJm,
  xA = L({
    "remote.ts"() {
      "use strict";

      E(), Ef(), SCe(), Zse(), zo(), nJm = sie("ExecutorResource"), iJm = ype("agent_exec.hook_additional_context.delivered", {
        description: "Hook additional_context carriers drained into the caller collector",
        labelNames: ["hook_event_name"]
      }), IE = class {
        constructor(t, e, n) {
          this.execManager = t, this.serializeArgs = e, this.deserializeResult = n;
        }
        async execute(t, e, n) {
          var i = [];
          try {
            const o = wde(i, Oy(t.withName("ExecutorResource.execute"))),
              a = o.ctx;
            n?.execId !== void 0 && o.span.setAttribute("exec.id", n.execId);
            const l = BFe(a),
              c = l ? new goi(l) : void 0,
              u = this.execManager.createExecInstance(a, _ => {
                const b = this.serializeArgs(_, e);
                return new Qde({
                  id: b.id,
                  message: b.message,
                  execId: n?.execId,
                  machineId: n?.machineId,
                  spanContext: c,
                  acceptHookAdditionalContexts: n?.hookContextCollector !== void 0
                });
              }),
              d = await iWm(u);
            if (d === void 0) throw new Error("No exec result");
            let {
              firstItem: h,
              rest: p
            } = d;
            const f = _ => {
              if (n?.hookContextCollector !== void 0 && _.hookAdditionalContexts.length > 0) {
                n.hookContextCollector.push(..._.hookAdditionalContexts);
                for (const b of _.hookAdditionalContexts) iJm.increment(a, 1, {
                  hook_event_name: b.hookEventName
                });
              }
            };
            f(h);
            let g = this.deserializeResult(h);
            for (; g === void 0;) {
              const _ = await iWm(p);
              if (_ === void 0) throw new Error("No result value");
              h = _.firstItem, p = _.rest, f(h), g = this.deserializeResult(h);
            }
            return (async () => {
              try {
                for await (const _ of p) f(_);
              } catch (_) {
                nJm.info(a, "Ignoring exec stream shutdown during detached drain", {
                  error: _
                });
              }
            })().catch(() => {}), g;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            Yxe(i, r, s);
          }
        }
      }, rJm = class {
        constructor(t, e, n) {
          this.execManager = t, this.serializeArgs = e, this.deserializeStream = n;
        }
        async *execute(t, e, n) {
          var i = [];
          try {
            const a = wde(i, Oy(t.withName("StreamExecutorResource.execute"))).ctx,
              l = BFe(a),
              c = l ? new goi(l) : void 0,
              u = this.execManager.createExecInstance(a, d => {
                const h = this.serializeArgs(d, e);
                return new Qde({
                  id: h.id,
                  message: h.message,
                  execId: n?.execId,
                  machineId: n?.machineId,
                  spanContext: c,
                  acceptHookAdditionalContexts: n?.hookContextCollector !== void 0 || n?.deliverAgentStoreConflictNotices === !0
                });
              });
            for await (const d of u) {
              n?.hookContextCollector !== void 0 && d.hookAdditionalContexts.length > 0 && n.hookContextCollector.push(...d.hookAdditionalContexts);
              const h = this.deserializeStream(d);
              h !== void 0 && (yield h);
            }
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            Yxe(i, r, s);
          }
        }
      };
    }
  }),
  pT,
  Wx = L({
    "resource-names.ts"() {
      "use strict";

      E(), pT = {
        agentStoreConflictExecutor: "agent-store-conflict-executor",
        agentStoreConflictNoticeExecutor: "agent-store-conflict-notice-executor",
        backgroundShellExecutor: "background-shell-executor",
        canvasDiagnosticsExecutor: "canvas-diagnostics-executor",
        computerUseExecutor: "computer-use-executor",
        conversationSearchExecutor: "conversation-search-executor",
        deleteExecutor: "delete-executor",
        diagnosticsExecutor: "diagnostics-executor",
        fetchExecutor: "fetch-executor",
        forceBackgroundShellExecutor: "force-background-shell-executor",
        forceBackgroundSubagentExecutor: "force-background-subagent-executor",
        gitDiffExecutor: "git-diff-executor",
        grepExecutor: "grep-executor",
        hookExecutor: "hook-executor",
        listMcpResourcesExecutor: "list-mcp-resources-executor",
        lsExecutor: "ls-executor",
        mcpAllowlistPrecheckExecutor: "mcp-allowlist-precheck-executor",
        mcpExecutor: "mcp-executor",
        mcpStateExecutor: "mcp-state-executor",
        miniSweAgentBashExecutor: "mini-swe-agent-bash-executor",
        piBashExecutor: "pi-bash-executor",
        piEditExecutor: "pi-edit-executor",
        piFindExecutor: "pi-find-executor",
        piGrepExecutor: "pi-grep-executor",
        piLsExecutor: "pi-ls-executor",
        piReadExecutor: "pi-read-executor",
        piWriteExecutor: "pi-write-executor",
        readExecutor: "read-executor",
        readMcpResourceExecutor: "read-mcp-resource-executor",
        recordScreenExecutor: "record-screen-executor",
        redactedReadExecutor: "redacted-read-executor",
        requestContextExecutor: "request-context-executor",
        shellAllowlistPrecheckExecutor: "shell-allowlist-precheck-executor",
        shellExecutor: "shell-executor",
        shellStreamExecutor: "shell-stream-executor",
        smartModeClassifierExecutor: "smart-mode-classifier-executor",
        subagentAwaitExecutor: "subagent-await-executor",
        subagentExecutor: "subagent-executor",
        webFetchAllowlistPrecheckExecutor: "web-fetch-allowlist-precheck-executor",
        writeBackgroundShellInputExecutor: "write-background-shell-input-executor",
        writeExecutor: "write-executor"
      };
    }
  });
function pAk(t) {
  return Symbol.for(`${sJm}${t}`);
}
function qT(t, e, n) {
  return {
    name: t,
    symbol: pAk(t),
    remoteImplementation: e,
    registerControlledImplementation: n
  };
}
var sJm,
  oJm,
  ZJa,
  QI = L({
    "resource-provider.ts"() {
      "use strict";

      E(), sJm = "@anysphere/agent-exec/resource/", oJm = class {
        constructor(t, e) {
          this.resourceEntries = new Map(), this.remoteExecManager = t, e !== void 0 && this.registerAll(e);
        }
        register(t) {
          this.resourceEntries.set(t, t.remoteImplementation(this.remoteExecManager));
        }
        set(t, e) {
          this.resourceEntries.set(t, e);
        }
        registerAll(t) {
          for (const e of t) this.register(e);
        }
        get(t) {
          return this.resourceEntries.get(t);
        }
        entries() {
          return this.resourceEntries.entries();
        }
      }, ZJa = class {
        constructor(t, e) {
          this.remoteAccessor = t, this.localResources = new Map();
          for (const [n, i] of e) this.localResources.set(n.symbol, {
            resource: n,
            implementation: i
          });
        }
        get(t) {
          const e = this.localResources.get(t.symbol);
          return e ? e.implementation : this.remoteAccessor.get(t);
        }
        *entries() {
          for (const {
            resource: t,
            implementation: e
          } of this.localResources.values()) yield [t, e];
          for (const t of this.remoteAccessor.entries()) this.localResources.has(t[0].symbol) || (yield t);
        }
      };
    }
  });
function xE(t) {
  function e(n, i) {
    return new Qde({
      id: n,
      message: {
        case: t,
        value: i
      }
    });
  }
  return e;
}
function AE(t) {
  return e => {
    if (e.message.case === t) return e.message.value;
  };
}
function RE(t) {
  function e(n, i) {
    const r = {
      case: t,
      value: i
    };
    return new m6e({
      id: n,
      message: r
    });
  }
  return e;
}
function PE(t) {
  function e(n) {
    if (n.message.case === t) return {
      id: n.id,
      args: n.message.value
    };
  }
  return e;
}
var AA = L({
    "serialization.ts"() {
      "use strict";

      E(), Zse();
    }
  }),
  mAk,
  fAk = L({
    "agent-store-conflict.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), mAk = qT(pT.agentStoreConflictExecutor, t => new IE(t, xE("agentStoreConflictArgs"), AE("agentStoreConflictResult")), (t, e) => {
        e.register(new EE(t, PE("agentStoreConflictArgs"), RE("agentStoreConflictResult")));
      });
    }
  }),
  aJm,
  gAk,
  vAk = L({
    "agent-store-conflict-notice.ts"() {
      "use strict";

      E(), _a(), iri(), Wx(), QI(), aJm = class {
        async execute(t, e) {
          return e.op === "ack" ? {
            kind: "acked",
            count: 0
          } : e.op === "release" ? {
            kind: "released",
            count: 0
          } : e.op === "noteDeferredEagerWrittenPaths" ? {
            kind: "noted",
            count: 0
          } : {
            kind: "not-applicable"
          };
        }
      }, gAk = qT(pT.agentStoreConflictNoticeExecutor, t => new aJm(), (t, e) => {});
    }
  });
function _Ak(t) {
  if (!t || t.case === void 0) return {
    case: void 0
  };
  if (t.case === "success") {
    const e = t.value.awaitResult;
    return !e || e.case === void 0 ? {
      case: void 0
    } : e.case === "complete" ? {
      case: "complete",
      value: e.value
    } : e.case === "stillRunning" ? {
      case: "stillRunning",
      value: e.value
    } : {
      case: void 0
    };
  }
  return t.case === "error" ? {
    case: "error",
    value: t.value
  } : {
    case: void 0
  };
}
var bAk = L({
    "await-outcome.ts"() {
      "use strict";

      E();
    }
  }),
  yAk = L({
    "background-completion-dispatch.ts"() {
      "use strict";

      E();
    }
  }),
  fis,
  lJm,
  cJm = L({
    "background-shell.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), fis = qT(pT.backgroundShellExecutor, t => new IE(t, xE("backgroundShellSpawnArgs"), AE("backgroundShellSpawnResult")), (t, e) => {
        e.register(new EE(t, PE("backgroundShellSpawnArgs"), RE("backgroundShellSpawnResult")));
      }), lJm = qT(pT.writeBackgroundShellInputExecutor, t => new IE(t, xE("writeShellStdinArgs"), AE("writeShellStdinResult")), (t, e) => {
        e.register(new EE(t, PE("writeShellStdinArgs"), RE("writeShellStdinResult")));
      });
    }
  });
function SAk(t) {
  const e = {},
    n = t?.title;
  typeof n == "string" && n.trim().length > 0 && (e.title = n);
  const i = t?.cwd;
  typeof i == "string" && i.trim().length > 0 && (e.cwd = i);
  const r = t?.startTimeMs;
  if (typeof r == "string" && r.length > 0) {
    const s = Number(r);
    Number.isFinite(s) && s > 0 && (e.startTimeMs = Math.floor(s));
  }
  return e;
}
var kAk = L({
  "background-work-metadata.ts"() {
    "use strict";

    E();
  }
});
function uJm(t, e) {
  if (t.some(o => o.conversationId === e.conversationId && o.id === e.id)) return {
    queue: [...t]
  };
  const n = {
    ...e
  };
  if (e.groupKey === void 0) return {
    queue: [...t, n]
  };
  const i = t.findIndex(o => o.conversationId === e.conversationId && o.groupKey === e.groupKey);
  if (i === -1) return {
    queue: [...t, n]
  };
  const r = [...t],
    s = r[i];
  return r[i] = n, {
    queue: r,
    replaced: s
  };
}
var dJm = L({
  "index.ts"() {
    "use strict";

    E();
  }
});
function wAk(t) {
  if (t !== void 0) switch (t) {
    case "task_finished":
      return mBt.TASK_FINISHED;
    case "task_progress":
      return mBt.TASK_PROGRESS;
    default:
      return t;
  }
}
var JJa,
  CAk = L({
    "background-work-registry.ts"() {
      "use strict";

      E(), Dte(), dJm(), JJa = class {
        constructor() {
          this.pending = [], this.inFlightById = new Map(), this.acceptedKeys = new Set(), this.suppressedIdsByConversation = new Map(), this.revision = 0;
        }
        acceptedKey(t, e) {
          return `${t}\0${e}`;
        }
        enqueue(t) {
          const e = t.id.trim(),
            n = this.acceptedKey(t.conversationId, e);
          if (e.length === 0 || this.acceptedKeys.has(n) || this.suppressedIdsByConversation.get(t.conversationId)?.has(e)) return;
          this.acceptedKeys.add(n);
          const {
            queue: i,
            replaced: r
          } = uJm(this.pending, {
            ...t,
            id: e
          });
          this.pending = i, r && this.acceptedKeys.delete(this.acceptedKey(r.conversationId, r.id)), this.revision++;
        }
        pull(t) {
          const e = this.suppressedIdsByConversation.get(t),
            n = [],
            i = [];
          let r = 0;
          for (const s of this.pending) {
            if (s.conversationId !== t) {
              i.push(s);
              continue;
            }
            if (e?.has(s.id)) {
              this.acceptedKeys.delete(this.acceptedKey(t, s.id)), r++;
              continue;
            }
            n.push(s), this.inFlightById.set(s.id, s);
          }
          return (n.length > 0 || r > 0) && (this.pending = i, this.revision++), n.map(s => ({
            ...s
          }));
        }
        pullAll() {
          return [...new Set(this.pending.map(e => e.conversationId))].flatMap(e => this.pull(e));
        }
        ack(t) {
          const e = [];
          for (const n of t) {
            const i = n.trim(),
              r = this.inFlightById.get(i);
            r && (this.acceptedKeys.delete(this.acceptedKey(r.conversationId, i)), e.push(r)), this.inFlightById.delete(i);
          }
          return e;
        }
        nack(t, e) {
          const n = new Set(t.map(s => s.trim())),
            i = [];
          for (const [s, o] of this.inFlightById) n.has(s) && (i.push(o), this.inFlightById.delete(s));
          if (!e.requeue) {
            for (const s of i) this.acceptedKeys.delete(this.acceptedKey(s.conversationId, s.id));
            return;
          }
          if (i.length === 0) return;
          let r = i;
          for (const s of this.pending) {
            const {
              queue: o,
              replaced: a
            } = uJm(r, s);
            r = o, a && this.acceptedKeys.delete(this.acceptedKey(a.conversationId, a.id));
          }
          this.pending = r, this.revision++;
        }
        suppress(t, e) {
          const n = e.trim();
          if (n.length === 0) return;
          const i = this.suppressedIdsByConversation.get(t) ?? new Set();
          i.add(n), this.suppressedIdsByConversation.set(t, i);
          let r = !1;
          const s = this.pending.length;
          this.pending = this.pending.filter(a => a.conversationId !== t || a.id !== n), this.pending.length !== s && (this.acceptedKeys.delete(this.acceptedKey(t, n)), r = !0);
          const o = this.inFlightById.get(n);
          o && o.conversationId === t && (this.inFlightById.delete(n), this.acceptedKeys.delete(this.acceptedKey(t, n)), r = !0), r && this.revision++;
        }
        unsuppress(t, e) {
          const n = this.suppressedIdsByConversation.get(t);
          n?.delete(e.trim()) && n.size === 0 && this.suppressedIdsByConversation.delete(t);
        }
        unsuppressId(t) {
          const e = t.trim();
          for (const n of this.suppressedIdsByConversation.keys()) this.unsuppress(n, e);
        }
        clear(t) {
          let e = !1;
          const n = this.pending.length;
          this.pending = this.pending.filter(s => s.conversationId !== t), this.pending.length !== n && (e = !0);
          for (const [s, o] of this.inFlightById) o.conversationId === t && (this.inFlightById.delete(s), e = !0);
          const i = this.acceptedKey(t, "");
          for (const s of this.acceptedKeys) s.startsWith(i) && (this.acceptedKeys.delete(s), e = !0);
          const r = this.suppressedIdsByConversation.delete(t);
          (e || r) && this.revision++;
        }
        hasPending(t) {
          return t === void 0 ? this.pending.length > 0 : this.pending.some(e => e.conversationId === t);
        }
        hasPendingMatching(t, e) {
          return this.pending.some(n => n.conversationId === t && e(n.payload));
        }
        getPendingCount() {
          return this.pending.length;
        }
        getUnsettledCount() {
          return this.acceptedKeys.size;
        }
        getRevision() {
          return this.revision;
        }
      };
    }
  }),
  hJm,
  TAk = L({
    "canvas-diagnostics.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), hJm = qT(pT.canvasDiagnosticsExecutor, t => new IE(t, xE("canvasDiagnosticsArgs"), AE("canvasDiagnosticsResult")), (t, e) => {
        e.register(new EE(t, PE("canvasDiagnosticsArgs"), RE("canvasDiagnosticsResult")));
      });
    }
  }),
  EAk = L({
    "common.ts"() {
      "use strict";

      E();
    }
  }),
  IAk,
  xAk = L({
    "computer-use.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), IAk = qT(pT.computerUseExecutor, t => new IE(t, xE("computerUseArgs"), AE("computerUseResult")), (t, e) => {
        e.register(new EE(t, PE("computerUseArgs"), RE("computerUseResult")));
      });
    }
  }),
  pJm,
  AAk = L({
    "conversation-search.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), pJm = qT(pT.conversationSearchExecutor, t => new IE(t, xE("conversationSearchArgs"), AE("conversationSearchResult")), (t, e) => {
        e.register(new EE(t, PE("conversationSearchArgs"), RE("conversationSearchResult")));
      });
    }
  }),
  mJm,
  fJm = L({
    "delete.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), mJm = qT(pT.deleteExecutor, t => new IE(t, xE("deleteArgs"), AE("deleteResult")), (t, e) => {
        e.register(new EE(t, PE("deleteArgs"), RE("deleteResult")));
      });
    }
  }),
  gJm,
  RAk = L({
    "diagnostics.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), gJm = qT(pT.diagnosticsExecutor, t => new IE(t, xE("diagnosticsArgs"), AE("diagnosticsResult")), (t, e) => {
        e.register(new EE(t, PE("diagnosticsArgs"), RE("diagnosticsResult")));
      });
    }
  }),
  PAk,
  MAk,
  DAk,
  NAk = L({
    "exec-metadata.ts"() {
      "use strict";

      E(), Ef(), PAk = oV(Symbol("execConversationId"), void 0), MAk = oV(Symbol("execRequestId"), void 0), DAk = oV(Symbol("execBrowserOperationSource"), void 0);
    }
  }),
  LAk = L({
    "execution-timing.ts"() {
      "use strict";

      E();
    }
  }),
  OAk,
  FAk = L({
    "fetch.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), OAk = qT(pT.fetchExecutor, t => new IE(t, xE("fetchArgs"), AE("fetchResult")), (t, e) => {
        e.register(new EE(t, PE("fetchArgs"), RE("fetchResult")));
      });
    }
  }),
  vJm,
  BAk = L({
    "git-diff.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), vJm = qT(pT.gitDiffExecutor, t => new IE(t, xE("gitDiffRequest"), AE("gitDiffResponse")), (t, e) => {
        e.register(new EE(t, PE("gitDiffRequest"), RE("gitDiffResponse")));
      });
    }
  }),
  _Jm,
  UAk = L({
    "grep.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), _Jm = qT(pT.grepExecutor, t => new IE(t, xE("grepArgs"), AE("grepResult")), (t, e) => {
        e.register(new EE(t, PE("grepArgs"), RE("grepResult")));
      });
    }
  }),
  qd,
  gis = L({
    "hook-step.ts"() {
      "use strict";

      E(), qd = {
        beforeShellExecution: "beforeShellExecution",
        beforeMCPExecution: "beforeMCPExecution",
        afterShellExecution: "afterShellExecution",
        afterMCPExecution: "afterMCPExecution",
        beforeReadFile: "beforeReadFile",
        afterFileEdit: "afterFileEdit",
        beforeTabFileRead: "beforeTabFileRead",
        afterTabFileEdit: "afterTabFileEdit",
        stop: "stop",
        beforeSubmitPrompt: "beforeSubmitPrompt",
        afterAgentResponse: "afterAgentResponse",
        afterAgentThought: "afterAgentThought",
        sessionStart: "sessionStart",
        sessionEnd: "sessionEnd",
        preCompact: "preCompact",
        subagentStart: "subagentStart",
        subagentStop: "subagentStop",
        preToolUse: "preToolUse",
        postToolUse: "postToolUse",
        postToolUseFailure: "postToolUseFailure",
        workspaceOpen: "workspaceOpen"
      };
    }
  }),
  vis,
  bJm,
  yJm,
  SJm,
  kJm,
  eel = L({
    "claude-code-types.ts"() {
      "use strict";

      E(), gis(), vis = {
        PreToolUse: qd.preToolUse,
        PermissionRequest: null,
        PostToolUse: qd.postToolUse,
        UserPromptSubmit: qd.beforeSubmitPrompt,
        Stop: qd.stop,
        SubagentStop: qd.subagentStop,
        SessionStart: qd.sessionStart,
        SessionEnd: qd.sessionEnd,
        PreCompact: qd.preCompact,
        Notification: null
      }, bJm = Object.fromEntries(Object.entries(vis).filter(t => t[1] !== null).map(([t, e]) => [e, t])), yJm = {
        Bash: "Shell",
        Read: "Read",
        Write: "Write",
        Edit: "Write",
        Glob: null,
        Grep: "Grep",
        WebFetch: "WebFetch",
        WebSearch: "WebSearch",
        Task: "Task"
      }, SJm = ["Glob"], kJm = ["Notification", "PermissionRequest"];
    }
  });
function jAk(t, e = qTi) {
  if (!t || t === "*") return "*";
  const n = t.split("|"),
    i = [],
    r = [];
  for (const s of n) {
    const o = s.trim();
    if (o.startsWith("mcp__")) {
      const l = o.split("__");
      if (l.length >= 3) {
        const c = l.slice(2).join("__");
        i.push(`MCP:${c}`);
        continue;
      }
    }
    const a = yJm[o];
    if (a === null) {
      SJm.includes(o) && r.push(`Tool "${o}" is not supported in Cursor and will be ignored`);
      continue;
    }
    a !== void 0 ? i.includes(a) || i.push(a) : i.push(o);
  }
  for (const s of r) e.warn(s);
  return i.length === 0 ? null : i.join("|");
}
function $Ak(t, e) {
  const n = {
    loop_limit: null,
    failClosed: !1
  };
  return e && e !== "*" && (n.matcher = e), t.timeout !== void 0 && (n.timeout = t.timeout), t.type === "prompt" ? t.prompt ? {
    type: "prompt",
    prompt: t.prompt,
    ...n
  } : null : t.command ? {
    type: "command",
    command: t.command,
    ...n
  } : null;
}
function HAk(t, e, n = qTi) {
  const i = [],
    r = e === "PreToolUse" || e === "PostToolUse";
  let s;
  if (r) {
    const o = jAk(t.matcher, n);
    if (o === null) return n.warn(`All tools in matcher "${t.matcher}" are unsupported, skipping hooks`), [];
    s = o === "*" ? void 0 : o;
  } else (e === "SessionStart" || e === "PreCompact") && t.matcher && t.matcher !== "*" && t.matcher !== "" && (e === "SessionStart" ? ["startup", "resume", "clear", "compact"].includes(t.matcher) : ["manual", "auto"].includes(t.matcher)) && n.warn(`${e} trigger matcher "${t.matcher}" is not supported in Cursor, hooks will fire for all triggers`), s = void 0;
  for (const o of t.hooks) {
    const a = $Ak(o, s);
    a && i.push(a);
  }
  return i;
}
function WAk(t, e = qTi) {
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const s = i;
    if (kJm.includes(s)) {
      e.warn(`Claude Code event "${s}" is not supported in Cursor and will be ignored`);
      continue;
    }
    const o = vis[s];
    if (!o) {
      e.warn(`Unknown Claude Code event "${s}", skipping`);
      continue;
    }
    const a = [];
    if (Array.isArray(r)) for (const l of r) {
      const c = HAk(l, s, e);
      a.push(...c);
    } else r !== void 0 && e.warn(`Claude Code event "${s}" has invalid value (expected array), skipping`);
    if (a.length > 0) {
      const l = n[o] || [];
      n[o] = [...l, ...a];
    }
  }
  return {
    version: 1,
    hooks: n
  };
}
function GAk(t) {
  return t.hooks;
}
function qAk(t, e = qTi) {
  try {
    const n = JSON.parse(t),
      i = GAk(n);
    return !i || Object.keys(i).length === 0 ? void 0 : WAk(i, e);
  } catch (n) {
    e.warn(`Failed to parse Claude settings.json: ${String(n)}`);
    return;
  }
}
function zAk(t, e = {}) {
  if (typeof t != "object" || t === null) return !1;
  const n = t;
  if (!("hooks" in n)) return !1;
  const i = n.hooks;
  if (typeof i != "object" || i === null) return !1;
  const r = i;
  for (const [s, o] of Object.entries(r)) if (s in vis && Array.isArray(o)) {
    const a = e.allowMatcherlessStop === !0 && s === "Stop";
    for (const l of o) if (typeof l == "object" && l !== null && "hooks" in l && Array.isArray(l.hooks) && ("matcher" in l || a)) return !0;
  }
  return !1;
}
var qTi,
  VAk = L({
    "claude-code-mapper.ts"() {
      "use strict";

      E(), eel(), qTi = {
        warn: () => {},
        info: () => {}
      };
    }
  });
function KAk(t, e) {
  switch (t) {
    case "beforeShellExecution":
    case "afterShellExecution":
      return e.command || void 0;
    case "beforeMCPExecution":
    case "afterMCPExecution":
      {
        const n = e;
        return n.tool_name ? `MCP:${n.tool_name}` : void 0;
      }
    case "beforeReadFile":
      return "Read";
    case "afterFileEdit":
      return "Write";
    case "beforeTabFileRead":
      return "TabRead";
    case "afterTabFileEdit":
      return "TabWrite";
    case "beforeSubmitPrompt":
      return "UserPromptSubmit";
    case "stop":
      return "Stop";
    case "afterAgentResponse":
      return "AgentResponse";
    case "afterAgentThought":
      return "AgentThought";
    case "subagentStart":
      return e.subagent_type || void 0;
    case "subagentStop":
      return e.subagent_type || void 0;
    case "preToolUse":
    case "postToolUse":
    case "postToolUseFailure":
      return e.tool_name || void 0;
    default:
      return;
  }
}
function YAk(t, e) {
  if (!t.matcher || t.matcher === "" || t.matcher === "*" || e === void 0) return !0;
  try {
    return new RegExp(t.matcher).test(e);
  } catch {
    return !0;
  }
}
function wTt(t, e) {
  return t.filter(n => YAk(n, e));
}
var XAk = L({
  "matcher.ts"() {
    "use strict";

    E();
  }
});
function tel(t, e, n) {
  t !== void 0 && !CCe(t) && n.push(`${e} must be a string if provided`);
}