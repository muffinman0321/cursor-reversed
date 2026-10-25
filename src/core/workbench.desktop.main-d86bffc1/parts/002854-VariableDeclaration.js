var vKn = class extends Ote {
  constructor(e, t, n, i) {
    super(b_a, {
      canAcceptInBackground: !0,
      noResultsPick: {
        label: k(4738, null),
        composerId: "",
        composerType: "foreground"
      }
    }), this.agentLayoutEventService = e, this.composerDataService = t, this.backgroundComposerDataService = n, this.agentLayoutService = i;
  }
  async _getPicks(e) {
    await this.composerDataService.ensureAllComposerHeadersLoaded();
    const t = this.agentLayoutEventService.getMRUList(),
      n = new Set(),
      i = [];
    for (const r of t) {
      const s = this.createPickFromMRUEntry(r);
      s && (n.add(r.composerId), i.push(s));
    }
    if (i.length < 10) {
      const r = this.getFallbackPicks(n, 10 - i.length);
      i.push(...r);
    }
    if (e.trim()) {
      const r = e.toLowerCase();
      return i.filter(s => {
        const o = s.label.toLowerCase(),
          a = (s.description || "").toLowerCase();
        return o.includes(r) || a.includes(r);
      });
    }
    return i;
  }
  getFallbackPicks(e, t) {
    const n = [],
      i = Date.now(),
      r = (this.composerDataService.allComposersData.allComposers || []).filter(o => !o.isArchived && !o.isSpec && !o.isEphemeral).filter(o => !o7(o)).filter(o => o.name || o.isDraft).filter(o => !e.has(o.composerId)).sort((o, a) => {
        const c = o.lastUpdatedAt ?? o.createdAt ?? 0;
        return (a.lastUpdatedAt ?? a.createdAt ?? 0) - c;
      }),
      s = UO_(this.composerDataService, this.backgroundComposerDataService, r.map(o => o.composerId));
    for (const o of r) {
      if (n.length >= t) break;
      const a = s.get(o.composerId);
      if (!a) continue;
      const c = o.lastUpdatedAt ?? o.createdAt ?? 0,
        l = this.getBackgroundComposerFor(o),
        u = this.hasUnreadIndicator(o, l),
        h = cSr(a),
        p = rra(h);
      n.push({
        label: this.getComposerLabel(o),
        iconClass: p.iconClass,
        iconPath: p.iconPath,
        description: this.formatDescription(c, i),
        buttons: this.buildUnreadButtons(u),
        composerId: o.composerId,
        composerType: "foreground",
        ariaLabel: k(4739, null, this.getComposerLabel(o)),
        accept: () => this.openAgent(o.composerId, "foreground")
      });
    }
    return n;
  }
  createPickFromMRUEntry(e) {
    const t = Date.now();
    if (e.type === "foreground") {
      const n = this.findComposer(e.composerId);
      if (!n || o7(n)) return;
      const i = n.lastUpdatedAt ?? n.createdAt ?? 0,
        r = this.getBackgroundComposerFor(n),
        s = this.hasUnreadIndicator(n, r),
        o = Dsr(this.composerDataService, this.backgroundComposerDataService, n.composerId),
        a = cSr(o),
        c = rra(a);
      return {
        label: this.getComposerLabel(n),
        iconClass: c.iconClass,
        iconPath: c.iconPath,
        description: this.formatDescription(i, t),
        buttons: this.buildUnreadButtons(s),
        composerId: e.composerId,
        composerType: "foreground",
        ariaLabel: k(4740, null, this.getComposerLabel(n)),
        accept: () => this.openAgent(e.composerId, e.type)
      };
    } else {
      const n = this.findBackgroundComposer(e.composerId);
      if (!n) return;
      const i = n.updatedAt ?? n.createdAt ?? 0,
        r = n.isUnread ?? !1,
        s = n.status === d1r.RUNNING || n.status === d1r.CREATING,
        o = A2y(s),
        a = rra(o);
      return {
        label: this.getBackgroundLabel(n),
        iconClass: a.iconClass,
        iconPath: a.iconPath,
        description: this.formatDescription(i, t),
        buttons: this.buildUnreadButtons(r),
        composerId: e.composerId,
        composerType: "background",
        ariaLabel: k(4741, null, this.getBackgroundLabel(n)),
        accept: () => this.openAgent(e.composerId, e.type)
      };
    }
  }
  findComposer(e) {
    return (this.composerDataService.allComposersData.allComposers || []).find(n => n.composerId === e);
  }
  findBackgroundComposer(e) {
    return e ? (this.backgroundComposerDataService.data.backgroundComposers || []).find(n => n.bcId === e) : void 0;
  }
  getBackgroundComposerFor(e) {
    return this.findBackgroundComposer(e.createdFromBackgroundAgent?.bcId);
  }
  hasUnreadIndicator(e, t) {
    if (e.hasUnreadMessages || t?.isUnread) return !0;
    try {
      const n = this.composerDataService.getHandleIfLoaded(e.composerId);
      if (n && this.composerDataService.getIsBlockingUserDecision(n)) return !0;
    } catch {}
    return !1;
  }
  formatDescription(e, t) {
    return SGS(e, t);
  }
  buildUnreadButtons(e) {
    if (e) return [{
      iconClass: `${Ft.asClassName(Oe.circleFilled)} agents-mru-unread`,
      tooltip: ""
    }];
  }
  getComposerLabel(e) {
    return e.name && e.name.trim().length > 0 ? e.name.trim() : e.subtitle && e.subtitle.trim().length > 0 ? e.subtitle.trim() : k(4742, null);
  }
  getBackgroundLabel(e) {
    return e.name && e.name.trim().length > 0 ? e.name.trim() : e.branchName && e.branchName.trim().length > 0 ? e.branchName.trim() : e.bcId;
  }
  openAgent(e, t) {
    t === "foreground" ? this.agentLayoutService.openComposer({
      type: "local",
      id: e
    }) : this.agentLayoutService.openComposer({
      type: "background",
      id: e
    });
  }
};
vKn.PREFIX = b_a, vKn = re([C(0, rEt), C(1, Qs), C(2, iE), C(3, LN)], vKn);
var jkm = "inAgentsMRUPicker";
yn.as(aH.Quickaccess).registerQuickAccessProvider({
  ctor: vKn,
  prefix: b_a,
  contextKey: jkm,
  placeholder: k(4743, null),
  helpEntries: [{
    description: k(4744, null)
  }]
});
var Vkm = he.notEquals(tNe, !0),
  qkm = class Yeg extends vt {
    constructor() {
      super({
        id: Yeg.ID,
        title: De(4724, "All Agents"),
        category: Kn.View,
        f1: !0,
        keybinding: [{
          weight: 200,
          when: lGe.negate(),
          mac: {
            primary: Me.WinCtrl | Me.Shift | ve.KeyS
          },
          win: {
            primary: Me.CtrlCmd | Me.Shift | ve.Slash
          },
          linux: {
            primary: Me.CtrlCmd | Me.Shift | ve.Slash
          }
        }]
      });
    }
    async run(t) {
      const n = t.get(Vc),
        i = t.get(_n),
        r = t.get(Wn),
        o = !!t.get(Tn).getContextKeyValue(iNe.agentsPaneFocused.key),
        a = n.isVisible("workbench.parts.unifiedsidebar");
      if (o && a) {
        n.setPartHidden(!0, "workbench.parts.unifiedsidebar"), i.store("workbench.unifiedSidebar.hidden", "true", 1, 1);
        return;
      }
      n.setPartHidden(!1, "workbench.parts.unifiedsidebar"), i.store("workbench.unifiedSidebar.hidden", "false", 1, 1), n.getContainer(ua(), "workbench.parts.unifiedsidebar")?.querySelector(".agent-sidebar")?.focus(), await r.executeCommand("workbench.action.quickOpen", u1r);
    }
  };
qkm.ID = "workbench.action.openAgentsView";
var kGS = qkm;
Ye(kGS);
var zkm = class extends vt {
    constructor(e, t) {
      super(e), this.itemActivation = t;
    }
    async run(e) {
      const t = e.get(Yr),
        n = e.get(Vs),
        i = t.lookupKeybindings(this.desc.id);
      n.quickAccess.show(vKn.PREFIX, {
        quickNavigateConfiguration: {
          keybindings: i
        },
        itemActivation: this.itemActivation
      });
    }
  },
  Kkm = class Xeg extends zkm {
    constructor() {
      super({
        id: Xeg.ID,
        title: De(4725, "Quick Open Previous Recently Used Agent"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | ve.Tab,
          mac: {
            primary: Me.WinCtrl | ve.Tab
          },
          when: he.and(he.or(iNe.agentsPaneFocused, he.has("composerFocused")), Vkm, lGe.negate())
        },
        category: Kn.View
      }, void 0);
    }
  };
Kkm.ID = "workbench.action.quickOpenPreviousRecentlyUsedAgent";
var wGS = Kkm,
  Ykm = class Zeg extends zkm {
    constructor() {
      super({
        id: Zeg.ID,
        title: De(4726, "Quick Open Least Recently Used Agent"),
        f1: !0,
        keybinding: {
          weight: 200,
          primary: Me.CtrlCmd | Me.Shift | ve.Tab,
          mac: {
            primary: Me.WinCtrl | Me.Shift | ve.Tab
          },
          when: he.and(he.or(iNe.agentsPaneFocused, he.has("composerFocused")), Vkm, lGe.negate())
        },
        category: Kn.View
      }, rG.LAST);
    }
  };
Ykm.ID = "workbench.action.quickOpenLeastRecentlyUsedAgent";
var CGS = Ykm;
Ye(wGS), Ye(CGS);
var Xkm = he.and(eae, he.has(jkm)),
  Zkm = "workbench.action.quickOpenNavigateNextInAgentsPicker";
rs.registerCommandAndKeybindingRule({
  id: Zkm,
  weight: 250,
  handler: tye(Zkm, !0),
  when: Xkm,
  primary: Me.CtrlCmd | ve.Tab,
  mac: {
    primary: Me.WinCtrl | ve.Tab
  }
});
var Qkm = "workbench.action.quickOpenNavigatePreviousInAgentsPicker";
rs.registerCommandAndKeybindingRule({
  id: Qkm,
  weight: 250,
  handler: tye(Qkm, !1),
  when: Xkm,
  primary: Me.CtrlCmd | Me.Shift | ve.Tab,
  mac: {
    primary: Me.WinCtrl | Me.Shift | ve.Tab
  }
}), JG();
var y_a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this.experimentService = e, this.contextKeyService = t, this.layoutService = n, this.workspaceContextService = i, this.storageService = r, this.editorService = s, this.configurationService = o, this.agentLayoutService = a, this.environmentService = c, this.viewDescriptorService = l, this.analyticsService = u, this.structuredLogService = h, this.currentNoTitlebarInset = 0, this.trackedChatEditorGroupSecondarySidebarConflictReasons = new Set(), this._chatEditorGroupEnabledKey = Mph.bindTo(this.contextKeyService), this._noTitlebarLayoutKey = Pph.bindTo(this.contextKeyService), this.settingValue = this._register(Rh(this.storageService, "unifiedAppLayout"));
    const p = this.workspaceContextService.getWorkbenchState() === 1;
    if (this.wasEmptyWorkspaceOnStartup = p, this.environmentService.isGlass) {
      this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar"), this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this.layoutService.setPartHidden(!0, "workbench.parts.sidebar"), this.updateContextKey();
      return;
    }
    this.maybeRunMigrateEditorModeMigration(), this.ensureChatEditorGroupCompatibility(), this.updateContextKey(), p ? (this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar"), this.layoutService.setPartHidden(!0, "workbench.parts.sidebar"), this.layoutService.setPartHidden(!0, "workbench.parts.panel"), this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar")) : this.applyUnifiedWorkspaceLayout("AgentsViewContribution applying default layout in constructor (no existing workspace preferences)"), this._register(this.experimentService.onDidChangeGates(g => {
      (!g.changedGates || g.changedConfigs?.has("agent_layout_migration")) && this.updateContextKey();
    })), this._register(this.storageService.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
      this.ensureChatEditorGroupCompatibility(), this.updateContextKey();
    })), this._register(M9p(this.viewDescriptorService, () => {
      this.ensureChatEditorGroupCompatibility(), this.updateContextKey();
    })), this.settingValue.recomputeInitiallyAndOnChange(this._store, () => {
      this.updateContextKey();
    }), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => {
      const g = this.workspaceContextService.getWorkbenchState() === 1;
      this.wasEmptyWorkspaceOnStartup && !g && (this.wasEmptyWorkspaceOnStartup = !1, this.applyUnifiedWorkspaceLayout("AgentsViewContribution applying default layout after workspace transition (no existing workspace preferences)"));
    })), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.refreshNoTitlebarLayoutState() && rn.requestAnimationFrame(() => this.layoutService.layout());
    })), this._register(this.editorService.onDidVisibleEditorsChange(() => {
      const g = this.refreshNoTitlebarLayoutState(),
        f = this.shouldEnableNoTitlebarLayout();
      (g || f) && rn.requestAnimationFrame(() => {
        this.layoutService.layout();
      });
    })), this._register(this.storageService.onDidChangeValue(-1, Lzn, this._store)(() => {
      this.refreshNoTitlebarLayoutState() && rn.requestAnimationFrame(() => this.layoutService.layout());
    })), this._register(this.configurationService.onDidChangeConfiguration(g => {
      (g.affectsConfiguration("workbench.editor.showTabs") || g.affectsConfiguration("zenMode.showTabs")) && this.refreshNoTitlebarLayoutState() && rn.requestAnimationFrame(() => this.layoutService.layout());
    })), this._register(this.layoutService.onDidChangeZenMode(() => {
      this.refreshNoTitlebarLayoutState() && rn.requestAnimationFrame(() => this.layoutService.layout());
    })), this.scheduleInitialNoEditorLayout();
  }
  maybeRunMigrateEditorModeMigration() {
    if (mSe(this.storageService)) return;
    const e = this.configurationService.getValue("workbench.sideBar.location") === "right" ? "right" : "left",
      t = e === "left" ? "right" : "left",
      n = ph(this.storageService, "globalLayoutState"),
      i = this.storageService.get("cursor/reviewControlLocation", -1),
      r = this.storageService.getBoolean(pWe, -1, !1),
      s = this.layoutService.isVisible("workbench.parts.unifiedsidebar");
    this.structuredLogService.error("layout", "AgentsViewContribution migrate_editor_mode before snapshot", void 0, {
      primarySidebarLocation: e,
      targetUnifiedSidebarLocation: t,
      unifiedAppLayoutBefore: ph(this.storageService, "unifiedAppLayout"),
      reviewControlLocationBefore: i,
      sidebarLocationBefore: this.storageService.get($v.SIDEBAR_LOCATION, 1),
      sidebarLocationOverrideBefore: this.storageService.get($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1),
      globalSidebarLocationBefore: n?.sidebarLocation,
      globalLayoutStateBefore: n,
      unifiedSidebarHiddenBefore: this.storageService.get("workbench.unifiedSidebar.hidden", 1),
      unifiedSidebarCurrentlyVisible: s,
      migrateForceUnifiedBefore: r
    }), this.storageService.store($v.SIDEBAR_LOCATION, t, 1, 1), this.storageService.store($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, t, -1, 0), this.storageService.store("workbench.unifiedSidebar.hidden", s ? "false" : "true", 1, 1), this.storageService.store("cursor/unifiedAppLayout", N3.Agent, -1, 0), Ffa(this.storageService, "show"), this.storageService.store(pWe, !0, -1, 0);
    const o = ph(this.storageService, "globalLayoutState");
    this.structuredLogService.error("layout", "AgentsViewContribution migrate_editor_mode after snapshot", void 0, {
      primarySidebarLocation: e,
      appliedUnifiedSidebarLocation: t,
      unifiedAppLayoutAfter: ph(this.storageService, "unifiedAppLayout"),
      reviewControlLocationAfter: this.storageService.get("cursor/reviewControlLocation", -1),
      sidebarLocationAfter: this.storageService.get($v.SIDEBAR_LOCATION, 1),
      sidebarLocationOverrideAfter: this.storageService.get($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1),
      globalSidebarLocationAfter: o?.sidebarLocation,
      globalLayoutStateAfter: o,
      unifiedSidebarHiddenAfter: this.storageService.get("workbench.unifiedSidebar.hidden", 1),
      migrateForceUnifiedAfter: this.storageService.getBoolean(pWe, -1, !1)
    });
  }
  updateContextKey() {
    const e = aI(this.storageService, this.experimentService);
    Cym(this.storageService, "show"), this._chatEditorGroupEnabledKey.set(e), this.refreshNoTitlebarLayoutState() && rn.requestAnimationFrame(() => this.layoutService.layout());
  }
  ensureChatEditorGroupCompatibility() {
    const e = A9p(this.viewDescriptorService);
    D4b(e !== void 0), e !== void 0 && !this.trackedChatEditorGroupSecondarySidebarConflictReasons.has(e) && (this.analyticsService.trackEvent("chat_editor_group.secondary_sidebar_conflict_detected", {
      reason: e
    }), this.trackedChatEditorGroupSecondarySidebarConflictReasons.add(e));
  }
  refreshNoTitlebarLayoutState() {
    const e = rn.document.body,
      t = this.shouldEnableNoTitlebarLayout(),
      n = this._noTitlebarLayoutKey.get() === !0;
    this._noTitlebarLayoutKey.set(t);
    const i = n !== t,
      r = e.classList.contains(CBn);
    e.classList.toggle(CBn, t);
    const s = t ? tQi : 0,
      o = this.currentNoTitlebarInset !== s;
    return o && (this.currentNoTitlebarInset = s, this.layoutService.updateWorkbenchInsets({
      top: s
    })), r !== t || o || i;
  }
  shouldEnableNoTitlebarLayout() {
    return wym(this.configurationService, this.contextKeyService) ? !1 : e1r(this.storageService, "show") === "hide";
  }
  scheduleInitialNoEditorLayout() {
    this.shouldEnableNoTitlebarLayout() && this.editorService.visibleEditors.length === 0 && rn.requestAnimationFrame(() => {
      this.layoutService.layout();
    });
  }
  applyUnifiedWorkspaceLayout(e) {
    const t = this.storageService.get(YGn, -1),
      n = this.storageService.get("workbench.unifiedSidebar.hidden", 1) === "true";
    if (this.hasExistingWorkspaceLayoutPreferences()) {
      this.layoutService.setPartHidden(n, "workbench.parts.unifiedsidebar");
      return;
    }
    const i = ajp([...Eyr, ...Lfa(this.storageService)], t, this.storageService);
    if (i.layout && i.firstOpenLayoutState) {
      const {
        layout: r,
        firstOpenLayoutState: s
      } = i;
      this.structuredLogService.error("layout", e, void 0, {
        lastSelectedLayoutId: t,
        defaultLayoutId: r.id,
        autoHideEditorWhenEmpty: i.autoHideEditorWhenEmpty,
        defaultLayoutSidebarLocation: r.state.sidebarLocation,
        defaultLayoutEditorsVisible: r.state.editorsVisible,
        firstOpenEditorsVisible: s.editorsVisible,
        unifiedSidebarHidden: n
      }), this.applyDefaultLayoutState(s);
      return;
    }
    this.layoutService.setPartHidden(n, "workbench.parts.unifiedsidebar");
  }
  hasExistingWorkspaceLayoutPreferences() {
    const e = this.storageService.get("workbench.sideBar.hidden", 1),
      t = this.storageService.get("workbench.panel.hidden", 1);
    return e !== void 0 || t !== void 0;
  }
  async applyDefaultLayoutState(e) {
    if (this.layoutService.setPartHidden(!e.agentsVisible, "workbench.parts.unifiedsidebar"), this.layoutService.setPartHidden(!e.chatVisible, "workbench.parts.auxiliarybar"), this.layoutService.setPartHidden(!e.panelVisible, "workbench.parts.panel"), this.layoutService.setPartHidden(!e.sidebarVisible, "workbench.parts.sidebar"), this.layoutService.isVisible("workbench.parts.editor", rn) !== e.editorsVisible) {
      const n = !e.editorsVisible;
      await this.layoutService.setUnifiedMaximizeState(n, {
        skipHideSidebar: !0
      });
    }
    e.sidebarLocation && (Iym(!0), this.agentLayoutService.setUnifiedSidebarLocation(e.sidebarLocation).finally(() => {
      Iym(!1);
    }));
  }
};
y_a = re([C(0, zr), C(1, Tn), C(2, Vc), C(3, ei), C(4, _n), C(5, hn), C(6, qt), C(7, LN), C(8, nr), C(9, ah), C(10, Yo), C(11, Yh)], y_a), yn.as(Mu.Workbench).registerWorkbenchContribution(y_a, 3, {
  disableInGlass: !0
}), I(), nt();
var S_a = vn("onboardingService");
ea(), I(), Mn(), vf(), Na(), ap(), eh(), jl(), we(), Su(), di(), F$e(), Qt(), eo(), kd(), W_(), OYt(), N2n(), Cw(), Wi(), K6n(), Qhe(), u8n(), vBo(), BTe(), HZ(), aye(), bPo(), NC(), wo(), qE(), t9();
var k_a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(), this.workspaceContextService = e, this.fastContextService = t, this.aiUtilsService = n, this.telemetryService = i, this.codeEditorService = r, this.markerService = s, this.reactiveStorageService = o, this.aiContextSessionService = a, this.textModelService = c, this.fileService = l, this.aiService = u, this.cmdKStateService = h, this.cursorHooksService = p, this.cursorRulesService = g, this.cursorAuthenticationService = f, this.privateInferenceEnablementService = v, this.contextSessionUuidCounter = new Map(), this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), this._register(this.cmdKStateService.onPromptBarAdded(b => {
      this.aiContextSessionService.getReactiveReadonlyContextSession(b.contextSessionUuid) === void 0 && this.aiContextSessionService.createContextSession({
        ..._Bo(),
        explicitUuid: b.contextSessionUuid
      });
    })), this._register(this.cmdKStateService.onPromptBarRemoved(b => {
      this.aiContextSessionService.removeContextSession(b.contextSessionUuid);
    }));
  }
  async rerankTerminalCmdK(e) {
    if (!XD(this.privateInferenceEnablementService, "cmdk")) throw new $he("cmdk");
    const n = await this.aiService.cmdKClient(),
      i = await this.aiService.getExplicitContext(),
      r = await (async () => new ILe({
        explicitContext: i
      }))(),
      s = new Hji({
        contextItems: e,
        legacyContext: r,
        cmdKOptions: {
          modelDetails: new Cf({
            modelName: "default"
          })
        }
      });
    return n.rerankTerminalCmdKContext(s, {
      headers: od(zn())
    });
  }
  async rerankCmdK(e) {
    if (!XD(this.privateInferenceEnablementService, "cmdk")) throw new $he("cmdk");
    const n = await this.aiService.cmdKClient(),
      i = !1,
      r = await this.aiService.getExplicitContext();
    r.context = r.context.trim() === "" ? "" : r.context;
    const s = await (async () => new ILe({
        explicitContext: r
      }))(),
      o = new Hji({
        contextItems: e,
        legacyContext: s,
        cmdKOptions: {
          modelDetails: vXt(),
          useReranker: i
        }
      });
    return n.rerankCmdKContext(o, {
      headers: od(zn())
    });
  }
  async getPreparedImagesData(e, t, n = 512) {
    const i = [];
    for (const r of e) {
      const s = await z6n(r, () => t(r.uuid), o => this.fileService.readFile(o), n);
      i.push(s);
    }
    return i;
  }
  async getPreparedEditRequest({
    query: e,
    fastMode: t,
    lineRange: n,
    codeBlocks: i,
    docs: r,
    spoofedSelection: s,
    spoofedDiagnostics: o,
    spoofedCellId: a,
    originalRequest: c,
    modelUriForEdit: l,
    images: u,
    links: h,
    rules: p,
    promptBarId: g,
    generationUUID: f,
    modelName: v
  }) {
    const b = e,
      y = this.codeEditorService.getActiveCodeEditor();
    if (!y || !y.hasModel()) throw new Error("No model found, cannot edit.");
    l || (l = y.getModel().uri);
    const w = await this.textModelService.createModelReference(l);
    try {
      const E = w.object.textEditorModel,
        x = Math.min(Math.max(n.endLineNumberExclusive - 1, n.startLineNumber), E.getLineCount()),
        A = E.getLineMaxColumn(x),
        M = new Ja(n.startLineNumber, 1, x, A),
        D = o ?? enp(this.markerService, l, M),
        L = E.getValue();
      if (this.cursorHooksService.hasHookForStep(Au.beforeReadFile)) try {
        const z = await _Po([l.fsPath], p, this.cursorRulesService);
        if ((await this.cursorHooksService.executeHookForStep(Au.beforeReadFile, {
          conversation_id: g ?? "",
          generation_id: f ?? "",
          model: v ?? "",
          content: L,
          file_path: l.fsPath,
          attachments: z
        }))?.permission === "deny") throw new uTt(l.fsPath);
      } catch (z) {
        if (z instanceof uTt) throw z;
        console.error("[cmd-k] error executing beforeReadFile hook", z);
      }
      const O = await this.aiService.getCurrentFileInfoFromRawWithScrubbingAndNotebookHandling(l, L, M, s, a),
        F = new mN({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(l),
          errors: D,
          fileContents: O?.contents
        }),
        [H, B] = t ? [[], []] : await Promise.all([this.fastContextService.getEmbeddingsFromCache(b), this.fastContextService.getNonEmbeddingChunks(b)]),
        G = i === void 0 ? [] : i.map(z => ({
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(Ae.revive(z.uri)),
          range: {
            startPosition: {
              line: nm(z.range.selectionStartLineNumber),
              column: nm(z.range.selectionStartColumn)
            },
            endPosition: {
              line: nm(z.range.positionLineNumber),
              column: nm(z.range.positionColumn)
            }
          },
          contents: z.rawText ?? z.text,
          signatures: {
            ranges: []
          },
          detailedLines: z.rawText ? z.rawText.split(`
`).map((Y, Z) => ({
            text: Y,
            lineNumber: nm(Z + z.range.selectionStartLineNumber),
            isSignature: !1
          })) : []
        })),
        j = await this.aiService.getExplicitContext();
      return j.context = j.context.trim() === "" ? "" : j.context, {
        conversation: [],
        repositories: [],
        sessionId: "",
        fastMode: t,
        query: b,
        currentFile: O,
        workspaceRootPath: this.aiUtilsService.getWorkspaceRootPath(),
        explicitContext: j,
        linterErrors: F,
        promptCodeBlocks: G,
        codeBlocks: [...H.map(z => sIo(z)), ...B.map(z => sIo(z))],
        documentationIdentifiers: r === void 0 ? [] : r.map(z => z.docId),
        originalRequest: c,
        images: u ? await this.getPreparedImagesData(u, z => {}) : [],
        links: h ?? [],
        rules: p ?? []
      };
    } finally {
      w.dispose();
    }
  }
};
k_a = re([C(0, ei), C(1, o2e), C(2, gbm), C(3, jh), C(4, ic), C(5, tT), C(6, Co), C(7, XTt), C(8, wc), C(9, Mi), C(10, ju), C(11, hB), C(12, U8), C(13, BR), C(14, Xs), C(15, A1)], k_a), un(ocr, k_a, 1), I(), Mn(), bA(), rr(), nt(), ap(), eh(), ea(), jl(), MN(), Mbe(), we(), Su(), di(), ryn(), Qt(), eo(), kd(), vBo(), aZ(), HZ(), $Vt(), Na(), Zhh(), OYt(), N2n(), OTe(), fz(), NC(), lT(), rae(), p9(), Ct(), i4(), trt(), acr(), u8n(), BTe(), aye(), gn(), I1(), wo(), qE(), t9(), bPo();
function TGS(e) {
  const t = [];
  let n = !0;
  return (async () => {
    for await (const r of e) {
      const s = {
        value: r,
        done: !1
      };
      t.forEach(o => o(s));
    }
    const i = {
      value: void 0,
      done: !0
    };
    t.forEach(r => r(i)), n = !1;
  })(), function () {
    let r = [],
      s = null;
    const o = c => {
      s ? (s(c), s = null) : r.push(c);
    };
    t.push(o);
    async function* a() {
      try {
        for (; n || r.length;) r.length ? yield r.shift().value : await new Promise(c => {
          s = l => {
            c(), l.done || r.push(l);
          };
        });
      } finally {
        const c = t.indexOf(o);
        c !== -1 && t.splice(c, 1);
      }
    }
    return {
      [Symbol.asyncIterator]() {
        return a();
      }
    };
  };
}