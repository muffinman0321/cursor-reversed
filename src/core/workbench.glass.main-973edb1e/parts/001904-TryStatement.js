try {
                  const $c = performance.now();
                  Tt = !1, this._adminSettingsService.getCached().enforceHooksReadiness ? await Jr : (this._cursorHooksService.getHooksReadiness() !== "loadingWithoutHooks" || !this._experimentService.checkFeatureGate("skip_hooks_ready_wait_without_hooks", {
                    disableExposureLog: !1
                  })) && (await Xd(Jr, this._cursorHooksService.getReadyTimeoutMs(), () => {
                    Tt = !0;
                  })), Et = performance.now() - $c;
                  const tm = this._cursorHooksService.hasHookForStep(qd.beforeSubmitPrompt),
                    Ld = performance.now(),
                    Df = tm ? D3(nr, "beforeSubmitPromptHook") : void 0,
                    gm = () => {
                      !tm || It !== void 0 || (It = performance.now() - Ld, Df?.setAttribute("hookMs", It), Df?.end());
                    };
                  let Nf;
                  try {
                    if (tm) {
                      const xo = await A_l([], void 0, this._cursorRulesService),
                        va = on.modelConfig,
                        Ml = this._modelConfigService.getHookModelString(va) || (Zs.modelName ?? ""),
                        sd = this._modelConfigService.getHookModelFields(va),
                        hh = await this._cursorHooksService.executeHookForStep(qd.beforeSubmitPrompt, {
                          conversation_id: t,
                          generation_id: pe,
                          model: Ml,
                          ...sd,
                          composer_mode: on.unifiedMode,
                          prompt: e,
                          attachments: xo
                        });
                      if (hh && hh.continue === !1) {
                        const Qp = hh.user_message ?? "A beforeSubmitPrompt hook blocked this submission.";
                        this._structuredLogService.warn("composer", "beforeSubmitPrompt hook blocked submission", {
                          requestId: pe,
                          composerId: t,
                          userMessage: hh.user_message
                        }), this._composerDataService.appendComposerBubbles(Le, [{
                          ...Q_(),
                          type: qr.AI,
                          text: Qp,
                          errorDetails: {
                            requestId: pe,
                            error: new Mb({
                              error: ko.HOOKS_BLOCKED,
                              details: {
                                title: "Submission blocked by hook",
                                detail: Qp
                              }
                            }),
                            message: Qp
                          }
                        }], _e.spanContext()), this._composerViewsService.triggerScrollToBottom(Le), this.handleAbortChat(Le, {
                          humanBubbleId: Jd.bubbleId
                        }), Qd = !0, wd = !0;
                        return;
                      }
                      Nf = hh?.additional_context;
                    }
                  } catch (xo) {
                    this._composerLogService.error("[composer] error executing beforeSubmitPrompt hook", xo);
                  } finally {
                    gm();
                  }
                  try {
                    const xo = [Nf, Tb].map(va => va?.trim()).filter(va => !!va).join(`

`);
                    if (xo.length > 0) {
                      const va = await yt0(xo, {
                        conversationId: t,
                        hookEvent: "beforeSubmitPrompt",
                        spillWriter: this._hookSpillWriter
                      });
                      switch (va.kind) {
                        case "inline":
                        case "spilled":
                          {
                            const Ml = `<system_reminder>
`,
                              sd = `
</system_reminder>`,
                              hh = va.reminder,
                              Qp = hh.startsWith(Ml) && hh.endsWith(sd) ? hh.slice(Ml.length, -sd.length) : hh;
                            bf = gt0(qd.beforeSubmitPrompt, Qp);
                            break;
                          }
                        case "dropped":
                          this._structuredLogService.warn("composer", "beforeSubmitPrompt additional_context dropped", {
                            requestId: pe,
                            composerId: t,
                            actualLength: va.actualLength,
                            reason: va.reason
                          });
                          break;
                        case "empty":
                          break;
                      }
                    }
                  } catch (xo) {
                    this._structuredLogService.error("composer", "Error preparing beforeSubmitPrompt additional_context", xo instanceof Error ? xo : void 0, {
                      requestId: pe,
                      composerId: t
                    });
                  }
                  this._trackGlassCustomModeSubmittedIfNeeded({
                    composerId: t,
                    generationUUID: pe,
                    text: e,
                    extra: n,
                    composerHandle: Le,
                    activeCustomMode: Tm ? ya ?? void 0 : void 0
                  }), this._structuredLogService.info("composer", "Starting stream request", {
                    requestId: pe,
                    composerId: t,
                    modelName: Zs.modelName,
                    conversationLength: Le.data.fullConversationHeadersOnly.length
                  });
                  const a1 = this._buildAgentRequestHeaders(le);
                  let Er;
                  const Go = () => {
                      if (mi) return;
                      mi = !0, Wr(), Ke !== void 0 && (rt = Math.max(0, performance.now() - Ke), $e?.setPostFirstNonHeartbeatResponseClientMs(rt));
                      const xo = performance.now(),
                        va = xo - Bn;
                      Ne = va, ot = tt, pt = gt, ge.setAttribute("ttftMs", va), $e?.setTtftMs(va), gn !== void 0 && va >= gn && (Tn = va - gn);
                      const Ml = this._transcriptPaintWindow(t);
                      Ml !== void 0 && (In = It0(Ml, () => {
                        if (!this._isTranscriptPaintObservable(t, Ml)) return;
                        const Qp = performance.now(),
                          $f = {
                            firstPaintMs: Qp - Bn,
                            firstTokenToPaintMs: Qp - xo
                          };
                        $e !== void 0 && !$e.isFinalized() && $e.setClientTtftTimings($f), nds(this._metricsService, $f, Cr);
                      }, {
                        commitWindow: Ut
                      })), ot !== void 0 && $e?.setTtftTransportMode(ot), this._structuredLogService.info("composer", "Received first token", {
                        requestId: pe,
                        composerId: t,
                        timeToFirstTokenMs: va
                      });
                      const sd = this._getAgentRuntimeTag();
                      this._metricsService.distribution({
                        stat: "composer.submitChat.ttftActual",
                        value: va,
                        tags: {
                          model: hl,
                          selectedModel: dr,
                          chatService: on0(sd),
                          surface_kind: es,
                          runtime: sd,
                          ...Bs,
                          ...(ot ? {
                            transportMode: ot
                          } : {}),
                          ...(pt ? {
                            socketReuse: pt
                          } : {}),
                          ...(Ft ? {
                            region: Ft
                          } : {}),
                          ...fe
                        }
                      });
                      const hh = performance.now() - Zg;
                      for (const Qp of Ag) hh >= Qp && this._metricsService.increment({
                        stat: "composer.submitChat.hang_recovered",
                        tags: {
                          thresholdSec: String(Qp / 1e3),
                          model: hl,
                          chatService: jv,
                          runtime: As,
                          isWorktree: _g,
                          ...(vn ? {
                            remoteType: vn
                          } : {})
                        }
                      });
                      xa?.end();
                    },
                    Wi = xo => {
                      const va = xo.get("x-cursor-server-region");
                      va && (Ft = va, xa && xa.setAttribute("server.region", va), $e?.setServerRegion(va));
                      const Ml = Ms0(xo);
                      Ml !== void 0 && (tt = Ml);
                      const sd = Ds0(xo);
                      sd !== void 0 && (gt = sd);
                    };
                  nr.end(), this._structuredLogService.info("composer", "Using agent backend", {
                    requestId: pe,
                    composerId: t
                  });
                  const Dn = lif(this.toAgentContext(_e, {
                    requestId: pe,
                    composerId: t
                  }), tn);
                  if ($h.markSent(), Gt = performance.now(), jt = D3(Rn, "ComposerChatService.streamSetup"), Er = this._composerAgentService.getAgentStreamResponse(Dn, {
                    modelDetails: Zs,
                    generationUUID: pe,
                    composerHandle: Le,
                    abortController: Fc,
                    startTime: Bn,
                    headers: a1,
                    conversationState: s1,
                    historyRewrite: yv,
                    beforeSubmitPromptHookAdditionalContexts: bf,
                    onFirstToken: Go,
                    onHeader: Wi,
                    onConnectionStateChange: xo => {
                      const va = Le.data.latestChatGenerationUUID ?? Le.data.chatGenerationUUID;
                      Qt0({
                        currentRequestId: va,
                        callbackGenerationId: pe
                      }) || (this._composerDataService.updateComposerDataSetStore(Le, Ml => {
                        Ml("connectionState", xo.state), xo.state === "reconnecting" && Ml("reconnectTrigger", xo.trigger);
                      }), xo.state === "reconnecting" && ($e?.recordRetry(), this._metricsService.increment({
                        stat: "composer.submitChat.reconnecting",
                        tags: {
                          model: hl,
                          chatService: "agent",
                          attempt: tn0(xo.attempt),
                          runtime: this._getAgentRuntimeTag(),
                          ...(vn ? {
                            remoteType: vn
                          } : {}),
                          ...nn0(xo.trigger, pe, {
                            latestTransportMode: tt
                          })
                        }
                      })));
                    },
                    conversationActionOverride: n.conversationActionOverride,
                    interruptedPendingToolCallResolutions: fr,
                    diffTabGitAction: n.diffTabGitAction,
                    onNetworkPhaseStart: en,
                    onPreSendTimings: xn,
                    onRequestContextBytes: Ti,
                    onRequestContextForOutcome: Ci,
                    onStreamSetupTimings: Ln,
                    onFirstMessage: Jn,
                    onFirstMessageNetwork: Pi,
                    onFirstNonHeartbeatResponse: Mi,
                    onTtftBreakdown: $n,
                    onGatewayRequest: wn,
                    onTurnRuntimeSelected: di,
                    customModeIntent: B_
                  }), this._pendingInterruptedToolCallResolutionsByComposerId.delete(t), f_) {
                    const xo = fl ?? null,
                      va = PZa({
                        committed: xo,
                        draft: rf ?? null
                      });
                    va !== xo && Le.setData("committedCustomMode", va);
                  }
                  yc != null && Le.data.pendingExitedCustomMode?.id === yc.id && Le.setData("pendingExitedCustomMode", null);
                  const Oi = Fr0(Jd?.context),
                    or = this._workbenchEnvironmentService.isGlass === !0,
                    ns = n?.isAutoQueuedDispatch === !0;
                  Oi !== void 0 && !on.isBestOfNSubcomposer && (!or || ns) && (this._analyticsService.trackEvent("composer.review_command.submitted", {
                    surface: or ? "glass" : "editor",
                    isAutoQueuedDispatch: ns,
                    command: Oi
                  }), QEt.triggerAd());
                  const Ea = Le.data.latestChatGenerationUUID ?? Le.data.chatGenerationUUID;
                  if (f_ && Ea === pe) {
                    const xo = Le.data.activeCustomMode;
                    if (rf !== void 0 && xo !== null && xo !== void 0 && ya?.lifecycle === "entered" && Nqe(xo.mode, ya.mode) && xo.lifecycle === "entered") {
                      const va = dYm(xo);
                      va !== void 0 && Le.setData("activeCustomMode", va);
                    }
                  }
                  if (n?.onDidSendRequest) {
                    const xo = n.onDidSendRequest;
                    Promise.resolve().then(() => xo()).catch(va => {
                      this._composerLogService.error("[composer] error executing onDidSendRequest callback", va), this._structuredLogService.error("composer", "Error executing onDidSendRequest callback", va instanceof Error ? va : void 0, {
                        requestId: pe,
                        composerId: t
                      });
                    });
                  }
                  await Er, this._structuredLogService.info("composer", "Stream completed successfully", {
                    requestId: pe,
                    composerId: t,
                    totalTimeMs: performance.now() - Bn
                  }), Qd = !0, this._recentlyResumedComposerIds.delete(t);
                } catch ($c) {
                  const tm = Qf();
                  if (chs($c, tm)) {
                    Zd = !0, An("cancelled", void 0, {
                      cancel_source: HRi($c, tm)
                    });
                    return;
                  }
                  if (on.status !== "generating" || on.chatGenerationUUID !== pe) return;
                  const Ld = $c instanceof Ts ? vL($c) : void 0;
                  if ($c instanceof Ts && $c.code === tr.Canceled) this._structuredLogService.info("composer", "Stream canceled", {
                    requestId: pe,
                    composerId: t
                  });else {
                    this._composerLogService.error("[composer] Error in AI response:", JSON.stringify(Ld), $c);
                    const gm = $c;
                    this._structuredLogService.error("composer", "Error in AI response", $c instanceof Error ? $c : void 0, {
                      requestId: pe,
                      composerId: t,
                      errorMessage: String($c),
                      errorCode: $c instanceof Ts ? tr[$c.code] : void 0,
                      errorType: Ld?.error !== void 0 ? ko[Ld.error] : void 0,
                      isRetryable: Ld?.details?.isRetryable,
                      causeCode: gm.cause?.code,
                      causeSyscall: gm.cause?.syscall,
                      causeErrno: String(gm.cause?.errno),
                      isConnectError: String($c instanceof Ts)
                    });
                  }
                  if (!this._recentlyResumedComposerIds.has(t) && !Fc.signal.aborted && !fm() && $c instanceof Ts && Ld && Ld.error === ko.TIMEOUT) {
                    this._structuredLogService.info("composer", "Auto-resuming chat after timeout", {
                      requestId: pe,
                      composerId: t
                    }), this._recentlyResumedComposerIds.add(t);
                    try {
                      this.resumeChat(Le, {
                        ...n,
                        isAutoResume: !0,
                        _internalTurnTracker: $e
                      }), qe = !1;
                      return;
                    } catch (gm) {
                      this._composerLogService.error("[composer] Error during auto-resume of chat:", gm);
                    }
                  }
                  if (this._recentlyResumedComposerIds.delete(t), An("error", this.classifyTurnError($c), wDf($c)), ac = !0, Bu = $c instanceof KEt, wd = !0, Le && (this._composerCodeBlockService.setGeneratingCodeBlocksToAborted(Le), this._composerDataService.setLoadingToolFormerToolsToCancelled(Le)), bo($c), $c instanceof Ts) {
                    const gm = vL($c),
                      Nf = gm?.details?.isRetryable ?? void 0,
                      a1 = $c.code !== void 0 ? aat($c.code) : void 0,
                      Er = this.getModelNameForMetrics(Zs, this._aiSettingsService),
                      Go = gm?.error === ko.OPENAI_RATE_LIMIT_EXCEEDED || gm?.error === ko.PRO_USER_RATE_LIMIT_EXCEEDED || gm?.error === ko.FREE_USER_RATE_LIMIT_EXCEEDED || gm?.error === ko.API_KEY_RATE_LIMIT || gm?.error === ko.GPT_4_VISION_PREVIEW_RATE_LIMIT;
                    if (gm?.error !== void 0) {
                      try {
                        this._analyticsService.trackEvent("composer.agent_trajectory_stopped", {
                          composerId: t,
                          invocationID: pe,
                          stop_category: "provider_error",
                          stop_source: "other",
                          reason_code: "error.provider",
                          error_code: a1,
                          error_is_retryable: Nf,
                          provider_error: ko[gm.error] ?? "UNKNOWN",
                          provider_rate_limited: Go,
                          model: Er
                        });
                      } catch {}
                      this._analyticsService.trackEvent("composer.error.provider", {
                        error: ko[gm.error] ?? "UNKNOWN",
                        code: a1,
                        isRetryable: Nf,
                        rateLimited: Go,
                        model: Er,
                        requestId: pe
                      });
                    } else {
                      try {
                        this._analyticsService.trackEvent("composer.agent_trajectory_stopped", {
                          composerId: t,
                          invocationID: pe,
                          stop_category: "connection_error",
                          stop_source: "other",
                          reason_code: "error.connection",
                          error_code: a1,
                          error_is_retryable: Nf,
                          model: Er
                        });
                      } catch {}
                      this._analyticsService.trackEvent("composer.error.connection", {
                        code: a1,
                        isRetryable: Nf,
                        model: Er
                      });
                    }
                  }
                }