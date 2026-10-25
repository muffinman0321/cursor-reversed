var jr_ = W({
    "conversation-root-state-difference.ts"() {
      "use strict";

      I(), Md(), yi();
    }
  }),
  Vr_ = W({
    "gateway-headers.ts"() {
      "use strict";

      I(), TXi();
    }
  }),
  qr_,
  zr_ = W({
    "gateway-request-timing.ts"() {
      "use strict";

      I(), Il(), qr_ = new RegExp([String.raw`"type"\s*:\s*"response\.(?:output_text|reasoning_summary_text|reasoning_text|function_call_arguments|refusal)\.(?:delta|done)"`, String.raw`"(?:content|reasoning_content|reasoning|refusal)"\s*:\s*"(?!")`, String.raw`"tool_calls"\s*:\s*\[\s*\{`, String.raw`"type"\s*:\s*"content_block_delta"`].join("|"));
    }
  }),
  xuh,
  Kr_ = W({
    "mock-transport.ts"() {
      "use strict";

      I(), Md(), _7e(), uGt(), GWi(), dGt(), pNn(), YUe(), ZWi(), gGt(), lte(), lNn(), Il(), xuh = class {
        constructor(e) {
          this.provider = e;
        }
        async *run(e, t, n) {
          n.onNetworkStarted?.();
          let i;
          const r = t[Symbol.asyncIterator](),
            s = await r.next();
          if (s.done) throw new Error("[MockAgentTransport] No messages received from client stream");
          if (i = s.value, i.message.case !== "runRequest") throw new Error(`[MockAgentTransport] Expected first message to be runRequest, got ${i.message.case}`);
          const o = i.message.value,
            a = o.conversationId,
            c = n.headers["x-request-id"];
          if (!a) throw new Error("[MockAgentTransport] conversationId is required in runRequest");
          if (!c) throw new Error("[MockAgentTransport] x-request-id header is required");
          const l = a,
            u = c,
            h = this.provider({
              conversationId: l,
              requestId: u,
              runRequest: o,
              signal: n.signal
            });
          if (!h) throw new Error(`[MockAgentTransport] No mock stream configured for conversationId=${l}; requestId=${u}`);
          const p = new Map(),
            g = new Map(),
            f = new Set(),
            v = QOn();
          (async () => {
            try {
              for (;;) {
                const q = await r.next();
                if (q.done) break;
                const z = q.value;
                if (z.message.case === "execClientMessage") {
                  const Y = z.message.value,
                    Z = Y.message?.case;
                  let X, K;
                  for (const [Q, te] of p.entries()) {
                    const ee = te.toolCall.tool.case;
                    if (ee === "readToolCall" && Z === "readResult") {
                      X = Q;
                      const ne = Y.message.value;
                      let oe;
                      if (ne.result.case === "success") {
                        const le = ne.result.value;
                        oe = new eTe({
                          result: {
                            case: "success",
                            value: {
                              output: le.output,
                              isEmpty: !1,
                              exceededLimit: le.truncated,
                              totalLines: le.totalLines,
                              fileSize: Number(le.fileSize),
                              path: le.path
                            }
                          }
                        });
                      } else {
                        let le;
                        switch (ne.result.case) {
                          case "error":
                            le = ne.result.value.error;
                            break;
                          case "fileNotFound":
                            le = "File not found";
                            break;
                          case "permissionDenied":
                            le = "Permission denied";
                            break;
                          case "invalidFile":
                            le = ne.result.value.reason || "Path is not a valid file to read";
                            break;
                          case "rejected":
                            le = ne.result.value.reason || "Read operation rejected";
                            break;
                          default:
                            le = "Unknown error";
                        }
                        oe = new eTe({
                          result: {
                            case: "error",
                            value: new mGt({
                              errorMessage: le
                            })
                          }
                        });
                      }
                      const ce = new _Le({
                        args: te.toolCall.tool.value.args,
                        result: oe
                      });
                      K = new ng({
                        tool: {
                          case: "readToolCall",
                          value: ce
                        }
                      });
                      break;
                    } else if (ee === "lsToolCall" && Z === "lsResult") {
                      X = Q;
                      const ne = new Ewt({
                        args: te.toolCall.tool.value.args,
                        result: Y.message.value
                      });
                      K = new ng({
                        tool: {
                          case: "lsToolCall",
                          value: ne
                        }
                      });
                      break;
                    } else if (ee === "grepToolCall" && Z === "grepResult") {
                      X = Q;
                      const ne = new w8e({
                        args: te.toolCall.tool.value.args,
                        result: Y.message.value
                      });
                      K = new ng({
                        tool: {
                          case: "grepToolCall",
                          value: ne
                        }
                      });
                      break;
                    } else if (ee === "deleteToolCall" && Z === "deleteResult") {
                      X = Q;
                      const ne = new kwt({
                        args: te.toolCall.tool.value.args,
                        result: Y.message.value
                      });
                      K = new ng({
                        tool: {
                          case: "deleteToolCall",
                          value: ne
                        }
                      });
                      break;
                    } else if (ee === "shellToolCall" && Z === "shellResult") {
                      X = Q;
                      const ne = new koe({
                        args: te.toolCall.tool.value.args,
                        result: Y.message.value
                      });
                      K = new ng({
                        tool: {
                          case: "shellToolCall",
                          value: ne
                        }
                      });
                      break;
                    } else if (ee === "shellToolCall" && Z === "shellStream") {
                      const ne = Y.message.value,
                        oe = ne.event.case;
                      if (!oe) break;
                      const ce = g.get(Q) ?? {
                        stdout: "",
                        stderr: ""
                      };
                      switch (oe) {
                        case "stdout":
                          {
                            const le = ne.event.value.data ?? "";
                            g.set(Q, {
                              stdout: ce.stdout + le,
                              stderr: ce.stderr
                            });
                            break;
                          }
                        case "stderr":
                          {
                            const le = ne.event.value.data ?? "";
                            g.set(Q, {
                              stdout: ce.stdout,
                              stderr: ce.stderr + le
                            });
                            break;
                          }
                        case "exit":
                          {
                            const le = ne.event.value,
                              ue = g.get(Q) ?? ce;
                            g.delete(Q);
                            const de = te.toolCall.tool.value.args,
                              pe = de?.command ?? "",
                              fe = le.cwd || de?.workingDirectory || process.cwd(),
                              me = Number(le.code ?? 0),
                              Ce = le.aborted ?? !1,
                              ye = me === 0 && Ce !== !0,
                              ke = new z$({
                                result: ye ? {
                                  case: "success",
                                  value: new vkt({
                                    command: pe,
                                    workingDirectory: fe,
                                    exitCode: me,
                                    signal: "",
                                    stdout: ue.stdout,
                                    stderr: ue.stderr,
                                    executionTime: 0
                                  })
                                } : {
                                  case: "failure",
                                  value: new lDn({
                                    command: pe,
                                    workingDirectory: fe,
                                    exitCode: me,
                                    signal: "",
                                    stdout: ue.stdout,
                                    stderr: ue.stderr,
                                    executionTime: 0,
                                    aborted: Ce
                                  })
                                }
                              });
                            X = Q, K = new ng({
                              tool: {
                                case: "shellToolCall",
                                value: new koe({
                                  args: de,
                                  result: ke
                                })
                              }
                            });
                            break;
                          }
                        case "rejected":
                          {
                            g.delete(Q);
                            const le = te.toolCall.tool.value.args;
                            X = Q, K = new ng({
                              tool: {
                                case: "shellToolCall",
                                value: new koe({
                                  args: le,
                                  result: new z$({
                                    result: {
                                      case: "rejected",
                                      value: ne.event.value
                                    }
                                  })
                                })
                              }
                            });
                            break;
                          }
                        case "permissionDenied":
                          {
                            g.delete(Q);
                            const le = te.toolCall.tool.value.args;
                            X = Q, K = new ng({
                              tool: {
                                case: "shellToolCall",
                                value: new koe({
                                  args: le,
                                  result: new z$({
                                    result: {
                                      case: "permissionDenied",
                                      value: ne.event.value
                                    }
                                  })
                                })
                              }
                            });
                            break;
                          }
                        case "sandboxUnsupported":
                          {
                            g.delete(Q);
                            const le = te.toolCall.tool.value.args;
                            X = Q, K = new ng({
                              tool: {
                                case: "shellToolCall",
                                value: new koe({
                                  args: le,
                                  result: new z$({
                                    result: {
                                      case: "spawnError",
                                      value: new uDn({
                                        command: ne.event.value.command,
                                        workingDirectory: ne.event.value.workingDirectory,
                                        error: `Sandbox policy '${ne.event.value.sandboxPolicyType}' unsupported: ${ne.event.value.reason}`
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
                            const le = ne.event.value,
                              ue = g.get(Q) ?? ce;
                            g.delete(Q), X = Q, K = new ng({
                              tool: {
                                case: "shellToolCall",
                                value: new koe({
                                  args: te.toolCall.tool.value.args,
                                  result: new z$({
                                    result: {
                                      case: "success",
                                      value: new vkt({
                                        command: le.command,
                                        workingDirectory: le.workingDirectory,
                                        stdout: ue.stdout,
                                        stderr: ue.stderr,
                                        interleavedOutput: ue.stdout + ue.stderr,
                                        shellId: le.shellId,
                                        pid: le.pid,
                                        msToWait: le.msToWait,
                                        backgroundReason: le.reason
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
                            const le = oe;
                            throw new Error(`[MockAgentTransport] Unhandled shellStream event case: ${le}`);
                          }
                      }
                      break;
                    }
                  }
                  X && K && (await v.write({
                    callId: X,
                    toolCall: K
                  }));
                } else if (z.message.case === "execClientControlMessage") {
                  const Y = z.message.value;
                  if (Y.message?.case !== "throw") continue;
                  const [Z, X] = p.entries().next().value ?? [void 0, void 0];
                  if (!Z || !X) continue;
                  const K = Y.message.value.error || "Unknown exec error",
                    Q = X.toolCall.tool.case;
                  let te;
                  switch (Q) {
                    case "shellToolCall":
                      {
                        const ee = X.toolCall.tool.value.args,
                          ne = new z$({
                            result: {
                              case: "spawnError",
                              value: new uDn({
                                command: ee?.command ?? "",
                                workingDirectory: ee?.workingDirectory || process.cwd(),
                                error: K
                              })
                            }
                          });
                        te = new ng({
                          tool: {
                            case: "shellToolCall",
                            value: new koe({
                              args: ee,
                              result: ne
                            })
                          }
                        });
                        break;
                      }
                    case "readToolCall":
                      {
                        const ee = X.toolCall.tool.value.args;
                        te = new ng({
                          tool: {
                            case: "readToolCall",
                            value: new _Le({
                              args: ee,
                              result: new eTe({
                                result: {
                                  case: "error",
                                  value: new mGt({
                                    errorMessage: K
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
                        const ee = X.toolCall.tool.value.args;
                        te = new ng({
                          tool: {
                            case: "lsToolCall",
                            value: new Ewt({
                              args: ee,
                              result: new kkt({
                                result: {
                                  case: "error",
                                  value: new fDn({
                                    path: ee?.path ?? "",
                                    error: K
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
                        const ee = X.toolCall.tool.value.args;
                        te = new ng({
                          tool: {
                            case: "grepToolCall",
                            value: new w8e({
                              args: ee,
                              result: new Cwt({
                                result: {
                                  case: "error",
                                  value: new qWi({
                                    error: K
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
                        const ee = X.toolCall.tool.value.args;
                        te = new ng({
                          tool: {
                            case: "deleteToolCall",
                            value: new kwt({
                              args: ee,
                              result: new k8e({
                                result: {
                                  case: "error",
                                  value: new uNn({
                                    path: ee?.path ?? "",
                                    error: K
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
                        te = X.toolCall;
                        break;
                      }
                  }
                  te && (await v.write({
                    callId: Z,
                    toolCall: te
                  }));
                }
              }
            } catch {} finally {
              v.close();
            }
          })().catch(() => {});
          const y = v[Symbol.asyncIterator](),
            w = (async function* () {
              try {
                for await (const q of v) {
                  const z = p.get(q.callId);
                  if (z) {
                    const Y = new gtt({
                        callId: q.callId,
                        toolCall: q.toolCall,
                        modelCallId: z.modelCallId
                      }),
                      Z = new dy({
                        message: {
                          case: "toolCallCompleted",
                          value: Y
                        }
                      });
                    yield new BG({
                      message: {
                        case: "interactionUpdate",
                        value: Z
                      }
                    }), p.delete(q.callId);
                  }
                }
              } catch {}
            })(),
            E = h[Symbol.asyncIterator](),
            x = w[Symbol.asyncIterator]();
          let A = !1,
            M = !1,
            D = 0,
            L = null,
            O;
          const F = 15e3;
          let H = null,
            B = null,
            G = null,
            j;
          for (; !A || !M;) {
            if (!A && !H && (H = E.next().then(Y => ({
              source: "mock",
              result: Y
            }))), !M && !B && (B = x.next().then(Y => ({
              source: "exec",
              result: Y
            }))), L !== null && O !== void 0 && D > 0 && f.size > 0) {
              const Y = O + F;
              if (G === null || j !== Y) {
                j = Y;
                const Z = Math.max(0, Y - Date.now());
                G = new Promise(X => {
                  setTimeout(() => X({
                    source: "timeout"
                  }), Z);
                });
              }
            } else G = null, j = void 0;
            const q = [];
            if (H && q.push(H), B && q.push(B), G && q.push(G), q.length === 0) break;
            const z = await Promise.race(q);
            if (z.source === "timeout") G = null, j = void 0;else {
              const {
                source: Y,
                result: Z
              } = z;
              if (Y === "mock" && (H = null), Y === "exec" && (B = null), Z.done) {
                Y === "mock" && (A = !0, D === 0 && v.close()), Y === "exec" && (M = !0);
                continue;
              }
              let X = null;
              if (Y === "mock" && Z.value.message.case === "interactionUpdate") {
                const K = Z.value.message.value;
                if (K.message.case === "toolCallStarted") {
                  const Q = K.message.value;
                  Q.toolCall && p.set(Q.callId, {
                    resolve: () => {},
                    reject: () => {},
                    toolCall: Q.toolCall,
                    modelCallId: Q.modelCallId
                  });
                } else if (K.message.case === "partialToolCall") {
                  const Q = K.message.value;
                  Q.toolCall && p.set(Q.callId, {
                    resolve: () => {},
                    reject: () => {},
                    toolCall: Q.toolCall,
                    modelCallId: Q.modelCallId
                  });
                }
              } else if (Y === "mock" && Z.value.message.case === "execServerMessage") {
                D++;
                const Q = Z.value.message.value.message.value.toolCallId ?? "";
                Q && f.add(Q);
              } else if (Y === "exec" && Z.value.message.case === "interactionUpdate") {
                const K = Z.value.message.value;
                if (K.message.case === "toolCallCompleted") {
                  D--;
                  const Q = K.message.value.callId;
                  Q && f.delete(Q), A && D === 0 && v.close(), L && D === 0 && (X = L, L = null, O = void 0);
                }
              }
              Y === "mock" && Z.value.message.case === "interactionUpdate" ? Z.value.message.value.message.case === "turnEnded" && D > 0 ? (L = Z.value, O ??= Date.now()) : yield Z.value : yield Z.value, X !== null && (yield X);
            }
            if (L !== null && O !== void 0 && Date.now() - O > F && D > 0 && f.size > 0) for (const Y of Array.from(f)) {
              const Z = p.get(Y);
              if (!Z) {
                f.delete(Y), D = Math.max(0, D - 1);
                continue;
              }
              const X = Z.toolCall.tool.case,
                K = "Mock exec produced no result";
              let Q;
              switch (X) {
                case "shellToolCall":
                  {
                    const te = Z.toolCall.tool.value.args;
                    Q = new ng({
                      tool: {
                        case: "shellToolCall",
                        value: new koe({
                          args: te,
                          result: new z$({
                            result: {
                              case: "spawnError",
                              value: new uDn({
                                command: te?.command ?? "",
                                workingDirectory: te?.workingDirectory || process.cwd(),
                                error: K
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
                    const te = Z.toolCall.tool.value.args;
                    Q = new ng({
                      tool: {
                        case: "readToolCall",
                        value: new _Le({
                          args: te,
                          result: new eTe({
                            result: {
                              case: "error",
                              value: new mGt({
                                errorMessage: K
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
                    const te = Z.toolCall.tool.value.args;
                    Q = new ng({
                      tool: {
                        case: "lsToolCall",
                        value: new Ewt({
                          args: te,
                          result: new kkt({
                            result: {
                              case: "error",
                              value: new fDn({
                                path: te?.path ?? "",
                                error: K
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
                    const te = Z.toolCall.tool.value.args;
                    Q = new ng({
                      tool: {
                        case: "grepToolCall",
                        value: new w8e({
                          args: te,
                          result: new Cwt({
                            result: {
                              case: "error",
                              value: new qWi({
                                error: K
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
                    const te = Z.toolCall.tool.value.args;
                    Q = new ng({
                      tool: {
                        case: "deleteToolCall",
                        value: new kwt({
                          args: te,
                          result: new k8e({
                            result: {
                              case: "error",
                              value: new uNn({
                                path: te?.path ?? "",
                                error: K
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
                    Q = Z.toolCall;
                    break;
                  }
              }
              f.delete(Y), Q && (await v.write({
                callId: Y,
                toolCall: Q
              }));
            }
          }
          L && (yield L);
        }
      };
    }
  });
function Auh(e) {
  return `${Muh}${e}`;
}
function Yr_(e) {
  switch (e) {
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
function Xr_(e) {
  if (!Zr_(e)) return;
  const t = JSON.stringify(e);
  return new TextEncoder().encode(t).byteLength <= Duh ? t : void 0;
}
function Zr_(e) {
  return !iyo(e) || e.version !== 1 || !Ruh(e.rendererRootBlobIdHex) || e.previousRendererRootBlobIdHex !== void 0 && !Ruh(e.previousRendererRootBlobIdHex) || typeof e.predecessorVerified != "boolean" || !DVt(e.throughWriterSequence) || !DVt(e.writersOmitted) || typeof e.writerInstanceId != "string" || e.writerInstanceId.length === 0 || e.writerInstanceId.length > 128 || !DVt(e.writtenAtMs) || !Array.isArray(e.writers) || e.writers.length > ryo ? !1 : e.writers.every(Qr_);
}
function Qr_(e) {
  return !iyo(e) || !OXi(Puh, e.reason) || !OXi(Luh, e.hostOwnedAtWrite) || !DVt(e.fieldsOmitted) || !Array.isArray(e.fields) || e.fields.length > syo ? !1 : e.fields.every(t => iyo(t) && OXi(oyo, t.field) && OXi(Nuh, t.direction) && DVt(t.beforeCount) && DVt(t.afterCount));
}
function OXi(e, t) {
  return typeof t == "string" && e.includes(t);
}
function iyo(e) {
  return typeof e == "object" && e !== null;
}
function Ruh(e) {
  return typeof e == "string" && /^[0-9a-f]{64}$/.test(e);
}
function DVt(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}
var Muh,
  Duh,
  ryo,
  syo,
  Jr_,
  Puh,
  Luh,
  oyo,
  Nuh,
  es_ = W({
    "renderer-root-writer-diagnostic.ts"() {
      "use strict";

      I(), Muh = "composerRootWriterDiagnostic:", Duh = 4 * 1024, ryo = 4, syo = 8, Jr_ = 10080 * 60 * 1e3, Puh = ["agent_checkpoint", "git_auto_accept", "transcript_recovery", "restore_or_rewind", "host_hydrate", "goal_mutation", "migration_or_import", "other"], Luh = ["true", "false", "unknown"], oyo = ["turns", "todos", "plan", "summary", "file_states", "subagent_state", "tool_state", "goal_state", "configuration", "other"], Nuh = ["added", "removed", "changed"];
    }
  });
function ayo(e) {
  if (e.providerTtftMs !== void 0) return {
    firstTokenMs: e.serverFirstTokenMs,
    setupMs: e.preStreamSetupMs,
    ...(e.clientPrepMs === void 0 ? {} : {
      prepMs: e.clientPrepMs
    }),
    modelCallMs: e.providerTtftMs
  };
}
function ts_(e, t) {
  if (t.clock === "server") {
    e.setServerTtftBreakdown(t);
    return;
  }
  const n = ayo(t);
  n !== void 0 && e.setLocalLoopTtftBreakdown(n);
}
var ns_ = W({
    "ttft-breakdown.ts"() {
      "use strict";

      I();
    }
  }),
  iH = W({
    "index.ts"() {
      I(), mJv(), Bsh(), TXi(), Euh(), vuh(), jr_(), AVt(), rlh(), Clh(), Vr_(), zr_(), Ilh(), Jlh(), Kr_(), es_(), Plh(), Blh(), Qlh(), muh(), Kbo(), ns_(), Jbo(), TXi();
    }
  });
async function is_(e) {
  if (e.serializedDiagnostic === void 0) return !1;
  try {
    await e.persist(e.serializedDiagnostic);
  } catch {
    return !1;
  }
  return e.acknowledge(), !0;
}
function rs_() {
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
function Ouh(e) {
  const t = ss_({
    before: e.before,
    after: e.after
  });
  if (t !== void 0) {
    try {
      e.metricsService.increment({
        stat: Fuh,
        tags: {
          reason: e.provenance.reason,
          host_owned: e.provenance.hostOwned
        }
      });
    } catch {}
    try {
      e.logService.info(`[composer] renderer conversation root write session=${e.sessionId} reason=${e.provenance.reason} hostOwned=${e.provenance.hostOwned} fields=${as_(t.fields)}`);
    } catch {}
    try {
      const n = e.provenance.span;
      n?.setAttribute("renderer.conversation_root_write.last_reason", e.provenance.reason), n?.setAttribute("renderer.conversation_root_write.last_host_owned", e.provenance.hostOwned), n?.setAttribute("renderer.conversation_root_write.last_field_count", t.fields.length);
    } catch {}
    return t;
  }
}
function ss_(e) {
  const {
    before: t,
    after: n
  } = e;
  if (t === n) return;
  let i;
  try {
    i = $r_({
      before: t,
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
      field: Yr_(r.field),
      direction: os_(r.hostCount, r.rendererCount),
      beforeCount: r.hostCount,
      afterCount: r.rendererCount
    })).sort((r, s) => cyo.indexOf(r.field) - cyo.indexOf(s.field))
  };
}
function os_(e, t) {
  return t > e ? "added" : t < e ? "removed" : "changed";
}
function as_(e) {
  return e.map(t => `${t.field}:${t.direction}:${t.beforeCount}->${t.afterCount}`).join(",");
}