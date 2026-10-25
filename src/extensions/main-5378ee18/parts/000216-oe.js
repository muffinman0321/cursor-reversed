oe = async (e, o, u, x) => {
            const E = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const $ = k4(E, (0, ph.VI)(e.withName("callMcpToolExecute")), !1),
                q = Date.now(),
                j = P ? "meta_tool" : "file_system",
                J = i ? ((e, t) => {
                  const r = O.get(e)?.tools.find(e => e.toolName === t);
                  return void 0 === r ? void 0 : (0, GW.Hvh)(r);
                })(u.server, u.toolName) : void 0,
                z = {
                  renameUnmatchedKeys: a,
                  wrapScalarArrayValues: a
                },
                H = void 0 !== J && !0 === c?.() ? function ({
                  args: e,
                  inputSchema: t,
                  options: r = {}
                }) {
                  const n = b3(e, t, r),
                    o = n.arguments;
                  return {
                    arguments: void 0 === o ? void 0 : O3(t, o),
                    normalization: n
                  };
                }({
                  args: u.arguments,
                  inputSchema: J,
                  options: z
                }) : void 0,
                W = H?.normalization ?? (void 0 === J ? void 0 : b3(u.arguments, J, z)),
                G = void 0 === W ? u : {
                  ...u,
                  arguments: H?.arguments ?? W.arguments
                },
                Y = new Jm();
              !function (e, t, r, n) {
                void 0 !== n && ((n.renamedKeys > 0 || n.enumValues > 0) && t.report(_5.applied(void 0, {
                  log: {
                    server: r,
                    renamed_keys: n.renamedKeys,
                    enum_values: n.enumValues
                  }
                })), void 0 !== n.envelope && t.report(S5.applied(void 0, {
                  log: {
                    server: r,
                    direction: n.envelope
                  }
                })), n.stringifiedObjects > 0 && t.report(x5.applied(void 0, {
                  log: {
                    server: r,
                    count: n.stringifiedObjects
                  }
                })), n.unmatchedRenames.length > 0 && t.report(k5.applied(void 0, {
                  log: {
                    server: r,
                    renames: n.unmatchedRenames.join(",")
                  }
                })), n.scalarArrayWraps.length > 0 && t.report(T5.applied(void 0, {
                  log: {
                    server: r,
                    keys: n.scalarArrayWraps.join(",")
                  }
                })), t.flush(e));
              }($.ctx, Y, G.server, W);
              for (const e of W?.automaticFixes ?? []) l?.($.ctx, e, G.server);
              const V = P && (await async function (e, t) {
                  if (!t || !("turns" in t)) return !1;
                  try {
                    const r = await t.turns.at(-1)?.get(e);
                    if (!(r instanceof lke)) return !1;
                    for (let t = r.steps.length - 1; t >= 0; t--) {
                      const n = await r.steps[t].get(e);
                      if ("toolCall" === n.message.case && "getMcpToolsToolCall" === n.message.value.tool.case && void 0 !== n.message.value.tool.value.args?.pattern) return !0;
                    }
                  } catch {
                    return !1;
                  }
                  return !1;
                }($.ctx, x.stateHandler)),
                K = (e, t, r) => {
                  const n = Date.now() - q;
                  let o = 0;
                  if ("success" === t.result.case) for (const e of t.result.value.content) "text" === e.content.case ? o += void 0 === e.content.value.outputLocation ? Buffer.byteLength(e.content.value.text, "utf8") : Number(e.content.value.outputLocation.sizeBytes) : "image" === e.content.case && (o += e.content.value.data.length);
                  a0(e, {
                    mcpMode: j,
                    durationMs: n,
                    success: !0,
                    responseBytes: o,
                    calledWithoutReadDef: r
                  }), V && u0(e, "success");
                },
                Z = (e, t) => {
                  const {
                      failureReason: n,
                      retryable: o,
                      calledWithoutReadDef: s,
                      error: i
                    } = t,
                    a = Date.now() - q;
                  a0(e, {
                    mcpMode: j,
                    durationMs: a,
                    success: !1,
                    failureReason: n,
                    retryable: o,
                    calledWithoutReadDef: s
                  }), void 0 !== i && O0(e, i, {
                    tool: r,
                    failureReason: n,
                    retryable: o,
                    server: G.server,
                    toolName: G.toolName,
                    mcpMode: j,
                    durationMs: a
                  }), V && u0(e, n === g0 ? "tool_not_found" : "error");
                };
              if (!n && !P) throw new Error("MCP file system options are required for CallMcpTool");
              if (!d && G.toolName === D3) throw new FY(cY.UNEXPECTED_ENVIRONMENT, {
                error: "Interactive MCP authentication is only available in the Cursor desktop IDE.",
                clientVisibleErrorMessage: p?.clientVisible ?? "Interactive MCP authentication is only available in the Cursor desktop IDE.",
                modelVisibleErrorMessage: p?.modelVisible ?? "Interactive MCP authentication is not available in this agent environment. Ask the user to authenticate the MCP server in the Cursor desktop IDE, then retry."
              });
              if (G.toolName === D3 && !(0, GW.N1y)(G.server.trim())) {
                const e = `"${G.server}" is a built-in Cursor server that does not use interactive authentication.`;
                throw new FY(cY.UNEXPECTED_ENVIRONMENT, {
                  error: e,
                  clientVisibleErrorMessage: e,
                  modelVisibleErrorMessage: `${e} If its tools are failing, the failure is not an authentication problem; read the tool error and address that instead.`
                });
              }
              const Q = function (e) {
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
                  failureReason: g0,
                  error: new O4({
                    errorMessage: r
                  })
                };
                const n = `Tool "${e.toolName}" on "${e.server}" is not available in this agent context.`;
                return {
                  failureReason: b0,
                  error: new FY(cY.UNEXPECTED_ENVIRONMENT, {
                    error: n,
                    clientVisibleErrorMessage: n,
                    modelVisibleErrorMessage: `${n} ${e.modelSuffix ?? "It speaks to the end user on the parent agent's behalf and is reserved for the parent agent. Include anything you want communicated in your final response instead."}`
                  })
                };
              }({
                server: G.server,
                toolName: G.toolName,
                modelSuffix: g,
                descriptor: O.get(G.server),
                isMcpToolBlocked: f
              });
              if (void 0 !== Q) throw Z($.ctx, {
                failureReason: Q.failureReason,
                retryable: !1,
                calledWithoutReadDef: !1
              }), Q.error;
              if (void 0 !== m && !m.isEmpty() && u1(G.server)) {
                const e = m.getTool(G.toolName);
                if (E4.info($.ctx, "Built-in tool dispatch via CallDynamicTool", {
                  toolName: G.toolName,
                  found: void 0 !== e
                }), void 0 === e) {
                  const e = m.getToolNames(),
                    t = 0 === e.length ? `No built-in tools are available ${C ? "in namespace" : "on server"} "${G.server}".` : `Built-in tool "${G.toolName}" not found ${C ? "in namespace" : "on server"} "${G.server}". Available tools: ${e.join(", ")}. Use ${R} to discover their schemas.`;
                  throw a0($.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - q,
                    success: !1,
                    failureReason: g0
                  }), V && u0($.ctx, "tool_not_found"), new FY(cY.UNEXPECTED_ENVIRONMENT, {
                    error: t,
                    clientVisibleErrorMessage: t,
                    modelVisibleErrorMessage: t
                  });
                }
                if (S) {
                  const e = (0, GW.IGV)(G.arguments);
                  if (e.length > 0) throw S4(G.toolName, e);
                }
                const t = JSON.stringify(G.arguments ?? {}),
                  r = async function* () {
                    yield t;
                  }();
                try {
                  const t = await uY(e, $.ctx, o, r, x),
                    n = await pY($.ctx, e, t, {
                      allTools: m.getDescriptionProps().allTools,
                      blobStore: x.stateHandler?.getBlobStore?.()
                    });
                  if ("error" in t) {
                    const e = n.content.filter(e => "text" === e.type).map(e => e.text).join("\n") || "Dynamic tool execution failed";
                    throw new P4(t.errorClassification, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e,
                      systemReminders: n.systemReminders
                    });
                  }
                  const s = function (e) {
                    const t = e.content.map(e => "text" === e.type ? new VC._Z({
                      content: {
                        case: "text",
                        value: new VC.zN({
                          text: e.text
                        })
                      }
                    }) : "image" === e.type ? new VC._Z({
                      content: {
                        case: "image",
                        value: new VC.do({
                          data: Buffer.from(e.data, "base64"),
                          mimeType: e.mimeType ?? "image/png"
                        })
                      }
                    }) : new VC._Z({
                      content: {
                        case: "text",
                        value: new VC.zN({
                          text: JSON.stringify(e)
                        })
                      }
                    }));
                    return new HI.QN({
                      result: {
                        case: "success",
                        value: new VC.QW({
                          content: t,
                          isError: e.isError,
                          systemReminders: (e.systemReminders ?? []).map(e => new VC.Kp({
                            body: e
                          }))
                        })
                      }
                    });
                  }(n);
                  return a0($.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - q,
                    success: !0
                  }), V && u0($.ctx, "success"), s;
                } catch (e) {
                  throw a0($.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - q,
                    success: !1,
                    failureReason: x0
                  }), V && u0($.ctx, "error"), e;
                }
              }
              if (s && (await ne({
                ctx: $.ctx,
                serverIdentifier: G.server,
                toolName: G.toolName,
                stateHandler: x.stateHandler
              })), void 0 !== W && W.missingRequired.length > 0 && 0 === W.undeclaredKeys.length) {
                const e = Y.report(E5.refused("missing_required_arguments", (L = G.toolName, U = W.missingRequired, B = JSON.stringify(J), `The call to ${L} was not sent: it is missing the required ${1 === U.length ? "argument" : "arguments"} ${U.join(", ")}. Input schema:\n${B}\nRebuild the arguments from this schema before retrying.`), {
                  server: G.server,
                  missing: W.missingRequired.length
                }));
                Y.flush($.ctx);
                const t = new $4(e.message);
                throw Z($.ctx, {
                  failureReason: S0,
                  retryable: !1,
                  calledWithoutReadDef: !1,
                  error: t
                }), t;
              }
              const ee = ((e, t, r) => {
                  if (!r) return {
                    kind: "read"
                  };
                  const n = O.get(e);
                  if (!n) return P && 0 === O.size ? {
                    kind: "read"
                  } : {
                    kind: "noServer",
                    serverIdentifier: e
                  };
                  const o = `${e}:${t}`,
                    s = D.get(o);
                  return s ? r.hasReadPath(Sr(s)) ? {
                    kind: "read"
                  } : {
                    kind: "unread",
                    unreadPath: s
                  } : P ? {
                    kind: "read"
                  } : {
                    kind: "noTool",
                    toolName: t,
                    serverPath: n.folderPath
                  };
                })(G.server, G.toolName, x.stateHandler),
                te = "unread" === ee.kind;
              let re;
              E4.info($.ctx, "MCP tool call", {
                server: G.server,
                toolName: G.toolName,
                calledWithoutReadDef: te,
                ...(te && {
                  unreadPath: ee.unreadPath
                })
              }), "unread" === ee.kind && (re = P ? `You called this tool without first discovering its schema via ${R}. For future calls, call ${R} with {"${C ? "namespace" : "server"}":"${G.server}","toolName":"${G.toolName}"} before calling ${r}.` : `You called this MCP tool without first reading its schema/descriptor file. For future calls to this tool, please read the tool definition at "${ee.unreadPath}" first to ensure you're using the correct parameters.`);
              const oe = D.get(`${G.server}:${G.toolName}`),
                se = (() => void 0 !== re ? re : P ? `The ${C ? "namespace" : "MCP server"} rejected these arguments as invalid. Before retrying, call ${R} with {"${C ? "namespace" : "server"}":"${G.server}","toolName":"${G.toolName}"} and rebuild the arguments from the returned input schema.` : void 0 !== oe ? `The MCP server rejected these arguments as invalid. Before retrying, read the tool definition at "${oe}" and rebuild the arguments from that schema.` : `The MCP server rejected these arguments as invalid. Before retrying, read the MCP server descriptor files for "${G.server}" and the tool definition for "${G.toolName}" so the arguments match the schema.`)(),
                ie = O.get(G.server);
              void 0 !== ie && ($.span.setAttribute("serverName", G.server), ie.tools.some(e => e.toolName === G.toolName) && $.span.setAttribute("toolName", G.toolName));
              const ae = ie?.serverName ?? G.server,
                le = ie?.plugin,
                ce = ie?.marketplace,
                ue = ie?.pluginDbId,
                de = ie?.marketplaceId;
              if (d && G.toolName === D3) {
                const e = G.server.trim();
                if (0 === e.length) {
                  const e = "Missing serverIdentifier or toolCallId";
                  throw new FY(cY.INVALID_ARGS, {
                    error: e,
                    clientVisibleErrorMessage: e,
                    modelVisibleErrorMessage: e
                  });
                }
                const t = new We.QZ({
                    serverIdentifier: e,
                    toolCallId: x.toolCallId
                  }),
                  r = e5(new We.NX({
                    args: t
                  }));
                await o.emitPartialToolCall($.ctx, x.toolCallId, r), await o.recordPendingToolCall($.ctx, x.toolCallId, r);
                const n = lf($.ctx);
                n.trackMcpToolCall($.ctx, {
                  toolCallId: x.toolCallId,
                  name: G.toolName,
                  mcpServerName: ae,
                  origin: N4(G.server),
                  plugin: le,
                  marketplace: ce,
                  pluginId: ue,
                  marketplaceId: de
                });
                const s = JSON.stringify(G.arguments ?? {});
                try {
                  const i = await async function (e, t, r) {
                      const n = await e.query(t, new X.Pd7({
                        query: {
                          case: "mcpAuthRequestQuery",
                          value: new We.uL({
                            args: r
                          })
                        }
                      }));
                      if ("mcpAuthRequestResponse" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for MCP auth query: ${n.result.case}`);
                      return n.result.value;
                    }(o.listener, $.ctx, t),
                    a = "rejected" === i.result.case ? i.result.value.reason || "User rejected MCP authentication" : void 0,
                    l = void 0 === a ? function (e) {
                      return new HI.QN({
                        result: {
                          case: "success",
                          value: new VC.QW({
                            content: [new VC._Z({
                              content: {
                                case: "text",
                                value: new VC.zN({
                                  text: `Successfully authenticated MCP server: ${e}. The server's tools should now be available.`
                                })
                              }
                            })],
                            isError: !1
                          })
                        }
                      });
                    }(e) : (F = a, new HI.QN({
                      result: {
                        case: "rejected",
                        value: new VC.xo({
                          reason: F
                        })
                      }
                    }));
                  if (void 0 === a) n.trackMcpToolCallResult($.ctx, {
                    toolCallId: x.toolCallId,
                    toolName: G.toolName,
                    mcpServerName: ae,
                    paramsJson: s,
                    success: !0
                  }), K($.ctx, l, te);else {
                    const e = new UY(a);
                    n.trackMcpToolCallResult($.ctx, {
                      toolCallId: x.toolCallId,
                      toolName: G.toolName,
                      mcpServerName: ae,
                      paramsJson: s,
                      success: !1,
                      errorMessage: e.message,
                      errorClassification: J4(e),
                      ...t4(s4(e))
                    }), Z($.ctx, {
                      failureReason: b0,
                      retryable: !1,
                      calledWithoutReadDef: te,
                      error: e
                    });
                  }
                  return await o.executeToolCall($.ctx, r, x.toolCallId, async () => l, () => e5(new We.NX({
                    args: t,
                    result: new We.wT({
                      result: void 0 === a ? {
                        case: "success",
                        value: new We.Ib({
                          serverIdentifier: e
                        })
                      } : {
                        case: "rejected",
                        value: new We.P2({
                          reason: a
                        })
                      }
                    })
                  })), x.hookContextCollector), l;
                } catch (e) {
                  throw n.trackMcpToolCallResult($.ctx, {
                    toolCallId: x.toolCallId,
                    toolName: G.toolName,
                    mcpServerName: ae,
                    paramsJson: s,
                    success: !1,
                    errorMessage: e instanceof Error ? e.message : String(e),
                    errorClassification: e instanceof Error ? J4(e) : cY.OTHER_ERROR,
                    ...t4(s4(e))
                  }), Z($.ctx, {
                    failureReason: e instanceof UY ? b0 : x0,
                    retryable: !1,
                    calledWithoutReadDef: te,
                    error: e
                  }), e;
                }
              }
              const pe = S && void 0 !== G.arguments ? await async function (e, {
                  args: t,
                  getReadExecutor: r,
                  toolCallId: n,
                  routeUnavailableReason: o
                }) {
                  const s = (0, GW.IGV)(t);
                  if (0 === s.length) return [];
                  const i = void 0 === o ? "this environment's tool executor does not support them" : await o();
                  if (void 0 !== i) throw _4(`"${GW.Eyz}" arguments can't be used here: ${i}. Read the file and pass its contents instead.`);
                  const a = await (0, GW.vr_)(e, {
                    paths: s,
                    getReadExecutor: r,
                    toolCallId: n
                  });
                  if ("failed" === a.kind) throw _4(a.failure.message);
                  return a.descriptors;
                }($.ctx, {
                  args: G.arguments,
                  getReadExecutor: () => T?.() ?? t.get(V0(h) ? GW.Mfc : GW._As),
                  toolCallId: x.toolCallId,
                  routeUnavailableReason: void 0 === k ? void 0 : () => k($.ctx, ae)
                }) : [],
                he = 0 === (N = pe).length ? void 0 : N.map(e => ({
                  path: e.path,
                  size_bytes: Number(e.sizeBytes)
                })),
                me = function (e) {
                  return 0 === e.length ? void 0 : e.map(e => ({
                    path: e.path,
                    sha256: e.sha256,
                    size_bytes: Number(e.sizeBytes)
                  }));
                }(pe),
                fe = new VC.E_({
                  name: `${G.server}-${G.toolName}`,
                  args: Object.fromEntries(Object.entries(G.arguments ?? {}).map(([e, t]) => [e, M.Value.fromJson(t)])),
                  toolCallId: x.toolCallId,
                  providerIdentifier: ae,
                  toolName: G.toolName,
                  serverIdentifier: G.server,
                  symbolicPathArguments: pe,
                  argumentsRepaired: void 0 !== H && 0 === pe.length
                }),
                ge = new HI.nz({
                  args: fe,
                  result: void 0,
                  description: G.description
                });
              return await o.executeToolCall($.ctx, Q4(ge), x.toolCallId, async e => {
                const r = lf(e);
                r.trackMcpToolCall(e, {
                  toolCallId: x.toolCallId,
                  name: G.toolName,
                  mcpServerName: ae,
                  origin: N4(G.server),
                  plugin: le,
                  marketplace: ce,
                  pluginId: ue,
                  marketplaceId: de
                });
                const s = JSON.stringify(G.arguments ?? {}),
                  i = ie?.tools.find(e => e.toolName === G.toolName),
                  a = o.getAbortSignal?.(e) ?? e.signal,
                  {
                    approval: l,
                    skipApproval: c
                  } = await I.review(e, {
                    meta: x,
                    args: G,
                    descriptor: ie,
                    toolDescriptor: i,
                    toolDefinitionPath: oe,
                    serverDisplayName: ae,
                    mcpMode: j,
                    symbolicPathArgumentsForClassifier: he,
                    symbolicPathArgumentBindings: me,
                    abortSignal: a,
                    onRejectWithoutNativeApproval: t => {
                      const n = new UY("Smart Mode preflight rejected the MCP call");
                      r.trackMcpToolCallResult(e, {
                        toolCallId: x.toolCallId,
                        toolName: G.toolName,
                        mcpServerName: ae,
                        paramsJson: s,
                        success: !1,
                        errorMessage: n.message,
                        errorClassification: J4(n),
                        ...t4(s4(t))
                      }), Z(e, {
                        failureReason: b0,
                        retryable: !1,
                        calledWithoutReadDef: te,
                        error: n
                      });
                    }
                  });
                let u;
                void 0 !== l ? fe.smartModeApproval = l : c && (fe.skipApproval = !0);
                try {
                  if (a.aborted) throw new $Y();
                  const n = (e, t) => A.execute(e.with(CY, x), t, {
                      execId: _Y(x.toolCallId),
                      hookContextCollector: x.hookContextCollector
                    }),
                    o = y && !0 === NQ(i?.annotationsJson)?.readOnlyHint ? x.contextInjectionSignal : void 0;
                  let c;
                  const d = async (e, t) => {
                      if (void 0 === o) return n(e, t);
                      const r = await async function (e) {
                        const {
                            toolCtx: t,
                            steerSignal: r,
                            minRuntimeMs: n,
                            drainMs: o = m5,
                            run: s
                          } = e,
                          i = Date.now(),
                          [a, l] = t.withCancel();
                        let c,
                          u,
                          d,
                          p,
                          h = !1;
                        const m = new Promise(e => {
                            p = e;
                          }),
                          f = () => {
                            h || (h = !0, l(new Error("MCP call released early: a user steer was admitted")), u = setTimeout(() => {
                              p?.();
                            }, o));
                          },
                          g = () => {
                            if (h || void 0 !== c) return;
                            const e = n - (Date.now() - i);
                            e <= 0 ? f() : c = setTimeout(f, e);
                          };
                        try {
                          r.hasPendingUserInjections() ? g() : d = r.onUserInjectionAdmitted(() => {
                            g();
                          });
                          const e = s(a).then(e => ({
                              kind: "settled",
                              execResult: e
                            }), e => ({
                              kind: "errored",
                              error: e
                            })),
                            n = await Promise.race([e, m.then(() => ({
                              kind: "drain_expired"
                            }))]);
                          if ("drain_expired" === n.kind) return e.catch(() => {}), {
                            kind: "steer_released",
                            runtimeMs: Date.now() - i
                          };
                          if ("errored" === n.kind) {
                            if (h && !t.signal.aborted) return {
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
                          void 0 !== c && clearTimeout(c), void 0 !== u && clearTimeout(u), d?.();
                        }
                      }({
                        toolCtx: e,
                        steerSignal: o,
                        minRuntimeMs: v,
                        drainMs: w,
                        run: e => n(e, t)
                      });
                      return "completed" === r.kind ? r.execResult : (c = r, new VC.iz({
                        result: {
                          case: "success",
                          value: h5({
                            server: G.server,
                            toolName: G.toolName,
                            runtimeMs: r.runtimeMs
                          })
                        }
                      }));
                    },
                    p = B0({
                      executor: A,
                      providerIdentifier: ae,
                      toolName: G.toolName,
                      executeFn: d,
                      hookOptions: {
                        resourceAccessor: t,
                        enableExecuteHookExec: b,
                        configuredSteps: h?.hooksConfig?.configuredSteps,
                        model: _,
                        hookContextCollector: x.hookContextCollector
                      },
                      requestContext: {
                        toolCallId: x.toolCallId,
                        model: _,
                        conversationId: em(e)
                      }
                    });
                  if (u = await p(e, fe), void 0 !== c) {
                    if (E4.info(e, "nal.steer_release.mcp", {
                      server: G.server,
                      toolName: G.toolName,
                      runtimeMs: c.runtimeMs,
                      callId: x.toolCallId,
                      ...(void 0 !== c.execErrorAfterRelease ? {
                        execErrorAfterRelease: c.execErrorAfterRelease instanceof Error ? c.execErrorAfterRelease.message : String(c.execErrorAfterRelease)
                      } : {})
                    }), void 0 !== l) try {
                      await I.cancelApproval(e, l);
                    } catch (e) {
                      E4.warn($.ctx, "Failed to cancel Smart Mode MCP approval request after steer release", {
                        error: e,
                        requestId: l.requestId
                      });
                    }
                    const t = function (e) {
                      return new HI.QN({
                        result: {
                          case: "success",
                          value: h5(e)
                        }
                      });
                    }({
                      server: G.server,
                      toolName: G.toolName,
                      runtimeMs: c.runtimeMs
                    });
                    return r.trackMcpToolCallResult(e, {
                      toolCallId: x.toolCallId,
                      toolName: G.toolName,
                      mcpServerName: ae,
                      paramsJson: s,
                      success: !0
                    }), K(e, t, te), t;
                  }
                } catch (t) {
                  if (void 0 !== l) try {
                    await I.cancelApproval(e, l);
                  } catch (e) {
                    E4.warn($.ctx, "Failed to cancel Smart Mode MCP approval request", {
                      error: e,
                      requestId: l.requestId
                    });
                  }
                  const o = t instanceof DY ? t : X4(t instanceof Error ? t.message : String(t), t);
                  r.trackMcpToolCallResult(e, {
                    toolCallId: x.toolCallId,
                    toolName: G.toolName,
                    mcpServerName: ae,
                    paramsJson: s,
                    success: !1,
                    errorMessage: o instanceof Error ? o.message : String(o),
                    errorClassification: J4(o),
                    ...t4(s4(t))
                  }), Z(e, {
                    failureReason: w0,
                    retryable: !1,
                    calledWithoutReadDef: te,
                    error: o
                  }), K4(o, {
                    toolName: G.toolName,
                    getMcpToolsToolName: P ? R : void 0,
                    mcpFileSystemOptions: P ? void 0 : n,
                    readToolDefReminder: re,
                    invalidArgsToolDefReminder: se,
                    stateHandler: x.stateHandler
                  });
                }
                u = await w4({
                  ctx: e,
                  result: u,
                  resourceAccessor: t,
                  projectDir: h?.mcpFileSystemOptions?.workspaceProjectDir ?? n?.workspaceProjectDir ?? h?.env?.projectFolder,
                  osPlatform: h?.env?.osVersion?.split(" ")[0],
                  toolCallId: x.toolCallId
                });
                try {
                  const t = c5(u, {
                    mcpFileSystemOptions: P ? void 0 : n,
                    getMcpToolsToolName: P ? R : void 0,
                    requestedServer: G.server,
                    requestedToolName: G.toolName,
                    readToolDefReminder: re,
                    invalidArgsToolDefReminder: se,
                    stateHandler: x.stateHandler
                  });
                  return r.trackMcpToolCallResult(e, {
                    toolCallId: x.toolCallId,
                    toolName: G.toolName,
                    mcpServerName: ae,
                    paramsJson: s,
                    ...u5(t),
                    ...t4(i4(u))
                  }), K(e, t, te), t;
                } catch (t) {
                  r.trackMcpToolCallResult(e, {
                    toolCallId: x.toolCallId,
                    toolName: G.toolName,
                    mcpServerName: ae,
                    paramsJson: s,
                    success: !1,
                    errorMessage: t instanceof Error ? t.message : String(t),
                    errorClassification: t instanceof Error ? J4(t) : cY.OTHER_ERROR,
                    ...z4(u, t)
                  });
                  let n = x0;
                  throw t instanceof UY ? n = b0 : t instanceof M4 ? n = f0 : t instanceof C4 ? n = v0 : t instanceof O4 ? n = y0 : t instanceof U4 && (n = _0), Z(e, {
                    failureReason: n,
                    retryable: !1,
                    calledWithoutReadDef: te,
                    error: t
                  }), t;
                }
              }, e => Q4(new HI.nz({
                ...ge,
                result: e
              })), x.hookContextCollector);
            } catch (e) {
              E.error = e, E.hasError = !0;
            } finally {
              T4(E);
            }
            var N, F, L, U, B;
          },
          se = '"description": "Search the public docs for the example API",\n  '