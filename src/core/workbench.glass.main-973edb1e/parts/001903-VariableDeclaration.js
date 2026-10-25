const ga = PF(a, D3(nr, "loadConversation"));
                n.bubbleId && (await this._composerDataService.loadConversationFromBubble(Le, n.bubbleId)), ga.end();
                const th = performance.now(),
                  Hh = PF(a, D3(nr, "setupConversationState"));
                {
                  var l = [];
                  try {
                    const $c = PF(l, D3(Hh, "clearErrorDetailsAndServiceStatusUpdatesFromLatestAIMessages"));
                    this._composerUtilsService.clearErrorDetailsAndServiceStatusUpdatesFromLatestAIMessages(Le), this._composerDataService.updateComposerDataSetStore(Le, tm => tm("submitErrorDetails", void 0));
                  } catch ($c) {
                    var c = $c,
                      u = !0;
                  } finally {
                    Sle(l, c, u);
                  }
                }
                const lb = !n.isResume && !n.skipClearInput && !n.bubbleId;
                let s1 = on.conversationState,
                  yv = !1,
                  $v;
                if (n.shouldCheckout && n.bubbleId) {
                  var d = [];
                  try {
                    const $c = PF(d, D3(Hh, "createCheckoutCallback"));
                    $v = await this._composerCheckpointService.createCheckoutCallback(Le, n.bubbleId, {
                      fromSubmitChat: !0,
                      checkpointValidation: n.checkpointValidation
                    }, $c.spanContext());
                  } catch ($c) {
                    var h = $c,
                      p = !0;
                  } finally {
                    Sle(d, h, p);
                  }
                }
                const qy = !n.bubbleId && !n.isResume ? on.currentBubbleId : void 0;
                if (qy && this._composerDataService.getComposerBubbleUntracked(Le, qy)?.isPlanExecution === !0) {
                  await this._composerUtilsService.removeMessagesAfterBubble(Le, qy);
                  const tm = this._composerDataService.getLoadedConversation(Le);
                  let Ld = [];
                  for (let gm = tm.length - 1; gm >= 0; gm--) {
                    const Nf = tm[gm];
                    if (Nf?.todos && Nf.todos.length > 0) {
                      Ld = Nf.todos.map(a1 => new lM(a1));
                      break;
                    }
                  }
                  let Df;
                  for (const gm of tm) if (gm?.toolFormerData?.tool === St.TODO_WRITE && gm.todos && gm.todos.length > 0) {
                    Df = gm.bubbleId;
                    break;
                  }
                  this._composerDataService.updateComposerData(Le, {
                    todos: Ld,
                    firstTodoWriteBubble: Df
                  });
                }
                this._composerDataService.updateComposerDataSetStore(Le, $c => {
                  $c("currentBubbleId", void 0), $c("latestCheckpointId", void 0);
                });
                let V1;
                if (n.bubbleId) {
                  const $c = n.bubbleId,
                    tm = this._composerDataService.getComposerBubbleUntracked(Le, $c),
                    Ld = on.fullConversationHeadersOnly.findIndex(or => or.bubbleId === $c);
                  if (!tm) throw new uzt("[composer] current bubble is undefined", {
                    errorType: "non_retriable",
                    errorCode: "composer_bubble_missing"
                  });
                  if (tm.type !== qr.HUMAN) throw new uzt("[composer] cannot resubmit from non-human bubble", {
                    errorType: "non_retriable",
                    errorCode: "composer_resubmit_non_human"
                  });
                  const Df = await this._composerAgentService.resolveRewindConversationState(this.toAgentContext(_e, {
                      requestId: pe,
                      composerId: t
                    }), Le, tm),
                    gm = new Date().toISOString();
                  this._composerDataService.updateComposerBubble(Le, $c, {
                    createdAt: gm,
                    routedModelLabel: void 0,
                    text: e,
                    richText: n.richText ?? e,
                    sentByVoiceCall: n.sentByVoiceCall || void 0
                  }, _e.spanContext()), Jd = {
                    ...tm,
                    text: e,
                    richText: n.richText ?? e,
                    createdAt: gm,
                    routedModelLabel: void 0,
                    sentByVoiceCall: n.sentByVoiceCall || void 0
                  }, s1 = Df, yv = !0;
                  const Nf = Ld !== -1 ? on.fullConversationHeadersOnly[Ld + 1]?.bubbleId : void 0;
                  if (Nf && (await this._composerUtilsService.removeMessagesAfterBubble(Le, Nf)), n.pendingServiceStatusUpdate) {
                    const or = {
                      ...Q_(),
                      type: qr.AI,
                      text: "",
                      createdAt: new Date().toISOString(),
                      serviceStatusUpdate: n.pendingServiceStatusUpdate
                    };
                    await this._composerDataService.appendComposerBubbles(Le, [or], _e.spanContext());
                  }
                  this._composerDataService.updateComposerDataSetStore(Le, or => {
                    Am(() => {
                      or("conversationState", HDf(Df, Le.data.conversationState)), or("_checkpointEpoch", (Le.data._checkpointEpoch ?? 0) + 1);
                    });
                  }, {
                    reason: "restore_or_rewind",
                    hostOwned: "unknown"
                  });
                  const a1 = this._composerDataService.getLoadedConversation(Le),
                    Er = a1.findIndex(or => or.bubbleId === $c),
                    Go = Er !== -1 ? a1.slice(0, Er) : [];
                  let Wi = [];
                  for (let or = Go.length - 1; or >= 0; or--) {
                    const ns = Go[or];
                    if (ns && ns.todos && ns.todos.length > 0) {
                      Wi = ns.todos.map(Ea => new lM(Ea));
                      break;
                    }
                  }
                  let Dn;
                  for (let or = 0; or < Go.length; or++) {
                    const ns = Go[or];
                    if (ns && ns.toolFormerData && ns.toolFormerData.tool === St.TODO_WRITE && ns.todos && ns.todos.length > 0) {
                      Dn = ns.bubbleId;
                      break;
                    }
                  }
                  if (n.isPlanExecution) {
                    const or = on.todos ?? [];
                    or.length > 0 && (Wi = or.map(ns => new lM(ns))), Dn = Dn ?? on.firstTodoWriteBubble;
                  }
                  this._composerDataService.updateComposerData(Le, {
                    todos: Wi,
                    firstTodoWriteBubble: Dn
                  });
                  const Oi = tm.contextWindowStatusAtCreation;
                  Oi && this._composerDataService.updateComposerData(Le, {
                    contextUsagePercent: Oi.percentageRemainingFloat !== void 0 ? 100 - Oi.percentageRemainingFloat : 100 - Oi.percentageRemaining,
                    contextTokensUsed: Oi.tokensUsed,
                    contextTokenLimit: Oi.tokenLimit
                  });
                } else if (n?.isResume) {
                  if (Jd = this._composerDataService.getLastHumanBubble(Le), !Jd) throw new uzt("No human message found for resume", {
                    errorType: "non_retriable",
                    errorCode: "resume_human_message_missing"
                  });
                } else {
                  let $c = this._composerDataService.getContextWindowStatus(t),
                    tm;
                  if ($c !== void 0) {
                    const {
                      percentageRemaining: gm,
                      tokensUsed: Nf,
                      tokenLimit: a1
                    } = $c;
                    tm = {
                      percentageRemaining: Math.floor(gm),
                      percentageRemainingFloat: gm,
                      tokensUsed: Nf,
                      tokenLimit: a1
                    };
                  }
                  const Ld = Q_(),
                    Df = ile(n?.simulatedMsgReason, n?.simulatedMessageMetadata);
                  if (Jd = {
                    ...Ld,
                    bubbleId: n.forceBubbleId ?? Ld.bubbleId,
                    richText: n.richText ?? e,
                    text: e,
                    context: Ps0(n.contextOverride ?? SS(on.context), {
                      activeCustomMode: Df === void 0 ? ya : void 0,
                      customModesEnabled: Tm
                    }),
                    tokenDetailsUpUntilHere: on.tokenDetails,
                    tokenCountUpUntilHere: on.tokenCount,
                    agentMode: ZCe(n.unifiedModeOverride ?? on.unifiedMode),
                    requestId: pe,
                    modelInfo: {
                      modelName: Zs.modelName ?? ""
                    },
                    createdAt: new Date().toISOString(),
                    contextWindowStatusAtCreation: tm,
                    isPlanExecution: n.isPlanExecution ?? !1,
                    planUri: n.planUri,
                    planTitle: n.planTitle,
                    conversationState: HFe(s1),
                    capabilityType: n.forceSummarization ? lo.SUMMARIZATION : void 0,
                    ...(Df ?? {}),
                    ...(n?.sentByVoiceCall === !0 && {
                      sentByVoiceCall: !0
                    }),
                    ...(n?.steerIntent === !0 ? {
                      isSteer: !0,
                      isOptimistic: !0
                    } : {})
                  }, ae) await this._composerDataService.appendComposerBubbles(Le, [Jd], _e.spanContext());else {
                    const gm = Jd.bubbleId;
                    V1 = this._composerDataService.appendComposerBubbles(Le, [Jd], _e.spanContext()).then(() => !0, Nf => (this._structuredLogService.warn("composer", "Failed to persist submitted human message", {
                      composerId: t,
                      bubbleId: gm,
                      errorMessage: Nf instanceof Error ? Nf.message : String(Nf)
                    }), !1));
                  }
                  n._internalPreserveDraft || this.composerContextService.removeNonPersistentContext(Le), lb && this._composerUtilsService.clearText(Le), this._composerDataService.updateComposerData(Le, {
                    isDraft: !1
                  });
                }
                n._internalOnMessageRendered?.(), n._internalOnGenerationClaimed?.(), phs(() => this._composerViewsService.triggerScrollToBottom(Le));
                const fy = performance.now() - Bn;
                if (this._composerLogService.debug(`[composer.submitChat] Time between function start and adding human message: ${fy}ms`), this._metricsService.distribution({
                  stat: "composer.submitChat.timeToAddHumanBubble",
                  value: fy
                }), this._workbenchEnvironmentService.isGlass) {
                  var f = [];
                  try {
                    const $c = PF(f, D3(nr, "ensureWorkspaceTransportReady")),
                      tm = this._workspaceConnectionService.connectionState.value,
                      Ld = this._workspaceConnectionService.requiresTransportReadiness,
                      Df = Ld && this._workspaceConnectionService.automaticReconnectInBackground,
                      gm = tm !== "connected" || this._workspaceConnectionService.isResolveAttemptActive;
                    if (Ld && !Df && tm === "disconnected") await this._workspaceConnectionService.repairConnection({
                      skipCheapRetry: !0,
                      waitForCompletion: !0
                    });else if (Df) {
                      gm && this._composerDataService.updateComposerDataSetStore(Le, Er => {
                        Er("connectionState", "reconnecting"), Er("reconnectTrigger", {
                          errorClass: "WorkspaceConnectionRepair",
                          originatingRequestId: pe,
                          attemptRequestId: pe
                        });
                      });
                      const Nf = new Al(),
                        a1 = this._composerEventService.onDidComposerStopGenerating(Er => {
                          Er.composerId === t && Er.hadActiveGeneration && Nf.cancel();
                        });
                      try {
                        const Er = go !== void 0 && !Or ? go : this._workspaceConnectionService.ensureTransportReady(Nf.token),
                          Go = await QE(Er, Nf.token, "cancelled").catch(Wi => {
                            if (Ra(Wi)) return "cancelled";
                            throw bo(Wi), Wi;
                          });
                        if (Go === "cancelled" || Fc.signal.aborted || Le.data.status !== "generating" || Le.data.chatGenerationUUID !== pe) return;
                        if (Go === "disconnected") {
                          const Wi = new uL("Workspace connection could not be restored before submission.", {
                            requestId: pe,
                            displayInfo: {
                              title: "Workspace Disconnected",
                              detail: "Could not connect to the workspace.",
                              isRetryable: !0
                            }
                          });
                          throw bo(Wi), Wi;
                        }
                      } finally {
                        x1(a1, Nf), Le.data.reconnectTrigger?.originatingRequestId === pe && this._composerDataService.updateComposerDataSetStore(Le, Er => {
                          Er("connectionState", "connected"), Er("reconnectTrigger", void 0);
                        });
                      }
                    }
                  } catch ($c) {
                    var g = $c,
                      _ = !0;
                  } finally {
                    Sle(f, g, _);
                  }
                }
                if (Zg = performance.now(), _r = Ag.map($c => setTimeout(() => {
                  const tm = $c / 1e3;
                  this._metricsService.increment({
                    stat: "composer.submitChat.hang_s",
                    tags: {
                      thresholdSec: String(tm),
                      model: hl,
                      chatService: jv,
                      runtime: As,
                      isWorktree: _g,
                      ...(vn ? {
                        remoteType: vn
                      } : {})
                    }
                  }), this._structuredLogService.warn("composer", `No first token received within ${tm}s`, {
                    requestId: pe,
                    composerId: t,
                    thresholdMs: $c,
                    chatService: jv
                  });
                }, $c)), Hh.end(), this._metricsService.distribution({
                  stat: "composer.submitChat.setupConversationStateMs",
                  value: performance.now() - th,
                  tags: {
                    model: hl,
                    runtime: this._getAgentRuntimeTag()
                  }
                }), this._detachReservedWorktreeAfterNewIteration(Le), n.checkoutToBranch !== void 0) {
                  var b = [];
                  try {
                    const $c = PF(b, D3(nr, "checkoutToBranch"));
                    let tm = !1;
                    try {
                      const Ld = n.checkoutToBranch;
                      await this._checkoutProviderService.checkout({
                        resolveConflict: async () => {
                          tm = !0;
                          const Df = [{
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
                            id: xHe
                          }];
                          return (await this._quickInputService.pick(Df, {
                            placeHolder: `Local changes detected before checking out ${Ld}.`,
                            ignoreFocusLost: !0
                          }))?.id ?? xHe;
                        }
                      }, Ld);
                    } catch (Ld) {
                      this._composerLogService.error("[composer] Failed to checkout branch", Ld), Ld instanceof Error && Ld.message === "Aborting checkout" || this._notificationService.error(`Failed to checkout branch "${n.checkoutToBranch}".`);
                    }
                    $c.setAttribute("conflictPromptShown", tm);
                  } catch ($c) {
                    var y = $c,
                      S = !0;
                  } finally {
                    Sle(b, y, S);
                  }
                }
                if ($v) {
                  var k = [];
                  try {
                    const $c = PF(k, D3(nr, "checkout"));
                    await $v(), this._composerViewsService.triggerScrollToBottom(Le);
                  } catch ($c) {
                    var w = $c,
                      T = !0;
                  } finally {
                    Sle(k, w, T);
                  }
                }
                if (n.skipFocusAfterSubmission || this._composerViewsService.focus(t, !0), !n.isResume) {
                  if (ae) {
                    const Ld = new Al(),
                      Df = this._composerEventService.onDidComposerStopGenerating(Nf => {
                        Nf.composerId === t && Nf.hadActiveGeneration && Ld.cancel();
                      }),
                      gm = () => !Fc.signal.aborted && Le.data.status === "generating" && Le.data.chatGenerationUUID === pe;
                    try {
                      await this._composerCheckpointService.updateComposerBubbleCheckpoint(Le.composerId, Jd.bubbleId, {
                        shouldContinue: gm
                      }, _e.spanContext(), Ld.token);
                    } catch (Nf) {
                      if (!Ra(Nf)) throw Nf;
                    } finally {
                      x1(Df, Ld);
                    }
                  } else {
                    const Ld = Jd.bubbleId;
                    (V1 ?? Promise.resolve(!0)).then(Df => {
                      if (Df) return this._composerCheckpointService.updateComposerBubbleCheckpoint(Le.composerId, Ld, void 0, _e.spanContext()).catch(gm => {
                        if (!Ra(gm)) {
                          if (gm instanceof aYt) {
                            this._structuredLogService.debug("composer", "Skipped checkpoint for submitted message: workspace files unavailable", {
                              composerId: t,
                              bubbleId: Ld
                            });
                            return;
                          }
                          this._structuredLogService.warn("composer", "Failed to create checkpoint for submitted message", {
                            composerId: t,
                            bubbleId: Ld,
                            errorMessage: gm instanceof Error ? gm.message : String(gm)
                          });
                        }
                      });
                    });
                  }
                  const $c = on.fullConversationHeadersOnly.length === 1,
                    tm = on.subagentInfo?.subagentTypeName === tI;
                  $c && tm ? this.shouldRenameComposer(Le) && this.renameComposer(Le).catch(Ld => this._logService.error("[composer] Error in side-chat tab rename:", Ld)) : $c && on.name ? (n.bubbleId || X_l(on)) && (this._composerDataService.updateComposerDataSetStore(Le, Df => Df("name", void 0)), this.shouldRenameComposer(Le, Jd.bubbleId) && this.renameComposer(Le).catch(Df => this._composerLogService.error("[composer] Error in early tab rename on resubmit:", Df))) : this.shouldRenameComposer(Le) && this.renameComposer(Le).catch(Ld => this._composerLogService.error("[composer] Error in early tab rename:", Ld));
                }
                if (Fc.signal.aborted || Le.data.status !== "generating" || Le.data.chatGenerationUUID !== pe) {
                  qe = !1;
                  return;
                }
                const pS = performance.now() - Bn;
                if (this._composerLogService.debug(`[composer.submitChat] Time between function start and handling context / checkpoints: ${pS}ms`), this._metricsService.distribution({
                  stat: "composer.submitChat.timeToHandleContextAndCheckpoints",
                  value: pS
                }), !this.shouldSkipCapabilities(n.capabilityProcessesToSkip, "before-submit-chat")) {
                  this._asyncOperationRegistry.enter(t, "capability_before_submit_chat");
                  try {
                    if (await this._composerUtilsService.runCapabilitiesForProcess(Le, "before-submit-chat", {
                      composerId: t,
                      humanBubbleId: Jd.bubbleId,
                      submitChatProps: {
                        text: e,
                        extra: n
                      },
                      parentSpanCtx: nr
                    })) {
                      _o && _s !== void 0 && this._composerDataService.updateComposerDataSetStore(Le, tm => {
                        tm("chatGenerationUUID", _s), tm("latestChatGenerationUUID", _s), tm("connectionState", pa), tm("reconnectTrigger", yl);
                      }), Qd = !0, wd = !0;
                      return;
                    }
                  } catch ($c) {
                    this._composerLogService.error("[composer] error running capabilities for before-submit-chat", $c), this._structuredLogService.error("composer", "Error in before-submit-chat capability", $c instanceof Error ? $c : void 0, {
                      requestId: pe,
                      composerId: t,
                      errorMessage: String($c),
                      isConnectError: $c instanceof Ts
                    });
                    const tm = Fc.getReason();
                    if (chs($c, tm) ? (Zd = !0, An("cancelled", void 0, {
                      cancel_source: HRi($c, tm)
                    })) : (ac = !0, An("error", this.classifyTurnError($c))), _o && Le.data.conversationActionManager !== void 0) {
                      const Df = Le.data.chatGenerationUUID,
                        gm = {
                          activeRequestId: Df,
                          hasPendingQuestionnaire: _o,
                          errorType: $c instanceof Error ? $c.name : typeof $c
                        };
                      this.logClientStreamAbort({
                        composerId: t,
                        requestId: Df,
                        source: "before_submit_chat_error_abort",
                        metadata: gm
                      }), Le.data.conversationActionManager.abort("before_submit_chat_error");
                    }
                    $c instanceof Ts && (bo($c), this.handleAbortChat(Le, {
                      humanBubbleId: Jd.bubbleId
                    }));
                    return;
                  } finally {
                    this._asyncOperationRegistry.exit(t, "capability_before_submit_chat");
                  }
                }
                const o1 = performance.now();
                mt = o1 - Bn;
                const Af = PF(a, D3(nr, "abortChatAndWaitForFinish"));
                if (Af.setAttribute("pendingQuestionnaire", _o), this._structuredLogService.info("composer", "Aborting current chat", {
                  requestId: pe,
                  composerId: t
                }), _o && Le.data.conversationActionManager) Hs && this._skipHandleAbortChat.add(Hs), await this.waitForComposerStreamFinish(Le, t, $c => !Hs || $c === Hs, this._streamFinishWaitTimeoutMs, Ls);else if (n?.isAutoQueuedDispatch === !0 && ar === void 0 && _s !== void 0 && this._aiService.inprogressAIGenerations.value.some($c => $c.generationUUID === _s) && this._experimentService.checkFeatureGate("agent_queued_prompt_new_request_id", {
                  disableExposureLog: !0
                })) {
                  const $c = performance.now(),
                    tm = await this.waitForComposerStreamFinish(Le, t, Df => Df === _s, this._streamFinishWaitTimeoutMs, Ls),
                    Ld = performance.now() - $c;
                  Af.setAttribute("queuedDispatchDrainWaitMs", Ld), Af.setAttribute("queuedDispatchDrainTimedOut", !tm), tm ? this._structuredLogService.info("composer", "Waited for previous completed stream to drain before queued dispatch", {
                    requestId: pe,
                    composerId: t,
                    previousRequestId: _s,
                    waitMs: Ld
                  }) : this._structuredLogService.warn("composer", "Timed out waiting for previous completed stream to drain; queued dispatch will cancel its post-turn tail", {
                    requestId: pe,
                    composerId: t,
                    previousRequestId: _s,
                    waitMs: Ld,
                    timeoutMs: this._streamFinishWaitTimeoutMs
                  });
                } else await this.abortChatAndWaitForFinish(Le, Hs, void 0, Af, Ls);
                if (Is.dispose(), n.bubbleId === void 0) {
                  const $c = this._composerDataService.getComposerData(Le);
                  $c && (s1 = $c.conversationState, this._composerDataService.updateComposerBubbleSetStore(Le, Jd.bubbleId, tm => tm("conversationState", HFe(s1))));
                }
                Af.end();
                const Cb = performance.now() - o1;
                if (bt = Cb, this._metricsService.distribution({
                  stat: "composer.submitChat.abortChatAndWaitForFinish",
                  value: Cb
                }), this._structuredLogService.info("composer", "Aborted current chat", {
                  requestId: pe,
                  composerId: t,
                  abortTimeMs: Cb
                }), Fc.signal.aborted || Le.data.status !== "generating" || Le.data.chatGenerationUUID !== pe) {
                  qe = !1;
                  return;
                }
                Rl.localMode && (_o || this._abortLocalModeRunController(t, {
                  reason: "replaced_by_new_turn"
                }), this._localModeRunAbortControllers.set(t, {
                  generationUUID: pe,
                  abortController: Fc
                }));
                const C1 = PF(a, D3(nr, "aiService")),
                  [m_, Qm] = this._aiService.registerNewGeneration({
                    generationUUID: pe,
                    metadata: {
                      type: "composer",
                      textDescription: e,
                      isNAL: !0
                    },
                    rerunQuery: C_
                  });
                eo = Qm, Ue = !0;
                const Qf = () => {
                  const $c = Qm.signal.reason;
                  return typeof $c == "string" ? $c : Fc.getReason();
                };
                Vl = new Gze(t, Qm, this._instantiationService, pe), this._composerDataService.updateComposerDataSetStore(Le, $c => $c("conversationActionManager", Vl)), C1.end();
                let bf = [];
                const pg = Jd?.isSimulatedMsg === !0,
                  rf = Tm && !pg ? ya === mo && ml !== void 0 ? await ml : await GDf(ya, this._cursorRulesService) : void 0;
                Tm && !pg && ya != null && rf === void 0 && (this._structuredLogService.warn("composer", "Active custom mode did not resolve for prompt; no mode context this turn", {
                  requestId: pe,
                  composerId: t,
                  customModeSource: ya.mode.source,
                  isAbsoluteSkillPath: ya.mode.skillFilename !== void 0 && (Cd.isAbsolute(ya.mode.skillFilename) || Xw.isAbsolute(ya.mode.skillFilename)),
                  lifecycle: ya.lifecycle
                }), this._notificationService.notify({
                  severity: ii.Info,
                  message: `'${ya.mode.label}' mode couldn't be applied \u2014 its skill file may have been renamed or removed. Message sent without it.`
                }), Le.setData("activeCustomMode", null));
                const zm = ya != null && yc != null && Nqe(yc, ya.mode) ? void 0 : yc,
                  Rg = Tm ? mEk({
                    committed: fl,
                    draft: rf ?? null
                  }) : void 0,
                  Tb = Rg === void 0 ? void 0 : gEk(Rg),
                  B_ = Tm ? yEk({
                    activeCustomMode: rf !== void 0 ? ya : void 0,
                    pendingExitedCustomMode: zm,
                    nextMode: ZCe(on.unifiedMode),
                    isSimulatedMessage: pg
                  }) : void 0,
                  f_ = Rg !== void 0;