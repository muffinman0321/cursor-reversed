var fYk = class extends WKk {
  constructor(e, t, n, i) {
    super(e), this.options = t, this.serviceCollection = n, this._onWillShutdown = this._register(new be()), this.onWillShutdown = this._onWillShutdown.event, this._onDidShutdown = this._register(new be()), this.onDidShutdown = this._onDidShutdown.event, this._renderListeners = this._register(new We()), this.previousUnexpectedError = {
      message: void 0,
      time: 0
    }, this._logService = i, Vl("code/willStartWorkbench"), this.registerErrorHandler(i);
  }
  registerErrorHandler(e) {
    rn.addEventListener("unhandledrejection", t => {
      Vr(t.reason), t.preventDefault();
    }), l4g(t => this.handleUnexpectedError(t, e));
  }
  handleUnexpectedError(e, t) {
    const n = Rg(e, !0);
    if (!n) return;
    const i = Date.now();
    n === this.previousUnexpectedError.message && i - this.previousUnexpectedError.time <= 1e3 || (this.previousUnexpectedError.time = i, this.previousUnexpectedError.message = n, t.error(n, e));
  }
  startup() {
    try {
      cYk();
      const e = this.initServices(this.serviceCollection);
      return e.invokeFunction(t => {
        const n = t.get(Ed),
          i = t.get(_n),
          r = t.get(qt),
          s = t.get(ec),
          o = t.get(_a),
          a = t.get(Mc),
          c = t.get(pi),
          l = t.get(zr);
        this._register(hYk(l)), ZVg((u, h) => e.createInstance(Lue, u, {
          instantHover: h
        }, {})), Xqg(o), this.initLayout(t), yn.as(Mu.Workbench).start(t), yn.as(Bh.EditorFactory).start(t), this._register(e.createInstance(QOa)), this.registerListeners(n, i, r, s, a), this.renderWorkbench(e, c, i, r), this.createWorkbenchLayout(), this.layout(), this.restore(n);
      }), e;
    } catch (e) {
      throw this._logService.error("Workbench startup failed", e), Vr(e), e;
    }
  }
  initServices(e) {
    b9.clear(1), e.set(Vc, this), e.set(kz, new uc(Oqk)), e.set(TEe, new uc(C7h));
    const t = o$g();
    for (const [i, r] of t) e.has(i) || e.set(i, r);
    const n = this._createInstantiationService(e);
    return n.invokeFunction(i => {
      const r = i.get(Ed),
        s = i.get(qt);
      typeof s.acquireInstantiationService == "function" && s.acquireInstantiationService(n), r.phase = 2;
    }), n;
  }
  _createInstantiationService(e) {
    return new i1m(e, !0, void 0, void 0, !1, this.options?.containerLabel);
  }
  registerListeners(e, t, n, i, r) {
    this._register(n.onDidChangeConfiguration(s => this.updateFontAliasing(s, n))), rb ? this._register(t.onWillSaveState(s => {
      s.reason === TY.SHUTDOWN && this.storeFontInfo(t);
    })) : this._register(e.onWillShutdown(() => this.storeFontInfo(t))), this._register(e.onWillShutdown(s => this._onWillShutdown.fire(s))), this._register(e.onDidShutdown(() => {
      this._onDidShutdown.fire(), this.dispose();
    })), this._register(i.onDidChangeFocus(s => {
      s || t.flush();
    })), this._register(r.onWillShowDialog(() => this.mainContainer.classList.add("modal-dialog-visible"))), this._register(r.onDidShowDialog(() => this.mainContainer.classList.remove("modal-dialog-visible")));
  }
  updateFontAliasing(e, t) {
    if (!Di || e && !e.affectsConfiguration("workbench.fontAliasing")) return;
    const n = t.getValue("workbench.fontAliasing");
    if (this.fontAliasing === n) return;
    this.fontAliasing = n;
    const i = ["antialiased", "none", "auto"];
    this.mainContainer.classList.remove(...i.map(r => `monaco-font-aliasing-${r}`)), i.some(r => r === n) && this.mainContainer.classList.add(`monaco-font-aliasing-${n}`);
  }
  restoreFontInfo(e, t) {
    const n = e.get("editorFontInfo", -1);
    if (n) try {
      const o = JSON.parse(n);
      Array.isArray(o) && hve.restoreFontInfo(rn, o);
    } catch {}
    hve.readFontInfo(rn, Tue.createFromRawSettings(t.getValue("editor"), M5.getInstance(rn).value));
    const i = t.getValue("scm.inputFontFamily").trim(),
      r = i.toLowerCase() === "editor" ? t.getValue("editor.fontFamily").trim() : i.length !== 0 && i.toLowerCase() !== "default" ? i : m5t,
      s = t.getValue("scm.inputFontSize");
    hve.readFontInfo(rn, Tue.createFromRawSettings({
      fontFamily: r,
      fontSize: s,
      lineHeight: Math.round(s * 1.5)
    }, M5.getInstance(rn).value, !0));
  }
  storeFontInfo(e) {
    const t = hve.serializeFontInfo(rn);
    t && e.store("editorFontInfo", JSON.stringify(t), -1, 1);
  }
  renderWorkbench(e, t, n, i) {
    A7g(this.mainContainer), n2b((y, w) => e.createInstance(ZOa, y, w));
    const s = id(["monaco-workbench", Ho ? "windows" : ff ? "linux" : "mac", Fl ? "web" : void 0, dgt ? "chromium" : w5 ? "firefox" : rue ? "safari" : void 0, ...this.getLayoutClasses(), ...(this.options?.extraClasses ? this.options.extraClasses : [])]);
    this.mainContainer.classList.add(...s);
    const o = e.invokeFunction(y => y.get(zr)),
      a = e.invokeFunction(y => y.get(Tn));
    Z_r(o), mUS(o.checkFeatureGate("disable_no_title_bar", {
      disableExposureLog: !1
    }));
    const c = e1r(n, "show"),
      l = wym(i, a),
      u = c === "hide" && !l;
    rn.document.body.classList.toggle("no-titlebar-layout", u), this.updateWorkbenchInsets({
      top: u ? tQi : 0
    });
    const h = () => {
      const y = aI(n, o);
      rn.document.body.classList.toggle("chat-editor-group-enabled", y);
    };
    h();
    const p = o.checkFeatureGate("show_debug_aux_pane_border", {
      disableExposureLog: !1
    });
    if (rn.document.body.classList.toggle("show-debug-aux-pane-border", p), this._renderListeners.clear(), this._renderListeners.add(o.onDidChangeGates(y => {
      if (!y.changedGates || y.changedGates.has("show_debug_aux_pane_border")) {
        const w = o.checkFeatureGate("show_debug_aux_pane_border", {
          disableExposureLog: !1
        });
        rn.document.body.classList.toggle("show-debug-aux-pane-border", w);
      }
    })), this._renderListeners.add(n.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._renderListeners)(() => {
      h();
    })), this._renderListeners.add(n.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._renderListeners)(() => {
      h();
    })), this._renderListeners.add(_xt(() => {
      h();
    })), !this.options?.isGlass) {
      const y = kSo();
      HG.set(rn, y), this.mainContainer.appendChild(y);
    }
    this.updateFontAliasing(void 0, i), this.restoreFontInfo(n, i);
    const g = i.getValue(u9e);
    e.invokeFunction(y => {
      this.paneCompositeService = y.get(UC);
    }), this.paneCompositeService.getLastActivePaneCompositeId(0), e.createInstance(Fon);
    const v = this.getSideBarPosition() === 1,
      b = !v;
    for (const {
      id: y,
      role: w,
      classes: E,
      options: x
    } of [{
      id: "workbench.parts.titlebar",
      role: "none",
      classes: ["titlebar"]
    }, {
      id: "workbench.parts.banner",
      role: "banner",
      classes: ["banner"]
    }, ...(g === "vertical" ? [{
      id: "workbench.parts.activitybar",
      role: "none",
      classes: ["activitybar", v ? "left" : "right"]
    }] : []), {
      id: "workbench.parts.sidebar",
      role: "none",
      classes: ["sidebar", v ? "left" : "right"]
    }, {
      id: "workbench.parts.unifiedsidebar",
      role: "none",
      classes: ["unifiedsidebar", b ? "left" : "right"]
    }, {
      id: "workbench.parts.editor",
      role: "main",
      classes: ["editor"],
      options: {
        restorePreviousState: this.willRestoreEditors()
      }
    }, {
      id: "workbench.parts.panel",
      role: "none",
      classes: ["panel", "basepanel", GTe(this.getPanelPosition())]
    }, {
      id: "workbench.parts.auxiliarybar",
      role: "none",
      classes: ["auxiliarybar", "basepanel", v ? "right" : "left"]
    }, {
      id: "workbench.parts.statusbar",
      role: "status",
      classes: ["statusbar"]
    }]) {
      const A = this.createPart(y, w, E);
      Vl(`code/willCreatePart/${y}`), this.getPart(y).create(A, x), Vl(`code/didCreatePart/${y}`);
    }
    this.createNotificationsHandlers(e, t), this.parent.appendChild(this.mainContainer);
  }
  createPart(e, t, n) {
    const i = document.createElement(t === "status" ? "footer" : "div");
    return i.classList.add("part", ...n), i.id = e, i.setAttribute("data-perf-surface", e.split(".")[2] ?? e), i.setAttribute("role", t), t === "status" && i.setAttribute("aria-live", "off"), i;
  }
  createNotificationsHandlers(e, t) {
    const n = this._register(e.createInstance(qje, this.mainContainer, t.model)),
      i = this._register(e.createInstance(Jme, this.mainContainer, t.model));
    this._register(e.createInstance(JKk, t.model));
    const r = e.createInstance(uFa, t.model);
    this._register(n.onDidChangeVisibility(() => {
      r.update(n.isVisible, i.isVisible), i.update(n.isVisible);
    })), this._register(i.onDidChangeVisibility(() => {
      r.update(n.isVisible, i.isVisible);
    })), XKk(n, i, t.model), TB.register(new ZKk()), this.registerNotifications({
      onDidChangeNotificationsVisibility: It.map(It.any(i.onDidChangeVisibility, n.onDidChangeVisibility), () => i.isVisible || n.isVisible)
    });
  }
  restore(e) {
    try {
      this.restoreParts();
    } catch (t) {
      Vr(t);
    }
    this.whenReady.finally(() => Promise.race([this.whenRestored, $l(2e3)]).finally(() => {
      function t() {
        Vl("code/didStartWorkbench");
      }
      this.isRestored() ? t() : this.whenRestored.finally(() => t()), e.phase = 3, this._register(new sc(() => {
        this._register(YO(rn, () => e.phase = 4, 2500));
      }, 2500)).schedule();
    }));
  }
};
I(), ut(), Qt(), bu(), Jt(), zo(), Wi(), Nc(), $i(), AF(), w4(), I(), e_(), Jt(), ro(), AF();
var Tlt = (e => (e[e.ACTIVE_WINDOW = 1] = "ACTIVE_WINDOW", e[e.ALL_WINDOWS = 2] = "ALL_WINDOWS", e))(Tlt || {}),
  dFa = 8,
  hFa = -8;
function Gon(e, t) {
  e = Math.min(Math.max(e, hFa), dFa);
  const n = [];
  t === 1 ? n.push(ua()) : t === 2 ? n.push(...Array.from(TV()).map(({
    window: i
  }) => i)) : n.push(t);
  for (const i of n) vYk(i)?.webFrame?.setZoomLevel(e), t8g(ka_(e), i), e8g(e, i);
}
function vYk(e) {
  if (e === rn) return {
    ipcRenderer: $h,
    webFrame: H0b
  };
  {
    const t = e;
    if (t?.vscode?.ipcRenderer && t?.vscode?.webFrame) return t.vscode;
  }
}
e_(), wi(), l2e(), ni(), mm(), gn(), we(), Nd(), I(), nt();
var _$m = vn("integrityService");
qn(), Xa(), tr(), ao(), I(), tf(), nt(), UDo(), dw(), Qt(), hi(), Ui(), qn();
var yv = rv,
  fy = class extends Hx {
    constructor(e, t, n, i, r = {}) {
      super(e, {
        homeDir: e.homeDir,
        tmpDir: e.tmpDir,
        userDataDir: e.userDataDir
      }, t), this.configuration = e, this.workspaceIndex = n, this.remoteAuthorityOverride = i, this._workspaceFlags = r;
    }
    get mainPid() {
      return this.configuration.mainPid;
    }
    get machineId() {
      return this.configuration.machineId;
    }
    get macMachineId() {
      return this.configuration.macMachineId;
    }
    get sqmId() {
      return this.configuration.sqmId;
    }
    get devDeviceId() {
      return this.configuration.devDeviceId;
    }
    get remoteAuthority() {
      if (this.glassWorkspaceRole !== "rootWorkspace") return this.remoteAuthorityOverride === null ? void 0 : this.remoteAuthorityOverride ?? this.configuration.remoteAuthority;
    }
    get expectsResolverExtension() {
      return !!this.remoteAuthority?.includes("+");
    }
    get execPath() {
      return this.configuration.execPath;
    }
    get backupPath() {
      return this.configuration.backupPath;
    }
    get window() {
      return {
        id: this.configuration.windowId,
        handle: this.configuration.handle,
        colorScheme: this.configuration.colorScheme,
        maximized: this.configuration.maximized,
        accessibilitySupport: this.configuration.accessibilitySupport,
        perfMarks: this.configuration.perfMarks,
        isInitialStartup: this.configuration.isInitialStartup,
        wasRestarted: this.configuration.wasRestarted,
        isCodeCaching: typeof this.configuration.codeCachePath == "string"
      };
    }
    get shadowWindowForWorkspaceId() {
      return this.configuration.shadowWindowForWorkspaceId;
    }
    get isVmDaemonParallelProcess() {
      return !!this.args["is-vm-daemon-parallel-process"];
    }
    get windowLogsPath() {
      const e = `window${this.configuration.windowId}`,
        t = this.workspaceIndex !== void 0 ? `_wb${this.workspaceIndex}` : "";
      return Zr(this.logsHome, `${e}${t}`);
    }
    get logFile() {
      return Zr(this.windowLogsPath, "renderer.log");
    }
    get extHostLogsPath() {
      return Zr(this.windowLogsPath, "exthost");
    }
    get webviewExternalEndpoint() {
      return `${ft.vscodeWebview}://{{uuid}}`;
    }
    get skipReleaseNotes() {
      return !!this.args["skip-release-notes"];
    }
    get skipWelcome() {
      return !!this.args["skip-welcome"];
    }
    get skipOnboarding() {
      return !!this.args["skip-onboarding"];
    }
    get suppressPopupsOnStartup() {
      return !!this.args["suppress-popups-on-startup"];
    }
    get overrideCursorAuthToken() {
      return this.args["override-cursor-auth-token"];
    }
    get logExtensionHostCommunication() {
      return !!this.args.logExtensionHostCommunication;
    }
    get enableSmokeTestDriver() {
      return !!this.args["enable-smoke-test-driver"];
    }
    get telemetrySource() {
      return G5S(this.args);
    }
    get smokeTestUseRealAgentHttp() {
      return !!this.args["smoke-test-use-real-agent-http"];
    }
    get smokeTestNalStreamTimeoutMs() {
      const e = this.args["smoke-test-nal-stream-timeout-ms"];
      if (typeof e != "string" || e.trim().length === 0) return;
      const t = Number(e);
      if (!(!Number.isFinite(t) || t <= 0)) return t;
    }
    get smokeTestNalEndlessRetries() {
      return !!this.args["smoke-test-nal-endless-retries"];
    }
    get smokeTestNalRetryDelayMs() {
      const e = this.args["smoke-test-nal-retry-delay-ms"];
      if (typeof e != "string" || e.trim().length === 0) return;
      const t = Number(e);
      if (!(!Number.isFinite(t) || t < 0)) return t;
    }
    get debugSlowWindowUnloadMs() {
      const e = this.args["debug-slow-window-unload-ms"];
      if (typeof e != "string") return;
      const t = Number(e.trim());
      if (!(!Number.isFinite(t) || t <= 0)) return Math.min(t, 12e4);
    }
    get testBackendUrl() {
      return this.args["test-backend-url"];
    }
    get testFeatureFlags() {
      return this.args["test-feature-flags"];
    }
    get testExperiments() {
      return this.args["test-experiments"];
    }
    get testDynamicConfigs() {
      return this.args["test-dynamic-configs"];
    }
    get testLayers() {
      return this.args["test-layers"];
    }
    get extensionEnabledProposedApi() {
      if (Array.isArray(this.args["enable-proposed-api"])) return this.args["enable-proposed-api"];
      if ("enable-proposed-api" in this.args) return [];
    }
    get bundledNodePath() {
      if (this.remoteAuthority) return;
      const e = J6c;
      return (this.isBuilt ? Zr(Ae.file(this.appRoot), "resources", "helpers", "node" + (Ho ? ".exe" : "")) : Zr(Ae.file(this.appRoot), ".build", "node", "v" + e, `${Bfe}-${Ffe}`, "node" + (Ho ? ".exe" : ""))).fsPath;
    }
    get os() {
      return this.configuration.os;
    }
    get filesToOpenOrCreate() {
      return this.configuration.filesToOpenOrCreate;
    }
    get filesToDiff() {
      return this.configuration.filesToDiff;
    }
    get filesToMerge() {
      return this.configuration.filesToMerge;
    }
    get filesToWait() {
      return this.configuration.filesToWait;
    }
    get isGlass() {
      return !!this.configuration.glass;
    }
    get devLabel() {
      return this.configuration["dev-label"];
    }
    get cdpPort() {
      return this.configuration.cdpPort;
    }
    get glassLaunchIntent() {
      return this.configuration.glassLaunchIntent;
    }
    get glassWorkspaceRole() {
      if (this.isGlass) return this.workspaceIndex === 0 ? "rootWorkspace" : "agentWorkspace";
    }
    get isGlassCursorWorktreeAgentWorkspace() {
      return this._workspaceFlags.isGlassCursorWorktreeAgentWorkspace ?? !1;
    }
    get isFolderPickerWorkspace() {
      return this._workspaceFlags.isFolderPickerWorkspace ?? !1;
    }
  };
re([Po], fy.prototype, "mainPid", null), re([Po], fy.prototype, "machineId", null), re([Po], fy.prototype, "macMachineId", null), re([Po], fy.prototype, "sqmId", null), re([Po], fy.prototype, "devDeviceId", null), re([Po], fy.prototype, "remoteAuthority", null), re([Po], fy.prototype, "expectsResolverExtension", null), re([Po], fy.prototype, "execPath", null), re([Po], fy.prototype, "backupPath", null), re([Po], fy.prototype, "window", null), re([Po], fy.prototype, "shadowWindowForWorkspaceId", null), re([Po], fy.prototype, "isVmDaemonParallelProcess", null), re([Po], fy.prototype, "windowLogsPath", null), re([Po], fy.prototype, "logFile", null), re([Po], fy.prototype, "extHostLogsPath", null), re([Po], fy.prototype, "webviewExternalEndpoint", null), re([Po], fy.prototype, "skipReleaseNotes", null), re([Po], fy.prototype, "skipWelcome", null), re([Po], fy.prototype, "skipOnboarding", null), re([Po], fy.prototype, "suppressPopupsOnStartup", null), re([Po], fy.prototype, "overrideCursorAuthToken", null), re([Po], fy.prototype, "logExtensionHostCommunication", null), re([Po], fy.prototype, "enableSmokeTestDriver", null), re([Po], fy.prototype, "telemetrySource", null), re([Po], fy.prototype, "smokeTestUseRealAgentHttp", null), re([Po], fy.prototype, "smokeTestNalStreamTimeoutMs", null), re([Po], fy.prototype, "smokeTestNalEndlessRetries", null), re([Po], fy.prototype, "smokeTestNalRetryDelayMs", null), re([Po], fy.prototype, "debugSlowWindowUnloadMs", null), re([Po], fy.prototype, "testBackendUrl", null), re([Po], fy.prototype, "testFeatureFlags", null), re([Po], fy.prototype, "testExperiments", null), re([Po], fy.prototype, "testDynamicConfigs", null), re([Po], fy.prototype, "testLayers", null), re([Po], fy.prototype, "extensionEnabledProposedApi", null), re([Po], fy.prototype, "bundledNodePath", null), re([Po], fy.prototype, "os", null), re([Po], fy.prototype, "filesToOpenOrCreate", null), re([Po], fy.prototype, "filesToDiff", null), re([Po], fy.prototype, "filesToMerge", null), re([Po], fy.prototype, "filesToWait", null), re([Po], fy.prototype, "isGlass", null), re([Po], fy.prototype, "devLabel", null), re([Po], fy.prototype, "cdpPort", null), re([Po], fy.prototype, "glassLaunchIntent", null), re([Po], fy.prototype, "glassWorkspaceRole", null), re([Po], fy.prototype, "isGlassCursorWorktreeAgentWorkspace", null), re([Po], fy.prototype, "isFolderPickerWorkspace", null), Hp(), di(), br(), Sn(), Vn(), em(), lo(), hi(), I(), nt();
var yd = vn("nativeHostService");
ga(), B2(), ep(), gL(), aE(), Ct(), OR(), Gc(), jc(), Xn(), nt(), W0(), I(), NR(), wm(), Mn(), nt(), I(), nt();
var YN = vn("mainProcessService"),
  pFa = class {
    constructor(e, t, n, i) {
      const r = n.getChannel(e);
      return _Yk(t) ? i.createInstance(new uc(t.channelClientCtor, [r])) : Nx.toService(r, t?.proxyOptions);
    }
  };
function _Yk(e) {
  return !!e?.channelClientCtor;
}
var mFa = class extends pFa {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
};
mFa = re([C(2, YN), C(3, wt)], mFa);
function aO(e, t, n) {
  un(e, new uc(mFa, [t, n], !0));
}
var zje = vn("sharedProcessService"),
  gFa = class extends pFa {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
  };
gFa = re([C(2, zje), C(3, wt)], gFa);
function Elt(e, t, n) {
  un(e, new uc(gFa, [t, n], !0));
}
var xDt = vn("mcpProcessService"),
  b$m = class extends pFa {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
  };
b$m = re([C(2, xDt), C(3, wt)], b$m), bp(), GS(), xu(), Ui(), Si(), ul(), QS(), I(), Xn(), we(), I(), Fo(), Ct(), NR();
function bYk(e) {
  return typeof e == "object" && e !== null && "nonce" in e && typeof e.nonce == "string" && "responseData" in e;
}
var yYk = class {
    constructor(e) {
      this.port = e;
      const t = It.fromDOMEventEmitter(this.port, "message", n => n.data ? Ai.wrap(n.data) : Ai.alloc(0));
      this.onMessage = It.filter(t, n => n.byteLength > 0), e.start();
    }
    send(e) {
      this.port.postMessage(e.buffer);
    }
    disconnect() {
      this.port.close();
    }
  },
  ADt = class extends cZi {
    constructor(e, t) {
      const n = new yYk(e);
      super(n, t), this.protocol = n;
    }
    dispose() {
      this.protocol.disconnect(), super.dispose();
    }
  };
nt(), NR(), eo(), I(), ro(), Ct(), eo();
function SYk(e) {
  if (bYk(e.data)) return {
    nonce: e.data.nonce,
    port: e.ports[0],
    responseData: e.data.responseData,
    source: e.source
  };
}
async function o3e(e, t, n = zn(), i) {
  $0b.acquire(t, n), typeof e == "string" && $h.send(e, n);
  const r = It.fromDOMEventEmitter(rn, "message", SYk),
    s = It.filter(r, l => l !== void 0 && l.nonce === n && l.source === rn),
    o = await It.toPromise(It.once(s));
  if (!o) throw new Error(`Failed to receive MessagePort response for channel '${t}'`);
  const {
    port: a,
    responseData: c
  } = o;
  if (!a) throw i?.(c) ?? new Error(`Failed to acquire MessagePort for response channel '${t}'`);
  return a;
}
I();
var kYk = "utilityProcessWorker";
gn();
var y$m = vn("utilityProcessWorkerWorkbenchService"),
  fFa = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.windowId = e, this.workspaceIdentifier = t, this.logService = n, this.mainProcessService = i, this._utilityProcessWorkerService = void 0, this.restoredBarrier = new L3(), this.activeWorkers = new Set();
    }
    get utilityProcessWorkerService() {
      if (!this._utilityProcessWorkerService) {
        const e = this.mainProcessService.getChannel(kYk);
        this._utilityProcessWorkerService = Nx.toService(e);
      }
      return this._utilityProcessWorkerService;
    }
    async createWorker(e) {
      this.logService.trace("Renderer->UtilityProcess#createWorker"), await Promise.race([this.restoredBarrier.wait(), $l(2e3)]);
      const t = zn(),
        n = "vscode:createUtilityProcessWorkerMessageChannelResult",
        i = o3e(void 0, n, t),
        r = this.utilityProcessWorkerService.createWorker({
          workspaceIdentifier: this.workspaceIdentifier,
          process: e,
          reply: {
            windowId: this.windowId,
            channel: n,
            nonce: t
          }
        }),
        s = new We();
      s.add(en(() => {
        this.logService.trace("Renderer->UtilityProcess#disposeWorker", e), this.utilityProcessWorkerService.disposeWorker({
          workspaceIdentifier: this.workspaceIdentifier,
          process: e,
          reply: {
            windowId: this.windowId
          }
        });
      }));
      const o = await i,
        a = s.add(new ADt(o, `window:${this.windowId},workspace:${this.workspaceIdentifier},module:${e.moduleId}`));
      this.logService.trace("Renderer->UtilityProcess#createWorkerChannel: connection established"), r.then(({
        reason: l
      }) => {
        l?.code === 0 ? this.logService.trace(`[UtilityProcessWorker]: terminated normally with code ${l.code}, signal: ${l.signal}`) : this.logService.error(`[UtilityProcessWorker]: terminated unexpectedly with code ${l?.code}, signal: ${l?.signal}`);
      });
      const c = {
        client: a,
        onDidTerminate: r,
        dispose: () => {
          s.dispose(), this.activeWorkers.delete(c);
        }
      };
      return this.activeWorkers.add(c), c;
    }
    notifyRestored() {
      this.restoredBarrier.isOpen() || this.restoredBarrier.open();
    }
    shutdownWorkers() {
      for (const e of Array.from(this.activeWorkers.values())) e.dispose();
      this.activeWorkers.clear();
    }
  };
fFa = re([C(2, Gn), C(3, YN)], fFa), I(), Mn(), nt(), Sn(), Vn(), qn(), ao(), ZTt(), mc(), wi(), tr(), tf(), Na(), Xn();
var S$m = vn("onFirstStartupService"),
  vFa = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      this._storageService = e, this.configurationService = t, this.keybindingService = n, this.keybindingEditingService = i, this._reactiveStorageService = a, this._environmentService = c, this._instantiationService = l, this.clientLoggerService = u, this.logService = h;
      let p = !0;
      this.keybindingService.onDidUpdateKeybindings(() => {
        p && (a9y(this.keybindingService, this.keybindingEditingService, this._storageService), p = !1);
      }), this.previousKeyChord = this.keybindingService.lookupKeybinding(Pyr.ID), this.keybindingService.onDidUpdateKeybindings(() => {
        const g = this.keybindingService.getKeybindings().filter(f => f.command === Pyr.ID)[0]?.resolvedKeybinding;
        try {
          if (!this.previousKeyChord || !g || g.getUserSettingsLabel() === this.previousKeyChord.getUserSettingsLabel() || !g.getUserSettingsLabel() || !this.previousKeyChord.getUserSettingsLabel()) return;
          const v = [];
          for (const b of this.keybindingService.getKeybindings()) if (b.resolvedKeybinding && this.previousKeyChord.isProperPrefixOf(b.resolvedKeybinding) && b.command !== Pyr.ID) {
            const y = b.resolvedKeybinding.replacePrefixAndGetUserSettingsLabel(this.previousKeyChord, g);
            y && v.push(this.keybindingEditingService.editKeybinding(b, y, b.when?.serialize()));
          }
          Promise.all(v).then(() => {
            this.logService.trace("updated keybindings");
          }).catch(b => {
            this.logService.error(b);
          });
        } catch (f) {
          this.logService.error(f, "error updating keybindings");
        } finally {
          this.previousKeyChord = g;
        }
      });
    }
    activate() {
      if (this._storageService.getBoolean("workbench.services.onFirstStartupService.hasNotResetJetBrainsMonoFont", -1, !0) && Ho) {
        this._storageService.store("workbench.services.onFirstStartupService.hasNotResetJetBrainsMonoFont", !1, -1, 1);
        const n = this.configurationService.getValue("editor.fontFamily");
        n && n.includes("JetBrains Mono") && this.configurationService.updateValue("editor.fontFamily", void 0);
      }
      this._storageService.getBoolean("workbench.services.onFirstStartupService.isVeryFirstTime", -1, !0) && this._storageService.store("workbench.services.onFirstStartupService.isVeryFirstTime", !1, -1, 1);
    }
  };
vFa = re([C(0, _n), C(1, qt), C(2, Yr), C(3, vrt), C(4, Ua), C(5, Wn), C(6, pi), C(7, Co), C(8, rv), C(9, wt), C(10, gnn), C(11, Gn)], vFa), un(S$m, vFa, 0), I(), ro(), Wi(), Xn(), I(), Jt(), ro(), br(), Fo(), qn(), Ui(), Wi(), I(), ut();
var wYk = k(2076, null),
  CYk = k(2077, null),
  TYk = k(2078, null),
  _Fa = {
    open: wYk,
    close: CYk,
    find: TYk
  };
I(), Ui();
async function EYk(e, t) {
  const n = [];
  return await k$m(e, n, t.logsHome, t.logsHome), n;
}
async function k$m(e, t, n, i) {
  const r = await e.resolve(n);
  for (const {
    resource: s,
    isDirectory: o
  } of r.children || []) if (o) await k$m(e, t, s, i);else {
    const a = (await e.readFile(s)).value.toString();
    if (a) {
      const c = VO(i, s);
      c && t.push({
        relativePath: c,
        contents: a
      });
    }
  }
}
Xn(), pr(), ms(), Nd(), sae(), rl(), jr(), kd(), wi(), M8(), Hsr(), Ty(), BN(), e9(), Rp(), eh(), I(), Rp(), Md(), Awt(), Eq(), gGt(), fNn(), PG(), Su();
function Kje(e) {
  return new TextEncoder().encode(e);
}
function IYk(e) {
  const t = atob(e),
    n = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) n[i] = t.charCodeAt(i);
  return n;
}
function xYk(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n++) {
    t ^= e[n];
    for (let i = 0; i < 8; i++) {
      const r = -(t & 1);
      t = t >>> 1 ^ 3988292384 & r;
    }
  }
  return (t ^ 4294967295) >>> 0;
}
function bFa(e, t) {
  const n = new TextEncoder().encode(e),
    i = new Uint8Array(8 + t.length + 4),
    r = new DataView(i.buffer);
  r.setUint32(0, t.length), i.set(n, 4), i.set(t, 8);
  const s = new Uint8Array(n.length + t.length);
  return s.set(n, 0), s.set(t, n.length), r.setUint32(8 + t.length, xYk(s)), i;
}
function AYk(e) {
  let t = 1,
    n = 0;
  for (let i = 0; i < e.length; i++) t = (t + e[i]) % 65521, n = (n + t) % 65521;
  return (n << 16 | t) >>> 0;
}
function RYk(e, t, n) {
  const i = Math.max(1, Math.min(t, 512)),
    r = Math.max(1, Math.min(n, 512)),
    s = e * 37 & 255,
    o = e * 91 & 255,
    a = e * 17 & 255,
    c = 1 + i * 3,
    l = new Uint8Array(c * r);
  for (let O = 0; O < r; O++) {
    const F = O * c;
    l[F] = 0;
    for (let H = 0; H < i; H++) {
      const B = F + 1 + H * 3;
      l[B] = s + O & 255, l[B + 1] = o + H & 255, l[B + 2] = a + e & 255;
    }
  }
  const u = 65535,
    h = Math.max(1, Math.ceil(l.length / u)),
    p = new Uint8Array(2 + l.length + h * 5 + 4);
  p[0] = 120, p[1] = 1;
  let g = 0,
    f = 2;
  for (let O = 0; O < h; O++) {
    const F = Math.min(u, l.length - g),
      H = O === h - 1 ? 1 : 0;
    p[f++] = H, p[f++] = F & 255, p[f++] = F >> 8 & 255, p[f++] = ~F & 255, p[f++] = ~F >> 8 & 255, p.set(l.subarray(g, g + F), f), f += F, g += F;
  }
  const v = AYk(l);
  p[f++] = v >>> 24 & 255, p[f++] = v >>> 16 & 255, p[f++] = v >>> 8 & 255, p[f++] = v & 255;
  const b = p.subarray(0, f),
    y = new Uint8Array(13),
    w = new DataView(y.buffer);
  w.setUint32(0, i), w.setUint32(4, r), y[8] = 8, y[9] = 2, y[10] = 0, y[11] = 0, y[12] = 0;
  const E = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    x = bFa("IHDR", y),
    A = bFa("IDAT", b),
    M = bFa("IEND", new Uint8Array()),
    D = new Uint8Array(E.length + x.length + A.length + M.length);
  let L = 0;
  return D.set(E, L), L += E.length, D.set(x, L), L += x.length, D.set(A, L), L += A.length, D.set(M, L), D;
}
function MYk(e) {
  const t = Array.from({
    length: 24
  }, (n, i) => `Synthetic attachment document seed=${e} line=${String(i).padStart(3, "0")}`);
  return new TextEncoder().encode(t.join(`
`));
}
function jon(e) {
  return e.toBinary();
}
function w$m() {
  return {
    membershipsByManagerBcId: new Map(),
    conversationDataByBcId: new Map(),
    loadableOnlyBcIds: new Set(),
    workspaceFilesByBcId: new Map(),
    membershipHoldArmed: !1,
    parkedMembershipReleases: [],
    membershipParkWaiters: [],
    updateEventSinks: new Set(),
    updatesStreamCursor: 0
  };
}