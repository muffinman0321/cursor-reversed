async function gl(e) {
        const {
            options: t,
            storesRoot: r,
            mountKey: n,
            hashBudgetBytes: s
          } = e,
          o = (t.now ?? Date.now)(),
          i = t.now ?? Date.now,
          a = t.processExists ?? lr,
          c = (0, Jt.WX)(t.store, n),
          l = (0, Jt.dv)(c);
        let u,
          d,
          m = !1,
          g = !1;
        const y = (e, t = {}) => ({
            mountKey: n,
            outcome: e,
            ...(void 0 === t.reason ? {} : {
              reason: t.reason
            }),
            hashedBytes: t.hashedBytes ?? 0,
            durationMs: Math.max(0, i() - o)
          }),
          w = h.join(l, ".sync"),
          v = (0, Jt.mD)(c),
          _ = xl(w, "directory");
        const b = xl(v, "file");
        let S = !1;
        try {
          (0, Jt.rs)(l);
          const e = await Xt({
            lockPath: (0, Jt.N1)(c),
            windowId: t.windowId,
            identity: er(),
            now: i,
            processExists: a,
            staleLockMs: Number.POSITIVE_INFINITY
          });
          if ("acquired" !== e.kind) return y("skipped_locked");
          u = e.lock, S = !0;
          const o = i();
          if ("live" === (await _c({
            store: t.store,
            mountKey: n,
            windowId: t.windowId,
            processExists: a,
            now: () => o,
            markTtlMs: t.markTtlMs
          })).kind) return y("skipped_marked");
          if (d = {
            version: 1,
            pid: process.pid,
            windowId: t.windowId,
            startedAtMs: o
          }, wl(t, n, a)) return y("skipped_pinned");
          if (p.existsSync(dc(t.store, n)) || p.existsSync((0, Jt.mD)(c))) {
            const e = xc({
              store: t.store,
              mountKey: n,
              now: i()
            });
            if (void 0 === e || e < t.maxIdleMs) return y("skipped_pinned", {
              reason: "recently_used"
            });
          }
          if (t.isMountLive(n)) return y("skipped_live");
          const m = await Za({
            parts: c,
            sqlite: t.sqlite,
            statFastPathMode: t.statFastPathMode,
            hashBudgetBytes: s,
            now: i
          });
          if ("clean" !== m.kind) {
            const e = function (e) {
              if ("dirty" === e.kind) return {
                outcome: "skipped_dirty",
                reason: e.reason,
                hashedBytes: e.counts.hashedBytes
              };
              return {
                outcome: yl(e.reason),
                reason: e.reason,
                hashedBytes: 0
              };
            }(m);
            return y(e.outcome, {
              reason: e.reason,
              hashedBytes: e.hashedBytes
            });
          }
          if (!(await u.verifyStillOwned())) return y("lock_lost", {
            hashedBytes: m.hashedBytes
          });
          if (await t.beforeLateRecheck?.(n), t.isMountLive(n)) return y("skipped_live", {
            hashedBytes: m.hashedBytes
          });
          if (wl(t, n, a)) return y("late_pin", {
            hashedBytes: m.hashedBytes
          });
          if (i() - d.startedAtMs >= t.markTtlMs / 2) return y("mark_expired", {
            hashedBytes: m.hashedBytes
          });
          if ("dry_run" === t.mode) return y("would_evict", {
            hashedBytes: m.hashedBytes
          });
          await t.beforeRename?.(n);
          const w = i(),
            v = (0, Jt.ol)({
              mountKey: n,
              evictedAtMs: w,
              uuid: (0, Ps.randomUUID)()
            }),
            _ = h.join(r, Jt.Jl);
          (0, Jt.Ew)(_);
          const b = h.join(_, v);
          try {
            await (t.rename ?? p.promises.rename)(l, b);
          } catch (e) {
            if (function (e) {
              const t = Tl(e);
              return "EBUSY" === t || "EPERM" === t || "ENOTEMPTY" === t || "EACCES" === t;
            }(e)) return y("rename_failed", {
              reason: Tl(e),
              hashedBytes: m.hashedBytes
            });
            throw e;
          }
          if (g = !0, await u.dispose(), u = void 0, !(await async function (e, t, r) {
            const n = h.join(e, "files");
            let s;
            try {
              const e = p.lstatSync(n);
              if (e.isSymbolicLink() || !e.isDirectory()) return !1;
              const t = E(n);
              if (t.refusals.length > 0) return !1;
              s = t.files;
            } catch (e) {
              if (e instanceof f) return !1;
              if (Cl(e) && "ENOENT" === e.code) return 0 === t.length;
              throw e;
            }
            if (s.length !== t.length) return !1;
            const o = new Map(t.map(e => [e.relPath, e]));
            for (const e of s) {
              const t = o.get(e.relPath);
              if (void 0 === t) return !1;
              const n = p.lstatSync(e.absPath, {
                  bigint: !0
                }),
                s = "win32" !== r && n.ctimeNs !== t.ctimeNs;
              if (!n.isFile() || Number(n.size) !== t.size || n.mtimeNs !== t.mtimeNs || s || n.ino !== t.ino) return !1;
              try {
                if ((await Ba({
                  absPath: e.absPath,
                  maxBytes: Ti,
                  expectedDev: Number(n.dev),
                  expectedIno: Number(n.ino)
                })).sha !== t.sha256) return !1;
              } catch {
                return !1;
              }
            }
            return !0;
          }(b, m.snapshot, t.platform ?? process.platform))) {
            const e = await async function (e) {
              const {
                  options: t,
                  storesRoot: r,
                  movedPath: n,
                  movedName: s
                } = e,
                o = h.join(r, Jt.qA);
              try {
                return (0, Jt.Ew)(o), void (await (t.rename ?? p.promises.rename)(n, h.join(o, s)));
              } catch (e) {
                const r = `${n}${al}`;
                try {
                  await (t.rename ?? p.promises.rename)(n, r);
                } catch {
                  !function (e) {
                    try {
                      p.writeFileSync(h.join(e, cl), "");
                    } catch {
                      return;
                    }
                  }(n);
                }
                return `kept_in_evicted:${Tl(e) ?? "rename_failed"}`;
              }
            }({
              options: t,
              storesRoot: r,
              movedPath: b,
              movedName: v
            });
            return y("salvaged", {
              reason: e,
              hashedBytes: m.hashedBytes
            });
          }
          return await k(), "quarantine" === t.mode ? (await $t(h.join(b, il), `${JSON.stringify({
            mountKey: n,
            evictedAtMs: w
          })}\n`, 384), y("quarantined", {
            hashedBytes: m.hashedBytes
          })) : (await (t.rm ?? kl)(b, {
            recursive: !0,
            force: !0,
            maxRetries: 3,
            retryDelay: 100
          }), await async function (e) {
            try {
              await $t(e.filePath, `${JSON.stringify({
                mountKey: e.mountKey,
                evictedAtMs: e.evictedAtMs
              })}\n`, 384);
            } catch {}
          }({
            filePath: h.join(_, v),
            mountKey: n,
            evictedAtMs: w
          }), y(m.empty ? "evicted_empty" : "evicted", {
            hashedBytes: m.hashedBytes
          }));
        } catch (e) {
          return y("error", {
            reason: Tl(e) ?? "failed"
          });
        } finally {
          if (void 0 !== u && (await u.dispose().catch(() => {}), u = void 0), S && !g && (void 0 !== _ && El(w, _, "directory"), void 0 !== b && El(v, b, "file")), m || (await k().catch(() => {})), g) try {
            !function (e, t, r) {
              const n = wc({
                store: e.store,
                mountKey: t,
                processExists: r
              });
              for (const e of n.pins) if (!e.live) try {
                p.lstatSync(e.path).isFile() && p.unlinkSync(e.path);
              } catch (e) {
                if ("ENOENT" !== Tl(e)) throw e;
              }
              vl(dc(e.store, t)), vl(pc(e.store, t)), vl(h.dirname(dc(e.store, t)));
            }(t, n, a);
          } catch {}
        }
        function k() {
          return void 0 === d || m ? Promise.resolve() : (m = !0, bc({
            store: t.store,
            mountKey: n,
            expected: d,
            processExists: a
          }));
        }
      }
      function yl(e) {
        switch (e) {
          case "schema":
            return "skipped_schema";
          case "open_handle":
            return "skipped_open_handle";
          case "residue":
            return "skipped_residue";
          case "budget":
            return "skipped_budget";
          case "unreadable":
            return "skipped_unreadable";
          default:
            return e;
        }
      }
      function wl(e, t, r) {
        return wc({
          store: e.store,
          mountKey: t,
          processExists: r
        }).pins.some(e => e.live);
      }
      function vl(e) {
        try {
          const t = p.lstatSync(e);
          if (!t.isDirectory() || t.isSymbolicLink()) return;
          p.rmdirSync(e);
        } catch (e) {
          const t = Tl(e);
          if ("ENOENT" === t || "ENOTEMPTY" === t || "EEXIST" === t) return;
          throw e;
        }
      }
      async function _l(e) {
        const t = (0, Jt.vS)(e.name);
        if (void 0 === t || e.now() - t.evictedAtMs < e.quarantineMs) return;
        const r = h.join(e.evictedDir, e.name),
          n = e.now();
        try {
          await e.remove(r, {
            recursive: !1,
            force: !0,
            maxRetries: 3,
            retryDelay: 100
          }), e.emit({
            mountKey: t.mountKey,
            outcome: "reclaimed",
            hashedBytes: 0,
            durationMs: Math.max(0, e.now() - n)
          });
        } catch (r) {
          e.emit({
            mountKey: t.mountKey,
            outcome: "reclaim_failed",
            reason: Tl(r) ?? "failed",
            hashedBytes: 0,
            durationMs: Math.max(0, e.now() - n)
          });
        }
      }
      function bl(e) {
        const t = Il(h.join(e, cl));
        return void 0 !== t && t.isFile() && !t.isSymbolicLink();
      }
      function Sl(e) {
        let t;
        try {
          t = p.readFileSync(h.join(e, il), "utf8");
        } catch (e) {
          if (Cl(e) && "ENOENT" === e.code) return;
          throw e;
        }
        try {
          const e = JSON.parse(t);
          if ("object" == typeof e && null !== e && "evictedAtMs" in e) {
            const t = e.evictedAtMs;
            if ("number" == typeof t && Number.isSafeInteger(t)) return t;
          }
        } catch {
          return;
        }
      }
      function kl(e, t) {
        return p.promises.rm(e, t);
      }
      function xl(e, t) {
        const r = Il(e);
        if (void 0 !== r && !r.isSymbolicLink() && ("directory" === t ? r.isDirectory() : r.isFile())) return r.mtime;
      }
      function El(e, t, r) {
        try {
          const n = p.lstatSync(e);
          if (n.isSymbolicLink()) return;
          if ("directory" === r ? !n.isDirectory() : !n.isFile()) return;
          p.utimesSync(e, n.atime, t);
        } catch {
          return;
        }
      }
      function Il(e) {
        try {
          return p.lstatSync(e);
        } catch (e) {
          if (Cl(e) && "ENOENT" === e.code) return;
          throw e;
        }
      }
      function Tl(e) {
        return Cl(e) ? e.code : void 0;
      }
      function Cl(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      function Pl({
        parentAbs: e,
        childAbs: t
      }) {
        const r = h.resolve(e),
          n = h.resolve(t);
        if (n === r) return !0;
        const s = h.relative(r, n);
        return s.length > 0 && !s.startsWith("..") && !h.isAbsolute(s);
      }
      function Al(e, t) {
        if (0 === e.length || !h.isAbsolute(e)) return;
        let r,
          n = -1;
        for (const s of t) {
          if (!Pl({
            parentAbs: s.filesDir,
            childAbs: e
          })) continue;
          const t = h.resolve(s.filesDir).length;
          t > n && (r = s, n = t);
        }
        return r;
      }
      const Rl = ["eager", "lazy"],
        Ml = ["legacy_sweep", "off", "dry_run", "quarantine", "on"],
        Jl = ["prompt_inventory", "env_provider", "write_detected", "explicit_sync", "resume", "inherited", "import", "flush"],
        Ol = ["scan", "size_asc"],
        Bl = {
          syncDebounceMs: "sync_debounce_ms",
          idleBackoffFactor: "idle_backoff_factor",
          syncIdleMaxMs: "sync_idle_max_ms",
          idleQuiesceMs: "idle_quiesce_ms",
          largeTargetTtlMs: "large_target_ttl_ms",
          syncBackoffBaseMs: "sync_backoff_base_ms",
          syncBackoffMaxMs: "sync_backoff_max_ms",
          projectSyncDebounceMs: "project_sync_debounce_ms",
          projectSyncIdleMaxMs: "project_sync_idle_max_ms",
          projectSyncBackoffBaseMs: "project_sync_backoff_base_ms",
          projectSyncBackoffMaxMs: "project_sync_backoff_max_ms",
          passiveRetryIntervalMs: "passive_retry_interval_ms",
          passiveIndexPollIntervalMs: "passive_index_poll_interval_ms",
          pathRefreshMinIntervalMs: "path_refresh_min_interval_ms",
          maxFileSizeBytes: "max_file_size_bytes",
          tokenRefreshBufferMs: "token_refresh_buffer_ms",
          mintTerminalDenialCacheMs: "mint_terminal_denial_cache_ms",
          mintHonorHintOnBackoffCodes: "mint_honor_hint_on_backoff_codes",
          skipDeniedMountSync: "skip_denied_mount_sync",
          rpcRetryMaxAttempts: "rpc_retry_max_attempts",
          rpcRetryBaseDelayMs: "rpc_retry_base_delay_ms",
          rpcRetryMaxDelayMs: "rpc_retry_max_delay_ms",
          rpcRetryMultiplier: "rpc_retry_multiplier",
          rpcTimeoutMs: "rpc_timeout_ms",
          blobIdleTimeoutMs: "blob_idle_timeout_ms",
          blobConnectTimeoutMs: "blob_connect_timeout_ms",
          syncRoundTimeoutMs: "sync_round_timeout_ms",
          syncRoundProgressTimeoutMs: "sync_round_progress_timeout_ms",
          syncRoundHardCapMs: "sync_round_hard_cap_ms",
          syncRoundUnwindTimeoutMs: "sync_round_unwind_timeout_ms",
          lockReleaseFailureThreshold: "lock_release_failure_threshold",
          lockReleaseFailureStreakThreshold: "lock_release_failure_streak_threshold",
          lockReleaseFailureStreakPassiveMs: "lock_release_failure_streak_passive_ms",
          orphanMaxAgeMs: "orphan_max_age_ms",
          resumeGapThresholdMs: "resume_gap_threshold_ms",
          resumeDetectionMode: "resume_detection_mode",
          dirtyPassiveStalledThresholdMs: "dirty_passive_stalled_threshold_ms",
          s3Concurrency: "s3_concurrency",
          listConcurrency: "list_concurrency",
          listWalkConcurrency: "list_walk_concurrency",
          hashConcurrency: "hash_concurrency",
          presignConcurrency: "presign_concurrency",
          queueAbortReleasesSlot: "queue_abort_releases_slot",
          multipartUploadThresholdBytes: "multipart_upload_threshold_bytes",
          multipartPartSizeBytes: "multipart_part_size_bytes",
          multipartPresignWindowSize: "multipart_presign_window_size",
          pullPresignWindowSize: "pull_presign_window_size",
          multipartCompleteMaxAttempts: "multipart_complete_max_attempts",
          multipartMaxRestarts: "multipart_max_restarts",
          multipartMaxConflictRenames: "multipart_max_conflict_renames",
          multipartMaxExpiryRefreshes: "multipart_max_expiry_refreshes",
          writeBarrierTimeoutMs: "write_barrier_timeout_ms",
          scopedReservedSlots: "scoped_reserved_slots",
          pathSyncRequestPollMs: "path_sync_request_poll_ms",
          pathSyncRequestWaitPollMs: "path_sync_request_wait_poll_ms",
          exclusiveMutationClaimPollMs: "exclusive_mutation_claim_poll_ms",
          sharedScheduler: "shared_scheduler",
          storeRootIdFence: "store_root_id_fence",
          acceptSameVolumeFilesRootDevRenumber: "accept_same_volume_files_root_dev_renumber",
          indexClosedInvalidatesSession: "index_closed_invalidates_session",
          periodicCoalesceMs: "periodic_coalesce_ms",
          staleStoreRootMaxIdleMs: "stale_store_root_max_idle_ms",
          storeEvictionMode: "store_eviction_mode",
          storeEvictionQuarantineMs: "store_eviction_quarantine_ms",
          storeEvictionMaxRootsPerRun: "store_eviction_max_roots_per_run",
          storeEvictionMaxHashBytesPerRun: "store_eviction_max_hash_bytes_per_run",
          storeEvictionMarkTtlMs: "store_eviction_mark_ttl_ms",
          storeEvictionMinIntervalMs: "store_eviction_min_interval_ms",
          tombstoneFullRefreshRounds: "tombstone_full_refresh_rounds",
          tombstoneFullRefreshIntervalMs: "tombstone_full_refresh_interval_ms",
          tombstonePruneSlackMs: "tombstone_prune_slack_ms",
          remoteVersionEnabled: "remote_version_enabled",
          versionFullListIntervalMs: "version_full_list_interval_ms",
          versionAuditSampleRate: "version_audit_sample_rate",
          versionProbeEnabled: "version_probe_enabled",
          versionProbeMaxEntries: "version_probe_max_entries",
          mintRetryPolicyVersion: "mint_retry_policy_version",
          mintRetryMaxAttempts: "mint_retry_max_attempts",
          mintRetryBaseDelayMs: "mint_retry_base_delay_ms",
          mintRetryMaxDelayMs: "mint_retry_max_delay_ms",
          mintRetryBudgetRatio: "mint_retry_budget_ratio",
          mintRetryBudgetFloor: "mint_retry_budget_floor",
          mintTransientNegativeCacheBaseMs: "mint_transient_negative_cache_base_ms",
          mintTransientNegativeCacheMaxMs: "mint_transient_negative_cache_max_ms",
          mintGateOpenThreshold: "mint_gate_open_threshold",
          mintGateWindowMs: "mint_gate_window_ms",
          mintGateOpenBaseMs: "mint_gate_open_base_ms",
          mintGateOpenMaxMs: "mint_gate_open_max_ms",
          tokenRefreshJitterRatio: "token_refresh_jitter_ratio",
          minTokenSlackMs: "min_token_slack_ms",
          localStatFastPath: "local_stat_fast_path",
          localStatFastPathAuditRate: "local_stat_fast_path_audit_rate",
          localStatRacyMarginMs: "local_stat_racy_margin_ms",
          harnessRecoveryPolicy: "harness_recovery_policy",
          harnessRecoveryStartJitterMs: "harness_recovery_start_jitter_ms",
          harnessRecoveryProbeBaseMs: "harness_recovery_probe_base_ms",
          harnessRecoveryProbeMaxMs: "harness_recovery_probe_max_ms",
          harnessRememberedMountsMax: "harness_remembered_mounts_max",
          mountPolicy: "mount_policy",
          pushOrder: "push_order",
          abortYieldedPathRounds: "abort_yielded_path_rounds"
        },
        Dl = 864e5,
        ql = Object.freeze({
          syncDebounceMs: 5e3,
          idleBackoffFactor: 1,
          syncIdleMaxMs: 5e3,
          idleQuiesceMs: 0,
          largeTargetTtlMs: 18e5,
          syncBackoffBaseMs: 5e3,
          syncBackoffMaxMs: 6e4,
          projectSyncDebounceMs: 5e3,
          projectSyncIdleMaxMs: 5e3,
          projectSyncBackoffBaseMs: 5e3,
          projectSyncBackoffMaxMs: 6e4,
          passiveRetryIntervalMs: 5e3,
          passiveIndexPollIntervalMs: 2e3,
          pathRefreshMinIntervalMs: 1e3,
          maxFileSizeBytes: Ti,
          tokenRefreshBufferMs: 6e4,
          mintTerminalDenialCacheMs: 18e5,
          mintHonorHintOnBackoffCodes: !0,
          skipDeniedMountSync: 0,
          rpcRetryMaxAttempts: 3,
          rpcRetryBaseDelayMs: 250,
          rpcRetryMaxDelayMs: 5e3,
          rpcRetryMultiplier: 2,
          rpcTimeoutMs: 6e4,
          blobIdleTimeoutMs: 6e4,
          blobConnectTimeoutMs: 0,
          syncRoundTimeoutMs: 3e5,
          syncRoundProgressTimeoutMs: 0,
          syncRoundHardCapMs: 0,
          syncRoundUnwindTimeoutMs: 3e4,
          lockReleaseFailureThreshold: 3,
          lockReleaseFailureStreakThreshold: 0,
          lockReleaseFailureStreakPassiveMs: 3e5,
          orphanMaxAgeMs: 0,
          resumeGapThresholdMs: 12e4,
          resumeDetectionMode: "mono_gap",
          dirtyPassiveStalledThresholdMs: 12e4,
          s3Concurrency: 8,
          listConcurrency: 4,
          listWalkConcurrency: 4,
          hashConcurrency: 4,
          presignConcurrency: 4,
          queueAbortReleasesSlot: !1,
          multipartUploadThresholdBytes: Ci,
          multipartPartSizeBytes: Pi,
          multipartPresignWindowSize: 8,
          pullPresignWindowSize: 500,
          multipartCompleteMaxAttempts: 3,
          multipartMaxRestarts: 1,
          multipartMaxConflictRenames: 1,
          multipartMaxExpiryRefreshes: 1,
          writeBarrierTimeoutMs: 2e3,
          scopedReservedSlots: 1,
          pathSyncRequestPollMs: 250,
          pathSyncRequestWaitPollMs: 50,
          exclusiveMutationClaimPollMs: 250,
          sharedScheduler: !1,
          storeRootIdFence: !1,
          acceptSameVolumeFilesRootDevRenumber: !1,
          indexClosedInvalidatesSession: !1,
          periodicCoalesceMs: 2e3,
          staleStoreRootMaxIdleMs: 7 * Dl,
          storeEvictionMode: "legacy_sweep",
          storeEvictionQuarantineMs: Dl,
          storeEvictionMaxRootsPerRun: 4,
          storeEvictionMaxHashBytesPerRun: 268435456,
          storeEvictionMarkTtlMs: 6e5,
          storeEvictionMinIntervalMs: 216e5,
          tombstoneFullRefreshRounds: 2880,
          tombstoneFullRefreshIntervalMs: Mi,
          tombstonePruneSlackMs: Ji,
          remoteVersionEnabled: !1,
          versionFullListIntervalMs: ji,
          versionAuditSampleRate: 0,
          versionProbeEnabled: !1,
          versionProbeMaxEntries: 50,
          mintRetryPolicyVersion: 1,
          mintRetryMaxAttempts: 2,
          mintRetryBaseDelayMs: 250,
          mintRetryMaxDelayMs: 2e3,
          mintRetryBudgetRatio: .1,
          mintRetryBudgetFloor: 3,
          mintTransientNegativeCacheBaseMs: 5e3,
          mintTransientNegativeCacheMaxMs: 12e4,
          mintGateOpenThreshold: 5,
          mintGateWindowMs: 3e4,
          mintGateOpenBaseMs: 5e3,
          mintGateOpenMaxMs: 12e4,
          tokenRefreshJitterRatio: .5,
          minTokenSlackMs: 5e3,
          localStatFastPath: "off",
          localStatFastPathAuditRate: 1,
          localStatRacyMarginMs: 2e3,
          harnessRecoveryPolicy: "recover",
          harnessRecoveryStartJitterMs: 3e4,
          harnessRecoveryProbeBaseMs: 3e5,
          harnessRecoveryProbeMaxMs: 36e5,
          harnessRememberedMountsMax: 16,
          mountPolicy: "eager",
          pushOrder: "scan",
          abortYieldedPathRounds: !1
        }),
        Nl = Object.freeze({
          ...ql,
          mountPolicy: "lazy"
        });
      function Fl(e = "ide") {
        return "ide" === e ? Nl : ql;
      }
      const Ul = 1048576,
        Ll = {
          syncDebounceMs: {
            min: 250,
            max: 36e5
          },
          idleBackoffFactor: {
            min: 1,
            max: 4
          },
          syncIdleMaxMs: {
            min: 250,
            max: 36e5
          },
          idleQuiesceMs: {
            min: 0,
            max: 36e5
          },
          largeTargetTtlMs: {
            min: 6e4,
            max: 864e5
          },
          syncBackoffBaseMs: {
            min: 100,
            max: 36e5
          },
          syncBackoffMaxMs: {
            min: 100,
            max: 36e5
          },
          projectSyncDebounceMs: {
            min: 250,
            max: 36e5
          },
          projectSyncIdleMaxMs: {
            min: 250,
            max: 36e5
          },
          projectSyncBackoffBaseMs: {
            min: 100,
            max: 36e5
          },
          projectSyncBackoffMaxMs: {
            min: 100,
            max: 36e5
          },
          passiveRetryIntervalMs: {
            min: 0,
            max: 36e5
          },
          passiveIndexPollIntervalMs: {
            min: 0,
            max: 36e5
          },
          pathRefreshMinIntervalMs: {
            min: 0,
            max: 36e5
          },
          maxFileSizeBytes: {
            min: 1024,
            max: 1073741824
          },
          tokenRefreshBufferMs: {
            min: 0,
            max: 6e5
          },
          mintTerminalDenialCacheMs: {
            min: 6e4,
            max: Dl
          },
          skipDeniedMountSync: {
            min: 0,
            max: 1
          },
          rpcRetryMaxAttempts: {
            min: 1,
            max: 10
          },
          rpcRetryBaseDelayMs: {
            min: 1,
            max: 6e4
          },
          rpcRetryMaxDelayMs: {
            min: 1,
            max: 3e5
          },
          rpcRetryMultiplier: {
            min: 1,
            max: 10
          },
          rpcTimeoutMs: {
            min: 1e3,
            max: 6e5
          },
          blobIdleTimeoutMs: {
            min: 1e3,
            max: 6e5
          },
          blobConnectTimeoutMs: {
            min: 1e3,
            max: 3e5
          },
          syncRoundTimeoutMs: {
            min: 3e4,
            max: 36e5
          },
          syncRoundProgressTimeoutMs: {
            min: 3e4,
            max: 36e5
          },
          syncRoundHardCapMs: {
            min: 6e4,
            max: 72e5
          },
          syncRoundUnwindTimeoutMs: {
            min: 1e3,
            max: 6e5
          },
          lockReleaseFailureThreshold: {
            min: 1,
            max: 20
          },
          lockReleaseFailureStreakThreshold: {
            min: 0,
            max: 100
          },
          lockReleaseFailureStreakPassiveMs: {
            min: 5e3,
            max: 36e5
          },
          orphanMaxAgeMs: {
            min: 6e5,
            max: 864e5
          },
          resumeGapThresholdMs: {
            min: 3e4,
            max: 36e5
          },
          dirtyPassiveStalledThresholdMs: {
            min: 3e4,
            max: 36e5
          },
          s3Concurrency: {
            min: 1,
            max: 64
          },
          listConcurrency: {
            min: 1,
            max: 64
          },
          listWalkConcurrency: {
            min: 1,
            max: 64
          },
          hashConcurrency: {
            min: 1,
            max: 64
          },
          presignConcurrency: {
            min: 1,
            max: 64
          },
          multipartUploadThresholdBytes: {
            min: 5 * Ul,
            max: 1024 * Ul
          },
          multipartPartSizeBytes: {
            min: 5 * Ul,
            max: 512 * Ul
          },
          multipartPresignWindowSize: {
            min: 1,
            max: 32
          },
          pullPresignWindowSize: {
            min: 1,
            max: 1e3
          },
          multipartCompleteMaxAttempts: {
            min: 1,
            max: 5
          },
          multipartMaxRestarts: {
            min: 0,
            max: 2
          },
          multipartMaxConflictRenames: {
            min: 0,
            max: 2
          },
          multipartMaxExpiryRefreshes: {
            min: 0,
            max: 3
          },
          writeBarrierTimeoutMs: {
            min: 0,
            max: 6e4
          },
          scopedReservedSlots: {
            min: 0,
            max: 8
          },
          pathSyncRequestPollMs: {
            min: 0,
            max: 6e4
          },
          pathSyncRequestWaitPollMs: {
            min: 1,
            max: 6e4
          },
          exclusiveMutationClaimPollMs: {
            min: 50,
            max: 6e4
          },
          periodicCoalesceMs: {
            min: 250,
            max: 3e4
          },
          staleStoreRootMaxIdleMs: {
            min: 1,
            max: Number.MAX_SAFE_INTEGER
          },
          storeEvictionQuarantineMs: {
            min: 0,
            max: Number.MAX_SAFE_INTEGER
          },
          storeEvictionMaxRootsPerRun: {
            min: 1,
            max: Number.MAX_SAFE_INTEGER
          },
          storeEvictionMaxHashBytesPerRun: {
            min: 1,
            max: Number.MAX_SAFE_INTEGER
          },
          storeEvictionMarkTtlMs: {
            min: 1e3,
            max: 6e5
          },
          storeEvictionMinIntervalMs: {
            min: 0,
            max: Number.MAX_SAFE_INTEGER
          },
          tombstoneFullRefreshRounds: {
            min: 1,
            max: Number.MAX_SAFE_INTEGER
          },
          tombstoneFullRefreshIntervalMs: {
            min: 0,
            max: Number.MAX_SAFE_INTEGER
          },
          tombstonePruneSlackMs: {
            min: 0,
            max: Number.MAX_SAFE_INTEGER
          },
          versionFullListIntervalMs: {
            min: 36e5,
            max: 6048e5
          },
          versionAuditSampleRate: {
            min: 0,
            max: 1
          },
          versionProbeMaxEntries: {
            min: 1,
            max: 100
          },
          mintRetryPolicyVersion: {
            min: 0,
            max: 1
          },
          mintRetryMaxAttempts: {
            min: 1,
            max: 5
          },
          mintRetryBaseDelayMs: {
            min: 1,
            max: 6e4
          },
          mintRetryMaxDelayMs: {
            min: 1,
            max: 6e4
          },
          mintRetryBudgetRatio: {
            min: 0,
            max: 1
          },
          mintRetryBudgetFloor: {
            min: 0,
            max: 100
          },
          mintTransientNegativeCacheBaseMs: {
            min: 100,
            max: 36e5
          },
          mintTransientNegativeCacheMaxMs: {
            min: 100,
            max: 36e5
          },
          mintGateOpenThreshold: {
            min: 1,
            max: 1e3
          },
          mintGateWindowMs: {
            min: 1e3,
            max: 36e5
          },
          mintGateOpenBaseMs: {
            min: 100,
            max: 36e5
          },
          mintGateOpenMaxMs: {
            min: 100,
            max: 36e5
          },
          tokenRefreshJitterRatio: {
            min: 0,
            max: 1
          },
          minTokenSlackMs: {
            min: 1,
            max: 6e4
          },
          localStatFastPathAuditRate: {
            min: 0,
            max: 1
          },
          localStatRacyMarginMs: {
            min: 0,
            max: 6e4
          },
          harnessRecoveryStartJitterMs: {
            min: 0,
            max: 3e5
          },
          harnessRecoveryProbeBaseMs: {
            min: 1e3,
            max: 36e5
          },
          harnessRecoveryProbeMaxMs: {
            min: 1e3,
            max: 36e5
          },
          harnessRememberedMountsMax: {
            min: 0,
            max: 64
          }
        };
      function $l(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function jl(e, t) {
        if (void 0 === e) return;
        const r = Bl[t];
        return Object.hasOwn(e, r) ? e[r] : Object.hasOwn(e, t) ? e[t] : void 0;
      }
      function Gl(e, t, r, n) {
        if ("number" != typeof e || !Number.isFinite(e)) return t;
        const s = !1 === n?.integer ? e : Math.floor(e);
        return Math.min(Math.max(s, r.min), r.max);
      }
      function zl(e, t) {
        return "boolean" == typeof e ? e : t;
      }
      function Wl(e, t, r) {
        return 0 === e ? 0 : Gl(e, t, r);
      }