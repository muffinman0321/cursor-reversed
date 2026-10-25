class ys {
      constructor(e, t, i) {
        this.db = e, this.opened = t, this.version = i, this.closed = !1;
      }
      journalMode() {
        this.assertOpen();
        const e = this.db.pragma("journal_mode", {
          simple: !0
        });
        return "string" == typeof e ? e : "";
      }
      getMeta(e) {
        this.assertOpen();
        const t = this.db.prepare("SELECT value FROM meta WHERE key = ?").get(e);
        return t?.value;
      }
      listFiles() {
        if (this.assertOpen(), !this.hasTable("files")) throw new Ms("agent store index has no files table");
        const e = this.columnNames("files"),
          t = e.has("last_synced_sha") ? "last_synced_sha" : e.has("last_seen_sha") ? "last_seen_sha" : void 0;
        if (void 0 === t || !e.has("rel_path") || !e.has("size")) throw new Ms("agent store index files table is missing its content columns");
        return this.db.prepare(`\n      SELECT\n        rel_path,\n        ${t} AS last_synced_sha,\n        ${e.has("last_seen_etag") ? "last_seen_etag" : "NULL"} AS last_seen_etag,\n        size,\n        ${e.has("last_synced_ms") ? "last_synced_ms" : "0"} AS last_synced_ms,\n        ${e.has("direction") ? "direction" : "'pulled'"} AS direction,\n        ${e.has("state") ? "state" : "'live'"} AS state,\n        ${e.has("tombstone_etag") ? "tombstone_etag" : "NULL"} AS tombstone_etag,\n        ${e.has("deleted_at_ms") ? "deleted_at_ms" : "NULL"} AS deleted_at_ms,\n        ${e.has("stat_size") ? "stat_size" : "NULL"} AS stat_size,\n        ${e.has("stat_mtime_ns") ? "stat_mtime_ns" : "NULL"} AS stat_mtime_ns,\n        ${e.has("stat_ctime_ns") ? "stat_ctime_ns" : "NULL"} AS stat_ctime_ns,\n        ${e.has("stat_ino") ? "stat_ino" : "NULL"} AS stat_ino,\n        ${e.has("stat_dev") ? "stat_dev" : "NULL"} AS stat_dev,\n        ${e.has("stat_recorded_ms") ? "stat_recorded_ms" : "NULL"} AS stat_recorded_ms\n      FROM files\n      ORDER BY rel_path ASC\n    `).all().map(vs);
      }
      listPendingDeletes() {
        if (this.assertOpen(), !this.hasTable("pending_deletes")) return [];
        const e = this.columnNames("pending_deletes");
        if (!e.has("rel_path") || !e.has("base_etag")) throw new Ms("agent store index pending_deletes table is missing its columns");
        return this.db.prepare(`\n      SELECT\n        rel_path,\n        base_etag,\n        ${e.has("requested_at_ms") ? "requested_at_ms" : "0"} AS requested_at_ms,\n        ${e.has("mutation_id") ? "mutation_id" : "NULL"} AS mutation_id\n      FROM pending_deletes\n      ORDER BY rel_path ASC\n    `).all().map(e => ({
          relPath: e.rel_path,
          baseEtag: e.base_etag,
          requestedAtMs: e.requested_at_ms,
          ...(null === e.mutation_id ? {} : {
            mutationId: e.mutation_id
          })
        }));
      }
      listPendingRmdirs() {
        if (this.assertOpen(), !this.hasTable("pending_rmdirs")) return [];
        return this.db.prepare("\n      SELECT rel_path, requested_at_ms\n      FROM pending_rmdirs\n      ORDER BY rel_path ASC\n    ").all().map(e => ({
          relPath: e.rel_path,
          requestedAtMs: e.requested_at_ms
        }));
      }
      close() {
        this.closed || (this.closed = !0, this.db.close(), this.opened.close());
      }
      assertOpen() {
        if (this.closed) throw new Error("agent store audit index is closed");
      }
      hasTable(e) {
        return void 0 !== this.db.prepare("SELECT 1 AS ok FROM sqlite_master WHERE type = 'table' AND name = ?").get(e);
      }
      columnNames(e) {
        const t = "files" === e ? "PRAGMA table_info(files)" : "pending_deletes" === e ? "PRAGMA table_info(pending_deletes)" : "PRAGMA table_info(pending_rmdirs)",
          i = this.db.prepare(t).all();
        return new Set(i.map(e => e.name));
      }
    }
    function vs(e) {
      if ("pulled" !== e.direction && "pushed" !== e.direction) throw new Ms(`agent store index has an unknown direction: ${e.direction}`);
      if ("live" !== e.state && "tombstoned" !== e.state) throw new Ms(`agent store index has an unknown file state: ${e.state}`);
      const t = Bi(e);
      return {
        relPath: e.rel_path,
        lastSyncedSha: e.last_synced_sha,
        lastSeenEtag: e.last_seen_etag ?? void 0,
        size: e.size,
        lastSyncedMs: e.last_synced_ms,
        direction: e.direction,
        state: e.state,
        tombstoneEtag: e.tombstone_etag ?? void 0,
        deletedAtMs: e.deleted_at_ms ?? void 0,
        ...(void 0 === t ? {} : {
          recordedStat: t
        })
      };
    }
    class Ms extends Error {
      constructor(e) {
        super(e), this.code = "audit_unreadable", this.name = "AuditReadError";
      }
    }
    function Ss(e) {
      return e instanceof Error && "string" == typeof e.code;
    }
    var ws = i(61933);
    function Ps(e) {
      return "lazy" !== e.policy ? {
        action: "mount",
        reason: e.reason
      } : !0 === e.resumeRequested || e.indexPopulated || (0, ws.PZ)(e.agentId) ? {
        action: "mount",
        reason: "resume"
      } : {
        action: "defer"
      };
    }
    const bs = Object.freeze({
      onDiskFull() {},
      onSymlinkRefused() {},
      onNetworkError() {},
      onThrottled() {},
      onMintGateStateChanged() {},
      onRoundCompleted() {},
      onSyncRound() {},
      onSessionState() {},
      onRoundLifecycle() {},
      syncRoundSkipped() {},
      onLockEvent() {},
      onBlobTransferTiming() {},
      onResumeDetected() {},
      onDirtyPassiveStalled() {},
      onSchedulerTick() {},
      onVersionProbeBatch() {},
      onError() {},
      recordIndexLookupClosed() {},
      onConflict() {},
      recordMountRequested() {},
      recordMountOutcome() {},
      recordWriteBarrier() {},
      recordCitationStarted() {},
      recordCitationResolution() {},
      recordCitationStaleness() {},
      recordStatFastPath() {},
      recordMultipartAbandoned() {},
      recordQueueOccupancy() {},
      recordStorePin() {},
      recordStoreEviction() {},
      recordRootRetired() {},
      tokenMinted() {},
      tokenRefreshUnauthorized() {},
      tokenMintNegativeCached() {},
      tokenMintFailureCached() {},
      tokenMintRetried() {},
      tokenMintRetryDenied() {},
      tokenRefreshFailedKeptExisting() {}
    });
    function Rs({
      agentId: e,
      summary: t,
      sinceLastSuccessMs: i
    }) {
      return {
        agentId: e,
        durationMs: t.durationMs,
        filesPushed: t.filesPushed,
        filesPulled: t.filesPulled,
        filesSkipped: t.filesSkipped,
        bytesPushed: t.bytesPushed,
        bytesPulled: t.bytesPulled,
        refusals: t.refusals,
        filesConflicted: t.filesConflicted,
        identicalContentConflictsSuppressed: t.identicalContentConflictsSuppressed ?? 0,
        conflictProtectionDowngrades: t.conflictProtectionDowngrades,
        legacyProbes: t.legacyProbes,
        pushEntriesParked: t.pushEntriesParked,
        pullsDeferred: t.pullsDeferred,
        pullsSkippedPendingDelete: t.pullsSkippedPendingDelete,
        filesDeletedRemote: t.filesDeletedRemote,
        filesDeletedLocal: t.filesDeletedLocal,
        ...(void 0 !== t.tombstonesReceived ? {
          tombstonesReceived: t.tombstonesReceived
        } : {}),
        ...(void 0 !== t.tombstoneCursorAdvancedMs ? {
          tombstoneCursorAdvancedMs: t.tombstoneCursorAdvancedMs
        } : {}),
        ...(void 0 !== t.absenceDeletesApplied ? {
          absenceDeletesApplied: t.absenceDeletesApplied
        } : {}),
        ...(void 0 !== t.absenceDeletesSkippedModified ? {
          absenceDeletesSkippedModified: t.absenceDeletesSkippedModified
        } : {}),
        deleteConflicts: t.deleteConflicts,
        scanDeletesJournaled: t.scanDeletesJournaled,
        rmdirPushed: t.rmdirPushed ?? 0,
        removedDirsApplied: t.removedDirsApplied ?? 0,
        recoveryDisarms: t.recoveryDisarms,
        filesRootDevRenumbers: t.filesRootDevRenumbers,
        identityRecoveryWipeFailed: t.identityRecoveryWipeFailed,
        legacyRowsRestored: t.legacyRowsRestored,
        listingComplete: t.listingComplete,
        ...(void 0 !== i ? {
          sinceLastSuccessMs: i
        } : {}),
        errorCount: t.errors.length,
        failed: t.errors.length > 0,
        walkMs: t.walkMs ?? 0,
        hashMs: t.hashMs ?? 0,
        presignMs: t.presignMs ?? 0,
        uploadMs: t.uploadMs ?? 0,
        listMs: t.listMs ?? 0,
        downloadMs: t.downloadMs ?? 0,
        scope: t.scope ?? "full",
        ...(void 0 !== t.pullOutcome ? {
          pullOutcome: t.pullOutcome
        } : {}),
        ...(void 0 !== t.remoteVersionEvents && t.remoteVersionEvents.length > 0 ? {
          remoteVersionEvents: [...t.remoteVersionEvents]
        } : {}),
        ...(void 0 !== t.versionAudit ? {
          versionAudit: t.versionAudit
        } : {})
      };
    }
    function ks(e, t) {
      if (void 0 !== e) try {
        e.addBreadcrumb(t);
      } catch {}
    }
    class Is {
      constructor(e = {}) {
        if (this.diskFullLastEmittedMs = new Map(), this.emitter = e.emitter ?? {}, this.breadcrumbs = e.breadcrumbs, this.diskFullRepeatMs = e.diskFullRepeatMs ?? 3e5, this.now = e.now ?? Date.now, !Number.isFinite(this.diskFullRepeatMs) || this.diskFullRepeatMs < 0) throw new RangeError("AggregatingAgentStoreMetricsEmitter diskFullRepeatMs must be finite and >= 0");
      }
      bindRpcService(e) {
        this.emitter instanceof _t && this.emitter.bindRpcService(e);
      }
      onDiskFull(e) {
        const t = this.diskFullLastEmittedMs.get(e.agentId),
          i = this.now();
        void 0 !== t && i - t < this.diskFullRepeatMs || (this.emitter.onDiskFull?.(e), this.diskFullLastEmittedMs.set(e.agentId, i), this.warnBreadcrumb("disk_full", {
          agentId: e.agentId,
          op: e.op
        }));
      }
      onSymlinkRefused(e) {
        this.emitter.onSymlinkRefused?.(e), this.warnBreadcrumb("symlink_refused", {
          agentId: e.agentId,
          op: e.op,
          relPathHash: e.relPathHash
        });
      }
      onNetworkError(e) {
        this.emitter.onNetworkError?.(e), e.exhausted && this.warnBreadcrumb("network_error_exhausted", {
          agentId: e.agentId,
          op: e.op,
          errorClass: e.errorClass,
          attempt: e.attempt
        });
      }
      onMintGateStateChanged(e) {
        this.emitter.onMintGateStateChanged?.(e);
      }
      onThrottled(e) {
        this.emitter.onThrottled?.(e), e.exhausted && this.warnBreadcrumb("throttled_exhausted", {
          agentId: e.agentId,
          op: e.op,
          errorClass: e.errorClass,
          attempt: e.attempt,
          retryAfterMs: e.retryAfterMs,
          scope: e.scope
        });
      }
      onRoundCompleted(e) {
        this.emitter.onRoundCompleted?.(e);
      }
      recordMultipartAbandoned(e) {
        this.emitter.recordMultipartAbandoned?.(e);
      }
      recordQueueOccupancy(e) {
        this.emitter.recordQueueOccupancy?.(e);
      }
      onSyncRound(e) {
        this.emitter.onSyncRound?.(e);
      }
      onSessionState(e) {
        this.emitter.onSessionState?.(e);
      }
      syncRoundSkipped(e) {
        this.emitter.syncRoundSkipped?.(e);
      }
      onRoundLifecycle(e) {
        this.emitter.onRoundLifecycle?.(e), "rearmed" !== e.kind ? "timeout" === e.kind && this.warnBreadcrumb("round_timeout", {
          agentId: e.agentId,
          durationMs: e.durationMs,
          lateMs: e.lateMs,
          late: e.late,
          ...(void 0 !== e.reason ? {
            reason: e.reason
          } : {}),
          ...(void 0 !== e.activity ? {
            activity: e.activity
          } : {})
        }) : this.emit("info", "round_rearmed", {
          agentId: e.agentId,
          durationMs: e.durationMs,
          lateMs: e.lateMs
        });
      }
      onBlobTransferTiming(e) {
        this.emitter.onBlobTransferTiming?.(e);
      }
      onLockEvent(e) {
        this.emitter.onLockEvent?.(e), "passive_took_over" !== e.kind ? "lock_contended" !== e.kind ? "lock_relinquished" !== e.kind ? "orphan_settled" !== e.kind ? "orphan_timeout" !== e.kind ? this.warnBreadcrumb(e.kind, {
          agentId: e.agentId
        }) : this.warnBreadcrumb(e.kind, {
          agentId: e.agentId,
          ageMs: e.ageMs
        }) : this.emit("info", e.kind, {
          agentId: e.agentId,
          ageMs: e.ageMs
        }) : this.emit("exclusive_claim" === e.cause ? "info" : "warning", e.kind, {
          agentId: e.agentId,
          cause: e.cause
        }) : this.emit("info", e.kind, {
          agentId: e.agentId,
          holderKind: e.holderKind,
          samePid: e.samePid
        }) : this.emit("info", e.kind, {
          agentId: e.agentId
        });
      }
      onResumeDetected(e) {
        this.emitter.onResumeDetected?.(e), this.warnBreadcrumb("resume_detected", {
          agentId: e.agentId,
          gapMs: e.gapMs
        });
      }
      onDirtyPassiveStalled(e) {
        this.emitter.onDirtyPassiveStalled?.(e), this.warnBreadcrumb("dirty_passive_stalled", {
          agentId: e.agentId,
          stalledMs: e.stalledMs
        });
      }
      onSchedulerTick(e) {
        this.emitter.onSchedulerTick?.(e);
      }
      onVersionProbeBatch(e) {
        this.emitter.onVersionProbeBatch?.(e);
      }
      onError(e) {
        this.emitter.onError?.(e), this.errorBreadcrumb("error", {
          agentId: e.agentId,
          op: e.op,
          errorClass: e.errorClass
        });
      }
      recordIndexLookupClosed(e) {
        this.emitter.recordIndexLookupClosed?.(e);
      }
      recordMountRequested(e) {
        this.emitter.recordMountRequested?.(e);
      }
      recordMountOutcome(e) {
        this.emitter.recordMountOutcome?.(e);
      }
      recordWriteBarrier(e) {
        this.emitter.recordWriteBarrier?.(e);
      }
      recordCitationStarted(e) {
        this.emitter.recordCitationStarted?.(e);
      }
      recordCitationResolution(e) {
        this.emitter.recordCitationResolution?.(e);
      }
      recordCitationStaleness(e) {
        this.emitter.recordCitationStaleness?.(e);
      }
      recordStatFastPath(e) {
        this.emitter.recordStatFastPath?.(e);
      }
      recordStorePin(e) {
        this.emitter.recordStorePin?.(e);
      }
      recordStoreEviction(e) {
        this.emitter.recordStoreEviction?.(e);
      }
      recordRootRetired(e) {
        this.emitter.recordRootRetired?.(e);
      }
      onConflict(e) {
        this.emitter.onConflict?.(e), this.emit("info", "conflict_file", {
          agentId: e.agentId,
          storeKind: e.storeKind,
          relPathHash: e.relPathHash,
          conflictRelPathHash: e.conflictRelPathHash
        });
      }
      tokenMinted(e) {
        this.emitter.tokenMinted?.(e);
      }
      tokenRefreshUnauthorized(e) {
        this.emitter.tokenRefreshUnauthorized?.(e), this.warnBreadcrumb("token_refresh_unauthorized", {
          agentId: e.agentId,
          op: e.op
        });
      }
      tokenMintNegativeCached(e) {
        this.emitter.tokenMintNegativeCached?.(e);
      }
      tokenMintFailureCached(e) {
        this.emitter.tokenMintFailureCached?.(e);
      }
      tokenMintRetried(e) {
        this.emitter.tokenMintRetried?.(e);
      }
      tokenMintRetryDenied(e) {
        this.emitter.tokenMintRetryDenied?.(e);
      }
      tokenRefreshFailedKeptExisting(e) {
        this.emitter.tokenRefreshFailedKeptExisting?.(e);
      }
      warnBreadcrumb(e, t) {
        this.emit("warning", e, t);
      }
      errorBreadcrumb(e, t) {
        this.emit("error", e, t);
      }
      emit(e, t, i) {
        ks(this.breadcrumbs, {
          category: "agent_store_sync",
          level: e,
          message: t,
          data: i
        });
      }
    }
    class _s {
      constructor(e) {
        this.options = e, this.inFlight = new Map(), this.quiesceTimers = new Map(), this.windowHidden = !1, this.disposed = !1;
      }
      noteTurn(e, t) {
        if (this.disposed) return;
        const i = e.trim();
        if (0 === i.length) return;
        const s = this.options.idleQuiesceMs() > 0;
        if ("start" === t) return this.clearQuiesceTimer(i), this.inFlight.set(i, (this.inFlight.get(i) ?? 0) + 1), void (s && this.options.setActivity(i, this.windowHidden ? "idle" : "active"));
        const n = (this.inFlight.get(i) ?? 0) - 1;
        if (n > 0) return void this.inFlight.set(i, n);
        if (n < 0) return;
        if (this.inFlight.delete(i), !s) return;
        if (this.windowHidden) return void this.options.setActivity(i, "idle");
        this.clearQuiesceTimer(i);
        const r = this.options.idleQuiesceMs();
        let o;
        o = this.options.schedule(() => {
          this.quiesceTimers.get(i) === o && this.quiesceTimers.delete(i), this.inFlight.has(i) || this.disposed || this.options.setActivity(i, "idle");
        }, r), this.quiesceTimers.set(i, o);
      }
      noteWindowFocused(e) {
        if (this.disposed) return;
        const t = this.options.idleQuiesceMs() > 0;
        if (!e) {
          if (this.windowHidden = !0, !t) return;
          return this.clearAllQuiesceTimers(), void this.options.quiesceSelfSessions();
        }
        const i = this.windowHidden;
        if (this.windowHidden = !1, t && i) for (const e of this.inFlight.keys()) this.options.setActivity(e, "active");
      }
      dispose() {
        this.disposed = !0, this.clearAllQuiesceTimers(), this.inFlight.clear();
      }
      clearQuiesceTimer(e) {
        this.quiesceTimers.get(e)?.dispose(), this.quiesceTimers.delete(e);
      }
      clearAllQuiesceTimers() {
        for (const e of this.quiesceTimers.values()) e.dispose();
        this.quiesceTimers.clear();
      }
    }
    var Es = i(26184);
    function Cs(e) {
      const t = new _t({
        sink: e.sink,
        surface: e.surface,
        extraTags: e.extraTags,
        service: e.service
      });
      return {
        emitter: new Is({
          emitter: t,
          breadcrumbs: e.breadcrumbs,
          diskFullRepeatMs: e.diskFullRepeatMs
        }),
        pathHashSalt: e.pathHashSalt
      };
    }
    class xs {
      constructor(e = {}) {
        this.state = "closed", this.untilMs = 0, this.probeInFlight = !1, this.failures = [], this.enabled = !0, this.generation = 0;
        const t = e.openThreshold ?? 5;
        if (!Number.isInteger(t) || t < 1) throw new RangeError(`AgentStoreMintGate openThreshold must be an integer >= 1, got ${t}`);
        this.openThreshold = t, this.windowMs = s({
          value: e.windowMs ?? 3e4,
          name: "windowMs",
          context: "AgentStoreMintGate"
        });
        const i = s({
            value: e.openBaseMs ?? 5e3,
            name: "openBaseMs",
            context: "AgentStoreMintGate"
          }),
          n = s({
            value: e.openMaxMs ?? 12e4,
            name: "openMaxMs",
            context: "AgentStoreMintGate"
          });
        if (i > n) throw new RangeError(`AgentStoreMintGate openBaseMs (${i}) must be <= openMaxMs (${n})`);
        this.openBaseMs = i, this.openMaxMs = n, this.now = e.now ?? Date.now, this.random = e.random ?? Math.random, this.onStateChanged = e.onStateChanged, this.resolveEnabled = e.enabled, this.openBackoff = this.createOpenBackoff(), this.syncEnabledFromResolver();
      }
      get remainingMs() {
        return this.refreshState(), this.enabled && "closed" !== this.state ? Math.max(0, this.untilMs - this.now()) : 0;
      }
      get currentState() {
        return this.refreshState(), this.state;
      }
      setTimings(e) {
        if (this.syncEnabledFromResolver(), void 0 !== e.openThreshold) {
          if (!Number.isInteger(e.openThreshold) || e.openThreshold < 1) throw new RangeError(`AgentStoreMintGate openThreshold must be an integer >= 1, got ${e.openThreshold}`);
          this.openThreshold = e.openThreshold;
        }
        void 0 !== e.windowMs && (this.windowMs = s({
          value: e.windowMs,
          name: "windowMs",
          context: "AgentStoreMintGate"
        }));
        const t = e.openBaseMs ?? this.openBaseMs,
          i = e.openMaxMs ?? this.openMaxMs,
          n = s({
            value: t,
            name: "openBaseMs",
            context: "AgentStoreMintGate"
          }),
          r = s({
            value: i,
            name: "openMaxMs",
            context: "AgentStoreMintGate"
          });
        if (n > r) throw new RangeError(`AgentStoreMintGate openBaseMs (${n}) must be <= openMaxMs (${r})`);
        if (n !== this.openBaseMs || r !== this.openMaxMs) {
          const e = this.openBackoff.failures;
          this.openBaseMs = n, this.openMaxMs = r, this.openBackoff = this.createOpenBackoff(), this.openBackoff.restoreFailures(e);
        }
        this.enabled && "closed" === this.state && (this.prune(), this.failures.length >= this.openThreshold && this.open("threshold", this.lastError?.retryAfterMs));
      }
      setEnabled(e) {
        this.enabled = e, e || (this.failures = [], this.lastError = void 0, this.generation += 1, this.probeInFlight = !1, this.untilMs = 0, this.openBackoff.recordSuccess(), "closed" !== this.state && this.transition("closed", "probe_succeeded"));
      }
      createOpenBackoff() {
        return new n({
          baseDelayMs: this.openBaseMs,
          maxDelayMs: this.openMaxMs,
          jitter: .2,
          random: this.random
        });
      }
      peek() {
        return this.refreshState(), this.enabled ? "open" === this.state || "half_open" === this.state && this.probeInFlight || "closed" === this.state && (this.prune(), this.failures.length >= this.openThreshold) ? {
          allowed: !1,
          error: this.blockedError()
        } : {
          allowed: !0,
          probe: "half_open" === this.state,
          generation: this.generation
        } : {
          allowed: !0,
          probe: !1,
          generation: this.generation
        };
      }
      begin() {
        const e = this.peek();
        return e.allowed && this.enabled ? (e.probe && (this.probeInFlight = !0), e) : e;
      }
      end(e, t) {
        if (this.syncEnabledFromResolver(), !this.enabled) return;
        if (void 0 !== t && t.generation !== this.generation) return;
        if (e.ok) return this.probeInFlight = !1, void this.close("probe_succeeded");
        if (!(!1 !== e.transient)) return this.probeInFlight = !1, void ("half_open" === this.state && this.close("probe_succeeded"));
        if (this.lastError = e.error, "open" !== this.state) {
          if ("half_open" === this.state) {
            if (void 0 !== t && !t.probe) return;
            return this.probeInFlight = !1, void this.open("probe_failed", e.error.retryAfterMs);
          }
          this.failures.push(this.now()), this.prune(), this.failures.length >= this.openThreshold && this.open("threshold", e.error.retryAfterMs);
        } else !0 === t?.probe && (this.probeInFlight = !1);
      }
      syncEnabledFromResolver() {
        if (void 0 === this.resolveEnabled) return;
        let e;
        try {
          e = this.resolveEnabled();
        } catch {
          return;
        }
        e !== this.enabled && this.setEnabled(e);
      }
      refreshState() {
        this.syncEnabledFromResolver(), "open" === this.state && this.now() >= this.untilMs && this.transition("half_open", "retry_after");
      }
      prune() {
        const e = this.now() - this.windowMs;
        this.failures.length > 0 && this.failures[0] <= e && (this.failures = this.failures.filter(t => t > e));
      }
      open(e, t) {
        const i = this.openBackoff.recordFailure(),
          s = void 0 !== t ? Math.max(i, t) : i;
        this.untilMs = this.now() + Math.max(1, Math.min(this.openMaxMs, s)), this.generation += 1, this.transition("open", e);
      }
      close(e) {
        this.failures = [], this.openBackoff.recordSuccess(), this.untilMs = 0, this.lastError = void 0, this.generation += 1, this.transition("closed", e);
      }
      transition(e, t) {
        const i = this.state;
        if (i !== e) {
          this.state = e;
          try {
            this.onStateChanged?.({
              from: i,
              to: e,
              reason: t,
              untilMs: this.untilMs
            });
          } catch {}
        }
      }
      blockedError() {
        const e = this.remainingMs,
          t = e > 0 ? e : void 0;
        return void 0 !== this.lastError ? new X({
          cause: this.lastError.cause,
          attempts: this.lastError.attempts,
          retryAfterMs: t
        }) : new X({
          cause: new Error("Agent store mint gate is open"),
          attempts: 0,
          retryAfterMs: t
        });
      }
    }
    class As {
      constructor(e = {}) {
        this.attempts = [], this.retries = [], this.windowMs = s({
          value: e.windowMs ?? 6e4,
          name: "windowMs",
          context: "AgentStoreMintRetryBudget"
        });
        const t = e.ratio ?? .1;
        if (!Number.isFinite(t) || t < 0 || t > 1) throw new RangeError(`AgentStoreMintRetryBudget ratio must be in [0, 1], got ${t}`);
        this.ratio = t;
        const i = e.floor ?? 3;
        if (!Number.isInteger(i) || i < 0) throw new RangeError(`AgentStoreMintRetryBudget floor must be a non-negative integer, got ${i}`);
        this.floor = i;
        const n = e.minAttempts ?? 1;
        if (!Number.isInteger(n) || n < 1) throw new RangeError(`AgentStoreMintRetryBudget minAttempts must be an integer >= 1, got ${n}`);
        this.minAttempts = n, this.now = e.now ?? Date.now;
      }
      setTimings(e) {
        if (void 0 !== e.ratio) {
          if (!Number.isFinite(e.ratio) || e.ratio < 0 || e.ratio > 1) throw new RangeError(`AgentStoreMintRetryBudget ratio must be in [0, 1], got ${e.ratio}`);
          this.ratio = e.ratio;
        }
        if (void 0 !== e.floor) {
          if (!Number.isInteger(e.floor) || e.floor < 0) throw new RangeError(`AgentStoreMintRetryBudget floor must be a non-negative integer, got ${e.floor}`);
          this.floor = e.floor;
        }
      }
      recordAttempt() {
        this.prune(), this.attempts.push(this.now());
      }
      tryConsumeRetry() {
        if (this.prune(), this.retries.length < this.floor) return this.retries.push(this.now()), !0;
        const e = Math.max(this.attempts.length, this.minAttempts);
        return this.retries.length / e < this.ratio && (this.retries.push(this.now()), !0);
      }
      prune() {
        const e = this.now() - this.windowMs;
        this.attempts.length > 0 && this.attempts[0] <= e && (this.attempts = this.attempts.filter(t => t > e)), this.retries.length > 0 && this.retries[0] <= e && (this.retries = this.retries.filter(t => t > e));
      }
    }
    const Ts = /^[A-Za-z_][A-Za-z0-9_]*$/;
    function Ds(e) {
      return Ts.test(e) && !Object.hasOwn(Object.prototype, e);
    }
    function Fs(e, t) {
      const i = "peer" === e ? "agent_store" : "shared_store",
        s = `${i}_${t.slice(-8).replace(/[^A-Za-z0-9_]/g, "_").replace(/^[0-9]/, "_")}`;
      return Ts.test(s) ? s : i;
    }
    function Ns({
      preferred: e,
      usedAliases: t,
      reservedAliases: i
    }) {
      if (!Ds(e)) throw new Error(`invalid agent store mount alias: ${e}`);
      const s = new Set(t);
      if (void 0 !== i) for (const e of i) s.add(e);
      let n = e,
        r = 2;
      for (; s.has(n);) n = `${e}_${r}`, r += 1;
      return t.add(n), n;
    }
    function Ls(e) {
      return "principal" === e.mountKind || "share" === e.mountKind;
    }
    function Os(e) {
      if (!(0, ws.v8)(e)) throw new Error(`invalid self agent store source id: ${e}`);
      return (0, bt._b)(e), {
        mountKey: e,
        mountKind: "self",
        remoteTarget: {
          kind: "direct",
          agentId: e
        },
        syncMode: "readWrite"
      };
    }
    function Bs(e, t) {
      if (!(0, ws.v8)(e) && !(0, ws.Y6)(e)) throw new Error(`invalid peer agent store id: ${e}`);
      if ((0, bt._b)(e), void 0 !== t?.alias && !Ds(t.alias)) throw new Error(`invalid agent store mount alias: ${t.alias}`);
      return {
        mountKey: e,
        mountKind: "peer",
        remoteTarget: {
          kind: "direct",
          agentId: e
        },
        syncMode: "readWrite",
        ...(void 0 !== t?.alias ? {
          alias: t.alias
        } : {}),
        ...(!0 === t?.isProjectStore ? {
          isProjectStore: !0
        } : {})
      };
    }
    function $s(e, t) {
      if (!(0, ws.A8)(e)) throw new Error(`invalid agent store share mount key: ${e}`);
      if ((0, bt.qh)(e), void 0 !== t?.alias && !Ds(t.alias)) throw new Error(`invalid agent store mount alias: ${t.alias}`);
      return {
        mountKey: e,
        mountKind: "share",
        remoteTarget: {
          kind: "share",
          shareId: e
        },
        syncMode: "readOnly",
        ...(void 0 !== t?.alias ? {
          alias: t.alias
        } : {})
      };
    }
    function Us(e, t) {
      if ("user" !== t.alias && "team" !== t.alias && "automation" !== t.alias) throw new Error(`invalid principal mount alias: ${t.alias}`);
      if ("user" === t.alias && void 0 === (0, ws.Z6)(e) || "team" === t.alias && void 0 === (0, ws.ZJ)(e) || "automation" === t.alias && !(0, ws.Ae)(e)) throw new Error(`principal source id does not match alias ${t.alias}: ${e}`);
      if ("automation" !== t.alias && !(0, ws.XW)(e)) throw new Error(`invalid principal agent store source id: ${e}`);
      if (void 0 !== t.syncMode && "readOnly" !== t.syncMode && "readWrite" !== t.syncMode) throw new Error(`invalid principal sync mode: ${t.syncMode}`);
      return (0, bt.qh)(e), {
        mountKey: e,
        mountKind: "principal",
        remoteTarget: {
          kind: "direct",
          agentId: e,
          sourceKind: t.alias
        },
        syncMode: t.syncMode ?? "readWrite",
        alias: t.alias
      };
    }
    function Ws({
      existing: e,
      incoming: t
    }) {
      if (e.mountKey !== t.mountKey) return {
        result: "unchanged",
        canonical: e
      };
      if ("self" !== t.mountKind || "self" === e.mountKind) return "peer" === e.mountKind && "peer" === t.mountKind && !0 === t.isProjectStore && !0 !== e.isProjectStore ? {
        result: "unchanged",
        canonical: {
          ...e,
          isProjectStore: !0
        }
      } : {
        result: "unchanged",
        canonical: e
      };
      if ("share" === e.mountKind) return {
        result: "refused",
        canonical: e
      };
      return {
        result: "promoted",
        canonical: {
          mountKey: e.mountKey,
          mountKind: "self",
          remoteTarget: t.remoteTarget,
          syncMode: "readWrite"
        }
      };
    }
    function zs(e) {
      return e ? "readOnly" : "readWrite";
    }
    function qs(e) {
      return "share" === e.remoteTarget.kind ? e.remoteTarget.shareId : e.remoteTarget.agentId;
    }
    function Ks(e) {
      return function (e) {
        switch (e.mountKind) {
          case "self":
            if ("readWrite" !== e.syncMode || "direct" !== e.remoteTarget.kind || e.remoteTarget.agentId !== e.mountKey) throw new Error("invalid self Agent Store mount spec");
            return void Os(e.mountKey);
          case "peer":
            if ("readWrite" !== e.syncMode || "direct" !== e.remoteTarget.kind || e.remoteTarget.agentId !== e.mountKey) throw new Error("invalid peer Agent Store mount spec");
            return void Bs(e.mountKey, {
              ...(void 0 !== e.alias ? {
                alias: e.alias
              } : {}),
              ...(!0 === e.isProjectStore ? {
                isProjectStore: !0
              } : {})
            });
          case "share":
            if ("readOnly" !== e.syncMode || "share" !== e.remoteTarget.kind || e.remoteTarget.shareId !== e.mountKey) throw new Error("invalid share Agent Store mount spec");
            return void $s(e.mountKey, {
              ...(void 0 !== e.alias ? {
                alias: e.alias
              } : {})
            });
          case "principal":
            if ("direct" !== e.remoteTarget.kind || e.remoteTarget.agentId !== e.mountKey) throw new Error("invalid principal Agent Store mount spec");
            Us(e.mountKey, {
              alias: e.alias,
              syncMode: e.syncMode
            });
        }
      }(e), JSON.stringify(function (e) {
        const t = e.mountKey;
        switch (e.mountKind) {
          case "self":
            return {
              version: 1,
              kind: "self",
              mountKey: t,
              readOnly: !1
            };
          case "peer":
            return {
              version: 1,
              kind: "peer",
              mountKey: t,
              readOnly: !1,
              remoteId: qs(e),
              ...(void 0 !== e.alias ? {
                alias: e.alias
              } : {})
            };
          case "share":
            return {
              version: 1,
              kind: "share",
              mountKey: t,
              readOnly: !0,
              remoteId: qs(e),
              ...(void 0 !== e.alias ? {
                alias: e.alias
              } : {})
            };
          case "principal":
            return {
              version: 1,
              kind: "principal",
              mountKey: t,
              readOnly: (i = e.syncMode, "readOnly" === i),
              remoteId: qs(e),
              alias: e.alias
            };
        }
        var i;
      }(e), void 0, 2);
    }
    function js(e) {
      let t;
      try {
        t = JSON.parse(e);
      } catch {
        return;
      }
      if ("object" != typeof (i = t) || null === i || Array.isArray(i)) return;
      var i;
      if (1 !== t.version) return;
      const s = t.kind,
        n = t.mountKey,
        r = t.readOnly;
      if ("string" != typeof s || "string" != typeof n || "boolean" != typeof r) return;
      if (void 0 !== t.remoteId && "string" != typeof t.remoteId) return;
      if (void 0 !== t.alias && "string" != typeof t.alias) return;
      const o = t.remoteId,
        a = {
          mountKey: n,
          remoteId: o,
          readOnly: r,
          alias: t.alias
        };
      if (void 0 !== o || "self" === s) switch (s) {
        case "self":
          return function ({
            mountKey: e,
            remoteId: t,
            readOnly: i,
            alias: s
          }) {
            if (void 0 === t && !i && void 0 === s) try {
              return Os(e);
            } catch {
              return;
            }
          }(a);
        case "peer":
          return function ({
            mountKey: e,
            remoteId: t,
            readOnly: i,
            alias: s
          }) {
            if (!i && void 0 !== t && t === e) try {
              return Bs(e, {
                ...(void 0 !== s ? {
                  alias: s
                } : {})
              });
            } catch {
              return;
            }
          }(a);
        case "share":
          return function ({
            mountKey: e,
            remoteId: t,
            readOnly: i,
            alias: s
          }) {
            if (i && void 0 !== t && t === e) try {
              return $s(e, {
                ...(void 0 !== s ? {
                  alias: s
                } : {})
              });
            } catch {
              return;
            }
          }(a);
        case "principal":
          return function ({
            mountKey: e,
            remoteId: t,
            readOnly: i,
            alias: s
          }) {
            if (void 0 !== t && t === e && ("user" === s || "team" === s || "automation" === s)) try {
              return Us(e, {
                alias: s,
                syncMode: zs(i)
              });
            } catch {
              return;
            }
          }(a);
        default:
          return;
      }
    }
    const Hs = {
      symlink_refused: "store-path-symlink",
      insecure_permissions: "store-path-insecure-permissions",
      foreign_uid: "store-path-foreign-uid",
      missing_uid: "store-path-missing-uid",
      not_directory: "store-path-not-directory",
      acl_refused: "store-path-acl-refused",
      invalid_store_base: "store-path-invalid-base",
      invalid_agent_id: "store-path-invalid-agent-id",
      missing_homedir: "store-path-missing-homedir",
      unsupported_platform: "store-path-unsupported-platform"
    };