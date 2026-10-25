POo = class extends Ee {
        constructor(e, t) {
          super(), this._instantiationService = e, this._sessions = this._register(new fo()), this._watchSessionsEmitter = this._register(new be()), t !== void 0 && (this._highLevelDelegatePromise = Promise.resolve(t));
        }
        async _getHighLevelDelegate() {
          return this._highLevelDelegatePromise || (this._highLevelDelegatePromise = (async () => {
            const {
              AgentCompatService: e
            } = await Promise.resolve().then(() => (cor(), sOo));
            return tGh(this._store, this._instantiationService.createInstance(e, void 0));
          })()), this._highLevelDelegatePromise;
        }
        async runAgentLoop(e, t) {
          return (await this._getHighLevelDelegate()).runAgentLoop(e, t);
        }
        async resume(e, t) {
          return (await this._getHighLevelDelegate()).resume(e, t);
        }
        async summarize(e, t) {
          return (await this._getHighLevelDelegate()).summarize(e, t);
        }
        async flushTranscriptForConversation(e) {
          return (await this._getHighLevelDelegate()).flushTranscriptForConversation(e);
        }
        prewarmSession(e, t) {}
        async createSession(e, t) {
          this._createSession(e, t);
        }
        async listSessions(e) {
          return this._listSessions(oLo.fromBinary(e));
        }
        watchSessions(e, t) {
          const n = Arr.fromBinary(e);
          return this._watchSessions(n, t);
        }
        async sendMessage(e) {
          return this._sendMessage(fLo.fromBinary(e));
        }
        async sendAction(e) {
          return this._sendAction(AKt.fromBinary(e));
        }
        async deleteSession(e) {
          return this._deleteSession(i4n.fromBinary(e));
        }
        async interruptTurn(e) {
          return this._interruptTurn(Yit.fromBinary(e));
        }
        async cancelQueuedTurn(e) {
          return this._cancelQueuedTurn(Lrr.fromBinary(e));
        }
        async respondToInteraction(e) {
          return this._respondToInteraction(r4n.fromBinary(e));
        }
        watchSessionInteractions(e, t) {
          return this._watchSessionInteractions(Nrr.fromBinary(e), t);
        }
        watchSessionBackgroundWork(e, t) {
          return this._watchSessionBackgroundWork(Frr.fromBinary(e), t);
        }
        watchSessionTurnLifecycle(e, t) {
          return this._watchSessionTurnLifecycle(Urr.fromBinary(e), t);
        }
        async abortBackgroundWork(e) {
          return this._abortBackgroundWork(ILo.fromBinary(e));
        }
        async abortAllBackgroundWork(e) {
          return this._abortAllBackgroundWork(ALo.fromBinary(e));
        }
        attachSession(e, t) {
          return this._attachSession(y$e.fromBinary(e), t);
        }
        async getSessionBlobs(e) {
          return this._getSessionBlobs(Hrr.fromBinary(e));
        }
        readFile(e, t) {
          return this._readFile(DLo.fromBinary(e), t);
        }
        async listWorkspaces(e) {
          return this._listWorkspaces(dLo.fromBinary(e));
        }
        noteLocalStop(e, t) {}
        _emitWatch(e) {
          this._watchSessionsEmitter.fire(e.toBinary());
        }
      }, j4n = class extends POo {
        constructor(e, t, n) {
          super(t, e), n.debug("[LegacyAgentHostService] initialized");
        }
        _createSession(e, t) {
          const n = new ZWh(e, t);
          if (this._sessions.set(e, n), t.initialHistory !== void 0) {
            const i = ig.fromBinary(t.initialHistory);
            this._appendAttachEvent(n, new wEe({
              eventId: 1n,
              event: {
                case: "conversationState",
                value: i
              }
            }));
          }
        }
        async _listSessions(e) {
          const t = [...this._sessions.values()].map(n => new YNe({
            sessionId: n.sessionId,
            status: xOo(n.lastTurnId),
            lastEventId: n.lastEventId
          }));
          return t2e(new aLo({
            sessions: t
          }));
        }
        _watchSessions(e, t) {
          const n = new Kit({
            event: {
              case: "snapshot",
              value: new cLo({
                sessions: [...this._sessions.values()].map(i => new YNe({
                  sessionId: i.sessionId,
                  status: xOo(i.lastTurnId),
                  lastEventId: i.lastEventId
                }))
              })
            }
          }).toBinary();
          return JWh([n], i => this._watchSessionsEmitter.event(i), void 0, t);
        }
        async _sendMessage(e) {
          const t = this._startTurn(e.sessionId, e.turnOptions?.generationUuid ?? "turn");
          return t2e(new yLo({
            turnId: t
          }));
        }
        async _sendAction(e) {
          const t = this._startTurn(e.sessionId, e.turnOptions?.generationUuid ?? "turn");
          return t2e(new n4n({
            turnId: t
          }));
        }
        async _deleteSession(e) {
          const t = this._sessions.get(e.sessionId);
          if (t) {
            this._appendWatchEvent(t, new Kit({
              event: {
                case: "deleted",
                value: new uLo({
                  sessionId: e.sessionId
                })
              }
            }));
            try {
              t.dispose();
            } finally {
              this._sessions.deleteAndLeak(e.sessionId);
            }
          }
          return t2e(new SLo());
        }
        async _interruptTurn(e) {
          const t = this._sessions.get(e.sessionId);
          let n = !1;
          return t?.lastTurnId !== void 0 && (t.lastTurnId === e.turnId || e.sessionTree) && (this._appendAttachEvent(t, new wEe({
            eventId: t.lastEventId + 1n,
            event: {
              case: "turnSettled",
              value: new a4n({
                turnId: t.lastTurnId,
                outcome: jZ.INTERRUPTED,
                detail: e.reason,
                interruptedBy: e.initiatedBy
              })
            }
          })), t.lastTurnId = void 0, n = !0), t2e(new Prr({
            interrupted: n
          }));
        }
        async _cancelQueuedTurn(e) {
          return t2e(new kLo({
            cancelled: !1
          }));
        }
        async _respondToInteraction(e) {
          return t2e(new s4n({
            status: fTt.NOT_FOUND
          }));
        }
        async *_watchSessionInteractions(e) {
          yield new Orr({
            event: {
              case: "snapshot",
              value: {
                interactions: []
              }
            }
          }).toBinary();
        }
        _watchSessionBackgroundWork(e, t) {
          const i = [...(this._sessions.get(e.sessionId)?.backgroundWork.values() ?? [])],
            r = new Brr({
              event: {
                case: "snapshot",
                value: {
                  work: i
                }
              }
            }).toBinary();
          return (async function* () {
            t?.isCancellationRequested || (yield r);
          })();
        }
        async *_watchSessionTurnLifecycle(e) {}
        async _abortBackgroundWork(e) {
          const n = this._sessions.get(e.sessionId)?.backgroundWork.delete(e.workId) ?? !1;
          return t2e(new xLo({
            aborted: n
          }));
        }
        async _abortAllBackgroundWork(e) {
          const t = this._sessions.get(e.sessionId),
            n = t ? t.backgroundWork.size : 0;
          return t?.backgroundWork.clear(), t2e(new RLo({
            abortedCount: n
          }));
        }
        _attachSession(e, t) {
          const n = this._sessions.get(e.sessionId);
          if (!n) return aYt();
          const i = e.lastEventId ?? -1n,
            r = n.eventLog.filter(s => s.eventId > i).map(s => s.bytes);
          return JWh(r, s => n.attachEmitter.event(s), n.closeEmitter.event, t);
        }
        async _getSessionBlobs(e) {
          throw new Error(`Agent host session blobs are not served by the legacy agent host: ${e.sessionId}`);
        }
        async *_readFile(e) {
          throw new Error("Agent host file reads are not served by the legacy agent host");
        }
        async _listWorkspaces(e) {
          return t2e(new hLo());
        }
        _startTurn(e, t) {
          const n = this._sessions.get(e);
          return n && (n.lastTurnId = t, this._appendAttachEvent(n, new wEe({
            eventId: n.lastEventId + 1n,
            event: {
              case: "turnStarted",
              value: new Wrr({
                turnId: t
              })
            }
          })), this._emitWatch(new Kit({
            event: {
              case: "added",
              value: new lLo({
                session: new YNe({
                  sessionId: e,
                  status: SEe.IDLE,
                  lastEventId: n.lastEventId
                })
              })
            }
          })), this._appendWatchEvent(n, new Kit({
            event: {
              case: "updated",
              value: new Rrr({
                session: new YNe({
                  sessionId: e,
                  status: SEe.RUNNING,
                  lastEventId: n.lastEventId
                })
              })
            }
          })), this._appendAttachEvent(n, new wEe({
            eventId: n.lastEventId + 1n,
            event: {
              case: "turnSettled",
              value: new a4n({
                turnId: t,
                outcome: jZ.COMPLETED
              })
            }
          })), n.lastTurnId = void 0), t;
        }
        _appendAttachEvent(e, t) {
          const n = t.toBinary();
          e.lastEventId = t.eventId, e.eventLog.push({
            eventId: t.eventId,
            bytes: n
          }), e.attachEmitter.fire(n), e.watchEmitter.fire(new Kit({
            event: {
              case: "updated",
              value: new Rrr({
                session: new YNe({
                  sessionId: e.sessionId,
                  status: xOo(e.lastTurnId),
                  lastEventId: e.lastEventId
                })
              })
            }
          }).toBinary());
        }
        _appendWatchEvent(e, t) {
          this._emitWatch(t), e.watchEmitter.fire(t.toBinary());
        }
      }, j4n = re([C(1, wt), C(2, Gn)], j4n), V4n = class extends POo {
        constructor(e, t, n, i, r, s, o) {
          const a = e === void 0 ? new DOo(n, r, {
              backgroundWorkService: i,
              instantiationService: t,
              metricsService: s,
              experimentService: o,
              backgroundSubagentStopHook: q5h(t)
            }) : void 0,
            c = new We();
          super(t, e ?? (a ? t5_(t, a, c) : void 0)), this._providerService = n, this._register(c), this._executionStrategy = a, a && this._register(en(() => a.dispose())), r.debug("[ExtensionHostAgentHostService] initialized");
        }
        prewarmSession(e, t) {
          this._executionStrategy?.prewarmSession(e, t);
        }
        _createSession(e, t) {
          this._providerService.createSession(e, t);
        }
        async _listSessions(e) {
          return this._providerService.listSessions(e.toBinary());
        }
        _watchSessions(e, t) {
          return t?.isCancellationRequested ? aYt() : this._providerService.watchSessions(e.toBinary(), t);
        }
        async _sendMessage(e) {
          return await this._executionStrategy?.prepareRemoteSend(e), this._providerService.sendMessage(e.toBinary());
        }
        async _sendAction(e) {
          return await this._executionStrategy?.prepareRemoteSend(e), this._providerService.sendAction(e.toBinary());
        }
        async _deleteSession(e) {
          const t = await this._providerService.deleteSession(e.toBinary());
          return this._executionStrategy?.forgetSession(e.sessionId), t;
        }
        async _interruptTurn(e) {
          return this._providerService.interruptTurn(e.toBinary());
        }
        async _cancelQueuedTurn(e) {
          return this._providerService.cancelQueuedTurn(e.toBinary());
        }
        noteLocalStop(e, t) {
          this._executionStrategy?.noteLocalStop(e, t);
        }
        async _respondToInteraction(e) {
          return this._providerService.respondToInteraction(e.toBinary());
        }
        async *_watchSessionInteractions(e) {
          yield* this._providerService.watchSessionInteractions(e.toBinary());
        }
        _watchSessionBackgroundWork(e, t) {
          return t?.isCancellationRequested ? aYt() : this._providerService.watchSessionBackgroundWork(e.toBinary());
        }
        _watchSessionTurnLifecycle(e, t) {
          return t?.isCancellationRequested ? aYt() : this._providerService.watchSessionTurnLifecycle(e.toBinary());
        }
        async _abortBackgroundWork(e) {
          return this._providerService.abortBackgroundWork(e.toBinary());
        }
        async _abortAllBackgroundWork(e) {
          return this._providerService.abortAllBackgroundWork(e.toBinary());
        }
        _attachSession(e, t) {
          return t?.isCancellationRequested ? aYt() : this._providerService.attachSession(e.toBinary(), t);
        }
        _getSessionBlobs(e) {
          return this._providerService.getSessionBlobs(e.toBinary());
        }
        _readFile(e, t) {
          return t?.isCancellationRequested ? aYt() : this._providerService.readFile(e.toBinary(), t);
        }
        _listWorkspaces(e) {
          return this._providerService.listWorkspaces(e.toBinary());
        }
      }, V4n = re([C(1, wt), C(2, hpe), C(3, Zq), C(4, Gn), C(5, yp), C(6, zr)], V4n), q4n = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.agentRemoteWorkspacePolicyService = n, this._delegate = t.isCursorAgentHostEnabled() ? this._register(e.createInstance(V4n, void 0)) : this._register(e.createInstance(j4n, void 0)), i.info(`[AgentHostService] using ${t.isCursorAgentHostEnabled() ? "extension-host" : "legacy"} implementation`);
        }
        _assertAgentAllowed() {
          const e = this.agentRemoteWorkspacePolicyService.decision;
          if (!e.allowed) throw new Error(e.message);
        }
        runAgentLoop(e, t) {
          return this._assertAgentAllowed(), this._delegate.runAgentLoop(e, t);
        }
        resume(e, t) {
          return this._assertAgentAllowed(), this._delegate.resume(e, t);
        }
        summarize(e, t) {
          return this._assertAgentAllowed(), this._delegate.summarize(e, t);
        }
        flushTranscriptForConversation(e) {
          return this._delegate.flushTranscriptForConversation(e);
        }
        prewarmSession(e, t) {
          this.agentRemoteWorkspacePolicyService.decision.allowed && this._delegate.prewarmSession(e, t);
        }
        createSession(e, t) {
          return this._assertAgentAllowed(), this._delegate.createSession(e, t);
        }
        listSessions(e) {
          return this._delegate.listSessions(e);
        }
        watchSessions(e, t) {
          return this._delegate.watchSessions(e, t);
        }
        sendMessage(e) {
          return this._assertAgentAllowed(), this._delegate.sendMessage(e);
        }
        sendAction(e) {
          return this._assertAgentAllowed(), this._delegate.sendAction(e);
        }
        deleteSession(e) {
          return this._delegate.deleteSession(e);
        }
        interruptTurn(e) {
          return this._delegate.interruptTurn(e);
        }
        cancelQueuedTurn(e) {
          return this._delegate.cancelQueuedTurn(e);
        }
        respondToInteraction(e) {
          return this._delegate.respondToInteraction(e);
        }
        watchSessionInteractions(e, t) {
          return this._delegate.watchSessionInteractions(e, t);
        }
        watchSessionBackgroundWork(e, t) {
          return this._delegate.watchSessionBackgroundWork(e, t);
        }
        watchSessionTurnLifecycle(e, t) {
          return this._delegate.watchSessionTurnLifecycle(e, t);
        }
        abortBackgroundWork(e) {
          return this._delegate.abortBackgroundWork(e);
        }
        abortAllBackgroundWork(e) {
          return this._delegate.abortAllBackgroundWork(e);
        }
        attachSession(e, t) {
          return this._delegate.attachSession(e, t);
        }
        getSessionBlobs(e) {
          return this._delegate.getSessionBlobs(e);
        }
        readFile(e, t) {
          return this._delegate.readFile(e, t);
        }
        listWorkspaces(e) {
          return this._delegate.listWorkspaces(e);
        }
        noteLocalStop(e, t) {
          this._delegate.noteLocalStop(e, t);
        }
      }, q4n = re([C(0, wt), C(1, rpe), C(2, O9n), C(3, Gn)], q4n), un(Sor, q4n, 0)