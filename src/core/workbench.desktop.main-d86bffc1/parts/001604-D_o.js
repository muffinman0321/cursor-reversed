function D_o(e) {
  const t = new Set();
  for (const n of e) {
    const i = n.delivery;
    i === void 0 || i.hostLock === !0 || i.messageId === void 0 || i.serverConfirmed === !0 || t.add(i.messageId);
  }
  return t;
}
function gah(e) {
  let t = e.headers.length;
  for (; t > 0;) {
    const n = e.headers[t - 1];
    if (n === void 0 || !n.isHuman || !e.unconfirmedSteerMessageIds.has(n.bubbleId)) break;
    t -= 1;
  }
  return t;
}
var Gt_ = W({
  "steer-outbox.ts"() {
    "use strict";

    I();
  }
});
function jt_(e) {
  switch (e.message.case) {
    case "assistantMessage":
      return {
        startedAtMs: e.message.value.startedAtMs,
        completedAtMs: e.message.value.completedAtMs
      };
    case "thinkingMessage":
      return {
        startedAtMs: e.message.value.startedAtMs,
        completedAtMs: e.message.value.completedAtMs
      };
    case "toolCall":
      return {
        startedAtMs: e.message.value.startedAtMs,
        completedAtMs: e.message.value.completedAtMs
      };
    case void 0:
      return fah;
    default:
      return e.message;
  }
}
var fah,
  Vt_ = W({
    "conversation-step-timing.ts"() {
      "use strict";

      I(), fah = {
        startedAtMs: void 0,
        completedAtMs: void 0
      };
    }
  });
function P_o(e) {
  const t = e.trim().toLowerCase();
  return t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t;
}
function qt_(e) {
  const t = e.trim();
  if (t.length === 0) return;
  const n = t.includes("://") ? t : `https://${t}`;
  try {
    return new URL(n);
  } catch {
    return;
  }
}
function vah(e) {
  const t = e.split(".");
  if (t.length !== 4) return;
  let n = gXi;
  for (const i of t) {
    if (!/^\d{1,3}$/.test(i)) return;
    const r = Number(i);
    if (!Number.isInteger(r) || r < 0 || r > 255) return;
    n = n << bah | BigInt(r);
  }
  return {
    version: 4,
    value: n
  };
}
function L_o(e) {
  if (e.length === 0) return [];
  const t = [],
    n = e.split(":");
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (r.length === 0) return;
    if (r.includes(".")) {
      if (i !== n.length - 1) return;
      const s = vah(r);
      if (!s) return;
      t.push(Number(s.value >> fXi & O_o)), t.push(Number(s.value & O_o));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(r)) return;
    t.push(Number.parseInt(r, 16));
  }
  return t;
}
function zt_(e) {
  const t = P_o(e);
  if (t.length === 0 || t.includes(":::")) return;
  const n = t.indexOf("::");
  if (n === -1) {
    const l = L_o(t);
    return !l || l.length !== 8 ? void 0 : {
      version: 6,
      value: l.reduce((u, h) => u << fXi | BigInt(h), gXi)
    };
  }
  if (t.indexOf("::", n + 1) !== -1) return;
  const i = t.slice(0, n),
    r = t.slice(n + 2),
    s = L_o(i),
    o = L_o(r);
  if (!s || !o) return;
  const a = s.length + o.length;
  return a > 7 ? void 0 : {
    version: 6,
    value: [...s, ...new Array(8 - a).fill(0), ...o].reduce((l, u) => l << fXi | BigInt(u), gXi)
  };
}
function _ah(e) {
  return vah(e) ?? zt_(e);
}
function Kt_(e, t) {
  const n = t.lastIndexOf("/");
  if (n <= 0 || n === t.length - 1) return !1;
  const i = _ah(t.slice(0, n)),
    r = _ah(e);
  if (!i || !r || i.version !== r.version) return !1;
  const s = Number(t.slice(n + 1)),
    o = i.version === 4 ? 32 : 128;
  if (!Number.isInteger(s) || s < 0 || s > o) return !1;
  const a = BigInt(o - s);
  return r.value >> a === i.value >> a;
}
function Yt_(e, t) {
  const n = P_o(e),
    i = P_o(t);
  if (i === "*") return !0;
  if (i.includes("/")) return Kt_(n, i);
  if (i.startsWith("*.")) {
    const r = i.slice(2);
    return n === r || n.endsWith(`.${r}`);
  }
  return n === i;
}
function Xt_(e, t) {
  return t.some(n => Yt_(e, n));
}
function N_o(e, t) {
  const n = qt_(e);
  return n ? Xt_(n.hostname, t) : !1;
}
var gXi,
  bah,
  fXi,
  O_o,
  Zt_ = W({
    "domain-utils.ts"() {
      "use strict";

      I(), gXi = BigInt(0), bah = BigInt(8), fXi = BigInt(16), O_o = BigInt(65535);
    }
  });
function yah(e) {
  return e?.status === U_o;
}
function Sah(e) {
  return e?.status === Cah;
}
function kah(e) {
  return Number(e?.activeDurationMs ?? BigInt(0));
}
function F_o(e, t, n) {
  return t === void 0 ? e : e + Math.max(0, n - t);
}
function Qt_(e, t) {
  const n = e?.lastAccruedAtMs;
  return F_o(kah(e), n === void 0 ? void 0 : Number(n), t);
}
function Jt_(e, t) {
  return {
    activeDurationMs: e?.activeDurationMs ?? BigInt(0),
    lastAccruedAtMs: BigInt(t)
  };
}
function en_(e, t) {
  return {
    activeDurationMs: BigInt(Qt_(e, t)),
    lastAccruedAtMs: void 0
  };
}
function B_o(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function tn_(e) {
  return B_o(e) ? e.role === "assistant" ? typeof e.content == "string" ? !0 : Array.isArray(e.content) && !e.content.some(t => B_o(t) && t.type === "tool-call") : e.role === "tool" && Array.isArray(e.content) && e.content.every(t => B_o(t) && t.type === "tool-result" && typeof t.toolCallId == "string" && typeof t.toolName == "string") : !1;
}
function nn_(e) {
  return e.some(t => {
    try {
      return !tn_(JSON.parse(t));
    } catch {
      return !0;
    }
  });
}
function in_(e, t) {
  return e !== void 0 && rn_(e, t) && e.status === U_o && Tah.test(e.goalId);
}
function rn_(e, t) {
  return e.agentSessionId === void 0 ? e.conversationId === t.conversationId : sn_(e, t.agentSessionId);
}
function sn_(e, t) {
  return e.agentSessionId === void 0 ? !0 : e.agentSessionId.length > 0 && t !== void 0 && t.length > 0 && e.agentSessionId === t;
}
function wah(e) {
  const t = e.goalState;
  if (!(!e.featureEnabled || !in_(t, {
    conversationId: e.conversationId,
    agentSessionId: e.agentSessionId
  }) || nn_(e.pendingToolCallMessages))) return {
    goalId: t.goalId
  };
}
var U_o,
  Cah,
  Tah,
  Eah,
  on_ = W({
    "goal-continuation.ts"() {
      "use strict";

      I(), U_o = 1, Cah = 2, Tah = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Eah = class {
        constructor(e) {
          this.host = e, this.inFlight = new Map(), this.requested = new Set();
        }
        async reconcile(e) {
          if (this.inFlight.has(e)) {
            this.requested.add(e);
            return;
          }
          do {
            this.requested.delete(e);
            const t = new AbortController();
            this.inFlight.set(e, t);
            try {
              const n = this.host.getSnapshot(e);
              if (n === void 0 || t.signal.aborted) break;
              const i = wah(n);
              if (i === void 0) break;
              await this.host.dispatchGoalContinuation({
                conversationId: e,
                candidate: i,
                abortController: t
              });
            } catch (n) {
              this.requested.delete(e), t.signal.aborted || this.host.onError(e, n);
            } finally {
              this.inFlight.get(e) === t && this.inFlight.delete(e);
            }
          } while (this.requested.delete(e));
        }
        cancel(e) {
          this.inFlight.get(e)?.abort(), this.requested.delete(e);
        }
        cancelAll() {
          for (const e of this.inFlight.values()) e.abort();
          this.requested.clear();
        }
        dispose() {
          this.cancelAll();
        }
      };
    }
  }),
  an_ = W({
    "goal-pursuit-guidelines.ts"() {
      "use strict";

      I();
    }
  }),
  Iah,
  $M,
  xah = W({
    "interaction-queries.ts"() {
      "use strict";

      I(), Md(), GNn(), Awt(), met(), wGt(), aJs(), NNn(), hGi(), RNn(), Iah = class extends Error {
        constructor(e) {
          super(`Deferred interaction response requested for query ${e.id} (${e.query.case ?? "unknown"})`), this.query = e, this.name = "DeferredInteractionResponseError", Object.setPrototypeOf(this, new.target.prototype);
        }
      }, $M = {
        webSearchApproved(e) {
          return new qD({
            id: e,
            result: {
              case: "webSearchRequestResponse",
              value: new Rwt({
                result: {
                  case: "approved",
                  value: new xNn()
                }
              })
            }
          });
        },
        webSearchRejected(e, t) {
          return new qD({
            id: e,
            result: {
              case: "webSearchRequestResponse",
              value: new Rwt({
                result: {
                  case: "rejected",
                  value: new ANn({
                    reason: t ?? ""
                  })
                }
              })
            }
          });
        },
        webFetchApproved(e) {
          return new qD({
            id: e,
            result: {
              case: "webFetchRequestResponse",
              value: new dtt({
                result: {
                  case: "approved",
                  value: new kGt()
                }
              })
            }
          });
        },
        webFetchRejected(e, t) {
          return new qD({
            id: e,
            result: {
              case: "webFetchRequestResponse",
              value: new dtt({
                result: {
                  case: "rejected",
                  value: new FNn({
                    reason: t ?? ""
                  })
                }
              })
            }
          });
        },
        askQuestion(e, t) {
          return new qD({
            id: e,
            result: {
              case: "askQuestionInteractionResponse",
              value: new D8e({
                result: t
              })
            }
          });
        },
        switchModeApproved(e) {
          return new qD({
            id: e,
            result: {
              case: "switchModeRequestResponse",
              value: new nTe({
                result: {
                  case: "approved",
                  value: new LNn()
                }
              })
            }
          });
        },
        switchModeRejected(e, t) {
          return new qD({
            id: e,
            result: {
              case: "switchModeRequestResponse",
              value: new nTe({
                result: {
                  case: "rejected",
                  value: new utt({
                    reason: t ?? ""
                  })
                }
              })
            }
          });
        },
        createPlan(e, t) {
          return new qD({
            id: e,
            result: {
              case: "createPlanRequestResponse",
              value: new aGi({
                result: t
              })
            }
          });
        },
        setupVmEnvironment(e, t) {
          return new qD({
            id: e,
            result: {
              case: "setupVmEnvironmentResult",
              value: t
            }
          });
        },
        replaceEnv(e, t) {
          return new qD({
            id: e,
            result: {
              case: "replaceEnvResult",
              value: t
            }
          });
        },
        prManagement(e, t) {
          return new qD({
            id: e,
            result: {
              case: "prManagementResult",
              value: t
            }
          });
        },
        mcpAuthApproved(e) {
          return new qD({
            id: e,
            result: {
              case: "mcpAuthRequestResponse",
              value: new Z$({
                result: {
                  case: "approved",
                  value: new Mwt()
                }
              })
            }
          });
        },
        mcpAuthRejected(e, t) {
          return new qD({
            id: e,
            result: {
              case: "mcpAuthRequestResponse",
              value: new Z$({
                result: {
                  case: "rejected",
                  value: new Toe({
                    reason: t ?? "Authentication was rejected"
                  })
                }
              })
            }
          });
        },
        connectScmApproved(e) {
          return new qD({
            id: e,
            result: {
              case: "connectScmRequestResponse",
              value: new SLe({
                result: {
                  case: "approved",
                  value: new HNn()
                }
              })
            }
          });
        },
        connectScmRejected(e, t) {
          return new qD({
            id: e,
            result: {
              case: "connectScmRequestResponse",
              value: new SLe({
                result: {
                  case: "rejected",
                  value: new WNn({
                    reason: t ?? "Connecting GitHub was skipped"
                  })
                }
              })
            }
          });
        },
        connectScmFailed(e, t) {
          return new qD({
            id: e,
            result: {
              case: "connectScmRequestResponse",
              value: new SLe({
                result: {
                  case: "failed",
                  value: new vGi({
                    error: t ?? "Failed to connect GitHub"
                  })
                }
              })
            }
          });
        },
        generateImageApproved(e, t) {
          return new qD({
            id: e,
            result: {
              case: "generateImageRequestResponse",
              value: new qUi({
                result: {
                  case: "approved",
                  value: new xHs({
                    description: t ?? ""
                  })
                }
              })
            }
          });
        },
        generateImageRejected(e, t) {
          return new qD({
            id: e,
            result: {
              case: "generateImageRequestResponse",
              value: new qUi({
                result: {
                  case: "rejected",
                  value: new AHs({
                    reason: t ?? ""
                  })
                }
              })
            }
          });
        }
      };
    }
  });
function cn_() {
  return new BNn({
    result: {
      case: "error",
      value: new pGi({
        error: "PR management is only available in cloud agents"
      })
    }
  });
}
function Aah(e, t) {
  switch (e.query.case) {
    case "webSearchRequestQuery":
      return $M.webSearchRejected(e.id, t);
    case "webFetchRequestQuery":
      return $M.webFetchRejected(e.id, t);
    case "askQuestionInteractionQuery":
      return $M.askQuestion(e.id, new Coe({
        result: {
          case: "rejected",
          value: new DNn({
            reason: t
          })
        }
      }));
    case "switchModeRequestQuery":
      return $M.switchModeRejected(e.id, t);
    case "createPlanRequestQuery":
      return $M.createPlan(e.id, new ltt({
        result: {
          case: "error",
          value: new $Qs({
            error: t
          })
        }
      }));
    case "setupVmEnvironmentArgs":
      return $M.setupVmEnvironment(e.id, new ONn({
        result: {
          case: "success",
          value: new uGi({})
        }
      }));
    case "replaceEnvArgs":
      return $M.replaceEnv(e.id, new UNn({
        result: {
          case: "failure",
          value: new gGi({
            errorMessage: t,
            setupLogs: ""
          })
        }
      }));
    case "prManagementRequestQuery":
      return $M.prManagement(e.id, new BNn({
        result: {
          case: "error",
          value: new pGi({
            error: t
          })
        }
      }));
    case "mcpAuthRequestQuery":
      return $M.mcpAuthRejected(e.id, t);
    case "connectScmRequestQuery":
      return $M.connectScmRejected(e.id, t);
    case "generateImageRequestQuery":
      return $M.generateImageRejected(e.id, t);
    case void 0:
      return;
    default:
      return e.query;
  }
}
var ln_,
  un_ = W({
    "interaction-listener.ts"() {
      "use strict";

      I(), SGt(), Awt(), aJs(), fGi(), iJs(), xah(), ln_ = class extends Error {
        static {
          this.telemetryName = "InteractionListenerStreamClosedError";
        }
        constructor(e, t = {}) {
          super(e), this.name = "InteractionListenerStreamClosedError", this.cause = t.cause, Object.setPrototypeOf(this, new.target.prototype);
        }
      };
    }
  });
function dn_(e, t) {
  return hn_(e, n => {
    t.observe(n.id);
  });
}
function hn_(e, t) {
  const {
    enqueuePostTurnEndedWork: n,
    flushPostTurnEndedWork: i
  } = e;
  return {
    sendUpdate: (r, s) => e.sendUpdate(r, s),
    query: (r, s) => (t(s), e.query(r, s)),
    enqueuePostTurnEndedWork: n === void 0 ? void 0 : r => n.call(e, r),
    flushPostTurnEndedWork: i === void 0 ? void 0 : r => i.call(e, r)
  };
}
var Rah,
  pn_ = W({
    "interaction-query-ids.ts"() {
      "use strict";

      I(), Rah = class {
        constructor(e = 0) {
          this.nextId = e;
        }
        next() {
          return this.nextId++;
        }
        peekNext() {
          return this.nextId;
        }
        observe(e) {
          Number.isSafeInteger(e) && e >= this.nextId && (this.nextId = e + 1);
        }
      };
    }
  }),
  vXi,
  mn_ = W({
    "interaction-updates.ts"() {
      "use strict";

      I(), Md(), vXi = {
        textDelta(e, t) {
          return new dy({
            messageStartedAtMs: t,
            message: {
              case: "textDelta",
              value: new Uwt({
                text: e
              })
            }
          });
        },
        toolCallStarted(e, t, n) {
          return new dy({
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "toolCallStarted",
              value: new $wt({
                callId: e,
                toolCall: t,
                modelCallId: n
              })
            }
          });
        },
        toolCallCompleted(e, t, n) {
          return new dy({
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "toolCallCompleted",
              value: new gtt({
                callId: e,
                toolCall: t,
                modelCallId: n
              })
            }
          });
        },
        toolCallDelta(e, t, n, i) {
          return new dy({
            messageStartedAtMs: i,
            message: {
              case: "toolCallDelta",
              value: new WGi({
                callId: e,
                toolCallDelta: t,
                modelCallId: n
              })
            }
          });
        },
        thinkingDelta(e, t, n) {
          return new dy({
            messageStartedAtMs: n,
            message: {
              case: "thinkingDelta",
              value: new c2n({
                text: e,
                thinkingStyle: t
              })
            }
          });
        },
        thinkingCompleted(e, t) {
          return new dy({
            messageStartedAtMs: t,
            message: {
              case: "thinkingCompleted",
              value: new l2n({
                thinkingDurationMs: e
              })
            }
          });
        },
        userMessageAppended(e) {
          return new dy({
            messageStartedAtMs: e.startedAtMs,
            message: {
              case: "userMessageAppended",
              value: new VGi({
                userMessage: e
              })
            }
          });
        },
        partialToolCall(e, t, n) {
          return new dy({
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "partialToolCall",
              value: new GGi({
                callId: e,
                toolCall: t,
                modelCallId: n
              })
            }
          });
        },
        tokenDelta(e) {
          return new dy({
            message: {
              case: "tokenDelta",
              value: new Neo({
                tokens: e
              })
            }
          });
        },
        summary(e) {
          return new dy({
            message: {
              case: "summary",
              value: new Oeo({
                summary: e
              })
            }
          });
        },
        summaryStarted() {
          return new dy({
            message: {
              case: "summaryStarted",
              value: new Feo()
            }
          });
        },
        heartbeat() {
          return new dy({
            message: {
              case: "heartbeat",
              value: new jGi()
            }
          });
        },
        summaryCompleted(e, t) {
          return new dy({
            message: {
              case: "summaryCompleted",
              value: new Beo({
                hookMessage: e,
                failed: t
              })
            }
          });
        },
        shellOutputDelta(e) {
          return new dy({
            message: {
              case: "shellOutputDelta",
              value: new Ueo({
                event: e
              })
            }
          });
        },
        turnEnded(e, t) {
          return new dy({
            message: {
              case: "turnEnded",
              value: new u2n({
                ...(e ? {
                  inputTokens: BigInt(e.inputTokens),
                  outputTokens: BigInt(e.outputTokens),
                  cacheReadTokens: BigInt(e.cacheReadTokens),
                  cacheWriteTokens: BigInt(e.cacheWriteTokens),
                  reasoningTokens: BigInt(e.reasoningTokens ?? 0)
                } : {}),
                ...(t !== void 0 ? {
                  endedAtMs: t
                } : {})
              })
            }
          });
        },
        stepStarted(e) {
          return new dy({
            message: {
              case: "stepStarted",
              value: new $eo({
                stepId: BigInt(e)
              })
            }
          });
        },
        toolRequestsListed(e) {
          return new dy({
            message: {
              case: "toolRequestsListed",
              value: new Heo({
                callCount: Math.max(0, e)
              })
            }
          });
        },
        stepCompleted(e, t) {
          return new dy({
            message: {
              case: "stepCompleted",
              value: new Weo({
                stepId: BigInt(e),
                stepDurationMs: BigInt(t)
              })
            }
          });
        },
        activeBranchChange(e, t) {
          return new dy({
            message: {
              case: "activeBranchChange",
              value: new Geo({
                path: e,
                branchName: t
              })
            }
          });
        },
        feedbackRequest(e, t, n, i = [], r = {}) {
          return new dy({
            message: {
              case: "feedbackRequest",
              value: new Veo({
                requestId: e,
                canonicalModelName: t,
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
  gn_ = W({
    "mcp-auth-flow.ts"() {
      "use strict";

      I(), wGt();
    }
  }),
  fn_ = W({
    "categories.ts"() {
      "use strict";

      I();
    }
  });
function vn_(e, t) {
  const n = s => e.reduce((o, a) => o + Math.min(a, s), 0);
  let i = 0,
    r = bXi;
  for (; i < r;) {
    const s = Math.ceil((i + r) / 2);
    n(s) <= t ? i = s : r = s - 1;
  }
  return i;
}
function f7e(e) {
  return `category:${e}`;
}
function Mah(e) {
  return e?.schemaVersion === $_o ? e.nodes : void 0;
}
function _n_(e) {
  const t = Mah(e.tree);
  return {
    nodes: t ?? [],
    incomplete: t === void 0 || e.unavailableBlobCount > 0
  };
}
var $_o,
  _Xi,
  bXi,
  yXi,
  x3n = W({
    "prompt-context-usage-contract.ts"() {
      "use strict";

      I(), $_o = 2, _Xi = "earlier_conversation", bXi = 4e3, yXi = "User Message";
    }
  });
function bn_(e) {
  return e.split(/\r?\n/).filter(t => t.trim() !== Dah).join(`
`);
}
function v7e(e, t = !0) {
  if (e >= 1e6) {
    const n = e / 1e6;
    return `${t ? n.toFixed(1) : n}M`;
  }
  if (e >= 1e3) {
    const n = e / 1e3;
    return `${t ? n.toFixed(1) : n}K`;
  }
  return e.toString();
}
function yn_(e) {
  const t = e.trim();
  return t.length === 0 || /^[a-z][a-z0-9+.-]*:/i.test(t) && !/^[a-z]:[\\/]/i.test(t) ? !1 : t.includes("/") || t.includes("\\");
}
function Sn_(e) {
  return e.split(/[\\/]+/).filter(t => t.length > 0);
}
function kn_(e) {
  const t = Sn_(e),
    n = t[t.length - 1] ?? e;
  if (n === "SKILL.md" && t.length >= 2) return t[t.length - 2] ?? n;
  for (const i of [".mdc", ".md"]) if (n.endsWith(i)) return n.slice(0, -i.length);
  return n;
}
function wn_(e) {
  const {
    categoryId: t,
    nodeLabel: n
  } = e;
  if (t !== "rules" && t !== "skills") return;
  const i = n.trim();
  if (yn_(i)) return {
    kind: "file",
    path: i,
    label: kn_(i)
  };
}
function Cn_(e, t, n) {
  if (t <= 0 || e.length === 0) return e.map(() => 0);
  const i = e.map(l => l.characterCount ?? l.text.length),
    r = i.reduce((l, u) => l + u, 0),
    s = Math.max(r, n);
  if (s <= 0) return e.map(() => 0);
  const o = i.map((l, u) => {
      const h = t * l / s;
      return {
        index: u,
        floor: Math.floor(h),
        remainder: h - Math.floor(h)
      };
    }),
    a = o.map(l => l.floor);
  let c = Math.round(t * r / s) - a.reduce((l, u) => l + u, 0);
  for (const l of [...o].sort((u, h) => h.remainder - u.remainder)) {
    if (c <= 0) break;
    a[l.index] = (a[l.index] ?? 0) + 1, c--;
  }
  return a;
}
function Tn_(e, t) {
  const n = bn_(t);
  if (n.length === 0) return;
  const i = t.length < e.characterCount,
    r = n.length / t.length,
    s = Math.round(e.estimatedTokens * r);
  return {
    id: e.id,
    ...(e.parentId !== void 0 ? {
      parentId: e.parentId
    } : {}),
    categoryId: e.categoryId,
    label: e.label,
    text: i ? `${n}${H_o}` : n,
    ...(s > 0 ? {
      estimatedTokens: s
    } : {}),
    characterCount: i ? Math.round(e.characterCount * r) : n.length,
    ...En_(wn_({
      categoryId: e.categoryId,
      nodeLabel: e.label
    })),
    ...(e.source !== void 0 ? {
      messageIndex: e.source.messageIndex
    } : {})
  };
}
function En_(e) {
  return e === void 0 ? {} : {
    source: e
  };
}
function In_(e) {
  const t = [];
  e.estimatedTokens > 0 && t.push(`~${v7e(e.estimatedTokens)} tokens`), e.characterCount > 0 && t.push(`${e.characterCount.toLocaleString()} chars`);
  const n = t.length > 0 ? t.join(" \xB7 ") : "metadata only";
  return {
    id: e.id,
    ...(e.parentId !== void 0 ? {
      parentId: e.parentId
    } : {}),
    categoryId: e.categoryId,
    label: e.label,
    text: `${n}. The full schema is sent to the model but not shown here.`,
    estimatedTokens: e.estimatedTokens,
    characterCount: e.characterCount
  };
}
function xn_(e, t) {
  return {
    id: e.id,
    ...(e.parentId !== void 0 ? {
      parentId: e.parentId
    } : {}),
    categoryId: e.categoryId,
    label: e.label,
    text: "The oldest messages and tool calls, past the report's row limit. Their text is not listed here.",
    bodyKind: "note",
    ...(e.estimatedTokens > 0 ? {
      estimatedTokens: e.estimatedTokens
    } : {}),
    characterCount: e.characterCount + t
  };
}
function An_(e) {
  return e.text.length <= bXi ? e : {
    ...e,
    text: `${e.text.slice(0, bXi)}${H_o}`,
    characterCount: e.characterCount ?? e.text.length
  };
}
function Rn_(e) {
  const t = [],
    n = [];
  let i = 0,
    r = !1;
  for (const a of e.nodes) a.categoryId === "conversation" && (i += a.characterCount, r ||= a.kind === _Xi);
  const s = r ? Math.max(i, e.conversationCharacterTotal ?? 0) : i;
  for (const a of e.nodes) {
    const c = a.categoryId === "conversation";
    if (c && a.kind === _Xi) {
      n.push(xn_(a, s - i));
      continue;
    }
    if (!a.contentAvailable || a.inlineContent === void 0) continue;
    const l = Tn_(a, a.inlineContent);
    l !== void 0 && (c ? n.push(An_(l)) : t.push(l));
  }
  const o = Cn_(n, e.conversationTokenTotal, s);
  n.forEach((a, c) => {
    const l = o[c] ?? 0,
      {
        estimatedTokens: u,
        ...h
      } = a;
    t.push(l > 0 ? {
      ...h,
      estimatedTokens: l
    } : h);
  });
  for (const a of e.nodes) a.kind === "tool_definition" && !a.contentAvailable && t.push(In_(a));
  return t;
}
var Dah,
  H_o,
  Mn_ = W({
    "context-usage-report.ts"() {
      "use strict";

      I(), x3n(), Dah = "[REDACTED]", H_o = `
\u2026`;
    }
  });
function Dn_(e) {
  return e.estimatedTokens !== void 0 && e.estimatedTokens > 0 ? e.estimatedTokens : Math.max(0, Math.round((e.characterCount ?? e.text.length) / 4));
}
function W_o(e) {
  return e.categoryId === "rules" && /^Rule \d+$/i.test(e.label.trim());
}
function Pn_(e) {
  const t = e.filter(W_o);
  let n = e;
  if (t.length > 0) {
    const i = e.findIndex(W_o);
    n = [...e.slice(0, i), {
      id: G_o,
      parentId: f7e("rules"),
      categoryId: "rules",
      label: "Cursor & User Rules",
      text: "Rules that Cursor and the user add to guide agent behavior. The full contents are omitted here.",
      bodyKind: "note",
      estimatedTokens: t.reduce((r, s) => r + Dn_(s), 0),
      characterCount: t.reduce((r, s) => r + (s.characterCount ?? s.text.length), 0)
    }, ...e.slice(i).filter(r => !W_o(r))];
  }
  return n.map(i => i.categoryId !== "rules" || i.id === G_o ? i : {
    ...i,
    parentId: i.source?.kind === "file" ? j_o : V_o
  });
}
function Pah(e) {
  return e.replace(/\\/g, "/").replace(/\/+$/, "");
}
function Ln_(e, t) {
  const n = Pah(t);
  return e === n || e.startsWith(`${n}/`);
}
function Nn_(e) {
  return e.includes("/.cursor/skills/") || e.includes("/.agents/skills/");
}
function On_(e, t) {
  if (e.source?.kind !== "file") return SXi;
  const n = Pah(e.source.path);
  return n.includes("/.cursor/skills-cursor/") ? q_o : n.includes("/.cursor/plugins/") ? Y_o : Nn_(n) ? (t.kind === "local" ? t.workspaceRoots.some(r => Ln_(n, r.path)) : !Nah.test(n)) ? K_o : z_o : SXi;
}
function Fn_(e) {
  for (const [n, i] of [["cursor-", X_o], ["user-", Z_o], ["plugin-", J_o]]) if (e.startsWith(n)) return {
    groupId: i,
    label: e.slice(n.length)
  };
  const t = /^dashboard-team-\d+-(.+)$/.exec(e)?.[1];
  return t !== void 0 ? {
    groupId: Q_o,
    label: t
  } : {
    groupId: ebo,
    label: e
  };
}
function Bn_(e) {
  const t = /\bserverUseInstructions="([^"]*)"/.exec(e)?.[1];
  if (t === void 0) return kXi;
  const n = t.replaceAll("&quot;", '"').replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").trim();
  return n.length > 0 ? n : kXi;
}
function Un_(e, t) {
  if (e.categoryId === "skills") return {
    ...e,
    parentId: On_(e, t)
  };
  if (e.categoryId === "mcp") {
    const n = Fn_(e.label),
      i = Bn_(e.text);
    return {
      ...e,
      parentId: n.groupId,
      label: n.label,
      text: i,
      bodyKind: i === kXi ? "note" : "context"
    };
  }
  return e;
}
function $n_(e, t) {
  const {
    files: n
  } = t;
  return Pn_(e).map(i => {
    const r = Un_(i, n);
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
function Hn_(e) {
  const t = e.filter(s => s.categoryId === "conversation"),
    n = new Set();
  for (const s of t) s.label === yXi && s.messageIndex !== void 0 && n.add(s.messageIndex);
  const i = [];
  let r = 0;
  for (const s of t) {
    let o = i[i.length - 1];
    (s.messageIndex === void 0 ? s.label === yXi : n.has(s.messageIndex) && s.messageIndex !== o?.messageIndex) ? (r++, o = {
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
var G_o,
  j_o,
  V_o,
  q_o,
  z_o,
  K_o,
  Y_o,
  SXi,
  X_o,
  Z_o,
  Q_o,
  J_o,
  ebo,
  kXi,
  Lah,
  Nah,
  Wn_ = W({
    "context-usage-report-groups.ts"() {
      "use strict";

      I(), x3n(), G_o = "rules:cursor-and-user-rules", j_o = "rules:project-rules", V_o = "rules:team-rules", q_o = "skills:cursor-skills", z_o = "skills:user-skills", K_o = "skills:workspace-skills", Y_o = "skills:plugin-skills", SXi = "skills:other-skills", X_o = "mcp:cursor", Z_o = "mcp:user", Q_o = "mcp:team", J_o = "mcp:plugin", ebo = "mcp:other", kXi = "No server-level description was provided for this MCP server.", Lah = {
        [j_o]: "Project Rules",
        [V_o]: "Team Rules",
        [q_o]: "Cursor Skills",
        [z_o]: "User Skills",
        [K_o]: "Workspace Skills",
        [Y_o]: "Plugin Skills",
        [SXi]: "Other",
        [X_o]: "Cursor MCPs",
        [Z_o]: "User MCPs",
        [Q_o]: "Team MCPs",
        [J_o]: "Plugin MCPs",
        [ebo]: "Other MCPs"
      }, Nah = /^(?:~|\/root|\/home\/[^/]+|\/Users\/[^/]+|[A-Za-z]:\/Users\/[^/]+)\/\.(?:cursor|agents)\/skills\//;
    }
  });
function Oah(e, t) {
  let n = !1;
  for (let i = t; i < e.length; i++) {
    const r = e[i];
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
function A3n(e, t) {
  const n = [],
    i = /<([a-zA-Z_][a-zA-Z0-9_]*)(?=[\s/>])/g;
  let r = 0;
  for (; r < e.length;) {
    i.lastIndex = r;
    const s = i.exec(e);
    if (s === null) break;
    const o = s.index,
      a = s[1];
    if (!t(a)) {
      r = o + 1;
      continue;
    }
    const c = Oah(e, o + 1 + a.length);
    if (c === -1) break;
    const l = `</${a}>`,
      u = e.indexOf(l, c + 1);
    if (u === -1) {
      r = o + 1;
      continue;
    }
    const h = u + l.length;
    n.push({
      start: o,
      end: h,
      tagName: a
    }), r = h;
  }
  return n;
}
function Gn_(e, t) {
  const n = [],
    i = /<([a-zA-Z_][a-zA-Z0-9_]*)(?=[\s/>])/g;
  let r = 0;
  for (; r < e.length;) {
    i.lastIndex = r;
    const s = i.exec(e);
    if (s === null) break;
    const o = s.index,
      a = s[1];
    if (!t(a)) {
      r = o + 1;
      continue;
    }
    const c = Oah(e, o + 1 + a.length);
    if (c === -1) break;
    let l = c - 1;
    for (; l > o && /\s/.test(e[l]);) l--;
    if (e[l] !== "/") {
      r = o + 1;
      continue;
    }
    const u = c + 1;
    n.push({
      start: o,
      end: u,
      tagName: a
    }), r = u;
  }
  return n;
}
function Fah(e) {
  return Bah.has(e);
}
function jn_(e) {
  const t = new Set(),
    n = [],
    i = r => {
      t.has(r.start) || (t.add(r.start), n.push(r));
    };
  for (const r of Gn_(e, Fah)) i(r);
  for (const r of A3n(e, Fah)) i(r);
  return n;
}
function tbo(e, t) {
  return A3n(e, n => n === t);
}
var Bah,
  wXi = W({
    "prompt-tag-parsing.ts"() {
      "use strict";

      I(), Bah = new Set(["mcp_file_system_server", "mcp_meta_tool_server", "namespace", "dynamic_tool_namespace"]);
    }
  });
function Vn_(e) {
  return e.startsWith("mcp_");
}
function qn_(e) {
  return e.startsWith("dynamic_tool");
}
function nbo(e) {
  return Vn_(e) || qn_(e);
}
function zn_(e) {
  return $ah.some(t => t === e) || nbo(e);
}
function Kn_(e) {
  const t = [];
  let n = 0;
  for (const i of e.split(`
`)) {
    const r = i.trim(),
      s = Hah.exec(r)?.[1];
    if (s !== void 0) {
      const o = n + i.length - i.trimStart().length;
      t.push({
        start: o,
        end: o + r.length,
        name: s
      });
    }
    n += i.length + 1;
  }
  return t;
}
function Yn_(e, t) {
  const n = [];
  let i = 0;
  for (const r of Uah(A3n(e, t))) r.start > i && n.push({
    start: i,
    end: r.start
  }), i = r.end;
  return i < e.length && n.push({
    start: i,
    end: e.length
  }), n;
}
function Uah(e) {
  const t = [...e].sort((r, s) => r.start !== s.start ? r.start - s.start : s.end - r.end),
    n = [];
  let i = -1;
  for (const r of t) r.start < i || (n.push(r), i = r.end);
  return n;
}