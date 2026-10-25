var Aqp = xqp,
  Rqp = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.terminalService = e, this.notificationService = t, this.openerService = n, this.externalOpenerService = i, this.remoteExplorerService = r, this.configurationService = s, this.debugService = o, this.tunnelService = a, this.hostService = c, this.logService = l, this.contextKeyService = u, this.privilegedOnly = h, this.notifier = new Aqp(t, r, n, i, a, c, l, u), this._register(s.onDidChangeConfiguration(p => {
        p.affectsConfiguration(mxt) && this.tryStartStopUrlFinder();
      })), this.portsFeatures = this._register(this.remoteExplorerService.onEnabledPortsFeatures(() => {
        this.tryStartStopUrlFinder();
      })), this.tryStartStopUrlFinder(), s.getValue(EIe) === K_r && this._register(this.tunnelService.onTunnelClosed(p => this.notifier.hide([p.port])));
    }
    tryStartStopUrlFinder() {
      this.configurationService.getValue(mxt) ? this.startUrlFinder() : this.stopUrlFinder();
    }
    startUrlFinder() {
      !this.urlFinder && this.remoteExplorerService.portsFeaturesEnabled !== SJt.AdditionalFeatures || (this.portsFeatures?.dispose(), this.urlFinder = this._register(new DPy(this.terminalService, this.debugService)), this._register(this.urlFinder.onDidMatchLocalUrl(async e => {
        if (U4(this.remoteExplorerService.tunnelModel.detected, e.host, e.port)) return;
        const t = (await this.remoteExplorerService.tunnelModel.getAttributes([e]))?.get(e.port);
        if (t?.onAutoForward === pxt.Ignore || this.privilegedOnly() && !this.tunnelService.isPortPrivileged(e.port)) return;
        const n = await this.remoteExplorerService.forward({
          remote: e,
          source: oJo
        }, t ?? null);
        n && typeof n != "string" && this.notifier.doAction([n]);
      })));
    }
    stopUrlFinder() {
      this.urlFinder && (this.urlFinder.dispose(), this.urlFinder = void 0);
    }
  },
  Mqp = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(), this.config = e, this.unforwardOnly = t, this.alreadyAutoForwarded = n, this.needsInitialCandidates = i, this.configurationService = r, this.remoteExplorerService = s, this.notificationService = o, this.openerService = a, this.externalOpenerService = c, this.tunnelService = l, this.hostService = u, this.logService = h, this.contextKeyService = p, this.candidateListener = this._register(new on()), this.autoForwarded = new Set(), this.notifiedOnly = new Set(), this.initialCandidates = new Set(), this.portsFeatures = this._register(new on()), this.notifier = new Aqp(o, s, a, c, l, u, h, p), n?.forEach(g => this.autoForwarded.add(g)), this.initialize();
    }
    get forwarded() {
      return this.autoForwarded;
    }
    async initialize() {
      this.remoteExplorerService.tunnelModel.environmentTunnelsSet || (await new Promise(e => this.remoteExplorerService.tunnelModel.onEnvironmentTunnelsSet(() => e()))), !this._store.isDisposed && (this._register(this.configurationService.onDidChangeConfiguration(async e => {
        e.affectsConfiguration(mxt) && (await this.startStopCandidateListener());
      })), this.portsFeatures.value = this.remoteExplorerService.onEnabledPortsFeatures(async () => {
        await this.startStopCandidateListener();
      }), this.startStopCandidateListener());
    }
    async startStopCandidateListener() {
      this.configurationService.getValue(mxt) ? await this.startCandidateListener() : this.stopCandidateListener();
    }
    stopCandidateListener() {
      this.candidateListener.clear();
    }
    async startCandidateListener() {
      this.candidateListener.value || this.remoteExplorerService.portsFeaturesEnabled !== SJt.AdditionalFeatures || (this.portsFeatures.clear(), await this.setInitialCandidates(), !this._store.isDisposed && this.configurationService.getValue(mxt) && (this.candidateListener.value = this.remoteExplorerService.tunnelModel.onCandidatesChanged(this.handleCandidateUpdate, this)));
    }
    async setInitialCandidates() {
      if (!this.needsInitialCandidates) {
        this.logService.debug("ForwardedPorts: (ProcForwarding) Not setting initial candidates");
        return;
      }
      let e = this.remoteExplorerService.tunnelModel.candidatesOrUndefined;
      e || (await new Promise(t => this.remoteExplorerService.tunnelModel.onCandidatesChanged(() => t())), e = this.remoteExplorerService.tunnelModel.candidates);
      for (const t of e) this.initialCandidates.add(qR(t.host, t.port));
      this.logService.debug(`ForwardedPorts: (ProcForwarding) Initial candidates set to ${e.map(t => t.port).join(", ")}`);
    }
    async forwardCandidates() {
      let e;
      const t = [];
      this.logService.trace(`ForwardedPorts: (ProcForwarding) Attempting to forward ${this.remoteExplorerService.tunnelModel.candidates.length} candidates`);
      for (const n of this.remoteExplorerService.tunnelModel.candidates) {
        if (!n.detail) {
          this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} missing detail`);
          continue;
        }
        e || (e = await this.remoteExplorerService.tunnelModel.getAttributes(this.remoteExplorerService.tunnelModel.candidates));
        const i = e?.get(n.port),
          r = qR(n.host, n.port);
        if (this.initialCandidates.has(r) && i?.onAutoForward === void 0 && !this.config.isBackgroundComposer || this.notifiedOnly.has(r) || this.autoForwarded.has(r)) continue;
        const s = U4(this.remoteExplorerService.tunnelModel.forwarded, n.host, n.port);
        if (U4(this.remoteExplorerService.tunnelModel.detected, n.host, n.port)) continue;
        if (i?.onAutoForward === pxt.Ignore) {
          this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} is ignored`);
          continue;
        }
        const o = await this.remoteExplorerService.forward({
          remote: n,
          source: oJo
        }, i ?? null);
        !s && o ? (this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} has been forwarded`), this.autoForwarded.add(r)) : o && (this.logService.trace(`ForwardedPorts: (ProcForwarding) Port ${n.port} has been notified`), this.notifiedOnly.add(r)), o && typeof o != "string" && t.push(o);
      }
      if (this.logService.trace(`ForwardedPorts: (ProcForwarding) Forwarded ${t.length} candidates`), t.length !== 0) return t;
    }
    async handleCandidateUpdate(e) {
      const t = [];
      let n;
      if (this.unforwardOnly) {
        n = new Map();
        for (const r of this.remoteExplorerService.tunnelModel.forwarded.entries()) r[1].source.source === yJt.Auto && n.set(r[0], r[1]);
      } else n = new Map(this.autoForwarded.entries());
      for (const r of e) {
        const s = r[0];
        let o = r[1];
        const a = U4(n, o.host, o.port);
        a ? (typeof a == "string" ? this.autoForwarded.delete(s) : o = {
          host: a.remoteHost,
          port: a.remotePort
        }, await this.remoteExplorerService.close(o, hOe.AutoForwardEnd), t.push(o.port)) : this.notifiedOnly.has(s) ? (this.notifiedOnly.delete(s), t.push(o.port)) : this.initialCandidates.has(s) && this.initialCandidates.delete(s);
      }
      if (this.unforwardOnly) return;
      t.length > 0 && (await this.notifier.hide(t));
      const i = await this.forwardCandidates();
      i && (await this.notifier.doAction(i));
    }
  };
cE(), I(), Jt(), Lr(), Ct(), we(), ni(), Sn(), dn(), ka(), nt(), ao(), lo(), bp(), Vn(), us(), Iz(), bd(), Op(), mc(), yu();
var Tia = {
    webviewState: "webviewState"
  },
  qyr = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super({
        ...e,
        titleMenuId: Le.ViewTitle,
        showActions: ijn.WhenExpanded
      }, s, i, t, n, l, r, o, c, a), this.activityService = u, this.extensionService = h, this.progressService = p, this.storageService = g, this.viewService = f, this.webviewService = v, this.webviewViewService = b, this._webview = this._register(new on()), this._webviewDisposables = this._register(new We()), this._activated = !1, this.activity = this._register(new on()), this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDispose = this._register(new be()), this.onDispose = this._onDispose.event, this.extensionId = e.fromExtensionId, this.defaultTitle = this.title, this.memento = new b9(`webviewView.${this.id}`, g), this.viewState = this.memento.getMemento(1, 1), this._register(this.onDidChangeBodyVisibility(() => this.updateTreeVisibility())), this._register(this.webviewViewService.onNewResolverRegistered(y => {
        y.viewType === this.id && this.updateTreeVisibility();
      })), this.updateTreeVisibility();
    }
    static getOriginStore(e) {
      return this._originStore ??= new pWn("webviewViews.origins", e), this._originStore;
    }
    dispose() {
      this._onDispose.fire(), super.dispose();
    }
    focus() {
      super.focus(), this._webview.value?.focus();
    }
    renderBody(e) {
      super.renderBody(e), this._container = e, this._rootContainer = void 0, this.layoutWebview();
    }
    saveState() {
      this._webview.value && (this.viewState[Tia.webviewState] = this._webview.value.state), this.memento.saveMemento(), super.saveState();
    }
    updateTreeVisibility() {
      this.isBodyVisible() ? (this.activate(), this._webview.value?.claim(this, Ii(this.element), void 0)) : this._webview.value?.release(this);
    }
    activate() {
      if (this._activated) return;
      this._activated = !0;
      const e = this.extensionId ? qyr.getOriginStore(this.storageService).getOrigin(this.id, this.extensionId) : void 0,
        t = this.webviewService.createWebviewOverlay({
          origin: e,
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
      t.state = this.viewState[Tia.webviewState], this._webview.value = t, this.layoutWebview(), this._webviewDisposables.add(en(() => {
        this._webview.value?.release(this);
      })), this._webviewDisposables.add(t.onDidUpdateState(() => {
        this.viewState[Tia.webviewState] = t.state;
      }));
      for (const i of [On.DRAG, On.DRAG_END, On.DRAG_ENTER, On.DRAG_LEAVE, On.DRAG_START]) this._webviewDisposables.add(Yt(this._webview.value.container, i, r => {
        r.preventDefault(), r.stopImmediatePropagation(), this.dropTargetElement.dispatchEvent(new DragEvent(r.type, r));
      }));
      this._webviewDisposables.add(new kZo(Ii(this.element), () => this._webview.value));
      const n = this._webviewDisposables.add(new So());
      this.withProgress(async () => {
        await this.extensionService.activateByEvent(`onView:${this.id}`);
        const i = this,
          r = {
            webview: t,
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
    updateTitle(e) {
      this.setTitle = e, super.updateTitle(typeof e == "string" ? e : this.defaultTitle);
    }
    updateBadge(e) {
      if (!(this.badge?.value === e?.value && this.badge?.tooltip === e?.tooltip) && (this.badge = e, e)) {
        const t = {
          badge: new SQ(e.value, () => e.tooltip),
          priority: 150
        };
        this.activity.value = this.activityService.showViewActivity(this.id, t);
      }
    }
    async withProgress(e) {
      return this.progressService.withProgress({
        location: this.id,
        delay: 500
      }, e);
    }
    layoutWebview() {
      const e = this._webview.value;
      !this._container || !e || ((!this._rootContainer || !this._rootContainer.isConnected) && (this._rootContainer = this.findRootContainer(this._container)), e.setAnchorElement(this._container, this._rootContainer));
    }
    findRootContainer(e) {
      return uue(e, "monaco-scrollable-element") ?? void 0;
    }
  };
qyr = re([C(1, qt), C(2, Tn), C(3, Jo), C(4, wt), C(5, Yr), C(6, zs), C(7, _a), C(8, Gr), C(9, ah), C(10, MB), C(11, Ua), C(12, Om), C(13, _n), C(14, Oc), C(15, Hae), C(16, qQo)], qyr), mc(), Xn(), we(), kg();
var Dqp = {
    type: "object",
    properties: {
      id: {
        description: k(2808, null),
        type: "string",
        pattern: "^[a-zA-Z0-9_-]+$"
      },
      title: {
        description: k(2809, null),
        type: "string"
      },
      icon: {
        description: k(2810, null),
        type: "string"
      }
    },
    required: ["id", "title", "icon"]
  },
  PPy = {
    description: k(2811, null),
    type: "object",
    properties: {
      activitybar: {
        description: k(2812, null),
        type: "array",
        items: Dqp
      },
      panel: {
        description: k(2813, null),
        type: "array",
        items: Dqp
      }
    },
    additionalProperties: !1
  },
  Eia = (e => (e.Visible = "visible", e.Hidden = "hidden", e.Collapsed = "collapsed", e))(Eia || {}),
  cjn = {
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
        markdownDescription: k(2814, null),
        type: "string",
        enum: ["tree", "webview"],
        markdownEnumDescriptions: [k(2815, null), k(2816, null)]
      },
      id: {
        markdownDescription: k(2817, null),
        type: "string"
      },
      name: {
        description: k(2818, null),
        type: "string"
      },
      when: {
        description: k(2819, null),
        type: "string"
      },
      icon: {
        description: k(2820, null),
        type: "string"
      },
      contextualTitle: {
        description: k(2821, null),
        type: "string"
      },
      visibility: {
        description: k(2822, null),
        type: "string",
        enum: ["visible", "hidden", "collapsed"],
        default: "visible",
        enumDescriptions: [k(2823, null), k(2824, null), k(2825, null)]
      },
      initialSize: {
        type: "number",
        description: k(2826, null)
      },
      accessibilityHelpContent: {
        type: "string",
        markdownDescription: k(2827, null)
      }
    }
  },
  LPy = {
    type: "object",
    required: ["id", "name"],
    properties: {
      id: {
        description: k(2828, null),
        type: "string"
      },
      name: {
        description: k(2829, null),
        type: "string"
      },
      when: {
        description: k(2830, null),
        type: "string"
      },
      group: {
        description: k(2831, null),
        type: "string"
      },
      remoteName: {
        description: k(2832, null),
        type: ["string", "array"],
        items: {
          type: "string"
        }
      }
    }
  },
  NPy = {
    description: k(2833, null),
    type: "object",
    properties: {
      explorer: {
        description: k(2834, null),
        type: "array",
        items: cjn,
        default: []
      },
      debug: {
        description: k(2835, null),
        type: "array",
        items: cjn,
        default: []
      },
      scm: {
        description: k(2836, null),
        type: "array",
        items: cjn,
        default: []
      },
      test: {
        description: k(2837, null),
        type: "array",
        items: cjn,
        default: []
      },
      remote: {
        description: k(2838, null),
        type: "array",
        items: LPy,
        default: []
      }
    },
    additionalProperties: {
      description: k(2839, null),
      type: "array",
      items: cjn,
      default: []
    }
  },
  Iia = Iw.registerExtensionPoint({
    extensionPoint: "viewsContainers",
    jsonSchema: PPy
  }),
  Pqp = Iw.registerExtensionPoint({
    extensionPoint: "views",
    deps: [Iia],
    jsonSchema: NPy,
    activationEventsGenerator: (e, t) => {
      for (const n of e) for (const i of Object.values(n)) for (const r of i) r.id && t.push(`onView:${r.id}`);
    }
  }),
  OPy = 7,
  ljn = class extends Ee {
    constructor(e, t) {
      super(), this.instantiationService = e, this.logService = t, this.ownedViewDescriptors = new Set(), this.ownedViewContainers = new Set(), this.viewContainersRegistry = yn.as(Am.ViewContainersRegistry), this.viewsRegistry = yn.as(Am.ViewsRegistry), this.handleAndRegisterCustomViewContainers(), this.handleAndRegisterCustomViews(), this._register(en(() => this.disposeOwnedViewsAndContainers()));
    }
    disposeOwnedViewsAndContainers() {
      const e = this.ownedViewDescriptors.size > 0,
        t = this.ownedViewContainers.size > 0;
      for (const n of this.viewContainersRegistry.all) {
        const i = this.viewsRegistry.getViews(n).filter(r => this.ownedViewDescriptors.has(r));
        if (i.length) {
          this.viewsRegistry.deregisterViews(i, n);
          for (const r of i) r.treeView?.dispose();
        }
      }
      this.ownedViewDescriptors.clear();
      for (const n of [...this.ownedViewContainers]) this.deregisterCustomViewContainer(n);
      this.ownedViewContainers.clear(), t && Iia.rehandleCurrentUsersAsAdded(), e && Pqp.rehandleCurrentUsersAsAdded();
    }
    handleAndRegisterCustomViewContainers() {
      this._register(Iia.setHandler((e, {
        added: t,
        removed: n
      }) => {
        n.length && this.removeCustomViewContainers(n), t.length && this.addCustomViewContainers(t, this.viewContainersRegistry.all);
      }));
    }
    addCustomViewContainers(e, t) {
      const n = yn.as(Am.ViewContainersRegistry);
      let i = OPy + n.all.filter(s => !!s.extensionId && n.getViewContainerLocation(s) === 0).length,
        r = 5 + n.all.filter(s => !!s.extensionId && n.getViewContainerLocation(s) === 1).length + 1;
      for (const {
        value: s,
        collector: o,
        description: a
      } of e) Object.entries(s).forEach(([c, l]) => {
        if (this.isValidViewsContainer(l, o)) switch (c) {
          case "activitybar":
            i = this.registerCustomViewContainers(l, a, i, t, 0);
            break;
          case "panel":
            r = this.registerCustomViewContainers(l, a, r, t, 1);
            break;
          case "secondarySidebar":
            o.error(k(2840, null));
            break;
        }
      });
    }
    removeCustomViewContainers(e) {
      const t = yn.as(Am.ViewContainersRegistry),
        n = e.reduce((i, r) => (i.add(r.description.identifier), i), new _oe());
      for (const i of t.all) if (i.extensionId && n.has(i.extensionId)) {
        const r = this.viewsRegistry.getViews(i);
        r.length && this.viewsRegistry.moveViews(r, this.getDefaultViewContainer()), this.deregisterCustomViewContainer(i);
      }
    }
    isValidViewsContainer(e, t) {
      if (!Array.isArray(e)) return t.error(k(2841, null)), !1;
      for (const n of e) {
        if (typeof n.id != "string" && S5(n.id)) return t.error(k(2842, null, "id")), !1;
        if (!/^[a-z0-9_-]+$/i.test(n.id)) return t.error(k(2843, null, "id")), !1;
        if (typeof n.title != "string") return t.error(k(2844, null, "title")), !1;
        if (typeof n.icon != "string") return t.error(k(2845, null, "icon")), !1;
        if (S5(n.title)) return t.warn(k(2846, null, "title")), !0;
      }
      return !0;
    }
    registerCustomViewContainers(e, t, n, i, r) {
      return e.forEach(s => {
        const a = Ft.fromString(s.icon) || Zr(t.extensionLocation, s.icon),
          c = `workbench.view.extension.${s.id}`,
          l = s.title || c,
          u = this.registerCustomViewContainer(c, l, a, n++, t.identifier, r);
        if (i.length) {
          const h = [];
          for (const p of i) u !== p && h.push(...this.viewsRegistry.getViews(p).filter(g => g.originalContainerId === s.id));
          h.length && this.viewsRegistry.moveViews(h, u);
        }
      }), n;
    }
    registerCustomViewContainer(e, t, n, i, r, s) {
      let o = this.viewContainersRegistry.get(e);
      return o || (o = this.viewContainersRegistry.registerViewContainer({
        id: e,
        title: {
          value: t,
          original: t
        },
        extensionId: r,
        ctorDescriptor: new uc(s7, [e, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        hideIfEmpty: !0,
        order: i,
        icon: n
      }, s), this.ownedViewContainers.add(o)), o;
    }
    deregisterCustomViewContainer(e) {
      this.ownedViewContainers.delete(e), this.viewContainersRegistry.deregisterViewContainer(e), yn.as(OIe.Viewlets).deregisterPaneComposite(e.id);
    }
    handleAndRegisterCustomViews() {
      this._register(Pqp.setHandler((e, {
        added: t,
        removed: n
      }) => {
        n.length && this.removeViews(n), t.length && this.addViews(t);
      }));
    }
    addViews(e) {
      const t = new Set(),
        n = [];
      for (const i of e) {
        const {
          value: r,
          collector: s
        } = i;
        Object.entries(r).forEach(([o, a]) => {
          if (!this.isValidViewDescriptors(a, s)) return;
          if (o === "remote" && !MNe(i.description, "contribViewsRemote")) {
            s.warn(k(2847, null, o));
            return;
          }
          const c = this.getViewContainer(o);
          c || s.warn(k(2848, null, o));
          const l = c || this.getDefaultViewContainer(),
            u = [];
          for (let h = 0; h < a.length; h++) {
            const p = a[h];
            if (t.has(p.id)) {
              s.error(k(2849, null, p.id));
              continue;
            }
            if (this.viewsRegistry.getView(p.id) !== null) {
              s.error(k(2850, null, p.id));
              continue;
            }
            const g = Bu.equals(i.description.identifier, l.extensionId) ? h + 1 : l.viewOrderDelegate ? l.viewOrderDelegate.getOrder(p.group) : void 0;
            let f;
            typeof p.icon == "string" && (f = Ft.fromString(p.icon) || Zr(i.description.extensionLocation, p.icon));
            const v = this.convertInitialVisibility(p.visibility),
              b = this.getViewType(p.type);
            if (!b) {
              s.error(k(2851, null, p.type));
              continue;
            }
            let y;
            typeof p.initialSize == "number" && (l.extensionId?.value === i.description.identifier.value ? y = p.initialSize : this.logService.warn(`${i.description.identifier.value} tried to set the view size of ${p.id} but it was ignored because the view container does not belong to it.`));
            let w;
            MNe(i.description, "contribAccessibilityHelpContent") && p.accessibilityHelpContent && (w = new Lc(p.accessibilityHelpContent));
            const E = {
              type: b,
              ctorDescriptor: b === "tree" ? new uc(lia) : new uc(qyr),
              id: p.id,
              name: {
                value: p.name,
                original: p.name
              },
              when: he.deserialize(p.when),
              containerIcon: f || c?.icon,
              containerTitle: p.contextualTitle || c && (typeof c.title == "string" ? c.title : c.title.value),
              canToggleVisibility: !0,
              canMoveView: c?.id !== sen,
              treeView: b === "tree" ? this.instantiationService.createInstance(mia, p.id, p.name, i.description.identifier.value) : void 0,
              collapsed: this.showCollapsed(l) || v === "collapsed",
              order: g,
              extensionId: i.description.identifier,
              originalContainerId: o,
              group: p.group,
              remoteAuthority: p.remoteName || p.remoteAuthority,
              virtualWorkspace: p.virtualWorkspace,
              hideByDefault: v === "hidden",
              workspace: c?.id === sen ? !0 : void 0,
              weight: y,
              accessibilityHelpContent: w
            };
            t.add(E.id), u.push(E), this.ownedViewDescriptors.add(E);
          }
          n.push({
            viewContainer: l,
            views: u
          });
        });
      }
      this.viewsRegistry.registerViews2(n);
    }
    getViewType(e) {
      if (e === "webview") return "webview";
      if (!e || e === "tree") return "tree";
    }
    getDefaultViewContainer() {
      return this.viewContainersRegistry.get(lj);
    }
    removeViews(e) {
      const t = e.reduce((n, i) => (n.add(i.description.identifier), n), new _oe());
      for (const n of this.viewContainersRegistry.all) {
        const i = this.viewsRegistry.getViews(n).filter(r => r.extensionId && t.has(r.extensionId));
        if (i.length) {
          this.viewsRegistry.deregisterViews(i, n);
          for (const r of i) {
            const s = r;
            this.ownedViewDescriptors.delete(s), s.treeView && s.treeView.dispose();
          }
        }
      }
    }
    convertInitialVisibility(e) {
      if (Object.values(Eia).includes(e)) return e;
    }
    isValidViewDescriptors(e, t) {
      if (!Array.isArray(e)) return t.error(k(2852, null)), !1;
      for (const n of e) {
        if (typeof n.id != "string") return t.error(k(2853, null, "id")), !1;
        if (typeof n.name != "string") return t.error(k(2854, null, "name")), !1;
        if (n.when && typeof n.when != "string") return t.error(k(2855, null, "when")), !1;
        if (n.icon && typeof n.icon != "string") return t.error(k(2856, null, "icon")), !1;
        if (n.contextualTitle && typeof n.contextualTitle != "string") return t.error(k(2857, null, "contextualTitle")), !1;
        if (n.visibility && !this.convertInitialVisibility(n.visibility)) return t.error(k(2858, null, "visibility", Object.values(Eia).join(", "))), !1;
      }
      return !0;
    }
    getViewContainer(e) {
      switch (e) {
        case "explorer":
          return this.viewContainersRegistry.get(lj);
        case "debug":
          return this.viewContainersRegistry.get(PH);
        case "scm":
          return this.viewContainersRegistry.get(t6n);
        case "remote":
          return this.viewContainersRegistry.get(sen);
        default:
          return this.viewContainersRegistry.get(`workbench.view.extension.${e}`);
      }
    }
    showCollapsed(e) {
      switch (e.id) {
        case lj:
        case t6n:
        case PH:
          return !0;
      }
      return !1;
    }
  };
ljn.ID = "workbench.contrib.viewsExtensionHandler", ljn = re([C(0, wt), C(1, Gn)], ljn);
var FPy = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.viewsContainers;
    }
    render(e) {
      const t = e.contributes?.viewsContainers || {},
        n = Object.keys(t).reduce((s, o) => {
          const a = t[o];
          return s.push(...a.map(c => ({
            ...c,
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
      const i = [k(2859, null), k(2860, null), k(2861, null)],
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
  BPy = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.views;
    }
    render(e) {
      const t = e.contributes?.views || {},
        n = Object.keys(t).reduce((s, o) => {
          const a = t[o];
          return s.push(...a.map(c => ({
            ...c,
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
      const i = [k(2862, null), k(2863, null), k(2864, null)],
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
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "viewsContainers",
  label: k(2865, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(FPy)
}), yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "views",
  label: k(2866, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(BPy)
}), ls(ljn.ID, ljn, ds.BlockStartup), I(), pr(), ut(), W0(), Nc(), Id(), j8(), I(), Ir(), Nc(), REt(), hHe(), UXt(), PEt(), I(), ut(), Ir(), REt(), dn(), Ui(), KP(), I8n();
var xia = class extends uHe {
  constructor() {
    super(...arguments), this.editorControl = void 0;
  }
  get scopedContextKeyService() {
    return this.editorControl?.invokeWithinContext(e => e.get(Tn));
  }
  getTitle() {
    return this.input ? this.input.getName() : k(3783, null);
  }
  createEditorControl(e, t) {
    this.editorControl = this._register(this.instantiationService.createInstance(Ow, e, t, this.getCodeEditorWidgetOptions()));
  }
  getCodeEditorWidgetOptions() {
    return Object.create(null);
  }
  updateEditorControlOptions(e) {
    this.editorControl?.updateOptions(e);
  }
  getMainControl() {
    return this.editorControl;
  }
  getControl() {
    return this.editorControl;
  }
  computeEditorViewState(e) {
    if (!this.editorControl) return;
    const t = this.editorControl.getModel();
    if (!t) return;
    const n = t.uri;
    if (n && xc(n, e)) return this.editorControl.saveViewState() ?? void 0;
  }
  setOptions(e) {
    super.setOptions(e), e && lHe(e, al(this.editorControl), 0);
  }
  focus() {
    super.focus(), this.editorControl?.focus();
  }
  hasFocus() {
    return this.editorControl?.hasTextFocus() || super.hasFocus();
  }
  setEditorVisible(e) {
    super.setEditorVisible(e), e ? this.editorControl?.onVisible() : this.editorControl?.onHide();
  }
  layout(e) {
    this.editorControl?.layout(e);
  }
};
Vn(), L_(), nt(), us(), Gc(), $i(), Gl(), El(), jT(), Wi();
var zyr = class extends xia {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, t, n, i, r, s, a, o, c);
  }
  async setInput(e, t, n, i) {
    await super.setInput(e, t, n, i);
    const r = await e.resolve();
    if (i.isCancellationRequested) return;
    if (!(r instanceof Lye)) throw new Error("Unable to open file as text");
    const s = al(this.editorControl),
      o = r.textEditorModel;
    if (s.setModel(o), !Qwn(t?.viewState)) {
      const a = this.loadEditorViewState(e, n);
      a && (t?.selection && (a.cursorState = []), s.restoreViewState(a));
    }
    t && lHe(t, s, 1), s.updateOptions(this.getReadonlyConfiguration(r.isReadonly()));
  }
  revealLastLine() {
    const e = this.editorControl;
    if (!e) return;
    const t = e.getModel();
    if (t) {
      const n = t.getLineCount();
      e.revealPosition({
        lineNumber: n,
        column: t.getLineMaxColumn(n)
      }, 0);
    }
  }
  clearInput() {
    super.clearInput(), this.editorControl?.setModel(null);
  }
  tracksEditorViewState(e) {
    return e instanceof q8 || e instanceof Oye;
  }
};
zyr = re([C(2, wt), C(3, _n), C(4, Fv), C(5, Gr), C(6, ys), C(7, hn), C(8, Mi)], zyr);
var oen = class extends zyr {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(oen.ID, e, t, n, i, r, o, s, l), this.modelService = a, this.languageService = c;
  }
  createEditorControl(e, t) {
    super.createEditorControl(e, t);
    const n = this.editorControl;
    n && this._register(n.onDidPaste(i => this.onDidEditorPaste(i, n)));
  }
  onDidEditorPaste(e, t) {
    if (this.input instanceof q8 && this.input.hasLanguageSetExplicitly || e.range.startLineNumber !== 1 || e.range.startColumn !== 1 || t.getOption(96)) return;
    const n = t.getModel();
    if (!n || !(n.getLineCount() === e.range.endLineNumber && n.getLineMaxColumn(e.range.endLineNumber) === e.range.endColumn) || n.getLanguageId() !== ky) return;
    let s;
    if (e.languageId) s = {
      id: e.languageId,
      source: "event"
    };else {
      const o = this.languageService.guessLanguageIdByFilepathOrFirstLine(n.uri, n.getLineContent(1).substr(0, 1e3)) ?? void 0;
      o && (s = {
        id: o,
        source: "guess"
      });
    }
    if (s && s.id !== ky) {
      this.input instanceof q8 && s.source === "event" ? this.input.setLanguageId(s.id) : n.setLanguage(this.languageService.createById(s.id));
      const o = this.modelService.getCreationOptions(n.getLanguageId(), n.uri, n.isForSimpleWidget);
      n.detectIndentation(o.insertSpaces, o.tabSize);
    }
  }
};
oen.ID = "workbench.editors.textResourceEditor", oen = re([C(1, wt), C(2, _n), C(3, Fv), C(4, Gr), C(5, hn), C(6, ys), C(7, yc), C(8, gc), C(9, Mi)], oen), E8n(), Rz(), PEt(), hHe(), s4o(), I(), ut(), Nc(), us(), E8n(), nt(), I(), ut(), Ct(), I(), YEe(), Wi(), E6();
var ujn = class extends xpe {
  constructor(e, t, n) {
    super(), this.resource = e, this.name = t, this.fileService = n, this.mime = ab.binary;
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
      const e = await this.fileService.stat(this.resource);
      this.etag = e.etag, typeof e.size == "number" && (this.size = e.size);
    }
    return super.resolve();
  }
};
ujn = re([C(2, Mi)], ujn), Vn(), Wi(), I(), ut(), Ls(), Zp(), Nc(), BA(), kx(), A5(), us(), Jt(), we(), Vn(), Ir(), wi(), di(), xD(), W0(), rf(), I(), Jt(), BU(), Ff(), NE();
var xWe = class {
  constructor(e) {
    this._container = e;
  }
  set text(e) {
    Cp(this._container, ...bS(e ?? ""));
  }
  set title(e) {
    !this.hover && e ? this.hover = tF().setupManagedHover(dh("mouse"), this._container, e) : this.hover && this.hover.update(e);
  }
  dispose() {
    this.hover?.dispose();
  }
};
Wi(), GS(), jc();