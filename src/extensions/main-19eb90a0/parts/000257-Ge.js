function Ge(e, t) {
        return (0, c.BT)(e, {
          ...t,
          textContentLengthFn: e => je(e).length
        });
      }
      const ze = (0, u.h)("@anysphere/agent");
      function He(e, t) {
        const r = r => e.findLastIndex(e => "user" === e.role && (t?.includeSummaryMessages || !e.providerOptions?.cursor?.isSummary) && !r(e)),
          n = r(c.Bp);
        return -1 !== n ? n : r(c.mT);
      }
      var We = r(3355),
        Ke = r(98739),
        Ve = r(6450),
        Ye = r(5289),
        Ze = r(90991);
      const Qe = {
        '"': '"',
        "\\": "\\",
        "/": "/",
        b: "\b",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "\t"
      };
      class Xe {
        constructor() {
          this.inString = !1, this.inEscape = !1;
        }
        push(e) {
          let t = "";
          for (const r of e) if (this.inString) {
            if (void 0 === this.unicodeHex) this.inEscape ? (this.inEscape = !1, "u" === r ? this.unicodeHex = "" : t += Qe[r] ?? r) : "\\" === r ? this.inEscape = !0 : '"' === r ? (this.inString = !1, t += "\n") : t += r;else if (this.unicodeHex += r, 4 === this.unicodeHex.length) {
              const e = Number.parseInt(this.unicodeHex, 16);
              Number.isNaN(e) || (t += String.fromCharCode(e)), this.unicodeHex = void 0;
            }
          } else '"' === r && (this.inString = !0);
          return t;
        }
      }
      function et(e) {
        if (!e) return !1;
        const t = e.toLowerCase();
        return t.includes("cursor-big") || t.includes("dsv3") || t.includes("kimi2p5-uninitialized") || t.includes("kimi-k2p5-rl-") || t.includes("kimi-k2p5-agent-") || t.includes("titanium-0318") || t.includes("composer") || t.includes("genericbase");
      }
      const tt = ["<｜tool▁calls▁begin｜>", "<｜tool▁calls▁end｜>", "<｜tool▁call▁begin｜>", "<｜tool▁call▁end｜>", "<｜tool▁outputs▁begin｜>", "<｜tool▁outputs▁end｜>", "<｜tool▁output▁begin｜>", "<｜tool▁output▁end｜>", "<｜tool▁sep｜>", "<|redacted_tool_calls_begin|>", "<|redacted_tool_calls_end|>", "<|redacted_tool_call_begin|>", "<|redacted_tool_call_end|>", "<|redacted_tool_outputs_begin|>", "<|redacted_tool_outputs_end|>", "<|redacted_tool_output_begin|>", "<|redacted_tool_output_end|>", "<|redacted_tool_sep|>"];
      var rt = r(32716),
        nt = r(81958),
        st = r(98483),
        ot = r(47462);
      const it = "Workspace Disconnected",
        at = "AgentExecStreamStartTimeoutError";
      function ct(e) {
        if (e instanceof Error && e.message.includes("signal is aborted without reason")) {
          const t = new Dr();
          return pt(t, e), t;
        }
        if (function (e) {
          if (e instanceof Error && ("ExecBackendUnavailableError" === e.name || "ControlledExecDisposedError" === e.name || e.name === at)) return !0;
          if (ut(e)) return !0;
          if (function (e) {
            if (!(e instanceof B.T)) return !1;
            for (const t of e.findDetails(R.vj)) if (t.error === R.yM.EXTENSION_HOST_TIMEOUT) return !0;
            return !1;
          }(e)) return !0;
          if (function (e) {
            return mt(e).some(e => e.toLowerCase().includes("agent stream start timeout"));
          }(e)) return !0;
          const t = mt(e).map(e => e.toLowerCase());
          return t.some(e => e.includes("mainthreadcursor disposed") || e.includes("agent execution timed out") || e.includes("extension host is not running or is unresponsive") || e.includes("controlledexecdisposederror"));
        }(e)) {
          const t = new Br(ir.EXEC_BACKEND_UNAVAILABLE, {
            clientVisibleErrorMessage: "The execution backend is unavailable. The extension host may have disconnected or stopped responding.",
            modelVisibleErrorMessage: "Execution backend unavailable. Do not retry tool calls — the execution environment is down. Inform the user and stop.",
            error: "Execution backend unavailable"
          });
          return pt(t, e), t;
        }
        if (function (e) {
          return mt(e).some(e => {
            const t = e.toLowerCase();
            return t.includes("reason=pod_migrating") || t.includes("pod_migrating:");
          });
        }(e)) return new Ur("The execution environment is moving to another machine (reason=pod_migrating); it will be back in a few minutes.", {
          cause: e,
          code: "ENVIRONMENT_MIGRATING"
        });
        if (function (e) {
          return mt(e).some(e => e.toLowerCase().includes("object not found: pod"));
        }(e) || function (e) {
          return mt(e).some(e => e.toLowerCase().includes("exec-daemon is unreachable"));
        }(e) || function (e) {
          return mt(e).some(e => e.toLowerCase().includes("bridge transport is closed"));
        }(e) || function (e) {
          return mt(e).some(e => e.toLowerCase().includes("execution environment has become unreachable"));
        }(e)) {
          return new Ur("The execution environment has become unreachable.", {
            cause: e
          });
        }
        const t = ft(e);
        if (void 0 === t) return e;
        let r, n;
        switch (t) {
          case M.C.DeadlineExceeded:
            r = "Tool failed; this may be temporary. Try again.", n = ir.OTHER_ERROR;
            break;
          case M.C.ResourceExhausted:
            !function (e) {
              if (e instanceof B.T && e.findDetails(R.vj).some(e => e.error === R.yM.RESOURCE_EXHAUSTED)) return !0;
              const t = mt(e).map(e => e.toLowerCase());
              if (0 === t.length) return !1;
              return t.some(e => e.includes("resource exhausted") || e.includes("high load") || e.includes("rate limit") || e.includes("rate-limited") || e.includes("too many requests") || e.includes("overloaded") || e.includes("overload") || e.includes("econnreset"));
            }(e) ? (r = "Tool failed; this may be temporary. Try again.", n = ir.OTHER_ERROR) : (r = "Service is currently rate limited. This may be temporary; try again.", n = ir.PROVIDER_ERROR);
            break;
          case M.C.Unavailable:
            r = "Service temporarily unavailable. This may be temporary; try again.", n = ir.OTHER_ERROR;
            break;
          case M.C.NotFound:
            r = function (e) {
              return mt(e).some(e => e.toLowerCase().includes(lt));
            }(e) ? "That agent is archived, so it cannot take a message." : "Requested resource was not found. Check model selection and access.", n = ir.OTHER_ERROR;
            break;
          case M.C.Canceled:
          case M.C.Aborted:
            r = "Aborted", n = ir.ABORTED;
            break;
          default:
            r = "Tool failed; this may be temporary. Try again.", n = ir.OTHER_ERROR;
        }
        const s = new Br(n, {
          clientVisibleErrorMessage: r,
          modelVisibleErrorMessage: r,
          error: r
        });
        return pt(s, e), s;
      }
      const lt = "background composer is archived";
      function ut(e) {
        return e instanceof Error && e.name === at;
      }
      function dt(e) {
        return !!ut(e) || e instanceof B.T && e.code === M.C.DeadlineExceeded && e.findDetails(R.vj).some(e => e.error === R.yM.EXTENSION_HOST_TIMEOUT && e.details?.title === it);
      }
      function pt(e, t) {
        e.cause = t;
      }
      function mt(e) {
        const t = [],
          r = [e],
          n = new Set();
        for (; r.length > 0;) {
          const e = r.shift();
          if (void 0 !== e && !n.has(e)) {
            if (n.add(e), e instanceof Error) {
              t.push(e.message);
              const n = e.cause;
              void 0 !== n && r.push(n);
            }
            if (e instanceof B.T) {
              const r = e.rawMessage;
              "string" == typeof r && t.push(r);
              for (const r of e.findDetails(R.vj)) "string" == typeof r.details?.title && t.push(r.details.title), "string" == typeof r.details?.detail && t.push(r.details.detail);
            }
          }
        }
        return t.filter(e => e.length > 0);
      }
      const ht = new Map(Array.from(Object.values(M.C).filter(e => "number" == typeof e)).map(e => {
        const t = M.C[e];
        return ["string" == typeof t ? t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, e => `_${e.toLowerCase()}`) : String(e), e];
      }));
      function ft(e) {
        if (e instanceof Error) {
          const t = /^\[([a-z_]+)\](?:\s|$)/.exec(e.message);
          if (t) return ht.get(t[1]);
          const r = "string" == typeof e.stack ? /(?:^|\n)\s*ConnectError:\s*\[([a-z_]+)\](?:\s|$)/.exec(e.stack) : null;
          if (r) return ht.get(r[1]);
          const n = mt(e).map(e => e.toLowerCase());
          if (n.some(e => e.includes("user aborted request"))) return M.C.Aborted;
          if (n.some(e => "canceled" === e || e.includes("request canceled") || e.includes("request cancelled"))) return M.C.Canceled;
        }
      }
      var gt = r(57736),
        yt = r(91022),
        wt = r(1017),
        vt = r(55094),
        _t = r(70355),
        bt = r(86209),
        St = r(13342);
      function kt(e) {
        return e.split("\n").find(e => e.trim().length > 0) ?? "";
      }
      function It(e) {
        const t = e.replace(/\\/g, "/");
        return t.includes("/.cursor/skills-cursor/") ? "builtin" : t.includes("/.cursor/plugins/") || t.includes("/.claude/plugins/") ? "plugin" : t.includes("/.claude/skills/") ? "claude" : t.includes("/.cursor/skills/") || t.includes("/.agents/skills/") ? "workspace" : "unknown";
      }
      function xt(e, t) {
        return void 0 !== e && e.includes(t);
      }
      const Et = (0, u.h)("remote-hooks");
      function Ct(e, t, r, n, s) {
        try {
          return (0, wt.JJ)({
            hookEventName: n,
            additionalContext: s
          });
        } catch (s) {
          if (s instanceof wt.B1) return Et.warn(e, `${n} additional_context exceeded max size; dropping carrier`, {
            toolName: t,
            toolCallId: r,
            hookEventName: n,
            actualLength: s.actualLength,
            maxLength: s.maxLength
          }), [];
          throw s;
        }
      }
      const Tt = (0, p.v5)("remote_hook.duration_ms", {
          description: "Duration of remote hook execution in milliseconds",
          labelNames: ["hook_type", "outcome"]
        }),
        Pt = (0, p.Pu)("remote_hook.count", {
          description: "Count of remote hook executions",
          labelNames: ["hook_type", "outcome"]
        });
      function At(e, t, r, n) {
        Tt.histogram(e, t, {
          hook_type: r,
          outcome: n
        }), Pt.increment(e, 1, {
          hook_type: r,
          outcome: n
        });
      }
      function Jt(e) {
        if (!(e instanceof Error)) return !1;
        const t = e.message.toLowerCase();
        return t.includes("timed out") || t.includes("timeout");
      }
      function Rt(e, t) {
        const r = e.modelId ?? t.modelId,
          n = e.modelParams ?? t.modelParams;
        return {
          ...(void 0 !== r && {
            modelId: r
          }),
          ...(void 0 !== n && n.length > 0 ? {
            modelParams: n.map(e => new bt.SR(e))
          } : {})
        };
      }
      class Bt extends Error {
        constructor(e, t) {
          super(e), this.reason = t, this.toolCallAuditOutcome = "denied", this.name = "RemoteHookBlockedError";
        }
      }
      Bt.telemetryName = "RemoteHookBlockedError";
      Error;
      function Mt(e) {
        return e instanceof Rr || e instanceof Error && "TimeoutError" === e.name;
      }
      function qt(e) {
        return JSON.parse(JSON.stringify(e));
      }
      function Ot(e, t) {
        const {
          resourceAccessor: r,
          enableExecuteHookExec: n,
          configuredSteps: s
        } = e;
        if (n && xt(s, t)) return r.get(gt.bob);
      }
      function Dt(e, t) {
        return {
          conversationId: t.conversationId ?? (0, O.Hv)(e) ?? t.toolCallId,
          generationId: t.generationId ?? (0, O.RE)(e) ?? t.toolCallId
        };
      }
      async function Nt(e) {
        const t = await Ut(e);
        return function (e, t) {
          if ("deny" === t.permission) {
            const r = t.userMessage ? `${e} blocked by preToolUse hook: ${t.userMessage}` : `${e} blocked by preToolUse hook`;
            throw new Bt(r, r);
          }
          if ("ask" === t.permission) {
            const e = "The 'ask' permission for preToolUse hooks is not yet implemented. Use 'allow' or 'deny' instead.";
            throw new Bt(e, e);
          }
          return t;
        }(e.toolName, t);
      }
      async function Ut(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            requestContext: s,
            options: o
          } = e,
          i = Ot(o, "preToolUse");
        if (!i) return {};
        const {
          conversationId: a,
          generationId: c
        } = Dt(t, s);
        Et.info(t, "preToolUse hook firing", {
          toolName: r,
          toolCallId: s.toolCallId
        });
        const l = performance.now();
        try {
          const e = new vt.Mq({
              request: new vt.Kw({
                request: {
                  case: "preToolUse",
                  value: new _t.CI({
                    toolName: r,
                    toolInput: St.Struct.fromJson(qt(n)),
                    toolUseId: s.toolCallId,
                    conversationId: a,
                    generationId: c,
                    model: s.model ?? o.model,
                    ...Rt(s, o)
                  })
                }
              })
            }),
            u = await i.execute(t, e),
            d = Math.round(performance.now() - l);
          if ("preToolUse" === u.response?.response.case) {
            const e = u.response.response.value;
            let n;
            if (e.updatedInput) try {
              n = JSON.parse(e.updatedInput);
            } catch {
              Et.warn(t, "Failed to parse preToolUse updatedInput", {
                toolName: r,
                toolCallId: s.toolCallId
              });
            }
            const i = Ct(t, r, s.toolCallId, yt._E.preToolUse, e.additionalContext);
            return (0, wt.Bv)(o.hookContextCollector, i), At(t, d, "preToolUse", "success"), se(t).trackHookExecuted(t, {
              hookStep: "preToolUse",
              hookSource: "remote",
              hookType: "preToolUse",
              status: "deny" === e.permission || "ask" === e.permission ? "blocked" : "success",
              latencyMs: d,
              failClosed: !1,
              toolName: r
            }), Et.info(t, "preToolUse hook completed", {
              toolName: r,
              toolCallId: s.toolCallId,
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
          At(t, d, "preToolUse", "success"), se(t).trackHookExecuted(t, {
            hookStep: "preToolUse",
            hookSource: "remote",
            hookType: "preToolUse",
            status: "success",
            latencyMs: d,
            failClosed: !1,
            toolName: r
          }), Et.info(t, "preToolUse hook completed with no response", {
            toolName: r,
            toolCallId: s.toolCallId,
            durationMs: d
          });
        } catch (e) {
          const n = Math.round(performance.now() - l),
            o = Jt(e);
          At(t, n, "preToolUse", "failure");
          if (i.hasFailClosedHooksForStep?.("preToolUse", r) ?? !1) {
            const i = `Tool blocked because this hook is configured to fail closed (block when it fails). preToolUse hook failed: ${e instanceof Error ? e.message : "preToolUse hook error"}`;
            return Et.warn(t, "preToolUse hook failed (fail-closed)", {
              toolName: r,
              toolCallId: s.toolCallId,
              error: e instanceof Error ? e.message : String(e),
              durationMs: n
            }), se(t).trackHookExecuted(t, {
              hookStep: "preToolUse",
              hookSource: "remote",
              hookType: "preToolUse",
              status: o ? "timeout" : "blocked",
              latencyMs: n,
              failClosed: !0,
              timedOut: o,
              toolName: r
            }), {
              permission: "deny",
              userMessage: i
            };
          }
          Et.warn(t, "preToolUse hook execution failed (fail-open)", {
            toolName: r,
            toolCallId: s.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          }), se(t).trackHookExecuted(t, {
            hookStep: "preToolUse",
            hookSource: "remote",
            hookType: "preToolUse",
            status: o ? "timeout" : "failed",
            latencyMs: n,
            failClosed: !1,
            timedOut: o,
            toolName: r
          });
        }
        return {};
      }
      async function Ft(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            toolOutput: s,
            durationMs: o,
            requestContext: i,
            options: a
          } = e,
          c = Ot(a, "postToolUse");
        if (!c) return [];
        const {
          conversationId: l,
          generationId: u
        } = Dt(t, i);
        Et.info(t, "postToolUse hook firing", {
          toolName: r,
          toolCallId: i.toolCallId
        });
        const d = performance.now(),
          p = new vt.Mq({
            request: new vt.Kw({
              request: {
                case: "postToolUse",
                value: new _t.rY({
                  toolName: r,
                  toolInput: St.Struct.fromJson(qt(n)),
                  toolOutput: s,
                  durationMs: BigInt(Math.round(o)),
                  toolUseId: i.toolCallId,
                  conversationId: l,
                  generationId: u,
                  model: i.model ?? a.model,
                  ...Rt(i, a)
                })
              }
            })
          });
        try {
          const e = await c.execute(t, p),
            n = Math.round(performance.now() - d),
            s = "postToolUse" === e.response?.response.case ? Ct(t, r, i.toolCallId, yt._E.postToolUse, e.response.response.value.additionalContext) : [];
          return (0, wt.Bv)(a.hookContextCollector, s), At(t, n, "postToolUse", "success"), se(t).trackHookExecuted(t, {
            hookStep: "postToolUse",
            hookSource: "remote",
            hookType: "postToolUse",
            status: "success",
            latencyMs: n,
            failClosed: !1,
            toolName: r
          }), Et.info(t, "postToolUse hook completed", {
            toolName: r,
            toolCallId: i.toolCallId,
            durationMs: n
          }), s;
        } catch (e) {
          const n = Math.round(performance.now() - d),
            s = Jt(e),
            o = c.hasFailClosedHooksForStep?.("postToolUse", r) ?? !1;
          At(t, n, "postToolUse", "failure"), se(t).trackHookExecuted(t, {
            hookStep: "postToolUse",
            hookSource: "remote",
            hookType: "postToolUse",
            status: s ? "timeout" : o ? "blocked" : "failed",
            latencyMs: n,
            failClosed: o,
            timedOut: s,
            toolName: r
          }), Et.warn(t, "postToolUse hook execution failed", {
            toolName: r,
            toolCallId: i.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          });
        }
        return [];
      }
      async function $t(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            errorMessage: s,
            failureType: o,
            durationMs: i,
            isInterrupt: a = !1,
            requestContext: c,
            options: l
          } = e,
          u = Ot(l, "postToolUseFailure");
        if (!u) return [];
        const {
          conversationId: d,
          generationId: p
        } = Dt(t, c);
        Et.info(t, "postToolUseFailure hook firing", {
          toolName: r,
          toolCallId: c.toolCallId,
          failureType: o
        });
        const m = performance.now(),
          h = new vt.Mq({
            request: new vt.Kw({
              request: {
                case: "postToolUseFailure",
                value: new _t.hy({
                  toolName: r,
                  toolInput: St.Struct.fromJson(qt(n)),
                  errorMessage: s,
                  failureType: o,
                  durationMs: BigInt(Math.round(i)),
                  toolUseId: c.toolCallId,
                  isInterrupt: a,
                  conversationId: d,
                  generationId: p,
                  model: c.model ?? l.model,
                  ...Rt(c, l)
                })
              }
            })
          });
        try {
          const e = await u.execute(t, h),
            n = Math.round(performance.now() - m),
            s = "postToolUseFailure" === e.response?.response.case ? Ct(t, r, c.toolCallId, yt._E.postToolUseFailure, e.response.response.value.additionalContext) : [];
          return (0, wt.Bv)(l.hookContextCollector, s), At(t, n, "postToolUseFailure", "success"), se(t).trackHookExecuted(t, {
            hookStep: "postToolUseFailure",
            hookSource: "remote",
            hookType: "postToolUseFailure",
            status: "success",
            latencyMs: n,
            failClosed: !1,
            toolName: r,
            failureType: o
          }), Et.info(t, "postToolUseFailure hook completed", {
            toolName: r,
            toolCallId: c.toolCallId,
            durationMs: n
          }), s;
        } catch (e) {
          const n = Math.round(performance.now() - m),
            s = Jt(e),
            i = u.hasFailClosedHooksForStep?.("postToolUseFailure", r) ?? !1;
          At(t, n, "postToolUseFailure", "failure"), se(t).trackHookExecuted(t, {
            hookStep: "postToolUseFailure",
            hookSource: "remote",
            hookType: "postToolUseFailure",
            status: s ? "timeout" : i ? "blocked" : "failed",
            latencyMs: n,
            failClosed: i,
            timedOut: s,
            toolName: r,
            failureType: o
          }), Et.warn(t, "postToolUseFailure hook execution failed", {
            toolName: r,
            toolCallId: c.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          });
        }
        return [];
      }
      function Lt(e) {
        const {
          executeFn: t,
          config: r,
          requestContext: n,
          options: s
        } = e;
        return async (e, o) => {
          const i = performance.now(),
            a = r.createToolInput(o),
            c = await Ut({
              ctx: e,
              toolName: r.toolName,
              toolInput: a,
              requestContext: n,
              options: s
            });
          if ("deny" === c.permission) {
            const e = c.userMessage ?? `${r.toolName} denied by hook`;
            return r.createRejectedResult(o, e);
          }
          if ("ask" === c.permission) {
            const e = "The 'ask' permission for preToolUse hooks is not yet implemented";
            return r.createRejectedResult(o, e);
          }
          let l,
            u = a;
          if (c.updatedInput && r.applyUpdatedInput) {
            if (!1 === r.applyUpdatedInput(o, c.updatedInput)) return r.createRejectedResult(o, `${r.toolName} hook argument rewrite is not allowed`);
            u = r.createToolInput(o);
          }
          try {
            l = await t(e, o);
          } catch (t) {
            const o = performance.now() - i,
              a = t instanceof Error ? t : new Error(String(t));
            try {
              await $t({
                ctx: e,
                toolName: r.toolName,
                toolInput: u,
                errorMessage: a.message,
                failureType: Mt(t) ? "timeout" : "error",
                durationMs: o,
                isInterrupt: !1,
                requestContext: n,
                options: s
              });
            } catch (t) {
              Et.warn(e, "postToolUseFailure hook execution failed", {
                toolName: r.toolName,
                toolCallId: n.toolCallId,
                error: t instanceof Error ? t.message : String(t)
              });
            }
            throw t;
          }
          const d = performance.now() - i,
            p = r.getFailureInfo?.(l);
          if (p) await $t({
            ctx: e,
            toolName: r.toolName,
            toolInput: u,
            errorMessage: p.errorMessage,
            failureType: p.failureType,
            durationMs: d,
            isInterrupt: !1,
            requestContext: n,
            options: s
          });else {
            const t = JSON.stringify(r.createSuccessOutput(o, l));
            await Ft({
              ctx: e,
              toolName: r.toolName,
              toolInput: u,
              toolOutput: t,
              durationMs: d,
              requestContext: n,
              options: s
            });
          }
          return l;
        };
      }
      new Set(["task", "mcp_task", "subagent"]);
      class jt extends Error {
        constructor(e) {
          super(`Fused model/tool step exceeded guard timeout after ${Math.round(e / 1e3)} seconds`), this.name = "FusedStepGuardTimeoutError", this.fuseGuardMs = e;
        }
      }
      function Gt(e) {
        return e instanceof jt || e instanceof Error && "FusedStepGuardTimeoutError" === e.name && "number" == typeof e.fuseGuardMs;
      }
      class zt extends Error {
        constructor(e) {
          super(`Tool call exceeded its ${Math.round(e / 1e3)}s deadline`), this.name = "ToolCallDeadlineError", this.deadlineMs = e;
        }
      }
      function Ht(e) {
        return e instanceof zt || e instanceof Error && "ToolCallDeadlineError" === e.name && "number" == typeof e.deadlineMs;
      }
      function Wt(e) {
        return Gt(e) ? e.fuseGuardMs : Ht(e) ? e.deadlineMs : void 0;
      }
      const Kt = 714e4;
      function Vt({
        toolName: e,
        executionTimeoutMs: t
      }) {
        const r = "shell" === e.toLowerCase() ? " For long-running commands, re-run with block_until_ms set to a small value (or 0) so the command runs in the background, then poll its output instead of blocking on it." : "";
        return 0 === t ? `The ${e} tool call could not start because activity setup exceeded the per-call time limit. The execution environment may be slow or overloaded.${r}` : `The ${e} tool call timed out after ${Math.round(t / 1e3)} seconds and was terminated. The execution environment may be unresponsive, or the operation needs longer than the per-call time limit.${r}`;
      }
      var Yt = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        Zt = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const Qt = "unknown_tool";
      function Xt(e) {
        return void 0 === e.mcpToolSource ? e.name : "mcp";
      }
      function er(e, t) {
        return void 0 === e.mcpToolSource ? t : "mcp";
      }
      function tr(e, t) {
        const r = e[t];
        if (!r) throw new Error(`Required tool ${t} not found in allTools`);
        return r.name;
      }
      function rr({
        tool: e,
        args: t,
        isDirectDynamicTool: r = !1,
        executionAlias: n
      }) {
        const s = (void 0 === n ? void 0 : e.resolveExecutionAliasTelemetry?.(n)) ?? e.resolveToolCallTelemetry?.(t) ?? {
          toolIdentifier: e.toolIdentifier,
          isDynamic: !1
        };
        return {
          ...s,
          isDynamic: s.isDynamic || r,
          harnessToolName: s.harnessToolName ?? Xt(e)
        };
      }
      function nr(e) {
        return 0 === e.additionalExecutableTools.length ? e.modelVisibleTools : [...e.modelVisibleTools, ...e.additionalExecutableTools];
      }
      function sr(e) {
        return new Set(e.additionalExecutableTools.map(e => e.name));
      }
      class or {
        constructor(e, t, r = [], n, s = {
          allTools: {}
        }) {
          this.allToolsByIdentifier = e, this.staticTools = t, this.dynamicTools = r, this.dynamicToolRegistry = n, this.descriptionProps = s;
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
          if (void 0 !== r) return rr({
            tool: r,
            args: t,
            ...(r.name === e ? {} : {
              executionAlias: e
            })
          });
          const n = this.dynamicTools.find(t => t.name === e);
          return void 0 !== n ? rr({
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
          if (!e.some(e => "invocation" === e.dynamicToolMetaRole)) return {
            modelVisibleTools: e,
            additionalExecutableTools: []
          };
          const t = new Set(e.map(e => e.name));
          return {
            modelVisibleTools: e,
            additionalExecutableTools: this.dynamicTools.filter(e => !t.has(e.name))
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
            s = t.filter(e => !r.has(e)),
            o = void 0 === this.dynamicToolRegistry ? or.fromTools(s) : or.fromTools({
              staticTools: s,
              dynamicTools: n,
              dynamicToolRegistry: this.dynamicToolRegistry
            });
          return this.allToolsByIdentifier = o.allToolsByIdentifier, this.staticTools = o.staticTools, this.dynamicTools = o.dynamicTools, this.descriptionProps = o.descriptionProps, this;
        }
        static fromTools(e) {
          const {
              staticTools: t,
              dynamicTools: r = [],
              dynamicToolRegistry: n
            } = Array.isArray(e) ? {
              staticTools: e
            } : e,
            s = t.some(e => "discovery" === e.dynamicToolMetaRole) && t.some(e => "invocation" === e.dynamicToolMetaRole),
            o = void 0 !== n && s,
            i = o ? r : [],
            a = o ? t : [...t, ...r],
            c = dr([...a, ...i]);
          n?.replaceTools({
            dynamicTools: i,
            allTools: [...a, ...i]
          });
          const l = new Map(),
            u = function (e) {
              const t = [],
                r = [];
              for (const n of e) "MCP" === n.toolIdentifier ? r.push(n) : t.push(n);
              return 0 === r.length ? e : (r.sort((e, t) => e.name.localeCompare(t.name)), [...t, ...r]);
            }(a);
          for (const e of [...u, ...i]) {
            const t = l.get(e.toolIdentifier);
            t ? t.push(e) : l.set(e.toolIdentifier, [e]);
          }
          return new or(l, u, i, n, c);
        }
        merge(e) {
          const t = e.getDynamicToolRegistry();
          if (void 0 !== this.dynamicToolRegistry && void 0 !== t && this.dynamicToolRegistry !== t) throw new Error("Cannot merge toolsets with distinct dynamic registries");
          if (void 0 !== this.dynamicToolRegistry && this.dynamicToolRegistry === t) throw new Error("Cannot merge toolsets sharing a dynamic registry");
          return void 0 !== this.dynamicToolRegistry ? this.transformToolsInPlace(t => [...t, ...e.getAllTools()]) : void 0 !== t ? e.transformToolsInPlace(e => [...this.getAllTools(), ...e]) : or.fromTools([...this.getAllTools(), ...e.getAllTools()]);
        }
      }
      var ir;