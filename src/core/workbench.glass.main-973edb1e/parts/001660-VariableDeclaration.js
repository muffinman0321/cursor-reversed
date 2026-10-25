var His,
  gif,
  _Pe,
  vif,
  _if,
  jtl,
  $tl,
  bif = L({
    "connect.ts"() {
      "use strict";

      E(), TP(), uie(), TE(), Ef(), Su(), XFe(), Zse(), Mte(), zo(), hr(), Gd(), _tl(), HZm(), Nis(), Sxn(), vnf(), ynf(), GMk(), Enf(), Pnf(), qnf(), znf(), hDk(), aif(), Ntl(), uif(), Utl(), Utl(), His = oV(Symbol("agentStreamMetadata"), void 0), gif = sie("@anysphere/agent-client:abort"), _Pe = sie("@anysphere/agent-client:retry"), vif = sie("@anysphere/agent-client:request-context-blob"), _if = t => {
        const e = typeof t?.abortReasonName == "string" ? t.abortReasonName : void 0,
          n = typeof t?.abortReasonMessage == "string" ? t.abortReasonMessage : void 0;
        if (!(e === void 0 && n === void 0)) return {
          abortReasonName: e,
          abortReasonMessage: n
        };
      }, jtl = t => {
        const e = [];
        switch (e.push(t.message.case), t.message.case) {
          case "conversationAction":
            e.push(t.message.value.action.case);
            break;
          case "execClientMessage":
            e.push(t.message.value.message.case);
            break;
          case "execClientControlMessage":
            e.push(t.message.value.message.case);
            break;
          case "kvClientMessage":
            e.push(t.message.value.message.case);
            break;
          case "interactionResponse":
            e.push(t.message.value.result.case);
            break;
          case "interactionUpdate":
            switch (e.push(t.message.value.message.case), t.message.value.message.case) {
              case "partialToolCall":
              case "toolCallCompleted":
              case "toolCallStarted":
                e.push(t.message.value.message.value.toolCall?.tool.case);
                break;
              case "toolCallDelta":
                e.push(t.message.value.message.value.toolCallDelta?.delta.case);
                break;
            }
            break;
          case "interactionQuery":
            e.push(t.message.value.query.case);
            break;
          case "execServerMessage":
            e.push(t.message.value.message.case);
            break;
          case "execServerControlMessage":
            e.push(t.message.value.message.case);
            break;
        }
        return e.filter(n => n !== void 0).join(":");
      }, $tl = class {
        constructor(t, e, n = {}) {
          this.client = t, this.endpointUrl = e, this.options = n, this.hasStartedStream = !1;
        }
        async run(t, e, n, i, r, s, o, a, l, c, u) {
          var d = [];
          try {
            if (u.maxSteps !== void 0) throw new onf(u.maxSteps);
            const f = new Tnf(o),
              g = u.generationUUID ?? PWm(),
              _ = new Aef(),
              b = J2k(r, _),
              y = {
                sources: [],
                abortReasonName: void 0,
                abortReasonMessage: void 0
              },
              S = I => {
                const A = MMk(I),
                  P = y.sources.includes("stall_detector") || A?.stallAborted === !0,
                  M = sDk(y.sources),
                  N = EDk(I),
                  O = N.underlyingConnectError;
                return {
                  relayed: A,
                  stallAborted: P,
                  abortOrigin: M === "none" && P ? "stall_detector" : M,
                  reading: A === void 0 ? {
                    errorName: N.errorName,
                    connectCode: O?.code,
                    connectCodeName: O?.codeName,
                    connectCause: O?.cause,
                    abortSources: [...y.sources],
                    abortReasonName: y.abortReasonName,
                    ...(O === void 0 ? {} : {
                      underlyingConnectError: O
                    })
                  } : {
                    errorName: A.errorName,
                    connectCode: A.connectCode,
                    connectCodeName: A.connectCodeName,
                    connectCause: A.connectCause,
                    ...(Ynf(A.loop) ? {
                      loop: A.loop
                    } : {}),
                    ...(A.transportMode === void 0 ? {} : {
                      transportMode: A.transportMode
                    })
                  }
                };
              };
            let k = 0,
              w = 0;
            try {
              u.onNetworkPhaseStart?.();
            } catch (I) {
              _Pe.warn(t, "onNetworkPhaseStart callback failed", {
                error: String(I)
              });
            }
            const T = wde(d, Oy(t.withName("networkPhase")));
            t = T.ctx, await UCk(T.span, () => yDk({
              ctx: t,
              state: e,
              action: n,
              checkpointHandler: l,
              runOptions: u,
              requestId: g,
              loop: this.options.loop ?? "nal",
              notifyInitialResume: !0,
              logging: {
                ...(this.options.retryLogging ?? {
                  tag: "nal_agent_retries",
                  includeErrorObjects: !0
                }),
                diagnostics: I => {
                  const {
                    stallAborted: A,
                    abortOrigin: P,
                    reading: M
                  } = S(I);
                  return {
                    stallAborted: A,
                    abortOrigin: P,
                    ...bDk(M)
                  };
                }
              },
              cancellation: {
                toCancelledError: () => new IS("Request cancelled")
              },
              hooks: {
                beginAttempt: () => {
                  y.sources = [], y.abortReasonName = void 0, y.abortReasonMessage = void 0, w = ++k;
                },
                runAttempt: async ({
                  state: I,
                  action: A,
                  checkpointHandler: P,
                  attempt: M,
                  attemptRequestId: N,
                  notifyConnected: O,
                  notifyApplicationProgress: U
                }) => {
                  const j = wDk(b, w, () => k);
                  await this.runInternal(t, I, A, i, j, s, f, a, P, c, u, N, g, _, y, O, U, M);
                },
                classify: (I, A) => {
                  const {
                      abortOrigin: P,
                      relayed: M
                    } = S(I),
                    N = cDk(I, oDk(u, A), {
                      ...A,
                      retriesEnabled: u.enableAgentRetries ?? !1,
                      abortOrigin: P
                    }),
                    O = M?.transportFailureKind;
                  return Mnf(O) ? {
                    ...N,
                    transportFailureKind: O
                  } : N;
                },
                buildNonRetriedErrorInfo: I => ({
                  ...I,
                  enableAgentRetries: u.enableAgentRetries ?? !1,
                  stallAborted: S(I.error).stallAborted,
                  abortSources: [...y.sources],
                  abortReasonName: y.abortReasonName,
                  abortReasonMessage: y.abortReasonMessage
                }),
                reconnectTrigger: (I, A, P) => {
                  const {
                      relayed: M,
                      stallAborted: N,
                      reading: O
                    } = S(I),
                    U = I instanceof Tpe ? I : btl(I, {
                      requestId: P.failedAttemptRequestId
                    });
                  return {
                    errorClass: M?.errorName ?? U.name,
                    connectCode: O.connectCode,
                    connectCodeName: O.connectCodeName,
                    errorCode: U.displayInfo?.errorCode,
                    countAsServerError: A.countAsServerError,
                    countAsTransportError: A.countAsTransportError,
                    stallAborted: N,
                    originatingRequestId: P.originalRequestId,
                    attemptRequestId: P.failedAttemptRequestId,
                    ...(O.transportMode === void 0 ? {} : {
                      transportMode: O.transportMode
                    }),
                    endpointUrl: this.endpointUrl
                  };
                },
                onRetryCommitted: () => a.reopen()
              }
            }));
          } catch (f) {
            var h = f,
              p = !0;
          } finally {
            Yxe(d, h, p);
          }
        }
        async runInternal(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y = "agent.request.attempt") {
          var S = [];
          try {
            const T = t;
            t = this.options.prepareAttemptContext?.(t, {
              attempt: b,
              attemptRequestId: d,
              originalRequestId: h,
              runOptions: u
            }) ?? t;
            const I = wde(S, Oy(t.withName(y)));
            I.span.setAttribute("agent.attempt", b), I.span.setAttribute("agent.request_id", d), I.span.setAttribute("agent.original_request_id", h), t = I.ctx, t = oZa(t, "agent.request_id", d), t = oZa(t, "agent.original_request_id", h), t = t.with(His, {
              requestId: d,
              rootParentRequestId: u.rootParentRequestId,
              modelDetails: i
            });
            const A = new Set(f.sources);
            let P = f.abortReasonName !== void 0 || f.abortReasonMessage !== void 0;
            const M = (Oe, Je) => {
              if (A.has(Oe)) return;
              A.add(Oe), f.sources = [...A];
              const it = _if(Je);
              !P && it !== void 0 && (P = !0, f.abortReasonName = it.abortReasonName, f.abortReasonMessage = it.abortReasonMessage), gif.error(t, "Agent client stream abort", new Error(Oe), {
                abortSource: Oe,
                requestId: d,
                conversationId: u.conversationId,
                ...(Je ?? {})
              });
            };
            if (!t.signal.aborted) t.signal.addEventListener("abort", () => {
              const Oe = t.signal.reason;
              M("ctx_signal_abort", Vts(Oe));
            }, {
              once: !0
            });else {
              const Oe = t.signal.reason;
              M("ctx_signal_abort", Vts(Oe));
            }
            const [N, O] = t.withCancel();
            if (!a.signal?.aborted) a.signal?.addEventListener("abort", () => {
              const Oe = a.signal?.reason;
              M("conversation_action_abort", Vts(Oe)), O();
            }, {
              once: !0
            });else {
              const Oe = a.signal?.reason;
              M("conversation_action_abort", Vts(Oe)), O();
            }
            if (t.canceled || N.canceled) {
              const Oe = {
                ctxCanceled: t.canceled,
                softCancel: N.canceled
              };
              throw M("pre_run_cancel", Oe), new IS("User aborted request");
            }
            const U = Oy(t.withName("createControlledExecManager")),
              j = mis.fromResources(s);
            U[Symbol.dispose]();
            const [$, H] = t.withCancel(),
              W = new sif(),
              {
                failThresholdMs: z,
                advisoryThresholdMs: K
              } = pDk(u.stallDetectorConfig, {
                isRunningInTest: u.isRunningInTest
              }),
              G = wde(S, new oif($, {
                thresholdMs: z,
                advisoryThresholdMs: K,
                loop: this.options.loop,
                onStall: () => {
                  M("stall_detector", {
                    thresholdMs: z,
                    advisoryThresholdMs: K
                  }), H();
                },
                onStallCallback: u.onStall,
                handlerTracker: W
              }));
            let Y, Q;
            const X = Rzt(),
              ee = new NIn(X, Oe => (G.reset("outbound_write", jtl(Oe)), Oe)),
              te = wde(S, Oy(t.withName("writeInitialRequest")));
            let ie;
            const re = uDk(c),
              se = u.requestContextBlobTransportMode ?? "legacy",
              oe = b === 0 && n.action.case === "userMessageAction" && e.turns.length === 0,
              le = se === "ref_only" && oe ? "dual" : se,
              [, ce] = await Promise.all([mif({
                ctx: t,
                action: n,
                resources: s,
                blobStore: o,
                options: u,
                source: "run_request",
                transportMode: le,
                notifyBytes: b === 0
              }), u.mintLlmGatewayCredential === void 0 ? Promise.resolve(void 0) : WMk(u.mintLlmGatewayCredential, {
                signal: N.signal,
                isCanceled: () => N.canceled,
                requestId: d
              })]),
              ae = {
                action: n,
                headers: u.headers ?? {}
              },
              de = this.options.decorateAttempt?.(ae, u) ?? ae,
              ue = new iHo({
                conversationState: e,
                action: de.action,
                modelDetails: i,
                requestedModel: u.requestedModel,
                clientLlmGatewayCredential: ce,
                mcpTools: re,
                conversationGroupId: u.conversationGroupId,
                conversationId: u.conversationId,
                agentSessionId: u.agentSessionId,
                mcpFileSystemOptions: u.mcpFileSystemOptions,
                customSystemPrompt: u.customSystemPrompt,
                systemPromptSpec: u.systemPromptSpec,
                harness: u.harness,
                computerUseCoordinateMode: u.computerUseCoordinateMode,
                subagentTypeName: u.subagentTypeName,
                excludeWorkspaceContext: u.excludeWorkspaceContext,
                devRawModelSlug: u.devRawModelSlug,
                selectedSubagentModels: u.selectedSubagentModels,
                subagentModelOverrides: u.subagentModelOverrides ?? [],
                selectedSubagentModelDetails: u.selectedSubagentModelsLegacy,
                clientSupportsInlineImages: u.clientSupportsInlineImages,
                clientSupportsPreviewCard: u.clientSupportsPreviewCard,
                startedAsNewProject: u.startedAsNewProject,
                firstProjectOnboarding: u.firstProjectOnboarding,
                clientSupportsSendToUser: u.clientSupportsSendToUser,
                clientSupportsRoutedModelUpdate: u.clientSupportsRoutedModelUpdate,
                canCreateCloudSubagents: u.canCreateCloudSubagents,
                suppressSubagentProgressUpdateTool: u.suppressSubagentProgressUpdateTool,
                runId: h,
                nextInteractionQueryId: p.peekNext()
              });
            if (ie = ee.write(new $qe({
              message: {
                case: "runRequest",
                value: ue
              }
            })), N.canceled) {
              const Oe = {
                ctxCanceled: t.canceled,
                softCancel: N.canceled
              };
              throw M("post_write_cancel", Oe), te[Symbol.dispose](), new IS("User aborted request");
            }
            const pe = {
              ...de.headers,
              "x-request-id": d,
              "x-original-request-id": h,
              ...TMk(u),
              ...EMk()
            };
            Y = Oy(t.withName("handshakeEstablishment")), Y.span.setAttribute("handshake.firstStreamOnClient", !this.hasStartedStream), this.hasStartedStream = !0;
            const me = Ftl(t)?.startTransportRun(),
              fe = me === void 0 ? Y.ctx : lif(Y.ctx, me),
              be = me === void 0 ? X : mDk(X, () => me.markFirstRequestSent()),
              ge = this.client.run(fe, be, {
                signal: $.signal,
                headers: pe,
                onHeader: u.onHeader,
                onNetworkStarted: () => {
                  Q === void 0 && (Q = performance.now());
                }
              }),
              _e = performance.now(),
              Ee = Oe => {
                Y && (Y.span.setAttribute("handshake.firstMessageHeartbeat", Oe), Q !== void 0 && Y.span.setAttribute("handshake.preNetworkMs", Q - _e), Y[Symbol.dispose](), Y = void 0), g();
                const Je = performance.now();
                u.onFirstMessage?.(Je - _e), Q !== void 0 && u.onFirstMessageNetwork?.(Je - Q);
              },
              ye = () => {
                _(), u.onFirstNonHeartbeatResponse?.(performance.now() - _e, b);
              },
              Te = u.onTtftBreakdown ? Oe => {
                u.onTtftBreakdown(Oe, b);
              } : void 0,
              {
                interactionStream: Ce,
                execStream: De,
                checkpointStream: Re,
                kvStream: Me,
                done: Fe
              } = SDk(t, ge, G, Ee, N.signal, t.signal, ye, Te);
            let we;
            const $e = {
              handleCheckpoint: async (Oe, Je, it) => {
                await l.handleCheckpoint(Oe, Je, it), we = it?.resumeEligibility ?? "eligible";
              },
              getLatestCheckpoint: () => l.getLatestCheckpoint()
            };
            te[Symbol.dispose]();
            const Le = 5e3;
            let qe;
            const Ue = () => {
                qe = setTimeout(() => {
                  ee.write(new $qe({
                    message: {
                      case: "clientHeartbeat",
                      value: new zel()
                    }
                  })).then(() => G.onClientSentHeartbeat(), () => {}), Ue();
                }, Le);
              },
              Pe = () => {
                qe !== void 0 && (clearTimeout(qe), qe = void 0);
              };
            Ue();
            try {
              let Oe;
              if (n.action.case === "shellCommandAction" && n.action.value.execId) {
                const Tt = n.action.value,
                  Gt = new B$e({
                    command: Tt.shellCommand?.command || "",
                    parsingResult: new uBt(),
                    skipApproval: !0
                  }),
                  Ft = s.get(Uzt).execute(t, Gt, {
                    execId: Tt.execId
                  }),
                  Wt = new Mtl(Ce, r, new NIn(ee, nn => new $qe({
                    message: {
                      case: "interactionResponse",
                      value: nn
                    }
                  })), G);
                Oe = {
                  run: async nn => {
                    await Promise.all([W.track("handleShellStream", kDk(nn, Ft, r)), W.track("interactionController", Wt.run(nn))]);
                  }
                };
              } else {
                const Tt = new Mtl(Ce, r, new NIn(ee, Gt => new $qe({
                  message: {
                    case: "interactionResponse",
                    value: Gt
                  }
                })), G);
                Oe = {
                  run: async Gt => {
                    await W.track("interactionController", Tt.run(Gt));
                  }
                };
              }
              ie !== void 0 && (await Promise.race([ie, Fe.catch(() => {})]));
              const Je = new NIn(ee, Tt => {
                  if (gz(Tt, m6e)) return new $qe({
                    message: {
                      case: "execClientMessage",
                      value: Tt
                    }
                  });
                  if (gz(Tt, Eve)) return new $qe({
                    message: {
                      case: "execClientControlMessage",
                      value: Tt
                    }
                  });
                  throw new Error(`Unknown exec message (type: ${gz(Tt) ? Tt.getType().typeName : typeof Tt})`);
                }),
                it = new Ptl(De, Je, j),
                rt = new BKm(Me, new NIn(ee, Tt => new $qe({
                  message: {
                    case: "kvClientMessage",
                    value: Tt
                  }
                })), o, {
                  beforeGetBlob: async (Tt, Gt) => o.persistForRemoteRead(Tt, Gt)
                }),
                Ke = new $Zm(Re, $e, t);
              let nt, ze;
              const ht = {
                promise: new Promise((Tt, Gt) => {
                  nt = Tt, ze = Gt;
                }),
                resolve: nt,
                reject: ze
              };
              N.canceled ? (ht.resolve(), Ce.close()) : N.signal.addEventListener("abort", () => {
                ht.resolve(), Ce.close();
              }, {
                once: !0
              }), it.run(N).then(ht.resolve).catch(ht.reject);
              const xe = Promise.allSettled([W.track("streamSplitter", Fe.finally(() => {
                Pe(), a.close(), Je.close();
              })), W.track("execHandler", ht.promise), Oe.run(t), W.track("checkpointController", Ke.run()), W.track("kvHandler", rt.run(t)), W.track("conversationActionManager", a.run(t, {
                write: async Tt => {
                  await mif({
                    ctx: t,
                    action: Tt,
                    resources: s,
                    blobStore: o,
                    options: u,
                    source: "queued_action"
                  }), await ee.write(new $qe({
                    message: {
                      case: "conversationAction",
                      value: Tt
                    }
                  }));
                }
              }))]);
              let lt, He;
              const tt = {
                promise: new Promise((Tt, Gt) => {
                  lt = Tt, He = Gt;
                }),
                resolve: lt,
                reject: He
              };
              xe.then(tt.resolve).catch(tt.reject), t.canceled ? tt.reject(new IS("User aborted request")) : t.signal.addEventListener("abort", () => tt.reject(new IS("User aborted request")), {
                once: !0
              });
              const ot = () => {
                if (t.signal.aborted) {
                  H();
                  return;
                }
                dDk({
                  done: Fe,
                  lingerMs: u.softCancelLingerMs
                }).then(Tt => {
                  _Pe.info(t, "Soft-cancel transport linger finished", {
                    outcome: Tt,
                    requestId: d
                  }), H();
                });
              };
              N.canceled ? (ot(), tt.reject(new IS("User aborted request"))) : N.signal.addEventListener("abort", () => {
                ot(), tt.reject(new IS("User aborted request"));
              }, {
                once: !0
              });
              const gt = await tt.promise,
                pt = gt[0],
                mt = gt[1],
                bt = gt[3],
                It = Tt => Tt.reason instanceof Error ? `${Tt.reason.name}: ${Tt.reason.message}` : String(Tt.reason);
              if (bt.status === "rejected") throw new mX("Checkpoint persistence failed", {
                cause: bt.reason instanceof Error ? bt.reason : void 0,
                requestId: d,
                displayInfo: {
                  title: "Checkpoint persistence failed",
                  detail: It(bt),
                  isRetryable: !1
                }
              });
              const Et = we === "ineligible_terminal_turn";
              if (Et) {
                const Tt = {
                  ...(pt.status === "rejected" ? {
                    streamSplitter: It(pt)
                  } : {}),
                  ...(mt.status === "rejected" ? {
                    execHandler: It(mt)
                  } : {})
                };
                Object.keys(Tt).length > 0 && _Pe.debug(t, "Ignoring handler errors after terminal checkpoint", Tt);
              }
              if (pt.status === "rejected" && !Et) throw pt.reason;
              if (mt.status === "rejected" && !Et) throw mt.reason;
              N.canceled || (await this.processUnprocessedMessages(T, a, $e, i, r, s, o, c, u, d, h, p, f, G, g, _));
            } finally {
              Pe(), Y && (Y[Symbol.dispose](), Y = void 0);
            }
          } catch (T) {
            var k = T,
              w = !0;
          } finally {
            Yxe(S, k, w);
          }
        }
        async processUnprocessedMessages(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
          if (!e.hasUnprocessedMessages()) return;
          const _ = e.getUnprocessedUserMessages(),
            b = n.getLatestCheckpoint();
          if (!b || _.length === 0) return;
          const y = _[0];
          e.markMessageAsProcessed(y), e.resetStream(), p[Symbol.dispose]();
          const S = n.getLatestCheckpoint();
          try {
            await this.runInternal(t, b, new FI({
              action: {
                case: "userMessageAction",
                value: new h6e({
                  userMessage: y
                })
              }
            }), i, r, s, o, e, n, a, l, c, u, d, h, f, g, 0, "agent.request.queuedMessage");
          } catch (k) {
            const w = n.getLatestCheckpoint();
            throw S === w && e.requeueMessage(y), k;
          }
        }
      };
    }
  });
function IDk(t) {
  return xDk({
    host: t.before,
    renderer: t.after,
    includeUnknownFields: !0,
    countUnknownFieldsDeep: !1,
    policy: "durable"
  });
}
function xDk(t) {
  const {
      host: e,
      renderer: n,
      includeUnknownFields: i,
      countUnknownFieldsDeep: r,
      policy: s
    } = t,
    o = [],
    a = e,
    l = n,
    c = {
      hostCount: 0,
      rendererCount: 0,
      equal: !0
    };
  for (const _ of mg.fields.list()) {
    if (Wis({
      messageTypeName: mg.typeName,
      fieldName: _.localName,
      policy: s
    })) continue;
    const b = a[_.localName],
      y = l[_.localName],
      S = wxn({
        host: b,
        renderer: y,
        policy: s
      });
    S.knownFieldsEqual || o.push({
      field: _.localName,
      shape: ADk(_),
      hostCount: yif(b, _),
      rendererCount: yif(y, _)
    }), c.hostCount += S.changedHostUnknownCount, c.rendererCount += S.changedRendererUnknownCount, c.equal &&= S.unknownFieldsEqual;
  }
  const u = oEi(e),
    d = oEi(n);
  wxn({
    host: u,
    renderer: d,
    policy: "full"
  }).knownFieldsEqual || (c.hostCount += u.length, c.rendererCount += d.length, c.equal = !1);
  const p = r ? Gis(e) : c.hostCount,
    f = r ? Gis(n) : c.rendererCount,
    g = r ? p > 0 || f > 0 : !c.equal;
  return i && g && o.push({
    field: "unknownFields",
    shape: "unknown",
    hostCount: p,
    rendererCount: f
  }), o;
}
function wxn(t) {
  const {
    host: e,
    renderer: n,
    policy: i
  } = t;
  if (Object.is(e, n)) return {
    knownFieldsEqual: !0,
    changedHostUnknownCount: 0,
    changedRendererUnknownCount: 0,
    unknownFieldsEqual: !0
  };
  if (e instanceof Uint8Array || n instanceof Uint8Array) return {
    knownFieldsEqual: e instanceof Uint8Array && n instanceof Uint8Array && RDk(e, n),
    changedHostUnknownCount: 0,
    changedRendererUnknownCount: 0,
    unknownFieldsEqual: !0
  };
  if (Array.isArray(e) || Array.isArray(n)) {
    const u = Array.isArray(e) ? e : [],
      d = Array.isArray(n) ? n : [],
      h = {
        knownFieldsEqual: Array.isArray(e) && Array.isArray(n) && u.length === d.length,
        changedHostUnknownCount: 0,
        changedRendererUnknownCount: 0,
        unknownFieldsEqual: !0
      },
      p = Math.max(u.length, d.length);
    for (let f = 0; f < p; f++) Htl({
      target: h,
      nested: wxn({
        host: u[f],
        renderer: d[f],
        policy: i
      })
    });
    return h;
  }
  if (gz(e) || gz(n)) {
    if (!gz(e) || !gz(n) || e.getType().typeName !== n.getType().typeName) {
      const y = sEi(e, i),
        S = sEi(n, i);
      return {
        knownFieldsEqual: !1,
        changedHostUnknownCount: y,
        changedRendererUnknownCount: S,
        unknownFieldsEqual: y === 0 && S === 0
      };
    }
    const u = Object.entries(e).filter(([y, S]) => S !== void 0 && !Wis({
        messageTypeName: e.getType().typeName,
        fieldName: y,
        policy: i
      })),
      d = Object.entries(n).filter(([y, S]) => S !== void 0 && !Wis({
        messageTypeName: n.getType().typeName,
        fieldName: y,
        policy: i
      })),
      h = {
        knownFieldsEqual: u.length === d.length,
        changedHostUnknownCount: 0,
        changedRendererUnknownCount: 0,
        unknownFieldsEqual: !0
      },
      p = oEi(e),
      f = oEi(n);
    wxn({
      host: p,
      renderer: f,
      policy: "full"
    }).knownFieldsEqual || (h.changedHostUnknownCount += p.length, h.changedRendererUnknownCount += f.length, h.unknownFieldsEqual = !1);
    const g = n,
      _ = new Set([...u.map(([y]) => y), ...d.map(([y]) => y)]),
      b = e;
    for (const y of _) Htl({
      target: h,
      nested: wxn({
        host: b[y],
        renderer: g[y],
        policy: i
      })
    });
    return h;
  }
  if (typeof e != "object" || e === null || typeof n != "object" || n === null) return {
    knownFieldsEqual: !1,
    changedHostUnknownCount: 0,
    changedRendererUnknownCount: 0,
    unknownFieldsEqual: !0
  };
  const r = e,
    s = n,
    o = Object.keys(r),
    a = Object.keys(s),
    l = {
      knownFieldsEqual: o.length === a.length,
      changedHostUnknownCount: 0,
      changedRendererUnknownCount: 0,
      unknownFieldsEqual: !0
    },
    c = new Set([...o, ...a]);
  for (const u of c) Htl({
    target: l,
    nested: wxn({
      host: r[u],
      renderer: s[u],
      policy: i
    })
  });
  return l;
}
function Htl(t) {
  const {
    target: e,
    nested: n
  } = t;
  e.knownFieldsEqual &&= n.knownFieldsEqual, e.changedHostUnknownCount += n.changedHostUnknownCount, e.changedRendererUnknownCount += n.changedRendererUnknownCount, e.unknownFieldsEqual &&= n.unknownFieldsEqual;
}
function Wis(t) {
  const {
    messageTypeName: e,
    fieldName: n,
    policy: i
  } = t;
  return i === "full" ? !1 : e === "agent.v1.ConversationTokenDetails" ? n === "breakdown" || n === "promptContextUsageTree" : i === "durable" && e === mg.typeName && n === "turnTimings";
}
function sEi(t, e) {
  if (gz(t)) {
    let n = oEi(t).length;
    for (const [i, r] of Object.entries(t)) Wis({
      messageTypeName: t.getType().typeName,
      fieldName: i,
      policy: e
    }) || (n += sEi(r, e));
    return n;
  }
  return t instanceof Uint8Array ? 0 : Array.isArray(t) ? t.reduce((n, i) => n + sEi(i, e), 0) : typeof t == "object" && t !== null ? Object.values(t).reduce((n, i) => n + sEi(i, e), 0) : 0;
}
function ADk(t) {
  return t.kind === "map" ? "map" : t.repeated ? "repeated" : t.kind;
}
function yif(t, e) {
  return t === void 0 ? 0 : e.repeated ? Array.isArray(t) ? t.length : 0 : e.kind === "map" ? typeof t == "object" && t !== null ? Object.keys(t).length : 0 : 1;
}
function Gis(t) {
  return t instanceof Uint8Array || t === null ? 0 : gz(t) ? t.getType().runtime.bin.listUnknownFields(t).length + Object.values(t).reduce((e, n) => e + Gis(n), 0) : Array.isArray(t) || typeof t == "object" ? Object.values(t).reduce((e, n) => e + Gis(n), 0) : 0;
}
function oEi(t) {
  return t.getType().runtime.bin.listUnknownFields(t);
}
function RDk(t, e) {
  if (t.byteLength !== e.byteLength) return !1;
  for (let n = 0; n < t.byteLength; n++) if (t[n] !== e[n]) return !1;
  return !0;
}