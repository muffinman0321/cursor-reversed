Q1e._devInstances = new Set(), Q1e._devInstanceSeq = 0, Q1e = Ae([F(7, _n), F(8, $r), F(9, cs), F(10, Ov), F(11, mU), F(12, Vr), F(13, _c), F(14, NG), F(15, kr), F(16, fi), F(17, gye), F(18, Ni), F(19, Fh), F(20, OVi), F(21, Cp), F(22, EF), F(23, iQe), F(24, ud), F(25, yi)], Q1e);
var _Dx = class extends at {
    constructor() {
      super(...arguments), this._extensionHostManagers = [], this._drainingManagers = new Set();
    }
    dispose() {
      for (const t of this._drainingManagers) t.dispose();
      this._drainingManagers.clear();
      for (let t = this._extensionHostManagers.length - 1; t >= 0; t--) {
        const e = this._extensionHostManagers[t];
        e.extensionHost.disconnect(), e.dispose();
      }
      this._extensionHostManagers = [], super.dispose();
    }
    add(t, e) {
      this._extensionHostManagers.push(new bDx(t, e));
    }
    async stopAllInReverse() {
      for (; this._extensionHostManagers.length > 0;) {
        const t = this._extensionHostManagers.pop();
        await this._disconnectAndDispose(t);
      }
    }
    async stopOne(t) {
      const e = this._extensionHostManagers.findIndex(i => i.extensionHost === t);
      if (e < 0) return;
      const [n] = this._extensionHostManagers.splice(e, 1);
      await this._disconnectAndDispose(n);
    }
    async _disconnectAndDispose(t) {
      this._drainingManagers.add(t);
      try {
        await t.extensionHost.disconnect();
      } finally {
        this._drainingManagers.delete(t) && t.dispose();
      }
    }
    getByKind(t) {
      return this.filter(e => e.kind === t);
    }
    getByRunningLocation(t) {
      for (const e of this._extensionHostManagers) if (e.extensionHost.representsRunningLocation(t)) return e.extensionHost;
      return null;
    }
    *[Symbol.iterator]() {
      for (const t of this._extensionHostManagers) yield t.extensionHost;
    }
    map(t) {
      return this._extensionHostManagers.map(e => t(e.extensionHost));
    }
    every(t) {
      return this._extensionHostManagers.every(e => t(e.extensionHost));
    }
    filter(t) {
      return this._extensionHostManagers.filter(e => t(e.extensionHost)).map(e => e.extensionHost);
    }
  },
  bDx = class {
    constructor(t, e) {
      this.extensionHost = t, this.disposableStore = e;
    }
    dispose() {
      x1(this.disposableStore, this.extensionHost);
    }
  },
  qJb = class {
    constructor(t) {
      this.extensions = t;
    }
  },
  zJb = class {
    constructor(t) {
      this.extensions = t;
    }
  },
  Ncu = class {
    constructor(t) {
      this.extensions = t;
    }
  },
  Ian = class {
    constructor(t, e, n) {
      this.toAdd = t, this.toRemove = e, this.options = n;
    }
  };
function yDx(t) {
  return !!t.activationEvents?.some(e => e.startsWith("onResolveRemoteAuthority:"));
}
function SDx(t) {
  if (!t || !t.includes("*")) return;
  const e = t.filter(n => n !== "*");
  return e.includes("onStartupFinished") || e.push("onStartupFinished"), e;
}
function kDx(t, e, n) {
  return t || n ? !1 : e();
}
function Lcu(t, e, n) {
  if (e) for (const i of t) {
    if (!am.equals(i.identifier, WJb)) continue;
    if (i.extensionLocation.scheme === Mt.vscodeRemote) {
      n?.('[cursor-agent-exec] Perf Loop E3: keeping eager "*" for the remote extension host');
      continue;
    }
    const r = SDx(i.activationEvents);
    r && (Reflect.set(i, "activationEvents", r), n?.('[cursor-agent-exec] Perf Loop E3: deferred activation event "*" -> "onStartupFinished"'));
  }
}
function wDx(t) {
  const e = i => i.error.code === ICe.NoResolverFound ? 0 : i.error.code === ICe.Unknown ? 1 : 2;
  let n = t[0];
  for (const i of t) e(i) > e(n) && (n = i);
  return n;
}
function hWn(t, e, n, i, r) {
  return n.updateEnabledApiProposals(i), VJb(t, e, i, r);
}
function VJb(t, e, n, i) {
  const r = [],
    s = [],
    o = [];
  for (const l of n) l.isUnderDevelopment ? r.push(l) : (s.push(l), o.push(fKt(l)));
  const a = e.getEnablementStates(o, i ? {
    trusted: !0
  } : void 0);
  for (let l = 0; l < a.length; l++) e.isEnabledEnablementState(a[l]) ? r.push(s[l]) : sW && t.info(`filterEnabledExtensions: extension '${s[l].identifier.value}' is disabled`);
  return r;
}
function CDx(t, e, n, i) {
  return VJb(t, e, [n], i).includes(n);
}
function TDx(t, e) {
  for (const n of t) if (am.equals(n.identifier, e)) return !0;
  return !1;
}
var Ocu = class sbu {
  constructor(e) {
    this.id = e, this._messages = new Hzi(sbu.MAX_MESSAGES), this._activationTimes = null, this._runtimeErrors = new Hzi(sbu.MAX_RUNTIME_ERRORS), this._activationStarted = !1;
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
  addMessage(e) {
    this._messages.push(e);
  }
  setActivationTimes(e) {
    this._activationTimes = e;
  }
  addRuntimeError(e) {
    this._runtimeErrors.push(e);
  }
  onWillActivate() {
    this._activationStarted = !0;
  }
};
Ocu.MAX_MESSAGES = 1e3, Ocu.MAX_RUNTIME_ERRORS = 1e3;
var EDx = Ocu,
  ner = class hln {
    constructor(e = {
      keepRestartingPastLimit: !1
    }) {
      this._options = e, this._recentCrashes = [];
    }
    _removeOldCrashes() {
      const e = Date.now() - hln._TIME_LIMIT;
      for (; this._recentCrashes.length > 0 && this._recentCrashes[0].timestamp < e;) this._recentCrashes.shift();
    }
    registerCrash() {
      this._removeOldCrashes(), this._recentCrashes.push({
        timestamp: Date.now()
      });
    }
    shouldAutomaticallyRestart() {
      return this._removeOldCrashes(), this._recentCrashes.length < hln._CRASH_LIMIT;
    }
    restartDelayMs() {
      this._removeOldCrashes();
      const e = this._recentCrashes.length - hln._CRASH_LIMIT;
      if (e < 0) return 0;
      if (this._options.keepRestartingPastLimit) return Math.min(hln._PAST_LIMIT_BASE_DELAY_MS * 2 ** e, hln._PAST_LIMIT_MAX_DELAY_MS);
    }
    isAtCrashLimit() {
      return this._removeOldCrashes(), this._recentCrashes.length === hln._CRASH_LIMIT;
    }
  };
ner._TIME_LIMIT = 300 * 1e3, ner._CRASH_LIMIT = 3, ner._PAST_LIMIT_BASE_DELAY_MS = 5e3, ner._PAST_LIMIT_MAX_DELAY_MS = 6e4;
var jno = ner,
  IDx = class {
    readActivationEvents(t) {
      return mKt.readActivationEvents(t);
    }
  },
  xDx = class extends at {
    constructor() {
      super(...arguments), this.type = "markdown";
    }
    shouldRender(t) {
      return !!t.activationEvents;
    }
    render(t) {
      const e = t.activationEvents || [],
        n = new zg();
      if (e.length) for (const i of e) n.appendMarkdown(`- \`${i}\`
`);
      return {
        data: n,
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "activationEvents",
  label: D(12699, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(xDx)
}), cV(), NTe(), QMs(), id(), E(), ho(), Lt(), Ve(), M0(), JRl(), US(), Xi(), au(), To(), ao(), Rk();
var Fcu = class {
  constructor(t, e, n) {
    if (this._logService = t, this._environmentService = e, this._envEnabledExtensions = new Set((e.extensionEnabledProposedApi ?? []).map(i => am.toKey(i))), this._envEnablesProposedApiForAll = !e.isBuilt || e.isExtensionDevelopment && n.quality !== "stable" || this._envEnabledExtensions.size === 0 && Array.isArray(e.extensionEnabledProposedApi), this._productEnabledExtensions = new Map(), n.extensionEnabledApiProposals) for (const [i, r] of Object.entries(n.extensionEnabledApiProposals)) {
      const s = am.toKey(i),
        o = r.filter(a => Wxt[a] ? !0 : (t.warn(`Via 'product.json#extensionEnabledApiProposals' extension '${s}' wants API proposal '${a}' but that proposal DOES NOT EXIST. Likely, the proposal has been finalized (check 'vscode.d.ts') or was abandoned.`), !1));
      this._productEnabledExtensions.set(s, o);
    }
  }
  updateEnabledApiProposals(t) {
    for (const e of t) this.doUpdateEnabledApiProposals(e);
  }
  doUpdateEnabledApiProposals(t) {
    const e = am.toKey(t.identifier);
    if (TC(t.enabledApiProposals) && (t.enabledApiProposals = t.enabledApiProposals.filter(n => {
      const i = !!Wxt[n];
      return i || this._logService.error(`Extension '${e}' wants API proposal '${n}' but that proposal DOES NOT EXIST. Likely, the proposal has been finalized (check 'vscode.d.ts') or was abandoned.`), i;
    })), this._productEnabledExtensions.has(e)) {
      const n = this._productEnabledExtensions.get(e),
        i = new Set(n),
        r = new Set(t.enabledApiProposals),
        s = new Set([...r].filter(o => !i.has(o)));
      s.size > 0 && (this._logService.error(`Extension '${e}' appears in product.json but enables LESS API proposals than the extension wants.
package.json (LOSES): ${[...r].join(", ")}
product.json (WINS): ${[...i].join(", ")}`), this._environmentService.isExtensionDevelopment && (this._logService.error(`Proceeding with EXTRA proposals (${[...s].join(", ")}) because extension is in development mode. Still, this EXTENSION WILL BE BROKEN unless product.json is updated.`), n.push(...s))), t.enabledApiProposals = n;
      return;
    }
    this._envEnablesProposedApiForAll || this._envEnabledExtensions.has(e) || !t.isBuiltin && TC(t.enabledApiProposals) && (this._logService.error(`Extension '${t.identifier.value} CANNOT USE these API proposals '${t.enabledApiProposals?.join(", ") || "*"}'. You MUST start in extension development mode or use the --enable-proposed-api command line flag`), t.enabledApiProposals = []);
  }
};
Fcu = Ae([F(0, Ni), F(1, cs), F(2, _c)], Fcu);
var ADx = class extends at {
  constructor() {
    super(...arguments), this.type = "markdown";
  }
  shouldRender(t) {
    return !!t.originalEnabledApiProposals?.length || !!t.enabledApiProposals?.length;
  }
  render(t) {
    const e = t.originalEnabledApiProposals ?? t.enabledApiProposals ?? [],
      n = new zg();
    if (e.length) for (const i of e) n.appendMarkdown(`- \`${i}\`
`);
    return {
      data: n,
      dispose: () => {}
    };
  }
};
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "enabledApiProposals",
  label: D(12703, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(ADx)
}), E(), za(), qt(), Ve(), Yi(), Ri(), E(), kt();
var Bcu = Qn("extensionHostDebugService");
Xf(), Xi(), au(), FTt(), AM(), Bxn(), ym(), zv(), wV(), wr(), mp(), ao(), PO(), ur(), kt(), Xn(), E();
function pWn() {
  return 1025 + Math.floor(64510 * Math.random());
}
If(), E();
var RDx = "CURSOR_REMOTE_EXTHOST_WATCHDOG_ENABLED",
  PDx = 600 * 1e3,
  Ucu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
      super(), this.runningLocation = t, this._initDataProvider = e, this._layoutTag = n, this._getWatchdogEnabled = i, this.remoteSocketFactoryService = r, this._contextService = s, this._environmentService = o, this._telemetryService = a, this._logService = l, this._loggerService = c, this._labelService = u, this.remoteAuthorityResolverService = d, this._extensionHostDebugService = h, this._productService = p, this._signService = f, this._tunnelService = g, this._configurationService = _, this._remoteAgentService = b, this._instantiationService = y, this.pid = null, this.startup = 1, this.role = void 0, this.extensions = null, this._ready = new df(), this._skipCreateInspectTunnel = !1, this._onExit = this._register(new Ze()), this.onExit = this._onExit.event, this._onWatchdogReportsUnresponsive = this._register(new Ze()), this.onWatchdogReportsUnresponsive = this._onWatchdogReportsUnresponsive.event, this._connectionProtocol = null, this._hasDisconnected = !1, this.remoteAuthority = this._initDataProvider.remoteAuthority, this._protocol = null, this._hasLostConnection = !1, this._terminating = !1;
      const S = iUn(this._environmentService);
      this._isExtensionDevHost = S.isExtensionDevHost;
    }
    start() {
      const t = {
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
          reconnectTimeoutMs: v2(this._initDataProvider.remoteAuthority) !== void 0 ? PDx : void 0
        },
        e = this._configurationService.getValue("application.experimental.extensionMonitor.enabled");
      return this.remoteAuthorityResolverService.resolveAuthority(this._initDataProvider.remoteAuthority).then(n => {
        let i = this._environmentService.debugExtensionHost.port;
        e && (i = pWn());
        const r = {
            language: oM,
            debugId: this._environmentService.debugExtensionHost.debugId,
            break: this._environmentService.debugExtensionHost.break,
            port: i,
            env: {
              ...this._environmentService.debugExtensionHost.env,
              ...n.options?.extensionHostEnv,
              CURSOR_LAYOUT: this._layoutTag,
              [RDx]: this._getWatchdogEnabled() ? "1" : "0"
            }
          },
          s = this._environmentService.extensionDevelopmentLocationURI;
        let o = !0;
        return s && s.length > 0 && s[0].scheme === Mt.file && (o = !1), o || (r.break = !1), N3k(t, this._initDataProvider.remoteAuthority, r).then(a => {
          if (this._store.isDisposed) {
            a.dispose();
            const p = a.protocol.getSocket();
            return p.end(), a.protocol.dispose(), p.dispose(), new Promise(() => {});
          }
          this._register(a);
          const {
            protocol: l,
            debugPort: c,
            reconnectionToken: u
          } = a;
          this._connectionProtocol = l, this._reconnectionToken = u, this._register(this._remoteAgentService.onWatchdogReportsUnresponsive(u)(p => {
            this._onWatchdogReportsUnresponsive.fire(p);
          })), this._skipCreateInspectTunnel = !!n.options?.skipCreateInspectTunnel;
          const d = typeof c == "number" && !this._skipCreateInspectTunnel;
          this._register(a.onDidStateChange(p => {
            p.type === 3 && this._onExtHostConnectionLost(u);
          })), d ? this.createInspectTunnel(c).then(p => {
            if (!p) {
              this._logService.info(`[RemoteExtensionHost] Failed to create SSH tunnel for port ${c} in the remote extension host`), this._ready.cancel();
              return;
            }
            if (typeof p == "string") {
              this._logService.info(`[RemoteExtensionHost] Failed to create SSH tunnel for port ${c} in the remote extension host: ${p}`), this._ready.cancel();
              return;
            }
            this._register(p), this._debuggingTunnel = p, this._ready.complete();
          }).catch(p => {
            this._logService.error(`[RemoteExtensionHost] Failed to create SSH tunnel for port ${c} in the remote extension host: ${p}`), this._ready.cancel();
          }) : this._ready.complete();
          const h = typeof c == "number";
          return o && this._environmentService.isExtensionDevelopment && this._environmentService.debugExtensionHost.debugId && c && this._extensionHostDebugService.attachSession(this._environmentService.debugExtensionHost.debugId, c, this._initDataProvider.remoteAuthority), l.onDidDispose(() => {
            this._onExtHostConnectionLost(u);
          }), l.onSocketClose(() => {
            this._isExtensionDevHost && this._onExtHostConnectionLost(u);
          }), new Promise((p, f) => {
            const g = setTimeout(() => {
                f("The remote extension host took longer than 60s to send its ready message.");
              }, 6e4),
              _ = l.onMessage(b => {
                if (cWn(b, 1)) {
                  this._createExtHostInitData(h).then(y => {
                    l.send(Ar.fromString(JSON.stringify(y)));
                  }).catch(y => {
                    clearTimeout(g), _.dispose(), f(y);
                  });
                  return;
                }
                if (cWn(b, 0)) {
                  clearTimeout(g), _.dispose(), this._protocol = l, p(l);
                  return;
                }
                console.error("received unexpected message during handshake phase from the extension host: ", b);
              });
          });
        });
      });
    }
    _onExtHostConnectionLost(t) {
      this._hasLostConnection || (this._hasLostConnection = !0, this._isExtensionDevHost && this._environmentService.debugExtensionHost.debugId && this._extensionHostDebugService.close(this._environmentService.debugExtensionHost.debugId), !this._terminating && this._onExit.fire({
        code: 0,
        signal: t
      }));
    }
    async _createExtHostInitData(t) {
      const e = await this._initDataProvider.getInitData();
      this.extensions = e.extensions;
      const n = this._contextService.getWorkspace();
      return {
        commit: this._productService.commit,
        cursorServerCommit: this._productService.nightlyCommit,
        version: this._productService.version,
        vscodeVersion: this._productService.vscodeVersion,
        rendererPerformanceTimeOrigin: e.rendererPerformanceTimeOrigin,
        quality: this._productService.quality,
        parentPid: e.pid,
        environment: {
          isExtensionDevelopmentDebug: t,
          appRoot: e.appRoot,
          appName: this._productService.nameLong,
          appHost: this._productService.embedderIdentifier || "desktop",
          appUriScheme: this._productService.urlProtocol,
          isExtensionTelemetryLoggingOnly: Ipl(this._productService, this._environmentService),
          windowWorkspaceId: n.id,
          shadowWindowForWorkspaceId: this._environmentService.shadowWindowForWorkspaceId,
          bcIdForThisWindow: v2(this._environmentService.remoteAuthority),
          appLanguage: oM,
          extensionDevelopmentLocationURI: this._environmentService.extensionDevelopmentLocationURI,
          extensionTestsLocationURI: this._environmentService.extensionTestsLocationURI,
          globalStorageHome: e.globalStorageHome,
          workspaceStorageHome: e.workspaceStorageHome,
          extensionLogLevel: this._environmentService.extensionLogLevel,
          clientLocalMode: Rl.localMode,
          isGlass: this._environmentService.isGlass || void 0,
          clientLayoutTag: this._layoutTag,
          cursorAgentHostEnabled: e.cursorAgentHostEnabled || void 0,
          nativeWindowId: e.nativeWindowId,
          privateInferenceEnabled: e.privateInferenceEnabled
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
          connectionData: e.connectionData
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
        logsLocation: e.extensionHostLogsPath,
        autoStart: this.startup === 1,
        uiKind: ih ? lWn.Web : lWn.Desktop
      };
    }
    async createInspectTunnel(t) {
      const e = {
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
      return await this._tunnelService.openTunnel(e, "127.0.0.1", t);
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
      const t = this._reconnectionToken;
      if (!t) return this._logService.info("[RemoteExtensionHost] enableInspectPort: no reconnection token yet; remote ext host has not connected."), Promise.resolve(!1);
      const e = this._enableInspectPortCore(t).finally(() => {
        this._pendingEnableInspectPort === e && (this._pendingEnableInspectPort = void 0);
      });
      return this._pendingEnableInspectPort = e, e;
    }
    async _enableInspectPortCore(t) {
      if (this._skipCreateInspectTunnel) return this._logService.info(`[RemoteExtensionHost] enableInspectPort: resolver set skipCreateInspectTunnel for ${this.remoteAuthority}; on-demand remote profiling is not supported for this connection type.`), !1;
      let e;
      try {
        e = await this._remoteAgentService.enableExtensionHostInspectPort(t);
      } catch (i) {
        return this._logService.error(`[RemoteExtensionHost] enableInspectPort: RPC failed: ${i}`), !1;
      }
      if (!e) return this._logService.info(`[RemoteExtensionHost] enableInspectPort: remote agent could not enable inspector for token ${t.substr(0, 8)}.`), !1;
      let n;
      try {
        n = await this.createInspectTunnel(e.port);
      } catch (i) {
        return this._logService.error(`[RemoteExtensionHost] enableInspectPort: tunnel creation for remote port ${e.port} threw: ${i}`), !1;
      }
      return n ? typeof n == "string" ? (this._logService.info(`[RemoteExtensionHost] enableInspectPort: failed to create SSH tunnel for remote port ${e.port}: ${n}`), !1) : (this._register(n), this._debuggingTunnel = n, this._logService.info(`[RemoteExtensionHost] enableInspectPort: inspector ready (remote ${e.host}:${e.port} -> local 127.0.0.1:${n.tunnelLocalPort}).`), !0) : (this._logService.info(`[RemoteExtensionHost] enableInspectPort: failed to create SSH tunnel for remote port ${e.port}.`), !1);
    }
    async crashForDev() {
      const t = this._reconnectionToken;
      if (!t) return this._logService.info("[RemoteExtensionHost] crashForDev: no reconnection token yet; remote ext host has not connected."), null;
      let e;
      try {
        e = await this._remoteAgentService.crashExtensionHostForDev(t);
      } catch (n) {
        this._logService.warn("[RemoteExtensionHost] crashForDev: remote agent crash command failed; falling back to inspector kill.", n), e = await this._crashForDevViaInspector();
      }
      return e;
    }
    async _crashForDevViaInspector() {
      const t = await this.enableInspectPort(),
        e = this.getInspectPort();
      if (!t || !e) return null;
      let n;
      try {
        n = this._instantiationService.invokeFunction(r => r.get(Bno));
      } catch {
        return this._logService.warn("[RemoteExtensionHost] crashForDev: V8 inspect profiling service is not available."), null;
      }
      const i = await n.evaluateExpression({
        host: e.host ?? "127.0.0.1",
        port: e.port,
        expression: "(() => { const pid = typeof process !== 'undefined' ? process.pid : null; if (typeof pid === 'number') { setImmediate(() => process.kill(pid, 'SIGKILL')); } return pid; })()"
      });
      return typeof i == "number" ? i : null;
    }
    async disconnect() {
      this._protocol && !this._hasDisconnected && (this._terminating = !0, this._protocol.send(OJb(2)), this._protocol.sendDisconnect(), this._hasDisconnected = !0, await this._protocol.drain());
    }
    dispose() {
      super.dispose(), this._terminating = !0, this.disconnect();
      const t = this._protocol ?? this._connectionProtocol;
      if (t) {
        const e = t.getSocket();
        e.end();
        try {
          x1(t, e);
        } finally {
          this._protocol = null, this._connectionProtocol = null;
        }
      }
    }
  };
Ucu = Ae([F(4, Fxn), F(5, kr), F(6, cs), F(7, Ov), F(8, Ni), F(9, gA), F(10, Kp), F(11, EF), F(12, Bcu), F(13, _c), F(14, Azi), F(15, e5), F(16, fi), F(17, Fh), F(18, _n)], Ucu), E(), Ri(), E(), M0(), Lt(), F9e();
function MDx(t, e, n, i, r) {
  const s = new D4();
  return t.forEach(o => {
    const a = s.get(o.identifier);
    a && r.warn(D(12787, null, a.extensionLocation.fsPath, o.extensionLocation.fsPath)), s.set(o.identifier, o);
  }), e.forEach(o => {
    const a = s.get(o.identifier);
    if (a) {
      if (a.isBuiltin) {
        if (_3i(a.version, o.version)) {
          r.warn(`Skipping extension ${o.extensionLocation.path} in favour of the builtin extension ${a.extensionLocation.path}.`);
          return;
        }
        o.isBuiltin = !0;
      } else r.warn(D(12788, null, a.extensionLocation.fsPath, o.extensionLocation.fsPath));
    } else if (o.isBuiltin) {
      r.warn(`Skipping obsolete builtin extension ${o.extensionLocation.path}`);
      return;
    }
    s.set(o.identifier, o);
  }), n.forEach(o => {
    const a = s.get(o.identifier);
    a && r.warn(D(12789, null, a.extensionLocation.fsPath, o.extensionLocation.fsPath)), s.set(o.identifier, o);
  }), i.forEach(o => {
    r.info(D(12790, null, o.extensionLocation.fsPath));
    const a = s.get(o.identifier);
    a && a.isBuiltin && (o.isBuiltin = !0), s.set(o.identifier, o);
  }), Array.from(s.values());
}
N8i(), Xi(), rb(), Lt(), Gs(), bd(), Xn(), Rw(), bi(), FA(), id(), ao(), Ve();
var ier = new Map(),
  jcu = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this._notificationService = t, this._hostService = e, this._extensionsScannerService = n, this._userDataProfileService = i, this._extensionManagementService = r, this._environmentService = s, this._logService = o, this.scannedExtensions = new Promise((l, c) => {
        this._scannedExtensionsResolve = l, this._scannedExtensionsReject = c;
      });
      const a = () => ier.clear();
      this._register(this._extensionsScannerService.onDidChangeCache(a)), this._register(this._extensionManagementService.onProfileAwareDidInstallExtensions(a)), this._register(this._extensionManagementService.onProfileAwareDidUninstallExtension(a)), this._register(this._extensionManagementService.onProfileAwareDidUpdateExtensionMetadata(a));
    }
    async startScanningExtensions() {
      try {
        const t = await this._scanInstalledExtensions();
        this._scannedExtensionsResolve(t);
      } catch (t) {
        this._scannedExtensionsReject(t);
      }
    }
    async _scanInstalledExtensions() {
      try {
        const t = oM,
          [e, n] = await Promise.all([this._sharedProfileGlobalScan(), Promise.allSettled([this._environmentService.remoteAuthority ? [] : this._extensionManagementService.getInstalledWorkspaceExtensions(!1)])]);
        let i = e.system,
          r = e.user,
          s = [],
          o = [],
          a = e.hasErrors;
        n[0].status === "fulfilled" ? s = n[0].value : (a = !0, this._logService.error("Error scanning workspace extensions:", sg(n[0].reason)));
        try {
          o = await this._extensionsScannerService.scanExtensionsUnderDevelopment([...i, ...r], {
            language: t
          });
        } catch (p) {
          this._logService.error(p);
        }
        const l = i.map(p => Lfc(p, !1)),
          c = r.map(p => Lfc(p, !1)),
          u = s.map(p => kRn(p, !1)),
          d = o.map(p => Lfc(p, !0)),
          h = MDx(l, c, u, d, this._logService);
        if (!a) {
          const p = this._extensionsScannerService.onDidChangeCache(() => {
            p.dispose(), this._notificationService.prompt(Wa.Error, D(12791, null), [{
              label: D(12792, null),
              run: () => this._hostService.reload()
            }]);
          });
          pd(5e3).then(() => p.dispose());
        }
        return h;
      } catch (t) {
        return this._logService.error("Error scanning installed extensions:"), this._logService.error(t), [];
      }
    }
    _sharedProfileGlobalScan() {
      const t = this._userDataProfileService.currentProfile.extensionsResource,
        e = t.toString(),
        n = ier.get(e);
      if (n) return n;
      const i = this._scanProfileGlobalExtensions(t);
      ier.set(e, i);
      const r = () => {
        ier.get(e) === i && ier.delete(e);
      };
      return i.then(s => {
        s.hasErrors && r();
      }, r), i;
    }
    async _scanProfileGlobalExtensions(t) {
      const e = oM,
        n = await Promise.allSettled([this._extensionsScannerService.scanSystemExtensions({
          language: e,
          checkControlFile: !0
        }), this._extensionsScannerService.scanUserExtensions({
          language: e,
          profileLocation: t,
          useCache: !0
        })]);
      let i = [],
        r = [],
        s = !1;
      return n[0].status === "fulfilled" ? i = n[0].value : (s = !0, this._logService.error("Error scanning system extensions:", sg(n[0].reason))), n[1].status === "fulfilled" ? r = n[1].value : (s = !0, this._logService.error("Error scanning user extensions:", sg(n[1].reason))), {
        system: i,
        user: r,
        hasErrors: s
      };
    }
  };
jcu = Ae([F(0, $r), F(1, Ec), F(2, Etn), F(3, O0), F(4, NG), F(5, cs), F(6, Ni)], jcu), E(), Xn(), za(), bi(), qt(), E(), qt();
var DDx = 1e4,
  NDx = class {
    constructor(t = DDx) {
      this._maxPartialLength = t, this._partial = "";
    }
    push(t) {
      this._partial += t;
      const e = this._partial.split(/\r?\n/g);
      return this._partial = e.pop(), this._partial.length > this._maxPartialLength && (e.push(this._partial), this._partial = ""), e;
    }
    flush() {
      if (this._partial.length === 0) return;
      const t = this._partial;
      return this._partial = "", t;
    }
    get isEmpty() {
      return this._partial.length === 0;
    }
  };
function LDx(t, e, n) {
  const i = new NDx(n),
    r = e.add(new Ze());
  return e.add(t(s => {
    const o = i.push(s);
    for (const a of o) r.fire(a);
  })), r.event;
}
Ve(), sp(), Ri(), rys(), GN(), Sn(), ta(), Trs(), Lt(), ym(), E(), kt();
var KJb = Qn("extensionHostStarter"),
  ODx = "extensionHostStarter";
Xf(), Xi(), Gs(), M_(), au(), zv(), wV(), s2(), wr(), Ype(), uI(), pIt(), E();
var YJb = class vgy {
  constructor(e) {
    this.pipeName = e, this.type = 1;
  }
  serialize(e) {
    e[vgy.ENV_KEY] = this.pipeName;
  }
};
YJb.ENV_KEY = "VSCODE_EXTHOST_IPC_HOOK";
var FDx = YJb,
  XJb = class _gy {
    constructor() {
      this.type = 2;
    }
    serialize(e) {
      e[_gy.ENV_KEY] = "1";
    }
  };
XJb.ENV_KEY = "VSCODE_EXTHOST_WILL_SEND_SOCKET";
var BDx = XJb,
  QJb = class bgy {
    constructor() {
      this.type = 3;
    }
    serialize(e) {
      e[bgy.ENV_KEY] = "1";
    }
  };
QJb.ENV_KEY = "VSCODE_WILL_SEND_MESSAGE_PORT";
var ZJb = QJb;
function UDx(t) {
  delete t[FDx.ENV_KEY], delete t[BDx.ENV_KEY], delete t[ZJb.ENV_KEY];
}
function jDx(t, e) {
  UDx(e), t.serialize(e);
}
bd(), jp(), mp(), ur(), fs(), cV(), E(), zx();
function $Dx(t, e) {
  if (e) return e;
  switch (t) {
    case "glass":
      return DRi;
    case "unifiedAgent":
      return "Unified Agent";
    case "editor":
      return "Editor";
  }
}
function HDx(t, e, n) {
  return [{
    label: D(12793, null),
    run: () => {
      e.writeText(t);
    }
  }, {
    label: D(12794, null),
    run: () => {
      n.reload();
    }
  }];
}