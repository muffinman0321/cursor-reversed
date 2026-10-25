constructor(e) {
        if (this.remoteVersionStaleFromPathWrite = !1, this.originAttemptDone = !1, this.originListingWanted = !1, this.lockOwnershipCheckedAtMs = 0, this.lockOwnershipCached = !0, this.stateMutation = Promise.resolve(), this.inFlightRounds = new Set(), this.pendingLockLost = !1, this.orphanedRounds = new Set(), this.roundScheduler = new lo(), this.roundChainAbandoned = !1, this.passiveRetryHandle = {}, this.passiveIndexHandle = {}, this.disposed = !1, this.closeFlushPending = !1, this.closing = !1, this.lockReleaseDeferred = !1, this.lastDisposeReleasedLock = !1, this.lastPullListingComplete = !1, this.recoveryDisarmed = !1, this.pathHashSalt = (0, gn.randomBytes)(16).toString("hex"), this.roundJournaledConflictEmits = [], this.pushParkedUntilMs = new Map(), this.pushParkBackoff = new Map(), this.roundByteBudgets = new Map(), this.unboundByteBudgets = new Map(), this.roundQueueActivity = new Map(), this.roundPhases = new Map(), this.onPassiveRetryDue = () => {
          const e = this.passiveRetryDueAtMs;
          this.passiveRetryDueAtMs = void 0, this.disposed || this.closing || "passive" !== this.state || this.passiveRetryIntervalMs <= 0 || void 0 === this.periodicScheduler || (this.passiveRetryDueAtMs = this.armPassiveDeadline(this.passiveRetryHandle, Cr({
            previousDueAtMs: e,
            intervalMs: this.passiveRetryIntervalMs
          }), this.onPassiveRetryDue), this.unpause().catch(() => {}));
        }, this.onPassiveIndexDue = () => {
          const e = this.passiveIndexDueAtMs;
          this.passiveIndexDueAtMs = void 0, this.disposed || "passive" !== this.state || this.passiveIndexPollIntervalMs <= 0 || void 0 === this.periodicScheduler || void 0 === this.onPassiveIndexUpdated || void 0 === this.indexFilePath || (this.passiveIndexDueAtMs = this.armPassiveDeadline(this.passiveIndexHandle, Cr({
            previousDueAtMs: e,
            intervalMs: this.passiveIndexPollIntervalMs
          }), this.onPassiveIndexDue), this.checkPassiveIndexProgress());
        }, this.activeRoundLane = "full", this.fullRoundParkedForYield = !1, this.pathsRefreshedDuringFullRound = new Set(), !f.isAbsolute(e.filesDir)) throw new Error(`AgentStoreSyncEngine.filesDir must be absolute: ${e.filesDir}`);
        if (!f.isAbsolute(e.tmpDir)) throw new Error(`AgentStoreSyncEngine.tmpDir must be absolute: ${e.tmpDir}`);
        if (this.agentId = e.agentId, this.filesDir = f.resolve(e.filesDir), this.tmpDir = f.resolve(e.tmpDir), this.client = e.client, this.index = e.index, this.queues = e.queues, this.maxFileSizeBytes = e.maxFileSizeBytes ?? mo, this.multipartUploadThresholdBytes = e.multipartUploadThresholdBytes ?? fo, this.multipartPartSizeBytes = e.multipartPartSizeBytes ?? po, this.multipartPresignWindowSize = e.multipartPresignWindowSize ?? 8, this.pushOrder = e.pushOrder ?? "scan", this.abortYieldedPathRounds = !0 === e.abortYieldedPathRounds, this.pullPresignWindowSize = e.pullPresignWindowSize ?? 500, this.listWalkConcurrency = e.listWalkConcurrency ?? 4, this.multipartCompleteMaxAttempts = e.multipartCompleteMaxAttempts ?? 3, this.multipartMaxRestarts = e.multipartMaxRestarts ?? 1, this.multipartMaxConflictRenames = e.multipartMaxConflictRenames ?? 1, this.multipartMaxExpiryRefreshes = e.multipartMaxExpiryRefreshes ?? 1, !Number.isSafeInteger(this.multipartUploadThresholdBytes) || this.multipartUploadThresholdBytes < 1 || !Number.isSafeInteger(this.multipartPartSizeBytes) || this.multipartPartSizeBytes < 1 || !Number.isSafeInteger(this.multipartPresignWindowSize) || this.multipartPresignWindowSize < 1 || !Number.isSafeInteger(this.pullPresignWindowSize) || this.pullPresignWindowSize < 1 || !Number.isSafeInteger(this.listWalkConcurrency) || this.listWalkConcurrency < 1 || !Number.isSafeInteger(this.multipartCompleteMaxAttempts) || this.multipartCompleteMaxAttempts < 1 || !Number.isSafeInteger(this.multipartMaxRestarts) || this.multipartMaxRestarts < 0 || !Number.isSafeInteger(this.multipartMaxConflictRenames) || this.multipartMaxConflictRenames < 0 || !Number.isSafeInteger(this.multipartMaxExpiryRefreshes) || this.multipartMaxExpiryRefreshes < 0) throw new RangeError("AgentStoreSyncEngine multipart/pull-presign/list-walk controls must be safe integers within their minimums");
        this.blobIdleTimeoutMs = Aa(e.blobIdleTimeoutMs), this.blobConnectTimeoutMs = Ta(e.blobConnectTimeoutMs), this.resumeLockCallTimeoutMs = Math.max(0, e.resumeLockCallTimeoutMs ?? 0), this.tombstoneFullRefreshRoundsValue = ca(e.tombstoneFullRefreshRounds), this.tombstoneFullRefreshIntervalMsValue = ha(e.tombstoneFullRefreshIntervalMs), this.tombstonePruneSlackMsValue = ua(e.tombstonePruneSlackMs), this.remoteVersionEnabledValue = !0 === e.remoteVersionEnabled, this.acceptSameVolumeFilesRootDevRenumber = !0 === e.acceptSameVolumeFilesRootDevRenumber, this.versionFullListIntervalMsValue = fa(e.versionFullListIntervalMs), this.versionAuditSampleRateValue = pa(e.versionAuditSampleRate), void 0 !== e.blobTransfer ? (this.blobTransfer = e.blobTransfer, this.blobTransfer instanceof xa && (this.blobTransfer.setBlobIdleTimeoutMs(this.blobIdleTimeoutMs), this.blobTransfer.setBlobConnectTimeoutMs(this.blobConnectTimeoutMs))) : this.blobTransfer = new xa({
          maxFileSizeBytes: this.maxFileSizeBytes,
          blobIdleTimeoutMs: this.blobIdleTimeoutMs,
          blobConnectTimeoutMs: this.blobConnectTimeoutMs
        }), this.fetchImpl = e.fetch ?? globalThis.fetch.bind(globalThis), this.now = e.now ?? Date.now, this.monotonicNow = e.monotonicNow ?? Rr, this.validatePresignedUrl = e.validatePresignedUrl, this.lockProvider = e.lockProvider, this.rootIdFence = e.rootIdFence, this.syncMode = e.syncMode ?? "readWrite", this.onFilesKeptAside = e.onFilesKeptAside;
        const t = e.pinStoreIdentity;
        this.pinStoreIdentity = void 0 === t ? void 0 : async () => {
          try {
            return !0 === ("function" == typeof t ? await t() : t) ? "on" : "off";
          } catch {
            return "unknown";
          }
        };
        const i = e.teamProjectsNeverOn;
        this.teamProjectsNeverOn = () => {
          try {
            return !1 !== i?.();
          } catch {
            return !0;
          }
        }, this.platform = e.platform ?? process.platform, this.localStatFastPath = e.localStatFastPath ?? "off", this.localStatFastPathAuditRate = e.localStatFastPathAuditRate ?? 1, this.localStatRacyMarginMs = e.localStatRacyMarginMs ?? 2e3, this.random = e.random ?? Math.random, this.onStatFastPath = e.onStatFastPath, this.onMultipartAbandoned = e.onMultipartAbandoned, this.onRoundProgress = e.onRoundProgress, this.onRoundBodyStarted = e.onRoundBodyStarted, this.onStateChanged = e.onStateChanged, this.passiveRetryIntervalMs = e.passiveRetryIntervalMs ?? 5e3, this.passiveIndexPollIntervalMs = e.passiveIndexPollIntervalMs ?? 2e3, this.periodicScheduler = e.periodicScheduler, this.periodicSchedulerGroup = e.periodicSchedulerGroup ?? this, this.indexFilePath = e.indexPath, this.onPassiveIndexUpdated = e.onPassiveIndexUpdated, this.onWarn = e.onWarn, this.defaultSignal = e.signal, this.shouldRelinquishLockLost = e.shouldRelinquishLockLost ?? (() => !0), this.state = e.initialState ?? "running", "running" === this.state && void 0 !== this.lockProvider && (this.state = "paused"), this.conflictJournal = new Mt.aJ((0, Mt.KD)(this.filesDir), {
          warn: (e, t) => this.warn(e, t)
        }), this.pendingConflictJournal = new Mt.Tj((0, Mt.Zz)(this.filesDir), {
          warn: (e, t) => this.warn(e, t)
        }), this.syncStatSchema();
      }
      syncStatSchema() {
        this.index.setStatSchemaEnabled(Li(this.localStatFastPath, this.platform));
      }
      getState() {
        return this.state;
      }
      conflictJournalPath() {
        return this.conflictJournal.path;
      }
      conflictJournalAppendFailureCount() {
        return this.conflictJournal.appendFailureCount();
      }
      pendingConflictJournalPath() {
        return this.pendingConflictJournal.path;
      }
      pendingConflictJournalSize() {
        return this.pendingConflictJournal.size();
      }
      notifyRoundBodyStarted(e) {
        if (void 0 !== this.onRoundBodyStarted) try {
          this.onRoundBodyStarted(e);
        } catch (e) {
          this.warn("round body listener failed", e);
        }
      }
      emitRoundProgress(e) {
        if (void 0 !== this.onRoundProgress) try {
          this.onRoundProgress(e);
        } catch (e) {
          this.warn("progress listener failed", e);
        }
      }
      progressReporter(e) {
        const t = this.onRoundProgress,
          i = this.activeRoundSignal;
        return void 0 === t ? () => {} : t => {
          (void 0 === i || !i.aborted && this.activeRoundSignal === i) && ("blob_put_bytes" !== e && "blob_get_bytes" !== e ? this.emitRoundProgress({
            kind: e
          }) : this.emitRoundProgress({
            kind: e,
            bytes: t ?? 0
          }));
        };
      }
      isRoundWaitingOnlyForQueueSlots() {
        const e = this.roundQueueCounts();
        return void 0 !== e && e.waiting > 0 && 0 === e.runningLocal && 0 === e.runningNetwork;
      }
      isRoundRunningLocalWork() {
        const e = this.roundQueueCounts();
        return void 0 !== e && e.runningLocal > 0 && 0 === e.runningNetwork;
      }
      roundQueueCounts() {
        const e = this.activeRoundSignal;
        if (void 0 !== e) return this.roundQueueActivity.get(e);
      }
      describeRoundActivity() {
        const e = this.activeRoundSignal;
        if (void 0 === e) return;
        const t = this.roundPhases.get(e),
          i = this.roundQueueActivity.get(e),
          s = this.monotonicNow();
        let n = "none",
          r = 0;
        const o = (i?.running ?? []).reduce((e, t) => void 0 === e || t.startedAt < e.startedAt ? t : e, void 0);
        return void 0 !== o && (n = o.op, r = Math.max(0, s - o.startedAt)), {
          lane: this.activeRoundLane,
          parked: this.fullRoundParkedForYield,
          phase: t?.phase ?? "none",
          phaseAgeMs: void 0 === t ? 0 : Math.max(0, s - t.since),
          inflightOp: n,
          inflightAgeMs: r,
          waitingOp: i?.waitingOps[0] ?? "none",
          waiting: i?.waiting ?? 0,
          runningLocal: i?.runningLocal ?? 0,
          runningNetwork: i?.runningNetwork ?? 0
        };
      }
      roundActivityMapSizes() {
        return {
          queue: this.roundQueueActivity.size,
          phase: this.roundPhases.size
        };
      }
      markRoundPhase(e) {
        const t = this.activeRoundSignal;
        void 0 !== t && this.roundPhases.set(t, {
          phase: e,
          since: this.monotonicNow()
        });
      }
      queueActivity(e) {
        const t = this.roundQueueActivity.get(e);
        if (void 0 !== t) return t;
        const i = {
          waiting: 0,
          runningLocal: 0,
          runningNetwork: 0,
          running: [],
          waitingOps: []
        };
        return this.roundQueueActivity.set(e, i), i;
      }
      pruneQueueActivity(e, t) {
        0 === t.waiting && 0 === t.runningLocal && 0 === t.runningNetwork && this.roundQueueActivity.delete(e);
      }
      noteWaiting(e, t) {
        if (void 0 === e) return;
        const i = this.queueActivity(e);
        i.waiting += 1, i.waitingOps.push(t);
      }
      dropWaiting(e, t) {
        if (void 0 === e) return;
        const i = this.roundQueueActivity.get(e);
        if (void 0 === i) return;
        const s = i.waitingOps.indexOf(t);
        -1 !== s && i.waitingOps.splice(s, 1), i.waiting -= 1, this.pruneQueueActivity(e, i);
      }
      takeSlot(e, t, i) {
        if (void 0 === e) return;
        const s = this.roundQueueActivity.get(e);
        if (void 0 === s) return;
        const n = s.waitingOps.indexOf(i);
        -1 !== n && s.waitingOps.splice(n, 1), s.waiting -= 1, s["local" === t ? "runningLocal" : "runningNetwork"] += 1;
        const r = {
          op: i,
          startedAt: this.monotonicNow()
        };
        return s.running.push(r), r;
      }
      releaseSlot(e, t, i) {
        if (void 0 === e || void 0 === i) return;
        const s = this.roundQueueActivity.get(e);
        if (void 0 === s) return;
        const n = s.running.indexOf(i);
        -1 !== n && (s.running.splice(n, 1), s["local" === t ? "runningLocal" : "runningNetwork"] -= 1), this.pruneQueueActivity(e, s);
      }
      async trackQueue(e, t, i = "network", s) {
        const n = this.activeRoundSignal;
        this.noteWaiting(n, s);
        let r = !1;
        try {
          return await e(async () => {
            r = !0;
            const e = this.takeSlot(n, i, s);
            try {
              return await t();
            } finally {
              this.releaseSlot(n, i, e);
            }
          }, {
            signal: n
          });
        } catch (e) {
          throw this.rethrowIfRoundAbort(e), r || !0 !== n?.aborted || e !== n.reason || Da(void 0, n.reason), e;
        } finally {
          r || this.dropWaiting(n, s);
        }
      }
      warn(e, t) {
        if (void 0 !== this.onWarn) try {
          this.onWarn(e, t);
        } catch {}
      }
      pulledFileMode() {
        return "readOnly" === this.syncMode ? 256 : 384;
      }
      async pause() {
        await this.serialize(async () => {
          "paused" !== this.state && (this.transitionTo("paused", "pause"), await this.drainInFlightRounds(), this.attemptPendingConflictJournalFlushForShutdown(), this.orphanedRounds.size > 0 ? this.warn("pause proceeding with abandoned in-flight round; lock recovery deferred", void 0) : this.lockReleaseDeferred || (await this.releaseLockIfHeld()));
        });
      }
      async unpause() {
        await this.serialize(async () => {
          if (this.disposed || this.closing) return;
          if ("running" === this.state) return;
          if (void 0 === this.lockProvider) return void this.transitionTo("running", "unpause");
          if (this.orphanedRounds.size > 0) return void ("passive" !== this.state && this.transitionTo("passive", "unpause"));
          const e = await this.acquireLockBounded(this.lockProvider);
          if (void 0 !== e) this.lockHandle = e, this.lockReleaseDeferred = !1, this.lockOwnershipCheckedAtMs = 0, this.lockOwnershipCached = !0, this.transitionTo("running", "unpause");else if ("passive" !== this.state) {
            const e = this.lockProvider.peekHeldOwner?.();
            this.transitionTo("passive", "unpause", void 0 === e ? void 0 : {
              kind: e.kind,
              samePid: e.pid === process.pid
            });
          }
        });
      }
      async dispose(e) {
        await this.serialize(async () => {
          if (this.disposed) return;
          const t = this.state,
            i = "running" === this.state || this.closeFlushPending,
            s = !0 === e?.deferLockRelease;
          if (this.disposed = !0, this.stopPassiveTimers(), "paused" !== this.state ? this.transitionTo("paused", "unmount") : this.emitStateChanged({
            fromState: t,
            toState: "paused",
            reason: "unmount"
          }), await this.drainInFlightRounds(), this.orphanedRounds.size > 0) return this.attemptPendingConflictJournalFlushForShutdown(), void this.warn("dispose proceeding with abandoned in-flight round; lock recovery deferred", void 0);
          !s && this.closeFlushPending && this.clearLockReleaseDeferredIfIdle();
          let n = !1;
          if (i && !this.lockReleaseDeferred && (void 0 === this.lockProvider || void 0 !== this.lockHandle)) {
            try {
              await this.runSyncRound({
                finalFlush: !0,
                signal: this.defaultSignal
              });
            } catch {}
            n = 0 === this.inFlightRounds.size && 0 === this.orphanedRounds.size;
          }
          this.attemptPendingConflictJournalFlushForShutdown(), n && (this.lockReleaseDeferred = !1), this.lockReleaseDeferred ? this.lastDisposeReleasedLock = !1 : (await this.releaseLockIfHeld(), this.lastDisposeReleasedLock = !0);
        });
      }
      transitionTo(e, t, i) {
        if (this.state === e) return;
        const s = this.state;
        this.state = e, "passive" === e ? (this.resetPassiveIndexBaseline(), this.startPassiveTimers()) : this.stopPassiveTimers(), this.emitStateChanged({
          fromState: s,
          toState: e,
          reason: t,
          ...(void 0 === i ? {} : {
            heldBy: i
          })
        });
      }
      emitStateChanged(e) {
        if (void 0 !== this.onStateChanged) try {
          this.onStateChanged({
            agentId: this.agentId,
            ...e
          });
        } catch {}
      }
      resetPassiveIndexBaseline() {
        this.lastIndexMtimeMs = void 0 === this.indexFilePath ? void 0 : sa(this.indexFilePath);
      }
      setTombstoneFullRefreshRounds(e) {
        this.tombstoneFullRefreshRoundsValue = ca(e);
      }
      setTombstoneFullRefreshIntervalMs(e) {
        this.tombstoneFullRefreshIntervalMsValue = ha(e);
      }
      setTombstonePruneSlackMs(e) {
        this.tombstonePruneSlackMsValue = ua(e);
      }
      setRemoteVersionEnabled(e) {
        this.remoteVersionEnabledValue = e;
      }
      setAcceptSameVolumeFilesRootDevRenumber(e) {
        this.acceptSameVolumeFilesRootDevRenumber = e;
      }
      acceptsSameVolumeFilesRootDevRenumber() {
        return this.acceptSameVolumeFilesRootDevRenumber;
      }
      setVersionFullListIntervalMs(e) {
        this.versionFullListIntervalMsValue = fa(e);
      }
      setVersionAuditSampleRate(e) {
        this.versionAuditSampleRateValue = pa(e);
      }
      setLocalStatFastPath(e) {
        void 0 !== e.mode && (this.localStatFastPath = e.mode), void 0 !== e.auditRate && Number.isFinite(e.auditRate) && (this.localStatFastPathAuditRate = e.auditRate), void 0 !== e.racyMarginMs && Number.isFinite(e.racyMarginMs) && (this.localStatRacyMarginMs = e.racyMarginMs), this.syncStatSchema();
      }
      setPassiveRetryIntervalMs(e) {
        e !== this.passiveRetryIntervalMs && (this.passiveRetryIntervalMs = e, this.disposed || "passive" !== this.state || this.startPassiveTimers());
      }
      setPassiveIndexPollIntervalMs(e) {
        e !== this.passiveIndexPollIntervalMs && (this.passiveIndexPollIntervalMs = e, this.disposed || "passive" !== this.state || this.startPassiveTimers());
      }
      setPeriodicScheduler(e) {
        if (e === this.periodicScheduler) return;
        const t = this.periodicScheduler,
          i = this.passiveRetryDueAtMs,
          s = this.passiveIndexDueAtMs;
        t?.cancel(this.passiveRetryHandle), t?.cancel(this.passiveIndexHandle), this.periodicScheduler = e, void 0 !== i && e.schedule(this.passiveRetryHandle, i, this.onPassiveRetryDue, this.periodicSchedulerGroup), void 0 !== s && e.schedule(this.passiveIndexHandle, s, this.onPassiveIndexDue, this.periodicSchedulerGroup);
      }
      startPassiveTimers() {
        this.stopPassiveTimers(), this.disposed || void 0 === this.lockProvider || (this.passiveRetryIntervalMs > 0 && (void 0 !== this.periodicScheduler ? this.passiveRetryDueAtMs = this.armPassiveDeadline(this.passiveRetryHandle, Cr({
          intervalMs: this.passiveRetryIntervalMs
        }), this.onPassiveRetryDue) : (this.passiveRetryTimer = setInterval(() => {
          this.disposed || this.closing || "passive" !== this.state || this.unpause().catch(() => {});
        }, this.passiveRetryIntervalMs), this.passiveRetryTimer.unref?.())), this.passiveIndexPollIntervalMs > 0 && void 0 !== this.onPassiveIndexUpdated && void 0 !== this.indexFilePath && (void 0 !== this.periodicScheduler ? this.passiveIndexDueAtMs = this.armPassiveDeadline(this.passiveIndexHandle, Cr({
          intervalMs: this.passiveIndexPollIntervalMs
        }), this.onPassiveIndexDue) : (this.passiveIndexTimer = setInterval(() => {
          this.checkPassiveIndexProgress();
        }, this.passiveIndexPollIntervalMs), this.passiveIndexTimer.unref?.()), this.checkPassiveIndexProgress()));
      }
      armPassiveDeadline(e, t, i) {
        return this.periodicScheduler?.schedule(e, t, i, this.periodicSchedulerGroup), t;
      }
      checkPassiveIndexProgress() {
        if (this.disposed || "passive" !== this.state || void 0 === this.indexFilePath) return;
        const e = sa(this.indexFilePath);
        if (void 0 !== e) if (void 0 !== this.lastIndexMtimeMs) {
          if (e > this.lastIndexMtimeMs) {
            this.lastIndexMtimeMs = e;
            try {
              this.onPassiveIndexUpdated?.({
                agentId: this.agentId,
                mtimeMs: e
              });
            } catch {}
          }
        } else this.lastIndexMtimeMs = e;
      }
      stopPassiveTimers() {
        void 0 !== this.passiveRetryTimer && (clearInterval(this.passiveRetryTimer), this.passiveRetryTimer = void 0), void 0 !== this.passiveIndexTimer && (clearInterval(this.passiveIndexTimer), this.passiveIndexTimer = void 0), this.periodicScheduler?.cancel(this.passiveRetryHandle), this.periodicScheduler?.cancel(this.passiveIndexHandle), this.passiveRetryDueAtMs = void 0, this.passiveIndexDueAtMs = void 0;
      }
      async releaseLockIfHeld() {
        const e = this.lockHandle;
        if (void 0 === e) return;
        this.lockHandle = void 0;
        const t = e.release().catch(() => {});
        await this.raceResumeLockCall(t, void 0);
      }
      async relinquishLock(e = "lock_lost") {
        void 0 !== this.lockProvider && (await this.serialize(async () => {
          if (!this.disposed && "running" === this.state) {
            if (this.closeFlushPending || !this.shouldRelinquishLockLost()) return this.lockOwnershipCheckedAtMs = 0, void (this.lockOwnershipCached = !0);
            await this.releaseLockIfHeld(), this.transitionTo("passive", e);
          }
        }));
      }
      markCloseFlushPending() {
        this.closeFlushPending = !0;
      }
      markClosing() {
        this.closing = !0;
      }
      markLockUnhealthy() {
        this.lockReleaseDeferred = !0, this.lockHandle?.markUnhealthy?.();
      }
      releasedLockOnDispose() {
        return this.lastDisposeReleasedLock;
      }
      clearLockReleaseDeferredIfIdle() {
        this.lockReleaseDeferred && 0 === this.inFlightRounds.size && 0 === this.orphanedRounds.size && (this.lockReleaseDeferred = !1);
      }
      async revalidateLockOwnership() {
        void 0 !== this.lockProvider && (await this.serialize(async () => {
          if (this.disposed || this.closing || "running" !== this.state || void 0 === this.lockHandle) return;
          this.lockOwnershipCheckedAtMs = 0;
          !1 === (await this.raceResumeLockCall(this.isLockStillOwnedOnDisk(), "timeout")) && (await this.releaseLockIfHeld(), this.transitionTo("passive", "lock_lost"));
        }));
      }
      async raceResumeLockCall(e, t) {
        const i = this.resumeLockCallTimeoutMs;
        if (i <= 0) return await e;
        let s;
        const n = new Promise(e => {
          s = setTimeout(() => e(t), i), s.unref?.();
        });
        try {
          return await Promise.race([e, n]);
        } finally {
          void 0 !== s && clearTimeout(s);
        }
      }
      async acquireLockBounded(e) {
        const t = this.resumeLockCallTimeoutMs,
          i = e.acquire();
        if (t <= 0) return await i;
        let s;
        const n = new Promise(e => {
          s = setTimeout(() => e("timeout"), t), s.unref?.();
        });
        let r;
        try {
          r = await Promise.race([i, n]);
        } finally {
          void 0 !== s && clearTimeout(s);
        }
        if ("timeout" !== r) return r;
        i.then(e => this.releaseOrphanedLockHandle(e)).catch(() => {});
      }
      async releaseOrphanedLockHandle(e) {
        if (void 0 !== e && e !== this.lockHandle) try {
          await e.release();
        } catch {}
      }
      async isLockStillOwnedOnDisk() {
        const e = this.lockHandle;
        if (void 0 === e?.verifyStillOwned) return !0;
        const t = this.now();
        if (0 !== this.lockOwnershipCheckedAtMs && t - this.lockOwnershipCheckedAtMs < 1e3) return this.lockOwnershipCached;
        let i;
        try {
          i = await e.verifyStillOwned();
        } catch {
          i = !0;
        }
        return this.lockOwnershipCheckedAtMs = t, this.lockOwnershipCached = i, i;
      }
      async assertRoundStillOwnsLock(e, t) {
        if (this.throwIfRoundAborted(e), !0 === t?.bypassCache && (this.lockOwnershipCheckedAtMs = 0), !(await this.isLockStillOwnedOnDisk())) throw this.pendingLockLost = !0, new Ao({
          code: "lock_held_by_other",
          relPath: e,
          message: `Agent store engine for ${this.agentId} lost the write lock to another holder`
        });
      }
      async drainInFlightRounds() {
        for (await this.roundScheduler.drain(); this.inFlightRounds.size > 0;) await Promise.allSettled([...this.inFlightRounds]);
      }
      async serialize(e) {
        const t = this.stateMutation.then(e, e);
        this.stateMutation = t.then(qo, qo), await t;
      }
      async forceSync(e) {
        const t = e?.signal ?? this.defaultSignal;
        return this.throwIfSignalAborted(t), await this.scheduleRound("full", i => this.runSyncRound({
          signal: Oa(t, i),
          remoteUnchangedVersion: e?.remoteUnchangedVersion,
          roundOwner: e?.roundOwner
        }));
      }
      versionToProbe() {
        return this.remoteVersionToSend();
      }
      async syncPaths(e, t) {
        const i = t?.signal ?? this.defaultSignal;
        return this.throwIfSignalAborted(i), await this.scheduleRound(t?.lane ?? "path", () => this.runSyncPaths(e, i));
      }
      async pullPaths(e, t) {
        const i = t?.signal ?? this.defaultSignal;
        this.throwIfSignalAborted(i);
        const s = t?.lane ?? "path";
        return "path-yield" !== s || void 0 !== t?.signal ? await this.scheduleRound(s, () => this.withPublishedRoundSignal(i, void 0, () => this.runPullPathsBody(e))) : function (e, t) {
          const i = new Set(t.map(co)),
            s = e.errors.filter(e => {
              if (void 0 === e.relPath) return !0;
              const t = co(e.relPath);
              return void 0 === t || i.has(t);
            });
          return s.length === e.errors.length ? e : {
            ...e,
            errors: s
          };
        }(await this.joinQueuedPull(e, i), e);
      }
      async joinQueuedPull(e, t) {
        const i = this.queuedJoiningPull;
        if (void 0 !== i) {
          for (const t of e) i.relPaths.add(t);
          return await i.round;
        }
        const s = {
            relPaths: new Set(e),
            started: !1
          },
          n = this.scheduleRound("path-yield", () => (s.started = !0, this.queuedJoiningPull?.relPaths === s.relPaths && (this.queuedJoiningPull = void 0), this.withPublishedRoundSignal(t, void 0, () => this.runPullPathsBody([...s.relPaths]))));
        s.started || (this.queuedJoiningPull = {
          relPaths: s.relPaths,
          round: n
        });
        try {
          return await n;
        } finally {
          this.queuedJoiningPull?.round === n && (this.queuedJoiningPull = void 0);
        }
      }
      async yieldToPathRounds() {
        if ("full" !== this.activeRoundLane || !this.roundScheduler.hasPendingPathRounds()) return;
        const e = this.activeRoundSignal;
        this.fullRoundParkedForYield = !0;
        try {
          await this.roundScheduler.yieldToPathRounds(this.abortYieldedPathRounds ? e : void 0);
        } finally {
          this.fullRoundParkedForYield = !1, this.activeRoundLane = "full";
        }
        this.throwIfRoundAborted();
      }
      notePathsRefreshedForParkedFullRound(e, t) {
        if (!this.fullRoundParkedForYield) return;
        const i = new Set(t.errors.map(e => e.relPath));
        for (const t of e) i.has(t) || this.pathsRefreshedDuringFullRound.add(t);
      }
      async runPullPathsBody(e) {
        const t = Ma("pull-path");
        if (!this.syncRoundStillAuthorized()) return this.throwIfRoundAborted(), t;
        await this.assertRoundStillOwnsLock(), this.assertRootStillBound("pull path round");
        const i = this.monotonicNow();
        if (this.throwIfRoundAborted(), !this.tryRemoveObstructingFilesRoot(t)) return t.durationMs = this.monotonicNow() - i, t;
        this.ensureDirsExist();
        const s = new Map();
        for (const i of e) {
          let e;
          try {
            e = v(i);
          } catch (e) {
            t.refusals++, t.errors.push({
              relPath: i,
              code: "not_regular_file",
              message: e instanceof Error ? e.message : `Unsafe path: ${i}`
            });
            continue;
          }
          if ((0, bt.TM)(e)) {
            t.reservedPathsSkipped = (t.reservedPathsSkipped ?? 0) + 1;
            continue;
          }
          const n = na(e),
            r = s.get(n);
          void 0 === r ? s.set(n, [e]) : r.includes(e) || r.push(e);
        }
        const n = [];
        let o = !1,
          a = !0;
        const d = [];
        this.markRoundPhase("list");
        for (const [e, i] of s) {
          this.throwIfRoundAborted();
          const s = this.monotonicNow();
          let l;
          try {
            l = await this.runQueuedControlRpc(this.queues.list, "listing_page", () => this.client.listFiles({
              agentId: this.agentId,
              relPath: e,
              tombstoneMode: r.hw.OMIT,
              signal: this.activeRoundSignal
            }), "list");
          } catch (e) {
            this.rethrowIfRoundAbort(e), this.rethrowIfLockLost(e), a = !1;
            for (const s of i) t.errors.push({
              relPath: s,
              code: e instanceof Ao ? e.code : "list_failed",
              message: e instanceof Error ? e.message : String(e),
              ...La(e)
            });
            continue;
          } finally {
            t.listMs = (t.listMs ?? 0) + (this.monotonicNow() - s);
          }
          if (o = !0, !0 === l.listingComplete) d.push(...i);else {
            a = !1;
            for (const e of l.files) {
              let t;
              try {
                t = v(e.relPath);
              } catch {
                continue;
              }
              i.includes(t) && d.push(t);
            }
          }
          n.push(...this.pullCandidatesFromListing(l.files, t, new Set(i)));
        }
        return t.listingComplete = o && a, await this.pullCandidates(n, t), this.notePathsRefreshedForParkedFullRound(d, t), t.durationMs = this.monotonicNow() - i, t;
      }
      runQueued(e, t, i = "network", s) {
        return this.trackQueue((t, i) => "full" !== this.activeRoundLane && void 0 !== e.enqueuePriority ? e.enqueuePriority(t, i) : e.enqueue(t, i), t, i, s);
      }
      async runQueuedControlRpc(e, t, i, s) {
        const n = this.progressReporter(t),
          r = await this.runQueued(e, i, "network", s);
        return n(), r;
      }
      async runUnqueuedControlRpc(e, t) {
        const i = this.activeRoundSignal,
          s = this.progressReporter("rpc"),
          n = {
            op: t,
            startedAt: this.monotonicNow()
          };
        if (void 0 !== i) {
          const e = this.queueActivity(i);
          e.runningNetwork += 1, e.running.push(n);
        }
        try {
          const t = await e();
          return s(), t;
        } finally {
          void 0 !== i && this.releaseSlot(i, "network", n);
        }
      }
      cappedRoundBytes(e, t, i) {
        const s = this.roundByteBudget(`${e}\0${t}\0${i}`),
          n = this.progressReporter(e);
        return e => {
          const t = i - s.reported,
            r = t <= 0 ? 0 : Math.min(Math.max(0, e), t);
          s.reported += r, n(r);
        };
      }
      roundByteBudget(e) {
        const t = this.activeRoundSignal,
          i = void 0 === t ? this.unboundByteBudgets : this.budgetsForRound(t);
        let s = i.get(e);
        return void 0 === s && (s = {
          reported: 0
        }, i.set(e, s)), s;
      }
      budgetsForRound(e) {
        let t = this.roundByteBudgets.get(e);
        return void 0 === t && (t = new Map(), this.roundByteBudgets.set(e, t)), t;
      }
      assertRoundAuthorized() {
        if (this.disposed) throw new Ao({
          code: "paused",
          message: `Agent store engine for ${this.agentId} is disposed`
        });
        if ("paused" === this.state) throw new Ao({
          code: "paused",
          message: `Agent store engine for ${this.agentId} is paused`
        });
        if ("passive" === this.state) throw new Ao({
          code: "lock_held_by_other",
          message: `Agent store engine for ${this.agentId} lock is held by another holder`
        });
        if (void 0 !== this.lockProvider && void 0 === this.lockHandle) throw new Ao({
          code: "lock_held_by_other",
          message: `Agent store engine for ${this.agentId} does not hold the write lock`
        });
      }
      listingSnapshotStaleFor(e) {
        return "full" === this.activeRoundLane && this.pathsRefreshedDuringFullRound.has(e);
      }
      async scheduleRound(e, t) {
        let i;
        this.assertRoundAuthorized(), await this.serialize(async () => {
          if (this.assertRoundAuthorized(), this.roundChainAbandoned) {
            if (this.orphanedRounds.size > 0 || this.inFlightRounds.size > 0) throw new Ao({
              code: "round_aborted",
              message: "previous sync round still draining after watchdog abandon"
            });
            this.roundChainAbandoned = !1;
          }
          i = this.roundScheduler.enqueue(e, async i => {
            this.activeRoundLane = e, "full" === e && this.pathsRefreshedDuringFullRound.clear();
            const s = t(i),
              n = s.then(qo, qo);
            this.inFlightRounds.add(n);
            try {
              const e = await s,
                t = this.snapshotQueues();
              return void 0 !== t && (e.queueOccupancy = t), e;
            } finally {
              this.inFlightRounds.delete(n);
            }
          });
        });
        try {
          return await i;
        } finally {
          this.pendingLockLost && (this.pendingLockLost = !1, this.shouldRelinquishLockLost() ? await this.relinquishLock("lock_lost") : (this.lockOwnershipCheckedAtMs = 0, this.lockOwnershipCached = !0));
        }
      }
      snapshotQueues() {
        let e;
        for (const t of To) {
          const i = this.queues[t].snapshot?.();
          void 0 !== i && (e ??= {}, e[t] = i);
        }
        return e;
      }
      releaseWedgedRoundChain() {
        this.roundChainAbandoned = !0, this.roundScheduler.abandonInFlight();
        for (const e of this.inFlightRounds) this.orphanedRounds.add(e), e.finally(() => {
          this.orphanedRounds.delete(e), 0 !== this.orphanedRounds.size || "passive" !== this.state || this.disposed || this.closing || this.unpause().catch(() => {});
        });
        this.inFlightRounds.clear();
      }
      hasAbandonedInFlightRounds() {
        return this.orphanedRounds.size > 0;
      }
      hasLiveRoundWork() {
        return this.inFlightRounds.size > 0 || this.orphanedRounds.size > 0;
      }
      hasInFlightRounds() {
        return this.inFlightRounds.size > 0;
      }
      whenAbandonedInFlightRoundsIdle() {
        return 0 === this.orphanedRounds.size ? Promise.resolve() : Promise.allSettled([...this.orphanedRounds]).then(() => this.whenAbandonedInFlightRoundsIdle());
      }
      throwIfRoundAborted(e) {
        const t = this.activeRoundSignal;
        !0 === t?.aborted && Da(e, t.reason);
      }
      throwIfSignalAborted(e) {
        !0 === e?.aborted && Da(void 0, e.reason);
      }
      isRoundAbortError(e) {
        return e instanceof Ao ? "round_aborted" === e.code : !0 === this.activeRoundSignal?.aborted && (e instanceof H.T && (e.code === G.C.DeadlineExceeded || e.code === G.C.Canceled) || e instanceof Error && ("AbortError" === e.name || "TimeoutError" === e.name));
      }
      rethrowIfRoundAbort(e, t) {
        if (oo(e)) throw e;
        if (this.isRoundAbortError(e)) {
          if (e instanceof Ao && "round_aborted" === e.code) throw e;
          Da(t, this.activeRoundSignal?.reason ?? e);
        }
      }
      rethrowIfLockLost(e) {
        if (e instanceof Ao && "lock_held_by_other" === e.code || e instanceof An) throw e;
      }