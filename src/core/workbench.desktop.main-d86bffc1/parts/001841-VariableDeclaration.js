const H1 = () => {
                if (va === void 0) return;
                const wa = Ue.data.fullConversationHeadersOnly ?? [];
                return {
                  capability: va,
                  headers: wa,
                  completedToolCallIds: o3h({
                    capability: va,
                    headers: wa
                  })
                };
              },
              SE = () => {
                const wa = H1();
                return wa !== void 0 && hD_(wa);
              },
              wP = () => Bir(Ue)?.bubbleData.params !== void 0 || SE(),
              GB = () => {
                rS && this.submitChatMaybeAbortCurrent(e, t, {
                  ...n,
                  bubbleId: rS.bubbleId,
                  submitEventCtx: n?.submitEventCtx && {
                    ...n.submitEventCtx,
                    submitRequestedAt: void 0
                  },
                  queuedAtMs: void 0
                });
              },
              Kd = wa => {
                const Ym = wa instanceof Foe ? wa.displayInfo : void 0,
                  vg = wa instanceof Wo ? wa : void 0,
                  uO = vg ? sP(vg) : void 0,
                  dO = vg ? this._aiErrorService.shouldShowImmediateErrorMessage(vg) : !0,
                  hO = Ue ? this._composerDataService.getComposerData(Ue) : void 0;
                if (!dO || !hO || !Ue) {
                  this._composerLogService.info("[composer.maybeThrowErrorAndRetry] not showing error inline", {
                    reason: dO ? hO ? "no composerHandle" : "no composer" : "shouldShowError=false"
                  });
                  return;
                }
                const iD = Ym?.errorDetails ?? uO,
                  FL = Ym?.connectCode ?? vg?.code,
                  jB = Ym?.detail,
                  F9 = Ym?.isRetryable ?? iD?.details?.isRetryable ?? !0,
                  eW = iD?.error === uo.EXTENSION_HOST_TIMEOUT,
                  pO = (vg?.code !== void 0 ? `${vg?.rawMessage} [${nnt(vg.code)}]` : vg?.rawMessage) ?? (wa instanceof Error ? wa.message : "Internal Client Error"),
                  Qb = this._composerDataService.getLastAiBubbles(Ue).some(W1 => (W1.text.length ?? 0) > 0) && !n?.isResume,
                  BL = Ue,
                  VB = () => {
                    try {
                      this.resumeChat(BL, n);
                    } catch (W1) {
                      this._notificationService.warn(W1 instanceof Error ? W1.message : "Cannot resume");
                    }
                  },
                  tW = () => {
                    this._commandService.executeCommand("workbench.action.reloadWindow");
                  },
                  Zv = this._workbenchEnvironmentService.isGlass,
                  Ek = {
                    requestId: ke,
                    error: iD,
                    title: Ym?.title,
                    message: jB,
                    stackTrace: [pO, wa instanceof Error ? wa.stack : void 0].filter(Boolean).join(`
`),
                    connectCode: FL,
                    isRetryable: Ym?.isRetryable ?? iD?.details?.isRetryable ?? F9,
                    extraButtons: Zv ? [] : eW ? [{
                      id: "resume",
                      label: "Resume",
                      callback: VB,
                      variant: "primary"
                    }, {
                      id: "reload-window",
                      label: "Reload Window",
                      callback: tW,
                      variant: "secondary"
                    }] : F9 ? [{
                      id: "resume",
                      label: Qb ? "Resume" : "Try again",
                      callback: VB,
                      variant: "secondary"
                    }] : []
                  };
                if (Zv) {
                  if (wP() || rS === void 0 || this._composerDataService.getLastHumanBubbleId(Ue) !== rS.bubbleId) return;
                  const ak = rS,
                    ck = this._composerDataService.getLoadedConversation(Ue),
                    mO = ck.findIndex(Dp => Dp.bubbleId === ak.bubbleId),
                    gO = mO !== -1 && ck.slice(mO + 1).some(Dp => Dp.type === kr.AI);
                  if (gO) {
                    this.stopChat(Ue, "error");
                    const Dp = Ek.isRetryable !== !1,
                      S_ = (Ek.error?.details?.buttons?.length ?? 0) > 0;
                    this._composerDataService.updateComposerDataSetStore(Ue, uf => uf("submitErrorDetails", {
                      ...Ek,
                      resumeOnRetry: Dp,
                      extraButtons: Dp && !S_ ? [{
                        id: "resume",
                        label: "Resume",
                        callback: () => this.resumeChat(BL),
                        variant: "primary"
                      }] : []
                    }));
                    return;
                  }
                  const fO = ak.text,
                    CP = ak.richText,
                    vO = PI(ak.context || zS()),
                    ad = f5h(ak) && !n._internalPreserveDraft;
                  if (this.stopChat(Ue, "error"), this._composerDataService.deleteComposerBubbles(Ue, [ak.bubbleId]), An && !gO && ad) {
                    const Dp = {
                      ...Ek,
                      extraButtons: []
                    };
                    this._commandService.executeCommand("glass.abortAgentAndRestoreQuery", {
                      agentId: e,
                      query: fO,
                      richText: CP,
                      mode: hO.unifiedMode
                    }), this._restoreSubmitErrorToEmptyStateDraft(fO, CP, Dp, vO, hO.unifiedMode);
                    return;
                  }
                  ad && this._composerDataService.updateComposerData(Ue, {
                    text: fO,
                    richText: CP,
                    context: vO
                  }), this._composerEventService.fireShouldForceText({
                    composerId: e
                  }), this._composerViewsService.focus(e, !0), this._composerDataService.updateComposerDataSetStore(Ue, Dp => Dp("conversationState", g5h(ak.conversationState, Ue.data.conversationState)), {
                    reason: "restore_or_rewind",
                    hostOwned: "unknown"
                  }), this._composerDataService.updateComposerDataSetStore(Ue, Dp => Dp("_checkpointEpoch", (Ue.data._checkpointEpoch ?? 0) + 1)), this._composerDataService.updateComposerDataSetStore(Ue, Dp => Dp("submitErrorDetails", Ek));
                  return;
                }
                const Oy = {
                  ...Ef(),
                  codeBlocks: [],
                  type: kr.AI,
                  text: "",
                  errorDetails: Ek
                };
                this._composerDataService.appendComposerBubbles(Ue, [Oy], je.spanContext()), this._composerViewsService.triggerScrollToBottom(Ue), this._composerMessageStorageService.storeMessage(e, Oy), this._composerUtilsService.clearText(Ue);
              },
              DT = [2e3, 4e3, 6e3, 8e3, 1e4, 12e3, 14e3, 16e3, 32e3],
              XN = this._experimentService.getDynamicConfigParam("composer_hang_detection_config", "thresholds_ms", {
                disableExposureLog: !1
              }) ?? DT,
              QH = "agent";
            this._metricsService.increment({
              stat: "composer.submitChat.calls",
              tags: {
                model: Gg,
                chatService: QH,
                runtime: gh,
                ...(Jn ? {
                  remoteType: Jn
                } : {})
              }
            });
            const nx = String(!!tp?.gitWorktree || !!tp?.pendingCreateWorktree || !!tp?.worktreeStartedReadOnly);
            let JH;