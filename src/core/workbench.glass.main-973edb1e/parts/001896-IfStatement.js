if (n?._internalBackgroundAbortSignal?.aborted) return;
            const ie = n?._internalPreSubmitTimings?.submitCalledAt ?? performance.now(),
              re = n?._internalPreSubmitTimings?.submitCalledAtEpochMs ?? Date.now();
            this._composerViewsService.isFindWidgetVisible(t) && this._composerViewsService.hideFindWidget(t);
            const se = n?.isResume ? "resume" : "new",
              oe = this._composerDataService.loadedComposers.byId[t],
              le = TDf({
                composerWorkspaceIdentifier: oe?.workspaceIdentifier,
                workspaceMetadataService: this._workspaceMetadataService,
                workbenchEnvironmentService: this._workbenchEnvironmentService
              }),
              ce = P_l(le),
              ae = ce && this._experimentService.checkFeatureGate("fix_remote_ssh_checkpoints", {
                disableExposureLog: !1
              }),
              de = ce ? "remote_ssh" : "local",
              ue = n?.isAutoResume === !0 || n?.isAutoFollowupFromStopHook === !0,
              pe = xi(),
              me = ue ? void 0 : this._captureSendColdStartMarkers(t),
              fe = jr0(me),
              be = PF(i, this._createSubmitTraceScope(pe)),
              {
                rootSpanCtx: ge,
                submitSpanCtx: _e
              } = be,
              Ee = performance.now();
            let ye, Te, Ce;
            const De = this.getModelDetails(t),
              Re = this.getUserTurnTracker(t, se, ue, de, n?._internalTurnTracker, De).then(ga => (ye = performance.now() - Ee, ga)),
              Me = this._composerDataService.getComposerHandleById(t, _e.spanContext()).then(ga => (Te = performance.now() - Ee, ga)),
              Fe = this._tryAcquireLocalAgentGuardRef(t).then(ga => (Ce = performance.now() - Ee, ga)),
              we = PF(i, await Fe),
              [$e, Le] = await Promise.all([Re, Me]);
            if (me !== void 0 && $e?.setColdStartMarkers(me), !ue && $e !== void 0 && Le !== void 0) {
              const ga = As0(Le.data.fullConversationHeadersOnly);
              if (ga !== void 0) {
                const th = byk({
                  existingUserTurnCount: ga,
                  isResumeOfExistingUserTurn: n?.isResume === !0
                });
                th !== void 0 && $e.setTurnNumber(th);
              }
            }
            let qe = !0,
              Ue = !1,
              Pe,
              Oe,
              Je,
              it,
              rt,
              Ke,
              nt,
              ze,
              ct = 0,
              ht = 0,
              xe,
              lt,
              He,
              Ne,
              tt,
              ot,
              gt,
              pt,
              mt,
              bt,
              It,
              Et,
              Tt,
              Gt,
              jt,
              Ft,
              Wt,
              nn;
            const tn = new cif();
            let gn, Tn, In;
            const en = () => {
                Pe === void 0 && (Pe = performance.now(), He = Date.now(), vi("network_started"));
              },
              wn = ga => {
                ct += 1, ga.outcome !== "ok" && (ht += 1), xe ??= ga, lt === void 0 && ga.firstContentMs !== void 0 && (lt = ga);
              };
            let fn;
            const xn = ga => {
                fn ??= ga;
              },
              di = ga => {
                const th = ga.runtime === tNo,
                  Hh = th ? void 0 : sn0(ga);
                !th && Hh === void 0 || $e?.setServedRoute({
                  runtime: Hh,
                  reason: ga.reason,
                  replacesEarlierRoute: ga.replacesEarlierRoute
                });
              };
            let Vn;
            const Ti = ga => {
              Vn ??= ga;
            };
            let hi,
              Ai = !1;
            const Ci = ga => {
              Ai || (Ai = !0, hi = ga);
            };
            let un;
            const Ln = ga => {
                un ??= ga;
              },
              Jn = ga => {
                Oe = ga;
              },
              Pi = ga => {
                Je = ga;
              },
              Mi = (ga, th) => {
                it = ga, Ke = performance.now(), nt = th;
              },
              $n = (ga, th) => {
                Ne === void 0 && (gn ??= performance.now() - Bn), ze = xt0(ze, ga, th);
              },
              Nn = () => Pe !== void 0 ? Pe - Bn : void 0,
              Gn = () => Pe !== void 0 && Gt !== void 0 ? Math.max(0, Pe - Gt) : void 0,
              Ei = () => Gt !== void 0 ? Math.max(0, Gt - Bn - (mt ?? 0) - (bt ?? 0) - (Et ?? 0) - (It ?? 0)) : void 0,
              Pn = () => {
                if (!$e) return;
                const ga = Nn();
                ga !== void 0 && $e.setPreNetworkMs(ga), $e.setPreNetworkBreakdown({
                  toAbortPhaseMs: mt,
                  abortWaitMs: bt,
                  hooksReadyWaitMs: Et,
                  hooksReadyTimedOut: Tt,
                  beforeSubmitHookMs: It,
                  prepMs: Ei(),
                  streamSetupMs: Gn(),
                  hostBridgeWaitMs: fn?.bridgeWaitMs,
                  hostEnsureSessionMs: fn?.ensureSessionMs,
                  hostLifecycleReadyMs: fn?.lifecycleReadyMs,
                  hostSendActionMs: fn?.sendActionMs,
                  hostAcceptToNetworkMs: fn?.acceptToNetworkMs
                }), $e.setClientTtftTimings({
                  ...a2f(tn, Pe),
                  firstOutputReceivedMs: gn,
                  postFirstOutputClientMs: Tn
                }), tn.headerInjectionTimedOut !== void 0 && $e.setHeaderInjectionTimedOut(tn.headerInjectionTimedOut), un !== void 0 && $e.setStreamSetupBreakdown(un);
                const th = ZMk({
                  requestContext: hi,
                  byteSnapshot: Vn ?? fn?.requestContextByteSnapshot
                });
                th !== void 0 && $e.setRequestContextOutcome(th), Oe !== void 0 && $e.setFirstMessageMs(Oe), Je !== void 0 && $e.setFirstMessageNetworkMs(Je), it !== void 0 && $e.setHandshakeMs(it), ze !== void 0 && HDk($e, ze.breakdown);
                const Hh = lt ?? xe;
                if (Hh !== void 0) {
                  const lb = !ce && ga !== void 0 && He !== void 0 ? ga + Math.max(0, Hh.sentAtEpochMs - He) : void 0;
                  $e.setGatewayRequestBreakdown({
                    requestSentMs: lb,
                    ttfbMs: Hh.ttfbMs,
                    firstEventMs: Hh.firstEventMs,
                    firstContentMs: Hh.firstContentMs,
                    streamMs: Hh.streamMs,
                    outputTokensPerSecond: Hh.outputTokensPerSecond,
                    httpStatus: Hh.httpStatus,
                    modelId: Hh.modelId,
                    gatewayRequestId: Hh.gatewayRequestId,
                    requestCount: ct,
                    errorCount: ht
                  });
                }
                rt !== void 0 ? $e.setPostFirstNonHeartbeatResponseClientMs(rt) : Ke !== void 0 && $e.setPostFirstNonHeartbeatResponseClientMs(performance.now() - Ke);
              },
              An = (ga, th, Hh) => {
                $e && (Pn(), $e.setRetryCount($e.retryCount), $e.finalize(ga, th, Hh), this._activeUserTurnTrackers.get(t) === $e && this._activeUserTurnTrackers.delete(t), zn && Pke({
                  category: "agent.loop",
                  message: `Agent turn ${ga} [${pe}]`,
                  level: ga === "error" ? "error" : "info",
                  data: {
                    requestId: pe,
                    composerId: t,
                    outcome: ga,
                    ...(th && {
                      errorType: th.errorType,
                      errorCode: th.errorCode
                    })
                  }
                }));
              },
              zn = this._shouldTrackSessionRecording();
            Ts0(pe, zn);
            const kn = ge.spanContext();
            if (!ue && $e ? kn?.traceId ? $e.start(pe, {
              traceId: kn.traceId,
              spanId: kn.spanId
            }) : $e.startUntraced(pe) : $e && kn?.traceId && $e.setTraceContext({
              traceId: kn.traceId,
              spanId: kn.spanId
            }), zn && Pke({
              category: "agent.loop",
              message: `Agent request submitted [${pe}]`,
              level: "info",
              data: {
                requestId: pe,
                composerId: t,
                generationUUID: pe,
                turnType: se,
                isContinuation: ue,
                textLength: e.length
              }
            }), !Le) {
              this._composerLogService.error("[composer] Cannot submit chat - composer not loaded"), this._structuredLogService.error("composer", "Cannot submit chat - composer not loaded", void 0, {
                requestId: pe,
                composerId: t
              }), An("error", {
                errorType: "non_retriable",
                errorCode: "composer_not_loaded",
                errorText: "Something went wrong. Please try opening a new chat."
              });
              return;
            }
            const Di = Le.data.workspaceIdentifier ?? _w(this._workspaceContextService.getWorkspace()),
              on = Le.data,
              Xt = on.fullConversationHeadersOnly.length === 0;
            if (!on.isNAL) {
              this._structuredLogService.error("composer", "Cannot submit chat - chat is too old and no longer supported", void 0, {
                requestId: pe,
                composerId: t
              });
              const ga = {
                  ...Q_(),
                  type: qr.HUMAN,
                  text: e,
                  codeBlocks: []
                },
                th = {
                  title: "Chat Too Old",
                  message: "This chat was created in an older version of Cursor and is no longer supported. Please start a new chat.",
                  isRetryable: !1,
                  error: new Mb({
                    error: ko.CUSTOM,
                    details: new O$e({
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
                      this._commandService.executeCommand(Q2e);
                    },
                    variant: "primary"
                  }]
                },
                Hh = {
                  ...Q_(),
                  codeBlocks: [],
                  type: qr.AI,
                  text: "",
                  errorDetails: th
                };
              this._composerDataService.appendComposerBubbles(Le, [ga, Hh], _e.spanContext()), n?._internalOnMessageRendered?.(), this._composerViewsService.triggerScrollToBottom(Le), n?.skipClearInput || this._composerUtilsService.clearText(Le), An("error", {
                errorType: "action_required",
                errorCode: "chat_too_old",
                errorText: "This chat was created in an older Cursor version and is no longer supported. Please start a new chat."
              });
              return;
            }
            if (this._structuredLogService.info("composer", "Chat submission started", {
              composerId: t,
              requestId: pe,
              textLength: e.length,
              hasContext: !!n?.contextOverride,
              isResume: !!n?.isResume
            }), this._shouldBlockDueToMissingGit()) {
              this._structuredLogService.warn("composer", "Blocking submission: team repo blocking rules configured but Git is missing/disabled", {
                requestId: pe,
                composerId: t
              });
              const ga = {
                  ...Q_(),
                  type: qr.HUMAN,
                  text: e,
                  codeBlocks: []
                },
                th = {
                  title: "Git Required",
                  message: "Your organization has configured repository access rules that require Git to be installed. Please install Git and restart Cursor to continue using the agent.",
                  isRetryable: !1,
                  error: new Mb({
                    error: ko.CUSTOM,
                    details: new O$e({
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
                      this._commandService.executeCommand("vscode.open", st.parse("https://git-scm.com/downloads"));
                    },
                    variant: "secondary"
                  }]
                },
                Hh = {
                  ...Q_(),
                  codeBlocks: [],
                  type: qr.AI,
                  text: "",
                  errorDetails: th
                };
              this._composerDataService.appendComposerBubbles(Le, [ga, Hh], _e.spanContext()), n?._internalOnMessageRendered?.(), this._composerViewsService.triggerScrollToBottom(Le), n?.skipClearInput || this._composerUtilsService.clearText(Le), An("error", {
                errorType: "action_required",
                errorCode: "git_missing",
                errorText: "Your organization has configured repository access rules that require Git to be installed. Please install Git and restart Cursor to continue using the agent."
              });
              return;
            }
            this._usageLimitPolicyStatusService.refetch();
            const vn = xFe(le) ?? "local",
              Hn = !!le;
            _e.setAttribute("cursor.remote.isRemote", Hn), _e.setAttribute("cursor.remote.isSSH", ce), le && _e.setAttribute("cursor.remote.authority", le), Dds(_e, {
              composerId: t
            });
            const Rn = D3(_e, "ComposerChatService.preNetwork"),
              Bn = performance.now();
            if (!ue) {
              const {
                source: ga,
                ...th
              } = Tt0({
                submitCalledAt: ie,
                submitCalledAtEpochMs: re,
                anchorAt: Bn,
                submitRequestedAt: n?.submitEventCtx?.submitRequestedAt,
                queuedAtMs: n?.queuedAtMs
              });
              nn = ga, Wt = {
                ...th,
                preSubmitLockWaitMs: n?._internalPreSubmitTimings?.lockWaitMs,
                preSubmitModelDetailsMs: ye,
                preSubmitComposerLoadMs: Te,
                preSubmitAgentGuardMs: Ce
              }, $e?.setClientTtftTimings(Wt), $e?.setDimensions({
                submitRequestSource: ga
              });
            }
            let Hi = !1;
            $e?.markSubmitStarted();
            const vi = ga => {
                if (Hi) return;
                Hi = !0;
                const th = Pe ?? performance.now();
                Rn.setAttribute("outcome", ga), Rn.setAttribute("preNetworkMs", th - Bn), ga === "network_started" && ge.setAttribute("preNetworkMs", th - Bn), Rn.setAttribute("toAbortMs", mt), Rn.setAttribute("abortWaitMs", bt), Rn.setAttribute("hooksReadyWaitMs", Et), Rn.setAttribute("hooksReadyTimedOut", Tt), Rn.setAttribute("beforeSubmitPromptHookMs", It), Gt !== void 0 && (Rn.setAttribute("prepMs", Ei()), Rn.setAttribute("streamSetupMs", Math.max(0, th - Gt))), Rn.setAttribute("runtime", this._getAgentRuntimeTag()), nr.end(), jt?.end(), Rn.end();
              },
              nr = PF(i, D3(Rn, "ComposerChatService.localProcessingBeforeStream")),
              $i = PF(i, {
                [Symbol.dispose]: () => vi("no_network")
              });
            let mi = !1,
              _r = [],
              rs = !1;
            const As = this._getAgentRuntimeTag(),
              Wr = () => {
                if (_r.length > 0 && !rs) {
                  rs = !0;
                  const ga = performance.now() - Bn;
                  _e.setAttribute("hang_ttft", ga), this._metricsService.distribution({
                    stat: "composer.submitChat.hangTtft",
                    value: ga,
                    tags: {
                      model: this.getModelNameForMetrics(Zs, this._aiSettingsService),
                      chatService: "agent",
                      runtime: As,
                      isWorktree: String(!!on?.gitWorktree || !!on?.pendingCreateWorktree || !!on?.worktreeStartedReadOnly)
                    }
                  });
                }
                for (const ga of _r) clearTimeout(ga);
                _r = [];
              },
              Ji = n ?? {};
            n = Ji;
            const gs = on.gitWorktree ? this._runPostGateWorktreeAvailability({
                beforeNetworkCtx: nr
              }) : void 0,
              zs = on.gitWorktree ? Ss0(this._workspaceContextService, this._gitContextService) : void 0,
              Jr = this._cursorHooksService.whenHooksReady(),
              mo = on.activeCustomMode,
              ml = mo != null ? GDf(mo, this._cursorRulesService) : void 0,
              Pa = this._workbenchEnvironmentService.isGlass && this._workspaceConnectionService.requiresTransportReadiness && this._workspaceConnectionService.automaticReconnectInBackground;
            let Or = !1;
            const go = Pa ? this._workspaceConnectionService.ensureTransportReady(Qs.None) : void 0;
            go !== void 0 && go.then(() => {
              Or = !0;
            }, () => {
              Or = !0;
            });
            const $s = this._runPostGateEnsureCapabilities({
                composerHandle: Le,
                beforeNetworkCtx: nr,
                generationUUID: pe,
                composerId: t,
                finalizeTurnNow: An
              }),
              ha = this._runPostGateStartSubmitChat({
                ensureCapabilitiesPromise: $s,
                extra: Ji,
                composerHandle: Le,
                composerId: t,
                text: e,
                beforeNetworkCtx: nr,
                generationUUID: pe,
                finalizeTurnNow: An
              });
            if (eIt(De), eIt(gs), eIt(zs), eIt(Jr), eIt(ml), eIt(go), eIt($s), eIt(ha), (await $s).kind !== "proceed") return;
            this._uiOverlayService.closeReportFeedbackModal();
            const Jo = this._composerModesService.getComposerUnifiedMode(t),
              Ol = PF(i, D3(nr, "getModelDetails")),
              Zs = await De;
            Ol.end();
            let io = n?.modelOverride;
            const Yo = this._composerDataService.getComposerData(Le);
            let nc = !1;
            if (!io) {
              const ga = Yo?.modelConfig ?? this._modelConfigService.getModelConfig(Jo === "background" ? "background-composer" : "composer"),
                th = this._modelConfigService.applySubmitModelOverrides(ga);
              th !== ga && th.modelName && (io = th.modelName, nc = !0);
            }
            !io && Yo?.modelConfig?.modelName && (io = Yo?.modelConfig?.modelName);
            let wo = io;
            if (io) {
              let ga = io;
              if (io.includes(",")) {
                const th = h2f(io);
                th && (ga = th);
              }
              wo = ga, Zs.modelName = this._aiSettingsService.getServerModelName(ga), Zs.maxMode = nc ? !1 : Yo?.modelConfig?.maxMode;
            }
            wo || (wo = Yo?.modelConfig?.modelName ?? this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelConfig.composer?.modelName ?? Zs.modelName);
            const bl = Yo?.status === "generating" ? n?.ignoreQueuing ? "send" : this._composerDataService.getComposerCapability(Le, lo.QUEUING)?.getQueueMessageBehavior(n?.modifierKeyStatus).behavior ?? "stop-and-send" : void 0;
            this._trackGlassComposerSubmitIfNeeded({
              composerId: t,
              generationUUID: pe,
              text: e,
              extra: n,
              unifiedMode: Jo,
              userFacingModelName: wo,
              queueMessageBehavior: bl,
              composerHandle: Le,
              composerForOverride: Yo
            });
            const hl = this.getModelNameForMetrics(Zs, this._aiSettingsService),
              Fi = this._modelConfigService.getSelectedModelsForComposer(Le)[0]?.modelId,
              Kn = Fi !== void 0 ? this._modelConfigService.resolveModelNameToCatalog(Fi) : void 0,
              dr = Cs0({
                modelId: Kn,
                hasByokCredentials: LRi(Zs),
                isKnownCatalogModel: Kn !== void 0 && this._modelConfigService.getAvailableDefaultModels().some(ga => ga.name === Kn)
              }),
              Gr = on.subagentInfo?.parentComposerId,
              es = jDf({
                composer: on,
                parentComposer: Gr !== void 0 ? this._composerDataService.getComposerDataIfLoaded(Gr) : void 0
              });
            _e.setAttribute("composer.selectedModel", hl), nr.setAttribute("composer.selectedModel", hl), Zs.maxMode !== void 0 && _e.setAttribute("composer.maxMode", Zs.maxMode), $e?.setModel(hl);
            const Si = De0(n?.unifiedModeOverride ?? Jo),
              Bs = {
                mode: Si,
                conversation: Xt ? "new" : "followup"
              };
            ue || $e?.setDimensions({
              mode: Si,
              isNewConversation: Xt
            });
            const Cr = {
              model: hl,
              runtime: this._getAgentRuntimeTag(),
              ...(vn ? {
                remoteType: vn
              } : {}),
              ...Bs
            };
            if (_e.setAttribute("chatService", "agent"), this._structuredLogService.info("composer", "Composer state loaded", {
              requestId: pe,
              composerId: t,
              modelName: Zs.modelName,
              unifiedMode: Jo,
              hasContext: Object.keys(on.context).length > 0
            }), n.isAutoFollowupFromStopHook || this._composerDataService.updateComposerData(Le, {
              stopHookLoopCount: 0
            }), gs !== void 0 && !(await gs)) {
              await ha;
              const th = (await zs) ?? Q_l;
              this._structuredLogService.warn("composer", "Worktree feature not available, blocking submission", {
                requestId: pe,
                composerId: t,
                hasWorktree: !!on.gitWorktree
              }), this._notificationService?.notify?.({
                severity: ii.Error,
                message: th
              });
              return;
            }
            if (_e.setAttribute("composer.tokenCount", on.tokenCount), on.analyticsMetadata && !on.analyticsMetadata.isSubmitted) {
              const ga = on.analyticsMetadata;
              switch (ga.source) {
                case "deeplink":
                  {
                    this._analyticsService.trackEvent("deeplink.submitted", {
                      type: "prompt",
                      correlationId: ga.correlationId,
                      promptHash: ga.promptHash,
                      composerId: on.composerId,
                      mode: Jo
                    });
                    break;
                  }
              }
              this._composerDataService.updateComposerData(Le, {
                analyticsMetadata: {
                  ...ga,
                  isSubmitted: !0
                }
              });
            }
            if ((await ha).kind !== "proceed" || n._internalBackgroundAbortSignal?.aborted) return;
            const Us = this._composerDataService.getToolFormer(Le),
              _o = Us ? Object.values(Us.pendingDecisions().pendingDecisions).some(ga => ga.blocking && ga.clientSideTool === St.ASK_QUESTION) : !1,
              Li = Us?.skipBlockingAskQuestionsForUserSubmit(n),
              cr = PF(i, {
                [Symbol.dispose]: () => {
                  Us && Li && Us.rejectAskQuestionsSkippedForUnsentSubmit(Li);
                }
              }),
              ar = Le.data.chatGenerationUUID,
              Ki = Le.data.conversationActionManager,
              _s = Ki instanceof Gze ? Ki.getGenerationUUID() : void 0,
              Hs = _s ?? ar,
              Is = PF(i, new Pt()),
              Ls = Ki !== void 0 ? this.createComposerStreamFinishPromise(Le, t, ga => !Hs || ga === Hs, Is) : void 0;
            !_o && Le.data.status !== "generating" && Ki instanceof Gze && this._composerDataService.updateComposerDataSetStore(Le, ga => ga("conversationActionManager", void 0));
            const xa = PF(i, D3(_e, "ComposerChatService.generating"));
            xa.setAttribute("composer.selectedModel", hl), !_o && Le.data.status === "generating" && this.markSummarizationBubblesAborted(Le, Le.data.generatingBubbleIds);
            const pa = Le.data.connectionState,
              yl = Le.data.reconnectTrigger;
            if (this._experimentService.checkFeatureGate(q_l, {
              disableExposureLog: !0
            }) && this._experimentService.checkFeatureGate("composer_defer_submit_transcript_render", {
              disableExposureLog: !1
            })) {
              const ga = new Pt();
              ga.add(Qr0()), ga.add($l(() => ga.dispose(), 0)), nr.setAttribute("transcriptRenderDeferred", !0);
            }
            Am(() => {
              this._composerDataService.updateComposerDataSetStore(Le, ga => {
                ga("status", "generating"), ga("abortReason", void 0), ga("generatingBubbleIds", []), ga("lastUpdatedAt", Date.now()), ga("turnTokenUsage", void 0), ga("chatGenerationUUID", pe), ga("latestChatGenerationUUID", pe), ga("connectionState", "connected"), ga("reconnectTrigger", void 0), ga("feedbackRequest", void 0);
              });
            });
            let fr = this._pendingInterruptedToolCallResolutionsByComposerId.get(t);
            const Qa = Le.data.conversationActionManager,
              mc = !_o && Qa !== void 0 && this._shouldAutoBackgroundForegroundToolsOnFollowup();
            if (!_o && Qa !== void 0) {
              if (mc) {
                var r = [];
                try {
                  const th = PF(r, D3(nr, "backgroundForegroundToolsOnInterrupt")),
                    Hh = await this._backgroundForegroundToolsForInterrupt(Le, {
                      requestId: Hs,
                      nextRequestId: pe,
                      composerId: t
                    });
                  th.end(), fr = this._mergeInterruptedToolCallResolutions(fr, Hh);
                } catch (th) {
                  var s = th,
                    o = !0;
                } finally {
                  Sle(r, s, o);
                }
              }
              const ga = {
                activeRequestId: Hs,
                nextRequestId: pe,
                hasPendingQuestionnaire: _o
              };
              this.logClientStreamAbort({
                composerId: t,
                requestId: Hs,
                source: "submit_chat_abort_existing",
                metadata: ga
              }), Qa.abort("new_message_submitted", {
                interruptedPendingToolCallResolutions: fr
              });
            }
            const Fc = this._abortControllerFactory.create("composer", {
              composerId: t,
              requestId: pe,
              context: "submitChatMaybeAbortCurrent"
            }, this.getAbortControllerSamplingRate());
            let ac = !1,
              Bu = !1,
              Qd = !1,
              dd,
              wd = !1,
              Zd = !1;
            const $h = W_l({
              composerEventService: this._composerEventService,
              isGlass: !!this._workbenchEnvironmentService.isGlass,
              generationUUID: pe,
              workspaceIdentifier: Di,
              origin: "submit"
            });
            let eo, Vl, Ms;
            const da = !!on.createdFromBackgroundAgent?.bcId;
            if (!da) {
              const ga = le !== void 0,
                th = !ga && this._experimentService.checkFeatureGate("composer_background_throttling_remote_only", {
                  disableExposureLog: !1
                });
              Ms = new ODf(Le, this._powerMainService, this._logService, {
                backgroundThrottlingDisableRemoteOnlyEnabled: th,
                isRemoteWorkspace: ga
              });
            }
            const fl = Le.data.committedCustomMode,
              ya = Le.data.activeCustomMode,
              yc = Le.data.pendingExitedCustomMode,
              Tm = (fl != null || ya != null || yc != null) && this._experimentService.checkFeatureGate("glass_custom_modes", {
                disableExposureLog: !1
              });
            let Jd;