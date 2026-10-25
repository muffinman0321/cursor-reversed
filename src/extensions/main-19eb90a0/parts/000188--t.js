class $t {
        constructor(e, t, r = {}) {
          this.client = e, this.endpointUrl = t, this.options = r, this.hasStartedStream = !1;
        }
        async run(e, t, r, s, o, i, a, c, l, u, d) {
          const p = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            if (void 0 !== d.maxSteps) throw new j(d.maxSteps);
            const m = new He(a),
              f = d.generationUUID ?? C(),
              g = new h.xc(),
              y = (0, h.XI)(o, g),
              w = {
                sources: [],
                abortReasonName: void 0,
                abortReasonMessage: void 0
              },
              v = e => {
                const t = function (e) {
                    const t = ue(e);
                    return void 0 === t ? void 0 : D(ce(t));
                  }(e),
                  r = w.sources.includes("stall_detector") || !0 === t?.stallAborted,
                  n = (s = w.sources).some(e => "stall_detector" !== e) ? "owner" : s.includes("stall_detector") ? "stall_detector" : "none";
                var s;
                const o = Ft(e),
                  i = o.underlyingConnectError;
                return {
                  relayed: t,
                  stallAborted: r,
                  abortOrigin: "none" === n && r ? "stall_detector" : n,
                  reading: void 0 === t ? {
                    errorName: o.errorName,
                    connectCode: i?.code,
                    connectCodeName: i?.codeName,
                    connectCause: i?.cause,
                    abortSources: [...w.sources],
                    abortReasonName: w.abortReasonName,
                    ...(void 0 === i ? {} : {
                      underlyingConnectError: i
                    })
                  } : {
                    errorName: t.errorName,
                    connectCode: t.connectCode,
                    connectCodeName: t.connectCodeName,
                    connectCause: t.connectCause,
                    ...(a = t.loop, "nal" === a || "local_loop" === a || "module" === a ? {
                      loop: t.loop
                    } : {}),
                    ...(void 0 === t.transportMode ? {} : {
                      transportMode: t.transportMode
                    })
                  }
                };
                var a;
              };
            let _ = 0,
              b = 0;
            try {
              d.onNetworkPhaseStart?.();
            } catch (t) {
              Bt.warn(e, "onNetworkPhaseStart callback failed", {
                error: String(t)
              });
            }
            const S = Pt(p, (0, n.VI)(e.withName("networkPhase")), !1);
            e = S.ctx, await (0, n.MG)(S.span, () => Tt({
              ctx: e,
              state: t,
              action: r,
              checkpointHandler: l,
              runOptions: d,
              requestId: f,
              loop: this.options.loop ?? "nal",
              notifyInitialResume: !0,
              logging: {
                ...(this.options.retryLogging ?? {
                  tag: "nal_agent_retries",
                  includeErrorObjects: !0
                }),
                diagnostics: e => {
                  const {
                    stallAborted: t,
                    abortOrigin: r,
                    reading: n
                  } = v(e);
                  return {
                    stallAborted: t,
                    abortOrigin: r,
                    ...Ct(n)
                  };
                }
              },
              cancellation: {
                toCancelledError: () => new G("Request cancelled")
              },
              hooks: {
                beginAttempt: () => {
                  w.sources = [], w.abortReasonName = void 0, w.abortReasonMessage = void 0, b = ++_;
                },
                runAttempt: async ({
                  state: t,
                  action: r,
                  checkpointHandler: n,
                  attempt: o,
                  attemptRequestId: a,
                  notifyConnected: l,
                  notifyApplicationProgress: p
                }) => {
                  const h = function (e, t, r) {
                    return {
                      sendUpdate: async (n, s) => {
                        if (t === r()) return e.sendUpdate(n, s);
                        "toolCallCompleted" === s.message?.case && Bt.warn(n, "nal.await_stall.stale_completion_dropped", {
                          attemptGen: t,
                          currentGen: r()
                        });
                      },
                      query: async (n, s) => {
                        if (t !== r()) throw new G("Stale query from previous attempt");
                        return e.query(n, s);
                      },
                      enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? t => e.enqueuePostTurnEndedWork(t) : void 0,
                      flushPostTurnEndedWork: e.flushPostTurnEndedWork ? t => e.flushPostTurnEndedWork(t) : void 0
                    };
                  }(y, b, () => _);
                  await this.runInternal(e, t, r, s, h, i, m, c, n, u, d, a, f, g, w, l, p, o);
                },
                classify: (e, t) => {
                  const {
                      abortOrigin: r,
                      relayed: n
                    } = v(e),
                    s = ot(e, nt(d, t), {
                      ...t,
                      retriesEnabled: d.enableAgentRetries ?? !1,
                      abortOrigin: r
                    }),
                    o = n?.transportFailureKind;
                  return "string" == typeof (i = o) && Ye.includes(i) ? {
                    ...s,
                    transportFailureKind: o
                  } : s;
                  var i;
                },
                buildNonRetriedErrorInfo: e => ({
                  ...e,
                  enableAgentRetries: d.enableAgentRetries ?? !1,
                  stallAborted: v(e.error).stallAborted,
                  abortSources: [...w.sources],
                  abortReasonName: w.abortReasonName,
                  abortReasonMessage: w.abortReasonMessage
                }),
                reconnectTrigger: (e, t, r) => {
                  const {
                      relayed: n,
                      stallAborted: s,
                      reading: o
                    } = v(e),
                    i = e instanceof N ? e : se(e, {
                      requestId: r.failedAttemptRequestId
                    });
                  return {
                    errorClass: n?.errorName ?? i.name,
                    connectCode: o.connectCode,
                    connectCodeName: o.connectCodeName,
                    errorCode: i.displayInfo?.errorCode,
                    countAsServerError: t.countAsServerError,
                    countAsTransportError: t.countAsTransportError,
                    stallAborted: s,
                    originatingRequestId: r.originalRequestId,
                    attemptRequestId: r.failedAttemptRequestId,
                    ...(void 0 === o.transportMode ? {} : {
                      transportMode: o.transportMode
                    }),
                    endpointUrl: this.endpointUrl
                  };
                },
                onRetryCommitted: () => c.reopen()
              }
            }));
          } catch (e) {
            p.error = e, p.hasError = !0;
          } finally {
            At(p);
          }
        }
        async runInternal(e, t, r, s, o, c, l, d, m, h, g, y, k, I, x, E, C, A, R = "agent.request.attempt") {
          const B = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const O = e;
            e = this.options.prepareAttemptContext?.(e, {
              attempt: A,
              attemptRequestId: y,
              originalRequestId: k,
              runOptions: g
            }) ?? e;
            const D = Pt(B, (0, n.VI)(e.withName(R)), !1);
            D.span.setAttribute("agent.attempt", A), D.span.setAttribute("agent.request_id", y), D.span.setAttribute("agent.original_request_id", k), e = D.ctx, e = (0, n.Mf)(e, "agent.request_id", y), e = (e = (0, n.Mf)(e, "agent.original_request_id", k)).with(Jt, {
              requestId: y,
              rootParentRequestId: g.rootParentRequestId,
              modelDetails: s
            });
            const N = new Set(x.sources);
            let U = void 0 !== x.abortReasonName || void 0 !== x.abortReasonMessage;
            const F = (t, r) => {
              if (N.has(t)) return;
              N.add(t), x.sources = [...N];
              const n = (e => {
                const t = "string" == typeof e?.abortReasonName ? e.abortReasonName : void 0,
                  r = "string" == typeof e?.abortReasonMessage ? e.abortReasonMessage : void 0;
                if (void 0 !== t || void 0 !== r) return {
                  abortReasonName: t,
                  abortReasonMessage: r
                };
              })(r);
              U || void 0 === n || (U = !0, x.abortReasonName = n.abortReasonName, x.abortReasonMessage = n.abortReasonMessage), Rt.error(e, "Agent client stream abort", new Error(t), {
                abortSource: t,
                requestId: y,
                conversationId: g.conversationId,
                ...(r ?? {})
              });
            };
            if (e.signal.aborted) {
              const t = e.signal.reason;
              F("ctx_signal_abort", (0, w.R)(t));
            } else e.signal.addEventListener("abort", () => {
              const t = e.signal.reason;
              F("ctx_signal_abort", (0, w.R)(t));
            }, {
              once: !0
            });
            const [L, j] = e.withCancel();
            if (d.signal?.aborted) {
              const e = d.signal?.reason;
              F("conversation_action_abort", (0, w.R)(e)), j();
            } else d.signal?.addEventListener("abort", () => {
              const e = d.signal?.reason;
              F("conversation_action_abort", (0, w.R)(e)), j();
            }, {
              once: !0
            });
            if (e.canceled || L.canceled) {
              const t = {
                ctxCanceled: e.canceled,
                softCancel: L.canceled
              };
              throw F("pre_run_cancel", t), new G("User aborted request");
            }
            const z = (0, n.VI)(e.withName("createControlledExecManager")),
              H = a.n6O.fromResources(c);
            z[Symbol.dispose]();
            const [W, K] = e.withCancel(),
              V = new yt(),
              {
                failThresholdMs: Y,
                advisoryThresholdMs: Z
              } = dt(g.stallDetectorConfig, {
                isRunningInTest: g.isRunningInTest
              }),
              Q = Pt(B, new wt(W, {
                thresholdMs: Y,
                advisoryThresholdMs: Z,
                loop: this.options.loop,
                onStall: () => {
                  F("stall_detector", {
                    thresholdMs: Y,
                    advisoryThresholdMs: Z
                  }), K();
                },
                onStallCallback: g.onStall,
                handlerTracker: V
              }), !1);
            let X, ee;
            const te = (0, J.Jt)(),
              re = new T.F8(te, e => (Q.reset("outbound_write", Ot(e)), e)),
              ne = Pt(B, (0, n.VI)(e.withName("writeInitialRequest")), !1);
            let se;
            const oe = at(h),
              ie = g.requestContextBlobTransportMode ?? "legacy",
              ae = 0 === A && "userMessageAction" === r.action.case && 0 === t.turns.length,
              ce = "ref_only" === ie && ae ? "dual" : ie,
              [, le] = await Promise.all([qt({
                ctx: e,
                action: r,
                resources: c,
                blobStore: l,
                options: g,
                source: "run_request",
                transportMode: ce,
                notifyBytes: 0 === A
              }), void 0 === g.mintLlmGatewayCredential ? Promise.resolve(void 0) : Oe(g.mintLlmGatewayCredential, {
                signal: L.signal,
                isCanceled: () => L.canceled,
                requestId: y
              })]),
              ue = {
                action: r,
                headers: g.headers ?? {}
              },
              de = this.options.decorateAttempt?.(ue, g) ?? ue,
              pe = new v.Mpn({
                conversationState: t,
                action: de.action,
                modelDetails: s,
                requestedModel: g.requestedModel,
                clientLlmGatewayCredential: le,
                mcpTools: oe,
                conversationGroupId: g.conversationGroupId,
                conversationId: g.conversationId,
                agentSessionId: g.agentSessionId,
                mcpFileSystemOptions: g.mcpFileSystemOptions,
                customSystemPrompt: g.customSystemPrompt,
                systemPromptSpec: g.systemPromptSpec,
                harness: g.harness,
                computerUseCoordinateMode: g.computerUseCoordinateMode,
                subagentTypeName: g.subagentTypeName,
                excludeWorkspaceContext: g.excludeWorkspaceContext,
                devRawModelSlug: g.devRawModelSlug,
                selectedSubagentModels: g.selectedSubagentModels,
                subagentModelOverrides: g.subagentModelOverrides ?? [],
                selectedSubagentModelDetails: g.selectedSubagentModelsLegacy,
                clientSupportsInlineImages: g.clientSupportsInlineImages,
                clientSupportsPreviewCard: g.clientSupportsPreviewCard,
                startedAsNewProject: g.startedAsNewProject,
                firstProjectOnboarding: g.firstProjectOnboarding,
                clientSupportsSendToUser: g.clientSupportsSendToUser,
                clientSupportsRoutedModelUpdate: g.clientSupportsRoutedModelUpdate,
                canCreateCloudSubagents: g.canCreateCloudSubagents,
                suppressSubagentProgressUpdateTool: g.suppressSubagentProgressUpdateTool,
                runId: k,
                nextInteractionQueryId: I.peekNext()
              });
            if (se = re.write(new _.KS({
              message: {
                case: "runRequest",
                value: pe
              }
            })), L.canceled) {
              const t = {
                ctxCanceled: e.canceled,
                softCancel: L.canceled
              };
              throw F("post_write_cancel", t), ne[Symbol.dispose](), new G("User aborted request");
            }
            const me = {
              ...de.headers,
              "x-request-id": y,
              "x-original-request-id": k,
              ...u(g),
              ...p()
            };
            X = (0, n.VI)(e.withName("handshakeEstablishment")), X.span.setAttribute("handshake.firstStreamOnClient", !this.hasStartedStream), this.hasStartedStream = !0;
            const he = function (e) {
                return e?.get(vt);
              }(e)?.startTransportRun(),
              fe = void 0 === he ? X.ctx : function (e, t) {
                return e.with(vt, t);
              }(X.ctx, he),
              ge = void 0 === he ? te : (M = te, q = () => he.markFirstRequestSent(), {
                [Symbol.asyncIterator]() {
                  const e = M[Symbol.asyncIterator]();
                  let t = !1;
                  const r = {
                    next: () => (t || (t = !0, q()), e.next())
                  };
                  return void 0 !== e.return && (r.return = t => e.return(t)), void 0 !== e.throw && (r.throw = t => e.throw(t)), r;
                }
              }),
              ye = this.client.run(fe, ge, {
                signal: W.signal,
                headers: me,
                onHeader: g.onHeader,
                onNetworkStarted: () => {
                  void 0 === ee && (ee = performance.now());
                }
              }),
              we = performance.now(),
              ve = e => {
                X && (X.span.setAttribute("handshake.firstMessageHeartbeat", e), void 0 !== ee && X.span.setAttribute("handshake.preNetworkMs", ee - we), X[Symbol.dispose](), X = void 0), E();
                const t = performance.now();
                g.onFirstMessage?.(t - we), void 0 !== ee && g.onFirstMessageNetwork?.(t - ee);
              },
              _e = () => {
                C(), g.onFirstNonHeartbeatResponse?.(performance.now() - we, A);
              },
              be = g.onTtftBreakdown ? e => {
                g.onTtftBreakdown(e, A);
              } : void 0,
              {
                interactionStream: Se,
                execStream: ke,
                checkpointStream: Ie,
                kvStream: xe,
                done: Ee
              } = Dt(e, ye, Q, ve, L.signal, e.signal, _e, be);
            let Ce;
            const Te = {
              handleCheckpoint: async (e, t, r) => {
                await m.handleCheckpoint(e, t, r), Ce = r?.resumeEligibility ?? "eligible";
              },
              getLatestCheckpoint: () => m.getLatestCheckpoint()
            };
            ne[Symbol.dispose]();
            const Ae = 5e3;
            let Je;
            const Re = () => {
                Je = setTimeout(() => {
                  re.write(new _.KS({
                    message: {
                      case: "clientHeartbeat",
                      value: new _.kA()
                    }
                  })).then(() => Q.onClientSentHeartbeat(), () => {}), Re();
                }, Ae);
              },
              Be = () => {
                void 0 !== Je && (clearTimeout(Je), Je = void 0);
              };
            Re();
            try {
              let t;
              if ("shellCommandAction" === r.action.case && r.action.value.execId) {
                const n = r.action.value,
                  s = new S.a({
                    command: n.shellCommand?.command || "",
                    parsingResult: new S.HO(),
                    skipApproval: !0
                  }),
                  i = c.get(a.wve).execute(e, s, {
                    execId: n.execId
                  }),
                  l = new qe(Se, o, new T.F8(re, e => new _.KS({
                    message: {
                      case: "interactionResponse",
                      value: e
                    }
                  })), Q);
                t = {
                  run: async e => {
                    await Promise.all([V.track("handleShellStream", Nt(e, i, o)), V.track("interactionController", l.run(e))]);
                  }
                };
              } else {
                const e = new qe(Se, o, new T.F8(re, e => new _.KS({
                  message: {
                    case: "interactionResponse",
                    value: e
                  }
                })), Q);
                t = {
                  run: async t => {
                    await V.track("interactionController", e.run(t));
                  }
                };
              }
              void 0 !== se && (await Promise.race([se, Ee.catch(() => {})]));
              const n = new T.F8(re, e => {
                  if ((0, P.isMessage)(e, b.yT)) return new _.KS({
                    message: {
                      case: "execClientMessage",
                      value: e
                    }
                  });
                  if ((0, P.isMessage)(e, b.$Y)) return new _.KS({
                    message: {
                      case: "execClientControlMessage",
                      value: e
                    }
                  });
                  throw new Error(`Unknown exec message (type: ${(0, P.isMessage)(e) ? e.getType().typeName : typeof e})`);
                }),
                u = new Pe(ke, n, H),
                p = new f.hC(xe, new T.F8(re, e => new _.KS({
                  message: {
                    case: "kvClientMessage",
                    value: e
                  }
                })), l, {
                  beforeGetBlob: async (e, t) => l.persistForRemoteRead(e, t)
                }),
                m = new i(Ie, Te, e);
              let w, v;
              const A = {
                promise: new Promise((e, t) => {
                  w = e, v = t;
                }),
                resolve: w,
                reject: v
              };
              L.canceled ? (A.resolve(), Se.close()) : L.signal.addEventListener("abort", () => {
                A.resolve(), Se.close();
              }, {
                once: !0
              }), u.run(L).then(A.resolve).catch(A.reject);
              const J = Promise.allSettled([V.track("streamSplitter", Ee.finally(() => {
                Be(), d.close(), n.close();
              })), V.track("execHandler", A.promise), t.run(e), V.track("checkpointController", m.run()), V.track("kvHandler", p.run(e)), V.track("conversationActionManager", d.run(e, {
                write: async t => {
                  await qt({
                    ctx: e,
                    action: t,
                    resources: c,
                    blobStore: l,
                    options: g,
                    source: "queued_action"
                  }), await re.write(new _.KS({
                    message: {
                      case: "conversationAction",
                      value: t
                    }
                  }));
                }
              }))]);
              let R, B;
              const M = {
                promise: new Promise((e, t) => {
                  R = e, B = t;
                }),
                resolve: R,
                reject: B
              };
              J.then(M.resolve).catch(M.reject), e.canceled ? M.reject(new G("User aborted request")) : e.signal.addEventListener("abort", () => M.reject(new G("User aborted request")), {
                once: !0
              });
              const q = () => {
                e.signal.aborted ? K() : function (e) {
                  const t = e.lingerMs ?? 6e3;
                  return new Promise(r => {
                    let n = !1;
                    const s = e => {
                        n || (n = !0, clearTimeout(o), r(e));
                      },
                      o = setTimeout(() => s("linger_timed_out"), t);
                    e.done.then(() => s("stream_ended"), () => s("stream_ended"));
                  });
                }({
                  done: Ee,
                  lingerMs: g.softCancelLingerMs
                }).then(t => {
                  Bt.info(e, "Soft-cancel transport linger finished", {
                    outcome: t,
                    requestId: y
                  }), K();
                });
              };
              L.canceled ? (q(), M.reject(new G("User aborted request"))) : L.signal.addEventListener("abort", () => {
                q(), M.reject(new G("User aborted request"));
              }, {
                once: !0
              });
              const D = await M.promise,
                N = D[0],
                U = D[1],
                F = D[3],
                j = e => e.reason instanceof Error ? `${e.reason.name}: ${e.reason.message}` : String(e.reason);
              if ("rejected" === F.status) throw new $("Checkpoint persistence failed", {
                cause: F.reason instanceof Error ? F.reason : void 0,
                requestId: y,
                displayInfo: {
                  title: "Checkpoint persistence failed",
                  detail: j(F),
                  isRetryable: !1
                }
              });
              const z = "ineligible_terminal_turn" === Ce;
              if (z) {
                const t = {
                  ...("rejected" === N.status ? {
                    streamSplitter: j(N)
                  } : {}),
                  ...("rejected" === U.status ? {
                    execHandler: j(U)
                  } : {})
                };
                Object.keys(t).length > 0 && Bt.debug(e, "Ignoring handler errors after terminal checkpoint", t);
              }
              if ("rejected" === N.status && !z) throw N.reason;
              if ("rejected" === U.status && !z) throw U.reason;
              L.canceled || (await this.processUnprocessedMessages(O, d, Te, s, o, c, l, h, g, y, k, I, x, Q, E, C));
            } finally {
              Be(), X && (X[Symbol.dispose](), X = void 0);
            }
          } catch (e) {
            B.error = e, B.hasError = !0;
          } finally {
            At(B);
          }
          var M, q;
        }
        async processUnprocessedMessages(e, t, r, n, s, o, i, a, c, l, u, d, p, m, h, f) {
          if (!t.hasUnprocessedMessages()) return;
          const g = t.getUnprocessedUserMessages(),
            y = r.getLatestCheckpoint();
          if (!y || 0 === g.length) return;
          const w = g[0];
          t.markMessageAsProcessed(w), t.resetStream(), m[Symbol.dispose]();
          const _ = r.getLatestCheckpoint();
          try {
            await this.runInternal(e, y, new v.QFf({
              action: {
                case: "userMessageAction",
                value: new v.Vtf({
                  userMessage: w
                })
              }
            }), n, s, o, i, t, r, a, c, l, u, d, p, h, f, 0, "agent.request.queuedMessage");
          } catch (e) {
            throw _ === r.getLatestCheckpoint() && t.requeueMessage(w), e;
          }
        }
      }
      function Lt(e) {
        return rr(e.host.toBinary(), e.renderer.toBinary()) ? {
          kind: "identical",
          fields: []
        } : function (e) {
          const {
            host: t,
            renderer: r
          } = e;
          let n;
          if (Gt({
            host: t,
            renderer: r
          })) n = "encoding-only";else {
            const e = t.clone(),
              s = r.clone();
            zt(e, "without-compacted"), zt(s, "without-compacted"), Gt({
              host: e,
              renderer: s
            }) ? n = "compacted-token-metadata" : (zt(e, "durable"), zt(s, "durable"), n = Gt({
              host: e,
              renderer: s
            }) ? "observational" : "durable");
          }
          return {
            kind: n,
            fields: Wt({
              host: t,
              renderer: r,
              includeUnknownFields: "durable" === n,
              countUnknownFieldsDeep: !0,
              policy: "full"
            })
          };
        }({
          host: e.host,
          renderer: e.renderer
        });
      }
      function jt(e) {
        return Wt({
          host: e.before,
          renderer: e.after,
          includeUnknownFields: !0,
          countUnknownFieldsDeep: !1,
          policy: "durable"
        });
      }
      function Gt(e) {
        const {
          host: t,
          renderer: r
        } = e;
        return er(t) > 0 || er(r) > 0 ? rr(t.toBinary(), r.toBinary()) : t.equals(r);
      }
      function zt(e, t) {
        Ht(e, t), void 0 !== e.tokenDetails && Ht(e.tokenDetails, t);
        for (const r of Object.values(e.subagentStates)) void 0 !== r.conversationState && zt(r.conversationState, t);
      }
      function Ht(e, t) {
        const r = e;
        for (const [n, s] of Object.entries(r)) Yt({
          messageTypeName: e.getType().typeName,
          fieldName: n,
          policy: t
        }) && (r[n] = Array.isArray(s) ? [] : void 0);
      }
      function Wt(e) {
        const {
            host: t,
            renderer: r,
            includeUnknownFields: n,
            countUnknownFieldsDeep: s,
            policy: o
          } = e,
          i = [],
          a = t,
          c = r,
          l = {
            hostCount: 0,
            rendererCount: 0,
            equal: !0
          };
        for (const e of v.Y9z.fields.list()) {
          if (Yt({
            messageTypeName: v.Y9z.typeName,
            fieldName: e.localName,
            policy: o
          })) continue;
          const t = a[e.localName],
            r = c[e.localName],
            n = Kt({
              host: t,
              renderer: r,
              policy: o
            });
          n.knownFieldsEqual || i.push({
            field: e.localName,
            shape: Qt(e),
            hostCount: Xt(t, e),
            rendererCount: Xt(r, e)
          }), l.hostCount += n.changedHostUnknownCount, l.rendererCount += n.changedRendererUnknownCount, l.equal &&= n.unknownFieldsEqual;
        }
        const u = tr(t),
          d = tr(r);
        Kt({
          host: u,
          renderer: d,
          policy: "full"
        }).knownFieldsEqual || (l.hostCount += u.length, l.rendererCount += d.length, l.equal = !1);
        const p = s ? er(t) : l.hostCount,
          m = s ? er(r) : l.rendererCount,
          h = s ? p > 0 || m > 0 : !l.equal;
        return n && h && i.push({
          field: "unknownFields",
          shape: "unknown",
          hostCount: p,
          rendererCount: m
        }), i;
      }
      function Kt(e) {
        const {
          host: t,
          renderer: r,
          policy: n
        } = e;
        if (Object.is(t, r)) return {
          knownFieldsEqual: !0,
          changedHostUnknownCount: 0,
          changedRendererUnknownCount: 0,
          unknownFieldsEqual: !0
        };
        if (t instanceof Uint8Array || r instanceof Uint8Array) return {
          knownFieldsEqual: t instanceof Uint8Array && r instanceof Uint8Array && rr(t, r),
          changedHostUnknownCount: 0,
          changedRendererUnknownCount: 0,
          unknownFieldsEqual: !0
        };
        if (Array.isArray(t) || Array.isArray(r)) {
          const e = Array.isArray(t) ? t : [],
            s = Array.isArray(r) ? r : [],
            o = {
              knownFieldsEqual: Array.isArray(t) && Array.isArray(r) && e.length === s.length,
              changedHostUnknownCount: 0,
              changedRendererUnknownCount: 0,
              unknownFieldsEqual: !0
            },
            i = Math.max(e.length, s.length);
          for (let t = 0; t < i; t++) Vt({
            target: o,
            nested: Kt({
              host: e[t],
              renderer: s[t],
              policy: n
            })
          });
          return o;
        }
        if ((0, P.isMessage)(t) || (0, P.isMessage)(r)) {
          if (!(0, P.isMessage)(t) || !(0, P.isMessage)(r) || t.getType().typeName !== r.getType().typeName) {
            const e = Zt(t, n),
              s = Zt(r, n);
            return {
              knownFieldsEqual: !1,
              changedHostUnknownCount: e,
              changedRendererUnknownCount: s,
              unknownFieldsEqual: 0 === e && 0 === s
            };
          }
          const e = Object.entries(t).filter(([e, r]) => void 0 !== r && !Yt({
              messageTypeName: t.getType().typeName,
              fieldName: e,
              policy: n
            })),
            s = Object.entries(r).filter(([e, t]) => void 0 !== t && !Yt({
              messageTypeName: r.getType().typeName,
              fieldName: e,
              policy: n
            })),
            o = {
              knownFieldsEqual: e.length === s.length,
              changedHostUnknownCount: 0,
              changedRendererUnknownCount: 0,
              unknownFieldsEqual: !0
            },
            i = tr(t),
            a = tr(r);
          Kt({
            host: i,
            renderer: a,
            policy: "full"
          }).knownFieldsEqual || (o.changedHostUnknownCount += i.length, o.changedRendererUnknownCount += a.length, o.unknownFieldsEqual = !1);
          const c = r,
            l = new Set([...e.map(([e]) => e), ...s.map(([e]) => e)]),
            u = t;
          for (const e of l) Vt({
            target: o,
            nested: Kt({
              host: u[e],
              renderer: c[e],
              policy: n
            })
          });
          return o;
        }
        if ("object" != typeof t || null === t || "object" != typeof r || null === r) return {
          knownFieldsEqual: !1,
          changedHostUnknownCount: 0,
          changedRendererUnknownCount: 0,
          unknownFieldsEqual: !0
        };
        const s = t,
          o = r,
          i = Object.keys(s),
          a = Object.keys(o),
          c = {
            knownFieldsEqual: i.length === a.length,
            changedHostUnknownCount: 0,
            changedRendererUnknownCount: 0,
            unknownFieldsEqual: !0
          },
          l = new Set([...i, ...a]);
        for (const e of l) Vt({
          target: c,
          nested: Kt({
            host: s[e],
            renderer: o[e],
            policy: n
          })
        });
        return c;
      }
      function Vt(e) {
        const {
          target: t,
          nested: r
        } = e;
        t.knownFieldsEqual &&= r.knownFieldsEqual, t.changedHostUnknownCount += r.changedHostUnknownCount, t.changedRendererUnknownCount += r.changedRendererUnknownCount, t.unknownFieldsEqual &&= r.unknownFieldsEqual;
      }
      function Yt(e) {
        const {
          messageTypeName: t,
          fieldName: r,
          policy: n
        } = e;
        return "full" !== n && ("agent.v1.ConversationTokenDetails" === t ? "breakdown" === r || "promptContextUsageTree" === r : "durable" === n && t === v.Y9z.typeName && "turnTimings" === r);
      }
      function Zt(e, t) {
        if ((0, P.isMessage)(e)) {
          let r = tr(e).length;
          for (const [n, s] of Object.entries(e)) Yt({
            messageTypeName: e.getType().typeName,
            fieldName: n,
            policy: t
          }) || (r += Zt(s, t));
          return r;
        }
        return e instanceof Uint8Array ? 0 : Array.isArray(e) ? e.reduce((e, r) => e + Zt(r, t), 0) : "object" == typeof e && null !== e ? Object.values(e).reduce((e, r) => e + Zt(r, t), 0) : 0;
      }
      function Qt(e) {
        return "map" === e.kind ? "map" : e.repeated ? "repeated" : e.kind;
      }
      function Xt(e, t) {
        return void 0 === e ? 0 : t.repeated ? Array.isArray(e) ? e.length : 0 : "map" === t.kind ? "object" == typeof e && null !== e ? Object.keys(e).length : 0 : 1;
      }
      function er(e) {
        return e instanceof Uint8Array || null === e ? 0 : (0, P.isMessage)(e) ? e.getType().runtime.bin.listUnknownFields(e).length + Object.values(e).reduce((e, t) => e + er(t), 0) : Array.isArray(e) || "object" == typeof e ? Object.values(e).reduce((e, t) => e + er(t), 0) : 0;
      }
      function tr(e) {
        return e.getType().runtime.bin.listUnknownFields(e);
      }
      function rr(e, t) {
        if (e.byteLength !== t.byteLength) return !1;
        for (let r = 0; r < e.byteLength; r++) if (e[r] !== t[r]) return !1;
        return !0;
      }
      const nr = "X-Request-Id",
        sr = "X-Agent-Id";
      function or(e, t) {
        return function (e, t) {
          const r = new Set(Object.keys(e ?? {}).map(e => e.toLowerCase())),
            n = Object.entries({
              [nr]: t.requestId,
              [sr]: t.agentId
            }).flatMap(([e, t]) => void 0 === t || r.has(e.toLowerCase()) ? [] : [[e, l(t)]]);
          return {
            ...e,
            ...Object.fromEntries(n)
          };
        }(e, {
          requestId: t,
          agentId: void 0
        });
      }
      const ir = /^[0-9A-Za-z_-]{1,128}$/;
      function ar(e) {
        return ir.test(e);
      }
      const cr = ["x-request-id", "request-id", "apim-request-id"];