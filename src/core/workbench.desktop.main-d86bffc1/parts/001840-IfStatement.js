if (n?._internalBackgroundAbortSignal?.aborted) return;
            const ce = n?._internalPreSubmitTimings?.submitCalledAt ?? performance.now(),
              le = n?._internalPreSubmitTimings?.submitCalledAtEpochMs ?? Date.now();
            this._composerViewsService.isFindWidgetVisible(e) && this._composerViewsService.hideFindWidget(e);
            const ue = n?.isResume ? "resume" : "new",
              de = this._composerDataService.loadedComposers.byId[e],
              pe = QBh({
                composerWorkspaceIdentifier: de?.workspaceIdentifier,
                workspaceMetadataService: this._workspaceMetadataService,
                workbenchEnvironmentService: this._workbenchEnvironmentService
              }),
              fe = yPo(pe),
              me = fe && this._experimentService.checkFeatureGate("fix_remote_ssh_checkpoints", {
                disableExposureLog: !1
              }),
              Ce = fe ? "remote_ssh" : "local",
              ye = n?.isAutoResume === !0 || n?.isAutoFollowupFromStopHook === !0,
              ke = zn(),
              Re = ye ? void 0 : this._captureSendColdStartMarkers(e),
              Ne = yP_(Re),
              Ke = NN(i, this._createSubmitTraceScope(ke)),
              {
                rootSpanCtx: qe,
                submitSpanCtx: je
              } = Ke,
              it = performance.now();
            let Ge, Xe, Be;
            const dt = this.getModelDetails(e),
              et = this.getUserTurnTracker(e, ue, ye, Ce, n?._internalTurnTracker, dt).then(wa => (Ge = performance.now() - it, wa)),
              Qe = this._composerDataService.getComposerHandleById(e, je.spanContext()).then(wa => (Xe = performance.now() - it, wa)),
              lt = this._tryAcquireLocalAgentGuardRef(e).then(wa => (Be = performance.now() - it, wa)),
              xe = NN(i, await lt),
              [rt, Ue] = await Promise.all([et, Qe]);
            if (Re !== void 0 && rt?.setColdStartMarkers(Re), !ye && rt !== void 0 && Ue !== void 0) {
              const wa = lL_(Ue.data.fullConversationHeadersOnly);
              if (wa !== void 0) {
                const Ym = WWv({
                  existingUserTurnCount: wa,
                  isResumeOfExistingUserTurn: n?.isResume === !0
                });
                Ym !== void 0 && rt.setTurnNumber(Ym);
              }
            }
            let mt = !0,
              at = !1,
              Je,
              ht,
              Ot,
              Tt,
              Wt,
              Ht,
              Pt,
              Kt,
              gt = 0,
              st = 0,
              tt,
              St,
              kt,
              bt,
              Bt,
              Xt,
              tn,
              ln,
              an,
              pn,
              In,
              Nn,
              Ln,
              Ni,
              Hi,
              Qn,
              Bn,
              Ti;
            const cr = new fuh();
            let _r, Qr, Dr;
            const si = () => {
                Je === void 0 && (Je = performance.now(), kt = Date.now(), oo("network_started"));
              },
              Pr = wa => {
                gt += 1, wa.outcome !== "ok" && (st += 1), tt ??= wa, St === void 0 && wa.firstContentMs !== void 0 && (St = wa);
              };
            let Tr;
            const wr = wa => {
                Tr ??= wa;
              },
              gs = wa => {
                const Ym = wa.runtime === Rms,
                  vg = Ym ? void 0 : NR_(wa);
                !Ym && vg === void 0 || rt?.setServedRoute({
                  runtime: vg,
                  reason: wa.reason,
                  replacesEarlierRoute: wa.replacesEarlierRoute
                });
              };
            let Er;
            const so = wa => {
              Er ??= wa;
            };
            let ss,
              ra = !1;
            const Vo = wa => {
              ra || (ra = !0, ss = wa);
            };
            let li;
            const gr = wa => {
                li ??= wa;
              },
              es = wa => {
                ht = wa;
              },
              Ra = wa => {
                Ot = wa;
              },
              _c = (wa, Ym) => {
                Tt = wa, Ht = performance.now(), Pt = Ym;
              },
              ji = (wa, Ym) => {
                bt === void 0 && (_r ??= performance.now() - vi), Kt = eR_(Kt, wa, Ym);
              },
              hr = () => Je !== void 0 ? Je - vi : void 0,
              Gi = () => Je !== void 0 && Ni !== void 0 ? Math.max(0, Je - Ni) : void 0,
              bs = () => Ni !== void 0 ? Math.max(0, Ni - vi - (an ?? 0) - (pn ?? 0) - (Nn ?? 0) - (In ?? 0)) : void 0,
              qo = () => {
                if (!rt) return;
                const wa = hr();
                wa !== void 0 && rt.setPreNetworkMs(wa), rt.setPreNetworkBreakdown({
                  toAbortPhaseMs: an,
                  abortWaitMs: pn,
                  hooksReadyWaitMs: Nn,
                  hooksReadyTimedOut: Ln,
                  beforeSubmitHookMs: In,
                  prepMs: bs(),
                  streamSetupMs: Gi(),
                  hostBridgeWaitMs: Tr?.bridgeWaitMs,
                  hostEnsureSessionMs: Tr?.ensureSessionMs,
                  hostLifecycleReadyMs: Tr?.lifecycleReadyMs,
                  hostSendActionMs: Tr?.sendActionMs,
                  hostAcceptToNetworkMs: Tr?.acceptToNetworkMs
                }), rt.setClientTtftTimings({
                  ...TOh(cr, Je),
                  firstOutputReceivedMs: _r,
                  postFirstOutputClientMs: Qr
                }), cr.headerInjectionTimedOut !== void 0 && rt.setHeaderInjectionTimedOut(cr.headerInjectionTimedOut), li !== void 0 && rt.setStreamSetupBreakdown(li);
                const Ym = dr_({
                  requestContext: ss,
                  byteSnapshot: Er ?? Tr?.requestContextByteSnapshot
                });
                Ym !== void 0 && rt.setRequestContextOutcome(Ym), ht !== void 0 && rt.setFirstMessageMs(ht), Ot !== void 0 && rt.setFirstMessageNetworkMs(Ot), Tt !== void 0 && rt.setHandshakeMs(Tt), Kt !== void 0 && ts_(rt, Kt.breakdown);
                const vg = St ?? tt;
                if (vg !== void 0) {
                  const uO = !fe && wa !== void 0 && kt !== void 0 ? wa + Math.max(0, vg.sentAtEpochMs - kt) : void 0;
                  rt.setGatewayRequestBreakdown({
                    requestSentMs: uO,
                    ttfbMs: vg.ttfbMs,
                    firstEventMs: vg.firstEventMs,
                    firstContentMs: vg.firstContentMs,
                    streamMs: vg.streamMs,
                    outputTokensPerSecond: vg.outputTokensPerSecond,
                    httpStatus: vg.httpStatus,
                    modelId: vg.modelId,
                    gatewayRequestId: vg.gatewayRequestId,
                    requestCount: gt,
                    errorCount: st
                  });
                }
                Wt !== void 0 ? rt.setPostFirstNonHeartbeatResponseClientMs(Wt) : Ht !== void 0 && rt.setPostFirstNonHeartbeatResponseClientMs(performance.now() - Ht);
              },
              Fa = (wa, Ym, vg) => {
                rt && (qo(), rt.setRetryCount(rt.retryCount), rt.finalize(wa, Ym, vg), this._activeUserTurnTrackers.get(e) === rt && this._activeUserTurnTrackers.delete(e), ta && nue({
                  category: "agent.loop",
                  message: `Agent turn ${wa} [${ke}]`,
                  level: wa === "error" ? "error" : "info",
                  data: {
                    requestId: ke,
                    composerId: e,
                    outcome: wa,
                    ...(Ym && {
                      errorType: Ym.errorType,
                      errorCode: Ym.errorCode
                    })
                  }
                }));
              },
              ta = this._shouldTrackSessionRecording();
            sL_(ke, ta);
            const Ss = qe.spanContext();
            if (!ye && rt ? Ss?.traceId ? rt.start(ke, {
              traceId: Ss.traceId,
              spanId: Ss.spanId
            }) : rt.startUntraced(ke) : rt && Ss?.traceId && rt.setTraceContext({
              traceId: Ss.traceId,
              spanId: Ss.spanId
            }), ta && nue({
              category: "agent.loop",
              message: `Agent request submitted [${ke}]`,
              level: "info",
              data: {
                requestId: ke,
                composerId: e,
                generationUUID: ke,
                turnType: ue,
                isContinuation: ye,
                textLength: t.length
              }
            }), !Ue) {
              this._composerLogService.error("[composer] Cannot submit chat - composer not loaded"), this._structuredLogService.error("composer", "Cannot submit chat - composer not loaded", void 0, {
                requestId: ke,
                composerId: e
              }), Fa("error", {
                errorType: "non_retriable",
                errorCode: "composer_not_loaded",
                errorText: "Something went wrong. Please try opening a new chat."
              });
              return;
            }
            const la = Ue.data.workspaceIdentifier ?? fS(this._workspaceContextService.getWorkspace()),
              xn = Ue.data,
              An = xn.fullConversationHeadersOnly.length === 0;
            if (!xn.isNAL) {
              this._structuredLogService.error("composer", "Cannot submit chat - chat is too old and no longer supported", void 0, {
                requestId: ke,
                composerId: e
              });
              const wa = {
                  ...Ef(),
                  type: kr.HUMAN,
                  text: t,
                  codeBlocks: []
                },
                Ym = {
                  title: "Chat Too Old",
                  message: "This chat was created in an older version of Cursor and is no longer supported. Please start a new chat.",
                  isRetryable: !1,
                  error: new Mb({
                    error: uo.CUSTOM,
                    details: new KXe({
                      title: "Chat Too Old",
                      detail: "This chat was created in an older version of Cursor and is no longer supported. Please start a new chat.",
                      isRetryable: !1,
                      analyticsMetadata: {
                        actionRequired: "new_chat"
                      }
                    })
                  }),
                  extraButtons: [{
                    id: "new-chat",
                    label: "New Chat",
                    callback: () => {
                      this._commandService.executeCommand(rbe);
                    },
                    variant: "primary"
                  }]
                },
                vg = {
                  ...Ef(),
                  codeBlocks: [],
                  type: kr.AI,
                  text: "",
                  errorDetails: Ym
                };
              this._composerDataService.appendComposerBubbles(Ue, [wa, vg], je.spanContext()), n?._internalOnMessageRendered?.(), this._composerViewsService.triggerScrollToBottom(Ue), n?.skipClearInput || this._composerUtilsService.clearText(Ue), Fa("error", {
                errorType: "action_required",
                errorCode: "chat_too_old",
                errorText: "This chat was created in an older Cursor version and is no longer supported. Please start a new chat."
              });
              return;
            }
            if (this._structuredLogService.info("composer", "Chat submission started", {
              composerId: e,
              requestId: ke,
              textLength: t.length,
              hasContext: !!n?.contextOverride,
              isResume: !!n?.isResume
            }), this._shouldBlockDueToMissingGit()) {
              this._structuredLogService.warn("composer", "Blocking submission: team repo blocking rules configured but Git is missing/disabled", {
                requestId: ke,
                composerId: e
              });
              const wa = {
                  ...Ef(),
                  type: kr.HUMAN,
                  text: t,
                  codeBlocks: []
                },
                Ym = {
                  title: "Git Required",
                  message: "Your organization has configured repository access rules that require Git to be installed. Please install Git and restart Cursor to continue using the agent.",
                  isRetryable: !1,
                  error: new Mb({
                    error: uo.CUSTOM,
                    details: new KXe({
                      title: "Git Required",
                      detail: "Your organization has configured repository access rules that require Git to be installed. Please install Git and restart Cursor to continue using the agent.",
                      isRetryable: !1,
                      analyticsMetadata: {
                        actionRequired: "config"
                      }
                    })
                  }),
                  extraButtons: [{
                    id: "download-git",
                    label: "Download Git",
                    callback: () => {
                      this._commandService.executeCommand("vscode.open", Ae.parse("https://git-scm.com/downloads"));
                    },
                    variant: "secondary"
                  }]
                },
                vg = {
                  ...Ef(),
                  codeBlocks: [],
                  type: kr.AI,
                  text: "",
                  errorDetails: Ym
                };
              this._composerDataService.appendComposerBubbles(Ue, [wa, vg], je.spanContext()), n?._internalOnMessageRendered?.(), this._composerViewsService.triggerScrollToBottom(Ue), n?.skipClearInput || this._composerUtilsService.clearText(Ue), Fa("error", {
                errorType: "action_required",
                errorCode: "git_missing",
                errorText: "Your organization has configured repository access rules that require Git to be installed. Please install Git and restart Cursor to continue using the agent."
              });
              return;
            }
            this._usageLimitPolicyStatusService.refetch();
            const Jn = sLe(pe) ?? "local",
              or = !!pe;
            je.setAttribute("cursor.remote.isRemote", or), je.setAttribute("cursor.remote.isSSH", fe), pe && je.setAttribute("cursor.remote.authority", pe), $ir(je, {
              composerId: e
            });
            const $n = bD(je, "ComposerChatService.preNetwork"),
              vi = performance.now();
            if (!ye) {
              const {
                source: wa,
                ...Ym
              } = ZA_({
                submitCalledAt: ce,
                submitCalledAtEpochMs: le,
                anchorAt: vi,
                submitRequestedAt: n?.submitEventCtx?.submitRequestedAt,
                queuedAtMs: n?.queuedAtMs
              });
              Ti = wa, Bn = {
                ...Ym,
                preSubmitLockWaitMs: n?._internalPreSubmitTimings?.lockWaitMs,
                preSubmitModelDetailsMs: Ge,
                preSubmitComposerLoadMs: Xe,
                preSubmitAgentGuardMs: Be
              }, rt?.setClientTtftTimings(Bn), rt?.setDimensions({
                submitRequestSource: wa
              });
            }
            let no = !1;
            rt?.markSubmitStarted();
            const oo = wa => {
                if (no) return;
                no = !0;
                const Ym = Je ?? performance.now();
                $n.setAttribute("outcome", wa), $n.setAttribute("preNetworkMs", Ym - vi), wa === "network_started" && qe.setAttribute("preNetworkMs", Ym - vi), $n.setAttribute("toAbortMs", an), $n.setAttribute("abortWaitMs", pn), $n.setAttribute("hooksReadyWaitMs", Nn), $n.setAttribute("hooksReadyTimedOut", Ln), $n.setAttribute("beforeSubmitPromptHookMs", In), Ni !== void 0 && ($n.setAttribute("prepMs", bs()), $n.setAttribute("streamSetupMs", Math.max(0, Ym - Ni))), $n.setAttribute("runtime", this._getAgentRuntimeTag()), jo.end(), Hi?.end(), $n.end();
              },
              jo = NN(i, bD($n, "ComposerChatService.localProcessingBeforeStream")),
              qs = NN(i, {
                [Symbol.dispose]: () => oo("no_network")
              });
            let Ba = !1,
              Fc = [],
              iu = !1;
            const gh = this._getAgentRuntimeTag(),
              Kp = () => {
                if (Fc.length > 0 && !iu) {
                  iu = !0;
                  const wa = performance.now() - vi;
                  je.setAttribute("hang_ttft", wa), this._metricsService.distribution({
                    stat: "composer.submitChat.hangTtft",
                    value: wa,
                    tags: {
                      model: this.getModelNameForMetrics(Ha, this._aiSettingsService),
                      chatService: "agent",
                      runtime: gh,
                      isWorktree: String(!!xn?.gitWorktree || !!xn?.pendingCreateWorktree || !!xn?.worktreeStartedReadOnly)
                    }
                  });
                }
                for (const wa of Fc) clearTimeout(wa);
                Fc = [];
              },
              na = n ?? {};
            n = na;
            const Zc = xn.gitWorktree ? this._runPostGateWorktreeAvailability({
                beforeNetworkCtx: jo
              }) : void 0,
              pl = xn.gitWorktree ? tL_(this._workspaceContextService, this._gitContextService) : void 0,
              ia = this._cursorHooksService.whenHooksReady(),
              Ll = xn.activeCustomMode,
              om = Ll != null ? v5h(Ll, this._cursorRulesService) : void 0,
              am = this._workbenchEnvironmentService.isGlass && this._workspaceConnectionService.requiresTransportReadiness && this._workspaceConnectionService.automaticReconnectInBackground;
            let Ro = !1;
            const zl = am ? this._workspaceConnectionService.ensureTransportReady(ur.None) : void 0;
            zl !== void 0 && zl.then(() => {
              Ro = !0;
            }, () => {
              Ro = !0;
            });
            const th = this._runPostGateEnsureCapabilities({
                composerHandle: Ue,
                beforeNetworkCtx: jo,
                generationUUID: ke,
                composerId: e,
                finalizeTurnNow: Fa
              }),
              Mh = this._runPostGateStartSubmitChat({
                ensureCapabilitiesPromise: th,
                extra: na,
                composerHandle: Ue,
                composerId: e,
                text: t,
                beforeNetworkCtx: jo,
                generationUUID: ke,
                finalizeTurnNow: Fa
              });
            if (jit(dt), jit(Zc), jit(pl), jit(ia), jit(om), jit(zl), jit(th), jit(Mh), (await th).kind !== "proceed") return;
            this._uiOverlayService.closeReportFeedbackModal();
            const sh = this._composerModesService.getComposerUnifiedMode(e),
              Xv = NN(i, bD(jo, "getModelDetails")),
              Ha = await dt;
            Xv.end();
            let ch = n?.modelOverride;
            const tp = this._composerDataService.getComposerData(Ue);
            let J_ = !1;
            if (!ch) {
              const wa = tp?.modelConfig ?? this._modelConfigService.getModelConfig(sh === "background" ? "background-composer" : "composer"),
                Ym = this._modelConfigService.applySubmitModelOverrides(wa);
              Ym !== wa && Ym.modelName && (ch = Ym.modelName, J_ = !0);
            }
            !ch && tp?.modelConfig?.modelName && (ch = tp?.modelConfig?.modelName);
            let sk = ch;
            if (ch) {
              let wa = ch;
              if (ch.includes(",")) {
                const Ym = ROh(ch);
                Ym && (wa = Ym);
              }
              sk = wa, Ha.modelName = this._aiSettingsService.getServerModelName(wa), Ha.maxMode = J_ ? !1 : tp?.modelConfig?.maxMode;
            }
            sk || (sk = tp?.modelConfig?.modelName ?? this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelConfig.composer?.modelName ?? Ha.modelName);
            const ex = tp?.status === "generating" ? n?.ignoreQueuing ? "send" : this._composerDataService.getComposerCapability(Ue, fs.QUEUING)?.getQueueMessageBehavior(n?.modifierKeyStatus).behavior ?? "stop-and-send" : void 0;
            this._trackGlassComposerSubmitIfNeeded({
              composerId: e,
              generationUUID: ke,
              text: t,
              extra: n,
              unifiedMode: sh,
              userFacingModelName: sk,
              queueMessageBehavior: ex,
              composerHandle: Ue,
              composerForOverride: tp
            });
            const Gg = this.getModelNameForMetrics(Ha, this._aiSettingsService),
              ir = this._modelConfigService.getSelectedModelsForComposer(Ue)[0]?.modelId,
              Hn = ir !== void 0 ? this._modelConfigService.resolveModelNameToCatalog(ir) : void 0,
              Br = rL_({
                modelId: Hn,
                hasByokCredentials: q6n(Ha),
                isKnownCatalogModel: Hn !== void 0 && this._modelConfigService.getAvailableDefaultModels().some(wa => wa.name === Hn)
              }),
              Ys = xn.subagentInfo?.parentComposerId,
              Xo = p5h({
                composer: xn,
                parentComposer: Ys !== void 0 ? this._composerDataService.getComposerDataIfLoaded(Ys) : void 0
              });
            je.setAttribute("composer.selectedModel", Gg), jo.setAttribute("composer.selectedModel", Gg), Ha.maxMode !== void 0 && je.setAttribute("composer.maxMode", Ha.maxMode), rt?.setModel(Gg);
            const as = iA_(n?.unifiedModeOverride ?? sh),
              Kl = {
                mode: as,
                conversation: An ? "new" : "followup"
              };
            ye || rt?.setDimensions({
              mode: as,
              isNewConversation: An
            });
            const Ns = {
              model: Gg,
              runtime: this._getAgentRuntimeTag(),
              ...(Jn ? {
                remoteType: Jn
              } : {}),
              ...Kl
            };
            if (je.setAttribute("chatService", "agent"), this._structuredLogService.info("composer", "Composer state loaded", {
              requestId: ke,
              composerId: e,
              modelName: Ha.modelName,
              unifiedMode: sh,
              hasContext: Object.keys(xn.context).length > 0
            }), n.isAutoFollowupFromStopHook || this._composerDataService.updateComposerData(Ue, {
              stopHookLoopCount: 0
            }), Zc !== void 0 && !(await Zc)) {
              await Mh;
              const Ym = (await pl) ?? UPo;
              this._structuredLogService.warn("composer", "Worktree feature not available, blocking submission", {
                requestId: ke,
                composerId: e,
                hasWorktree: !!xn.gitWorktree
              }), this._notificationService?.notify?.({
                severity: _i.Error,
                message: Ym
              });
              return;
            }
            if (je.setAttribute("composer.tokenCount", xn.tokenCount), xn.analyticsMetadata && !xn.analyticsMetadata.isSubmitted) {
              const wa = xn.analyticsMetadata;
              switch (wa.source) {
                case "deeplink":
                  {
                    this._analyticsService.trackEvent("deeplink.submitted", {
                      type: "prompt",
                      correlationId: wa.correlationId,
                      promptHash: wa.promptHash,
                      composerId: xn.composerId,
                      mode: sh
                    });
                    break;
                  }
              }
              this._composerDataService.updateComposerData(Ue, {
                analyticsMetadata: {
                  ...wa,
                  isSubmitted: !0
                }
              });
            }
            if ((await Mh).kind !== "proceed" || n._internalBackgroundAbortSignal?.aborted) return;
            const va = this._composerDataService.getToolFormer(Ue),
              Ic = va ? Object.values(va.pendingDecisions().pendingDecisions).some(wa => wa.blocking && wa.clientSideTool === ct.ASK_QUESTION) : !1,
              qh = va?.skipBlockingAskQuestionsForUserSubmit(n),
              Nl = NN(i, {
                [Symbol.dispose]: () => {
                  va && qh && va.rejectAskQuestionsSkippedForUnsentSubmit(qh);
                }
              }),
              ml = Ue.data.chatGenerationUUID,
              au = Ue.data.conversationActionManager,
              Hl = au instanceof GNe ? au.getGenerationUUID() : void 0,
              Vu = Hl ?? ml,
              cp = NN(i, new We()),
              Eu = au !== void 0 ? this.createComposerStreamFinishPromise(Ue, e, wa => !Vu || wa === Vu, cp) : void 0;
            !Ic && Ue.data.status !== "generating" && au instanceof GNe && this._composerDataService.updateComposerDataSetStore(Ue, wa => wa("conversationActionManager", void 0));
            const Bp = NN(i, bD(je, "ComposerChatService.generating"));
            Bp.setAttribute("composer.selectedModel", Gg), !Ic && Ue.data.status === "generating" && this.markSummarizationBubblesAborted(Ue, Ue.data.generatingBubbleIds);
            const Sv = Ue.data.connectionState,
              MT = Ue.data.reconnectTrigger;
            if (this._experimentService.checkFeatureGate(PPo, {
              disableExposureLog: !0
            }) && this._experimentService.checkFeatureGate("composer_defer_submit_transcript_render", {
              disableExposureLog: !1
            })) {
              const wa = new We();
              wa.add(MP_()), wa.add(nl(() => wa.dispose(), 0)), jo.setAttribute("transcriptRenderDeferred", !0);
            }
            bh(() => {
              this._composerDataService.updateComposerDataSetStore(Ue, wa => {
                wa("status", "generating"), wa("abortReason", void 0), wa("generatingBubbleIds", []), wa("lastUpdatedAt", Date.now()), wa("turnTokenUsage", void 0), wa("chatGenerationUUID", ke), wa("latestChatGenerationUUID", ke), wa("connectionState", "connected"), wa("reconnectTrigger", void 0), wa("feedbackRequest", void 0);
              });
            });
            let cm = this._pendingInterruptedToolCallResolutionsByComposerId.get(e);
            const Aw = Ue.data.conversationActionManager,
              bE = !Ic && Aw !== void 0 && this._shouldAutoBackgroundForegroundToolsOnFollowup();
            if (!Ic && Aw !== void 0) {
              if (bE) {
                var r = [];
                try {
                  const Ym = NN(r, bD(jo, "backgroundForegroundToolsOnInterrupt")),
                    vg = await this._backgroundForegroundToolsForInterrupt(Ue, {
                      requestId: Vu,
                      nextRequestId: ke,
                      composerId: e
                    });
                  Ym.end(), cm = this._mergeInterruptedToolCallResolutions(cm, vg);
                } catch (Ym) {
                  var s = Ym,
                    o = !0;
                } finally {
                  GZ(r, s, o);
                }
              }
              const wa = {
                activeRequestId: Vu,
                nextRequestId: ke,
                hasPendingQuestionnaire: Ic
              };
              this.logClientStreamAbort({
                composerId: e,
                requestId: Vu,
                source: "submit_chat_abort_existing",
                metadata: wa
              }), Aw.abort("new_message_submitted", {
                interruptedPendingToolCallResolutions: cm
              });
            }
            const nS = this._abortControllerFactory.create("composer", {
              composerId: e,
              requestId: ke,
              context: "submitChatMaybeAbortCurrent"
            }, this.getAbortControllerSamplingRate());
            let iS = !1,
              Xf = !1,
              ok = !1,
              Zf,
              u_ = !1,
              Wv = !1;
            const y_ = MPo({
              composerEventService: this._composerEventService,
              isGlass: !!this._workbenchEnvironmentService.isGlass,
              generationUUID: ke,
              workspaceIdentifier: la,
              origin: "submit"
            });
            let tx, $1, tD;
            const nD = !!xn.createdFromBackgroundAgent?.bcId;
            if (!nD) {
              const wa = pe !== void 0,
                Ym = !wa && this._experimentService.checkFeatureGate("composer_background_throttling_remote_only", {
                  disableExposureLog: !1
                });
              tD = new l5h(Ue, this._powerMainService, this._logService, {
                backgroundThrottlingDisableRemoteOnlyEnabled: Ym,
                isRemoteWorkspace: wa
              });
            }
            const WB = Ue.data.committedCustomMode,
              OS = Ue.data.activeCustomMode,
              yE = Ue.data.pendingExitedCustomMode,
              nM = (WB != null || OS != null || yE != null) && this._experimentService.checkFeatureGate("glass_custom_modes", {
                disableExposureLog: !1
              });
            let rS;