var oMa = class extends HFm {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(t, r, u, l, p, c), this.remoteAuthority = e, this._remoteTerminalChannel = t, this._remoteAgentService = n, this._instantiationService = i, this._commandService = s, this._storageService = o, this._remoteAuthorityResolverService = a, this._historyService = u, this._configurationService = h, this._ptys = new Map(), this._whenConnected = new $p(), this._onDidRequestDetach = this._register(new be()), this.onDidRequestDetach = this._onDidRequestDetach.event, this._onRestoreCommands = this._register(new be()), this.onRestoreCommands = this._onRestoreCommands.event, this._defaultSystemShells = new Map(), this._register(this._remoteTerminalChannel.onProcessData(f => this._ptys.get(f.id)?.handleData(f.event))), this._register(this._remoteTerminalChannel.onProcessReplay(f => {
      this._ptys.get(f.id)?.handleReplay(f.event), f.event.commands.commands.length > 0 && this._onRestoreCommands.fire({
        id: f.id,
        commands: f.event.commands.commands
      });
    })), this._register(this._remoteTerminalChannel.onProcessOrphanQuestion(f => this._ptys.get(f.id)?.handleOrphanQuestion())), this._register(this._remoteTerminalChannel.onDidRequestDetach(f => this._onDidRequestDetach.fire(f))), this._register(this._remoteTerminalChannel.onProcessReady(f => this._ptys.get(f.id)?.handleReady(f.event))), this._register(this._remoteTerminalChannel.onDidChangeProperty(f => this._ptys.get(f.id)?.handleDidChangeProperty(f.property))), this._register(this._remoteTerminalChannel.onProcessExit(f => {
      const v = this._ptys.get(f.id);
      v && (v.handleExit(f.event), this._ptys.delete(f.id));
    })), this._register(this.onPtyHostRestart(() => {
      this._environment = void 0, this._defaultSystemShells.clear();
    }));
    const g = ["_remoteCLI.openExternal", "_remoteCLI.windowOpen", "_remoteCLI.getSystemStatus", "_remoteCLI.manageExtensions"];
    this._register(this._remoteTerminalChannel.onExecuteCommand(async f => {
      if (!this._ptys.get(f.persistentProcessId)) return;
      const b = f.reqId,
        y = f.commandId;
      if (!g.includes(y)) {
        this._remoteTerminalChannel.sendCommandResult(b, !0, "Invalid remote cli command: " + y);
        return;
      }
      const w = f.commandArgs.map(E => d$(E));
      try {
        const E = await this._commandService.executeCommand(f.commandId, ...w);
        this._remoteTerminalChannel.sendCommandResult(b, !1, E);
      } catch (E) {
        this._remoteTerminalChannel.sendCommandResult(b, !0, E);
      }
    })), this._onPtyHostConnected.fire();
  }
  get whenReady() {
    return this._whenConnected.p;
  }
  setReady() {
    this._whenConnected.complete();
  }
  async requestDetachInstance(e, t) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot request detach instance when there is no remote!");
    return this._remoteTerminalChannel.requestDetachInstance(e, t);
  }
  async acceptDetachInstanceReply(e, t) {
    if (this._remoteTerminalChannel) {
      if (!t) {
        this._logService.warn("Cannot attach to feature terminals, custom pty terminals, or those without a persistentProcessId");
        return;
      }
    } else throw new Error("Cannot accept detached instance when there is no remote!");
    return this._remoteTerminalChannel.acceptDetachInstanceReply(e, t);
  }
  async persistTerminalState() {
    if (!this._remoteTerminalChannel) throw new Error("Cannot persist terminal state when there is no remote!");
    const e = Array.from(this._ptys.keys()),
      t = await this._remoteTerminalChannel.serializeTerminalState(e);
    this._storageService.store("terminal.integrated.bufferState", t, 1, 1);
  }
  async createProcess(e, t, n, i, r, s, o, a) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot create remote terminal when there is no remote!");
    if (!(await this._remoteAgentService.getEnvironment())) throw new Error("Could not fetch remote environment");
    const l = this._configurationService.getValue(N$e),
      u = {
        "terminal.integrated.env.windows": this._configurationService.getValue("terminal.integrated.env.windows"),
        "terminal.integrated.env.osx": this._configurationService.getValue("terminal.integrated.env.osx"),
        "terminal.integrated.env.linux": this._configurationService.getValue("terminal.integrated.env.linux"),
        "terminal.integrated.cwd": this._configurationService.getValue("terminal.integrated.cwd"),
        "terminal.integrated.detectLocale": l.detectLocale
      },
      h = {
        name: e.name,
        executable: e.executable,
        args: e.args,
        cwd: e.cwd,
        env: e.env,
        useShellEnvironment: e.useShellEnvironment,
        reconnectionProperties: e.reconnectionProperties,
        type: e.type,
        isFeatureTerminal: e.isFeatureTerminal,
        tabActions: e.tabActions,
        shellIntegrationEnvironmentReporting: e.shellIntegrationEnvironmentReporting
      },
      p = this._historyService.getLastActiveWorkspaceRoot(),
      g = await this._remoteTerminalChannel.createProcess(h, u, p, o, a, n, i, r),
      f = this._instantiationService.createInstance(Qxr, g.persistentTerminalId, a, this._remoteTerminalChannel);
    return this._ptys.set(g.persistentTerminalId, f), f;
  }
  async attachToProcess(e) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot create remote terminal when there is no remote!");
    try {
      await this._remoteTerminalChannel.attachToProcess(e);
      const t = this._instantiationService.createInstance(Qxr, e, !0, this._remoteTerminalChannel);
      return this._ptys.set(e, t), t;
    } catch (t) {
      this._logService.trace(`Couldn't attach to process ${t.message}`);
    }
  }
  async attachToRevivedProcess(e) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot create remote terminal when there is no remote!");
    try {
      const t = await this._remoteTerminalChannel.getRevivedPtyNewId(this._workspaceContextService.getWorkspace().id, e);
      return t === void 0 ? void 0 : await this.attachToProcess(t);
    } catch (t) {
      this._logService.trace(`Couldn't attach to process ${t.message}`);
    }
  }
  async listProcesses() {
    return this._remoteTerminalChannel.listProcesses();
  }
  async getLatency() {
    const e = new Dk(),
      t = await this._remoteTerminalChannel.getLatency();
    return e.stop(), [{
      label: "window<->ptyhostservice<->ptyhost",
      latency: e.elapsed()
    }, ...t];
  }
  async updateProperty(e, t, n) {
    await this._remoteTerminalChannel.updateProperty(e, t, n);
  }
  async updateTitle(e, t, n) {
    await this._remoteTerminalChannel.updateTitle(e, t, n);
  }
  async updateIcon(e, t, n, i) {
    await this._remoteTerminalChannel.updateIcon(e, t, n, i);
  }
  async getDefaultSystemShell(e) {
    let t = this._defaultSystemShells.get(e);
    if (!t) {
      const n = this._remoteTerminalChannel.getDefaultSystemShell(e);
      t = n, this._defaultSystemShells.set(e, n), n.catch(() => {
        this._defaultSystemShells.get(e) === n && this._defaultSystemShells.delete(e);
      });
    }
    return (await t) || "";
  }
  async getProfiles(e, t, n) {
    return this._remoteTerminalChannel.getProfiles(e, t, n) || [];
  }
  async getEnvironment() {
    let e = this._environment;
    if (!e) {
      const t = this._remoteTerminalChannel.getEnvironment();
      e = t, this._environment = t, t.catch(() => {
        this._environment === t && (this._environment = void 0);
      });
    }
    return {
      ...(await e)
    };
  }
  async getShellEnvironment() {
    const e = this._remoteAgentService.getConnection();
    return e ? (await this._remoteAuthorityResolverService.resolveAuthority(e.remoteAuthority)).options?.extensionHostEnv : void 0;
  }
  async getWslPath(e, t) {
    return (await this._remoteAgentService.getEnvironment())?.os !== Wl.Windows ? e : this._remoteTerminalChannel.getWslPath(e, t) || e;
  }
  async setTerminalLayoutInfo(e) {
    if (!this._remoteTerminalChannel) throw new Error("Cannot call setActiveInstanceId when there is no remote");
    return this._remoteTerminalChannel.setTerminalLayoutInfo(e);
  }
  async reduceConnectionGraceTime() {
    if (!this._remoteTerminalChannel) throw new Error("Cannot reduce grace time when there is no remote");
    return this._remoteTerminalChannel.reduceConnectionGraceTime();
  }
  async getTerminalLayoutInfo() {
    if (!this._remoteTerminalChannel) throw new Error("Cannot call getActiveInstanceId when there is no remote");
    const e = this._getWorkspaceId(),
      t = this._storageService.get("terminal.integrated.bufferState", 1),
      n = this._deserializeTerminalState(t);
    if (n && n.length > 0) try {
      Vl("code/terminal/willReviveTerminalProcessesRemote"), await this._remoteTerminalChannel.reviveTerminalProcesses(e, n, Intl.DateTimeFormat().resolvedOptions().locale), Vl("code/terminal/didReviveTerminalProcessesRemote"), this._storageService.remove("terminal.integrated.bufferState", 1);
      const i = this._storageService.get("terminal.integrated.layoutInfo", 1);
      i && (Vl("code/terminal/willSetTerminalLayoutInfoRemote"), await this._remoteTerminalChannel.setTerminalLayoutInfo(JSON.parse(i)), Vl("code/terminal/didSetTerminalLayoutInfoRemote"), this._storageService.remove("terminal.integrated.layoutInfo", 1));
    } catch (i) {
      this._logService.warn("RemoteTerminalBackend#getTerminalLayoutInfo Error", i && typeof i == "object" && "message" in i ? i.message : i);
    }
    return this._remoteTerminalChannel.getTerminalLayoutInfo();
  }
  async getPerformanceMarks() {
    return this._remoteTerminalChannel.getPerformanceMarks();
  }
  installAutoReply(e, t) {
    return this._remoteTerminalChannel.installAutoReply(e, t);
  }
  uninstallAllAutoReplies() {
    return this._remoteTerminalChannel.uninstallAllAutoReplies();
  }
};
oMa = re([C(2, Jd), C(3, wt), C(4, FN), C(5, Wn), C(6, _n), C(7, F2), C(8, ei), C(9, _z), C(10, h0), C(11, qt), C(12, CS)], oMa), rg(), wB(), I(), ob(), rg();
function XTk() {
  ZTk();
}
function ZTk() {
  for (let e = 0; e < 9; e++) {
    const t = e,
      n = e + 1;
    rs.registerCommandAndKeybindingRule({
      id: `workbench.action.terminal.focusAtIndex${n}`,
      weight: 200,
      when: void 0,
      primary: 0,
      handler: i => (i.get(rP).setActiveInstanceByIndex(t), i.get(rP).showPanel(!0))
    });
  }
}
I(), Ct(), we(), d1(), Sn(), fT(), qn(), I(), Mn(), nt();
var GFm = vn("terminalHostPolicy"),
  QTk = class {
    constructor() {
      this.mouseEventsRequireAlt = !1;
    }
    getCodeFont() {}
  };
un(GFm, QTk, 1);
var aMa = class extends Ee {
  constructor(e, t) {
    super(), this._configurationService = e, this._terminalHostPolicy = t, this._onConfigChanged = this._register(new be()), this._fontMetrics = this._register(new JTk(this, this._configurationService, this._terminalHostPolicy)), this._register(It.runAndSubscribe(this._configurationService.onDidChangeConfiguration, n => {
      (!n || n.affectsConfiguration(N$e)) && this._updateConfig(n);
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
  setPanelContainer(e) {
    return this._fontMetrics.setPanelContainer(e);
  }
  configFontIsMonospace() {
    return this._fontMetrics.configFontIsMonospace();
  }
  getFont(e, t, n) {
    return this._fontMetrics.getFont(e, t, n);
  }
  shouldSkipTerminalCommand(e) {
    return this._getSkipTerminalCommandIds().has(e);
  }
  _updateConfig(e) {
    const t = {
      ...this._configurationService.getValue(N$e)
    };
    t.fontWeight = this._normalizeFontWeight(t.fontWeight, LXh), t.fontWeightBold = this._normalizeFontWeight(t.fontWeightBold, NXh), this._config = t, e?.affectsConfiguration("terminal.integrated.commandsToSkipShell") && (this._skipTerminalCommandIds = void 0), this._onConfigChanged.fire();
  }
  _getSkipTerminalCommandIds() {
    if (this._skipTerminalCommandIds === void 0) {
      const e = this._config.commandsToSkipShell ?? [],
        t = e.filter(n => n[0] === "-").map(n => n.slice(1));
      this._skipTerminalCommandIds = new Set(lBo.filter(n => !t.includes(n)).concat(e));
    }
    return this._skipTerminalCommandIds;
  }
  _setSkipTerminalCommands(e) {
    this._skipTerminalCommandIds = new Set(e);
  }
  _normalizeFontWeight(e, t) {
    return e === "normal" || e === "bold" ? e : cMa(e, War, Gar, t);
  }
};
aMa = re([C(0, qt), C(1, GFm)], aMa);
var JTk = class extends Ee {
  constructor(e, t, n) {
    super(), this._terminalConfigurationService = e, this._configurationService = t, this._terminalHostPolicy = n, this.linuxDistro = 1, this._register(en(() => this._charMeasureElement?.remove()));
  }
  setPanelContainer(e) {
    this._panelContainer = e;
  }
  configFontIsMonospace() {
    const t = this._terminalConfigurationService.config.fontFamily || this._terminalHostPolicy.getCodeFont()?.fontFamily || this._configurationService.getValue("editor")?.fontFamily || _A.fontFamily || "monospace",
      n = this._getBoundingRectFor("i", t, 15),
      i = this._getBoundingRectFor("w", t, 15);
    return !n || !i || !n.width || !i.width ? !0 : n.width === i.width;
  }
  getFont(e, t, n) {
    const i = this._configurationService.getValue("editor"),
      r = this._terminalHostPolicy.getCodeFont();
    let s = this._terminalConfigurationService.config.fontFamily || r?.fontFamily || i?.fontFamily || _A.fontFamily || "monospace",
      o = cMa(this._terminalConfigurationService.config.fontSize, 6, 100, _A.fontSize);
    if (r?.fontSizePx !== void 0) {
      const u = r.fontSizePx;
      o = Math.max(6, Math.min(100, Number.isFinite(u) ? u : _A.fontSize));
    }
    const a = r?.fontSizePx !== void 0;
    !this._terminalConfigurationService.config.fontFamily && r?.fontFamily === void 0 && (this.linuxDistro === 2 && (s = "'DejaVu Sans Mono'"), this.linuxDistro === 3 && (s = "'Ubuntu Mono'", a || (o = cMa(o + 2, 6, 100, _A.fontSize)))), s += ", monospace", Di && (s += ", AppleBraille");
    const c = this._terminalConfigurationService.config.letterSpacing ? Math.max(Math.floor(this._terminalConfigurationService.config.letterSpacing), PXh) : oBo,
      l = this._terminalConfigurationService.config.lineHeight ? Math.max(this._terminalConfigurationService.config.lineHeight, 1) : aBo;
    if (n) return {
      fontFamily: s,
      fontSize: o,
      letterSpacing: c,
      lineHeight: l
    };
    if (t?._renderService?._renderer.value) {
      const u = t._renderService.dimensions.css.cell;
      if (u?.width && u?.height) return {
        fontFamily: s,
        fontSize: o,
        letterSpacing: c,
        lineHeight: l,
        charHeight: u.height / l,
        charWidth: u.width - Math.round(c) / e.devicePixelRatio
      };
    }
    return this._measureFont(e, s, o, c, l);
  }
  _createCharMeasureElementIfNecessary() {
    if (!this._panelContainer) throw new Error("Cannot measure element when terminal is not attached");
    return (!this._charMeasureElement || !this._charMeasureElement.parentElement) && (this._charMeasureElement = document.createElement("div"), this._panelContainer.appendChild(this._charMeasureElement)), this._charMeasureElement;
  }
  _getBoundingRectFor(e, t, n) {
    let i;
    try {
      i = this._createCharMeasureElementIfNecessary();
    } catch {
      return;
    }
    const r = i.style;
    r.display = "inline-block", r.fontFamily = t, r.fontSize = n + "px", r.lineHeight = "normal", i.innerText = e;
    const s = i.getBoundingClientRect();
    return r.display = "none", s;
  }
  _measureFont(e, t, n, i, r) {
    const s = this._getBoundingRectFor("X", t, n);
    if (this._lastFontMeasurement && (!s || !s.width || !s.height)) return this._lastFontMeasurement;
    if (this._lastFontMeasurement = {
      fontFamily: t,
      fontSize: n,
      letterSpacing: i,
      lineHeight: r,
      charWidth: 0,
      charHeight: 0
    }, s && s.width && s.height) if (this._lastFontMeasurement.charHeight = Math.ceil(s.height), this._terminalConfigurationService.config.gpuAcceleration === "off") this._lastFontMeasurement.charWidth = s.width;else {
      const c = (Math.floor(s.width * e.devicePixelRatio) + Math.round(i)) / e.devicePixelRatio;
      this._lastFontMeasurement.charWidth = c - Math.round(i) / e.devicePixelRatio;
    }
    return this._lastFontMeasurement;
  }
};
function cMa(e, t, n, i) {
  let r = parseInt(e, 10);
  return isNaN(r) ? i : (typeof t == "number" && (r = Math.max(t, r)), typeof n == "number" && (r = Math.min(n, r)), r);
}
I(), Jt(), ni(), dn(), ka(), nt(), Vn(), us(), BA(), rg(), I(), zo(), Si(), hi(), ut(), ni(), dn(), Tw(), Id(), fT(), jI(), Mpe(), $i();
function eEk() {
  Fn.appendMenuItems([{
    id: Le.MenubarTerminalMenu,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.new",
        title: k(10315, null)
      },
      order: 1
    }
  }, {
    id: Le.MenubarTerminalMenu,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.split",
        title: k(10316, null),
        precondition: he.has("terminalIsOpen")
      },
      order: 2,
      when: Or.processSupported
    }
  }, {
    id: Le.MenubarTerminalMenu,
    item: {
      group: "3_run",
      command: {
        id: "workbench.action.terminal.runActiveFile",
        title: k(10317, null)
      },
      order: 3,
      when: Or.processSupported
    }
  }, {
    id: Le.MenubarTerminalMenu,
    item: {
      group: "3_run",
      command: {
        id: "workbench.action.terminal.runSelectedText",
        title: k(10318, null)
      },
      order: 4,
      when: Or.processSupported
    }
  }]), Fn.appendMenuItems([{
    id: Le.TerminalInstanceContext,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.split",
        title: Bm.split.value
      }
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: Bm.new
      },
      group: "1_create"
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.killViewOrEditor",
        title: Bm.kill.value
      },
      group: "7_kill"
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelection",
        title: k(10319, null)
      },
      group: "3_edit",
      order: 1
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelectionAsHtml",
        title: k(10320, null)
      },
      group: "3_edit",
      order: 2
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.paste",
        title: k(10321, null)
      },
      group: "3_edit",
      order: 3
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.clear",
        title: k(10322, null)
      },
      group: "5_clear"
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.sizeToContentWidth",
        title: Bm.toggleSizeToContentWidth
      },
      group: "9_config"
    }
  }, {
    id: Le.TerminalInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.selectAll",
        title: k(10323, null)
      },
      group: "3_edit",
      order: 3
    }
  }]), Fn.appendMenuItems([{
    id: Le.TerminalEditorInstanceContext,
    item: {
      group: "1_create",
      command: {
        id: "workbench.action.terminal.split",
        title: Bm.split.value
      }
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: Bm.new
      },
      group: "1_create"
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.killEditor",
        title: Bm.kill.value
      },
      group: "7_kill"
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelection",
        title: k(10324, null)
      },
      group: "3_edit",
      order: 1
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.copySelectionAsHtml",
        title: k(10325, null)
      },
      group: "3_edit",
      order: 2
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.paste",
        title: k(10326, null)
      },
      group: "3_edit",
      order: 3
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.clear",
        title: k(10327, null)
      },
      group: "5_clear"
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.selectAll",
        title: k(10328, null)
      },
      group: "3_edit",
      order: 3
    }
  }, {
    id: Le.TerminalEditorInstanceContext,
    item: {
      command: {
        id: "workbench.action.terminal.sizeToContentWidth",
        title: Bm.toggleSizeToContentWidth
      },
      group: "9_config"
    }
  }]), Fn.appendMenuItems([{
    id: Le.TerminalTabEmptyAreaContext,
    item: {
      command: {
        id: "workbench.action.terminal.newWithProfile",
        title: k(10329, null)
      },
      group: "1_create"
    }
  }, {
    id: Le.TerminalTabEmptyAreaContext,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: Bm.new
      },
      group: "1_create"
    }
  }]), Fn.appendMenuItems([{
    id: Le.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.terminal.selectDefaultShell",
        title: De(10345, "Select Default Profile")
      },
      group: "3_configure"
    }
  }, {
    id: Le.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.terminal.openSettings",
        title: k(10330, null)
      },
      group: "3_configure"
    }
  }, {
    id: Le.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.tasks.runTask",
        title: k(10331, null)
      },
      when: Q2,
      group: "4_tasks",
      order: 1
    }
  }, {
    id: Le.TerminalNewDropdownContext,
    item: {
      command: {
        id: "workbench.action.tasks.configureTaskRunner",
        title: k(10332, null)
      },
      when: Q2,
      group: "4_tasks",
      order: 2
    }
  }]), Fn.appendMenuItems([{
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.switchTerminal",
        title: De(10346, "Switch Terminal")
      },
      group: "navigation",
      order: 0,
      when: he.and(he.equals("view", O1), he.not("config.terminal.integrated.tabs.enabled"))
    }
  }, {
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.focus",
        title: Bm.focus
      },
      alt: {
        id: "workbench.action.terminal.split",
        title: Bm.split.value,
        icon: Oe.splitHorizontal
      },
      group: "navigation",
      order: 0,
      when: he.and(he.equals("view", O1), he.has("config.terminal.integrated.tabs.enabled"), he.or(he.and(he.equals("config.terminal.integrated.tabs.showActiveTerminal", "singleTerminal"), he.equals("terminalGroupCount", 1)), he.and(he.equals("config.terminal.integrated.tabs.showActiveTerminal", "singleTerminalOrNarrow"), he.or(he.equals("terminalGroupCount", 1), he.has("isTerminalTabsNarrow"))), he.and(he.equals("config.terminal.integrated.tabs.showActiveTerminal", "singleGroup"), he.equals("terminalGroupCount", 1)), he.equals("config.terminal.integrated.tabs.showActiveTerminal", "always")))
    }
  }, {
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.split",
        title: Bm.split,
        icon: Oe.splitHorizontal
      },
      group: "navigation",
      order: 2,
      when: Or.shouldShowViewInlineActions
    }
  }, {
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.kill",
        title: Bm.kill,
        icon: Oe.trash
      },
      group: "navigation",
      order: 3,
      when: Or.shouldShowViewInlineActions
    }
  }, {
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.new",
        title: Bm.new,
        icon: Oe.plus
      },
      alt: {
        id: "workbench.action.terminal.split",
        title: Bm.split.value,
        icon: Oe.splitHorizontal
      },
      group: "navigation",
      order: 1,
      when: he.and(he.equals("view", O1), he.or(Or.webExtensionContributedProfile, Or.processSupported))
    }
  }, {
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.clear",
        title: k(10333, null),
        icon: Oe.clearAll
      },
      group: "navigation",
      order: 6,
      when: he.equals("view", O1),
      isHiddenByDefault: !0
    }
  }, {
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.runActiveFile",
        title: k(10334, null),
        icon: Oe.run
      },
      group: "navigation",
      order: 7,
      when: he.equals("view", O1),
      isHiddenByDefault: !0
    }
  }, {
    id: Le.ViewTitle,
    item: {
      command: {
        id: "workbench.action.terminal.runSelectedText",
        title: k(10335, null),
        icon: Oe.selection
      },
      group: "navigation",
      order: 8,
      when: he.equals("view", O1),
      isHiddenByDefault: !0
    }
  }]), Fn.appendMenuItems([{
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.splitActiveTab",
        title: Bm.split.value
      },
      group: "1_create",
      order: 1
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.moveToEditor",
        title: Bm.moveToEditor.value
      },
      group: "1_create",
      order: 2
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.moveIntoNewWindow",
        title: Bm.moveIntoNewWindow.value
      },
      group: "1_create",
      order: 2
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.renameActiveTab",
        title: k(10336, null)
      },
      group: "3_edit"
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.changeIconActiveTab",
        title: k(10337, null)
      },
      group: "3_edit"
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.changeColorActiveTab",
        title: k(10338, null)
      },
      group: "3_edit"
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.sizeToContentWidth",
        title: Bm.toggleSizeToContentWidth
      },
      group: "3_edit"
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.joinActiveTab",
        title: k(10339, null)
      },
      when: Or.tabsSingularSelection.toNegated(),
      group: "9_config"
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.unsplit",
        title: Bm.unsplit.value
      },
      when: he.and(Or.tabsSingularSelection, Or.splitTerminalTabFocused),
      group: "9_config"
    }
  }, {
    id: Le.TerminalTabContext,
    item: {
      command: {
        id: "workbench.action.terminal.killActiveTab",
        title: Bm.kill.value
      },
      group: "7_kill"
    }
  }]), Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.moveToTerminalPanel",
      title: Bm.moveToTerminalPanel
    },
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal),
    group: "2_files"
  }), Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.rename",
      title: Bm.rename
    },
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal),
    group: "2_files"
  }), Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.changeColor",
      title: Bm.changeColor
    },
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal),
    group: "2_files"
  }), Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.changeIcon",
      title: Bm.changeIcon
    },
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal),
    group: "2_files"
  }), Fn.appendMenuItem(Le.EditorTitleContext, {
    command: {
      id: "workbench.action.terminal.sizeToContentWidth",
      title: Bm.toggleSizeToContentWidth
    },
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal),
    group: "2_files"
  }), Fn.appendMenuItem(Le.EditorTitle, {
    command: {
      id: "workbench.action.createTerminalEditorSameGroup",
      title: Bm.new,
      icon: Oe.plus
    },
    alt: {
      id: "workbench.action.terminal.split",
      title: Bm.split.value,
      icon: Oe.splitHorizontal
    },
    group: "navigation",
    order: 0,
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal)
  });
}
function Jxr(e, t, n, i, r, s, o) {
  let a = [],
    c = [];
  t = t.filter(f => !f.isAutoDetected);
  const l = e === Mf.Editor || typeof e == "object" && "viewColumn" in e && e.viewColumn === f1 ? {
    viewColumn: cb
  } : {
    splitActiveTerminal: !0
  };
  for (const f of t) {
    const v = f.profileName === n,
      b = {
        config: f,
        location: e
      },
      y = {
        config: f,
        location: l
      },
      w = f.profileName.replace(/[\n\r\t]/g, "");
    a.push(o.add(new dr("workbench.action.terminal.newWithProfile", v ? k(10340, null, w) : w, void 0, !0, async () => {
      const E = await r.createTerminal(b);
      r.setActiveInstance(E), await r.focusActiveInstance();
    }))), c.push(o.add(new dr("workbench.action.terminal.split", v ? k(10341, null, w) : w, void 0, !0, async () => {
      const E = await r.createTerminal(y);
      r.setActiveInstance(E), await r.focusActiveInstance();
    })));
  }
  for (const f of i) {
    const b = f.title === n ? k(10342, null, f.title.replace(/[\n\r\t]/g, "")) : f.title.replace(/[\n\r\t]/g, "");
    a.push(o.add(new dr("contributed", b, void 0, !0, () => r.createTerminal({
      config: {
        extensionIdentifier: f.extensionIdentifier,
        id: f.id,
        title: b
      },
      location: e
    })))), c.push(o.add(new dr("contributed-split", b, void 0, !0, () => r.createTerminal({
      config: {
        extensionIdentifier: f.extensionIdentifier,
        id: f.id,
        title: b
      },
      location: l
    }))));
  }
  const u = a.find(f => f.label.endsWith("(Default)"));
  u && (a = a.filter(f => f !== u).sort((f, v) => f.label.localeCompare(v.label)), a.unshift(u)), a.length > 0 && (a.push(new oN("split.profile", k(10343, null), c)), a.push(new Jc()));
  const h = s.getActions();
  a.push(...Jc.join(...h.map(f => f[1])));
  const p = c.find(f => f.label.endsWith("(Default)"));
  return p && (c = c.filter(f => f !== p).sort((f, v) => f.label.localeCompare(v.label)), c.unshift(p)), {
    dropdownAction: o.add(new dr("refresh profiles", k(10344, null), "codicon-chevron-down", !0)),
    dropdownMenuActions: a,
    className: `terminal-tab-actions-${r.resolveLocation(e)}`
  };
}
fT(), BEt(), $i(), ep(), we(), Tw();