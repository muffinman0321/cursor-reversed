function D(e, t, r, n, s, o) {
        const i = n(e),
          a = s.getToolCallId?.(t) ?? (0, C.randomUUID)(),
          c = s.getExtraHookFields?.(t) ?? {},
          l = {
            baseHookRequest: i,
            toolUseId: a,
            toolInput: s.createToolInput(t),
            extraHookFields: c,
            hookContextCollector: o?.hookContextCollector ?? s.getHookContextCollector?.(t) ?? []
          },
          u = function (e, t, r, n) {
            let {
              toolInput: s,
              extraHookFields: o,
              hookContextCollector: i
            } = n;
            const {
              baseHookRequest: a,
              toolUseId: c
            } = n;
            return {
              fireFailureAsync: async (n, l, u, d = !1) => {
                try {
                  const p = await (0, A.vv)(e.signal, () => t.executeHookForStep(w._E.postToolUseFailure, {
                    ...a,
                    tool_name: r,
                    tool_input: s,
                    error_message: l,
                    failure_type: u,
                    duration: n,
                    tool_use_id: c,
                    is_interrupt: d,
                    ...o
                  }));
                  (0, M.Bv)(i, O(e, r, w._E.postToolUseFailure, p?.additional_context));
                } catch (t) {
                  J.warn(e, "postToolUseFailure hook error", {
                    toolName: r,
                    error: t instanceof Error ? t.message : String(t)
                  });
                }
              },
              fireSuccessAsync: async (n, l) => {
                try {
                  const u = await (0, A.vv)(e.signal, () => t.executeHookForStep(w._E.postToolUse, {
                    ...a,
                    tool_name: r,
                    tool_input: s,
                    tool_output: l,
                    duration: n,
                    tool_use_id: c,
                    ...o
                  }));
                  (0, M.Bv)(i, O(e, r, w._E.postToolUse, u?.additional_context));
                } catch (t) {
                  J.warn(e, "postToolUse hook error", {
                    toolName: r,
                    error: t instanceof Error ? t.message : String(t)
                  });
                }
              },
              getToolInput: () => s,
              setToolInput: e => {
                s = e;
              },
              setExtraHookFields: e => {
                o = e, n.extraHookFields = e;
              }
            };
          }(e, r, s.toolName, l);
        return {
          hookContext: l,
          helpers: u
        };
      }
      async function q(e, t, r, n, s, o, i, a) {
        const {
          baseHookRequest: c,
          toolUseId: l,
          extraHookFields: u
        } = n;
        try {
          const a = await (0, A.vv)(e.signal, () => r.executeHookForStep(w._E.preToolUse, {
            ...c,
            tool_name: o.toolName,
            tool_input: s.getToolInput(),
            tool_use_id: l,
            ...u
          }));
          if ("deny" === a?.permission) {
            const r = a.user_message || `${o.toolName} blocked by preToolUse hook`,
              c = x(r);
            try {
              (0, M.Bv)(n.hookContextCollector, (0, M.JJ)({
                hookEventName: w._E.preToolUse,
                additionalContext: a.additional_context
              }));
            } catch (t) {
              if (!(t instanceof M.B1)) throw t;
              J.warn(e, "preToolUse deny additional_context exceeded max size; dropping carrier", {
                toolName: o.toolName,
                actualLength: t.actualLength,
                maxLength: t.maxLength
              });
            }
            return await s.fireFailureAsync(0, r, "permission_denied"), {
              type: "rejected",
              result: i(t, c),
              reason: c
            };
          }
          a?.updated_input && o.applyUpdatedInput && (o.applyUpdatedInput(t, a.updated_input), s.setToolInput(o.createToolInput(t)), o.getExtraHookFields && s.setExtraHookFields(o.getExtraHookFields(t))), (0, M.Bv)(n.hookContextCollector, (0, M.JJ)({
            hookEventName: w._E.preToolUse,
            additionalContext: a?.additional_context
          }));
        } catch (n) {
          const a = r.hasFailClosedHooksForStep?.(w._E.preToolUse, o.toolName) ?? !1,
            c = n instanceof M.B1;
          if (a) {
            const e = E(`${c ? "preToolUse additional_context exceeded max size" : "preToolUse hook failed"}: ${n instanceof Error ? n.message : "preToolUse hook error"}`);
            return await s.fireFailureAsync(0, e, "error"), {
              type: "rejected",
              result: i(t, e),
              reason: e
            };
          }
          J.warn(e, c ? "preToolUse additional_context exceeded max size; dropping carrier" : "preToolUse hook error", {
            toolName: o.toolName,
            error: n instanceof Error ? n.message : String(n),
            ...(c ? {
              actualLength: n.actualLength,
              maxLength: n.maxLength
            } : {})
          });
        }
        if (a) try {
          const o = await a({
            ctx: e,
            args: t,
            baseHookRequest: c,
            hookExecutor: r,
            toolInput: s.getToolInput(),
            toolUseId: l,
            extraHookFields: n.extraHookFields
          });
          if (void 0 !== o) {
            const e = "Pre-execution hook returned rejection";
            return await s.fireFailureAsync(0, e, "permission_denied"), {
              type: "rejected",
              result: o,
              reason: e
            };
          }
        } catch (e) {
          if (T(e)) return await s.fireFailureAsync(0, e.reason, e.failureType), {
            type: "rejected",
            result: i(t, e.reason),
            reason: e.reason
          };
          throw e;
        }
        return {
          type: "continue"
        };
      }
      function N(e) {
        return e.toolCallId;
      }
      function F(e, t, r, n) {
        return {
          async execute(s, o, i) {
            const {
              hookContext: a,
              helpers: c
            } = D(s, o, t, r, n, i);
            let l;
            try {
              l = await q(s, o, t, a, c, n, n.createRejectedResult, n.runPreExecutionHooks);
            } catch (e) {
              throw n.runCleanup?.(a.toolUseId), e;
            }
            if ("rejected" === l.type) return n.runCleanup?.(a.toolUseId), l.result;
            const u = P.performance.now();
            try {
              const r = await e.execute(s, o, i),
                l = B(P.performance.now() - u);
              if (n.runPostExecutionHooks) try {
                const e = await n.runPostExecutionHooks({
                  ctx: s,
                  args: o,
                  result: r,
                  baseHookRequest: a.baseHookRequest,
                  hookExecutor: t,
                  toolInput: c.getToolInput(),
                  toolUseId: a.toolUseId,
                  executionDurationMs: l,
                  extraHookFields: a.extraHookFields
                });
                if (void 0 !== e) return await c.fireSuccessAsync(l, JSON.stringify(n.createSuccessOutput(o, e))), n.runCleanup?.(a.toolUseId), e;
              } catch (e) {
                if (T(e)) return await c.fireFailureAsync(l, e.reason, e.failureType), n.runCleanup?.(a.toolUseId), n.createRejectedResult(o, e.reason);
                J.warn(s, "postExecutionHooks error", {
                  toolName: n.toolName,
                  error: e instanceof Error ? e.message : String(e)
                });
              }
              return n.isSuccess(r) ? await c.fireSuccessAsync(l, JSON.stringify(n.createSuccessOutput(o, r))) : await c.fireFailureAsync(l, n.getErrorMessage(r), n.getFailureType?.(r) ?? "error", n.isInterrupt?.(r) ?? !1), n.runCleanup?.(a.toolUseId), r;
            } catch (e) {
              const t = B(P.performance.now() - u);
              throw await c.fireFailureAsync(t, e instanceof Error ? e.message : String(e), "error"), n.runCleanup?.(a.toolUseId), e;
            }
          }
        };
      }
      function* U(e, t) {
        const r = t.hookContextCollector;
        e.createHookContextEvent && void 0 !== r && 0 !== r.length && (yield e.createHookContextEvent(r));
      }
      var L = r(89396);
      class $ {
        constructor(e, t, r, n) {
          this.innerExecutor = e, this.hooksAdditionalContextPromise = t, this.teamHooksReadyPromise = r, this.hooksConfigLease = n;
        }
        async execute(e, t, r) {
          this.teamHooksReadyPromise && (await this.teamHooksReadyPromise);
          const n = await this.innerExecutor.execute(e, t, r),
            s = await this.hooksAdditionalContextPromise,
            o = this.hooksConfigLease ? new L.Jy({
              configuredSteps: Array.from(this.hooksConfigLease.getConfiguredSteps())
            }) : void 0;
          if ("success" === n.result.case && (s || o)) {
            const e = n.result.value.requestContext,
              t = new L.bb({
                ...e,
                ...(s && {
                  hooksAdditionalContext: s
                }),
                ...(o && {
                  hooksConfig: o
                })
              });
            return new L._G({
              result: {
                case: "success",
                value: new L.yW({
                  requestContext: t,
                  servedFromDiskCache: n.result.value.servedFromDiskCache
                })
              }
            });
          }
          return n;
        }
      }
      var j = r(44498),
        G = r(13574);
      function z(e) {
        return !!e && e.type !== G.vc.INSECURE_NONE && e.type !== G.vc.UNSPECIFIED;
      }
      const W = "Read",
        H = "Write",
        K = "Delete",
        V = "List",
        Y = "Grep",
        Q = "Shell",
        X = "WriteShellStdin",
        Z = "Fetch",
        ee = "ReadLints",
        te = "ListMcpResources",
        re = "FetchMcpResource",
        ne = "ComputerUse",
        se = "RecordScreen";
      async function oe({
        hookExecutor: e,
        baseHookRequest: t,
        toolUseId: r,
        command: s,
        cwd: o,
        sandbox: i
      }) {
        const a = await e.executeHookForStep(w._E.beforeShellExecution, {
          ...t,
          command: s,
          cwd: o,
          sandbox: i,
          tool_use_id: r
        });
        if ("deny" === a?.permission) {
          const e = I("Command execution", a.user_message);
          throw new v(e);
        }
        if ("ask" === a?.permission) return (0, n.$bB)(a.user_message);
      }
      const ie = {
        toolName: Q,
        getToolCallId: N,
        createToolInput: e => {
          const t = e.workingDirectory || "";
          return {
            command: e.command,
            cwd: t
          };
        },
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.command && (e.command = t.command), "string" == typeof t.cwd && (e.workingDirectory = t.cwd);
        },
        createRejectedResult: (e, t) => new j.Lt({
          result: {
            case: "rejected",
            value: new s.pZ({
              command: e.command,
              workingDirectory: e.workingDirectory,
              reason: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "error":
              return e.result.value.error || "BackgroundShell error";
            case "rejected":
              return e.result.value.reason || "BackgroundShell rejected";
            case "permissionDenied":
              return "Permission denied";
            case "sandboxUnsupported":
              return `Sandbox policy unsupported on this host: ${e.result.value.reason}`;
            default:
              return "Unknown error";
          }
        },
        createSuccessOutput: (e, t) => "success" === t.result.case ? {
          shell_id: t.result.value.shellId,
          pid: t.result.value.pid
        } : {
          success: !0
        },
        getExtraHookFields: e => ({
          cwd: e.workingDirectory || ""
        }),
        runPreExecutionHooks: async e => {
          const {
              args: t,
              baseHookRequest: r,
              hookExecutor: s,
              toolUseId: o
            } = e,
            i = t.workingDirectory || "",
            a = z(t.sandboxPolicy);
          (0, n.oAs)(t, await oe({
            hookExecutor: s,
            baseHookRequest: r,
            toolUseId: o,
            command: t.command,
            cwd: i,
            sandbox: a
          }));
        }
      };
      class ae {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, ie);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      const ce = {
        toolName: X,
        createToolInput: e => ({
          shell_id: e.shellId,
          chars_length: e.chars.length
        }),
        createRejectedResult: (e, t) => new j.nt({
          result: {
            case: "error",
            value: new j.Gv({
              error: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => "error" === e.result.case ? e.result.value.error || "WriteShellStdin error" : "Unknown error",
        createSuccessOutput: e => ({
          shell_id: e.shellId,
          success: !0
        })
      };
      class le {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, ce);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var ue = r(43643);
      const de = {
        toolName: ne,
        getToolCallId: N,
        createToolInput: e => ({
          actions_count: e.actions.length
        }),
        createRejectedResult: (e, t) => new ue.ks({
          result: {
            case: "error",
            value: new ue.Jb({
              error: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => "error" === e.result.case ? e.result.value.error || "ComputerUse error" : "Unknown error",
        createSuccessOutput: (e, t) => "success" === t.result.case ? {
          action_count: t.result.value.actionCount,
          duration_ms: t.result.value.durationMs
        } : {
          success: !0
        }
      };
      class pe {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, de);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var me = r(19260);
      const he = {
        toolName: K,
        getToolCallId: N,
        createToolInput: e => ({
          file_path: e.path
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.file_path && (e.path = t.file_path);
        },
        createRejectedResult: (e, t) => new me.Pi({
          result: {
            case: "rejected",
            value: new me.iq({
              path: e.path,
              reason: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "fileNotFound":
              return `File not found: ${e.result.value.path}`;
            case "notFile":
              return `Not a file: ${e.result.value.path}`;
            case "permissionDenied":
              return `Permission denied: ${e.result.value.path}`;
            case "fileBusy":
              return `File busy: ${e.result.value.path}`;
            case "rejected":
              return e.result.value.reason || "Delete rejected";
            case "error":
              return e.result.value.error || "Delete error";
            default:
              return "Unknown error";
          }
        },
        createSuccessOutput: e => ({
          file_path: e.path,
          deleted: !0
        })
      };
      class fe {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, he);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var ge = r(26885);
      const ye = {
        toolName: ee,
        getToolCallId: N,
        createToolInput: e => ({
          file_path: e.path
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.file_path && (e.path = t.file_path);
        },
        createRejectedResult: (e, t) => new ge.Ek({
          result: {
            case: "rejected",
            value: new ge.J6({
              path: e.path,
              reason: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "error":
              return e.result.value.error || "Diagnostics error";
            case "rejected":
              return e.result.value.reason || "Diagnostics rejected";
            case "fileNotFound":
              return `File not found: ${e.result.value.path}`;
            case "permissionDenied":
              return `Permission denied: ${e.result.value.path}`;
            default:
              return "Unknown error";
          }
        },
        createSuccessOutput: (e, t) => "success" === t.result.case ? {
          file_path: e.path,
          diagnostics_count: t.result.value.totalDiagnostics
        } : {
          file_path: e.path,
          success: !0
        }
      };
      class we {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, ye);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var ve = r(31489);
      const _e = {
        toolName: Z,
        getToolCallId: N,
        createToolInput: e => ({
          url: e.url
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.url && (e.url = t.url);
        },
        createRejectedResult: (e, t) => new ve.uN({
          result: {
            case: "error",
            value: new ve.fk({
              url: e.url,
              error: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => "error" === e.result.case ? e.result.value.error || "Fetch error" : "Unknown error",
        createSuccessOutput: (e, t) => "success" === t.result.case ? {
          url: e.url,
          status_code: t.result.value.statusCode,
          content_length: t.result.value.content.length
        } : {
          url: e.url,
          success: !0
        }
      };
      class be {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, _e);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var Se = r(59903);
      const ke = {
        toolName: Y,
        getToolCallId: N,
        createToolInput: e => ({
          pattern: e.pattern,
          file_path: e.path,
          glob: e.glob,
          output_mode: e.outputMode
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.pattern && (e.pattern = t.pattern), "string" == typeof t.file_path && (e.path = t.file_path);
        },
        createRejectedResult: (e, t) => new Se.Ud({
          result: {
            case: "error",
            value: new Se.ts({
              error: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => "error" === e.result.case ? e.result.value.error || "Grep error" : "Unknown error",
        createSuccessOutput: e => ({
          pattern: e.pattern,
          success: !0
        })
      };
      class xe {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, ke);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var Ee = r(72730);
      const Ie = {
        toolName: V,
        getToolCallId: N,
        createToolInput: e => ({
          file_path: e.path,
          ignore: e.ignore
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.file_path && (e.path = t.file_path);
        },
        createRejectedResult: (e, t) => new Ee.fv({
          result: {
            case: "rejected",
            value: new Ee.k2({
              path: e.path,
              reason: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "error":
              return e.result.value.error || "Ls error";
            case "rejected":
              return e.result.value.reason || "Ls rejected";
            case "timeout":
              return "Ls operation timed out";
            default:
              return "Unknown error";
          }
        },
        getFailureType: e => "timeout" === e.result.case ? "timeout" : "error",
        createSuccessOutput: e => ({
          file_path: e.path,
          success: !0
        })
      };
      class Te {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, Ie);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var Ce = r(11197),
        Pe = r(13342);
      const Ae = (0, R.h)("hooks-exec:mcp");
      function Re(e, t, r, n) {
        try {
          return (0, M.JJ)({
            hookEventName: r,
            additionalContext: n
          });
        } catch (n) {
          if (n instanceof M.B1) return Ae.warn(e, `${r} additional_context exceeded max size; dropping carrier`, {
            toolName: t,
            hookEventName: r,
            actualLength: n.actualLength,
            maxLength: n.maxLength
          }), [];
          throw n;
        }
      }
      class Me {
        constructor(e, t, r, n, s) {
          this.innerExecutor = e, this.hookExecutor = t, this.baseHookRequestExtractor = r, this.mcpLease = n, this.hooksConfigLease = s;
        }
        async execute(e, t, r) {
          if (t.smartModeApprovalOnly) return this.innerExecutor.execute(e, t, r);
          if (t.symbolicPathArguments.length > 0 && (!0 === this.hooksConfigLease?.hasHookForStep(w._E.preToolUse) || !0 === this.hooksConfigLease?.hasHookForStep(w._E.beforeMCPExecution))) return new Ce.iz({
            result: {
              case: "error",
              value: new Ce.Nh({
                error: `"${n.Eyz}" arguments can't be used on this computer: hooks that inspect MCP calls are configured here, and they would not see the file's contents. Read the file and pass its contents instead.`
              })
            }
          });
          const s = this.baseHookRequestExtractor(e),
            o = (0, C.randomUUID)(),
            i = r?.hookContextCollector ?? [];
          let a = Object.fromEntries(Object.entries(t.args).map(([e, t]) => [e, t?.toJson()]));
          const c = `MCP:${t.toolName}`;
          try {
            const r = await this.hookExecutor.executeHookForStep(w._E.preToolUse, {
              ...s,
              tool_name: c,
              tool_input: a,
              tool_use_id: o
            });
            if ("deny" === r?.permission) {
              const t = r.user_message || "MCP tool blocked by preToolUse hook";
              try {
                (0, M.Bv)(i, (0, M.JJ)({
                  hookEventName: w._E.preToolUse,
                  additionalContext: r.additional_context
                }));
              } catch (t) {
                if (!(t instanceof M.B1)) throw t;
                Ae.warn(e, "preToolUse deny additional_context exceeded max size; dropping carrier", {
                  toolName: c,
                  actualLength: t.actualLength,
                  maxLength: t.maxLength
                });
              }
              return await this.firePostToolUseFailureAsync(e, s, c, a, t, "permission_denied", 0, o, !1, i), new Ce.iz({
                result: {
                  case: "permissionDenied",
                  value: new Ce.HQ({
                    error: I("MCP tool execution", t),
                    isReadonly: !1
                  })
                }
              });
            }
            if (r?.updated_input) try {
              for (const [e, n] of Object.entries(r.updated_input)) void 0 !== n && (t.args[e] = Pe.Value.fromJson(n));
              a = Object.fromEntries(Object.entries(t.args).map(([e, t]) => [e, t?.toJson()]));
            } catch (t) {
              Ae.warn(e, "Failed to merge updated_input for MCP", {
                error: t instanceof Error ? t.message : String(t)
              });
            }
            (0, M.Bv)(i, (0, M.JJ)({
              hookEventName: w._E.preToolUse,
              additionalContext: r?.additional_context
            }));
          } catch (t) {
            const r = this.hookExecutor.hasFailClosedHooksForStep?.(w._E.preToolUse, c) ?? !1,
              n = t instanceof M.B1;
            if (r) {
              const r = E(`${n ? "preToolUse additional_context exceeded max size" : "preToolUse hook failed"}: ${t instanceof Error ? t.message : "preToolUse hook error"}`);
              return await this.firePostToolUseFailureAsync(e, s, c, a, r, "error", 0, o, !1, i), new Ce.iz({
                result: {
                  case: "permissionDenied",
                  value: new Ce.HQ({
                    error: I("MCP tool execution", r),
                    isReadonly: !1
                  })
                }
              });
            }
            Ae.warn(e, n ? "preToolUse additional_context exceeded max size; dropping carrier" : "preToolUse hook error in MCP executor", {
              toolName: c,
              error: t instanceof Error ? t.message : String(t),
              ...(n ? {
                actualLength: t.actualLength,
                maxLength: t.maxLength
              } : {})
            });
          }
          const l = await this.mcpLease?.getClient(e, t.providerIdentifier),
            u = l?.config;
          let d;
          const p = u && "url" in u && u.url ? u.url : void 0;
          if (void 0 !== p) d = {
            url: p
          };else if (u && "command" in u) {
            d = {
              command: [u.command, ...(u.args ?? [])].filter(Boolean).join(" ")
            };
          } else d = {
            command: t.providerIdentifier
          };
          const m = {
              mcp_server_name: t.providerIdentifier,
              ...(void 0 !== p ? {
                mcp_server_url: p
              } : {})
            },
            h = {
              ...s,
              tool_name: t.toolName,
              tool_input: JSON.stringify(a),
              tool_use_id: o,
              ...m,
              ...d
            },
            f = await this.hookExecutor.executeHookForStep(w._E.beforeMCPExecution, h);
          if ("deny" === f?.permission) {
            const t = I("MCP tool execution", f.user_message);
            return await this.firePostToolUseFailureAsync(e, s, c, a, t, "permission_denied", 0, o, !1, i), new Ce.iz({
              result: {
                case: "permissionDenied",
                value: new Ce.HQ({
                  error: t,
                  isReadonly: !1
                })
              }
            });
          }
          const g = P.performance.now();
          try {
            const n = await this.innerExecutor.execute(e, t, r),
              l = B(P.performance.now() - g);
            let u = "{}";
            if ("success" === n.result.case) try {
              const e = n.result.value.content.map(e => "text" === e.content.case ? {
                type: "text",
                text: e.content.value.text
              } : "image" === e.content.case ? {
                type: "image",
                data: Buffer.from(e.content.value.data).toString("base64"),
                mimeType: e.content.value.mimeType
              } : {
                type: "unknown"
              });
              u = JSON.stringify({
                content: e,
                isError: n.result.value.isError
              });
            } catch (t) {
              Ae.warn(e, "Failed to serialize MCP result", {
                error: t instanceof Error ? t.message : String(t)
              }), u = JSON.stringify({
                error: "Failed to serialize result"
              });
            } else "error" === n.result.case ? u = JSON.stringify({
              error: n.result.value.error
            }) : "rejected" === n.result.case ? u = JSON.stringify({
              rejected: !0,
              reason: n.result.value.reason
            }) : "permissionDenied" === n.result.case && (u = JSON.stringify({
              permissionDenied: !0,
              error: n.result.value.error
            }));
            const d = {
              ...s,
              tool_name: t.toolName,
              tool_input: JSON.stringify(a),
              result_json: u,
              duration: l,
              tool_use_id: o,
              ...m
            };
            await this.hookExecutor.executeHookForStep(w._E.afterMCPExecution, d);
            const p = await this.firePostToolUse(e, s, c, a, u, l, o, i);
            if (void 0 !== p?.updated_mcp_tool_output) try {
              const e = p.updated_mcp_tool_output,
                t = [];
              if ("string" == typeof e) t.push(new Ce._Z({
                content: {
                  case: "text",
                  value: new Ce.zN({
                    text: e
                  })
                }
              }));else if ("object" == typeof e && null !== e && "content" in e && Array.isArray(e.content)) {
                const r = e.content;
                for (const e of r) "object" == typeof e && null !== e && "type" in e && "text" === e.type && "text" in e ? t.push(new Ce._Z({
                  content: {
                    case: "text",
                    value: new Ce.zN({
                      text: String(e.text)
                    })
                  }
                })) : t.push(new Ce._Z({
                  content: {
                    case: "text",
                    value: new Ce.zN({
                      text: JSON.stringify(e)
                    })
                  }
                }));
              } else t.push(new Ce._Z({
                content: {
                  case: "text",
                  value: new Ce.zN({
                    text: JSON.stringify(e)
                  })
                }
              }));
              const r = "object" == typeof e && null !== e && "isError" in e && Boolean(e.isError);
              return new Ce.iz({
                result: {
                  case: "success",
                  value: new Ce.QW({
                    content: t,
                    isError: r
                  })
                }
              });
            } catch (t) {
              return Ae.warn(e, "Failed to process updated_mcp_tool_output", {
                error: t instanceof Error ? t.message : String(t)
              }), n;
            }
            return n;
          } catch (t) {
            const r = B(P.performance.now() - g),
              n = t instanceof Error ? t.message : String(t);
            throw await this.firePostToolUseFailureAsync(e, s, c, a, n, "error", r, o, !1, i), t;
          }
        }
        async firePostToolUse(e, t, r, n, s, o, i, a) {
          try {
            const c = await this.hookExecutor.executeHookForStep(w._E.postToolUse, {
              ...t,
              tool_name: r,
              tool_input: n,
              tool_output: s,
              duration: o,
              tool_use_id: i
            });
            return (0, M.Bv)(a, Re(e, r, w._E.postToolUse, c?.additional_context)), c;
          } catch (t) {
            return void Ae.warn(e, "postToolUse hook error in MCP executor", {
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }
        async firePostToolUseFailureAsync(e, t, r, n, s, o, i, a, c, l) {
          try {
            const u = await this.hookExecutor.executeHookForStep(w._E.postToolUseFailure, {
              ...t,
              tool_name: r,
              tool_input: n,
              error_message: s,
              failure_type: o,
              duration: i,
              tool_use_id: a,
              is_interrupt: c
            });
            (0, M.Bv)(l, Re(e, r, w._E.postToolUseFailure, u?.additional_context));
          } catch (t) {
            Ae.warn(e, "postToolUseFailure hook error in MCP executor", {
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }
      }
      const Je = {
        toolName: te,
        createToolInput: e => ({
          server: e.server
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.server && (e.server = t.server);
        },
        createRejectedResult: (e, t) => new Ce.kP({
          result: {
            case: "error",
            value: new Ce.w2({
              error: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "error":
              return e.result.value.error || "ListMcpResources error";
            case "rejected":
              return e.result.value.reason || "ListMcpResources rejected";
            default:
              return "Unknown error";
          }
        },
        createSuccessOutput: (e, t) => "success" === t.result.case ? {
          resources_count: t.result.value.resources.length
        } : {
          success: !0
        }
      };
      class Oe {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, Je);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      const Be = {
        toolName: re,
        createToolInput: e => ({
          server: e.server,
          uri: e.uri,
          download_path: e.downloadPath
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.server && (e.server = t.server), "string" == typeof t.uri && (e.uri = t.uri), "string" == typeof t.download_path && (e.downloadPath = t.download_path);
        },
        createRejectedResult: (e, t) => new Ce.ZD({
          result: {
            case: "error",
            value: new Ce.Jx({
              error: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "error":
              return e.result.value.error || "ReadMcpResource error";
            case "rejected":
              return e.result.value.reason || "ReadMcpResource rejected";
            case "notFound":
              return "Resource not found";
            default:
              return "Unknown error";
          }
        },
        createSuccessOutput: (e, t) => {
          if ("success" === t.result.case) {
            const r = t.result.value;
            return {
              uri: e.uri,
              name: r.name,
              mime_type: r.mimeType,
              download_path: r.downloadPath,
              content_type: r.content.case,
              content_length: "text" === r.content.case || "blob" === r.content.case ? r.content.value.length : void 0
            };
          }
          return {
            uri: e.uri,
            success: !0
          };
        }
      };
      class De {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, Be);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var qe = r(88623);