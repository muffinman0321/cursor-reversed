var hRk = class {
    constructor(e) {
      this.id = QMt.ID, this.name = QMt.TITLE, this.canToggleVisibility = !0, this.hideByDefault = !1, this.group = "help@50", this.order = -10, this.ctorDescriptor = new uc(QMt, [e]);
    }
  },
  XDa = class extends l0r {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(sen, c.onDidChangeTargetType, i, e, n, r, s, o, a, t, l, u), this.remoteExplorerService = c, this.helpPanelDescriptor = new hRk(this), this.helpInformation = [], this._onDidChangeHelpInformation = this._register(new be()), this.onDidChangeHelpInformation = this._onDidChangeHelpInformation.event, this.hasRegisteredHelpView = !1, this.addConstantViewDescriptors([this.helpPanelDescriptor]), this._register(this.remoteExplorerService.onDidChangeHelpInformation(g => {
        this._setHelpInformation(g);
      })), this._setHelpInformation(this.remoteExplorerService.helpInformation);
      const h = yn.as(Am.ViewsRegistry);
      h.getViews(this.viewContainer).forEach(g => {
        g.canToggleVisibility && this.viewContainerModel.setVisible(g.id, !0);
      }), this._register(h.onViewsRegistered(g => {
        for (const f of g) if (f.viewContainer.id === sen) for (const v of f.views) v.canToggleVisibility && this.viewContainerModel.setVisible(v.id, !0);
      }));
    }
    _setHelpInformation(e) {
      const t = [];
      for (const i of e) this._handleRemoteInfoExtensionPoint(i, t);
      this.helpInformation = t, this._onDidChangeHelpInformation.fire();
      const n = yn.as(Am.ViewsRegistry);
      this.helpInformation.length && !this.hasRegisteredHelpView ? (n.getView(this.helpPanelDescriptor.id) || n.registerViews([this.helpPanelDescriptor], this.viewContainer), this.hasRegisteredHelpView = !0) : this.hasRegisteredHelpView && (n.deregisterViews([this.helpPanelDescriptor], this.viewContainer), this.hasRegisteredHelpView = !1);
    }
    _handleRemoteInfoExtensionPoint(e, t) {
      MNe(e.description, "contribRemoteHelp") && (!e.value.documentation && !e.value.getStarted && !e.value.issues || t.push({
        extensionDescription: e.description,
        getStarted: e.value.getStarted,
        documentation: e.value.documentation,
        reportIssue: e.value.reportIssue,
        issues: e.value.issues,
        remoteName: e.value.remoteName,
        virtualWorkspace: e.value.virtualWorkspace
      }));
    }
    dispose() {
      this.hasRegisteredHelpView && (yn.as(Am.ViewsRegistry).deregisterViews([this.helpPanelDescriptor], this.viewContainer), this.hasRegisteredHelpView = !1), super.dispose();
    }
    getFilterOn(e) {
      return XRe(e.remoteAuthority) ? e.remoteAuthority[0] : e.remoteAuthority;
    }
    setFilter(e) {}
    getTitle() {
      return k(8873, null);
    }
  };
XDa = re([C(0, Vc), C(1, ei), C(2, _n), C(3, qt), C(4, wt), C(5, Gr), C(6, Jo), C(7, Ua), C(8, IL), C(9, ah), C(10, Gn)], XDa), yn.as(Am.ViewContainersRegistry).registerViewContainer({
  id: sen,
  title: De(8882, "Remote Explorer"),
  ctorDescriptor: new uc(XDa),
  hideIfEmpty: !0,
  viewOrderDelegate: {
    getOrder: e => {
      if (!e) return;
      let t = /^targets@(\d+)$/.exec(e);
      if (t) return -1e3;
      if (t = /^details(@(\d+))?$/.exec(e), t) return -500 + Number(t[2]);
      if (t = /^help(@(\d+))?$/.exec(e), t) return -10;
    }
  },
  icon: hPy,
  order: 4
}, 0);
var ZDa = class {
  constructor(e, t) {
    e.getEnvironment().then(n => {
      n && t.setPerformanceMarks("server", n.marks);
    });
  }
};
ZDa = re([C(0, Jd), C(1, k2e)], ZDa);
var pRk = class {
    get lastReport() {
      return this._lastReport;
    }
    constructor(e, t, n, i, r) {
      this.location = t, this._isDisposed = !1, this._lastReport = n, this._currentProgressPromiseResolve = null, this._currentProgress = null, this._currentTimer = null;
      const s = new Promise(o => this._currentProgressPromiseResolve = o);
      e.withProgress({
        location: t,
        buttons: i
      }, o => (this._isDisposed || (this._currentProgress = o), s), o => r(o, this._lastReport)), this._lastReport && this.report();
    }
    dispose() {
      this._isDisposed = !0, this._currentProgressPromiseResolve && (this._currentProgressPromiseResolve(), this._currentProgressPromiseResolve = null), this._currentProgress = null, this._currentTimer && (this._currentTimer.dispose(), this._currentTimer = null);
    }
    report(e) {
      e && (this._lastReport = e), this._lastReport && this._currentProgress && this._currentProgress.report({
        message: this._lastReport
      });
    }
    startTimer(e) {
      this.stopTimer(), this._currentTimer = new mRk(this, e);
    }
    stopTimer() {
      this._currentTimer && (this._currentTimer.dispose(), this._currentTimer = null);
    }
  },
  mRk = class {
    constructor(e, t) {
      this._parent = e, this._completionTime = t, this._renderInterval = pMe(rn, () => this._render(), 1e3), this._render();
    }
    dispose() {
      this._renderInterval.dispose();
    }
    _render() {
      const e = this._completionTime - Date.now();
      if (e < 0) return;
      const t = Math.ceil(e / 1e3);
      t === 1 ? this._parent.report(k(8874, null, t)) : this._parent.report(k(8875, null, t));
    }
  },
  WBm = 40 * 1e3,
  tJn = class extends Ee {
    constructor(e, t, n, i, r) {
      super();
      const s = e.getConnection();
      if (s) {
        let c = function (E, x, A = null) {
            return h && (h.dispose(), h = null), E || (E = u ? 15 : 20), new pRk(t, E, A, x.map(M => M.label), (M, D) => {
              typeof M < "u" && x[M] ? x[M].callback() : E === 20 ? h = c(15, x, D) : l();
            });
          },
          l = function () {
            h && (h.dispose(), h = null);
          };
        var o = c,
          a = l;
        let u = !1;
        this._register(n.onShow(() => u = !0)), this._register(n.onHide(() => u = !1));
        let h = null,
          p = null;
        const g = this._register(new on());
        let f;
        this._register(en(() => {
          f?.close(), f = void 0;
        }));
        let v = "",
          b = 0,
          y = 0;
        const w = {
          label: k(8876, null),
          callback: () => {
            if (p) {
              p.skipWait(), p = null;
              return;
            }
            e.retryConnection();
          }
        };
        this._register(s.onDidStateChange(E => {
          switch (h?.stopTimer(), g.clear(), E.type) {
            case 0:
              v = E.reconnectionToken, b = Date.now() - E.millisSinceLastIncomingData, y = 0, (h || E.millisSinceLastIncomingData > WBm) && (h || (h = c(null, [w])), h.report(k(8877, null)));
              break;
            case 1:
              h && (p = E, h = c(null, [w]), h.startTimer(Date.now() + 1e3 * E.durationSeconds));
              break;
            case 2:
              v = E.reconnectionToken, b = Date.now() - E.millisSinceLastIncomingData, y = E.attempt, (h || E.millisSinceLastIncomingData > WBm) && (h = c(null, [w]), h.report(k(8878, null)), g.value = n.onShow(() => {
                h && h.location === 20 && (h = c(15, [w], h.lastReport));
              }));
              break;
            case 3:
              if (v = E.reconnectionToken, b = Date.now() - E.millisSinceLastIncomingData, y = E.attempt, l(), E.handled) {
                i.info("Error handled: Not showing a notification for the error.");
                break;
              }
              f?.close(), f = r.prompt(Ws.Error, k(8879, null), [{
                label: k(8880, null),
                run: () => {
                  e.retryConnection();
                }
              }], {
                sticky: !0,
                id: "remote.reconnectGaveUp"
              });
              break;
            case 4:
              v = E.reconnectionToken, b = Date.now() - E.millisSinceLastIncomingData, y = E.attempt, l(), f?.close(), f = void 0;
              break;
          }
        }));
      }
    }
  };
tJn.ID = "workbench.contrib.remoteAgentConnectionStatusListener", tJn = re([C(0, Jd), C(1, Om), C(2, Vs), C(3, Gn), C(4, pi)], tJn), I(), ut(), Mp(), gn(), Ct(), we(), ni(), M1(), xu(), dn(), wi(), hi(), mc(), tc(), $Z(), OR(), Ul(), qn(), Ls(), di(), voe(), Hhe(), eG(), Xn(), Bg(), kg(), Id(), Hr(), Xa(), f$(), V_(), Ar(), lo(), Qt(), ro(), pr(), _h(), Ux(), Sn(), jc(), Zp(), ii(), GS(), Nd();
var bP = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x) {
    super(), this.statusbarService = e, this.environmentService = t, this.labelService = n, this.contextKeyService = i, this.menuService = r, this.quickInputService = s, this.commandService = o, this.extensionService = a, this.remoteAgentService = c, this.remoteAuthorityResolverService = l, this.hostService = u, this.workspaceContextService = h, this.logService = p, this.extensionGalleryService = g, this.productService = f, this.extensionManagementService = v, this.extensionsWorkbenchService = b, this.dialogService = y, this.lifecycleService = w, this.openerService = E, this.configurationService = x, this.virtualWorkspaceLocation = void 0, this.connectionState = void 0, this.connectionToken = void 0, this.networkState = void 0, this.measureNetworkConnectionLatencyScheduler = void 0, this.loggedInvalidGroupNames = Object.create(null), this._remoteExtensionMetadata = void 0, this.remoteMetadataInitialized = !1, this._onDidChangeEntries = this._register(new be()), this.onDidChangeEntries = this._onDidChangeEntries.event, this.legacyIndicatorMenu = this._register(this.menuService.createMenu(Le.StatusBarWindowIndicatorMenu, this.contextKeyService)), this.remoteIndicatorMenu = this._register(this.menuService.createMenu(Le.StatusBarRemoteIndicatorMenu, this.contextKeyService)), this.connectionStateContextKey = new Mt("remoteConnectionState", "").bindTo(this.contextKeyService), this.remoteAuthority ? (this.connectionState = "initializing", this.connectionStateContextKey.set(this.connectionState)) : this.updateVirtualWorkspaceLocation(), this.registerActions(), this.registerListeners(), this.updateWhenInstalledExtensionsRegistered(), this.updateRemoteStatusIndicator();
  }
  get remoteExtensionMetadata() {
    if (!this._remoteExtensionMetadata) {
      const e = {
        ...this.productService.remoteExtensionTips,
        ...this.productService.virtualWorkspaceExtensionTips
      };
      this._remoteExtensionMetadata = Object.values(e).filter(t => t.startEntry !== void 0).map(t => ({
        id: t.extensionId,
        installed: !1,
        friendlyName: t.friendlyName,
        isPlatformCompatible: !1,
        dependencies: [],
        helpLink: t.startEntry?.helpLink ?? "",
        startConnectLabel: t.startEntry?.startConnectLabel ?? "",
        startCommand: t.startEntry?.startCommand ?? "",
        priority: t.startEntry?.priority ?? 10,
        supportedPlatforms: t.supportedPlatforms
      })), this.remoteExtensionMetadata.sort((t, n) => t.priority - n.priority);
    }
    return this._remoteExtensionMetadata;
  }
  get remoteAuthority() {
    return this.environmentService.remoteAuthority;
  }
  registerActions() {
    const e = De(8942, "Remote"),
      t = this;
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: bP.REMOTE_ACTIONS_COMMAND_ID,
          category: e,
          title: De(8943, "Show Remote Menu"),
          f1: !0,
          keybinding: {
            weight: 200,
            primary: Me.CtrlCmd | Me.Alt | ve.KeyO
          }
        }), this.run = () => t.showRemoteMenu();
      }
    })), bP.SHOW_CLOSE_REMOTE_COMMAND_ID && (this._register(Ye(class extends vt {
      constructor() {
        super({
          id: bP.CLOSE_REMOTE_COMMAND_ID,
          category: e,
          title: De(8944, "Close Remote Connection"),
          f1: !0,
          precondition: he.or(d2e, yrt)
        }), this.run = () => t.hostService.openWindow({
          forceReuseWindow: !0,
          remoteAuthority: null
        });
      }
    })), this.remoteAuthority && Fn.appendMenuItem(Le.MenubarFileMenu, {
      group: "6_close",
      command: {
        id: bP.CLOSE_REMOTE_COMMAND_ID,
        title: k(8920, null)
      },
      order: 3.5
    })), this.extensionGalleryService.isEnabled() && this._register(Ye(class extends vt {
      constructor() {
        super({
          id: bP.INSTALL_REMOTE_EXTENSIONS_ID,
          category: e,
          title: De(8945, "Install Remote Development Extensions"),
          f1: !0
        }), this.run = (n, i) => n.get(mh).openSearch("@recommended:remotes");
      }
    }));
  }
  registerListeners() {
    const e = () => {
      this.remoteMenuActionsGroups = void 0, this.updateRemoteStatusIndicator();
    };
    this._register(this.legacyIndicatorMenu.onDidChange(e)), this._register(this.remoteIndicatorMenu.onDidChange(e)), this._register(this.labelService.onDidChangeFormatters(() => this.updateRemoteStatusIndicator()));
    const t = this.environmentService.options?.windowIndicator;
    if (t && t.onDidChange && this._register(t.onDidChange(() => this.updateRemoteStatusIndicator())), this.remoteAuthority) {
      const n = this.remoteAgentService.getConnection();
      n && this._register(n.onDidStateChange(i => {
        switch (i.type) {
          case 0:
          case 2:
          case 1:
            this.setConnectionState("reconnecting");
            break;
          case 3:
            this.setConnectionState("disconnected");
            break;
          case 4:
            this.setConnectionState("connected");
            break;
        }
      }));
    } else this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => {
      this.updateVirtualWorkspaceLocation(), this.updateRemoteStatusIndicator();
    }));
    Fl && this._register(It.any(this._register(new _p(rn, "online")).event, this._register(new _p(rn, "offline")).event)(() => this.setNetworkState(navigator.onLine ? "online" : "offline"))), this._register(this.extensionService.onDidChangeExtensions(async n => {
      for (const i of n.added) {
        const r = this.remoteExtensionMetadata.findIndex(s => Bu.equals(s.id, i.identifier));
        r > -1 && (this.remoteExtensionMetadata[r].installed = !0);
      }
    })), this._register(this.extensionManagementService.onDidUninstallExtension(async n => {
      const i = this.remoteExtensionMetadata.findIndex(r => Bu.equals(r.id, n.identifier.id));
      i > -1 && (this.remoteExtensionMetadata[i].installed = !1);
    }));
  }
  async initializeRemoteMetadata() {
    if (this.remoteMetadataInitialized) return;
    const e = Gvn(DW);
    for (let t = 0; t < this.remoteExtensionMetadata.length; t++) {
      const n = this.remoteExtensionMetadata[t].id,
        i = this.remoteExtensionMetadata[t].supportedPlatforms,
        r = !!(await this.extensionManagementService.getInstalled()).find(s => Bu.equals(s.identifier.id, n));
      this.remoteExtensionMetadata[t].installed = r, r ? this.remoteExtensionMetadata[t].isPlatformCompatible = !0 : i && !i.includes(e) ? this.remoteExtensionMetadata[t].isPlatformCompatible = !1 : this.remoteExtensionMetadata[t].isPlatformCompatible = !0;
    }
    this.remoteMetadataInitialized = !0, this._onDidChangeEntries.fire(), this.updateRemoteStatusIndicator();
  }
  updateVirtualWorkspaceLocation() {
    this.virtualWorkspaceLocation = WVt(this.workspaceContextService.getWorkspace());
  }
  async updateWhenInstalledExtensionsRegistered() {
    await this.extensionService.whenInstalledExtensionsRegistered();
    const e = this.remoteAuthority;
    e && (async () => {
      try {
        const {
          authority: t
        } = await this.remoteAuthorityResolverService.resolveAuthority(e);
        this.connectionToken = t.connectionToken, this.setConnectionState("connected");
      } catch {
        this.setConnectionState("disconnected");
      }
    })(), this.updateRemoteStatusIndicator(), this.initializeRemoteMetadata();
  }
  setConnectionState(e) {
    this.connectionState !== e && (this.connectionState = e, this.connectionState === "reconnecting" ? this.connectionStateContextKey.set("disconnected") : this.connectionStateContextKey.set(this.connectionState), this.updateRemoteStatusIndicator(), e === "connected" && this.scheduleMeasureNetworkConnectionLatency());
  }
  scheduleMeasureNetworkConnectionLatency() {
    !this.remoteAuthority || this.measureNetworkConnectionLatencyScheduler || (this.measureNetworkConnectionLatencyScheduler = this._register(new sc(() => this.measureNetworkConnectionLatency(), bP.REMOTE_CONNECTION_LATENCY_SCHEDULER_DELAY)), this.measureNetworkConnectionLatencyScheduler.schedule(bP.REMOTE_CONNECTION_LATENCY_SCHEDULER_FIRST_RUN_DELAY));
  }
  async measureNetworkConnectionLatency() {
    if (this.hostService.hasFocus && this.networkState !== "offline") {
      const e = await S7e.measure(this.remoteAgentService);
      e && (e.high ? this.setNetworkState("high-latency") : this.networkState === "high-latency" && this.setNetworkState("online"));
    }
    this.measureNetworkConnectionLatencyScheduler?.schedule();
  }
  setNetworkState(e) {
    if (this.networkState !== e) {
      const t = this.networkState;
      this.networkState = e, e === "high-latency" && this.logService.warn(`Remote network connection appears to have high latency (${S7e.latency?.current?.toFixed(2)}ms last, ${S7e.latency?.average?.toFixed(2)}ms average)`), this.updateRemoteStatusIndicator();
    }
  }
  validatedGroup(e) {
    return e.match(/^(remote|virtualfs)_(\d\d)_(([a-z][a-z0-9+.-]*)_(.*))$/) ? !0 : (this.loggedInvalidGroupNames[e] || (this.loggedInvalidGroupNames[e] = !0, this.logService.warn(`Invalid group name used in "statusBar/remoteIndicator" menu contribution: ${e}. Entries ignored. Expected format: 'remote_$ORDER_$REMOTENAME_$GROUPING or 'virtualfs_$ORDER_$FILESCHEME_$GROUPING.`)), !1);
  }
  getRemoteMenuActions(e) {
    return (!this.remoteMenuActionsGroups || e) && (this.remoteMenuActionsGroups = this.remoteIndicatorMenu.getActions().filter(t => this.validatedGroup(t[0])).concat(this.legacyIndicatorMenu.getActions())), this.remoteMenuActionsGroups;
  }
  updateRemoteStatusIndicator() {
    const e = this.environmentService.options?.windowIndicator;
    if (e) {
      let t = e.label.trim();
      t.startsWith("$(") || (t = `$(remote) ${t}`), this.renderRemoteStatusIndicator(DFt(t, bP.REMOTE_STATUS_LABEL_MAX_LENGTH), e.tooltip, e.command);
      return;
    }
    if (this.remoteAuthority) {
      const t = this.labelService.getHostLabel(ft.vscodeRemote, this.remoteAuthority) || this.remoteAuthority;
      switch (this.connectionState) {
        case "initializing":
          this.renderRemoteStatusIndicator(k(8921, null), k(8922, null), void 0, !0);
          break;
        case "reconnecting":
          this.renderRemoteStatusIndicator(`${k(8923, null, DFt(t, bP.REMOTE_STATUS_LABEL_MAX_LENGTH))}`, void 0, void 0, !0);
          break;
        case "disconnected":
          this.renderRemoteStatusIndicator(`$(alert) ${k(8924, null, DFt(t, bP.REMOTE_STATUS_LABEL_MAX_LENGTH))}`);
          break;
        default:
          {
            const n = new Lc("", {
                isTrusted: !0,
                supportThemeIcons: !0
              }),
              i = this.labelService.getHostTooltip(ft.vscodeRemote, this.remoteAuthority);
            i ? n.appendMarkdown(i) : n.appendText(k(8925, null, t)), this.renderRemoteStatusIndicator(`$(remote) ${DFt(t, bP.REMOTE_STATUS_LABEL_MAX_LENGTH)}`, n);
          }
      }
      return;
    }
    if (this.virtualWorkspaceLocation) {
      const t = this.labelService.getHostLabel(this.virtualWorkspaceLocation.scheme, this.virtualWorkspaceLocation.authority);
      if (t) {
        const n = new Lc("", {
            isTrusted: !0,
            supportThemeIcons: !0
          }),
          i = this.labelService.getHostTooltip(this.virtualWorkspaceLocation.scheme, this.virtualWorkspaceLocation.authority);
        i ? n.appendMarkdown(i) : n.appendText(k(8926, null, t)), (!Fl || this.remoteAuthority) && (n.appendMarkdown(`

`), n.appendMarkdown(k(8927, null, `command:${sxt}`))), this.renderRemoteStatusIndicator(`$(remote) ${DFt(t, bP.REMOTE_STATUS_LABEL_MAX_LENGTH)}`, n);
        return;
      }
    }
    this.renderRemoteStatusIndicator("$(remote)", k(8928, null));
  }
  renderRemoteStatusIndicator(e, t, n, i) {
    const {
        text: r,
        tooltip: s,
        ariaLabel: o
      } = this.withNetworkStatus(e, t, i),
      a = {
        name: k(8929, null),
        kind: this.networkState === "offline" ? "offline" : "remote",
        ariaLabel: o,
        text: r,
        showProgress: i,
        tooltip: s,
        command: n ?? bP.REMOTE_ACTIONS_COMMAND_ID
      };
    this.remoteStatusEntry ? this.remoteStatusEntry.update(a) : this.remoteStatusEntry = this.statusbarService.addEntry(a, "status.host", 0, Number.POSITIVE_INFINITY);
  }
  withNetworkStatus(e, t, n) {
    let i = e,
      r = t,
      s = Fus(i);
    function o() {
      return !n && e.startsWith("$(remote)") ? e.replace("$(remote)", "$(alert)") : e;
    }
    switch (this.networkState) {
      case "offline":
        {
          const a = k(8930, null);
          i = o(), r = this.appendTooltipLine(r, a), s = `${s}, ${a}`;
          break;
        }
      case "high-latency":
        i = o(), r = this.appendTooltipLine(r, k(8931, null, S7e.latency?.current?.toFixed(2), S7e.latency?.average?.toFixed(2)));
        break;
    }
    return {
      text: i,
      tooltip: r,
      ariaLabel: s
    };
  }
  appendTooltipLine(e, t) {
    let n;
    return typeof e == "string" ? n = new Lc(e, {
      isTrusted: !0,
      supportThemeIcons: !0
    }) : n = e ?? new Lc("", {
      isTrusted: !0,
      supportThemeIcons: !0
    }), n.value.length > 0 && n.appendMarkdown(`

`), n.appendMarkdown(t), n;
  }
  async installExtension(e, t) {
    try {
      await this.extensionsWorkbenchService.install(e, {
        isMachineScoped: !1,
        donotIncludePackAndDependencies: !1,
        context: {
          [MZi]: !0
        }
      });
    } catch (n) {
      if (!this.lifecycleService.willShutdown) {
        const {
          confirmed: i
        } = await this.dialogService.confirm({
          type: Ws.Error,
          message: k(8932, null, t),
          detail: n && !Ia(n) ? Rg(n) : void 0,
          primaryButton: k(8933, null)
        });
        if (i) return this.installExtension(e, t);
      }
      throw n;
    }
  }
  async runRemoteStartCommand(e, t) {
    await AUg(async () => {
      const n = await this.extensionService.getExtension(e);
      if (!n) throw Error("Failed to find installed remote extension");
      return n;
    }, 300, 10), this.commandService.executeCommand(t);
  }
  showRemoteMenu() {
    const e = s => {
        if (s.item.category) return typeof s.item.category == "string" ? s.item.category : s.item.category.value;
      },
      t = () => {
        if (this.remoteAuthority) return new RegExp(`^remote_\\d\\d_${sLe(this.remoteAuthority)}_`);
        if (this.virtualWorkspaceLocation) return new RegExp(`^virtualfs_\\d\\d_${this.virtualWorkspaceLocation.scheme}_`);
      },
      n = () => {
        let s = this.getRemoteMenuActions(!0);
        const o = [],
          a = t();
        a && (s = s.sort((h, p) => {
          const g = a.test(h[0]),
            f = a.test(p[0]);
          return g !== f ? g ? -1 : 1 : h[0] !== "" && p[0] === "" ? -1 : h[0] === "" && p[0] !== "" ? 1 : h[0].localeCompare(p[0]);
        }));
        let c;
        for (const h of s) {
          let p = !1;
          for (const g of h[1]) if (g instanceof iv) {
            if (!p) {
              const v = e(g);
              v !== c && (o.push({
                type: "separator",
                label: v
              }), c = v), p = !0;
            }
            const f = typeof g.item.title == "string" ? g.item.title : g.item.title.value;
            o.push({
              type: "item",
              id: g.item.id,
              label: f
            });
          }
        }
        if (this.configurationService.getValue("workbench.remoteIndicator.showExtensionRecommendations") && this.extensionGalleryService.isEnabled() && this.remoteMetadataInitialized) {
          const h = [];
          for (const p of this.remoteExtensionMetadata) if (!p.installed && p.isPlatformCompatible) {
            const g = p.startConnectLabel,
              f = [{
                iconClass: Ft.asClassName(UQ),
                tooltip: k(8934, null)
              }];
            h.push({
              type: "item",
              id: p.id,
              label: g,
              buttons: f
            });
          }
          o.push({
            type: "separator",
            label: k(8935, null)
          }), o.push(...h);
        }
        o.push({
          type: "separator"
        });
        const u = o.length;
        return bP.SHOW_CLOSE_REMOTE_COMMAND_ID && (this.remoteAuthority ? (o.push({
          type: "item",
          id: bP.CLOSE_REMOTE_COMMAND_ID,
          label: k(8936, null)
        }), this.connectionState === "disconnected" && o.push({
          type: "item",
          id: kVp.ID,
          label: k(8937, null)
        })) : this.virtualWorkspaceLocation && o.push({
          type: "item",
          id: bP.CLOSE_REMOTE_COMMAND_ID,
          label: k(8938, null)
        })), o.length === u && o.pop(), o;
      },
      i = new We(),
      r = i.add(this.quickInputService.createQuickPick({
        useSeparators: !0
      }));
    r.placeholder = k(8939, null), r.items = n(), r.sortByLabel = !1, r.canSelectMany = !1, i.add(It.once(r.onDidAccept)(async s => {
      const o = r.selectedItems;
      if (o.length === 1) {
        const a = o[0].id,
          c = this.remoteExtensionMetadata.find(l => Bu.equals(l.id, a));
        if (c) {
          r.items = [], r.busy = !0, r.placeholder = k(8940, null);
          try {
            await this.installExtension(c.id, o[0].label);
          } catch {
            return;
          } finally {
            r.hide();
          }
          await this.runRemoteStartCommand(c.id, c.startCommand);
        } else this.commandService.executeCommand(a), r.hide();
      }
    })), i.add(It.once(r.onDidTriggerItemButton)(async s => {
      const o = this.remoteExtensionMetadata.find(a => Bu.equals(a.id, s.item.id));
      o && (await this.openerService.open(Ae.parse(o.helpLink)));
    })), i.add(this.legacyIndicatorMenu.onDidChange(() => r.items = n())), i.add(this.remoteIndicatorMenu.onDidChange(() => r.items = n())), i.add(r.onDidHide(() => i.dispose())), this.remoteMetadataInitialized || (r.busy = !0, this._register(this.onDidChangeEntries(() => {
      r.busy = !1, r.items = n();
    }))), r.show();
  }
};
bP.ID = "workbench.contrib.remoteStatusIndicator", bP.REMOTE_ACTIONS_COMMAND_ID = "workbench.action.remote.showMenu", bP.CLOSE_REMOTE_COMMAND_ID = "workbench.action.remote.close", bP.SHOW_CLOSE_REMOTE_COMMAND_ID = !Fl, bP.INSTALL_REMOTE_EXTENSIONS_ID = "workbench.action.remote.extensions", bP.REMOTE_STATUS_LABEL_MAX_LENGTH = 40, bP.REMOTE_CONNECTION_LATENCY_SCHEDULER_DELAY = 60 * 1e3, bP.REMOTE_CONNECTION_LATENCY_SCHEDULER_FIRST_RUN_DELAY = 10 * 1e3, bP = re([C(0, CS), C(1, fH), C(2, pc), C(3, Tn), C(4, hu), C(5, Vs), C(6, Wn), C(7, Ua), C(8, Jd), C(9, F2), C(10, ec), C(11, ei), C(12, Gn), C(13, l0), C(14, Ko), C(15, KE), C(16, mh), C(17, Mc), C(18, Ed), C(19, zs), C(20, qt)], bP), yn.as(gu.Configuration).registerConfiguration({
  ...lz,
  properties: {
    "workbench.remoteIndicator.showExtensionRecommendations": {
      type: "boolean",
      markdownDescription: k(8941, null),
      default: !0
    }
  }
}), I(), Mp(), jr(), ut(), lo(), Ul(), Vn(), Xa(), jc(), Zp();
var gRk = "remote.unsupportedConnectionChoice",
  QDa = class {
    constructor(e, t, n, i, r, s, o, a) {
      this._remoteAgentService = e, this._environmentService = t, this.bannerService = n, this.dialogService = i, this.openerService = r, this.hostService = s, this.storageService = o, this.productService = a, this._environmentService.remoteAuthority && this._checkInitialRemoteConnectionHealth();
    }
    async _confirmConnection() {
      let e;
      (r => {
        r[r.Allow = 1] = "Allow", r[r.LearnMore = 2] = "LearnMore", r[r.Cancel = 0] = "Cancel";
      })(e || (e = {}));
      const {
        result: t,
        checkboxChecked: n
      } = await this.dialogService.prompt({
        type: Ws.Warning,
        message: k(8883, null, this.productService.nameLong),
        buttons: [{
          label: k(8884, null),
          run: () => 1
        }, {
          label: k(8885, null),
          run: async () => (await this.openerService.open("https://aka.ms/vscode-remote/faq/old-linux"), 2)
        }],
        cancelButton: {
          run: () => 0
        },
        checkbox: {
          label: k(8886, null)
        }
      });
      if (t === 2) return await this._confirmConnection();
      const i = t === 1;
      return i && n && this.storageService.store(`${gRk}.${this._environmentService.remoteAuthority}`, i, 0, 1), i;
    }
    async _checkInitialRemoteConnectionHealth() {
      try {
        await this._remoteAgentService.getRawEnvironment();
      } catch {}
    }
  };
QDa = re([C(0, Jd), C(1, nr), C(2, Uat), C(3, Mc), C(4, zs), C(5, ec), C(6, _n), C(7, Ko)], QDa), I(), qC(), we(), Xn(), di(), rg(), L9o(), zUn(), ea(), gn(), B2();
var fRk = /https?:\/\/[^\s"'<>]+/ig;
function vRk(e) {
  for (const t of e.matchAll(fRk)) {
    const n = t[0].replace(/[)\],.;'"]+$/, ""),
      i = Fo_(n);
    if (i !== void 0) try {
      const r = new URL(hBn(n));
      if (r.username !== "" || r.password !== "" || r.pathname !== "" && r.pathname !== "/" || r.search !== "" || r.hash !== "") continue;
      return {
        url: r.origin + "/",
        port: i
      };
    } catch {}
  }
  return null;
}
function GBm(e) {
  if (!(!e || e.isDisposed || e.line < 0)) return e.line;
}
var _Rk = class extends Ee {
    constructor(e, t) {
      super(), this.outputStartLine = e, this.baseline = t, this.servedPorts = this._register(new fo());
    }
  },
  bRk = class {
    constructor(e, t) {
      this.listeners = e, this.viewportScanDelayer = t, this.commandEpoch = new on();
    }
    dispose() {
      Mk(this.commandEpoch, this.listeners, this.viewportScanDelayer);
    }
  },
  nJn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.logService = e, this.terminalService = t, this.openBrowserUrlsService = n, this.analyticsService = i, this.resourceOwnershipService = r, this.workspaceContextService = s, this.terminalStates = this._register(new fo()), this.logService.info("OpenInBrowserWatcher: Initializing terminal log watcher"), t.instances.forEach(o => {
        this.registerTerminalInstance(o);
      }), this._register(t.onDidCreateInstance(o => {
        this.registerTerminalInstance(o);
      })), this._register(t.onDidDisposeInstance(o => {
        this.terminalStates.deleteAndDispose(o);
      }));
    }
    registerTerminalInstance(e) {
      this.logService.trace(`OpenInBrowserWatcher: Registering terminal instance: ${e.title}`);
      const t = new We(),
        n = new bRk(t, new bg(200));
      this.terminalStates.set(e, n), t.add(e.onData(() => this.onTerminalData(e))), t.add(e.capabilities.onDidAddCapability(r => {
        r.id === 2 && this.registerCommandDetection(e, n, r.capability);
      })), t.add(e.capabilities.onDidRemoveCapability(r => {
        r.id === 2 && (n.commandEpoch.clear(), n.promptBaseline = void 0);
      }));
      const i = e.capabilities.get(2);
      i && this.registerCommandDetection(e, n, i);
    }
    registerCommandDetection(e, t, n) {
      t.promptBaseline = this.openBrowserUrlsService.captureLocalListeningPorts(), t.listeners.add(n.onCommandExecuted(i => {
        const r = GBm(i.executedMarker) ?? GBm(n.currentCommand?.commandExecutedMarker);
        if (r === void 0) {
          t.commandEpoch.clear();
          return;
        }
        t.commandEpoch.value = new _Rk(r, this.resolvePromptBaseline(t.promptBaseline)), t.lastDetectedUrl = void 0, t.probeRetry = void 0;
      })), t.listeners.add(n.onCommandFinished(() => {
        t.commandEpoch.clear(), t.promptBaseline = this.openBrowserUrlsService.captureLocalListeningPorts();
      }));
    }
    async resolvePromptBaseline(e) {
      if (!e) return {
        status: "unavailable"
      };
      const t = await e;
      return t.status === "complete" ? t : {
        status: "unavailable"
      };
    }
    onTerminalData(e) {
      const t = this.terminalStates.get(e);
      if (!t) return;
      const n = t.probeRetry !== void 0;
      t.probeRetry = void 0, !(!n && t.viewportScanDelayer.isTriggered()) && t.viewportScanDelayer.trigger(() => this.processTerminalViewport(e)).catch(() => {});
    }
    async processTerminalViewport(e) {
      const t = this.terminalStates.get(e);
      if (!t) return;
      const n = t.commandEpoch.value;
      if (!n) {
        t.lastDetectedUrl = void 0, t.probeRetry = void 0;
        return;
      }
      const i = this.getViewportLines(e),
        r = e.xterm?.raw.buffer.active.baseY ?? 0,
        s = Math.max(0, n.outputStartLine - r);
      let o = null;
      for (let h = i.length - 1; h >= s; h--) {
        const p = i[h];
        if (!p.trim()) continue;
        const g = vRk(p);
        if (g) {
          o = g;
          break;
        }
      }
      if (!o) {
        t.lastDetectedUrl = void 0, t.probeRetry = void 0;
        return;
      }
      if (t.lastDetectedUrl === o.url) return;
      const a = await n.baseline;
      if (this.terminalStates.get(e) !== t || t.commandEpoch.value !== n) return;
      if (a.status !== "complete" || a.ports.includes(o.port)) {
        t.lastDetectedUrl = o.url, t.probeRetry = void 0;
        return;
      }
      const c = await this.openBrowserUrlsService.captureLocalListeningPorts();
      if (this.terminalStates.get(e) !== t || t.commandEpoch.value !== n) return;
      if (c.status !== "complete") {
        this.scheduleProbeRetry(e, t, o.url);
        return;
      }
      if (!c.ports.includes(o.port)) {
        this.scheduleProbeRetry(e, t, o.url);
        return;
      }
      n.servedPorts.has(o.port) || n.servedPorts.set(o.port, this.resourceOwnershipService.claimServedPort(o.port, this.workspaceContextService.getWorkspace().id));
      const l = {
          isValid: () => this.terminalStates.get(e) === t && t.commandEpoch.value === n
        },
        u = await this.openBrowserUrlsService.setLatestUrl(o.url, {
          guard: l,
          ownerAgentId: this.resourceOwnershipService.getTerminalOwner(e.instanceId)
        });
      if (!(this.terminalStates.get(e) !== t || t.commandEpoch.value !== n)) {
        switch (u) {
          case "probing":
            t.viewportScanDelayer.trigger(() => this.processTerminalViewport(e), 1e3).catch(() => {});
            return;
          case "retry":
            this.scheduleProbeRetry(e, t, o.url);
            return;
          case "stale":
            return;
          case "settled":
            break;
          default:
            eN(u);
        }
        t.lastDetectedUrl = o.url, t.probeRetry?.url === o.url && (t.probeRetry = void 0), this.logService.info(`OpenInBrowserWatcher: Detected command-owned local web server at ${o.url}`), this.analyticsService.trackEvent("remote.browser_detected", {
          pattern_name: "command-port-epoch"
        });
      }
    }
    scheduleProbeRetry(e, t, n) {
      if (t.probeRetry?.url !== n && (t.probeRetry = {
        url: n,
        remaining: 3
      }), t.probeRetry.remaining === 0) return;
      t.probeRetry.remaining--;
      const r = 1e3 * 2 ** (3 - t.probeRetry.remaining - 1);
      t.viewportScanDelayer.trigger(() => this.processTerminalViewport(e), r).catch(() => {});
    }
    getViewportLines(e) {
      const t = e.xterm;
      if (!t) return [];
      const n = t.raw.buffer.active;
      return t.getBufferLines(n.baseY, n.baseY + t.raw.rows);
    }
  };
nJn.ID = "openInBrowserChecker", nJn = re([C(0, Gn), C(1, Af), C(2, Blr), C(3, Yo), C(4, y2e), C(5, ei)], nJn);
var iJn = yn.as(Mu.Workbench);
ls(QQn.ID, QQn, ds.BlockRestore), ls(JQn.ID, JQn, ds.BlockRestore), ls(tJn.ID, tJn, ds.Eventually, {
  disableInGlass: !0
}), ls(bP.ID, bP, ds.BlockStartup, {
  disableInGlass: !0
}), iJn.registerWorkbenchContribution(kia, 3, {
  disableInGlass: !0
}), iJn.registerWorkbenchContribution(wia, 4), iJn.registerWorkbenchContribution(Cia, 4), iJn.registerWorkbenchContribution(ZDa, 4), iJn.registerWorkbenchContribution(QDa, 3), ls(nJn.ID, nJn, ds.Eventually, {
  disableInGlass: !0
}), I(), we(), ms(), Mp(), Xn(), I(), we(), Xn(), Tp(), O0(), fv();