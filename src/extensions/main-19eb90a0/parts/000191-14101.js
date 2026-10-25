14101(e, t, r) {
      "use strict";

      r.d(t, {
        XI: () => o,
        wH: () => s,
        xc: () => n
      });
      class n {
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
      }
      function s(e, t = new n()) {
        return i(e, e => {
          e.id = t.next();
        });
      }
      function o(e, t) {
        return i(e, e => {
          t.observe(e.id);
        });
      }
      function i(e, t) {
        const {
          enqueuePostTurnEndedWork: r,
          flushPostTurnEndedWork: n
        } = e;
        return {
          sendUpdate: (t, r) => e.sendUpdate(t, r),
          query: (r, n) => (t(n), e.query(r, n)),
          enqueuePostTurnEndedWork: void 0 === r ? void 0 : t => r.call(e, t),
          flushPostTurnEndedWork: void 0 === n ? void 0 : t => n.call(e, t)
        };
      }
    },
    57124(e, t, r) {
      "use strict";

      var n = r(69584);
      const s = {
        textDelta: (e, t) => new n.Uq({
          messageStartedAtMs: t,
          message: {
            case: "textDelta",
            value: new n.PtE({
              text: e
            })
          }
        }),
        toolCallStarted: (e, t, r) => new n.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "toolCallStarted",
            value: new n.xuG({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        toolCallCompleted: (e, t, r) => new n.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "toolCallCompleted",
            value: new n.LLS({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        toolCallDelta: (e, t, r, s) => new n.Uq({
          messageStartedAtMs: s,
          message: {
            case: "toolCallDelta",
            value: new n.I0n({
              callId: e,
              toolCallDelta: t,
              modelCallId: r
            })
          }
        }),
        thinkingDelta: (e, t, r) => new n.Uq({
          messageStartedAtMs: r,
          message: {
            case: "thinkingDelta",
            value: new n.cHB({
              text: e,
              thinkingStyle: t
            })
          }
        }),
        thinkingCompleted: (e, t) => new n.Uq({
          messageStartedAtMs: t,
          message: {
            case: "thinkingCompleted",
            value: new n.tr3({
              thinkingDurationMs: e
            })
          }
        }),
        userMessageAppended: e => new n.Uq({
          messageStartedAtMs: e.startedAtMs,
          message: {
            case: "userMessageAppended",
            value: new n.v$T({
              userMessage: e
            })
          }
        }),
        partialToolCall: (e, t, r) => new n.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "partialToolCall",
            value: new n.fxF({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        tokenDelta: e => new n.Uq({
          message: {
            case: "tokenDelta",
            value: new n.Fyz({
              tokens: e
            })
          }
        }),
        summary: e => new n.Uq({
          message: {
            case: "summary",
            value: new n.ECk({
              summary: e
            })
          }
        }),
        summaryStarted: () => new n.Uq({
          message: {
            case: "summaryStarted",
            value: new n.lWT()
          }
        }),
        heartbeat: () => new n.Uq({
          message: {
            case: "heartbeat",
            value: new n.ih1()
          }
        }),
        summaryCompleted: (e, t) => new n.Uq({
          message: {
            case: "summaryCompleted",
            value: new n.ZM9({
              hookMessage: e,
              failed: t
            })
          }
        }),
        shellOutputDelta: e => new n.Uq({
          message: {
            case: "shellOutputDelta",
            value: new n.Nn_({
              event: e
            })
          }
        }),
        turnEnded: (e, t) => new n.Uq({
          message: {
            case: "turnEnded",
            value: new n.lJj({
              ...(e ? {
                inputTokens: BigInt(e.inputTokens),
                outputTokens: BigInt(e.outputTokens),
                cacheReadTokens: BigInt(e.cacheReadTokens),
                cacheWriteTokens: BigInt(e.cacheWriteTokens),
                reasoningTokens: BigInt(e.reasoningTokens ?? 0)
              } : {}),
              ...(void 0 !== t ? {
                endedAtMs: t
              } : {})
            })
          }
        }),
        stepStarted: e => new n.Uq({
          message: {
            case: "stepStarted",
            value: new n.dwJ({
              stepId: BigInt(e)
            })
          }
        }),
        toolRequestsListed: e => new n.Uq({
          message: {
            case: "toolRequestsListed",
            value: new n.BU$({
              callCount: Math.max(0, e)
            })
          }
        }),
        stepCompleted: (e, t) => new n.Uq({
          message: {
            case: "stepCompleted",
            value: new n.Lrv({
              stepId: BigInt(e),
              stepDurationMs: BigInt(t)
            })
          }
        }),
        activeBranchChange: (e, t) => new n.Uq({
          message: {
            case: "activeBranchChange",
            value: new n.PSN({
              path: e,
              branchName: t
            })
          }
        }),
        feedbackRequest: (e, t, r, s = [], o = {}) => new n.Uq({
          message: {
            case: "feedbackRequest",
            value: new n.apn({
              requestId: e,
              canonicalModelName: t,
              categories: [...r],
              categoryGroups: [...s],
              title: o.title,
              negativeTitle: o.negativeTitle,
              commentPlaceholder: o.commentPlaceholder
            })
          }
        })
      };
      r.d(t, ["L", 0, s]);
    },
    3355(e, t, r) {
      "use strict";

      r.d(t, {
        F: () => o,
        u: () => i
      });
      var n = r(90991),
        s = r(24725);
      function o(e, t) {
        return {
          async sendUpdate(r, s) {
            await e.sendUpdate(r, (0, n.btc)(s, t));
          },
          async query(r, o) {
            const i = await e.query(r, (0, n.uS3)(o, t));
            return (0, n.ig9)(i, s.P$.UNSAFE_ALWAYS_ALLOWED);
          },
          enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? t => e.enqueuePostTurnEndedWork(t) : void 0,
          flushPostTurnEndedWork: e.flushPostTurnEndedWork ? t => e.flushPostTurnEndedWork(t) : void 0
        };
      }
      function i(e, t) {
        return {
          async sendUpdate(t, r) {
            await e.sendUpdate(t, (0, n.Au)(r, s.P$.UNSAFE_ALWAYS_ALLOWED));
          },
          async query(r, o) {
            const i = await e.query(r, (0, n.RA0)(o, s.P$.UNSAFE_ALWAYS_ALLOWED));
            return (0, n.jE$)(i, t);
          },
          enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? t => e.enqueuePostTurnEndedWork(t) : void 0,
          flushPostTurnEndedWork: e.flushPostTurnEndedWork ? t => e.flushPostTurnEndedWork(t) : void 0
        };
      }
    },
    73877(e, t, r) {
      "use strict";

      function n(e, t) {
        const r = e;
        switch (t.kind) {
          case "queued":
            return {
              _privacyMode: r,
              state: {
                case: "queued",
                value: {
                  _privacyMode: r
                }
              }
            };
          case "delivered":
            return {
              _privacyMode: r,
              state: {
                case: "delivered",
                value: {
                  _privacyMode: r,
                  step: t.step,
                  deliveryBatchId: t.deliveryBatchId,
                  deliveredAtMs: BigInt(t.deliveredAtMs)
                }
              }
            };
          case "queued_for_next_turn":
            return {
              _privacyMode: r,
              state: {
                case: "queuedForNextTurn",
                value: {
                  _privacyMode: r
                }
              }
            };
          case "cancelled":
            return {
              _privacyMode: r,
              state: {
                case: "cancelled",
                value: {
                  _privacyMode: r
                }
              }
            };
          case "rejected":
            return {
              _privacyMode: r,
              state: {
                case: "rejected",
                value: {
                  _privacyMode: r,
                  reason: t.reason
                }
              }
            };
        }
      }
      const s = {
        textDelta(e, t) {
          const r = e.__privacyMode;
          return {
            _privacyMode: r,
            messageStartedAtMs: t,
            message: {
              case: "textDelta",
              value: {
                _privacyMode: r,
                text: e,
                isServerNotice: !1
              }
            }
          };
        },
        toolCallStarted(e, t, r) {
          const n = t._privacyMode;
          return {
            _privacyMode: n,
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "toolCallStarted",
              value: {
                _privacyMode: n,
                callId: e,
                toolCall: t,
                modelCallId: r
              }
            }
          };
        },
        toolCallCompleted(e, t, r) {
          const n = t._privacyMode;
          return {
            _privacyMode: n,
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "toolCallCompleted",
              value: {
                _privacyMode: n,
                callId: e,
                toolCall: t,
                modelCallId: r
              }
            }
          };
        },
        toolCallDelta(e, t, r, n) {
          const s = t._privacyMode;
          return {
            _privacyMode: s,
            messageStartedAtMs: n,
            message: {
              case: "toolCallDelta",
              value: {
                _privacyMode: s,
                callId: e,
                toolCallDelta: t,
                modelCallId: r
              }
            }
          };
        },
        thinkingDelta(e, t, r) {
          const n = e.__privacyMode;
          return {
            _privacyMode: n,
            messageStartedAtMs: r,
            message: {
              case: "thinkingDelta",
              value: {
                _privacyMode: n,
                text: e,
                thinkingStyle: t
              }
            }
          };
        },
        thinkingCompleted: (e, t, r) => ({
          _privacyMode: e,
          messageStartedAtMs: r,
          message: {
            case: "thinkingCompleted",
            value: {
              _privacyMode: e,
              thinkingDurationMs: t
            }
          }
        }),
        userMessageAppended(e) {
          const t = e._privacyMode;
          return {
            _privacyMode: t,
            messageStartedAtMs: e.startedAtMs,
            message: {
              case: "userMessageAppended",
              value: {
                _privacyMode: t,
                userMessage: e
              }
            }
          };
        },
        partialToolCall(e, t, r, n) {
          const s = t._privacyMode;
          return {
            _privacyMode: s,
            messageStartedAtMs: t.startedAtMs,
            message: {
              case: "partialToolCall",
              value: {
                _privacyMode: s,
                callId: e,
                toolCall: t,
                modelCallId: r,
                argsTextDelta: n
              }
            }
          };
        },
        tokenDelta: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "tokenDelta",
            value: {
              _privacyMode: e,
              tokens: t
            }
          }
        }),
        summary(e) {
          const t = e.__privacyMode;
          return {
            _privacyMode: t,
            message: {
              case: "summary",
              value: {
                _privacyMode: t,
                summary: e
              }
            }
          };
        },
        summaryStarted: e => ({
          _privacyMode: e,
          message: {
            case: "summaryStarted",
            value: {
              _privacyMode: e
            }
          }
        }),
        heartbeat: e => ({
          _privacyMode: e,
          message: {
            case: "heartbeat",
            value: {
              _privacyMode: e
            }
          }
        }),
        contextInjectionState: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "contextInjectionState",
            value: {
              _privacyMode: e,
              injectionId: t,
              state: n(e, r)
            }
          }
        }),
        summaryCompleted: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "summaryCompleted",
            value: {
              _privacyMode: e,
              hookMessage: t,
              failed: r
            }
          }
        }),
        shellOutputDelta: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "shellOutputDelta",
            value: {
              _privacyMode: e,
              event: t
            }
          }
        }),
        turnEnded: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "turnEnded",
            value: {
              _privacyMode: e,
              ...(t && {
                inputTokens: BigInt(t.inputTokens),
                outputTokens: BigInt(t.outputTokens),
                cacheReadTokens: BigInt(t.cacheReadTokens),
                cacheWriteTokens: BigInt(t.cacheWriteTokens),
                reasoningTokens: BigInt(t.reasoningTokens ?? 0)
              }),
              ...(void 0 !== r ? {
                endedAtMs: r
              } : {})
            }
          }
        }),
        stepStarted: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "stepStarted",
            value: {
              _privacyMode: e,
              stepId: BigInt(t)
            }
          }
        }),
        toolRequestsListed: (e, t) => ({
          _privacyMode: e,
          message: {
            case: "toolRequestsListed",
            value: {
              _privacyMode: e,
              callCount: Math.max(0, t)
            }
          }
        }),
        stepCompleted: (e, t, r) => ({
          _privacyMode: e,
          message: {
            case: "stepCompleted",
            value: {
              _privacyMode: e,
              stepId: BigInt(t),
              stepDurationMs: BigInt(r)
            }
          }
        }),
        activeBranchChange(e, t) {
          const r = e.__privacyMode;
          return {
            _privacyMode: r,
            message: {
              case: "activeBranchChange",
              value: {
                _privacyMode: r,
                path: e,
                branchName: t
              }
            }
          };
        },
        feedbackRequest(e, t, r, n, s = [], o = {}) {
          const i = e => ({
            _privacyMode: r,
            id: e.id,
            label: e.label
          });
          return {
            _privacyMode: r,
            message: {
              case: "feedbackRequest",
              value: {
                _privacyMode: r,
                requestId: e,
                canonicalModelName: t,
                categories: n.map(i),
                categoryGroups: s.map(e => ({
                  _privacyMode: r,
                  id: e.id,
                  prompt: e.prompt,
                  categories: e.categories.map(i)
                })),
                showFormImmediately: !1,
                title: o.title,
                negativeTitle: o.negativeTitle,
                commentPlaceholder: o.commentPlaceholder
              }
            }
          };
        }
      };
      r.d(t, ["P", 0, s]);
    }