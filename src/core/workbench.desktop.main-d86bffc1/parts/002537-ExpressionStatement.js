j4.SCROLLBAR_SIZES = {
  default: 3,
  large: 10
}, j4.TAB_WIDTH = {
  compact: 38,
  shrink: 80,
  fit: 120
}, j4.DRAG_OVER_OPEN_TAB_THRESHOLD = 1500, j4.MOUSE_WHEEL_EVENT_THRESHOLD = 150, j4.MOUSE_WHEEL_DISTANCE_THRESHOLD = 1.5, j4 = re([C(5, Jo), C(6, wt), C(7, Tn), C(8, Yr), C(9, pi), C(10, Vs), C(11, Gr), C(12, hn), C(13, ql), C(14, uHn), C(15, Vx), C(16, ec), C(17, Wn), C(18, zr), C(19, Vc), C(20, qt), C(21, _n), C(22, Hh), C(23, Qs), C(24, vT), C(25, Fne), C(26, Yo)], j4), yx((e, t) => {
  const n = e.getColor(k8n);
  n && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title > .tabs-and-actions-container.wrapping .tabs-container > .tab {
				border-bottom: 1px solid ${n};
			}
		`);
  const i = e.getColor(qb);
  i && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab.active,
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab.active:hover  {
				outline: 1px solid;
				outline-offset: -5px;
			}

			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab.selected:not(.active):not(:hover)  {
				outline: 1px dotted;
				outline-offset: -5px;
			}

			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab.active:focus {
				outline-style: solid;
			}

			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab.active {
				outline: 1px dotted;
				outline-offset: -5px;
			}

			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab:hover  {
				outline: 1px solid;
				outline-offset: -5px;
			}

			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab.active > .tab-actions .action-label,
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab.active:hover > .tab-actions .action-label,
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab.dirty > .tab-actions .action-label,
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab.sticky > .tab-actions .action-label,
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab:hover > .tab-actions .action-label {
				opacity: 1 !important;
			}
		`);
  const r = e.getColor(hc);
  r && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title .editor-actions {
				outline: 1px solid ${r}
			}
		`);
  const s = e.getColor(bur);
  s && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab:not(.selected):hover {
				background-color: ${s} !important;
			}
		`);
  const o = e.getColor(Lip);
  o && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab:not(.selected):hover  {
				background-color: ${o} !important;
			}
		`);
  const a = e.getColor(yur);
  a && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab:not(.selected):hover  {
				color: ${a} !important;
			}
		`);
  const c = e.getColor(Nip);
  c && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab:not(.selected):hover  {
				color: ${c} !important;
			}
		`);
  const l = e.getColor(Sur);
  l && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab:hover > .tab-border-bottom-container {
				display: block;
				position: absolute;
				left: 0;
				pointer-events: none;
				width: 100%;
				z-index: 10;
				bottom: 0;
				height: 1px;
				background-color: ${l};
			}
		`);
  const u = e.getColor($ip);
  if (u && t.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab:hover > .tab-border-bottom-container  {
				display: block;
				position: absolute;
				left: 0;
				pointer-events: none;
				width: 100%;
				z-index: 10;
				bottom: 0;
				height: 1px;
				background-color: ${u};
			}
		`), !ase(e.type) && !rue && !i) {
    const h = PXt(e),
      p = e.getColor(Fh),
      g = e.getColor(D6o),
      f = e.getColor(EEt);
    let v;
    g && p && (v = g.flatten(p, p, h));
    let b;
    g && p && f && p && (b = g.flatten(p, f, p, h));
    const y = (D, L, O = !1) => `
			.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${O ? ".active" : ""} > .title .tabs-container > .tab.sizing-shrink:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after,
			.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${O ? ".active" : ""} > .title .tabs-container > .tab.sizing-fixed:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after {
				background: linear-gradient(to left, ${D}, transparent) !important;
			}

			.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${O ? ".active" : ""} > .title .tabs-container > .tab.sizing-shrink:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after,
			.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${O ? ".active" : ""} > .title .tabs-container > .tab.sizing-fixed:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after {
				background: linear-gradient(to left, ${L}, transparent) !important;
			}
		`;
    if (s && v && b) {
      const D = s.flatten(v),
        L = s.flatten(b);
      t.addRule(y(D, L, !0));
    }
    if (o && v && b) {
      const D = o.flatten(v),
        L = o.flatten(b);
      t.addRule(y(D, L));
    }
    if (f && b) {
      const D = f.flatten(b);
      t.addRule(`
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container.active > .title .tabs-container > .tab.sizing-shrink.dragged-over:not(.active):not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container:not(.active) > .title .tabs-container > .tab.sizing-shrink.dragged-over:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container.active > .title .tabs-container > .tab.sizing-fixed.dragged-over:not(.active):not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container:not(.active) > .title .tabs-container > .tab.sizing-fixed.dragged-over:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after {
					background: linear-gradient(to left, ${D}, transparent) !important;
				}
		`);
    }
    const w = (D, L, O, F) => `
				.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${O ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-shrink${F ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${O ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-fixed${F ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after {
					background: linear-gradient(to left, ${D}, transparent);
				}

				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${O ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-shrink${F ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${O ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-fixed${F ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after {
					background: linear-gradient(to left, ${L}, transparent);
				}
		`,
      E = e.getColor(_ur);
    if (E && v && b) {
      const D = E.flatten(v),
        L = E.flatten(b);
      t.addRule(w(D, L, !0, !0));
    }
    const x = e.getColor(Mip);
    if (x && v && b) {
      const D = x.flatten(v),
        L = x.flatten(b);
      t.addRule(w(D, L, !1, !0));
    }
    const A = e.getColor(A6o);
    if (A && v && b) {
      const D = A.flatten(v),
        L = A.flatten(b);
      t.addRule(w(D, L, !0, !1));
    }
    const M = e.getColor(Dip);
    if (M && v && b) {
      const D = M.flatten(v),
        L = M.flatten(b);
      t.addRule(w(D, L, !1, !1));
    }
  }
}), I(), Jt(), nt(), we();
var ura = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.parent = e, this.groupsView = n, this.groupView = i, this.model = r, this.instantiationService = s;
    const o = this._register(new Kzp(this.model)),
      a = this._register(new Yzp(this.model));
    this.stickyEditorTabsControl = this._register(this.instantiationService.createInstance(j4, this.parent, t, this.groupsView, this.groupView, o)), this.unstickyEditorTabsControl = this._register(this.instantiationService.createInstance(j4, this.parent, t, this.groupsView, this.groupView, a)), this.handleTabBarsStateChange();
  }
  get leftActionsContainer() {
    return this.unstickyEditorTabsControl.leftActionsContainer;
  }
  getLayoutActionsContainer() {
    return this.unstickyEditorTabsControl.getLayoutActionsContainer();
  }
  handleTabBarsStateChange() {
    this.activeControl = this.model.activeEditor ? this.getEditorTabsController(this.model.activeEditor) : void 0, this.handleTabBarsLayoutChange();
  }
  handleTabBarsLayoutChange() {
    if (this.groupView.count === 0) return;
    const e = this.parent.classList.contains("two-tab-bars"),
      t = this.groupView.count !== this.groupView.stickyCount && this.groupView.stickyCount > 0;
    this.parent.classList.toggle("two-tab-bars", t), e !== t && this.groupView.relayout();
  }
  didActiveControlChange() {
    return this.activeControl !== (this.model.activeEditor ? this.getEditorTabsController(this.model.activeEditor) : void 0);
  }
  getEditorTabsController(e) {
    return this.model.isSticky(e) ? this.stickyEditorTabsControl : this.unstickyEditorTabsControl;
  }
  openEditor(e, t) {
    const n = this.didActiveControlChange(),
      r = this.getEditorTabsController(e).openEditor(e, t) || n;
    return r && this.handleOpenedEditors(), r;
  }
  openEditors(e) {
    const t = e.filter(a => this.model.isSticky(a)),
      n = e.filter(a => !this.model.isSticky(a)),
      i = this.didActiveControlChange(),
      r = this.stickyEditorTabsControl.openEditors(t),
      s = this.unstickyEditorTabsControl.openEditors(n),
      o = r || s || i;
    return o && this.handleOpenedEditors(), o;
  }
  handleOpenedEditors() {
    this.handleTabBarsStateChange();
  }
  beforeCloseEditor(e) {
    this.getEditorTabsController(e).beforeCloseEditor(e);
  }
  closeEditor(e) {
    this.stickyEditorTabsControl.closeEditor(e), this.unstickyEditorTabsControl.closeEditor(e), this.handleClosedEditors();
  }
  closeEditors(e) {
    const t = e.filter(i => this.model.isSticky(i)),
      n = e.filter(i => !this.model.isSticky(i));
    this.stickyEditorTabsControl.closeEditors(t), this.unstickyEditorTabsControl.closeEditors(n), this.handleClosedEditors();
  }
  handleClosedEditors() {
    this.handleTabBarsStateChange();
  }
  moveEditor(e, t, n, i) {
    i ? (this.model.isSticky(e) ? (this.stickyEditorTabsControl.openEditor(e), this.unstickyEditorTabsControl.closeEditor(e)) : (this.stickyEditorTabsControl.closeEditor(e), this.unstickyEditorTabsControl.openEditor(e)), this.handleTabBarsStateChange()) : this.model.isSticky(e) ? this.stickyEditorTabsControl.moveEditor(e, t, n, i) : this.unstickyEditorTabsControl.moveEditor(e, t - this.model.stickyCount, n - this.model.stickyCount, i);
  }
  pinEditor(e) {
    this.getEditorTabsController(e).pinEditor(e);
  }
  stickEditor(e) {
    this.unstickyEditorTabsControl.closeEditor(e), this.stickyEditorTabsControl.openEditor(e), this.handleTabBarsStateChange();
  }
  unstickEditor(e) {
    this.stickyEditorTabsControl.closeEditor(e), this.unstickyEditorTabsControl.openEditor(e), this.handleTabBarsStateChange();
  }
  setActive(e) {
    this.stickyEditorTabsControl.setActive(e), this.unstickyEditorTabsControl.setActive(e);
  }
  updateEditorSelections() {
    this.stickyEditorTabsControl.updateEditorSelections(), this.unstickyEditorTabsControl.updateEditorSelections();
  }
  updateEditorLabel(e) {
    this.getEditorTabsController(e).updateEditorLabel(e);
  }
  updateEditorDirty(e) {
    this.getEditorTabsController(e).updateEditorDirty(e);
  }
  updateOptions(e, t) {
    this.stickyEditorTabsControl.updateOptions(e, t), this.unstickyEditorTabsControl.updateOptions(e, t);
  }
  layout(e) {
    const t = this.stickyEditorTabsControl.layout(e),
      n = {
        container: e.container,
        available: new Pc(e.available.width, e.available.height - t.height)
      },
      i = this.unstickyEditorTabsControl.layout(n);
    return new Pc(e.container.width, t.height + i.height);
  }
  getHeight() {
    return this.stickyEditorTabsControl.getHeight() + this.unstickyEditorTabsControl.getHeight();
  }
  dispose() {
    this.parent.classList.toggle("two-tab-bars", !1), super.dispose();
  }
};
ura = re([C(5, wt)], ura), I(), Jt();
var P2y = class extends nat {
  constructor() {
    super(...arguments), this.activeEditor = null;
  }
  prepareEditorActions(e, t) {
    return {
      primary: [],
      secondary: []
    };
  }
  openEditor(e) {
    return this.handleOpenedEditors();
  }
  openEditors(e) {
    return this.handleOpenedEditors();
  }
  handleOpenedEditors() {
    const e = this.activeEditorChanged();
    return this.activeEditor = this.tabsModel.activeEditor, e;
  }
  activeEditorChanged() {
    return !!(!this.activeEditor && this.tabsModel.activeEditor || this.activeEditor && !this.tabsModel.activeEditor || !this.activeEditor || !this.tabsModel.isActive(this.activeEditor));
  }
  beforeCloseEditor(e) {}
  closeEditor(e) {
    this.handleClosedEditors();
  }
  closeEditors(e) {
    this.handleClosedEditors();
  }
  handleClosedEditors() {
    this.activeEditor = this.tabsModel.activeEditor;
  }
  moveEditor(e, t, n) {}
  pinEditor(e) {}
  stickEditor(e) {}
  unstickEditor(e) {}
  setActive(e) {}
  updateEditorSelections() {}
  updateEditorLabel(e) {}
  updateEditorDirty(e) {}
  getHeight() {
    return 0;
  }
  layout(e) {
    return new Pc(e.container.width, this.getHeight());
  }
};
I(), Jt(), xI(), e_(), Tm(), qn(), we(), bu(), Ir(), hi(), Sn(), wi(), dn(), ka(), nt(), ao(), tr(), tc(), rf(), us(), Nc(), My(), DN(), T8(), rl(), Tg(), Ks(), ep(), Id(), qx(), Ul(), O$e(), TH(), Gc(), x4(), Vn();
var dra = class extends nat {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) {
    super(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f), this.commandService = v, this.layoutService = b, this.configurationService = y, this.storageService = w, this.composerDataService = E, this.activeLabel = Object.create(null), this.editorGroupPosition = lra, this.dimensions = {
      container: Pc.None,
      available: Pc.None
    }, this.composerEditorTabIsCloudAgentKey = GXi.bindTo(this.contextMenuContextKeyService), this.composerEditorTabCanRenameKey = jXi.bindTo(this.contextMenuContextKeyService);
    const x = () => {
        this.updateEditorGroupPosition(), this.updateLayoutActionsContainerVisibility();
      },
      A = new Set([xye.key, nNe]);
    this._register(a.onDidChangeContext(M => {
      M.affectsSome(A) && x(), M.affectsSome(new Set([qYt.key])) && Ii(this.parent).requestAnimationFrame(() => {
        x();
      });
    })), this._register(this.layoutService.onDidChangePartVisibility(() => {
      x();
    })), this._register(this.configurationService.onDidChangeConfiguration(M => {
      (M.affectsConfiguration("workbench.sideBar.location") || M.affectsConfiguration("workbench.editor.showTabs")) && x();
    })), this.editorGroupsService = this.instantiationService.invokeFunction(M => M.get(ys)), this._register(this.editorGroupsService.onDidAddGroup(() => {
      x();
    })), this._register(this.editorGroupsService.onDidRemoveGroup(() => {
      x();
    })), this._register(this.editorGroupsService.onDidMoveGroup(() => {
      x();
    })), this._register(w.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
      x();
    })), this._register(_xt(() => {
      x();
    })), this._register(w.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(() => {
      x();
    })), queueMicrotask(() => {
      x();
    });
  }
  get breadcrumbsControl() {
    return this.breadcrumbsControlFactory?.control;
  }
  updateComposerEditorTabForkContextKeys(e) {
    const t = Cd.getOriginalUri(e, {
      supportSideBySide: Qd.PRIMARY
    });
    if (t?.scheme === ft.composer) {
      const n = t.path,
        i = this.composerDataService.allComposersData.allComposers.find(c => c.composerId === n),
        r = this.composerDataService.getComposerDataIfLoaded(n),
        s = !!(i?.createdFromBackgroundAgent?.bcId ?? r?.createdFromBackgroundAgent?.bcId),
        o = !!(r?.fullConversationHeadersOnly.length || i?.conversationCheckpointLastUpdatedAt),
        a = s || o;
      this.composerEditorTabIsCloudAgentKey.set(s), this.composerEditorTabCanRenameKey.set(a);
    } else this.composerEditorTabIsCloudAgentKey.set(!1), this.composerEditorTabCanRenameKey.set(!1);
  }
  create(e) {
    super.create(e);
    const t = this.titleContainer = e;
    t.draggable = !0, this.registerContainerListeners(t), this._register(ZT.addTarget(t)), this.titleAndActionsContainer = ze(".title-and-actions-container"), t.appendChild(this.titleAndActionsContainer), this.createLeftActionsContainer(this.titleAndActionsContainer);
    const n = ze(".label-container");
    return this.titleAndActionsContainer.appendChild(n), this.editorLabel = this._register(this.instantiationService.createInstance(rst, n, {})).element, this._register(Yt(this.editorLabel.element, On.CLICK, i => this.onTitleLabelClick(i))), this.breadcrumbsControlFactory = this._register(this.instantiationService.createInstance(aSr, n, this.groupView, {
      showFileIcons: !1,
      showSymbolIcons: !0,
      showDecorationColors: !1,
      widgetStyles: {
        ...ahs,
        breadcrumbsBackground: Ri.transparent.toString()
      },
      showPlaceholder: !1,
      dragEditor: !0
    })), this._register(this.breadcrumbsControlFactory.onDidEnablementChange(() => this.handleBreadcrumbsEnablementChange())), t.classList.toggle("breadcrumbs", !!this.breadcrumbsControl), this._register(en(() => t.classList.remove("breadcrumbs"))), this.createEditorActionsToolBar(this.titleAndActionsContainer, ["title-actions"]), this.createLayoutActionsContainer(this.titleAndActionsContainer), Di && this._register(iue(() => {
      this.titleAndActionsContainer && this.updateTitleContainerTrafficLightsSpacing();
    })), t;
  }
  getLayoutActionsContainer() {
    return this.layoutActionsContainer;
  }
  getLeftActionsContainer() {
    return this.leftActionsContainer;
  }
  isNoTitlebarLayoutActive() {
    return tat(this.contextKeyService);
  }
  updateEditorGroupPosition() {
    this.editorGroupPosition = eKp(this.instantiationService, this.groupView);
  }
  updateLayoutActionsContainerVisibility() {
    !this.layoutActionsContainer || !this.titleAndActionsContainer || !this.contextKeyService || (this.layoutActionsResizeObserver || (this.layoutActionsResizeObserver = tKp({
      layoutActionsContainer: this.layoutActionsContainer,
      onWidthChange: () => this.layout(this.dimensions)
    })), Di && this.updateTitleContainerTrafficLightsSpacing());
  }
  updateTitleContainerTrafficLightsSpacing() {
    const e = this.titleAndActionsContainer;
    if (!e?.style) return;
    const t = Zzp(e, {
      contextKeyService: this.contextKeyService,
      layoutService: this.layoutService,
      storageService: this.storageService,
      configurationService: this.configurationService,
      experimentService: this.experimentService,
      editorGroupsContainer: this.editorGroupsService.mainPart
    });
    t !== void 0 && this.editorGroupPosition.isTopMost && this.editorGroupPosition.isLeftMost ? e.style.setProperty("padding-left", `${t}px`, "important") : e.style.removeProperty("padding-left");
  }
  registerContainerListeners(e) {
    let t,
      n = !1;
    this._register(new BW(e, {
      onDragStart: i => {
        n = this.onGroupDragStart(i, e);
      },
      onDrag: i => {
        t = i;
      },
      onDragEnd: i => {
        this.onGroupDragEnd(i, t, e, n);
      }
    })), this._register(Yt(e, On.DBLCLICK, i => this.onTitleDoubleClick(i), !0)), this._register(Yt(e, On.AUXCLICK, i => this.onTitleAuxClick(i))), this._register(Yt(e, sv.Tap, i => this.onTitleTap(i)));
    for (const i of [On.CONTEXT_MENU, sv.Contextmenu]) this._register(Yt(e, i, r => {
      this.tabsModel.activeEditor && this.onTabContextMenu(this.tabsModel.activeEditor, r, e);
    }));
  }
  onTitleLabelClick(e) {
    Xc.stop(e, !1), setTimeout(() => this.quickInputService.quickAccess.show());
  }
  onTitleDoubleClick(e) {
    if (Xc.stop(e), this.isInChatOnlyEditorGroup()) {
      const t = this.tabsModel.activeEditor;
      if (!t || !this.tabsModel.isPinned(t)) {
        this.groupView.pinEditor();
        return;
      }
      switch (this.groupsView.partOptions.doubleClickTabToToggleEditorGroupSizes) {
        case "maximize":
          this.commandService.executeCommand("workbench.action.maximizeChatSize", {
            source: "double_click_tab"
          });
          break;
        case "expand":
          this.layoutService.toggleExpandAuxiliaryBar();
          break;
        case "off":
          break;
      }
      return;
    }
    this.groupView.pinEditor();
  }
  isInChatOnlyEditorGroup() {
    return this.editorGroupsService.getPart(this.groupView).isChatOnlyEditorPart;
  }
  onTitleAuxClick(e) {
    e.button === 1 && this.tabsModel.activeEditor && (Xc.stop(e, !0), Bgs(this.tabsModel, this.tabsModel.activeEditor, Jwn.MOUSE, this.groupsView.partOptions) || this.groupView.closeEditor(this.tabsModel.activeEditor));
  }
  onTitleTap(e) {
    const t = e.initialTarget;
    !cu(t) || !this.editorLabel || !lw(t, this.editorLabel.element) || setTimeout(() => this.quickInputService.quickAccess.show(), 50);
  }
  openEditor(e) {
    return this.doHandleOpenEditor();
  }
  openEditors(e) {
    return this.doHandleOpenEditor();
  }
  doHandleOpenEditor() {
    const e = this.ifActiveEditorChanged(() => this.redraw());
    return e || this.ifActiveEditorPropertiesChanged(() => this.redraw()), e;
  }
  beforeCloseEditor(e) {}
  closeEditor(e) {
    this.ifActiveEditorChanged(() => this.redraw());
  }
  closeEditors(e) {
    this.ifActiveEditorChanged(() => this.redraw());
  }
  moveEditor(e, t, n) {
    this.ifActiveEditorChanged(() => this.redraw());
  }
  pinEditor(e) {
    this.ifEditorIsActive(e, () => this.redraw());
  }
  stickEditor(e) {}
  unstickEditor(e) {}
  setActive(e) {
    this.redraw();
  }
  updateEditorSelections() {}
  updateEditorLabel(e) {
    this.ifEditorIsActive(e, () => this.redraw());
  }
  updateEditorDirty(e) {
    this.ifEditorIsActive(e, () => {
      const t = al(this.titleContainer);
      e.isDirty() && !e.isSaving() ? t.classList.add("dirty") : t.classList.remove("dirty");
    });
  }
  updateOptions(e, t) {
    super.updateOptions(e, t), (e.labelFormat !== t.labelFormat || !Wd(e.decorations, t.decorations)) && this.redraw();
  }
  updateStyles() {
    this.redraw();
  }
  handleBreadcrumbsEnablementChange() {
    al(this.titleContainer).classList.toggle("breadcrumbs", !!this.breadcrumbsControl), this.redraw();
  }
  ifActiveEditorChanged(e) {
    return !this.activeLabel.editor && this.tabsModel.activeEditor || this.activeLabel.editor && !this.tabsModel.activeEditor || !this.activeLabel.editor || !this.tabsModel.isActive(this.activeLabel.editor) ? (e(), !0) : !1;
  }
  ifActiveEditorPropertiesChanged(e) {
    !this.activeLabel.editor || !this.tabsModel.activeEditor || this.activeLabel.pinned !== this.tabsModel.isPinned(this.tabsModel.activeEditor) && e();
  }
  ifEditorIsActive(e, t) {
    this.tabsModel.isActive(e) && t();
  }
  redraw() {
    const e = this.tabsModel.activeEditor ?? void 0,
      t = this.groupsView.partOptions,
      n = e ? this.tabsModel.isPinned(e) : !1,
      i = this.groupsView.activeGroup === this.groupView;
    this.activeLabel = {
      editor: e,
      pinned: n
    }, this.breadcrumbsControl && (i ? (this.breadcrumbsControl.update(), this.breadcrumbsControl.domNode.classList.toggle("preview", !n)) : this.breadcrumbsControl.hide());
    const [r, s] = Qle(this.titleContainer, this.editorLabel);
    if (!e) r.classList.remove("dirty"), s.clear(), this.clearEditorActionsToolbar();else {
      this.updateEditorDirty(e);
      const {
        labelFormat: o
      } = this.groupsView.partOptions;
      let a;
      this.breadcrumbsControl && !this.breadcrumbsControl.isHidden() || o === "default" && !i ? a = "" : a = e.getDescription(this.getVerbosity(o)) || "";
      const c = Cd.getOriginalUri(e, {
          supportSideBySide: Qd.PRIMARY
        }),
        l = c ? NEe(c) : !1,
        u = e.getName(),
        h = l ? `${u} (Worktree)` : u;
      s.setResource({
        resource: Cd.getOriginalUri(e, {
          supportSideBySide: Qd.BOTH
        }),
        name: h,
        description: a
      }, {
        title: this.getHoverTitle(e),
        italic: !n || l,
        extraClasses: ["single-tab", "title-label", l ? "worktree-tab-label" : void 0].filter(Boolean).concat(e.getLabelExtraClasses()),
        fileDecorations: {
          colors: !!t.decorations?.colors,
          badges: !!t.decorations?.badges
        },
        icon: e.getIcon(),
        hideIcon: t.showIcons === !1
      }), i ? r.style.color = this.getColor(oHe) || "" : r.style.color = this.getColor(Pip) || "", this.updateEditorActionsToolbar();
    }
  }
  getVerbosity(e) {
    switch (e) {
      case "short":
        return 0;
      case "long":
        return 2;
      default:
        return 1;
    }
  }
  prepareEditorActions(e, t) {
    if (this.groupsView.activeGroup === this.groupView) return e;
    {
      const i = [Iae, FEt, ...eXs];
      return {
        primary: this.groupsView.partOptions.alwaysShowEditorActions ? e.primary : e.primary.filter(r => i.includes(r.id)),
        secondary: e.secondary
      };
    }
  }
  getHeight() {
    return this.tabHeight;
  }
  layout(e) {
    return this.dimensions = e, this.breadcrumbsControl?.layout(void 0), new Pc(e.container.width, this.getHeight());
  }
  dispose() {
    super.dispose(), this.layoutActionsResizeObserver?.disconnect(), this.layoutActionsResizeObserver = void 0;
  }
};
dra = re([C(5, Jo), C(6, wt), C(7, Tn), C(8, Yr), C(9, pi), C(10, Vs), C(11, Gr), C(12, Vx), C(13, ec), C(14, zr), C(15, Wn), C(16, Vc), C(17, qt), C(18, _n), C(19, Qs)], dra);
var hra = class extends GW {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(a), this.parent = e, this.editorPartsView = t, this.groupsView = n, this.groupView = i, this.model = r, this.storageService = s, this.instantiationService = o, this.layoutService = c, this.configurationService = l, this.agentLayoutService = u, this.editorTabsControlDisposable = this._register(new We()), this.breadcrumbsControlDisposables = this._register(new We()), this.editorTabsControl = this.createEditorTabsControl(), this.breadcrumbsControlFactory = this.createBreadcrumbsControl(), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.groupView.element.classList.contains("has-composer-editor") && this.groupView.relayout();
    })), this._register(Rh(s, "unifiedAppLayout")).recomputeInitiallyAndOnChange(this._store, () => {
      this.groupView.element.classList.contains("has-composer-editor") && this.groupView.relayout();
    });
  }
  get breadcrumbsControl() {
    return this.breadcrumbsControlFactory?.control;
  }
  get leftActionsContainer() {
    return this.editorTabsControl.leftActionsContainer;
  }
  get layoutActionsContainer() {
    return this.editorTabsControl.getLayoutActionsContainer();
  }
  shouldForceTitleBar() {
    return {
      force: !0,
      show: !0
    };
  }
  createEditorTabsControl() {
    let e;
    switch (this.groupsView.partOptions.showTabs) {
      case "none":
        e = P2y;
        break;
      case "single":
        e = dra;
        break;
      case "multiple":
      default:
        e = this.groupsView.partOptions.pinnedTabsOnSeparateRow ? ura : j4;
        break;
    }
    const t = this.instantiationService.createInstance(e, this.parent, this.editorPartsView, this.groupsView, this.groupView, this.model);
    return this.editorTabsControlDisposable.add(t);
  }
  createBreadcrumbsControl() {
    if (this.groupsView.partOptions.showTabs === "single") return;
    this.breadcrumbsContainer = ze(".breadcrumbs-below-tabs"), this.parent.appendChild(this.breadcrumbsContainer);
    const e = this.breadcrumbsControlDisposables.add(this.instantiationService.createInstance(aSr, this.breadcrumbsContainer, this.groupView, {
        showFileIcons: !0,
        showSymbolIcons: !0,
        showDecorationColors: !1,
        showPlaceholder: !0,
        dragEditor: !1
      })),
      t = () => {
        const n = e.control?.isHidden() !== !1;
        this.breadcrumbsContainer.style.display = n ? "none" : "";
      };
    return t(), this.breadcrumbsControlDisposables.add(e.onDidVisibilityChange(t)), this.breadcrumbsControlDisposables.add(e.onDidEnablementChange(t)), this.breadcrumbsControlDisposables.add(e.onDidEnablementChange(() => this.groupView.relayout())), this.breadcrumbsControlDisposables.add(e.onDidVisibilityChange(() => this.groupView.relayout())), e;
  }
  updateBreadcrumbsBorder() {
    const e = this.groupView.activeEditor,
      t = e ? Cd.getOriginalUri(e, {
        supportSideBySide: Qd.PRIMARY
      }) : void 0,
      n = t ? NEe(t) : !1,
      i = this.getColor(M6o),
      r = this.parent.querySelector(".tabs-and-actions-container .tabs-border-bottom");
    r && (n && i ? r.style.borderBottom = `1px solid ${i}` : r.style.borderBottom = ""), this.breadcrumbsContainer && (n && i ? this.breadcrumbsContainer.style.borderLeft = `1px solid ${i}` : this.breadcrumbsContainer.style.borderLeft = "");
    const s = this.parent.parentElement?.querySelector(".editor-container");
    s && (n && i ? s.style.borderLeft = `1px solid ${i}` : s.style.borderLeft = "");
  }
  openEditor(e, t) {
    const n = this.editorTabsControl.openEditor(e, t);
    this.handleOpenedEditors(n), this.updateBreadcrumbsBorder();
  }
  openEditors(e) {
    const t = this.editorTabsControl.openEditors(e);
    this.handleOpenedEditors(t);
  }
  handleOpenedEditors(e) {
    e ? this.breadcrumbsControl?.update() : this.breadcrumbsControl?.revealLast();
  }
  beforeCloseEditor(e) {
    return this.editorTabsControl.beforeCloseEditor(e);
  }
  closeEditor(e) {
    this.editorTabsControl.closeEditor(e), this.handleClosedEditors();
  }
  closeEditors(e) {
    this.editorTabsControl.closeEditors(e), this.handleClosedEditors();
  }
  handleClosedEditors() {
    this.groupView.activeEditor || this.breadcrumbsControl?.update();
  }
  moveEditor(e, t, n, i) {
    return this.editorTabsControl.moveEditor(e, t, n, i);
  }
  pinEditor(e) {
    return this.editorTabsControl.pinEditor(e);
  }
  stickEditor(e) {
    return this.editorTabsControl.stickEditor(e);
  }
  unstickEditor(e) {
    return this.editorTabsControl.unstickEditor(e);
  }
  setActive(e) {
    this.editorTabsControl.setActive(e), this.updateBreadcrumbsBorder();
  }
  updateEditorSelections() {
    this.editorTabsControl.updateEditorSelections();
  }
  updateEditorLabel(e) {
    return this.editorTabsControl.updateEditorLabel(e);
  }
  updateEditorDirty(e) {
    return this.editorTabsControl.updateEditorDirty(e);
  }
  updateOptions(e, t) {
    e.showTabs !== t.showTabs || t.showTabs !== "single" && e.pinnedTabsOnSeparateRow !== t.pinnedTabsOnSeparateRow ? (this.editorTabsControlDisposable.clear(), this.breadcrumbsControlDisposables.clear(), Hd(this.parent), this.editorTabsControl = this.createEditorTabsControl(), this.breadcrumbsControlFactory = this.createBreadcrumbsControl()) : this.editorTabsControl.updateOptions(e, t);
  }
  layout(e) {
    const t = this.shouldForceTitleBar();
    if (t.force && !t.show) return new Pc(e.container.width, 0);
    const n = this.editorTabsControl.layout(e);
    let i;
    return this.breadcrumbsControl?.isHidden() === !1 && (i = new Pc(e.container.width, ek.HEIGHT), this.breadcrumbsControl.layout(i)), new Pc(e.container.width, n.height + (i ? i.height : 0));
  }
  getHeight() {
    const e = this.shouldForceTitleBar();
    if (e.force && !e.show) return {
      total: 0,
      offset: 0
    };
    const t = this.editorTabsControl.getHeight(),
      n = this.breadcrumbsControl?.isHidden() === !1 ? ek.HEIGHT : 0;
    return {
      total: t + n,
      offset: t
    };
  }
};
hra = re([C(5, _n), C(6, wt), C(7, Gr), C(8, Vc), C(9, qt), C(10, LN)], hra);