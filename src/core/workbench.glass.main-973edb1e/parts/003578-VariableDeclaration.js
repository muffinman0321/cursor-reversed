var jQs = class extends aLb {
  constructor(t, e, n, i, r) {
    super(t, e), this._remoteTerminalChannel = n, this._remoteAgentService = i, this._logService = r, this._startBarrier = new b8();
  }
  async start() {
    if (!(await this._remoteAgentService.getEnvironment())) throw new Error("Could not fetch remote environment");
    this._logService.trace("Spawning remote agent process", {
      terminalId: this.id
    });
    const e = await this._remoteTerminalChannel.start(this.id);
    return e && "message" in e || this._startBarrier.open(), e;
  }
  async detach(t) {
    return await this._startBarrier.wait(), this._remoteTerminalChannel.detachFromProcess(this.id, t);
  }
  shutdown(t) {
    this._startBarrier.wait().then(e => {
      this._remoteTerminalChannel.shutdown(this.id, t);
    });
  }
  input(t) {
    this._inReplay || this._startBarrier.wait().then(e => {
      this._remoteTerminalChannel.input(this.id, t);
    });
  }
  sendSignal(t) {
    this._inReplay || this._startBarrier.wait().then(e => {
      this._remoteTerminalChannel.sendSignal(this.id, t);
    });
  }
  processBinary(t) {
    return this._remoteTerminalChannel.processBinary(this.id, t);
  }
  resize(t, e) {
    this._inReplay || this._lastDimensions.cols === t && this._lastDimensions.rows === e || this._startBarrier.wait().then(n => {
      this._lastDimensions.cols = t, this._lastDimensions.rows = e, this._remoteTerminalChannel.resize(this.id, t, e);
    });
  }
  async clearBuffer() {
    await this._remoteTerminalChannel.clearBuffer(this.id);
  }
  freePortKillProcess(t) {
    if (!this._remoteTerminalChannel.freePortKillProcess) throw new Error("freePortKillProcess does not exist on the local pty service");
    return this._remoteTerminalChannel.freePortKillProcess(t);
  }
  acknowledgeDataEvent(t) {
    this._inReplay || this._startBarrier.wait().then(e => {
      this._remoteTerminalChannel.acknowledgeDataEvent(this.id, t);
    });
  }
  async setUnicodeVersion(t) {
    return this._remoteTerminalChannel.setUnicodeVersion(this.id, t);
  }
  async refreshProperty(t) {
    return this._remoteTerminalChannel.refreshProperty(this.id, t);
  }
  async updateProperty(t, e) {
    return this._remoteTerminalChannel.updateProperty(this.id, t, e);
  }
  handleOrphanQuestion() {
    this._remoteTerminalChannel.orphanQuestionReply(this.id);
  }
};
jQs = Ae([F(3, Fh), F(4, K4)], jQs), xv(), wR(), wle(), CV(), If(), fL();
var _Xi = class {
  constructor(t, e) {
    const n = t.getConnection();
    n?.remoteAuthority && e.getBackend(n.remoteAuthority);
  }
};
_Xi.ID = "remoteTerminalBackend", _Xi = Ae([F(0, Fh), F(1, xJ)], _Xi);
var IQc = class extends oLb {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(e, r, u, c, h, l), this.remoteAuthority = t, this._remoteTerminalChannel = e, this._remoteAgentService = n, this._instantiationService = i, this._commandService = s, this._storageService = o, this._remoteAuthorityResolverService = a, this._historyService = u, this._configurationService = d, this._ptys = new Map(), this._whenConnected = new df(), this._onDidRequestDetach = this._register(new Ze()), this.onDidRequestDetach = this._onDidRequestDetach.event, this._onRestoreCommands = this._register(new Ze()), this.onRestoreCommands = this._onRestoreCommands.event, this._defaultSystemShells = new Map(), this._register(this._remoteTerminalChannel.onProcessData(f => this._ptys.get(f.id)?.handleData(f.event))), this._register(this._remoteTerminalChannel.onProcessReplay(f => {
      this._ptys.get(f.id)?.handleReplay(f.event), f.event.commands.commands.length > 0 && this._onRestoreCommands.fire({
        id: f.id,
        commands: f.event.commands.commands
      });
    })), this._register(this._remoteTerminalChannel.onProcessOrphanQuestion(f => this._ptys.get(f.id)?.handleOrphanQuestion())), this._register(this._remoteTerminalChannel.onDidRequestDetach(f => this._onDidRequestDetach.fire(f))), this._register(this._remoteTerminalChannel.onProcessReady(f => this._ptys.get(f.id)?.handleReady(f.event))), this._register(this._remoteTerminalChannel.onDidChangeProperty(f => this._ptys.get(f.id)?.handleDidChangeProperty(f.property))), this._register(this._remoteTerminalChannel.onProcessExit(f => {
      const g = this._ptys.get(f.id);
      g && (g.handleExit(f.event), this._ptys.delete(f.id));
    })), this._register(this.onPtyHostRestart(() => {
      this._environment = void 0, this._defaultSystemShells.clear();
    }));
    const p = ["_remoteCLI.openExternal", "_remoteCLI.windowOpen", "_remoteCLI.getSystemStatus", "_remoteCLI.manageExtensions"];
    this._register(this._remoteTerminalChannel.onExecuteCommand(async f => {
      if (!this._ptys.get(f.persistentProcessId)) return;
      const _ = f.reqId,
        b = f.commandId;
      if (!p.includes(b)) {
        this._remoteTerminalChannel.sendCommandResult(_, !0, "Invalid remote cli command: " + b);
        return;
      }
      const y = f.commandArgs.map(S => _Y(S));
      try {
        const S = await this._commandService.executeCommand(f.commandId, ...y);
        this._remoteTerminalChannel.sendCommandResult(_, !1, S);
      } catch (S) {
        this._remoteTerminalChannel.sendCommandResult(_, !0, S);
      }
    })), this._onPtyHostConnected.fire();
  }
  get whenReady() {
    return this._whenConnected.p;
  }
  setReady() {
    this._whenConnected.complete();
  }
  async requestDetachInstance(t, e) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot request detach instance when there is no remote!");
    return this._remoteTerminalChannel.requestDetachInstance(t, e);
  }
  async acceptDetachInstanceReply(t, e) {
    if (this._remoteTerminalChannel) {
      if (!e) {
        this._logService.warn("Cannot attach to feature terminals, custom pty terminals, or those without a persistentProcessId");
        return;
      }
    } else throw new Error("Cannot accept detached instance when there is no remote!");
    return this._remoteTerminalChannel.acceptDetachInstanceReply(t, e);
  }
  async persistTerminalState() {
    if (!this._remoteTerminalChannel) throw new Error("Cannot persist terminal state when there is no remote!");
    const t = Array.from(this._ptys.keys()),
      e = await this._remoteTerminalChannel.serializeTerminalState(t);
    this._storageService.store("terminal.integrated.bufferState", e, 1, 1);
  }
  async createProcess(t, e, n, i, r, s, o, a) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot create remote terminal when there is no remote!");
    if (!(await this._remoteAgentService.getEnvironment())) throw new Error("Could not fetch remote environment");
    const c = this._configurationService.getValue(Blt),
      u = {
        "terminal.integrated.env.windows": this._configurationService.getValue("terminal.integrated.env.windows"),
        "terminal.integrated.env.osx": this._configurationService.getValue("terminal.integrated.env.osx"),
        "terminal.integrated.env.linux": this._configurationService.getValue("terminal.integrated.env.linux"),
        "terminal.integrated.cwd": this._configurationService.getValue("terminal.integrated.cwd"),
        "terminal.integrated.detectLocale": c.detectLocale
      },
      d = {
        name: t.name,
        executable: t.executable,
        args: t.args,
        cwd: t.cwd,
        env: t.env,
        useShellEnvironment: t.useShellEnvironment,
        reconnectionProperties: t.reconnectionProperties,
        type: t.type,
        isFeatureTerminal: t.isFeatureTerminal,
        tabActions: t.tabActions,
        shellIntegrationEnvironmentReporting: t.shellIntegrationEnvironmentReporting
      },
      h = this._historyService.getLastActiveWorkspaceRoot(),
      p = await this._remoteTerminalChannel.createProcess(d, u, h, o, a, n, i, r),
      f = this._instantiationService.createInstance(jQs, p.persistentTerminalId, a, this._remoteTerminalChannel);
    return this._ptys.set(p.persistentTerminalId, f), f;
  }
  async attachToProcess(t) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot create remote terminal when there is no remote!");
    try {
      await this._remoteTerminalChannel.attachToProcess(t);
      const e = this._instantiationService.createInstance(jQs, t, !0, this._remoteTerminalChannel);
      return this._ptys.set(t, e), e;
    } catch (e) {
      this._logService.trace(`Couldn't attach to process ${e.message}`);
    }
  }
  async attachToRevivedProcess(t) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot create remote terminal when there is no remote!");
    try {
      const e = await this._remoteTerminalChannel.getRevivedPtyNewId(this._workspaceContextService.getWorkspace().id, t);
      return e === void 0 ? void 0 : await this.attachToProcess(e);
    } catch (e) {
      this._logService.trace(`Couldn't attach to process ${e.message}`);
    }
  }
  async listProcesses() {
    return this._remoteTerminalChannel.listProcesses();
  }
  async getLatency() {
    const t = new eT(),
      e = await this._remoteTerminalChannel.getLatency();
    return t.stop(), [{
      label: "window<->ptyhostservice<->ptyhost",
      latency: t.elapsed()
    }, ...e];
  }
  async updateProperty(t, e, n) {
    await this._remoteTerminalChannel.updateProperty(t, e, n);
  }
  async updateTitle(t, e, n) {
    await this._remoteTerminalChannel.updateTitle(t, e, n);
  }
  async updateIcon(t, e, n, i) {
    await this._remoteTerminalChannel.updateIcon(t, e, n, i);
  }
  async getDefaultSystemShell(t) {
    let e = this._defaultSystemShells.get(t);
    if (!e) {
      const n = this._remoteTerminalChannel.getDefaultSystemShell(t);
      e = n, this._defaultSystemShells.set(t, n), n.catch(() => {
        this._defaultSystemShells.get(t) === n && this._defaultSystemShells.delete(t);
      });
    }
    return (await e) || "";
  }
  async getProfiles(t, e, n) {
    return this._remoteTerminalChannel.getProfiles(t, e, n) || [];
  }
  async getEnvironment() {
    let t = this._environment;
    if (!t) {
      const e = this._remoteTerminalChannel.getEnvironment();
      t = e, this._environment = e, e.catch(() => {
        this._environment === e && (this._environment = void 0);
      });
    }
    return {
      ...(await t)
    };
  }
  async getShellEnvironment() {
    const t = this._remoteAgentService.getConnection();
    return t ? (await this._remoteAuthorityResolverService.resolveAuthority(t.remoteAuthority)).options?.extensionHostEnv : void 0;
  }
  async getWslPath(t, e) {
    return (await this._remoteAgentService.getEnvironment())?.os !== Ju.Windows ? t : this._remoteTerminalChannel.getWslPath(t, e) || t;
  }
  async setTerminalLayoutInfo(t) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot call setActiveInstanceId when there is no remote");
    return this._remoteTerminalChannel.setTerminalLayoutInfo(t);
  }
  async reduceConnectionGraceTime() {
    if (!this._remoteTerminalChannel) throw new Error("Cannot reduce grace time when there is no remote");
    return this._remoteTerminalChannel.reduceConnectionGraceTime();
  }
  async getTerminalLayoutInfo() {
    if (!this._remoteTerminalChannel) throw new Error("Cannot call getActiveInstanceId when there is no remote");
    const t = this._getWorkspaceId(),
      e = this._storageService.get("terminal.integrated.bufferState", 1),
      n = this._deserializeTerminalState(e);
    if (n && n.length > 0) try {
      ad("code/terminal/willReviveTerminalProcessesRemote"), await this._remoteTerminalChannel.reviveTerminalProcesses(t, n, Intl.DateTimeFormat().resolvedOptions().locale), ad("code/terminal/didReviveTerminalProcessesRemote"), this._storageService.remove("terminal.integrated.bufferState", 1);
      const i = this._storageService.get("terminal.integrated.layoutInfo", 1);
      i && (ad("code/terminal/willSetTerminalLayoutInfoRemote"), await this._remoteTerminalChannel.setTerminalLayoutInfo(JSON.parse(i)), ad("code/terminal/didSetTerminalLayoutInfoRemote"), this._storageService.remove("terminal.integrated.layoutInfo", 1));
    } catch (i) {
      this._logService.warn("RemoteTerminalBackend#getTerminalLayoutInfo Error", i && typeof i == "object" && "message" in i ? i.message : i);
    }
    return this._remoteTerminalChannel.getTerminalLayoutInfo();
  }
  async getPerformanceMarks() {
    return this._remoteTerminalChannel.getPerformanceMarks();
  }
  installAutoReply(t, e) {
    return this._remoteTerminalChannel.installAutoReply(t, e);
  }
  uninstallAllAutoReplies() {
    return this._remoteTerminalChannel.uninstallAllAutoReplies();
  }
};
IQc = Ae([F(2, Fh), F(3, _n), F(4, K4), F(5, sr), F(6, yi), F(7, EF), F(8, kr), F(9, rme), F(10, hI), F(11, fi), F(12, zD)], IQc), xv(), jG(), E(), NT(), xv();
function fSI() {
  gSI();
}
function gSI() {
  for (let t = 0; t < 9; t++) {
    const e = t,
      n = t + 1;
    Ga.registerCommandAndKeybindingRule({
      id: `workbench.action.terminal.focusAtIndex${n}`,
      weight: 200,
      when: void 0,
      primary: 0,
      handler: i => (i.get(IV).setActiveInstanceByIndex(e), i.get(IV).showPanel(!0))
    });
  }
}
E(), qt(), Ve(), u2(), ur(), wR(), Ri(), E(), Un(), kt();
var xQc = Qn("terminalHostPolicy"),
  vSI = class {
    constructor() {
      this.mouseEventsRequireAlt = !1;
    }
    getCodeFont() {}
  };
Cn(xQc, vSI, 1);
var AQc = class extends at {
  constructor(t, e) {
    super(), this._configurationService = t, this._terminalHostPolicy = e, this._onConfigChanged = this._register(new Ze()), this._fontMetrics = this._register(new _SI(this, this._configurationService, this._terminalHostPolicy)), this._register(sn.runAndSubscribe(this._configurationService.onDidChangeConfiguration, n => {
      (!n || n.affectsConfiguration(Blt)) && this._updateConfig(n);
    }));
  }
  get config() {
    return this._config;
  }
  get mouseEventsRequireAlt() {
    return this._terminalHostPolicy.mouseEventsRequireAlt;
  }
  get onConfigChanged() {
    return this._onConfigChanged.event;
  }
  setPanelContainer(t) {
    return this._fontMetrics.setPanelContainer(t);
  }
  configFontIsMonospace() {
    return this._fontMetrics.configFontIsMonospace();
  }
  getFont(t, e, n) {
    return this._fontMetrics.getFont(t, e, n);
  }
  shouldSkipTerminalCommand(t) {
    return this._getSkipTerminalCommandIds().has(t);
  }
  _updateConfig(t) {
    const e = {
      ...this._configurationService.getValue(Blt)
    };
    e.fontWeight = this._normalizeFontWeight(e.fontWeight, LGf), e.fontWeightBold = this._normalizeFontWeight(e.fontWeightBold, OGf), this._config = e, t?.affectsConfiguration("terminal.integrated.commandsToSkipShell") && (this._skipTerminalCommandIds = void 0), this._onConfigChanged.fire();
  }
  _getSkipTerminalCommandIds() {
    if (this._skipTerminalCommandIds === void 0) {
      const t = this._config.commandsToSkipShell ?? [],
        e = t.filter(n => n[0] === "-").map(n => n.slice(1));
      this._skipTerminalCommandIds = new Set(jwl.filter(n => !e.includes(n)).concat(t));
    }
    return this._skipTerminalCommandIds;
  }
  _setSkipTerminalCommands(t) {
    this._skipTerminalCommandIds = new Set(t);
  }
  _normalizeFontWeight(t, e) {
    return t === "normal" || t === "bold" ? t : RQc(t, Jfs, egs, e);
  }
};
AQc = Ae([F(0, fi), F(1, xQc)], AQc);
var _SI = class extends at {
  constructor(t, e, n) {
    super(), this._terminalConfigurationService = t, this._configurationService = e, this._terminalHostPolicy = n, this.linuxDistro = 1, this._register(On(() => this._charMeasureElement?.remove()));
  }
  setPanelContainer(t) {
    this._panelContainer = t;
  }
  configFontIsMonospace() {
    const e = this._terminalConfigurationService.config.fontFamily || this._terminalHostPolicy.getCodeFont()?.fontFamily || this._configurationService.getValue("editor")?.fontFamily || W3.fontFamily || "monospace",
      n = this._getBoundingRectFor("i", e, 15),
      i = this._getBoundingRectFor("w", e, 15);
    return !n || !i || !n.width || !i.width ? !0 : n.width === i.width;
  }
  getFont(t, e, n) {
    const i = this._configurationService.getValue("editor"),
      r = this._terminalHostPolicy.getCodeFont();
    let s = this._terminalConfigurationService.config.fontFamily || r?.fontFamily || i?.fontFamily || W3.fontFamily || "monospace",
      o = RQc(this._terminalConfigurationService.config.fontSize, 6, 100, W3.fontSize);
    if (r?.fontSizePx !== void 0) {
      const u = r.fontSizePx;
      o = Math.max(6, Math.min(100, Number.isFinite(u) ? u : W3.fontSize));
    }
    const a = r?.fontSizePx !== void 0;
    !this._terminalConfigurationService.config.fontFamily && r?.fontFamily === void 0 && (this.linuxDistro === 2 && (s = "'DejaVu Sans Mono'"), this.linuxDistro === 3 && (s = "'Ubuntu Mono'", a || (o = RQc(o + 2, 6, 100, W3.fontSize)))), s += ", monospace", vr && (s += ", AppleBraille");
    const l = this._terminalConfigurationService.config.letterSpacing ? Math.max(Math.floor(this._terminalConfigurationService.config.letterSpacing), NGf) : Fwl,
      c = this._terminalConfigurationService.config.lineHeight ? Math.max(this._terminalConfigurationService.config.lineHeight, 1) : Bwl;
    if (n) return {
      fontFamily: s,
      fontSize: o,
      letterSpacing: l,
      lineHeight: c
    };
    if (e?._renderService?._renderer.value) {
      const u = e._renderService.dimensions.css.cell;
      if (u?.width && u?.height) return {
        fontFamily: s,
        fontSize: o,
        letterSpacing: l,
        lineHeight: c,
        charHeight: u.height / c,
        charWidth: u.width - Math.round(l) / t.devicePixelRatio
      };
    }
    return this._measureFont(t, s, o, l, c);
  }
  _createCharMeasureElementIfNecessary() {
    if (!this._panelContainer) throw new Error("Cannot measure element when terminal is not attached");
    return (!this._charMeasureElement || !this._charMeasureElement.parentElement) && (this._charMeasureElement = document.createElement("div"), this._panelContainer.appendChild(this._charMeasureElement)), this._charMeasureElement;
  }
  _getBoundingRectFor(t, e, n) {
    let i;
    try {
      i = this._createCharMeasureElementIfNecessary();
    } catch {
      return;
    }
    const r = i.style;
    r.display = "inline-block", r.fontFamily = e, r.fontSize = n + "px", r.lineHeight = "normal", i.innerText = t;
    const s = i.getBoundingClientRect();
    return r.display = "none", s;
  }
  _measureFont(t, e, n, i, r) {
    const s = this._getBoundingRectFor("X", e, n);
    if (this._lastFontMeasurement && (!s || !s.width || !s.height)) return this._lastFontMeasurement;
    if (this._lastFontMeasurement = {
      fontFamily: e,
      fontSize: n,
      letterSpacing: i,
      lineHeight: r,
      charWidth: 0,
      charHeight: 0
    }, s && s.width && s.height) if (this._lastFontMeasurement.charHeight = Math.ceil(s.height), this._terminalConfigurationService.config.gpuAcceleration === "off") this._lastFontMeasurement.charWidth = s.width;else {
      const l = (Math.floor(s.width * t.devicePixelRatio) + Math.round(i)) / t.devicePixelRatio;
      this._lastFontMeasurement.charWidth = l - Math.round(i) / t.devicePixelRatio;
    }
    return this._lastFontMeasurement;
  }
};
function RQc(t, e, n, i) {
  let r = parseInt(t, 10);
  return isNaN(r) ? i : (typeof e == "number" && (r = Math.max(e, r)), typeof n == "number" && (r = Math.min(n, r)), r);
}
E(), qn(), E(), qn(), iT(), xz(), Fci(), Oa(), Ve(), RC(), Vi(), nu(), Gs(), jl(), wg(), Cy(), Abn();
var PQc = class extends Hj {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(null, t, {
      hoverDelegate: r?.hoverDelegate
    }), this._options = r, this._contextMenuProvider = s, this._container = null, this._dropdownContainer = null, this._renderListeners = this._register(new Pt()), this._primaryAction = new EHe(t, {
      hoverDelegate: r?.hoverDelegate
    }, o, a, l, c, s, u, d), r?.actionRunner && (this._primaryAction.actionRunner = r.actionRunner), this._dropdown = new qnt(e, n, this._contextMenuProvider, {
      menuAsChild: r?.menuAsChild ?? !0,
      classNames: i ? ["codicon", "codicon-chevron-down", i] : ["codicon", "codicon-chevron-down"],
      actionRunner: this._options?.actionRunner,
      keybindingProvider: this._options?.getKeyBinding ?? (h => o.lookupKeybinding(h.id)),
      hoverDelegate: r?.hoverDelegate,
      skipTelemetry: r?.skipTelemetry
    });
  }
  get onDidChangeDropdownVisibility() {
    return this._dropdown.onDidChangeVisibility;
  }
  set actionRunner(t) {
    super.actionRunner = t, this._primaryAction.actionRunner = t, this._dropdown.actionRunner = t;
  }
  setActionContext(t) {
    super.setActionContext(t), this._primaryAction.setActionContext(t), this._dropdown.setActionContext(t);
  }
  render(t) {
    this._container = t, super.render(this._container), this._container.classList.add("monaco-dropdown-with-primary");
    const e = wi(".action-container");
    e.role = "button", e.ariaDisabled = String(!this.action.enabled), this._primaryAction.render(gr(this._container, e)), this._dropdownContainer = wi(".dropdown-action-container"), this._dropdown.render(gr(this._container, this._dropdownContainer)), this._renderListeners.clear(), this._renderListeners.add(si(e, Mr.KEY_DOWN, n => {
      if (!this.action.enabled) return;
      const i = new tv(n);
      i.equals(Xe.RightArrow) && (this._primaryAction.element.tabIndex = -1, this._dropdown.focus(), i.stopPropagation());
    })), this._renderListeners.add(si(this._dropdownContainer, Mr.KEY_DOWN, n => {
      if (!this.action.enabled) return;
      const i = new tv(n);
      i.equals(Xe.LeftArrow) && (this._primaryAction.element.tabIndex = 0, this._dropdown.setFocusable(!1), this._primaryAction.element?.focus(), i.stopPropagation());
    })), this.updateEnabled();
  }
  focus(t) {
    t ? this._dropdown.focus() : (this._primaryAction.element.tabIndex = 0, this._primaryAction.element.focus());
  }
  blur() {
    this._primaryAction.element.tabIndex = -1, this._dropdown.blur(), this._container.blur();
  }
  setFocusable(t) {
    t ? this._primaryAction.element.tabIndex = 0 : (this._primaryAction.element.tabIndex = -1, this._dropdown.setFocusable(!1));
  }
  updateEnabled() {
    const t = !this.action.enabled;
    this.element?.classList.toggle("disabled", t);
  }
  update(t, e, n) {
    this._dropdown.dispose(), this._dropdown = new qnt(t, e, this._contextMenuProvider, {
      menuAsChild: this._options?.menuAsChild ?? !0,
      classNames: ["codicon", n || "codicon-chevron-down"],
      actionRunner: this._options?.actionRunner,
      hoverDelegate: this._options?.hoverDelegate,
      keybindingProvider: this._options?.getKeyBinding
    }), this._dropdownContainer && this._dropdown.render(this._dropdownContainer);
  }
  showDropdown() {
    this._dropdown.show();
  }
  dispose() {
    this._primaryAction.dispose(), this._dropdown.dispose(), super.dispose();
  }
};
PQc = Ae([F(5, Og), F(6, Nl), F(7, $r), F(8, Dr), F(9, Ul), F(10, Q1), F(11, C8t)], PQc), ss(), Vi(), wg(), kt(), er(), jl(), BJ(), xv(), E(), gu(), vs(), Yi(), Lt(), ss(), Vi(), UC(), ug(), $9e(), wR(), ex(), cye(), $o();
function bSI() {
  Gi.appendMenuItems([{
    id: Nt.MenubarTerminalMenu,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.new",
        title: D(10315, null)
      },
      order: 1
    }
  }, {
    id: Nt.MenubarTerminalMenu,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.split",
        title: D(10316, null),
        precondition: ft.has("terminalIsOpen")
      },
      order: 2,
      when: is.processSupported
    }
  }, {
    id: Nt.MenubarTerminalMenu,
    item: {
      group: "3_run",
      command: {
        id: "workbench.action.terminal.runActiveFile",
        title: D(10317, null)
      },
      order: 3,
      when: is.processSupported
    }
  }, {
    id: Nt.MenubarTerminalMenu,
    item: {
      group: "3_run",
      command: {
        id: "workbench.action.terminal.runSelectedText",
        title: D(10318, null)
      },
      order: 4,
      when: is.processSupported
    }
  }]), Gi.appendMenuItems([{
    id: Nt.TerminalInstanceContext,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.split",
        title: jg.split.value
      }
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: jg.new
      },
      group: "1_create"
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.killViewOrEditor",
        title: jg.kill.value
      },
      group: "7_kill"
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelection",
        title: D(10319, null)
      },
      group: "3_edit",
      order: 1
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelectionAsHtml",
        title: D(10320, null)
      },
      group: "3_edit",
      order: 2
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.paste",
        title: D(10321, null)
      },
      group: "3_edit",
      order: 3
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.clear",
        title: D(10322, null)
      },
      group: "5_clear"
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.sizeToContentWidth",
        title: jg.toggleSizeToContentWidth
      },
      group: "9_config"
    }
  }, {
    id: Nt.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.selectAll",
        title: D(10323, null)
      },
      group: "3_edit",
      order: 3
    }
  }]), Gi.appendMenuItems([{
    id: Nt.TerminalEditorInstanceContext,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.split",
        title: jg.split.value
      }
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: jg.new
      },
      group: "1_create"
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.killEditor",
        title: jg.kill.value
      },
      group: "7_kill"
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelection",
        title: D(10324, null)
      },
      group: "3_edit",
      order: 1
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelectionAsHtml",
        title: D(10325, null)
      },
      group: "3_edit",
      order: 2
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.paste",
        title: D(10326, null)
      },
      group: "3_edit",
      order: 3
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.clear",
        title: D(10327, null)
      },
      group: "5_clear"
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.selectAll",
        title: D(10328, null)
      },
      group: "3_edit",
      order: 3
    }
  }, {
    id: Nt.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.sizeToContentWidth",
        title: jg.toggleSizeToContentWidth
      },
      group: "9_config"
    }
  }]), Gi.appendMenuItems([{
    id: Nt.TerminalTabEmptyAreaContext,
    item: {
      command: {
        id: "workbench.action.terminal.newWithProfile",
        title: D(10329, null)
      },
      group: "1_create"
    }
  }, {
    id: Nt.TerminalTabEmptyAreaContext,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: jg.new
      },
      group: "1_create"
    }
  }]), Gi.appendMenuItems([{
    id: Nt.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.terminal.selectDefaultShell",
        title: xt(10345, "Select Default Profile")
      },
      group: "3_configure"
    }
  }, {
    id: Nt.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.terminal.openSettings",
        title: D(10330, null)
      },
      group: "3_configure"
    }
  }, {
    id: Nt.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.tasks.runTask",
        title: D(10331, null)
      },
      when: UF,
      group: "4_tasks",
      order: 1
    }
  }, {
    id: Nt.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.tasks.configureTaskRunner",
        title: D(10332, null)
      },
      when: UF,
      group: "4_tasks",
      order: 2
    }
  }]), Gi.appendMenuItems([{
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.switchTerminal",
        title: xt(10346, "Switch Terminal")
      },
      group: "navigation",
      order: 0,
      when: ft.and(ft.equals("view", OA), ft.not("config.terminal.integrated.tabs.enabled"))
    }
  }, {
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.focus",
        title: jg.focus
      },
      alt: {
        id: "workbench.action.terminal.split",
        title: jg.split.value,
        icon: yt.splitHorizontal
      },
      group: "navigation",
      order: 0,
      when: ft.and(ft.equals("view", OA), ft.has("config.terminal.integrated.tabs.enabled"), ft.or(ft.and(ft.equals("config.terminal.integrated.tabs.showActiveTerminal", "singleTerminal"), ft.equals("terminalGroupCount", 1)), ft.and(ft.equals("config.terminal.integrated.tabs.showActiveTerminal", "singleTerminalOrNarrow"), ft.or(ft.equals("terminalGroupCount", 1), ft.has("isTerminalTabsNarrow"))), ft.and(ft.equals("config.terminal.integrated.tabs.showActiveTerminal", "singleGroup"), ft.equals("terminalGroupCount", 1)), ft.equals("config.terminal.integrated.tabs.showActiveTerminal", "always")))
    }
  }, {
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.split",
        title: jg.split,
        icon: yt.splitHorizontal
      },
      group: "navigation",
      order: 2,
      when: is.shouldShowViewInlineActions
    }
  }, {
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.kill",
        title: jg.kill,
        icon: yt.trash
      },
      group: "navigation",
      order: 3,
      when: is.shouldShowViewInlineActions
    }
  }, {
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: jg.new,
        icon: yt.plus
      },
      alt: {
        id: "workbench.action.terminal.split",
        title: jg.split.value,
        icon: yt.splitHorizontal
      },
      group: "navigation",
      order: 1,
      when: ft.and(ft.equals("view", OA), ft.or(is.webExtensionContributedProfile, is.processSupported))
    }
  }, {
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.clear",
        title: D(10333, null),
        icon: yt.clearAll
      },
      group: "navigation",
      order: 6,
      when: ft.equals("view", OA),
      isHiddenByDefault: !0
    }
  }, {
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.runActiveFile",
        title: D(10334, null),
        icon: yt.run
      },
      group: "navigation",
      order: 7,
      when: ft.equals("view", OA),
      isHiddenByDefault: !0
    }
  }, {
    id: Nt.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.runSelectedText",
        title: D(10335, null),
        icon: yt.selection
      },
      group: "navigation",
      order: 8,
      when: ft.equals("view", OA),
      isHiddenByDefault: !0
    }
  }]), Gi.appendMenuItems([{
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.splitActiveTab",
        title: jg.split.value
      },
      group: "1_create",
      order: 1
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.moveToEditor",
        title: jg.moveToEditor.value
      },
      group: "1_create",
      order: 2
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.moveIntoNewWindow",
        title: jg.moveIntoNewWindow.value
      },
      group: "1_create",
      order: 2
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.renameActiveTab",
        title: D(10336, null)
      },
      group: "3_edit"
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.changeIconActiveTab",
        title: D(10337, null)
      },
      group: "3_edit"
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.changeColorActiveTab",
        title: D(10338, null)
      },
      group: "3_edit"
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.sizeToContentWidth",
        title: jg.toggleSizeToContentWidth
      },
      group: "3_edit"
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.joinActiveTab",
        title: D(10339, null)
      },
      when: is.tabsSingularSelection.toNegated(),
      group: "9_config"
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.unsplit",
        title: jg.unsplit.value
      },
      when: ft.and(is.tabsSingularSelection, is.splitTerminalTabFocused),
      group: "9_config"
    }
  }, {
    id: Nt.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.killActiveTab",
        title: jg.kill.value
      },
      group: "7_kill"
    }
  }]), Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.moveToTerminalPanel",
      title: jg.moveToTerminalPanel
    },
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal),
    group: "2_files"
  }), Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.rename",
      title: jg.rename
    },
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal),
    group: "2_files"
  }), Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.changeColor",
      title: jg.changeColor
    },
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal),
    group: "2_files"
  }), Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.changeIcon",
      title: jg.changeIcon
    },
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal),
    group: "2_files"
  }), Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.sizeToContentWidth",
      title: jg.toggleSizeToContentWidth
    },
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal),
    group: "2_files"
  }), Gi.appendMenuItem(Nt.EditorTitle, {
    command: {
      id: "workbench.action.createTerminalEditorSameGroup",
      title: jg.new,
      icon: yt.plus
    },
    alt: {
      id: "workbench.action.terminal.split",
      title: jg.split.value,
      icon: yt.splitHorizontal
    },
    group: "navigation",
    order: 0,
    when: Ih.Scheme.isEqualTo(Mt.vscodeTerminal)
  });
}