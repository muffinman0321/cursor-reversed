constructor(e, t, r, n, s, o, i = ql, a) {
          this.harness = e, this.windowId = t, this.log = r, this.ports = n, this.onMountInvalidated = s, this.syncMetrics = o, this.syncConfig = i, this.onSyncDisabled = a, this.mountMetadata = new Map(), this.disposables = [], this.resolvedStoreIds = new Map(), this.resolvedStoreIdWriters = new Map(), this.resolvedStoreIdListeners = new Set(), this.mountBackoff = new Map(), this.lastDiskFullToastMs = new Map(), this.teamProjectsSeenOnCached = !1, this.controllerSyncConfigLoadSeq = 0, this.controllerSyncConfigAppliedSeq = 0, this.syncConfigApplied = !1, this.dirtyMounts = new Set(), this.fullSyncCoalescer = new Ii({
            run: e => this.runFullSyncForConflictNotices(e)
          }), this.scopedSyncCoalescer = new Ii({
            run: (e, t, {
              timeoutMs: r
            }) => this.runScopedSyncForConflictNotices(e, t, r),
            resolveOutcome: (e, t) => Ei(e, t)
          }), this.dirtyPassiveStalledSince = new Map(), this.dirtyPassiveStalledReported = new Set(), this.inheritedConflictNoticeMounts = new Map(), this.deferredLocalStores = new Map(), this.lazySelfOpens = new Set(), this.lazySelfOpenSettled = new Map(), this.admittedResumeStores = new Set(), this.disposed = !1, this.mintClients = new Map(), this.periodicScheduler = new Uo(), this.versionProbe = new gu({
            isEnabled: () => this.isVersionProbeActive(),
            maxEntries: () => this.syncConfig.versionProbeMaxEntries,
            checkVersions: e => this.checkAgentStoreVersions(e),
            onBatch: e => this.syncMetrics?.emitter.onVersionProbeBatch?.(e)
          }), this.versionProbeIgnoredLogged = !1, this.holdNewSelfSessionsIdle = !1, this.staleStoreSweepRunning = !1, this.latestSyncConfig = i, this.syncPeriodicScheduler(i), this.mintRetryBudget = new zn({
            ratio: i.mintRetryBudgetRatio,
            floor: i.mintRetryBudgetFloor
          }), this.mintGate = new Gn({
            openThreshold: i.mintGateOpenThreshold,
            windowMs: i.mintGateWindowMs,
            openBaseMs: i.mintGateOpenBaseMs,
            openMaxMs: i.mintGateOpenMaxMs,
            enabled: () => this.syncConfig.mintRetryPolicyVersion >= 1,
            onStateChanged: e => {
              this.syncMetrics?.emitter.onMintGateStateChanged?.(e);
            }
          }), this.logIgnoredVersionProbe(i);
          const c = globalThis;
          if ("function" == typeof c.addEventListener) {
            const e = () => this.onOnlineEvent();
            c.addEventListener("online", e), this.disposables.push({
              dispose: () => {
                c.removeEventListener?.("online", e);
              }
            });
          }
          var l;
          l = this, No().add(l);
        }
        isDirtyPassiveWatchdogEnabled() {
          return this.syncConfigApplied && this.syncConfig.dirtyPassiveStalledThresholdMs > 0 && this.syncConfig.passiveIndexPollIntervalMs > 0;
        }
        startDirtyPassiveWatchdog() {
          if (void 0 !== this.dirtyPassiveWatchdogTimer) return;
          if (!this.isDirtyPassiveWatchdogEnabled()) return;
          const e = yu(this.syncConfig.dirtyPassiveStalledThresholdMs),
            t = setInterval(() => this.checkDirtyPassiveStalls(), e);
          t.unref?.(), this.dirtyPassiveWatchdogTimer = t, this.disposables.push({
            dispose: () => {
              clearInterval(t), this.dirtyPassiveWatchdogTimer = void 0;
            }
          }), this.checkDirtyPassiveStalls();
        }
        stopDirtyPassiveWatchdog() {
          const e = this.dirtyPassiveWatchdogTimer;
          void 0 !== e && (clearInterval(e), this.dirtyPassiveWatchdogTimer = void 0);
        }
        syncPeriodicScheduler(e) {
          const t = this.periodicScheduler;
          if (e.sharedScheduler && t instanceof Lo) return void t.setCoalesceMs(e.periodicCoalesceMs);
          if (!e.sharedScheduler && t instanceof Uo) return;
          t.dispose(), this.periodicScheduler = $o(e, e => {
            this.syncMetrics?.emitter.onSchedulerTick?.({
              sessions: e
            });
          });
          const r = this.sessions;
          if (void 0 !== r) for (const e of this.mountMetadata.keys()) {
            const t = r.get(e);
            if (void 0 !== t && !t.isClosed() && !t.isClosing()) {
              t.setPeriodicScheduler(this.periodicScheduler);
              continue;
            }
            const n = r.getSlot(e);
            "opening" === n?.kind && n.promise.then(e => {
              e.isClosed() || e.isClosing() || e.setPeriodicScheduler(this.periodicScheduler);
            }, () => {});
          }
        }
        applyControllerSyncConfig(e) {
          const t = this.isDirtyPassiveWatchdogEnabled(),
            r = 0 === this.syncConfig.idleQuiesceMs;
          this.syncConfigApplied = !0, this.syncConfig = e, this.syncPeriodicScheduler(e), this.mintRetryBudget.setTimings({
            ratio: e.mintRetryBudgetRatio,
            floor: e.mintRetryBudgetFloor
          }), this.mintGate.setTimings({
            openThreshold: e.mintGateOpenThreshold,
            windowMs: e.mintGateWindowMs,
            openBaseMs: e.mintGateOpenBaseMs,
            openMaxMs: e.mintGateOpenMaxMs
          }), this.mintGate.setEnabled(e.mintRetryPolicyVersion >= 1), this.logIgnoredVersionProbe(e);
          for (const t of this.mintClients.values()) t.setMintTiming({
            refreshBufferMs: e.tokenRefreshBufferMs,
            tokenRefreshJitterRatio: e.tokenRefreshJitterRatio,
            minTokenSlackMs: e.minTokenSlackMs,
            mintRetryMaxAttempts: e.mintRetryMaxAttempts,
            mintRetryBaseDelayMs: e.mintRetryBaseDelayMs,
            mintRetryMaxDelayMs: e.mintRetryMaxDelayMs
          }), t.retuneTransientMintBackoffs();
          r || 0 !== e.idleQuiesceMs ? r && e.idleQuiesceMs > 0 && this.idleQuiesceEnabledListener?.() : (this.holdNewSelfSessionsIdle = !1, this.reactivateSelfSessions()), "eager" === e.mountPolicy && this.mountDeferredLocalStoresNow(), this.applyLiveTimingToOpenSessions(e);
          const n = e.dirtyPassiveStalledThresholdMs > 0 && e.passiveIndexPollIntervalMs > 0;
          t || !n ? t && !n && (this.stopDirtyPassiveWatchdog(), this.dirtyPassiveStalledSince.clear(), this.dirtyPassiveStalledReported.clear()) : this.startDirtyPassiveWatchdog();
        }
        isVersionProbeActive() {
          const e = this.syncConfig;
          return e.versionProbeEnabled && e.remoteVersionEnabled && e.sharedScheduler;
        }
        logIgnoredVersionProbe(e) {
          const t = e.versionProbeEnabled && !(e.remoteVersionEnabled && e.sharedScheduler);
          t && !this.versionProbeIgnoredLogged && this.log.appendLine("[agent-store-sync] version_probe_enabled ignored: needs remote_version_enabled and shared_scheduler"), this.versionProbeIgnoredLogged = t;
        }
        async checkAgentStoreVersions(e) {
          const t = await this.loadModule();
          if (void 0 === t) throw new Error("agent-store-sync module load failed");
          const r = (await this.ports.getAgentStoreRpcService?.()) ?? We,
            n = new t.BcsAgentStoreTransport({
              transport: this.ports.getConnectTransport(),
              rpcTimeoutMs: this.syncConfig.rpcTimeoutMs,
              service: r
            });
          return await n.checkVersions(e);
        }
        reactivateSelfSessions() {
          const e = this.sessions;
          if (void 0 !== e) for (const [t, r] of this.mountMetadata) "self" === r.mountKind && e.get(t)?.setConversationActivity("active");
        }
        applyLiveTimingToOpenSessions(e) {
          const t = this.sessions;
          if (void 0 !== t) for (const r of this.mountMetadata.keys()) {
            const n = t.get(r);
            void 0 === n || n.isClosed() || n.isClosing() || n.setRemoteTiming({
              passiveIndexPollIntervalMs: e.passiveIndexPollIntervalMs,
              passiveRetryIntervalMs: e.passiveRetryIntervalMs,
              pathRefreshMinIntervalMs: e.pathRefreshMinIntervalMs,
              resumeGapThresholdMs: e.resumeGapThresholdMs,
              resumeDetectionMode: e.resumeDetectionMode,
              syncRoundProgressTimeoutMs: e.syncRoundProgressTimeoutMs,
              syncRoundHardCapMs: e.syncRoundHardCapMs,
              localStatFastPath: e.localStatFastPath,
              localStatFastPathAuditRate: e.localStatFastPathAuditRate,
              localStatRacyMarginMs: e.localStatRacyMarginMs,
              ...du(e),
              ...pu(e),
              acceptSameVolumeFilesRootDevRenumber: e.acceptSameVolumeFilesRootDevRenumber
            });
          }
        }
        recordHolderIndexProgress(e) {
          this.clearDirtyPassiveStallTracking(e);
        }
        clearDirtyPassiveStallTracking(e) {
          this.dirtyPassiveStalledSince.delete(e), this.dirtyPassiveStalledReported.delete(e);
        }
        checkDirtyPassiveStalls(e = performance.now()) {
          if (this.disposed) return;
          if (!this.isDirtyPassiveWatchdogEnabled()) return;
          const t = this.syncConfig.dirtyPassiveStalledThresholdMs,
            r = Date.now(),
            n = this.lastDirtyPassiveCheckWallMs;
          this.lastDirtyPassiveCheckWallMs = r, void 0 !== n && r - n > function (e) {
            return Math.max(e, yu(e) + 1e4);
          }(t) && (this.dirtyPassiveStalledSince.clear(), this.dirtyPassiveStalledReported.clear());
          for (const e of [...this.dirtyPassiveStalledSince.keys()]) this.dirtyMounts.has(e) || this.dirtyPassiveStalledSince.delete(e);
          for (const e of [...this.dirtyPassiveStalledReported]) this.dirtyMounts.has(e) || this.dirtyPassiveStalledReported.delete(e);
          for (const r of this.dirtyMounts) {
            const n = this.sessions?.get(r)?.getEngineState();
            if ("passive" !== n) {
              this.dirtyPassiveStalledSince.delete(r), this.dirtyPassiveStalledReported.delete(r);
              continue;
            }
            const s = this.dirtyPassiveStalledSince.get(r);
            if (void 0 === s) {
              this.dirtyPassiveStalledSince.set(r, e);
              continue;
            }
            const o = e - s;
            o >= t && !this.dirtyPassiveStalledReported.has(r) && (this.dirtyPassiveStalledReported.add(r), this.log.appendLine(`[agent-store-sync] ${r} has un-pushed writes stuck passive for ${o}ms with no lock-holder progress; the holder may be wedged`), this.syncMetrics?.emitter?.onDirtyPassiveStalled?.({
              agentId: r,
              stalledMs: o
            }));
          }
        }
        getSharedQueues(e) {
          return void 0 === this.queues && (this.queues = e.createAgentStoreSyncQueues(this.syncConfig)), this.queues;
        }
        async settleMountAttempt(e, t, r) {
          const n = Fo();
          let s;
          try {
            s = await r();
          } catch (e) {
            s = as("not-started", cs(e));
          }
          return this.recordMountOutcome(e, t, s, n), s;
        }
        recordMountOutcome(e, t, r, n) {
          this.syncMetrics?.emitter?.recordMountOutcome?.({
            agentId: t,
            mountKind: e,
            outcome: r.outcome,
            reason: r.reason,
            durationMs: Fo() - n
          });
        }
        listMounts() {
          return [...this.mountMetadata.values()];
        }
        ensureMounted(e) {
          const t = Fo();
          if (this.disposed) this.recordMountOutcome("self", e, as("not-started", "controller-disposed"), t);else try {
            (0, Jt._b)(e), this.ensureMountedSelf(e).catch(e => {
              this.log.appendLine(`[agent-store-sync] refusing unsafe self mount: ${this.ports.sanitizeLogMessage(e)}`);
            });
          } catch (r) {
            this.recordMountOutcome("self", e, as("invalid", "unsafe-mount-key"), t), this.log.appendLine(`[agent-store-sync] refusing unsafe agent id: ${String(r)}`);
          }
        }
        async ensureMountedSelfAwaited(e, t) {
          const r = Fo();
          if (this.disposed) return this.recordMountOutcome("self", e, as("not-started", "controller-disposed"), r), as("not-started", "controller-disposed");
          try {
            (0, Jt._b)(e);
          } catch (t) {
            return this.recordMountOutcome("self", e, as("invalid", "unsafe-mount-key"), r), this.log.appendLine(`[agent-store-sync] refusing unsafe agent id: ${String(t)}`), as("invalid", "unsafe-mount-key");
          }
          const n = t?.timeoutMs ?? this.syncConfig.writeBarrierTimeoutMs;
          try {
            return await (0, Po.wj)(this.ensureMountedSelf(e), n, `Agent Store self mount for ${e} still opening after ${n}ms`);
          } catch (e) {
            return this.log.appendLine(`[agent-store-sync] awaited self mount did not complete: ${this.ports.sanitizeLogMessage(e)}`), as("not-started", "mount-still-opening");
          }
        }
        async ensureMountedSelf(e) {
          return await this.settleMountAttempt("self", e, async () => {
            const t = await this.loadModule();
            return void 0 === t ? as("not-started", "module-unavailable") : await this.ensureMountedSpec(t, t.createSelfMountSpec(e));
          });
        }
        async ensureMountedPeer(e) {
          const t = this.mountBackoff.get(e.peerAgentId);
          if (!0 === e.awaitMountRetry && void 0 !== t) {
            const e = t.readyAtMs - Date.now();
            e > 0 && (await new Promise(t => setTimeout(t, e)));
          }
          return await this.settleMountAttempt("peer", e.peerAgentId, async () => {
            if (this.disposed) return as("not-started", "controller-disposed");
            let t, r;
            try {
              (0, Jt._b)(e.peerAgentId);
              const n = await this.loadModule();
              if (void 0 === n) return as("not-started", "module-unavailable");
              t = n, r = t.createPeerMountSpec(e.peerAgentId, {
                ...(void 0 !== e.alias ? {
                  alias: e.alias
                } : {}),
                ...(!0 === e.isProjectStore ? {
                  isProjectStore: !0
                } : {})
              });
            } catch (e) {
              return this.log.appendLine(`[agent-store-sync] refusing unsafe peer mount: ${String(e)}`), as("invalid", "unsafe-mount-key");
            }
            const {
              isProjectStore: n,
              awaitInitialRound: s
            } = e;
            return await this.ensureMountedSpec(t, r, {
              isProjectStore: n,
              awaitInitialRound: s
            });
          });
        }
        async ensureMountedPrincipal(e) {
          return await this.settleMountAttempt("principal", e.sourceId, async () => {
            if (this.disposed) return as("not-started", "controller-disposed");
            if (!(0, Mn.XW)(e.sourceId)) return this.log.appendLine(`[agent-store-sync] refusing invalid principal source id for ${e.alias}`), as("invalid", "unsafe-mount-key");
            let t, r;
            try {
              (0, Jt.qh)(e.sourceId);
              const n = await this.loadModule();
              if (void 0 === n) return as("not-started", "module-unavailable");
              t = n, r = t.createPrincipalMountSpec(e.sourceId, {
                alias: e.alias
              });
            } catch (e) {
              return this.log.appendLine(`[agent-store-sync] refusing unsafe principal mount: ${String(e)}`), as("invalid", "unsafe-mount-key");
            }
            return await this.ensureMountedSpec(t, r);
          });
        }
        async ensureMountedShare(e) {
          return await this.settleMountAttempt("share", e.shareId, async () => {
            if (this.disposed) return as("not-started", "controller-disposed");
            if (!(0, Jt.A8)(e.shareId)) return this.log.appendLine(`[agent-store-sync] refusing unsafe share mount key: ${e.shareId}`), as("invalid", "unsafe-mount-key");
            let t, r;
            try {
              (0, Jt.qh)(e.shareId);
              const n = await this.loadModule();
              if (void 0 === n) return as("not-started", "module-unavailable");
              t = n, r = t.createShareMountSpec(e.shareId, {
                ...(void 0 !== e.alias ? {
                  alias: e.alias
                } : {})
              });
            } catch (e) {
              return this.log.appendLine(`[agent-store-sync] refusing unsafe share mount: ${String(e)}`), as("invalid", "unsafe-mount-key");
            }
            return await this.ensureMountedSpec(t, r);
          });
        }
        getResolvedStoreId(e) {
          return this.resolvedStoreIds.get(e);
        }
        getMountSyncState(e) {
          const t = this.sessions?.get(e);
          return void 0 !== t ? t.getSyncState() : this.mountBackoff.has(e) ? "sync-failed" : void 0;
        }
        onDidChangeResolvedStoreId(e) {
          return this.disposed ? {
            dispose() {}
          } : (this.resolvedStoreIdListeners.add(e), {
            dispose: () => {
              this.resolvedStoreIdListeners.delete(e);
            }
          });
        }
        async unmountPrincipal(e) {
          const t = this.mountMetadata.get(e);
          if (this.mountBackoff.delete(e), void 0 === t || "principal" !== t.mountKind) return;
          this.mountMetadata.delete(e), this.revokeResolvedStoreIdWriter(e), this.lastDiskFullToastMs.delete(e), this.dirtyMounts.delete(e), this.clearDirtyPassiveStallTracking(e);
          const r = this.sessions;
          if (void 0 !== r) try {
            await r.close(e, {
              flush: !1
            });
          } catch (t) {
            this.log.appendLine(`[agent-store-sync] principal unmount ${e} failed: ${this.ports.sanitizeLogMessage(t)}`);
          }
        }
        async sweepStaleStoreRoots() {
          if (this.disposed) return;
          const e = this.latestSyncConfig,
            t = e.storeEvictionMode;
          return "off" !== t ? "legacy_sweep" === t ? this.sweepLegacyStaleStoreRoots(e.staleStoreRootMaxIdleMs) : void (await this.evictIdleStoreRoots(e, t)) : void 0;
        }
        async sweepLegacyStaleStoreRoots(e) {
          if (!(e <= 0)) try {
            const t = await Wo({
              store: this.harness,
              maxIdleMs: e,
              windowId: `${this.windowId}:stale-root-sweep`,
              isMountLive: e => this.mountMetadata.has(e) || this.isMountReserved(e)
            });
            return this.log.appendLine(`[agent-store-sync] stale store sweep removed=${t.length}` + (t.length > 0 ? ` ${t.join(",")}` : "")), t;
          } catch (e) {
            return void this.log.appendLine(`[agent-store-sync] stale store sweep failed: ${this.ports.sanitizeLogMessage(e)}`);
          }
        }
        async evictIdleStoreRoots(e, t) {
          if (e.staleStoreRootMaxIdleMs <= 0) return;
          const r = h.join(this.harness.base, this.harness.tmpDirName);
          if (!dl({
            storesRoot: r,
            minIntervalMs: e.storeEvictionMinIntervalMs
          })) return;
          let n = !1;
          try {
            const r = await this.loadSqlite();
            if (this.disposed) return;
            n = !0, await fl({
              store: this.harness,
              mode: t,
              maxIdleMs: e.staleStoreRootMaxIdleMs,
              quarantineMs: e.storeEvictionQuarantineMs,
              markTtlMs: e.storeEvictionMarkTtlMs,
              maxRootsPerRun: e.storeEvictionMaxRootsPerRun,
              maxHashBytesPerRun: e.storeEvictionMaxHashBytesPerRun,
              statFastPathMode: e.localStatFastPath,
              isMountLive: e => this.mountMetadata.has(e) || this.isMountReserved(e),
              windowId: `${this.windowId}:store-eviction`,
              sqlite: r,
              log: e => {
                this.log.appendLine(`[agent-store-sync] store eviction ${e}`);
              },
              onOutcome: e => {
                this.syncMetrics?.emitter.recordStoreEviction?.({
                  mountKey: e.mountKey,
                  outcome: e.outcome,
                  reason: e.reason,
                  mode: t,
                  hashedBytes: e.hashedBytes,
                  durationMs: e.durationMs
                });
              }
            });
          } catch (e) {
            this.log.appendLine(`[agent-store-sync] store eviction failed: ${this.ports.sanitizeLogMessage(e)}`);
          } finally {
            n || pl(r);
          }
        }
        kickStaleStoreSweep() {
          if (this.staleStoreSweepRunning || this.disposed) return;
          this.staleStoreSweepRunning = !0;
          const e = setTimeout(() => {
            this.sweepStaleStoreRoots().finally(() => {
              this.staleStoreSweepRunning = !1;
            });
          }, 0);
          e.unref?.();
        }
        isMountReserved(e) {
          const t = this.sessions?.getSlot(e);
          return "opening" === t?.kind || "closing" === t?.kind || "open" === t?.kind && !t.session.isClosed();
        }
        reconcileMountMetadata(e, t, r) {
          const n = this.mountMetadata.get(t);
          if (void 0 === n) return void this.mountMetadata.set(t, r);
          const {
            result: s,
            canonical: o
          } = e.reconcileMountCollision({
            existing: n,
            incoming: r
          });
          if ("refused" === s) this.log.appendLine(`[agent-store-sync] refusing to promote share mount ${r.mountKey} to self`);else if ("promoted" === s) {
            this.log.appendLine(`[agent-store-sync] promoting ${r.mountKey} from peer to self`);
            const n = this.sessions?.get(t);
            void 0 !== n && (this.writeMountConfig(e, o), this.holdNewSelfSessionsIdle && this.syncConfig.idleQuiesceMs > 0 && n.setConversationActivity("idle"));
          }
          this.mountMetadata.set(t, o);
        }
        publishMountSuccess(e, t, r) {
          this.mountBackoff.delete(t);
          const n = this.mountMetadata.get(t);
          void 0 !== n && n.mountKey === t && "principal" !== n.mountKind && this.writeMountConfig(e, n), this.log.appendLine(`[agent-store-sync] mounted ${t} (state=${r.getEngineState()})`), this.holdNewSelfSessionsIdle && "self" === n?.mountKind && this.syncConfig.idleQuiesceMs > 0 && r.setConversationActivity("idle"), this.refreshSessionRemoteTiming(t);
        }
        raceReasonFor(e) {
          return this.disposed ? "controller-disposed" : e.isClosed() || e.isClosing() ? "session-closed" : "session-superseded";
        }
        raceOutcome(e, t, r) {
          if (this.disposed || r.isClosed() || r.isClosing() || e.get(t) !== r) return as("not-started", this.raceReasonFor(r));
        }
        async joinOpenSession(e) {
          const {
            sessions: t,
            mountKey: r,
            session: n,
            reason: s
          } = e;
          return this.promoteMountedProjectStore(n, e.isProjectStore), e.awaitInitialRound && (await n.awaitInitialRound()), this.raceOutcome(t, r, n) ?? as("already-present", s, n.getSyncState());
        }
        async ensureMountedSpec(e, t, r = {}) {
          const {
              isProjectStore: n
            } = r,
            s = !1 !== r.awaitInitialRound,
            o = t.mountKey,
            i = this.mountBackoff.get(o);
          if (void 0 !== i && Date.now() < i.readyAtMs) return as("cooling-down", "mount-backoff");
          const a = this.getSessions(e),
            c = a.getSlot(o);
          if ("open" === c?.kind && !c.session.isClosed() && !c.session.isClosing()) return this.reconcileMountMetadata(e, o, t), await this.joinOpenSession({
            sessions: a,
            mountKey: o,
            session: c.session,
            reason: "slot-open",
            isProjectStore: n,
            awaitInitialRound: s
          });
          if ("opening" === c?.kind) {
            this.reconcileMountMetadata(e, o, t);
            const r = c.promise;
            try {
              const t = await r,
                i = this.raceOutcome(a, o, t);
              return void 0 !== i ? i : (this.publishMountSuccess(e, o, t), await this.joinOpenSession({
                sessions: a,
                mountKey: o,
                session: t,
                reason: "slot-joined",
                isProjectStore: n,
                awaitInitialRound: s
              }));
            } catch {
              return this.isMountReserved(o) || (this.mountMetadata.delete(o), this.revokeResolvedStoreIdWriter(o)), as("not-started", "open-rejected");
            }
          }
          if ("closing" === c?.kind) {
            try {
              await c.promise;
            } catch {}
            if (this.disposed) return as("not-started", "controller-disposed");
          }
          this.reconcileMountMetadata(e, o, t);
          try {
            const t = await a.open(o, e => this.openSession(e, {
              isProjectStore: n,
              awaitInitialRound: !1
            }));
            s && (await t.awaitInitialRound());
            const r = this.raceOutcome(a, o, t);
            return void 0 !== r ? r : (this.publishMountSuccess(e, o, t), this.promoteMountedProjectStore(t, n), this.kickStaleStoreSweep(), as("mounted", "opened", t.getSyncState()));
          } catch (t) {
            this.isMountReserved(o) || (this.mountMetadata.delete(o), this.revokeResolvedStoreIdWriter(o)), this.dirtyMounts.delete(o), this.clearDirtyPassiveStallTracking(o);
            const r = this.mountBackoff.get(o)?.scheduler ?? wu(e),
              n = r.recordFailure();
            return this.mountBackoff.set(o, {
              scheduler: r,
              readyAtMs: Date.now() + n
            }), this.log.appendLine(`[agent-store-sync] mount ${o} failed: ${this.ports.sanitizeLogMessage(t)} (next retry in ${Math.round(n / 1e3)}s)`), as("not-started", cs(t));
          }
        }
        async forceSyncMountedIfPresent(e) {
          if ("lazy" === this.syncConfig.mountPolicy && this.shouldJoinLazySelfOpen(e)) {
            if ("absent" === (await this.prepareExplicitSelfSync(e, "flush"))) return {
              kind: "not-mounted"
            };
          }
          const t = this.sessions?.get(e);
          if (void 0 === t) return {
            kind: "not-mounted"
          };
          const r = await t.forceSync();
          return void 0 === r ? {
            kind: "mounted-no-summary"
          } : {
            kind: "synced",
            summary: r
          };
        }
        async prepareCloudSubagentStores(e) {
          e.signal.throwIfAborted();
          const t = e.parentStoreId.trim();
          if (0 === t.length) return [];
          if (!(0, Mn.v8)(t)) return [];
          await this.ensureMountedSelf(t), e.signal.throwIfAborted();
          const r = (0, Jt.f$)(this.pathParts(t));
          try {
            (0, Jt.rs)(r);
          } catch (e) {
            return this.log.appendLine(`[agent-store-sync] skipping cloud subagent store preparation for ${t}: ${this.ports.sanitizeLogMessage(e)}`), [];
          }
          const n = [];
          for (const r of [t, ...e.additionalStoreIds]) {
            const e = r.trim();
            0 !== e.length && !n.includes(e) && (0, Mn.v8)(e) && n.push(e);
          }
          for (const t of n) e.signal.throwIfAborted(), await this.forceSyncMountedIfPresent(t);
          return e.signal.throwIfAborted(), n;
        }
        listConflictJournalRefs(e) {
          return this.listConflictNoticeMounts(e).filter(e => !1 !== e.deliverEvents).map(e => ({
            journalPath: e.journalPath
          }));
        }
        storeMountRoots() {
          const e = [],
            t = new Set(),
            r = r => {
              if (!t.has(r)) {
                t.add(r);
                try {
                  const t = this.pathParts(r);
                  e.push({
                    mountKey: r,
                    filesDir: (0, Jt.f$)(t)
                  });
                } catch {}
              }
            };
          for (const e of this.mountMetadata.keys()) r(e);
          for (const e of this.deferredLocalStores.keys()) r(e);
          for (const e of this.lazySelfOpens) r(e);
          return e;
        }
        wakeForWrittenPath({
          writtenPath: e,
          basePaths: t
        }) {
          const r = void 0 !== t && t.length > 0 ? t : [void 0];
          let n = !1;
          for (const t of r) {
            const r = Al((0, Ao.o1)(e, t), this.storeMountRoots());
            if (void 0 === r) continue;
            if (this.dirtyMounts.add(r.mountKey), this.mountDeferredStoreForWrite(r.mountKey), n) continue;
            const s = this.sessions?.get(r.mountKey);
            void 0 !== s && "running" === s.getEngineState() && (s.wake(), n = !0);
          }
        }
        setConversationActivity(e, t) {
          if (this.disposed) return;
          if ("idle" === t && 0 === this.syncConfig.idleQuiesceMs) return;
          const r = this.mountMetadata.get(e);
          void 0 !== r && "self" === r.mountKind && this.sessions?.get(e)?.setConversationActivity(t);
        }
        quiesceIdleSelfSessions() {
          if (!this.disposed && 0 !== this.syncConfig.idleQuiesceMs) {
            this.holdNewSelfSessionsIdle = !0;
            for (const [e, t] of this.mountMetadata) "self" === t.mountKind && this.sessions?.get(e)?.setConversationActivity("idle");
          }
        }
        releaseNewSelfSessionHold() {
          this.holdNewSelfSessionsIdle = !1;
        }
        setIdleQuiesceEnabledListener(e) {
          this.idleQuiesceEnabledListener = e;
        }
        idleQuiesceMs() {
          return this.syncConfig.idleQuiesceMs;
        }
        wakeAllRunningSessions() {
          const e = this.sessions;
          if (void 0 !== e) for (const [t, r] of this.mountMetadata) {
            "peer" !== r.mountKind && this.dirtyMounts.add(t);
            const n = e.get(t);
            void 0 !== n && "running" === n.getEngineState() && n.wake();
          }
          this.mountDeferredLocalStoresWithFiles();
        }
        noteInheritedConflictNoticeMounts(e, t) {
          const r = e.trim();
          if (0 === r.length) return;
          const n = new Set();
          for (const e of t) {
            const t = e.trim();
            t.length > 0 && t !== r && n.add(t);
          }
          0 !== n.size ? this.inheritedConflictNoticeMounts.set(r, n) : this.inheritedConflictNoticeMounts.delete(r);
        }
        clearInheritedConflictNoticeMounts(e) {
          const t = e.trim();
          0 !== t.length && this.inheritedConflictNoticeMounts.delete(t);
        }
        listConflictNoticeMounts(e) {
          const t = [],
            r = void 0 !== e ? this.inheritedConflictNoticeMounts.get(e) : void 0,
            n = new Set(),
            s = (e, r) => {
              if (!n.has(e)) try {
                const s = this.pathParts(e);
                t.push({
                  mountKey: e,
                  journalPath: (0, Jt.VN)(s),
                  ...(r ? {} : {
                    deliverEvents: !1
                  })
                }), n.add(e);
              } catch {}
            };
          for (const [t, n] of this.mountMetadata) {
            const o = void 0 === e || t === e,
              i = Yn(n),
              a = r?.has(t) ?? !1;
            (o || i || a) && s(t, o || i);
          }
          if (void 0 !== e && s(e, !0), void 0 !== r) for (const e of r) s(e, !1);
          return t;
        }
        resolveConflictNoticeMountKeyForPath({
          absPath: e,
          basePaths: t
        }) {
          const r = void 0 !== t && t.length > 0 ? t : [void 0];
          for (const t of r) {
            const r = (0, Ao.o1)(e, t),
              n = Al(r, this.storeMountRoots())?.mountKey;
            if (void 0 !== n) return n;
          }
        }
        resolveConflictNoticeWrittenPath({
          absPath: e,
          basePaths: t
        }) {
          const r = void 0 !== t && t.length > 0 ? t : [void 0];
          for (const t of r) {
            const r = (0, Ao.o1)(e, t);
            if (void 0 !== Al(r, this.storeMountRoots())) return r;
          }
        }
        isConflictNoticeMountDirty(e) {
          return !this.isMountSyncDenied(e) && this.dirtyMounts.has(e);
        }
        isMountSyncDenied(e) {
          return 1 === this.syncConfig.skipDeniedMountSync && void 0 !== this.mountSyncDeniedUntilMs(e);
        }
        conflictNoticeSkipIsDenied(e, t) {
          return this.isMountSyncDenied(e) || !0 === t.isSyncRoundDenied?.();
        }
        mountSyncDeniedUntilMs(e) {
          return this.mintClients.get(e)?.mintDeniedUntilMs();
        }
        async forceSyncForConflictNotices(e) {
          return this.isMountSyncDenied(e) ? "denied" : await this.fullSyncCoalescer.request(e);
        }
        async runFullSyncForConflictNotices(e) {
          if ("lazy" === this.syncConfig.mountPolicy && this.shouldJoinLazySelfOpen(e)) {
            if ("absent" === (await this.prepareExplicitSelfSync(e, "explicit_sync"))) return "absent";
          }
          const t = await this.sessionAfterOpen(e);
          if (this.isMountSyncDenied(e)) return "denied";
          if (void 0 === t) return "absent";
          const r = await t.forceSync();
          return void 0 === r ? this.conflictNoticeSkipIsDenied(e, t) ? "denied" : "passive" : r.errors.length > 0 ? "error" : "synced";
        }
        async resolveCitedPath(e) {
          const {
              mountKey: t,
              relPath: r,
              indexTierEnabled: n
            } = e,
            s = this.syncMetrics?.emitter,
            o = performance.now();
          s?.recordCitationStarted({
            agentId: t
          });
          const i = await this.ensureMountedPeer({
              peerAgentId: t,
              isProjectStore: !0 === e.isProjectStore,
              awaitInitialRound: !1
            }).then(e => e.outcome).catch(() => "invalid"),
            a = await Bo({
              citedPath: h.join((0, Jt.f$)(this.pathParts(t)), r),
              relPath: r,
              mountReady: "mounted" === i || "already-present" === i,
              indexTierEnabled: n,
              waitBudget: e.waitBudget ?? Ro,
              lookupIndex: () => this.sessions?.get(t)?.getIndexEntry(r) ?? {
                kind: "unavailable"
              },
              pullPaths: r => this.pullAgentStorePaths({
                mountKey: t,
                relPaths: r,
                lane: e.lane
              }),
              onStaleness: e => {
                s?.recordCitationStaleness({
                  agentId: t,
                  state: e
                });
              }
            });
          return s?.recordCitationResolution({
            agentId: t,
            durationMs: performance.now() - o,
            tier: a.tier,
            outcome: a.outcome,
            reason: a.reason
          }), a.outcome;
        }
        async refreshPeerPaths(e) {
          const t = await this.ensureMountedPeer({
            peerAgentId: e.peerAgentId,
            isProjectStore: !0 === e.isProjectStore,
            awaitInitialRound: !1
          }).catch(() => {});
          if (void 0 === t || "mounted" !== t.outcome && "already-present" !== t.outcome) return {
            kind: "unavailable"
          };
          const r = await this.sessionAfterOpen(e.peerAgentId);
          return void 0 === r ? {
            kind: "unavailable"
          } : await r.refreshPaths(e.relPaths);
        }
        async pullAgentStorePaths(e) {
          const t = await this.sessionAfterOpen(e.mountKey);
          return (await t?.pullPaths(e.relPaths, {
            lane: e.lane
          })) ?? {
            kind: "unavailable"
          };
        }
        async sessionAfterOpen(e) {
          const t = this.sessions;
          if (void 0 === t) return;
          const r = t.getSlot(e);
          if ("opening" === r?.kind) try {
            await r.promise;
          } catch {
            return;
          }
          return t.get(e);
        }
        async forceSyncPathForConflictNotices(e) {
          const {
            mountKey: t,
            absPath: r,
            basePaths: n,
            timeoutMs: s
          } = e;
          if (this.isMountSyncDenied(t)) return "denied";
          const o = this.resolveRelPathWithinMount(t, r, n);
          return void 0 === o ? await this.forceSyncForConflictNotices(t) : await this.scopedSyncCoalescer.request(t, [o], {
            timeoutMs: s
          });
        }