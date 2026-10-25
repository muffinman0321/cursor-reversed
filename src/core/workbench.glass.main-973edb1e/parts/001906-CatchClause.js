catch (ga) {
              const th = eo?.signal?.reason,
                Hh = (typeof th == "string" ? th : void 0) ?? Fc.getReason();
              chs(ga, Hh) ? (Zd = !0, An("cancelled", void 0, {
                cancel_source: HRi(ga, Hh)
              })) : (ac = !0, Bu = ga instanceof KEt, An("error", this.classifyTurnError(ga), wDf(ga))), this._composerLogService.error("[composer] submitChatMaybeAbortCurrent errored!", ga), this._structuredLogService.error("composer", "submitChatMaybeAbortCurrent outer error", ga instanceof Error ? ga : void 0, {
                requestId: pe,
                composerId: t,
                errorMessage: String(ga)
              });
            } finally {
              var P = [];
              try {
                vi("no_network"), this._aiService.removeInprogressAIGeneration(pe), this._localModeRunAbortControllers.get(t)?.abortController === Fc && this._localModeRunAbortControllers.delete(t), Ms?.dispose(), Ms = void 0, Wr();
                const ga = PF(P, D3(_e, "ComposerChatService.postNetworkProcessing")),
                  th = performance.now(),
                  Hh = Fc.signal.aborted || on?.status === "aborted" || Zd;
                if (Hh && !mi && (this._metricsService.increment({
                  stat: "composer.submitChat.hang_abort",
                  tags: {
                    model: this.getModelNameForMetrics(Zs, this._aiSettingsService),
                    chatService: "agent",
                    runtime: As,
                    isWorktree: String(!!on?.gitWorktree || !!on?.pendingCreateWorktree || !!on?.worktreeStartedReadOnly),
                    ...(vn ? {
                      remoteType: vn
                    } : {})
                  }
                }), this._structuredLogService.info("composer", "Request aborted before first token", {
                  requestId: pe,
                  composerId: t,
                  elapsedMs: performance.now() - Bn,
                  chatService: "agent"
                })), ac && !Hh && on.chatGenerationUUID === pe && this.stopChat(Le, "error"), this._skipHandleAbortChat.delete(pe)) Hh && this.triggerStopHook(Le, "aborted", pe);else {
                  if (Lh(this._storageService, "autoFormatOnAgentFinish") ?? !1) {
                    const pg = new Set(),
                      rf = on.fullConversationHeadersOnly;
                    for (let Ed = rf.length - 1; Ed >= 0; Ed--) {
                      const zm = rf[Ed];
                      if (zm.type === qr.HUMAN) break;
                      const Rg = on.conversationMap[zm.bubbleId];
                      if (Rg?.toolFormerData) {
                        const Tb = Rg.toolFormerData.tool;
                        if (Tb === St.EDIT_FILE || Tb === St.EDIT_FILE_V2) {
                          const B_ = Rg.toolFormerData.params;
                          B_?.relativeWorkspacePath && pg.add(B_.relativeWorkspacePath);
                        }
                      }
                    }
                    if (pg.size > 0) {
                      var M = [];
                      try {
                        const Ed = PF(M, D3(ga, "autoFormatSaveFiles")),
                          zm = await this._pathService.userHome(),
                          Rg = fbe(zm),
                          Tb = [];
                        for (const B_ of pg) {
                          const f_ = r2n(B_, this._workspaceContextService, on);
                          f_ && !hX(f_, Rg) && Tb.push(f_);
                        }
                        Ed.setAttribute("fileCount", Tb.length), Tb.length > 0 && (await this._composerFileService.saveFiles({
                          uris: Tb,
                          composerData: on,
                          options: {
                            ignoreModifiedSince: !0,
                            force: !0
                          }
                        }));
                      } catch (Ed) {
                        var N = Ed,
                          O = !0;
                      } finally {
                        Sle(M, N, O);
                      }
                    }
                  }
                  if (Ue && xs0({
                    shouldFinalizeTurn: qe,
                    activeGenerationUUID: on.chatGenerationUUID,
                    turnGenerationUUID: pe,
                    status: on.status,
                    errored: ac,
                    isAborted: Hh
                  }) && (this._composerDataService.updateComposerDataSetStore(Le, pg => {
                    pg("status", "completed"), pg("generatingBubbleIds", []), pg("chatGenerationUUID", void 0);
                  }), this._composerDataService.getComposerCapability(Le, lo.QUEUING)?.tryDispatchNextQueueItem()), Hh) on.chatGenerationUUID === pe ? (this.handleAbortChat(Le, {
                    humanBubbleId: Jd?.bubbleId,
                    abortReason: "user"
                  }), this.triggerStopHook(Le, "aborted", pe)) : this._mcpProviderService.notifyTurnEnded({
                    conversationId: Le.composerId
                  });else if (Qd && !ac && (wd || on?.status === "completed")) {
                    if (this._composerDataService.setLoadingToolFormerToolsToCancelled(Le), ods({
                      composerHandle: Le,
                      isGlass: !!this._workbenchEnvironmentService.isGlass,
                      composerDataService: this._composerDataService,
                      composerViewsService: this._composerViewsService,
                      glassActiveAgentService: this._glassActiveAgentService
                    }), this._cursorHooksService.hasHookForStep(qd.afterAgentResponse)) {
                      var U = [];
                      try {
                        const rf = PF(U, D3(ga, "afterAgentResponseHook"));
                        try {
                          await this.executeAfterAgentResponseHook(Le, on, pe);
                        } catch (Ed) {
                          rf.setError(Ed instanceof Error ? Ed : String(Ed)), this._composerLogService.error("[composer] error executing afterAgentResponse hook", Ed);
                        }
                      } catch (rf) {
                        var j = rf,
                          $ = !0;
                      } finally {
                        Sle(U, j, $);
                      }
                    }
                    if (this._workbenchEnvironmentService.isGlass && Le.data.status === "completed" && Le.data.latestChatGenerationUUID === pe) {
                      const rf = Le.data.conversationState,
                        Ed = rf?.turnTimings ?? [],
                        zm = rf !== void 0 && Ed.length === rf.turns.length ? Ed[Ed.length - 1] : void 0;
                      dd = Is0({
                        accumulatedTurnDurationMs: zm?.durationMs,
                        bubbleTurnDurationMs: Awk(this._composerDataService.getLastAiBubbles(Le))
                      });
                    }
                    if (this.triggerStopHook(Le, "completed", pe), !this._workbenchEnvironmentService.isGlass && on) {
                      const rf = this._workspaceContextService.getWorkspace().folders.map(Ed => Ed.uri.scheme === "file" ? Ed.uri.fsPath : Ed.uri.path).filter(Ed => !!Ed);
                      dn0({
                        composerId: t,
                        composer: on,
                        gitContextService: this._gitContextService,
                        branchMetadataService: this._branchMetadataService,
                        analyticsService: this._analyticsService,
                        workspaceRoots: rf
                      });
                    }
                  } else ac && (ods({
                    composerHandle: Le,
                    isGlass: !!this._workbenchEnvironmentService.isGlass,
                    composerDataService: this._composerDataService,
                    composerViewsService: this._composerViewsService,
                    glassActiveAgentService: this._glassActiveAgentService
                  }), Bu && this._extensionHostExitAlertService.reportStoppedAgent(t), this.triggerStopHook(Le, "error", pe));
                }
                const lb = [];
                await pRi({
                  traceParent: ga.spanContext(),
                  name: "collectDiffEvents.slow",
                  thresholdMs: 10,
                  operation: async () => {
                    const Qf = this._composerCodeBlockService.getAllInlineDiffs(Le).filter(bf => bf.composerMetadata?.composerGenerationID === pe);
                    for (const bf of Qf) {
                      const pg = this._inlineDiffService.diffInfos.find(Ed => Ed.diffId === bf.id),
                        rf = {
                          uri: bf.uri,
                          composerId: t,
                          codeblockId: bf.composerMetadata?.codeblockId,
                          generationUUID: pe,
                          modelName: hl,
                          unifiedMode: Jo,
                          diffInfo: pg
                        };
                      lb.push(rf);
                    }
                    Qd && !ac && !Hh && this._onDidDisplayDiffs.fire(lb);
                  }
                }), n.onFinish?.(), this._composerEventService.fireMaybeRunOnComposerSettled({
                  composerId: t,
                  traceParent: _e.spanContext()
                });
                const yv = performance.now() - th;
                this._metricsService.distribution({
                  stat: "composer.submitChat.finallyDuration",
                  value: yv,
                  tags: {
                    model: hl
                  }
                }), Vl?.dispose(), Vl && Le.data.conversationActionManager === Vl && this._composerDataService.updateComposerDataSetStore(Le, Qm => Qm("conversationActionManager", void 0));
                const $v = this._getAgentRuntimeTag(),
                  qy = {
                    model: hl,
                    runtime: $v,
                    ...(vn ? {
                      remoteType: vn
                    } : {}),
                    ...Bs
                  },
                  V1 = Nn();
                V1 !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.preNetworkMs",
                  value: V1,
                  tags: {
                    ...qy,
                    ...fe
                  }
                }), mt !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.toAbortMs",
                  value: mt,
                  tags: qy
                }), bt !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.abortWaitMs",
                  value: bt,
                  tags: qy
                }), Et !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.hooksReadyWaitMs",
                  value: Et,
                  tags: {
                    ...qy,
                    hooksReadyTimedOut: String(Tt === !0)
                  }
                }), It !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.beforeSubmitPromptHookMs",
                  value: It,
                  tags: qy
                });
                const fy = Ei();
                fy !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.prepMs",
                  value: fy,
                  tags: qy
                });
                const pS = Gn();
                if (pS !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.streamSetupMs",
                  value: pS,
                  tags: qy
                }), fn !== void 0) {
                  const Qm = {
                    model: hl,
                    ...(vn ? {
                      remoteType: vn
                    } : {})
                  };
                  this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.bridgeWaitMs",
                    value: fn.bridgeWaitMs,
                    tags: Qm
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.ensureSessionMs",
                    value: fn.ensureSessionMs,
                    tags: Qm
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.lifecycleReadyMs",
                    value: fn.lifecycleReadyMs,
                    tags: Qm
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.sendActionMs",
                    value: fn.sendActionMs,
                    tags: Qm
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.acceptToNetworkMs",
                    value: fn.acceptToNetworkMs,
                    tags: Qm
                  });
                }
                Wt !== void 0 && nn !== void 0 && nds(this._metricsService, Wt, {
                  ...Cr,
                  submitRequestSource: nn
                });
                const {
                  headerInjectionMs: o1,
                  ...Af
                } = a2f(tn, Pe);
                if (nds(this._metricsService, {
                  ...Af,
                  firstOutputReceivedMs: gn,
                  postFirstOutputClientMs: Tn
                }, Cr), nds(this._metricsService, {
                  headerInjectionMs: o1
                }, {
                  ...Cr,
                  timedOut: String(tn.headerInjectionTimedOut === !0)
                }), Oe !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.firstMessageMs",
                  value: Oe,
                  tags: {
                    model: hl,
                    runtime: $v,
                    ...(Ft ? {
                      region: Ft
                    } : {})
                  }
                }), Je !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.firstMessageNetworkMs",
                  value: Je,
                  tags: {
                    model: hl,
                    runtime: $v,
                    ...(ot ? {
                      transportMode: ot
                    } : {}),
                    ...(pt ? {
                      socketReuse: pt
                    } : {}),
                    ...(Ft ? {
                      region: Ft
                    } : {})
                  }
                }), it !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.handshakeMs",
                  value: it,
                  tags: {
                    model: hl,
                    runtime: $v,
                    ...(nt && nt > 0 ? {
                      retried: "true"
                    } : void 0),
                    ...(ot ? {
                      transportMode: ot
                    } : {}),
                    ...(pt ? {
                      socketReuse: pt
                    } : {}),
                    ...(Ft ? {
                      region: Ft
                    } : {})
                  }
                }), rt !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.postFirstNonHeartbeatResponseClientMs",
                  value: rt,
                  tags: {
                    model: hl,
                    runtime: $v,
                    ...(Ft ? {
                      region: Ft
                    } : {})
                  }
                }), Ne !== void 0 && ze !== void 0) {
                  const Qm = Pt0({
                    ttftMs: Ne,
                    preNetworkMs: Nn(),
                    firstOutputReceivedMs: gn,
                    captured: ze,
                    tags: {
                      model: hl,
                      selectedModel: dr,
                      surface_kind: es,
                      runtime: $v,
                      ...Bs,
                      ...(ot ? {
                        transportMode: ot
                      } : {}),
                      ...(pt ? {
                        socketReuse: pt
                      } : {}),
                      ...(Ft ? {
                        region: Ft
                      } : {})
                    }
                  });
                  for (const Qf of Qm) Qf.kind === "increment" ? this._metricsService.increment({
                    stat: Qf.stat,
                    tags: Qf.tags
                  }) : this._metricsService.distribution({
                    stat: Qf.stat,
                    value: Qf.value,
                    tags: Qf.tags
                  });
                }
                if (In !== void 0 && !qe && In.dispose(), qe && $e) {
                  let Qm = "success";
                  if (ac ? Qm = "error" : (Hh || !Qd) && (Qm = "cancelled"), !$e.isFinalized()) {
                    const Qf = $e;
                    Pn(), Qf.setRetryCount(Qf.retryCount), Qf.markTurnEnded();
                    const bf = Qm === "cancelled" ? {
                        cancel_source: HRi(void 0, Fc.getReason())
                      } : void 0,
                      pg = () => Qf.finalize(Qm, void 0, bf),
                      rf = In !== void 0 && this._transcriptPaintWindow(t) !== void 0 ? In.settled : void 0;
                    rf === void 0 ? pg() : Xd(rf, VDf).then(pg).catch(Ed => {
                      this._composerLogService.error("[composer] Failed to finalize the turn outcome after its first paint:", Ed);
                    }), zn && Pke({
                      category: "agent.loop",
                      message: `Agent turn ${Qm} [${pe}]`,
                      level: Qm === "error" ? "error" : "info",
                      data: {
                        requestId: pe,
                        composerId: t,
                        outcome: Qm
                      }
                    });
                  }
                  this._activeUserTurnTrackers.get(t) === $e && this._activeUserTurnTrackers.delete(t);
                }
                $h.finish({
                  composerId: t,
                  isErrored: ac,
                  isAborted: Hh,
                  isCompleted: Qd,
                  diffEvents: lb,
                  humanBubbleId: Jd?.bubbleId,
                  startTime: Bn,
                  generationUUID: pe
                });
                const Cb = Qm => {
                    this._structuredLogService.error("composer", "failed to force persist composer data after submit", Qm instanceof Error ? Qm : new Error(String(Qm)), {
                      composerId: t,
                      requestId: pe
                    });
                  },
                  C1 = this._workbenchEnvironmentService.isGlass && Qd && !Hh && !ac && dd !== void 0 && Le.data.latestChatGenerationUUID === pe ? {
                    composerId: t,
                    generationUUID: pe,
                    durationMs: dd
                  } : void 0;
                let m_ = !1;
                try {
                  let Qm;
                  {
                    var H = [];
                    try {
                      const Qf = PF(H, D3(ga, "finalPersist"));
                      if (await Promise.all([C1 === void 0 ? this._composerDataService.manuallyPersistComposer(t, Qf.spanContext()) : this._composerDataService.manuallyPersistComposerOrThrow(t, Qf.spanContext()).catch(bf => {
                        Qm = {
                          error: bf
                        };
                      }), this._composerDataService.saveComposers(Qf.spanContext())]).catch(bf => {
                        throw Qf.setError(bf instanceof Error ? bf : String(bf)), bf;
                      }), Qm !== void 0) {
                        const {
                          error: bf
                        } = Qm;
                        Qf.setError(bf instanceof Error ? bf : String(bf));
                      }
                    } catch (Qf) {
                      var W = Qf,
                        z = !0;
                    } finally {
                      Sle(H, W, z);
                    }
                  }
                  await pRi({
                    traceParent: ga.spanContext(),
                    name: "storageFlush.slow",
                    thresholdMs: 50,
                    operation: () => this._storageService.flush()
                  }), Qm !== void 0 ? Cb(Qm.error) : (m_ = !0, C1 !== void 0 && Le.data.latestChatGenerationUUID === pe && this._composerEventService.fireDidPersistCompletedTurn(C1));
                } catch (Qm) {
                  Cb(Qm);
                }
                if (!fm() && m_ && Qd && !Hh && !ac) {
                  var K = [];
                  try {
                    const Qm = PF(K, D3(ga, "runIdleHooks"));
                    await this._composerAgentService.runIdleHooks(t);
                  } catch (Qm) {
                    var G = Qm,
                      Y = !0;
                  } finally {
                    Sle(K, G, Y);
                  }
                }
              } catch (ga) {
                var Q = ga,
                  X = !0;
              } finally {
                Sle(P, Q, X);
              }
            }