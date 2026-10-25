var h6 = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k) {
    super(), this.statusbarService = t, this.environmentService = e, this.labelService = n, this.contextKeyService = i, this.menuService = r, this.quickInputService = s, this.commandService = o, this.extensionService = a, this.remoteAgentService = l, this.remoteAuthorityResolverService = c, this.hostService = u, this.workspaceContextService = d, this.logService = h, this.extensionGalleryService = p, this.productService = f, this.extensionManagementService = g, this.extensionsWorkbenchService = _, this.dialogService = b, this.lifecycleService = y, this.openerService = S, this.configurationService = k, this.virtualWorkspaceLocation = void 0, this.connectionState = void 0, this.connectionToken = void 0, this.networkState = void 0, this.measureNetworkConnectionLatencyScheduler = void 0, this.loggedInvalidGroupNames = Object.create(null), this._remoteExtensionMetadata = void 0, this.remoteMetadataInitialized = !1, this._onDidChangeEntries = this._register(new Ze()), this.onDidChangeEntries = this._onDidChangeEntries.event, this.legacyIndicatorMenu = this._register(this.menuService.createMenu(Nt.StatusBarWindowIndicatorMenu, this.contextKeyService)), this.remoteIndicatorMenu = this._register(this.menuService.createMenu(Nt.StatusBarRemoteIndicatorMenu, this.contextKeyService)), this.connectionStateContextKey = new pn("remoteConnectionState", "").bindTo(this.contextKeyService), this.remoteAuthority ? (this.connectionState = "initializing", this.connectionStateContextKey.set(this.connectionState)) : this.updateVirtualWorkspaceLocation(), this.registerActions(), this.registerListeners(), this.updateWhenInstalledExtensionsRegistered(), this.updateRemoteStatusIndicator();
  }
  get remoteExtensionMetadata() {
    if (!this._remoteExtensionMetadata) {
      const t = {
        ...this.productService.remoteExtensionTips,
        ...this.productService.virtualWorkspaceExtensionTips
      };
      this._remoteExtensionMetadata = Object.values(t).filter(e => e.startEntry !== void 0).map(e => ({
        id: e.extensionId,
        installed: !1,
        friendlyName: e.friendlyName,
        isPlatformCompatible: !1,
        dependencies: [],
        helpLink: e.startEntry?.helpLink ?? "",
        startConnectLabel: e.startEntry?.startConnectLabel ?? "",
        startCommand: e.startEntry?.startCommand ?? "",
        priority: e.startEntry?.priority ?? 10,
        supportedPlatforms: e.supportedPlatforms
      })), this.remoteExtensionMetadata.sort((e, n) => e.priority - n.priority);
    }
    return this._remoteExtensionMetadata;
  }
  get remoteAuthority() {
    return this.environmentService.remoteAuthority;
  }
  registerActions() {
    const t = xt(8942, "Remote"),
      e = this;
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: h6.REMOTE_ACTIONS_COMMAND_ID,
          category: t,
          title: xt(8943, "Show Remote Menu"),
          f1: !0,
          keybinding: {
            weight: 200,
            primary: dt.CtrlCmd | dt.Alt | Xe.KeyO
          }
        }), this.run = () => e.showRemoteMenu();
      }
    })), h6.SHOW_CLOSE_REMOTE_COMMAND_ID && (this._register(Ht(class extends ln {
      constructor() {
        super({
          id: h6.CLOSE_REMOTE_COMMAND_ID,
          category: t,
          title: xt(8944, "Close Remote Connection"),
          f1: !0,
          precondition: ft.or(XYt, VPn)
        }), this.run = () => e.hostService.openWindow({
          forceReuseWindow: !0,
          remoteAuthority: null
        });
      }
    })), this.remoteAuthority && Gi.appendMenuItem(Nt.MenubarFileMenu, {
      group: "6_close",
      command: {
        id: h6.CLOSE_REMOTE_COMMAND_ID,
        title: D(8920, null)
      },
      order: 3.5
    })), this.extensionGalleryService.isEnabled() && this._register(Ht(class extends ln {
      constructor() {
        super({
          id: h6.INSTALL_REMOTE_EXTENSIONS_ID,
          category: t,
          title: xt(8945, "Install Remote Development Extensions"),
          f1: !0
        }), this.run = (n, i) => n.get(O$).openSearch("@recommended:remotes");
      }
    }));
  }
  registerListeners() {
    const t = () => {
      this.remoteMenuActionsGroups = void 0, this.updateRemoteStatusIndicator();
    };
    this._register(this.legacyIndicatorMenu.onDidChange(t)), this._register(this.remoteIndicatorMenu.onDidChange(t)), this._register(this.labelService.onDidChangeFormatters(() => this.updateRemoteStatusIndicator()));
    const e = this.environmentService.options?.windowIndicator;
    if (e && e.onDidChange && this._register(e.onDidChange(() => this.updateRemoteStatusIndicator())), this.remoteAuthority) {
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
    ih && this._register(sn.any(this._register(new Yf(Ut, "online")).event, this._register(new Yf(Ut, "offline")).event)(() => this.setNetworkState(navigator.onLine ? "online" : "offline"))), this._register(this.extensionService.onDidChangeExtensions(async n => {
      for (const i of n.added) {
        const r = this.remoteExtensionMetadata.findIndex(s => am.equals(s.id, i.identifier));
        r > -1 && (this.remoteExtensionMetadata[r].installed = !0);
      }
    })), this._register(this.extensionManagementService.onDidUninstallExtension(async n => {
      const i = this.remoteExtensionMetadata.findIndex(r => am.equals(r.id, n.identifier.id));
      i > -1 && (this.remoteExtensionMetadata[i].installed = !1);
    }));
  }
  async initializeRemoteMetadata() {
    if (this.remoteMetadataInitialized) return;
    const t = Ybr(ove);
    for (let e = 0; e < this.remoteExtensionMetadata.length; e++) {
      const n = this.remoteExtensionMetadata[e].id,
        i = this.remoteExtensionMetadata[e].supportedPlatforms,
        r = !!(await this.extensionManagementService.getInstalled()).find(s => am.equals(s.identifier.id, n));
      this.remoteExtensionMetadata[e].installed = r, r ? this.remoteExtensionMetadata[e].isPlatformCompatible = !0 : i && !i.includes(t) ? this.remoteExtensionMetadata[e].isPlatformCompatible = !1 : this.remoteExtensionMetadata[e].isPlatformCompatible = !0;
    }
    this.remoteMetadataInitialized = !0, this._onDidChangeEntries.fire(), this.updateRemoteStatusIndicator();
  }
  updateVirtualWorkspaceLocation() {
    this.virtualWorkspaceLocation = Lxn(this.workspaceContextService.getWorkspace());
  }
  async updateWhenInstalledExtensionsRegistered() {
    await this.extensionService.whenInstalledExtensionsRegistered();
    const t = this.remoteAuthority;
    t && (async () => {
      try {
        const {
          authority: e
        } = await this.remoteAuthorityResolverService.resolveAuthority(t);
        this.connectionToken = e.connectionToken, this.setConnectionState("connected");
      } catch {
        this.setConnectionState("disconnected");
      }
    })(), this.updateRemoteStatusIndicator(), this.initializeRemoteMetadata();
  }
  setConnectionState(t) {
    this.connectionState !== t && (this.connectionState = t, this.connectionState === "reconnecting" ? this.connectionStateContextKey.set("disconnected") : this.connectionStateContextKey.set(this.connectionState), this.updateRemoteStatusIndicator(), t === "connected" && this.scheduleMeasureNetworkConnectionLatency());
  }
  scheduleMeasureNetworkConnectionLatency() {
    !this.remoteAuthority || this.measureNetworkConnectionLatencyScheduler || (this.measureNetworkConnectionLatencyScheduler = this._register(new Wu(() => this.measureNetworkConnectionLatency(), h6.REMOTE_CONNECTION_LATENCY_SCHEDULER_DELAY)), this.measureNetworkConnectionLatencyScheduler.schedule(h6.REMOTE_CONNECTION_LATENCY_SCHEDULER_FIRST_RUN_DELAY));
  }
  async measureNetworkConnectionLatency() {
    if (this.hostService.hasFocus && this.networkState !== "offline") {
      const t = await vat.measure(this.remoteAgentService);
      t && (t.high ? this.setNetworkState("high-latency") : this.networkState === "high-latency" && this.setNetworkState("online"));
    }
    this.measureNetworkConnectionLatencyScheduler?.schedule();
  }
  setNetworkState(t) {
    if (this.networkState !== t) {
      const e = this.networkState;
      this.networkState = t, t === "high-latency" && this.logService.warn(`Remote network connection appears to have high latency (${vat.latency?.current?.toFixed(2)}ms last, ${vat.latency?.average?.toFixed(2)}ms average)`), this.updateRemoteStatusIndicator();
    }
  }
  validatedGroup(t) {
    return t.match(/^(remote|virtualfs)_(\d\d)_(([a-z][a-z0-9+.-]*)_(.*))$/) ? !0 : (this.loggedInvalidGroupNames[t] || (this.loggedInvalidGroupNames[t] = !0, this.logService.warn(`Invalid group name used in "statusBar/remoteIndicator" menu contribution: ${t}. Entries ignored. Expected format: 'remote_$ORDER_$REMOTENAME_$GROUPING or 'virtualfs_$ORDER_$FILESCHEME_$GROUPING.`)), !1);
  }
  getRemoteMenuActions(t) {
    return (!this.remoteMenuActionsGroups || t) && (this.remoteMenuActionsGroups = this.remoteIndicatorMenu.getActions().filter(e => this.validatedGroup(e[0])).concat(this.legacyIndicatorMenu.getActions())), this.remoteMenuActionsGroups;
  }
  updateRemoteStatusIndicator() {
    const t = this.environmentService.options?.windowIndicator;
    if (t) {
      let e = t.label.trim();
      e.startsWith("$(") || (e = `$(remote) ${e}`), this.renderRemoteStatusIndicator(Bpn(e, h6.REMOTE_STATUS_LABEL_MAX_LENGTH), t.tooltip, t.command);
      return;
    }
    if (this.remoteAuthority) {
      const e = this.labelService.getHostLabel(Mt.vscodeRemote, this.remoteAuthority) || this.remoteAuthority;
      switch (this.connectionState) {
        case "initializing":
          this.renderRemoteStatusIndicator(D(8921, null), D(8922, null), void 0, !0);
          break;
        case "reconnecting":
          this.renderRemoteStatusIndicator(`${D(8923, null, Bpn(e, h6.REMOTE_STATUS_LABEL_MAX_LENGTH))}`, void 0, void 0, !0);
          break;
        case "disconnected":
          this.renderRemoteStatusIndicator(`$(alert) ${D(8924, null, Bpn(e, h6.REMOTE_STATUS_LABEL_MAX_LENGTH))}`);
          break;
        default:
          {
            const n = new zg("", {
                isTrusted: !0,
                supportThemeIcons: !0
              }),
              i = this.labelService.getHostTooltip(Mt.vscodeRemote, this.remoteAuthority);
            i ? n.appendMarkdown(i) : n.appendText(D(8925, null, e)), this.renderRemoteStatusIndicator(`$(remote) ${Bpn(e, h6.REMOTE_STATUS_LABEL_MAX_LENGTH)}`, n);
          }
      }
      return;
    }
    if (this.virtualWorkspaceLocation) {
      const e = this.labelService.getHostLabel(this.virtualWorkspaceLocation.scheme, this.virtualWorkspaceLocation.authority);
      if (e) {
        const n = new zg("", {
            isTrusted: !0,
            supportThemeIcons: !0
          }),
          i = this.labelService.getHostTooltip(this.virtualWorkspaceLocation.scheme, this.virtualWorkspaceLocation.authority);
        i ? n.appendMarkdown(i) : n.appendText(D(8926, null, e)), (!ih || this.remoteAuthority) && (n.appendMarkdown(`

`), n.appendMarkdown(D(8927, null, `command:${jag}`))), this.renderRemoteStatusIndicator(`$(remote) ${Bpn(e, h6.REMOTE_STATUS_LABEL_MAX_LENGTH)}`, n);
        return;
      }
    }
    this.renderRemoteStatusIndicator("$(remote)", D(8928, null));
  }
  renderRemoteStatusIndicator(t, e, n, i) {
    const {
        text: r,
        tooltip: s,
        ariaLabel: o
      } = this.withNetworkStatus(t, e, i),
      a = {
        name: D(8929, null),
        kind: this.networkState === "offline" ? "offline" : "remote",
        ariaLabel: o,
        text: r,
        showProgress: i,
        tooltip: s,
        command: n ?? h6.REMOTE_ACTIONS_COMMAND_ID
      };
    this.remoteStatusEntry ? this.remoteStatusEntry.update(a) : this.remoteStatusEntry = this.statusbarService.addEntry(a, "status.host", 0, Number.POSITIVE_INFINITY);
  }
  withNetworkStatus(t, e, n) {
    let i = t,
      r = e,
      s = sJo(i);
    function o() {
      return !n && t.startsWith("$(remote)") ? t.replace("$(remote)", "$(alert)") : t;
    }
    switch (this.networkState) {
      case "offline":
        {
          const a = D(8930, null);
          i = o(), r = this.appendTooltipLine(r, a), s = `${s}, ${a}`;
          break;
        }
      case "high-latency":
        i = o(), r = this.appendTooltipLine(r, D(8931, null, vat.latency?.current?.toFixed(2), vat.latency?.average?.toFixed(2)));
        break;
    }
    return {
      text: i,
      tooltip: r,
      ariaLabel: s
    };
  }
  appendTooltipLine(t, e) {
    let n;
    return typeof t == "string" ? n = new zg(t, {
      isTrusted: !0,
      supportThemeIcons: !0
    }) : n = t ?? new zg("", {
      isTrusted: !0,
      supportThemeIcons: !0
    }), n.value.length > 0 && n.appendMarkdown(`

`), n.appendMarkdown(e), n;
  }
  async installExtension(t, e) {
    try {
      await this.extensionsWorkbenchService.install(t, {
        isMachineScoped: !1,
        donotIncludePackAndDependencies: !1,
        context: {
          [zrs]: !0
        }
      });
    } catch (n) {
      if (!this.lifecycleService.willShutdown) {
        const {
          confirmed: i
        } = await this.dialogService.confirm({
          type: Wa.Error,
          message: D(8932, null, e),
          detail: n && !Ra(n) ? Gg(n) : void 0,
          primaryButton: D(8933, null)
        });
        if (i) return this.installExtension(t, e);
      }
      throw n;
    }
  }
  async runRemoteStartCommand(t, e) {
    await tQy(async () => {
      const n = await this.extensionService.getExtension(t);
      if (!n) throw Error("Failed to find installed remote extension");
      return n;
    }, 300, 10), this.commandService.executeCommand(e);
  }
  showRemoteMenu() {
    const t = s => {
        if (s.item.category) return typeof s.item.category == "string" ? s.item.category : s.item.category.value;
      },
      e = () => {
        if (this.remoteAuthority) return new RegExp(`^remote_\\d\\d_${xFe(this.remoteAuthority)}_`);
        if (this.virtualWorkspaceLocation) return new RegExp(`^virtualfs_\\d\\d_${this.virtualWorkspaceLocation.scheme}_`);
      },
      n = () => {
        let s = this.getRemoteMenuActions(!0);
        const o = [],
          a = e();
        a && (s = s.sort((d, h) => {
          const p = a.test(d[0]),
            f = a.test(h[0]);
          return p !== f ? p ? -1 : 1 : d[0] !== "" && h[0] === "" ? -1 : d[0] === "" && h[0] !== "" ? 1 : d[0].localeCompare(h[0]);
        }));
        let l;
        for (const d of s) {
          let h = !1;
          for (const p of d[1]) if (p instanceof cF) {
            if (!h) {
              const g = t(p);
              g !== l && (o.push({
                type: "separator",
                label: g
              }), l = g), h = !0;
            }
            const f = typeof p.item.title == "string" ? p.item.title : p.item.title.value;
            o.push({
              type: "item",
              id: p.item.id,
              label: f
            });
          }
        }
        if (this.configurationService.getValue("workbench.remoteIndicator.showExtensionRecommendations") && this.extensionGalleryService.isEnabled() && this.remoteMetadataInitialized) {
          const d = [];
          for (const h of this.remoteExtensionMetadata) if (!h.installed && h.isPlatformCompatible) {
            const p = h.startConnectLabel,
              f = [{
                iconClass: ni.asClassName(cTI),
                tooltip: D(8934, null)
              }];
            d.push({
              type: "item",
              id: h.id,
              label: p,
              buttons: f
            });
          }
          o.push({
            type: "separator",
            label: D(8935, null)
          }), o.push(...d);
        }
        o.push({
          type: "separator"
        });
        const u = o.length;
        return h6.SHOW_CLOSE_REMOTE_COMMAND_ID && (this.remoteAuthority ? (o.push({
          type: "item",
          id: h6.CLOSE_REMOTE_COMMAND_ID,
          label: D(8936, null)
        }), this.connectionState === "disconnected" && o.push({
          type: "item",
          id: lkb.ID,
          label: D(8937, null)
        })) : this.virtualWorkspaceLocation && o.push({
          type: "item",
          id: h6.CLOSE_REMOTE_COMMAND_ID,
          label: D(8938, null)
        })), o.length === u && o.pop(), o;
      },
      i = new Pt(),
      r = i.add(this.quickInputService.createQuickPick({
        useSeparators: !0
      }));
    r.placeholder = D(8939, null), r.items = n(), r.sortByLabel = !1, r.canSelectMany = !1, i.add(sn.once(r.onDidAccept)(async s => {
      const o = r.selectedItems;
      if (o.length === 1) {
        const a = o[0].id,
          l = this.remoteExtensionMetadata.find(c => am.equals(c.id, a));
        if (l) {
          r.items = [], r.busy = !0, r.placeholder = D(8940, null);
          try {
            await this.installExtension(l.id, o[0].label);
          } catch {
            return;
          } finally {
            r.hide();
          }
          await this.runRemoteStartCommand(l.id, l.startCommand);
        } else this.commandService.executeCommand(a), r.hide();
      }
    })), i.add(sn.once(r.onDidTriggerItemButton)(async s => {
      const o = this.remoteExtensionMetadata.find(a => am.equals(a.id, s.item.id));
      o && (await this.openerService.open(st.parse(o.helpLink)));
    })), i.add(this.legacyIndicatorMenu.onDidChange(() => r.items = n())), i.add(this.remoteIndicatorMenu.onDidChange(() => r.items = n())), i.add(r.onDidHide(() => i.dispose())), this.remoteMetadataInitialized || (r.busy = !0, this._register(this.onDidChangeEntries(() => {
      r.busy = !1, r.items = n();
    }))), r.show();
  }
};
h6.ID = "workbench.contrib.remoteStatusIndicator", h6.REMOTE_ACTIONS_COMMAND_ID = "workbench.action.remote.showMenu", h6.CLOSE_REMOTE_COMMAND_ID = "workbench.action.remote.close", h6.SHOW_CLOSE_REMOTE_COMMAND_ID = !ih, h6.INSTALL_REMOTE_EXTENSIONS_ID = "workbench.action.remote.extensions", h6.REMOTE_STATUS_LABEL_MAX_LENGTH = 40, h6.REMOTE_CONNECTION_LATENCY_SCHEDULER_DELAY = 60 * 1e3, h6.REMOTE_CONNECTION_LATENCY_SCHEDULER_FIRST_RUN_DELAY = 10 * 1e3, h6 = Ae([F(0, zD), F(1, wX), F(2, Kp), F(3, Dr), F(4, Db), F(5, Pl), F(6, sr), F(7, nd), F(8, Fh), F(9, EF), F(10, Ec), F(11, kr), F(12, Ni), F(13, $D), F(14, _c), F(15, hL), F(16, O$), F(17, ud), F(18, Cp), F(19, oc), F(20, fi)], h6), Ui.as(_p.Configuration).registerConfiguration({
  ...Kpe,
  properties: {
    "workbench.remoteIndicator.showExtensionRecommendations": {
      type: "boolean",
      markdownDescription: D(8941, null),
      default: !0
    }
  }
}), E(), If(), ao(), Lt(), kc(), bd(), er(), au(), _d(), rb();
var uTI = "remote.unsupportedConnectionChoice",
  yJc = class {
    constructor(t, e, n, i, r, s, o, a) {
      this._remoteAgentService = t, this._environmentService = e, this.bannerService = n, this.dialogService = i, this.openerService = r, this.hostService = s, this.storageService = o, this.productService = a, this._environmentService.remoteAuthority && this._checkInitialRemoteConnectionHealth();
    }
    async _confirmConnection() {
      let t;
      (r => {
        r[r.Allow = 1] = "Allow", r[r.LearnMore = 2] = "LearnMore", r[r.Cancel = 0] = "Cancel";
      })(t || (t = {}));
      const {
        result: e,
        checkboxChecked: n
      } = await this.dialogService.prompt({
        type: Wa.Warning,
        message: D(8883, null, this.productService.nameLong),
        buttons: [{
          label: D(8884, null),
          run: () => 1
        }, {
          label: D(8885, null),
          run: async () => (await this.openerService.open("https://aka.ms/vscode-remote/faq/old-linux"), 2)
        }],
        cancelButton: {
          run: () => 0
        },
        checkbox: {
          label: D(8886, null)
        }
      });
      if (e === 2) return await this._confirmConnection();
      const i = e === 1;
      return i && n && this.storageService.store(`${uTI}.${this._environmentService.remoteAuthority}`, i, 0, 1), i;
    }
    async _checkInitialRemoteConnectionHealth() {
      try {
        await this._remoteAgentService.getRawEnvironment();
      } catch {}
    }
  };
yJc = Ae([F(0, Fh), F(1, cs), F(2, mzs), F(3, ud), F(4, oc), F(5, Ec), F(6, yi), F(7, _c)], yJc), E(), gE(), Ve(), Xi(), wr(), xv(), Kvs(), ume(), Ss(), Xn(), PO();
var dTI = /https?:\/\/[^\s"'<>]+/ig;
function h6b(t) {
  for (const e of t.matchAll(dTI)) {
    const n = e[0].replace(/[)\],.;'"]+$/, ""),
      i = Yxn(n);
    if (i !== void 0) try {
      const r = new URL(OEi(n));
      if (r.username !== "" || r.password !== "" || r.pathname !== "" && r.pathname !== "/" || r.search !== "" || r.hash !== "") continue;
      return {
        url: r.origin + "/",
        port: i
      };
    } catch {}
  }
  return null;
}
function p6b(t) {
  if (!(!t || t.isDisposed || t.line < 0)) return t.line;
}
var hTI = class extends at {
    constructor(t, e) {
      super(), this.outputStartLine = t, this.baseline = e, this.servedPorts = this._register(new ua());
    }
  },
  pTI = class {
    constructor(t, e) {
      this.listeners = t, this.viewportScanDelayer = e, this.commandEpoch = new ei();
    }
    dispose() {
      x1(this.commandEpoch, this.listeners, this.viewportScanDelayer);
    }
  },
  A$n = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.logService = t, this.terminalService = e, this.openBrowserUrlsService = n, this.analyticsService = i, this.resourceOwnershipService = r, this.workspaceContextService = s, this.terminalStates = this._register(new ua()), this.logService.info("OpenInBrowserWatcher: Initializing terminal log watcher"), e.instances.forEach(o => {
        this.registerTerminalInstance(o);
      }), this._register(e.onDidCreateInstance(o => {
        this.registerTerminalInstance(o);
      })), this._register(e.onDidDisposeInstance(o => {
        this.terminalStates.deleteAndDispose(o);
      }));
    }
    registerTerminalInstance(t) {
      this.logService.trace(`OpenInBrowserWatcher: Registering terminal instance: ${t.title}`);
      const e = new Pt(),
        n = new pTI(e, new OI(200));
      this.terminalStates.set(t, n), e.add(t.onData(() => this.onTerminalData(t))), e.add(t.capabilities.onDidAddCapability(r => {
        r.id === 2 && this.registerCommandDetection(t, n, r.capability);
      })), e.add(t.capabilities.onDidRemoveCapability(r => {
        r.id === 2 && (n.commandEpoch.clear(), n.promptBaseline = void 0);
      }));
      const i = t.capabilities.get(2);
      i && this.registerCommandDetection(t, n, i);
    }
    registerCommandDetection(t, e, n) {
      e.promptBaseline = this.openBrowserUrlsService.captureLocalListeningPorts(), e.listeners.add(n.onCommandExecuted(i => {
        const r = p6b(i.executedMarker) ?? p6b(n.currentCommand?.commandExecutedMarker);
        if (r === void 0) {
          e.commandEpoch.clear();
          return;
        }
        e.commandEpoch.value = new hTI(r, this.resolvePromptBaseline(e.promptBaseline)), e.lastDetectedUrl = void 0, e.probeRetry = void 0;
      })), e.listeners.add(n.onCommandFinished(() => {
        e.commandEpoch.clear(), e.promptBaseline = this.openBrowserUrlsService.captureLocalListeningPorts();
      }));
    }
    async resolvePromptBaseline(t) {
      if (!t) return {
        status: "unavailable"
      };
      const e = await t;
      return e.status === "complete" ? e : {
        status: "unavailable"
      };
    }
    onTerminalData(t) {
      const e = this.terminalStates.get(t);
      if (!e) return;
      const n = e.probeRetry !== void 0;
      e.probeRetry = void 0, !(!n && e.viewportScanDelayer.isTriggered()) && e.viewportScanDelayer.trigger(() => this.processTerminalViewport(t)).catch(() => {});
    }
    async processTerminalViewport(t) {
      const e = this.terminalStates.get(t);
      if (!e) return;
      const n = e.commandEpoch.value;
      if (!n) {
        e.lastDetectedUrl = void 0, e.probeRetry = void 0;
        return;
      }
      const i = this.getViewportLines(t),
        r = t.xterm?.raw.buffer.active.baseY ?? 0,
        s = Math.max(0, n.outputStartLine - r);
      let o = null;
      for (let d = i.length - 1; d >= s; d--) {
        const h = i[d];
        if (!h.trim()) continue;
        const p = h6b(h);
        if (p) {
          o = p;
          break;
        }
      }
      if (!o) {
        e.lastDetectedUrl = void 0, e.probeRetry = void 0;
        return;
      }
      if (e.lastDetectedUrl === o.url) return;
      const a = await n.baseline;
      if (this.terminalStates.get(t) !== e || e.commandEpoch.value !== n) return;
      if (a.status !== "complete" || a.ports.includes(o.port)) {
        e.lastDetectedUrl = o.url, e.probeRetry = void 0;
        return;
      }
      const l = await this.openBrowserUrlsService.captureLocalListeningPorts();
      if (this.terminalStates.get(t) !== e || e.commandEpoch.value !== n) return;
      if (l.status !== "complete") {
        this.scheduleProbeRetry(t, e, o.url);
        return;
      }
      if (!l.ports.includes(o.port)) {
        this.scheduleProbeRetry(t, e, o.url);
        return;
      }
      n.servedPorts.has(o.port) || n.servedPorts.set(o.port, this.resourceOwnershipService.claimServedPort(o.port, this.workspaceContextService.getWorkspace().id));
      const c = {
          isValid: () => this.terminalStates.get(t) === e && e.commandEpoch.value === n
        },
        u = await this.openBrowserUrlsService.setLatestUrl(o.url, {
          guard: c,
          ownerAgentId: this.resourceOwnershipService.getTerminalOwner(t.instanceId)
        });
      if (!(this.terminalStates.get(t) !== e || e.commandEpoch.value !== n)) {
        switch (u) {
          case "probing":
            e.viewportScanDelayer.trigger(() => this.processTerminalViewport(t), 1e3).catch(() => {});
            return;
          case "retry":
            this.scheduleProbeRetry(t, e, o.url);
            return;
          case "stale":
            return;
          case "settled":
            break;
          default:
            QL(u);
        }
        e.lastDetectedUrl = o.url, e.probeRetry?.url === o.url && (e.probeRetry = void 0), this.logService.info(`OpenInBrowserWatcher: Detected command-owned local web server at ${o.url}`), this.analyticsService.trackEvent("remote.browser_detected", {
          pattern_name: "command-port-epoch"
        });
      }
    }
    scheduleProbeRetry(t, e, n) {
      if (e.probeRetry?.url !== n && (e.probeRetry = {
        url: n,
        remaining: 3
      }), e.probeRetry.remaining === 0) return;
      e.probeRetry.remaining--;
      const r = 1e3 * 2 ** (3 - e.probeRetry.remaining - 1);
      e.viewportScanDelayer.trigger(() => this.processTerminalViewport(t), r).catch(() => {});
    }
    getViewportLines(t) {
      const e = t.xterm;
      if (!e) return [];
      const n = e.raw.buffer.active;
      return e.getBufferLines(n.baseY, n.baseY + e.raw.rows);
    }
  };
A$n.ID = "openInBrowserChecker", A$n = Ae([F(0, Ni), F(1, uy), F(2, wMi), F(3, Zr), F(4, FG), F(5, kr)], A$n);
var KXi = Ui.as(gf.Workbench);
Wo(qXi.ID, qXi, Ho.BlockRestore), Wo(zXi.ID, zXi, Ho.BlockRestore), Wo(VXi.ID, VXi, Ho.Eventually, {
  disableInGlass: !0
}), Wo(h6.ID, h6, Ho.BlockStartup, {
  disableInGlass: !0
}), KXi.registerWorkbenchContribution(Ajc, 3, {
  disableInGlass: !0
}), KXi.registerWorkbenchContribution(Rjc, 4), KXi.registerWorkbenchContribution(Pjc, 4), KXi.registerWorkbenchContribution(bJc, 4), KXi.registerWorkbenchContribution(yJc, 3), Wo(A$n.ID, A$n, Ho.Eventually, {
  disableInGlass: !0
}), E(), Ve(), sa(), If(), Xi(), E(), Ve(), Xi(), rp(), Lk(), g_();
var SJc = class extends at {
  constructor(t, e, n, i) {
    super(), this.logService = e, this.metricsService = n, this.aiServerConfigService = i, this._channel = t, this._isDevUser = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers, this._subscribeToPushEvents();
  }
  _subscribeToPushEvents() {
    const t = this._channel.listen("onDidCollectMetrics");
    this._register(t(e => {
      for (const n of e.readings) this._handlePerformanceReading(n);
    }));
  }
  _handlePerformanceReading(t) {
    if (this._isDevUser) i2("cursor.remote.performance.reading", this._flattenPerformanceReading(t));else {
      const {
          process: e,
          memory: n,
          cpuPct: i,
          tags: r
        } = t,
        s = `cursor.remote.${e}`;
      if (n) {
        const {
          rssMB: o,
          heapUsedMB: a,
          heapTotalMB: l,
          externalMB: c,
          arrayBuffersMB: u
        } = n;
        o && this.metricsService.distribution({
          stat: `${s}.memory.rssMB`,
          value: o,
          tags: r
        }), a && this.metricsService.distribution({
          stat: `${s}.memory.heapUsedMB`,
          value: a,
          tags: r
        }), l && this.metricsService.distribution({
          stat: `${s}.memory.heapTotalMB`,
          value: l,
          tags: r
        }), c && this.metricsService.distribution({
          stat: `${s}.memory.externalMB`,
          value: c,
          tags: r
        }), u && this.metricsService.distribution({
          stat: `${s}.memory.arrayBuffersMB`,
          value: u,
          tags: r
        });
      }
      i && this.metricsService.distribution({
        stat: `${s}.cpuPct`,
        value: i,
        tags: r
      });
    }
  }
  _flattenPerformanceReading(t) {
    const {
      memory: e,
      cpuPct: n,
      tags: i
    } = t;
    return {
      "memory.rssMB": e?.rssMB,
      "memory.heapUsedMB": e?.heapUsedMB,
      "memory.heapTotalMB": e?.heapTotalMB,
      "memory.externalMB": e?.externalMB,
      "memory.arrayBuffersMB": e?.arrayBuffersMB,
      cpuPct: n,
      ...i
    };
  }
  async startCollection() {
    try {
      await this._channel.call("startCollection");
    } catch (t) {
      this.logService.error("[RemotePerformance] Failed to start remote performance monitoring:", t);
    }
  }
  async stopCollection() {
    try {
      await this._channel.call("stopCollection");
    } catch (t) {
      this.logService.error("[RemotePerformance] Failed to stop remote performance monitoring:", t);
    }
  }
  async pushReading(t) {
    try {
      await this._channel.call("pushReading", t);
    } catch (e) {
      this.logService.error("[RemotePerformance] Failed to record reading:", e);
    }
  }
};
SJc = Ae([F(1, Ni), F(2, Mh), F(3, Fy)], SJc), rp(), Lk();
var YXi = class extends at {
  constructor(t, e, n, i) {
    super(), this.remoteAgentService = t, this.logService = e, this.metricsService = n, this.aiServerConfigService = i, this._initializeRemotePerformanceTelemetry();
  }
  async _initializeRemotePerformanceTelemetry() {
    const t = this.remoteAgentService.getConnection();
    if (t) try {
      const e = t.getChannel("remotePerformanceTelemetry");
      this._telemetryClient = this._register(new SJc(e, this.logService, this.metricsService, this.aiServerConfigService)), await this._telemetryClient.startCollection();
    } catch (e) {
      this.logService.error("[RemotePerformanceTelemetryContribution] Failed to initialize remote performance telemetry:", e);
    }
  }
  dispose() {
    this._telemetryClient && this._telemetryClient.stopCollection().catch(t => this.logService.error("Error stopping performance telemetry collection:", t)), super.dispose();
  }
};
YXi.ID = "workbench.contrib.remotePerformanceTelemetry", YXi = Ae([F(0, Fh), F(1, Ni), F(2, Mh), F(3, Fy)], YXi), Wo(YXi.ID, YXi, Ho.AfterRestored), E(), E(), Lt(), E(), Fd(), id(), ds();
var m6b = class Moo {
  constructor(e) {
    Object.keys(Moo._grammars).length || this.fillModeScopeMap(e);
  }
  fillModeScopeMap(e) {
    e.forEach(n => {
      n.value.forEach(i => {
        i.language && i.scopeName && (Moo._grammars[i.language] = i.scopeName);
      });
    });
  }
  getGrammar(e) {
    return Moo._grammars[e];
  }
};
m6b._grammars = {};
var mTI = m6b,
  f6b = class Yfy extends xu {
    constructor(e) {
      super(e), this._lastGrammarContributions = null, this._lastExtensionService = null, this.emmetActionName = e.actionName;
    }
    _withGrammarContributions(e) {
      return this._lastExtensionService !== e && (this._lastExtensionService = e, this._lastGrammarContributions = e.readExtensionPointContributions(zpt).then(n => new mTI(n))), this._lastGrammarContributions || Promise.resolve(null);
    }
    run(e, n) {
      const i = e.get(nd),
        r = e.get(sr);
      return this._withGrammarContributions(i).then(s => {
        if (this.id === "editor.emmet.action.expandAbbreviation" && s) return r.executeCommand("emmet.expandAbbreviation", Yfy.getLanguage(n, s));
      });
    }
    static getLanguage(e, n) {
      const i = e.getModel(),
        r = e.getSelection();
      if (!i || !r) return null;
      const s = r.getStartPosition();
      i.tokenization.tokenizeIfCheap(s.lineNumber);
      const a = i.getLanguageIdAtPosition(s.lineNumber, s.column).split(".").pop();
      return a ? {
        language: a,
        parentMode: (() => {
          const c = n.getGrammar(a);
          if (!c) return a;
          const u = c.split(".");
          if (u.length < 2) return a;
          for (let d = 1; d < u.length; d++) {
            const h = u[u.length - d];
            if (this.emmetSupportedModes.indexOf(h) !== -1) return h;
          }
          return a;
        })()
      } : null;
    }
  };
f6b.emmetSupportedModes = ["html", "css", "xml", "xsl", "haml", "jade", "jsx", "slim", "scss", "sass", "less", "stylus", "styl", "svg"];
var fTI = f6b;
Fd(), hf(), Oa(), Vi(), ss();
var gTI = class extends fTI {
  constructor() {
    super({
      id: "editor.emmet.action.expandAbbreviation",
      label: xt(6189, "Emmet: Expand Abbreviation"),
      precondition: ui.writable,
      actionName: "expand_abbreviation",
      kbOpts: {
        primary: Xe.Tab,
        kbExpr: ft.and(ui.editorTextFocus, ui.tabDoesNotMoveFocus, ft.has("config.emmet.triggerExpansionOnTab")),
        weight: 100
      },
      menuOpts: {
        menuId: Nt.MenubarEditMenu,
        group: "5_insert",
        title: D(6188, null),
        order: 3
      }
    });
  }
};
Il(gTI), E(), To(), sa(), E(), Ve(), Js(), Bf(), kt(), oT(), ds(), g1();
var g6b = "editor.action.fixInAgent",
  kJc = class {
    constructor(t) {
      this._markerService = t;
    }
    provideCodeActions(t, e, n, i) {
      if (n.only !== dS.QuickFix.value && n.only !== void 0) return;
      const r = this._markerService.read({
        resource: t.uri
      }).filter(o => {
        if (o.severity !== Qu.Error) return !1;
        const a = new zt(o.startLineNumber, o.startColumn, o.endLineNumber, o.endColumn);
        return zt.areIntersectingOrTouching(a, e);
      });
      if (r.length === 0) return;
      const s = [];
      for (const o of r) {
        const a = new zt(o.startLineNumber, o.startColumn, o.endLineNumber, o.endColumn);
        s.push({
          title: "Fix in Agent",
          kind: dS.QuickFix.value,
          diagnostics: [{
            severity: o.severity,
            message: o.message,
            startLineNumber: o.startLineNumber,
            startColumn: o.startColumn,
            endLineNumber: o.endLineNumber,
            endColumn: o.endColumn,
            source: o.source,
            code: o.code
          }],
          command: {
            id: g6b,
            title: "Fix in Agent",
            arguments: [t.uri.toString(), o.message, a]
          }
        });
      }
      return {
        actions: s,
        dispose() {}
      };
    }
  };
kJc = Ae([F(0, q3)], kJc);
var gZs = class {
  constructor(t, e, n) {
    this._disposables = new Pt(), this._disposables.add(us.registerCommand(g6b, (i, r, s, o) => {
      n.fixLinterErrorWithAI({
        errorMessage: s,
        editorUri: r,
        range: o,
        addToCurrent: !0
      });
    })), this._disposables.add(e.codeActionProvider.register("*", t.createInstance(kJc)));
  }
  dispose() {
    this._disposables.dispose();
  }
};