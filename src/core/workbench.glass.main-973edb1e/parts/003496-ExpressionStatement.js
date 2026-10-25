Ae([la("ComposerService.applyWorktreeToCurrentBranch")], qE.prototype, "applyWorktreeToCurrentBranch", null), Ae([la("ComposerService.undoAllAppliedChanges")], qE.prototype, "undoAllAppliedChanges", null), Ae([la("ComposerService.openWorktreePR")], qE.prototype, "openWorktreePR", null), Ae([la("ComposerService.openCurrentBranchPR")], qE.prototype, "openCurrentBranchPR", null), Ae([la("ComposerService.submitAgentCreatePullRequest")], qE.prototype, "submitAgentCreatePullRequest", null), Ae([la("ComposerService.updateComposer")], qE.prototype, "updateComposer", null), Ae([la("ComposerService.getComposer")], qE.prototype, "getComposer", null), Ae([la("ComposerService.cleanUpComposer")], qE.prototype, "cleanUpComposer", null), Ae([la("ComposerService.resetComposer")], qE.prototype, "resetComposer", null), Ae([la("ComposerService.handleDeselectingComposer")], qE.prototype, "handleDeselectingComposer", null), Ae([la("ComposerService.handleOpenComposerPane")], qE.prototype, "handleOpenComposerPane", null), Ae([la("ComposerService.handleOpenComposerEditor")], qE.prototype, "handleOpenComposerEditor", null), Ae([la("ComposerService.handleOpenComposerBar")], qE.prototype, "handleOpenComposerBar", null), Ae([la("ComposerService.handleOpenComposer")], qE.prototype, "handleOpenComposer", null), Ae([la("ComposerService.closeComposer")], qE.prototype, "closeComposer", null), Ae([la("ComposerService.openComposer")], qE.prototype, "openComposer", null), Ae([la("ComposerService.createComposer")], qE.prototype, "createComposer", null), Ae([la("ComposerService.deleteComposer")], qE.prototype, "deleteComposer", null), Ae([la("ComposerService.getTerminalText")], qE.prototype, "getTerminalText", null), Ae([la("ComposerService.getTerminalTextExplicitOnly")], qE.prototype, "getTerminalTextExplicitOnly", null), Ae([la("ComposerService.readFileContents")], qE.prototype, "readFileContents", null), Ae([la("ComposerService.onComposerSettled")], qE.prototype, "onComposerSettled", null), Ae([la("ComposerService.showComposerHistory")], qE.prototype, "showComposerHistory", null), Ae([la("ComposerService.hideComposerHistory")], qE.prototype, "hideComposerHistory", null), Ae([la("ComposerService.showComposerHistoryEditor")], qE.prototype, "showComposerHistoryEditor", null), Ae([la("ComposerService.insertIntoChat")], qE.prototype, "insertIntoChat", null), Ae([la("ComposerService.handleAiEditToolCallFinished")], qE.prototype, "handleAiEditToolCallFinished", null), Ae([la("ComposerService.getDebugInfo")], qE.prototype, "getDebugInfo", null), Ae([la("ComposerService.renameComposer")], qE.prototype, "renameComposer", null), Ae([la("ComposerService.shareConversation")], qE.prototype, "shareConversation", null), Ae([la("ComposerService.deleteSharedConversation")], qE.prototype, "deleteSharedConversation", null), Ae([la("ComposerService.listOwnSharedConversationsForComposer")], qE.prototype, "listOwnSharedConversationsForComposer", null), Ae([la("ComposerService.updateSharedConversationVisibility")], qE.prototype, "updateSharedConversationVisibility", null), Ae([la("ComposerService.deleteOwnSharedConversationsForComposer")], qE.prototype, "deleteOwnSharedConversationsForComposer", null), Ae([la("ComposerService.forkSharedConversation")], qE.prototype, "forkSharedConversation", null), Ae([la("ComposerService.handleBugBotDeeplink")], qE.prototype, "handleBugBotDeeplink", null), qE = Ae([uv(0, ia), uv(1, _n), uv(2, kr), uv(3, Ql), uv(4, RO), uv(5, gX), uv(6, mr), uv(7, no), uv(8, KIb), uv(9, uy), uv(10, NE), uv(11, ld), uv(12, Dh), uv(13, Kp), uv(14, FM), uv(15, Xu), uv(16, Zr), uv(17, Uae), uv(18, xG), uv(19, Gbe), uv(20, Xb), uv(21, L0), uv(22, gle), uv(23, hk), uv(24, LE), uv(25, r0), uv(26, iMe), uv(27, MRb), uv(28, Mh), uv(29, cs), uv(30, $r), uv(31, SAi), uv(32, HS), uv(33, ob), uv(34, oc), uv(35, fi), uv(36, Fv), uv(37, RA), uv(38, ts), uv(39, zT), uv(40, Om), uv(41, EG), uv(42, Pr), uv(43, Iw), uv(44, UIt), uv(45, Dr), uv(46, sr), uv(47, Pl), uv(48, Ec), uv(49, Cp), uv(50, JB), uv(51, Ni), uv(52, i0), uv(53, tg), uv(54, KB), uv(55, yi), uv(56, KB), uv(57, rMe), uv(58, lv), uv(59, Td), uv(60, yd), uv(61, PV), uv(62, RCe), uv(63, NRb), uv(64, qh), uv(65, RV), uv(66, K4e), uv(67, fb), uv(68, Jp), uv(69, OC), uv(70, $1), uv(71, ES)], qE), Cn(ep, qE, 1), E(), qn(), Xn(), bi(), Ve(), Un(), sVt(), Ja(), Ss(), bd(), Hl(), Wgl();
var HoI = 2e3,
  GRb = "composer.notifications.extensionHostExited",
  nqc = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.composerDataService = t, this.systemNotificationService = e, this.hostService = n, this.reactiveStorageService = i, this.analyticsService = r, this._stoppedComposerIds = new Set(), this._alertScheduler = this._register(new Wu(() => this._alert(), HoI));
    }
    reportStoppedAgent(t) {
      this._stoppedComposerIds.add(t), this._alertScheduler.isScheduled() || this._alertScheduler.schedule();
    }
    _alert() {
      const t = this.composerDataService.allComposersData.allComposers,
        e = o => t.find(a => a.composerId === o),
        n = [...this._stoppedComposerIds].filter(o => e(o)?.isArchived !== !0);
      if (this._stoppedComposerIds.clear(), n.length === 0 || this.hostService.hasFocus || !(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1) || !this.systemNotificationService.isSupported() || !this.systemNotificationService.hasPermission()) return;
      const [i] = n,
        r = e(i)?.name,
        s = n.length > 1 ? `Stopped \u2022 ${n.length} agents` : r ? `Stopped \u2022 ${r}` : "Agent stopped";
      this.systemNotificationService.showNotification({
        title: s,
        body: "The extension host stopped unexpectedly. Open Cursor to resume.",
        windowId: fD(al()),
        clickAction: {
          commandId: "composer.openComposerFromNotification",
          args: {
            composerId: i,
            source: GRb
          }
        }
      }).then(o => {
        o && this.analyticsService.trackEvent("systemNotification.shown", {
          source: GRb,
          composerId: i
        });
      }).catch(Sr);
    }
  };
nqc = Ae([F(0, no), F(1, jTt), F(2, Ec), F(3, ia), F(4, Zr)], nqc), Cn(rds, nqc, 1, 1), E(), Ve(), er(), Hl(), g1(), C2(), Ss(), Iv(), qn(), jp(), wr(), CF();
var Qpt = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.storageService = t, this.composerDataService = e, this.composerService = n, this.composerViewsService = i, this.analyticsService = r, this.layoutService = s, this.lifecycleService = o, this.workspaceContextService = a, this.experimentRefreshService = l, this.checkAndReopenComposer().catch(() => {});
  }
  async checkAndReopenComposer() {
    if (this.workspaceContextService.getWorkbenchState() === 1) {
      const e = this.workspaceContextService.onDidChangeWorkbenchState(async n => {
        (n === 3 || n === 2) && (e.dispose(), await this.lifecycleService.when(3), await this.oneTimeReopenComposer());
      });
      this._register(e);
      return;
    }
    await this.oneTimeReopenComposer();
  }
  async oneTimeReopenComposer() {
    if (this.storageService.getBoolean(Qpt.STORAGE_KEY, -1, !1)) return;
    try {
      await this.experimentRefreshService.whenAuthChangeRefreshComplete();
    } catch {}
    if (this.composerDataService.allComposersData.allComposers.length === 0) {
      const o = await this.composerService.createComposer();
      o?.composerId && (await this.composerService.openComposer(o.composerId, {
        insertSelection: !1,
        skipFocusIfEditorHasFocus: !0
      }), this.capSidebarWidthForAutoOpen()), this.storageService.store(Qpt.STORAGE_KEY, !0, -1, 0), this.analyticsService.trackEvent("editor.create_closed_ai_pane");
      return;
    }
    let n = this.composerDataService.selectedComposerId;
    if (!n) {
      this.storageService.store(Qpt.STORAGE_KEY, !0, -1, 0);
      return;
    }
    const i = this.composerDataService.allComposersData.allComposers;
    if (i.find(o => o.composerId === n)?.isWorktree === !0) {
      const o = i.find(a => a.isWorktree !== !0);
      if (o) n = o.composerId;else {
        this.storageService.store(Qpt.STORAGE_KEY, !0, -1, 0);
        return;
      }
    }
    this.composerViewsService.isShowing(n) || (await this.composerService.openComposer(n, {
      insertSelection: !1,
      skipFocusIfEditorHasFocus: !0
    }), this.capSidebarWidthForAutoOpen(), this.storageService.store(Qpt.STORAGE_KEY, !0, -1, 0), this.analyticsService.trackEvent("editor.reopen_closed_ai_pane"));
  }
  capSidebarWidthForAutoOpen() {
    const e = this.layoutService.getContainer(al()).clientWidth,
      n = Math.max(400, Math.floor(e * .33)),
      i = this.layoutService.getSize("workbench.parts.auxiliarybar");
    i.width > n && this.layoutService.setSize("workbench.parts.auxiliarybar", {
      width: n,
      height: i.height
    });
  }
};
Qpt.STORAGE_KEY = "composer.hasReopenedOnce", Qpt = Ae([F(0, yi), F(1, no), F(2, ep), F(3, Uy), F(4, Zr), F(5, Td), F(6, Cp), F(7, kr), F(8, AO)], Qpt), tMn(), iAt(), dPn(), tRg(), E(), Ns(), ba(), qt(), Ve(), Yi(), Sn(), ta(), ds(), ur(), Vi(), US(), Un(), kt(), ED(), Ja(), Fae(), wu(), TFe(), To(), er(), wr(), E(), R_(), qn(), qn(), FT(), xz(), RC(), x0(), wRe(), Ns(), gu(), Xn(), vs(), Ve(), na(), Eo(), Lt(), C0e(), ss(), ds(), ur(), Vi(), wg(), f1(), kt(), nu(), Xf(), Gs(), wu(), er(), Ip(), jl(), wr(), ug(), L2(), dk(), _L(), K9e(), Yqe(), nme(), l3n(), j4(), g1(), Hl(), H2g(), Bg(), Ss(), bs(), Lk(), Nd(), $o(), id(), Iv(), yNi(), E(), qn(), l2(), lO(), FT(), gu(), qt(), Ve(), Lt(), RC(), C0e(), ss(), ur(), Vi(), wg(), f1(), kt(), nu(), Gs(), To(), er(), jl(), L2(), dk(), Ss(), bs(), id(), Iv(), PTe(), E(), Lt(), pbn(), Ve(), qt(), bi(), FT(), SXt(), IW(), sb(), qn(), Eo(), RC(), VMi(), C0e(), pM(), lR();
var WoI = class extends DUn {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
    super(g, _, a, e, i), this.notificationService = t, this.storageService = e, this.contextMenuService = n, this.keybindingService = r, this.hoverService = s, this.instantiationService = o, this.registry = l, this.activeCompositeSettingsKey = c, this.defaultCompositeId = u, this.nameForTelemetry = d, this.compositeCSSClass = h, this.titleForegroundColor = p, this.titleBorderColor = f, this.onDidCompositeOpen = this._register(new Ze()), this.onDidCompositeClose = this._register(new Ze()), this.mapCompositeToCompositeContainer = new Map(), this.mapActionsBindingToComposite = new Map(), this.instantiatedCompositeItems = new Map(), this.actionsListener = this._register(new ei()), this.lastActiveCompositeId = this.shouldPersistState() ? e.get(c, 1, this.defaultCompositeId) : this.defaultCompositeId, this.toolbarHoverDelegate = this._register(yHe());
  }
  openComposite(t, e) {
    if (this.activeComposite?.getId() === t) return e && this.activeComposite.focus(), this.activeComposite;
    if (this.element) return this.doOpenComposite(t, e);
  }
  doOpenComposite(t, e = !1) {
    const n = hbn.nextId();
    this.currentCompositeOpenToken = n, this.activeComposite && this.hideActiveComposite(), this.updateTitle(t);
    const i = this.createComposite(t, !0);
    if (!(this.currentCompositeOpenToken !== n || this.activeComposite && this.activeComposite.getId() !== i.getId())) return this.activeComposite?.getId() === i.getId() ? (e && i.focus(), this.onDidCompositeOpen.fire({
      composite: i,
      focus: e
    }), i) : (this.showComposite(i), e && i.focus(), i && this.onDidCompositeOpen.fire({
      composite: i,
      focus: e
    }), i);
  }
  createComposite(t, e) {
    const n = this.instantiatedCompositeItems.get(t);
    if (n) return n.composite;
    const i = this.registry.getComposite(t);
    if (i) {
      const r = new Pt(),
        s = this,
        o = r.add(new RIl(Pd(this.progressBar), r.add(new class extends PIl {
          constructor() {
            super(i.id, !!e), this._register(s.onDidCompositeOpen.event(c => this.onScopeOpened(c.composite.getId()))), this._register(s.onDidCompositeClose.event(c => this.onScopeClosed(c.getId())));
          }
        }()))),
        a = r.add(this.instantiationService.createChild(new EW([Jte, o]))),
        l = i.instantiate(a);
      return this.instantiatedCompositeItems.set(t, {
        composite: l,
        disposable: r,
        progress: o
      }), r.add(l.onTitleAreaUpdate(() => this.onTitleAreaUpdate(l.getId()), this)), l;
    }
    throw new Error(`Unable to find composite with id ${t}`);
  }
  showComposite(t) {
    if (this.activeComposite = t, this.shouldPersistState()) {
      const o = this.activeComposite.getId();
      o !== this.defaultCompositeId ? this.storageService.store(this.activeCompositeSettingsKey, o, 1, 1) : this.storageService.remove(this.activeCompositeSettingsKey, 1);
    }
    this.lastActiveCompositeId = this.activeComposite.getId();
    let e = this.mapCompositeToCompositeContainer.get(t.getId());
    if (e || (e = wi(".composite"), e.classList.add(...this.compositeCSSClass.split(" ")), e.id = t.getId(), t.create(e), t.updateStyles(), this.mapCompositeToCompositeContainer.set(t.getId(), e)), !this.activeComposite || t.getId() !== this.activeComposite.getId()) return;
    this.getContentArea()?.appendChild(e), bw(e);
    const i = Pd(this.toolBar);
    i.actionRunner = t.getActionRunner();
    const r = this.registry.getComposite(t.getId());
    r && r.name !== t.getTitle() && this.updateTitle(t.getId(), t.getTitle());
    let s = this.mapActionsBindingToComposite.get(t.getId());
    s || (s = this.collectCompositeActions(t), this.mapActionsBindingToComposite.set(t.getId(), s)), s(), this.actionsListener.value = i.actionRunner.onDidRun(o => {
      o.error && !Ra(o.error) && this.notificationService.error(o.error);
    }), t.setVisible(!0), !(!this.activeComposite || t.getId() !== this.activeComposite.getId()) && (this.contentAreaSize && t.layout(this.contentAreaSize), this.boundarySashes && t.setBoundarySashes(this.boundarySashes));
  }
  onTitleAreaUpdate(t) {
    const e = this.instantiatedCompositeItems.get(t);
    if (e && this.updateTitle(t, e.composite.getTitle()), this.activeComposite?.getId() === t) {
      const n = this.collectCompositeActions(this.activeComposite);
      this.mapActionsBindingToComposite.set(this.activeComposite.getId(), n), n();
    } else this.mapActionsBindingToComposite.delete(t);
  }
  shouldPersistState() {
    return !0;
  }
  updateTitle(t, e) {
    const n = this.registry.getComposite(t);
    if (!n || !this.titleLabel) return;
    e || (e = n.name);
    const i = this.keybindingService.lookupKeybinding(t);
    this.titleLabel.updateTitle(t, e, i?.getLabel() ?? void 0), Pd(this.toolBar).setAriaLabel(D(3281, null, e));
  }
  collectCompositeActions(t) {
    const e = t?.getMenuIds(),
      n = t?.getActions().slice(0) || [],
      i = t?.getSecondaryActions().slice(0) || [],
      r = Pd(this.toolBar);
    return r.context = this.actionsContextProvider(), () => r.setActions(phe(n), phe(i), e);
  }
  getActiveComposite() {
    return this.activeComposite;
  }
  getLastActiveCompositeId() {
    return this.lastActiveCompositeId;
  }
  hideActiveComposite() {
    if (!this.activeComposite) return;
    const t = this.activeComposite;
    this.activeComposite = void 0;
    const e = this.mapCompositeToCompositeContainer.get(t.getId());
    return t.setVisible(!1), e && (e.remove(), P1(e)), this.progressBar?.stop().hide(), this.toolBar && this.collectCompositeActions()(), this.onDidCompositeClose.fire(t), t;
  }
  createTitleArea(t) {
    const e = gr(t, wi(".composite"));
    e.classList.add("title"), this.titleLabel = this.createTitleLabel(e);
    const n = gr(e, wi(".title-actions"));
    return this.toolBar = this._register(this.instantiationService.createInstance(Soe, n, {
      actionViewItemProvider: (i, r) => this.actionViewItemProvider(i, r),
      orientation: hM.HORIZONTAL,
      getKeyBinding: i => this.keybindingService.lookupKeybinding(i.id),
      anchorAlignmentProvider: () => this.getTitleAreaDropDownAnchorAlignment(),
      toggleMenuTitle: D(3282, null),
      telemetrySource: this.nameForTelemetry,
      hoverDelegate: this.toolbarHoverDelegate
    })), this.collectCompositeActions()(), e;
  }
  createTitleLabel(t) {
    const e = gr(t, wi(".title-label")),
      n = gr(e, wi("h2"));
    this.titleLabelElement = n;
    const i = this._register(this.hoverService.setupManagedHover(m2("mouse"), n, "")),
      r = this;
    return {
      updateTitle: (s, o, a) => {
        (!this.activeComposite || this.activeComposite.getId() === s) && (n.textContent !== o && (n.innerText = o), i.update(a ? D(3283, null, o, a) : o));
      },
      updateStyles: () => {
        n.style.color = r.titleForegroundColor && r.getColor(r.titleForegroundColor) || "";
        const s = r.titleBorderColor ? r.getColor(r.titleBorderColor) : void 0;
        t.style.borderBottom = s ? `1px solid ${s}` : "";
      }
    };
  }
  createHeaderArea() {
    return wi(".composite");
  }
  createFooterArea() {
    return wi(".composite");
  }
  updateStyles() {
    super.updateStyles(), Pd(this.titleLabel).updateStyles();
  }
  actionViewItemProvider(t, e) {
    return this.activeComposite ? this.activeComposite.getActionViewItem(t, e) : vRe(this.instantiationService, t, e);
  }
  actionsContextProvider() {
    return this.activeComposite ? this.activeComposite.getActionsContext() : null;
  }
  createContentArea(t) {
    const e = gr(t, wi(".content"));
    return this.progressBar = this._register(new yXt(e, Rbn)), this.progressBar.hide(), e;
  }
  getProgressIndicator(t) {
    const e = this.instantiatedCompositeItems.get(t);
    return e ? e.progress : void 0;
  }
  getTitleAreaDropDownAnchorAlignment() {
    return V3e.RIGHT;
  }
  layout(t, e, n, i) {
    super.layout(t, e, n, i), this.contentAreaSize = ed.lift(super.layoutContents(t, e).contentSize), this.activeComposite?.layout(this.contentAreaSize);
  }
  setBoundarySashes(t) {
    this.boundarySashes = t, this.activeComposite?.setBoundarySashes(t);
  }
  removeComposite(t) {
    if (this.activeComposite?.getId() === t) return !1;
    this.mapCompositeToCompositeContainer.delete(t), this.mapActionsBindingToComposite.delete(t);
    const e = this.instantiatedCompositeItems.get(t);
    return e && (e.composite.dispose(), Bc(e.disposable), this.instantiatedCompositeItems.delete(t)), !0;
  }
  dispose() {
    this.mapCompositeToCompositeContainer.clear(), this.mapActionsBindingToComposite.clear(), this.instantiatedCompositeItems.forEach(t => {
      t.composite.dispose(), Bc(t.disposable);
    }), this.instantiatedCompositeItems.clear(), super.dispose();
  }
};
E(), Lt(), FT(), Iv(), kt(), Ve(), E(), Lt(), gu(), kt(), FT(), E(), v0e(), qn(), xz(), gu(), Xn(), vs(), ba(), qt(), Ve(), na(), Lt(), Iea(), ds(), ur(), wg(), f1(), kt(), nu(), Ja(), To(), Ip(), jl(), dk(), Hl(), Bg(), Pie(), Ss(), PTe(), QSs();
var GoI = 1200,
  mjn = class extends rl {
    constructor(t) {
      super(t.id, t.name, t.classNames?.join(" "), !0), this.item = t, this._onDidChangeCompositeBarActionItem = this._register(new Ze()), this.onDidChangeCompositeBarActionItem = this._onDidChangeCompositeBarActionItem.event, this._onDidChangeActivity = this._register(new Ze()), this.onDidChangeActivity = this._onDidChangeActivity.event, this._activities = [];
    }
    get compositeBarActionItem() {
      return this.item;
    }
    set compositeBarActionItem(t) {
      this._label = t.name, this.item = t, this._onDidChangeCompositeBarActionItem.fire(this);
    }
    get activities() {
      return this._activities;
    }
    set activities(t) {
      this._activities = t, this._onDidChangeActivity.fire(t);
    }
    activate() {
      this.checked || this._setChecked(!0);
    }
    deactivate() {
      this.checked && this._setChecked(!1);
    }
  },
  yKi = class extends Hj {
    constructor(t, e, n, i, r, s, o, a) {
      super(null, t, e), this.badgesEnabled = n, this.themeService = i, this.hoverService = r, this.configurationService = s, this.keybindingService = o, this.commandService = a, this.isRenaming = !1, this.originalMaxWidth = "", this.originalMinWidth = "", this._compositeBarRenderListeners = this._register(new Pt()), this.badgeDisposable = this._register(new ei()), this.worktreeEffectDisposable = this._register(new ei()), this.viewContainersRegistry = Ui.as(uC.ViewContainersRegistry), this.options = e, this._register(this.themeService.onDidColorThemeChange(this.onThemeChange, this)), this._register(t.onDidChangeCompositeBarActionItem(() => this.update())), this._register(sn.filter(o.onDidUpdateKeybindings, () => this.keybindingLabel !== this.computeKeybindingLabel())(() => this.updateTitle())), this._register(t.onDidChangeActivity(() => this.updateActivity()));
    }
    get compositeBarActionItem() {
      return this._action.compositeBarActionItem;
    }
    updateStyles() {
      const t = this.themeService.getColorTheme(),
        e = this.options.colors(t);
      if (this.label) {
        if (this.options.icon) {
          const n = this._action.checked ? e.activeForegroundColor : e.inactiveForegroundColor;
          this.compositeBarActionItem.iconUrl ? (this.label.style.backgroundColor = n ? n.toString() : "", this.label.style.color = "") : (this.label.style.color = n ? n.toString() : "", this.label.style.backgroundColor = "");
        } else {
          const n = this._action.checked ? e.activeForegroundColor : e.inactiveForegroundColor,
            i = this._action.checked ? e.activeBorderBottomColor : null;
          this.label.style.color = n ? n.toString() : "", this.label.style.borderBottomColor = i ? i.toString() : "";
        }
        this.container.style.setProperty("--insert-border-color", e.dragAndDropBorder ? e.dragAndDropBorder.toString() : "");
      }
      if (this.badgeContent) {
        const n = this.getActivities()[0]?.badge.getColors(t),
          i = n?.badgeForeground ?? e.badgeForeground ?? t.getColor(Aai),
          r = n?.badgeBackground ?? e.badgeBackground ?? t.getColor(hnt),
          s = n?.badgeBorder ?? t.getColor(Id);
        this.badgeContent.style.color = i ? i.toString() : "", this.badgeContent.style.backgroundColor = r ? r.toString() : "", this.badgeContent.style.borderStyle = s && !this.options.compact ? "solid" : "", this.badgeContent.style.borderWidth = s ? "1px" : "", this.badgeContent.style.borderColor = s ? s.toString() : "";
      }
    }
    render(t) {
      super.render(t), this.container = t, this.container.classList.add("composite-bar-action-tab"), this.options.icon && this.container.classList.add("icon"), this.options.hasPopup ? (this.container.setAttribute("role", "button"), this.container.setAttribute("aria-haspopup", "true")) : this.container.setAttribute("role", "tab"), this.statusIndicator = document.createElement("div"), this.statusIndicator.className = "status-indicator", this.container.appendChild(this.statusIndicator), this.updateStatusIndicator(), this._compositeBarRenderListeners.clear(), this._compositeBarRenderListeners.add(si(this.container, Mr.MOUSE_DOWN, () => {
        this.container.classList.add("clicked");
      })), this._compositeBarRenderListeners.add(si(this.container, Mr.MOUSE_UP, () => {
        this.mouseUpTimeout && clearTimeout(this.mouseUpTimeout), this.mouseUpTimeout = setTimeout(() => {
          this.container.classList.remove("clicked");
        }, 800);
      }));
      const e = new Pt();
      this._register(e);
      const n = () => ({
          content: this.computeTitle(),
          target: this.container,
          position: {
            hoverPosition: this.options.hoverOptions.position()
          },
          persistence: {
            hideOnKeyDown: !0
          },
          appearance: {
            showPointer: !0,
            compact: !0
          }
        }),
        i = new Wu(() => {
          this.hoverService.showInstantHover(n(), !1);
        }, GoI);
      e.add(i), e.add(si(this.container, Mr.MOUSE_OVER, () => {
        this.hasContainerDeletion(this.compositeBarActionItem.id) ? i.isScheduled() || i.schedule() : this.hoverService.showInstantHover(n(), !1);
      })), e.add(si(this.container, Mr.MOUSE_LEAVE, () => {
        i.cancel();
      }));
      const r = document.createElement("div");
      r.classList.add("composite-bar-action-tab-label"), r.style.display = "flex", r.style.alignItems = "center", r.style.flex = "1 1 auto", r.style.minWidth = "0", r.style.gap = "4px", this.container.appendChild(r), this.label = gr(r, wi("a")), this.label.setAttribute("aria-id", "chat-horizontal-tab"), this.label.style.flex = "1 1 auto", this.label.style.minWidth = "0";
      const s = document.createElement("div");
      s.classList.add("codicon", "codicon-terminal"), s.style.display = "none", s.style.fontSize = "11px", s.style.color = "var(--cursor-icon-primary)", s.style.flexShrink = "0", s.style.alignSelf = "center", r.insertBefore(s, this.label);
      const o = document.createElement("div");
      o.classList.add("codicon", "codicon-cloud-two", "cloud-indicator"), o.style.display = "none", o.style.fontSize = "11px", o.style.color = "var(--vscode-foreground)", o.style.opacity = "0.7", o.style.flexShrink = "0", o.style.alignSelf = "center", o.style.marginInlineEnd = "-2px", r.insertBefore(o, this.label);
      const a = document.createElement("div");
      a.classList.add("codicon", "codicon-git-branch", "worktree-indicator"), a.style.display = "none", a.style.fontSize = "11px", a.style.color = "var(--vscode-foreground)", a.style.opacity = "0.7", a.style.flexShrink = "0", a.style.alignSelf = "center", a.style.marginInlineEnd = "-2px", r.insertBefore(a, this.label), this.badge = gr(t, wi(".badge")), this.badgeContent = gr(this.badge, wi(".badge-content")), this.removeButton = document.createElement("div"), this.removeButton.classList.add("codicon", "codicon-close", "remove-button"), this.removeButton.style.position = "absolute", this.removeButton.style.right = "0", this.removeButton.style.top = "50%", this.removeButton.style.transform = "translateY(-50%)", this.removeButton.style.cursor = "pointer", this.removeButton.style.zIndex = "2", this.removeButton.style.opacity = "0", this.removeButton.style.pointerEvents = "none", t.appendChild(this.removeButton), this._compositeBarRenderListeners.add(si(this.removeButton, Mr.CLICK, u => {
        if (u.stopPropagation(), u.preventDefault(), this.hasContainerDeletion(this.compositeBarActionItem.id)) {
          const d = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
          if (d) {
            const h = this.viewContainersRegistry.getViewContainerDeletion(d.id);
            h && h();
          }
        }
      }));
      const l = () => {
          const u = this.label.scrollWidth > this.label.clientWidth;
          this.container.classList.toggle("is-truncated", u);
        },
        c = al();
      if (c && "ResizeObserver" in c) {
        const u = new c.ResizeObserver(() => {
          l();
        });
        u.observe(this.label), this._register(On(() => u.disconnect()));
      }
      c.requestAnimationFrame(() => l()), this._compositeBarRenderListeners.add(si(this.container, "focus", () => {
        c.requestAnimationFrame(() => l());
      })), this._compositeBarRenderListeners.add(si(t, Mr.MOUSE_ENTER, () => {
        this.hasContainerDeletion(this.compositeBarActionItem.id) && this.removeButton && (this.removeButton.style.opacity = "1", this.removeButton.style.pointerEvents = "auto", this.updateStatusIndicator());
      })), this._compositeBarRenderListeners.add(si(t, Mr.MOUSE_LEAVE, () => {
        this.removeButton && (this.removeButton.style.opacity = "0", this.removeButton.style.pointerEvents = "none", this.updateStatusIndicator());
      })), this._compositeBarRenderListeners.add(si(this.removeButton, Mr.DBLCLICK, u => {
        u.stopPropagation();
      })), this._compositeBarRenderListeners.add(si(t, Mr.AUXCLICK, u => {
        if (u.button === 1 && (u.preventDefault(), u.stopPropagation(), this.hasContainerDeletion(this.compositeBarActionItem.id))) {
          const d = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
          if (d) {
            const h = this.viewContainersRegistry.getViewContainerDeletion(d.id);
            h && h();
          }
        }
      })), this._compositeBarRenderListeners.add(si(this.container, Mr.DBLCLICK, u => {
        u.stopPropagation(), u.preventDefault(), this.startInlineRename();
      })), gr(t, wi(".active-item-indicator")), P1(this.badge), this.update(), this.updateStyles(), this.updateTitle();
    }
    onThemeChange(t) {
      this.updateStyles();
    }
    update() {
      this.updateLabel(), this.updateActivity(), this.updateTitle(), this.updateStyles(), this.updateStatusIndicator(), this.refreshWorktreeIcon?.();
    }
    getActivities() {
      return this._action instanceof mjn ? this._action.activities : [];
    }
    updateActivity() {
      if (!this.badge || !this.badgeContent || !(this._action instanceof mjn)) return;
      const {
        badges: t,
        type: e
      } = this.getVisibleBadges(this.getActivities());
      this.badgeDisposable.value = new Pt(), ay(this.badgeContent), P1(this.badge);
      const n = this.badgesEnabled(this.compositeBarActionItem.id);
      if (t.length > 0 && n) {
        const i = [];
        if (this.options.compact && i.push("compact"), e === "progress") bw(this.badge), i.push("progress-badge");else if (e === "number") {
          const r = t.reduce((s, o) => s + (o instanceof g8e ? o.number : 0), 0);
          if (r > 0) {
            let s = r.toString();
            if (r > 999) {
              const o = r / 1e3,
                a = Math.floor(o);
              s = o > a ? `${a}K+` : `${o}K`;
            }
            this.options.compact && s.length >= 3 && i.push("compact-content"), this.badgeContent.textContent = s, bw(this.badge);
          }
        } else if (e === "icon") {
          i.push("icon-badge");
          const r = ["icon-overlay", ...ni.asClassNameArray(t[0].icon)];
          this.badgeContent.classList.add(...r), this.badgeDisposable.value.add(On(() => this.badgeContent?.classList.remove(...r))), bw(this.badge);
        }
        i.length && (this.badge.classList.add(...i), this.badgeDisposable.value.add(On(() => this.badge.classList.remove(...i))));
      }
      this.updateTitle(), this.updateStyles();
    }
    getVisibleBadges(t) {
      const e = t.filter(r => r.badge instanceof Bqi).map(r => r.badge);
      if (e.length > 0) return {
        badges: e,
        type: "progress"
      };
      const n = t.filter(r => r.badge instanceof B1E).map(r => r.badge);
      if (n.length > 0) return {
        badges: n,
        type: "icon"
      };
      const i = t.filter(r => r.badge instanceof g8e).map(r => r.badge);
      return i.length > 0 ? {
        badges: i,
        type: "number"
      } : {
        badges: [],
        type: void 0
      };
    }
    updateLabel() {
      this.label.className = "action-label", this.compositeBarActionItem.classNames && this.label.classList.add(...this.compositeBarActionItem.classNames), this.options.icon || (this.label.textContent = this.action.label);
    }
    updateTitle() {
      const t = this.computeTitle();
      [this.label, this.badge, this.container].forEach(e => {
        e && (e.setAttribute("aria-label", t), e.setAttribute("title", ""), e.removeAttribute("title"));
      });
    }
    computeTitle() {
      this.keybindingLabel = this.computeKeybindingLabel();
      let t = this.keybindingLabel ? D(3272, null, this.compositeBarActionItem.name, this.keybindingLabel) : this.compositeBarActionItem.name;
      const e = this.getVisibleBadges(this.action.activities).badges;
      for (const n of e) n.getDescription() && (t = `${t} - ${n.getDescription()}`);
      return t;
    }
    computeKeybindingLabel() {
      return (this.compositeBarActionItem.keybindingId ? this.keybindingService.lookupKeybinding(this.compositeBarActionItem.keybindingId) : null)?.getLabel();
    }
    dispose() {
      super.dispose(), this.mouseUpTimeout && (clearTimeout(this.mouseUpTimeout), this.mouseUpTimeout = null), this.badge && this.badge.remove(), this.removeButton && (this.removeButton.remove(), this.removeButton = void 0), this.statusIndicator && (this.statusIndicator.remove(), this.statusIndicator = void 0), this.renameInput && this.cancelRename();
    }
    hasContainerDeletion(t) {
      const e = this.viewContainersRegistry.get(t);
      return !!e && !!this.viewContainersRegistry.getViewContainerDeletion(e.id);
    }
    startInlineRename() {
      if (!this.compositeBarActionItem.id.startsWith(Uke) || this.isRenaming) return;
      this.isRenaming = !0;
      const t = this.compositeBarActionItem.name;
      this.label.style.display = "none", this.originalMaxWidth = this.container.style.maxWidth, this.originalMinWidth = this.container.style.minWidth, this.renameInput = document.createElement("input"), this.renameInput.type = "text", this.renameInput.value = t, this.renameInput.className = "rename-input", this.renameInput.style.fontSize = "12px", this.renameInput.style.lineHeight = "14px", this.renameInput.style.padding = "0px 0px 0px 4px", this.container.style.maxWidth = "300px", this.container.style.minWidth = "60px", this.container.appendChild(this.renameInput), this.resizeInputToContent(), this.renameInput.focus(), this.renameInput.select(), this.renameInput.addEventListener("keydown", e => {
        e.stopPropagation(), e.key === "Enter" ? (e.preventDefault(), this.finishRename()) : e.key === "Escape" && (e.preventDefault(), this.cancelRename());
      }), this.renameInput.addEventListener("keyup", e => {
        e.stopPropagation();
      }), this.renameInput.addEventListener("keypress", e => {
        e.stopPropagation();
      }), this.renameInput.addEventListener("click", e => {
        e.stopPropagation();
      }), this.renameInput.addEventListener("input", () => {
        this.resizeInputToContent();
      }), this.renameInput.addEventListener("blur", () => {
        this.finishRename();
      });
    }
    resizeInputToContent() {
      if (!this.renameInput) return;
      const t = al(),
        e = t.document.createElement("span");
      e.style.position = "absolute", e.style.visibility = "hidden", e.style.whiteSpace = "nowrap", e.style.pointerEvents = "none", e.style.top = "-9999px", e.style.left = "-9999px";
      const n = t.getComputedStyle(this.renameInput);
      e.style.font = n.font, e.style.fontSize = n.fontSize || "12px", e.style.fontFamily = n.fontFamily, e.style.fontWeight = n.fontWeight, e.style.letterSpacing = n.letterSpacing, e.textContent = this.renameInput.value || "W", t.document.body.appendChild(e);
      const i = e.offsetWidth;
      t.document.body.removeChild(e);
      const a = Math.max(60, Math.min(400, i + 30)),
        l = parseInt(this.container.style.width) || 0;
      Math.abs(a - l) > 5 && (this.container.style.width = `${a}px`, this.container.style.flexShrink = "0");
    }
    async finishRename() {
      if (!this.renameInput || !this.isRenaming) return;
      const t = this.renameInput.value.trim(),
        e = this.compositeBarActionItem.name;
      if (t && t !== e) try {
        await this.performRename(t);
      } catch (n) {
        console.error("Error renaming composer:", n);
      }
      this.cancelRename();
    }
    cancelRename() {
      if (this.isRenaming) {
        if (this.isRenaming = !1, this.renameInput) {
          if (this.container.style.maxWidth = this.originalMaxWidth, this.container.style.minWidth = this.originalMinWidth, this.container.style.width = "", this.container.style.flexShrink = "", this.renameInput.blur(), this.compositeBarActionItem.id.startsWith(Uke)) try {
            this.commandService.executeCommand(KGt);
          } catch (t) {
            console.log("[composer] Could not focus composer after rename:", t);
          }
          this.renameInput.remove(), this.renameInput = void 0;
        }
        this.label && (this.label.style.display = "");
      }
    }
    async performRename(t) {
      console.log("Rename not implemented in base class:", t);
    }
    updateStatusIndicator() {
      if (!this.statusIndicator) return;
      const t = this.viewContainersRegistry.getViewContainerStatus(this.compositeBarActionItem.id),
        e = this.statusIndicator.classList.contains("unread");
      t === "unread" ? this.statusIndicator.classList.add("unread") : this.statusIndicator.classList.remove("unread");
    }
  };
yKi = Ae([F(3, Ul), F(4, iv), F(5, fi), F(6, Nl), F(7, sr)], yKi);