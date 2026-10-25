try {
                  const ad = performance.now();
                  Ln = !1, this._adminSettingsService.getCached().enforceHooksReadiness ? await ia : (this._cursorHooksService.getHooksReadiness() !== "loadingWithoutHooks" || !this._experimentService.checkFeatureGate("skip_hooks_ready_wait_without_hooks", {
                    disableExposureLog: !1
                  })) && (await op(ia, this._cursorHooksService.getReadyTimeoutMs(), () => {
                    Ln = !0;
                  })), Nn = performance.now() - ad;
                  const Wf = this._cursorHooksService.hasHookForStep(Au.beforeSubmitPrompt),
                    Dp = performance.now(),
                    S_ = Wf ? bD(jo, "beforeSubmitPromptHook") : void 0,
                    uf = () => {
                      !Wf || In !== void 0 || (In = performance.now() - Dp, S_?.setAttribute("hookMs", In), S_?.end());
                    };
                  let Ik;
                  try {
                    if (Wf) {
                      const ca = await _Po([], void 0, this._cursorRulesService),
                        Ma = xn.modelConfig,
                        Yl = this._modelConfigService.getHookModelString(Ma) || (Ha.modelName ?? ""),
                        Ep = this._modelConfigService.getHookModelFields(Ma),
                        lm = await this._cursorHooksService.executeHookForStep(Au.beforeSubmitPrompt, {
                          conversation_id: e,
                          generation_id: ke,
                          model: Yl,
                          ...Ep,
                          composer_mode: xn.unifiedMode,
                          prompt: t,
                          attachments: ca
                        });
                      if (lm && lm.continue === !1) {
                        const Df = lm.user_message ?? "A beforeSubmitPrompt hook blocked this submission.";
                        this._structuredLogService.warn("composer", "beforeSubmitPrompt hook blocked submission", {
                          requestId: ke,
                          composerId: e,
                          userMessage: lm.user_message
                        }), this._composerDataService.appendComposerBubbles(Ue, [{
                          ...Ef(),
                          type: kr.AI,
                          text: Df,
                          errorDetails: {
                            requestId: ke,
                            error: new Mb({
                              error: uo.HOOKS_BLOCKED,
                              details: {
                                title: "Submission blocked by hook",
                                detail: Df
                              }
                            }),
                            message: Df
                          }
                        }], je.spanContext()), this._composerViewsService.triggerScrollToBottom(Ue), this.handleAbortChat(Ue, {
                          humanBubbleId: rS.bubbleId
                        }), ok = !0, u_ = !0;
                        return;
                      }
                      Ik = lm?.additional_context;
                    }
                  } catch (ca) {
                    this._composerLogService.error("[composer] error executing beforeSubmitPrompt hook", ca);
                  } finally {
                    uf();
                  }
                  try {
                    const ca = [Ik, fO].map(Ma => Ma?.trim()).filter(Ma => !!Ma).join(`

`);
                    if (ca.length > 0) {
                      const Ma = await qA_(ca, {
                        conversationId: e,
                        hookEvent: "beforeSubmitPrompt",
                        spillWriter: this._hookSpillWriter
                      });
                      switch (Ma.kind) {
                        case "inline":
                        case "spilled":
                          {
                            const Yl = `<system_reminder>
`,
                              Ep = `
</system_reminder>`,
                              lm = Ma.reminder,
                              Df = lm.startsWith(Yl) && lm.endsWith(Ep) ? lm.slice(Yl.length, -Ep.length) : lm;
                            Oy = WA_(Au.beforeSubmitPrompt, Df);
                            break;
                          }
                        case "dropped":
                          this._structuredLogService.warn("composer", "beforeSubmitPrompt additional_context dropped", {
                            requestId: ke,
                            composerId: e,
                            actualLength: Ma.actualLength,
                            reason: Ma.reason
                          });
                          break;
                        case "empty":
                          break;
                      }
                    }
                  } catch (ca) {
                    this._structuredLogService.error("composer", "Error preparing beforeSubmitPrompt additional_context", ca instanceof Error ? ca : void 0, {
                      requestId: ke,
                      composerId: e
                    });
                  }
                  this._trackGlassCustomModeSubmittedIfNeeded({
                    composerId: e,
                    generationUUID: ke,
                    text: t,
                    extra: n,
                    composerHandle: Ue,
                    activeCustomMode: nM ? OS ?? void 0 : void 0
                  }), this._structuredLogService.info("composer", "Starting stream request", {
                    requestId: ke,
                    composerId: e,
                    modelName: Ha.modelName,
                    conversationLength: Ue.data.fullConversationHeadersOnly.length
                  });
                  const UL = this._buildAgentRequestHeaders(pe);
                  let er;
                  const po = () => {
                      if (Ba) return;
                      Ba = !0, Kp(), Ht !== void 0 && (Wt = Math.max(0, performance.now() - Ht), rt?.setPostFirstNonHeartbeatResponseClientMs(Wt));
                      const ca = performance.now(),
                        Ma = ca - vi;
                      bt = Ma, Xt = Bt, ln = tn, qe.setAttribute("ttftMs", Ma), rt?.setTtftMs(Ma), _r !== void 0 && Ma >= _r && (Qr = Ma - _r);
                      const Yl = this._transcriptPaintWindow(e);
                      Yl !== void 0 && (Dr = JA_(Yl, () => {
                        if (!this._isTranscriptPaintObservable(e, Yl)) return;
                        const Df = performance.now(),
                          lk = {
                            firstPaintMs: Df - vi,
                            firstTokenToPaintMs: Df - ca
                          };
                        rt !== void 0 && !rt.isFinalized() && rt.setClientTtftTimings(lk), pir(this._metricsService, lk, Ns);
                      }, {
                        commitWindow: rn
                      })), Xt !== void 0 && rt?.setTtftTransportMode(Xt), this._structuredLogService.info("composer", "Received first token", {
                        requestId: ke,
                        composerId: e,
                        timeToFirstTokenMs: Ma
                      });
                      const Ep = this._getAgentRuntimeTag();
                      this._metricsService.distribution({
                        stat: "composer.submitChat.ttftActual",
                        value: Ma,
                        tags: {
                          model: Gg,
                          selectedModel: Br,
                          chatService: OR_(Ep),
                          surface_kind: Xo,
                          runtime: Ep,
                          ...Kl,
                          ...(Xt ? {
                            transportMode: Xt
                          } : {}),
                          ...(ln ? {
                            socketReuse: ln
                          } : {}),
                          ...(Qn ? {
                            region: Qn
                          } : {}),
                          ...Ne
                        }
                      });
                      const lm = performance.now() - JH;
                      for (const Df of XN) lm >= Df && this._metricsService.increment({
                        stat: "composer.submitChat.hang_recovered",
                        tags: {
                          thresholdSec: String(Df / 1e3),
                          model: Gg,
                          chatService: QH,
                          runtime: gh,
                          isWorktree: nx,
                          ...(Jn ? {
                            remoteType: Jn
                          } : {})
                        }
                      });
                      Bp?.end();
                    },
                    fi = ca => {
                      const Ma = ca.get("x-cursor-server-region");
                      Ma && (Qn = Ma, Bp && Bp.setAttribute("server.region", Ma), rt?.setServerRegion(Ma));
                      const Yl = hL_(ca);
                      Yl !== void 0 && (Bt = Yl);
                      const Ep = pL_(ca);
                      Ep !== void 0 && (tn = Ep);
                    };
                  jo.end(), this._structuredLogService.info("composer", "Using agent backend", {
                    requestId: ke,
                    composerId: e
                  });
                  const cn = guh(this.toAgentContext(je, {
                    requestId: ke,
                    composerId: e
                  }), cr);
                  if (y_.markSent(), Ni = performance.now(), Hi = bD($n, "ComposerChatService.streamSetup"), er = this._composerAgentService.getAgentStreamResponse(cn, {
                    modelDetails: Ha,
                    generationUUID: ke,
                    composerHandle: Ue,
                    abortController: nS,
                    startTime: vi,
                    headers: UL,
                    conversationState: dO,
                    historyRewrite: hO,
                    beforeSubmitPromptHookAdditionalContexts: Oy,
                    onFirstToken: po,
                    onHeader: fi,
                    onConnectionStateChange: ca => {
                      const Ma = Ue.data.latestChatGenerationUUID ?? Ue.data.chatGenerationUUID;
                      IR_({
                        currentRequestId: Ma,
                        callbackGenerationId: ke
                      }) || (this._composerDataService.updateComposerDataSetStore(Ue, Yl => {
                        Yl("connectionState", ca.state), ca.state === "reconnecting" && Yl("reconnectTrigger", ca.trigger);
                      }), ca.state === "reconnecting" && (rt?.recordRetry(), this._metricsService.increment({
                        stat: "composer.submitChat.reconnecting",
                        tags: {
                          model: Gg,
                          chatService: "agent",
                          attempt: MR_(ca.attempt),
                          runtime: this._getAgentRuntimeTag(),
                          ...(Jn ? {
                            remoteType: Jn
                          } : {}),
                          ...DR_(ca.trigger, ke, {
                            latestTransportMode: Bt
                          })
                        }
                      })));
                    },
                    conversationActionOverride: n.conversationActionOverride,
                    interruptedPendingToolCallResolutions: cm,
                    diffTabGitAction: n.diffTabGitAction,
                    onNetworkPhaseStart: si,
                    onPreSendTimings: wr,
                    onRequestContextBytes: so,
                    onRequestContextForOutcome: Vo,
                    onStreamSetupTimings: gr,
                    onFirstMessage: es,
                    onFirstMessageNetwork: Ra,
                    onFirstNonHeartbeatResponse: _c,
                    onTtftBreakdown: ji,
                    onGatewayRequest: Pr,
                    onTurnRuntimeSelected: gs,
                    customModeIntent: CP
                  }), this._pendingInterruptedToolCallResolutionsByComposerId.delete(e), vO) {
                    const ca = WB ?? null,
                      Ma = Cgo({
                        committed: ca,
                        draft: ak ?? null
                      });
                    Ma !== ca && Ue.setData("committedCustomMode", Ma);
                  }
                  yE != null && Ue.data.pendingExitedCustomMode?.id === yE.id && Ue.setData("pendingExitedCustomMode", null);
                  const Xi = vP_(rS?.context),
                    Yi = this._workbenchEnvironmentService.isGlass === !0,
                    vs = n?.isAutoQueuedDispatch === !0;
                  Xi !== void 0 && !xn.isBestOfNSubcomposer && (!Yi || vs) && (this._analyticsService.trackEvent("composer.review_command.submitted", {
                    surface: Yi ? "glass" : "editor",
                    isAutoQueuedDispatch: vs,
                    command: Xi
                  }), wKt.triggerAd());
                  const qc = Ue.data.latestChatGenerationUUID ?? Ue.data.chatGenerationUUID;
                  if (vO && qc === ke) {
                    const ca = Ue.data.activeCustomMode;
                    if (ak !== void 0 && ca !== null && ca !== void 0 && OS?.lifecycle === "entered" && i7e(ca.mode, OS.mode) && ca.lifecycle === "entered") {
                      const Ma = DQd(ca);
                      Ma !== void 0 && Ue.setData("activeCustomMode", Ma);
                    }
                  }
                  if (n?.onDidSendRequest) {
                    const ca = n.onDidSendRequest;
                    Promise.resolve().then(() => ca()).catch(Ma => {
                      this._composerLogService.error("[composer] error executing onDidSendRequest callback", Ma), this._structuredLogService.error("composer", "Error executing onDidSendRequest callback", Ma instanceof Error ? Ma : void 0, {
                        requestId: ke,
                        composerId: e
                      });
                    });
                  }
                  await er, this._structuredLogService.info("composer", "Stream completed successfully", {
                    requestId: ke,
                    composerId: e,
                    totalTimeMs: performance.now() - vi
                  }), ok = !0, this._recentlyResumedComposerIds.delete(e);
                } catch (ad) {
                  const Wf = Ek();
                  if (mrr(ad, Wf)) {
                    Wv = !0, Fa("cancelled", void 0, {
                      cancel_source: X6n(ad, Wf)
                    });
                    return;
                  }
                  if (xn.status !== "generating" || xn.chatGenerationUUID !== ke) return;
                  const Dp = ad instanceof Wo ? sP(ad) : void 0;
                  if (ad instanceof Wo && ad.code === ps.Canceled) this._structuredLogService.info("composer", "Stream canceled", {
                    requestId: ke,
                    composerId: e
                  });else {
                    this._composerLogService.error("[composer] Error in AI response:", JSON.stringify(Dp), ad);
                    const uf = ad;
                    this._structuredLogService.error("composer", "Error in AI response", ad instanceof Error ? ad : void 0, {
                      requestId: ke,
                      composerId: e,
                      errorMessage: String(ad),
                      errorCode: ad instanceof Wo ? ps[ad.code] : void 0,
                      errorType: Dp?.error !== void 0 ? uo[Dp.error] : void 0,
                      isRetryable: Dp?.details?.isRetryable,
                      causeCode: uf.cause?.code,
                      causeSyscall: uf.cause?.syscall,
                      causeErrno: String(uf.cause?.errno),
                      isConnectError: String(ad instanceof Wo)
                    });
                  }
                  if (!this._recentlyResumedComposerIds.has(e) && !nS.signal.aborted && !SE() && ad instanceof Wo && Dp && Dp.error === uo.TIMEOUT) {
                    this._structuredLogService.info("composer", "Auto-resuming chat after timeout", {
                      requestId: ke,
                      composerId: e
                    }), this._recentlyResumedComposerIds.add(e);
                    try {
                      this.resumeChat(Ue, {
                        ...n,
                        isAutoResume: !0,
                        _internalTurnTracker: rt
                      }), mt = !1;
                      return;
                    } catch (uf) {
                      this._composerLogService.error("[composer] Error during auto-resume of chat:", uf);
                    }
                  }
                  if (this._recentlyResumedComposerIds.delete(e), Fa("error", this.classifyTurnError(ad), YBh(ad)), iS = !0, Xf = ad instanceof Uit, u_ = !0, Ue && (this._composerCodeBlockService.setGeneratingCodeBlocksToAborted(Ue), this._composerDataService.setLoadingToolFormerToolsToCancelled(Ue)), Kd(ad), ad instanceof Wo) {
                    const uf = sP(ad),
                      Ik = uf?.details?.isRetryable ?? void 0,
                      UL = ad.code !== void 0 ? nnt(ad.code) : void 0,
                      er = this.getModelNameForMetrics(Ha, this._aiSettingsService),
                      po = uf?.error === uo.OPENAI_RATE_LIMIT_EXCEEDED || uf?.error === uo.PRO_USER_RATE_LIMIT_EXCEEDED || uf?.error === uo.FREE_USER_RATE_LIMIT_EXCEEDED || uf?.error === uo.API_KEY_RATE_LIMIT || uf?.error === uo.GPT_4_VISION_PREVIEW_RATE_LIMIT;
                    if (uf?.error !== void 0) {
                      try {
                        this._analyticsService.trackEvent("composer.agent_trajectory_stopped", {
                          composerId: e,
                          invocationID: ke,
                          stop_category: "provider_error",
                          stop_source: "other",
                          reason_code: "error.provider",
                          error_code: UL,
                          error_is_retryable: Ik,
                          provider_error: uo[uf.error] ?? "UNKNOWN",
                          provider_rate_limited: po,
                          model: er
                        });
                      } catch {}
                      this._analyticsService.trackEvent("composer.error.provider", {
                        error: uo[uf.error] ?? "UNKNOWN",
                        code: UL,
                        isRetryable: Ik,
                        rateLimited: po,
                        model: er,
                        requestId: ke
                      });
                    } else {
                      try {
                        this._analyticsService.trackEvent("composer.agent_trajectory_stopped", {
                          composerId: e,
                          invocationID: ke,
                          stop_category: "connection_error",
                          stop_source: "other",
                          reason_code: "error.connection",
                          error_code: UL,
                          error_is_retryable: Ik,
                          model: er
                        });
                      } catch {}
                      this._analyticsService.trackEvent("composer.error.connection", {
                        code: UL,
                        isRetryable: Ik,
                        model: er
                      });
                    }
                  }
                }