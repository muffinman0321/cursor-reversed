constructor(e, t, n, i, r, s) {
          this._providerService = e, this._logService = t, this._instantiationService = n, this._backgroundWorkService = i, this._discoveryRestartDelayMs = s, this._children = new Map(), this._attaches = new Map(), this._interactionMirrors = new Map(), this._adoptionInFlight = new Map(), this._adoptionTokens = new Map(), this._attachRestartAttempts = new Map(), this._attachRestartTimers = new fo(), this._attachResumeCursor = new Map(), this._attachTurnBracket = new Map(), this._store = new We(), this._discoveryRestart = this._store.add(new on()), this._discoveryRestartAttempts = 0, this._disposed = !1, this._discoveryDesired = !1, this._catalogSessionIds = new Set(), this._snapshotReceived = !1, this._snapshotDeferred = new $p(), this._adoptionListeners = new Set(), this._hydrationWaiters = new Map(), this._watchDeletedBurstFlush = this._store.add(new on()), this._watchDeletedBurstReporter = MB_, this._stoppingAll = !1, this._adoptionServices = r, this._store.add(this._providerService.onDidChangeRegistration?.(() => {
            this._lastRegistrationChangeAtMs = Date.now(), this._onSessionLivenessLost();
          }) ?? {
            dispose: () => {}
          });
        }
        registerAdoptionListener(e) {
          this._adoptionListeners.add(e);
          for (const t of [...this._children.keys()]) try {
            e.onChildAdopted(t);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] child adoption listener failed for ${t}`, n);
          }
          return {
            dispose: () => this._adoptionListeners.delete(e)
          };
        }
        waitForChildHydration(e, t) {
          if (!(this._disposed || !this._children.has(e)) && !((this._attachResumeCursor.get(e) ?? 0n) >= t)) return new Promise(n => {
            const i = this._hydrationWaiters.get(e) ?? [];
            i.push({
              eventId: t,
              resolve: n
            }), this._hydrationWaiters.set(e, i);
          });
        }
        _releaseHydrationWaiters(e, t) {
          const n = this._hydrationWaiters.get(e);
          if (!n?.length) return;
          const i = t === void 0 ? n : n.filter(s => s.eventId <= t);
          if (i.length === 0) return;
          const r = t === void 0 ? [] : n.filter(s => s.eventId > t);
          r.length === 0 ? this._hydrationWaiters.delete(e) : this._hydrationWaiters.set(e, r);
          for (const s of i) s.resolve();
        }
        getChildSessions() {
          return [...this._children.values()];
        }
        getChildSession(e) {
          return this._children.get(e);
        }
        ensureDiscovery() {
          this._disposed || (this._discoveryDesired = !0, this._ensureDiscoveryWatch());
        }
        async waitForSnapshot(e) {
          if (this.ensureDiscovery(), this._snapshotReceived) return this._catalogSessionIds;
          if (e?.aborted || this._disposed) throw new vb("Cancelled while waiting for agent host session catalog.");
          return e === void 0 ? (await this._snapshotDeferred.p, this._catalogSessionIds) : (await new Promise((t, n) => {
            const i = () => n(new vb("Cancelled while waiting for agent host session catalog."));
            e.addEventListener("abort", i, {
              once: !0
            }), this._snapshotDeferred.p.then(t, n).finally(() => {
              e.removeEventListener("abort", i);
            });
          }), this._catalogSessionIds);
        }
        onSubagentStarted(e) {
          if (this._disposed) return;
          if (Im(e.childSessionId)) {
            this._adoptCloudChild(e);
            return;
          }
          this.ensureDiscovery();
          const t = {
            sessionId: e.childSessionId,
            parentSessionId: e.parentSessionId,
            parentToolCallId: e.parentToolCallId,
            rootSessionId: e.rootSessionId,
            status: this._children.get(e.childSessionId)?.status ?? SEe.RUNNING,
            lastEventId: 0n
          };
          this._upsertChild(t), this._adoptChild(this._children.get(t.sessionId) ?? t);
        }
        async _adoptCloudChild(e) {
          try {
            const t = await this._resolveAdoptionServices();
            if (this._disposed) return;
            if (t?.cloudAgentRepositoryService === void 0) {
              this._logService.error(`[AgentHostChildSessionMirror] Cannot adopt cloud child ${e.childSessionId}: adoption services unavailable`);
              return;
            }
            t.subagentComposerService.linkParentToSubagent(e.parentToolCallId, e.childSessionId, e.parentSessionId);
            const n = await this._ensureCloudChildLoadable(t.cloudAgentRepositoryService, e.childSessionId);
            if (this._disposed) return;
            if (!n) {
              this._logService.warn(`[AgentHostChildSessionMirror] Cannot arm cloud child ${e.childSessionId}: repository row unavailable after retries`);
              return;
            }
            t.cloudAgentRepositoryService.noteCloudSubagentRunDispatched(e.childSessionId);
          } catch (t) {
            this._logService.error(`[AgentHostChildSessionMirror] Failed to adopt cloud child ${e.childSessionId}`, t);
          }
        }
        async _ensureCloudChildLoadable(e, t) {
          for (let n = 0; n <= wOo.length; n += 1) {
            if (this._disposed || (await e.ensureLoadableCloudSubagent(t), this._disposed)) return !1;
            if (e.getAgentHeader(t) !== void 0) return !0;
            const i = wOo[n];
            i !== void 0 && (await $l(i));
          }
          return !1;
        }
        forgetSession(e) {
          return this._forgetSessionAsync(e);
        }
        async _forgetSessionAsync(e) {
          const t = [...this._children.values()].filter(n => n.sessionId === e || n.parentSessionId === e || n.rootSessionId === e).map(n => n.sessionId);
          for (const n of t) await this._removeChildAsync(n);
        }
        stopAll() {
          if (this._stopAllInFlight) return this._stopAllInFlight;
          const e = this._stopAllAsync();
          return this._stopAllInFlight = e.finally(() => {
            this._stopAllInFlight === e && (this._stopAllInFlight = void 0);
          }), this._stopAllInFlight;
        }
        async _stopAllAsync() {
          this._stoppingAll = !0, this._adoptionTokens.clear();
          try {
            const e = new Set([...this._children.keys(), ...this._attaches.keys()]);
            for (const t of e) await this._forgetChildLocalState(t);
            await Promise.allSettled([...this._adoptionInFlight.values()]);
            for (const t of [...this._attaches.keys()]) this._stopAttach(t);
            for (const t of [...this._attachRestartTimers.keys(), ...this._attachRestartAttempts.keys()]) this._clearAttachRestart(t);
            for (const t of [...this._hydrationWaiters.keys()]) this._releaseHydrationWaiters(t, void 0);
            this._children.clear(), this._attaches.clear(), this._adoptionInFlight.clear(), this._adoptionTokens.clear(), this._attachResumeCursor.clear(), this._attachTurnBracket.clear(), this._stopDiscoveryWatch(), this._resetSnapshotWaiter(), this._discoveryDesired && !this._disposed && this._ensureDiscoveryWatch();
          } finally {
            this._stoppingAll = !1;
          }
        }
        _onSessionLivenessLost() {
          const e = this._disposed || this._isWorkbenchShuttingDown() ? [] : this._collectLiveChildren();
          (async () => (await this.stopAll(), e.length > 0 && this._interruptUnrevivableChildren(e)))();
        }
        _isWorkbenchShuttingDown() {
          if (!this._instantiationService) return !1;
          try {
            return this._instantiationService.invokeFunction(e => e.get(Ed)).willShutdown;
          } catch {
            return !0;
          }
        }
        _collectLiveChildren() {
          const e = [];
          for (const t of this._children.values()) {
            if (!t.parentToolCallId?.trim() || Im(t.sessionId)) continue;
            const n = this._attaches.get(t.sessionId),
              i = this._attachTurnBracket.get(t.sessionId),
              r = n?.turnActive === !0 || n === void 0 && i?.turnActive === !0,
              s = n?.blockInteractionBeginUntilTurnStarted === !0 || n === void 0 && i?.blockInteractionBeginUntilTurnStarted === !0;
            (r || !s && t.status === SEe.RUNNING) && e.push(t);
          }
          return e;
        }
        _interruptUnrevivableChildren(e) {
          (async () => {
            const t = await this._resolveAdoptionServices();
            if (!(!t || this._disposed)) for (const n of e) try {
              if ((await t.subagentComposerService.findSubagentForToolCall(n.parentToolCallId, n.parentSessionId)) !== void 0) continue;
              await t.subagentComposerService.markSubagentInterrupted({
                subagentComposerId: n.sessionId,
                toolCallId: n.parentToolCallId,
                parentComposerId: n.parentSessionId
              });
            } catch (i) {
              this._logService.warn(`[AgentHostChildSessionMirror] failed to settle child ${n.sessionId} after agent-host session loss`, i);
            }
          })();
        }
        _resetSnapshotWaiter() {
          this._catalogSessionIds.clear(), this._snapshotReceived = !1, this._snapshotDeferred.isSettled || (this._snapshotDeferred.p.catch(() => {}), this._snapshotDeferred.error(new vb("Agent host session catalog watch stopped."))), this._snapshotDeferred = new $p();
        }
        _releaseSnapshotWaiterIfNoSnapshot() {
          this._snapshotReceived || this._disposed || (this._snapshotDeferred.isSettled || this._snapshotDeferred.complete(), this._snapshotDeferred = new $p());
        }
        dispose() {
          this._disposed = !0, this._discoveryDesired = !1, this.stopAll(), this._store.dispose(), this._attachRestartTimers.dispose();
        }
        handleWatchEventForTest(e) {
          this._handleWatchEvent(e);
        }
        setWatchDeletedBurstReporterForTest(e) {
          this._watchDeletedBurstReporter = e;
        }
        flushWatchDeletedBurstForTest() {
          return this._flushWatchDeletedBurst();
        }
        async _resolveAdoptionServices() {
          if (this._adoptionServices) return this._adoptionServices;
          if (this._instantiationService) return this._adoptionServicesPromise || (this._adoptionServicesPromise = (async () => {
            const [{
              ICloudAgentRepositoryService: e
            }, {
              IComposerDataService: t
            }, {
              ISubagentComposerService: n
            }, {
              IModelConfigService: i
            }, {
              IStorageService: r
            }, {
              ISelectedContextService: s
            }, {
              IStructuredLogService: o
            }, {
              IComposerUtilsService: a
            }] = await Promise.all([Promise.resolve().then(() => (wz(), mKh)), Promise.resolve().then(() => (rl(), H3n)), Promise.resolve().then(() => (jrr(), W6h)), Promise.resolve().then(() => (Vw(), rYi)), Promise.resolve().then(() => (Vn(), Gjc)), Promise.resolve().then(() => (rae(), WRh)), Promise.resolve().then(() => (em(), aeh)), Promise.resolve().then(() => (p9(), vDo))]);
            return this._instantiationService.invokeFunction(c => ({
              cloudAgentRepositoryService: c.get(e),
              composerDataService: c.get(t),
              subagentComposerService: c.get(n),
              modelConfigService: c.get(i),
              storageService: c.get(r),
              selectedContextService: c.get(s),
              structuredLogService: c.get(o),
              composerUtilsService: c.get(a)
            }));
          })().catch(e => {
            this._logService.warn("[AgentHostChildSessionMirror] failed to resolve composer adoption services", e);
          })), this._adoptionServices = await this._adoptionServicesPromise, this._adoptionServices;
        }
        _ensureDiscoveryWatch() {
          if (this._disposed || this._discoveryWatch) return;
          const e = new So(),
            t = new Arr().toBinary();
          let n;
          try {
            n = this._providerService.watchSessions(t)[Symbol.asyncIterator]();
          } catch (r) {
            e.dispose(), this._logService.warn("[AgentHostChildSessionMirror] watchSessions failed", r), this._discoveryDesired && !this._disposed ? this._scheduleDiscoveryRestart() : this._releaseSnapshotWaiterIfNoSnapshot();
            return;
          }
          const i = e.token.onCancellationRequested(() => {
            n.return?.();
          });
          this._discoveryWatch = {
            cancellation: e,
            cancelSubscription: i
          }, this._discoveryWatchStartedAtMs = Date.now(), (async () => {
            let r = !1;
            try {
              for (; !e.token.isCancellationRequested && !this._disposed;) {
                const s = await n.next();
                if (s.done || this._disposed || e.token.isCancellationRequested) break;
                this._discoveryRestartAttempts = 0;
                const o = Kit.fromBinary(s.value);
                this._handleWatchEvent(o);
              }
            } catch (s) {
              !e.token.isCancellationRequested && !this._disposed && (this._logService.warn("[AgentHostChildSessionMirror] watchSessions failed", s), r = !0);
            } finally {
              i.dispose(), await n.return?.(), e.dispose(), this._discoveryWatch?.cancellation === e && (this._discoveryWatch = void 0, r && this._discoveryDesired && !this._disposed ? this._scheduleDiscoveryRestart() : !this._snapshotReceived && !this._disposed && !e.token.isCancellationRequested && this._releaseSnapshotWaiterIfNoSnapshot());
            }
          })();
        }
        _scheduleDiscoveryRestart() {
          if (this._discoveryRestart.value || this._discoveryWatch || this._disposed) return;
          if (this._discoveryRestartAttempts += 1, this._discoveryRestartAttempts > 5) {
            this._logService.warn("[AgentHostChildSessionMirror] giving up watchSessions restart after 5 attempts"), this._releaseSnapshotWaiterIfNoSnapshot();
            return;
          }
          const e = this._discoveryRestartDelayMs ?? Math.min(250 * 2 ** (this._discoveryRestartAttempts - 1), 4e3);
          this._discoveryRestart.value = nl(() => {
            this._discoveryRestart.clear(), this._discoveryDesired && !this._disposed && this._ensureDiscoveryWatch();
          }, e);
        }
        _stopDiscoveryWatch() {
          this._discoveryRestart.clear();
          const e = this._discoveryWatch;
          e && (this._discoveryWatch = void 0, e.cancelSubscription?.dispose(), e.cancellation.cancel(), e.cancellation.dispose());
        }
        _handleWatchEvent(e) {
          switch (e.event.case) {
            case "snapshot":
              {
                this._catalogSessionIds.clear();
                for (const t of e.event.value.sessions) t.sessionId && this._catalogSessionIds.add(t.sessionId);
                this._snapshotReceived = !0, this._snapshotDeferred.isSettled || this._snapshotDeferred.complete();
                break;
              }
            case "added":
              {
                const t = e.event.value.session;
                if (t?.sessionId && this._catalogSessionIds.add(t.sessionId), !t?.parent) return;
                this._upsertChild(this._toChildInfo(t)), this._adoptChild(this._children.get(t.sessionId));
                break;
              }
            case "updated":
              {
                const t = e.event.value.session;
                if (!t) return;
                if (t.parent) {
                  const n = this._children.get(t.sessionId),
                    i = !!n?.parentToolCallId?.trim(),
                    r = this._toChildInfo(t);
                  this._upsertChild(r);
                  const s = this._children.get(r.sessionId) ?? r;
                  this._syncTrayRowForChild(s), this._settleChildComposerStatusIfIdle(r.sessionId), n && !i && s.parentToolCallId?.trim() && this._adoptChild(s);
                  return;
                }
                for (const n of this._children.values()) (n.parentSessionId === t.sessionId || n.rootSessionId === t.sessionId) && this._syncTrayRowForChild(n);
                break;
              }
            case "deleted":
              {
                const t = e.event.value.sessionId,
                  n = this._catalogSessionIds.delete(t),
                  i = this._hasLocalChildState(t);
                this._recordWatchDeleted(t, {
                  knownChild: i,
                  announced: n || i
                }), this._removeChildAsync(t, {
                  settleComposer: i
                });
                break;
              }
            case void 0:
              break;
            default:
              {
                const t = e.event;
                break;
              }
          }
        }
        _toChildInfo(e) {
          const t = e.parent;
          return {
            sessionId: e.sessionId,
            parentSessionId: t.parentSessionId,
            parentToolCallId: t.parentToolCallId,
            rootSessionId: t.rootSessionId,
            status: e.status,
            lastEventId: e.lastEventId,
            ...(e.modelId?.trim() ? {
              modelId: e.modelId.trim()
            } : {})
          };
        }
        _upsertChild(e) {
          const t = this._children.get(e.sessionId);
          t ? this._children.set(e.sessionId, {
            ...t,
            ...e,
            parentToolCallId: e.parentToolCallId || t.parentToolCallId,
            modelId: e.modelId?.trim() || t.modelId
          }) : (this._children.set(e.sessionId, e), this._adoptionTokens.set(e.sessionId, {})), this._fireChildAdopted(e.sessionId);
        }
        _fireChildAdopted(e) {
          for (const t of [...this._adoptionListeners]) try {
            t.onChildAdopted(e);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] child adoption listener failed for ${e}`, n);
          }
        }
        _fireChildRemoved(e) {
          for (const t of [...this._adoptionListeners]) try {
            t.onChildRemoved(e);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] child removal listener failed for ${e}`, n);
          }
        }
        _removeChild(e) {
          this._removeChildAsync(e);
        }
        _hasLocalChildState(e) {
          return this._children.has(e) || this._attaches.has(e) || this._adoptionInFlight.has(e) || this._attachTurnBracket.has(e) || this._attachResumeCursor.has(e) || this._attachRestartTimers.has(e) || this._attachRestartAttempts.has(e) || this._interactionMirrors.has(e) || this._hydrationWaiters.has(e);
        }
        async _removeChildAsync(e, t) {
          this._adoptionTokens.delete(e), await this._forgetChildLocalState(e, t), this._children.delete(e), this._adoptionInFlight.delete(e), this._attachResumeCursor.delete(e), this._attachTurnBracket.delete(e);
        }
        async _forgetChildLocalState(e, t) {
          const n = this._attaches.get(e);
          n && this._endChildAttachTurn(n), this._stopAttach(e), this._clearAttachRestart(e), this._disposeInteractionMirror(e), this._backgroundWorkService?.clearSubagentWork(e), this._releaseHydrationWaiters(e, void 0), this._fireChildRemoved(e), t?.settleComposer !== !1 && (await this._forceSettleChildComposerStatusAsync(e));
        }
        _recordWatchDeleted(e, {
          knownChild: t,
          announced: n
        }) {
          const i = this._adoptionServices === void 0 ? void 0 : this._adoptionServices.composerDataService.getHandleIfLoaded(e) !== void 0;
          if (this._logService.info(`[AgentHostChildSessionMirror] watchSessions.deleted ${e} knownChild=${t} announced=${n} composerLoaded=${i ?? "unresolved"}`), this._incrementMetric(kWh, {
            known_child: String(t),
            announced: String(n),
            composer_loaded: i === void 0 ? "unresolved" : String(i)
          }), !n) return;
          const r = Date.now();
          let s = this._watchDeletedBurst;
          s === void 0 && (s = {
            startedAtMs: r,
            lastEventAtMs: r,
            knownSessionIds: [],
            unknownSessionIds: [],
            unknownLoadedCount: 0,
            msSinceDiscoveryWatchStarted: this._discoveryWatchStartedAtMs === void 0 || this._discoveryWatch === void 0 ? void 0 : r - this._discoveryWatchStartedAtMs,
            msSinceRegistrationChange: this._lastRegistrationChangeAtMs === void 0 ? void 0 : r - this._lastRegistrationChangeAtMs
          }, this._watchDeletedBurst = s, this._watchDeletedBurstFlush.value = nl(() => {
            this._flushWatchDeletedBurst();
          }, yWh)), s.lastEventAtMs = r, t ? s.knownSessionIds.push(e) : (s.unknownSessionIds.push(e), i === !0 && (s.unknownLoadedCount += 1));
        }
        _flushWatchDeletedBurst() {
          const e = this._watchDeletedBurst;
          if (e === void 0) return;
          this._watchDeletedBurst = void 0, this._watchDeletedBurstFlush.clear();
          const t = {
            knownSessionIds: e.knownSessionIds,
            unknownSessionIds: e.unknownSessionIds,
            unknownLoadedCount: e.unknownLoadedCount,
            spanMs: e.lastEventAtMs - e.startedAtMs,
            discoveryWatchActive: this._discoveryWatch !== void 0,
            snapshotReceived: this._snapshotReceived,
            msSinceDiscoveryWatchStarted: e.msSinceDiscoveryWatchStarted,
            msSinceRegistrationChange: e.msSinceRegistrationChange
          };
          if (this._logService.info(`[AgentHostChildSessionMirror] watchSessions.deleted burst: unknown=${t.unknownSessionIds.length} known=${t.knownSessionIds.length} unknownLoaded=${t.unknownLoadedCount} spanMs=${t.spanMs}`), t.unknownSessionIds.length >= SWh) try {
            this._watchDeletedBurstReporter(t);
          } catch (n) {
            this._logService.warn("[AgentHostChildSessionMirror] failed to report watchSessions.deleted burst", n);
          }
          return t;
        }
        _incrementMetric(e, t) {
          if (this._metricsService === void 0) {
            this._metricsService = null;
            try {
              this._metricsService = this._instantiationService?.invokeFunction(n => n.get(yp)) ?? null;
            } catch {}
          }
          try {
            this._metricsService?.increment({
              stat: e,
              tags: t
            });
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to increment ${e}`, n);
          }
        }
        _ensureInteractionMirror(e) {
          if (this._disposed || this._interactionMirrors.has(e) || !this._instantiationService || typeof this._providerService.watchSessionInteractions != "function") return;
          const [t, n] = Vh().withCancel(),
            i = new por(e, this._providerService, this._logService, () => {
              const r = this._interactionMirrors.get(e);
              r?.mirror === i && (this._interactionMirrors.delete(e), r.cancel());
            });
          this._interactionMirrors.set(e, {
            mirror: i,
            cancel: n
          });
          try {
            i.bindSurface({
              ctx: t,
              interactionListener: {
                query: (r, s) => this._queryChildInteractionSurface(e, o => o.query(r, s)),
                answerHostQuestion: (r, s) => this._queryChildInteractionSurface(e, o => o.answerHostQuestion?.(r, s) ?? Promise.reject(new Error("This composer cannot show a Host question")))
              }
            });
          } catch (r) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to bind child interaction surface for ${e}`, r), this._disposeInteractionMirror(e);
          }
        }
        _disposeInteractionMirror(e) {
          const t = this._interactionMirrors.get(e);
          t && (this._interactionMirrors.delete(e), t.cancel(), t.mirror.dispose());
        }
        async _queryChildInteractionSurface(e, t) {
          const n = this._attaches.get(e),
            i = await this._resolveAdoptionServices(),
            r = n ? await this._resolveAttachComposerHandle(n) : void 0;
          if (!n || !r || !i || !this._instantiationService) throw new Error(`No child composer surface for session ${e}`);
          await i.composerUtilsService?.ensureCapabilitiesAreLoaded(r);
          const s = await this._ensureAttachAdapter(n);
          try {
            return await t(s);
          } finally {
            this._attaches.get(e) === n && !n.turnActive && this._releaseAttachComposerRefs(n);
          }
        }
        _adoptChild(e) {
          if (this._disposed || this._stoppingAll) return Promise.resolve();
          const t = this._adoptionTokens.get(e.sessionId);
          if (!t) return Promise.resolve();
          const i = (this._adoptionInFlight.get(e.sessionId) ?? Promise.resolve()).catch(() => {}).then(() => {
            const r = this._children.get(e.sessionId);
            if (r) return this._adoptChildUnlocked(r, t);
          });
          return this._adoptionInFlight.set(e.sessionId, i), i.finally(() => {
            this._adoptionInFlight.get(e.sessionId) === i && this._adoptionInFlight.delete(e.sessionId);
          });
        }
        _isCurrentAdoption(e, t) {
          return !this._disposed && !this._stoppingAll && this._children.has(e.sessionId) && this._adoptionTokens.get(e.sessionId) === t;
        }
        async _adoptChildUnlocked(e, t) {
          if (this._isCurrentAdoption(e, t)) try {
            const n = await this._resolveAdoptionServices();
            if (!this._isCurrentAdoption(e, t)) return;
            if (n) {
              const i = this._children.get(e.sessionId);
              if (!i || !this._isCurrentAdoption(i, t) || !i.parentToolCallId?.trim()) return;
              if (!(await this._linkTaskBubble(n, i))) {
                await this._failClosedChildAdoption(i, t, "Parent Task bubble link unavailable");
                return;
              }
              if (!this._isCurrentAdoption(i, t)) return;
              const r = await this._ensureChildComposer(n, i);
              if (!this._isCurrentAdoption(i, t)) {
                await this._forgetChildLocalState(i.sessionId);
                return;
              }
              const s = this._children.get(i.sessionId);
              if (!s) return;
              this._syncTrayRowForChild(s), this._ensureAttach(s, r);
            } else this._instantiationService ? await this._failClosedChildAdoption(e, t, "Composer adoption services unavailable") : this._ensureAttach(e, void 0);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to adopt child session ${e.sessionId}`, n), await this._failClosedChildAdoption(e, t, "Child adoption failed");
          }
        }
        async _failClosedChildAdoption(e, t, n) {
          if (!this._isCurrentAdoption(e, t)) return;
          this._adoptionTokens.delete(e.sessionId), this._logService.error(`[AgentHostChildSessionMirror] Cannot adopt child ${e.sessionId}: ${n}`);
          const i = () => !this._disposed && !this._stoppingAll && this._children.has(e.sessionId);
          !(i() ? await this._interruptSessionTree({
            sessionId: e.sessionId,
            reason: n
          }) : !0) && i() && this._logService.error(`[AgentHostChildSessionMirror] Failed to contain unlinked child ${e.sessionId}`);
          const s = e.parentToolCallId?.trim();
          this._adoptionServices && s && (await this._stampParentTaskBubble(this._adoptionServices, {
            sessionId: e.sessionId,
            parentComposerId: e.parentSessionId,
            toolCallId: s,
            status: "error",
            error: `Subagent could not be linked to its parent Task: ${n}`
          })), await this._forgetChildLocalState(e.sessionId);
        }
        async _interruptSessionTree(e) {
          try {
            return Prr.fromBinary(await this._providerService.interruptTurn(new Yit({
              sessionId: e.sessionId,
              sessionTree: !0,
              reason: e.reason
            }).toBinary())).interrupted;
          } catch (t) {
            return this._logService.warn(`[AgentHostChildSessionMirror] Failed to interrupt unlinked session tree ${e.sessionId}`, t), !1;
          }
        }
        async _linkTaskBubble(e, t) {
          const n = t.parentToolCallId?.trim();
          return n ? e.subagentComposerService.linkParentToSubagentWhenReady({
            toolCallId: n,
            subagentComposerId: t.sessionId,
            parentComposerId: t.parentSessionId,
            timeoutMs: bWh
          }) : !1;
        }
        async _ensureChildComposer(e, t) {
          const n = await e.subagentComposerService.resolveTaskLaunchMetadata({
              toolCallId: t.parentToolCallId,
              parentComposerId: t.parentSessionId
            }),
            i = t.modelId?.trim() || n.modelId?.trim(),
            r = e.composerDataService.getHandleIfLoaded(t.sessionId) ?? (await e.composerDataService.getComposerHandleById(t.sessionId));
          if (r) {
            if (this._ensureSubagentInfo(e, r, t, n.subagentTypeName), i) {
              const p = this._resolveChildModelConfig(e, r.data.modelConfig, i);
              RB_(r.data.modelConfig, p) || e.modelConfigService.setModelConfigForComposer?.(r, p);
            }
            return r;
          }
          const {
              createEmptyComposer: s
            } = await Promise.resolve().then(() => (If(), Xzi)),
            {
              SubagentType: o
            } = await Promise.resolve().then(() => (Nu(), cto)),
            a = e.composerDataService.getHandleIfLoaded(t.parentSessionId) ?? (await e.composerDataService.getComposerHandleById(t.parentSessionId)),
            c = a?.data.modelConfig ?? e.modelConfigService.getModelConfig("composer"),
            l = this._resolveChildModelConfig(e, c, i),
            u = s({
              ...l,
              maxMode: l.maxMode ?? !1
            }, t.sessionId, a?.data.unifiedMode ?? "agent");
          u.subagentInfo = {
            subagentType: o.TASK,
            parentComposerId: t.parentSessionId,
            conversationLengthAtSpawn: a?.data.fullConversationHeadersOnly?.length ?? 0,
            additionalData: {},
            toolCallId: t.parentToolCallId,
            toolCallIdHistory: t.parentToolCallId ? [t.parentToolCallId] : [],
            rootParentConversationId: t.rootSessionId,
            ...(n.subagentTypeName ? {
              subagentTypeName: n.subagentTypeName
            } : {})
          }, a?.data.workspaceIdentifier && (u.workspaceIdentifier = a.data.workspaceIdentifier), a?.data.gitWorktree && (u.gitWorktree = {
            ...a.data.gitWorktree
          }), u.name = e.subagentComposerService.resolveTaskDescriptionTitle({
            toolCallId: t.parentToolCallId,
            parentComposerId: t.parentSessionId
          });
          const h = await e.composerDataService.appendSubComposer(u);
          if (!h) throw new Error(`Failed to append child composer for ${t.sessionId}`);
          return typeof e.modelConfigService.setModelConfigForComposer == "function" && e.modelConfigService.setModelConfigForComposer(h, l), a && e.composerDataService.updateComposerDataSetStore(a, p => {
            const g = a.data.subagentComposerIds ?? [];
            g.includes(t.sessionId) || p("subagentComposerIds", [...g, t.sessionId]);
          }), h;
        }
        _resolveChildModelConfig(e, t, n) {
          const i = t ?? e.modelConfigService.getModelConfig("composer"),
            r = {
              modelName: n ?? i.modelName,
              maxMode: i.maxMode === !0
            },
            s = typeof e.modelConfigService.fixupModelConfigForCurrentFlag == "function" ? e.modelConfigService.fixupModelConfigForCurrentFlag(r) : void 0,
            o = s?.selectedModels?.length ? s.selectedModels : void 0,
            a = i.selectedModels,
            c = o && a && a.length === o.length && o.every((l, u) => l.modelId === a[u].modelId) ? a : o;
          return {
            modelName: o?.[0]?.modelId ?? r.modelName,
            maxMode: r.maxMode === !0,
            ...(c?.length ? {
              selectedModels: c.map(l => ({
                modelId: l.modelId,
                parameters: (l.parameters ?? []).map(u => ({
                  ...u
                }))
              }))
            } : {})
          };
        }
        _ensureSubagentInfo(e, t, n, i) {
          Promise.resolve().then(() => (Nu(), cto)).then(({
            SubagentType: r
          }) => {
            e.composerDataService.updateComposerDataSetStore(t, s => {
              const o = t.data.subagentInfo,
                a = [...(o?.toolCallIdHistory ?? [])];
              a.length === 0 && o?.toolCallId && a.push(o.toolCallId), n.parentToolCallId && !a.includes(n.parentToolCallId) && a.push(n.parentToolCallId), s("subagentInfo", {
                ...(o ?? {}),
                subagentType: r.TASK,
                parentComposerId: n.parentSessionId,
                conversationLengthAtSpawn: o?.conversationLengthAtSpawn ?? 0,
                additionalData: o?.additionalData ?? {},
                toolCallId: n.parentToolCallId || o?.toolCallId,
                toolCallIdHistory: a,
                rootParentConversationId: n.rootSessionId,
                ...(i || o?.subagentTypeName ? {
                  subagentTypeName: i ?? o?.subagentTypeName
                } : {})
              });
            });
          });
        }
        _syncTrayRowForChild(e) {
          if (!this._backgroundWorkService) return;
          if (!this._adoptionTokens.has(e.sessionId)) {
            this._backgroundWorkService.clearSubagentWork(e.sessionId);
            return;
          }
          const t = this._attaches.get(e.sessionId),
            n = this._attachTurnBracket.get(e.sessionId),
            i = t?.turnActive === !0 || t === void 0 && n?.turnActive === !0,
            r = t?.blockInteractionBeginUntilTurnStarted === !0 || t === void 0 && n?.blockInteractionBeginUntilTurnStarted === !0;
          if (i) {
            this._upsertTrayRow(e);
            return;
          }
          if (r) {
            this._backgroundWorkService.clearSubagentWork(e.sessionId);
            return;
          }
          if (e.status === SEe.RUNNING) {
            this._upsertTrayRow(e);
            return;
          }
          this._backgroundWorkService.clearSubagentWork(e.sessionId);
        }
        _beginChildAttachTurn(e, t, n = "midTurn") {
          const i = e.turnActive;
          e.turnActive = !0, e.blockInteractionBeginUntilTurnStarted = !1, i || (e.turnStart = n === "turnStarted" && e.composerHandle ? gor(e.composerHandle.data.fullConversationHeadersOnly) : void 0), !i && t !== void 0 && (e.humanBubblePending = !1, e.echoedUserMessage = void 0), this._writeAttachTurnBracket(e);
          const r = this._children.get(e.sessionId);
          r && this._upsertTrayRow(r);
          const s = this._adoptionServices;
          if (!e.composerHandle || !s) return;
          let o = !1;
          s.composerDataService.updateComposerDataSetStore(e.composerHandle, a => {
            a("status", "generating"), !i && t !== void 0 && (a("chatGenerationUUID", t || zn()), o = !0);
          }), o && this._disposeAttachAdapters(e);
        }
        _endChildAttachTurn(e, t) {
          e.turnActive = !1, e.blockInteractionBeginUntilTurnStarted = !0, e.humanBubblePending = !1, e.echoedUserMessage = void 0, e.turnStart = void 0, this._writeAttachTurnBracket(e);
          const n = this._children.get(e.sessionId);
          (t?.forceComposerSettle === !0 || !mWh(n?.status)) && t?.forceComposerSettle !== !0 && this._trySettleChildComposerStatusSync(e.sessionId, e.composerHandle), this._backgroundWorkService?.clearSubagentWork(e.sessionId), this._disposeAttachAdapters(e, "Child turn settled"), e.composerHandle = void 0;
        }
        _shouldSettleChildComposerStatusIfIdle(e) {
          if (this._disposed) return !1;
          const t = this._children.get(e);
          if (!t || mWh(t.status)) return !1;
          const n = this._attaches.get(e),
            i = this._attachTurnBracket.get(e);
          return !(!(n?.blockInteractionBeginUntilTurnStarted === !0 || n === void 0 && i?.blockInteractionBeginUntilTurnStarted === !0) || n?.turnActive === !0 || i?.turnActive === !0);
        }