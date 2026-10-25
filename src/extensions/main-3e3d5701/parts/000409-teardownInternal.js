async teardownInternal(e) {
          this.clearSyncTimer(), this.clearOrphanCapTimer(), this.orphanedAtMs = void 0, this.orphanEngine = void 0, this.clearFailureStreakRestoreTimer(), this.ownsPeriodicScheduler && (this.periodicScheduler.dispose(), this.ownsPeriodicScheduler = !1), this.stopPathSyncRequestPolling(), this.stopResumeDetector(), this.abortActiveRound("session closing"), this.engine?.abortActiveRound(new zi({
            code: "round_aborted",
            message: "session closing"
          })), void 0 !== this.pathSyncRequestDrain && (await Au(this.pathSyncRequestDrain.catch(() => {}), this.unwindHardCapMs()));
          const t = this.resumeHandling;
          void 0 !== t && (await Au(t.catch(() => {}), this.resumeRecoveryTeardownBudgetMs()));
          let r = !0,
            n = !1;
          if (void 0 !== this.syncing) {
            const e = await Au(this.syncing, this.unwindHardCapMs());
            r = "settled" === e, n = "timeout" === e;
          }
          if (r && !0 === this.engine?.hasInFlightRounds()) {
            "timeout" === (await Au(this.engine.awaitInFlightRoundsSettled(), this.unwindHardCapMs())) && (r = !1, n = !0);
          }
          const s = this.engine,
            o = this.index;
          if (this.engine = void 0, this.index = void 0, void 0 === s) return this.closeReleasedLock = !0, void (await this.closeIndexSafely(o));
          this.disposingEngine = s;
          try {
            await this.finishDetachedTeardown(s, o, e, r, n);
          } finally {
            this.disposingEngine === s && (this.disposingEngine = void 0);
          }
        }
        async finishDetachedTeardown(e, t, r, n, s) {
          let o = !1;
          n && e.hasAbandonedInFlightRounds() && (n = !1, o = !0), s && (e.releaseWedgedRoundChain(), this.markLockUnhealthy(e));
          const i = this.disposeEngine(e, r, s);
          if (n) return await i, this.noteIfLockReleased(e), void (await this.closeIndexSafely(t));
          if (o) {
            const r = this.syncRoundUnwindTimeoutMs;
            let n;
            const s = await new Promise(t => {
              let s = !1;
              const o = e => {
                s || (s = !0, void 0 !== n && clearTimeout(n), t(e));
              };
              r > 0 && (n = setTimeout(() => o("timeout"), r), n.unref?.()), i.then(() => o("disposed"), () => o("disposed")), e.whenAbandonedInFlightRoundsIdle().then(() => o("orphans_idle"));
            });
            return "disposed" === s ? e.hasAbandonedInFlightRounds() ? (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), void this.releaseRootPinWhenQuiet(e, Promise.resolve(), t)) : (this.noteIfLockReleased(e), void (await this.closeIndexSafely(t))) : "orphans_idle" === s ? (await i, this.noteIfLockReleased(e), void (await this.closeIndexSafely(t))) : (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), this.markLockUnhealthy(e), this.watchDisposalForLockRelease(i, e), void this.releaseRootPinWhenQuiet(e, i, t));
          }
          const a = await Au(i, this.syncRoundUnwindTimeoutMs);
          if ("settled" === a) return e.hasAbandonedInFlightRounds() ? (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), void this.releaseRootPinWhenQuiet(e, Promise.resolve(), t)) : (this.noteIfLockReleased(e), void (await this.closeIndexSafely(t)));
          "timeout" === a && (this.onEngineWarn("teardown proceeding without a settled round; lock recovery deferred", void 0), this.markLockUnhealthy(e), this.watchDisposalForLockRelease(i, e), this.releaseRootPinWhenQuiet(e, i, t));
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
        releaseRootPinWhenQuiet(e, t, r) {
          const n = this.rootPin;
          this.rootPin = void 0;
          const s = n?.release.bind(n);
          void 0 !== n && (n.release = () => Promise.resolve()), (async () => {
            try {
              await t;
            } catch {}
            try {
              if (await e.whenAbandonedInFlightRoundsIdle(), void 0 !== r) try {
                r.close();
              } catch {}
            } catch {}
            await s?.();
          })();
        }
        async disposeEngine(e, t, r = !1) {
          if (t.flush && this.guardedPathsSafe({
            invalidateOnFailure: !1
          })) try {
            await e.dispose({
              deferLockRelease: r
            });
          } catch (e) {
            ku(this.onSyncErrorCallback, e);
          } else {
            try {
              await e.pause();
            } catch {}
            try {
              await e.dispose({
                deferLockRelease: r
              });
            } catch (e) {
              ku(this.onSyncErrorCallback, e);
            }
          }
        }
        abortActiveRound(e) {
          const t = Ju(e);
          this.activeRoundAbortController?.abort(new zi({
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
              ku(this.onSyncErrorCallback, e);
            }
          }
          try {
            t.close();
          } catch {}
          await this.releaseRootPin(), this.engine = void 0, this.index = void 0;
        }
        onEngineStateChanged(e) {
          if (ku(this.onStateChangedCallback, e), "passive" === e.toState && "lock_lost" === e.reason) {
            const e = this.pendingRelinquishCause ?? "engine";
            this.pendingRelinquishCause = void 0, this.emitLockRelinquished(e);
          }
          if ("passive" === e.toState && void 0 !== e.heldBy && this.emitLockContended(e.heldBy), "passive" === e.toState && this.markMirrorFromSharedIndex(), "running" === e.toState && !this.isClosing()) return this.clearFailureStreakStretch(), this.restorePassiveRetryInterval(), this.emitSessionState(), this.startPathSyncRequestPolling(), this.clearSyncTimer(), void ("passive" === e.fromState ? (this.consecutiveRoundFailures = 0, this.resetIdleStreak(), 0 === this.passiveCatchUpSuppressions && this.runSync({
            schedule: "explicit"
          })) : this.runSync());
          this.stopPathSyncRequestPolling();
        }
        async awaitLockHolderPathSync(e, t) {
          const r = await Os({
            filesDir: this.filesDir,
            relPaths: e
          });
          if (void 0 === r) return;
          const n = t?.passiveWaitTimeoutMs,
            s = Date.now(),
            o = await Us({
              filesDir: this.filesDir,
              requestId: r,
              pollMs: this.pathSyncRequestWaitPollMs,
              shouldAbort: () => !!this.isClosing() || "running" === this.engine?.getState() || void 0 !== n && Date.now() - s >= n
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
                return Fs({
                  filesDir: this.filesDir,
                  requestIds: [r]
                }), this.emitSyncMetrics(t, "explicit"), t;
              } catch (e) {
                return this.emitThrownSyncMetrics(e, "explicit"), this.invalidateRetiredRoot(e), void this.invalidateClosedIndex(e);
              }
            }
            if ("acked" === o) return {
              ...Ja("path"),
              walkMs: 0,
              hashMs: 0
            };
          }
        }
        startExclusiveMutationClaimPolling() {
          void 0 === this.lockOwnerId || this.exclusiveMutationClaimArmed || this.isClosing() || (this.armExclusiveMutationClaim(), this.checkExclusiveMutationClaim());
        }
        armExclusiveMutationClaim(e) {
          this.exclusiveMutationClaimArmed = !0, this.exclusiveMutationClaimDueAtMs = Go({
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
          const t = await fr({
            filesDir: this.filesDir
          });
          if (void 0 === t || t.windowId === e) return;
          const r = await this.forceSync();
          if (void 0 === r || r.errors.length > 0 || this.isClosing() || "running" !== this.engine?.getState()) return;
          const n = await fr({
            filesDir: this.filesDir
          });
          void 0 !== n && n.windowId !== e && (this.pendingRelinquishCause = "exclusive_claim", await this.relinquishEngineLock());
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
              const e = Ds({
                filesDir: this.filesDir
              });
              if (0 === e.length) return void this.clearPathSyncRequestDrainFailure();
              const t = new Set(),
                r = new Set();
              for (const n of e) {
                const e = "pull" === n.kind ? r : t;
                for (const t of n.relPaths) e.add(t);
              }
              if (!this.guardedPathsSafe({
                invalidateOnFailure: !0
              })) return;
              const n = this.engine;
              if (void 0 === n || "running" !== n.getState()) return;
              if (this.denialRemainingMs() > 0) return;
              try {
                const s = t.size > 0 ? await n.syncPaths([...t], {
                    lane: "path-yield"
                  }) : void 0,
                  o = this.pathsWithoutUnjournaledLocalDeletion([...r]),
                  i = o.length > 0 ? await n.pullPaths(o, {
                    lane: "path-yield"
                  }) : void 0,
                  a = new Set();
                let c = !1;
                for (const e of [s, i]) if (void 0 !== e) {
                  this.emitSyncMetrics(e, "explicit");
                  for (const t of e.errors) void 0 === t.relPath ? c = !0 : a.add(t.relPath);
                }
                const l = c ? [] : e.filter(e => e.relPaths.every(e => !a.has(e))).map(e => e.id);
                if (0 === l.length) return void this.notePathSyncRequestDrainFailure();
                this.clearPathSyncRequestDrainFailure(), Fs({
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
          const r = this.onWarnCallback;
          if (void 0 !== r) try {
            r(e, t);
          } catch {}
        }
        startVersionProbe() {
          const e = this.versionProbe;
          if (void 0 === e || !e.isEnabled()) return;
          if (this.isClosing() || void 0 !== this.syncing || this.followUpNeeded || void 0 !== this.backoffTimer || this.syncBackoff.failures > 0) return;
          const t = this.engine;
          if (void 0 === t || "running" !== t.getState()) return;
          const r = t.versionToProbe();
          if (void 0 === r) return;
          const n = this.client.versionProbeTarget?.({
            agentId: this.key
          });
          return void 0 !== n ? {
            version: r,
            roundGeneration: this.roundGeneration,
            result: e.probe({
              agentId: this.key,
              entry: {
                ...n,
                version: r
              }
            })
          } : void 0;
        }
        async runSyncAfterVersionProbe(e, t) {
          const r = await e.result;
          if (this.versionProbeInFlight = !1, this.roundGeneration !== e.roundGeneration || void 0 !== this.syncing || this.periodicSyncHeld) return;
          if (this.isClosing() || "running" !== this.engine?.getState()) return;
          const n = "unchanged" === r?.status && r.version === e.version && this.engine?.versionToProbe() === e.version;
          await this.runSync({
            schedule: t,
            ...(n ? {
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
        noteRoundForIdleStreak(e, t, r) {
          this.idleStreakEpoch === t && ("periodic" !== r && "idle" !== r || (!function (e) {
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
            r = Math.min(t, this.syncIdleMaxMs);
          return !Number.isFinite(r) || r <= this.syncDebounceMs ? {
            delayMs: this.syncDebounceMs,
            kind: "periodic"
          } : {
            delayMs: r,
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
          const r = e.kind ?? "periodic",
            n = e.schedule ?? ("explicit" === r ? "explicit" : "periodic");
          return void 0 !== this.syncing ? (this.followUpNeeded = !0, "explicit" === n && (this.followUpSchedule = "explicit"), "explicit" === r ? await this.getOrCreateExplicitFollowUpDeferred() : void 0) : this.skipDeniedSyncRound() ? void 0 : await this.executeSyncRound("explicit" === r, n, e.remoteUnchangedVersion);
        }
        async runFollowUpRound(e, t) {
          if (this.skipDeniedSyncRound()) return void this.resolveExplicitFollowUp(e, void 0);
          const r = await this.executeSyncRound(!0, t);
          if (this.resolveExplicitFollowUp(e, r), !this.isClosing() && void 0 === this.syncing && !this.syncScheduleArmed()) {
            const e = this.nextPeriodicDelay();
            this.scheduleSync(e.delayMs, e.kind);
          }
        }
        isRoundOwner(e, t) {
          return this.syncing === e && this.roundGeneration === t;
        }
        throwSupersededRound(e) {
          const t = e.reason;
          throw new zi({
            code: "round_aborted",
            message: "host resumed from suspend",
            ...(void 0 !== t ? {
              cause: t
            } : {})
          });
        }
        async forceSyncWithWatchdog(e, t, r, n) {
          const s = Fo(),
            o = Date.now(),
            i = this.syncRoundTimeoutMs,
            a = this.syncRoundProgressTimeoutMs,
            c = this.syncRoundHardCapMs > 0 ? this.syncRoundHardCapMs : i,
            l = a > 0;
          this.emitRoundLifecycle({
            kind: "started"
          });
          const u = e.forceSync({
            signal: t.signal,
            roundOwner: r,
            ...(void 0 !== n ? {
              remoteUnchangedVersion: n
            } : {})
          }).then(e => ({
            kind: "fulfilled",
            summary: e
          }), e => ({
            kind: "rejected",
            error: e
          }));
          if (!l && 0 === i) {
            const e = await u;
            return (t.signal.aborted || this.roundGeneration !== r) && (this.emitRoundLifecycle({
              kind: "aborted",
              durationMs: Fo() - s
            }), Pu(t.signal, e)), Cu(e);
          }
          let d = s;
          if (l) {
            const e = this.roundBodyStarted?.generation === r ? this.roundBodyStarted.at : void 0;
            if (void 0 === e) {
              const e = await Promise.race([this.waitForRoundBody(r).then(e => ({
                kind: "body",
                at: e
              })), u.then(e => ({
                kind: "settled",
                settled: e
              }))]);
              if ("settled" === e.kind) return this.roundBodyStartWaiters.delete(r), (t.signal.aborted || this.roundGeneration !== r) && (this.emitRoundLifecycle({
                kind: "aborted",
                durationMs: Fo() - s
              }), Pu(t.signal, e.settled)), Cu(e.settled);
              this.roundBodyStartWaiters.delete(r), this.roundGeneration !== r && this.throwSupersededRound(t.signal), d = e.at;
            } else d = e;
          }
          const p = this.resumeDetectionMode;
          let m,
            h = i,
            f = o,
            g = !1,
            y = !1,
            w = 0,
            v = 0,
            _ = 0,
            b = !1,
            S = d;
          for (;;) {
            if (l && !y) {
              const e = this.progressForGeneration(r)?.at ?? d;
              S = e;
              const t = e + a,
                n = c > 0 ? d + c : Number.POSITIVE_INFINITY,
                s = Math.min(t, n);
              h = Math.max(0, s - Fo()), f = Date.now(), m = n <= t ? "hard_cap" : "no_progress";
            } else y && (h = Eu, f = Date.now(), y = !1);
            const n = await Iu(u, h);
            if ("deadline" !== n.kind) return (t.signal.aborted || this.roundGeneration !== r) && (this.emitRoundLifecycle({
              kind: "aborted",
              durationMs: Fo() - s
            }), Pu(t.signal, n)), Cu(n);
            if (w = Fo() - d, this.roundGeneration !== r && this.throwSupersededRound(t.signal), l) {
              const t = this.progressForGeneration(r)?.at ?? d,
                n = c > 0 && w >= c;
              if (!n && t > S) continue;
              if (!n && (e.isRoundWaitingOnlyForQueueSlots() || e.isRoundRunningLocalWork())) {
                const e = Fo();
                this.roundProgress = {
                  at: e,
                  wallAt: Date.now(),
                  generation: r
                };
                continue;
              }
            }
            if ({
              wallElapsedMs: v,
              lateMs: _,
              late: b
            } = this.deadlineLateness({
              roundWallStartedAt: o,
              waitWallStartedAt: f,
              waitMs: h
            }), g || !this.shouldYieldLateDeadline(_, p)) break;
            g = !0, y = !0, this.emitRoundLifecycle({
              kind: "rearmed",
              durationMs: w,
              lateMs: _
            }), this.onEngineWarn(`round deadline slept through (lateMs=${Math.round(_)}); re-arming once`, void 0);
          }
          this.roundWatchdogTripped = !0;
          const k = e.describeRoundActivity();
          this.emitRoundLifecycle({
            kind: "timeout",
            durationMs: w,
            lateMs: _,
            late: b,
            ...(void 0 !== m ? {
              reason: m
            } : {}),
            ...(void 0 !== k ? {
              activity: k
            } : {})
          });
          const x = "hard_cap" === m ? c : "no_progress" === m ? a : i,
            E = new zi({
              code: "round_aborted",
              timeoutClass: "round",
              message: "hard_cap" === m ? `sync round reached its ${x}ms hard cap` : "no_progress" === m ? `sync round made no progress for ${x}ms` : `sync round stalled after ${x}ms`
            }),
            I = void 0 !== m ? `, reason=${m}` : "",
            T = Tu(k),
            C = "" === T ? "" : `, ${T}`;
          this.onEngineWarn(`round stalled after ${x}ms (elapsedMs=${Math.round(w)}, wallElapsedMs=${Math.round(v)}, lateMs=${Math.round(_)}, late=${b}${I}${C})`, void 0), t.abort(E), this.abortYieldedPathRounds && e.abortParkedYieldRound(new zi({
            code: "round_aborted",
            message: Ka,
            cause: E
          })), this.emitRoundLifecycle({
            kind: "aborted",
            durationMs: w
          });
          const P = await Iu(u, this.syncRoundUnwindTimeoutMs);
          if ("fulfilled" === P.kind) return this.roundGeneration !== r && this.throwSupersededRound(t.signal), this.roundUnwound = !0, P.summary;
          if ("rejected" === P.kind) throw this.roundGeneration !== r && this.throwSupersededRound(t.signal), this.roundUnwound = !0, P.error;
          const A = this.unwindHardCapMs(),
            R = A - this.syncRoundUnwindTimeoutMs,
            M = R > 0 ? await Iu(u, R) : {
              kind: "deadline"
            };
          if ("fulfilled" === M.kind) return this.roundGeneration !== r && this.throwSupersededRound(t.signal), this.roundUnwound = !0, M.summary;
          if ("rejected" === M.kind) throw this.roundGeneration !== r && this.throwSupersededRound(t.signal), this.roundUnwound = !0, M.error;
          this.roundGeneration !== r && this.throwSupersededRound(t.signal), this.roundUnwound = !1;
          const J = Tu(e.describeRoundActivity());
          throw e.releaseWedgedRoundChain(), this.markLockUnhealthy(e), this.noteOrphanedRound(e), new zi({
            code: "round_aborted",
            cause: E,
            timeoutClass: "round",
            message: `sync round did not unwind within ${A}ms${"" === J ? "" : ` (${J})`}`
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
          const r = setTimeout(() => {
            this.orphanCapTimer === r && (this.orphanCapTimer = void 0), this.onOrphanCap(e, t);
          }, this.orphanMaxAgeMs);
          r.unref?.(), this.orphanCapTimer = r;
        }
        onOrphanCap(e, t) {
          if (this.orphanedAtMs !== t || this.engine !== e || this.isClosing() || !e.hasAbandonedInFlightRounds()) return;
          const r = Date.now() - t;
          this.orphanedAtMs = void 0, this.orphanEngine = void 0, this.emitOrphanAge("orphan_timeout", r);
          const n = this.index;
          this.index = void 0;
          try {
            n?.close();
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
          const t = Fo();
          this.roundBodyStarted = {
            at: t,
            wallAt: Date.now(),
            generation: e
          }, this.roundProgress = this.roundBodyStarted;
          const r = this.roundBodyStartWaiters.get(e);
          if (void 0 !== r) {
            this.roundBodyStartWaiters.delete(e);
            for (const e of r) e(t);
          }
        }
        waitForRoundBody(e) {
          const t = this.roundBodyStarted;
          return t?.generation === e ? Promise.resolve(t.at) : new Promise(t => {
            const r = this.roundBodyStarted;
            if (r?.generation === e) return void t(r.at);
            const n = this.roundBodyStartWaiters.get(e) ?? [];
            n.push(t), this.roundBodyStartWaiters.set(e, n);
          });
        }
        progressForGeneration(e) {
          const t = this.roundProgress;
          if (void 0 !== t && t.generation === e) return t;
        }
        deadlineLateness(e) {
          const t = Date.now(),
            r = t - e.roundWallStartedAt,
            n = Math.max(0, t - e.waitWallStartedAt - e.waitMs);
          return {
            wallElapsedMs: r,
            lateMs: n,
            late: n > this.lateDeadlineThresholdMs()
          };
        }
        lateDeadlineThresholdMs() {
          return this.resumeGapThresholdMs > 0 ? this.resumeGapThresholdMs : ql.resumeGapThresholdMs;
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
            r = Math.max(e, t);
          return r > 0 ? r : this.syncBackoffMaxMs;
        }
        armFailureStreakVacancyProbe() {
          this.clearFailureStreakVacancyProbe();
          const e = this.failureStreakStretchMs();
          if (e <= 0 || this.isClosing() || "passive" !== this.engine?.getState()) return;
          const t = Math.min(e, this.vacancyProbeDelayMs()),
            r = setTimeout(() => {
              this.failureStreakVacancyTimer === r && (this.failureStreakVacancyTimer = void 0, this.probeFailureStreakVacancy());
            }, t);
          r.unref?.(), this.failureStreakVacancyTimer = r;
        }
        clearFailureStreakVacancyProbe() {
          void 0 !== this.failureStreakVacancyTimer && (clearTimeout(this.failureStreakVacancyTimer), this.failureStreakVacancyTimer = void 0);
        }
        async probeFailureStreakVacancy() {
          this.isClosing() || this.failureStreakStretchMs() <= 0 || "passive" === this.engine?.getState() && (await this.recontendForLock(), this.isClosing() || this.failureStreakStretchMs() <= 0 || "passive" !== this.engine?.getState() || this.armFailureStreakVacancyProbe());
        }