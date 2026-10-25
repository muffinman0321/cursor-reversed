async streamFromAgentBackend(t, e) {
      var n = [];
      try {
        const s = CK(n, Oy(t.withName("streamFromAgentBackend"))),
          {
            modelDetails: o,
            generationUUID: a,
            composerHandle: l,
            abortController: c,
            historyRewrite: u,
            headers: d,
            onFirstToken: h,
            onHeader: p,
            onConnectionStateChange: f,
            conversationActionOverride: g,
            onUndeliveredAskQuestionActions: _,
            interruptedPendingToolCallResolutions: b,
            diffTabGitAction: y,
            selectedContextOverride: S,
            onNetworkPhaseStart: k,
            onPreSendTimings: w,
            onRequestContextBytes: T,
            onRequestContextForOutcome: I,
            onStreamSetupTimings: A,
            onFirstMessage: P,
            onFirstMessageNetwork: M,
            onFirstNonHeartbeatResponse: N,
            onTtftBreakdown: O,
            onGatewayRequest: U,
            onTurnRuntimeSelected: j,
            parentAgentToolCallIdOverride: $,
            beforeSubmitPromptHookAdditionalContexts: H,
            customModeIntent: W
          } = e;
        let {
          conversationState: z
        } = e;
        const K = l.composerId;
        let G = QKt(s.ctx, {
          requestId: a,
          composerId: K
        });
        const Y = LRi(o) ? "byok" : o.modelName ?? "unknown",
          Q = E2f(this._cursorAgentHostEnablementService, this._experimentService);
        if (Rl.localMode) {
          const [mt, bt] = G.withCancel();
          c.signal.aborted ? bt() : c.signal.addEventListener("abort", () => bt(), {
            once: !0
          }), G = mt;
        }
        this.cancelBackgroundCompletionAction(K), this.cancelIdleHooks(K);
        const X = this._composerIdToAccessor.get(K);
        if (!X) throw new Error(`No resource accessor found for composer: ${K}`);
        const ee = this._composerDataService.getComposerData(l);
        let te;
        (ee?.isBestOfNParent === !0 || ee?.isBestOfNSubcomposer === !0) && (te = this._composerUtilsService.getBestOfNGroupId(K)), await this._ensureSubmitHumanBodiesLoaded(G, l, z);
        const ie = this._composerDataService.getLastHumanBubbleId(l);
        if (!ie) throw new Error(`No message ID found for composer: ${K}`);
        const re = (() => {
          var mt = [];
          try {
            const Et = CK(mt, Oy(G.withName("recoverConversationStateFromTranscript"))),
              Tt = dRg({
                conversationHeaders: l.data.fullConversationHeadersOnly,
                conversationMap: l.data.conversationMap,
                topLevelConversationState: z,
                currentMessageId: ie
              });
            return Et.span.setAttribute("recovered", Tt.recoveredFromBubbleId !== void 0), Tt;
          } catch (Et) {
            var bt = Et,
              It = !0;
          } finally {
            Wee(mt, bt, It);
          }
        })();
        re.recoveredFromBubbleId ? (z = re.conversationState, this._structuredLogService.warn("composer", "Recovered conversationState from transcript before submit", {
          composerId: K,
          messageId: ie,
          recoveredFromBubbleId: re.recoveredFromBubbleId
        }), this._composerDataService.updateComposerDataSetStore(l, mt => mt("conversationState", z), {
          reason: "transcript_recovery",
          hostOwned: "unknown",
          span: Wae(G)
        }), this._composerDataService.updateComposerBubbleSetStore(l, ie, mt => mt("conversationState", HFe(z)))) : re.hadTranscriptStateMismatch && this._structuredLogService.warn("composer", "Visible transcript history is missing checkpoint-backed conversationState before submit", {
          composerId: K,
          messageId: ie,
          conversationHeaderCount: l.data.fullConversationHeadersOnly.length
        });
        const se = this._composerDataService.getLastHumanBubble(l);
        if (!se) throw new Error(`No last human bubble found for composer: ${K}`);
        const oe = se.text,
          le = se.richText,
          ce = this._experimentService.checkFeatureGate(q_l, {
            disableExposureLog: !1
          }),
          ae = {
            parallel: ce
          },
          de = {
            model: Y,
            runtime: Q,
            parallel: String(ce)
          },
          ue = performance.now(),
          pe = async () => {
            var mt = [];
            try {
              const Et = performance.now(),
                Tt = CK(mt, Oy(G.withName("gatherPrependedMessages"))),
                Gt = await this._getLastTurnUserMessageId(Tt.ctx, K, z),
                jt = Gt !== void 0 && Gt === ie,
                Ft = jt && g === void 0 && u !== !0,
                Wt = Ft ? [] : await this._collectUnconfirmedHumanMessages({
                  ctx: Tt.ctx,
                  composerHandle: l,
                  lastTurnUserMessageId: Gt,
                  excludeBubbleId: ie
                }),
                nn = rSd(K),
                tn = ee?.subagentInfo?.sideChatBoundaryInjected === !0 || ee?.fullConversationHeadersOnly.some(en => en.bubbleId === nn || en.serverBubbleId === nn) === !0,
                gn = !Ft && kn1({
                  subagentTypeName: ee?.subagentInfo?.subagentTypeName,
                  sideChatSeedTurnCount: ee?.subagentInfo?.sideChatSeedTurnCount,
                  conversationTurnCount: z.turns.length,
                  boundaryAlreadyInjected: tn
                }),
                Tn = gn ? KrI({
                  composerId: K,
                  unconfirmedPrepends: Wt
                }) : Wt;
              Tt.span.setAttribute("isResume", jt), Tt.span.setAttribute("prependedMessageCount", Tn.length), Tt.span.setAttribute("sideChatBoundaryInjected", gn);
              const In = performance.now() - Et;
              return ae.gatherPrependedMessagesMs = In, this._metricsService.distribution({
                stat: "composer.submitChat.gatherPrependedMessagesMs",
                value: In,
                tags: de
              }), {
                shouldResumeStream: Ft,
                prependUserMessages: Tn
              };
            } catch (Et) {
              var bt = Et,
                It = !0;
            } finally {
              Wee(mt, bt, It);
            }
          },
          me = this._isOwnRequestContextEnabled(),
          fe = () => Lze(this._asyncOperationRegistry, K, "request_context_gather", async () => {
            const mt = performance.now();
            await Lze(this._asyncOperationRegistry, K, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(G, c.signal), {
              enteredAt: Date.now()
            });
            const bt = performance.now() - mt;
            ae.requestContextProviderWaitMs = bt, this._metricsService.distribution({
              stat: "composer.submitChat.requestContextProviderWaitMs",
              value: bt,
              tags: de
            });
            const It = performance.now(),
              Et = await Lze(this._asyncOperationRegistry, K, "request_context_execute", () => ce ? this._gatherRequestContextWithStaleFallback(G, l, {
                requestId: a,
                signal: c.signal,
                metricTags: {
                  model: Y,
                  runtime: Q
                }
              }) : this.buildComposerRequestContext(G, K, {
                requestId: a,
                signal: c.signal
              }).then(Gt => ({
                requestContext: Gt,
                stale: !1
              })), {
                enteredAt: Date.now()
              }),
              Tt = performance.now() - It;
            return ae.requestContextMs = Tt, ae.requestContextStale = Et.stale, this._metricsService.distribution({
              stat: "composer.submitChat.requestContextMs",
              value: Tt,
              tags: de
            }), Et.requestContext;
          }, {
            enteredAt: Date.now()
          }),
          be = async mt => {
            const bt = performance.now(),
              It = !mt && se.isSimulatedMsg !== !0 && te === void 0 && g === void 0,
              Et = await this._maybeSurfaceInteractiveChildInbox({
                composerHandle: l,
                isRealUserSubmit: It
              }),
              Tt = performance.now() - bt;
            return ae.agentStoreRemindersMs = Tt, this._metricsService.distribution({
              stat: "composer.submitChat.agentStoreRemindersMs",
              value: Tt,
              tags: de
            }), Et;
          },
          ge = async mt => {
            const bt = performance.now(),
              It = await this.buildComposerSelectedContext(mt, l, {
                diffTabGitAction: y,
                trackSubmittedSlashSubjects: se.isSimulatedMsg !== !0
              }),
              Et = performance.now() - bt;
            return ae.selectedContextMs = Et, this._metricsService.distribution({
              stat: "composer.submitChat.selectedContextMs",
              value: Et,
              tags: de
            }), It;
          },
          _e = await (async () => {
            if (me) {
              const {
                  shouldResumeStream: Tt,
                  prependUserMessages: Gt
                } = await pe(),
                jt = await be(Tt);
              return {
                requestContext: void 0,
                shouldResumeStream: Tt,
                prependUserMessages: Gt,
                agentStoreReminders: jt,
                selectedContext: void 0
              };
            }
            if (ce) {
              const [Tt, Gt] = await Promise.all([fe(), (async () => {
                const {
                    shouldResumeStream: jt,
                    prependUserMessages: Ft
                  } = await pe(),
                  Wt = jt || S !== void 0 ? void 0 : ge(G);
                Wt?.catch(() => {});
                const nn = await be(jt);
                return {
                  shouldResumeStream: jt,
                  prependUserMessages: Ft,
                  agentStoreReminders: nn,
                  selectedContext: Wt
                };
              })()]);
              return {
                requestContext: Tt,
                ...Gt
              };
            }
            const {
                shouldResumeStream: mt,
                prependUserMessages: bt
              } = await pe(),
              It = await fe(),
              Et = await be(mt);
            return {
              requestContext: It,
              shouldResumeStream: mt,
              prependUserMessages: bt,
              agentStoreReminders: Et,
              selectedContext: void 0
            };
          })(),
          {
            requestContext: Ee,
            shouldResumeStream: ye,
            prependUserMessages: Te,
            selectedContext: Ce
          } = _e;
        I?.(Ee);
        const De = _e.agentStoreReminders,
          Re = l.data._checkpointEpoch ?? 0,
          Me = mt => {
            this.handleConversationCheckpoint(mt, l, o, Re, G);
          },
          Fe = lTi(G.withName("client.ttft")),
          we = Wae(Fe);
        let $e = !1;
        const Le = mt => {
            $e || ($e = !0, mt && we && we.setStatus({
              code: 2,
              message: mt instanceof Error ? mt.message : String(mt)
            }), we?.end());
          },
          qe = {
            onFirstToken: () => {
              nYt(YEt.didReceiveFirstAgentToken), Le(), this._asyncOperationRegistry.exit(K, "network_stream_start"), this._asyncOperationRegistry.exit(K, "agent_response_first_chunk"), h?.();
            },
            onBeforeNextUpdate: () => {
              this._asyncOperationRegistry.exit(K, "agent_response_next_chunk");
            },
            onAfterUpdate: () => {
              this._asyncOperationRegistry.enter(K, "agent_response_next_chunk");
            },
            onInteractionUpdate: mt => {
              this._handleAwaitCompletionSuppressionUpdate(K, mt), this._fireInteractionUpdates(K, [mt]);
            }
          },
          Ue = () => {
            l.data.chatGenerationUUID === void 0 && this._composerDataService.updateComposerDataSetStore(l, mt => {
              mt("chatGenerationUUID", a);
            });
          },
          Pe = async mt => {
            switch (Ue(), mt.case) {
              case "replayCurrentAction":
                {
                  const bt = this._composerDataService.getLoadedConversation(l);
                  let It = -1;
                  for (let Tt = bt.length - 1; Tt >= 0; Tt--) if (bt[Tt]?.type === qr.HUMAN) {
                    It = Tt;
                    break;
                  }
                  if (It === -1) return;
                  const Et = bt.slice(It + 1).map(Tt => Tt.bubbleId);
                  if (Et.length > 0) {
                    const Tt = Bss(l.data.fullConversationHeadersOnly, Et[0]);
                    await this._composerDataService.deleteComposerBubbles(l, Et), Uss(gIt(this._instantiationService, K)?.hints, Tt), this._composerDataService.updateComposerDataSetStore(l, Gt => {
                      Gt("generatingBubbleIds", []);
                    });
                  }
                  return;
                }
              case "resumeFromCheckpoint":
                {
                  const {
                    checkpointState: bt
                  } = mt;
                  try {
                    const It = this._snapshotHumanMessageCheckpoints(l),
                      Et = l.data.createdFromBackgroundAgent?.kickoffMessageId,
                      Tt = new UD(this._storageService, K),
                      Gt = {
                        getBlob: async (di, Vn) => {
                          const Ti = await Tt.getBlob(di, Vn);
                          if (!Ti) throw new Error("Missing blob for checkpoint hydration");
                          return Ti;
                        }
                      },
                      jt = this._experimentService.checkFeatureGate("retry_hydration_optimization", {
                        disableExposureLog: !1
                      }),
                      Ft = utt(l.data.subagentInfo?.sideChatSeedTurnCount, bt.turns.length),
                      Wt = await Hpe({
                        instantiationService: this._instantiationService,
                        selectedContextService: this._selectedContextService,
                        structuredLogService: this._structuredLogService,
                        conversationState: bt,
                        kickoffMessageId: Et,
                        existingConversationMap: jt ? l.data.conversationMap : {},
                        existingConversationHeaders: jt ? l.data.fullConversationHeadersOnly : [],
                        blobStore: Gt,
                        shouldSetServerBubbleId: !0,
                        skipLeadingTurns: Ft
                      }, G),
                      nn = gIt(this._instantiationService, K),
                      tn = nn === void 0 ? Wt : H2i(Wt, nn.hints, nn.turnKeys);
                    this._restoreHumanMessageCheckpoints(tn.conversationMap, tn.conversationHeaders, It);
                    const gn = l.data.fullConversationHeadersOnly,
                      Tn = fhs({
                        existingHeaders: gn,
                        existingMap: l.data.conversationMap,
                        rebuiltHeaders: tn.conversationHeaders,
                        rebuiltMap: tn.conversationMap,
                        checkpointState: bt,
                        resumingLastTurn: !0,
                        preserveLocalQuestionnaires: !0,
                        preserveLocalTaskChildLinks: !0
                      });
                    if (Tn.preservedExistingConversation && this._structuredLogService.info("composer", "Preserved conversation on summarized retry rehydrate", {
                      composerId: K,
                      source: "onRetryResuming",
                      preservedHeaders: Tn.headers.length,
                      rebuiltHeaders: tn.conversationHeaders.length
                    }), nn !== void 0 && Wt.turns.length > 0 && !Tn.preservedExistingConversation) {
                      const di = brl(Wt.turns, nn.turnKeys),
                        Vn = new Set(di.values());
                      Uss(nn.hints, Bss(gn, gn[0]?.bubbleId ?? "").filter(Ai => !Vn.has(Ai)));
                      const Ti = Wt.turns[Wt.turns.length - 1],
                        hi = di.get(Ti.turnIndex);
                      hi !== void 0 && ULk(nn.hints, hi, Ti.stepServerBubbleIds.length);
                    }
                    const In = bt.activeBranchName,
                      en = l.data.workspaceIdentifier,
                      wn = en && Kl(en) ? this._scmService.getRepository(en.uri)?.provider.rootUri?.fsPath : void 0,
                      fn = In && wn && In.length > 0 ? Hae(wn, In, Date.now(), l.data.trackedGitRepos) : void 0;
                    this._composerDataService.updateComposerDataSetStore(l, di => {
                      di("conversationState", bt), di("conversationMap", Tn.conversationMap), di("fullConversationHeadersOnly", Tn.headers), di("todos", tn.todos), fn && di("trackedGitRepos", fn), di("generatingBubbleIds", []);
                    }, {
                      reason: "restore_or_rewind",
                      hostOwned: "unknown",
                      span: Wae(G)
                    }), Ue();
                    const xn = ds0({
                      existingHeaders: gn,
                      rebuiltHeaders: tn.conversationHeaders,
                      reconciled: Tn
                    });
                    this._metricsService.increment({
                      stat: "composer.resume_rebuild",
                      tags: {
                        runtime: Q,
                        path: xn.path,
                        older_missing_from_checkpoint: String(xn.olderMissingFromCheckpoint),
                        dropped: String(xn.dropped > 0)
                      }
                    });
                    for (const di of ["kept", "replaced", "dropped"]) this._metricsService.distribution({
                      stat: "composer.resume_rebuild.messages",
                      value: xn[di],
                      tags: {
                        kind: di,
                        path: xn.path,
                        runtime: Q
                      }
                    });
                  } catch (It) {
                    this._structuredLogService.warn("composer", "Failed to hydrate conversation from checkpoint on retry resume", {
                      composerId: K,
                      error: String(It)
                    }), this._composerDataService.updateComposerDataSetStore(l, Et => {
                      Et("generatingBubbleIds", []);
                    }), Ue();
                  }
                  return;
                }
              default:
                return mt;
            }
          },
          Oe = async (mt, bt) => {
            Ue(), !bt.isResume && (await Pe({
              case: "replayCurrentAction"
            }));
          },
          Je = async mt => {
            await Pe({
              case: "resumeFromCheckpoint",
              checkpointState: mt.checkpointState
            });
          },
          it = async mt => {
            switch (mt.case) {
              case "replayActionFromState":
                await Pe({
                  case: "replayCurrentAction"
                });
                return;
              case "resumeFromCheckpoint":
                await Pe({
                  case: "resumeFromCheckpoint",
                  checkpointState: mt.state
                });
                return;
              default:
                return mt;
            }
          },
          rt = this._buildHeadersWithBlobEncryptionKey(ee, d),
          Ke = ee?.subagentInfo?.subagentTypeName,
          nt = ee?.subagentInfo?.parentRequestId,
          ze = ee?.subagentInfo?.rootParentRequestId,
          ct = $ ?? ee?.subagentInfo?.toolCallId,
          ht = this.shouldSuppressSubagentProgressUpdateTool(ee),
          xe = ee?.subagentInfo?.rootParentConversationId,
          lt = XrI({
            subagentTypeName: ee?.subagentInfo?.subagentTypeName,
            isResume: ye,
            baseReminder: ye ? void 0 : A50(l)
          }),
          He = qqk(lt, De?.reminder);
        let Ne,
          tt = !1;
        const ot = () => {
            if (!tt) {
              if (tt = !0, Ne !== void 0 && Q === "legacy") {
                const mt = performance.now() - Ne;
                ae.agentClientRunToPhaseStartMs = mt, this._metricsService.distribution({
                  stat: "composer.submitChat.agentClientRunToPhaseStartMs",
                  value: mt,
                  tags: de
                });
              }
              A?.({
                ...ae
              });
            }
            k?.();
          },
          gt = () => {
            this._metricsService.distribution({
              stat: "composer.submitChat.streamSetupGatherMs",
              value: performance.now() - ue,
              tags: de
            });
          },
          pt = {
            requestContext: Ee,
            requestContextDecoration: hRb({
              smartModeClassifierAutoModeEnabled: rms(this._composerModesService, K)
            }),
            subagentSmartModeAutoRun: D4f(this._composerModesService, K),
            modelDetails: o,
            generationUUID: a,
            conversationId: K,
            conversationGroupId: xe,
            abortController: c,
            onCheckpoint: Me,
            resourceAccessor: X,
            headers: rt,
            conversationState: z,
            onHeader: p,
            composerHandle: l,
            hooks: qe,
            onUndeliveredAskQuestionActions: _,
            onConnectionStateChange: f,
            onRetryStarting: Oe,
            onRetryResuming: Je,
            onInteractionHistorySuperseded: it,
            subagentTypeName: Ke,
            parentRequestId: nt,
            rootParentRequestId: ze,
            parentAgentToolCallId: ct,
            suppressSubagentProgressUpdateTool: ht,
            onNetworkPhaseStart: k === void 0 && A === void 0 ? void 0 : ot,
            onPreSendTimings: w,
            onRequestContextBytes: T,
            onFirstMessage: P,
            onFirstMessageNetwork: M,
            onFirstNonHeartbeatResponse: N,
            onTtftBreakdown: O,
            onGatewayRequest: U,
            onTurnRuntimeSelected: this._turnRuntimeRecorder(l, ee?.subagentInfo !== void 0, j),
            bestOfNGroupId: te,
            simulatedMsgReason: se.simulatedMsgReason
          };
        this._asyncOperationRegistry.enter(K, "network_client_init"), this._asyncOperationRegistry.enter(K, "network_stream_start"), this._asyncOperationRegistry.enter(K, "network_reliable_stream"), this._asyncOperationRegistry.enter(K, "agent_response_stream"), this._asyncOperationRegistry.enter(K, "agent_response_first_chunk"), me && this._pushOwnRequestContextOverlay({
          ctx: G,
          composerHandle: l,
          composerId: K,
          requestId: a
        });
        try {
          let mt;
          if (ye) gt(), mt = this._agentService.resume(G, pt);else {
            const bt = S ?? (await (Ce ?? ge(Fe)));
            gt();
            const It = performance.now();
            mt = this._agentService.runAgentLoop(G, {
              ...pt,
              historyRewrite: u,
              userText: oe,
              richText: le,
              messageId: ie,
              selectedContext: bt,
              mode: this.getModeFromComposerMode(ee?.unifiedMode ?? "agent"),
              prependUserMessages: Te,
              conversationActionOverride: g,
              interruptedPendingToolCallResolutions: b,
              simulatedMessageMetadata: se.simulatedMessageMetadata,
              sentByVoiceCall: se.sentByVoiceCall,
              systemReminder: He,
              beforeSubmitPromptHookAdditionalContexts: H,
              customModeIntent: W,
              onTurnDispatch: () => {
                if (Ne !== void 0) return;
                Ne = performance.now();
                const Et = Ne - It;
                ae.runAgentLoopBuildMs = Et, this._metricsService.distribution({
                  stat: "composer.submitChat.runAgentLoopBuildMs",
                  value: Et,
                  tags: de
                });
              }
            });
          }
          await mt, De !== void 0 && this._commitInteractiveChildInboxCursor(l, De.maxKey, c.signal);
        } catch (mt) {
          throw Le(mt), mt;
        } finally {
          this._pendingGoalMutations.delete(K), Le(), this._asyncOperationRegistry.exit(K, "network_stream_start"), this._asyncOperationRegistry.exit(K, "network_reliable_stream"), this._asyncOperationRegistry.exit(K, "network_client_init"), this._asyncOperationRegistry.exit(K, "agent_response_first_chunk"), this._asyncOperationRegistry.exit(K, "agent_response_next_chunk"), this._asyncOperationRegistry.exit(K, "agent_response_stream"), this._pendingAwaitTaskIdsByComposerId.delete(K), this._maybeDispatchBackgroundCompletions(K);
        }
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Wee(n, i, r);
      }
    }
    cloudHandoffStoreResume(t) {
      return t.createdFromBackgroundAgent?.shouldStreamMessages === !1 ? {
        resume: !0
      } : void 0;
    }
    async _maybeSurfaceInteractiveChildInbox(t) {
      try {
        if (!t.isRealUserSubmit || !this._experimentService.checkFeatureGate(Lul, {
          disableExposureLog: !0
        })) return;
        const e = t.composerHandle.data;
        if (!Bqk({
          composerId: t.composerHandle.composerId,
          subagentComposerIds: e.subagentComposerIds,
          interactiveChildInboxLastPresentedKey: e.interactiveChildInboxLastPresentedKey,
          hasInteractiveChildInboxActivity: e.hasInteractiveChildInboxActivity
        })) return;
        const n = this.cloudHandoffStoreResume(e),
          i = `${t.composerHandle.composerId}:${n?.resume === !0 ? "resume" : "self"}`;
        let r = this._agentStoreFilesDirByComposer.get(i);
        if (r === void 0) {
          if (r = await Sxi(this._commandService, t.composerHandle.composerId, "self", n), r === void 0) return;
          this._agentStoreFilesDirByComposer.set(i, r);
        }
        const s = await Qyf(this._fileService, {
          parentStoreFilesDir: r,
          cursor: t.composerHandle.data.interactiveChildInboxLastPresentedKey
        });
        return s === void 0 ? void 0 : {
          reminder: xJy({
            entryRelPaths: s.entryRelPaths,
            mountRoot: r
          }),
          maxKey: s.maxKey
        };
      } catch (e) {
        this._structuredLogService.warn("composer", "Failed to surface interactive-child inbox entries", {
          composerId: t.composerHandle.composerId,
          error: String(e)
        });
        return;
      }
    }
    _commitInteractiveChildInboxCursor(t, e, n) {
      if (n?.aborted === !0) return;
      const i = zqk(t.data.interactiveChildInboxLastPresentedKey, e);
      i !== void 0 && this._composerDataService.updateComposerDataSetStore(t, r => r("interactiveChildInboxLastPresentedKey", i));
    }
    async _commitPairedCloudChildInboxCursor(t, e) {
      const n = e.at(-1);
      if (n !== void 0) try {
        const i = await Sxi(this._commandService, t.composerId);
        if (i === void 0) return;
        const r = await Qyf(this._fileService, {
          parentStoreFilesDir: i,
          cursor: t.data.interactiveChildInboxLastPresentedKey
        });
        if (r === void 0) return;
        const s = new Set(e);
        r.entryRelPaths.some(a => a < n && !s.has(a)) || this._commitInteractiveChildInboxCursor(t, n);
      } catch (i) {
        this._structuredLogService.warn("composer", "Failed to settle paired cloud-child inbox cursor", {
          composerId: t.composerId,
          error: String(i)
        });
      }
    }
    _buildBackgroundTaskCompletionAction(t, e) {
      return new FI({
        action: {
          case: "backgroundTaskCompletionAction",
          value: new M$o({
            completions: t.map(n => jsI(n, e[n.taskId] ?? (n.subagentId === void 0 ? void 0 : e[n.subagentId])))
          })
        }
      });
    }
    async _runWakeupAction(t, e, n) {
      var i = [];
      try {
        const o = e.composerId,
          a = this._composerIdToAccessor.get(o);
        if (!a) return "skipped";
        const l = this._composerDataService.getComposerData(e),
          c = l?.conversationState ?? new mg(),
          u = n.abortController.signal,
          [d, h] = this._aiService.registerNewGeneration({
            generationUUID: xi(),
            metadata: {
              type: "composer",
              textDescription: "Background agent wakeup",
              isNAL: !0
            }
          }),
          p = () => {
            h.abort(u.reason);
          };
        u.aborted ? p() : u.addEventListener("abort", p, {
          once: !0
        });
        let f = !1,
          g = !1,
          _ = !1,
          b = !1;
        const y = CK(i, {
          [Symbol.dispose]: () => {
            u.removeEventListener("abort", p), this._aiService.removeInprogressAIGeneration(d), n.afterSettled?.({
              isCompleted: _,
              isAborted: g,
              errored: f
            });
          }
        });
        if (h.signal.aborted) return "skipped";
        const S = QKt(t, {
            requestId: d,
            composerId: o
          }),
          k = CK(i, Oy(S.withName("agent.request"))),
          T = CK(i, Oy(k.ctx.withName(n.spanName))).ctx;
        let I, A;
        try {
          if (I = await n.prepare?.(T, d), I === "skipped" || h.signal.aborted || (await this._reactiveStorageService.whenApplicationUserByokSecretsHydrated(), h.signal.aborted) || (A = await this._aiService.getModelDetails({
            composerId: o
          }), h.signal.aborted)) return "skipped";
        } catch (W) {
          throw bRb(W, d), W;
        }
        const P = e.data._checkpointEpoch ?? 0;
        let M = !1;
        const N = W => {
            this.handleConversationCheckpoint(W, e, A, P, T);
          },
          O = n.onCheckpoint === void 0 ? N : async W => {
            await n.onCheckpoint?.({
              checkpoint: W,
              applyDefault: () => N(W)
            });
          },
          U = () => {
            const W = {
              ...Q_(),
              type: qr.AI,
              text: "",
              createdAt: new Date().toISOString()
            };
            return this._composerDataService.appendComposerBubbles(e, [W]), this._composerDataService.updateComposerDataSetStore(e, z => {
              z("status", "generating"), z("generatingBubbleIds", K => K?.includes(W.bubbleId) ? K : [...(K ?? []), W.bubbleId]);
            }), W.bubbleId;
          },
          j = n.buildHooks({
            createEmptyAiBubble: U,
            kickoffMessageId: l?.createdFromBackgroundAgent?.kickoffMessageId
          }),
          $ = {
            onInteractionUpdate: W => {
              W.message.case === "userMessageAppended" && (M = !0), j.onInteractionUpdate(W);
            }
          };
        if (n.beforeClaim?.() === !1 || h.signal.aborted) return "skipped";
        b = !0, this._composerDataService.updateComposerDataSetStore(e, W => {
          W("chatGenerationUUID", d), W("latestChatGenerationUUID", d), W("lastUpdatedAt", Date.now());
        });
        const H = W_l({
          composerEventService: this._composerEventService,
          isGlass: !!this._environmentService.isGlass,
          generationUUID: d,
          workspaceIdentifier: e.data.workspaceIdentifier ?? _w(this._workspaceContextService.getWorkspace()),
          origin: "wakeup"
        });
        H.markSent();
        try {
          return await this._agentService.runAgentLoop(T, {
            userText: "",
            mode: this.getModeFromComposerMode(l?.unifiedMode ?? "agent"),
            selectedContext: new Xse(),
            requestContext: I?.requestContext,
            requestContextDecoration: hRb({
              smartModeClassifierAutoModeEnabled: rms(this._composerModesService, o)
            }),
            subagentSmartModeAutoRun: D4f(this._composerModesService, o),
            modelDetails: A,
            generationUUID: d,
            conversationId: o,
            messageId: n.messageId,
            abortController: h,
            onCheckpoint: O,
            resourceAccessor: a,
            conversationState: c,
            composerHandle: e,
            hooks: $,
            conversationActionOverride: n.action,
            subagentTypeName: void 0
          }), _ = !0, ods({
            composerHandle: e,
            isGlass: !!this._environmentService.isGlass,
            composerDataService: this._composerDataService,
            composerViewsService: this._composerViewsService,
            glassActiveAgentService: this._glassActiveAgentService
          }), await n.afterCompleted?.(), "completed";
        } catch (W) {
          if (h.signal.aborted && (n.skipOn === "abort" || W instanceof IS)) return g = !0, n.appendedMessageIsDelivered === !0 && M ? "completed" : "skipped";
          throw f = !0, bRb(W, d), W;
        } finally {
          this._pendingGoalMutations.delete(o), H.finish({
            composerId: o,
            isErrored: f,
            isAborted: g,
            isCompleted: _,
            diffEvents: [],
            startTime: void 0,
            generationUUID: d
          });
          const W = this._composerDataService.getComposerData(e),
            z = W?.chatGenerationUUID;
          z === d && this._composerDataService.updateComposerDataSetStore(e, Y => {
            Y("chatGenerationUUID", void 0);
          });
          const K = W?.latestChatGenerationUUID;
          b && !(z !== void 0 && z !== d || K !== void 0 && K !== d) && (_ || g || f) && this._onDidSettleWakeupTurn.fire({
            composerId: o,
            generationUUID: d,
            status: _ ? "completed" : f ? "error" : "aborted"
          }), n.finalizeStatusOnFailure === !0 && (g || f) && this._finalizeStatusAfterFailedBackgroundCompletion(e, g ? "user" : "error"), this._pendingAwaitTaskIdsByComposerId.delete(o), this._maybeDispatchBackgroundCompletions(o);
        }
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }
    async _runBackgroundTaskCompletionAction(t, e, n, i) {
      const r = e.composerId,
        s = new AbortController();
      this._completionAbortControllers.set(r, s);
      const o = [...i];
      return this._runWakeupAction(t, e, {
        spanName: "dispatchBackgroundTaskCompletionAction",
        action: n,
        messageId: `background-completion-${xi()}`,
        abortController: s,
        skipOn: "cancelled-error",
        prepare: async a => (await this._startMissingLocalExtensionHostsBounded(s.signal), await Lze(this._asyncOperationRegistry, r, "request_context_provider_wait", () => this._waitForPushRequestContextProviderRegistration(a, s.signal), {
          enteredAt: Date.now()
        }), {}),
        buildHooks: ({
          createEmptyAiBubble: a,
          kickoffMessageId: l
        }) => {
          const c = HsI(a);
          return {
            onInteractionUpdate: u => {
              if (this._handleAwaitCompletionSuppressionUpdate(r, u), u.message.case === "userMessageAppended") {
                const d = u.message.value.userMessage,
                  h = d?.isSimulatedMsg === !0 && d.simulatedMsgReason === Ou.BACKGROUND_TASK_COMPLETION;
                h && this._composerDataService.updateComposerDataSetStore(e, g => {
                  g("status", "generating");
                });
                const p = h ? o.shift() : void 0,
                  f = h ? c : a;
                this.handleUserMessageAppended(u.message.value, r, f, l, p);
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
    cancelBackgroundCompletionAction(t) {
      this._completionAbortControllers.get(t)?.abort(), this._subscriptionWakeupAbortControllers.get(t)?.abort();
    }