static async open(e) {
          const t = new ju(e);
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
          }, this.key = e.key, this.projectStore = e.isProjectStore ?? !1, this.filesDir = e.paths.filesDir, this.client = e.client, this.openIndex = e.openIndex, this.lockProvider = e.lockProvider, this.lockOwnerId = e.lockOwnerId, this.queues = e.queues, this.syncMode = e.syncMode ?? "readWrite", this.pinStoreIdentity = e.pinStoreIdentity, this.onFilesKeptAside = e.onFilesKeptAside, this.teamProjectsNeverOn = e.teamProjectsNeverOn, this.validatePresignedUrl = e.validatePresignedUrl, this.blobTransfer = e.blobTransfer, this.fetchImpl = e.fetch, this.paths = e.paths, this.engineIndexPath = e.indexPath ?? e.paths.indexPath, this.rootIdPath = h.join(h.dirname(e.paths.indexPath), fo), this.storeRootIdFence = e.storeRootIdFence ?? !1, this.acceptSameVolumeFilesRootDevRenumber = !0 === e.acceptSameVolumeFilesRootDevRenumber, this.storeBaseSource = e.storeBaseSource, this.filesRootRenumberPlatform = e.filesRootRenumberPlatform ?? process.platform;
          const t = e.guardedPaths ?? [e.paths.tmpDir, e.paths.indexPath, (0, Pt.KD)(e.paths.filesDir), (0, Pt.Zz)(e.paths.filesDir)];
          this.guardedPaths = t.includes(this.rootIdPath) ? t : [...t, this.rootIdPath];
          const r = e.validatePaths;
          this.validatePathsHook = () => {
            if (void 0 !== r) r();else for (const e of this.guardedPaths) e !== this.rootIdPath && (0, Jt.rs)(e);
            (0, Jt.rs)(this.rootIdPath);
          }, this.onStateChangedCallback = e.onStateChanged, this.onSyncSummaryCallback = e.onSyncSummary, this.onSyncErrorCallback = e.onSyncError, this.onInvalidatedCallback = e.onInvalidated, this.metricsEmitter = e.metricsEmitter, this.pathHashSalt = e.pathHashSalt, this.onWarnCallback = e.onWarn, this.rootPin = e.rootPin, this.storeEvictionContext = e.storeEvictionContext, this.openedAtMs = Date.now(), this.maxFileSizeBytes = e.maxFileSizeBytes, this.blobIdleTimeoutMs = e.blobIdleTimeoutMs, this.blobConnectTimeoutMs = e.blobConnectTimeoutMs, this.passiveRetryIntervalMs = e.passiveRetryIntervalMs, this.mintGate = e.mintGate, this.mintDeniedUntilMs = e.mintDeniedUntilMs, this.skipDeniedMountSync = e.skipDeniedMountSync, this.passiveIndexPollIntervalMs = e.passiveIndexPollIntervalMs, this.pathRefreshMinIntervalMs = e.pathRefreshMinIntervalMs ?? ql.pathRefreshMinIntervalMs, this.multipartUploadThresholdBytes = e.multipartUploadThresholdBytes, this.multipartPartSizeBytes = e.multipartPartSizeBytes, this.multipartPresignWindowSize = e.multipartPresignWindowSize, this.pullPresignWindowSize = e.pullPresignWindowSize, this.listWalkConcurrency = e.listWalkConcurrency, this.multipartCompleteMaxAttempts = e.multipartCompleteMaxAttempts, this.multipartMaxRestarts = e.multipartMaxRestarts, this.multipartMaxConflictRenames = e.multipartMaxConflictRenames, this.multipartMaxExpiryRefreshes = e.multipartMaxExpiryRefreshes, this.pushOrder = e.pushOrder ?? ql.pushOrder, this.abortYieldedPathRounds = !0 === e.abortYieldedPathRounds, this.onPassiveIndexUpdatedCallback = e.onPassiveIndexUpdated, this.onResumeDetectedCallback = e.onResumeDetected, this.syncRoundTimeoutMs = e.syncRoundTimeoutMs ?? ql.syncRoundTimeoutMs, this.syncRoundProgressTimeoutMs = e.syncRoundProgressTimeoutMs ?? ql.syncRoundProgressTimeoutMs, this.syncRoundHardCapMs = e.syncRoundHardCapMs ?? ql.syncRoundHardCapMs, this.syncRoundUnwindTimeoutMs = e.syncRoundUnwindTimeoutMs ?? ql.syncRoundUnwindTimeoutMs, this.lockReleaseFailureThreshold = e.lockReleaseFailureThreshold ?? ql.lockReleaseFailureThreshold, this.indexClosedInvalidatesSession = !0 === e.indexClosedInvalidatesSession, this.lockReleaseFailureStreakThreshold = e.lockReleaseFailureStreakThreshold ?? ql.lockReleaseFailureStreakThreshold, this.lockReleaseFailureStreakPassiveMs = e.lockReleaseFailureStreakPassiveMs ?? ql.lockReleaseFailureStreakPassiveMs, this.orphanMaxAgeMs = e.orphanMaxAgeMs ?? ql.orphanMaxAgeMs, this.resumeGapThresholdMs = e.resumeGapThresholdMs ?? ql.resumeGapThresholdMs, this.resumeDetectionMode = e.resumeDetectionMode ?? ql.resumeDetectionMode, this.syncDebounceMs = e.syncDebounceMs ?? ql.syncDebounceMs, this.idleBackoffFactor = e.idleBackoffFactor ?? ql.idleBackoffFactor, this.syncIdleMaxMs = e.syncIdleMaxMs ?? this.syncDebounceMs, this.syncBackoffBaseMs = e.syncBackoffBaseMs ?? ql.syncBackoffBaseMs, this.syncBackoffMaxMs = e.syncBackoffMaxMs ?? ql.syncBackoffMaxMs, this.pathSyncRequestPollMs = e.pathSyncRequestPollMs ?? 250, this.pathSyncRequestWaitPollMs = e.pathSyncRequestWaitPollMs ?? 50, this.exclusiveMutationClaimPollMs = e.exclusiveMutationClaimPollMs ?? ql.exclusiveMutationClaimPollMs, this.tombstoneFullRefreshRounds = e.tombstoneFullRefreshRounds, this.tombstoneFullRefreshIntervalMs = e.tombstoneFullRefreshIntervalMs, this.tombstonePruneSlackMs = e.tombstonePruneSlackMs, this.remoteVersionEnabled = e.remoteVersionEnabled, this.versionFullListIntervalMs = e.versionFullListIntervalMs, this.versionAuditSampleRate = e.versionAuditSampleRate, this.localStatFastPath = e.localStatFastPath ?? ql.localStatFastPath, this.localStatFastPathAuditRate = e.localStatFastPathAuditRate ?? ql.localStatFastPathAuditRate, this.localStatRacyMarginMs = e.localStatRacyMarginMs ?? ql.localStatRacyMarginMs, this.syncBackoff = Su({
            baseDelayMs: this.syncBackoffBaseMs,
            maxDelayMs: this.syncBackoffMaxMs
          }), this.ownsPeriodicScheduler = void 0 === e.periodicScheduler, this.periodicScheduler = e.periodicScheduler ?? new Uo(), this.versionProbe = e.versionProbe;
        }
        get isProjectStore() {
          return this.projectStore;
        }
        promoteToProjectStore() {
          return !this.projectStore && (this.projectStore = !0, !0);
        }
        setRemoteTiming(e) {
          const t = this.syncDebounceMs,
            r = this.idleBackoffFactor,
            n = this.syncIdleMaxMs,
            s = this.resumeGapThresholdMs;
          if (void 0 !== e.syncDebounceMs && (this.syncDebounceMs = e.syncDebounceMs), void 0 !== e.idleBackoffFactor && (this.idleBackoffFactor = e.idleBackoffFactor), void 0 !== e.syncIdleMaxMs && (this.syncIdleMaxMs = e.syncIdleMaxMs), void 0 !== e.syncRoundTimeoutMs && (this.syncRoundTimeoutMs = e.syncRoundTimeoutMs), void 0 !== e.syncRoundProgressTimeoutMs && (this.syncRoundProgressTimeoutMs = e.syncRoundProgressTimeoutMs), void 0 !== e.syncRoundHardCapMs && (this.syncRoundHardCapMs = e.syncRoundHardCapMs), void 0 !== e.resumeGapThresholdMs && (this.resumeGapThresholdMs = e.resumeGapThresholdMs), void 0 !== e.resumeDetectionMode && (this.resumeDetectionMode = e.resumeDetectionMode), void 0 !== e.passiveIndexPollIntervalMs && (this.passiveIndexPollIntervalMs = e.passiveIndexPollIntervalMs, this.isClosing() || this.engine?.setPassiveIndexPollIntervalMs(e.passiveIndexPollIntervalMs)), void 0 !== e.pathRefreshMinIntervalMs && (this.pathRefreshMinIntervalMs = e.pathRefreshMinIntervalMs), void 0 !== e.passiveRetryIntervalMs && (this.passiveRetryIntervalMs = e.passiveRetryIntervalMs, !this.isClosing())) {
            const t = this.mintGate?.remainingMs ?? 0,
              r = Math.max(t, this.denialRemainingMs(), this.failureStreakStretchMs());
            this.engine?.setPassiveRetryIntervalMs(Math.max(e.passiveRetryIntervalMs, r));
          }
          this.resumeGapThresholdMs === s || this.isClosing() || (this.stopResumeDetector(), this.startResumeDetector());
          const o = e.syncBackoffBaseMs ?? this.syncBackoffBaseMs,
            i = e.syncBackoffMaxMs ?? this.syncBackoffMaxMs;
          if (o !== this.syncBackoffBaseMs || i !== this.syncBackoffMaxMs) {
            const e = this.syncBackoff.failures;
            this.syncBackoffBaseMs = o, this.syncBackoffMaxMs = i, this.syncBackoff = Su({
              baseDelayMs: o,
              maxDelayMs: i
            }), this.syncBackoff.restoreFailures(e);
          }
          if ((this.syncDebounceMs !== t || this.idleBackoffFactor !== r || this.syncIdleMaxMs !== n) && this.periodicSyncArmed && ("periodic" === this.pendingScheduleKind || "idle" === this.pendingScheduleKind) && void 0 === this.syncing && !this.isClosing()) {
            const e = this.nextPeriodicDelay();
            this.scheduleSync(e.delayMs, e.kind);
          }
          void 0 !== e.tombstoneFullRefreshRounds && (this.tombstoneFullRefreshRounds = e.tombstoneFullRefreshRounds, this.isClosing() || this.engine?.setTombstoneFullRefreshRounds(e.tombstoneFullRefreshRounds)), void 0 !== e.tombstoneFullRefreshIntervalMs && (this.tombstoneFullRefreshIntervalMs = e.tombstoneFullRefreshIntervalMs, this.isClosing() || this.engine?.setTombstoneFullRefreshIntervalMs(e.tombstoneFullRefreshIntervalMs)), void 0 !== e.tombstonePruneSlackMs && (this.tombstonePruneSlackMs = e.tombstonePruneSlackMs, this.isClosing() || this.engine?.setTombstonePruneSlackMs(e.tombstonePruneSlackMs)), void 0 !== e.remoteVersionEnabled && (this.remoteVersionEnabled = e.remoteVersionEnabled, this.isClosing() || this.engine?.setRemoteVersionEnabled(e.remoteVersionEnabled)), void 0 !== e.acceptSameVolumeFilesRootDevRenumber && (this.acceptSameVolumeFilesRootDevRenumber = e.acceptSameVolumeFilesRootDevRenumber, this.isClosing() || this.engine?.setAcceptSameVolumeFilesRootDevRenumber($u({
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
            t = void 0 === e ? void 0 : Lu(e.getMeta(nn)) ?? Lu(e.getMeta(rn)),
            r = this.mirrorSyncFailedAtMs;
          void 0 !== t && ("sync-failed" !== this.mirrorSyncState || void 0 === r || t > r) ? this.markMirror("synced") : this.releaseInitialRoundWaiters();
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
          const r = this.engine;
          if (void 0 === r) return;
          const n = r.getState();
          if ("running" === n) {
            if (this.skipDeniedSyncRound()) return;
            if (!this.guardedPathsSafe({
              invalidateOnFailure: !0
            })) return;
            this.keepPathLaneOffIdleStreak();
            try {
              const t = await r.syncPaths(e);
              return this.emitSyncMetrics(t, "explicit"), t;
            } catch (e) {
              return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), void this.invalidateClosedIndex(e);
            }
          }
          return "passive" === n ? await this.awaitLockHolderPathSync(e, t) : void 0;
        }
        async pullPaths(e, t) {
          if (this.isClosing()) return {
            kind: "unavailable"
          };
          const r = this.engine;
          if (void 0 === r) return {
            kind: "unavailable"
          };
          const n = r.getState();
          if ("passive" === n) return {
            kind: "holder-owns-fetch"
          };
          if ("running" !== n) return {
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
            const n = await r.pullPaths(e, {
              lane: t?.lane
            });
            return this.emitSyncMetrics(n, "explicit"), Mo(n, r.getState());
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
            const e = Fo() - this.lastPathRefreshAdmittedAtMs;
            if (e < this.pathRefreshMinIntervalMs) return {
              kind: "throttled",
              retryAfterMs: this.pathRefreshMinIntervalMs - e
            };
          }
          const r = t.getState();
          if ("passive" === r) return this.lastPathRefreshAdmittedAtMs = Fo(), await this.leaveRefreshToHolder(e);
          if ("running" !== r) return {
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
          this.lastPathRefreshAdmittedAtMs = Fo();
          try {
            const r = await t.syncPaths(e, {
              lane: "path-yield"
            });
            this.emitSyncMetrics(r, "explicit");
            const n = this.pathsWithoutUnjournaledLocalDeletion(e);
            if (0 === n.length) return {
              kind: "ran",
              pushed: r.filesPushed,
              pulled: 0,
              listingComplete: !0,
              errors: r.errors.length
            };
            const s = await t.pullPaths(n, {
              lane: "path-yield"
            });
            this.emitSyncMetrics(s, "explicit");
            return "ran" !== Mo(s, t.getState()).kind ? await this.leaveRefreshToHolder(e) : {
              kind: "ran",
              pushed: r.filesPushed,
              pulled: s.filesPulled,
              listingComplete: s.listingComplete,
              errors: r.errors.length + s.errors.length
            };
          } catch (e) {
            return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), this.invalidateClosedIndex(e), {
              kind: "failed"
            };
          }
        }
        async leaveRefreshToHolder(e) {
          const t = [];
          for (const r of e) (await this.hasUnsyncedLocalBytes(r)) && t.push(r);
          return {
            kind: "holder-owns-fetch",
            pushRequested: t.length > 0 && void 0 !== (await Os({
              filesDir: this.filesDir,
              relPaths: t,
              kind: "push"
            })),
            pullRequested: void 0 !== (await Os({
              filesDir: this.filesDir,
              relPaths: e,
              kind: "pull"
            }))
          };
        }
        statMirrorPath(e) {
          try {
            const t = w(e);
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
          const r = this.getIndexEntry(t.canonical);
          if ("miss" === r.kind) return !0;
          if ("hit" !== r.kind) return !1;
          if (r.entry.size !== t.stat.entry.size) return !0;
          try {
            const {
              sha: e
            } = await Ba({
              absPath: t.stat.entry.absPath,
              maxBytes: this.maxFileSizeBytes ?? Ti,
              expectedDev: t.stat.entry.dev,
              expectedIno: t.stat.entry.ino
            });
            return e !== r.entry.lastSyncedSha;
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
          const r = this.getIndexEntry(t.canonical);
          return "hit" === r.kind && "tombstoned" !== r.entry.state && void 0 !== r.entry.lastSeenEtag && r.entry.lastSeenEtag.length > 0;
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
            const r = t.getFile(w(e));
            return void 0 === r ? {
              kind: "miss"
            } : {
              kind: "hit",
              entry: r
            };
          } catch (e) {
            return li(e) ? (this.emitIndexLookupClosed(), {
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
            r = this.periodicSyncArmed,
            n = this.exclusiveMutationClaimDueAtMs,
            s = this.exclusiveMutationClaimArmed;
          if (this.engine?.setPeriodicScheduler(e), this.ownsPeriodicScheduler ? (this.periodicScheduler.dispose(), this.ownsPeriodicScheduler = !1) : (this.periodicScheduler.cancel(this.periodicSyncHandle), this.periodicScheduler.cancel(this.exclusiveMutationClaimHandle)), this.periodicScheduler = e, !r || void 0 === t || this.isClosing() ? (this.periodicSyncArmed = !1, this.periodicDueAtMs = void 0) : (this.periodicSyncArmed = !0, this.periodicScheduler.schedule(this.periodicSyncHandle, t, this.onPeriodicSyncDue, this)), !s || void 0 === n || this.isClosing()) return this.exclusiveMutationClaimArmed = !1, void (this.exclusiveMutationClaimDueAtMs = void 0);
          this.exclusiveMutationClaimArmed = !0, this.periodicScheduler.schedule(this.exclusiveMutationClaimHandle, n, this.onExclusiveMutationClaimDue, this);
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
          const t = So(this.rootIdPath);
          let r;
          try {
            if (void 0 === t) this.onEngineWarn("agent store root id unavailable; deletion fence disabled", void 0);else {
              const r = e.bindRootId(t);
              this.boundRootId = t, "rebound" === r && this.onEngineWarn(`agent store root id rebound to ${this.boundRootId}; scan deletion disarmed until a clean round`, void 0);
            }
            r = new Ki({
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
                this.markMirrorFromSharedIndex(), ku(this.onPassiveIndexUpdatedCallback, e);
              },
              onStateChanged: e => this.onEngineStateChanged(e),
              onRoundBodyStarted: e => {
                this.noteRoundBodyStarted(e);
              },
              onRoundProgress: () => {
                const e = this.roundBodyStarted;
                void 0 !== e && e.generation === this.roundGeneration && (this.roundProgress = {
                  at: Fo(),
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
              acceptSameVolumeFilesRootDevRenumber: $u({
                configBit: this.acceptSameVolumeFilesRootDevRenumber,
                storeBaseSource: this.storeBaseSource,
                platform: this.filesRootRenumberPlatform
              }),
              versionFullListIntervalMs: this.versionFullListIntervalMs,
              versionAuditSampleRate: this.versionAuditSampleRate
            }), this.engine = r, await r.unpause(), this.abandonRequested && this.markLockUnhealthy(), this.startResumeDetector();
          } catch (t) {
            throw await this.disposeConstructedResources(r, e), t;
          }
        }
        startResumeDetector() {
          this.resumeGapThresholdMs <= 0 || void 0 !== this.resumeTimer || (this.lastResumeWallMs = Date.now(), this.lastResumeMonoMs = performance.now(), this.resumeTimer = setInterval(() => {
            const e = Date.now(),
              t = performance.now(),
              r = e - this.lastResumeWallMs,
              n = t - this.lastResumeMonoMs;
            this.lastResumeWallMs = e, this.lastResumeMonoMs = t;
            const s = r - n,
              o = r - Eu,
              i = "timer_lateness" === this.resumeDetectionMode ? Math.max(s, o) : s;
            i <= this.resumeGapThresholdMs || this.isClosing() || (void 0 === this.resumeHandling ? this.resumeHandling = this.drainResumeRecovery(i).finally(() => {
              this.resumeHandling = void 0;
            }) : this.pendingResumeGapMs = Math.max(this.pendingResumeGapMs ?? 0, i));
          }, Eu), this.resumeTimer.unref?.());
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
              if (e) this.pendingRelinquishCause = "resume_abandon", await Au(this.relinquishEngineLock(), this.unwindHardCapMs());else {
                const e = this.engine;
                void 0 !== e && (await Au(e.revalidateLockOwnership().catch(() => {}), this.unwindHardCapMs()));
              }
              if (this.isClosing()) return;
              const t = this.engine;
              "passive" !== t?.getState() || t.hasAbandonedInFlightRounds() || (await Au(t.unpause().catch(() => {}), this.unwindHardCapMs())), this.wake();
            } finally {
              this.resumeRecoveryInProgress = !1;
            }
          }
        }
        async drainRoundsForResume() {
          let e = !1,
            t = !1,
            r = 0;
          for (; !this.isClosing() && void 0 !== this.syncing;) {
            if (r >= ju.RESUME_DRAIN_MAX_LAPS) return this.unstickAbandonedRoundWaiters({
              unjamChain: !0
            }), this.resumeBackoffResetPending = !1, this.activeRoundResumeRecoveryPending = !1, this.syncBackoff.recordSuccess(), !0;
            r += 1, e = !0, this.activeRoundResumeRecoveryPending = !0, this.abortActiveRound("host resumed from suspend"), this.engine?.abortActiveRound(new zi({
              code: "round_aborted",
              message: "host resumed from suspend"
            })), this.resumeBackoffResetPending = !0;
            const n = await Au(this.syncing, this.unwindHardCapMs());
            if (this.isClosing()) return this.resumeBackoffResetPending = !1, this.unstickAbandonedRoundWaiters({
              unjamChain: "timeout" === n
            }), "timeout" === n || t;
            "timeout" === n && (this.unstickAbandonedRoundWaiters({
              unjamChain: !0
            }), this.resumeBackoffResetPending = !1, this.activeRoundResumeRecoveryPending = !1, this.syncBackoff.recordSuccess(), t = !0);
          }
          return this.isClosing() ? t : e ? (this.engine?.abortActiveRound(new zi({
            code: "round_aborted",
            message: "host resumed from suspend"
          })), (await this.recoverWedgedScopedRound()) && (t = !0), t) : (this.engine?.abortActiveRound(new zi({
            code: "round_aborted",
            message: "host resumed from suspend"
          })), (await this.recoverWedgedScopedRound()) && (t = !0), this.isClosing() || this.syncBackoff.recordSuccess(), t);
        }
        async recoverWedgedScopedRound() {
          const e = this.engine;
          if (void 0 === e) return !1;
          if (this.isClosing()) return !!e.hasLiveRoundWork() && (e.releaseWedgedRoundChain(), this.markLockUnhealthy(), !0);
          return "settled" !== (await Au(e.awaitInFlightRoundsSettled(), this.unwindHardCapMs())) && (e.releaseWedgedRoundChain(), this.markLockUnhealthy(), this.noteOrphanedRound(e), !0);
        }
        resumeRecoveryTeardownBudgetMs() {
          return this.unwindHardCapMs() * (ju.RESUME_DRAIN_MAX_LAPS + 1);
        }
        async beginTeardown(e) {
          if ("closed" !== this.lifecycle) {
            if (void 0 !== this.teardownPromise) return "invalidate" === e.kind && void 0 !== e.reason && ku(this.onInvalidatedCallback, e.reason), await this.teardownPromise;
            this.lifecycle = "closing", this.releaseInitialRoundWaiters(), this.engine?.markClosing(), e.options.flush && this.engine?.markCloseFlushPending(), this.teardownPromise = this.teardownInternal(e.options), "invalidate" === e.kind && void 0 !== e.reason && ku(this.onInvalidatedCallback, e.reason);
            try {
              await this.teardownPromise;
            } finally {
              this.lifecycle = "closed";
            }
          }
        }