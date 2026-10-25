var _Bf,
  qd0 = L({
    "agentHostRootSessionMirror.js"() {
      "use strict";

      E(), Xn(), fo(), Ve(), ta(), er(), jm(), Ef(), TP(), I$(), ju(), ul(), hle(), _ms(), W9f(), PSl(), _Bf = class {
        constructor(t, e, n, i, r, s = {}) {
          this._providerService = t, this._logService = e, this._lastEventIds = n, this._instantiationService = i, this._options = s, this._store = new Pt(), this._localExecutions = new Set(), this._remoteSessions = new Set(), this._heldAgents = new Map(), this._attaches = new Map(), this._attachRestartTimers = this._store.add(new ua()), this._attachRestartAttempts = new Map(), this._titleRequestedSessions = new Set(), this._localStops = new Map(), this._surfaceContext = Yp().withCancel(), this._disposed = !1, this._composerServices = r;
        }
        onRemoteSendMessage(t) {
          this._disposed || (this._remoteSessions.add(t), this._localExecutions.has(t) || this._ensureAttach(t));
        }
        markLocalExecution(t) {
          this._localExecutions.add(t);
          const e = this._attaches.get(t);
          e !== void 0 && (e.activeTurnId = void 0), this._releaseAgent(t), this._stopAttach(t);
        }
        unmarkLocalExecution(t) {
          this._localExecutions.delete(t), this._remoteSessions.has(t) && this._ensureAttach(t);
        }
        noteLocalStop(t, e) {
          this._localStops.set(t, e);
        }
        forgetSession(t) {
          this._localExecutions.delete(t), this._remoteSessions.delete(t), this._releaseAgent(t), this._stopAttach(t), this._attachRestartAttempts.delete(t), this._titleRequestedSessions.delete(t), this._localStops.delete(t);
        }
        stopAll() {
          for (const t of [...this._attaches.keys()]) this._stopAttach(t);
          for (const t of [...this._heldAgents.keys()]) this._releaseAgent(t);
          this._attachRestartTimers.clearAndDisposeAll(), this._remoteSessions.clear(), this._attachRestartAttempts.clear(), this._titleRequestedSessions.clear(), this._localStops.clear();
        }
        dispose() {
          this._disposed = !0, this.stopAll(), this._surfaceContext[1](), this._store.dispose();
        }
        hasAttachForTest(t) {
          return this._attaches.has(t);
        }
        setAttachAdapterForTest(t, e) {
          const n = this._attaches.get(t);
          return n ? (n.adapter = e, !0) : !1;
        }
        async _resolveComposerServices() {
          if (this._composerServices) return this._composerServices;
          if (this._instantiationService) return this._composerServicesPromise || (this._composerServicesPromise = (async () => {
            const [{
              IComposerDataService: t
            }, {
              IComposerUtilsService: e
            }] = await Promise.all([Promise.resolve().then(() => (Hl(), uEi)), Promise.resolve().then(() => (t7(), vvl))]);
            return this._instantiationService.invokeFunction(n => ({
              composerDataService: n.get(t),
              storageService: n.get(yi),
              selectedContextService: n.get(TG),
              structuredLogService: n.get(qh),
              agentRepositoryService: n.get(oa),
              composerUtilsService: n.get(e)
            }));
          })().catch(t => {
            this._logService.warn("[AgentHostRootSessionMirror] failed to resolve composer services", t);
          })), this._composerServices = await this._composerServicesPromise, this._composerServices;
        }
        async _resolveComposerChatService(t) {
          if (t.composerChatService) return t.composerChatService;
          if (this._instantiationService) return this._composerChatServicePromise || (this._composerChatServicePromise = (async () => {
            const {
                IComposerChatService: e
              } = await Promise.resolve().then(() => (xV(), JRf)),
              n = this._instantiationService.invokeFunction(i => i.get(e));
            return {
              renameComposerIfNeeded: i => n.renameComposerIfNeeded(i)
            };
          })().catch(e => {
            this._logService.warn("[AgentHostRootSessionMirror] failed to resolve the composer chat service", e);
          })), this._composerChatServicePromise;
        }
        async _ensureAttach(t, e) {
          if (this._disposed || this._localExecutions.has(t) || this._attaches.has(t)) return;
          let n;
          try {
            const l = await this._resolveComposerServices();
            n = l ? l.composerDataService.getHandleIfLoaded(t) ?? (await l.composerDataService.getComposerHandleById(t)) : void 0;
          } catch (l) {
            this._logService.warn(`[AgentHostRootSessionMirror] composer lookup failed for ${t}`, l);
            return;
          }
          if (this._disposed || this._localExecutions.has(t) || this._attaches.has(t)) return;
          const i = new Al(),
            r = {
              sessionId: t,
              cancellation: i,
              cancelSubscription: void 0,
              adapter: void 0,
              actionManager: void 0,
              composerHandle: n,
              activeTurnId: e?.activeTurnId,
              humanBubblePending: e?.echoedUserMessage !== void 0,
              echoedUserMessage: e?.echoedUserMessage,
              turnStart: e?.turnStart,
              pendingSurfaceQueries: 0
            };
          this._attaches.set(t, r), this._attachRestartTimers.deleteAndDispose(t), e !== void 0 && this._bindInteractionSurface(t);
          const s = this._lastEventIds.get(t),
            o = new Qze({
              sessionId: t,
              ...(s === void 0 ? {} : {
                lastEventId: s
              })
            }).toBinary(),
            a = this._providerService.attachSession(o)[Symbol.asyncIterator]();
          r.cancelSubscription = i.token.onCancellationRequested(() => {
            a.return?.();
          }), (async () => {
            let l = !1;
            try {
              for (; !i.token.isCancellationRequested && !this._disposed;) {
                const c = await a.next();
                if (this._disposed || i.token.isCancellationRequested) break;
                if (c.done) {
                  l = !0;
                  break;
                }
                const u = q4e.fromBinary(c.value),
                  d = this._attaches.get(t);
                if (!d || d.cancellation !== i) break;
                this._attachRestartAttempts.delete(t);
                try {
                  await this._handleAttachEvent(d, u), this._lastEventIds.set(t, u.eventId);
                } catch (h) {
                  this._logService.warn(`[AgentHostRootSessionMirror] attach event handling failed for ${t}`, h), l = !0;
                  break;
                }
              }
            } catch (c) {
              !i.token.isCancellationRequested && !this._disposed && (this._logService.warn(`[AgentHostRootSessionMirror] attachSession failed for ${t}`, c), l = !0);
            } finally {
              r.cancelSubscription?.dispose(), r.cancelSubscription = void 0, await a.return?.(), this._disposeAttachAdapters(r), i.dispose();
              let c = !1;
              this._attaches.get(t)?.cancellation === r.cancellation && (this._attaches.delete(t), c = l && !this._disposed && !this._localExecutions.has(t), c && this._scheduleAttachRestart(t, r.activeTurnId === void 0 ? void 0 : {
                activeTurnId: r.activeTurnId,
                echoedUserMessage: r.echoedUserMessage,
                turnStart: r.turnStart
              })), !c && r.activeTurnId !== void 0 && (await this._endTurn(r));
            }
          })();
        }
        _scheduleAttachRestart(t, e) {
          if (this._attachRestartTimers.has(t)) return;
          const n = (this._attachRestartAttempts.get(t) ?? 0) + 1;
          if (this._attachRestartAttempts.set(t, n), n > 5) {
            this._logService.warn(`[AgentHostRootSessionMirror] giving up attachSession restart for ${t} after 5 attempts`), this._attachRestartAttempts.delete(t), this._remoteSessions.delete(t), e !== void 0 && this._settleComposer(t, void 0, void 0), this._releaseAgent(t);
            return;
          }
          const i = Math.min(250 * 2 ** (n - 1), 4e3);
          this._attachRestartTimers.set(t, $l(() => {
            this._attachRestartTimers.deleteAndDispose(t), this._ensureAttach(t, e);
          }, i));
        }
        async _handleAttachEvent(t, e) {
          switch (e.event.case) {
            case "conversationState":
              if (t.activeTurnId !== void 0 && (t.adapter !== void 0 || t.pendingSurfaceQueries > 0)) {
                if (t.humanBubblePending) {
                  await this._applyConversationState(t, e.event.value, "humanBubblesOnly");
                  break;
                }
                await this._storeConversationState(t, e.event.value);
                break;
              }
              await this._applyConversationState(t, e.event.value);
              break;
            case "interactionUpdate":
              await this._applyInteractionUpdate(t, e.event.value);
              break;
            case "turnStarted":
            case "turnAwaitingInput":
              {
                const n = e.event.value.turnId;
                t.activeTurnId !== n && (await this._beginTurn(t, n, e.event.case === "turnStarted" ? "turnStarted" : "midTurn")), e.event.case === "turnAwaitingInput" && this._options.interactionMirrors?.get(t.sessionId)?.observeSessionEvent(e);
                break;
              }
            case "interactionResolved":
              this._options.interactionMirrors?.get(t.sessionId)?.observeSessionEvent(e);
              break;
            case "turnSettled":
              t.activeTurnId === e.event.value.turnId && (await this._endTurn(t, e.event.value));
              break;
            case "turnInteractionsSuperseded":
              {
                const n = e.event.value.continuation;
                if (n.case === void 0) break;
                try {
                  await this._applyConversationState(t, n.value, n.case === "replayActionFromState" ? "replay" : "rebuild");
                } finally {
                  await this._clearGeneratingBubbleIds(t);
                }
                break;
              }
            case "subagentStarted":
              {
                const n = e.event.value;
                this._options.onSubagentStarted?.({
                  parentSessionId: t.sessionId,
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
                const n = e.event;
                break;
              }
          }
        }
        _attachSuperseded(t) {
          return this._localExecutions.has(t.sessionId) || t.cancellation.token.isCancellationRequested;
        }
        async _beginTurn(t, e, n) {
          t.activeTurnId = e, t.turnStart = void 0;
          const i = await this._resolveComposerServices();
          !t.composerHandle || !i || this._attachSuperseded(t) || (n === "turnStarted" && (t.turnStart = bms(t.composerHandle.data.fullConversationHeadersOnly)), this._holdAgent(t.sessionId, i), i.composerDataService.updateComposerDataSetStore(t.composerHandle, r => {
            e && r("latestChatGenerationUUID", e), r("status", "generating"), r("chatGenerationUUID", e || xi()), r("submitErrorDetails", void 0), r("abortReason", void 0), r("lastUpdatedAt", Date.now());
          }), this._disposeAttachAdapters(t), this._bindInteractionSurface(t.sessionId));
        }
        _bindInteractionSurface(t) {
          const e = this._options.interactionMirrors;
          if (e === void 0 || typeof this._providerService.watchSessionInteractions != "function") return;
          let n = e.get(t);
          if (n === void 0) {
            const i = new vms(t, this._providerService, this._logService, () => {
              e.get(t) === i && e.delete(t);
            });
            n = i, e.set(t, i);
          }
          try {
            n.bindSurface({
              ctx: this._surfaceContext[0],
              interactionListener: {
                query: (i, r) => this._queryInteractionSurface(t, s => s.query(i, r)),
                answerHostQuestion: (i, r) => this._queryInteractionSurface(t, s => s.answerHostQuestion?.(i, r) ?? Promise.reject(new Error("This composer cannot show a Host question")))
              },
              onSurfaceFailure: "leavePending"
            });
          } catch (i) {
            this._logService.warn(`[AgentHostRootSessionMirror] failed to bind the interaction surface for ${t}`, i);
          }
        }
        async _queryInteractionSurface(t, e) {
          const n = this._attaches.get(t);
          if (n === void 0) throw new Error(`[AgentHostRootSessionMirror] no composer surface for a Host interaction on ${t}`);
          n.pendingSurfaceQueries += 1;
          try {
            return await this._answerInteractionQuery(n, e);
          } finally {
            n.pendingSurfaceQueries -= 1;
          }
        }
        async _answerInteractionQuery(t, e) {
          const n = await this._resolveComposerServices(),
            i = t.composerHandle;
          if (i === void 0 || n === void 0) throw new Error(`[AgentHostRootSessionMirror] no composer surface for a Host interaction on ${t.sessionId}`);
          await n.composerUtilsService?.ensureCapabilitiesAreLoaded(i);
          const r = await this._ensureAttachAdapter(t);
          if (r === void 0) throw new Error(`[AgentHostRootSessionMirror] the attach for ${t.sessionId} ended before its interaction was answered`);
          const s = await e(r);
          if (t.adapter !== r) throw new Error(`[AgentHostRootSessionMirror] the adapter answering a Host interaction on ${t.sessionId} was torn down while the question waited`);
          return s;
        }
        async _endTurn(t, e) {
          t.activeTurnId = void 0, this._disposeAttachAdapters(t), e !== void 0 && t.humanBubblePending && (await this._projectEchoedHumanBubble(t)), await this._settleComposer(t.sessionId, t.composerHandle, e), this._releaseAgent(t.sessionId);
        }
        async _projectEchoedHumanBubble(t) {
          const e = t.echoedUserMessage,
            n = t.composerHandle,
            i = await this._resolveComposerServices();
          if (e === void 0 || !n || !i || this._attachSuperseded(t)) return;
          const [{
            ComposerBlobStore: r
          }, {
            createComposerMessageHeaderData: s
          }, {
            buildEagerHumanMessageBubble: o,
            projectSubscriptionEventNotification: a
          }, {
            createHostThenMirrorBlobStore: l
          }] = await Promise.all([Promise.resolve().then(() => (cG(), fTi)), Promise.resolve().then(() => (Vg(), Pts)), Promise.resolve().then(() => (S$(), vxi)), Promise.resolve().then(() => (RYt(), NSl))]);
          if (this._attachSuperseded(t)) return;
          const c = e.messageId.trim(),
            u = await o({
              context: Yp(),
              userMessage: e,
              userServerBubbleId: c,
              shouldSetServerBubbleId: c.length > 0,
              bubbleIdOverride: c.length > 0 ? c : void 0,
              createdAt: new Date().toISOString(),
              eventNotification: a(void 0, e),
              blobStore: l(t.sessionId, this._providerService, new r(i.storageService, n.composerId)),
              structuredLogService: i.structuredLogService,
              selectedContextService: i.selectedContextService
            });
          this._attachSuperseded(t) || (t.humanBubblePending = !1, t.echoedUserMessage = void 0, i.composerDataService.updateComposerDataSetStore(n, d => {
            const h = n.data.fullConversationHeadersOnly,
              p = vBf({
                conversationMap: n.data.conversationMap,
                conversationHeaders: h
              }, {
                conversationMap: {
                  [u.bubbleId]: u
                },
                conversationHeaders: [s(u)]
              }, $2i(h, t.turnStart) ?? h.length);
            p !== void 0 && (d("conversationMap", p.conversationMap), d("fullConversationHeadersOnly", p.conversationHeaders));
          }));
        }
        _holdAgent(t, e) {
          if (this._heldAgents.has(t)) return;
          const n = e.agentRepositoryService.loadAgent(t).then(i => {
            if (this._heldAgents.get(t) !== n) {
              i.dispose();
              return;
            }
            return i;
          }, i => {
            this._logService.warn(`[AgentHostRootSessionMirror] could not load agent ${t} for a projected turn`, i);
          });
          this._heldAgents.set(t, n);
        }
        _releaseAgent(t) {
          const e = this._heldAgents.get(t);
          e !== void 0 && (this._heldAgents.delete(t), e.then(n => n?.dispose()));
        }
        async _settleComposer(t, e, n) {
          const i = await this._resolveComposerServices(),
            r = e ?? i?.composerDataService.getHandleIfLoaded(t);
          if (!r || !i || this._localExecutions.has(t)) return;
          const s = n !== void 0 && this._localStops.get(t) === n.turnId;
          s && this._localStops.delete(t);
          const {
            status: o,
            abortReason: a
          } = Gd0(n, s);
          i.composerDataService.updateComposerDataSetStore(r, l => {
            l("status", o), l("generatingBubbleIds", []), n !== void 0 && l("chatGenerationUUID", void 0), a !== void 0 && l("abortReason", a), n !== void 0 && n.outcome === kle.FAILED && l("submitErrorDetails", Wd0(n));
          });
        }
        async _clearGeneratingBubbleIds(t) {
          const e = await this._resolveComposerServices();
          !t.composerHandle || !e || this._attachSuperseded(t) || e.composerDataService.updateComposerDataSetStore(t.composerHandle, n => n("generatingBubbleIds", []));
        }
        async _applyConversationState(t, e, n = "rebuild") {
          const i = t.composerHandle,
            r = await this._resolveComposerServices();
          if (!i || !r || !this._instantiationService || this._attachSuperseded(t)) return;
          const {
              ComposerBlobStore: s
            } = await Promise.resolve().then(() => (cG(), fTi)),
            {
              populateConversationFromState: o
            } = await Promise.resolve().then(() => (S$(), vxi)),
            {
              createHostThenMirrorBlobStore: a
            } = await Promise.resolve().then(() => (RYt(), NSl)),
            {
              keyHydratedConversation: l
            } = await Promise.resolve().then(() => (W2i(), iBf)),
            {
              composerClientRowKeying: c
            } = await Promise.resolve().then(() => (cPn(), uBf)),
            {
              turnKeyOfEntryId: u
            } = await Promise.resolve().then(() => (VTt(), Jaf));
          if (this._attachSuperseded(t)) return;
          const d = i.data.fullConversationHeadersOnly,
            h = n === "replay" ? $9f(d, t.turnStart) : new Set(),
            p = await o({
              instantiationService: this._instantiationService,
              selectedContextService: r.selectedContextService,
              structuredLogService: r.structuredLogService,
              conversationState: e,
              existingConversationMap: i.data.conversationMap,
              existingConversationHeaders: n === "replay" ? d.filter(_ => !h.has(_.bubbleId)) : d,
              blobStore: a(t.sessionId, this._providerService, new s(r.storageService, i.composerId)),
              shouldSetServerBubbleId: !0
            }, Yp()),
            f = c(this._instantiationService, i.composerId),
            g = f === void 0 ? p : l(p, f.hints, f.turnKeys);
          this._attachSuperseded(t) || (t.humanBubblePending = !1, t.echoedUserMessage = void 0, r.composerDataService.updateComposerDataSetStore(i, _ => {
            if (_("conversationState", e), n === "humanBubblesOnly") {
              const y = i.data.fullConversationHeadersOnly,
                S = vBf({
                  conversationMap: i.data.conversationMap,
                  conversationHeaders: y
                }, g, $2i(y, t.turnStart), {
                  unkeyedHeaders: p.conversationHeaders,
                  turnKeyOf: u
                });
              S !== void 0 && (_("conversationMap", S.conversationMap), _("fullConversationHeadersOnly", S.conversationHeaders));
              return;
            }
            const b = n === "replay" ? H9f({
              hydrated: g,
              current: {
                conversationMap: i.data.conversationMap,
                conversationHeaders: i.data.fullConversationHeadersOnly
              },
              questionIds: h
            }) : g;
            _("conversationMap", b.conversationMap), _("fullConversationHeadersOnly", b.conversationHeaders), _("todos", g.todos);
          }, {
            reason: "host_hydrate",
            hostOwned: "unknown"
          }), n === "replay" && (t.turnStart = bms(g.conversationHeaders)), this._requestTitleForProjectedExchange(t.sessionId, r, i, g.conversationHeaders));
        }
        _requestTitleForProjectedExchange(t, e, n, i) {
          this._titleRequestedSessions.has(t) || i.some(r => r.type === qr.HUMAN) && (this._titleRequestedSessions.add(t), this._resolveComposerChatService(e).then(r => r?.renameComposerIfNeeded(n)).catch(r => {
            this._logService.warn(`[AgentHostRootSessionMirror] failed to title the chat for ${t}`, r);
          }));
        }
        async _storeConversationState(t, e) {
          const n = await this._resolveComposerServices();
          !t.composerHandle || !n || this._attachSuperseded(t) || n.composerDataService.updateComposerDataSetStore(t.composerHandle, i => i("conversationState", e), {
            reason: "host_hydrate",
            hostOwned: "unknown"
          });
        }
        async _applyInteractionUpdate(t, e) {
          e.message.case === "userMessageAppended" && e.message.value.userMessage !== void 0 && this._noteUserMessageEcho(t, e.message.value.userMessage);
          const n = await this._ensureAttachAdapter(t);
          n !== void 0 && (await n.sendUpdate(Yp(), e));
        }
        _noteUserMessageEcho(t, e) {
          const n = e.messageId.trim();
          n.length > 0 && t.composerHandle?.data.conversationMap[n] !== void 0 || (t.humanBubblePending = !0, t.echoedUserMessage = e);
        }
        async _ensureAttachAdapter(t) {
          const e = t.composerHandle;
          if (!e || !this._instantiationService) return;
          if (t.adapter) return t.adapter;
          const {
            AgentResponseAdapter: n
          } = await Promise.resolve().then(() => (pPn(), tkl));
          if (!this._attachSuperseded(t)) return t.adapter || (t.actionManager = new jzt(), t.adapter = new n(this._instantiationService, e, t.actionManager, e.data.chatGenerationUUID)), t.adapter;
        }
        _stopAttach(t) {
          this._attachRestartTimers.deleteAndDispose(t);
          const e = this._attaches.get(t);
          e && (this._attaches.delete(t), e.cancellation.cancel(), e.cancelSubscription?.dispose(), e.cancellation.dispose(), this._disposeAttachAdapters(e));
        }
        _disposeAttachAdapters(t) {
          try {
            x1(t.adapter, t.actionManager);
          } catch (e) {
            this._logService.warn(`[AgentHostRootSessionMirror] failed to dispose attach adapters for ${t.sessionId}`, e);
          }
          t.adapter = void 0, t.actionManager = void 0;
        }
      };
    }
  });
function zd0(t) {
  const e = new Headers();
  return t.serverRegion !== void 0 && e.set("x-cursor-server-region", t.serverRegion), t.transportMode !== void 0 && e.set("x-cursor-agent-transport-mode", t.transportMode), e;
}
function Vd0(t) {
  if (t !== void 0) return {
    errorClass: t.errorClass,
    connectCode: t.connectCode,
    connectCodeName: t.connectCodeName,
    errorCode: t.errorCode,
    countAsServerError: t.countAsServerError,
    countAsTransportError: t.countAsTransportError,
    stallAborted: t.stallAborted,
    transportFailureKind: Mnf(t.transportFailureKind) ? t.transportFailureKind : void 0,
    transportMode: t.transportMode,
    loop: Ynf(t.loop) ? t.loop : void 0,
    originatingRequestId: t.originatingRequestId,
    attemptRequestId: t.attemptRequestId,
    endpointUrl: t.endpointUrl
  };
}
function Kd0(t) {
  const e = wBf.get(t.outcome);
  if (e !== void 0) return {
    requestId: t.requestId,
    attempt: t.attempt,
    requestIndex: t.requestIndex,
    sentAtEpochMs: t.sentAtEpochMs,
    ttfbMs: t.ttfbMs,
    firstEventMs: t.firstEventMs,
    firstContentMs: t.firstContentMs,
    streamMs: t.streamMs,
    totalMs: t.totalMs,
    httpStatus: t.httpStatus,
    outputTokens: t.outputTokens,
    outputTokensPerSecond: t.outputTokensPerSecond,
    gatewayRequestId: t.gatewayRequestId,
    modelId: t.modelId,
    outcome: e,
    errorName: t.errorName
  };
}
function Yd0(t, e) {
  return t.catch(() => {}), new Promise((n, i) => {
    const r = () => i(new IS("Cancelled while waiting for the agent host lifecycle watch."));
    if (e.aborted) {
      r();
      return;
    }
    e.addEventListener("abort", r, {
      once: !0
    }), t.then(s => {
      e.removeEventListener("abort", r), n(s);
    }, s => {
      e.removeEventListener("abort", r), i(s);
    });
  });
}
var bBf,
  yBf,
  SBf,
  kBf,
  wBf,
  Xd0 = L({
    "agentHostSessionTurnLifecycleWatches.js"() {
      "use strict";

      E(), dV(), I$(), Xn(), fo(), bBf = 2e3, yBf = class {
        constructor(t, e = bBf) {
          this._provider = t, this._finishedWaitMs = e, this._watches = new Map();
        }
        forgetSession(t) {
          this._disposeSession(t);
        }
        disposeAll() {
          for (const t of [...this._watches.keys()]) this._disposeSession(t);
        }
        beginReady(t, e) {
          return this.begin(t, e).lifecycleReadyPromise;
        }
        begin(t, e) {
          const n = this._watches.get(t);
          if (n?.isReusable === !0) return {
            lifecycleReadyPromise: Promise.resolve(0)
          };
          n !== void 0 && this._disposeSession(t);
          const i = this._provider.watchSessionTurnLifecycle(new $hs({
              sessionId: t
            }).toBinary())[Symbol.asyncIterator](),
            r = new kBf(i);
          this._watches.set(t, r);
          const s = performance.now();
          return {
            lifecycleReadyPromise: (async () => {
              let a;
              try {
                const l = await Yd0(r.next(), e);
                if (l === void 0) throw new IS("Cancelled while waiting for the agent host lifecycle watch to become ready.");
                a = l;
              } catch (l) {
                throw this._disposeSession(t), l;
              }
              if (a.done || Hhs.fromBinary(a.value).event.case !== "ready") throw this._disposeSession(t), new Error("[AgentHostService] Agent host lifecycle watch ended before it became ready");
              return r.ready = !0, performance.now() - s;
            })()
          };
        }
        bindExecution(t) {
          return new SBf(() => this._watches.get(t.sessionId), () => this._disposeSession(t.sessionId), t.runOptions, t.delivery, t.getPreSendTimings, this._finishedWaitMs);
        }
        _disposeSession(t) {
          const e = this._watches.get(t);
          e !== void 0 && (this._watches.delete(t), e.dispose());
        }
      }, SBf = class {
        constructor(t, e, n, i, r, s) {
          this._getWatch = t, this._disposeWatch = e, this._originalRunOptions = n, this._delivery = i, this._getPreSendTimings = r, this._finishedWaitMs = s, this._finishedTurnIds = new Set(), this._finishedWaiters = new Map(), this._pendingEventsByTurnId = new Map(), this._cancellation = new Al(), this._networkPhaseStartDeferred = !1, this.runOptions = {
            ...n,
            onNetworkPhaseStart: () => this.deliverFirstNetworkPhase()
          };
        }
        deliverFirstNetworkPhase() {
          if (this._delivery.networkPhaseDelivered) return;
          const t = this._getPreSendTimings();
          if (t.sendActionResolvedAt === void 0) {
            this._networkPhaseStartDeferred = !0;
            return;
          }
          this._delivery.networkPhaseDelivered = !0, this._originalRunOptions.onPreSendTimings?.({
            bridgeWaitMs: t.bridgeWaitMs,
            ensureSessionMs: t.ensureSessionMs,
            lifecycleReadyMs: t.lifecycleReadyMs,
            sendActionMs: t.sendActionMs,
            acceptToNetworkMs: Math.max(0, performance.now() - t.sendActionResolvedAt),
            requestContextByteSnapshot: t.requestContextByteSnapshot
          }), this._originalRunOptions.onNetworkPhaseStart?.();
        }
        flushDeferredNetworkPhase() {
          this._networkPhaseStartDeferred && this.deliverFirstNetworkPhase();
        }
        startPump(t) {
          const e = this._getWatch();
          return e === void 0 ? Promise.resolve() : (this._pump = this._consume(e, t).finally(() => {
            for (const n of this._finishedWaiters.values()) n();
            this._finishedWaiters.clear();
          }), this._pump);
        }
        get pump() {
          return this._pump;
        }
        async waitForFinished(t) {
          if (this._pump === void 0 || this._finishedTurnIds.has(t) || this._getWatch()?.finishedTurnIds.has(t)) return;
          let e;
          const n = new Promise(r => {
            e = r;
          });
          this._finishedWaiters.set(t, e);
          const i = pd(this._finishedWaitMs);
          try {
            await Promise.race([n, this._pump.then(() => {}, () => {}), i]);
          } finally {
            i.cancel(), this._finishedWaiters.get(t) === e && this._finishedWaiters.delete(t);
          }
        }
        flushPending(t) {
          const e = this._pendingEventsByTurnId.get(t);
          this._pendingEventsByTurnId.delete(t);
          for (const n of e ?? []) this._dispatch(n);
        }
        cancel() {
          this._cancellation.cancel();
        }
        dispose() {
          this.cancel(), this._cancellation.dispose();
        }
        markFinished(t) {
          this._finishedTurnIds.add(t), this._getWatch()?.finishedTurnIds.add(t), this._finishedWaiters.get(t)?.(), this._finishedWaiters.delete(t);
        }
        async _consume(t, e) {
          try {
            for (;;) {
              const n = await t.next(this._cancellation.token);
              if (n === void 0) return;
              if (n.done) {
                t.streamEnded = !0;
                return;
              }
              const i = Hhs.fromBinary(n.value);
              if (i.event.case !== "lifecycle") continue;
              const r = i.event.value;
              if (r.turnId !== e()) {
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
        _dispatch(t) {
          switch (t.event.case) {
            case "networkPhaseStarted":
              this.runOptions.onNetworkPhaseStart?.();
              return;
            case "responseMetadata":
              this.runOptions.onHeader?.(zd0(t.event.value));
              return;
            case "connectionStateChanged":
              {
                const e = t.event.value.state;
                switch (e.case) {
                  case "connected":
                    this.runOptions.onConnectionStateChange?.({
                      state: "connected"
                    });
                    break;
                  case "reconnecting":
                    this.runOptions.onConnectionStateChange?.({
                      state: "reconnecting",
                      attempt: e.value.attempt,
                      trigger: Vd0(e.value.trigger)
                    });
                    break;
                  case void 0:
                    break;
                  default:
                    {
                      const n = e;
                      throw new Error(`Unhandled agent-host connection state: ${JSON.stringify(n)}`);
                    }
                }
                return;
              }
            case "firstMessage":
              this.runOptions.onFirstMessage?.(t.event.value.elapsedMs);
              return;
            case "firstMessageNetwork":
              this.runOptions.onFirstMessageNetwork?.(t.event.value.elapsedMs);
              return;
            case "firstNonHeartbeatResponse":
              this.runOptions.onFirstNonHeartbeatResponse?.(t.event.value.handshakeMs, t.event.value.attempt);
              return;
            case "ttftBreakdown":
              this.runOptions.onTtftBreakdown?.({
                serverFirstTokenMs: t.event.value.serverFirstTokenMs,
                preStreamSetupMs: t.event.value.preStreamSetupMs,
                waitForFirstEventMs: t.event.value.waitForFirstEventMs,
                providerTtftMs: t.event.value.providerTtftMs,
                slowPoolWaitMs: t.event.value.slowPoolWaitMs,
                clientPrepMs: t.event.value.clientPrepMs,
                clock: t.event.value.clientClock ? "client" : "server"
              }, t.event.value.attempt);
              return;
            case "gatewayRequest":
              {
                const e = Kd0(t.event.value);
                e !== void 0 && this.runOptions.onGatewayRequest?.(e);
                return;
              }
            case "turnRuntimeSelected":
              this.runOptions.onTurnRuntimeSelected?.({
                runtime: t.event.value.runtime,
                reason: t.event.value.reason,
                ...(t.event.value.replacesEarlierRoute ? {
                  replacesEarlierRoute: !0
                } : {})
              });
              return;
            case "finished":
              this.markFinished(t.turnId);
              return;
            case void 0:
              return;
            default:
              {
                const e = t.event;
                throw new Error(`Unhandled agent-host turn lifecycle event: ${JSON.stringify(e)}`);
              }
          }
        }
      }, kBf = class {
        constructor(t) {
          this._iterator = t, this.ready = !1, this.streamEnded = !1, this.failed = !1, this.finishedTurnIds = new Set();
        }
        get isReusable() {
          return this.ready && !this.streamEnded && !this.failed;
        }
        async next(t) {
          if (this.failed) return {
            done: !0,
            value: void 0
          };
          this._pendingNext === void 0 && (this._pendingNext = this._iterator.next());
          const e = this._pendingNext;
          try {
            const n = t === void 0 ? await e : await QE(e, t);
            return n !== void 0 && this._pendingNext === e && (this._pendingNext = void 0), n;
          } catch (n) {
            throw this.failed = !0, this._pendingNext === e && (this._pendingNext = void 0), n;
          }
        }
        dispose() {
          this.failed = !0, this.streamEnded = !0, this._pendingNext?.catch(() => {}), this._pendingNext = void 0, this._iterator.return?.();
        }
      }, wBf = new Map([[A2n.OK, "ok"], [A2n.HTTP_ERROR, "http_error"], [A2n.ERROR, "error"], [A2n.ABORTED, "aborted"]]);
    }
  });
function Qd0(t, e) {
  return t !== void 0 && e.getType().runtime.bin.listUnknownFields(e).length === 0 && t.message.getType().runtime.bin.listUnknownFields(t.message).length === 0 && t.message.equals(e);
}
function Zd0(t, e, n, i) {
  const r = t.get(n),
    s = Qd0(r, i) ? r.frame : new J4o().bytes(i.toBinary()).finish();
  return e.set(n, {
    message: i,
    frame: s
  }), s;
}
function Sms(t) {
  const e = t.getType(),
    n = new e(t);
  for (const i of e.runtime.bin.listUnknownFields(t)) e.runtime.bin.onUnknownField(n, i.no, i.wireType, i.data);
  return n;
}