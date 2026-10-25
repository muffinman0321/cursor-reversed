var ZCI = class {
    getHeight(t) {
      return 22;
    }
    getTemplateId(t) {
      return "HelpItemTemplate";
    }
  },
  JCI = class {
    constructor() {
      this.templateId = "HelpItemTemplate";
    }
    renderTemplate(t) {
      t.classList.add("remote-help-tree-node-item");
      const e = gr(t, wi(".remote-help-tree-node-item-icon"));
      return {
        parent: t,
        icon: e
      };
    }
    renderElement(t, e, n, i) {
      const r = n.parent;
      gr(r, n.icon), n.icon.classList.add(...t.element.iconClasses);
      const s = gr(r, wi(".help-item-label"));
      s.innerText = t.element.label;
    }
    disposeTemplate(t) {}
  },
  eTI = class {
    hasChildren(t) {
      return t instanceof gJc;
    }
    getChildren(t) {
      return t instanceof gJc && t.items ? t.items : [];
    }
  },
  gJc = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this.viewModel = t, this.openerService = e, this.quickInputService = n, this.commandService = i, this.remoteExplorerService = r, this.environmentService = s, this.workspaceContextService = o, this.walkthroughsService = a, this.updateItems(), this._register(t.onDidChangeHelpInformation(() => this.updateItems()));
    }
    createHelpItemValue(t, e) {
      return new tTI(this.commandService, this.walkthroughsService, t.extensionDescription, typeof t.remoteName == "string" ? [t.remoteName] : t.remoteName, t.virtualWorkspace, t[e]);
    }
    updateItems() {
      const t = [],
        e = this.viewModel.helpInformation.filter(r => r.getStarted);
      if (e.length) {
        const r = e.map(o => this.createHelpItemValue(o, "getStarted")),
          s = this.items?.find(o => o.icon === r0b) ?? new nTI(r0b, D(8867, null), r, this.quickInputService, this.environmentService, this.openerService, this.remoteExplorerService, this.workspaceContextService, this.commandService);
        s.values = r, t.push(s);
      }
      const n = this.viewModel.helpInformation.filter(r => r.documentation);
      if (n.length) {
        const r = n.map(o => this.createHelpItemValue(o, "documentation")),
          s = this.items?.find(o => o.icon === s0b) ?? new u6b(s0b, D(8868, null), r, this.quickInputService, this.environmentService, this.openerService, this.remoteExplorerService, this.workspaceContextService);
        s.values = r, t.push(s);
      }
      const i = this.viewModel.helpInformation.filter(r => r.issues);
      if (i.length) {
        const r = i.map(o => this.createHelpItemValue(o, "issues")),
          s = this.items?.find(o => o.icon === o0b) ?? new u6b(o0b, D(8869, null), r, this.quickInputService, this.environmentService, this.openerService, this.remoteExplorerService, this.workspaceContextService);
        s.values = r, t.push(s);
      }
      if (t.length) {
        const r = this.viewModel.helpInformation.map(o => this.createHelpItemValue(o, "reportIssue")),
          s = this.items?.find(o => o.icon === a0b) ?? new iTI(a0b, D(8870, null), r, this.quickInputService, this.environmentService, this.commandService, this.openerService, this.remoteExplorerService, this.workspaceContextService);
        s.values = r, t.push(s);
      }
      t.length && (this.items = t);
    }
  },
  tTI = class {
    constructor(t, e, n, i, r, s) {
      this.commandService = t, this.walkthroughService = e, this.extensionDescription = n, this.remoteAuthority = i, this.virtualWorkspace = r, this.urlOrCommandOrId = s;
    }
    get description() {
      return this.getUrl().then(() => this._description);
    }
    get url() {
      return this.getUrl();
    }
    async getUrl() {
      if (this._url === void 0) {
        if (typeof this.urlOrCommandOrId == "string") {
          if (st.parse(this.urlOrCommandOrId).authority) this._url = this.urlOrCommandOrId;else {
            const e = this.commandService.executeCommand(this.urlOrCommandOrId).then(i => (this._url = i, this._url)),
              n = new Promise(i => setTimeout(() => i(""), 500));
            this._url = await Promise.race([e, n]);
          }
        } else if (this.urlOrCommandOrId?.id) try {
          const t = `${this.extensionDescription.id}#${this.urlOrCommandOrId.id}`,
            e = await this.walkthroughService.getWalkthrough(t);
          this._description = e.title, this._url = t;
        } catch {}
      }
      return this._url === void 0 && (this._url = ""), this._url;
    }
  },
  vJc = class {
    constructor(t, e, n, i, r, s, o) {
      this.icon = t, this.label = e, this.values = n, this.quickInputService = i, this.environmentService = r, this.remoteExplorerService = s, this.workspaceContextService = o, this.iconClasses = [], this.iconClasses.push(...ni.asClassNameArray(t)), this.iconClasses.push("remote-help-tree-node-item-icon");
    }
    async getActions() {
      return (await Promise.all(this.values.map(async t => ({
        label: t.extensionDescription.displayName || t.extensionDescription.identifier.value,
        description: (await t.description) ?? (await t.url),
        url: await t.url,
        extensionDescription: t.extensionDescription
      })))).filter(t => t.description);
    }
    async handleClick() {
      const t = this.environmentService.remoteAuthority;
      if (t) {
        for (let e = 0; e < this.remoteExplorerService.targetType.length; e++) if (t.startsWith(this.remoteExplorerService.targetType[e])) {
          for (const n of this.values) if (n.remoteAuthority) {
            for (const i of n.remoteAuthority) if (t.startsWith(i)) {
              await this.takeAction(n.extensionDescription, await n.url);
              return;
            }
          }
        }
      } else {
        const e = Lxn(this.workspaceContextService.getWorkspace())?.scheme;
        if (e) {
          for (let n = 0; n < this.remoteExplorerService.targetType.length; n++) for (const i of this.values) if (i.virtualWorkspace && i.remoteAuthority) {
            for (const r of i.remoteAuthority) if (this.remoteExplorerService.targetType[n].startsWith(r) && e.startsWith(i.virtualWorkspace)) {
              await this.takeAction(i.extensionDescription, await i.url);
              return;
            }
          }
        }
      }
      if (this.values.length > 1) {
        const e = await this.getActions();
        if (e.length) {
          const n = await this.quickInputService.pick(e, {
            placeHolder: D(8871, null)
          });
          n && (await this.takeAction(n.extensionDescription, n.url));
        }
      } else await this.takeAction(this.values[0].extensionDescription, await this.values[0].url);
    }
  },
  nTI = class extends vJc {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(t, e, n, i, r, o, a), this.openerService = s, this.commandService = l;
    }
    async takeAction(t, e) {
      if ([Mt.http, Mt.https].includes(st.parse(e).scheme)) {
        this.openerService.open(e, {
          allowCommands: !0
        });
        return;
      }
      this.commandService.executeCommand("workbench.action.openWalkthrough", e);
    }
  },
  u6b = class extends vJc {
    constructor(t, e, n, i, r, s, o, a) {
      super(t, e, n, i, r, o, a), this.openerService = s;
    }
    async takeAction(t, e) {
      await this.openerService.open(st.parse(e), {
        allowCommands: !0
      });
    }
  },
  iTI = class extends vJc {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(t, e, n, i, r, a, l), this.commandService = s, this.openerService = o;
    }
    async getActions() {
      return Promise.all(this.values.map(async t => ({
        label: t.extensionDescription.displayName || t.extensionDescription.identifier.value,
        description: "",
        url: await t.url,
        extensionDescription: t.extensionDescription
      })));
    }
    async takeAction(t, e) {
      e ? await this.openerService.open(st.parse(e)) : await this.commandService.executeCommand("workbench.action.openIssueReporter", [t.identifier.value]);
    }
  },
  fon = class extends lQe {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
      super(e, n, i, s, r, a, o, l, p, f), this.viewModel = t, this.quickInputService = c, this.commandService = u, this.remoteExplorerService = d, this.environmentService = h, this.workspaceContextService = g, this.walkthroughsService = _;
    }
    renderBody(t) {
      super.renderBody(t), t.classList.add("remote-help");
      const e = document.createElement("div");
      e.classList.add("remote-help-content"), t.appendChild(e), this.tree = this.instantiationService.createInstance(LHe, "RemoteHelp", e, new ZCI(), [new JCI()], new eTI(), {
        accessibilityProvider: {
          getAriaLabel: i => i.label,
          getWidgetAriaLabel: () => D(8872, null)
        }
      });
      const n = this._register(new gJc(this.viewModel, this.openerService, this.quickInputService, this.commandService, this.remoteExplorerService, this.environmentService, this.workspaceContextService, this.walkthroughsService));
      this.tree.setInput(n), this._register(sn.debounce(this.tree.onDidOpen, (i, r) => r, 75, !0)(i => {
        i.element?.handleClick();
      }));
    }
    layoutBody(t, e) {
      super.layoutBody(t, e), this.tree.layout(t, e);
    }
  };
fon.ID = "~remote.helpPanel", fon.TITLE = xt(8881, "Help and feedback"), fon = Ae([F(2, Nl), F(3, Og), F(4, Dr), F(5, fi), F(6, _n), F(7, KS), F(8, oc), F(9, Pl), F(10, sr), F(11, l3), F(12, cs), F(13, Ul), F(14, iv), F(15, kr), F(16, hJc)], fon);
var rTI = class {
    constructor(t) {
      this.id = fon.ID, this.name = fon.TITLE, this.canToggleVisibility = !0, this.hideByDefault = !1, this.group = "help@50", this.order = -10, this.ctorDescriptor = new qp(fon, [t]);
    }
  },
  _Jc = class extends $Qs {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(xUn, l.onDidChangeTargetType, i, t, n, r, s, o, a, e, c, u), this.remoteExplorerService = l, this.helpPanelDescriptor = new rTI(this), this.helpInformation = [], this._onDidChangeHelpInformation = this._register(new Ze()), this.onDidChangeHelpInformation = this._onDidChangeHelpInformation.event, this.hasRegisteredHelpView = !1, this.addConstantViewDescriptors([this.helpPanelDescriptor]), this._register(this.remoteExplorerService.onDidChangeHelpInformation(p => {
        this._setHelpInformation(p);
      })), this._setHelpInformation(this.remoteExplorerService.helpInformation);
      const d = Ui.as(uC.ViewsRegistry);
      d.getViews(this.viewContainer).forEach(p => {
        p.canToggleVisibility && this.viewContainerModel.setVisible(p.id, !0);
      }), this._register(d.onViewsRegistered(p => {
        for (const f of p) if (f.viewContainer.id === xUn) for (const g of f.views) g.canToggleVisibility && this.viewContainerModel.setVisible(g.id, !0);
      }));
    }
    _setHelpInformation(t) {
      const e = [];
      for (const i of t) this._handleRemoteInfoExtensionPoint(i, e);
      this.helpInformation = e, this._onDidChangeHelpInformation.fire();
      const n = Ui.as(uC.ViewsRegistry);
      this.helpInformation.length && !this.hasRegisteredHelpView ? (n.getView(this.helpPanelDescriptor.id) || n.registerViews([this.helpPanelDescriptor], this.viewContainer), this.hasRegisteredHelpView = !0) : this.hasRegisteredHelpView && (n.deregisterViews([this.helpPanelDescriptor], this.viewContainer), this.hasRegisteredHelpView = !1);
    }
    _handleRemoteInfoExtensionPoint(t, e) {
      nlt(t.description, "contribRemoteHelp") && (!t.value.documentation && !t.value.getStarted && !t.value.issues || e.push({
        extensionDescription: t.description,
        getStarted: t.value.getStarted,
        documentation: t.value.documentation,
        reportIssue: t.value.reportIssue,
        issues: t.value.issues,
        remoteName: t.value.remoteName,
        virtualWorkspace: t.value.virtualWorkspace
      }));
    }
    dispose() {
      this.hasRegisteredHelpView && (Ui.as(uC.ViewsRegistry).deregisterViews([this.helpPanelDescriptor], this.viewContainer), this.hasRegisteredHelpView = !1), super.dispose();
    }
    getFilterOn(t) {
      return o$e(t.remoteAuthority) ? t.remoteAuthority[0] : t.remoteAuthority;
    }
    setFilter(t) {}
    getTitle() {
      return D(8873, null);
    }
  };
_Jc = Ae([F(0, Td), F(1, kr), F(2, yi), F(3, fi), F(4, _n), F(5, Ul), F(6, Og), F(7, nd), F(8, l3), F(9, KS), F(10, Ni)], _Jc), Ui.as(uC.ViewContainersRegistry).registerViewContainer({
  id: xUn,
  title: xt(8882, "Remote Explorer"),
  ctorDescriptor: new qp(_Jc),
  hideIfEmpty: !0,
  viewOrderDelegate: {
    getOrder: t => {
      if (!t) return;
      let e = /^targets@(\d+)$/.exec(t);
      if (e) return -1e3;
      if (e = /^details(@(\d+))?$/.exec(t), e) return -500 + Number(e[2]);
      if (e = /^help(@(\d+))?$/.exec(t), e) return -10;
    }
  },
  icon: vGE,
  order: 4
}, 0);
var bJc = class {
  constructor(t, e) {
    t.getEnvironment().then(n => {
      n && e.setPerformanceMarks("server", n.marks);
    });
  }
};
bJc = Ae([F(0, Fh), F(1, IVe)], bJc);
var sTI = class {
    get lastReport() {
      return this._lastReport;
    }
    constructor(t, e, n, i, r) {
      this.location = e, this._isDisposed = !1, this._lastReport = n, this._currentProgressPromiseResolve = null, this._currentProgress = null, this._currentTimer = null;
      const s = new Promise(o => this._currentProgressPromiseResolve = o);
      t.withProgress({
        location: e,
        buttons: i
      }, o => (this._isDisposed || (this._currentProgress = o), s), o => r(o, this._lastReport)), this._lastReport && this.report();
    }
    dispose() {
      this._isDisposed = !0, this._currentProgressPromiseResolve && (this._currentProgressPromiseResolve(), this._currentProgressPromiseResolve = null), this._currentProgress = null, this._currentTimer && (this._currentTimer.dispose(), this._currentTimer = null);
    }
    report(t) {
      t && (this._lastReport = t), this._lastReport && this._currentProgress && this._currentProgress.report({
        message: this._lastReport
      });
    }
    startTimer(t) {
      this.stopTimer(), this._currentTimer = new oTI(this, t);
    }
    stopTimer() {
      this._currentTimer && (this._currentTimer.dispose(), this._currentTimer = null);
    }
  },
  oTI = class {
    constructor(t, e) {
      this._parent = t, this._completionTime = e, this._renderInterval = ont(Ut, () => this._render(), 1e3), this._render();
    }
    dispose() {
      this._renderInterval.dispose();
    }
    _render() {
      const t = this._completionTime - Date.now();
      if (t < 0) return;
      const e = Math.ceil(t / 1e3);
      e === 1 ? this._parent.report(D(8874, null, e)) : this._parent.report(D(8875, null, e));
    }
  },
  d6b = 40 * 1e3,
  VXi = class extends at {
    constructor(t, e, n, i, r) {
      super();
      const s = t.getConnection();
      if (s) {
        let l = function (S, k, w = null) {
            return d && (d.dispose(), d = null), S || (S = u ? 15 : 20), new sTI(e, S, w, k.map(T => T.label), (T, I) => {
              typeof T < "u" && k[T] ? k[T].callback() : S === 20 ? d = l(15, k, I) : c();
            });
          },
          c = function () {
            d && (d.dispose(), d = null);
          };
        var o = l,
          a = c;
        let u = !1;
        this._register(n.onShow(() => u = !0)), this._register(n.onHide(() => u = !1));
        let d = null,
          h = null;
        const p = this._register(new ei());
        let f;
        this._register(On(() => {
          f?.close(), f = void 0;
        }));
        let g = "",
          _ = 0,
          b = 0;
        const y = {
          label: D(8876, null),
          callback: () => {
            if (h) {
              h.skipWait(), h = null;
              return;
            }
            t.retryConnection();
          }
        };
        this._register(s.onDidStateChange(S => {
          switch (d?.stopTimer(), p.clear(), S.type) {
            case 0:
              g = S.reconnectionToken, _ = Date.now() - S.millisSinceLastIncomingData, b = 0, (d || S.millisSinceLastIncomingData > d6b) && (d || (d = l(null, [y])), d.report(D(8877, null)));
              break;
            case 1:
              d && (h = S, d = l(null, [y]), d.startTimer(Date.now() + 1e3 * S.durationSeconds));
              break;
            case 2:
              g = S.reconnectionToken, _ = Date.now() - S.millisSinceLastIncomingData, b = S.attempt, (d || S.millisSinceLastIncomingData > d6b) && (d = l(null, [y]), d.report(D(8878, null)), p.value = n.onShow(() => {
                d && d.location === 20 && (d = l(15, [y], d.lastReport));
              }));
              break;
            case 3:
              if (g = S.reconnectionToken, _ = Date.now() - S.millisSinceLastIncomingData, b = S.attempt, c(), S.handled) {
                i.info("Error handled: Not showing a notification for the error.");
                break;
              }
              f?.close(), f = r.prompt(Wa.Error, D(8879, null), [{
                label: D(8880, null),
                run: () => {
                  t.retryConnection();
                }
              }], {
                sticky: !0,
                id: "remote.reconnectGaveUp"
              });
              break;
            case 4:
              g = S.reconnectionToken, _ = Date.now() - S.millisSinceLastIncomingData, b = S.attempt, c(), f?.close(), f = void 0;
              break;
          }
        }));
      }
    }
  };
VXi.ID = "workbench.contrib.remoteAgentConnectionStatusListener", VXi = Ae([F(0, Fh), F(1, HS), F(2, Pl), F(3, Ni), F(4, $r)], VXi), E(), Lt(), If(), Xn(), qt(), Ve(), ss(), fL(), Xf(), Vi(), ds(), Yi(), id(), Gu(), _le(), AM(), bd(), Ri(), Da(), wr(), ape(), Hqe(), pRe(), Xi(), By(), F$(), Rk(), ug(), Oa(), au(), voe(), M0(), na(), E(), vs(), Lt(), v_();
var DqR = Xa("extensions-view-icon", yt.extensions, D(6635, null)),
  NqR = Xa("extensions-manage", yt.gear, D(6636, null)),
  LqR = Xa("extensions-clear-search-results", yt.clearAll, D(6637, null)),
  OqR = Xa("extensions-refresh", yt.refresh, D(6638, null)),
  FqR = Xa("extensions-filter", yt.filter, D(6639, null)),
  BqR = Xa("extensions-install-local-in-remote", yt.cloudDownload, D(6640, null)),
  UqR = Xa("extensions-install-workspace-recommended", yt.cloudDownload, D(6641, null)),
  jqR = Xa("extensions-configure-recommended", yt.pencil, D(6642, null)),
  $qR = Xa("extensions-sync-enabled", yt.sync, D(6643, null)),
  HqR = Xa("extensions-sync-ignored", yt.syncIgnored, D(6644, null)),
  WqR = Xa("extensions-remote", yt.remote, D(6645, null)),
  GqR = Xa("extensions-install-count", yt.cloudDownload, D(6646, null)),
  qqR = Xa("extensions-private", yt.lock, D(6647, null)),
  zqR = Xa("extensions-rating", yt.star, D(6648, null)),
  VqR = Xa("extensions-pre-release", yt.versions, D(6649, null)),
  KqR = Xa("extensions-sponsor", yt.heartFilled, D(6650, null)),
  YqR = Xa("extensions-star-full", yt.starFull, D(6651, null)),
  XqR = Xa("extensions-star-half", yt.starHalf, D(6652, null)),
  QqR = Xa("extensions-star-empty", yt.starEmpty, D(6653, null)),
  aTI = Xa("extensions-error-message", yt.error, D(6654, null)),
  lTI = Xa("extensions-warning-message", yt.warning, D(6655, null)),
  cTI = Xa("extensions-info-message", yt.info, D(6656, null)),
  ZqR = Xa("extension-workspace-trust", yt.shield, D(6657, null)),
  JqR = Xa("extension-activation-time", yt.history, D(6658, null));
kc(), Sn(), Ns(), To(), Jf(), r5(), ur(), _d(), rb(), bi(), nT(), jp();