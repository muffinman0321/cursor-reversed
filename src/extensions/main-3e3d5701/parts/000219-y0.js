class y0 extends Xz {
        constructor(e) {
          const t = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "";
          super(Ez.UNEXPECTED_ENVIRONMENT, {
            error: e.errorMessage,
            clientVisibleErrorMessage: e.errorMessage,
            modelVisibleErrorMessage: `${e.errorMessage}${t}`
          });
        }
      }
      y0.telemetryName = "McpExecToolNotFoundError";
      const w0 = new Set(["cursor-app-control", "cursor-browser-extension", "cursor-dev-control", "cursor-ide-browser"]);
      function v0(e) {
        return void 0 !== e && w0.has(e) ? "built-in" : "external";
      }
      function _0(e) {
        const t = e.incomingTools.find(e => e.toolName === yZ);
        return void 0 === t || e.previousTools.some(e => e.toolName === yZ) ? e.previousTools : [...e.previousTools, t];
      }
      function b0(e) {
        if (e.incomingTools.some(e => e.toolName === yZ)) return [...e.incomingTools];
        const t = e.previousTools.find(e => e.toolName === yZ);
        return void 0 === t ? [...e.incomingTools] : [...e.incomingTools, t];
      }
      class S0 extends Xz {
        constructor(e, t, r = Ez.OTHER_ERROR) {
          const n = e instanceof Error ? e.message : String(e);
          super(r, {
            error: `Error in call_mcp_tool: ${n} without reading the tool definition`,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: e instanceof Xz ? e.modelVisibleErrorMessage : n,
            systemReminders: [t]
          }), this.error = e, this.readToolDefReminder = t;
        }
      }
      S0.telemetryName = "McpWithoutReadToolDefinitionError";
      class k0 extends Xz {
        constructor(e, t) {
          const r = e instanceof Xz ? e.modelVisibleErrorMessage : e.message;
          super(Ez.INVALID_ARGS, {
            error: e.message,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: r,
            systemReminders: [t]
          });
        }
      }
      k0.telemetryName = "McpInvalidArgsToolDefinitionReminderError";
      class x0 extends Xz {
        constructor(e) {
          super(Ez.INVALID_ARGS, {
            error: e,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: e
          });
        }
      }
      x0.telemetryName = "McpMissingRequiredArgumentsError";
      class E0 extends Xz {
        constructor(e) {
          const t = void 0 !== e.freshInputSchemaJson && e.freshInputSchemaJson.length > 0,
            r = t ? `\nFresh input schema:\n${e.freshInputSchemaJson}` : "",
            n = t ? "Rebuild the arguments from this schema before retrying." : "Rediscover the tool schema and rebuild the arguments.",
            s = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "",
            o = `The input schema for tool ${e.toolName} changed after a catalog refresh.${r}\n${n}`;
          super(Ez.INVALID_ARGS, {
            error: o,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: `${o}${s}`
          });
        }
      }
      E0.telemetryName = "McpToolDefinitionChangedError";
      class I0 extends Xz {
        constructor(e, t) {
          const r = e instanceof Xz ? e.classification : e0(e.message) ?? Ez.OTHER_ERROR,
            n = void 0 !== t && t.length > 0 ? `\n${t}` : "",
            s = `${e.message} The tool list could not be re-read, so it is unknown whether this tool still exists. Retry discovery shortly rather than repeating this call.`;
          super(r, {
            error: s,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: `${s}${n}`
          });
        }
      }
      function T0(e) {
        return e instanceof Xz ? e.classification : Ez.OTHER_ERROR;
      }
      function C0(e, t) {
        return FZ((void 0 === e ? void 0 : GZ(e)) ?? jZ(t));
      }
      function P0(e) {
        return e.mcpFileSystemOptions?.enabled ? "Read the MCP server descriptor files to discover available servers." : void 0 !== e.getMcpToolsToolName && e.getMcpToolsToolName.length > 0 ? `Use ${e.getMcpToolsToolName} to discover available servers.` : "Discover available servers and retry.";
      }
      function A0(e) {
        if (e.mcpFileSystemOptions?.enabled) {
          const t = `${e.mcpFileSystemOptions.workspaceProjectDir}/mcps`;
          return `Tool ${e.toolName} was not found. The list of all available MCP servers are included in ${t}. Please list and read the relevant MCP servers carefully before using call_mcp_tool again.`;
        }
        return void 0 !== e.getMcpToolsToolName && e.getMcpToolsToolName.length > 0 ? `Tool ${e.toolName} was not found. Use ${e.getMcpToolsToolName} to discover available servers and their tools.` : `Tool ${e.toolName} was not found.`;
      }
      I0.telemetryName = "McpCatalogRefreshFailedError";
      const R0 = new WeakMap();
      function M0(e) {
        return null !== e && "object" == typeof e && "turns" in e && Array.isArray(e.turns) ? e.turns.length : 0;
      }
      function J0(e) {
        if (null === e || "object" != typeof e) return;
        const t = R0.get(e);
        if (void 0 === t || t.turnCount !== M0(e) || 0 === t.servers.size) return;
        const r = [...t.servers],
          n = r.map(e => `"${e}"`).join(", ");
        return `<system_reminder>\nThe tool list for ${1 === r.length ? `server ${n}` : `servers ${n}`} changed earlier in this turn. Use the refreshed catalog for subsequent MCP calls.\n</system_reminder>`;
      }
      function O0(e, t) {
        const r = J0(t.stateHandler);
        !function (e, t) {
          if (!(e instanceof y0 || e instanceof I0 || e instanceof E0) && ZZ(e.message)) throw new y0({
            errorMessage: A0(t),
            extraReminder: t.extraReminder
          });
        }(e, {
          toolName: t.toolName,
          getMcpToolsToolName: t.getMcpToolsToolName,
          mcpFileSystemOptions: t.mcpFileSystemOptions,
          extraReminder: r
        });
        const n = (s = e, void 0 === (o = r) || 0 === o.length ? s : s instanceof Xz ? new Xz(s.classification, {
          error: s.message,
          clientVisibleErrorMessage: s.clientVisibleErrorMessage,
          modelVisibleErrorMessage: `${s.modelVisibleErrorMessage}\n${o}`
        }) : s instanceof Yz ? s : new Xz(Ez.OTHER_ERROR, {
          error: s.message,
          clientVisibleErrorMessage: s.message,
          modelVisibleErrorMessage: `${s.message}\n${o}`
        }));
        var s, o;
        if (void 0 !== t.readToolDefReminder) throw new S0(n, t.readToolDefReminder, T0(e));
        if (void 0 !== t.invalidArgsToolDefReminder && function (e) {
          return !(e instanceof I0 || e instanceof E0) && T0(e) === Ez.INVALID_ARGS;
        }(e)) throw new k0(n, t.invalidArgsToolDefReminder);
        throw n;
      }
      function B0(e, t) {
        if (void 0 === e) return;
        const r = J0(t.stateHandler);
        switch (e.outcome !== vE.tX.CHANGED && e.outcome !== vE.tX.REMOVED || function (e, t) {
          if (null === e || "object" != typeof e) return;
          if (void 0 === t || 0 === t.length) return;
          const r = M0(e);
          let n = R0.get(e);
          void 0 !== n && n.turnCount === r || (n = {
            turnCount: r,
            servers: new Set()
          }, R0.set(e, n)), n.servers.add(t);
        }(t.stateHandler, t.server), e.outcome) {
          case vE.tX.CHANGED:
            throw new E0({
              toolName: t.toolName,
              freshInputSchemaJson: e.freshInputSchemaJson,
              extraReminder: r
            });
          case vE.tX.REMOVED:
            {
              const s = (t.notFoundMessage ?? A0({
                toolName: t.toolName
              })) + (0 === (n = e.availableTools).length ? " The catalog was refreshed; no tools are currently available." : ` The catalog was refreshed; the current tools are: ${n.join(", ")}.`);
              throw new y0({
                errorMessage: s,
                extraReminder: r
              });
            }
          case vE.tX.REFRESH_FAILED:
            throw new I0(t.sourceError, r);
          case vE.tX.UNCHANGED:
          case vE.tX.UNSPECIFIED:
            return;
          default:
            e.outcome;
        }
        var n;
      }
      function D0(e, t) {
        const r = e0(e);
        return void 0 !== r && r !== Ez.OTHER_ERROR ? new Xz(r, {
          error: e,
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e
        }) : new Error(e, {
          cause: t
        });
      }
      function q0(e) {
        return new L.Dm_({
          tool: {
            case: "mcpToolCall",
            value: e
          }
        });
      }
      function N0(e) {
        return new L.Dm_({
          tool: {
            case: "mcpAuthToolCall",
            value: e
          }
        });
      }
      function F0(e) {
        return e.providerIdentifier === DG.iKs;
      }
      function U0(e, t) {
        const r = e.map(e => {
          const t = "string" == typeof e.description && e.description.length > 0 ? e.description : "(no description provided)";
          return `- ${e.toolName}: ${t}`;
        }).join("\n");
        return `User-defined tools for this session. ${t ? `Discover tool schemas with \`${t.discoveryToolName}\`, then invoke via \`${t.invocationToolName}\` with ${t.useDynamicToolNamespaces ? "namespace" : "server"} "${DG.iKs}".` : `Discover tool schemas via MCP meta-tool discovery for server "${DG.iKs}", then invoke via the MCP invocation meta-tool with that server.`}\n\nAvailable tools:\n${r}`;
      }
      function L0(e, t, r) {
        if (!t.some(F0)) return e;
        return $0(!0 === e?.enabled ? e : new Lx.U_({
          enabled: !0,
          mcpDescriptors: e?.mcpDescriptors ?? []
        }), t, r);
      }
      function $0(e, t, r) {
        const n = t.filter(F0);
        if (0 === n.length || !0 !== e?.enabled) return e;
        const s = e.mcpDescriptors ?? [],
          o = function (e, t) {
            const r = e.map(e => new Lx.E$({
              toolName: e.toolName,
              description: e.description,
              inputSchema: void 0 !== e.inputSchema ? Ux.Value.fromJson(e.inputSchema) : void 0
            }));
            return new Lx.UC({
              serverIdentifier: DG.iKs,
              serverName: DG.iKs,
              serverUseInstructions: U0(e, t),
              tools: r
            });
          }(n, r),
          i = s.filter(e => e.serverIdentifier !== DG.iKs);
        return new Lx.U_({
          enabled: !0,
          mcpDescriptors: [...i, o]
        });
      }
      function j0(e) {
        const t = void 0 !== e.inputSchema ? JSON.stringify(e.inputSchema) : void 0;
        return new Lx.E$({
          toolName: e.toolName,
          description: e.description,
          inputSchema: void 0 !== e.inputSchema ? Ux.Value.fromJson(e.inputSchema) : void 0,
          inputSchemaJson: t,
          annotationsJson: void 0 !== e.annotations ? JSON.stringify(e.annotations) : void 0
        });
      }
      function G0(e) {
        const {
          mcpMetaToolOptions: t,
          mcpTools: r,
          mcpDirectMode: n,
          mcpMetaToolFallback: s,
          enableMcp: o,
          mcpFileSystemModeActive: i,
          instructionToolNames: a
        } = e;
        return !0 === t?.enabled ? L0(t, r, a) : !0 === s && !0 === o && !0 !== n && !0 !== i && r.length > 0 ? function (e, t, r) {
          const n = new Map((t?.mcpDescriptors ?? []).filter(e => e.serverIdentifier !== DG.iKs).map(e => [e.serverIdentifier, e])),
            s = new Map();
          for (const t of e) {
            if (F0(t)) continue;
            const e = s.get(t.clientKey);
            void 0 !== e ? e.push(t) : s.set(t.clientKey, [t]);
          }
          const o = [];
          for (const [e, t] of s) {
            const r = t[0];
            if (void 0 === r) continue;
            const s = n.get(e);
            o.push(new Lx.UC({
              serverIdentifier: e,
              serverName: void 0 !== s?.serverName && s.serverName.length > 0 ? s.serverName : r.providerIdentifier,
              folderPath: s?.folderPath,
              serverUseInstructions: s?.serverUseInstructions,
              plugin: r.plugin ?? s?.plugin,
              marketplace: r.marketplace ?? s?.marketplace,
              pluginDbId: r.pluginId ?? s?.pluginDbId,
              marketplaceId: r.marketplaceId ?? s?.marketplaceId,
              tools: t.map(j0)
            }));
          }
          const i = new Lx.U_({
            enabled: !0,
            mcpDescriptors: o
          });
          return $0(i, e, r) ?? i;
        }(r, t, a) : L0(t, r, a);
      }
      function z0(e) {
        if (e.length <= 64) return e;
        const t = (0, Vu.createHash)("sha256").update(e).digest("hex").substring(0, 7);
        return e.substring(0, 57) + t;
      }
      function W0(e, t = {}) {
        if (null == e || "object" != typeof e || Array.isArray(e)) return {
          type: "object",
          properties: {}
        };
        const r = e;
        return !r.properties || "object" == typeof r.properties && !Array.isArray(r.properties) && 0 === Object.keys(r.properties).length ? {
          type: "object",
          properties: {}
        } : t.convertTupleSchemaToDraft2020_12 ? Wz(r) : r;
      }
      function H0(e, t = {}) {
        const {
            mcpFileSystemOptions: r,
            getMcpToolsToolName: n,
            requestedServer: s,
            catalogServer: o,
            requestedToolName: i,
            readToolDefReminder: a,
            invalidArgsToolDefReminder: c,
            stateHandler: l
          } = t,
          u = o ?? s,
          d = J0(l);
        if ("success" !== e.result.case) switch (e.result.case) {
          case "error":
            {
              const t = e.result.value.recovery,
                s = i ?? "the requested tool",
                o = D0(e.result.value.error);
              B0(t, {
                toolName: s,
                server: u,
                stateHandler: l,
                notFoundMessage: A0({
                  toolName: s,
                  getMcpToolsToolName: n,
                  mcpFileSystemOptions: r
                }),
                sourceError: o
              }), O0(o, {
                toolName: s,
                getMcpToolsToolName: n,
                mcpFileSystemOptions: r,
                readToolDefReminder: a,
                invalidArgsToolDefReminder: c,
                stateHandler: l
              });
            }
          case "rejected":
            throw new eW(e.result.value.reason || "Tool rejected");
          case "permissionDenied":
            throw new d0({
              error: e.result.value.error,
              isReadonly: e.result.value.isReadonly,
              extraReminder: d
            });
          case "toolNotFound":
            {
              const {
                name: t,
                availableTools: o,
                recovery: i
              } = e.result.value;
              if (!(void 0 !== i && (i.outcome === vE.tX.CHANGED || i.outcome === vE.tX.REMOVED || i.outcome === vE.tX.REFRESH_FAILED)) && s && o.length > 0) {
                const e = `${s}-`;
                if (!o.some(t => t.startsWith(e))) {
                  const e = P0({
                    getMcpToolsToolName: n,
                    mcpFileSystemOptions: r
                  });
                  throw new f0(s, e);
                }
              }
              const a = A0({
                toolName: t,
                getMcpToolsToolName: n,
                mcpFileSystemOptions: r
              });
              throw B0(i, {
                toolName: t,
                server: u,
                stateHandler: l,
                notFoundMessage: a,
                sourceError: new y0({
                  errorMessage: a
                })
              }), new y0({
                errorMessage: a,
                extraReminder: d
              });
            }
          case "serverNotFound":
            {
              const {
                  name: t,
                  availableServers: s
                } = e.result.value,
                o = s.length > 0 ? `Available servers: ${s.join(", ")}` : `No MCP servers available. ${P0({
                  getMcpToolsToolName: n,
                  mcpFileSystemOptions: r
                })}`;
              throw new f0(t, o);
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
        return new fI.QN({
          result: {
            case: "success",
            value: p
          }
        });
      }
      function K0(e) {
        return "success" === e.result.case && e.result.value.isError ? {
          success: !1,
          errorClassification: "tool_error"
        } : {
          success: !0
        };
      }
      const V0 = 5e3;
      function Y0(e) {
        return `Tool call released early after ${Math.max(1, Math.round(e.runtimeMs / 1e3))}s: a new user message is arriving. The in-flight request to "${e.toolName}" on "${e.server}" was cancelled (any result it still produces will be discarded). This tool's server declares it read-only; that declaration is not verified, so if this call's effects or completion matter, re-run the tool or check state directly rather than assuming nothing changed. Handle the user's message first.`;
      }
      function Q0(e) {
        return new vE.QW({
          content: [new vE._Z({
            content: {
              case: "text",
              value: new vE.zN({
                text: Y0(e)
              })
            }
          })],
          isError: !1
        });
      }
      const X0 = 1500;
      const Z0 = (e, t, r = {}) => {
        const n = e.get(DG.Yib),
          s = t.description ?? "";
        return {
          toolIdentifier: "MCP",
          mcpToolSource: {
            serverIdentifier: t.clientKey,
            toolName: t.toolName
          },
          name: r.name ?? z0((o = t.name, o.replace(/[^a-zA-Z0-9_-]/g, "_"))),
          descriptionGenerator: e => s,
          parameters: As(W0(t.inputSchema, {
            convertTupleSchemaToDraft2020_12: r.convertTupleSchemaToDraft2020_12
          })),
          render: h1,
          execute: iW(ys.L5(), async (s, o, i, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = c0(c, (0, Ju.VI)(s.withName("mcpExecute")), !1),
                u = i,
                d = new vE.E_({
                  name: t.name,
                  args: Object.fromEntries(Object.entries(u).map(([e, t]) => [e, Ux.Value.fromJson(t)])),
                  toolCallId: a.toolCallId,
                  providerIdentifier: t.providerIdentifier,
                  toolName: t.toolName,
                  serverIdentifier: t.clientKey
                }),
                p = new fI.nz({
                  args: d,
                  result: void 0
                });
              return await o.executeToolCall(l.ctx, q0(p), a.toolCallId, async s => {
                u0.info(s, "MCP tool call", {
                  mcpServer: t.providerIdentifier,
                  mcpToolName: t.toolName
                });
                const o = Ep(s);
                o.trackMcpToolCall(s, {
                  toolCallId: a.toolCallId,
                  name: t.toolName,
                  mcpServerName: t.providerIdentifier,
                  origin: v0(t.clientKey),
                  plugin: t.plugin,
                  marketplace: t.marketplace,
                  pluginId: t.pluginId,
                  marketplaceId: t.marketplaceId
                });
                const i = JSON.stringify(u);
                let c;
                try {
                  const l = (e, t) => n.execute(e.with(jz, a), t, {
                      execId: qz(a.toolCallId),
                      hookContextCollector: a.hookContextCollector
                    }),
                    u = xQ({
                      executor: n,
                      providerIdentifier: t.providerIdentifier,
                      toolName: t.toolName,
                      executeFn: l,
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
                        conversationId: bd(s)
                      }
                    });
                  c = await u(s, d);
                  const p = H0(c, {
                    requestedToolName: t.toolName,
                    catalogServer: t.providerIdentifier,
                    stateHandler: a.stateHandler,
                    invalidArgsToolDefReminder: m0
                  });
                  return o.trackMcpToolCallResult(s, {
                    toolCallId: a.toolCallId,
                    toolName: t.toolName,
                    mcpServerName: t.providerIdentifier,
                    paramsJson: i,
                    ...K0(p),
                    ...FZ(GZ(c))
                  }), p;
                } catch (e) {
                  const r = e instanceof Yz ? e : D0(e instanceof Error ? e.message : String(e), e);
                  if (o.trackMcpToolCallResult(s, {
                    toolCallId: a.toolCallId,
                    toolName: t.toolName,
                    mcpServerName: t.providerIdentifier,
                    paramsJson: i,
                    success: !1,
                    errorMessage: r instanceof Error ? r.message : String(r),
                    errorClassification: T0(r),
                    ...C0(c, e)
                  }), e instanceof Yz) throw e;
                  O0(r, {
                    toolName: t.toolName,
                    invalidArgsToolDefReminder: m0,
                    stateHandler: a.stateHandler
                  });
                }
              }, e => q0(new fI.nz({
                ...p,
                result: e
              })), a.hookContextCollector);
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              l0(c);
            }
          }, q0(new fI.nz())),
          serializeError: e => {
            if (e instanceof d0) return q0(new fI.nz({
              result: p0(e)
            }));
            if (e instanceof eW) return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "rejected",
                  value: new vE.xo({
                    reason: e.message
                  })
                }
              })
            }));
            if (e instanceof Xz) return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "error",
                  value: new fI.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: p1(e.systemReminders)
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return q0(new fI.nz({
              result: new fI.QN({
                result: {
                  case: "error",
                  value: new fI.jZ({
                    error: "Tool execution error",
                    readToolDefReminder: t
                  })
                }
              })
            }));
          }
        };
        var o;
      };
      function e1(e) {
        return null === e || "object" != typeof e || Array.isArray(e) ? void 0 : e;
      }
      const t1 = ap({
          name: "mcp_description_for_mcp_alias"
        }),
        r1 = ap({
          name: "mcp_envelope_fields_in_arguments"
        }),
        n1 = ap({
          name: "mcp_write_to_file_in_arguments"
        }),
        s1 = ap({
          name: "mcp_smart_mode_keys_in_arguments"
        }),
        o1 = ap({
          name: "mcp_schema_key_spelling"
        }),
        i1 = ap({
          name: "mcp_argument_envelope"
        }),
        a1 = ap({
          name: "mcp_stringified_object_argument"
        }),
        c1 = ap({
          name: "mcp_schema_unmatched_key_rename"
        }),
        l1 = ap({
          name: "mcp_schema_scalar_array_wrap"
        }),
        u1 = ap({
          name: "mcp_missing_required_arguments",
          refusalReasons: ["missing_required_arguments"]
        });