async function ti(e) {
        const {
            ctx: t,
            request: r,
            options: s
          } = e,
          i = e.parent?.rootSessionId ?? r.sessionId,
          a = e.sessionStore?.getBlobStore() ?? e.sharedBlobStore ?? s.createBlobStore?.({
            sessionId: r.sessionId,
            rootSessionId: i,
            ...(void 0 !== e.parent?.parentSessionId ? {
              parentSessionId: e.parent.parentSessionId
            } : {})
          }) ?? new tn.ve(),
          c = (0, Ho.a)(a),
          l = e.sessionStore ?? s.createSessionStore?.({
            sessionId: r.sessionId,
            blobStore: a
          }),
          u = void 0 === l && "seed" === e.initialHistoryMode ? r.initialHistory : void 0,
          d = l ?? Ls(r.sessionId, a, u);
        void 0 !== r.initialHistory && void 0 === u && (await d.handleCheckpoint(t, r.initialHistory));
        const p = new Es(t),
          m = new Oo();
        p.setOnWorkChanged(() => {
          m.emitState(), Z.onBackgroundWorkChanged?.();
        });
        const h = !0 === s.subagentsAsSessions,
          f = new jo.aJ(h ? {
            maxInMemoryEvents: s.sessionEventLogMaxInMemoryEvents ?? 1e5,
            ...(void 0 === s.sessionEventLogOverflowSink ? {} : {
              overflowSink: s.sessionEventLogOverflowSink
            })
          } : {}),
          g = new Go();
        p.setOnCompletionEnqueued(() => {
          const t = p.drainCompletions().map(e => function (e) {
            const t = (0, n.NSZ)(e.reason);
            return new st.KFq({
              taskId: e.taskId,
              kind: ks[e.kind],
              status: Is[e.status],
              title: e.title,
              ...(e.detail ? {
                detail: e.detail
              } : {}),
              ...(e.outputPath ? {
                outputPath: e.outputPath
              } : {}),
              ...(e.toolCallId ? {
                toolCallId: e.toolCallId
              } : {}),
              ...(void 0 !== t ? {
                reason: t
              } : {})
            });
          }(e));
          for (const e of t) f.appendBackgroundTaskCompleted(e);
          t.length > 0 && e.hostHooks?.queueBackgroundWakeup?.(t);
        });
        const y = new no.vS(f, {
            onAwaitingInputStarted: () => {
              Z.awaitingInputCount += 1, Z.onAwaitingInputChanged?.();
            },
            onAwaitingInputEnded: () => {
              Z.awaitingInputCount = Math.max(0, Z.awaitingInputCount - 1), Z.onAwaitingInputChanged?.();
            },
            onInteractionKeyReuse: e => s.metrics?.increment?.({
              stat: no.zv,
              value: 1,
              tags: {
                outcome: e.outcome,
                query_case: e.queryCase
              }
            }),
            onInteractionResponded: (e, t) => {
              const r = (0, no.c3)(e, t);
              void 0 !== r && s.onMcpAuthApproved?.(r);
            }
          }),
          w = new Lo(r.sessionId, f, y),
          v = e.parent?.rootSessionId ?? r.sessionId,
          _ = void 0 !== e.parent ? fo(r.sessionOptions?.interactionPolicy) : void 0;
        let b, S, k;
        const I = s.subagentTranscripts;
        let x, E, C, T, P, A, J, R, B, M, q;
        const O = e => {
            const t = e.clone();
            !1 !== t.customSubagentsInfoComplete && (M = t.customSubagents), void 0 !== B && !1 === t.customSubagentsInfoComplete || (B = t), q = t.env?.projectFolder || void 0;
            const r = t.env?.smartModeClassifierAutoModeEnabled;
            void 0 !== r && (T = new Rr.hV({
              smartModeClassifierAutoModeEnabled: r
            }));
          },
          D = s.findExistingSubagentSessionId,
          N = s.getLocalSubagentRunSlots,
          U = s.getLocalSubagentSpawnSurfaceKind,
          F = new Bo({
            adapter: s.adapter,
            backgroundWorkRegistry: p,
            cloudSubagentRunner: s.cloudSubagentRunner,
            cloudSubagentsUnavailableReason: s.cloudSubagentsUnavailableReason,
            getParentEffectiveMaxMode: s.getParentEffectiveMaxMode,
            getParentRetryStallSettings: () => x ?? function (e) {
              const t = (0, ir.pA)(e);
              if (void 0 !== t) return {
                enableAgentRetries: t.enableAgentRetries,
                fixedRetryDelayMs: t.fixedRetryDelayMs,
                endlessRetries: t.endlessRetries,
                stallDetectorConfig: t.stallDetectorConfig,
                isRunningInTest: t.isRunningInTest
              };
            }(Z.lastTurnModel?.turnOptions),
            getParentSubagentModelSettings: () => E ?? function (e) {
              const t = (0, ir.pA)(e);
              if (void 0 !== t && (void 0 !== t.selectedSubagentModels || void 0 !== t.subagentModelOverrides || void 0 !== t.privateInferenceTurnedOffModelIds)) return {
                selectedSubagentModels: t.selectedSubagentModels ?? [],
                subagentModelOverrides: t.subagentModelOverrides ?? [],
                privateInferenceTurnedOffModelIds: t.privateInferenceTurnedOffModelIds ?? []
              };
            }(Z.lastTurnModel?.turnOptions),
            getParentRequestContextBlobTransportSettings: () => {
              return C ?? (e = Z.lastTurnModel?.turnOptions, Pr((0, ir.pA)(e)));
              var e;
            },
            getParentRequestContextDecoration: () => {
              return e = T ?? Z.lastTurnModel?.requestContextDecoration, t = Z.lastTurnModel?.turnOptions?.subagentSmartModeAutoRun, void 0 === t ? e : new Rr.hV({
                smartModeClassifierAutoModeEnabled: t
              });
              var e, t;
            },
            getParentRequestContext: () => B ?? Z.lastTurnModel?.requestContext,
            getParentBlobEncryptionKey: () => P ?? Z.lastTurnModel?.turnOptions?.blobEncryptionKey,
            getParentClientTurnSettings: () => {
              return void 0 !== A ? A : (r = Z.lastTurnModel?.turnOptions, e = Ar((0, ir.pA)(r)), t = Z.lastTurnModel?.replaceRe2js, void 0 === t || void 0 !== e?.replaceRe2js ? e : {
                ...e,
                replaceRe2js: t
              });
              var e, t, r;
            },
            getParentTurnLineage: () => J ?? function (e) {
              if (void 0 !== e?.requestId || void 0 !== e?.rootParentRequestId) return {
                requestId: e.requestId,
                rootParentRequestId: e.rootParentRequestId ?? e.requestId
              };
            }(Z.lastTurnModel),
            getParentToolRestriction: () => R ?? (0, ir.G5)(Z.lastTurnModel?.turnOptions),
            getParentCustomSubagents: () => M ?? Z.lastTurnModel?.customSubagents,
            getParentProjectFolder: () => q ?? Z.lastTurnModel?.projectFolder,
            resolveSavedModelParameters: s.resolveSavedModelParameters,
            resolveRequiredGlobalCommands: s.resolveRequiredGlobalCommands,
            durableSubagentInvocations: s.durableSubagentInvocations,
            ...(void 0 === s.metrics ? {} : {
              metrics: s.metrics
            }),
            ...(void 0 === U ? {} : {
              getLocalSubagentSpawnSurfaceKind: () => U(Z.parent?.rootSessionId ?? r.sessionId)
            }),
            ...(void 0 === D ? {} : {
              findExistingChildSessionId: ({
                parentToolCallId: e
              }) => D({
                parentSessionId: r.sessionId,
                rootSessionId: v,
                parentToolCallId: e
              })
            }),
            ...(void 0 === r.sessionOptions?.localSubagentLimits && void 0 === s.localSubagentLimits ? {} : {
              localSubagentLimits: r.sessionOptions?.localSubagentLimits ?? s.localSubagentLimits
            }),
            ...(void 0 === N ? {} : {
              getLocalRunSlots: () => N(Z.parent?.rootSessionId ?? r.sessionId)
            }),
            parentConversationId: r.sessionId,
            conversationGroupId: v,
            rootSessionId: v,
            getRootSessionId: () => Z.parent?.rootSessionId ?? r.sessionId,
            subagentsAsSessions: h,
            ...(void 0 === I ? {} : {
              subagentTranscripts: {
                projectDir: () => ai(I, r.sessionId)
              }
            }),
            ...(void 0 === s.subagentInteractionPolicy ? {} : {
              childInteractionPolicy: s.subagentInteractionPolicy
            }),
            getResources: ({
              agentId: e,
              parentAgentId: t,
              childSubagentExecutor: r,
              childSubagentAwaitExecutor: n,
              childForceBackgroundSubagentExecutor: o,
              askHostQuestion: i
            }) => {
              const a = ri(b, "Subagent executor");
              return s.createResources({
                sessionId: e,
                rootSessionId: v,
                parentSessionId: t,
                subagentExecutor: r ?? a,
                subagentAwaitExecutor: n ?? ri(S, "Subagent await executor"),
                forceBackgroundSubagentExecutor: o ?? ri(k, "Force-background subagent executor"),
                backgroundWorkRegistry: p,
                askHostQuestion: i
              });
            },
            onInteractionUpdate: (e, r, n) => async function (e, t, r, n, s) {
              if ("toolCallStarted" !== n.message.case && "toolCallCompleted" !== n.message.case) return;
              const o = n.message.value.toolCall;
              if ("communicateUpdateToolCall" !== o?.tool.case) return;
              const i = o.tool.value.args,
                a = i?.currentStep?.trim(),
                c = i?.finalSummary?.trim(),
                l = i?.completedSubtitle?.trim();
              if (!a && !c && !l) return;
              const u = s?.trim();
              if (!u) return;
              const d = t.getConversationState(),
                p = Yo(d, u),
                m = p?.history ?? [],
                h = m[m.length - 1],
                f = void 0 !== a && a.length > 0 && (h?.step?.trim() || void 0) !== a,
                g = c || p?.finalSummary || void 0,
                y = l || p?.completedSubtitle || void 0,
                w = {
                  latestStep: f ? a : h?.step?.trim() || void 0,
                  finalSummary: g,
                  completedSubtitle: y
                };
              if (!f && g === (p?.finalSummary || void 0) && y === (p?.completedSubtitle || void 0) && (v = Ko.get(t, u), _ = w, void 0 !== v && v.latestStep === _.latestStep && v.finalSummary === _.finalSummary && v.completedSubtitle === _.completedSubtitle)) return;
              var v, _;
              const b = (0, zr.ks)(d),
                S = Yo(b, u),
                k = S?.history ?? [],
                I = k[k.length - 1],
                x = f ? k.reduce((e, t) => Math.max(e, t.messageIndex), -1) + 1 : I?.messageIndex,
                E = f ? [...k, new st.NH9({
                  step: a,
                  messageIndex: x ?? 0
                })] : k,
                C = new st.RCW({
                  history: E,
                  finalSummary: g,
                  completedSubtitle: y
                }),
                T = b.communicateUpdateStatesByParentToolCallId ?? {};
              b.communicateUpdateStatesByParentToolCallId = {
                ...T,
                [u]: C
              }, r.appendConversationState(b), await t.handleCheckpoint(e, b), Ko.mark(t, Vo(b));
            }(t, d, f, r, n),
            createChildSession: h ? async (t, r, n, o) => {
              const i = e.hostHooks;
              if (void 0 === i) throw new Error("subagentsAsSessions requires host hooks for createChildSession");
              const a = await i.createChildSession(t, r, n, o);
              return {
                sessionId: a.sessionId,
                store: a.store,
                interactionListener: a.interactionListener,
                appendConversationState: e => a.events.appendConversationState(e),
                beginBlobReadSummary: a.beginBlobReadSummary,
                appendTurnStarted: (e, t, r, n) => {
                  void 0 !== n && a.hostedTaskTurnClientInstanceIds.set(e, n), a.events.appendTurnStarted(e), void 0 !== t && (a.lastTurnModel = t), Qo(a, s.noteActiveTurnMaxMode, Cr(t)), a.pendingTurns += 1, a.hostedTaskTurnCompleters.set(e, function (e) {
                    let t;
                    const r = new Promise(e => {
                      t = e;
                    });
                    return e.turnChain = e.turnChain.then(() => r, () => r), t;
                  }(a)), void 0 !== r && a.hostedTaskTurnAborts.set(e, r), a.onAwaitingInputChanged?.();
                },
                appendTurnCompleted: e => {
                  try {
                    a.events.appendTurnCompleted(e);
                  } finally {
                    ei(a, e, s.noteActiveTurnMaxMode);
                  }
                },
                appendTurnSettledByError: (e, t) => {
                  try {
                    a.events.appendTurnSettledByError(e, t);
                  } finally {
                    ei(a, e, s.noteActiveTurnMaxMode);
                  }
                },
                appendTurnCancelled: (e, t, r) => {
                  try {
                    a.events.appendTurnCancelled(e, t, r);
                  } finally {
                    ei(a, e, s.noteActiveTurnMaxMode);
                  }
                },
                appendTurnInteractionsSuperseded: (e, t) => a.events.appendTurnInteractionsSuperseded(e, t),
                setActiveTurnId: e => a.interactionListener.setActiveTurnId(e),
                interactionPolicy: a.interactionPolicy ?? fo(r.sessionOptions?.interactionPolicy),
                subagentExecutor: a.subagentExecutor,
                subagentAwaitExecutor: a.subagentAwaitExecutor,
                forceBackgroundSubagentExecutor: a.forceBackgroundSubagentExecutor,
                subagentCollectControl: a.subagentCollectControl,
                surfaceInteraction: (e, t, r) => a.interactionListener.querySurfacedForSubagent(e, t, r),
                surfaceHostQuestion: (e, t, r) => a.interactionListener.askHostQuestionSurfacedForSubagent(e, t, r),
                ...ni(a),
                ...si(a),
                ...oi(a, n?.parent?.parentSessionId),
                ...ii(a, I)
              };
            } : void 0,
            getLatestParentCheckpoint: () => d.getConversationState(),
            getParentBlobStore: () => d.getBlobStore(),
            getParentActiveTurnId: () => w.getActiveTurnId(),
            bubbleInteractionToParent: ($ = w, async (e, t, r) => void 0 !== $.queryFromChild ? $.queryFromChild(e, t, r) : $.query(e, t)),
            bubbleHostQuestionToParent: (e, t, r) => w.askHostQuestionFromChild(e, t, r),
            cancelBubbledInteractionToParent: (e, t) => {
              w.cancelBubbledFromChild(e, t);
            },
            emitSubagentStarted: e => {
              f.appendSubagentStarted(e);
            }
          });
        var $;
        const L = (0, n.hv_)(F);
        b = L;
        const j = (G = F, {
          execute: async (e, t) => eo(G, e, t)
        });
        var G;
        S = j;
        const z = (H = F, {
          execute: async (e, t) => H.forceBackgroundByToolCallId(t.toolCallId)
        });
        var H;
        k = z;
        const W = e.parent?.parentSessionId ?? e.forkedFromSessionId,
          K = s.createResources({
            sessionId: r.sessionId,
            rootSessionId: v,
            ...(void 0 === W ? {} : {
              parentSessionId: W
            }),
            ...(void 0 === e.parent ? {} : {
              parent: e.parent
            }),
            subagentExecutor: L,
            subagentAwaitExecutor: j,
            forceBackgroundSubagentExecutor: z,
            backgroundWorkRegistry: p,
            askHostQuestion: (e, t) => w.askHostQuestion(e, t)
          }),
          V = e.parent,
          Y = r.owningClientInstanceId?.trim() || r.clientInstanceId?.trim() || void 0,
          Z = {
            sessionId: r.sessionId,
            ...(void 0 === r.sessionOptions ? {} : {
              sessionOptions: vn(r.sessionOptions)
            }),
            ...(void 0 === Y ? {} : {
              owningClientInstanceId: Y
            }),
            store: d,
            goalRevision: new Do(),
            events: f,
            interactionListener: w,
            interactionRegistry: y,
            backgroundWorkRegistry: p,
            backgroundWorkWatchers: m,
            subagentExecutor: L,
            subagentAwaitExecutor: j,
            forceBackgroundSubagentExecutor: z,
            subagentCollectControl: F.getOwnSessionChildCollectControl(),
            turnLifecycleWatchers: g,
            finishTurnLifecycle: e => {
              g.emit(new Rr.JW({
                turnId: e,
                event: {
                  case: "finished",
                  value: new Rr.zU()
                }
              }));
            },
            beginBlobReadSummary: e => {
              const t = s.storageInstruments;
              return void 0 === t ? {
                ctx: e,
                finish: () => {}
              } : t.beginBlobReadSummary(e, r.sessionId, c);
            },
            applyCheckpoint: async (e, t) => {
              await async function (e, t, r) {
                const n = (0, zr.ks)(r),
                  s = Zo(t.store.getConversationState());
                s.length > 0 && function (e, t) {
                  const r = Zo(e),
                    n = new Map(t);
                  for (const [e, t] of r) n.set(e, t);
                  e.communicateUpdateStatesByParentToolCallId = Object.fromEntries(n);
                }(n, s);
                await t.store.handleCheckpoint(e, n), Ko.mark(t.store, Vo(n)), t.events.appendConversationState(n);
              }(e, Z, t), Z.onCheckpointApplied?.();
            },
            rebase: async (e, t) => {
              const r = (0, zr.ks)(t);
              En(d.getConversationState().goalState, r.goalState) || Z.goalRevision.advance(), await d.handleCheckpoint(e, r), Ko.mark(d, Vo(r)), f.appendConversationState(r), Z.onCheckpointApplied?.();
            },
            disposeResources: () => s.disposeResources?.(K),
            run: async t => {
              if (w.setActiveTurnId(t.turnId), void 0 !== t.runOptions) {
                const e = await async function (e, t) {
                  if (!0 === e && void 0 !== t) try {
                    return !0 === (await t("agent_host_replace_re2js"));
                  } catch (e) {
                    return void Cs.warn((0, o.q6)(), "agent_host_replace_re2js read failed", {
                      error: e
                    });
                  }
                }(t.runOptions.localLoopGateEnabled, s.readClientFeatureGate);
                void 0 !== e && (t.runOptions.replaceRe2js = e, void 0 !== Z.lastTurnModel && (Z.lastTurnModel = {
                  ...Z.lastTurnModel,
                  replaceRe2js: e
                }));
              }
              x = {
                enableAgentRetries: t.runOptions?.enableAgentRetries,
                fixedRetryDelayMs: t.runOptions?.fixedRetryDelayMs,
                endlessRetries: t.runOptions?.endlessRetries,
                stallDetectorConfig: t.runOptions?.stallDetectorConfig,
                isRunningInTest: t.runOptions?.isRunningInTest
              }, E = {
                selectedSubagentModels: t.runOptions?.selectedSubagentModels ?? [],
                subagentModelOverrides: t.runOptions?.subagentModelOverrides ?? [],
                privateInferenceTurnedOffModelIds: t.runOptions?.privateInferenceTurnedOffModelIds ?? []
              }, C = Pr(t.runOptions), T = t.requestContextDecoration, P = t.runOptions?.headers?.[ir.WI], A = Ar(t.runOptions);
              const n = t.turnId,
                i = t.runOptions?.parentRequestId ?? Z.lastTurnModel?.parentRequestId,
                a = t.runOptions?.rootParentRequestId ?? Z.lastTurnModel?.rootParentRequestId,
                c = a ?? i ?? n;
              J = {
                requestId: n,
                rootParentRequestId: c
              };
              const l = function (e, t) {
                return e.with(Me, t);
              }(Be(t.ctx, {
                requestId: n,
                parentRequestId: i,
                rootParentRequestId: c
              }), t.clientInstanceId);
              R = t.runOptions?.toolRestriction;
              const u = Z.goalRevision.startTurn();
              try {
                Qo(Z, s.noteActiveTurnMaxMode, Cr({
                  requestedModel: t.runOptions?.requestedModel,
                  modelDetails: t.modelDetails
                }));
                const n = t.turnId,
                  o = s.requestContextOverlayMailbox,
                  c = !0 === s.ownRequestContext && void 0 === e.parent && void 0 !== o;
                if (c && void 0 !== o) {
                  const e = (0, Ds.D)(t.action);
                  void 0 !== e && (o.expect(n), o.offer(n, (0, qs.He)(e)), (0, Ns.tY)(t.action));
                } else {
                  (0, Ns.ko)(t.action, t.requestContextDecoration);
                  const e = (0, Ds.D)(t.action);
                  void 0 !== e && O(e);
                }
                const p = e => {
                    O(c ? (0, Ns.yj)(e) : e);
                  },
                  m = c ? (0, Os.G)(K) : void 0,
                  h = void 0 === o || void 0 === m || o.isExpected(n) ? void 0 : () => m({
                    ctx: l,
                    args: new Ss._K()
                  }),
                  y = c && void 0 !== o ? {
                    mailbox: o,
                    requestId: n,
                    composerId: r.sessionId,
                    pullOverlay: h,
                    prefetchFileAccess: s.prefetchFileAccess,
                    onTiming: e => {
                      s.metrics?.distribution({
                        stat: "agent_host.own_request_context.base_ms",
                        value: e.baseMs
                      }), s.metrics?.distribution({
                        stat: "agent_host.own_request_context.overlay_wait_after_base_ms",
                        value: e.overlayWaitMs,
                        tags: {
                          used_overlay: e.usedOverlay ? "true" : "false",
                          overlay_source: e.overlaySource,
                          timed_out: e.timedOut ? "true" : "false",
                          used_last_overlay: e.usedLastOverlay ? "true" : "false",
                          first_turn_waited: e.firstTurnWaited ? "true" : "false"
                        }
                      }), s.metrics?.distribution({
                        stat: "agent_host.own_request_context.prefetch_ms",
                        value: e.prefetchMs,
                        tags: {
                          file_count: String(e.prefetchFileCount)
                        }
                      }), s.metrics?.distribution({
                        stat: "agent_host.own_request_context.prefetch_file_count",
                        value: e.prefetchFileCount
                      }), s.metrics?.distribution({
                        stat: "agent_host.own_request_context.prefetch_total_bytes",
                        value: e.prefetchTotalBytes
                      });
                    }
                  } : void 0;
                await async function (e) {
                  const [t] = e.ctx.withCancel();
                  let r = e.initialState ?? new st.Y9z();
                  const n = {
                      async handleCheckpoint(t, n) {
                        r = n, await e.onCheckpoint?.(n);
                      },
                      getLatestCheckpoint: () => r
                    },
                    s = e.modelDetails ?? (void 0 === e.runOptions?.requestedModel ? zt() : void 0),
                    o = {
                      conversationId: e.conversationId,
                      ...e.runOptions,
                      subagentModelOverrides: e.runOptions?.subagentModelOverrides ?? []
                    };
                  return await $s({
                    ctx: t,
                    adapter: e.adapter,
                    conversationState: r,
                    action: e.initialAction,
                    modelDetails: s,
                    interactionListener: e.interactionListener,
                    resources: e.resources,
                    blobStore: e.blobStore,
                    checkpointHandler: n,
                    mcpTools: e.mcpTools,
                    runOptions: o,
                    conversationActionManager: e.conversationActionManager
                  }), {
                    finalState: r
                  };
                }({
                  ctx: l,
                  adapter: s.adapter,
                  conversationId: r.sessionId,
                  initialAction: t.action,
                  initialState: d.getConversationState(),
                  modelDetails: t.modelDetails,
                  interactionListener: w,
                  resources: (0, Ns.DS)((0, Us.QF)(Ms(K, void 0 === e.parent ? void 0 : B ?? Z.lastTurnModel?.requestContext), y), t.requestContextDecoration, p),
                  blobStore: d.getBlobStore(),
                  mcpTools: s.mcpTools,
                  conversationActionManager: t.conversationActionManager,
                  onCheckpoint: e => Z.applyCheckpoint(l, function ({
                    checkpoint: e,
                    storedState: t
                  }) {
                    const r = e.goalState;
                    if (void 0 === r) return e;
                    const n = new st.dDN({
                      ...r,
                      contextTokensAdded: No({
                        checkpoint: e,
                        checkpointGoal: r,
                        storedState: t
                      })
                    });
                    if (n.equals(r)) return e;
                    const s = (0, zr.ks)(e);
                    return s.goalState = n, s;
                  }({
                    checkpoint: Cn({
                      checkpoint: e,
                      storedGoal: d.getConversationState().goalState,
                      goalRevision: Z.goalRevision,
                      turnGoalRevision: u
                    }),
                    storedState: d.getConversationState()
                  })),
                  runOptions: {
                    ...t.runOptions,
                    conversationId: r.sessionId,
                    generationUUID: t.turnId,
                    ...(void 0 === i ? {} : {
                      parentRequestId: i
                    }),
                    ...(void 0 === a ? {} : {
                      rootParentRequestId: a
                    }),
                    onNetworkPhaseStart: () => {
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "networkPhaseStarted",
                          value: new Rr.mX()
                        }
                      }));
                    },
                    onTurnRuntimeSelected: e => {
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "turnRuntimeSelected",
                          value: new Rr.bt({
                            runtime: e.runtime,
                            reason: e.reason,
                            replacesEarlierRoute: !0 === e.replacesEarlierRoute
                          })
                        }
                      }));
                    },
                    onHeader: e => {
                      const r = e.get("x-cursor-server-region") ?? void 0,
                        n = e.get(bs.E) ?? void 0;
                      void 0 === r && void 0 === n || g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "responseMetadata",
                          value: new Rr.gW({
                            serverRegion: r,
                            transportMode: n
                          })
                        }
                      }));
                    },
                    onConnectionStateChange: e => {
                      const r = "connected" === e.state ? new Rr.P4({
                        state: {
                          case: "connected",
                          value: new Rr.PY()
                        }
                      }) : new Rr.P4({
                        state: {
                          case: "reconnecting",
                          value: new Rr.tP({
                            attempt: e.attempt,
                            trigger: void 0 === e.trigger ? void 0 : new Rr.Lk(e.trigger)
                          })
                        }
                      });
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "connectionStateChanged",
                          value: r
                        }
                      }));
                    },
                    onFirstMessage: e => {
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "firstMessage",
                          value: new Rr.F0({
                            elapsedMs: e
                          })
                        }
                      }));
                    },
                    onFirstMessageNetwork: e => {
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "firstMessageNetwork",
                          value: new Rr.Zg({
                            elapsedMs: e
                          })
                        }
                      }));
                    },
                    onFirstNonHeartbeatResponse: (e, r) => {
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "firstNonHeartbeatResponse",
                          value: new Rr.uQ({
                            handshakeMs: e,
                            attempt: r
                          })
                        }
                      }));
                    },
                    onTtftBreakdown: (e, r) => {
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "ttftBreakdown",
                          value: new Rr.PF({
                            serverFirstTokenMs: e.serverFirstTokenMs,
                            preStreamSetupMs: e.preStreamSetupMs,
                            waitForFirstEventMs: e.waitForFirstEventMs,
                            providerTtftMs: e.providerTtftMs,
                            slowPoolWaitMs: e.slowPoolWaitMs,
                            clientPrepMs: e.clientPrepMs,
                            clientClock: "client" === e.clock,
                            attempt: r
                          })
                        }
                      }));
                    },
                    onGatewayRequest: e => {
                      g.emit(new Rr.JW({
                        turnId: t.turnId,
                        event: {
                          case: "gatewayRequest",
                          value: Ps(e)
                        }
                      }));
                    },
                    onRetryStarting: async (e, r) => {
                      await t.runOptions?.onRetryStarting?.(e, r), f.appendTurnInteractionsSuperseded(t.turnId, r.isResume ? {
                        case: "resumeFromCheckpoint",
                        value: r.conversationState
                      } : {
                        case: "replayActionFromState",
                        value: r.conversationState
                      });
                    }
                  }
                });
              } finally {
                Xo(Z, s.noteActiveTurnMaxMode), w.setActiveTurnId(void 0), Z.goalRevision.finishTurn(u);
              }
            },
            turnChain: Promise.resolve(),
            hostedTaskTurnCompleters: new Map(),
            hostedTaskTurnAborts: new Map(),
            hostedTaskTurnClientInstanceIds: new Map(),
            pendingTurns: 0,
            activeTurnMaxModeHolds: 0,
            awaitingInputCount: 0,
            ...(void 0 === V ? {} : {
              parent: V
            }),
            ...(void 0 === _ ? {} : {
              interactionPolicy: _
            }),
            deleted: !1,
            turns: new Map(),
            queuedRunOrder: []
          };
        return f.appendConversationState(d.getConversationState()), {
          session: Z,
          events: f
        };
      }
      function ri(e, t) {
        if (void 0 === e) throw new Error(`${t} was requested before initialization`);
        return e;
      }
      function ni(e) {
        return {
          tryClaimHostedTaskRun: t => {
            if (void 0 !== e.hostedTaskRunClaim) return;
            let r = () => {};
            const n = {
              abort: t,
              released: new Promise(e => {
                r = e;
              }),
              phase: "running",
              stopAfterTurnEnd: !1
            };
            e.hostedTaskRunClaim = n;
            let s = !1;
            return () => {
              s || (s = !0, e.hostedTaskRunClaim === n && (e.hostedTaskRunClaim = void 0), r());
            };
          },
          isHostedTaskRunClaimed: () => void 0 !== e.hostedTaskRunClaim,
          abortHostedTaskRunClaim: async t => {
            const r = e.hostedTaskRunClaim;
            void 0 !== r && (r.abort({
              replacementClaimed: t
            }), await r.released);
          },
          setHostedTaskRunPhase: t => {
            const r = e.hostedTaskRunClaim;
            void 0 !== r && (r.phase = t, "running" === t && r.stopAfterTurnEnd && (r.stopAfterTurnEnd = !1, r.abort()));
          }
        };
      }
      function si(e) {
        return {
          readHostedTaskSettings: () => e.hostedTaskSettings,
          recordHostedTaskSettings: t => {
            e.hostedTaskSettings = {
              subagentType: t.subagentType,
              readonly: t.readonly,
              modelId: t.modelId,
              modelParameters: t.modelParameters.map(e => new ot.SR({
                id: e.id,
                value: e.value
              }))
            };
          }
        };
      }
      function oi(e, t) {
        const r = e.parent?.parentSessionId;
        return void 0 === r || r === t ? {} : {
          resumedDescendant: {
            get parentSessionId() {
              return e.parent?.parentSessionId ?? r;
            },
            taskLineage: () => ({
              parentRequestId: e.lastTurnModel?.parentRequestId ?? e.parent?.parentSessionId ?? r
            })
          }
        };
      }
      function ii(e, t) {
        if (void 0 !== e.subagentTranscriptWriter) return {
          transcriptWriter: e.subagentTranscriptWriter
        };
        const r = e.parent?.parentSessionId;
        if (void 0 === r) return {};
        const n = ai(t, r);
        if (void 0 === n) return {};
        const s = Ws({
          spec: {
            projectDir: n
          },
          conversationId: e.sessionId,
          parentConversationId: r,
          blobStore: e.store.getBlobStore()
        });
        return void 0 === s ? {} : (e.subagentTranscriptWriter = s, {
          transcriptWriter: s
        });
      }
      function ai(e, t) {
        if (void 0 === e) return;
        const r = e.projectDir;
        if ("string" == typeof r) return r || void 0;
        try {
          return r({
            sessionId: t
          }) || void 0;
        } catch {
          return;
        }
      }
      const ci = (0, s.h)("agent-host:private-inference-usage"),
        li = (0, s.h)("@anysphere/agent-host:turn-routing");
      async function ui(e, t) {
        return di(e, void 0, t);
      }