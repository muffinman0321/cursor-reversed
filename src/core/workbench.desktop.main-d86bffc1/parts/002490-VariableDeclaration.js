var KHp = class extends Ee {
  constructor(e, t) {
    super(), this.turns = t, this.forwarding = this._register(new on()), this.proxy = e.getProxy(og.ExtHostAgentHostTurns);
  }
  $startWatchingAgentHostTurns() {
    if (this.forwarding.value !== void 0) return;
    const e = new We();
    e.add(this.turns.onDidChangeWatching(t => this.proxy.$acceptAgentHostTurnsWatching(t))), e.add(this.turns.onDidStartTurn(t => this.proxy.$acceptAgentHostTurnStarted(t))), e.add(this.turns.onDidEndTurn(t => this.proxy.$acceptAgentHostTurnEnded(t))), e.add(this.turns.watch()), this.forwarding.value = e, this.proxy.$acceptAgentHostTurnsWatching(this.turns.isWatching);
  }
  $stopWatchingAgentHostTurns() {
    this.forwarding.clear();
  }
};
KHp = re([Wg(zp.MainThreadAgentHostTurns), C(1, qHp)], KHp), I(), we(), Lr(), Xn(), I(), we(), Nhe(), Mn(), nt(), di(), Dar();
var YHp = vn("explorerProviderService"),
  lta = class extends Ee {
    constructor(e, t) {
      super(), this._handlerOv = new S8();
      const n = fS(t.getWorkspace());
      this._register(e.registerExplorerProvider(n, (i, r) => this.findRepositories(i, r)));
    }
    registerHandler(e) {
      return this._handlerOv.set(e);
    }
    async findRepositories(e = {}, t) {
      return this._handlerOv.getState().state === "pending" && console.warn("[ExplorerProviderService] findRepositories waiting for handler registration", {
        options: e
      }), (await zg(this._handlerOv)).findRepositories(e, t);
    }
  };
lta = re([C(0, mUn), C(1, ei)], lta), un(YHp, lta, 1, 0);
var XHp = class extends Ee {
  constructor(e, t, n) {
    super(), this._logService = t, this._explorerProviderService = n, this._handlerDisposable = this._register(new on()), this._proxy = e.getProxy(og.ExtHostCursorExplorerProviderService), this._logService.debug("[MainThreadCursorExplorerProviderService] Initialized");
  }
  async $registerExplorerProvider() {
    this._handlerDisposable.value = this._explorerProviderService.registerHandler({
      findRepositories: async (e, t) => {
        this._logService.info("[MainThreadCursorExplorerProviderService] findRepositories request", e);
        try {
          const n = await this._proxy.$findRepositories(e, t ?? ur.None);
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
XHp = re([Wg(zp.MainThreadCursorExplorerProviderService), C(1, Gn), C(2, YHp)], XHp), I(), we(), I(), we(), Nhe(), Mn(), nt();
var uta = Zu("socketProviderService"),
  gxy = "Socket provider became unavailable while the connection was active",
  fxy = "Socket server provider became unavailable while the connection was active";
function vxy(e) {
  return {
    message: e
  };
}
var _xy = class extends Ee {
  constructor() {
    super(...arguments), this._provider = new S8(), this._consumers = new Map(), this._consumerIdCounter = 0, this._activeSockets = new Set(), this._serverProvider = new S8(), this._servers = new Map();
  }
  registerProvider(e) {
    const t = this._provider.set(e);
    return {
      dispose: () => {
        t.dispose(), this.closeAllActiveSockets(gxy);
      }
    };
  }
  registerConsumer(e) {
    const t = ++this._consumerIdCounter;
    return this._consumers.set(t, e), {
      dispose: () => {
        this._consumers.delete(t);
      }
    };
  }
  async open(e, t, n, i) {
    await (await zg(this._provider)).open(e, t, n, i), this._activeSockets.add(e);
  }
  write(e, t) {
    const n = this._provider.getState();
    n.state === "fulfilled" && n.value.write(e, t);
  }
  close(e) {
    const t = this._provider.getState();
    t.state === "fulfilled" && t.value.close(e);
  }
  deliverData(e, t) {
    if (this._activeSockets.has(e)) for (const n of this._consumers.values()) n.onData(e, t);
  }
  deliverClose(e, t) {
    if (this._activeSockets.delete(e)) for (const n of this._consumers.values()) n.onClose(e, t);
  }
  registerServerProvider(e) {
    const t = this._serverProvider.set(e);
    return {
      dispose: () => {
        t.dispose(), this.closeAllActiveServerConnections(fxy);
      }
    };
  }
  async serverCreate(e, t, n, i) {
    const s = await (await zg(this._serverProvider)).create(e, t, n);
    return this._servers.set(e, {
      consumer: i,
      connections: new Set()
    }), s;
  }
  serverConnectionWrite(e, t, n) {
    const i = this._serverProvider.getState();
    i.state === "fulfilled" && i.value.connectionWrite(e, t, n);
  }
  serverConnectionClose(e, t) {
    const n = this._serverProvider.getState();
    n.state === "fulfilled" && n.value.connectionClose(e, t);
  }
  serverClose(e, t) {
    this._servers.delete(e);
    const n = this._serverProvider.getState();
    n.state === "fulfilled" && n.value.close(e, t);
  }
  deliverServerAccept(e, t) {
    const n = this._servers.get(e);
    n && (n.connections.add(t), n.consumer.onAccept(e, t));
  }
  deliverServerConnectionData(e, t, n) {
    const i = this._servers.get(e);
    i?.connections.has(t) && i.consumer.onConnectionData(e, t, n);
  }
  deliverServerConnectionClose(e, t, n) {
    const i = this._servers.get(e);
    i?.connections.delete(t) && i.consumer.onConnectionClose(e, t, n);
  }
  closeAllActiveSockets(e) {
    for (const t of this._activeSockets) for (const n of this._consumers.values()) n.onClose(t, vxy(e));
    this._activeSockets.clear();
  }
  closeAllActiveServerConnections(e) {
    for (const [t, {
      consumer: n,
      connections: i
    }] of this._servers) for (const r of i) n.onConnectionClose(t, r, e);
    this._servers.clear();
  }
};
un(uta, _xy, 1, 1);
var ZHp = class extends Ee {
  constructor(e, t) {
    super(), this.socketProviderService = t, this._socketProviderDisposable = this._register(new on()), this._serverProviderDisposable = this._register(new on()), this._proxy = e.getProxy(og.ExtHostSocketProvider);
  }
  async $registerSocketProvider() {
    this._socketProviderDisposable.value = this.socketProviderService.registerProvider({
      open: (e, t, n, i) => this._proxy.$openSocket(e, t, n, i),
      write: (e, t) => this._proxy.$notifyWriteSocket(e, t),
      close: e => this._proxy.$closeSocket(e)
    });
  }
  async $unregisterSocketProvider() {
    this._socketProviderDisposable.clear();
  }
  async $registerServerProvider() {
    this._serverProviderDisposable.value = this.socketProviderService.registerServerProvider({
      create: (e, t, n) => this._proxy.$createServer(e, t, n),
      connectionWrite: (e, t, n) => this._proxy.$notifyWriteServerConnection(e, t, n),
      connectionClose: (e, t) => this._proxy.$closeServerConnection(e, t),
      close: (e, t) => this._proxy.$closeServer(e, t)
    });
  }
  async $unregisterServerProvider() {
    this._serverProviderDisposable.clear();
  }
  $notifySocketOnData(e, t) {
    this.socketProviderService.deliverData(e, t);
  }
  $socketOnClose(e, t) {
    this.socketProviderService.deliverClose(e, t);
  }
  $serverOnAccept(e, t) {
    this.socketProviderService.deliverServerAccept(e, t);
  }
  $notifyServerOnConnectionData(e, t, n) {
    this.socketProviderService.deliverServerConnectionData(e, t, n);
  }
  $serverOnConnectionClose(e, t, n) {
    this.socketProviderService.deliverServerConnectionClose(e, t, n);
  }
};
ZHp = re([Wg(zp.MainThreadSocketProvider), C(1, uta)], ZHp), I(), we(), I(), Ct(), we(), Mn(), nt(), B2();
var QHp = vn("tunnelConnectionErrorService");
function JHp(e, t) {
  return `${C7e(e) || JLe(e) ? "127.0.0.1" : e}:${t}`;
}
var bxy = class extends Ee {
  constructor() {
    super(...arguments), this._errors = new Map(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
  }
  getError(e, t) {
    return this._errors.get(JHp(e, t));
  }
  setError(e, t, n) {
    const i = JHp(e, t);
    this._errors.get(i) !== n && (n === void 0 ? this._errors.delete(i) : this._errors.set(i, n), this._onDidChange.fire());
  }
};
un(QHp, bxy, 1);
var eWp = class extends Ee {
  constructor(e, t, n) {
    super(), this.socketProviderService = t, this.tunnelConnectionErrorService = n, this._consumerDisposable = this._register(new on()), this._serverConsumer = {
      onAccept: (i, r) => this._proxy.$notifyServerAccept(i, r),
      onConnectionData: (i, r, s) => this._proxy.$notifyServerConnectionData(i, r, s),
      onConnectionClose: (i, r, s) => this._proxy.$notifyServerConnectionClose(i, r, s)
    }, this._openSocketIds = new Set(), this._createdServerIds = new Set(), this._tunnelsWithConnectionError = new Map(), this._proxy = e.getProxy(og.ExtHostSocketConsumer);
  }
  async $openSocket(e, t, n, i) {
    if (!this._consumerDisposable.value && !this._store.isDisposed && (this._consumerDisposable.value = this.socketProviderService.registerConsumer({
      onData: (r, s) => this._proxy.$notifySocketData(r, s),
      onClose: (r, s) => {
        this._openSocketIds.delete(r), this._proxy.$notifySocketClose(r, s);
      }
    })), await this.socketProviderService.open(e, t, n, i), this._store.isDisposed) {
      this.socketProviderService.close(e);
      return;
    }
    this._openSocketIds.add(e);
  }
  $notifyWriteSocket(e, t) {
    this.socketProviderService.write(e, t);
  }
  $closeSocket(e) {
    this._openSocketIds.delete(e), this.socketProviderService.close(e);
  }
  async $createServer(e, t, n) {
    const i = await this.socketProviderService.serverCreate(e, t, n, this._serverConsumer);
    return this._store.isDisposed ? this.socketProviderService.serverClose(e) : this._createdServerIds.add(e), i;
  }
  $notifyWriteServerConnection(e, t, n) {
    this.socketProviderService.serverConnectionWrite(e, t, n);
  }
  $closeServerConnection(e, t) {
    this.socketProviderService.serverConnectionClose(e, t);
  }
  $closeServer(e, t) {
    this._createdServerIds.delete(e), this.socketProviderService.serverClose(e, t);
  }
  $setTunnelConnectionError(e, t, n) {
    if (this._store.isDisposed) return;
    const i = `${e}:${t}`;
    n === void 0 ? this._tunnelsWithConnectionError.delete(i) : this._tunnelsWithConnectionError.set(i, {
      remoteHost: e,
      remotePort: t
    }), this.tunnelConnectionErrorService.setError(e, t, n);
  }
  dispose() {
    super.dispose();
    for (const e of this._openSocketIds) this.socketProviderService.close(e);
    this._openSocketIds.clear();
    for (const e of this._createdServerIds) this.socketProviderService.serverClose(e);
    this._createdServerIds.clear();
    for (const {
      remoteHost: e,
      remotePort: t
    } of this._tunnelsWithConnectionError.values()) this.tunnelConnectionErrorService.setError(e, t, void 0);
    this._tunnelsWithConnectionError.clear();
  }
};
eWp = re([Wg(zp.MainThreadSocketConsumer), C(1, uta), C(2, QHp)], eWp), I(), we(), Wir();
var tWp = class extends Ee {
  constructor(e, t) {
    super(), this.checkoutProviderService = t, this._checkoutProviderDisposables = this._register(new We()), this._checkoutConflictDelegates = new Map(), this._nextCheckoutDelegateId = 0, this._proxy = e.getProxy(og.ExtHostCheckoutProvider);
  }
  async $registerCheckoutProvider() {
    const e = this.checkoutProviderService.registerHandler({
      warmCheckoutBranch: async (t, n) => this._proxy.$warmCheckoutBranch(t, n),
      checkoutBranch: async (t, n, i, r) => {
        const s = String(this._nextCheckoutDelegateId++);
        this._checkoutConflictDelegates.set(s, t);
        try {
          return await this._proxy.$checkoutBranch(n, s, i, r);
        } finally {
          this._checkoutConflictDelegates.delete(s);
        }
      },
      ensureCurrentBranchPushed: async (t, n) => this._proxy.$ensureCurrentBranchPushed(t, n),
      snapshotAndPushCurrentBranch: async (t, n) => this._proxy.$snapshotAndPushCurrentBranch(t, n),
      hasDirtyWorkingTree: async t => this._proxy.$hasDirtyWorkingTree(t)
    });
    this._checkoutProviderDisposables.clear(), this._checkoutProviderDisposables.add(e);
  }
  async $unregisterCheckoutProvider() {
    this._checkoutProviderDisposables.clear(), this._checkoutConflictDelegates.clear();
  }
  async $resolveCheckoutConflict(e) {
    const t = this._checkoutConflictDelegates.get(e);
    return t ? t.resolveConflict() : "abort";
  }
  async $notifyCheckoutNoConflict(e) {
    await this._checkoutConflictDelegates.get(e)?.onNoConflictDetected?.();
  }
};
tWp = re([Wg(zp.MainThreadCheckoutProvider), C(1, U6n)], tWp), we();
var CGn = class extends Ee {
  constructor(e) {
    super(), this.instantiationService = e, this._register(this.instantiationService.createInstance(_Bb)), this._register(this.instantiationService.createInstance(SBb)), this._register(this.instantiationService.createInstance(TBb)), this._register(this.instantiationService.createInstance(BBb)), this._register(this.instantiationService.createInstance(nvr)), this._register(this.instantiationService.createInstance(WXo));
  }
};
CGn.ID = "workbench.contrib.extensionPoints", CGn = re([C(0, wt)], CGn), ls(CGn.ID, CGn, ds.BlockStartup), I(), I(), we(), Qt(), I(), Qt(), ut(), dn(), nt();
var PH = "workbench.view.debug",
  Pot = "workbench.debug.variablesView",
  tme = "workbench.debug.watchExpressionsView",
  TGn = "workbench.debug.callStackView",
  Hbr = "workbench.debug.loadedScriptsView",
  gSe = "workbench.debug.breakPointsView",
  nWp = "workbench.debug.disassemblyView",
  dta = "workbench.panel.repl",
  zR = "workbench.panel.repl.view",
  DJt = "workbench.action.debug.configure",
  hta = k(5976, null, "launch.json"),
  iWp = new Mt("debugType", void 0, {
    type: "string",
    description: k(5977, null)
  }),
  yxy = new Mt("debugConfigurationType", void 0, {
    type: "string",
    description: k(5978, null)
  }),
  O_ = new Mt("debugState", "inactive", {
    type: "string",
    description: k(5979, null)
  }),
  Sxy = new Mt("debugRecordingState", !1, {
    type: "string",
    description: k(5980, null)
  }),
  rWp = "debugUx",
  vOe = new Mt(rWp, "default", {
    type: "string",
    description: k(5981, null)
  }),
  sWp = new Mt("hasDebugged", !1, {
    type: "boolean",
    description: k(5982, null)
  }),
  DS = new Mt("inDebugMode", !1, {
    type: "boolean",
    description: k(5983, null)
  }),
  Lot = new Mt("inDebugRepl", !1, {
    type: "boolean",
    description: k(5984, null)
  }),
  pta = new Mt("breakpointWidgetVisible", !1, {
    type: "boolean",
    description: k(5985, null)
  }),
  oWp = new Mt("inBreakpointWidget", !1, {
    type: "boolean",
    description: k(5986, null)
  }),
  Wbr = new Mt("breakpointsFocused", !0, {
    type: "boolean",
    description: k(5987, null)
  }),
  mta = new Mt("watchExpressionsFocused", !0, {
    type: "boolean",
    description: k(5988, null)
  }),
  Gbr = new Mt("watchExpressionsExist", !1, {
    type: "boolean",
    description: k(5989, null)
  }),
  aWp = new Mt("variablesFocused", !0, {
    type: "boolean",
    description: k(5990, null)
  }),
  jbr = new Mt("expressionSelected", !1, {
    type: "boolean",
    description: k(5991, null)
  }),
  cWp = new Mt("breakpointInputFocused", !1, {
    type: "boolean",
    description: k(5992, null)
  }),
  $4 = new Mt("callStackItemType", void 0, {
    type: "string",
    description: k(5993, null)
  }),
  gta = new Mt("callStackSessionIsAttach", !1, {
    type: "boolean",
    description: k(5994, null)
  }),
  Lxt = new Mt("callStackItemStopped", !1, {
    type: "boolean",
    description: k(5995, null)
  }),
  lWp = new Mt("callStackSessionHasOneThread", !1, {
    type: "boolean",
    description: k(5996, null)
  }),
  kxy = new Mt("callStackFocused", !0, {
    type: "boolean",
    description: k(5997, null)
  }),
  vWe = new Mt("watchItemType", void 0, {
    type: "string",
    description: k(5998, null)
  }),
  EGn = new Mt("canViewMemory", void 0, {
    type: "boolean",
    description: k(5999, null)
  }),
  qae = new Mt("breakpointItemType", void 0, {
    type: "string",
    description: k(6e3, null)
  }),
  uWp = new Mt("breakpointItemBytes", void 0, {
    type: "boolean",
    description: k(6001, null)
  }),
  dWp = new Mt("breakpointHasModes", !1, {
    type: "boolean",
    description: k(6002, null)
  }),
  fta = new Mt("breakpointSupportsCondition", !1, {
    type: "boolean",
    description: k(6003, null)
  }),
  hWp = new Mt("loadedScriptsSupported", !1, {
    type: "boolean",
    description: k(6004, null)
  }),
  wxy = new Mt("loadedScriptsItemType", void 0, {
    type: "string",
    description: k(6005, null)
  }),
  zae = new Mt("focusedSessionIsAttach", !1, {
    type: "boolean",
    description: k(6006, null)
  }),
  PJt = new Mt("focusedSessionIsNoDebug", !1, {
    type: "boolean",
    description: k(6007, null)
  }),
  vta = new Mt("stepBackSupported", !1, {
    type: "boolean",
    description: k(6008, null)
  }),
  pWp = new Mt("restartFrameSupported", !1, {
    type: "boolean",
    description: k(6009, null)
  }),
  mWp = new Mt("stackFrameSupportsRestart", !1, {
    type: "boolean",
    description: k(6010, null)
  }),
  Vbr = new Mt("jumpToCursorSupported", !1, {
    type: "boolean",
    description: k(6011, null)
  }),
  qbr = new Mt("stepIntoTargetsSupported", !1, {
    type: "boolean",
    description: k(6012, null)
  }),
  LJt = new Mt("breakpointsExist", !1, {
    type: "boolean",
    description: k(6013, null)
  }),
  PS = new Mt("debuggersAvailable", !1, {
    type: "boolean",
    description: k(6014, null)
  }),
  gWp = new Mt("debugExtensionAvailable", !0, {
    type: "boolean",
    description: k(6015, null)
  }),
  Cxy = new Mt("debugProtocolVariableMenuContext", void 0, {
    type: "string",
    description: k(6016, null)
  }),
  _ta = new Mt("debugSetVariableSupported", !1, {
    type: "boolean",
    description: k(6017, null)
  }),
  zbr = new Mt("debugSetDataBreakpointAddressSupported", !1, {
    type: "boolean",
    description: k(6018, null)
  }),
  bta = new Mt("debugSetExpressionSupported", !1, {
    type: "boolean",
    description: k(6019, null)
  }),
  Kbr = new Mt("breakWhenValueChangesSupported", !1, {
    type: "boolean",
    description: k(6020, null)
  }),
  yta = new Mt("breakWhenValueIsAccessedSupported", !1, {
    type: "boolean",
    description: k(6021, null)
  }),
  Sta = new Mt("breakWhenValueIsReadSupported", !1, {
    type: "boolean",
    description: k(6022, null)
  }),
  _Oe = new Mt("terminateDebuggeeSupported", !1, {
    type: "boolean",
    description: k(6023, null)
  }),
  IGn = new Mt("suspendDebuggeeSupported", !1, {
    type: "boolean",
    description: k(6024, null)
  }),
  NJt = new Mt("variableEvaluateNamePresent", !1, {
    type: "boolean",
    description: k(6025, null)
  }),
  Ybr = new Mt("variableIsReadonly", !1, {
    type: "boolean",
    description: k(6026, null)
  }),
  kta = new Mt("variableValue", !1, {
    type: "string",
    description: k(6027, null)
  }),
  fWp = new Mt("variableType", !1, {
    type: "string",
    description: k(6028, null)
  }),
  Txy = new Mt("variableInterfaces", !1, {
    type: "array",
    description: k(6029, null)
  }),
  vWp = new Mt("variableName", !1, {
    type: "string",
    description: k(6030, null)
  }),
  Exy = new Mt("variableLanguage", !1, {
    type: "string",
    description: k(6031, null)
  }),
  Ixy = new Mt("variableExtensionId", !1, {
    type: "string",
    description: k(6032, null)
  }),
  _Wp = new Mt("exceptionWidgetVisible", !1, {
    type: "boolean",
    description: k(6033, null)
  }),
  bWp = new Mt("multiSessionRepl", !1, {
    type: "boolean",
    description: k(6034, null)
  }),
  yWp = new Mt("multiSessionDebug", !1, {
    type: "boolean",
    description: k(6035, null)
  }),
  Xbr = new Mt("disassembleRequestSupported", !1, {
    type: "boolean",
    description: k(6036, null)
  }),
  Nxt = new Mt("disassemblyViewFocus", !1, {
    type: "boolean",
    description: k(6037, null)
  }),
  SWp = new Mt("languageSupportsDisassembleRequest", !1, {
    type: "boolean",
    description: k(6038, null)
  }),
  kWp = new Mt("focusedStackFrameHasInstructionReference", !1, {
    type: "boolean",
    description: k(6039, null)
  }),
  wWp = e => k(6040, null, e),
  OJt = "editor.contrib.debug",
  Not = "editor.contrib.breakpoint",
  fSe = "debug",
  CWp = {
    enum: ["neverOpen", "openOnSessionStart", "openOnFirstSessionStart"],
    default: "openOnFirstSessionStart",
    description: k(6041, null)
  };
function Oot(e) {
  switch (e) {
    case 1:
      return "initializing";
    case 2:
      return "stopped";
    case 3:
      return "running";
    default:
      return "inactive";
  }
}
var Zbr = "vscode-debug-memory";
function FJt(e) {
  const t = e.presentationHint ?? e.source.presentationHint;
  return t === "deemphasize" || t === "subtle";
}
var Oxt = (e => (e[e.Initial = 1] = "Initial", e[e.Dynamic = 2] = "Dynamic", e))(Oxt || {}),
  wta = (e => (e.UnverifiedBreakpoints = "unverifiedBreakpoints", e))(wta || {}),
  nu = vn("debugService"),
  TWp;
(e => {
  e.deserialize = t => t, e.serialize = t => t;
})(TWp || (TWp = {}));
var Cta;
(e => {
  e.deserialize = t => ({
    id: t.id,
    name: t.name,
    iconPath: t.iconPath && {
      light: Ae.revive(t.iconPath.light),
      dark: Ae.revive(t.iconPath.dark)
    },
    iconClass: t.iconClass,
    visualization: t.visualization
  }), e.serialize = t => t;
})(Cta || (Cta = {})), Zp(), I(), Ct(), gn(), ut();
var xxy = class {
  constructor() {
    this.pendingRequests = new Map(), this.queue = [], this._onError = new be(), this._onExit = new be(), this.sequence = 1;
  }
  get onError() {
    return this._onError.event;
  }
  get onExit() {
    return this._onExit.event;
  }
  onMessage(e) {
    this.messageCallback && this._onError.fire(new Error("attempt to set more than one 'Message' callback")), this.messageCallback = e;
  }
  onEvent(e) {
    this.eventCallback && this._onError.fire(new Error("attempt to set more than one 'Event' callback")), this.eventCallback = e;
  }
  onRequest(e) {
    this.requestCallback && this._onError.fire(new Error("attempt to set more than one 'Request' callback")), this.requestCallback = e;
  }
  sendResponse(e) {
    e.seq > 0 ? this._onError.fire(new Error(`attempt to send more than one response for command ${e.command}`)) : this.internalSend("response", e);
  }
  sendRequest(e, t, n, i) {
    const r = {
      command: e
    };
    if (t && Object.keys(t).length > 0 && (r.arguments = t), this.internalSend("request", r), typeof i == "number") {
      const s = setTimeout(() => {
        clearTimeout(s);
        const o = this.pendingRequests.get(r.seq);
        if (o) {
          this.pendingRequests.delete(r.seq);
          const a = {
            type: "response",
            seq: 0,
            request_seq: r.seq,
            success: !1,
            command: e,
            message: k(5975, null, i, e)
          };
          o(a);
        }
      }, i);
    }
    return n && this.pendingRequests.set(r.seq, n), r.seq;
  }
  acceptMessage(e) {
    this.messageCallback ? this.messageCallback(e) : (this.queue.push(e), this.queue.length === 1 && this.processQueue());
  }
  needsTaskBoundaryBetween(e, t) {
    return e.type !== "event" || t.type !== "event";
  }
  async processQueue() {
    let e;
    for (; this.queue.length;) {
      if ((!e || this.needsTaskBoundaryBetween(this.queue[0], e)) && (await $l(0)), e = this.queue.shift(), !e) return;
      switch (e.type) {
        case "event":
          this.eventCallback?.(e);
          break;
        case "request":
          this.requestCallback?.(e);
          break;
        case "response":
          {
            const t = e,
              n = this.pendingRequests.get(t.request_seq);
            n && (this.pendingRequests.delete(t.request_seq), n(t));
            break;
          }
      }
    }
  }
  internalSend(e, t) {
    t.type = e, t.seq = this.sequence++, this.sendMessage(t);
  }
  async cancelPendingRequests() {
    if (this.pendingRequests.size === 0) return Promise.resolve();
    const e = new Map();
    this.pendingRequests.forEach((t, n) => e.set(n, t)), await $l(500), e.forEach((t, n) => {
      t({
        type: "response",
        seq: 0,
        request_seq: n,
        success: !1,
        command: "canceled",
        message: "canceled"
      }), this.pendingRequests.delete(n);
    });
  }
  getPendingRequestIds() {
    return Array.from(this.pendingRequests.keys());
  }
  dispose() {
    this.queue = [];
  }
};
I(), Ls(), Qt(), ga(), bu(), hi(), rr(), Lr(), br();
var Axy = /{([^}]+)}/g;
function Rxy(e, t, n) {
  return e.replace(Axy, function (i, r) {
    return t && r.length > 0 && r[0] !== "_" ? i : n && n.hasOwnProperty(r) ? n[r] : i;
  });
}
function Mxy(e) {
  const t = {};
  for (const n of Object.keys(e)) n.startsWith("!") || (t[n] = e[n]);
  return t;
}
function Qbr(e) {
  return e.configuration.request === "attach" && !Jbr(e) && (!e.parentSession || Qbr(e.parentSession));
}
function Jbr(e) {
  let t = e.configuration.type;
  if (t) return t === "vslsShare" && (t = e.configuration.adapterProxy.configuration.type), jb(t, "extensionhost") || jb(t, "pwa-extensionhost") ? e : e.parentSession ? Jbr(e.parentSession) : void 0;
}
function Dxy(e) {
  return e.type && (e.label || e.program || e.runtime);
}
function Pxy(e, t, n) {
  let i,
    r = 0;
  const s = /([^()\[\]{}<>\s+\-/%~#^;=|,`!]|\->)+/g;
  let o = null;
  for (; o = s.exec(e);) {
    const a = o.index + 1,
      c = a + o[0].length;
    if (a <= t && c >= n) {
      i = o[0], r = a;
      break;
    }
  }
  if (i) {
    const a = /(\w|\p{L})+/gu;
    let c = null;
    for (; (c = a.exec(i)) && !(c.index + 1 + r + c[0].length >= n););
    c && (i = i.substring(0, a.lastIndex));
  }
  return i ? {
    start: r,
    end: r + i.length - 1
  } : {
    start: 0,
    end: 0
  };
}
async function EWp(e, t, n, i) {
  if (e.evaluatableExpressionProvider.has(t)) {
    const r = e.evaluatableExpressionProvider.ordered(t),
      s = id(await Promise.all(r.map(async o => {
        try {
          return await o.provideEvaluatableExpression(t, n, i ?? ur.None);
        } catch {
          return;
        }
      })));
    if (s.length > 0) {
      let o = s[0].expression;
      const a = s[0].range;
      return o || (o = t.getLineContent(n.lineNumber).substring(a.startColumn - 1, a.endColumn - 1)), {
        range: a,
        matchingExpression: o
      };
    }
  } else {
    const r = t.getLineContent(n.lineNumber),
      {
        start: s,
        end: o
      } = Pxy(r, n.column, n.column),
      a = r.substring(s - 1, o);
    return {
      matchingExpression: a,
      range: new _t(n.lineNumber, s, n.lineNumber, s + a.length)
    };
  }
  return null;
}
var Lxy = /^[a-zA-Z][a-zA-Z0-9\+\-\.]+:/;
function xGn(e) {
  return !!(e && e.match(Lxy));
}
function IWp(e) {
  if (typeof e.path == "string" && !(typeof e.sourceReference == "number" && e.sourceReference > 0)) {
    if (xGn(e.path)) return Ae.parse(e.path);
    if (nN(e.path)) return Ae.file(e.path);
  }
  return e.path;
}
function xWp(e) {
  if (typeof e.path == "object") {
    const t = Ae.revive(e.path);
    if (t) return t.scheme === ft.file ? t.fsPath : t.toString();
  }
  return e.path;
}
function Nxy(e, t) {
  const n = t ? IWp : xWp,
    i = lu(e);
  return AWp(i, (r, s) => {
    r && s && (s.path = n(s));
  }), i;
}
function Oxy(e, t) {
  const n = t ? IWp : xWp,
    i = lu(e);
  return AWp(i, (r, s) => {
    !r && s && (s.path = n(s));
  }), i;
}
function AWp(e, t) {
  switch (e.type) {
    case "event":
      {
        const n = e;
        switch (n.event) {
          case "output":
            t(!1, n.body.source);
            break;
          case "loadedSource":
            t(!1, n.body.source);
            break;
          case "breakpoint":
            t(!1, n.body.breakpoint.source);
            break;
          default:
            break;
        }
        break;
      }
    case "request":
      {
        const n = e;
        switch (n.command) {
          case "setBreakpoints":
            t(!0, n.arguments.source);
            break;
          case "breakpointLocations":
            t(!0, n.arguments.source);
            break;
          case "source":
            t(!0, n.arguments.source);
            break;
          case "gotoTargets":
            t(!0, n.arguments.source);
            break;
          case "launchVSCode":
            n.arguments.args.forEach(i => t(!1, i));
            break;
          default:
            break;
        }
        break;
      }
    case "response":
      {
        const n = e;
        if (n.success && n.body) switch (n.command) {
          case "stackTrace":
            n.body.stackFrames.forEach(i => t(!1, i.source));
            break;
          case "loadedSources":
            n.body.sources.forEach(i => t(!1, i));
            break;
          case "scopes":
            n.body.scopes.forEach(i => t(!1, i.source));
            break;
          case "setFunctionBreakpoints":
            n.body.breakpoints.forEach(i => t(!1, i.source));
            break;
          case "setBreakpoints":
            n.body.breakpoints.forEach(i => t(!1, i.source));
            break;
          case "disassemble":
            n.body?.instructions.forEach(r => t(!1, r.location));
            break;
          case "locations":
            t(!1, n.body?.source);
            break;
          default:
            break;
        }
        break;
      }
  }
}
function RWp(e) {
  return e.filter(t => !t.presentation?.hidden).sort((t, n) => t.presentation ? n.presentation ? t.presentation.group ? n.presentation.group ? t.presentation.group !== n.presentation.group ? t.presentation.group.localeCompare(n.presentation.group) : MWp(t.presentation.order, n.presentation.order) : -1 : n.presentation.group ? 1 : MWp(t.presentation.order, n.presentation.order) : -1 : n.presentation ? 1 : 0);
}
function MWp(e, t) {
  return typeof e != "number" ? typeof t != "number" ? 0 : 1 : typeof t != "number" ? -1 : e - t;
}
async function Tta(e, t) {
  const n = e.getValue("debug.saveBeforeStart", {
    overrideIdentifier: t.activeTextEditorLanguageId
  });
  if (n !== "none" && (await t.saveAll(), n === "allEditorsInActiveGroup")) {
    const i = t.activeEditorPane;
    i && i.input.resource?.scheme === ft.untitled && (await t.save({
      editor: i.input,
      groupId: i.group.id
    }));
  }
  await e.reloadConfiguration();
}
var Fxy = (e, t) => !e || !t ? e === t : e.name === t.name && e.path === t.path && e.sourceReference === t.sourceReference;
ii(), I(), we(), Ir(), dn(), V_(), nt(), Xn(), I();
function DWp(e, t, n = []) {
  const i = t.getSession(),
    r = [[Cxy.key, t.variableMenuContext || ""], [NJt.key, !!t.evaluateName], [EGn.key, !!i?.capabilities.supportsReadMemoryRequest && t.memoryReference !== void 0], [Ybr.key, !!t.presentationHint?.attributes?.includes("readOnly") || t.presentationHint?.lazy], [iWp.key, i?.configuration.type], ...n];
  return e.createOverlay(r);
}
I(), br(), HT(), gn(), Fo(), Lr(), Ct(), t_(), we(), bu(), Ya(), Ui(), Ir(), Qt(), eo(), rr(), ut(), Xn(), ul(), I(), ut(), Qt(), ga(), Ui(), $i(), hi();
var Eta = k(6169, null),
  AGn = class {
    constructor(e, t, n, i) {
      let r;
      e ? (this.raw = e, r = this.raw.path || this.raw.name || "", this.available = !0) : (this.raw = {
        name: Eta
      }, this.available = !1, r = `${fSe}:${Eta}`), this.uri = Ita(this.raw, r, t, n, i);
    }
    get name() {
      return this.raw.name || _D(this.uri);
    }
    get origin() {
      return this.raw.origin;
    }
    get presentationHint() {
      return this.raw.presentationHint;
    }
    get reference() {
      return this.raw.sourceReference;
    }
    get inMemory() {
      return this.uri.scheme === fSe;
    }
    openInEditor(e, t, n, i, r) {
      return this.available ? e.openEditor({
        resource: this.uri,
        description: this.origin,
        options: {
          preserveFocus: n,
          selection: t,
          revealIfOpened: !0,
          selectionRevealType: 1,
          pinned: r
        }
      }, i ? cb : f1) : Promise.resolve(void 0);
    }
    static getEncodedDebugData(e) {
      let t, n, i;
      switch (e.scheme) {
        case ft.file:
          t = yM(e.fsPath);
          break;
        case fSe:
          if (t = e.path, e.query) {
            const r = e.query.split("&");
            for (const s of r) {
              const o = s.split("=");
              if (o.length === 2) switch (o[0]) {
                case "session":
                  i = o[1];
                  break;
                case "ref":
                  n = parseInt(o[1]);
                  break;
              }
            }
          }
          break;
        default:
          t = e.toString();
          break;
      }
      return {
        name: _D(e),
        path: t,
        sourceReference: n,
        sessionId: i
      };
    }
  };
function Ita(e, t, n, i, r) {
  const s = o => typeof e.sourceReference == "number" && e.sourceReference > 0 ? Ae.from({
    scheme: fSe,
    path: o?.replace(/^\/+/g, "/"),
    query: `session=${n}&ref=${e.sourceReference}`
  }) : o && xGn(o) ? i.asCanonicalUri(Ae.parse(o)) : o && nN(o) ? i.asCanonicalUri(Ae.file(o)) : i.asCanonicalUri(Ae.from({
    scheme: fSe,
    path: o,
    query: `session=${n}`
  }));
  try {
    return s(t);
  } catch {
    return r.error("Invalid path from debug adapter: " + t), s("/invalidDebugSource");
  }
}
I(), Bx(), ut(), Si(), hh();
var Bxy = Fi("disassembly-editor-label-icon", Oe.debug, k(6170, null)),
  PWp = class zlt extends p0 {
    constructor() {
      super(...arguments), this.resource = void 0;
    }
    get typeId() {
      return zlt.ID;
    }
    static get instance() {
      return (!zlt._instance || zlt._instance.isDisposed()) && (zlt._instance = new zlt()), zlt._instance;
    }
    getName() {
      return k(6171, null);
    }
    getIcon() {
      return Bxy;
    }
    matches(t) {
      return t instanceof zlt;
    }
  };
PWp.ID = "debug.disassemblyView.input";
var Fxt = PWp;
Dg();