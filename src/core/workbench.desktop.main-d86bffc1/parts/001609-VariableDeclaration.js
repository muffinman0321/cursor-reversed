var PXi,
  wuh,
  Abe,
  Cuh,
  Tuh,
  eyo,
  tyo,
  Euh = W({
    "connect.ts"() {
      "use strict";

      I(), YD(), _Z(), E1(), Np(), Md(), _7e(), uZ(), lte(), Il(), yi(), fm(), Hi_(), Bsh(), TXi(), AVt(), Clh(), Ilh(), ir_(), Plh(), Blh(), Qlh(), Jlh(), Tr_(), muh(), Kbo(), vuh(), Jbo(), Jbo(), PXi = b8(Symbol("agentStreamMetadata"), void 0), wuh = $q("@anysphere/agent-client:abort"), Abe = $q("@anysphere/agent-client:retry"), Cuh = $q("@anysphere/agent-client:request-context-blob"), Tuh = e => {
        const t = typeof e?.abortReasonName == "string" ? e.abortReasonName : void 0,
          n = typeof e?.abortReasonMessage == "string" ? e.abortReasonMessage : void 0;
        if (!(t === void 0 && n === void 0)) return {
          abortReasonName: t,
          abortReasonMessage: n
        };
      }, eyo = e => {
        const t = [];
        switch (t.push(e.message.case), e.message.case) {
          case "conversationAction":
            t.push(e.message.value.action.case);
            break;
          case "execClientMessage":
            t.push(e.message.value.message.case);
            break;
          case "execClientControlMessage":
            t.push(e.message.value.message.case);
            break;
          case "kvClientMessage":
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
                break;
            }
            break;
          case "interactionQuery":
            t.push(e.message.value.query.case);
            break;
          case "execServerMessage":
            t.push(e.message.value.message.case);
            break;
          case "execServerControlMessage":
            t.push(e.message.value.message.case);
            break;
        }
        return t.filter(n => n !== void 0).join(":");
      }, tyo = class {
        constructor(e, t, n = {}) {
          this.client = e, this.endpointUrl = t, this.options = n, this.hasStartedStream = !1;
        }
        async run(e, t, n, i, r, s, o, a, c, l, u) {
          var h = [];
          try {
            if (u.maxSteps !== void 0) throw new plh(u.maxSteps);
            const f = new Dlh(o),
              v = u.generationUUID ?? Yzd(),
              b = new Rah(),
              y = dn_(r, b),
              w = {
                sources: [],
                abortReasonName: void 0,
                abortReasonMessage: void 0
              },
              E = D => {
                const L = Vi_(D),
                  O = w.sources.includes("stall_detector") || L?.stallAborted === !0,
                  F = _r_(w.sources),
                  H = Ur_(D),
                  B = H.underlyingConnectError;
                return {
                  relayed: L,
                  stallAborted: O,
                  abortOrigin: F === "none" && O ? "stall_detector" : F,
                  reading: L === void 0 ? {
                    errorName: H.errorName,
                    connectCode: B?.code,
                    connectCodeName: B?.codeName,
                    connectCause: B?.cause,
                    abortSources: [...w.sources],
                    abortReasonName: w.abortReasonName,
                    ...(B === void 0 ? {} : {
                      underlyingConnectError: B
                    })
                  } : {
                    errorName: L.errorName,
                    connectCode: L.connectCode,
                    connectCodeName: L.connectCodeName,
                    connectCause: L.connectCause,
                    ...(nuh(L.loop) ? {
                      loop: L.loop
                    } : {}),
                    ...(L.transportMode === void 0 ? {} : {
                      transportMode: L.transportMode
                    })
                  }
                };
              };
            let x = 0,
              A = 0;
            try {
              u.onNetworkPhaseStart?.();
            } catch (D) {
              Abe.warn(e, "onNetworkPhaseStart callback failed", {
                error: String(D)
              });
            }
            const M = YJ(h, qv(e.withName("networkPhase")));
            e = M.ctx, await Bzv(M.span, () => Pr_({
              ctx: e,
              state: t,
              action: n,
              checkpointHandler: c,
              runOptions: u,
              requestId: v,
              loop: this.options.loop ?? "nal",
              notifyInitialResume: !0,
              logging: {
                ...(this.options.retryLogging ?? {
                  tag: "nal_agent_retries",
                  includeErrorObjects: !0
                }),
                diagnostics: D => {
                  const {
                    stallAborted: L,
                    abortOrigin: O,
                    reading: F
                  } = E(D);
                  return {
                    stallAborted: L,
                    abortOrigin: O,
                    ...Dr_(F)
                  };
                }
              },
              cancellation: {
                toCancelledError: () => new vb("Request cancelled")
              },
              hooks: {
                beginAttempt: () => {
                  w.sources = [], w.abortReasonName = void 0, w.abortReasonMessage = void 0, A = ++x;
                },
                runAttempt: async ({
                  state: D,
                  action: L,
                  checkpointHandler: O,
                  attempt: F,
                  attemptRequestId: H,
                  notifyConnected: B,
                  notifyApplicationProgress: G
                }) => {
                  const j = Or_(y, A, () => x);
                  await this.runInternal(e, D, L, i, j, s, f, a, O, l, u, H, v, b, w, B, G, F);
                },
                classify: (D, L) => {
                  const {
                      abortOrigin: O,
                      relayed: F
                    } = E(D),
                    H = kr_(D, br_(u, L), {
                      ...L,
                      retriesEnabled: u.enableAgentRetries ?? !1,
                      abortOrigin: O
                    }),
                    B = F?.transportFailureKind;
                  return Ulh(B) ? {
                    ...H,
                    transportFailureKind: B
                  } : H;
                },
                buildNonRetriedErrorInfo: D => ({
                  ...D,
                  enableAgentRetries: u.enableAgentRetries ?? !1,
                  stallAborted: E(D.error).stallAborted,
                  abortSources: [...w.sources],
                  abortReasonName: w.abortReasonName,
                  abortReasonMessage: w.abortReasonMessage
                }),
                reconnectTrigger: (D, L, O) => {
                  const {
                      relayed: F,
                      stallAborted: H,
                      reading: B
                    } = E(D),
                    G = D instanceof Foe ? D : Pbo(D, {
                      requestId: O.failedAttemptRequestId
                    });
                  return {
                    errorClass: F?.errorName ?? G.name,
                    connectCode: B.connectCode,
                    connectCodeName: B.connectCodeName,
                    errorCode: G.displayInfo?.errorCode,
                    countAsServerError: L.countAsServerError,
                    countAsTransportError: L.countAsTransportError,
                    stallAborted: H,
                    originatingRequestId: O.originalRequestId,
                    attemptRequestId: O.failedAttemptRequestId,
                    ...(B.transportMode === void 0 ? {} : {
                      transportMode: B.transportMode
                    }),
                    endpointUrl: this.endpointUrl
                  };
                },
                onRetryCommitted: () => a.reopen()
              }
            }));
          } catch (f) {
            var p = f,
              g = !0;
          } finally {
            kfe(h, p, g);
          }
        }
        async runInternal(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w = "agent.request.attempt") {
          var E = [];
          try {
            const M = e;
            e = this.options.prepareAttemptContext?.(e, {
              attempt: y,
              attemptRequestId: h,
              originalRequestId: p,
              runOptions: u
            }) ?? e;
            const D = YJ(E, qv(e.withName(w)));
            D.span.setAttribute("agent.attempt", y), D.span.setAttribute("agent.request_id", h), D.span.setAttribute("agent.original_request_id", p), e = D.ctx, e = Qmo(e, "agent.request_id", h), e = Qmo(e, "agent.original_request_id", p), e = e.with(PXi, {
              requestId: h,
              rootParentRequestId: u.rootParentRequestId,
              modelDetails: i
            });
            const L = new Set(f.sources);
            let O = f.abortReasonName !== void 0 || f.abortReasonMessage !== void 0;
            const F = (ht, Ot) => {
              if (L.has(ht)) return;
              L.add(ht), f.sources = [...L];
              const Tt = Tuh(Ot);
              !O && Tt !== void 0 && (O = !0, f.abortReasonName = Tt.abortReasonName, f.abortReasonMessage = Tt.abortReasonMessage), wuh.error(e, "Agent client stream abort", new Error(ht), {
                abortSource: ht,
                requestId: h,
                conversationId: u.conversationId,
                ...(Ot ?? {})
              });
            };
            if (!e.signal.aborted) e.signal.addEventListener("abort", () => {
              const ht = e.signal.reason;
              F("ctx_signal_abort", dKi(ht));
            }, {
              once: !0
            });else {
              const ht = e.signal.reason;
              F("ctx_signal_abort", dKi(ht));
            }
            const [H, B] = e.withCancel();
            if (!a.signal?.aborted) a.signal?.addEventListener("abort", () => {
              const ht = a.signal?.reason;
              F("conversation_action_abort", dKi(ht)), B();
            }, {
              once: !0
            });else {
              const ht = a.signal?.reason;
              F("conversation_action_abort", dKi(ht)), B();
            }
            if (e.canceled || H.canceled) {
              const ht = {
                ctxCanceled: e.canceled,
                softCancel: H.canceled
              };
              throw F("pre_run_cancel", ht), new vb("User aborted request");
            }
            const G = qv(e.withName("createControlledExecManager")),
              j = oXi.fromResources(s);
            G[Symbol.dispose]();
            const [q, z] = e.withCancel(),
              Y = new huh(),
              {
                failThresholdMs: Z,
                advisoryThresholdMs: X
              } = Er_(u.stallDetectorConfig, {
                isRunningInTest: u.isRunningInTest
              }),
              K = YJ(E, new puh(q, {
                thresholdMs: Z,
                advisoryThresholdMs: X,
                loop: this.options.loop,
                onStall: () => {
                  F("stall_detector", {
                    thresholdMs: Z,
                    advisoryThresholdMs: X
                  }), z();
                },
                onStallCallback: u.onStall,
                handlerTracker: Y
              }));
            let Q, te;
            const ee = KFn(),
              ne = new Ojt(ee, ht => (K.reset("outbound_write", eyo(ht)), ht)),
              oe = YJ(E, qv(e.withName("writeInitialRequest")));
            let ce;
            const le = wr_(l),
              ue = u.requestContextBlobTransportMode ?? "legacy",
              de = y === 0 && n.action.case === "userMessageAction" && t.turns.length === 0,
              pe = ue === "ref_only" && de ? "dual" : ue,
              [, fe] = await Promise.all([Suh({
                ctx: e,
                action: n,
                resources: s,
                blobStore: o,
                options: u,
                source: "run_request",
                transportMode: pe,
                notifyBytes: y === 0
              }), u.mintLlmGatewayCredential === void 0 ? Promise.resolve(void 0) : nr_(u.mintLlmGatewayCredential, {
                signal: H.signal,
                isCanceled: () => H.canceled,
                requestId: h
              })]),
              me = {
                action: n,
                headers: u.headers ?? {}
              },
              Ce = this.options.decorateAttempt?.(me, u) ?? me,
              ye = new Leo({
                conversationState: t,
                action: Ce.action,
                modelDetails: i,
                requestedModel: u.requestedModel,
                clientLlmGatewayCredential: fe,
                mcpTools: le,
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
                runId: p,
                nextInteractionQueryId: g.peekNext()
              });
            if (ce = ne.write(new ZLe({
              message: {
                case: "runRequest",
                value: ye
              }
            })), H.canceled) {
              const ht = {
                ctxCanceled: e.canceled,
                softCancel: H.canceled
              };
              throw F("post_write_cancel", ht), oe[Symbol.dispose](), new vb("User aborted request");
            }
            const ke = {
              ...Ce.headers,
              "x-request-id": h,
              "x-original-request-id": p,
              ...Fi_(u),
              ...Bi_()
            };
            Q = qv(e.withName("handshakeEstablishment")), Q.span.setAttribute("handshake.firstStreamOnClient", !this.hasStartedStream), this.hasStartedStream = !0;
            const Re = Zbo(e)?.startTransportRun(),
              Ne = Re === void 0 ? Q.ctx : guh(Q.ctx, Re),
              Ke = Re === void 0 ? ee : Ir_(ee, () => Re.markFirstRequestSent()),
              qe = this.client.run(Ne, Ke, {
                signal: q.signal,
                headers: ke,
                onHeader: u.onHeader,
                onNetworkStarted: () => {
                  te === void 0 && (te = performance.now());
                }
              }),
              je = performance.now(),
              it = ht => {
                Q && (Q.span.setAttribute("handshake.firstMessageHeartbeat", ht), te !== void 0 && Q.span.setAttribute("handshake.preNetworkMs", te - je), Q[Symbol.dispose](), Q = void 0), v();
                const Ot = performance.now();
                u.onFirstMessage?.(Ot - je), te !== void 0 && u.onFirstMessageNetwork?.(Ot - te);
              },
              Ge = () => {
                b(), u.onFirstNonHeartbeatResponse?.(performance.now() - je, y);
              },
              Xe = u.onTtftBreakdown ? ht => {
                u.onTtftBreakdown(ht, y);
              } : void 0,
              {
                interactionStream: Be,
                execStream: dt,
                checkpointStream: et,
                kvStream: Qe,
                done: lt
              } = Lr_(e, qe, K, it, H.signal, e.signal, Ge, Xe);
            let xe;
            const rt = {
              handleCheckpoint: async (ht, Ot, Tt) => {
                await c.handleCheckpoint(ht, Ot, Tt), xe = Tt?.resumeEligibility ?? "eligible";
              },
              getLatestCheckpoint: () => c.getLatestCheckpoint()
            };
            oe[Symbol.dispose]();
            const Ue = 5e3;
            let mt;
            const at = () => {
                mt = setTimeout(() => {
                  ne.write(new ZLe({
                    message: {
                      case: "clientHeartbeat",
                      value: new dbo()
                    }
                  })).then(() => K.onClientSentHeartbeat(), () => {}), at();
                }, Ue);
              },
              Je = () => {
                mt !== void 0 && (clearTimeout(mt), mt = void 0);
              };
            at();
            try {
              let ht;
              if (n.action.case === "shellCommandAction" && n.action.value.execId) {
                const Ln = n.action.value,
                  Ni = new qUe({
                    command: Ln.shellCommand?.command || "",
                    parsingResult: new fkt(),
                    skipApproval: !0
                  }),
                  Qn = s.get(d0t).execute(e, Ni, {
                    execId: Ln.execId
                  }),
                  Bn = new qbo(Be, r, new Ojt(ne, Ti => new ZLe({
                    message: {
                      case: "interactionResponse",
                      value: Ti
                    }
                  })), K);
                ht = {
                  run: async Ti => {
                    await Promise.all([Y.track("handleShellStream", Nr_(Ti, Qn, r)), Y.track("interactionController", Bn.run(Ti))]);
                  }
                };
              } else {
                const Ln = new qbo(Be, r, new Ojt(ne, Ni => new ZLe({
                  message: {
                    case: "interactionResponse",
                    value: Ni
                  }
                })), K);
                ht = {
                  run: async Ni => {
                    await Y.track("interactionController", Ln.run(Ni));
                  }
                };
              }
              ce !== void 0 && (await Promise.race([ce, lt.catch(() => {})]));
              const Ot = new Ojt(ne, Ln => {
                  if (zU(Ln, cTe)) return new ZLe({
                    message: {
                      case: "execClientMessage",
                      value: Ln
                    }
                  });
                  if (zU(Ln, Ioe)) return new ZLe({
                    message: {
                      case: "execClientControlMessage",
                      value: Ln
                    }
                  });
                  throw new Error(`Unknown exec message (type: ${zU(Ln) ? Ln.getType().typeName : typeof Ln})`);
                }),
                Tt = new Vbo(dt, Ot, j),
                Wt = new aQd(Qe, new Ojt(ne, Ln => new ZLe({
                  message: {
                    case: "kvClientMessage",
                    value: Ln
                  }
                })), o, {
                  beforeGetBlob: async (Ln, Ni) => o.persistForRemoteRead(Ln, Ni)
                }),
                Ht = new Fsh(et, rt, e);
              let Pt, Kt;
              const st = {
                promise: new Promise((Ln, Ni) => {
                  Pt = Ln, Kt = Ni;
                }),
                resolve: Pt,
                reject: Kt
              };
              H.canceled ? (st.resolve(), Be.close()) : H.signal.addEventListener("abort", () => {
                st.resolve(), Be.close();
              }, {
                once: !0
              }), Tt.run(H).then(st.resolve).catch(st.reject);
              const tt = Promise.allSettled([Y.track("streamSplitter", lt.finally(() => {
                Je(), a.close(), Ot.close();
              })), Y.track("execHandler", st.promise), ht.run(e), Y.track("checkpointController", Ht.run()), Y.track("kvHandler", Wt.run(e)), Y.track("conversationActionManager", a.run(e, {
                write: async Ln => {
                  await Suh({
                    ctx: e,
                    action: Ln,
                    resources: s,
                    blobStore: o,
                    options: u,
                    source: "queued_action"
                  }), await ne.write(new ZLe({
                    message: {
                      case: "conversationAction",
                      value: Ln
                    }
                  }));
                }
              }))]);
              let St, kt;
              const Bt = {
                promise: new Promise((Ln, Ni) => {
                  St = Ln, kt = Ni;
                }),
                resolve: St,
                reject: kt
              };
              tt.then(Bt.resolve).catch(Bt.reject), e.canceled ? Bt.reject(new vb("User aborted request")) : e.signal.addEventListener("abort", () => Bt.reject(new vb("User aborted request")), {
                once: !0
              });
              const Xt = () => {
                if (e.signal.aborted) {
                  z();
                  return;
                }
                Cr_({
                  done: lt,
                  lingerMs: u.softCancelLingerMs
                }).then(Ln => {
                  Abe.info(e, "Soft-cancel transport linger finished", {
                    outcome: Ln,
                    requestId: h
                  }), z();
                });
              };
              H.canceled ? (Xt(), Bt.reject(new vb("User aborted request"))) : H.signal.addEventListener("abort", () => {
                Xt(), Bt.reject(new vb("User aborted request"));
              }, {
                once: !0
              });
              const tn = await Bt.promise,
                ln = tn[0],
                an = tn[1],
                pn = tn[3],
                In = Ln => Ln.reason instanceof Error ? `${Ln.reason.name}: ${Ln.reason.message}` : String(Ln.reason);
              if (pn.status === "rejected") throw new nH("Checkpoint persistence failed", {
                cause: pn.reason instanceof Error ? pn.reason : void 0,
                requestId: h,
                displayInfo: {
                  title: "Checkpoint persistence failed",
                  detail: In(pn),
                  isRetryable: !1
                }
              });
              const Nn = xe === "ineligible_terminal_turn";
              if (Nn) {
                const Ln = {
                  ...(ln.status === "rejected" ? {
                    streamSplitter: In(ln)
                  } : {}),
                  ...(an.status === "rejected" ? {
                    execHandler: In(an)
                  } : {})
                };
                Object.keys(Ln).length > 0 && Abe.debug(e, "Ignoring handler errors after terminal checkpoint", Ln);
              }
              if (ln.status === "rejected" && !Nn) throw ln.reason;
              if (an.status === "rejected" && !Nn) throw an.reason;
              H.canceled || (await this.processUnprocessedMessages(M, a, rt, i, r, s, o, l, u, h, p, g, f, K, v, b));
            } finally {
              Je(), Q && (Q[Symbol.dispose](), Q = void 0);
            }
          } catch (M) {
            var x = M,
              A = !0;
          } finally {
            kfe(E, x, A);
          }
        }
        async processUnprocessedMessages(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
          if (!t.hasUnprocessedMessages()) return;
          const b = t.getUnprocessedUserMessages(),
            y = n.getLatestCheckpoint();
          if (!y || b.length === 0) return;
          const w = b[0];
          t.markMessageAsProcessed(w), t.resetStream(), g[Symbol.dispose]();
          const E = n.getLatestCheckpoint();
          try {
            await this.runInternal(e, y, new T1({
              action: {
                case: "userMessageAction",
                value: new CLe({
                  userMessage: w
                })
              }
            }), i, r, s, o, t, n, a, c, l, u, h, p, f, v, 0, "agent.request.queuedMessage");
          } catch (x) {
            const A = n.getLatestCheckpoint();
            throw E === A && t.requeueMessage(w), x;
          }
        }
      };
    }
  });
function $r_(e) {
  return Hr_({
    host: e.before,
    renderer: e.after,
    includeUnknownFields: !0,
    countUnknownFieldsDeep: !1,
    policy: "durable"
  });
}
function Hr_(e) {
  const {
      host: t,
      renderer: n,
      includeUnknownFields: i,
      countUnknownFieldsDeep: r,
      policy: s
    } = e,
    o = [],
    a = t,
    c = n,
    l = {
      hostCount: 0,
      rendererCount: 0,
      equal: !0
    };
  for (const b of ig.fields.list()) {
    if (LXi({
      messageTypeName: ig.typeName,
      fieldName: b.localName,
      policy: s
    })) continue;
    const y = a[b.localName],
      w = c[b.localName],
      E = MVt({
        host: y,
        renderer: w,
        policy: s
      });
    E.knownFieldsEqual || o.push({
      field: b.localName,
      shape: Wr_(b),
      hostCount: Iuh(y, b),
      rendererCount: Iuh(w, b)
    }), l.hostCount += E.changedHostUnknownCount, l.rendererCount += E.changedRendererUnknownCount, l.equal &&= E.unknownFieldsEqual;
  }
  const u = B3n(t),
    h = B3n(n);
  MVt({
    host: u,
    renderer: h,
    policy: "full"
  }).knownFieldsEqual || (l.hostCount += u.length, l.rendererCount += h.length, l.equal = !1);
  const g = r ? NXi(t) : l.hostCount,
    f = r ? NXi(n) : l.rendererCount,
    v = r ? g > 0 || f > 0 : !l.equal;
  return i && v && o.push({
    field: "unknownFields",
    shape: "unknown",
    hostCount: g,
    rendererCount: f
  }), o;
}
function MVt(e) {
  const {
    host: t,
    renderer: n,
    policy: i
  } = e;
  if (Object.is(t, n)) return {
    knownFieldsEqual: !0,
    changedHostUnknownCount: 0,
    changedRendererUnknownCount: 0,
    unknownFieldsEqual: !0
  };
  if (t instanceof Uint8Array || n instanceof Uint8Array) return {
    knownFieldsEqual: t instanceof Uint8Array && n instanceof Uint8Array && Gr_(t, n),
    changedHostUnknownCount: 0,
    changedRendererUnknownCount: 0,
    unknownFieldsEqual: !0
  };
  if (Array.isArray(t) || Array.isArray(n)) {
    const u = Array.isArray(t) ? t : [],
      h = Array.isArray(n) ? n : [],
      p = {
        knownFieldsEqual: Array.isArray(t) && Array.isArray(n) && u.length === h.length,
        changedHostUnknownCount: 0,
        changedRendererUnknownCount: 0,
        unknownFieldsEqual: !0
      },
      g = Math.max(u.length, h.length);
    for (let f = 0; f < g; f++) nyo({
      target: p,
      nested: MVt({
        host: u[f],
        renderer: h[f],
        policy: i
      })
    });
    return p;
  }
  if (zU(t) || zU(n)) {
    if (!zU(t) || !zU(n) || t.getType().typeName !== n.getType().typeName) {
      const w = F3n(t, i),
        E = F3n(n, i);
      return {
        knownFieldsEqual: !1,
        changedHostUnknownCount: w,
        changedRendererUnknownCount: E,
        unknownFieldsEqual: w === 0 && E === 0
      };
    }
    const u = Object.entries(t).filter(([w, E]) => E !== void 0 && !LXi({
        messageTypeName: t.getType().typeName,
        fieldName: w,
        policy: i
      })),
      h = Object.entries(n).filter(([w, E]) => E !== void 0 && !LXi({
        messageTypeName: n.getType().typeName,
        fieldName: w,
        policy: i
      })),
      p = {
        knownFieldsEqual: u.length === h.length,
        changedHostUnknownCount: 0,
        changedRendererUnknownCount: 0,
        unknownFieldsEqual: !0
      },
      g = B3n(t),
      f = B3n(n);
    MVt({
      host: g,
      renderer: f,
      policy: "full"
    }).knownFieldsEqual || (p.changedHostUnknownCount += g.length, p.changedRendererUnknownCount += f.length, p.unknownFieldsEqual = !1);
    const v = n,
      b = new Set([...u.map(([w]) => w), ...h.map(([w]) => w)]),
      y = t;
    for (const w of b) nyo({
      target: p,
      nested: MVt({
        host: y[w],
        renderer: v[w],
        policy: i
      })
    });
    return p;
  }
  if (typeof t != "object" || t === null || typeof n != "object" || n === null) return {
    knownFieldsEqual: !1,
    changedHostUnknownCount: 0,
    changedRendererUnknownCount: 0,
    unknownFieldsEqual: !0
  };
  const r = t,
    s = n,
    o = Object.keys(r),
    a = Object.keys(s),
    c = {
      knownFieldsEqual: o.length === a.length,
      changedHostUnknownCount: 0,
      changedRendererUnknownCount: 0,
      unknownFieldsEqual: !0
    },
    l = new Set([...o, ...a]);
  for (const u of l) nyo({
    target: c,
    nested: MVt({
      host: r[u],
      renderer: s[u],
      policy: i
    })
  });
  return c;
}
function nyo(e) {
  const {
    target: t,
    nested: n
  } = e;
  t.knownFieldsEqual &&= n.knownFieldsEqual, t.changedHostUnknownCount += n.changedHostUnknownCount, t.changedRendererUnknownCount += n.changedRendererUnknownCount, t.unknownFieldsEqual &&= n.unknownFieldsEqual;
}
function LXi(e) {
  const {
    messageTypeName: t,
    fieldName: n,
    policy: i
  } = e;
  return i === "full" ? !1 : t === "agent.v1.ConversationTokenDetails" ? n === "breakdown" || n === "promptContextUsageTree" : i === "durable" && t === ig.typeName && n === "turnTimings";
}
function F3n(e, t) {
  if (zU(e)) {
    let n = B3n(e).length;
    for (const [i, r] of Object.entries(e)) LXi({
      messageTypeName: e.getType().typeName,
      fieldName: i,
      policy: t
    }) || (n += F3n(r, t));
    return n;
  }
  return e instanceof Uint8Array ? 0 : Array.isArray(e) ? e.reduce((n, i) => n + F3n(i, t), 0) : typeof e == "object" && e !== null ? Object.values(e).reduce((n, i) => n + F3n(i, t), 0) : 0;
}
function Wr_(e) {
  return e.kind === "map" ? "map" : e.repeated ? "repeated" : e.kind;
}
function Iuh(e, t) {
  return e === void 0 ? 0 : t.repeated ? Array.isArray(e) ? e.length : 0 : t.kind === "map" ? typeof e == "object" && e !== null ? Object.keys(e).length : 0 : 1;
}
function NXi(e) {
  return e instanceof Uint8Array || e === null ? 0 : zU(e) ? e.getType().runtime.bin.listUnknownFields(e).length + Object.values(e).reduce((t, n) => t + NXi(n), 0) : Array.isArray(e) || typeof e == "object" ? Object.values(e).reduce((t, n) => t + NXi(n), 0) : 0;
}
function B3n(e) {
  return e.getType().runtime.bin.listUnknownFields(e);
}
function Gr_(e, t) {
  if (e.byteLength !== t.byteLength) return !1;
  for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
  return !0;
}