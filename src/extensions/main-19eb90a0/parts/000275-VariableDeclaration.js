const U = nt.RZ(() => nt.KC([nt.ch(), nt.zM(), nt.ai(), nt.Yj(), nt.g1(U), nt.YO(U)])),
          F = nt.g1(U).optional().describe(A ? "Arguments to pass to the tool, as described by the tool descriptor." : "Arguments to pass to the MCP tool, as described in the tool descriptor."),
          $ = nt.Ik({
            server: nt.Yj().describe("Identifier of the MCP server hosting the tool."),
            toolName: nt.Yj().describe("Name of the MCP tool to invoke."),
            arguments: F
          }),
          j = A ? nt.Ik({
            namespace: nt.Yj().describe("Dynamic namespace hosting the tool, e.g. an MCP server."),
            toolName: nt.Yj().describe("Name of the tool to invoke.")
          }) : $.omit({
            arguments: !0
          }),
          z = nt.Yj().describe("Short plain-language description of what this call will do. One sentence naming the outcome and where it applies (channel, page, file, or service) when known. Do not include tool names, argument keys, or JSON."),
          H = nt.Ik({
            description: z.optional()
          }),
          W = J.approvalRetryParametersSchema,
          K = J.offersApprovalRetryParameters,
          V = nt.Ik({
            description: z,
            ...(K ? {
              requestSmartModeApproval: W.shape.requestSmartModeApproval.default(!1),
              smartModeBlockReason: W.shape.smartModeBlockReason
            } : {})
          }),
          Y = nt.Ik({
            description: z.optional(),
            ...W.shape
          }),
          Z = x && B && void 0 !== E,
          Q = Z ? nt.Ik({
            write_to_file: nt.zM().optional().describe("When true, the tool's result is written to a file under agent-tools/ in the workspace instead of being returned inline, regardless of its size; the result then reports the file path, size, and line count. Use it when you expect a large result that you want to read selectively or pass on to another tool by path. System reminders attached to the call are still returned inline.")
          }).shape : {},
          X = e => {
            const t = (e => {
                const t = Zd(e.arguments)?.write_to_file,
                  r = e.server ?? e.namespace;
                if ("boolean" != typeof t || "string" != typeof r || "string" != typeof e.toolName) return;
                let n;
                if (zc(r)) n = y?.getTool(e.toolName)?.parameters.jsonSchema;else {
                  const t = q.get(r)?.tools.find(t => t.toolName === e.toolName);
                  n = void 0 === t ? void 0 : (0, gt.Hvh)(t);
                }
                const s = Zd(Zd(n)?.properties);
                return void 0 === s || "write_to_file" in s ? void 0 : t;
              })(e),
              r = "boolean" == typeof e.write_to_file ? e.write_to_file : !0 === t;
            if (void 0 === t) return {
              writeToFile: r,
              arguments: void 0
            };
            const {
              write_to_file: n,
              ...s
            } = Zd(e.arguments) ?? {};
            return {
              writeToFile: r,
              arguments: s
            };
          },
          ee = A ? j.extend({
            mcpDetails: V.optional().describe("MCP-specific call metadata. Set this only when invoking a tool from an external MCP namespace; omit it for first-party tools in the cursor namespace."),
            ...Q,
            arguments: F
          }) : j.extend({
            ...H.shape,
            ...(K ? W.shape : {}),
            ...Q,
            arguments: F
          }),
          te = A ? $.extend({
            ...H.shape,
            ...W.shape,
            mcpDetails: Y.optional()
          }).transform(({
            mcpDetails: e,
            ...t
          }) => ({
            ...t,
            description: e?.description ?? t.description,
            requestSmartModeApproval: e?.requestSmartModeApproval ?? t.requestSmartModeApproval,
            smartModeBlockReason: e?.smartModeBlockReason ?? t.smartModeBlockReason
          })) : $.extend({
            ...H.shape,
            ...(K ? W.shape : {})
          }),
          re = nt.vk(e => {
            if (null === e || "object" != typeof e || Array.isArray(e)) return e;
            const t = {
              ...e
            };
            if (A) {
              void 0 !== t.namespace && (t.server = t.namespace, delete t.namespace);
              const e = [void 0 === t.server ? "namespace" : void 0, void 0 === t.toolName ? "toolName" : void 0].filter(e => void 0 !== e);
              if (e.length > 0) throw new Error(`Missing required ${1 === e.length ? "field" : "fields"}: ${e.join(", ")}. Re-issue the call with the tool's identity set; \`arguments\` alone does not identify the tool.`);
            }
            void 0 !== t.descriptionForMcp && (t.description ??= t.descriptionForMcp, delete t.descriptionForMcp, G(Qd.applied(void 0)));
            const r = t.arguments;
            if ("string" == typeof r) {
              const e = Dc(r);
              if (void 0 === e) {
                const e = G(Pc.refused("unparseable_arguments", "Failed to parse arguments string as JSON object. Re-issue the call with `arguments` as a JSON object literal rather than a quoted string."));
                throw new Error(e.message);
              }
              G(Pc.applied(void 0, {
                log: {
                  repaired: e.repaired
                }
              }));
              const n = e.args,
                s = [];
              if (e.repaired) {
                const e = n.mcpDetails;
                void 0 !== e && (delete n.mcpDetails, t.mcpDetails ??= e, s.push("mcpDetails"));
                const r = n.descriptionForMcp;
                void 0 !== r && (delete n.descriptionForMcp, t.description ??= r, s.push("descriptionForMcp"));
              }
              const o = e.envelopeFields?.description;
              void 0 !== o && void 0 === t.description && (t.description = o, s.push("description")), s.length > 0 && G(Xd.applied(void 0, {
                log: {
                  fields: s.join(",")
                }
              })), t.arguments = n;
            }
            if (x) {
              const e = X(t).arguments;
              void 0 !== e && (t.arguments = e, G(ep.applied(void 0)));
            }
            const n = t.arguments;
            if (K && null != n && "object" == typeof n && !Array.isArray(n)) {
              const e = n;
              if ("requestSmartModeApproval" in e || "smartModeBlockReason" in e) {
                const r = {
                  ...e
                };
                t.requestSmartModeApproval ??= r.requestSmartModeApproval, t.smartModeBlockReason ??= r.smartModeBlockReason, delete r.requestSmartModeApproval, delete r.smartModeBlockReason, t.arguments = r, G(tp.applied(void 0));
              }
            }
            return t;
          }, te),
          ne = e => {
            const t = q.get(e.serverIdentifier);
            return void 0 === t ? "no-server" : (t.tools ?? []).some(t => t.toolName === e.toolName) ? "ok" : "no-tool";
          },
          oe = new WeakMap(),
          ie = new Map(),
          ae = async e => {
            const r = e.serverIdentifier,
              n = async n => {
                const s = await async function (e, t, r) {
                  const n = await Pl(e, t, new gc.Km({
                    serverIdentifiers: r.serverIdentifiers,
                    refreshPolicy: r.refreshPolicy
                  }));
                  if (void 0 === n) return;
                  const s = new Set(r.serverIdentifiers);
                  return (0 === s.size ? n.servers : n.servers.filter(e => s.has(e.serverIdentifier))).map(Al);
                }(e.ctx, t, {
                  serverIdentifiers: [e.serverIdentifier],
                  refreshPolicy: gc.ew.FORCE_IF_MISSING
                });
                if (void 0 === s) return;
                (e => {
                  let t = !1;
                  for (const n of e) {
                    const e = q.get(n.serverIdentifier),
                      s = n.tools ?? [],
                      o = m ? s : s.filter(e => e.toolName !== hu),
                      i = e?.tools ?? [],
                      a = 0 === o.length || 1 === (r = o).length && r[0]?.toolName === hu;
                    if (a && 0 === i.length) continue;
                    const c = a && i.length > 0 ? yd({
                        previousTools: i,
                        incomingTools: o
                      }) : o,
                      l = m ? wd({
                        previousTools: i,
                        incomingTools: c
                      }) : c,
                      u = new Uc.UC({
                        serverIdentifier: n.serverIdentifier,
                        serverName: n.serverName || e?.serverName,
                        plugin: n.plugin || e?.plugin,
                        marketplace: n.marketplace || e?.marketplace,
                        serverUseInstructions: n.serverUseInstructions || e?.serverUseInstructions,
                        folderPath: e?.folderPath ?? n.folderPath,
                        pluginDbId: e?.pluginDbId ?? n.pluginDbId,
                        marketplaceId: e?.marketplaceId ?? n.marketplaceId,
                        tools: l.map(e => {
                          const t = i.find(t => t.toolName === e.toolName);
                          return new Uc.E$({
                            toolName: e.toolName,
                            description: e.description,
                            definitionPath: e.definitionPath || t?.definitionPath,
                            inputSchema: e.inputSchema,
                            inputSchemaJson: e.inputSchemaJson,
                            annotationsJson: e.annotationsJson ?? t?.annotationsJson
                          });
                        })
                      });
                    q.set(n.serverIdentifier, u), t = !0;
                    for (const e of u.tools ?? []) e.definitionPath && D.set(`${n.serverIdentifier}:${e.toolName}`, e.definitionPath);
                  }
                  var r;
                  return t;
                })(s.filter(t => t.serverIdentifier === e.serverIdentifier)) || n.delete(r);
              },
              s = e => {
                let t = e.get(r);
                return void 0 === t && (t = n(e).catch(t => {
                  throw e.delete(r), t;
                }), e.set(r, t)), t;
              };
            if (null !== e.stateHandler && "object" == typeof e.stateHandler) {
              const t = Pd(e.stateHandler);
              let r = oe.get(e.stateHandler);
              return void 0 !== r && r.turnCount === t || (r = {
                turnCount: t,
                inflight: new Map()
              }, oe.set(e.stateHandler, r)), void (await s(r.inflight));
            }
            await s(ie);
          },
          ce = async e => {
            if ("ok" === ne({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName
            })) return;
            await ae(e);
            const t = ne({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName
            });
            "ok" !== t && (e => {
              if ("no-server" === e.status) throw new pd(e.serverIdentifier, `Use ${M} to discover available ${A ? "namespaces" : "servers"}.`);
              throw new hd({
                errorMessage: `Tool ${e.toolName} was not found. Use ${M} to discover available ${A ? "namespaces" : "servers"} and their tools.`
              });
            })({
              serverIdentifier: e.serverIdentifier,
              toolName: e.toolName,
              status: t
            });
          },
          le = async (e, s, p, E) => {
            const P = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const G = od(P, (0, d.VI)(e.withName("callMcpToolExecute")), !1),
                z = Date.now(),
                H = B ? "meta_tool" : "file_system",
                W = a ? ((e, t) => {
                  const r = q.get(e)?.tools.find(e => e.toolName === t);
                  return void 0 === r ? void 0 : (0, gt.Hvh)(r);
                })(p.server, p.toolName) : void 0,
                K = {
                  renameUnmatchedKeys: c,
                  wrapScalarArrayValues: c
                },
                V = void 0 !== W && !0 === u?.() ? function ({
                  args: e,
                  inputSchema: t,
                  options: r = {}
                }) {
                  const n = eu(e, t, r),
                    s = n.arguments;
                  return {
                    arguments: void 0 === s ? void 0 : mu(t, s),
                    normalization: n
                  };
                }({
                  args: p.arguments,
                  inputSchema: W,
                  options: K
                }) : void 0,
                Y = V?.normalization ?? (void 0 === W ? void 0 : eu(p.arguments, W, K)),
                Z = void 0 === Y ? p : {
                  ...p,
                  arguments: V?.arguments ?? Y.arguments
                },
                Q = new L();
              !function (e, t, r, n) {
                void 0 !== n && ((n.renamedKeys > 0 || n.enumValues > 0) && t.report(rp.applied(void 0, {
                  log: {
                    server: r,
                    renamed_keys: n.renamedKeys,
                    enum_values: n.enumValues
                  }
                })), void 0 !== n.envelope && t.report(np.applied(void 0, {
                  log: {
                    server: r,
                    direction: n.envelope
                  }
                })), n.stringifiedObjects > 0 && t.report(sp.applied(void 0, {
                  log: {
                    server: r,
                    count: n.stringifiedObjects
                  }
                })), n.unmatchedRenames.length > 0 && t.report(op.applied(void 0, {
                  log: {
                    server: r,
                    renames: n.unmatchedRenames.join(",")
                  }
                })), n.scalarArrayWraps.length > 0 && t.report(ip.applied(void 0, {
                  log: {
                    server: r,
                    keys: n.scalarArrayWraps.join(",")
                  }
                })), t.flush(e));
              }(G.ctx, Q, Z.server, Y);
              for (const e of Y?.automaticFixes ?? []) l?.(G.ctx, e, Z.server);
              const X = B && (await async function (e, t) {
                  if (!t || !("turns" in t)) return !1;
                  try {
                    const r = await t.turns.at(-1)?.get(e);
                    if (!(r instanceof Wk)) return !1;
                    for (let t = r.steps.length - 1; t >= 0; t--) {
                      const n = await r.steps[t].get(e);
                      if ("toolCall" === n.message.case && "getMcpToolsToolCall" === n.message.value.tool.case && void 0 !== n.message.value.tool.value.args?.pattern) return !0;
                    }
                  } catch {
                    return !1;
                  }
                  return !1;
                }(G.ctx, E.stateHandler)),
                ee = (e, t, r) => {
                  const n = Date.now() - z;
                  let s = 0;
                  if ("success" === t.result.case) for (const e of t.result.value.content) "text" === e.content.case ? s += void 0 === e.content.value.outputLocation ? Buffer.byteLength(e.content.value.text, "utf8") : Number(e.content.value.outputLocation.sizeBytes) : "image" === e.content.case && (s += e.content.value.data.length);
                  Na(e, {
                    mcpMode: H,
                    durationMs: n,
                    success: !0,
                    responseBytes: s,
                    calledWithoutReadDef: r
                  }), X && $a(e, "success");
                },
                te = (e, t) => {
                  const {
                      failureReason: n,
                      retryable: s,
                      calledWithoutReadDef: o,
                      error: i
                    } = t,
                    a = Date.now() - z;
                  Na(e, {
                    mcpMode: H,
                    durationMs: a,
                    success: !1,
                    failureReason: n,
                    retryable: s,
                    calledWithoutReadDef: o
                  }), void 0 !== i && uc(e, i, {
                    tool: r,
                    failureReason: n,
                    retryable: s,
                    server: Z.server,
                    toolName: Z.toolName,
                    mcpMode: H,
                    durationMs: a
                  }), X && $a(e, n === Wa ? "tool_not_found" : "error");
                };
              if (!n && !B) throw new Error("MCP file system options are required for CallMcpTool");
              if (!m && Z.toolName === hu) throw new Br(ir.UNEXPECTED_ENVIRONMENT, {
                error: "Interactive MCP authentication is only available in the Cursor desktop IDE.",
                clientVisibleErrorMessage: h?.clientVisible ?? "Interactive MCP authentication is only available in the Cursor desktop IDE.",
                modelVisibleErrorMessage: h?.modelVisible ?? "Interactive MCP authentication is not available in this agent environment. Ask the user to authenticate the MCP server in the Cursor desktop IDE, then retry."
              });
              if (Z.toolName === hu && !(0, gt.N1y)(Z.server.trim())) {
                const e = `"${Z.server}" is a built-in Cursor server that does not use interactive authentication.`;
                throw new Br(ir.UNEXPECTED_ENVIRONMENT, {
                  error: e,
                  clientVisibleErrorMessage: e,
                  modelVisibleErrorMessage: `${e} If its tools are failing, the failure is not an authentication problem; read the tool error and address that instead.`
                });
              }
              const re = function (e) {
                const t = e.isMcpToolBlocked;
                if (!0 !== t?.({
                  serverIdentifier: e.server,
                  toolName: e.toolName
                })) return;
                const r = function (e) {
                  const t = (e.descriptor?.tools ?? []).map(e => e.toolName);
                  if (0 === t.length || t.includes(e.toolName)) return;
                  const r = t.filter(t => !e.isMcpToolBlocked({
                      serverIdentifier: e.server,
                      toolName: t
                    })),
                    n = 0 === r.length ? `"${e.server}" has no tools you can call.` : `Tools you can call on "${e.server}": ${r.join(", ")}.`;
                  return `Tool ${e.toolName} was not found on "${e.server}". ${n}`;
                }({
                  server: e.server,
                  toolName: e.toolName,
                  descriptor: e.descriptor,
                  isMcpToolBlocked: t
                });
                if (void 0 !== r) return {
                  failureReason: Wa,
                  error: new hd({
                    errorMessage: r
                  })
                };
                const n = `Tool "${e.toolName}" on "${e.server}" is not available in this agent context.`;
                return {
                  failureReason: Za,
                  error: new Br(ir.UNEXPECTED_ENVIRONMENT, {
                    error: n,
                    clientVisibleErrorMessage: n,
                    modelVisibleErrorMessage: `${n} ${e.modelSuffix ?? "It speaks to the end user on the parent agent's behalf and is reserved for the parent agent. Include anything you want communicated in your final response instead."}`
                  })
                };
              }({
                server: Z.server,
                toolName: Z.toolName,
                modelSuffix: v,
                descriptor: q.get(Z.server),
                isMcpToolBlocked: w
              });
              if (void 0 !== re) throw te(G.ctx, {
                failureReason: re.failureReason,
                retryable: !1,
                calledWithoutReadDef: !1
              }), re.error;
              if (void 0 !== y && !y.isEmpty() && zc(Z.server)) {
                const e = y.getTool(Z.toolName);
                if (ad.info(G.ctx, "Built-in tool dispatch via CallDynamicTool", {
                  toolName: Z.toolName,
                  found: void 0 !== e
                }), void 0 === e) {
                  const e = y.getToolNames(),
                    t = 0 === e.length ? `No built-in tools are available ${A ? "in namespace" : "on server"} "${Z.server}".` : `Built-in tool "${Z.toolName}" not found ${A ? "in namespace" : "on server"} "${Z.server}". Available tools: ${e.join(", ")}. Use ${M} to discover their schemas.`;
                  throw Na(G.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - z,
                    success: !1,
                    failureReason: Wa
                  }), X && $a(G.ctx, "tool_not_found"), new Br(ir.UNEXPECTED_ENVIRONMENT, {
                    error: t,
                    clientVisibleErrorMessage: t,
                    modelVisibleErrorMessage: t
                  });
                }
                if (x) {
                  const e = (0, gt.IGV)(Z.arguments);
                  if (e.length > 0) throw nd(Z.toolName, e);
                }
                const t = JSON.stringify(Z.arguments ?? {}),
                  r = async function* () {
                    yield t;
                  }();
                try {
                  const t = await ar(e, G.ctx, s, r, E),
                    n = await lr(G.ctx, e, t, {
                      allTools: y.getDescriptionProps().allTools,
                      blobStore: E.stateHandler?.getBlobStore?.()
                    });
                  if ("error" in t) {
                    const e = n.content.filter(e => "text" === e.type).map(e => e.text).join("\n") || "Dynamic tool execution failed";
                    throw new dd(t.errorClassification, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e,
                      systemReminders: n.systemReminders
                    });
                  }
                  const o = function (e) {
                    const t = e.content.map(e => "text" === e.type ? new gc._Z({
                      content: {
                        case: "text",
                        value: new gc.zN({
                          text: e.text
                        })
                      }
                    }) : "image" === e.type ? new gc._Z({
                      content: {
                        case: "image",
                        value: new gc.do({
                          data: Buffer.from(e.data, "base64"),
                          mimeType: e.mimeType ?? "image/png"
                        })
                      }
                    }) : new gc._Z({
                      content: {
                        case: "text",
                        value: new gc.zN({
                          text: JSON.stringify(e)
                        })
                      }
                    }));
                    return new Fc.QN({
                      result: {
                        case: "success",
                        value: new gc.QW({
                          content: t,
                          isError: e.isError,
                          systemReminders: (e.systemReminders ?? []).map(e => new gc.Kp({
                            body: e
                          }))
                        })
                      }
                    });
                  }(n);
                  return Na(G.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - z,
                    success: !0
                  }), X && $a(G.ctx, "success"), o;
                } catch (e) {
                  throw Na(G.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - z,
                    success: !1,
                    failureReason: ec
                  }), X && $a(G.ctx, "error"), e;
                }
              }
              if (o && (await ce({
                ctx: G.ctx,
                serverIdentifier: Z.server,
                toolName: Z.toolName,
                stateHandler: E.stateHandler
              })), void 0 !== Y && Y.missingRequired.length > 0 && 0 === Y.undeclaredKeys.length) {
                const e = Q.report(ap.refused("missing_required_arguments", (F = Z.toolName, $ = Y.missingRequired, j = JSON.stringify(W), `The call to ${F} was not sent: it is missing the required ${1 === $.length ? "argument" : "arguments"} ${$.join(", ")}. Input schema:\n${j}\nRebuild the arguments from this schema before retrying.`), {
                  server: Z.server,
                  missing: Y.missingRequired.length
                }));
                Q.flush(G.ctx);
                const t = new bd(e.message);
                throw te(G.ctx, {
                  failureReason: Xa,
                  retryable: !1,
                  calledWithoutReadDef: !1,
                  error: t
                }), t;
              }
              const ne = ((e, t, r) => {
                  if (!r) return {
                    kind: "read"
                  };
                  const n = q.get(e);
                  if (!n) return B && 0 === q.size ? {
                    kind: "read"
                  } : {
                    kind: "noServer",
                    serverIdentifier: e
                  };
                  const s = `${e}:${t}`,
                    o = D.get(s);
                  return o ? r.hasReadPath((0, g.nr)(o)) ? {
                    kind: "read"
                  } : {
                    kind: "unread",
                    unreadPath: o
                  } : B ? {
                    kind: "read"
                  } : {
                    kind: "noTool",
                    toolName: t,
                    serverPath: n.folderPath
                  };
                })(Z.server, Z.toolName, E.stateHandler),
                oe = "unread" === ne.kind;
              let ie;
              ad.info(G.ctx, "MCP tool call", {
                server: Z.server,
                toolName: Z.toolName,
                calledWithoutReadDef: oe,
                ...(oe && {
                  unreadPath: ne.unreadPath
                })
              }), "unread" === ne.kind && (ie = B ? `You called this tool without first discovering its schema via ${M}. For future calls, call ${M} with {"${A ? "namespace" : "server"}":"${Z.server}","toolName":"${Z.toolName}"} before calling ${r}.` : `You called this MCP tool without first reading its schema/descriptor file. For future calls to this tool, please read the tool definition at "${ne.unreadPath}" first to ensure you're using the correct parameters.`);
              const ae = D.get(`${Z.server}:${Z.toolName}`),
                le = (() => void 0 !== ie ? ie : B ? `The ${A ? "namespace" : "MCP server"} rejected these arguments as invalid. Before retrying, call ${M} with {"${A ? "namespace" : "server"}":"${Z.server}","toolName":"${Z.toolName}"} and rebuild the arguments from the returned input schema.` : void 0 !== ae ? `The MCP server rejected these arguments as invalid. Before retrying, read the tool definition at "${ae}" and rebuild the arguments from that schema.` : `The MCP server rejected these arguments as invalid. Before retrying, read the MCP server descriptor files for "${Z.server}" and the tool definition for "${Z.toolName}" so the arguments match the schema.`)(),
                ue = q.get(Z.server);
              void 0 !== ue && (G.span.setAttribute("serverName", Z.server), ue.tools.some(e => e.toolName === Z.toolName) && G.span.setAttribute("toolName", Z.toolName));
              const de = ue?.serverName ?? Z.server,
                pe = ue?.plugin,
                me = ue?.marketplace,
                he = ue?.pluginDbId,
                fe = ue?.marketplaceId;
              if (m && Z.toolName === hu) {
                const e = Z.server.trim();
                if (0 === e.length) {
                  const e = "Missing serverIdentifier or toolCallId";
                  throw new Br(ir.INVALID_ARGS, {
                    error: e,
                    clientVisibleErrorMessage: e,
                    modelVisibleErrorMessage: e
                  });
                }
                const t = new Nc.QZ({
                    serverIdentifier: e,
                    toolCallId: E.toolCallId
                  }),
                  r = qd(new Nc.NX({
                    args: t
                  }));
                await s.emitPartialToolCall(G.ctx, E.toolCallId, r), await s.recordPendingToolCall(G.ctx, E.toolCallId, r);
                const n = se(G.ctx);
                n.trackMcpToolCall(G.ctx, {
                  toolCallId: E.toolCallId,
                  name: Z.toolName,
                  mcpServerName: de,
                  origin: gd(Z.server),
                  plugin: pe,
                  marketplace: me,
                  pluginId: he,
                  marketplaceId: fe
                });
                const o = JSON.stringify(Z.arguments ?? {});
                try {
                  const a = await (0, i.NN)(s.listener, G.ctx, t),
                    c = "rejected" === a.result.case ? a.result.value.reason || "User rejected MCP authentication" : void 0,
                    l = void 0 === c ? function (e) {
                      return new Fc.QN({
                        result: {
                          case: "success",
                          value: new gc.QW({
                            content: [new gc._Z({
                              content: {
                                case: "text",
                                value: new gc.zN({
                                  text: `Successfully authenticated MCP server: ${e}. The server's tools should now be available.`
                                })
                              }
                            })],
                            isError: !1
                          })
                        }
                      });
                    }(e) : (U = c, new Fc.QN({
                      result: {
                        case: "rejected",
                        value: new gc.xo({
                          reason: U
                        })
                      }
                    }));
                  if (void 0 === c) n.trackMcpToolCallResult(G.ctx, {
                    toolCallId: E.toolCallId,
                    toolName: Z.toolName,
                    mcpServerName: de,
                    paramsJson: o,
                    success: !0
                  }), ee(G.ctx, l, oe);else {
                    const e = new qr(c);
                    n.trackMcpToolCallResult(G.ctx, {
                      toolCallId: E.toolCallId,
                      toolName: Z.toolName,
                      mcpServerName: de,
                      paramsJson: o,
                      success: !1,
                      errorMessage: e.message,
                      errorClassification: Id(e),
                      ...Ou(Fu(e))
                    }), te(G.ctx, {
                      failureReason: Za,
                      retryable: !1,
                      calledWithoutReadDef: oe,
                      error: e
                    });
                  }
                  return await s.executeToolCall(G.ctx, r, E.toolCallId, async () => l, () => qd(new Nc.NX({
                    args: t,
                    result: new Nc.wT({
                      result: void 0 === c ? {
                        case: "success",
                        value: new Nc.Ib({
                          serverIdentifier: e
                        })
                      } : {
                        case: "rejected",
                        value: new Nc.P2({
                          reason: c
                        })
                      }
                    })
                  })), E.hookContextCollector), l;
                } catch (e) {
                  throw n.trackMcpToolCallResult(G.ctx, {
                    toolCallId: E.toolCallId,
                    toolName: Z.toolName,
                    mcpServerName: de,
                    paramsJson: o,
                    success: !1,
                    errorMessage: e instanceof Error ? e.message : String(e),
                    errorClassification: e instanceof Error ? Id(e) : ir.OTHER_ERROR,
                    ...Ou(Fu(e))
                  }), te(G.ctx, {
                    failureReason: e instanceof qr ? Za : ec,
                    retryable: !1,
                    calledWithoutReadDef: oe,
                    error: e
                  }), e;
                }
              }
              const ge = x && void 0 !== Z.arguments ? await async function (e, {
                  args: t,
                  getReadExecutor: r,
                  toolCallId: n,
                  routeUnavailableReason: s
                }) {
                  const o = (0, gt.IGV)(t);
                  if (0 === o.length) return [];
                  const i = void 0 === s ? "this environment's tool executor does not support them" : await s();
                  if (void 0 !== i) throw rd(`"${gt.Eyz}" arguments can't be used here: ${i}. Read the file and pass its contents instead.`);
                  const a = await (0, gt.vr_)(e, {
                    paths: o,
                    getReadExecutor: r,
                    toolCallId: n
                  });
                  if ("failed" === a.kind) throw rd(a.failure.message);
                  return a.descriptors;
                }(G.ctx, {
                  args: Z.arguments,
                  getReadExecutor: () => T?.() ?? t.get(Cc(f) ? gt.Mfc : gt._As),
                  toolCallId: E.toolCallId,
                  routeUnavailableReason: void 0 === C ? void 0 : () => C(G.ctx, de)
                }) : [],
                ye = 0 === (N = ge).length ? void 0 : N.map(e => ({
                  path: e.path,
                  size_bytes: Number(e.sizeBytes)
                })),
                we = function (e) {
                  return 0 === e.length ? void 0 : e.map(e => ({
                    path: e.path,
                    sha256: e.sha256,
                    size_bytes: Number(e.sizeBytes)
                  }));
                }(ge),
                ve = new gc.E_({
                  name: `${Z.server}-${Z.toolName}`,
                  args: Object.fromEntries(Object.entries(Z.arguments ?? {}).map(([e, t]) => [e, St.Value.fromJson(t)])),
                  toolCallId: E.toolCallId,
                  providerIdentifier: de,
                  toolName: Z.toolName,
                  serverIdentifier: Z.server,
                  symbolicPathArguments: ge,
                  argumentsRepaired: void 0 !== V && 0 === ge.length
                }),
                _e = new Fc.nz({
                  args: ve,
                  result: void 0,
                  description: Z.description
                });
              return await s.executeToolCall(G.ctx, Md(_e), E.toolCallId, async e => {
                const r = se(e);
                r.trackMcpToolCall(e, {
                  toolCallId: E.toolCallId,
                  name: Z.toolName,
                  mcpServerName: de,
                  origin: gd(Z.server),
                  plugin: pe,
                  marketplace: me,
                  pluginId: he,
                  marketplaceId: fe
                });
                const o = JSON.stringify(Z.arguments ?? {}),
                  i = ue?.tools.find(e => e.toolName === Z.toolName),
                  a = s.getAbortSignal?.(e) ?? e.signal,
                  {
                    approval: c,
                    skipApproval: l
                  } = await J.review(e, {
                    meta: E,
                    args: Z,
                    descriptor: ue,
                    toolDescriptor: i,
                    toolDefinitionPath: ae,
                    serverDisplayName: de,
                    mcpMode: H,
                    symbolicPathArgumentsForClassifier: ye,
                    symbolicPathArgumentBindings: we,
                    abortSignal: a,
                    onRejectWithoutNativeApproval: t => {
                      const n = new qr("Smart Mode preflight rejected the MCP call");
                      r.trackMcpToolCallResult(e, {
                        toolCallId: E.toolCallId,
                        toolName: Z.toolName,
                        mcpServerName: de,
                        paramsJson: o,
                        success: !1,
                        errorMessage: n.message,
                        errorClassification: Id(n),
                        ...Ou(Fu(t))
                      }), te(e, {
                        failureReason: Za,
                        retryable: !1,
                        calledWithoutReadDef: oe,
                        error: n
                      });
                    }
                  });
                let u;
                void 0 !== c ? ve.smartModeApproval = c : l && (ve.skipApproval = !0);
                try {
                  if (a.aborted) throw new Dr();
                  const n = (e, t) => R.execute(e.with(Ir, E), t, {
                      execId: wr(E.toolCallId),
                      hookContextCollector: E.hookContextCollector
                    }),
                    s = _ && !0 === (0, ma.yC)(i?.annotationsJson)?.readOnlyHint ? E.contextInjectionSignal : void 0;
                  let l;
                  const d = async (e, t) => {
                      if (void 0 === s) return n(e, t);
                      const r = await async function (e) {
                        const {
                            toolCtx: t,
                            steerSignal: r,
                            minRuntimeMs: n,
                            drainMs: s = Vd,
                            run: o
                          } = e,
                          i = Date.now(),
                          [a, c] = t.withCancel();
                        let l,
                          u,
                          d,
                          p,
                          m = !1;
                        const h = new Promise(e => {
                            p = e;
                          }),
                          f = () => {
                            m || (m = !0, c(new Error("MCP call released early: a user steer was admitted")), u = setTimeout(() => {
                              p?.();
                            }, s));
                          },
                          g = () => {
                            if (m || void 0 !== l) return;
                            const e = n - (Date.now() - i);
                            e <= 0 ? f() : l = setTimeout(f, e);
                          };
                        try {
                          r.hasPendingUserInjections() ? g() : d = r.onUserInjectionAdmitted(() => {
                            g();
                          });
                          const e = o(a).then(e => ({
                              kind: "settled",
                              execResult: e
                            }), e => ({
                              kind: "errored",
                              error: e
                            })),
                            n = await Promise.race([e, h.then(() => ({
                              kind: "drain_expired"
                            }))]);
                          if ("drain_expired" === n.kind) return e.catch(() => {}), {
                            kind: "steer_released",
                            runtimeMs: Date.now() - i
                          };
                          if ("errored" === n.kind) {
                            if (m && !t.signal.aborted) return {
                              kind: "steer_released",
                              runtimeMs: Date.now() - i,
                              execErrorAfterRelease: n.error
                            };
                            throw n.error;
                          }
                          return {
                            kind: "completed",
                            execResult: n.execResult
                          };
                        } finally {
                          void 0 !== l && clearTimeout(l), void 0 !== u && clearTimeout(u), d?.();
                        }
                      }({
                        toolCtx: e,
                        steerSignal: s,
                        minRuntimeMs: b,
                        drainMs: S,
                        run: e => n(e, t)
                      });
                      return "completed" === r.kind ? r.execResult : (l = r, new gc.iz({
                        result: {
                          case: "success",
                          value: Kd({
                            server: Z.server,
                            toolName: Z.toolName,
                            runtimeMs: r.runtimeMs
                          })
                        }
                      }));
                    },
                    p = yc({
                      executor: R,
                      providerIdentifier: de,
                      toolName: Z.toolName,
                      executeFn: d,
                      hookOptions: {
                        resourceAccessor: t,
                        enableExecuteHookExec: k,
                        configuredSteps: f?.hooksConfig?.configuredSteps,
                        model: I,
                        hookContextCollector: E.hookContextCollector
                      },
                      requestContext: {
                        toolCallId: E.toolCallId,
                        model: I,
                        conversationId: (0, O.Hv)(e)
                      }
                    });
                  if (u = await p(e, ve), void 0 !== l) {
                    if (ad.info(e, "nal.steer_release.mcp", {
                      server: Z.server,
                      toolName: Z.toolName,
                      runtimeMs: l.runtimeMs,
                      callId: E.toolCallId,
                      ...(void 0 !== l.execErrorAfterRelease ? {
                        execErrorAfterRelease: l.execErrorAfterRelease instanceof Error ? l.execErrorAfterRelease.message : String(l.execErrorAfterRelease)
                      } : {})
                    }), void 0 !== c) try {
                      await J.cancelApproval(e, c);
                    } catch (e) {
                      ad.warn(G.ctx, "Failed to cancel Smart Mode MCP approval request after steer release", {
                        error: e,
                        requestId: c.requestId
                      });
                    }
                    const t = function (e) {
                      return new Fc.QN({
                        result: {
                          case: "success",
                          value: Kd(e)
                        }
                      });
                    }({
                      server: Z.server,
                      toolName: Z.toolName,
                      runtimeMs: l.runtimeMs
                    });
                    return r.trackMcpToolCallResult(e, {
                      toolCallId: E.toolCallId,
                      toolName: Z.toolName,
                      mcpServerName: de,
                      paramsJson: o,
                      success: !0
                    }), ee(e, t, oe), t;
                  }
                } catch (t) {
                  if (void 0 !== c) try {
                    await J.cancelApproval(e, c);
                  } catch (e) {
                    ad.warn(G.ctx, "Failed to cancel Smart Mode MCP approval request", {
                      error: e,
                      requestId: c.requestId
                    });
                  }
                  const s = t instanceof Jr ? t : Bd(t instanceof Error ? t.message : String(t), t);
                  r.trackMcpToolCallResult(e, {
                    toolCallId: E.toolCallId,
                    toolName: Z.toolName,
                    mcpServerName: de,
                    paramsJson: o,
                    success: !1,
                    errorMessage: s instanceof Error ? s.message : String(s),
                    errorClassification: Id(s),
                    ...Ou(Fu(t))
                  }), te(e, {
                    failureReason: Ya,
                    retryable: !1,
                    calledWithoutReadDef: oe,
                    error: s
                  }), Jd(s, {
                    toolName: Z.toolName,
                    getMcpToolsToolName: B ? M : void 0,
                    mcpFileSystemOptions: B ? void 0 : n,
                    readToolDefReminder: ie,
                    invalidArgsToolDefReminder: le,
                    stateHandler: E.stateHandler
                  });
                }
                u = await ed({
                  ctx: e,
                  result: u,
                  resourceAccessor: t,
                  projectDir: f?.mcpFileSystemOptions?.workspaceProjectDir ?? n?.workspaceProjectDir ?? f?.env?.projectFolder,
                  osPlatform: f?.env?.osVersion?.split(" ")[0],
                  toolCallId: E.toolCallId
                });
                try {
                  const t = Gd(u, {
                    mcpFileSystemOptions: B ? void 0 : n,
                    getMcpToolsToolName: B ? M : void 0,
                    requestedServer: Z.server,
                    requestedToolName: Z.toolName,
                    readToolDefReminder: ie,
                    invalidArgsToolDefReminder: le,
                    stateHandler: E.stateHandler
                  });
                  return r.trackMcpToolCallResult(e, {
                    toolCallId: E.toolCallId,
                    toolName: Z.toolName,
                    mcpServerName: de,
                    paramsJson: o,
                    ...zd(t),
                    ...Ou($u(u))
                  }), ee(e, t, oe), t;
                } catch (t) {
                  r.trackMcpToolCallResult(e, {
                    toolCallId: E.toolCallId,
                    toolName: Z.toolName,
                    mcpServerName: de,
                    paramsJson: o,
                    success: !1,
                    errorMessage: t instanceof Error ? t.message : String(t),
                    errorClassification: t instanceof Error ? Id(t) : ir.OTHER_ERROR,
                    ...xd(u, t)
                  });
                  let n = ec;
                  throw t instanceof qr ? n = Za : t instanceof pd ? n = Ha : t instanceof cd ? n = Va : t instanceof hd ? n = Ka : t instanceof vd && (n = Qa), te(e, {
                    failureReason: n,
                    retryable: !1,
                    calledWithoutReadDef: oe,
                    error: t
                  }), t;
                }
              }, e => Md(new Fc.nz({
                ..._e,
                result: e
              })), E.hookContextCollector);
            } catch (e) {
              P.error = e, P.hasError = !0;
            } finally {
              id(P);
            }
            var N, U, F, $, j;
          },
          ue = '"description": "Search the public docs for the example API",\n  ',
          de = Z ? `\n\nSet "write_to_file": true to have the result written to a file under agent-tools/ in the workspace instead of returned inline, regardless of its size; you then get back the file path, size, and line count. Prefer it for results you expect to be large and want to read selectively or hand to another tool by path.\n\nFor tools in external MCP namespaces (not the cursor namespace), any string argument, at any nesting depth, whose whole value is "${gt.Eyz}/absolute/path.txt", with no surrounding text, is replaced with that file's contents when the call is sent, so a file (for example one produced by write_to_file) can be passed to the server without reading it into the conversation. Example: "arguments": { "body": "${gt.Eyz}/workspace/agent-tools/1f3c.txt" }.` : "";