var mSb = Qn("agentHostTurnsService"),
  fSb = [1e3, 5e3, 15e3, 6e4],
  BUc = class extends at {
    constructor(t, e) {
      super(), this.providerService = t, this.logService = e, this._onDidChangeWatching = this._register(new Ze()), this.onDidChangeWatching = this._onDidChangeWatching.event, this._onDidStartTurn = this._register(new Ze()), this.onDidStartTurn = this._onDidStartTurn.event, this._onDidEndTurn = this._register(new Ze()), this.onDidEndTurn = this._onDidEndTurn.event, this._isWatching = !1, this.watches = 0, this._register(this.providerService.onDidChangeRegistration(() => {
        this.stop(), this.watches > 0 && this.start();
      })), this._register(On(() => this.stop()));
    }
    get isWatching() {
      return this._isWatching;
    }
    watch() {
      this.watches++ === 0 && this.start();
      let t = !1;
      return On(() => {
        t || (t = !0, --this.watches === 0 && this.stop());
      });
    }
    start() {
      if (!this.providerService.hasProvider()) return;
      const t = new Al();
      this.stream = t, this.run(t.token);
    }
    stop() {
      this.stream?.dispose(!0), this.stream = void 0, this.setWatching(!1);
    }
    async run(t) {
      let e = 0;
      for (; !t.isCancellationRequested;) {
        let n;
        try {
          for await (const i of this.providerService.watchTurns(t)) {
            if (t.isCancellationRequested) return;
            const {
              event: r
            } = Abl.fromBinary(i);
            if (r.case === "ready") e = 0, this.setWatching(!0);else if (r.case === "turn") {
              const {
                sessionId: s,
                event: o
              } = r.value;
              o.case === "started" ? this._onDidStartTurn.fire({
                sessionId: s,
                turnId: o.value.turnId
              }) : o.case === "settled" && this._onDidEndTurn.fire({
                sessionId: s,
                turnId: o.value.turnId
              });
            }
          }
        } catch (i) {
          n = i;
        }
        if (t.isCancellationRequested) return;
        this.setWatching(!1), e === 0 && this.logService.warn(`[AgentHostTurns] Turn stream ${n === void 0 ? "ended" : `failed: ${sg(n)}`}; retrying`);
        try {
          await pd(fSb[Math.min(e, fSb.length - 1)], t);
        } catch {
          return;
        }
        e++;
      }
    }
    setWatching(t) {
      this._isWatching !== t && (this._isWatching = t, this._onDidChangeWatching.fire(t));
    }
  };
BUc = Ae([F(0, AV), F(1, Ni)], BUc), Cn(mSb, BUc, 1);
var gSb = class extends at {
  constructor(t, e) {
    super(), this.turns = e, this.forwarding = this._register(new ei()), this.proxy = t.getProxy(kb.ExtHostAgentHostTurns);
  }
  $startWatchingAgentHostTurns() {
    if (this.forwarding.value !== void 0) return;
    const t = new Pt();
    t.add(this.turns.onDidChangeWatching(e => this.proxy.$acceptAgentHostTurnsWatching(e))), t.add(this.turns.onDidStartTurn(e => this.proxy.$acceptAgentHostTurnStarted(e))), t.add(this.turns.onDidEndTurn(e => this.proxy.$acceptAgentHostTurnEnded(e))), t.add(this.turns.watch()), this.forwarding.value = t, this.proxy.$acceptAgentHostTurnsWatching(this.turns.isWatching);
  }
  $stopWatchingAgentHostTurns() {
    this.forwarding.clear();
  }
};
gSb = Ae([Uv(hg.MainThreadAgentHostTurns), F(1, mSb)], gSb), E(), Ve(), fo(), Xi(), E(), Ve(), kCe(), Un(), kt(), wr(), CPi();
var vSb = Qn("explorerProviderService"),
  UUc = class extends at {
    constructor(t, e) {
      super(), this._handlerOv = new lV();
      const n = _w(e.getWorkspace());
      this._register(t.registerExplorerProvider(n, (i, r) => this.findRepositories(i, r)));
    }
    registerHandler(t) {
      return this._handlerOv.set(t);
    }
    async findRepositories(t = {}, e) {
      return this._handlerOv.getState().state === "pending" && console.warn("[ExplorerProviderService] findRepositories waiting for handler registration", {
        options: t
      }), (await b_(this._handlerOv)).findRepositories(t, e);
    }
  };
UUc = Ae([F(0, RPn), F(1, kr)], UUc), Cn(vSb, UUc, 1, 0);
var _Sb = class extends at {
  constructor(t, e, n) {
    super(), this._logService = e, this._explorerProviderService = n, this._handlerDisposable = this._register(new ei()), this._proxy = t.getProxy(kb.ExtHostCursorExplorerProviderService), this._logService.debug("[MainThreadCursorExplorerProviderService] Initialized");
  }
  async $registerExplorerProvider() {
    this._handlerDisposable.value = this._explorerProviderService.registerHandler({
      findRepositories: async (t, e) => {
        this._logService.info("[MainThreadCursorExplorerProviderService] findRepositories request", t);
        try {
          const n = await this._proxy.$findRepositories(t, e ?? Qs.None);
          return this._logService.info("[MainThreadCursorExplorerProviderService] findRepositories response", {
            count: n.length
          }), n;
        } catch (n) {
          throw this._logService.error("[MainThreadCursorExplorerProviderService] findRepositories failed", n), n;
        }
      }
    }), this._logService.info("[MainThreadCursorExplorerProviderService] Explorer provider registered");
  }
  async $unregisterExplorerProvider() {
    this._handlerDisposable.clear(), this._logService.info("[MainThreadCursorExplorerProviderService] Explorer provider unregistered");
  }
  dispose() {
    this._handlerDisposable.clear(), super.dispose();
  }
};
_Sb = Ae([Uv(hg.MainThreadCursorExplorerProviderService), F(1, Ni), F(2, vSb)], _Sb), E(), Ve(), E(), Ve(), kCe(), Un(), kt();
var jUc = gl("socketProviderService"),
  THE = "Socket provider became unavailable while the connection was active",
  EHE = "Socket server provider became unavailable while the connection was active";
function IHE(t) {
  return {
    message: t
  };
}
var xHE = class extends at {
  constructor() {
    super(...arguments), this._provider = new lV(), this._consumers = new Map(), this._consumerIdCounter = 0, this._activeSockets = new Set(), this._serverProvider = new lV(), this._servers = new Map();
  }
  registerProvider(t) {
    const e = this._provider.set(t);
    return {
      dispose: () => {
        e.dispose(), this.closeAllActiveSockets(THE);
      }
    };
  }
  registerConsumer(t) {
    const e = ++this._consumerIdCounter;
    return this._consumers.set(e, t), {
      dispose: () => {
        this._consumers.delete(e);
      }
    };
  }
  async open(t, e, n, i) {
    await (await b_(this._provider)).open(t, e, n, i), this._activeSockets.add(t);
  }
  write(t, e) {
    const n = this._provider.getState();
    n.state === "fulfilled" && n.value.write(t, e);
  }
  close(t) {
    const e = this._provider.getState();
    e.state === "fulfilled" && e.value.close(t);
  }
  deliverData(t, e) {
    if (this._activeSockets.has(t)) for (const n of this._consumers.values()) n.onData(t, e);
  }
  deliverClose(t, e) {
    if (this._activeSockets.delete(t)) for (const n of this._consumers.values()) n.onClose(t, e);
  }
  registerServerProvider(t) {
    const e = this._serverProvider.set(t);
    return {
      dispose: () => {
        e.dispose(), this.closeAllActiveServerConnections(EHE);
      }
    };
  }
  async serverCreate(t, e, n, i) {
    const s = await (await b_(this._serverProvider)).create(t, e, n);
    return this._servers.set(t, {
      consumer: i,
      connections: new Set()
    }), s;
  }
  serverConnectionWrite(t, e, n) {
    const i = this._serverProvider.getState();
    i.state === "fulfilled" && i.value.connectionWrite(t, e, n);
  }
  serverConnectionClose(t, e) {
    const n = this._serverProvider.getState();
    n.state === "fulfilled" && n.value.connectionClose(t, e);
  }
  serverClose(t, e) {
    this._servers.delete(t);
    const n = this._serverProvider.getState();
    n.state === "fulfilled" && n.value.close(t, e);
  }
  deliverServerAccept(t, e) {
    const n = this._servers.get(t);
    n && (n.connections.add(e), n.consumer.onAccept(t, e));
  }
  deliverServerConnectionData(t, e, n) {
    const i = this._servers.get(t);
    i?.connections.has(e) && i.consumer.onConnectionData(t, e, n);
  }
  deliverServerConnectionClose(t, e, n) {
    const i = this._servers.get(t);
    i?.connections.delete(e) && i.consumer.onConnectionClose(t, e, n);
  }
  closeAllActiveSockets(t) {
    for (const e of this._activeSockets) for (const n of this._consumers.values()) n.onClose(e, IHE(t));
    this._activeSockets.clear();
  }
  closeAllActiveServerConnections(t) {
    for (const [e, {
      consumer: n,
      connections: i
    }] of this._servers) for (const r of i) n.onConnectionClose(e, r, t);
    this._servers.clear();
  }
};
Cn(jUc, xHE, 1, 1);
var bSb = class extends at {
  constructor(t, e) {
    super(), this.socketProviderService = e, this._socketProviderDisposable = this._register(new ei()), this._serverProviderDisposable = this._register(new ei()), this._proxy = t.getProxy(kb.ExtHostSocketProvider);
  }
  async $registerSocketProvider() {
    this._socketProviderDisposable.value = this.socketProviderService.registerProvider({
      open: (t, e, n, i) => this._proxy.$openSocket(t, e, n, i),
      write: (t, e) => this._proxy.$notifyWriteSocket(t, e),
      close: t => this._proxy.$closeSocket(t)
    });
  }
  async $unregisterSocketProvider() {
    this._socketProviderDisposable.clear();
  }
  async $registerServerProvider() {
    this._serverProviderDisposable.value = this.socketProviderService.registerServerProvider({
      create: (t, e, n) => this._proxy.$createServer(t, e, n),
      connectionWrite: (t, e, n) => this._proxy.$notifyWriteServerConnection(t, e, n),
      connectionClose: (t, e) => this._proxy.$closeServerConnection(t, e),
      close: (t, e) => this._proxy.$closeServer(t, e)
    });
  }
  async $unregisterServerProvider() {
    this._serverProviderDisposable.clear();
  }
  $notifySocketOnData(t, e) {
    this.socketProviderService.deliverData(t, e);
  }
  $socketOnClose(t, e) {
    this.socketProviderService.deliverClose(t, e);
  }
  $serverOnAccept(t, e) {
    this.socketProviderService.deliverServerAccept(t, e);
  }
  $notifyServerOnConnectionData(t, e, n) {
    this.socketProviderService.deliverServerConnectionData(t, e, n);
  }
  $serverOnConnectionClose(t, e, n) {
    this.socketProviderService.deliverServerConnectionClose(t, e, n);
  }
};
bSb = Ae([Uv(hg.MainThreadSocketProvider), F(1, jUc)], bSb), E(), Ve(), E(), qt(), Ve(), Un(), kt(), PO();
var $Uc = Qn("tunnelConnectionErrorService");
function ySb(t, e) {
  return `${s4e(t) || TPe(t) ? "127.0.0.1" : t}:${e}`;
}
var AHE = class extends at {
  constructor() {
    super(...arguments), this._errors = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
  }
  getError(t, e) {
    return this._errors.get(ySb(t, e));
  }
  setError(t, e, n) {
    const i = ySb(t, e);
    this._errors.get(i) !== n && (n === void 0 ? this._errors.delete(i) : this._errors.set(i, n), this._onDidChange.fire());
  }
};
Cn($Uc, AHE, 1);
var SSb = class extends at {
  constructor(t, e, n) {
    super(), this.socketProviderService = e, this.tunnelConnectionErrorService = n, this._consumerDisposable = this._register(new ei()), this._serverConsumer = {
      onAccept: (i, r) => this._proxy.$notifyServerAccept(i, r),
      onConnectionData: (i, r, s) => this._proxy.$notifyServerConnectionData(i, r, s),
      onConnectionClose: (i, r, s) => this._proxy.$notifyServerConnectionClose(i, r, s)
    }, this._openSocketIds = new Set(), this._createdServerIds = new Set(), this._tunnelsWithConnectionError = new Map(), this._proxy = t.getProxy(kb.ExtHostSocketConsumer);
  }
  async $openSocket(t, e, n, i) {
    if (!this._consumerDisposable.value && !this._store.isDisposed && (this._consumerDisposable.value = this.socketProviderService.registerConsumer({
      onData: (r, s) => this._proxy.$notifySocketData(r, s),
      onClose: (r, s) => {
        this._openSocketIds.delete(r), this._proxy.$notifySocketClose(r, s);
      }
    })), await this.socketProviderService.open(t, e, n, i), this._store.isDisposed) {
      this.socketProviderService.close(t);
      return;
    }
    this._openSocketIds.add(t);
  }
  $notifyWriteSocket(t, e) {
    this.socketProviderService.write(t, e);
  }
  $closeSocket(t) {
    this._openSocketIds.delete(t), this.socketProviderService.close(t);
  }
  async $createServer(t, e, n) {
    const i = await this.socketProviderService.serverCreate(t, e, n, this._serverConsumer);
    return this._store.isDisposed ? this.socketProviderService.serverClose(t) : this._createdServerIds.add(t), i;
  }
  $notifyWriteServerConnection(t, e, n) {
    this.socketProviderService.serverConnectionWrite(t, e, n);
  }
  $closeServerConnection(t, e) {
    this.socketProviderService.serverConnectionClose(t, e);
  }
  $closeServer(t, e) {
    this._createdServerIds.delete(t), this.socketProviderService.serverClose(t, e);
  }
  $setTunnelConnectionError(t, e, n) {
    if (this._store.isDisposed) return;
    const i = `${t}:${e}`;
    n === void 0 ? this._tunnelsWithConnectionError.delete(i) : this._tunnelsWithConnectionError.set(i, {
      remoteHost: t,
      remotePort: e
    }), this.tunnelConnectionErrorService.setError(t, e, n);
  }
  dispose() {
    super.dispose();
    for (const t of this._openSocketIds) this.socketProviderService.close(t);
    this._openSocketIds.clear();
    for (const t of this._createdServerIds) this.socketProviderService.serverClose(t);
    this._createdServerIds.clear();
    for (const {
      remoteHost: t,
      remotePort: e
    } of this._tunnelsWithConnectionError.values()) this.tunnelConnectionErrorService.setError(t, e, void 0);
    this._tunnelsWithConnectionError.clear();
  }
};
SSb = Ae([Uv(hg.MainThreadSocketConsumer), F(1, jUc), F(2, $Uc)], SSb), E(), Ve(), _2n();
var kSb = class extends at {
  constructor(t, e) {
    super(), this.checkoutProviderService = e, this._checkoutProviderDisposables = this._register(new Pt()), this._checkoutConflictDelegates = new Map(), this._nextCheckoutDelegateId = 0, this._proxy = t.getProxy(kb.ExtHostCheckoutProvider);
  }
  async $registerCheckoutProvider() {
    const t = this.checkoutProviderService.registerHandler({
      warmCheckoutBranch: async (e, n) => this._proxy.$warmCheckoutBranch(e, n),
      checkoutBranch: async (e, n, i, r) => {
        const s = String(this._nextCheckoutDelegateId++);
        this._checkoutConflictDelegates.set(s, e);
        try {
          return await this._proxy.$checkoutBranch(n, s, i, r);
        } finally {
          this._checkoutConflictDelegates.delete(s);
        }
      },
      ensureCurrentBranchPushed: async (e, n) => this._proxy.$ensureCurrentBranchPushed(e, n),
      snapshotAndPushCurrentBranch: async (e, n) => this._proxy.$snapshotAndPushCurrentBranch(e, n),
      hasDirtyWorkingTree: async e => this._proxy.$hasDirtyWorkingTree(e)
    });
    this._checkoutProviderDisposables.clear(), this._checkoutProviderDisposables.add(t);
  }
  async $unregisterCheckoutProvider() {
    this._checkoutProviderDisposables.clear(), this._checkoutConflictDelegates.clear();
  }
  async $resolveCheckoutConflict(t) {
    const e = this._checkoutConflictDelegates.get(t);
    return e ? e.resolveConflict() : "abort";
  }
  async $notifyCheckoutNoConflict(t) {
    await this._checkoutConflictDelegates.get(t)?.onNoConflictDetected?.();
  }
};
kSb = Ae([Uv(hg.MainThreadCheckoutProvider), F(1, qze)], kSb), Ve();
var qzi = class extends at {
  constructor(t) {
    super(), this.instantiationService = t, this._register(this.instantiationService.createInstance(ikE)), this._register(this.instantiationService.createInstance(okE)), this._register(this.instantiationService.createInstance(ukE)), this._register(this.instantiationService.createInstance(gkE)), this._register(this.instantiationService.createInstance(tzi)), this._register(this.instantiationService.createInstance(EBc));
  }
};
qzi.ID = "workbench.contrib.extensionPoints", qzi = Ae([F(0, _n)], qzi), Wo(qzi.ID, qzi, Ho.BlockStartup), E(), bi(), E(), qt(), Ve(), Un(), E(), Sn(), Lt(), Vi(), kt();
var wSb = "workbench.view.debug",
  qjR = D(5976, null, "launch.json"),
  zjR = new pn("debugType", void 0, {
    type: "string",
    description: D(5977, null)
  }),
  VjR = new pn("debugConfigurationType", void 0, {
    type: "string",
    description: D(5978, null)
  }),
  KjR = new pn("debugState", "inactive", {
    type: "string",
    description: D(5979, null)
  }),
  YjR = new pn("debugRecordingState", !1, {
    type: "string",
    description: D(5980, null)
  }),
  RHE = "debugUx",
  XjR = new pn(RHE, "default", {
    type: "string",
    description: D(5981, null)
  }),
  QjR = new pn("hasDebugged", !1, {
    type: "boolean",
    description: D(5982, null)
  }),
  ZjR = new pn("inDebugMode", !1, {
    type: "boolean",
    description: D(5983, null)
  }),
  JjR = new pn("inDebugRepl", !1, {
    type: "boolean",
    description: D(5984, null)
  }),
  e$R = new pn("breakpointWidgetVisible", !1, {
    type: "boolean",
    description: D(5985, null)
  }),
  t$R = new pn("inBreakpointWidget", !1, {
    type: "boolean",
    description: D(5986, null)
  }),
  n$R = new pn("breakpointsFocused", !0, {
    type: "boolean",
    description: D(5987, null)
  }),
  i$R = new pn("watchExpressionsFocused", !0, {
    type: "boolean",
    description: D(5988, null)
  }),
  r$R = new pn("watchExpressionsExist", !1, {
    type: "boolean",
    description: D(5989, null)
  }),
  s$R = new pn("variablesFocused", !0, {
    type: "boolean",
    description: D(5990, null)
  }),
  o$R = new pn("expressionSelected", !1, {
    type: "boolean",
    description: D(5991, null)
  }),
  a$R = new pn("breakpointInputFocused", !1, {
    type: "boolean",
    description: D(5992, null)
  }),
  l$R = new pn("callStackItemType", void 0, {
    type: "string",
    description: D(5993, null)
  }),
  c$R = new pn("callStackSessionIsAttach", !1, {
    type: "boolean",
    description: D(5994, null)
  }),
  u$R = new pn("callStackItemStopped", !1, {
    type: "boolean",
    description: D(5995, null)
  }),
  d$R = new pn("callStackSessionHasOneThread", !1, {
    type: "boolean",
    description: D(5996, null)
  }),
  h$R = new pn("callStackFocused", !0, {
    type: "boolean",
    description: D(5997, null)
  }),
  p$R = new pn("watchItemType", void 0, {
    type: "string",
    description: D(5998, null)
  }),
  m$R = new pn("canViewMemory", void 0, {
    type: "boolean",
    description: D(5999, null)
  }),
  f$R = new pn("breakpointItemType", void 0, {
    type: "string",
    description: D(6e3, null)
  }),
  g$R = new pn("breakpointItemBytes", void 0, {
    type: "boolean",
    description: D(6001, null)
  }),
  v$R = new pn("breakpointHasModes", !1, {
    type: "boolean",
    description: D(6002, null)
  }),
  _$R = new pn("breakpointSupportsCondition", !1, {
    type: "boolean",
    description: D(6003, null)
  }),
  b$R = new pn("loadedScriptsSupported", !1, {
    type: "boolean",
    description: D(6004, null)
  }),
  y$R = new pn("loadedScriptsItemType", void 0, {
    type: "string",
    description: D(6005, null)
  }),
  S$R = new pn("focusedSessionIsAttach", !1, {
    type: "boolean",
    description: D(6006, null)
  }),
  k$R = new pn("focusedSessionIsNoDebug", !1, {
    type: "boolean",
    description: D(6007, null)
  }),
  w$R = new pn("stepBackSupported", !1, {
    type: "boolean",
    description: D(6008, null)
  }),
  C$R = new pn("restartFrameSupported", !1, {
    type: "boolean",
    description: D(6009, null)
  }),
  T$R = new pn("stackFrameSupportsRestart", !1, {
    type: "boolean",
    description: D(6010, null)
  }),
  E$R = new pn("jumpToCursorSupported", !1, {
    type: "boolean",
    description: D(6011, null)
  }),
  I$R = new pn("stepIntoTargetsSupported", !1, {
    type: "boolean",
    description: D(6012, null)
  }),
  x$R = new pn("breakpointsExist", !1, {
    type: "boolean",
    description: D(6013, null)
  }),
  A$R = new pn("debuggersAvailable", !1, {
    type: "boolean",
    description: D(6014, null)
  }),
  R$R = new pn("debugExtensionAvailable", !0, {
    type: "boolean",
    description: D(6015, null)
  }),
  P$R = new pn("debugProtocolVariableMenuContext", void 0, {
    type: "string",
    description: D(6016, null)
  }),
  M$R = new pn("debugSetVariableSupported", !1, {
    type: "boolean",
    description: D(6017, null)
  }),
  D$R = new pn("debugSetDataBreakpointAddressSupported", !1, {
    type: "boolean",
    description: D(6018, null)
  }),
  N$R = new pn("debugSetExpressionSupported", !1, {
    type: "boolean",
    description: D(6019, null)
  }),
  L$R = new pn("breakWhenValueChangesSupported", !1, {
    type: "boolean",
    description: D(6020, null)
  }),
  O$R = new pn("breakWhenValueIsAccessedSupported", !1, {
    type: "boolean",
    description: D(6021, null)
  }),
  F$R = new pn("breakWhenValueIsReadSupported", !1, {
    type: "boolean",
    description: D(6022, null)
  }),
  B$R = new pn("terminateDebuggeeSupported", !1, {
    type: "boolean",
    description: D(6023, null)
  }),
  U$R = new pn("suspendDebuggeeSupported", !1, {
    type: "boolean",
    description: D(6024, null)
  }),
  j$R = new pn("variableEvaluateNamePresent", !1, {
    type: "boolean",
    description: D(6025, null)
  }),
  $$R = new pn("variableIsReadonly", !1, {
    type: "boolean",
    description: D(6026, null)
  }),
  H$R = new pn("variableValue", !1, {
    type: "string",
    description: D(6027, null)
  }),
  W$R = new pn("variableType", !1, {
    type: "string",
    description: D(6028, null)
  }),
  G$R = new pn("variableInterfaces", !1, {
    type: "array",
    description: D(6029, null)
  }),
  q$R = new pn("variableName", !1, {
    type: "string",
    description: D(6030, null)
  }),
  z$R = new pn("variableLanguage", !1, {
    type: "string",
    description: D(6031, null)
  }),
  V$R = new pn("variableExtensionId", !1, {
    type: "string",
    description: D(6032, null)
  }),
  K$R = new pn("exceptionWidgetVisible", !1, {
    type: "boolean",
    description: D(6033, null)
  }),
  Y$R = new pn("multiSessionRepl", !1, {
    type: "boolean",
    description: D(6034, null)
  }),
  X$R = new pn("multiSessionDebug", !1, {
    type: "boolean",
    description: D(6035, null)
  }),
  Q$R = new pn("disassembleRequestSupported", !1, {
    type: "boolean",
    description: D(6036, null)
  }),
  Z$R = new pn("disassemblyViewFocus", !1, {
    type: "boolean",
    description: D(6037, null)
  }),
  J$R = new pn("languageSupportsDisassembleRequest", !1, {
    type: "boolean",
    description: D(6038, null)
  }),
  eHR = new pn("focusedStackFrameHasInstructionReference", !1, {
    type: "boolean",
    description: D(6039, null)
  }),
  tHR = {
    enum: ["neverOpen", "openOnSessionStart", "openOnFirstSessionStart"],
    default: "openOnFirstSessionStart",
    description: D(6041, null)
  },
  zzi = Qn("debugService"),
  CSb;
(t => {
  t.deserialize = e => e, t.serialize = e => e;
})(CSb || (CSb = {}));
var TSb;
(t => {
  t.deserialize = e => ({
    id: e.id,
    name: e.name,
    iconPath: e.iconPath && {
      light: st.revive(e.iconPath.light),
      dark: st.revive(e.iconPath.dark)
    },
    iconClass: e.iconClass,
    visualization: e.visualization
  }), t.serialize = e => e;
})(TSb || (TSb = {}));
var HUc = "Debugging is not supported in Glass.",
  PHE = class {
    constructor() {
      this.onDidChangeBreakpoints = sn.None, this.onDidChangeCallStack = sn.None, this.onDidChangeWatchExpressions = sn.None, this.onDidChangeWatchExpressionValue = sn.None;
    }
    getId() {
      return "glass.noopDebugModel";
    }
    getSession(t, e) {}
    getSessions(t) {
      return [];
    }
    getBreakpoints() {
      return [];
    }
    areBreakpointsActivated() {
      return !1;
    }
    getFunctionBreakpoints() {
      return [];
    }
    getDataBreakpoints() {
      return [];
    }
    getExceptionBreakpoints() {
      return [];
    }
    getExceptionBreakpointsForSession(t) {
      return [];
    }
    getInstructionBreakpoints() {
      return [];
    }
    getWatchExpressions() {
      return [];
    }
    registerBreakpointModes(t, e) {}
    getBreakpointModes(t) {
      return [];
    }
    fetchCallstack(t, e) {
      return Promise.resolve();
    }
  },
  MHE = class {
    constructor() {
      this.focusedSession = void 0, this.focusedThread = void 0, this.focusedStackFrame = void 0, this.onDidFocusSession = sn.None, this.onDidFocusThread = sn.None, this.onDidFocusStackFrame = sn.None, this.onDidSelectExpression = sn.None, this.onDidEvaluateLazyExpression = sn.None, this.onDidChangeVisualization = sn.None, this.onWillUpdateViews = sn.None;
    }
    getId() {
      return "glass.noopDebugViewModel";
    }
    setVisualizedExpression(t, e) {}
    getVisualizedExpression(t) {}
    getSelectedExpression() {}
    setSelectedExpression(t, e) {}
    updateViews() {}
    isMultiSessionView() {
      return !1;
    }
    evaluateLazyExpression(t) {}
  },
  DHE = class {
    constructor() {
      this.selectedConfiguration = {
        launch: void 0,
        getConfig: () => Promise.resolve(void 0),
        name: void 0,
        type: void 0
      }, this.onDidSelectConfiguration = sn.None, this.onDidChangeConfigurationProviders = sn.None;
    }
    selectConfiguration(t, e, n, i) {
      return Promise.resolve();
    }
    getLaunches() {
      return [];
    }
    getLaunch(t) {}
    getAllConfigurations() {
      return [];
    }
    removeRecentDynamicConfigurations(t, e) {}
    getRecentDynamicConfigurations() {
      return [];
    }
    hasDebugConfigurationProvider(t) {
      return !1;
    }
    getDynamicProviders() {
      return Promise.resolve([]);
    }
    getDynamicConfigurationsByType(t, e) {
      return Promise.resolve([]);
    }
    registerDebugConfigurationProvider(t) {
      return at.None;
    }
    unregisterDebugConfigurationProvider(t) {}
    resolveConfigurationByProviders(t, e, n, i) {
      return Promise.resolve(n);
    }
  },
  NHE = class {
    constructor() {
      this.onDidRegisterDebugger = sn.None, this.onDidDebuggersExtPointRead = sn.None;
    }
    hasEnabledDebuggers() {
      return !1;
    }
    getDebugAdapterDescriptor(t) {
      return Promise.resolve(void 0);
    }
    getDebuggerLabel(t) {}
    someDebuggerInterestedInLanguage(t) {
      return !1;
    }
    getDebugger(t) {}
    activateDebuggers(t, e) {
      return Promise.resolve();
    }
    registerDebugAdapterFactory(t, e) {
      return at.None;
    }
    createDebugAdapter(t) {}
    registerDebugAdapterDescriptorFactory(t) {
      return at.None;
    }
    unregisterDebugAdapterDescriptorFactory(t) {}
    substituteVariables(t, e, n) {
      return Promise.resolve(n);
    }
    runInTerminal(t, e, n) {
      return Promise.reject(new Error(HUc));
    }
    getEnabledDebugger(t) {}
    guessDebugger(t) {
      return Promise.resolve(void 0);
    }
  },
  LHE = class {
    constructor() {
      this.state = 0, this.initializingOptions = void 0, this.onDidChangeState = sn.None, this.onWillNewSession = sn.None, this.onDidNewSession = sn.None, this.onDidEndSession = sn.None, this.model = new PHE(), this.viewModel = new MHE(), this.configurationManager = new DHE(), this.adapterManager = new NHE();
    }
    getConfigurationManager() {
      return this.configurationManager;
    }
    getAdapterManager() {
      return this.adapterManager;
    }
    focusStackFrame(t, e, n) {
      return Promise.resolve();
    }
    canSetBreakpointsIn(t) {
      return !1;
    }
    addBreakpoints(t, e, n) {
      return Promise.resolve([]);
    }
    updateBreakpoints(t, e, n) {
      return Promise.resolve();
    }
    enableOrDisableBreakpoints(t, e) {
      return Promise.resolve();
    }
    setBreakpointsActivated(t) {
      return Promise.resolve();
    }
    removeBreakpoints(t) {
      return Promise.resolve();
    }
    addFunctionBreakpoint(t, e) {}
    updateFunctionBreakpoint(t, e) {
      return Promise.resolve();
    }
    removeFunctionBreakpoints(t) {
      return Promise.resolve();
    }
    addDataBreakpoint(t) {
      return Promise.resolve();
    }
    updateDataBreakpoint(t, e) {
      return Promise.resolve();
    }
    removeDataBreakpoints(t) {
      return Promise.resolve();
    }
    addInstructionBreakpoint(t) {
      return Promise.resolve();
    }
    removeInstructionBreakpoints(t, e) {
      return Promise.resolve();
    }
    setExceptionBreakpointCondition(t, e) {
      return Promise.resolve();
    }
    setExceptionBreakpointsForSession(t, e) {}
    sendAllBreakpoints(t) {
      return Promise.resolve();
    }
    sendBreakpoints(t, e, n) {
      return Promise.resolve();
    }
    addWatchExpression(t) {}
    renameWatchExpression(t, e) {}
    moveWatchExpression(t, e) {}
    removeWatchExpressions(t) {}
    startDebugging(t, e, n, i) {
      return Promise.reject(new Error(HUc));
    }
    restartSession(t, e) {
      return Promise.resolve();
    }
    stopSession(t, e, n) {
      return Promise.resolve();
    }
    sourceIsNotAvailable(t) {}
    getModel() {
      return this.model;
    }
    getViewModel() {
      return this.viewModel;
    }
    runTo(t, e, n) {
      return Promise.resolve();
    }
    setIsRecording(t) {}
    getIsRecording() {
      return !1;
    }
  };
Cn(zzi, LHE, 1);
var ESb = class {
  constructor(t) {}
  dispose() {}
  $registerDebugTypes(t) {}
  $sessionCached(t) {}
  $acceptDAMessage(t, e) {}
  $acceptDAError(t, e, n, i) {}
  $acceptDAExit(t, e, n) {}
  $registerDebugConfigurationProvider(t, e, n, i, r, s) {
    return Promise.resolve();
  }
  $registerDebugAdapterDescriptorFactory(t, e) {
    return Promise.resolve();
  }
  $unregisterDebugConfigurationProvider(t) {}
  $unregisterDebugAdapterDescriptorFactory(t) {}
  $startDebugging(t, e, n) {
    return Promise.reject(new uD(HUc));
  }
  $stopDebugging(t) {
    return Promise.resolve();
  }
  $setDebugSessionName(t, e) {}
  $customDebugAdapterRequest(t, e, n) {
    return Promise.reject(new uD("debug session not found"));
  }
  $getDebugProtocolBreakpoint(t, e) {
    return Promise.reject(new uD("debug session not found"));
  }
  $appendDebugConsole(t) {}
  $registerBreakpoints(t) {
    return Promise.resolve();
  }
  $unregisterBreakpoints(t, e, n) {
    return Promise.resolve();
  }
  $registerDebugVisualizer(t, e) {}
  $unregisterDebugVisualizer(t, e) {}
  $registerDebugVisualizerTree(t, e) {}
  $unregisterDebugVisualizerTree(t) {}
};
ESb = Ae([Uv(hg.MainThreadDebugService)], ESb), E();
var ISb = class {
  $registerCommentController(t, e, n, i) {}
  $unregisterCommentController(t) {}
  $updateCommentControllerFeatures(t, e) {}
  $createCommentThread(t, e, n, i, r, s, o, a, l) {}
  $updateCommentThread(t, e, n, i, r) {}
  $deleteCommentThread(t, e) {}
  $updateCommentingRanges(t, e) {}
  async $revealCommentThread(t, e, n, i) {}
  $hideCommentThread(t, e) {}
  dispose() {}
};
ISb = Ae([Uv(hg.MainThreadComments)], ISb), E();
var xSb = class {
  constructor(t) {
    this._proxy = t.getProxy(kb.ExtHostTesting);
  }
  $registerTestController(t, e, n) {}
  $updateController(t, e) {}
  $unregisterTestController(t) {}
  $subscribeToDiffs() {}
  $unsubscribeFromDiffs() {}
  $publishDiff(t, e) {}
  async $getCoverageDetails(t, e, n, i) {
    return [];
  }
  $publishTestRunProfile(t) {}
  $updateTestRunConfig(t, e, n) {}
  $removeTestProfile(t, e) {}
  async $runTests(t, e) {
    return "";
  }
  $addTestsToRun(t, e, n) {}
  $updateTestStateInRun(t, e, n, i, r) {}
  $appendTestMessagesInRun(t, e, n, i) {}
  $appendOutputToRun(t, e, n, i, r) {}
  $appendCoverage(t, e, n) {}
  $startedTestRunTask(t, e) {}
  $finishedTestRunTask(t, e) {}
  $startedExtensionTestRun(t) {}
  $finishedExtensionTestRun(t) {
    this._proxy.$disposeRun(t);
  }
  $markTestRetired(t) {}
  dispose() {}
};
xSb = Ae([Uv(hg.MainThreadTesting)], xSb), E(), E(), qt(), id();
var OHE = "not available in Cursor Glass";
function WUc() {
  return new Error(`Notebooks are ${OHE}`);
}
var ASb = class {
  constructor(t) {}
  $tryCreateNotebook() {
    return Promise.reject(WUc());
  }
  $tryOpenNotebook() {
    return Promise.reject(WUc());
  }
  $trySaveNotebook() {
    return Promise.resolve(!1);
  }
  dispose() {}
};
ASb = Ae([Uv(hg.MainThreadNotebookDocuments)], ASb);
var RSb = class {
  constructor(t) {}
  $tryShowNotebookDocument() {
    return Promise.reject(WUc());
  }
  $tryRevealRange() {
    return Promise.resolve();
  }
  $trySetSelections() {}
  dispose() {}
};
RSb = Ae([Uv(hg.MainThreadNotebookEditors)], RSb);
var PSb = class {
  constructor(t) {}
  $postMessage() {
    return Promise.resolve(!1);
  }
  $addKernel() {
    return Promise.resolve();
  }
  $updateKernel() {}
  $removeKernel() {}
  $updateNotebookPriority() {}
  $createExecution() {}
  $updateExecution() {}
  $completeExecution() {}
  $createNotebookExecution() {}
  $beginNotebookExecution() {}
  $completeNotebookExecution() {}
  $addKernelDetectionTask() {
    return Promise.resolve();
  }
  $removeKernelDetectionTask() {}
  $addKernelSourceActionProvider() {
    return Promise.resolve();
  }
  $removeKernelSourceActionProvider() {}
  $emitNotebookKernelSourceActionsChangeEvent() {}
  $receiveVariable() {}
  $variablesUpdated() {}
  dispose() {}
};
PSb = Ae([Uv(hg.MainThreadNotebookKernels)], PSb);
var MSb = class {
  constructor(t) {}
  $postMessage() {
    return Promise.resolve(!1);
  }
  dispose() {}
};
MSb = Ae([Uv(hg.MainThreadNotebookRenderers)], MSb);
var DSb = class {
  constructor(t) {}
  dispose() {}
};
DSb = Ae([Uv(hg.MainThreadInteractive)], DSb), E(), R_(), ba(), Ri(), Lt(), Jf(), To(), r5(), sa(), zPe(), E(), Lt(), Rr(), ur(), $o(), Ve(), cd(), _le(), wr(), Ri(), Da(), jx(), Xf(), qt(), Xn(), au(), Yi(), Hqe(), Rw(), YT(), A0(), Vi(), qn(), n9e(), Cy(), zB();