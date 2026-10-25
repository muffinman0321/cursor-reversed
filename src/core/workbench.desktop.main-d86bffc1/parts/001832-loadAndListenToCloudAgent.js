async loadAndListenToCloudAgent({
          bcId: e,
          composerId: t,
          composerDataHandle: n,
          originalConversationHeaders: i,
          originalConversationMap: r,
          abortController: s,
          startOffsetKey: o
        }) {
          let a, c;
          const l = this._aiService.backgroundComposerClient();
          let u = !1;
          const h = !1,
            p = !1;
          let g = [];
          const f = X => {
            const K = vit({
              getBlobFromCache: async Q => {
                const te = await this._cloudAgentStorageService.getBlob({
                  bcId: e,
                  composerId: t,
                  blobId: Q
                });
                return te !== void 0 && X.onBlobReadFromDisk?.(Q), te;
              },
              getBlobFromRemote: async Q => (X.logMissingBlobMessage && this._composerLogService.warn(X.logMissingBlobMessage), (await (await l).getBlobForAgentKV(new LLe({
                bcId: e,
                blobId: Q
              }), {
                signal: s.signal
              })).blobData),
              setBlobInCache: (Q, te) => {
                this._cloudAgentStorageService.enqueueSetBlobs({
                  bcId: e,
                  composerId: t,
                  blobs: [new _8({
                    id: Q,
                    value: te
                  })]
                });
              },
              onBlobResolved: (Q, te, ee) => {
                ee === "remote" && X.onBlobFetchedFromRemote?.();
              }
            });
            return {
              getBlob: async (Q, te) => K.getBlob(te)
            };
          };
          let v = i.slice(),
            b = {
              ...r
            },
            y = n.data.todos ?? [];
          const w = X => {
            this._composerDataService.updateComposerData(n, UMo(X.tokenDetails, !0));
          };
          try {
            u = !0, this._composerDataService.updateComposerDataSetStore(n, X => {
              X("isLoadingBackgroundConversationFromState", u);
            }), c = await this._cloudAgentStorageService.getConversationStateWithLastInteraction({
              bcId: e,
              composerId: t
            }), this._structuredLogService.debug("background_composer", "loaded latest state from disk", {
              bcId: e,
              hasPrevState: !!c,
              hasConversationState: !!c?.value.conversationState,
              prevStatus: c?.metadata.workflowStatus ?? "unknown"
            });
          } catch (X) {
            this._structuredLogService.warn("background_composer", "error loading latest state from disk", {
              bcId: e,
              error: X
            });
          }
          let E = [];
          const x = X => {
            E = X;
          };
          let A;
          if (!p && !h && c && c.value.conversationState && c.value.lastInteractionUpdateOffsetKey.length > 0 && (!Pit(c.metadata.workflowStatus) || o)) {
            w(c.value.conversationState);
            try {
              const X = n.data.createdFromBackgroundAgent?.kickoffMessageId;
              let K = 0;
              const Q = await eEe({
                  instantiationService: this._instantiationService,
                  selectedContextService: this._selectedContextService,
                  structuredLogService: this._structuredLogService,
                  conversationState: c.value.conversationState,
                  kickoffMessageId: X,
                  existingConversationMap: b,
                  existingConversationHeaders: v,
                  blobStore: f({
                    onBlobReadFromDisk: ue => {
                      g.push(ue);
                    },
                    onBlobFetchedFromRemote: () => {
                      K++;
                    },
                    logMissingBlobMessage: "[ComposerAgentService] Blob not found in cloud agent storage"
                  })
                }),
                te = c.value.conversationState.activeBranchName,
                ee = n.data.workspaceIdentifier,
                ne = ee && hp(ee) ? this._scmService.getRepository(ee.uri)?.provider.rootUri?.fsPath : void 0,
                oe = EFn(n, ue => this._composerDataService.getHandleIfLoaded(ue)),
                ce = te && ne && te.length > 0 ? Ytt(ne, te, Date.now(), oe.data.trackedGitRepos) : void 0,
                le = yrr({
                  existingHeaders: n.data.fullConversationHeadersOnly,
                  existingMap: n.data.conversationMap,
                  rebuiltHeaders: Q.conversationHeaders,
                  rebuiltMap: Q.conversationMap,
                  checkpointState: c.value.conversationState
                });
              le.preservedExistingConversation && this._structuredLogService.info("background_composer", "Preserved conversation on summarized rehydrate", {
                bcId: e,
                composerId: t,
                source: "diskLoad",
                preservedHeaders: le.headers.length,
                rebuiltHeaders: Q.conversationHeaders.length
              }), v = [...le.headers], b = {
                ...le.conversationMap
              }, y = Q.todos, this._composerDataService.updateComposerDataSetStore(n, ue => {
                ue("conversationMap", le.conversationMap), ue("fullConversationHeadersOnly", le.headers), ue("todos", Q.todos);
              }), ce && this._composerDataService.updateComposerData(oe, {
                trackedGitRepos: ce
              }), this._composerViewsService.triggerScrollToBottom(n), u = !1, this._composerDataService.updateComposerDataSetStore(n, ue => {
                ue("isLoadingBackgroundConversationFromState", u);
              }), a = o ?? c.metadata.offsetKey ?? c.value.lastInteractionUpdateOffsetKey, A = m5h(c.metadata.cloudAgentStateBlobId), this.syncWorkflowStatusToInMemoryStorage({
                bcId: e,
                composerId: t,
                composerDataHandle: n,
                newWorkflowStatus: c.metadata.workflowStatus,
                setMostRecentGeneratingBubbles: x
              }), this._structuredLogService.info("background_composer", "loaded conversation from disk successfully", {
                bcId: e,
                composerId: t,
                loadedBlobIdString: A,
                blobsLoaded: K
              });
            } catch (X) {
              this._structuredLogService.error("background_composer", "Error processing conversation state from disk", X, {
                bcId: e,
                composerId: t
              }), this._composerDataService.updateComposerDataSetStore(n, K => {
                K("conversationMap", b), K("fullConversationHeadersOnly", v), K("todos", y);
              });
            }
          }
          if (a === void 0 && (o ? a = o : p && (a = "-")), g.length === 0 && c?.value.conversationState) try {
            g = await N1h(c.value.conversationState, {
              getBlob: async (X, K) => {
                const Q = await this._cloudAgentStorageService.getBlob({
                  bcId: e,
                  composerId: t,
                  blobId: K
                });
                if (Q) return Q;
                throw new Error("Blob not found on disk");
              }
            }), this._structuredLogService.debug("background_composer", "extracted existing blob IDs from skipped disk state", {
              bcId: e,
              count: g.length
            });
          } catch (X) {
            this._structuredLogService.warn("background_composer", "failed to extract blob IDs from skipped disk state", {
              bcId: e,
              error: X
            });
          }
          g.length > 0 && this._structuredLogService.debug("background_composer", "sending existing blob IDs from disk reads", {
            bcId: e,
            count: g.length
          });
          const M = new GOn({
            bcId: e,
            offsetKey: a,
            purpose: NOn.LIVE,
            includeStreamHeartbeats: !0,
            shouldSendPrefetchedBlobsFirst: !0,
            preFetchedBlobIds: g
          });
          let D = !1;
          const L = () => {
              const X = {
                ...Ef(),
                type: kr.AI,
                text: "",
                createdAt: new Date().toISOString(),
                requestId: e
              };
              return this._composerDataService.appendComposerBubbles(n, [X]), !D && c?.metadata.workflowStatus && !Pit(c.metadata.workflowStatus) ? this._composerDataService.updateComposerDataSetStore(n, K => {
                K("status", "completed"), K("generatingBubbleIds", Q => (x([...(Q ?? []), X.bubbleId]), []));
              }) : this._composerDataService.updateComposerDataSetStore(n, K => {
                K("status", "generating"), K("generatingBubbleIds", Q => [...(Q ?? []), X.bubbleId]);
              }), D = !0, X.bubbleId;
            },
            O = this.createAgentContext({
              requestId: e,
              composerId: t
            }),
            F = new AbortController(),
            H = () => {
              F.abort(s.signal.reason);
            };
          s.signal.aborted ? F.abort(s.signal.reason) : s.signal.addEventListener("abort", H, {
            once: !0
          });
          const G = (await l).streamConversation(M, {
              signal: F.signal
            }),
            j = QOn();
          let q;
          const z = async () => {
              for await (const X of G) {
                let K = !1;
                if (X.message.case === "prefetchedBlobs") this._cloudAgentStorageService.enqueueSetBlobs({
                  bcId: e,
                  composerId: t,
                  blobs: X.message.value.preFetchedBlobs
                });else if (X.message.case === "initialState") {
                  this._composerDataService.updateComposerDataSetStore(n, le => {
                    le("devBannerText", void 0);
                  }), await this._cloudAgentStorageService.waitForPendingWrites({
                    bcId: e,
                    composerId: t
                  }), await this._cloudAgentStorageService.storePreFetchedBlobs({
                    bcId: e,
                    composerId: t,
                    blobs: X.message.value.preFetchedBlobs
                  });
                  const Q = X.message.value.workflowStatus,
                    te = Q === _d.EXPIRED || Q === _d.ARCHIVED || Q === _d.ERROR;
                  let ee = !1,
                    ne = !1;
                  const oe = X.message.value.cloudAgentState?.conversationState;
                  if (oe !== void 0 && (!A || m5h(X.message.value.blobId) !== A)) {
                    this._structuredLogService.debug("background_composer", "loading conversation from initial state", {
                      bcId: e,
                      composerId: t
                    }), w(oe), u = !0, this._composerDataService.updateComposerDataSetStore(n, le => {
                      le("isLoadingBackgroundConversationFromState", u);
                    });
                    try {
                      const le = n.data.createdFromBackgroundAgent?.kickoffMessageId;
                      let ue = 0;
                      const de = await eEe({
                          instantiationService: this._instantiationService,
                          selectedContextService: this._selectedContextService,
                          structuredLogService: this._structuredLogService,
                          conversationState: oe,
                          kickoffMessageId: le,
                          existingConversationMap: b,
                          existingConversationHeaders: v,
                          blobStore: f({
                            onBlobFetchedFromRemote: () => {
                              ue++;
                            },
                            logMissingBlobMessage: "[ComposerAgentService] Blob not found in prefetchedBlobs"
                          })
                        }),
                        pe = oe?.activeBranchName,
                        fe = n.data.workspaceIdentifier,
                        me = fe && hp(fe) ? this._scmService.getRepository(fe.uri)?.provider.rootUri?.fsPath : void 0,
                        Ce = EFn(n, Re => this._composerDataService.getHandleIfLoaded(Re)),
                        ye = pe && me && pe.length > 0 ? Ytt(me, pe, Date.now(), Ce.data.trackedGitRepos) : void 0,
                        ke = yrr({
                          existingHeaders: n.data.fullConversationHeadersOnly,
                          existingMap: n.data.conversationMap,
                          rebuiltHeaders: de.conversationHeaders,
                          rebuiltMap: de.conversationMap,
                          checkpointState: oe
                        });
                      ke.preservedExistingConversation && this._structuredLogService.info("background_composer", "Preserved conversation on summarized rehydrate", {
                        bcId: e,
                        composerId: t,
                        source: "initialState",
                        preservedHeaders: ke.headers.length,
                        rebuiltHeaders: de.conversationHeaders.length
                      }), v = [...ke.headers], b = {
                        ...ke.conversationMap
                      }, y = de.todos, this._composerDataService.updateComposerDataSetStore(n, Re => {
                        Re("conversationMap", ke.conversationMap), Re("fullConversationHeadersOnly", ke.headers), Re("todos", de.todos), Re("isLoadingBackgroundConversationFromState", !1);
                      }), ye && this._composerDataService.updateComposerData(Ce, {
                        trackedGitRepos: ye
                      }), this._composerViewsService.triggerScrollToBottom(n), this._structuredLogService.debug("composer", "loaded conversation from initial state successfully", {
                        bcId: e,
                        composerId: t,
                        blobsLoaded: ue
                      }), te && (this._structuredLogService.debug("background_composer", "workflow is complete, will stop stream after persistence", {
                        bcId: e,
                        composerId: t
                      }), ee = !0);
                    } catch (le) {
                      this._structuredLogService.error("composer", "Error processing conversation state from initial state", le, {
                        bcId: e,
                        composerId: t
                      }), u = !1, this._composerDataService.updateComposerDataSetStore(n, ue => {
                        ue("conversationMap", b), ue("fullConversationHeadersOnly", v), ue("todos", y), ue("isLoadingBackgroundConversationFromState", u);
                      }), X.message.value.workflowStatus !== _d.EXPIRED ? ne = !0 : (this._structuredLogService.warn("background_composer", "Failed to process initial state snapshot, but the agent is expired", {
                        bcId: e,
                        composerId: t
                      }), ee = !0);
                    }
                  } else this._composerDataService.updateComposerDataSetStore(n, le => {
                    le("isLoadingBackgroundConversationFromState", !1);
                  }), te && (ee = !0);
                  if (await this._cloudAgentStorageService.saveNewCloudAgentState({
                    bcId: e,
                    composerId: t,
                    blobId: X.message.value.blobId,
                    state: X.message.value.cloudAgentState
                  }), await this._cloudAgentStorageService.saveNewWorkflowStatus(e, X.message.value.workflowStatus), this.syncWorkflowStatusToInMemoryStorage({
                    bcId: e,
                    composerId: t,
                    composerDataHandle: n,
                    newWorkflowStatus: X.message.value.workflowStatus,
                    setMostRecentGeneratingBubbles: x
                  }), ee) break;
                  if (ne) {
                    j.throw(new EMo("Failed to process initial state snapshot"));
                    return;
                  }
                } else if (X.message.case === "cloudAgentStateWithIdAndOffset") {
                  await this._cloudAgentStorageService.storePreFetchedBlobs({
                    bcId: e,
                    composerId: t,
                    blobs: X.message.value.preFetchedBlobs
                  });
                  const Q = X.message.value.cloudAgentState?.conversationState;
                  if (Q) {
                    w(Q);
                    try {
                      const te = n.data.createdFromBackgroundAgent?.kickoffMessageId,
                        ee = await eEe({
                          instantiationService: this._instantiationService,
                          selectedContextService: this._selectedContextService,
                          structuredLogService: this._structuredLogService,
                          conversationState: Q,
                          kickoffMessageId: te,
                          existingConversationMap: b,
                          existingConversationHeaders: v,
                          shouldSetServerBubbleId: !0,
                          blobStore: f({})
                        }),
                        ne = yrr({
                          existingHeaders: n.data.fullConversationHeadersOnly,
                          existingMap: n.data.conversationMap,
                          rebuiltHeaders: ee.conversationHeaders,
                          rebuiltMap: ee.conversationMap,
                          checkpointState: Q
                        });
                      ne.preservedExistingConversation && this._structuredLogService.info("background_composer", "Preserved conversation on summarized rehydrate", {
                        bcId: e,
                        composerId: t,
                        source: "checkpoint",
                        preservedHeaders: ne.headers.length,
                        rebuiltHeaders: ee.conversationHeaders.length
                      }), v = [...ne.headers], b = {
                        ...ne.conversationMap
                      }, y = ee.todos;
                    } catch (te) {
                      this._structuredLogService.warn("background_composer", "Error computing safe bubbles from cloud checkpoint", {
                        bcId: e,
                        composerId: t,
                        error: te
                      });
                    }
                  }
                  await this._cloudAgentStorageService.saveNewCloudAgentState({
                    bcId: e,
                    composerId: t,
                    blobId: X.message.value.blobId,
                    state: X.message.value.cloudAgentState,
                    offsetKey: X.message.value.offsetKey
                  }), await this._cloudAgentStorageService.waitForPendingWrites({
                    bcId: e,
                    composerId: t
                  });
                } else if (X.message.case === "workflowStatusWithOffset") await this._cloudAgentStorageService.saveNewWorkflowStatus(e, X.message.value.workflowStatus, X.message.value.offsetKey), this.syncWorkflowStatusToInMemoryStorage({
                  bcId: e,
                  composerId: t,
                  composerDataHandle: n,
                  newWorkflowStatus: X.message.value.workflowStatus,
                  setMostRecentGeneratingBubbles: x
                });else if (X.message.case === "interactionUpdateWithOffset") {
                  const Q = X.message.value.interactionUpdate?.message?.case;
                  Q && Q !== "turnEnded" && n.data.status === "completed" && this._composerDataService.updateComposerDataSetStore(n, te => {
                    te("status", "generating"), te("generatingBubbleIds", E);
                  });
                  try {
                    await j.write(X.message.value);
                  } catch (te) {
                    this._structuredLogService.error("background_composer", "Error writing interaction update to stream", te, {
                      bcId: e
                    }), q = te;
                    break;
                  }
                } else if (X.message.case === "devBannerMessage") {
                  const Q = X.message.value.text;
                  Q && this._composerDataService.updateComposerDataSetStore(n, te => {
                    te("devBannerText", `[dev-info: ${Q}]`);
                  });
                } else X.message.case === "streamHeartbeat" || (K = !0);
                u && !K && X.message.case !== "prefetchedBlobs" && X.message.case !== "streamHeartbeat" && (u = !1, this._composerDataService.updateComposerDataSetStore(n, Q => {
                  Q("isLoadingBackgroundConversationFromState", u);
                }));
              }
              j.close();
            },
            Y = async () => {
              const X = this._composerAgentService.handleCloudAgentInteractionUpdates({
                ctx: O,
                interactionUpdates: j,
                composerDataHandle: n,
                abortController: s,
                createEmptyAiBubble: L,
                bcId: e,
                composerId: t
              });
              for await (const K of X);
            },
            Z = (async () => {
              try {
                await z();
              } catch (X) {
                throw this._structuredLogService.error("background_composer", "Error in processConversationStream", X, {
                  bcId: e,
                  composerId: t
                }), X;
              } finally {
                j.close(), await this._cloudAgentStorageService.waitForPendingWrites({
                  bcId: e,
                  composerId: t
                });
              }
            })();
          try {
            if (await Y(), await Z, q) throw this._structuredLogService.error("background_composer", "Error in processConversationStream when we expected one from turnInteractionUpdatesIntoBubbles", q, {
              bcId: e,
              composerId: t
            }), q;
            this._composerDataService.updateComposerDataSetStore(n, X => {
              X("conversationMap", b), X("fullConversationHeadersOnly", v), X("todos", y);
            });
          } catch (X) {
            throw this._composerDataService.updateComposerDataSetStore(n, K => {
              K("conversationMap", b), K("fullConversationHeadersOnly", v), K("todos", y);
            }), X;
          } finally {
            s.signal.removeEventListener("abort", H), F.signal.aborted || F.abort("loadAndListenToCloudAgent ended"), u && (u = !1, this._composerDataService.updateComposerDataSetStore(n, X => {
              X("isLoadingBackgroundConversationFromState", u);
            }));
          }
        }
        async startBackgroundAgentAttachment(e) {
          const {
              bcId: t,
              composerId: n,
              shouldSetRunningStatus: i
            } = e,
            r = await this._acquireBackgroundAgentAttachmentStartLock(n);
          let s, o;
          try {
            const u = this._backgroundAgentAttachmentLoops.get(n);
            if (u) {
              if (u.bcId === t && u.state === "running") {
                this._structuredLogService.debug("background_composer", "Background agent attachment already active for this bcId", {
                  bcId: t,
                  composerId: n
                });
                return;
              }
              if (u.state === "running") {
                const p = "Replacing attachment with different bcId";
                this._structuredLogService.error("background_composer", "Attachment already exists - aborting existing attachment loop before starting new one", void 0, {
                  composerId: n,
                  existingBcId: u.bcId,
                  newBcId: t,
                  reason: p
                }), this._abortBackgroundAgentAttachment(u, p);
              } else u.state === "aborting" && this._structuredLogService.error("background_composer", "Attachment waiting for abort to complete", void 0, {
                composerId: n,
                existingBcId: u.bcId
              });
              await u.cleanupPromise;
            }
            if (this._lifecycleService.willShutdown || this._store.isDisposed) {
              this._structuredLogService.debug("background_composer", "Chat service is shutting down or disposed - not starting background agent attachment", {
                bcId: t,
                composerId: n
              });
              return;
            }
            s = this._abortControllerFactory.create("background_composer", {
              composerId: n,
              bcId: t,
              context: "startBackgroundAgentAttachment"
            }, this.getAbortControllerSamplingRate());
            const h = new Promise(p => {
              o = p;
            });
            this._backgroundAgentAttachmentLoops.set(n, {
              bcId: t,
              abortController: s,
              cleanupPromise: h,
              state: "running"
            });
          } finally {
            r();
          }
          const a = 8,
            c = 1e3,
            l = async () => {
              let u,
                h = !0;
              for (; !s.signal.aborted && h;) {
                try {
                  h = await Oyo(async () => {
                    if (s.signal.aborted) return !1;
                    const {
                      shouldRetry: g,
                      resumeOffsetKeyForRestart: f
                    } = await this.attachToBackgroundAgent(t, n, s, u, i);
                    if (g) throw u = f, new Error(`attachToBackgroundAgent returned false for ${t}`);
                    return !1;
                  }, {
                    initialRetryTimeMs: c,
                    maxNumberOfRetries: a,
                    maxDelayMs: c * 5
                  }), s.signal.aborted ? this._structuredLogService.debug("composer", "Background agent attachment was aborted", {
                    bcId: t,
                    composerId: n
                  }) : this._structuredLogService.debug("composer", "Background agent attachment loop exited without error, unexpected.", {
                    bcId: t,
                    composerId: n,
                    shouldRetry: h
                  });
                } catch (g) {
                  s.signal.aborted || (this._structuredLogService.debug("composer", "Background agent attachment iteration failed, will retry", {
                    bcId: t,
                    composerId: n,
                    error: g instanceof Error ? g.message : String(g)
                  }), await new Promise(f => setTimeout(f, c)));
                }
                if (this._experimentService.getDynamicConfigParam("disable_infinite_cloud_agent_stream_retries", "enabled", {
                  disableExposureLog: !1
                })) {
                  this._structuredLogService.warn("background_composer", "Breaking attachment loop after first iteration due to disable_infinite_cloud_agent_stream_retries config", {
                    bcId: t,
                    composerId: n
                  });
                  break;
                }
              }
            };
          try {
            await l();
          } finally {
            this._backgroundAgentAttachmentLoops.get(n) || this._composerLogService.warn("expected to still have entry for", t, n), this._backgroundAgentAttachmentLoops.delete(n), o();
          }
        }
        async stopBackgroundAgentAttachment(e) {
          const t = e.composerId,
            n = e.reason ?? "Stopping background agent attachment",
            i = this._backgroundAgentAttachmentLoops.get(t);
          i && (this._abortBackgroundAgentAttachment(i, n), await i.cleanupPromise);
        }
        _abortBackgroundAgentAttachment(e, t) {
          e.state = "aborting", e.abortController.abort(t);
        }
        getModelNameForMetrics(e, t) {
          const n = e.modelName;
          return n ? q6n(e) ? "byok" : !t.isDefaultModel(n) || t.isUserAddedModel(n) ? "user-provided" : n : "unknown";
        }
        async appendQueuedHumanMessage(e, t, n) {
          const i = this._composerDataService.getComposerData(e);
          if (!i) {
            this._composerLogService.error("[composer] appendQueuedHumanMessage called without composer state!");
            return;
          }
          const r = xZ(n?.simulatedMsgReason, n?.simulatedMessageMetadata, {
              includeEmptyMetadata: !0,
              defaultToEmptyMetadata: !0
            }),
            s = Ef(),
            o = {
              ...s,
              bubbleId: n?.bubbleId ?? s.bubbleId,
              richText: n?.richText ?? t,
              text: t,
              tokenDetailsUpUntilHere: i.tokenDetails,
              tokenCountUpUntilHere: i.tokenCount,
              context: PI(n?.contextOverride ?? i.context),
              agentMode: cpe(n?.unifiedModeOverride ?? i.unifiedMode),
              conversationState: TTe(i.conversationState),
              ...(r ?? {}),
              ...(n?.sentByVoiceCall === !0 && {
                sentByVoiceCall: !0
              }),
              ...(n?.steerIntent === !0 ? {
                isSteer: !0,
                isOptimistic: !0
              } : {})
            };
          try {
            await this._composerDataService.appendComposerBubbles(e, [o]);
          } catch (a) {
            this._structuredLogService.warn("composer", "Failed to persist queued human message", {
              composerId: e.composerId,
              bubbleId: o.bubbleId,
              errorMessage: a instanceof Error ? a.message : String(a)
            });
            return;
          }
          this._composerCheckpointService.updateComposerBubbleCheckpoint(e.composerId, o.bubbleId).catch(a => {
            if (!Ia(a)) {
              if (a instanceof hTt) {
                this._structuredLogService.debug("composer", "Skipped checkpoint for queued human message: workspace files unavailable", {
                  composerId: e.composerId,
                  bubbleId: o.bubbleId
                });
                return;
              }
              this._structuredLogService.warn("composer", "Failed to create checkpoint for queued human message", {
                composerId: e.composerId,
                bubbleId: o.bubbleId,
                errorMessage: a instanceof Error ? a.message : String(a)
              });
            }
          });
        }
        _detachReservedWorktreeAfterNewIteration(e) {
          const t = e.composerId,
            n = e.data;
          if (!n.reservedWorktree || n.applied !== !0) return;
          const i = n.reservedWorktree.worktreePath;
          this._structuredLogService.info("composer", "Clearing reserved worktree after new iteration", {
            composerId: t,
            worktreePath: i
          }), this._composerDataService.updateComposerDataSetStore(e, r => {
            r("reservedWorktree", void 0), r("applied", !1), r("appliedDiffs", void 0);
          }), this._worktreeManagerService.removeWorktree(i).catch(r => {
            this._structuredLogService.warn("composer", "Failed to remove worktree after new iteration", {
              composerId: t,
              worktreePath: i,
              error: String(r)
            });
          });
        }
        async executeAfterAgentResponseHook(e, t, n) {
          const i = this._composerDataService.getLastAiBubble(e)?.text ?? "",
            r = t.turnTokenUsage,
            s = t.modelConfig;
          await this._cursorHooksService.executeHookForStep(Au.afterAgentResponse, {
            conversation_id: e.composerId,
            generation_id: n,
            model: this._modelConfigService.getHookModelString(s),
            ...this._modelConfigService.getHookModelFields(s),
            text: i,
            input_tokens: r?.inputTokens,
            output_tokens: r?.outputTokens,
            cache_read_tokens: r?.cacheReadTokens,
            cache_write_tokens: r?.cacheWriteTokens
          });
        }
        async triggerWakeupTurnEndHooks({
          composerId: e,
          generationUUID: t,
          status: n
        }) {
          const i = this._composerDataService.getHandleIfLoaded(e);
          if (!i) {
            this._mcpProviderService.notifyTurnEnded({
              conversationId: e
            });
            return;
          }
          const r = this._composerDataService.getComposerData(i);
          if (n === "completed" && r && this._cursorHooksService.hasHookForStep(Au.afterAgentResponse)) try {
            await this.executeAfterAgentResponseHook(i, r, t);
          } catch (s) {
            this._composerLogService.error("[composer] error executing afterAgentResponse hook", s);
          }
          await this.triggerStopHook(i, n, t);
        }
        async triggerStopHook(e, t, n) {
          this._mcpProviderService.notifyTurnEnded({
            conversationId: e.composerId
          });
          try {
            if (!this._cursorHooksService.hasHookForStep(Au.stop)) return;
            const i = e.composerId,
              r = this._composerDataService.getComposerData(e);
            if (!r) return;
            const s = r.stopHookLoopCount ?? 0,
              o = r.turnTokenUsage,
              a = r.modelConfig,
              c = this._modelConfigService.getHookModelString(a),
              l = this._modelConfigService.getHookModelFields(a),
              u = await this._cursorHooksService.executeHookForStep(Au.stop, {
                conversation_id: i,
                generation_id: n,
                model: c,
                ...l,
                status: t,
                loop_count: s,
                input_tokens: o?.inputTokens,
                output_tokens: o?.outputTokens,
                cache_read_tokens: o?.cacheReadTokens,
                cache_write_tokens: o?.cacheWriteTokens
              });
            if (u && typeof u.followup_message == "string" && u.followup_message.trim().length > 0) {
              const h = this._composerDataService.getComposerData(e)?.latestChatGenerationUUID;
              if (h !== void 0 && h !== n) {
                this._composerLogService.info("[composer] stop hook follow-up dropped: a newer turn owns the chat", {
                  composerId: i,
                  generationUUID: n,
                  latestGenerationUUID: h
                });
                return;
              }
              const p = u.followup_message;
              this._composerDataService.updateComposerData(e, {
                stopHookLoopCount: s + 1
              }), this.submitChatMaybeAbortCurrent(i, p, {
                skipClearInput: !0,
                skipFocusAfterSubmission: !0,
                isAutoFollowupFromStopHook: !0
              }).catch(g => {
                this._composerLogService.error("[composer] Error submitting follow-up from stop hook:", g);
              });
            }
          } catch (i) {
            this._composerLogService.error("[composer] Error executing stop hook:", i);
          }
        }
        _getAgentRuntimeTag() {
          return qOh(this._cursorAgentHostEnablementService, this._experimentService);
        }
        async getUserTurnTracker(e, t, n, i, r, s) {
          if (n) {
            if (r !== void 0) return r;
            const l = this._activeUserTurnTrackers.get(e);
            return l || this._structuredLogService.warn("composer", "Missing turn tracker for continuation", {
              composerId: e,
              turnType: t
            }), l;
          }
          const o = await (s ?? this.getModelDetails(e)),
            a = q6n(o),
            c = new Azd({
              logger: this._structuredLogService,
              logKey: "composer",
              startEventName: "agent.turn.start",
              outcomeEventName: "agent.turn.outcome",
              simulatedThinkingTimeoutEventName: "agent.turn.simulated_thinking_timeout",
              turnType: t,
              workspaceTag: i,
              bringYourOwnKey: a
            });
          return c.setExtraTags({
            runtime: this._getAgentRuntimeTag()
          }), c.setConversationId(e), this._activeUserTurnTrackers.set(e, c), c;
        }