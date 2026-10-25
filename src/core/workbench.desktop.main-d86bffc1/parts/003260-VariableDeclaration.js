var Q9a = class extends Ee {
  constructor(e, t, n, i) {
    super();
    const r = e.getConnection();
    if (!r) return;
    const s = t.getChannel(X9a),
      o = a => i.warn(`[AgentHostUpdater] the remote does not get this client's agent host updates: ${Wm(a)}`);
    s.call("source").then(a => {
      if (a === void 0 || this._store.isDisposed) return;
      r.registerChannel(X9a, {
        listen(l, u) {
          throw new Error(`Invalid listen: ${u}`);
        },
        async call(l, u, h, p) {
          switch (u) {
            case "fetch":
              return s.call(u, h, p);
            case "outcome":
              n.incrementMainMetric("agent_host.updater.outcome", {
                ...h,
                remote: "true"
              });
              return;
            case "retry":
              n.incrementMainMetric("agent_host.updater.retry", {
                ...h,
                remote: "true"
              });
              return;
            case "signature":
              n.incrementMainMetric("agent_host.updater.signature", {
                ...h,
                remote: "true"
              });
              return;
            case "heartbeat":
              n.incrementMainMetric("agent_host.updater.heartbeat", {
                ...h,
                remote: "true"
              });
              return;
            case "sidecar":
              n.incrementMainMetric("agent_host.updater.sidecar", {
                ...h,
                remote: "true"
              });
              return;
            case "applyDelay":
              {
                const [g, f] = h;
                n.distributionMainMetric("agent_host.updater.apply_delay_ms", g, {
                  ...f,
                  remote: "true"
                });
                return;
              }
            case "stage":
              {
                const [g, f] = h;
                n.distributionMainMetric("agent_host.updater.stage_ms", g, {
                  ...f,
                  remote: "true"
                });
                return;
              }
          }
          throw new Error(`Invalid call: ${u}`);
        }
      });
      const c = () => {
        r.withChannel(X9a, l => l.call("follow", a)).catch(o);
      };
      this._register(r.onDidStateChange(l => {
        l.type === 4 && c();
      })), c();
    }, o);
  }
};
Q9a = re([C(0, Jd), C(1, zje), C(2, Vae), C(3, Gn)], Q9a), ls(void 0, Q9a, ds.AfterRestored), ls(Z9a.ID, Z9a, ds.AfterRestored), ls(sni.ID, sni, ds.AfterRestored), ls(oni.ID, oni, ds.AfterRestored), Ho && ls(dke.ID, dke, ds.BlockRestore), ls(Llt.ID, Llt, ds.BlockRestore), I(), Ct(), we(), ro(), x0t(), ms(), I(), Ct(), we();
function Juw(e, t, n) {
  const i = new We(),
    r = i.add(new on());
  return i.add(e.onDidSuspendOS(() => {
    r.clear(), n.suspended();
  })), i.add(e.onDidResumeOS(() => {
    if (t.isOnline()) {
      r.clear(), n.resumed();
      return;
    }
    n.suspended(), r.value = It.once(t.onDidComeOnline)(() => {
      r.clear(), n.resumed();
    });
  })), i;
}
var ani = class extends Ee {
  constructor(e) {
    super(), this._register(Juw(e, {
      isOnline: () => rn.navigator.onLine,
      onDidComeOnline: It.fromDOMEventEmitter(rn, "online")
    }, {
      suspended: () => $G.notifySystemSuspended(),
      resumed: () => $G.notifySystemResumed()
    }));
  }
};
ani.ID = "workbench.contrib.remoteSystemPower", ani = re([C(0, yd)], ani), ls(ani.ID, ani, ds.WindowEventually, {
  skipIdleQueue: !0
}), I(), Mn(), pr(), Tw(), ms(), fT(), I(), Qt(), Wi(), I(), hi(), ut(), tf(), OR(), wB(), L8();
var GVm = !1;
function edw() {
  GVm || (GVm = !0, Yg({
    id: "workbench.action.terminal.newLocal",
    title: De(10650, "Create New Integrated Terminal (Local)"),
    run: async (e, t) => {
      const n = t.get(h0),
        i = t.get(F2),
        r = t.get(cse);
      let s;
      try {
        const a = n.getLastActiveWorkspaceRoot(ft.vscodeRemote);
        if (a) {
          const c = await i.getCanonicalURI(a);
          c.scheme === ft.file && (s = c);
        }
      } catch {}
      s || (s = r.userHome);
      const o = await e.service.createTerminal({
        cwd: s
      });
      return o ? (e.service.setActiveInstance(o), e.groupService.showPanel(!0)) : Promise.resolve(void 0);
    }
  }));
}
Mp(), we(), rg(), Jt();
var yDr = new Set(),
  jVm = !1;
function tdw() {
  jVm || (jVm = !0, $h.on("vscode:openFiles", (e, t) => {
    for (const n of yDr) if (yDr.size === 1 || n.terminalService.activeInstance?.hasFocus) {
      n.handleOpenFilesRequest(t);
      return;
    }
  }));
}
var J9a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._fileService = e, this._terminalService = t;
    const r = {
      terminalService: t,
      handleOpenFilesRequest: o => {
        this._onOpenFileRequest(o);
      }
    };
    yDr.add(r), this._register(en(() => yDr.delete(r))), tdw(), this._register(i.onDidResumeOS(() => this._onOsResume())), this._terminalService.setNativeDelegate({
      getWindowCount: () => i.getWindowCount()
    });
    const s = n.getConnection();
    s && s.remoteAuthority && edw();
  }
  _onOsResume() {
    for (const e of this._terminalService.instances) e.xterm?.forceRedraw();
  }
  async _onOpenFileRequest(e) {
    if (e.termProgram === "vscode" && e.filesToWait) {
      const t = Ae.revive(e.filesToWait.waitMarkerFileUri);
      await this._whenFileDeleted(t), this._terminalService.activeInstance?.focus();
    }
  }
  _whenFileDeleted(e) {
    return new Promise(t => {
      let n = !1;
      const i = pMe(ua(), async () => {
        if (!n) {
          n = !0;
          const r = await this._fileService.exists(e);
          n = !1, r || (i.dispose(), t(void 0));
        }
      }, 1e3);
    });
  }
};
J9a = re([C(0, Mi), C(1, Af), C(2, Jd), C(3, yd)], J9a), I(), ii(), Sn(), Tw(), di(), rg(), I(), hi(), qn(), ga(), Si(), hh(), dw(), Ar(), Qt(), bu(), vur(), we();
var VVm = "Generated",
  qVm = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this._context = e, this._configurationService = t, this._configurationResolverService = n, this._historyService = i, this._logService = r, this._terminalProfileService = s, this._workspaceContextService = o, this._remoteAgentService = a, this._iconRegistry = u0e(), this._remoteAgentService.getConnection() ? this._remoteAgentService.getEnvironment().then(c => this._primaryBackendOs = c?.os || dp) : this._primaryBackendOs = dp, this._register(this._configurationService.onDidChangeConfiguration(c => {
        (c.affectsConfiguration("terminal.integrated.defaultProfile.windows") || c.affectsConfiguration("terminal.integrated.defaultProfile.osx") || c.affectsConfiguration("terminal.integrated.defaultProfile.linux")) && this._refreshDefaultProfileName();
      })), this._register(this._terminalProfileService.onDidChangeAvailableProfiles(() => this._refreshDefaultProfileName()));
    }
    get defaultProfileName() {
      return this._defaultProfileName;
    }
    async _refreshDefaultProfileName() {
      this._primaryBackendOs && (this._defaultProfileName = (await this.getDefaultProfile({
        remoteAuthority: this._remoteAgentService.getConnection()?.remoteAuthority,
        os: this._primaryBackendOs
      }))?.profileName);
    }
    resolveIcon(e, t) {
      if (e.icon) {
        e.icon = this._getCustomIcon(e.icon) || this.getDefaultIcon();
        return;
      }
      if (e.customPtyImplementation) {
        e.icon = this.getDefaultIcon();
        return;
      }
      if (e.executable) return;
      const n = this._getUnresolvedRealDefaultProfile(t);
      n && (e.icon = n.icon), e.icon || (e.icon = this.getDefaultIcon());
    }
    getDefaultIcon(e) {
      return this._iconRegistry.getIcon(this._configurationService.getValue("terminal.integrated.tabs.defaultIcon", {
        resource: e
      })) || Oe.terminal;
    }
    async resolveShellLaunchConfig(e, t) {
      let n;
      e.executable ? n = await this._resolveProfile({
        path: e.executable,
        args: e.args,
        profileName: VVm,
        isDefault: !1
      }, t) : n = await this.getDefaultProfile(t), e.executable = n.path, e.args = n.args, n.env && (e.env ? e.env = {
        ...e.env,
        ...n.env
      } : e.env = n.env);
      const i = e === void 0 || typeof e.cwd == "string" ? void 0 : e.cwd;
      e.icon = this._getCustomIcon(e.icon) || this._getCustomIcon(n.icon) || this.getDefaultIcon(i), n.overrideName && (e.name = n.profileName), e.color = e.color || n.color || this._configurationService.getValue("terminal.integrated.tabs.defaultColor", {
        resource: i
      }), e.useShellEnvironment === void 0 && (e.useShellEnvironment = this._configurationService.getValue("terminal.integrated.inheritEnv"));
    }
    async getDefaultShell(e) {
      return (await this.getDefaultProfile(e)).path;
    }
    async getDefaultShellArgs(e) {
      return (await this.getDefaultProfile(e)).args || [];
    }
    async getDefaultProfile(e) {
      return this._resolveProfile(await this._getUnresolvedDefaultProfile(e), e);
    }
    getEnvironment(e) {
      return this._context.getEnvironment(e);
    }
    _getCustomIcon(e) {
      if (e) {
        if (typeof e == "string") return Ft.fromId(e);
        if (Ft.isThemeIcon(e)) return e;
        if (Ae.isUri(e) || rHe(e)) return Ae.revive(e);
        if (typeof e == "object" && "light" in e && "dark" in e) {
          const t = e;
          if ((Ae.isUri(t.light) || rHe(t.light)) && (Ae.isUri(t.dark) || rHe(t.dark))) return {
            light: Ae.revive(t.light),
            dark: Ae.revive(t.dark)
          };
        }
      }
    }
    async _getUnresolvedDefaultProfile(e) {
      if (e.allowAutomationShell) {
        const n = this._getUnresolvedAutomationShellProfile(e);
        if (n) return n;
      }
      await this._terminalProfileService.profilesReady;
      const t = this._getUnresolvedRealDefaultProfile(e.os);
      return t ? this._setIconForAutomation(e, t) : this._setIconForAutomation(e, await this._getUnresolvedFallbackDefaultProfile(e));
    }
    _setIconForAutomation(e, t) {
      if (e.allowAutomationShell) {
        const n = lu(t);
        return n.icon = Oe.tools, n;
      }
      return t;
    }
    _getUnresolvedRealDefaultProfile(e) {
      return this._terminalProfileService.getDefaultProfile(e);
    }
    async _getUnresolvedFallbackDefaultProfile(e) {
      const t = await this._context.getDefaultSystemShell(e.remoteAuthority, e.os);
      if (e.os === dp) {
        let r = this._terminalProfileService.availableProfiles.find(s => Zmt(s.path).name === Zmt(t).name);
        if (r) return e.allowAutomationShell && (r = lu(r), r.icon = Oe.tools), r;
      }
      let n;
      e.os === Wl.Macintosh && Zmt(t).name.match(/(zsh|bash)/) ? n = ["--login"] : n = [];
      const i = this._guessProfileIcon(t);
      return {
        profileName: VVm,
        path: t,
        args: n,
        icon: i,
        isDefault: !1
      };
    }
    _getUnresolvedAutomationShellProfile(e) {
      const t = this._configurationService.getValue(`terminal.integrated.automationProfile.${this._getOsKey(e.os)}`);
      if (this._isValidAutomationProfile(t, e.os)) return t.icon = this._getCustomIcon(t.icon) || Oe.tools, t;
    }
    async _resolveProfile(e, t) {
      const n = await this._context.getEnvironment(t.remoteAuthority);
      if (t.os === Wl.Windows) {
        const s = !!n.hasOwnProperty("PROCESSOR_ARCHITEW6432"),
          o = n.windir;
        if (!s && o) {
          const a = Lw(o, "Sysnative").replace(/\//g, "\\").toLowerCase();
          e.path && e.path.toLowerCase().indexOf(a) === 0 && (e.path = Lw(o, "System32", e.path.substr(a.length + 1)));
        }
        e.path && (e.path = e.path.replace(/\//g, "\\"));
      }
      const i = this._historyService.getLastActiveWorkspaceRoot(t.remoteAuthority ? ft.vscodeRemote : ft.file),
        r = i ? this._workspaceContextService.getWorkspaceFolder(i) ?? void 0 : void 0;
      return e.path = await this._resolveVariables(e.path, n, r), e.args && (typeof e.args == "string" ? e.args = await this._resolveVariables(e.args, n, r) : e.args = await Promise.all(e.args.map(s => this._resolveVariables(s, n, r)))), e;
    }
    async _resolveVariables(e, t, n) {
      try {
        e = await this._configurationResolverService.resolveWithEnvironment(t, n, e);
      } catch (i) {
        this._logService.error("Could not resolve shell", i);
      }
      return e;
    }
    _getOsKey(e) {
      switch (e) {
        case Wl.Linux:
          return "linux";
        case Wl.Macintosh:
          return "osx";
        case Wl.Windows:
          return "windows";
      }
    }
    _guessProfileIcon(e) {
      switch (Zmt(e).name) {
        case "bash":
          return Oe.terminalBash;
        case "pwsh":
        case "powershell":
          return Oe.terminalPowershell;
        case "tmux":
          return Oe.terminalTmux;
        case "cmd":
          return Oe.terminalCmd;
        default:
          return;
      }
    }
    _isValidAutomationProfile(e, t) {
      return e == null || typeof e != "object" ? !1 : "path" in e && typeof e.path == "string";
    }
  };
re([FU(200)], qVm.prototype, "_refreshDefaultProfileName", null), fT(), tj(), L8(), Mp();
var e6a = class extends qVm {
  constructor(e, t, n, i, r, s, o, a) {
    super({
      getDefaultSystemShell: async (c, l) => {
        const u = await a.getBackend(c);
        if (!u) throw new $T(`Cannot get default system shell when there is no backend for remote authority '${c}'`);
        return u.getDefaultSystemShell(l);
      },
      getEnvironment: async c => {
        const l = await a.getBackend(c);
        if (!l) throw new $T(`Cannot get environment when there is no backend for remote authority '${c}'`);
        return l.getEnvironment();
      }
    }, t, e, n, i, s, r, o);
  }
};
e6a = re([C(0, _z), C(1, qt), C(2, h0), C(3, FN), C(4, ei), C(5, Cye), C(6, Jd), C(7, dz)], e6a), I(), Ct(), qn(), Sn(), nt(), xu(), pr(), Vn(), Tw(), di(), rg(), fT(), I();
var zVm = class extends WFm {
  constructor(e, t, n) {
    super(e, t), this._proxy = n;
  }
  start() {
    return this._proxy.start(this.id);
  }
  detach(e) {
    return this._proxy.detachFromProcess(this.id, e);
  }
  shutdown(e) {
    this._proxy.shutdown(this.id, e);
  }
  async processBinary(e) {
    if (!this._inReplay) return this._proxy.processBinary(this.id, e);
  }
  input(e) {
    this._inReplay || this._proxy.input(this.id, e);
  }
  sendSignal(e) {
    this._inReplay || this._proxy.sendSignal(this.id, e);
  }
  resize(e, t) {
    this._inReplay || this._lastDimensions.cols === e && this._lastDimensions.rows === t || (this._lastDimensions.cols = e, this._lastDimensions.rows = t, this._proxy.resize(this.id, e, t));
  }
  async clearBuffer() {
    this._proxy.clearBuffer?.(this.id);
  }
  freePortKillProcess(e) {
    if (!this._proxy.freePortKillProcess) throw new Error("freePortKillProcess does not exist on the local pty service");
    return this._proxy.freePortKillProcess(e);
  }
  async refreshProperty(e) {
    return this._proxy.refreshProperty(this.id, e);
  }
  async updateProperty(e, t) {
    return this._proxy.updateProperty(this.id, e, t);
  }
  acknowledgeDataEvent(e) {
    this._inReplay || this._proxy.acknowledgeDataEvent(this.id, e);
  }
  setUnicodeVersion(e) {
    return this._proxy.setUnicodeVersion(this.id, e);
  }
  handleOrphanQuestion() {
    this._proxy.orphanQuestionReply(this.id);
  }
};
tj(), OTt(), L8(), vdr(), Xa(), z8n(), NR(), Sx(), Nd(), Ihr(), gn(), M1(), dw(), sR(), Mp(), V8n(), we(), rEk(e => e.createInstance(ban));
var cni = class extends Ee {
  constructor(e, t) {
    super();
    const n = e.createInstance(ban);
    this._register(yn.as(grt.Backend).registerTerminalBackend(n)), t.didRegisterBackend(n);
  }
};
cni.ID = "workbench.contrib.localTerminalBackend", cni = re([C(0, wt), C(1, dz)], cni);
var ban = class extends HFm {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super(i, n, g, a, v, e), this._lifecycleService = t, this._localPtyService = i, this._labelService = r, this._shellEnvironmentService = s, this._storageService = o, this._configurationResolverService = a, this._configurationService = c, this._productService = l, this._historyService = u, this._terminalProfileResolverService = h, this._environmentVariableService = p, this._nativeHostService = f, this._remoteAgentService = b, this.remoteAuthority = void 0, this._ptys = new Map(), this._directProxyDisposables = this._register(new on()), this._whenReady = new $p(), this._onDidRequestDetach = this._register(new be()), this.onDidRequestDetach = this._onDidRequestDetach.event, this._register(this._lifecycleService.onDidShutdown(() => this.dispose())), this._register(this.onPtyHostRestart(() => {
      this._directProxy = void 0, this._directProxyClientEventually = void 0, this._connectToDirectProxy();
    })), this._lifecycleService instanceof hne && this._register(this._lifecycleService.registerProcessParticipant({
      id: "terminal-pty-sessions",
      order: 2,
      start: () => {},
      stop: (y, w) => {
        if (!(this._configurationService.getValue("terminal.integrated.enablePersistentSessions") && (y === 3 || w === "no-refs"))) return this._proxy.shutdownAllForWorkspace(this._getWorkspaceId());
      }
    }));
  }
  get _proxy() {
    return this._directProxy || this._localPtyService;
  }
  get whenReady() {
    return this._whenReady.p;
  }
  setReady() {
    this._whenReady.complete();
  }
  async _connectToDirectProxy() {
    if (this._directProxyClientEventually) {
      await this._directProxyClientEventually.p;
      return;
    }
    this._logService.debug("Starting pty host");
    const e = new $p();
    this._directProxyClientEventually = e;
    const t = Nx.toService(sZi(this._directProxyClientEventually.p.then(n => n.getChannel(Oar.PtyHostWindow))));
    this._directProxy = t, this._directProxyDisposables.clear(), this._remoteAgentService.getConnection()?.remoteAuthority || (await this._lifecycleService.when(3)), Vl("code/terminal/willConnectPtyHost"), this._logService.trace("Renderer->PtyHost#connect: before acquirePort"), o3e("vscode:createPtyHostMessageChannel", "vscode:createPtyHostMessageChannelResult").then(n => {
      Vl("code/terminal/didConnectPtyHost"), this._logService.trace("Renderer->PtyHost#connect: connection established");
      const i = new We();
      this._directProxyDisposables.value = i;
      const r = i.add(new ADt(n, `window:${this._nativeHostService.windowId}`));
      e.complete(r), this._onPtyHostConnected.fire(), i.add(t.onProcessData(s => this._ptys.get(s.id)?.handleData(s.event))), i.add(t.onDidChangeProperty(s => this._ptys.get(s.id)?.handleDidChangeProperty(s.property))), i.add(t.onProcessExit(s => {
        const o = this._ptys.get(s.id);
        o && (o.handleExit(s.event), this._ptys.delete(s.id));
      })), i.add(t.onProcessReady(s => this._ptys.get(s.id)?.handleReady(s.event))), i.add(t.onProcessReplay(s => this._ptys.get(s.id)?.handleReplay(s.event))), i.add(t.onProcessOrphanQuestion(s => this._ptys.get(s.id)?.handleOrphanQuestion())), i.add(t.onDidRequestDetach(s => this._onDidRequestDetach.fire(s))), this.getEnvironment();
    });
  }
  async requestDetachInstance(e, t) {
    return this._proxy.requestDetachInstance(e, t);
  }
  async acceptDetachInstanceReply(e, t) {
    if (!t) {
      this._logService.warn("Cannot attach to feature terminals, custom pty terminals, or those without a persistentProcessId");
      return;
    }
    return this._proxy.acceptDetachInstanceReply(e, t);
  }
  async persistTerminalState() {
    const e = Array.from(this._ptys.keys()),
      t = await this._proxy.serializeTerminalState(e);
    this._storageService.store("terminal.integrated.bufferState", t, 1, 1);
  }
  async updateTitle(e, t, n) {
    await this._proxy.updateTitle(e, t, n);
  }
  async updateIcon(e, t, n, i) {
    await this._proxy.updateIcon(e, t, n, i);
  }
  async updateProperty(e, t, n) {
    return this._proxy.updateProperty(e, t, n);
  }
  async createProcess(e, t, n, i, r, s, o, a) {
    await this._connectToDirectProxy();
    const c = await this._shellEnvironmentService.getShellEnv(),
      l = await this._proxy.createProcess(e, t, n, i, r, s, c, o, a, this._getWorkspaceId(), this._getWorkspaceName()),
      u = new zVm(l, a, this._proxy);
    return this._ptys.set(l, u), u;
  }
  async attachToProcess(e) {
    await this._connectToDirectProxy();
    try {
      await this._proxy.attachToProcess(e);
      const t = new zVm(e, !0, this._proxy);
      return this._ptys.set(e, t), t;
    } catch (t) {
      this._logService.warn(`Couldn't attach to process ${t.message}`);
    }
  }
  async attachToRevivedProcess(e) {
    await this._connectToDirectProxy();
    try {
      const t = await this._proxy.getRevivedPtyNewId(this._getWorkspaceId(), e);
      return t === void 0 ? void 0 : await this.attachToProcess(t);
    } catch (t) {
      this._logService.warn(`Couldn't attach to process ${t.message}`);
    }
  }
  async listProcesses() {
    return await this._connectToDirectProxy(), this._proxy.listProcesses();
  }
  async getLatency() {
    const e = [],
      t = new Dk();
    this._directProxy && (await this._directProxy.getLatency(), t.stop(), e.push({
      label: "window<->ptyhost (message port)",
      latency: t.elapsed()
    }), t.reset());
    const n = await this._localPtyService.getLatency();
    return t.stop(), e.push({
      label: "window<->ptyhostservice<->ptyhost",
      latency: t.elapsed()
    }), [...e, ...n];
  }
  async getPerformanceMarks() {
    return this._proxy.getPerformanceMarks();
  }
  async reduceConnectionGraceTime() {
    this._proxy.reduceConnectionGraceTime();
  }
  async getDefaultSystemShell(e) {
    return this._proxy.getDefaultSystemShell(e);
  }
  async getProfiles(e, t, n) {
    return this._localPtyService.getProfiles(this._workspaceContextService.getWorkspace().id, e, t, n) || [];
  }
  async getEnvironment() {
    return this._proxy.getEnvironment();
  }
  async getShellEnvironment() {
    return this._shellEnvironmentService.getShellEnv();
  }
  async getWslPath(e, t) {
    return this._proxy.getWslPath(e, t);
  }
  async setTerminalLayoutInfo(e) {
    const t = {
      workspaceId: this._getWorkspaceId(),
      tabs: e ? e.tabs : []
    };
    await this._proxy.setTerminalLayoutInfo(t), this._storageService.store("terminal.integrated.layoutInfo", JSON.stringify(t), 1, 1);
  }
  async getTerminalLayoutInfo() {
    const e = this._getWorkspaceId(),
      t = {
        workspaceId: e
      },
      n = this._storageService.get("terminal.integrated.bufferState", 1),
      i = this._deserializeTerminalState(n);
    if (i && i.length > 0) try {
      const r = this._historyService.getLastActiveWorkspaceRoot(),
        s = r ? this._workspaceContextService.getWorkspaceFolder(r) ?? void 0 : void 0,
        o = aop(s, await this._terminalProfileResolverService.getEnvironment(this.remoteAuthority), this._configurationResolverService);
      Vl("code/terminal/willGetReviveEnvironments"), await Promise.all(i.map(c => new Promise(l => {
        this._resolveEnvironmentForRevive(o, c.shellLaunchConfig).then(u => {
          c.processLaunchConfig.env = u, l();
        });
      }))), Vl("code/terminal/didGetReviveEnvironments"), Vl("code/terminal/willReviveTerminalProcesses"), await this._proxy.reviveTerminalProcesses(e, i, Intl.DateTimeFormat().resolvedOptions().locale), Vl("code/terminal/didReviveTerminalProcesses"), this._storageService.remove("terminal.integrated.bufferState", 1);
      const a = this._storageService.get("terminal.integrated.layoutInfo", 1);
      a && (Vl("code/terminal/willSetTerminalLayoutInfo"), await this._proxy.setTerminalLayoutInfo(JSON.parse(a)), Vl("code/terminal/didSetTerminalLayoutInfo"), this._storageService.remove("terminal.integrated.layoutInfo", 1));
    } catch (r) {
      this._logService.warn("LocalTerminalBackend#getTerminalLayoutInfo Error", r && typeof r == "object" && "message" in r ? r.message : r);
    }
    return this._proxy.getTerminalLayoutInfo(t);
  }
  async _resolveEnvironmentForRevive(e, t) {
    const n = Ho ? "windows" : Di ? "osx" : "linux",
      i = this._configurationService.getValue(`terminal.integrated.env.${n}`),
      r = await (t.useShellEnvironment ? this.getShellEnvironment() : this.getEnvironment()),
      s = await cop(t, i, e, this._productService.version, this._configurationService.getValue("terminal.integrated.detectLocale"), r);
    if (eop(t)) {
      const o = fdr(t.cwd, this._workspaceContextService, this._historyService);
      await this._environmentVariableService.mergedCollection.applyToProcessEnvironment(s, {
        workspaceFolder: o
      }, e);
    }
    return s;
  }
  _getWorkspaceName() {
    return this._labelService.getWorkspaceLabel(this._workspaceContextService.getWorkspace());
  }
  installAutoReply(e, t) {
    return this._proxy.installAutoReply(e, t);
  }
  uninstallAllAutoReplies() {
    return this._proxy.uninstallAllAutoReplies();
  }
};
re([Po], ban.prototype, "getEnvironment", null), re([Po], ban.prototype, "getShellEnvironment", null), ban = re([C(0, ei), C(1, Ed), C(2, FN), C(3, Z3o), C(4, pc), C(5, rrt), C(6, _n), C(7, _z), C(8, qt), C(9, Ko), C(10, h0), C(11, lne), C(12, eZt), C(13, h0), C(14, yd), C(15, CS), C(16, Jd)], ban), I(), we(), Ct(), Urt(), Mn(), nt(), Tp(), Mp(), Na(), sd(), Vn(), jr();