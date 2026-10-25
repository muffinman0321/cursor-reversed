Ye(class zLr extends vt {
  constructor() {
    super({
      id: "editor.action.measureExtHostLatency",
      title: De(12701, "Measure Extension Host Latency"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(hn),
      i = await Promise.all(Ttw().map(r => r.measure()));
    n.openEditor({
      resource: void 0,
      contents: i.map(zLr._print).join(`

`),
      options: {
        pinned: !0
      }
    });
  }
  static _print(t) {
    return t ? `${t.remoteAuthority ? `Authority: ${t.remoteAuthority}
` : ""}Roundtrip latency: ${t.latency.toFixed(3)}ms
Up: ${zLr._printSpeed(t.up)}
Down: ${zLr._printSpeed(t.down)}
` : "";
  }
  static _printSpeed(t) {
    return t <= 1024 ? `${t} bps` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)} kbps` : `${(t / 1024 / 1024).toFixed(1)} Mbps`;
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "exthost.action.toggleExtHostProfiler",
      title: De(12702, "Start Network & IPC Profiler"),
      category: Kn.Developer,
      f1: !0,
      precondition: i_o
    });
  }
  async run(t) {
    const n = t.get(hn),
      i = t.get(Wn),
      r = t.get(pi),
      s = t.get(Tn);
    if (!YQv(s)) {
      r.warn(k(12700, null));
      return;
    }
    const o = async () => {
      const l = m7e.instance.generateReport();
      m7e.instance.reset(), YMr?.close(), YMr = void 0;
      const u = await n.openEditor({
        resource: void 0,
        contents: l
      });
      u?.input?.resource && (await i.executeCommand("markdown.showPreview", u.input.resource));
    };
    if (m7e.instance.isProfiling()) {
      await o();
      return;
    }
    m7e.instance.start();
    const a = {
      id: "stopExtHostStats",
      label: "Stop",
      tooltip: "Stop profiler and show results",
      enabled: !0,
      class: "codicon codicon-graph-line",
      run: async () => {
        a.enabled = !1, m7e.instance.isProfiling() && (await o());
      }
    };
    YMr?.close(), YMr = await r.notify({
      severity: _i.Info,
      message: "Network & IPC Profiler is running",
      progress: {
        infinite: !0
      },
      actions: {
        primary: [a]
      }
    });
  }
}), mc(), I(), gn(), ii(), Ct(), we(), nt(), Xn(), OR(), k8(), mc();
var PBa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._internalExtensionService = t, this._instantiationService = n, this._logService = i, this._onDidChangeResponsiveState = this._register(new be()), this.onDidChangeResponsiveState = this._onDidChangeResponsiveState.event, this._onWatchdogReportsUnresponsive = this._register(new be()), this.onWatchdogReportsUnresponsive = this._onWatchdogReportsUnresponsive.event, this._extensionHost = e, this.onDidExit = e.onExit, this._startCalled = new L3(), this._actual = null, this._lazyStartExtensions = null;
  }
  get pid() {
    return this._actual ? this._actual.pid : null;
  }
  get kind() {
    return this._extensionHost.runningLocation.kind;
  }
  get startup() {
    return this._extensionHost.startup;
  }
  get friendyName() {
    return n_o(this.kind, this.role, this.pid);
  }
  get role() {
    return this._extensionHost.role;
  }
  get remoteAuthority() {
    return this._extensionHost.remoteAuthority ?? null;
  }
  _createActual(e) {
    return this._logService.info(`Creating lazy extension host (${this.friendyName}). Reason: ${e}`), this._actual = this._register(this._instantiationService.createInstance(ian, this._extensionHost, [], this._internalExtensionService)), this._register(this._actual.onDidChangeResponsiveState(t => this._onDidChangeResponsiveState.fire(t))), this._register(this._actual.onWatchdogReportsUnresponsive(t => this._onWatchdogReportsUnresponsive.fire(t))), this._actual;
  }
  async _getOrCreateActualAndStart(e) {
    if (this._actual) return this._actual;
    const t = this._createActual(e);
    return await t.start(this._lazyStartExtensions.versionId, this._lazyStartExtensions.allExtensions, this._lazyStartExtensions.myExtensions), t;
  }
  async ready() {
    await this._startCalled.wait(), this._actual && (await this._actual.ready());
  }
  healthcheck(e) {
    return this._actual?.healthcheck(e);
  }
  async disconnect() {
    await this._actual?.disconnect();
  }
  disposeCustomers() {
    this._actual?.disposeCustomers();
  }
  dispose() {
    !this._actual && !this._store.isDisposed && this._extensionHost.dispose(), super.dispose();
  }
  representsRunningLocation(e) {
    return this._extensionHost.runningLocation.equals(e);
  }
  async deltaExtensions(e) {
    if (await this._startCalled.wait(), this._actual) return this._actual.deltaExtensions(e);
    if (this._lazyStartExtensions.delta(e), e.myToAdd.length > 0) {
      await this._createActual(`contains ${e.myToAdd.length} new extension(s) (installed or enabled): ${e.myToAdd.map(n => n.value)}`).start(this._lazyStartExtensions.versionId, this._lazyStartExtensions.allExtensions, this._lazyStartExtensions.myExtensions);
      return;
    }
  }
  containsExtension(e) {
    return this._extensionHost.extensions?.containsExtension(e) ?? !1;
  }
  async activate(e, t) {
    return await this._startCalled.wait(), this._actual ? this._actual.activate(e, t) : !1;
  }
  async activateByEvent(e, t, n = () => {}, i) {
    if (i?.throwIfAborted(), t === 1) return this._actual ? this._actual.activateByEvent(e, t, n, i) : void 0;
    if (n(`activateByEvent:${e}:start`), await j5e(this._startCalled.wait(), "Start called aborted", i), n(`activateByEvent:${e}:wait:end`), this._actual) return this._actual.activateByEvent(e, t, n, i);
  }
  activationEventIsDone(e) {
    return this._startCalled.isOpen() ? this._actual ? this._actual.activationEventIsDone(e) : !0 : !1;
  }
  async getInspectPort(e) {
    return await this._startCalled.wait(), this._actual?.getInspectPort(e);
  }
  async resolveAuthority(e, t, n) {
    return await this._startCalled.wait(), this._actual ? this._actual.resolveAuthority(e, t, n) : {
      type: "error",
      error: {
        message: "Cannot resolve authority",
        code: Whe.Unknown,
        detail: void 0
      }
    };
  }
  async rollbackResolvedAuthority(e) {
    await this._startCalled.wait(), await this._actual?.rollbackResolvedAuthority(e);
  }
  getRpcProtocolDiagnostics() {
    return this._actual?.getRpcProtocolDiagnostics();
  }
  async dumpRecentEventLoopDelay() {
    return await this._startCalled.wait(), this._actual?.dumpRecentEventLoopDelay();
  }
  async dumpActiveResources() {
    return await this._startCalled.wait(), this._actual?.dumpActiveResources();
  }
  async dumpChildProcesses() {
    return await this._startCalled.wait(), this._actual?.dumpChildProcesses();
  }
  async crashForDev() {
    return await this._startCalled.wait(), this._actual?.crashForDev() ?? null;
  }
  async getCanonicalURI(e, t) {
    if (await this._startCalled.wait(), this._actual) return this._actual.getCanonicalURI(e, t);
    throw new Error("Cannot resolve canonical URI");
  }
  async start(e, t, n) {
    if (n.length > 0) {
      const r = this._createActual(`contains ${n.length} extension(s): ${n.map(s => s.value)}.`).start(e, t, n);
      return this._startCalled.open(), r;
    }
    this._lazyStartExtensions = new x1t(e, t, n), this._startCalled.open();
  }
  async extensionTestsExecute() {
    return await this._startCalled.wait(), (await this._getOrCreateActualAndStart("execute tests.")).extensionTestsExecute();
  }
  async setRemoteEnvironment(e) {
    if (await this._startCalled.wait(), this._actual) return this._actual.setRemoteEnvironment(e);
  }
};
PBa = re([C(2, wt), C(3, Gn)], PBa), Nd(), Mp(), fv(), Lk(), ii();
var LBa = Object.hasOwnProperty,
  xWm = Promise.resolve(void 0),
  Etw = 3e4,
  AWm = 6e4,
  NBa = 250,
  Itw = -1,
  OBa = 4e3,
  RWm = new Bu("anysphere.cursor-agent-exec"),
  xtw = new Bu("anysphere.cursor-agent-host"),
  FBa = new Bu("anysphere.cursor-retrieval"),
  BBa = new Bu("vscode.git");
function Atw(e) {
  return e <= 1 ? "1" : e <= 4 ? "2-4" : e <= 16 ? "5-16" : "17plus";
}
function MWm(e) {
  return e !== null && (e.code === null || e.code !== 0);
}