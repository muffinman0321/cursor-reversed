var Pt = r(93181),
        At = r(90393),
        Rt = r(84683),
        Mt = r(75149),
        Jt = r(83737);
      const Ot = "agent_store_sync.client.",
        Bt = /^[a-zA-Z0-9_.:\-/]+$/;
      function Dt(e) {
        if (0 === e.length) return "other";
        const t = e.length > 64 ? e.slice(0, 64) : e;
        return Bt.test(t) ? t : "other";
      }
      class qt {
        constructor(e) {
          this.sink = e.sink, this.baseTags = {
            ...(e.extraTags ?? {}),
            surface: e.surface,
            [He]: e.service ?? We
          };
        }
        bindRpcService(e) {
          this.baseTags = {
            ...this.baseTags,
            [He]: e
          };
        }
        onDiskFull(e) {
          this.increment({
            name: "disk_full",
            value: 1,
            agentId: e.agentId,
            tags: {
              op: Dt(e.op)
            }
          });
        }
        onSymlinkRefused(e) {
          this.increment({
            name: "symlink_refused",
            value: 1,
            agentId: e.agentId,
            tags: {
              op: Dt(e.op)
            }
          });
        }
        onNetworkError(e) {
          this.increment({
            name: "network_error",
            value: 1,
            agentId: e.agentId,
            tags: {
              op: Dt(e.op),
              error_class: Dt(e.errorClass),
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
              from: Dt(e.from),
              to: Dt(e.to),
              reason: Dt(e.reason)
            }
          });
        }
        onThrottled(e) {
          this.increment({
            name: "throttled",
            value: 1,
            agentId: e.agentId,
            tags: {
              op: Dt(e.op),
              error_class: Dt(e.errorClass),
              exhausted: e.exhausted ? "true" : "false",
              scope: Dt(e.scope.length > 0 ? e.scope : "unknown")
            }
          });
        }
        onSyncRound(e) {
          this.increment({
            name: "sync_round",
            value: 1,
            agentId: e.agentId,
            tags: {
              schedule: Dt(e.schedule)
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
            r = e.agentId;
          this.increment({
            name: "multipart_abandoned",
            value: 1,
            agentId: r,
            tags: t
          }), this.distribution({
            name: "multipart_abandoned.bytes",
            value: e.bytes,
            agentId: r,
            tags: t
          });
        }
        recordQueueOccupancy(e) {
          const t = {
              queue: e.queue
            },
            r = e.agentId;
          this.distribution({
            name: "queue.in_flight",
            value: e.inFlight,
            agentId: r,
            tags: t
          }), this.distribution({
            name: "queue.waiting",
            value: e.waiting,
            agentId: r,
            tags: t
          }), this.distribution({
            name: "queue.overcommitted",
            value: e.overcommitted,
            agentId: r,
            tags: t
          });
        }
        onRoundCompleted(e) {
          const t = {
              failed: e.failed ? "true" : "false",
              scope: Dt(e.scope)
            },
            r = e.agentId;
          this.increment({
            name: "round",
            value: 1,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round_completed",
            value: 1,
            agentId: r,
            tags: t
          }), void 0 !== e.sinceLastSuccessMs && this.distribution({
            name: "round_completed.since_last_success_ms",
            value: e.sinceLastSuccessMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.duration_ms",
            value: e.durationMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.walk_ms",
            value: e.walkMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.hash_ms",
            value: e.hashMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.presign_ms",
            value: e.presignMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.upload_ms",
            value: e.uploadMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.list_ms",
            value: e.listMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.download_ms",
            value: e.downloadMs,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.files_pushed",
            value: e.filesPushed,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.files_pulled",
            value: e.filesPulled,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.bytes_pushed",
            value: e.bytesPushed,
            agentId: r,
            tags: t
          }), this.distributionIfPositive({
            name: "round.bytes_pulled",
            value: e.bytesPulled,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.files_skipped",
            value: e.filesSkipped,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.refusals",
            value: e.refusals,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.files_conflicted",
            value: e.filesConflicted,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.identical_content_conflicts_suppressed",
            value: e.identicalContentConflictsSuppressed ?? 0,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.conflict_protection_downgrades",
            value: e.conflictProtectionDowngrades,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.legacy_probes",
            value: e.legacyProbes,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.push_entries_parked",
            value: e.pushEntriesParked,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.pulls_deferred",
            value: e.pullsDeferred,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.pulls_skipped_pending_delete",
            value: e.pullsSkippedPendingDelete,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.files_deleted_remote",
            value: e.filesDeletedRemote,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.files_deleted_local",
            value: e.filesDeletedLocal,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.delete_conflicts",
            value: e.deleteConflicts,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.scan_deletes_journaled",
            value: e.scanDeletesJournaled,
            agentId: r,
            tags: t
          }), this.increment({
            name: "rmdir_pushed",
            value: e.rmdirPushed ?? 0,
            agentId: r,
            tags: t
          }), this.increment({
            name: "removed_dirs_applied",
            value: e.removedDirsApplied ?? 0,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.recovery_disarms",
            value: e.recoveryDisarms,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.files_root_dev_renumbers",
            value: e.filesRootDevRenumbers,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.legacy_rows_restored",
            value: e.legacyRowsRestored,
            agentId: r,
            tags: t
          }), void 0 !== e.tombstonesReceived && this.increment({
            name: "round.tombstones_received",
            value: e.tombstonesReceived,
            agentId: r,
            tags: t
          }), void 0 !== e.tombstoneCursorAdvancedMs && this.distributionIfPositive({
            name: "round.tombstone_cursor_advanced_ms",
            value: e.tombstoneCursorAdvancedMs,
            agentId: r,
            tags: t
          }), void 0 !== e.absenceDeletesApplied && this.increment({
            name: "round.absence_deletes_applied",
            value: e.absenceDeletesApplied,
            agentId: r,
            tags: t
          }), void 0 !== e.absenceDeletesSkippedModified && this.increment({
            name: "round.absence_deletes_skipped_modified",
            value: e.absenceDeletesSkippedModified,
            agentId: r,
            tags: t
          }), e.identityRecoveryWipeFailed && this.increment({
            name: "round.identity_recovery_wipe_failed",
            value: 1,
            agentId: r,
            tags: t
          }), this.increment({
            name: "round.errors",
            value: e.errorCount,
            agentId: r,
            tags: t
          }), void 0 !== e.pullOutcome && this.increment({
            name: "pull",
            value: 1,
            agentId: r,
            tags: {
              outcome: e.pullOutcome
            }
          });
          for (const t of e.remoteVersionEvents ?? []) this.increment({
            name: "version",
            value: 1,
            agentId: r,
            tags: {
              event: t.event,
              reason: t.reason
            }
          });
          void 0 !== e.versionAudit && this.increment({
            name: "version_audit",
            value: 1,
            agentId: r,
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
              reason: Dt(e.reason)
            }
          });
        }
        onRoundLifecycle(e) {
          const t = e.activity,
            r = {
              ...(void 0 !== e.late ? {
                late: e.late ? "true" : "false"
              } : {}),
              ...(void 0 !== e.reason ? {
                reason: e.reason
              } : {}),
              ...(void 0 !== t ? {
                phase: Dt(t.phase),
                inflight_op: Dt(t.inflightOp),
                parked: t.parked ? "true" : "false"
              } : {})
            },
            n = Object.keys(r).length > 0;
          this.increment({
            name: `round_${e.kind}`,
            value: 1,
            agentId: e.agentId,
            ...(n ? {
              tags: r
            } : {})
          }), void 0 !== e.durationMs && this.distributionIfPositive({
            name: `round_${e.kind}.duration_ms`,
            value: e.durationMs,
            agentId: e.agentId,
            ...(n ? {
              tags: r
            } : {})
          }), void 0 !== e.lateMs && this.distributionIfPositive({
            name: `round_${e.kind}.late_ms`,
            value: e.lateMs,
            agentId: e.agentId
          }), void 0 !== t && "timeout" === e.kind && this.distributionIfPositive({
            name: "round_timeout.inflight_age_ms",
            value: t.inflightAgeMs,
            agentId: e.agentId,
            ...(n ? {
              tags: r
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
          void 0 !== e.cause && (t.cause = e.cause), void 0 !== e.holderKind && (t.holder_kind = Dt(e.holderKind)), void 0 !== e.samePid && (t.same_pid = e.samePid ? "true" : "false"), this.increment({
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
              op: Dt(e.op),
              error_class: Dt(e.errorClass),
              ...(void 0 === e.errorName ? {} : {
                error_name: Dt(e.errorName)
              })
            }
          }), void 0 !== e.timeoutClass && this.increment({
            name: "operation_timeout",
            value: 1,
            agentId: e.agentId,
            tags: {
              op: Dt(e.op),
              timeout_class: e.timeoutClass
            }
          });
        }
        onConflict(e) {
          this.safe(() => {
            this.sink.increment(`${Ot}conflict`, 1, {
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
            outcome: Dt(e.outcome),
            reason: Dt(e.reason ?? "none"),
            mode: Dt(e.mode)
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
              pinned: Dt(e.pinned),
              root_state: Dt(e.rootState),
              evicted_tree: Dt(e.evictedTree),
              eviction_mode: Dt(e.evictionMode)
            }
          });
        }
        recordMountOutcome(e) {
          const t = {
            outcome: Dt(e.outcome),
            reason: Dt(e.reason),
            mount_kind: Dt(e.mountKind)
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
              reason: Dt(e.reason),
              policy: Dt(e.policy)
            }
          });
        }
        recordWriteBarrier(e) {
          const t = {
            outcome: Dt(e.outcome)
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
            tier: Dt(e.tier),
            outcome: Dt(e.outcome),
            reason: Dt(e.reason)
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
              state: Dt(e.state)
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
              op: Dt(e.op)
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
            this.sink.increment(`${Ot}${e.name}`, e.value, this.mergeTags({
              agentId: e.agentId,
              tags: e.tags ?? {}
            }));
          });
        }
        gauge(e) {
          Number.isFinite(e.value) && this.safe(() => {
            this.sink.gauge?.(`${Ot}${e.name}`, e.value, this.mergeTags({
              agentId: e.agentId,
              tags: e.tags ?? {}
            }));
          });
        }
        distribution(e) {
          !Number.isFinite(e.value) || e.value < 0 || this.safe(() => {
            this.sink.distribution(`${Ot}${e.name}`, e.value, this.mergeTags({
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
            store_kind: (0, Jt.Pz)(e.agentId),
            ...e.tags
          };
        }
        safe(e) {
          try {
            e();
          } catch {}
        }
      }
      var Nt = r(48161);
      function Ft(e, t) {
        return Lt(e, () => function (e, t) {
          return jt(e, function () {
            const e = p.constants;
            let t = e.O_RDWR ?? 0;
            "number" == typeof e.O_CREAT && (t |= e.O_CREAT);
            "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
            "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
            return t;
          }(), t);
        }(e, t));
      }
      function Ut(e) {
        return Lt(e, () => jt(e, function () {
          const e = p.constants;
          let t = e.O_RDWR ?? 0;
          return "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
        }()));
      }
      function Lt(e, t) {
        const r = h.dirname(e),
          n = function (e) {
            const t = function () {
              const e = p.constants;
              let t = e.O_RDONLY ?? 0;
              "number" == typeof e.O_DIRECTORY && (t |= e.O_DIRECTORY);
              "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
              "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
              return t;
            }();
            try {
              return p.openSync(e, t);
            } catch (t) {
              if (Kt(t) || Vt(t) && "ENOTDIR" === t.code && function (e) {
                try {
                  return p.lstatSync(e).isSymbolicLink();
                } catch {
                  return !1;
                }
              }(e)) throw new Jt.y$({
                code: "symlink_refused",
                message: `Refusing to open sqlite under symlinked parent: ${e}`,
                failedPath: e
              });
              throw t;
            }
          }(r);
        let s = !0;
        try {
          const o = p.fstatSync(n);
          if (!o.isDirectory()) throw new Jt.y$({
            code: "symlink_refused",
            message: `Refusing to open sqlite under non-directory parent: ${r}`,
            failedPath: r
          });
          const i = {
            dev: o.dev,
            ino: o.ino
          };
          zt(i, r);
          const a = t();
          let c;
          try {
            const t = p.fstatSync(a);
            if (!t.isFile()) throw new Jt.y$({
              code: "symlink_refused",
              message: `Refusing to open non-regular sqlite path: ${e}`,
              failedPath: e
            });
            Gt(e), c = {
              dev: t.dev,
              ino: t.ino
            };
          } finally {
            p.closeSync(a);
          }
          let l = !1,
            u = !1;
          const d = () => {
            l || (zt(i, r), function (e, t) {
              const r = Wt();
              let n;
              try {
                n = p.openSync(e, r);
              } catch (t) {
                if (Kt(t)) throw new Jt.y$({
                  code: "symlink_refused",
                  message: `Sqlite path became symlinked between open and verification: ${e}`,
                  failedPath: e
                });
                throw t;
              }
              try {
                const r = p.fstatSync(n);
                if (Gt(e), r.dev !== t.dev || r.ino !== t.ino) throw new Jt.y$({
                  code: "symlink_refused",
                  message: `Sqlite path inode drifted between open and verification (expected dev=${t.dev} ino=${t.ino}, got dev=${r.dev} ino=${r.ino}): ${e}`,
                  failedPath: e
                });
              } finally {
                p.closeSync(n);
              }
            }(e, c), l = !0);
          };
          return s = !1, {
            sqlitePath: e,
            verifyOpenedInode: d,
            close: () => {
              u || (u = !0, p.closeSync(n));
            }
          };
        } finally {
          s && p.closeSync(n);
        }
      }
      async function $t(e, t, r) {
        const n = Ht();
        let s;
        try {
          s = await p.promises.open(e, n, r), Gt(e), await s.writeFile(t, {
            encoding: "utf8"
          });
        } catch (t) {
          if (Kt(t)) throw new Jt.y$({
            code: "symlink_refused",
            message: `Refusing to create lockfile at symlinked path: ${e}`,
            failedPath: e
          });
          throw t;
        } finally {
          await s?.close();
        }
      }
      function jt(e, t, r) {
        try {
          return void 0 === r ? p.openSync(e, t) : p.openSync(e, t, r);
        } catch (t) {
          if (Kt(t)) throw new Jt.y$({
            code: "symlink_refused",
            message: `Refusing to open symlinked path: ${e}`,
            failedPath: e
          });
          throw t;
        }
      }
      function Gt(e) {
        (0, Jt.rs)(e);
      }
      function zt(e, t) {
        let r;
        try {
          r = p.lstatSync(t);
        } catch (e) {
          throw new Jt.y$({
            code: "symlink_refused",
            message: `Unable to lstat parent directory ${t}: ${e instanceof Error ? e.message : String(e)}`,
            failedPath: t
          });
        }
        if (r.isSymbolicLink()) throw new Jt.y$({
          code: "symlink_refused",
          message: `Parent directory became symlinked between open and verification: ${t}`,
          failedPath: t
        });
        if (r.dev !== e.dev || r.ino !== e.ino) throw new Jt.y$({
          code: "symlink_refused",
          message: `Parent directory inode drifted between open and verification (expected dev=${e.dev} ino=${e.ino}, got dev=${r.dev} ino=${r.ino}): ${t}`,
          failedPath: t
        });
      }
      function Wt() {
        const e = p.constants;
        let t = e.O_RDONLY ?? 0;
        return "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
      }
      function Ht() {
        const e = p.constants;
        let t = e.O_WRONLY ?? 0;
        return "number" == typeof e.O_CREAT && (t |= e.O_CREAT), "number" == typeof e.O_EXCL && (t |= e.O_EXCL), "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
      }
      function Kt(e) {
        return !!Vt(e) && ("ELOOP" === e.code || "EMLINK" === e.code || "EPERM" === e.code && "number" == typeof p.constants.O_NOFOLLOW);
      }
      function Vt(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      class Yt extends Error {
        constructor(e) {
          super(e.message), this.code = e.code, this.lockPath = e.lockPath, this.name = "StoreLockError";
        }
      }
      class Qt {
        constructor(e, t) {
          this.options = e, this.owner = t, this.disposed = !1, this.unhealthy = !1, e.mtimeUpdateMs > 0 && (this.timer = setInterval(() => {
            this.refreshMtime().catch(() => {
              this.clearTimer();
            });
          }, e.mtimeUpdateMs), this.timer.unref?.());
        }
        async verifyStillOwned() {
          if (this.disposed) return !1;
          const e = await nr(this.options.lockPath, {
            fs: this.options.fs,
            throwOnInvalid: !1
          });
          return void 0 !== e && ir(e, this.owner);
        }
        markUnhealthy() {
          this.unhealthy = !0, this.clearTimer();
        }
        async dispose() {
          if (this.disposed) return;
          this.disposed = !0, this.clearTimer();
          const e = await nr(this.options.lockPath, {
            fs: this.options.fs,
            throwOnInvalid: !1
          });
          void 0 !== e && ir(e, this.owner) && (await ur(() => this.options.fs.unlink(this.options.lockPath)));
        }
        async refreshMtime() {
          if (this.disposed || this.unhealthy) return;
          const e = await nr(this.options.lockPath, this.options);
          if (this.disposed || this.unhealthy) return;
          if (void 0 === e || !ir(e, this.owner)) return void this.clearTimer();
          const t = new Date(this.options.now());
          await ur(() => this.options.fs.utimes(this.options.lockPath, t, t));
        }
        clearTimer() {
          void 0 !== this.timer && clearInterval(this.timer);
        }
      }
      async function Xt(e) {
        const t = ar(e);
        return (0, Jt.Ew)(h.dirname(t.lockPath)), (0, Jt.rs)(t.lockPath), tr(t, !1);
      }
      async function Zt(e) {
        const t = ar({
          ...e,
          windowId: "read-active-owner",
          mtimeUpdateMs: 0
        });
        (0, Jt.rs)(t.lockPath);
        const r = await nr(t.lockPath, {
          fs: t.fs,
          throwOnInvalid: !1
        });
        if (void 0 === r) return;
        if (or(r, t), !t.processExists(r.pid)) return;
        if (t.now() - (await sr(t)) > t.staleLockMs) return;
        const n = await nr(t.lockPath, {
          fs: t.fs,
          throwOnInvalid: !1
        });
        return void 0 !== n && ir(r, n) ? r : void 0;
      }
      function er(e = process.platform) {
        if ("win32" === e) return {
          sid: cr()
        };
        const t = process.geteuid?.();
        if (void 0 === t) throw new Yt({
          code: "missing_identity",
          message: "Could not determine current uid for store lock",
          lockPath: ""
        });
        return {
          uid: t
        };
      }
      async function tr(e, t) {
        const r = function (e) {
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
          return await e.fs.writeLockExclusive(e.lockPath, JSON.stringify(r), 384), {
            kind: "acquired",
            lock: new Qt(e, r)
          };
        } catch (e) {
          if (!(e instanceof Error) || "EEXIST" !== dr(e)) throw e;
        }
        const n = await nr(e.lockPath, {
          fs: e.fs,
          throwOnInvalid: !1
        });
        if (void 0 === n) return t ? {
          kind: "held",
          owner: void 0
        } : await rr(e);
        if (or(n, e), t) return {
          kind: "held",
          owner: n
        };
        if (!e.processExists(n.pid)) return await rr(e);
        if (e.now() - (await sr(e)) <= e.staleLockMs) return {
          kind: "held",
          owner: n
        };
        await async function (e) {
          if (e <= 0) return;
          await new Promise(t => {
            setTimeout(t, e);
          });
        }(e.staleRecheckDelayMs);
        return e.now() - (await sr(e)) <= e.staleLockMs ? {
          kind: "held",
          owner: n
        } : await rr(e);
      }
      async function rr(e) {
        return await ur(() => e.fs.unlink(e.lockPath)), await tr(e, !0);
      }
      async function nr(e, t) {
        let r, n;
        try {
          r = await t.fs.readFile(e, "utf8");
        } catch (r) {
          if (r instanceof Error && "ENOENT" === dr(r)) return;
          if (r instanceof Error && ("EACCES" === dr(r) || "EPERM" === dr(r))) {
            if (!1 === t.throwOnInvalid) return;
            throw new Yt({
              code: "invalid_lockfile",
              message: `Unreadable agent store lockfile: ${e}`,
              lockPath: e
            });
          }
          throw r;
        }
        try {
          n = JSON.parse(r);
        } catch {
          if (!1 === t.throwOnInvalid) return;
          throw new Yt({
            code: "invalid_lockfile",
            message: `Invalid agent store lockfile JSON: ${e}`,
            lockPath: e
          });
        }
        const s = function (e) {
          if (!function (e) {
            return "object" == typeof e && null !== e && !Array.isArray(e);
          }(e)) return;
          const {
            pid: t,
            hostname: r,
            windowId: n,
            acquiredAt: s,
            kind: o,
            uid: i,
            sid: a
          } = e;
          if ("number" != typeof t || "string" != typeof r || "string" != typeof n || "number" != typeof s || void 0 !== i && "number" != typeof i || void 0 !== a && "string" != typeof a) return;
          return {
            pid: t,
            hostname: r,
            windowId: n,
            acquiredAt: s,
            ...("string" == typeof o ? {
              kind: o
            } : {}),
            uid: i,
            sid: a
          };
        }(n);
        if (void 0 === s) {
          if (!1 === t.throwOnInvalid) return;
          throw new Yt({
            code: "invalid_lockfile",
            message: `Invalid agent store lockfile contents: ${e}`,
            lockPath: e
          });
        }
        return s;
      }
      async function sr(e) {
        try {
          return (await e.fs.stat(e.lockPath)).mtimeMs;
        } catch (e) {
          if (e instanceof Error && "ENOENT" === dr(e)) return 0;
          throw e;
        }
      }