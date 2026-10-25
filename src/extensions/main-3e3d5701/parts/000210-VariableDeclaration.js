var fz = function (e, t, r) {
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
        gz = function (e) {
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
      const yz = "unknown_tool";
      function wz(e) {
        return void 0 === e.mcpToolSource ? e.name : "mcp";
      }
      function vz(e, t) {
        return void 0 === e.mcpToolSource ? t : "mcp";
      }
      function _z(e, t) {
        const r = e[t];
        if (!r) throw new Error(`Required tool ${t} not found in allTools`);
        return r.name;
      }
      function bz({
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
          harnessToolName: s.harnessToolName ?? wz(e)
        };
      }
      function Sz(e) {
        return 0 === e.additionalExecutableTools.length ? e.modelVisibleTools : [...e.modelVisibleTools, ...e.additionalExecutableTools];
      }
      function kz(e) {
        return new Set(e.additionalExecutableTools.map(e => e.name));
      }
      class xz {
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
          if (void 0 !== r) return bz({
            tool: r,
            args: t,
            ...(r.name === e ? {} : {
              executionAlias: e
            })
          });
          const n = this.dynamicTools.find(t => t.name === e);
          return void 0 !== n ? bz({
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
            s = t.filter(e => !r.has(e)),
            o = void 0 === this.dynamicToolRegistry ? xz.fromTools(s) : xz.fromTools({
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
            c = Az([...a, ...i]);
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
          return new xz(l, u, i, n, c);
        }
        merge(e) {
          const t = e.getDynamicToolRegistry();
          if (void 0 !== this.dynamicToolRegistry && void 0 !== t && this.dynamicToolRegistry !== t) throw new Error("Cannot merge toolsets with distinct dynamic registries");
          if (void 0 !== this.dynamicToolRegistry && this.dynamicToolRegistry === t) throw new Error("Cannot merge toolsets sharing a dynamic registry");
          return void 0 !== this.dynamicToolRegistry ? this.transformToolsInPlace(t => [...t, ...e.getAllTools()]) : void 0 !== t ? e.transformToolsInPlace(e => [...this.getAllTools(), ...e]) : xz.fromTools([...this.getAllTools(), ...e.getAllTools()]);
        }
      }
      var Ez;
      async function Iz(e, t, r, n, s) {
        const o = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const i = fz(o, (0, Ju.VI)(t.withName("executeToolResultOrError")), !1),
            a = (0, pe.o1)(i.ctx, {
              toolName: e.toolIdentifier,
              toolId: s.toolCallId
            });
          i.span.setAttribute("toolName", e.toolIdentifier), i.span.setAttribute("toolId", s.toolCallId), !0 === s.enableToolArgPreservation && r.markToolCallForArgPreservation(s.toolCallId);
          try {
            return {
              result: await e.execute(a, r, n, s)
            };
          } catch (t) {
            if (t instanceof Q) throw t;
            const n = Sd(a);
            if (t instanceof nW && n) throw t;
            const o = function (e) {
              if (!AG(e)) return;
              const t = e instanceof Error ? e : void 0;
              return new Qu.T(IG, Xu.C.DeadlineExceeded, void 0, [new Yu.vj({
                error: Yu.yM.EXTENSION_HOST_TIMEOUT,
                details: {
                  title: IG,
                  detail: "Cursor lost connection to the workspace while starting tool execution. Reload the window and try again.",
                  isRetryable: !1,
                  shouldShowImmediateError: !0
                }
              })], t);
            }(t);
            if (void 0 !== o) throw o;
            const i = r.getAbortSignal?.(a),
              c = function (e, t, r) {
                if (!Tz(e)) return e;
                const n = function (e, t) {
                  for (const t of e) {
                    const e = t.aborted ? pz(t.reason) : void 0;
                    if (void 0 !== e) return e;
                  }
                  return pz(t) ?? (t instanceof Error ? pz(t.cause) : void 0);
                }(t, e);
                if (void 0 === n) return e;
                const s = function ({
                  toolName: e,
                  executionTimeoutMs: t
                }) {
                  const r = hz({
                    toolName: e,
                    executionTimeoutMs: t
                  });
                  return new Qz({
                    clientVisibleErrorMessage: r,
                    modelVisibleErrorMessage: r,
                    error: r
                  });
                }({
                  toolName: r,
                  executionTimeoutMs: n
                });
                return s.cause = e, s;
              }(CG(t), void 0 !== i ? [i, a.signal] : [a.signal], e.name);
            if (c instanceof Q) throw c;
            if (c instanceof nW && n) throw c;
            const l = function (e) {
                if (e instanceof nW) return e.classification ?? Ez.OTHER_ERROR;
                if (e instanceof Xz) return e.classification;
                if (e instanceof Zz) return e.classification ?? Ez.INVALID_ARGS;
                if (Tz(e)) return Ez.ABORTED;
                if (e instanceof eW) return e.message.includes(EG.jC) ? Ez.HOOK_DENIED : e.classification ?? Ez.USER_REJECTED;
                if (e instanceof tW) return Ez.UNEXPECTED_ENVIRONMENT;
                if (e instanceof Qz || e instanceof Error && "TimeoutError" === e.name || function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ETIMEDOUT" === t) return !0;
                  if ("ECONNABORTED" === t && e.message.toLowerCase().includes("timeout")) return !0;
                  return !1;
                }(e)) return Ez.TIMEOUT;
                if (function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ENOSPC" === t || "ENOMEM" === t || "EMFILE" === t || "ENFILE" === t || "EAGAIN" === t || "EBADF" === t) return !0;
                  const r = e.message.toLowerCase();
                  return r.includes("no space left on device") || r.includes("out of memory") || r.includes("cannot allocate memory") || r.includes("too many open files") || r.includes("bad file descriptor");
                }(e)) return Ez.BAD_USER_DEVICE_STATE;
                if (function (e) {
                  if (!(e instanceof Error)) return !1;
                  const t = e.code;
                  if ("ENOENT" === t || "ENOTDIR" === t) return !0;
                  const r = e.message.toLowerCase();
                  return r.includes("no such file or directory") || r.includes("not a directory");
                }(e)) return Ez.UNEXPECTED_ENVIRONMENT;
                if (e instanceof XG) return Ez.HOOK_DENIED;
                if (e instanceof Error && e.message.includes(EG.jC)) return Ez.HOOK_DENIED;
                return Ez.OTHER_ERROR;
              }(c),
              u = e.serializeError(c);
            return function (e) {
              return e instanceof Xz && "hideFromClientToolCall" in e && !0 === e.hideFromClientToolCall;
            }(c) || (await r.emitToolCallError(a, s.toolCallId, u)), {
              result: u.tool.value?.result,
              error: c,
              errorClassification: l
            };
          }
        } catch (e) {
          o.error = e, o.hasError = !0;
        } finally {
          gz(o);
        }
      }
      function Tz(e) {
        return e instanceof rW || e instanceof Error && "AbortError" === e.name;
      }
      async function Cz(e, t, r, n) {
        const s = await t.render(e, r.result, n);
        return "error" in r ? {
          ...s,
          isError: !0
        } : s;
      }
      function Pz(e) {
        const t = {};
        for (const r of e) t[r.toolIdentifier] = {
          name: r.name,
          toolIdentifier: r.toolIdentifier,
          parameters: r.parameters
        };
        return t;
      }
      function Az(e) {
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
      function Rz(e, t) {
        const r = t ?? Az(e);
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
      }(Ez || (Ez = {}));
      const Mz = (0, we.cF)(Symbol("toolExecutionTimeoutSuspension"), void 0);
      async function Jz(e, t) {
        const r = e.get(Mz);
        if (void 0 === r) return await t();
        const n = r.suspend();
        try {
          return await t();
        } finally {
          n();
        }
      }
      var Oz = function (e, t, r) {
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
        Bz = function (e) {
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
      const Dz = (0, pe.h)("tools/common");
      function qz(e) {
        const t = (0, Vu.createHash)("sha256").update(e).digest();
        t[6] = 15 & t[6] | 64, t[8] = 63 & t[8] | 128;
        const r = t.toString("hex");
        return [r.substring(0, 8), r.substring(8, 12), r.substring(12, 16), r.substring(16, 20), r.substring(20, 32)].join("-");
      }
      const Nz = "You are in ask mode and cannot run non read-only tools. Ask the user to switch to agent mode if edits are required.",
        Fz = (0, te.v5)("agent.tools.args_parse_success", {
          description: "Tool argument parsing success rate (1 for success, 0 for failure)",
          labelNames: ["tool_name", "harness_tool_name"]
        });
      function Uz(e) {
        const t = e?.stateHandler;
        if (null == t || "object" != typeof t) return !1;
        const r = t.isDsv3;
        return "function" == typeof r && !0 === r.call(t);
      }
      function Lz(e) {
        return e.includes("<arg_key>") || e.includes("<arg_value>");
      }
      function $z(e) {
        if (!e.isDsv3Model) return e.args;
        let t = e.args;
        for (const r of xG) t.includes(r) && (Dz.warn(e.ctx, "nal.tool_args.dsv3_token_leaked", {
          tool_name: e.toolName,
          token: r
        }), t = t.replaceAll(r, ""));
        return t;
      }
      const jz = (0, we.cF)(Symbol("agentToolExecutionMeta"), void 0);
      function Gz(e, t = 1e5, r = !1) {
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
      function zz(e) {
        if (null === e || "object" != typeof e) return e;
        if (Array.isArray(e)) return e.map(zz);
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
        for (const [e, t] of Object.entries(a)) c[e] = zz(t);
        return c;
      }
      function Wz(e) {
        if (null === e || "object" != typeof e) return e;
        if (Array.isArray(e)) return e.map(Wz);
        const t = e,
          r = {},
          n = Array.isArray(t.items);
        for (const [e, s] of Object.entries(t)) "items" === e && Array.isArray(s) ? (r.prefixItems = s.map(Wz), !1 === t.additionalItems && (r.items = !1)) : "additionalItems" === e ? n && !1 !== s && (r.items = Wz(s)) : r[e] = Wz(s);
        return r;
      }
      const Hz = new WeakMap();
      function Kz(e) {
        const t = Hz.get(e);
        if (void 0 !== t) return t;
        const r = As(zz((0, ws.Ay)(e)));
        return Hz.set(e, r), r;
      }
      function Vz(e, t) {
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
          parameters: Kz(t.parameters),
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
              const a = Oz(i, (0, Ju.VI)(r.withName("execute")), !1);
              a.span.setAttribute("tool.name", e);
              const c = a.ctx;
              return await t.execute(c, n, s, o);
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              Bz(i);
            }
          },
          serializeError: e => t.serializeError(e)
        };
      }
      class Yz extends Error {
        constructor({
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: t,
          error: r,
          systemReminders: n
        }) {
          super(r), this.clientVisibleErrorMessage = e, this.modelVisibleErrorMessage = t, this.systemReminders = n ?? [];
        }
      }
      Yz.telemetryName = "ToolCallError";
      class Qz extends Yz {}
      Qz.telemetryName = "ToolTimeoutError";
      class Xz extends Yz {
        constructor(e, t) {
          super(t), this.classification = e;
        }
      }
      Xz.telemetryName = "CustomToolCallError";
      class Zz extends Yz {
        constructor(e, t, r) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          }), this.classification = t, this.issues = r;
        }
      }
      Zz.telemetryName = "ToolCallArgParseError";
      class eW extends Yz {
        constructor(e, t) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          }), this.classification = t;
        }
      }
      eW.telemetryName = "ToolCallRejectedError";
      class tW extends Yz {
        constructor(e) {
          super({
            clientVisibleErrorMessage: e,
            modelVisibleErrorMessage: e,
            error: e
          });
        }
      }
      tW.telemetryName = "ToolCallUnexpectedEnvironmentError";
      class rW extends Yz {
        constructor(e) {
          super({
            clientVisibleErrorMessage: "Aborted",
            modelVisibleErrorMessage: "Aborted",
            error: "Aborted"
          }), this.abortReason = e;
        }
      }
      rW.telemetryName = "ToolCallAbortedError";
      class nW extends Error {
        constructor(e, t) {
          super(e), this.isRetryable = !0, this.name = "RetryableToolOrchestrationError", this.classification = t?.classification, t?.cause && (this.cause = t.cause);
        }
      }
      class sW extends nW {
        constructor(e, t) {
          super(e, {
            ...t,
            classification: Ez.UNEXPECTED_ENVIRONMENT
          }), this.name = "RetryableToolEnvironmentOrchestrationError", this.code = t?.code ?? "ENVIRONMENT_UNREACHABLE";
        }
      }
      function oW(e, t, r) {
        let n;
        try {
          n = JSON.parse(e);
        } catch (t) {
          const n = t instanceof Error ? t.message : "Invalid arguments",
            s = "zai" === r?.modelVendor && Lz(e) ? ' Your arguments contain literal <arg_key>/<arg_value> tags; write nested objects as plain JSON, e.g. {"query": "x"}.' : "";
          throw new Zz(`Tool call arguments were not valid JSON (${n}). Re-issue the call with arguments as a single well-formed JSON object.${s}`);
        }
        const s = t.safeParse(n);
        if (!s.success) {
          const e = s.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
          throw new Zz(`Invalid arguments:\n${e.join("\n")}`, r?.classifyParseFailure?.(s.error.errors), s.error.errors);
        }
        return s.data;
      }
      const iW = (e, t, r, n) => async (s, o, i, a) => {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = !1 === n?.emitInitialPartialToolCall ? void 0 : o.emitPartialToolCall(s, a.toolCallId, r);
            let u,
              d = "";
            const p = r.tool?.case ?? "unknown",
              m = {
                tool_name: p,
                harness_tool_name: s.get(Zu) ?? "unknown"
              },
              h = new up();
            try {
              for await (const e of i) d += e;
              d = $z({
                ctx: s,
                args: d,
                toolName: p,
                isDsv3Model: Uz(a)
              });
              const t = "function" == typeof e ? e(a) : e;
              u = h.run(() => oW(d, t, {
                classifyParseFailure: n?.classifyParseFailure,
                modelVendor: a.modelVendor
              }));
            } catch (e) {
              if (Fz.histogram(s, 0, m), e instanceof Zz) throw e;
              const t = e instanceof Error ? e.message : "Invalid arguments";
              throw new Zz(t);
            } finally {
              h.flush(s);
            }
            const f = u;
            Fz.histogram(s, 1, m);
            const g = Oz(c, (0, Ju.VI)(s.withName("coreExecute")), !1).ctx;
            void 0 !== l && (await l);
            return await t(g, o, f, a);
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            Bz(c);
          }
        },
        aW = (e, t, r) => async (n, s, o, i) => {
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
            let d = "";
            for await (const e of o) {
              if (d += e, c) {
                const e = c(d);
                e && (Dz.info(n, "sending partial tool call for raw arg", {
                  streamingToolCall: e
                }), s.emitPartialToolCall(n, i.toolCallId, e));
              }
              if (u) {
                const e = u(d);
                e && s.rememberToolCallForArgPreservation(i.toolCallId, e);
              }
              if (l) {
                const t = l(e);
                t && s.emitToolCallDelta(n, i.toolCallId, t);
              }
            }
            d = $z({
              ctx: n,
              args: d,
              toolName: t.tool?.case ?? "unknown",
              isDsv3Model: Uz(i)
            });
            const p = Oz(a, (0, Ju.VI)(n.withName("coreExecute")), !1).ctx;
            return await e(p, s, d, i);
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            Bz(a);
          }
        };
      function cW({
        terminalsFolder: e,
        machineId: t
      }) {
        return "function" == typeof e ? e(t) : e;
      }
      const lW = "Registered machine identifier.";
      function uW(e, t) {
        if ("open" === t) return ys.Yj().describe(lW);
        const r = [...new Set(e)];
        return 0 !== r.length ? ys.k5(r).describe(lW) : void 0;
      }
      function dW(e, t, r) {
        if (void 0 === t) return e;
        if (!(e instanceof ys.bv)) throw new Error("Machine-aware tool parameters must use a Zod object");
        return e.extend({
          machineId: r ? t : t.optional()
        });
      }
      function pW(e, t, r = "enumerated") {
        return void 0 === t ? e : dW(e, uW(t, r), !1);
      }
      function mW(e, t) {
        if (void 0 === e) return;
        if (0 === [...new Set(e)].length) throw new tW("No registered machines were available when this turn started. A connected machine can be used on the next turn.");
        return t.machineId;
      }
      const hW = ["gpt5-codex", "codex-cloud"];
      function fW(e) {
        return hW.includes(e);
      }
      const gW = (0, we.cF)(Symbol.for("@anysphere/agent/loopRuntime"), "nal");
      function yW(e) {
        return e.get(gW);
      }
      var wW = function (e, t, r) {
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
        vW = function (e) {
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
      const _W = (0, we.cF)(Symbol("toolExecutionDisabled"), !1),
        bW = (0, pe.h)("interaction-handler"),
        SW = "User aborted request";
      function kW(e) {
        if ("mcpToolCall" !== e.tool.case) return;
        const t = e.tool.value.result?.result;
        return "success" === t?.case ? t.value : void 0;
      }
      const xW = ["reasoning", "reasoning-signature", "redacted-reasoning"],
        EW = (0, te.v5)("agent.tool_call.latency_ms", {
          description: "Latency of tool calls in milliseconds",
          labelNames: ["tool_name", "harness_tool_name"]
        }),
        IW = (0, te.Pu)("agent.tool_call.count", {
          description: "Total number of tool calls executed",
          labelNames: ["tool_name", "harness_tool_name"]
        }),
        TW = (0, te.v5)("agent.tool_call.output_tokens", {
          description: "Approximate number of tokens in tool call output (text.length / 4)",
          labelNames: ["tool_name"]
        }),
        CW = (0, te.v5)("agent.tool_call_result_tokens", {
          description: "Number of tokens in tool call result content",
          labelNames: ["tool_name", "success"]
        });
      function PW(e) {
        return e.tool.value?.args;
      }
      function AW(e, t) {
        const r = e.clone();
        return r.tool.value.args = t.clone(), r;
      }