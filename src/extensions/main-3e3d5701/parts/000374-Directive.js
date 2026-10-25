"use strict";

      function n({
        value: e,
        name: t,
        context: r
      }) {
        if (!Number.isFinite(e) || e <= 0) throw new RangeError(`${r} ${t} must be a finite positive number, got ${e}`);
        return e;
      }
      r.r(t), r.d(t, {
        AGENT_STORE_CLIENT_METRIC_PREFIX: () => Ot,
        AGENT_STORE_CONFLICT_EVENTS_FILE_NAME: () => Jt.Ai,
        AGENT_STORE_CONFLICT_HOOK_EVENT_NAME: () => Rt.MG,
        AGENT_STORE_CONTROL_DIR_NAME: () => Jt.AD,
        AGENT_STORE_EVICTED_DIR_NAME: () => Jt.Jl,
        AGENT_STORE_EVICTION_MODES: () => Ml,
        AGENT_STORE_EXCLUSIVE_MUTATION_LOCK_FILE_NAME: () => pr,
        AGENT_STORE_FILES_DIR_NAME: () => Jt._L,
        AGENT_STORE_MINT_RETRY_POLICY_VERSION: () => 1,
        AGENT_STORE_MOUNT_CONFIG_VERSION: () => 1,
        AGENT_STORE_MOUNT_POLICIES: () => Rl,
        AGENT_STORE_MOUNT_REQUEST_REASONS: () => Jl,
        AGENT_STORE_PATH_SYNC_REQUESTS_DIR_NAME: () => As,
        AGENT_STORE_PUSH_ORDERS: () => Ol,
        AGENT_STORE_RECOVERED_DIR_NAME: () => Jt.qA,
        AGENT_STORE_ROOT_ID_FILE_NAME: () => fo,
        AGENT_STORE_RPC_SERVICE_TAG: () => He,
        AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS: () => ql,
        AGENT_STORE_SYNC_CLIENT_CONFIG_KEYS: () => Bl,
        AGENT_STORE_SYNC_CLIENT_CONFIG_NAME: () => Mn.$8,
        AGENT_STORE_SYNC_DIR_NAME: () => ".sync",
        AGENT_STORE_TMP_DIR_NAME: () => Jt.EJ,
        AGENT_STORE_TMP_DIR_NAME_DEV: () => Jt.OE,
        AgentStoreConflictDrain: () => Rt.Ri,
        AgentStoreConversationActivityTracker: () => Nn,
        AgentStoreDirectoryListingError: () => c,
        AgentStoreDirectoryNotEmptyError: () => a,
        AgentStoreMintFailedError: () => ae,
        AgentStoreMintGate: () => Gn,
        AgentStoreMintRetryBudget: () => zn,
        AgentStorePathError: () => Jt.y$,
        AgentStoreProtocolError: () => l,
        AgentStoreSyncEngine: () => Ki,
        AgentStoreSyncError: () => zi,
        AgentStoreSyncRuntimeController: () => _u,
        AgentStoreSyncSession: () => ju,
        AgentStoreSyncSessionController: () => zu,
        AgentStoreTombstoneMode: () => o.hw,
        AgentStoreUnauthorizedError: () => i,
        AgentStoreVersionProbeBatcher: () => gu,
        AggregatingAgentStoreMetricsEmitter: () => qn,
        BCS_AGENT_STORE_BUCKET_HOSTS: () => fs,
        BackoffScheduler: () => s,
        BcsAgentStoreTransport: () => tt,
        BoundedConcurrencyQueue: () => Ct,
        CONFLICT_JOURNAL_ROTATE_BYTES: () => Pt.hJ,
        CURRENT_SCHEMA_VERSION: () => 5,
        CoalescingScheduler: () => Lo,
        ConflictJournal: () => Pt.aJ,
        DEFAULT_AGENT_STORE_RPC_SERVICE: () => We,
        DEFAULT_BLOB_IDLE_TIMEOUT_MS: () => 6e4,
        DEFAULT_HARNESS_RECOVERY_CONFIG: () => gr,
        DEFAULT_MAX_FILE_SIZE_BYTES: () => Ti,
        DEFAULT_MAX_RENDERED_CONFLICTS: () => 10,
        DEFAULT_RPC_TIMEOUT_MS: () => 6e4,
        DEFAULT_TOMBSTONE_FULL_REFRESH_INTERVAL_MS: () => Mi,
        DEFAULT_TOMBSTONE_FULL_REFRESH_ROUNDS: () => 2880,
        DEFAULT_TOMBSTONE_PRUNE_SLACK_MS: () => Ji,
        DEFAULT_VERSION_FULL_LIST_INTERVAL_MS: () => ji,
        DEFAULT_VERSION_PROBE_TIMEOUT_MS: () => 1e4,
        DELETION_ARMED_META_KEY: () => Oi,
        DISK_FULL_REPEAT_WINDOW_MS: () => 3e5,
        DogStatsdAgentStoreMetricsEmitter: () => qt,
        FILES_ROOT_BIRTHTIME_MS_META_KEY: () => qi,
        FILES_ROOT_DEV_META_KEY: () => Bi,
        FILES_ROOT_INO_META_KEY: () => Di,
        HARNESS_RECOVERY_MAX_RETRY_AFTER_MS: () => wr,
        HARNESS_RECOVERY_PROBE_BASE_MS: () => 3e5,
        HARNESS_RECOVERY_PROBE_MAX_MS: () => yr,
        HARNESS_RECOVERY_START_JITTER_MS: () => 3e4,
        HARNESS_REMEMBERED_MOUNTS_MAX: () => 16,
        HttpAgentStoreBlobTransfer: () => Ga,
        INDEX_CREATED_MS_META_KEY: () => Fi,
        LAST_COMPLETE_ROUND_MS_META_KEY: () => Ui,
        LocalAgentStoreIndex: () => fn,
        LocalIndexError: () => mn,
        MAX_ANNOUNCED_EVENT_IDS: () => 65536,
        MAX_CONFLICT_NOTICE_CHARS: () => 8e3,
        META_INDEX_CREATED_MS: () => sn,
        META_LAST_COMPLETE_ROUND_MS: () => rn,
        META_ROOT_ID: () => on,
        META_TOMBSTONE_CURSOR_MS: () => tn,
        META_TOMBSTONE_LAST_INCLUDE_MS: () => un,
        META_TOMBSTONE_ROUNDS_SINCE_INCLUDE: () => ln,
        MountScopedAgentStoreClient: () => ls,
        MountSyncRequestCoalescer: () => Ii,
        NEVER_STARTED_HARNESS_PHASE: () => vr,
        NOOP_METRICS_EMITTER: () => On,
        NOOP_RESILIENCE_LISTENER: () => Ls,
        PATH_SYNC_REQUEST_POLL_MS: () => 250,
        PATH_SYNC_REQUEST_STALE_MS: () => 6e4,
        PATH_SYNC_REQUEST_WAIT_POLL_MS: () => 50,
        PRIVATE_DIR_MODE: () => 448,
        PendingConflictJournal: () => Pt.Tj,
        PerSessionTimerScheduler: () => Uo,
        PresignedUrlRejectedError: () => us,
        REMOTE_VERSION_LISTED_MS_META_KEY: () => $i,
        REMOTE_VERSION_META_KEY: () => Li,
        RESILIENCE_DISPATCHED_CODES: () => gi,
        RetryingAgentStoreClient: () => oo,
        STORE_EVICTION_MARK_TTL_MS: () => 6e5,
        STORE_LOCK_MTIME_UPDATE_MS: () => 1e3,
        STORE_LOCK_STALE_MS: () => 6e5,
        STORE_PIN_MARK_POLL_MS: () => 100,
        StoreLock: () => Qt,
        StoreLockError: () => Yt,
        SyncRoundScheduler: () => ki,
        TOMBSTONE_CURSOR_MS_META_KEY: () => Ni,
        TOMBSTONE_ROW_RETENTION_MS: () => Ri,
        TokenCachingAgentStoreClient: () => Ks,
        UnsafeAgentStorePathError: () => f,
        ackPathSyncRequests: () => Fs,
        acquireAgentStoreExclusiveMutationClaim: () => hr,
        acquireStorePin: () => gc,
        acquireStorePinSync: () => yc,
        adaptFlatAgentStoreList: () => U,
        admitLocalAgentStore: () => Jn,
        agentStoreBackgroundPinsDir: () => pc,
        agentStoreConflictEventsPath: () => Jt.VN,
        agentStoreConflictPendingEventsPath: () => Jt.AC,
        agentStoreControlDir: () => Jt.ve,
        agentStoreEvictingMarkPath: () => mc,
        agentStoreFilesDir: () => Jt.f$,
        agentStoreIndexPath: () => Jt.mD,
        agentStoreLockPath: () => Jt.N1,
        agentStoreMintRetryAfterMs: () => Te,
        agentStoreMountConfigPath: () => Jt.BE,
        agentStoreOwnerPath: () => Jt.Dr,
        agentStorePathParts: () => Jt.WX,
        agentStorePinsDir: () => dc,
        agentStoreRoot: () => Jt.dv,
        agentStoreRootIdPath: () => Jt.$t,
        agentStoreRpcServiceFromDedicatedGate: () => Ke,
        agentStoreSkillsDir: () => Jt.yA,
        agentStoreSyncClientCodeDefaults: () => Fl,
        agentStoreSyncDir: () => Jt.Du,
        agentStoreSyncRemoteVersionFromClientConfig: () => pu,
        agentStoreSyncSessionOptionsFromClientConfig: () => uu,
        agentStoreSyncTombstoneTimingFromClientConfig: () => du,
        agentStoreTmpDir: () => Jt.DE,
        agentStoreTmpDirNameForUrlProtocol: () => Jt.Wo,
        allocateUniqueAgentStoreMountAlias: () => Vn,
        announceConflictEventIds: () => At._3,
        assertNoSymlinkInPath: () => Jt.rs,
        assertSafeAgentId: () => Jt._b,
        assertSafeMountKey: () => Jt.qh,
        assertWindowsMaterializableRelPath: () => S,
        assertWindowsStoreAcl: () => Jt.PE,
        buildConflictNoticeCarriers: () => Rt._G,
        buildRoundCompletedEvent: () => Bn,
        ceilToGrid: () => jo,
        checkAgentStoreRootClean: () => Za,
        clampMintRetryAfterHeaderMs: () => Xs,
        classifyAgentStoreMountFailureReason: () => cs,
        classifyAgentStoreSourceId: () => Jt.Pz,
        classifyHarnessDownReason: () => kr,
        clearEvictingMark: () => bc,
        conflictEventsCursorAfterForeignLeaseBarrier: () => Pt.$U,
        conflictJournalPathForFilesDir: () => Pt.KD,
        conflictPendingJournalPathForFilesDir: () => Pt.Zz,
        connectServiceForAgentStoreRpc: () => Qe,
        createAgentStorePeriodicScheduler: () => $o,
        createAgentStorePresignedUrlValidatorForBackend: () => vs,
        createAgentStoreSyncMetrics: () => jn,
        createAgentStoreSyncQueues: () => mu,
        createBcsPresignedUrlValidator: () => ys,
        createConflictNoticeClaimState: () => At.cM,
        createDefaultAgentStoreSyncQueues: () => Gi,
        createDownPhase: () => _r,
        createHostAllowlistValidator: () => hs,
        createPeerMountSpec: () => Xn,
        createPrincipalMountSpec: () => es,
        createSelfMountSpec: () => Qn,
        createShareMountSpec: () => Zn,
        decodeAgentStoreMountConfig: () => os,
        defaultAgentStoreMountAlias: () => Kn,
        defaultPresignedUrlValidator: () => ds,
        defaultProcessExists: () => lr,
        encodeAgentStoreMountConfig: () => ss,
        enqueuePathSyncRequest: () => Os,
        ensureAgentStoreRootId: () => So,
        ensureSecureDirectoryChain: () => Jt.Ew,
        evictIdleAgentStoreRoots: () => fl,
        evictedTreeName: () => Jt.ol,
        exclusiveMutationLockPathForFilesDir: () => mr,
        filterConflictEventsBySessionFloor: () => Pt.tN,
        findEvictedTreeForMountKey: () => hc,
        formatHarnessPhase: () => jr,
        formatHarnessTransition: () => Gr,
        getAgentStoreConnectCode: () => oe,
        getCurrentStoreLockIdentity: () => er,
        hardenPathForNotice: () => Mt.p1,
        harnessProbeDelayMs: () => Br,
        harnessRecoveryConfigFromClient: () => hu,
        harnessRecoveryStartDelayMs: () => Tr,
        harnessStartTransitionReason: () => Cr,
        harnessTouchIsCoolingDown: () => Dr,
        hasAgentStoreMintFailureInChain: () => le,
        hasWindowsIncompatibleFilenameChars: () => b,
        hashRelPath: () => hi,
        inspectPathSyncRequest: () => qs,
        isAgentStoreAbortError: () => qe,
        isAgentStoreConnectCode: () => ie,
        isAgentStoreDirNotEmptyConnectError: () => Me,
        isAgentStoreDirectoryNotEmptyError: () => d,
        isAgentStoreId: () => Jt.Y6,
        isAgentStoreMintFailedError: () => ce,
        isAgentStoreMintNegativeCacheable: () => de,
        isAgentStoreMintTerminalDenial: () => pe,
        isAgentStoreMintTransient: () => De,
        isAgentStoreRetryableHttpStatus: () => Ne,
        isAgentStoreShareMountKey: () => Jt.A8,
        isAgentStoreSourceDirectoryName: () => Jt.kM,
        isAgentStoreSourceId: () => Jt.v8,
        isAgentStoreSyncDisabledError: () => we,
        isAgentStoreTransientNetworkError: () => Fe,
        isAgentStoreUnauthorized: () => so,
        isAgentStoreUnauthorizedError: () => u,
        isAwsS3Hostname: () => ps,
        isCloudAgentStoreId: () => Jt.PZ,
        isConflictEventUnresolved: () => Pt.O9,
        isConflictEventUnresolvedSync: () => Pt.pc,
        isConflictFileUnresolved: () => Pt.Y,
        isConflictFileUnresolvedSync: () => Pt.Bw,
        isEqualOrParent: () => x,
        isHarnessInactive: () => $r,
        isHarnessLatchedDown: () => Ur,
        isLocalAgentStoreBackendUrl: () => ws,
        isNonDefaultAgentStoreSyncClientConfig: () => fu,
        isPathSyncRequestAcked: () => Ns,
        isPathWithin: () => Pl,
        isReservedRelPath: () => Jt.TM,
        isSharedAgentStoreMount: () => Yn,
        isValidAgentStoreMountAlias: () => Hn,
        isValidBareUuid: () => Jt.Ae,
        listLiveStorePins: () => wc,
        listPathSyncRequests: () => Ds,
        localhostPermissivePresignedUrlValidator: () => _s,
        nextDownAttempts: () => Pr,
        nextHarnessProbeAtMs: () => Sr,
        normalizeRelPath: () => w,
        normalizeS3Etag: () => ze,
        notifyAgentStoreConversationTurn: () => $n,
        notifySummaryMetrics: () => yi,
        notifySummaryResult: () => pi,
        openAgentStoreIndexForAudit: () => Tn,
        openAgentStoreLocalIndex: () => wn,
        parseAgentStoreBackendThrottled: () => Re,
        parseAgentStoreQuotaExceeded: () => Ee,
        parseAgentStoreSyncDisabledRetryAfter: () => Ae,
        parseConflictEvent: () => Pt.Mi,
        parseConflictJournalLines: () => Pt.kL,
        parseEvictedTreeName: () => Jt.vS,
        parsePendingConflictEmit: () => Pt.EG,
        pathSyncRequestsDirForFilesDir: () => Rs,
        pendingConflictEmitKey: () => Pt.Gm,
        planAgentStoreHarnessGateAction: () => Fr,
        planHarnessAction: () => xr,
        probeAgentStoreObject: () => Cs,
        probeAgentStoreRootId: () => _o,
        probeStoreBaseSource: () => Jt.QQ,
        readActiveStoreLockOwner: () => Zt,
        readAgentStoreExclusiveMutationClaimOwner: () => fr,
        readAgentStoreRootId: () => bo,
        readConflictEvents: () => Pt.Ob,
        readLiveEvictingMark: () => vc,
        reconcileMountCollision: () => ts,
        redactPresignedUrlString: () => Ss,
        releaseStoreEvictionClaim: () => pl,
        remainingRememberedMountsAfterOldestFirstAbort: () => Mr,
        rememberHarnessMounts: () => Ar,
        rememberedMountReplay: () => Or,
        rememberedMountsOldestFirst: () => Rr,
        remintAlreadyDownPhase: () => Lr,
        renderConflictNotice: () => Mt.dN,
        renderEagerConflictNotice: () => Mt.pq,
        resolveAgentStoreSyncClientConfig: () => ou,
        resolveSafeChildPath: () => k,
        resolveScopedConflictNoticeOutcome: () => Ei,
        resolveStoreBase: () => Jt.v5,
        resolveStoreMountForPath: () => Al,
        rmdirLocalEmptyAncestors: () => C,
        rootIdleAgeMs: () => xc,
        runOnConflictNoticeClaimChain: () => At.Y$,
        safeAddBreadcrumb: () => Dn,
        safeNotifyListener: () => $s,
        safeWalk: () => E,
        sanitizeAgentStoreMetricTagValue: () => Dt,
        selectConflictEventsAfterCursor: () => Pt.y5,
        setAgentStoreConversationTurnListener: () => Ln,
        setWindowsStoreAcl: () => Jt.xD,
        settleHarnessTriggerAfterJitter: () => Nr,
        shouldContinueHarnessStartAfterJitter: () => Er,
        shouldEmitPassiveTookOverLockEvent: () => vu,
        shouldPromoteDueNoneToProbe: () => qr,
        shouldReconcileAfterParkedHarnessStart: () => Ir,
        shouldRunStoreEviction: () => dl,
        snapshotRememberedHarnessMounts: () => Jr,
        startFailedHarnessPhase: () => br,
        sweepStaleAgentStoreRoots: () => Wo,
        tryAcquireStoreLock: () => Xt,
        validateRawSegmentName: () => v,
        waitForPathSyncRequestAck: () => Us,
        writeEvictingMarkExclusive: () => _c
      });
      class s {
        constructor(e) {
          this.consecutiveFailures = 0;
          const t = n({
              value: e.baseDelayMs,
              name: "baseDelayMs",
              context: "BackoffScheduler"
            }),
            r = n({
              value: e.maxDelayMs,
              name: "maxDelayMs",
              context: "BackoffScheduler"
            });
          if (t > r) throw new RangeError(`BackoffScheduler baseDelayMs (${t}) must be <= maxDelayMs (${r})`);
          const s = e.multiplier ?? 2;
          if (!Number.isFinite(s) || s < 1) throw new RangeError(`BackoffScheduler multiplier must be >= 1, got ${s}`);
          const o = e.jitter ?? 0;
          if (!Number.isFinite(o) || o < 0 || o > 1) throw new RangeError(`BackoffScheduler jitter must be in [0, 1], got ${o}`);
          this.baseDelayMs = t, this.maxDelayMs = r, this.multiplier = s, this.jitter = o, this.random = e.random ?? Math.random;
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
          const r = this.multiplier ** (e - 1),
            n = Math.min(this.baseDelayMs * r, this.maxDelayMs),
            s = t ? this.applyJitter(n) : n,
            o = Math.max(1, Math.floor(s));
          return Math.min(this.maxDelayMs, o);
        }
        applyJitter(e) {
          if (0 === this.jitter) return e;
          const t = this.random(),
            r = Number.isFinite(t) ? Math.max(0, Math.min(t, 1)) : 0;
          return e * (1 - this.jitter + 2 * r * this.jitter);
        }
      }
      var o = r(85932);
      class i extends Error {
        constructor(e = "Agent store token is unauthorized", t) {
          super(e, t), this.name = "AgentStoreUnauthorizedError";
        }
      }
      class a extends Error {
        constructor(e = "Agent store directory is not empty") {
          super(e), this.name = "AgentStoreDirectoryNotEmptyError";
        }
      }
      class c extends Error {
        constructor(e) {
          super(e), this.name = "AgentStoreDirectoryListingError";
        }
      }
      class l extends Error {
        constructor(e) {
          super(e), this.name = "AgentStoreProtocolError";
        }
      }
      function u(e) {
        return e instanceof i;
      }
      function d(e) {
        return e instanceof a;
      }
      var p = r(73024),
        m = r.t(p, 2),
        h = r(76760);
      class f extends Error {
        constructor(e) {
          super(e.message), this.name = "UnsafeAgentStorePathError", this.code = e.code, this.relPath = e.relPath, this.failedPath = e.failedPath;
        }
      }
      const g = new Set(["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"]),
        y = /[<>:"|?*]/;
      function w(e) {
        if ("string" != typeof e || 0 === e.length) throw new f({
          code: "empty_path",
          message: "Agent store relative path must be a non-empty string",
          relPath: e
        });
        if (e.includes("\0")) throw new f({
          code: "invalid_segment",
          message: "Agent store relative path must not contain NUL bytes",
          relPath: e
        });
        if (h.posix.isAbsolute(e) || h.win32.isAbsolute(e)) throw new f({
          code: "invalid_segment",
          message: `Agent store relative path must not be absolute: ${e}`,
          relPath: e
        });
        const t = e.replaceAll("\\", "/").split("/"),
          r = [];
        for (const n of t) if (0 !== n.length && "." !== n) {
          if (".." === n) throw new f({
            code: "invalid_segment",
            message: `Agent store relative path must not contain '..': ${e}`,
            relPath: e
          });
          _({
            segment: n,
            relPath: e
          }), r.push(n);
        }
        if (0 === r.length) throw new f({
          code: "empty_path",
          message: `Agent store relative path resolved to empty: ${e}`,
          relPath: e
        });
        return r.join("/");
      }
      function v(e) {
        if ("string" != typeof e || 0 === e.length) throw new f({
          code: "empty_path",
          message: "Agent store segment name must be a non-empty string",
          relPath: e
        });
        if ("." === e || ".." === e) throw new f({
          code: "invalid_segment",
          message: `Agent store segment name must not be '.' or '..': ${e}`,
          relPath: e
        });
        if (e.includes("/")) throw new f({
          code: "invalid_segment",
          message: `Agent store segment name must not contain '/': ${e}`,
          relPath: e
        });
        if (e.includes("\\")) throw new f({
          code: "invalid_segment",
          message: `Agent store segment name must not contain '\\\\': ${e}`,
          relPath: e
        });
        return _({
          segment: e,
          relPath: e
        }), e;
      }
      function _({
        segment: e,
        relPath: t
      }) {
        if (Buffer.byteLength(e, "utf8") > 255) throw new f({
          code: "invalid_segment",
          message: `Agent store path segment exceeds 255 bytes: ${e}`,
          relPath: t
        });
        for (let r = 0; r < e.length; r++) {
          const n = e.charCodeAt(r);
          if (n < 32 || 127 === n) throw new f({
            code: "invalid_segment",
            message: `Agent store path segment contains control character (0x${n.toString(16)}): ${e}`,
            relPath: t
          });
        }
        const r = e.charAt(e.length - 1);
        if ("." === r || " " === r) throw new f({
          code: "invalid_segment",
          message: `Agent store path segment must not end with '.' or space (Windows trims these): ${e}`,
          relPath: t
        });
        const n = e.toLowerCase().split(".")[0];
        if (void 0 !== n && g.has(n)) throw new f({
          code: "reserved_name",
          message: `Agent store path segment uses a reserved device name: ${e}`,
          relPath: t
        });
      }
      function b(e) {
        for (const t of e.split("/")) if (t.length > 0 && y.test(t)) return !0;
        return !1;
      }
      function S({
        relPath: e,
        platform: t = process.platform
      }) {
        if ("win32" === t && b(e)) throw new f({
          code: "windows_incompatible",
          message: `Agent store path is not materializable on Windows (illegal filename character < > : " | ? *): ${e}`,
          relPath: e
        });
      }
      function k({
        base: e,
        relPath: t
      }) {
        if (!h.isAbsolute(e)) throw new f({
          code: "outside_base",
          message: `Agent store base must be absolute: ${e}`,
          relPath: t
        });
        const r = w(t),
          n = h.resolve(e),
          s = h.resolve(n, r);
        if (!x({
          parent: n,
          candidate: s
        })) throw new f({
          code: "outside_base",
          message: `Agent store relative path resolves outside the base: ${t}`,
          relPath: t,
          failedPath: s
        });
        return s;
      }
      function x({
        parent: e,
        candidate: t
      }) {
        if (t === e) return !0;
        const r = e.endsWith(h.sep) ? e : e + h.sep;
        return t.startsWith(r);
      }
      function E(e, t = {}) {
        const r = t.fs ?? m;
        if (!h.isAbsolute(e)) throw new f({
          code: "outside_base",
          message: `safeWalk base must be absolute: ${e}`,
          failedPath: e
        });
        const n = h.resolve(e);
        N(n, r);
        const s = r.lstatSync(n);
        if (s.isSymbolicLink()) throw new f({
          code: "symlink_refused",
          message: `Refusing to walk symlinked agent store base: ${n}`,
          failedPath: n
        });
        if (!s.isDirectory()) throw new f({
          code: "not_regular_file",
          message: `safeWalk base is not a directory: ${n}`,
          failedPath: n
        });
        const o = {
          files: [],
          refusals: []
        };
        return B({
          fsModule: r,
          absDir: n,
          relDir: "",
          base: n,
          result: o,
          expectedDev: s.dev,
          expectedIno: s.ino
        }), o;
      }
      function I({
        base: e,
        relPath: t,
        fs: r
      }) {
        const n = r ?? m,
          s = k({
            base: e,
            relPath: t
          }),
          o = h.resolve(e);
        N(o, n);
        const i = n.lstatSync(o);
        if (i.isSymbolicLink()) throw new f({
          code: "symlink_refused",
          message: `Refusing to stat under symlinked agent store base: ${o}`,
          failedPath: o
        });
        if (!i.isDirectory()) throw new f({
          code: "not_regular_file",
          message: `Agent store base is not a directory: ${o}`,
          failedPath: o
        });
        const a = w(t),
          c = a.split("/");
        let l = o,
          u = "";
        const d = [];
        for (const e of c.slice(0, -1)) {
          let t;
          l = h.join(l, e), u = 0 === u.length ? e : `${u}/${e}`;
          try {
            t = n.lstatSync(l);
          } catch (e) {
            if (q(e) && "ENOENT" === e.code) return {
              kind: "absent"
            };
            throw e;
          }
          if (t.isSymbolicLink()) return {
            kind: "refused",
            refusal: {
              relPath: u,
              reason: "symlink_refused"
            }
          };
          if (!t.isDirectory()) return {
            kind: "refused",
            refusal: {
              relPath: u,
              reason: "not_regular_file"
            }
          };
          d.push({
            abs: l,
            rel: u,
            dev: t.dev,
            ino: t.ino
          });
        }
        for (const e of d) {
          let t;
          try {
            t = n.lstatSync(e.abs);
          } catch (e) {
            if (q(e) && "ENOENT" === e.code) return {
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
        let p;
        try {
          p = n.lstatSync(s);
        } catch (e) {
          if (q(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        return p.isSymbolicLink() ? {
          kind: "refused",
          refusal: {
            relPath: a,
            reason: "symlink_refused"
          }
        } : p.isFile() ? {
          kind: "file",
          entry: {
            relPath: a,
            absPath: s,
            size: p.size,
            mtimeMs: p.mtimeMs,
            dev: p.dev,
            ino: p.ino
          }
        } : {
          kind: "refused",
          refusal: {
            relPath: a,
            reason: "not_regular_file"
          }
        };
      }
      function T({
        base: e,
        relPath: t,
        fs: r
      }) {
        const n = r ?? m;
        k({
          base: e,
          relPath: t
        });
        const s = h.resolve(e);
        N(s, n);
        const o = n.lstatSync(s);
        if (o.isSymbolicLink()) throw new f({
          code: "symlink_refused",
          message: `Refusing to stat under symlinked agent store base: ${s}`,
          failedPath: s
        });
        if (!o.isDirectory()) throw new f({
          code: "not_regular_file",
          message: `Agent store base is not a directory: ${s}`,
          failedPath: s
        });
        const i = w(t),
          a = i.split("/"),
          c = a[a.length - 1];
        if (void 0 === c) return {
          kind: "refused",
          refusal: {
            relPath: i,
            reason: "not_regular_file"
          }
        };
        let l = s,
          u = "";
        const d = [];
        for (const e of a.slice(0, -1)) {
          let t;
          l = h.join(l, e), u = 0 === u.length ? e : `${u}/${e}`;
          try {
            t = n.lstatSync(l);
          } catch (e) {
            if (q(e) && "ENOENT" === e.code) return {
              kind: "absent"
            };
            throw e;
          }
          if (t.isSymbolicLink()) return {
            kind: "refused",
            refusal: {
              relPath: u,
              reason: "symlink_refused"
            }
          };
          if (!t.isDirectory()) return {
            kind: "refused",
            refusal: {
              relPath: u,
              reason: "not_regular_file"
            }
          };
          d.push({
            abs: l,
            rel: u,
            dev: t.dev,
            ino: t.ino
          });
        }
        for (const e of d) {
          let t;
          try {
            t = n.lstatSync(e.abs);
          } catch (e) {
            if (q(e) && "ENOENT" === e.code) return {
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
        const p = d[d.length - 1];
        if (void 0 !== p) {
          let e;
          try {
            e = n.lstatSync(p.abs);
          } catch (e) {
            if (q(e) && "ENOENT" === e.code) return {
              kind: "absent"
            };
            throw e;
          }
          if (e.isSymbolicLink() || !e.isDirectory() || e.dev !== p.dev || e.ino !== p.ino) return {
            kind: "refused",
            refusal: {
              relPath: p.rel,
              reason: e.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
            }
          };
        }
        const g = h.join(l, c);
        if (!x({
          parent: s,
          candidate: g
        })) return {
          kind: "refused",
          refusal: {
            relPath: i,
            reason: "not_regular_file"
          }
        };
        let y;
        try {
          y = n.lstatSync(g);
        } catch (e) {
          if (q(e) && "ENOENT" === e.code) return {
            kind: "absent"
          };
          throw e;
        }
        return y.isSymbolicLink() ? {
          kind: "refused",
          refusal: {
            relPath: i,
            reason: "symlink_refused"
          }
        } : y.isDirectory() ? {
          kind: "directory",
          absPath: g
        } : {
          kind: "refused",
          refusal: {
            relPath: i,
            reason: "not_regular_file"
          }
        };
      }
      function C(e) {
        let t = e.dirRelPath,
          r = 0;
        for (; void 0 !== t && "" !== t;) {
          let n;
          try {
            n = T({
              base: e.base,
              relPath: t
            });
          } catch {
            return {
              removedCount: r
            };
          }
          if ("refused" === n.kind) return {
            removedCount: r
          };
          try {
            if ("absent" === n.kind) t === e.dirRelPath && (r += 1);else {
              if (!P({
                base: e.base,
                relPath: t,
                recursive: t === e.dirRelPath
              })) return {
                removedCount: r
              };
              r += 1;
            }
          } catch (e) {
            if (!q(e)) return {
              removedCount: r
            };
            if ("ENOTEMPTY" === e.code) return {
              removedCount: r
            };
            if ("ENOENT" !== e.code) return {
              removedCount: r
            };
          }
          if ("" === t) return {
            removedCount: r
          };
          const s = t.lastIndexOf("/");
          t = s < 0 ? "" : t.slice(0, s);
        }
        return {
          removedCount: r
        };
      }
      function P(e) {
        const t = h.resolve(e.base),
          r = w(e.relPath);
        k({
          base: e.base,
          relPath: r
        });
        const n = !1 !== e.recursive,
          s = r.split("/").filter(e => e.length > 0);
        return 0 !== s.length && ("linux" === process.platform ? function (e) {
          const t = A();
          let r;
          try {
            r = p.openSync(e.resolvedBase, t);
          } catch {
            return !1;
          }
          const n = [r];
          try {
            for (const r of e.segments.slice(0, -1)) {
              const e = n[n.length - 1];
              if (void 0 === e) return !1;
              let s;
              try {
                s = p.openSync(M(e, r), t);
              } catch {
                return !1;
              }
              n.push(s);
            }
            const r = n[n.length - 1],
              s = e.segments[e.segments.length - 1];
            return void 0 !== r && void 0 !== s && J({
              parentFd: r,
              name: s,
              recursive: e.recursive
            });
          } finally {
            for (const e of n.reverse()) try {
              p.closeSync(e);
            } catch {}
          }
        }({
          resolvedBase: t,
          segments: s,
          recursive: n
        }) : O({
          resolvedBase: t,
          relPath: r,
          recursive: n
        }));
      }
      function A() {
        const e = p.constants;
        let t = e.O_RDONLY ?? 0;
        return "number" == typeof e.O_DIRECTORY && (t |= e.O_DIRECTORY), "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
      }
      function R(e) {
        return `/proc/self/fd/${e}`;
      }
      function M(e, t) {
        return `${R(e)}/${t}`;
      }
      function J(e) {
        const t = A();
        let r;
        try {
          r = p.openSync(M(e.parentFd, e.name), t);
        } catch (e) {
          return q(e) && "ENOENT" === e.code;
        }
        try {
          if (e.recursive) {
            let e;
            try {
              e = p.readdirSync(R(r), {
                withFileTypes: !0
              });
            } catch {
              return !1;
            }
            for (const t of e) {
              if (t.isSymbolicLink() || !t.isDirectory()) return !1;
              if (!J({
                parentFd: r,
                name: t.name,
                recursive: !0
              })) return !1;
            }
          }
        } finally {
          try {
            p.closeSync(r);
          } catch {}
        }
        try {
          return p.rmdirSync(M(e.parentFd, e.name)), !0;
        } catch (e) {
          return q(e) && "ENOENT" === e.code;
        }
      }
      function O(e) {
        const t = T({
          base: e.resolvedBase,
          relPath: e.relPath
        });
        if ("absent" === t.kind) return !0;
        if ("directory" !== t.kind) return !1;
        if (e.recursive) {
          let r;
          try {
            r = p.readdirSync(t.absPath, {
              withFileTypes: !0
            });
          } catch {
            return !1;
          }
          const n = T({
            base: e.resolvedBase,
            relPath: e.relPath
          });
          if ("directory" !== n.kind || n.absPath !== t.absPath) return !1;
          for (const t of r) {
            if (t.isSymbolicLink() || !t.isDirectory()) return !1;
            const r = "" === e.relPath ? t.name : `${e.relPath}/${t.name}`;
            if (!O({
              resolvedBase: e.resolvedBase,
              relPath: r,
              recursive: !0
            })) return !1;
          }
        }
        const r = e.relPath.lastIndexOf("/"),
          n = -1 === r ? "" : e.relPath.slice(0, r),
          s = -1 === r ? e.relPath : e.relPath.slice(r + 1);
        let o = e.resolvedBase;
        if (n.length > 0) {
          const t = T({
            base: e.resolvedBase,
            relPath: n
          });
          if ("directory" !== t.kind) return !1;
          o = t.absPath;
        } else try {
          const t = p.lstatSync(e.resolvedBase);
          if (t.isSymbolicLink() || !t.isDirectory()) return !1;
        } catch {
          return !1;
        }
        try {
          return p.rmdirSync(h.join(o, s)), !0;
        } catch (e) {
          return q(e) && "ENOENT" === e.code;
        }
      }