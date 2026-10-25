var PDk = L({
    "conversation-root-state-difference.ts"() {
      "use strict";

      E(), Su(), hr();
    }
  }),
  MDk = L({
    "gateway-headers.ts"() {
      "use strict";

      E(), Nis();
    }
  }),
  DDk,
  NDk = L({
    "gateway-request-timing.ts"() {
      "use strict";

      E(), zo(), DDk = new RegExp([String.raw`"type"\s*:\s*"response\.(?:output_text|reasoning_summary_text|reasoning_text|function_call_arguments|refusal)\.(?:delta|done)"`, String.raw`"(?:content|reasoning_content|reasoning|refusal)"\s*:\s*"(?!")`, String.raw`"tool_calls"\s*:\s*\[\s*\{`, String.raw`"type"\s*:\s*"content_block_delta"`].join("|"));
    }
  }),
  Sif,
  LDk = L({
    "mock-transport.ts"() {
      "use strict";

      E(), Su(), XFe(), Agn(), WCr(), ABt(), RBt(), xtt(), ZCr(), nyt(), Mte(), IBt(), zo(), Sif = class {
        constructor(t) {
          this.provider = t;
        }
        async *run(t, e, n) {
          n.onNetworkStarted?.();
          let i;
          const r = e[Symbol.asyncIterator](),
            s = await r.next();
          if (s.done) throw new Error("[MockAgentTransport] No messages received from client stream");
          if (i = s.value, i.message.case !== "runRequest") throw new Error(`[MockAgentTransport] Expected first message to be runRequest, got ${i.message.case}`);
          const o = i.message.value,
            a = o.conversationId,
            l = n.headers["x-request-id"];
          if (!a) throw new Error("[MockAgentTransport] conversationId is required in runRequest");
          if (!l) throw new Error("[MockAgentTransport] x-request-id header is required");
          const c = a,
            u = l,
            d = this.provider({
              conversationId: c,
              requestId: u,
              runRequest: o,
              signal: n.signal
            });
          if (!d) throw new Error(`[MockAgentTransport] No mock stream configured for conversationId=${c}; requestId=${u}`);
          const h = new Map(),
            p = new Map(),
            f = new Set(),
            g = wCi();
          (async () => {
            try {
              for (;;) {
                const $ = await r.next();
                if ($.done) break;
                const H = $.value;
                if (H.message.case === "execClientMessage") {
                  const W = H.message.value,
                    z = W.message?.case;
                  let K, G;
                  for (const [Y, Q] of h.entries()) {
                    const X = Q.toolCall.tool.case;
                    if (X === "readToolCall" && z === "readResult") {
                      K = Y;
                      const ee = W.message.value;
                      let te;
                      if (ee.result.case === "success") {
                        const re = ee.result.value;
                        te = new qke({
                          result: {
                            case: "success",
                            value: {
                              output: re.output,
                              isEmpty: !1,
                              exceededLimit: re.truncated,
                              totalLines: re.totalLines,
                              fileSize: Number(re.fileSize),
                              path: re.path
                            }
                          }
                        });
                      } else {
                        let re;
                        switch (ee.result.case) {
                          case "error":
                            re = ee.result.value.error;
                            break;
                          case "fileNotFound":
                            re = "File not found";
                            break;
                          case "permissionDenied":
                            re = "Permission denied";
                            break;
                          case "invalidFile":
                            re = ee.result.value.reason || "Path is not a valid file to read";
                            break;
                          case "rejected":
                            re = ee.result.value.reason || "Read operation rejected";
                            break;
                          default:
                            re = "Unknown error";
                        }
                        te = new qke({
                          result: {
                            case: "error",
                            value: new PBt({
                              errorMessage: re
                            })
                          }
                        });
                      }
                      const ie = new UAe({
                        args: Q.toolCall.tool.value.args,
                        result: te
                      });
                      G = new Xm({
                        tool: {
                          case: "readToolCall",
                          value: ie
                        }
                      });
                      break;
                    } else if (X === "lsToolCall" && z === "lsResult") {
                      K = Y;
                      const ee = new DBt({
                        args: Q.toolCall.tool.value.args,
                        result: W.message.value
                      });
                      G = new Xm({
                        tool: {
                          case: "lsToolCall",
                          value: ee
                        }
                      });
                      break;
                    } else if (X === "grepToolCall" && z === "grepResult") {
                      K = Y;
                      const ee = new a6e({
                        args: Q.toolCall.tool.value.args,
                        result: W.message.value
                      });
                      G = new Xm({
                        tool: {
                          case: "grepToolCall",
                          value: ee
                        }
                      });
                      break;
                    } else if (X === "deleteToolCall" && z === "deleteResult") {
                      K = Y;
                      const ee = new xBt({
                        args: Q.toolCall.tool.value.args,
                        result: W.message.value
                      });
                      G = new Xm({
                        tool: {
                          case: "deleteToolCall",
                          value: ee
                        }
                      });
                      break;
                    } else if (X === "shellToolCall" && z === "shellResult") {
                      K = Y;
                      const ee = new Yse({
                        args: Q.toolCall.tool.value.args,
                        result: W.message.value
                      });
                      G = new Xm({
                        tool: {
                          case: "shellToolCall",
                          value: ee
                        }
                      });
                      break;
                    } else if (X === "shellToolCall" && z === "shellStream") {
                      const ee = W.message.value,
                        te = ee.event.case;
                      if (!te) break;
                      const ie = p.get(Y) ?? {
                        stdout: "",
                        stderr: ""
                      };
                      switch (te) {
                        case "stdout":
                          {
                            const re = ee.event.value.data ?? "";
                            p.set(Y, {
                              stdout: ie.stdout + re,
                              stderr: ie.stderr
                            });
                            break;
                          }
                        case "stderr":
                          {
                            const re = ee.event.value.data ?? "";
                            p.set(Y, {
                              stdout: ie.stdout,
                              stderr: ie.stderr + re
                            });
                            break;
                          }
                        case "exit":
                          {
                            const re = ee.event.value,
                              se = p.get(Y) ?? ie;
                            p.delete(Y);
                            const oe = Q.toolCall.tool.value.args,
                              le = oe?.command ?? "",
                              ce = re.cwd || oe?.workingDirectory || process.cwd(),
                              ae = Number(re.code ?? 0),
                              de = re.aborted ?? !1,
                              ue = ae === 0 && de !== !0,
                              pe = new Fj({
                                result: ue ? {
                                  case: "success",
                                  value: new Ttt({
                                    command: le,
                                    workingDirectory: ce,
                                    exitCode: ae,
                                    signal: "",
                                    stdout: se.stdout,
                                    stderr: se.stderr,
                                    executionTime: 0
                                  })
                                } : {
                                  case: "failure",
                                  value: new Jfn({
                                    command: le,
                                    workingDirectory: ce,
                                    exitCode: ae,
                                    signal: "",
                                    stdout: se.stdout,
                                    stderr: se.stderr,
                                    executionTime: 0,
                                    aborted: de
                                  })
                                }
                              });
                            K = Y, G = new Xm({
                              tool: {
                                case: "shellToolCall",
                                value: new Yse({
                                  args: oe,
                                  result: pe
                                })
                              }
                            });
                            break;
                          }
                        case "rejected":
                          {
                            p.delete(Y);
                            const re = Q.toolCall.tool.value.args;
                            K = Y, G = new Xm({
                              tool: {
                                case: "shellToolCall",
                                value: new Yse({
                                  args: re,
                                  result: new Fj({
                                    result: {
                                      case: "rejected",
                                      value: ee.event.value
                                    }
                                  })
                                })
                              }
                            });
                            break;
                          }
                        case "permissionDenied":
                          {
                            p.delete(Y);
                            const re = Q.toolCall.tool.value.args;
                            K = Y, G = new Xm({
                              tool: {
                                case: "shellToolCall",
                                value: new Yse({
                                  args: re,
                                  result: new Fj({
                                    result: {
                                      case: "permissionDenied",
                                      value: ee.event.value
                                    }
                                  })
                                })
                              }
                            });
                            break;
                          }
                        case "sandboxUnsupported":
                          {
                            p.delete(Y);
                            const re = Q.toolCall.tool.value.args;
                            K = Y, G = new Xm({
                              tool: {
                                case: "shellToolCall",
                                value: new Yse({
                                  args: re,
                                  result: new Fj({
                                    result: {
                                      case: "spawnError",
                                      value: new ori({
                                        command: ee.event.value.command,
                                        workingDirectory: ee.event.value.workingDirectory,
                                        error: `Sandbox policy '${ee.event.value.sandboxPolicyType}' unsupported: ${ee.event.value.reason}`
                                      })
                                    }
                                  })
                                })
                              }
                            });
                            break;
                          }
                        case "backgrounded":
                          {
                            const re = ee.event.value,
                              se = p.get(Y) ?? ie;
                            p.delete(Y), K = Y, G = new Xm({
                              tool: {
                                case: "shellToolCall",
                                value: new Yse({
                                  args: Q.toolCall.tool.value.args,
                                  result: new Fj({
                                    result: {
                                      case: "success",
                                      value: new Ttt({
                                        command: re.command,
                                        workingDirectory: re.workingDirectory,
                                        stdout: se.stdout,
                                        stderr: se.stderr,
                                        interleavedOutput: se.stdout + se.stderr,
                                        shellId: re.shellId,
                                        pid: re.pid,
                                        msToWait: re.msToWait,
                                        backgroundReason: re.reason
                                      })
                                    }
                                  })
                                })
                              }
                            });
                            break;
                          }
                        case "start":
                        case "hookContext":
                          break;
                        default:
                          {
                            const re = te;
                            throw new Error(`[MockAgentTransport] Unhandled shellStream event case: ${re}`);
                          }
                      }
                      break;
                    }
                  }
                  K && G && (await g.write({
                    callId: K,
                    toolCall: G
                  }));
                } else if (H.message.case === "execClientControlMessage") {
                  const W = H.message.value;
                  if (W.message?.case !== "throw") continue;
                  const [z, K] = h.entries().next().value ?? [void 0, void 0];
                  if (!z || !K) continue;
                  const G = W.message.value.error || "Unknown exec error",
                    Y = K.toolCall.tool.case;
                  let Q;
                  switch (Y) {
                    case "shellToolCall":
                      {
                        const X = K.toolCall.tool.value.args,
                          ee = new Fj({
                            result: {
                              case: "spawnError",
                              value: new ori({
                                command: X?.command ?? "",
                                workingDirectory: X?.workingDirectory || process.cwd(),
                                error: G
                              })
                            }
                          });
                        Q = new Xm({
                          tool: {
                            case: "shellToolCall",
                            value: new Yse({
                              args: X,
                              result: ee
                            })
                          }
                        });
                        break;
                      }
                    case "readToolCall":
                      {
                        const X = K.toolCall.tool.value.args;
                        Q = new Xm({
                          tool: {
                            case: "readToolCall",
                            value: new UAe({
                              args: X,
                              result: new qke({
                                result: {
                                  case: "error",
                                  value: new PBt({
                                    errorMessage: G
                                  })
                                }
                              })
                            })
                          }
                        });
                        break;
                      }
                    case "lsToolCall":
                      {
                        const X = K.toolCall.tool.value.args;
                        Q = new Xm({
                          tool: {
                            case: "lsToolCall",
                            value: new DBt({
                              args: X,
                              result: new fBt({
                                result: {
                                  case: "error",
                                  value: new hri({
                                    path: X?.path ?? "",
                                    error: G
                                  })
                                }
                              })
                            })
                          }
                        });
                        break;
                      }
                    case "grepToolCall":
                      {
                        const X = K.toolCall.tool.value.args;
                        Q = new Xm({
                          tool: {
                            case: "grepToolCall",
                            value: new a6e({
                              args: X,
                              result: new o6e({
                                result: {
                                  case: "error",
                                  value: new asi({
                                    error: G
                                  })
                                }
                              })
                            })
                          }
                        });
                        break;
                      }
                    case "deleteToolCall":
                      {
                        const X = K.toolCall.tool.value.args;
                        Q = new Xm({
                          tool: {
                            case: "deleteToolCall",
                            value: new xBt({
                              args: X,
                              result: new Mtt({
                                result: {
                                  case: "error",
                                  value: new rsi({
                                    path: X?.path ?? "",
                                    error: G
                                  })
                                }
                              })
                            })
                          }
                        });
                        break;
                      }
                    default:
                      {
                        Q = K.toolCall;
                        break;
                      }
                  }
                  Q && (await g.write({
                    callId: z,
                    toolCall: Q
                  }));
                }
              }
            } catch {} finally {
              g.close();
            }
          })().catch(() => {});
          const b = g[Symbol.asyncIterator](),
            y = (async function* () {
              try {
                for await (const $ of g) {
                  const H = h.get($.callId);
                  if (H) {
                    const W = new pyt({
                        callId: $.callId,
                        toolCall: $.toolCall,
                        modelCallId: H.modelCallId
                      }),
                      z = new Ik({
                        message: {
                          case: "toolCallCompleted",
                          value: W
                        }
                      });
                    yield new mJ({
                      message: {
                        case: "interactionUpdate",
                        value: z
                      }
                    }), h.delete($.callId);
                  }
                }
              } catch {}
            })(),
            S = d[Symbol.asyncIterator](),
            k = y[Symbol.asyncIterator]();
          let w = !1,
            T = !1,
            I = 0,
            A = null,
            P;
          const M = 15e3;
          let N = null,
            O = null,
            U = null,
            j;
          for (; !w || !T;) {
            if (!w && !N && (N = S.next().then(W => ({
              source: "mock",
              result: W
            }))), !T && !O && (O = k.next().then(W => ({
              source: "exec",
              result: W
            }))), A !== null && P !== void 0 && I > 0 && f.size > 0) {
              const W = P + M;
              if (U === null || j !== W) {
                j = W;
                const z = Math.max(0, W - Date.now());
                U = new Promise(K => {
                  setTimeout(() => K({
                    source: "timeout"
                  }), z);
                });
              }
            } else U = null, j = void 0;
            const $ = [];
            if (N && $.push(N), O && $.push(O), U && $.push(U), $.length === 0) break;
            const H = await Promise.race($);
            if (H.source === "timeout") U = null, j = void 0;else {
              const {
                source: W,
                result: z
              } = H;
              if (W === "mock" && (N = null), W === "exec" && (O = null), z.done) {
                W === "mock" && (w = !0, I === 0 && g.close()), W === "exec" && (T = !0);
                continue;
              }
              let K = null;
              if (W === "mock" && z.value.message.case === "interactionUpdate") {
                const G = z.value.message.value;
                if (G.message.case === "toolCallStarted") {
                  const Y = G.message.value;
                  Y.toolCall && h.set(Y.callId, {
                    resolve: () => {},
                    reject: () => {},
                    toolCall: Y.toolCall,
                    modelCallId: Y.modelCallId
                  });
                } else if (G.message.case === "partialToolCall") {
                  const Y = G.message.value;
                  Y.toolCall && h.set(Y.callId, {
                    resolve: () => {},
                    reject: () => {},
                    toolCall: Y.toolCall,
                    modelCallId: Y.modelCallId
                  });
                }
              } else if (W === "mock" && z.value.message.case === "execServerMessage") {
                I++;
                const Y = z.value.message.value.message.value.toolCallId ?? "";
                Y && f.add(Y);
              } else if (W === "exec" && z.value.message.case === "interactionUpdate") {
                const G = z.value.message.value;
                if (G.message.case === "toolCallCompleted") {
                  I--;
                  const Y = G.message.value.callId;
                  Y && f.delete(Y), w && I === 0 && g.close(), A && I === 0 && (K = A, A = null, P = void 0);
                }
              }
              W === "mock" && z.value.message.case === "interactionUpdate" ? z.value.message.value.message.case === "turnEnded" && I > 0 ? (A = z.value, P ??= Date.now()) : yield z.value : yield z.value, K !== null && (yield K);
            }
            if (A !== null && P !== void 0 && Date.now() - P > M && I > 0 && f.size > 0) for (const W of Array.from(f)) {
              const z = h.get(W);
              if (!z) {
                f.delete(W), I = Math.max(0, I - 1);
                continue;
              }
              const K = z.toolCall.tool.case,
                G = "Mock exec produced no result";
              let Y;
              switch (K) {
                case "shellToolCall":
                  {
                    const Q = z.toolCall.tool.value.args;
                    Y = new Xm({
                      tool: {
                        case: "shellToolCall",
                        value: new Yse({
                          args: Q,
                          result: new Fj({
                            result: {
                              case: "spawnError",
                              value: new ori({
                                command: Q?.command ?? "",
                                workingDirectory: Q?.workingDirectory || process.cwd(),
                                error: G
                              })
                            }
                          })
                        })
                      }
                    });
                    break;
                  }
                case "readToolCall":
                  {
                    const Q = z.toolCall.tool.value.args;
                    Y = new Xm({
                      tool: {
                        case: "readToolCall",
                        value: new UAe({
                          args: Q,
                          result: new qke({
                            result: {
                              case: "error",
                              value: new PBt({
                                errorMessage: G
                              })
                            }
                          })
                        })
                      }
                    });
                    break;
                  }
                case "lsToolCall":
                  {
                    const Q = z.toolCall.tool.value.args;
                    Y = new Xm({
                      tool: {
                        case: "lsToolCall",
                        value: new DBt({
                          args: Q,
                          result: new fBt({
                            result: {
                              case: "error",
                              value: new hri({
                                path: Q?.path ?? "",
                                error: G
                              })
                            }
                          })
                        })
                      }
                    });
                    break;
                  }
                case "grepToolCall":
                  {
                    const Q = z.toolCall.tool.value.args;
                    Y = new Xm({
                      tool: {
                        case: "grepToolCall",
                        value: new a6e({
                          args: Q,
                          result: new o6e({
                            result: {
                              case: "error",
                              value: new asi({
                                error: G
                              })
                            }
                          })
                        })
                      }
                    });
                    break;
                  }
                case "deleteToolCall":
                  {
                    const Q = z.toolCall.tool.value.args;
                    Y = new Xm({
                      tool: {
                        case: "deleteToolCall",
                        value: new xBt({
                          args: Q,
                          result: new Mtt({
                            result: {
                              case: "error",
                              value: new rsi({
                                path: Q?.path ?? "",
                                error: G
                              })
                            }
                          })
                        })
                      }
                    });
                    break;
                  }
                default:
                  {
                    Y = z.toolCall;
                    break;
                  }
              }
              f.delete(W), Y && (await g.write({
                callId: W,
                toolCall: Y
              }));
            }
          }
          A && (yield A);
        }
      };
    }
  });
function kif(t) {
  return `${Cif}${t}`;
}
function ODk(t) {
  switch (t) {
    case "turns":
      return "turns";
    case "todos":
      return "todos";
    case "plan":
    case "plans":
      return "plan";
    case "summary":
    case "summaryArchive":
    case "summaryArchives":
    case "selfSummaryCount":
      return "summary";
    case "fileStates":
    case "fileStatesV2":
    case "readPaths":
      return "file_states";
    case "subagentStates":
    case "subagentStateRefs":
    case "subagentThreads":
    case "subagentRunsByParentToolCallId":
    case "communicateUpdateHistory":
    case "communicateUpdateFinalSummary":
    case "communicateUpdateCompletedSubtitle":
    case "communicateUpdateStatesByParentToolCallId":
      return "subagent_state";
    case "pendingToolCalls":
    case "completedAskQuestionToolCallIds":
      return "tool_state";
    case "goalState":
      return "goal_state";
    case "mode":
    case "agentType":
    case "isRootProjectConversation":
    case "durableSkillBlocks":
    case "durableCustomModeId":
      return "configuration";
    default:
      return "other";
  }
}
function FDk(t) {
  if (!BDk(t)) return;
  const e = JSON.stringify(t);
  return new TextEncoder().encode(e).byteLength <= Tif ? e : void 0;
}
function BDk(t) {
  return !Wtl(t) || t.version !== 1 || !wif(t.rendererRootBlobIdHex) || t.previousRendererRootBlobIdHex !== void 0 && !wif(t.previousRendererRootBlobIdHex) || typeof t.predecessorVerified != "boolean" || !Cxn(t.throughWriterSequence) || !Cxn(t.writersOmitted) || typeof t.writerInstanceId != "string" || t.writerInstanceId.length === 0 || t.writerInstanceId.length > 128 || !Cxn(t.writtenAtMs) || !Array.isArray(t.writers) || t.writers.length > Gtl ? !1 : t.writers.every(UDk);
}
function UDk(t) {
  return !Wtl(t) || !qis(Eif, t.reason) || !qis(Iif, t.hostOwnedAtWrite) || !Cxn(t.fieldsOmitted) || !Array.isArray(t.fields) || t.fields.length > qtl ? !1 : t.fields.every(e => Wtl(e) && qis(ztl, e.field) && qis(xif, e.direction) && Cxn(e.beforeCount) && Cxn(e.afterCount));
}
function qis(t, e) {
  return typeof e == "string" && t.includes(e);
}
function Wtl(t) {
  return typeof t == "object" && t !== null;
}
function wif(t) {
  return typeof t == "string" && /^[0-9a-f]{64}$/.test(t);
}
function Cxn(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0;
}
var Cif,
  Tif,
  Gtl,
  qtl,
  jDk,
  Eif,
  Iif,
  ztl,
  xif,
  $Dk = L({
    "renderer-root-writer-diagnostic.ts"() {
      "use strict";

      E(), Cif = "composerRootWriterDiagnostic:", Tif = 4 * 1024, Gtl = 4, qtl = 8, jDk = 10080 * 60 * 1e3, Eif = ["agent_checkpoint", "git_auto_accept", "transcript_recovery", "restore_or_rewind", "host_hydrate", "goal_mutation", "migration_or_import", "other"], Iif = ["true", "false", "unknown"], ztl = ["turns", "todos", "plan", "summary", "file_states", "subagent_state", "tool_state", "goal_state", "configuration", "other"], xif = ["added", "removed", "changed"];
    }
  });
function Vtl(t) {
  if (t.providerTtftMs !== void 0) return {
    firstTokenMs: t.serverFirstTokenMs,
    setupMs: t.preStreamSetupMs,
    ...(t.clientPrepMs === void 0 ? {} : {
      prepMs: t.clientPrepMs
    }),
    modelCallMs: t.providerTtftMs
  };
}
function HDk(t, e) {
  if (e.clock === "server") {
    t.setServerTtftBreakdown(e);
    return;
  }
  const n = Vtl(e);
  n !== void 0 && t.setLocalLoopTtftBreakdown(n);
}
var WDk = L({
    "ttft-breakdown.ts"() {
      "use strict";

      E();
    }
  }),
  dV = L({
    "index.ts"() {
      E(), nAk(), HZm(), Nis(), bif(), uif(), PDk(), Sxn(), Qtf(), vnf(), MDk(), NDk(), ynf(), znf(), LDk(), $Dk(), Enf(), Pnf(), qnf(), aif(), Ntl(), WDk(), Utl(), Nis();
    }
  });
async function GDk(t) {
  if (t.serializedDiagnostic === void 0) return !1;
  try {
    await t.persist(t.serializedDiagnostic);
  } catch {
    return !1;
  }
  return t.acknowledge(), !0;
}
function qDk() {
  return {
    reason: "other",
    hostOwnedAtWrite: "unknown",
    fields: [{
      field: "other",
      direction: "changed",
      beforeCount: 1,
      afterCount: 1
    }],
    fieldsOmitted: 0
  };
}
function Aif(t) {
  const e = zDk({
    before: t.before,
    after: t.after
  });
  if (e !== void 0) {
    try {
      t.metricsService.increment({
        stat: Rif,
        tags: {
          reason: t.provenance.reason,
          host_owned: t.provenance.hostOwned
        }
      });
    } catch {}
    try {
      t.logService.info(`[composer] renderer conversation root write session=${t.sessionId} reason=${t.provenance.reason} hostOwned=${t.provenance.hostOwned} fields=${KDk(e.fields)}`);
    } catch {}
    try {
      const n = t.provenance.span;
      n?.setAttribute("renderer.conversation_root_write.last_reason", t.provenance.reason), n?.setAttribute("renderer.conversation_root_write.last_host_owned", t.provenance.hostOwned), n?.setAttribute("renderer.conversation_root_write.last_field_count", e.fields.length);
    } catch {}
    return e;
  }
}
function zDk(t) {
  const {
    before: e,
    after: n
  } = t;
  if (e === n) return;
  let i;
  try {
    i = IDk({
      before: e,
      after: n
    });
  } catch {
    return {
      fields: [{
        field: "other",
        direction: "changed",
        beforeCount: 1,
        afterCount: 1
      }]
    };
  }
  if (i.length !== 0) return {
    fields: i.map(r => ({
      field: ODk(r.field),
      direction: VDk(r.hostCount, r.rendererCount),
      beforeCount: r.hostCount,
      afterCount: r.rendererCount
    })).sort((r, s) => Ktl.indexOf(r.field) - Ktl.indexOf(s.field))
  };
}
function VDk(t, e) {
  return e > t ? "added" : e < t ? "removed" : "changed";
}
function KDk(t) {
  return t.map(e => `${e.field}:${e.direction}:${e.beforeCount}->${e.afterCount}`).join(",");
}