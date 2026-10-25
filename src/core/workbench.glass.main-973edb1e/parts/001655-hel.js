function hel(t) {
  const e = new Set();
  for (const n of t) {
    const i = n.delivery;
    i === void 0 || i.hostLock === !0 || i.messageId === void 0 || i.serverConfirmed === !0 || e.add(i.messageId);
  }
  return e;
}
function _ef(t) {
  let e = t.headers.length;
  for (; e > 0;) {
    const n = t.headers[e - 1];
    if (n === void 0 || !n.isHuman || !t.unconfirmedSteerMessageIds.has(n.bubbleId)) break;
    e -= 1;
  }
  return e;
}
var P2k = L({
  "steer-outbox.ts"() {
    "use strict";

    E();
  }
});
function M2k(t) {
  switch (t.message.case) {
    case "assistantMessage":
      return {
        startedAtMs: t.message.value.startedAtMs,
        completedAtMs: t.message.value.completedAtMs
      };
    case "thinkingMessage":
      return {
        startedAtMs: t.message.value.startedAtMs,
        completedAtMs: t.message.value.completedAtMs
      };
    case "toolCall":
      return {
        startedAtMs: t.message.value.startedAtMs,
        completedAtMs: t.message.value.completedAtMs
      };
    case void 0:
      return bef;
    default:
      return t.message;
  }
}
var bef,
  D2k = L({
    "conversation-step-timing.ts"() {
      "use strict";

      E(), bef = {
        startedAtMs: void 0,
        completedAtMs: void 0
      };
    }
  });
function pel(t) {
  const e = t.trim().toLowerCase();
  return e.startsWith("[") && e.endsWith("]") ? e.slice(1, -1) : e;
}
function N2k(t) {
  const e = t.trim();
  if (e.length === 0) return;
  const n = e.includes("://") ? e : `https://${e}`;
  try {
    return new URL(n);
  } catch {
    return;
  }
}
function yef(t) {
  const e = t.split(".");
  if (e.length !== 4) return;
  let n = wis;
  for (const i of e) {
    if (!/^\d{1,3}$/.test(i)) return;
    const r = Number(i);
    if (!Number.isInteger(r) || r < 0 || r > 255) return;
    n = n << kef | BigInt(r);
  }
  return {
    version: 4,
    value: n
  };
}
function mel(t) {
  if (t.length === 0) return [];
  const e = [],
    n = t.split(":");
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (r.length === 0) return;
    if (r.includes(".")) {
      if (i !== n.length - 1) return;
      const s = yef(r);
      if (!s) return;
      e.push(Number(s.value >> Cis & gel)), e.push(Number(s.value & gel));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(r)) return;
    e.push(Number.parseInt(r, 16));
  }
  return e;
}
function L2k(t) {
  const e = pel(t);
  if (e.length === 0 || e.includes(":::")) return;
  const n = e.indexOf("::");
  if (n === -1) {
    const c = mel(e);
    return !c || c.length !== 8 ? void 0 : {
      version: 6,
      value: c.reduce((u, d) => u << Cis | BigInt(d), wis)
    };
  }
  if (e.indexOf("::", n + 1) !== -1) return;
  const i = e.slice(0, n),
    r = e.slice(n + 2),
    s = mel(i),
    o = mel(r);
  if (!s || !o) return;
  const a = s.length + o.length;
  return a > 7 ? void 0 : {
    version: 6,
    value: [...s, ...new Array(8 - a).fill(0), ...o].reduce((c, u) => c << Cis | BigInt(u), wis)
  };
}
function Sef(t) {
  return yef(t) ?? L2k(t);
}
function O2k(t, e) {
  const n = e.lastIndexOf("/");
  if (n <= 0 || n === e.length - 1) return !1;
  const i = Sef(e.slice(0, n)),
    r = Sef(t);
  if (!i || !r || i.version !== r.version) return !1;
  const s = Number(e.slice(n + 1)),
    o = i.version === 4 ? 32 : 128;
  if (!Number.isInteger(s) || s < 0 || s > o) return !1;
  const a = BigInt(o - s);
  return r.value >> a === i.value >> a;
}
function F2k(t, e) {
  const n = pel(t),
    i = pel(e);
  if (i === "*") return !0;
  if (i.includes("/")) return O2k(n, i);
  if (i.startsWith("*.")) {
    const r = i.slice(2);
    return n === r || n.endsWith(`.${r}`);
  }
  return n === i;
}
function B2k(t, e) {
  return e.some(n => F2k(t, n));
}
function fel(t, e) {
  const n = N2k(t);
  return n ? B2k(n.hostname, e) : !1;
}
var wis,
  kef,
  Cis,
  gel,
  U2k = L({
    "domain-utils.ts"() {
      "use strict";

      E(), wis = BigInt(0), kef = BigInt(8), Cis = BigInt(16), gel = BigInt(65535);
    }
  });
function VTi(t) {
  return t?.status === bel;
}
function Tis(t) {
  return t?.status === yel;
}
function vel(t) {
  return Number(t?.activeDurationMs ?? BigInt(0));
}
function KTi(t, e, n) {
  return e === void 0 ? t : t + Math.max(0, n - e);
}
function j2k(t, e) {
  const n = t?.lastAccruedAtMs;
  return KTi(vel(t), n === void 0 ? void 0 : Number(n), e);
}
function $2k(t, e) {
  return {
    activeDurationMs: t?.activeDurationMs ?? BigInt(0),
    lastAccruedAtMs: BigInt(e)
  };
}
function H2k(t, e) {
  return {
    activeDurationMs: BigInt(j2k(t, e)),
    lastAccruedAtMs: void 0
  };
}
function _el(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function W2k(t) {
  return _el(t) ? t.role === "assistant" ? typeof t.content == "string" ? !0 : Array.isArray(t.content) && !t.content.some(e => _el(e) && e.type === "tool-call") : t.role === "tool" && Array.isArray(t.content) && t.content.every(e => _el(e) && e.type === "tool-result" && typeof e.toolCallId == "string" && typeof e.toolName == "string") : !1;
}
function G2k(t) {
  return t.some(e => {
    try {
      return !W2k(JSON.parse(e));
    } catch {
      return !0;
    }
  });
}
function q2k(t, e) {
  return t !== void 0 && z2k(t, e) && t.status === bel && Cef.test(t.goalId);
}
function z2k(t, e) {
  return t.agentSessionId === void 0 ? t.conversationId === e.conversationId : V2k(t, e.agentSessionId);
}
function V2k(t, e) {
  return t.agentSessionId === void 0 ? !0 : t.agentSessionId.length > 0 && e !== void 0 && e.length > 0 && t.agentSessionId === e;
}
function wef(t) {
  const e = t.goalState;
  if (!(!t.featureEnabled || !q2k(e, {
    conversationId: t.conversationId,
    agentSessionId: t.agentSessionId
  }) || G2k(t.pendingToolCallMessages))) return {
    goalId: e.goalId
  };
}
var bel,
  yel,
  Cef,
  Tef,
  K2k = L({
    "goal-continuation.ts"() {
      "use strict";

      E(), bel = 1, yel = 2, Cef = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Tef = class {
        constructor(t) {
          this.host = t, this.inFlight = new Map(), this.requested = new Set();
        }
        async reconcile(t) {
          if (this.inFlight.has(t)) {
            this.requested.add(t);
            return;
          }
          do {
            this.requested.delete(t);
            const e = new AbortController();
            this.inFlight.set(t, e);
            try {
              const n = this.host.getSnapshot(t);
              if (n === void 0 || e.signal.aborted) break;
              const i = wef(n);
              if (i === void 0) break;
              await this.host.dispatchGoalContinuation({
                conversationId: t,
                candidate: i,
                abortController: e
              });
            } catch (n) {
              this.requested.delete(t), e.signal.aborted || this.host.onError(t, n);
            } finally {
              this.inFlight.get(t) === e && this.inFlight.delete(t);
            }
          } while (this.requested.delete(t));
        }
        cancel(t) {
          this.inFlight.get(t)?.abort(), this.requested.delete(t);
        }
        cancelAll() {
          for (const t of this.inFlight.values()) t.abort();
          this.requested.clear();
        }
        dispose() {
          this.cancelAll();
        }
      };
    }
  }),
  Y2k = L({
    "goal-pursuit-guidelines.ts"() {
      "use strict";

      E();
    }
  }),
  Eef,
  cL,
  Ief = L({
    "interaction-queries.ts"() {
      "use strict";

      E(), Su(), Bsi(), oyt(), qbt(), qgn(), Pjo(), Isi(), Msi(), $gn(), Eef = class extends Error {
        constructor(t) {
          super(`Deferred interaction response requested for query ${t.id} (${t.query.case ?? "unknown"})`), this.query = t, this.name = "DeferredInteractionResponseError", Object.setPrototypeOf(this, new.target.prototype);
        }
      }, cL = {
        webSearchApproved(t) {
          return new iO({
            id: t,
            result: {
              case: "webSearchRequestResponse",
              value: new FBt({
                result: {
                  case: "approved",
                  value: new Ssi()
                }
              })
            }
          });
        },
        webSearchRejected(t, e) {
          return new iO({
            id: t,
            result: {
              case: "webSearchRequestResponse",
              value: new FBt({
                result: {
                  case: "rejected",
                  value: new ksi({
                    reason: e ?? ""
                  })
                }
              })
            }
          });
        },
        webFetchApproved(t) {
          return new iO({
            id: t,
            result: {
              case: "webFetchRequestResponse",
              value: new lyt({
                result: {
                  case: "approved",
                  value: new Ggn()
                }
              })
            }
          });
        },
        webFetchRejected(t, e) {
          return new iO({
            id: t,
            result: {
              case: "webFetchRequestResponse",
              value: new lyt({
                result: {
                  case: "rejected",
                  value: new Psi({
                    reason: e ?? ""
                  })
                }
              })
            }
          });
        },
        askQuestion(t, e) {
          return new iO({
            id: t,
            result: {
              case: "askQuestionInteractionResponse",
              value: new Gtt({
                result: e
              })
            }
          });
        },
        switchModeApproved(t) {
          return new iO({
            id: t,
            result: {
              case: "switchModeRequestResponse",
              value: new l6e({
                result: {
                  case: "approved",
                  value: new Esi()
                }
              })
            }
          });
        },
        switchModeRejected(t, e) {
          return new iO({
            id: t,
            result: {
              case: "switchModeRequestResponse",
              value: new l6e({
                result: {
                  case: "rejected",
                  value: new ayt({
                    reason: e ?? ""
                  })
                }
              })
            }
          });
        },
        createPlan(t, e) {
          return new iO({
            id: t,
            result: {
              case: "createPlanRequestResponse",
              value: new lTr({
                result: e
              })
            }
          });
        },
        setupVmEnvironment(t, e) {
          return new iO({
            id: t,
            result: {
              case: "setupVmEnvironmentResult",
              value: e
            }
          });
        },
        replaceEnv(t, e) {
          return new iO({
            id: t,
            result: {
              case: "replaceEnvResult",
              value: e
            }
          });
        },
        prManagement(t, e) {
          return new iO({
            id: t,
            result: {
              case: "prManagementResult",
              value: e
            }
          });
        },
        mcpAuthApproved(t) {
          return new iO({
            id: t,
            result: {
              case: "mcpAuthRequestResponse",
              value: new CY({
                result: {
                  case: "approved",
                  value: new BBt()
                }
              })
            }
          });
        },
        mcpAuthRejected(t, e) {
          return new iO({
            id: t,
            result: {
              case: "mcpAuthRequestResponse",
              value: new CY({
                result: {
                  case: "rejected",
                  value: new wve({
                    reason: e ?? "Authentication was rejected"
                  })
                }
              })
            }
          });
        },
        connectScmApproved(t) {
          return new iO({
            id: t,
            result: {
              case: "connectScmRequestResponse",
              value: new q$e({
                result: {
                  case: "approved",
                  value: new Osi()
                }
              })
            }
          });
        },
        connectScmRejected(t, e) {
          return new iO({
            id: t,
            result: {
              case: "connectScmRequestResponse",
              value: new q$e({
                result: {
                  case: "rejected",
                  value: new Fsi({
                    reason: e ?? "Connecting GitHub was skipped"
                  })
                }
              })
            }
          });
        },
        connectScmFailed(t, e) {
          return new iO({
            id: t,
            result: {
              case: "connectScmRequestResponse",
              value: new q$e({
                result: {
                  case: "failed",
                  value: new gTr({
                    error: e ?? "Failed to connect GitHub"
                  })
                }
              })
            }
          });
        },
        generateImageApproved(t, e) {
          return new iO({
            id: t,
            result: {
              case: "generateImageRequestResponse",
              value: new jwr({
                result: {
                  case: "approved",
                  value: new z9o({
                    description: e ?? ""
                  })
                }
              })
            }
          });
        },
        generateImageRejected(t, e) {
          return new iO({
            id: t,
            result: {
              case: "generateImageRequestResponse",
              value: new jwr({
                result: {
                  case: "rejected",
                  value: new V9o({
                    reason: e ?? ""
                  })
                }
              })
            }
          });
        }
      };
    }
  });
function X2k() {
  return new Dsi({
    result: {
      case: "error",
      value: new hTr({
        error: "PR management is only available in cloud agents"
      })
    }
  });
}
function xef(t, e) {
  switch (t.query.case) {
    case "webSearchRequestQuery":
      return cL.webSearchRejected(t.id, e);
    case "webFetchRequestQuery":
      return cL.webFetchRejected(t.id, e);
    case "askQuestionInteractionQuery":
      return cL.askQuestion(t.id, new kve({
        result: {
          case: "rejected",
          value: new Csi({
            reason: e
          })
        }
      }));
    case "switchModeRequestQuery":
      return cL.switchModeRejected(t.id, e);
    case "createPlanRequestQuery":
      return cL.createPlan(t.id, new syt({
        result: {
          case: "error",
          value: new ujo({
            error: e
          })
        }
      }));
    case "setupVmEnvironmentArgs":
      return cL.setupVmEnvironment(t.id, new xsi({
        result: {
          case: "success",
          value: new uTr({})
        }
      }));
    case "replaceEnvArgs":
      return cL.replaceEnv(t.id, new Nsi({
        result: {
          case: "failure",
          value: new mTr({
            errorMessage: e,
            setupLogs: ""
          })
        }
      }));
    case "prManagementRequestQuery":
      return cL.prManagement(t.id, new Dsi({
        result: {
          case: "error",
          value: new hTr({
            error: e
          })
        }
      }));
    case "mcpAuthRequestQuery":
      return cL.mcpAuthRejected(t.id, e);
    case "connectScmRequestQuery":
      return cL.connectScmRejected(t.id, e);
    case "generateImageRequestQuery":
      return cL.generateImageRejected(t.id, e);
    case void 0:
      return;
    default:
      return t.query;
  }
}
var Q2k,
  Z2k = L({
    "interaction-listener.ts"() {
      "use strict";

      E(), Wgn(), oyt(), Pjo(), fTr(), Ijo(), Ief(), Q2k = class extends Error {
        static {
          this.telemetryName = "InteractionListenerStreamClosedError";
        }
        constructor(t, e = {}) {
          super(t), this.name = "InteractionListenerStreamClosedError", this.cause = e.cause, Object.setPrototypeOf(this, new.target.prototype);
        }
      };
    }
  });
function J2k(t, e) {
  return ePk(t, n => {
    e.observe(n.id);
  });
}
function ePk(t, e) {
  const {
    enqueuePostTurnEndedWork: n,
    flushPostTurnEndedWork: i
  } = t;
  return {
    sendUpdate: (r, s) => t.sendUpdate(r, s),
    query: (r, s) => (e(s), t.query(r, s)),
    enqueuePostTurnEndedWork: n === void 0 ? void 0 : r => n.call(t, r),
    flushPostTurnEndedWork: i === void 0 ? void 0 : r => i.call(t, r)
  };
}
var Aef,
  tPk = L({
    "interaction-query-ids.ts"() {
      "use strict";

      E(), Aef = class {
        constructor(t = 0) {
          this.nextId = t;
        }
        next() {
          return this.nextId++;
        }
        peekNext() {
          return this.nextId;
        }
        observe(t) {
          Number.isSafeInteger(t) && t >= this.nextId && (this.nextId = t + 1);
        }
      };
    }
  }),
  Eis,
  nPk = L({
    "interaction-updates.ts"() {
      "use strict";

      E(), Su(), Eis = {
        textDelta(t, e) {
          return new Ik({
            messageStartedAtMs: e,
            message: {
              case: "textDelta",
              value: new YBt({
                text: t
              })
            }
          });
        },
        toolCallStarted(t, e, n) {
          return new Ik({
            messageStartedAtMs: e.startedAtMs,
            message: {
              case: "toolCallStarted",
              value: new XBt({
                callId: t,
                toolCall: e,
                modelCallId: n
              })
            }
          });
        },
        toolCallCompleted(t, e, n) {
          return new Ik({
            messageStartedAtMs: e.startedAtMs,
            message: {
              case: "toolCallCompleted",
              value: new pyt({
                callId: t,
                toolCall: e,
                modelCallId: n
              })
            }
          });
        },
        toolCallDelta(t, e, n, i) {
          return new Ik({
            messageStartedAtMs: i,
            message: {
              case: "toolCallDelta",
              value: new qTr({
                callId: t,
                toolCallDelta: e,
                modelCallId: n
              })
            }
          });
        },
        thinkingDelta(t, e, n) {
          return new Ik({
            messageStartedAtMs: n,
            message: {
              case: "thinkingDelta",
              value: new ioi({
                text: t,
                thinkingStyle: e
              })
            }
          });
        },
        thinkingCompleted(t, e) {
          return new Ik({
            messageStartedAtMs: e,
            message: {
              case: "thinkingCompleted",
              value: new roi({
                thinkingDurationMs: t
              })
            }
          });
        },
        userMessageAppended(t) {
          return new Ik({
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "userMessageAppended",
              value: new KTr({
                userMessage: t
              })
            }
          });
        },
        partialToolCall(t, e, n) {
          return new Ik({
            messageStartedAtMs: e.startedAtMs,
            message: {
              case: "partialToolCall",
              value: new zTr({
                callId: t,
                toolCall: e,
                modelCallId: n
              })
            }
          });
        },
        tokenDelta(t) {
          return new Ik({
            message: {
              case: "tokenDelta",
              value: new rHo({
                tokens: t
              })
            }
          });
        },
        summary(t) {
          return new Ik({
            message: {
              case: "summary",
              value: new sHo({
                summary: t
              })
            }
          });
        },
        summaryStarted() {
          return new Ik({
            message: {
              case: "summaryStarted",
              value: new oHo()
            }
          });
        },
        heartbeat() {
          return new Ik({
            message: {
              case: "heartbeat",
              value: new VTr()
            }
          });
        },
        summaryCompleted(t, e) {
          return new Ik({
            message: {
              case: "summaryCompleted",
              value: new aHo({
                hookMessage: t,
                failed: e
              })
            }
          });
        },
        shellOutputDelta(t) {
          return new Ik({
            message: {
              case: "shellOutputDelta",
              value: new lHo({
                event: t
              })
            }
          });
        },
        turnEnded(t, e) {
          return new Ik({
            message: {
              case: "turnEnded",
              value: new soi({
                ...(t ? {
                  inputTokens: BigInt(t.inputTokens),
                  outputTokens: BigInt(t.outputTokens),
                  cacheReadTokens: BigInt(t.cacheReadTokens),
                  cacheWriteTokens: BigInt(t.cacheWriteTokens),
                  reasoningTokens: BigInt(t.reasoningTokens ?? 0)
                } : {}),
                ...(e !== void 0 ? {
                  endedAtMs: e
                } : {})
              })
            }
          });
        },
        stepStarted(t) {
          return new Ik({
            message: {
              case: "stepStarted",
              value: new cHo({
                stepId: BigInt(t)
              })
            }
          });
        },
        toolRequestsListed(t) {
          return new Ik({
            message: {
              case: "toolRequestsListed",
              value: new uHo({
                callCount: Math.max(0, t)
              })
            }
          });
        },
        stepCompleted(t, e) {
          return new Ik({
            message: {
              case: "stepCompleted",
              value: new dHo({
                stepId: BigInt(t),
                stepDurationMs: BigInt(e)
              })
            }
          });
        },
        activeBranchChange(t, e) {
          return new Ik({
            message: {
              case: "activeBranchChange",
              value: new hHo({
                path: t,
                branchName: e
              })
            }
          });
        },
        feedbackRequest(t, e, n, i = [], r = {}) {
          return new Ik({
            message: {
              case: "feedbackRequest",
              value: new mHo({
                requestId: t,
                canonicalModelName: e,
                categories: [...n],
                categoryGroups: [...i],
                title: r.title,
                negativeTitle: r.negativeTitle,
                commentPlaceholder: r.commentPlaceholder
              })
            }
          });
        }
      };
    }
  }),
  iPk = L({
    "mcp-auth-flow.ts"() {
      "use strict";

      E(), qgn();
    }
  }),
  rPk = L({
    "categories.ts"() {
      "use strict";

      E();
    }
  });
function sPk(t, e) {
  const n = s => t.reduce((o, a) => o + Math.min(a, s), 0);
  let i = 0,
    r = xis;
  for (; i < r;) {
    const s = Math.ceil((i + r) / 2);
    n(s) <= e ? i = s : r = s - 1;
  }
  return i;
}
function pat(t) {
  return `category:${t}`;
}
function Ref(t) {
  return t?.schemaVersion === Sel ? t.nodes : void 0;
}
function oPk(t) {
  const e = Ref(t.tree);
  return {
    nodes: e ?? [],
    incomplete: e === void 0 || t.unavailableBlobCount > 0
  };
}
var Sel,
  Iis,
  xis,
  Ais,
  YTi = L({
    "prompt-context-usage-contract.ts"() {
      "use strict";

      E(), Sel = 2, Iis = "earlier_conversation", xis = 4e3, Ais = "User Message";
    }
  });
function aPk(t) {
  return t.split(/\r?\n/).filter(e => e.trim() !== Pef).join(`
`);
}
function mat(t, e = !0) {
  if (t >= 1e6) {
    const n = t / 1e6;
    return `${e ? n.toFixed(1) : n}M`;
  }
  if (t >= 1e3) {
    const n = t / 1e3;
    return `${e ? n.toFixed(1) : n}K`;
  }
  return t.toString();
}
function lPk(t) {
  const e = t.trim();
  return e.length === 0 || /^[a-z][a-z0-9+.-]*:/i.test(e) && !/^[a-z]:[\\/]/i.test(e) ? !1 : e.includes("/") || e.includes("\\");
}
function cPk(t) {
  return t.split(/[\\/]+/).filter(e => e.length > 0);
}
function uPk(t) {
  const e = cPk(t),
    n = e[e.length - 1] ?? t;
  if (n === "SKILL.md" && e.length >= 2) return e[e.length - 2] ?? n;
  for (const i of [".mdc", ".md"]) if (n.endsWith(i)) return n.slice(0, -i.length);
  return n;
}
function dPk(t) {
  const {
    categoryId: e,
    nodeLabel: n
  } = t;
  if (e !== "rules" && e !== "skills") return;
  const i = n.trim();
  if (lPk(i)) return {
    kind: "file",
    path: i,
    label: uPk(i)
  };
}
function hPk(t, e, n) {
  if (e <= 0 || t.length === 0) return t.map(() => 0);
  const i = t.map(c => c.characterCount ?? c.text.length),
    r = i.reduce((c, u) => c + u, 0),
    s = Math.max(r, n);
  if (s <= 0) return t.map(() => 0);
  const o = i.map((c, u) => {
      const d = e * c / s;
      return {
        index: u,
        floor: Math.floor(d),
        remainder: d - Math.floor(d)
      };
    }),
    a = o.map(c => c.floor);
  let l = Math.round(e * r / s) - a.reduce((c, u) => c + u, 0);
  for (const c of [...o].sort((u, d) => d.remainder - u.remainder)) {
    if (l <= 0) break;
    a[c.index] = (a[c.index] ?? 0) + 1, l--;
  }
  return a;
}
function pPk(t, e) {
  const n = aPk(e);
  if (n.length === 0) return;
  const i = e.length < t.characterCount,
    r = n.length / e.length,
    s = Math.round(t.estimatedTokens * r);
  return {
    id: t.id,
    ...(t.parentId !== void 0 ? {
      parentId: t.parentId
    } : {}),
    categoryId: t.categoryId,
    label: t.label,
    text: i ? `${n}${kel}` : n,
    ...(s > 0 ? {
      estimatedTokens: s
    } : {}),
    characterCount: i ? Math.round(t.characterCount * r) : n.length,
    ...mPk(dPk({
      categoryId: t.categoryId,
      nodeLabel: t.label
    })),
    ...(t.source !== void 0 ? {
      messageIndex: t.source.messageIndex
    } : {})
  };
}
function mPk(t) {
  return t === void 0 ? {} : {
    source: t
  };
}
function fPk(t) {
  const e = [];
  t.estimatedTokens > 0 && e.push(`~${mat(t.estimatedTokens)} tokens`), t.characterCount > 0 && e.push(`${t.characterCount.toLocaleString()} chars`);
  const n = e.length > 0 ? e.join(" \xB7 ") : "metadata only";
  return {
    id: t.id,
    ...(t.parentId !== void 0 ? {
      parentId: t.parentId
    } : {}),
    categoryId: t.categoryId,
    label: t.label,
    text: `${n}. The full schema is sent to the model but not shown here.`,
    estimatedTokens: t.estimatedTokens,
    characterCount: t.characterCount
  };
}
function gPk(t, e) {
  return {
    id: t.id,
    ...(t.parentId !== void 0 ? {
      parentId: t.parentId
    } : {}),
    categoryId: t.categoryId,
    label: t.label,
    text: "The oldest messages and tool calls, past the report's row limit. Their text is not listed here.",
    bodyKind: "note",
    ...(t.estimatedTokens > 0 ? {
      estimatedTokens: t.estimatedTokens
    } : {}),
    characterCount: t.characterCount + e
  };
}
function vPk(t) {
  return t.text.length <= xis ? t : {
    ...t,
    text: `${t.text.slice(0, xis)}${kel}`,
    characterCount: t.characterCount ?? t.text.length
  };
}
function _Pk(t) {
  const e = [],
    n = [];
  let i = 0,
    r = !1;
  for (const a of t.nodes) a.categoryId === "conversation" && (i += a.characterCount, r ||= a.kind === Iis);
  const s = r ? Math.max(i, t.conversationCharacterTotal ?? 0) : i;
  for (const a of t.nodes) {
    const l = a.categoryId === "conversation";
    if (l && a.kind === Iis) {
      n.push(gPk(a, s - i));
      continue;
    }
    if (!a.contentAvailable || a.inlineContent === void 0) continue;
    const c = pPk(a, a.inlineContent);
    c !== void 0 && (l ? n.push(vPk(c)) : e.push(c));
  }
  const o = hPk(n, t.conversationTokenTotal, s);
  n.forEach((a, l) => {
    const c = o[l] ?? 0,
      {
        estimatedTokens: u,
        ...d
      } = a;
    e.push(c > 0 ? {
      ...d,
      estimatedTokens: c
    } : d);
  });
  for (const a of t.nodes) a.kind === "tool_definition" && !a.contentAvailable && e.push(fPk(a));
  return e;
}
var Pef,
  kel,
  bPk = L({
    "context-usage-report.ts"() {
      "use strict";

      E(), YTi(), Pef = "[REDACTED]", kel = `
\u2026`;
    }
  });
function yPk(t) {
  return t.estimatedTokens !== void 0 && t.estimatedTokens > 0 ? t.estimatedTokens : Math.max(0, Math.round((t.characterCount ?? t.text.length) / 4));
}
function wel(t) {
  return t.categoryId === "rules" && /^Rule \d+$/i.test(t.label.trim());
}
function SPk(t) {
  const e = t.filter(wel);
  let n = t;
  if (e.length > 0) {
    const i = t.findIndex(wel);
    n = [...t.slice(0, i), {
      id: Cel,
      parentId: pat("rules"),
      categoryId: "rules",
      label: "Cursor & User Rules",
      text: "Rules that Cursor and the user add to guide agent behavior. The full contents are omitted here.",
      bodyKind: "note",
      estimatedTokens: e.reduce((r, s) => r + yPk(s), 0),
      characterCount: e.reduce((r, s) => r + (s.characterCount ?? s.text.length), 0)
    }, ...t.slice(i).filter(r => !wel(r))];
  }
  return n.map(i => i.categoryId !== "rules" || i.id === Cel ? i : {
    ...i,
    parentId: i.source?.kind === "file" ? Tel : Eel
  });
}
function Mef(t) {
  return t.replace(/\\/g, "/").replace(/\/+$/, "");
}
function kPk(t, e) {
  const n = Mef(e);
  return t === n || t.startsWith(`${n}/`);
}
function wPk(t) {
  return t.includes("/.cursor/skills/") || t.includes("/.agents/skills/");
}
function CPk(t, e) {
  if (t.source?.kind !== "file") return Ris;
  const n = Mef(t.source.path);
  return n.includes("/.cursor/skills-cursor/") ? Iel : n.includes("/.cursor/plugins/") ? Rel : wPk(n) ? (e.kind === "local" ? e.workspaceRoots.some(r => kPk(n, r.path)) : !Nef.test(n)) ? Ael : xel : Ris;
}
function TPk(t) {
  for (const [n, i] of [["cursor-", Pel], ["user-", Mel], ["plugin-", Nel]]) if (t.startsWith(n)) return {
    groupId: i,
    label: t.slice(n.length)
  };
  const e = /^dashboard-team-\d+-(.+)$/.exec(t)?.[1];
  return e !== void 0 ? {
    groupId: Del,
    label: e
  } : {
    groupId: Lel,
    label: t
  };
}
function EPk(t) {
  const e = /\bserverUseInstructions="([^"]*)"/.exec(t)?.[1];
  if (e === void 0) return Pis;
  const n = e.replaceAll("&quot;", '"').replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").trim();
  return n.length > 0 ? n : Pis;
}
function IPk(t, e) {
  if (t.categoryId === "skills") return {
    ...t,
    parentId: CPk(t, e)
  };
  if (t.categoryId === "mcp") {
    const n = TPk(t.label),
      i = EPk(t.text);
    return {
      ...t,
      parentId: n.groupId,
      label: n.label,
      text: i,
      bodyKind: i === Pis ? "note" : "context"
    };
  }
  return t;
}
function xPk(t, e) {
  const {
    files: n
  } = e;
  return SPk(t).map(i => {
    const r = IPk(i, n);
    if (n.kind === "local" || r.source === void 0) return r;
    const {
      source: s,
      ...o
    } = r;
    return {
      ...o,
      label: s.label
    };
  });
}
function APk(t) {
  const e = t.filter(s => s.categoryId === "conversation"),
    n = new Set();
  for (const s of e) s.label === Ais && s.messageIndex !== void 0 && n.add(s.messageIndex);
  const i = [];
  let r = 0;
  for (const s of e) {
    let o = i[i.length - 1];
    (s.messageIndex === void 0 ? s.label === Ais : n.has(s.messageIndex) && s.messageIndex !== o?.messageIndex) ? (r++, o = {
      id: `conversation-turn:${s.id}`,
      title: `Turn ${r}`,
      itemIds: [],
      ...(s.messageIndex !== void 0 ? {
        messageIndex: s.messageIndex
      } : {})
    }, i.push(o)) : o === void 0 && (o = s.bodyKind === "note" ? {
      id: "conversation-turn:earlier",
      title: "Earlier conversation",
      itemIds: []
    } : {
      id: "conversation-turn:before-first-user-message",
      title: "Before first user message",
      itemIds: []
    }, i.push(o)), o.itemIds.push(s.id);
  }
  return i.map(({
    id: s,
    title: o,
    itemIds: a
  }) => ({
    id: s,
    title: o,
    itemIds: a
  }));
}
var Cel,
  Tel,
  Eel,
  Iel,
  xel,
  Ael,
  Rel,
  Ris,
  Pel,
  Mel,
  Del,
  Nel,
  Lel,
  Pis,
  Def,
  Nef,
  RPk = L({
    "context-usage-report-groups.ts"() {
      "use strict";

      E(), YTi(), Cel = "rules:cursor-and-user-rules", Tel = "rules:project-rules", Eel = "rules:team-rules", Iel = "skills:cursor-skills", xel = "skills:user-skills", Ael = "skills:workspace-skills", Rel = "skills:plugin-skills", Ris = "skills:other-skills", Pel = "mcp:cursor", Mel = "mcp:user", Del = "mcp:team", Nel = "mcp:plugin", Lel = "mcp:other", Pis = "No server-level description was provided for this MCP server.", Def = {
        [Tel]: "Project Rules",
        [Eel]: "Team Rules",
        [Iel]: "Cursor Skills",
        [xel]: "User Skills",
        [Ael]: "Workspace Skills",
        [Rel]: "Plugin Skills",
        [Ris]: "Other",
        [Pel]: "Cursor MCPs",
        [Mel]: "User MCPs",
        [Del]: "Team MCPs",
        [Nel]: "Plugin MCPs",
        [Lel]: "Other MCPs"
      }, Nef = /^(?:~|\/root|\/home\/[^/]+|\/Users\/[^/]+|[A-Za-z]:\/Users\/[^/]+)\/\.(?:cursor|agents)\/skills\//;
    }
  });
function Lef(t, e) {
  let n = !1;
  for (let i = e; i < t.length; i++) {
    const r = t[i];
    if (n) {
      r === '"' && (n = !1);
      continue;
    }
    if (r === '"') {
      n = !0;
      continue;
    }
    if (r === ">") return i;
  }
  return -1;
}
function XTi(t, e) {
  const n = [],
    i = /<([a-zA-Z_][a-zA-Z0-9_]*)(?=[\s/>])/g;
  let r = 0;
  for (; r < t.length;) {
    i.lastIndex = r;
    const s = i.exec(t);
    if (s === null) break;
    const o = s.index,
      a = s[1];
    if (!e(a)) {
      r = o + 1;
      continue;
    }
    const l = Lef(t, o + 1 + a.length);
    if (l === -1) break;
    const c = `</${a}>`,
      u = t.indexOf(c, l + 1);
    if (u === -1) {
      r = o + 1;
      continue;
    }
    const d = u + c.length;
    n.push({
      start: o,
      end: d,
      tagName: a
    }), r = d;
  }
  return n;
}
function PPk(t, e) {
  const n = [],
    i = /<([a-zA-Z_][a-zA-Z0-9_]*)(?=[\s/>])/g;
  let r = 0;
  for (; r < t.length;) {
    i.lastIndex = r;
    const s = i.exec(t);
    if (s === null) break;
    const o = s.index,
      a = s[1];
    if (!e(a)) {
      r = o + 1;
      continue;
    }
    const l = Lef(t, o + 1 + a.length);
    if (l === -1) break;
    let c = l - 1;
    for (; c > o && /\s/.test(t[c]);) c--;
    if (t[c] !== "/") {
      r = o + 1;
      continue;
    }
    const u = l + 1;
    n.push({
      start: o,
      end: u,
      tagName: a
    }), r = u;
  }
  return n;
}
function Oef(t) {
  return Fef.has(t);
}
function MPk(t) {
  const e = new Set(),
    n = [],
    i = r => {
      e.has(r.start) || (e.add(r.start), n.push(r));
    };
  for (const r of PPk(t, Oef)) i(r);
  for (const r of XTi(t, Oef)) i(r);
  return n;
}
function Oel(t, e) {
  return XTi(t, n => n === e);
}
var Fef,
  Mis = L({
    "prompt-tag-parsing.ts"() {
      "use strict";

      E(), Fef = new Set(["mcp_file_system_server", "mcp_meta_tool_server", "namespace", "dynamic_tool_namespace"]);
    }
  });
function DPk(t) {
  return t.startsWith("mcp_");
}
function NPk(t) {
  return t.startsWith("dynamic_tool");
}
function Fel(t) {
  return DPk(t) || NPk(t);
}
function LPk(t) {
  return Uef.some(e => e === t) || Fel(t);
}
function OPk(t) {
  const e = [];
  let n = 0;
  for (const i of t.split(`
`)) {
    const r = i.trim(),
      s = jef.exec(r)?.[1];
    if (s !== void 0) {
      const o = n + i.length - i.trimStart().length;
      e.push({
        start: o,
        end: o + r.length,
        name: s
      });
    }
    n += i.length + 1;
  }
  return e;
}
function FPk(t, e) {
  const n = [];
  let i = 0;
  for (const r of Bef(XTi(t, e))) r.start > i && n.push({
    start: i,
    end: r.start
  }), i = r.end;
  return i < t.length && n.push({
    start: i,
    end: t.length
  }), n;
}
function Bef(t) {
  const e = [...t].sort((r, s) => r.start !== s.start ? r.start - s.start : s.end - r.end),
    n = [];
  let i = -1;
  for (const r of e) r.start < i || (n.push(r), i = r.end);
  return n;
}