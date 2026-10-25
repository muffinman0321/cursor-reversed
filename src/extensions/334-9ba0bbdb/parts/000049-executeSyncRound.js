async executeSyncRound(e, t = "periodic", i) {
        if (this.isClosing()) return;
        const s = this.engine;
        if (void 0 === s || "running" !== s.getState()) return;
        if (!this.guardedPathsSafe({
          invalidateOnFailure: !0
        })) return;
        let n, r;
        this.currentRoundSchedule = t;
        const o = this.idleStreakEpoch;
        !this.suppressNextIdleNote || "periodic" !== t && "idle" !== t || (this.suppressNextIdleNote = !1, this.idleStreakEpoch += 1);
        const a = new AbortController();
        this.activeRoundAbortController = a, this.roundWatchdogTripped = !1, this.roundUnwound = !0, this.activeRoundResumeRecoveryPending = !1;
        const d = ++this.roundGeneration;
        let l, c;
        l = (async () => {
          let c = !1,
            h = !1;
          try {
            const e = await this.forceSyncWithWatchdog(s, a, d, i);
            if (n = e, this.lastSummary = e, e.listingComplete ? this.markMirror("synced") : e.errors.length > 0 && this.markMirror("sync-failed"), this.emitSyncMetrics(e), lc(this.onSyncSummaryCallback, e), e.errors.length > 0) {
              c = !0;
              for (const t of e.errors) lc(this.onSyncErrorCallback, t);
            }
            this.isRoundOwner(l, d) && (await this.applyRoundFailurePolicy({
              roundFailed: e.errors.length > 0,
              failureTimeoutClassified: (u = e.errors, u.length > 0 && u.every(e => !("round_aborted" === e.code && Mc(e.message) || "round" !== e.timeoutClass && "rpc" !== e.timeoutClass))),
              countsTowardStreak: e.errors.length > 0 && !e.listingComplete
            }));
          } catch (e) {
            if (oo(e)) h = !0, n = void 0;else {
              c = !wc(e), n = void 0, c && this.markMirror("sync-failed");
              const t = this.activeRoundResumeRecoveryPending;
              this.invalidateRetiredRoot(e), this.invalidateClosedIndex(e, {
                promise: l,
                generation: d
              }), t || function (e) {
                return Sc(e, vc);
              }(e) || (this.emitThrownSyncMetrics(e), lc(this.onSyncErrorCallback, e)), this.isRoundOwner(l, d) && (await this.applyRoundFailurePolicy({
                roundFailed: !0,
                failureTimeoutClassified: yc(e),
                countsTowardStreak: c && !(e instanceof Ao && "lock_held_by_other" === e.code)
              }));
            }
          } finally {
            if (this.activeRoundAbortController === a && (this.activeRoundAbortController = void 0), this.syncing === l) {
              this.syncing = void 0;
              let i = this.syncDebounceMs,
                s = "periodic";
              if (this.resumeBackoffResetPending) this.resumeBackoffResetPending = !1, this.syncBackoff.recordSuccess();else if (c) this.resetIdleStreak(), i = this.delayAfterRoundFailure(), s = "backoff", this.failureStreakStretchMs() > 0 && "passive" === this.engine?.getState() && !this.isClosing() && this.armFailureStreakVacancyProbe();else if (h) void 0 !== this.mintGate && this.mintGate.remainingMs <= 0 && this.restorePassiveRetryInterval();else if (this.syncBackoff.recordSuccess(), this.clearFailureStreakStretch(), this.restorePassiveRetryInterval(), this.noteRoundForIdleStreak(n, o, t), "periodic" === s) {
                const e = this.nextPeriodicDelay();
                i = e.delayMs, s = e.kind;
              }
              if (this.isClosing()) this.followUpNeeded && (this.followUpNeeded = !1, this.cancelQueuedExplicitFollowUp());else if (this.resumeRecoveryInProgress) h && (this.followUpNeeded = !0), h && e && (r = this.getOrCreateExplicitFollowUpDeferred());else if (h && (this.followUpNeeded = !0), h && e && (r = this.getOrCreateExplicitFollowUpDeferred()), this.followUpNeeded) {
                this.followUpNeeded = !1;
                const e = this.takeExplicitFollowUpDeferred(),
                  t = this.followUpSchedule ?? "periodic";
                this.followUpSchedule = void 0, this.runFollowUpRound(e, t);
              } else this.scheduleSync(i, s);
            }
          }
          var u;
        })(), this.syncing = l;
        const h = new Promise(e => {
          c = e;
        });
        this.abandonActiveRoundOwner = c, this.activeRoundAbandoned = h;
        try {
          await Promise.race([l, h]);
        } finally {
          this.abandonActiveRoundOwner === c && (this.abandonActiveRoundOwner = void 0, this.activeRoundAbandoned = void 0);
        }
        return void 0 !== r ? await r : e ? n : void 0;
      }
      assertPathsSafe() {
        this.validatePathsHook();
      }
      invalidateClosedIndex(e, t) {
        !this.indexClosedInvalidatesSession || this.indexClosedInvalidationStarted || this.isClosing() || void 0 !== t && !this.isRoundOwner(t.promise, t.generation) || !Vr(e) || (this.indexClosedInvalidationStarted = !0, this.beginTeardown({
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
          const i = new Set();
          for (; "object" == typeof t && null !== t && !i.has(t);) {
            if (i.add(t), t instanceof Ao && "root_retired" === t.code) return !0;
            t = "cause" in t ? t.cause : void 0;
          }
          return !1;
        }(e)) {
          this.rootRetiredInvalidationStarted = !0;
          try {
            const e = this.rootRetiredPinned(),
              t = this.rootRetiredRootState(),
              i = this.rootRetiredEvictedTree(),
              s = this.storeEvictionContext?.evictionMode() ?? "unknown";
            this.metricsEmitter?.recordRootRetired?.({
              agentId: this.key,
              pinned: e,
              rootState: t,
              evictedTree: i,
              evictionMode: s
            }), this.onEngineWarn(`root retired mountKey=${this.key} pinned=${e} root_state=${t} evicted_tree=${i} eviction_mode=${s}`, void 0);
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
          return u.lstatSync(e.path), "held";
        } catch (e) {
          if ("ENOENT" === Pc(e)) return "held_file_missing";
          throw e;
        }
      }
      rootRetiredRootState() {
        const e = or(this.rootIdPath);
        if ("unreadable" === e.kind) return "unreadable";
        if ("present" === e.kind) return e.rootId === this.boundRootId ? "same" : "replaced";
        const t = f.dirname(f.dirname(this.rootIdPath)),
          i = f.dirname(this.rootIdPath);
        return bc(t) ? "root_missing" : bc(i) ? "sync_missing" : "id_missing";
      }
      rootRetiredEvictedTree() {
        const e = this.storeEvictionContext;
        if (void 0 === e) return "unknown";
        const t = ed({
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
          i = this.failureStreakStretchMs();
        let s = e;
        if (void 0 !== this.mintGate || i > 0) {
          const n = this.mintGate?.remainingMs ?? 0,
            r = Math.max(n, t, i);
          r <= 0 ? this.restorePassiveRetryInterval() : (this.extendPassiveRetryInterval(r), s = Math.max(e, r));
        } else t > 0 && (s = Math.max(e, t));
        return t <= 0 ? s : Math.min(ac, Math.max(s, t));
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
          const i = Math.min(Math.max(1, e - t), ac);
          this.scheduleSync(i, "backoff");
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
        return void 0 !== e && e > t ? Number.isFinite(e) ? e - t : ac : 0;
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
        const i = this.metricsEmitter;
        if (void 0 === i) return;
        if (0 === e.durationMs && 0 === e.errors.length && !e.listingComplete) return;
        const s = Rr();
        this.recordFinishedListing(e, s);
        const n = this.elapsedSinceListingComplete(s);
        try {
          io({
            agentId: this.key,
            summary: e,
            metricsEmitter: i,
            listener: i,
            pathHashSalt: this.pathHashSalt,
            sinceLastSuccessMs: n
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
        lc(this.onResumeDetectedCallback, t);
        try {
          this.metricsEmitter?.onResumeDetected?.(t);
        } catch {}
      }
      emitThrownSyncMetrics(e, t) {
        const i = this.metricsEmitter;
        if (void 0 === i) return;
        const s = e instanceof Ao ? e.code : Vr(e) ? "index_closed" : "unknown",
          n = "unknown" === s ? function (e) {
            if (e instanceof Error) {
              for (const [t, i] of kc) if (e instanceof t) return i;
              return e instanceof H.T ? "ConnectError" : Rc.test(e.name) ? e.name : "Error";
            }
          }(e) : void 0,
          r = wc(e) ? void 0 : e instanceof Ao && void 0 !== e.timeoutClass ? e.timeoutClass : Ic(e) ? "rpc" : void 0,
          o = this.elapsedSinceListingComplete(Rr());
        try {
          this.emitRoundSchedule(t), i.onError?.({
            agentId: this.key,
            op: "unknown",
            errorClass: s,
            ...(void 0 !== n ? {
              errorName: n
            } : {}),
            ...(void 0 !== r ? {
              timeoutClass: r
            } : {})
          }), i.onRoundCompleted?.({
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
            ...(void 0 !== o ? {
              sinceLastSuccessMs: o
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