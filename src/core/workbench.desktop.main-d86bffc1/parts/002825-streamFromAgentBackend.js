async streamFromAgentBackend(e, t) {
      var n = [];
      try {
        const s = g7(n, qv(e.withName("streamFromAgentBackend"))),
          {
            modelDetails: o,
            generationUUID: a,
            composerHandle: c,
            abortController: l,
            historyRewrite: u,
            headers: h,
            onFirstToken: p,
            onHeader: g,
            onConnectionStateChange: f,
            conversationActionOverride: v,
            onUndeliveredAskQuestionActions: b,
            interruptedPendingToolCallResolutions: y,
            diffTabGitAction: w,
            selectedContextOverride: E,
            onNetworkPhaseStart: x,
            onPreSendTimings: A,
            onRequestContextBytes: M,
            onRequestContextForOutcome: D,
            onStreamSetupTimings: L,
            onFirstMessage: O,
            onFirstMessageNetwork: F,
            onFirstNonHeartbeatResponse: H,
            onTtftBreakdown: B,
            onGatewayRequest: G,
            onTurnRuntimeSelected: j,
            parentAgentToolCallIdOverride: q,
            beforeSubmitPromptHookAdditionalContexts: z,
            customModeIntent: Y
          } = t;
        let {
          conversationState: Z
        } = t;
        const X = c.composerId;
        let K = sTt(s.ctx, {
          requestId: a,
          composerId: X
        });
        const Q = q6n(o) ? "byok" : o.modelName ?? "unknown",
          te = qOh(this._cursorAgentHostEnablementService, this._experimentService);
        if (Dc.localMode) {
          const [an, pn] = K.withCancel();
          l.signal.aborted ? pn() : l.signal.addEventListener("abort", () => pn(), {
            once: !0
          }), K = an;
        }
        this.cancelBackgroundCompletionAction(X), this.cancelIdleHooks(X);
        const ee = this._composerIdToAccessor.get(X);
        if (!ee) throw new Error(`No resource accessor found for composer: ${X}`);
        const ne = this._composerDataService.getComposerData(c);
        let oe;
        (ne?.isBestOfNParent === !0 || ne?.isBestOfNSubcomposer === !0) && (oe = this._composerUtilsService.getBestOfNGroupId(X)), await this._ensureSubmitHumanBodiesLoaded(K, c, Z);
        const ce = this._composerDataService.getLastHumanBubbleId(c);
        if (!ce) throw new Error(`No message ID found for composer: ${X}`);
        const le = (() => {
          var an = [];
          try {
            const Nn = g7(an, qv(K.withName("recoverConversationStateFromTranscript"))),
              Ln = QIy({
                conversationHeaders: c.data.fullConversationHeadersOnly,
                conversationMap: c.data.conversationMap,
                topLevelConversationState: Z,
                currentMessageId: ce
              });
            return Nn.span.setAttribute("recovered", Ln.recoveredFromBubbleId !== void 0), Ln;
          } catch (Nn) {
            var pn = Nn,
              In = !0;
          } finally {
            Cj(an, pn, In);
          }
        })();
        le.recoveredFromBubbleId ? (Z = le.conversationState, this._structuredLogService.warn("composer", "Recovered conversationState from transcript before submit", {
          composerId: X,
          messageId: ce,
          recoveredFromBubbleId: le.recoveredFromBubbleId
        }), this._composerDataService.updateComposerDataSetStore(c, an => an("conversationState", Z), {
          reason: "transcript_recovery",
          hostOwned: "unknown",
          span: mZ(K)
        }), this._composerDataService.updateComposerBubbleSetStore(c, ce, an => an("conversationState", TTe(Z)))) : le.hadTranscriptStateMismatch && this._structuredLogService.warn("composer", "Visible transcript history is missing checkpoint-backed conversationState before submit", {
          composerId: X,
          messageId: ce,
          conversationHeaderCount: c.data.fullConversationHeadersOnly.length
        });
        const ue = this._composerDataService.getLastHumanBubble(c);
        if (!ue) throw new Error(`No last human bubble found for composer: ${X}`);
        const de = ue.text,
          pe = ue.richText,
          fe = this._experimentService.checkFeatureGate(PPo, {
            disableExposureLog: !1
          }),
          me = {
            parallel: fe
          },
          Ce = {
            model: Q,
            runtime: te,
            parallel: String(fe)
          },
          ye = performance.now(),
          ke = async () => {
            var an = [];
            try {
              const Nn = performance.now(),
                Ln = g7(an, qv(K.withName("gatherPrependedMessages"))),
                Ni = await this._getLastTurnUserMessageId(Ln.ctx, X, Z),
                Hi = Ni !== void 0 && Ni === ce,
                Qn = Hi && v === void 0 && u !== !0,
                Bn = Qn ? [] : await this._collectUnconfirmedHumanMessages({
                  ctx: Ln.ctx,
                  composerHandle: c,
                  lastTurnUserMessageId: Ni,
                  excludeBubbleId: ce
                }),
                Ti = kul(X),
                cr = ne?.subagentInfo?.sideChatBoundaryInjected === !0 || ne?.fullConversationHeadersOnly.some(si => si.bubbleId === Ti || si.serverBubbleId === Ti) === !0,
                _r = !Qn && uJg({
                  subagentTypeName: ne?.subagentInfo?.subagentTypeName,
                  sideChatSeedTurnCount: ne?.subagentInfo?.sideChatSeedTurnCount,
                  conversationTurnCount: Z.turns.length,
                  boundaryAlreadyInjected: cr
                }),
                Qr = _r ? _7S({
                  composerId: X,
                  unconfirmedPrepends: Bn
                }) : Bn;
              Ln.span.setAttribute("isResume", Hi), Ln.span.setAttribute("prependedMessageCount", Qr.length), Ln.span.setAttribute("sideChatBoundaryInjected", _r);
              const Dr = performance.now() - Nn;
              return me.gatherPrependedMessagesMs = Dr, this._metricsService.distribution({
                stat: "composer.submitChat.gatherPrependedMessagesMs",
                value: Dr,
                tags: Ce
              }), {
                shouldResumeStream: Qn,
                prependUserMessages: Qr
              };
            } catch (Nn) {
              var pn = Nn,
                In = !0;
            } finally {
              Cj(an, pn, In);
            }
          },
          Re = this._isOwnRequestContextEnabled(),
          Ne = () => UNe(this._asyncOperationRegistry, X, "request_context_gather", async () => {
            const an = performance.now();
            await UNe(this._asyncOperationRegistry, X, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(K, l.signal), {
              enteredAt: Date.now()
            });
            const pn = performance.now() - an;
            me.requestContextProviderWaitMs = pn, this._metricsService.distribution({
              stat: "composer.submitChat.requestContextProviderWaitMs",
              value: pn,
              tags: Ce
            });
            const In = performance.now(),
              Nn = await UNe(this._asyncOperationRegistry, X, "request_context_execute", () => fe ? this._gatherRequestContextWithStaleFallback(K, c, {
                requestId: a,
                signal: l.signal,
                metricTags: {
                  model: Q,
                  runtime: te
                }
              }) : this.buildComposerRequestContext(K, X, {
                requestId: a,
                signal: l.signal
              }).then(Ni => ({
                requestContext: Ni,
                stale: !1
              })), {
                enteredAt: Date.now()
              }),
              Ln = performance.now() - In;
            return me.requestContextMs = Ln, me.requestContextStale = Nn.stale, this._metricsService.distribution({
              stat: "composer.submitChat.requestContextMs",
              value: Ln,
              tags: Ce
            }), Nn.requestContext;
          }, {
            enteredAt: Date.now()
          }),
          Ke = async an => {
            const pn = performance.now(),
              In = !an && ue.isSimulatedMsg !== !0 && oe === void 0 && v === void 0,
              Nn = await this._maybeSurfaceInteractiveChildInbox({
                composerHandle: c,
                isRealUserSubmit: In
              }),
              Ln = performance.now() - pn;
            return me.agentStoreRemindersMs = Ln, this._metricsService.distribution({
              stat: "composer.submitChat.agentStoreRemindersMs",
              value: Ln,
              tags: Ce
            }), Nn;
          },
          qe = async an => {
            const pn = performance.now(),
              In = await this.buildComposerSelectedContext(an, c, {
                diffTabGitAction: w,
                trackSubmittedSlashSubjects: ue.isSimulatedMsg !== !0
              }),
              Nn = performance.now() - pn;
            return me.selectedContextMs = Nn, this._metricsService.distribution({
              stat: "composer.submitChat.selectedContextMs",
              value: Nn,
              tags: Ce
            }), In;
          },
          je = await (async () => {
            if (Re) {
              const {
                  shouldResumeStream: Ln,
                  prependUserMessages: Ni
                } = await ke(),
                Hi = await Ke(Ln);
              return {
                requestContext: void 0,
                shouldResumeStream: Ln,
                prependUserMessages: Ni,
                agentStoreReminders: Hi,
                selectedContext: void 0
              };
            }
            if (fe) {
              const [Ln, Ni] = await Promise.all([Ne(), (async () => {
                const {
                    shouldResumeStream: Hi,
                    prependUserMessages: Qn
                  } = await ke(),
                  Bn = Hi || E !== void 0 ? void 0 : qe(K);
                Bn?.catch(() => {});
                const Ti = await Ke(Hi);
                return {
                  shouldResumeStream: Hi,
                  prependUserMessages: Qn,
                  agentStoreReminders: Ti,
                  selectedContext: Bn
                };
              })()]);
              return {
                requestContext: Ln,
                ...Ni
              };
            }
            const {
                shouldResumeStream: an,
                prependUserMessages: pn
              } = await ke(),
              In = await Ne(),
              Nn = await Ke(an);
            return {
              requestContext: In,
              shouldResumeStream: an,
              prependUserMessages: pn,
              agentStoreReminders: Nn,
              selectedContext: void 0
            };
          })(),
          {
            requestContext: it,
            shouldResumeStream: Ge,
            prependUserMessages: Xe,
            selectedContext: Be
          } = je;
        D?.(it);
        const dt = je.agentStoreReminders,
          et = c.data._checkpointEpoch ?? 0,
          Qe = an => {
            this.handleConversationCheckpoint(an, c, o, et, K);
          },
          lt = DFn(K.withName("client.ttft")),
          xe = mZ(lt);
        let rt = !1;
        const Ue = an => {
            rt || (rt = !0, an && xe && xe.setStatus({
              code: 2,
              message: an instanceof Error ? an.message : String(an)
            }), xe?.end());
          },
          mt = {
            onFirstToken: () => {
              vKt(cTt.didReceiveFirstAgentToken), Ue(), this._asyncOperationRegistry.exit(X, "network_stream_start"), this._asyncOperationRegistry.exit(X, "agent_response_first_chunk"), p?.();
            },
            onBeforeNextUpdate: () => {
              this._asyncOperationRegistry.exit(X, "agent_response_next_chunk");
            },
            onAfterUpdate: () => {
              this._asyncOperationRegistry.enter(X, "agent_response_next_chunk");
            },
            onInteractionUpdate: an => {
              this._handleAwaitCompletionSuppressionUpdate(X, an), this._fireInteractionUpdates(X, [an]);
            }
          },
          at = () => {
            c.data.chatGenerationUUID === void 0 && this._composerDataService.updateComposerDataSetStore(c, an => {
              an("chatGenerationUUID", a);
            });
          },
          Je = async an => {
            switch (at(), an.case) {
              case "replayCurrentAction":
                {
                  const pn = this._composerDataService.getLoadedConversation(c);
                  let In = -1;
                  for (let Ln = pn.length - 1; Ln >= 0; Ln--) if (pn[Ln]?.type === kr.HUMAN) {
                    In = Ln;
                    break;
                  }
                  if (In === -1) return;
                  const Nn = pn.slice(In + 1).map(Ln => Ln.bubbleId);
                  if (Nn.length > 0) {
                    const Ln = IQi(c.data.fullConversationHeadersOnly, Nn[0]);
                    await this._composerDataService.deleteComposerBubbles(c, Nn), xQi(art(this._instantiationService, X)?.hints, Ln), this._composerDataService.updateComposerDataSetStore(c, Ni => {
                      Ni("generatingBubbleIds", []);
                    });
                  }
                  return;
                }
              case "resumeFromCheckpoint":
                {
                  const {
                    checkpointState: pn
                  } = an;
                  try {
                    const In = this._snapshotHumanMessageCheckpoints(c),
                      Nn = c.data.createdFromBackgroundAgent?.kickoffMessageId,
                      Ln = new AN(this._storageService, X),
                      Ni = {
                        getBlob: async (gs, Er) => {
                          const so = await Ln.getBlob(gs, Er);
                          if (!so) throw new Error("Missing blob for checkpoint hydration");
                          return so;
                        }
                      },
                      Hi = this._experimentService.checkFeatureGate("retry_hydration_optimization", {
                        disableExposureLog: !1
                      }),
                      Qn = K9t(c.data.subagentInfo?.sideChatSeedTurnCount, pn.turns.length),
                      Bn = await eEe({
                        instantiationService: this._instantiationService,
                        selectedContextService: this._selectedContextService,
                        structuredLogService: this._structuredLogService,
                        conversationState: pn,
                        kickoffMessageId: Nn,
                        existingConversationMap: Hi ? c.data.conversationMap : {},
                        existingConversationHeaders: Hi ? c.data.fullConversationHeadersOnly : [],
                        blobStore: Ni,
                        shouldSetServerBubbleId: !0,
                        skipLeadingTurns: Qn
                      }, K),
                      Ti = art(this._instantiationService, X),
                      cr = Ti === void 0 ? Bn : H4n(Bn, Ti.hints, Ti.turnKeys);
                    this._restoreHumanMessageCheckpoints(cr.conversationMap, cr.conversationHeaders, In);
                    const _r = c.data.fullConversationHeadersOnly,
                      Qr = yrr({
                        existingHeaders: _r,
                        existingMap: c.data.conversationMap,
                        rebuiltHeaders: cr.conversationHeaders,
                        rebuiltMap: cr.conversationMap,
                        checkpointState: pn,
                        resumingLastTurn: !0,
                        preserveLocalQuestionnaires: !0,
                        preserveLocalTaskChildLinks: !0
                      });
                    if (Qr.preservedExistingConversation && this._structuredLogService.info("composer", "Preserved conversation on summarized retry rehydrate", {
                      composerId: X,
                      source: "onRetryResuming",
                      preservedHeaders: Qr.headers.length,
                      rebuiltHeaders: cr.conversationHeaders.length
                    }), Ti !== void 0 && Bn.turns.length > 0 && !Qr.preservedExistingConversation) {
                      const gs = Iko(Bn.turns, Ti.turnKeys),
                        Er = new Set(gs.values());
                      xQi(Ti.hints, IQi(_r, _r[0]?.bubbleId ?? "").filter(ra => !Er.has(ra)));
                      const so = Bn.turns[Bn.turns.length - 1],
                        ss = gs.get(so.turnIndex);
                      ss !== void 0 && gc_(Ti.hints, ss, so.stepServerBubbleIds.length);
                    }
                    const Dr = pn.activeBranchName,
                      si = c.data.workspaceIdentifier,
                      Pr = si && hp(si) ? this._scmService.getRepository(si.uri)?.provider.rootUri?.fsPath : void 0,
                      Tr = Dr && Pr && Dr.length > 0 ? Ytt(Pr, Dr, Date.now(), c.data.trackedGitRepos) : void 0;
                    this._composerDataService.updateComposerDataSetStore(c, gs => {
                      gs("conversationState", pn), gs("conversationMap", Qr.conversationMap), gs("fullConversationHeadersOnly", Qr.headers), gs("todos", cr.todos), Tr && gs("trackedGitRepos", Tr), gs("generatingBubbleIds", []);
                    }, {
                      reason: "restore_or_rewind",
                      hostOwned: "unknown",
                      span: mZ(K)
                    }), at();
                    const wr = VP_({
                      existingHeaders: _r,
                      rebuiltHeaders: cr.conversationHeaders,
                      reconciled: Qr
                    });
                    this._metricsService.increment({
                      stat: "composer.resume_rebuild",
                      tags: {
                        runtime: te,
                        path: wr.path,
                        older_missing_from_checkpoint: String(wr.olderMissingFromCheckpoint),
                        dropped: String(wr.dropped > 0)
                      }
                    });
                    for (const gs of ["kept", "replaced", "dropped"]) this._metricsService.distribution({
                      stat: "composer.resume_rebuild.messages",
                      value: wr[gs],
                      tags: {
                        kind: gs,
                        path: wr.path,
                        runtime: te
                      }
                    });
                  } catch (In) {
                    this._structuredLogService.warn("composer", "Failed to hydrate conversation from checkpoint on retry resume", {
                      composerId: X,
                      error: String(In)
                    }), this._composerDataService.updateComposerDataSetStore(c, Nn => {
                      Nn("generatingBubbleIds", []);
                    }), at();
                  }
                  return;
                }
              default:
                return an;
            }
          },
          ht = async (an, pn) => {
            at(), !pn.isResume && (await Je({
              case: "replayCurrentAction"
            }));
          },
          Ot = async an => {
            await Je({
              case: "resumeFromCheckpoint",
              checkpointState: an.checkpointState
            });
          },
          Tt = async an => {
            switch (an.case) {
              case "replayActionFromState":
                await Je({
                  case: "replayCurrentAction"
                });
                return;
              case "resumeFromCheckpoint":
                await Je({
                  case: "resumeFromCheckpoint",
                  checkpointState: an.state
                });
                return;
              default:
                return an;
            }
          },
          Wt = this._buildHeadersWithBlobEncryptionKey(ne, h),
          Ht = ne?.subagentInfo?.subagentTypeName,
          Pt = ne?.subagentInfo?.parentRequestId,
          Kt = ne?.subagentInfo?.rootParentRequestId,
          gt = q ?? ne?.subagentInfo?.toolCallId,
          st = this.shouldSuppressSubagentProgressUpdateTool(ne),
          tt = ne?.subagentInfo?.rootParentConversationId,
          St = y7S({
            subagentTypeName: ne?.subagentInfo?.subagentTypeName,
            isResume: Ge,
            baseReminder: Ge ? void 0 : PUy(c)
          }),
          kt = mk_(St, dt?.reminder);
        let bt,
          Bt = !1;
        const Xt = () => {
            if (!Bt) {
              if (Bt = !0, bt !== void 0 && te === "legacy") {
                const an = performance.now() - bt;
                me.agentClientRunToPhaseStartMs = an, this._metricsService.distribution({
                  stat: "composer.submitChat.agentClientRunToPhaseStartMs",
                  value: an,
                  tags: Ce
                });
              }
              L?.({
                ...me
              });
            }
            x?.();
          },
          tn = () => {
            this._metricsService.distribution({
              stat: "composer.submitChat.streamSetupGatherMs",
              value: performance.now() - ye,
              tags: Ce
            });
          },
          ln = {
            requestContext: it,
            requestContextDecoration: PSm({
              smartModeClassifierAutoModeEnabled: Jsr(this._composerModesService, X)
            }),
            subagentSmartModeAutoRun: iHh(this._composerModesService, X),
            modelDetails: o,
            generationUUID: a,
            conversationId: X,
            conversationGroupId: tt,
            abortController: l,
            onCheckpoint: Qe,
            resourceAccessor: ee,
            headers: Wt,
            conversationState: Z,
            onHeader: g,
            composerHandle: c,
            hooks: mt,
            onUndeliveredAskQuestionActions: b,
            onConnectionStateChange: f,
            onRetryStarting: ht,
            onRetryResuming: Ot,
            onInteractionHistorySuperseded: Tt,
            subagentTypeName: Ht,
            parentRequestId: Pt,
            rootParentRequestId: Kt,
            parentAgentToolCallId: gt,
            suppressSubagentProgressUpdateTool: st,
            onNetworkPhaseStart: x === void 0 && L === void 0 ? void 0 : Xt,
            onPreSendTimings: A,
            onRequestContextBytes: M,
            onFirstMessage: O,
            onFirstMessageNetwork: F,
            onFirstNonHeartbeatResponse: H,
            onTtftBreakdown: B,
            onGatewayRequest: G,
            onTurnRuntimeSelected: this._turnRuntimeRecorder(c, ne?.subagentInfo !== void 0, j),
            bestOfNGroupId: oe,
            simulatedMsgReason: ue.simulatedMsgReason
          };
        this._asyncOperationRegistry.enter(X, "network_client_init"), this._asyncOperationRegistry.enter(X, "network_stream_start"), this._asyncOperationRegistry.enter(X, "network_reliable_stream"), this._asyncOperationRegistry.enter(X, "agent_response_stream"), this._asyncOperationRegistry.enter(X, "agent_response_first_chunk"), Re && this._pushOwnRequestContextOverlay({
          ctx: K,
          composerHandle: c,
          composerId: X,
          requestId: a
        });
        try {
          let an;
          if (Ge) tn(), an = this._agentService.resume(K, ln);else {
            const pn = E ?? (await (Be ?? qe(lt)));
            tn();
            const In = performance.now();
            an = this._agentService.runAgentLoop(K, {
              ...ln,
              historyRewrite: u,
              userText: de,
              richText: pe,
              messageId: ce,
              selectedContext: pn,
              mode: this.getModeFromComposerMode(ne?.unifiedMode ?? "agent"),
              prependUserMessages: Xe,
              conversationActionOverride: v,
              interruptedPendingToolCallResolutions: y,
              simulatedMessageMetadata: ue.simulatedMessageMetadata,
              sentByVoiceCall: ue.sentByVoiceCall,
              systemReminder: kt,
              beforeSubmitPromptHookAdditionalContexts: z,
              customModeIntent: Y,
              onTurnDispatch: () => {
                if (bt !== void 0) return;
                bt = performance.now();
                const Nn = bt - In;
                me.runAgentLoopBuildMs = Nn, this._metricsService.distribution({
                  stat: "composer.submitChat.runAgentLoopBuildMs",
                  value: Nn,
                  tags: Ce
                });
              }
            });
          }
          await an, dt !== void 0 && this._commitInteractiveChildInboxCursor(c, dt.maxKey, l.signal);
        } catch (an) {
          throw Ue(an), an;
        } finally {
          this._pendingGoalMutations.delete(X), Ue(), this._asyncOperationRegistry.exit(X, "network_stream_start"), this._asyncOperationRegistry.exit(X, "network_reliable_stream"), this._asyncOperationRegistry.exit(X, "network_client_init"), this._asyncOperationRegistry.exit(X, "agent_response_first_chunk"), this._asyncOperationRegistry.exit(X, "agent_response_next_chunk"), this._asyncOperationRegistry.exit(X, "agent_response_stream"), this._pendingAwaitTaskIdsByComposerId.delete(X), this._maybeDispatchBackgroundCompletions(X);
        }
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Cj(n, i, r);
      }
    }
    cloudHandoffStoreResume(e) {
      return e.createdFromBackgroundAgent?.shouldStreamMessages === !1 ? {
        resume: !0
      } : void 0;
    }
    async _maybeSurfaceInteractiveChildInbox(e) {
      try {
        if (!e.isRealUserSubmit || !this._experimentService.checkFeatureGate(uEo, {
          disableExposureLog: !0
        })) return;
        const t = e.composerHandle.data;
        if (!ak_({
          composerId: e.composerHandle.composerId,
          subagentComposerIds: t.subagentComposerIds,
          interactiveChildInboxLastPresentedKey: t.interactiveChildInboxLastPresentedKey,
          hasInteractiveChildInboxActivity: t.hasInteractiveChildInboxActivity
        })) return;
        const n = this.cloudHandoffStoreResume(t),
          i = `${e.composerHandle.composerId}:${n?.resume === !0 ? "resume" : "self"}`;
        let r = this._agentStoreFilesDirByComposer.get(i);
        if (r === void 0) {
          if (r = await Uer(this._commandService, e.composerHandle.composerId, "self", n), r === void 0) return;
          this._agentStoreFilesDirByComposer.set(i, r);
        }
        const s = await rTh(this._fileService, {
          parentStoreFilesDir: r,
          cursor: e.composerHandle.data.interactiveChildInboxLastPresentedKey
        });
        return s === void 0 ? void 0 : {
          reminder: FXg({
            entryRelPaths: s.entryRelPaths,
            mountRoot: r
          }),
          maxKey: s.maxKey
        };
      } catch (t) {
        this._structuredLogService.warn("composer", "Failed to surface interactive-child inbox entries", {
          composerId: e.composerHandle.composerId,
          error: String(t)
        });
        return;
      }
    }
    _commitInteractiveChildInboxCursor(e, t, n) {
      if (n?.aborted === !0) return;
      const i = gk_(e.data.interactiveChildInboxLastPresentedKey, t);
      i !== void 0 && this._composerDataService.updateComposerDataSetStore(e, r => r("interactiveChildInboxLastPresentedKey", i));
    }
    async _commitPairedCloudChildInboxCursor(e, t) {
      const n = t.at(-1);
      if (n !== void 0) try {
        const i = await Uer(this._commandService, e.composerId);
        if (i === void 0) return;
        const r = await rTh(this._fileService, {
          parentStoreFilesDir: i,
          cursor: e.data.interactiveChildInboxLastPresentedKey
        });
        if (r === void 0) return;
        const s = new Set(t);
        r.entryRelPaths.some(a => a < n && !s.has(a)) || this._commitInteractiveChildInboxCursor(e, n);
      } catch (i) {
        this._structuredLogService.warn("composer", "Failed to settle paired cloud-child inbox cursor", {
          composerId: e.composerId,
          error: String(i)
        });
      }
    }
    _buildBackgroundTaskCompletionAction(e, t) {
      return new T1({
        action: {
          case: "backgroundTaskCompletionAction",
          value: new ceo({
            completions: e.map(n => u$S(n, t[n.taskId] ?? (n.subagentId === void 0 ? void 0 : t[n.subagentId])))
          })
        }
      });
    }
    async _runWakeupAction(e, t, n) {
      var i = [];
      try {
        const o = t.composerId,
          a = this._composerIdToAccessor.get(o);
        if (!a) return "skipped";
        const c = this._composerDataService.getComposerData(t),
          l = c?.conversationState ?? new ig(),
          u = n.abortController.signal,
          [h, p] = this._aiService.registerNewGeneration({
            generationUUID: zn(),
            metadata: {
              type: "composer",
              textDescription: "Background agent wakeup",
              isNAL: !0
            }
          }),
          g = () => {
            p.abort(u.reason);
          };
        u.aborted ? g() : u.addEventListener("abort", g, {
          once: !0
        });
        let f = !1,
          v = !1,
          b = !1,
          y = !1;
        const w = g7(i, {
          [Symbol.dispose]: () => {
            u.removeEventListener("abort", g), this._aiService.removeInprogressAIGeneration(h), n.afterSettled?.({
              isCompleted: b,
              isAborted: v,
              errored: f
            });
          }
        });
        if (p.signal.aborted) return "skipped";
        const E = sTt(e, {
            requestId: h,
            composerId: o
          }),
          x = g7(i, qv(E.withName("agent.request"))),
          M = g7(i, qv(x.ctx.withName(n.spanName))).ctx;
        let D, L;
        try {
          if (D = await n.prepare?.(M, h), D === "skipped" || p.signal.aborted || (await this._reactiveStorageService.whenApplicationUserByokSecretsHydrated(), p.signal.aborted) || (L = await this._aiService.getModelDetails({
            composerId: o
          }), p.signal.aborted)) return "skipped";
        } catch (Y) {
          throw $Sm(Y, h), Y;
        }
        const O = t.data._checkpointEpoch ?? 0;
        let F = !1;
        const H = Y => {
            this.handleConversationCheckpoint(Y, t, L, O, M);
          },
          B = n.onCheckpoint === void 0 ? H : async Y => {
            await n.onCheckpoint?.({
              checkpoint: Y,
              applyDefault: () => H(Y)
            });
          },
          G = () => {
            const Y = {
              ...Ef(),
              type: kr.AI,
              text: "",
              createdAt: new Date().toISOString()
            };
            return this._composerDataService.appendComposerBubbles(t, [Y]), this._composerDataService.updateComposerDataSetStore(t, Z => {
              Z("status", "generating"), Z("generatingBubbleIds", X => X?.includes(Y.bubbleId) ? X : [...(X ?? []), Y.bubbleId]);
            }), Y.bubbleId;
          },
          j = n.buildHooks({
            createEmptyAiBubble: G,
            kickoffMessageId: c?.createdFromBackgroundAgent?.kickoffMessageId
          }),
          q = {
            onInteractionUpdate: Y => {
              Y.message.case === "userMessageAppended" && (F = !0), j.onInteractionUpdate(Y);
            }
          };
        if (n.beforeClaim?.() === !1 || p.signal.aborted) return "skipped";
        y = !0, this._composerDataService.updateComposerDataSetStore(t, Y => {
          Y("chatGenerationUUID", h), Y("latestChatGenerationUUID", h), Y("lastUpdatedAt", Date.now());
        });
        const z = MPo({
          composerEventService: this._composerEventService,
          isGlass: !!this._environmentService.isGlass,
          generationUUID: h,
          workspaceIdentifier: t.data.workspaceIdentifier ?? fS(this._workspaceContextService.getWorkspace()),
          origin: "wakeup"
        });
        z.markSent();
        try {
          return await this._agentService.runAgentLoop(M, {
            userText: "",
            mode: this.getModeFromComposerMode(c?.unifiedMode ?? "agent"),
            selectedContext: new Ste(),
            requestContext: D?.requestContext,
            requestContextDecoration: PSm({
              smartModeClassifierAutoModeEnabled: Jsr(this._composerModesService, o)
            }),
            subagentSmartModeAutoRun: iHh(this._composerModesService, o),
            modelDetails: L,
            generationUUID: h,
            conversationId: o,
            messageId: n.messageId,
            abortController: p,
            onCheckpoint: B,
            resourceAccessor: a,
            conversationState: l,
            composerHandle: t,
            hooks: q,
            conversationActionOverride: n.action,
            subagentTypeName: void 0
          }), b = !0, vir({
            composerHandle: t,
            isGlass: !!this._environmentService.isGlass,
            composerDataService: this._composerDataService,
            composerViewsService: this._composerViewsService,
            glassActiveAgentService: this._glassActiveAgentService
          }), await n.afterCompleted?.(), "completed";
        } catch (Y) {
          if (p.signal.aborted && (n.skipOn === "abort" || Y instanceof vb)) return v = !0, n.appendedMessageIsDelivered === !0 && F ? "completed" : "skipped";
          throw f = !0, $Sm(Y, h), Y;
        } finally {
          this._pendingGoalMutations.delete(o), z.finish({
            composerId: o,
            isErrored: f,
            isAborted: v,
            isCompleted: b,
            diffEvents: [],
            startTime: void 0,
            generationUUID: h
          });
          const Y = this._composerDataService.getComposerData(t),
            Z = Y?.chatGenerationUUID;
          Z === h && this._composerDataService.updateComposerDataSetStore(t, Q => {
            Q("chatGenerationUUID", void 0);
          });
          const X = Y?.latestChatGenerationUUID;
          y && !(Z !== void 0 && Z !== h || X !== void 0 && X !== h) && (b || v || f) && this._onDidSettleWakeupTurn.fire({
            composerId: o,
            generationUUID: h,
            status: b ? "completed" : f ? "error" : "aborted"
          }), n.finalizeStatusOnFailure === !0 && (v || f) && this._finalizeStatusAfterFailedBackgroundCompletion(t, v ? "user" : "error"), this._pendingAwaitTaskIdsByComposerId.delete(o), this._maybeDispatchBackgroundCompletions(o);
        }
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }
    async _runBackgroundTaskCompletionAction(e, t, n, i) {
      const r = t.composerId,
        s = new AbortController();
      this._completionAbortControllers.set(r, s);
      const o = [...i];
      return this._runWakeupAction(e, t, {
        spanName: "dispatchBackgroundTaskCompletionAction",
        action: n,
        messageId: `background-completion-${zn()}`,
        abortController: s,
        skipOn: "cancelled-error",
        prepare: async a => (await this._startMissingLocalExtensionHostsBounded(s.signal), await UNe(this._asyncOperationRegistry, r, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(a, s.signal), {
          enteredAt: Date.now()
        }), {}),
        buildHooks: ({
          createEmptyAiBubble: a,
          kickoffMessageId: c
        }) => {
          const l = h$S(a);
          return {
            onInteractionUpdate: u => {
              if (this._handleAwaitCompletionSuppressionUpdate(r, u), u.message.case === "userMessageAppended") {
                const h = u.message.value.userMessage,
                  p = h?.isSimulatedMsg === !0 && h.simulatedMsgReason === Jp.BACKGROUND_TASK_COMPLETION;
                p && this._composerDataService.updateComposerDataSetStore(t, v => {
                  v("status", "generating");
                });
                const g = p ? o.shift() : void 0,
                  f = p ? l : a;
                this.handleUserMessageAppended(u.message.value, r, f, c, g);
              }
              this._fireInteractionUpdates(r, [u]);
            }
          };
        },
        afterSettled: () => {
          this._completionAbortControllers.delete(r);
        }
      });
    }
    cancelBackgroundCompletionAction(e) {
      this._completionAbortControllers.get(e)?.abort(), this._subscriptionWakeupAbortControllers.get(e)?.abort();
    }