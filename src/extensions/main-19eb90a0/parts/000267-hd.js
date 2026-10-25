class hd extends Br {
        constructor(e) {
          const t = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "";
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: e.errorMessage,
            clientVisibleErrorMessage: e.errorMessage,
            modelVisibleErrorMessage: `${e.errorMessage}${t}`
          });
        }
      }
      hd.telemetryName = "McpExecToolNotFoundError";
      const fd = new Set(["cursor-app-control", "cursor-browser-extension", "cursor-dev-control", "cursor-ide-browser"]);
      function gd(e) {
        return void 0 !== e && fd.has(e) ? "built-in" : "external";
      }
      function yd(e) {
        const t = e.incomingTools.find(e => e.toolName === hu);
        return void 0 === t || e.previousTools.some(e => e.toolName === hu) ? e.previousTools : [...e.previousTools, t];
      }
      function wd(e) {
        if (e.incomingTools.some(e => e.toolName === hu)) return [...e.incomingTools];
        const t = e.previousTools.find(e => e.toolName === hu);
        return void 0 === t ? [...e.incomingTools] : [...e.incomingTools, t];
      }
      class vd extends Br {
        constructor(e, t, r = ir.OTHER_ERROR) {
          const n = e instanceof Error ? e.message : String(e);
          super(r, {
            error: `Error in call_mcp_tool: ${n} without reading the tool definition`,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: e instanceof Br ? e.modelVisibleErrorMessage : n,
            systemReminders: [t]
          }), this.error = e, this.readToolDefReminder = t;
        }
      }
      vd.telemetryName = "McpWithoutReadToolDefinitionError";
      class _d extends Br {
        constructor(e, t) {
          const r = e instanceof Br ? e.modelVisibleErrorMessage : e.message;
          super(ir.INVALID_ARGS, {
            error: e.message,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: r,
            systemReminders: [t]
          });
        }
      }
      _d.telemetryName = "McpInvalidArgsToolDefinitionReminderError";
      class bd extends Br {
        constructor(e) {
          super(ir.INVALID_ARGS, {
            error: e,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: e
          });
        }
      }
      bd.telemetryName = "McpMissingRequiredArgumentsError";
      class Sd extends Br {
        constructor(e) {
          const t = void 0 !== e.freshInputSchemaJson && e.freshInputSchemaJson.length > 0,
            r = t ? `\nFresh input schema:\n${e.freshInputSchemaJson}` : "",
            n = t ? "Rebuild the arguments from this schema before retrying." : "Rediscover the tool schema and rebuild the arguments.",
            s = void 0 !== e.extraReminder && e.extraReminder.length > 0 ? `\n${e.extraReminder}` : "",
            o = `The input schema for tool ${e.toolName} changed after a catalog refresh.${r}\n${n}`;
          super(ir.INVALID_ARGS, {
            error: o,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: `${o}${s}`
          });
        }
      }
      Sd.telemetryName = "McpToolDefinitionChangedError";
      class kd extends Br {
        constructor(e, t) {
          const r = e instanceof Br ? e.classification : Zu(e.message) ?? ir.OTHER_ERROR,
            n = void 0 !== t && t.length > 0 ? `\n${t}` : "",
            s = `${e.message} The tool list could not be re-read, so it is unknown whether this tool still exists. Retry discovery shortly rather than repeating this call.`;
          super(r, {
            error: s,
            clientVisibleErrorMessage: "Tool execution error",
            modelVisibleErrorMessage: `${s}${n}`
          });
        }
      }
      function Id(e) {
        return e instanceof Br ? e.classification : ir.OTHER_ERROR;
      }
      function xd(e, t) {
        return Ou((void 0 === e ? void 0 : $u(e)) ?? Fu(t));
      }
      function Ed(e) {
        return e.mcpFileSystemOptions?.enabled ? "Read the MCP server descriptor files to discover available servers." : void 0 !== e.getMcpToolsToolName && e.getMcpToolsToolName.length > 0 ? `Use ${e.getMcpToolsToolName} to discover available servers.` : "Discover available servers and retry.";
      }
      function Cd(e) {
        if (e.mcpFileSystemOptions?.enabled) {
          const t = `${e.mcpFileSystemOptions.workspaceProjectDir}/mcps`;
          return `Tool ${e.toolName} was not found. The list of all available MCP servers are included in ${t}. Please list and read the relevant MCP servers carefully before using call_mcp_tool again.`;
        }
        return void 0 !== e.getMcpToolsToolName && e.getMcpToolsToolName.length > 0 ? `Tool ${e.toolName} was not found. Use ${e.getMcpToolsToolName} to discover available servers and their tools.` : `Tool ${e.toolName} was not found.`;
      }
      kd.telemetryName = "McpCatalogRefreshFailedError";
      const Td = new WeakMap();
      function Pd(e) {
        return null !== e && "object" == typeof e && "turns" in e && Array.isArray(e.turns) ? e.turns.length : 0;
      }
      function Ad(e) {
        if (null === e || "object" != typeof e) return;
        const t = Td.get(e);
        if (void 0 === t || t.turnCount !== Pd(e) || 0 === t.servers.size) return;
        const r = [...t.servers],
          n = r.map(e => `"${e}"`).join(", ");
        return `<system_reminder>\nThe tool list for ${1 === r.length ? `server ${n}` : `servers ${n}`} changed earlier in this turn. Use the refreshed catalog for subsequent MCP calls.\n</system_reminder>`;
      }
      function Jd(e, t) {
        const r = Ad(t.stateHandler);
        !function (e, t) {
          if (!(e instanceof hd || e instanceof kd || e instanceof Sd) && Yu(e.message)) throw new hd({
            errorMessage: Cd(t),
            extraReminder: t.extraReminder
          });
        }(e, {
          toolName: t.toolName,
          getMcpToolsToolName: t.getMcpToolsToolName,
          mcpFileSystemOptions: t.mcpFileSystemOptions,
          extraReminder: r
        });
        const n = (s = e, void 0 === (o = r) || 0 === o.length ? s : s instanceof Br ? new Br(s.classification, {
          error: s.message,
          clientVisibleErrorMessage: s.clientVisibleErrorMessage,
          modelVisibleErrorMessage: `${s.modelVisibleErrorMessage}\n${o}`
        }) : s instanceof Jr ? s : new Br(ir.OTHER_ERROR, {
          error: s.message,
          clientVisibleErrorMessage: s.message,
          modelVisibleErrorMessage: `${s.message}\n${o}`
        }));
        var s, o;
        if (void 0 !== t.readToolDefReminder) throw new vd(n, t.readToolDefReminder, Id(e));
        if (void 0 !== t.invalidArgsToolDefReminder && function (e) {
          return !(e instanceof kd || e instanceof Sd) && Id(e) === ir.INVALID_ARGS;
        }(e)) throw new _d(n, t.invalidArgsToolDefReminder);
        throw n;
      }
      function Rd(e, t) {
        if (void 0 === e) return;
        const r = Ad(t.stateHandler);
        switch (e.outcome !== gc.tX.CHANGED && e.outcome !== gc.tX.REMOVED || function (e, t) {
          if (null === e || "object" != typeof e) return;
          if (void 0 === t || 0 === t.length) return;
          const r = Pd(e);
          let n = Td.get(e);
          void 0 !== n && n.turnCount === r || (n = {
            turnCount: r,
            servers: new Set()
          }, Td.set(e, n)), n.servers.add(t);
        }(t.stateHandler, t.server), e.outcome) {
          case gc.tX.CHANGED:
            throw new Sd({
              toolName: t.toolName,
              freshInputSchemaJson: e.freshInputSchemaJson,
              extraReminder: r
            });
          case gc.tX.REMOVED:
            {
              const s = (t.notFoundMessage ?? Cd({
                toolName: t.toolName
              })) + (0 === (n = e.availableTools).length ? " The catalog was refreshed; no tools are currently available." : ` The catalog was refreshed; the current tools are: ${n.join(", ")}.`);
              throw new hd({
                errorMessage: s,
                extraReminder: r
              });
            }
          case gc.tX.REFRESH_FAILED:
            throw new kd(t.sourceError, r);
          case gc.tX.UNCHANGED:
          case gc.tX.UNSPECIFIED:
            return;
          default:
            e.outcome;
        }
        var n;
      }
      function Bd(e, t) {
        const r = Zu(e);
        return void 0 !== r && r !== ir.OTHER_ERROR ? new Br(r, {
          error: e,
          clientVisibleErrorMessage: e,
          modelVisibleErrorMessage: e
        }) : new Error(e, {
          cause: t
        });
      }
      function Md(e) {
        return new ts.Dm_({
          tool: {
            case: "mcpToolCall",
            value: e
          }
        });
      }
      function qd(e) {
        return new ts.Dm_({
          tool: {
            case: "mcpAuthToolCall",
            value: e
          }
        });
      }
      function Od(e) {
        return e.providerIdentifier === gt.iKs;
      }
      function Dd(e, t) {
        const r = e.map(e => {
          const t = "string" == typeof e.description && e.description.length > 0 ? e.description : "(no description provided)";
          return `- ${e.toolName}: ${t}`;
        }).join("\n");
        return `User-defined tools for this session. ${t ? `Discover tool schemas with \`${t.discoveryToolName}\`, then invoke via \`${t.invocationToolName}\` with ${t.useDynamicToolNamespaces ? "namespace" : "server"} "${gt.iKs}".` : `Discover tool schemas via MCP meta-tool discovery for server "${gt.iKs}", then invoke via the MCP invocation meta-tool with that server.`}\n\nAvailable tools:\n${r}`;
      }
      function Nd(e, t, r) {
        if (!t.some(Od)) return e;
        return Ud(!0 === e?.enabled ? e : new Uc.U_({
          enabled: !0,
          mcpDescriptors: e?.mcpDescriptors ?? []
        }), t, r);
      }
      function Ud(e, t, r) {
        const n = t.filter(Od);
        if (0 === n.length || !0 !== e?.enabled) return e;
        const s = e.mcpDescriptors ?? [],
          o = function (e, t) {
            const r = e.map(e => new Uc.E$({
              toolName: e.toolName,
              description: e.description,
              inputSchema: void 0 !== e.inputSchema ? St.Value.fromJson(e.inputSchema) : void 0
            }));
            return new Uc.UC({
              serverIdentifier: gt.iKs,
              serverName: gt.iKs,
              serverUseInstructions: Dd(e, t),
              tools: r
            });
          }(n, r),
          i = s.filter(e => e.serverIdentifier !== gt.iKs);
        return new Uc.U_({
          enabled: !0,
          mcpDescriptors: [...i, o]
        });
      }
      function Fd(e) {
        const t = void 0 !== e.inputSchema ? JSON.stringify(e.inputSchema) : void 0;
        return new Uc.E$({
          toolName: e.toolName,
          description: e.description,
          inputSchema: void 0 !== e.inputSchema ? St.Value.fromJson(e.inputSchema) : void 0,
          inputSchemaJson: t,
          annotationsJson: void 0 !== e.annotations ? JSON.stringify(e.annotations) : void 0
        });
      }
      function $d(e) {
        const {
          mcpMetaToolOptions: t,
          mcpTools: r,
          mcpDirectMode: n,
          mcpMetaToolFallback: s,
          enableMcp: o,
          mcpFileSystemModeActive: i,
          instructionToolNames: a
        } = e;
        return !0 === t?.enabled ? Nd(t, r, a) : !0 === s && !0 === o && !0 !== n && !0 !== i && r.length > 0 ? function (e, t, r) {
          const n = new Map((t?.mcpDescriptors ?? []).filter(e => e.serverIdentifier !== gt.iKs).map(e => [e.serverIdentifier, e])),
            s = new Map();
          for (const t of e) {
            if (Od(t)) continue;
            const e = s.get(t.clientKey);
            void 0 !== e ? e.push(t) : s.set(t.clientKey, [t]);
          }
          const o = [];
          for (const [e, t] of s) {
            const r = t[0];
            if (void 0 === r) continue;
            const s = n.get(e);
            o.push(new Uc.UC({
              serverIdentifier: e,
              serverName: void 0 !== s?.serverName && s.serverName.length > 0 ? s.serverName : r.providerIdentifier,
              folderPath: s?.folderPath,
              serverUseInstructions: s?.serverUseInstructions,
              plugin: r.plugin ?? s?.plugin,
              marketplace: r.marketplace ?? s?.marketplace,
              pluginDbId: r.pluginId ?? s?.pluginDbId,
              marketplaceId: r.marketplaceId ?? s?.marketplaceId,
              tools: t.map(Fd)
            }));
          }
          const i = new Uc.U_({
            enabled: !0,
            mcpDescriptors: o
          });
          return Ud(i, e, r) ?? i;
        }(r, t, a) : Nd(t, r, a);
      }
      function Ld(e) {
        if (e.length <= 64) return e;
        const t = (0, J.createHash)("sha256").update(e).digest("hex").substring(0, 7);
        return e.substring(0, 57) + t;
      }
      function jd(e, t = {}) {
        if (null == e || "object" != typeof e || Array.isArray(e)) return {
          type: "object",
          properties: {}
        };
        const r = e;
        return !r.properties || "object" == typeof r.properties && !Array.isArray(r.properties) && 0 === Object.keys(r.properties).length ? {
          type: "object",
          properties: {}
        } : t.convertTupleSchemaToDraft2020_12 ? Cr(r) : r;
      }
      function Gd(e, t = {}) {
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
          d = Ad(l);
        if ("success" !== e.result.case) switch (e.result.case) {
          case "error":
            {
              const t = e.result.value.recovery,
                s = i ?? "the requested tool",
                o = Bd(e.result.value.error);
              Rd(t, {
                toolName: s,
                server: u,
                stateHandler: l,
                notFoundMessage: Cd({
                  toolName: s,
                  getMcpToolsToolName: n,
                  mcpFileSystemOptions: r
                }),
                sourceError: o
              }), Jd(o, {
                toolName: s,
                getMcpToolsToolName: n,
                mcpFileSystemOptions: r,
                readToolDefReminder: a,
                invalidArgsToolDefReminder: c,
                stateHandler: l
              });
            }
          case "rejected":
            throw new qr(e.result.value.reason || "Tool rejected");
          case "permissionDenied":
            throw new cd({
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
              if (!(void 0 !== i && (i.outcome === gc.tX.CHANGED || i.outcome === gc.tX.REMOVED || i.outcome === gc.tX.REFRESH_FAILED)) && s && o.length > 0) {
                const e = `${s}-`;
                if (!o.some(t => t.startsWith(e))) {
                  const e = Ed({
                    getMcpToolsToolName: n,
                    mcpFileSystemOptions: r
                  });
                  throw new pd(s, e);
                }
              }
              const a = Cd({
                toolName: t,
                getMcpToolsToolName: n,
                mcpFileSystemOptions: r
              });
              throw Rd(i, {
                toolName: t,
                server: u,
                stateHandler: l,
                notFoundMessage: a,
                sourceError: new hd({
                  errorMessage: a
                })
              }), new hd({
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
                o = s.length > 0 ? `Available servers: ${s.join(", ")}` : `No MCP servers available. ${Ed({
                  getMcpToolsToolName: n,
                  mcpFileSystemOptions: r
                })}`;
              throw new pd(t, o);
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
        return new Fc.QN({
          result: {
            case: "success",
            value: p
          }
        });
      }
      function zd(e) {
        return "success" === e.result.case && e.result.value.isError ? {
          success: !1,
          errorClassification: "tool_error"
        } : {
          success: !0
        };
      }
      const Hd = 5e3;
      function Wd(e) {
        return `Tool call released early after ${Math.max(1, Math.round(e.runtimeMs / 1e3))}s: a new user message is arriving. The in-flight request to "${e.toolName}" on "${e.server}" was cancelled (any result it still produces will be discarded). This tool's server declares it read-only; that declaration is not verified, so if this call's effects or completion matter, re-run the tool or check state directly rather than assuming nothing changed. Handle the user's message first.`;
      }
      function Kd(e) {
        return new gc.QW({
          content: [new gc._Z({
            content: {
              case: "text",
              value: new gc.zN({
                text: Wd(e)
              })
            }
          })],
          isError: !1
        });
      }
      const Vd = 1500;
      const Yd = (e, t, r = {}) => {
        const n = e.get(gt.Yib),
          s = t.description ?? "";
        return {
          toolIdentifier: "MCP",
          mcpToolSource: {
            serverIdentifier: t.clientKey,
            toolName: t.toolName
          },
          name: r.name ?? Ld((o = t.name, o.replace(/[^a-zA-Z0-9_-]/g, "_"))),
          descriptionGenerator: e => s,
          parameters: (0, rt.Og)(jd(t.inputSchema, {
            convertTupleSchemaToDraft2020_12: r.convertTupleSchemaToDraft2020_12
          })),
          render: dp,
          execute: $r(nt.L5(), async (s, o, i, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = od(c, (0, d.VI)(s.withName("mcpExecute")), !1),
                u = i,
                p = new gc.E_({
                  name: t.name,
                  args: Object.fromEntries(Object.entries(u).map(([e, t]) => [e, St.Value.fromJson(t)])),
                  toolCallId: a.toolCallId,
                  providerIdentifier: t.providerIdentifier,
                  toolName: t.toolName,
                  serverIdentifier: t.clientKey
                }),
                m = new Fc.nz({
                  args: p,
                  result: void 0
                });
              return await o.executeToolCall(l.ctx, Md(m), a.toolCallId, async s => {
                ad.info(s, "MCP tool call", {
                  mcpServer: t.providerIdentifier,
                  mcpToolName: t.toolName
                });
                const o = se(s);
                o.trackMcpToolCall(s, {
                  toolCallId: a.toolCallId,
                  name: t.toolName,
                  mcpServerName: t.providerIdentifier,
                  origin: gd(t.clientKey),
                  plugin: t.plugin,
                  marketplace: t.marketplace,
                  pluginId: t.pluginId,
                  marketplaceId: t.marketplaceId
                });
                const i = JSON.stringify(u);
                let c;
                try {
                  const l = (e, t) => n.execute(e.with(Ir, a), t, {
                      execId: wr(a.toolCallId),
                      hookContextCollector: a.hookContextCollector
                    }),
                    u = yc({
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
                        conversationId: (0, O.Hv)(s)
                      }
                    });
                  c = await u(s, p);
                  const d = Gd(c, {
                    requestedToolName: t.toolName,
                    catalogServer: t.providerIdentifier,
                    stateHandler: a.stateHandler,
                    invalidArgsToolDefReminder: ud
                  });
                  return o.trackMcpToolCallResult(s, {
                    toolCallId: a.toolCallId,
                    toolName: t.toolName,
                    mcpServerName: t.providerIdentifier,
                    paramsJson: i,
                    ...zd(d),
                    ...Ou($u(c))
                  }), d;
                } catch (e) {
                  const r = e instanceof Jr ? e : Bd(e instanceof Error ? e.message : String(e), e);
                  if (o.trackMcpToolCallResult(s, {
                    toolCallId: a.toolCallId,
                    toolName: t.toolName,
                    mcpServerName: t.providerIdentifier,
                    paramsJson: i,
                    success: !1,
                    errorMessage: r instanceof Error ? r.message : String(r),
                    errorClassification: Id(r),
                    ...xd(c, e)
                  }), e instanceof Jr) throw e;
                  Jd(r, {
                    toolName: t.toolName,
                    invalidArgsToolDefReminder: ud,
                    stateHandler: a.stateHandler
                  });
                }
              }, e => Md(new Fc.nz({
                ...m,
                result: e
              })), a.hookContextCollector);
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              id(c);
            }
          }, Md(new Fc.nz())),
          serializeError: e => {
            if (e instanceof cd) return Md(new Fc.nz({
              result: ld(e)
            }));
            if (e instanceof qr) return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "rejected",
                  value: new gc.xo({
                    reason: e.message
                  })
                }
              })
            }));
            if (e instanceof Br) return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "error",
                  value: new Fc.jZ({
                    error: e.clientVisibleErrorMessage,
                    readToolDefReminder: e.modelVisibleErrorMessage,
                    systemReminders: lp(e.systemReminders)
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return Md(new Fc.nz({
              result: new Fc.QN({
                result: {
                  case: "error",
                  value: new Fc.jZ({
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
      function Zd(e) {
        return null === e || "object" != typeof e || Array.isArray(e) ? void 0 : e;
      }
      const Qd = U({
          name: "mcp_description_for_mcp_alias"
        }),
        Xd = U({
          name: "mcp_envelope_fields_in_arguments"
        }),
        ep = U({
          name: "mcp_write_to_file_in_arguments"
        }),
        tp = U({
          name: "mcp_smart_mode_keys_in_arguments"
        }),
        rp = U({
          name: "mcp_schema_key_spelling"
        }),
        np = U({
          name: "mcp_argument_envelope"
        }),
        sp = U({
          name: "mcp_stringified_object_argument"
        }),
        op = U({
          name: "mcp_schema_unmatched_key_rename"
        }),
        ip = U({
          name: "mcp_schema_scalar_array_wrap"
        }),
        ap = U({
          name: "mcp_missing_required_arguments",
          refusalReasons: ["missing_required_arguments"]
        });