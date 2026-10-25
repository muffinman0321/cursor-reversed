constructor(t, e, n, i, r, s) {
          this._providerService = t, this._logService = e, this._instantiationService = n, this._backgroundWorkService = i, this._discoveryRestartDelayMs = s, this._children = new Map(), this._attaches = new Map(), this._interactionMirrors = new Map(), this._adoptionInFlight = new Map(), this._adoptionTokens = new Map(), this._attachRestartAttempts = new Map(), this._attachRestartTimers = new ua(), this._attachResumeCursor = new Map(), this._attachTurnBracket = new Map(), this._store = new Pt(), this._discoveryRestart = this._store.add(new ei()), this._discoveryRestartAttempts = 0, this._disposed = !1, this._discoveryDesired = !1, this._catalogSessionIds = new Set(), this._snapshotReceived = !1, this._snapshotDeferred = new df(), this._adoptionListeners = new Set(), this._hydrationWaiters = new Map(), this._watchDeletedBurstFlush = this._store.add(new ei()), this._watchDeletedBurstReporter = Od0, this._stoppingAll = !1, this._adoptionServices = r, this._store.add(this._providerService.onDidChangeRegistration?.(() => {
            this._lastRegistrationChangeAtMs = Date.now(), this._onSessionLivenessLost();
          }) ?? {
            dispose: () => {}
          });
        }
        registerAdoptionListener(t) {
          this._adoptionListeners.add(t);
          for (const e of [...this._children.keys()]) try {
            t.onChildAdopted(e);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] child adoption listener failed for ${e}`, n);
          }
          return {
            dispose: () => this._adoptionListeners.delete(t)
          };
        }
        waitForChildHydration(t, e) {
          if (!(this._disposed || !this._children.has(t)) && !((this._attachResumeCursor.get(t) ?? 0n) >= e)) return new Promise(n => {
            const i = this._hydrationWaiters.get(t) ?? [];
            i.push({
              eventId: e,
              resolve: n
            }), this._hydrationWaiters.set(t, i);
          });
        }
        _releaseHydrationWaiters(t, e) {
          const n = this._hydrationWaiters.get(t);
          if (!n?.length) return;
          const i = e === void 0 ? n : n.filter(s => s.eventId <= e);
          if (i.length === 0) return;
          const r = e === void 0 ? [] : n.filter(s => s.eventId > e);
          r.length === 0 ? this._hydrationWaiters.delete(t) : this._hydrationWaiters.set(t, r);
          for (const s of i) s.resolve();
        }
        getChildSessions() {
          return [...this._children.values()];
        }
        getChildSession(t) {
          return this._children.get(t);
        }
        ensureDiscovery() {
          this._disposed || (this._discoveryDesired = !0, this._ensureDiscoveryWatch());
        }
        async waitForSnapshot(t) {
          if (this.ensureDiscovery(), this._snapshotReceived) return this._catalogSessionIds;
          if (t?.aborted || this._disposed) throw new IS("Cancelled while waiting for agent host session catalog.");
          return t === void 0 ? (await this._snapshotDeferred.p, this._catalogSessionIds) : (await new Promise((e, n) => {
            const i = () => n(new IS("Cancelled while waiting for agent host session catalog."));
            t.addEventListener("abort", i, {
              once: !0
            }), this._snapshotDeferred.p.then(e, n).finally(() => {
              t.removeEventListener("abort", i);
            });
          }), this._catalogSessionIds);
        }
        onSubagentStarted(t) {
          if (this._disposed) return;
          if (wc(t.childSessionId)) {
            this._adoptCloudChild(t);
            return;
          }
          this.ensureDiscovery();
          const e = {
            sessionId: t.childSessionId,
            parentSessionId: t.parentSessionId,
            parentToolCallId: t.parentToolCallId,
            rootSessionId: t.rootSessionId,
            status: this._children.get(t.childSessionId)?.status ?? iTe.RUNNING,
            lastEventId: 0n
          };
          this._upsertChild(e), this._adoptChild(this._children.get(e.sessionId) ?? e);
        }
        async _adoptCloudChild(t) {
          try {
            const e = await this._resolveAdoptionServices();
            if (this._disposed) return;
            if (e?.cloudAgentRepositoryService === void 0) {
              this._logService.error(`[AgentHostChildSessionMirror] Cannot adopt cloud child ${t.childSessionId}: adoption services unavailable`);
              return;
            }
            e.subagentComposerService.linkParentToSubagent(t.parentToolCallId, t.childSessionId, t.parentSessionId);
            const n = await this._ensureCloudChildLoadable(e.cloudAgentRepositoryService, t.childSessionId);
            if (this._disposed) return;
            if (!n) {
              this._logService.warn(`[AgentHostChildSessionMirror] Cannot arm cloud child ${t.childSessionId}: repository row unavailable after retries`);
              return;
            }
            e.cloudAgentRepositoryService.noteCloudSubagentRunDispatched(t.childSessionId);
          } catch (e) {
            this._logService.error(`[AgentHostChildSessionMirror] Failed to adopt cloud child ${t.childSessionId}`, e);
          }
        }
        async _ensureCloudChildLoadable(t, e) {
          for (let n = 0; n <= MSl.length; n += 1) {
            if (this._disposed || (await t.ensureLoadableCloudSubagent(e), this._disposed)) return !1;
            if (t.getAgentHeader(e) !== void 0) return !0;
            const i = MSl[n];
            i !== void 0 && (await pd(i));
          }
          return !1;
        }
        forgetSession(t) {
          return this._forgetSessionAsync(t);
        }
        async _forgetSessionAsync(t) {
          const e = [...this._children.values()].filter(n => n.sessionId === t || n.parentSessionId === t || n.rootSessionId === t).map(n => n.sessionId);
          for (const n of e) await this._removeChildAsync(n);
        }
        stopAll() {
          if (this._stopAllInFlight) return this._stopAllInFlight;
          const t = this._stopAllAsync();
          return this._stopAllInFlight = t.finally(() => {
            this._stopAllInFlight === t && (this._stopAllInFlight = void 0);
          }), this._stopAllInFlight;
        }
        async _stopAllAsync() {
          this._stoppingAll = !0, this._adoptionTokens.clear();
          try {
            const t = new Set([...this._children.keys(), ...this._attaches.keys()]);
            for (const e of t) await this._forgetChildLocalState(e);
            await Promise.allSettled([...this._adoptionInFlight.values()]);
            for (const e of [...this._attaches.keys()]) this._stopAttach(e);
            for (const e of [...this._attachRestartTimers.keys(), ...this._attachRestartAttempts.keys()]) this._clearAttachRestart(e);
            for (const e of [...this._hydrationWaiters.keys()]) this._releaseHydrationWaiters(e, void 0);
            this._children.clear(), this._attaches.clear(), this._adoptionInFlight.clear(), this._adoptionTokens.clear(), this._attachResumeCursor.clear(), this._attachTurnBracket.clear(), this._stopDiscoveryWatch(), this._resetSnapshotWaiter(), this._discoveryDesired && !this._disposed && this._ensureDiscoveryWatch();
          } finally {
            this._stoppingAll = !1;
          }
        }
        _onSessionLivenessLost() {
          const t = this._disposed || this._isWorkbenchShuttingDown() ? [] : this._collectLiveChildren();
          (async () => (await this.stopAll(), t.length > 0 && this._interruptUnrevivableChildren(t)))();
        }
        _isWorkbenchShuttingDown() {
          if (!this._instantiationService) return !1;
          try {
            return this._instantiationService.invokeFunction(t => t.get(Cp)).willShutdown;
          } catch {
            return !0;
          }
        }
        _collectLiveChildren() {
          const t = [];
          for (const e of this._children.values()) {
            if (!e.parentToolCallId?.trim() || wc(e.sessionId)) continue;
            const n = this._attaches.get(e.sessionId),
              i = this._attachTurnBracket.get(e.sessionId),
              r = n?.turnActive === !0 || n === void 0 && i?.turnActive === !0,
              s = n?.blockInteractionBeginUntilTurnStarted === !0 || n === void 0 && i?.blockInteractionBeginUntilTurnStarted === !0;
            (r || !s && e.status === iTe.RUNNING) && t.push(e);
          }
          return t;
        }
        _interruptUnrevivableChildren(t) {
          (async () => {
            const e = await this._resolveAdoptionServices();
            if (!(!e || this._disposed)) for (const n of t) try {
              if ((await e.subagentComposerService.findSubagentForToolCall(n.parentToolCallId, n.parentSessionId)) !== void 0) continue;
              await e.subagentComposerService.markSubagentInterrupted({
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
          this._catalogSessionIds.clear(), this._snapshotReceived = !1, this._snapshotDeferred.isSettled || (this._snapshotDeferred.p.catch(() => {}), this._snapshotDeferred.error(new IS("Agent host session catalog watch stopped."))), this._snapshotDeferred = new df();
        }
        _releaseSnapshotWaiterIfNoSnapshot() {
          this._snapshotReceived || this._disposed || (this._snapshotDeferred.isSettled || this._snapshotDeferred.complete(), this._snapshotDeferred = new df());
        }
        dispose() {
          this._disposed = !0, this._discoveryDesired = !1, this.stopAll(), this._store.dispose(), this._attachRestartTimers.dispose();
        }
        handleWatchEventForTest(t) {
          this._handleWatchEvent(t);
        }
        setWatchDeletedBurstReporterForTest(t) {
          this._watchDeletedBurstReporter = t;
        }
        flushWatchDeletedBurstForTest() {
          return this._flushWatchDeletedBurst();
        }
        async _resolveAdoptionServices() {
          if (this._adoptionServices) return this._adoptionServices;
          if (this._instantiationService) return this._adoptionServicesPromise || (this._adoptionServicesPromise = (async () => {
            const [{
              ICloudAgentRepositoryService: t
            }, {
              IComposerDataService: e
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
            }] = await Promise.all([Promise.resolve().then(() => (vT(), pHf)), Promise.resolve().then(() => (Hl(), uEi)), Promise.resolve().then(() => (N2n(), fLf)), Promise.resolve().then(() => (qf(), Gns)), Promise.resolve().then(() => (er(), k_d)), Promise.resolve().then(() => (hle(), $Cf)), Promise.resolve().then(() => (jm(), YCd)), Promise.resolve().then(() => (t7(), vvl))]);
            return this._instantiationService.invokeFunction(l => ({
              cloudAgentRepositoryService: l.get(t),
              composerDataService: l.get(e),
              subagentComposerService: l.get(n),
              modelConfigService: l.get(i),
              storageService: l.get(r),
              selectedContextService: l.get(s),
              structuredLogService: l.get(o),
              composerUtilsService: l.get(a)
            }));
          })().catch(t => {
            this._logService.warn("[AgentHostChildSessionMirror] failed to resolve composer adoption services", t);
          })), this._adoptionServices = await this._adoptionServicesPromise, this._adoptionServices;
        }
        _ensureDiscoveryWatch() {
          if (this._disposed || this._discoveryWatch) return;
          const t = new Al(),
            e = new Mhs().toBinary();
          let n;
          try {
            n = this._providerService.watchSessions(e)[Symbol.asyncIterator]();
          } catch (r) {
            t.dispose(), this._logService.warn("[AgentHostChildSessionMirror] watchSessions failed", r), this._discoveryDesired && !this._disposed ? this._scheduleDiscoveryRestart() : this._releaseSnapshotWaiterIfNoSnapshot();
            return;
          }
          const i = t.token.onCancellationRequested(() => {
            n.return?.();
          });
          this._discoveryWatch = {
            cancellation: t,
            cancelSubscription: i
          }, this._discoveryWatchStartedAtMs = Date.now(), (async () => {
            let r = !1;
            try {
              for (; !t.token.isCancellationRequested && !this._disposed;) {
                const s = await n.next();
                if (s.done || this._disposed || t.token.isCancellationRequested) break;
                this._discoveryRestartAttempts = 0;
                const o = rTe.fromBinary(s.value);
                this._handleWatchEvent(o);
              }
            } catch (s) {
              !t.token.isCancellationRequested && !this._disposed && (this._logService.warn("[AgentHostChildSessionMirror] watchSessions failed", s), r = !0);
            } finally {
              i.dispose(), await n.return?.(), t.dispose(), this._discoveryWatch?.cancellation === t && (this._discoveryWatch = void 0, r && this._discoveryDesired && !this._disposed ? this._scheduleDiscoveryRestart() : !this._snapshotReceived && !this._disposed && !t.token.isCancellationRequested && this._releaseSnapshotWaiterIfNoSnapshot());
            }
          })();
        }
        _scheduleDiscoveryRestart() {
          if (this._discoveryRestart.value || this._discoveryWatch || this._disposed) return;
          if (this._discoveryRestartAttempts += 1, this._discoveryRestartAttempts > 5) {
            this._logService.warn("[AgentHostChildSessionMirror] giving up watchSessions restart after 5 attempts"), this._releaseSnapshotWaiterIfNoSnapshot();
            return;
          }
          const t = this._discoveryRestartDelayMs ?? Math.min(250 * 2 ** (this._discoveryRestartAttempts - 1), 4e3);
          this._discoveryRestart.value = $l(() => {
            this._discoveryRestart.clear(), this._discoveryDesired && !this._disposed && this._ensureDiscoveryWatch();
          }, t);
        }
        _stopDiscoveryWatch() {
          this._discoveryRestart.clear();
          const t = this._discoveryWatch;
          t && (this._discoveryWatch = void 0, t.cancelSubscription?.dispose(), t.cancellation.cancel(), t.cancellation.dispose());
        }
        _handleWatchEvent(t) {
          switch (t.event.case) {
            case "snapshot":
              {
                this._catalogSessionIds.clear();
                for (const e of t.event.value.sessions) e.sessionId && this._catalogSessionIds.add(e.sessionId);
                this._snapshotReceived = !0, this._snapshotDeferred.isSettled || this._snapshotDeferred.complete();
                break;
              }
            case "added":
              {
                const e = t.event.value.session;
                if (e?.sessionId && this._catalogSessionIds.add(e.sessionId), !e?.parent) return;
                this._upsertChild(this._toChildInfo(e)), this._adoptChild(this._children.get(e.sessionId));
                break;
              }
            case "updated":
              {
                const e = t.event.value.session;
                if (!e) return;
                if (e.parent) {
                  const n = this._children.get(e.sessionId),
                    i = !!n?.parentToolCallId?.trim(),
                    r = this._toChildInfo(e);
                  this._upsertChild(r);
                  const s = this._children.get(r.sessionId) ?? r;
                  this._syncTrayRowForChild(s), this._settleChildComposerStatusIfIdle(r.sessionId), n && !i && s.parentToolCallId?.trim() && this._adoptChild(s);
                  return;
                }
                for (const n of this._children.values()) (n.parentSessionId === e.sessionId || n.rootSessionId === e.sessionId) && this._syncTrayRowForChild(n);
                break;
              }
            case "deleted":
              {
                const e = t.event.value.sessionId,
                  n = this._catalogSessionIds.delete(e),
                  i = this._hasLocalChildState(e);
                this._recordWatchDeleted(e, {
                  knownChild: i,
                  announced: n || i
                }), this._removeChildAsync(e, {
                  settleComposer: i
                });
                break;
              }
            case void 0:
              break;
            default:
              {
                const e = t.event;
                break;
              }
          }
        }
        _toChildInfo(t) {
          const e = t.parent;
          return {
            sessionId: t.sessionId,
            parentSessionId: e.parentSessionId,
            parentToolCallId: e.parentToolCallId,
            rootSessionId: e.rootSessionId,
            status: t.status,
            lastEventId: t.lastEventId,
            ...(t.modelId?.trim() ? {
              modelId: t.modelId.trim()
            } : {})
          };
        }
        _upsertChild(t) {
          const e = this._children.get(t.sessionId);
          e ? this._children.set(t.sessionId, {
            ...e,
            ...t,
            parentToolCallId: t.parentToolCallId || e.parentToolCallId,
            modelId: t.modelId?.trim() || e.modelId
          }) : (this._children.set(t.sessionId, t), this._adoptionTokens.set(t.sessionId, {})), this._fireChildAdopted(t.sessionId);
        }
        _fireChildAdopted(t) {
          for (const e of [...this._adoptionListeners]) try {
            e.onChildAdopted(t);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] child adoption listener failed for ${t}`, n);
          }
        }
        _fireChildRemoved(t) {
          for (const e of [...this._adoptionListeners]) try {
            e.onChildRemoved(t);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] child removal listener failed for ${t}`, n);
          }
        }
        _removeChild(t) {
          this._removeChildAsync(t);
        }
        _hasLocalChildState(t) {
          return this._children.has(t) || this._attaches.has(t) || this._adoptionInFlight.has(t) || this._attachTurnBracket.has(t) || this._attachResumeCursor.has(t) || this._attachRestartTimers.has(t) || this._attachRestartAttempts.has(t) || this._interactionMirrors.has(t) || this._hydrationWaiters.has(t);
        }
        async _removeChildAsync(t, e) {
          this._adoptionTokens.delete(t), await this._forgetChildLocalState(t, e), this._children.delete(t), this._adoptionInFlight.delete(t), this._attachResumeCursor.delete(t), this._attachTurnBracket.delete(t);
        }
        async _forgetChildLocalState(t, e) {
          const n = this._attaches.get(t);
          n && this._endChildAttachTurn(n), this._stopAttach(t), this._clearAttachRestart(t), this._disposeInteractionMirror(t), this._backgroundWorkService?.clearSubagentWork(t), this._releaseHydrationWaiters(t, void 0), this._fireChildRemoved(t), e?.settleComposer !== !1 && (await this._forceSettleChildComposerStatusAsync(t));
        }
        _recordWatchDeleted(t, {
          knownChild: e,
          announced: n
        }) {
          const i = this._adoptionServices === void 0 ? void 0 : this._adoptionServices.composerDataService.getHandleIfLoaded(t) !== void 0;
          if (this._logService.info(`[AgentHostChildSessionMirror] watchSessions.deleted ${t} knownChild=${e} announced=${n} composerLoaded=${i ?? "unresolved"}`), this._incrementMetric(Z9f, {
            known_child: String(e),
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
          }, this._watchDeletedBurst = s, this._watchDeletedBurstFlush.value = $l(() => {
            this._flushWatchDeletedBurst();
          }, X9f)), s.lastEventAtMs = r, e ? s.knownSessionIds.push(t) : (s.unknownSessionIds.push(t), i === !0 && (s.unknownLoadedCount += 1));
        }
        _flushWatchDeletedBurst() {
          const t = this._watchDeletedBurst;
          if (t === void 0) return;
          this._watchDeletedBurst = void 0, this._watchDeletedBurstFlush.clear();
          const e = {
            knownSessionIds: t.knownSessionIds,
            unknownSessionIds: t.unknownSessionIds,
            unknownLoadedCount: t.unknownLoadedCount,
            spanMs: t.lastEventAtMs - t.startedAtMs,
            discoveryWatchActive: this._discoveryWatch !== void 0,
            snapshotReceived: this._snapshotReceived,
            msSinceDiscoveryWatchStarted: t.msSinceDiscoveryWatchStarted,
            msSinceRegistrationChange: t.msSinceRegistrationChange
          };
          if (this._logService.info(`[AgentHostChildSessionMirror] watchSessions.deleted burst: unknown=${e.unknownSessionIds.length} known=${e.knownSessionIds.length} unknownLoaded=${e.unknownLoadedCount} spanMs=${e.spanMs}`), e.unknownSessionIds.length >= Q9f) try {
            this._watchDeletedBurstReporter(e);
          } catch (n) {
            this._logService.warn("[AgentHostChildSessionMirror] failed to report watchSessions.deleted burst", n);
          }
          return e;
        }
        _incrementMetric(t, e) {
          if (this._metricsService === void 0) {
            this._metricsService = null;
            try {
              this._metricsService = this._instantiationService?.invokeFunction(n => n.get(Mh)) ?? null;
            } catch {}
          }
          try {
            this._metricsService?.increment({
              stat: t,
              tags: e
            });
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to increment ${t}`, n);
          }
        }
        _ensureInteractionMirror(t) {
          if (this._disposed || this._interactionMirrors.has(t) || !this._instantiationService || typeof this._providerService.watchSessionInteractions != "function") return;
          const [e, n] = Yp().withCancel(),
            i = new vms(t, this._providerService, this._logService, () => {
              const r = this._interactionMirrors.get(t);
              r?.mirror === i && (this._interactionMirrors.delete(t), r.cancel());
            });
          this._interactionMirrors.set(t, {
            mirror: i,
            cancel: n
          });
          try {
            i.bindSurface({
              ctx: e,
              interactionListener: {
                query: (r, s) => this._queryChildInteractionSurface(t, o => o.query(r, s)),
                answerHostQuestion: (r, s) => this._queryChildInteractionSurface(t, o => o.answerHostQuestion?.(r, s) ?? Promise.reject(new Error("This composer cannot show a Host question")))
              }
            });
          } catch (r) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to bind child interaction surface for ${t}`, r), this._disposeInteractionMirror(t);
          }
        }
        _disposeInteractionMirror(t) {
          const e = this._interactionMirrors.get(t);
          e && (this._interactionMirrors.delete(t), e.cancel(), e.mirror.dispose());
        }
        async _queryChildInteractionSurface(t, e) {
          const n = this._attaches.get(t),
            i = await this._resolveAdoptionServices(),
            r = n ? await this._resolveAttachComposerHandle(n) : void 0;
          if (!n || !r || !i || !this._instantiationService) throw new Error(`No child composer surface for session ${t}`);
          await i.composerUtilsService?.ensureCapabilitiesAreLoaded(r);
          const s = await this._ensureAttachAdapter(n);
          try {
            return await e(s);
          } finally {
            this._attaches.get(t) === n && !n.turnActive && this._releaseAttachComposerRefs(n);
          }
        }
        _adoptChild(t) {
          if (this._disposed || this._stoppingAll) return Promise.resolve();
          const e = this._adoptionTokens.get(t.sessionId);
          if (!e) return Promise.resolve();
          const i = (this._adoptionInFlight.get(t.sessionId) ?? Promise.resolve()).catch(() => {}).then(() => {
            const r = this._children.get(t.sessionId);
            if (r) return this._adoptChildUnlocked(r, e);
          });
          return this._adoptionInFlight.set(t.sessionId, i), i.finally(() => {
            this._adoptionInFlight.get(t.sessionId) === i && this._adoptionInFlight.delete(t.sessionId);
          });
        }
        _isCurrentAdoption(t, e) {
          return !this._disposed && !this._stoppingAll && this._children.has(t.sessionId) && this._adoptionTokens.get(t.sessionId) === e;
        }
        async _adoptChildUnlocked(t, e) {
          if (this._isCurrentAdoption(t, e)) try {
            const n = await this._resolveAdoptionServices();
            if (!this._isCurrentAdoption(t, e)) return;
            if (n) {
              const i = this._children.get(t.sessionId);
              if (!i || !this._isCurrentAdoption(i, e) || !i.parentToolCallId?.trim()) return;
              if (!(await this._linkTaskBubble(n, i))) {
                await this._failClosedChildAdoption(i, e, "Parent Task bubble link unavailable");
                return;
              }
              if (!this._isCurrentAdoption(i, e)) return;
              const r = await this._ensureChildComposer(n, i);
              if (!this._isCurrentAdoption(i, e)) {
                await this._forgetChildLocalState(i.sessionId);
                return;
              }
              const s = this._children.get(i.sessionId);
              if (!s) return;
              this._syncTrayRowForChild(s), this._ensureAttach(s, r);
            } else this._instantiationService ? await this._failClosedChildAdoption(t, e, "Composer adoption services unavailable") : this._ensureAttach(t, void 0);
          } catch (n) {
            this._logService.warn(`[AgentHostChildSessionMirror] failed to adopt child session ${t.sessionId}`, n), await this._failClosedChildAdoption(t, e, "Child adoption failed");
          }
        }
        async _failClosedChildAdoption(t, e, n) {
          if (!this._isCurrentAdoption(t, e)) return;
          this._adoptionTokens.delete(t.sessionId), this._logService.error(`[AgentHostChildSessionMirror] Cannot adopt child ${t.sessionId}: ${n}`);
          const i = () => !this._disposed && !this._stoppingAll && this._children.has(t.sessionId);
          !(i() ? await this._interruptSessionTree({
            sessionId: t.sessionId,
            reason: n
          }) : !0) && i() && this._logService.error(`[AgentHostChildSessionMirror] Failed to contain unlinked child ${t.sessionId}`);
          const s = t.parentToolCallId?.trim();
          this._adoptionServices && s && (await this._stampParentTaskBubble(this._adoptionServices, {
            sessionId: t.sessionId,
            parentComposerId: t.parentSessionId,
            toolCallId: s,
            status: "error",
            error: `Subagent could not be linked to its parent Task: ${n}`
          })), await this._forgetChildLocalState(t.sessionId);
        }
        async _interruptSessionTree(t) {
          try {
            return ZRi.fromBinary(await this._providerService.interruptTurn(new uMe({
              sessionId: t.sessionId,
              sessionTree: !0,
              reason: t.reason
            }).toBinary())).interrupted;
          } catch (e) {
            return this._logService.warn(`[AgentHostChildSessionMirror] Failed to interrupt unlinked session tree ${t.sessionId}`, e), !1;
          }
        }
        async _linkTaskBubble(t, e) {
          const n = e.parentToolCallId?.trim();
          return n ? t.subagentComposerService.linkParentToSubagentWhenReady({
            toolCallId: n,
            subagentComposerId: e.sessionId,
            parentComposerId: e.parentSessionId,
            timeoutMs: Y9f
          }) : !1;
        }
        async _ensureChildComposer(t, e) {
          const n = await t.subagentComposerService.resolveTaskLaunchMetadata({
              toolCallId: e.parentToolCallId,
              parentComposerId: e.parentSessionId
            }),
            i = e.modelId?.trim() || n.modelId?.trim(),
            r = t.composerDataService.getHandleIfLoaded(e.sessionId) ?? (await t.composerDataService.getComposerHandleById(e.sessionId));
          if (r) {
            if (this._ensureSubagentInfo(t, r, e, n.subagentTypeName), i) {
              const h = this._resolveChildModelConfig(t, r.data.modelConfig, i);
              Ld0(r.data.modelConfig, h) || t.modelConfigService.setModelConfigForComposer?.(r, h);
            }
            return r;
          }
          const {
              createEmptyComposer: s
            } = await Promise.resolve().then(() => (Vg(), Pts)),
            {
              SubagentType: o
            } = await Promise.resolve().then(() => (ju(), AHo)),
            a = t.composerDataService.getHandleIfLoaded(e.parentSessionId) ?? (await t.composerDataService.getComposerHandleById(e.parentSessionId)),
            l = a?.data.modelConfig ?? t.modelConfigService.getModelConfig("composer"),
            c = this._resolveChildModelConfig(t, l, i),
            u = s({
              ...c,
              maxMode: c.maxMode ?? !1
            }, e.sessionId, a?.data.unifiedMode ?? "agent");
          u.subagentInfo = {
            subagentType: o.TASK,
            parentComposerId: e.parentSessionId,
            conversationLengthAtSpawn: a?.data.fullConversationHeadersOnly?.length ?? 0,
            additionalData: {},
            toolCallId: e.parentToolCallId,
            toolCallIdHistory: e.parentToolCallId ? [e.parentToolCallId] : [],
            rootParentConversationId: e.rootSessionId,
            ...(n.subagentTypeName ? {
              subagentTypeName: n.subagentTypeName
            } : {})
          }, a?.data.workspaceIdentifier && (u.workspaceIdentifier = a.data.workspaceIdentifier), a?.data.gitWorktree && (u.gitWorktree = {
            ...a.data.gitWorktree
          }), u.name = t.subagentComposerService.resolveTaskDescriptionTitle({
            toolCallId: e.parentToolCallId,
            parentComposerId: e.parentSessionId
          });
          const d = await t.composerDataService.appendSubComposer(u);
          if (!d) throw new Error(`Failed to append child composer for ${e.sessionId}`);
          return typeof t.modelConfigService.setModelConfigForComposer == "function" && t.modelConfigService.setModelConfigForComposer(d, c), a && t.composerDataService.updateComposerDataSetStore(a, h => {
            const p = a.data.subagentComposerIds ?? [];
            p.includes(e.sessionId) || h("subagentComposerIds", [...p, e.sessionId]);
          }), d;
        }
        _resolveChildModelConfig(t, e, n) {
          const i = e ?? t.modelConfigService.getModelConfig("composer"),
            r = {
              modelName: n ?? i.modelName,
              maxMode: i.maxMode === !0
            },
            s = typeof t.modelConfigService.fixupModelConfigForCurrentFlag == "function" ? t.modelConfigService.fixupModelConfigForCurrentFlag(r) : void 0,
            o = s?.selectedModels?.length ? s.selectedModels : void 0,
            a = i.selectedModels,
            l = o && a && a.length === o.length && o.every((c, u) => c.modelId === a[u].modelId) ? a : o;
          return {
            modelName: o?.[0]?.modelId ?? r.modelName,
            maxMode: r.maxMode === !0,
            ...(l?.length ? {
              selectedModels: l.map(c => ({
                modelId: c.modelId,
                parameters: (c.parameters ?? []).map(u => ({
                  ...u
                }))
              }))
            } : {})
          };
        }
        _ensureSubagentInfo(t, e, n, i) {
          Promise.resolve().then(() => (ju(), AHo)).then(({
            SubagentType: r
          }) => {
            t.composerDataService.updateComposerDataSetStore(e, s => {
              const o = e.data.subagentInfo,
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
        _syncTrayRowForChild(t) {
          if (!this._backgroundWorkService) return;
          if (!this._adoptionTokens.has(t.sessionId)) {
            this._backgroundWorkService.clearSubagentWork(t.sessionId);
            return;
          }
          const e = this._attaches.get(t.sessionId),
            n = this._attachTurnBracket.get(t.sessionId),
            i = e?.turnActive === !0 || e === void 0 && n?.turnActive === !0,
            r = e?.blockInteractionBeginUntilTurnStarted === !0 || e === void 0 && n?.blockInteractionBeginUntilTurnStarted === !0;
          if (i) {
            this._upsertTrayRow(t);
            return;
          }
          if (r) {
            this._backgroundWorkService.clearSubagentWork(t.sessionId);
            return;
          }
          if (t.status === iTe.RUNNING) {
            this._upsertTrayRow(t);
            return;
          }
          this._backgroundWorkService.clearSubagentWork(t.sessionId);
        }
        _beginChildAttachTurn(t, e, n = "midTurn") {
          const i = t.turnActive;
          t.turnActive = !0, t.blockInteractionBeginUntilTurnStarted = !1, i || (t.turnStart = n === "turnStarted" && t.composerHandle ? bms(t.composerHandle.data.fullConversationHeadersOnly) : void 0), !i && e !== void 0 && (t.humanBubblePending = !1, t.echoedUserMessage = void 0), this._writeAttachTurnBracket(t);
          const r = this._children.get(t.sessionId);
          r && this._upsertTrayRow(r);
          const s = this._adoptionServices;
          if (!t.composerHandle || !s) return;
          let o = !1;
          s.composerDataService.updateComposerDataSetStore(t.composerHandle, a => {
            a("status", "generating"), !i && e !== void 0 && (a("chatGenerationUUID", e || xi()), o = !0);
          }), o && this._disposeAttachAdapters(t);
        }
        _endChildAttachTurn(t, e) {
          t.turnActive = !1, t.blockInteractionBeginUntilTurnStarted = !0, t.humanBubblePending = !1, t.echoedUserMessage = void 0, t.turnStart = void 0, this._writeAttachTurnBracket(t);
          const n = this._children.get(t.sessionId);
          (e?.forceComposerSettle === !0 || !G9f(n?.status)) && e?.forceComposerSettle !== !0 && this._trySettleChildComposerStatusSync(t.sessionId, t.composerHandle), this._backgroundWorkService?.clearSubagentWork(t.sessionId), this._disposeAttachAdapters(t, "Child turn settled"), t.composerHandle = void 0;
        }
        _shouldSettleChildComposerStatusIfIdle(t) {
          if (this._disposed) return !1;
          const e = this._children.get(t);
          if (!e || G9f(e.status)) return !1;
          const n = this._attaches.get(t),
            i = this._attachTurnBracket.get(t);
          return !(!(n?.blockInteractionBeginUntilTurnStarted === !0 || n === void 0 && i?.blockInteractionBeginUntilTurnStarted === !0) || n?.turnActive === !0 || i?.turnActive === !0);
        }