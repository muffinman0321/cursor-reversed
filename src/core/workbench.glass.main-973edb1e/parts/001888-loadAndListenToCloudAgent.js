async loadAndListenToCloudAgent({
          bcId: t,
          composerId: e,
          composerDataHandle: n,
          originalConversationHeaders: i,
          originalConversationMap: r,
          abortController: s,
          startOffsetKey: o
        }) {
          let a, l;
          const c = this._aiService.backgroundComposerClient();
          let u = !1;
          const d = !1,
            h = !1;
          let p = [];
          const f = K => {
            const G = _Et({
              getBlobFromCache: async Y => {
                const Q = await this._cloudAgentStorageService.getBlob({
                  bcId: t,
                  composerId: e,
                  blobId: Y
                });
                return Q !== void 0 && K.onBlobReadFromDisk?.(Y), Q;
              },
              getBlobFromRemote: async Y => (K.logMissingBlobMessage && this._composerLogService.warn(K.logMissingBlobMessage), (await (await c).getBlobForAgentKV(new Tqe({
                bcId: t,
                blobId: Y
              }), {
                signal: s.signal
              })).blobData),
              setBlobInCache: (Y, Q) => {
                this._cloudAgentStorageService.enqueueSetBlobs({
                  bcId: t,
                  composerId: e,
                  blobs: [new rV({
                    id: Y,
                    value: Q
                  })]
                });
              },
              onBlobResolved: (Y, Q, X) => {
                X === "remote" && K.onBlobFetchedFromRemote?.();
              }
            });
            return {
              getBlob: async (Y, Q) => G.getBlob(Q)
            };
          };
          let g = i.slice(),
            _ = {
              ...r
            },
            b = n.data.todos ?? [];
          const y = K => {
            this._composerDataService.updateComposerData(n, Jus(K.tokenDetails, !0));
          };
          try {
            u = !0, this._composerDataService.updateComposerDataSetStore(n, K => {
              K("isLoadingBackgroundConversationFromState", u);
            }), l = await this._cloudAgentStorageService.getConversationStateWithLastInteraction({
              bcId: t,
              composerId: e
            }), this._structuredLogService.debug("background_composer", "loaded latest state from disk", {
              bcId: t,
              hasPrevState: !!l,
              hasConversationState: !!l?.value.conversationState,
              prevStatus: l?.metadata.workflowStatus ?? "unknown"
            });
          } catch (K) {
            this._structuredLogService.warn("background_composer", "error loading latest state from disk", {
              bcId: t,
              error: K
            });
          }
          let S = [];
          const k = K => {
            S = K;
          };
          let w;
          if (!h && !d && l && l.value.conversationState && l.value.lastInteractionUpdateOffsetKey.length > 0 && (!HEt(l.metadata.workflowStatus) || o)) {
            y(l.value.conversationState);
            try {
              const K = n.data.createdFromBackgroundAgent?.kickoffMessageId;
              let G = 0;
              const Y = await Hpe({
                  instantiationService: this._instantiationService,
                  selectedContextService: this._selectedContextService,
                  structuredLogService: this._structuredLogService,
                  conversationState: l.value.conversationState,
                  kickoffMessageId: K,
                  existingConversationMap: _,
                  existingConversationHeaders: g,
                  blobStore: f({
                    onBlobReadFromDisk: se => {
                      p.push(se);
                    },
                    onBlobFetchedFromRemote: () => {
                      G++;
                    },
                    logMissingBlobMessage: "[ComposerAgentService] Blob not found in cloud agent storage"
                  })
                }),
                Q = l.value.conversationState.activeBranchName,
                X = n.data.workspaceIdentifier,
                ee = X && Kl(X) ? this._scmService.getRepository(X.uri)?.provider.rootUri?.fsPath : void 0,
                te = nTi(n, se => this._composerDataService.getHandleIfLoaded(se)),
                ie = Q && ee && Q.length > 0 ? Hae(ee, Q, Date.now(), te.data.trackedGitRepos) : void 0,
                re = fhs({
                  existingHeaders: n.data.fullConversationHeadersOnly,
                  existingMap: n.data.conversationMap,
                  rebuiltHeaders: Y.conversationHeaders,
                  rebuiltMap: Y.conversationMap,
                  checkpointState: l.value.conversationState
                });
              re.preservedExistingConversation && this._structuredLogService.info("background_composer", "Preserved conversation on summarized rehydrate", {
                bcId: t,
                composerId: e,
                source: "diskLoad",
                preservedHeaders: re.headers.length,
                rebuiltHeaders: Y.conversationHeaders.length
              }), g = [...re.headers], _ = {
                ...re.conversationMap
              }, b = Y.todos, this._composerDataService.updateComposerDataSetStore(n, se => {
                se("conversationMap", re.conversationMap), se("fullConversationHeadersOnly", re.headers), se("todos", Y.todos);
              }), ie && this._composerDataService.updateComposerData(te, {
                trackedGitRepos: ie
              }), this._composerViewsService.triggerScrollToBottom(n), u = !1, this._composerDataService.updateComposerDataSetStore(n, se => {
                se("isLoadingBackgroundConversationFromState", u);
              }), a = o ?? l.metadata.offsetKey ?? l.value.lastInteractionUpdateOffsetKey, w = $Df(l.metadata.cloudAgentStateBlobId), this.syncWorkflowStatusToInMemoryStorage({
                bcId: t,
                composerId: e,
                composerDataHandle: n,
                newWorkflowStatus: l.metadata.workflowStatus,
                setMostRecentGeneratingBubbles: k
              }), this._structuredLogService.info("background_composer", "loaded conversation from disk successfully", {
                bcId: t,
                composerId: e,
                loadedBlobIdString: w,
                blobsLoaded: G
              });
            } catch (K) {
              this._structuredLogService.error("background_composer", "Error processing conversation state from disk", K, {
                bcId: t,
                composerId: e
              }), this._composerDataService.updateComposerDataSetStore(n, G => {
                G("conversationMap", _), G("fullConversationHeadersOnly", g), G("todos", b);
              });
            }
          }
          if (a === void 0 && (o ? a = o : h && (a = "-")), p.length === 0 && l?.value.conversationState) try {
            p = await Lyf(l.value.conversationState, {
              getBlob: async (K, G) => {
                const Y = await this._cloudAgentStorageService.getBlob({
                  bcId: t,
                  composerId: e,
                  blobId: G
                });
                if (Y) return Y;
                throw new Error("Blob not found on disk");
              }
            }), this._structuredLogService.debug("background_composer", "extracted existing blob IDs from skipped disk state", {
              bcId: t,
              count: p.length
            });
          } catch (K) {
            this._structuredLogService.warn("background_composer", "failed to extract blob IDs from skipped disk state", {
              bcId: t,
              error: K
            });
          }
          p.length > 0 && this._structuredLogService.debug("background_composer", "sending existing blob IDs from disk reads", {
            bcId: t,
            count: p.length
          });
          const T = new cCi({
            bcId: t,
            offsetKey: a,
            purpose: tCi.LIVE,
            includeStreamHeartbeats: !0,
            shouldSendPrefetchedBlobsFirst: !0,
            preFetchedBlobIds: p
          });
          let I = !1;
          const A = () => {
              const K = {
                ...Q_(),
                type: qr.AI,
                text: "",
                createdAt: new Date().toISOString(),
                requestId: t
              };
              return this._composerDataService.appendComposerBubbles(n, [K]), !I && l?.metadata.workflowStatus && !HEt(l.metadata.workflowStatus) ? this._composerDataService.updateComposerDataSetStore(n, G => {
                G("status", "completed"), G("generatingBubbleIds", Y => (k([...(Y ?? []), K.bubbleId]), []));
              }) : this._composerDataService.updateComposerDataSetStore(n, G => {
                G("status", "generating"), G("generatingBubbleIds", Y => [...(Y ?? []), K.bubbleId]);
              }), I = !0, K.bubbleId;
            },
            P = this.createAgentContext({
              requestId: t,
              composerId: e
            }),
            M = new AbortController(),
            N = () => {
              M.abort(s.signal.reason);
            };
          s.signal.aborted ? M.abort(s.signal.reason) : s.signal.addEventListener("abort", N, {
            once: !0
          });
          const U = (await c).streamConversation(T, {
              signal: M.signal
            }),
            j = wCi();
          let $;
          const H = async () => {
              for await (const K of U) {
                let G = !1;
                if (K.message.case === "prefetchedBlobs") this._cloudAgentStorageService.enqueueSetBlobs({
                  bcId: t,
                  composerId: e,
                  blobs: K.message.value.preFetchedBlobs
                });else if (K.message.case === "initialState") {
                  this._composerDataService.updateComposerDataSetStore(n, re => {
                    re("devBannerText", void 0);
                  }), await this._cloudAgentStorageService.waitForPendingWrites({
                    bcId: t,
                    composerId: e
                  }), await this._cloudAgentStorageService.storePreFetchedBlobs({
                    bcId: t,
                    composerId: e,
                    blobs: K.message.value.preFetchedBlobs
                  });
                  const Y = K.message.value.workflowStatus,
                    Q = Y === Oh.EXPIRED || Y === Oh.ARCHIVED || Y === Oh.ERROR;
                  let X = !1,
                    ee = !1;
                  const te = K.message.value.cloudAgentState?.conversationState;
                  if (te !== void 0 && (!w || $Df(K.message.value.blobId) !== w)) {
                    this._structuredLogService.debug("background_composer", "loading conversation from initial state", {
                      bcId: t,
                      composerId: e
                    }), y(te), u = !0, this._composerDataService.updateComposerDataSetStore(n, re => {
                      re("isLoadingBackgroundConversationFromState", u);
                    });
                    try {
                      const re = n.data.createdFromBackgroundAgent?.kickoffMessageId;
                      let se = 0;
                      const oe = await Hpe({
                          instantiationService: this._instantiationService,
                          selectedContextService: this._selectedContextService,
                          structuredLogService: this._structuredLogService,
                          conversationState: te,
                          kickoffMessageId: re,
                          existingConversationMap: _,
                          existingConversationHeaders: g,
                          blobStore: f({
                            onBlobFetchedFromRemote: () => {
                              se++;
                            },
                            logMissingBlobMessage: "[ComposerAgentService] Blob not found in prefetchedBlobs"
                          })
                        }),
                        le = te?.activeBranchName,
                        ce = n.data.workspaceIdentifier,
                        ae = ce && Kl(ce) ? this._scmService.getRepository(ce.uri)?.provider.rootUri?.fsPath : void 0,
                        de = nTi(n, me => this._composerDataService.getHandleIfLoaded(me)),
                        ue = le && ae && le.length > 0 ? Hae(ae, le, Date.now(), de.data.trackedGitRepos) : void 0,
                        pe = fhs({
                          existingHeaders: n.data.fullConversationHeadersOnly,
                          existingMap: n.data.conversationMap,
                          rebuiltHeaders: oe.conversationHeaders,
                          rebuiltMap: oe.conversationMap,
                          checkpointState: te
                        });
                      pe.preservedExistingConversation && this._structuredLogService.info("background_composer", "Preserved conversation on summarized rehydrate", {
                        bcId: t,
                        composerId: e,
                        source: "initialState",
                        preservedHeaders: pe.headers.length,
                        rebuiltHeaders: oe.conversationHeaders.length
                      }), g = [...pe.headers], _ = {
                        ...pe.conversationMap
                      }, b = oe.todos, this._composerDataService.updateComposerDataSetStore(n, me => {
                        me("conversationMap", pe.conversationMap), me("fullConversationHeadersOnly", pe.headers), me("todos", oe.todos), me("isLoadingBackgroundConversationFromState", !1);
                      }), ue && this._composerDataService.updateComposerData(de, {
                        trackedGitRepos: ue
                      }), this._composerViewsService.triggerScrollToBottom(n), this._structuredLogService.debug("composer", "loaded conversation from initial state successfully", {
                        bcId: t,
                        composerId: e,
                        blobsLoaded: se
                      }), Q && (this._structuredLogService.debug("background_composer", "workflow is complete, will stop stream after persistence", {
                        bcId: t,
                        composerId: e
                      }), X = !0);
                    } catch (re) {
                      this._structuredLogService.error("composer", "Error processing conversation state from initial state", re, {
                        bcId: t,
                        composerId: e
                      }), u = !1, this._composerDataService.updateComposerDataSetStore(n, se => {
                        se("conversationMap", _), se("fullConversationHeadersOnly", g), se("todos", b), se("isLoadingBackgroundConversationFromState", u);
                      }), K.message.value.workflowStatus !== Oh.EXPIRED ? ee = !0 : (this._structuredLogService.warn("background_composer", "Failed to process initial state snapshot, but the agent is expired", {
                        bcId: t,
                        composerId: e
                      }), X = !0);
                    }
                  } else this._composerDataService.updateComposerDataSetStore(n, re => {
                    re("isLoadingBackgroundConversationFromState", !1);
                  }), Q && (X = !0);
                  if (await this._cloudAgentStorageService.saveNewCloudAgentState({
                    bcId: t,
                    composerId: e,
                    blobId: K.message.value.blobId,
                    state: K.message.value.cloudAgentState
                  }), await this._cloudAgentStorageService.saveNewWorkflowStatus(t, K.message.value.workflowStatus), this.syncWorkflowStatusToInMemoryStorage({
                    bcId: t,
                    composerId: e,
                    composerDataHandle: n,
                    newWorkflowStatus: K.message.value.workflowStatus,
                    setMostRecentGeneratingBubbles: k
                  }), X) break;
                  if (ee) {
                    j.throw(new Cgl("Failed to process initial state snapshot"));
                    return;
                  }
                } else if (K.message.case === "cloudAgentStateWithIdAndOffset") {
                  await this._cloudAgentStorageService.storePreFetchedBlobs({
                    bcId: t,
                    composerId: e,
                    blobs: K.message.value.preFetchedBlobs
                  });
                  const Y = K.message.value.cloudAgentState?.conversationState;
                  if (Y) {
                    y(Y);
                    try {
                      const Q = n.data.createdFromBackgroundAgent?.kickoffMessageId,
                        X = await Hpe({
                          instantiationService: this._instantiationService,
                          selectedContextService: this._selectedContextService,
                          structuredLogService: this._structuredLogService,
                          conversationState: Y,
                          kickoffMessageId: Q,
                          existingConversationMap: _,
                          existingConversationHeaders: g,
                          shouldSetServerBubbleId: !0,
                          blobStore: f({})
                        }),
                        ee = fhs({
                          existingHeaders: n.data.fullConversationHeadersOnly,
                          existingMap: n.data.conversationMap,
                          rebuiltHeaders: X.conversationHeaders,
                          rebuiltMap: X.conversationMap,
                          checkpointState: Y
                        });
                      ee.preservedExistingConversation && this._structuredLogService.info("background_composer", "Preserved conversation on summarized rehydrate", {
                        bcId: t,
                        composerId: e,
                        source: "checkpoint",
                        preservedHeaders: ee.headers.length,
                        rebuiltHeaders: X.conversationHeaders.length
                      }), g = [...ee.headers], _ = {
                        ...ee.conversationMap
                      }, b = X.todos;
                    } catch (Q) {
                      this._structuredLogService.warn("background_composer", "Error computing safe bubbles from cloud checkpoint", {
                        bcId: t,
                        composerId: e,
                        error: Q
                      });
                    }
                  }
                  await this._cloudAgentStorageService.saveNewCloudAgentState({
                    bcId: t,
                    composerId: e,
                    blobId: K.message.value.blobId,
                    state: K.message.value.cloudAgentState,
                    offsetKey: K.message.value.offsetKey
                  }), await this._cloudAgentStorageService.waitForPendingWrites({
                    bcId: t,
                    composerId: e
                  });
                } else if (K.message.case === "workflowStatusWithOffset") await this._cloudAgentStorageService.saveNewWorkflowStatus(t, K.message.value.workflowStatus, K.message.value.offsetKey), this.syncWorkflowStatusToInMemoryStorage({
                  bcId: t,
                  composerId: e,
                  composerDataHandle: n,
                  newWorkflowStatus: K.message.value.workflowStatus,
                  setMostRecentGeneratingBubbles: k
                });else if (K.message.case === "interactionUpdateWithOffset") {
                  const Y = K.message.value.interactionUpdate?.message?.case;
                  Y && Y !== "turnEnded" && n.data.status === "completed" && this._composerDataService.updateComposerDataSetStore(n, Q => {
                    Q("status", "generating"), Q("generatingBubbleIds", S);
                  });
                  try {
                    await j.write(K.message.value);
                  } catch (Q) {
                    this._structuredLogService.error("background_composer", "Error writing interaction update to stream", Q, {
                      bcId: t
                    }), $ = Q;
                    break;
                  }
                } else if (K.message.case === "devBannerMessage") {
                  const Y = K.message.value.text;
                  Y && this._composerDataService.updateComposerDataSetStore(n, Q => {
                    Q("devBannerText", `[dev-info: ${Y}]`);
                  });
                } else K.message.case === "streamHeartbeat" || (G = !0);
                u && !G && K.message.case !== "prefetchedBlobs" && K.message.case !== "streamHeartbeat" && (u = !1, this._composerDataService.updateComposerDataSetStore(n, Y => {
                  Y("isLoadingBackgroundConversationFromState", u);
                }));
              }
              j.close();
            },
            W = async () => {
              const K = this._composerAgentService.handleCloudAgentInteractionUpdates({
                ctx: P,
                interactionUpdates: j,
                composerDataHandle: n,
                abortController: s,
                createEmptyAiBubble: A,
                bcId: t,
                composerId: e
              });
              for await (const G of K);
            },
            z = (async () => {
              try {
                await H();
              } catch (K) {
                throw this._structuredLogService.error("background_composer", "Error in processConversationStream", K, {
                  bcId: t,
                  composerId: e
                }), K;
              } finally {
                j.close(), await this._cloudAgentStorageService.waitForPendingWrites({
                  bcId: t,
                  composerId: e
                });
              }
            })();
          try {
            if (await W(), await z, $) throw this._structuredLogService.error("background_composer", "Error in processConversationStream when we expected one from turnInteractionUpdatesIntoBubbles", $, {
              bcId: t,
              composerId: e
            }), $;
            this._composerDataService.updateComposerDataSetStore(n, K => {
              K("conversationMap", _), K("fullConversationHeadersOnly", g), K("todos", b);
            });
          } catch (K) {
            throw this._composerDataService.updateComposerDataSetStore(n, G => {
              G("conversationMap", _), G("fullConversationHeadersOnly", g), G("todos", b);
            }), K;
          } finally {
            s.signal.removeEventListener("abort", N), M.signal.aborted || M.abort("loadAndListenToCloudAgent ended"), u && (u = !1, this._composerDataService.updateComposerDataSetStore(n, K => {
              K("isLoadingBackgroundConversationFromState", u);
            }));
          }
        }
        async startBackgroundAgentAttachment(t) {
          const {
              bcId: e,
              composerId: n,
              shouldSetRunningStatus: i
            } = t,
            r = await this._acquireBackgroundAgentAttachmentStartLock(n);
          let s, o;
          try {
            const u = this._backgroundAgentAttachmentLoops.get(n);
            if (u) {
              if (u.bcId === e && u.state === "running") {
                this._structuredLogService.debug("background_composer", "Background agent attachment already active for this bcId", {
                  bcId: e,
                  composerId: n
                });
                return;
              }
              if (u.state === "running") {
                const h = "Replacing attachment with different bcId";
                this._structuredLogService.error("background_composer", "Attachment already exists - aborting existing attachment loop before starting new one", void 0, {
                  composerId: n,
                  existingBcId: u.bcId,
                  newBcId: e,
                  reason: h
                }), this._abortBackgroundAgentAttachment(u, h);
              } else u.state === "aborting" && this._structuredLogService.error("background_composer", "Attachment waiting for abort to complete", void 0, {
                composerId: n,
                existingBcId: u.bcId
              });
              await u.cleanupPromise;
            }
            if (this._lifecycleService.willShutdown || this._store.isDisposed) {
              this._structuredLogService.debug("background_composer", "Chat service is shutting down or disposed - not starting background agent attachment", {
                bcId: e,
                composerId: n
              });
              return;
            }
            s = this._abortControllerFactory.create("background_composer", {
              composerId: n,
              bcId: e,
              context: "startBackgroundAgentAttachment"
            }, this.getAbortControllerSamplingRate());
            const d = new Promise(h => {
              o = h;
            });
            this._backgroundAgentAttachmentLoops.set(n, {
              bcId: e,
              abortController: s,
              cleanupPromise: d,
              state: "running"
            });
          } finally {
            r();
          }
          const a = 8,
            l = 1e3,
            c = async () => {
              let u,
                d = !0;
              for (; !s.signal.aborted && d;) {
                try {
                  d = await Tnl(async () => {
                    if (s.signal.aborted) return !1;
                    const {
                      shouldRetry: p,
                      resumeOffsetKeyForRestart: f
                    } = await this.attachToBackgroundAgent(e, n, s, u, i);
                    if (p) throw u = f, new Error(`attachToBackgroundAgent returned false for ${e}`);
                    return !1;
                  }, {
                    initialRetryTimeMs: l,
                    maxNumberOfRetries: a,
                    maxDelayMs: l * 5
                  }), s.signal.aborted ? this._structuredLogService.debug("composer", "Background agent attachment was aborted", {
                    bcId: e,
                    composerId: n
                  }) : this._structuredLogService.debug("composer", "Background agent attachment loop exited without error, unexpected.", {
                    bcId: e,
                    composerId: n,
                    shouldRetry: d
                  });
                } catch (p) {
                  s.signal.aborted || (this._structuredLogService.debug("composer", "Background agent attachment iteration failed, will retry", {
                    bcId: e,
                    composerId: n,
                    error: p instanceof Error ? p.message : String(p)
                  }), await new Promise(f => setTimeout(f, l)));
                }
                if (this._experimentService.getDynamicConfigParam("disable_infinite_cloud_agent_stream_retries", "enabled", {
                  disableExposureLog: !1
                })) {
                  this._structuredLogService.warn("background_composer", "Breaking attachment loop after first iteration due to disable_infinite_cloud_agent_stream_retries config", {
                    bcId: e,
                    composerId: n
                  });
                  break;
                }
              }
            };
          try {
            await c();
          } finally {
            this._backgroundAgentAttachmentLoops.get(n) || this._composerLogService.warn("expected to still have entry for", e, n), this._backgroundAgentAttachmentLoops.delete(n), o();
          }
        }
        async stopBackgroundAgentAttachment(t) {
          const e = t.composerId,
            n = t.reason ?? "Stopping background agent attachment",
            i = this._backgroundAgentAttachmentLoops.get(e);
          i && (this._abortBackgroundAgentAttachment(i, n), await i.cleanupPromise);
        }
        _abortBackgroundAgentAttachment(t, e) {
          t.state = "aborting", t.abortController.abort(e);
        }
        getModelNameForMetrics(t, e) {
          const n = t.modelName;
          return n ? LRi(t) ? "byok" : !e.isDefaultModel(n) || e.isUserAddedModel(n) ? "user-provided" : n : "unknown";
        }
        async appendQueuedHumanMessage(t, e, n) {
          const i = this._composerDataService.getComposerData(t);
          if (!i) {
            this._composerLogService.error("[composer] appendQueuedHumanMessage called without composer state!");
            return;
          }
          const r = ile(n?.simulatedMsgReason, n?.simulatedMessageMetadata, {
              includeEmptyMetadata: !0,
              defaultToEmptyMetadata: !0
            }),
            s = Q_(),
            o = {
              ...s,
              bubbleId: n?.bubbleId ?? s.bubbleId,
              richText: n?.richText ?? e,
              text: e,
              tokenDetailsUpUntilHere: i.tokenDetails,
              tokenCountUpUntilHere: i.tokenCount,
              context: SS(n?.contextOverride ?? i.context),
              agentMode: ZCe(n?.unifiedModeOverride ?? i.unifiedMode),
              conversationState: HFe(i.conversationState),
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
            await this._composerDataService.appendComposerBubbles(t, [o]);
          } catch (a) {
            this._structuredLogService.warn("composer", "Failed to persist queued human message", {
              composerId: t.composerId,
              bubbleId: o.bubbleId,
              errorMessage: a instanceof Error ? a.message : String(a)
            });
            return;
          }
          this._composerCheckpointService.updateComposerBubbleCheckpoint(t.composerId, o.bubbleId).catch(a => {
            if (!Ra(a)) {
              if (a instanceof aYt) {
                this._structuredLogService.debug("composer", "Skipped checkpoint for queued human message: workspace files unavailable", {
                  composerId: t.composerId,
                  bubbleId: o.bubbleId
                });
                return;
              }
              this._structuredLogService.warn("composer", "Failed to create checkpoint for queued human message", {
                composerId: t.composerId,
                bubbleId: o.bubbleId,
                errorMessage: a instanceof Error ? a.message : String(a)
              });
            }
          });
        }
        _detachReservedWorktreeAfterNewIteration(t) {
          const e = t.composerId,
            n = t.data;
          if (!n.reservedWorktree || n.applied !== !0) return;
          const i = n.reservedWorktree.worktreePath;
          this._structuredLogService.info("composer", "Clearing reserved worktree after new iteration", {
            composerId: e,
            worktreePath: i
          }), this._composerDataService.updateComposerDataSetStore(t, r => {
            r("reservedWorktree", void 0), r("applied", !1), r("appliedDiffs", void 0);
          }), this._worktreeManagerService.removeWorktree(i).catch(r => {
            this._structuredLogService.warn("composer", "Failed to remove worktree after new iteration", {
              composerId: e,
              worktreePath: i,
              error: String(r)
            });
          });
        }
        async executeAfterAgentResponseHook(t, e, n) {
          const i = this._composerDataService.getLastAiBubble(t)?.text ?? "",
            r = e.turnTokenUsage,
            s = e.modelConfig;
          await this._cursorHooksService.executeHookForStep(qd.afterAgentResponse, {
            conversation_id: t.composerId,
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
          composerId: t,
          generationUUID: e,
          status: n
        }) {
          const i = this._composerDataService.getHandleIfLoaded(t);
          if (!i) {
            this._mcpProviderService.notifyTurnEnded({
              conversationId: t
            });
            return;
          }
          const r = this._composerDataService.getComposerData(i);
          if (n === "completed" && r && this._cursorHooksService.hasHookForStep(qd.afterAgentResponse)) try {
            await this.executeAfterAgentResponseHook(i, r, e);
          } catch (s) {
            this._composerLogService.error("[composer] error executing afterAgentResponse hook", s);
          }
          await this.triggerStopHook(i, n, e);
        }
        async triggerStopHook(t, e, n) {
          this._mcpProviderService.notifyTurnEnded({
            conversationId: t.composerId
          });
          try {
            if (!this._cursorHooksService.hasHookForStep(qd.stop)) return;
            const i = t.composerId,
              r = this._composerDataService.getComposerData(t);
            if (!r) return;
            const s = r.stopHookLoopCount ?? 0,
              o = r.turnTokenUsage,
              a = r.modelConfig,
              l = this._modelConfigService.getHookModelString(a),
              c = this._modelConfigService.getHookModelFields(a),
              u = await this._cursorHooksService.executeHookForStep(qd.stop, {
                conversation_id: i,
                generation_id: n,
                model: l,
                ...c,
                status: e,
                loop_count: s,
                input_tokens: o?.inputTokens,
                output_tokens: o?.outputTokens,
                cache_read_tokens: o?.cacheReadTokens,
                cache_write_tokens: o?.cacheWriteTokens
              });
            if (u && typeof u.followup_message == "string" && u.followup_message.trim().length > 0) {
              const d = this._composerDataService.getComposerData(t)?.latestChatGenerationUUID;
              if (d !== void 0 && d !== n) {
                this._composerLogService.info("[composer] stop hook follow-up dropped: a newer turn owns the chat", {
                  composerId: i,
                  generationUUID: n,
                  latestGenerationUUID: d
                });
                return;
              }
              const h = u.followup_message;
              this._composerDataService.updateComposerData(t, {
                stopHookLoopCount: s + 1
              }), this.submitChatMaybeAbortCurrent(i, h, {
                skipClearInput: !0,
                skipFocusAfterSubmission: !0,
                isAutoFollowupFromStopHook: !0
              }).catch(p => {
                this._composerLogService.error("[composer] Error submitting follow-up from stop hook:", p);
              });
            }
          } catch (i) {
            this._composerLogService.error("[composer] Error executing stop hook:", i);
          }
        }
        _getAgentRuntimeTag() {
          return E2f(this._cursorAgentHostEnablementService, this._experimentService);
        }
        async getUserTurnTracker(t, e, n, i, r, s) {
          if (n) {
            if (r !== void 0) return r;
            const c = this._activeUserTurnTrackers.get(t);
            return c || this._structuredLogService.warn("composer", "Missing turn tracker for continuation", {
              composerId: t,
              turnType: e
            }), c;
          }
          const o = await (s ?? this.getModelDetails(t)),
            a = LRi(o),
            l = new YHm({
              logger: this._structuredLogService,
              logKey: "composer",
              startEventName: "agent.turn.start",
              outcomeEventName: "agent.turn.outcome",
              simulatedThinkingTimeoutEventName: "agent.turn.simulated_thinking_timeout",
              turnType: e,
              workspaceTag: i,
              bringYourOwnKey: a
            });
          return l.setExtraTags({
            runtime: this._getAgentRuntimeTag()
          }), l.setConversationId(t), this._activeUserTurnTrackers.set(t, l), l;
        }