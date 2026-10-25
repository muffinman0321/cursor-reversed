class Dge {
      constructor(e, a, n, t, s) {
        this.snapshotManager = e, this.codebaseRegistrationService = a, this.codebaseProtectionPolicyService = n, this.snapshotsBaseDir = t, this.nextRunAt = new Map(), this.failureCount = new Map(), this.idleCount = new Map(), this.permanentErrors = new Set(), this.globalPauseUntil = 0, this.globalNetFailures = 0, this.singleFlight = new q_e(), this.disposables = [], this.isDisposed = !1, this.hadCreds = !1, this.currentAuthToken = s.get(), this.disposables.push(s.subscribe(() => {
          const e = s.get();
          e !== this.currentAuthToken && (this.currentAuthToken = e, this.session?.setAuthToken(e), this.forceScheduleNow());
        })), this.hadCreds = Fge(), this.disposables.push(aa.cursor.onDidChangeCursorCreds(e => {
          if (void 0 !== this.session && e.backendUrl !== this.sessionBackendUrl) {
            try {
              this.session.dispose();
            } catch (e) {
              const {
                message: a
              } = Lge(e);
              Pge.warn(`session.dispose on creds change failed: ${a}`);
            }
            this.session = void 0, this.sessionBackendUrl = void 0, this.forceScheduleNow();
          }
          const a = Fge();
          !this.hadCreds && a && this.forceScheduleNow(), this.hadCreds = a;
        }));
        const o = Date.now() + 3e5;
        for (const e of this.gitCodebases()) this.nextRunAt.set(e.codebaseUuid, o);
        this.scheduleWake(), Pge.info("GitHistoryUploader started; first sweep in 300000ms");
      }
      async runOnce() {
        if (this.isDisposed) return;
        const e = Date.now();
        for (const a of this.gitCodebases()) {
          const n = a.codebaseUuid;
          this.permanentErrors.has(n) || this.nextRunAt.set(n, e);
        }
        await this.processDue();
      }
      *gitCodebases() {
        for (const e of this.snapshotManager.getCodebases()) Uge(e.kind) && (yield e);
      }
      effectiveNextRunAt(e) {
        return Math.max(this.nextRunAt.get(e) ?? 0, this.globalPauseUntil);
      }
      scheduleWake() {
        if (this.isDisposed) return;
        let e = Date.now() + 3e4;
        for (const a of this.gitCodebases()) {
          const n = a.codebaseUuid;
          if (this.permanentErrors.has(n)) continue;
          const t = this.effectiveNextRunAt(n);
          t < e && (e = t);
        }
        clearTimeout(this.wakeTimer), this.wakeTimer = void 0;
        const a = Math.max(0, e - Date.now());
        this.wakeTimer = setTimeout(() => {
          this.wakeTimer = void 0, this.processDue();
        }, a);
      }
      forceScheduleNow() {
        if (this.isDisposed) return;
        const e = Date.now();
        for (const a of this.gitCodebases()) {
          const n = a.codebaseUuid;
          this.permanentErrors.has(n) || this.nextRunAt.set(n, e);
        }
        this.scheduleWake();
      }
      dropCodebaseState(e) {
        this.nextRunAt.delete(e), this.failureCount.delete(e), this.idleCount.delete(e), this.permanentErrors.delete(e);
      }
      discoverCodebases() {
        if (this.isDisposed) return;
        const e = new Set();
        for (const a of this.gitCodebases()) {
          const n = a.codebaseUuid;
          e.add(n), this.permanentErrors.has(n) || this.nextRunAt.has(n) || this.nextRunAt.set(n, Date.now());
        }
        for (const a of [...this.nextRunAt.keys()]) e.has(a) || (this.dropCodebaseState(a), this.codebaseRegistrationService.forget(a));
      }
      processDue() {
        return this.isDisposed ? Promise.resolve() : this.singleFlight.queue(() => this.processDueInternal()).catch(e => {
          const {
            message: a,
            stack: n
          } = Lge(e);
          Pge.error(`processDue failed: ${a}`, n);
        });
      }
      async processDueInternal() {
        if (this.isDisposed) return;
        if (this.discoverCodebases(), Date.now() < this.globalPauseUntil) return Pge.debug(`processDue: globally paused for ${Math.round((this.globalPauseUntil - Date.now()) / 1e3)}s; skipping sweep`), void this.scheduleWake();
        const e = aa.cursor.getCursorCreds();
        if (!e) return Pge.debug("processDue: cursor creds not yet available"), this.globalPauseUntil = Math.max(this.globalPauseUntil, Date.now() + 3e4), void this.scheduleWake();
        const a = function () {
            const e = new Headers();
            aa.cursor.getAllRequestHeadersExceptAccessToken({
              req: {
                header: e
              },
              backupRequestId: (0, Zre.randomUUID)()
            });
            const a = {};
            return e.forEach((e, n) => {
              a[n] = e;
            }), delete a["x-request-id"], delete a["x-amzn-trace-id"], a;
          }(),
          n = this.ensureSession(e.backendUrl, this.currentAuthToken, a);
        if (void 0 === n) return this.globalPauseUntil = Math.max(this.globalPauseUntil, Date.now() + 3e4), void this.scheduleWake();
        for (const e of this.gitCodebases()) {
          if (this.session !== n) break;
          const a = e.codebaseUuid;
          if (this.permanentErrors.has(a)) continue;
          if (Date.now() < this.effectiveNextRunAt(a)) continue;
          if (!(await this.codebaseProtectionPolicyService.shouldAdmit(e, {
            subsystem: "git_history",
            stage: "final"
          }))) {
            this.nextRunAt.set(a, Date.now() + 3e5);
            continue;
          }
          const t = await this.codebaseRegistrationService.ensureCodebaseRegistered(e);
          if ("registered" !== t.type) {
            this.recordCycleResult(a, {
              outcome: {
                kind: "error",
                message: `registration: ${t.message}`
              },
              wallTimeMs: 0
            });
            continue;
          }
          const {
            outcome: s,
            wallTimeMs: o
          } = await this.runCycleAndMeasure(n, e);
          if (this.session !== n) break;
          this.recordCycleResult(a, {
            outcome: s,
            wallTimeMs: o
          });
        }
        this.scheduleWake();
      }
      async runCycleAndMeasure(e, a) {
        const n = Date.now();
        try {
          return {
            outcome: {
              kind: "cycle",
              outcome: await e.runCycle(a.codebaseUuid, a.path)
            },
            wallTimeMs: Date.now() - n
          };
        } catch (e) {
          const {
            message: t,
            stack: s
          } = Lge(e);
          return Pge.error(`runCycle threw for ${a.codebaseUuid}: ${t}`, s), {
            outcome: {
              kind: "error",
              message: t
            },
            wallTimeMs: Date.now() - n
          };
        }
      }
      recordCycleResult(e, a) {
        if (!this.snapshotManager.hasCodebase(e)) return;
        const n = {
            failureCount: this.failureCount.get(e) ?? 0,
            idleCount: this.idleCount.get(e) ?? 0,
            globalNetFailures: this.globalNetFailures
          },
          t = Oge({
            outcome: a.outcome,
            wallTimeMs: a.wallTimeMs,
            state: n
          });
        xge(this.failureCount, e, t.state.failureCount), xge(this.idleCount, e, t.state.idleCount), this.globalNetFailures = t.state.globalNetFailures, t.shouldForget && this.codebaseRegistrationService.forget(e), void 0 !== t.permanentErrorCode && (this.permanentErrors.add(e), Pge.warn(`Codebase ${e} quarantined (permanent error: ${t.permanentErrorCode})`)), void 0 !== t.globalPauseDelayMs && (this.globalPauseUntil = Math.max(this.globalPauseUntil, Date.now() + t.globalPauseDelayMs), Pge.info(`Global wait_for_better_network: paused for ${Math.round(t.globalPauseDelayMs / 1e3)}s (codebase ${e})`)), this.nextRunAt.set(e, Date.now() + t.delayMs), function (e, a) {
          if (aa.cursor.metricsIncrement({
            stat: "codebase_snapshot.client.history.scheduler.decisions",
            value: 1,
            tags: sue({
              reason: e
            })
          }), "permanent" === e) return;
          aa.cursor.metricsDistribution({
            stat: "codebase_snapshot.client.history.scheduler.delay_ms",
            value: a,
            tags: sue({
              reason: e
            })
          });
        }(t.reason, t.delayMs), Pge.info(`Codebase ${e}: outcome=${function (e) {
          if ("error" === e.kind) return "napi_error";
          const a = e.outcome;
          switch (a.kind) {
            case o.CycleOutcomeKind.Success:
              return a.hasPending ? "success(hasPending)" : "success(drained)";
            case o.CycleOutcomeKind.Failed:
              return `failed[${a.error?.code ?? "unknown"}]`;
            default:
              return a.kind;
          }
        }(a.outcome)} wallTime=${a.wallTimeMs}ms next=${function (e) {
          if (!Number.isFinite(e)) return "permanent";
          if (e < 1e3) return `${e}ms`;
          return `${Math.round(e / 1e3)}s`;
        }(t.delayMs)} reason=${t.reason}`);
      }
      ensureSession(e, a, n) {
        if (void 0 === this.session) {
          try {
            this.session = new o.GitHistorySession({
              snapshotsBaseDir: this.snapshotsBaseDir,
              rpcBaseUrl: e,
              authToken: a,
              requestHeaders: n
            }), this.sessionBackendUrl = e;
          } catch (e) {
            const {
              message: a,
              stack: n
            } = Lge(e);
            return void Pge.error(`Failed to construct GitHistorySession: ${a}`, n);
          }
          return this.session;
        }
        try {
          this.session.setRequestHeaders(n);
        } catch (e) {
          const {
            message: a
          } = Lge(e);
          Pge.warn(`setRequestHeaders failed: ${a}`);
        }
        return this.session;
      }
      dispose() {
        if (!this.isDisposed) {
          if (this.isDisposed = !0, clearTimeout(this.wakeTimer), this.wakeTimer = void 0, void 0 !== this.session) try {
            this.session.dispose();
          } catch (e) {
            const {
              message: a
            } = Lge(e);
            Pge.warn(`GitHistorySession.dispose failed: ${a}`);
          } finally {
            this.session = void 0, this.sessionBackendUrl = void 0;
          }
          this.nextRunAt.clear(), this.failureCount.clear(), this.idleCount.clear(), this.permanentErrors.clear(), this.globalPauseUntil = 0, this.globalNetFailures = 0;
          for (const e of this.disposables) e.dispose();
          this.disposables.length = 0, Pge.info("GitHistoryUploader disposed");
        }
      }
    }
    function Uge(e) {
      switch (e) {
        case kTe.GIT_MAIN_WORKTREE_ROOT:
          return !0;
        case kTe.GIT_LINKED_WORKTREE_ROOT:
        case kTe.UNSPECIFIED:
        case kTe.PLAIN_DIRECTORY:
        case kTe.DOT_CURSOR:
        case kTe.DOT_CLAUDE:
        case kTe.DOT_CODEX:
        case kTe.DOT_AGENTS:
        case kTe.WORKSPACE_ROOT:
        case kTe.HOME_DIRECTORY:
          return !1;
        default:
          return e;
      }
    }
    function Fge() {
      return void 0 !== aa.cursor.getCursorCreds();
    }
    function Lge(e) {
      return e instanceof Error ? {
        message: e.message,
        stack: e.stack
      } : {
        message: String(e)
      };
    }
    function xge(e, a, n) {
      0 === n ? e.delete(a) : e.set(a, n);
    }
    const Gge = Vn.scoped("PackfileService"),
      Bge = 67108864;
    class qge {
      constructor(e) {
        this.grpcClient = e;
      }
      async uploadPackfile(e, a) {
        const {
          packId: n,
          contentSha256: t,
          sizeBytes: s,
          path: o
        } = a;
        if (!Number.isSafeInteger(s) || s < 0) return {
          type: "error",
          message: `Invalid packfile sizeBytes: ${s}`
        };
        Gge.info(`uploadPackfile: Starting - packId=${n.substring(0, 16)}..., size=${s} bytes, codebase=${e}`);
        try {
          let a;
          try {
            a = await this.grpcClient.createPackfileUpload(e, {
              packId: n,
              contentSha256: t,
              sizeBytes: BigInt(s)
            });
          } catch (e) {
            return this.classifyRpcError({
              error: e,
              packId: n,
              timeoutMs: 3e4,
              rpcMethod: "createPackfileUpload"
            });
          }
          if (Gge.info(`uploadPackfile: createPackfileUpload returned type=${a.type}`), "alreadyUploaded" === a.type) return Gge.info("uploadPackfile: Packfile already exists on server, skipping upload"), {
            type: "alreadyExists"
          };
          if ("permissionDenied" === a.type) return {
            type: "permissionDenied",
            message: "Permission denied creating upload"
          };
          if ("rateLimited" === a.type) return {
            type: "rateLimited",
            retryAfterMs: a.retryAfterMs
          };
          if ("conflict" === a.type) return Gge.warn(`Upload conflict for pack ${n.substring(0, 16)}`), {
            type: "error",
            message: "Upload exists with different metadata (conflict)"
          };
          if ("failedPrecondition" === a.type) return Gge.warn(`Upload precondition failed for pack ${n.substring(0, 16)}: ${a.message}`), {
            type: "error",
            message: `Upload precondition: ${a.message}`
          };
          Gge.info(`uploadPackfile: Using directChunked method, uploadUuid=${a.uploadUuid}`);
          const r = await this.uploadViaChunksFromDisk({
            codebaseUuid: e,
            uploadUuid: a.uploadUuid,
            packfilePath: o,
            totalSize: s,
            chunkSize: a.chunkSizeBytes
          });
          if (null !== r) return r;
          const i = await this.completeUpload({
            codebaseUuid: e,
            uploadUuid: a.uploadUuid
          });
          return null !== i ? i : (Gge.info(`uploadPackfile: SUCCESS - packId=${n.substring(0, 16)}..., size=${s} bytes`), {
            type: "success"
          });
        } catch (e) {
          const a = e instanceof Error ? e.message : String(e),
            t = e instanceof Error ? e.stack : void 0;
          return Gge.error(`uploadPackfile: EXCEPTION - ${a}`, {
            stack: t
          }), this.classifyUnexpectedError(n, e);
        }
      }
      async uploadViaChunksFromDisk(e) {
        const {
          codebaseUuid: a,
          uploadUuid: n,
          packfilePath: t,
          totalSize: s,
          chunkSize: o
        } = e;
        if (!Number.isFinite(o) || o <= 0) return {
          type: "error",
          message: `Invalid server-provided chunk size: ${o}`
        };
        if (o > Bge) return {
          type: "error",
          message: `Server-provided chunk size ${o} exceeds max 67108864`
        };
        const r = Math.ceil(s / o);
        Gge.debug(`Uploading ${r} chunks of ${o} bytes each from ${t}`);
        const i = await (0, Nle.open)(t, "r");
        try {
          for (let e = 0; e < r; e++) {
            const t = e * o,
              m = Math.min(t + o, s) - t,
              d = new Uint8Array(m),
              {
                bytesRead: l
              } = await i.read(d, 0, m, t);
            if (l !== m) return {
              type: "error",
              message: `Short read at offset ${t}: expected ${m} bytes, got ${l}`
            };
            let p;
            try {
              p = await this.grpcClient.uploadPackfileChunk(a, n, e, d);
            } catch (e) {
              return this.classifyRpcError({
                error: e,
                packId: n,
                timeoutMs: 6e5,
                rpcMethod: "uploadPackfileChunk"
              });
            }
            if ("success" !== p.type) switch (p.type) {
              case "notFound":
                return {
                  type: "error",
                  message: `Upload ${n} not found during chunk upload (expired?)`
                };
              case "failedPrecondition":
                return {
                  type: "error",
                  message: `Chunk upload failed: ${p.message}`
                };
              case "permissionDenied":
                return {
                  type: "permissionDenied",
                  message: "Permission denied during chunk upload"
                };
              default:
                {
                  const e = p;
                  return {
                    type: "error",
                    message: `Unknown chunk result: ${JSON.stringify(e)}`
                  };
                }
            }
            Gge.info(`uploadPackfileChunk: ${e + 1}/${r}`, {
              subsystem: "snapshot",
              uploadUuid: n,
              chunkIndex: e,
              chunkBytes: m,
              totalBytes: s
            });
          }
        } finally {
          await i.close();
        }
        return null;
      }
      async completeUpload(e) {
        const {
          codebaseUuid: a,
          uploadUuid: n
        } = e;
        let t;
        try {
          t = await this.grpcClient.completePackfileUpload(a, n, {
            completion: {
              case: "directChunkedUpload",
              value: {}
            }
          });
        } catch (e) {
          return this.classifyRpcError({
            error: e,
            packId: n,
            timeoutMs: 6e4,
            rpcMethod: "completePackfileUpload"
          });
        }
        if ("success" === t.type) return Gge.debug(`Completed packfile upload ${n}`), null;
        switch (t.type) {
          case "notFound":
            return {
              type: "error",
              message: `Upload ${n} not found during completion (expired?)`
            };
          case "failedPrecondition":
            return {
              type: "error",
              message: `Upload completion failed: ${t.message}`
            };
          case "permissionDenied":
            return {
              type: "permissionDenied",
              message: "Permission denied completing upload"
            };
          default:
            {
              const e = t;
              return {
                type: "error",
                message: `Unknown complete result: ${JSON.stringify(e)}`
              };
            }
        }
      }
      classifyUnexpectedError(e, a) {
        if (a instanceof oa && a.code === na.Unauthenticated) return Gge.warn(`Upload unauthenticated for pack ${e.substring(0, 16)}: ${a.rawMessage}`), {
          type: "unauthenticated",
          message: a.rawMessage
        };
        const n = a instanceof Error ? a.message : String(a);
        return Gge.error(`Upload failed for pack ${e.substring(0, 16)}: ${n}`), {
          type: "error",
          message: n
        };
      }
      classifyRpcError(e) {
        const {
          error: a,
          packId: n,
          timeoutMs: t,
          rpcMethod: s
        } = e;
        if (a instanceof oa) {
          if (a.code === na.DeadlineExceeded) return function (e, a, n) {
            if (!Number.isFinite(a)) return;
            aa.cursor.metricsIncrement({
              stat: e,
              value: a,
              tags: sue(n)
            });
          }("codebase_snapshot.client.upload.timeout_count", 1, {
            subsystem: "snapshot",
            rpc_method: s
          }), Gge.warn(`${s} timed out after ${t}ms`, {
            subsystem: "snapshot",
            uploadPackId: n,
            timeoutMs: t
          }), {
            type: "error",
            message: `Upload timed out after ${t}ms`
          };
          if (a.code === na.Canceled) return Gge.info(`${s} cancelled`, {
            subsystem: "snapshot",
            uploadPackId: n
          }), {
            type: "error",
            message: "Upload cancelled"
          };
        }
        return this.classifyUnexpectedError(n, a);
      }
    }
    const Vge = Vn.scoped("SnapshotUploader"),
      Wge = 3e5,
      Hge = {
        initialMs: 1e4,
        maxMs: 3e5,
        multiplier: 2
      };
    class $ge {
      constructor(e, a, n, t) {
        this.snapshotManager = e, this.packfileService = a, this.codebaseRegistrationService = n, this.codebaseProtectionPolicyService = t, this.isDisposed = !1, this.throttler = new q_e(), this.backoffState = new Map(), this.policyBlockedCodebaseIds = new Set(), this.periodicRunner = new V_e({
          intervalMs: Wge,
          initialDelayMs: 3e4,
          callback: () => this.runOnce(),
          onError: e => {
            const {
              message: a,
              stack: n
            } = Kge(e);
            Vge.error(`Scheduler: unexpected error in runOnce: ${a}`, n);
          }
        });
      }
      start() {
        this.isDisposed || (this.periodicRunner.start(), Vge.info("SnapshotUploader started with interval 300000ms"));
      }
      stop() {
        this.periodicRunner.stop(), Vge.info("SnapshotUploader stopped");
      }
      runOnce() {
        return this.isDisposed ? Promise.resolve() : this.throttler.queue(() => this.processAllCodebases());
      }
      async processAllCodebases() {
        if (this.isDisposed) return;
        const e = [...this.snapshotManager.getCodebases()];
        Vge.debug(`SnapshotUploader.processAllCodebases: START - ${e.length} codebases`), this.pruneStaleState(e);
        for (const a of e) try {
          await this.processCodebase(a);
        } catch (e) {
          const {
            message: n,
            stack: t
          } = Kge(e);
          Vge.error(`SnapshotUploader: processCodebase failed for ${a.codebaseUuid}: ${n}`, t), this.applyBackoff(a.codebaseUuid, `unexpected: ${n}`);
        }
        Vge.debug("SnapshotUploader.processAllCodebases: END");
      }
      pruneStaleState(e) {
        const a = new Set(e.map(e => e.codebaseUuid));
        for (const e of this.backoffState.keys()) a.has(e) || (this.backoffState.delete(e), Vge.debug(`Pruned stale backoff state for removed codebase ${e}`));
        for (const e of this.policyBlockedCodebaseIds) a.has(e) || this.policyBlockedCodebaseIds.delete(e);
        this.codebaseRegistrationService.prune(e);
      }
      async processCodebase(e) {
        const {
          codebaseUuid: a
        } = e;
        Vge.debug(`processCodebase: ${a} at ${e.path}`);
        const n = this.getBackoffWaitTime(a);
        if (n > 0) return void Vge.debug(`Codebase ${a} in backoff, waiting ${Math.round(n / 1e3)}s`);
        const t = this.policyBlockedCodebaseIds.has(a);
        if (!(await this.codebaseProtectionPolicyService.shouldAdmit(e, {
          subsystem: "snapshot",
          stage: "preflight"
        }))) return this.policyBlockedCodebaseIds.add(a), void Vge.info(`Codebase telemetry policy ${t ? "still " : ""}blocks snapshot upload for ${a}`);
        this.policyBlockedCodebaseIds.delete(a);
        const s = await this.snapshotManager.generatePackfile(a);
        if (s) try {
          if (0 === s.commits.length) return void Vge.warn(`processCodebase: packfile for ${a} has 0 commits, skipping`);
          if (!(await this.codebaseProtectionPolicyService.shouldAdmit(e, {
            subsystem: "snapshot",
            stage: "final"
          }))) return this.policyBlockedCodebaseIds.add(a), void Vge.info(`Codebase telemetry policy blocked snapshot upload for ${a}`);
          const n = await this.codebaseRegistrationService.ensureCodebaseRegistered(e);
          if ("registered" !== n.type) return this.applyBackoff(a, `registration: ${n.message}`), void Vge.warn(`Codebase ${a} not registered, skipping upload`);
          n.fromCache || this.clearBackoff(a), Vge.info(`Processing ${s.commits.length} pending commits for ${a} [${s.baseCommit ?? "null"}..${s.tipCommit}]`);
          const t = await this.packfileService.uploadPackfile(a, s);
          switch (t.type) {
            case "permissionDenied":
              return this.codebaseRegistrationService.forget(a), this.applyBackoff(a, `permissionDenied: ${t.message}`), void Vge.warn(`Permission denied for ${a}, will re-register after backoff`);
            case "error":
              return void this.applyBackoff(a, t.message);
            case "rateLimited":
              {
                const e = this.backoffState.get(a),
                  n = (e?.consecutiveFailures ?? 0) + 1,
                  s = H_e(n, Hge),
                  o = t.retryAfterMs > 0 ? t.retryAfterMs : Math.max(s, 3e4);
                return this.backoffState.set(a, {
                  consecutiveFailures: n,
                  nextRetryAt: Date.now() + o,
                  lastError: `Rate limited (effective delay: ${o}ms)`
                }), void Vge.info(`Rate limited for ${a}, waiting ${o}ms (server: ${t.retryAfterMs}ms, local: ${s}ms, attempt ${n})`);
              }
            case "unauthenticated":
              return Vge.error(`Upload failed (unauthenticated): ${t.message}`), void this.applyBackoff(a, `unauthenticated: ${t.message}`);
            case "success":
            case "alreadyExists":
              break;
            default:
              {
                const e = t;
                return Vge.error(`Unknown upload result type: ${JSON.stringify(e)}`), void this.applyBackoff(a, "unknown upload result");
              }
          }
          const o = await this.snapshotManager.markRegistered(a, s.tipCommit);
          "advanced" === o || "already_at_or_past" === o ? (Vge.info(`processCodebase: marked ${s.tipCommit} as registered (${o}) for ${a}`), this.clearBackoff(a)) : (Vge.error(`processCodebase: markRegistered returned ${o} for ${s.tipCommit} — pointer not advanced`), this.applyBackoff(a, `markRegistered: ${o}`));
        } finally {
          try {
            await this.snapshotManager.cleanupPackfile(a, s.path);
          } catch (e) {
            const n = e instanceof Error ? e.message : String(e);
            Vge.warn(`processCodebase: cleanupPackfile failed for ${a}: ${n}`);
          }
        } else Vge.debug(`processCodebase: no pending commits for ${a}, skipping`);
      }
      getBackoffWaitTime(e) {
        const a = this.backoffState.get(e);
        if (!a) return 0;
        const n = a.nextRetryAt - Date.now();
        return Math.max(0, n);
      }
      applyBackoff(e, a) {
        const n = this.backoffState.get(e),
          t = (n?.consecutiveFailures ?? 0) + 1,
          s = H_e(t, Hge);
        this.backoffState.set(e, {
          consecutiveFailures: t,
          nextRetryAt: Date.now() + s,
          lastError: a
        }), Vge.info(`Applied backoff for ${e}: ${s}ms (attempt ${t}, error: ${a})`);
      }
      clearBackoff(e) {
        this.backoffState.has(e) && (Vge.debug(`Cleared backoff for ${e}`), this.backoffState.delete(e));
      }
      dispose() {
        this.isDisposed || (this.isDisposed = !0, this.periodicRunner.dispose());
      }
    }
    function Kge(e) {
      return e instanceof Error ? {
        message: e.message,
        stack: e.stack
      } : {
        message: String(e)
      };
    }
    const jge = Vn.scoped("StateStore");
    class Yge {
      constructor(e) {
        this.memento = e.memento, this.prefix = e.prefix, this.toEntity = e.toEntity, this.fromEntity = e.fromEntity;
      }
      get(e) {
        const a = this.memento.get(this.prefix + e);
        return void 0 !== a ? this.toEntity(e, a) : void 0;
      }
      async set(e) {
        const [a, n] = this.fromEntity(e);
        await this.memento.update(this.prefix + a, n);
      }
      async delete(e) {
        await this.memento.update(this.prefix + e, void 0);
      }
      keys() {
        return this.memento.keys().filter(e => e.startsWith(this.prefix)).map(e => e.slice(this.prefix.length));
      }
      entities() {
        return this.keys().map(e => this.get(e)).filter(e => void 0 !== e);
      }
    }
    class Jge {
      constructor(e) {
        this.memento = e.workspaceState, this.codebases = new Yge({
          memento: this.memento,
          prefix: "codebaseTelemetry:codebases:",
          toEntity: (e, a) => ({
            ...a,
            codebaseUuid: e
          }),
          fromEntity: ({
            codebaseUuid: e,
            ...a
          }) => [e, a]
        });
      }
      async getOrCreateCodebase(e) {
        const {
            authId: a,
            path: n,
            kind: t,
            environment: s
          } = e,
          o = this.codebases.entities().find(e => {
            return e.authId === a && e.path === n && ((s = e.kind) === (o = t) || fTe(s) && fTe(o));
            var s, o;
          });
        if (void 0 !== o) {
          if (void 0 === s || s === o.environment) return o;
          if (void 0 !== o.environment) throw new Error("Codebase environment conflicts with persisted metadata");
          const e = {
            ...o,
            environment: s
          };
          return await this.codebases.set(e), e;
        }
        const r = {
          codebaseUuid: Ble(),
          authId: a,
          path: n,
          kind: t,
          ...(void 0 === s ? {} : {
            environment: s
          })
        };
        return await this.codebases.set(r), r;
      }
      async deleteCodebase(e) {
        await this.codebases.delete(e);
      }
      async deleteLegacyCodebases(e) {
        for (const a of this.codebases.keys()) {
          const n = this.codebases.get(a);
          if (void 0 === n || void 0 === n.authId) try {
            const n = Ile.join(e, "codebases", a);
            await Nle.rm(n, {
              recursive: !0,
              force: !0
            }), jge.info(`Deleted shadow repo directory ${n}`), await this.codebases.delete(a), jge.info(`Deleted legacy codebase ${a}`);
          } catch (e) {
            jge.warn(`Failed to clean up legacy codebase ${a}`, e);
          }
        }
      }
    }
    const zge = Vn.scoped("CodebaseTelemetryAdapter");