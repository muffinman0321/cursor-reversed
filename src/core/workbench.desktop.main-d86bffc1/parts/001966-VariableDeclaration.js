var GWh,
  HB_ = W({
    "agentHostRootSessionMirror.js"() {
      "use strict";

      I(), gn(), Lr(), we(), eo(), Vn(), em(), Np(), YD(), ej(), Nu(), N_(), rae(), mor(), pWh(), kOo(), GWh = class {
        constructor(e, t, n, i, r, s = {}) {
          this._providerService = e, this._logService = t, this._lastEventIds = n, this._instantiationService = i, this._options = s, this._store = new We(), this._localExecutions = new Set(), this._remoteSessions = new Set(), this._heldAgents = new Map(), this._attaches = new Map(), this._attachRestartTimers = this._store.add(new fo()), this._attachRestartAttempts = new Map(), this._titleRequestedSessions = new Set(), this._localStops = new Map(), this._surfaceContext = Vh().withCancel(), this._disposed = !1, this._composerServices = r;
        }
        onRemoteSendMessage(e) {
          this._disposed || (this._remoteSessions.add(e), this._localExecutions.has(e) || this._ensureAttach(e));
        }
        markLocalExecution(e) {
          this._localExecutions.add(e);
          const t = this._attaches.get(e);
          t !== void 0 && (t.activeTurnId = void 0), this._releaseAgent(e), this._stopAttach(e);
        }
        unmarkLocalExecution(e) {
          this._localExecutions.delete(e), this._remoteSessions.has(e) && this._ensureAttach(e);
        }
        noteLocalStop(e, t) {
          this._localStops.set(e, t);
        }
        forgetSession(e) {
          this._localExecutions.delete(e), this._remoteSessions.delete(e), this._releaseAgent(e), this._stopAttach(e), this._attachRestartAttempts.delete(e), this._titleRequestedSessions.delete(e), this._localStops.delete(e);
        }
        stopAll() {
          for (const e of [...this._attaches.keys()]) this._stopAttach(e);
          for (const e of [...this._heldAgents.keys()]) this._releaseAgent(e);
          this._attachRestartTimers.clearAndDisposeAll(), this._remoteSessions.clear(), this._attachRestartAttempts.clear(), this._titleRequestedSessions.clear(), this._localStops.clear();
        }
        dispose() {
          this._disposed = !0, this.stopAll(), this._surfaceContext[1](), this._store.dispose();
        }
        hasAttachForTest(e) {
          return this._attaches.has(e);
        }
        setAttachAdapterForTest(e, t) {
          const n = this._attaches.get(e);
          return n ? (n.adapter = t, !0) : !1;
        }
        async _resolveComposerServices() {
          if (this._composerServices) return this._composerServices;
          if (this._instantiationService) return this._composerServicesPromise || (this._composerServicesPromise = (async () => {
            const [{
              IComposerDataService: e
            }, {
              IComposerUtilsService: t
            }] = await Promise.all([Promise.resolve().then(() => (rl(), H3n)), Promise.resolve().then(() => (p9(), vDo))]);
            return this._instantiationService.invokeFunction(n => ({
              composerDataService: n.get(e),
              storageService: n.get(_n),
              selectedContextService: n.get(OZ),
              structuredLogService: n.get(Yh),
              agentRepositoryService: n.get($f),
              composerUtilsService: n.get(t)
            }));
          })().catch(e => {
            this._logService.warn("[AgentHostRootSessionMirror] failed to resolve composer services", e);
          })), this._composerServices = await this._composerServicesPromise, this._composerServices;
        }
        async _resolveComposerChatService(e) {
          if (e.composerChatService) return e.composerChatService;
          if (this._instantiationService) return this._composerChatServicePromise || (this._composerChatServicePromise = (async () => {
            const {
                IComposerChatService: t
              } = await Promise.resolve().then(() => (sae(), fOh)),
              n = this._instantiationService.invokeFunction(i => i.get(t));
            return {
              renameComposerIfNeeded: i => n.renameComposerIfNeeded(i)
            };
          })().catch(t => {
            this._logService.warn("[AgentHostRootSessionMirror] failed to resolve the composer chat service", t);
          })), this._composerChatServicePromise;
        }
        async _ensureAttach(e, t) {
          if (this._disposed || this._localExecutions.has(e) || this._attaches.has(e)) return;
          let n;
          try {
            const c = await this._resolveComposerServices();
            n = c ? c.composerDataService.getHandleIfLoaded(e) ?? (await c.composerDataService.getComposerHandleById(e)) : void 0;
          } catch (c) {
            this._logService.warn(`[AgentHostRootSessionMirror] composer lookup failed for ${e}`, c);
            return;
          }
          if (this._disposed || this._localExecutions.has(e) || this._attaches.has(e)) return;
          const i = new So(),
            r = {
              sessionId: e,
              cancellation: i,
              cancelSubscription: void 0,
              adapter: void 0,
              actionManager: void 0,
              composerHandle: n,
              activeTurnId: t?.activeTurnId,
              humanBubblePending: t?.echoedUserMessage !== void 0,
              echoedUserMessage: t?.echoedUserMessage,
              turnStart: t?.turnStart,
              pendingSurfaceQueries: 0
            };
          this._attaches.set(e, r), this._attachRestartTimers.deleteAndDispose(e), t !== void 0 && this._bindInteractionSurface(e);
          const s = this._lastEventIds.get(e),
            o = new y$e({
              sessionId: e,
              ...(s === void 0 ? {} : {
                lastEventId: s
              })
            }).toBinary(),
            a = this._providerService.attachSession(o)[Symbol.asyncIterator]();
          r.cancelSubscription = i.token.onCancellationRequested(() => {
            a.return?.();
          }), (async () => {
            let c = !1;
            try {
              for (; !i.token.isCancellationRequested && !this._disposed;) {
                const l = await a.next();
                if (this._disposed || i.token.isCancellationRequested) break;
                if (l.done) {
                  c = !0;
                  break;
                }
                const u = wEe.fromBinary(l.value),
                  h = this._attaches.get(e);
                if (!h || h.cancellation !== i) break;
                this._attachRestartAttempts.delete(e);
                try {
                  await this._handleAttachEvent(h, u), this._lastEventIds.set(e, u.eventId);
                } catch (p) {
                  this._logService.warn(`[AgentHostRootSessionMirror] attach event handling failed for ${e}`, p), c = !0;
                  break;
                }
              }
            } catch (l) {
              !i.token.isCancellationRequested && !this._disposed && (this._logService.warn(`[AgentHostRootSessionMirror] attachSession failed for ${e}`, l), c = !0);
            } finally {
              r.cancelSubscription?.dispose(), r.cancelSubscription = void 0, await a.return?.(), this._disposeAttachAdapters(r), i.dispose();
              let l = !1;
              this._attaches.get(e)?.cancellation === r.cancellation && (this._attaches.delete(e), l = c && !this._disposed && !this._localExecutions.has(e), l && this._scheduleAttachRestart(e, r.activeTurnId === void 0 ? void 0 : {
                activeTurnId: r.activeTurnId,
                echoedUserMessage: r.echoedUserMessage,
                turnStart: r.turnStart
              })), !l && r.activeTurnId !== void 0 && (await this._endTurn(r));
            }
          })();
        }
        _scheduleAttachRestart(e, t) {
          if (this._attachRestartTimers.has(e)) return;
          const n = (this._attachRestartAttempts.get(e) ?? 0) + 1;
          if (this._attachRestartAttempts.set(e, n), n > 5) {
            this._logService.warn(`[AgentHostRootSessionMirror] giving up attachSession restart for ${e} after 5 attempts`), this._attachRestartAttempts.delete(e), this._remoteSessions.delete(e), t !== void 0 && this._settleComposer(e, void 0, void 0), this._releaseAgent(e);
            return;
          }
          const i = Math.min(250 * 2 ** (n - 1), 4e3);
          this._attachRestartTimers.set(e, nl(() => {
            this._attachRestartTimers.deleteAndDispose(e), this._ensureAttach(e, t);
          }, i));
        }
        async _handleAttachEvent(e, t) {
          switch (t.event.case) {
            case "conversationState":
              if (e.activeTurnId !== void 0 && (e.adapter !== void 0 || e.pendingSurfaceQueries > 0)) {
                if (e.humanBubblePending) {
                  await this._applyConversationState(e, t.event.value, "humanBubblesOnly");
                  break;
                }
                await this._storeConversationState(e, t.event.value);
                break;
              }
              await this._applyConversationState(e, t.event.value);
              break;
            case "interactionUpdate":
              await this._applyInteractionUpdate(e, t.event.value);
              break;
            case "turnStarted":
            case "turnAwaitingInput":
              {
                const n = t.event.value.turnId;
                e.activeTurnId !== n && (await this._beginTurn(e, n, t.event.case === "turnStarted" ? "turnStarted" : "midTurn")), t.event.case === "turnAwaitingInput" && this._options.interactionMirrors?.get(e.sessionId)?.observeSessionEvent(t);
                break;
              }
            case "interactionResolved":
              this._options.interactionMirrors?.get(e.sessionId)?.observeSessionEvent(t);
              break;
            case "turnSettled":
              e.activeTurnId === t.event.value.turnId && (await this._endTurn(e, t.event.value));
              break;
            case "turnInteractionsSuperseded":
              {
                const n = t.event.value.continuation;
                if (n.case === void 0) break;
                try {
                  await this._applyConversationState(e, n.value, n.case === "replayActionFromState" ? "replay" : "rebuild");
                } finally {
                  await this._clearGeneratingBubbleIds(e);
                }
                break;
              }
            case "subagentStarted":
              {
                const n = t.event.value;
                this._options.onSubagentStarted?.({
                  parentSessionId: e.sessionId,
                  childSessionId: n.childSessionId,
                  parentToolCallId: n.parentToolCallId,
                  rootSessionId: n.rootSessionId,
                  turnId: n.turnId
                });
                break;
              }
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
        _attachSuperseded(e) {
          return this._localExecutions.has(e.sessionId) || e.cancellation.token.isCancellationRequested;
        }
        async _beginTurn(e, t, n) {
          e.activeTurnId = t, e.turnStart = void 0;
          const i = await this._resolveComposerServices();
          !e.composerHandle || !i || this._attachSuperseded(e) || (n === "turnStarted" && (e.turnStart = gor(e.composerHandle.data.fullConversationHeadersOnly)), this._holdAgent(e.sessionId, i), i.composerDataService.updateComposerDataSetStore(e.composerHandle, r => {
            t && r("latestChatGenerationUUID", t), r("status", "generating"), r("chatGenerationUUID", t || zn()), r("submitErrorDetails", void 0), r("abortReason", void 0), r("lastUpdatedAt", Date.now());
          }), this._disposeAttachAdapters(e), this._bindInteractionSurface(e.sessionId));
        }
        _bindInteractionSurface(e) {
          const t = this._options.interactionMirrors;
          if (t === void 0 || typeof this._providerService.watchSessionInteractions != "function") return;
          let n = t.get(e);
          if (n === void 0) {
            const i = new por(e, this._providerService, this._logService, () => {
              t.get(e) === i && t.delete(e);
            });
            n = i, t.set(e, i);
          }
          try {
            n.bindSurface({
              ctx: this._surfaceContext[0],
              interactionListener: {
                query: (i, r) => this._queryInteractionSurface(e, s => s.query(i, r)),
                answerHostQuestion: (i, r) => this._queryInteractionSurface(e, s => s.answerHostQuestion?.(i, r) ?? Promise.reject(new Error("This composer cannot show a Host question")))
              },
              onSurfaceFailure: "leavePending"
            });
          } catch (i) {
            this._logService.warn(`[AgentHostRootSessionMirror] failed to bind the interaction surface for ${e}`, i);
          }
        }
        async _queryInteractionSurface(e, t) {
          const n = this._attaches.get(e);
          if (n === void 0) throw new Error(`[AgentHostRootSessionMirror] no composer surface for a Host interaction on ${e}`);
          n.pendingSurfaceQueries += 1;
          try {
            return await this._answerInteractionQuery(n, t);
          } finally {
            n.pendingSurfaceQueries -= 1;
          }
        }
        async _answerInteractionQuery(e, t) {
          const n = await this._resolveComposerServices(),
            i = e.composerHandle;
          if (i === void 0 || n === void 0) throw new Error(`[AgentHostRootSessionMirror] no composer surface for a Host interaction on ${e.sessionId}`);
          await n.composerUtilsService?.ensureCapabilitiesAreLoaded(i);
          const r = await this._ensureAttachAdapter(e);
          if (r === void 0) throw new Error(`[AgentHostRootSessionMirror] the attach for ${e.sessionId} ended before its interaction was answered`);
          const s = await t(r);
          if (e.adapter !== r) throw new Error(`[AgentHostRootSessionMirror] the adapter answering a Host interaction on ${e.sessionId} was torn down while the question waited`);
          return s;
        }
        async _endTurn(e, t) {
          e.activeTurnId = void 0, this._disposeAttachAdapters(e), t !== void 0 && e.humanBubblePending && (await this._projectEchoedHumanBubble(e)), await this._settleComposer(e.sessionId, e.composerHandle, t), this._releaseAgent(e.sessionId);
        }
        async _projectEchoedHumanBubble(e) {
          const t = e.echoedUserMessage,
            n = e.composerHandle,
            i = await this._resolveComposerServices();
          if (t === void 0 || !n || !i || this._attachSuperseded(e)) return;
          const [{
            ComposerBlobStore: r
          }, {
            createComposerMessageHeaderData: s
          }, {
            buildEagerHumanMessageBubble: o,
            projectSubscriptionEventNotification: a
          }, {
            createHostThenMirrorBlobStore: c
          }] = await Promise.all([Promise.resolve().then(() => (y8(), UFn)), Promise.resolve().then(() => (If(), Xzi)), Promise.resolve().then(() => (dH(), $5n)), Promise.resolve().then(() => (oYt(), TOo))]);
          if (this._attachSuperseded(e)) return;
          const l = t.messageId.trim(),
            u = await o({
              context: Vh(),
              userMessage: t,
              userServerBubbleId: l,
              shouldSetServerBubbleId: l.length > 0,
              bubbleIdOverride: l.length > 0 ? l : void 0,
              createdAt: new Date().toISOString(),
              eventNotification: a(void 0, t),
              blobStore: c(e.sessionId, this._providerService, new r(i.storageService, n.composerId)),
              structuredLogService: i.structuredLogService,
              selectedContextService: i.selectedContextService
            });
          this._attachSuperseded(e) || (e.humanBubblePending = !1, e.echoedUserMessage = void 0, i.composerDataService.updateComposerDataSetStore(n, h => {
            const p = n.data.fullConversationHeadersOnly,
              g = WWh({
                conversationMap: n.data.conversationMap,
                conversationHeaders: p
              }, {
                conversationMap: {
                  [u.bubbleId]: u
                },
                conversationHeaders: [s(u)]
              }, $4n(p, e.turnStart) ?? p.length);
            g !== void 0 && (h("conversationMap", g.conversationMap), h("fullConversationHeadersOnly", g.conversationHeaders));
          }));
        }
        _holdAgent(e, t) {
          if (this._heldAgents.has(e)) return;
          const n = t.agentRepositoryService.loadAgent(e).then(i => {
            if (this._heldAgents.get(e) !== n) {
              i.dispose();
              return;
            }
            return i;
          }, i => {
            this._logService.warn(`[AgentHostRootSessionMirror] could not load agent ${e} for a projected turn`, i);
          });
          this._heldAgents.set(e, n);
        }
        _releaseAgent(e) {
          const t = this._heldAgents.get(e);
          t !== void 0 && (this._heldAgents.delete(e), t.then(n => n?.dispose()));
        }
        async _settleComposer(e, t, n) {
          const i = await this._resolveComposerServices(),
            r = t ?? i?.composerDataService.getHandleIfLoaded(e);
          if (!r || !i || this._localExecutions.has(e)) return;
          const s = n !== void 0 && this._localStops.get(e) === n.turnId;
          s && this._localStops.delete(e);
          const {
            status: o,
            abortReason: a
          } = $B_(n, s);
          i.composerDataService.updateComposerDataSetStore(r, c => {
            c("status", o), c("generatingBubbleIds", []), n !== void 0 && c("chatGenerationUUID", void 0), a !== void 0 && c("abortReason", a), n !== void 0 && n.outcome === jZ.FAILED && c("submitErrorDetails", UB_(n));
          });
        }
        async _clearGeneratingBubbleIds(e) {
          const t = await this._resolveComposerServices();
          !e.composerHandle || !t || this._attachSuperseded(e) || t.composerDataService.updateComposerDataSetStore(e.composerHandle, n => n("generatingBubbleIds", []));
        }
        async _applyConversationState(e, t, n = "rebuild") {
          const i = e.composerHandle,
            r = await this._resolveComposerServices();
          if (!i || !r || !this._instantiationService || this._attachSuperseded(e)) return;
          const {
              ComposerBlobStore: s
            } = await Promise.resolve().then(() => (y8(), UFn)),
            {
              populateConversationFromState: o
            } = await Promise.resolve().then(() => (dH(), $5n)),
            {
              createHostThenMirrorBlobStore: a
            } = await Promise.resolve().then(() => (oYt(), TOo)),
            {
              keyHydratedConversation: c
            } = await Promise.resolve().then(() => (W4n(), IWh)),
            {
              composerClientRowKeying: l
            } = await Promise.resolve().then(() => (sYt(), LWh)),
            {
              turnKeyOfEntryId: u
            } = await Promise.resolve().then(() => (Vnt(), Zmh));
          if (this._attachSuperseded(e)) return;
          const h = i.data.fullConversationHeadersOnly,
            p = n === "replay" ? dWh(h, e.turnStart) : new Set(),
            g = await o({
              instantiationService: this._instantiationService,
              selectedContextService: r.selectedContextService,
              structuredLogService: r.structuredLogService,
              conversationState: t,
              existingConversationMap: i.data.conversationMap,
              existingConversationHeaders: n === "replay" ? h.filter(b => !p.has(b.bubbleId)) : h,
              blobStore: a(e.sessionId, this._providerService, new s(r.storageService, i.composerId)),
              shouldSetServerBubbleId: !0
            }, Vh()),
            f = l(this._instantiationService, i.composerId),
            v = f === void 0 ? g : c(g, f.hints, f.turnKeys);
          this._attachSuperseded(e) || (e.humanBubblePending = !1, e.echoedUserMessage = void 0, r.composerDataService.updateComposerDataSetStore(i, b => {
            if (b("conversationState", t), n === "humanBubblesOnly") {
              const w = i.data.fullConversationHeadersOnly,
                E = WWh({
                  conversationMap: i.data.conversationMap,
                  conversationHeaders: w
                }, v, $4n(w, e.turnStart), {
                  unkeyedHeaders: g.conversationHeaders,
                  turnKeyOf: u
                });
              E !== void 0 && (b("conversationMap", E.conversationMap), b("fullConversationHeadersOnly", E.conversationHeaders));
              return;
            }
            const y = n === "replay" ? hWh({
              hydrated: v,
              current: {
                conversationMap: i.data.conversationMap,
                conversationHeaders: i.data.fullConversationHeadersOnly
              },
              questionIds: p
            }) : v;
            b("conversationMap", y.conversationMap), b("fullConversationHeadersOnly", y.conversationHeaders), b("todos", v.todos);
          }, {
            reason: "host_hydrate",
            hostOwned: "unknown"
          }), n === "replay" && (e.turnStart = gor(v.conversationHeaders)), this._requestTitleForProjectedExchange(e.sessionId, r, i, v.conversationHeaders));
        }
        _requestTitleForProjectedExchange(e, t, n, i) {
          this._titleRequestedSessions.has(e) || i.some(r => r.type === kr.HUMAN) && (this._titleRequestedSessions.add(e), this._resolveComposerChatService(t).then(r => r?.renameComposerIfNeeded(n)).catch(r => {
            this._logService.warn(`[AgentHostRootSessionMirror] failed to title the chat for ${e}`, r);
          }));
        }
        async _storeConversationState(e, t) {
          const n = await this._resolveComposerServices();
          !e.composerHandle || !n || this._attachSuperseded(e) || n.composerDataService.updateComposerDataSetStore(e.composerHandle, i => i("conversationState", t), {
            reason: "host_hydrate",
            hostOwned: "unknown"
          });
        }
        async _applyInteractionUpdate(e, t) {
          t.message.case === "userMessageAppended" && t.message.value.userMessage !== void 0 && this._noteUserMessageEcho(e, t.message.value.userMessage);
          const n = await this._ensureAttachAdapter(e);
          n !== void 0 && (await n.sendUpdate(Vh(), t));
        }
        _noteUserMessageEcho(e, t) {
          const n = t.messageId.trim();
          n.length > 0 && e.composerHandle?.data.conversationMap[n] !== void 0 || (e.humanBubblePending = !0, e.echoedUserMessage = t);
        }
        async _ensureAttachAdapter(e) {
          const t = e.composerHandle;
          if (!t || !this._instantiationService) return;
          if (e.adapter) return e.adapter;
          const {
            AgentResponseAdapter: n
          } = await Promise.resolve().then(() => (lYt(), jOo));
          if (!this._attachSuperseded(e)) return e.adapter || (e.actionManager = new h0t(), e.adapter = new n(this._instantiationService, t, e.actionManager, t.data.chatGenerationUUID)), e.adapter;
        }
        _stopAttach(e) {
          this._attachRestartTimers.deleteAndDispose(e);
          const t = this._attaches.get(e);
          t && (this._attaches.delete(e), t.cancellation.cancel(), t.cancelSubscription?.dispose(), t.cancellation.dispose(), this._disposeAttachAdapters(t));
        }
        _disposeAttachAdapters(e) {
          try {
            Mk(e.adapter, e.actionManager);
          } catch (t) {
            this._logService.warn(`[AgentHostRootSessionMirror] failed to dispose attach adapters for ${e.sessionId}`, t);
          }
          e.adapter = void 0, e.actionManager = void 0;
        }
      };
    }
  });
function WB_(e) {
  const t = new Headers();
  return e.serverRegion !== void 0 && t.set("x-cursor-server-region", e.serverRegion), e.transportMode !== void 0 && t.set("x-cursor-agent-transport-mode", e.transportMode), t;
}
function GB_(e) {
  if (e !== void 0) return {
    errorClass: e.errorClass,
    connectCode: e.connectCode,
    connectCodeName: e.connectCodeName,
    errorCode: e.errorCode,
    countAsServerError: e.countAsServerError,
    countAsTransportError: e.countAsTransportError,
    stallAborted: e.stallAborted,
    transportFailureKind: Ulh(e.transportFailureKind) ? e.transportFailureKind : void 0,
    transportMode: e.transportMode,
    loop: nuh(e.loop) ? e.loop : void 0,
    originatingRequestId: e.originatingRequestId,
    attemptRequestId: e.attemptRequestId,
    endpointUrl: e.endpointUrl
  };
}
function jB_(e) {
  const t = KWh.get(e.outcome);
  if (t !== void 0) return {
    requestId: e.requestId,
    attempt: e.attempt,
    requestIndex: e.requestIndex,
    sentAtEpochMs: e.sentAtEpochMs,
    ttfbMs: e.ttfbMs,
    firstEventMs: e.firstEventMs,
    firstContentMs: e.firstContentMs,
    streamMs: e.streamMs,
    totalMs: e.totalMs,
    httpStatus: e.httpStatus,
    outputTokens: e.outputTokens,
    outputTokensPerSecond: e.outputTokensPerSecond,
    gatewayRequestId: e.gatewayRequestId,
    modelId: e.modelId,
    outcome: t,
    errorName: e.errorName
  };
}
function VB_(e, t) {
  return e.catch(() => {}), new Promise((n, i) => {
    const r = () => i(new vb("Cancelled while waiting for the agent host lifecycle watch."));
    if (t.aborted) {
      r();
      return;
    }
    t.addEventListener("abort", r, {
      once: !0
    }), e.then(s => {
      t.removeEventListener("abort", r), n(s);
    }, s => {
      t.removeEventListener("abort", r), i(s);
    });
  });
}
var jWh,
  VWh,
  qWh,
  zWh,
  KWh,
  qB_ = W({
    "agentHostSessionTurnLifecycleWatches.js"() {
      "use strict";

      I(), iH(), ej(), gn(), Lr(), jWh = 2e3, VWh = class {
        constructor(e, t = jWh) {
          this._provider = e, this._finishedWaitMs = t, this._watches = new Map();
        }
        forgetSession(e) {
          this._disposeSession(e);
        }
        disposeAll() {
          for (const e of [...this._watches.keys()]) this._disposeSession(e);
        }
        beginReady(e, t) {
          return this.begin(e, t).lifecycleReadyPromise;
        }
        begin(e, t) {
          const n = this._watches.get(e);
          if (n?.isReusable === !0) return {
            lifecycleReadyPromise: Promise.resolve(0)
          };
          n !== void 0 && this._disposeSession(e);
          const i = this._provider.watchSessionTurnLifecycle(new Urr({
              sessionId: e
            }).toBinary())[Symbol.asyncIterator](),
            r = new zWh(i);
          this._watches.set(e, r);
          const s = performance.now();
          return {
            lifecycleReadyPromise: (async () => {
              let a;
              try {
                const c = await VB_(r.next(), t);
                if (c === void 0) throw new vb("Cancelled while waiting for the agent host lifecycle watch to become ready.");
                a = c;
              } catch (c) {
                throw this._disposeSession(e), c;
              }
              if (a.done || $rr.fromBinary(a.value).event.case !== "ready") throw this._disposeSession(e), new Error("[AgentHostService] Agent host lifecycle watch ended before it became ready");
              return r.ready = !0, performance.now() - s;
            })()
          };
        }
        bindExecution(e) {
          return new qWh(() => this._watches.get(e.sessionId), () => this._disposeSession(e.sessionId), e.runOptions, e.delivery, e.getPreSendTimings, this._finishedWaitMs);
        }
        _disposeSession(e) {
          const t = this._watches.get(e);
          t !== void 0 && (this._watches.delete(e), t.dispose());
        }
      }, qWh = class {
        constructor(e, t, n, i, r, s) {
          this._getWatch = e, this._disposeWatch = t, this._originalRunOptions = n, this._delivery = i, this._getPreSendTimings = r, this._finishedWaitMs = s, this._finishedTurnIds = new Set(), this._finishedWaiters = new Map(), this._pendingEventsByTurnId = new Map(), this._cancellation = new So(), this._networkPhaseStartDeferred = !1, this.runOptions = {
            ...n,
            onNetworkPhaseStart: () => this.deliverFirstNetworkPhase()
          };
        }
        deliverFirstNetworkPhase() {
          if (this._delivery.networkPhaseDelivered) return;
          const e = this._getPreSendTimings();
          if (e.sendActionResolvedAt === void 0) {
            this._networkPhaseStartDeferred = !0;
            return;
          }
          this._delivery.networkPhaseDelivered = !0, this._originalRunOptions.onPreSendTimings?.({
            bridgeWaitMs: e.bridgeWaitMs,
            ensureSessionMs: e.ensureSessionMs,
            lifecycleReadyMs: e.lifecycleReadyMs,
            sendActionMs: e.sendActionMs,
            acceptToNetworkMs: Math.max(0, performance.now() - e.sendActionResolvedAt),
            requestContextByteSnapshot: e.requestContextByteSnapshot
          }), this._originalRunOptions.onNetworkPhaseStart?.();
        }
        flushDeferredNetworkPhase() {
          this._networkPhaseStartDeferred && this.deliverFirstNetworkPhase();
        }
        startPump(e) {
          const t = this._getWatch();
          return t === void 0 ? Promise.resolve() : (this._pump = this._consume(t, e).finally(() => {
            for (const n of this._finishedWaiters.values()) n();
            this._finishedWaiters.clear();
          }), this._pump);
        }
        get pump() {
          return this._pump;
        }
        async waitForFinished(e) {
          if (this._pump === void 0 || this._finishedTurnIds.has(e) || this._getWatch()?.finishedTurnIds.has(e)) return;
          let t;
          const n = new Promise(r => {
            t = r;
          });
          this._finishedWaiters.set(e, t);
          const i = $l(this._finishedWaitMs);
          try {
            await Promise.race([n, this._pump.then(() => {}, () => {}), i]);
          } finally {
            i.cancel(), this._finishedWaiters.get(e) === t && this._finishedWaiters.delete(e);
          }
        }
        flushPending(e) {
          const t = this._pendingEventsByTurnId.get(e);
          this._pendingEventsByTurnId.delete(e);
          for (const n of t ?? []) this._dispatch(n);
        }
        cancel() {
          this._cancellation.cancel();
        }
        dispose() {
          this.cancel(), this._cancellation.dispose();
        }
        markFinished(e) {
          this._finishedTurnIds.add(e), this._getWatch()?.finishedTurnIds.add(e), this._finishedWaiters.get(e)?.(), this._finishedWaiters.delete(e);
        }
        async _consume(e, t) {
          try {
            for (;;) {
              const n = await e.next(this._cancellation.token);
              if (n === void 0) return;
              if (n.done) {
                e.streamEnded = !0;
                return;
              }
              const i = $rr.fromBinary(n.value);
              if (i.event.case !== "lifecycle") continue;
              const r = i.event.value;
              if (r.turnId !== t()) {
                const s = this._pendingEventsByTurnId.get(r.turnId) ?? [];
                s.push(r), this._pendingEventsByTurnId.set(r.turnId, s);
                continue;
              }
              this._dispatch(r);
            }
          } catch (n) {
            throw this._disposeWatch(), n;
          }
        }
        _dispatch(e) {
          switch (e.event.case) {
            case "networkPhaseStarted":
              this.runOptions.onNetworkPhaseStart?.();
              return;
            case "responseMetadata":
              this.runOptions.onHeader?.(WB_(e.event.value));
              return;
            case "connectionStateChanged":
              {
                const t = e.event.value.state;
                switch (t.case) {
                  case "connected":
                    this.runOptions.onConnectionStateChange?.({
                      state: "connected"
                    });
                    break;
                  case "reconnecting":
                    this.runOptions.onConnectionStateChange?.({
                      state: "reconnecting",
                      attempt: t.value.attempt,
                      trigger: GB_(t.value.trigger)
                    });
                    break;
                  case void 0:
                    break;
                  default:
                    {
                      const n = t;
                      throw new Error(`Unhandled agent-host connection state: ${JSON.stringify(n)}`);
                    }
                }
                return;
              }
            case "firstMessage":
              this.runOptions.onFirstMessage?.(e.event.value.elapsedMs);
              return;
            case "firstMessageNetwork":
              this.runOptions.onFirstMessageNetwork?.(e.event.value.elapsedMs);
              return;
            case "firstNonHeartbeatResponse":
              this.runOptions.onFirstNonHeartbeatResponse?.(e.event.value.handshakeMs, e.event.value.attempt);
              return;
            case "ttftBreakdown":
              this.runOptions.onTtftBreakdown?.({
                serverFirstTokenMs: e.event.value.serverFirstTokenMs,
                preStreamSetupMs: e.event.value.preStreamSetupMs,
                waitForFirstEventMs: e.event.value.waitForFirstEventMs,
                providerTtftMs: e.event.value.providerTtftMs,
                slowPoolWaitMs: e.event.value.slowPoolWaitMs,
                clientPrepMs: e.event.value.clientPrepMs,
                clock: e.event.value.clientClock ? "client" : "server"
              }, e.event.value.attempt);
              return;
            case "gatewayRequest":
              {
                const t = jB_(e.event.value);
                t !== void 0 && this.runOptions.onGatewayRequest?.(t);
                return;
              }
            case "turnRuntimeSelected":
              this.runOptions.onTurnRuntimeSelected?.({
                runtime: e.event.value.runtime,
                reason: e.event.value.reason,
                ...(e.event.value.replacesEarlierRoute ? {
                  replacesEarlierRoute: !0
                } : {})
              });
              return;
            case "finished":
              this.markFinished(e.turnId);
              return;
            case void 0:
              return;
            default:
              {
                const t = e.event;
                throw new Error(`Unhandled agent-host turn lifecycle event: ${JSON.stringify(t)}`);
              }
          }
        }
      }, zWh = class {
        constructor(e) {
          this._iterator = e, this.ready = !1, this.streamEnded = !1, this.failed = !1, this.finishedTurnIds = new Set();
        }
        get isReusable() {
          return this.ready && !this.streamEnded && !this.failed;
        }
        async next(e) {
          if (this.failed) return {
            done: !0,
            value: void 0
          };
          this._pendingNext === void 0 && (this._pendingNext = this._iterator.next());
          const t = this._pendingNext;
          try {
            const n = e === void 0 ? await t : await Pk(t, e);
            return n !== void 0 && this._pendingNext === t && (this._pendingNext = void 0), n;
          } catch (n) {
            throw this.failed = !0, this._pendingNext === t && (this._pendingNext = void 0), n;
          }
        }
        dispose() {
          this.failed = !0, this.streamEnded = !0, this._pendingNext?.catch(() => {}), this._pendingNext = void 0, this._iterator.return?.();
        }
      }, KWh = new Map([[xKt.OK, "ok"], [xKt.HTTP_ERROR, "http_error"], [xKt.ERROR, "error"], [xKt.ABORTED, "aborted"]]);
    }
  });
function zB_(e, t) {
  return e !== void 0 && t.getType().runtime.bin.listUnknownFields(t).length === 0 && e.message.getType().runtime.bin.listUnknownFields(e.message).length === 0 && e.message.equals(t);
}
function KB_(e, t, n, i) {
  const r = e.get(n),
    s = zB_(r, i) ? r.frame : new ems().bytes(i.toBinary()).finish();
  return t.set(n, {
    message: i,
    frame: s
  }), s;
}
function yor(e) {
  const t = e.getType(),
    n = new t(e);
  for (const i of t.runtime.bin.listUnknownFields(e)) t.runtime.bin.onUnknownField(n, i.no, i.wireType, i.data);
  return n;
}