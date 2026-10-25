async function jG(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            requestContext: o,
            options: s
          } = e,
          i = BG(s, "preToolUse");
        if (!i) return {};
        const {
          conversationId: a,
          generationId: l
        } = $G(t, o);
        AG.info(t, "preToolUse hook firing", {
          toolName: r,
          toolCallId: o.toolCallId
        });
        const c = performance.now();
        try {
          const e = new oe.Mq({
              request: new oe.Kw({
                request: {
                  case: "preToolUse",
                  value: new TG.CI({
                    toolName: r,
                    toolInput: M.Struct.fromJson(UG(n)),
                    toolUseId: o.toolCallId,
                    conversationId: a,
                    generationId: l,
                    model: o.model ?? s.model,
                    ...NG(o, s)
                  })
                }
              })
            }),
            u = await i.execute(t, e),
            d = Math.round(performance.now() - c);
          if ("preToolUse" === u.response?.response.case) {
            const e = u.response.response.value;
            let n;
            if (e.updatedInput) try {
              n = JSON.parse(e.updatedInput);
            } catch {
              AG.warn(t, "Failed to parse preToolUse updatedInput", {
                toolName: r,
                toolCallId: o.toolCallId
              });
            }
            const i = PG(t, r, o.toolCallId, QW._E.preToolUse, e.additionalContext);
            return lG(s.hookContextCollector, i), OG(t, d, "preToolUse", "success"), lf(t).trackHookExecuted(t, {
              hookStep: "preToolUse",
              hookSource: "remote",
              hookType: "preToolUse",
              status: "deny" === e.permission || "ask" === e.permission ? "blocked" : "success",
              latencyMs: d,
              failClosed: !1,
              toolName: r
            }), AG.info(t, "preToolUse hook completed", {
              toolName: r,
              toolCallId: o.toolCallId,
              permission: e.permission ?? "none",
              durationMs: d,
              hasUpdatedInput: !!n
            }), {
              permission: e.permission,
              userMessage: e.userMessage,
              agentMessage: e.agentMessage,
              updatedInput: n,
              hookAdditionalContexts: i
            };
          }
          OG(t, d, "preToolUse", "success"), lf(t).trackHookExecuted(t, {
            hookStep: "preToolUse",
            hookSource: "remote",
            hookType: "preToolUse",
            status: "success",
            latencyMs: d,
            failClosed: !1,
            toolName: r
          }), AG.info(t, "preToolUse hook completed with no response", {
            toolName: r,
            toolCallId: o.toolCallId,
            durationMs: d
          });
        } catch (e) {
          const n = Math.round(performance.now() - c),
            s = DG(e);
          OG(t, n, "preToolUse", "failure");
          if (i.hasFailClosedHooksForStep?.("preToolUse", r) ?? !1) {
            const i = `Tool blocked because this hook is configured to fail closed (block when it fails). preToolUse hook failed: ${e instanceof Error ? e.message : "preToolUse hook error"}`;
            return AG.warn(t, "preToolUse hook failed (fail-closed)", {
              toolName: r,
              toolCallId: o.toolCallId,
              error: e instanceof Error ? e.message : String(e),
              durationMs: n
            }), lf(t).trackHookExecuted(t, {
              hookStep: "preToolUse",
              hookSource: "remote",
              hookType: "preToolUse",
              status: s ? "timeout" : "blocked",
              latencyMs: n,
              failClosed: !0,
              timedOut: s,
              toolName: r
            }), {
              permission: "deny",
              userMessage: i
            };
          }
          AG.warn(t, "preToolUse hook execution failed (fail-open)", {
            toolName: r,
            toolCallId: o.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          }), lf(t).trackHookExecuted(t, {
            hookStep: "preToolUse",
            hookSource: "remote",
            hookType: "preToolUse",
            status: s ? "timeout" : "failed",
            latencyMs: n,
            failClosed: !1,
            timedOut: s,
            toolName: r
          });
        }
        return {};
      }
      async function JG(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            toolOutput: o,
            durationMs: s,
            requestContext: i,
            options: a
          } = e,
          l = BG(a, "postToolUse");
        if (!l) return [];
        const {
          conversationId: c,
          generationId: u
        } = $G(t, i);
        AG.info(t, "postToolUse hook firing", {
          toolName: r,
          toolCallId: i.toolCallId
        });
        const d = performance.now(),
          p = new oe.Mq({
            request: new oe.Kw({
              request: {
                case: "postToolUse",
                value: new TG.rY({
                  toolName: r,
                  toolInput: M.Struct.fromJson(UG(n)),
                  toolOutput: o,
                  durationMs: BigInt(Math.round(s)),
                  toolUseId: i.toolCallId,
                  conversationId: c,
                  generationId: u,
                  model: i.model ?? a.model,
                  ...NG(i, a)
                })
              }
            })
          });
        try {
          const e = await l.execute(t, p),
            n = Math.round(performance.now() - d),
            o = "postToolUse" === e.response?.response.case ? PG(t, r, i.toolCallId, QW._E.postToolUse, e.response.response.value.additionalContext) : [];
          return lG(a.hookContextCollector, o), OG(t, n, "postToolUse", "success"), lf(t).trackHookExecuted(t, {
            hookStep: "postToolUse",
            hookSource: "remote",
            hookType: "postToolUse",
            status: "success",
            latencyMs: n,
            failClosed: !1,
            toolName: r
          }), AG.info(t, "postToolUse hook completed", {
            toolName: r,
            toolCallId: i.toolCallId,
            durationMs: n
          }), o;
        } catch (e) {
          const n = Math.round(performance.now() - d),
            o = DG(e),
            s = l.hasFailClosedHooksForStep?.("postToolUse", r) ?? !1;
          OG(t, n, "postToolUse", "failure"), lf(t).trackHookExecuted(t, {
            hookStep: "postToolUse",
            hookSource: "remote",
            hookType: "postToolUse",
            status: o ? "timeout" : s ? "blocked" : "failed",
            latencyMs: n,
            failClosed: s,
            timedOut: o,
            toolName: r
          }), AG.warn(t, "postToolUse hook execution failed", {
            toolName: r,
            toolCallId: i.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          });
        }
        return [];
      }
      async function zG(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            errorMessage: o,
            failureType: s,
            durationMs: i,
            isInterrupt: a = !1,
            requestContext: l,
            options: c
          } = e,
          u = BG(c, "postToolUseFailure");
        if (!u) return [];
        const {
          conversationId: d,
          generationId: p
        } = $G(t, l);
        AG.info(t, "postToolUseFailure hook firing", {
          toolName: r,
          toolCallId: l.toolCallId,
          failureType: s
        });
        const h = performance.now(),
          m = new oe.Mq({
            request: new oe.Kw({
              request: {
                case: "postToolUseFailure",
                value: new TG.hy({
                  toolName: r,
                  toolInput: M.Struct.fromJson(UG(n)),
                  errorMessage: o,
                  failureType: s,
                  durationMs: BigInt(Math.round(i)),
                  toolUseId: l.toolCallId,
                  isInterrupt: a,
                  conversationId: d,
                  generationId: p,
                  model: l.model ?? c.model,
                  ...NG(l, c)
                })
              }
            })
          });
        try {
          const e = await u.execute(t, m),
            n = Math.round(performance.now() - h),
            o = "postToolUseFailure" === e.response?.response.case ? PG(t, r, l.toolCallId, QW._E.postToolUseFailure, e.response.response.value.additionalContext) : [];
          return lG(c.hookContextCollector, o), OG(t, n, "postToolUseFailure", "success"), lf(t).trackHookExecuted(t, {
            hookStep: "postToolUseFailure",
            hookSource: "remote",
            hookType: "postToolUseFailure",
            status: "success",
            latencyMs: n,
            failClosed: !1,
            toolName: r,
            failureType: s
          }), AG.info(t, "postToolUseFailure hook completed", {
            toolName: r,
            toolCallId: l.toolCallId,
            durationMs: n
          }), o;
        } catch (e) {
          const n = Math.round(performance.now() - h),
            o = DG(e),
            i = u.hasFailClosedHooksForStep?.("postToolUseFailure", r) ?? !1;
          OG(t, n, "postToolUseFailure", "failure"), lf(t).trackHookExecuted(t, {
            hookStep: "postToolUseFailure",
            hookSource: "remote",
            hookType: "postToolUseFailure",
            status: o ? "timeout" : i ? "blocked" : "failed",
            latencyMs: n,
            failClosed: i,
            timedOut: o,
            toolName: r,
            failureType: s
          }), AG.warn(t, "postToolUseFailure hook execution failed", {
            toolName: r,
            toolCallId: l.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          });
        }
        return [];
      }
      function HG(e) {
        const {
          executeFn: t,
          config: r,
          requestContext: n,
          options: o
        } = e;
        return async (e, s) => {
          const i = performance.now(),
            a = r.createToolInput(s),
            l = await jG({
              ctx: e,
              toolName: r.toolName,
              toolInput: a,
              requestContext: n,
              options: o
            });
          if ("deny" === l.permission) {
            const e = l.userMessage ?? `${r.toolName} denied by hook`;
            return r.createRejectedResult(s, e);
          }
          if ("ask" === l.permission) {
            const e = "The 'ask' permission for preToolUse hooks is not yet implemented";
            return r.createRejectedResult(s, e);
          }
          let c,
            u = a;
          if (l.updatedInput && r.applyUpdatedInput) {
            if (!1 === r.applyUpdatedInput(s, l.updatedInput)) return r.createRejectedResult(s, `${r.toolName} hook argument rewrite is not allowed`);
            u = r.createToolInput(s);
          }
          try {
            c = await t(e, s);
          } catch (t) {
            const s = performance.now() - i,
              a = t instanceof Error ? t : new Error(String(t));
            try {
              await zG({
                ctx: e,
                toolName: r.toolName,
                toolInput: u,
                errorMessage: a.message,
                failureType: LG(t) ? "timeout" : "error",
                durationMs: s,
                isInterrupt: !1,
                requestContext: n,
                options: o
              });
            } catch (t) {
              AG.warn(e, "postToolUseFailure hook execution failed", {
                toolName: r.toolName,
                toolCallId: n.toolCallId,
                error: t instanceof Error ? t.message : String(t)
              });
            }
            throw t;
          }
          const d = performance.now() - i,
            p = r.getFailureInfo?.(c);
          if (p) await zG({
            ctx: e,
            toolName: r.toolName,
            toolInput: u,
            errorMessage: p.errorMessage,
            failureType: p.failureType,
            durationMs: d,
            isInterrupt: !1,
            requestContext: n,
            options: o
          });else {
            const t = JSON.stringify(r.createSuccessOutput(s, c));
            await JG({
              ctx: e,
              toolName: r.toolName,
              toolInput: u,
              toolOutput: t,
              durationMs: d,
              requestContext: n,
              options: o
            });
          }
          return c;
        };
      }
      new Set(["task", "mcp_task", "subagent"]);
      class WG extends Error {
        constructor(e) {
          super(`Fused model/tool step exceeded guard timeout after ${Math.round(e / 1e3)} seconds`), this.name = "FusedStepGuardTimeoutError", this.fuseGuardMs = e;
        }
      }
      function GG(e) {
        return e instanceof WG || e instanceof Error && "FusedStepGuardTimeoutError" === e.name && "number" == typeof e.fuseGuardMs;
      }
      class YG extends Error {
        constructor(e) {
          super(`Tool call exceeded its ${Math.round(e / 1e3)}s deadline`), this.name = "ToolCallDeadlineError", this.deadlineMs = e;
        }
      }
      function VG(e) {
        return e instanceof YG || e instanceof Error && "ToolCallDeadlineError" === e.name && "number" == typeof e.deadlineMs;
      }
      function KG(e) {
        return GG(e) ? e.fuseGuardMs : VG(e) ? e.deadlineMs : void 0;
      }
      const ZG = 714e4;
      function XG({
        toolName: e,
        executionTimeoutMs: t
      }) {
        const r = "shell" === e.toLowerCase() ? " For long-running commands, re-run with block_until_ms set to a small value (or 0) so the command runs in the background, then poll its output instead of blocking on it." : "";
        return 0 === t ? `The ${e} tool call could not start because activity setup exceeded the per-call time limit. The execution environment may be slow or overloaded.${r}` : `The ${e} tool call timed out after ${Math.round(t / 1e3)} seconds and was terminated. The execution environment may be unresponsive, or the operation needs longer than the per-call time limit.${r}`;
      }
      var QG = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        eY = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const tY = "unknown_tool";
      function rY(e) {
        return void 0 === e.mcpToolSource ? e.name : "mcp";
      }
      function nY(e, t) {
        return void 0 === e.mcpToolSource ? t : "mcp";
      }
      function oY(e, t) {
        const r = e[t];
        if (!r) throw new Error(`Required tool ${t} not found in allTools`);
        return r.name;
      }
      function sY({
        tool: e,
        args: t,
        isDirectDynamicTool: r = !1,
        executionAlias: n
      }) {
        const o = (void 0 === n ? void 0 : e.resolveExecutionAliasTelemetry?.(n)) ?? e.resolveToolCallTelemetry?.(t) ?? {
          toolIdentifier: e.toolIdentifier,
          isDynamic: !1
        };
        return {
          ...o,
          isDynamic: o.isDynamic || r,
          harnessToolName: o.harnessToolName ?? rY(e)
        };
      }
      function iY(e) {
        return 0 === e.additionalExecutableTools.length ? e.modelVisibleTools : [...e.modelVisibleTools, ...e.additionalExecutableTools];
      }
      function aY(e) {
        return new Set(e.additionalExecutableTools.map(e => e.name));
      }
      class lY {
        constructor(e, t, r = [], n, o = {
          allTools: {}
        }) {
          this.allToolsByIdentifier = e, this.staticTools = t, this.dynamicTools = r, this.dynamicToolRegistry = n, this.descriptionProps = o;
        }
        hasTool(e) {
          return void 0 !== this.getTool(e);
        }
        getTool(e) {
          return this.allToolsByIdentifier.get(e)?.at(0);
        }
        resolveToolCallIdentity({
          toolName: e,
          args: t
        }) {
          const r = this.staticTools.find(t => t.name === e) ?? this.staticTools.find(t => !0 === t.executionAliases?.includes(e));
          if (void 0 !== r) return sY({
            tool: r,
            args: t,
            ...(r.name === e ? {} : {
              executionAlias: e
            })
          });
          const n = this.dynamicTools.find(t => t.name === e);
          return void 0 !== n ? sY({
            tool: n,
            args: t,
            isDirectDynamicTool: !0
          }) : void 0;
        }
        getTools(e) {
          return this.allToolsByIdentifier.get(e);
        }
        hasStaticTool(e) {
          return void 0 !== this.getStaticTool(e);
        }
        getStaticTool(e) {
          return this.staticTools.find(t => t.toolIdentifier === e);
        }
        getStaticTools() {
          return this.staticTools;
        }
        getAllTools() {
          return [...this.staticTools, ...this.dynamicTools];
        }
        getDynamicTools() {
          return this.dynamicTools;
        }
        getToolExecutionSet(e = this.staticTools) {
          if (0 === this.dynamicTools.length) return {
            modelVisibleTools: e,
            additionalExecutableTools: []
          };
          const t = e.some(e => "invocation" === e.dynamicToolMetaRole);
          if (!t) return {
            modelVisibleTools: e,
            additionalExecutableTools: []
          };
          const r = new Set(e.map(e => e.name)),
            n = this.dynamicTools.filter(e => !r.has(e.name));
          return {
            modelVisibleTools: e,
            additionalExecutableTools: n
          };
        }
        getDynamicToolRegistry() {
          return this.dynamicToolRegistry;
        }
        getDescriptionProps() {
          return this.descriptionProps;
        }
        transformToolsInPlace(e) {
          const t = e(this.getAllTools()),
            r = new Set(this.dynamicTools),
            n = t.filter(e => r.has(e)),
            o = t.filter(e => !r.has(e)),
            s = void 0 === this.dynamicToolRegistry ? lY.fromTools(o) : lY.fromTools({
              staticTools: o,
              dynamicTools: n,
              dynamicToolRegistry: this.dynamicToolRegistry
            });
          return this.allToolsByIdentifier = s.allToolsByIdentifier, this.staticTools = s.staticTools, this.dynamicTools = s.dynamicTools, this.descriptionProps = s.descriptionProps, this;
        }
        static fromTools(e) {
          const {
              staticTools: t,
              dynamicTools: r = [],
              dynamicToolRegistry: n
            } = Array.isArray(e) ? {
              staticTools: e
            } : e,
            o = t.some(e => "discovery" === e.dynamicToolMetaRole) && t.some(e => "invocation" === e.dynamicToolMetaRole),
            s = void 0 !== n && o,
            i = s ? r : [],
            a = s ? t : [...t, ...r],
            l = mY([...a, ...i]);
          n?.replaceTools({
            dynamicTools: i,
            allTools: [...a, ...i]
          });
          const c = new Map(),
            u = function (e) {
              const t = [],
                r = [];
              for (const n of e) "MCP" === n.toolIdentifier ? r.push(n) : t.push(n);
              return 0 === r.length ? e : (r.sort((e, t) => e.name.localeCompare(t.name)), [...t, ...r]);
            }(a);
          for (const e of [...u, ...i]) {
            const t = c.get(e.toolIdentifier);
            t ? t.push(e) : c.set(e.toolIdentifier, [e]);
          }
          return new lY(c, u, i, n, l);
        }
        merge(e) {
          const t = e.getDynamicToolRegistry();
          if (void 0 !== this.dynamicToolRegistry && void 0 !== t && this.dynamicToolRegistry !== t) throw new Error("Cannot merge toolsets with distinct dynamic registries");
          if (void 0 !== this.dynamicToolRegistry && this.dynamicToolRegistry === t) throw new Error("Cannot merge toolsets sharing a dynamic registry");
          return void 0 !== this.dynamicToolRegistry ? this.transformToolsInPlace(t => [...t, ...e.getAllTools()]) : void 0 !== t ? e.transformToolsInPlace(e => [...this.getAllTools(), ...e]) : lY.fromTools([...this.getAllTools(), ...e.getAllTools()]);
        }
      }
      var cY;
      async function uY(e, t, r, n, o) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const i = QG(s, (0, ph.VI)(t.withName("executeToolResultOrError")), !1),
            a = (0, dt.o1)(i.ctx, {
              toolName: e.toolIdentifier,
              toolId: o.toolCallId
            });
          i.span.setAttribute("toolName", e.toolIdentifier), i.span.setAttribute("toolId", o.toolCallId), !0 === o.enableToolArgPreservation && r.markToolCallForArgPreservation(o.toolCallId);
          try {
            return {
              result: await e.execute(a, r, n, o)
            };
          } catch (t) {
            if (t instanceof Ke) throw t;
            const n = tm(a);
            if (t instanceof qY && n) throw t;
            const s = function (e) {
              if (!wG(e)) return;
              const t = e instanceof Error ? e : void 0;
              return new Mh(fG, Ih.DeadlineExceeded, void 0, [new R.vj({
                error: R.yM.EXTENSION_HOST_TIMEOUT,
                details: {
                  title: fG,
                  detail: "Cursor lost connection to the workspace while starting tool execution. Reload the window and try again.",
                  isRetryable: !1,
                  shouldShowImmediateError: !0
                }
              })], t);
            }(t);
            if (void 0 !== s) throw s;
            const i = r.getAbortSignal?.(a),
              l = function (e, t, r) {
                if (!dY(e)) return e;
                const n = function (e, t) {
                  for (const t of e) {
                    const e = t.aborted ? KG(t.reason) : void 0;
                    if (void 0 !== e) return e;
                  }
                  return KG(t) ?? (t instanceof Error ? KG(t.cause) : void 0);
                }(t, e);
                if (void 0 === n) return e;
                const o = function ({
                  toolName: e,
                  executionTimeoutMs: t
                }) {
                  const r = XG({
                    toolName: e,
                    executionTimeoutMs: t
                  });
                  return new NY({
                    clientVisibleErrorMessage: r,
                    modelVisibleErrorMessage: r,
                    error: r
                  });
                }({
                  toolName: r,
                  executionTimeoutMs: n
                });
                return o.cause = e, o;
              }(yG(t), void 0 !== i ? [i, a.signal] : [a.signal], e.name);
            if (l instanceof Ke) throw l;
            if (l instanceof qY && n) throw l;
            const c = function (e) {
                if (e instanceof qY) return e.classification ?? cY.OTHER_ERROR;
                if (e instanceof FY) return e.classification;
                if (e instanceof LY) return e.classification ?? cY.INVALID_ARGS;
                if (dY(e)) return cY.ABORTED;
                if (e instanceof UY) return e.message.includes(eG) ? cY.HOOK_DENIED : e.classification ?? cY.USER_REJECTED;
                if (e instanceof BY) return cY.UNEXPECTED_ENVIRONMENT;
                if (e instanceof NY || e instanceof Error && "TimeoutError" === e.name || function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ETIMEDOUT" === t) return !0;
                  if ("ECONNABORTED" === t && e.message.toLowerCase().includes("timeout")) return !0;
                  return !1;
                }(e)) return cY.TIMEOUT;
                if (function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ENOSPC" === t || "ENOMEM" === t || "EMFILE" === t || "ENFILE" === t || "EAGAIN" === t || "EBADF" === t) return !0;
                  const r = e.message.toLowerCase();
                  return r.includes("no space left on device") || r.includes("out of memory") || r.includes("cannot allocate memory") || r.includes("too many open files") || r.includes("bad file descriptor");
                }(e)) return cY.BAD_USER_DEVICE_STATE;
                if (function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ENOENT" === t || "ENOTDIR" === t) return !0;
                  const r = e.message.toLowerCase();
                  return r.includes("no such file or directory") || r.includes("not a directory");
                }(e)) return cY.UNEXPECTED_ENVIRONMENT;
                if (e instanceof FG) return cY.HOOK_DENIED;
                if (e instanceof Error && e.message.includes(eG)) return cY.HOOK_DENIED;
                return cY.OTHER_ERROR;
              }(l),
              u = e.serializeError(l);
            return function (e) {
              return e instanceof FY && "hideFromClientToolCall" in e && !0 === e.hideFromClientToolCall;
            }(l) || (await r.emitToolCallError(a, o.toolCallId, u)), {
              result: u.tool.value?.result,
              error: l,
              errorClassification: c
            };
          }
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          eY(s);
        }
      }
      function dY(e) {
        return e instanceof $Y || e instanceof Error && "AbortError" === e.name;
      }
      async function pY(e, t, r, n) {
        const o = await t.render(e, r.result, n);
        return "error" in r ? {
          ...o,
          isError: !0
        } : o;
      }
      function hY(e) {
        const t = {};
        for (const r of e) t[r.toolIdentifier] = {
          name: r.name,
          toolIdentifier: r.toolIdentifier,
          parameters: r.parameters
        };
        return t;
      }
      function mY(e) {
        const t = {};
        for (const r of e) t[r.toolIdentifier] = {
          name: r.name,
          toolIdentifier: r.toolIdentifier,
          parameters: r.parameters
        };
        return {
          allTools: t
        };
      }
      function fY(e, t) {
        const r = t ?? mY(e);
        return e.map(e => "descriptionGenerator" in e ? {
          name: e.name,
          description: e.descriptionGenerator(r),
          parameters: e.parameters,
          customToolFormat: e.customToolFormat,
          render: e.render
        } : {
          name: e.name,
          description: e.description,
          parameters: e.parameters,
          render: e.render
        });
      }
      !function (e) {
        e.NOOP = "noop", e.INVALID_ARGS = "invalid_args", e.UNEXPECTED_ENVIRONMENT = "unexpected_environment", e.USER_REJECTED = "user_rejected", e.TIMEOUT = "timeout", e.PROVIDER_ERROR = "provider_error", e.BAD_USER_DEVICE_STATE = "bad_user_device_state", e.ABORTED = "aborted", e.EXEC_BACKEND_UNAVAILABLE = "exec_backend_unavailable", e.HOOK_DENIED = "hook_denied", e.MCP_AUTH_ERROR = "mcp_auth_error", e.INVALID_OUTPUT_NOTIFICATION = "invalid_output_notification", e.CONTENT_REFUSED = "content_refused", e.OTHER_ERROR = "error";
      }(cY || (cY = {}));
      const gY = (0, yt.cF)(Symbol("toolExecutionTimeoutSuspension"), void 0);
      async function yY(e, t) {
        const r = e.get(gY);
        if (void 0 === r) return await t();
        const n = r.suspend();
        try {
          return await t();
        } finally {
          n();
        }
      }
      var vY = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        wY = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const bY = (0, dt.h)("tools/common");
      function _Y(e) {
        const t = (0, Ah.createHash)("sha256").update(e).digest();
        t[6] = 15 & t[6] | 64, t[8] = 63 & t[8] | 128;
        const r = t.toString("hex");
        return [r.substring(0, 8), r.substring(8, 12), r.substring(12, 16), r.substring(16, 20), r.substring(20, 32)].join("-");
      }
      const SY = "You are in ask mode and cannot run non read-only tools. Ask the user to switch to agent mode if edits are required.",
        xY = (0, et.v5)("agent.tools.args_parse_success", {
          description: "Tool argument parsing success rate (1 for success, 0 for failure)",
          labelNames: ["tool_name", "harness_tool_name"]
        });
      function kY(e) {
        const t = e?.stateHandler;
        if (null == t || "object" != typeof t) return !1;
        const r = t.isDsv3;
        return "function" == typeof r && !0 === r.call(t);
      }
      function TY(e) {
        return e.includes("<arg_key>") || e.includes("<arg_value>");
      }
      function EY(e) {
        if (!e.isDsv3Model) return e.args;
        let t = e.args;
        for (const r of WW) t.includes(r) && (bY.warn(e.ctx, "nal.tool_args.dsv3_token_leaked", {
          tool_name: e.toolName,
          token: r
        }), t = t.replaceAll(r, ""));
        return t;
      }
      const CY = (0, yt.cF)(Symbol("agentToolExecutionMeta"), void 0);
      function IY(e, t = 1e5, r = !1) {
        if (e.length <= t) return {
          output: e,
          truncated: !1
        };
        if (r) {
          const r = Math.floor(t / 2);
          return {
            output: e.substring(0, r) + "\n\n... (output truncated) ...\n\n" + e.substring(e.length - r),
            truncated: !0
          };
        }
        return {
          output: e.substring(0, t) + "\n\n... (output truncated)",
          truncated: !0
        };
      }
      function AY(e) {
        if (null === e || "object" != typeof e) return e;
        if (Array.isArray(e)) return e.map(AY);
        const t = e,
          {
            $schema: r,
            default: n,
            definitions: o,
            markdownDescription: s,
            additionalProperties: i,
            ...a
          } = t,
          l = {};
        for (const [e, t] of Object.entries(a)) l[e] = AY(t);
        return l;
      }
      function PY(e) {
        if (null === e || "object" != typeof e) return e;
        if (Array.isArray(e)) return e.map(PY);
        const t = e,
          r = {},
          n = Array.isArray(t.items);
        for (const [e, o] of Object.entries(t)) "items" === e && Array.isArray(o) ? (r.prefixItems = o.map(PY), !1 === t.additionalItems && (r.items = !1)) : "additionalItems" === e ? n && !1 !== o && (r.items = PY(o)) : r[e] = PY(o);
        return r;
      }
      const MY = new WeakMap();
      function RY(e) {
        const t = MY.get(e);
        if (void 0 !== t) return t;
        const r = hi(AY(ti(e)));
        return MY.set(e, r), r;
      }
      function OY(e, t) {
        return {
          toolIdentifier: e,
          ownerTeam: t.ownerTeam,
          name: t.name,
          executionAliases: t.executionAliases,
          contextType: t.contextType,
          dynamicToolMetaRole: t.dynamicToolMetaRole,
          mcpSnapshotDescriptors: t.mcpSnapshotDescriptors,
          mcpToolSource: t.mcpToolSource,
          resolveToolCallTelemetry: t.resolveToolCallTelemetry,
          dynamicInvocationEnvelope: t.dynamicInvocationEnvelope,
          descriptionGenerator: t.descriptionGenerator,
          descriptionTokenPartsGenerator: t.descriptionTokenPartsGenerator,
          parameters: RY(t.parameters),
          customToolFormat: t.customToolFormat,
          previewStreamingArgs: t.previewStreamingArgs,
          prepareSubagent: t.prepareSubagent,
          render: (e, r, n) => t.render(e, r, n),
          execute: async (r, n, o, s) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = vY(i, (0, ph.VI)(r.withName("execute")), !1);
              a.span.setAttribute("tool.name", e);
              const l = a.ctx;
              return await t.execute(l, n, o, s);
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              wY(i);
            }
          },
          serializeError: e => t.serializeError(e)
        };
      }