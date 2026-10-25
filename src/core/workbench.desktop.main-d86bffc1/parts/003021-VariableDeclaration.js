var Nwk = class {
    getHeight() {
      return 22;
    }
    getTemplateId() {
      return Gct.TEMPLATE_ID;
    }
  },
  ixa = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super({
        ...e,
        titleMenuId: Le.SCMSourceControlTitle
      }, n, i, a, o, s, r, c, l, u), this.scmViewService = t, this.disposables = this._register(new We());
    }
    renderBody(e) {
      super.renderBody(e), this.disposables.clear();
      const t = Ze(e, ze(".scm-view.scm-repositories-view")),
        n = () => {
          const o = this.configurationService.getValue("scm.providerCountBadge");
          t.classList.toggle("hide-provider-counts", o === "hidden"), t.classList.toggle("auto-provider-counts", o === "auto");
        };
      this.disposables.add(It.filter(this.configurationService.onDidChangeConfiguration, o => o.affectsConfiguration("scm.providerCountBadge"), this.disposables)(n)), n();
      const i = new Nwk(),
        r = this.instantiationService.createInstance(Gct, Le.SCMSourceControlInline, m_r(this.instantiationService)),
        s = {
          getId: o => o.provider.id
        };
      this.list = this.instantiationService.createInstance(WV, "SCM Main", t, i, [r], {
        identityProvider: s,
        horizontalScrolling: !1,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles,
        accessibilityProvider: {
          getAriaLabel(o) {
            return o.provider.label;
          },
          getWidgetAriaLabel() {
            return k(9307, null);
          }
        }
      }), this._register(this.list), this.disposables.add(this.list.onDidChangeSelection(this.onListSelectionChange, this)), this.disposables.add(this.list.onDidChangeFocus(this.onDidChangeFocus, this)), this._register(this.list.onContextMenu(this.onListContextMenu, this)), this.disposables.add(this.scmViewService.onDidChangeRepositories(this.onDidChangeRepositories, this)), this.disposables.add(this.scmViewService.onDidChangeVisibleRepositories(this.updateListSelection, this)), this.orientation === Ap.VERTICAL && this.disposables.add(this.configurationService.onDidChangeConfiguration(o => {
        o.affectsConfiguration("scm.repositories.visible") && this.updateBodySize();
      })), this.onDidChangeRepositories(), this.updateListSelection();
    }
    onDidChangeRepositories() {
      this.list.splice(0, this.list.length, this.scmViewService.repositories), this.updateBodySize();
    }
    focus() {
      super.focus(), this.list.domFocus();
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this.list.layout(e, t);
    }
    updateBodySize() {
      if (this.orientation === Ap.HORIZONTAL) return;
      const e = this.configurationService.getValue("scm.repositories.visible"),
        t = this.list.length === 0,
        n = Math.min(this.list.length, e) * 22;
      this.minimumBodySize = e === 0 ? 22 : n, this.maximumBodySize = e === 0 || t ? Number.POSITIVE_INFINITY : n;
    }
    onListContextMenu(e) {
      if (!e.element) return;
      const t = e.element.provider,
        i = this.scmViewService.menus.getRepositoryMenus(t).repositoryContextMenu,
        r = vJt(i),
        s = new w2m(() => this.list.getSelectedElements());
      s.onWillRun(() => this.list.domFocus()), this.contextMenuService.showContextMenu({
        actionRunner: s,
        getAnchor: () => e.anchor,
        getActions: () => r,
        getActionsContext: () => t,
        onHide: () => s.dispose()
      });
    }
    onListSelectionChange(e) {
      if (e.browserEvent && e.elements.length > 0) {
        const t = this.list.scrollTop;
        this.scmViewService.visibleRepositories = e.elements, this.list.scrollTop = t;
      }
    }
    onDidChangeFocus(e) {
      e.browserEvent && e.elements.length > 0 && this.scmViewService.focus(e.elements[0]);
    }
    updateListSelection() {
      const e = this.list.getSelection(),
        t = new Set(ba.map(e, o => this.list.element(o))),
        n = new Set(this.scmViewService.visibleRepositories),
        i = new Set(ba.filter(n, o => !t.has(o))),
        r = new Set(ba.filter(t, o => !n.has(o)));
      if (i.size === 0 && r.size === 0) return;
      const s = e.filter(o => !r.has(this.list.element(o)));
      for (let o = 0; o < this.list.length; o++) i.has(this.list.element(o)) && s.push(o);
      this.list.setSelection(s), s.length > 0 && s.indexOf(this.list.getFocus()[0]) === -1 && (this.list.setAnchor(s[0]), this.list.setFocus([s[0]]));
    }
  };
ixa = re([C(1, O8), C(2, Yr), C(3, Jo), C(4, wt), C(5, ah), C(6, Tn), C(7, qt), C(8, zs), C(9, Gr), C(10, _a)], ixa), I(), cE(), nt(), ka(), us(), Vn(), Sn(), ep(), mc(), di(), bd(), Xn();
var rxa = class extends s7 {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(t6n, {
      mergeViewWithContainerWhenSingleView: !0
    }, t, s, e, n, o, i, r, a, c, l);
  }
  create(e) {
    super.create(e), e.classList.add("scm-viewlet");
  }
  getOptimalWidth() {
    return 400;
  }
};
rxa = re([C(0, Vc), C(1, wt), C(2, Jo), C(3, Gr), C(4, _n), C(5, qt), C(6, Ua), C(7, ei), C(8, ah), C(9, Gn)], rxa);
var ZZn = Fi("source-control-view-icon", Oe.sourceControl, k(9227, null)),
  FMt = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: t6n,
    title: De(9236, "Source Control"),
    ctorDescriptor: new uc(rxa),
    storageId: "workbench.scm.views.state",
    icon: ZZn,
    alwaysUseContainerInfo: !0,
    order: 2,
    hideIfEmpty: !0
  }, 0, {
    doNotRegisterOpenCommand: !0
  }),
  Vct = yn.as(Am.ViewsRegistry),
  Hrn = k(9228, null);
Vct.registerViewWelcomeContent(LF, {
  content: k(9229, null),
  when: "default"
}), Vct.registerViewWelcomeContent(LF, {
  content: k(9230, null),
  when: he.and(he.equals("scm.providerCount", 0), $ct.IsEnabled, $ct.IsTrusted.toNegated())
}), Vct.registerViewWelcomeContent(LF, {
  content: `[${k(9231, null)}](command:${Hct})`,
  when: he.and(he.equals("scm.providerCount", 0), $ct.IsEnabled, $ct.IsTrusted.toNegated())
}), Vct.registerViewWelcomeContent(c$e, {
  content: k(9232, null),
  when: V0.SCMHistoryItemCount.isEqualTo(0)
}), Vct.registerViews([{
  id: BRo,
  containerTitle: Hrn,
  name: De(9237, "Repositories"),
  singleViewPaneContainerTitle: k(9233, null),
  ctorDescriptor: new uc(ixa),
  canToggleVisibility: !0,
  hideByDefault: !0,
  canMoveView: !0,
  weight: 20,
  order: 0,
  when: he.and(he.has("scm.providerCount"), he.notEquals("scm.providerCount", 0)),
  containerIcon: ZZn
}], FMt), Vct.registerViews([{
  id: LF,
  containerTitle: Hrn,
  name: De(9238, "Changes"),
  singleViewPaneContainerTitle: Hrn,
  ctorDescriptor: new uc(ZIa),
  canToggleVisibility: !0,
  canMoveView: !0,
  weight: 40,
  order: 1,
  containerIcon: ZZn,
  openCommandActionDescriptor: {
    id: FMt.id,
    mnemonicTitle: k(9234, null),
    keybindings: {
      primary: 0,
      win: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyG
      },
      linux: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyG
      },
      mac: {
        primary: Me.WinCtrl | Me.Shift | ve.KeyG
      }
    },
    order: 2
  }
}], FMt), Vct.registerViews([{
  id: c$e,
  containerTitle: Hrn,
  name: De(9239, "Graph"),
  singleViewPaneContainerTitle: k(9235, null),
  ctorDescriptor: new uc(nxa),
  canToggleVisibility: !0,
  canMoveView: !0,
  weight: 40,
  order: 3,
  when: he.and(he.has("scm.historyProviderCount"), he.notEquals("scm.historyProviderCount", 0)),
  containerIcon: ZZn
}], FMt);
var QZn = class {
  constructor(e) {
    this.contextKeyService = e, this._registered = !1, this._store = new We();
    const t = () => {
        if (!this._registered && ZKo(this.contextKeyService)) {
          if (Vct.getView(iat)) {
            this._registered = !0;
            return;
          }
          yn.as(Am.ViewsRegistry).registerViews([{
            id: iat,
            containerTitle: Hrn,
            name: De(9240, "Agent Review"),
            singleViewPaneContainerTitle: Hrn,
            ctorDescriptor: new uc(Wct),
            canToggleVisibility: !0,
            canMoveView: !0,
            weight: 40,
            order: 2,
            containerIcon: ZZn
          }], FMt), this._registered = !0;
        }
      },
      n = () => {
        if (!this._registered) return;
        const r = yn.as(Am.ViewsRegistry),
          o = r.getViews(FMt).find(a => a.id === iat);
        o && r.deregisterViews([o], FMt), this._registered = !1;
      },
      i = jNb(this.contextKeyService, this._store);
    i.nonReactive() === !0 ? t() : n(), this._store.add(i.event(r => {
      r ? t() : n();
    }));
  }
  dispose() {
    this._store.dispose();
  }
};
QZn.ID = "workbench.contrib.editorBugbotViewGatedRegistration", QZn = re([C(0, Tn)], QZn), ls(QZn.ID, QZn, ds.AfterRestored), rs.registerCommandAndKeybindingRule({
  id: "workbench.scm.action.focusPreviousInput",
  weight: 200,
  when: V0.RepositoryVisibilityCount.notEqualsTo(0),
  handler: async e => {
    const n = await e.get(Oc).openView(LF);
    n && n.focusPreviousInput();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.scm.action.focusNextInput",
  weight: 200,
  when: V0.RepositoryVisibilityCount.notEqualsTo(0),
  handler: async e => {
    const n = await e.get(Oc).openView(LF);
    n && n.focusNextInput();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.scm.action.focusPreviousResourceGroup",
  weight: 200,
  handler: async e => {
    const n = await e.get(Oc).openView(LF);
    n && n.focusPreviousResourceGroup();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.scm.action.focusNextResourceGroup",
  weight: 200,
  handler: async e => {
    const n = await e.get(Oc).openView(LF);
    n && n.focusNextResourceGroup();
  }
}), I(), Mn(), cE(), un(O8, yxr, 1), I(), ms(), we(), di(), Xn(), wi(), hi(), xo();
var JZn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.workspaceContextService = e, this.repositoryTrackerService = t, this.logService = n, this.commandService = i, !bgt.isBcIdWindow && (this.trackCurrentWorkspaceFolders(), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
      this.trackCurrentWorkspaceFolders();
    })), this.registerCommands());
  }
  registerCommands() {
    xi.registerCommand("repositoryTracker.getStoredPath", async (e, t) => t ? e.get(bKn).getRepositoryPath(t) : void 0), xi.registerCommand("repositoryTracker.removeStoredPath", async (e, t) => t ? e.get(bKn).removeRepositoryPath(t) : void 0), xi.registerCommand("repositoryTracker.isOrInCurrentWorkspace", async (e, t) => t ? e.get(bKn).isOrInCurrentWorkspace(t) : !1);
  }
  trackCurrentWorkspaceFolders() {
    if (bgt.isBcIdWindow) return;
    const e = this.workspaceContextService.getWorkspace();
    for (const t of e.folders) this.trackWorkspaceFolder(t);
  }
  async trackWorkspaceFolder(e) {
    const t = e.uri;
    if (t.scheme === ft.file && !bgt.isBcIdWindow) try {
      const n = await this.commandService.executeCommand("composer.getCurrentWorkspaceRepoUrl");
      n ? await this.repositoryTrackerService.storeRepositoryPath(n, t) : this.logService.trace(`[RepositoryTracker] No remote URL found for workspace folder: ${t.toString()}`);
    } catch (n) {
      this.logService.error(`[RepositoryTracker] Failed to track workspace folder at ${t.toString()}`, n);
    }
  }
};
JZn.ID = "workbench.contrib.repositoryTracker", JZn = re([C(0, ei), C(1, bKn), C(2, Gn), C(3, Wn)], JZn), ls(JZn.ID, JZn, ds.Eventually), I(), Hr(), hi(), qn(), Cc(), ut(), ni(), dn(), wm(), Mn(), ob(), SZ(), pr(), W0(), Id(), ms(), Nc(), bd(), I(), Lr(), Qt(), ut(), ni(), Lp(), zw();
var M2m = "workbench.debug.viewlet.action.copyWorkspaceVariableValue",
  D2m = k(7959, null);
Ye(class extends vt {
  constructor() {
    super({
      id: M2m,
      title: D2m,
      f1: !1
    });
  }
  run(e, t) {
    const n = e.get(Fu);
    t.value && n.writeText(t.value);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "_executeNotebookVariableProvider",
      title: k(7960, null),
      f1: !1
    });
  }
  async run(e, t) {
    if (!t) return [];
    const n = Ae.revive(t),
      i = e.get(ZF),
      s = e.get(P_).getNotebookTextModel(n);
    if (!s) return [];
    const o = i.getMatchingKernel(s).selected;
    return o && o.hasVariableProvider ? await o.provideVariables(s.uri, void 0, "named", 0, ur.None).map(c => c).toPromise() : [];
  }
}), I(), we(), Xn(), Hp(), Sn();
var eQn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._debugService = e, this._logService = t, this._accessibilityService = n, this._configurationService = i, this._listener = this._register(new on()), this._setListener(), this._register(i.onDidChangeConfiguration(r => {
      r.affectsConfiguration("accessibility.debugWatchVariableAnnouncements") && this._setListener();
    }));
  }
  _setListener() {
    this._configurationService.getValue("accessibility.debugWatchVariableAnnouncements") && !this._listener.value ? this._listener.value = this._debugService.getModel().onDidChangeWatchExpressionValue(t => {
      !t || t.value === KR.DEFAULT_VALUE || (this._accessibilityService.alert(`${t.name} = ${t.value}`), this._logService.trace(`debugAccessibilityAnnouncerValueChanged ${t.name} ${t.value}`));
    }) : this._listener.clear();
  }
};
eQn.ID = "workbench.contrib.debugWatchAccessibilityAnnouncer", eQn = re([C(0, nu), C(1, Gn), C(2, Cm), C(3, qt)], eQn), I(), qn(), ut(), _h(), pr();
function Owk() {
  yn.as(gu.Configuration).registerConfiguration({
    id: "debug",
    order: 20,
    title: k(6042, null),
    type: "object",
    properties: {
      "debug.showVariableTypes": {
        type: "boolean",
        description: k(6043, null),
        default: !1
      },
      "debug.allowBreakpointsEverywhere": {
        type: "boolean",
        description: k(6044, null),
        default: !1
      },
      "debug.gutterMiddleClickAction": {
        type: "string",
        enum: ["logpoint", "conditionalBreakpoint", "triggeredBreakpoint", "none"],
        description: k(6045, null),
        enumDescriptions: [k(6046, null), k(6047, null), k(6048, null), k(6049, null)],
        default: "logpoint"
      },
      "debug.openExplorerOnEnd": {
        type: "boolean",
        description: k(6050, null),
        default: !1
      },
      "debug.closeReadonlyTabsOnEnd": {
        type: "boolean",
        description: k(6051, null),
        default: !1
      },
      "debug.inlineValues": {
        type: "string",
        enum: ["on", "off", "auto"],
        description: k(6052, null),
        enumDescriptions: [k(6053, null), k(6054, null), k(6055, null)],
        default: "auto"
      },
      "debug.toolBarLocation": {
        enum: ["floating", "docked", "commandCenter", "hidden"],
        markdownDescription: k(6056, null, "`#window.commandCenter#`"),
        default: "floating",
        markdownEnumDescriptions: [k(6057, null), k(6058, null), k(6059, null), k(6060, null)]
      },
      "debug.showInStatusBar": {
        enum: ["never", "always", "onFirstSessionStart"],
        enumDescriptions: [k(6061, null), k(6062, null), k(6063, null)],
        description: k(6064, null),
        default: "onFirstSessionStart"
      },
      "debug.internalConsoleOptions": CWp,
      "debug.console.closeOnEnd": {
        type: "boolean",
        description: k(6065, null),
        default: !1
      },
      "debug.terminal.clearBeforeReusing": {
        type: "boolean",
        description: k(6066, null),
        default: !1
      },
      "debug.openDebug": {
        enum: ["neverOpen", "openOnSessionStart", "openOnFirstSessionStart", "openOnDebugBreak"],
        default: "openOnDebugBreak",
        description: k(6067, null)
      },
      "debug.showSubSessionsInToolBar": {
        type: "boolean",
        description: k(6068, null),
        default: !1
      },
      "debug.console.fontSize": {
        type: "number",
        description: k(6069, null),
        default: Di ? 12 : 14
      },
      "debug.console.fontFamily": {
        type: "string",
        description: k(6070, null),
        default: "default"
      },
      "debug.console.lineHeight": {
        type: "number",
        description: k(6071, null),
        default: 0
      },
      "debug.console.wordWrap": {
        type: "boolean",
        description: k(6072, null),
        default: !0
      },
      "debug.console.historySuggestions": {
        type: "boolean",
        description: k(6073, null),
        default: !0
      },
      "debug.console.collapseIdenticalLines": {
        type: "boolean",
        description: k(6074, null),
        default: !0
      },
      "debug.console.acceptSuggestionOnEnter": {
        enum: ["off", "on"],
        description: k(6075, null),
        default: "off"
      },
      launch: {
        type: "object",
        description: k(6076, null),
        default: {
          configurations: [],
          compounds: []
        },
        $ref: QJt,
        disallowConfigurationDefault: !0
      },
      "debug.focusWindowOnBreak": {
        type: "boolean",
        description: k(6077, null),
        default: !0
      },
      "debug.focusEditorOnBreak": {
        type: "boolean",
        description: k(6078, null),
        default: !0
      },
      "debug.onTaskErrors": {
        enum: ["debugAnyway", "showErrors", "prompt", "abort"],
        enumDescriptions: [k(6079, null), k(6080, null), k(6081, null), k(6082, null)],
        description: k(6083, null),
        default: "prompt"
      },
      "debug.showBreakpointsInOverviewRuler": {
        type: "boolean",
        description: k(6084, null),
        default: !1
      },
      "debug.showInlineBreakpointCandidates": {
        type: "boolean",
        description: k(6085, null),
        default: !0
      },
      "debug.saveBeforeStart": {
        description: k(6086, null),
        enum: ["allEditorsInActiveGroup", "nonUntitledEditorsInActiveGroup", "none"],
        enumDescriptions: [k(6087, null), k(6088, null), k(6089, null)],
        default: "allEditorsInActiveGroup",
        scope: 6
      },
      "debug.confirmOnExit": {
        description: k(6090, null),
        type: "string",
        enum: ["never", "always"],
        enumDescriptions: [k(6091, null), k(6092, null)],
        default: "never"
      },
      "debug.disassemblyView.showSourceCode": {
        type: "boolean",
        default: !0,
        description: k(6093, null)
      },
      "debug.autoExpandLazyVariables": {
        type: "string",
        enum: ["auto", "on", "off"],
        default: "auto",
        enumDescriptions: [k(6094, null), k(6095, null), k(6096, null)],
        description: k(6097, null)
      },
      "debug.enableStatusBarColor": {
        type: "boolean",
        description: k(6098, null),
        default: !0
      },
      "debug.hideLauncherWhileDebugging": {
        type: "boolean",
        markdownDescription: k(6099, null, "`#debug.toolBarLocation#`"),
        default: !1
      },
      "debug.hideSlowPreLaunchWarning": {
        type: "boolean",
        markdownDescription: k(6100, null),
        default: !1
      }
    }
  });
}
I(), ut(), Gl(), El(), jl(), TD(), hR(), rr(), Lr(), jT(), ii(), we();
var Wrn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.debugService = t, this.modelService = n, this.languageService = i, this.editorWorkerService = r, this.pendingUpdates = new Map(), this._store.add(e.registerTextModelContentProvider(fSe, this)), Wrn.INSTANCE = this;
  }
  dispose() {
    this.pendingUpdates.forEach(e => e.dispose()), super.dispose();
  }
  provideTextContent(e) {
    return this.createOrUpdateContentModel(e, !0);
  }
  static refreshDebugContent(e) {
    Wrn.INSTANCE?.createOrUpdateContentModel(e, !1);
  }
  createOrUpdateContentModel(e, t) {
    const n = this.modelService.getModel(e);
    if (!n && !t) return null;
    let i;
    if (e.query) {
      const s = AGn.getEncodedDebugData(e);
      i = this.debugService.getModel().getSession(s.sessionId);
    }
    if (i || (i = this.debugService.getViewModel().focusedSession), !i) return Promise.reject(new $T(k(6101, null)));
    const r = s => {
      this.debugService.sourceIsNotAvailable(e);
      const o = this.languageService.createById(ky),
        a = s ? k(6102, null, e.path, s) : k(6103, null, e.path);
      return this.modelService.createModel(a, o, e);
    };
    return i.loadSource(e).then(s => {
      if (s && s.body) if (n) {
        const o = s.body.content;
        this.pendingUpdates.get(n.id)?.cancel();
        const c = new So();
        return this.pendingUpdates.set(n.id, c), this.editorWorkerService.computeMoreMinimalEdits(n.uri, [{
          text: o,
          range: n.getFullModelRange()
        }]).then(l => (this.pendingUpdates.delete(n.id), !c.token.isCancellationRequested && l && l.length > 0 && n.applyEdits(l.map(u => Iv.replace(_t.lift(u.range), u.text))), n));
      } else {
        const o = s.body.mimeType || aAy(e)[0],
          a = this.languageService.createByMimeType(o);
        return this.modelService.createModel(s.body.content, a, e);
      }
      return r();
    }, s => r(s.message));
  }
};
Wrn = re([C(0, wc), C(1, nu), C(2, yc), C(3, gc), C(4, ZC)], Wrn), I(), ut(), Sn(), jc(), Nd();
var sxa = class {
  constructor(e, t, n, i) {
    this.debugService = t, this.configurationService = n, this.dialogService = i, this.disposable = e.onBeforeShutdown(async r => r.veto(this.shouldVetoShutdown(r.reason), "veto.debug"));
  }
  shouldVetoShutdown(e) {
    const t = this.debugService.getModel().getSessions().filter(i => i.parentSession === void 0);
    return t.length === 0 || this.configurationService.getValue("debug").confirmOnExit === "never" ? !1 : this.showWindowCloseConfirmation(t.length);
  }
  dispose() {
    return this.disposable.dispose();
  }
  async showWindowCloseConfirmation(e) {
    let t;
    return e === 1 ? t = k(6115, null) : t = k(6116, null), !(await this.dialogService.confirm({
      message: t,
      type: "warning",
      primaryButton: k(6117, null)
    })).confirmed;
  }
};
sxa = re([C(0, Ed), C(1, nu), C(2, qt), C(3, Mc)], sxa), I(), we(), Hp(), Xn();
var tQn = class extends Ee {
  constructor(e, t, n) {
    super();
    const i = e.getViewModel(),
      r = this._register(new on());
    this._register(i.onDidFocusSession(s => {
      r.clear(), s && (r.value = s.onDidChangeReplElements(o => {
        if (!o || !("originalExpression" in o)) return;
        const a = o.toString();
        t.status(a), n.trace("ReplAccessibilityAnnouncer#onDidChangeReplElements", o.originalExpression + ": " + a);
      }));
    }));
  }
};
tQn.ID = "debug.replAccessibilityAnnouncer", tQn = re([C(0, nu), C(1, Cm), C(2, Gn)], tQn), I(), Jt(), tg(), Pve(), zo(), gn(), Si(), Ct(), Ky(), we(), ga(), Ls(), ut(), mm(), ni(), Sn(), dn(), ka(), nt(), ao(), xu(), Em(), tr(), lo(), oc(), us(), Ar(), bd(), I(), Jt(), ow(), yee(), tg(), ro(), zo(), br(), gn(), Si(), ii(), we(), qn(), Ar(), ut(), mm(), ni(), Sn(), dn(), nt(), tr(), Vn(), ap(), oc(), us(), AF(), ep();
var P2m = "debug.actionswidgetposition",
  L2m = "debug.actionswidgety",
  oxa = class extends GW {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(o), this.notificationService = e, this.telemetryService = t, this.debugService = n, this.layoutService = i, this.storageService = r, this.configurationService = s, this.instantiationService = a, this.isVisible = !1, this.isBuilt = !1, this.stopActionViewItemDisposables = this._register(new We()), this.auxWindowCoordinates = new WeakMap(), this.trackPixelRatioListener = this._register(new on()), this.$el = ze("div.debug-toolbar");
      const u = rQi(this.configurationService) === "custom",
        h = u && DW === dS.Mac,
        p = u && (DW === dS.Windows || DW === dS.Linux);
      this.$el.style.transform = `translate(
			min(
				max(${h ? "60px" : "0px"}, calc(-50% + (100vw * var(--x-position)))),
				calc(100vw - 100% - ${p ? "100px" : "0px"})
			),
			var(--y-position)
		)`, this.dragArea = Ze(this.$el, ze("div.drag-area" + Ft.asCSSSelector(LQS)));
      const g = Ze(this.$el, ze("div.action-bar-container"));
      this.debugToolBarMenu = c.createMenu(Le.DebugToolBar, l), this._register(this.debugToolBarMenu), this.activeActions = [], this.actionBar = this._register(new pm(g, {
        orientation: p1.HORIZONTAL,
        actionViewItemProvider: (f, v) => {
          if (f.id === uEr) return this.instantiationService.createInstance(AXn, f, void 0);
          if (f.id === QSe || f.id === fFe) {
            this.stopActionViewItemDisposables.clear();
            const b = this.instantiationService.invokeFunction(y => axa(f, this.stopActionViewItemDisposables, y, {
              hoverDelegate: v.hoverDelegate
            }));
            if (b) return b;
          }
          return ED(this.instantiationService, f, v);
        }
      })), this.updateScheduler = this._register(new sc(() => {
        const f = this.debugService.state,
          v = this.configurationService.getValue("debug").toolBarLocation;
        if (f === 0 || v !== "floating" || this.debugService.getModel().getSessions().every(y => y.suppressDebugToolbar) || f === 1 && this.debugService.initializingOptions?.suppressDebugToolbar) return this.hide();
        const b = HY(this.debugToolBarMenu.getActions({
          shouldForwardArgs: !0
        }));
        nh(b, this.activeActions, (y, w) => y.id === w.id && y.enabled === w.enabled) || (this.actionBar.clear(), this.actionBar.push(b, {
          icon: !0,
          label: !1
        }), this.activeActions = b), this.show();
      }, 20)), this.updateStyles(), this.registerListeners(), this.hide();
    }
    registerListeners() {
      this._register(this.debugService.onDidChangeState(() => this.updateScheduler.schedule())), this._register(this.configurationService.onDidChangeConfiguration(e => {
        e.affectsConfiguration("debug.toolBarLocation") && this.updateScheduler.schedule(), (e.affectsConfiguration("workbench.editor.showTabs") || e.affectsConfiguration("window.commandCenter")) && (this._yRange = void 0, this.setCoordinates());
      })), this._register(this.debugToolBarMenu.onDidChange(() => this.updateScheduler.schedule())), this._register(this.actionBar.actionRunner.onDidRun(e => {
        e.error && !Ia(e.error) && this.notificationService.warn(e.error);
      })), this._register(j_n(this.dragArea, e => {
        new sb(Ii(this.dragArea), e).detail === 2 && (this.setCoordinates(.5, this.yDefault), this.storePosition());
      })), this._register(G_n(this.dragArea, e => {
        this.dragArea.classList.add("dragged");
        const t = Ii(this.layoutService.activeContainer),
          n = new sb(t, e),
          i = this.computeCurrentXPercent(),
          r = this.getCurrentYPosition(),
          s = X7c(t, a => {
            const c = new sb(t, a);
            c.preventDefault(), this.setCoordinates(i + (c.posx - n.posx) / t.innerWidth, r + c.posy - n.posy);
          }),
          o = j_n(t, a => {
            this.storePosition(), this.dragArea.classList.remove("dragged"), s.dispose(), o.dispose();
          });
      })), this._register(this.layoutService.onDidChangePartVisibility(() => this.setCoordinates())), this._register(this.layoutService.onDidChangeActiveContainer(async () => {
        this._yRange = void 0, await this.layoutService.whenContainerStylesLoaded(Ii(this.layoutService.activeContainer)), this.isBuilt && (this.doShowInActiveContainer(), this.setCoordinates());
      }));
    }
    computeCurrentXPercent() {
      const {
        left: e,
        width: t
      } = this.$el.getBoundingClientRect();
      return (e + t / 2) / Ii(this.$el).innerWidth;
    }
    getCurrentXPercent() {
      return Number(this.$el.style.getPropertyValue("--x-position"));
    }
    getCurrentYPosition() {
      return parseInt(this.$el.style.getPropertyValue("--y-position"));
    }
    storePosition() {
      const e = Ii(this.layoutService.activeContainer),
        t = this.layoutService.activeContainer === this.layoutService.mainContainer,
        n = this.getCurrentXPercent(),
        i = this.getCurrentYPosition();
      t ? (this.storageService.store(P2m, n, 0, 1), this.storageService.store(L2m, i, 0, 1)) : this.auxWindowCoordinates.set(e, {
        x: n,
        y: i
      });
    }
    updateStyles() {
      if (super.updateStyles(), this.$el) {
        this.$el.style.backgroundColor = this.getColor(KQS) || "";
        const e = this.getColor(ive);
        this.$el.style.boxShadow = e ? `0 0 8px 2px ${e}` : "";
        const t = this.getColor(D9e),
          n = this.getColor(YQS);
        t ? this.$el.style.border = `1px solid ${t}` : (this.$el.style.border = n ? `solid ${n}` : "none", this.$el.style.border = "1px 0");
      }
    }
    getStoredXPosition() {
      const e = Ii(this.layoutService.activeContainer),
        n = e === rn ? Number(this.storageService.get(P2m, 0)) : this.auxWindowCoordinates.get(e)?.x;
      return n !== void 0 && !isNaN(n) ? n : .5;
    }
    getStoredYPosition() {
      const e = Ii(this.layoutService.activeContainer);
      return (e === rn ? this.storageService.getNumber(L2m, 0) : this.auxWindowCoordinates.get(e)?.y) ?? this.yDefault;
    }
    setCoordinates(e, t) {
      if (!this.isVisible) return;
      e ??= this.getStoredXPosition(), t ??= this.getStoredYPosition();
      const [n, i] = this.yRange;
      t = Math.max(n, Math.min(t, i)), this.$el.style.setProperty("--x-position", `${e}`), this.$el.style.setProperty("--y-position", `${t}px`);
    }
    get yDefault() {
      return this.layoutService.mainContainerOffset.top;
    }
    get yRange() {
      if (!this._yRange) {
        const e = this.layoutService.isVisible("workbench.parts.titlebar", Ii(this.layoutService.activeContainer)),
          t = e ? 0 : this.layoutService.mainContainerOffset.top;
        let n = 0;
        e && (this.configurationService.getValue("window.commandCenter") === !0 ? n += 35 : n += 28), this.configurationService.getValue("workbench.editor.showTabs") !== "none" && (n += 35), this._yRange = [t, n];
      }
      return this._yRange;
    }
    show() {
      if (this.isVisible) {
        this.setCoordinates();
        return;
      }
      this.isBuilt || (this.isBuilt = !0, this.doShowInActiveContainer()), this.isVisible = !0, Jg(this.$el), this.setCoordinates();
    }
    doShowInActiveContainer() {
      this.layoutService.activeContainer.appendChild(this.$el), this.trackPixelRatioListener.value = M5.getInstance(Ii(this.$el)).onDidChange(() => this.setCoordinates());
    }
    hide() {
      this.isVisible = !1, xp(this.$el);
    }
    dispose() {
      super.dispose(), this.$el?.remove();
    }
  };
oxa = re([C(0, pi), C(1, jh), C(2, nu), C(3, Vc), C(4, _n), C(5, qt), C(6, Gr), C(7, wt), C(8, hu), C(9, Tn)], oxa);
function axa(e, t, n, i) {
  const r = n.get(hu),
    s = n.get(Tn),
    o = n.get(wt),
    a = r.getMenuActions(Le.DebugToolBarStop, s, {
      shouldForwardArgs: !0
    }),
    c = HY(a);
  if (!c.length) return;
  const l = t.add(new dr("notebook.moreRunActions", k(5861, null), "codicon-chevron-down", !0));
  return o.createInstance(GGe, e, l, c, "debug-stop-actions", i);
}
var cxa = new We(),
  Cxe = (e, t, n, i, r, s, o) => {
    Fn.appendMenuItem(Le.DebugToolBar, {
      group: "navigation",
      when: r,
      order: n,
      command: {
        id: e,
        title: t,
        icon: i,
        precondition: s
      },
      alt: o
    }), cxa.add(Fn.appendMenuItem(Le.ViewContainerTitle, {
      group: "navigation",
      when: he.and(r, he.equals("viewContainer", PH), O_.notEqualsTo("inactive"), he.equals("config.debug.toolBarLocation", "docked")),
      order: n,
      command: {
        id: e,
        title: t,
        icon: i,
        precondition: s
      }
    }));
  };
$O(Fn.onDidChangeMenu(e => {
  if (e.has(Le.DebugToolBar)) {
    cxa.clear();
    const t = Fn.getMenuItems(Le.DebugToolBar);
    for (const n of t) cxa.add(Fn.appendMenuItem(Le.ViewContainerTitle, {
      ...n,
      when: he.and(n.when, he.equals("viewContainer", PH), O_.notEqualsTo("inactive"), he.equals("config.debug.toolBarLocation", "docked"))
    }));
  }
}));
var N2m = he.equals("config.debug.toolBarLocation", "commandCenter");
Fn.appendMenuItem(Le.CommandCenterCenter, {
  submenu: Le.DebugToolBar,
  title: "Debug",
  icon: Oe.debug,
  order: 1,
  when: he.and(DS, N2m)
}), Cxe(eMt, qYn, 10, ATr, O_.isEqualTo("stopped")), Cxe(uin, VYn, 10, xTr, O_.notEqualsTo("stopped"), he.and(O_.isEqualTo("running"), PJt.toNegated())), Cxe(QSe, tMt, 70, Onn, zae.toNegated(), void 0, {
  id: fFe,
  title: pin,
  icon: WGe,
  precondition: he.and(zae.toNegated(), _Oe)
}), Cxe(fFe, pin, 70, WGe, zae, void 0, {
  id: QSe,
  title: tMt,
  icon: Onn,
  precondition: he.and(zae, _Oe)
}), Cxe(ZRt, WYn, 20, ITr, void 0, O_.isEqualTo("stopped")), Cxe(QRt, GYn, 30, TYn, void 0, O_.isEqualTo("stopped")), Cxe(JRt, jYn, 40, EYn, void 0, O_.isEqualTo("stopped")), Cxe(XRt, HYn, 60, ETr), Cxe(oIm, k(5862, null), 50, WSa, vta, O_.isEqualTo("stopped")), Cxe(sIm, k(5863, null), 55, GSa, vta, O_.isEqualTo("stopped")), Cxe(uEr, mtk, 100, Oe.listTree, he.and(yWp, N2m.negate())), Fn.appendMenuItem(Le.DebugToolBarStop, {
  group: "navigation",
  when: he.and(zae.toNegated(), _Oe),
  order: 0,
  command: {
    id: fFe,
    title: pin,
    icon: WGe
  }
}), Fn.appendMenuItem(Le.DebugToolBarStop, {
  group: "navigation",
  when: he.and(zae, _Oe),
  order: 0,
  command: {
    id: QSe,
    title: tMt,
    icon: Onn
  }
}), Fn.appendMenuItem(Le.DebugToolBarStop, {
  group: "navigation",
  when: he.or(he.and(zae.toNegated(), IGn, _Oe), he.and(zae, IGn)),
  order: 0,
  command: {
    id: cEr,
    title: owa,
    icon: WGe
  }
}), Ff(), yu();
var Lj = ze;
function O2m(e, t) {
  return t.sessionId = e.getId(), t;
}
function F2m(e, t) {
  return t.threadId = e.getId(), O2m(e.session, t), t;
}
function Fwk(e, t) {
  return t.frameId = e.getId(), t.frameName = e.name, t.frameLocation = {
    range: e.range,
    source: e.source.raw
  }, F2m(e.thread, t), t;
}
function lxa(e) {
  return e instanceof vSe ? Fwk(e, {}) : e instanceof _We ? F2m(e, {}) : Txe(e) ? O2m(e, {}) : void 0;
}
function uxa(e) {
  return e instanceof vSe ? e.source.inMemory ? e.source.raw.path || e.source.reference || e.source.name : e.source.uri.toString() : e instanceof _We ? e.threadId : Txe(e) ? e.getId() : "";
}
function B2m(e) {
  let t = e.thread.getStaleCallStack();
  t = t.length > 0 ? t : e.thread.getCallStack();
  const n = t.map(s => s.source).filter(s => s !== e.source);
  let i = 0;
  if (n.forEach(s => {
    s.name === e.source.name && (i = Math.max(i, GKe(e.source.uri.path, s.uri.path)));
  }), i === 0) return e.source.name;
  const r = Math.max(0, e.source.uri.path.lastIndexOf(su.sep, e.source.uri.path.length - i - 1));
  return (r > 0 ? "..." : "") + e.source.uri.path.substring(r);
}
async function dxa(e, t) {
  e.parentSession && (await dxa(e.parentSession, t)), await t.expand(e);
}