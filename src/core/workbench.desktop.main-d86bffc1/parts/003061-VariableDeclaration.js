var lMa = class extends jx {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(U1t, e, t, n), this._terminalEditorService = i, this._terminalProfileResolverService = r, this._terminalService = s, this._terminalConfigurationService = o, this._instantiationService = l, this._contextMenuService = u, this._terminalProfileService = h, this._workbenchLayoutService = p, this._editorInput = void 0, this._cancelContextMenu = !1, this._newDropdown = this._register(new on()), this._sessionDisposables = this._register(new We()), this._disposableStore = this._register(new We()), this._dropdownMenu = this._register(c.createMenu(Le.TerminalNewDropdownContext, a)), this._instanceMenu = this._register(c.createMenu(Le.TerminalInstanceContext, a)), this._register(this._terminalProfileService.onDidChangeAvailableProfiles(g => this._updateTabActionBar(g)));
  }
  async setInput(e, t, n, i) {
    this._editorInput?.terminalInstance?.detachFromElement(), this._editorInput = e, await super.setInput(e, t, n, i), this._editorInput.terminalInstance?.attachToElement(this._overflowGuardElement), this._lastDimension && this.layout(this._lastDimension), this._editorInput.terminalInstance?.setVisible(this.isVisible() && this._workbenchLayoutService.isVisible("workbench.parts.editor", this.window)), this._editorInput.terminalInstance && (this._sessionDisposables.add(this._editorInput.terminalInstance.onDidFocus(() => this._setActiveInstance())), this._editorInput.setCopyLaunchConfig(this._editorInput.terminalInstance.shellLaunchConfig));
  }
  clearInput() {
    super.clearInput(), this._sessionDisposables.clear(), this._overflowGuardElement && this._editorInput?.terminalInstance?.domElement.parentElement === this._overflowGuardElement && this._editorInput.terminalInstance?.detachFromElement(), this._editorInput = void 0;
  }
  _setActiveInstance() {
    this._editorInput?.terminalInstance && this._terminalEditorService.setActiveInstance(this._editorInput.terminalInstance);
  }
  focus() {
    super.focus(), this._editorInput?.terminalInstance?.focus(!0);
  }
  createEditor(e) {
    this._editorInstanceElement = e, this._overflowGuardElement = ze(".terminal-overflow-guard.terminal-editor"), this._editorInstanceElement.appendChild(this._overflowGuardElement), this._registerListeners();
  }
  _registerListeners() {
    this._editorInstanceElement && (this._register(Yt(this._editorInstanceElement, "mousedown", async e => {
      const t = this._terminalEditorService.activeInstance;
      if (this._terminalEditorService.instances.length > 0 && t) {
        const n = await t.handleMouseEvent(e, this._instanceMenu);
        typeof n == "object" && n.cancelContextMenu && (this._cancelContextMenu = !0);
      }
    })), this._register(Yt(this._editorInstanceElement, "contextmenu", e => {
      const t = this._terminalConfigurationService.config.rightClickBehavior;
      if (t === "nothing" && !e.shiftKey) {
        e.preventDefault(), e.stopImmediatePropagation(), this._cancelContextMenu = !1;
        return;
      } else !this._cancelContextMenu && t !== "copyPaste" && t !== "paste" && (this._cancelContextMenu || B8n(this.window, e, this._editorInput?.terminalInstance, this._instanceMenu, this._contextMenuService), e.preventDefault(), e.stopImmediatePropagation(), this._cancelContextMenu = !1);
    })));
  }
  _updateTabActionBar(e) {
    this._disposableStore.clear();
    const t = Jxr(Mf.Editor, e, this._getDefaultProfileName(), this._terminalProfileService.contributedProfiles, this._terminalService, this._dropdownMenu, this._disposableStore);
    this._newDropdown.value?.update(t.dropdownAction, t.dropdownMenuActions);
  }
  layout(e) {
    const t = this._editorInput?.terminalInstance;
    t && (t.attachToElement(this._overflowGuardElement), t.layout(e)), this._lastDimension = e;
  }
  setVisible(e) {
    super.setVisible(e), this._editorInput?.terminalInstance?.setVisible(e && this._workbenchLayoutService.isVisible("workbench.parts.editor", this.window));
  }
  getActionViewItem(e, t) {
    switch (e.id) {
      case "workbench.action.createTerminalEditorSameGroup":
        if (e instanceof iv) {
          const n = {
            viewColumn: f1
          };
          this._disposableStore.clear();
          const i = Jxr(n, this._terminalProfileService.availableProfiles, this._getDefaultProfileName(), this._terminalProfileService.contributedProfiles, this._terminalService, this._dropdownMenu, this._disposableStore);
          return this._newDropdown.value = this._instantiationService.createInstance(GGe, e, i.dropdownAction, i.dropdownMenuActions, i.className, {
            hoverDelegate: t.hoverDelegate
          }), this._newDropdown.value?.update(i.dropdownAction, i.dropdownMenuActions), this._newDropdown.value;
        }
    }
    return super.getActionViewItem(e, t);
  }
  _getDefaultProfileName() {
    let e;
    try {
      e = this._terminalProfileService.getDefaultProfileName();
    } catch {
      e = this._terminalProfileResolverService.defaultProfileName;
    }
    return e;
  }
};
lMa = re([C(1, Gr), C(2, _n), C(3, a$e), C(4, lne), C(5, Af), C(6, N8), C(7, Tn), C(8, hu), C(9, wt), C(10, Jo), C(11, Cye), C(12, Vc)], lMa), G8n(), I(), rg();
var uMa = class {
  constructor(e) {
    this._terminalEditorService = e;
  }
  canSerialize(e) {
    return typeof e.terminalInstance?.persistentProcessId == "number" && e.terminalInstance.shouldPersist;
  }
  serialize(e) {
    if (this.canSerialize(e)) return JSON.stringify(this._toJson(e.terminalInstance));
  }
  deserialize(e, t) {
    const n = JSON.parse(t);
    return this._terminalEditorService.reviveInput(n);
  }
  _toJson(e) {
    return {
      id: e.persistentProcessId,
      pid: e.processId || 0,
      title: e.title,
      titleSource: e.titleSource,
      cwd: "",
      icon: e.icon,
      color: e.color,
      hasChildProcesses: e.hasChildProcesses,
      isFeatureTerminal: e.shellLaunchConfig.isFeatureTerminal,
      hideFromUser: e.shellLaunchConfig.hideFromUser,
      reconnectionProperties: e.shellLaunchConfig.reconnectionProperties,
      shellIntegrationNonce: e.shellIntegrationNonce
    };
  }
};
uMa = re([C(0, a$e)], uMa), I(), Ct(), we(), Qt(), dn(), xD(), nt(), Tw(), rg(), G8n(), $Et(), jI(), Gc(), $i(), Nd();
var dMa = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._editorService = e, this._editorGroupsService = t, this._terminalInstanceService = n, this._instantiationService = i, this.instances = [], this._activeInstanceIndex = -1, this._isShuttingDown = !1, this._editorInputs = new Map(), this._instanceDisposables = new Map(), this._onDidDisposeInstance = this._register(new be()), this.onDidDisposeInstance = this._onDidDisposeInstance.event, this._onDidFocusInstance = this._register(new be()), this.onDidFocusInstance = this._onDidFocusInstance.event, this._onDidChangeInstanceCapability = this._register(new be()), this.onDidChangeInstanceCapability = this._onDidChangeInstanceCapability.event, this._onDidChangeActiveInstance = this._register(new be()), this.onDidChangeActiveInstance = this._onDidChangeActiveInstance.event, this._onDidChangeInstances = this._register(new be()), this.onDidChangeInstances = this._onDidChangeInstances.event, this._terminalEditorActive = Or.terminalEditorActive.bindTo(s), this._register(en(() => {
      for (const o of this._instanceDisposables.values()) Oo(o);
    })), this._register(r.onWillShutdown(() => this._isShuttingDown = !0)), this._register(this._editorService.onDidActiveEditorChange(() => {
      const o = this._editorService.activeEditor,
        a = o instanceof K8 ? o?.terminalInstance : void 0,
        c = !!a && o instanceof K8;
      if (this._terminalEditorActive.set(c), c) o?.setGroup(this._editorService.activeEditorPane?.group), this.setActiveInstance(a);else for (const l of this.instances) l.resetFocusContextKey();
    })), this._register(this._editorService.onDidVisibleEditorsChange(() => {
      const o = this.instances.map(l => l.instanceId),
        c = this._getActiveTerminalEditors().find(l => {
          const u = l instanceof K8 ? l.terminalInstance?.instanceId : void 0;
          return u === void 0 ? !1 : !o.includes(u);
        });
      c instanceof K8 && c.terminalInstance && (this._editorInputs.set(c.terminalInstance.resource.path, c), this.instances.push(c.terminalInstance));
    })), this._register(this._editorService.onDidCloseEditor(o => {
      const a = o.editor instanceof K8 ? o.editor.terminalInstance : void 0;
      if (a) {
        const c = this.instances.findIndex(l => l === a);
        if (c !== -1) {
          const l = this.instances[c] === this.activeInstance;
          this._removeInstance(a), l && this.setActiveInstance(void 0);
        }
      }
    }));
  }
  _getActiveTerminalEditors() {
    return this._editorService.visibleEditors.filter(e => e instanceof K8 && e.terminalInstance?.instanceId);
  }
  get activeInstance() {
    if (!(this.instances.length === 0 || this._activeInstanceIndex === -1)) return this.instances[this._activeInstanceIndex];
  }
  setActiveInstance(e) {
    this._activeInstanceIndex = e ? this.instances.findIndex(t => t === e) : -1, this._onDidChangeActiveInstance.fire(this.activeInstance);
  }
  async focusInstance(e) {
    return e.focusWhenReady(!0);
  }
  async focusActiveInstance() {
    return this.activeInstance?.focusWhenReady(!0);
  }
  async openEditor(e, t) {
    const n = this.resolveResource(e);
    n && (await this._activeOpenEditorRequest?.promise, this._activeOpenEditorRequest = {
      instanceId: e.instanceId,
      promise: this._editorService.openEditor({
        resource: n,
        description: e.description || e.shellLaunchConfig.type,
        options: {
          pinned: !0,
          forceReload: !0,
          preserveFocus: t?.preserveFocus
        }
      }, t?.viewColumn ?? f1)
    }, await this._activeOpenEditorRequest?.promise, this._activeOpenEditorRequest = void 0);
  }
  resolveResource(e) {
    const t = e.resource,
      n = t.path,
      i = this._editorInputs.get(n);
    if (i) return i.resource;
    e.target = Mf.Editor;
    const r = this._instantiationService.createInstance(K8, t, e);
    return this._registerInstance(n, r, e), r.resource;
  }
  getInputFromResource(e) {
    const t = this._editorInputs.get(e.path);
    if (!t) throw new Error(`Could not get input from resource: ${e.path}`);
    return t;
  }
  _registerInstance(e, t, n) {
    this._editorInputs.set(e, t), this._instanceDisposables.set(e, [n.onDidFocus(this._onDidFocusInstance.fire, this._onDidFocusInstance), n.onDisposed(this._onDidDisposeInstance.fire, this._onDidDisposeInstance), n.capabilities.onDidAddCapabilityType(() => this._onDidChangeInstanceCapability.fire(n)), n.capabilities.onDidRemoveCapabilityType(() => this._onDidChangeInstanceCapability.fire(n))]), this.instances.push(n), this._onDidChangeInstances.fire();
  }
  _removeInstance(e) {
    const t = e.resource.path;
    this._editorInputs.delete(t);
    const n = this.instances.findIndex(r => r === e);
    n !== -1 && this.instances.splice(n, 1);
    const i = this._instanceDisposables.get(t);
    this._instanceDisposables.delete(t), i && Oo(i), this._onDidChangeInstances.fire();
  }
  getInstanceFromResource(e) {
    return G4o(this.instances, e);
  }
  splitInstance(e, t = {}) {
    if (e.target === Mf.Editor) {
      const r = this._editorInputs.get(e.resource.path)?.group;
      r && this._editorGroupsService.activateGroup(r);
    }
    const n = this._terminalInstanceService.createInstance(t, Mf.Editor),
      i = this.resolveResource(n);
    return i && this._editorService.openEditor({
      resource: Ae.revive(i),
      description: n.description,
      options: {
        pinned: !0,
        forceReload: !0
      }
    }, cb), n;
  }
  reviveInput(e) {
    if ("pid" in e) {
      const t = {
          ...e,
          findRevivedId: !0
        },
        n = this._terminalInstanceService.createInstance({
          attachPersistentProcess: t
        }, Mf.Editor),
        i = this._instantiationService.createInstance(K8, n.resource, n);
      return this._registerInstance(n.resource.path, i, n), i;
    } else throw new Error(`Could not revive terminal editor input, ${e}`);
  }
  detachInstance(e) {
    const t = e.resource.path,
      n = this._editorInputs.get(t);
    n?.detachInstance(), this._removeInstance(e), this._isShuttingDown || n?.dispose();
  }
  async revealActiveEditor(e) {
    const t = this.activeInstance;
    if (!t || this._activeOpenEditorRequest?.instanceId === t.instanceId) return;
    const n = this._editorInputs.get(t.resource.path);
    this._editorService.openEditor(n, {
      pinned: !0,
      forceReload: !0,
      preserveFocus: e,
      activation: YU.PRESERVE
    });
  }
};
dMa = re([C(0, hn), C(1, ys), C(2, dz), C(3, wt), C(4, Ed), C(5, Tn)], dMa), I(), gn(), Ct(), we(), dn(), nt(), bd(), Op(), tc(), I(), fT(), Ct(), we(), I$(), ep(), nt(), rg(), bd(), Tw(), Jt(), br();
var tEk = class extends Ee {
    constructor(e, t) {
      super(), this._container = e, this.orientation = t, this._splitViewDisposables = this._register(new We()), this._children = [], this._terminalToPane = new Map(), this._onDidChange = It.None, this._width = this._container.offsetWidth, this._height = this._container.offsetHeight, this._createSplitView(), this._splitView.layout(this.orientation === Ap.HORIZONTAL ? this._width : this._height);
    }
    get onDidChange() {
      return this._onDidChange;
    }
    _createSplitView() {
      this._splitViewDisposables.clear(), this._splitView = new $V(this._container, {
        orientation: this.orientation
      }), this._splitViewDisposables.add(this._splitView), this._splitViewDisposables.add(this._splitView.onDidSashReset(() => this._splitView.distributeViewSizes()));
    }
    split(e, t) {
      this._addChild(e, t);
    }
    resizePane(e, t, n) {
      if (this._children.length <= 1) return;
      const i = [];
      for (let o = 0; o < this._splitView.length; o++) i.push(this._splitView.getViewSize(o));
      const r = e !== this._children.length - 1,
        s = r ? e + 1 : e - 1;
      (r && t === 0 || !r && t === 1 || r && t === 2 || !r && t === 3) && (n *= -1), i[e] + n < 80 ? n = 80 - i[e] : i[s] - n < 80 && (n = i[s] - 80), i[e] += n, i[s] -= n;
      for (let o = 0; o < this._splitView.length - 1; o++) this._splitView.resizeView(o, i[o]);
    }
    resizePanes(e) {
      if (this._children.length <= 1) return;
      e[e.length - 1] += 1 - e.reduce((n, i) => n + i, 0);
      let t = 0;
      for (let n = 0; n < this._splitView.length; n++) t += this._splitView.getViewSize(n);
      for (let n = 0; n < this._splitView.length; n++) this._splitView.resizeView(n, t * e[n]);
    }
    getPaneSize(e) {
      const t = this._terminalToPane.get(e);
      if (!t) return 0;
      const n = this._children.indexOf(t);
      return this._splitView.getViewSize(n);
    }
    _addChild(e, t) {
      const n = new nEk(e, this.orientation === Ap.HORIZONTAL ? this._height : this._width);
      n.orientation = this.orientation, typeof t == "number" ? this._children.splice(t, 0, n) : this._children.push(n), this._terminalToPane.set(e, this._children[this._children.indexOf(n)]), this._withDisabledLayout(() => this._splitView.addView(n, _R.Distribute, t)), this.layout(this._width, this._height), this._onDidChange = It.any(...this._children.map(i => i.onDidChange));
    }
    remove(e) {
      let t = null;
      for (let n = 0; n < this._children.length; n++) this._children[n].instance === e && (t = n);
      t !== null && (this._children.splice(t, 1), this._terminalToPane.delete(e), this._splitView.removeView(t, _R.Distribute), e.detachFromElement());
    }
    layout(e, t) {
      this._width = e, this._height = t, this.orientation === Ap.HORIZONTAL ? (this._children.forEach(n => n.orthogonalLayout(t)), this._splitView.layout(e)) : (this._children.forEach(n => n.orthogonalLayout(e)), this._splitView.layout(t));
    }
    setOrientation(e) {
      if (this.orientation !== e) {
        for (this.orientation = e; this._container.children.length > 0;) this._container.children[0].remove();
        this._createSplitView(), this._withDisabledLayout(() => {
          this._children.forEach(t => {
            t.orientation = e, this._splitView.addView(t, 1);
          });
        });
      }
    }
    _withDisabledLayout(e) {
      this._children.forEach(t => t.instance.disableLayout = !0), e(), this._children.forEach(t => t.instance.disableLayout = !1);
    }
  },
  nEk = class {
    constructor(e, t) {
      this.instance = e, this.orthogonalSize = t, this.minimumSize = 80, this.maximumSize = Number.MAX_VALUE, this._onDidChange = It.None, this.element = document.createElement("div"), this.element.className = "terminal-split-pane", this.instance.attachToElement(this.element);
    }
    get onDidChange() {
      return this._onDidChange;
    }
    layout(e) {
      !e || !this.orthogonalSize || (this.orientation === Ap.VERTICAL ? this.instance.layout({
        width: this.orthogonalSize,
        height: e
      }) : this.instance.layout({
        width: e,
        height: this.orthogonalSize
      }));
    }
    orthogonalLayout(e) {
      this.orthogonalSize = e;
    }
  },
  hMa = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this._container = e, this._terminalConfigurationService = n, this._terminalInstanceService = i, this._layoutService = r, this._viewDescriptorService = s, this._instantiationService = o, this._terminalInstances = [], this._panelPosition = 2, this._terminalLocation = 1, this._instanceDisposables = new Map(), this._activeInstanceIndex = -1, this._hadFocusOnExit = !1, this._visible = !1, this._onDidDisposeInstance = this._register(new be()), this.onDidDisposeInstance = this._onDidDisposeInstance.event, this._onDidFocusInstance = this._register(new be()), this.onDidFocusInstance = this._onDidFocusInstance.event, this._onDidChangeInstanceCapability = this._register(new be()), this.onDidChangeInstanceCapability = this._onDidChangeInstanceCapability.event, this._onDisposed = this._register(new be()), this.onDisposed = this._onDisposed.event, this._onInstancesChanged = this._register(new be()), this.onInstancesChanged = this._onInstancesChanged.event, this._onDidChangeActiveInstance = this._register(new be()), this.onDidChangeActiveInstance = this._onDidChangeActiveInstance.event, this._onPanelOrientationChanged = this._register(new be()), this.onPanelOrientationChanged = this._onPanelOrientationChanged.event, t && this.addInstance(t), this._container && this.attachToElement(this._container), this._onPanelOrientationChanged.fire(this._terminalLocation === 1 && U2(this._panelPosition) ? Ap.HORIZONTAL : Ap.VERTICAL), this._register(en(() => {
        this._container && this._groupElement && (this._groupElement.remove(), this._groupElement = void 0);
      }));
    }
    get terminalInstances() {
      return this._terminalInstances;
    }
    get hadFocusOnExit() {
      return this._hadFocusOnExit;
    }
    addInstance(e, t) {
      let n;
      const i = t ? this._terminalInstances.findIndex(r => r.instanceId === t) : this._activeInstanceIndex;
      "instanceId" in e ? n = e : n = this._terminalInstanceService.createInstance(e, Mf.Panel), this._terminalInstances.length === 0 ? (this._terminalInstances.push(n), this._activeInstanceIndex = 0) : this._terminalInstances.splice(i + 1, 0, n), this._initInstanceListeners(n), this._splitPaneContainer && this._splitPaneContainer.split(n, i + 1), this._onInstancesChanged.fire();
    }
    dispose() {
      this._terminalInstances = [], this._onInstancesChanged.fire(), this._splitPaneContainer?.dispose(), super.dispose();
    }
    get activeInstance() {
      if (this._terminalInstances.length !== 0) return this._terminalInstances[this._activeInstanceIndex];
    }
    getLayoutInfo(e) {
      const t = this.terminalInstances.filter(i => typeof i.persistentProcessId == "number" && i.shouldPersist),
        n = t.map(i => this._splitPaneContainer?.getPaneSize(i) || 0).reduce((i, r) => i += r, 0);
      return {
        isActive: e,
        activePersistentProcessId: this.activeInstance ? this.activeInstance.persistentProcessId : void 0,
        terminals: t.map(i => ({
          relativeSize: n > 0 ? this._splitPaneContainer.getPaneSize(i) / n : 0,
          terminal: i.persistentProcessId || 0
        }))
      };
    }
    _initInstanceListeners(e) {
      this._instanceDisposables.set(e.instanceId, [e.onDisposed(t => {
        this._onDidDisposeInstance.fire(t), this._handleOnDidDisposeInstance(t);
      }), e.onDidFocus(t => {
        this._setActiveInstance(t), this._onDidFocusInstance.fire(t);
      }), e.capabilities.onDidAddCapabilityType(() => this._onDidChangeInstanceCapability.fire(e)), e.capabilities.onDidRemoveCapabilityType(() => this._onDidChangeInstanceCapability.fire(e))]);
    }
    _handleOnDidDisposeInstance(e) {
      this._removeInstance(e);
    }
    removeInstance(e) {
      this._removeInstance(e);
    }
    _removeInstance(e) {
      const t = this._terminalInstances.indexOf(e);
      if (t === -1) return;
      const n = e === this.activeInstance;
      if (this._terminalInstances.splice(t, 1), n && this._terminalInstances.length > 0) {
        const r = t < this._terminalInstances.length ? t : this._terminalInstances.length - 1;
        this.setActiveInstanceByIndex(r), this.activeInstance?.focus(!0);
      } else t < this._activeInstanceIndex && this._activeInstanceIndex--;
      this._splitPaneContainer?.remove(e), this._terminalInstances.length === 0 ? (this._hadFocusOnExit = e.hadFocusOnExit, this._onDisposed.fire(this), this.dispose()) : this._onInstancesChanged.fire();
      const i = this._instanceDisposables.get(e.instanceId);
      i && (Oo(i), this._instanceDisposables.delete(e.instanceId));
    }
    moveInstance(e, t, n) {
      if (e = fV(e), e.some(s => !this.terminalInstances.includes(s))) return;
      const r = n === "before" ? t : t + 1;
      this._terminalInstances.splice(r, 0, ...e);
      for (const s of e) {
        const o = n === "after" ? this._terminalInstances.indexOf(s) : this._terminalInstances.lastIndexOf(s);
        this._terminalInstances.splice(o, 1);
      }
      if (this._splitPaneContainer) for (let s = 0; s < e.length; s++) {
        const o = e[s];
        this._splitPaneContainer.remove(o), this._splitPaneContainer.split(o, t + (n === "before" ? s : 0));
      }
      this._onInstancesChanged.fire();
    }
    _setActiveInstance(e) {
      this.setActiveInstanceByIndex(this._getIndexFromId(e.instanceId));
    }
    _getIndexFromId(e) {
      let t = -1;
      if (this.terminalInstances.forEach((n, i) => {
        n.instanceId === e && (t = i);
      }), t === -1) throw new Error(`Terminal with ID ${e} does not exist (has it already been disposed?)`);
      return t;
    }
    setActiveInstanceByIndex(e, t) {
      if (e < 0 || e >= this._terminalInstances.length) return;
      const n = this.activeInstance;
      this._activeInstanceIndex = e, (n !== this.activeInstance || t) && (this._onInstancesChanged.fire(), this._onDidChangeActiveInstance.fire(this.activeInstance));
    }
    attachToElement(e) {
      if (this._container = e, this._groupElement || (this._groupElement = document.createElement("div"), this._groupElement.classList.add("terminal-group")), this._container.appendChild(this._groupElement), !this._splitPaneContainer) {
        this._panelPosition = this._layoutService.getPanelPosition(), this._terminalLocation = this._viewDescriptorService.getViewLocationById(O1);
        const t = this._terminalLocation === 1 && U2(this._panelPosition) ? Ap.HORIZONTAL : Ap.VERTICAL;
        this._splitPaneContainer = this._instantiationService.createInstance(tEk, this._groupElement, t), this.terminalInstances.forEach(n => this._splitPaneContainer.split(n, this._activeInstanceIndex + 1));
      }
    }
    get title() {
      if (this._terminalInstances.length === 0) return "";
      let e = this.terminalInstances[0].title + this._getBellTitle(this.terminalInstances[0]);
      this.terminalInstances[0].description && (e += ` (${this.terminalInstances[0].description})`);
      for (let t = 1; t < this.terminalInstances.length; t++) {
        const n = this.terminalInstances[t];
        n.title && (e += `, ${n.title + this._getBellTitle(n)}`, n.description && (e += ` (${n.description})`));
      }
      return e;
    }
    _getBellTitle(e) {
      return this._terminalConfigurationService.config.enableBell && e.statusList.statuses.some(t => t.id === "bell") ? "*" : "";
    }
    setVisible(e) {
      this._visible = e, this._groupElement && (this._groupElement.style.display = e ? "" : "none"), this.terminalInstances.forEach(t => t.setVisible(e));
    }
    split(e) {
      const t = this._terminalInstanceService.createInstance(e, Mf.Panel);
      return this.addInstance(t, e.parentTerminalId), this._setActiveInstance(t), t;
    }
    addDisposable(e) {
      this._register(e);
    }
    layout(e, t) {
      if (this._splitPaneContainer) {
        const n = this._layoutService.getPanelPosition(),
          i = this._viewDescriptorService.getViewLocationById(O1);
        if (n !== this._panelPosition || i !== this._terminalLocation) {
          const s = i === 1 && U2(n) ? Ap.HORIZONTAL : Ap.VERTICAL;
          this._splitPaneContainer.setOrientation(s), this._panelPosition = n, this._terminalLocation = i, this._onPanelOrientationChanged.fire(this._splitPaneContainer.orientation);
        }
        this._splitPaneContainer.layout(e, t), this._initialRelativeSizes && this._visible && (this.resizePanes(this._initialRelativeSizes), this._initialRelativeSizes = void 0);
      }
    }
    focusPreviousPane() {
      const e = this._activeInstanceIndex === 0 ? this._terminalInstances.length - 1 : this._activeInstanceIndex - 1;
      this.setActiveInstanceByIndex(e);
    }
    focusNextPane() {
      const e = this._activeInstanceIndex === this._terminalInstances.length - 1 ? 0 : this._activeInstanceIndex + 1;
      this.setActiveInstanceByIndex(e);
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
      return U2(this._getPosition()) ? Ap.HORIZONTAL : Ap.VERTICAL;
    }
    resizePane(e) {
      if (!this._splitPaneContainer) return;
      const t = e === 0 || e === 1,
        n = this._getOrientation(),
        i = t && n === Ap.VERTICAL || !t && n === Ap.HORIZONTAL,
        r = this._terminalConfigurationService.getFont(Ii(this._groupElement)),
        s = t ? r.charWidth : r.charHeight;
      if (s) {
        let o = s * 4;
        if (i) {
          const a = this._getPosition();
          (a === 0 && e === 0 || a === 1 && e === 1 || a === 2 && e === 3 || a === 3 && e === 2) && (o *= -1), this._layoutService.resizePart(d0r(this._terminalLocation), o, o);
        } else this._splitPaneContainer.resizePane(this._activeInstanceIndex, e, o);
      }
    }
    resizePanes(e) {
      if (!this._splitPaneContainer) {
        this._initialRelativeSizes = e;
        return;
      }
      this._splitPaneContainer.resizePanes(e);
    }
  };
hMa = re([C(2, N8), C(3, dz), C(4, Vc), C(5, ah), C(6, wt)], hMa), $Et(), fT(), jI(), lse(), br();