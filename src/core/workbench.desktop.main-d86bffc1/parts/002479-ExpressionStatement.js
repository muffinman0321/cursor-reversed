Fbr.MANAGED_SKILLS_CACHE_TTL_MS = 3e3, Fbr = re([Wg(zp.MainThreadCursor), uv(1, Co), uv(2, Xs), uv(3, hH), uv(4, Gn), uv(5, jh), uv(6, yp), uv(7, Yh), uv(8, wUn), uv(9, oH), uv(10, $9p), uv(11, U9p), uv(12, YLe), uv(13, lZ), uv(14, Uoe), uv(15, Vae), uv(16, hJo), uv(17, KS), uv(18, OZ), uv(19, iP), uv(20, $0), uv(21, KNe), uv(22, Sve), uv(23, Soe), uv(24, Yo), uv(25, mae), uv(26, oar), uv(27, P9p), uv(28, PC), uv(29, sEt), uv(30, _n), uv(31, kw), uv(32, zr), uv(33, gnt), uv(34, Iit), uv(35, U8), uv(36, Q_r), uv(37, sye), uv(38, Zq), uv(39, mL), uv(40, L9p), uv(41, Mi), uv(42, Wn), uv(43, BR), uv(44, nYt), uv(45, qt), uv(46, ei), uv(47, ql), uv(48, D1), uv(49, nr), uv(50, ior), uv(51, yH), uv(52, Jd), uv(53, _Jo), uv(54, oz), uv(55, bJo), uv(56, ert), uv(57, B9p), uv(58, fZ), uv(59, XLe), uv(60, Ed)], Fbr), I(), Ct(), we(), Xn(), I(), nt();
var Xea = "timeline",
  dIy = "timeline",
  AJt = vn(dIy);
f2();
var vHp = class {
  constructor(e, t, n) {
    this.logService = t, this._timelineService = n, this._providerEmitters = new Map(), this._providerRegistrations = new fo(), this._proxy = e.getProxy(og.ExtHostTimeline);
  }
  $registerTimelineProvider(e) {
    this.logService.trace(`MainThreadTimeline#registerTimelineProvider: id=${e.id}`);
    const t = this._proxy,
      n = this._providerEmitters;
    let i = n.get(e.id);
    i === void 0 && (i = new be(), n.set(e.id, i)), this._providerRegistrations.set(e.id, this._timelineService.registerTimelineProvider({
      ...e,
      onDidChange: i.event,
      async provideTimeline(r, s, o) {
        return d$(await t.$getTimeline(e.id, r, s, o));
      },
      dispose() {
        n.delete(e.id), i?.dispose();
      }
    }));
  }
  $unregisterTimelineProvider(e) {
    this.logService.trace(`MainThreadTimeline#unregisterTimelineProvider: id=${e}`), this._providerRegistrations.deleteAndDispose(e);
  }
  $emitTimelineChangeEvent(e) {
    this.logService.trace(`MainThreadTimeline#emitChangeEvent: id=${e.id}, uri=${e.uri?.toString(!0)}`), this._providerEmitters.get(e.id)?.fire(e);
  }
  dispose() {
    this._providerRegistrations.dispose(), Oo(this._providerEmitters.values()), this._providerEmitters.clear();
  }
};
vHp = re([Wg(zp.MainThreadTimeline), C(1, Gn), C(2, AJt)], vHp), I(), we(), Xn(), gn(), I(), gn(), I(), nt();
var Zea = vn("encryptionService"),
  m_C = vn("encryptionMainService");
function hIy(e) {
  return e === "kwallet" || e === "kwallet5" || e === "kwallet6";
}
function pIy(e) {
  return e === "gnome_any" || e === "gnome_libsecret" || e === "gnome_keyring";
}
nt(), Vn(), Ct(), Xn(), we(), zC();
var Mxt = vn("secretStorageService"),
  Qea = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._useInMemoryStorage = e, this._storageService = t, this._encryptionService = n, this._logService = i, this._storagePrefix = "secret://", this.onDidChangeSecretEmitter = this._register(new be()), this.onDidChangeSecret = this.onDidChangeSecretEmitter.event, this._sequencer = new rMe(), this._type = "unknown", this._onDidChangeValueDisposable = this._register(new We()), this._lazyStorageService = new zf(() => this.initialize());
    }
    get type() {
      return this._type;
    }
    get resolvedStorageService() {
      return this._lazyStorageService.value;
    }
    get(e) {
      return this._sequencer.queue(e, async () => {
        const t = await this.resolvedStorageService,
          n = this.getKey(e);
        this._logService.trace("[secrets] getting secret for key:", n);
        const i = t.get(n, -1);
        if (!i) {
          this._logService.trace("[secrets] no secret found for key:", n);
          return;
        }
        try {
          this._logService.trace("[secrets] decrypting gotten secret for key:", n);
          const r = this._type === "in-memory" ? i : await this._encryptionService.decrypt(i);
          return this._logService.trace("[secrets] decrypted secret for key:", n), r;
        } catch (r) {
          this._logService.error(r), this.delete(e);
          return;
        }
      });
    }
    set(e, t) {
      return this._sequencer.queue(e, async () => {
        const n = await this.resolvedStorageService;
        this._logService.trace("[secrets] encrypting secret for key:", e);
        let i;
        try {
          i = this._type === "in-memory" ? t : await this._encryptionService.encrypt(t);
        } catch (s) {
          throw this._logService.error(s), s;
        }
        const r = this.getKey(e);
        this._logService.trace("[secrets] storing encrypted secret for key:", r), n.store(r, i, -1, 1), this._logService.trace("[secrets] stored encrypted secret for key:", r);
      });
    }
    delete(e) {
      return this._sequencer.queue(e, async () => {
        const t = await this.resolvedStorageService,
          n = this.getKey(e);
        this._logService.trace("[secrets] deleting secret for key:", n), t.remove(n, -1), this._logService.trace("[secrets] deleted secret for key:", n);
      });
    }
    keys() {
      return this._sequencer.queue("__keys__", async () => {
        const e = await this.resolvedStorageService;
        this._logService.trace("[secrets] fetching keys of all secrets");
        const t = e.keys(-1, 1);
        return this._logService.trace("[secrets] fetched keys of all secrets"), t.filter(n => n.startsWith(this._storagePrefix)).map(n => n.slice(this._storagePrefix.length));
      });
    }
    async initialize() {
      let e;
      if (!this._useInMemoryStorage && (await this._encryptionService.isEncryptionAvailable())) this._logService.trace("[SecretStorageService] Encryption is available, using persisted storage"), this._type = "persisted", e = this._storageService;else {
        if (this._type === "in-memory") return this._storageService;
        this._logService.trace("[SecretStorageService] Encryption is not available, falling back to in-memory storage"), this._type = "in-memory", e = this._register(new Pos());
      }
      return this._onDidChangeValueDisposable.clear(), this._onDidChangeValueDisposable.add(e.onDidChangeValue(-1, void 0, this._onDidChangeValueDisposable)(t => {
        this.onDidChangeValue(t.key);
      })), e;
    }
    reinitialize() {
      this._lazyStorageService = new zf(() => this.initialize());
    }
    onDidChangeValue(e) {
      if (!e.startsWith(this._storagePrefix)) return;
      const t = e.slice(this._storagePrefix.length);
      this._logService.trace(`[SecretStorageService] Notifying change in value for secret: ${t}`), this.onDidChangeSecretEmitter.fire(t);
    }
    getKey(e) {
      return `${this._storagePrefix}${e}`;
    }
  };
Qea = re([C(1, _n), C(2, Zea), C(3, Gn)], Qea), $Z();
var _Hp = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.secretStorageService = t, this.logService = n, this._sequencer = new rMe(), this._proxy = e.getProxy(og.ExtHostSecretState), this._register(this.secretStorageService.onDidChangeSecret(r => {
      const s = this.parseKey(r);
      s && this._proxy.$onDidChangePassword(s);
    }));
  }
  $getPassword(e, t) {
    return this.logService.trace(`[mainThreadSecretState] Getting password for ${e} extension: `, t), this._sequencer.queue(e, () => this.doGetPassword(e, t));
  }
  async doGetPassword(e, t) {
    const n = this.getKey(e, t),
      i = await this.secretStorageService.get(n);
    return this.logService.trace(`[mainThreadSecretState] ${i ? "P" : "No p"}assword found for: `, e, t), i;
  }
  $setPassword(e, t, n) {
    return this.logService.trace(`[mainThreadSecretState] Setting password for ${e} extension: `, t), this._sequencer.queue(e, () => this.doSetPassword(e, t, n));
  }
  async doSetPassword(e, t, n) {
    const i = this.getKey(e, t);
    await this.secretStorageService.set(i, n), this.logService.trace("[mainThreadSecretState] Password set for: ", e, t);
  }
  $deletePassword(e, t) {
    return this.logService.trace(`[mainThreadSecretState] Deleting password for ${e} extension: `, t), this._sequencer.queue(e, () => this.doDeletePassword(e, t));
  }
  async doDeletePassword(e, t) {
    const n = this.getKey(e, t);
    await this.secretStorageService.delete(n), this.logService.trace("[mainThreadSecretState] Password deleted for: ", e, t);
  }
  $getKeys(e) {
    return this.logService.trace(`[mainThreadSecretState] Getting keys for ${e} extension: `), this._sequencer.queue(e, () => this.doGetKeys(e));
  }
  async doGetKeys(e) {
    if (!this.secretStorageService.keys) throw new Error("Secret storage service does not support keys() method");
    const n = (await this.secretStorageService.keys()).map(i => this.parseKey(i)).filter(i => i !== void 0 && i.extensionId === e).map(({
      key: i
    }) => i);
    return this.logService.trace(`[mainThreadSecretState] Got ${n.length}key(s) for: `, e), n;
  }
  getKey(e, t) {
    return JSON.stringify({
      extensionId: e,
      key: t
    });
  }
  parseKey(e) {
    try {
      return JSON.parse(e);
    } catch {
      return;
    }
  }
};
_Hp = re([Wg(zp.MainThreadSecretState), C(1, Mxt), C(2, Gn), C(3, fH)], _Hp), I(), Lr(), we(), Qt(), I(), nt();
var Bbr = vn("shareService"),
  bHp = class {
    constructor(e, t) {
      this.shareService = t, this.providers = new Map(), this.providerDisposables = new fo(), this.proxy = e.getProxy(og.ExtHostShare);
    }
    $registerShareProvider(e, t, n, i, r) {
      const s = {
        id: n,
        label: i,
        selector: t,
        priority: r,
        provideShare: async a => {
          const c = await this.proxy.$provideShare(e, a, ur.None);
          return typeof c == "string" ? c : Ae.revive(c);
        }
      };
      this.providers.set(e, s);
      const o = this.shareService.registerShareProvider(s);
      this.providerDisposables.set(e, o);
    }
    $unregisterShareProvider(e) {
      this.providers.delete(e), this.providerDisposables.deleteAndDispose(e);
    }
    dispose() {
      this.providers.clear(), this.providerDisposables.dispose();
    }
  };
bHp = re([Wg(zp.MainThreadShare), C(1, Bbr)], bHp), I(), we(), f2(), py();
var yHp = class extends Ee {
  constructor(e, t) {
    super(), this.userDataProfileImportExportService = t, this.registeredHandlers = this._register(new fo()), this.proxy = e.getProxy(og.ExtHostProfileContentHandlers);
  }
  async $registerProfileContentHandler(e, t, n, i) {
    this.registeredHandlers.set(e, this.userDataProfileImportExportService.registerProfileContentHandler(e, {
      name: t,
      description: n,
      extensionId: i,
      saveProfile: async (r, s, o) => {
        const a = await this.proxy.$saveProfile(e, r, s, o);
        return a ? d$(a) : null;
      },
      readProfile: async (r, s) => this.proxy.$readProfile(e, r, s)
    }));
  }
  async $unregisterProfileContentHandler(e) {
    this.registeredHandlers.deleteAndDispose(e);
  }
};
yHp = re([Wg(zp.MainThreadProfileContentHandlers), C(1, FYt)], yHp), I(), Lr(), we(), I(), nt();
var kGn = vn("IAiRelatedInformationService"),
  Jea = (e => (e[e.SymbolInformation = 1] = "SymbolInformation", e[e.CommandInformation = 2] = "CommandInformation", e[e.SearchInformation = 3] = "SearchInformation", e[e.SettingInformation = 4] = "SettingInformation", e))(Jea || {}),
  SHp = class extends Ee {
    constructor(e, t) {
      super(), this._aiRelatedInformationService = t, this._registrations = this._register(new fo()), this._proxy = e.getProxy(og.ExtHostAiRelatedInformation);
    }
    $getAiRelatedInformation(e, t) {
      return this._aiRelatedInformationService.getRelatedInformation(e, t, ur.None);
    }
    $registerAiRelatedInformationProvider(e, t) {
      const n = {
        provideAiRelatedInformation: (i, r) => this._proxy.$provideAiRelatedInformation(e, i, r)
      };
      this._registrations.set(e, this._aiRelatedInformationService.registerAiRelatedInformationProvider(t, n));
    }
    $unregisterAiRelatedInformationProvider(e) {
      this._registrations.deleteAndDispose(e);
    }
  };
SHp = re([Wg(zp.MainThreadAiRelatedInformation), C(1, kGn)], SHp), I(), we(), I(), nt(), gn(), Mn(), sR(), Xn();
var kHp = vn("IAiEmbeddingVectorService"),
  wGn = class {
    constructor(e) {
      this.logService = e, this._providers = [];
    }
    isEnabled() {
      return this._providers.length > 0;
    }
    registerAiEmbeddingVectorProvider(e, t) {
      return this._providers.push(t), {
        dispose: () => {
          const n = this._providers.indexOf(t);
          n >= 0 && this._providers.splice(n, 1);
        }
      };
    }
    async getEmbeddingVector(e, t) {
      if (this._providers.length === 0) throw new Error("No embedding vector providers registered");
      const n = Dk.create(),
        i = [],
        r = $l(wGn.DEFAULT_TIMEOUT),
        s = t.onCancellationRequested(() => {
          s.dispose(), r.cancel();
        });
      for (const o of this._providers) i.push(Vb(async a => {
        try {
          return await o.provideAiEmbeddingVector(Array.isArray(e) ? e : [e], a);
        } catch {}
        throw await r, new Error("Embedding vector provider timed out");
      }));
      i.push(Vb(async o => {
        const a = o.onCancellationRequested(() => {
          r.cancel(), a.dispose();
        });
        throw await r, new Error("Embedding vector provider timed out");
      }));
      try {
        const o = await nUc(i);
        return o.length === 1 ? o[0] : o;
      } finally {
        n.stop(), this.logService.trace(`[AiEmbeddingVectorService]: getEmbeddingVector took ${n.elapsed()}ms`);
      }
    }
  };
wGn.DEFAULT_TIMEOUT = 1e3 * 10, wGn = re([C(0, Gn)], wGn), un(kHp, wGn, 1);
var wHp = class extends Ee {
  constructor(e, t) {
    super(), this._AiEmbeddingVectorService = t, this._registrations = this._register(new fo()), this._proxy = e.getProxy(og.ExtHostAiEmbeddingVector);
  }
  $registerAiEmbeddingVectorProvider(e, t) {
    const n = {
      provideAiEmbeddingVector: (i, r) => this._proxy.$provideAiEmbeddingVector(t, i, r)
    };
    this._registrations.set(t, this._AiEmbeddingVectorService.registerAiEmbeddingVectorProvider(e, n));
  }
  $unregisterAiEmbeddingVectorProvider(e) {
    this._registrations.deleteAndDispose(e);
  }
};
wHp = re([Wg(zp.MainThreadAiEmbeddingVector), C(1, kHp)], wHp), I(), gn(), Ct(), we(), Ya(), Sn(), Xn(), b$(), I(), ut();
var mIy = "onMcpCollection:",
  gIy = e => mIy + e,
  fIy = {
    "claude-desktop": k(7672, null),
    windsurf: k(7673, null),
    "cursor-global": k(7674, null),
    "cursor-workspace": k(7675, null)
  },
  eta = "mcp",
  vIy = "chat.mcp.discovery.enabled",
  _Iy = "chat.mcp.enabled";
I(), nt();
var Dxt = vn("mcpRegistry");
I(), qC(), bu(), br(), Qt(), ut(), V_(), nt();
var bIy = "ext.",
  CHp;
(e => {
  function t(n, i) {
    return n.id === i.id && n.remoteAuthority === i.remoteAuthority && n.label === i.label && n.isTrustedByDefault === i.isTrustedByDefault;
  }
  e.equals = t;
})(CHp || (CHp = {}));
var Ubr;
(e => {
  function t(r) {
    return r;
  }
  e.toSerialized = t;
  function n(r) {
    return {
      id: r.id,
      label: r.label,
      launch: nta.fromSerialized(r.launch),
      variableReplacement: r.variableReplacement ? tta.fromSerialized(r.variableReplacement) : void 0
    };
  }
  e.fromSerialized = n;
  function i(r, s) {
    return r.id === s.id && r.label === s.label && nh(r.roots, s.roots, (o, a) => o.toString() === a.toString()) && Wd(r.launch, s.launch) && Wd(r.presentation, s.presentation) && Wd(r.variableReplacement, s.variableReplacement);
  }
  e.equals = i;
})(Ubr || (Ubr = {}));
var tta;
(e => {
  function t(i) {
    return i;
  }
  e.toSerialized = t;
  function n(i) {
    return {
      section: i.section,
      folder: i.folder ? {
        ...i.folder,
        uri: Ae.revive(i.folder.uri)
      } : void 0,
      target: i.target
    };
  }
  e.fromSerialized = n;
})(tta || (tta = {}));
var yIy = vn("IMcpService"),
  nta;
(e => {
  function t(i) {
    return i;
  }
  e.toSerialized = t;
  function n(i) {
    switch (i.type) {
      case 2:
        return {
          type: i.type,
          uri: Ae.revive(i.uri),
          headers: i.headers
        };
      case 1:
        return {
          type: i.type,
          cwd: i.cwd ? Ae.revive(i.cwd) : void 0,
          command: i.command,
          args: i.args,
          env: i.env,
          envFile: i.envFile
        };
    }
  }
  e.fromSerialized = n;
})(nta || (nta = {}));
var $A;
(e => {
  let t;
  (n => {
    n[n.Stopped = 0] = "Stopped", n[n.Starting = 1] = "Starting", n[n.Running = 2] = "Running", n[n.Error = 3] = "Error";
  })(t = e.Kind || (e.Kind = {})), e.toString = n => {
    switch (n.state) {
      case 0:
        return k(7694, null);
      case 1:
        return k(7695, null);
      case 2:
        return k(7696, null);
      case 3:
        return k(7697, null, n.message);
      default:
        eN(n);
    }
  }, e.toKindString = n => {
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
        eN(n);
    }
  }, e.canBeStarted = n => n === 3 || n === 0, e.isRunning = n => !(0, e.canBeStarted)(n.state);
})($A || ($A = {}));
var SIy = class extends Error {
    constructor(e, t, n) {
      super(`MPC ${t}: ${e}`), this.code = t, this.data = n;
    }
  },
  THp = class extends Error {};
k8();
var EHp = class extends Ee {
  constructor(e, t, n) {
    super(), this._extHostContext = e, this._mcpRegistry = t, this._serverIdCounter = 0, this._servers = new Map(), this._collectionDefinitions = this._register(new fo());
    const i = e.getProxy(og.ExtHostMcp);
    this._mcpEnabled = JW(_Iy, !0, n), this._register(this._mcpRegistry.registerDelegate({
      priority: e.extensionHostKind === 2 ? 0 : 1,
      waitForInitialProviderPromises() {
        return i.$waitForInitialCollectionProviders();
      },
      canStart(r, s) {
        return !(r.remoteAuthority !== e.remoteAuthority || s.launch.type === 1 && e.extensionHostKind === 2);
      },
      start: (r, s, o) => {
        const a = ++this._serverIdCounter,
          c = new kIy(e.extensionHostKind, () => i.$stopMcp(a), l => i.$sendMessage(a, JSON.stringify(l)));
        return this._servers.set(a, c), i.$startMcp(a, o), c;
      }
    }));
  }
  $upsertMcpCollection(e, t) {
    const n = t.map(Ubr.fromSerialized),
      i = this._collectionDefinitions.get(e.id);
    if (i) i.servers.set(n, void 0);else {
      const r = Qo("mcpServers", n),
        s = new We(),
        o = s.add(new on());
      s.add(Kc(a => {
        this._mcpEnabled.read(a) ? o.value = this._mcpRegistry.registerCollection({
          ...e,
          remoteAuthority: this._extHostContext.remoteAuthority,
          serverDefinitions: r
        }) : o.clear();
      })), this._collectionDefinitions.set(e.id, {
        fromExtHost: e,
        servers: r,
        dispose: () => s.dispose()
      });
    }
  }
  $deleteMcpCollection(e) {
    this._collectionDefinitions.deleteAndDispose(e);
  }
  $onDidChangeState(e, t) {
    const n = this._servers.get(e);
    n && (n.state.set(t, void 0), $A.isRunning(t) || (n.dispose(), this._servers.delete(e)));
  }
  $onDidPublishLog(e, t, n) {
    typeof t == "string" && (t = Nh.Info, n = t), this._servers.get(e)?.pushLog(t, n);
  }
  $onDidReceiveMessage(e, t) {
    this._servers.get(e)?.pushMessage(t);
  }
  dispose() {
    for (const e of this._servers.values()) e.extHostDispose();
    this._servers.clear(), super.dispose();
  }
};
EHp = re([Wg(zp.MainThreadMcp), C(1, Dxt), C(2, qt)], EHp);
var kIy = class extends Ee {
  constructor(e, t, n) {
    super(), this.stop = t, this.send = n, this.state = Qo("mcpServerState", {
      state: $A.Kind.Starting
    }), this._onDidLog = this._register(new be()), this.onDidLog = this._onDidLog.event, this._onDidReceiveMessage = this._register(new be()), this.onDidReceiveMessage = this._onDidReceiveMessage.event, this._register(nl(() => {
      this.pushLog(Nh.Info, `Starting server from ${F0(e)} extension host`);
    }));
  }
  pushLog(e, t) {
    this._onDidLog.fire({
      message: t,
      level: e
    });
  }
  pushMessage(e) {
    let t;
    try {
      t = JSON.parse(e);
    } catch {
      this.pushLog(Nh.Warning, `Failed to parse message: ${JSON.stringify(e)}`);
    }
    t && this._onDidReceiveMessage.fire(t);
  }
  extHostDispose() {
    $A.isRunning(this.state.get()) && (this.pushLog(Nh.Warning, "Extension host shut down, server will stop."), this.state.set({
      state: $A.Kind.Stopped
    }, void 0)), this.dispose();
  }
  dispose() {
    $A.isRunning(this.state.get()) && this.stop(), super.dispose();
  }
};
I(), we(), Ct(), I(), nt();
var RJt = vn("shellExecService");
Sn(), Mn(), k8(), Mp(), Xn(), VUe(), sd(), Vn(), Urt(), tr(), lo(), Qt(), jr(), g9(), Ya(), DA(), I();
function wIy(e) {
  return !e.isAutoRunEnabled || e.isFullAutoRunEnabled ? !1 : e.isAdminControlled ? e.sandboxingMode === "enabled" : e.sandboxAutoRunSettingEnabled;
}
I1(), $u(), Nd(), I(), Ct(), we(), nt(), Mn();
var ita = vn("shellExecHostRegistry"),
  CIy = class extends Ee {
    constructor() {
      super(...arguments), this._hosts = new Map(), this._onDidRegisterHost = this._register(new be()), this.onDidRegisterHost = this._onDidRegisterHost.event, this._nextId = 0;
    }
    registerHost(e) {
      const t = this._nextId++,
        n = {
          id: t,
          ...e,
          dispose: () => {
            this._hosts.get(t) === n && this._hosts.delete(t);
          }
        };
      return this._hosts.set(t, n), this._onDidRegisterHost.fire(n), n;
    }
    getHost(e) {
      return this._hosts.get(e);
    }
    getLocal() {
      return this.getLatest(1) ?? this.getLatest(2);
    }
    getRemote(e) {
      return this.getLatest(3, e);
    }
    dispose() {
      this._hosts.clear(), super.dispose();
    }
    getLatest(e, t) {
      let n;
      for (const i of this._hosts.values()) i.kind !== e || t !== void 0 && i.remoteAuthority !== t || (n = i);
      return n;
    }
  };
un(ita, CIy, 0);
var Pxt = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this._configurationService = n, this._storageService = i, this._remoteAgentService = r, this._terminalExecutionService = s, this._logService = o, this._notificationService = a, this._openerService = c, this._environmentService = l, this._composerModesService = u, this._adminSettingsService = h, this._sessionEmitters = this._register(new fo()), this._sessionExecutions = new Map(), this._rawSandboxSupported = !1, this._capabilitiesReceived = !1, this._hostKind = e.extensionHostKind, this._extHostShellExec = e.getProxy(og.ExtHostShellExec), this._hostRegistration = this._register(t.registerHost({
      kind: e.extensionHostKind,
      remoteAuthority: e.remoteAuthority,
      service: this
    })), this._sandboxSupportedObs = this._register(Rh(this._storageService, "sandboxSupported")), this._sandboxAutoRunSettingEnabledObs = this._register(Rh(this._storageService, "sandboxAutoRunSettingEnabled")), this._devSimulateSandboxDisabledObs = this._register(Rh(this._storageService, "devSimulateTerminalSandboxDisabled")), this._register(Kc(g => {
      const f = this._devSimulateSandboxDisabledObs.read(g);
      try {
        const b = !!this._remoteAgentService.getConnection() ? 3 : 1;
        if (this._hostKind !== b || !this._capabilitiesReceived && !f) return;
        this._setEffectiveSandboxSupport(this._rawSandboxSupported);
      } catch {}
    }));
    const p = this._terminalExecutionService.onDidChangeServiceVersion;
    p && this._register(p(() => {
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
  $acceptEvent(e, t, n) {
    if (!t || !n) {
      this._logService.warn("[MainThreadShellExec] Invalid event received:", {
        sessionId: t,
        event: n
      });
      return;
    }
    this._processEvent(t, n);
  }
  $updateShellExecCapabilities(e) {
    try {
      const t = !!this._remoteAgentService.getConnection(),
        n = t ? 3 : 1;
      if (this._logService.info(`[MainThreadShellExec] $updateShellExecCapabilities: hostKind=${this._hostKind}, expectedHost=${n}, isRemote=${t}, sandboxSupported=${e?.sandboxSupported}, linuxKernelVersion=${e?.linuxKernelVersion ?? "none"}`), this._hostKind !== n) {
        this._logService.info(`[MainThreadShellExec] Ignoring capabilities from non-authoritative host (got ${this._hostKind}, expected ${n})`);
        return;
      }
      if (this._rawSandboxSupported = !!e?.sandboxSupported, this._capabilitiesReceived = !0, this._setEffectiveSandboxSupport(this._rawSandboxSupported), this._environmentService.isGlass) return;
      if (!this._rawSandboxSupported && e?.linuxKernelVersion) {
        if (!this._shouldShowSandboxUnsupportedNotification()) {
          this._logService.info("[MainThreadShellExec] Sandbox notification skipped: sandbox auto-run is not enabled for this user");
          return;
        }
        this._showSandboxUnsupportedNotification(e.linuxKernelVersion);
      } else this._logService.info(`[MainThreadShellExec] AppArmor suggestion skipped: sandboxSupported=${this._rawSandboxSupported}, linuxKernelVersion=${e?.linuxKernelVersion ?? "none"}`);
    } catch (t) {
      this._logService.warn("[MainThreadShellExec] Error in $updateShellExecCapabilities", t);
    }
  }
  _setEffectiveSandboxSupport(e) {
    this._sandboxSupportedObs.set(xIy({
      reportedSupported: e,
      devSimulateSandboxDisabled: this._devSimulateSandboxDisabledObs.get() === !0,
      isGlass: this._environmentService.isGlass === !0,
      isShellExecMode: this._terminalExecutionService.getServiceVersion() === "v3"
    }), void 0);
  }
  _isDevContainer() {
    const e = this._environmentService.remoteAuthority;
    return e ? e.startsWith("dev-container+") || e.startsWith("attached-container+") : !1;
  }
  _shouldShowSandboxUnsupportedNotification() {
    if (this._adminSettingsService.getCached().autoRunControls?.sandboxingControls?.sandboxing === Zwt.DISABLED) return !1;
    const e = lE();
    return wIy({
      isAutoRunEnabled: this._composerModesService.getComposerAutoRun(),
      isFullAutoRunEnabled: this._composerModesService.getComposerFullAutoRun(),
      sandboxAutoRunSettingEnabled: this._sandboxAutoRunSettingEnabledObs.get() ?? !1,
      isAdminControlled: e.isAdminControlled,
      sandboxingMode: e.sandboxingControls?.sandboxing
    });
  }
  _showSandboxUnsupportedNotification(e) {
    const t = this._environmentService.remoteAuthority;
    if (this._logService.info(`[MainThreadShellExec] _showSandboxUnsupportedNotification: linuxKernelVersion=${e}, remoteAuthority=${t ?? "none"}`), this._isDevContainer()) {
      this._logService.info(`[MainThreadShellExec] Sandbox notification skipped: DevContainer detected (remoteAuthority=${t})`);
      return;
    }
    const n = MIy(e);
    if (!n) {
      this._logService.info(`[MainThreadShellExec] Sandbox notification skipped: could not parse kernel version from '${e}'`);
      return;
    }
    const [i, r] = n;
    i > 6 || i === 6 && r >= 2 ? (this._logService.info(`[MainThreadShellExec] Sandbox unsupported on Linux kernel ${i}.${r} (>= 6.2), showing AppArmor suggestion`), this._notificationService.prompt(_i.Warning, "Terminal sandbox could not start. This may be caused by an AppArmor configuration on your Linux system (kernel 6.2+). See the documentation for how to resolve this.", [{
      label: "Learn More",
      run: () => this._openerService.open(Ae.parse("https://cursor.com/docs/agent/terminal"), {
        openExternal: !0
      })
    }], {
      neverShowAgain: {
        id: "shellExec.sandboxAppArmorSuggestion",
        scope: mue.WORKSPACE
      }
    })) : (this._logService.info(`[MainThreadShellExec] Sandbox unsupported on Linux kernel ${i}.${r} (< 6.2), showing kernel too old warning`), this._notificationService.prompt(_i.Warning, `Terminal sandbox is not supported on Linux kernel ${i}.${r}. Kernel 6.2 or later is required for sandboxing. See the documentation for more details.`, [{
      label: "Learn More",
      run: () => this._openerService.open(Ae.parse("https://cursor.com/docs/agent/terminal"), {
        openExternal: !0
      })
    }], {
      neverShowAgain: {
        id: "shellExec.sandboxKernelTooOld",
        scope: mue.WORKSPACE
      }
    }));
  }
  _processEvent(e, t) {
    const n = this._sessionEmitters.get(e);
    if (!n) {
      this._logService.warn(`[MainThreadShellExec] No emitter found for session ${e}`);
      return;
    }
    let i;
    if (t.type === "stdout" || t.type === "stderr") i = {
      type: t.type,
      data: t.data || ""
    };else if (t.type === "suppressed_output") i = {
      type: "suppressed_output",
      charsPerSecond: t.charsPerSecond,
      thresholdCharsPerSecond: t.thresholdCharsPerSecond
    };else if (t.type === "exit") i = {
      type: "exit",
      code: t.code ?? null
    };else return;
    if (t.type === "exit") {
      const r = this._sessionExecutions.get(e) || [];
      if (r.length > 0) {
        const s = r[r.length - 1];
        s.endIndex === void 0 && (s.endIndex = Date.now());
      }
    }
    n.fire(i);
  }
  async createSession(e) {
    const t = Pxt._handlePool++,
      n = await this._extHostShellExec.$createSession(t, e),
      i = new be();
    return this._sessionEmitters.set(n, i), this._sessionExecutions.set(n, []), {
      sessionId: n
    };
  }
  onEvent(e, t) {
    if (!e || typeof e != "string") throw new Error("Invalid session ID provided");
    if (!t || typeof t != "function") throw new Error("Invalid listener function provided");
    const n = this._sessionEmitters.get(e);
    if (!n) throw new Error(`Session ${e} not found or has been disposed`);
    return n.event(t);
  }
  async execute(e, t, n) {
    const i = "[MainThreadShellExec.execute]";
    if (this._logService.debug(`${i} START - sessionId=${e}, command="${t.substring(0, 100)}${t.length > 100 ? "..." : ""}"`), this._logService.debug(`${i} opts.sandboxPolicy: ${JSON.stringify({
      type: n?.sandboxPolicy?.type,
      networkAccess: n?.sandboxPolicy?.networkAccess,
      additionalReadwritePaths: n?.sandboxPolicy?.additionalReadwritePaths
    })}`), !e || typeof e != "string") throw this._logService.error(`${i} Invalid session ID`), new Error("Invalid session ID provided");
    if (!t || typeof t != "string") throw this._logService.error(`${i} Invalid command`), new Error("Invalid command provided");
    if (!this._sessionEmitters.has(e)) throw this._logService.error(`${i} Session not found: ${e}`), new Error(`Session ${e} not found or has been disposed`);
    const r = Pxt._handlePool++;
    try {
      const s = this._sessionExecutions.get(e) || [],
        o = Date.now();
      s.push({
        command: t,
        startIndex: o
      }), this._sessionExecutions.set(e, s);
      const a = n ? {
        ...n,
        sandboxPolicy: RIy(n.sandboxPolicy, this._logService)
      } : void 0;
      return this._logService.debug(`${i} convertedOpts.sandboxPolicy: ${JSON.stringify(a?.sandboxPolicy)}`), this._logService.debug(`${i} Calling _extHostShellExec.$execute`), await this._extHostShellExec.$execute(r, e, t, a);
    } catch (s) {
      this._logService.error(`${i} Error:`, s);
      const o = this._sessionExecutions.get(e);
      if (o && o.length > 0) {
        const a = o[o.length - 1];
        a.command === t && a.endIndex === void 0 && o.pop();
      }
      throw s;
    }
  }
  async cancel(e) {
    const t = Pxt._handlePool++;
    return this._extHostShellExec.$cancel(t, e);
  }
  async disposeSession(e) {
    const t = Pxt._handlePool++;
    try {
      this._sessionEmitters.deleteAndDispose(e), this._sessionExecutions.delete(e), await this._extHostShellExec.$disposeSession(t, e);
    } catch (n) {
      throw this._logService.error(`[MainThreadShellExec] Error disposing session ${e}:`, n), this._sessionEmitters.deleteAndDispose(e), this._sessionExecutions.delete(e), n;
    }
  }
  getSessionHistory(e) {
    const t = this._sessionExecutions.get(e);
    if (!t) return;
    const n = t.map(i => ({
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
  getSessionCurrentOutput(e) {}
  async executeHookDirect(e, t, n, i, r, s) {
    return this._extHostShellExec.$executeHookDirect(e, t, n, i, r, s);
  }
};
Pxt._handlePool = 0, Pxt = re([Wg(zp.MainThreadShellExec), C(1, ita), C(2, qt), C(3, _n), C(4, Jd), C(5, Brt), C(6, Gn), C(7, pi), C(8, zs), C(9, nr), C(10, PC), C(11, kw)], Pxt);
var TIy = 5e3,
  EIy = 1e4;
function IHp(e, t, n, i, r) {
  return !e() || t() ? Promise.resolve() : new Promise(s => {
    let o = !1,
      a,
      c,
      l;
    const u = () => {
      o || (o = !0, c?.dispose(), l?.dispose(), a !== void 0 && clearTimeout(a), s());
    };
    if (c = n(() => {
      t() && u();
    }), l = r?.(u), !e() || t()) {
      u();
      return;
    }
    a = setTimeout(u, i);
  });
}
function IIy(e, t) {
  return !e && !t;
}
function xIy({
  reportedSupported: e,
  devSimulateSandboxDisabled: t,
  isGlass: n,
  isShellExecMode: i
}) {
  return t ? !1 : n ? e : e && i;
}
var rta = class {
  constructor(e, t, n, i) {
    this._remoteAgentService = e, this._logService = t, this._lifecycleService = n, this._shellExecHostRegistry = i, this._sessionHost = new Map();
  }
  _getPreferred() {
    const e = this._remoteAgentService.getConnection()?.remoteAuthority;
    if (e) {
      const t = this._shellExecHostRegistry.getRemote(e);
      if (t) return t;
    }
    return this._shellExecHostRegistry.getLocal();
  }
  _getServiceForSession(e) {
    const t = this._sessionHost.get(e);
    if (t === void 0) throw new Error(`Session ${e} not found or has been disposed`);
    const n = this._shellExecHostRegistry.getHost(t);
    if (!n) throw new Error(`ShellExec service for session ${e} is not available`);
    return n.service;
  }
  _waitForRemoteHostIfExpected() {
    return IHp(() => !this._lifecycleService.willShutdown && !!this._remoteAgentService.getConnection(), () => {
      const e = this._remoteAgentService.getConnection()?.remoteAuthority;
      return e !== void 0 && !!this._shellExecHostRegistry.getRemote(e);
    }, e => this._shellExecHostRegistry.onDidRegisterHost(() => e()), TIy, e => this._lifecycleService.onWillShutdown(() => e()));
  }
  _waitForLocalHostToRegister() {
    return IHp(() => !this._lifecycleService.willShutdown, () => !!this._shellExecHostRegistry.getLatest(1), e => this._shellExecHostRegistry.onDidRegisterHost(() => e()), EIy, e => this._lifecycleService.onWillShutdown(() => e()));
  }
  async _selectPreferredWithWait() {
    await this._waitForRemoteHostIfExpected();
    const e = !!this._remoteAgentService.getConnection(),
      t = !!this._shellExecHostRegistry.getLatest(1);
    IIy(e, t) && (await this._waitForLocalHostToRegister());
    const n = this._getPreferred();
    if (!n) throw new Error("MainThreadShellExec not initialized");
    return n;
  }
  async createSession(e) {
    const t = await this._selectPreferredWithWait(),
      {
        sessionId: n
      } = await t.service.createSession(e);
    return this._sessionHost.set(n, t.id), this._logService.info(`[ShellExec] Created session ${n} on ${F0(t.kind)} host${t.remoteAuthority ? ` (${t.remoteAuthority})` : ""}`), {
      sessionId: n
    };
  }
  async cancel(e) {
    const t = this._sessionHost.get(e);
    if (t === void 0) return;
    const n = this._shellExecHostRegistry.getHost(t);
    if (!n) {
      this._sessionHost.delete(e);
      return;
    }
    return n.service.cancel(e);
  }
  async disposeSession(e) {
    const t = this._sessionHost.get(e);
    if (t === void 0) return;
    const n = this._shellExecHostRegistry.getHost(t);
    try {
      await n?.service.disposeSession(e);
    } finally {
      this._sessionHost.delete(e);
    }
  }
  async executeHookDirect(e, t, n, i, r, s) {
    return (await this._selectPreferredWithWait()).service.executeHookDirect(e, t, n, i, r, s);
  }
  onEvent(e, t) {
    return this._getServiceForSession(e).onEvent(e, t);
  }
  async execute(e, t, n) {
    return this._getServiceForSession(e).execute(e, t, n);
  }
  getSessionHistory(e) {
    try {
      return this._getServiceForSession(e).getSessionHistory(e);
    } catch {
      return;
    }
  }
  getSessionCurrentOutput(e) {
    try {
      return this._getServiceForSession(e).getSessionCurrentOutput(e);
    } catch {
      return;
    }
  }
};