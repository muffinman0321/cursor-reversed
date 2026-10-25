function Dl(e, t) {
      const i = xl(Cl(e, "harnessRecoveryProbeBaseMs"), t.harnessRecoveryProbeBaseMs, _l.harnessRecoveryProbeBaseMs),
        s = xl(Cl(e, "harnessRecoveryProbeMaxMs"), t.harnessRecoveryProbeMaxMs, _l.harnessRecoveryProbeMaxMs);
      return {
        syncDebounceMs: xl(Cl(e, "syncDebounceMs"), t.syncDebounceMs, _l.syncDebounceMs),
        idleBackoffFactor: xl(Cl(e, "idleBackoffFactor"), t.idleBackoffFactor, _l.idleBackoffFactor, {
          integer: !1
        }),
        syncIdleMaxMs: xl(Cl(e, "syncIdleMaxMs"), t.syncIdleMaxMs, _l.syncIdleMaxMs),
        idleQuiesceMs: xl(Cl(e, "idleQuiesceMs"), t.idleQuiesceMs, _l.idleQuiesceMs),
        largeTargetTtlMs: xl(Cl(e, "largeTargetTtlMs"), t.largeTargetTtlMs, _l.largeTargetTtlMs),
        syncBackoffBaseMs: xl(Cl(e, "syncBackoffBaseMs"), t.syncBackoffBaseMs, _l.syncBackoffBaseMs),
        syncBackoffMaxMs: xl(Cl(e, "syncBackoffMaxMs"), t.syncBackoffMaxMs, _l.syncBackoffMaxMs),
        projectSyncDebounceMs: xl(Cl(e, "projectSyncDebounceMs"), t.projectSyncDebounceMs, _l.projectSyncDebounceMs),
        projectSyncIdleMaxMs: xl(Cl(e, "projectSyncIdleMaxMs"), t.projectSyncIdleMaxMs, _l.projectSyncIdleMaxMs),
        projectSyncBackoffBaseMs: xl(Cl(e, "projectSyncBackoffBaseMs"), t.projectSyncBackoffBaseMs, _l.projectSyncBackoffBaseMs),
        projectSyncBackoffMaxMs: xl(Cl(e, "projectSyncBackoffMaxMs"), t.projectSyncBackoffMaxMs, _l.projectSyncBackoffMaxMs),
        passiveRetryIntervalMs: xl(Cl(e, "passiveRetryIntervalMs"), t.passiveRetryIntervalMs, _l.passiveRetryIntervalMs),
        passiveIndexPollIntervalMs: xl(Cl(e, "passiveIndexPollIntervalMs"), t.passiveIndexPollIntervalMs, _l.passiveIndexPollIntervalMs),
        pathRefreshMinIntervalMs: xl(Cl(e, "pathRefreshMinIntervalMs"), t.pathRefreshMinIntervalMs, _l.pathRefreshMinIntervalMs),
        maxFileSizeBytes: xl(Cl(e, "maxFileSizeBytes"), t.maxFileSizeBytes, _l.maxFileSizeBytes),
        tokenRefreshBufferMs: xl(Cl(e, "tokenRefreshBufferMs"), t.tokenRefreshBufferMs, _l.tokenRefreshBufferMs),
        mintTerminalDenialCacheMs: Tl(Cl(e, "mintTerminalDenialCacheMs"), t.mintTerminalDenialCacheMs, _l.mintTerminalDenialCacheMs),
        mintHonorHintOnBackoffCodes: Al(Cl(e, "mintHonorHintOnBackoffCodes"), t.mintHonorHintOnBackoffCodes),
        skipDeniedMountSync: Wl(Cl(e, "skipDeniedMountSync"), t.skipDeniedMountSync),
        rpcRetryMaxAttempts: xl(Cl(e, "rpcRetryMaxAttempts"), t.rpcRetryMaxAttempts, _l.rpcRetryMaxAttempts),
        rpcRetryBaseDelayMs: xl(Cl(e, "rpcRetryBaseDelayMs"), t.rpcRetryBaseDelayMs, _l.rpcRetryBaseDelayMs),
        rpcRetryMaxDelayMs: xl(Cl(e, "rpcRetryMaxDelayMs"), t.rpcRetryMaxDelayMs, _l.rpcRetryMaxDelayMs),
        rpcRetryMultiplier: xl(Cl(e, "rpcRetryMultiplier"), t.rpcRetryMultiplier, _l.rpcRetryMultiplier, {
          integer: !1
        }),
        rpcTimeoutMs: xl(Cl(e, "rpcTimeoutMs"), t.rpcTimeoutMs, _l.rpcTimeoutMs),
        blobIdleTimeoutMs: Tl(Cl(e, "blobIdleTimeoutMs"), t.blobIdleTimeoutMs, _l.blobIdleTimeoutMs),
        blobConnectTimeoutMs: Tl(Cl(e, "blobConnectTimeoutMs"), t.blobConnectTimeoutMs, _l.blobConnectTimeoutMs),
        syncRoundTimeoutMs: Tl(Cl(e, "syncRoundTimeoutMs"), t.syncRoundTimeoutMs, _l.syncRoundTimeoutMs),
        syncRoundProgressTimeoutMs: Tl(Cl(e, "syncRoundProgressTimeoutMs"), t.syncRoundProgressTimeoutMs, _l.syncRoundProgressTimeoutMs),
        syncRoundHardCapMs: Tl(Cl(e, "syncRoundHardCapMs"), t.syncRoundHardCapMs, _l.syncRoundHardCapMs),
        syncRoundUnwindTimeoutMs: xl(Cl(e, "syncRoundUnwindTimeoutMs"), t.syncRoundUnwindTimeoutMs, _l.syncRoundUnwindTimeoutMs),
        lockReleaseFailureThreshold: xl(Cl(e, "lockReleaseFailureThreshold"), t.lockReleaseFailureThreshold, _l.lockReleaseFailureThreshold),
        lockReleaseFailureStreakThreshold: xl(Cl(e, "lockReleaseFailureStreakThreshold"), t.lockReleaseFailureStreakThreshold, _l.lockReleaseFailureStreakThreshold),
        lockReleaseFailureStreakPassiveMs: xl(Cl(e, "lockReleaseFailureStreakPassiveMs"), t.lockReleaseFailureStreakPassiveMs, _l.lockReleaseFailureStreakPassiveMs),
        orphanMaxAgeMs: Tl(Cl(e, "orphanMaxAgeMs"), t.orphanMaxAgeMs, _l.orphanMaxAgeMs),
        resumeGapThresholdMs: Tl(Cl(e, "resumeGapThresholdMs"), t.resumeGapThresholdMs, _l.resumeGapThresholdMs),
        resumeDetectionMode: Fl(Cl(e, "resumeDetectionMode"), t.resumeDetectionMode),
        dirtyPassiveStalledThresholdMs: Tl(Cl(e, "dirtyPassiveStalledThresholdMs"), t.dirtyPassiveStalledThresholdMs, _l.dirtyPassiveStalledThresholdMs),
        s3Concurrency: xl(Cl(e, "s3Concurrency"), t.s3Concurrency, _l.s3Concurrency),
        listConcurrency: xl(Cl(e, "listConcurrency"), t.listConcurrency, _l.listConcurrency),
        hashConcurrency: xl(Cl(e, "hashConcurrency"), t.hashConcurrency, _l.hashConcurrency),
        presignConcurrency: xl(Cl(e, "presignConcurrency"), t.presignConcurrency, _l.presignConcurrency),
        queueAbortReleasesSlot: Al(Cl(e, "queueAbortReleasesSlot"), t.queueAbortReleasesSlot),
        multipartUploadThresholdBytes: xl(Cl(e, "multipartUploadThresholdBytes"), t.multipartUploadThresholdBytes, _l.multipartUploadThresholdBytes),
        multipartPartSizeBytes: xl(Cl(e, "multipartPartSizeBytes"), t.multipartPartSizeBytes, _l.multipartPartSizeBytes),
        multipartPresignWindowSize: xl(Cl(e, "multipartPresignWindowSize"), t.multipartPresignWindowSize, _l.multipartPresignWindowSize),
        pullPresignWindowSize: xl(Cl(e, "pullPresignWindowSize"), t.pullPresignWindowSize, _l.pullPresignWindowSize),
        listWalkConcurrency: xl(Cl(e, "listWalkConcurrency"), t.listWalkConcurrency, _l.listWalkConcurrency),
        multipartCompleteMaxAttempts: xl(Cl(e, "multipartCompleteMaxAttempts"), t.multipartCompleteMaxAttempts, _l.multipartCompleteMaxAttempts),
        multipartMaxRestarts: xl(Cl(e, "multipartMaxRestarts"), t.multipartMaxRestarts, _l.multipartMaxRestarts),
        multipartMaxConflictRenames: xl(Cl(e, "multipartMaxConflictRenames"), t.multipartMaxConflictRenames, _l.multipartMaxConflictRenames),
        multipartMaxExpiryRefreshes: xl(Cl(e, "multipartMaxExpiryRefreshes"), t.multipartMaxExpiryRefreshes, _l.multipartMaxExpiryRefreshes),
        writeBarrierTimeoutMs: xl(Cl(e, "writeBarrierTimeoutMs"), t.writeBarrierTimeoutMs, _l.writeBarrierTimeoutMs),
        scopedReservedSlots: xl(Cl(e, "scopedReservedSlots"), t.scopedReservedSlots, _l.scopedReservedSlots),
        pathSyncRequestPollMs: xl(Cl(e, "pathSyncRequestPollMs"), t.pathSyncRequestPollMs, _l.pathSyncRequestPollMs),
        pathSyncRequestWaitPollMs: xl(Cl(e, "pathSyncRequestWaitPollMs"), t.pathSyncRequestWaitPollMs, _l.pathSyncRequestWaitPollMs),
        exclusiveMutationClaimPollMs: xl(Cl(e, "exclusiveMutationClaimPollMs"), t.exclusiveMutationClaimPollMs, _l.exclusiveMutationClaimPollMs),
        sharedScheduler: Al(Cl(e, "sharedScheduler"), t.sharedScheduler),
        storeRootIdFence: Al(Cl(e, "storeRootIdFence"), t.storeRootIdFence),
        acceptSameVolumeFilesRootDevRenumber: Al(Cl(e, "acceptSameVolumeFilesRootDevRenumber"), t.acceptSameVolumeFilesRootDevRenumber),
        indexClosedInvalidatesSession: Al(Cl(e, "indexClosedInvalidatesSession"), t.indexClosedInvalidatesSession),
        periodicCoalesceMs: xl(Cl(e, "periodicCoalesceMs"), t.periodicCoalesceMs, _l.periodicCoalesceMs),
        staleStoreRootMaxIdleMs: Kl(Cl(e, "staleStoreRootMaxIdleMs"), t.staleStoreRootMaxIdleMs),
        storeEvictionMode: Ol(Cl(e, "storeEvictionMode"), t.storeEvictionMode),
        storeEvictionQuarantineMs: ql(Cl(e, "storeEvictionQuarantineMs"), t.storeEvictionQuarantineMs),
        storeEvictionMaxRootsPerRun: zl(Cl(e, "storeEvictionMaxRootsPerRun"), t.storeEvictionMaxRootsPerRun),
        storeEvictionMaxHashBytesPerRun: zl(Cl(e, "storeEvictionMaxHashBytesPerRun"), t.storeEvictionMaxHashBytesPerRun),
        storeEvictionMarkTtlMs: Math.min(Kl(Cl(e, "storeEvictionMarkTtlMs"), t.storeEvictionMarkTtlMs, _l.storeEvictionMarkTtlMs.min), _l.storeEvictionMarkTtlMs.max),
        storeEvictionMinIntervalMs: ql(Cl(e, "storeEvictionMinIntervalMs"), t.storeEvictionMinIntervalMs),
        tombstoneFullRefreshRounds: zl(Cl(e, "tombstoneFullRefreshRounds"), t.tombstoneFullRefreshRounds),
        tombstoneFullRefreshIntervalMs: ql(Cl(e, "tombstoneFullRefreshIntervalMs"), t.tombstoneFullRefreshIntervalMs),
        tombstonePruneSlackMs: ql(Cl(e, "tombstonePruneSlackMs"), t.tombstonePruneSlackMs),
        remoteVersionEnabled: Al(Cl(e, "remoteVersionEnabled"), t.remoteVersionEnabled),
        versionFullListIntervalMs: xl(Cl(e, "versionFullListIntervalMs"), t.versionFullListIntervalMs, _l.versionFullListIntervalMs),
        versionAuditSampleRate: xl(Cl(e, "versionAuditSampleRate"), t.versionAuditSampleRate, _l.versionAuditSampleRate, {
          integer: !1
        }),
        versionProbeEnabled: Al(Cl(e, "versionProbeEnabled"), t.versionProbeEnabled),
        versionProbeMaxEntries: xl(Cl(e, "versionProbeMaxEntries"), t.versionProbeMaxEntries, _l.versionProbeMaxEntries),
        mintRetryPolicyVersion: Bl(Cl(e, "mintRetryPolicyVersion"), t.mintRetryPolicyVersion),
        mintRetryMaxAttempts: xl(Cl(e, "mintRetryMaxAttempts"), t.mintRetryMaxAttempts, _l.mintRetryMaxAttempts),
        mintRetryBaseDelayMs: xl(Cl(e, "mintRetryBaseDelayMs"), t.mintRetryBaseDelayMs, _l.mintRetryBaseDelayMs),
        mintRetryMaxDelayMs: xl(Cl(e, "mintRetryMaxDelayMs"), t.mintRetryMaxDelayMs, _l.mintRetryMaxDelayMs),
        mintRetryBudgetRatio: xl(Cl(e, "mintRetryBudgetRatio"), t.mintRetryBudgetRatio, _l.mintRetryBudgetRatio, {
          integer: !1
        }),
        mintRetryBudgetFloor: xl(Cl(e, "mintRetryBudgetFloor"), t.mintRetryBudgetFloor, _l.mintRetryBudgetFloor),
        mintTransientNegativeCacheBaseMs: xl(Cl(e, "mintTransientNegativeCacheBaseMs"), t.mintTransientNegativeCacheBaseMs, _l.mintTransientNegativeCacheBaseMs),
        mintTransientNegativeCacheMaxMs: xl(Cl(e, "mintTransientNegativeCacheMaxMs"), t.mintTransientNegativeCacheMaxMs, _l.mintTransientNegativeCacheMaxMs),
        mintGateOpenThreshold: xl(Cl(e, "mintGateOpenThreshold"), t.mintGateOpenThreshold, _l.mintGateOpenThreshold),
        mintGateWindowMs: xl(Cl(e, "mintGateWindowMs"), t.mintGateWindowMs, _l.mintGateWindowMs),
        mintGateOpenBaseMs: xl(Cl(e, "mintGateOpenBaseMs"), t.mintGateOpenBaseMs, _l.mintGateOpenBaseMs),
        mintGateOpenMaxMs: xl(Cl(e, "mintGateOpenMaxMs"), t.mintGateOpenMaxMs, _l.mintGateOpenMaxMs),
        tokenRefreshJitterRatio: xl(Cl(e, "tokenRefreshJitterRatio"), t.tokenRefreshJitterRatio, _l.tokenRefreshJitterRatio, {
          integer: !1
        }),
        minTokenSlackMs: xl(Cl(e, "minTokenSlackMs"), t.minTokenSlackMs, _l.minTokenSlackMs),
        localStatFastPath: Ll(Cl(e, "localStatFastPath"), t.localStatFastPath),
        localStatFastPathAuditRate: xl(Cl(e, "localStatFastPathAuditRate"), t.localStatFastPathAuditRate, _l.localStatFastPathAuditRate, {
          integer: !1
        }),
        localStatRacyMarginMs: xl(Cl(e, "localStatRacyMarginMs"), t.localStatRacyMarginMs, _l.localStatRacyMarginMs),
        harnessRecoveryPolicy: $l(Cl(e, "harnessRecoveryPolicy"), t.harnessRecoveryPolicy),
        harnessRecoveryStartJitterMs: xl(Cl(e, "harnessRecoveryStartJitterMs"), t.harnessRecoveryStartJitterMs, _l.harnessRecoveryStartJitterMs),
        harnessRecoveryProbeBaseMs: i,
        harnessRecoveryProbeMaxMs: Math.max(i, s),
        harnessRememberedMountsMax: xl(Cl(e, "harnessRememberedMountsMax"), t.harnessRememberedMountsMax, _l.harnessRememberedMountsMax),
        mountPolicy: Ul(Cl(e, "mountPolicy"), t.mountPolicy),
        pushOrder: Nl(Cl(e, "pushOrder"), t.pushOrder),
        abortYieldedPathRounds: Al(Cl(e, "abortYieldedPathRounds"), t.abortYieldedPathRounds)
      };
    }
    function Fl(e, t) {
      return "mono_gap" === e || "timer_lateness" === e ? e : t;
    }
    function Nl(e, t) {
      return "scan" === e || "size_asc" === e ? e : t;
    }
    function Ll(e, t) {
      return "off" === e || "posix" === e || "all" === e ? e : t;
    }
    function Ol(e, t) {
      return "legacy_sweep" === e || "off" === e || "dry_run" === e || "quarantine" === e || "on" === e ? e : t;
    }
    function Bl(e, t) {
      return 0 === e || 1 === e ? e : t;
    }
    function $l(e, t) {
      return "latch" === e || "recover" === e ? e : t;
    }
    function Ul(e, t) {
      return "eager" === e || "lazy" === e ? e : t;
    }
    function Wl(e, t) {
      return 0 === e || 1 === e ? e : t;
    }
    function zl(e, t) {
      return "number" == typeof e && Number.isSafeInteger(e) && e >= 1 ? e : t;
    }
    function ql(e, t) {
      return "number" == typeof e && Number.isSafeInteger(e) && e >= 0 ? e : t;
    }
    function Kl(e, t, i = 0) {
      if (0 === e) return i > 0 ? i : 0;
      if ("number" == typeof e && Number.isFinite(e) && e > 0) {
        const t = Math.floor(e);
        return i > 0 && t < i ? i : t;
      }
      return t;
    }
    function jl(e, t = "ide", i) {
      const s = El(e) ? e : void 0,
        n = El(s?.surfaces) ? s.surfaces : void 0,
        r = El(n?.[t]) ? n[t] : void 0;
      let o = function (e) {
        const t = e.syncBackoffBaseMs;
        let i = e.syncBackoffMaxMs;
        t > i && (i = t);
        const s = e.projectSyncBackoffBaseMs;
        let n = e.projectSyncBackoffMaxMs;
        s > n && (n = s);
        const r = e.rpcRetryBaseDelayMs;
        let o = e.rpcRetryMaxDelayMs;
        r > o && (o = r);
        const a = e.mintRetryBaseDelayMs;
        let d = e.mintRetryMaxDelayMs;
        a > d && (d = a);
        const l = e.mintTransientNegativeCacheBaseMs;
        let c = e.mintTransientNegativeCacheMaxMs;
        l > c && (c = l);
        const h = e.mintGateOpenBaseMs;
        let u = e.mintGateOpenMaxMs;
        return h > u && (u = h), t === e.syncBackoffBaseMs && i === e.syncBackoffMaxMs && n === e.projectSyncBackoffMaxMs && r === e.rpcRetryBaseDelayMs && o === e.rpcRetryMaxDelayMs && d === e.mintRetryMaxDelayMs && c === e.mintTransientNegativeCacheMaxMs && u === e.mintGateOpenMaxMs ? e : {
          ...e,
          syncBackoffBaseMs: t,
          syncBackoffMaxMs: i,
          projectSyncBackoffMaxMs: n,
          rpcRetryBaseDelayMs: r,
          rpcRetryMaxDelayMs: o,
          mintRetryMaxDelayMs: d,
          mintTransientNegativeCacheMaxMs: c,
          mintGateOpenMaxMs: u
        };
      }(Dl(r, Dl(s, kl(t))));
      return Hl(s, "syncIdleMaxMs") || Hl(r, "syncIdleMaxMs") || o.syncIdleMaxMs === o.syncDebounceMs || (o = {
        ...o,
        syncIdleMaxMs: o.syncDebounceMs
      }), Hl(s, "projectSyncIdleMaxMs") || Hl(r, "projectSyncIdleMaxMs") || o.projectSyncIdleMaxMs === o.projectSyncDebounceMs || (o = {
        ...o,
        projectSyncIdleMaxMs: o.projectSyncDebounceMs
      }), function (e, t) {
        if (void 0 === t || Vl || 1 !== e.skipDeniedMountSync || 0 !== e.mintTerminalDenialCacheMs) return;
        Vl = !0;
        try {
          t("skip_denied_mount_sync is 1 but mint_terminal_denial_cache_ms is 0, so terminal denials are not cached and those rounds are not skipped");
        } catch {}
      }(o, i?.onWarn), o;
    }
    function Hl(e, t) {
      return void 0 !== Cl(e, t);
    }
    function Gl(e, t) {
      return t ? e.projectSyncIdleMaxMs : e.syncIdleMaxMs;
    }
    let Vl = !1;
    function Jl(e, t) {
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
    function Ql(e, t = !1) {
      return {
        ...Jl(e, t),
        idleBackoffFactor: e.idleBackoffFactor,
        syncIdleMaxMs: Gl(e, t),
        ...Xl(e),
        ...Yl(e),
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
    function Xl(e) {
      return {
        tombstoneFullRefreshRounds: e.tombstoneFullRefreshRounds,
        tombstoneFullRefreshIntervalMs: e.tombstoneFullRefreshIntervalMs,
        tombstonePruneSlackMs: e.tombstonePruneSlackMs
      };
    }
    function Yl(e) {
      return {
        remoteVersionEnabled: e.remoteVersionEnabled,
        versionFullListIntervalMs: e.versionFullListIntervalMs,
        versionAuditSampleRate: e.versionAuditSampleRate
      };
    }
    function Zl(e = bl) {
      const t = e.scopedReservedSlots,
        i = e.queueAbortReleasesSlot;
      return {
        s3: new vt({
          max: e.s3Concurrency,
          reservedForPriority: t,
          abortReleasesSlot: i
        }),
        list: new vt({
          max: e.listConcurrency,
          abortReleasesSlot: i
        }),
        hash: new vt({
          max: e.hashConcurrency,
          reservedForPriority: t,
          abortReleasesSlot: i
        }),
        presign: new vt({
          max: e.presignConcurrency,
          reservedForPriority: t,
          abortReleasesSlot: i
        })
      };
    }
    function ec(e) {
      return {
        policy: e.harnessRecoveryPolicy,
        startJitterMs: e.harnessRecoveryStartJitterMs,
        probeBaseMs: e.harnessRecoveryProbeBaseMs,
        probeMaxMs: e.harnessRecoveryProbeMaxMs,
        rememberedMountsMax: e.harnessRememberedMountsMax
      };
    }
    function tc(e, t = "ide") {
      const i = kl(t);
      for (const t of Object.keys(i)) if (e[t] !== i[t]) return !0;
      return !1;
    }
    class ic {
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
        for (let i = 0; i < e.length; i += t) this.send(e.slice(i, i + t));
      }
      async send(e) {
        let t;
        const i = new AbortController();
        let s;
        const n = new Promise(e => {
          s = setTimeout(() => {
            i.abort(), e(void 0);
          }, this.options.timeoutMs ?? 1e4), s.unref?.();
        });
        try {
          const s = this.options.checkVersions({
            entries: e.map(e => e.entry),
            signal: i.signal
          }).then(e => e, () => {});
          t = await Promise.race([s, n]), void 0 !== t && t.length !== e.length && (t = void 0);
        } catch {
          t = void 0;
        } finally {
          clearTimeout(s);
        }
        try {
          this.options.onBatch?.({
            entries: e.map((e, i) => ({
              agentId: e.agentId,
              status: t?.[i]?.status ?? "rpc_failed"
            }))
          });
        } catch {}
        e.forEach((e, i) => {
          e.resolve(t?.[i]);
        });
      }
    }
    function sc(e) {
      return Math.min(e, 3e4);
    }
    function nc(e) {
      return new e.BackoffScheduler({
        baseDelayMs: 3e4,
        maxDelayMs: 6e5,
        jitter: .2
      });
    }
    function rc(e) {
      return "passive" === e.fromState && "running" === e.toState;
    }