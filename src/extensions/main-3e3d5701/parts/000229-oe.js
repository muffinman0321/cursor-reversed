oe = async (e, s, u, k) => {
            const I = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const F = c0(I, (0, Ju.VI)(e.withName("callMcpToolExecute")), !1),
                U = Date.now(),
                $ = A ? "meta_tool" : "file_system",
                j = i ? ((e, t) => {
                  const r = M.get(e)?.tools.find(e => e.toolName === t);
                  return void 0 === r ? void 0 : (0, DG.Hvh)(r);
                })(u.server, u.toolName) : void 0,
                G = {
                  renameUnmatchedKeys: a,
                  wrapScalarArrayValues: a
                },
                z = void 0 !== j && !0 === l?.() ? function ({
                  args: e,
                  inputSchema: t,
                  options: r = {}
                }) {
                  const n = nZ(e, t, r),
                    s = n.arguments;
                  return {
                    arguments: void 0 === s ? void 0 : gZ(t, s),
                    normalization: n
                  };
                }({
                  args: u.arguments,
                  inputSchema: j,
                  options: G
                }) : void 0,
                W = z?.normalization ?? (void 0 === j ? void 0 : nZ(u.arguments, j, G)),
                K = void 0 === W ? u : {
                  ...u,
                  arguments: z?.arguments ?? W.arguments
                },
                V = new up();
              !function (e, t, r, n) {
                void 0 !== n && ((n.renamedKeys > 0 || n.enumValues > 0) && t.report(o1.applied(void 0, {
                  log: {
                    server: r,
                    renamed_keys: n.renamedKeys,
                    enum_values: n.enumValues
                  }
                })), void 0 !== n.envelope && t.report(i1.applied(void 0, {
                  log: {
                    server: r,
                    direction: n.envelope
                  }
                })), n.stringifiedObjects > 0 && t.report(a1.applied(void 0, {
                  log: {
                    server: r,
                    count: n.stringifiedObjects
                  }
                })), n.unmatchedRenames.length > 0 && t.report(c1.applied(void 0, {
                  log: {
                    server: r,
                    renames: n.unmatchedRenames.join(",")
                  }
                })), n.scalarArrayWraps.length > 0 && t.report(l1.applied(void 0, {
                  log: {
                    server: r,
                    keys: n.scalarArrayWraps.join(",")
                  }
                })), t.flush(e));
              }(F.ctx, V, K.server, W);
              for (const e of W?.automaticFixes ?? []) c?.(F.ctx, e, K.server);
              const Y = A && (await async function (e, t) {
                  if (!t || !("turns" in t)) return !1;
                  try {
                    const r = await t.turns.at(-1)?.get(e);
                    if (!(r instanceof Hre)) return !1;
                    for (let t = r.steps.length - 1; t >= 0; t--) {
                      const n = await r.steps[t].get(e);
                      if ("toolCall" === n.message.case && "getMcpToolsToolCall" === n.message.value.tool.case && void 0 !== n.message.value.tool.value.args?.pattern) return !0;
                    }
                  } catch {
                    return !1;
                  }
                  return !1;
                }(F.ctx, k.stateHandler)),
                Q = (e, t, r) => {
                  const n = Date.now() - U;
                  let s = 0;
                  if ("success" === t.result.case) for (const e of t.result.value.content) "text" === e.content.case ? s += void 0 === e.content.value.outputLocation ? Buffer.byteLength(e.content.value.text, "utf8") : Number(e.content.value.outputLocation.sizeBytes) : "image" === e.content.case && (s += e.content.value.data.length);
                  WY(e, {
                    mcpMode: $,
                    durationMs: n,
                    success: !0,
                    responseBytes: s,
                    calledWithoutReadDef: r
                  }), Y && VY(e, "success");
                },
                X = (e, t) => {
                  const {
                      failureReason: n,
                      retryable: s,
                      calledWithoutReadDef: o,
                      error: i
                    } = t,
                    a = Date.now() - U;
                  WY(e, {
                    mcpMode: $,
                    durationMs: a,
                    success: !1,
                    failureReason: n,
                    retryable: s,
                    calledWithoutReadDef: o
                  }), void 0 !== i && wQ(e, i, {
                    tool: r,
                    failureReason: n,
                    retryable: s,
                    server: K.server,
                    toolName: K.toolName,
                    mcpMode: $,
                    durationMs: a
                  }), Y && VY(e, n === tQ ? "tool_not_found" : "error");
                };
              if (!n && !A) throw new Error("MCP file system options are required for CallMcpTool");
              if (!d && K.toolName === yZ) throw new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                error: "Interactive MCP authentication is only available in the Cursor desktop IDE.",
                clientVisibleErrorMessage: p?.clientVisible ?? "Interactive MCP authentication is only available in the Cursor desktop IDE.",
                modelVisibleErrorMessage: p?.modelVisible ?? "Interactive MCP authentication is not available in this agent environment. Ask the user to authenticate the MCP server in the Cursor desktop IDE, then retry."
              });
              if (K.toolName === yZ && !(0, DG.N1y)(K.server.trim())) {
                const e = `"${K.server}" is a built-in Cursor server that does not use interactive authentication.`;
                throw new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                  error: e,
                  clientVisibleErrorMessage: e,
                  modelVisibleErrorMessage: `${e} If its tools are failing, the failure is not an authentication problem; read the tool error and address that instead.`
                });
              }
              const Z = function (e) {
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
                  failureReason: tQ,
                  error: new y0({
                    errorMessage: r
                  })
                };
                const n = `Tool "${e.toolName}" on "${e.server}" is not available in this agent context.`;
                return {
                  failureReason: oQ,
                  error: new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                    error: n,
                    clientVisibleErrorMessage: n,
                    modelVisibleErrorMessage: `${n} ${e.modelSuffix ?? "It speaks to the end user on the parent agent's behalf and is reserved for the parent agent. Include anything you want communicated in your final response instead."}`
                  })
                };
              }({
                server: K.server,
                toolName: K.toolName,
                modelSuffix: g,
                descriptor: M.get(K.server),
                isMcpToolBlocked: f
              });
              if (void 0 !== Z) throw X(F.ctx, {
                failureReason: Z.failureReason,
                retryable: !1,
                calledWithoutReadDef: !1
              }), Z.error;
              if (void 0 !== h && !h.isEmpty() && VQ(K.server)) {
                const e = h.getTool(K.toolName);
                if (u0.info(F.ctx, "Built-in tool dispatch via CallDynamicTool", {
                  toolName: K.toolName,
                  found: void 0 !== e
                }), void 0 === e) {
                  const e = h.getToolNames(),
                    t = 0 === e.length ? `No built-in tools are available ${T ? "in namespace" : "on server"} "${K.server}".` : `Built-in tool "${K.toolName}" not found ${T ? "in namespace" : "on server"} "${K.server}". Available tools: ${e.join(", ")}. Use ${R} to discover their schemas.`;
                  throw WY(F.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - U,
                    success: !1,
                    failureReason: tQ
                  }), Y && VY(F.ctx, "tool_not_found"), new Xz(Ez.UNEXPECTED_ENVIRONMENT, {
                    error: t,
                    clientVisibleErrorMessage: t,
                    modelVisibleErrorMessage: t
                  });
                }
                if (S) {
                  const e = (0, DG.IGV)(K.arguments);
                  if (e.length > 0) throw i0(K.toolName, e);
                }
                const t = JSON.stringify(K.arguments ?? {}),
                  r = async function* () {
                    yield t;
                  }();
                try {
                  const t = await Iz(e, F.ctx, s, r, k),
                    n = await Cz(F.ctx, e, t, {
                      allTools: h.getDescriptionProps().allTools,
                      blobStore: k.stateHandler?.getBlobStore?.()
                    });
                  if ("error" in t) {
                    const e = n.content.filter(e => "text" === e.type).map(e => e.text).join("\n") || "Dynamic tool execution failed";
                    throw new h0(t.errorClassification, {
                      error: e,
                      clientVisibleErrorMessage: e,
                      modelVisibleErrorMessage: e,
                      systemReminders: n.systemReminders
                    });
                  }
                  const o = function (e) {
                    const t = e.content.map(e => "text" === e.type ? new vE._Z({
                      content: {
                        case: "text",
                        value: new vE.zN({
                          text: e.text
                        })
                      }
                    }) : "image" === e.type ? new vE._Z({
                      content: {
                        case: "image",
                        value: new vE.do({
                          data: Buffer.from(e.data, "base64"),
                          mimeType: e.mimeType ?? "image/png"
                        })
                      }
                    }) : new vE._Z({
                      content: {
                        case: "text",
                        value: new vE.zN({
                          text: JSON.stringify(e)
                        })
                      }
                    }));
                    return new fI.QN({
                      result: {
                        case: "success",
                        value: new vE.QW({
                          content: t,
                          isError: e.isError,
                          systemReminders: (e.systemReminders ?? []).map(e => new vE.Kp({
                            body: e
                          }))
                        })
                      }
                    });
                  }(n);
                  return WY(F.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - U,
                    success: !0
                  }), Y && VY(F.ctx, "success"), o;
                } catch (e) {
                  throw WY(F.ctx, {
                    mcpMode: "meta_tool",
                    durationMs: Date.now() - U,
                    success: !1,
                    failureReason: cQ
                  }), Y && VY(F.ctx, "error"), e;
                }
              }
              if (o && (await se({
                ctx: F.ctx,
                serverIdentifier: K.server,
                toolName: K.toolName,
                stateHandler: k.stateHandler
              })), void 0 !== W && W.missingRequired.length > 0 && 0 === W.undeclaredKeys.length) {
                const e = V.report(u1.refused("missing_required_arguments", (D = K.toolName, q = W.missingRequired, N = JSON.stringify(j), `The call to ${D} was not sent: it is missing the required ${1 === q.length ? "argument" : "arguments"} ${q.join(", ")}. Input schema:\n${N}\nRebuild the arguments from this schema before retrying.`), {
                  server: K.server,
                  missing: W.missingRequired.length
                }));
                V.flush(F.ctx);
                const t = new x0(e.message);
                throw X(F.ctx, {
                  failureReason: aQ,
                  retryable: !1,
                  calledWithoutReadDef: !1,
                  error: t
                }), t;
              }
              const ee = ((e, t, r) => {
                  if (!r) return {
                    kind: "read"
                  };
                  const n = M.get(e);
                  if (!n) return A && 0 === M.size ? {
                    kind: "read"
                  } : {
                    kind: "noServer",
                    serverIdentifier: e
                  };
                  const s = `${e}:${t}`,
                    o = J.get(s);
                  return o ? r.hasReadPath(kt(o)) ? {
                    kind: "read"
                  } : {
                    kind: "unread",
                    unreadPath: o
                  } : A ? {
                    kind: "read"
                  } : {
                    kind: "noTool",
                    toolName: t,
                    serverPath: n.folderPath
                  };
                })(K.server, K.toolName, k.stateHandler),
                te = "unread" === ee.kind;
              let re;
              u0.info(F.ctx, "MCP tool call", {
                server: K.server,
                toolName: K.toolName,
                calledWithoutReadDef: te,
                ...(te && {
                  unreadPath: ee.unreadPath
                })
              }), "unread" === ee.kind && (re = A ? `You called this tool without first discovering its schema via ${R}. For future calls, call ${R} with {"${T ? "namespace" : "server"}":"${K.server}","toolName":"${K.toolName}"} before calling ${r}.` : `You called this MCP tool without first reading its schema/descriptor file. For future calls to this tool, please read the tool definition at "${ee.unreadPath}" first to ensure you're using the correct parameters.`);
              const ne = J.get(`${K.server}:${K.toolName}`),
                oe = (() => void 0 !== re ? re : A ? `The ${T ? "namespace" : "MCP server"} rejected these arguments as invalid. Before retrying, call ${R} with {"${T ? "namespace" : "server"}":"${K.server}","toolName":"${K.toolName}"} and rebuild the arguments from the returned input schema.` : void 0 !== ne ? `The MCP server rejected these arguments as invalid. Before retrying, read the tool definition at "${ne}" and rebuild the arguments from that schema.` : `The MCP server rejected these arguments as invalid. Before retrying, read the MCP server descriptor files for "${K.server}" and the tool definition for "${K.toolName}" so the arguments match the schema.`)(),
                ie = M.get(K.server);
              void 0 !== ie && (F.span.setAttribute("serverName", K.server), ie.tools.some(e => e.toolName === K.toolName) && F.span.setAttribute("toolName", K.toolName));
              const ae = ie?.serverName ?? K.server,
                ce = ie?.plugin,
                le = ie?.marketplace,
                ue = ie?.pluginDbId,
                de = ie?.marketplaceId;
              if (d && K.toolName === yZ) {
                const e = K.server.trim();
                if (0 === e.length) {
                  const e = "Missing serverIdentifier or toolCallId";
                  throw new Xz(Ez.INVALID_ARGS, {
                    error: e,
                    clientVisibleErrorMessage: e,
                    modelVisibleErrorMessage: e
                  });
                }
                const t = new H.QZ({
                    serverIdentifier: e,
                    toolCallId: k.toolCallId
                  }),
                  r = N0(new H.NX({
                    args: t
                  }));
                await s.emitPartialToolCall(F.ctx, k.toolCallId, r), await s.recordPendingToolCall(F.ctx, k.toolCallId, r);
                const n = Ep(F.ctx);
                n.trackMcpToolCall(F.ctx, {
                  toolCallId: k.toolCallId,
                  name: K.toolName,
                  mcpServerName: ae,
                  origin: v0(K.server),
                  plugin: ce,
                  marketplace: le,
                  pluginId: ue,
                  marketplaceId: de
                });
                const o = JSON.stringify(K.arguments ?? {});
                try {
                  const i = await async function (e, t, r) {
                      const n = await e.query(t, new L.Pd7({
                        query: {
                          case: "mcpAuthRequestQuery",
                          value: new H.uL({
                            args: r
                          })
                        }
                      }));
                      if ("mcpAuthRequestResponse" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for MCP auth query: ${n.result.case}`);
                      return n.result.value;
                    }(s.listener, F.ctx, t),
                    a = "rejected" === i.result.case ? i.result.value.reason || "User rejected MCP authentication" : void 0,
                    c = void 0 === a ? function (e) {
                      return new fI.QN({
                        result: {
                          case: "success",
                          value: new vE.QW({
                            content: [new vE._Z({
                              content: {
                                case: "text",
                                value: new vE.zN({
                                  text: `Successfully authenticated MCP server: ${e}. The server's tools should now be available.`
                                })
                              }
                            })],
                            isError: !1
                          })
                        }
                      });
                    }(e) : (B = a, new fI.QN({
                      result: {
                        case: "rejected",
                        value: new vE.xo({
                          reason: B
                        })
                      }
                    }));
                  if (void 0 === a) n.trackMcpToolCallResult(F.ctx, {
                    toolCallId: k.toolCallId,
                    toolName: K.toolName,
                    mcpServerName: ae,
                    paramsJson: o,
                    success: !0
                  }), Q(F.ctx, c, te);else {
                    const e = new eW(a);
                    n.trackMcpToolCallResult(F.ctx, {
                      toolCallId: k.toolCallId,
                      toolName: K.toolName,
                      mcpServerName: ae,
                      paramsJson: o,
                      success: !1,
                      errorMessage: e.message,
                      errorClassification: T0(e),
                      ...FZ(jZ(e))
                    }), X(F.ctx, {
                      failureReason: oQ,
                      retryable: !1,
                      calledWithoutReadDef: te,
                      error: e
                    });
                  }
                  return await s.executeToolCall(F.ctx, r, k.toolCallId, async () => c, () => N0(new H.NX({
                    args: t,
                    result: new H.wT({
                      result: void 0 === a ? {
                        case: "success",
                        value: new H.Ib({
                          serverIdentifier: e
                        })
                      } : {
                        case: "rejected",
                        value: new H.P2({
                          reason: a
                        })
                      }
                    })
                  })), k.hookContextCollector), c;
                } catch (e) {
                  throw n.trackMcpToolCallResult(F.ctx, {
                    toolCallId: k.toolCallId,
                    toolName: K.toolName,
                    mcpServerName: ae,
                    paramsJson: o,
                    success: !1,
                    errorMessage: e instanceof Error ? e.message : String(e),
                    errorClassification: e instanceof Error ? T0(e) : Ez.OTHER_ERROR,
                    ...FZ(jZ(e))
                  }), X(F.ctx, {
                    failureReason: e instanceof eW ? oQ : cQ,
                    retryable: !1,
                    calledWithoutReadDef: te,
                    error: e
                  }), e;
                }
              }
              const pe = S && void 0 !== K.arguments ? await async function (e, {
                  args: t,
                  getReadExecutor: r,
                  toolCallId: n,
                  routeUnavailableReason: s
                }) {
                  const o = (0, DG.IGV)(t);
                  if (0 === o.length) return [];
                  const i = void 0 === s ? "this environment's tool executor does not support them" : await s();
                  if (void 0 !== i) throw o0(`"${DG.Eyz}" arguments can't be used here: ${i}. Read the file and pass its contents instead.`);
                  const a = await (0, DG.vr_)(e, {
                    paths: o,
                    getReadExecutor: r,
                    toolCallId: n
                  });
                  if ("failed" === a.kind) throw o0(a.failure.message);
                  return a.descriptors;
                }(F.ctx, {
                  args: K.arguments,
                  getReadExecutor: () => E?.() ?? t.get(OQ(m) ? DG.Mfc : DG._As),
                  toolCallId: k.toolCallId,
                  routeUnavailableReason: void 0 === x ? void 0 : () => x(F.ctx, ae)
                }) : [],
                me = 0 === (O = pe).length ? void 0 : O.map(e => ({
                  path: e.path,
                  size_bytes: Number(e.sizeBytes)
                })),
                he = function (e) {
                  return 0 === e.length ? void 0 : e.map(e => ({
                    path: e.path,
                    sha256: e.sha256,
                    size_bytes: Number(e.sizeBytes)
                  }));
                }(pe),
                fe = new vE.E_({
                  name: `${K.server}-${K.toolName}`,
                  args: Object.fromEntries(Object.entries(K.arguments ?? {}).map(([e, t]) => [e, Ux.Value.fromJson(t)])),
                  toolCallId: k.toolCallId,
                  providerIdentifier: ae,
                  toolName: K.toolName,
                  serverIdentifier: K.server,
                  symbolicPathArguments: pe,
                  argumentsRepaired: void 0 !== z && 0 === pe.length
                }),
                ge = new fI.nz({
                  args: fe,
                  result: void 0,
                  description: K.description
                });
              return await s.executeToolCall(F.ctx, q0(ge), k.toolCallId, async e => {
                const r = Ep(e);
                r.trackMcpToolCall(e, {
                  toolCallId: k.toolCallId,
                  name: K.toolName,
                  mcpServerName: ae,
                  origin: v0(K.server),
                  plugin: ce,
                  marketplace: le,
                  pluginId: ue,
                  marketplaceId: de
                });
                const o = JSON.stringify(K.arguments ?? {}),
                  i = ie?.tools.find(e => e.toolName === K.toolName),
                  a = s.getAbortSignal?.(e) ?? e.signal,
                  {
                    approval: c,
                    skipApproval: l
                  } = await C.review(e, {
                    meta: k,
                    args: K,
                    descriptor: ie,
                    toolDescriptor: i,
                    toolDefinitionPath: ne,
                    serverDisplayName: ae,
                    mcpMode: $,
                    symbolicPathArgumentsForClassifier: me,
                    symbolicPathArgumentBindings: he,
                    abortSignal: a,
                    onRejectWithoutNativeApproval: t => {
                      const n = new eW("Smart Mode preflight rejected the MCP call");
                      r.trackMcpToolCallResult(e, {
                        toolCallId: k.toolCallId,
                        toolName: K.toolName,
                        mcpServerName: ae,
                        paramsJson: o,
                        success: !1,
                        errorMessage: n.message,
                        errorClassification: T0(n),
                        ...FZ(jZ(t))
                      }), X(e, {
                        failureReason: oQ,
                        retryable: !1,
                        calledWithoutReadDef: te,
                        error: n
                      });
                    }
                  });
                let u;
                void 0 !== c ? fe.smartModeApproval = c : l && (fe.skipApproval = !0);
                try {
                  if (a.aborted) throw new rW();
                  const n = (e, t) => P.execute(e.with(jz, k), t, {
                      execId: qz(k.toolCallId),
                      hookContextCollector: k.hookContextCollector
                    }),
                    s = y && !0 === (0, bY.yC)(i?.annotationsJson)?.readOnlyHint ? k.contextInjectionSignal : void 0;
                  let l;
                  const d = async (e, t) => {
                      if (void 0 === s) return n(e, t);
                      const r = await async function (e) {
                        const {
                            toolCtx: t,
                            steerSignal: r,
                            minRuntimeMs: n,
                            drainMs: s = X0,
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
                        minRuntimeMs: w,
                        drainMs: v,
                        run: e => n(e, t)
                      });
                      return "completed" === r.kind ? r.execResult : (l = r, new vE.iz({
                        result: {
                          case: "success",
                          value: Q0({
                            server: K.server,
                            toolName: K.toolName,
                            runtimeMs: r.runtimeMs
                          })
                        }
                      }));
                    },
                    p = xQ({
                      executor: P,
                      providerIdentifier: ae,
                      toolName: K.toolName,
                      executeFn: d,
                      hookOptions: {
                        resourceAccessor: t,
                        enableExecuteHookExec: _,
                        configuredSteps: m?.hooksConfig?.configuredSteps,
                        model: b,
                        hookContextCollector: k.hookContextCollector
                      },
                      requestContext: {
                        toolCallId: k.toolCallId,
                        model: b,
                        conversationId: bd(e)
                      }
                    });
                  if (u = await p(e, fe), void 0 !== l) {
                    if (u0.info(e, "nal.steer_release.mcp", {
                      server: K.server,
                      toolName: K.toolName,
                      runtimeMs: l.runtimeMs,
                      callId: k.toolCallId,
                      ...(void 0 !== l.execErrorAfterRelease ? {
                        execErrorAfterRelease: l.execErrorAfterRelease instanceof Error ? l.execErrorAfterRelease.message : String(l.execErrorAfterRelease)
                      } : {})
                    }), void 0 !== c) try {
                      await C.cancelApproval(e, c);
                    } catch (e) {
                      u0.warn(F.ctx, "Failed to cancel Smart Mode MCP approval request after steer release", {
                        error: e,
                        requestId: c.requestId
                      });
                    }
                    const t = function (e) {
                      return new fI.QN({
                        result: {
                          case: "success",
                          value: Q0(e)
                        }
                      });
                    }({
                      server: K.server,
                      toolName: K.toolName,
                      runtimeMs: l.runtimeMs
                    });
                    return r.trackMcpToolCallResult(e, {
                      toolCallId: k.toolCallId,
                      toolName: K.toolName,
                      mcpServerName: ae,
                      paramsJson: o,
                      success: !0
                    }), Q(e, t, te), t;
                  }
                } catch (t) {
                  if (void 0 !== c) try {
                    await C.cancelApproval(e, c);
                  } catch (e) {
                    u0.warn(F.ctx, "Failed to cancel Smart Mode MCP approval request", {
                      error: e,
                      requestId: c.requestId
                    });
                  }
                  const s = t instanceof Yz ? t : D0(t instanceof Error ? t.message : String(t), t);
                  r.trackMcpToolCallResult(e, {
                    toolCallId: k.toolCallId,
                    toolName: K.toolName,
                    mcpServerName: ae,
                    paramsJson: o,
                    success: !1,
                    errorMessage: s instanceof Error ? s.message : String(s),
                    errorClassification: T0(s),
                    ...FZ(jZ(t))
                  }), X(e, {
                    failureReason: sQ,
                    retryable: !1,
                    calledWithoutReadDef: te,
                    error: s
                  }), O0(s, {
                    toolName: K.toolName,
                    getMcpToolsToolName: A ? R : void 0,
                    mcpFileSystemOptions: A ? void 0 : n,
                    readToolDefReminder: re,
                    invalidArgsToolDefReminder: oe,
                    stateHandler: k.stateHandler
                  });
                }
                u = await n0({
                  ctx: e,
                  result: u,
                  resourceAccessor: t,
                  projectDir: m?.mcpFileSystemOptions?.workspaceProjectDir ?? n?.workspaceProjectDir ?? m?.env?.projectFolder,
                  osPlatform: m?.env?.osVersion?.split(" ")[0],
                  toolCallId: k.toolCallId
                });
                try {
                  const t = H0(u, {
                    mcpFileSystemOptions: A ? void 0 : n,
                    getMcpToolsToolName: A ? R : void 0,
                    requestedServer: K.server,
                    requestedToolName: K.toolName,
                    readToolDefReminder: re,
                    invalidArgsToolDefReminder: oe,
                    stateHandler: k.stateHandler
                  });
                  return r.trackMcpToolCallResult(e, {
                    toolCallId: k.toolCallId,
                    toolName: K.toolName,
                    mcpServerName: ae,
                    paramsJson: o,
                    ...K0(t),
                    ...FZ(GZ(u))
                  }), Q(e, t, te), t;
                } catch (t) {
                  r.trackMcpToolCallResult(e, {
                    toolCallId: k.toolCallId,
                    toolName: K.toolName,
                    mcpServerName: ae,
                    paramsJson: o,
                    success: !1,
                    errorMessage: t instanceof Error ? t.message : String(t),
                    errorClassification: t instanceof Error ? T0(t) : Ez.OTHER_ERROR,
                    ...C0(u, t)
                  });
                  let n = cQ;
                  throw t instanceof eW ? n = oQ : t instanceof f0 ? n = eQ : t instanceof d0 ? n = nQ : t instanceof y0 ? n = rQ : t instanceof S0 && (n = iQ), X(e, {
                    failureReason: n,
                    retryable: !1,
                    calledWithoutReadDef: te,
                    error: t
                  }), t;
                }
              }, e => q0(new fI.nz({
                ...ge,
                result: e
              })), k.hookContextCollector);
            } catch (e) {
              I.error = e, I.hasError = !0;
            } finally {
              l0(I);
            }
            var O, B, D, q, N;
          },
          ie = '"description": "Search the public docs for the example API",\n  '