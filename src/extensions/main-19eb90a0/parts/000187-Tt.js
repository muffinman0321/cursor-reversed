async function Tt(e) {
        const {
            ctx: t,
            checkpointHandler: r,
            runOptions: n,
            requestId: s,
            hooks: o,
            cancellation: i
          } = e,
          a = e.originalRequestId ?? s;
        let c = bt;
        const l = async (r, s, o, i) => {
          if (o || (c = bt), void 0 !== e.backoff) return void (await e.backoff(r, s, i.retryAfterMs));
          const a = o ? function (e, t) {
              const r = Math.min(3e5, 3 * e);
              return t ?? bt + (r - bt) * Math.random();
            }(c, n.fixedRetryDelayMs) : Et(r, n.isRunningInTest, n.fixedRetryDelayMs),
            l = function (e, t) {
              if (void 0 === t || t <= e) return e;
              const r = Math.min(t, St),
                n = Math.min(r + .2 * r * Math.random(), St);
              return Math.max(e, n);
            }(a, i.retryAfterMs);
          l !== a && e.logging && _t.info(t, `[${e.logging.tag}] Waiting for Retry-After`, {
            attempt: r,
            retryAfterMs: i.retryAfterMs,
            computedDelayMs: a,
            selectedDelayMs: l,
            endlessRetries: o
          }), o && (c = a, e.logging && _t.info(t, `[${e.logging.tag}] Endless retry delay selected`, {
            selectedDelayMs: l,
            attempt: r,
            retryCategory: i.countAsServerError ? "server" : "transport",
            endlessRetries: o
          })), await xt(l, s);
        };
        let u,
          d,
          p,
          m = e.state,
          h = e.action,
          f = 0,
          g = s,
          y = 0,
          w = 0,
          _ = !1,
          b = 0,
          S = !1;
        const k = () => {
            _ && (n.onConnectionStateChange?.({
              state: "connected"
            }), _ = !1);
          },
          I = () => {
            S = !0, k();
          },
          x = e => ({
            handleCheckpoint: async (t, n, s) => {
              e === f && (S = !0), await r.handleCheckpoint(t, n, s), e === f && (u = n, d = s?.resumeEligibility ?? "eligible", k());
            },
            getLatestCheckpoint: () => r.getLatestCheckpoint()
          });
        for (;;) {
          if (t.canceled) throw i.toCancelledError(void 0, g);
          if (u = void 0, d = void 0, S = !1, o.beginAttempt?.({
            attempt: f,
            originalRequestId: a
          }), f > 0 ? (g = C(), await n.onRetryStarting?.(f, {
            actionCase: h.action.case,
            conversationState: m,
            isResume: "resumeAction" === h.action.case,
            attemptRequestId: g
          }), e.logging && _t.info(t, `[${e.logging.tag}] Retrying attempt ${f}`, {
            attempt: f,
            actionCase: h.action.case,
            requestId: g,
            originalRequestId: a
          }), "resumeAction" === h.action.case && (await n.onRetryResuming?.({
            checkpointState: m,
            nextAttempt: f,
            reason: "resume_action"
          }), e.logging && _t.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: f,
            reason: "resume_action"
          }))) : (e.logging && _t.info(t, `[${e.logging.tag}] Initial request`, {
            attempt: f,
            actionCase: h.action.case,
            requestId: g
          }), !0 === e.notifyInitialResume && "resumeAction" === h.action.case && (await n.onRetryResuming?.({
            checkpointState: m,
            nextAttempt: f,
            reason: "resume_action"
          }), e.logging && _t.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
            nextAttempt: f,
            reason: "resume_action"
          }))), t.canceled) throw i.toCancelledError(void 0, g);
          try {
            return await o.runAttempt({
              state: m,
              action: h,
              checkpointHandler: x(f),
              attempt: f,
              attemptRequestId: g,
              notifyConnected: k,
              notifyApplicationProgress: I
            }), k(), void (e.logging && _t.info(t, `[${e.logging.tag}] Request successful`, {
              attempt: f,
              actionCase: h.action.case,
              requestId: g,
              originalRequestId: a
            }));
          } catch (r) {
            if (!0 === i.shortCircuit?.(r)) throw i.toCancelledError(r, g);
            const s = !0 === n.endlessRetries?.(),
              c = e.nowMs?.() ?? Date.now(),
              k = void 0 === p ? void 0 : c - p;
            let I = o.classify(r, {
              attempt: f,
              attemptRequestId: g,
              originalRequestId: a,
              serverErrorRetries: y,
              transportErrorRetries: w,
              stallRetryElapsedMs: k,
              endlessRetries: s
            });
            "retry" === I.action && (void 0 !== u ? b = 0 : "resumeAction" === h.action.case && S && (b++, b >= 2 && (e.logging && _t.warn(t, `[${e.logging.tag}] Resume attempts are streaming but not producing checkpoints; stopping automatic resume`, {
              noProgressResumeFailures: b,
              attempt: f,
              requestId: g,
              originalRequestId: a,
              errorName: r instanceof Error ? r.name : typeof r
            }), I = {
              action: "throw",
              error: new U("Agent turn stopped after repeated resume attempts made no progress", {
                cause: r instanceof Error ? r : void 0,
                requestId: g,
                displayInfo: {
                  title: "Agent stopped retrying",
                  detail: "The connection was interrupted repeatedly without saving progress, so the agent stopped to avoid repeating the same work. Retry to continue from the last saved state.",
                  isRetryable: !0
                }
              }),
              transportFailureKind: I.transportFailureKind
            })));
            const x = {
                ...(void 0 === I.transportFailureKind ? {} : {
                  transportFailureKind: I.transportFailureKind
                }),
                ...(void 0 === e.loop ? {} : {
                  loop: e.loop
                })
              },
              E = e.logging?.diagnostics?.(r);
            if (e.logging) {
              const e = "retry" === I.action ? `RETRY (countAsServerError=${I.countAsServerError}, countAsTransportError=${I.countAsTransportError})` : `THROW ${I.error.kind}`;
              _t.warn(t, `[AGENT_ERROR_DIAGNOSTICS] requestId=${g} originalRequestId=${a} decision=${e}`, {
                decision: e,
                willRetry: "retry" === I.action,
                enableAgentRetries: n.enableAgentRetries ?? !1,
                endlessRetries: s,
                isRunningInTest: n.isRunningInTest ?? !1,
                serverErrorRetries: y,
                transportErrorRetries: w,
                attempt: f,
                requestId: g,
                originalRequestId: a,
                ...x,
                ...E
              });
            }
            if ("throw" === I.action) {
              if (0 === f) {
                const r = {
                  attempt: 0,
                  actionCase: h.action.case,
                  error: I.error,
                  requestId: g,
                  originalRequestId: a,
                  enableAgentRetries: !0 === n.enableAgentRetries,
                  endlessRetries: s,
                  stallAborted: !1,
                  abortSources: []
                };
                try {
                  await n.onErrorNotRetried?.(o.buildNonRetriedErrorInfo?.(r) ?? r);
                } catch (r) {
                  e.logging && _t.warn(t, `[${e.logging.tag}] onErrorNotRetried callback failed`, {
                    error: String(r),
                    requestId: g,
                    originalRequestId: a
                  });
                }
              }
              throw e.logging && _t.warn(t, `[${e.logging.tag}] Error not retryable`, {
                ...x,
                ...E,
                attempt: f,
                actionCase: h.action.case,
                requestId: g,
                originalRequestId: a,
                errorName: I.error.name,
                ...(!0 === e.logging.includeErrorObjects ? {
                  error: I.error
                } : {}),
                serverErrorRetries: y,
                transportErrorRetries: w
              }), I.error;
            }
            const C = f + 1;
            if ("ineligible_terminal_turn" === d) return void (e.logging && _t.warn(t, `[${e.logging.tag}] Terminal checkpoint received before retryable error; completing without automatic resume`, {
              errorName: r instanceof Error ? r.name : typeof r,
              errorMessage: r instanceof Error ? r.message : String(r)
            }));
            n.onConnectionStateChange?.({
              state: "reconnecting",
              attempt: C,
              trigger: {
                ...x,
                ...(o.reconnectTrigger?.(r, I, {
                  originalRequestId: a,
                  failedAttemptRequestId: g,
                  nextAttempt: C
                }) ?? {
                  originatingRequestId: a,
                  attemptRequestId: g
                })
              }
            }), _ = !0, I.countAsServerError && y++, I.countAsTransportError && w++, !0 === I.stall ? p ??= c : p = void 0, f = C, void 0 !== u && (m = u, h = new v.QFf({
              action: {
                case: "resumeAction",
                value: new v.qKo()
              }
            })), o.onRetryCommitted?.(), await l(f, t.signal, s, I);
          }
        }
      }
      var Pt = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        At = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const Jt = (0, g.cF)(Symbol("agentStreamMetadata"), void 0),
        Rt = (0, y.h)("@anysphere/agent-client:abort"),
        Bt = (0, y.h)("@anysphere/agent-client:retry"),
        Mt = (0, y.h)("@anysphere/agent-client:request-context-blob");
      async function qt({
        ctx: e,
        action: t,
        resources: r,
        blobStore: n,
        options: s,
        source: o,
        transportMode: i,
        notifyBytes: a
      }) {
        try {
          const o = await We({
            ctx: e,
            action: t,
            resources: r,
            blobStore: n,
            mode: i ?? s.requestContextBlobTransportMode ?? "legacy",
            maxBlobBytes: s.requestContextBlobMaxBytes ?? Fe,
            maxInlineDynamicBytes: s.requestContextDynamicInlineMaxBytes ?? $e,
            notesSessionId: s.conversationId
          });
          if (!0 === a) {
            const e = function ({
              prepared: e,
              parts: t
            }) {
              return "prepared" === e.kind ? Ve(e, {
                dynamicByteLength: e.dynamicByteLength
              }) : "already_prepared" === e.kind && void 0 !== t ? Ve(t) : void 0;
            }({
              prepared: o,
              parts: t.requestContextParts
            });
            void 0 !== e && s.onRequestContextBytes?.(e);
          }
        } catch (r) {
          t.requestContextParts = void 0, Mt.warn(e, "Failed to prepare request context blob; using legacy fallback", {
            actionCase: t.action.case,
            errorName: r instanceof Error ? r.name : typeof r,
            source: o
          });
        }
      }
      const Ot = e => {
        const t = [];
        switch (t.push(e.message.case), e.message.case) {
          case "conversationAction":
            t.push(e.message.value.action.case);
            break;
          case "execClientMessage":
          case "execClientControlMessage":
          case "kvClientMessage":
          case "execServerMessage":
          case "execServerControlMessage":
            t.push(e.message.value.message.case);
            break;
          case "interactionResponse":
            t.push(e.message.value.result.case);
            break;
          case "interactionUpdate":
            switch (t.push(e.message.value.message.case), e.message.value.message.case) {
              case "partialToolCall":
              case "toolCallCompleted":
              case "toolCallStarted":
                t.push(e.message.value.message.value.toolCall?.tool.case);
                break;
              case "toolCallDelta":
                t.push(e.message.value.message.value.toolCallDelta?.delta.case);
            }
            break;
          case "interactionQuery":
            t.push(e.message.value.query.case);
        }
        return t.filter(e => void 0 !== e).join(":");
      };
      function Dt(e, t, r, n, s, o, i, a) {
        const c = (0, J.Jt)(),
          l = (0, J.Jt)(),
          u = (0, J.Jt)(),
          d = (0, J.Jt)();
        let p = !1,
          m = !1;
        return {
          interactionStream: c,
          execStream: l,
          checkpointStream: u,
          kvStream: d,
          done: async function () {
            let h,
              f,
              g = !1,
              y = !1;
            try {
              for await (const s of t) {
                if (void 0 !== s.ttftBreakdown) {
                  const t = s.ttftBreakdown;
                  try {
                    a?.({
                      serverFirstTokenMs: t.serverFirstTokenMs,
                      preStreamSetupMs: t.preStreamSetupMs,
                      waitForFirstEventMs: t.waitForFirstEventMs,
                      providerTtftMs: t.providerTtftMs,
                      slowPoolWaitMs: t.slowPoolWaitMs,
                      ...(void 0 === t.clientPrepMs ? {} : {
                        clientPrepMs: t.clientPrepMs
                      }),
                      clock: t.clientClock ? "client" : "server"
                    });
                  } catch (t) {
                    Bt.warn(e, "onTtftBreakdown callback failed", {
                      error: String(t)
                    });
                  }
                }
                const t = "interactionUpdate" === s.message.case && "heartbeat" === s.message.value.message.case;
                if (p || (p = !0, n(t)), t) r.onServerSentHeartbeat(), r.reset("inbound_message", "heartbeat");else {
                  if (!m) {
                    m = !0;
                    try {
                      i?.();
                    } catch (t) {
                      Bt.warn(e, "onFirstNonHeartbeatMessage callback failed", {
                        error: String(t)
                      });
                    }
                  }
                  r.reset("inbound_message", Ot(s));
                }
                if ("interactionUpdate" === s.message.case && "turnEnded" === s.message.value.message.case && (g = !0), "interactionUpdate" !== s.message.case && "interactionQuery" !== s.message.case || (await c.write(s.message).catch(() => {})), "execServerMessage" !== s.message.case && "execServerControlMessage" !== s.message.case || (await l.write(s.message.value)), "conversationCheckpointUpdate" === s.message.case) {
                  const e = g ? "ineligible_terminal_turn" : "eligible";
                  "ineligible_terminal_turn" === e && (y = !0), await u.write({
                    checkpoint: s.message.value,
                    metadata: {
                      resumeEligibility: e
                    }
                  });
                }
                "kvServerMessage" === s.message.case && (await d.write(s.message.value));
              }
              r.onStreamEnded();
            } catch (e) {
              h = e;
            } finally {
              f = h;
              g && y && void 0 !== h && !s?.aborted && !o?.aborted && function (e) {
                const t = e instanceof N ? e : se(e);
                return t instanceof U && we(t);
              }(h) && (Bt.debug(e, "Ignoring transport close after terminal agent stream", {
                caughtError: h instanceof Error ? `${h.name}: ${h.message}` : String(h)
              }), r.onStreamEnded(), f = void 0);
              if (!g && !s?.aborted && !o?.aborted) {
                const t = "Stream ended without turnEnded — connection likely dropped mid-stream";
                void 0 === h ? (Bt.warn(e, t), f = new U(t, {
                  isTransport: !0
                })) : h instanceof Error && "[aborted] aborted" === h.message ? (Bt.warn(e, `${t}; retrying caught [aborted] aborted error`), f = new U(t, {
                  cause: h,
                  isTransport: !0
                })) : Bt.warn(e, `${t}; caught non-retriable stream error, rethrowing as-is`, {
                  caughtError: h instanceof Error ? `${h.name}: ${h.message}` : String(h)
                });
              } else if (!g && !s?.aborted) {
                const t = `Stream ended without turnEnded, abort signals: signal.aborted=${s?.aborted}, parentSignal.aborted=${o?.aborted}; firstMessageFired=${p}`;
                Bt.warn(e, t);
              }
              c.close(), l.close(), u.close(), d.close();
            }
            if (void 0 !== f) throw f;
          }()
        };
      }
      async function Nt(e, t, r) {
        for await (const n of t) switch (n.event.case) {
          case "stdout":
            await r.sendUpdate(e, m.L.shellOutputDelta({
              case: "stdout",
              value: new S.o0({
                data: n.event.value.data
              })
            }));
            break;
          case "stderr":
            await r.sendUpdate(e, m.L.shellOutputDelta({
              case: "stderr",
              value: new S.Db({
                data: n.event.value.data
              })
            }));
            break;
          case "exit":
            await r.sendUpdate(e, m.L.shellOutputDelta({
              case: "exit",
              value: new S.vb({
                code: n.event.value.code,
                aborted: n.event.value.aborted
              })
            }));
        }
      }
      function Ut(e) {
        return e instanceof Error ? e.name : void 0;
      }
      function Ft(e) {
        const t = {
            errorName: Ut(e)
          },
          r = de(e);
        if (void 0 === r) return t;
        const n = function (e) {
            if (null !== e && "object" == typeof e && "cause" in e) return e.cause;
          }(r),
          s = function (e) {
            if (null === e || "object" != typeof e || !("code" in e)) return;
            const t = e.code;
            return "string" == typeof t || "number" == typeof t ? t : void 0;
          }(n),
          o = Ut(n);
        return {
          ...t,
          underlyingConnectError: {
            code: r.code,
            codeName: A.C[r.code],
            cause: void 0 !== s || void 0 !== o ? {
              code: s,
              name: o
            } : void 0
          }
        };
      }