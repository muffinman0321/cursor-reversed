catch (wa) {
              const Ym = tx?.signal?.reason,
                vg = (typeof Ym == "string" ? Ym : void 0) ?? nS.getReason();
              mrr(wa, vg) ? (Wv = !0, Fa("cancelled", void 0, {
                cancel_source: X6n(wa, vg)
              })) : (iS = !0, Xf = wa instanceof Uit, Fa("error", this.classifyTurnError(wa), YBh(wa))), this._composerLogService.error("[composer] submitChatMaybeAbortCurrent errored!", wa), this._structuredLogService.error("composer", "submitChatMaybeAbortCurrent outer error", wa instanceof Error ? wa : void 0, {
                requestId: ke,
                composerId: e,
                errorMessage: String(wa)
              });
            } finally {
              var O = [];
              try {
                oo("no_network"), this._aiService.removeInprogressAIGeneration(ke), this._localModeRunAbortControllers.get(e)?.abortController === nS && this._localModeRunAbortControllers.delete(e), tD?.dispose(), tD = void 0, Kp();
                const wa = NN(O, bD(je, "ComposerChatService.postNetworkProcessing")),
                  Ym = performance.now(),
                  vg = nS.signal.aborted || xn?.status === "aborted" || Wv;
                if (vg && !Ba && (this._metricsService.increment({
                  stat: "composer.submitChat.hang_abort",
                  tags: {
                    model: this.getModelNameForMetrics(Ha, this._aiSettingsService),
                    chatService: "agent",
                    runtime: gh,
                    isWorktree: String(!!xn?.gitWorktree || !!xn?.pendingCreateWorktree || !!xn?.worktreeStartedReadOnly),
                    ...(Jn ? {
                      remoteType: Jn
                    } : {})
                  }
                }), this._structuredLogService.info("composer", "Request aborted before first token", {
                  requestId: ke,
                  composerId: e,
                  elapsedMs: performance.now() - vi,
                  chatService: "agent"
                })), iS && !vg && xn.chatGenerationUUID === ke && this.stopChat(Ue, "error"), this._skipHandleAbortChat.delete(ke)) vg && this.triggerStopHook(Ue, "aborted", ke);else {
                  if (ph(this._storageService, "autoFormatOnAgentFinish") ?? !1) {
                    const W1 = new Set(),
                      ak = xn.fullConversationHeadersOnly;
                    for (let ck = ak.length - 1; ck >= 0; ck--) {
                      const mO = ak[ck];
                      if (mO.type === kr.HUMAN) break;
                      const gO = xn.conversationMap[mO.bubbleId];
                      if (gO?.toolFormerData) {
                        const fO = gO.toolFormerData.tool;
                        if (fO === ct.EDIT_FILE || fO === ct.EDIT_FILE_V2) {
                          const CP = gO.toolFormerData.params;
                          CP?.relativeWorkspacePath && W1.add(CP.relativeWorkspacePath);
                        }
                      }
                    }
                    if (W1.size > 0) {
                      var F = [];
                      try {
                        const ck = NN(F, bD(wa, "autoFormatSaveFiles")),
                          mO = await this._pathService.userHome(),
                          gO = Loe(mO),
                          fO = [];
                        for (const CP of W1) {
                          const vO = eTt(CP, this._workspaceContextService, xn);
                          vO && !jq(vO, gO) && fO.push(vO);
                        }
                        ck.setAttribute("fileCount", fO.length), fO.length > 0 && (await this._composerFileService.saveFiles({
                          uris: fO,
                          composerData: xn,
                          options: {
                            ignoreModifiedSince: !0,
                            force: !0
                          }
                        }));
                      } catch (ck) {
                        var H = ck,
                          B = !0;
                      } finally {
                        GZ(F, H, B);
                      }
                    }
                  }
                  if (at && cL_({
                    shouldFinalizeTurn: mt,
                    activeGenerationUUID: xn.chatGenerationUUID,
                    turnGenerationUUID: ke,
                    status: xn.status,
                    errored: iS,
                    isAborted: vg
                  }) && (this._composerDataService.updateComposerDataSetStore(Ue, W1 => {
                    W1("status", "completed"), W1("generatingBubbleIds", []), W1("chatGenerationUUID", void 0);
                  }), this._composerDataService.getComposerCapability(Ue, fs.QUEUING)?.tryDispatchNextQueueItem()), vg) xn.chatGenerationUUID === ke ? (this.handleAbortChat(Ue, {
                    humanBubbleId: rS?.bubbleId,
                    abortReason: "user"
                  }), this.triggerStopHook(Ue, "aborted", ke)) : this._mcpProviderService.notifyTurnEnded({
                    conversationId: Ue.composerId
                  });else if (ok && !iS && (u_ || xn?.status === "completed")) {
                    if (this._composerDataService.setLoadingToolFormerToolsToCancelled(Ue), vir({
                      composerHandle: Ue,
                      isGlass: !!this._workbenchEnvironmentService.isGlass,
                      composerDataService: this._composerDataService,
                      composerViewsService: this._composerViewsService,
                      glassActiveAgentService: this._glassActiveAgentService
                    }), this._cursorHooksService.hasHookForStep(Au.afterAgentResponse)) {
                      var G = [];
                      try {
                        const ak = NN(G, bD(wa, "afterAgentResponseHook"));
                        try {
                          await this.executeAfterAgentResponseHook(Ue, xn, ke);
                        } catch (ck) {
                          ak.setError(ck instanceof Error ? ck : String(ck)), this._composerLogService.error("[composer] error executing afterAgentResponse hook", ck);
                        }
                      } catch (ak) {
                        var j = ak,
                          q = !0;
                      } finally {
                        GZ(G, j, q);
                      }
                    }
                    if (this._workbenchEnvironmentService.isGlass && Ue.data.status === "completed" && Ue.data.latestChatGenerationUUID === ke) {
                      const ak = Ue.data.conversationState,
                        ck = ak?.turnTimings ?? [],
                        mO = ak !== void 0 && ck.length === ak.turns.length ? ck[ck.length - 1] : void 0;
                      Zf = aL_({
                        accumulatedTurnDurationMs: mO?.durationMs,
                        bubbleTurnDurationMs: Eqv(this._composerDataService.getLastAiBubbles(Ue))
                      });
                    }
                    if (this.triggerStopHook(Ue, "completed", ke), !this._workbenchEnvironmentService.isGlass && xn) {
                      const ak = this._workspaceContextService.getWorkspace().folders.map(ck => ck.uri.scheme === "file" ? ck.uri.fsPath : ck.uri.path).filter(ck => !!ck);
                      HR_({
                        composerId: e,
                        composer: xn,
                        gitContextService: this._gitContextService,
                        branchMetadataService: this._branchMetadataService,
                        analyticsService: this._analyticsService,
                        workspaceRoots: ak
                      });
                    }
                  } else iS && (vir({
                    composerHandle: Ue,
                    isGlass: !!this._workbenchEnvironmentService.isGlass,
                    composerDataService: this._composerDataService,
                    composerViewsService: this._composerViewsService,
                    glassActiveAgentService: this._glassActiveAgentService
                  }), Xf && this._extensionHostExitAlertService.reportStoppedAgent(e), this.triggerStopHook(Ue, "error", ke));
                }
                const uO = [];
                await C6n({
                  traceParent: wa.spanContext(),
                  name: "collectDiffEvents.slow",
                  thresholdMs: 10,
                  operation: async () => {
                    const Ek = this._composerCodeBlockService.getAllInlineDiffs(Ue).filter(Oy => Oy.composerMetadata?.composerGenerationID === ke);
                    for (const Oy of Ek) {
                      const W1 = this._inlineDiffService.diffInfos.find(ck => ck.diffId === Oy.id),
                        ak = {
                          uri: Oy.uri,
                          composerId: e,
                          codeblockId: Oy.composerMetadata?.codeblockId,
                          generationUUID: ke,
                          modelName: Gg,
                          unifiedMode: sh,
                          diffInfo: W1
                        };
                      uO.push(ak);
                    }
                    ok && !iS && !vg && this._onDidDisplayDiffs.fire(uO);
                  }
                }), n.onFinish?.(), this._composerEventService.fireMaybeRunOnComposerSettled({
                  composerId: e,
                  traceParent: je.spanContext()
                });
                const hO = performance.now() - Ym;
                this._metricsService.distribution({
                  stat: "composer.submitChat.finallyDuration",
                  value: hO,
                  tags: {
                    model: Gg
                  }
                }), $1?.dispose(), $1 && Ue.data.conversationActionManager === $1 && this._composerDataService.updateComposerDataSetStore(Ue, Zv => Zv("conversationActionManager", void 0));
                const iD = this._getAgentRuntimeTag(),
                  FL = {
                    model: Gg,
                    runtime: iD,
                    ...(Jn ? {
                      remoteType: Jn
                    } : {}),
                    ...Kl
                  },
                  jB = hr();
                jB !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.preNetworkMs",
                  value: jB,
                  tags: {
                    ...FL,
                    ...Ne
                  }
                }), an !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.toAbortMs",
                  value: an,
                  tags: FL
                }), pn !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.abortWaitMs",
                  value: pn,
                  tags: FL
                }), Nn !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.hooksReadyWaitMs",
                  value: Nn,
                  tags: {
                    ...FL,
                    hooksReadyTimedOut: String(Ln === !0)
                  }
                }), In !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.beforeSubmitPromptHookMs",
                  value: In,
                  tags: FL
                });
                const F9 = bs();
                F9 !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.prepMs",
                  value: F9,
                  tags: FL
                });
                const eW = Gi();
                if (eW !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.streamSetupMs",
                  value: eW,
                  tags: FL
                }), Tr !== void 0) {
                  const Zv = {
                    model: Gg,
                    ...(Jn ? {
                      remoteType: Jn
                    } : {})
                  };
                  this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.bridgeWaitMs",
                    value: Tr.bridgeWaitMs,
                    tags: Zv
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.ensureSessionMs",
                    value: Tr.ensureSessionMs,
                    tags: Zv
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.lifecycleReadyMs",
                    value: Tr.lifecycleReadyMs,
                    tags: Zv
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.sendActionMs",
                    value: Tr.sendActionMs,
                    tags: Zv
                  }), this._metricsService.distribution({
                    stat: "composer.submitChat.agentHost.acceptToNetworkMs",
                    value: Tr.acceptToNetworkMs,
                    tags: Zv
                  });
                }
                Bn !== void 0 && Ti !== void 0 && pir(this._metricsService, Bn, {
                  ...Ns,
                  submitRequestSource: Ti
                });
                const {
                  headerInjectionMs: pO,
                  ...Qb
                } = TOh(cr, Je);
                if (pir(this._metricsService, {
                  ...Qb,
                  firstOutputReceivedMs: _r,
                  postFirstOutputClientMs: Qr
                }, Ns), pir(this._metricsService, {
                  headerInjectionMs: pO
                }, {
                  ...Ns,
                  timedOut: String(cr.headerInjectionTimedOut === !0)
                }), ht !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.firstMessageMs",
                  value: ht,
                  tags: {
                    model: Gg,
                    runtime: iD,
                    ...(Qn ? {
                      region: Qn
                    } : {})
                  }
                }), Ot !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.firstMessageNetworkMs",
                  value: Ot,
                  tags: {
                    model: Gg,
                    runtime: iD,
                    ...(Xt ? {
                      transportMode: Xt
                    } : {}),
                    ...(ln ? {
                      socketReuse: ln
                    } : {}),
                    ...(Qn ? {
                      region: Qn
                    } : {})
                  }
                }), Tt !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.handshakeMs",
                  value: Tt,
                  tags: {
                    model: Gg,
                    runtime: iD,
                    ...(Pt && Pt > 0 ? {
                      retried: "true"
                    } : void 0),
                    ...(Xt ? {
                      transportMode: Xt
                    } : {}),
                    ...(ln ? {
                      socketReuse: ln
                    } : {}),
                    ...(Qn ? {
                      region: Qn
                    } : {})
                  }
                }), Wt !== void 0 && this._metricsService.distribution({
                  stat: "composer.submitChat.postFirstNonHeartbeatResponseClientMs",
                  value: Wt,
                  tags: {
                    model: Gg,
                    runtime: iD,
                    ...(Qn ? {
                      region: Qn
                    } : {})
                  }
                }), bt !== void 0 && Kt !== void 0) {
                  const Zv = iR_({
                    ttftMs: bt,
                    preNetworkMs: hr(),
                    firstOutputReceivedMs: _r,
                    captured: Kt,
                    tags: {
                      model: Gg,
                      selectedModel: Br,
                      surface_kind: Xo,
                      runtime: iD,
                      ...Kl,
                      ...(Xt ? {
                        transportMode: Xt
                      } : {}),
                      ...(ln ? {
                        socketReuse: ln
                      } : {}),
                      ...(Qn ? {
                        region: Qn
                      } : {})
                    }
                  });
                  for (const Ek of Zv) Ek.kind === "increment" ? this._metricsService.increment({
                    stat: Ek.stat,
                    tags: Ek.tags
                  }) : this._metricsService.distribution({
                    stat: Ek.stat,
                    value: Ek.value,
                    tags: Ek.tags
                  });
                }
                if (Dr !== void 0 && !mt && Dr.dispose(), mt && rt) {
                  let Zv = "success";
                  if (iS ? Zv = "error" : (vg || !ok) && (Zv = "cancelled"), !rt.isFinalized()) {
                    const Ek = rt;
                    qo(), Ek.setRetryCount(Ek.retryCount), Ek.markTurnEnded();
                    const Oy = Zv === "cancelled" ? {
                        cancel_source: X6n(void 0, nS.getReason())
                      } : void 0,
                      W1 = () => Ek.finalize(Zv, void 0, Oy),
                      ak = Dr !== void 0 && this._transcriptPaintWindow(e) !== void 0 ? Dr.settled : void 0;
                    ak === void 0 ? W1() : op(ak, y5h).then(W1).catch(ck => {
                      this._composerLogService.error("[composer] Failed to finalize the turn outcome after its first paint:", ck);
                    }), ta && nue({
                      category: "agent.loop",
                      message: `Agent turn ${Zv} [${ke}]`,
                      level: Zv === "error" ? "error" : "info",
                      data: {
                        requestId: ke,
                        composerId: e,
                        outcome: Zv
                      }
                    });
                  }
                  this._activeUserTurnTrackers.get(e) === rt && this._activeUserTurnTrackers.delete(e);
                }
                y_.finish({
                  composerId: e,
                  isErrored: iS,
                  isAborted: vg,
                  isCompleted: ok,
                  diffEvents: uO,
                  humanBubbleId: rS?.bubbleId,
                  startTime: vi,
                  generationUUID: ke
                });
                const BL = Zv => {
                    this._structuredLogService.error("composer", "failed to force persist composer data after submit", Zv instanceof Error ? Zv : new Error(String(Zv)), {
                      composerId: e,
                      requestId: ke
                    });
                  },
                  VB = this._workbenchEnvironmentService.isGlass && ok && !vg && !iS && Zf !== void 0 && Ue.data.latestChatGenerationUUID === ke ? {
                    composerId: e,
                    generationUUID: ke,
                    durationMs: Zf
                  } : void 0;
                let tW = !1;
                try {
                  let Zv;
                  {
                    var z = [];
                    try {
                      const Ek = NN(z, bD(wa, "finalPersist"));
                      if (await Promise.all([VB === void 0 ? this._composerDataService.manuallyPersistComposer(e, Ek.spanContext()) : this._composerDataService.manuallyPersistComposerOrThrow(e, Ek.spanContext()).catch(Oy => {
                        Zv = {
                          error: Oy
                        };
                      }), this._composerDataService.saveComposers(Ek.spanContext())]).catch(Oy => {
                        throw Ek.setError(Oy instanceof Error ? Oy : String(Oy)), Oy;
                      }), Zv !== void 0) {
                        const {
                          error: Oy
                        } = Zv;
                        Ek.setError(Oy instanceof Error ? Oy : String(Oy));
                      }
                    } catch (Ek) {
                      var Y = Ek,
                        Z = !0;
                    } finally {
                      GZ(z, Y, Z);
                    }
                  }
                  await C6n({
                    traceParent: wa.spanContext(),
                    name: "storageFlush.slow",
                    thresholdMs: 50,
                    operation: () => this._storageService.flush()
                  }), Zv !== void 0 ? BL(Zv.error) : (tW = !0, VB !== void 0 && Ue.data.latestChatGenerationUUID === ke && this._composerEventService.fireDidPersistCompletedTurn(VB));
                } catch (Zv) {
                  BL(Zv);
                }
                if (!SE() && tW && ok && !vg && !iS) {
                  var X = [];
                  try {
                    const Zv = NN(X, bD(wa, "runIdleHooks"));
                    await this._composerAgentService.runIdleHooks(e);
                  } catch (Zv) {
                    var K = Zv,
                      Q = !0;
                  } finally {
                    GZ(X, K, Q);
                  }
                }
              } catch (wa) {
                var te = wa,
                  ee = !0;
              } finally {
                GZ(O, te, ee);
              }
            }