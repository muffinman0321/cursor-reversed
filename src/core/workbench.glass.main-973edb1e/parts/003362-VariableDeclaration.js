var y0b = b0b,
  S0b = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      super(), this.terminalService = t, this.notificationService = e, this.openerService = n, this.externalOpenerService = i, this.remoteExplorerService = r, this.configurationService = s, this.debugService = o, this.tunnelService = a, this.hostService = l, this.logService = c, this.contextKeyService = u, this.privilegedOnly = d, this.notifier = new y0b(e, r, n, i, a, l, c, u), this._register(s.onDidChangeConfiguration(h => {
        h.affectsConfiguration(L1e) && this.tryStartStopUrlFinder();
      })), this.portsFeatures = this._register(this.remoteExplorerService.onEnabledPortsFeatures(() => {
        this.tryStartStopUrlFinder();
      })), this.tryStartStopUrlFinder(), s.getValue(y8e) === rKs && this._register(this.tunnelService.onTunnelClosed(h => this.notifier.hide([h.port])));
    }
    tryStartStopUrlFinder() {
      this.configurationService.getValue(L1e) ? this.startUrlFinder() : this.stopUrlFinder();
    }
    startUrlFinder() {
      !this.urlFinder && this.remoteExplorerService.portsFeaturesEnabled !== _Un.AdditionalFeatures || (this.portsFeatures?.dispose(), this.urlFinder = this._register(new FGE(this.terminalService, this.debugService)), this._register(this.urlFinder.onDidMatchLocalUrl(async t => {
        if (zU(this.remoteExplorerService.tunnelModel.detected, t.host, t.port)) return;
        const e = (await this.remoteExplorerService.tunnelModel.getAttributes([t]))?.get(t.port);
        if (e?.onAutoForward === g3t.Ignore || this.privilegedOnly() && !this.tunnelService.isPortPrivileged(t.port)) return;
        const n = await this.remoteExplorerService.forward({
          remote: t,
          source: eKs
        }, e ?? null);
        n && typeof n != "string" && this.notifier.doAction([n]);
      })));
    }
    stopUrlFinder() {
      this.urlFinder && (this.urlFinder.dispose(), this.urlFinder = void 0);
    }
  },
  k0b = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(), this.config = t, this.unforwardOnly = e, this.alreadyAutoForwarded = n, this.needsInitialCandidates = i, this.configurationService = r, this.remoteExplorerService = s, this.notificationService = o, this.openerService = a, this.externalOpenerService = l, this.tunnelService = c, this.hostService = u, this.logService = d, this.contextKeyService = h, this.candidateListener = this._register(new ei()), this.autoForwarded = new Set(), this.notifiedOnly = new Set(), this.initialCandidates = new Set(), this.portsFeatures = this._register(new ei()), this.notifier = new y0b(o, s, a, l, c, u, d, h), n?.forEach(p => this.autoForwarded.add(p)), this.initialize();
    }
    get forwarded() {
      return this.autoForwarded;
    }
    async initialize() {
      this.remoteExplorerService.tunnelModel.environmentTunnelsSet || (await new Promise(t => this.remoteExplorerService.tunnelModel.onEnvironmentTunnelsSet(() => t()))), !this._store.isDisposed && (this._register(this.configurationService.onDidChangeConfiguration(async t => {
        t.affectsConfiguration(L1e) && (await this.startStopCandidateListener());
      })), this.portsFeatures.value = this.remoteExplorerService.onEnabledPortsFeatures(async () => {
        await this.startStopCandidateListener();
      }), this.startStopCandidateListener());
    }
    async startStopCandidateListener() {
      this.configurationService.getValue(L1e) ? await this.startCandidateListener() : this.stopCandidateListener();
    }
    stopCandidateListener() {
      this.candidateListener.clear();
    }
    async startCandidateListener() {
      this.candidateListener.value || this.remoteExplorerService.portsFeaturesEnabled !== _Un.AdditionalFeatures || (this.portsFeatures.clear(), await this.setInitialCandidates(), !this._store.isDisposed && this.configurationService.getValue(L1e) && (this.candidateListener.value = this.remoteExplorerService.tunnelModel.onCandidatesChanged(this.handleCandidateUpdate, this)));
    }
    async setInitialCandidates() {
      if (!this.needsInitialCandidates) {
        this.logService.debug("ForwardedPorts: (ProcForwarding) Not setting initial candidates");
        return;
      }
      let t = this.remoteExplorerService.tunnelModel.candidatesOrUndefined;
      t || (await new Promise(e => this.remoteExplorerService.tunnelModel.onCandidatesChanged(() => e())), t = this.remoteExplorerService.tunnelModel.candidates);
      for (const e of t) this.initialCandidates.add(WC(e.host, e.port));
      this.logService.debug(`ForwardedPorts: (ProcForwarding) Initial candidates set to ${t.map(e => e.port).join(", ")}`);
    }
    async forwardCandidates() {
      let t;
      const e = [];
      this.logService.trace(`ForwardedPorts: (ProcForwarding) Attempting to forward ${this.remoteExplorerService.tunnelModel.candidates.length} candidates`);
      for (const n of this.remoteExplorerService.tunnelModel.candidates) {
        if (!n.detail) {
          this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} missing detail`);
          continue;
        }
        t || (t = await this.remoteExplorerService.tunnelModel.getAttributes(this.remoteExplorerService.tunnelModel.candidates));
        const i = t?.get(n.port),
          r = WC(n.host, n.port);
        if (this.initialCandidates.has(r) && i?.onAutoForward === void 0 && !this.config.isBackgroundComposer || this.notifiedOnly.has(r) || this.autoForwarded.has(r)) continue;
        const s = zU(this.remoteExplorerService.tunnelModel.forwarded, n.host, n.port);
        if (zU(this.remoteExplorerService.tunnelModel.detected, n.host, n.port)) continue;
        if (i?.onAutoForward === g3t.Ignore) {
          this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} is ignored`);
          continue;
        }
        const o = await this.remoteExplorerService.forward({
          remote: n,
          source: eKs
        }, i ?? null);
        !s && o ? (this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} has been forwarded`), this.autoForwarded.add(r)) : o && (this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} has been notified`), this.notifiedOnly.add(r)), o && typeof o != "string" && e.push(o);
      }
      if (this.logService.trace(`ForwardedPorts: (ProcForwarding) Forwarded ${e.length} candidates`), e.length !== 0) return e;
    }
    async handleCandidateUpdate(t) {
      const e = [];
      let n;
      if (this.unforwardOnly) {
        n = new Map();
        for (const r of this.remoteExplorerService.tunnelModel.forwarded.entries()) r[1].source.source === Jrn.Auto && n.set(r[0], r[1]);
      } else n = new Map(this.autoForwarded.entries());
      for (const r of t) {
        const s = r[0];
        let o = r[1];
        const a = zU(n, o.host, o.port);
        a ? (typeof a == "string" ? this.autoForwarded.delete(s) : o = {
          host: a.remoteHost,
          port: a.remotePort
        }, await this.remoteExplorerService.close(o, N1e.AutoForwardEnd), e.push(o.port)) : this.notifiedOnly.has(s) ? (this.notifiedOnly.delete(s), e.push(o.port)) : this.initialCandidates.has(s) && this.initialCandidates.delete(s);
      }
      if (this.unforwardOnly) return;
      e.length > 0 && (await this.notifier.hide(e));
      const i = await this.forwardCandidates();
      i && (await this.notifier.doAction(i));
    }
  };
gL(), E(), qn(), fo(), qt(), Ve(), ss(), ur(), Vi(), wg(), kt(), nu(), kc(), sb(), er(), jl(), l9e(), dk(), YT(), fye(), id(), f1();
var Mjc = {
    webviewState: "webviewState"
  },
  KKs = class extends lQe {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
      super({
        ...t,
        titleMenuId: Nt.ViewTitle,
        showActions: Vkb.WhenExpanded
      }, s, i, e, n, c, r, o, l, a), this.activityService = u, this.extensionService = d, this.progressService = h, this.storageService = p, this.viewService = f, this.webviewService = g, this.webviewViewService = _, this._webview = this._register(new ei()), this._webviewDisposables = this._register(new Pt()), this._activated = !1, this.activity = this._register(new ei()), this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDispose = this._register(new Ze()), this.onDispose = this._onDispose.event, this.extensionId = t.fromExtensionId, this.defaultTitle = this.title, this.memento = new lme(`webviewView.${this.id}`, p), this.viewState = this.memento.getMemento(1, 1), this._register(this.onDidChangeBodyVisibility(() => this.updateTreeVisibility())), this._register(this.webviewViewService.onNewResolverRegistered(b => {
        b.viewType === this.id && this.updateTreeVisibility();
      })), this.updateTreeVisibility();
    }
    static getOriginStore(t) {
      return this._originStore ??= new LDn("webviewViews.origins", t), this._originStore;
    }
    dispose() {
      this._onDispose.fire(), super.dispose();
    }
    focus() {
      super.focus(), this._webview.value?.focus();
    }
    renderBody(t) {
      super.renderBody(t), this._container = t, this._rootContainer = void 0, this.layoutWebview();
    }
    saveState() {
      this._webview.value && (this.viewState[Mjc.webviewState] = this._webview.value.state), this.memento.saveMemento(), super.saveState();
    }
    updateTreeVisibility() {
      this.isBodyVisible() ? (this.activate(), this._webview.value?.claim(this, Qr(this.element), void 0)) : this._webview.value?.release(this);
    }
    activate() {
      if (this._activated) return;
      this._activated = !0;
      const t = this.extensionId ? KKs.getOriginStore(this.storageService).getOrigin(this.id, this.extensionId) : void 0,
        e = this.webviewService.createWebviewOverlay({
          origin: t,
          providedViewType: this.id,
          title: this.title,
          options: {
            purpose: "webviewView"
          },
          contentOptions: {},
          extension: this.extensionId ? {
            id: this.extensionId
          } : void 0
        });
      e.state = this.viewState[Mjc.webviewState], this._webview.value = e, this.layoutWebview(), this._webviewDisposables.add(On(() => {
        this._webview.value?.release(this);
      })), this._webviewDisposables.add(e.onDidUpdateState(() => {
        this.viewState[Mjc.webviewState] = e.state;
      }));
      for (const i of [Mr.DRAG, Mr.DRAG_END, Mr.DRAG_ENTER, Mr.DRAG_LEAVE, Mr.DRAG_START]) this._webviewDisposables.add(si(this._webview.value.container, i, r => {
        r.preventDefault(), r.stopImmediatePropagation(), this.dropTargetElement.dispatchEvent(new DragEvent(r.type, r));
      }));
      this._webviewDisposables.add(new $fb(Qr(this.element), () => this._webview.value));
      const n = this._webviewDisposables.add(new Al());
      this.withProgress(async () => {
        await this.extensionService.activateByEvent(`onView:${this.id}`);
        const i = this,
          r = {
            webview: e,
            onDidChangeVisibility: this.onDidChangeBodyVisibility,
            onDispose: this.onDispose,
            get title() {
              return i.setTitle;
            },
            set title(s) {
              i.updateTitle(s);
            },
            get description() {
              return i.titleDescription;
            },
            set description(s) {
              i.updateTitleDescription(s);
            },
            get badge() {
              return i.badge;
            },
            set badge(s) {
              i.updateBadge(s);
            },
            dispose: () => {
              this._activated = !1, this._webview.clear(), this._webviewDisposables.clear();
            },
            show: s => {
              this.viewService.openView(this.id, !s);
            }
          };
        await this.webviewViewService.resolve(this.id, r, n.token);
      });
    }
    updateTitle(t) {
      this.setTitle = t, super.updateTitle(typeof t == "string" ? t : this.defaultTitle);
    }
    updateBadge(t) {
      if (!(this.badge?.value === t?.value && this.badge?.tooltip === t?.tooltip) && (this.badge = t, t)) {
        const e = {
          badge: new g8e(t.value, () => t.tooltip),
          priority: 150
        };
        this.activity.value = this.activityService.showViewActivity(this.id, e);
      }
    }
    async withProgress(t) {
      return this.progressService.withProgress({
        location: this.id,
        delay: 500
      }, t);
    }
    layoutWebview() {
      const t = this._webview.value;
      !this._container || !t || ((!this._rootContainer || !this._rootContainer.isConnected) && (this._rootContainer = this.findRootContainer(this._container)), t.setAnchorElement(this._container, this._rootContainer));
    }
    findRootContainer(t) {
      return Bvn(t, "monaco-scrollable-element") ?? void 0;
    }
  };
KKs = Ae([F(1, fi), F(2, Dr), F(3, Og), F(4, _n), F(5, Nl), F(6, oc), F(7, iv), F(8, Ul), F(9, KS), F(10, Ere), F(11, nd), F(12, HS), F(13, yi), F(14, bb), F(15, qMe), F(16, h8c)], KKs), id(), d5(), Xi(), Ve(), Rk();
var w0b = {
    type: "object",
    properties: {
      id: {
        description: D(2808, null),
        type: "string",
        pattern: "^[a-zA-Z0-9_-]+$"
      },
      title: {
        description: D(2809, null),
        type: "string"
      },
      icon: {
        description: D(2810, null),
        type: "string"
      }
    },
    required: ["id", "title", "icon"]
  },
  BGE = {
    description: D(2811, null),
    type: "object",
    properties: {
      activitybar: {
        description: D(2812, null),
        type: "array",
        items: w0b
      },
      panel: {
        description: D(2813, null),
        type: "array",
        items: w0b
      }
    },
    additionalProperties: !1
  },
  Djc = (t => (t.Visible = "visible", t.Hidden = "hidden", t.Collapsed = "collapsed", t))(Djc || {}),
  oVi = {
    type: "object",
    required: ["id", "name", "icon"],
    defaultSnippets: [{
      body: {
        id: "${1:id}",
        name: "${2:name}",
        icon: "${3:icon}"
      }
    }],
    properties: {
      type: {
        markdownDescription: D(2814, null),
        type: "string",
        enum: ["tree", "webview"],
        markdownEnumDescriptions: [D(2815, null), D(2816, null)]
      },
      id: {
        markdownDescription: D(2817, null),
        type: "string"
      },
      name: {
        description: D(2818, null),
        type: "string"
      },
      when: {
        description: D(2819, null),
        type: "string"
      },
      icon: {
        description: D(2820, null),
        type: "string"
      },
      contextualTitle: {
        description: D(2821, null),
        type: "string"
      },
      visibility: {
        description: D(2822, null),
        type: "string",
        enum: ["visible", "hidden", "collapsed"],
        default: "visible",
        enumDescriptions: [D(2823, null), D(2824, null), D(2825, null)]
      },
      initialSize: {
        type: "number",
        description: D(2826, null)
      },
      accessibilityHelpContent: {
        type: "string",
        markdownDescription: D(2827, null)
      }
    }
  },
  UGE = {
    type: "object",
    required: ["id", "name"],
    properties: {
      id: {
        description: D(2828, null),
        type: "string"
      },
      name: {
        description: D(2829, null),
        type: "string"
      },
      when: {
        description: D(2830, null),
        type: "string"
      },
      group: {
        description: D(2831, null),
        type: "string"
      },
      remoteName: {
        description: D(2832, null),
        type: ["string", "array"],
        items: {
          type: "string"
        }
      }
    }
  },
  jGE = {
    description: D(2833, null),
    type: "object",
    properties: {
      explorer: {
        description: D(2834, null),
        type: "array",
        items: oVi,
        default: []
      },
      debug: {
        description: D(2835, null),
        type: "array",
        items: oVi,
        default: []
      },
      scm: {
        description: D(2836, null),
        type: "array",
        items: oVi,
        default: []
      },
      test: {
        description: D(2837, null),
        type: "array",
        items: oVi,
        default: []
      },
      remote: {
        description: D(2838, null),
        type: "array",
        items: UGE,
        default: []
      }
    },
    additionalProperties: {
      description: D(2839, null),
      type: "array",
      items: oVi,
      default: []
    }
  },
  Njc = vI.registerExtensionPoint({
    extensionPoint: "viewsContainers",
    jsonSchema: BGE
  }),
  C0b = vI.registerExtensionPoint({
    extensionPoint: "views",
    deps: [Njc],
    jsonSchema: jGE,
    activationEventsGenerator: (t, e) => {
      for (const n of t) for (const i of Object.values(n)) for (const r of i) r.id && e.push(`onView:${r.id}`);
    }
  }),
  $GE = 7,
  aVi = class extends at {
    constructor(t, e) {
      super(), this.instantiationService = t, this.logService = e, this.ownedViewDescriptors = new Set(), this.ownedViewContainers = new Set(), this.viewContainersRegistry = Ui.as(uC.ViewContainersRegistry), this.viewsRegistry = Ui.as(uC.ViewsRegistry), this.handleAndRegisterCustomViewContainers(), this.handleAndRegisterCustomViews(), this._register(On(() => this.disposeOwnedViewsAndContainers()));
    }
    disposeOwnedViewsAndContainers() {
      const t = this.ownedViewDescriptors.size > 0,
        e = this.ownedViewContainers.size > 0;
      for (const n of this.viewContainersRegistry.all) {
        const i = this.viewsRegistry.getViews(n).filter(r => this.ownedViewDescriptors.has(r));
        if (i.length) {
          this.viewsRegistry.deregisterViews(i, n);
          for (const r of i) r.treeView?.dispose();
        }
      }
      this.ownedViewDescriptors.clear();
      for (const n of [...this.ownedViewContainers]) this.deregisterCustomViewContainer(n);
      this.ownedViewContainers.clear(), e && Njc.rehandleCurrentUsersAsAdded(), t && C0b.rehandleCurrentUsersAsAdded();
    }
    handleAndRegisterCustomViewContainers() {
      this._register(Njc.setHandler((t, {
        added: e,
        removed: n
      }) => {
        n.length && this.removeCustomViewContainers(n), e.length && this.addCustomViewContainers(e, this.viewContainersRegistry.all);
      }));
    }
    addCustomViewContainers(t, e) {
      const n = Ui.as(uC.ViewContainersRegistry);
      let i = $GE + n.all.filter(s => !!s.extensionId && n.getViewContainerLocation(s) === 0).length,
        r = 5 + n.all.filter(s => !!s.extensionId && n.getViewContainerLocation(s) === 1).length + 1;
      for (const {
        value: s,
        collector: o,
        description: a
      } of t) Object.entries(s).forEach(([l, c]) => {
        if (this.isValidViewsContainer(c, o)) switch (l) {
          case "activitybar":
            i = this.registerCustomViewContainers(c, a, i, e, 0);
            break;
          case "panel":
            r = this.registerCustomViewContainers(c, a, r, e, 1);
            break;
          case "secondarySidebar":
            o.error(D(2840, null));
            break;
        }
      });
    }
    removeCustomViewContainers(t) {
      const e = Ui.as(uC.ViewContainersRegistry),
        n = t.reduce((i, r) => (i.add(r.description.identifier), i), new ebe());
      for (const i of e.all) if (i.extensionId && n.has(i.extensionId)) {
        const r = this.viewsRegistry.getViews(i);
        r.length && this.viewsRegistry.moveViews(r, this.getDefaultViewContainer()), this.deregisterCustomViewContainer(i);
      }
    }
    isValidViewsContainer(t, e) {
      if (!Array.isArray(t)) return e.error(D(2841, null)), !1;
      for (const n of t) {
        if (typeof n.id != "string" && lz(n.id)) return e.error(D(2842, null, "id")), !1;
        if (!/^[a-z0-9_-]+$/i.test(n.id)) return e.error(D(2843, null, "id")), !1;
        if (typeof n.title != "string") return e.error(D(2844, null, "title")), !1;
        if (typeof n.icon != "string") return e.error(D(2845, null, "icon")), !1;
        if (lz(n.title)) return e.warn(D(2846, null, "title")), !0;
      }
      return !0;
    }
    registerCustomViewContainers(t, e, n, i, r) {
      return t.forEach(s => {
        const a = ni.fromString(s.icon) || js(e.extensionLocation, s.icon),
          l = `workbench.view.extension.${s.id}`,
          c = s.title || l,
          u = this.registerCustomViewContainer(l, c, a, n++, e.identifier, r);
        if (i.length) {
          const d = [];
          for (const h of i) u !== h && d.push(...this.viewsRegistry.getViews(h).filter(p => p.originalContainerId === s.id));
          d.length && this.viewsRegistry.moveViews(d, u);
        }
      }), n;
    }
    registerCustomViewContainer(t, e, n, i, r, s) {
      let o = this.viewContainersRegistry.get(t);
      return o || (o = this.viewContainersRegistry.registerViewContainer({
        id: t,
        title: {
          value: e,
          original: e
        },
        extensionId: r,
        ctorDescriptor: new qp(Bpt, [t, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        hideIfEmpty: !0,
        order: i,
        icon: n
      }, s), this.ownedViewContainers.add(o)), o;
    }
    deregisterCustomViewContainer(t) {
      this.ownedViewContainers.delete(t), this.viewContainersRegistry.deregisterViewContainer(t), Ui.as(cQe.Viewlets).deregisterPaneComposite(t.id);
    }
    handleAndRegisterCustomViews() {
      this._register(C0b.setHandler((t, {
        added: e,
        removed: n
      }) => {
        n.length && this.removeViews(n), e.length && this.addViews(e);
      }));
    }
    addViews(t) {
      const e = new Set(),
        n = [];
      for (const i of t) {
        const {
          value: r,
          collector: s
        } = i;
        Object.entries(r).forEach(([o, a]) => {
          if (!this.isValidViewDescriptors(a, s)) return;
          if (o === "remote" && !nlt(i.description, "contribViewsRemote")) {
            s.warn(D(2847, null, o));
            return;
          }
          const l = this.getViewContainer(o);
          l || s.warn(D(2848, null, o));
          const c = l || this.getDefaultViewContainer(),
            u = [];
          for (let d = 0; d < a.length; d++) {
            const h = a[d];
            if (e.has(h.id)) {
              s.error(D(2849, null, h.id));
              continue;
            }
            if (this.viewsRegistry.getView(h.id) !== null) {
              s.error(D(2850, null, h.id));
              continue;
            }
            const p = am.equals(i.description.identifier, c.extensionId) ? d + 1 : c.viewOrderDelegate ? c.viewOrderDelegate.getOrder(h.group) : void 0;
            let f;
            typeof h.icon == "string" && (f = ni.fromString(h.icon) || js(i.description.extensionLocation, h.icon));
            const g = this.convertInitialVisibility(h.visibility),
              _ = this.getViewType(h.type);
            if (!_) {
              s.error(D(2851, null, h.type));
              continue;
            }
            let b;
            typeof h.initialSize == "number" && (c.extensionId?.value === i.description.identifier.value ? b = h.initialSize : this.logService.warn(`${i.description.identifier.value} tried to set the view size of ${h.id} but it was ignored because the view container does not belong to it.`));
            let y;
            nlt(i.description, "contribAccessibilityHelpContent") && h.accessibilityHelpContent && (y = new zg(h.accessibilityHelpContent));
            const S = {
              type: _,
              ctorDescriptor: _ === "tree" ? new qp(gjc) : new qp(KKs),
              id: h.id,
              name: {
                value: h.name,
                original: h.name
              },
              when: ft.deserialize(h.when),
              containerIcon: f || l?.icon,
              containerTitle: h.contextualTitle || l && (typeof l.title == "string" ? l.title : l.title.value),
              canToggleVisibility: !0,
              canMoveView: l?.id !== xUn,
              treeView: _ === "tree" ? this.instantiationService.createInstance(Sjc, h.id, h.name, i.description.identifier.value) : void 0,
              collapsed: this.showCollapsed(c) || g === "collapsed",
              order: p,
              extensionId: i.description.identifier,
              originalContainerId: o,
              group: h.group,
              remoteAuthority: h.remoteName || h.remoteAuthority,
              virtualWorkspace: h.virtualWorkspace,
              hideByDefault: g === "hidden",
              workspace: l?.id === xUn ? !0 : void 0,
              weight: b,
              accessibilityHelpContent: y
            };
            e.add(S.id), u.push(S), this.ownedViewDescriptors.add(S);
          }
          n.push({
            viewContainer: c,
            views: u
          });
        });
      }
      this.viewsRegistry.registerViews2(n);
    }
    getViewType(t) {
      if (t === "webview") return "webview";
      if (!t || t === "tree") return "tree";
    }
    getDefaultViewContainer() {
      return this.viewContainersRegistry.get(FMe);
    }
    removeViews(t) {
      const e = t.reduce((n, i) => (n.add(i.description.identifier), n), new ebe());
      for (const n of this.viewContainersRegistry.all) {
        const i = this.viewsRegistry.getViews(n).filter(r => r.extensionId && e.has(r.extensionId));
        if (i.length) {
          this.viewsRegistry.deregisterViews(i, n);
          for (const r of i) {
            const s = r;
            this.ownedViewDescriptors.delete(s), s.treeView && s.treeView.dispose();
          }
        }
      }
    }
    convertInitialVisibility(t) {
      if (Object.values(Djc).includes(t)) return t;
    }
    isValidViewDescriptors(t, e) {
      if (!Array.isArray(t)) return e.error(D(2852, null)), !1;
      for (const n of t) {
        if (typeof n.id != "string") return e.error(D(2853, null, "id")), !1;
        if (typeof n.name != "string") return e.error(D(2854, null, "name")), !1;
        if (n.when && typeof n.when != "string") return e.error(D(2855, null, "when")), !1;
        if (n.icon && typeof n.icon != "string") return e.error(D(2856, null, "icon")), !1;
        if (n.contextualTitle && typeof n.contextualTitle != "string") return e.error(D(2857, null, "contextualTitle")), !1;
        if (n.visibility && !this.convertInitialVisibility(n.visibility)) return e.error(D(2858, null, "visibility", Object.values(Djc).join(", "))), !1;
      }
      return !0;
    }
    getViewContainer(t) {
      switch (t) {
        case "explorer":
          return this.viewContainersRegistry.get(FMe);
        case "debug":
          return this.viewContainersRegistry.get(wSb);
        case "scm":
          return this.viewContainersRegistry.get(yfl);
        case "remote":
          return this.viewContainersRegistry.get(xUn);
        default:
          return this.viewContainersRegistry.get(`workbench.view.extension.${t}`);
      }
    }
    showCollapsed(t) {
      switch (t.id) {
        case FMe:
        case yfl:
        case wSb:
          return !0;
      }
      return !1;
    }
  };
aVi.ID = "workbench.contrib.viewsExtensionHandler", aVi = Ae([F(0, _n), F(1, Ni)], aVi);
var HGE = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.viewsContainers;
    }
    render(t) {
      const e = t.contributes?.viewsContainers || {},
        n = Object.keys(e).reduce((s, o) => {
          const a = e[o];
          return s.push(...a.map(l => ({
            ...l,
            location: o
          }))), s;
        }, []);
      if (!n.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const i = [D(2859, null), D(2860, null), D(2861, null)],
        r = n.sort((s, o) => s.id.localeCompare(o.id)).map(s => [s.id, s.title, s.location]);
      return {
        data: {
          headers: i,
          rows: r
        },
        dispose: () => {}
      };
    }
  },
  WGE = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.views;
    }
    render(t) {
      const e = t.contributes?.views || {},
        n = Object.keys(e).reduce((s, o) => {
          const a = e[o];
          return s.push(...a.map(l => ({
            ...l,
            location: o
          }))), s;
        }, []);
      if (!n.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const i = [D(2862, null), D(2863, null), D(2864, null)],
        r = n.sort((s, o) => s.id.localeCompare(o.id)).map(s => [s.id, s.name, s.location]);
      return {
        data: {
          headers: i,
          rows: r
        },
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "viewsContainers",
  label: D(2865, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(HGE)
}), Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "views",
  label: D(2866, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(WGE)
}), Wo(aVi.ID, aVi, Ho.BlockStartup), E(), To(), Lt(), Q4(), cd(), ug(), OV(), E(), Eo(), cd(), pxt(), fxt(), QMn(), NXt(), E(), Lt(), Eo(), pxt(), Vi(), Rr(), boe(), JMn();
var T0b = class extends fct {
  constructor() {
    super(...arguments), this.editorControl = void 0;
  }
  get scopedContextKeyService() {
    return this.editorControl?.invokeWithinContext(t => t.get(Dr));
  }
  getTitle() {
    return this.input ? this.input.getName() : D(3783, null);
  }
  createEditorControl(t, e) {
    this.editorControl = this._register(this.instantiationService.createInstance(k4, t, e, this.getCodeEditorWidgetOptions()));
  }
  getCodeEditorWidgetOptions() {
    return Object.create(null);
  }
  updateEditorControlOptions(t) {
    this.editorControl?.updateOptions(t);
  }
  getMainControl() {
    return this.editorControl;
  }
  getControl() {
    return this.editorControl;
  }
  computeEditorViewState(t) {
    if (!this.editorControl) return;
    const e = this.editorControl.getModel();
    if (!e) return;
    const n = e.uri;
    if (n && Xc(n, t)) return this.editorControl.saveViewState() ?? void 0;
  }
  setOptions(t) {
    super.setOptions(t), t && PVe(t, Pd(this.editorControl), 0);
  }
  focus() {
    super.focus(), this.editorControl?.focus();
  }
  hasFocus() {
    return this.editorControl?.hasTextFocus() || super.hasFocus();
  }
  setEditorVisible(t) {
    super.setEditorVisible(t), t ? this.editorControl?.onVisible() : this.editorControl?.onHide();
  }
  layout(t) {
    this.editorControl?.layout(t);
  }
};
er(), mT(), kt(), jl(), Nd(), $o(), Ep(), Vp(), b4(), fs();
var Ljc = class extends T0b {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(t, e, n, i, r, s, a, o, l);
  }
  async setInput(t, e, n, i) {
    await super.setInput(t, e, n, i);
    const r = await t.resolve();
    if (i.isCancellationRequested) return;
    if (!(r instanceof OMe)) throw new Error("Unable to open file as text");
    const s = Pd(this.editorControl),
      o = r.textEditorModel;
    if (s.setModel(o), !Mui(e?.viewState)) {
      const a = this.loadEditorViewState(t, n);
      a && (e?.selection && (a.cursorState = []), s.restoreViewState(a));
    }
    e && PVe(e, s, 1), s.updateOptions(this.getReadonlyConfiguration(r.isReadonly()));
  }
  revealLastLine() {
    const t = this.editorControl;
    if (!t) return;
    const e = t.getModel();
    if (e) {
      const n = e.getLineCount();
      t.revealPosition({
        lineNumber: n,
        column: e.getLineMaxColumn(n)
      }, 0);
    }
  }
  clearInput() {
    super.clearInput(), this.editorControl?.setModel(null);
  }
  tracksEditorViewState(t) {
    return t instanceof BV || t instanceof T9e;
  }
};
Ljc = Ae([F(2, _n), F(3, yi), F(4, ew), F(5, Ul), F(6, wa), F(7, mr), F(8, Vr)], Ljc);
var AUn = class extends Ljc {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(AUn.ID, t, e, n, i, r, o, s, c), this.modelService = a, this.languageService = l;
  }
  createEditorControl(t, e) {
    super.createEditorControl(t, e);
    const n = this.editorControl;
    n && this._register(n.onDidPaste(i => this.onDidEditorPaste(i, n)));
  }
  onDidEditorPaste(t, e) {
    if (this.input instanceof BV && this.input.hasLanguageSetExplicitly || t.range.startLineNumber !== 1 || t.range.startColumn !== 1 || e.getOption(96)) return;
    const n = e.getModel();
    if (!n || !(n.getLineCount() === t.range.endLineNumber && n.getLineMaxColumn(t.range.endLineNumber) === t.range.endColumn) || n.getLanguageId() !== oR) return;
    let s;
    if (t.languageId) s = {
      id: t.languageId,
      source: "event"
    };else {
      const o = this.languageService.guessLanguageIdByFilepathOrFirstLine(n.uri, n.getLineContent(1).substr(0, 1e3)) ?? void 0;
      o && (s = {
        id: o,
        source: "guess"
      });
    }
    if (s && s.id !== oR) {
      this.input instanceof BV && s.source === "event" ? this.input.setLanguageId(s.id) : n.setLanguage(this.languageService.createById(s.id));
      const o = this.modelService.getCreationOptions(n.getLanguageId(), n.uri, n.isForSimpleWidget);
      n.detectIndentation(o.insertSpaces, o.tabSize);
    }
  }
};
AUn.ID = "workbench.editors.textResourceEditor", AUn = Ae([F(1, _n), F(2, yi), F(3, ew), F(4, Ul), F(5, mr), F(6, wa), F(7, ld), F(8, Dh), F(9, Vr)], AUn), aDi(), Fle(), NXt(), fxt(), eAl(), E(), Lt(), cd(), jl(), aDi(), kt(), E(), Lt(), qt(), E(), mct(), fs(), tB();
var lVi = class extends w9e {
  constructor(t, e, n) {
    super(), this.resource = t, this.name = e, this.fileService = n, this.mime = Zk.binary;
  }
  getName() {
    return this.name;
  }
  getSize() {
    return this.size;
  }
  getMime() {
    return this.mime;
  }
  getETag() {
    return this.etag;
  }
  async resolve() {
    if (this.fileService.hasProvider(this.resource)) {
      const t = await this.fileService.stat(this.resource);
      this.etag = t.etag, typeof t.size == "number" && (this.size = t.size);
    }
    return super.resolve();
  }
};
lVi = Ae([F(2, Vr)], lVi), er(), fs(), E(), Lt(), Da(), rb(), cd(), BJ(), aB(), Xte(), jl(), qn(), Ve(), er(), Eo(), ds(), wr(), dB(), Q4(), Xnt(), pM(), E(), qn(), RW(), lR(), AW();
var GGE = class {
  constructor(t) {
    this._container = t;
  }
  set text(t) {
    yE(this._container, ...O6(t ?? ""));
  }
  set title(t) {
    !this.hover && t ? this.hover = lB().setupManagedHover(m2("mouse"), this._container, t) : this.hover && this.hover.update(t);
  }
  dispose() {
    this.hover?.dispose();
  }
};
fs(), nT(), _d();