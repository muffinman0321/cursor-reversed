function Tn(e, t) {
        const r = h.resolve(e);
        let n;
        try {
          n = p.lstatSync(r);
        } catch (e) {
          if (Rn(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        if (n.isSymbolicLink() || !n.isFile()) throw new Jt.y$({
          code: "symlink_refused",
          message: `Refusing to audit a non-regular index: ${r}`,
          failedPath: r
        });
        if (0 === n.size && !function (e) {
          try {
            const t = p.lstatSync(`${e}-wal`);
            return !t.isFile() || t.size > 0;
          } catch (e) {
            if (Rn(e) && "ENOENT" === e.code) return !1;
            throw e;
          }
        }(r)) return {
          kind: "absent"
        };
        (0, Jt.rs)(r);
        const s = Ut(r);
        let o;
        try {
          o = new t.sqlite(s.sqlitePath, {
            fileMustExist: !0
          }), s.verifyOpenedInode();
          const e = function (e) {
            const t = e.prepare("SELECT value FROM meta WHERE key = 'schema_version'").get(),
              r = t?.value ?? "",
              n = Number(r);
            if (!Number.isInteger(n) || n < 1 || n > 5) return {
              kind: "unsupported",
              raw: r
            };
            return {
              kind: "ok",
              version: n
            };
          }(o);
          if ("unsupported" === e.kind) return o.close(), s.close(), o = void 0, {
            kind: "unsupported_schema",
            version: e.raw
          };
          const r = new Cn(o, s, e.version);
          return o = void 0, {
            kind: "open",
            index: r
          };
        } catch (e) {
          throw o?.close(), s.close(), e;
        }
      }
      class Cn {
        constructor(e, t, r) {
          this.db = e, this.opened = t, this.version = r, this.closed = !1;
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
          if (this.assertOpen(), !this.hasTable("files")) throw new An("agent store index has no files table");
          const e = this.columnNames("files"),
            t = e.has("last_synced_sha") ? "last_synced_sha" : e.has("last_seen_sha") ? "last_seen_sha" : void 0;
          if (void 0 === t || !e.has("rel_path") || !e.has("size")) throw new An("agent store index files table is missing its content columns");
          return this.db.prepare(`\n      SELECT\n        rel_path,\n        ${t} AS last_synced_sha,\n        ${e.has("last_seen_etag") ? "last_seen_etag" : "NULL"} AS last_seen_etag,\n        size,\n        ${e.has("last_synced_ms") ? "last_synced_ms" : "0"} AS last_synced_ms,\n        ${e.has("direction") ? "direction" : "'pulled'"} AS direction,\n        ${e.has("state") ? "state" : "'live'"} AS state,\n        ${e.has("tombstone_etag") ? "tombstone_etag" : "NULL"} AS tombstone_etag,\n        ${e.has("deleted_at_ms") ? "deleted_at_ms" : "NULL"} AS deleted_at_ms,\n        ${e.has("stat_size") ? "stat_size" : "NULL"} AS stat_size,\n        ${e.has("stat_mtime_ns") ? "stat_mtime_ns" : "NULL"} AS stat_mtime_ns,\n        ${e.has("stat_ctime_ns") ? "stat_ctime_ns" : "NULL"} AS stat_ctime_ns,\n        ${e.has("stat_ino") ? "stat_ino" : "NULL"} AS stat_ino,\n        ${e.has("stat_dev") ? "stat_dev" : "NULL"} AS stat_dev,\n        ${e.has("stat_recorded_ms") ? "stat_recorded_ms" : "NULL"} AS stat_recorded_ms\n      FROM files\n      ORDER BY rel_path ASC\n    `).all().map(Pn);
        }
        listPendingDeletes() {
          if (this.assertOpen(), !this.hasTable("pending_deletes")) return [];
          const e = this.columnNames("pending_deletes");
          if (!e.has("rel_path") || !e.has("base_etag")) throw new An("agent store index pending_deletes table is missing its columns");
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
            r = this.db.prepare(t).all();
          return new Set(r.map(e => e.name));
        }
      }
      function Pn(e) {
        if ("pulled" !== e.direction && "pushed" !== e.direction) throw new An(`agent store index has an unknown direction: ${e.direction}`);
        if ("live" !== e.state && "tombstoned" !== e.state) throw new An(`agent store index has an unknown file state: ${e.state}`);
        const t = Kr(e);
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
      class An extends Error {
        constructor(e) {
          super(e), this.code = "audit_unreadable", this.name = "AuditReadError";
        }
      }
      function Rn(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      var Mn = r(61933);
      function Jn(e) {
        return "lazy" !== e.policy ? {
          action: "mount",
          reason: e.reason
        } : !0 === e.resumeRequested || e.indexPopulated || (0, Mn.PZ)(e.agentId) ? {
          action: "mount",
          reason: "resume"
        } : {
          action: "defer"
        };
      }
      const On = Object.freeze({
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
      function Bn({
        agentId: e,
        summary: t,
        sinceLastSuccessMs: r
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
          ...(void 0 !== r ? {
            sinceLastSuccessMs: r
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
      function Dn(e, t) {
        if (void 0 !== e) try {
          e.addBreadcrumb(t);
        } catch {}
      }
      class qn {
        constructor(e = {}) {
          if (this.diskFullLastEmittedMs = new Map(), this.emitter = e.emitter ?? {}, this.breadcrumbs = e.breadcrumbs, this.diskFullRepeatMs = e.diskFullRepeatMs ?? 3e5, this.now = e.now ?? Date.now, !Number.isFinite(this.diskFullRepeatMs) || this.diskFullRepeatMs < 0) throw new RangeError("AggregatingAgentStoreMetricsEmitter diskFullRepeatMs must be finite and >= 0");
        }
        bindRpcService(e) {
          this.emitter instanceof qt && this.emitter.bindRpcService(e);
        }
        onDiskFull(e) {
          const t = this.diskFullLastEmittedMs.get(e.agentId),
            r = this.now();
          void 0 !== t && r - t < this.diskFullRepeatMs || (this.emitter.onDiskFull?.(e), this.diskFullLastEmittedMs.set(e.agentId, r), this.warnBreadcrumb("disk_full", {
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
        emit(e, t, r) {
          Dn(this.breadcrumbs, {
            category: "agent_store_sync",
            level: e,
            message: t,
            data: r
          });
        }
      }
      class Nn {
        constructor(e) {
          this.options = e, this.inFlight = new Map(), this.quiesceTimers = new Map(), this.windowHidden = !1, this.disposed = !1;
        }
        noteTurn(e, t) {
          if (this.disposed) return;
          const r = e.trim();
          if (0 === r.length) return;
          const n = this.options.idleQuiesceMs() > 0;
          if ("start" === t) return this.clearQuiesceTimer(r), this.inFlight.set(r, (this.inFlight.get(r) ?? 0) + 1), void (n && this.options.setActivity(r, this.windowHidden ? "idle" : "active"));
          const s = (this.inFlight.get(r) ?? 0) - 1;
          if (s > 0) return void this.inFlight.set(r, s);
          if (s < 0) return;
          if (this.inFlight.delete(r), !n) return;
          if (this.windowHidden) return void this.options.setActivity(r, "idle");
          this.clearQuiesceTimer(r);
          const o = this.options.idleQuiesceMs();
          let i;
          i = this.options.schedule(() => {
            this.quiesceTimers.get(r) === i && this.quiesceTimers.delete(r), this.inFlight.has(r) || this.disposed || this.options.setActivity(r, "idle");
          }, o), this.quiesceTimers.set(r, i);
        }
        noteWindowFocused(e) {
          if (this.disposed) return;
          const t = this.options.idleQuiesceMs() > 0;
          if (!e) {
            if (this.windowHidden = !0, !t) return;
            return this.clearAllQuiesceTimers(), void this.options.quiesceSelfSessions();
          }
          const r = this.windowHidden;
          if (this.windowHidden = !1, t && r) for (const e of this.inFlight.keys()) this.options.setActivity(e, "active");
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
      const Fn = Symbol.for("cursor.agentStoreConversationTurnListeners");
      function Un() {
        const e = globalThis;
        let t = e[Fn];
        return void 0 === t && (t = new Set(), e[Fn] = t), t;
      }
      function Ln(e) {
        const t = Un();
        return t.add(e), () => {
          t.delete(e);
        };
      }
      function $n(e, t) {
        for (const r of Un()) try {
          r(e, t);
        } catch {}
      }
      function jn(e) {
        const t = new qt({
          sink: e.sink,
          surface: e.surface,
          extraTags: e.extraTags,
          service: e.service
        });
        return {
          emitter: new qn({
            emitter: t,
            breadcrumbs: e.breadcrumbs,
            diskFullRepeatMs: e.diskFullRepeatMs
          }),
          pathHashSalt: e.pathHashSalt
        };
      }
      class Gn {
        constructor(e = {}) {
          this.state = "closed", this.untilMs = 0, this.probeInFlight = !1, this.failures = [], this.enabled = !0, this.generation = 0;
          const t = e.openThreshold ?? 5;
          if (!Number.isInteger(t) || t < 1) throw new RangeError(`AgentStoreMintGate openThreshold must be an integer >= 1, got ${t}`);
          this.openThreshold = t, this.windowMs = n({
            value: e.windowMs ?? 3e4,
            name: "windowMs",
            context: "AgentStoreMintGate"
          });
          const r = n({
              value: e.openBaseMs ?? 5e3,
              name: "openBaseMs",
              context: "AgentStoreMintGate"
            }),
            s = n({
              value: e.openMaxMs ?? 12e4,
              name: "openMaxMs",
              context: "AgentStoreMintGate"
            });
          if (r > s) throw new RangeError(`AgentStoreMintGate openBaseMs (${r}) must be <= openMaxMs (${s})`);
          this.openBaseMs = r, this.openMaxMs = s, this.now = e.now ?? Date.now, this.random = e.random ?? Math.random, this.onStateChanged = e.onStateChanged, this.resolveEnabled = e.enabled, this.openBackoff = this.createOpenBackoff(), this.syncEnabledFromResolver();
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
          void 0 !== e.windowMs && (this.windowMs = n({
            value: e.windowMs,
            name: "windowMs",
            context: "AgentStoreMintGate"
          }));
          const t = e.openBaseMs ?? this.openBaseMs,
            r = e.openMaxMs ?? this.openMaxMs,
            s = n({
              value: t,
              name: "openBaseMs",
              context: "AgentStoreMintGate"
            }),
            o = n({
              value: r,
              name: "openMaxMs",
              context: "AgentStoreMintGate"
            });
          if (s > o) throw new RangeError(`AgentStoreMintGate openBaseMs (${s}) must be <= openMaxMs (${o})`);
          if (s !== this.openBaseMs || o !== this.openMaxMs) {
            const e = this.openBackoff.failures;
            this.openBaseMs = s, this.openMaxMs = o, this.openBackoff = this.createOpenBackoff(), this.openBackoff.restoreFailures(e);
          }
          this.enabled && "closed" === this.state && (this.prune(), this.failures.length >= this.openThreshold && this.open("threshold", this.lastError?.retryAfterMs));
        }
        setEnabled(e) {
          this.enabled = e, e || (this.failures = [], this.lastError = void 0, this.generation += 1, this.probeInFlight = !1, this.untilMs = 0, this.openBackoff.recordSuccess(), "closed" !== this.state && this.transition("closed", "probe_succeeded"));
        }
        createOpenBackoff() {
          return new s({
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
          const r = this.openBackoff.recordFailure(),
            n = void 0 !== t ? Math.max(r, t) : r;
          this.untilMs = this.now() + Math.max(1, Math.min(this.openMaxMs, n)), this.generation += 1, this.transition("open", e);
        }
        close(e) {
          this.failures = [], this.openBackoff.recordSuccess(), this.untilMs = 0, this.lastError = void 0, this.generation += 1, this.transition("closed", e);
        }
        transition(e, t) {
          const r = this.state;
          if (r !== e) {
            this.state = e;
            try {
              this.onStateChanged?.({
                from: r,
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
          return void 0 !== this.lastError ? new ae({
            cause: this.lastError.cause,
            attempts: this.lastError.attempts,
            retryAfterMs: t
          }) : new ae({
            cause: new Error("Agent store mint gate is open"),
            attempts: 0,
            retryAfterMs: t
          });
        }
      }
      class zn {
        constructor(e = {}) {
          this.attempts = [], this.retries = [], this.windowMs = n({
            value: e.windowMs ?? 6e4,
            name: "windowMs",
            context: "AgentStoreMintRetryBudget"
          });
          const t = e.ratio ?? .1;
          if (!Number.isFinite(t) || t < 0 || t > 1) throw new RangeError(`AgentStoreMintRetryBudget ratio must be in [0, 1], got ${t}`);
          this.ratio = t;
          const r = e.floor ?? 3;
          if (!Number.isInteger(r) || r < 0) throw new RangeError(`AgentStoreMintRetryBudget floor must be a non-negative integer, got ${r}`);
          this.floor = r;
          const s = e.minAttempts ?? 1;
          if (!Number.isInteger(s) || s < 1) throw new RangeError(`AgentStoreMintRetryBudget minAttempts must be an integer >= 1, got ${s}`);
          this.minAttempts = s, this.now = e.now ?? Date.now;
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
      const Wn = /^[A-Za-z_][A-Za-z0-9_]*$/;
      function Hn(e) {
        return Wn.test(e) && !Object.hasOwn(Object.prototype, e);
      }
      function Kn(e, t) {
        const r = "peer" === e ? "agent_store" : "shared_store",
          n = `${r}_${t.slice(-8).replace(/[^A-Za-z0-9_]/g, "_").replace(/^[0-9]/, "_")}`;
        return Wn.test(n) ? n : r;
      }
      function Vn({
        preferred: e,
        usedAliases: t,
        reservedAliases: r
      }) {
        if (!Hn(e)) throw new Error(`invalid agent store mount alias: ${e}`);
        const n = new Set(t);
        if (void 0 !== r) for (const e of r) n.add(e);
        let s = e,
          o = 2;
        for (; n.has(s);) s = `${e}_${o}`, o += 1;
        return t.add(s), s;
      }
      function Yn(e) {
        return "principal" === e.mountKind || "share" === e.mountKind;
      }
      function Qn(e) {
        if (!(0, Mn.v8)(e)) throw new Error(`invalid self agent store source id: ${e}`);
        return (0, Jt._b)(e), {
          mountKey: e,
          mountKind: "self",
          remoteTarget: {
            kind: "direct",
            agentId: e
          },
          syncMode: "readWrite"
        };
      }
      function Xn(e, t) {
        if (!(0, Mn.v8)(e) && !(0, Mn.Y6)(e)) throw new Error(`invalid peer agent store id: ${e}`);
        if ((0, Jt._b)(e), void 0 !== t?.alias && !Hn(t.alias)) throw new Error(`invalid agent store mount alias: ${t.alias}`);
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
      function Zn(e, t) {
        if (!(0, Mn.A8)(e)) throw new Error(`invalid agent store share mount key: ${e}`);
        if ((0, Jt.qh)(e), void 0 !== t?.alias && !Hn(t.alias)) throw new Error(`invalid agent store mount alias: ${t.alias}`);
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
      function es(e, t) {
        if ("user" !== t.alias && "team" !== t.alias && "automation" !== t.alias) throw new Error(`invalid principal mount alias: ${t.alias}`);
        if ("user" === t.alias && void 0 === (0, Mn.Z6)(e) || "team" === t.alias && void 0 === (0, Mn.ZJ)(e) || "automation" === t.alias && !(0, Mn.Ae)(e)) throw new Error(`principal source id does not match alias ${t.alias}: ${e}`);
        if ("automation" !== t.alias && !(0, Mn.XW)(e)) throw new Error(`invalid principal agent store source id: ${e}`);
        if (void 0 !== t.syncMode && "readOnly" !== t.syncMode && "readWrite" !== t.syncMode) throw new Error(`invalid principal sync mode: ${t.syncMode}`);
        return (0, Jt.qh)(e), {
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
      function ts({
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
      function rs(e) {
        return e ? "readOnly" : "readWrite";
      }
      function ns(e) {
        return "share" === e.remoteTarget.kind ? e.remoteTarget.shareId : e.remoteTarget.agentId;
      }