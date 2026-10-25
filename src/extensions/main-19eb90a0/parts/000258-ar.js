async function ar(e, t, r, n, s) {
        const o = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const a = Yt(o, (0, d.VI)(t.withName("executeToolResultOrError")), !1),
            c = (0, u.o1)(a.ctx, {
              toolName: e.toolIdentifier,
              toolId: s.toolCallId
            });
          a.span.setAttribute("toolName", e.toolIdentifier), a.span.setAttribute("toolId", s.toolCallId), !0 === s.enableToolArgPreservation && r.markToolCallForArgPreservation(s.toolCallId);
          try {
            return {
              result: await e.execute(c, r, n, s)
            };
          } catch (t) {
            if (t instanceof i.l4) throw t;
            const n = (0, O.rP)(c);
            if (t instanceof Nr && n) throw t;
            const o = function (e) {
              if (!ut(e)) return;
              const t = e instanceof Error ? e : void 0;
              return new B.T(it, M.C.DeadlineExceeded, void 0, [new R.vj({
                error: R.yM.EXTENSION_HOST_TIMEOUT,
                details: {
                  title: it,
                  detail: "Cursor lost connection to the workspace while starting tool execution. Reload the window and try again.",
                  isRetryable: !1,
                  shouldShowImmediateError: !0
                }
              })], t);
            }(t);
            if (void 0 !== o) throw o;
            const a = r.getAbortSignal?.(c),
              l = function (e, t, r) {
                if (!cr(e)) return e;
                const n = function (e, t) {
                  for (const t of e) {
                    const e = t.aborted ? Wt(t.reason) : void 0;
                    if (void 0 !== e) return e;
                  }
                  return Wt(t) ?? (t instanceof Error ? Wt(t.cause) : void 0);
                }(t, e);
                if (void 0 === n) return e;
                const s = function ({
                  toolName: e,
                  executionTimeoutMs: t
                }) {
                  const r = Vt({
                    toolName: e,
                    executionTimeoutMs: t
                  });
                  return new Rr({
                    clientVisibleErrorMessage: r,
                    modelVisibleErrorMessage: r,
                    error: r
                  });
                }({
                  toolName: r,
                  executionTimeoutMs: n
                });
                return s.cause = e, s;
              }(ct(t), void 0 !== a ? [a, c.signal] : [c.signal], e.name);
            if (l instanceof i.l4) throw l;
            if (l instanceof Nr && n) throw l;
            const u = function (e) {
                if (e instanceof Nr) return e.classification ?? ir.OTHER_ERROR;
                if (e instanceof Br) return e.classification;
                if (e instanceof Mr) return e.classification ?? ir.INVALID_ARGS;
                if (cr(e)) return ir.ABORTED;
                if (e instanceof qr) return e.message.includes(ot.jC) ? ir.HOOK_DENIED : e.classification ?? ir.USER_REJECTED;
                if (e instanceof Or) return ir.UNEXPECTED_ENVIRONMENT;
                if (e instanceof Rr || e instanceof Error && "TimeoutError" === e.name || function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ETIMEDOUT" === t) return !0;
                  if ("ECONNABORTED" === t && e.message.toLowerCase().includes("timeout")) return !0;
                  return !1;
                }(e)) return ir.TIMEOUT;
                if (function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ENOSPC" === t || "ENOMEM" === t || "EMFILE" === t || "ENFILE" === t || "EAGAIN" === t || "EBADF" === t) return !0;
                  const r = e.message.toLowerCase();
                  return r.includes("no space left on device") || r.includes("out of memory") || r.includes("cannot allocate memory") || r.includes("too many open files") || r.includes("bad file descriptor");
                }(e)) return ir.BAD_USER_DEVICE_STATE;
                if (function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ENOENT" === t || "ENOTDIR" === t) return !0;
                  const r = e.message.toLowerCase();
                  return r.includes("no such file or directory") || r.includes("not a directory");
                }(e)) return ir.UNEXPECTED_ENVIRONMENT;
                if (e instanceof Bt) return ir.HOOK_DENIED;
                if (e instanceof Error && e.message.includes(ot.jC)) return ir.HOOK_DENIED;
                return ir.OTHER_ERROR;
              }(l),
              d = e.serializeError(l);
            return function (e) {
              return e instanceof Br && "hideFromClientToolCall" in e && !0 === e.hideFromClientToolCall;
            }(l) || (await r.emitToolCallError(c, s.toolCallId, d)), {
              result: d.tool.value?.result,
              error: l,
              errorClassification: u
            };
          }
        } catch (e) {
          o.error = e, o.hasError = !0;
        } finally {
          Zt(o);
        }
      }
      function cr(e) {
        return e instanceof Dr || e instanceof Error && "AbortError" === e.name;
      }
      async function lr(e, t, r, n) {
        const s = await t.render(e, r.result, n);
        return "error" in r ? {
          ...s,
          isError: !0
        } : s;
      }
      function ur(e) {
        const t = {};
        for (const r of e) t[r.toolIdentifier] = {
          name: r.name,
          toolIdentifier: r.toolIdentifier,
          parameters: r.parameters
        };
        return t;
      }
      function dr(e) {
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
      function pr(e, t) {
        const r = t ?? dr(e);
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
      }(ir || (ir = {}));
      const mr = (0, k.cF)(Symbol("toolExecutionTimeoutSuspension"), void 0);
      async function hr(e, t) {
        const r = e.get(mr);
        if (void 0 === r) return await t();
        const n = r.suspend();
        try {
          return await t();
        } finally {
          n();
        }
      }
      var fr = function (e, t, r) {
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
        gr = function (e) {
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
      const yr = (0, u.h)("tools/common");
      function wr(e) {
        const t = (0, J.createHash)("sha256").update(e).digest();
        t[6] = 15 & t[6] | 64, t[8] = 63 & t[8] | 128;
        const r = t.toString("hex");
        return [r.substring(0, 8), r.substring(8, 12), r.substring(12, 16), r.substring(16, 20), r.substring(20, 32)].join("-");
      }
      const vr = "You are in ask mode and cannot run non read-only tools. Ask the user to switch to agent mode if edits are required.",
        _r = (0, p.v5)("agent.tools.args_parse_success", {
          description: "Tool argument parsing success rate (1 for success, 0 for failure)",
          labelNames: ["tool_name", "harness_tool_name"]
        });
      function br(e) {
        const t = e?.stateHandler;
        if (null == t || "object" != typeof t) return !1;
        const r = t.isDsv3;
        return "function" == typeof r && !0 === r.call(t);
      }
      function Sr(e) {
        return e.includes("<arg_key>") || e.includes("<arg_value>");
      }
      function kr(e) {
        if (!e.isDsv3Model) return e.args;
        let t = e.args;
        for (const r of tt) t.includes(r) && (yr.warn(e.ctx, "nal.tool_args.dsv3_token_leaked", {
          tool_name: e.toolName,
          token: r
        }), t = t.replaceAll(r, ""));
        return t;
      }
      const Ir = (0, k.cF)(Symbol("agentToolExecutionMeta"), void 0);
      function xr(e, t = 1e5, r = !1) {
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
      function Er(e) {
        if (null === e || "object" != typeof e) return e;
        if (Array.isArray(e)) return e.map(Er);
        const t = e,
          {
            $schema: r,
            default: n,
            definitions: s,
            markdownDescription: o,
            additionalProperties: i,
            ...a
          } = t,
          c = {};
        for (const [e, t] of Object.entries(a)) c[e] = Er(t);
        return c;
      }
      function Cr(e) {
        if (null === e || "object" != typeof e) return e;
        if (Array.isArray(e)) return e.map(Cr);
        const t = e,
          r = {},
          n = Array.isArray(t.items);
        for (const [e, s] of Object.entries(t)) "items" === e && Array.isArray(s) ? (r.prefixItems = s.map(Cr), !1 === t.additionalItems && (r.items = !1)) : "additionalItems" === e ? n && !1 !== s && (r.items = Cr(s)) : r[e] = Cr(s);
        return r;
      }
      const Tr = new WeakMap();
      function Pr(e) {
        const t = Tr.get(e);
        if (void 0 !== t) return t;
        const r = (0, st.Ay)(e),
          n = (0, rt.Og)(Er(r));
        return Tr.set(e, n), n;
      }
      function Ar(e, t) {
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
          parameters: Pr(t.parameters),
          customToolFormat: t.customToolFormat,
          previewStreamingArgs: t.previewStreamingArgs,
          prepareSubagent: t.prepareSubagent,
          render: (e, r, n) => t.render(e, r, n),
          execute: async (r, n, s, o) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = fr(i, (0, d.VI)(r.withName("execute")), !1);
              a.span.setAttribute("tool.name", e);
              const c = a.ctx;
              return await t.execute(c, n, s, o);
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              gr(i);
            }
          },
          serializeError: e => t.serializeError(e)
        };
      }
      class Jr extends Error {
        constructor({
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: t,
          error: r,
          systemReminders: n
        }) {
          super(r), this.clientVisibleErrorMessage = e, this.modelVisibleErrorMessage = t, this.systemReminders = n ?? [];
        }
      }
      Jr.telemetryName = "ToolCallError";
      class Rr extends Jr {}
      Rr.telemetryName = "ToolTimeoutError";
      class Br extends Jr {
        constructor(e, t) {
          super(t), this.classification = e;
        }
      }
      Br.telemetryName = "CustomToolCallError";
      class Mr extends Jr {
        constructor(e, t, r) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          }), this.classification = t, this.issues = r;
        }
      }
      Mr.telemetryName = "ToolCallArgParseError";
      class qr extends Jr {
        constructor(e, t) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          }), this.classification = t;
        }
      }
      qr.telemetryName = "ToolCallRejectedError";
      class Or extends Jr {
        constructor(e) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          });
        }
      }
      Or.telemetryName = "ToolCallUnexpectedEnvironmentError";
      class Dr extends Jr {
        constructor(e) {
          super({
            clientVisibleErrorMessage: "Aborted",
            modelVisibleErrorMessage: "Aborted",
            error: "Aborted"
          }), this.abortReason = e;
        }
      }
      Dr.telemetryName = "ToolCallAbortedError";
      class Nr extends Error {
        constructor(e, t) {
          super(e), this.isRetryable = !0, this.name = "RetryableToolOrchestrationError", this.classification = t?.classification, t?.cause && (this.cause = t.cause);
        }
      }
      class Ur extends Nr {
        constructor(e, t) {
          super(e, {
            ...t,
            classification: ir.UNEXPECTED_ENVIRONMENT
          }), this.name = "RetryableToolEnvironmentOrchestrationError", this.code = t?.code ?? "ENVIRONMENT_UNREACHABLE";
        }
      }
      function Fr(e, t, r) {
        let n;
        try {
          n = JSON.parse(e);
        } catch (t) {
          const n = t instanceof Error ? t.message : "Invalid arguments",
            s = "zai" === r?.modelVendor && Sr(e) ? ' Your arguments contain literal <arg_key>/<arg_value> tags; write nested objects as plain JSON, e.g. {"query": "x"}.' : "";
          throw new Mr(`Tool call arguments were not valid JSON (${n}). Re-issue the call with arguments as a single well-formed JSON object.${s}`);
        }
        const s = t.safeParse(n);
        if (!s.success) {
          const e = s.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
          throw new Mr(`Invalid arguments:\n${e.join("\n")}`, r?.classifyParseFailure?.(s.error.errors), s.error.errors);
        }
        return s.data;
      }
      const $r = (e, t, r, n) => async (s, o, i, a) => {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = !1 === n?.emitInitialPartialToolCall ? void 0 : o.emitPartialToolCall(s, a.toolCallId, r);
            let u,
              p = "";
            const m = r.tool?.case ?? "unknown",
              h = {
                tool_name: m,
                harness_tool_name: s.get(q) ?? "unknown"
              },
              f = new L();
            try {
              for await (const e of i) p += e;
              p = kr({
                ctx: s,
                args: p,
                toolName: m,
                isDsv3Model: br(a)
              });
              const t = "function" == typeof e ? e(a) : e;
              u = f.run(() => Fr(p, t, {
                classifyParseFailure: n?.classifyParseFailure,
                modelVendor: a.modelVendor
              }));
            } catch (e) {
              if (_r.histogram(s, 0, h), e instanceof Mr) throw e;
              const t = e instanceof Error ? e.message : "Invalid arguments";
              throw new Mr(t);
            } finally {
              f.flush(s);
            }
            const g = u;
            _r.histogram(s, 1, h);
            const y = fr(c, (0, d.VI)(s.withName("coreExecute")), !1).ctx;
            void 0 !== l && (await l);
            return await t(y, o, g, a);
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            gr(c);
          }
        },
        Lr = (e, t, r) => async (n, s, o, i) => {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = r?.onStreamingChunk(),
              l = r?.onStreamingDelta?.(),
              u = r?.onArgPreservationChunk?.();
            s.emitPartialToolCall(n, i.toolCallId, t);
            let p = "";
            for await (const e of o) {
              if (p += e, c) {
                const e = c(p);
                e && (yr.info(n, "sending partial tool call for raw arg", {
                  streamingToolCall: e
                }), s.emitPartialToolCall(n, i.toolCallId, e));
              }
              if (u) {
                const e = u(p);
                e && s.rememberToolCallForArgPreservation(i.toolCallId, e);
              }
              if (l) {
                const t = l(e);
                t && s.emitToolCallDelta(n, i.toolCallId, t);
              }
            }
            p = kr({
              ctx: n,
              args: p,
              toolName: t.tool?.case ?? "unknown",
              isDsv3Model: br(i)
            });
            const m = fr(a, (0, d.VI)(n.withName("coreExecute")), !1).ctx;
            return await e(m, s, p, i);
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            gr(a);
          }
        };
      function jr({
        terminalsFolder: e,
        machineId: t
      }) {
        return "function" == typeof e ? e(t) : e;
      }
      const Gr = "Registered machine identifier.";
      function zr(e, t) {
        if ("open" === t) return nt.Yj().describe(Gr);
        const r = [...new Set(e)];
        return 0 !== r.length ? nt.k5(r).describe(Gr) : void 0;
      }
      function Hr(e, t, r) {
        if (void 0 === t) return e;
        if (!(e instanceof nt.bv)) throw new Error("Machine-aware tool parameters must use a Zod object");
        return e.extend({
          machineId: r ? t : t.optional()
        });
      }
      function Wr(e, t, r = "enumerated") {
        return void 0 === t ? e : Hr(e, zr(t, r), !1);
      }
      function Kr(e, t) {
        if (void 0 === e) return;
        if (0 === [...new Set(e)].length) throw new Or("No registered machines were available when this turn started. A connected machine can be used on the next turn.");
        return t.machineId;
      }
      const Vr = ["gpt5-codex", "codex-cloud"];
      function Yr(e) {
        return Vr.includes(e);
      }
      const Zr = (0, k.cF)(Symbol.for("@anysphere/agent/loopRuntime"), "nal");
      function Qr(e) {
        return e.get(Zr);
      }
      var Xr = function (e, t, r) {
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
        en = function (e) {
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
      const tn = (0, k.cF)(Symbol("toolExecutionDisabled"), !1),
        rn = (0, u.h)("interaction-handler"),
        nn = "User aborted request";
      function sn(e) {
        if ("mcpToolCall" !== e.tool.case) return;
        const t = e.tool.value.result?.result;
        return "success" === t?.case ? t.value : void 0;
      }
      const on = ["reasoning", "reasoning-signature", "redacted-reasoning"],
        an = (0, p.v5)("agent.tool_call.latency_ms", {
          description: "Latency of tool calls in milliseconds",
          labelNames: ["tool_name", "harness_tool_name"]
        }),
        cn = (0, p.Pu)("agent.tool_call.count", {
          description: "Total number of tool calls executed",
          labelNames: ["tool_name", "harness_tool_name"]
        }),
        ln = (0, p.v5)("agent.tool_call.output_tokens", {
          description: "Approximate number of tokens in tool call output (text.length / 4)",
          labelNames: ["tool_name"]
        }),
        un = (0, p.v5)("agent.tool_call_result_tokens", {
          description: "Number of tokens in tool call result content",
          labelNames: ["tool_name", "success"]
        });
      function dn(e) {
        return e.tool.value?.args;
      }
      function pn(e, t) {
        const r = e.clone();
        return r.tool.value.args = t.clone(), r;
      }