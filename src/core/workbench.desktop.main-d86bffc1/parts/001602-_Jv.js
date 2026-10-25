function _Jv(e) {
  const {
      url: t,
      wrappers: n
    } = vJv(e),
    i = t.search(/[?#]/),
    r = i === -1 ? t : t.slice(0, i),
    s = r.indexOf("//") + 2,
    o = r.slice(s).search(/[/?#]/),
    a = o === -1 ? r.length : s + o,
    c = r.lastIndexOf("@", a - 1);
  return c < s ? r + n : r.slice(0, s) + r.slice(c + 1) + n;
}
function bJv(e) {
  return e.replace($sh, _Jv);
}
var $sh,
  Hsh,
  yJv = W({
    "redaction.ts"() {
      "use strict";

      I(), $sh = /https?:\/\/\S+/gi, Hsh = /[)"'<>,.;:\]}]$/;
    }
  });
function SJv(e) {
  return e.length <= sXi ? e : `${e.slice(0, sXi)}\u2026 [truncated to ${sXi} chars]`;
}
function kJv(e, t, n) {
  if (typeof t != "object" || t === null || Gsh.test(e)) return e;
  const i = t,
    r = [];
  if (typeof i.gitErrorCode == "string" && i.gitErrorCode.length > 0 && r.push(`gitErrorCode=${i.gitErrorCode}`), typeof i.exitCode == "number" && Number.isFinite(i.exitCode) && r.push(`exitCode=${i.exitCode}`), r.length === 0) return e;
  let s = `${e}${Wsh}${r.join(" ")}]`;
  return n?.includeStderr === !0 && typeof i.stderr == "string" && i.stderr.length > 0 && (s += `
--- git stderr ---
${SJv(bJv(i.stderr))}`), s;
}
var Wsh,
  Gsh,
  sXi,
  wJv = W({
    "diagnostics.ts"() {
      I(), yJv(), Wsh = " [git: ", Gsh = / \[git: ([^\]]*)\]/, sXi = 2048;
    }
  }),
  jsh = W({
    "exec-error.ts"() {
      "use strict";

      I(), wJv();
    }
  });
function CJv(e) {
  if (e instanceof __o) return "EXEC_BACKEND_UNAVAILABLE";
  if (e instanceof Error && e.name === "AgentExecStreamStartTimeoutError") return "AGENT_EXEC_STREAM_START_TIMEOUT";
}
var Vsh,
  qsh,
  zsh,
  Ksh,
  v_o,
  Ysh,
  Xsh,
  __o,
  IC,
  Zsh,
  oXi,
  uT = W({
    "controlled.ts"() {
      "use strict";

      I(), Np(), Mhe(), uZ(), Il(), jsh(), Vsh = $q("SimpleControlledExecManager"), qsh = "agentStoreConflict", zsh = O2("agent_exec.controlled.exec.duration_ms", {
        description: "Duration of controlled exec operations in milliseconds",
        labelNames: ["exec_case"]
      }), Ksh = Ete("agent_exec.controlled.exec.success", {
        description: "Count of successful controlled exec operations",
        labelNames: ["exec_case"]
      }), v_o = Ete("agent_exec.controlled.exec.error", {
        description: "Count of failed controlled exec operations",
        labelNames: ["exec_case"]
      }), Ysh = 3e3, Xsh = {
        computerUseArgs: "Computer use is not enabled for this environment, so the Computer tool and the computerUse subagent cannot run here. Do not retry computer actions; verify with non-GUI methods (automated tests, shell commands) instead. (No computer-use handler is registered on this exec daemon.)",
        recordScreenArgs: "Screen recording is not enabled for this environment, so recordings cannot be captured here. Do not retry; skip the recording and present other evidence instead. (No record-screen handler is registered on this exec daemon.)"
      }, __o = class extends Error {
        constructor(e) {
          super(e), this.name = "ControlledExecDisposedError";
        }
      }, IC = class {
        constructor(e, t, n) {
          this.exec = e, this.deserializeArgs = t, this.serializeResult = n;
        }
        handle(e, t) {
          const n = this.deserializeArgs(t);
          if (n === void 0) return;
          const {
            id: i,
            args: r
          } = n;
          async function* s(o) {
            const a = performance.now(),
              c = [],
              l = await o.exec.execute(e, r, {
                execId: t.execId,
                hookContextCollector: c,
                deliverAgentStoreConflictNotices: t.acceptHookAdditionalContexts === !0
              }),
              u = o.serializeResult(i, l);
            u.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - a)), c.length > 0 && (u.hookAdditionalContexts = c), yield u;
          }
          return s(this);
        }
      }, Zsh = class {
        constructor(e, t, n) {
          this.exec = e, this.deserializeArgs = t, this.serializeStream = n;
        }
        handle(e, t) {
          const n = this.deserializeArgs(t);
          if (n === void 0) return;
          const {
            id: i,
            args: r
          } = n;
          async function* s(o) {
            const a = performance.now(),
              c = [],
              l = o.exec.execute(e, r, {
                execId: t.execId,
                hookContextCollector: c,
                deliverAgentStoreConflictNotices: t.acceptHookAdditionalContexts === !0
              });
            try {
              for await (const u of l) {
                const h = o.serializeStream(i, u);
                h.localExecutionTimeMs = Math.round(Math.max(0, performance.now() - a)), yield h;
              }
            } finally {
              const u = c.filter(h => h.hookEventName === qsh);
              u.length > 0 && (yield new cTe({
                id: i,
                hookAdditionalContexts: u
              }));
            }
          }
          return s(this);
        }
      }, oXi = class JXm {
        constructor(t) {
          this.handlers = [], this.runningExecs = new Map();
          const n = t?.includeGitStderrInThrows ?? !1;
          this.includeGitStderrInThrows = typeof n == "function" ? n : () => n;
        }
        register(t) {
          this.handlers.push(t);
        }
        handleControlMessage(t) {
          if (t.message.case === "abort") {
            const n = t.message.value.id,
              i = this.runningExecs.get(n);
            i && i();
          }
        }
        handle(t, n) {
          const [i, r] = t.withCancel();
          this.runningExecs.set(n.id, r);
          const s = n.message.case ?? "unknown";
          for (const l of this.handlers) {
            const u = l.handle(i, n);
            if (u === void 0) continue;
            const h = u,
              p = QOn();
            let g;
            const f = () => {
              g = setTimeout(() => {
                p.write(new Ioe({
                  message: {
                    case: "heartbeat",
                    value: new dio({
                      id: n.id
                    })
                  }
                })).then(f).catch(() => {});
              }, Ysh);
            };
            f();
            const v = performance.now();
            return (async () => {
              try {
                for await (const y of h) await p.write(y);
                await p.write(new Ioe({
                  message: {
                    case: "streamClose",
                    value: new Tji({
                      id: n.id
                    })
                  }
                })), Ksh.increment(i, 1, {
                  exec_case: s
                });
              } catch (y) {
                if (y instanceof Ehe) return;
                v_o.increment(i, 1, {
                  exec_case: s
                }), await p.write(new Ioe({
                  message: {
                    case: "throw",
                    value: new Eji({
                      id: n.id,
                      error: y instanceof Error ? kJv(y.message, y, {
                        includeStderr: this.includeGitStderrInThrows()
                      }) : "Unknown error",
                      stackTrace: y instanceof Error ? y.stack : void 0,
                      errorCode: CJv(y)
                    })
                  }
                }));
              } finally {
                const y = performance.now() - v;
                zsh.histogram(i, y, {
                  exec_case: s
                }), clearTimeout(g), p.close(), this.runningExecs.delete(n.id), r();
              }
            })(), p;
          }
          this.runningExecs.delete(n.id), r();
          const o = n.message.case,
            a = (o === void 0 ? void 0 : Xsh[o]) ?? `No handler found for server message of type ${o}`;
          Vsh.error(t, a, {
            messageCase: o
          }), v_o.increment(t, 1, {
            exec_case: s
          });
          async function* c() {
            yield new Ioe({
              message: {
                case: "throw",
                value: new Eji({
                  id: n.id,
                  error: a
                })
              }
            }), yield new Ioe({
              message: {
                case: "streamClose",
                value: new Tji({
                  id: n.id
                })
              }
            });
          }
          return c();
        }
        static fromResources(t, n) {
          const i = new JXm(n);
          for (const [r, s] of t.entries()) r.registerControlledImplementation(s, i);
          return i;
        }
      };
    }
  }),
  Qsh,
  Jsh,
  xC,
  eoh,
  dT = W({
    "remote.ts"() {
      "use strict";

      I(), Np(), Mhe(), uZ(), Il(), Qsh = $q("ExecutorResource"), Jsh = Ete("agent_exec.hook_additional_context.delivered", {
        description: "Hook additional_context carriers drained into the caller collector",
        labelNames: ["hook_event_name"]
      }), xC = class {
        constructor(e, t, n) {
          this.execManager = e, this.serializeArgs = t, this.deserializeResult = n;
        }
        async execute(e, t, n) {
          var i = [];
          try {
            const o = YJ(i, qv(e.withName("ExecutorResource.execute"))),
              a = o.ctx;
            n?.execId !== void 0 && o.span.setAttribute("exec.id", n.execId);
            const c = bTe(a),
              l = c ? new w2n(c) : void 0,
              u = this.execManager.createExecInstance(a, b => {
                const y = this.serializeArgs(b, t);
                return new wte({
                  id: y.id,
                  message: y.message,
                  execId: n?.execId,
                  machineId: n?.machineId,
                  spanContext: l,
                  acceptHookAdditionalContexts: n?.hookContextCollector !== void 0
                });
              }),
              h = await Dzd(u);
            if (h === void 0) throw new Error("No exec result");
            let {
              firstItem: p,
              rest: g
            } = h;
            const f = b => {
              if (n?.hookContextCollector !== void 0 && b.hookAdditionalContexts.length > 0) {
                n.hookContextCollector.push(...b.hookAdditionalContexts);
                for (const y of b.hookAdditionalContexts) Jsh.increment(a, 1, {
                  hook_event_name: y.hookEventName
                });
              }
            };
            f(p);
            let v = this.deserializeResult(p);
            for (; v === void 0;) {
              const b = await Dzd(g);
              if (b === void 0) throw new Error("No result value");
              p = b.firstItem, g = b.rest, f(p), v = this.deserializeResult(p);
            }
            return (async () => {
              try {
                for await (const b of g) f(b);
              } catch (b) {
                Qsh.info(a, "Ignoring exec stream shutdown during detached drain", {
                  error: b
                });
              }
            })().catch(() => {}), v;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            kfe(i, r, s);
          }
        }
      }, eoh = class {
        constructor(e, t, n) {
          this.execManager = e, this.serializeArgs = t, this.deserializeStream = n;
        }
        async *execute(e, t, n) {
          var i = [];
          try {
            const a = YJ(i, qv(e.withName("StreamExecutorResource.execute"))).ctx,
              c = bTe(a),
              l = c ? new w2n(c) : void 0,
              u = this.execManager.createExecInstance(a, h => {
                const p = this.serializeArgs(h, t);
                return new wte({
                  id: p.id,
                  message: p.message,
                  execId: n?.execId,
                  machineId: n?.machineId,
                  spanContext: l,
                  acceptHookAdditionalContexts: n?.hookContextCollector !== void 0 || n?.deliverAgentStoreConflictNotices === !0
                });
              });
            for await (const h of u) {
              n?.hookContextCollector !== void 0 && h.hookAdditionalContexts.length > 0 && n.hookContextCollector.push(...h.hookAdditionalContexts);
              const p = this.deserializeStream(h);
              p !== void 0 && (yield p);
            }
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            kfe(i, r, s);
          }
        }
      };
    }
  }),
  ww,
  x1 = W({
    "resource-names.ts"() {
      "use strict";

      I(), ww = {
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
function TJv(e) {
  return Symbol.for(`${toh}${e}`);
}
function qw(e, t, n) {
  return {
    name: e,
    symbol: TJv(e),
    remoteImplementation: t,
    registerControlledImplementation: n
  };
}
var toh,
  noh,
  b_o,
  U0 = W({
    "resource-provider.ts"() {
      "use strict";

      I(), toh = "@anysphere/agent-exec/resource/", noh = class {
        constructor(e, t) {
          this.resourceEntries = new Map(), this.remoteExecManager = e, t !== void 0 && this.registerAll(t);
        }
        register(e) {
          this.resourceEntries.set(e, e.remoteImplementation(this.remoteExecManager));
        }
        set(e, t) {
          this.resourceEntries.set(e, t);
        }
        registerAll(e) {
          for (const t of e) this.register(t);
        }
        get(e) {
          return this.resourceEntries.get(e);
        }
        entries() {
          return this.resourceEntries.entries();
        }
      }, b_o = class {
        constructor(e, t) {
          this.remoteAccessor = e, this.localResources = new Map();
          for (const [n, i] of t) this.localResources.set(n.symbol, {
            resource: n,
            implementation: i
          });
        }
        get(e) {
          const t = this.localResources.get(e.symbol);
          return t ? t.implementation : this.remoteAccessor.get(e);
        }
        *entries() {
          for (const {
            resource: e,
            implementation: t
          } of this.localResources.values()) yield [e, t];
          for (const e of this.remoteAccessor.entries()) this.localResources.has(e[0].symbol) || (yield e);
        }
      };
    }
  });
function AC(e) {
  function t(n, i) {
    return new wte({
      id: n,
      message: {
        case: e,
        value: i
      }
    });
  }
  return t;
}
function RC(e) {
  return t => {
    if (t.message.case === e) return t.message.value;
  };
}
function MC(e) {
  function t(n, i) {
    const r = {
      case: e,
      value: i
    };
    return new cTe({
      id: n,
      message: r
    });
  }
  return t;
}
function DC(e) {
  function t(n) {
    if (n.message.case === e) return {
      id: n.id,
      args: n.message.value
    };
  }
  return t;
}
var hT = W({
    "serialization.ts"() {
      "use strict";

      I(), uZ();
    }
  }),
  EJv,
  IJv = W({
    "agent-store-conflict.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), EJv = qw(ww.agentStoreConflictExecutor, e => new xC(e, AC("agentStoreConflictArgs"), RC("agentStoreConflictResult")), (e, t) => {
        t.register(new IC(e, DC("agentStoreConflictArgs"), MC("agentStoreConflictResult")));
      });
    }
  }),
  ioh,
  xJv,
  AJv = W({
    "agent-store-conflict-notice.ts"() {
      "use strict";

      I(), Sc(), oDn(), x1(), U0(), ioh = class {
        async execute(e, t) {
          return t.op === "ack" ? {
            kind: "acked",
            count: 0
          } : t.op === "release" ? {
            kind: "released",
            count: 0
          } : t.op === "noteDeferredEagerWrittenPaths" ? {
            kind: "noted",
            count: 0
          } : {
            kind: "not-applicable"
          };
        }
      }, xJv = qw(ww.agentStoreConflictNoticeExecutor, e => new ioh(), (e, t) => {});
    }
  });
function RJv(e) {
  if (!e || e.case === void 0) return {
    case: void 0
  };
  if (e.case === "success") {
    const t = e.value.awaitResult;
    return !t || t.case === void 0 ? {
      case: void 0
    } : t.case === "complete" ? {
      case: "complete",
      value: t.value
    } : t.case === "stillRunning" ? {
      case: "stillRunning",
      value: t.value
    } : {
      case: void 0
    };
  }
  return e.case === "error" ? {
    case: "error",
    value: e.value
  } : {
    case: void 0
  };
}
var MJv = W({
    "await-outcome.ts"() {
      "use strict";

      I();
    }
  }),
  DJv = W({
    "background-completion-dispatch.ts"() {
      "use strict";

      I();
    }
  }),
  aXi,
  roh,
  soh = W({
    "background-shell.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), aXi = qw(ww.backgroundShellExecutor, e => new xC(e, AC("backgroundShellSpawnArgs"), RC("backgroundShellSpawnResult")), (e, t) => {
        t.register(new IC(e, DC("backgroundShellSpawnArgs"), MC("backgroundShellSpawnResult")));
      }), roh = qw(ww.writeBackgroundShellInputExecutor, e => new xC(e, AC("writeShellStdinArgs"), RC("writeShellStdinResult")), (e, t) => {
        t.register(new IC(e, DC("writeShellStdinArgs"), MC("writeShellStdinResult")));
      });
    }
  });
function PJv(e) {
  const t = {},
    n = e?.title;
  typeof n == "string" && n.trim().length > 0 && (t.title = n);
  const i = e?.cwd;
  typeof i == "string" && i.trim().length > 0 && (t.cwd = i);
  const r = e?.startTimeMs;
  if (typeof r == "string" && r.length > 0) {
    const s = Number(r);
    Number.isFinite(s) && s > 0 && (t.startTimeMs = Math.floor(s));
  }
  return t;
}
var LJv = W({
  "background-work-metadata.ts"() {
    "use strict";

    I();
  }
});
function ooh(e, t) {
  if (e.some(o => o.conversationId === t.conversationId && o.id === t.id)) return {
    queue: [...e]
  };
  const n = {
    ...t
  };
  if (t.groupKey === void 0) return {
    queue: [...e, n]
  };
  const i = e.findIndex(o => o.conversationId === t.conversationId && o.groupKey === t.groupKey);
  if (i === -1) return {
    queue: [...e, n]
  };
  const r = [...e],
    s = r[i];
  return r[i] = n, {
    queue: r,
    replaced: s
  };
}
var aoh = W({
  "index.ts"() {
    "use strict";

    I();
  }
});
function NJv(e) {
  if (e !== void 0) switch (e) {
    case "task_finished":
      return Skt.TASK_FINISHED;
    case "task_progress":
      return Skt.TASK_PROGRESS;
    default:
      return e;
  }
}
var coh,
  OJv = W({
    "background-work-registry.ts"() {
      "use strict";

      I(), Eq(), aoh(), coh = class {
        constructor() {
          this.pending = [], this.inFlightById = new Map(), this.acceptedKeys = new Set(), this.suppressedIdsByConversation = new Map(), this.revision = 0;
        }
        acceptedKey(e, t) {
          return `${e}\0${t}`;
        }
        enqueue(e) {
          const t = e.id.trim(),
            n = this.acceptedKey(e.conversationId, t);
          if (t.length === 0 || this.acceptedKeys.has(n) || this.suppressedIdsByConversation.get(e.conversationId)?.has(t)) return;
          this.acceptedKeys.add(n);
          const {
            queue: i,
            replaced: r
          } = ooh(this.pending, {
            ...e,
            id: t
          });
          this.pending = i, r && this.acceptedKeys.delete(this.acceptedKey(r.conversationId, r.id)), this.revision++;
        }
        pull(e) {
          const t = this.suppressedIdsByConversation.get(e),
            n = [],
            i = [];
          let r = 0;
          for (const s of this.pending) {
            if (s.conversationId !== e) {
              i.push(s);
              continue;
            }
            if (t?.has(s.id)) {
              this.acceptedKeys.delete(this.acceptedKey(e, s.id)), r++;
              continue;
            }
            n.push(s), this.inFlightById.set(s.id, s);
          }
          return (n.length > 0 || r > 0) && (this.pending = i, this.revision++), n.map(s => ({
            ...s
          }));
        }
        pullAll() {
          return [...new Set(this.pending.map(t => t.conversationId))].flatMap(t => this.pull(t));
        }
        ack(e) {
          const t = [];
          for (const n of e) {
            const i = n.trim(),
              r = this.inFlightById.get(i);
            r && (this.acceptedKeys.delete(this.acceptedKey(r.conversationId, i)), t.push(r)), this.inFlightById.delete(i);
          }
          return t;
        }
        nack(e, t) {
          const n = new Set(e.map(s => s.trim())),
            i = [];
          for (const [s, o] of this.inFlightById) n.has(s) && (i.push(o), this.inFlightById.delete(s));
          if (!t.requeue) {
            for (const s of i) this.acceptedKeys.delete(this.acceptedKey(s.conversationId, s.id));
            return;
          }
          if (i.length === 0) return;
          let r = i;
          for (const s of this.pending) {
            const {
              queue: o,
              replaced: a
            } = ooh(r, s);
            r = o, a && this.acceptedKeys.delete(this.acceptedKey(a.conversationId, a.id));
          }
          this.pending = r, this.revision++;
        }
        suppress(e, t) {
          const n = t.trim();
          if (n.length === 0) return;
          const i = this.suppressedIdsByConversation.get(e) ?? new Set();
          i.add(n), this.suppressedIdsByConversation.set(e, i);
          let r = !1;
          const s = this.pending.length;
          this.pending = this.pending.filter(a => a.conversationId !== e || a.id !== n), this.pending.length !== s && (this.acceptedKeys.delete(this.acceptedKey(e, n)), r = !0);
          const o = this.inFlightById.get(n);
          o && o.conversationId === e && (this.inFlightById.delete(n), this.acceptedKeys.delete(this.acceptedKey(e, n)), r = !0), r && this.revision++;
        }
        unsuppress(e, t) {
          const n = this.suppressedIdsByConversation.get(e);
          n?.delete(t.trim()) && n.size === 0 && this.suppressedIdsByConversation.delete(e);
        }
        unsuppressId(e) {
          const t = e.trim();
          for (const n of this.suppressedIdsByConversation.keys()) this.unsuppress(n, t);
        }
        clear(e) {
          let t = !1;
          const n = this.pending.length;
          this.pending = this.pending.filter(s => s.conversationId !== e), this.pending.length !== n && (t = !0);
          for (const [s, o] of this.inFlightById) o.conversationId === e && (this.inFlightById.delete(s), t = !0);
          const i = this.acceptedKey(e, "");
          for (const s of this.acceptedKeys) s.startsWith(i) && (this.acceptedKeys.delete(s), t = !0);
          const r = this.suppressedIdsByConversation.delete(e);
          (t || r) && this.revision++;
        }
        hasPending(e) {
          return e === void 0 ? this.pending.length > 0 : this.pending.some(t => t.conversationId === e);
        }
        hasPendingMatching(e, t) {
          return this.pending.some(n => n.conversationId === e && t(n.payload));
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
  loh,
  FJv = W({
    "canvas-diagnostics.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), loh = qw(ww.canvasDiagnosticsExecutor, e => new xC(e, AC("canvasDiagnosticsArgs"), RC("canvasDiagnosticsResult")), (e, t) => {
        t.register(new IC(e, DC("canvasDiagnosticsArgs"), MC("canvasDiagnosticsResult")));
      });
    }
  }),
  BJv = W({
    "common.ts"() {
      "use strict";

      I();
    }
  }),
  UJv,
  $Jv = W({
    "computer-use.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), UJv = qw(ww.computerUseExecutor, e => new xC(e, AC("computerUseArgs"), RC("computerUseResult")), (e, t) => {
        t.register(new IC(e, DC("computerUseArgs"), MC("computerUseResult")));
      });
    }
  }),
  uoh,
  HJv = W({
    "conversation-search.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), uoh = qw(ww.conversationSearchExecutor, e => new xC(e, AC("conversationSearchArgs"), RC("conversationSearchResult")), (e, t) => {
        t.register(new IC(e, DC("conversationSearchArgs"), MC("conversationSearchResult")));
      });
    }
  }),
  doh,
  hoh = W({
    "delete.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), doh = qw(ww.deleteExecutor, e => new xC(e, AC("deleteArgs"), RC("deleteResult")), (e, t) => {
        t.register(new IC(e, DC("deleteArgs"), MC("deleteResult")));
      });
    }
  }),
  poh,
  WJv = W({
    "diagnostics.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), poh = qw(ww.diagnosticsExecutor, e => new xC(e, AC("diagnosticsArgs"), RC("diagnosticsResult")), (e, t) => {
        t.register(new IC(e, DC("diagnosticsArgs"), MC("diagnosticsResult")));
      });
    }
  }),
  GJv,
  jJv,
  VJv,
  qJv = W({
    "exec-metadata.ts"() {
      "use strict";

      I(), Np(), GJv = b8(Symbol("execConversationId"), void 0), jJv = b8(Symbol("execRequestId"), void 0), VJv = b8(Symbol("execBrowserOperationSource"), void 0);
    }
  }),
  zJv = W({
    "execution-timing.ts"() {
      "use strict";

      I();
    }
  }),
  KJv,
  YJv = W({
    "fetch.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), KJv = qw(ww.fetchExecutor, e => new xC(e, AC("fetchArgs"), RC("fetchResult")), (e, t) => {
        t.register(new IC(e, DC("fetchArgs"), MC("fetchResult")));
      });
    }
  }),
  moh,
  XJv = W({
    "git-diff.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), moh = qw(ww.gitDiffExecutor, e => new xC(e, AC("gitDiffRequest"), RC("gitDiffResponse")), (e, t) => {
        t.register(new IC(e, DC("gitDiffRequest"), MC("gitDiffResponse")));
      });
    }
  }),
  goh,
  ZJv = W({
    "grep.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), goh = qw(ww.grepExecutor, e => new xC(e, AC("grepArgs"), RC("grepResult")), (e, t) => {
        t.register(new IC(e, DC("grepArgs"), MC("grepResult")));
      });
    }
  }),
  Au,
  cXi = W({
    "hook-step.ts"() {
      "use strict";

      I(), Au = {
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
  lXi,
  foh,
  voh,
  _oh,
  boh,
  y_o = W({
    "claude-code-types.ts"() {
      "use strict";

      I(), cXi(), lXi = {
        PreToolUse: Au.preToolUse,
        PermissionRequest: null,
        PostToolUse: Au.postToolUse,
        UserPromptSubmit: Au.beforeSubmitPrompt,
        Stop: Au.stop,
        SubagentStop: Au.subagentStop,
        SessionStart: Au.sessionStart,
        SessionEnd: Au.sessionEnd,
        PreCompact: Au.preCompact,
        Notification: null
      }, foh = Object.fromEntries(Object.entries(lXi).filter(e => e[1] !== null).map(([e, t]) => [t, e])), voh = {
        Bash: "Shell",
        Read: "Read",
        Write: "Write",
        Edit: "Write",
        Glob: null,
        Grep: "Grep",
        WebFetch: "WebFetch",
        WebSearch: "WebSearch",
        Task: "Task"
      }, _oh = ["Glob"], boh = ["Notification", "PermissionRequest"];
    }
  });
function QJv(e, t = E3n) {
  if (!e || e === "*") return "*";
  const n = e.split("|"),
    i = [],
    r = [];
  for (const s of n) {
    const o = s.trim();
    if (o.startsWith("mcp__")) {
      const c = o.split("__");
      if (c.length >= 3) {
        const l = c.slice(2).join("__");
        i.push(`MCP:${l}`);
        continue;
      }
    }
    const a = voh[o];
    if (a === null) {
      _oh.includes(o) && r.push(`Tool "${o}" is not supported in Cursor and will be ignored`);
      continue;
    }
    a !== void 0 ? i.includes(a) || i.push(a) : i.push(o);
  }
  for (const s of r) t.warn(s);
  return i.length === 0 ? null : i.join("|");
}
function JJv(e, t) {
  const n = {
    loop_limit: null,
    failClosed: !1
  };
  return t && t !== "*" && (n.matcher = t), e.timeout !== void 0 && (n.timeout = e.timeout), e.type === "prompt" ? e.prompt ? {
    type: "prompt",
    prompt: e.prompt,
    ...n
  } : null : e.command ? {
    type: "command",
    command: e.command,
    ...n
  } : null;
}
function ee_(e, t, n = E3n) {
  const i = [],
    r = t === "PreToolUse" || t === "PostToolUse";
  let s;
  if (r) {
    const o = QJv(e.matcher, n);
    if (o === null) return n.warn(`All tools in matcher "${e.matcher}" are unsupported, skipping hooks`), [];
    s = o === "*" ? void 0 : o;
  } else (t === "SessionStart" || t === "PreCompact") && e.matcher && e.matcher !== "*" && e.matcher !== "" && (t === "SessionStart" ? ["startup", "resume", "clear", "compact"].includes(e.matcher) : ["manual", "auto"].includes(e.matcher)) && n.warn(`${t} trigger matcher "${e.matcher}" is not supported in Cursor, hooks will fire for all triggers`), s = void 0;
  for (const o of e.hooks) {
    const a = JJv(o, s);
    a && i.push(a);
  }
  return i;
}
function te_(e, t = E3n) {
  const n = {};
  for (const [i, r] of Object.entries(e)) {
    const s = i;
    if (boh.includes(s)) {
      t.warn(`Claude Code event "${s}" is not supported in Cursor and will be ignored`);
      continue;
    }
    const o = lXi[s];
    if (!o) {
      t.warn(`Unknown Claude Code event "${s}", skipping`);
      continue;
    }
    const a = [];
    if (Array.isArray(r)) for (const c of r) {
      const l = ee_(c, s, t);
      a.push(...l);
    } else r !== void 0 && t.warn(`Claude Code event "${s}" has invalid value (expected array), skipping`);
    if (a.length > 0) {
      const c = n[o] || [];
      n[o] = [...c, ...a];
    }
  }
  return {
    version: 1,
    hooks: n
  };
}
function ne_(e) {
  return e.hooks;
}
function ie_(e, t = E3n) {
  try {
    const n = JSON.parse(e),
      i = ne_(n);
    return !i || Object.keys(i).length === 0 ? void 0 : te_(i, t);
  } catch (n) {
    t.warn(`Failed to parse Claude settings.json: ${String(n)}`);
    return;
  }
}
function re_(e, t = {}) {
  if (typeof e != "object" || e === null) return !1;
  const n = e;
  if (!("hooks" in n)) return !1;
  const i = n.hooks;
  if (typeof i != "object" || i === null) return !1;
  const r = i;
  for (const [s, o] of Object.entries(r)) if (s in lXi && Array.isArray(o)) {
    const a = t.allowMatcherlessStop === !0 && s === "Stop";
    for (const c of o) if (typeof c == "object" && c !== null && "hooks" in c && Array.isArray(c.hooks) && ("matcher" in c || a)) return !0;
  }
  return !1;
}
var E3n,
  se_ = W({
    "claude-code-mapper.ts"() {
      "use strict";

      I(), y_o(), E3n = {
        warn: () => {},
        info: () => {}
      };
    }
  });
function oe_(e, t) {
  switch (e) {
    case "beforeShellExecution":
    case "afterShellExecution":
      return t.command || void 0;
    case "beforeMCPExecution":
    case "afterMCPExecution":
      {
        const n = t;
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
      return t.subagent_type || void 0;
    case "subagentStop":
      return t.subagent_type || void 0;
    case "preToolUse":
    case "postToolUse":
    case "postToolUseFailure":
      return t.tool_name || void 0;
    default:
      return;
  }
}
function ae_(e, t) {
  if (!e.matcher || e.matcher === "" || e.matcher === "*" || t === void 0) return !0;
  try {
    return new RegExp(e.matcher).test(t);
  } catch {
    return !0;
  }
}
function fnt(e, t) {
  return e.filter(n => ae_(n, t));
}
var ce_ = W({
  "matcher.ts"() {
    "use strict";

    I();
  }
});
function S_o(e, t, n) {
  e !== void 0 && !Bhe(e) && n.push(`${t} must be a string if provided`);
}