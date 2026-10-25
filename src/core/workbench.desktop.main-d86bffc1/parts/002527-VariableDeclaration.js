var cra = class extends fA {
    constructor(e) {
      super(), this.context = e;
    }
    run(e, t) {
      let n = this.context;
      return t?.preserveFocus && (n = {
        ...this.context,
        preserveFocus: !0
      }), super.run(e, n);
    }
  },
  nat = class extends GW {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(h), this.parent = e, this.editorPartsView = t, this.groupsView = n, this.groupView = i, this.tabsModel = r, this.contextMenuService = s, this.instantiationService = o, this.contextKeyService = a, this.keybindingService = c, this.notificationService = l, this.quickInputService = u, this.editorResolverService = p, this.hostService = g, this.experimentService = f, this.editorTransfer = SA.getInstance(), this.groupTransfer = SA.getInstance(), this.treeItemsTransfer = SA.getInstance(), this.editorActionsToolbarDisposables = this._register(new We()), this.editorActionsDisposables = this._register(new We()), this.renderDropdownAsChildElement = !1;
      const v = this.create(e);
      this.contextMenuContextKeyService = this._register(this.contextKeyService.createScoped(v));
      const b = this._register(this.instantiationService.createChild(new wy([Tn, this.contextMenuContextKeyService])));
      this.resourceContext = this._register(b.createInstance(Ru)), this.editorPinnedContext = wcr.bindTo(this.contextMenuContextKeyService), this.editorIsFirstContext = NBo.bindTo(this.contextMenuContextKeyService), this.editorIsLastContext = DUn.bindTo(this.contextMenuContextKeyService), this.editorStickyContext = FEe.bindTo(this.contextMenuContextKeyService), this.editorAvailableEditorIds = krt.bindTo(this.contextMenuContextKeyService), this.editorCanSplitInGroupContext = Srt.bindTo(this.contextMenuContextKeyService), this.sideBySideEditorContext = une.bindTo(this.contextMenuContextKeyService), this.groupLockedContext = Iye.bindTo(this.contextMenuContextKeyService);
    }
    create(e) {
      return this.updateTabHeight(), e;
    }
    get editorActionsEnabled() {
      const {
        editorActionsLocation: e,
        showTabs: t
      } = this.groupsView.partOptions;
      return t === "none" ? !1 : e === "default" || e === "titleBar" && tat(this.contextKeyService);
    }
    isInsideAuxiliaryBar() {
      return this.editorActionsToolbarContainer?.closest(".part.auxiliarybar") != null;
    }
    createEditorActionsToolBar(e, t) {
      this.editorActionsToolbarContainer = ze("div"), this.editorActionsToolbarContainer.classList.add(...t), e.appendChild(this.editorActionsToolbarContainer), this.handleEditorActionToolBarVisibility(this.editorActionsToolbarContainer);
    }
    createLayoutActionsContainer(e) {
      this.layoutActionsContainer = ze("div"), this.layoutActionsContainer.classList.add("layout-actions-container"), e.appendChild(this.layoutActionsContainer);
    }
    createLeftActionsContainer(e) {
      this.leftActionsContainer = ze("div"), this.leftActionsContainer.classList.add("left-actions-container"), e.prepend(this.leftActionsContainer);
    }
    getLayoutActionsContainer() {
      return this.layoutActionsContainer;
    }
    handleEditorActionToolBarVisibility(e) {
      const t = this.editorActionsEnabled,
        n = !!this.editorActionsToolbar;
      t && !n ? this.doCreateEditorActionsToolBar(e) : !t && n && (this.editorActionsToolbar?.getElement().remove(), this.editorActionsToolbar = void 0, this.editorActionsToolbarDisposables.clear(), this.editorActionsDisposables.clear()), e.classList.toggle("hidden", !t);
    }
    doCreateEditorActionsToolBar(e) {
      const t = {
        groupId: this.groupView.id
      };
      this.editorActionsToolbar = this.editorActionsToolbarDisposables.add(this.instantiationService.createInstance(MI, e, {
        actionViewItemProvider: (n, i) => this.actionViewItemProvider(n, i),
        orientation: p1.HORIZONTAL,
        ariaLabel: k(3776, null),
        getKeyBinding: n => this.getKeybinding(n),
        actionRunner: this.editorActionsToolbarDisposables.add(new cra(t)),
        anchorAlignmentProvider: () => i7.RIGHT,
        renderDropdownAsChildElement: this.renderDropdownAsChildElement,
        telemetrySource: "editorPart",
        resetMenu: Le.EditorTitle,
        overflowBehavior: {
          maxItems: 9,
          exempted: P4o
        },
        highlightToggledItems: !0
      })), this.editorActionsToolbar.context = t, this.editorActionsToolbarDisposables.add(this.editorActionsToolbar.actionRunner.onDidRun(n => {
        n.error && !Ia(n.error) && this.notificationService.error(n.error);
      }));
    }
    actionViewItemProvider(e, t) {
      const n = this.groupView.activeEditorPane;
      if (n instanceof jx) {
        const i = n.getActionViewItem(e, t);
        if (i) return i;
      }
      return ED(this.instantiationService, e, {
        ...t,
        menuAsChild: this.renderDropdownAsChildElement
      });
    }
    updateEditorActionsToolbar() {
      if (this._store.isDisposed || !this.editorActionsEnabled || !this.editorActionsToolbar) return;
      this.editorActionsDisposables.clear();
      const e = this.groupView.createEditorActions(this.editorActionsDisposables);
      this.editorActionsDisposables.add(e.onDidChange(() => this.updateEditorActionsToolbar()));
      const {
        primary: t,
        secondary: n
      } = this.prepareEditorActions(e.actions, this.experimentService);
      this.editorActionsToolbar.setActions(OV(t), OV(n));
    }
    getEditorPaneAwareContextKeyService() {
      return this.groupView.activeEditorPane?.scopedContextKeyService ?? this.contextKeyService;
    }
    clearEditorActionsToolbar() {
      if (!this.editorActionsEnabled) return;
      al(this.editorActionsToolbar).setActions([], []);
    }
    onGroupDragStart(e, t) {
      if (e.target !== t) return !1;
      const n = this.isNewWindowOperation(e);
      this.groupTransfer.setData([new GF(this.groupView.id)], GF.prototype), e.dataTransfer && (e.dataTransfer.effectAllowed = "copyMove");
      let i = !1;
      if (this.groupsView.partOptions.showTabs === "multiple" ? i = this.doFillResourceDataTransfers(this.groupView.getEditors(1), e, n) : this.groupView.activeEditor && (i = this.doFillResourceDataTransfers([this.groupView.activeEditor], e, n)), !i && w5 && e.dataTransfer?.setData(CM.TEXT, String(this.groupView.label)), this.groupView.activeEditor) {
        let r = this.groupView.activeEditor.getName();
        this.groupsView.partOptions.showTabs === "multiple" && this.groupView.count > 1 && (r = k(3777, null, r, this.groupView.count - 1)), zft(e, t, r);
      }
      return n;
    }
    async onGroupDragEnd(e, t, n, i) {
      if (this.groupTransfer.clearData(GF.prototype), e.target !== n || !i || P2p()) return;
      const r = await this.maybeCreateAuxiliaryEditorPartAt(e, n);
      if (!r) return;
      const s = r.activeGroup;
      this.groupsView.mergeGroup(this.groupView, s.id, {
        mode: this.isMoveOperation(t ?? e, s.id) ? 1 : 0
      }), s.focus();
    }
    async maybeCreateAuxiliaryEditorPartAt(e, t) {
      const {
          point: n,
          display: i
        } = (await this.hostService.getCursorScreenPoint()) ?? {
          point: {
            x: e.screenX,
            y: e.screenY
          }
        },
        r = ua();
      if (r.document.visibilityState === "visible" && r.document.hasFocus() && n.x >= r.screenX && n.x <= r.screenX + r.outerWidth && n.y >= r.screenY && n.y <= r.screenY + r.outerHeight) return;
      const s = t.offsetWidth / 2,
        o = 30 + t.offsetHeight / 2,
        a = {
          x: n.x - s,
          y: n.y - o
        };
      return i && (a.x < i.x && (a.x = i.x), a.y < i.y && (a.y = i.y)), this.editorPartsView.createAuxiliaryEditorPart({
        bounds: a
      });
    }
    isNewWindowOperation(e) {
      return this.groupsView.partOptions.dragToOpenWindow ? !e.altKey : e.altKey;
    }
    isMoveOperation(e, t, n) {
      return n?.hasCapability(8) ? !0 : !(e.ctrlKey && !Di || e.altKey && Di) || t === this.groupView.id;
    }
    doFillResourceDataTransfers(e, t, n) {
      return e.length ? (this.instantiationService.invokeFunction(eWe, e.map(i => ({
        editor: i,
        groupId: this.groupView.id
      })), t, {
        disableStandardTransfer: n
      }), !0) : !1;
    }
    updateComposerEditorTabForkContextKeys(e) {}
    onTabContextMenu(e, t, n) {
      this.resourceContext.set(Cd.getOriginalUri(e, {
        supportSideBySide: Qd.PRIMARY
      })), this.updateComposerEditorTabForkContextKeys(e), this.editorPinnedContext.set(this.tabsModel.isPinned(e)), this.editorIsFirstContext.set(this.tabsModel.isFirst(e)), this.editorIsLastContext.set(this.tabsModel.isLast(e)), this.editorStickyContext.set(this.tabsModel.isSticky(e)), this.groupLockedContext.set(this.tabsModel.isLocked), this.editorCanSplitInGroupContext.set(e.hasCapability(32)), this.sideBySideEditorContext.set(e.typeId === wk.ID), NZh(this.editorAvailableEditorIds, e, this.editorResolverService);
      let i = n;
      k6(t) && (i = new sb(Ii(n), t)), this.contextMenuService.showContextMenu({
        getAnchor: () => i,
        menuId: Le.EditorTitleContext,
        menuActionOptions: {
          shouldForwardArgs: !0,
          arg: this.resourceContext.get()
        },
        contextKeyService: this.contextMenuContextKeyService,
        getActionsContext: () => ({
          groupId: this.groupView.id,
          editorIndex: this.groupView.getIndexOfEditor(e)
        }),
        getKeyBinding: r => this.keybindingService.lookupKeybinding(r.id, this.contextMenuContextKeyService),
        onHide: () => this.groupsView.activeGroup.focus()
      });
    }
    getKeybinding(e) {
      return this.keybindingService.lookupKeybinding(e.id, this.getEditorPaneAwareContextKeyService());
    }
    getKeybindingLabel(e) {
      const t = this.getKeybinding(e);
      return t ? t.getLabel() ?? void 0 : void 0;
    }
    get tabHeight() {
      return this.groupsView.partOptions.tabHeight !== "compact" ? nat.EDITOR_TAB_HEIGHT.normal : nat.EDITOR_TAB_HEIGHT.compact;
    }
    getHoverTitle(e) {
      const t = e.getTitle(2);
      return this.tabsModel.isPinned(e) ? t : {
        markdown: new Lc("", {
          supportThemeIcons: !0,
          isTrusted: !0
        }).appendText(t).appendMarkdown(' (_preview_ [$(gear)](command:workbench.action.openSettings?%5B%22workbench.editor.enablePreview%22%5D "Configure Preview Mode"))'),
        markdownNotSupportedFallback: t + " (preview)"
      };
    }
    updateTabHeight() {
      this.parent.style.setProperty("--editor-group-tab-height", `${this.tabHeight}px`);
    }
    updateOptions(e, t) {
      e.tabHeight !== t.tabHeight && this.updateTabHeight(), (e.editorActionsLocation !== t.editorActionsLocation || e.showTabs !== t.showTabs) && this.editorActionsToolbarContainer && (this.handleEditorActionToolBarVisibility(this.editorActionsToolbarContainer), this.updateEditorActionsToolbar());
    }
  };
nat.EDITOR_TAB_HEIGHT = {
  normal: 35,
  compact: 22
}, nat = re([C(5, Jo), C(6, wt), C(7, Tn), C(8, Yr), C(9, pi), C(10, Vs), C(11, Gr), C(12, Vx), C(13, ec), C(14, zr)], nat);
var lra = {
  isTopMost: !0,
  isBottomMost: !0,
  isLeftMost: !0,
  isRightMost: !0
};
function eKp(e, t) {
  try {
    const n = e.invokeFunction(i => i.get(ys));
    return {
      isTopMost: n.findGroup({
        direction: 0
      }, t) === void 0,
      isBottomMost: n.findGroup({
        direction: 1
      }, t) === void 0,
      isLeftMost: n.findGroup({
        direction: 2
      }, t) === void 0,
      isRightMost: n.findGroup({
        direction: 3
      }, t) === void 0
    };
  } catch {
    return lra;
  }
}
function tKp(e) {
  const {
    layoutActionsContainer: t,
    onWidthChange: n
  } = e;
  let i = t.offsetWidth;
  const r = new ResizeObserver(() => {
    const s = t.offsetWidth;
    s !== i && (i = s, n());
  });
  return r.observe(t), r;
}