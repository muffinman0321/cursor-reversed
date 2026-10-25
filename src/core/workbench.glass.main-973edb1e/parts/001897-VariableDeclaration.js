const Hd = () => {
                if (Us === void 0) return;
                const ga = Le.data.fullConversationHeadersOnly ?? [];
                return {
                  capability: Us,
                  headers: ga,
                  completedToolCallIds: Lvl({
                    capability: Us,
                    headers: ga
                  })
                };
              },
              fm = () => {
                const ga = Hd();
                return ga !== void 0 && Di0(ga);
              },
              xf = () => ERi(Le)?.bubbleData.params !== void 0 || fm(),
              C_ = () => {
                Jd && this.submitChatMaybeAbortCurrent(t, e, {
                  ...n,
                  bubbleId: Jd.bubbleId,
                  submitEventCtx: n?.submitEventCtx && {
                    ...n.submitEventCtx,
                    submitRequestedAt: void 0
                  },
                  queuedAtMs: void 0
                });
              },
              bo = ga => {
                const th = ga instanceof Tpe ? ga.displayInfo : void 0,
                  Hh = ga instanceof Ts ? ga : void 0,
                  lb = Hh ? vL(Hh) : void 0,
                  s1 = Hh ? this._aiErrorService.shouldShowImmediateErrorMessage(Hh) : !0,
                  yv = Le ? this._composerDataService.getComposerData(Le) : void 0;
                if (!s1 || !yv || !Le) {
                  this._composerLogService.info("[composer.maybeThrowErrorAndRetry] not showing error inline", {
                    reason: s1 ? yv ? "no composerHandle" : "no composer" : "shouldShowError=false"
                  });
                  return;
                }
                const $v = th?.errorDetails ?? lb,
                  qy = th?.connectCode ?? Hh?.code,
                  V1 = th?.detail,
                  fy = th?.isRetryable ?? $v?.details?.isRetryable ?? !0,
                  pS = $v?.error === ko.EXTENSION_HOST_TIMEOUT,
                  o1 = (Hh?.code !== void 0 ? `${Hh?.rawMessage} [${aat(Hh.code)}]` : Hh?.rawMessage) ?? (ga instanceof Error ? ga.message : "Internal Client Error"),
                  Af = this._composerDataService.getLastAiBubbles(Le).some(pg => (pg.text.length ?? 0) > 0) && !n?.isResume,
                  Cb = Le,
                  C1 = () => {
                    try {
                      this.resumeChat(Cb, n);
                    } catch (pg) {
                      this._notificationService.warn(pg instanceof Error ? pg.message : "Cannot resume");
                    }
                  },
                  m_ = () => {
                    this._commandService.executeCommand("workbench.action.reloadWindow");
                  },
                  Qm = this._workbenchEnvironmentService.isGlass,
                  Qf = {
                    requestId: pe,
                    error: $v,
                    title: th?.title,
                    message: V1,
                    stackTrace: [o1, ga instanceof Error ? ga.stack : void 0].filter(Boolean).join(`
`),
                    connectCode: qy,
                    isRetryable: th?.isRetryable ?? $v?.details?.isRetryable ?? fy,
                    extraButtons: Qm ? [] : pS ? [{
                      id: "resume",
                      label: "Resume",
                      callback: C1,
                      variant: "primary"
                    }, {
                      id: "reload-window",
                      label: "Reload Window",
                      callback: m_,
                      variant: "secondary"
                    }] : fy ? [{
                      id: "resume",
                      label: Af ? "Resume" : "Try again",
                      callback: C1,
                      variant: "secondary"
                    }] : []
                  };
                if (Qm) {
                  if (xf() || Jd === void 0 || this._composerDataService.getLastHumanBubbleId(Le) !== Jd.bubbleId) return;
                  const rf = Jd,
                    Ed = this._composerDataService.getLoadedConversation(Le),
                    zm = Ed.findIndex(Ld => Ld.bubbleId === rf.bubbleId),
                    Rg = zm !== -1 && Ed.slice(zm + 1).some(Ld => Ld.type === qr.AI);
                  if (Rg) {
                    this.stopChat(Le, "error");
                    const Ld = Qf.isRetryable !== !1,
                      Df = (Qf.error?.details?.buttons?.length ?? 0) > 0;
                    this._composerDataService.updateComposerDataSetStore(Le, gm => gm("submitErrorDetails", {
                      ...Qf,
                      resumeOnRetry: Ld,
                      extraButtons: Ld && !Df ? [{
                        id: "resume",
                        label: "Resume",
                        callback: () => this.resumeChat(Cb),
                        variant: "primary"
                      }] : []
                    }));
                    return;
                  }
                  const Tb = rf.text,
                    B_ = rf.richText,
                    f_ = SS(rf.context || Ly()),
                    $c = WDf(rf) && !n._internalPreserveDraft;
                  if (this.stopChat(Le, "error"), this._composerDataService.deleteComposerBubbles(Le, [rf.bubbleId]), Xt && !Rg && $c) {
                    const Ld = {
                      ...Qf,
                      extraButtons: []
                    };
                    this._commandService.executeCommand("glass.abortAgentAndRestoreQuery", {
                      agentId: t,
                      query: Tb,
                      richText: B_,
                      mode: yv.unifiedMode
                    }), this._restoreSubmitErrorToEmptyStateDraft(Tb, B_, Ld, f_, yv.unifiedMode);
                    return;
                  }
                  $c && this._composerDataService.updateComposerData(Le, {
                    text: Tb,
                    richText: B_,
                    context: f_
                  }), this._composerEventService.fireShouldForceText({
                    composerId: t
                  }), this._composerViewsService.focus(t, !0), this._composerDataService.updateComposerDataSetStore(Le, Ld => Ld("conversationState", HDf(rf.conversationState, Le.data.conversationState)), {
                    reason: "restore_or_rewind",
                    hostOwned: "unknown"
                  }), this._composerDataService.updateComposerDataSetStore(Le, Ld => Ld("_checkpointEpoch", (Le.data._checkpointEpoch ?? 0) + 1)), this._composerDataService.updateComposerDataSetStore(Le, Ld => Ld("submitErrorDetails", Qf));
                  return;
                }
                const bf = {
                  ...Q_(),
                  codeBlocks: [],
                  type: qr.AI,
                  text: "",
                  errorDetails: Qf
                };
                this._composerDataService.appendComposerBubbles(Le, [bf], _e.spanContext()), this._composerViewsService.triggerScrollToBottom(Le), this._composerMessageStorageService.storeMessage(t, bf), this._composerUtilsService.clearText(Le);
              },
              cp = [2e3, 4e3, 6e3, 8e3, 1e4, 12e3, 14e3, 16e3, 32e3],
              Ag = this._experimentService.getDynamicConfigParam("composer_hang_detection_config", "thresholds_ms", {
                disableExposureLog: !1
              }) ?? cp,
              jv = "agent";
            this._metricsService.increment({
              stat: "composer.submitChat.calls",
              tags: {
                model: hl,
                chatService: jv,
                runtime: As,
                ...(vn ? {
                  remoteType: vn
                } : {})
              }
            });
            const _g = String(!!Yo?.gitWorktree || !!Yo?.pendingCreateWorktree || !!Yo?.worktreeStartedReadOnly);
            let Zg;