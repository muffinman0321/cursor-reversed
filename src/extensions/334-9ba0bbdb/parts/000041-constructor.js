constructor(e, t, i, s, n, r, o = bl, a) {
        this.harness = e, this.windowId = t, this.log = i, this.ports = s, this.onMountInvalidated = n, this.syncMetrics = r, this.syncConfig = o, this.onSyncDisabled = a, this.mountMetadata = new Map(), this.disposables = [], this.resolvedStoreIds = new Map(), this.resolvedStoreIdWriters = new Map(), this.resolvedStoreIdListeners = new Set(), this.mountBackoff = new Map(), this.lastDiskFullToastMs = new Map(), this.teamProjectsSeenOnCached = !1, this.controllerSyncConfigLoadSeq = 0, this.controllerSyncConfigAppliedSeq = 0, this.syncConfigApplied = !1, this.dirtyMounts = new Set(), this.fullSyncCoalescer = new uo({
          run: e => this.runFullSyncForConflictNotices(e)
        }), this.scopedSyncCoalescer = new uo({
          run: (e, t, {
            timeoutMs: i
          }) => this.runScopedSyncForConflictNotices(e, t, i),
          resolveOutcome: (e, t) => ho(e, t)
        }), this.dirtyPassiveStalledSince = new Map(), this.dirtyPassiveStalledReported = new Set(), this.inheritedConflictNoticeMounts = new Map(), this.deferredLocalStores = new Map(), this.lazySelfOpens = new Set(), this.lazySelfOpenSettled = new Map(), this.admittedResumeStores = new Set(), this.disposed = !1, this.mintClients = new Map(), this.periodicScheduler = new kr(), this.versionProbe = new ic({
          isEnabled: () => this.isVersionProbeActive(),
          maxEntries: () => this.syncConfig.versionProbeMaxEntries,
          checkVersions: e => this.checkAgentStoreVersions(e),
          onBatch: e => this.syncMetrics?.emitter.onVersionProbeBatch?.(e)
        }), this.versionProbeIgnoredLogged = !1, this.holdNewSelfSessionsIdle = !1, this.staleStoreSweepRunning = !1, this.latestSyncConfig = o, this.syncPeriodicScheduler(o), this.mintRetryBudget = new As({
          ratio: o.mintRetryBudgetRatio,
          floor: o.mintRetryBudgetFloor
        }), this.mintGate = new xs({
          openThreshold: o.mintGateOpenThreshold,
          windowMs: o.mintGateWindowMs,
          openBaseMs: o.mintGateOpenBaseMs,
          openMaxMs: o.mintGateOpenMaxMs,
          enabled: () => this.syncConfig.mintRetryPolicyVersion >= 1,
          onStateChanged: e => {
            this.syncMetrics?.emitter.onMintGateStateChanged?.(e);
          }
        }), this.logIgnoredVersionProbe(o);
        const d = globalThis;
        if ("function" == typeof d.addEventListener) {
          const e = () => this.onOnlineEvent();
          d.addEventListener("online", e), this.disposables.push({
            dispose: () => {
              d.removeEventListener?.("online", e);
            }
          });
        }
        (0, br.K0)(this);
      }
      isDirtyPassiveWatchdogEnabled() {
        return this.syncConfigApplied && this.syncConfig.dirtyPassiveStalledThresholdMs > 0 && this.syncConfig.passiveIndexPollIntervalMs > 0;
      }
      startDirtyPassiveWatchdog() {
        if (void 0 !== this.dirtyPassiveWatchdogTimer) return;
        if (!this.isDirtyPassiveWatchdogEnabled()) return;
        const e = sc(this.syncConfig.dirtyPassiveStalledThresholdMs),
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
        if (e.sharedScheduler && t instanceof Ir) return void t.setCoalesceMs(e.periodicCoalesceMs);
        if (!e.sharedScheduler && t instanceof kr) return;
        t.dispose(), this.periodicScheduler = _r(e, e => {
          this.syncMetrics?.emitter.onSchedulerTick?.({
            sessions: e
          });
        });
        const i = this.sessions;
        if (void 0 !== i) for (const e of this.mountMetadata.keys()) {
          const t = i.get(e);
          if (void 0 !== t && !t.isClosed() && !t.isClosing()) {
            t.setPeriodicScheduler(this.periodicScheduler);
            continue;
          }
          const s = i.getSlot(e);
          "opening" === s?.kind && s.promise.then(e => {
            e.isClosed() || e.isClosing() || e.setPeriodicScheduler(this.periodicScheduler);
          }, () => {});
        }
      }
      applyControllerSyncConfig(e) {
        const t = this.isDirtyPassiveWatchdogEnabled(),
          i = 0 === this.syncConfig.idleQuiesceMs;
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
        i || 0 !== e.idleQuiesceMs ? i && e.idleQuiesceMs > 0 && this.idleQuiesceEnabledListener?.() : (this.holdNewSelfSessionsIdle = !1, this.reactivateSelfSessions()), "eager" === e.mountPolicy && this.mountDeferredLocalStoresNow(), this.applyLiveTimingToOpenSessions(e);
        const s = e.dirtyPassiveStalledThresholdMs > 0 && e.passiveIndexPollIntervalMs > 0;
        t || !s ? t && !s && (this.stopDirtyPassiveWatchdog(), this.dirtyPassiveStalledSince.clear(), this.dirtyPassiveStalledReported.clear()) : this.startDirtyPassiveWatchdog();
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
        const i = (await this.ports.getAgentStoreRpcService?.()) ?? Le,
          s = new t.BcsAgentStoreTransport({
            transport: this.ports.getConnectTransport(),
            rpcTimeoutMs: this.syncConfig.rpcTimeoutMs,
            service: i
          });
        return await s.checkVersions(e);
      }
      reactivateSelfSessions() {
        const e = this.sessions;
        if (void 0 !== e) for (const [t, i] of this.mountMetadata) "self" === i.mountKind && e.get(t)?.setConversationActivity("active");
      }
      applyLiveTimingToOpenSessions(e) {
        const t = this.sessions;
        if (void 0 !== t) for (const i of this.mountMetadata.keys()) {
          const s = t.get(i);
          void 0 === s || s.isClosed() || s.isClosing() || s.setRemoteTiming({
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
            ...Xl(e),
            ...Yl(e),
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
          i = Date.now(),
          s = this.lastDirtyPassiveCheckWallMs;
        this.lastDirtyPassiveCheckWallMs = i, void 0 !== s && i - s > function (e) {
          return Math.max(e, sc(e) + 1e4);
        }(t) && (this.dirtyPassiveStalledSince.clear(), this.dirtyPassiveStalledReported.clear());
        for (const e of [...this.dirtyPassiveStalledSince.keys()]) this.dirtyMounts.has(e) || this.dirtyPassiveStalledSince.delete(e);
        for (const e of [...this.dirtyPassiveStalledReported]) this.dirtyMounts.has(e) || this.dirtyPassiveStalledReported.delete(e);
        for (const i of this.dirtyMounts) {
          const s = this.sessions?.get(i)?.getEngineState();
          if ("passive" !== s) {
            this.dirtyPassiveStalledSince.delete(i), this.dirtyPassiveStalledReported.delete(i);
            continue;
          }
          const n = this.dirtyPassiveStalledSince.get(i);
          if (void 0 === n) {
            this.dirtyPassiveStalledSince.set(i, e);
            continue;
          }
          const r = e - n;
          r >= t && !this.dirtyPassiveStalledReported.has(i) && (this.dirtyPassiveStalledReported.add(i), this.log.appendLine(`[agent-store-sync] ${i} has un-pushed writes stuck passive for ${r}ms with no lock-holder progress; the holder may be wedged`), this.syncMetrics?.emitter?.onDirtyPassiveStalled?.({
            agentId: i,
            stalledMs: r
          }));
        }
      }
      getSharedQueues(e) {
        return void 0 === this.queues && (this.queues = e.createAgentStoreSyncQueues(this.syncConfig)), this.queues;
      }
      async settleMountAttempt(e, t, i) {
        const s = Rr();
        let n;
        try {
          n = await i();
        } catch (e) {
          n = Gs("not-started", Vs(e));
        }
        return this.recordMountOutcome(e, t, n, s), n;
      }
      recordMountOutcome(e, t, i, s) {
        this.syncMetrics?.emitter?.recordMountOutcome?.({
          agentId: t,
          mountKind: e,
          outcome: i.outcome,
          reason: i.reason,
          durationMs: Rr() - s
        });
      }
      listMounts() {
        return [...this.mountMetadata.values()];
      }
      ensureMounted(e) {
        const t = Rr();
        if (this.disposed) this.recordMountOutcome("self", e, Gs("not-started", "controller-disposed"), t);else try {
          (0, bt._b)(e), this.ensureMountedSelf(e).catch(e => {
            this.log.appendLine(`[agent-store-sync] refusing unsafe self mount: ${this.ports.sanitizeLogMessage(e)}`);
          });
        } catch (i) {
          this.recordMountOutcome("self", e, Gs("invalid", "unsafe-mount-key"), t), this.log.appendLine(`[agent-store-sync] refusing unsafe agent id: ${String(i)}`);
        }
      }
      async ensureMountedSelfAwaited(e, t) {
        const i = Rr();
        if (this.disposed) return this.recordMountOutcome("self", e, Gs("not-started", "controller-disposed"), i), Gs("not-started", "controller-disposed");
        try {
          (0, bt._b)(e);
        } catch (t) {
          return this.recordMountOutcome("self", e, Gs("invalid", "unsafe-mount-key"), i), this.log.appendLine(`[agent-store-sync] refusing unsafe agent id: ${String(t)}`), Gs("invalid", "unsafe-mount-key");
        }
        const s = t?.timeoutMs ?? this.syncConfig.writeBarrierTimeoutMs;
        try {
          return await (0, pr.wj)(this.ensureMountedSelf(e), s, `Agent Store self mount for ${e} still opening after ${s}ms`);
        } catch (e) {
          return this.log.appendLine(`[agent-store-sync] awaited self mount did not complete: ${this.ports.sanitizeLogMessage(e)}`), Gs("not-started", "mount-still-opening");
        }
      }
      async ensureMountedSelf(e) {
        return await this.settleMountAttempt("self", e, async () => {
          const t = await this.loadModule();
          return void 0 === t ? Gs("not-started", "module-unavailable") : await this.ensureMountedSpec(t, t.createSelfMountSpec(e));
        });
      }
      async ensureMountedPeer(e) {
        const t = this.mountBackoff.get(e.peerAgentId);
        if (!0 === e.awaitMountRetry && void 0 !== t) {
          const e = t.readyAtMs - Date.now();
          e > 0 && (await new Promise(t => setTimeout(t, e)));
        }
        return await this.settleMountAttempt("peer", e.peerAgentId, async () => {
          if (this.disposed) return Gs("not-started", "controller-disposed");
          let t, i;
          try {
            (0, bt._b)(e.peerAgentId);
            const s = await this.loadModule();
            if (void 0 === s) return Gs("not-started", "module-unavailable");
            t = s, i = t.createPeerMountSpec(e.peerAgentId, {
              ...(void 0 !== e.alias ? {
                alias: e.alias
              } : {}),
              ...(!0 === e.isProjectStore ? {
                isProjectStore: !0
              } : {})
            });
          } catch (e) {
            return this.log.appendLine(`[agent-store-sync] refusing unsafe peer mount: ${String(e)}`), Gs("invalid", "unsafe-mount-key");
          }
          const {
            isProjectStore: s,
            awaitInitialRound: n
          } = e;
          return await this.ensureMountedSpec(t, i, {
            isProjectStore: s,
            awaitInitialRound: n
          });
        });
      }
      async ensureMountedPrincipal(e) {
        return await this.settleMountAttempt("principal", e.sourceId, async () => {
          if (this.disposed) return Gs("not-started", "controller-disposed");
          if (!(0, ws.XW)(e.sourceId)) return this.log.appendLine(`[agent-store-sync] refusing invalid principal source id for ${e.alias}`), Gs("invalid", "unsafe-mount-key");
          let t, i;
          try {
            (0, bt.qh)(e.sourceId);
            const s = await this.loadModule();
            if (void 0 === s) return Gs("not-started", "module-unavailable");
            t = s, i = t.createPrincipalMountSpec(e.sourceId, {
              alias: e.alias
            });
          } catch (e) {
            return this.log.appendLine(`[agent-store-sync] refusing unsafe principal mount: ${String(e)}`), Gs("invalid", "unsafe-mount-key");
          }
          return await this.ensureMountedSpec(t, i);
        });
      }
      async ensureMountedShare(e) {
        return await this.settleMountAttempt("share", e.shareId, async () => {
          if (this.disposed) return Gs("not-started", "controller-disposed");
          if (!(0, bt.A8)(e.shareId)) return this.log.appendLine(`[agent-store-sync] refusing unsafe share mount key: ${e.shareId}`), Gs("invalid", "unsafe-mount-key");
          let t, i;
          try {
            (0, bt.qh)(e.shareId);
            const s = await this.loadModule();
            if (void 0 === s) return Gs("not-started", "module-unavailable");
            t = s, i = t.createShareMountSpec(e.shareId, {
              ...(void 0 !== e.alias ? {
                alias: e.alias
              } : {})
            });
          } catch (e) {
            return this.log.appendLine(`[agent-store-sync] refusing unsafe share mount: ${String(e)}`), Gs("invalid", "unsafe-mount-key");
          }
          return await this.ensureMountedSpec(t, i);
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
        const i = this.sessions;
        if (void 0 !== i) try {
          await i.close(e, {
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
          const t = await Ar({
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
        const i = f.join(this.harness.base, this.harness.tmpDirName);
        if (!Xd({
          storesRoot: i,
          minIntervalMs: e.storeEvictionMinIntervalMs
        })) return;
        let s = !1;
        try {
          const i = await this.loadSqlite();
          if (this.disposed) return;
          s = !0, await tl({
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
            sqlite: i,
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
          s || Yd(i);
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
      reconcileMountMetadata(e, t, i) {
        const s = this.mountMetadata.get(t);
        if (void 0 === s) return void this.mountMetadata.set(t, i);
        const {
          result: n,
          canonical: r
        } = e.reconcileMountCollision({
          existing: s,
          incoming: i
        });
        if ("refused" === n) this.log.appendLine(`[agent-store-sync] refusing to promote share mount ${i.mountKey} to self`);else if ("promoted" === n) {
          this.log.appendLine(`[agent-store-sync] promoting ${i.mountKey} from peer to self`);
          const s = this.sessions?.get(t);
          void 0 !== s && (this.writeMountConfig(e, r), this.holdNewSelfSessionsIdle && this.syncConfig.idleQuiesceMs > 0 && s.setConversationActivity("idle"));
        }
        this.mountMetadata.set(t, r);
      }
      publishMountSuccess(e, t, i) {
        this.mountBackoff.delete(t);
        const s = this.mountMetadata.get(t);
        void 0 !== s && s.mountKey === t && "principal" !== s.mountKind && this.writeMountConfig(e, s), this.log.appendLine(`[agent-store-sync] mounted ${t} (state=${i.getEngineState()})`), this.holdNewSelfSessionsIdle && "self" === s?.mountKind && this.syncConfig.idleQuiesceMs > 0 && i.setConversationActivity("idle"), this.refreshSessionRemoteTiming(t);
      }
      raceReasonFor(e) {
        return this.disposed ? "controller-disposed" : e.isClosed() || e.isClosing() ? "session-closed" : "session-superseded";
      }
      raceOutcome(e, t, i) {
        if (this.disposed || i.isClosed() || i.isClosing() || e.get(t) !== i) return Gs("not-started", this.raceReasonFor(i));
      }
      async joinOpenSession(e) {
        const {
          sessions: t,
          mountKey: i,
          session: s,
          reason: n
        } = e;
        return this.promoteMountedProjectStore(s, e.isProjectStore), e.awaitInitialRound && (await s.awaitInitialRound()), this.raceOutcome(t, i, s) ?? Gs("already-present", n, s.getSyncState());
      }
      async ensureMountedSpec(e, t, i = {}) {
        const {
            isProjectStore: s
          } = i,
          n = !1 !== i.awaitInitialRound,
          r = t.mountKey,
          o = this.mountBackoff.get(r);
        if (void 0 !== o && Date.now() < o.readyAtMs) return Gs("cooling-down", "mount-backoff");
        const a = this.getSessions(e),
          d = a.getSlot(r);
        if ("open" === d?.kind && !d.session.isClosed() && !d.session.isClosing()) return this.reconcileMountMetadata(e, r, t), await this.joinOpenSession({
          sessions: a,
          mountKey: r,
          session: d.session,
          reason: "slot-open",
          isProjectStore: s,
          awaitInitialRound: n
        });
        if ("opening" === d?.kind) {
          this.reconcileMountMetadata(e, r, t);
          const i = d.promise;
          try {
            const t = await i,
              o = this.raceOutcome(a, r, t);
            return void 0 !== o ? o : (this.publishMountSuccess(e, r, t), await this.joinOpenSession({
              sessions: a,
              mountKey: r,
              session: t,
              reason: "slot-joined",
              isProjectStore: s,
              awaitInitialRound: n
            }));
          } catch {
            return this.isMountReserved(r) || (this.mountMetadata.delete(r), this.revokeResolvedStoreIdWriter(r)), Gs("not-started", "open-rejected");
          }
        }
        if ("closing" === d?.kind) {
          try {
            await d.promise;
          } catch {}
          if (this.disposed) return Gs("not-started", "controller-disposed");
        }
        this.reconcileMountMetadata(e, r, t);
        try {
          const t = await a.open(r, e => this.openSession(e, {
            isProjectStore: s,
            awaitInitialRound: !1
          }));
          n && (await t.awaitInitialRound());
          const i = this.raceOutcome(a, r, t);
          return void 0 !== i ? i : (this.publishMountSuccess(e, r, t), this.promoteMountedProjectStore(t, s), this.kickStaleStoreSweep(), Gs("mounted", "opened", t.getSyncState()));
        } catch (t) {
          this.isMountReserved(r) || (this.mountMetadata.delete(r), this.revokeResolvedStoreIdWriter(r)), this.dirtyMounts.delete(r), this.clearDirtyPassiveStallTracking(r);
          const i = this.mountBackoff.get(r)?.scheduler ?? nc(e),
            s = i.recordFailure();
          return this.mountBackoff.set(r, {
            scheduler: i,
            readyAtMs: Date.now() + s
          }), this.log.appendLine(`[agent-store-sync] mount ${r} failed: ${this.ports.sanitizeLogMessage(t)} (next retry in ${Math.round(s / 1e3)}s)`), Gs("not-started", Vs(t));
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
        const i = await t.forceSync();
        return void 0 === i ? {
          kind: "mounted-no-summary"
        } : {
          kind: "synced",
          summary: i
        };
      }
      async prepareCloudSubagentStores(e) {
        e.signal.throwIfAborted();
        const t = e.parentStoreId.trim();
        if (0 === t.length) return [];
        if (!(0, ws.v8)(t)) return [];
        await this.ensureMountedSelf(t), e.signal.throwIfAborted();
        const i = (0, bt.f$)(this.pathParts(t));
        try {
          (0, bt.rs)(i);
        } catch (e) {
          return this.log.appendLine(`[agent-store-sync] skipping cloud subagent store preparation for ${t}: ${this.ports.sanitizeLogMessage(e)}`), [];
        }
        const s = [];
        for (const i of [t, ...e.additionalStoreIds]) {
          const e = i.trim();
          0 !== e.length && !s.includes(e) && (0, ws.v8)(e) && s.push(e);
        }
        for (const t of s) e.signal.throwIfAborted(), await this.forceSyncMountedIfPresent(t);
        return e.signal.throwIfAborted(), s;
      }
      listConflictJournalRefs(e) {
        return this.listConflictNoticeMounts(e).filter(e => !1 !== e.deliverEvents).map(e => ({
          journalPath: e.journalPath
        }));
      }
      storeMountRoots() {
        const e = [],
          t = new Set(),
          i = i => {
            if (!t.has(i)) {
              t.add(i);
              try {
                const t = this.pathParts(i);
                e.push({
                  mountKey: i,
                  filesDir: (0, bt.f$)(t)
                });
              } catch {}
            }
          };
        for (const e of this.mountMetadata.keys()) i(e);
        for (const e of this.deferredLocalStores.keys()) i(e);
        for (const e of this.lazySelfOpens) i(e);
        return e;
      }
      wakeForWrittenPath({
        writtenPath: e,
        basePaths: t
      }) {
        const i = void 0 !== t && t.length > 0 ? t : [void 0];
        let s = !1;
        for (const t of i) {
          const i = gl((0, gr.o1)(e, t), this.storeMountRoots());
          if (void 0 === i) continue;
          if (this.dirtyMounts.add(i.mountKey), this.mountDeferredStoreForWrite(i.mountKey), s) continue;
          const n = this.sessions?.get(i.mountKey);
          void 0 !== n && "running" === n.getEngineState() && (n.wake(), s = !0);
        }
      }
      setConversationActivity(e, t) {
        if (this.disposed) return;
        if ("idle" === t && 0 === this.syncConfig.idleQuiesceMs) return;
        const i = this.mountMetadata.get(e);
        void 0 !== i && "self" === i.mountKind && this.sessions?.get(e)?.setConversationActivity(t);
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
        if (void 0 !== e) for (const [t, i] of this.mountMetadata) {
          "peer" !== i.mountKind && this.dirtyMounts.add(t);
          const s = e.get(t);
          void 0 !== s && "running" === s.getEngineState() && s.wake();
        }
        this.mountDeferredLocalStoresWithFiles();
      }
      noteInheritedConflictNoticeMounts(e, t) {
        const i = e.trim();
        if (0 === i.length) return;
        const s = new Set();
        for (const e of t) {
          const t = e.trim();
          t.length > 0 && t !== i && s.add(t);
        }
        0 !== s.size ? this.inheritedConflictNoticeMounts.set(i, s) : this.inheritedConflictNoticeMounts.delete(i);
      }
      clearInheritedConflictNoticeMounts(e) {
        const t = e.trim();
        0 !== t.length && this.inheritedConflictNoticeMounts.delete(t);
      }
      listConflictNoticeMounts(e) {
        const t = [],
          i = void 0 !== e ? this.inheritedConflictNoticeMounts.get(e) : void 0,
          s = new Set(),
          n = (e, i) => {
            if (!s.has(e)) try {
              const n = this.pathParts(e);
              t.push({
                mountKey: e,
                journalPath: (0, bt.VN)(n),
                ...(i ? {} : {
                  deliverEvents: !1
                })
              }), s.add(e);
            } catch {}
          };
        for (const [t, s] of this.mountMetadata) {
          const r = void 0 === e || t === e,
            o = Ls(s),
            a = i?.has(t) ?? !1;
          (r || o || a) && n(t, r || o);
        }
        if (void 0 !== e && n(e, !0), void 0 !== i) for (const e of i) n(e, !1);
        return t;
      }
      resolveConflictNoticeMountKeyForPath({
        absPath: e,
        basePaths: t
      }) {
        const i = void 0 !== t && t.length > 0 ? t : [void 0];
        for (const t of i) {
          const i = (0, gr.o1)(e, t),
            s = gl(i, this.storeMountRoots())?.mountKey;
          if (void 0 !== s) return s;
        }
      }
      resolveConflictNoticeWrittenPath({
        absPath: e,
        basePaths: t
      }) {
        const i = void 0 !== t && t.length > 0 ? t : [void 0];
        for (const t of i) {
          const i = (0, gr.o1)(e, t);
          if (void 0 !== gl(i, this.storeMountRoots())) return i;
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
        const i = await t.forceSync();
        return void 0 === i ? this.conflictNoticeSkipIsDenied(e, t) ? "denied" : "passive" : i.errors.length > 0 ? "error" : "synced";
      }
      async resolveCitedPath(e) {
        const {
            mountKey: t,
            relPath: i,
            indexTierEnabled: s
          } = e,
          n = this.syncMetrics?.emitter,
          r = performance.now();
        n?.recordCitationStarted({
          agentId: t
        });
        const o = await this.ensureMountedPeer({
            peerAgentId: t,
            isProjectStore: !0 === e.isProjectStore,
            awaitInitialRound: !1
          }).then(e => e.outcome).catch(() => "invalid"),
          a = await wr({
            citedPath: f.join((0, bt.f$)(this.pathParts(t)), i),
            relPath: i,
            mountReady: "mounted" === o || "already-present" === o,
            indexTierEnabled: s,
            waitBudget: e.waitBudget ?? yr,
            lookupIndex: () => this.sessions?.get(t)?.getIndexEntry(i) ?? {
              kind: "unavailable"
            },
            pullPaths: i => this.pullAgentStorePaths({
              mountKey: t,
              relPaths: i,
              lane: e.lane
            }),
            onStaleness: e => {
              n?.recordCitationStaleness({
                agentId: t,
                state: e
              });
            }
          });
        return n?.recordCitationResolution({
          agentId: t,
          durationMs: performance.now() - r,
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
        const i = await this.sessionAfterOpen(e.peerAgentId);
        return void 0 === i ? {
          kind: "unavailable"
        } : await i.refreshPaths(e.relPaths);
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
        const i = t.getSlot(e);
        if ("opening" === i?.kind) try {
          await i.promise;
        } catch {
          return;
        }
        return t.get(e);
      }
      async forceSyncPathForConflictNotices(e) {
        const {
          mountKey: t,
          absPath: i,
          basePaths: s,
          timeoutMs: n
        } = e;
        if (this.isMountSyncDenied(t)) return "denied";
        const r = this.resolveRelPathWithinMount(t, i, s);
        return void 0 === r ? await this.forceSyncForConflictNotices(t) : await this.scopedSyncCoalescer.request(t, [r], {
          timeoutMs: n
        });
      }
      async forceSyncPathsForConflictNotices(e) {
        const {
          mountKey: t,
          absPaths: i,
          basePaths: s,
          timeoutMs: n
        } = e;
        if (this.isMountSyncDenied(t)) return "denied";
        const r = [];
        for (const e of i) {
          const i = this.resolveRelPathWithinMount(t, e, s);
          if (void 0 === i) return await this.forceSyncForConflictNotices(t);
          r.push(i);
        }
        return 0 === r.length ? await this.forceSyncForConflictNotices(t) : await this.scopedSyncCoalescer.request(t, r, {
          timeoutMs: n
        });
      }
      shouldJoinLazySelfOpen(e) {
        const t = this.mountMetadata.get(e);
        return void 0 !== t ? (this.lazySelfOpens.delete(e), "self" === t.mountKind) : this.deferredLocalStores.has(e) || this.lazySelfOpens.has(e) || this.admittedResumeStores.has(e);
      }