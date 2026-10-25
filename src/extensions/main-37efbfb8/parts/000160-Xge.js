class Xge {
      constructor(e, a, n, t, s, o, r, i) {
        this.snapshotsBaseDir = e, this.stateStore = a, this.snapshotClient = n, this.watcherService = s, this.environment = o, this.isWithinStorageBudget = !1, this.desiredCodebases = [], this.reconciliationCoalescer = new b_e(), this.disposables = new e_e(), this.isDisposed = !1, this.authId = r.authId, this.authToken = r.authToken, [this.stateSender, this.state] = a_e({
          initialValue: {
            trackedCodebases: [],
            isWithinStorageBudget: !1
          },
          onSubscriberError: e => {
            zge.error("Codebase Telemetry adapter state subscriber failed", e);
          }
        }), this.snapshotManager = new wge(this.snapshotClient), this.packfileService = new qge(t), this.codebaseRegistrationService = new Q_e(t), this.codebaseProtectionPolicyService = new z_e({
          checkTelemetryPolicy: e => i.checkCodebaseTelemetryPolicy(e),
          invalidatePolicyCache: () => i.invalidatePolicyCache()
        }), this.uploadScheduler = new $ge(this.snapshotManager, this.packfileService, this.codebaseRegistrationService, this.codebaseProtectionPolicyService), this.agentDotDirWatchers = new j_e(this.watcherService, this), this.reconciliationRunner = new V_e({
          intervalMs: 3e5,
          callback: () => this.reconcileDesiredCodebases(),
          onError: e => zge.error("Periodic desired codebase reconciliation failed", e)
        }), this.disposables.add(this.stateSender), this.disposables.add(t), this.disposables.add(this.codebaseRegistrationService), this.disposables.add(this.uploadScheduler), this.disposables.add(this.agentDotDirWatchers), this.disposables.add(this.reconciliationRunner);
      }
      static async create({
        context: e,
        watcherService: a,
        snapshotsBaseDir: n,
        environment: t,
        credentials: s,
        signal: r,
        codebaseProtectionReporterService: i
      }) {
        r.throwIfAborted();
        const m = new Jge(e),
          d = new o.CodebaseSnapshotClient({
            snapshotsBaseDir: n,
            otlpConfig: Qge()
          }, {
            info: (e, a) => Vn.info(`[CodebaseSnapshot (Rust)] ${a}`),
            error: (e, a) => Vn.error(`[CodebaseSnapshot (Rust)] ${a}`),
            trace: (e, a) => Vn.trace(`[CodebaseSnapshot (Rust)] ${a}`),
            metrics: (e, a) => {
              try {
                !function (e) {
                  const a = e.type,
                    n = e.name,
                    t = e.value,
                    s = e.tags;
                  if ("string" != typeof n || !n.startsWith("codebase_snapshot.client.")) return;
                  if ("number" != typeof t || !Number.isFinite(t)) return;
                  const o = sue();
                  if (s && "object" == typeof s && !Array.isArray(s)) for (const [e, a] of Object.entries(s)) "string" == typeof a && (o[e] = a);
                  switch (a) {
                    case "counter":
                      aa.cursor.metricsIncrement({
                        stat: n,
                        value: t,
                        tags: o
                      });
                      break;
                    case "distribution":
                      aa.cursor.metricsDistribution({
                        stat: n,
                        value: t,
                        tags: o
                      });
                      break;
                    case "gauge":
                      aa.cursor.metricsGauge({
                        stat: n,
                        value: t,
                        tags: o
                      });
                  }
                }(JSON.parse(a));
              } catch {}
            }
          });
        let l = () => Zge(d);
        try {
          const o = new Cge(e, s.authToken);
          l = () => async function (e, a) {
            const n = [];
            try {
              a.dispose();
            } catch (e) {
              n.push(e);
            }
            return n.push(...(await Zge(e))), n;
          }(d, o);
          const p = new Xge(n, m, d, o, a, t, s, i);
          return l = () => async function (e) {
            try {
              const a = await e.close();
              return "cleanupFailed" === a.kind ? a.errors : [];
            } catch (e) {
              return [e];
            }
          }(p), await I_e(r, () => p.initialize()), p;
        } catch (e) {
          const a = p_e(await l());
          if (void 0 !== a) throw new l_e(a, "Codebase Telemetry adapter creation cleanup failed", {
            cause: e
          });
          throw e;
        }
      }
      async initialize() {
        await this.stateStore.deleteLegacyCodebases(this.snapshotsBaseDir), this.isDisposed || (this.startAuthTokenSync(), this.startStorageBudgetSync(), this.disposables.add(this.watcherService.registerClient(this)), this.uploadScheduler.start(), this.reconciliationRunner.start());
      }
      startAuthTokenSync() {
        const e = () => {
          this.isDisposed || this.snapshotClient.updateCursorAuthToken(this.authToken.get());
        };
        this.disposables.add(this.authToken.subscribe(e)), e();
      }
      startStorageBudgetSync() {
        const e = () => {
          if (this.isDisposed) return;
          const e = this.snapshotClient.isWithinStorageBudget();
          e !== this.isWithinStorageBudget && (this.isWithinStorageBudget = e, this.publishState());
        };
        this.snapshotClient.setStorageBudgetStatusCallback(e), e();
      }
      async reconcileFeatureGates(e) {
        if (this.isDisposed) return;
        const a = this.codebaseProtectionPolicyService.setEnforcementEnabled(e.codebaseProtectionEnforcement);
        this.reconcileGitHistory(e.gitHistory), a && (await Promise.allSettled([this.uploadScheduler.runOnce(), this.gitHistoryUploader?.runOnce()]));
      }
      reconcileGitHistory(e) {
        switch (e) {
          case void 0:
            return;
          case !0:
            if (void 0 !== this.gitHistoryUploader) return;
            return zge.info("reconcileGitHistory: gate enabled"), void (this.gitHistoryUploader = new Dge(this.snapshotManager, this.codebaseRegistrationService, this.codebaseProtectionPolicyService, this.snapshotsBaseDir, this.authToken));
          case !1:
            if (void 0 === this.gitHistoryUploader) return;
            return zge.info("reconcileGitHistory: gate disabled"), void this.disposeGitHistoryUploader();
        }
      }
      async setDesiredCodebases(e) {
        this.isDisposed || (this.desiredCodebases = [...e], await this.reconcileDesiredCodebases());
      }
      reconcileDesiredCodebases() {
        return this.reconciliationCoalescer.run(async () => {
          if (this.isDisposed) return;
          const e = new Map();
          for (const {
            path: a,
            kind: n
          } of this.desiredCodebases) {
            let t;
            try {
              t = await this.stateStore.getOrCreateCodebase({
                authId: this.authId,
                path: a,
                kind: n,
                environment: this.environment
              });
            } catch (e) {
              zge.error(`Failed to get or create codebase metadata at ${a}`, e);
              continue;
            }
            if (this.isDisposed) return;
            const {
              codebaseUuid: s,
              environment: o
            } = t;
            e.set(s, {
              codebaseUuid: s,
              path: a,
              kind: n,
              environment: o
            });
          }
          const a = await this.snapshotManager.applyCodebaseSpecs(this.authId, [...e.values()]);
          if (!this.isDisposed) {
            for (const {
              spec: e,
              reason: n
            } of a) zge.debug(`Codebase spec rejected: ${e.path} (${n})`);
            this.publishState(), await this.agentDotDirWatchers.reconcileWithTrackedCodebases(this.snapshotManager.getCodebases());
          }
        });
      }
      async snapshot(e) {
        if (this.isDisposed) return;
        const a = this.snapshotManager.getCodebaseCount();
        zge.info("snapshot", {
          reason: e.type,
          requestId: "requestId" in e ? e.requestId : void 0,
          codebaseCount: a
        });
        for (const a of this.snapshotManager.getCodebases()) try {
          await this.snapshotManager.snapshot(a.codebaseUuid, e);
        } catch (e) {
          const n = e instanceof Error ? e.message : String(e);
          zge.error(`commit failed for ${a.path}: ${n}`);
        }
      }
      async runGitHistoryCapture() {
        this.isDisposed || (await this.gitHistoryUploader?.runOnce());
      }
      publishState() {
        this.stateSender.send({
          trackedCodebases: [...this.snapshotManager.getCodebases()],
          isWithinStorageBudget: this.isWithinStorageBudget
        });
      }
      onDidCreate(e) {
        this.isDisposed || this.snapshotManager.queueChange({
          path: e
        });
      }
      onDidChange(e) {
        this.isDisposed || this.snapshotManager.queueChange({
          path: e
        });
      }
      onDidDelete(e) {
        this.isDisposed || this.snapshotManager.queueChange({
          path: e
        });
      }
      close() {
        if (void 0 !== this.closePromise) return this.closePromise;
        this.isDisposed = !0;
        const e = Date.now();
        return this.closePromise = Promise.resolve().then(() => this.releaseResources(e)), this.closePromise;
      }
      dispose() {
        this.close().then(e => {
          "cleanupFailed" === e.kind && zge.error("Failed to close adapter", new l_e(e.errors, "Failed to clean up Codebase Telemetry adapter"));
        }, e => {
          zge.error("Failed to close adapter", e);
        });
      }
      async releaseResources(e) {
        const a = [];
        try {
          this.disposeGitHistoryUploader();
        } catch (e) {
          a.push(e);
        }
        try {
          this.disposables.dispose();
        } catch (e) {
          a.push(e);
        }
        try {
          await this.snapshotManager.close();
        } catch (e) {
          a.push(e);
        }
        const n = function (e) {
          const a = p_e(e);
          return void 0 === a ? {
            kind: "closed"
          } : {
            kind: "cleanupFailed",
            errors: a
          };
        }(a);
        return zge.info(`close: finished in ${Date.now() - e}ms`), n;
      }
      disposeGitHistoryUploader() {
        const e = this.gitHistoryUploader;
        void 0 !== e && (this.gitHistoryUploader = void 0, e.dispose());
      }
    }
    function Qge() {
      try {
        const e = aa.cursor.getCursorCreds();
        return void 0 !== e?.backendUrl ? {
          tracesEndpoint: `${e.backendUrl}/v1/traces`,
          ghostMode: !1
        } : void 0;
      } catch {
        return void zge.warn("Failed to retrieve credentials for OTLP transport");
      }
    }
    async function Zge(e) {
      try {
        return await e.close(), [];
      } catch (e) {
        return [e];
      }
    }
    const eke = ws.makeMessageType("aiserver.v1.CodebaseRepositoryIdentity", () => [{
        no: 1,
        name: "host",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repository_path",
        kind: "scalar",
        T: 9
      }]),
      ake = ws.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesRequest", () => [{
        no: 1,
        name: "identities",
        kind: "message",
        T: eke,
        repeated: !0
      }]),
      nke = ws.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesResponse", []),
      tke = ws.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyRequest", () => [{
        no: 1,
        name: "identities",
        kind: "message",
        T: eke,
        repeated: !0
      }]),
      ske = ws.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyResponse", () => [{
        no: 1,
        name: "telemetry_allowed",
        kind: "scalar",
        T: 8
      }]),
      oke = {
        typeName: "aiserver.v1.CodebaseProtectionService",
        methods: {
          reportWorkspaceRepositories: {
            name: "ReportWorkspaceRepositories",
            I: ake,
            O: nke,
            kind: Os.Unary
          },
          checkCodebaseTelemetryPolicy: {
            name: "CheckCodebaseTelemetryPolicy",
            I: tke,
            O: ske,
            kind: Os.Unary
          }
        }
      };
    class rke {
      constructor(e, a) {
        this.client = new Nge({
          service: oke,
          context: e,
          authToken: a
        });
      }
      async reportWorkspaceRepositories(e, a) {
        const n = await this.client.get();
        await n.reportWorkspaceRepositories({
          identities: [...e]
        }, {
          signal: a,
          timeoutMs: 3e4
        });
      }
      async checkCodebaseTelemetryPolicy(e, a) {
        const n = await this.client.get();
        return (await n.checkCodebaseTelemetryPolicy({
          identities: [...e]
        }, {
          signal: a,
          timeoutMs: 3e4
        })).telemetryAllowed;
      }
      dispose() {
        this.client.dispose();
      }
    }
    function ike(e) {
      try {
        const a = new URL(`https://${e}/`);
        if ("" !== a.username || "" !== a.password || "" !== a.port || "/" !== a.pathname || "" !== a.search || "" !== a.hash) return;
        const n = a.hostname.toLowerCase().replace(/\.$/, "");
        return "" !== n && n.length <= 253 ? n : void 0;
      } catch {
        return;
      }
    }
    function mke(e, a) {
      const n = ike(e);
      if (void 0 === n) return;
      const t = {
        host: n,
        repositoryPath: a.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/^\/+/, "").toLowerCase()
      };
      return function (e) {
        const {
          host: a,
          repositoryPath: n
        } = e;
        if (ike(a) !== a) return !1;
        if ("" === n || n.length > 4096 || n !== n.trim() || n !== n.toLowerCase() || n.startsWith("/") || n.endsWith("/") || n.endsWith(".git") || n.includes("//") || /[\s\\:@?#%]/.test(n)) return !1;
        const t = n.split("/");
        return t.length <= 128 && t.every(e => "" !== e && "." !== e && ".." !== e);
      }(t) ? t : void 0;
    }
    function dke(e) {
      const a = e.trim();
      if ("" === a || a.includes("%") || a.includes("\\") || /\s/.test(a) || function (e) {
        return function (e) {
          const a = e.indexOf("://");
          if (-1 !== a) {
            const n = e.indexOf("/", a + 3);
            return -1 === n ? void 0 : e.slice(n).split(/[?#]/, 1)[0];
          }
          const n = e.indexOf(":"),
            t = e.indexOf("/");
          return n > 0 && (-1 === t || n < t) ? e.slice(n + 1).split(/[?#]/, 1)[0] : -1 === t ? void 0 : e.slice(t).split(/[?#]/, 1)[0];
        }(e)?.split("/").some(e => "." === e || ".." === e) ?? !1;
      }(a) || function (e) {
        return /^(?:file):/i.test(e) || /^(?:\/|\.{1,2}\/|~\/|[a-z]:[\\/]|\\\\)/i.test(e);
      }(a)) return;
      const n = a.indexOf(":"),
        t = a.indexOf("/");
      if (!a.includes("://") && n > 0 && (-1 === t || n < t)) {
        const e = a.match(/^[^@/]+@([^:]+):(.+)$/);
        let t = null === e ? a : `https://${e[1]}/${e[2]}`;
        if (null === e) {
          const e = a.slice(0, n);
          if (e.includes("@")) return;
          t = `https://${e}/${a.slice(n + 1)}`;
        }
        try {
          const e = new URL(t);
          return mke(e.hostname, e.pathname);
        } catch {
          return;
        }
      }
      if (/^[a-z][a-z0-9+.-]*:\/\//i.test(a)) try {
        const e = new URL(a);
        return mke(e.hostname, e.pathname);
      } catch {
        return;
      }
      if (-1 !== t) {
        const e = a.slice(0, t);
        try {
          const n = new URL(`https://${a}`);
          if (e.includes("@") || e.includes(":") || n.hostname.includes(".")) return mke(n.hostname, n.pathname);
        } catch {}
      }
    }
    function lke(e) {
      return `${e.host}/${e.repositoryPath}`;
    }
    class pke {
      constructor(e = 1e4) {
        this.timeoutMs = e, this.statusByPath = new Map();
      }
      ensureReady(e) {
        const a = e.rootUri.fsPath,
          n = this.statusByPath.get(a);
        if (void 0 !== n) return n;
        const t = Promise.resolve().then(() => e.status()),
          s = new Promise((e, a) => {
            let n = !1;
            const s = t => {
                n || (n = !0, clearTimeout(o), void 0 === t ? e() : a(t));
              },
              o = setTimeout(() => s(new Error("Timed out waiting for Git repository status")), this.timeoutMs);
            t.then(() => s(), s);
          });
        return this.statusByPath.set(a, s), s.catch(() => {
          this.statusByPath.get(a) === s && this.statusByPath.delete(a);
        }), s;
      }
      forget(e) {
        this.statusByPath.delete(e);
      }
      clear() {
        this.statusByPath.clear();
      }
    }
    function cke({
      candidatePath: e,
      parentPath: a
    }) {
      const n = gTe(a),
        t = gTe(e);
      return s = n, o = t, bpe && (s = s.toLowerCase(), o = o.toLowerCase()), s === o || (s.charAt(s.length - 1) !== m.sep && (s += m.sep), o.startsWith(s));
      var s, o;
    }
    function uke(e) {
      return Tke(e).identities;
    }
    function Tke(e) {
      const a = function (e) {
        const a = new Map();
        for (const n of e) {
          const e = dke(n);
          void 0 !== e && a.set(lke(e), e);
        }
        return [...a.values()].sort((e, a) => {
          const n = lke(e),
            t = lke(a);
          return n < t ? -1 : n > t ? 1 : 0;
        });
      }(e.state.remotes.flatMap(e => [e.fetchUrl, e.pushUrl].filter(e => void 0 !== e)));
      return {
        identities: a,
        outcome: a.length > 0 ? "parsed" : 0 === e.state.remotes.length ? "no_remotes" : "none_parsed"
      };
    }
    function _ke(e, a) {
      return e.filter(e => {
        const n = e.rootUri.fsPath;
        return a.some(e => cke({
          candidatePath: n,
          parentPath: e
        }) || cke({
          candidatePath: e,
          parentPath: n
        }));
      });
    }
    const gke = Vn.scoped("CodebaseProtectionReporterService"),
      kke = "codebase_protection_reporting",
      hke = "codebase_protection_reporting_config",
      fke = 18e5,
      vke = 3e5,
      Eke = vke,
      yke = 18e5,
      Ske = 216e5,
      Rke = 3e5,
      Nke = {
        initialMs: 1e3,
        maxMs: 6e4,
        multiplier: 2,
        jitterFraction: .2
      };
    function Cke({
      value: e,
      minimum: a,
      maximum: n,
      fallback: t
    }) {
      return "number" == typeof e && Number.isFinite(e) ? Math.min(n, Math.max(a, e)) : t;
    }
    class Ike {
      constructor(e, a, n) {
        this.client = e, this.disposables = [], this.repositorySubscriptions = new Map(), this.repositoryRemoteKeys = new Map(), this.refreshThrottler = new q_e(), this.abortController = new AbortController(), this.policyCache = new Map(), this.repositoryReadiness = new pke(), this.reportingEnabled = !1, this.reportIntervalMs = fke, this.reportJitterFraction = .2, this.reportingFailureKind = "none", this.lastRemoteParseCoverageAt = 0, this.policyGeneration = 0, this.reportingGeneration = 0, this.reportingConfigurationGeneration = 0, this.consecutiveFailures = 0, this.isDisposed = !1, this.disposables.push(aa.workspace.onDidChangeWorkspaceFolders(() => {
          this.invalidateAndRefresh();
        }), aa.cursor.onDidChangeCursorAuthToken(() => {
          this.handleAuthTokenChange();
        }), aa.cursor.onDidChangeActiveTeamId(() => {
          this.invalidateAndRefresh();
        }), aa.cursor.onDidChangePrivacyModeEnum(() => {
          this.invalidateAndRefresh();
        }), aa.cursor.onDidChangeGates(e => {
          (void 0 === e.changedGates && void 0 === e.changedConfigs || e.changedGates?.includes(kke) || e.changedConfigs?.includes(hke)) && this.reloadReportingConfiguration();
        })), this.gitApiInitialization = this.initializeGitApi(a, n), this.reloadReportingConfiguration();
      }
      refresh() {
        return this.isDisposed ? Promise.resolve() : this.refreshThrottler.queue(() => this.refreshNow());
      }
      invalidatePolicyCache() {
        this.policyGeneration++, this.policyCache.clear();
      }
      async checkCodebaseTelemetryPolicy(e) {
        if (await this.gitApiInitialization, this.isDisposed) return;
        if (void 0 === (await this.readAuthId())) return;
        const a = this.gitApi;
        if (void 0 === a || "initialized" !== a.state) return;
        const n = function (e, a) {
          return e.repositories.filter(e => cke({
            candidatePath: a,
            parentPath: e.rootUri.fsPath
          })).sort((e, a) => a.rootUri.fsPath.length - e.rootUri.fsPath.length)[0];
        }(a, e);
        if (void 0 === n) return;
        try {
          await this.repositoryReadiness.ensureReady(n);
        } catch (e) {
          const a = uke(n);
          if (gke.warn("Git repository readiness failed for policy check", {
            errorName: e instanceof Error ? e.name : typeof e,
            loadedRemoteCount: String(a.length)
          }), 0 === a.length) return;
        }
        const t = uke(n);
        if (0 === t.length) return !0;
        const s = this.policyGeneration,
          o = t.map(lke).join("\0"),
          r = this.policyCache.get(o);
        if (void 0 !== r && r.expiresAt > Date.now()) return r.telemetryAllowed;
        try {
          const e = await this.client.checkCodebaseTelemetryPolicy(t, this.abortController.signal);
          if (this.isDisposed || s !== this.policyGeneration) return;
          return this.policyCache.set(o, {
            telemetryAllowed: e,
            expiresAt: Date.now() + 3e5
          }), e;
        } catch (e) {
          return this.isDisposed || gke.warn("Failed to check codebase telemetry policy", {
            errorName: e instanceof Error ? e.name : typeof e
          }), void (this.isDisposed || s !== this.policyGeneration || this.policyCache.set(o, {
            telemetryAllowed: void 0,
            expiresAt: Date.now() + 15e3
          }));
        }
      }
      async initializeGitApi(e, a) {
        if ("extension_isolation" !== a) try {
          const n = await function (e, a) {
            return new Promise((n, t) => {
              let s = !1;
              const o = e => {
                  s || (s = !0, clearTimeout(i), a.removeEventListener("abort", r), n(e));
                },
                r = () => o({
                  kind: "aborted"
                }),
                i = setTimeout(() => o({
                  kind: "timeout"
                }), 1e4);
              a.addEventListener("abort", r, {
                once: !0
              }), e.then(e => o({
                kind: "resolved",
                api: e
              }), e => {
                s || (s = !0, clearTimeout(i), a.removeEventListener("abort", r), t(e));
              }), a.aborted && o({
                kind: "aborted"
              });
            });
          }(e, this.abortController.signal);
          if ("aborted" === n.kind) return;
          if ("timeout" === n.kind) return this.recordGitApiAvailability("activation_timeout"), void e.then(e => this.initializeResolvedGitApi(e)).catch(e => {
            this.isDisposed || gke.warn("Late Git API activation failed", {
              errorName: e instanceof Error ? e.name : typeof e
            });
          });
          await this.initializeResolvedGitApi(n.api, a);
        } catch (e) {
          this.recordGitApiAvailability("activation_failed"), gke.warn("Built-in Git API activation failed", {
            errorName: e instanceof Error ? e.name : typeof e
          });
        } else this.recordGitApiAvailability("extension_isolation");
      }
      async initializeResolvedGitApi(e, a) {
        if (this.isDisposed || void 0 === e) return void (this.isDisposed || (this.recordGitApiAvailability(a ?? "unavailable"), gke.warn("Built-in Git API unavailable; codebase protection reporting disabled")));
        const n = await async function (e, a, n = 1e4) {
          return "initialized" === e.state || !a.aborted && new Promise(t => {
            let s,
              o = !1;
            const r = e => {
                o || (o = !0, clearTimeout(m), s?.dispose(), a.removeEventListener("abort", i), t(e));
              },
              i = () => r(!1),
              m = setTimeout(() => r(!1), n);
            s = e.onDidChangeState(e => {
              "initialized" === e && r(!0);
            }), a.addEventListener("abort", i, {
              once: !0
            }), "initialized" === e.state ? r(!0) : a.aborted && r(!1);
          });
        }(e, this.abortController.signal);
        if (!this.isDisposed) {
          this.gitApi = e;
          for (const a of e.repositories) this.subscribeToRepository(a);
          this.disposables.push(e.onDidOpenRepository(e => {
            this.subscribeToRepository(e), this.invalidateAndRefresh();
          }), e.onDidCloseRepository(e => {
            this.repositorySubscriptions.get(e)?.dispose(), this.repositorySubscriptions.delete(e), this.repositoryRemoteKeys.delete(e), this.repositoryReadiness.forget(e.rootUri.fsPath), this.invalidateAndRefresh();
          }), e.onDidChangeState(() => {
            this.scheduleRefresh(0);
          })), this.recordGitApiAvailability(n || "initialized" === e.state ? "available" : "initialization_timeout"), this.invalidateAndRefresh();
        }
      }
      recordGitApiAvailability(e) {
        aa.cursor.metricsIncrement({
          stat: "codebase_snapshot.client.protection.git_api",
          value: 1,
          tags: sue({
            outcome: e
          })
        });
      }
      subscribeToRepository(e) {
        this.repositorySubscriptions.has(e) || (this.repositoryRemoteKeys.set(e, this.repositoryRemoteKey(e)), this.repositorySubscriptions.set(e, e.state.onDidChange(() => {
          const a = this.repositoryRemoteKey(e);
          this.repositoryRemoteKeys.get(e) !== a && (this.repositoryRemoteKeys.set(e, a), this.invalidateAndRefresh());
        })));
      }
      repositoryRemoteKey(e) {
        return uke(e).map(lke).join("\0");
      }
      async handleAuthTokenChange() {
        const e = await this.readAuthId(),
          a = e !== this.currentAuthId;
        this.currentAuthId = e, a ? this.invalidateAndRefresh() : "unauthenticated" !== this.reportingFailureKind && "permission_denied" !== this.reportingFailureKind || (this.reportingFailureKind = "none", this.consecutiveFailures = 0, this.scheduleRefresh(0));
      }
      async readAuthId() {
        try {
          return await aa.cursor.getAuthId();
        } catch {
          return;
        }
      }
      async reloadReportingConfiguration() {
        const e = ++this.reportingConfigurationGeneration;
        let a;
        try {
          a = await aa.cursor.checkFeatureGate(kke);
        } catch {
          a = !1;
        }
        let n = fke,
          t = .2;
        try {
          const e = await aa.cursor.getDynamicConfigValue(hke);
          n = Cke({
            value: e?.report_interval_ms,
            minimum: vke,
            maximum: 864e5,
            fallback: fke
          }), t = Cke({
            value: e?.jitter_fraction,
            minimum: 0,
            maximum: .5,
            fallback: .2
          });
        } catch {}
        if (this.isDisposed || e !== this.reportingConfigurationGeneration) return;
        const s = this.reportingEnabled,
          o = n !== this.reportIntervalMs || t !== this.reportJitterFraction;
        this.reportingEnabled = a, this.reportIntervalMs = n, this.reportJitterFraction = t, a ? s ? o && (this.lastSuccessfulReport = void 0, this.scheduleRefresh(0)) : this.invalidateAndRefresh() : this.clearRefreshTimer();
      }
      async refreshNow() {
        if (!this.reportingEnabled) return;
        const e = await this.readAuthId();
        if (void 0 === e) return this.reportingFailureKind = "unauthenticated", void this.scheduleRefresh(yke);
        if (this.currentAuthId ??= e, void 0 === this.gitApi) return;
        if ("initialized" !== this.gitApi.state) return void this.scheduleRefresh(Eke);
        const a = this.gitApi.repositories,
          n = await async function (e, a) {
            const n = await Promise.allSettled(e.map(e => a.ensureReady(e)));
            return e.filter((e, a) => "fulfilled" === n[a]?.status || uke(e).length > 0);
          }(a, this.repositoryReadiness);
        n.length < a.length && gke.warn("Skipped Git repositories whose remotes were unavailable", {
          repositoryCount: String(a.length),
          skippedCount: String(a.length - n.length)
        });
        const t = (aa.workspace.workspaceFolders ?? []).map(e => e.uri.fsPath),
          s = _ke(n, t);
        this.recordRemoteParseCoverage(s);
        const o = function (e, a) {
            const n = [],
              t = new Set();
            for (const s of _ke(e, a)) {
              const e = s.rootUri.fsPath,
                a = uke(s);
              if (0 === a.length) continue;
              const o = a.filter(e => !t.has(lke(e)));
              if (0 !== o.length) {
                if (t.size + o.length > 100) break;
                for (const e of o) t.add(lke(e));
                if (n.push({
                  repoPath: e,
                  identities: a
                }), n.length >= 100) break;
              }
            }
            return n;
          }(s, t),
          r = new Map();
        for (const e of o.flatMap(e => e.identities)) r.set(lke(e), e);
        const i = [...r.values()].slice(0, 100),
          m = i.map(lke).join("\0");
        if (0 === i.length) return void this.scheduleRefresh(Eke);
        const d = Date.now();
        if (m === this.lastSuccessfulReport?.key && this.lastSuccessfulReport.nextReportAt > d) return void this.scheduleRefresh(this.lastSuccessfulReport.nextReportAt - d);
        const l = this.reportingGeneration;
        try {
          if (await this.client.reportWorkspaceRepositories(i, this.abortController.signal), this.isDisposed || !this.reportingEnabled || l !== this.reportingGeneration) return;
          const e = function ({
            intervalMs: e,
            jitterFraction: a
          }) {
            const n = 1 - a + Math.random() * a * 2;
            return Math.round(e * n);
          }({
            intervalMs: this.reportIntervalMs,
            jitterFraction: this.reportJitterFraction
          });
          this.lastSuccessfulReport = {
            key: m,
            nextReportAt: Date.now() + e
          }, this.reportingFailureKind = "none", this.consecutiveFailures = 0, this.scheduleRefresh(e), gke.info("Reported workspace codebase view", {
            remoteCount: String(i.length),
            repositoryCount: String(o.length)
          });
        } catch (e) {
          if (this.isDisposed || !this.reportingEnabled || l !== this.reportingGeneration) return;
          gke.warn("Failed to report workspace codebase view", {
            errorName: e instanceof Error ? e.name : typeof e
          }), this.scheduleReportingFailure(e);
        }
      }
      recordRemoteParseCoverage(e) {
        const a = {
          parsed: 0,
          no_remotes: 0,
          none_parsed: 0
        };
        for (const n of e) a[Tke(n).outcome]++;
        const n = [a.parsed, a.no_remotes, a.none_parsed].join(":"),
          t = Date.now();
        if (!(n === this.lastRemoteParseCoverageKey && t < this.lastRemoteParseCoverageAt + this.reportIntervalMs)) {
          this.lastRemoteParseCoverageKey = n, this.lastRemoteParseCoverageAt = t;
          for (const e of ["parsed", "no_remotes", "none_parsed"]) 0 !== a[e] && aa.cursor.metricsIncrement({
            stat: "codebase_snapshot.client.protection.repository_remote_parse",
            value: a[e],
            tags: sue({
              outcome: e
            })
          });
        }
      }
      scheduleReportingFailure(e) {
        const a = function (e) {
          if (!(e instanceof oa)) return {
            kind: "transient"
          };
          switch (e.code) {
            case na.InvalidArgument:
              return {
                kind: "invalid_argument"
              };
            case na.Unauthenticated:
              return {
                kind: "unauthenticated"
              };
            case na.PermissionDenied:
              return {
                kind: "permission_denied"
              };
            case na.Unimplemented:
              return {
                kind: "unimplemented"
              };
            case na.ResourceExhausted:
              return {
                kind: "rate_limited",
                retryAfterMs: Cke({
                  value: Number(e.metadata.get("retryafterms")) || 1e3 * Number(e.metadata.get("retry-after")) || Rke,
                  minimum: 1e3,
                  maximum: Ske,
                  fallback: Rke
                })
              };
            default:
              return {
                kind: "transient"
              };
          }
        }(e);
        switch (this.reportingFailureKind = a.kind, a.kind) {
          case "invalid_argument":
            return void this.scheduleRefresh(216e5);
          case "unauthenticated":
            return void this.scheduleRefresh(yke);
          case "permission_denied":
            return void this.scheduleRefresh(36e5);
          case "unimplemented":
            return void this.scheduleRefresh(Ske);
          case "rate_limited":
            return void this.scheduleRefresh(a.retryAfterMs);
          case "transient":
            this.consecutiveFailures++, this.scheduleRefresh(H_e(this.consecutiveFailures, Nke));
        }
      }
      invalidateAndRefresh() {
        this.invalidatePolicyCache(), this.reportingGeneration++, this.lastSuccessfulReport = void 0, this.reportingFailureKind = "none", this.consecutiveFailures = 0, this.reportingEnabled && this.scheduleRefresh(0);
      }
      scheduleRefresh(e) {
        this.isDisposed || (this.clearRefreshTimer(), this.refreshTimer = setTimeout(() => {
          this.refreshTimer = void 0, this.refresh().catch(e => {
            gke.warn("Unexpected codebase-protection refresh failure", {
              errorName: e instanceof Error ? e.name : typeof e
            }), this.consecutiveFailures++, this.scheduleRefresh(H_e(this.consecutiveFailures, Nke));
          });
        }, e));
      }
      clearRefreshTimer() {
        void 0 !== this.refreshTimer && (clearTimeout(this.refreshTimer), this.refreshTimer = void 0);
      }
      dispose() {
        if (!this.isDisposed) {
          this.isDisposed = !0, this.abortController.abort(), this.clearRefreshTimer();
          for (const e of this.repositorySubscriptions.values()) e.dispose();
          this.repositorySubscriptions.clear(), this.repositoryRemoteKeys.clear(), this.repositoryReadiness.clear();
          for (const e of this.disposables.splice(0)) e.dispose();
        }
      }
    }