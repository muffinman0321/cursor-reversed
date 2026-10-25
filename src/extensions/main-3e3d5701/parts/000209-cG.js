function cG(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestQuery":
            return {
              case: "webSearchRequestQuery",
              value: MN(e.value, t, r)
            };
          case "askQuestionInteractionQuery":
            return {
              case: "askQuestionInteractionQuery",
              value: hG(e.value, t, r)
            };
          case "switchModeRequestQuery":
            return {
              case: "switchModeRequestQuery",
              value: Eq(e.value, t, r)
            };
          case "createPlanRequestQuery":
            return {
              case: "createPlanRequestQuery",
              value: m_(e.value, t, r)
            };
          case "setupVmEnvironmentArgs":
            return {
              case: "setupVmEnvironmentArgs",
              value: IB(e.value, t, r)
            };
          case "webFetchRequestQuery":
            return {
              case: "webFetchRequestQuery",
              value: cN(e.value, t, r)
            };
          case "prManagementRequestQuery":
            return {
              case: "prManagementRequestQuery",
              value: YC(e.value, t, r)
            };
          case "mcpAuthRequestQuery":
            return {
              case: "mcpAuthRequestQuery",
              value: (n = e.value, new H.uL({
                args: void 0 !== n.args ? Qx(n.args) : void 0
              }))
            };
          case "generateImageRequestQuery":
            return {
              case: "generateImageRequestQuery",
              value: cS(e.value, t, r)
            };
          case "replaceEnvArgs":
            return {
              case: "replaceEnvArgs",
              value: NA(e.value, t, r)
            };
          case "connectScmRequestQuery":
            return {
              case: "connectScmRequestQuery",
              value: Dg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function lG(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          result: uG(e.result, t)
        };
      }
      function uG(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestResponse":
            return {
              case: "webSearchRequestResponse",
              value: JN(e.value, t)
            };
          case "askQuestionInteractionResponse":
            return {
              case: "askQuestionInteractionResponse",
              value: fG(e.value, t)
            };
          case "switchModeRequestResponse":
            return {
              case: "switchModeRequestResponse",
              value: Iq(e.value, t)
            };
          case "createPlanRequestResponse":
            return {
              case: "createPlanRequestResponse",
              value: h_(e.value, t)
            };
          case "setupVmEnvironmentResult":
            return {
              case: "setupVmEnvironmentResult",
              value: TB(e.value, t)
            };
          case "webFetchRequestResponse":
            return {
              case: "webFetchRequestResponse",
              value: lN(e.value, t)
            };
          case "prManagementResult":
            return {
              case: "prManagementResult",
              value: JC(e.value, t)
            };
          case "mcpAuthRequestResponse":
            return {
              case: "mcpAuthRequestResponse",
              value: dE(e.value, t)
            };
          case "generateImageRequestResponse":
            return {
              case: "generateImageRequestResponse",
              value: lS(e.value, t)
            };
          case "replaceEnvResult":
            return {
              case: "replaceEnvResult",
              value: jA(e.value, t)
            };
          case "connectScmRequestResponse":
            return {
              case: "connectScmRequestResponse",
              value: qg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dG(e, t, r) {
        return new L.Y5({
          id: e.id,
          result: pG(e.result, t, r)
        });
      }
      function pG(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestResponse":
            return {
              case: "webSearchRequestResponse",
              value: BN(e.value, t, r)
            };
          case "askQuestionInteractionResponse":
            return {
              case: "askQuestionInteractionResponse",
              value: gG(e.value, t, r)
            };
          case "switchModeRequestResponse":
            return {
              case: "switchModeRequestResponse",
              value: Cq(e.value, t, r)
            };
          case "createPlanRequestResponse":
            return {
              case: "createPlanRequestResponse",
              value: f_(e.value, t, r)
            };
          case "setupVmEnvironmentResult":
            return {
              case: "setupVmEnvironmentResult",
              value: PB(e.value, t, r)
            };
          case "webFetchRequestResponse":
            return {
              case: "webFetchRequestResponse",
              value: dN(e.value, t, r)
            };
          case "prManagementResult":
            return {
              case: "prManagementResult",
              value: BC(e.value, t, r)
            };
          case "mcpAuthRequestResponse":
            return {
              case: "mcpAuthRequestResponse",
              value: mE(e.value, t, r)
            };
          case "generateImageRequestResponse":
            return {
              case: "generateImageRequestResponse",
              value: dS(e.value, t, r)
            };
          case "replaceEnvResult":
            return {
              case: "replaceEnvResult",
              value: zA(e.value, t, r)
            };
          case "connectScmRequestResponse":
            return {
              case: "connectScmRequestResponse",
              value: Fg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mG(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Lm(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function hG(e, t, r) {
        return new L.qZY({
          args: void 0 !== e.args ? $m(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function fG(e, t) {
        return {
          _privacyMode: t,
          result: void 0 !== e.result ? Gm(e.result, t) : void 0
        };
      }
      function gG(e, t, r) {
        return new L.zT({
          result: void 0 !== e.result ? Wm(e.result, t, r) : void 0
        });
      }
      new Set(["interactionUpdate", "execServerMessage", "execServerControlMessage", "conversationCheckpointUpdate", "kvServerMessage", "interactionQuery"]);
      function yG(e, t) {
        return {
          async sendUpdate(r, n) {
            await e.sendUpdate(r, Qj(n, t));
          },
          async query(r, n) {
            const s = await e.query(r, function (e, t) {
              return {
                _privacyMode: t,
                id: e.id,
                query: aG(e.query, t)
              };
            }(n, t));
            return dG(s, Xe.UNSAFE_ALWAYS_ALLOWED);
          },
          enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? t => e.enqueuePostTurnEndedWork(t) : void 0,
          flushPostTurnEndedWork: e.flushPostTurnEndedWork ? t => e.flushPostTurnEndedWork(t) : void 0
        };
      }
      function wG(e, t) {
        return {
          async sendUpdate(t, r) {
            await e.sendUpdate(t, Zj(r, Xe.UNSAFE_ALWAYS_ALLOWED));
          },
          async query(r, n) {
            var s, o, i;
            return lG(await e.query(r, (s = n, o = Xe.UNSAFE_ALWAYS_ALLOWED, new L.Pd7({
              id: s.id,
              query: cG(s.query, o, i)
            }))), t);
          },
          enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? t => e.enqueuePostTurnEndedWork(t) : void 0,
          flushPostTurnEndedWork: e.flushPostTurnEndedWork ? t => e.flushPostTurnEndedWork(t) : void 0
        };
      }
      (0, pe.h)("RemoteConversationActionManager");
      Error;
      function vG(e) {
        return "object" == typeof e && null !== e && "intentional" in e && !0 === e.intentional;
      }
      class _G {
        async pop(e) {}
        async peek(e) {}
      }
      Error;
      const bG = {
        '"': '"',
        "\\": "\\",
        "/": "/",
        b: "\b",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "\t"
      };
      class SG {
        constructor() {
          this.inString = !1, this.inEscape = !1;
        }
        push(e) {
          let t = "";
          for (const r of e) if (this.inString) {
            if (void 0 === this.unicodeHex) this.inEscape ? (this.inEscape = !1, "u" === r ? this.unicodeHex = "" : t += bG[r] ?? r) : "\\" === r ? this.inEscape = !0 : '"' === r ? (this.inString = !1, t += "\n") : t += r;else if (this.unicodeHex += r, 4 === this.unicodeHex.length) {
              const e = Number.parseInt(this.unicodeHex, 16);
              Number.isNaN(e) || (t += String.fromCharCode(e)), this.unicodeHex = void 0;
            }
          } else '"' === r && (this.inString = !0);
          return t;
        }
      }
      function kG(e) {
        if (!e) return !1;
        const t = e.toLowerCase();
        return t.includes("cursor-big") || t.includes("dsv3") || t.includes("kimi2p5-uninitialized") || t.includes("kimi-k2p5-rl-") || t.includes("kimi-k2p5-agent-") || t.includes("titanium-0318") || t.includes("composer") || t.includes("genericbase");
      }
      const xG = ["<｜tool▁calls▁begin｜>", "<｜tool▁calls▁end｜>", "<｜tool▁call▁begin｜>", "<｜tool▁call▁end｜>", "<｜tool▁outputs▁begin｜>", "<｜tool▁outputs▁end｜>", "<｜tool▁output▁begin｜>", "<｜tool▁output▁end｜>", "<｜tool▁sep｜>", "<|redacted_tool_calls_begin|>", "<|redacted_tool_calls_end|>", "<|redacted_tool_call_begin|>", "<|redacted_tool_call_end|>", "<|redacted_tool_outputs_begin|>", "<|redacted_tool_outputs_end|>", "<|redacted_tool_output_begin|>", "<|redacted_tool_output_end|>", "<|redacted_tool_sep|>"];
      var EG = r(47462);
      const IG = "Workspace Disconnected",
        TG = "AgentExecStreamStartTimeoutError";
      function CG(e) {
        if (e instanceof Error && e.message.includes("signal is aborted without reason")) {
          const t = new rW();
          return MG(t, e), t;
        }
        if (function (e) {
          if (e instanceof Error && ("ExecBackendUnavailableError" === e.name || "ControlledExecDisposedError" === e.name || e.name === TG)) return !0;
          if (AG(e)) return !0;
          if (function (e) {
            if (!(e instanceof Qu.T)) return !1;
            for (const t of e.findDetails(Yu.vj)) if (t.error === Yu.yM.EXTENSION_HOST_TIMEOUT) return !0;
            return !1;
          }(e)) return !0;
          if (function (e) {
            return JG(e).some(e => e.toLowerCase().includes("agent stream start timeout"));
          }(e)) return !0;
          const t = JG(e).map(e => e.toLowerCase());
          return t.some(e => e.includes("mainthreadcursor disposed") || e.includes("agent execution timed out") || e.includes("extension host is not running or is unresponsive") || e.includes("controlledexecdisposederror"));
        }(e)) {
          const t = new Xz(Ez.EXEC_BACKEND_UNAVAILABLE, {
            clientVisibleErrorMessage: "The execution backend is unavailable. The extension host may have disconnected or stopped responding.",
            modelVisibleErrorMessage: "Execution backend unavailable. Do not retry tool calls — the execution environment is down. Inform the user and stop.",
            error: "Execution backend unavailable"
          });
          return MG(t, e), t;
        }
        if (function (e) {
          return JG(e).some(e => {
            const t = e.toLowerCase();
            return t.includes("reason=pod_migrating") || t.includes("pod_migrating:");
          });
        }(e)) return new sW("The execution environment is moving to another machine (reason=pod_migrating); it will be back in a few minutes.", {
          cause: e,
          code: "ENVIRONMENT_MIGRATING"
        });
        if (function (e) {
          return JG(e).some(e => e.toLowerCase().includes("object not found: pod"));
        }(e) || function (e) {
          return JG(e).some(e => e.toLowerCase().includes("exec-daemon is unreachable"));
        }(e) || function (e) {
          return JG(e).some(e => e.toLowerCase().includes("bridge transport is closed"));
        }(e) || function (e) {
          return JG(e).some(e => e.toLowerCase().includes("execution environment has become unreachable"));
        }(e)) {
          return new sW("The execution environment has become unreachable.", {
            cause: e
          });
        }
        const t = BG(e);
        if (void 0 === t) return e;
        let r, n;
        switch (t) {
          case Xu.C.DeadlineExceeded:
            r = "Tool failed; this may be temporary. Try again.", n = Ez.OTHER_ERROR;
            break;
          case Xu.C.ResourceExhausted:
            !function (e) {
              if (e instanceof Qu.T && e.findDetails(Yu.vj).some(e => e.error === Yu.yM.RESOURCE_EXHAUSTED)) return !0;
              const t = JG(e).map(e => e.toLowerCase());
              if (0 === t.length) return !1;
              return t.some(e => e.includes("resource exhausted") || e.includes("high load") || e.includes("rate limit") || e.includes("rate-limited") || e.includes("too many requests") || e.includes("overloaded") || e.includes("overload") || e.includes("econnreset"));
            }(e) ? (r = "Tool failed; this may be temporary. Try again.", n = Ez.OTHER_ERROR) : (r = "Service is currently rate limited. This may be temporary; try again.", n = Ez.PROVIDER_ERROR);
            break;
          case Xu.C.Unavailable:
            r = "Service temporarily unavailable. This may be temporary; try again.", n = Ez.OTHER_ERROR;
            break;
          case Xu.C.NotFound:
            r = function (e) {
              return JG(e).some(e => e.toLowerCase().includes(PG));
            }(e) ? "That agent is archived, so it cannot take a message." : "Requested resource was not found. Check model selection and access.", n = Ez.OTHER_ERROR;
            break;
          case Xu.C.Canceled:
          case Xu.C.Aborted:
            r = "Aborted", n = Ez.ABORTED;
            break;
          default:
            r = "Tool failed; this may be temporary. Try again.", n = Ez.OTHER_ERROR;
        }
        const s = new Xz(n, {
          clientVisibleErrorMessage: r,
          modelVisibleErrorMessage: r,
          error: r
        });
        return MG(s, e), s;
      }
      const PG = "background composer is archived";
      function AG(e) {
        return e instanceof Error && e.name === TG;
      }
      function RG(e) {
        return !!AG(e) || e instanceof Qu.T && e.code === Xu.C.DeadlineExceeded && e.findDetails(Yu.vj).some(e => e.error === Yu.yM.EXTENSION_HOST_TIMEOUT && e.details?.title === IG);
      }
      function MG(e, t) {
        e.cause = t;
      }
      function JG(e) {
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
            if (e instanceof Qu.T) {
              const r = e.rawMessage;
              "string" == typeof r && t.push(r);
              for (const r of e.findDetails(Yu.vj)) "string" == typeof r.details?.title && t.push(r.details.title), "string" == typeof r.details?.detail && t.push(r.details.detail);
            }
          }
        }
        return t.filter(e => e.length > 0);
      }
      const OG = new Map(Array.from(Object.values(Xu.C).filter(e => "number" == typeof e)).map(e => {
        const t = Xu.C[e];
        return ["string" == typeof t ? t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, e => `_${e.toLowerCase()}`) : String(e), e];
      }));
      function BG(e) {
        if (e instanceof Error) {
          const t = /^\[([a-z_]+)\](?:\s|$)/.exec(e.message);
          if (t) return OG.get(t[1]);
          const r = "string" == typeof e.stack ? /(?:^|\n)\s*ConnectError:\s*\[([a-z_]+)\](?:\s|$)/.exec(e.stack) : null;
          if (r) return OG.get(r[1]);
          const n = JG(e).map(e => e.toLowerCase());
          if (n.some(e => e.includes("user aborted request"))) return Xu.C.Aborted;
          if (n.some(e => "canceled" === e || e.includes("request canceled") || e.includes("request cancelled"))) return Xu.C.Canceled;
        }
      }
      var DG = r(21029),
        qG = r(91022),
        NG = r(1017),
        FG = r(55094),
        UG = r(70355),
        LG = r(86209);
      function $G(e) {
        return e.split("\n").find(e => e.trim().length > 0) ?? "";
      }
      function jG(e) {
        const t = e.replace(/\\/g, "/");
        return t.includes("/.cursor/skills-cursor/") ? "builtin" : t.includes("/.cursor/plugins/") || t.includes("/.claude/plugins/") ? "plugin" : t.includes("/.claude/skills/") ? "claude" : t.includes("/.cursor/skills/") || t.includes("/.agents/skills/") ? "workspace" : "unknown";
      }
      function GG(e, t) {
        return void 0 !== e && e.includes(t);
      }
      const zG = (0, pe.h)("remote-hooks");
      function WG(e, t, r, n, s) {
        try {
          return (0, NG.JJ)({
            hookEventName: n,
            additionalContext: s
          });
        } catch (s) {
          if (s instanceof NG.B1) return zG.warn(e, `${n} additional_context exceeded max size; dropping carrier`, {
            toolName: t,
            toolCallId: r,
            hookEventName: n,
            actualLength: s.actualLength,
            maxLength: s.maxLength
          }), [];
          throw s;
        }
      }
      const HG = (0, te.v5)("remote_hook.duration_ms", {
          description: "Duration of remote hook execution in milliseconds",
          labelNames: ["hook_type", "outcome"]
        }),
        KG = (0, te.Pu)("remote_hook.count", {
          description: "Count of remote hook executions",
          labelNames: ["hook_type", "outcome"]
        });
      function VG(e, t, r, n) {
        HG.histogram(e, t, {
          hook_type: r,
          outcome: n
        }), KG.increment(e, 1, {
          hook_type: r,
          outcome: n
        });
      }
      function YG(e) {
        if (!(e instanceof Error)) return !1;
        const t = e.message.toLowerCase();
        return t.includes("timed out") || t.includes("timeout");
      }
      function QG(e, t) {
        const r = e.modelId ?? t.modelId,
          n = e.modelParams ?? t.modelParams;
        return {
          ...(void 0 !== r && {
            modelId: r
          }),
          ...(void 0 !== n && n.length > 0 ? {
            modelParams: n.map(e => new LG.SR(e))
          } : {})
        };
      }
      class XG extends Error {
        constructor(e, t) {
          super(e), this.reason = t, this.toolCallAuditOutcome = "denied", this.name = "RemoteHookBlockedError";
        }
      }
      XG.telemetryName = "RemoteHookBlockedError";
      Error;
      function ZG(e) {
        return e instanceof Qz || e instanceof Error && "TimeoutError" === e.name;
      }
      function ez(e) {
        return JSON.parse(JSON.stringify(e));
      }
      function tz(e, t) {
        const {
          resourceAccessor: r,
          enableExecuteHookExec: n,
          configuredSteps: s
        } = e;
        if (n && GG(s, t)) return r.get(DG.bob);
      }
      function rz(e, t) {
        return {
          conversationId: t.conversationId ?? bd(e) ?? t.toolCallId,
          generationId: t.generationId ?? yd(e) ?? t.toolCallId
        };
      }
      async function nz(e) {
        const t = await sz(e);
        return function (e, t) {
          if ("deny" === t.permission) {
            const r = t.userMessage ? `${e} blocked by preToolUse hook: ${t.userMessage}` : `${e} blocked by preToolUse hook`;
            throw new XG(r, r);
          }
          if ("ask" === t.permission) {
            const e = "The 'ask' permission for preToolUse hooks is not yet implemented. Use 'allow' or 'deny' instead.";
            throw new XG(e, e);
          }
          return t;
        }(e.toolName, t);
      }
      async function sz(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            requestContext: s,
            options: o
          } = e,
          i = tz(o, "preToolUse");
        if (!i) return {};
        const {
          conversationId: a,
          generationId: c
        } = rz(t, s);
        zG.info(t, "preToolUse hook firing", {
          toolName: r,
          toolCallId: s.toolCallId
        });
        const l = performance.now();
        try {
          const e = new FG.Mq({
              request: new FG.Kw({
                request: {
                  case: "preToolUse",
                  value: new UG.CI({
                    toolName: r,
                    toolInput: Ux.Struct.fromJson(ez(n)),
                    toolUseId: s.toolCallId,
                    conversationId: a,
                    generationId: c,
                    model: s.model ?? o.model,
                    ...QG(s, o)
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
              zG.warn(t, "Failed to parse preToolUse updatedInput", {
                toolName: r,
                toolCallId: s.toolCallId
              });
            }
            const i = WG(t, r, s.toolCallId, qG._E.preToolUse, e.additionalContext);
            return (0, NG.Bv)(o.hookContextCollector, i), VG(t, d, "preToolUse", "success"), Ep(t).trackHookExecuted(t, {
              hookStep: "preToolUse",
              hookSource: "remote",
              hookType: "preToolUse",
              status: "deny" === e.permission || "ask" === e.permission ? "blocked" : "success",
              latencyMs: d,
              failClosed: !1,
              toolName: r
            }), zG.info(t, "preToolUse hook completed", {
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
          VG(t, d, "preToolUse", "success"), Ep(t).trackHookExecuted(t, {
            hookStep: "preToolUse",
            hookSource: "remote",
            hookType: "preToolUse",
            status: "success",
            latencyMs: d,
            failClosed: !1,
            toolName: r
          }), zG.info(t, "preToolUse hook completed with no response", {
            toolName: r,
            toolCallId: s.toolCallId,
            durationMs: d
          });
        } catch (e) {
          const n = Math.round(performance.now() - l),
            o = YG(e);
          VG(t, n, "preToolUse", "failure");
          if (i.hasFailClosedHooksForStep?.("preToolUse", r) ?? !1) {
            const i = `Tool blocked because this hook is configured to fail closed (block when it fails). preToolUse hook failed: ${e instanceof Error ? e.message : "preToolUse hook error"}`;
            return zG.warn(t, "preToolUse hook failed (fail-closed)", {
              toolName: r,
              toolCallId: s.toolCallId,
              error: e instanceof Error ? e.message : String(e),
              durationMs: n
            }), Ep(t).trackHookExecuted(t, {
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
          zG.warn(t, "preToolUse hook execution failed (fail-open)", {
            toolName: r,
            toolCallId: s.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          }), Ep(t).trackHookExecuted(t, {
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
      async function oz(e) {
        const {
            ctx: t,
            toolName: r,
            toolInput: n,
            toolOutput: s,
            durationMs: o,
            requestContext: i,
            options: a
          } = e,
          c = tz(a, "postToolUse");
        if (!c) return [];
        const {
          conversationId: l,
          generationId: u
        } = rz(t, i);
        zG.info(t, "postToolUse hook firing", {
          toolName: r,
          toolCallId: i.toolCallId
        });
        const d = performance.now(),
          p = new FG.Mq({
            request: new FG.Kw({
              request: {
                case: "postToolUse",
                value: new UG.rY({
                  toolName: r,
                  toolInput: Ux.Struct.fromJson(ez(n)),
                  toolOutput: s,
                  durationMs: BigInt(Math.round(o)),
                  toolUseId: i.toolCallId,
                  conversationId: l,
                  generationId: u,
                  model: i.model ?? a.model,
                  ...QG(i, a)
                })
              }
            })
          });
        try {
          const e = await c.execute(t, p),
            n = Math.round(performance.now() - d),
            s = "postToolUse" === e.response?.response.case ? WG(t, r, i.toolCallId, qG._E.postToolUse, e.response.response.value.additionalContext) : [];
          return (0, NG.Bv)(a.hookContextCollector, s), VG(t, n, "postToolUse", "success"), Ep(t).trackHookExecuted(t, {
            hookStep: "postToolUse",
            hookSource: "remote",
            hookType: "postToolUse",
            status: "success",
            latencyMs: n,
            failClosed: !1,
            toolName: r
          }), zG.info(t, "postToolUse hook completed", {
            toolName: r,
            toolCallId: i.toolCallId,
            durationMs: n
          }), s;
        } catch (e) {
          const n = Math.round(performance.now() - d),
            s = YG(e),
            o = c.hasFailClosedHooksForStep?.("postToolUse", r) ?? !1;
          VG(t, n, "postToolUse", "failure"), Ep(t).trackHookExecuted(t, {
            hookStep: "postToolUse",
            hookSource: "remote",
            hookType: "postToolUse",
            status: s ? "timeout" : o ? "blocked" : "failed",
            latencyMs: n,
            failClosed: o,
            timedOut: s,
            toolName: r
          }), zG.warn(t, "postToolUse hook execution failed", {
            toolName: r,
            toolCallId: i.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          });
        }
        return [];
      }
      async function iz(e) {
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
          u = tz(l, "postToolUseFailure");
        if (!u) return [];
        const {
          conversationId: d,
          generationId: p
        } = rz(t, c);
        zG.info(t, "postToolUseFailure hook firing", {
          toolName: r,
          toolCallId: c.toolCallId,
          failureType: o
        });
        const m = performance.now(),
          h = new FG.Mq({
            request: new FG.Kw({
              request: {
                case: "postToolUseFailure",
                value: new UG.hy({
                  toolName: r,
                  toolInput: Ux.Struct.fromJson(ez(n)),
                  errorMessage: s,
                  failureType: o,
                  durationMs: BigInt(Math.round(i)),
                  toolUseId: c.toolCallId,
                  isInterrupt: a,
                  conversationId: d,
                  generationId: p,
                  model: c.model ?? l.model,
                  ...QG(c, l)
                })
              }
            })
          });
        try {
          const e = await u.execute(t, h),
            n = Math.round(performance.now() - m),
            s = "postToolUseFailure" === e.response?.response.case ? WG(t, r, c.toolCallId, qG._E.postToolUseFailure, e.response.response.value.additionalContext) : [];
          return (0, NG.Bv)(l.hookContextCollector, s), VG(t, n, "postToolUseFailure", "success"), Ep(t).trackHookExecuted(t, {
            hookStep: "postToolUseFailure",
            hookSource: "remote",
            hookType: "postToolUseFailure",
            status: "success",
            latencyMs: n,
            failClosed: !1,
            toolName: r,
            failureType: o
          }), zG.info(t, "postToolUseFailure hook completed", {
            toolName: r,
            toolCallId: c.toolCallId,
            durationMs: n
          }), s;
        } catch (e) {
          const n = Math.round(performance.now() - m),
            s = YG(e),
            i = u.hasFailClosedHooksForStep?.("postToolUseFailure", r) ?? !1;
          VG(t, n, "postToolUseFailure", "failure"), Ep(t).trackHookExecuted(t, {
            hookStep: "postToolUseFailure",
            hookSource: "remote",
            hookType: "postToolUseFailure",
            status: s ? "timeout" : i ? "blocked" : "failed",
            latencyMs: n,
            failClosed: i,
            timedOut: s,
            toolName: r,
            failureType: o
          }), zG.warn(t, "postToolUseFailure hook execution failed", {
            toolName: r,
            toolCallId: c.toolCallId,
            error: e instanceof Error ? e.message : String(e),
            durationMs: n
          });
        }
        return [];
      }
      function az(e) {
        const {
          executeFn: t,
          config: r,
          requestContext: n,
          options: s
        } = e;
        return async (e, o) => {
          const i = performance.now(),
            a = r.createToolInput(o),
            c = await sz({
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
              await iz({
                ctx: e,
                toolName: r.toolName,
                toolInput: u,
                errorMessage: a.message,
                failureType: ZG(t) ? "timeout" : "error",
                durationMs: o,
                isInterrupt: !1,
                requestContext: n,
                options: s
              });
            } catch (t) {
              zG.warn(e, "postToolUseFailure hook execution failed", {
                toolName: r.toolName,
                toolCallId: n.toolCallId,
                error: t instanceof Error ? t.message : String(t)
              });
            }
            throw t;
          }
          const d = performance.now() - i,
            p = r.getFailureInfo?.(l);
          if (p) await iz({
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
            await oz({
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
      class cz extends Error {
        constructor(e) {
          super(`Fused model/tool step exceeded guard timeout after ${Math.round(e / 1e3)} seconds`), this.name = "FusedStepGuardTimeoutError", this.fuseGuardMs = e;
        }
      }
      function lz(e) {
        return e instanceof cz || e instanceof Error && "FusedStepGuardTimeoutError" === e.name && "number" == typeof e.fuseGuardMs;
      }
      class uz extends Error {
        constructor(e) {
          super(`Tool call exceeded its ${Math.round(e / 1e3)}s deadline`), this.name = "ToolCallDeadlineError", this.deadlineMs = e;
        }
      }
      function dz(e) {
        return e instanceof uz || e instanceof Error && "ToolCallDeadlineError" === e.name && "number" == typeof e.deadlineMs;
      }
      function pz(e) {
        return lz(e) ? e.fuseGuardMs : dz(e) ? e.deadlineMs : void 0;
      }
      const mz = 714e4;
      function hz({
        toolName: e,
        executionTimeoutMs: t
      }) {
        const r = "shell" === e.toLowerCase() ? " For long-running commands, re-run with block_until_ms set to a small value (or 0) so the command runs in the background, then poll its output instead of blocking on it." : "";
        return 0 === t ? `The ${e} tool call could not start because activity setup exceeded the per-call time limit. The execution environment may be slow or overloaded.${r}` : `The ${e} tool call timed out after ${Math.round(t / 1e3)} seconds and was terminated. The execution environment may be unresponsive, or the operation needs longer than the per-call time limit.${r}`;
      }