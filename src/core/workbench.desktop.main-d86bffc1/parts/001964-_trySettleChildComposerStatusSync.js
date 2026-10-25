_trySettleChildComposerStatusSync(e, t) {
          const n = this._adoptionServices;
          if (!n) return;
          const i = t ?? n.composerDataService.getHandleIfLoaded(e);
          i && this._writeChildComposerSettledStatus(i, n);
        }
        async _resolveChildComposerHandleForSettle(e, t, n) {
          if (await this._resolveAdoptionServices(), !n?.allowWhenDisposed && this._disposed) return;
          const i = this._adoptionServices;
          if (!i) return;
          const r = t ?? i.composerDataService.getHandleIfLoaded(e);
          if (r) return r;
          const s = await i.composerDataService.getComposerHandleById(e);
          if (!(!n?.allowWhenDisposed && this._disposed)) return s ?? void 0;
        }
        _writeChildComposerSettledStatus(e, t) {
          t.composerDataService.updateComposerDataSetStore(e, n => {
            n("status", "none"), n("generatingBubbleIds", []);
          });
        }
        async _forceSettleChildComposerStatusAsync(e, t) {
          const n = await this._resolveChildComposerHandleForSettle(e, t, {
            allowWhenDisposed: !0
          });
          if (!n) return;
          const i = this._adoptionServices;
          i && this._writeChildComposerSettledStatus(n, i);
        }
        async _settleChildComposerStatusIfIdle(e) {
          if (!this._shouldSettleChildComposerStatusIfIdle(e)) return;
          const t = await this._resolveChildComposerHandleForSettle(e);
          if (!this._shouldSettleChildComposerStatusIfIdle(e) || !t) return;
          const n = this._adoptionServices;
          n && this._writeChildComposerSettledStatus(t, n);
        }
        _upsertTrayRow(e) {
          if (!this._backgroundWorkService) return;
          const t = this._backgroundWorkService.backgroundWorkItems.value.find(i => i.kind === "subagent" && (i.id === e.sessionId || i.subagentComposerId === e.sessionId))?.startTimeMs,
            n = this._adoptionServices?.composerDataService.getHandleIfLoaded(e.sessionId)?.data.name?.trim() || "Background subagent";
          this._backgroundWorkService.upsertSubagentWork({
            id: e.sessionId,
            kind: "subagent",
            composerId: e.parentSessionId,
            subagentComposerId: e.sessionId,
            title: n,
            startTimeMs: t ?? Date.now()
          });
        }
        _ensureAttach(e, t) {
          if (this._ensureInteractionMirror(e.sessionId), this._attaches.has(e.sessionId) || this._disposed || this._stoppingAll) {
            const l = this._attaches.get(e.sessionId);
            l?.turnActive && t && !l.composerHandle && (l.composerHandle = t);
            return;
          }
          const n = new So(),
            i = this._attachResumeCursor.get(e.sessionId) ?? 0n,
            r = this._attachTurnBracket.get(e.sessionId),
            s = r?.turnActive ?? !1,
            o = {
              sessionId: e.sessionId,
              cancellation: n,
              cancelSubscription: void 0,
              adapter: void 0,
              actionManager: void 0,
              composerHandle: s ? t : void 0,
              lastAppliedEventId: i,
              hydrateQueue: Promise.resolve(),
              turnActive: s,
              blockInteractionBeginUntilTurnStarted: r?.blockInteractionBeginUntilTurnStarted ?? !1,
              humanBubblePending: r?.echoedUserMessage !== void 0,
              echoedUserMessage: r?.echoedUserMessage,
              turnStart: r?.turnStart
            };
          this._attaches.set(e.sessionId, o), this._attachRestartTimers.deleteAndDispose(e.sessionId), o.turnActive && this._resolveAdoptionServices().then(() => {
            this._attaches.get(e.sessionId) !== o || !o.turnActive || this._beginChildAttachTurn(o);
          });
          const a = new y$e({
              sessionId: e.sessionId,
              lastEventId: i
            }).toBinary(),
            c = this._providerService.attachSession(a)[Symbol.asyncIterator]();
          o.cancelSubscription = n.token.onCancellationRequested(() => {
            c.return?.();
          }), (async () => {
            let l = !1;
            try {
              for (; !n.token.isCancellationRequested && !this._disposed;) {
                const u = await c.next();
                if (u.done) {
                  l = !n.token.isCancellationRequested && !this._disposed;
                  break;
                }
                if (this._disposed || n.token.isCancellationRequested) break;
                const h = wEe.fromBinary(u.value),
                  p = this._attaches.get(e.sessionId);
                if (!p || p.cancellation !== n) break;
                this._attachRestartAttempts.delete(e.sessionId);
                try {
                  await this._handleAttachEvent(p, h), p.lastAppliedEventId = h.eventId, this._attachResumeCursor.set(e.sessionId, h.eventId), this._releaseHydrationWaiters(e.sessionId, h.eventId), p.turnActive || this._releaseAttachComposerRefs(p);
                } catch (g) {
                  this._logService.warn(`[AgentHostChildSessionMirror] attach event handling failed for ${e.sessionId}`, g), l = !0;
                  break;
                }
              }
            } catch (u) {
              !n.token.isCancellationRequested && !this._disposed && (this._logService.warn(`[AgentHostChildSessionMirror] attachSession failed for ${e.sessionId}`, u), l = !0);
            } finally {
              o.cancelSubscription?.dispose(), o.cancelSubscription = void 0, await c.return?.(), this._disposeAttachAdapters(o), n.dispose(), o.turnActive && !l && (await this._resolveAdoptionServices(), this._endChildAttachTurn(o)), this._attaches.get(e.sessionId)?.cancellation === o.cancellation && (this._attaches.delete(e.sessionId), l && this._children.has(e.sessionId) && !this._disposed && this._scheduleAttachRestart(e.sessionId));
            }
          })();
        }
        _scheduleAttachRestart(e) {
          if (this._disposed || this._attaches.has(e) || !this._children.has(e) || this._attachRestartTimers.has(e)) return;
          const t = (this._attachRestartAttempts.get(e) ?? 0) + 1;
          if (this._attachRestartAttempts.set(e, t), t > 5) return this._logService.warn(`[AgentHostChildSessionMirror] giving up attachSession restart for ${e} after 5 attempts`), this._attachRestartAttempts.delete(e), this._onAttachRestartExhausted(e);
          const n = Math.min(250 * 2 ** (t - 1), 4e3);
          this._attachRestartTimers.set(e, nl(() => {
            if (this._attachRestartTimers.deleteAndDispose(e), this._disposed || this._attaches.has(e) || !this._children.has(e)) return;
            const i = this._children.get(e);
            i && this._restartAttach(i);
          }, n));
        }
        async _onAttachRestartExhausted(e) {
          if (this._disposed) return;
          await this._resolveAdoptionServices();
          const t = this._attaches.get(e);
          if (t) {
            this._endChildAttachTurn(t), await this._forceSettleChildComposerStatusAsync(e);
            return;
          }
          this._attachTurnBracket.set(e, {
            turnActive: !1,
            blockInteractionBeginUntilTurnStarted: !0
          }), await this._forceSettleChildComposerStatusAsync(e), this._backgroundWorkService?.clearSubagentWork(e);
        }
        async _restartAttach(e) {
          if (this._disposed || this._attaches.has(e.sessionId) || !this._children.has(e.sessionId)) return;
          const t = await this._resolveAdoptionServices(),
            n = this._attachTurnBracket.get(e.sessionId)?.turnActive === !0,
            i = t && n ? t.composerDataService.getHandleIfLoaded(e.sessionId) ?? (await t.composerDataService.getComposerHandleById(e.sessionId)) : void 0;
          this._ensureAttach(e, i);
        }
        _clearAttachRestart(e) {
          this._attachRestartTimers.deleteAndDispose(e), this._attachRestartAttempts.delete(e);
        }
        async _handleAttachEvent(e, t) {
          switch (t.event.case) {
            case "conversationState":
              {
                const n = t.event.value;
                await this._enqueueHydrate(e, async () => {
                  if (e.turnActive && e.adapter !== void 0) {
                    if (e.humanBubblePending && !(await this._applyConversationState(e, n, "humanBubblesOnly")) && e.humanBubblePending) try {
                      await this._projectEchoedHumanBubble(e);
                    } catch (r) {
                      this._logService.warn(`[AgentHostChildSessionMirror] failed to project echoed human bubble for ${e.sessionId}`, r);
                    }
                    await this._storeConversationState(e, n);
                    return;
                  }
                  await this._applyConversationState(e, n);
                });
                break;
              }
            case "interactionUpdate":
              {
                const n = t.event.value;
                if (await this._enqueueHydrate(e, async () => {
                  await this._applyInteractionUpdate(e, n);
                }), !e.turnActive && !e.blockInteractionBeginUntilTurnStarted) await this._resolveAdoptionServices(), this._beginChildAttachTurn(e);else if (e.turnActive) {
                  const i = this._children.get(e.sessionId);
                  i && this._upsertTrayRow(i);
                }
                break;
              }
            case "turnInteractionsSuperseded":
              {
                const n = t.event.value.continuation;
                switch (n.case) {
                  case "replayActionFromState":
                  case "resumeFromCheckpoint":
                    await this._enqueueHydrate(e, async () => {
                      try {
                        await this._applyConversationState(e, n.value, n.case === "replayActionFromState" ? "replay" : "rebuild");
                      } finally {
                        await this._clearGeneratingBubbleIds(e);
                      }
                    });
                    break;
                  case void 0:
                    break;
                  default:
                    {
                      const i = n;
                    }
                }
                break;
              }
            case "turnStarted":
              {
                await this._resolveAdoptionServices(), await this._resolveAttachComposerHandle(e), this._beginChildAttachTurn(e, t.event.value.turnId, "turnStarted");
                break;
              }
            case "turnSettled":
              {
                await this._resolveAdoptionServices(), e.humanBubblePending && (await this._enqueueHydrate(e, async () => {
                  await this._projectEchoedHumanBubble(e);
                })), this._endChildAttachTurn(e), this._stampParentTaskBubbleFromSettledTurn(e.sessionId, t.event.value);
                break;
              }
            case "turnAwaitingInput":
              {
                await this._resolveAdoptionServices(), await this._resolveAttachComposerHandle(e), this._beginChildAttachTurn(e, t.event.value.turnId), this._interactionMirrors.get(e.sessionId)?.mirror.observeSessionEvent(t);
                break;
              }
            case "interactionResolved":
              this._interactionMirrors.get(e.sessionId)?.mirror.observeSessionEvent(t);
              break;
            case "subagentStarted":
            case "backgroundTaskCompleted":
            case void 0:
              break;
            default:
              {
                const n = t.event;
                break;
              }
          }
        }
        async _stampParentTaskBubbleFromSettledTurn(e, t) {
          const n = this._adoptionServices,
            i = this._children.get(e),
            r = i?.parentToolCallId?.trim();
          if (!n || !i || !r) return;
          const s = t.outcome === jZ.COMPLETED ? "success" : t.outcome === jZ.INTERRUPTED ? "aborted" : t.outcome === jZ.FAILED ? "error" : void 0;
          s !== void 0 && (await this._stampParentTaskBubble(n, {
            sessionId: e,
            parentComposerId: i.parentSessionId,
            toolCallId: r,
            status: s,
            error: t.detail
          }));
        }
        async _stampParentTaskBubble(e, t) {
          const n = {
            parentComposerId: t.parentComposerId,
            toolCallId: t.toolCallId,
            status: t.status,
            error: t.error
          };
          if (!e.subagentComposerService.markParentTaskBubbleCompleted(n)) try {
            if (!(await e.composerDataService.getComposerHandleById(t.parentComposerId))) return;
            e.subagentComposerService.markParentTaskBubbleCompleted(n) || this._logService.warn(`[AgentHostChildSessionMirror] parent Task bubble not found while stamping ${t.status} for ${t.sessionId}`);
          } catch (i) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to stamp parent Task bubble for ${t.sessionId}`, i);
          }
        }
        _enqueueHydrate(e, t) {
          const n = e.hydrateQueue.then(t);
          return e.hydrateQueue = n.catch(i => {
            this._logService.warn(`[AgentHostChildSessionMirror] child transcript update failed for ${e.sessionId}`, i);
          }), n;
        }
        async _clearGeneratingBubbleIds(e) {
          const t = await this._resolveAttachComposerHandle(e),
            n = await this._resolveAdoptionServices();
          !t || !n || n.composerDataService.updateComposerDataSetStore(t, i => i("generatingBubbleIds", []));
        }
        _writeAttachTurnBracket(e) {
          this._attachTurnBracket.set(e.sessionId, {
            turnActive: e.turnActive,
            blockInteractionBeginUntilTurnStarted: e.blockInteractionBeginUntilTurnStarted,
            echoedUserMessage: e.echoedUserMessage,
            turnStart: e.turnStart
          });
        }
        _noteUserMessageEcho(e, t) {
          const n = t.messageId.trim();
          n.length > 0 && e.composerHandle?.data.conversationMap[n] !== void 0 || (e.humanBubblePending = !0, e.echoedUserMessage = t, this._writeAttachTurnBracket(e));
        }
        async _storeConversationState(e, t) {
          const n = await this._resolveAttachComposerHandle(e),
            i = await this._resolveAdoptionServices();
          if (!n || !i) return;
          const r = gWh(t.mode, n.data.unifiedMode);
          i.composerDataService.updateComposerDataSetStore(n, s => {
            s("conversationState", t), r !== void 0 && s("unifiedMode", r);
          }, {
            reason: "host_hydrate",
            hostOwned: "unknown"
          });
        }
        async _applyConversationState(e, t, n = "rebuild") {
          const i = await this._resolveAttachComposerHandle(e),
            r = await this._resolveAdoptionServices();
          if (!i || !r || !this._instantiationService) return !1;
          const {
              ComposerBlobStore: s
            } = await Promise.resolve().then(() => (y8(), UFn)),
            {
              populateConversationFromState: o
            } = await Promise.resolve().then(() => (dH(), $5n)),
            a = new s(r.storageService, i.composerId),
            c = n === "replay" ? dWh(i.data.fullConversationHeadersOnly, e.turnStart) : new Set(),
            l = await o({
              instantiationService: this._instantiationService,
              selectedContextService: r.selectedContextService,
              structuredLogService: r.structuredLogService,
              conversationState: t,
              existingConversationMap: i.data.conversationMap,
              existingConversationHeaders: n === "replay" ? i.data.fullConversationHeadersOnly.filter(v => !c.has(v.bubbleId)) : i.data.fullConversationHeadersOnly,
              blobStore: {
                getBlob: async (v, b) => {
                  const y = await a.getBlob(v, b);
                  if (!y) throw new Error(`Missing blob while hydrating child session ${e.sessionId}`);
                  return y;
                }
              },
              shouldSetServerBubbleId: !0
            }, Vh()),
            u = gWh(t.mode, i.data.unifiedMode),
            h = {
              conversationMap: i.data.conversationMap,
              conversationHeaders: i.data.fullConversationHeadersOnly
            },
            p = {
              conversationMap: l.conversationMap,
              conversationHeaders: l.conversationHeaders
            },
            g = n === "humanBubblesOnly" ? fWh(h, p, $4n(h.conversationHeaders, e.turnStart)) : void 0;
          return (n !== "humanBubblesOnly" || AB_(e, g) || xB_(e, h)) && (e.humanBubblePending = !1, e.echoedUserMessage = void 0, this._writeAttachTurnBracket(e)), r.composerDataService.updateComposerDataSetStore(i, v => {
            if (v("conversationState", t), n === "humanBubblesOnly") g !== void 0 && (v("conversationMap", g.conversationMap), v("fullConversationHeadersOnly", g.conversationHeaders));else {
              const b = n === "replay" ? hWh({
                hydrated: p,
                current: h,
                questionIds: c
              }) : p;
              v("conversationMap", b.conversationMap), v("fullConversationHeadersOnly", b.conversationHeaders), v("todos", l.todos);
            }
            u !== void 0 && v("unifiedMode", u);
          }, {
            reason: "host_hydrate",
            hostOwned: "unknown"
          }), n === "replay" && (e.turnStart = gor(l.conversationHeaders), this._writeAttachTurnBracket(e)), !0;
        }
        async _projectEchoedHumanBubble(e) {
          const t = e.echoedUserMessage,
            n = await this._resolveAttachComposerHandle(e),
            i = await this._resolveAdoptionServices();
          if (t === void 0 || !n || !i) return;
          const [{
              ComposerBlobStore: r
            }, {
              createComposerMessageHeaderData: s
            }, {
              buildEagerHumanMessageBubble: o,
              projectSubscriptionEventNotification: a
            }] = await Promise.all([Promise.resolve().then(() => (y8(), UFn)), Promise.resolve().then(() => (If(), Xzi)), Promise.resolve().then(() => (dH(), $5n))]),
            c = t.messageId.trim(),
            l = new r(i.storageService, n.composerId),
            u = await o({
              context: Vh(),
              userMessage: t,
              userServerBubbleId: c,
              shouldSetServerBubbleId: c.length > 0,
              bubbleIdOverride: c.length > 0 ? c : void 0,
              createdAt: new Date().toISOString(),
              eventNotification: a(void 0, t),
              blobStore: {
                getBlob: async (h, p) => {
                  const g = await l.getBlob(h, p);
                  if (!g) throw new Error(`Missing blob while projecting child human bubble for ${e.sessionId}`);
                  return g;
                }
              },
              structuredLogService: i.structuredLogService,
              selectedContextService: i.selectedContextService
            });
          e.humanBubblePending = !1, e.echoedUserMessage = void 0, this._writeAttachTurnBracket(e), i.composerDataService.updateComposerDataSetStore(n, h => {
            const p = n.data.fullConversationHeadersOnly,
              g = fWh({
                conversationMap: n.data.conversationMap,
                conversationHeaders: p
              }, {
                conversationMap: {
                  [u.bubbleId]: u
                },
                conversationHeaders: [s(u)]
              }, $4n(p, e.turnStart) ?? p.length);
            g !== void 0 && (h("conversationMap", g.conversationMap), h("fullConversationHeadersOnly", g.conversationHeaders));
          });
        }
        async _applyInteractionUpdate(e, t) {
          if (!(await this._resolveAttachComposerHandle(e)) || (t.message.case === "userMessageAppended" && t.message.value.userMessage !== void 0 && this._noteUserMessageEcho(e, t.message.value.userMessage), !this._instantiationService)) return;
          await (await this._ensureAttachAdapter(e)).sendUpdate(Vh(), t);
        }
        async _ensureAttachAdapter(e) {
          const t = await this._resolveAttachComposerHandle(e);
          if (!t || !this._instantiationService) throw new Error(`No child composer adapter for session ${e.sessionId}`);
          if (!e.adapter) {
            const {
              AgentResponseAdapter: n
            } = await Promise.resolve().then(() => (lYt(), jOo));
            e.actionManager = new h0t(), e.adapter = new n(this._instantiationService, t, e.actionManager, t.data.chatGenerationUUID);
          }
          return e.adapter;
        }
        _stopAttach(e) {
          this._clearAttachRestart(e);
          const t = this._attaches.get(e);
          t && (this._attaches.delete(e), t.cancelSubscription?.dispose(), t.cancellation.cancel(), t.cancellation.dispose(), this._disposeAttachAdapters(t, "Child attach stopped"));
        }
        _releaseAttachComposerRefs(e) {
          this._disposeAttachAdapters(e), e.composerHandle = void 0;
        }
        async _resolveAttachComposerHandle(e) {
          if (e.composerHandle) return e.composerHandle;
          const t = await this._resolveAdoptionServices();
          if (!t) return;
          const n = t.composerDataService.getHandleIfLoaded(e.sessionId) ?? (await t.composerDataService.getComposerHandleById(e.sessionId));
          if (!(!n || this._attaches.get(e.sessionId) !== e)) return e.composerHandle = n, n;
        }
        _disposeAttachAdapters(e, t) {
          try {
            t !== void 0 && e.actionManager?.abort(t), Mk(e.adapter, e.actionManager);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to dispose child attach adapters for ${e.sessionId}`, n);
          }
          e.adapter = void 0, e.actionManager = void 0;
        }
        waitForStopAllForTest() {
          return this._stopAllInFlight ?? Promise.resolve();
        }
        hasDiscoveryWatchForTest() {
          return this._discoveryWatch !== void 0;
        }
        suppressDiscoveryForTest() {
          this._discoveryDesired = !1, this._stopDiscoveryWatch();
        }
        hasAttachForTest(e) {
          return this._attaches.has(e);
        }
        getAttachRestartAttemptsForTest(e) {
          return this._attachRestartAttempts.get(e) ?? 0;
        }
        getAttachResumeCursorForTest(e) {
          return this._attachResumeCursor.get(e);
        }
        isHumanBubblePendingForTest(e) {
          return this._attaches.get(e)?.humanBubblePending === !0;
        }
        isAttachTurnActiveForTest(e) {
          return this._attachTurnBracket.get(e)?.turnActive === !0 || this._attaches.get(e)?.turnActive === !0;
        }
        scheduleAttachRestartForTest(e, t = 0) {
          return this._attachRestartAttempts.set(e, t), this._scheduleAttachRestart(e);
        }
        isAttachTurnSettledForTest(e) {
          return this._attachTurnBracket.get(e)?.blockInteractionBeginUntilTurnStarted === !0 || this._attaches.get(e)?.blockInteractionBeginUntilTurnStarted === !0;
        }
        upsertChildForTest(e) {
          this._children.set(e.sessionId, e);
        }
        setAttachTurnBracketForTest(e, t) {
          this._attachTurnBracket.set(e, t);
        }
        setAttachAdapterForTest(e, t, n) {
          const i = this._attaches.get(e);
          return i ? (i.adapter = t, i.actionManager = n, !0) : !1;
        }