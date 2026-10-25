var lb = class extends H2 {
    constructor(e, t, i, r, s) {
      super(t, i, r), this.windowId = e, this.channel = s, this._register(s.listen("onDidChangeLogLevel", e)(n => {
        $2(n) ? super.setLogLevel(n) : super.setLogLevel(P.revive(n[0]), n[1]);
      })), this._register(s.listen("onDidChangeVisibility", e)(([n, o]) => super.setVisibility(P.revive(n), o))), this._register(s.listen("onDidChangeLoggers", e)(({
        added: n,
        removed: o
      }) => {
        for (const a of n) super.registerLogger({
          ...a,
          resource: P.revive(a.resource)
        });
        for (const a of o) super.deregisterLogger(a.resource);
      }));
    }
    createConsoleMainLogger() {
      return new G2({
        log: (e, t) => {
          this.channel.call("consoleLog", [e, t]);
        }
      });
    }
    registerLogger(e) {
      super.registerLogger(e), this.channel.call("registerLogger", [e, this.windowId]);
    }
    deregisterLogger(e) {
      const t = this.toResource(e);
      super.deregisterLogger(t), this.channel.call("deregisterLogger", [t, this.windowId]);
    }
    setLogLevel(e, t) {
      super.setLogLevel(e, t), this.channel.call("setLogLevel", [e, t]);
    }
    setVisibility(e, t) {
      super.setVisibility(e, t), this.channel.call("setVisibility", [this.toResource(e), t]);
    }
    doCreateLogger(e, t, i) {
      return new ub(this.channel, e, t, i, this.windowId);
    }
    static setLogLevel(e, t, i) {
      return e.call("setLogLevel", [t, i]);
    }
  },
  G1 = class Wn extends V2 {
    constructor(t, i, r, s, n) {
      super(s?.logLevel === "always"), this.channel = t, this.file = i, this.isLoggerCreated = !1, this.buffer = [], this.flushScheduled = !1, this.setLevel(r), this.channel.call("createLogger", [i, s, n]).then(() => {
        this.isLoggerCreated = !0, this.flush();
      });
    }
    log(t, i) {
      this.buffer.push([t, i]), this.isLoggerCreated && (this.buffer.length >= Wn.maxBatchSize ? this.flush() : this.flushScheduled || (this.flushScheduled = !0, queueMicrotask(() => {
        this.flushScheduled = !1, this.flush();
      })));
    }
    flush() {
      if (!this.isLoggerCreated || !this.buffer.length) return;
      const t = this.buffer;
      if (this.buffer = [], t.length <= Wn.maxBatchSize) this.doLog(t);else for (let i = 0; i < t.length; i += Wn.maxBatchSize) this.doLog(t.slice(i, i + Wn.maxBatchSize));
    }
    dispose() {
      this.flush(), super.dispose();
    }
    doLog(t) {
      this.channel.call("log", [this.file, t]);
    }
  };
G1.maxBatchSize = 256;
var ub = G1;
g();
var hb = class {
    constructor(e) {
      this.appenders = e;
    }
    listen(e, t) {
      throw new Error(`Event not found: ${t}`);
    }
    call(e, t, {
      eventName: i,
      data: r
    }) {
      return t === "capture" ? (this.appenders.forEach(s => s.capture(i, r)), Promise.resolve(null)) : t === "registerAuthId" ? (this.appenders.forEach(s => s.registerAuthId(r)), Promise.resolve(null)) : (this.appenders.forEach(s => s.log(i, r)), Promise.resolve(null));
    }
  },
  db = class {
    constructor(e) {
      this.channel = e;
    }
    log(e, t) {
      return this.channel.call("log", {
        eventName: e,
        data: t
      }).then(void 0, i => `Failed to log telemetry: ${console.warn(i)}`), Promise.resolve(null);
    }
    flush() {
      return Promise.resolve();
    }
    registerAuthId(e) {
      this.channel.call("registerAuthId", {
        eventName: "registerAuthId",
        data: e
      });
    }
    capture(e, t) {
      return this.channel.call("capture", {
        eventName: e,
        data: t
      }).then(void 0, i => `Failed to log telemetry: ${console.warn(i)}`), Promise.resolve(null);
    }
  };
g();
var na = class extends $ {
  constructor(e, t, i, r, s) {
    super(), this.prefix = e;
    const n = t ? "remoteTelemetry" : Ng,
      o = i.getLogger(n);
    if (o) this.logger = this._register(o);else {
      const c = $E(s, r) ? " (Not Sent)" : "";
      this.logger = this._register(i.createLogger(n, {
        name: y(2247, null, c),
        group: ME,
        hidden: !0
      }));
    }
  }
  registerAuthId(e) {}
  flush() {
    return Promise.resolve();
  }
  log(e, t) {
    this.logger.trace(`${this.prefix}telemetry/${e}`, WE(t));
  }
  capture(e, t) {
    this.log(e, t);
  }
};
na = C([E(2, mo), E(3, Yt), E(4, be)], na), g();
var is = class {
  constructor(e, t, i) {
    this._configurationService = t, this._productService = i, this._experimentProperties = {}, this._disposables = new ge(), this._cleanupPatterns = [], this._appenders = e.appenders, this._commonProperties = e.commonProperties ?? Object.create(null), this.sessionId = this._commonProperties.sessionID, this.machineId = this._commonProperties["common.machineId"], this.macMachineId = this._commonProperties["common.macMachineId"], this.sqmId = this._commonProperties["common.sqmId"], this.devDeviceId = this._commonProperties["common.devDeviceId"], this.firstSessionDate = this._commonProperties["common.firstSessionDate"], this.msftInternal = this._commonProperties["common.msftInternal"], this._piiPaths = e.piiPaths || [], this._telemetryLevel = 3, this._sendErrorTelemetry = !!e.sendErrorTelemetry, this._cleanupPatterns = [/(vscode-)?file:\/\/\/.*?\/resources\/app\//gi];
    for (const r of this._piiPaths) this._cleanupPatterns.push(new RegExp(kr(r), "gi")), r.indexOf("\\") >= 0 && this._cleanupPatterns.push(new RegExp(kr(r.replace(/\\/g, "/")), "gi"));
    this._updateTelemetryLevel(), this._disposables.add(this._configurationService.onDidChangeConfiguration(r => {
      (r.affectsConfiguration(Vo) || r.affectsConfiguration(Pl) || r.affectsConfiguration(kg)) && this._updateTelemetryLevel();
    }));
  }
  setExperimentProperty(e, t) {
    this._experimentProperties[e] = t;
  }
  _updateTelemetryLevel() {
    let e = Mg(this._configurationService);
    const t = this._productService.enabledTelemetryLevels;
    if (t) {
      this._sendErrorTelemetry = this.sendErrorTelemetry ? t.error : !1;
      const i = t.usage ? 3 : t.error ? 2 : 0;
      e = Math.min(e, i);
    }
    this._telemetryLevel = e;
  }
  get sendErrorTelemetry() {
    return this._sendErrorTelemetry;
  }
  get telemetryLevel() {
    return this._telemetryLevel;
  }
  dispose() {
    this._disposables.dispose();
  }
  _log(e, t, i) {
    this._telemetryLevel < t || (i = Ys(i, this._experimentProperties), i = $g(i, this._cleanupPatterns), i = Ys(i, this._commonProperties), this._appenders.forEach(r => r.log(e, i)));
  }
  _capture(e, t, i) {
    this._telemetryLevel < t || (i = Ys(i, this._experimentProperties), i = $g(i, this._cleanupPatterns), i = Ys(i, this._commonProperties), this._appenders.forEach(r => {
      r.capture(e, i);
    }));
  }
  registerAuthId(e) {
    this._appenders.forEach(t => t.registerAuthId(e));
  }
  publicLog(e, t) {
    this._log(e, 3, t);
  }
  publicLogError(e, t) {
    this._sendErrorTelemetry && this._log(e, 2, t);
  }
  publicLogError2(e, t) {
    this.publicLogError(e, t);
  }
  publicLogCapture(e, t) {
    this._capture(e, 3, t);
  }
};
is.IDLE_START_EVENT_NAME = "UserIdleStart", is.IDLE_STOP_EVENT_NAME = "UserIdleStop", is = C([E(1, ut), E(2, be)], is);
function fb() {
  const e = y(2248, null, Ai.nameLong),
    t = y(2249, null, "https://cursor.com/privacy", "https://cursor.com/security"),
    i = oi ? "" : y(2250, null);
  return `
${e} ${t} ${i}
`;
}
var pb = $t.as(li.Configuration);
pb.registerConfiguration({
  id: bE,
  order: 1,
  type: "object",
  title: "Crash Reporting",
  properties: {
    [Vo]: {
      type: "string",
      enum: ["all", "off"],
      enumDescriptions: ["Send OS-level crash reports.", "Disable crash reporting."],
      markdownDescription: fb(),
      default: "all",
      restricted: !0,
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    },
    [Pl]: {
      type: "boolean",
      markdownDescription: Ai.privacyStatementUrl ? y(2252, null, Ai.nameLong, Ai.privacyStatementUrl) : y(2251, null, Ai.nameLong),
      default: !0,
      restricted: !0,
      markdownDeprecationMessage: y(2253, null, `\`#${Vo}#\``),
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    }
  }
}), g();
var yu = class {
  constructor(e, t, i, r, s) {
    this.configurationService = e, this.telemetryService = t, this.loggerService = i, this.environmentService = r, this.productService = s, this.customTelemetryServices = new Map();
  }
  getCustomTelemetryService(e) {
    if (!this.customTelemetryServices.has(e.id)) {
      const t = Object.create(null);
      t["common.vscodemachineid"] = this.telemetryService.machineId, t["common.vscodesessionid"] = this.telemetryService.sessionId;
      const i = [e.id, JSON.stringify(t), e.aiKey],
        s = new U1(Bi.asFileUri("bootstrap-fork").fsPath, {
          serverName: "Debug Telemetry",
          timeout: 1e3 * 60 * 5,
          args: i,
          env: {
            ELECTRON_RUN_AS_NODE: 1,
            VSCODE_PIPE_LOGGING: "true",
            VSCODE_ESM_ENTRYPOINT: "vs/workbench/contrib/debug/node/telemetryApp"
          }
        }).getChannel("telemetryAppender"),
        n = [new db(s), new na(`[${e.id}] `, !1, this.loggerService, this.environmentService, this.productService)];
      this.customTelemetryServices.set(e.id, new is({
        appenders: n,
        sendErrorTelemetry: e.sendErrorTelemetry
      }, this.configurationService, this.productService));
    }
    return this.customTelemetryServices.get(e.id);
  }
  publicLog(e, t, i) {
    this.getCustomTelemetryService(e).publicLog(t, i);
  }
  publicLogError(e, t, i) {
    this.getCustomTelemetryService(e).publicLogError(t, i);
  }
};
yu = C([E(0, ut), E(1, Vt), E(2, mo), E(3, Yt), E(4, be)], yu), g();
var q1 = K("IExtensionStorageService"),
  gb = /^extensionKeys\/([^.]+\..+)@(\d+\.\d+\.\d+(-.*)?)$/,
  Ot = class extends $ {
    constructor(e, t, i) {
      super(), this.storageService = e, this.productService = t, this.logService = i, this._onDidChangeExtensionStorageToSync = this._register(new D()), this.onDidChangeExtensionStorageToSync = this._onDidChangeExtensionStorageToSync.event, this.extensionsWithKeysForSync = Ot.readAllExtensionsWithKeysForSync(e), this._register(this.storageService.onDidChangeValue(0, void 0, this._store)(r => this.onDidChangeStorageValue(r)));
    }
    static toKey(e) {
      return `extensionKeys/${Zs(e.id)}@${e.version}`;
    }
    static fromKey(e) {
      const t = gb.exec(e);
      if (t && t[1]) return {
        id: t[1],
        version: t[2]
      };
    }
    static async removeOutdatedExtensionVersions(e, t) {
      const i = await e.getInstalled(),
        r = [];
      for (const [s, n] of Ot.readAllExtensionsWithKeysForSync(t)) {
        const o = i.find(a => j(a.identifier, {
          id: s
        }))?.manifest.version;
        for (const a of n) o !== a && r.push(Ot.toKey({
          id: s,
          version: a
        }));
      }
      for (const s of r) t.remove(s, 0);
    }
    static readAllExtensionsWithKeysForSync(e) {
      const t = new Map(),
        i = e.keys(0, 1);
      for (const r of i) {
        const s = Ot.fromKey(r);
        if (s) {
          let n = t.get(s.id.toLowerCase());
          n || t.set(s.id.toLowerCase(), n = []), n.push(s.version);
        }
      }
      return t;
    }
    onDidChangeStorageValue(e) {
      if (this.extensionsWithKeysForSync.has(e.key.toLowerCase())) {
        this._onDidChangeExtensionStorageToSync.fire();
        return;
      }
      const t = Ot.fromKey(e.key);
      if (t) {
        if (this.storageService.get(e.key, 0) === void 0) this.extensionsWithKeysForSync.delete(t.id.toLowerCase());else {
          let i = this.extensionsWithKeysForSync.get(t.id.toLowerCase());
          i || this.extensionsWithKeysForSync.set(t.id.toLowerCase(), i = []), i.push(t.version), this._onDidChangeExtensionStorageToSync.fire();
        }
        return;
      }
    }
    getExtensionId(e) {
      if (Ce(e)) return e;
      const t = e.manifest ? e.manifest.publisher : e.publisher,
        i = e.manifest ? e.manifest.name : e.name;
      return Bo(t, i);
    }
    getExtensionState(e, t) {
      const i = this.getExtensionId(e),
        r = this.getExtensionStateRaw(e, t);
      if (r) try {
        return JSON.parse(r);
      } catch (s) {
        this.logService.error(`[mainThreadStorage] unexpected error parsing storage contents (extensionId: ${i}, global: ${t}): ${s}`);
      }
    }
    getExtensionStateRaw(e, t) {
      const i = this.getExtensionId(e),
        r = this.storageService.get(i, t ? 0 : 1);
      return r && r?.length > Ot.LARGE_STATE_WARNING_THRESHOLD && this.logService.warn(`[mainThreadStorage] large extension state detected (extensionId: ${i}, global: ${t}): ${r.length / 1024}kb. Consider to use 'storageUri' or 'globalStorageUri' to store this data on disk instead.`), r;
    }
    setExtensionState(e, t, i) {
      const r = this.getExtensionId(e);
      t === void 0 ? this.storageService.remove(r, i ? 0 : 1) : this.storageService.store(r, JSON.stringify(t), i ? 0 : 1, 1);
    }
    setKeysForSync(e, t) {
      this.storageService.store(Ot.toKey(e), JSON.stringify(t), 0, 1);
    }
    getKeysForSync(e) {
      const t = this.productService.extensionSyncedKeys?.[e.id.toLowerCase()],
        i = this.storageService.get(Ot.toKey(e), 0),
        r = i ? JSON.parse(i) : void 0;
      return r && t ? ri([...r, ...t]) : r || t;
    }
    addToMigrationList(e, t) {
      if (e !== t) {
        const i = this.migrationList.filter(r => !r.includes(e) && !r.includes(t));
        i.push([e, t]), this.migrationList = i;
      }
    }
    getSourceExtensionToMigrate(e) {
      const t = this.migrationList.find(([, i]) => e === i);
      return t ? t[0] : void 0;
    }
    get migrationList() {
      const e = this.storageService.get("extensionStorage.migrationList", -1, "[]");
      try {
        const t = JSON.parse(e);
        if (Array.isArray(t)) return t;
      } catch {}
      return [];
    }
    set migrationList(e) {
      e.length ? this.storageService.store("extensionStorage.migrationList", JSON.stringify(e), -1, 1) : this.storageService.remove("extensionStorage.migrationList", -1);
    }
  };
Ot.LARGE_STATE_WARNING_THRESHOLD = 512 * 1024, Ot = C([E(0, di), E(1, be), E(2, se)], Ot), g();
var mb = K("IUserDataProfileStorageService"),
  wu = class extends $ {
    constructor(e, t) {
      super(), this.storageService = t, e && (this.storageServicesMap = this._register(new ws()));
    }
    async readStorageData(e) {
      return this.withProfileScopedStorageService(e, async t => this.getItems(t));
    }
    async updateStorageData(e, t, i) {
      return this.withProfileScopedStorageService(e, async r => this.writeItems(r, t, i));
    }
    async withProfileScopedStorageService(e, t) {
      if (this.storageService.hasScope(e)) return t(this.storageService);
      let i = this.storageServicesMap?.get(e.id);
      if (!i) {
        i = new _b(this.createStorageDatabase(e)), this.storageServicesMap?.set(e.id, i);
        try {
          await i.initialize();
        } catch (r) {
          throw this.storageServicesMap?.has(e.id) ? this.storageServicesMap.deleteAndDispose(e.id) : i.dispose(), r;
        }
      }
      try {
        const r = await t(i);
        return await i.flush(), r;
      } finally {
        this.storageServicesMap?.has(e.id) || i.dispose();
      }
    }
    getItems(e) {
      const t = new Map(),
        i = r => {
          for (const s of e.keys(0, r)) t.set(s, {
            value: e.get(s, 0),
            target: r
          });
        };
      return i(0), i(1), t;
    }
    writeItems(e, t, i) {
      e.storeAll(Array.from(t.entries()).map(([r, s]) => ({
        key: r,
        value: s,
        scope: 0,
        target: i
      })), !0);
    }
  };
wu = C([E(1, di)], wu);
var vb = class extends wu {
    constructor(e, t, i, r, s) {
      super(e, r), this.remoteService = t;
      const n = t.getChannel("profileStorageListener"),
        o = this._register(new Ft());
      this._onDidChange = this._register(new D({
        onWillAddFirstListener: () => {
          o.value = n.listen("onDidChange")(a => {
            s.trace("profile storage changes", a), this._onDidChange.fire({
              targetChanges: a.targetChanges.map(c => Zt(c, i.profilesHome.scheme)),
              valueChanges: a.valueChanges.map(c => ({
                ...c,
                profile: Zt(c.profile, i.profilesHome.scheme)
              }))
            });
          });
        },
        onDidRemoveLastListener: () => o.value = void 0
      })), this.onDidChange = this._onDidChange.event;
    }
    async createStorageDatabase(e) {
      const t = this.remoteService.getChannel("storage");
      return zo(e) ? new kp(t) : new Tp(t, e);
    }
  },
  _b = class extends Kg {
    constructor(e) {
      super({
        flushInterval: 100
      }), this.profileStorageDatabase = e;
    }
    async doInitialize() {
      const e = await this.profileStorageDatabase,
        t = new en(e);
      return this._register(t.onDidChangeStorage(i => {
        this.emitDidChangeValue(0, i);
      })), this._register(pe(() => {
        t.close(), t.dispose(), zn(e) && e.dispose();
      })), this.profileStorage = t, this.profileStorage.init();
    }
    getStorage(e) {
      return e === 0 ? this.profileStorage : void 0;
    }
    getLogDetails() {}
    async switchToProfile() {}
    async switchToWorkspace() {}
    hasScope() {
      return !1;
    }
  };
g();
var Su = class extends vb {
  constructor(e, t, i, r) {
    super(!0, e, t, i, r);
  }
};
Su = C([E(0, Eo), E(1, Bt), E(2, di), E(3, se)], Su), g();
var yb = class extends $ {
  constructor({
    onDidOpenMainWindow: e,
    onDidFocusMainWindow: t,
    getActiveWindowId: i
  }) {
    super(), this.disposables = this._register(new ge()), B.latch(B.any(e, t))(this.setActiveWindow, this, this.disposables), this.firstActiveWindowIdPromise = Ut(() => i()), (async () => {
      try {
        const s = await this.firstActiveWindowIdPromise;
        this.activeWindowId = typeof this.activeWindowId == "number" ? this.activeWindowId : s;
      } catch {} finally {
        this.firstActiveWindowIdPromise = void 0;
      }
    })();
  }
  setActiveWindow(e) {
    this.firstActiveWindowIdPromise && (this.firstActiveWindowIdPromise.cancel(), this.firstActiveWindowIdPromise = void 0), this.activeWindowId = e;
  }
  async getActiveClientId() {
    return `window:${this.firstActiveWindowIdPromise ? await this.firstActiveWindowIdPromise : this.activeWindowId}`;
  }
};
g();
var wb = "signService",
  oa = K(wb);
g(), g();
var H1 = class Kv {
  constructor() {
    this.validators = new Map();
  }
  async createNewMessage(t) {
    try {
      const i = await this.getValidator();
      if (i) {
        const r = String(Kv._nextId++);
        return this.validators.set(r, i), {
          id: r,
          data: i.createNewMessage(t)
        };
      }
    } catch {}
    return {
      id: "",
      data: t
    };
  }
  async validate(t, i) {
    if (!t.id) return !0;
    const r = this.validators.get(t.id);
    if (!r) return !1;
    this.validators.delete(t.id);
    try {
      return r.validate(i) === "ok";
    } catch {
      return !1;
    } finally {
      r.dispose?.();
    }
  }
  async sign(t) {
    try {
      return await this.signValue(t);
    } catch {}
    return t;
  }
};
H1._nextId = 1;
var Sb = H1,
  Eb = class extends Sb {
    getValidator() {
      return this.vsda().then(e => new e.validator());
    }
    signValue(e) {
      return this.vsda().then(t => new t.signer().sign(e));
    }
    async vsda() {
      const e = "vsda",
        {
          default: t
        } = await import(e);
      return t;
    }
  };
g();
var bk = K("tunnelService"),
  z1 = K("sharedTunnelsService"),
  K1 = (e => (e.ConstantPrivate = "constantPrivate", e.Private = "private", e.Public = "public", e))(K1 || {});
function bb(e) {
  return !!e.forwardPort;
}
function Ib(e) {
  if (e.scheme !== "http" && e.scheme !== "https") return;
  const t = /^(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d+)$/.exec(e.authority);
  if (t) return {
    address: t[1],
    port: +t[2]
  };
}
var Eu = ["localhost", "127.0.0.1", "0:0:0:0:0:0:0:1", "::1"];
function bu(e) {
  return Eu.indexOf(e) >= 0;
}
var Iu = ["0.0.0.0", "0:0:0:0:0:0:0:0", "::"];
function mn(e) {
  return Iu.indexOf(e) >= 0;
}
function xb(e, t, i, r) {
  if (i === $i.Windows) return !1;
  if (i === $i.Macintosh && mn(t)) {
    const s = /(\d+)\.(\d+)\.(\d+)/g.exec(r);
    if (s?.length === 4 && parseInt(s[1]) >= 18) return !1;
  }
  return e < 1024;
}
var xu = class extends $ {
  constructor(e, t) {
    super(), this.logService = e, this.configurationService = t, this._onTunnelOpened = this._register(new D()), this.onTunnelOpened = this._onTunnelOpened.event, this._onTunnelClosed = this._register(new D()), this.onTunnelClosed = this._onTunnelClosed.event, this._onAddedTunnelProvider = this._register(new D()), this.onAddedTunnelProvider = this._onAddedTunnelProvider.event, this._tunnels = new Map(), this._canElevate = !1, this._canChangeProtocol = !0, this._privacyOptions = [], this._factoryInProgress = new Set();
  }
  get hasTunnelProvider() {
    return !!this._tunnelProvider;
  }
  get defaultTunnelHost() {
    const e = this.configurationService.getValue("remote.localPortHost");
    return !e || e === "localhost" ? "127.0.0.1" : "0.0.0.0";
  }
  setTunnelProvider(e) {
    return this._tunnelProvider = e, e ? (this._onAddedTunnelProvider.fire(), {
      dispose: () => {
        this._tunnelProvider === e && (this._tunnelProvider = void 0, this._canElevate = !1, this._privacyOptions = []);
      }
    }) : (this._canElevate = !1, this._privacyOptions = [], this._onAddedTunnelProvider.fire(), {
      dispose: () => {}
    });
  }
  setTunnelFeatures(e) {
    this._canElevate = e.elevation, this._privacyOptions = e.privacyOptions, this._canChangeProtocol = e.protocol;
  }
  get canChangeProtocol() {
    return this._canChangeProtocol;
  }
  get canElevate() {
    return this._canElevate;
  }
  get canChangePrivacy() {
    return this._privacyOptions.length > 0;
  }
  get privacyOptions() {
    return this._privacyOptions;
  }
  get tunnels() {
    return this.getTunnels();
  }
  async getTunnels() {
    const e = [],
      t = Array.from(this._tunnels.values());
    for (const i of t) {
      const r = Array.from(i.values());
      for (const s of r) {
        const n = await s.value;
        n && typeof n != "string" && e.push(n);
      }
    }
    return e;
  }
  async dispose() {
    super.dispose();
    for (const e of this._tunnels.values()) {
      for (const {
        value: t
      } of e.values()) await t.then(i => typeof i != "string" ? i?.dispose() : void 0);
      e.clear();
    }
    this._tunnels.clear();
  }
  setEnvironmentTunnel(e, t, i, r, s) {
    this.addTunnelToMap(e, t, Promise.resolve({
      tunnelRemoteHost: e,
      tunnelRemotePort: t,
      localAddress: i,
      privacy: r,
      protocol: s,
      dispose: () => Promise.resolve()
    }));
  }
  async getExistingTunnel(e, t) {
    (mn(e) || bu(e)) && (e = Eu[0]);
    const i = this.getTunnelFromMap(e, t);
    if (i) return ++i.refcount, i.value;
  }
  openTunnel(e, t, i, r, s, n = !1, o, a) {
    this.logService.trace(`ForwardedPorts: (TunnelService) openTunnel request for ${t}:${i} on local port ${s}.`);
    const c = this._tunnelProvider ?? e;
    if (!c) return;
    if (t || (t = "localhost"), r || (r = this.defaultTunnelHost), this._tunnelProvider && this._factoryInProgress.has(i)) {
      this.logService.debug("ForwardedPorts: (TunnelService) Another call to create a tunnel with the same address has occurred before the last one completed. This call will be ignored.");
      return;
    }
    const l = this.retainOrCreateTunnel(c, t, i, r, s, n, o, a);
    return l ? l.then(h => {
      if (h) {
        if (typeof h == "string") return this.logService.trace("ForwardedPorts: (TunnelService) The tunnel provider returned an error when creating the tunnel."), this.removeEmptyOrErrorTunnelFromMap(t, i), h;
      } else {
        this.logService.trace("ForwardedPorts: (TunnelService) New tunnel is undefined."), this.removeEmptyOrErrorTunnelFromMap(t, i);
        return;
      }
      this.logService.trace("ForwardedPorts: (TunnelService) New tunnel established.");
      const d = this.makeTunnel(h);
      return (h.tunnelRemoteHost !== t || h.tunnelRemotePort !== i) && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Host or port mismatch."), o && h.privacy !== o && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Privacy mismatch."), this._onTunnelOpened.fire(d), d;
    }) : (this.logService.trace("ForwardedPorts: (TunnelService) Tunnel was not created."), l);
  }
  makeTunnel(e) {
    return {
      tunnelRemotePort: e.tunnelRemotePort,
      tunnelRemoteHost: e.tunnelRemoteHost,
      tunnelLocalPort: e.tunnelLocalPort,
      localAddress: e.localAddress,
      privacy: e.privacy,
      protocol: e.protocol,
      dispose: async () => {
        this.logService.trace(`ForwardedPorts: (TunnelService) dispose request for ${e.tunnelRemoteHost}:${e.tunnelRemotePort} `);
        const t = this._tunnels.get(e.tunnelRemoteHost);
        if (t) {
          const i = t.get(e.tunnelRemotePort);
          i && (i.refcount--, await this.tryDisposeTunnel(e.tunnelRemoteHost, e.tunnelRemotePort, i));
        }
      }
    };
  }
  async tryDisposeTunnel(e, t, i) {
    if (i.refcount <= 0) {
      this.logService.trace(`ForwardedPorts: (TunnelService) Tunnel is being disposed ${e}:${t}.`);
      const r = i.value.then(async s => {
        s && typeof s != "string" && (await s.dispose(!0), this._onTunnelClosed.fire({
          host: s.tunnelRemoteHost,
          port: s.tunnelRemotePort
        }));
      });
      return this._tunnels.has(e) && this._tunnels.get(e).delete(t), r;
    }
  }
  async closeTunnel(e, t) {
    this.logService.trace(`ForwardedPorts: (TunnelService) close request for ${e}:${t} `);
    const i = this._tunnels.get(e);
    if (i && i.has(t)) {
      const r = i.get(t);
      r.refcount = 0, await this.tryDisposeTunnel(e, t, r);
    }
  }
  addTunnelToMap(e, t, i) {
    this._tunnels.has(e) || this._tunnels.set(e, new Map()), this._tunnels.get(e).set(t, {
      refcount: 1,
      value: i
    });
  }
  async removeEmptyOrErrorTunnelFromMap(e, t) {
    const i = this._tunnels.get(e);
    if (i) {
      const r = i.get(t),
        s = r ? await r.value : void 0;
      (!s || typeof s == "string") && i.delete(t), i.size === 0 && this._tunnels.delete(e);
    }
  }
  getTunnelFromMap(e, t) {
    const i = [e];
    bu(e) ? (i.push(...Eu), i.push(...Iu)) : mn(e) && i.push(...Iu);
    const r = i.map(s => this._tunnels.get(s));
    for (const s of r) {
      const n = s?.get(t);
      if (n) return n;
    }
  }
  canTunnel(e) {
    return !!Ib(e);
  }
  createWithProvider(e, t, i, r, s, n, o) {
    this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel with provider ${t}:${i} on local port ${r}.`);
    const a = i;
    this._factoryInProgress.add(a);
    const c = r === void 0 ? i : r,
      l = {
        elevationRequired: s ? this.isPortPrivileged(c) : !1
      },
      h = {
        remoteAddress: {
          host: t,
          port: i
        },
        localAddressPort: r,
        privacy: n,
        public: n ? n !== "private" : void 0,
        protocol: o
      },
      d = e.forwardPort(h, l);
    return d ? (this.addTunnelToMap(t, i, d), d.finally(() => {
      this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created by provider."), this._factoryInProgress.delete(a);
    })) : this._factoryInProgress.delete(a), d;
  }
};
xu = C([E(0, se), E(1, ut)], xu), g();
import * as Pb from "net";
import * as Rb from "os";
g();
import * as kb from "net";
var j1 = {
  1: !0,
  7: !0,
  9: !0,
  11: !0,
  13: !0,
  15: !0,
  17: !0,
  19: !0,
  20: !0,
  21: !0,
  22: !0,
  23: !0,
  25: !0,
  37: !0,
  42: !0,
  43: !0,
  53: !0,
  69: !0,
  77: !0,
  79: !0,
  87: !0,
  95: !0,
  101: !0,
  102: !0,
  103: !0,
  104: !0,
  109: !0,
  110: !0,
  111: !0,
  113: !0,
  115: !0,
  117: !0,
  119: !0,
  123: !0,
  135: !0,
  137: !0,
  139: !0,
  143: !0,
  161: !0,
  179: !0,
  389: !0,
  427: !0,
  465: !0,
  512: !0,
  513: !0,
  514: !0,
  515: !0,
  526: !0,
  530: !0,
  531: !0,
  532: !0,
  540: !0,
  548: !0,
  554: !0,
  556: !0,
  563: !0,
  587: !0,
  601: !0,
  636: !0,
  989: !0,
  990: !0,
  993: !0,
  995: !0,
  1719: !0,
  1720: !0,
  1723: !0,
  2049: !0,
  3659: !0,
  4045: !0,
  5060: !0,
  5061: !0,
  6e3: !0,
  6566: !0,
  6665: !0,
  6666: !0,
  6667: !0,
  6668: !0,
  6669: !0,
  6697: !0,
  10080: !0
};
function Tb(e, t, i, r = "127.0.0.1") {
  let s = !1,
    n,
    o = 1;
  const a = kb.createServer({
    pauseOnConnect: !0
  });
  function c(l, h) {
    s || (s = !0, a.removeAllListeners(), a.close(), n && clearTimeout(n), h(l));
  }
  return new Promise(l => {
    n = setTimeout(() => {
      c(0, l);
    }, i), a.on("listening", () => {
      c(e, l);
    }), a.on("error", h => {
      h && (h.code === "EADDRINUSE" || h.code === "EACCES") && o < t ? (e++, o++, a.listen(e, r)) : c(0, l);
    }), a.on("close", () => {
      c(0, l);
    }), a.listen(e, r);
  });
}
g();
import "crypto";
import "net";
import "os";
import "zlib";
g();
var Pu;
(e => {
  e.enableDiagnostics = !1, e.records = [];
  const t = new WeakMap();
  let i = 0;
  function r(n, o) {
    if (!t.has(n)) {
      const a = String(++i);
      t.set(n, a);
    }
    return t.get(n);
  }
  function s(n, o, a, c) {
    if (!e.enableDiagnostics) return;
    const l = r(n, o);
    if (c instanceof F || c instanceof Uint8Array || c instanceof ArrayBuffer || ArrayBuffer.isView(c)) {
      const h = F.alloc(c.byteLength);
      h.set(c), e.records.push({
        timestamp: Date.now(),
        id: l,
        label: o,
        type: a,
        buff: h
      });
    } else e.records.push({
      timestamp: Date.now(),
      id: l,
      label: o,
      type: a,
      data: c
    });
  }
  e.traceSocketEvent = s;
})(Pu || (Pu = {}));
var Ru = null;
function Qi() {
  return Ru || (Ru = F.alloc(0)), Ru;
}
var Ab = class {
  get byteLength() {
    return this._totalLength;
  }
  constructor() {
    this._chunks = [], this._totalLength = 0;
  }
  acceptChunk(e) {
    this._chunks.push(e), this._totalLength += e.byteLength;
  }
  read(e) {
    return this._read(e, !0);
  }
  peek(e) {
    return this._read(e, !1);
  }
  _read(e, t) {
    if (e === 0) return Qi();
    if (e > this._totalLength) throw new Error("Cannot read so many bytes!");
    if (this._chunks[0].byteLength === e) {
      const n = this._chunks[0];
      return t && (this._chunks.shift(), this._totalLength -= e), n;
    }
    if (this._chunks[0].byteLength > e) {
      const n = this._chunks[0].slice(0, e);
      return t && (this._chunks[0] = this._chunks[0].slice(e), this._totalLength -= e), n;
    }
    const i = F.alloc(e);
    let r = 0,
      s = 0;
    for (; e > 0;) {
      const n = this._chunks[s];
      if (n.byteLength > e) {
        const o = n.slice(0, e);
        i.set(o, r), r += e, t && (this._chunks[s] = n.slice(e), this._totalLength -= e), e -= e;
      } else i.set(n, r), r += n.byteLength, t ? (this._chunks.shift(), this._totalLength -= n.byteLength) : s++, e -= n.byteLength;
    }
    return i;
  }
};
function X1(e) {
  switch (e) {
    case 0:
      return "None";
    case 1:
      return "Regular";
    case 2:
      return "Control";
    case 3:
      return "Ack";
    case 5:
      return "Disconnect";
    case 6:
      return "ReplayRequest";
    case 7:
      return "PauseWriting";
    case 8:
      return "ResumeWriting";
    case 9:
      return "KeepAlive";
  }
}