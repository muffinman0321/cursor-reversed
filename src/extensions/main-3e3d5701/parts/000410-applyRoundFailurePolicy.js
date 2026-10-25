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
        async executeSyncRound(e, t = "periodic", r) {
          if (this.isClosing()) return;
          const n = this.engine;
          if (void 0 === n || "running" !== n.getState()) return;
          if (!this.guardedPathsSafe({
            invalidateOnFailure: !0
          })) return;
          let s, o;
          this.currentRoundSchedule = t;
          const i = this.idleStreakEpoch;
          !this.suppressNextIdleNote || "periodic" !== t && "idle" !== t || (this.suppressNextIdleNote = !1, this.idleStreakEpoch += 1);
          const a = new AbortController();
          this.activeRoundAbortController = a, this.roundWatchdogTripped = !1, this.roundUnwound = !0, this.activeRoundResumeRecoveryPending = !1;
          const c = ++this.roundGeneration;
          let l, u;
          l = (async () => {
            let u = !1,
              d = !1;
            try {
              const e = await this.forceSyncWithWatchdog(n, a, c, r);
              if (s = e, this.lastSummary = e, e.listingComplete ? this.markMirror("synced") : e.errors.length > 0 && this.markMirror("sync-failed"), this.emitSyncMetrics(e), ku(this.onSyncSummaryCallback, e), e.errors.length > 0) {
                u = !0;
                for (const t of e.errors) ku(this.onSyncErrorCallback, t);
              }
              this.isRoundOwner(l, c) && (await this.applyRoundFailurePolicy({
                roundFailed: e.errors.length > 0,
                failureTimeoutClassified: (p = e.errors, p.length > 0 && p.every(e => !("round_aborted" === e.code && Ju(e.message) || "round" !== e.timeoutClass && "rpc" !== e.timeoutClass))),
                countsTowardStreak: e.errors.length > 0 && !e.listingComplete
              }));
            } catch (e) {
              if (bi(e)) d = !0, s = void 0;else {
                u = !Bu(e), s = void 0, u && this.markMirror("sync-failed");
                const t = this.activeRoundResumeRecoveryPending;
                this.invalidateRetiredRoot(e), this.invalidateClosedIndex(e, {
                  promise: l,
                  generation: c
                }), t || function (e) {
                  return Ou(e, Mu);
                }(e) || (this.emitThrownSyncMetrics(e), ku(this.onSyncErrorCallback, e)), this.isRoundOwner(l, c) && (await this.applyRoundFailurePolicy({
                  roundFailed: !0,
                  failureTimeoutClassified: Ru(e),
                  countsTowardStreak: u && !(e instanceof zi && "lock_held_by_other" === e.code)
                }));
              }
            } finally {
              if (this.activeRoundAbortController === a && (this.activeRoundAbortController = void 0), this.syncing === l) {
                this.syncing = void 0;
                let r = this.syncDebounceMs,
                  n = "periodic";
                if (this.resumeBackoffResetPending) this.resumeBackoffResetPending = !1, this.syncBackoff.recordSuccess();else if (u) this.resetIdleStreak(), r = this.delayAfterRoundFailure(), n = "backoff", this.failureStreakStretchMs() > 0 && "passive" === this.engine?.getState() && !this.isClosing() && this.armFailureStreakVacancyProbe();else if (d) void 0 !== this.mintGate && this.mintGate.remainingMs <= 0 && this.restorePassiveRetryInterval();else if (this.syncBackoff.recordSuccess(), this.clearFailureStreakStretch(), this.restorePassiveRetryInterval(), this.noteRoundForIdleStreak(s, i, t), "periodic" === n) {
                  const e = this.nextPeriodicDelay();
                  r = e.delayMs, n = e.kind;
                }
                if (this.isClosing()) this.followUpNeeded && (this.followUpNeeded = !1, this.cancelQueuedExplicitFollowUp());else if (this.resumeRecoveryInProgress) d && (this.followUpNeeded = !0), d && e && (o = this.getOrCreateExplicitFollowUpDeferred());else if (d && (this.followUpNeeded = !0), d && e && (o = this.getOrCreateExplicitFollowUpDeferred()), this.followUpNeeded) {
                  this.followUpNeeded = !1;
                  const e = this.takeExplicitFollowUpDeferred(),
                    t = this.followUpSchedule ?? "periodic";
                  this.followUpSchedule = void 0, this.runFollowUpRound(e, t);
                } else this.scheduleSync(r, n);
              }
            }
            var p;
          })(), this.syncing = l;
          const d = new Promise(e => {
            u = e;
          });
          this.abandonActiveRoundOwner = u, this.activeRoundAbandoned = d;
          try {
            await Promise.race([l, d]);
          } finally {
            this.abandonActiveRoundOwner === u && (this.abandonActiveRoundOwner = void 0, this.activeRoundAbandoned = void 0);
          }
          return void 0 !== o ? await o : e ? s : void 0;
        }
        assertPathsSafe() {
          this.validatePathsHook();
        }
        invalidateClosedIndex(e, t) {
          !this.indexClosedInvalidatesSession || this.indexClosedInvalidationStarted || this.isClosing() || void 0 !== t && !this.isRoundOwner(t.promise, t.generation) || !li(e) || (this.indexClosedInvalidationStarted = !0, this.beginTeardown({
            kind: "invalidate",
            options: {
              flush: !1
            },
            reason: "index_closed"
          }));
        }
        invalidateRetiredRoot(e) {
          if (!this.rootRetiredInvalidationStarted && function (e) {
            let t = e;
            const r = new Set();
            for (; "object" == typeof t && null !== t && !r.has(t);) {
              if (r.add(t), t instanceof zi && "root_retired" === t.code) return !0;
              t = "cause" in t ? t.cause : void 0;
            }
            return !1;
          }(e)) {
            this.rootRetiredInvalidationStarted = !0;
            try {
              const e = this.rootRetiredPinned(),
                t = this.rootRetiredRootState(),
                r = this.rootRetiredEvictedTree(),
                n = this.storeEvictionContext?.evictionMode() ?? "unknown";
              this.metricsEmitter?.recordRootRetired?.({
                agentId: this.key,
                pinned: e,
                rootState: t,
                evictedTree: r,
                evictionMode: n
              }), this.onEngineWarn(`root retired mountKey=${this.key} pinned=${e} root_state=${t} evicted_tree=${r} eviction_mode=${n}`, void 0);
            } catch (e) {
              this.onEngineWarn(`root retired detail failed for mountKey=${this.key}`, e);
            }
            this.beginTeardown({
              kind: "invalidate",
              options: {
                flush: !1
              },
              reason: "root_retired"
            });
          }
        }
        rootRetiredPinned() {
          if (this.isClosing()) return "released";
          const e = this.rootPin;
          if (void 0 === e) return "none";
          if (!e.acquired) return "not_acquired";
          if (void 0 === e.path) throw new Error("acquired store pin has no path");
          try {
            return p.lstatSync(e.path), "held";
          } catch (e) {
            if ("ENOENT" === Du(e)) return "held_file_missing";
            throw e;
          }
        }
        rootRetiredRootState() {
          const e = _o(this.rootIdPath);
          if ("unreadable" === e.kind) return "unreadable";
          if ("present" === e.kind) return e.rootId === this.boundRootId ? "same" : "replaced";
          const t = h.dirname(h.dirname(this.rootIdPath)),
            r = h.dirname(this.rootIdPath);
          return qu(t) ? "root_missing" : qu(r) ? "sync_missing" : "id_missing";
        }
        rootRetiredEvictedTree() {
          const e = this.storeEvictionContext;
          if (void 0 === e) return "unknown";
          const t = hc({
            storesRoot: e.storesRoot,
            mountKey: this.key
          });
          return "evicted" === t.kind ? t.evictedAtMs >= this.openedAtMs ? "evicted_after_open" : "evicted_before_open" : "recovered" === t.kind ? "recovered" : "none" === t.kind ? "none" : "unknown";
        }
        guardedPathsSafe(e) {
          try {
            return this.validatePathsHook(), !0;
          } catch (t) {
            return e.invalidateOnFailure && this.beginTeardown({
              kind: "invalidate",
              options: {
                flush: !1
              },
              reason: String(t)
            }), !1;
          }
        }
        delayAfterRoundFailure() {
          const e = this.syncBackoff.recordFailure(),
            t = this.denialRemainingMs(),
            r = this.failureStreakStretchMs();
          let n = e;
          if (void 0 !== this.mintGate || r > 0) {
            const s = this.mintGate?.remainingMs ?? 0,
              o = Math.max(s, t, r);
            o <= 0 ? this.restorePassiveRetryInterval() : (this.extendPassiveRetryInterval(o), n = Math.max(e, o));
          } else t > 0 && (n = Math.max(e, t));
          return t <= 0 ? n : Math.min(bu, Math.max(n, t));
        }
        skipDeniedSyncRound() {
          if (!0 !== this.skipDeniedMountSync?.()) return !1;
          const e = this.mintDeniedUntilMs?.(),
            t = Date.now();
          if (void 0 === e || !(e > t)) return this.loggedDenialUntilMs = void 0, !1;
          if (this.loggedDenialUntilMs !== e) {
            this.loggedDenialUntilMs = e;
            const t = Number.isFinite(e) ? new Date(e).toISOString() : "session stand-down";
            this.onEngineWarn(`sync denied until ${t}`, void 0);
          }
          if (this.emitSyncRoundSkipped("denied"), "opening" === this.mirrorSyncState && this.markMirror("sync-failed"), Number.isFinite(e)) {
            const r = Math.min(Math.max(1, e - t), bu);
            this.scheduleSync(r, "backoff");
          } else this.clearSyncTimer();
          return !0;
        }
        isSyncRoundDenied() {
          return this.denialRemainingMs() > 0;
        }
        denialRemainingMs() {
          if (!0 !== this.skipDeniedMountSync?.()) return 0;
          const e = this.mintDeniedUntilMs?.(),
            t = Date.now();
          return void 0 !== e && e > t ? Number.isFinite(e) ? e - t : bu : 0;
        }
        emitSyncRoundSkipped(e) {
          try {
            this.metricsEmitter?.syncRoundSkipped?.({
              agentId: this.key,
              reason: e
            });
          } catch {}
        }
        extendPassiveRetryInterval(e) {
          const t = this.passiveRetryIntervalMs ?? 0;
          this.engine?.setPassiveRetryIntervalMs(Math.max(t, e));
        }
        restorePassiveRetryInterval() {
          const e = this.failureStreakStretchMs();
          (void 0 !== this.passiveRetryIntervalMs || e > 0) && this.engine?.setPassiveRetryIntervalMs(Math.max(this.passiveRetryIntervalMs ?? 0, e));
        }
        emitSyncMetrics(e, t) {
          const r = this.metricsEmitter;
          if (void 0 === r) return;
          if (0 === e.durationMs && 0 === e.errors.length && !e.listingComplete) return;
          const n = Fo();
          this.recordFinishedListing(e, n);
          const s = this.elapsedSinceListingComplete(n);
          try {
            yi({
              agentId: this.key,
              summary: e,
              metricsEmitter: r,
              listener: r,
              pathHashSalt: this.pathHashSalt,
              sinceLastSuccessMs: s
            }), this.emitRoundSchedule(t);
          } catch {}
        }
        emitIndexLookupClosed() {
          if (!this.indexLookupClosedEmitted) {
            this.indexLookupClosedEmitted = !0;
            try {
              this.metricsEmitter?.recordIndexLookupClosed?.({
                agentId: this.key
              });
            } catch {}
          }
        }
        emitSessionState() {
          try {
            this.metricsEmitter?.onSessionState?.({
              agentId: this.key,
              state: this.conversationActivity
            });
          } catch {}
        }
        emitRoundSchedule(e) {
          try {
            this.metricsEmitter?.onSyncRound?.({
              agentId: this.key,
              schedule: e ?? this.currentRoundSchedule
            });
          } catch {}
        }
        emitRoundLifecycle(e) {
          try {
            this.metricsEmitter?.onRoundLifecycle?.({
              agentId: this.key,
              ...e
            });
          } catch {}
        }
        emitLockEvent(e) {
          try {
            this.metricsEmitter?.onLockEvent?.({
              agentId: this.key,
              kind: e
            });
          } catch {}
        }
        emitLockRelinquished(e) {
          try {
            this.metricsEmitter?.onLockEvent?.({
              agentId: this.key,
              kind: "lock_relinquished",
              cause: e
            });
          } catch {}
        }
        emitLockContended(e) {
          const t = "ide" === e.kind || "cli" === e.kind || "private_worker" === e.kind ? e.kind : "unknown";
          try {
            this.metricsEmitter?.onLockEvent?.({
              agentId: this.key,
              kind: "lock_contended",
              holderKind: t,
              samePid: e.samePid
            });
          } catch {}
        }
        emitResumeDetected(e) {
          const t = {
            agentId: this.key,
            gapMs: e
          };
          ku(this.onResumeDetectedCallback, t);
          try {
            this.metricsEmitter?.onResumeDetected?.(t);
          } catch {}
        }
        emitThrownSyncMetrics(e, t) {
          const r = this.metricsEmitter;
          if (void 0 === r) return;
          const n = e instanceof zi ? e.code : li(e) ? "index_closed" : "unknown",
            s = "unknown" === n ? function (e) {
              if (e instanceof Error) {
                for (const [t, r] of Fu) if (e instanceof t) return r;
                return e instanceof ne.T ? "ConnectError" : Nu.test(e.name) ? e.name : "Error";
              }
            }(e) : void 0,
            o = Bu(e) ? void 0 : e instanceof zi && void 0 !== e.timeoutClass ? e.timeoutClass : Uu(e) ? "rpc" : void 0,
            i = this.elapsedSinceListingComplete(Fo());
          try {
            this.emitRoundSchedule(t), r.onError?.({
              agentId: this.key,
              op: "unknown",
              errorClass: n,
              ...(void 0 !== s ? {
                errorName: s
              } : {}),
              ...(void 0 !== o ? {
                timeoutClass: o
              } : {})
            }), r.onRoundCompleted?.({
              agentId: this.key,
              durationMs: 0,
              filesPushed: 0,
              filesPulled: 0,
              filesSkipped: 0,
              bytesPushed: 0,
              bytesPulled: 0,
              refusals: 0,
              filesConflicted: 0,
              identicalContentConflictsSuppressed: 0,
              conflictProtectionDowngrades: 0,
              legacyProbes: 0,
              pushEntriesParked: 0,
              pullsDeferred: 0,
              pullsSkippedPendingDelete: 0,
              filesDeletedRemote: 0,
              filesDeletedLocal: 0,
              deleteConflicts: 0,
              scanDeletesJournaled: 0,
              recoveryDisarms: 0,
              filesRootDevRenumbers: 0,
              identityRecoveryWipeFailed: !1,
              legacyRowsRestored: 0,
              listingComplete: !1,
              errorCount: 1,
              failed: !0,
              walkMs: 0,
              hashMs: 0,
              presignMs: 0,
              uploadMs: 0,
              listMs: 0,
              downloadMs: 0,
              scope: "full",
              ...(void 0 !== i ? {
                sinceLastSuccessMs: i
              } : {})
            });
          } catch {}
        }
        recordFinishedListing(e, t) {
          e.listingComplete && "full" === (e.scope ?? "full") && (this.lastListingCompleteMonoMs = t);
        }
        elapsedSinceListingComplete(e) {
          const t = this.lastListingCompleteMonoMs;
          if (void 0 !== t) return Math.max(0, e - t);
        }