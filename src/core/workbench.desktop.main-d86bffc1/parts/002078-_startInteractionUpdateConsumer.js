_startInteractionUpdateConsumer(e, t, n, i) {
          const r = this._ensurePerAgent(e);
          if (r.interactionConsumer !== void 0) return;
          t.data.pendingCloudInterruptAtMs !== void 0 && t.setData("pendingCloudInterruptAtMs", void 0);
          const s = this._createCloudAgentStreamUiDiagnosticLogger(e, t),
            o = Vh(),
            a = new crt(this.instantiationService, t, t.data.conversationActionManager, t.data.chatGenerationUUID, {
              resolveConversationParentAgentId: () => this._conversationParentAgentId(e, t),
              onInteractionUpdateDropped: pe => {
                u6_({
                  agentId: e,
                  updateCase: pe.message.case,
                  metricsService: this.metricsService,
                  diagnosticLogger: s
                });
              },
              onEditToolCallCompleted: pe => {
                this._onDidCompleteCloudAgentEdit.fire({
                  agentId: e,
                  path: pe.relativePath
                }), this._onCloudAgentEditCompleted(e, pe.relativePath).catch(fe => {
                  this.structuredLogService.error("background_composer", "CloudAgentRepository: Error syncing workspace model after edit tool completion", fe instanceof Error ? fe : void 0, {
                    agentId: e
                  });
                });
              },
              onTodoToolCallCompleted: () => {
                this._onCloudAgentTodoCompleted(e).catch(pe => {
                  this.structuredLogService.error("background_composer", "CloudAgentRepository: Error restoring plan models after todo tool completion", pe instanceof Error ? pe : void 0, {
                    agentId: e
                  });
                });
              },
              onSwitchModeToolCallCompleted: pe => {
                t.setData("unifiedMode", pe.targetModeId);
              }
            }),
            c = 16,
            l = [];
          let u,
            h = Promise.resolve(),
            p = !1,
            g = !1,
            f,
            v,
            b = !1;
          const y = async () => {
              if (b) return;
              v ??= this._cloudAgentCacheService.loadPendingKickoffPrompt(e);
              const pe = await v;
              return b ? void 0 : pe;
            },
            w = () => {
              b = !0, this._cloudAgentCacheService.deletePendingKickoffPrompt(e), delete r.restoreFirstMessageAfterCreated;
            },
            E = () => {
              const pe = r.loadedAgent?.backgroundComposerData;
              return (this._cloudAgents.find(me => me.bcId === e) ?? this._loadableSubagents?.get(e))?.isKilled === !0 || pe?.isKilled === !0;
            },
            x = () => {
              if (E()) return !0;
              const pe = this._getCloudAgentStatus(e);
              return pe !== void 0 && !mT(pe);
            },
            A = pe => !x() && pe !== void 0 && uM_(pe),
            M = () => {
              if (u !== void 0 && (clearTimeout(u), u = void 0), l.length === 0) return;
              const pe = l.splice(0);
              jjh({
                agentId: e,
                depth: pe.length,
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), h = h.then(async () => {
                for (const fe of pe) {
                  if (g) return;
                  try {
                    await a.sendUpdate(o, fe.update), Gjh({
                      agentId: e,
                      updateCase: fe.update.message.case,
                      lagMs: Math.max(0, Date.now() - fe.receivedAtMs),
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    });
                  } catch (me) {
                    $or({
                      agentId: e,
                      updateCase: fe.update.message.case,
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error processing coalesced interaction update", me instanceof Error ? me : void 0, {
                      agentId: e
                    });
                  }
                }
              });
            },
            D = pe => pe === "textDelta" || pe === "thinkingDelta",
            L = async (pe, fe) => {
              M(), h = h.then(async () => {
                if (!g) try {
                  a.flushPendingTextDeltas(), await fe();
                } catch (me) {
                  $or({
                    agentId: e,
                    updateCase: pe,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error applying stream-ordered conversation mutation", me instanceof Error ? me : void 0, {
                    agentId: e,
                    updateCase: pe
                  });
                }
              }), await h;
            },
            O = () => {
              const pe = n.conversationState.value;
              if (!pe) return;
              const fe = Gor(pe),
                me = q7e(this._cloudAgents.find(Re => Re.bcId === e)?.source ?? this.getAgentHeader?.(e)?.cloudSource),
                Ce = r.lastHydratedTranscript !== void 0 && r.lastHydratedEventNotificationUiEnabled === me && jor(r.lastHydratedTranscript, fe),
                ye = f !== void 0 && f.enableEventNotificationUi === me && jor(f.transcript, fe);
              if (Ce || ye) {
                Hor({
                  agentId: e,
                  outcome: "skipped",
                  metricsService: this.metricsService,
                  diagnosticLogger: s
                });
                return;
              }
              const ke = {
                transcript: fe,
                enableEventNotificationUi: me
              };
              f = ke, Hor({
                agentId: e,
                outcome: "scheduled",
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), Promise.resolve().then(() => {
                p || f !== ke || (f = void 0, this._startPostAttachPipeline(e, t, n));
              });
            };
          let F;
          const H = n6_(e, pe => {
            if (p || pe.stalledForMs < TYh) return;
            const fe = Date.now();
            if (F !== void 0 && fe - F < EYh || this._perAgentState(e)?.awaitingForcedUserMessageId !== void 0 || this.experimentService?.checkFeatureGate(CYh, {
              disableExposureLog: !0
            }) === !1) return;
            F = fe;
            const me = l.length;
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: measured a stalled cloud agent pane", {
              agentId: e,
              stalledForMs: pe.stalledForMs,
              uiProgressAgeMs: pe.uiProgressAgeMs,
              pendingDepth: me,
              host: pe.host,
              agentKind: pe.agentKind,
              lagKind: pe.lagKind
            }), l6_({
              stalledForMs: pe.stalledForMs,
              pendingDepth: me,
              host: pe.host,
              agentKind: pe.agentKind,
              lagKind: pe.lagKind,
              metricsService: this.metricsService
            }), O();
          });
          let B = !1;
          const G = {
              kind: "live"
            },
            j = async (pe, fe = G) => {
              const me = Date.now(),
                Ce = fe.kind === "live" ? n.getLatestOffsetKey() : fe.offsetKey;
              try {
                if (pe.message.case !== "turnEnded" && pe.message.case !== "postRequestPrompt" && pe.message.case !== "feedbackRequest" && pe.message.case !== void 0 && this._noteConversationContentActivity?.(e), this._releasePendingCloudInterruptOnUpdate?.(e, pe), this._shouldSuppressUpdateDuringForceSubmitGate(e, pe)) {
                  Wjh({
                    agentId: e,
                    reason: "force_submit_gate",
                    updateCase: pe.message.case,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  });
                  return;
                }
                if (pe.message.case !== "turnEnded" && pe.message.case !== "postRequestPrompt" && pe.message.case !== "feedbackRequest" && Ce !== void 0 && (r.lastAppliedInteractionUpdateOffsetKey === void 0 || MZ(Ce, r.lastAppliedInteractionUpdateOffsetKey) > 0) && (r.lastAppliedInteractionUpdateOffsetKey = Ce), xYh.has(pe.message.case) && Sye(t, !1), pe.message.case === "userMessageAppended") {
                  const ye = pe.message.value,
                    ke = ye.userMessage;
                  if (!ke?.messageId) {
                    M(), await h;
                    return;
                  }
                  const Re = ke.messageId;
                  LKh(t, Re) && this._settleStalePendingAskQuestions?.(e, t), this._markPendingClientFollowupBubbleConfirmed?.(e, Re), await L(pe.message.case, async () => {
                    this._removeQueueItemFromHandle(e, t, Re), (await y())?.messageId === Re && w(), await this._handleUserMessageAppended(e, t, ye, n), Sye(t, !1), this._closeShownSubmitNowGaps?.(e, t.data, "echoed");
                    const Ke = ke.customModeIntent?.intent,
                      qe = Ke?.case === "exit" ? Ke.value.exitedMode : void 0;
                    qe !== void 0 && bh(() => {
                      t.data.activeCustomMode?.mode.id === qe.id && t.setData("activeCustomMode", null), t.data.pendingExitedCustomMode != null && t.setData("pendingExitedCustomMode", null);
                    });
                  });
                  return;
                }
                if (pe.message.case === "turnEnded") {
                  await L(pe.message.case, () => {
                    w();
                    const ye = t.data.status === "generating",
                      ke = A(r.loadedAgent?.backgroundComposerData?.workflowStatus);
                    Sye(t, ke, this.experimentService), ke ? this._onDidEndCloudAgentTurn?.fire(e) : t.setData("status", "completed"), t.setData("generatingBubbleIds", []), t.setData("chatGenerationUUID", void 0), B = !0, this._onComposerLeftGenerating(e, t, ye, {
                      workflowStatus: r.loadedAgent?.backgroundComposerData?.workflowStatus,
                      isArchived: !1
                    }), O(), cFo({
                      agentId: e,
                      terminalState: "turn_ended",
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    }), this._noteSubmitNowGapsStillMissing?.(e, "turn_ended");
                  });
                  return;
                }
                if (pe.message.case === "postRequestPrompt" || pe.message.case === "feedbackRequest") {
                  Wjh({
                    agentId: e,
                    reason: "post_turn_ui",
                    updateCase: pe.message.case,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  });
                  return;
                }
                if (pe.message.case === "activeBranchChange" && this._applyActiveBranchTrackingFromState({
                  agentId: e,
                  handle: t,
                  activeBranchName: pe.message.value.branchName,
                  source: {
                    kind: "live_update",
                    offsetKey: Ce,
                    repoPath: pe.message.value.path
                  }
                }), D(pe.message.case)) {
                  l.push({
                    update: pe,
                    receivedAtMs: me
                  }), jjh({
                    agentId: e,
                    depth: l.length,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  }), u === void 0 && (u = setTimeout(M, c));
                  return;
                }
                M(), h = h.then(async () => {
                  if (!g) try {
                    await a.sendUpdate(o, pe), Gjh({
                      agentId: e,
                      updateCase: pe.message.case,
                      lagMs: Math.max(0, Date.now() - me),
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    });
                  } catch (ye) {
                    $or({
                      agentId: e,
                      updateCase: pe.message.case,
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error processing non-coalesceable interaction update", ye instanceof Error ? ye : void 0, {
                      agentId: e
                    });
                  }
                }), await h;
              } catch (ye) {
                $or({
                  agentId: e,
                  updateCase: pe.message.case,
                  metricsService: this.metricsService,
                  diagnosticLogger: s
                }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error processing interaction update", ye instanceof Error ? ye : void 0, {
                  agentId: e
                });
              }
            },
            q = async pe => {
              M();
              const fe = wir(pe),
                me = Pit(pe),
                Ce = r.loadedAgent?.backgroundComposerData?.workflowStatus,
                ye = me && (Ce === void 0 || !Pit(Ce)),
                ke = this._getCloudAgentStatus(e) ?? fe,
                Re = ke !== fe,
                Ne = r.loadedAgent?.setBackgroundComposerData,
                Ke = pe === _d.IDLE && r.loadedAgent?.backgroundComposerData?.workflowStatus === _d.WAITING_FOR_BACKGROUND_WORK,
                qe = !Ke && this._shouldApplyAuthoritativeWorkflowStatus(e, pe);
              qe && Ne?.("workflowStatus", pe);
              const je = t.data.status === "generating";
              Ke || r.loadedAgent?.updateBackgroundComposerLifecycle({
                status: ke
              }), this._onComposerLeftGenerating(e, t, je, {
                workflowStatus: pe,
                isArchived: !1
              });
              const it = r.loadedAgent?.backgroundComposerData?.hasStartedVm === !0;
              if (Ne && me && (Ne("hasStartedVm", !0), r.resolvedWorkspaceReference === void 0 ? r.maybeStartWorkspaceConnection?.() : it ? ye && this._reconnectWorkspaceForNewTurn(r) : this._startWorkspaceConnectionAfterVmReady(e)), pe === _d.ERROR) {
                const xe = !this._isProjectRoot(e) && !this._isCloudAgentChild(e) && !this._isGrokBotAuthoredCloudAgent(e) ? await y() : void 0;
                if (xe) {
                  const {
                    restoreFirstMessageAfterCreated: rt
                  } = r;
                  w();
                  const Ue = this._buildSubmitErrorDetailsFromUserFacingErrorDetails(n.getLatestUserFacingErrorDetails()) ?? this._buildSubmitErrorDetails(new Error("Cloud agent failed before the first response")),
                    mt = xe.context ?? zS();
                  (rt ? rt({
                    text: xe.text,
                    richText: xe.richText,
                    context: mt,
                    errorDetails: Ue
                  }) : this._restoreFirstMessageToEmptyStateDraft(sne, xe.text, xe.richText, mt, Ue)).finally(() => {
                    this._removeAgentsFromRepository([e]);
                  });
                  return;
                }
              }
              const Ge = Re || !qe,
                Xe = A(pe),
                Be = !Ge && !Xe && (B || t.data.status === "generating"),
                dt = t.data.status === "generating",
                et = r.optimisticStatusTransition?.targetStatus === yo.RUNNING;
              !Ge && Xe ? t.data.status !== "generating" && (Sye(t, !0, this.experimentService), t.setData("status", "generating")) : qe && !Xe && dt && !et ? (Sye(t, !1), t.setData("status", "completed"), t.setData("generatingBubbleIds", []), t.setData("chatGenerationUUID", void 0), this._onComposerLeftGenerating(e, t, !0, {
                workflowStatus: pe,
                isArchived: !1
              })) : this._settleParkedMainBotComposer?.(e, t, r.loadedAgent?.backgroundComposerData?.workflowStatus) === !0 && this._onComposerLeftGenerating(e, t, !0, {
                workflowStatus: _d.WAITING_FOR_BACKGROUND_WORK,
                isArchived: !1
              }), !Ge && (Be && (B = !1, this._refreshSlashInventoryOnTurnComplete(e)), me || (this._startPostAttachPipeline(e, t, n), cFo({
                agentId: e,
                terminalState: "workflow_inactive",
                metricsService: this.metricsService,
                diagnosticLogger: s
              })));
            },
            z = pe => {
              if (pe.query.case === "askQuestionInteractionQuery") {
                this._handleCloudAskQuestionInteractionQuery(e, t, pe);
                return;
              }
              if (pe.query.case === "mcpAuthRequestQuery") {
                if (!this.experimentService.checkFeatureGate(xMo, {
                  disableExposureLog: !0
                })) {
                  this._rejectCloudMcpAuthInteractionQuery(e, pe, "Interactive cloud MCP authentication is disabled");
                  return;
                }
                this._handleCloudMcpAuthInteractionQuery(e, t, pe);
              }
            },
            Y = async () => {
              let pe;
              do pe = h, await pe; while (pe !== h);
            },
            Z = (pe, fe) => {
              if (fe !== !0 || !n.interactionUpdateListeners.has(j)) {
                O();
                return;
              }
              n.interactionUpdateListeners.delete(j), n.interactionQueryListeners.delete(z), M(), (async () => (await op(Y(), lUn, () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Re-attach stopped waiting on in-flight stream updates", {
                agentId: e,
                waitMs: lUn
              })), !p && (g = !0, delete r.lastAppliedInteractionUpdateOffsetKey, this._rebindInteractionUpdateConsumer(e, t, n, {
                onlyChangedTurns: !0
              }))))();
            };
          this._applyCloudAgentStreamErrorToHandle(e, t, n.streamError.value);
          const X = n.streamError.onChange(pe => {
              this._applyCloudAgentStreamErrorToHandle(e, t, pe);
            }),
            K = pe => {
              const fe = n.conversationState.value;
              if (!fe) return;
              const me = pe?.hydrateVisibleConversation === !0;
              d6_({
                agentId: e,
                visibleHydrationEnabled: me,
                stateTurnCount: fe.turns.length,
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), bh(() => {
                t.setData("conversationState", fe), w3o(t, fe), this._syncContextTokenDetailsFromState(t, fe), this._setHeaderConversationState(e, fe), this._applyActiveBranchTrackingFromState({
                  agentId: e,
                  handle: t,
                  activeBranchName: fe.activeBranchName,
                  source: {
                    kind: "checkpoint",
                    stateCursor: n.getConversationStateOffsetKey?.()
                  }
                });
              }), me && O(), this._projectKnownCloudSubagentLifecycle(e);
            },
            Q = () => {
              typeof this._hydrateAdmittedCustomModeFromStream == "function" && this._hydrateAdmittedCustomModeFromStream(e, t, n);
            },
            te = () => {
              if (n.getLatestVideoAnnotationsBlobIdState === void 0) return;
              const pe = n.getLatestVideoAnnotationsBlobIdState();
              pe.observed && this.videoAnnotationService.ensureLoadedFromBlobId(e, pe.blobId);
            },
            ee = () => {
              const pe = n.getLatestVoiceCallsBlobIdState?.();
              pe?.observed === !0 && this.cloudAgentVoiceCallsService.applyBlobId(e, pe.blobId);
            },
            ne = (pe = n.getLatestSuggestedRepoNames?.()) => {
              pe === void 0 || pe.length === 0 || r.loadedAgent?.setBackgroundComposerData?.("suggestedRepoNames", pe);
            };
          K(), Q(), te(), ee(), ne();
          const oe = () => {
              K({
                hydrateVisibleConversation: !0
              });
            },
            ce = () => {
              Q();
            },
            le = () => {
              te();
            },
            ue = pe => {
              ne(pe);
            };
          n.conversationStateListeners.add(oe), n.admittedCustomModeStateListeners?.add(ce), n.videoAnnotationsBlobIdListeners?.add(le), n.voiceCallsBlobIdListeners?.add(ee), n.suggestedRepoNamesListeners?.add(ue), n.workflowStatusListeners.add(q), n.newInitialStateListeners.add(Z);
          const de = async () => {
            for (; !p;) {
              const pe = n.takePendingInteractionUpdates?.() ?? [];
              if (pe.length === 0) break;
              for (const fe of pe) {
                if (p) return;
                await j(fe.update, {
                  kind: "buffered",
                  offsetKey: fe.offsetKey
                });
              }
            }
            if (!p) {
              M(), n.interactionUpdateListeners.add(j), n.interactionQueryListeners.add(z);
              for (const pe of n.takePendingInteractionQueries?.() ?? []) z(pe);
            }
          };
          (async () => {
            const pe = n.waitForNetworkInitialState?.();
            if (pe) {
              s2e({
                id: "initial_state_wait",
                stage: "begin",
                agentId: e,
                composerId: t.composerId
              });
              let fe;
              const me = Date.now();
              try {
                fe = await w8_({
                  stream: n,
                  networkInitialState: pe,
                  windows: this._networkInitialStateWait ?? O3o,
                  isDisposed: () => p
                });
              } finally {
                s2e({
                  id: "initial_state_wait",
                  stage: "end",
                  agentId: e,
                  composerId: t.composerId
                });
              }
              const Ce = Date.now() - me;
              this.metricsService?.increment({
                stat: "glass.cloud_agent.initial_state_wait",
                tags: {
                  outcome: fe
                }
              }), fe !== "ready" && fe !== "disposed" && this.structuredLogService.info("background_composer", "CloudAgentRepository: initial state wait left the fast path", {
                agentId: e,
                outcome: fe,
                waitedMs: Ce
              });
            }
            if (!p) {
              te();
              try {
                s2e({
                  id: "snapshot_hydrate",
                  stage: "begin",
                  agentId: e,
                  composerId: t.composerId
                }), await this._startPostAttachPipeline(e, t, n, i);
              } catch {} finally {
                s2e({
                  id: "snapshot_hydrate",
                  stage: "end",
                  agentId: e,
                  composerId: t.composerId
                });
              }
              try {
                s2e({
                  id: "drain_buffered",
                  stage: "begin",
                  agentId: e,
                  composerId: t.composerId
                });
                try {
                  await de();
                } finally {
                  s2e({
                    id: "drain_buffered",
                    stage: "end",
                    agentId: e,
                    composerId: t.composerId
                  });
                }
                p || JU_(e);
              } catch (fe) {
                this.structuredLogService.error("background_composer", "CloudAgentRepository: failed to drain pre-attach updates and attach the live listener", fe instanceof Error ? fe : void 0, {
                  agentId: e
                });
              }
            }
          })(), r.interactionConsumer = {
            rehydrateVisibleFromCheckpoint: O,
            whenApplied: Y,
            dropUnpaintedDeltas: () => {
              l.length = 0, a.dropUnpaintedDeltas();
            },
            dispose: () => {
              p = !0, cFo({
                agentId: e,
                terminalState: "consumer_disposed",
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), h6_(e), H(), M(), X.dispose(), n.interactionUpdateListeners.delete(j), n.interactionQueryListeners.delete(z), n.conversationStateListeners.delete(oe), n.admittedCustomModeStateListeners?.delete(ce), n.videoAnnotationsBlobIdListeners?.delete(le), n.voiceCallsBlobIdListeners?.delete(ee), n.suggestedRepoNamesListeners?.delete(ue), this.videoAnnotationService.releaseStreamSource(e), n.workflowStatusListeners.delete(q), n.newInitialStateListeners.delete(Z), h.finally(() => {
                g && (a.dropUnpaintedDeltas(), a.releaseUnfinishedToolCalls()), a.dispose();
              });
            }
          };
        }
        _handleCloudAskQuestionInteractionQuery(e, t, n) {
          if (n.query.case !== "askQuestionInteractionQuery") return;
          const i = n.query.value;
          if (!i) return;
          this._stampAskQuestionInteractionQueryId(t, i.toolCallId, n.id);
          const r = this._ensurePerAgent(e).askQuestionQueryIds;
          this._askQuestionQueryIdFromBubble(t, i.toolCallId) !== void 0 ? r.delete(i.toolCallId) : r.set(i.toolCallId, n.id);
        }
        async _rejectCloudMcpAuthInteractionQuery(e, t, n) {
          if (t.query.case !== "mcpAuthRequestQuery") return;
          const i = t.query.value?.args?.toolCallId ?? "";
          try {
            await this._submitCloudMcpAuthInteractionResponse(e, i, t.id, {
              case: "mcpAuthRequestResponse",
              value: h3o(n)
            });
          } catch (r) {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to auto-reject cloud MCP auth query", r instanceof Error ? r : void 0, {
              agentId: e,
              queryId: t.id,
              reason: n
            });
          }
        }
        _handleCloudMcpAuthInteractionQuery(e, t, n) {
          if (n.query.case !== "mcpAuthRequestQuery") return;
          const i = n.query.value;
          if (!i?.args) return;
          const {
            serverIdentifier: r,
            toolCallId: s
          } = i.args;
          if (!r || !s) return;
          const o = this._ensurePerAgent(e);
          if (o.mcpAuthQueryIds.set(s, n.id), o.mcpAuthQueryInstalledAtMs?.set(s, Date.now()), o.mcpAuthSweptQueryIds?.delete(s), o.mcpAuthRowSawPendingToolCallIds?.delete(s), this._reconcileStoredCloudMcpAuthResolution(), this._perAgentState(e)?.mcpAuthQueryIds.get(s) !== n.id) return;
          this._refreshCloudMcpAuthHeaderStatus(e);
          const a = v$e(t);
          if (!a) return;
          const c = new yet({
              serverIdentifier: r
            }),
            l = JSON.stringify({
              serverIdentifier: r
            }),
            u = a.getOrCreateBubbleId({
              toolCallId: s,
              toolIndex: 0,
              modelCallId: s,
              toolCallType: ct.MCP_AUTH,
              params: {
                case: "mcpAuthParams",
                value: c
              },
              rawArgs: l,
              name: "mcp_auth"
            }),
            h = a.getBubbleData(u);
          if (h?.userDecision === "accepted" || h?.userDecision === "rejected") {
            h.status !== "loading" && o.mcpAuthSubmitsInFlight?.has(s) !== !0 && (o.mcpAuthQueryIds.delete(s), o.mcpAuthQueryInstalledAtMs?.delete(s), o.mcpAuthRowSawPendingToolCallIds?.delete(s), this._refreshCloudMcpAuthHeaderStatus(e));
            return;
          }
          a.setBubbleData(u, {
            tool: ct.MCP_AUTH,
            toolCallId: s,
            name: "mcp_auth",
            rawArgs: l,
            params: c,
            status: "loading",
            result: void 0,
            additionalData: {
              alreadyAuthenticated: !1
            }
          });
        }
        _liveAskQuestionQueryId(e) {
          return e !== void 0 && e !== 0 ? e : void 0;
        }
        _composerHandleForAgent(e) {
          const t = this._perAgentState(e)?.loadedAgent;
          return (t !== void 0 && !t.isDisposed ? t.composerDataHandle : void 0) ?? this.composerDataService?.getHandleIfLoaded?.(e);
        }
        _liveAskQuestionCapability(e) {
          const t = e ? v$e(e) : void 0;
          return typeof t?.setBubbleData == "function" ? t : void 0;
        }
        _snapshotAskQuestionBubble(e, t) {
          const n = this._liveAskQuestionCapability(e);
          if (typeof n?.getBubbleData == "function") return vD_(n, t);
          const i = e ? xl(e.data.conversationMap)?.[t]?.toolFormerData : void 0;
          if (i) return {
            additionalData: i.additionalData !== void 0 && i.additionalData !== null && typeof i.additionalData == "object" ? {
              ...i.additionalData
            } : i.additionalData,
            result: i.result,
            status: i.status
          };
        }
        _writeAskQuestionBubbleUpdate(e, t, n, i) {
          const r = this._liveAskQuestionCapability(e);
          if (r) {
            r.setBubbleData(t, n, i);
            return;
          }
          if (!e) return;
          const s = xl(e.data.conversationMap)?.[t];
          s?.toolFormerData && this.composerDataService.updateComposerBubble(e, t, {
            toolFormerData: i?.mergeAdditionalData === !1 ? {
              ...s.toolFormerData,
              ...n
            } : cir(s.toolFormerData, n)
          });
        }
        _stalePendingAskQuestionsToSettle(e, t) {
          const n = e.data?.conversationMap,
            i = e.data?.fullConversationHeadersOnly;
          if (n === void 0 || i === void 0) return [];
          const r = xl(n),
            s = xl(i),
            o = v$e(e),
            a = [];
          let c;
          for (let l = s.length - 1; l >= 0; l--) {
            const u = s[l];
            if (!u) continue;
            if (u.type === kr.HUMAN) {
              const g = r[u.bubbleId];
              g !== void 0 && g.isSteer !== !0 && g.isOptimistic !== !0 && (c = g.isSimulatedMsg === !0 ? "other" : "user");
              continue;
            }
            if (c === void 0 && !t || SA_(u.grouping, ct.ASK_QUESTION)) continue;
            const h = r[u.bubbleId],
              p = c3h(h === void 0 ? o?.getBubbleData?.(u.bubbleId) : h.toolFormerData)?.toolCallId;
            p && a.push({
              bubbleId: u.bubbleId,
              toolCallId: p,
              passedBy: c
            });
          }
          return a;
        }
        _settleStalePendingAskQuestions(e, t, n) {
          const i = this._cloudAgents?.find(o => o.bcId === e) ?? this._loadableSubagents?.get(e),
            r = n ?? i?.status,
            s = i !== void 0 && (r === yo.FINISHED || r === yo.ERROR || r === yo.EXPIRED) && i.hasPendingInteraction !== !0;
          for (const {
            bubbleId: o,
            toolCallId: a,
            passedBy: c
          } of this._stalePendingAskQuestionsToSettle(t, s)) c === void 0 && this._resolveAskQuestionQueryId(e, a) !== void 0 || (this._writeAskQuestionBubbleUpdate(t, o, Uir(c ?? "other"), {
            mergeAdditionalData: !1
          }), this._perAgentState(e)?.askQuestionQueryIds.delete(a), this._dropAskQuestionPendingDecision(t, a));
        }
        _writeOptimisticQuestionnaireUpdate(e, t, n, i) {
          const r = this._snapshotAskQuestionBubble(t, n);
          return this._writeAskQuestionBubbleUpdate(t, n, i), () => {
            this._composerHandleForAgent(e) !== t || !r || this._writeAskQuestionBubbleUpdate(t, n, r, {
              mergeAdditionalData: !1
            });
          };
        }
        _dropAskQuestionPendingDecision(e, t) {
          const n = this._liveAskQuestionCapability(e);
          typeof n?.removePendingDecisionForToolCall == "function" && t && n.removePendingDecisionForToolCall(t);
        }
        _supersedePendingQuestionnaireForFollowup(e, t) {
          const n = Bir(t);
          if (n === void 0) return;
          const {
            bubbleId: i,
            toolCallId: r
          } = n;
          return {
            restore: this._writeOptimisticQuestionnaireUpdate(e, t, i, Uir()),
            commit: () => {
              this._perAgentState(e)?.askQuestionQueryIds.delete(r), this._dropAskQuestionPendingDecision(t, r);
            }
          };
        }
        _askQuestionBubbleIdForToolCall(e, t) {
          const n = v$e(e);
          if (typeof n?.getBubbleIdByToolCallId == "function") {
            const r = n.getBubbleIdByToolCallId(t);
            if (r) return r;
          }
          const i = xl(e.data.conversationMap);
          if (i) {
            for (const [r, s] of Object.entries(i)) if (s?.toolFormerData?.toolCallId === t) return r;
          }
        }
        _askQuestionAdditionalData(e, t) {
          const n = v$e(e),
            i = this._askQuestionBubbleIdForToolCall(e, t);
          if (i && typeof n?.getBubbleData == "function") return n.getBubbleData(i)?.additionalData;
          if (i) return xl(e.data.conversationMap)?.[i]?.toolFormerData?.additionalData;
        }
        _askQuestionQueryIdFromBubble(e, t) {
          const n = this._askQuestionAdditionalData(e, t),
            i = typeof n == "object" && n !== null && "interactionQueryId" in n ? n.interactionQueryId : void 0;
          return typeof i == "number" ? this._liveAskQuestionQueryId(i) : void 0;
        }
        _resolveAskQuestionQueryId(e, t, n) {
          const i = this._composerHandleForAgent(e);
          if (i) {
            const s = this._askQuestionQueryIdFromBubble(i, t);
            if (s !== void 0) return s;
          }
          const r = this._liveAskQuestionQueryId(n);
          return r !== void 0 ? r : this._liveAskQuestionQueryId(this._perAgentState(e)?.askQuestionQueryIds.get(t));
        }
        _stampAskQuestionInteractionQueryId(e, t, n) {
          const i = this._askQuestionBubbleIdForToolCall(e, t);
          if (!i) return;
          const r = this._askQuestionAdditionalData(e, t),
            s = typeof r == "object" && r !== null && "status" in r ? r.status : void 0;
          if (s === "submitted" || s === "cancelled") return;
          const o = {
            ...(typeof r == "object" && r !== null ? r : {}),
            status: "pending",
            interactionQueryId: n
          };
          this._writeAskQuestionBubbleUpdate(e, i, {
            status: "completed",
            additionalData: o
          });
        }
        _mapCloudInteractionResolutionOutcome(e, t) {
          switch (e) {
            case SCt.NOT_PAUSED:
              return "not-paused";
            case SCt.SIGNAL_ENQUEUED:
            case SCt.ANSWER_ENQUEUED:
              return "delivered";
            case SCt.QUERY_ID_SIGNAL_ENQUEUED:
            case SCt.UNSPECIFIED:
              if (t) return "delivered";
              break;
            default:
              {
                const n = e;
                throw new Error(`Unknown cloud interaction resolution outcome ${n}`);
              }
          }
          throw new Error(`Cloud interaction submit by toolCallId was not resolved (outcome ${e})`);
        }
        async _submitCloudMcpAuthInteractionResponse(e, t, n, i) {
          const r = await this.aiService.backgroundComposerSyncClient.submitInteractionResponseBackgroundComposer(new qOn({
            bcId: e,
            askQuestionToolCallId: t,
            interactionId: t,
            interactionResponse: new qD({
              id: n ?? 0,
              result: i
            })
          }));
          return this._mapCloudInteractionResolutionOutcome(r.resolutionOutcome, n !== void 0 && n !== 0);
        }