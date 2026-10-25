PKs.MANAGED_SKILLS_CACHE_TTL_MS = 3e3, PKs = Ae([Uv(hg.MainThreadCursor), ey(1, ia), ey(2, ts), ey(3, bie), ey(4, Ni), ey(5, Ov), ey(6, Mh), ey(7, qh), ey(8, LPi), ey(9, vX), ey(10, O_b), ey(11, L_b), ey(12, jqe), ey(13, Uae), ey(14, kbe), ey(15, O1e), ey(16, x8c), ey(17, Fy), ey(18, TG), ey(19, NE), ey(20, Iw), ey(21, U4e), ey(22, C8t), ey(23, sbe), ey(24, Zr), ey(25, Vbe), ey(26, bfs), ey(27, N3i), ey(28, hk), ey(29, tXt), ey(30, yi), ey(31, fb), ey(32, Pr), ey(33, hat), ey(34, PEt), ey(35, PV), ey(36, D3i), ey(37, YPe), ey(38, WD), ey(39, Gx), ey(40, R_b), ey(41, Vr), ey(42, sr), ey(43, SR), ey(44, aPn), ey(45, fi), ey(46, kr), ey(47, yd), ey(48, Fv), ey(49, cs), ey(50, lms), ey(51, a5), ey(52, Fh), ey(53, A8c), ey(54, i0), ey(55, R8c), ey(56, wlt), ey(57, N_b), ey(58, SY), ey(59, VFe), ey(60, Cp)], PKs), E(), qt(), Ve(), Xi(), E(), kt();
var V$E = "timeline",
  xUc = Qn(V$E);
uz();
var K1b = class {
  constructor(t, e, n) {
    this.logService = e, this._timelineService = n, this._providerEmitters = new Map(), this._providerRegistrations = new ua(), this._proxy = t.getProxy(kb.ExtHostTimeline);
  }
  $registerTimelineProvider(t) {
    this.logService.trace(`MainThreadTimeline#registerTimelineProvider: id=${t.id}`);
    const e = this._proxy,
      n = this._providerEmitters;
    let i = n.get(t.id);
    i === void 0 && (i = new Ze(), n.set(t.id, i)), this._providerRegistrations.set(t.id, this._timelineService.registerTimelineProvider({
      ...t,
      onDidChange: i.event,
      async provideTimeline(r, s, o) {
        return _Y(await e.$getTimeline(t.id, r, s, o));
      },
      dispose() {
        n.delete(t.id), i?.dispose();
      }
    }));
  }
  $unregisterTimelineProvider(t) {
    this.logService.trace(`MainThreadTimeline#unregisterTimelineProvider: id=${t}`), this._providerRegistrations.deleteAndDispose(t);
  }
  $emitTimelineChangeEvent(t) {
    this.logService.trace(`MainThreadTimeline#emitChangeEvent: id=${t.id}, uri=${t.uri?.toString(!0)}`), this._providerEmitters.get(t.id)?.fire(t);
  }
  dispose() {
    this._providerRegistrations.dispose(), Bc(this._providerEmitters.values()), this._providerEmitters.clear();
  }
};
K1b = Ae([Uv(hg.MainThreadTimeline), F(1, Ni), F(2, xUc)], K1b), E(), Ve(), Xi(), Xn(), E(), Xn(), E(), kt();
var AUc = Qn("encryptionService"),
  GjR = Qn("encryptionMainService");
function K$E(t) {
  return t === "kwallet" || t === "kwallet5" || t === "kwallet6";
}
function Y$E(t) {
  return t === "gnome_any" || t === "gnome_libsecret" || t === "gnome_keyring";
}
kt(), er(), qt(), Xi(), Ve(), cP();
var S3t = Qn("secretStorageService"),
  RUc = class extends at {
    constructor(t, e, n, i) {
      super(), this._useInMemoryStorage = t, this._storageService = e, this._encryptionService = n, this._logService = i, this._storagePrefix = "secret://", this.onDidChangeSecretEmitter = this._register(new Ze()), this.onDidChangeSecret = this.onDidChangeSecretEmitter.event, this._sequencer = new HOe(), this._type = "unknown", this._onDidChangeValueDisposable = this._register(new Pt()), this._lazyStorageService = new A1(() => this.initialize());
    }
    get type() {
      return this._type;
    }
    get resolvedStorageService() {
      return this._lazyStorageService.value;
    }
    get(t) {
      return this._sequencer.queue(t, async () => {
        const e = await this.resolvedStorageService,
          n = this.getKey(t);
        this._logService.trace("[secrets] getting secret for key:", n);
        const i = e.get(n, -1);
        if (!i) {
          this._logService.trace("[secrets] no secret found for key:", n);
          return;
        }
        try {
          this._logService.trace("[secrets] decrypting gotten secret for key:", n);
          const r = this._type === "in-memory" ? i : await this._encryptionService.decrypt(i);
          return this._logService.trace("[secrets] decrypted secret for key:", n), r;
        } catch (r) {
          this._logService.error(r), this.delete(t);
          return;
        }
      });
    }
    set(t, e) {
      return this._sequencer.queue(t, async () => {
        const n = await this.resolvedStorageService;
        this._logService.trace("[secrets] encrypting secret for key:", t);
        let i;
        try {
          i = this._type === "in-memory" ? e : await this._encryptionService.encrypt(e);
        } catch (s) {
          throw this._logService.error(s), s;
        }
        const r = this.getKey(t);
        this._logService.trace("[secrets] storing encrypted secret for key:", r), n.store(r, i, -1, 1), this._logService.trace("[secrets] stored encrypted secret for key:", r);
      });
    }
    delete(t) {
      return this._sequencer.queue(t, async () => {
        const e = await this.resolvedStorageService,
          n = this.getKey(t);
        this._logService.trace("[secrets] deleting secret for key:", n), e.remove(n, -1), this._logService.trace("[secrets] deleted secret for key:", n);
      });
    }
    keys() {
      return this._sequencer.queue("__keys__", async () => {
        const t = await this.resolvedStorageService;
        this._logService.trace("[secrets] fetching keys of all secrets");
        const e = t.keys(-1, 1);
        return this._logService.trace("[secrets] fetched keys of all secrets"), e.filter(n => n.startsWith(this._storagePrefix)).map(n => n.slice(this._storagePrefix.length));
      });
    }
    async initialize() {
      let t;
      if (!this._useInMemoryStorage && (await this._encryptionService.isEncryptionAvailable())) this._logService.trace("[SecretStorageService] Encryption is available, using persisted storage"), this._type = "persisted", t = this._storageService;else {
        if (this._type === "in-memory") return this._storageService;
        this._logService.trace("[SecretStorageService] Encryption is not available, falling back to in-memory storage"), this._type = "in-memory", t = this._register(new Q3o());
      }
      return this._onDidChangeValueDisposable.clear(), this._onDidChangeValueDisposable.add(t.onDidChangeValue(-1, void 0, this._onDidChangeValueDisposable)(e => {
        this.onDidChangeValue(e.key);
      })), t;
    }
    reinitialize() {
      this._lazyStorageService = new A1(() => this.initialize());
    }
    onDidChangeValue(t) {
      if (!t.startsWith(this._storagePrefix)) return;
      const e = t.slice(this._storagePrefix.length);
      this._logService.trace(`[SecretStorageService] Notifying change in value for secret: ${e}`), this.onDidChangeSecretEmitter.fire(e);
    }
    getKey(t) {
      return `${this._storagePrefix}${t}`;
    }
  };
RUc = Ae([F(1, yi), F(2, AUc), F(3, Ni)], RUc), _le();
var Y1b = class extends at {
  constructor(t, e, n, i) {
    super(), this.secretStorageService = e, this.logService = n, this._sequencer = new HOe(), this._proxy = t.getProxy(kb.ExtHostSecretState), this._register(this.secretStorageService.onDidChangeSecret(r => {
      const s = this.parseKey(r);
      s && this._proxy.$onDidChangePassword(s);
    }));
  }
  $getPassword(t, e) {
    return this.logService.trace(`[mainThreadSecretState] Getting password for ${t} extension: `, e), this._sequencer.queue(t, () => this.doGetPassword(t, e));
  }
  async doGetPassword(t, e) {
    const n = this.getKey(t, e),
      i = await this.secretStorageService.get(n);
    return this.logService.trace(`[mainThreadSecretState] ${i ? "P" : "No p"}assword found for: `, t, e), i;
  }
  $setPassword(t, e, n) {
    return this.logService.trace(`[mainThreadSecretState] Setting password for ${t} extension: `, e), this._sequencer.queue(t, () => this.doSetPassword(t, e, n));
  }
  async doSetPassword(t, e, n) {
    const i = this.getKey(t, e);
    await this.secretStorageService.set(i, n), this.logService.trace("[mainThreadSecretState] Password set for: ", t, e);
  }
  $deletePassword(t, e) {
    return this.logService.trace(`[mainThreadSecretState] Deleting password for ${t} extension: `, e), this._sequencer.queue(t, () => this.doDeletePassword(t, e));
  }
  async doDeletePassword(t, e) {
    const n = this.getKey(t, e);
    await this.secretStorageService.delete(n), this.logService.trace("[mainThreadSecretState] Password deleted for: ", t, e);
  }
  $getKeys(t) {
    return this.logService.trace(`[mainThreadSecretState] Getting keys for ${t} extension: `), this._sequencer.queue(t, () => this.doGetKeys(t));
  }
  async doGetKeys(t) {
    if (!this.secretStorageService.keys) throw new Error("Secret storage service does not support keys() method");
    const n = (await this.secretStorageService.keys()).map(i => this.parseKey(i)).filter(i => i !== void 0 && i.extensionId === t).map(({
      key: i
    }) => i);
    return this.logService.trace(`[mainThreadSecretState] Got ${n.length}key(s) for: `, t), n;
  }
  getKey(t, e) {
    return JSON.stringify({
      extensionId: t,
      key: e
    });
  }
  parseKey(t) {
    try {
      return JSON.parse(t);
    } catch {
      return;
    }
  }
};
Y1b = Ae([Uv(hg.MainThreadSecretState), F(1, S3t), F(2, Ni), F(3, wX)], Y1b), E(), fo(), Ve(), Sn(), E(), kt();
var X1b = Qn("shareService"),
  Q1b = class {
    constructor(t, e) {
      this.shareService = e, this.providers = new Map(), this.providerDisposables = new ua(), this.proxy = t.getProxy(kb.ExtHostShare);
    }
    $registerShareProvider(t, e, n, i, r) {
      const s = {
        id: n,
        label: i,
        selector: e,
        priority: r,
        provideShare: async a => {
          const l = await this.proxy.$provideShare(t, a, Qs.None);
          return typeof l == "string" ? l : st.revive(l);
        }
      };
      this.providers.set(t, s);
      const o = this.shareService.registerShareProvider(s);
      this.providerDisposables.set(t, o);
    }
    $unregisterShareProvider(t) {
      this.providers.delete(t), this.providerDisposables.deleteAndDispose(t);
    }
    dispose() {
      this.providers.clear(), this.providerDisposables.dispose();
    }
  };
Q1b = Ae([Uv(hg.MainThreadShare), F(1, X1b)], Q1b), E(), Ve(), uz(), Rw();
var Z1b = class extends at {
  constructor(t, e) {
    super(), this.userDataProfileImportExportService = e, this.registeredHandlers = this._register(new ua()), this.proxy = t.getProxy(kb.ExtHostProfileContentHandlers);
  }
  async $registerProfileContentHandler(t, e, n, i) {
    this.registeredHandlers.set(t, this.userDataProfileImportExportService.registerProfileContentHandler(t, {
      name: e,
      description: n,
      extensionId: i,
      saveProfile: async (r, s, o) => {
        const a = await this.proxy.$saveProfile(t, r, s, o);
        return a ? _Y(a) : null;
      },
      readProfile: async (r, s) => this.proxy.$readProfile(t, r, s)
    }));
  }
  async $unregisterProfileContentHandler(t) {
    this.registeredHandlers.deleteAndDispose(t);
  }
};
Z1b = Ae([Uv(hg.MainThreadProfileContentHandlers), F(1, bgs)], Z1b), E(), fo(), Ve(), E(), kt();
var PUc = Qn("IAiRelatedInformationService"),
  J1b = (t => (t[t.SymbolInformation = 1] = "SymbolInformation", t[t.CommandInformation = 2] = "CommandInformation", t[t.SearchInformation = 3] = "SearchInformation", t[t.SettingInformation = 4] = "SettingInformation", t))(J1b || {}),
  eSb = class extends at {
    constructor(t, e) {
      super(), this._aiRelatedInformationService = e, this._registrations = this._register(new ua()), this._proxy = t.getProxy(kb.ExtHostAiRelatedInformation);
    }
    $getAiRelatedInformation(t, e) {
      return this._aiRelatedInformationService.getRelatedInformation(t, e, Qs.None);
    }
    $registerAiRelatedInformationProvider(t, e) {
      const n = {
        provideAiRelatedInformation: (i, r) => this._proxy.$provideAiRelatedInformation(t, i, r)
      };
      this._registrations.set(t, this._aiRelatedInformationService.registerAiRelatedInformationProvider(e, n));
    }
    $unregisterAiRelatedInformationProvider(t) {
      this._registrations.deleteAndDispose(t);
    }
  };
eSb = Ae([Uv(hg.MainThreadAiRelatedInformation), F(1, PUc)], eSb), E(), Ve(), E(), kt(), Xn(), Un(), GN(), Xi();
var tSb = Qn("IAiEmbeddingVectorService"),
  Gzi = class {
    constructor(t) {
      this.logService = t, this._providers = [];
    }
    isEnabled() {
      return this._providers.length > 0;
    }
    registerAiEmbeddingVectorProvider(t, e) {
      return this._providers.push(e), {
        dispose: () => {
          const n = this._providers.indexOf(e);
          n >= 0 && this._providers.splice(n, 1);
        }
      };
    }
    async getEmbeddingVector(t, e) {
      if (this._providers.length === 0) throw new Error("No embedding vector providers registered");
      const n = eT.create(),
        i = [],
        r = pd(Gzi.DEFAULT_TIMEOUT),
        s = e.onCancellationRequested(() => {
          s.dispose(), r.cancel();
        });
      for (const o of this._providers) i.push(XE(async a => {
        try {
          return await o.provideAiEmbeddingVector(Array.isArray(t) ? t : [t], a);
        } catch {}
        throw await r, new Error("Embedding vector provider timed out");
      }));
      i.push(XE(async o => {
        const a = o.onCancellationRequested(() => {
          r.cancel(), a.dispose();
        });
        throw await r, new Error("Embedding vector provider timed out");
      }));
      try {
        const o = await JXy(i);
        return o.length === 1 ? o[0] : o;
      } finally {
        n.stop(), this.logService.trace(`[AiEmbeddingVectorService]: getEmbeddingVector took ${n.elapsed()}ms`);
      }
    }
  };
Gzi.DEFAULT_TIMEOUT = 1e3 * 10, Gzi = Ae([F(0, Ni)], Gzi), Cn(tSb, Gzi, 1);
var nSb = class extends at {
  constructor(t, e) {
    super(), this._AiEmbeddingVectorService = e, this._registrations = this._register(new ua()), this._proxy = t.getProxy(kb.ExtHostAiEmbeddingVector);
  }
  $registerAiEmbeddingVectorProvider(t, e) {
    const n = {
      provideAiEmbeddingVector: (i, r) => this._proxy.$provideAiEmbeddingVector(e, i, r)
    };
    this._registrations.set(e, this._AiEmbeddingVectorService.registerAiEmbeddingVectorProvider(t, n));
  }
  $unregisterAiEmbeddingVectorProvider(t) {
    this._registrations.deleteAndDispose(t);
  }
};
nSb = Ae([Uv(hg.MainThreadAiEmbeddingVector), F(1, tSb)], nSb), E(), Xn(), qt(), Ve(), Qc(), ur(), Xi(), uRe(), E(), Lt();
var X$E = "onMcpCollection:",
  Q$E = t => X$E + t,
  Z$E = {
    "claude-desktop": D(7672, null),
    windsurf: D(7673, null),
    "cursor-global": D(7674, null),
    "cursor-workspace": D(7675, null)
  },
  MUc = "mcp",
  J$E = "chat.mcp.discovery.enabled",
  eHE = "chat.mcp.enabled";
E(), kt();
var lsn = Qn("mcpRegistry");
E(), gE(), sp(), ho(), Sn(), Lt(), M0(), kt();
var tHE = "ext.",
  iSb;
(t => {
  function e(n, i) {
    return n.id === i.id && n.remoteAuthority === i.remoteAuthority && n.label === i.label && n.isTrustedByDefault === i.isTrustedByDefault;
  }
  t.equals = e;
})(iSb || (iSb = {}));
var MKs;
(t => {
  function e(r) {
    return r;
  }
  t.toSerialized = e;
  function n(r) {
    return {
      id: r.id,
      label: r.label,
      launch: NUc.fromSerialized(r.launch),
      variableReplacement: r.variableReplacement ? DUc.fromSerialized(r.variableReplacement) : void 0
    };
  }
  t.fromSerialized = n;
  function i(r, s) {
    return r.id === s.id && r.label === s.label && dm(r.roots, s.roots, (o, a) => o.toString() === a.toString()) && Jh(r.launch, s.launch) && Jh(r.presentation, s.presentation) && Jh(r.variableReplacement, s.variableReplacement);
  }
  t.equals = i;
})(MKs || (MKs = {}));
var DUc;
(t => {
  function e(i) {
    return i;
  }
  t.toSerialized = e;
  function n(i) {
    return {
      section: i.section,
      folder: i.folder ? {
        ...i.folder,
        uri: st.revive(i.folder.uri)
      } : void 0,
      target: i.target
    };
  }
  t.fromSerialized = n;
})(DUc || (DUc = {}));
var nHE = Qn("IMcpService"),
  NUc;
(t => {
  function e(i) {
    return i;
  }
  t.toSerialized = e;
  function n(i) {
    switch (i.type) {
      case 2:
        return {
          type: i.type,
          uri: st.revive(i.uri),
          headers: i.headers
        };
      case 1:
        return {
          type: i.type,
          cwd: i.cwd ? st.revive(i.cwd) : void 0,
          command: i.command,
          args: i.args,
          env: i.env,
          envFile: i.envFile
        };
    }
  }
  t.fromSerialized = n;
})(NUc || (NUc = {}));
var c3;
(t => {
  let e;
  (n => {
    n[n.Stopped = 0] = "Stopped", n[n.Starting = 1] = "Starting", n[n.Running = 2] = "Running", n[n.Error = 3] = "Error";
  })(e = t.Kind || (t.Kind = {})), t.toString = n => {
    switch (n.state) {
      case 0:
        return D(7694, null);
      case 1:
        return D(7695, null);
      case 2:
        return D(7696, null);
      case 3:
        return D(7697, null, n.message);
      default:
        QL(n);
    }
  }, t.toKindString = n => {
    switch (n) {
      case 0:
        return "stopped";
      case 1:
        return "starting";
      case 2:
        return "running";
      case 3:
        return "error";
      default:
        QL(n);
    }
  }, t.canBeStarted = n => n === 3 || n === 0, t.isRunning = n => !(0, t.canBeStarted)(n.state);
})(c3 || (c3 = {}));
var iHE = class extends Error {
    constructor(t, e, n) {
      super(`MPC ${e}: ${t}`), this.code = e, this.data = n;
    }
  },
  rSb = class extends Error {};
cV();
var sSb = class extends at {
  constructor(t, e, n) {
    super(), this._extHostContext = t, this._mcpRegistry = e, this._serverIdCounter = 0, this._servers = new Map(), this._collectionDefinitions = this._register(new ua());
    const i = t.getProxy(kb.ExtHostMcp);
    this._mcpEnabled = cRe(eHE, !0, n), this._register(this._mcpRegistry.registerDelegate({
      priority: t.extensionHostKind === 2 ? 0 : 1,
      waitForInitialProviderPromises() {
        return i.$waitForInitialCollectionProviders();
      },
      canStart(r, s) {
        return !(r.remoteAuthority !== t.remoteAuthority || s.launch.type === 1 && t.extensionHostKind === 2);
      },
      start: (r, s, o) => {
        const a = ++this._serverIdCounter,
          l = new rHE(t.extensionHostKind, () => i.$stopMcp(a), c => i.$sendMessage(a, JSON.stringify(c)));
        return this._servers.set(a, l), i.$startMcp(a, o), l;
      }
    }));
  }
  $upsertMcpCollection(t, e) {
    const n = e.map(MKs.fromSerialized),
      i = this._collectionDefinitions.get(t.id);
    if (i) i.servers.set(n, void 0);else {
      const r = Sc("mcpServers", n),
        s = new Pt(),
        o = s.add(new ei());
      s.add(eh(a => {
        this._mcpEnabled.read(a) ? o.value = this._mcpRegistry.registerCollection({
          ...t,
          remoteAuthority: this._extHostContext.remoteAuthority,
          serverDefinitions: r
        }) : o.clear();
      })), this._collectionDefinitions.set(t.id, {
        fromExtHost: t,
        servers: r,
        dispose: () => s.dispose()
      });
    }
  }
  $deleteMcpCollection(t) {
    this._collectionDefinitions.deleteAndDispose(t);
  }
  $onDidChangeState(t, e) {
    const n = this._servers.get(t);
    n && (n.state.set(e, void 0), c3.isRunning(e) || (n.dispose(), this._servers.delete(t)));
  }
  $onDidPublishLog(t, e, n) {
    typeof e == "string" && (e = af.Info, n = e), this._servers.get(t)?.pushLog(e, n);
  }
  $onDidReceiveMessage(t, e) {
    this._servers.get(t)?.pushMessage(e);
  }
  dispose() {
    for (const t of this._servers.values()) t.extHostDispose();
    this._servers.clear(), super.dispose();
  }
};
sSb = Ae([Uv(hg.MainThreadMcp), F(1, lsn), F(2, fi)], sSb);
var rHE = class extends at {
  constructor(t, e, n) {
    super(), this.stop = e, this.send = n, this.state = Sc("mcpServerState", {
      state: c3.Kind.Starting
    }), this._onDidLog = this._register(new Ze()), this.onDidLog = this._onDidLog.event, this._onDidReceiveMessage = this._register(new Ze()), this.onDidReceiveMessage = this._onDidReceiveMessage.event, this._register($l(() => {
      this.pushLog(af.Info, `Starting server from ${XI(t)} extension host`);
    }));
  }
  pushLog(t, e) {
    this._onDidLog.fire({
      message: e,
      level: t
    });
  }
  pushMessage(t) {
    let e;
    try {
      e = JSON.parse(t);
    } catch {
      this.pushLog(af.Warning, `Failed to parse message: ${JSON.stringify(t)}`);
    }
    e && this._onDidReceiveMessage.fire(e);
  }
  extHostDispose() {
    c3.isRunning(this.state.get()) && (this.pushLog(af.Warning, "Extension host shut down, server will stop."), this.state.set({
      state: c3.Kind.Stopped
    }, void 0)), this.dispose();
  }
  dispose() {
    c3.isRunning(this.state.get()) && this.stop(), super.dispose();
  }
};
E(), Ve(), qt(), E(), kt();
var k3t = Qn("shellExecService");
ur(), Un(), cV(), If(), Xi(), Ctt(), wu(), er(), KIt(), Gs(), kc(), Sn(), ao(), x$(), Qc(), ME(), E();
function sHE(t) {
  return !t.isAutoRunEnabled || t.isFullAutoRunEnabled ? !1 : t.isAdminControlled ? t.sandboxingMode === "enabled" : t.sandboxAutoRunSettingEnabled;
}
Jy(), Mu(), jp(), E(), qt(), Ve(), kt(), Un();
var LUc = Qn("shellExecHostRegistry"),
  oHE = class extends at {
    constructor() {
      super(...arguments), this._hosts = new Map(), this._onDidRegisterHost = this._register(new Ze()), this.onDidRegisterHost = this._onDidRegisterHost.event, this._nextId = 0;
    }
    registerHost(t) {
      const e = this._nextId++,
        n = {
          id: e,
          ...t,
          dispose: () => {
            this._hosts.get(e) === n && this._hosts.delete(e);
          }
        };
      return this._hosts.set(e, n), this._onDidRegisterHost.fire(n), n;
    }
    getHost(t) {
      return this._hosts.get(t);
    }
    getLocal() {
      return this.getLatest(1) ?? this.getLatest(2);
    }
    getRemote(t) {
      return this.getLatest(3, t);
    }
    dispose() {
      this._hosts.clear(), super.dispose();
    }
    getLatest(t, e) {
      let n;
      for (const i of this._hosts.values()) i.kind !== t || e !== void 0 && i.remoteAuthority !== e || (n = i);
      return n;
    }
  };
Cn(LUc, oHE, 0);
var csn = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this._configurationService = n, this._storageService = i, this._remoteAgentService = r, this._terminalExecutionService = s, this._logService = o, this._notificationService = a, this._openerService = l, this._environmentService = c, this._composerModesService = u, this._adminSettingsService = d, this._sessionEmitters = this._register(new ua()), this._sessionExecutions = new Map(), this._rawSandboxSupported = !1, this._capabilitiesReceived = !1, this._hostKind = t.extensionHostKind, this._extHostShellExec = t.getProxy(kb.ExtHostShellExec), this._hostRegistration = this._register(e.registerHost({
      kind: t.extensionHostKind,
      remoteAuthority: t.remoteAuthority,
      service: this
    })), this._sandboxSupportedObs = this._register(tp(this._storageService, "sandboxSupported")), this._sandboxAutoRunSettingEnabledObs = this._register(tp(this._storageService, "sandboxAutoRunSettingEnabled")), this._devSimulateSandboxDisabledObs = this._register(tp(this._storageService, "devSimulateTerminalSandboxDisabled")), this._register(eh(p => {
      const f = this._devSimulateSandboxDisabledObs.read(p);
      try {
        const _ = !!this._remoteAgentService.getConnection() ? 3 : 1;
        if (this._hostKind !== _ || !this._capabilitiesReceived && !f) return;
        this._setEffectiveSandboxSupport(this._rawSandboxSupported);
      } catch {}
    }));
    const h = this._terminalExecutionService.onDidChangeServiceVersion;
    h && this._register(h(() => {
      try {
        const f = !!this._remoteAgentService.getConnection() ? 3 : 1;
        if (this._hostKind !== f) return;
        this._setEffectiveSandboxSupport(this._rawSandboxSupported);
      } catch {}
    }));
  }
  dispose() {
    this._hostRegistration.dispose(), super.dispose();
  }
  $acceptEvent(t, e, n) {
    if (!e || !n) {
      this._logService.warn("[MainThreadShellExec] Invalid event received:", {
        sessionId: e,
        event: n
      });
      return;
    }
    this._processEvent(e, n);
  }
  $updateShellExecCapabilities(t) {
    try {
      const e = !!this._remoteAgentService.getConnection(),
        n = e ? 3 : 1;
      if (this._logService.info(`[MainThreadShellExec] $updateShellExecCapabilities: hostKind=${this._hostKind}, expectedHost=${n}, isRemote=${e}, sandboxSupported=${t?.sandboxSupported}, linuxKernelVersion=${t?.linuxKernelVersion ?? "none"}`), this._hostKind !== n) {
        this._logService.info(`[MainThreadShellExec] Ignoring capabilities from non-authoritative host (got ${this._hostKind}, expected ${n})`);
        return;
      }
      if (this._rawSandboxSupported = !!t?.sandboxSupported, this._capabilitiesReceived = !0, this._setEffectiveSandboxSupport(this._rawSandboxSupported), this._environmentService.isGlass) return;
      if (!this._rawSandboxSupported && t?.linuxKernelVersion) {
        if (!this._shouldShowSandboxUnsupportedNotification()) {
          this._logService.info("[MainThreadShellExec] Sandbox notification skipped: sandbox auto-run is not enabled for this user");
          return;
        }
        this._showSandboxUnsupportedNotification(t.linuxKernelVersion);
      } else this._logService.info(`[MainThreadShellExec] AppArmor suggestion skipped: sandboxSupported=${this._rawSandboxSupported}, linuxKernelVersion=${t?.linuxKernelVersion ?? "none"}`);
    } catch (e) {
      this._logService.warn("[MainThreadShellExec] Error in $updateShellExecCapabilities", e);
    }
  }
  _setEffectiveSandboxSupport(t) {
    this._sandboxSupportedObs.set(uHE({
      reportedSupported: t,
      devSimulateSandboxDisabled: this._devSimulateSandboxDisabledObs.get() === !0,
      isGlass: this._environmentService.isGlass === !0,
      isShellExecMode: this._terminalExecutionService.getServiceVersion() === "v3"
    }), void 0);
  }
  _isDevContainer() {
    const t = this._environmentService.remoteAuthority;
    return t ? t.startsWith("dev-container+") || t.startsWith("attached-container+") : !1;
  }
  _shouldShowSandboxUnsupportedNotification() {
    if (this._adminSettingsService.getCached().autoRunControls?.sandboxingControls?.sandboxing === Mqt.DISABLED) return !1;
    const t = kR();
    return sHE({
      isAutoRunEnabled: this._composerModesService.getComposerAutoRun(),
      isFullAutoRunEnabled: this._composerModesService.getComposerFullAutoRun(),
      sandboxAutoRunSettingEnabled: this._sandboxAutoRunSettingEnabledObs.get() ?? !1,
      isAdminControlled: t.isAdminControlled,
      sandboxingMode: t.sandboxingControls?.sandboxing
    });
  }
  _showSandboxUnsupportedNotification(t) {
    const e = this._environmentService.remoteAuthority;
    if (this._logService.info(`[MainThreadShellExec] _showSandboxUnsupportedNotification: linuxKernelVersion=${t}, remoteAuthority=${e ?? "none"}`), this._isDevContainer()) {
      this._logService.info(`[MainThreadShellExec] Sandbox notification skipped: DevContainer detected (remoteAuthority=${e})`);
      return;
    }
    const n = pHE(t);
    if (!n) {
      this._logService.info(`[MainThreadShellExec] Sandbox notification skipped: could not parse kernel version from '${t}'`);
      return;
    }
    const [i, r] = n;
    i > 6 || i === 6 && r >= 2 ? (this._logService.info(`[MainThreadShellExec] Sandbox unsupported on Linux kernel ${i}.${r} (>= 6.2), showing AppArmor suggestion`), this._notificationService.prompt(ii.Warning, "Terminal sandbox could not start. This may be caused by an AppArmor configuration on your Linux system (kernel 6.2+). See the documentation for how to resolve this.", [{
      label: "Learn More",
      run: () => this._openerService.open(st.parse("https://cursor.com/docs/agent/terminal"), {
        openExternal: !0
      })
    }], {
      neverShowAgain: {
        id: "shellExec.sandboxAppArmorSuggestion",
        scope: Vte.WORKSPACE
      }
    })) : (this._logService.info(`[MainThreadShellExec] Sandbox unsupported on Linux kernel ${i}.${r} (< 6.2), showing kernel too old warning`), this._notificationService.prompt(ii.Warning, `Terminal sandbox is not supported on Linux kernel ${i}.${r}. Kernel 6.2 or later is required for sandboxing. See the documentation for more details.`, [{
      label: "Learn More",
      run: () => this._openerService.open(st.parse("https://cursor.com/docs/agent/terminal"), {
        openExternal: !0
      })
    }], {
      neverShowAgain: {
        id: "shellExec.sandboxKernelTooOld",
        scope: Vte.WORKSPACE
      }
    }));
  }
  _processEvent(t, e) {
    const n = this._sessionEmitters.get(t);
    if (!n) {
      this._logService.warn(`[MainThreadShellExec] No emitter found for session ${t}`);
      return;
    }
    let i;
    if (e.type === "stdout" || e.type === "stderr") i = {
      type: e.type,
      data: e.data || ""
    };else if (e.type === "suppressed_output") i = {
      type: "suppressed_output",
      charsPerSecond: e.charsPerSecond,
      thresholdCharsPerSecond: e.thresholdCharsPerSecond
    };else if (e.type === "exit") i = {
      type: "exit",
      code: e.code ?? null
    };else return;
    if (e.type === "exit") {
      const r = this._sessionExecutions.get(t) || [];
      if (r.length > 0) {
        const s = r[r.length - 1];
        s.endIndex === void 0 && (s.endIndex = Date.now());
      }
    }
    n.fire(i);
  }
  async createSession(t) {
    const e = csn._handlePool++,
      n = await this._extHostShellExec.$createSession(e, t),
      i = new Ze();
    return this._sessionEmitters.set(n, i), this._sessionExecutions.set(n, []), {
      sessionId: n
    };
  }
  onEvent(t, e) {
    if (!t || typeof t != "string") throw new Error("Invalid session ID provided");
    if (!e || typeof e != "function") throw new Error("Invalid listener function provided");
    const n = this._sessionEmitters.get(t);
    if (!n) throw new Error(`Session ${t} not found or has been disposed`);
    return n.event(e);
  }
  async execute(t, e, n) {
    const i = "[MainThreadShellExec.execute]";
    if (this._logService.debug(`${i} START - sessionId=${t}, command="${e.substring(0, 100)}${e.length > 100 ? "..." : ""}"`), this._logService.debug(`${i} opts.sandboxPolicy: ${JSON.stringify({
      type: n?.sandboxPolicy?.type,
      networkAccess: n?.sandboxPolicy?.networkAccess,
      additionalReadwritePaths: n?.sandboxPolicy?.additionalReadwritePaths
    })}`), !t || typeof t != "string") throw this._logService.error(`${i} Invalid session ID`), new Error("Invalid session ID provided");
    if (!e || typeof e != "string") throw this._logService.error(`${i} Invalid command`), new Error("Invalid command provided");
    if (!this._sessionEmitters.has(t)) throw this._logService.error(`${i} Session not found: ${t}`), new Error(`Session ${t} not found or has been disposed`);
    const r = csn._handlePool++;
    try {
      const s = this._sessionExecutions.get(t) || [],
        o = Date.now();
      s.push({
        command: e,
        startIndex: o
      }), this._sessionExecutions.set(t, s);
      const a = n ? {
        ...n,
        sandboxPolicy: hHE(n.sandboxPolicy, this._logService)
      } : void 0;
      return this._logService.debug(`${i} convertedOpts.sandboxPolicy: ${JSON.stringify(a?.sandboxPolicy)}`), this._logService.debug(`${i} Calling _extHostShellExec.$execute`), await this._extHostShellExec.$execute(r, t, e, a);
    } catch (s) {
      this._logService.error(`${i} Error:`, s);
      const o = this._sessionExecutions.get(t);
      if (o && o.length > 0) {
        const a = o[o.length - 1];
        a.command === e && a.endIndex === void 0 && o.pop();
      }
      throw s;
    }
  }
  async cancel(t) {
    const e = csn._handlePool++;
    return this._extHostShellExec.$cancel(e, t);
  }
  async disposeSession(t) {
    const e = csn._handlePool++;
    try {
      this._sessionEmitters.deleteAndDispose(t), this._sessionExecutions.delete(t), await this._extHostShellExec.$disposeSession(e, t);
    } catch (n) {
      throw this._logService.error(`[MainThreadShellExec] Error disposing session ${t}:`, n), this._sessionEmitters.deleteAndDispose(t), this._sessionExecutions.delete(t), n;
    }
  }
  getSessionHistory(t) {
    const e = this._sessionExecutions.get(t);
    if (!e) return;
    const n = e.map(i => ({
      command: i.command,
      cwd: void 0,
      startIndex: i.startIndex,
      endIndex: i.endIndex
    }));
    return {
      events: [],
      executions: n,
      cwd: void 0
    };
  }
  getSessionCurrentOutput(t) {}
  async executeHookDirect(t, e, n, i, r, s) {
    return this._extHostShellExec.$executeHookDirect(t, e, n, i, r, s);
  }
};
csn._handlePool = 0, csn = Ae([Uv(hg.MainThreadShellExec), F(1, LUc), F(2, fi), F(3, yi), F(4, Fh), F(5, VIt), F(6, Ni), F(7, $r), F(8, oc), F(9, cs), F(10, hk), F(11, fb)], csn);
var aHE = 5e3,
  lHE = 1e4;
function oSb(t, e, n, i, r) {
  return !t() || e() ? Promise.resolve() : new Promise(s => {
    let o = !1,
      a,
      l,
      c;
    const u = () => {
      o || (o = !0, l?.dispose(), c?.dispose(), a !== void 0 && clearTimeout(a), s());
    };
    if (l = n(() => {
      e() && u();
    }), c = r?.(u), !t() || e()) {
      u();
      return;
    }
    a = setTimeout(u, i);
  });
}
function cHE(t, e) {
  return !t && !e;
}
function uHE({
  reportedSupported: t,
  devSimulateSandboxDisabled: e,
  isGlass: n,
  isShellExecMode: i
}) {
  return e ? !1 : n ? t : t && i;
}
var OUc = class {
  constructor(t, e, n, i) {
    this._remoteAgentService = t, this._logService = e, this._lifecycleService = n, this._shellExecHostRegistry = i, this._sessionHost = new Map();
  }
  _getPreferred() {
    const t = this._remoteAgentService.getConnection()?.remoteAuthority;
    if (t) {
      const e = this._shellExecHostRegistry.getRemote(t);
      if (e) return e;
    }
    return this._shellExecHostRegistry.getLocal();
  }
  _getServiceForSession(t) {
    const e = this._sessionHost.get(t);
    if (e === void 0) throw new Error(`Session ${t} not found or has been disposed`);
    const n = this._shellExecHostRegistry.getHost(e);
    if (!n) throw new Error(`ShellExec service for session ${t} is not available`);
    return n.service;
  }
  _waitForRemoteHostIfExpected() {
    return oSb(() => !this._lifecycleService.willShutdown && !!this._remoteAgentService.getConnection(), () => {
      const t = this._remoteAgentService.getConnection()?.remoteAuthority;
      return t !== void 0 && !!this._shellExecHostRegistry.getRemote(t);
    }, t => this._shellExecHostRegistry.onDidRegisterHost(() => t()), aHE, t => this._lifecycleService.onWillShutdown(() => t()));
  }
  _waitForLocalHostToRegister() {
    return oSb(() => !this._lifecycleService.willShutdown, () => !!this._shellExecHostRegistry.getLatest(1), t => this._shellExecHostRegistry.onDidRegisterHost(() => t()), lHE, t => this._lifecycleService.onWillShutdown(() => t()));
  }
  async _selectPreferredWithWait() {
    await this._waitForRemoteHostIfExpected();
    const t = !!this._remoteAgentService.getConnection(),
      e = !!this._shellExecHostRegistry.getLatest(1);
    cHE(t, e) && (await this._waitForLocalHostToRegister());
    const n = this._getPreferred();
    if (!n) throw new Error("MainThreadShellExec not initialized");
    return n;
  }
  async createSession(t) {
    const e = await this._selectPreferredWithWait(),
      {
        sessionId: n
      } = await e.service.createSession(t);
    return this._sessionHost.set(n, e.id), this._logService.info(`[ShellExec] Created session ${n} on ${XI(e.kind)} host${e.remoteAuthority ? ` (${e.remoteAuthority})` : ""}`), {
      sessionId: n
    };
  }
  async cancel(t) {
    const e = this._sessionHost.get(t);
    if (e === void 0) return;
    const n = this._shellExecHostRegistry.getHost(e);
    if (!n) {
      this._sessionHost.delete(t);
      return;
    }
    return n.service.cancel(t);
  }
  async disposeSession(t) {
    const e = this._sessionHost.get(t);
    if (e === void 0) return;
    const n = this._shellExecHostRegistry.getHost(e);
    try {
      await n?.service.disposeSession(t);
    } finally {
      this._sessionHost.delete(t);
    }
  }
  async executeHookDirect(t, e, n, i, r, s) {
    return (await this._selectPreferredWithWait()).service.executeHookDirect(t, e, n, i, r, s);
  }
  onEvent(t, e) {
    return this._getServiceForSession(t).onEvent(t, e);
  }
  async execute(t, e, n) {
    return this._getServiceForSession(t).execute(t, e, n);
  }
  getSessionHistory(t) {
    try {
      return this._getServiceForSession(t).getSessionHistory(t);
    } catch {
      return;
    }
  }
  getSessionCurrentOutput(t) {
    try {
      return this._getServiceForSession(t).getSessionCurrentOutput(t);
    } catch {
      return;
    }
  }
};
OUc = Ae([F(0, Fh), F(1, Ni), F(2, Cp), F(3, LUc)], OUc);