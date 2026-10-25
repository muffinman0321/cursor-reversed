function Hl(e, t) {
        const r = Gl(jl(e, "harnessRecoveryProbeBaseMs"), t.harnessRecoveryProbeBaseMs, Ll.harnessRecoveryProbeBaseMs),
          n = Gl(jl(e, "harnessRecoveryProbeMaxMs"), t.harnessRecoveryProbeMaxMs, Ll.harnessRecoveryProbeMaxMs);
        return {
          syncDebounceMs: Gl(jl(e, "syncDebounceMs"), t.syncDebounceMs, Ll.syncDebounceMs),
          idleBackoffFactor: Gl(jl(e, "idleBackoffFactor"), t.idleBackoffFactor, Ll.idleBackoffFactor, {
            integer: !1
          }),
          syncIdleMaxMs: Gl(jl(e, "syncIdleMaxMs"), t.syncIdleMaxMs, Ll.syncIdleMaxMs),
          idleQuiesceMs: Gl(jl(e, "idleQuiesceMs"), t.idleQuiesceMs, Ll.idleQuiesceMs),
          largeTargetTtlMs: Gl(jl(e, "largeTargetTtlMs"), t.largeTargetTtlMs, Ll.largeTargetTtlMs),
          syncBackoffBaseMs: Gl(jl(e, "syncBackoffBaseMs"), t.syncBackoffBaseMs, Ll.syncBackoffBaseMs),
          syncBackoffMaxMs: Gl(jl(e, "syncBackoffMaxMs"), t.syncBackoffMaxMs, Ll.syncBackoffMaxMs),
          projectSyncDebounceMs: Gl(jl(e, "projectSyncDebounceMs"), t.projectSyncDebounceMs, Ll.projectSyncDebounceMs),
          projectSyncIdleMaxMs: Gl(jl(e, "projectSyncIdleMaxMs"), t.projectSyncIdleMaxMs, Ll.projectSyncIdleMaxMs),
          projectSyncBackoffBaseMs: Gl(jl(e, "projectSyncBackoffBaseMs"), t.projectSyncBackoffBaseMs, Ll.projectSyncBackoffBaseMs),
          projectSyncBackoffMaxMs: Gl(jl(e, "projectSyncBackoffMaxMs"), t.projectSyncBackoffMaxMs, Ll.projectSyncBackoffMaxMs),
          passiveRetryIntervalMs: Gl(jl(e, "passiveRetryIntervalMs"), t.passiveRetryIntervalMs, Ll.passiveRetryIntervalMs),
          passiveIndexPollIntervalMs: Gl(jl(e, "passiveIndexPollIntervalMs"), t.passiveIndexPollIntervalMs, Ll.passiveIndexPollIntervalMs),
          pathRefreshMinIntervalMs: Gl(jl(e, "pathRefreshMinIntervalMs"), t.pathRefreshMinIntervalMs, Ll.pathRefreshMinIntervalMs),
          maxFileSizeBytes: Gl(jl(e, "maxFileSizeBytes"), t.maxFileSizeBytes, Ll.maxFileSizeBytes),
          tokenRefreshBufferMs: Gl(jl(e, "tokenRefreshBufferMs"), t.tokenRefreshBufferMs, Ll.tokenRefreshBufferMs),
          mintTerminalDenialCacheMs: Wl(jl(e, "mintTerminalDenialCacheMs"), t.mintTerminalDenialCacheMs, Ll.mintTerminalDenialCacheMs),
          mintHonorHintOnBackoffCodes: zl(jl(e, "mintHonorHintOnBackoffCodes"), t.mintHonorHintOnBackoffCodes),
          skipDeniedMountSync: tu(jl(e, "skipDeniedMountSync"), t.skipDeniedMountSync),
          rpcRetryMaxAttempts: Gl(jl(e, "rpcRetryMaxAttempts"), t.rpcRetryMaxAttempts, Ll.rpcRetryMaxAttempts),
          rpcRetryBaseDelayMs: Gl(jl(e, "rpcRetryBaseDelayMs"), t.rpcRetryBaseDelayMs, Ll.rpcRetryBaseDelayMs),
          rpcRetryMaxDelayMs: Gl(jl(e, "rpcRetryMaxDelayMs"), t.rpcRetryMaxDelayMs, Ll.rpcRetryMaxDelayMs),
          rpcRetryMultiplier: Gl(jl(e, "rpcRetryMultiplier"), t.rpcRetryMultiplier, Ll.rpcRetryMultiplier, {
            integer: !1
          }),
          rpcTimeoutMs: Gl(jl(e, "rpcTimeoutMs"), t.rpcTimeoutMs, Ll.rpcTimeoutMs),
          blobIdleTimeoutMs: Wl(jl(e, "blobIdleTimeoutMs"), t.blobIdleTimeoutMs, Ll.blobIdleTimeoutMs),
          blobConnectTimeoutMs: Wl(jl(e, "blobConnectTimeoutMs"), t.blobConnectTimeoutMs, Ll.blobConnectTimeoutMs),
          syncRoundTimeoutMs: Wl(jl(e, "syncRoundTimeoutMs"), t.syncRoundTimeoutMs, Ll.syncRoundTimeoutMs),
          syncRoundProgressTimeoutMs: Wl(jl(e, "syncRoundProgressTimeoutMs"), t.syncRoundProgressTimeoutMs, Ll.syncRoundProgressTimeoutMs),
          syncRoundHardCapMs: Wl(jl(e, "syncRoundHardCapMs"), t.syncRoundHardCapMs, Ll.syncRoundHardCapMs),
          syncRoundUnwindTimeoutMs: Gl(jl(e, "syncRoundUnwindTimeoutMs"), t.syncRoundUnwindTimeoutMs, Ll.syncRoundUnwindTimeoutMs),
          lockReleaseFailureThreshold: Gl(jl(e, "lockReleaseFailureThreshold"), t.lockReleaseFailureThreshold, Ll.lockReleaseFailureThreshold),
          lockReleaseFailureStreakThreshold: Gl(jl(e, "lockReleaseFailureStreakThreshold"), t.lockReleaseFailureStreakThreshold, Ll.lockReleaseFailureStreakThreshold),
          lockReleaseFailureStreakPassiveMs: Gl(jl(e, "lockReleaseFailureStreakPassiveMs"), t.lockReleaseFailureStreakPassiveMs, Ll.lockReleaseFailureStreakPassiveMs),
          orphanMaxAgeMs: Wl(jl(e, "orphanMaxAgeMs"), t.orphanMaxAgeMs, Ll.orphanMaxAgeMs),
          resumeGapThresholdMs: Wl(jl(e, "resumeGapThresholdMs"), t.resumeGapThresholdMs, Ll.resumeGapThresholdMs),
          resumeDetectionMode: Kl(jl(e, "resumeDetectionMode"), t.resumeDetectionMode),
          dirtyPassiveStalledThresholdMs: Wl(jl(e, "dirtyPassiveStalledThresholdMs"), t.dirtyPassiveStalledThresholdMs, Ll.dirtyPassiveStalledThresholdMs),
          s3Concurrency: Gl(jl(e, "s3Concurrency"), t.s3Concurrency, Ll.s3Concurrency),
          listConcurrency: Gl(jl(e, "listConcurrency"), t.listConcurrency, Ll.listConcurrency),
          hashConcurrency: Gl(jl(e, "hashConcurrency"), t.hashConcurrency, Ll.hashConcurrency),
          presignConcurrency: Gl(jl(e, "presignConcurrency"), t.presignConcurrency, Ll.presignConcurrency),
          queueAbortReleasesSlot: zl(jl(e, "queueAbortReleasesSlot"), t.queueAbortReleasesSlot),
          multipartUploadThresholdBytes: Gl(jl(e, "multipartUploadThresholdBytes"), t.multipartUploadThresholdBytes, Ll.multipartUploadThresholdBytes),
          multipartPartSizeBytes: Gl(jl(e, "multipartPartSizeBytes"), t.multipartPartSizeBytes, Ll.multipartPartSizeBytes),
          multipartPresignWindowSize: Gl(jl(e, "multipartPresignWindowSize"), t.multipartPresignWindowSize, Ll.multipartPresignWindowSize),
          pullPresignWindowSize: Gl(jl(e, "pullPresignWindowSize"), t.pullPresignWindowSize, Ll.pullPresignWindowSize),
          listWalkConcurrency: Gl(jl(e, "listWalkConcurrency"), t.listWalkConcurrency, Ll.listWalkConcurrency),
          multipartCompleteMaxAttempts: Gl(jl(e, "multipartCompleteMaxAttempts"), t.multipartCompleteMaxAttempts, Ll.multipartCompleteMaxAttempts),
          multipartMaxRestarts: Gl(jl(e, "multipartMaxRestarts"), t.multipartMaxRestarts, Ll.multipartMaxRestarts),
          multipartMaxConflictRenames: Gl(jl(e, "multipartMaxConflictRenames"), t.multipartMaxConflictRenames, Ll.multipartMaxConflictRenames),
          multipartMaxExpiryRefreshes: Gl(jl(e, "multipartMaxExpiryRefreshes"), t.multipartMaxExpiryRefreshes, Ll.multipartMaxExpiryRefreshes),
          writeBarrierTimeoutMs: Gl(jl(e, "writeBarrierTimeoutMs"), t.writeBarrierTimeoutMs, Ll.writeBarrierTimeoutMs),
          scopedReservedSlots: Gl(jl(e, "scopedReservedSlots"), t.scopedReservedSlots, Ll.scopedReservedSlots),
          pathSyncRequestPollMs: Gl(jl(e, "pathSyncRequestPollMs"), t.pathSyncRequestPollMs, Ll.pathSyncRequestPollMs),
          pathSyncRequestWaitPollMs: Gl(jl(e, "pathSyncRequestWaitPollMs"), t.pathSyncRequestWaitPollMs, Ll.pathSyncRequestWaitPollMs),
          exclusiveMutationClaimPollMs: Gl(jl(e, "exclusiveMutationClaimPollMs"), t.exclusiveMutationClaimPollMs, Ll.exclusiveMutationClaimPollMs),
          sharedScheduler: zl(jl(e, "sharedScheduler"), t.sharedScheduler),
          storeRootIdFence: zl(jl(e, "storeRootIdFence"), t.storeRootIdFence),
          acceptSameVolumeFilesRootDevRenumber: zl(jl(e, "acceptSameVolumeFilesRootDevRenumber"), t.acceptSameVolumeFilesRootDevRenumber),
          indexClosedInvalidatesSession: zl(jl(e, "indexClosedInvalidatesSession"), t.indexClosedInvalidatesSession),
          periodicCoalesceMs: Gl(jl(e, "periodicCoalesceMs"), t.periodicCoalesceMs, Ll.periodicCoalesceMs),
          staleStoreRootMaxIdleMs: su(jl(e, "staleStoreRootMaxIdleMs"), t.staleStoreRootMaxIdleMs),
          storeEvictionMode: Ql(jl(e, "storeEvictionMode"), t.storeEvictionMode),
          storeEvictionQuarantineMs: nu(jl(e, "storeEvictionQuarantineMs"), t.storeEvictionQuarantineMs),
          storeEvictionMaxRootsPerRun: ru(jl(e, "storeEvictionMaxRootsPerRun"), t.storeEvictionMaxRootsPerRun),
          storeEvictionMaxHashBytesPerRun: ru(jl(e, "storeEvictionMaxHashBytesPerRun"), t.storeEvictionMaxHashBytesPerRun),
          storeEvictionMarkTtlMs: Math.min(su(jl(e, "storeEvictionMarkTtlMs"), t.storeEvictionMarkTtlMs, Ll.storeEvictionMarkTtlMs.min), Ll.storeEvictionMarkTtlMs.max),
          storeEvictionMinIntervalMs: nu(jl(e, "storeEvictionMinIntervalMs"), t.storeEvictionMinIntervalMs),
          tombstoneFullRefreshRounds: ru(jl(e, "tombstoneFullRefreshRounds"), t.tombstoneFullRefreshRounds),
          tombstoneFullRefreshIntervalMs: nu(jl(e, "tombstoneFullRefreshIntervalMs"), t.tombstoneFullRefreshIntervalMs),
          tombstonePruneSlackMs: nu(jl(e, "tombstonePruneSlackMs"), t.tombstonePruneSlackMs),
          remoteVersionEnabled: zl(jl(e, "remoteVersionEnabled"), t.remoteVersionEnabled),
          versionFullListIntervalMs: Gl(jl(e, "versionFullListIntervalMs"), t.versionFullListIntervalMs, Ll.versionFullListIntervalMs),
          versionAuditSampleRate: Gl(jl(e, "versionAuditSampleRate"), t.versionAuditSampleRate, Ll.versionAuditSampleRate, {
            integer: !1
          }),
          versionProbeEnabled: zl(jl(e, "versionProbeEnabled"), t.versionProbeEnabled),
          versionProbeMaxEntries: Gl(jl(e, "versionProbeMaxEntries"), t.versionProbeMaxEntries, Ll.versionProbeMaxEntries),
          mintRetryPolicyVersion: Xl(jl(e, "mintRetryPolicyVersion"), t.mintRetryPolicyVersion),
          mintRetryMaxAttempts: Gl(jl(e, "mintRetryMaxAttempts"), t.mintRetryMaxAttempts, Ll.mintRetryMaxAttempts),
          mintRetryBaseDelayMs: Gl(jl(e, "mintRetryBaseDelayMs"), t.mintRetryBaseDelayMs, Ll.mintRetryBaseDelayMs),
          mintRetryMaxDelayMs: Gl(jl(e, "mintRetryMaxDelayMs"), t.mintRetryMaxDelayMs, Ll.mintRetryMaxDelayMs),
          mintRetryBudgetRatio: Gl(jl(e, "mintRetryBudgetRatio"), t.mintRetryBudgetRatio, Ll.mintRetryBudgetRatio, {
            integer: !1
          }),
          mintRetryBudgetFloor: Gl(jl(e, "mintRetryBudgetFloor"), t.mintRetryBudgetFloor, Ll.mintRetryBudgetFloor),
          mintTransientNegativeCacheBaseMs: Gl(jl(e, "mintTransientNegativeCacheBaseMs"), t.mintTransientNegativeCacheBaseMs, Ll.mintTransientNegativeCacheBaseMs),
          mintTransientNegativeCacheMaxMs: Gl(jl(e, "mintTransientNegativeCacheMaxMs"), t.mintTransientNegativeCacheMaxMs, Ll.mintTransientNegativeCacheMaxMs),
          mintGateOpenThreshold: Gl(jl(e, "mintGateOpenThreshold"), t.mintGateOpenThreshold, Ll.mintGateOpenThreshold),
          mintGateWindowMs: Gl(jl(e, "mintGateWindowMs"), t.mintGateWindowMs, Ll.mintGateWindowMs),
          mintGateOpenBaseMs: Gl(jl(e, "mintGateOpenBaseMs"), t.mintGateOpenBaseMs, Ll.mintGateOpenBaseMs),
          mintGateOpenMaxMs: Gl(jl(e, "mintGateOpenMaxMs"), t.mintGateOpenMaxMs, Ll.mintGateOpenMaxMs),
          tokenRefreshJitterRatio: Gl(jl(e, "tokenRefreshJitterRatio"), t.tokenRefreshJitterRatio, Ll.tokenRefreshJitterRatio, {
            integer: !1
          }),
          minTokenSlackMs: Gl(jl(e, "minTokenSlackMs"), t.minTokenSlackMs, Ll.minTokenSlackMs),
          localStatFastPath: Yl(jl(e, "localStatFastPath"), t.localStatFastPath),
          localStatFastPathAuditRate: Gl(jl(e, "localStatFastPathAuditRate"), t.localStatFastPathAuditRate, Ll.localStatFastPathAuditRate, {
            integer: !1
          }),
          localStatRacyMarginMs: Gl(jl(e, "localStatRacyMarginMs"), t.localStatRacyMarginMs, Ll.localStatRacyMarginMs),
          harnessRecoveryPolicy: Zl(jl(e, "harnessRecoveryPolicy"), t.harnessRecoveryPolicy),
          harnessRecoveryStartJitterMs: Gl(jl(e, "harnessRecoveryStartJitterMs"), t.harnessRecoveryStartJitterMs, Ll.harnessRecoveryStartJitterMs),
          harnessRecoveryProbeBaseMs: r,
          harnessRecoveryProbeMaxMs: Math.max(r, n),
          harnessRememberedMountsMax: Gl(jl(e, "harnessRememberedMountsMax"), t.harnessRememberedMountsMax, Ll.harnessRememberedMountsMax),
          mountPolicy: eu(jl(e, "mountPolicy"), t.mountPolicy),
          pushOrder: Vl(jl(e, "pushOrder"), t.pushOrder),
          abortYieldedPathRounds: zl(jl(e, "abortYieldedPathRounds"), t.abortYieldedPathRounds)
        };
      }
      function Kl(e, t) {
        return "mono_gap" === e || "timer_lateness" === e ? e : t;
      }
      function Vl(e, t) {
        return "scan" === e || "size_asc" === e ? e : t;
      }
      function Yl(e, t) {
        return "off" === e || "posix" === e || "all" === e ? e : t;
      }
      function Ql(e, t) {
        return "legacy_sweep" === e || "off" === e || "dry_run" === e || "quarantine" === e || "on" === e ? e : t;
      }
      function Xl(e, t) {
        return 0 === e || 1 === e ? e : t;
      }
      function Zl(e, t) {
        return "latch" === e || "recover" === e ? e : t;
      }
      function eu(e, t) {
        return "eager" === e || "lazy" === e ? e : t;
      }
      function tu(e, t) {
        return 0 === e || 1 === e ? e : t;
      }
      function ru(e, t) {
        return "number" == typeof e && Number.isSafeInteger(e) && e >= 1 ? e : t;
      }
      function nu(e, t) {
        return "number" == typeof e && Number.isSafeInteger(e) && e >= 0 ? e : t;
      }
      function su(e, t, r = 0) {
        if (0 === e) return r > 0 ? r : 0;
        if ("number" == typeof e && Number.isFinite(e) && e > 0) {
          const t = Math.floor(e);
          return r > 0 && t < r ? r : t;
        }
        return t;
      }
      function ou(e, t = "ide", r) {
        const n = $l(e) ? e : void 0,
          s = $l(n?.surfaces) ? n.surfaces : void 0,
          o = $l(s?.[t]) ? s[t] : void 0;
        let i = function (e) {
          const t = e.syncBackoffBaseMs;
          let r = e.syncBackoffMaxMs;
          t > r && (r = t);
          const n = e.projectSyncBackoffBaseMs;
          let s = e.projectSyncBackoffMaxMs;
          n > s && (s = n);
          const o = e.rpcRetryBaseDelayMs;
          let i = e.rpcRetryMaxDelayMs;
          o > i && (i = o);
          const a = e.mintRetryBaseDelayMs;
          let c = e.mintRetryMaxDelayMs;
          a > c && (c = a);
          const l = e.mintTransientNegativeCacheBaseMs;
          let u = e.mintTransientNegativeCacheMaxMs;
          l > u && (u = l);
          const d = e.mintGateOpenBaseMs;
          let p = e.mintGateOpenMaxMs;
          return d > p && (p = d), t === e.syncBackoffBaseMs && r === e.syncBackoffMaxMs && s === e.projectSyncBackoffMaxMs && o === e.rpcRetryBaseDelayMs && i === e.rpcRetryMaxDelayMs && c === e.mintRetryMaxDelayMs && u === e.mintTransientNegativeCacheMaxMs && p === e.mintGateOpenMaxMs ? e : {
            ...e,
            syncBackoffBaseMs: t,
            syncBackoffMaxMs: r,
            projectSyncBackoffMaxMs: s,
            rpcRetryBaseDelayMs: o,
            rpcRetryMaxDelayMs: i,
            mintRetryMaxDelayMs: c,
            mintTransientNegativeCacheMaxMs: u,
            mintGateOpenMaxMs: p
          };
        }(Hl(o, Hl(n, Fl(t))));
        return iu(n, "syncIdleMaxMs") || iu(o, "syncIdleMaxMs") || i.syncIdleMaxMs === i.syncDebounceMs || (i = {
          ...i,
          syncIdleMaxMs: i.syncDebounceMs
        }), iu(n, "projectSyncIdleMaxMs") || iu(o, "projectSyncIdleMaxMs") || i.projectSyncIdleMaxMs === i.projectSyncDebounceMs || (i = {
          ...i,
          projectSyncIdleMaxMs: i.projectSyncDebounceMs
        }), function (e, t) {
          if (void 0 === t || cu || 1 !== e.skipDeniedMountSync || 0 !== e.mintTerminalDenialCacheMs) return;
          cu = !0;
          try {
            t("skip_denied_mount_sync is 1 but mint_terminal_denial_cache_ms is 0, so terminal denials are not cached and those rounds are not skipped");
          } catch {}
        }(i, r?.onWarn), i;
      }
      function iu(e, t) {
        return void 0 !== jl(e, t);
      }
      function au(e, t) {
        return t ? e.projectSyncIdleMaxMs : e.syncIdleMaxMs;
      }
      let cu = !1;
      function lu(e, t) {
        return t ? {
          syncDebounceMs: e.projectSyncDebounceMs,
          syncBackoffBaseMs: e.projectSyncBackoffBaseMs,
          syncBackoffMaxMs: e.projectSyncBackoffMaxMs
        } : {
          syncDebounceMs: e.syncDebounceMs,
          syncBackoffBaseMs: e.syncBackoffBaseMs,
          syncBackoffMaxMs: e.syncBackoffMaxMs
        };
      }
      function uu(e, t = !1) {
        return {
          ...lu(e, t),
          idleBackoffFactor: e.idleBackoffFactor,
          syncIdleMaxMs: au(e, t),
          ...du(e),
          ...pu(e),
          passiveRetryIntervalMs: e.passiveRetryIntervalMs,
          passiveIndexPollIntervalMs: e.passiveIndexPollIntervalMs,
          pathRefreshMinIntervalMs: e.pathRefreshMinIntervalMs,
          maxFileSizeBytes: e.maxFileSizeBytes,
          multipartUploadThresholdBytes: e.multipartUploadThresholdBytes,
          multipartPartSizeBytes: e.multipartPartSizeBytes,
          multipartPresignWindowSize: e.multipartPresignWindowSize,
          pullPresignWindowSize: e.pullPresignWindowSize,
          listWalkConcurrency: e.listWalkConcurrency,
          multipartCompleteMaxAttempts: e.multipartCompleteMaxAttempts,
          multipartMaxRestarts: e.multipartMaxRestarts,
          multipartMaxConflictRenames: e.multipartMaxConflictRenames,
          multipartMaxExpiryRefreshes: e.multipartMaxExpiryRefreshes,
          pathSyncRequestPollMs: e.pathSyncRequestPollMs,
          pathSyncRequestWaitPollMs: e.pathSyncRequestWaitPollMs,
          exclusiveMutationClaimPollMs: e.exclusiveMutationClaimPollMs,
          blobIdleTimeoutMs: e.blobIdleTimeoutMs,
          blobConnectTimeoutMs: e.blobConnectTimeoutMs,
          syncRoundTimeoutMs: e.syncRoundTimeoutMs,
          syncRoundProgressTimeoutMs: e.syncRoundProgressTimeoutMs,
          syncRoundHardCapMs: e.syncRoundHardCapMs,
          syncRoundUnwindTimeoutMs: e.syncRoundUnwindTimeoutMs,
          lockReleaseFailureThreshold: e.lockReleaseFailureThreshold,
          lockReleaseFailureStreakThreshold: e.lockReleaseFailureStreakThreshold,
          lockReleaseFailureStreakPassiveMs: e.lockReleaseFailureStreakPassiveMs,
          orphanMaxAgeMs: e.orphanMaxAgeMs,
          resumeGapThresholdMs: e.resumeGapThresholdMs,
          resumeDetectionMode: e.resumeDetectionMode,
          localStatFastPath: e.localStatFastPath,
          localStatFastPathAuditRate: e.localStatFastPathAuditRate,
          localStatRacyMarginMs: e.localStatRacyMarginMs,
          pushOrder: e.pushOrder,
          abortYieldedPathRounds: e.abortYieldedPathRounds,
          storeRootIdFence: e.storeRootIdFence,
          acceptSameVolumeFilesRootDevRenumber: e.acceptSameVolumeFilesRootDevRenumber,
          indexClosedInvalidatesSession: e.indexClosedInvalidatesSession
        };
      }
      function du(e) {
        return {
          tombstoneFullRefreshRounds: e.tombstoneFullRefreshRounds,
          tombstoneFullRefreshIntervalMs: e.tombstoneFullRefreshIntervalMs,
          tombstonePruneSlackMs: e.tombstonePruneSlackMs
        };
      }
      function pu(e) {
        return {
          remoteVersionEnabled: e.remoteVersionEnabled,
          versionFullListIntervalMs: e.versionFullListIntervalMs,
          versionAuditSampleRate: e.versionAuditSampleRate
        };
      }
      function mu(e = ql) {
        const t = e.scopedReservedSlots,
          r = e.queueAbortReleasesSlot;
        return {
          s3: new Ct({
            max: e.s3Concurrency,
            reservedForPriority: t,
            abortReleasesSlot: r
          }),
          list: new Ct({
            max: e.listConcurrency,
            abortReleasesSlot: r
          }),
          hash: new Ct({
            max: e.hashConcurrency,
            reservedForPriority: t,
            abortReleasesSlot: r
          }),
          presign: new Ct({
            max: e.presignConcurrency,
            reservedForPriority: t,
            abortReleasesSlot: r
          })
        };
      }
      function hu(e) {
        return {
          policy: e.harnessRecoveryPolicy,
          startJitterMs: e.harnessRecoveryStartJitterMs,
          probeBaseMs: e.harnessRecoveryProbeBaseMs,
          probeMaxMs: e.harnessRecoveryProbeMaxMs,
          rememberedMountsMax: e.harnessRememberedMountsMax
        };
      }
      function fu(e, t = "ide") {
        const r = Fl(t);
        for (const t of Object.keys(r)) if (e[t] !== r[t]) return !0;
        return !1;
      }
      class gu {
        constructor(e) {
          this.options = e, this.queued = [], this.flushQueued = !1;
        }
        isEnabled() {
          return this.options.isEnabled();
        }
        probe(e) {
          return new Promise(t => {
            this.queued.push({
              agentId: e.agentId,
              entry: e.entry,
              resolve: t
            }), this.flushQueued || (this.flushQueued = !0, queueMicrotask(() => this.flush()));
          });
        }
        flush() {
          this.flushQueued = !1;
          const e = this.queued;
          this.queued = [];
          const t = function (e) {
            if (!Number.isFinite(e) || e < 1) return 1;
            return Math.floor(e);
          }(this.options.maxEntries());
          for (let r = 0; r < e.length; r += t) this.send(e.slice(r, r + t));
        }
        async send(e) {
          let t;
          const r = new AbortController();
          let n;
          const s = new Promise(e => {
            n = setTimeout(() => {
              r.abort(), e(void 0);
            }, this.options.timeoutMs ?? 1e4), n.unref?.();
          });
          try {
            const n = this.options.checkVersions({
              entries: e.map(e => e.entry),
              signal: r.signal
            }).then(e => e, () => {});
            t = await Promise.race([n, s]), void 0 !== t && t.length !== e.length && (t = void 0);
          } catch {
            t = void 0;
          } finally {
            clearTimeout(n);
          }
          try {
            this.options.onBatch?.({
              entries: e.map((e, r) => ({
                agentId: e.agentId,
                status: t?.[r]?.status ?? "rpc_failed"
              }))
            });
          } catch {}
          e.forEach((e, r) => {
            e.resolve(t?.[r]);
          });
        }
      }
      function yu(e) {
        return Math.min(e, 3e4);
      }
      function wu(e) {
        return new e.BackoffScheduler({
          baseDelayMs: 3e4,
          maxDelayMs: 6e5,
          jitter: .2
        });
      }
      function vu(e) {
        return "passive" === e.fromState && "running" === e.toState;
      }