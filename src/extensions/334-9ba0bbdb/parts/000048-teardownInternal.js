async teardownInternal(e) {
        this.clearSyncTimer(), this.clearOrphanCapTimer(), this.orphanedAtMs = void 0, this.orphanEngine = void 0, this.clearFailureStreakRestoreTimer(), this.ownsPeriodicScheduler && (this.periodicScheduler.dispose(), this.ownsPeriodicScheduler = !1), this.stopPathSyncRequestPolling(), this.stopResumeDetector(), this.abortActiveRound("session closing"), this.engine?.abortActiveRound(new Ao({
          code: "round_aborted",
          message: "session closing"
        })), void 0 !== this.pathSyncRequestDrain && (await gc(this.pathSyncRequestDrain.catch(() => {}), this.unwindHardCapMs()));
        const t = this.resumeHandling;
        void 0 !== t && (await gc(t.catch(() => {}), this.resumeRecoveryTeardownBudgetMs()));
        let i = !0,
          s = !1;
        if (void 0 !== this.syncing) {
          const e = await gc(this.syncing, this.unwindHardCapMs());
          i = "settled" === e, s = "timeout" === e;
        }
        if (i && !0 === this.engine?.hasInFlightRounds()) {
          "timeout" === (await gc(this.engine.awaitInFlightRoundsSettled(), this.unwindHardCapMs())) && (i = !1, s = !0);
        }
        const n = this.engine,
          r = this.index;
        if (this.engine = void 0, this.index = void 0, void 0 === n) return this.closeReleasedLock = !0, void (await this.closeIndexSafely(r));
        this.disposingEngine = n;
        try {
          await this.finishDetachedTeardown(n, r, e, i, s);
        } finally {
          this.disposingEngine === n && (this.disposingEngine = void 0);
        }
      }
      async finishDetachedTeardown(e, t, i, s, n) {
        let r = !1;
        s && e.hasAbandonedInFlightRounds() && (s = !1, r = !0), n && (e.releaseWedgedRoundChain(), this.markLockUnhealthy(e));
        const o = this.disposeEngine(e, i, n);
        if (s) return await o, this.noteIfLockReleased(e), void (await this.closeIndexSafely(t));
        if (r) {
          const i = this.syncRoundUnwindTimeoutMs;
          let s;
          const n = await new Promise(t => {
            let n = !1;
            const r = e => {
              n || (n = !0, void 0 !== s && clearTimeout(s), t(e));
            };
            i > 0 && (s = setTimeout(() => r("timeout"), i), s.unref?.()), o.then(() => r("disposed"), () => r("disposed")), e.whenAbandonedInFlightRoundsIdle().then(() => r("orphans_idle"));
          });
          return "disposed" === n ? e.hasAbandonedInFlightRounds() ? (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), void this.releaseRootPinWhenQuiet(e, Promise.resolve(), t)) : (this.noteIfLockReleased(e), void (await this.closeIndexSafely(t))) : "orphans_idle" === n ? (await o, this.noteIfLockReleased(e), void (await this.closeIndexSafely(t))) : (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), this.markLockUnhealthy(e), this.watchDisposalForLockRelease(o, e), void this.releaseRootPinWhenQuiet(e, o, t));
        }
        const a = await gc(o, this.syncRoundUnwindTimeoutMs);
        if ("settled" === a) return e.hasAbandonedInFlightRounds() ? (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), void this.releaseRootPinWhenQuiet(e, Promise.resolve(), t)) : (this.noteIfLockReleased(e), void (await this.closeIndexSafely(t)));
        "timeout" === a && (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), this.markLockUnhealthy(e), this.watchDisposalForLockRelease(o, e), this.releaseRootPinWhenQuiet(e, o, t));
      }
      noteIfLockReleased(e) {
        if (!e.releasedLockOnDispose()) return;
        this.closeReleasedLock = !0;
        const t = this.lockReleasedWaiters.splice(0);
        for (const e of t) e();
      }
      whenAbandonedLockReleased() {
        return this.holdsAbandonedLock() ? new Promise(e => {
          this.lockReleasedWaiters.push(e);
        }) : Promise.resolve();
      }
      watchDisposalForLockRelease(e, t) {
        e.then(() => {
          this.noteIfLockReleased(t);
        }, () => {
          this.noteIfLockReleased(t);
        });
      }
      async closeIndexSafely(e) {
        if (void 0 !== e) try {
          e.close();
        } catch {}
        await this.releaseRootPin();
      }
      async releaseRootPin() {
        const e = this.rootPin;
        this.rootPin = void 0, await e?.release();
      }
      releaseRootPinWhenQuiet(e, t, i) {
        const s = this.rootPin;
        this.rootPin = void 0;
        const n = s?.release.bind(s);
        void 0 !== s && (s.release = () => Promise.resolve()), (async () => {
          try {
            await t;
          } catch {}
          try {
            if (await e.whenAbandonedInFlightRoundsIdle(), void 0 !== i) try {
              i.close();
            } catch {}
          } catch {}
          await n?.();
        })();
      }
      async disposeEngine(e, t, i = !1) {
        if (t.flush && this.guardedPathsSafe({
          invalidateOnFailure: !1
        })) try {
          await e.dispose({
            deferLockRelease: i
          });
        } catch (e) {
          lc(this.onSyncErrorCallback, e);
        } else {
          try {
            await e.pause();
          } catch {}
          try {
            await e.dispose({
              deferLockRelease: i
            });
          } catch (e) {
            lc(this.onSyncErrorCallback, e);
          }
        }
      }
      abortActiveRound(e) {
        const t = Mc(e);
        this.activeRoundAbortController?.abort(new Ao({
          code: "round_aborted",
          message: e,
          ...(t ? {} : {
            timeoutClass: "round"
          })
        }));
      }
      async disposeConstructedResources(e, t) {
        if (this.stopResumeDetector(), void 0 !== e) {
          try {
            await e.pause();
          } catch {}
          try {
            await e.dispose();
          } catch (e) {
            lc(this.onSyncErrorCallback, e);
          }
        }
        try {
          t.close();
        } catch {}
        await this.releaseRootPin(), this.engine = void 0, this.index = void 0;
      }
      onEngineStateChanged(e) {
        if (lc(this.onStateChangedCallback, e), "passive" === e.toState && "lock_lost" === e.reason) {
          const e = this.pendingRelinquishCause ?? "engine";
          this.pendingRelinquishCause = void 0, this.emitLockRelinquished(e);
        }
        if ("passive" === e.toState && void 0 !== e.heldBy && this.emitLockContended(e.heldBy), "passive" === e.toState && this.markMirrorFromSharedIndex(), "running" === e.toState && !this.isClosing()) return this.clearFailureStreakStretch(), this.restorePassiveRetryInterval(), this.emitSessionState(), this.startPathSyncRequestPolling(), this.clearSyncTimer(), void ("passive" === e.fromState ? (this.consecutiveRoundFailures = 0, this.resetIdleStreak(), 0 === this.passiveCatchUpSuppressions && this.runSync({
          schedule: "explicit"
        })) : this.runSync());
        this.stopPathSyncRequestPolling();
      }
      async awaitLockHolderPathSync(e, t) {
        const i = await wn({
          filesDir: this.filesDir,
          relPaths: e
        });
        if (void 0 === i) return;
        const s = t?.passiveWaitTimeoutMs,
          n = Date.now(),
          r = await _n({
            filesDir: this.filesDir,
            requestId: i,
            pollMs: this.pathSyncRequestWaitPollMs,
            shouldAbort: () => !!this.isClosing() || "running" === this.engine?.getState() || void 0 !== s && Date.now() - n >= s
          });
        if (!this.isClosing()) {
          if ("running" === this.engine?.getState()) {
            if (this.skipDeniedSyncRound()) return;
            if (!this.guardedPathsSafe({
              invalidateOnFailure: !0
            })) return;
            this.keepPathLaneOffIdleStreak();
            try {
              const t = await this.engine.syncPaths(e);
              return In({
                filesDir: this.filesDir,
                requestIds: [i]
              }), this.emitSyncMetrics(t, "explicit"), t;
            } catch (e) {
              return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), void this.invalidateClosedIndex(e);
            }
          }
          if ("acked" === r) return {
            ...Ma("path"),
            walkMs: 0,
            hashMs: 0
          };
        }
      }
      startExclusiveMutationClaimPolling() {
        void 0 === this.lockOwnerId || this.exclusiveMutationClaimArmed || this.isClosing() || (this.armExclusiveMutationClaim(), this.checkExclusiveMutationClaim());
      }
      armExclusiveMutationClaim(e) {
        this.exclusiveMutationClaimArmed = !0, this.exclusiveMutationClaimDueAtMs = Cr({
          previousDueAtMs: e,
          intervalMs: this.exclusiveMutationClaimPollMs
        }), this.periodicScheduler.schedule(this.exclusiveMutationClaimHandle, this.exclusiveMutationClaimDueAtMs, this.onExclusiveMutationClaimDue, this);
      }
      stopExclusiveMutationClaimPolling() {
        this.exclusiveMutationClaimArmed && (this.periodicScheduler.cancel(this.exclusiveMutationClaimHandle), this.exclusiveMutationClaimArmed = !1, this.exclusiveMutationClaimDueAtMs = void 0);
      }
      async checkExclusiveMutationClaim() {
        const e = this.exclusiveMutationClaimCheck;
        if (void 0 !== e) return void (await e);
        const t = this.checkExclusiveMutationClaimInternal();
        this.exclusiveMutationClaimCheck = t;
        try {
          await t;
        } catch (e) {
          this.onEngineWarn("exclusive mutation claim check failed", e);
        } finally {
          this.exclusiveMutationClaimCheck === t && (this.exclusiveMutationClaimCheck = void 0);
        }
      }
      async checkExclusiveMutationClaimInternal() {
        const e = this.lockOwnerId;
        if (void 0 === e || this.isClosing() || "running" !== this.engine?.getState()) return;
        const t = await ri({
          filesDir: this.filesDir
        });
        if (void 0 === t || t.windowId === e) return;
        const i = await this.forceSync();
        if (void 0 === i || i.errors.length > 0 || this.isClosing() || "running" !== this.engine?.getState()) return;
        const s = await ri({
          filesDir: this.filesDir
        });
        void 0 !== s && s.windowId !== e && (this.pendingRelinquishCause = "exclusive_claim", await this.relinquishEngineLock());
      }
      startPathSyncRequestPolling() {
        void 0 !== this.pathSyncRequestTimer || this.isClosing() || (this.startExclusiveMutationClaimPolling(), this.pathSyncRequestFailureDelayMs = 0, this.pathSyncRequestRetryNotBeforeMs = 0, this.pathSyncRequestPollMs > 0 && (this.pathSyncRequestTimer = setInterval(() => {
          this.drainPathSyncRequests();
        }, this.pathSyncRequestPollMs), this.pathSyncRequestTimer.unref?.()), this.drainPathSyncRequests());
      }
      stopPathSyncRequestPolling() {
        this.stopExclusiveMutationClaimPolling(), void 0 !== this.pathSyncRequestTimer && (clearInterval(this.pathSyncRequestTimer), this.pathSyncRequestTimer = void 0);
      }
      notePathSyncRequestDrainFailure() {
        const e = Math.max(this.pathSyncRequestPollMs, 100);
        this.pathSyncRequestFailureDelayMs = 0 === this.pathSyncRequestFailureDelayMs ? e : Math.min(2 * this.pathSyncRequestFailureDelayMs, 3e4), this.pathSyncRequestRetryNotBeforeMs = Date.now() + this.pathSyncRequestFailureDelayMs;
      }
      clearPathSyncRequestDrainFailure() {
        this.pathSyncRequestFailureDelayMs = 0, this.pathSyncRequestRetryNotBeforeMs = 0;
      }
      async drainPathSyncRequests() {
        if (void 0 !== this.pathSyncRequestDrain) return await this.pathSyncRequestDrain, await this.drainPathSyncRequests();
        this.isClosing() || "running" !== this.engine?.getState() || this.denialRemainingMs() > 0 || Date.now() < this.pathSyncRequestRetryNotBeforeMs || (this.pathSyncRequestDrain = (async () => {
          for (;;) {
            if (this.isClosing() || "running" !== this.engine?.getState()) return;
            const e = bn({
              filesDir: this.filesDir
            });
            if (0 === e.length) return void this.clearPathSyncRequestDrainFailure();
            const t = new Set(),
              i = new Set();
            for (const s of e) {
              const e = "pull" === s.kind ? i : t;
              for (const t of s.relPaths) e.add(t);
            }
            if (!this.guardedPathsSafe({
              invalidateOnFailure: !0
            })) return;
            const s = this.engine;
            if (void 0 === s || "running" !== s.getState()) return;
            if (this.denialRemainingMs() > 0) return;
            try {
              const n = t.size > 0 ? await s.syncPaths([...t], {
                  lane: "path-yield"
                }) : void 0,
                r = this.pathsWithoutUnjournaledLocalDeletion([...i]),
                o = r.length > 0 ? await s.pullPaths(r, {
                  lane: "path-yield"
                }) : void 0,
                a = new Set();
              let d = !1;
              for (const e of [n, o]) if (void 0 !== e) {
                this.emitSyncMetrics(e, "explicit");
                for (const t of e.errors) void 0 === t.relPath ? d = !0 : a.add(t.relPath);
              }
              const l = d ? [] : e.filter(e => e.relPaths.every(e => !a.has(e))).map(e => e.id);
              if (0 === l.length) return void this.notePathSyncRequestDrainFailure();
              this.clearPathSyncRequestDrainFailure(), In({
                filesDir: this.filesDir,
                requestIds: l
              });
            } catch (e) {
              return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), this.invalidateClosedIndex(e), void this.notePathSyncRequestDrainFailure();
            }
          }
        })().finally(() => {
          this.pathSyncRequestDrain = void 0;
        }), await this.pathSyncRequestDrain);
      }
      onEngineWarn(e, t) {
        const i = this.onWarnCallback;
        if (void 0 !== i) try {
          i(e, t);
        } catch {}
      }
      startVersionProbe() {
        const e = this.versionProbe;
        if (void 0 === e || !e.isEnabled()) return;
        if (this.isClosing() || void 0 !== this.syncing || this.followUpNeeded || void 0 !== this.backoffTimer || this.syncBackoff.failures > 0) return;
        const t = this.engine;
        if (void 0 === t || "running" !== t.getState()) return;
        const i = t.versionToProbe();
        if (void 0 === i) return;
        const s = this.client.versionProbeTarget?.({
          agentId: this.key
        });
        return void 0 !== s ? {
          version: i,
          roundGeneration: this.roundGeneration,
          result: e.probe({
            agentId: this.key,
            entry: {
              ...s,
              version: i
            }
          })
        } : void 0;
      }
      async runSyncAfterVersionProbe(e, t) {
        const i = await e.result;
        if (this.versionProbeInFlight = !1, this.roundGeneration !== e.roundGeneration || void 0 !== this.syncing || this.periodicSyncHeld) return;
        if (this.isClosing() || "running" !== this.engine?.getState()) return;
        const s = "unchanged" === i?.status && i.version === e.version && this.engine?.versionToProbe() === e.version;
        await this.runSync({
          schedule: t,
          ...(s ? {
            remoteUnchangedVersion: e.version
          } : {})
        });
      }
      keepPathLaneOffIdleStreak() {
        const e = this.pendingScheduleKind,
          t = void 0 !== this.syncing || this.versionProbeInFlight;
        "idle" === e && (this.clearSyncTimer(), t || this.scheduleSync()), (t || "periodic" === e || "idle" === e) && (this.suppressNextIdleNote = !0), this.resetIdleStreak();
      }
      resetIdleStreak() {
        this.consecutiveNoopRounds = 0, this.idleStreakEpoch += 1;
      }
      noteRoundForIdleStreak(e, t, i) {
        this.idleStreakEpoch === t && ("periodic" !== i && "idle" !== i || (!function (e) {
          return !(void 0 === e || !e.listingComplete || 0 !== e.errors.length || 0 !== e.filesPushed || 0 !== e.filesPulled || 0 !== e.filesConflicted || 0 !== (e.tombstonesReceived ?? 0) || 0 !== (e.identicalContentConflictsSuppressed ?? 0) || 0 !== e.pullsDeferred || 0 !== e.filesDeletedRemote || 0 !== e.filesDeletedLocal || 0 !== (e.absenceDeletesApplied ?? 0) || 0 !== e.deleteConflicts || 0 !== e.scanDeletesJournaled || 0 !== (e.rmdirPushed ?? 0) || 0 !== (e.removedDirsApplied ?? 0) || 0 !== e.recoveryDisarms || e.identityRecoveryWipeFailed);
        }(e) ? this.consecutiveNoopRounds = 0 : this.consecutiveNoopRounds += 1));
      }
      nextPeriodicDelay() {
        if (this.idleBackoffFactor <= 1 || this.consecutiveNoopRounds <= 0) return {
          delayMs: this.syncDebounceMs,
          kind: "periodic"
        };
        const e = Math.min(this.consecutiveNoopRounds, 32),
          t = this.syncDebounceMs * this.idleBackoffFactor ** e,
          i = Math.min(t, this.syncIdleMaxMs);
        return !Number.isFinite(i) || i <= this.syncDebounceMs ? {
          delayMs: this.syncDebounceMs,
          kind: "periodic"
        } : {
          delayMs: i,
          kind: "idle"
        };
      }
      scheduleSync(e = this.syncDebounceMs, t = "periodic") {
        if (!(this.isClosing() || "idle" === this.conversationActivity && "backoff" !== t)) if (this.disarmSyncSchedule(), "periodic" !== t && "idle" !== t || !this.periodicSyncHeld) {
          if (this.pendingScheduleKind = t, "backoff" === t) return this.backoffTimer = setTimeout(() => {
            this.backoffTimer = void 0, this.pendingScheduleKind = void 0, this.runSync({
              schedule: "backoff"
            });
          }, e), void this.backoffTimer.unref?.();
          this.periodicSyncArmed = !0, this.periodicDueAtMs = Date.now() + e, this.periodicScheduler.schedule(this.periodicSyncHandle, this.periodicDueAtMs, this.onPeriodicSyncDue, this);
        } else this.pendingScheduleKind = void 0;
      }
      disarmSyncSchedule() {
        void 0 !== this.backoffTimer && (clearTimeout(this.backoffTimer), this.backoffTimer = void 0), this.periodicSyncArmed && (this.periodicScheduler.cancel(this.periodicSyncHandle), this.periodicSyncArmed = !1, this.periodicDueAtMs = void 0);
      }
      syncScheduleArmed() {
        return void 0 !== this.backoffTimer || this.periodicSyncArmed;
      }
      clearSyncTimer() {
        this.disarmSyncSchedule(), this.pendingScheduleKind = void 0, this.suppressNextIdleNote = !1;
      }
      getOrCreateExplicitFollowUpDeferred() {
        if (void 0 === this.explicitFollowUpDeferred) {
          let e;
          const t = new Promise(t => {
            e = t;
          });
          this.explicitFollowUpDeferred = {
            promise: t,
            resolve: e
          };
        }
        return this.explicitFollowUpDeferred.promise;
      }
      takeExplicitFollowUpDeferred() {
        const e = this.explicitFollowUpDeferred;
        return this.explicitFollowUpDeferred = void 0, e;
      }
      resolveExplicitFollowUp(e, t) {
        e?.resolve(t);
      }
      cancelQueuedExplicitFollowUp() {
        const e = this.takeExplicitFollowUpDeferred();
        this.resolveExplicitFollowUp(e, void 0);
      }
      unstickAbandonedRoundWaiters(e) {
        if (e.unjamChain) {
          const e = this.engine;
          void 0 !== e ? (e.releaseWedgedRoundChain(), this.markLockUnhealthy(), this.noteOrphanedRound(e)) : this.markLockUnhealthy();
        }
        this.syncing = void 0, this.followUpNeeded = !1, this.cancelQueuedExplicitFollowUp(), this.abandonActiveRoundOwner?.(), this.abandonActiveRoundOwner = void 0, this.activeRoundAbandoned = void 0, this.releaseInitialRoundWaiters();
      }
      async runSync(e = {}) {
        if (this.isClosing()) return;
        const t = this.engine;
        if (void 0 === t || "running" !== t.getState()) return;
        const i = e.kind ?? "periodic",
          s = e.schedule ?? ("explicit" === i ? "explicit" : "periodic");
        return void 0 !== this.syncing ? (this.followUpNeeded = !0, "explicit" === s && (this.followUpSchedule = "explicit"), "explicit" === i ? await this.getOrCreateExplicitFollowUpDeferred() : void 0) : this.skipDeniedSyncRound() ? void 0 : await this.executeSyncRound("explicit" === i, s, e.remoteUnchangedVersion);
      }
      async runFollowUpRound(e, t) {
        if (this.skipDeniedSyncRound()) return void this.resolveExplicitFollowUp(e, void 0);
        const i = await this.executeSyncRound(!0, t);
        if (this.resolveExplicitFollowUp(e, i), !this.isClosing() && void 0 === this.syncing && !this.syncScheduleArmed()) {
          const e = this.nextPeriodicDelay();
          this.scheduleSync(e.delayMs, e.kind);
        }
      }
      isRoundOwner(e, t) {
        return this.syncing === e && this.roundGeneration === t;
      }
      throwSupersededRound(e) {
        const t = e.reason;
        throw new Ao({
          code: "round_aborted",
          message: "host resumed from suspend",
          ...(void 0 !== t ? {
            cause: t
          } : {})
        });
      }
      async forceSyncWithWatchdog(e, t, i, s) {
        const n = Rr(),
          r = Date.now(),
          o = this.syncRoundTimeoutMs,
          a = this.syncRoundProgressTimeoutMs,
          d = this.syncRoundHardCapMs > 0 ? this.syncRoundHardCapMs : o,
          l = a > 0;
        this.emitRoundLifecycle({
          kind: "started"
        });
        const c = e.forceSync({
          signal: t.signal,
          roundOwner: i,
          ...(void 0 !== s ? {
            remoteUnchangedVersion: s
          } : {})
        }).then(e => ({
          kind: "fulfilled",
          summary: e
        }), e => ({
          kind: "rejected",
          error: e
        }));
        if (!l && 0 === o) {
          const e = await c;
          return (t.signal.aborted || this.roundGeneration !== i) && (this.emitRoundLifecycle({
            kind: "aborted",
            durationMs: Rr() - n
          }), pc(t.signal, e)), fc(e);
        }
        let h = n;
        if (l) {
          const e = this.roundBodyStarted?.generation === i ? this.roundBodyStarted.at : void 0;
          if (void 0 === e) {
            const e = await Promise.race([this.waitForRoundBody(i).then(e => ({
              kind: "body",
              at: e
            })), c.then(e => ({
              kind: "settled",
              settled: e
            }))]);
            if ("settled" === e.kind) return this.roundBodyStartWaiters.delete(i), (t.signal.aborted || this.roundGeneration !== i) && (this.emitRoundLifecycle({
              kind: "aborted",
              durationMs: Rr() - n
            }), pc(t.signal, e.settled)), fc(e.settled);
            this.roundBodyStartWaiters.delete(i), this.roundGeneration !== i && this.throwSupersededRound(t.signal), h = e.at;
          } else h = e;
        }
        const u = this.resumeDetectionMode;
        let m,
          f = o,
          p = r,
          g = !1,
          y = !1,
          v = 0,
          M = 0,
          S = 0,
          w = !1,
          P = h;
        for (;;) {
          if (l && !y) {
            const e = this.progressForGeneration(i)?.at ?? h;
            P = e;
            const t = e + a,
              s = d > 0 ? h + d : Number.POSITIVE_INFINITY,
              n = Math.min(t, s);
            f = Math.max(0, n - Rr()), p = Date.now(), m = s <= t ? "hard_cap" : "no_progress";
          } else y && (f = hc, p = Date.now(), y = !1);
          const s = await uc(c, f);
          if ("deadline" !== s.kind) return (t.signal.aborted || this.roundGeneration !== i) && (this.emitRoundLifecycle({
            kind: "aborted",
            durationMs: Rr() - n
          }), pc(t.signal, s)), fc(s);
          if (v = Rr() - h, this.roundGeneration !== i && this.throwSupersededRound(t.signal), l) {
            const t = this.progressForGeneration(i)?.at ?? h,
              s = d > 0 && v >= d;
            if (!s && t > P) continue;
            if (!s && (e.isRoundWaitingOnlyForQueueSlots() || e.isRoundRunningLocalWork())) {
              const e = Rr();
              this.roundProgress = {
                at: e,
                wallAt: Date.now(),
                generation: i
              };
              continue;
            }
          }
          if ({
            wallElapsedMs: M,
            lateMs: S,
            late: w
          } = this.deadlineLateness({
            roundWallStartedAt: r,
            waitWallStartedAt: p,
            waitMs: f
          }), g || !this.shouldYieldLateDeadline(S, u)) break;
          g = !0, y = !0, this.emitRoundLifecycle({
            kind: "rearmed",
            durationMs: v,
            lateMs: S
          }), this.onEngineWarn(`round deadline slept through (lateMs=${Math.round(S)}); re-arming once`, void 0);
        }
        this.roundWatchdogTripped = !0;
        const b = e.describeRoundActivity();
        this.emitRoundLifecycle({
          kind: "timeout",
          durationMs: v,
          lateMs: S,
          late: w,
          ...(void 0 !== m ? {
            reason: m
          } : {}),
          ...(void 0 !== b ? {
            activity: b
          } : {})
        });
        const R = "hard_cap" === m ? d : "no_progress" === m ? a : o,
          k = new Ao({
            code: "round_aborted",
            timeoutClass: "round",
            message: "hard_cap" === m ? `sync round reached its ${R}ms hard cap` : "no_progress" === m ? `sync round made no progress for ${R}ms` : `sync round stalled after ${R}ms`
          }),
          I = void 0 !== m ? `, reason=${m}` : "",
          _ = mc(b),
          E = "" === _ ? "" : `, ${_}`;
        this.onEngineWarn(`round stalled after ${R}ms (elapsedMs=${Math.round(v)}, wallElapsedMs=${Math.round(M)}, lateMs=${Math.round(S)}, late=${w}${I}${E})`, void 0), t.abort(k), this.abortYieldedPathRounds && e.abortParkedYieldRound(new Ao({
          code: "round_aborted",
          message: Fa,
          cause: k
        })), this.emitRoundLifecycle({
          kind: "aborted",
          durationMs: v
        });
        const C = await uc(c, this.syncRoundUnwindTimeoutMs);
        if ("fulfilled" === C.kind) return this.roundGeneration !== i && this.throwSupersededRound(t.signal), this.roundUnwound = !0, C.summary;
        if ("rejected" === C.kind) throw this.roundGeneration !== i && this.throwSupersededRound(t.signal), this.roundUnwound = !0, C.error;
        const x = this.unwindHardCapMs(),
          A = x - this.syncRoundUnwindTimeoutMs,
          T = A > 0 ? await uc(c, A) : {
            kind: "deadline"
          };
        if ("fulfilled" === T.kind) return this.roundGeneration !== i && this.throwSupersededRound(t.signal), this.roundUnwound = !0, T.summary;
        if ("rejected" === T.kind) throw this.roundGeneration !== i && this.throwSupersededRound(t.signal), this.roundUnwound = !0, T.error;
        this.roundGeneration !== i && this.throwSupersededRound(t.signal), this.roundUnwound = !1;
        const D = mc(e.describeRoundActivity());
        throw e.releaseWedgedRoundChain(), this.markLockUnhealthy(e), this.noteOrphanedRound(e), new Ao({
          code: "round_aborted",
          cause: k,
          timeoutClass: "round",
          message: `sync round did not unwind within ${x}ms${"" === D ? "" : ` (${D})`}`
        });
      }
      unwindHardCapMs() {
        return 3 * this.syncRoundUnwindTimeoutMs;
      }
      noteOrphanedRound(e) {
        if (this.isClosing() || !e.hasAbandonedInFlightRounds() || void 0 !== this.orphanedAtMs && this.orphanEngine === e) return;
        const t = Date.now();
        this.orphanedAtMs = t, this.orphanEngine = e, this.clearOrphanCapTimer(), e.whenAbandonedInFlightRoundsIdle().then(() => {
          if (this.orphanedAtMs !== t) return;
          const e = Date.now() - t;
          this.orphanedAtMs = void 0, this.orphanEngine = void 0, this.clearOrphanCapTimer(), this.emitOrphanAge("orphan_settled", e);
        }, () => {
          this.orphanedAtMs === t && (this.orphanedAtMs = void 0, this.orphanEngine = void 0, this.clearOrphanCapTimer());
        }), this.armOrphanCap(e, t);
      }
      armOrphanCap(e, t) {
        if (!(this.orphanMaxAgeMs > 0)) return;
        const i = setTimeout(() => {
          this.orphanCapTimer === i && (this.orphanCapTimer = void 0), this.onOrphanCap(e, t);
        }, this.orphanMaxAgeMs);
        i.unref?.(), this.orphanCapTimer = i;
      }
      onOrphanCap(e, t) {
        if (this.orphanedAtMs !== t || this.engine !== e || this.isClosing() || !e.hasAbandonedInFlightRounds()) return;
        const i = Date.now() - t;
        this.orphanedAtMs = void 0, this.orphanEngine = void 0, this.emitOrphanAge("orphan_timeout", i);
        const s = this.index;
        this.index = void 0;
        try {
          s?.close();
        } catch (e) {
          this.onEngineWarn("orphan index lease close failed", e);
        }
        this.beginTeardown({
          kind: "invalidate",
          options: {
            flush: !1
          },
          reason: "orphan_timeout"
        });
      }
      clearOrphanCapTimer() {
        void 0 !== this.orphanCapTimer && (clearTimeout(this.orphanCapTimer), this.orphanCapTimer = void 0);
      }
      emitOrphanAge(e, t) {
        try {
          this.metricsEmitter?.onLockEvent?.({
            agentId: this.key,
            kind: e,
            ageMs: t
          });
        } catch {}
      }
      abandonLock() {
        this.abandonRequested = !0, this.markLockUnhealthy(this.disposingEngine);
      }
      holdsAbandonedLock() {
        return this.abandonRequested && !this.closeReleasedLock;
      }
      markLockUnhealthy(e) {
        (e ?? this.engine)?.markLockUnhealthy(), this.emitLockEvent("lock_released_unhealthy");
      }
      noteRoundBodyStarted(e) {
        if (void 0 === e || e !== this.roundGeneration) return;
        if (this.roundBodyStarted?.generation === e) return;
        const t = Rr();
        this.roundBodyStarted = {
          at: t,
          wallAt: Date.now(),
          generation: e
        }, this.roundProgress = this.roundBodyStarted;
        const i = this.roundBodyStartWaiters.get(e);
        if (void 0 !== i) {
          this.roundBodyStartWaiters.delete(e);
          for (const e of i) e(t);
        }
      }
      waitForRoundBody(e) {
        const t = this.roundBodyStarted;
        return t?.generation === e ? Promise.resolve(t.at) : new Promise(t => {
          const i = this.roundBodyStarted;
          if (i?.generation === e) return void t(i.at);
          const s = this.roundBodyStartWaiters.get(e) ?? [];
          s.push(t), this.roundBodyStartWaiters.set(e, s);
        });
      }
      progressForGeneration(e) {
        const t = this.roundProgress;
        if (void 0 !== t && t.generation === e) return t;
      }
      deadlineLateness(e) {
        const t = Date.now(),
          i = t - e.roundWallStartedAt,
          s = Math.max(0, t - e.waitWallStartedAt - e.waitMs);
        return {
          wallElapsedMs: i,
          lateMs: s,
          late: s > this.lateDeadlineThresholdMs()
        };
      }
      lateDeadlineThresholdMs() {
        return this.resumeGapThresholdMs > 0 ? this.resumeGapThresholdMs : bl.resumeGapThresholdMs;
      }
      shouldYieldLateDeadline(e, t) {
        return "timer_lateness" === t && this.resumeGapThresholdMs > 0 && e > this.resumeGapThresholdMs;
      }
      async relinquishEngineLock() {
        try {
          await this.engine?.relinquishLock("lock_lost");
        } catch {} finally {
          this.pendingRelinquishCause = void 0;
        }
      }
      failureStreakStretchMs() {
        return Math.max(0, this.failureStreakPassiveUntilMs - Date.now());
      }
      armFailureStreakRestoreTimer() {
        this.clearFailureStreakRestoreTimer();
        const e = this.failureStreakStretchMs();
        if (e <= 0) return;
        const t = setTimeout(() => {
          this.failureStreakRestoreTimer === t && (this.failureStreakRestoreTimer = void 0, this.finishFailureStreakStretch());
        }, e);
        t.unref?.(), this.failureStreakRestoreTimer = t;
      }
      reconcileFailureStreakAfterResume() {
        0 !== this.failureStreakPassiveUntilMs && (this.failureStreakStretchMs() <= 0 ? this.finishFailureStreakStretch() : (this.armFailureStreakRestoreTimer(), this.armFailureStreakVacancyProbe()));
      }
      finishFailureStreakStretch() {
        if (this.clearFailureStreakStretch(), this.isClosing()) return;
        const e = Math.max(this.mintGate?.remainingMs ?? 0, this.denialRemainingMs());
        e > 0 ? this.extendPassiveRetryInterval(e) : this.restorePassiveRetryInterval();
      }
      clearFailureStreakRestoreTimer() {
        void 0 !== this.failureStreakRestoreTimer && (clearTimeout(this.failureStreakRestoreTimer), this.failureStreakRestoreTimer = void 0);
      }
      clearFailureStreakStretch() {
        this.failureStreakPassiveUntilMs = 0, this.clearFailureStreakRestoreTimer(), this.clearFailureStreakVacancyProbe();
      }
      vacancyProbeDelayMs() {
        const e = this.syncBackoff.lastDelayMs(),
          t = this.passiveRetryIntervalMs ?? 0,
          i = Math.max(e, t);
        return i > 0 ? i : this.syncBackoffMaxMs;
      }
      armFailureStreakVacancyProbe() {
        this.clearFailureStreakVacancyProbe();
        const e = this.failureStreakStretchMs();
        if (e <= 0 || this.isClosing() || "passive" !== this.engine?.getState()) return;
        const t = Math.min(e, this.vacancyProbeDelayMs()),
          i = setTimeout(() => {
            this.failureStreakVacancyTimer === i && (this.failureStreakVacancyTimer = void 0, this.probeFailureStreakVacancy());
          }, t);
        i.unref?.(), this.failureStreakVacancyTimer = i;
      }
      clearFailureStreakVacancyProbe() {
        void 0 !== this.failureStreakVacancyTimer && (clearTimeout(this.failureStreakVacancyTimer), this.failureStreakVacancyTimer = void 0);
      }
      async probeFailureStreakVacancy() {
        this.isClosing() || this.failureStreakStretchMs() <= 0 || "passive" === this.engine?.getState() && (await this.recontendForLock(), this.isClosing() || this.failureStreakStretchMs() <= 0 || "passive" !== this.engine?.getState() || this.armFailureStreakVacancyProbe());
      }
      async applyRoundFailurePolicy(e) {
        if (this.isClosing()) return;
        if (this.activeRoundResumeRecoveryPending) return this.activeRoundResumeRecoveryPending = !1, this.consecutiveTimeoutFailures = 0, void (this.consecutiveRoundFailures = 0);
        if (this.roundWatchdogTripped) return this.consecutiveTimeoutFailures = 0, this.consecutiveRoundFailures = 0, void (this.roundUnwound && (this.pendingRelinquishCause = "watchdog", await this.relinquishEngineLock()));
        if (!e.roundFailed) return this.consecutiveTimeoutFailures = 0, void (this.consecutiveRoundFailures = 0);
        if (e.failureTimeoutClassified) return this.consecutiveTimeoutFailures += 1, this.consecutiveRoundFailures = 0, void (this.consecutiveTimeoutFailures >= this.lockReleaseFailureThreshold && (this.consecutiveTimeoutFailures = 0, this.pendingRelinquishCause = "timeout_streak", await this.relinquishEngineLock()));
        this.consecutiveTimeoutFailures = 0;
        const t = (this.mintGate?.remainingMs ?? 0) > 0 || this.denialRemainingMs() > 0;
        if (e.countsTowardStreak && this.lockReleaseFailureStreakThreshold > 0 && !t) return this.consecutiveRoundFailures += 1, void (this.consecutiveRoundFailures >= this.lockReleaseFailureStreakThreshold && (this.consecutiveRoundFailures = 0, this.consecutiveTimeoutFailures = 0, this.failureStreakPassiveUntilMs = Date.now() + this.lockReleaseFailureStreakPassiveMs, this.extendPassiveRetryInterval(this.failureStreakStretchMs()), this.pendingRelinquishCause = "failure_streak", await this.relinquishEngineLock(), "passive" === this.engine?.getState() ? this.armFailureStreakRestoreTimer() : (this.clearFailureStreakStretch(), this.restorePassiveRetryInterval())));
        this.consecutiveRoundFailures = 0;
      }