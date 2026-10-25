function i5(e) {
        const {
          mcpMetaToolOptions: t,
          mcpTools: r,
          mcpDirectMode: n,
          mcpMetaToolFallback: o,
          enableMcp: s,
          mcpFileSystemModeActive: i,
          instructionToolNames: a
        } = e;
        return !0 === t?.enabled ? n5(t, r, a) : !0 === o && !0 === s && !0 !== n && !0 !== i && r.length > 0 ? function (e, t, r) {
          const n = new Map((t?.mcpDescriptors ?? []).filter(e => e.serverIdentifier !== GW.iKs).map(e => [e.serverIdentifier, e])),
            o = new Map();
          for (const t of e) {
            if (t5(t)) continue;
            const e = o.get(t.clientKey);
            void 0 !== e ? e.push(t) : o.set(t.clientKey, [t]);
          }
          const s = [];
          for (const [e, t] of o) {
            const r = t[0];
            if (void 0 === r) continue;
            const o = n.get(e);
            s.push(new yC.UC({
              serverIdentifier: e,
              serverName: void 0 !== o?.serverName && o.serverName.length > 0 ? o.serverName : r.providerIdentifier,
              folderPath: o?.folderPath,
              serverUseInstructions: o?.serverUseInstructions,
              plugin: r.plugin ?? o?.plugin,
              marketplace: r.marketplace ?? o?.marketplace,
              pluginDbId: r.pluginId ?? o?.pluginDbId,
              marketplaceId: r.marketplaceId ?? o?.marketplaceId,
              tools: t.map(s5)
            }));
          }
          const i = new yC.U_({
            enabled: !0,
            mcpDescriptors: s
          });
          return o5(i, e, r) ?? i;
        }(r, t, a) : n5(t, r, a);
      }
      function a5(e) {
        if (e.length <= 64) return e;
        const t = (0, Ah.createHash)("sha256").update(e).digest("hex").substring(0, 7);
        return e.substring(0, 57) + t;
      }
      function l5(e, t = {}) {
        if (null == e || "object" != typeof e || Array.isArray(e)) return {
          type: "object",
          properties: {}
        };
        const r = e;
        return !r.properties || "object" == typeof r.properties && !Array.isArray(r.properties) && 0 === Object.keys(r.properties).length ? {
          type: "object",
          properties: {}
        } : t.convertTupleSchemaToDraft2020_12 ? PY(r) : r;
      }
      function c5(e, t = {}) {
        const {
            mcpFileSystemOptions: r,
            getMcpToolsToolName: n,
            requestedServer: o,
            catalogServer: s,
            requestedToolName: i,
            readToolDefReminder: a,
            invalidArgsToolDefReminder: l,
            stateHandler: c
          } = t,
          u = s ?? o,
          d = V4(c);
        if ("success" !== e.result.case) switch (e.result.case) {
          case "error":
            {
              const t = e.result.value.recovery,
                o = i ?? "the requested tool",
                s = X4(e.result.value.error);
              Z4(t, {
                toolName: o,
                server: u,
                stateHandler: c,
                notFoundMessage: W4({
                  toolName: o,
                  getMcpToolsToolName: n,
                  mcpFileSystemOptions: r
                }),
                sourceError: s
              }), K4(s, {
                toolName: o,
                getMcpToolsToolName: n,
                mcpFileSystemOptions: r,
                readToolDefReminder: a,
                invalidArgsToolDefReminder: l,
                stateHandler: c
              });
            }
          case "rejected":
            throw new UY(e.result.value.reason || "Tool rejected");
          case "permissionDenied":
            throw new C4({
              error: e.result.value.error,
              isReadonly: e.result.value.isReadonly,
              extraReminder: d
            });
          case "toolNotFound":
            {
              const {
                name: t,
                availableTools: s,
                recovery: i
              } = e.result.value;
              if (!(void 0 !== i && (i.outcome === VC.tX.CHANGED || i.outcome === VC.tX.REMOVED || i.outcome === VC.tX.REFRESH_FAILED)) && o && s.length > 0) {
                const e = `${o}-`;
                if (!s.some(t => t.startsWith(e))) {
                  const e = H4({
                    getMcpToolsToolName: n,
                    mcpFileSystemOptions: r
                  });
                  throw new M4(o, e);
                }
              }
              const a = W4({
                toolName: t,
                getMcpToolsToolName: n,
                mcpFileSystemOptions: r
              });
              throw Z4(i, {
                toolName: t,
                server: u,
                stateHandler: c,
                notFoundMessage: a,
                sourceError: new O4({
                  errorMessage: a
                })
              }), new O4({
                errorMessage: a,
                extraReminder: d
              });
            }
          case "serverNotFound":
            {
              const {
                  name: t,
                  availableServers: o
                } = e.result.value,
                s = o.length > 0 ? `Available servers: ${o.join(", ")}` : `No MCP servers available. ${H4({
                  getMcpToolsToolName: n,
                  mcpFileSystemOptions: r
                })}`;
              throw new M4(t, s);
            }
          case "approved":
            throw new Error("Approval-only MCP result cannot be used as tool output");
          case void 0:
            throw new Error("Exec result has no case");
          default:
            {
              const t = e.result;
              throw new Error(`Unexpected exec result case: ${t}`);
            }
        }
        const p = e.result.value;
        return new HI.QN({
          result: {
            case: "success",
            value: p
          }
        });
      }
      function u5(e) {
        return "success" === e.result.case && e.result.value.isError ? {
          success: !1,
          errorClassification: "tool_error"
        } : {
          success: !0
        };
      }
      const d5 = 5e3;
      function p5(e) {
        return `Tool call released early after ${Math.max(1, Math.round(e.runtimeMs / 1e3))}s: a new user message is arriving. The in-flight request to "${e.toolName}" on "${e.server}" was cancelled (any result it still produces will be discarded). This tool's server declares it read-only; that declaration is not verified, so if this call's effects or completion matter, re-run the tool or check state directly rather than assuming nothing changed. Handle the user's message first.`;
      }
      function h5(e) {
        return new VC.QW({
          content: [new VC._Z({
            content: {
              case: "text",
              value: new VC.zN({
                text: p5(e)
              })
            }
          })],
          isError: !1
        });
      }
      const m5 = 1500;
      const f5 = (e, t, r = {}) => {
        const n = e.get(GW.Yib),
          o = t.description ?? "";
        return {
          toolIdentifier: "MCP",
          mcpToolSource: {
            serverIdentifier: t.clientKey,
            toolName: t.toolName
          },
          name: r.name ?? a5((s = t.name, s.replace(/[^a-zA-Z0-9_-]/g, "_"))),
          descriptionGenerator: e => o,
          parameters: hi(l5(t.inputSchema, {
            convertTupleSchemaToDraft2020_12: r.convertTupleSchemaToDraft2020_12
          })),
          render: P5,
          execute: zY(ys.L5(), async (o, s, i, a) => {
            const l = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const c = k4(l, (0, ph.VI)(o.withName("mcpExecute")), !1),
                u = i,
                d = new VC.E_({
                  name: t.name,
                  args: Object.fromEntries(Object.entries(u).map(([e, t]) => [e, M.Value.fromJson(t)])),
                  toolCallId: a.toolCallId,
                  providerIdentifier: t.providerIdentifier,
                  toolName: t.toolName,
                  serverIdentifier: t.clientKey
                }),
                p = new HI.nz({
                  args: d,
                  result: void 0
                });
              return await s.executeToolCall(c.ctx, Q4(p), a.toolCallId, async o => {
                E4.info(o, "MCP tool call", {
                  mcpServer: t.providerIdentifier,
                  mcpToolName: t.toolName
                });
                const s = lf(o);
                s.trackMcpToolCall(o, {
                  toolCallId: a.toolCallId,
                  name: t.toolName,
                  mcpServerName: t.providerIdentifier,
                  origin: N4(t.clientKey),
                  plugin: t.plugin,
                  marketplace: t.marketplace,
                  pluginId: t.pluginId,
                  marketplaceId: t.marketplaceId
                });
                const i = JSON.stringify(u);
                let l;
                try {
                  const c = (e, t) => n.execute(e.with(CY, a), t, {
                      execId: _Y(a.toolCallId),
                      hookContextCollector: a.hookContextCollector
                    }),
                    u = B0({
                      executor: n,
                      providerIdentifier: t.providerIdentifier,
                      toolName: t.toolName,
                      executeFn: c,
                      hookOptions: {
                        resourceAccessor: e,
                        enableExecuteHookExec: r.enableExecuteHookExec,
                        configuredSteps: r.configuredSteps,
                        model: r.model,
                        hookContextCollector: a.hookContextCollector
                      },
                      requestContext: {
                        toolCallId: a.toolCallId,
                        model: r.model,
                        conversationId: em(o)
                      }
                    });
                  l = await u(o, d);
                  const p = c5(l, {
                    requestedToolName: t.toolName,
                    catalogServer: t.providerIdentifier,
                    stateHandler: a.stateHandler,
                    invalidArgsToolDefReminder: A4
                  });
                  return s.trackMcpToolCallResult(o, {
                    toolCallId: a.toolCallId,
                    toolName: t.toolName,
                    mcpServerName: t.providerIdentifier,
                    paramsJson: i,
                    ...u5(p),
                    ...t4(i4(l))
                  }), p;
                } catch (e) {
                  const r = e instanceof DY ? e : X4(e instanceof Error ? e.message : String(e), e);
                  if (s.trackMcpToolCallResult(o, {
                    toolCallId: a.toolCallId,
                    toolName: t.toolName,
                    mcpServerName: t.providerIdentifier,
                    paramsJson: i,
                    success: !1,
                    errorMessage: r instanceof Error ? r.message : String(r),
                    errorClassification: J4(r),
                    ...z4(l, e)
                  }), e instanceof DY) throw e;
                  K4(r, {
                    toolName: t.toolName,
                    invalidArgsToolDefReminder: A4,
                    stateHandler: a.stateHandler
                  });
                }
              }, e => Q4(new HI.nz({
                ...p,
                result: e
              })), a.hookContextCollector);
            } catch (e) {
              l.error = e, l.hasError = !0;
            } finally {
              T4(l);
            }
          }, Q4(new HI.nz())),
          serializeError: e => {
            if (e instanceof C4) return Q4(new HI.nz({
              result: I4(e)
            }));
            if (e instanceof UY) return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "rejected",
                  value: new VC.xo({
                    reason: e.message
                  })
                }
              })
            }));
            if (e instanceof FY) return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "error",
                  value: new HI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: I5(e.systemReminders)
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return Q4(new HI.nz({
              result: new HI.QN({
                result: {
                  case: "error",
                  value: new HI.jZ({
                    error: "Tool execution error",
                    readToolDefReminder: t
                  })
                }
              })
            }));
          }
        };
        var s;
      };
      function g5(e) {
        return null === e || "object" != typeof e || Array.isArray(e) ? void 0 : e;
      }
      const y5 = $m({
          name: "mcp_description_for_mcp_alias"
        }),
        v5 = $m({
          name: "mcp_envelope_fields_in_arguments"
        }),
        w5 = $m({
          name: "mcp_write_to_file_in_arguments"
        }),
        b5 = $m({
          name: "mcp_smart_mode_keys_in_arguments"
        }),
        _5 = $m({
          name: "mcp_schema_key_spelling"
        }),
        S5 = $m({
          name: "mcp_argument_envelope"
        }),
        x5 = $m({
          name: "mcp_stringified_object_argument"
        }),
        k5 = $m({
          name: "mcp_schema_unmatched_key_rename"
        }),
        T5 = $m({
          name: "mcp_schema_scalar_array_wrap"
        }),
        E5 = $m({
          name: "mcp_missing_required_arguments",
          refusalReasons: ["missing_required_arguments"]
        });