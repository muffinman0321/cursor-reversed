static async open(e) {
        const t = new Cc(e);
        e.onConstructed?.(t);
        try {
          await t.initialize(), await t.awaitOpenSettlement(!1 !== e.awaitInitialRound);
        } catch (e) {
          throw await t.awaitTeardown(), await t.releaseRootPin(), e;
        }
        if (t.isClosing()) throw await t.awaitTeardown(), await t.releaseRootPin(), new Error(`AgentStoreSyncSession for ${e.key} was invalidated during open`);
        return t;
      }
      constructor(e) {
        this.lastResumeWallMs = 0, this.lastResumeMonoMs = 0, this.roundBodyStartWaiters = new Map(), this.consecutiveNoopRounds = 0, this.idleStreakEpoch = 0, this.suppressNextIdleNote = !1, this.conversationActivity = "active", this.periodicSyncHeld = !1, this.versionProbeInFlight = !1, this.periodicSyncHandle = {}, this.periodicSyncArmed = !1, this.currentRoundSchedule = "periodic", this.closeReleasedLock = !1, this.lockReleasedWaiters = [], this.exclusiveMutationClaimHandle = {}, this.exclusiveMutationClaimArmed = !1, this.pathSyncRequestFailureDelayMs = 0, this.pathSyncRequestRetryNotBeforeMs = 0, this.followUpNeeded = !1, this.roundGeneration = 0, this.mirrorSyncState = "opening", this.initialRoundWaitersReleased = new Promise(e => {
          this.releaseInitialRoundWaiters = e;
        }), this.lifecycle = "open", this.rootRetiredInvalidationStarted = !1, this.indexClosedInvalidationStarted = !1, this.roundWatchdogTripped = !1, this.roundUnwound = !0, this.consecutiveTimeoutFailures = 0, this.indexLookupClosedEmitted = !1, this.consecutiveRoundFailures = 0, this.failureStreakPassiveUntilMs = 0, this.passiveCatchUpSuppressions = 0, this.resumeBackoffResetPending = !1, this.activeRoundResumeRecoveryPending = !1, this.resumeRecoveryInProgress = !1, this.abandonRequested = !1, this.onExclusiveMutationClaimDue = () => {
          const e = this.exclusiveMutationClaimDueAtMs;
          this.exclusiveMutationClaimArmed = !1, this.exclusiveMutationClaimDueAtMs = void 0, void 0 === this.lockOwnerId || this.isClosing() || "running" !== this.engine?.getState() || (this.armExclusiveMutationClaim(e), this.checkExclusiveMutationClaim());
        }, this.onPeriodicSyncDue = () => {
          this.periodicSyncArmed = !1, this.periodicDueAtMs = void 0;
          const e = "idle" === this.pendingScheduleKind ? "idle" : "periodic";
          "periodic" !== this.pendingScheduleKind && "idle" !== this.pendingScheduleKind || (this.pendingScheduleKind = void 0);
          const t = this.startVersionProbe();
          void 0 !== t ? (this.versionProbeInFlight = !0, this.runSyncAfterVersionProbe(t, e).finally(() => {
            this.versionProbeInFlight = !1;
          })) : this.runSync({
            schedule: e
          });
        }, this.key = e.key, this.projectStore = e.isProjectStore ?? !1, this.filesDir = e.paths.filesDir, this.client = e.client, this.openIndex = e.openIndex, this.lockProvider = e.lockProvider, this.lockOwnerId = e.lockOwnerId, this.queues = e.queues, this.syncMode = e.syncMode ?? "readWrite", this.pinStoreIdentity = e.pinStoreIdentity, this.onFilesKeptAside = e.onFilesKeptAside, this.teamProjectsNeverOn = e.teamProjectsNeverOn, this.validatePresignedUrl = e.validatePresignedUrl, this.blobTransfer = e.blobTransfer, this.fetchImpl = e.fetch, this.paths = e.paths, this.engineIndexPath = e.indexPath ?? e.paths.indexPath, this.rootIdPath = f.join(f.dirname(e.paths.indexPath), tr), this.storeRootIdFence = e.storeRootIdFence ?? !1, this.acceptSameVolumeFilesRootDevRenumber = !0 === e.acceptSameVolumeFilesRootDevRenumber, this.storeBaseSource = e.storeBaseSource, this.filesRootRenumberPlatform = e.filesRootRenumberPlatform ?? process.platform;
        const t = e.guardedPaths ?? [e.paths.tmpDir, e.paths.indexPath, (0, Mt.KD)(e.paths.filesDir), (0, Mt.Zz)(e.paths.filesDir)];
        this.guardedPaths = t.includes(this.rootIdPath) ? t : [...t, this.rootIdPath];
        const i = e.validatePaths;
        this.validatePathsHook = () => {
          if (void 0 !== i) i();else for (const e of this.guardedPaths) e !== this.rootIdPath && (0, bt.rs)(e);
          (0, bt.rs)(this.rootIdPath);
        }, this.onStateChangedCallback = e.onStateChanged, this.onSyncSummaryCallback = e.onSyncSummary, this.onSyncErrorCallback = e.onSyncError, this.onInvalidatedCallback = e.onInvalidated, this.metricsEmitter = e.metricsEmitter, this.pathHashSalt = e.pathHashSalt, this.onWarnCallback = e.onWarn, this.rootPin = e.rootPin, this.storeEvictionContext = e.storeEvictionContext, this.openedAtMs = Date.now(), this.maxFileSizeBytes = e.maxFileSizeBytes, this.blobIdleTimeoutMs = e.blobIdleTimeoutMs, this.blobConnectTimeoutMs = e.blobConnectTimeoutMs, this.passiveRetryIntervalMs = e.passiveRetryIntervalMs, this.mintGate = e.mintGate, this.mintDeniedUntilMs = e.mintDeniedUntilMs, this.skipDeniedMountSync = e.skipDeniedMountSync, this.passiveIndexPollIntervalMs = e.passiveIndexPollIntervalMs, this.pathRefreshMinIntervalMs = e.pathRefreshMinIntervalMs ?? bl.pathRefreshMinIntervalMs, this.multipartUploadThresholdBytes = e.multipartUploadThresholdBytes, this.multipartPartSizeBytes = e.multipartPartSizeBytes, this.multipartPresignWindowSize = e.multipartPresignWindowSize, this.pullPresignWindowSize = e.pullPresignWindowSize, this.listWalkConcurrency = e.listWalkConcurrency, this.multipartCompleteMaxAttempts = e.multipartCompleteMaxAttempts, this.multipartMaxRestarts = e.multipartMaxRestarts, this.multipartMaxConflictRenames = e.multipartMaxConflictRenames, this.multipartMaxExpiryRefreshes = e.multipartMaxExpiryRefreshes, this.pushOrder = e.pushOrder ?? bl.pushOrder, this.abortYieldedPathRounds = !0 === e.abortYieldedPathRounds, this.onPassiveIndexUpdatedCallback = e.onPassiveIndexUpdated, this.onResumeDetectedCallback = e.onResumeDetected, this.syncRoundTimeoutMs = e.syncRoundTimeoutMs ?? bl.syncRoundTimeoutMs, this.syncRoundProgressTimeoutMs = e.syncRoundProgressTimeoutMs ?? bl.syncRoundProgressTimeoutMs, this.syncRoundHardCapMs = e.syncRoundHardCapMs ?? bl.syncRoundHardCapMs, this.syncRoundUnwindTimeoutMs = e.syncRoundUnwindTimeoutMs ?? bl.syncRoundUnwindTimeoutMs, this.lockReleaseFailureThreshold = e.lockReleaseFailureThreshold ?? bl.lockReleaseFailureThreshold, this.indexClosedInvalidatesSession = !0 === e.indexClosedInvalidatesSession, this.lockReleaseFailureStreakThreshold = e.lockReleaseFailureStreakThreshold ?? bl.lockReleaseFailureStreakThreshold, this.lockReleaseFailureStreakPassiveMs = e.lockReleaseFailureStreakPassiveMs ?? bl.lockReleaseFailureStreakPassiveMs, this.orphanMaxAgeMs = e.orphanMaxAgeMs ?? bl.orphanMaxAgeMs, this.resumeGapThresholdMs = e.resumeGapThresholdMs ?? bl.resumeGapThresholdMs, this.resumeDetectionMode = e.resumeDetectionMode ?? bl.resumeDetectionMode, this.syncDebounceMs = e.syncDebounceMs ?? bl.syncDebounceMs, this.idleBackoffFactor = e.idleBackoffFactor ?? bl.idleBackoffFactor, this.syncIdleMaxMs = e.syncIdleMaxMs ?? this.syncDebounceMs, this.syncBackoffBaseMs = e.syncBackoffBaseMs ?? bl.syncBackoffBaseMs, this.syncBackoffMaxMs = e.syncBackoffMaxMs ?? bl.syncBackoffMaxMs, this.pathSyncRequestPollMs = e.pathSyncRequestPollMs ?? 250, this.pathSyncRequestWaitPollMs = e.pathSyncRequestWaitPollMs ?? 50, this.exclusiveMutationClaimPollMs = e.exclusiveMutationClaimPollMs ?? bl.exclusiveMutationClaimPollMs, this.tombstoneFullRefreshRounds = e.tombstoneFullRefreshRounds, this.tombstoneFullRefreshIntervalMs = e.tombstoneFullRefreshIntervalMs, this.tombstonePruneSlackMs = e.tombstonePruneSlackMs, this.remoteVersionEnabled = e.remoteVersionEnabled, this.versionFullListIntervalMs = e.versionFullListIntervalMs, this.versionAuditSampleRate = e.versionAuditSampleRate, this.localStatFastPath = e.localStatFastPath ?? bl.localStatFastPath, this.localStatFastPathAuditRate = e.localStatFastPathAuditRate ?? bl.localStatFastPathAuditRate, this.localStatRacyMarginMs = e.localStatRacyMarginMs ?? bl.localStatRacyMarginMs, this.syncBackoff = dc({
          baseDelayMs: this.syncBackoffBaseMs,
          maxDelayMs: this.syncBackoffMaxMs
        }), this.ownsPeriodicScheduler = void 0 === e.periodicScheduler, this.periodicScheduler = e.periodicScheduler ?? new kr(), this.versionProbe = e.versionProbe;
      }
      get isProjectStore() {
        return this.projectStore;
      }
      promoteToProjectStore() {
        return !this.projectStore && (this.projectStore = !0, !0);
      }
      setRemoteTiming(e) {
        const t = this.syncDebounceMs,
          i = this.idleBackoffFactor,
          s = this.syncIdleMaxMs,
          n = this.resumeGapThresholdMs;
        if (void 0 !== e.syncDebounceMs && (this.syncDebounceMs = e.syncDebounceMs), void 0 !== e.idleBackoffFactor && (this.idleBackoffFactor = e.idleBackoffFactor), void 0 !== e.syncIdleMaxMs && (this.syncIdleMaxMs = e.syncIdleMaxMs), void 0 !== e.syncRoundTimeoutMs && (this.syncRoundTimeoutMs = e.syncRoundTimeoutMs), void 0 !== e.syncRoundProgressTimeoutMs && (this.syncRoundProgressTimeoutMs = e.syncRoundProgressTimeoutMs), void 0 !== e.syncRoundHardCapMs && (this.syncRoundHardCapMs = e.syncRoundHardCapMs), void 0 !== e.resumeGapThresholdMs && (this.resumeGapThresholdMs = e.resumeGapThresholdMs), void 0 !== e.resumeDetectionMode && (this.resumeDetectionMode = e.resumeDetectionMode), void 0 !== e.passiveIndexPollIntervalMs && (this.passiveIndexPollIntervalMs = e.passiveIndexPollIntervalMs, this.isClosing() || this.engine?.setPassiveIndexPollIntervalMs(e.passiveIndexPollIntervalMs)), void 0 !== e.pathRefreshMinIntervalMs && (this.pathRefreshMinIntervalMs = e.pathRefreshMinIntervalMs), void 0 !== e.passiveRetryIntervalMs && (this.passiveRetryIntervalMs = e.passiveRetryIntervalMs, !this.isClosing())) {
          const t = this.mintGate?.remainingMs ?? 0,
            i = Math.max(t, this.denialRemainingMs(), this.failureStreakStretchMs());
          this.engine?.setPassiveRetryIntervalMs(Math.max(e.passiveRetryIntervalMs, i));
        }
        this.resumeGapThresholdMs === n || this.isClosing() || (this.stopResumeDetector(), this.startResumeDetector());
        const r = e.syncBackoffBaseMs ?? this.syncBackoffBaseMs,
          o = e.syncBackoffMaxMs ?? this.syncBackoffMaxMs;
        if (r !== this.syncBackoffBaseMs || o !== this.syncBackoffMaxMs) {
          const e = this.syncBackoff.failures;
          this.syncBackoffBaseMs = r, this.syncBackoffMaxMs = o, this.syncBackoff = dc({
            baseDelayMs: r,
            maxDelayMs: o
          }), this.syncBackoff.restoreFailures(e);
        }
        if ((this.syncDebounceMs !== t || this.idleBackoffFactor !== i || this.syncIdleMaxMs !== s) && this.periodicSyncArmed && ("periodic" === this.pendingScheduleKind || "idle" === this.pendingScheduleKind) && void 0 === this.syncing && !this.isClosing()) {
          const e = this.nextPeriodicDelay();
          this.scheduleSync(e.delayMs, e.kind);
        }
        void 0 !== e.tombstoneFullRefreshRounds && (this.tombstoneFullRefreshRounds = e.tombstoneFullRefreshRounds, this.isClosing() || this.engine?.setTombstoneFullRefreshRounds(e.tombstoneFullRefreshRounds)), void 0 !== e.tombstoneFullRefreshIntervalMs && (this.tombstoneFullRefreshIntervalMs = e.tombstoneFullRefreshIntervalMs, this.isClosing() || this.engine?.setTombstoneFullRefreshIntervalMs(e.tombstoneFullRefreshIntervalMs)), void 0 !== e.tombstonePruneSlackMs && (this.tombstonePruneSlackMs = e.tombstonePruneSlackMs, this.isClosing() || this.engine?.setTombstonePruneSlackMs(e.tombstonePruneSlackMs)), void 0 !== e.remoteVersionEnabled && (this.remoteVersionEnabled = e.remoteVersionEnabled, this.isClosing() || this.engine?.setRemoteVersionEnabled(e.remoteVersionEnabled)), void 0 !== e.acceptSameVolumeFilesRootDevRenumber && (this.acceptSameVolumeFilesRootDevRenumber = e.acceptSameVolumeFilesRootDevRenumber, this.isClosing() || this.engine?.setAcceptSameVolumeFilesRootDevRenumber(Ec({
          configBit: e.acceptSameVolumeFilesRootDevRenumber,
          storeBaseSource: this.storeBaseSource,
          platform: this.filesRootRenumberPlatform
        }))), void 0 !== e.versionFullListIntervalMs && (this.versionFullListIntervalMs = e.versionFullListIntervalMs, this.isClosing() || this.engine?.setVersionFullListIntervalMs(e.versionFullListIntervalMs)), void 0 !== e.versionAuditSampleRate && (this.versionAuditSampleRate = e.versionAuditSampleRate, this.isClosing() || this.engine?.setVersionAuditSampleRate(e.versionAuditSampleRate)), void 0 === e.localStatFastPath && void 0 === e.localStatFastPathAuditRate && void 0 === e.localStatRacyMarginMs || (void 0 !== e.localStatFastPath && (this.localStatFastPath = e.localStatFastPath), void 0 !== e.localStatFastPathAuditRate && (this.localStatFastPathAuditRate = e.localStatFastPathAuditRate), void 0 !== e.localStatRacyMarginMs && (this.localStatRacyMarginMs = e.localStatRacyMarginMs), this.isClosing() || this.engine?.setLocalStatFastPath({
          mode: this.localStatFastPath,
          auditRate: this.localStatFastPathAuditRate,
          racyMarginMs: this.localStatRacyMarginMs
        })), void 0 !== e.pathSyncRequestWaitPollMs && (this.pathSyncRequestWaitPollMs = e.pathSyncRequestWaitPollMs), void 0 !== e.pathSyncRequestPollMs && e.pathSyncRequestPollMs !== this.pathSyncRequestPollMs && (this.pathSyncRequestPollMs = e.pathSyncRequestPollMs, "running" !== this.engine?.getState() || this.isClosing() || (this.stopPathSyncRequestPolling(), this.startPathSyncRequestPolling())), void 0 !== e.exclusiveMutationClaimPollMs && e.exclusiveMutationClaimPollMs !== this.exclusiveMutationClaimPollMs && (this.exclusiveMutationClaimPollMs = e.exclusiveMutationClaimPollMs, "running" !== this.engine?.getState() || this.isClosing() || (this.stopExclusiveMutationClaimPolling(), this.startExclusiveMutationClaimPolling()));
      }
      get lastSyncSummary() {
        return this.lastSummary;
      }
      isClosed() {
        return "closed" === this.lifecycle;
      }
      isClosing() {
        return "open" !== this.lifecycle;
      }
      getEngineState() {
        return this.engine?.getState();
      }
      acceptsSameVolumeFilesRootDevRenumber() {
        return this.engine?.acceptsSameVolumeFilesRootDevRenumber() ?? !1;
      }
      getResolvedStoreId() {
        return this.client.getResolvedStoreId?.({
          agentId: this.key
        });
      }
      async awaitTeardown() {
        void 0 !== this.teardownPromise && (await this.teardownPromise);
      }
      getSyncState() {
        return this.mirrorSyncState;
      }
      markMirror(e) {
        "synced" !== this.mirrorSyncState && (this.mirrorSyncState = e, "sync-failed" === e && (this.mirrorSyncFailedAtMs = Date.now())), this.releaseInitialRoundWaiters();
      }
      markMirrorFromSharedIndex() {
        const e = this.index,
          t = void 0 === e ? void 0 : _c(e.getMeta(Gi)) ?? _c(e.getMeta(Hi)),
          i = this.mirrorSyncFailedAtMs;
        void 0 !== t && ("sync-failed" !== this.mirrorSyncState || void 0 === i || t > i) ? this.markMirror("synced") : this.releaseInitialRoundWaiters();
      }
      async awaitInitialRound() {
        "opening" === this.getSyncState() && (await this.initialRoundWaitersReleased);
      }
      async awaitOpenSettlement(e) {
        const t = e ? this.syncing : void 0;
        if (void 0 !== t) {
          const e = this.activeRoundAbandoned;
          await (void 0 !== e ? Promise.race([t, e]) : t);
        }
        await this.awaitTeardown();
      }
      async forceSync() {
        if (!this.isClosing()) {
          if ("running" !== this.engine?.getState() && this.failureStreakStretchMs() > 0) {
            this.passiveCatchUpSuppressions += 1;
            try {
              await this.recontendForLock();
            } finally {
              this.passiveCatchUpSuppressions -= 1;
            }
          }
          if ("running" === this.engine?.getState()) return this.clearSyncTimer(), this.resetIdleStreak(), await this.runSync({
            kind: "explicit",
            schedule: "explicit"
          });
        }
      }
      async syncPath(e, t) {
        return await this.syncPaths([e], t);
      }
      async syncPaths(e, t) {
        if (this.isClosing()) return;
        const i = this.engine;
        if (void 0 === i) return;
        const s = i.getState();
        if ("running" === s) {
          if (this.skipDeniedSyncRound()) return;
          if (!this.guardedPathsSafe({
            invalidateOnFailure: !0
          })) return;
          this.keepPathLaneOffIdleStreak();
          try {
            const t = await i.syncPaths(e);
            return this.emitSyncMetrics(t, "explicit"), t;
          } catch (e) {
            return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), void this.invalidateClosedIndex(e);
          }
        }
        return "passive" === s ? await this.awaitLockHolderPathSync(e, t) : void 0;
      }
      async pullPaths(e, t) {
        if (this.isClosing()) return {
          kind: "unavailable"
        };
        const i = this.engine;
        if (void 0 === i) return {
          kind: "unavailable"
        };
        const s = i.getState();
        if ("passive" === s) return {
          kind: "holder-owns-fetch"
        };
        if ("running" !== s) return {
          kind: "unavailable"
        };
        if (this.skipDeniedSyncRound()) return {
          kind: "unavailable"
        };
        if (!this.guardedPathsSafe({
          invalidateOnFailure: !0
        })) return {
          kind: "failed"
        };
        this.keepPathLaneOffIdleStreak();
        try {
          const s = await i.pullPaths(e, {
            lane: t?.lane
          });
          return this.emitSyncMetrics(s, "explicit"), vr(s, i.getState());
        } catch (e) {
          return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), this.invalidateClosedIndex(e), {
            kind: "failed"
          };
        }
      }
      async refreshPaths(e) {
        if (this.isClosing()) return {
          kind: "unavailable"
        };
        const t = this.engine;
        if (void 0 === t) return {
          kind: "unavailable"
        };
        if (this.pathRefreshMinIntervalMs > 0 && void 0 !== this.lastPathRefreshAdmittedAtMs) {
          const e = Rr() - this.lastPathRefreshAdmittedAtMs;
          if (e < this.pathRefreshMinIntervalMs) return {
            kind: "throttled",
            retryAfterMs: this.pathRefreshMinIntervalMs - e
          };
        }
        const i = t.getState();
        if ("passive" === i) return this.lastPathRefreshAdmittedAtMs = Rr(), await this.leaveRefreshToHolder(e);
        if ("running" !== i) return {
          kind: "unavailable"
        };
        if (this.skipDeniedSyncRound()) return {
          kind: "unavailable"
        };
        if (!this.guardedPathsSafe({
          invalidateOnFailure: !0
        })) return {
          kind: "failed"
        };
        this.lastPathRefreshAdmittedAtMs = Rr();
        try {
          const i = await t.syncPaths(e, {
            lane: "path-yield"
          });
          this.emitSyncMetrics(i, "explicit");
          const s = this.pathsWithoutUnjournaledLocalDeletion(e);
          if (0 === s.length) return {
            kind: "ran",
            pushed: i.filesPushed,
            pulled: 0,
            listingComplete: !0,
            errors: i.errors.length
          };
          const n = await t.pullPaths(s, {
            lane: "path-yield"
          });
          this.emitSyncMetrics(n, "explicit");
          return "ran" !== vr(n, t.getState()).kind ? await this.leaveRefreshToHolder(e) : {
            kind: "ran",
            pushed: i.filesPushed,
            pulled: n.filesPulled,
            listingComplete: n.listingComplete,
            errors: i.errors.length + n.errors.length
          };
        } catch (e) {
          return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), this.invalidateClosedIndex(e), {
            kind: "failed"
          };
        }
      }
      async leaveRefreshToHolder(e) {
        const t = [];
        for (const i of e) (await this.hasUnsyncedLocalBytes(i)) && t.push(i);
        return {
          kind: "holder-owns-fetch",
          pushRequested: t.length > 0 && void 0 !== (await wn({
            filesDir: this.filesDir,
            relPaths: t,
            kind: "push"
          })),
          pullRequested: void 0 !== (await wn({
            filesDir: this.filesDir,
            relPaths: e,
            kind: "pull"
          }))
        };
      }
      statMirrorPath(e) {
        try {
          const t = v(e);
          return {
            canonical: t,
            stat: I({
              base: this.filesDir,
              relPath: t
            })
          };
        } catch {
          return;
        }
      }
      async hasUnsyncedLocalBytes(e) {
        const t = this.statMirrorPath(e);
        if (void 0 === t || "file" !== t.stat.kind) return !1;
        const i = this.getIndexEntry(t.canonical);
        if ("miss" === i.kind) return !0;
        if ("hit" !== i.kind) return !1;
        if (i.entry.size !== t.stat.entry.size) return !0;
        try {
          const {
            sha: e
          } = await wa({
            absPath: t.stat.entry.absPath,
            maxBytes: this.maxFileSizeBytes ?? mo,
            expectedDev: t.stat.entry.dev,
            expectedIno: t.stat.entry.ino
          });
          return e !== i.entry.lastSyncedSha;
        } catch {
          return !1;
        }
      }
      pathsWithoutUnjournaledLocalDeletion(e) {
        return "readOnly" === this.syncMode ? e : e.filter(e => !this.hasUnjournaledLocalDeletion(e));
      }
      hasUnjournaledLocalDeletion(e) {
        const t = this.statMirrorPath(e);
        if (void 0 === t || "absent" !== t.stat.kind) return !1;
        const i = this.getIndexEntry(t.canonical);
        return "hit" === i.kind && "tombstoned" !== i.entry.state && void 0 !== i.entry.lastSeenEtag && i.entry.lastSeenEtag.length > 0;
      }
      getIndexEntry(e) {
        const t = this.index;
        if (void 0 === t) return {
          kind: "unavailable"
        };
        if (t.isClosed()) return this.emitIndexLookupClosed(), {
          kind: "unavailable",
          reason: "index_closed"
        };
        if (this.isClosing()) return {
          kind: "unavailable"
        };
        try {
          const i = t.getFile(v(e));
          return void 0 === i ? {
            kind: "miss"
          } : {
            kind: "hit",
            entry: i
          };
        } catch (e) {
          return Vr(e) ? (this.emitIndexLookupClosed(), {
            kind: "unavailable",
            reason: "index_closed"
          }) : {
            kind: "unavailable"
          };
        }
      }
      setConversationActivity(e) {
        this.isClosing() || this.conversationActivity === e || (this.conversationActivity = e, this.emitSessionState(), "idle" !== e ? "running" === this.engine?.getState() && this.wake() : "backoff" !== this.pendingScheduleKind && this.clearSyncTimer());
      }
      wake() {
        this.isClosing() || (this.clearSyncTimer(), this.resetIdleStreak(), this.runSync({
          schedule: "explicit"
        }));
      }
      setPeriodicScheduler(e) {
        if (e === this.periodicScheduler) return;
        const t = this.periodicDueAtMs,
          i = this.periodicSyncArmed,
          s = this.exclusiveMutationClaimDueAtMs,
          n = this.exclusiveMutationClaimArmed;
        if (this.engine?.setPeriodicScheduler(e), this.ownsPeriodicScheduler ? (this.periodicScheduler.dispose(), this.ownsPeriodicScheduler = !1) : (this.periodicScheduler.cancel(this.periodicSyncHandle), this.periodicScheduler.cancel(this.exclusiveMutationClaimHandle)), this.periodicScheduler = e, !i || void 0 === t || this.isClosing() ? (this.periodicSyncArmed = !1, this.periodicDueAtMs = void 0) : (this.periodicSyncArmed = !0, this.periodicScheduler.schedule(this.periodicSyncHandle, t, this.onPeriodicSyncDue, this)), !n || void 0 === s || this.isClosing()) return this.exclusiveMutationClaimArmed = !1, void (this.exclusiveMutationClaimDueAtMs = void 0);
        this.exclusiveMutationClaimArmed = !0, this.periodicScheduler.schedule(this.exclusiveMutationClaimHandle, s, this.onExclusiveMutationClaimDue, this);
      }
      async recontendForLock() {
        this.isClosing() || "passive" !== this.engine?.getState() || (await this.engine.unpause());
      }
      holdPeriodicSync(e) {
        this.periodicSyncHeld !== e && (this.periodicSyncHeld = e, e ? "periodic" !== this.pendingScheduleKind && "idle" !== this.pendingScheduleKind || this.clearSyncTimer() : this.isClosing() || void 0 !== this.syncing || this.syncScheduleArmed() || this.versionProbeInFlight || this.scheduleSync());
      }
      async park() {
        this.isClosing() || (this.clearSyncTimer(), await this.engine?.pause(), this.clearSyncTimer());
      }
      async unpark() {
        const e = this.engine;
        this.isClosing() || void 0 === e || "paused" !== e.getState() || (await e.unpause(), await this.awaitOpenSettlement(!0));
      }
      async close(e) {
        await this.beginTeardown({
          kind: "close",
          options: e
        });
      }
      async initialize() {
        this.assertPathsSafe();
        const e = this.openIndex(this.paths.indexPath);
        this.index = e;
        const t = dr(this.rootIdPath);
        let i;
        try {
          if (void 0 === t) this.onEngineWarn("agent store root id unavailable; deletion fence disabled", void 0);else {
            const i = e.bindRootId(t);
            this.boundRootId = t, "rebound" === i && this.onEngineWarn(`agent store root id rebound to ${this.boundRootId}; scan deletion disarmed until a clean round`, void 0);
          }
          i = new Fo({
            agentId: this.key,
            filesDir: this.paths.filesDir,
            tmpDir: this.paths.tmpDir,
            client: this.client,
            index: e,
            queues: this.queues,
            syncMode: this.syncMode,
            pinStoreIdentity: this.pinStoreIdentity,
            onFilesKeptAside: this.onFilesKeptAside,
            teamProjectsNeverOn: this.teamProjectsNeverOn,
            validatePresignedUrl: this.validatePresignedUrl,
            blobTransfer: this.blobTransfer,
            fetch: this.fetchImpl,
            lockProvider: this.lockProvider,
            ...(void 0 !== this.boundRootId ? {
              rootIdFence: {
                rootIdPath: this.rootIdPath,
                expected: this.boundRootId,
                enabled: this.storeRootIdFence
              }
            } : {}),
            initialState: "paused",
            indexPath: this.engineIndexPath,
            maxFileSizeBytes: this.maxFileSizeBytes,
            blobIdleTimeoutMs: this.blobIdleTimeoutMs,
            blobConnectTimeoutMs: this.blobConnectTimeoutMs,
            resumeLockCallTimeoutMs: this.unwindHardCapMs(),
            shouldRelinquishLockLost: () => !this.isClosing(),
            passiveRetryIntervalMs: this.passiveRetryIntervalMs,
            passiveIndexPollIntervalMs: this.passiveIndexPollIntervalMs,
            periodicScheduler: this.periodicScheduler,
            periodicSchedulerGroup: this,
            multipartUploadThresholdBytes: this.multipartUploadThresholdBytes,
            multipartPartSizeBytes: this.multipartPartSizeBytes,
            multipartPresignWindowSize: this.multipartPresignWindowSize,
            pullPresignWindowSize: this.pullPresignWindowSize,
            listWalkConcurrency: this.listWalkConcurrency,
            multipartCompleteMaxAttempts: this.multipartCompleteMaxAttempts,
            multipartMaxRestarts: this.multipartMaxRestarts,
            multipartMaxConflictRenames: this.multipartMaxConflictRenames,
            multipartMaxExpiryRefreshes: this.multipartMaxExpiryRefreshes,
            pushOrder: this.pushOrder,
            abortYieldedPathRounds: this.abortYieldedPathRounds,
            onPassiveIndexUpdated: e => {
              this.markMirrorFromSharedIndex(), lc(this.onPassiveIndexUpdatedCallback, e);
            },
            onStateChanged: e => this.onEngineStateChanged(e),
            onRoundBodyStarted: e => {
              this.noteRoundBodyStarted(e);
            },
            onRoundProgress: () => {
              const e = this.roundBodyStarted;
              void 0 !== e && e.generation === this.roundGeneration && (this.roundProgress = {
                at: Rr(),
                wallAt: Date.now(),
                generation: e.generation
              });
            },
            onWarn: (e, t) => this.onEngineWarn(e, t),
            tombstoneFullRefreshRounds: this.tombstoneFullRefreshRounds,
            tombstoneFullRefreshIntervalMs: this.tombstoneFullRefreshIntervalMs,
            tombstonePruneSlackMs: this.tombstonePruneSlackMs,
            localStatFastPath: this.localStatFastPath,
            localStatFastPathAuditRate: this.localStatFastPathAuditRate,
            localStatRacyMarginMs: this.localStatRacyMarginMs,
            onStatFastPath: e => {
              this.metricsEmitter?.recordStatFastPath?.({
                agentId: this.key,
                result: e
              });
            },
            onMultipartAbandoned: e => {
              this.metricsEmitter?.recordMultipartAbandoned?.({
                agentId: this.key,
                ...e
              });
            },
            remoteVersionEnabled: this.remoteVersionEnabled,
            acceptSameVolumeFilesRootDevRenumber: Ec({
              configBit: this.acceptSameVolumeFilesRootDevRenumber,
              storeBaseSource: this.storeBaseSource,
              platform: this.filesRootRenumberPlatform
            }),
            versionFullListIntervalMs: this.versionFullListIntervalMs,
            versionAuditSampleRate: this.versionAuditSampleRate
          }), this.engine = i, await i.unpause(), this.abandonRequested && this.markLockUnhealthy(), this.startResumeDetector();
        } catch (t) {
          throw await this.disposeConstructedResources(i, e), t;
        }
      }
      startResumeDetector() {
        this.resumeGapThresholdMs <= 0 || void 0 !== this.resumeTimer || (this.lastResumeWallMs = Date.now(), this.lastResumeMonoMs = performance.now(), this.resumeTimer = setInterval(() => {
          const e = Date.now(),
            t = performance.now(),
            i = e - this.lastResumeWallMs,
            s = t - this.lastResumeMonoMs;
          this.lastResumeWallMs = e, this.lastResumeMonoMs = t;
          const n = i - s,
            r = i - hc,
            o = "timer_lateness" === this.resumeDetectionMode ? Math.max(n, r) : n;
          o <= this.resumeGapThresholdMs || this.isClosing() || (void 0 === this.resumeHandling ? this.resumeHandling = this.drainResumeRecovery(o).finally(() => {
            this.resumeHandling = void 0;
          }) : this.pendingResumeGapMs = Math.max(this.pendingResumeGapMs ?? 0, o));
        }, hc), this.resumeTimer.unref?.());
      }
      stopResumeDetector() {
        void 0 !== this.resumeTimer && (clearInterval(this.resumeTimer), this.resumeTimer = void 0);
      }
      async drainResumeRecovery(e) {
        let t = e;
        for (; void 0 !== t && !this.isClosing();) {
          const e = t;
          this.pendingResumeGapMs = void 0, await this.handleResume(e), t = this.pendingResumeGapMs;
        }
      }
      async handleResume(e) {
        if (!this.isClosing()) {
          this.onEngineWarn(`resume detected after ~${Math.round(e)}ms wall-clock gap`, void 0), this.emitResumeDetected(e), this.consecutiveTimeoutFailures = 0, this.consecutiveRoundFailures = 0, this.reconcileFailureStreakAfterResume(), this.resumeRecoveryInProgress = !0;
          try {
            const e = await this.drainRoundsForResume();
            if (this.isClosing()) return;
            if (e) this.pendingRelinquishCause = "resume_abandon", await gc(this.relinquishEngineLock(), this.unwindHardCapMs());else {
              const e = this.engine;
              void 0 !== e && (await gc(e.revalidateLockOwnership().catch(() => {}), this.unwindHardCapMs()));
            }
            if (this.isClosing()) return;
            const t = this.engine;
            "passive" !== t?.getState() || t.hasAbandonedInFlightRounds() || (await gc(t.unpause().catch(() => {}), this.unwindHardCapMs())), this.wake();
          } finally {
            this.resumeRecoveryInProgress = !1;
          }
        }
      }
      async drainRoundsForResume() {
        let e = !1,
          t = !1,
          i = 0;
        for (; !this.isClosing() && void 0 !== this.syncing;) {
          if (i >= Cc.RESUME_DRAIN_MAX_LAPS) return this.unstickAbandonedRoundWaiters({
            unjamChain: !0
          }), this.resumeBackoffResetPending = !1, this.activeRoundResumeRecoveryPending = !1, this.syncBackoff.recordSuccess(), !0;
          i += 1, e = !0, this.activeRoundResumeRecoveryPending = !0, this.abortActiveRound("host resumed from suspend"), this.engine?.abortActiveRound(new Ao({
            code: "round_aborted",
            message: "host resumed from suspend"
          })), this.resumeBackoffResetPending = !0;
          const s = await gc(this.syncing, this.unwindHardCapMs());
          if (this.isClosing()) return this.resumeBackoffResetPending = !1, this.unstickAbandonedRoundWaiters({
            unjamChain: "timeout" === s
          }), "timeout" === s || t;
          "timeout" === s && (this.unstickAbandonedRoundWaiters({
            unjamChain: !0
          }), this.resumeBackoffResetPending = !1, this.activeRoundResumeRecoveryPending = !1, this.syncBackoff.recordSuccess(), t = !0);
        }
        return this.isClosing() ? t : e ? (this.engine?.abortActiveRound(new Ao({
          code: "round_aborted",
          message: "host resumed from suspend"
        })), (await this.recoverWedgedScopedRound()) && (t = !0), t) : (this.engine?.abortActiveRound(new Ao({
          code: "round_aborted",
          message: "host resumed from suspend"
        })), (await this.recoverWedgedScopedRound()) && (t = !0), this.isClosing() || this.syncBackoff.recordSuccess(), t);
      }
      async recoverWedgedScopedRound() {
        const e = this.engine;
        if (void 0 === e) return !1;
        if (this.isClosing()) return !!e.hasLiveRoundWork() && (e.releaseWedgedRoundChain(), this.markLockUnhealthy(), !0);
        return "settled" !== (await gc(e.awaitInFlightRoundsSettled(), this.unwindHardCapMs())) && (e.releaseWedgedRoundChain(), this.markLockUnhealthy(), this.noteOrphanedRound(e), !0);
      }
      resumeRecoveryTeardownBudgetMs() {
        return this.unwindHardCapMs() * (Cc.RESUME_DRAIN_MAX_LAPS + 1);
      }
      async beginTeardown(e) {
        if ("closed" !== this.lifecycle) {
          if (void 0 !== this.teardownPromise) return "invalidate" === e.kind && void 0 !== e.reason && lc(this.onInvalidatedCallback, e.reason), await this.teardownPromise;
          this.lifecycle = "closing", this.releaseInitialRoundWaiters(), this.engine?.markClosing(), e.options.flush && this.engine?.markCloseFlushPending(), this.teardownPromise = this.teardownInternal(e.options), "invalidate" === e.kind && void 0 !== e.reason && lc(this.onInvalidatedCallback, e.reason);
          try {
            await this.teardownPromise;
          } finally {
            this.lifecycle = "closed";
          }
        }
      }