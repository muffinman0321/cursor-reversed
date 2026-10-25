const wa = NN(a, bD(jo, "loadConversation"));
                n.bubbleId && (await this._composerDataService.loadConversationFromBubble(Ue, n.bubbleId)), wa.end();
                const Ym = performance.now(),
                  vg = NN(a, bD(jo, "setupConversationState"));
                {
                  var c = [];
                  try {
                    const ad = NN(c, bD(vg, "clearErrorDetailsAndServiceStatusUpdatesFromLatestAIMessages"));
                    this._composerUtilsService.clearErrorDetailsAndServiceStatusUpdatesFromLatestAIMessages(Ue), this._composerDataService.updateComposerDataSetStore(Ue, Wf => Wf("submitErrorDetails", void 0));
                  } catch (ad) {
                    var l = ad,
                      u = !0;
                  } finally {
                    GZ(c, l, u);
                  }
                }
                const uO = !n.isResume && !n.skipClearInput && !n.bubbleId;
                let dO = xn.conversationState,
                  hO = !1,
                  iD;
                if (n.shouldCheckout && n.bubbleId) {
                  var h = [];
                  try {
                    const ad = NN(h, bD(vg, "createCheckoutCallback"));
                    iD = await this._composerCheckpointService.createCheckoutCallback(Ue, n.bubbleId, {
                      fromSubmitChat: !0,
                      checkpointValidation: n.checkpointValidation
                    }, ad.spanContext());
                  } catch (ad) {
                    var p = ad,
                      g = !0;
                  } finally {
                    GZ(h, p, g);
                  }
                }
                const FL = !n.bubbleId && !n.isResume ? xn.currentBubbleId : void 0;
                if (FL && this._composerDataService.getComposerBubbleUntracked(Ue, FL)?.isPlanExecution === !0) {
                  await this._composerUtilsService.removeMessagesAfterBubble(Ue, FL);
                  const Wf = this._composerDataService.getLoadedConversation(Ue);
                  let Dp = [];
                  for (let uf = Wf.length - 1; uf >= 0; uf--) {
                    const Ik = Wf[uf];
                    if (Ik?.todos && Ik.todos.length > 0) {
                      Dp = Ik.todos.map(UL => new Dx(UL));
                      break;
                    }
                  }
                  let S_;
                  for (const uf of Wf) if (uf?.toolFormerData?.tool === ct.TODO_WRITE && uf.todos && uf.todos.length > 0) {
                    S_ = uf.bubbleId;
                    break;
                  }
                  this._composerDataService.updateComposerData(Ue, {
                    todos: Dp,
                    firstTodoWriteBubble: S_
                  });
                }
                this._composerDataService.updateComposerDataSetStore(Ue, ad => {
                  ad("currentBubbleId", void 0), ad("latestCheckpointId", void 0);
                });
                let jB;
                if (n.bubbleId) {
                  const ad = n.bubbleId,
                    Wf = this._composerDataService.getComposerBubbleUntracked(Ue, ad),
                    Dp = xn.fullConversationHeadersOnly.findIndex(Yi => Yi.bubbleId === ad);
                  if (!Wf) throw new ECt("[composer] current bubble is undefined", {
                    errorType: "non_retriable",
                    errorCode: "composer_bubble_missing"
                  });
                  if (Wf.type !== kr.HUMAN) throw new ECt("[composer] cannot resubmit from non-human bubble", {
                    errorType: "non_retriable",
                    errorCode: "composer_resubmit_non_human"
                  });
                  const S_ = await this._composerAgentService.resolveRewindConversationState(this.toAgentContext(je, {
                      requestId: ke,
                      composerId: e
                    }), Ue, Wf),
                    uf = new Date().toISOString();
                  this._composerDataService.updateComposerBubble(Ue, ad, {
                    createdAt: uf,
                    routedModelLabel: void 0,
                    text: t,
                    richText: n.richText ?? t,
                    sentByVoiceCall: n.sentByVoiceCall || void 0
                  }, je.spanContext()), rS = {
                    ...Wf,
                    text: t,
                    richText: n.richText ?? t,
                    createdAt: uf,
                    routedModelLabel: void 0,
                    sentByVoiceCall: n.sentByVoiceCall || void 0
                  }, dO = S_, hO = !0;
                  const Ik = Dp !== -1 ? xn.fullConversationHeadersOnly[Dp + 1]?.bubbleId : void 0;
                  if (Ik && (await this._composerUtilsService.removeMessagesAfterBubble(Ue, Ik)), n.pendingServiceStatusUpdate) {
                    const Yi = {
                      ...Ef(),
                      type: kr.AI,
                      text: "",
                      createdAt: new Date().toISOString(),
                      serviceStatusUpdate: n.pendingServiceStatusUpdate
                    };
                    await this._composerDataService.appendComposerBubbles(Ue, [Yi], je.spanContext());
                  }
                  this._composerDataService.updateComposerDataSetStore(Ue, Yi => {
                    bh(() => {
                      Yi("conversationState", g5h(S_, Ue.data.conversationState)), Yi("_checkpointEpoch", (Ue.data._checkpointEpoch ?? 0) + 1);
                    });
                  }, {
                    reason: "restore_or_rewind",
                    hostOwned: "unknown"
                  });
                  const UL = this._composerDataService.getLoadedConversation(Ue),
                    er = UL.findIndex(Yi => Yi.bubbleId === ad),
                    po = er !== -1 ? UL.slice(0, er) : [];
                  let fi = [];
                  for (let Yi = po.length - 1; Yi >= 0; Yi--) {
                    const vs = po[Yi];
                    if (vs && vs.todos && vs.todos.length > 0) {
                      fi = vs.todos.map(qc => new Dx(qc));
                      break;
                    }
                  }
                  let cn;
                  for (let Yi = 0; Yi < po.length; Yi++) {
                    const vs = po[Yi];
                    if (vs && vs.toolFormerData && vs.toolFormerData.tool === ct.TODO_WRITE && vs.todos && vs.todos.length > 0) {
                      cn = vs.bubbleId;
                      break;
                    }
                  }
                  if (n.isPlanExecution) {
                    const Yi = xn.todos ?? [];
                    Yi.length > 0 && (fi = Yi.map(vs => new Dx(vs))), cn = cn ?? xn.firstTodoWriteBubble;
                  }
                  this._composerDataService.updateComposerData(Ue, {
                    todos: fi,
                    firstTodoWriteBubble: cn
                  });
                  const Xi = Wf.contextWindowStatusAtCreation;
                  Xi && this._composerDataService.updateComposerData(Ue, {
                    contextUsagePercent: Xi.percentageRemainingFloat !== void 0 ? 100 - Xi.percentageRemainingFloat : 100 - Xi.percentageRemaining,
                    contextTokensUsed: Xi.tokensUsed,
                    contextTokenLimit: Xi.tokenLimit
                  });
                } else if (n?.isResume) {
                  if (rS = this._composerDataService.getLastHumanBubble(Ue), !rS) throw new ECt("No human message found for resume", {
                    errorType: "non_retriable",
                    errorCode: "resume_human_message_missing"
                  });
                } else {
                  let ad = this._composerDataService.getContextWindowStatus(e),
                    Wf;
                  if (ad !== void 0) {
                    const {
                      percentageRemaining: uf,
                      tokensUsed: Ik,
                      tokenLimit: UL
                    } = ad;
                    Wf = {
                      percentageRemaining: Math.floor(uf),
                      percentageRemainingFloat: uf,
                      tokensUsed: Ik,
                      tokenLimit: UL
                    };
                  }
                  const Dp = Ef(),
                    S_ = xZ(n?.simulatedMsgReason, n?.simulatedMessageMetadata);
                  if (rS = {
                    ...Dp,
                    bubbleId: n.forceBubbleId ?? Dp.bubbleId,
                    richText: n.richText ?? t,
                    text: t,
                    context: dL_(n.contextOverride ?? PI(xn.context), {
                      activeCustomMode: S_ === void 0 ? OS : void 0,
                      customModesEnabled: nM
                    }),
                    tokenDetailsUpUntilHere: xn.tokenDetails,
                    tokenCountUpUntilHere: xn.tokenCount,
                    agentMode: cpe(n.unifiedModeOverride ?? xn.unifiedMode),
                    requestId: ke,
                    modelInfo: {
                      modelName: Ha.modelName ?? ""
                    },
                    createdAt: new Date().toISOString(),
                    contextWindowStatusAtCreation: Wf,
                    isPlanExecution: n.isPlanExecution ?? !1,
                    planUri: n.planUri,
                    planTitle: n.planTitle,
                    conversationState: TTe(dO),
                    capabilityType: n.forceSummarization ? fs.SUMMARIZATION : void 0,
                    ...(S_ ?? {}),
                    ...(n?.sentByVoiceCall === !0 && {
                      sentByVoiceCall: !0
                    }),
                    ...(n?.steerIntent === !0 ? {
                      isSteer: !0,
                      isOptimistic: !0
                    } : {})
                  }, me) await this._composerDataService.appendComposerBubbles(Ue, [rS], je.spanContext());else {
                    const uf = rS.bubbleId;
                    jB = this._composerDataService.appendComposerBubbles(Ue, [rS], je.spanContext()).then(() => !0, Ik => (this._structuredLogService.warn("composer", "Failed to persist submitted human message", {
                      composerId: e,
                      bubbleId: uf,
                      errorMessage: Ik instanceof Error ? Ik.message : String(Ik)
                    }), !1));
                  }
                  n._internalPreserveDraft || this.composerContextService.removeNonPersistentContext(Ue), uO && this._composerUtilsService.clearText(Ue), this._composerDataService.updateComposerData(Ue, {
                    isDraft: !1
                  });
                }
                n._internalOnMessageRendered?.(), n._internalOnGenerationClaimed?.(), _rr(() => this._composerViewsService.triggerScrollToBottom(Ue));
                const F9 = performance.now() - vi;
                if (this._composerLogService.debug(`[composer.submitChat] Time between function start and adding human message: ${F9}ms`), this._metricsService.distribution({
                  stat: "composer.submitChat.timeToAddHumanBubble",
                  value: F9
                }), this._workbenchEnvironmentService.isGlass) {
                  var f = [];
                  try {
                    const ad = NN(f, bD(jo, "ensureWorkspaceTransportReady")),
                      Wf = this._workspaceConnectionService.connectionState.value,
                      Dp = this._workspaceConnectionService.requiresTransportReadiness,
                      S_ = Dp && this._workspaceConnectionService.automaticReconnectInBackground,
                      uf = Wf !== "connected" || this._workspaceConnectionService.isResolveAttemptActive;
                    if (Dp && !S_ && Wf === "disconnected") await this._workspaceConnectionService.repairConnection({
                      skipCheapRetry: !0,
                      waitForCompletion: !0
                    });else if (S_) {
                      uf && this._composerDataService.updateComposerDataSetStore(Ue, er => {
                        er("connectionState", "reconnecting"), er("reconnectTrigger", {
                          errorClass: "WorkspaceConnectionRepair",
                          originatingRequestId: ke,
                          attemptRequestId: ke
                        });
                      });
                      const Ik = new So(),
                        UL = this._composerEventService.onDidComposerStopGenerating(er => {
                          er.composerId === e && er.hadActiveGeneration && Ik.cancel();
                        });
                      try {
                        const er = zl !== void 0 && !Ro ? zl : this._workspaceConnectionService.ensureTransportReady(Ik.token),
                          po = await Pk(er, Ik.token, "cancelled").catch(fi => {
                            if (Ia(fi)) return "cancelled";
                            throw Kd(fi), fi;
                          });
                        if (po === "cancelled" || nS.signal.aborted || Ue.data.status !== "generating" || Ue.data.chatGenerationUUID !== ke) return;
                        if (po === "disconnected") {
                          const fi = new HM("Workspace connection could not be restored before submission.", {
                            requestId: ke,
                            displayInfo: {
                              title: "Workspace Disconnected",
                              detail: "Could not connect to the workspace.",
                              isRetryable: !0
                            }
                          });
                          throw Kd(fi), fi;
                        }
                      } finally {
                        Mk(UL, Ik), Ue.data.reconnectTrigger?.originatingRequestId === ke && this._composerDataService.updateComposerDataSetStore(Ue, er => {
                          er("connectionState", "connected"), er("reconnectTrigger", void 0);
                        });
                      }
                    }
                  } catch (ad) {
                    var v = ad,
                      b = !0;
                  } finally {
                    GZ(f, v, b);
                  }
                }
                if (JH = performance.now(), Fc = XN.map(ad => setTimeout(() => {
                  const Wf = ad / 1e3;
                  this._metricsService.increment({
                    stat: "composer.submitChat.hang_s",
                    tags: {
                      thresholdSec: String(Wf),
                      model: Gg,
                      chatService: QH,
                      runtime: gh,
                      isWorktree: nx,
                      ...(Jn ? {
                        remoteType: Jn
                      } : {})
                    }
                  }), this._structuredLogService.warn("composer", `No first token received within ${Wf}s`, {
                    requestId: ke,
                    composerId: e,
                    thresholdMs: ad,
                    chatService: QH
                  });
                }, ad)), vg.end(), this._metricsService.distribution({
                  stat: "composer.submitChat.setupConversationStateMs",
                  value: performance.now() - Ym,
                  tags: {
                    model: Gg,
                    runtime: this._getAgentRuntimeTag()
                  }
                }), this._detachReservedWorktreeAfterNewIteration(Ue), n.checkoutToBranch !== void 0) {
                  var y = [];
                  try {
                    const ad = NN(y, bD(jo, "checkoutToBranch"));
                    let Wf = !1;
                    try {
                      const Dp = n.checkoutToBranch;
                      await this._checkoutProviderService.checkout({
                        resolveConflict: async () => {
                          Wf = !0;
                          const S_ = [{
                            label: "Stash Changes",
                            description: "Save changes to a stash and restore them later",
                            id: "stash"
                          }, {
                            label: "Commit Changes",
                            description: "Create a checkpoint commit with your current changes",
                            id: "commit"
                          }, {
                            label: "Discard Changes",
                            description: "Permanently discard your current changes before switching branches",
                            id: "discard"
                          }, {
                            label: "Cancel",
                            description: "Cancel the checkout operation",
                            id: _hs
                          }];
                          return (await this._quickInputService.pick(S_, {
                            placeHolder: `Local changes detected before checking out ${Dp}.`,
                            ignoreFocusLost: !0
                          }))?.id ?? _hs;
                        }
                      }, Dp);
                    } catch (Dp) {
                      this._composerLogService.error("[composer] Failed to checkout branch", Dp), Dp instanceof Error && Dp.message === "Aborting checkout" || this._notificationService.error(`Failed to checkout branch "${n.checkoutToBranch}".`);
                    }
                    ad.setAttribute("conflictPromptShown", Wf);
                  } catch (ad) {
                    var w = ad,
                      E = !0;
                  } finally {
                    GZ(y, w, E);
                  }
                }
                if (iD) {
                  var x = [];
                  try {
                    const ad = NN(x, bD(jo, "checkout"));
                    await iD(), this._composerViewsService.triggerScrollToBottom(Ue);
                  } catch (ad) {
                    var A = ad,
                      M = !0;
                  } finally {
                    GZ(x, A, M);
                  }
                }
                if (n.skipFocusAfterSubmission || this._composerViewsService.focus(e, !0), !n.isResume) {
                  if (me) {
                    const Dp = new So(),
                      S_ = this._composerEventService.onDidComposerStopGenerating(Ik => {
                        Ik.composerId === e && Ik.hadActiveGeneration && Dp.cancel();
                      }),
                      uf = () => !nS.signal.aborted && Ue.data.status === "generating" && Ue.data.chatGenerationUUID === ke;
                    try {
                      await this._composerCheckpointService.updateComposerBubbleCheckpoint(Ue.composerId, rS.bubbleId, {
                        shouldContinue: uf
                      }, je.spanContext(), Dp.token);
                    } catch (Ik) {
                      if (!Ia(Ik)) throw Ik;
                    } finally {
                      Mk(S_, Dp);
                    }
                  } else {
                    const Dp = rS.bubbleId;
                    (jB ?? Promise.resolve(!0)).then(S_ => {
                      if (S_) return this._composerCheckpointService.updateComposerBubbleCheckpoint(Ue.composerId, Dp, void 0, je.spanContext()).catch(uf => {
                        if (!Ia(uf)) {
                          if (uf instanceof hTt) {
                            this._structuredLogService.debug("composer", "Skipped checkpoint for submitted message: workspace files unavailable", {
                              composerId: e,
                              bubbleId: Dp
                            });
                            return;
                          }
                          this._structuredLogService.warn("composer", "Failed to create checkpoint for submitted message", {
                            composerId: e,
                            bubbleId: Dp,
                            errorMessage: uf instanceof Error ? uf.message : String(uf)
                          });
                        }
                      });
                    });
                  }
                  const ad = xn.fullConversationHeadersOnly.length === 1,
                    Wf = xn.subagentInfo?.subagentTypeName === gN;
                  ad && Wf ? this.shouldRenameComposer(Ue) && this.renameComposer(Ue).catch(Dp => this._logService.error("[composer] Error in side-chat tab rename:", Dp)) : ad && xn.name ? (n.bubbleId || BPo(xn)) && (this._composerDataService.updateComposerDataSetStore(Ue, S_ => S_("name", void 0)), this.shouldRenameComposer(Ue, rS.bubbleId) && this.renameComposer(Ue).catch(S_ => this._composerLogService.error("[composer] Error in early tab rename on resubmit:", S_))) : this.shouldRenameComposer(Ue) && this.renameComposer(Ue).catch(Dp => this._composerLogService.error("[composer] Error in early tab rename:", Dp));
                }
                if (nS.signal.aborted || Ue.data.status !== "generating" || Ue.data.chatGenerationUUID !== ke) {
                  mt = !1;
                  return;
                }
                const eW = performance.now() - vi;
                if (this._composerLogService.debug(`[composer.submitChat] Time between function start and handling context / checkpoints: ${eW}ms`), this._metricsService.distribution({
                  stat: "composer.submitChat.timeToHandleContextAndCheckpoints",
                  value: eW
                }), !this.shouldSkipCapabilities(n.capabilityProcessesToSkip, "before-submit-chat")) {
                  this._asyncOperationRegistry.enter(e, "capability_before_submit_chat");
                  try {
                    if (await this._composerUtilsService.runCapabilitiesForProcess(Ue, "before-submit-chat", {
                      composerId: e,
                      humanBubbleId: rS.bubbleId,
                      submitChatProps: {
                        text: t,
                        extra: n
                      },
                      parentSpanCtx: jo
                    })) {
                      Ic && Hl !== void 0 && this._composerDataService.updateComposerDataSetStore(Ue, Wf => {
                        Wf("chatGenerationUUID", Hl), Wf("latestChatGenerationUUID", Hl), Wf("connectionState", Sv), Wf("reconnectTrigger", MT);
                      }), ok = !0, u_ = !0;
                      return;
                    }
                  } catch (ad) {
                    this._composerLogService.error("[composer] error running capabilities for before-submit-chat", ad), this._structuredLogService.error("composer", "Error in before-submit-chat capability", ad instanceof Error ? ad : void 0, {
                      requestId: ke,
                      composerId: e,
                      errorMessage: String(ad),
                      isConnectError: ad instanceof Wo
                    });
                    const Wf = nS.getReason();
                    if (mrr(ad, Wf) ? (Wv = !0, Fa("cancelled", void 0, {
                      cancel_source: X6n(ad, Wf)
                    })) : (iS = !0, Fa("error", this.classifyTurnError(ad))), Ic && Ue.data.conversationActionManager !== void 0) {
                      const S_ = Ue.data.chatGenerationUUID,
                        uf = {
                          activeRequestId: S_,
                          hasPendingQuestionnaire: Ic,
                          errorType: ad instanceof Error ? ad.name : typeof ad
                        };
                      this.logClientStreamAbort({
                        composerId: e,
                        requestId: S_,
                        source: "before_submit_chat_error_abort",
                        metadata: uf
                      }), Ue.data.conversationActionManager.abort("before_submit_chat_error");
                    }
                    ad instanceof Wo && (Kd(ad), this.handleAbortChat(Ue, {
                      humanBubbleId: rS.bubbleId
                    }));
                    return;
                  } finally {
                    this._asyncOperationRegistry.exit(e, "capability_before_submit_chat");
                  }
                }
                const pO = performance.now();
                an = pO - vi;
                const Qb = NN(a, bD(jo, "abortChatAndWaitForFinish"));
                if (Qb.setAttribute("pendingQuestionnaire", Ic), this._structuredLogService.info("composer", "Aborting current chat", {
                  requestId: ke,
                  composerId: e
                }), Ic && Ue.data.conversationActionManager) Vu && this._skipHandleAbortChat.add(Vu), await this.waitForComposerStreamFinish(Ue, e, ad => !Vu || ad === Vu, this._streamFinishWaitTimeoutMs, Eu);else if (n?.isAutoQueuedDispatch === !0 && ml === void 0 && Hl !== void 0 && this._aiService.inprogressAIGenerations.value.some(ad => ad.generationUUID === Hl) && this._experimentService.checkFeatureGate("agent_queued_prompt_new_request_id", {
                  disableExposureLog: !0
                })) {
                  const ad = performance.now(),
                    Wf = await this.waitForComposerStreamFinish(Ue, e, S_ => S_ === Hl, this._streamFinishWaitTimeoutMs, Eu),
                    Dp = performance.now() - ad;
                  Qb.setAttribute("queuedDispatchDrainWaitMs", Dp), Qb.setAttribute("queuedDispatchDrainTimedOut", !Wf), Wf ? this._structuredLogService.info("composer", "Waited for previous completed stream to drain before queued dispatch", {
                    requestId: ke,
                    composerId: e,
                    previousRequestId: Hl,
                    waitMs: Dp
                  }) : this._structuredLogService.warn("composer", "Timed out waiting for previous completed stream to drain; queued dispatch will cancel its post-turn tail", {
                    requestId: ke,
                    composerId: e,
                    previousRequestId: Hl,
                    waitMs: Dp,
                    timeoutMs: this._streamFinishWaitTimeoutMs
                  });
                } else await this.abortChatAndWaitForFinish(Ue, Vu, void 0, Qb, Eu);
                if (cp.dispose(), n.bubbleId === void 0) {
                  const ad = this._composerDataService.getComposerData(Ue);
                  ad && (dO = ad.conversationState, this._composerDataService.updateComposerBubbleSetStore(Ue, rS.bubbleId, Wf => Wf("conversationState", TTe(dO))));
                }
                Qb.end();
                const BL = performance.now() - pO;
                if (pn = BL, this._metricsService.distribution({
                  stat: "composer.submitChat.abortChatAndWaitForFinish",
                  value: BL
                }), this._structuredLogService.info("composer", "Aborted current chat", {
                  requestId: ke,
                  composerId: e,
                  abortTimeMs: BL
                }), nS.signal.aborted || Ue.data.status !== "generating" || Ue.data.chatGenerationUUID !== ke) {
                  mt = !1;
                  return;
                }
                Dc.localMode && (Ic || this._abortLocalModeRunController(e, {
                  reason: "replaced_by_new_turn"
                }), this._localModeRunAbortControllers.set(e, {
                  generationUUID: ke,
                  abortController: nS
                }));
                const VB = NN(a, bD(jo, "aiService")),
                  [tW, Zv] = this._aiService.registerNewGeneration({
                    generationUUID: ke,
                    metadata: {
                      type: "composer",
                      textDescription: t,
                      isNAL: !0
                    },
                    rerunQuery: GB
                  });
                tx = Zv, at = !0;
                const Ek = () => {
                  const ad = Zv.signal.reason;
                  return typeof ad == "string" ? ad : nS.getReason();
                };
                $1 = new GNe(e, Zv, this._instantiationService, ke), this._composerDataService.updateComposerDataSetStore(Ue, ad => ad("conversationActionManager", $1)), VB.end();
                let Oy = [];
                const W1 = rS?.isSimulatedMsg === !0,
                  ak = nM && !W1 ? OS === Ll && om !== void 0 ? await om : await v5h(OS, this._cursorRulesService) : void 0;
                nM && !W1 && OS != null && ak === void 0 && (this._structuredLogService.warn("composer", "Active custom mode did not resolve for prompt; no mode context this turn", {
                  requestId: ke,
                  composerId: e,
                  customModeSource: OS.mode.source,
                  isAbsoluteSkillPath: OS.mode.skillFilename !== void 0 && (su.isAbsolute(OS.mode.skillFilename) || rw.isAbsolute(OS.mode.skillFilename)),
                  lifecycle: OS.lifecycle
                }), this._notificationService.notify({
                  severity: _i.Info,
                  message: `'${OS.mode.label}' mode couldn't be applied \u2014 its skill file may have been renamed or removed. Message sent without it.`
                }), Ue.setData("activeCustomMode", null));
                const mO = OS != null && yE != null && i7e(yE, OS.mode) ? void 0 : yE,
                  gO = nM ? pYv({
                    committed: WB,
                    draft: ak ?? null
                  }) : void 0,
                  fO = gO === void 0 ? void 0 : gYv(gO),
                  CP = nM ? bYv({
                    activeCustomMode: ak !== void 0 ? OS : void 0,
                    pendingExitedCustomMode: mO,
                    nextMode: cpe(xn.unifiedMode),
                    isSimulatedMessage: W1
                  }) : void 0,
                  vO = gO !== void 0;