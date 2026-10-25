var Het = g({
    "mcpStdioSpawnEnvironment.js"() {
      "use strict";

      p(), be(), oe();
    }
  }),
  w1,
  E1,
  qet = g({
    "mcpProcess.js"() {
      "use strict";

      p(), gr(), le(), Ge(), j(), re(), ot(), ze(), Vt(), Ch(), te(), Ws(), Js(), No(), Hi(), tt(), Le(), xfe(), Het(), w1 = "vs/code/electron-utility/mcpProcess/mcpProcessMain", E1 = class extends Y {
        constructor(e, t, n, r, s, i, a, o) {
          super(), this.options = e, this.environmentMainService = t, this.configurationService = n, this.userDataProfilesService = r, this.lifecycleMainService = s, this.logService = i, this.loggerMainService = a, this.policyService = o, this.firstWindowConnectionBarrier = new ed(), this.utilityProcessRef = this._register(new Ot()), this.utilityProcessLogListener = this._register(new Ot()), this.utilityProcessOutputListeners = this._register(new Ot()), this.utilityProcessCrashListener = this._register(new Ot()), this.lifecycleSignals = new Dfe(), this.lastStartupDiagnostic = void 0, this.lastSpawnPid = void 0, this.lastProcessStartReturned = void 0, this.lastCrashEventReceived = !1, this._onDidCrash = this._register(new N()), this.onDidCrash = this._onDidCrash.event, this._onDidGiveUp = this._register(new N()), this.onDidGiveUp = this._onDidGiveUp.event, this._onDidConnect = this._register(new N()), this.onDidConnect = this._onDidConnect.event, this.recentRestartTimestampsMs = [], this.restartCount = 0, this.gaveUpAtMs = void 0, this.restartBackoff = void 0, this.restartBackoffHandle = void 0, this.spawnStartedAtMs = void 0, this.mainConnectRequested = !1, this.utilityProcessEnvPromise = void 0, this._whenReady = void 0, this._whenIpcReady = void 0, this._crashHandled = !1, this.mcpProcessLogger = this._register(this.loggerMainService.createLogger("mcpprocess", {
            name: E(2120, null)
          })), this._register(ge(() => this.clearRestartBackoff())), this.registerListeners();
        }
        get utilityProcess() {
          return this.utilityProcessRef.value;
        }
        get gaveUp() {
          return this.gaveUpAtMs !== void 0;
        }
        registerListeners() {
          ke.on(n2.request, (e, t) => this.onWindowConnection(e, {
            nonce: t,
            responseChannel: n2.response
          })), ke.on(r2.request, (e, t) => this.onWindowConnection(e, {
            nonce: t,
            responseChannel: r2.response
          })), this._register(this.lifecycleMainService.onWillShutdown(() => this.onWillShutdown()));
        }
        async onWindowConnection(e, t) {
          const {
            nonce: n,
            responseChannel: r
          } = t;
          if (this.logService.trace(`[McpProcess] onWindowConnection for: ${r}`), this.firstWindowConnectionBarrier.isOpen() || this.firstWindowConnectionBarrier.open(), this.maybeResetExpiredGiveUp(), this.gaveUp) {
            this.logService.warn("[McpProcess] dropping window connection request: process is in give-up state"), this.rejectWindowConnection(e, t);
            return;
          }
          try {
            await this.whenReady();
          } catch (i) {
            this.logService.error("[McpProcess] whenReady rejected, dropping window connection", i), this.rejectWindowConnection(e, t);
            return;
          }
          let s;
          try {
            s = await this.connect(r);
          } catch (i) {
            this.logService.error("[McpProcess] connect failed, dropping window connection", i), this.rejectWindowConnection(e, t);
            return;
          }
          if (e.sender.isDestroyed()) return s.close();
          e.sender.postMessage(r, n, [s]);
        }
        rejectWindowConnection(e, t) {
          e.sender.isDestroyed() || e.sender.postMessage(t.responseChannel, t.nonce);
        }
        maybeResetExpiredGiveUp() {
          this.gaveUpAtMs === void 0 || !Let(this.gaveUpAtMs, Date.now()) || (this.gaveUpAtMs = void 0, this.logService.info("[McpProcess] restart-budget window expired since give-up; allowing a fresh start attempt"), this.mcpProcessLogger.info("[McpProcess] restart-budget window expired since give-up; allowing a fresh start attempt"), this.mainConnectRequested && this.connectMain().catch(e => this.logService.error("[McpProcess] main reconnect after give-up reset failed", e)));
        }
        onWillShutdown() {
          this.logService.trace("[McpProcess] onWillShutdown"), this.mcpProcessLogger.info("[McpProcess] shutting down utility process"), this.clearRestartBackoff(), this.utilityProcess?.postMessage(vf.exit), this.utilityProcessRef.clear();
        }
        whenReady() {
          return this.gaveUp ? Promise.reject(new Error("[McpProcess] gave up after exceeding restart budget")) : (this._whenReady || (this._whenReady = (async () => {
            await this.whenIpcReady;
            const e = this.lifecycleSignals.waitFor("initDone");
            await this.waitForColdStartSignal(e, "initDone"), this.logService.trace("[McpProcess] Overall ready");
          })()), this._whenReady);
        }
        get whenIpcReady() {
          return this._whenIpcReady || (this._whenIpcReady = (async () => {
            await this.firstWindowConnectionBarrier.wait(), await this.waitForRestartBackoff(), this.prepareStartupState();
            const e = this.lifecycleSignals.waitFor("ipcReady");
            await this.startUtilityProcess(), await this.waitForColdStartSignal(e, "ipcReady"), this.logService.trace("[McpProcess] IPC ready");
          })()), this._whenIpcReady;
        }
        async waitForColdStartSignal(e, t) {
          const n = this.options.runtimeConfig ?? Tf;
          let r = !1;
          const s = xet(e.p, n.coldStartTimeoutMs, `[McpProcess] timed out waiting for ${t} after ${n.coldStartTimeoutMs}ms`, () => r = !0);
          try {
            await s;
          } catch (i) {
            if (!(i instanceof ct)) {
              const a = this.getStartupContext(t);
              this.logService.error(`[McpProcess] ${t} wait failed; ${a}`, i), this.mcpProcessLogger.error(`[McpProcess] ${t} wait failed; ${a}`, i), this.handleCrashAndMaybeRestart(r, r ? "startup_timeout" : "startup_failure");
            }
            throw i;
          }
        }
        async waitForRestartBackoff() {
          this.restartBackoff && (await this.restartBackoff.p);
        }
        clearRestartBackoff() {
          this.restartBackoffHandle !== void 0 && (clearTimeout(this.restartBackoffHandle), this.restartBackoffHandle = void 0), this.restartBackoff?.cancel(), this.restartBackoff = void 0;
        }
        prepareStartupState() {
          this.lifecycleSignals.reset(), this.lastStartupDiagnostic = void 0, this.lastSpawnPid = void 0, this.lastProcessStartReturned = void 0, this.lastCrashEventReceived = !1, this.spawnStartedAtMs = Date.now();
        }
        async getUtilityProcessEnv() {
          return this.utilityProcessEnvPromise || (this.utilityProcessEnvPromise = (async () => {
            let e = {
              ...process.env
            };
            try {
              const t = await Rh(this.configurationService, this.logService, this.environmentMainService.args, process.env);
              e = {
                ...e,
                ...t
              };
            } catch (t) {
              this.logService.error("[McpProcess] Failed to resolve shell environment for utility process; using main process env", t);
            }
            return Vet(e, this.environmentMainService.appRoot, this.environmentMainService.isBuilt);
          })()), this.utilityProcessEnvPromise;
        }
        async startUtilityProcess() {
          this._crashHandled = !1;
          const e = new cr(this.logService, this.lifecycleMainService);
          this.utilityProcessRef.value = e, this.utilityProcessLogListener.value = e.onMessage(i => {
            const a = this.lifecycleSignals.markMessage(i);
            a ? this.mcpProcessLogger.info(`[McpProcess] received lifecycle signal ${a}; ${this.getStartupContext(a)}`) : Oet(i) ? (this.logService.error(i.error), this.mcpProcessLogger.error(`[McpProcess] init failed: ${i.error}`), this.lifecycleSignals.errorAll(new Error(i.error))) : Det(i) ? (this.lastStartupDiagnostic = i, this.mcpProcessLogger.info(`[McpProcess startup] phase=${i.phase} elapsedMs=${i.elapsedMs}${i.message ? ` message=${i.message}` : ""}${i.data ? ` data=${JSON.stringify(i.data)}` : ""}`)) : typeof i == "object" && i !== null && "warning" in i && typeof i.warning == "string" && (this.logService.warn(i.warning), this.mcpProcessLogger.warn(i.warning));
          });
          const t = new Te();
          this.utilityProcessOutputListeners.value = t, t.add(e.onSpawn(i => {
            this.lastSpawnPid = i, this.mcpProcessLogger.info(`[McpProcess] spawned utility process pid=${i ?? "<unknown>"}`);
          })), t.add(e.onExit(i => {
            this.mcpProcessLogger.info(`[McpProcess] utility process exited pid=${i.pid} code=${i.code} signal=${i.signal}`);
          })), t.add(e.onStdout(i => this.logUtilityProcessOutput("stdout", i))), t.add(e.onStderr(i => this.logUtilityProcessOutput("stderr", i))), this.utilityProcessCrashListener.value = e.onCrash(i => {
            this.lastCrashEventReceived = !0, this.mcpProcessLogger.error(`[McpProcess] utility process crashed pid=${i.pid} code=${i.code} reason=${i.reason} elapsedMs=${this.getStartupTimingMs()}`), this._onDidCrash.fire(), this.handleCrashAndMaybeRestart(!1, "crash");
          });
          const n = await this.getUtilityProcessEnv(),
            r = this.createMcpProcessConfiguration(n);
          this.mcpProcessLogger.info(`[McpProcess] starting utility process entryPoint=${w1} restartCount=${this.restartCount} coldStartTimeoutMs=${r.runtimeConfig.coldStartTimeoutMs} loggerCount=${r.loggers.length}`);
          const s = e.start({
            processTitle: "mcp-process",
            type: "mcp-process",
            entryPoint: w1,
            payload: r,
            env: n,
            respondToAuthRequestsFromMainProcess: !0
          });
          this.lastProcessStartReturned = s, this.mcpProcessLogger.info(`[McpProcess] utility process start returned ${s}`), s || (this.logService.error("[McpProcess] failed to start utility process"), this.mcpProcessLogger.error("[McpProcess] failed to start utility process"));
        }
        logUtilityProcessOutput(e, t) {
          const n = t.trimEnd();
          n.length !== 0 && (e === "stderr" ? this.mcpProcessLogger.warn(`[McpProcess ${e}] ${n}`) : this.mcpProcessLogger.info(`[McpProcess ${e}] ${n}`));
        }
        handleCrashAndMaybeRestart(e = !1, t = "crash") {
          if (this._crashHandled) return;
          this._crashHandled = !0, this.restartCount++, this.clearRestartBackoff(), this.lifecycleSignals.cancelAll(), this.utilityProcessLogListener.clear(), this.utilityProcessOutputListeners.clear(), this.utilityProcessCrashListener.clear();
          const n = this.utilityProcess,
            r = this.options.runtimeConfig ?? Tf,
            s = Uet(this.recentRestartTimestampsMs, Date.now(), r);
          if (this.recentRestartTimestampsMs = s.recentTimestampsMs, this._whenIpcReady = void 0, this._whenReady = void 0, e && this.mcpProcessLogger.error(`[McpProcess] killing utility process after cold-start timeout; ${this.getStartupContext()}`), n?.kill(), this.utilityProcessRef.clear(), s.restartAfterMs === null) {
            this.gaveUpAtMs = Date.now(), this.logService.error(`[McpProcess] giving up after ${s.recentTimestampsMs.length} startup failures within ${kf}ms; falling back to legacy in-window MCP`), this.mcpProcessLogger.error(`[McpProcess] giving up after ${s.recentTimestampsMs.length} startup failures within ${kf}ms; falling back to legacy in-window MCP; ${this.getStartupContext()}`), this._onDidGiveUp.fire();
            return;
          }
          const i = t === "crash" ? "crash detected" : "startup failure detected";
          this.logService.warn(`[McpProcess] ${i} (attempt ${s.recentTimestampsMs.length}), retrying in ${s.restartAfterMs}ms`), this.mcpProcessLogger.warn(`[McpProcess] ${i} (attempt ${s.recentTimestampsMs.length}), retrying in ${s.restartAfterMs}ms; ${this.getStartupContext()}`);
          const a = new br();
          this.restartBackoff = a, this.restartBackoffHandle = setTimeout(() => {
            if (this.restartBackoff !== a || (this.restartBackoff = void 0, this.restartBackoffHandle = void 0, a.complete(void 0), this.gaveUp || this._store.isDisposed)) return;
            (this.mainConnectRequested ? this.connectMain() : this.whenReady()).catch(l => this.logService.error("[McpProcess] restart attempt failed", l));
          }, s.restartAfterMs);
        }
        getStartupContext(e) {
          const t = this.options.runtimeConfig ?? Tf,
            n = this.lastStartupDiagnostic;
          return [`entryPoint=${w1}`, `waitingFor=${e ?? "<none>"}`, `lastPhase=${n?.phase ?? "<none>"}`, `lastMessage=${n?.message ?? "<none>"}`, `lastPhaseElapsedMs=${n?.elapsedMs ?? "<none>"}`, `spawnPid=${this.lastSpawnPid ?? "<unknown>"}`, `startReturned=${this.lastProcessStartReturned ?? "<unknown>"}`, `crashEventReceived=${this.lastCrashEventReceived}`, `restartCount=${this.restartCount}`, `coldStartTimeoutMs=${t.coldStartTimeoutMs}`, `elapsedMs=${this.getStartupTimingMs()}`].join(" ");
        }
        createMcpProcessConfiguration(e) {
          const t = jet(this.environmentMainService.appRoot, this.environmentMainService.isBuilt);
          return {
            machineId: this.options.machineId,
            devDeviceId: this.options.devDeviceId,
            args: this.environmentMainService.args,
            logLevel: this.loggerMainService.getLogLevel(),
            loggers: this.loggerMainService.getGlobalLoggers(),
            profiles: {
              home: this.userDataProfilesService.profilesHome,
              all: this.userDataProfilesService.profiles
            },
            policiesData: this.policyService.serialize(),
            runtimeConfig: this.options.runtimeConfig ?? Tf,
            restartCount: this.restartCount,
            stdioSpawnEnv: this.toStringEnv(e),
            sandboxHelperBinaryPath: t.sandboxHelperBinaryPath,
            ripgrepBinaryPath: t.ripgrepBinaryPath
          };
        }
        toStringEnv(e) {
          const t = {};
          for (const [n, r] of Object.entries(e)) typeof r == "string" && (t[n] = r);
          return t;
        }
        async connect(e) {
          return await this.whenIpcReady, Hl(this.utilityProcess).connect(e);
        }
        async connectMain() {
          this.mainConnectRequested = !0;
          const e = await this.connect("main");
          return !this._store.isDisposed && !this.gaveUp && this._onDidConnect.fire(e), e;
        }
        getRestartCount() {
          return this.restartCount;
        }
        getStartupTimingMs() {
          return this.spawnStartedAtMs === void 0 ? -1 : Date.now() - this.spawnStartedAtMs;
        }
        hasGivenUp() {
          return this.gaveUp;
        }
      }, E1 = W([w(1, je), w(2, lt), w(3, Fs), w(4, ft), w(5, Z), w(6, Oa), w(7, Da)], E1);
    }
  });
function Ket(e) {
  const t = new Map(),
    n = new Te(),
    r = n.add(new Ot()),
    s = new br();
  let i = 0;
  n.add(e.onDidConnect(o => {
    i++;
    const l = e.clientFactory(o);
    r.value = l, e.onReconnect?.(i);
    for (const [d, u] of t) l.registerChannel(d, u);
    s.isSettled || s.complete(l);
  }));
  const a = () => {
    const o = r.value;
    return o ? Promise.resolve(o) : s.p;
  };
  return {
    getChannel: o => ({
      call: (l, d, u) => a().then(m => m.getChannel(o).call(l, d, u)),
      listen: () => {
        throw new Error(`Main-side listen on MCP process channel '${o}' is not supported`);
      }
    }),
    registerMainChannel: (o, l) => {
      t.set(o, l);
      const d = r.value;
      return d && d.registerChannel(o, l), ge(() => {
        t.get(o) === l && t.delete(o);
      });
    },
    whenFirstClient: s.p,
    dispose: () => {
      n.dispose(), s.isSettled || s.cancel();
    }
  };
}
var zet = g({
  "mcpProcessMainChannelRegistry.js"() {
    "use strict";

    p(), le(), j();
  }
});
import { powerMonitor as Yet } from "electron";
var b1,
  Jet = g({
    "mcpProcessNetworkResumeWatcher.js"() {
      "use strict";

      p(), re(), j(), te(), b1 = class extends Y {
        constructor(e) {
          super(), this.logService = e, this._onDidNetworkResume = this._register(new N()), this.onDidNetworkResume = this._onDidNetworkResume.event, this._onDidConnectivityChanged = this._register(new N()), this.onDidConnectivityChanged = this._onDidConnectivityChanged.event, this.registerPowerMonitorEvent("resume", "power_monitor_resume"), this.registerPowerMonitorEvent("unlock-screen", "unlock_screen");
        }
        registerPowerMonitorEvent(e, t) {
          const n = Yet,
            r = () => this.fireNetworkResume(e, t);
          n.on(e, r), this._register(ge(() => n.removeListener(e, r)));
        }
        notifyConnectivityChanged(e) {
          this._onDidConnectivityChanged.fire(e);
        }
        fireNetworkResume(e, t) {
          this.logService.trace(`[McpProcessNetworkResumeWatcher] ${e}`), this.notifyConnectivityChanged({
            online: !0,
            source: t
          }), this._onDidNetworkResume.fire();
        }
      }, b1 = W([w(0, Z)], b1);
    }
  });
function Xet(e) {
  if (e === void 0) return;
  const t = Number(e);
  return Number.isFinite(t) ? t : void 0;
}
function Qet(e) {
  return e === "off" || e === "on" || e === "fallback" || e === "override" ? e : "override";
}
function ml(e, t, n) {
  const r = e.inspect(t);
  return r.userLocalValue ?? r.defaultValue ?? n;
}
var R1,
  Zet = g({
    "mcpProcessProxyService.js"() {
      "use strict";

      p(), ot(), qi(), ks(), R1 = class {
        constructor(e, t, n) {
          this.nativeHostMainService = e, this.requestService = t, this.configurationService = n;
        }
        resolveProxy(e) {
          return this.nativeHostMainService.resolveProxy(Xet(e.windowId), e.url);
        }
        lookupAuthorization(e) {
          return this.nativeHostMainService.lookupAuthorization(void 0, e);
        }
        lookupKerberosAuthorization(e) {
          return this.requestService.lookupKerberosAuthorization(e);
        }
        loadCertificates() {
          return this.requestService.loadCertificates();
        }
        async getProxyConfig() {
          return {
            proxyUrl: ml(this.configurationService, "http.proxy", void 0),
            proxySupport: Qet(ml(this.configurationService, "http.proxySupport", "override")),
            noProxy: r$(ml(this.configurationService, "http.noProxy", [])),
            useHostProxy: ml(this.configurationService, "http.useLocalProxyConfiguration", !0),
            fetchAdditionalSupport: ml(this.configurationService, "http.fetchAdditionalSupport", !0),
            systemCertificates: ml(this.configurationService, "http.systemCertificates", !0),
            experimentalSystemCertificatesV2: ml(this.configurationService, "http.experimental.systemCertificatesV2", !1)
          };
        }
      }, R1 = W([w(0, Ss), w(1, mi), w(2, lt)], R1);
    }
  }),
  Wfe,
  Gu,
  s2 = g({
    "sign.js"() {
      "use strict";

      p(), ne(), Wfe = "signService", Gu = Q(Wfe);
    }
  });
function C1(e) {
  return typeof e == "object" && e !== null && "prefix" in e && typeof e.prefix == "string";
}
var ett = g({
    "storageIpc.js"() {
      "use strict";

      p(), no(), re(), j(), at();
    }
  }),
  i2,
  Bfe,
  ttt = g({
    "storageIpc.js"() {
      "use strict";

      p(), re(), j(), at(), LT(), ett(), Op(), Cn(), i2 = class X5e extends Y {
        constructor(t, n) {
          super(), this.logService = t, this.storageMainService = n, this.onDidChangeApplicationStorageEmitter = this._register(new N()), this.mapProfileToOnDidChangeProfileStorageEmitter = new Map(), this.mapWorkspaceToOnDidChangeWorkspaceStorageEmitter = new Map(), this.registerStorageChangeListeners(n.applicationStorage, this.onDidChangeApplicationStorageEmitter);
        }
        registerStorageChangeListeners(t, n) {
          this._register(O.debounce(t.onDidChangeStorage, (r, s) => (r ? r.push(s) : r = [s], r), X5e.STORAGE_CHANGE_DEBOUNCE_TIME)(r => {
            r.length && n.fire(this.serializeStorageChangeEvents(r, t));
          }));
        }
        serializeStorageChangeEvents(t, n) {
          const r = new Map(),
            s = new Set();
          return t.forEach(i => {
            const a = n.get(i.key);
            typeof a == "string" ? r.set(i.key, a) : s.add(i.key);
          }), {
            changed: Array.from(r.entries()),
            deleted: Array.from(s.values())
          };
        }
        listen(t, n, r) {
          switch (n) {
            case "onDidChangeStorage":
              {
                const s = r.profile ? eo(r.profile) : void 0,
                  i = Up(r.workspace);
                if (i) {
                  let o = this.mapWorkspaceToOnDidChangeWorkspaceStorageEmitter.get(i.id);
                  return o || (o = this._register(new N()), this.registerStorageChangeListeners(this.storageMainService.workspaceStorage(i), o), this.mapWorkspaceToOnDidChangeWorkspaceStorageEmitter.set(i.id, o)), o.event;
                }
                if (!s) return this.onDidChangeApplicationStorageEmitter.event;
                let a = this.mapProfileToOnDidChangeProfileStorageEmitter.get(s.id);
                return a || (a = this._register(new N()), this.registerStorageChangeListeners(this.storageMainService.profileStorage(s), a), this.mapProfileToOnDidChangeProfileStorageEmitter.set(s.id, a)), a.event;
              }
          }
          throw new Error(`Event not found: ${n}`);
        }
        async call(t, n, r) {
          let s = {
            profile: void 0,
            workspace: void 0
          };
          if (Array.isArray(r)) {
            if (!new Set(["cursorDiskKVGet", "cursorDiskKVGetBatch", "cursorDiskKVSet", "cursorDiskKVSetIfAbsent", "cursorDiskKVReplaceIfEquals", "cursorDiskKVGetWithLogs", "cursorDiskKVSetBinary", "cursorDiskKVSetBinaryBatch", "cursorDiskKVSetBatch", "cursorDiskKVGetBinary", "cursorDiskKVDelete", "collectionBulkInsert", "collectionUpsertIfPreferred", "collectionDeleteMany", "collectionQuery"]).has(n)) throw new Error(`Unexpected array argument for command: ${n}`);
            const [d, u] = r;
            s = {
              profile: d,
              workspace: u
            };
          } else s = r;
          const i = s.profile ? eo(s.profile) : void 0,
            a = Up(s.workspace),
            o = await this.withStorageInitialized(i, a);
          if (Array.isArray(r)) switch (n) {
            case "collectionBulkInsert":
              {
                const [,, l, d] = r;
                return o.collectionBulkInsert(l, d);
              }
            case "collectionUpsertIfPreferred":
              {
                const [,, l, d] = r;
                return o.collectionUpsertIfPreferred(l, d);
              }
            case "collectionDeleteMany":
              {
                const [,, l, d] = r;
                return o.collectionDeleteMany(l, d);
              }
            case "collectionQuery":
              {
                const [,, l, d] = r;
                return o.collectionQuery(l, d);
              }
            case "cursorDiskKVGet":
              {
                const [,, l] = r;
                return o.cursorDiskKVGet(l);
              }
            case "cursorDiskKVGetBatch":
              {
                const [,, l] = r;
                return o.cursorDiskKVGetBatch(l);
              }
            case "cursorDiskKVGetWithLogs":
              {
                const [,, l] = r;
                return o.cursorDiskKVGetWithLogs(l);
              }
            case "cursorDiskKVSet":
              {
                const [,, l, d] = r;
                return o.cursorDiskKVSet(l, d);
              }
            case "cursorDiskKVSetIfAbsent":
              {
                const [,, l, d] = r;
                return o.cursorDiskKVSetIfAbsent(l, d);
              }
            case "cursorDiskKVReplaceIfEquals":
              {
                const [,, l, d, u] = r;
                return o.cursorDiskKVReplaceIfEquals(l, d, u);
              }
            case "cursorDiskKVSetBinary":
              {
                const [,, l, d] = r;
                return o.cursorDiskKVSetBinary(l, d);
              }
            case "cursorDiskKVSetBinaryBatch":
              {
                const [,, l] = r,
                  d = l.map(([u, m]) => m instanceof ie ? [u, m.buffer] : [u, m]);
                return o.cursorDiskKVSetBinaryBatch(d);
              }
            case "cursorDiskKVSetBatch":
              {
                const [,, l, d] = r;
                return o.cursorDiskKVSetBatch(l.map(([u, m]) => [u, m ?? void 0]), d ?? void 0);
              }
            case "cursorDiskKVGetBinary":
              {
                const [,, l] = r;
                return o.cursorDiskKVGetBinary(l);
              }
            case "cursorDiskKVDelete":
              {
                const [,, l, d] = r;
                return o.cursorDiskKVDelete(l, d);
              }
            default:
              throw new Error(`Call not found: ${n}`);
          }
          switch (n) {
            case "getItems":
              return Array.from(o.items.entries());
            case "updateItems":
              {
                const l = s;
                if (l.insert) for (const [d, u] of l.insert) o.set(d, u);
                l.delete?.forEach(d => o.delete(d));
                break;
              }
            case "optimize":
              {
                const l = s;
                return o.optimize({
                  incrementalPages: l.incrementalPages,
                  checkpointWal: l.checkpointWal
                });
              }
            case "getStorageStats":
              return o.getStorageStats();
            case "getVacuumState":
              return o.getVacuumState();
            case "getStorageSizeBreakdown":
              return o.getStorageSizeBreakdown(pWe(s.payload));
            case "cancelStorageSizeBreakdown":
              return o.cancelStorageSizeBreakdown();
            case "isUsed":
              {
                const l = s.payload;
                if (typeof l == "string") return this.storageMainService.isUsed(l);
              }
            case "cursorDiskKVClearPrefix":
              {
                if (!C1(s)) throw new Error("Invalid request for cursorDiskKVClearPrefix");
                const l = s;
                return o.cursorDiskKVClearPrefix(l.prefix);
              }
            case "cursorDiskKVGetPrefix":
              {
                if (!C1(s)) throw new Error("Invalid request for cursorDiskKVGetPrefix");
                const l = s;
                return o.cursorDiskKVGetPrefix(l.prefix);
              }
            case "cursorDiskKVGetPrefixKeys":
              {
                if (!C1(s)) throw new Error("Invalid request for cursorDiskKVGetPrefixKeys");
                const l = s;
                return o.cursorDiskKVGetPrefixKeys(l.prefix);
              }
            case "cursorDiskKVGetPrefixBinary":
              {
                if (!C1(s)) throw new Error("Invalid request for cursorDiskKVGetPrefixBinary");
                const l = s;
                return o.cursorDiskKVGetPrefixBinary(l.prefix);
              }
            default:
              throw new Error(`Call not found: ${n}`);
          }
        }
        async withStorageInitialized(t, n) {
          let r;
          n ? r = this.storageMainService.workspaceStorage(n) : t ? r = this.storageMainService.profileStorage(t) : r = this.storageMainService.applicationStorage;
          try {
            await r.init();
          } catch (s) {
            this.logService.error(`StorageIPC#init: Unable to init ${n ? "workspace" : t ? "profile" : "application"} storage due to ${s}`);
          }
          return r;
        }
      }, i2.STORAGE_CHANGE_DEBOUNCE_TIME = 100, Bfe = i2;
    }
  }),
  Gfe,
  Vfe,
  pl,
  a2,
  o2 = g({
    "shutdownHangWatchdog.js"() {
      "use strict";

      p(), ne(), Gfe = "cursor.shutdownHangWatchdog.darwinSigkillEnabled", Vfe = "cursor.shutdownHangWatchdog.config", pl = {
        perJoinerWarnMs: 2e3,
        fireOnWillShutdownTotalMs: 3e3,
        processExitTotalMs: 5e3
      }, a2 = Q("shutdownHangWatchdogService");
    }
  }),
  I1,
  ntt = g({
    "shutdownHangWatchdogService.js"() {
      "use strict";

      p(), ih(), j(), te(), zn(), o2(), I1 = class extends Y {
        constructor(e, t) {
          super(), this.applicationStorageMainService = e, this.logService = t;
        }
        _takeSnapshot() {
          return {
            config: this._readConfig(),
            records: []
          };
        }
        _getOrTakeSnapshot() {
          return this._snapshot || (this._snapshot = this._takeSnapshot()), this._snapshot;
        }
        _readConfig() {
          const e = this.applicationStorageMainService.get(Vfe, -1);
          if (typeof e != "string" || e.length === 0) return pl;
          try {
            const t = JSON.parse(e);
            return !t || typeof t != "object" ? pl : {
              perJoinerWarnMs: this._coerceMs(t.perJoinerWarnMs, pl.perJoinerWarnMs),
              fireOnWillShutdownTotalMs: this._coerceMs(t.fireOnWillShutdownTotalMs, pl.fireOnWillShutdownTotalMs),
              processExitTotalMs: this._coerceMs(t.processExitTotalMs, pl.processExitTotalMs)
            };
          } catch (t) {
            return this.logService.warn("[ShutdownHangWatchdog] Failed to parse mirrored dynamic config, using defaults", t), pl;
          }
        }
        _coerceMs(e, t) {
          return typeof e != "number" || !Number.isFinite(e) || e < 0 ? t : e;
        }
        armProcessExitWatchdog() {
          this._snapshot = this._takeSnapshot();
          const {
              config: e
            } = this._snapshot,
            t = e.processExitTotalMs;
          if (t <= 0) return ge(() => {});
          const n = Date.now(),
            r = setTimeout(() => {
              const s = Date.now() - n,
                i = this._snapshot?.records ?? [],
                a = i.filter(o => o.completedAtMs === void 0).map(o => o.id);
              this.logService.warn(`[ShutdownHangWatchdog] quit exceeded budget of ${t}ms (elapsed=${s}ms)`), this._captureShutdownHangEvent({
                phase: "quit",
                elapsedMs: s,
                thresholdMs: t,
                pendingJoinerIds: a,
                joinerTimings: this._toJoinerTimings(i)
              });
            }, t);
          return r.unref?.(), ge(() => {
            clearTimeout(r);
          });
        }
        wrapJoiner(e, t) {
          const {
              config: n,
              records: r
            } = this._getOrTakeSnapshot(),
            s = {
              id: e,
              startMs: Date.now(),
              completedAtMs: void 0,
              warnedAtMs: void 0
            };
          r.push(s);
          const i = setTimeout(() => {
            if (s.completedAtMs !== void 0) return;
            s.warnedAtMs = Date.now();
            const a = s.warnedAtMs - s.startMs;
            this.logService.warn(`[ShutdownHangWatchdog] will-shutdown joiner '${e}' slow: elapsed=${a}ms threshold=${n.perJoinerWarnMs}ms`);
          }, n.perJoinerWarnMs);
          return i.unref?.(), t.finally(() => {
            s.completedAtMs = Date.now(), clearTimeout(i);
          });
        }
        async wrapFireOnWillShutdown(e) {
          const {
              config: t,
              records: n
            } = this._getOrTakeSnapshot(),
            r = Date.now();
          let s = !1;
          const i = setTimeout(() => {
            s = !0;
            const a = Date.now() - r,
              o = n.filter(l => l.completedAtMs === void 0).map(l => l.id);
            this.logService.warn(`[ShutdownHangWatchdog] fireOnWillShutdown exceeded budget of ${t.fireOnWillShutdownTotalMs}ms (elapsed=${a}ms, pending=${o.join(",")})`), this._captureShutdownHangEvent({
              phase: "fireOnWillShutdown",
              elapsedMs: a,
              thresholdMs: t.fireOnWillShutdownTotalMs,
              pendingJoinerIds: o,
              joinerTimings: this._toJoinerTimings(n)
            });
          }, t.fireOnWillShutdownTotalMs);
          i.unref?.();
          try {
            await e();
          } finally {
            clearTimeout(i), s && this.logService.warn("[ShutdownHangWatchdog] fireOnWillShutdown eventually completed after watchdog fired");
          }
        }
        _toJoinerTimings(e) {
          return e.map(t => ({
            id: t.id,
            ms: t.completedAtMs !== void 0 ? t.completedAtMs - t.startMs : null
          }));
        }
        _captureShutdownHangEvent(e) {
          try {
            const t = Ar();
            if (!t) return;
            t.captureEvent({
              level: "warning",
              exception: {
                values: [{
                  type: "ShutdownHang",
                  value: `Shutdown phase '${e.phase}' exceeded ${e.thresholdMs}ms (elapsed=${e.elapsedMs}ms)`
                }]
              },
              tags: {
                "shutdown.phase": e.phase,
                "shutdown.reason": "QUIT"
              },
              contexts: {
                shutdown: {
                  elapsed_ms: e.elapsedMs,
                  threshold_ms: e.thresholdMs,
                  pending_joiner_count: e.pendingJoinerIds.length,
                  pending_joiners: e.pendingJoinerIds,
                  joiner_count: e.joinerTimings.length,
                  joiner_timings_json: JSON.stringify(e.joinerTimings)
                }
              }
            });
          } catch (t) {
            this.logService.warn("[ShutdownHangWatchdog] Failed to emit Sentry event", t);
          }
        }
      }, I1 = W([w(0, vn), w(1, Z)], I1);
    }
  });
function rtt(e) {
  return Math.min(e.pingIntervalMs + Yfe, e.blockThresholdMs - e.pingIntervalMs);
}
function stt(e, t, n) {
  !n && e.episode && !e.episode.allSuspended || (e.lastResponsiveAt = t), n && e.episode && (e.episode.allSuspended = !0);
}
var c2,
  $fe,
  l2,
  jfe,
  Hfe,
  qfe,
  Kfe,
  zfe,
  Yfe,
  d2,
  Jfe,
  Xfe,
  u2,
  La,
  itt = g({
    "rendererPing.js"() {
      "use strict";

      p(), c2 = "cursor.rendererPing.config", $fe = "vscode:rendererPing", l2 = "vscode:rendererPong", jfe = "vscode:rendererBlockedAnalytics", Hfe = 15e3, qfe = 3e3, Kfe = 6e4, zfe = 1e3, Yfe = 5e3, d2 = 5e3, Jfe = 3e5, Xfe = 1e3, u2 = .05, La = {
        enabled: !1,
        pingIntervalMs: 5e3,
        blockThresholdMs: Hfe,
        collectStackTraces: !0
      };
    }
  });
function Sf(e) {
  let t = 0;
  for (const n of e.split(`
`)) n.startsWith(Zfe) && t++;
  return t;
}
function att(e) {
  return Sf(e) <= 2;
}
async function ott({
  collectProbe: e,
  shouldStop: t
}) {
  const n = new Map(),
    r = Date.now();
  for (; !(t() || Date.now() - r >= A1 || (await Rn(p2), t()));) {
    const d = A1 - (Date.now() - r);
    if (d <= 0) break;
    const u = await e(d);
    if (u.kind === "stack") u.stack && n.set(u.stack, (n.get(u.stack) ?? 0) + 1);else if (u.kind !== "unsupported" || u.wallMs >= m2) break;
  }
  let s,
    i = -1,
    a = 0;
  for (const [d, u] of n) {
    if (u < 2) continue;
    const m = Sf(d);
    (m > i || m === i && u > a) && (s = d, i = m, a = u);
  }
  if (s !== void 0) return s;
  let o,
    l = 0;
  for (const [d, u] of n) u > l && Math.round(u * 100 / Qfe) > 20 && (o = d, l = u);
  return o;
}
var m2,
  p2,
  A1,
  Qfe,
  Zfe,
  ctt = g({
    "rendererStackRetry.js"() {
      "use strict";

      p(), le(), m2 = 5, p2 = 1e3, A1 = 1e4, Qfe = Math.round(A1 / p2), Zfe = "    at ";
    }
  });
import { powerMonitor as ltt } from "electron";