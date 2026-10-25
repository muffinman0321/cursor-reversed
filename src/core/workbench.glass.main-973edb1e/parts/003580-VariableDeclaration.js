var ySI = class extends at {
    constructor(t, e) {
      super(), this._container = t, this.orientation = e, this._splitViewDisposables = this._register(new Pt()), this._children = [], this._terminalToPane = new Map(), this._onDidChange = sn.None, this._width = this._container.offsetWidth, this._height = this._container.offsetHeight, this._createSplitView(), this._splitView.layout(this.orientation === D_.HORIZONTAL ? this._width : this._height);
    }
    get onDidChange() {
      return this._onDidChange;
    }
    _createSplitView() {
      this._splitViewDisposables.clear(), this._splitView = new kRe(this._container, {
        orientation: this.orientation
      }), this._splitViewDisposables.add(this._splitView), this._splitViewDisposables.add(this._splitView.onDidSashReset(() => this._splitView.distributeViewSizes()));
    }
    split(t, e) {
      this._addChild(t, e);
    }
    resizePane(t, e, n) {
      if (this._children.length <= 1) return;
      const i = [];
      for (let o = 0; o < this._splitView.length; o++) i.push(this._splitView.getViewSize(o));
      const r = t !== this._children.length - 1,
        s = r ? t + 1 : t - 1;
      (r && e === 0 || !r && e === 1 || r && e === 2 || !r && e === 3) && (n *= -1), i[t] + n < 80 ? n = 80 - i[t] : i[s] - n < 80 && (n = i[s] - 80), i[t] += n, i[s] -= n;
      for (let o = 0; o < this._splitView.length - 1; o++) this._splitView.resizeView(o, i[o]);
    }
    resizePanes(t) {
      if (this._children.length <= 1) return;
      t[t.length - 1] += 1 - t.reduce((n, i) => n + i, 0);
      let e = 0;
      for (let n = 0; n < this._splitView.length; n++) e += this._splitView.getViewSize(n);
      for (let n = 0; n < this._splitView.length; n++) this._splitView.resizeView(n, e * t[n]);
    }
    getPaneSize(t) {
      const e = this._terminalToPane.get(t);
      if (!e) return 0;
      const n = this._children.indexOf(e);
      return this._splitView.getViewSize(n);
    }
    _addChild(t, e) {
      const n = new SSI(t, this.orientation === D_.HORIZONTAL ? this._height : this._width);
      n.orientation = this.orientation, typeof e == "number" ? this._children.splice(e, 0, n) : this._children.push(n), this._terminalToPane.set(t, this._children[this._children.indexOf(n)]), this._withDisabledLayout(() => this._splitView.addView(n, B8.Distribute, e)), this.layout(this._width, this._height), this._onDidChange = sn.any(...this._children.map(i => i.onDidChange));
    }
    remove(t) {
      let e = null;
      for (let n = 0; n < this._children.length; n++) this._children[n].instance === t && (e = n);
      e !== null && (this._children.splice(e, 1), this._terminalToPane.delete(t), this._splitView.removeView(e, B8.Distribute), t.detachFromElement());
    }
    layout(t, e) {
      this._width = t, this._height = e, this.orientation === D_.HORIZONTAL ? (this._children.forEach(n => n.orthogonalLayout(e)), this._splitView.layout(t)) : (this._children.forEach(n => n.orthogonalLayout(t)), this._splitView.layout(e));
    }
    setOrientation(t) {
      if (this.orientation !== t) {
        for (this.orientation = t; this._container.children.length > 0;) this._container.children[0].remove();
        this._createSplitView(), this._withDisabledLayout(() => {
          this._children.forEach(e => {
            e.orientation = t, this._splitView.addView(e, 1);
          });
        });
      }
    }
    _withDisabledLayout(t) {
      this._children.forEach(e => e.instance.disableLayout = !0), t(), this._children.forEach(e => e.instance.disableLayout = !1);
    }
  },
  SSI = class {
    constructor(t, e) {
      this.instance = t, this.orthogonalSize = e, this.minimumSize = 80, this.maximumSize = Number.MAX_VALUE, this._onDidChange = sn.None, this.element = document.createElement("div"), this.element.className = "terminal-split-pane", this.instance.attachToElement(this.element);
    }
    get onDidChange() {
      return this._onDidChange;
    }
    layout(t) {
      !t || !this.orthogonalSize || (this.orientation === D_.VERTICAL ? this.instance.layout({
        width: this.orthogonalSize,
        height: t
      }) : this.instance.layout({
        width: t,
        height: this.orthogonalSize
      }));
    }
    orthogonalLayout(t) {
      this.orthogonalSize = t;
    }
  },
  FQc = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this._container = t, this._terminalConfigurationService = n, this._terminalInstanceService = i, this._layoutService = r, this._viewDescriptorService = s, this._instantiationService = o, this._terminalInstances = [], this._panelPosition = 2, this._terminalLocation = 1, this._instanceDisposables = new Map(), this._activeInstanceIndex = -1, this._hadFocusOnExit = !1, this._visible = !1, this._onDidDisposeInstance = this._register(new Ze()), this.onDidDisposeInstance = this._onDidDisposeInstance.event, this._onDidFocusInstance = this._register(new Ze()), this.onDidFocusInstance = this._onDidFocusInstance.event, this._onDidChangeInstanceCapability = this._register(new Ze()), this.onDidChangeInstanceCapability = this._onDidChangeInstanceCapability.event, this._onDisposed = this._register(new Ze()), this.onDisposed = this._onDisposed.event, this._onInstancesChanged = this._register(new Ze()), this.onInstancesChanged = this._onInstancesChanged.event, this._onDidChangeActiveInstance = this._register(new Ze()), this.onDidChangeActiveInstance = this._onDidChangeActiveInstance.event, this._onPanelOrientationChanged = this._register(new Ze()), this.onPanelOrientationChanged = this._onPanelOrientationChanged.event, e && this.addInstance(e), this._container && this.attachToElement(this._container), this._onPanelOrientationChanged.fire(this._terminalLocation === 1 && $4(this._panelPosition) ? D_.HORIZONTAL : D_.VERTICAL), this._register(On(() => {
        this._container && this._groupElement && (this._groupElement.remove(), this._groupElement = void 0);
      }));
    }
    get terminalInstances() {
      return this._terminalInstances;
    }
    get hadFocusOnExit() {
      return this._hadFocusOnExit;
    }
    addInstance(t, e) {
      let n;
      const i = e ? this._terminalInstances.findIndex(r => r.instanceId === e) : this._activeInstanceIndex;
      "instanceId" in t ? n = t : n = this._terminalInstanceService.createInstance(t, Jb.Panel), this._terminalInstances.length === 0 ? (this._terminalInstances.push(n), this._activeInstanceIndex = 0) : this._terminalInstances.splice(i + 1, 0, n), this._initInstanceListeners(n), this._splitPaneContainer && this._splitPaneContainer.split(n, i + 1), this._onInstancesChanged.fire();
    }
    dispose() {
      this._terminalInstances = [], this._onInstancesChanged.fire(), this._splitPaneContainer?.dispose(), super.dispose();
    }
    get activeInstance() {
      if (this._terminalInstances.length !== 0) return this._terminalInstances[this._activeInstanceIndex];
    }
    getLayoutInfo(t) {
      const e = this.terminalInstances.filter(i => typeof i.persistentProcessId == "number" && i.shouldPersist),
        n = e.map(i => this._splitPaneContainer?.getPaneSize(i) || 0).reduce((i, r) => i += r, 0);
      return {
        isActive: t,
        activePersistentProcessId: this.activeInstance ? this.activeInstance.persistentProcessId : void 0,
        terminals: e.map(i => ({
          relativeSize: n > 0 ? this._splitPaneContainer.getPaneSize(i) / n : 0,
          terminal: i.persistentProcessId || 0
        }))
      };
    }
    _initInstanceListeners(t) {
      this._instanceDisposables.set(t.instanceId, [t.onDisposed(e => {
        this._onDidDisposeInstance.fire(e), this._handleOnDidDisposeInstance(e);
      }), t.onDidFocus(e => {
        this._setActiveInstance(e), this._onDidFocusInstance.fire(e);
      }), t.capabilities.onDidAddCapabilityType(() => this._onDidChangeInstanceCapability.fire(t)), t.capabilities.onDidRemoveCapabilityType(() => this._onDidChangeInstanceCapability.fire(t))]);
    }
    _handleOnDidDisposeInstance(t) {
      this._removeInstance(t);
    }
    removeInstance(t) {
      this._removeInstance(t);
    }
    _removeInstance(t) {
      const e = this._terminalInstances.indexOf(t);
      if (e === -1) return;
      const n = t === this.activeInstance;
      if (this._terminalInstances.splice(e, 1), n && this._terminalInstances.length > 0) {
        const r = e < this._terminalInstances.length ? e : this._terminalInstances.length - 1;
        this.setActiveInstanceByIndex(r), this.activeInstance?.focus(!0);
      } else e < this._activeInstanceIndex && this._activeInstanceIndex--;
      this._splitPaneContainer?.remove(t), this._terminalInstances.length === 0 ? (this._hadFocusOnExit = t.hadFocusOnExit, this._onDisposed.fire(this), this.dispose()) : this._onInstancesChanged.fire();
      const i = this._instanceDisposables.get(t.instanceId);
      i && (Bc(i), this._instanceDisposables.delete(t.instanceId));
    }
    moveInstance(t, e, n) {
      if (t = Tte(t), t.some(s => !this.terminalInstances.includes(s))) return;
      const r = n === "before" ? e : e + 1;
      this._terminalInstances.splice(r, 0, ...t);
      for (const s of t) {
        const o = n === "after" ? this._terminalInstances.indexOf(s) : this._terminalInstances.lastIndexOf(s);
        this._terminalInstances.splice(o, 1);
      }
      if (this._splitPaneContainer) for (let s = 0; s < t.length; s++) {
        const o = t[s];
        this._splitPaneContainer.remove(o), this._splitPaneContainer.split(o, e + (n === "before" ? s : 0));
      }
      this._onInstancesChanged.fire();
    }
    _setActiveInstance(t) {
      this.setActiveInstanceByIndex(this._getIndexFromId(t.instanceId));
    }
    _getIndexFromId(t) {
      let e = -1;
      if (this.terminalInstances.forEach((n, i) => {
        n.instanceId === t && (e = i);
      }), e === -1) throw new Error(`Terminal with ID ${t} does not exist (has it already been disposed?)`);
      return e;
    }
    setActiveInstanceByIndex(t, e) {
      if (t < 0 || t >= this._terminalInstances.length) return;
      const n = this.activeInstance;
      this._activeInstanceIndex = t, (n !== this.activeInstance || e) && (this._onInstancesChanged.fire(), this._onDidChangeActiveInstance.fire(this.activeInstance));
    }
    attachToElement(t) {
      if (this._container = t, this._groupElement || (this._groupElement = document.createElement("div"), this._groupElement.classList.add("terminal-group")), this._container.appendChild(this._groupElement), !this._splitPaneContainer) {
        this._panelPosition = this._layoutService.getPanelPosition(), this._terminalLocation = this._viewDescriptorService.getViewLocationById(OA);
        const e = this._terminalLocation === 1 && $4(this._panelPosition) ? D_.HORIZONTAL : D_.VERTICAL;
        this._splitPaneContainer = this._instantiationService.createInstance(ySI, this._groupElement, e), this.terminalInstances.forEach(n => this._splitPaneContainer.split(n, this._activeInstanceIndex + 1));
      }
    }
    get title() {
      if (this._terminalInstances.length === 0) return "";
      let t = this.terminalInstances[0].title + this._getBellTitle(this.terminalInstances[0]);
      this.terminalInstances[0].description && (t += ` (${this.terminalInstances[0].description})`);
      for (let e = 1; e < this.terminalInstances.length; e++) {
        const n = this.terminalInstances[e];
        n.title && (t += `, ${n.title + this._getBellTitle(n)}`, n.description && (t += ` (${n.description})`));
      }
      return t;
    }
    _getBellTitle(t) {
      return this._terminalConfigurationService.config.enableBell && t.statusList.statuses.some(e => e.id === "bell") ? "*" : "";
    }
    setVisible(t) {
      this._visible = t, this._groupElement && (this._groupElement.style.display = t ? "" : "none"), this.terminalInstances.forEach(e => e.setVisible(t));
    }
    split(t) {
      const e = this._terminalInstanceService.createInstance(t, Jb.Panel);
      return this.addInstance(e, t.parentTerminalId), this._setActiveInstance(e), e;
    }
    addDisposable(t) {
      this._register(t);
    }
    layout(t, e) {
      if (this._splitPaneContainer) {
        const n = this._layoutService.getPanelPosition(),
          i = this._viewDescriptorService.getViewLocationById(OA);
        if (n !== this._panelPosition || i !== this._terminalLocation) {
          const s = i === 1 && $4(n) ? D_.HORIZONTAL : D_.VERTICAL;
          this._splitPaneContainer.setOrientation(s), this._panelPosition = n, this._terminalLocation = i, this._onPanelOrientationChanged.fire(this._splitPaneContainer.orientation);
        }
        this._splitPaneContainer.layout(t, e), this._initialRelativeSizes && this._visible && (this.resizePanes(this._initialRelativeSizes), this._initialRelativeSizes = void 0);
      }
    }
    focusPreviousPane() {
      const t = this._activeInstanceIndex === 0 ? this._terminalInstances.length - 1 : this._activeInstanceIndex - 1;
      this.setActiveInstanceByIndex(t);
    }
    focusNextPane() {
      const t = this._activeInstanceIndex === this._terminalInstances.length - 1 ? 0 : this._activeInstanceIndex + 1;
      this.setActiveInstanceByIndex(t);
    }
    _getPosition() {
      switch (this._terminalLocation) {
        case 1:
          return this._panelPosition;
        case 0:
          return this._layoutService.getSideBarPosition();
        case 2:
          return this._layoutService.getSideBarPosition() === 0 ? 1 : 0;
      }
    }
    _getOrientation() {
      return $4(this._getPosition()) ? D_.HORIZONTAL : D_.VERTICAL;
    }
    resizePane(t) {
      if (!this._splitPaneContainer) return;
      const e = t === 0 || t === 1,
        n = this._getOrientation(),
        i = e && n === D_.VERTICAL || !e && n === D_.HORIZONTAL,
        r = this._terminalConfigurationService.getFont(Qr(this._groupElement)),
        s = e ? r.charWidth : r.charHeight;
      if (s) {
        let o = s * 4;
        if (i) {
          const a = this._getPosition();
          (a === 0 && t === 0 || a === 1 && t === 1 || a === 2 && t === 3 || a === 3 && t === 2) && (o *= -1), this._layoutService.resizePart(HQs(this._terminalLocation), o, o);
        } else this._splitPaneContainer.resizePane(this._activeInstanceIndex, t, o);
      }
    }
    resizePanes(t) {
      if (!this._splitPaneContainer) {
        this._initialRelativeSizes = t;
        return;
      }
      this._splitPaneContainer.resizePanes(t);
    }
  };
FQc = Ae([F(2, IJ), F(3, xJ), F(4, Td), F(5, KS), F(6, _n)], FQc), Ixt(), wR(), ex(), d0e(), ho();
var BQc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._contextKeyService = t, this._instantiationService = e, this._viewsService = n, this._viewDescriptorService = i, this._tooltipService = r, this._quickInputService = s, this.groups = [], this.activeGroupIndex = -1, this.lastAccessedMenu = "inline-tab", this._isQuickInputOpened = !1, this._onDidChangeActiveGroup = this._register(new Ze()), this.onDidChangeActiveGroup = this._onDidChangeActiveGroup.event, this._onDidDisposeGroup = this._register(new Ze()), this.onDidDisposeGroup = this._onDidDisposeGroup.event, this._onDidChangeGroups = this._register(new Ze()), this.onDidChangeGroups = this._onDidChangeGroups.event, this._onDidShow = this._register(new Ze()), this.onDidShow = this._onDidShow.event, this._onDidDisposeInstance = this._register(new Ze()), this.onDidDisposeInstance = this._onDidDisposeInstance.event, this._onDidFocusInstance = this._register(new Ze()), this.onDidFocusInstance = this._onDidFocusInstance.event, this._onDidChangeActiveInstance = this._register(new Ze()), this.onDidChangeActiveInstance = this._onDidChangeActiveInstance.event, this._onDidChangeInstances = this._register(new Ze()), this.onDidChangeInstances = this._onDidChangeInstances.event, this._onDidChangeInstanceCapability = this._register(new Ze()), this.onDidChangeInstanceCapability = this._onDidChangeInstanceCapability.event, this._onDidChangePanelOrientation = this._register(new Ze()), this.onDidChangePanelOrientation = this._onDidChangePanelOrientation.event, this._getValidTerminalGroups = l => new Set(l.map(c => this.getGroupForInstance(c)).filter(c => c !== void 0));
    const o = is.groupCount.bindTo(this._contextKeyService);
    this._register(sn.runAndSubscribe(this.onDidChangeGroups, () => o.set(this.groups.length)));
    const a = is.splitTerminalActive.bindTo(this._contextKeyService);
    this._register(sn.runAndSubscribe(this.onDidFocusInstance, () => {
      const l = this.activeInstance;
      a.set(l ? this.instanceIsSplit(l) : !1);
    })), this._register(this.onDidDisposeGroup(l => this._removeGroup(l))), this._register(sn.any(this.onDidChangeActiveGroup, this.onDidChangeInstances)(() => this.updateVisibility())), this._register(this._quickInputService.onShow(() => this._isQuickInputOpened = !0)), this._register(this._quickInputService.onHide(() => this._isQuickInputOpened = !1));
  }
  get instances() {
    return this.groups.reduce((t, e) => t.concat(e.terminalInstances), []);
  }
  hidePanel() {
    const t = this._viewDescriptorService.getViewContainerByViewId(OA);
    t && this._viewDescriptorService.getViewContainerModel(t).visibleViewDescriptors.length === 1 && (this._viewsService.closeView(OA), is.tabsMouse.bindTo(this._contextKeyService).set(!1));
  }
  get activeGroup() {
    if (!(this.activeGroupIndex < 0 || this.activeGroupIndex >= this.groups.length)) return this.groups[this.activeGroupIndex];
  }
  set activeGroup(t) {
    if (t === void 0) return;
    const e = this.groups.findIndex(n => n === t);
    this.setActiveGroupByIndex(e);
  }
  get activeInstance() {
    return this.activeGroup?.activeInstance;
  }
  setActiveInstance(t) {
    this.setActiveInstanceByIndex(this._getIndexFromId(t.instanceId));
  }
  _getIndexFromId(t) {
    const e = this.instances.findIndex(n => n.instanceId === t);
    if (e === -1) throw new Error(`Terminal with ID ${t} does not exist (has it already been disposed?)`);
    return e;
  }
  setContainer(t) {
    this._container = t, this.groups.forEach(e => e.attachToElement(t));
  }
  async focusTabs() {
    if (this.instances.length === 0) return;
    await this.showPanel(!0), this._viewsService.getActiveViewWithId(OA)?.terminalTabbedView?.focusTabs();
  }
  async focusHover() {
    if (this.instances.length === 0) return;
    this._viewsService.getActiveViewWithId(OA)?.terminalTabbedView?.focusHover();
  }
  async focusInstance(t) {
    return this.showPanel(!0);
  }
  async focusActiveInstance() {
    return this.showPanel(!0);
  }
  createGroup(t) {
    const e = this._instantiationService.createInstance(FQc, this._container, t);
    return this.groups.push(e), e.addDisposable(sn.forward(e.onPanelOrientationChanged, this._onDidChangePanelOrientation)), e.addDisposable(sn.forward(e.onDidDisposeInstance, this._onDidDisposeInstance)), e.addDisposable(sn.forward(e.onDidFocusInstance, this._onDidFocusInstance)), e.addDisposable(sn.forward(e.onDidChangeInstanceCapability, this._onDidChangeInstanceCapability)), e.addDisposable(sn.forward(e.onInstancesChanged, this._onDidChangeInstances)), e.addDisposable(sn.forward(e.onDisposed, this._onDidDisposeGroup)), e.addDisposable(e.onDidChangeActiveInstance(n => {
      e === this.activeGroup && this._onDidChangeActiveInstance.fire(n);
    })), e.terminalInstances.length > 0 && this._onDidChangeInstances.fire(), this.instances.length === 1 && this.setActiveInstanceByIndex(0), this._onDidChangeGroups.fire(), e;
  }
  async showPanel(t) {
    this._tooltipService.registerEvent("terminal.show");
    const e = this._viewsService.getActiveViewWithId(OA) ?? (await this._viewsService.openView(OA, t));
    if (e?.setExpanded(!0), t) {
      await pd(0);
      const n = this.activeInstance;
      n && (e && !e.isVisible() && (await this._viewsService.openView(OA, t)), await n.focusWhenReady(!0));
    }
    this._onDidShow.fire();
  }
  getInstanceFromResource(t) {
    return MAl(this.instances, t);
  }
  _removeGroup(t) {
    const e = this.activeGroup,
      n = t === e,
      i = this.groups.indexOf(t);
    if (i !== -1 && (this.groups.splice(i, 1), this._onDidChangeGroups.fire()), n) {
      if (this.groups.length > 0 && !this._isQuickInputOpened) {
        const r = i < this.groups.length ? i : this.groups.length - 1;
        this.setActiveGroupByIndex(r, !0), t.hadFocusOnExit && this.activeInstance?.focus(!0);
      }
    } else this.activeGroupIndex > i && this.setActiveGroupByIndex(this.activeGroupIndex - 1);
    this.activeGroupIndex >= this.groups.length && this.setActiveGroupByIndex(this.groups.length - 1), this._onDidChangeInstances.fire(), this._onDidChangeGroups.fire(), n && (this._onDidChangeActiveGroup.fire(this.activeGroup), this._onDidChangeActiveInstance.fire(this.activeInstance));
  }
  setActiveGroupByIndex(t, e) {
    if (t === -1 && this.groups.length === 0) {
      this.activeGroupIndex !== -1 && (this.activeGroupIndex = -1, this._onDidChangeActiveGroup.fire(this.activeGroup), this._onDidChangeActiveInstance.fire(this.activeInstance));
      return;
    }
    if (t < 0 || t >= this.groups.length) return;
    const n = this.activeGroup;
    this.activeGroupIndex = t, (e || n !== this.activeGroup) && (this._onDidChangeActiveGroup.fire(this.activeGroup), this._onDidChangeActiveInstance.fire(this.activeInstance));
  }
  _getInstanceLocation(t) {
    let e = 0;
    for (; t >= 0 && e < this.groups.length;) {
      const n = this.groups[e],
        i = n.terminalInstances.length;
      if (t < i) return {
        group: n,
        groupIndex: e,
        instance: n.terminalInstances[t],
        instanceIndex: t
      };
      t -= i, e++;
    }
  }
  setActiveInstanceByIndex(t) {
    const e = this.activeInstance,
      n = this._getInstanceLocation(t),
      i = n?.group.terminalInstances[n.instanceIndex];
    if (!n || e === i) return;
    const r = n.instanceIndex;
    this.activeGroupIndex = n.groupIndex, this._onDidChangeActiveGroup.fire(this.activeGroup), n.group.setActiveInstanceByIndex(r, !0);
  }
  setActiveGroupToNext() {
    if (this.groups.length <= 1) return;
    let t = this.activeGroupIndex + 1;
    t >= this.groups.length && (t = 0), this.setActiveGroupByIndex(t);
  }
  setActiveGroupToPrevious() {
    if (this.groups.length <= 1) return;
    let t = this.activeGroupIndex - 1;
    t < 0 && (t = this.groups.length - 1), this.setActiveGroupByIndex(t);
  }
  moveGroup(t, e) {
    t = Tte(t);
    const n = this._getValidTerminalGroups(t),
      i = this.getGroupForInstance(e);
    if (!i || n.size === 0) return;
    if (n.size === 1 && n.has(i)) {
      const c = i.terminalInstances.indexOf(e),
        u = t.sort((p, f) => i.terminalInstances.indexOf(p) - i.terminalInstances.indexOf(f)),
        h = i.terminalInstances.indexOf(u[0]) < c ? "after" : "before";
      i.moveInstance(u, c, h), this._onDidChangeInstances.fire();
      return;
    }
    const r = this.groups.indexOf(i),
      s = Array.from(n).sort((c, u) => this.groups.indexOf(c) - this.groups.indexOf(u)),
      a = this.groups.indexOf(s[0]) < r ? "after" : "before",
      l = a === "after" ? r + 1 : r;
    this.groups.splice(l, 0, ...s);
    for (const c of s) {
      const u = a === "after" ? this.groups.indexOf(c) : this.groups.lastIndexOf(c);
      this.groups.splice(u, 1);
    }
    this._onDidChangeInstances.fire();
  }
  moveGroupToEnd(t) {
    t = Tte(t);
    const e = this._getValidTerminalGroups(t);
    if (e.size === 0) return;
    const n = this.groups.length - 1,
      i = Array.from(e).sort((r, s) => this.groups.indexOf(r) - this.groups.indexOf(s));
    this.groups.splice(n + 1, 0, ...i);
    for (const r of i) {
      const s = this.groups.indexOf(r);
      this.groups.splice(s, 1);
    }
    this._onDidChangeInstances.fire();
  }
  moveInstance(t, e, n) {
    const i = this.getGroupForInstance(t),
      r = this.getGroupForInstance(e);
    if (!i || !r) return;
    i !== r && (i.removeInstance(t), r.addInstance(t));
    const s = r.terminalInstances.indexOf(e) + (n === "after" ? 1 : 0);
    r.moveInstance(t, s, n);
  }
  unsplitInstance(t) {
    const e = this.getGroupForInstance(t);
    !e || e.terminalInstances.length < 2 || (e.removeInstance(t), this.createGroup(t));
  }
  joinInstances(t) {
    const e = this.getGroupForInstance(t[0]);
    if (e) {
      let s = !0;
      for (let o = 1; o < e.terminalInstances.length; o++) if (e.terminalInstances.includes(t[o])) {
        s = !1;
        break;
      }
      if (!s && e.terminalInstances.length === t.length) return;
    }
    let n, i;
    for (const s of t) {
      const o = this.getGroupForInstance(s);
      if (o?.terminalInstances.length === 1) {
        n = s, i = o;
        break;
      }
    }
    i || (i = this.createGroup());
    const r = this.activeGroup === i;
    for (const s of t) {
      if (s === n) continue;
      const o = this.getGroupForInstance(s);
      o && (o.removeInstance(s), i.addInstance(s));
    }
    this.setActiveInstance(t[0]), this._onDidChangeInstances.fire(), r || this._onDidChangeActiveGroup.fire(this.activeGroup);
  }
  instanceIsSplit(t) {
    const e = this.getGroupForInstance(t);
    return e ? e.terminalInstances.length > 1 : !1;
  }
  getGroupForInstance(t) {
    return this.groups.find(e => e.terminalInstances.includes(t));
  }
  getGroupLabels() {
    return this.groups.filter(t => t.terminalInstances.length > 0).map((t, e) => `${e + 1}: ${t.title ? t.title : ""}`);
  }
  updateVisibility() {
    const t = this._viewsService.isViewVisible(OA);
    this.groups.forEach((e, n) => e.setVisible(t && n === this.activeGroupIndex));
  }
};
BQc = Ae([F(0, Dr), F(1, _n), F(2, bb), F(3, KS), F(4, ohe), F(5, Pl)], BQc), E(), xv(), Un(), Ve(), UC(), kt(), gDn(), Vi(), qt(), ex(), To(), ao(), Xn(), If(), jp(), E(), AM(), wr(), EDi(), wle(), cd(), $o(), Yi(), Xf(), ADi(), UC(), bYt();
var kSI = "remoteterminal",
  UQc = class {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      this._remoteAuthority = t, this._channel = e, this._configurationService = n, this._workspaceContextService = i, this._resolverService = r, this._environmentVariableService = s, this._remoteAuthorityResolverService = o, this._logService = a, this._editorService = l, this._labelService = c;
    }
    get onPtyHostExit() {
      return this._channel.listen("$onPtyHostExitEvent");
    }
    get onPtyHostStart() {
      return this._channel.listen("$onPtyHostStartEvent");
    }
    get onPtyHostUnresponsive() {
      return this._channel.listen("$onPtyHostUnresponsiveEvent");
    }
    get onPtyHostResponsive() {
      return this._channel.listen("$onPtyHostResponsiveEvent");
    }
    get onPtyHostRequestResolveVariables() {
      return this._channel.listen("$onPtyHostRequestResolveVariablesEvent");
    }
    get onProcessData() {
      return this._channel.listen("$onProcessDataEvent");
    }
    get onProcessExit() {
      return this._channel.listen("$onProcessExitEvent");
    }
    get onProcessReady() {
      return this._channel.listen("$onProcessReadyEvent");
    }
    get onProcessReplay() {
      return this._channel.listen("$onProcessReplayEvent");
    }
    get onProcessOrphanQuestion() {
      return this._channel.listen("$onProcessOrphanQuestion");
    }
    get onExecuteCommand() {
      return this._channel.listen("$onExecuteCommand");
    }
    get onDidRequestDetach() {
      return this._channel.listen("$onDidRequestDetach");
    }
    get onDidChangeProperty() {
      return this._channel.listen("$onDidChangeProperty");
    }
    restartPtyHost() {
      return this._channel.call("$restartPtyHost", []);
    }
    async createProcess(t, e, n, i, r, s, o, a) {
      await this._configurationService.whenRemoteConfigurationLoaded();
      const l = Object.create(null),
        c = n ? this._workspaceContextService.getWorkspaceFolder(n) ?? void 0 : void 0,
        u = dMe.parse({
          shellLaunchConfig: t,
          configuration: e
        });
      try {
        await this._resolverService.resolveAsync(c, u);
      } catch (S) {
        this._logService.error(S);
      }
      for (const [{
        inner: S
      }, k] of u.resolved()) (/^config:/.test(S) || S === "selectedText" || S === "lineNumber") && (l[S] = k.value);
      const d = [];
      for (const [S, k] of this._environmentVariableService.collections.entries()) d.push([S, nys(k.map), LAl(k.descriptionMap)]);
      const h = await this._remoteAuthorityResolverService.resolveAuthority(this._remoteAuthority),
        p = h.options && h.options.extensionHostEnv,
        f = this._workspaceContextService.getWorkspace(),
        g = f.folders,
        _ = n ? this._workspaceContextService.getWorkspaceFolder(n) : null,
        b = $m.getOriginalUri(this._editorService.activeEditor, {
          supportSideBySide: Mm.PRIMARY,
          filterByScheme: [Mt.file, Mt.vscodeUserData, Mt.vscodeRemote]
        }),
        y = {
          configuration: e,
          resolvedVariables: l,
          envVariableCollections: d,
          shellLaunchConfig: t,
          workspaceId: f.id,
          workspaceName: this._labelService.getWorkspaceLabel(f),
          workspaceFolders: g,
          activeWorkspaceFolder: _,
          activeFileResource: b,
          shouldPersistTerminal: r,
          options: i,
          cols: s,
          rows: o,
          unicodeVersion: a,
          resolverEnv: p
        };
      return await this._channel.call("$createProcess", y);
    }
    requestDetachInstance(t, e) {
      return this._channel.call("$requestDetachInstance", [t, e]);
    }
    acceptDetachInstanceReply(t, e) {
      return this._channel.call("$acceptDetachInstanceReply", [t, e]);
    }
    attachToProcess(t) {
      return this._channel.call("$attachToProcess", [t]);
    }
    detachFromProcess(t, e) {
      return this._channel.call("$detachFromProcess", [t, e]);
    }
    listProcesses() {
      return this._channel.call("$listProcesses");
    }
    getLatency() {
      return this._channel.call("$getLatency");
    }
    getPerformanceMarks() {
      return this._channel.call("$getPerformanceMarks");
    }
    reduceConnectionGraceTime() {
      return this._channel.call("$reduceConnectionGraceTime");
    }
    processBinary(t, e) {
      return this._channel.call("$processBinary", [t, e]);
    }
    start(t) {
      return this._channel.call("$start", [t]);
    }
    input(t, e) {
      return this._channel.call("$input", [t, e]);
    }
    sendSignal(t, e) {
      return this._channel.call("$sendSignal", [t, e]);
    }
    acknowledgeDataEvent(t, e) {
      return this._channel.call("$acknowledgeDataEvent", [t, e]);
    }
    setUnicodeVersion(t, e) {
      return this._channel.call("$setUnicodeVersion", [t, e]);
    }
    shutdown(t, e) {
      return this._channel.call("$shutdown", [t, e]);
    }
    resize(t, e, n) {
      return this._channel.call("$resize", [t, e, n]);
    }
    clearBuffer(t) {
      return this._channel.call("$clearBuffer", [t]);
    }
    getInitialCwd(t) {
      return this._channel.call("$getInitialCwd", [t]);
    }
    getCwd(t) {
      return this._channel.call("$getCwd", [t]);
    }
    orphanQuestionReply(t) {
      return this._channel.call("$orphanQuestionReply", [t]);
    }
    sendCommandResult(t, e, n) {
      return this._channel.call("$sendCommandResult", [t, e, n]);
    }
    freePortKillProcess(t) {
      return this._channel.call("$freePortKillProcess", [t]);
    }
    getDefaultSystemShell(t) {
      return this._channel.call("$getDefaultSystemShell", [t]);
    }
    getProfiles(t, e, n) {
      return this._channel.call("$getProfiles", [this._workspaceContextService.getWorkspace().id, t, e, n]);
    }
    acceptPtyHostResolvedVariables(t, e) {
      return this._channel.call("$acceptPtyHostResolvedVariables", [t, e]);
    }
    getEnvironment() {
      return this._channel.call("$getEnvironment");
    }
    getWslPath(t, e) {
      return this._channel.call("$getWslPath", [t, e]);
    }
    setTerminalLayoutInfo(t) {
      const n = {
        workspaceId: this._workspaceContextService.getWorkspace().id,
        tabs: t ? t.tabs : []
      };
      return this._channel.call("$setTerminalLayoutInfo", n);
    }
    updateTitle(t, e, n) {
      return this._channel.call("$updateTitle", [t, e, n]);
    }
    updateIcon(t, e, n, i) {
      return this._channel.call("$updateIcon", [t, e, n, i]);
    }
    refreshProperty(t, e) {
      return this._channel.call("$refreshProperty", [t, e]);
    }
    updateProperty(t, e, n) {
      return this._channel.call("$updateProperty", [t, e, n]);
    }
    getTerminalLayoutInfo() {
      const e = {
        workspaceId: this._workspaceContextService.getWorkspace().id
      };
      return this._channel.call("$getTerminalLayoutInfo", e);
    }
    reviveTerminalProcesses(t, e, n) {
      return this._channel.call("$reviveTerminalProcesses", [t, e, n]);
    }
    getRevivedPtyNewId(t, e) {
      return this._channel.call("$getRevivedPtyNewId", [t, e]);
    }
    serializeTerminalState(t) {
      return this._channel.call("$serializeTerminalState", [t]);
    }
    installAutoReply(t, e) {
      return this._channel.call("$installAutoReply", [t, e]);
    }
    uninstallAllAutoReplies() {
      return this._channel.call("$uninstallAllAutoReplies", []);
    }
  };
UQc = Ae([F(2, Fpt), F(3, kr), F(4, rme), F(5, mDn), F(6, EF), F(7, K4), F(8, mr), F(9, Kp)], UQc);
var jQc;
function wSI(t) {
  if (jQc) throw new Error("A local terminal backend factory was already registered.");
  jQc = t;
}
function CSI(t) {
  return jQc?.(t);
}