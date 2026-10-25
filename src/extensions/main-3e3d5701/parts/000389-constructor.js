constructor(e) {
          if (this.remoteVersionStaleFromPathWrite = !1, this.originAttemptDone = !1, this.originListingWanted = !1, this.lockOwnershipCheckedAtMs = 0, this.lockOwnershipCached = !0, this.stateMutation = Promise.resolve(), this.inFlightRounds = new Set(), this.pendingLockLost = !1, this.orphanedRounds = new Set(), this.roundScheduler = new ki(), this.roundChainAbandoned = !1, this.passiveRetryHandle = {}, this.passiveIndexHandle = {}, this.disposed = !1, this.closeFlushPending = !1, this.closing = !1, this.lockReleaseDeferred = !1, this.lastDisposeReleasedLock = !1, this.lastPullListingComplete = !1, this.recoveryDisarmed = !1, this.pathHashSalt = (0, Ps.randomBytes)(16).toString("hex"), this.roundJournaledConflictEmits = [], this.pushParkedUntilMs = new Map(), this.pushParkBackoff = new Map(), this.roundByteBudgets = new Map(), this.unboundByteBudgets = new Map(), this.roundQueueActivity = new Map(), this.roundPhases = new Map(), this.onPassiveRetryDue = () => {
            const e = this.passiveRetryDueAtMs;
            this.passiveRetryDueAtMs = void 0, this.disposed || this.closing || "passive" !== this.state || this.passiveRetryIntervalMs <= 0 || void 0 === this.periodicScheduler || (this.passiveRetryDueAtMs = this.armPassiveDeadline(this.passiveRetryHandle, Go({
              previousDueAtMs: e,
              intervalMs: this.passiveRetryIntervalMs
            }), this.onPassiveRetryDue), this.unpause().catch(() => {}));
          }, this.onPassiveIndexDue = () => {
            const e = this.passiveIndexDueAtMs;
            this.passiveIndexDueAtMs = void 0, this.disposed || "passive" !== this.state || this.passiveIndexPollIntervalMs <= 0 || void 0 === this.periodicScheduler || void 0 === this.onPassiveIndexUpdated || void 0 === this.indexFilePath || (this.passiveIndexDueAtMs = this.armPassiveDeadline(this.passiveIndexHandle, Go({
              previousDueAtMs: e,
              intervalMs: this.passiveIndexPollIntervalMs
            }), this.onPassiveIndexDue), this.checkPassiveIndexProgress());
          }, this.activeRoundLane = "full", this.fullRoundParkedForYield = !1, this.pathsRefreshedDuringFullRound = new Set(), !h.isAbsolute(e.filesDir)) throw new Error(`AgentStoreSyncEngine.filesDir must be absolute: ${e.filesDir}`);
          if (!h.isAbsolute(e.tmpDir)) throw new Error(`AgentStoreSyncEngine.tmpDir must be absolute: ${e.tmpDir}`);
          if (this.agentId = e.agentId, this.filesDir = h.resolve(e.filesDir), this.tmpDir = h.resolve(e.tmpDir), this.client = e.client, this.index = e.index, this.queues = e.queues, this.maxFileSizeBytes = e.maxFileSizeBytes ?? Ti, this.multipartUploadThresholdBytes = e.multipartUploadThresholdBytes ?? Ci, this.multipartPartSizeBytes = e.multipartPartSizeBytes ?? Pi, this.multipartPresignWindowSize = e.multipartPresignWindowSize ?? 8, this.pushOrder = e.pushOrder ?? "scan", this.abortYieldedPathRounds = !0 === e.abortYieldedPathRounds, this.pullPresignWindowSize = e.pullPresignWindowSize ?? 500, this.listWalkConcurrency = e.listWalkConcurrency ?? 4, this.multipartCompleteMaxAttempts = e.multipartCompleteMaxAttempts ?? 3, this.multipartMaxRestarts = e.multipartMaxRestarts ?? 1, this.multipartMaxConflictRenames = e.multipartMaxConflictRenames ?? 1, this.multipartMaxExpiryRefreshes = e.multipartMaxExpiryRefreshes ?? 1, !Number.isSafeInteger(this.multipartUploadThresholdBytes) || this.multipartUploadThresholdBytes < 1 || !Number.isSafeInteger(this.multipartPartSizeBytes) || this.multipartPartSizeBytes < 1 || !Number.isSafeInteger(this.multipartPresignWindowSize) || this.multipartPresignWindowSize < 1 || !Number.isSafeInteger(this.pullPresignWindowSize) || this.pullPresignWindowSize < 1 || !Number.isSafeInteger(this.listWalkConcurrency) || this.listWalkConcurrency < 1 || !Number.isSafeInteger(this.multipartCompleteMaxAttempts) || this.multipartCompleteMaxAttempts < 1 || !Number.isSafeInteger(this.multipartMaxRestarts) || this.multipartMaxRestarts < 0 || !Number.isSafeInteger(this.multipartMaxConflictRenames) || this.multipartMaxConflictRenames < 0 || !Number.isSafeInteger(this.multipartMaxExpiryRefreshes) || this.multipartMaxExpiryRefreshes < 0) throw new RangeError("AgentStoreSyncEngine multipart/pull-presign/list-walk controls must be safe integers within their minimums");
          this.blobIdleTimeoutMs = za(e.blobIdleTimeoutMs), this.blobConnectTimeoutMs = Wa(e.blobConnectTimeoutMs), this.resumeLockCallTimeoutMs = Math.max(0, e.resumeLockCallTimeoutMs ?? 0), this.tombstoneFullRefreshRoundsValue = xa(e.tombstoneFullRefreshRounds), this.tombstoneFullRefreshIntervalMsValue = Ea(e.tombstoneFullRefreshIntervalMs), this.tombstonePruneSlackMsValue = Ia(e.tombstonePruneSlackMs), this.remoteVersionEnabledValue = !0 === e.remoteVersionEnabled, this.acceptSameVolumeFilesRootDevRenumber = !0 === e.acceptSameVolumeFilesRootDevRenumber, this.versionFullListIntervalMsValue = Ca(e.versionFullListIntervalMs), this.versionAuditSampleRateValue = Pa(e.versionAuditSampleRate), void 0 !== e.blobTransfer ? (this.blobTransfer = e.blobTransfer, this.blobTransfer instanceof Ga && (this.blobTransfer.setBlobIdleTimeoutMs(this.blobIdleTimeoutMs), this.blobTransfer.setBlobConnectTimeoutMs(this.blobConnectTimeoutMs))) : this.blobTransfer = new Ga({
            maxFileSizeBytes: this.maxFileSizeBytes,
            blobIdleTimeoutMs: this.blobIdleTimeoutMs,
            blobConnectTimeoutMs: this.blobConnectTimeoutMs
          }), this.fetchImpl = e.fetch ?? globalThis.fetch.bind(globalThis), this.now = e.now ?? Date.now, this.monotonicNow = e.monotonicNow ?? Fo, this.validatePresignedUrl = e.validatePresignedUrl, this.lockProvider = e.lockProvider, this.rootIdFence = e.rootIdFence, this.syncMode = e.syncMode ?? "readWrite", this.onFilesKeptAside = e.onFilesKeptAside;
          const t = e.pinStoreIdentity;
          this.pinStoreIdentity = void 0 === t ? void 0 : async () => {
            try {
              return !0 === ("function" == typeof t ? await t() : t) ? "on" : "off";
            } catch {
              return "unknown";
            }
          };
          const r = e.teamProjectsNeverOn;
          this.teamProjectsNeverOn = () => {
            try {
              return !1 !== r?.();
            } catch {
              return !0;
            }
          }, this.platform = e.platform ?? process.platform, this.localStatFastPath = e.localStatFastPath ?? "off", this.localStatFastPathAuditRate = e.localStatFastPathAuditRate ?? 1, this.localStatRacyMarginMs = e.localStatRacyMarginMs ?? 2e3, this.random = e.random ?? Math.random, this.onStatFastPath = e.onStatFastPath, this.onMultipartAbandoned = e.onMultipartAbandoned, this.onRoundProgress = e.onRoundProgress, this.onRoundBodyStarted = e.onRoundBodyStarted, this.onStateChanged = e.onStateChanged, this.passiveRetryIntervalMs = e.passiveRetryIntervalMs ?? 5e3, this.passiveIndexPollIntervalMs = e.passiveIndexPollIntervalMs ?? 2e3, this.periodicScheduler = e.periodicScheduler, this.periodicSchedulerGroup = e.periodicSchedulerGroup ?? this, this.indexFilePath = e.indexPath, this.onPassiveIndexUpdated = e.onPassiveIndexUpdated, this.onWarn = e.onWarn, this.defaultSignal = e.signal, this.shouldRelinquishLockLost = e.shouldRelinquishLockLost ?? (() => !0), this.state = e.initialState ?? "running", "running" === this.state && void 0 !== this.lockProvider && (this.state = "paused"), this.conflictJournal = new Pt.aJ((0, Pt.KD)(this.filesDir), {
            warn: (e, t) => this.warn(e, t)
          }), this.pendingConflictJournal = new Pt.Tj((0, Pt.Zz)(this.filesDir), {
            warn: (e, t) => this.warn(e, t)
          }), this.syncStatSchema();
        }
        syncStatSchema() {
          this.index.setStatSchemaEnabled(Wr(this.localStatFastPath, this.platform));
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
            r = this.activeRoundSignal;
          return void 0 === t ? () => {} : t => {
            (void 0 === r || !r.aborted && this.activeRoundSignal === r) && ("blob_put_bytes" !== e && "blob_get_bytes" !== e ? this.emitRoundProgress({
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
            r = this.roundQueueActivity.get(e),
            n = this.monotonicNow();
          let s = "none",
            o = 0;
          const i = (r?.running ?? []).reduce((e, t) => void 0 === e || t.startedAt < e.startedAt ? t : e, void 0);
          return void 0 !== i && (s = i.op, o = Math.max(0, n - i.startedAt)), {
            lane: this.activeRoundLane,
            parked: this.fullRoundParkedForYield,
            phase: t?.phase ?? "none",
            phaseAgeMs: void 0 === t ? 0 : Math.max(0, n - t.since),
            inflightOp: s,
            inflightAgeMs: o,
            waitingOp: r?.waitingOps[0] ?? "none",
            waiting: r?.waiting ?? 0,
            runningLocal: r?.runningLocal ?? 0,
            runningNetwork: r?.runningNetwork ?? 0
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
          const r = {
            waiting: 0,
            runningLocal: 0,
            runningNetwork: 0,
            running: [],
            waitingOps: []
          };
          return this.roundQueueActivity.set(e, r), r;
        }
        pruneQueueActivity(e, t) {
          0 === t.waiting && 0 === t.runningLocal && 0 === t.runningNetwork && this.roundQueueActivity.delete(e);
        }
        noteWaiting(e, t) {
          if (void 0 === e) return;
          const r = this.queueActivity(e);
          r.waiting += 1, r.waitingOps.push(t);
        }
        dropWaiting(e, t) {
          if (void 0 === e) return;
          const r = this.roundQueueActivity.get(e);
          if (void 0 === r) return;
          const n = r.waitingOps.indexOf(t);
          -1 !== n && r.waitingOps.splice(n, 1), r.waiting -= 1, this.pruneQueueActivity(e, r);
        }
        takeSlot(e, t, r) {
          if (void 0 === e) return;
          const n = this.roundQueueActivity.get(e);
          if (void 0 === n) return;
          const s = n.waitingOps.indexOf(r);
          -1 !== s && n.waitingOps.splice(s, 1), n.waiting -= 1, n["local" === t ? "runningLocal" : "runningNetwork"] += 1;
          const o = {
            op: r,
            startedAt: this.monotonicNow()
          };
          return n.running.push(o), o;
        }
        releaseSlot(e, t, r) {
          if (void 0 === e || void 0 === r) return;
          const n = this.roundQueueActivity.get(e);
          if (void 0 === n) return;
          const s = n.running.indexOf(r);
          -1 !== s && (n.running.splice(s, 1), n["local" === t ? "runningLocal" : "runningNetwork"] -= 1), this.pruneQueueActivity(e, n);
        }
        async trackQueue(e, t, r = "network", n) {
          const s = this.activeRoundSignal;
          this.noteWaiting(s, n);
          let o = !1;
          try {
            return await e(async () => {
              o = !0;
              const e = this.takeSlot(s, r, n);
              try {
                return await t();
              } finally {
                this.releaseSlot(s, r, e);
              }
            }, {
              signal: s
            });
          } catch (e) {
            throw this.rethrowIfRoundAbort(e), o || !0 !== s?.aborted || e !== s.reason || Ha(void 0, s.reason), e;
          } finally {
            o || this.dropWaiting(s, n);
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
              r = "running" === this.state || this.closeFlushPending,
              n = !0 === e?.deferLockRelease;
            if (this.disposed = !0, this.stopPassiveTimers(), "paused" !== this.state ? this.transitionTo("paused", "unmount") : this.emitStateChanged({
              fromState: t,
              toState: "paused",
              reason: "unmount"
            }), await this.drainInFlightRounds(), this.orphanedRounds.size > 0) return this.attemptPendingConflictJournalFlushForShutdown(), void this.warn("dispose proceeding with abandoned in-flight round; lock recovery deferred", void 0);
            !n && this.closeFlushPending && this.clearLockReleaseDeferredIfIdle();
            let s = !1;
            if (r && !this.lockReleaseDeferred && (void 0 === this.lockProvider || void 0 !== this.lockHandle)) {
              try {
                await this.runSyncRound({
                  finalFlush: !0,
                  signal: this.defaultSignal
                });
              } catch {}
              s = 0 === this.inFlightRounds.size && 0 === this.orphanedRounds.size;
            }
            this.attemptPendingConflictJournalFlushForShutdown(), s && (this.lockReleaseDeferred = !1), this.lockReleaseDeferred ? this.lastDisposeReleasedLock = !1 : (await this.releaseLockIfHeld(), this.lastDisposeReleasedLock = !0);
          });
        }
        transitionTo(e, t, r) {
          if (this.state === e) return;
          const n = this.state;
          this.state = e, "passive" === e ? (this.resetPassiveIndexBaseline(), this.startPassiveTimers()) : this.stopPassiveTimers(), this.emitStateChanged({
            fromState: n,
            toState: e,
            reason: t,
            ...(void 0 === r ? {} : {
              heldBy: r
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
          this.lastIndexMtimeMs = void 0 === this.indexFilePath ? void 0 : ya(this.indexFilePath);
        }
        setTombstoneFullRefreshRounds(e) {
          this.tombstoneFullRefreshRoundsValue = xa(e);
        }
        setTombstoneFullRefreshIntervalMs(e) {
          this.tombstoneFullRefreshIntervalMsValue = Ea(e);
        }
        setTombstonePruneSlackMs(e) {
          this.tombstonePruneSlackMsValue = Ia(e);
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
          this.versionFullListIntervalMsValue = Ca(e);
        }
        setVersionAuditSampleRate(e) {
          this.versionAuditSampleRateValue = Pa(e);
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
            r = this.passiveRetryDueAtMs,
            n = this.passiveIndexDueAtMs;
          t?.cancel(this.passiveRetryHandle), t?.cancel(this.passiveIndexHandle), this.periodicScheduler = e, void 0 !== r && e.schedule(this.passiveRetryHandle, r, this.onPassiveRetryDue, this.periodicSchedulerGroup), void 0 !== n && e.schedule(this.passiveIndexHandle, n, this.onPassiveIndexDue, this.periodicSchedulerGroup);
        }
        startPassiveTimers() {
          this.stopPassiveTimers(), this.disposed || void 0 === this.lockProvider || (this.passiveRetryIntervalMs > 0 && (void 0 !== this.periodicScheduler ? this.passiveRetryDueAtMs = this.armPassiveDeadline(this.passiveRetryHandle, Go({
            intervalMs: this.passiveRetryIntervalMs
          }), this.onPassiveRetryDue) : (this.passiveRetryTimer = setInterval(() => {
            this.disposed || this.closing || "passive" !== this.state || this.unpause().catch(() => {});
          }, this.passiveRetryIntervalMs), this.passiveRetryTimer.unref?.())), this.passiveIndexPollIntervalMs > 0 && void 0 !== this.onPassiveIndexUpdated && void 0 !== this.indexFilePath && (void 0 !== this.periodicScheduler ? this.passiveIndexDueAtMs = this.armPassiveDeadline(this.passiveIndexHandle, Go({
            intervalMs: this.passiveIndexPollIntervalMs
          }), this.onPassiveIndexDue) : (this.passiveIndexTimer = setInterval(() => {
            this.checkPassiveIndexProgress();
          }, this.passiveIndexPollIntervalMs), this.passiveIndexTimer.unref?.()), this.checkPassiveIndexProgress()));
        }
        armPassiveDeadline(e, t, r) {
          return this.periodicScheduler?.schedule(e, t, r, this.periodicSchedulerGroup), t;
        }
        checkPassiveIndexProgress() {
          if (this.disposed || "passive" !== this.state || void 0 === this.indexFilePath) return;
          const e = ya(this.indexFilePath);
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
          const r = this.resumeLockCallTimeoutMs;
          if (r <= 0) return await e;
          let n;
          const s = new Promise(e => {
            n = setTimeout(() => e(t), r), n.unref?.();
          });
          try {
            return await Promise.race([e, s]);
          } finally {
            void 0 !== n && clearTimeout(n);
          }
        }
        async acquireLockBounded(e) {
          const t = this.resumeLockCallTimeoutMs,
            r = e.acquire();
          if (t <= 0) return await r;
          let n;
          const s = new Promise(e => {
            n = setTimeout(() => e("timeout"), t), n.unref?.();
          });
          let o;
          try {
            o = await Promise.race([r, s]);
          } finally {
            void 0 !== n && clearTimeout(n);
          }
          if ("timeout" !== o) return o;
          r.then(e => this.releaseOrphanedLockHandle(e)).catch(() => {});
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
          let r;
          try {
            r = await e.verifyStillOwned();
          } catch {
            r = !0;
          }
          return this.lockOwnershipCheckedAtMs = t, this.lockOwnershipCached = r, r;
        }
        async assertRoundStillOwnsLock(e, t) {
          if (this.throwIfRoundAborted(e), !0 === t?.bypassCache && (this.lockOwnershipCheckedAtMs = 0), !(await this.isLockStillOwnedOnDisk())) throw this.pendingLockLost = !0, new zi({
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
          this.stateMutation = t.then(na, na), await t;
        }
        async forceSync(e) {
          const t = e?.signal ?? this.defaultSignal;
          return this.throwIfSignalAborted(t), await this.scheduleRound("full", r => this.runSyncRound({
            signal: Qa(t, r),
            remoteUnchangedVersion: e?.remoteUnchangedVersion,
            roundOwner: e?.roundOwner
          }));
        }
        versionToProbe() {
          return this.remoteVersionToSend();
        }
        async syncPaths(e, t) {
          const r = t?.signal ?? this.defaultSignal;
          return this.throwIfSignalAborted(r), await this.scheduleRound(t?.lane ?? "path", () => this.runSyncPaths(e, r));
        }
        async pullPaths(e, t) {
          const r = t?.signal ?? this.defaultSignal;
          this.throwIfSignalAborted(r);
          const n = t?.lane ?? "path";
          return "path-yield" !== n || void 0 !== t?.signal ? await this.scheduleRound(n, () => this.withPublishedRoundSignal(r, void 0, () => this.runPullPathsBody(e))) : function (e, t) {
            const r = new Set(t.map(xi)),
              n = e.errors.filter(e => {
                if (void 0 === e.relPath) return !0;
                const t = xi(e.relPath);
                return void 0 === t || r.has(t);
              });
            return n.length === e.errors.length ? e : {
              ...e,
              errors: n
            };
          }(await this.joinQueuedPull(e, r), e);
        }
        async joinQueuedPull(e, t) {
          const r = this.queuedJoiningPull;
          if (void 0 !== r) {
            for (const t of e) r.relPaths.add(t);
            return await r.round;
          }
          const n = {
              relPaths: new Set(e),
              started: !1
            },
            s = this.scheduleRound("path-yield", () => (n.started = !0, this.queuedJoiningPull?.relPaths === n.relPaths && (this.queuedJoiningPull = void 0), this.withPublishedRoundSignal(t, void 0, () => this.runPullPathsBody([...n.relPaths]))));
          n.started || (this.queuedJoiningPull = {
            relPaths: n.relPaths,
            round: s
          });
          try {
            return await s;
          } finally {
            this.queuedJoiningPull?.round === s && (this.queuedJoiningPull = void 0);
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
          const r = new Set(t.errors.map(e => e.relPath));
          for (const t of e) r.has(t) || this.pathsRefreshedDuringFullRound.add(t);
        }
        async runPullPathsBody(e) {
          const t = Ja("pull-path");
          if (!this.syncRoundStillAuthorized()) return this.throwIfRoundAborted(), t;
          await this.assertRoundStillOwnsLock(), this.assertRootStillBound("pull path round");
          const r = this.monotonicNow();
          if (this.throwIfRoundAborted(), !this.tryRemoveObstructingFilesRoot(t)) return t.durationMs = this.monotonicNow() - r, t;
          this.ensureDirsExist();
          const n = new Map();
          for (const r of e) {
            let e;
            try {
              e = w(r);
            } catch (e) {
              t.refusals++, t.errors.push({
                relPath: r,
                code: "not_regular_file",
                message: e instanceof Error ? e.message : `Unsafe path: ${r}`
              });
              continue;
            }
            if ((0, Jt.TM)(e)) {
              t.reservedPathsSkipped = (t.reservedPathsSkipped ?? 0) + 1;
              continue;
            }
            const s = wa(e),
              o = n.get(s);
            void 0 === o ? n.set(s, [e]) : o.includes(e) || o.push(e);
          }
          const s = [];
          let i = !1,
            a = !0;
          const c = [];
          this.markRoundPhase("list");
          for (const [e, r] of n) {
            this.throwIfRoundAborted();
            const n = this.monotonicNow();
            let l;
            try {
              l = await this.runQueuedControlRpc(this.queues.list, "listing_page", () => this.client.listFiles({
                agentId: this.agentId,
                relPath: e,
                tombstoneMode: o.hw.OMIT,
                signal: this.activeRoundSignal
              }), "list");
            } catch (e) {
              this.rethrowIfRoundAbort(e), this.rethrowIfLockLost(e), a = !1;
              for (const n of r) t.errors.push({
                relPath: n,
                code: e instanceof zi ? e.code : "list_failed",
                message: e instanceof Error ? e.message : String(e),
                ...Ya(e)
              });
              continue;
            } finally {
              t.listMs = (t.listMs ?? 0) + (this.monotonicNow() - n);
            }
            if (i = !0, !0 === l.listingComplete) c.push(...r);else {
              a = !1;
              for (const e of l.files) {
                let t;
                try {
                  t = w(e.relPath);
                } catch {
                  continue;
                }
                r.includes(t) && c.push(t);
              }
            }
            s.push(...this.pullCandidatesFromListing(l.files, t, new Set(r)));
          }
          return t.listingComplete = i && a, await this.pullCandidates(s, t), this.notePathsRefreshedForParkedFullRound(c, t), t.durationMs = this.monotonicNow() - r, t;
        }
        runQueued(e, t, r = "network", n) {
          return this.trackQueue((t, r) => "full" !== this.activeRoundLane && void 0 !== e.enqueuePriority ? e.enqueuePriority(t, r) : e.enqueue(t, r), t, r, n);
        }
        async runQueuedControlRpc(e, t, r, n) {
          const s = this.progressReporter(t),
            o = await this.runQueued(e, r, "network", n);
          return s(), o;
        }
        async runUnqueuedControlRpc(e, t) {
          const r = this.activeRoundSignal,
            n = this.progressReporter("rpc"),
            s = {
              op: t,
              startedAt: this.monotonicNow()
            };
          if (void 0 !== r) {
            const e = this.queueActivity(r);
            e.runningNetwork += 1, e.running.push(s);
          }
          try {
            const t = await e();
            return n(), t;
          } finally {
            void 0 !== r && this.releaseSlot(r, "network", s);
          }
        }
        cappedRoundBytes(e, t, r) {
          const n = this.roundByteBudget(`${e}\0${t}\0${r}`),
            s = this.progressReporter(e);
          return e => {
            const t = r - n.reported,
              o = t <= 0 ? 0 : Math.min(Math.max(0, e), t);
            n.reported += o, s(o);
          };
        }
        roundByteBudget(e) {
          const t = this.activeRoundSignal,
            r = void 0 === t ? this.unboundByteBudgets : this.budgetsForRound(t);
          let n = r.get(e);
          return void 0 === n && (n = {
            reported: 0
          }, r.set(e, n)), n;
        }
        budgetsForRound(e) {
          let t = this.roundByteBudgets.get(e);
          return void 0 === t && (t = new Map(), this.roundByteBudgets.set(e, t)), t;
        }
        assertRoundAuthorized() {
          if (this.disposed) throw new zi({
            code: "paused",
            message: `Agent store engine for ${this.agentId} is disposed`
          });
          if ("paused" === this.state) throw new zi({
            code: "paused",
            message: `Agent store engine for ${this.agentId} is paused`
          });
          if ("passive" === this.state) throw new zi({
            code: "lock_held_by_other",
            message: `Agent store engine for ${this.agentId} lock is held by another holder`
          });
          if (void 0 !== this.lockProvider && void 0 === this.lockHandle) throw new zi({
            code: "lock_held_by_other",
            message: `Agent store engine for ${this.agentId} does not hold the write lock`
          });
        }
        listingSnapshotStaleFor(e) {
          return "full" === this.activeRoundLane && this.pathsRefreshedDuringFullRound.has(e);
        }
        async scheduleRound(e, t) {
          let r;
          this.assertRoundAuthorized(), await this.serialize(async () => {
            if (this.assertRoundAuthorized(), this.roundChainAbandoned) {
              if (this.orphanedRounds.size > 0 || this.inFlightRounds.size > 0) throw new zi({
                code: "round_aborted",
                message: "previous sync round still draining after watchdog abandon"
              });
              this.roundChainAbandoned = !1;
            }
            r = this.roundScheduler.enqueue(e, async r => {
              this.activeRoundLane = e, "full" === e && this.pathsRefreshedDuringFullRound.clear();
              const n = t(r),
                s = n.then(na, na);
              this.inFlightRounds.add(s);
              try {
                const e = await n,
                  t = this.snapshotQueues();
                return void 0 !== t && (e.queueOccupancy = t), e;
              } finally {
                this.inFlightRounds.delete(s);
              }
            });
          });
          try {
            return await r;
          } finally {
            this.pendingLockLost && (this.pendingLockLost = !1, this.shouldRelinquishLockLost() ? await this.relinquishLock("lock_lost") : (this.lockOwnershipCheckedAtMs = 0, this.lockOwnershipCached = !0));
          }
        }
        snapshotQueues() {
          let e;
          for (const t of Wi) {
            const r = this.queues[t].snapshot?.();
            void 0 !== r && (e ??= {}, e[t] = r);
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