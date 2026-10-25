yq.SCROLLBAR_SIZES = {
  default: 3,
  large: 10
}, yq.TAB_WIDTH = {
  compact: 38,
  shrink: 80,
  fit: 120
}, yq.DRAG_OVER_OPEN_TAB_THRESHOLD = 1500, yq.MOUSE_WHEEL_EVENT_THRESHOLD = 150, yq.MOUSE_WHEEL_DISTANCE_THRESHOLD = 1.5, yq = Ae([F(5, Og), F(6, _n), F(7, Dr), F(8, Nl), F(9, $r), F(10, Pl), F(11, Ul), F(12, mr), F(13, yd), F(14, vqi), F(15, NF), F(16, Ec), F(17, sr), F(18, Pr), F(19, Td), F(20, fi), F(21, yi), F(22, ep), F(23, no), F(24, XS), F(25, zle), F(26, Zr)], yq), Yte((t, e) => {
  const n = t.getColor(nDi);
  n && e.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title > .tabs-and-actions-container.wrapping .tabs-container > .tab {
				border-bottom: 1px solid ${n};
			}
		`);
  const i = t.getColor(xk);
  i && e.addRule(`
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
  const r = t.getColor(Id);
  r && e.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title .editor-actions {
				outline: 1px solid ${r}
			}
		`);
  const s = t.getColor(mbs);
  s && e.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab:not(.selected):hover {
				background-color: ${s} !important;
			}
		`);
  const o = t.getColor(Rtg);
  o && e.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab:not(.selected):hover  {
				background-color: ${o} !important;
			}
		`);
  const a = t.getColor(fbs);
  a && e.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab:not(.selected):hover  {
				color: ${a} !important;
			}
		`);
  const l = t.getColor(Ptg);
  l && e.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container > .title .tabs-container > .tab:not(.selected):hover  {
				color: ${l} !important;
			}
		`);
  const c = t.getColor(gbs);
  c && e.addRule(`
			.monaco-workbench .part.editor > .content .editor-group-container.active > .title .tabs-container > .tab:hover > .tab-border-bottom-container {
				display: block;
				position: absolute;
				left: 0;
				pointer-events: none;
				width: 100%;
				z-index: 10;
				bottom: 0;
				height: 1px;
				background-color: ${c};
			}
		`);
  const u = t.getColor(Otg);
  if (u && e.addRule(`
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
		`), !JAe(t.type) && !Zke && !i) {
    const d = hbs(t),
      h = t.getColor(Jk),
      p = t.getColor(xxl),
      f = t.getColor(xXt);
    let g;
    p && h && (g = p.flatten(h, h, d));
    let _;
    p && h && f && h && (_ = p.flatten(h, f, h, d));
    const b = (I, A, P = !1) => `
			.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${P ? ".active" : ""} > .title .tabs-container > .tab.sizing-shrink:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after,
			.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${P ? ".active" : ""} > .title .tabs-container > .tab.sizing-fixed:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after {
				background: linear-gradient(to left, ${I}, transparent) !important;
			}

			.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${P ? ".active" : ""} > .title .tabs-container > .tab.sizing-shrink:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after,
			.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${P ? ".active" : ""} > .title .tabs-container > .tab.sizing-fixed:not(.dragged):not(.sticky-compact):hover > .tab-label > .monaco-icon-label-container::after {
				background: linear-gradient(to left, ${A}, transparent) !important;
			}
		`;
    if (s && g && _) {
      const I = s.flatten(g),
        A = s.flatten(_);
      e.addRule(b(I, A, !0));
    }
    if (o && g && _) {
      const I = o.flatten(g),
        A = o.flatten(_);
      e.addRule(b(I, A));
    }
    if (f && _) {
      const I = f.flatten(_);
      e.addRule(`
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container.active > .title .tabs-container > .tab.sizing-shrink.dragged-over:not(.active):not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container:not(.active) > .title .tabs-container > .tab.sizing-shrink.dragged-over:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container.active > .title .tabs-container > .tab.sizing-fixed.dragged-over:not(.active):not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container:not(.active) > .title .tabs-container > .tab.sizing-fixed.dragged-over:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after {
					background: linear-gradient(to left, ${I}, transparent) !important;
				}
		`);
    }
    const y = (I, A, P, M) => `
				.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${P ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-shrink${M ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content:not(.dragged-over) .editor-group-container${P ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-fixed${M ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after {
					background: linear-gradient(to left, ${I}, transparent);
				}

				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${P ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-shrink${M ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after,
				.monaco-workbench .part.editor > .content.dragged-over .editor-group-container${P ? ".active" : ":not(.active)"} > .title .tabs-container > .tab.sizing-fixed${M ? ".active" : ""}:not(.dragged):not(.sticky-compact) > .tab-label > .monaco-icon-label-container::after {
					background: linear-gradient(to left, ${A}, transparent);
				}
		`,
      S = t.getColor(pbs);
    if (S && g && _) {
      const I = S.flatten(g),
        A = S.flatten(_);
      e.addRule(y(I, A, !0, !0));
    }
    const k = t.getColor(Itg);
    if (k && g && _) {
      const I = k.flatten(g),
        A = k.flatten(_);
      e.addRule(y(I, A, !1, !0));
    }
    const w = t.getColor(Txl);
    if (w && g && _) {
      const I = w.flatten(g),
        A = w.flatten(_);
      e.addRule(y(I, A, !0, !1));
    }
    const T = t.getColor(xtg);
    if (T && g && _) {
      const I = T.flatten(g),
        A = T.flatten(_);
      e.addRule(y(I, A, !1, !1));
    }
  }
}), E(), qn(), kt(), Ve();
var v$c = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.parent = t, this.groupsView = n, this.groupView = i, this.model = r, this.instantiationService = s;
    const o = this._register(new jwb(this.model)),
      a = this._register(new $wb(this.model));
    this.stickyEditorTabsControl = this._register(this.instantiationService.createInstance(yq, this.parent, e, this.groupsView, this.groupView, o)), this.unstickyEditorTabsControl = this._register(this.instantiationService.createInstance(yq, this.parent, e, this.groupsView, this.groupView, a)), this.handleTabBarsStateChange();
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
    const t = this.parent.classList.contains("two-tab-bars"),
      e = this.groupView.count !== this.groupView.stickyCount && this.groupView.stickyCount > 0;
    this.parent.classList.toggle("two-tab-bars", e), t !== e && this.groupView.relayout();
  }
  didActiveControlChange() {
    return this.activeControl !== (this.model.activeEditor ? this.getEditorTabsController(this.model.activeEditor) : void 0);
  }
  getEditorTabsController(t) {
    return this.model.isSticky(t) ? this.stickyEditorTabsControl : this.unstickyEditorTabsControl;
  }
  openEditor(t, e) {
    const n = this.didActiveControlChange(),
      r = this.getEditorTabsController(t).openEditor(t, e) || n;
    return r && this.handleOpenedEditors(), r;
  }
  openEditors(t) {
    const e = t.filter(a => this.model.isSticky(a)),
      n = t.filter(a => !this.model.isSticky(a)),
      i = this.didActiveControlChange(),
      r = this.stickyEditorTabsControl.openEditors(e),
      s = this.unstickyEditorTabsControl.openEditors(n),
      o = r || s || i;
    return o && this.handleOpenedEditors(), o;
  }
  handleOpenedEditors() {
    this.handleTabBarsStateChange();
  }
  beforeCloseEditor(t) {
    this.getEditorTabsController(t).beforeCloseEditor(t);
  }
  closeEditor(t) {
    this.stickyEditorTabsControl.closeEditor(t), this.unstickyEditorTabsControl.closeEditor(t), this.handleClosedEditors();
  }
  closeEditors(t) {
    const e = t.filter(i => this.model.isSticky(i)),
      n = t.filter(i => !this.model.isSticky(i));
    this.stickyEditorTabsControl.closeEditors(e), this.unstickyEditorTabsControl.closeEditors(n), this.handleClosedEditors();
  }
  handleClosedEditors() {
    this.handleTabBarsStateChange();
  }
  moveEditor(t, e, n, i) {
    i ? (this.model.isSticky(t) ? (this.stickyEditorTabsControl.openEditor(t), this.unstickyEditorTabsControl.closeEditor(t)) : (this.stickyEditorTabsControl.closeEditor(t), this.unstickyEditorTabsControl.openEditor(t)), this.handleTabBarsStateChange()) : this.model.isSticky(t) ? this.stickyEditorTabsControl.moveEditor(t, e, n, i) : this.unstickyEditorTabsControl.moveEditor(t, e - this.model.stickyCount, n - this.model.stickyCount, i);
  }
  pinEditor(t) {
    this.getEditorTabsController(t).pinEditor(t);
  }
  stickEditor(t) {
    this.unstickyEditorTabsControl.closeEditor(t), this.stickyEditorTabsControl.openEditor(t), this.handleTabBarsStateChange();
  }
  unstickEditor(t) {
    this.stickyEditorTabsControl.closeEditor(t), this.unstickyEditorTabsControl.openEditor(t), this.handleTabBarsStateChange();
  }
  setActive(t) {
    this.stickyEditorTabsControl.setActive(t), this.unstickyEditorTabsControl.setActive(t);
  }
  updateEditorSelections() {
    this.stickyEditorTabsControl.updateEditorSelections(), this.unstickyEditorTabsControl.updateEditorSelections();
  }
  updateEditorLabel(t) {
    this.getEditorTabsController(t).updateEditorLabel(t);
  }
  updateEditorDirty(t) {
    this.getEditorTabsController(t).updateEditorDirty(t);
  }
  updateOptions(t, e) {
    this.stickyEditorTabsControl.updateOptions(t, e), this.unstickyEditorTabsControl.updateOptions(t, e);
  }
  layout(t) {
    const e = this.stickyEditorTabsControl.layout(t),
      n = {
        container: t.container,
        available: new ed(t.available.width, t.available.height - e.height)
      },
      i = this.unstickyEditorTabsControl.layout(n);
    return new ed(t.container.width, e.height + i.height);
  }
  getHeight() {
    return this.stickyEditorTabsControl.getHeight() + this.unstickyEditorTabsControl.getHeight();
  }
  dispose() {
    this.parent.classList.toggle("two-tab-bars", !1), super.dispose();
  }
};
v$c = Ae([F(5, _n)], v$c), E(), qn();
var NVE = class extends O3t {
  constructor() {
    super(...arguments), this.activeEditor = null;
  }
  prepareEditorActions(t, e) {
    return {
      primary: [],
      secondary: []
    };
  }
  openEditor(t) {
    return this.handleOpenedEditors();
  }
  openEditors(t) {
    return this.handleOpenedEditors();
  }
  handleOpenedEditors() {
    const t = this.activeEditorChanged();
    return this.activeEditor = this.tabsModel.activeEditor, t;
  }
  activeEditorChanged() {
    return !!(!this.activeEditor && this.tabsModel.activeEditor || this.activeEditor && !this.tabsModel.activeEditor || !this.activeEditor || !this.tabsModel.isActive(this.activeEditor));
  }
  beforeCloseEditor(t) {}
  closeEditor(t) {
    this.handleClosedEditors();
  }
  closeEditors(t) {
    this.handleClosedEditors();
  }
  handleClosedEditors() {
    this.activeEditor = this.tabsModel.activeEditor;
  }
  moveEditor(t, e, n) {}
  pinEditor(t) {}
  stickEditor(t) {}
  unstickEditor(t) {}
  setActive(t) {}
  updateEditorSelections() {}
  updateEditorLabel(t) {}
  updateEditorDirty(t) {}
  getHeight() {
    return 0;
  }
  layout(t) {
    return new ed(t.container.width, this.getHeight());
  }
};
E(), qn(), lO(), R_(), pb(), Ri(), Ve(), sp(), Eo(), Yi(), ur(), ds(), Vi(), wg(), kt(), nu(), Gs(), Gu(), pM(), jl(), cd(), L2(), _L(), j4(), F4(), Hl(), Bg(), bs(), Iv(), ug(), LF(), bd(), Ult(), BXt(), Nd(), $J(), er();
var _$c = class extends O3t {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S) {
    super(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f), this.commandService = g, this.layoutService = _, this.configurationService = b, this.storageService = y, this.composerDataService = S, this.activeLabel = Object.create(null), this.editorGroupPosition = g$c, this.dimensions = {
      container: ed.None,
      available: ed.None
    }, this.composerEditorTabIsCloudAgentKey = Jis.bindTo(this.contextMenuContextKeyService), this.composerEditorTabCanRenameKey = ers.bindTo(this.contextMenuContextKeyService);
    const k = () => {
        this.updateEditorGroupPosition(), this.updateLayoutActionsContainerVisibility();
      },
      w = new Set([wMe.key, Kqe]);
    this._register(a.onDidChangeContext(T => {
      T.affectsSome(w) && k(), T.affectsSome(new Set([ZPn.key])) && Qr(this.parent).requestAnimationFrame(() => {
        k();
      });
    })), this._register(this.layoutService.onDidChangePartVisibility(() => {
      k();
    })), this._register(this.configurationService.onDidChangeConfiguration(T => {
      (T.affectsConfiguration("workbench.sideBar.location") || T.affectsConfiguration("workbench.editor.showTabs")) && k();
    })), this.editorGroupsService = this.instantiationService.invokeFunction(T => T.get(wa)), this._register(this.editorGroupsService.onDidAddGroup(() => {
      k();
    })), this._register(this.editorGroupsService.onDidRemoveGroup(() => {
      k();
    })), this._register(this.editorGroupsService.onDidMoveGroup(() => {
      k();
    })), this._register(y.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
      k();
    })), this._register(Yxt(() => {
      k();
    })), this._register(y.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(() => {
      k();
    })), queueMicrotask(() => {
      k();
    });
  }
  get breadcrumbsControl() {
    return this.breadcrumbsControlFactory?.control;
  }
  updateComposerEditorTabForkContextKeys(t) {
    const e = $m.getOriginalUri(t, {
      supportSideBySide: Mm.PRIMARY
    });
    if (e?.scheme === Mt.composer) {
      const n = e.path,
        i = this.composerDataService.allComposersData.allComposers.find(l => l.composerId === n),
        r = this.composerDataService.getComposerDataIfLoaded(n),
        s = !!(i?.createdFromBackgroundAgent?.bcId ?? r?.createdFromBackgroundAgent?.bcId),
        o = !!(r?.fullConversationHeadersOnly.length || i?.conversationCheckpointLastUpdatedAt),
        a = s || o;
      this.composerEditorTabIsCloudAgentKey.set(s), this.composerEditorTabCanRenameKey.set(a);
    } else this.composerEditorTabIsCloudAgentKey.set(!1), this.composerEditorTabCanRenameKey.set(!1);
  }
  create(t) {
    super.create(t);
    const e = this.titleContainer = t;
    e.draggable = !0, this.registerContainerListeners(e), this._register(dM.addTarget(e)), this.titleAndActionsContainer = wi(".title-and-actions-container"), e.appendChild(this.titleAndActionsContainer), this.createLeftActionsContainer(this.titleAndActionsContainer);
    const n = wi(".label-container");
    return this.titleAndActionsContainer.appendChild(n), this.editorLabel = this._register(this.instantiationService.createInstance(wDi, n, {})).element, this._register(si(this.editorLabel.element, Mr.CLICK, i => this.onTitleLabelClick(i))), this.breadcrumbsControlFactory = this._register(this.instantiationService.createInstance(cYs, n, this.groupView, {
      showFileIcons: !1,
      showSymbolIcons: !0,
      showDecorationColors: !1,
      widgetStyles: {
        ...Mea,
        breadcrumbsBackground: hs.transparent.toString()
      },
      showPlaceholder: !1,
      dragEditor: !0
    })), this._register(this.breadcrumbsControlFactory.onDidEnablementChange(() => this.handleBreadcrumbsEnablementChange())), e.classList.toggle("breadcrumbs", !!this.breadcrumbsControl), this._register(On(() => e.classList.remove("breadcrumbs"))), this.createEditorActionsToolBar(this.titleAndActionsContainer, ["title-actions"]), this.createLayoutActionsContainer(this.titleAndActionsContainer), vr && this._register(Zde(() => {
      this.titleAndActionsContainer && this.updateTitleContainerTrafficLightsSpacing();
    })), e;
  }
  getLayoutActionsContainer() {
    return this.layoutActionsContainer;
  }
  getLeftActionsContainer() {
    return this.leftActionsContainer;
  }
  isNoTitlebarLayoutActive() {
    return L3t(this.contextKeyService);
  }
  updateEditorGroupPosition() {
    this.editorGroupPosition = zwb(this.instantiationService, this.groupView);
  }
  updateLayoutActionsContainerVisibility() {
    !this.layoutActionsContainer || !this.titleAndActionsContainer || !this.contextKeyService || (this.layoutActionsResizeObserver || (this.layoutActionsResizeObserver = Vwb({
      layoutActionsContainer: this.layoutActionsContainer,
      onWidthChange: () => this.layout(this.dimensions)
    })), vr && this.updateTitleContainerTrafficLightsSpacing());
  }
  updateTitleContainerTrafficLightsSpacing() {
    const t = this.titleAndActionsContainer;
    if (!t?.style) return;
    const e = Hwb(t, {
      contextKeyService: this.contextKeyService,
      layoutService: this.layoutService,
      storageService: this.storageService,
      configurationService: this.configurationService,
      experimentService: this.experimentService,
      editorGroupsContainer: this.editorGroupsService.mainPart
    });
    e !== void 0 && this.editorGroupPosition.isTopMost && this.editorGroupPosition.isLeftMost ? t.style.setProperty("padding-left", `${e}px`, "important") : t.style.removeProperty("padding-left");
  }
  registerContainerListeners(t) {
    let e,
      n = !1;
    this._register(new loe(t, {
      onDragStart: i => {
        n = this.onGroupDragStart(i, t);
      },
      onDrag: i => {
        e = i;
      },
      onDragEnd: i => {
        this.onGroupDragEnd(i, e, t, n);
      }
    })), this._register(si(t, Mr.DBLCLICK, i => this.onTitleDoubleClick(i), !0)), this._register(si(t, Mr.AUXCLICK, i => this.onTitleAuxClick(i))), this._register(si(t, m1.Tap, i => this.onTitleTap(i)));
    for (const i of [Mr.CONTEXT_MENU, m1.Contextmenu]) this._register(si(t, i, r => {
      this.tabsModel.activeEditor && this.onTabContextMenu(this.tabsModel.activeEditor, r, t);
    }));
  }
  onTitleLabelClick(t) {
    Md.stop(t, !1), setTimeout(() => this.quickInputService.quickAccess.show());
  }
  onTitleDoubleClick(t) {
    if (Md.stop(t), this.isInChatOnlyEditorGroup()) {
      const e = this.tabsModel.activeEditor;
      if (!e || !this.tabsModel.isPinned(e)) {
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
  onTitleAuxClick(t) {
    t.button === 1 && this.tabsModel.activeEditor && (Md.stop(t, !0), vfh(this.tabsModel, this.tabsModel.activeEditor, vMr.MOUSE, this.groupsView.partOptions) || this.groupView.closeEditor(this.tabsModel.activeEditor));
  }
  onTitleTap(t) {
    const e = t.initialTarget;
    !Vc(e) || !this.editorLabel || !iI(e, this.editorLabel.element) || setTimeout(() => this.quickInputService.quickAccess.show(), 50);
  }
  openEditor(t) {
    return this.doHandleOpenEditor();
  }
  openEditors(t) {
    return this.doHandleOpenEditor();
  }
  doHandleOpenEditor() {
    const t = this.ifActiveEditorChanged(() => this.redraw());
    return t || this.ifActiveEditorPropertiesChanged(() => this.redraw()), t;
  }
  beforeCloseEditor(t) {}
  closeEditor(t) {
    this.ifActiveEditorChanged(() => this.redraw());
  }
  closeEditors(t) {
    this.ifActiveEditorChanged(() => this.redraw());
  }
  moveEditor(t, e, n) {
    this.ifActiveEditorChanged(() => this.redraw());
  }
  pinEditor(t) {
    this.ifEditorIsActive(t, () => this.redraw());
  }
  stickEditor(t) {}
  unstickEditor(t) {}
  setActive(t) {
    this.redraw();
  }
  updateEditorSelections() {}
  updateEditorLabel(t) {
    this.ifEditorIsActive(t, () => this.redraw());
  }
  updateEditorDirty(t) {
    this.ifEditorIsActive(t, () => {
      const e = Pd(this.titleContainer);
      t.isDirty() && !t.isSaving() ? e.classList.add("dirty") : e.classList.remove("dirty");
    });
  }
  updateOptions(t, e) {
    super.updateOptions(t, e), (t.labelFormat !== e.labelFormat || !Jh(t.decorations, e.decorations)) && this.redraw();
  }
  updateStyles() {
    this.redraw();
  }
  handleBreadcrumbsEnablementChange() {
    Pd(this.titleContainer).classList.toggle("breadcrumbs", !!this.breadcrumbsControl), this.redraw();
  }
  ifActiveEditorChanged(t) {
    return !this.activeLabel.editor && this.tabsModel.activeEditor || this.activeLabel.editor && !this.tabsModel.activeEditor || !this.activeLabel.editor || !this.tabsModel.isActive(this.activeLabel.editor) ? (t(), !0) : !1;
  }
  ifActiveEditorPropertiesChanged(t) {
    !this.activeLabel.editor || !this.tabsModel.activeEditor || this.activeLabel.pinned !== this.tabsModel.isPinned(this.tabsModel.activeEditor) && t();
  }
  ifEditorIsActive(t, e) {
    this.tabsModel.isActive(t) && e();
  }
  redraw() {
    const t = this.tabsModel.activeEditor ?? void 0,
      e = this.groupsView.partOptions,
      n = t ? this.tabsModel.isPinned(t) : !1,
      i = this.groupsView.activeGroup === this.groupView;
    this.activeLabel = {
      editor: t,
      pinned: n
    }, this.breadcrumbsControl && (i ? (this.breadcrumbsControl.update(), this.breadcrumbsControl.domNode.classList.toggle("preview", !n)) : this.breadcrumbsControl.hide());
    const [r, s] = wke(this.titleContainer, this.editorLabel);
    if (!t) r.classList.remove("dirty"), s.clear(), this.clearEditorActionsToolbar();else {
      this.updateEditorDirty(t);
      const {
        labelFormat: o
      } = this.groupsView.partOptions;
      let a;
      this.breadcrumbsControl && !this.breadcrumbsControl.isHidden() || o === "default" && !i ? a = "" : a = t.getDescription(this.getVerbosity(o)) || "";
      const l = $m.getOriginalUri(t, {
          supportSideBySide: Mm.PRIMARY
        }),
        c = l ? t9e(l) : !1,
        u = t.getName(),
        d = c ? `${u} (Worktree)` : u;
      s.setResource({
        resource: $m.getOriginalUri(t, {
          supportSideBySide: Mm.BOTH
        }),
        name: d,
        description: a
      }, {
        title: this.getHoverTitle(t),
        italic: !n || c,
        extraClasses: ["single-tab", "title-label", c ? "worktree-tab-label" : void 0].filter(Boolean).concat(t.getLabelExtraClasses()),
        fileDecorations: {
          colors: !!e.decorations?.colors,
          badges: !!e.decorations?.badges
        },
        icon: t.getIcon(),
        hideIcon: e.showIcons === !1
      }), i ? r.style.color = this.getColor(cct) || "" : r.style.color = this.getColor(Atg) || "", this.updateEditorActionsToolbar();
    }
  }
  getVerbosity(t) {
    switch (t) {
      case "short":
        return 0;
      case "long":
        return 2;
      default:
        return 1;
    }
  }
  prepareEditorActions(t, e) {
    if (this.groupsView.activeGroup === this.groupView) return t;
    {
      const i = [lye, FXt, ...A8a];
      return {
        primary: this.groupsView.partOptions.alwaysShowEditorActions ? t.primary : t.primary.filter(r => i.includes(r.id)),
        secondary: t.secondary
      };
    }
  }
  getHeight() {
    return this.tabHeight;
  }
  layout(t) {
    return this.dimensions = t, this.breadcrumbsControl?.layout(void 0), new ed(t.container.width, this.getHeight());
  }
  dispose() {
    super.dispose(), this.layoutActionsResizeObserver?.disconnect(), this.layoutActionsResizeObserver = void 0;
  }
};
_$c = Ae([F(5, Og), F(6, _n), F(7, Dr), F(8, Nl), F(9, $r), F(10, Pl), F(11, Ul), F(12, NF), F(13, Ec), F(14, Pr), F(15, sr), F(16, Td), F(17, fi), F(18, yi), F(19, no)], _$c);
var b$c = class extends eRe {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(a), this.parent = t, this.editorPartsView = e, this.groupsView = n, this.groupView = i, this.model = r, this.storageService = s, this.instantiationService = o, this.layoutService = l, this.configurationService = c, this.agentLayoutService = u, this.editorTabsControlDisposable = this._register(new Pt()), this.breadcrumbsControlDisposables = this._register(new Pt()), this.editorTabsControl = this.createEditorTabsControl(), this.breadcrumbsControlFactory = this.createBreadcrumbsControl(), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.groupView.element.classList.contains("has-composer-editor") && this.groupView.relayout();
    })), this._register(tp(s, "unifiedAppLayout")).recomputeInitiallyAndOnChange(this._store, () => {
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
    let t;
    switch (this.groupsView.partOptions.showTabs) {
      case "none":
        t = NVE;
        break;
      case "single":
        t = _$c;
        break;
      case "multiple":
      default:
        t = this.groupsView.partOptions.pinnedTabsOnSeparateRow ? v$c : yq;
        break;
    }
    const e = this.instantiationService.createInstance(t, this.parent, this.editorPartsView, this.groupsView, this.groupView, this.model);
    return this.editorTabsControlDisposable.add(e);
  }
  createBreadcrumbsControl() {
    if (this.groupsView.partOptions.showTabs === "single") return;
    this.breadcrumbsContainer = wi(".breadcrumbs-below-tabs"), this.parent.appendChild(this.breadcrumbsContainer);
    const t = this.breadcrumbsControlDisposables.add(this.instantiationService.createInstance(cYs, this.breadcrumbsContainer, this.groupView, {
        showFileIcons: !0,
        showSymbolIcons: !0,
        showDecorationColors: !1,
        showPlaceholder: !0,
        dragEditor: !1
      })),
      e = () => {
        const n = t.control?.isHidden() !== !1;
        this.breadcrumbsContainer.style.display = n ? "none" : "";
      };
    return e(), this.breadcrumbsControlDisposables.add(t.onDidVisibilityChange(e)), this.breadcrumbsControlDisposables.add(t.onDidEnablementChange(e)), this.breadcrumbsControlDisposables.add(t.onDidEnablementChange(() => this.groupView.relayout())), this.breadcrumbsControlDisposables.add(t.onDidVisibilityChange(() => this.groupView.relayout())), t;
  }
  updateBreadcrumbsBorder() {
    const t = this.groupView.activeEditor,
      e = t ? $m.getOriginalUri(t, {
        supportSideBySide: Mm.PRIMARY
      }) : void 0,
      n = e ? t9e(e) : !1,
      i = this.getColor(Ixl),
      r = this.parent.querySelector(".tabs-and-actions-container .tabs-border-bottom");
    r && (n && i ? r.style.borderBottom = `1px solid ${i}` : r.style.borderBottom = ""), this.breadcrumbsContainer && (n && i ? this.breadcrumbsContainer.style.borderLeft = `1px solid ${i}` : this.breadcrumbsContainer.style.borderLeft = "");
    const s = this.parent.parentElement?.querySelector(".editor-container");
    s && (n && i ? s.style.borderLeft = `1px solid ${i}` : s.style.borderLeft = "");
  }
  openEditor(t, e) {
    const n = this.editorTabsControl.openEditor(t, e);
    this.handleOpenedEditors(n), this.updateBreadcrumbsBorder();
  }
  openEditors(t) {
    const e = this.editorTabsControl.openEditors(t);
    this.handleOpenedEditors(e);
  }
  handleOpenedEditors(t) {
    t ? this.breadcrumbsControl?.update() : this.breadcrumbsControl?.revealLast();
  }
  beforeCloseEditor(t) {
    return this.editorTabsControl.beforeCloseEditor(t);
  }
  closeEditor(t) {
    this.editorTabsControl.closeEditor(t), this.handleClosedEditors();
  }
  closeEditors(t) {
    this.editorTabsControl.closeEditors(t), this.handleClosedEditors();
  }
  handleClosedEditors() {
    this.groupView.activeEditor || this.breadcrumbsControl?.update();
  }
  moveEditor(t, e, n, i) {
    return this.editorTabsControl.moveEditor(t, e, n, i);
  }
  pinEditor(t) {
    return this.editorTabsControl.pinEditor(t);
  }
  stickEditor(t) {
    return this.editorTabsControl.stickEditor(t);
  }
  unstickEditor(t) {
    return this.editorTabsControl.unstickEditor(t);
  }
  setActive(t) {
    this.editorTabsControl.setActive(t), this.updateBreadcrumbsBorder();
  }
  updateEditorSelections() {
    this.editorTabsControl.updateEditorSelections();
  }
  updateEditorLabel(t) {
    return this.editorTabsControl.updateEditorLabel(t);
  }
  updateEditorDirty(t) {
    return this.editorTabsControl.updateEditorDirty(t);
  }
  updateOptions(t, e) {
    t.showTabs !== e.showTabs || e.showTabs !== "single" && t.pinnedTabsOnSeparateRow !== e.pinnedTabsOnSeparateRow ? (this.editorTabsControlDisposable.clear(), this.breadcrumbsControlDisposables.clear(), ay(this.parent), this.editorTabsControl = this.createEditorTabsControl(), this.breadcrumbsControlFactory = this.createBreadcrumbsControl()) : this.editorTabsControl.updateOptions(t, e);
  }
  layout(t) {
    const e = this.shouldForceTitleBar();
    if (e.force && !e.show) return new ed(t.container.width, 0);
    const n = this.editorTabsControl.layout(t);
    let i;
    return this.breadcrumbsControl?.isHidden() === !1 && (i = new ed(t.container.width, $w.HEIGHT), this.breadcrumbsControl.layout(i)), new ed(t.container.width, n.height + (i ? i.height : 0));
  }
  getHeight() {
    const t = this.shouldForceTitleBar();
    if (t.force && !t.show) return {
      total: 0,
      offset: 0
    };
    const e = this.editorTabsControl.getHeight(),
      n = this.breadcrumbsControl?.isHidden() === !1 ? $w.HEIGHT : 0;
    return {
      total: e + n,
      offset: e
    };
  }
};
b$c = Ae([F(5, yi), F(6, _n), F(7, Ul), F(8, Td), F(9, fi), F(10, E$)], b$c);