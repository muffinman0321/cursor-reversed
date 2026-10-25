_startInteractionUpdateConsumer(t, e, n, i) {
          const r = this._ensurePerAgent(t);
          if (r.interactionConsumer !== void 0) return;
          e.data.pendingCloudInterruptAtMs !== void 0 && e.setData("pendingCloudInterruptAtMs", void 0);
          const s = this._createCloudAgentStreamUiDiagnosticLogger(t, e),
            o = Yp(),
            a = new _It(this.instantiationService, e, e.data.conversationActionManager, e.data.chatGenerationUUID, {
              resolveConversationParentAgentId: () => this._conversationParentAgentId(t, e),
              onInteractionUpdateDropped: le => {
                wm0({
                  agentId: t,
                  updateCase: le.message.case,
                  metricsService: this.metricsService,
                  diagnosticLogger: s
                });
              },
              onEditToolCallCompleted: le => {
                this._onDidCompleteCloudAgentEdit.fire({
                  agentId: t,
                  path: le.relativePath
                }), this._onCloudAgentEditCompleted(t, le.relativePath).catch(ce => {
                  this.structuredLogService.error("background_composer", "CloudAgentRepository: Error syncing workspace model after edit tool completion", ce instanceof Error ? ce : void 0, {
                    agentId: t
                  });
                });
              },
              onTodoToolCallCompleted: () => {
                this._onCloudAgentTodoCompleted(t).catch(le => {
                  this.structuredLogService.error("background_composer", "CloudAgentRepository: Error restoring plan models after todo tool completion", le instanceof Error ? le : void 0, {
                    agentId: t
                  });
                });
              },
              onSwitchModeToolCallCompleted: le => {
                e.setData("unifiedMode", le.targetModeId);
              }
            }),
            l = 16,
            c = [];
          let u,
            d = Promise.resolve(),
            h = !1,
            p = !1,
            f,
            g,
            _ = !1;
          const b = async () => {
              if (_) return;
              g ??= this._cloudAgentCacheService.loadPendingKickoffPrompt(t);
              const le = await g;
              return _ ? void 0 : le;
            },
            y = () => {
              _ = !0, this._cloudAgentCacheService.deletePendingKickoffPrompt(t), delete r.restoreFirstMessageAfterCreated;
            },
            S = () => {
              const le = r.loadedAgent?.backgroundComposerData;
              return (this._cloudAgents.find(ae => ae.bcId === t) ?? this._loadableSubagents?.get(t))?.isKilled === !0 || le?.isKilled === !0;
            },
            k = () => {
              if (S()) return !0;
              const le = this._getCloudAgentStatus(t);
              return le !== void 0 && !DA(le);
            },
            w = le => !k() && le !== void 0 && Nn0(le),
            T = () => {
              if (u !== void 0 && (clearTimeout(u), u = void 0), c.length === 0) return;
              const le = c.splice(0);
              w8f({
                agentId: t,
                depth: le.length,
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), d = d.then(async () => {
                for (const ce of le) {
                  if (p) return;
                  try {
                    await a.sendUpdate(o, ce.update), k8f({
                      agentId: t,
                      updateCase: ce.update.message.case,
                      lagMs: Math.max(0, Date.now() - ce.receivedAtMs),
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    });
                  } catch (ae) {
                    qms({
                      agentId: t,
                      updateCase: ce.update.message.case,
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error processing coalesced interaction update", ae instanceof Error ? ae : void 0, {
                      agentId: t
                    });
                  }
                }
              });
            },
            I = le => le === "textDelta" || le === "thinkingDelta",
            A = async (le, ce) => {
              T(), d = d.then(async () => {
                if (!p) try {
                  a.flushPendingTextDeltas(), await ce();
                } catch (ae) {
                  qms({
                    agentId: t,
                    updateCase: le,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error applying stream-ordered conversation mutation", ae instanceof Error ? ae : void 0, {
                    agentId: t,
                    updateCase: le
                  });
                }
              }), await d;
            },
            P = () => {
              const le = n.conversationState.value;
              if (!le) return;
              const ce = Kms(le),
                ae = Gat(this._cloudAgents.find(me => me.bcId === t)?.source ?? this.getAgentHeader?.(t)?.cloudSource),
                de = r.lastHydratedTranscript !== void 0 && r.lastHydratedEventNotificationUiEnabled === ae && Yms(r.lastHydratedTranscript, ce),
                ue = f !== void 0 && f.enableEventNotificationUi === ae && Yms(f.transcript, ce);
              if (de || ue) {
                zms({
                  agentId: t,
                  outcome: "skipped",
                  metricsService: this.metricsService,
                  diagnosticLogger: s
                });
                return;
              }
              const pe = {
                transcript: ce,
                enableEventNotificationUi: ae
              };
              f = pe, zms({
                agentId: t,
                outcome: "scheduled",
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), Promise.resolve().then(() => {
                h || f !== pe || (f = void 0, this._startPostAttachPipeline(t, e, n));
              });
            };
          let M;
          const N = dm0(t, le => {
            if (h || le.stalledForMs < CWf) return;
            const ce = Date.now();
            if (M !== void 0 && ce - M < TWf || this._perAgentState(t)?.awaitingForcedUserMessageId !== void 0 || this.experimentService?.checkFeatureGate(wWf, {
              disableExposureLog: !0
            }) === !1) return;
            M = ce;
            const ae = c.length;
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: measured a stalled cloud agent pane", {
              agentId: t,
              stalledForMs: le.stalledForMs,
              uiProgressAgeMs: le.uiProgressAgeMs,
              pendingDepth: ae,
              host: le.host,
              agentKind: le.agentKind,
              lagKind: le.lagKind
            }), km0({
              stalledForMs: le.stalledForMs,
              pendingDepth: ae,
              host: le.host,
              agentKind: le.agentKind,
              lagKind: le.lagKind,
              metricsService: this.metricsService
            }), P();
          });
          let O = !1;
          const U = {
              kind: "live"
            },
            j = async (le, ce = U) => {
              const ae = Date.now(),
                de = ce.kind === "live" ? n.getLatestOffsetKey() : ce.offsetKey;
              try {
                if (le.message.case !== "turnEnded" && le.message.case !== "postRequestPrompt" && le.message.case !== "feedbackRequest" && le.message.case !== void 0 && this._noteConversationContentActivity?.(t), this._releasePendingCloudInterruptOnUpdate?.(t, le), this._shouldSuppressUpdateDuringForceSubmitGate(t, le)) {
                  S8f({
                    agentId: t,
                    reason: "force_submit_gate",
                    updateCase: le.message.case,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  });
                  return;
                }
                if (le.message.case !== "turnEnded" && le.message.case !== "postRequestPrompt" && le.message.case !== "feedbackRequest" && de !== void 0 && (r.lastAppliedInteractionUpdateOffsetKey === void 0 || ole(de, r.lastAppliedInteractionUpdateOffsetKey) > 0) && (r.lastAppliedInteractionUpdateOffsetKey = de), IWf.has(le.message.case) && bMe(e, !1), le.message.case === "userMessageAppended") {
                  const ue = le.message.value,
                    pe = ue.userMessage;
                  if (!pe?.messageId) {
                    T(), await d;
                    return;
                  }
                  const me = pe.messageId;
                  DHf(e, me) && this._settleStalePendingAskQuestions?.(t, e), this._markPendingClientFollowupBubbleConfirmed?.(t, me), await A(le.message.case, async () => {
                    this._removeQueueItemFromHandle(t, e, me), (await b())?.messageId === me && y(), await this._handleUserMessageAppended(t, e, ue, n), bMe(e, !1), this._closeShownSubmitNowGaps?.(t, e.data, "echoed");
                    const be = pe.customModeIntent?.intent,
                      ge = be?.case === "exit" ? be.value.exitedMode : void 0;
                    ge !== void 0 && Am(() => {
                      e.data.activeCustomMode?.mode.id === ge.id && e.setData("activeCustomMode", null), e.data.pendingExitedCustomMode != null && e.setData("pendingExitedCustomMode", null);
                    });
                  });
                  return;
                }
                if (le.message.case === "turnEnded") {
                  await A(le.message.case, () => {
                    y();
                    const ue = e.data.status === "generating",
                      pe = w(r.loadedAgent?.backgroundComposerData?.workflowStatus);
                    bMe(e, pe, this.experimentService), pe ? this._onDidEndCloudAgentTurn?.fire(t) : e.setData("status", "completed"), e.setData("generatingBubbleIds", []), e.setData("chatGenerationUUID", void 0), O = !0, this._onComposerLeftGenerating(t, e, ue, {
                      workflowStatus: r.loadedAgent?.backgroundComposerData?.workflowStatus,
                      isArchived: !1
                    }), P(), xkl({
                      agentId: t,
                      terminalState: "turn_ended",
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    }), this._noteSubmitNowGapsStillMissing?.(t, "turn_ended");
                  });
                  return;
                }
                if (le.message.case === "postRequestPrompt" || le.message.case === "feedbackRequest") {
                  S8f({
                    agentId: t,
                    reason: "post_turn_ui",
                    updateCase: le.message.case,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  });
                  return;
                }
                if (le.message.case === "activeBranchChange" && this._applyActiveBranchTrackingFromState({
                  agentId: t,
                  handle: e,
                  activeBranchName: le.message.value.branchName,
                  source: {
                    kind: "live_update",
                    offsetKey: de,
                    repoPath: le.message.value.path
                  }
                }), I(le.message.case)) {
                  c.push({
                    update: le,
                    receivedAtMs: ae
                  }), w8f({
                    agentId: t,
                    depth: c.length,
                    metricsService: this.metricsService,
                    diagnosticLogger: s
                  }), u === void 0 && (u = setTimeout(T, l));
                  return;
                }
                T(), d = d.then(async () => {
                  if (!p) try {
                    await a.sendUpdate(o, le), k8f({
                      agentId: t,
                      updateCase: le.message.case,
                      lagMs: Math.max(0, Date.now() - ae),
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    });
                  } catch (ue) {
                    qms({
                      agentId: t,
                      updateCase: le.message.case,
                      metricsService: this.metricsService,
                      diagnosticLogger: s
                    }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error processing non-coalesceable interaction update", ue instanceof Error ? ue : void 0, {
                      agentId: t
                    });
                  }
                }), await d;
              } catch (ue) {
                qms({
                  agentId: t,
                  updateCase: le.message.case,
                  metricsService: this.metricsService,
                  diagnosticLogger: s
                }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Error processing interaction update", ue instanceof Error ? ue : void 0, {
                  agentId: t
                });
              }
            },
            $ = async le => {
              T();
              const ce = hds(le),
                ae = HEt(le),
                de = r.loadedAgent?.backgroundComposerData?.workflowStatus,
                ue = ae && (de === void 0 || !HEt(de)),
                pe = this._getCloudAgentStatus(t) ?? ce,
                me = pe !== ce,
                fe = r.loadedAgent?.setBackgroundComposerData,
                be = le === Oh.IDLE && r.loadedAgent?.backgroundComposerData?.workflowStatus === Oh.WAITING_FOR_BACKGROUND_WORK,
                ge = !be && this._shouldApplyAuthoritativeWorkflowStatus(t, le);
              ge && fe?.("workflowStatus", le);
              const _e = e.data.status === "generating";
              be || r.loadedAgent?.updateBackgroundComposerLifecycle({
                status: pe
              }), this._onComposerLeftGenerating(t, e, _e, {
                workflowStatus: le,
                isArchived: !1
              });
              const Ee = r.loadedAgent?.backgroundComposerData?.hasStartedVm === !0;
              if (fe && ae && (fe("hasStartedVm", !0), r.resolvedWorkspaceReference === void 0 ? r.maybeStartWorkspaceConnection?.() : Ee ? ue && this._reconnectWorkspaceForNewTurn(r) : this._startWorkspaceConnectionAfterVmReady(t)), le === Oh.ERROR) {
                const we = !this._isProjectRoot(t) && !this._isCloudAgentChild(t) && !this._isGrokBotAuthoredCloudAgent(t) ? await b() : void 0;
                if (we) {
                  const {
                    restoreFirstMessageAfterCreated: $e
                  } = r;
                  y();
                  const Le = this._buildSubmitErrorDetailsFromUserFacingErrorDetails(n.getLatestUserFacingErrorDetails()) ?? this._buildSubmitErrorDetails(new Error("Cloud agent failed before the first response")),
                    qe = we.context ?? Ly();
                  ($e ? $e({
                    text: we.text,
                    richText: we.richText,
                    context: qe,
                    errorDetails: Le
                  }) : this._restoreFirstMessageToEmptyStateDraft(uh, we.text, we.richText, qe, Le)).finally(() => {
                    this._removeAgentsFromRepository([t]);
                  });
                  return;
                }
              }
              const ye = me || !ge,
                Te = w(le),
                Ce = !ye && !Te && (O || e.data.status === "generating"),
                De = e.data.status === "generating",
                Re = r.optimisticStatusTransition?.targetStatus === Io.RUNNING;
              !ye && Te ? e.data.status !== "generating" && (bMe(e, !0, this.experimentService), e.setData("status", "generating")) : ge && !Te && De && !Re ? (bMe(e, !1), e.setData("status", "completed"), e.setData("generatingBubbleIds", []), e.setData("chatGenerationUUID", void 0), this._onComposerLeftGenerating(t, e, !0, {
                workflowStatus: le,
                isArchived: !1
              })) : this._settleParkedMainBotComposer?.(t, e, r.loadedAgent?.backgroundComposerData?.workflowStatus) === !0 && this._onComposerLeftGenerating(t, e, !0, {
                workflowStatus: Oh.WAITING_FOR_BACKGROUND_WORK,
                isArchived: !1
              }), !ye && (Ce && (O = !1, this._refreshSlashInventoryOnTurnComplete(t)), ae || (this._startPostAttachPipeline(t, e, n), xkl({
                agentId: t,
                terminalState: "workflow_inactive",
                metricsService: this.metricsService,
                diagnosticLogger: s
              })));
            },
            H = le => {
              if (le.query.case === "askQuestionInteractionQuery") {
                this._handleCloudAskQuestionInteractionQuery(t, e, le);
                return;
              }
              if (le.query.case === "mcpAuthRequestQuery") {
                if (!this.experimentService.checkFeatureGate(Egl, {
                  disableExposureLog: !0
                })) {
                  this._rejectCloudMcpAuthInteractionQuery(t, le, "Interactive cloud MCP authentication is disabled");
                  return;
                }
                this._handleCloudMcpAuthInteractionQuery(t, e, le);
              }
            },
            W = async () => {
              let le;
              do le = d, await le; while (le !== d);
            },
            z = (le, ce) => {
              if (ce !== !0 || !n.interactionUpdateListeners.has(j)) {
                P();
                return;
              }
              n.interactionUpdateListeners.delete(j), n.interactionQueryListeners.delete(H), T(), (async () => (await Xd(W(), bPi, () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Re-attach stopped waiting on in-flight stream updates", {
                agentId: t,
                waitMs: bPi
              })), !h && (p = !0, delete r.lastAppliedInteractionUpdateOffsetKey, this._rebindInteractionUpdateConsumer(t, e, n, {
                onlyChangedTurns: !0
              }))))();
            };
          this._applyCloudAgentStreamErrorToHandle(t, e, n.streamError.value);
          const K = n.streamError.onChange(le => {
              this._applyCloudAgentStreamErrorToHandle(t, e, le);
            }),
            G = le => {
              const ce = n.conversationState.value;
              if (!ce) return;
              const ae = le?.hydrateVisibleConversation === !0;
              Cm0({
                agentId: t,
                visibleHydrationEnabled: ae,
                stateTurnCount: ce.turns.length,
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), Am(() => {
                e.setData("conversationState", ce), twl(e, ce), this._syncContextTokenDetailsFromState(e, ce), this._setHeaderConversationState(t, ce), this._applyActiveBranchTrackingFromState({
                  agentId: t,
                  handle: e,
                  activeBranchName: ce.activeBranchName,
                  source: {
                    kind: "checkpoint",
                    stateCursor: n.getConversationStateOffsetKey?.()
                  }
                });
              }), ae && P(), this._projectKnownCloudSubagentLifecycle(t);
            },
            Y = () => {
              typeof this._hydrateAdmittedCustomModeFromStream == "function" && this._hydrateAdmittedCustomModeFromStream(t, e, n);
            },
            Q = () => {
              if (n.getLatestVideoAnnotationsBlobIdState === void 0) return;
              const le = n.getLatestVideoAnnotationsBlobIdState();
              le.observed && this.videoAnnotationService.ensureLoadedFromBlobId(t, le.blobId);
            },
            X = () => {
              const le = n.getLatestVoiceCallsBlobIdState?.();
              le?.observed === !0 && this.cloudAgentVoiceCallsService.applyBlobId(t, le.blobId);
            },
            ee = (le = n.getLatestSuggestedRepoNames?.()) => {
              le === void 0 || le.length === 0 || r.loadedAgent?.setBackgroundComposerData?.("suggestedRepoNames", le);
            };
          G(), Y(), Q(), X(), ee();
          const te = () => {
              G({
                hydrateVisibleConversation: !0
              });
            },
            ie = () => {
              Y();
            },
            re = () => {
              Q();
            },
            se = le => {
              ee(le);
            };
          n.conversationStateListeners.add(te), n.admittedCustomModeStateListeners?.add(ie), n.videoAnnotationsBlobIdListeners?.add(re), n.voiceCallsBlobIdListeners?.add(X), n.suggestedRepoNamesListeners?.add(se), n.workflowStatusListeners.add($), n.newInitialStateListeners.add(z);
          const oe = async () => {
            for (; !h;) {
              const le = n.takePendingInteractionUpdates?.() ?? [];
              if (le.length === 0) break;
              for (const ce of le) {
                if (h) return;
                await j(ce.update, {
                  kind: "buffered",
                  offsetKey: ce.offsetKey
                });
              }
            }
            if (!h) {
              T(), n.interactionUpdateListeners.add(j), n.interactionQueryListeners.add(H);
              for (const le of n.takePendingInteractionQueries?.() ?? []) H(le);
            }
          };
          (async () => {
            const le = n.waitForNetworkInitialState?.();
            if (le) {
              dVe({
                id: "initial_state_wait",
                stage: "begin",
                agentId: t,
                composerId: e.composerId
              });
              let ce;
              const ae = Date.now();
              try {
                ce = await pv0({
                  stream: n,
                  networkInitialState: le,
                  windows: this._networkInitialStateWait ?? mwl,
                  isDisposed: () => h
                });
              } finally {
                dVe({
                  id: "initial_state_wait",
                  stage: "end",
                  agentId: t,
                  composerId: e.composerId
                });
              }
              const de = Date.now() - ae;
              this.metricsService?.increment({
                stat: "glass.cloud_agent.initial_state_wait",
                tags: {
                  outcome: ce
                }
              }), ce !== "ready" && ce !== "disposed" && this.structuredLogService.info("background_composer", "CloudAgentRepository: initial state wait left the fast path", {
                agentId: t,
                outcome: ce,
                waitedMs: de
              });
            }
            if (!h) {
              Q();
              try {
                dVe({
                  id: "snapshot_hydrate",
                  stage: "begin",
                  agentId: t,
                  composerId: e.composerId
                }), await this._startPostAttachPipeline(t, e, n, i);
              } catch {} finally {
                dVe({
                  id: "snapshot_hydrate",
                  stage: "end",
                  agentId: t,
                  composerId: e.composerId
                });
              }
              try {
                dVe({
                  id: "drain_buffered",
                  stage: "begin",
                  agentId: t,
                  composerId: e.composerId
                });
                try {
                  await oe();
                } finally {
                  dVe({
                    id: "drain_buffered",
                    stage: "end",
                    agentId: t,
                    composerId: e.composerId
                  });
                }
                h || qg0(t);
              } catch (ce) {
                this.structuredLogService.error("background_composer", "CloudAgentRepository: failed to drain pre-attach updates and attach the live listener", ce instanceof Error ? ce : void 0, {
                  agentId: t
                });
              }
            }
          })(), r.interactionConsumer = {
            rehydrateVisibleFromCheckpoint: P,
            whenApplied: W,
            dropUnpaintedDeltas: () => {
              c.length = 0, a.dropUnpaintedDeltas();
            },
            dispose: () => {
              h = !0, xkl({
                agentId: t,
                terminalState: "consumer_disposed",
                metricsService: this.metricsService,
                diagnosticLogger: s
              }), C8f(t), N(), T(), K.dispose(), n.interactionUpdateListeners.delete(j), n.interactionQueryListeners.delete(H), n.conversationStateListeners.delete(te), n.admittedCustomModeStateListeners?.delete(ie), n.videoAnnotationsBlobIdListeners?.delete(re), n.voiceCallsBlobIdListeners?.delete(X), n.suggestedRepoNamesListeners?.delete(se), this.videoAnnotationService.releaseStreamSource(t), n.workflowStatusListeners.delete($), n.newInitialStateListeners.delete(z), d.finally(() => {
                p && (a.dropUnpaintedDeltas(), a.releaseUnfinishedToolCalls()), a.dispose();
              });
            }
          };
        }
        _handleCloudAskQuestionInteractionQuery(t, e, n) {
          if (n.query.case !== "askQuestionInteractionQuery") return;
          const i = n.query.value;
          if (!i) return;
          this._stampAskQuestionInteractionQueryId(e, i.toolCallId, n.id);
          const r = this._ensurePerAgent(t).askQuestionQueryIds;
          this._askQuestionQueryIdFromBubble(e, i.toolCallId) !== void 0 ? r.delete(i.toolCallId) : r.set(i.toolCallId, n.id);
        }
        async _rejectCloudMcpAuthInteractionQuery(t, e, n) {
          if (e.query.case !== "mcpAuthRequestQuery") return;
          const i = e.query.value?.args?.toolCallId ?? "";
          try {
            await this._submitCloudMcpAuthInteractionResponse(t, i, e.id, {
              case: "mcpAuthRequestResponse",
              value: G0l(n)
            });
          } catch (r) {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to auto-reject cloud MCP auth query", r instanceof Error ? r : void 0, {
              agentId: t,
              queryId: e.id,
              reason: n
            });
          }
        }
        _handleCloudMcpAuthInteractionQuery(t, e, n) {
          if (n.query.case !== "mcpAuthRequestQuery") return;
          const i = n.query.value;
          if (!i?.args) return;
          const {
            serverIdentifier: r,
            toolCallId: s
          } = i.args;
          if (!r || !s) return;
          const o = this._ensurePerAgent(t);
          if (o.mcpAuthQueryIds.set(s, n.id), o.mcpAuthQueryInstalledAtMs?.set(s, Date.now()), o.mcpAuthSweptQueryIds?.delete(s), o.mcpAuthRowSawPendingToolCallIds?.delete(s), this._reconcileStoredCloudMcpAuthResolution(), this._perAgentState(t)?.mcpAuthQueryIds.get(s) !== n.id) return;
          this._refreshCloudMcpAuthHeaderStatus(t);
          const a = oMe(e);
          if (!a) return;
          const l = new Qbt({
              serverIdentifier: r
            }),
            c = JSON.stringify({
              serverIdentifier: r
            }),
            u = a.getOrCreateBubbleId({
              toolCallId: s,
              toolIndex: 0,
              modelCallId: s,
              toolCallType: St.MCP_AUTH,
              params: {
                case: "mcpAuthParams",
                value: l
              },
              rawArgs: c,
              name: "mcp_auth"
            }),
            d = a.getBubbleData(u);
          if (d?.userDecision === "accepted" || d?.userDecision === "rejected") {
            d.status !== "loading" && o.mcpAuthSubmitsInFlight?.has(s) !== !0 && (o.mcpAuthQueryIds.delete(s), o.mcpAuthQueryInstalledAtMs?.delete(s), o.mcpAuthRowSawPendingToolCallIds?.delete(s), this._refreshCloudMcpAuthHeaderStatus(t));
            return;
          }
          a.setBubbleData(u, {
            tool: St.MCP_AUTH,
            toolCallId: s,
            name: "mcp_auth",
            rawArgs: c,
            params: l,
            status: "loading",
            result: void 0,
            additionalData: {
              alreadyAuthenticated: !1
            }
          });
        }
        _liveAskQuestionQueryId(t) {
          return t !== void 0 && t !== 0 ? t : void 0;
        }
        _composerHandleForAgent(t) {
          const e = this._perAgentState(t)?.loadedAgent;
          return (e !== void 0 && !e.isDisposed ? e.composerDataHandle : void 0) ?? this.composerDataService?.getHandleIfLoaded?.(t);
        }
        _liveAskQuestionCapability(t) {
          const e = t ? oMe(t) : void 0;
          return typeof e?.setBubbleData == "function" ? e : void 0;
        }
        _snapshotAskQuestionBubble(t, e) {
          const n = this._liveAskQuestionCapability(t);
          if (typeof n?.getBubbleData == "function") return Li0(n, e);
          const i = t ? Jc(t.data.conversationMap)?.[e]?.toolFormerData : void 0;
          if (i) return {
            additionalData: i.additionalData !== void 0 && i.additionalData !== null && typeof i.additionalData == "object" ? {
              ...i.additionalData
            } : i.additionalData,
            result: i.result,
            status: i.status
          };
        }
        _writeAskQuestionBubbleUpdate(t, e, n, i) {
          const r = this._liveAskQuestionCapability(t);
          if (r) {
            r.setBubbleData(e, n, i);
            return;
          }
          if (!t) return;
          const s = Jc(t.data.conversationMap)?.[e];
          s?.toolFormerData && this.composerDataService.updateComposerBubble(t, e, {
            toolFormerData: i?.mergeAdditionalData === !1 ? {
              ...s.toolFormerData,
              ...n
            } : Qus(s.toolFormerData, n)
          });
        }
        _stalePendingAskQuestionsToSettle(t, e) {
          const n = t.data?.conversationMap,
            i = t.data?.fullConversationHeadersOnly;
          if (n === void 0 || i === void 0) return [];
          const r = Jc(n),
            s = Jc(i),
            o = oMe(t),
            a = [];
          let l;
          for (let c = s.length - 1; c >= 0; c--) {
            const u = s[c];
            if (!u) continue;
            if (u.type === qr.HUMAN) {
              const p = r[u.bubbleId];
              p !== void 0 && p.isSteer !== !0 && p.isOptimistic !== !0 && (l = p.isSimulatedMsg === !0 ? "other" : "user");
              continue;
            }
            if (l === void 0 && !e || Qe0(u.grouping, St.ASK_QUESTION)) continue;
            const d = r[u.bubbleId],
              h = VPf(d === void 0 ? o?.getBubbleData?.(u.bubbleId) : d.toolFormerData)?.toolCallId;
            h && a.push({
              bubbleId: u.bubbleId,
              toolCallId: h,
              passedBy: l
            });
          }
          return a;
        }
        _settleStalePendingAskQuestions(t, e, n) {
          const i = this._cloudAgents?.find(o => o.bcId === t) ?? this._loadableSubagents?.get(t),
            r = n ?? i?.status,
            s = i !== void 0 && (r === Io.FINISHED || r === Io.ERROR || r === Io.EXPIRED) && i.hasPendingInteraction !== !0;
          for (const {
            bubbleId: o,
            toolCallId: a,
            passedBy: l
          } of this._stalePendingAskQuestionsToSettle(e, s)) l === void 0 && this._resolveAskQuestionQueryId(t, a) !== void 0 || (this._writeAskQuestionBubbleUpdate(e, o, Mds(l ?? "other"), {
            mergeAdditionalData: !1
          }), this._perAgentState(t)?.askQuestionQueryIds.delete(a), this._dropAskQuestionPendingDecision(e, a));
        }
        _writeOptimisticQuestionnaireUpdate(t, e, n, i) {
          const r = this._snapshotAskQuestionBubble(e, n);
          return this._writeAskQuestionBubbleUpdate(e, n, i), () => {
            this._composerHandleForAgent(t) !== e || !r || this._writeAskQuestionBubbleUpdate(e, n, r, {
              mergeAdditionalData: !1
            });
          };
        }
        _dropAskQuestionPendingDecision(t, e) {
          const n = this._liveAskQuestionCapability(t);
          typeof n?.removePendingDecisionForToolCall == "function" && e && n.removePendingDecisionForToolCall(e);
        }
        _supersedePendingQuestionnaireForFollowup(t, e) {
          const n = ERi(e);
          if (n === void 0) return;
          const {
            bubbleId: i,
            toolCallId: r
          } = n;
          return {
            restore: this._writeOptimisticQuestionnaireUpdate(t, e, i, Mds()),
            commit: () => {
              this._perAgentState(t)?.askQuestionQueryIds.delete(r), this._dropAskQuestionPendingDecision(e, r);
            }
          };
        }
        _askQuestionBubbleIdForToolCall(t, e) {
          const n = oMe(t);
          if (typeof n?.getBubbleIdByToolCallId == "function") {
            const r = n.getBubbleIdByToolCallId(e);
            if (r) return r;
          }
          const i = Jc(t.data.conversationMap);
          if (i) {
            for (const [r, s] of Object.entries(i)) if (s?.toolFormerData?.toolCallId === e) return r;
          }
        }
        _askQuestionAdditionalData(t, e) {
          const n = oMe(t),
            i = this._askQuestionBubbleIdForToolCall(t, e);
          if (i && typeof n?.getBubbleData == "function") return n.getBubbleData(i)?.additionalData;
          if (i) return Jc(t.data.conversationMap)?.[i]?.toolFormerData?.additionalData;
        }
        _askQuestionQueryIdFromBubble(t, e) {
          const n = this._askQuestionAdditionalData(t, e),
            i = typeof n == "object" && n !== null && "interactionQueryId" in n ? n.interactionQueryId : void 0;
          return typeof i == "number" ? this._liveAskQuestionQueryId(i) : void 0;
        }
        _resolveAskQuestionQueryId(t, e, n) {
          const i = this._composerHandleForAgent(t);
          if (i) {
            const s = this._askQuestionQueryIdFromBubble(i, e);
            if (s !== void 0) return s;
          }
          const r = this._liveAskQuestionQueryId(n);
          return r !== void 0 ? r : this._liveAskQuestionQueryId(this._perAgentState(t)?.askQuestionQueryIds.get(e));
        }
        _stampAskQuestionInteractionQueryId(t, e, n) {
          const i = this._askQuestionBubbleIdForToolCall(t, e);
          if (!i) return;
          const r = this._askQuestionAdditionalData(t, e),
            s = typeof r == "object" && r !== null && "status" in r ? r.status : void 0;
          if (s === "submitted" || s === "cancelled") return;
          const o = {
            ...(typeof r == "object" && r !== null ? r : {}),
            status: "pending",
            interactionQueryId: n
          };
          this._writeAskQuestionBubbleUpdate(t, i, {
            status: "completed",
            additionalData: o
          });
        }
        _mapCloudInteractionResolutionOutcome(t, e) {
          switch (t) {
            case rzt.NOT_PAUSED:
              return "not-paused";
            case rzt.SIGNAL_ENQUEUED:
            case rzt.ANSWER_ENQUEUED:
              return "delivered";
            case rzt.QUERY_ID_SIGNAL_ENQUEUED:
            case rzt.UNSPECIFIED:
              if (e) return "delivered";
              break;
            default:
              {
                const n = t;
                throw new Error(`Unknown cloud interaction resolution outcome ${n}`);
              }
          }
          throw new Error(`Cloud interaction submit by toolCallId was not resolved (outcome ${t})`);
        }
        async _submitCloudMcpAuthInteractionResponse(t, e, n, i) {
          const r = await this.aiService.backgroundComposerSyncClient.submitInteractionResponseBackgroundComposer(new hCi({
            bcId: t,
            askQuestionToolCallId: e,
            interactionId: e,
            interactionResponse: new iO({
              id: n ?? 0,
              result: i
            })
          }));
          return this._mapCloudInteractionResolutionOutcome(r.resolutionOutcome, n !== void 0 && n !== 0);
        }