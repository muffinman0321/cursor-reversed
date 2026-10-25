var nKp = class leg extends Vna {
    constructor(t, n, i) {
      super(t, i), this.editorPart = n;
    }
    static createFromDeserializedGrid(t, n, i, r = {}) {
      const s = QGn.deserialize(t, n, r);
      return new leg(s, i, r);
    }
  },
  L2y = class {
    constructor() {
      this.element = ze(".grid-view-container"), this._onDidChange = new v6(), this.onDidChange = this._onDidChange.event;
    }
    get minimumWidth() {
      return this.gridWidget ? this.gridWidget.minimumWidth : 0;
    }
    get maximumWidth() {
      return this.gridWidget ? this.gridWidget.maximumWidth : Number.POSITIVE_INFINITY;
    }
    get minimumHeight() {
      return this.gridWidget ? this.gridWidget.minimumHeight : 0;
    }
    get maximumHeight() {
      return this.gridWidget ? this.gridWidget.maximumHeight : Number.POSITIVE_INFINITY;
    }
    get gridWidget() {
      return this._gridWidget;
    }
    set gridWidget(e) {
      this.element.innerText = "", e ? (this.element.appendChild(e.element), this._onDidChange.input = e.onDidChange) : this._onDidChange.input = It.None, this._gridWidget = e;
    }
    layout(e, t, n, i) {
      this.gridWidget?.layout(e, t, n, i);
    }
    dispose() {
      this._onDidChange.dispose();
    }
  },
  TSe = class extends eat {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(t, {
        hasTitle: !1
      }, s, a, c), this.editorPartsView = e, this.groupsLabel = n, this.windowId = i, this.instantiationService = r, this.configurationService = o, this.hostService = l, this.contextKeyService = u, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidLayout = this._register(new be()), this.onDidLayout = this._onDidLayout.event, this._onDidChangeActiveGroup = this._register(new be()), this.onDidChangeActiveGroup = this._onDidChangeActiveGroup.event, this._onDidChangeGroupIndex = this._register(new be()), this.onDidChangeGroupIndex = this._onDidChangeGroupIndex.event, this._onDidChangeGroupLabel = this._register(new be()), this.onDidChangeGroupLabel = this._onDidChangeGroupLabel.event, this._onDidChangeGroupLocked = this._register(new be()), this.onDidChangeGroupLocked = this._onDidChangeGroupLocked.event, this._onDidChangeGroupMaximized = this._register(new be()), this.onDidChangeGroupMaximized = this._onDidChangeGroupMaximized.event, this._onDidActivateGroup = this._register(new be()), this.onDidActivateGroup = this._onDidActivateGroup.event, this._onDidAddGroup = this._register(new _V()), this.onDidAddGroup = this._onDidAddGroup.event, this._onDidRemoveGroup = this._register(new _V()), this.onDidRemoveGroup = this._onDidRemoveGroup.event, this._onDidMoveGroup = this._register(new be()), this.onDidMoveGroup = this._onDidMoveGroup.event, this.onDidSetGridWidget = this._register(new be()), this._onDidChangeSizeConstraints = this._register(new v6()), this.onDidChangeSizeConstraints = It.any(this.onDidSetGridWidget.event, this._onDidChangeSizeConstraints.event), this._onDidScroll = this._register(new v6()), this.onDidScroll = It.any(this.onDidSetGridWidget.event, this._onDidScroll.event), this._onDidChangeEditorPartOptions = this._register(new be()), this.onDidChangeEditorPartOptions = this._onDidChangeEditorPartOptions.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.workspaceMemento = this.getMemento(1, 0), this.profileMemento = this.getMemento(0, 1), this.groupViews = new Map(), this.mostRecentActiveGroups = [], this.gridWidgetDisposables = this._register(new We()), this.gridWidgetView = this._register(new L2y()), this.enforcedPartOptions = [], this.top = 0, this.left = 0, this.sideGroup = {
        openEditor: (h, p) => {
          const [g] = this.scopedInstantiationService.invokeFunction(f => A8n(f, {
            editor: h,
            options: p
          }, cb));
          return g.openEditor(h, p);
        }
      }, this._isReady = !1, this.whenReadyPromise = new $p(), this.whenReady = this.whenReadyPromise.p, this.whenRestoredPromise = new $p(), this.whenRestored = this.whenRestoredPromise.p, this._willRestoreState = !1, this.priority = S6e.High, this._partOptions = uJh(this.configurationService, this.themeService), this.registerListeners();
    }
    registerListeners() {
      this._register(this.configurationService.onDidChangeConfiguration(e => this.onConfigurationUpdated(e))), this._register(this.themeService.onDidFileIconThemeChange(() => this.handleChangedPartOptions())), this._register(this.onDidChangeMementoValue(1, this._store)(e => this.onDidChangeMementoState(e)));
    }
    onConfigurationUpdated(e) {
      lW_(e) && this.handleChangedPartOptions();
    }
    handleChangedPartOptions() {
      const e = this._partOptions,
        t = uJh(this.configurationService, this.themeService);
      for (const n of this.enforcedPartOptions) Object.assign(t, n);
      this._partOptions = t, this._onDidChangeEditorPartOptions.fire({
        oldPartOptions: e,
        newPartOptions: t
      });
    }
    get partOptions() {
      return this._partOptions;
    }
    enforcePartOptions(e) {
      return this.enforcedPartOptions.push(e), this.handleChangedPartOptions(), en(() => {
        this.enforcedPartOptions.splice(this.enforcedPartOptions.indexOf(e), 1), this.handleChangedPartOptions();
      });
    }
    get contentDimension() {
      return this._contentDimension;
    }
    get activeGroup() {
      return this._activeGroup;
    }
    get groups() {
      return Array.from(this.groupViews.values());
    }
    get count() {
      return this.groupViews.size;
    }
    get orientation() {
      return this.gridWidget && this.gridWidget.orientation === Ap.VERTICAL ? 1 : 0;
    }
    get isReady() {
      return this._isReady;
    }
    get hasRestorableState() {
      return !!this.workspaceMemento[TSe.EDITOR_PART_UI_STATE_STORAGE_KEY];
    }
    get willRestoreState() {
      return this._willRestoreState;
    }
    getGroups(e = 0) {
      switch (e) {
        case 0:
          return this.groups;
        case 1:
          {
            const t = id(this.mostRecentActiveGroups.map(n => this.getGroup(n)));
            return eg([...t, ...this.groups]);
          }
        case 2:
          {
            const t = [];
            return this.gridWidget && this.fillGridNodes(t, this.gridWidget.getViews()), t;
          }
      }
    }
    fillGridNodes(e, t) {
      Vxt(t) ? t.children.forEach(n => this.fillGridNodes(e, n)) : e.push(t.view);
    }
    hasGroup(e) {
      return this.groupViews.has(e);
    }
    getGroup(e) {
      return this.groupViews.get(e);
    }
    findGroup(e, t = this.activeGroup, n) {
      if (typeof e.direction == "number") return this.doFindGroupByDirection(e.direction, t, n);
      if (typeof e.location == "number") return this.doFindGroupByLocation(e.location, t, n);
      throw new Error("invalid arguments");
    }
    doFindGroupByDirection(e, t, n) {
      const i = this.assertGroupView(t);
      let r = this.gridWidget.getNeighborViews(i, this.toGridViewDirection(e), n);
      return r.sort((s, o) => this.mostRecentActiveGroups.indexOf(s.id) - this.mostRecentActiveGroups.indexOf(o.id)), r[0];
    }
    doFindGroupByLocation(e, t, n) {
      const i = this.assertGroupView(t),
        r = this.getGroups(2),
        s = r.indexOf(i);
      switch (e) {
        case 0:
          return r[0];
        case 1:
          return r[r.length - 1];
        case 2:
          {
            let o = r[s + 1];
            return !o && n && (o = this.doFindGroupByLocation(0, t, void 0)), o;
          }
        case 3:
          {
            let o = r[s - 1];
            return !o && n && (o = this.doFindGroupByLocation(1, t, void 0)), o;
          }
      }
    }
    activateGroup(e, t) {
      const n = this.assertGroupView(e);
      return this.doSetGroupActive(n), t || this.hostService.moveTop(Ii(this.element)), n;
    }
    restoreGroup(e) {
      const t = this.assertGroupView(e);
      return this.doRestoreGroup(t), t;
    }
    getSize(e) {
      const t = this.assertGroupView(e);
      return this.gridWidget.getViewSize(t);
    }
    setSize(e, t) {
      const n = this.assertGroupView(e);
      this.gridWidget.resizeView(n, t);
    }
    arrangeGroups(e, t = this.activeGroup) {
      if (this.count < 2 || !this.gridWidget) return;
      const n = this.assertGroupView(t);
      switch (e) {
        case 2:
          this.gridWidget.distributeViewSizes();
          break;
        case 0:
          if (this.groups.length < 2) return;
          this.gridWidget.maximizeView(n), n.focus();
          break;
        case 1:
          this.gridWidget.expandView(n);
          break;
      }
    }
    toggleMaximizeGroup(e = this.activeGroup) {
      this.hasMaximizedGroup() ? this.unmaximizeGroup() : this.arrangeGroups(0, e);
    }
    toggleExpandGroup(e = this.activeGroup) {
      this.isGroupExpanded(this.activeGroup) ? this.arrangeGroups(2) : this.arrangeGroups(1, e);
    }
    unmaximizeGroup() {
      this.gridWidget.exitMaximizedView(), this._activeGroup.focus();
    }
    hasMaximizedGroup() {
      return this.gridWidget.hasMaximizedView();
    }
    isGroupMaximized(e) {
      return this.gridWidget.isViewMaximized(e);
    }
    isGroupExpanded(e) {
      return this.gridWidget.isViewExpanded(e);
    }
    setGroupOrientation(e) {
      if (!this.gridWidget) return;
      const t = e === 0 ? Ap.HORIZONTAL : Ap.VERTICAL;
      this.gridWidget.orientation !== t && (this.gridWidget.orientation = t);
    }
    applyLayout(e) {
      const t = this.shouldRestoreFocus(this.container);
      let n = 0;
      function i(a) {
        for (const c of a) Array.isArray(c.groups) ? i(c.groups) : n++;
      }
      i(e.groups);
      let r = this.getGroups(2);
      if (n < r.length) {
        const a = r[n - 1];
        r.forEach((c, l) => {
          l >= n && this.mergeGroup(c, a);
        }), r = this.getGroups(2);
      }
      const s = this.activeGroup,
        o = gVp({
          orientation: this.toGridViewOrientation(e.orientation, this.isTwoDimensionalGrid() ? this.gridWidget.orientation : SOe(this.gridWidget.orientation)),
          groups: e.groups
        });
      this.doApplyGridState(o, s.id, r), t && this._activeGroup.focus();
    }
    getLayout() {
      const e = this.gridWidget.serialize(),
        t = e.orientation === Ap.HORIZONTAL ? 0 : 1,
        n = this.serializedNodeToGroupLayoutArgument(e.root);
      return {
        orientation: t,
        groups: n.groups
      };
    }
    serializedNodeToGroupLayoutArgument(e) {
      return e.type === "branch" ? {
        size: e.size,
        groups: e.data.map(t => this.serializedNodeToGroupLayoutArgument(t))
      } : {
        size: e.size
      };
    }
    shouldRestoreFocus(e) {
      return e ? mS() === e.ownerDocument.body ? !0 : SM(e) : !1;
    }
    isTwoDimensionalGrid() {
      const e = this.gridWidget.getViews();
      return Vxt(e) ? e.children.some(t => Vxt(t)) : !1;
    }
    addGroup(e, t, n) {
      const i = this.assertGroupView(e);
      let r;
      if (i.groupsView === this) {
        const s = this.shouldRestoreFocus(i.element),
          o = this.groupViews.size > 1 && this.isGroupExpanded(i);
        if (r = this.doCreateGroupView(n), this.gridWidget.addView(r, this.getSplitSizingStyle(), i, this.toGridViewDirection(t)), this.updateContainer(), this._onDidAddGroup.fire(r), this.notifyGroupIndexChange(), this.groups.length === 2) {
          for (const a of this.groups) if (this.groupOnlyContainsComposerEditors(a)) {
            const c = this.getSize(a);
            c.width > hWt && this.setSize(a, {
              width: hWt,
              height: c.height
            });
          }
        }
        o && this.arrangeGroups(1, r), s && i.focus();
      } else r = i.groupsView.addGroup(i, t, n);
      return r;
    }
    getSplitSizingStyle() {
      switch (this._partOptions.splitSizing) {
        case "distribute":
          return bSe.Distribute;
        case "split":
          return bSe.Split;
        default:
          return bSe.Auto;
      }
    }
    doCreateGroupView(e, t) {
      let n;
      e instanceof ece ? n = ece.createCopy(e, this.editorPartsView, this, this.groupsLabel, this.count, this.scopedInstantiationService, t) : Mvr(e) ? n = ece.createFromSerialized(e, this.editorPartsView, this, this.groupsLabel, this.count, this.scopedInstantiationService, t) : n = ece.createNew(this.editorPartsView, this, this.groupsLabel, this.count, this.scopedInstantiationService, t), this.groupViews.set(n.id, n);
      const i = new We();
      return i.add(n.onDidFocus(() => {
        this.doSetGroupActive(n), this._onDidFocus.fire();
      })), i.add(n.onDidModelChange(r => {
        switch (r.kind) {
          case 3:
            this._onDidChangeGroupLocked.fire(n);
            break;
          case 1:
            this._onDidChangeGroupIndex.fire(n);
            break;
          case 2:
            this._onDidChangeGroupLabel.fire(n);
            break;
        }
      })), i.add(n.onDidActiveEditorChange(() => {
        this.updateContainer();
      })), It.once(n.onWillDispose)(() => {
        Oo(i), this.groupViews.delete(n.id), this.doUpdateMostRecentActive(n);
      }), n;
    }
    doSetGroupActive(e) {
      if (this._activeGroup !== e) {
        const t = this._activeGroup;
        this._activeGroup = e, this.doUpdateMostRecentActive(e, !0), t && !t.disposed && t.setActive(!1), e.setActive(!0), this.doRestoreGroup(e), this._onDidChangeActiveGroup.fire(e);
      }
      this._onDidActivateGroup.fire(e);
    }
    groupOnlyContainsComposerEditors(e) {
      return e.editors.length > 0 && e.editors.every(t => Rpe(t.typeId));
    }
    get isChatOnlyEditorPart() {
      return !1;
    }
    doRestoreGroup(e) {
      if (this.gridWidget) try {
        this.hasMaximizedGroup() && !this.isGroupMaximized(e) && this.unmaximizeGroup();
        const t = e.activeEditor;
        if (!(t && Rpe(t.typeId))) {
          const i = this.gridWidget.getViewSize(e);
          (i.width === e.minimumWidth || i.height === e.minimumHeight) && this.arrangeGroups(1, e);
        }
      } catch {}
    }
    doUpdateMostRecentActive(e, t) {
      const n = this.mostRecentActiveGroups.indexOf(e.id);
      n !== -1 && this.mostRecentActiveGroups.splice(n, 1), t && this.mostRecentActiveGroups.unshift(e.id);
    }
    toGridViewDirection(e) {
      switch (e) {
        case 0:
          return WA.Up;
        case 1:
          return WA.Down;
        case 2:
          return WA.Left;
        case 3:
          return WA.Right;
      }
    }
    toGridViewOrientation(e, t) {
      return typeof e == "number" ? e === 0 ? Ap.HORIZONTAL : Ap.VERTICAL : t;
    }
    removeGroup(e, t) {
      const n = this.assertGroupView(e);
      this.count !== 1 && (n.isEmpty ? this.doRemoveEmptyGroup(n, t) : this.doRemoveGroupWithEditors(n));
    }
    doRemoveGroupWithEditors(e) {
      const t = this.getGroups(1);
      let n;
      this._activeGroup === e ? n = t[1] : n = t[0], this.mergeGroup(e, n);
    }
    doRemoveEmptyGroup(e, t) {
      const n = !t && this.shouldRestoreFocus(this.container);
      if (this._activeGroup === e) {
        const a = this.getGroups(1)[1];
        this.doSetGroupActive(a);
      }
      const i = this.getGroups(2),
        r = i.indexOf(e);
      let s = this.getSplitSizingStyle();
      if (r >= 0 && i.length > 2) {
        const o = r > 0 ? i[r - 1] : null,
          a = r < i.length - 1 ? i[r + 1] : null;
        if (o && this.groupOnlyContainsComposerEditors(o) && a) {
          const c = this.getSize(o);
          this.gridWidget.removeView(e, s), e.dispose(), this.setSize(o, c);
        } else this.gridWidget.removeView(e, s), e.dispose();
      } else this.gridWidget.removeView(e, s), e.dispose();
      n && this._activeGroup.focus(), this.notifyGroupIndexChange(), this.updateContainer(), this._onDidRemoveGroup.fire(e);
    }
    moveGroup(e, t, n) {
      const i = this.assertGroupView(e),
        r = this.assertGroupView(t);
      if (i.id === r.id) throw new Error("Cannot move group into its own");
      const s = this.shouldRestoreFocus(i.element);
      let o;
      return i.groupsView === r.groupsView ? (this.gridWidget.moveView(i, this.getSplitSizingStyle(), r, this.toGridViewDirection(n)), o = i) : (o = r.groupsView.addGroup(r, n, i), i.closeAllEditors(), this.removeGroup(i, s)), s && o.focus(), this._onDidMoveGroup.fire(o), this.notifyGroupIndexChange(), o;
    }
    copyGroup(e, t, n) {
      const i = this.assertGroupView(e),
        r = this.assertGroupView(t),
        s = this.shouldRestoreFocus(i.element),
        o = this.addGroup(r, n, i);
      return s && o.focus(), o;
    }
    mergeGroup(e, t, n) {
      const i = this.assertGroupView(e),
        r = this.assertGroupView(t),
        s = [];
      let o = n && typeof n.index == "number" ? n.index : r.count;
      for (const c of i.editors) {
        const l = !i.isActive(c) || this._activeGroup !== i;
        let u;
        r.contains(c) && (r.isSticky(c) || n?.preserveExistingIndex) || (u = o, o++), s.push({
          editor: c,
          options: {
            index: u,
            inactive: l,
            preserveFocus: l
          }
        });
      }
      let a = !0;
      return n?.mode === 0 ? i.copyEditors(s, r) : a = i.moveEditors(s, r), i.isEmpty && !i.disposed && this.removeGroup(i, !0), a;
    }
    mergeAllGroups(e, t) {
      const n = this.assertGroupView(e);
      let i = !0;
      for (const r of this.getGroups(1)) {
        if (r === n) continue;
        this.mergeGroup(r, n, t) || (i = !1);
      }
      return i;
    }
    assertGroupView(e) {
      let t;
      if (typeof e == "number" ? t = this.editorPartsView.getGroup(e) : t = e, !t) throw new Error("Invalid editor group provided!");
      return t;
    }
    createEditorDropTarget(e, t) {
      return Pm(cu(e)), this.scopedInstantiationService.createInstance(qia, e, t);
    }
    get minimumWidth() {
      return Math.min(this.centeredLayoutWidget.minimumWidth, this.layoutService.getMaximumEditorDimensions(this.layoutService.getContainer(Ii(this.container))).width);
    }
    get maximumWidth() {
      return this.centeredLayoutWidget.maximumWidth;
    }
    get minimumHeight() {
      return Math.min(this.centeredLayoutWidget.minimumHeight, this.layoutService.getMaximumEditorDimensions(this.layoutService.getContainer(Ii(this.container))).height);
    }
    get maximumHeight() {
      return this.centeredLayoutWidget.maximumHeight;
    }
    get snap() {
      return this.layoutService.getPanelAlignment() === "center";
    }
    get onDidChange() {
      return It.any(this.centeredLayoutWidget.onDidChange, this.onDidSetGridWidget.event);
    }
    get gridSeparatorBorder() {
      return this.theme.getColor(wur) || this.theme.getColor(hc) || Ri.transparent;
    }
    updateStyles() {
      const e = al(this.container);
      e.style.backgroundColor = this.getColor(Fh) || "";
      const t = {
        separatorBorder: this.gridSeparatorBorder,
        background: this.theme.getColor(NXt) || Ri.transparent
      };
      this.gridWidget && this.gridWidget.style(t), this.centeredLayoutWidget && this.centeredLayoutWidget.styles(t);
    }
    createContentArea(e, t) {
      this.element = e, this.container = ze(".content"), this.windowId !== rn.vscodeWindowId && this.container.classList.add("auxiliary"), e.appendChild(this.container);
      const n = this._register(this.contextKeyService.createScoped(this.container));
      return this.scopedInstantiationService = this._register(this.instantiationService.createChild(new wy([Tn, n]))), this._willRestoreState = !t || t.restorePreviousState, this.doCreateGridControl(), this.centeredLayoutWidget = this._register(new $Ny(this.container, this.gridWidgetView, this.profileMemento[TSe.EDITOR_PART_CENTERED_VIEW_STORAGE_KEY], this._partOptions.centeredLayoutFixedWidth)), this._register(this.onDidChangeEditorPartOptions(i => this.centeredLayoutWidget.setFixedWidth(i.newPartOptions.centeredLayoutFixedWidth ?? !1))), this.setupDragAndDropSupport(e, this.container), this.handleContextKeys(n), this.whenReadyPromise.complete(), this._isReady = !0, Lm.settled(this.groups.map(i => i.whenRestored)).finally(() => {
        this.whenRestoredPromise.complete();
      }), this.container;
    }
    handleContextKeys(e) {
      H$e.bindTo(e).set(this.windowId !== rn.vscodeWindowId);
      const n = jYt.bindTo(e),
        i = $$e.bindTo(e),
        r = () => {
          this.count > 1 ? n.set(!0) : n.reset(), this.hasMaximizedGroup() ? i.set(!0) : i.reset();
        };
      r(), this._register(this.onDidAddGroup(() => r())), this._register(this.onDidRemoveGroup(() => r())), this._register(this.onDidChangeGroupMaximized(() => r()));
    }
    setupDragAndDropSupport(e, t) {
      this._register(this.createEditorDropTarget(t, Object.create(null)));
      const n = ze(".drop-block-overlay");
      e.appendChild(n), this._register(G_n(n, () => n.classList.remove("visible"))), this._register(tWe.INSTANCE.registerTarget(this.element, {
        onDragStart: l => {
          const u = l.dragAndDropData.getData();
          u.type === "composite" && u.id.startsWith("workbench.panel.aichat") || n.classList.add("visible");
        },
        onDragEnd: l => n.classList.remove("visible")
      }));
      let i, r, s, o;
      const a = l => {
          !this.layoutService.isVisible("workbench.parts.panel") && l === this.layoutService.getPanelPosition() ? this.layoutService.setPartHidden(!1, "workbench.parts.panel") : !this.layoutService.isVisible("workbench.parts.auxiliarybar") && !this.layoutService.isVisible("workbench.parts.unifiedsidebar") && l === (this.layoutService.getSideBarPosition() === 1 ? 0 : 1) && this.layoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
        },
        c = () => {
          i && (clearTimeout(i), i = void 0), r && (clearTimeout(r), r = void 0);
        };
      this._register(tWe.INSTANCE.registerTarget(n, {
        onDragOver: l => {
          const u = l.dragAndDropData.getData();
          if (u.type === "composite" && u.id.startsWith("workbench.panel.aichat")) return;
          Xc.stop(l.eventData, !0), l.eventData.dataTransfer && (l.eventData.dataTransfer.dropEffect = "none");
          const h = n.getBoundingClientRect();
          let p, g;
          const f = 100;
          l.eventData.clientX < h.left + f && (p = 0), l.eventData.clientX > h.right - f && (p = 1), l.eventData.clientY > h.bottom - f && (g = 2), l.eventData.clientY < h.top + f && (g = 3), i && p !== s && (clearTimeout(i), i = void 0), r && g !== o && (clearTimeout(r), r = void 0), !i && p !== void 0 && (s = p, i = setTimeout(() => a(p), 200)), !r && g !== void 0 && (o = g, r = setTimeout(() => a(g), 200));
        },
        onDragLeave: () => c(),
        onDragEnd: () => c(),
        onDrop: () => c()
      }));
    }
    centerLayout(e) {
      this.centeredLayoutWidget.activate(e);
    }
    isLayoutCentered() {
      return this.centeredLayoutWidget ? this.centeredLayoutWidget.isActive() : !1;
    }
    doCreateGridControl() {
      let e = !1;
      if (this._willRestoreState && (e = !this.doCreateGridControlWithPreviousState()), !this.gridWidget || e) {
        const t = this.doCreateGroupView();
        this.doSetGridWidget(new nKp(t, this)), this.doSetGroupActive(t);
      }
      this.updateContainer(), this.notifyGroupIndexChange();
    }
    doCreateGridControlWithPreviousState() {
      const e = this.loadState();
      if (e?.serializedGrid) try {
        this.mostRecentActiveGroups = e.mostRecentActiveGroups;
        const t = this.isChatOnlyEditorPart ? {
          preserveFocus: !0
        } : void 0;
        this.doCreateGridControlWithState(e.serializedGrid, e.activeGroup, void 0, t);
      } catch (t) {
        return Vr(new Error(`Error restoring editor grid widget: ${t} (with state: ${JSON.stringify(e)})`)), this.disposeGroups(), !1;
      }
      return !0;
    }
    doCreateGridControlWithState(e, t, n, i) {
      let r;
      n ? r = n.slice(0) : r = [];
      const s = [],
        o = nKp.createFromDeserializedGrid(e, {
          fromJSON: a => {
            let c;
            return r.length > 0 ? c = r.shift() : c = this.doCreateGroupView(a, i), s.push(c), c.id === t && this.doSetGroupActive(c), c;
          }
        }, this, {
          styles: {
            separatorBorder: this.gridSeparatorBorder
          }
        });
      this._activeGroup || this.doSetGroupActive(s[0]), this.mostRecentActiveGroups.some(a => !this.getGroup(a)) && (this.mostRecentActiveGroups = s.map(a => a.id)), this.doSetGridWidget(o);
    }
    doSetGridWidget(e) {
      let t = {};
      this.gridWidget && (t = this.gridWidget.boundarySashes, this.gridWidget.dispose()), this.gridWidget = e, this.gridWidget.boundarySashes = t, this.gridWidgetView.gridWidget = e, this._onDidChangeSizeConstraints.input = e.onDidChange, this._onDidScroll.input = e.onDidScroll, this.gridWidgetDisposables.clear(), this.gridWidgetDisposables.add(e.onDidChangeViewMaximized(n => this._onDidChangeGroupMaximized.fire(n))), this.onDidSetGridWidget.fire(void 0);
    }
    updateContainer() {
      al(this.container).classList.toggle("empty", this.isEmpty);
    }
    notifyGroupIndexChange() {
      this.getGroups(2).forEach((e, t) => e.notifyIndexChanged(t));
    }
    notifyGroupsLabelChange(e) {
      for (const t of this.groups) t.notifyLabelChanged(e);
    }
    get isEmpty() {
      return this.count === 1 && this._activeGroup.isEmpty;
    }
    setBoundarySashes(e) {
      this.gridWidget.boundarySashes = e, this.centeredLayoutWidget.boundarySashes = e;
    }
    layout(e, t, n, i) {
      this.top = n, this.left = i;
      const r = super.layoutContents(e, t).contentSize;
      this.doLayout(Pc.lift(r), n, i);
    }
    doLayout(e, t = this.top, n = this.left) {
      this._contentDimension = e, this.centeredLayoutWidget.layout(this._contentDimension.width, this._contentDimension.height, t, n), this._onDidLayout.fire(e);
    }
    saveState() {
      const e = TSe.EDITOR_PART_UI_STATE_STORAGE_KEY,
        t = TSe.EDITOR_PART_CENTERED_VIEW_STORAGE_KEY;
      if (this.gridWidget && (this.isEmpty ? delete this.workspaceMemento[e] : this.workspaceMemento[e] = this.createState()), this.centeredLayoutWidget) {
        const n = this.centeredLayoutWidget.state;
        this.centeredLayoutWidget.isDefault(n) ? delete this.profileMemento[t] : this.profileMemento[t] = n;
      }
      super.saveState();
    }
    loadState() {
      const e = TSe.EDITOR_PART_UI_STATE_STORAGE_KEY;
      return this.workspaceMemento[e];
    }
    createState() {
      return {
        serializedGrid: this.gridWidget.serialize(),
        activeGroup: this._activeGroup.id,
        mostRecentActiveGroups: this.mostRecentActiveGroups
      };
    }
    applyState(e, t) {
      return e === "empty" ? this.doApplyEmptyState() : this.doApplyState(e, t);
    }
    async doApplyState(e, t) {
      const n = await this.doPrepareApplyState();
      this._onDidAddGroup.pause(), this._onDidRemoveGroup.pause(), this.disposeGroups(), this.mostRecentActiveGroups = e.mostRecentActiveGroups;
      try {
        this.doApplyGridState(e.serializedGrid, e.activeGroup, void 0, t);
      } finally {
        this._onDidRemoveGroup.resume(), this._onDidAddGroup.resume();
      }
      await this.activeGroup.openEditors(n.flatMap(i => i.editors).filter(i => this.editorPartsView.groups.every(r => !r.contains(i))).map(i => ({
        editor: i,
        options: {
          pinned: !0,
          preserveFocus: !0,
          inactive: !0
        }
      })));
    }
    async doApplyEmptyState() {
      await this.doPrepareApplyState(), this.mergeAllGroups(this.activeGroup);
    }
    async doPrepareApplyState() {
      const e = this.getGroups(1);
      for (const t of e) await t.closeAllEditors({
        excludeConfirming: !0
      });
      return e;
    }
    doApplyGridState(e, t, n, i) {
      this.doCreateGridControlWithState(e, t, n, i), this.doLayout(this._contentDimension), this.updateContainer();
      for (const r of this.getGroups(2)) n?.includes(r) || this._onDidAddGroup.fire(r);
      this.notifyGroupIndexChange();
    }
    onDidChangeMementoState(e) {
      if (e.external && e.scope === 1) {
        this.reloadMemento(e.scope);
        const t = this.loadState();
        t && this.applyState(t);
      }
    }
    toJSON() {
      return {
        type: "workbench.parts.editor"
      };
    }
    disposeGroups() {
      for (const e of this.groups) e.dispose(), this._onDidRemoveGroup.fire(e);
      this.groupViews.clear(), this.mostRecentActiveGroups = [];
    }
    dispose() {
      this._onWillDispose.fire(), this.disposeGroups(), this.gridWidget?.dispose(), super.dispose();
    }
  };
TSe.EDITOR_PART_UI_STATE_STORAGE_KEY = "editorpart.state", TSe.EDITOR_PART_CENTERED_VIEW_STORAGE_KEY = "editorpart.centeredview", TSe = re([C(4, wt), C(5, Gr), C(6, qt), C(7, _n), C(8, Vc), C(9, ec), C(10, Tn)], TSe);
var pra = class extends TSe {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, "workbench.parts.editor", "", rn.vscodeWindowId, t, n, i, r, s, o, a);
  }
};
pra = re([C(1, wt), C(2, Gr), C(3, qt), C(4, _n), C(5, Vc), C(6, ec), C(7, Tn)], pra), $i(), Ul(), ep(), Nd(), M1(), I(), nt();
var men = vn("titleService"),
  tAt = class {
    constructor(e, t, n, i, r, s, o, a, c) {
      this.editorPartsView = e, this.instantiationService = t, this.auxiliaryWindowService = n, this.lifecycleService = i, this.configurationService = r, this.statusbarService = s, this.titleService = o, this.editorService = a, this.layoutService = c;
    }
    async create(e, t) {
      function n() {
        let w = 0;
        return v && (w += f.height), h && p && (w += h.height), w;
      }
      function i(w) {
        v ? Jg(f.container) : xp(f.container), w && o.layout();
      }
      function r(w) {
        h && (p ? Jg(h.container) : xp(h.container), w && o.layout());
      }
      const s = new We(),
        o = await vV(this.auxiliaryWindowService.open(t), s),
        a = o.window.document.body,
        c = () => {
          a.classList.contains("auxiliary-window") || a.classList.add("auxiliary-window");
        };
      c(), s.add(EU.observe(a, s, {
        attributes: !0,
        attributeFilter: ["class"]
      })(() => c()));
      const l = ze(".part.editor", {
        role: "main"
      });
      l.style.position = "relative", o.container.appendChild(l);
      const u = s.add(this.instantiationService.createInstance(yjn, o.window.vscodeWindowId, this.editorPartsView, t?.state, e));
      s.add(this.editorPartsView.registerPart(u)), u.create(l);
      let h,
        p = !1;
      if (rb && x7e(this.configurationService)) {
        h = s.add(this.titleService.createAuxiliaryTitlebarPart(o.container, u)), p = JSo(this.configurationService, o.window, void 0);
        const w = () => {
          const E = p;
          p = JSo(this.configurationService, o.window, void 0), E !== p && r(!0);
        };
        s.add(h.onDidChange(() => o.layout())), s.add(this.layoutService.onDidChangePartVisibility(() => w())), s.add(iue(E => {
          E === o.window.vscodeWindowId && w();
        })), r(!1);
      } else s.add(this.instantiationService.createInstance(ime, o.window, u));
      const f = s.add(this.statusbarService.createAuxiliaryStatusbarPart(o.container));
      let v = this.configurationService.getValue(tAt.STATUS_BAR_VISIBILITY) !== !1;
      s.add(this.configurationService.onDidChangeConfiguration(w => {
        w.affectsConfiguration(tAt.STATUS_BAR_VISIBILITY) && (v = this.configurationService.getValue(tAt.STATUS_BAR_VISIBILITY) !== !1, i(!0));
      })), i(!1);
      const b = s.add(It.once(u.onWillClose)(() => o.window.close()));
      s.add(It.once(o.onUnload)(() => {
        s.isDisposed || (b.dispose(), u.close(), s.dispose());
      })), s.add(It.once(this.lifecycleService.onDidShutdown)(() => s.dispose())), s.add(o.onBeforeUnload(w => {
        for (const E of u.groups) for (const x of E.editors) {
          const A = x.canMove(E.id, this.editorPartsView.mainPart.activeGroup.id);
          if (typeof A == "string") {
            E.openEditor(x), w.veto(A);
            break;
          }
        }
      })), s.add(o.onWillLayout(w => {
        const E = h?.height ?? 0;
        h?.layout(w.width, E, 0, 0);
        const x = w.height - n();
        u.layout(w.width, x, E, 0), f.layout(w.width, f.height, w.height - f.height, 0);
      })), o.layout();
      const y = s.add(this.instantiationService.createChild(new wy([CS, this.statusbarService.createScoped(f, s)], [hn, this.editorService.createScoped(u, s)])));
      return {
        part: u,
        instantiationService: y,
        disposables: s
      };
    }
  };
tAt.STATUS_BAR_VISIBILITY = "workbench.statusBar.visible", tAt = re([C(1, wt), C(2, den), C(3, Ed), C(4, qt), C(5, CS), C(6, men), C(7, hn), C(8, Vc)], tAt);
var yjn = class extends TSe {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    const h = yjn.COUNTER++;
    super(t, `workbench.parts.auxiliaryEditor.${h}`, i, e, r, s, o, a, c, l, u), this.state = n, this._onWillClose = this._register(new be()), this.onWillClose = this._onWillClose.event;
  }
  removeGroup(e, t) {
    const n = this.assertGroupView(e);
    this.count === 1 && this.activeGroup === n ? this.doRemoveLastGroup(t) : super.removeGroup(e, t);
  }
  doRemoveLastGroup(e) {
    const t = !e && this.shouldRestoreFocus(this.container),
      i = this.editorPartsView.getGroups(1)[1];
    i && (i.groupsView.activateGroup(i), t && i.focus()), this.doClose(!1);
  }
  loadState() {
    return this.state;
  }
  saveState() {}
  close() {
    return this.doClose(!0);
  }
  doClose(e) {
    let t = !0;
    return e && (t = this.mergeGroupsToMainPart()), this._onWillClose.fire(), t;
  }
  mergeGroupsToMainPart() {
    if (!this.groups.some(n => n.count > 0)) return !0;
    let e;
    for (const n of this.editorPartsView.mainPart.getGroups(1)) if (!n.isLocked) {
      e = n;
      break;
    }
    e || (e = this.editorPartsView.mainPart.addGroup(this.editorPartsView.mainPart.activeGroup, this.partOptions.openSideBySideDirection === "right" ? 3 : 1));
    const t = this.mergeAllGroups(e, {
      preserveExistingIndex: !0
    });
    return e.focus(), t;
  }
};
yjn.COUNTER = 1, yjn = re([C(4, wt), C(5, Gr), C(6, qt), C(7, _n), C(8, Vc), C(9, ec), C(10, Tn)], yjn), I(), Jt(), Ct(), we(), ro(), Sn(), dn(), nt(), Vn(), us(), Gc(), Ul(), ep();
var gen = class extends TSe {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(e, gen.ID, "Chat Editors", rn.vscodeWindowId, i, r, s, o, a, c, l), this.state = t, this.persistState = n, this._onWillClose = this._register(new be()), this.onWillClose = this._onWillClose.event;
  }
  get isChatOnlyEditorPart() {
    return !0;
  }
  create(e) {
    this._embeddedContainer = e, super.create(e);
  }
  getEmbeddedContainer() {
    return this._embeddedContainer;
  }
  layout(e, t, n, i) {
    super.layout(e, t, n, i);
  }
  removeGroup(e, t) {
    const n = this.assertGroupView(e);
    this.count === 1 && this.activeGroup === n || super.removeGroup(e, t);
  }
  loadState() {
    return this.state;
  }
  saveState() {
    if (!this.isReady) return;
    const e = this.count === 1 && this.activeGroup.isEmpty;
    this.persistState(e ? void 0 : this.createState());
  }
  close() {
    this._onWillClose.fire();
  }
};
gen.ID = "workbench.parts.embeddedAuxBarEditor", gen = re([C(3, wt), C(4, Gr), C(5, qt), C(6, _n), C(7, Vc), C(8, ec), C(9, Tn)], gen);