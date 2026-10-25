var vet = g({
    "glass.electron-main.contribution.js"() {
      "use strict";

      p(), jO(), au(), Xge(), Qge(), Zge(), HZe(), zZe(), JZe(), set(), fet();
    }
  }),
  Da,
  XO,
  QO,
  Js = g({
    "policy.js"() {
      "use strict";

      p(), re(), oT(), j(), ne(), Da = Q("policy"), XO = class extends Y {
        constructor() {
          super(...arguments), this.policyDefinitions = {}, this.policies = new Map(), this._onDidChange = this._register(new N()), this.onDidChange = this._onDidChange.event;
        }
        async updatePolicyDefinitions(e) {
          const t = Object.keys(this.policyDefinitions).length;
          return this.policyDefinitions = {
            ...e,
            ...this.policyDefinitions
          }, t !== Object.keys(this.policyDefinitions).length && (await this._updatePolicyDefinitions(this.policyDefinitions)), ec.reduce(this.policies.entries(), (n, [r, s]) => ({
            ...n,
            [r]: s
          }), {});
        }
        getPolicyValue(e) {
          return this.policies.get(e);
        }
        serialize() {
          return ec.reduce(Object.entries(this.policyDefinitions), (e, [t, n]) => ({
            ...e,
            [t]: {
              definition: n,
              value: this.policies.get(t)
            }
          }), {});
        }
      }, QO = class {
        constructor() {
          this.onDidChange = O.None, this.policyDefinitions = {};
        }
        async updatePolicyDefinitions() {
          return {};
        }
        getPolicyValue() {}
        serialize() {}
      };
    }
  });
async function Tet(e, t, n, r, s) {
  try {
    const i = await import("@vscode/spdlog");
    i.setFlushOn(0);
    const a = await i.createAsyncRotatingLogger(e, t, n, r);
    return s ? a.clearFormatters() : a.setPattern("%Y-%m-%d %H:%M:%S.%e [%l] %v"), a;
  } catch (i) {
    console.error(i);
  }
  return null;
}
function Efe(e, t, n) {
  switch (t) {
    case an.Trace:
      e.trace(n);
      break;
    case an.Debug:
      e.debug(n);
      break;
    case an.Info:
      e.info(n);
      break;
    case an.Warning:
      e.warn(n);
      break;
    case an.Error:
      e.error(n);
      break;
    case an.Off:
      break;
    default:
      throw new Error(`Invalid log level ${t}`);
  }
}
function bfe(e, t) {
  switch (t) {
    case an.Trace:
      e.setLevel(0);
      break;
    case an.Debug:
      e.setLevel(1);
      break;
    case an.Info:
      e.setLevel(2);
      break;
    case an.Warning:
      e.setLevel(3);
      break;
    case an.Error:
      e.setLevel(4);
      break;
    case an.Off:
      e.setLevel(6);
      break;
    default:
      throw new Error(`Invalid log level ${t}`);
  }
}
var Rfe,
  ket = g({
    "spdlogLog.js"() {
      "use strict";

      p(), Wt(), te(), Rfe = class extends ik {
        constructor(e, t, n, r, s) {
          super(), this.buffer = [], this.setLevel(s), this._loggerCreationPromise = this._createSpdLogLogger(e, t, n, r), this._register(this.onDidChangeLogLevel(i => {
            this._logger && bfe(this._logger, i);
          }));
        }
        async _createSpdLogLogger(e, t, n, r) {
          const s = n ? 6 : 1,
            i = 30 / s * kc.MB,
            a = await Tet(e, t, i, s, r);
          if (a) {
            this._logger = a, bfe(this._logger, this.getLevel());
            for (const {
              level: o,
              message: l
            } of this.buffer) Efe(this._logger, o, l);
            this.buffer = [];
          }
        }
        log(e, t) {
          this._logger ? Efe(this._logger, e, t) : this.getLevel() <= e && this.buffer.push({
            level: e,
            message: t
          });
        }
        flush() {
          this._logger ? this.flushLogger() : this._loggerCreationPromise.then(() => this.flushLogger());
        }
        dispose() {
          this._logger ? this.disposeLogger() : this._loggerCreationPromise.then(() => this.disposeLogger()), super.dispose();
        }
        flushLogger() {
          this._logger && this._logger.flush();
        }
        disposeLogger() {
          this._logger && (this._logger.drop(), this._logger = void 0);
        }
      };
    }
  }),
  Cfe,
  yet = g({
    "loggerService.js"() {
      "use strict";

      p(), Bn(), te(), ket(), Cfe = class extends w8 {
        doCreateLogger(e, t, n) {
          return new Rfe(St(), e.fsPath, !n?.donotRotate, !!n?.donotUseFormatters, t);
        }
      };
    }
  }),
  Oa,
  Ife,
  No = g({
    "loggerService.js"() {
      "use strict";

      p(), mr(), re(), ne(), te(), yet(), Oa = fd, Ife = class extends Cfe {
        constructor() {
          super(...arguments), this.loggerResourcesByWindow = new Xn();
        }
        createLogger(e, t, n) {
          n !== void 0 && this.loggerResourcesByWindow.set(this.toResource(e), n);
          try {
            return super.createLogger(e, t);
          } catch (r) {
            throw this.loggerResourcesByWindow.delete(this.toResource(e)), r;
          }
        }
        registerLogger(e, t) {
          t !== void 0 && this.loggerResourcesByWindow.set(e.resource, t), super.registerLogger(e);
        }
        deregisterLogger(e) {
          this.loggerResourcesByWindow.delete(e), super.deregisterLogger(e);
        }
        getGlobalLoggers() {
          const e = [];
          for (const t of super.getRegisteredLoggers()) this.loggerResourcesByWindow.has(t.resource) || e.push(t);
          return e;
        }
        getOnDidChangeLogLevelEvent(e) {
          return O.filter(this.onDidChangeLogLevel, t => k8(t) || this.isInterestedLoggerResource(t[0], e));
        }
        getOnDidChangeVisibilityEvent(e) {
          return O.filter(this.onDidChangeVisibility, ([t]) => this.isInterestedLoggerResource(t, e));
        }
        getOnDidChangeLoggersEvent(e) {
          return O.filter(O.map(this.onDidChangeLoggers, t => ({
            added: [...t.added].filter(r => this.isInterestedLoggerResource(r.resource, e)),
            removed: [...t.removed].filter(r => this.isInterestedLoggerResource(r.resource, e))
          })), t => t.added.length > 0 || t.removed.length > 0);
        }
        deregisterLoggers(e) {
          for (const [t, n] of this.loggerResourcesByWindow) n === e && this.deregisterLogger(t);
        }
        isInterestedLoggerResource(e, t) {
          const n = this.loggerResourcesByWindow.get(e);
          return n === void 0 || n === t;
        }
        dispose() {
          super.dispose(), this.loggerResourcesByWindow.clear();
        }
      };
    }
  }),
  v1,
  ZO,
  e2,
  wet = g({
    "sharedProcess.js"() {
      "use strict";

      p(), v1 = {
        exit: "vscode:electron-main->shared-process=exit",
        ipcReady: "vscode:shared-process->electron-main=ipc-ready",
        initDone: "vscode:shared-process->electron-main=init-done"
      }, ZO = {
        request: "vscode:createSharedProcessChannelConnection",
        response: "vscode:createSharedProcessChannelConnectionResult"
      }, e2 = {
        request: "vscode:createSharedProcessRawConnection",
        response: "vscode:createSharedProcessRawConnectionResult"
      };
    }
  }),
  T1,
  Eet = g({
    "sharedProcess.js"() {
      "use strict";

      p(), gr(), le(), j(), ze(), Vt(), te(), Ws(), Js(), No(), Hi(), tC(), tt(), wet(), re(), T1 = class extends Y {
        constructor(e, t, n, r, s, i, a, o, l, d) {
          super(), this.machineId = e, this.macMachineId = t, this.sqmId = n, this.devDeviceId = r, this.environmentMainService = s, this.userDataProfilesService = i, this.lifecycleMainService = a, this.logService = o, this.loggerMainService = l, this.policyService = d, this.firstWindowConnectionBarrier = new ed(), this.utilityProcess = void 0, this.utilityProcessLogListener = this._register(new Ot()), this._onDidCrash = this._register(new N()), this.onDidCrash = this._onDidCrash.event, this._whenReady = void 0, this._whenIpcReady = void 0, this.registerListeners();
        }
        registerListeners() {
          ke.on(ZO.request, (e, t) => this.onWindowConnection(e, t, ZO.response)), ke.on(e2.request, (e, t) => this.onWindowConnection(e, t, e2.response)), this._register(this.lifecycleMainService.onWillShutdown(() => this.onWillShutdown()));
        }
        async onWindowConnection(e, t, n) {
          this.logService.trace(`[SharedProcess] onWindowConnection for: ${n}`), this.firstWindowConnectionBarrier.isOpen() || this.firstWindowConnectionBarrier.open(), await this.whenReady();
          const r = await this.connect(n);
          if (e.sender.isDestroyed()) return r.close();
          e.sender.postMessage(n, t, [r]);
        }
        onWillShutdown() {
          this.logService.trace("[SharedProcess] onWillShutdown"), this.utilityProcess?.postMessage(v1.exit), this.utilityProcess = void 0;
        }
        preWarm() {
          this.firstWindowConnectionBarrier.isOpen() || (this.logService.trace("[SharedProcess] preWarm: starting early spawn before first window connection"), this.firstWindowConnectionBarrier.open(), this.whenReady());
        }
        whenReady() {
          return this._whenReady || (this._whenReady = (async () => {
            await this.whenIpcReady;
            const e = new br();
            this.utilityProcess?.once(v1.initDone, () => e.complete()), await e.p, this.utilityProcessLogListener.clear(), this.logService.trace("[SharedProcess] Overall ready");
          })()), this._whenReady;
        }
        get whenIpcReady() {
          return this._whenIpcReady || (this._whenIpcReady = (async () => {
            await this.firstWindowConnectionBarrier.wait(), this.createUtilityProcess();
            const e = new br();
            this.utilityProcess?.once(v1.ipcReady, () => e.complete()), await e.p, this.logService.trace("[SharedProcess] IPC ready");
          })()), this._whenIpcReady;
        }
        createUtilityProcess() {
          this.logService.trace("[SharedProcess] createUtilityProcess: spawning utility process"), this.utilityProcess = this._register(new cr(this.logService, this.lifecycleMainService)), this.utilityProcessLogListener.value = this.utilityProcess.onMessage(n => {
            typeof n.warning == "string" ? this.logService.warn(n.warning) : typeof n.error == "string" && this.logService.error(n.error);
          });
          const e = U8e(this.environmentMainService.args, this.environmentMainService.isBuilt);
          let t;
          e.port !== null && (t = ["--nolazy", "--experimental-network-inspection"], e.break ? t.push(`--inspect-brk=${e.port}`) : t.push(`--inspect=${e.port}`)), this.utilityProcess.start({
            processTitle: "shared-process",
            type: "shared-process",
            entryPoint: "vs/code/electron-utility/sharedProcess/sharedProcessMain",
            payload: this.createSharedProcessConfiguration(),
            respondToAuthRequestsFromMainProcess: !0,
            execArgv: t
          }), this._register(this.utilityProcess.onCrash(() => this._onDidCrash.fire()));
        }
        createSharedProcessConfiguration() {
          return {
            machineId: this.machineId,
            macMachineId: this.macMachineId,
            sqmId: this.sqmId,
            devDeviceId: this.devDeviceId,
            codeCachePath: this.environmentMainService.codeCachePath,
            profiles: {
              home: this.userDataProfilesService.profilesHome,
              all: this.userDataProfilesService.profiles
            },
            args: this.environmentMainService.args,
            logLevel: this.loggerMainService.getLogLevel(),
            loggers: this.loggerMainService.getGlobalLoggers(),
            policiesData: this.policyService.serialize()
          };
        }
        async connect(e) {
          return await this.whenIpcReady, Hl(this.utilityProcess).connect(e);
        }
      }, T1 = W([w(4, je), w(5, Fs), w(6, ft), w(7, Z), w(8, Oa), w(9, Da)], T1);
    }
  });
function bet(e) {
  if (e === _f.ipcReady) return "ipcReady";
  if (e === _f.initDone) return "initDone";
}
function Ret(e) {
  return typeof e == "object" && e !== null && "type" in e && e.type === _f.initFailed && "error" in e && typeof e.error == "string";
}
function Cet(e, t) {
  const n = [...e.filter(r => t - r <= t2), t];
  return n.length > Afe ? {
    restartAfterMs: null,
    recentTimestampsMs: n
  } : {
    restartAfterMs: Math.min(1e3 * 2 ** (n.length - 1), Mfe),
    recentTimestampsMs: n
  };
}
var _f,
  k1,
  Iet,
  Aet,
  t2,
  Afe,
  Mfe,
  Pfe,
  Met = g({
    "conversationSearchProcess.js"() {
      "use strict";

      p(), at(), _f = {
        exit: "vscode:electron-main->conversation-search=exit",
        ipcReady: "vscode:conversation-search->electron-main=ipc-ready",
        initDone: "vscode:conversation-search->electron-main=init-done",
        initFailed: "vscode:conversation-search->electron-main=init-failed"
      }, k1 = {
        request: "vscode:createConversationSearchProcessConnection",
        response: "vscode:createConversationSearchProcessConnectionResult"
      }, Iet = 256 * 1024, Aet = 512 * 1024, t2 = 600 * 1e3, Afe = 5, Mfe = 6e4, Pfe = 3e4;
    }
  }),
  Nfe,
  S1,
  Pet = g({
    "conversationSearchProcess.js"() {
      "use strict";

      p(), le(), j(), tt(), gr(), Le(), ze(), Vt(), te(), No(), Hi(), Met(), Nfe = "vs/code/electron-utility/conversationSearch/conversationSearchMain", S1 = class extends Y {
        constructor(e, t, n, r) {
          super(), this.environmentMainService = e, this.lifecycleMainService = t, this.logService = n, this.utilityProcessRef = this._register(new Ot()), this.processListeners = this._register(new Ot()), this.readySignals = new Map(), this.recentRestartTimestampsMs = [], this.restartCount = 0, this.crashHandled = !1, this.gaveUp = !1, this.shuttingDown = !1, this.processLogger = this._register(r.createLogger("conversationSearch", {
            name: E(1844, null)
          })), this._register(ge(() => this.clearRestartTimer())), ke.on(k1.request, (s, i) => void this.onWindowConnection(s, i)), this._register(this.lifecycleMainService.onWillShutdown(() => this.onWillShutdown()));
        }
        async onWindowConnection(e, t) {
          if (this.gaveUp) {
            this.rejectConnection(e, t);
            return;
          }
          try {
            const n = await this.connect();
            if (e.sender.isDestroyed()) {
              n.close();
              return;
            }
            e.sender.postMessage(k1.response, t, [n]);
          } catch (n) {
            this.logService.error("[ConversationSearchProcess] renderer connection failed", n), this.rejectConnection(e, t);
          }
        }
        rejectConnection(e, t) {
          e.sender.isDestroyed() || e.sender.postMessage(k1.response, t);
        }
        whenReady() {
          return this.shuttingDown ? Promise.reject(new Error("[ConversationSearchProcess] application is shutting down")) : this.gaveUp ? Promise.reject(new Error("[ConversationSearchProcess] restart budget exhausted")) : (this.readyPromise === void 0 && (this.readyPromise = (async () => {
            this.restartBackoff !== void 0 && (await this.restartBackoff.p), this.prepareStartup();
            const e = this.waitForSignal("ipcReady"),
              t = this.waitForSignal("initDone");
            this.startUtilityProcess(), await this.waitForColdStartSignal(e, "ipcReady"), await this.waitForColdStartSignal(t, "initDone");
          })()), this.readyPromise);
        }
        prepareStartup() {
          this.readySignals = new Map(), this.crashHandled = !1;
        }
        waitForSignal(e) {
          let t = this.readySignals.get(e);
          return t === void 0 && (t = new br(), this.readySignals.set(e, t)), t;
        }
        async waitForColdStartSignal(e, t) {
          let n;
          const r = new Promise((s, i) => {
            n = setTimeout(() => i(new Error(`[ConversationSearchProcess] timed out waiting for ${t}`)), Pfe);
          });
          try {
            await Promise.race([e.p, r]);
          } catch (s) {
            throw this.processLogger.error(`[ConversationSearchProcess] ${t} wait failed`, s), this.handleCrash(!0), s;
          } finally {
            n !== void 0 && clearTimeout(n);
          }
        }
        startUtilityProcess() {
          const e = new cr(this.logService, this.lifecycleMainService);
          this.utilityProcessRef.value = e;
          const t = new Te();
          this.processListeners.value = t, t.add(e.onMessage(s => {
            const i = bet(s);
            if (i !== void 0) {
              this.waitForSignal(i).complete();
              return;
            }
            if (Ret(s)) {
              for (const a of this.readySignals.values()) a.error(new Error(s.error));
              return;
            }
            typeof s == "object" && s !== null && "warning" in s && typeof s.warning == "string" && this.processLogger.warn(s.warning);
          })), t.add(e.onSpawn(s => this.processLogger.info(`[ConversationSearchProcess] spawned pid=${s ?? "<unknown>"}`))), t.add(e.onStdout(s => this.logOutput("stdout", s))), t.add(e.onStderr(s => this.logOutput("stderr", s))), t.add(e.onExit(s => {
            this.processLogger.info(`[ConversationSearchProcess] exited pid=${s.pid} code=${s.code} signal=${s.signal}`), this.shuttingDown || this.handleCrash(!1);
          })), t.add(e.onCrash(s => {
            this.processLogger.error(`[ConversationSearchProcess] crashed pid=${s.pid} code=${s.code} reason=${s.reason}`), this.handleCrash(!1);
          }));
          const n = {
            userDataPath: this.environmentMainService.userDataPath,
            restartCount: this.restartCount
          };
          e.start({
            processTitle: "conversation-search",
            type: "conversation-search",
            entryPoint: Nfe,
            payload: n,
            respondToAuthRequestsFromMainProcess: !0
          }) || (this.logService.error("[ConversationSearchProcess] failed to start utility process"), this.handleCrash(!0));
        }
        logOutput(e, t) {
          const n = t.trimEnd();
          n.length !== 0 && (e === "stderr" ? this.processLogger.warn(n) : this.processLogger.info(n));
        }
        handleCrash(e) {
          if (this.crashHandled || this.shuttingDown) return;
          this.crashHandled = !0, this.restartCount++;
          for (const s of this.readySignals.values()) s.cancel();
          this.processListeners.clear(), this.readyPromise = void 0;
          const t = this.utilityProcessRef.value;
          e && t?.kill(), this.utilityProcessRef.clear();
          const n = Cet(this.recentRestartTimestampsMs, Date.now());
          if (this.recentRestartTimestampsMs = n.recentTimestampsMs, n.restartAfterMs === null) {
            this.gaveUp = !0, this.processLogger.error(`[ConversationSearchProcess] gave up after ${n.recentTimestampsMs.length} failures within ${t2}ms`);
            return;
          }
          this.clearRestartTimer();
          const r = new br();
          this.restartBackoff = r, this.restartTimer = setTimeout(() => {
            this.restartTimer = void 0, this.restartBackoff === r && (this.restartBackoff = void 0), r.complete(), !this._store.isDisposed && !this.gaveUp && this.whenReady().catch(s => this.logService.error("[ConversationSearchProcess] restart failed", s));
          }, n.restartAfterMs);
        }
        clearRestartTimer() {
          this.restartTimer !== void 0 && (clearTimeout(this.restartTimer), this.restartTimer = void 0), this.restartBackoff?.cancel(), this.restartBackoff = void 0;
        }
        async connect() {
          return await this.whenReady(), Hl(this.utilityProcessRef.value).connect();
        }
        onWillShutdown() {
          this.shuttingDown = !0, this.clearRestartTimer();
          for (const e of this.readySignals.values()) e.cancel();
          this.readyPromise = void 0, this.utilityProcessRef.value?.postMessage(_f.exit), this.processListeners.clear(), this.utilityProcessRef.clear();
        }
      }, S1 = W([w(0, je), w(1, ft), w(2, Z), w(3, Oa)], S1);
    }
  });
function Net(e) {
  if (e === vf.ipcReady) return "ipcReady";
  if (e === vf.initDone) return "initDone";
}
function Det(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return t.type === Ofe && typeof t.phase == "string" && Ufe.has(t.phase) && typeof t.elapsedMs == "number" && typeof t.timestampMs == "number" && (t.message === void 0 || typeof t.message == "string") && (t.data === void 0 || typeof t.data == "object" && t.data !== null);
}
function Oet(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return t.type === vf.initFailed && typeof t.error == "string";
}
function Let(e, t) {
  return t - e > kf;
}
function Uet(e, t, n) {
  const s = [...e.filter(l => t - l <= kf), t];
  if (s.length > n.restartMaxPer10Min) return {
    restartAfterMs: null,
    recentTimestampsMs: s
  };
  const i = s.length,
    a = Math.pow(2, i - 1) * 1e3;
  return {
    restartAfterMs: Math.min(n.restartBackoffCapMs, a),
    recentTimestampsMs: s
  };
}
function xet(e, t, n, r) {
  return new Promise((s, i) => {
    let a = !1;
    const o = setTimeout(() => {
      a || (a = !0, clearTimeout(o), r?.(), i(new Error(n)));
    }, t);
    e.then(l => {
      a || (a = !0, clearTimeout(o), s(l));
    }, l => {
      a || (a = !0, clearTimeout(o), i(l));
    });
  });
}
var vf,
  Dfe,
  Ofe,
  Lfe,
  Ufe,
  n2,
  r2,
  Bu,
  Tf,
  kf,
  xfe = g({
    "mcpProcess.js"() {
      "use strict";

      p(), le(), vf = {
        exit: "vscode:electron-main->mcp-process=exit",
        ipcReady: "vscode:mcp-process->electron-main=ipc-ready",
        initDone: "vscode:mcp-process->electron-main=init-done",
        initFailed: "vscode:mcp-process->electron-main=init-failed"
      }, Dfe = class {
        constructor() {
          this.seenSignals = new Set(), this.waiters = new Map();
        }
        reset() {
          this.seenSignals.clear(), this.cancelAll();
        }
        hasSeen(e) {
          return this.seenSignals.has(e);
        }
        waitFor(e) {
          if (this.hasSeen(e)) {
            const r = new br();
            return r.complete(), r;
          }
          const t = this.waiters.get(e);
          if (t) return t;
          const n = new br();
          return this.waiters.set(e, n), n;
        }
        mark(e) {
          this.seenSignals.add(e);
          const t = this.waiters.get(e);
          t && (this.waiters.delete(e), t.complete());
        }
        markMessage(e) {
          const t = Net(e);
          return t && this.mark(t), t;
        }
        errorAll(e) {
          for (const t of this.waiters.values()) t.error(e);
          this.waiters.clear();
        }
        cancelAll() {
          for (const e of this.waiters.values()) e.cancel();
          this.waiters.clear();
        }
      }, Ofe = "vscode:mcp-process->electron-main=startup-diagnostic", Lfe = {
        entrypointLoaded: "entrypoint_loaded",
        configWaitStarted: "config_wait_started",
        configReceived: "config_received",
        mainEntered: "main_entered",
        beforeIpcReady: "before_ipc_ready",
        afterIpcReady: "after_ipc_ready",
        initServicesStart: "init_services_start",
        initServicesEnd: "init_services_end",
        initChannelsStart: "init_channels_start",
        initChannelsEnd: "init_channels_end",
        beforeInitDone: "before_init_done",
        afterInitDone: "after_init_done",
        initFailed: "init_failed"
      }, Ufe = new Set(Object.values(Lfe)), n2 = {
        request: "vscode:createMcpProcessChannelConnection",
        response: "vscode:createMcpProcessChannelConnectionResult"
      }, r2 = {
        request: "vscode:createMcpProcessRawConnection",
        response: "vscode:createMcpProcessRawConnectionResult"
      }, Bu = {
        diagnostics: "mcp.diagnostics",
        servers: "mcp.servers",
        lifecycle: "mcp.lifecycle",
        tools: "mcp.tools",
        snapshots: "mcp.snapshots",
        auth: "mcp.auth",
        elicitation: "mcp.elicitation",
        commandBridge: "mcpProcessCommandBridge",
        structuredLogs: "mcp.structuredLogs",
        experiments: "mcp.experiments",
        networkControls: "mcp.networkControls",
        networkResume: "mcp.networkResume",
        proxy: "mcp.proxy"
      }, Tf = {
        restartMaxPer10Min: 5,
        restartBackoffCapMs: 6e4,
        coldStartTimeoutMs: 6e4
      }, kf = 600 * 1e3;
    }
  });
import { existsSync as Fet } from "fs";
import { rgPath as Wet } from "@vscode/ripgrep";
function Ffe(e, t) {
  return t ? L(e, "resources", "helpers") : void 0;
}
function Bet(e, t) {
  const n = Ffe(e, t);
  if (n) return n;
  const r = U5;
  if (r && Bm) return L(e, ".build", "node", `v${r}`, `${Bm}-${tT}`);
}
function Get(e, t) {
  const n = "Path" in e && e.Path !== void 0 ? "Path" : "PATH",
    r = e[n] ?? "";
  return r.split(Qm).includes(t) ? e : {
    ...e,
    [n]: r.length > 0 ? `${r}${Qm}${t}` : t
  };
}
function Vet(e, t, n) {
  const r = Bet(t, n);
  return r ? Get(e, r) : e;
}
function y1(e) {
  for (const t of e) try {
    if (Fet(t)) return t;
  } catch {}
}
function $et(e) {
  return e.replace(/\bnode_modules\.asar\b/, "node_modules.asar.unpacked");
}
function jet(e, t, n = Wet) {
  const r = ee ? "cursorsandbox.exe" : "cursorsandbox",
    s = $et(n),
    i = Ffe(e, t);
  return i ? {
    sandboxHelperBinaryPath: y1([L(i, r)]),
    ripgrepBinaryPath: y1([L(i, "rg"), L(i, "rg.exe"), s])
  } : {
    sandboxHelperBinaryPath: y1([L(e, "node_modules", "@anysphere", "sandbox-helper", "bin", r)]),
    ripgrepBinaryPath: y1([s])
  };
}