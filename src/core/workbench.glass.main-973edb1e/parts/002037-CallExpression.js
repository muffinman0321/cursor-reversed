E(), Xn(), qt(), bi(), Ve(), ta(), kt(), Un(), Xi(), Ype(), kAi(), bs(), rp(), Iie(), xd0(), D9f(), Ef(), dV(), Su(), I$(), q1l(), Rd0(), Fd0(), $d0(), _ms(), qd0(), Xd0(), Uvl(), MO(), cbl(), P9f(), Jd0(), eh0(), D9f(), PYt = Qn("agentHostService"), HSl = 5e3, WSl = 3e4, GSl = class extends at {
        constructor(t, e, n, i) {
          super(), this._providerService = t, this._logService = e, this._createdSessions = new Set(), this._lastEventIds = new Map(), this._interactionMirrors = new Map(), this._deferredMirrorSessionIds = new Set(), this._sessionHydrateInFlight = new Map(), this._prewarmedSessions = new Set(), this._lifetimeAbort = new AbortController(), this._sendActionEncoder = new TBf(o => this._logService.warn(o));
          const r = n !== void 0 && typeof n == "object" && !("upsertSubagentWork" in n) ? n : {
              backgroundWorkService: n,
              restartDelayMs: i
            },
            s = r.backgroundWorkService;
          this._teardownTimeoutMs = r.teardownTimeoutMs ?? HSl, this._sessionTurnLifecycleWatches = new yBf(this._providerService, r.turnFinishedWaitMs), this._sessionPrewarmTimeoutMs = r.sessionPrewarmTimeoutMs ?? WSl, this._metricsService = r.metricsService, this._bridgeWait = new gms({
            initialTimeoutMs: r.bridgeWaitInitialTimeoutMs,
            retryTimeoutMs: r.bridgeWaitRetryTimeoutMs,
            maxAttempts: r.bridgeWaitMaxAttempts
          }, this._providerService, this._logService, r.metricsService, r.experimentService), this._bridgeRecovery = new fms({
            isDisposed: () => this._store.isDisposed,
            signal: this._lifetimeAbort.signal
          }, {
            windowMs: r.bridgeRecoveryWindowMs,
            maxAttempts: r.bridgeRecoveryMaxAttempts,
            backoffMs: r.bridgeRecoveryBackoffMs
          }, this._providerService, this._logService, r.metricsService), this._instantiationService = r.instantiationService, this._backgroundWorkMirror = s ? new O9f(this._providerService, s, this._logService, r.restartDelayMs) : void 0, this._completionMirror = s ? new nBf(this._providerService, s, this._logService, {
            restartDelayMs: r.restartDelayMs,
            waitForCompletionDelivery: (o, a) => this._childSessionMirror?.waitForChildHydration(o, a),
            onSubagentCompletion: o => {
              const a = Xs0(o);
              a && r.backgroundSubagentStopHook?.run(a);
            }
          }) : void 0, r.childSessionMirror ? (this._childSessionMirror = r.childSessionMirror, this._ownsChildSessionMirror = !1) : r.instantiationService || r.childSessionAdoptionServices ? (this._childSessionMirror = new J9f(this._providerService, this._logService, r.instantiationService, s, r.childSessionAdoptionServices), this._ownsChildSessionMirror = !0) : (this._childSessionMirror = void 0, this._ownsChildSessionMirror = !1), this._childAdoptionListener = this._childSessionMirror && this._completionMirror ? this._childSessionMirror.registerAdoptionListener({
            onChildAdopted: o => this._completionMirror?.ensureWatch(o),
            onChildRemoved: o => this._completionMirror?.stop(o)
          }) : at.None, this._rootSessionMirror = r.instantiationService || r.childSessionAdoptionServices ? new _Bf(this._providerService, this._logService, this._lastEventIds, r.instantiationService, r.childSessionAdoptionServices, {
            onSubagentStarted: o => this._childSessionMirror?.onSubagentStarted(o),
            interactionMirrors: this._interactionMirrors
          }) : void 0, this._providerRegistrationListener = this._providerService.onDidChangeRegistration?.(() => {
            this._backgroundWorkMirror?.stopAll(), this._completionMirror?.stopAll(), this._childSessionMirror?.stopAll(), this._rootSessionMirror?.stopAll(), this._createdSessions.clear(), this._prewarmedSessions.clear(), this._deferredMirrorSessionIds.clear(), this._lastEventIds.clear(), this._sessionTurnLifecycleWatches.disposeAll();
            for (const o of this._interactionMirrors.values()) o.dispose();
            this._interactionMirrors.clear();
          }) ?? at.None, this._register(On(() => this._lifetimeAbort.abort())), this._register(this._providerRegistrationListener), this._register(this._childAdoptionListener), this._backgroundWorkMirror && this._register(this._backgroundWorkMirror), this._completionMirror && this._register(this._completionMirror), this._ownsChildSessionMirror && this._childSessionMirror && this._register(this._childSessionMirror), this._rootSessionMirror && this._register(this._rootSessionMirror), this._register(On(() => x1(...this._interactionMirrors.values()))), this._register(On(() => {
            this._ownsChildSessionMirror || this._childSessionMirror?.stopAll(), this._createdSessions.clear(), this._prewarmedSessions.clear(), this._deferredMirrorSessionIds.clear(), this._lastEventIds.clear(), this._sessionTurnLifecycleWatches.disposeAll(), this._interactionMirrors.clear();
          }));
        }
        get childSessionMirrorForTest() {
          return this._childSessionMirror;
        }
        async prepareRemoteSend(t) {
          this._rootSessionMirror?.onRemoteSendMessage(t.sessionId), this._childSessionMirror?.ensureDiscovery(), this._backgroundWorkMirror?.ensureWatch(t.sessionId), this._completionMirror?.ensureWatch(t.sessionId);
          const e = Hi0(t);
          if (e !== void 0) {
            await this._adoptRemoteSendModel(t.sessionId, e);
            return;
          }
          if (!(t.modelId || t.modelDetails !== void 0 || t.requestedModel !== void 0)) try {
            const n = await this._requestedModelForComposer(t.sessionId);
            if (n === void 0) return;
            t.modelId = n.modelId, t.requestedModel = n;
          } catch (n) {
            this._logService.warn(`[AgentHostService] could not resolve the composer model for remote send session=${t.sessionId}`, n);
          }
        }
        async _adoptRemoteSendModel(t, e) {
          if (this._instantiationService !== void 0) try {
            const {
                IComposerDataService: n
              } = await Promise.resolve().then(() => (Hl(), uEi)),
              {
                IModelConfigService: i
              } = await Promise.resolve().then(() => (qf(), Gns)),
              r = this._instantiationService.invokeFunction(o => ({
                composerDataService: o.get(n),
                modelConfigService: o.get(i)
              })),
              s = await r.composerDataService.getComposerHandleById(t);
            if (s === void 0 || Wi0(r, s, e)) return;
            r.modelConfigService.setModelConfigForComposer(s, Gi0(e)), this._logService.info(`[AgentHostService] composer adopted the remote send's model session=${t} modelId=${e.modelId} maxMode=${e.maxMode ?? "(unchanged)"}`);
          } catch (n) {
            this._logService.warn(`[AgentHostService] could not adopt the remote send's model into the composer session=${t}`, n);
          }
        }
        async _requestedModelForComposer(t) {
          if (this._instantiationService === void 0) return;
          const {
              IComposerDataService: e
            } = await Promise.resolve().then(() => (Hl(), uEi)),
            {
              IAIService: n
            } = await Promise.resolve().then(() => (jc(), jsf)),
            {
              IModelConfigService: i
            } = await Promise.resolve().then(() => (qf(), Gns)),
            r = this._instantiationService.invokeFunction(a => ({
              composerDataService: a.get(e),
              aiService: a.get(n),
              modelConfigService: a.get(i),
              logService: this._logService
            })),
            s = await r.composerDataService.getComposerHandleById(t);
          if (s === void 0) return;
          const o = await r.aiService.getModelDetails({
            composerId: t
          });
          return Bvl(r, o, s);
        }
        noteLocalStop(t, e) {
          this._rootSessionMirror?.noteLocalStop(t, e);
        }
        _startDeferredTrayMirrors(t) {
          this._deferredMirrorSessionIds.delete(t) && (this._backgroundWorkMirror?.ensureWatch(t), this._completionMirror?.ensureWatch(t));
        }
        forgetSession(t) {
          this._backgroundWorkMirror?.stop(t), this._completionMirror?.stop(t), this._childSessionMirror?.forgetSession(t), this._rootSessionMirror?.forgetSession(t), this._interactionMirrors.get(t)?.dispose(), this._interactionMirrors.delete(t), this._createdSessions.delete(t), this._prewarmedSessions.delete(t), this._deferredMirrorSessionIds.delete(t), this._lastEventIds.delete(t), this._sessionTurnLifecycleWatches.forgetSession(t);
        }
        async executeTurn(t) {
          const e = t.conversationId;
          this._rootSessionMirror?.markLocalExecution(e);
          try {
            let n = t,
              i = t.runOptions.generationUUID;
            (i === void 0 || !A9t(i)) && (i = xi(), n = {
              ...t,
              runOptions: {
                ...t.runOptions,
                generationUUID: i
              }
            });
            let r = !1,
              s = !1,
              o = 0;
            const a = {
                networkPhaseDelivered: !1
              },
              l = () => {
                s && (t.runOptions.onConnectionStateChange?.({
                  state: "connected"
                }), s = !1);
              };
            for (;;) {
              this._throwIfRecoveryAbandoned(t, "while waiting for the agent host bridge to be recreated");
              const c = {
                turnStarted: !1,
                currentTurnId: i
              };
              let u = !1;
              try {
                await this._executeTurn(n, e, c, a, l), l();
                return;
              } catch (d) {
                this._bridgeRecovery.snapshotPresenceAtFailure(c);
                const h = this._cancelledIfAbortedPreSend(d, c, t);
                if (h !== void 0) throw h;
                if (this._isTurnAborted(t)) throw d instanceof IS ? d : new IS("Cancelled while awaiting host turn events.");
                const p = this._bridgeRecovery.isRetryableAfterSend(d, c);
                if (!this._bridgeRecovery.isRetryableBeforeSend(d, c) && !p) throw this._bridgeRecovery.upgradeToRetriableError(d, c) ?? d;
                if (this._store.isDisposed) throw this._bridgeRecovery.upgradeToRetriableError(d, c) ?? d;
                if (p && (r = !0), o++, o > this._bridgeRecovery.maxAttempts) throw CSl(d, r ? "mid_turn" : "pre_send");
                s = !0, t.runOptions.onConnectionStateChange?.({
                  state: "reconnecting",
                  attempt: o,
                  trigger: {
                    errorClass: "RetriableError",
                    countAsTransportError: !0
                  }
                });
                const g = () => this._throwIfRecoveryAbandoned(t, "while waiting for the agent host bridge to be recreated");
                let _ = await this._bridgeRecovery.waitForRecovery(t, g);
                for (_ || this._bridgeRecovery.recordTimeout(d); !_ && o < this._bridgeRecovery.maxAttempts;) await this._bridgeRecovery.backoff(o, t), o++, t.runOptions.onConnectionStateChange?.({
                  state: "reconnecting",
                  attempt: o,
                  trigger: {
                    errorClass: "RetriableError",
                    countAsTransportError: !0
                  }
                }), _ = await this._bridgeRecovery.waitForRecovery(t, g), _ || this._bridgeRecovery.recordTimeout(d);
                if (!_) throw CSl(d, r ? "mid_turn" : "pre_send");
                this._throwIfRecoveryAbandoned(t, "while waiting for the agent host bridge to be recreated"), this._logService.info(r ? `[AgentHostService] agent host bridge restored; resuming the in-flight turn from checkpoint for session=${e}` : `[AgentHostService] agent host bridge restored; retrying the pre-send turn for session=${e}`), this._metricsService?.increment({
                  stat: TSl,
                  tags: {
                    outcome: r ? "retried_resume" : "retried"
                  }
                }), t.conversationActionManager.resetStream(), r && (i = c.currentTurnId, n = await this._resumeParamsAfterRepair(t, {
                  sessionId: e,
                  turnId: i
                })), u = !0;
              } finally {
                !c.turnStarted && !u && this._startDeferredTrayMirrors(e);
              }
            }
          } finally {
            this._rootSessionMirror?.unmarkLocalExecution(e);
          }
        }
        _isTurnAborted(t) {
          return t.abortController.signal.aborted || t.conversationActionManager.signal.aborted || t.ctx.signal?.aborted === !0;
        }
        _throwIfRecoveryAbandoned(t, e) {
          if (this._isTurnAborted(t) || this._store.isDisposed) throw new IS(`Cancelled ${e}.`);
        }
        async _resumeParamsAfterRepair(t, {
          sessionId: e,
          turnId: n
        }) {
          const i = Id0(t.action);
          try {
            await Stf(t.ctx, i, t.resourceAccessor, e);
          } catch (r) {
            if (this._throwIfRecoveryAbandoned(t, "while hydrating request context for repair resume"), Ra(r) || r instanceof IS) throw r instanceof IS ? r : new IS("Cancelled while hydrating request context for repair resume.");
            this._logService.warn("[AgentHostService] failed to hydrate request context for repair resume; using the original action context", r);
          }
          return this._throwIfRecoveryAbandoned(t, "while hydrating request context for repair resume"), {
            ...t,
            action: i,
            runOptions: {
              ...t.runOptions,
              generationUUID: n
            }
          };
        }
        _cancelledIfAbortedPreSend(t, e, n) {
          if (!(e.turnStarted || t instanceof IS || !this._isTurnAborted(n))) return new IS("Cancelled while the send was waiting on the agent host.");
        }
        async _awaitTeardownBounded(t, e) {
          if (t === void 0) return;
          const n = t.then(() => !0, r => (this._logService.warn(`[AgentHostService] ${e} failed during turn teardown`, r), !0));
          (await Xd(n, this._teardownTimeoutMs)) === void 0 && this._logService.warn(`[AgentHostService] ${e} did not settle within ${this._teardownTimeoutMs}ms during turn teardown; abandoning it`);
        }
        _encodeSendActionRequest(t) {
          return this._sendActionEncoder.encode(t);
        }
        _encodePrimarySendActionRequest(t, e, n) {
          return this._encodeSendActionRequest(new klt({
            sessionId: e,
            action: t.action,
            modelId: n,
            modelDetails: t.modelDetails,
            requestedModel: t.runOptions.requestedModel,
            baseHistory: t.historyRewrite === !0 ? t.conversationState : void 0,
            turnOptions: $Sl(t.runOptions, {
              subagentSmartModeAutoRun: t.subagentSmartModeAutoRun
            }),
            requestContextDecoration: t.requestContextDecoration
          }));
        }
        async _executeTurn(t, e, n, i, r) {
          const s = AbortSignal.any([t.abortController.signal, t.conversationActionManager.signal, t.ctx.signal]);
          if (s.aborted) throw new IS("Cancelled before host execution started.");
          const o = t.runOptions.requestedModel,
            a = t.modelDetails?.modelId ?? o?.modelId;
          if (!a) throw new Error("[AgentHostService] Missing model id for host-backed agent execution");
          const l = t.modelDetails,
            c = $Sl(t.runOptions, {
              subagentSmartModeAutoRun: t.subagentSmartModeAutoRun
            }),
            u = BFe(t.ctx),
            d = u === void 0 ? void 0 : {
              traceId: u.traceId,
              spanId: u.spanId,
              traceFlags: u.traceFlags
            },
            h = performance.now(),
            p = [this._bridgeWait.waitUntilRegistered(s)],
            f = Promise.all(p),
            g = this._encodePrimarySendActionRequest(t, e, a),
            _ = this._sendActionEncoder.lastByteSnapshot();
          await f;
          const b = performance.now() - h,
            y = t.runOptions.onNetworkPhaseStart !== void 0 || t.runOptions.onPreSendTimings !== void 0 || t.runOptions.onHeader !== void 0 || t.runOptions.onConnectionStateChange !== void 0 || t.runOptions.onFirstMessage !== void 0 || t.runOptions.onFirstMessageNetwork !== void 0 || t.runOptions.onFirstNonHeartbeatResponse !== void 0 || t.runOptions.onTtftBreakdown !== void 0 || t.runOptions.onGatewayRequest !== void 0 || t.runOptions.onTurnRuntimeSelected !== void 0,
            S = performance.now();
          await rh0(this._ensureSession(e, t, s), s);
          const k = performance.now() - S;
          n.registrationGenerationAtStart = this._providerService.getRegistrationDiagnostics?.()?.generation;
          const w = new Qze({
            sessionId: e,
            lastEventId: this._lastEventIds.get(e),
            turnId: n.currentTurnId
          });
          let T,
            I,
            A = 0,
            P = Promise.resolve(),
            M,
            N = 0;
          const O = this._sessionTurnLifecycleWatches.bindExecution({
            sessionId: e,
            runOptions: t.runOptions,
            delivery: i,
            getPreSendTimings: () => ({
              bridgeWaitMs: b,
              ensureSessionMs: k,
              lifecycleReadyMs: A,
              sendActionMs: N,
              sendActionResolvedAt: M,
              requestContextByteSnapshot: _
            })
          });
          let U,
            j,
            $ = !1;
          const H = [],
            W = new Map(),
            z = new Map();
          let K = !1,
            G;
          const Y = async () => {
              const te = U;
              if (te !== void 0 && j !== te) {
                j = te;
                const ie = xBf(s),
                  re = ih0(s);
                await this._awaitTeardownBounded(this._providerService.cancelQueuedTurn(new rIt({
                  sessionId: e,
                  turnId: te,
                  reason: ie,
                  initiatedBy: re
                }).toBinary()), "cancelling the queued host turn"), await this._awaitTeardownBounded(this._providerService.interruptTurn(new uMe({
                  sessionId: e,
                  turnId: te,
                  reason: ie,
                  initiatedBy: re
                }).toBinary()), "interrupting the host turn");
              }
              $ || ($ = !0, await this._awaitTeardownBounded(T?.return?.(), "attach stream close")), O.cancel();
            },
            Q = () => {
              Y();
            };
          s.addEventListener("abort", Q, {
            once: !0
          });
          let X = this._interactionMirrors.get(e);
          if (X === void 0) {
            const te = new vms(e, this._providerService, this._logService, () => {
              this._interactionMirrors.get(e) === te && this._interactionMirrors.delete(e);
            });
            X = te, this._interactionMirrors.set(e, te);
          }
          let ee = 0;
          try {
            ee = performance.now();
            const te = this._providerService.sendAction(g, d);
            X.bindSurface(t), y && (P = this._sessionTurnLifecycleWatches.beginReady(e, s).then(de => {
              A = de;
            })), P.catch(() => {}), T = this._providerService.attachSession(w.toBinary())[Symbol.asyncIterator](), I = T.next();
            const ie = await te;
            if (M = performance.now(), N = M - ee, n.turnStarted = !0, this._childSessionMirror?.ensureDiscovery(), this._startDeferredTrayMirrors(e), r?.(), U = XRi.fromBinary(ie).turnId, !U) throw new Error("[AgentHostService] Host-backed agent execution did not return a turn id");
            n.currentTurnId = U, y && O.startPump(() => U), O.flushDeferredNetworkPhase(), O.flushPending(U);
            const re = async de => {
              const ue = c.clone();
              ue.generationUuid = xi(), n.currentTurnId = ue.generationUuid;
              const pe = await this._providerService.sendAction(this._encodeSendActionRequest(new klt({
                  sessionId: e,
                  action: de,
                  modelId: a,
                  modelDetails: l,
                  requestedModel: o,
                  turnOptions: ue,
                  requestContextDecoration: t.requestContextDecoration
                })), d),
                me = XRi.fromBinary(pe).turnId;
              if (!me) throw new Error("[AgentHostService] Host-backed follow-up turn did not return a turn id");
              U = me, n.currentTurnId = me, O.flushPending(me);
              const fe = de.action.case === "userMessageAction" ? de.action.value.userMessage : void 0;
              return fe !== void 0 && t.conversationActionManager.markMessageAsProcessed(fe), me;
            };
            let se;
            const oe = async () => {
                let de,
                  ue = !0;
                for (let pe = se; pe !== void 0 && pe !== de; pe = se) de = pe, ue = await pe.then(() => !0, () => !1);
                return ue ? n.currentTurnId : void 0;
              },
              le = de => {
                for (const ue of W.values()) if (ue === de) return !0;
                for (const ue of z.values()) if (ue === de) return !0;
                return !1;
              },
              ce = async de => {
                try {
                  await this._providerService.interruptTurn(new uMe({
                    sessionId: e,
                    turnId: de,
                    reason: "User submitted a follow-up message",
                    initiatedBy: MJ.FOLLOW_UP
                  }).toBinary());
                } catch (ue) {
                  this._logService.warn("[AgentHostService] interrupting host turn for a follow-up message failed", ue);
                }
              },
              ae = async () => {
                const de = U;
                !K || de === void 0 || s.aborted || le(de) || (K = !1, await ce(de));
              };
            if (G = t.conversationActionManager.run(t.ctx, {
              write: async de => {
                if (de.action.case === "injectContextAction") {
                  const ue = await oe();
                  if (ue === void 0 || s.aborted) return;
                  de.action.value.expectedRunId = ue, this._logService.info(`[AgentHostService] steering InjectContext via sendAction into turnId=${ue}`), await this._providerService.sendAction(new klt({
                    sessionId: e,
                    action: de,
                    modelId: a,
                    modelDetails: l,
                    requestedModel: o,
                    turnOptions: c,
                    requestContextDecoration: t.requestContextDecoration
                  }).toBinary(), d);
                  return;
                }
                if (de.action.case === "userMessageAction") {
                  if (H.push(de), (await oe()) === void 0 || s.aborted) return;
                  K = !0, await ae();
                  return;
                }
                de.action.case !== "cancelAction" && this._logService.warn("[AgentHostService] dropping conversation action with no host delivery path", {
                  sessionId: e,
                  actionCase: de.action.case
                });
              }
            }), s.aborted) throw await Y(), new IS("Cancelled before host turn started.");
            for (;;) {
              if (T === void 0) throw new Error("[AgentHostService] attach stream was not opened after sendAction");
              const de = await (I ?? T.next());
              if (I = void 0, de.done) throw s.aborted ? new IS("Cancelled while awaiting host turn events.") : new Error("[AgentHostService] Agent host event stream ended before the turn completed; please retry.");
              const ue = de.value,
                pe = q4e.fromBinary(ue);
              switch (this._lastEventIds.set(e, pe.eventId), pe.event.case) {
                case "interactionUpdate":
                  {
                    const me = pe.event.value;
                    await t.interactionListener.sendUpdate(t.ctx, me), me.message.case === "toolCallCompleted" && (z.delete(me.message.value.callId), await ae());
                    break;
                  }
                case "conversationState":
                  {
                    await t.checkpointHandler.handleCheckpoint(t.ctx, pe.event.value);
                    break;
                  }
                case "turnInteractionsSuperseded":
                  {
                    const me = pe.event.value.continuation;
                    switch (me.case) {
                      case "replayActionFromState":
                        await t.onInteractionHistorySuperseded?.({
                          case: "replayActionFromState",
                          state: me.value
                        });
                        break;
                      case "resumeFromCheckpoint":
                        await t.onInteractionHistorySuperseded?.({
                          case: "resumeFromCheckpoint",
                          state: me.value
                        });
                        break;
                      case void 0:
                        throw new Error("[AgentHostService] interaction supersession event is missing its continuation");
                      default:
                        {
                          const fe = me;
                          throw new Error(`[AgentHostService] unhandled interaction supersession continuation: ${JSON.stringify(fe)}`);
                        }
                    }
                    break;
                  }
                case "turnStarted":
                  pe.event.value.turnId !== U && this._logService.warn("[AgentHostService] host turnStarted event mismatched turnId", {
                    sessionId: e,
                    expectedTurnId: U,
                    actualTurnId: pe.event.value.turnId
                  });
                  break;
                case "turnAwaitingInput":
                  {
                    const {
                      interactionId: me,
                      question: fe
                    } = pe.event.value;
                    if (!me || fe.case === void 0) throw new Error("[AgentHostService] Host interaction event is missing its interaction id or question");
                    if (W.set(me, pe.event.value.turnId), fe.case === "interactionQuery" && fe.value.query.case === "askQuestionInteractionQuery") {
                      const be = fe.value.query.value.toolCallId;
                      be && z.set(be, pe.event.value.turnId);
                    }
                    X.observeSessionEvent(pe);
                    break;
                  }
                case "interactionResolved":
                  {
                    W.delete(pe.event.value.interactionId), X.observeSessionEvent(pe), await ae();
                    break;
                  }
                case "turnSettled":
                  if (pe.event.value.turnId === U) {
                    await O.waitForFinished(U), K = !1;
                    const me = pe.event.value.outcome;
                    if (!s.aborted && (me === kle.COMPLETED || me === kle.INTERRUPTED)) {
                      const fe = H.shift();
                      if (fe !== void 0) {
                        if (se = re(fe), await se, s.aborted) throw await Y(), new IS("Cancelled while starting host follow-up turn.");
                        break;
                      }
                    }
                    switch (me) {
                      case kle.COMPLETED:
                        return;
                      case kle.FAILED:
                        throw nh0(pe.event.value);
                      case kle.INTERRUPTED:
                        throw new IS(pe.event.value.detail ?? "host turn interrupted");
                      default:
                        throw new Error("[AgentHostService] host turn settled with unspecified outcome");
                    }
                  }
                  break;
                case "subagentStarted":
                  {
                    const me = pe.event.value;
                    this._childSessionMirror?.onSubagentStarted({
                      parentSessionId: e,
                      childSessionId: me.childSessionId,
                      parentToolCallId: me.parentToolCallId,
                      rootSessionId: me.rootSessionId,
                      turnId: me.turnId
                    });
                    break;
                  }
                case "backgroundTaskCompleted":
                  break;
                case void 0:
                  throw new Error("[AgentHostService] Received agent-host session event without a payload");
                default:
                  {
                    const me = pe.event;
                    throw new Error(`Unhandled agent-host session event: ${JSON.stringify(me)}`);
                  }
              }
            }
          } finally {
            this._bridgeRecovery.snapshotPresenceAtFailure(n), s.removeEventListener("abort", Q), t.conversationActionManager.close(), I?.catch(() => {}), await this._awaitTeardownBounded(G, "conversation action pump"), await this._awaitTeardownBounded(T?.return?.(), "attach stream close"), O.cancel(), await this._awaitTeardownBounded(O.pump, "turn lifecycle pump"), O.dispose();
          }
        }
        prewarmSession(t, e = "submit") {
          if (this._store.isDisposed || this._createdSessions.has(t) || this._prewarmedSessions.has(t) || this._sessionHydrateInFlight.has(t)) return;
          const n = this._prewarmSession(t).finally(() => {
            this._sessionHydrateInFlight.get(t) === n && this._sessionHydrateInFlight.delete(t);
          });
          this._sessionHydrateInFlight.set(t, n), n.then(i => {
            i === "hydrated" && (this._createdSessions.has(t) ? this._prewarmedSessions.delete(t) : (this._prewarmedSessions.add(t), this._createdSessions.add(t), this._deferredMirrorSessionIds.add(t))), this._metricsService?.increment({
              stat: "cursor.agent_host.session_prewarm",
              tags: {
                outcome: i,
                trigger: e
              }
            });
          }, i => {
            this._store.isDisposed || (this._logService.debug("[AgentHostService] session prewarm failed; the turn will redo session setup", i), this._metricsService?.increment({
              stat: "cursor.agent_host.session_prewarm",
              tags: {
                outcome: "failed",
                trigger: e
              }
            }));
          });
        }
        async _awaitSessionHydrateInFlight(t) {
          const e = this._sessionHydrateInFlight.get(t);
          if (e !== void 0) try {
            await e;
          } catch {}
        }
        async _prewarmSession(t) {
          const e = AbortSignal.any([AbortSignal.timeout(this._sessionPrewarmTimeoutMs), this._lifetimeAbort.signal]);
          if (await this._providerService.waitForProviderRegistration?.(e), this._store.isDisposed || this._store.isDisposed || this._createdSessions.has(t)) return "noop";
          const n = await this._providerService.ensureLoaded(t);
          return this._store.isDisposed || this._createdSessions.has(t) ? "noop" : n ? "hydrated" : "noop";
        }
        async _ensureSession(t, e, n) {
          await this._providerService.waitForProviderRegistration?.(n);
          let i = this._createdSessions.has(t) && this._prewarmedSessions.has(t);
          if (this._createdSessions.has(t) && !i) {
            this._deferredMirrorSessionIds.add(t);
            return;
          }
          const r = e.resourceAccessor.agentHostSessionOptionsBase;
          if (!r) throw new Error("[AgentHostService] Missing host session bootstrap options on resource accessor");
          if (i) {
            await this._createOrRebindHostSession(t, e, r, !1), this._prewarmedSessions.delete(t);
            return;
          }
          const s = e.action.action.case === "resumeAction" || (e.conversationState.turns?.length ?? 0) > 0;
          if (i = this._createdSessions.has(t) && this._prewarmedSessions.has(t), i) {
            await this._createOrRebindHostSession(t, e, r, !1), this._prewarmedSessions.delete(t);
            return;
          }
          let o = !s;
          if (s && ((await this._providerService.ensureLoaded(t)) || (o = !0)), !s && (await this._awaitSessionHydrateInFlight(t), i = this._createdSessions.has(t) && this._prewarmedSessions.has(t), i)) {
            await this._createOrRebindHostSession(t, e, r, !1), this._prewarmedSessions.delete(t), this._deferredMirrorSessionIds.add(t);
            return;
          }
          await this._createOrRebindHostSession(t, e, r, o), this._createdSessions.add(t), this._prewarmedSessions.delete(t), this._deferredMirrorSessionIds.add(t);
        }
        async _createOrRebindHostSession(t, e, n, i) {
          const r = e.blobStore;
          try {
            await this._providerService.createSession(t, {
              ...n,
              ...(i ? {
                initialHistory: e.conversationState.toBinary()
              } : {}),
              getBlob: s => r.getBlob(Yp(), s),
              setBlob: async ({
                blobId: s,
                blobData: o,
                locallyOnly: a
              }) => {
                if (a) {
                  await r.setBlobLocallyOnly(Yp(), s, o);
                  return;
                }
                await r.setBlob(Yp(), s, o);
              }
            });
          } catch (s) {
            if (!(s instanceof Error) || !/agent host session already exists/i.test(s.message)) throw s;
          }
        }
      }