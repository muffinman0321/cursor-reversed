var Kwb = class tfy extends QUc {
    constructor(e, n, i) {
      super(e, i), this.editorPart = n;
    }
    static createFromDeserializedGrid(e, n, i, r = {}) {
      const s = Qzi.deserialize(e, n, r);
      return new tfy(s, i, r);
    }
  },
  LVE = class {
    constructor() {
      this.element = wi(".grid-view-container"), this._onDidChange = new hY(), this.onDidChange = this._onDidChange.event;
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
    set gridWidget(t) {
      this.element.innerText = "", t ? (this.element.appendChild(t.element), this._onDidChange.input = t.onDidChange) : this._onDidChange.input = sn.None, this._gridWidget = t;
    }
    layout(t, e, n, i) {
      this.gridWidget?.layout(t, e, n, i);
    }
    dispose() {
      this._onDidChange.dispose();
    }
  },
  Y3e = class extends DUn {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(e, {
        hasTitle: !1
      }, s, a, l), this.editorPartsView = t, this.groupsLabel = n, this.windowId = i, this.instantiationService = r, this.configurationService = o, this.hostService = c, this.contextKeyService = u, this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onDidLayout = this._register(new Ze()), this.onDidLayout = this._onDidLayout.event, this._onDidChangeActiveGroup = this._register(new Ze()), this.onDidChangeActiveGroup = this._onDidChangeActiveGroup.event, this._onDidChangeGroupIndex = this._register(new Ze()), this.onDidChangeGroupIndex = this._onDidChangeGroupIndex.event, this._onDidChangeGroupLabel = this._register(new Ze()), this.onDidChangeGroupLabel = this._onDidChangeGroupLabel.event, this._onDidChangeGroupLocked = this._register(new Ze()), this.onDidChangeGroupLocked = this._onDidChangeGroupLocked.event, this._onDidChangeGroupMaximized = this._register(new Ze()), this.onDidChangeGroupMaximized = this._onDidChangeGroupMaximized.event, this._onDidActivateGroup = this._register(new Ze()), this.onDidActivateGroup = this._onDidActivateGroup.event, this._onDidAddGroup = this._register(new Lse()), this.onDidAddGroup = this._onDidAddGroup.event, this._onDidRemoveGroup = this._register(new Lse()), this.onDidRemoveGroup = this._onDidRemoveGroup.event, this._onDidMoveGroup = this._register(new Ze()), this.onDidMoveGroup = this._onDidMoveGroup.event, this.onDidSetGridWidget = this._register(new Ze()), this._onDidChangeSizeConstraints = this._register(new hY()), this.onDidChangeSizeConstraints = sn.any(this.onDidSetGridWidget.event, this._onDidChangeSizeConstraints.event), this._onDidScroll = this._register(new hY()), this.onDidScroll = sn.any(this.onDidSetGridWidget.event, this._onDidScroll.event), this._onDidChangeEditorPartOptions = this._register(new Ze()), this.onDidChangeEditorPartOptions = this._onDidChangeEditorPartOptions.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this.workspaceMemento = this.getMemento(1, 0), this.profileMemento = this.getMemento(0, 1), this.groupViews = new Map(), this.mostRecentActiveGroups = [], this.gridWidgetDisposables = this._register(new Pt()), this.gridWidgetView = this._register(new LVE()), this.enforcedPartOptions = [], this.top = 0, this.left = 0, this.sideGroup = {
        openEditor: (d, h) => {
          const [p] = this.scopedInstantiationService.invokeFunction(f => dDi(f, {
            editor: d,
            options: h
          }, _2));
          return p.openEditor(d, h);
        }
      }, this._isReady = !1, this.whenReadyPromise = new df(), this.whenReady = this.whenReadyPromise.p, this.whenRestoredPromise = new df(), this.whenRestored = this.whenRestoredPromise.p, this._willRestoreState = !1, this.priority = U8t.High, this._partOptions = vVf(this.configurationService, this.themeService), this.registerListeners();
    }
    registerListeners() {
      this._register(this.configurationService.onDidChangeConfiguration(t => this.onConfigurationUpdated(t))), this._register(this.themeService.onDidFileIconThemeChange(() => this.handleChangedPartOptions())), this._register(this.onDidChangeMementoValue(1, this._store)(t => this.onDidChangeMementoState(t)));
    }
    onConfigurationUpdated(t) {
      Py0(t) && this.handleChangedPartOptions();
    }
    handleChangedPartOptions() {
      const t = this._partOptions,
        e = vVf(this.configurationService, this.themeService);
      for (const n of this.enforcedPartOptions) Object.assign(e, n);
      this._partOptions = e, this._onDidChangeEditorPartOptions.fire({
        oldPartOptions: t,
        newPartOptions: e
      });
    }
    get partOptions() {
      return this._partOptions;
    }
    enforcePartOptions(t) {
      return this.enforcedPartOptions.push(t), this.handleChangedPartOptions(), On(() => {
        this.enforcedPartOptions.splice(this.enforcedPartOptions.indexOf(t), 1), this.handleChangedPartOptions();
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
      return this.gridWidget && this.gridWidget.orientation === D_.VERTICAL ? 1 : 0;
    }
    get isReady() {
      return this._isReady;
    }
    get hasRestorableState() {
      return !!this.workspaceMemento[Y3e.EDITOR_PART_UI_STATE_STORAGE_KEY];
    }
    get willRestoreState() {
      return this._willRestoreState;
    }
    getGroups(t = 0) {
      switch (t) {
        case 0:
          return this.groups;
        case 1:
          {
            const e = xm(this.mostRecentActiveGroups.map(n => this.getGroup(n)));
            return Tk([...e, ...this.groups]);
          }
        case 2:
          {
            const e = [];
            return this.gridWidget && this.fillGridNodes(e, this.gridWidget.getViews()), e;
          }
      }
    }
    fillGridNodes(t, e) {
      psn(e) ? e.children.forEach(n => this.fillGridNodes(t, n)) : t.push(e.view);
    }
    hasGroup(t) {
      return this.groupViews.has(t);
    }
    getGroup(t) {
      return this.groupViews.get(t);
    }
    findGroup(t, e = this.activeGroup, n) {
      if (typeof t.direction == "number") return this.doFindGroupByDirection(t.direction, e, n);
      if (typeof t.location == "number") return this.doFindGroupByLocation(t.location, e, n);
      throw new Error("invalid arguments");
    }
    doFindGroupByDirection(t, e, n) {
      const i = this.assertGroupView(e);
      let r = this.gridWidget.getNeighborViews(i, this.toGridViewDirection(t), n);
      return r.sort((s, o) => this.mostRecentActiveGroups.indexOf(s.id) - this.mostRecentActiveGroups.indexOf(o.id)), r[0];
    }
    doFindGroupByLocation(t, e, n) {
      const i = this.assertGroupView(e),
        r = this.getGroups(2),
        s = r.indexOf(i);
      switch (t) {
        case 0:
          return r[0];
        case 1:
          return r[r.length - 1];
        case 2:
          {
            let o = r[s + 1];
            return !o && n && (o = this.doFindGroupByLocation(0, e, void 0)), o;
          }
        case 3:
          {
            let o = r[s - 1];
            return !o && n && (o = this.doFindGroupByLocation(1, e, void 0)), o;
          }
      }
    }
    activateGroup(t, e) {
      const n = this.assertGroupView(t);
      return this.doSetGroupActive(n), e || this.hostService.moveTop(Qr(this.element)), n;
    }
    restoreGroup(t) {
      const e = this.assertGroupView(t);
      return this.doRestoreGroup(e), e;
    }
    getSize(t) {
      const e = this.assertGroupView(t);
      return this.gridWidget.getViewSize(e);
    }
    setSize(t, e) {
      const n = this.assertGroupView(t);
      this.gridWidget.resizeView(n, e);
    }
    arrangeGroups(t, e = this.activeGroup) {
      if (this.count < 2 || !this.gridWidget) return;
      const n = this.assertGroupView(e);
      switch (t) {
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
    toggleMaximizeGroup(t = this.activeGroup) {
      this.hasMaximizedGroup() ? this.unmaximizeGroup() : this.arrangeGroups(0, t);
    }
    toggleExpandGroup(t = this.activeGroup) {
      this.isGroupExpanded(this.activeGroup) ? this.arrangeGroups(2) : this.arrangeGroups(1, t);
    }
    unmaximizeGroup() {
      this.gridWidget.exitMaximizedView(), this._activeGroup.focus();
    }
    hasMaximizedGroup() {
      return this.gridWidget.hasMaximizedView();
    }
    isGroupMaximized(t) {
      return this.gridWidget.isViewMaximized(t);
    }
    isGroupExpanded(t) {
      return this.gridWidget.isViewExpanded(t);
    }
    setGroupOrientation(t) {
      if (!this.gridWidget) return;
      const e = t === 0 ? D_.HORIZONTAL : D_.VERTICAL;
      this.gridWidget.orientation !== e && (this.gridWidget.orientation = e);
    }
    applyLayout(t) {
      const e = this.shouldRestoreFocus(this.container);
      let n = 0;
      function i(a) {
        for (const l of a) Array.isArray(l.groups) ? i(l.groups) : n++;
      }
      i(t.groups);
      let r = this.getGroups(2);
      if (n < r.length) {
        const a = r[n - 1];
        r.forEach((l, c) => {
          c >= n && this.mergeGroup(l, a);
        }), r = this.getGroups(2);
      }
      const s = this.activeGroup,
        o = tkb({
          orientation: this.toGridViewOrientation(t.orientation, this.isTwoDimensionalGrid() ? this.gridWidget.orientation : oQe(this.gridWidget.orientation)),
          groups: t.groups
        });
      this.doApplyGridState(o, s.id, r), e && this._activeGroup.focus();
    }
    getLayout() {
      const t = this.gridWidget.serialize(),
        e = t.orientation === D_.HORIZONTAL ? 0 : 1,
        n = this.serializedNodeToGroupLayoutArgument(t.root);
      return {
        orientation: e,
        groups: n.groups
      };
    }
    serializedNodeToGroupLayoutArgument(t) {
      return t.type === "branch" ? {
        size: t.size,
        groups: t.data.map(e => this.serializedNodeToGroupLayoutArgument(e))
      } : {
        size: t.size
      };
    }
    shouldRestoreFocus(t) {
      return t ? Y0() === t.ownerDocument.body ? !0 : ooe(t) : !1;
    }
    isTwoDimensionalGrid() {
      const t = this.gridWidget.getViews();
      return psn(t) ? t.children.some(e => psn(e)) : !1;
    }
    addGroup(t, e, n) {
      const i = this.assertGroupView(t);
      let r;
      if (i.groupsView === this) {
        const s = this.shouldRestoreFocus(i.element),
          o = this.groupViews.size > 1 && this.isGroupExpanded(i);
        if (r = this.doCreateGroupView(n), this.gridWidget.addView(r, this.getSplitSizingStyle(), i, this.toGridViewDirection(e)), this.updateContainer(), this._onDidAddGroup.fire(r), this.notifyGroupIndexChange(), this.groups.length === 2) {
          for (const a of this.groups) if (this.groupOnlyContainsComposerEditors(a)) {
            const l = this.getSize(a);
            l.width > oEn && this.setSize(a, {
              width: oEn,
              height: l.height
            });
          }
        }
        o && this.arrangeGroups(1, r), s && i.focus();
      } else r = i.groupsView.addGroup(i, e, n);
      return r;
    }
    getSplitSizingStyle() {
      switch (this._partOptions.splitSizing) {
        case "distribute":
          return H3e.Distribute;
        case "split":
          return H3e.Split;
        default:
          return H3e.Auto;
      }
    }
    doCreateGroupView(t, e) {
      let n;
      t instanceof K3e ? n = K3e.createCopy(t, this.editorPartsView, this, this.groupsLabel, this.count, this.scopedInstantiationService, e) : Qzs(t) ? n = K3e.createFromSerialized(t, this.editorPartsView, this, this.groupsLabel, this.count, this.scopedInstantiationService, e) : n = K3e.createNew(this.editorPartsView, this, this.groupsLabel, this.count, this.scopedInstantiationService, e), this.groupViews.set(n.id, n);
      const i = new Pt();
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
      })), sn.once(n.onWillDispose)(() => {
        Bc(i), this.groupViews.delete(n.id), this.doUpdateMostRecentActive(n);
      }), n;
    }
    doSetGroupActive(t) {
      if (this._activeGroup !== t) {
        const e = this._activeGroup;
        this._activeGroup = t, this.doUpdateMostRecentActive(t, !0), e && !e.disposed && e.setActive(!1), t.setActive(!0), this.doRestoreGroup(t), this._onDidChangeActiveGroup.fire(t);
      }
      this._onDidActivateGroup.fire(t);
    }
    groupOnlyContainsComposerEditors(t) {
      return t.editors.length > 0 && t.editors.every(e => MTe(e.typeId));
    }
    get isChatOnlyEditorPart() {
      return !1;
    }
    doRestoreGroup(t) {
      if (this.gridWidget) try {
        this.hasMaximizedGroup() && !this.isGroupMaximized(t) && this.unmaximizeGroup();
        const e = t.activeEditor;
        if (!(e && MTe(e.typeId))) {
          const i = this.gridWidget.getViewSize(t);
          (i.width === t.minimumWidth || i.height === t.minimumHeight) && this.arrangeGroups(1, t);
        }
      } catch {}
    }
    doUpdateMostRecentActive(t, e) {
      const n = this.mostRecentActiveGroups.indexOf(t.id);
      n !== -1 && this.mostRecentActiveGroups.splice(n, 1), e && this.mostRecentActiveGroups.unshift(t.id);
    }
    toGridViewDirection(t) {
      switch (t) {
        case 0:
          return u3.Up;
        case 1:
          return u3.Down;
        case 2:
          return u3.Left;
        case 3:
          return u3.Right;
      }
    }
    toGridViewOrientation(t, e) {
      return typeof t == "number" ? t === 0 ? D_.HORIZONTAL : D_.VERTICAL : e;
    }
    removeGroup(t, e) {
      const n = this.assertGroupView(t);
      this.count !== 1 && (n.isEmpty ? this.doRemoveEmptyGroup(n, e) : this.doRemoveGroupWithEditors(n));
    }
    doRemoveGroupWithEditors(t) {
      const e = this.getGroups(1);
      let n;
      this._activeGroup === t ? n = e[1] : n = e[0], this.mergeGroup(t, n);
    }
    doRemoveEmptyGroup(t, e) {
      const n = !e && this.shouldRestoreFocus(this.container);
      if (this._activeGroup === t) {
        const a = this.getGroups(1)[1];
        this.doSetGroupActive(a);
      }
      const i = this.getGroups(2),
        r = i.indexOf(t);
      let s = this.getSplitSizingStyle();
      if (r >= 0 && i.length > 2) {
        const o = r > 0 ? i[r - 1] : null,
          a = r < i.length - 1 ? i[r + 1] : null;
        if (o && this.groupOnlyContainsComposerEditors(o) && a) {
          const l = this.getSize(o);
          this.gridWidget.removeView(t, s), t.dispose(), this.setSize(o, l);
        } else this.gridWidget.removeView(t, s), t.dispose();
      } else this.gridWidget.removeView(t, s), t.dispose();
      n && this._activeGroup.focus(), this.notifyGroupIndexChange(), this.updateContainer(), this._onDidRemoveGroup.fire(t);
    }
    moveGroup(t, e, n) {
      const i = this.assertGroupView(t),
        r = this.assertGroupView(e);
      if (i.id === r.id) throw new Error("Cannot move group into its own");
      const s = this.shouldRestoreFocus(i.element);
      let o;
      return i.groupsView === r.groupsView ? (this.gridWidget.moveView(i, this.getSplitSizingStyle(), r, this.toGridViewDirection(n)), o = i) : (o = r.groupsView.addGroup(r, n, i), i.closeAllEditors(), this.removeGroup(i, s)), s && o.focus(), this._onDidMoveGroup.fire(o), this.notifyGroupIndexChange(), o;
    }
    copyGroup(t, e, n) {
      const i = this.assertGroupView(t),
        r = this.assertGroupView(e),
        s = this.shouldRestoreFocus(i.element),
        o = this.addGroup(r, n, i);
      return s && o.focus(), o;
    }
    mergeGroup(t, e, n) {
      const i = this.assertGroupView(t),
        r = this.assertGroupView(e),
        s = [];
      let o = n && typeof n.index == "number" ? n.index : r.count;
      for (const l of i.editors) {
        const c = !i.isActive(l) || this._activeGroup !== i;
        let u;
        r.contains(l) && (r.isSticky(l) || n?.preserveExistingIndex) || (u = o, o++), s.push({
          editor: l,
          options: {
            index: u,
            inactive: c,
            preserveFocus: c
          }
        });
      }
      let a = !0;
      return n?.mode === 0 ? i.copyEditors(s, r) : a = i.moveEditors(s, r), i.isEmpty && !i.disposed && this.removeGroup(i, !0), a;
    }
    mergeAllGroups(t, e) {
      const n = this.assertGroupView(t);
      let i = !0;
      for (const r of this.getGroups(1)) {
        if (r === n) continue;
        this.mergeGroup(r, n, e) || (i = !1);
      }
      return i;
    }
    assertGroupView(t) {
      let e;
      if (typeof t == "number" ? e = this.editorPartsView.getGroup(t) : e = t, !e) throw new Error("Invalid editor group provided!");
      return e;
    }
    createEditorDropTarget(t, e) {
      return Gv(Vc(t)), this.scopedInstantiationService.createInstance(Qjc, t, e);
    }
    get minimumWidth() {
      return Math.min(this.centeredLayoutWidget.minimumWidth, this.layoutService.getMaximumEditorDimensions(this.layoutService.getContainer(Qr(this.container))).width);
    }
    get maximumWidth() {
      return this.centeredLayoutWidget.maximumWidth;
    }
    get minimumHeight() {
      return Math.min(this.centeredLayoutWidget.minimumHeight, this.layoutService.getMaximumEditorDimensions(this.layoutService.getContainer(Qr(this.container))).height);
    }
    get maximumHeight() {
      return this.centeredLayoutWidget.maximumHeight;
    }
    get snap() {
      return this.layoutService.getPanelAlignment() === "center";
    }
    get onDidChange() {
      return sn.any(this.centeredLayoutWidget.onDidChange, this.onDidSetGridWidget.event);
    }
    get gridSeparatorBorder() {
      return this.theme.getColor(bbs) || this.theme.getColor(Id) || hs.transparent;
    }
    updateStyles() {
      const t = Pd(this.container);
      t.style.backgroundColor = this.getColor(Jk) || "";
      const e = {
        separatorBorder: this.gridSeparatorBorder,
        background: this.theme.getColor(_bs) || hs.transparent
      };
      this.gridWidget && this.gridWidget.style(e), this.centeredLayoutWidget && this.centeredLayoutWidget.styles(e);
    }
    createContentArea(t, e) {
      this.element = t, this.container = wi(".content"), this.windowId !== Ut.vscodeWindowId && this.container.classList.add("auxiliary"), t.appendChild(this.container);
      const n = this._register(this.contextKeyService.createScoped(this.container));
      return this.scopedInstantiationService = this._register(this.instantiationService.createChild(new EW([Dr, n]))), this._willRestoreState = !e || e.restorePreviousState, this.doCreateGridControl(), this.centeredLayoutWidget = this._register(new VzE(this.container, this.gridWidgetView, this.profileMemento[Y3e.EDITOR_PART_CENTERED_VIEW_STORAGE_KEY], this._partOptions.centeredLayoutFixedWidth)), this._register(this.onDidChangeEditorPartOptions(i => this.centeredLayoutWidget.setFixedWidth(i.newPartOptions.centeredLayoutFixedWidth ?? !1))), this.setupDragAndDropSupport(t, this.container), this.handleContextKeys(n), this.whenReadyPromise.complete(), this._isReady = !0, x_.settled(this.groups.map(i => i.whenRestored)).finally(() => {
        this.whenRestoredPromise.complete();
      }), this.container;
    }
    handleContextKeys(t) {
      zlt.bindTo(t).set(this.windowId !== Ut.vscodeWindowId);
      const n = XPn.bindTo(t),
        i = qlt.bindTo(t),
        r = () => {
          this.count > 1 ? n.set(!0) : n.reset(), this.hasMaximizedGroup() ? i.set(!0) : i.reset();
        };
      r(), this._register(this.onDidAddGroup(() => r())), this._register(this.onDidRemoveGroup(() => r())), this._register(this.onDidChangeGroupMaximized(() => r()));
    }
    setupDragAndDropSupport(t, e) {
      this._register(this.createEditorDropTarget(e, Object.create(null)));
      const n = wi(".drop-block-overlay");
      t.appendChild(n), this._register(AIr(n, () => n.classList.remove("visible"))), this._register(EVe.INSTANCE.registerTarget(this.element, {
        onDragStart: c => {
          const u = c.dragAndDropData.getData();
          u.type === "composite" && u.id.startsWith("workbench.panel.aichat") || n.classList.add("visible");
        },
        onDragEnd: c => n.classList.remove("visible")
      }));
      let i, r, s, o;
      const a = c => {
          !this.layoutService.isVisible("workbench.parts.panel") && c === this.layoutService.getPanelPosition() ? this.layoutService.setPartHidden(!1, "workbench.parts.panel") : !this.layoutService.isVisible("workbench.parts.auxiliarybar") && !this.layoutService.isVisible("workbench.parts.unifiedsidebar") && c === (this.layoutService.getSideBarPosition() === 1 ? 0 : 1) && this.layoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
        },
        l = () => {
          i && (clearTimeout(i), i = void 0), r && (clearTimeout(r), r = void 0);
        };
      this._register(EVe.INSTANCE.registerTarget(n, {
        onDragOver: c => {
          const u = c.dragAndDropData.getData();
          if (u.type === "composite" && u.id.startsWith("workbench.panel.aichat")) return;
          Md.stop(c.eventData, !0), c.eventData.dataTransfer && (c.eventData.dataTransfer.dropEffect = "none");
          const d = n.getBoundingClientRect();
          let h, p;
          const f = 100;
          c.eventData.clientX < d.left + f && (h = 0), c.eventData.clientX > d.right - f && (h = 1), c.eventData.clientY > d.bottom - f && (p = 2), c.eventData.clientY < d.top + f && (p = 3), i && h !== s && (clearTimeout(i), i = void 0), r && p !== o && (clearTimeout(r), r = void 0), !i && h !== void 0 && (s = h, i = setTimeout(() => a(h), 200)), !r && p !== void 0 && (o = p, r = setTimeout(() => a(p), 200));
        },
        onDragLeave: () => l(),
        onDragEnd: () => l(),
        onDrop: () => l()
      }));
    }
    centerLayout(t) {
      this.centeredLayoutWidget.activate(t);
    }
    isLayoutCentered() {
      return this.centeredLayoutWidget ? this.centeredLayoutWidget.isActive() : !1;
    }
    doCreateGridControl() {
      let t = !1;
      if (this._willRestoreState && (t = !this.doCreateGridControlWithPreviousState()), !this.gridWidget || t) {
        const e = this.doCreateGroupView();
        this.doSetGridWidget(new Kwb(e, this)), this.doSetGroupActive(e);
      }
      this.updateContainer(), this.notifyGroupIndexChange();
    }
    doCreateGridControlWithPreviousState() {
      const t = this.loadState();
      if (t?.serializedGrid) try {
        this.mostRecentActiveGroups = t.mostRecentActiveGroups;
        const e = this.isChatOnlyEditorPart ? {
          preserveFocus: !0
        } : void 0;
        this.doCreateGridControlWithState(t.serializedGrid, t.activeGroup, void 0, e);
      } catch (e) {
        return Sr(new Error(`Error restoring editor grid widget: ${e} (with state: ${JSON.stringify(t)})`)), this.disposeGroups(), !1;
      }
      return !0;
    }
    doCreateGridControlWithState(t, e, n, i) {
      let r;
      n ? r = n.slice(0) : r = [];
      const s = [],
        o = Kwb.createFromDeserializedGrid(t, {
          fromJSON: a => {
            let l;
            return r.length > 0 ? l = r.shift() : l = this.doCreateGroupView(a, i), s.push(l), l.id === e && this.doSetGroupActive(l), l;
          }
        }, this, {
          styles: {
            separatorBorder: this.gridSeparatorBorder
          }
        });
      this._activeGroup || this.doSetGroupActive(s[0]), this.mostRecentActiveGroups.some(a => !this.getGroup(a)) && (this.mostRecentActiveGroups = s.map(a => a.id)), this.doSetGridWidget(o);
    }
    doSetGridWidget(t) {
      let e = {};
      this.gridWidget && (e = this.gridWidget.boundarySashes, this.gridWidget.dispose()), this.gridWidget = t, this.gridWidget.boundarySashes = e, this.gridWidgetView.gridWidget = t, this._onDidChangeSizeConstraints.input = t.onDidChange, this._onDidScroll.input = t.onDidScroll, this.gridWidgetDisposables.clear(), this.gridWidgetDisposables.add(t.onDidChangeViewMaximized(n => this._onDidChangeGroupMaximized.fire(n))), this.onDidSetGridWidget.fire(void 0);
    }
    updateContainer() {
      Pd(this.container).classList.toggle("empty", this.isEmpty);
    }
    notifyGroupIndexChange() {
      this.getGroups(2).forEach((t, e) => t.notifyIndexChanged(e));
    }
    notifyGroupsLabelChange(t) {
      for (const e of this.groups) e.notifyLabelChanged(t);
    }
    get isEmpty() {
      return this.count === 1 && this._activeGroup.isEmpty;
    }
    setBoundarySashes(t) {
      this.gridWidget.boundarySashes = t, this.centeredLayoutWidget.boundarySashes = t;
    }
    layout(t, e, n, i) {
      this.top = n, this.left = i;
      const r = super.layoutContents(t, e).contentSize;
      this.doLayout(ed.lift(r), n, i);
    }
    doLayout(t, e = this.top, n = this.left) {
      this._contentDimension = t, this.centeredLayoutWidget.layout(this._contentDimension.width, this._contentDimension.height, e, n), this._onDidLayout.fire(t);
    }
    saveState() {
      const t = Y3e.EDITOR_PART_UI_STATE_STORAGE_KEY,
        e = Y3e.EDITOR_PART_CENTERED_VIEW_STORAGE_KEY;
      if (this.gridWidget && (this.isEmpty ? delete this.workspaceMemento[t] : this.workspaceMemento[t] = this.createState()), this.centeredLayoutWidget) {
        const n = this.centeredLayoutWidget.state;
        this.centeredLayoutWidget.isDefault(n) ? delete this.profileMemento[e] : this.profileMemento[e] = n;
      }
      super.saveState();
    }
    loadState() {
      const t = Y3e.EDITOR_PART_UI_STATE_STORAGE_KEY;
      return this.workspaceMemento[t];
    }
    createState() {
      return {
        serializedGrid: this.gridWidget.serialize(),
        activeGroup: this._activeGroup.id,
        mostRecentActiveGroups: this.mostRecentActiveGroups
      };
    }
    applyState(t, e) {
      return t === "empty" ? this.doApplyEmptyState() : this.doApplyState(t, e);
    }
    async doApplyState(t, e) {
      const n = await this.doPrepareApplyState();
      this._onDidAddGroup.pause(), this._onDidRemoveGroup.pause(), this.disposeGroups(), this.mostRecentActiveGroups = t.mostRecentActiveGroups;
      try {
        this.doApplyGridState(t.serializedGrid, t.activeGroup, void 0, e);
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
      const t = this.getGroups(1);
      for (const e of t) await e.closeAllEditors({
        excludeConfirming: !0
      });
      return t;
    }
    doApplyGridState(t, e, n, i) {
      this.doCreateGridControlWithState(t, e, n, i), this.doLayout(this._contentDimension), this.updateContainer();
      for (const r of this.getGroups(2)) n?.includes(r) || this._onDidAddGroup.fire(r);
      this.notifyGroupIndexChange();
    }
    onDidChangeMementoState(t) {
      if (t.external && t.scope === 1) {
        this.reloadMemento(t.scope);
        const e = this.loadState();
        e && this.applyState(e);
      }
    }
    toJSON() {
      return {
        type: "workbench.parts.editor"
      };
    }
    disposeGroups() {
      for (const t of this.groups) t.dispose(), this._onDidRemoveGroup.fire(t);
      this.groupViews.clear(), this.mostRecentActiveGroups = [];
    }
    dispose() {
      this._onWillDispose.fire(), this.disposeGroups(), this.gridWidget?.dispose(), super.dispose();
    }
  };
Y3e.EDITOR_PART_UI_STATE_STORAGE_KEY = "editorpart.state", Y3e.EDITOR_PART_CENTERED_VIEW_STORAGE_KEY = "editorpart.centeredview", Y3e = Ae([F(4, _n), F(5, Ul), F(6, fi), F(7, yi), F(8, Td), F(9, Ec), F(10, Dr)], Y3e);
var y$c = class extends Y3e {
  constructor(t, e, n, i, r, s, o, a) {
    super(t, "workbench.parts.editor", "", Ut.vscodeWindowId, e, n, i, r, s, o, a);
  }
};
y$c = Ae([F(1, _n), F(2, Ul), F(3, fi), F(4, yi), F(5, Td), F(6, Ec), F(7, Dr)], y$c), $o(), bd(), Iv(), jp(), fL(), E(), kt();
var BUn = Qn("titleService"),
  Ssn = class {
    constructor(t, e, n, i, r, s, o, a, l) {
      this.editorPartsView = t, this.instantiationService = e, this.auxiliaryWindowService = n, this.lifecycleService = i, this.configurationService = r, this.statusbarService = s, this.titleService = o, this.editorService = a, this.layoutService = l;
    }
    async create(t, e) {
      function n() {
        let y = 0;
        return g && (y += f.height), d && h && (y += d.height), y;
      }
      function i(y) {
        g ? bw(f.container) : P1(f.container), y && o.layout();
      }
      function r(y) {
        d && (h ? bw(d.container) : P1(d.container), y && o.layout());
      }
      const s = new Pt(),
        o = await sve(this.auxiliaryWindowService.open(e), s),
        a = o.window.document.body,
        l = () => {
          a.classList.contains("auxiliary-window") || a.classList.add("auxiliary-window");
        };
      l(), s.add(aoe.observe(a, s, {
        attributes: !0,
        attributeFilter: ["class"]
      })(() => l()));
      const c = wi(".part.editor", {
        role: "main"
      });
      c.style.position = "relative", o.container.appendChild(c);
      const u = s.add(this.instantiationService.createInstance(_Vi, o.window.vscodeWindowId, this.editorPartsView, e?.state, t));
      s.add(this.editorPartsView.registerPart(u)), u.create(c);
      let d,
        h = !1;
      if (vw && kat(this.configurationService)) {
        d = s.add(this.titleService.createAuxiliaryTitlebarPart(o.container, u)), h = Vil(this.configurationService, o.window, void 0);
        const y = () => {
          const S = h;
          h = Vil(this.configurationService, o.window, void 0), S !== h && r(!0);
        };
        s.add(d.onDidChange(() => o.layout())), s.add(this.layoutService.onDidChangePartVisibility(() => y())), s.add(Zde(S => {
          S === o.window.vscodeWindowId && y();
        })), r(!1);
      } else s.add(this.instantiationService.createInstance(nIe, o.window, u));
      const f = s.add(this.statusbarService.createAuxiliaryStatusbarPart(o.container));
      let g = this.configurationService.getValue(Ssn.STATUS_BAR_VISIBILITY) !== !1;
      s.add(this.configurationService.onDidChangeConfiguration(y => {
        y.affectsConfiguration(Ssn.STATUS_BAR_VISIBILITY) && (g = this.configurationService.getValue(Ssn.STATUS_BAR_VISIBILITY) !== !1, i(!0));
      })), i(!1);
      const _ = s.add(sn.once(u.onWillClose)(() => o.window.close()));
      s.add(sn.once(o.onUnload)(() => {
        s.isDisposed || (_.dispose(), u.close(), s.dispose());
      })), s.add(sn.once(this.lifecycleService.onDidShutdown)(() => s.dispose())), s.add(o.onBeforeUnload(y => {
        for (const S of u.groups) for (const k of S.editors) {
          const w = k.canMove(S.id, this.editorPartsView.mainPart.activeGroup.id);
          if (typeof w == "string") {
            S.openEditor(k), y.veto(w);
            break;
          }
        }
      })), s.add(o.onWillLayout(y => {
        const S = d?.height ?? 0;
        d?.layout(y.width, S, 0, 0);
        const k = y.height - n();
        u.layout(y.width, k, S, 0), f.layout(y.width, f.height, y.height - f.height, 0);
      })), o.layout();
      const b = s.add(this.instantiationService.createChild(new EW([zD, this.statusbarService.createScoped(f, s)], [mr, this.editorService.createScoped(u, s)])));
      return {
        part: u,
        instantiationService: b,
        disposables: s
      };
    }
  };
Ssn.STATUS_BAR_VISIBILITY = "workbench.statusBar.visible", Ssn = Ae([F(1, _n), F(2, N3t), F(3, Cp), F(4, fi), F(5, zD), F(6, BUn), F(7, mr), F(8, Td)], Ssn);
var _Vi = class extends Y3e {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    const d = _Vi.COUNTER++;
    super(e, `workbench.parts.auxiliaryEditor.${d}`, i, t, r, s, o, a, l, c, u), this.state = n, this._onWillClose = this._register(new Ze()), this.onWillClose = this._onWillClose.event;
  }
  removeGroup(t, e) {
    const n = this.assertGroupView(t);
    this.count === 1 && this.activeGroup === n ? this.doRemoveLastGroup(e) : super.removeGroup(t, e);
  }
  doRemoveLastGroup(t) {
    const e = !t && this.shouldRestoreFocus(this.container),
      i = this.editorPartsView.getGroups(1)[1];
    i && (i.groupsView.activateGroup(i), e && i.focus()), this.doClose(!1);
  }
  loadState() {
    return this.state;
  }
  saveState() {}
  close() {
    return this.doClose(!0);
  }
  doClose(t) {
    let e = !0;
    return t && (e = this.mergeGroupsToMainPart()), this._onWillClose.fire(), e;
  }
  mergeGroupsToMainPart() {
    if (!this.groups.some(n => n.count > 0)) return !0;
    let t;
    for (const n of this.editorPartsView.mainPart.getGroups(1)) if (!n.isLocked) {
      t = n;
      break;
    }
    t || (t = this.editorPartsView.mainPart.addGroup(this.editorPartsView.mainPart.activeGroup, this.partOptions.openSideBySideDirection === "right" ? 3 : 1));
    const e = this.mergeAllGroups(t, {
      preserveExistingIndex: !0
    });
    return t.focus(), e;
  }
};
_Vi.COUNTER = 1, _Vi = Ae([F(4, _n), F(5, Ul), F(6, fi), F(7, yi), F(8, Td), F(9, Ec), F(10, Dr)], _Vi), E(), qn(), qt(), Ve(), Ns(), ur(), Vi(), kt(), er(), jl(), Nd(), bd(), Iv();
var UUn = class extends Y3e {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(t, UUn.ID, "Chat Editors", Ut.vscodeWindowId, i, r, s, o, a, l, c), this.state = e, this.persistState = n, this._onWillClose = this._register(new Ze()), this.onWillClose = this._onWillClose.event;
  }
  get isChatOnlyEditorPart() {
    return !0;
  }
  create(t) {
    this._embeddedContainer = t, super.create(t);
  }
  getEmbeddedContainer() {
    return this._embeddedContainer;
  }
  layout(t, e, n, i) {
    super.layout(t, e, n, i);
  }
  removeGroup(t, e) {
    const n = this.assertGroupView(t);
    this.count === 1 && this.activeGroup === n || super.removeGroup(t, e);
  }
  loadState() {
    return this.state;
  }
  saveState() {
    if (!this.isReady) return;
    const t = this.count === 1 && this.activeGroup.isEmpty;
    this.persistState(t ? void 0 : this.createState());
  }
  close() {
    this._onWillClose.fire();
  }
};
UUn.ID = "workbench.parts.embeddedAuxBarEditor", UUn = Ae([F(3, _n), F(4, Ul), F(5, fi), F(6, yi), F(7, Td), F(8, Ec), F(9, Dr)], UUn);