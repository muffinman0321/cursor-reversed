function s({
      value: e,
      name: t,
      context: i
    }) {
      if (!Number.isFinite(e) || e <= 0) throw new RangeError(`${i} ${t} must be a finite positive number, got ${e}`);
      return e;
    }
    i.r(t), i.d(t, {
      AGENT_STORE_CLIENT_METRIC_PREFIX: () => Rt,
      AGENT_STORE_CONFLICT_EVENTS_FILE_NAME: () => bt.Ai,
      AGENT_STORE_CONFLICT_HOOK_EVENT_NAME: () => wt.MG,
      AGENT_STORE_CONTROL_DIR_NAME: () => bt.AD,
      AGENT_STORE_EVICTED_DIR_NAME: () => bt.Jl,
      AGENT_STORE_EVICTION_MODES: () => vl,
      AGENT_STORE_EXCLUSIVE_MUTATION_LOCK_FILE_NAME: () => ii,
      AGENT_STORE_FILES_DIR_NAME: () => bt._L,
      AGENT_STORE_MINT_RETRY_POLICY_VERSION: () => 1,
      AGENT_STORE_MOUNT_CONFIG_VERSION: () => 1,
      AGENT_STORE_MOUNT_POLICIES: () => yl,
      AGENT_STORE_MOUNT_REQUEST_REASONS: () => Ml,
      AGENT_STORE_PATH_SYNC_REQUESTS_DIR_NAME: () => yn,
      AGENT_STORE_PUSH_ORDERS: () => Sl,
      AGENT_STORE_RECOVERED_DIR_NAME: () => bt.qA,
      AGENT_STORE_ROOT_ID_FILE_NAME: () => tr,
      AGENT_STORE_RPC_SERVICE_TAG: () => Oe,
      AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS: () => bl,
      AGENT_STORE_SYNC_CLIENT_CONFIG_KEYS: () => wl,
      AGENT_STORE_SYNC_CLIENT_CONFIG_NAME: () => ws.$8,
      AGENT_STORE_SYNC_DIR_NAME: () => ".sync",
      AGENT_STORE_TMP_DIR_NAME: () => bt.EJ,
      AGENT_STORE_TMP_DIR_NAME_DEV: () => bt.OE,
      AgentStoreConflictDrain: () => wt.Ri,
      AgentStoreConversationActivityTracker: () => _s,
      AgentStoreDirectoryListingError: () => d,
      AgentStoreDirectoryNotEmptyError: () => a,
      AgentStoreMintFailedError: () => X,
      AgentStoreMintGate: () => xs,
      AgentStoreMintRetryBudget: () => As,
      AgentStorePathError: () => bt.y$,
      AgentStoreProtocolError: () => l,
      AgentStoreSyncEngine: () => Fo,
      AgentStoreSyncError: () => Ao,
      AgentStoreSyncRuntimeController: () => oc,
      AgentStoreSyncSession: () => Cc,
      AgentStoreSyncSessionController: () => Ac,
      AgentStoreTombstoneMode: () => r.hw,
      AgentStoreUnauthorizedError: () => o,
      AgentStoreVersionProbeBatcher: () => ic,
      AggregatingAgentStoreMetricsEmitter: () => Is,
      BCS_AGENT_STORE_BUCKET_HOSTS: () => tn,
      BackoffScheduler: () => n,
      BcsAgentStoreTransport: () => je,
      BoundedConcurrencyQueue: () => vt,
      CONFLICT_JOURNAL_ROTATE_BYTES: () => Mt.hJ,
      CURRENT_SCHEMA_VERSION: () => 5,
      CoalescingScheduler: () => Ir,
      ConflictJournal: () => Mt.aJ,
      DEFAULT_AGENT_STORE_RPC_SERVICE: () => Le,
      DEFAULT_BLOB_IDLE_TIMEOUT_MS: () => 6e4,
      DEFAULT_HARNESS_RECOVERY_CONFIG: () => oi,
      DEFAULT_MAX_FILE_SIZE_BYTES: () => mo,
      DEFAULT_MAX_RENDERED_CONFLICTS: () => 10,
      DEFAULT_RPC_TIMEOUT_MS: () => 6e4,
      DEFAULT_TOMBSTONE_FULL_REFRESH_INTERVAL_MS: () => vo,
      DEFAULT_TOMBSTONE_FULL_REFRESH_ROUNDS: () => 2880,
      DEFAULT_TOMBSTONE_PRUNE_SLACK_MS: () => Mo,
      DEFAULT_VERSION_FULL_LIST_INTERVAL_MS: () => Co,
      DEFAULT_VERSION_PROBE_TIMEOUT_MS: () => 1e4,
      DELETION_ARMED_META_KEY: () => So,
      DISK_FULL_REPEAT_WINDOW_MS: () => 3e5,
      DogStatsdAgentStoreMetricsEmitter: () => _t,
      FILES_ROOT_BIRTHTIME_MS_META_KEY: () => bo,
      FILES_ROOT_DEV_META_KEY: () => wo,
      FILES_ROOT_INO_META_KEY: () => Po,
      HARNESS_RECOVERY_MAX_RETRY_AFTER_MS: () => di,
      HARNESS_RECOVERY_PROBE_BASE_MS: () => 3e5,
      HARNESS_RECOVERY_PROBE_MAX_MS: () => ai,
      HARNESS_RECOVERY_START_JITTER_MS: () => 3e4,
      HARNESS_REMEMBERED_MOUNTS_MAX: () => 16,
      HttpAgentStoreBlobTransfer: () => xa,
      INDEX_CREATED_MS_META_KEY: () => ko,
      LAST_COMPLETE_ROUND_MS_META_KEY: () => Io,
      LocalAgentStoreIndex: () => ns,
      LocalIndexError: () => is,
      MAX_ANNOUNCED_EVENT_IDS: () => 65536,
      MAX_CONFLICT_NOTICE_CHARS: () => 8e3,
      META_INDEX_CREATED_MS: () => Vi,
      META_LAST_COMPLETE_ROUND_MS: () => Hi,
      META_ROOT_ID: () => Ji,
      META_TOMBSTONE_CURSOR_MS: () => ji,
      META_TOMBSTONE_LAST_INCLUDE_MS: () => Zi,
      META_TOMBSTONE_ROUNDS_SINCE_INCLUDE: () => Yi,
      MountScopedAgentStoreClient: () => Js,
      MountSyncRequestCoalescer: () => uo,
      NEVER_STARTED_HARNESS_PHASE: () => li,
      NOOP_METRICS_EMITTER: () => bs,
      NOOP_RESILIENCE_LISTENER: () => En,
      PATH_SYNC_REQUEST_POLL_MS: () => 250,
      PATH_SYNC_REQUEST_STALE_MS: () => 6e4,
      PATH_SYNC_REQUEST_WAIT_POLL_MS: () => 50,
      PRIVATE_DIR_MODE: () => 448,
      PendingConflictJournal: () => Mt.Tj,
      PerSessionTimerScheduler: () => kr,
      PresignedUrlRejectedError: () => Qs,
      REMOTE_VERSION_LISTED_MS_META_KEY: () => Eo,
      REMOTE_VERSION_META_KEY: () => _o,
      RESILIENCE_DISPATCHED_CODES: () => to,
      RetryingAgentStoreClient: () => Hn,
      STORE_EVICTION_MARK_TTL_MS: () => 6e5,
      STORE_LOCK_MTIME_UPDATE_MS: () => 1e3,
      STORE_LOCK_STALE_MS: () => 6e5,
      STORE_PIN_MARK_POLL_MS: () => 100,
      StoreLock: () => Wt,
      StoreLockError: () => Ut,
      SyncRoundScheduler: () => lo,
      TOMBSTONE_CURSOR_MS_META_KEY: () => Ro,
      TOMBSTONE_ROW_RETENTION_MS: () => yo,
      TokenCachingAgentStoreClient: () => Nn,
      UnsafeAgentStorePathError: () => p,
      ackPathSyncRequests: () => In,
      acquireAgentStoreExclusiveMutationClaim: () => ni,
      acquireStorePin: () => id,
      acquireStorePinSync: () => sd,
      adaptFlatAgentStoreList: () => U,
      admitLocalAgentStore: () => Ps,
      agentStoreBackgroundPinsDir: () => Ya,
      agentStoreConflictEventsPath: () => bt.VN,
      agentStoreConflictPendingEventsPath: () => bt.AC,
      agentStoreControlDir: () => bt.ve,
      agentStoreEvictingMarkPath: () => Za,
      agentStoreFilesDir: () => bt.f$,
      agentStoreIndexPath: () => bt.mD,
      agentStoreLockPath: () => bt.N1,
      agentStoreMintRetryAfterMs: () => ye,
      agentStoreMountConfigPath: () => bt.BE,
      agentStoreOwnerPath: () => bt.Dr,
      agentStorePathParts: () => bt.WX,
      agentStorePinsDir: () => Xa,
      agentStoreRoot: () => bt.dv,
      agentStoreRootIdPath: () => bt.$t,
      agentStoreRpcServiceFromDedicatedGate: () => Be,
      agentStoreSkillsDir: () => bt.yA,
      agentStoreSyncClientCodeDefaults: () => kl,
      agentStoreSyncDir: () => bt.Du,
      agentStoreSyncRemoteVersionFromClientConfig: () => Yl,
      agentStoreSyncSessionOptionsFromClientConfig: () => Ql,
      agentStoreSyncTombstoneTimingFromClientConfig: () => Xl,
      agentStoreTmpDir: () => bt.DE,
      agentStoreTmpDirNameForUrlProtocol: () => bt.Wo,
      allocateUniqueAgentStoreMountAlias: () => Ns,
      announceConflictEventIds: () => St._3,
      assertNoSymlinkInPath: () => bt.rs,
      assertSafeAgentId: () => bt._b,
      assertSafeMountKey: () => bt.qh,
      assertWindowsMaterializableRelPath: () => P,
      assertWindowsStoreAcl: () => bt.PE,
      buildConflictNoticeCarriers: () => wt._G,
      buildRoundCompletedEvent: () => Rs,
      ceilToGrid: () => Er,
      checkAgentStoreRootClean: () => $a,
      clampMintRetryAfterHeaderMs: () => $n,
      classifyAgentStoreMountFailureReason: () => Vs,
      classifyAgentStoreSourceId: () => bt.Pz,
      classifyHarnessDownReason: () => mi,
      clearEvictingMark: () => ad,
      conflictEventsCursorAfterForeignLeaseBarrier: () => Mt.$U,
      conflictJournalPathForFilesDir: () => Mt.KD,
      conflictPendingJournalPathForFilesDir: () => Mt.Zz,
      connectServiceForAgentStoreRpc: () => We,
      createAgentStorePeriodicScheduler: () => _r,
      createAgentStorePresignedUrlValidatorForBackend: () => on,
      createAgentStoreSyncMetrics: () => Cs,
      createAgentStoreSyncQueues: () => Zl,
      createBcsPresignedUrlValidator: () => nn,
      createConflictNoticeClaimState: () => St.cM,
      createDefaultAgentStoreSyncQueues: () => xo,
      createDownPhase: () => ci,
      createHostAllowlistValidator: () => en,
      createPeerMountSpec: () => Bs,
      createPrincipalMountSpec: () => Us,
      createSelfMountSpec: () => Os,
      createShareMountSpec: () => $s,
      decodeAgentStoreMountConfig: () => js,
      defaultAgentStoreMountAlias: () => Fs,
      defaultPresignedUrlValidator: () => Xs,
      defaultProcessExists: () => Zt,
      encodeAgentStoreMountConfig: () => Ks,
      enqueuePathSyncRequest: () => wn,
      ensureAgentStoreRootId: () => dr,
      ensureSecureDirectoryChain: () => bt.Ew,
      evictIdleAgentStoreRoots: () => tl,
      evictedTreeName: () => bt.ol,
      exclusiveMutationLockPathForFilesDir: () => si,
      filterConflictEventsBySessionFloor: () => Mt.tN,
      findEvictedTreeForMountKey: () => ed,
      formatHarnessPhase: () => Di,
      formatHarnessTransition: () => Fi,
      getAgentStoreConnectCode: () => J,
      getCurrentStoreLockIdentity: () => Kt,
      hardenPathForNotice: () => Pt.p1,
      harnessProbeDelayMs: () => ki,
      harnessRecoveryConfigFromClient: () => ec,
      harnessRecoveryStartDelayMs: () => yi,
      harnessStartTransitionReason: () => vi,
      harnessTouchIsCoolingDown: () => Ii,
      hasAgentStoreMintFailureInChain: () => Z,
      hasWindowsIncompatibleFilenameChars: () => w,
      hashRelPath: () => Zr,
      inspectPathSyncRequest: () => Rn,
      isAgentStoreAbortError: () => _e,
      isAgentStoreConnectCode: () => Q,
      isAgentStoreDirNotEmptyConnectError: () => Pe,
      isAgentStoreDirectoryNotEmptyError: () => h,
      isAgentStoreId: () => bt.Y6,
      isAgentStoreMintFailedError: () => Y,
      isAgentStoreMintNegativeCacheable: () => te,
      isAgentStoreMintTerminalDenial: () => ie,
      isAgentStoreMintTransient: () => Ie,
      isAgentStoreRetryableHttpStatus: () => Ee,
      isAgentStoreShareMountKey: () => bt.A8,
      isAgentStoreSourceDirectoryName: () => bt.kM,
      isAgentStoreSourceId: () => bt.v8,
      isAgentStoreSyncDisabledError: () => de,
      isAgentStoreTransientNetworkError: () => Ce,
      isAgentStoreUnauthorized: () => jn,
      isAgentStoreUnauthorizedError: () => c,
      isAwsS3Hostname: () => Ys,
      isCloudAgentStoreId: () => bt.PZ,
      isConflictEventUnresolved: () => Mt.O9,
      isConflictEventUnresolvedSync: () => Mt.pc,
      isConflictFileUnresolved: () => Mt.Y,
      isConflictFileUnresolvedSync: () => Mt.Bw,
      isEqualOrParent: () => R,
      isHarnessInactive: () => Ti,
      isHarnessLatchedDown: () => xi,
      isLocalAgentStoreBackendUrl: () => rn,
      isNonDefaultAgentStoreSyncClientConfig: () => tc,
      isPathSyncRequestAcked: () => kn,
      isPathWithin: () => pl,
      isReservedRelPath: () => bt.TM,
      isSharedAgentStoreMount: () => Ls,
      isValidAgentStoreMountAlias: () => Ds,
      isValidBareUuid: () => bt.Ae,
      listLiveStorePins: () => nd,
      listPathSyncRequests: () => bn,
      localhostPermissivePresignedUrlValidator: () => an,
      nextDownAttempts: () => Mi,
      nextHarnessProbeAtMs: () => ui,
      normalizeRelPath: () => v,
      normalizeS3Etag: () => Ne,
      notifyAgentStoreConversationTurn: () => Es.e,
      notifySummaryMetrics: () => io,
      notifySummaryResult: () => Xr,
      openAgentStoreIndexForAudit: () => gs,
      openAgentStoreLocalIndex: () => as,
      parseAgentStoreBackendThrottled: () => we,
      parseAgentStoreQuotaExceeded: () => pe,
      parseAgentStoreSyncDisabledRetryAfter: () => Se,
      parseConflictEvent: () => Mt.Mi,
      parseConflictJournalLines: () => Mt.kL,
      parseEvictedTreeName: () => bt.vS,
      parsePendingConflictEmit: () => Mt.EG,
      pathSyncRequestsDirForFilesDir: () => vn,
      pendingConflictEmitKey: () => Mt.Gm,
      planAgentStoreHarnessGateAction: () => Ci,
      planHarnessAction: () => fi,
      probeAgentStoreObject: () => pn,
      probeAgentStoreRootId: () => or,
      probeStoreBaseSource: () => bt.QQ,
      readActiveStoreLockOwner: () => qt,
      readAgentStoreExclusiveMutationClaimOwner: () => ri,
      readAgentStoreRootId: () => ar,
      readConflictEvents: () => Mt.Ob,
      readLiveEvictingMark: () => rd,
      reconcileMountCollision: () => Ws,
      redactPresignedUrlString: () => ln,
      releaseStoreEvictionClaim: () => Yd,
      remainingRememberedMountsAfterOldestFirstAbort: () => Pi,
      rememberHarnessMounts: () => Si,
      rememberedMountReplay: () => Ri,
      rememberedMountsOldestFirst: () => wi,
      remintAlreadyDownPhase: () => Ai,
      renderConflictNotice: () => Pt.dN,
      renderEagerConflictNotice: () => Pt.pq,
      resolveAgentStoreSyncClientConfig: () => jl,
      resolveSafeChildPath: () => b,
      resolveScopedConflictNoticeOutcome: () => ho,
      resolveStoreBase: () => bt.v5,
      resolveStoreMountForPath: () => gl,
      rmdirLocalEmptyAncestors: () => E,
      rootIdleAgeMs: () => cd,
      runOnConflictNoticeClaimChain: () => St.Y$,
      safeAddBreadcrumb: () => ks,
      safeNotifyListener: () => Cn,
      safeWalk: () => k,
      sanitizeAgentStoreMetricTagValue: () => It,
      selectConflictEventsAfterCursor: () => Mt.y5,
      setAgentStoreConversationTurnListener: () => Es.$,
      setWindowsStoreAcl: () => bt.xD,
      settleHarnessTriggerAfterJitter: () => Ei,
      shouldContinueHarnessStartAfterJitter: () => pi,
      shouldEmitPassiveTookOverLockEvent: () => rc,
      shouldPromoteDueNoneToProbe: () => _i,
      shouldReconcileAfterParkedHarnessStart: () => gi,
      shouldRunStoreEviction: () => Xd,
      snapshotRememberedHarnessMounts: () => bi,
      startFailedHarnessPhase: () => hi,
      sweepStaleAgentStoreRoots: () => Ar,
      tryAcquireStoreLock: () => zt,
      validateRawSegmentName: () => M,
      waitForPathSyncRequestAck: () => _n,
      writeEvictingMarkExclusive: () => od
    });
    class n {
      constructor(e) {
        this.consecutiveFailures = 0;
        const t = s({
            value: e.baseDelayMs,
            name: "baseDelayMs",
            context: "BackoffScheduler"
          }),
          i = s({
            value: e.maxDelayMs,
            name: "maxDelayMs",
            context: "BackoffScheduler"
          });
        if (t > i) throw new RangeError(`BackoffScheduler baseDelayMs (${t}) must be <= maxDelayMs (${i})`);
        const n = e.multiplier ?? 2;
        if (!Number.isFinite(n) || n < 1) throw new RangeError(`BackoffScheduler multiplier must be >= 1, got ${n}`);
        const r = e.jitter ?? 0;
        if (!Number.isFinite(r) || r < 0 || r > 1) throw new RangeError(`BackoffScheduler jitter must be in [0, 1], got ${r}`);
        this.baseDelayMs = t, this.maxDelayMs = i, this.multiplier = n, this.jitter = r, this.random = e.random ?? Math.random;
      }
      recordSuccess() {
        this.consecutiveFailures = 0;
      }
      recordFailure() {
        return this.consecutiveFailures += 1, this.computeDelayMs(this.consecutiveFailures, !0);
      }
      peekNextDelayMs() {
        return this.computeDelayMs(this.consecutiveFailures + 1, !1);
      }
      lastDelayMs() {
        return this.computeDelayMs(this.consecutiveFailures, !1);
      }
      get failures() {
        return this.consecutiveFailures;
      }
      restoreFailures(e) {
        this.consecutiveFailures = e <= 0 ? 0 : Math.floor(e);
      }
      computeDelayMs(e, t) {
        if (e <= 0) return 0;
        const i = this.multiplier ** (e - 1),
          s = Math.min(this.baseDelayMs * i, this.maxDelayMs),
          n = t ? this.applyJitter(s) : s,
          r = Math.max(1, Math.floor(n));
        return Math.min(this.maxDelayMs, r);
      }
      applyJitter(e) {
        if (0 === this.jitter) return e;
        const t = this.random(),
          i = Number.isFinite(t) ? Math.max(0, Math.min(t, 1)) : 0;
        return e * (1 - this.jitter + 2 * i * this.jitter);
      }
    }
    var r = i(85932);
    class o extends Error {
      constructor(e = "Agent store token is unauthorized", t) {
        super(e, t), this.name = "AgentStoreUnauthorizedError";
      }
    }
    class a extends Error {
      constructor(e = "Agent store directory is not empty") {
        super(e), this.name = "AgentStoreDirectoryNotEmptyError";
      }
    }
    class d extends Error {
      constructor(e) {
        super(e), this.name = "AgentStoreDirectoryListingError";
      }
    }
    class l extends Error {
      constructor(e) {
        super(e), this.name = "AgentStoreProtocolError";
      }
    }
    function c(e) {
      return e instanceof o;
    }
    function h(e) {
      return e instanceof a;
    }
    var u = i(73024),
      m = i.t(u, 2),
      f = i(76760);
    class p extends Error {
      constructor(e) {
        super(e.message), this.name = "UnsafeAgentStorePathError", this.code = e.code, this.relPath = e.relPath, this.failedPath = e.failedPath;
      }
    }
    const g = new Set(["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"]),
      y = /[<>:"|?*]/;
    function v(e) {
      if ("string" != typeof e || 0 === e.length) throw new p({
        code: "empty_path",
        message: "Agent store relative path must be a non-empty string",
        relPath: e
      });
      if (e.includes("\0")) throw new p({
        code: "invalid_segment",
        message: "Agent store relative path must not contain NUL bytes",
        relPath: e
      });
      if (f.posix.isAbsolute(e) || f.win32.isAbsolute(e)) throw new p({
        code: "invalid_segment",
        message: `Agent store relative path must not be absolute: ${e}`,
        relPath: e
      });
      const t = e.replaceAll("\\", "/").split("/"),
        i = [];
      for (const s of t) if (0 !== s.length && "." !== s) {
        if (".." === s) throw new p({
          code: "invalid_segment",
          message: `Agent store relative path must not contain '..': ${e}`,
          relPath: e
        });
        S({
          segment: s,
          relPath: e
        }), i.push(s);
      }
      if (0 === i.length) throw new p({
        code: "empty_path",
        message: `Agent store relative path resolved to empty: ${e}`,
        relPath: e
      });
      return i.join("/");
    }
    function M(e) {
      if ("string" != typeof e || 0 === e.length) throw new p({
        code: "empty_path",
        message: "Agent store segment name must be a non-empty string",
        relPath: e
      });
      if ("." === e || ".." === e) throw new p({
        code: "invalid_segment",
        message: `Agent store segment name must not be '.' or '..': ${e}`,
        relPath: e
      });
      if (e.includes("/")) throw new p({
        code: "invalid_segment",
        message: `Agent store segment name must not contain '/': ${e}`,
        relPath: e
      });
      if (e.includes("\\")) throw new p({
        code: "invalid_segment",
        message: `Agent store segment name must not contain '\\\\': ${e}`,
        relPath: e
      });
      return S({
        segment: e,
        relPath: e
      }), e;
    }
    function S({
      segment: e,
      relPath: t
    }) {
      if (Buffer.byteLength(e, "utf8") > 255) throw new p({
        code: "invalid_segment",
        message: `Agent store path segment exceeds 255 bytes: ${e}`,
        relPath: t
      });
      for (let i = 0; i < e.length; i++) {
        const s = e.charCodeAt(i);
        if (s < 32 || 127 === s) throw new p({
          code: "invalid_segment",
          message: `Agent store path segment contains control character (0x${s.toString(16)}): ${e}`,
          relPath: t
        });
      }
      const i = e.charAt(e.length - 1);
      if ("." === i || " " === i) throw new p({
        code: "invalid_segment",
        message: `Agent store path segment must not end with '.' or space (Windows trims these): ${e}`,
        relPath: t
      });
      const s = e.toLowerCase().split(".")[0];
      if (void 0 !== s && g.has(s)) throw new p({
        code: "reserved_name",
        message: `Agent store path segment uses a reserved device name: ${e}`,
        relPath: t
      });
    }
    function w(e) {
      for (const t of e.split("/")) if (t.length > 0 && y.test(t)) return !0;
      return !1;
    }
    function P({
      relPath: e,
      platform: t = process.platform
    }) {
      if ("win32" === t && w(e)) throw new p({
        code: "windows_incompatible",
        message: `Agent store path is not materializable on Windows (illegal filename character < > : " | ? *): ${e}`,
        relPath: e
      });
    }
    function b({
      base: e,
      relPath: t
    }) {
      if (!f.isAbsolute(e)) throw new p({
        code: "outside_base",
        message: `Agent store base must be absolute: ${e}`,
        relPath: t
      });
      const i = v(t),
        s = f.resolve(e),
        n = f.resolve(s, i);
      if (!R({
        parent: s,
        candidate: n
      })) throw new p({
        code: "outside_base",
        message: `Agent store relative path resolves outside the base: ${t}`,
        relPath: t,
        failedPath: n
      });
      return n;
    }
    function R({
      parent: e,
      candidate: t
    }) {
      if (t === e) return !0;
      const i = e.endsWith(f.sep) ? e : e + f.sep;
      return t.startsWith(i);
    }
    function k(e, t = {}) {
      const i = t.fs ?? m;
      if (!f.isAbsolute(e)) throw new p({
        code: "outside_base",
        message: `safeWalk base must be absolute: ${e}`,
        failedPath: e
      });
      const s = f.resolve(e);
      B(s, i);
      const n = i.lstatSync(s);
      if (n.isSymbolicLink()) throw new p({
        code: "symlink_refused",
        message: `Refusing to walk symlinked agent store base: ${s}`,
        failedPath: s
      });
      if (!n.isDirectory()) throw new p({
        code: "not_regular_file",
        message: `safeWalk base is not a directory: ${s}`,
        failedPath: s
      });
      const r = {
        files: [],
        refusals: []
      };
      return N({
        fsModule: i,
        absDir: s,
        relDir: "",
        base: s,
        result: r,
        expectedDev: n.dev,
        expectedIno: n.ino
      }), r;
    }
    function I({
      base: e,
      relPath: t,
      fs: i
    }) {
      const s = i ?? m,
        n = b({
          base: e,
          relPath: t
        }),
        r = f.resolve(e);
      B(r, s);
      const o = s.lstatSync(r);
      if (o.isSymbolicLink()) throw new p({
        code: "symlink_refused",
        message: `Refusing to stat under symlinked agent store base: ${r}`,
        failedPath: r
      });
      if (!o.isDirectory()) throw new p({
        code: "not_regular_file",
        message: `Agent store base is not a directory: ${r}`,
        failedPath: r
      });
      const a = v(t),
        d = a.split("/");
      let l = r,
        c = "";
      const h = [];
      for (const e of d.slice(0, -1)) {
        let t;
        l = f.join(l, e), c = 0 === c.length ? e : `${c}/${e}`;
        try {
          t = s.lstatSync(l);
        } catch (e) {
          if (O(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        if (t.isSymbolicLink()) return {
          kind: "refused",
          refusal: {
            relPath: c,
            reason: "symlink_refused"
          }
        };
        if (!t.isDirectory()) return {
          kind: "refused",
          refusal: {
            relPath: c,
            reason: "not_regular_file"
          }
        };
        h.push({
          abs: l,
          rel: c,
          dev: t.dev,
          ino: t.ino
        });
      }
      for (const e of h) {
        let t;
        try {
          t = s.lstatSync(e.abs);
        } catch (e) {
          if (O(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        if (t.isSymbolicLink() || !t.isDirectory() || t.dev !== e.dev || t.ino !== e.ino) return {
          kind: "refused",
          refusal: {
            relPath: e.rel,
            reason: t.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
          }
        };
      }
      let u;
      try {
        u = s.lstatSync(n);
      } catch (e) {
        if (O(e) && "ENOENT" === e.code) return {
          kind: "absent"
        };
        throw e;
      }
      return u.isSymbolicLink() ? {
        kind: "refused",
        refusal: {
          relPath: a,
          reason: "symlink_refused"
        }
      } : u.isFile() ? {
        kind: "file",
        entry: {
          relPath: a,
          absPath: n,
          size: u.size,
          mtimeMs: u.mtimeMs,
          dev: u.dev,
          ino: u.ino
        }
      } : {
        kind: "refused",
        refusal: {
          relPath: a,
          reason: "not_regular_file"
        }
      };
    }
    function _({
      base: e,
      relPath: t,
      fs: i
    }) {
      const s = i ?? m;
      b({
        base: e,
        relPath: t
      });
      const n = f.resolve(e);
      B(n, s);
      const r = s.lstatSync(n);
      if (r.isSymbolicLink()) throw new p({
        code: "symlink_refused",
        message: `Refusing to stat under symlinked agent store base: ${n}`,
        failedPath: n
      });
      if (!r.isDirectory()) throw new p({
        code: "not_regular_file",
        message: `Agent store base is not a directory: ${n}`,
        failedPath: n
      });
      const o = v(t),
        a = o.split("/"),
        d = a[a.length - 1];
      if (void 0 === d) return {
        kind: "refused",
        refusal: {
          relPath: o,
          reason: "not_regular_file"
        }
      };
      let l = n,
        c = "";
      const h = [];
      for (const e of a.slice(0, -1)) {
        let t;
        l = f.join(l, e), c = 0 === c.length ? e : `${c}/${e}`;
        try {
          t = s.lstatSync(l);
        } catch (e) {
          if (O(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        if (t.isSymbolicLink()) return {
          kind: "refused",
          refusal: {
            relPath: c,
            reason: "symlink_refused"
          }
        };
        if (!t.isDirectory()) return {
          kind: "refused",
          refusal: {
            relPath: c,
            reason: "not_regular_file"
          }
        };
        h.push({
          abs: l,
          rel: c,
          dev: t.dev,
          ino: t.ino
        });
      }
      for (const e of h) {
        let t;
        try {
          t = s.lstatSync(e.abs);
        } catch (e) {
          if (O(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        if (t.isSymbolicLink() || !t.isDirectory() || t.dev !== e.dev || t.ino !== e.ino) return {
          kind: "refused",
          refusal: {
            relPath: e.rel,
            reason: t.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
          }
        };
      }
      const u = h[h.length - 1];
      if (void 0 !== u) {
        let e;
        try {
          e = s.lstatSync(u.abs);
        } catch (e) {
          if (O(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        if (e.isSymbolicLink() || !e.isDirectory() || e.dev !== u.dev || e.ino !== u.ino) return {
          kind: "refused",
          refusal: {
            relPath: u.rel,
            reason: e.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
          }
        };
      }
      const g = f.join(l, d);
      if (!R({
        parent: n,
        candidate: g
      })) return {
        kind: "refused",
        refusal: {
          relPath: o,
          reason: "not_regular_file"
        }
      };
      let y;
      try {
        y = s.lstatSync(g);
      } catch (e) {
        if (O(e) && "ENOENT" === e.code) return {
          kind: "absent"
        };
        throw e;
      }
      return y.isSymbolicLink() ? {
        kind: "refused",
        refusal: {
          relPath: o,
          reason: "symlink_refused"
        }
      } : y.isDirectory() ? {
        kind: "directory",
        absPath: g
      } : {
        kind: "refused",
        refusal: {
          relPath: o,
          reason: "not_regular_file"
        }
      };
    }
    function E(e) {
      let t = e.dirRelPath,
        i = 0;
      for (; void 0 !== t && "" !== t;) {
        let s;
        try {
          s = _({
            base: e.base,
            relPath: t
          });
        } catch {
          return {
            removedCount: i
          };
        }
        if ("refused" === s.kind) return {
          removedCount: i
        };
        try {
          if ("absent" === s.kind) t === e.dirRelPath && (i += 1);else {
            if (!C({
              base: e.base,
              relPath: t,
              recursive: t === e.dirRelPath
            })) return {
              removedCount: i
            };
            i += 1;
          }
        } catch (e) {
          if (!O(e)) return {
            removedCount: i
          };
          if ("ENOTEMPTY" === e.code) return {
            removedCount: i
          };
          if ("ENOENT" !== e.code) return {
            removedCount: i
          };
        }
        if ("" === t) return {
          removedCount: i
        };
        const n = t.lastIndexOf("/");
        t = n < 0 ? "" : t.slice(0, n);
      }
      return {
        removedCount: i
      };
    }
    function C(e) {
      const t = f.resolve(e.base),
        i = v(e.relPath);
      b({
        base: e.base,
        relPath: i
      });
      const s = !1 !== e.recursive,
        n = i.split("/").filter(e => e.length > 0);
      return 0 !== n.length && ("linux" === process.platform ? function (e) {
        const t = x();
        let i;
        try {
          i = u.openSync(e.resolvedBase, t);
        } catch {
          return !1;
        }
        const s = [i];
        try {
          for (const i of e.segments.slice(0, -1)) {
            const e = s[s.length - 1];
            if (void 0 === e) return !1;
            let n;
            try {
              n = u.openSync(T(e, i), t);
            } catch {
              return !1;
            }
            s.push(n);
          }
          const i = s[s.length - 1],
            n = e.segments[e.segments.length - 1];
          return void 0 !== i && void 0 !== n && D({
            parentFd: i,
            name: n,
            recursive: e.recursive
          });
        } finally {
          for (const e of s.reverse()) try {
            u.closeSync(e);
          } catch {}
        }
      }({
        resolvedBase: t,
        segments: n,
        recursive: s
      }) : F({
        resolvedBase: t,
        relPath: i,
        recursive: s
      }));
    }
    function x() {
      const e = u.constants;
      let t = e.O_RDONLY ?? 0;
      return "number" == typeof e.O_DIRECTORY && (t |= e.O_DIRECTORY), "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
    }
    function A(e) {
      return `/proc/self/fd/${e}`;
    }
    function T(e, t) {
      return `${A(e)}/${t}`;
    }
    function D(e) {
      const t = x();
      let i;
      try {
        i = u.openSync(T(e.parentFd, e.name), t);
      } catch (e) {
        return O(e) && "ENOENT" === e.code;
      }
      try {
        if (e.recursive) {
          let e;
          try {
            e = u.readdirSync(A(i), {
              withFileTypes: !0
            });
          } catch {
            return !1;
          }
          for (const t of e) {
            if (t.isSymbolicLink() || !t.isDirectory()) return !1;
            if (!D({
              parentFd: i,
              name: t.name,
              recursive: !0
            })) return !1;
          }
        }
      } finally {
        try {
          u.closeSync(i);
        } catch {}
      }
      try {
        return u.rmdirSync(T(e.parentFd, e.name)), !0;
      } catch (e) {
        return O(e) && "ENOENT" === e.code;
      }
    }
    function F(e) {
      const t = _({
        base: e.resolvedBase,
        relPath: e.relPath
      });
      if ("absent" === t.kind) return !0;
      if ("directory" !== t.kind) return !1;
      if (e.recursive) {
        let i;
        try {
          i = u.readdirSync(t.absPath, {
            withFileTypes: !0
          });
        } catch {
          return !1;
        }
        const s = _({
          base: e.resolvedBase,
          relPath: e.relPath
        });
        if ("directory" !== s.kind || s.absPath !== t.absPath) return !1;
        for (const t of i) {
          if (t.isSymbolicLink() || !t.isDirectory()) return !1;
          const i = "" === e.relPath ? t.name : `${e.relPath}/${t.name}`;
          if (!F({
            resolvedBase: e.resolvedBase,
            relPath: i,
            recursive: !0
          })) return !1;
        }
      }
      const i = e.relPath.lastIndexOf("/"),
        s = -1 === i ? "" : e.relPath.slice(0, i),
        n = -1 === i ? e.relPath : e.relPath.slice(i + 1);
      let r = e.resolvedBase;
      if (s.length > 0) {
        const t = _({
          base: e.resolvedBase,
          relPath: s
        });
        if ("directory" !== t.kind) return !1;
        r = t.absPath;
      } else try {
        const t = u.lstatSync(e.resolvedBase);
        if (t.isSymbolicLink() || !t.isDirectory()) return !1;
      } catch {
        return !1;
      }
      try {
        return u.rmdirSync(f.join(r, n)), !0;
      } catch (e) {
        return O(e) && "ENOENT" === e.code;
      }
    }
    function N({
      fsModule: e,
      absDir: t,
      relDir: i,
      base: s,
      result: n,
      expectedDev: r,
      expectedIno: o
    }) {
      let a, d;
      try {
        a = e.readdirSync(t, {
          withFileTypes: !0
        });
      } catch (e) {
        if (O(e) && "ENOENT" === e.code) return void n.refusals.push({
          relPath: 0 === i.length ? "." : i,
          reason: "not_regular_file"
        });
        throw e;
      }
      try {
        d = e.lstatSync(t);
      } catch (e) {
        if (O(e) && "ENOENT" === e.code) return void n.refusals.push({
          relPath: 0 === i.length ? "." : i,
          reason: "not_regular_file"
        });
        throw e;
      }
      if (!d.isSymbolicLink() && d.isDirectory() && d.dev === r && d.ino === o) for (const r of a) {
        if ("." === r.name || ".." === r.name) continue;
        let o;
        try {
          o = M(r.name);
        } catch {
          n.refusals.push({
            relPath: L({
              dir: i,
              segment: r.name
            }),
            reason: "not_regular_file"
          });
          continue;
        }
        const a = L({
            dir: i,
            segment: o
          }),
          d = f.join(t, o);
        if (!R({
          parent: s,
          candidate: d
        })) {
          n.refusals.push({
            relPath: a,
            reason: "not_regular_file"
          });
          continue;
        }
        let l;
        try {
          l = e.lstatSync(d);
        } catch (e) {
          if (O(e) && "ENOENT" === e.code) continue;
          throw e;
        }
        l.isSymbolicLink() ? n.refusals.push({
          relPath: a,
          reason: "symlink_refused"
        }) : l.isDirectory() ? N({
          fsModule: e,
          absDir: d,
          relDir: a,
          base: s,
          result: n,
          expectedDev: l.dev,
          expectedIno: l.ino
        }) : l.isFile() ? n.files.push({
          relPath: a,
          absPath: d,
          size: l.size,
          mtimeMs: l.mtimeMs,
          dev: l.dev,
          ino: l.ino
        }) : n.refusals.push({
          relPath: a,
          reason: "not_regular_file"
        });
      } else n.refusals.push({
        relPath: 0 === i.length ? "." : i,
        reason: d.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
      });
    }
    function L({
      dir: e,
      segment: t
    }) {
      return 0 === e.length ? t : `${e}/${t}`;
    }
    function O(e) {
      return e instanceof Error && "string" == typeof e.code;
    }
    function B(e, t) {
      const i = f.parse(e),
        s = e.slice(i.root.length).split(f.sep).filter(e => e.length > 0);
      let n = i.root;
      for (const e of s) {
        let i;
        n = f.join(n, e);
        try {
          i = t.lstatSync(n);
        } catch (e) {
          if (O(e) && "ENOENT" === e.code) return;
          throw e;
        }
        if (i.isSymbolicLink()) throw new p({
          code: "symlink_refused",
          message: `Refusing to walk agent store path whose ancestor is a symlink: ${n}`,
          failedPath: n
        });
      }
    }