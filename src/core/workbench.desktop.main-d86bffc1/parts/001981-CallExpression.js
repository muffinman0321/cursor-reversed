I(), gn(), Ct(), ii(), we(), eo(), nt(), Mn(), Xn(), dEe(), F9n(), Ks(), Tp(), dye(), wB_(), iWh(), Np(), iH(), Md(), ej(), L2o(), TB_(), DB_(), OB_(), mor(), HB_(), qB_(), NDo(), kZ(), eLo(), tWh(), YB_(), XB_(), iWh(), Sor = vn("agentHostService"), ROo = 5e3, MOo = 3e4, DOo = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._providerService = e, this._logService = t, this._createdSessions = new Set(), this._lastEventIds = new Map(), this._interactionMirrors = new Map(), this._deferredMirrorSessionIds = new Set(), this._sessionHydrateInFlight = new Map(), this._prewarmedSessions = new Set(), this._lifetimeAbort = new AbortController(), this._sendActionEncoder = new XWh(o => this._logService.warn(o));
          const r = n !== void 0 && typeof n == "object" && !("upsertSubagentWork" in n) ? n : {
              backgroundWorkService: n,
              restartDelayMs: i
            },
            s = r.backgroundWorkService;
          this._teardownTimeoutMs = r.teardownTimeoutMs ?? ROo, this._sessionTurnLifecycleWatches = new VWh(this._providerService, r.turnFinishedWaitMs), this._sessionPrewarmTimeoutMs = r.sessionPrewarmTimeoutMs ?? MOo, this._metricsService = r.metricsService, this._bridgeWait = new hor({
            initialTimeoutMs: r.bridgeWaitInitialTimeoutMs,
            retryTimeoutMs: r.bridgeWaitRetryTimeoutMs,
            maxAttempts: r.bridgeWaitMaxAttempts
          }, this._providerService, this._logService, r.metricsService, r.experimentService), this._bridgeRecovery = new dor({
            isDisposed: () => this._store.isDisposed,
            signal: this._lifetimeAbort.signal
          }, {
            windowMs: r.bridgeRecoveryWindowMs,
            maxAttempts: r.bridgeRecoveryMaxAttempts,
            backoffMs: r.bridgeRecoveryBackoffMs
          }, this._providerService, this._logService, r.metricsService), this._instantiationService = r.instantiationService, this._backgroundWorkMirror = s ? new oWh(this._providerService, s, this._logService, r.restartDelayMs) : void 0, this._completionMirror = s ? new EWh(this._providerService, s, this._logService, {
            restartDelayMs: r.restartDelayMs,
            waitForCompletionDelivery: (o, a) => this._childSessionMirror?.waitForChildHydration(o, a),
            onSubagentCompletion: o => {
              const a = PL_(o);
              a && r.backgroundSubagentStopHook?.run(a);
            }
          }) : void 0, r.childSessionMirror ? (this._childSessionMirror = r.childSessionMirror, this._ownsChildSessionMirror = !1) : r.instantiationService || r.childSessionAdoptionServices ? (this._childSessionMirror = new wWh(this._providerService, this._logService, r.instantiationService, s, r.childSessionAdoptionServices), this._ownsChildSessionMirror = !0) : (this._childSessionMirror = void 0, this._ownsChildSessionMirror = !1), this._childAdoptionListener = this._childSessionMirror && this._completionMirror ? this._childSessionMirror.registerAdoptionListener({
            onChildAdopted: o => this._completionMirror?.ensureWatch(o),
            onChildRemoved: o => this._completionMirror?.stop(o)
          }) : Ee.None, this._rootSessionMirror = r.instantiationService || r.childSessionAdoptionServices ? new GWh(this._providerService, this._logService, this._lastEventIds, r.instantiationService, r.childSessionAdoptionServices, {
            onSubagentStarted: o => this._childSessionMirror?.onSubagentStarted(o),
            interactionMirrors: this._interactionMirrors
          }) : void 0, this._providerRegistrationListener = this._providerService.onDidChangeRegistration?.(() => {
            this._backgroundWorkMirror?.stopAll(), this._completionMirror?.stopAll(), this._childSessionMirror?.stopAll(), this._rootSessionMirror?.stopAll(), this._createdSessions.clear(), this._prewarmedSessions.clear(), this._deferredMirrorSessionIds.clear(), this._lastEventIds.clear(), this._sessionTurnLifecycleWatches.disposeAll();
            for (const o of this._interactionMirrors.values()) o.dispose();
            this._interactionMirrors.clear();
          }) ?? Ee.None, this._register(en(() => this._lifetimeAbort.abort())), this._register(this._providerRegistrationListener), this._register(this._childAdoptionListener), this._backgroundWorkMirror && this._register(this._backgroundWorkMirror), this._completionMirror && this._register(this._completionMirror), this._ownsChildSessionMirror && this._childSessionMirror && this._register(this._childSessionMirror), this._rootSessionMirror && this._register(this._rootSessionMirror), this._register(en(() => Mk(...this._interactionMirrors.values()))), this._register(en(() => {
            this._ownsChildSessionMirror || this._childSessionMirror?.stopAll(), this._createdSessions.clear(), this._prewarmedSessions.clear(), this._deferredMirrorSessionIds.clear(), this._lastEventIds.clear(), this._sessionTurnLifecycleWatches.disposeAll(), this._interactionMirrors.clear();
          }));
        }
        get childSessionMirrorForTest() {
          return this._childSessionMirror;
        }
        async prepareRemoteSend(e) {
          this._rootSessionMirror?.onRemoteSendMessage(e.sessionId), this._childSessionMirror?.ensureDiscovery(), this._backgroundWorkMirror?.ensureWatch(e.sessionId), this._completionMirror?.ensureWatch(e.sessionId);
          const t = CD_(e);
          if (t !== void 0) {
            await this._adoptRemoteSendModel(e.sessionId, t);
            return;
          }
          if (!(e.modelId || e.modelDetails !== void 0 || e.requestedModel !== void 0)) try {
            const n = await this._requestedModelForComposer(e.sessionId);
            if (n === void 0) return;
            e.modelId = n.modelId, e.requestedModel = n;
          } catch (n) {
            this._logService.warn(`[AgentHostService] could not resolve the composer model for remote send session=${e.sessionId}`, n);
          }
        }
        async _adoptRemoteSendModel(e, t) {
          if (this._instantiationService !== void 0) try {
            const {
                IComposerDataService: n
              } = await Promise.resolve().then(() => (rl(), H3n)),
              {
                IModelConfigService: i
              } = await Promise.resolve().then(() => (Vw(), rYi)),
              r = this._instantiationService.invokeFunction(o => ({
                composerDataService: o.get(n),
                modelConfigService: o.get(i)
              })),
              s = await r.composerDataService.getComposerHandleById(e);
            if (s === void 0 || TD_(r, s, t)) return;
            r.modelConfigService.setModelConfigForComposer(s, ED_(t)), this._logService.info(`[AgentHostService] composer adopted the remote send's model session=${e} modelId=${t.modelId} maxMode=${t.maxMode ?? "(unchanged)"}`);
          } catch (n) {
            this._logService.warn(`[AgentHostService] could not adopt the remote send's model into the composer session=${e}`, n);
          }
        }
        async _requestedModelForComposer(e) {
          if (this._instantiationService === void 0) return;
          const {
              IComposerDataService: t
            } = await Promise.resolve().then(() => (rl(), H3n)),
            {
              IAIService: n
            } = await Promise.resolve().then(() => (eh(), qhh)),
            {
              IModelConfigService: i
            } = await Promise.resolve().then(() => (Vw(), rYi)),
            r = this._instantiationService.invokeFunction(a => ({
              composerDataService: a.get(t),
              aiService: a.get(n),
              modelConfigService: a.get(i),
              logService: this._logService
            })),
            s = await r.composerDataService.getComposerHandleById(e);
          if (s === void 0) return;
          const o = await r.aiService.getModelDetails({
            composerId: e
          });
          return LDo(r, o, s);
        }
        noteLocalStop(e, t) {
          this._rootSessionMirror?.noteLocalStop(e, t);
        }
        _startDeferredTrayMirrors(e) {
          this._deferredMirrorSessionIds.delete(e) && (this._backgroundWorkMirror?.ensureWatch(e), this._completionMirror?.ensureWatch(e));
        }
        forgetSession(e) {
          this._backgroundWorkMirror?.stop(e), this._completionMirror?.stop(e), this._childSessionMirror?.forgetSession(e), this._rootSessionMirror?.forgetSession(e), this._interactionMirrors.get(e)?.dispose(), this._interactionMirrors.delete(e), this._createdSessions.delete(e), this._prewarmedSessions.delete(e), this._deferredMirrorSessionIds.delete(e), this._lastEventIds.delete(e), this._sessionTurnLifecycleWatches.forgetSession(e);
        }
        async executeTurn(e) {
          const t = e.conversationId;
          this._rootSessionMirror?.markLocalExecution(t);
          try {
            let n = e,
              i = e.runOptions.generationUUID;
            (i === void 0 || !Kbn(i)) && (i = zn(), n = {
              ...e,
              runOptions: {
                ...e.runOptions,
                generationUUID: i
              }
            });
            let r = !1,
              s = !1,
              o = 0;
            const a = {
                networkPhaseDelivered: !1
              },
              c = () => {
                s && (e.runOptions.onConnectionStateChange?.({
                  state: "connected"
                }), s = !1);
              };
            for (;;) {
              this._throwIfRecoveryAbandoned(e, "while waiting for the agent host bridge to be recreated");
              const l = {
                turnStarted: !1,
                currentTurnId: i
              };
              let u = !1;
              try {
                await this._executeTurn(n, t, l, a, c), c();
                return;
              } catch (h) {
                this._bridgeRecovery.snapshotPresenceAtFailure(l);
                const p = this._cancelledIfAbortedPreSend(h, l, e);
                if (p !== void 0) throw p;
                if (this._isTurnAborted(e)) throw h instanceof vb ? h : new vb("Cancelled while awaiting host turn events.");
                const g = this._bridgeRecovery.isRetryableAfterSend(h, l);
                if (!this._bridgeRecovery.isRetryableBeforeSend(h, l) && !g) throw this._bridgeRecovery.upgradeToRetriableError(h, l) ?? h;
                if (this._store.isDisposed) throw this._bridgeRecovery.upgradeToRetriableError(h, l) ?? h;
                if (g && (r = !0), o++, o > this._bridgeRecovery.maxAttempts) throw gOo(h, r ? "mid_turn" : "pre_send");
                s = !0, e.runOptions.onConnectionStateChange?.({
                  state: "reconnecting",
                  attempt: o,
                  trigger: {
                    errorClass: "RetriableError",
                    countAsTransportError: !0
                  }
                });
                const v = () => this._throwIfRecoveryAbandoned(e, "while waiting for the agent host bridge to be recreated");
                let b = await this._bridgeRecovery.waitForRecovery(e, v);
                for (b || this._bridgeRecovery.recordTimeout(h); !b && o < this._bridgeRecovery.maxAttempts;) await this._bridgeRecovery.backoff(o, e), o++, e.runOptions.onConnectionStateChange?.({
                  state: "reconnecting",
                  attempt: o,
                  trigger: {
                    errorClass: "RetriableError",
                    countAsTransportError: !0
                  }
                }), b = await this._bridgeRecovery.waitForRecovery(e, v), b || this._bridgeRecovery.recordTimeout(h);
                if (!b) throw gOo(h, r ? "mid_turn" : "pre_send");
                this._throwIfRecoveryAbandoned(e, "while waiting for the agent host bridge to be recreated"), this._logService.info(r ? `[AgentHostService] agent host bridge restored; resuming the in-flight turn from checkpoint for session=${t}` : `[AgentHostService] agent host bridge restored; retrying the pre-send turn for session=${t}`), this._metricsService?.increment({
                  stat: fOo,
                  tags: {
                    outcome: r ? "retried_resume" : "retried"
                  }
                }), e.conversationActionManager.resetStream(), r && (i = l.currentTurnId, n = await this._resumeParamsAfterRepair(e, {
                  sessionId: t,
                  turnId: i
                })), u = !0;
              } finally {
                !l.turnStarted && !u && this._startDeferredTrayMirrors(t);
              }
            }
          } finally {
            this._rootSessionMirror?.unmarkLocalExecution(t);
          }
        }
        _isTurnAborted(e) {
          return e.abortController.signal.aborted || e.conversationActionManager.signal.aborted || e.ctx.signal?.aborted === !0;
        }
        _throwIfRecoveryAbandoned(e, t) {
          if (this._isTurnAborted(e) || this._store.isDisposed) throw new vb(`Cancelled ${t}.`);
        }
        async _resumeParamsAfterRepair(e, {
          sessionId: t,
          turnId: n
        }) {
          const i = kB_(e.action);
          try {
            await kch(e.ctx, i, e.resourceAccessor, t);
          } catch (r) {
            if (this._throwIfRecoveryAbandoned(e, "while hydrating request context for repair resume"), Ia(r) || r instanceof vb) throw r instanceof vb ? r : new vb("Cancelled while hydrating request context for repair resume.");
            this._logService.warn("[AgentHostService] failed to hydrate request context for repair resume; using the original action context", r);
          }
          return this._throwIfRecoveryAbandoned(e, "while hydrating request context for repair resume"), {
            ...e,
            action: i,
            runOptions: {
              ...e.runOptions,
              generationUUID: n
            }
          };
        }
        _cancelledIfAbortedPreSend(e, t, n) {
          if (!(t.turnStarted || e instanceof vb || !this._isTurnAborted(n))) return new vb("Cancelled while the send was waiting on the agent host.");
        }
        async _awaitTeardownBounded(e, t) {
          if (e === void 0) return;
          const n = e.then(() => !0, r => (this._logService.warn(`[AgentHostService] ${t} failed during turn teardown`, r), !0));
          (await op(n, this._teardownTimeoutMs)) === void 0 && this._logService.warn(`[AgentHostService] ${t} did not settle within ${this._teardownTimeoutMs}ms during turn teardown; abandoning it`);
        }
        _encodeSendActionRequest(e) {
          return this._sendActionEncoder.encode(e);
        }
        _encodePrimarySendActionRequest(e, t, n) {
          return this._encodeSendActionRequest(new AKt({
            sessionId: t,
            action: e.action,
            modelId: n,
            modelDetails: e.modelDetails,
            requestedModel: e.runOptions.requestedModel,
            baseHistory: e.historyRewrite === !0 ? e.conversationState : void 0,
            turnOptions: AOo(e.runOptions, {
              subagentSmartModeAutoRun: e.subagentSmartModeAutoRun
            }),
            requestContextDecoration: e.requestContextDecoration
          }));
        }
        async _executeTurn(e, t, n, i, r) {
          const s = AbortSignal.any([e.abortController.signal, e.conversationActionManager.signal, e.ctx.signal]);
          if (s.aborted) throw new vb("Cancelled before host execution started.");
          const o = e.runOptions.requestedModel,
            a = e.modelDetails?.modelId ?? o?.modelId;
          if (!a) throw new Error("[AgentHostService] Missing model id for host-backed agent execution");
          const c = e.modelDetails,
            l = AOo(e.runOptions, {
              subagentSmartModeAutoRun: e.subagentSmartModeAutoRun
            }),
            u = bTe(e.ctx),
            h = u === void 0 ? void 0 : {
              traceId: u.traceId,
              spanId: u.spanId,
              traceFlags: u.traceFlags
            },
            p = performance.now(),
            g = [this._bridgeWait.waitUntilRegistered(s)],
            f = Promise.all(g),
            v = this._encodePrimarySendActionRequest(e, t, a),
            b = this._sendActionEncoder.lastByteSnapshot();
          await f;
          const y = performance.now() - p,
            w = e.runOptions.onNetworkPhaseStart !== void 0 || e.runOptions.onPreSendTimings !== void 0 || e.runOptions.onHeader !== void 0 || e.runOptions.onConnectionStateChange !== void 0 || e.runOptions.onFirstMessage !== void 0 || e.runOptions.onFirstMessageNetwork !== void 0 || e.runOptions.onFirstNonHeartbeatResponse !== void 0 || e.runOptions.onTtftBreakdown !== void 0 || e.runOptions.onGatewayRequest !== void 0 || e.runOptions.onTurnRuntimeSelected !== void 0,
            E = performance.now();
          await e5_(this._ensureSession(t, e, s), s);
          const x = performance.now() - E;
          n.registrationGenerationAtStart = this._providerService.getRegistrationDiagnostics?.()?.generation;
          const A = new y$e({
            sessionId: t,
            lastEventId: this._lastEventIds.get(t),
            turnId: n.currentTurnId
          });
          let M,
            D,
            L = 0,
            O = Promise.resolve(),
            F,
            H = 0;
          const B = this._sessionTurnLifecycleWatches.bindExecution({
            sessionId: t,
            runOptions: e.runOptions,
            delivery: i,
            getPreSendTimings: () => ({
              bridgeWaitMs: y,
              ensureSessionMs: x,
              lifecycleReadyMs: L,
              sendActionMs: H,
              sendActionResolvedAt: F,
              requestContextByteSnapshot: b
            })
          });
          let G,
            j,
            q = !1;
          const z = [],
            Y = new Map(),
            Z = new Map();
          let X = !1,
            K;
          const Q = async () => {
              const oe = G;
              if (oe !== void 0 && j !== oe) {
                j = oe;
                const ce = eGh(s),
                  le = JB_(s);
                await this._awaitTeardownBounded(this._providerService.cancelQueuedTurn(new Lrr({
                  sessionId: t,
                  turnId: oe,
                  reason: ce,
                  initiatedBy: le
                }).toBinary()), "cancelling the queued host turn"), await this._awaitTeardownBounded(this._providerService.interruptTurn(new Yit({
                  sessionId: t,
                  turnId: oe,
                  reason: ce,
                  initiatedBy: le
                }).toBinary()), "interrupting the host turn");
              }
              q || (q = !0, await this._awaitTeardownBounded(M?.return?.(), "attach stream close")), B.cancel();
            },
            te = () => {
              Q();
            };
          s.addEventListener("abort", te, {
            once: !0
          });
          let ee = this._interactionMirrors.get(t);
          if (ee === void 0) {
            const oe = new por(t, this._providerService, this._logService, () => {
              this._interactionMirrors.get(t) === oe && this._interactionMirrors.delete(t);
            });
            ee = oe, this._interactionMirrors.set(t, oe);
          }
          let ne = 0;
          try {
            ne = performance.now();
            const oe = this._providerService.sendAction(v, h);
            ee.bindSurface(e), w && (O = this._sessionTurnLifecycleWatches.beginReady(t, s).then(Ce => {
              L = Ce;
            })), O.catch(() => {}), M = this._providerService.attachSession(A.toBinary())[Symbol.asyncIterator](), D = M.next();
            const ce = await oe;
            if (F = performance.now(), H = F - ne, n.turnStarted = !0, this._childSessionMirror?.ensureDiscovery(), this._startDeferredTrayMirrors(t), r?.(), G = n4n.fromBinary(ce).turnId, !G) throw new Error("[AgentHostService] Host-backed agent execution did not return a turn id");
            n.currentTurnId = G, w && B.startPump(() => G), B.flushDeferredNetworkPhase(), B.flushPending(G);
            const le = async Ce => {
              const ye = l.clone();
              ye.generationUuid = zn(), n.currentTurnId = ye.generationUuid;
              const ke = await this._providerService.sendAction(this._encodeSendActionRequest(new AKt({
                  sessionId: t,
                  action: Ce,
                  modelId: a,
                  modelDetails: c,
                  requestedModel: o,
                  turnOptions: ye,
                  requestContextDecoration: e.requestContextDecoration
                })), h),
                Re = n4n.fromBinary(ke).turnId;
              if (!Re) throw new Error("[AgentHostService] Host-backed follow-up turn did not return a turn id");
              G = Re, n.currentTurnId = Re, B.flushPending(Re);
              const Ne = Ce.action.case === "userMessageAction" ? Ce.action.value.userMessage : void 0;
              return Ne !== void 0 && e.conversationActionManager.markMessageAsProcessed(Ne), Re;
            };
            let ue;
            const de = async () => {
                let Ce,
                  ye = !0;
                for (let ke = ue; ke !== void 0 && ke !== Ce; ke = ue) Ce = ke, ye = await ke.then(() => !0, () => !1);
                return ye ? n.currentTurnId : void 0;
              },
              pe = Ce => {
                for (const ye of Y.values()) if (ye === Ce) return !0;
                for (const ye of Z.values()) if (ye === Ce) return !0;
                return !1;
              },
              fe = async Ce => {
                try {
                  await this._providerService.interruptTurn(new Yit({
                    sessionId: t,
                    turnId: Ce,
                    reason: "User submitted a follow-up message",
                    initiatedBy: pae.FOLLOW_UP
                  }).toBinary());
                } catch (ye) {
                  this._logService.warn("[AgentHostService] interrupting host turn for a follow-up message failed", ye);
                }
              },
              me = async () => {
                const Ce = G;
                !X || Ce === void 0 || s.aborted || pe(Ce) || (X = !1, await fe(Ce));
              };
            if (K = e.conversationActionManager.run(e.ctx, {
              write: async Ce => {
                if (Ce.action.case === "injectContextAction") {
                  const ye = await de();
                  if (ye === void 0 || s.aborted) return;
                  Ce.action.value.expectedRunId = ye, this._logService.info(`[AgentHostService] steering InjectContext via sendAction into turnId=${ye}`), await this._providerService.sendAction(new AKt({
                    sessionId: t,
                    action: Ce,
                    modelId: a,
                    modelDetails: c,
                    requestedModel: o,
                    turnOptions: l,
                    requestContextDecoration: e.requestContextDecoration
                  }).toBinary(), h);
                  return;
                }
                if (Ce.action.case === "userMessageAction") {
                  if (z.push(Ce), (await de()) === void 0 || s.aborted) return;
                  X = !0, await me();
                  return;
                }
                Ce.action.case !== "cancelAction" && this._logService.warn("[AgentHostService] dropping conversation action with no host delivery path", {
                  sessionId: t,
                  actionCase: Ce.action.case
                });
              }
            }), s.aborted) throw await Q(), new vb("Cancelled before host turn started.");
            for (;;) {
              if (M === void 0) throw new Error("[AgentHostService] attach stream was not opened after sendAction");
              const Ce = await (D ?? M.next());
              if (D = void 0, Ce.done) throw s.aborted ? new vb("Cancelled while awaiting host turn events.") : new Error("[AgentHostService] Agent host event stream ended before the turn completed; please retry.");
              const ye = Ce.value,
                ke = wEe.fromBinary(ye);
              switch (this._lastEventIds.set(t, ke.eventId), ke.event.case) {
                case "interactionUpdate":
                  {
                    const Re = ke.event.value;
                    await e.interactionListener.sendUpdate(e.ctx, Re), Re.message.case === "toolCallCompleted" && (Z.delete(Re.message.value.callId), await me());
                    break;
                  }
                case "conversationState":
                  {
                    await e.checkpointHandler.handleCheckpoint(e.ctx, ke.event.value);
                    break;
                  }
                case "turnInteractionsSuperseded":
                  {
                    const Re = ke.event.value.continuation;
                    switch (Re.case) {
                      case "replayActionFromState":
                        await e.onInteractionHistorySuperseded?.({
                          case: "replayActionFromState",
                          state: Re.value
                        });
                        break;
                      case "resumeFromCheckpoint":
                        await e.onInteractionHistorySuperseded?.({
                          case: "resumeFromCheckpoint",
                          state: Re.value
                        });
                        break;
                      case void 0:
                        throw new Error("[AgentHostService] interaction supersession event is missing its continuation");
                      default:
                        {
                          const Ne = Re;
                          throw new Error(`[AgentHostService] unhandled interaction supersession continuation: ${JSON.stringify(Ne)}`);
                        }
                    }
                    break;
                  }
                case "turnStarted":
                  ke.event.value.turnId !== G && this._logService.warn("[AgentHostService] host turnStarted event mismatched turnId", {
                    sessionId: t,
                    expectedTurnId: G,
                    actualTurnId: ke.event.value.turnId
                  });
                  break;
                case "turnAwaitingInput":
                  {
                    const {
                      interactionId: Re,
                      question: Ne
                    } = ke.event.value;
                    if (!Re || Ne.case === void 0) throw new Error("[AgentHostService] Host interaction event is missing its interaction id or question");
                    if (Y.set(Re, ke.event.value.turnId), Ne.case === "interactionQuery" && Ne.value.query.case === "askQuestionInteractionQuery") {
                      const Ke = Ne.value.query.value.toolCallId;
                      Ke && Z.set(Ke, ke.event.value.turnId);
                    }
                    ee.observeSessionEvent(ke);
                    break;
                  }
                case "interactionResolved":
                  {
                    Y.delete(ke.event.value.interactionId), ee.observeSessionEvent(ke), await me();
                    break;
                  }
                case "turnSettled":
                  if (ke.event.value.turnId === G) {
                    await B.waitForFinished(G), X = !1;
                    const Re = ke.event.value.outcome;
                    if (!s.aborted && (Re === jZ.COMPLETED || Re === jZ.INTERRUPTED)) {
                      const Ne = z.shift();
                      if (Ne !== void 0) {
                        if (ue = le(Ne), await ue, s.aborted) throw await Q(), new vb("Cancelled while starting host follow-up turn.");
                        break;
                      }
                    }
                    switch (Re) {
                      case jZ.COMPLETED:
                        return;
                      case jZ.FAILED:
                        throw QB_(ke.event.value);
                      case jZ.INTERRUPTED:
                        throw new vb(ke.event.value.detail ?? "host turn interrupted");
                      default:
                        throw new Error("[AgentHostService] host turn settled with unspecified outcome");
                    }
                  }
                  break;
                case "subagentStarted":
                  {
                    const Re = ke.event.value;
                    this._childSessionMirror?.onSubagentStarted({
                      parentSessionId: t,
                      childSessionId: Re.childSessionId,
                      parentToolCallId: Re.parentToolCallId,
                      rootSessionId: Re.rootSessionId,
                      turnId: Re.turnId
                    });
                    break;
                  }
                case "backgroundTaskCompleted":
                  break;
                case void 0:
                  throw new Error("[AgentHostService] Received agent-host session event without a payload");
                default:
                  {
                    const Re = ke.event;
                    throw new Error(`Unhandled agent-host session event: ${JSON.stringify(Re)}`);
                  }
              }
            }
          } finally {
            this._bridgeRecovery.snapshotPresenceAtFailure(n), s.removeEventListener("abort", te), e.conversationActionManager.close(), D?.catch(() => {}), await this._awaitTeardownBounded(K, "conversation action pump"), await this._awaitTeardownBounded(M?.return?.(), "attach stream close"), B.cancel(), await this._awaitTeardownBounded(B.pump, "turn lifecycle pump"), B.dispose();
          }
        }
        prewarmSession(e, t = "submit") {
          if (this._store.isDisposed || this._createdSessions.has(e) || this._prewarmedSessions.has(e) || this._sessionHydrateInFlight.has(e)) return;
          const n = this._prewarmSession(e).finally(() => {
            this._sessionHydrateInFlight.get(e) === n && this._sessionHydrateInFlight.delete(e);
          });
          this._sessionHydrateInFlight.set(e, n), n.then(i => {
            i === "hydrated" && (this._createdSessions.has(e) ? this._prewarmedSessions.delete(e) : (this._prewarmedSessions.add(e), this._createdSessions.add(e), this._deferredMirrorSessionIds.add(e))), this._metricsService?.increment({
              stat: "cursor.agent_host.session_prewarm",
              tags: {
                outcome: i,
                trigger: t
              }
            });
          }, i => {
            this._store.isDisposed || (this._logService.debug("[AgentHostService] session prewarm failed; the turn will redo session setup", i), this._metricsService?.increment({
              stat: "cursor.agent_host.session_prewarm",
              tags: {
                outcome: "failed",
                trigger: t
              }
            }));
          });
        }
        async _awaitSessionHydrateInFlight(e) {
          const t = this._sessionHydrateInFlight.get(e);
          if (t !== void 0) try {
            await t;
          } catch {}
        }
        async _prewarmSession(e) {
          const t = AbortSignal.any([AbortSignal.timeout(this._sessionPrewarmTimeoutMs), this._lifetimeAbort.signal]);
          if (await this._providerService.waitForProviderRegistration?.(t), this._store.isDisposed || this._store.isDisposed || this._createdSessions.has(e)) return "noop";
          const n = await this._providerService.ensureLoaded(e);
          return this._store.isDisposed || this._createdSessions.has(e) ? "noop" : n ? "hydrated" : "noop";
        }
        async _ensureSession(e, t, n) {
          await this._providerService.waitForProviderRegistration?.(n);
          let i = this._createdSessions.has(e) && this._prewarmedSessions.has(e);
          if (this._createdSessions.has(e) && !i) {
            this._deferredMirrorSessionIds.add(e);
            return;
          }
          const r = t.resourceAccessor.agentHostSessionOptionsBase;
          if (!r) throw new Error("[AgentHostService] Missing host session bootstrap options on resource accessor");
          if (i) {
            await this._createOrRebindHostSession(e, t, r, !1), this._prewarmedSessions.delete(e);
            return;
          }
          const s = t.action.action.case === "resumeAction" || (t.conversationState.turns?.length ?? 0) > 0;
          if (i = this._createdSessions.has(e) && this._prewarmedSessions.has(e), i) {
            await this._createOrRebindHostSession(e, t, r, !1), this._prewarmedSessions.delete(e);
            return;
          }
          let o = !s;
          if (s && ((await this._providerService.ensureLoaded(e)) || (o = !0)), !s && (await this._awaitSessionHydrateInFlight(e), i = this._createdSessions.has(e) && this._prewarmedSessions.has(e), i)) {
            await this._createOrRebindHostSession(e, t, r, !1), this._prewarmedSessions.delete(e), this._deferredMirrorSessionIds.add(e);
            return;
          }
          await this._createOrRebindHostSession(e, t, r, o), this._createdSessions.add(e), this._prewarmedSessions.delete(e), this._deferredMirrorSessionIds.add(e);
        }
        async _createOrRebindHostSession(e, t, n, i) {
          const r = t.blobStore;
          try {
            await this._providerService.createSession(e, {
              ...n,
              ...(i ? {
                initialHistory: t.conversationState.toBinary()
              } : {}),
              getBlob: s => r.getBlob(Vh(), s),
              setBlob: async ({
                blobId: s,
                blobData: o,
                locallyOnly: a
              }) => {
                if (a) {
                  await r.setBlobLocallyOnly(Vh(), s, o);
                  return;
                }
                await r.setBlob(Vh(), s, o);
              }
            });
          } catch (s) {
            if (!(s instanceof Error) || !/agent host session already exists/i.test(s.message)) throw s;
          }
        }
      }