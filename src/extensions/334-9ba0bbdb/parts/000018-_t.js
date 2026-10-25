class _t {
      constructor(e) {
        this.sink = e.sink, this.baseTags = {
          ...(e.extraTags ?? {}),
          surface: e.surface,
          [Oe]: e.service ?? Le
        };
      }
      bindRpcService(e) {
        this.baseTags = {
          ...this.baseTags,
          [Oe]: e
        };
      }
      onDiskFull(e) {
        this.increment({
          name: "disk_full",
          value: 1,
          agentId: e.agentId,
          tags: {
            op: It(e.op)
          }
        });
      }
      onSymlinkRefused(e) {
        this.increment({
          name: "symlink_refused",
          value: 1,
          agentId: e.agentId,
          tags: {
            op: It(e.op)
          }
        });
      }
      onNetworkError(e) {
        this.increment({
          name: "network_error",
          value: 1,
          agentId: e.agentId,
          tags: {
            op: It(e.op),
            error_class: It(e.errorClass),
            exhausted: e.exhausted ? "true" : "false",
            attempt: String(e.attempt)
          }
        });
      }
      onMintGateStateChanged(e) {
        this.increment({
          name: "mint_gate_state",
          value: 1,
          agentId: "process",
          tags: {
            from: It(e.from),
            to: It(e.to),
            reason: It(e.reason)
          }
        });
      }
      onThrottled(e) {
        this.increment({
          name: "throttled",
          value: 1,
          agentId: e.agentId,
          tags: {
            op: It(e.op),
            error_class: It(e.errorClass),
            exhausted: e.exhausted ? "true" : "false",
            scope: It(e.scope.length > 0 ? e.scope : "unknown")
          }
        });
      }
      onSyncRound(e) {
        this.increment({
          name: "sync_round",
          value: 1,
          agentId: e.agentId,
          tags: {
            schedule: It(e.schedule)
          }
        });
      }
      onSessionState(e) {
        const t = "active" === e.state ? 1 : 0;
        this.gauge({
          name: "session_state",
          value: t,
          agentId: e.agentId,
          tags: {
            state: "active"
          }
        }), this.gauge({
          name: "session_state",
          value: 1 === t ? 0 : 1,
          agentId: e.agentId,
          tags: {
            state: "idle"
          }
        });
      }
      recordMultipartAbandoned(e) {
        const t = {
            round_aborted: e.roundAborted ? "true" : "false"
          },
          i = e.agentId;
        this.increment({
          name: "multipart_abandoned",
          value: 1,
          agentId: i,
          tags: t
        }), this.distribution({
          name: "multipart_abandoned.bytes",
          value: e.bytes,
          agentId: i,
          tags: t
        });
      }
      recordQueueOccupancy(e) {
        const t = {
            queue: e.queue
          },
          i = e.agentId;
        this.distribution({
          name: "queue.in_flight",
          value: e.inFlight,
          agentId: i,
          tags: t
        }), this.distribution({
          name: "queue.waiting",
          value: e.waiting,
          agentId: i,
          tags: t
        }), this.distribution({
          name: "queue.overcommitted",
          value: e.overcommitted,
          agentId: i,
          tags: t
        });
      }
      onRoundCompleted(e) {
        const t = {
            failed: e.failed ? "true" : "false",
            scope: It(e.scope)
          },
          i = e.agentId;
        this.increment({
          name: "round",
          value: 1,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round_completed",
          value: 1,
          agentId: i,
          tags: t
        }), void 0 !== e.sinceLastSuccessMs && this.distribution({
          name: "round_completed.since_last_success_ms",
          value: e.sinceLastSuccessMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.duration_ms",
          value: e.durationMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.walk_ms",
          value: e.walkMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.hash_ms",
          value: e.hashMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.presign_ms",
          value: e.presignMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.upload_ms",
          value: e.uploadMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.list_ms",
          value: e.listMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.download_ms",
          value: e.downloadMs,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.files_pushed",
          value: e.filesPushed,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.files_pulled",
          value: e.filesPulled,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.bytes_pushed",
          value: e.bytesPushed,
          agentId: i,
          tags: t
        }), this.distributionIfPositive({
          name: "round.bytes_pulled",
          value: e.bytesPulled,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.files_skipped",
          value: e.filesSkipped,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.refusals",
          value: e.refusals,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.files_conflicted",
          value: e.filesConflicted,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.identical_content_conflicts_suppressed",
          value: e.identicalContentConflictsSuppressed ?? 0,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.conflict_protection_downgrades",
          value: e.conflictProtectionDowngrades,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.legacy_probes",
          value: e.legacyProbes,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.push_entries_parked",
          value: e.pushEntriesParked,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.pulls_deferred",
          value: e.pullsDeferred,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.pulls_skipped_pending_delete",
          value: e.pullsSkippedPendingDelete,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.files_deleted_remote",
          value: e.filesDeletedRemote,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.files_deleted_local",
          value: e.filesDeletedLocal,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.delete_conflicts",
          value: e.deleteConflicts,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.scan_deletes_journaled",
          value: e.scanDeletesJournaled,
          agentId: i,
          tags: t
        }), this.increment({
          name: "rmdir_pushed",
          value: e.rmdirPushed ?? 0,
          agentId: i,
          tags: t
        }), this.increment({
          name: "removed_dirs_applied",
          value: e.removedDirsApplied ?? 0,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.recovery_disarms",
          value: e.recoveryDisarms,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.files_root_dev_renumbers",
          value: e.filesRootDevRenumbers,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.legacy_rows_restored",
          value: e.legacyRowsRestored,
          agentId: i,
          tags: t
        }), void 0 !== e.tombstonesReceived && this.increment({
          name: "round.tombstones_received",
          value: e.tombstonesReceived,
          agentId: i,
          tags: t
        }), void 0 !== e.tombstoneCursorAdvancedMs && this.distributionIfPositive({
          name: "round.tombstone_cursor_advanced_ms",
          value: e.tombstoneCursorAdvancedMs,
          agentId: i,
          tags: t
        }), void 0 !== e.absenceDeletesApplied && this.increment({
          name: "round.absence_deletes_applied",
          value: e.absenceDeletesApplied,
          agentId: i,
          tags: t
        }), void 0 !== e.absenceDeletesSkippedModified && this.increment({
          name: "round.absence_deletes_skipped_modified",
          value: e.absenceDeletesSkippedModified,
          agentId: i,
          tags: t
        }), e.identityRecoveryWipeFailed && this.increment({
          name: "round.identity_recovery_wipe_failed",
          value: 1,
          agentId: i,
          tags: t
        }), this.increment({
          name: "round.errors",
          value: e.errorCount,
          agentId: i,
          tags: t
        }), void 0 !== e.pullOutcome && this.increment({
          name: "pull",
          value: 1,
          agentId: i,
          tags: {
            outcome: e.pullOutcome
          }
        });
        for (const t of e.remoteVersionEvents ?? []) this.increment({
          name: "version",
          value: 1,
          agentId: i,
          tags: {
            event: t.event,
            reason: t.reason
          }
        });
        void 0 !== e.versionAudit && this.increment({
          name: "version_audit",
          value: 1,
          agentId: i,
          tags: {
            result: e.versionAudit
          }
        });
      }
      syncRoundSkipped(e) {
        this.increment({
          name: "sync_round_skipped",
          value: 1,
          agentId: e.agentId,
          tags: {
            reason: It(e.reason)
          }
        });
      }
      onRoundLifecycle(e) {
        const t = e.activity,
          i = {
            ...(void 0 !== e.late ? {
              late: e.late ? "true" : "false"
            } : {}),
            ...(void 0 !== e.reason ? {
              reason: e.reason
            } : {}),
            ...(void 0 !== t ? {
              phase: It(t.phase),
              inflight_op: It(t.inflightOp),
              parked: t.parked ? "true" : "false"
            } : {})
          },
          s = Object.keys(i).length > 0;
        this.increment({
          name: `round_${e.kind}`,
          value: 1,
          agentId: e.agentId,
          ...(s ? {
            tags: i
          } : {})
        }), void 0 !== e.durationMs && this.distributionIfPositive({
          name: `round_${e.kind}.duration_ms`,
          value: e.durationMs,
          agentId: e.agentId,
          ...(s ? {
            tags: i
          } : {})
        }), void 0 !== e.lateMs && this.distributionIfPositive({
          name: `round_${e.kind}.late_ms`,
          value: e.lateMs,
          agentId: e.agentId
        }), void 0 !== t && "timeout" === e.kind && this.distributionIfPositive({
          name: "round_timeout.inflight_age_ms",
          value: t.inflightAgeMs,
          agentId: e.agentId,
          ...(s ? {
            tags: i
          } : {})
        });
      }
      onLockEvent(e) {
        if ("orphan_settled" === e.kind || "orphan_timeout" === e.kind) {
          const t = e.ageMs ?? 0;
          return "orphan_timeout" === e.kind && this.increment({
            name: "orphan_timeout",
            value: 1,
            agentId: e.agentId
          }), void this.distribution({
            name: `${e.kind}.age_ms`,
            value: t,
            agentId: e.agentId
          });
        }
        const t = {};
        void 0 !== e.cause && (t.cause = e.cause), void 0 !== e.holderKind && (t.holder_kind = It(e.holderKind)), void 0 !== e.samePid && (t.same_pid = e.samePid ? "true" : "false"), this.increment({
          name: e.kind,
          value: 1,
          agentId: e.agentId,
          ...(Object.keys(t).length > 0 ? {
            tags: t
          } : {})
        });
      }
      onBlobTransferTiming(e) {
        this.distribution({
          name: `blob_put.${e.phase}_ms`,
          value: e.durationMs,
          agentId: "process",
          tags: {
            reused_socket: e.reusedSocket ? "true" : "false",
            outcome: e.outcome
          }
        });
      }
      onResumeDetected(e) {
        this.increment({
          name: "resume_detected",
          value: 1,
          agentId: e.agentId
        }), this.distributionIfPositive({
          name: "resume_detected.gap_ms",
          value: e.gapMs,
          agentId: e.agentId
        });
      }
      onSchedulerTick(e) {
        this.distribution({
          name: "scheduler_tick",
          value: e.sessions,
          agentId: "process"
        });
      }
      onVersionProbeBatch(e) {
        this.distributionIfPositive({
          name: "probe_batch_size",
          value: e.entries.length,
          agentId: "process"
        });
        for (const t of e.entries) this.increment({
          name: "probe",
          value: 1,
          agentId: t.agentId,
          tags: {
            status: t.status
          }
        });
      }
      onDirtyPassiveStalled(e) {
        this.increment({
          name: "dirty_passive_stalled",
          value: 1,
          agentId: e.agentId
        }), this.distributionIfPositive({
          name: "dirty_passive_stalled.stalled_ms",
          value: e.stalledMs,
          agentId: e.agentId
        });
      }
      recordIndexLookupClosed(e) {
        this.increment({
          name: "index_lookup_closed",
          value: 1,
          agentId: e.agentId
        });
      }
      onError(e) {
        this.increment({
          name: "error",
          value: 1,
          agentId: e.agentId,
          tags: {
            op: It(e.op),
            error_class: It(e.errorClass),
            ...(void 0 === e.errorName ? {} : {
              error_name: It(e.errorName)
            })
          }
        }), void 0 !== e.timeoutClass && this.increment({
          name: "operation_timeout",
          value: 1,
          agentId: e.agentId,
          tags: {
            op: It(e.op),
            timeout_class: e.timeoutClass
          }
        });
      }
      onConflict(e) {
        this.safe(() => {
          this.sink.increment(`${Rt}conflict`, 1, {
            ...this.baseTags,
            store_kind: e.storeKind
          });
        });
      }
      recordStorePin(e) {
        "acquire_failed" !== e.kind ? "waited" === e.kind && void 0 !== e.waitMs && this.distribution({
          name: "store_pin.wait_ms",
          value: e.waitMs,
          agentId: "store-pin"
        }) : this.increment({
          name: "store_pin.acquire_failed",
          value: 1,
          agentId: "store-pin"
        });
      }
      recordStoreEviction(e) {
        const t = {
          outcome: It(e.outcome),
          reason: It(e.reason ?? "none"),
          mode: It(e.mode)
        };
        this.increment({
          name: "store_eviction.outcome",
          value: 1,
          agentId: e.mountKey,
          tags: t
        }), this.distribution({
          name: "store_eviction.hashed_bytes",
          value: e.hashedBytes,
          agentId: e.mountKey,
          tags: t
        }), this.distribution({
          name: "store_eviction.duration_ms",
          value: e.durationMs,
          agentId: e.mountKey,
          tags: t
        });
      }
      recordRootRetired(e) {
        this.increment({
          name: "root_retired",
          value: 1,
          agentId: e.agentId,
          tags: {
            pinned: It(e.pinned),
            root_state: It(e.rootState),
            evicted_tree: It(e.evictedTree),
            eviction_mode: It(e.evictionMode)
          }
        });
      }
      recordMountOutcome(e) {
        const t = {
          outcome: It(e.outcome),
          reason: It(e.reason),
          mount_kind: It(e.mountKind)
        };
        this.increment({
          name: "mount.outcome",
          value: 1,
          agentId: e.agentId,
          tags: t
        }), this.distribution({
          name: "mount.duration_ms",
          value: e.durationMs,
          agentId: e.agentId,
          tags: t
        });
      }
      recordMountRequested(e) {
        this.increment({
          name: "mount_requested",
          value: 1,
          agentId: e.agentId,
          tags: {
            reason: It(e.reason),
            policy: It(e.policy)
          }
        });
      }
      recordWriteBarrier(e) {
        const t = {
          outcome: It(e.outcome)
        };
        this.distributionIfPositive({
          name: "write_barrier.duration_ms",
          value: e.durationMs,
          agentId: e.agentId,
          tags: t
        }), this.increment({
          name: "write_barrier.outcome",
          value: 1,
          agentId: e.agentId,
          tags: t
        });
      }
      recordCitationStarted(e) {
        this.increment({
          name: "citation.started",
          value: 1,
          agentId: e.agentId
        });
      }
      recordCitationResolution(e) {
        const t = {
          tier: It(e.tier),
          outcome: It(e.outcome),
          reason: It(e.reason)
        };
        this.distribution({
          name: "citation.duration_ms",
          value: e.durationMs,
          agentId: e.agentId,
          tags: t
        }), this.increment({
          name: "citation.resolved",
          value: 1,
          agentId: e.agentId,
          tags: t
        });
      }
      recordStatFastPath(e) {
        this.increment({
          name: "stat_fast_path",
          value: 1,
          agentId: e.agentId,
          tags: {
            result: e.result
          }
        });
      }
      recordCitationStaleness(e) {
        this.increment({
          name: "citation.served_staleness",
          value: 1,
          agentId: e.agentId,
          tags: {
            state: It(e.state)
          }
        });
      }
      tokenMinted(e) {
        this.increment({
          name: "token_minted",
          value: 1,
          agentId: e.agentId,
          tags: {
            reason: e.reason
          }
        });
      }
      tokenRefreshUnauthorized(e) {
        this.increment({
          name: "token_refresh_unauthorized",
          value: 1,
          agentId: e.agentId,
          tags: {
            op: It(e.op)
          }
        });
      }
      tokenMintNegativeCached(e) {
        this.increment({
          name: "token_mint_negative_cached",
          value: 1,
          agentId: e.agentId,
          tags: {
            until_finite: Number.isFinite(e.untilMs) ? "true" : "false",
            reason: e.reason
          }
        });
      }
      tokenMintFailureCached(e) {
        this.increment({
          name: "token_mint_failure_cached",
          value: 1,
          agentId: e.agentId,
          tags: {
            kind: e.kind,
            ...(!0 === e.hinted ? {
              hinted: "true"
            } : {})
          }
        });
      }
      tokenMintRetried(e) {
        this.increment({
          name: "token_mint_retried",
          value: 1,
          agentId: e.agentId,
          tags: {
            attempt: String(e.attempt)
          }
        }), Number.isFinite(e.delayMs) && e.delayMs >= 0 && this.distribution({
          name: "token_mint_retry_delay_ms",
          value: e.delayMs,
          agentId: e.agentId
        });
      }
      tokenMintRetryDenied(e) {
        this.increment({
          name: "token_mint_retry_denied",
          value: 1,
          agentId: e.agentId,
          tags: {
            reason: e.reason
          }
        });
      }
      tokenRefreshFailedKeptExisting(e) {
        this.increment({
          name: "token_refresh_failed_kept_existing",
          value: 1,
          agentId: e.agentId
        }), Number.isFinite(e.remainingMs) && e.remainingMs >= 0 && this.distribution({
          name: "token_refresh_failed_kept_existing_remaining_ms",
          value: e.remainingMs,
          agentId: e.agentId
        });
      }
      increment(e) {
        !Number.isFinite(e.value) || e.value <= 0 || this.safe(() => {
          this.sink.increment(`${Rt}${e.name}`, e.value, this.mergeTags({
            agentId: e.agentId,
            tags: e.tags ?? {}
          }));
        });
      }
      gauge(e) {
        Number.isFinite(e.value) && this.safe(() => {
          this.sink.gauge?.(`${Rt}${e.name}`, e.value, this.mergeTags({
            agentId: e.agentId,
            tags: e.tags ?? {}
          }));
        });
      }
      distribution(e) {
        !Number.isFinite(e.value) || e.value < 0 || this.safe(() => {
          this.sink.distribution(`${Rt}${e.name}`, e.value, this.mergeTags({
            agentId: e.agentId,
            tags: e.tags ?? {}
          }));
        });
      }
      distributionIfPositive(e) {
        e.value > 0 && this.distribution(e);
      }
      mergeTags(e) {
        return {
          ...this.baseTags,
          store_kind: (0, bt.Pz)(e.agentId),
          ...e.tags
        };
      }
      safe(e) {
        try {
          e();
        } catch {}
      }
    }
    var Et = i(48161);
    function Ct(e, t) {
      return At(e, () => function (e, t) {
        return Dt(e, function () {
          const e = u.constants;
          let t = e.O_RDWR ?? 0;
          "number" == typeof e.O_CREAT && (t |= e.O_CREAT);
          "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
          "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
          return t;
        }(), t);
      }(e, t));
    }
    function xt(e) {
      return At(e, () => Dt(e, function () {
        const e = u.constants;
        let t = e.O_RDWR ?? 0;
        return "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
      }()));
    }
    function At(e, t) {
      const i = f.dirname(e),
        s = function (e) {
          const t = function () {
            const e = u.constants;
            let t = e.O_RDONLY ?? 0;
            "number" == typeof e.O_DIRECTORY && (t |= e.O_DIRECTORY);
            "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
            "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
            return t;
          }();
          try {
            return u.openSync(e, t);
          } catch (t) {
            if (Bt(t) || $t(t) && "ENOTDIR" === t.code && function (e) {
              try {
                return u.lstatSync(e).isSymbolicLink();
              } catch {
                return !1;
              }
            }(e)) throw new bt.y$({
              code: "symlink_refused",
              message: `Refusing to open sqlite under symlinked parent: ${e}`,
              failedPath: e
            });
            throw t;
          }
        }(i);
      let n = !0;
      try {
        const r = u.fstatSync(s);
        if (!r.isDirectory()) throw new bt.y$({
          code: "symlink_refused",
          message: `Refusing to open sqlite under non-directory parent: ${i}`,
          failedPath: i
        });
        const o = {
          dev: r.dev,
          ino: r.ino
        };
        Nt(o, i);
        const a = t();
        let d;
        try {
          const t = u.fstatSync(a);
          if (!t.isFile()) throw new bt.y$({
            code: "symlink_refused",
            message: `Refusing to open non-regular sqlite path: ${e}`,
            failedPath: e
          });
          Ft(e), d = {
            dev: t.dev,
            ino: t.ino
          };
        } finally {
          u.closeSync(a);
        }
        let l = !1,
          c = !1;
        const h = () => {
          l || (Nt(o, i), function (e, t) {
            const i = Lt();
            let s;
            try {
              s = u.openSync(e, i);
            } catch (t) {
              if (Bt(t)) throw new bt.y$({
                code: "symlink_refused",
                message: `Sqlite path became symlinked between open and verification: ${e}`,
                failedPath: e
              });
              throw t;
            }
            try {
              const i = u.fstatSync(s);
              if (Ft(e), i.dev !== t.dev || i.ino !== t.ino) throw new bt.y$({
                code: "symlink_refused",
                message: `Sqlite path inode drifted between open and verification (expected dev=${t.dev} ino=${t.ino}, got dev=${i.dev} ino=${i.ino}): ${e}`,
                failedPath: e
              });
            } finally {
              u.closeSync(s);
            }
          }(e, d), l = !0);
        };
        return n = !1, {
          sqlitePath: e,
          verifyOpenedInode: h,
          close: () => {
            c || (c = !0, u.closeSync(s));
          }
        };
      } finally {
        n && u.closeSync(s);
      }
    }
    async function Tt(e, t, i) {
      const s = Ot();
      let n;
      try {
        n = await u.promises.open(e, s, i), Ft(e), await n.writeFile(t, {
          encoding: "utf8"
        });
      } catch (t) {
        if (Bt(t)) throw new bt.y$({
          code: "symlink_refused",
          message: `Refusing to create lockfile at symlinked path: ${e}`,
          failedPath: e
        });
        throw t;
      } finally {
        await n?.close();
      }
    }
    function Dt(e, t, i) {
      try {
        return void 0 === i ? u.openSync(e, t) : u.openSync(e, t, i);
      } catch (t) {
        if (Bt(t)) throw new bt.y$({
          code: "symlink_refused",
          message: `Refusing to open symlinked path: ${e}`,
          failedPath: e
        });
        throw t;
      }
    }
    function Ft(e) {
      (0, bt.rs)(e);
    }
    function Nt(e, t) {
      let i;
      try {
        i = u.lstatSync(t);
      } catch (e) {
        throw new bt.y$({
          code: "symlink_refused",
          message: `Unable to lstat parent directory ${t}: ${e instanceof Error ? e.message : String(e)}`,
          failedPath: t
        });
      }
      if (i.isSymbolicLink()) throw new bt.y$({
        code: "symlink_refused",
        message: `Parent directory became symlinked between open and verification: ${t}`,
        failedPath: t
      });
      if (i.dev !== e.dev || i.ino !== e.ino) throw new bt.y$({
        code: "symlink_refused",
        message: `Parent directory inode drifted between open and verification (expected dev=${e.dev} ino=${e.ino}, got dev=${i.dev} ino=${i.ino}): ${t}`,
        failedPath: t
      });
    }
    function Lt() {
      const e = u.constants;
      let t = e.O_RDONLY ?? 0;
      return "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
    }
    function Ot() {
      const e = u.constants;
      let t = e.O_WRONLY ?? 0;
      return "number" == typeof e.O_CREAT && (t |= e.O_CREAT), "number" == typeof e.O_EXCL && (t |= e.O_EXCL), "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
    }
    function Bt(e) {
      return !!$t(e) && ("ELOOP" === e.code || "EMLINK" === e.code || "EPERM" === e.code && "number" == typeof u.constants.O_NOFOLLOW);
    }
    function $t(e) {
      return e instanceof Error && "string" == typeof e.code;
    }
    class Ut extends Error {
      constructor(e) {
        super(e.message), this.code = e.code, this.lockPath = e.lockPath, this.name = "StoreLockError";
      }
    }
    class Wt {
      constructor(e, t) {
        this.options = e, this.owner = t, this.disposed = !1, this.unhealthy = !1, e.mtimeUpdateMs > 0 && (this.timer = setInterval(() => {
          this.refreshMtime().catch(() => {
            this.clearTimer();
          });
        }, e.mtimeUpdateMs), this.timer.unref?.());
      }
      async verifyStillOwned() {
        if (this.disposed) return !1;
        const e = await Gt(this.options.lockPath, {
          fs: this.options.fs,
          throwOnInvalid: !1
        });
        return void 0 !== e && Qt(e, this.owner);
      }
      markUnhealthy() {
        this.unhealthy = !0, this.clearTimer();
      }
      async dispose() {
        if (this.disposed) return;
        this.disposed = !0, this.clearTimer();
        const e = await Gt(this.options.lockPath, {
          fs: this.options.fs,
          throwOnInvalid: !1
        });
        void 0 !== e && Qt(e, this.owner) && (await ei(() => this.options.fs.unlink(this.options.lockPath)));
      }
      async refreshMtime() {
        if (this.disposed || this.unhealthy) return;
        const e = await Gt(this.options.lockPath, this.options);
        if (this.disposed || this.unhealthy) return;
        if (void 0 === e || !Qt(e, this.owner)) return void this.clearTimer();
        const t = new Date(this.options.now());
        await ei(() => this.options.fs.utimes(this.options.lockPath, t, t));
      }
      clearTimer() {
        void 0 !== this.timer && clearInterval(this.timer);
      }
    }
    async function zt(e) {
      const t = Xt(e);
      return (0, bt.Ew)(f.dirname(t.lockPath)), (0, bt.rs)(t.lockPath), jt(t, !1);
    }
    async function qt(e) {
      const t = Xt({
        ...e,
        windowId: "read-active-owner",
        mtimeUpdateMs: 0
      });
      (0, bt.rs)(t.lockPath);
      const i = await Gt(t.lockPath, {
        fs: t.fs,
        throwOnInvalid: !1
      });
      if (void 0 === i) return;
      if (Jt(i, t), !t.processExists(i.pid)) return;
      if (t.now() - (await Vt(t)) > t.staleLockMs) return;
      const s = await Gt(t.lockPath, {
        fs: t.fs,
        throwOnInvalid: !1
      });
      return void 0 !== s && Qt(i, s) ? i : void 0;
    }
    function Kt(e = process.platform) {
      if ("win32" === e) return {
        sid: Yt()
      };
      const t = process.geteuid?.();
      if (void 0 === t) throw new Ut({
        code: "missing_identity",
        message: "Could not determine current uid for store lock",
        lockPath: ""
      });
      return {
        uid: t
      };
    }
    async function jt(e, t) {
      const i = function (e) {
        return {
          uid: e.identity.uid,
          sid: e.identity.sid,
          pid: e.pid,
          hostname: e.hostname,
          windowId: e.windowId,
          acquiredAt: e.now(),
          ...(void 0 === e.ownerKind || 0 === e.ownerKind.length ? {} : {
            kind: e.ownerKind
          })
        };
      }(e);
      try {
        return await e.fs.writeLockExclusive(e.lockPath, JSON.stringify(i), 384), {
          kind: "acquired",
          lock: new Wt(e, i)
        };
      } catch (e) {
        if (!(e instanceof Error) || "EEXIST" !== ti(e)) throw e;
      }
      const s = await Gt(e.lockPath, {
        fs: e.fs,
        throwOnInvalid: !1
      });
      if (void 0 === s) return t ? {
        kind: "held",
        owner: void 0
      } : await Ht(e);
      if (Jt(s, e), t) return {
        kind: "held",
        owner: s
      };
      if (!e.processExists(s.pid)) return await Ht(e);
      if (e.now() - (await Vt(e)) <= e.staleLockMs) return {
        kind: "held",
        owner: s
      };
      await async function (e) {
        if (e <= 0) return;
        await new Promise(t => {
          setTimeout(t, e);
        });
      }(e.staleRecheckDelayMs);
      return e.now() - (await Vt(e)) <= e.staleLockMs ? {
        kind: "held",
        owner: s
      } : await Ht(e);
    }
    async function Ht(e) {
      return await ei(() => e.fs.unlink(e.lockPath)), await jt(e, !0);
    }
    async function Gt(e, t) {
      let i, s;
      try {
        i = await t.fs.readFile(e, "utf8");
      } catch (i) {
        if (i instanceof Error && "ENOENT" === ti(i)) return;
        if (i instanceof Error && ("EACCES" === ti(i) || "EPERM" === ti(i))) {
          if (!1 === t.throwOnInvalid) return;
          throw new Ut({
            code: "invalid_lockfile",
            message: `Unreadable agent store lockfile: ${e}`,
            lockPath: e
          });
        }
        throw i;
      }
      try {
        s = JSON.parse(i);
      } catch {
        if (!1 === t.throwOnInvalid) return;
        throw new Ut({
          code: "invalid_lockfile",
          message: `Invalid agent store lockfile JSON: ${e}`,
          lockPath: e
        });
      }
      const n = function (e) {
        if (!function (e) {
          return "object" == typeof e && null !== e && !Array.isArray(e);
        }(e)) return;
        const {
          pid: t,
          hostname: i,
          windowId: s,
          acquiredAt: n,
          kind: r,
          uid: o,
          sid: a
        } = e;
        if ("number" != typeof t || "string" != typeof i || "string" != typeof s || "number" != typeof n || void 0 !== o && "number" != typeof o || void 0 !== a && "string" != typeof a) return;
        return {
          pid: t,
          hostname: i,
          windowId: s,
          acquiredAt: n,
          ...("string" == typeof r ? {
            kind: r
          } : {}),
          uid: o,
          sid: a
        };
      }(s);
      if (void 0 === n) {
        if (!1 === t.throwOnInvalid) return;
        throw new Ut({
          code: "invalid_lockfile",
          message: `Invalid agent store lockfile contents: ${e}`,
          lockPath: e
        });
      }
      return n;
    }
    async function Vt(e) {
      try {
        return (await e.fs.stat(e.lockPath)).mtimeMs;
      } catch (e) {
        if (e instanceof Error && "ENOENT" === ti(e)) return 0;
        throw e;
      }
    }
    function Jt(e, t) {
      if (e.uid !== t.identity.uid) throw new Ut({
        code: "foreign_identity_lock",
        message: `Agent store lock is held by uid ${e.uid}, expected ${t.identity.uid}`,
        lockPath: t.lockPath
      });
      if (e.sid !== t.identity.sid) throw new Ut({
        code: "foreign_identity_lock",
        message: `Agent store lock is held by sid ${e.sid}, expected ${t.identity.sid}`,
        lockPath: t.lockPath
      });
    }
    function Qt(e, t) {
      return e.pid === t.pid && e.hostname === t.hostname && e.windowId === t.windowId && e.acquiredAt === t.acquiredAt;
    }
    function Xt(e) {
      return {
        lockPath: f.resolve(e.lockPath),
        windowId: e.windowId,
        ownerKind: e.ownerKind,
        hostname: e.hostname ?? Et.hostname(),
        identity: e.identity ?? Kt(),
        now: e.now ?? Date.now,
        pid: e.pid ?? process.pid,
        processExists: e.processExists ?? Zt,
        staleLockMs: e.staleLockMs ?? 6e5,
        staleRecheckDelayMs: e.staleRecheckDelayMs ?? 2e3,
        mtimeUpdateMs: e.mtimeUpdateMs ?? 1e3,
        fs: e.fs ?? {
          readFile: (e, t) => u.promises.readFile(e, t),
          stat: e => u.promises.stat(e),
          unlink: e => u.promises.unlink(e),
          utimes: (e, t, i) => u.promises.utimes(e, t, i),
          writeLockExclusive: (e, t, i) => Tt(e, t, i)
        }
      };
    }
    function Yt() {
      const e = (0, bt.Yy)()?.sid;
      if (void 0 === e) throw new Ut({
        code: "missing_identity",
        message: "Could not determine current Windows lock identity",
        lockPath: ""
      });
      return e;
    }
    function Zt(e) {
      try {
        return process.kill(e, 0), !0;
      } catch (e) {
        return e instanceof Error && "EPERM" === ti(e);
      }
    }
    async function ei(e) {
      try {
        await e();
      } catch (e) {
        if (!(e instanceof Error) || "ENOENT" !== ti(e)) throw e;
      }
    }
    function ti(e) {
      if ("code" in e && "string" == typeof e.code) return e.code;
    }
    const ii = "exclusive-mutation.lock";
    function si(e) {
      return f.join(f.dirname(f.resolve(e)), ".sync", ii);
    }
    async function ni(e) {
      const t = si(e.filesDir);
      (0, bt.Ew)(f.dirname(t));
      const i = await zt({
        lockPath: t,
        windowId: e.ownerId
      });
      return "acquired" === i.kind ? i.lock : void 0;
    }
    async function ri(e) {
      return await qt({
        lockPath: si(e.filesDir)
      });
    }