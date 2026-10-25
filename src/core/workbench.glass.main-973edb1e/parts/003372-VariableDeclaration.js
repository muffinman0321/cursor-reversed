var f$c = class extends EY {
    constructor(t) {
      super(), this.context = t;
    }
    run(t, e) {
      let n = this.context;
      return e?.preserveFocus && (n = {
        ...this.context,
        preserveFocus: !0
      }), super.run(t, n);
    }
  },
  O3t = class extends eRe {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
      super(d), this.parent = t, this.editorPartsView = e, this.groupsView = n, this.groupView = i, this.tabsModel = r, this.contextMenuService = s, this.instantiationService = o, this.contextKeyService = a, this.keybindingService = l, this.notificationService = c, this.quickInputService = u, this.editorResolverService = h, this.hostService = p, this.experimentService = f, this.editorTransfer = TD.getInstance(), this.groupTransfer = TD.getInstance(), this.treeItemsTransfer = TD.getInstance(), this.editorActionsToolbarDisposables = this._register(new Pt()), this.editorActionsDisposables = this._register(new Pt()), this.renderDropdownAsChildElement = !1;
      const g = this.create(t);
      this.contextMenuContextKeyService = this._register(this.contextKeyService.createScoped(g));
      const _ = this._register(this.instantiationService.createChild(new EW([Dr, this.contextMenuContextKeyService])));
      this.resourceContext = this._register(_.createInstance(Ih)), this.editorPinnedContext = xgs.bindTo(this.contextMenuContextKeyService), this.editorIsFirstContext = hCl.bindTo(this.contextMenuContextKeyService), this.editorIsLastContext = YPi.bindTo(this.contextMenuContextKeyService), this.editorStickyContext = r9e.bindTo(this.contextMenuContextKeyService), this.editorAvailableEditorIds = LIt.bindTo(this.contextMenuContextKeyService), this.editorCanSplitInGroupContext = NIt.bindTo(this.contextMenuContextKeyService), this.sideBySideEditorContext = ame.bindTo(this.contextMenuContextKeyService), this.groupLockedContext = kMe.bindTo(this.contextMenuContextKeyService);
    }
    create(t) {
      return this.updateTabHeight(), t;
    }
    get editorActionsEnabled() {
      const {
        editorActionsLocation: t,
        showTabs: e
      } = this.groupsView.partOptions;
      return e === "none" ? !1 : t === "default" || t === "titleBar" && L3t(this.contextKeyService);
    }
    isInsideAuxiliaryBar() {
      return this.editorActionsToolbarContainer?.closest(".part.auxiliarybar") != null;
    }
    createEditorActionsToolBar(t, e) {
      this.editorActionsToolbarContainer = wi("div"), this.editorActionsToolbarContainer.classList.add(...e), t.appendChild(this.editorActionsToolbarContainer), this.handleEditorActionToolBarVisibility(this.editorActionsToolbarContainer);
    }
    createLayoutActionsContainer(t) {
      this.layoutActionsContainer = wi("div"), this.layoutActionsContainer.classList.add("layout-actions-container"), t.appendChild(this.layoutActionsContainer);
    }
    createLeftActionsContainer(t) {
      this.leftActionsContainer = wi("div"), this.leftActionsContainer.classList.add("left-actions-container"), t.prepend(this.leftActionsContainer);
    }
    getLayoutActionsContainer() {
      return this.layoutActionsContainer;
    }
    handleEditorActionToolBarVisibility(t) {
      const e = this.editorActionsEnabled,
        n = !!this.editorActionsToolbar;
      e && !n ? this.doCreateEditorActionsToolBar(t) : !e && n && (this.editorActionsToolbar?.getElement().remove(), this.editorActionsToolbar = void 0, this.editorActionsToolbarDisposables.clear(), this.editorActionsDisposables.clear()), t.classList.toggle("hidden", !e);
    }
    doCreateEditorActionsToolBar(t) {
      const e = {
        groupId: this.groupView.id
      };
      this.editorActionsToolbar = this.editorActionsToolbarDisposables.add(this.instantiationService.createInstance(Soe, t, {
        actionViewItemProvider: (n, i) => this.actionViewItemProvider(n, i),
        orientation: hM.HORIZONTAL,
        ariaLabel: D(3776, null),
        getKeyBinding: n => this.getKeybinding(n),
        actionRunner: this.editorActionsToolbarDisposables.add(new f$c(e)),
        anchorAlignmentProvider: () => V3e.RIGHT,
        renderDropdownAsChildElement: this.renderDropdownAsChildElement,
        telemetrySource: "editorPart",
        resetMenu: Nt.EditorTitle,
        overflowBehavior: {
          maxItems: 9,
          exempted: wAl
        },
        highlightToggledItems: !0
      })), this.editorActionsToolbar.context = e, this.editorActionsToolbarDisposables.add(this.editorActionsToolbar.actionRunner.onDidRun(n => {
        n.error && !Ra(n.error) && this.notificationService.error(n.error);
      }));
    }
    actionViewItemProvider(t, e) {
      const n = this.groupView.activeEditorPane;
      if (n instanceof xX) {
        const i = n.getActionViewItem(t, e);
        if (i) return i;
      }
      return vRe(this.instantiationService, t, {
        ...e,
        menuAsChild: this.renderDropdownAsChildElement
      });
    }
    updateEditorActionsToolbar() {
      if (this._store.isDisposed || !this.editorActionsEnabled || !this.editorActionsToolbar) return;
      this.editorActionsDisposables.clear();
      const t = this.groupView.createEditorActions(this.editorActionsDisposables);
      this.editorActionsDisposables.add(t.onDidChange(() => this.updateEditorActionsToolbar()));
      const {
        primary: e,
        secondary: n
      } = this.prepareEditorActions(t.actions, this.experimentService);
      this.editorActionsToolbar.setActions(phe(e), phe(n));
    }
    getEditorPaneAwareContextKeyService() {
      return this.groupView.activeEditorPane?.scopedContextKeyService ?? this.contextKeyService;
    }
    clearEditorActionsToolbar() {
      if (!this.editorActionsEnabled) return;
      Pd(this.editorActionsToolbar).setActions([], []);
    }
    onGroupDragStart(t, e) {
      if (t.target !== e) return !1;
      const n = this.isNewWindowOperation(t);
      this.groupTransfer.setData([new e9(this.groupView.id)], e9.prototype), t.dataTransfer && (t.dataTransfer.effectAllowed = "copyMove");
      let i = !1;
      if (this.groupsView.partOptions.showTabs === "multiple" ? i = this.doFillResourceDataTransfers(this.groupView.getEditors(1), t, n) : this.groupView.activeEditor && (i = this.doFillResourceDataTransfers([this.groupView.activeEditor], t, n)), !i && I8 && t.dataTransfer?.setData(dF.TEXT, String(this.groupView.label)), this.groupView.activeEditor) {
        let r = this.groupView.activeEditor.getName();
        this.groupsView.partOptions.showTabs === "multiple" && this.groupView.count > 1 && (r = D(3777, null, r, this.groupView.count - 1)), bbn(t, e, r);
      }
      return n;
    }
    async onGroupDragEnd(t, e, n, i) {
      if (this.groupTransfer.clearData(e9.prototype), t.target !== n || !i || aJf()) return;
      const r = await this.maybeCreateAuxiliaryEditorPartAt(t, n);
      if (!r) return;
      const s = r.activeGroup;
      this.groupsView.mergeGroup(this.groupView, s.id, {
        mode: this.isMoveOperation(e ?? t, s.id) ? 1 : 0
      }), s.focus();
    }
    async maybeCreateAuxiliaryEditorPartAt(t, e) {
      const {
          point: n,
          display: i
        } = (await this.hostService.getCursorScreenPoint()) ?? {
          point: {
            x: t.screenX,
            y: t.screenY
          }
        },
        r = al();
      if (r.document.visibilityState === "visible" && r.document.hasFocus() && n.x >= r.screenX && n.x <= r.screenX + r.outerWidth && n.y >= r.screenY && n.y <= r.screenY + r.outerHeight) return;
      const s = e.offsetWidth / 2,
        o = 30 + e.offsetHeight / 2,
        a = {
          x: n.x - s,
          y: n.y - o
        };
      return i && (a.x < i.x && (a.x = i.x), a.y < i.y && (a.y = i.y)), this.editorPartsView.createAuxiliaryEditorPart({
        bounds: a
      });
    }
    isNewWindowOperation(t) {
      return this.groupsView.partOptions.dragToOpenWindow ? !t.altKey : t.altKey;
    }
    isMoveOperation(t, e, n) {
      return n?.hasCapability(8) ? !0 : !(t.ctrlKey && !vr || t.altKey && vr) || e === this.groupView.id;
    }
    doFillResourceDataTransfers(t, e, n) {
      return t.length ? (this.instantiationService.invokeFunction(LMn, t.map(i => ({
        editor: i,
        groupId: this.groupView.id
      })), e, {
        disableStandardTransfer: n
      }), !0) : !1;
    }
    updateComposerEditorTabForkContextKeys(t) {}
    onTabContextMenu(t, e, n) {
      this.resourceContext.set($m.getOriginalUri(t, {
        supportSideBySide: Mm.PRIMARY
      })), this.updateComposerEditorTabForkContextKeys(t), this.editorPinnedContext.set(this.tabsModel.isPinned(t)), this.editorIsFirstContext.set(this.tabsModel.isFirst(t)), this.editorIsLastContext.set(this.tabsModel.isLast(t)), this.editorStickyContext.set(this.tabsModel.isSticky(t)), this.groupLockedContext.set(this.tabsModel.isLocked), this.editorCanSplitInGroupContext.set(t.hasCapability(32)), this.sideBySideEditorContext.set(t.typeId === pC.ID), Dqf(this.editorAvailableEditorIds, t, this.editorResolverService);
      let i = n;
      Wte(e) && (i = new rT(Qr(n), e)), this.contextMenuService.showContextMenu({
        getAnchor: () => i,
        menuId: Nt.EditorTitleContext,
        menuActionOptions: {
          shouldForwardArgs: !0,
          arg: this.resourceContext.get()
        },
        contextKeyService: this.contextMenuContextKeyService,
        getActionsContext: () => ({
          groupId: this.groupView.id,
          editorIndex: this.groupView.getIndexOfEditor(t)
        }),
        getKeyBinding: r => this.keybindingService.lookupKeybinding(r.id, this.contextMenuContextKeyService),
        onHide: () => this.groupsView.activeGroup.focus()
      });
    }
    getKeybinding(t) {
      return this.keybindingService.lookupKeybinding(t.id, this.getEditorPaneAwareContextKeyService());
    }
    getKeybindingLabel(t) {
      const e = this.getKeybinding(t);
      return e ? e.getLabel() ?? void 0 : void 0;
    }
    get tabHeight() {
      return this.groupsView.partOptions.tabHeight !== "compact" ? O3t.EDITOR_TAB_HEIGHT.normal : O3t.EDITOR_TAB_HEIGHT.compact;
    }
    getHoverTitle(t) {
      const e = t.getTitle(2);
      return this.tabsModel.isPinned(t) ? e : {
        markdown: new zg("", {
          supportThemeIcons: !0,
          isTrusted: !0
        }).appendText(e).appendMarkdown(' (_preview_ [$(gear)](command:workbench.action.openSettings?%5B%22workbench.editor.enablePreview%22%5D "Configure Preview Mode"))'),
        markdownNotSupportedFallback: e + " (preview)"
      };
    }
    updateTabHeight() {
      this.parent.style.setProperty("--editor-group-tab-height", `${this.tabHeight}px`);
    }
    updateOptions(t, e) {
      t.tabHeight !== e.tabHeight && this.updateTabHeight(), (t.editorActionsLocation !== e.editorActionsLocation || t.showTabs !== e.showTabs) && this.editorActionsToolbarContainer && (this.handleEditorActionToolBarVisibility(this.editorActionsToolbarContainer), this.updateEditorActionsToolbar());
    }
  };
O3t.EDITOR_TAB_HEIGHT = {
  normal: 35,
  compact: 22
}, O3t = Ae([F(5, Og), F(6, _n), F(7, Dr), F(8, Nl), F(9, $r), F(10, Pl), F(11, Ul), F(12, NF), F(13, Ec), F(14, Pr)], O3t);
var g$c = {
  isTopMost: !0,
  isBottomMost: !0,
  isLeftMost: !0,
  isRightMost: !0
};
function zwb(t, e) {
  try {
    const n = t.invokeFunction(i => i.get(wa));
    return {
      isTopMost: n.findGroup({
        direction: 0
      }, e) === void 0,
      isBottomMost: n.findGroup({
        direction: 1
      }, e) === void 0,
      isLeftMost: n.findGroup({
        direction: 2
      }, e) === void 0,
      isRightMost: n.findGroup({
        direction: 3
      }, e) === void 0
    };
  } catch {
    return g$c;
  }
}
function Vwb(t) {
  const {
    layoutActionsContainer: e,
    onWidthChange: n
  } = t;
  let i = e.offsetWidth;
  const r = new ResizeObserver(() => {
    const s = e.offsetWidth;
    s !== i && (i = s, n());
  });
  return r.observe(e), r;
}