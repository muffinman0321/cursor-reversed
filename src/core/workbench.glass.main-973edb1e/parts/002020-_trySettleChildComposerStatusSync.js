_trySettleChildComposerStatusSync(t, e) {
          const n = this._adoptionServices;
          if (!n) return;
          const i = e ?? n.composerDataService.getHandleIfLoaded(t);
          i && this._writeChildComposerSettledStatus(i, n);
        }
        async _resolveChildComposerHandleForSettle(t, e, n) {
          if (await this._resolveAdoptionServices(), !n?.allowWhenDisposed && this._disposed) return;
          const i = this._adoptionServices;
          if (!i) return;
          const r = e ?? i.composerDataService.getHandleIfLoaded(t);
          if (r) return r;
          const s = await i.composerDataService.getComposerHandleById(t);
          if (!(!n?.allowWhenDisposed && this._disposed)) return s ?? void 0;
        }
        _writeChildComposerSettledStatus(t, e) {
          e.composerDataService.updateComposerDataSetStore(t, n => {
            n("status", "none"), n("generatingBubbleIds", []);
          });
        }
        async _forceSettleChildComposerStatusAsync(t, e) {
          const n = await this._resolveChildComposerHandleForSettle(t, e, {
            allowWhenDisposed: !0
          });
          if (!n) return;
          const i = this._adoptionServices;
          i && this._writeChildComposerSettledStatus(n, i);
        }
        async _settleChildComposerStatusIfIdle(t) {
          if (!this._shouldSettleChildComposerStatusIfIdle(t)) return;
          const e = await this._resolveChildComposerHandleForSettle(t);
          if (!this._shouldSettleChildComposerStatusIfIdle(t) || !e) return;
          const n = this._adoptionServices;
          n && this._writeChildComposerSettledStatus(e, n);
        }
        _upsertTrayRow(t) {
          if (!this._backgroundWorkService) return;
          const e = this._backgroundWorkService.backgroundWorkItems.value.find(i => i.kind === "subagent" && (i.id === t.sessionId || i.subagentComposerId === t.sessionId))?.startTimeMs,
            n = this._adoptionServices?.composerDataService.getHandleIfLoaded(t.sessionId)?.data.name?.trim() || "Background subagent";
          this._backgroundWorkService.upsertSubagentWork({
            id: t.sessionId,
            kind: "subagent",
            composerId: t.parentSessionId,
            subagentComposerId: t.sessionId,
            title: n,
            startTimeMs: e ?? Date.now()
          });
        }
        _ensureAttach(t, e) {
          if (this._ensureInteractionMirror(t.sessionId), this._attaches.has(t.sessionId) || this._disposed || this._stoppingAll) {
            const c = this._attaches.get(t.sessionId);
            c?.turnActive && e && !c.composerHandle && (c.composerHandle = e);
            return;
          }
          const n = new Al(),
            i = this._attachResumeCursor.get(t.sessionId) ?? 0n,
            r = this._attachTurnBracket.get(t.sessionId),
            s = r?.turnActive ?? !1,
            o = {
              sessionId: t.sessionId,
              cancellation: n,
              cancelSubscription: void 0,
              adapter: void 0,
              actionManager: void 0,
              composerHandle: s ? e : void 0,
              lastAppliedEventId: i,
              hydrateQueue: Promise.resolve(),
              turnActive: s,
              blockInteractionBeginUntilTurnStarted: r?.blockInteractionBeginUntilTurnStarted ?? !1,
              humanBubblePending: r?.echoedUserMessage !== void 0,
              echoedUserMessage: r?.echoedUserMessage,
              turnStart: r?.turnStart
            };
          this._attaches.set(t.sessionId, o), this._attachRestartTimers.deleteAndDispose(t.sessionId), o.turnActive && this._resolveAdoptionServices().then(() => {
            this._attaches.get(t.sessionId) !== o || !o.turnActive || this._beginChildAttachTurn(o);
          });
          const a = new Qze({
              sessionId: t.sessionId,
              lastEventId: i
            }).toBinary(),
            l = this._providerService.attachSession(a)[Symbol.asyncIterator]();
          o.cancelSubscription = n.token.onCancellationRequested(() => {
            l.return?.();
          }), (async () => {
            let c = !1;
            try {
              for (; !n.token.isCancellationRequested && !this._disposed;) {
                const u = await l.next();
                if (u.done) {
                  c = !n.token.isCancellationRequested && !this._disposed;
                  break;
                }
                if (this._disposed || n.token.isCancellationRequested) break;
                const d = q4e.fromBinary(u.value),
                  h = this._attaches.get(t.sessionId);
                if (!h || h.cancellation !== n) break;
                this._attachRestartAttempts.delete(t.sessionId);
                try {
                  await this._handleAttachEvent(h, d), h.lastAppliedEventId = d.eventId, this._attachResumeCursor.set(t.sessionId, d.eventId), this._releaseHydrationWaiters(t.sessionId, d.eventId), h.turnActive || this._releaseAttachComposerRefs(h);
                } catch (p) {
                  this._logService.warn(`[AgentHostChildSessionMirror] attach event handling failed for ${t.sessionId}`, p), c = !0;
                  break;
                }
              }
            } catch (u) {
              !n.token.isCancellationRequested && !this._disposed && (this._logService.warn(`[AgentHostChildSessionMirror] attachSession failed for ${t.sessionId}`, u), c = !0);
            } finally {
              o.cancelSubscription?.dispose(), o.cancelSubscription = void 0, await l.return?.(), this._disposeAttachAdapters(o), n.dispose(), o.turnActive && !c && (await this._resolveAdoptionServices(), this._endChildAttachTurn(o)), this._attaches.get(t.sessionId)?.cancellation === o.cancellation && (this._attaches.delete(t.sessionId), c && this._children.has(t.sessionId) && !this._disposed && this._scheduleAttachRestart(t.sessionId));
            }
          })();
        }
        _scheduleAttachRestart(t) {
          if (this._disposed || this._attaches.has(t) || !this._children.has(t) || this._attachRestartTimers.has(t)) return;
          const e = (this._attachRestartAttempts.get(t) ?? 0) + 1;
          if (this._attachRestartAttempts.set(t, e), e > 5) return this._logService.warn(`[AgentHostChildSessionMirror] giving up attachSession restart for ${t} after 5 attempts`), this._attachRestartAttempts.delete(t), this._onAttachRestartExhausted(t);
          const n = Math.min(250 * 2 ** (e - 1), 4e3);
          this._attachRestartTimers.set(t, $l(() => {
            if (this._attachRestartTimers.deleteAndDispose(t), this._disposed || this._attaches.has(t) || !this._children.has(t)) return;
            const i = this._children.get(t);
            i && this._restartAttach(i);
          }, n));
        }
        async _onAttachRestartExhausted(t) {
          if (this._disposed) return;
          await this._resolveAdoptionServices();
          const e = this._attaches.get(t);
          if (e) {
            this._endChildAttachTurn(e), await this._forceSettleChildComposerStatusAsync(t);
            return;
          }
          this._attachTurnBracket.set(t, {
            turnActive: !1,
            blockInteractionBeginUntilTurnStarted: !0
          }), await this._forceSettleChildComposerStatusAsync(t), this._backgroundWorkService?.clearSubagentWork(t);
        }
        async _restartAttach(t) {
          if (this._disposed || this._attaches.has(t.sessionId) || !this._children.has(t.sessionId)) return;
          const e = await this._resolveAdoptionServices(),
            n = this._attachTurnBracket.get(t.sessionId)?.turnActive === !0,
            i = e && n ? e.composerDataService.getHandleIfLoaded(t.sessionId) ?? (await e.composerDataService.getComposerHandleById(t.sessionId)) : void 0;
          this._ensureAttach(t, i);
        }
        _clearAttachRestart(t) {
          this._attachRestartTimers.deleteAndDispose(t), this._attachRestartAttempts.delete(t);
        }
        async _handleAttachEvent(t, e) {
          switch (e.event.case) {
            case "conversationState":
              {
                const n = e.event.value;
                await this._enqueueHydrate(t, async () => {
                  if (t.turnActive && t.adapter !== void 0) {
                    if (t.humanBubblePending && !(await this._applyConversationState(t, n, "humanBubblesOnly")) && t.humanBubblePending) try {
                      await this._projectEchoedHumanBubble(t);
                    } catch (r) {
                      this._logService.warn(`[AgentHostChildSessionMirror] failed to project echoed human bubble for ${t.sessionId}`, r);
                    }
                    await this._storeConversationState(t, n);
                    return;
                  }
                  await this._applyConversationState(t, n);
                });
                break;
              }
            case "interactionUpdate":
              {
                const n = e.event.value;
                if (await this._enqueueHydrate(t, async () => {
                  await this._applyInteractionUpdate(t, n);
                }), !t.turnActive && !t.blockInteractionBeginUntilTurnStarted) await this._resolveAdoptionServices(), this._beginChildAttachTurn(t);else if (t.turnActive) {
                  const i = this._children.get(t.sessionId);
                  i && this._upsertTrayRow(i);
                }
                break;
              }
            case "turnInteractionsSuperseded":
              {
                const n = e.event.value.continuation;
                switch (n.case) {
                  case "replayActionFromState":
                  case "resumeFromCheckpoint":
                    await this._enqueueHydrate(t, async () => {
                      try {
                        await this._applyConversationState(t, n.value, n.case === "replayActionFromState" ? "replay" : "rebuild");
                      } finally {
                        await this._clearGeneratingBubbleIds(t);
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
                await this._resolveAdoptionServices(), await this._resolveAttachComposerHandle(t), this._beginChildAttachTurn(t, e.event.value.turnId, "turnStarted");
                break;
              }
            case "turnSettled":
              {
                await this._resolveAdoptionServices(), t.humanBubblePending && (await this._enqueueHydrate(t, async () => {
                  await this._projectEchoedHumanBubble(t);
                })), this._endChildAttachTurn(t), this._stampParentTaskBubbleFromSettledTurn(t.sessionId, e.event.value);
                break;
              }
            case "turnAwaitingInput":
              {
                await this._resolveAdoptionServices(), await this._resolveAttachComposerHandle(t), this._beginChildAttachTurn(t, e.event.value.turnId), this._interactionMirrors.get(t.sessionId)?.mirror.observeSessionEvent(e);
                break;
              }
            case "interactionResolved":
              this._interactionMirrors.get(t.sessionId)?.mirror.observeSessionEvent(e);
              break;
            case "subagentStarted":
            case "backgroundTaskCompleted":
            case void 0:
              break;
            default:
              {
                const n = e.event;
                break;
              }
          }
        }
        async _stampParentTaskBubbleFromSettledTurn(t, e) {
          const n = this._adoptionServices,
            i = this._children.get(t),
            r = i?.parentToolCallId?.trim();
          if (!n || !i || !r) return;
          const s = e.outcome === kle.COMPLETED ? "success" : e.outcome === kle.INTERRUPTED ? "aborted" : e.outcome === kle.FAILED ? "error" : void 0;
          s !== void 0 && (await this._stampParentTaskBubble(n, {
            sessionId: t,
            parentComposerId: i.parentSessionId,
            toolCallId: r,
            status: s,
            error: e.detail
          }));
        }
        async _stampParentTaskBubble(t, e) {
          const n = {
            parentComposerId: e.parentComposerId,
            toolCallId: e.toolCallId,
            status: e.status,
            error: e.error
          };
          if (!t.subagentComposerService.markParentTaskBubbleCompleted(n)) try {
            if (!(await t.composerDataService.getComposerHandleById(e.parentComposerId))) return;
            t.subagentComposerService.markParentTaskBubbleCompleted(n) || this._logService.warn(`[AgentHostChildSessionMirror] parent Task bubble not found while stamping ${e.status} for ${e.sessionId}`);
          } catch (i) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to stamp parent Task bubble for ${e.sessionId}`, i);
          }
        }
        _enqueueHydrate(t, e) {
          const n = t.hydrateQueue.then(e);
          return t.hydrateQueue = n.catch(i => {
            this._logService.warn(`[AgentHostChildSessionMirror] child transcript update failed for ${t.sessionId}`, i);
          }), n;
        }
        async _clearGeneratingBubbleIds(t) {
          const e = await this._resolveAttachComposerHandle(t),
            n = await this._resolveAdoptionServices();
          !e || !n || n.composerDataService.updateComposerDataSetStore(e, i => i("generatingBubbleIds", []));
        }
        _writeAttachTurnBracket(t) {
          this._attachTurnBracket.set(t.sessionId, {
            turnActive: t.turnActive,
            blockInteractionBeginUntilTurnStarted: t.blockInteractionBeginUntilTurnStarted,
            echoedUserMessage: t.echoedUserMessage,
            turnStart: t.turnStart
          });
        }
        _noteUserMessageEcho(t, e) {
          const n = e.messageId.trim();
          n.length > 0 && t.composerHandle?.data.conversationMap[n] !== void 0 || (t.humanBubblePending = !0, t.echoedUserMessage = e, this._writeAttachTurnBracket(t));
        }
        async _storeConversationState(t, e) {
          const n = await this._resolveAttachComposerHandle(t),
            i = await this._resolveAdoptionServices();
          if (!n || !i) return;
          const r = q9f(e.mode, n.data.unifiedMode);
          i.composerDataService.updateComposerDataSetStore(n, s => {
            s("conversationState", e), r !== void 0 && s("unifiedMode", r);
          }, {
            reason: "host_hydrate",
            hostOwned: "unknown"
          });
        }
        async _applyConversationState(t, e, n = "rebuild") {
          const i = await this._resolveAttachComposerHandle(t),
            r = await this._resolveAdoptionServices();
          if (!i || !r || !this._instantiationService) return !1;
          const {
              ComposerBlobStore: s
            } = await Promise.resolve().then(() => (cG(), fTi)),
            {
              populateConversationFromState: o
            } = await Promise.resolve().then(() => (S$(), vxi)),
            a = new s(r.storageService, i.composerId),
            l = n === "replay" ? $9f(i.data.fullConversationHeadersOnly, t.turnStart) : new Set(),
            c = await o({
              instantiationService: this._instantiationService,
              selectedContextService: r.selectedContextService,
              structuredLogService: r.structuredLogService,
              conversationState: e,
              existingConversationMap: i.data.conversationMap,
              existingConversationHeaders: n === "replay" ? i.data.fullConversationHeadersOnly.filter(g => !l.has(g.bubbleId)) : i.data.fullConversationHeadersOnly,
              blobStore: {
                getBlob: async (g, _) => {
                  const b = await a.getBlob(g, _);
                  if (!b) throw new Error(`Missing blob while hydrating child session ${t.sessionId}`);
                  return b;
                }
              },
              shouldSetServerBubbleId: !0
            }, Yp()),
            u = q9f(e.mode, i.data.unifiedMode),
            d = {
              conversationMap: i.data.conversationMap,
              conversationHeaders: i.data.fullConversationHeadersOnly
            },
            h = {
              conversationMap: c.conversationMap,
              conversationHeaders: c.conversationHeaders
            },
            p = n === "humanBubblesOnly" ? z9f(d, h, $2i(d.conversationHeaders, t.turnStart)) : void 0;
          return (n !== "humanBubblesOnly" || Nd0(t, p) || Dd0(t, d)) && (t.humanBubblePending = !1, t.echoedUserMessage = void 0, this._writeAttachTurnBracket(t)), r.composerDataService.updateComposerDataSetStore(i, g => {
            if (g("conversationState", e), n === "humanBubblesOnly") p !== void 0 && (g("conversationMap", p.conversationMap), g("fullConversationHeadersOnly", p.conversationHeaders));else {
              const _ = n === "replay" ? H9f({
                hydrated: h,
                current: d,
                questionIds: l
              }) : h;
              g("conversationMap", _.conversationMap), g("fullConversationHeadersOnly", _.conversationHeaders), g("todos", c.todos);
            }
            u !== void 0 && g("unifiedMode", u);
          }, {
            reason: "host_hydrate",
            hostOwned: "unknown"
          }), n === "replay" && (t.turnStart = bms(c.conversationHeaders), this._writeAttachTurnBracket(t)), !0;
        }
        async _projectEchoedHumanBubble(t) {
          const e = t.echoedUserMessage,
            n = await this._resolveAttachComposerHandle(t),
            i = await this._resolveAdoptionServices();
          if (e === void 0 || !n || !i) return;
          const [{
              ComposerBlobStore: r
            }, {
              createComposerMessageHeaderData: s
            }, {
              buildEagerHumanMessageBubble: o,
              projectSubscriptionEventNotification: a
            }] = await Promise.all([Promise.resolve().then(() => (cG(), fTi)), Promise.resolve().then(() => (Vg(), Pts)), Promise.resolve().then(() => (S$(), vxi))]),
            l = e.messageId.trim(),
            c = new r(i.storageService, n.composerId),
            u = await o({
              context: Yp(),
              userMessage: e,
              userServerBubbleId: l,
              shouldSetServerBubbleId: l.length > 0,
              bubbleIdOverride: l.length > 0 ? l : void 0,
              createdAt: new Date().toISOString(),
              eventNotification: a(void 0, e),
              blobStore: {
                getBlob: async (d, h) => {
                  const p = await c.getBlob(d, h);
                  if (!p) throw new Error(`Missing blob while projecting child human bubble for ${t.sessionId}`);
                  return p;
                }
              },
              structuredLogService: i.structuredLogService,
              selectedContextService: i.selectedContextService
            });
          t.humanBubblePending = !1, t.echoedUserMessage = void 0, this._writeAttachTurnBracket(t), i.composerDataService.updateComposerDataSetStore(n, d => {
            const h = n.data.fullConversationHeadersOnly,
              p = z9f({
                conversationMap: n.data.conversationMap,
                conversationHeaders: h
              }, {
                conversationMap: {
                  [u.bubbleId]: u
                },
                conversationHeaders: [s(u)]
              }, $2i(h, t.turnStart) ?? h.length);
            p !== void 0 && (d("conversationMap", p.conversationMap), d("fullConversationHeadersOnly", p.conversationHeaders));
          });
        }
        async _applyInteractionUpdate(t, e) {
          if (!(await this._resolveAttachComposerHandle(t)) || (e.message.case === "userMessageAppended" && e.message.value.userMessage !== void 0 && this._noteUserMessageEcho(t, e.message.value.userMessage), !this._instantiationService)) return;
          await (await this._ensureAttachAdapter(t)).sendUpdate(Yp(), e);
        }
        async _ensureAttachAdapter(t) {
          const e = await this._resolveAttachComposerHandle(t);
          if (!e || !this._instantiationService) throw new Error(`No child composer adapter for session ${t.sessionId}`);
          if (!t.adapter) {
            const {
              AgentResponseAdapter: n
            } = await Promise.resolve().then(() => (pPn(), tkl));
            t.actionManager = new jzt(), t.adapter = new n(this._instantiationService, e, t.actionManager, e.data.chatGenerationUUID);
          }
          return t.adapter;
        }
        _stopAttach(t) {
          this._clearAttachRestart(t);
          const e = this._attaches.get(t);
          e && (this._attaches.delete(t), e.cancelSubscription?.dispose(), e.cancellation.cancel(), e.cancellation.dispose(), this._disposeAttachAdapters(e, "Child attach stopped"));
        }
        _releaseAttachComposerRefs(t) {
          this._disposeAttachAdapters(t), t.composerHandle = void 0;
        }
        async _resolveAttachComposerHandle(t) {
          if (t.composerHandle) return t.composerHandle;
          const e = await this._resolveAdoptionServices();
          if (!e) return;
          const n = e.composerDataService.getHandleIfLoaded(t.sessionId) ?? (await e.composerDataService.getComposerHandleById(t.sessionId));
          if (!(!n || this._attaches.get(t.sessionId) !== t)) return t.composerHandle = n, n;
        }
        _disposeAttachAdapters(t, e) {
          try {
            e !== void 0 && t.actionManager?.abort(e), x1(t.adapter, t.actionManager);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to dispose child attach adapters for ${t.sessionId}`, n);
          }
          t.adapter = void 0, t.actionManager = void 0;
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
        hasAttachForTest(t) {
          return this._attaches.has(t);
        }
        getAttachRestartAttemptsForTest(t) {
          return this._attachRestartAttempts.get(t) ?? 0;
        }
        getAttachResumeCursorForTest(t) {
          return this._attachResumeCursor.get(t);
        }
        isHumanBubblePendingForTest(t) {
          return this._attaches.get(t)?.humanBubblePending === !0;
        }
        isAttachTurnActiveForTest(t) {
          return this._attachTurnBracket.get(t)?.turnActive === !0 || this._attaches.get(t)?.turnActive === !0;
        }
        scheduleAttachRestartForTest(t, e = 0) {
          return this._attachRestartAttempts.set(t, e), this._scheduleAttachRestart(t);
        }
        isAttachTurnSettledForTest(t) {
          return this._attachTurnBracket.get(t)?.blockInteractionBeginUntilTurnStarted === !0 || this._attaches.get(t)?.blockInteractionBeginUntilTurnStarted === !0;
        }
        upsertChildForTest(t) {
          this._children.set(t.sessionId, t);
        }
        setAttachTurnBracketForTest(t, e) {
          this._attachTurnBracket.set(t, e);
        }
        setAttachAdapterForTest(t, e, n) {
          const i = this._attaches.get(t);
          return i ? (i.adapter = e, i.actionManager = n, !0) : !1;
        }