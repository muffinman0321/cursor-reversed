qSl = class extends at {
        constructor(t, e) {
          super(), this._instantiationService = t, this._sessions = this._register(new ua()), this._watchSessionsEmitter = this._register(new Ze()), e !== void 0 && (this._highLevelDelegatePromise = Promise.resolve(e));
        }
        async _getHighLevelDelegate() {
          return this._highLevelDelegatePromise || (this._highLevelDelegatePromise = (async () => {
            const {
              AgentCompatService: t
            } = await Promise.resolve().then(() => (U2i(), mSl));
            return ABf(this._store, this._instantiationService.createInstance(t, void 0));
          })()), this._highLevelDelegatePromise;
        }
        async runAgentLoop(t, e) {
          return (await this._getHighLevelDelegate()).runAgentLoop(t, e);
        }
        async resume(t, e) {
          return (await this._getHighLevelDelegate()).resume(t, e);
        }
        async summarize(t, e) {
          return (await this._getHighLevelDelegate()).summarize(t, e);
        }
        async flushTranscriptForConversation(t) {
          return (await this._getHighLevelDelegate()).flushTranscriptForConversation(t);
        }
        prewarmSession(t, e) {}
        async createSession(t, e) {
          this._createSession(t, e);
        }
        async listSessions(t) {
          return this._listSessions(mbl.fromBinary(t));
        }
        watchSessions(t, e) {
          const n = Mhs.fromBinary(t);
          return this._watchSessions(n, e);
        }
        async sendMessage(t) {
          return this._sendMessage(M2n.fromBinary(t));
        }
        async sendAction(t) {
          return this._sendAction(klt.fromBinary(t));
        }
        async deleteSession(t) {
          return this._deleteSession(QRi.fromBinary(t));
        }
        async interruptTurn(t) {
          return this._interruptTurn(uMe.fromBinary(t));
        }
        async cancelQueuedTurn(t) {
          return this._cancelQueuedTurn(rIt.fromBinary(t));
        }
        async respondToInteraction(t) {
          return this._respondToInteraction(pYt.fromBinary(t));
        }
        watchSessionInteractions(t, e) {
          return this._watchSessionInteractions(D2n.fromBinary(t), e);
        }
        watchSessionBackgroundWork(t, e) {
          return this._watchSessionBackgroundWork(Uhs.fromBinary(t), e);
        }
        watchSessionTurnLifecycle(t, e) {
          return this._watchSessionTurnLifecycle($hs.fromBinary(t), e);
        }
        async abortBackgroundWork(t) {
          return this._abortBackgroundWork(Rbl.fromBinary(t));
        }
        async abortAllBackgroundWork(t) {
          return this._abortAllBackgroundWork(Mbl.fromBinary(t));
        }
        attachSession(t, e) {
          return this._attachSession(Qze.fromBinary(t), e);
        }
        async getSessionBlobs(t) {
          return this._getSessionBlobs(n2i.fromBinary(t));
        }
        readFile(t, e) {
          return this._readFile(Lbl.fromBinary(t), e);
        }
        async listWorkspaces(t) {
          return this._listWorkspaces(fbl.fromBinary(t));
        }
        noteLocalStop(t, e) {}
        _emitWatch(t) {
          this._watchSessionsEmitter.fire(t.toBinary());
        }
      }, z2i = class extends qSl {
        constructor(t, e, n) {
          super(e, t), n.debug("[LegacyAgentHostService] initialized");
        }
        _createSession(t, e) {
          const n = new EBf(t, e);
          if (this._sessions.set(t, n), e.initialHistory !== void 0) {
            const i = mg.fromBinary(e.initialHistory);
            this._appendAttachEvent(n, new q4e({
              eventId: 1n,
              event: {
                case: "conversationState",
                value: i
              }
            }));
          }
        }
        async _listSessions(t) {
          const e = [...this._sessions.values()].map(n => new Xze({
            sessionId: n.sessionId,
            status: jSl(n.lastTurnId),
            lastEventId: n.lastEventId
          }));
          return oVe(new P2n({
            sessions: e
          }));
        }
        _watchSessions(t, e) {
          const n = new rTe({
            event: {
              case: "snapshot",
              value: new Dhs({
                sessions: [...this._sessions.values()].map(i => new Xze({
                  sessionId: i.sessionId,
                  status: jSl(i.lastTurnId),
                  lastEventId: i.lastEventId
                }))
              })
            }
          }).toBinary();
          return IBf([n], i => this._watchSessionsEmitter.event(i), void 0, e);
        }
        async _sendMessage(t) {
          const e = this._startTurn(t.sessionId, t.turnOptions?.generationUuid ?? "turn");
          return oVe(new Cbl({
            turnId: e
          }));
        }
        async _sendAction(t) {
          const e = this._startTurn(t.sessionId, t.turnOptions?.generationUuid ?? "turn");
          return oVe(new XRi({
            turnId: e
          }));
        }
        async _deleteSession(t) {
          const e = this._sessions.get(t.sessionId);
          if (e) {
            this._appendWatchEvent(e, new rTe({
              event: {
                case: "deleted",
                value: new Lhs({
                  sessionId: t.sessionId
                })
              }
            }));
            try {
              e.dispose();
            } finally {
              this._sessions.deleteAndLeak(t.sessionId);
            }
          }
          return oVe(new Tbl());
        }
        async _interruptTurn(t) {
          const e = this._sessions.get(t.sessionId);
          let n = !1;
          return e?.lastTurnId !== void 0 && (e.lastTurnId === t.turnId || t.sessionTree) && (this._appendAttachEvent(e, new q4e({
            eventId: e.lastEventId + 1n,
            event: {
              case: "turnSettled",
              value: new i2i({
                turnId: e.lastTurnId,
                outcome: kle.INTERRUPTED,
                detail: t.reason,
                interruptedBy: t.initiatedBy
              })
            }
          })), e.lastTurnId = void 0, n = !0), oVe(new ZRi({
            interrupted: n
          }));
        }
        async _cancelQueuedTurn(t) {
          return oVe(new Bhs({
            cancelled: !1
          }));
        }
        async _respondToInteraction(t) {
          return oVe(new JRi({
            status: dYt.NOT_FOUND
          }));
        }
        async *_watchSessionInteractions(t) {
          yield new t2i({
            event: {
              case: "snapshot",
              value: {
                interactions: []
              }
            }
          }).toBinary();
        }
        _watchSessionBackgroundWork(t, e) {
          const i = [...(this._sessions.get(t.sessionId)?.backgroundWork.values() ?? [])],
            r = new jhs({
              event: {
                case: "snapshot",
                value: {
                  work: i
                }
              }
            }).toBinary();
          return (async function* () {
            e?.isCancellationRequested || (yield r);
          })();
        }
        async *_watchSessionTurnLifecycle(t) {}
        async _abortBackgroundWork(t) {
          const n = this._sessions.get(t.sessionId)?.backgroundWork.delete(t.workId) ?? !1;
          return oVe(new Pbl({
            aborted: n
          }));
        }
        async _abortAllBackgroundWork(t) {
          const e = this._sessions.get(t.sessionId),
            n = e ? e.backgroundWork.size : 0;
          return e?.backgroundWork.clear(), oVe(new Dbl({
            abortedCount: n
          }));
        }
        _attachSession(t, e) {
          const n = this._sessions.get(t.sessionId);
          if (!n) return uPn();
          const i = t.lastEventId ?? -1n,
            r = n.eventLog.filter(s => s.eventId > i).map(s => s.bytes);
          return IBf(r, s => n.attachEmitter.event(s), n.closeEmitter.event, e);
        }
        async _getSessionBlobs(t) {
          throw new Error(`Agent host session blobs are not served by the legacy agent host: ${t.sessionId}`);
        }
        async *_readFile(t) {
          throw new Error("Agent host file reads are not served by the legacy agent host");
        }
        async _listWorkspaces(t) {
          return oVe(new gbl());
        }
        _startTurn(t, e) {
          const n = this._sessions.get(t);
          return n && (n.lastTurnId = e, this._appendAttachEvent(n, new q4e({
            eventId: n.lastEventId + 1n,
            event: {
              case: "turnStarted",
              value: new Whs({
                turnId: e
              })
            }
          })), this._emitWatch(new rTe({
            event: {
              case: "added",
              value: new Nhs({
                session: new Xze({
                  sessionId: t,
                  status: iTe.IDLE,
                  lastEventId: n.lastEventId
                })
              })
            }
          })), this._appendWatchEvent(n, new rTe({
            event: {
              case: "updated",
              value: new YRi({
                session: new Xze({
                  sessionId: t,
                  status: iTe.RUNNING,
                  lastEventId: n.lastEventId
                })
              })
            }
          })), this._appendAttachEvent(n, new q4e({
            eventId: n.lastEventId + 1n,
            event: {
              case: "turnSettled",
              value: new i2i({
                turnId: e,
                outcome: kle.COMPLETED
              })
            }
          })), n.lastTurnId = void 0), e;
        }
        _appendAttachEvent(t, e) {
          const n = e.toBinary();
          t.lastEventId = e.eventId, t.eventLog.push({
            eventId: e.eventId,
            bytes: n
          }), t.attachEmitter.fire(n), t.watchEmitter.fire(new rTe({
            event: {
              case: "updated",
              value: new YRi({
                session: new Xze({
                  sessionId: t.sessionId,
                  status: jSl(t.lastTurnId),
                  lastEventId: t.lastEventId
                })
              })
            }
          }).toBinary());
        }
        _appendWatchEvent(t, e) {
          this._emitWatch(e), t.watchEmitter.fire(e.toBinary());
        }
      }, z2i = Ae([F(1, _n), F(2, Ni)], z2i), V2i = class extends qSl {
        constructor(t, e, n, i, r, s, o) {
          const a = t === void 0 ? new GSl(n, r, {
              backgroundWorkService: i,
              instantiationService: e,
              metricsService: s,
              experimentService: o,
              backgroundSubagentStopHook: S3f(e)
            }) : void 0,
            l = new Pt();
          super(e, t ?? (a ? sh0(e, a, l) : void 0)), this._providerService = n, this._register(l), this._executionStrategy = a, a && this._register(On(() => a.dispose())), r.debug("[ExtensionHostAgentHostService] initialized");
        }
        prewarmSession(t, e) {
          this._executionStrategy?.prewarmSession(t, e);
        }
        _createSession(t, e) {
          this._providerService.createSession(t, e);
        }
        async _listSessions(t) {
          return this._providerService.listSessions(t.toBinary());
        }
        _watchSessions(t, e) {
          return e?.isCancellationRequested ? uPn() : this._providerService.watchSessions(t.toBinary(), e);
        }
        async _sendMessage(t) {
          return await this._executionStrategy?.prepareRemoteSend(t), this._providerService.sendMessage(t.toBinary());
        }
        async _sendAction(t) {
          return await this._executionStrategy?.prepareRemoteSend(t), this._providerService.sendAction(t.toBinary());
        }
        async _deleteSession(t) {
          const e = await this._providerService.deleteSession(t.toBinary());
          return this._executionStrategy?.forgetSession(t.sessionId), e;
        }
        async _interruptTurn(t) {
          return this._providerService.interruptTurn(t.toBinary());
        }
        async _cancelQueuedTurn(t) {
          return this._providerService.cancelQueuedTurn(t.toBinary());
        }
        noteLocalStop(t, e) {
          this._executionStrategy?.noteLocalStop(t, e);
        }
        async _respondToInteraction(t) {
          return this._providerService.respondToInteraction(t.toBinary());
        }
        async *_watchSessionInteractions(t) {
          yield* this._providerService.watchSessionInteractions(t.toBinary());
        }
        _watchSessionBackgroundWork(t, e) {
          return e?.isCancellationRequested ? uPn() : this._providerService.watchSessionBackgroundWork(t.toBinary());
        }
        _watchSessionTurnLifecycle(t, e) {
          return e?.isCancellationRequested ? uPn() : this._providerService.watchSessionTurnLifecycle(t.toBinary());
        }
        async _abortBackgroundWork(t) {
          return this._providerService.abortBackgroundWork(t.toBinary());
        }
        async _abortAllBackgroundWork(t) {
          return this._providerService.abortAllBackgroundWork(t.toBinary());
        }
        _attachSession(t, e) {
          return e?.isCancellationRequested ? uPn() : this._providerService.attachSession(t.toBinary(), e);
        }
        _getSessionBlobs(t) {
          return this._providerService.getSessionBlobs(t.toBinary());
        }
        _readFile(t, e) {
          return e?.isCancellationRequested ? uPn() : this._providerService.readFile(t.toBinary(), e);
        }
        _listWorkspaces(t) {
          return this._providerService.listWorkspaces(t.toBinary());
        }
      }, V2i = Ae([F(1, _n), F(2, AV), F(3, WD), F(4, Ni), F(5, Mh), F(6, Pr)], V2i), K2i = class extends at {
        constructor(t, e, n, i) {
          super(), this.agentRemoteWorkspacePolicyService = n, this._delegate = e.isCursorAgentHostEnabled() ? this._register(t.createInstance(V2i, void 0)) : this._register(t.createInstance(z2i, void 0)), i.info(`[AgentHostService] using ${e.isCursorAgentHostEnabled() ? "extension-host" : "legacy"} implementation`);
        }
        _assertAgentAllowed() {
          const t = this.agentRemoteWorkspacePolicyService.decision;
          if (!t.allowed) throw new Error(t.message);
        }
        runAgentLoop(t, e) {
          return this._assertAgentAllowed(), this._delegate.runAgentLoop(t, e);
        }
        resume(t, e) {
          return this._assertAgentAllowed(), this._delegate.resume(t, e);
        }
        summarize(t, e) {
          return this._assertAgentAllowed(), this._delegate.summarize(t, e);
        }
        flushTranscriptForConversation(t) {
          return this._delegate.flushTranscriptForConversation(t);
        }
        prewarmSession(t, e) {
          this.agentRemoteWorkspacePolicyService.decision.allowed && this._delegate.prewarmSession(t, e);
        }
        createSession(t, e) {
          return this._assertAgentAllowed(), this._delegate.createSession(t, e);
        }
        listSessions(t) {
          return this._delegate.listSessions(t);
        }
        watchSessions(t, e) {
          return this._delegate.watchSessions(t, e);
        }
        sendMessage(t) {
          return this._assertAgentAllowed(), this._delegate.sendMessage(t);
        }
        sendAction(t) {
          return this._assertAgentAllowed(), this._delegate.sendAction(t);
        }
        deleteSession(t) {
          return this._delegate.deleteSession(t);
        }
        interruptTurn(t) {
          return this._delegate.interruptTurn(t);
        }
        cancelQueuedTurn(t) {
          return this._delegate.cancelQueuedTurn(t);
        }
        respondToInteraction(t) {
          return this._delegate.respondToInteraction(t);
        }
        watchSessionInteractions(t, e) {
          return this._delegate.watchSessionInteractions(t, e);
        }
        watchSessionBackgroundWork(t, e) {
          return this._delegate.watchSessionBackgroundWork(t, e);
        }
        watchSessionTurnLifecycle(t, e) {
          return this._delegate.watchSessionTurnLifecycle(t, e);
        }
        abortBackgroundWork(t) {
          return this._delegate.abortBackgroundWork(t);
        }
        abortAllBackgroundWork(t) {
          return this._delegate.abortAllBackgroundWork(t);
        }
        attachSession(t, e) {
          return this._delegate.attachSession(t, e);
        }
        getSessionBlobs(t) {
          return this._delegate.getSessionBlobs(t);
        }
        readFile(t, e) {
          return this._delegate.readFile(t, e);
        }
        listWorkspaces(t) {
          return this._delegate.listWorkspaces(t);
        }
        noteLocalStop(t, e) {
          this._delegate.noteLocalStop(t, e);
        }
      }, K2i = Ae([F(0, _n), F(1, Sie), F(2, SAi), F(3, Ni)], K2i), Cn(PYt, K2i, 0)