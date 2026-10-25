Ice._devInstances = new Set(), Ice._devInstanceSeq = 0, Ice = re([C(7, wt), C(8, pi), C(9, nr), C(10, jh), C(11, qk), C(12, Mi), C(13, Ko), C(14, aP), C(15, ei), C(16, qt), C(17, N4), C(18, Gn), C(19, Jd), C(20, pzn), C(21, Ed), C(22, F2), C(23, rxt), C(24, Mc), C(25, _n)], Ice);
var Rtw = class extends Ee {
    constructor() {
      super(...arguments), this._extensionHostManagers = [], this._drainingManagers = new Set();
    }
    dispose() {
      for (const e of this._drainingManagers) e.dispose();
      this._drainingManagers.clear();
      for (let e = this._extensionHostManagers.length - 1; e >= 0; e--) {
        const t = this._extensionHostManagers[e];
        t.extensionHost.disconnect(), t.dispose();
      }
      this._extensionHostManagers = [], super.dispose();
    }
    add(e, t) {
      this._extensionHostManagers.push(new Mtw(e, t));
    }
    async stopAllInReverse() {
      for (; this._extensionHostManagers.length > 0;) {
        const e = this._extensionHostManagers.pop();
        await this._disconnectAndDispose(e);
      }
    }
    async stopOne(e) {
      const t = this._extensionHostManagers.findIndex(i => i.extensionHost === e);
      if (t < 0) return;
      const [n] = this._extensionHostManagers.splice(t, 1);
      await this._disconnectAndDispose(n);
    }
    async _disconnectAndDispose(e) {
      this._drainingManagers.add(e);
      try {
        await e.extensionHost.disconnect();
      } finally {
        this._drainingManagers.delete(e) && e.dispose();
      }
    }
    getByKind(e) {
      return this.filter(t => t.kind === e);
    }
    getByRunningLocation(e) {
      for (const t of this._extensionHostManagers) if (t.extensionHost.representsRunningLocation(e)) return t.extensionHost;
      return null;
    }
    *[Symbol.iterator]() {
      for (const e of this._extensionHostManagers) yield e.extensionHost;
    }
    map(e) {
      return this._extensionHostManagers.map(t => e(t.extensionHost));
    }
    every(e) {
      return this._extensionHostManagers.every(t => e(t.extensionHost));
    }
    filter(e) {
      return this._extensionHostManagers.filter(t => e(t.extensionHost)).map(t => t.extensionHost);
    }
  },
  Mtw = class {
    constructor(e, t) {
      this.extensionHost = e, this.disposableStore = t;
    }
    dispose() {
      Mk(this.disposableStore, this.extensionHost);
    }
  },
  DWm = class {
    constructor(e) {
      this.extensions = e;
    }
  },
  PWm = class {
    constructor(e) {
      this.extensions = e;
    }
  },
  UBa = class {
    constructor(e) {
      this.extensions = e;
    }
  },
  NDt = class {
    constructor(e, t, n) {
      this.toAdd = e, this.toRemove = t, this.options = n;
    }
  };
function Dtw(e) {
  return !!e.activationEvents?.some(t => t.startsWith("onResolveRemoteAuthority:"));
}
function Ptw(e) {
  if (!e || !e.includes("*")) return;
  const t = e.filter(n => n !== "*");
  return t.includes("onStartupFinished") || t.push("onStartupFinished"), t;
}
function Ltw(e, t, n) {
  return e || n ? !1 : t();
}
function $Ba(e, t, n) {
  if (t) for (const i of e) {
    if (!Bu.equals(i.identifier, RWm)) continue;
    if (i.extensionLocation.scheme === ft.vscodeRemote) {
      n?.('[cursor-agent-exec] Perf Loop E3: keeping eager "*" for the remote extension host');
      continue;
    }
    const r = Ptw(i.activationEvents);
    r && (Reflect.set(i, "activationEvents", r), n?.('[cursor-agent-exec] Perf Loop E3: deferred activation event "*" -> "onStartupFinished"'));
  }
}
function Ntw(e) {
  const t = i => i.error.code === Whe.NoResolverFound ? 0 : i.error.code === Whe.Unknown ? 1 : 2;
  let n = e[0];
  for (const i of e) t(i) > t(n) && (n = i);
  return n;
}
function ran(e, t, n, i, r) {
  return n.updateEnabledApiProposals(i), LWm(e, t, i, r);
}
function LWm(e, t, n, i) {
  const r = [],
    s = [],
    o = [];
  for (const c of n) c.isUnderDevelopment ? r.push(c) : (s.push(c), o.push(DNe(c)));
  const a = t.getEnablementStates(o, i ? {
    trusted: !0
  } : void 0);
  for (let c = 0; c < a.length; c++) t.isEnabledEnablementState(a[c]) ? r.push(s[c]) : _6 && e.info(`filterEnabledExtensions: extension '${s[c].identifier.value}' is disabled`);
  return r;
}
function Otw(e, t, n, i) {
  return LWm(e, t, [n], i).includes(n);
}
function Ftw(e, t) {
  for (const n of e) if (Bu.equals(n.identifier, t)) return !0;
  return !1;
}
var HBa = class B7a {
  constructor(t) {
    this.id = t, this._messages = new yGn(B7a.MAX_MESSAGES), this._activationTimes = null, this._runtimeErrors = new yGn(B7a.MAX_RUNTIME_ERRORS), this._activationStarted = !1;
  }
  get messages() {
    return this._messages.toArray();
  }
  get messagesTotalCount() {
    return this._messages.totalPushed;
  }
  get activationTimes() {
    return this._activationTimes;
  }
  get runtimeErrors() {
    return this._runtimeErrors.toArray();
  }
  get runtimeErrorsTotalCount() {
    return this._runtimeErrors.totalPushed;
  }
  get activationStarted() {
    return this._activationStarted;
  }
  clearRuntimeStatus() {
    this._activationStarted = !1, this._activationTimes = null, this._runtimeErrors.clear();
  }
  addMessage(t) {
    this._messages.push(t);
  }
  setActivationTimes(t) {
    this._activationTimes = t;
  }
  addRuntimeError(t) {
    this._runtimeErrors.push(t);
  }
  onWillActivate() {
    this._activationStarted = !0;
  }
};
HBa.MAX_MESSAGES = 1e3, HBa.MAX_RUNTIME_ERRORS = 1e3;
var Btw = HBa,
  Eti = class aPt {
    constructor(t = {
      keepRestartingPastLimit: !1
    }) {
      this._options = t, this._recentCrashes = [];
    }
    _removeOldCrashes() {
      const t = Date.now() - aPt._TIME_LIMIT;
      for (; this._recentCrashes.length > 0 && this._recentCrashes[0].timestamp < t;) this._recentCrashes.shift();
    }
    registerCrash() {
      this._removeOldCrashes(), this._recentCrashes.push({
        timestamp: Date.now()
      });
    }
    shouldAutomaticallyRestart() {
      return this._removeOldCrashes(), this._recentCrashes.length < aPt._CRASH_LIMIT;
    }
    restartDelayMs() {
      this._removeOldCrashes();
      const t = this._recentCrashes.length - aPt._CRASH_LIMIT;
      if (t < 0) return 0;
      if (this._options.keepRestartingPastLimit) return Math.min(aPt._PAST_LIMIT_BASE_DELAY_MS * 2 ** t, aPt._PAST_LIMIT_MAX_DELAY_MS);
    }
    isAtCrashLimit() {
      return this._removeOldCrashes(), this._recentCrashes.length === aPt._CRASH_LIMIT;
    }
  };
Eti._TIME_LIMIT = 300 * 1e3, Eti._CRASH_LIMIT = 3, Eti._PAST_LIMIT_BASE_DELAY_MS = 5e3, Eti._PAST_LIMIT_MAX_DELAY_MS = 6e4;
var XMr = Eti,
  Utw = class {
    readActivationEvents(e) {
      return I1t.readActivationEvents(e);
    }
  },
  $tw = class extends Ee {
    constructor() {
      super(...arguments), this.type = "markdown";
    }
    shouldRender(e) {
      return !!e.activationEvents;
    }
    render(e) {
      const t = e.activationEvents || [],
        n = new Lc();
      if (t.length) for (const i of t) n.appendMarkdown(`- \`${i}\`
`);
      return {
        data: n,
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "activationEvents",
  label: k(12699, null),
  access: {
    canToggle: !1
  },
  renderer: new uc($tw)
}), k8(), mc(), I(), br(), ut(), we(), V_(), wm(), Xn(), Xa(), pr(), jr(), kg();
var WBa = class {
  constructor(e, t, n) {
    if (this._logService = e, this._environmentService = t, this._envEnabledExtensions = new Set((t.extensionEnabledProposedApi ?? []).map(i => Bu.toKey(i))), this._envEnablesProposedApiForAll = !t.isBuilt || t.isExtensionDevelopment && n.quality !== "stable" || this._envEnabledExtensions.size === 0 && Array.isArray(t.extensionEnabledProposedApi), this._productEnabledExtensions = new Map(), n.extensionEnabledApiProposals) for (const [i, r] of Object.entries(n.extensionEnabledApiProposals)) {
      const s = Bu.toKey(i),
        o = r.filter(a => YIt[a] ? !0 : (e.warn(`Via 'product.json#extensionEnabledApiProposals' extension '${s}' wants API proposal '${a}' but that proposal DOES NOT EXIST. Likely, the proposal has been finalized (check 'vscode.d.ts') or was abandoned.`), !1));
      this._productEnabledExtensions.set(s, o);
    }
  }
  updateEnabledApiProposals(e) {
    for (const t of e) this.doUpdateEnabledApiProposals(t);
  }
  doUpdateEnabledApiProposals(e) {
    const t = Bu.toKey(e.identifier);
    if (iy(e.enabledApiProposals) && (e.enabledApiProposals = e.enabledApiProposals.filter(n => {
      const i = !!YIt[n];
      return i || this._logService.error(`Extension '${t}' wants API proposal '${n}' but that proposal DOES NOT EXIST. Likely, the proposal has been finalized (check 'vscode.d.ts') or was abandoned.`), i;
    })), this._productEnabledExtensions.has(t)) {
      const n = this._productEnabledExtensions.get(t),
        i = new Set(n),
        r = new Set(e.enabledApiProposals),
        s = new Set([...r].filter(o => !i.has(o)));
      s.size > 0 && (this._logService.error(`Extension '${t}' appears in product.json but enables LESS API proposals than the extension wants.
package.json (LOSES): ${[...r].join(", ")}
product.json (WINS): ${[...i].join(", ")}`), this._environmentService.isExtensionDevelopment && (this._logService.error(`Proceeding with EXTRA proposals (${[...s].join(", ")}) because extension is in development mode. Still, this EXTENSION WILL BE BROKEN unless product.json is updated.`), n.push(...s))), e.enabledApiProposals = n;
      return;
    }
    this._envEnablesProposedApiForAll || this._envEnabledExtensions.has(t) || !e.isBuiltin && iy(e.enabledApiProposals) && (this._logService.error(`Extension '${e.identifier.value} CANNOT USE these API proposals '${e.enabledApiProposals?.join(", ") || "*"}'. You MUST start in extension development mode or use the --enable-proposed-api command line flag`), e.enabledApiProposals = []);
  }
};
WBa = re([C(0, Gn), C(1, nr), C(2, Ko)], WBa);
var Htw = class extends Ee {
  constructor() {
    super(...arguments), this.type = "markdown";
  }
  shouldRender(e) {
    return !!e.originalEnabledApiProposals?.length || !!e.enabledApiProposals?.length;
  }
  render(e) {
    const t = e.originalEnabledApiProposals ?? e.enabledApiProposals ?? [],
      n = new Lc();
    if (t.length) for (const i of t) n.appendMarkdown(`- \`${i}\`
`);
    return {
      data: n,
      dispose: () => {}
    };
  }
};
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "enabledApiProposals",
  label: k(12703, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(Htw)
}), I(), Fo(), Ct(), we(), hi(), qn(), xu(), Xn(), Xa(), x0t(), OR(), qVt(), hm(), ap(), _4(), di(), A_(), jr(), B2(), Sn(), nt(), gn(), I();
function san() {
  return 1025 + Math.floor(64510 * Math.random());
}
Mp(), I();
var Wtw = "CURSOR_REMOTE_EXTHOST_WATCHDOG_ENABLED",
  Gtw = 600 * 1e3,
  GBa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
      super(), this.runningLocation = e, this._initDataProvider = t, this._layoutTag = n, this._getWatchdogEnabled = i, this.remoteSocketFactoryService = r, this._contextService = s, this._environmentService = o, this._telemetryService = a, this._logService = c, this._loggerService = l, this._labelService = u, this.remoteAuthorityResolverService = h, this._extensionHostDebugService = p, this._productService = g, this._signService = f, this._tunnelService = v, this._configurationService = b, this._remoteAgentService = y, this._instantiationService = w, this.pid = null, this.startup = 1, this.role = void 0, this.extensions = null, this._ready = new $p(), this._skipCreateInspectTunnel = !1, this._onExit = this._register(new be()), this.onExit = this._onExit.event, this._onWatchdogReportsUnresponsive = this._register(new be()), this.onWatchdogReportsUnresponsive = this._onWatchdogReportsUnresponsive.event, this._connectionProtocol = null, this._hasDisconnected = !1, this.remoteAuthority = this._initDataProvider.remoteAuthority, this._protocol = null, this._hasLostConnection = !1, this._terminating = !1;
      const E = tJt(this._environmentService);
      this._isExtensionDevHost = E.isExtensionDevHost;
    }
    start() {
      const e = {
          commit: this._productService.commit,
          quality: this._productService.quality,
          addressProvider: {
            getAddress: async () => {
              const {
                authority: n
              } = await this.remoteAuthorityResolverService.resolveAuthority(this._initDataProvider.remoteAuthority);
              return {
                connectTo: n.connectTo,
                connectionToken: n.connectionToken
              };
            }
          },
          remoteSocketFactoryService: this.remoteSocketFactoryService,
          signService: this._signService,
          logService: this._logService,
          ipcLogger: null,
          keepSocketOnPermanentFailure: this._environmentService.isGlass === !0,
          reconnectTimeoutMs: yR(this._initDataProvider.remoteAuthority) !== void 0 ? Gtw : void 0
        },
        t = this._configurationService.getValue("application.experimental.extensionMonitor.enabled");
      return this.remoteAuthorityResolverService.resolveAuthority(this._initDataProvider.remoteAuthority).then(n => {
        let i = this._environmentService.debugExtensionHost.port;
        t && (i = san());
        const r = {
            language: nw,
            debugId: this._environmentService.debugExtensionHost.debugId,
            break: this._environmentService.debugExtensionHost.break,
            port: i,
            env: {
              ...this._environmentService.debugExtensionHost.env,
              ...n.options?.extensionHostEnv,
              CURSOR_LAYOUT: this._layoutTag,
              [Wtw]: this._getWatchdogEnabled() ? "1" : "0"
            }
          },
          s = this._environmentService.extensionDevelopmentLocationURI;
        let o = !0;
        return s && s.length > 0 && s[0].scheme === ft.file && (o = !1), o || (r.break = !1), Ys_(e, this._initDataProvider.remoteAuthority, r).then(a => {
          if (this._store.isDisposed) {
            a.dispose();
            const g = a.protocol.getSocket();
            return g.end(), a.protocol.dispose(), g.dispose(), new Promise(() => {});
          }
          this._register(a);
          const {
            protocol: c,
            debugPort: l,
            reconnectionToken: u
          } = a;
          this._connectionProtocol = c, this._reconnectionToken = u, this._register(this._remoteAgentService.onWatchdogReportsUnresponsive(u)(g => {
            this._onWatchdogReportsUnresponsive.fire(g);
          })), this._skipCreateInspectTunnel = !!n.options?.skipCreateInspectTunnel;
          const h = typeof l == "number" && !this._skipCreateInspectTunnel;
          this._register(a.onDidStateChange(g => {
            g.type === 3 && this._onExtHostConnectionLost(u);
          })), h ? this.createInspectTunnel(l).then(g => {
            if (!g) {
              this._logService.info(`[RemoteExtensionHost] Failed to create SSH tunnel for port ${l} in the remote extension host`), this._ready.cancel();
              return;
            }
            if (typeof g == "string") {
              this._logService.info(`[RemoteExtensionHost] Failed to create SSH tunnel for port ${l} in the remote extension host: ${g}`), this._ready.cancel();
              return;
            }
            this._register(g), this._debuggingTunnel = g, this._ready.complete();
          }).catch(g => {
            this._logService.error(`[RemoteExtensionHost] Failed to create SSH tunnel for port ${l} in the remote extension host: ${g}`), this._ready.cancel();
          }) : this._ready.complete();
          const p = typeof l == "number";
          return o && this._environmentService.isExtensionDevelopment && this._environmentService.debugExtensionHost.debugId && l && this._extensionHostDebugService.attachSession(this._environmentService.debugExtensionHost.debugId, l, this._initDataProvider.remoteAuthority), c.onDidDispose(() => {
            this._onExtHostConnectionLost(u);
          }), c.onSocketClose(() => {
            this._isExtensionDevHost && this._onExtHostConnectionLost(u);
          }), new Promise((g, f) => {
            const v = setTimeout(() => {
                f("The remote extension host took longer than 60s to send its ready message.");
              }, 6e4),
              b = c.onMessage(y => {
                if (nan(y, 1)) {
                  this._createExtHostInitData(p).then(w => {
                    c.send(Ai.fromString(JSON.stringify(w)));
                  }).catch(w => {
                    clearTimeout(v), b.dispose(), f(w);
                  });
                  return;
                }
                if (nan(y, 0)) {
                  clearTimeout(v), b.dispose(), this._protocol = c, g(c);
                  return;
                }
                console.error("received unexpected message during handshake phase from the extension host: ", y);
              });
          });
        });
      });
    }
    _onExtHostConnectionLost(e) {
      this._hasLostConnection || (this._hasLostConnection = !0, this._isExtensionDevHost && this._environmentService.debugExtensionHost.debugId && this._extensionHostDebugService.close(this._environmentService.debugExtensionHost.debugId), !this._terminating && this._onExit.fire({
        code: 0,
        signal: e
      }));
    }
    async _createExtHostInitData(e) {
      const t = await this._initDataProvider.getInitData();
      this.extensions = t.extensions;
      const n = this._contextService.getWorkspace();
      return {
        commit: this._productService.commit,
        cursorServerCommit: this._productService.nightlyCommit,
        version: this._productService.version,
        vscodeVersion: this._productService.vscodeVersion,
        rendererPerformanceTimeOrigin: t.rendererPerformanceTimeOrigin,
        quality: this._productService.quality,
        parentPid: t.pid,
        environment: {
          isExtensionDevelopmentDebug: e,
          appRoot: t.appRoot,
          appName: this._productService.nameLong,
          appHost: this._productService.embedderIdentifier || "desktop",
          appUriScheme: this._productService.urlProtocol,
          isExtensionTelemetryLoggingOnly: eAo(this._productService, this._environmentService),
          windowWorkspaceId: n.id,
          shadowWindowForWorkspaceId: this._environmentService.shadowWindowForWorkspaceId,
          bcIdForThisWindow: yR(this._environmentService.remoteAuthority),
          appLanguage: nw,
          extensionDevelopmentLocationURI: this._environmentService.extensionDevelopmentLocationURI,
          extensionTestsLocationURI: this._environmentService.extensionTestsLocationURI,
          globalStorageHome: t.globalStorageHome,
          workspaceStorageHome: t.workspaceStorageHome,
          extensionLogLevel: this._environmentService.extensionLogLevel,
          clientLocalMode: Dc.localMode,
          isGlass: this._environmentService.isGlass || void 0,
          clientLayoutTag: this._layoutTag,
          cursorAgentHostEnabled: t.cursorAgentHostEnabled || void 0,
          nativeWindowId: t.nativeWindowId,
          privateInferenceEnabled: t.privateInferenceEnabled
        },
        workspace: this._contextService.getWorkbenchState() === 1 ? null : {
          configuration: n.configuration,
          id: n.id,
          name: this._labelService.getWorkspaceLabel(n),
          transient: n.transient
        },
        remote: {
          isRemote: !0,
          authority: this._initDataProvider.remoteAuthority,
          connectionData: t.connectionData
        },
        consoleForward: {
          includeStack: !1,
          logNative: !!this._environmentService.debugExtensionHost.debugId
        },
        extensions: this.extensions.toSnapshot(),
        telemetryInfo: {
          sessionId: this._telemetryService.sessionId,
          machineId: this._telemetryService.machineId,
          macMachineId: this._telemetryService.macMachineId,
          sqmId: this._telemetryService.sqmId,
          devDeviceId: this._telemetryService.devDeviceId,
          firstSessionDate: this._telemetryService.firstSessionDate,
          msftInternal: this._telemetryService.msftInternal
        },
        logLevel: this._logService.getLevel(),
        loggers: [...this._loggerService.getRegisteredLoggers()],
        logsLocation: t.extensionHostLogsPath,
        autoStart: this.startup === 1,
        uiKind: Fl ? tan.Web : tan.Desktop
      };
    }
    async createInspectTunnel(e) {
      const t = {
        getAddress: async () => {
          const {
            authority: n
          } = await this.remoteAuthorityResolverService.resolveAuthority(this.remoteAuthority);
          return {
            connectTo: n.connectTo,
            connectionToken: n.connectionToken
          };
        }
      };
      return await this._tunnelService.openTunnel(t, "127.0.0.1", e);
    }
    async ready() {
      return this._ready.p;
    }
    getInspectPort() {
      if (this._debuggingTunnel && this._debuggingTunnel.tunnelLocalPort) return {
        port: this._debuggingTunnel.tunnelLocalPort,
        host: "127.0.0.1"
      };
    }
    enableInspectPort() {
      if (this._debuggingTunnel && this._debuggingTunnel.tunnelLocalPort) return Promise.resolve(!0);
      if (this._pendingEnableInspectPort) return this._pendingEnableInspectPort;
      const e = this._reconnectionToken;
      if (!e) return this._logService.info("[RemoteExtensionHost] enableInspectPort: no reconnection token yet; remote ext host has not connected."), Promise.resolve(!1);
      const t = this._enableInspectPortCore(e).finally(() => {
        this._pendingEnableInspectPort === t && (this._pendingEnableInspectPort = void 0);
      });
      return this._pendingEnableInspectPort = t, t;
    }
    async _enableInspectPortCore(e) {
      if (this._skipCreateInspectTunnel) return this._logService.info(`[RemoteExtensionHost] enableInspectPort: resolver set skipCreateInspectTunnel for ${this.remoteAuthority}; on-demand remote profiling is not supported for this connection type.`), !1;
      let t;
      try {
        t = await this._remoteAgentService.enableExtensionHostInspectPort(e);
      } catch (i) {
        return this._logService.error(`[RemoteExtensionHost] enableInspectPort: RPC failed: ${i}`), !1;
      }
      if (!t) return this._logService.info(`[RemoteExtensionHost] enableInspectPort: remote agent could not enable inspector for token ${e.substr(0, 8)}.`), !1;
      let n;
      try {
        n = await this.createInspectTunnel(t.port);
      } catch (i) {
        return this._logService.error(`[RemoteExtensionHost] enableInspectPort: tunnel creation for remote port ${t.port} threw: ${i}`), !1;
      }
      return n ? typeof n == "string" ? (this._logService.info(`[RemoteExtensionHost] enableInspectPort: failed to create SSH tunnel for remote port ${t.port}: ${n}`), !1) : (this._register(n), this._debuggingTunnel = n, this._logService.info(`[RemoteExtensionHost] enableInspectPort: inspector ready (remote ${t.host}:${t.port} -> local 127.0.0.1:${n.tunnelLocalPort}).`), !0) : (this._logService.info(`[RemoteExtensionHost] enableInspectPort: failed to create SSH tunnel for remote port ${t.port}.`), !1);
    }
    async crashForDev() {
      const e = this._reconnectionToken;
      if (!e) return this._logService.info("[RemoteExtensionHost] crashForDev: no reconnection token yet; remote ext host has not connected."), null;
      let t;
      try {
        t = await this._remoteAgentService.crashExtensionHostForDev(e);
      } catch (n) {
        this._logService.warn("[RemoteExtensionHost] crashForDev: remote agent crash command failed; falling back to inspector kill.", n), t = await this._crashForDevViaInspector();
      }
      return t;
    }
    async _crashForDevViaInspector() {
      const e = await this.enableInspectPort(),
        t = this.getInspectPort();
      if (!e || !t) return null;
      let n;
      try {
        n = this._instantiationService.invokeFunction(r => r.get(zMr));
      } catch {
        return this._logService.warn("[RemoteExtensionHost] crashForDev: V8 inspect profiling service is not available."), null;
      }
      const i = await n.evaluateExpression({
        host: t.host ?? "127.0.0.1",
        port: t.port,
        expression: "(() => { const pid = typeof process !== 'undefined' ? process.pid : null; if (typeof pid === 'number') { setImmediate(() => process.kill(pid, 'SIGKILL')); } return pid; })()"
      });
      return typeof i == "number" ? i : null;
    }
    async disconnect() {
      this._protocol && !this._hasDisconnected && (this._terminating = !0, this._protocol.send(CWm(2)), this._protocol.sendDisconnect(), this._hasDisconnected = !0, await this._protocol.drain());
    }
    dispose() {
      super.dispose(), this._terminating = !0, this.disconnect();
      const e = this._protocol ?? this._connectionProtocol;
      if (e) {
        const t = e.getSocket();
        t.end();
        try {
          Mk(e, t);
        } finally {
          this._protocol = null, this._connectionProtocol = null;
        }
      }
    }
  };
GBa = re([C(4, VVt), C(5, ei), C(6, nr), C(7, jh), C(8, Gn), C(9, c1), C(10, pc), C(11, F2), C(12, iQn), C(13, Ko), C(14, XWn), C(15, hL), C(16, qt), C(17, Jd), C(18, wt)], GBa), I(), qn(), I(), V_(), ut();
function jtw(e, t, n, i, r) {
  const s = new CN();
  return e.forEach(o => {
    const a = s.get(o.identifier);
    a && r.warn(k(12787, null, a.extensionLocation.fsPath, o.extensionLocation.fsPath)), s.set(o.identifier, o);
  }), t.forEach(o => {
    const a = s.get(o.identifier);
    if (a) {
      if (a.isBuiltin) {
        if (VXo(a.version, o.version)) {
          r.warn(`Skipping extension ${o.extensionLocation.path} in favour of the builtin extension ${a.extensionLocation.path}.`);
          return;
        }
        o.isBuiltin = !0;
      } else r.warn(k(12788, null, a.extensionLocation.fsPath, o.extensionLocation.fsPath));
    } else if (o.isBuiltin) {
      r.warn(`Skipping obsolete builtin extension ${o.extensionLocation.path}`);
      return;
    }
    s.set(o.identifier, o);
  }), n.forEach(o => {
    const a = s.get(o.identifier);
    a && r.warn(k(12789, null, a.extensionLocation.fsPath, o.extensionLocation.fsPath)), s.set(o.identifier, o);
  }), i.forEach(o => {
    r.info(k(12790, null, o.extensionLocation.fsPath));
    const a = s.get(o.identifier);
    a && a.isBuiltin && (o.isBuiltin = !0), s.set(o.identifier, o);
  }), Array.from(s.values());
}
Xn(), Zp(), ut(), tr(), Ul(), gn(), py(), ii(), ES(), mc(), jr(), we();
var Iti = new Map(),
  jBa = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._notificationService = e, this._hostService = t, this._extensionsScannerService = n, this._userDataProfileService = i, this._extensionManagementService = r, this._environmentService = s, this._logService = o, this.scannedExtensions = new Promise((c, l) => {
        this._scannedExtensionsResolve = c, this._scannedExtensionsReject = l;
      });
      const a = () => Iti.clear();
      this._register(this._extensionsScannerService.onDidChangeCache(a)), this._register(this._extensionManagementService.onProfileAwareDidInstallExtensions(a)), this._register(this._extensionManagementService.onProfileAwareDidUninstallExtension(a)), this._register(this._extensionManagementService.onProfileAwareDidUpdateExtensionMetadata(a));
    }
    async startScanningExtensions() {
      try {
        const e = await this._scanInstalledExtensions();
        this._scannedExtensionsResolve(e);
      } catch (e) {
        this._scannedExtensionsReject(e);
      }
    }
    async _scanInstalledExtensions() {
      try {
        const e = nw,
          [t, n] = await Promise.all([this._sharedProfileGlobalScan(), Promise.allSettled([this._environmentService.remoteAuthority ? [] : this._extensionManagementService.getInstalledWorkspaceExtensions(!1)])]);
        let i = t.system,
          r = t.user,
          s = [],
          o = [],
          a = t.hasErrors;
        n[0].status === "fulfilled" ? s = n[0].value : (a = !0, this._logService.error("Error scanning workspace extensions:", Wm(n[0].reason)));
        try {
          o = await this._extensionsScannerService.scanExtensionsUnderDevelopment([...i, ...r], {
            language: e
          });
        } catch (g) {
          this._logService.error(g);
        }
        const c = i.map(g => Q3a(g, !1)),
          l = r.map(g => Q3a(g, !1)),
          u = s.map(g => kit(g, !1)),
          h = o.map(g => Q3a(g, !0)),
          p = jtw(c, l, u, h, this._logService);
        if (!a) {
          const g = this._extensionsScannerService.onDidChangeCache(() => {
            g.dispose(), this._notificationService.prompt(Ws.Error, k(12791, null), [{
              label: k(12792, null),
              run: () => this._hostService.reload()
            }]);
          });
          $l(5e3).then(() => g.dispose());
        }
        return p;
      } catch (e) {
        return this._logService.error("Error scanning installed extensions:"), this._logService.error(e), [];
      }
    }
    _sharedProfileGlobalScan() {
      const e = this._userDataProfileService.currentProfile.extensionsResource,
        t = e.toString(),
        n = Iti.get(t);
      if (n) return n;
      const i = this._scanProfileGlobalExtensions(e);
      Iti.set(t, i);
      const r = () => {
        Iti.get(t) === i && Iti.delete(t);
      };
      return i.then(s => {
        s.hasErrors && r();
      }, r), i;
    }
    async _scanProfileGlobalExtensions(e) {
      const t = nw,
        n = await Promise.allSettled([this._extensionsScannerService.scanSystemExtensions({
          language: t,
          checkControlFile: !0
        }), this._extensionsScannerService.scanUserExtensions({
          language: t,
          profileLocation: e,
          useCache: !0
        })]);
      let i = [],
        r = [],
        s = !1;
      return n[0].status === "fulfilled" ? i = n[0].value : (s = !0, this._logService.error("Error scanning system extensions:", Wm(n[0].reason))), n[1].status === "fulfilled" ? r = n[1].value : (s = !0, this._logService.error("Error scanning user extensions:", Wm(n[1].reason))), {
        system: i,
        user: r,
        hasErrors: s
      };
    }
  };
jBa = re([C(0, pi), C(1, ec), C(2, vti), C(3, Z_), C(4, aP), C(5, nr), C(6, Gn)], jBa), I(), gn(), Fo(), ii(), Ct(), I(), Ct();
var Vtw = 1e4,
  qtw = class {
    constructor(e = Vtw) {
      this._maxPartialLength = e, this._partial = "";
    }
    push(e) {
      this._partial += e;
      const t = this._partial.split(/\r?\n/g);
      return this._partial = t.pop(), this._partial.length > this._maxPartialLength && (t.push(this._partial), this._partial = ""), t;
    }
    flush() {
      if (this._partial.length === 0) return;
      const e = this._partial;
      return this._partial = "", e;
    }
    get isEmpty() {
      return this._partial.length === 0;
    }
  };
function ztw(e, t, n) {
  const i = new qtw(n),
    r = t.add(new be());
  return t.add(e(s => {
    const o = i.push(s);
    for (const a of o) r.fire(a);
  })), r.event;
}
we(), bu(), qn(), gdr(), sR(), Qt(), eo(), pZi(), ut(), hm(), xu(), Xn(), tr(), Lp(), Xa(), ap(), _4(), SC(), di(), dEe(), qE(), OTt(), I();
var NWm = class Qng {
  constructor(t) {
    this.pipeName = t, this.type = 1;
  }
  serialize(t) {
    t[Qng.ENV_KEY] = this.pipeName;
  }
};
NWm.ENV_KEY = "VSCODE_EXTHOST_IPC_HOOK";
var Ktw = NWm,
  OWm = class Jng {
    constructor() {
      this.type = 2;
    }
    serialize(t) {
      t[Jng.ENV_KEY] = "1";
    }
  };
OWm.ENV_KEY = "VSCODE_EXTHOST_WILL_SEND_SOCKET";
var Ytw = OWm,
  FWm = class eig {
    constructor() {
      this.type = 3;
    }
    serialize(t) {
      t[eig.ENV_KEY] = "1";
    }
  };
FWm.ENV_KEY = "VSCODE_WILL_SEND_MESSAGE_PORT";
var BWm = FWm;
function Xtw(e) {
  delete e[Ktw.ENV_KEY], delete e[Ytw.ENV_KEY], delete e[BWm.ENV_KEY];
}
function Ztw(e, t) {
  Xtw(t), e.serialize(t);
}
Ul(), Nd(), A_(), Sn(), Wi(), k8(), I(), m9();
function Qtw(e, t) {
  if (t) return t;
  switch (e) {
    case "glass":
      return j6n;
    case "unifiedAgent":
      return "Unified Agent";
    case "editor":
      return "Editor";
  }
}
function Jtw(e, t, n) {
  return [{
    label: k(12793, null),
    run: () => {
      t.writeText(e);
    }
  }, {
    label: k(12794, null),
    run: () => {
      n.reload();
    }
  }];
}