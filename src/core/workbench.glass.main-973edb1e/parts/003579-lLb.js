function lLb(t, e, n, i, r, s, o) {
  let a = [],
    l = [];
  e = e.filter(f => !f.isAutoDetected);
  const c = t === Jb.Editor || typeof t == "object" && "viewColumn" in t && t.viewColumn === hB ? {
    viewColumn: _2
  } : {
    splitActiveTerminal: !0
  };
  for (const f of e) {
    const g = f.profileName === n,
      _ = {
        config: f,
        location: t
      },
      b = {
        config: f,
        location: c
      },
      y = f.profileName.replace(/[\n\r\t]/g, "");
    a.push(o.add(new rl("workbench.action.terminal.newWithProfile", g ? D(10340, null, y) : y, void 0, !0, async () => {
      const S = await r.createTerminal(_);
      r.setActiveInstance(S), await r.focusActiveInstance();
    }))), l.push(o.add(new rl("workbench.action.terminal.split", g ? D(10341, null, y) : y, void 0, !0, async () => {
      const S = await r.createTerminal(b);
      r.setActiveInstance(S), await r.focusActiveInstance();
    })));
  }
  for (const f of i) {
    const _ = f.title === n ? D(10342, null, f.title.replace(/[\n\r\t]/g, "")) : f.title.replace(/[\n\r\t]/g, "");
    a.push(o.add(new rl("contributed", _, void 0, !0, () => r.createTerminal({
      config: {
        extensionIdentifier: f.extensionIdentifier,
        id: f.id,
        title: _
      },
      location: t
    })))), l.push(o.add(new rl("contributed-split", _, void 0, !0, () => r.createTerminal({
      config: {
        extensionIdentifier: f.extensionIdentifier,
        id: f.id,
        title: _
      },
      location: c
    }))));
  }
  const u = a.find(f => f.label.endsWith("(Default)"));
  u && (a = a.filter(f => f !== u).sort((f, g) => f.label.localeCompare(g.label)), a.unshift(u)), a.length > 0 && (a.push(new yz("split.profile", D(10343, null), l)), a.push(new Qh()));
  const d = s.getActions();
  a.push(...Qh.join(...d.map(f => f[1])));
  const h = l.find(f => f.label.endsWith("(Default)"));
  return h && (l = l.filter(f => f !== h).sort((f, g) => f.label.localeCompare(g.label)), l.unshift(h)), {
    dropdownAction: o.add(new rl("refresh profiles", D(10344, null), "codicon-chevron-down", !0)),
    dropdownMenuActions: a,
    className: `terminal-tab-actions-${r.resolveLocation(t)}`
  };
}
wR(), aDn(), $o(), Iv(), Ve(), UC();
var MQc = class extends xX {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(IKt, t, e, n), this._terminalEditorService = i, this._terminalProfileResolverService = r, this._terminalService = s, this._terminalConfigurationService = o, this._instantiationService = c, this._contextMenuService = u, this._terminalProfileService = d, this._workbenchLayoutService = h, this._editorInput = void 0, this._cancelContextMenu = !1, this._newDropdown = this._register(new ei()), this._sessionDisposables = this._register(new Pt()), this._disposableStore = this._register(new Pt()), this._dropdownMenu = this._register(l.createMenu(Nt.TerminalNewDropdownContext, a)), this._instanceMenu = this._register(l.createMenu(Nt.TerminalInstanceContext, a)), this._register(this._terminalProfileService.onDidChangeAvailableProfiles(p => this._updateTabActionBar(p)));
  }
  async setInput(t, e, n, i) {
    this._editorInput?.terminalInstance?.detachFromElement(), this._editorInput = t, await super.setInput(t, e, n, i), this._editorInput.terminalInstance?.attachToElement(this._overflowGuardElement), this._lastDimension && this.layout(this._lastDimension), this._editorInput.terminalInstance?.setVisible(this.isVisible() && this._workbenchLayoutService.isVisible("workbench.parts.editor", this.window)), this._editorInput.terminalInstance && (this._sessionDisposables.add(this._editorInput.terminalInstance.onDidFocus(() => this._setActiveInstance())), this._editorInput.setCopyLaunchConfig(this._editorInput.terminalInstance.shellLaunchConfig));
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
  createEditor(t) {
    this._editorInstanceElement = t, this._overflowGuardElement = wi(".terminal-overflow-guard.terminal-editor"), this._editorInstanceElement.appendChild(this._overflowGuardElement), this._registerListeners();
  }
  _registerListeners() {
    this._editorInstanceElement && (this._register(si(this._editorInstanceElement, "mousedown", async t => {
      const e = this._terminalEditorService.activeInstance;
      if (this._terminalEditorService.instances.length > 0 && e) {
        const n = await e.handleMouseEvent(t, this._instanceMenu);
        typeof n == "object" && n.cancelContextMenu && (this._cancelContextMenu = !0);
      }
    })), this._register(si(this._editorInstanceElement, "contextmenu", t => {
      const e = this._terminalConfigurationService.config.rightClickBehavior;
      if (e === "nothing" && !t.shiftKey) {
        t.preventDefault(), t.stopImmediatePropagation(), this._cancelContextMenu = !1;
        return;
      } else !this._cancelContextMenu && e !== "copyPaste" && e !== "paste" && (this._cancelContextMenu || TAl(this.window, t, this._editorInput?.terminalInstance, this._instanceMenu, this._contextMenuService), t.preventDefault(), t.stopImmediatePropagation(), this._cancelContextMenu = !1);
    })));
  }
  _updateTabActionBar(t) {
    this._disposableStore.clear();
    const e = lLb(Jb.Editor, t, this._getDefaultProfileName(), this._terminalProfileService.contributedProfiles, this._terminalService, this._dropdownMenu, this._disposableStore);
    this._newDropdown.value?.update(e.dropdownAction, e.dropdownMenuActions);
  }
  layout(t) {
    const e = this._editorInput?.terminalInstance;
    e && (e.attachToElement(this._overflowGuardElement), e.layout(t)), this._lastDimension = t;
  }
  setVisible(t) {
    super.setVisible(t), this._editorInput?.terminalInstance?.setVisible(t && this._workbenchLayoutService.isVisible("workbench.parts.editor", this.window));
  }
  getActionViewItem(t, e) {
    switch (t.id) {
      case "workbench.action.createTerminalEditorSameGroup":
        if (t instanceof cF) {
          const n = {
            viewColumn: hB
          };
          this._disposableStore.clear();
          const i = lLb(n, this._terminalProfileService.availableProfiles, this._getDefaultProfileName(), this._terminalProfileService.contributedProfiles, this._terminalService, this._dropdownMenu, this._disposableStore);
          return this._newDropdown.value = this._instantiationService.createInstance(PQc, t, i.dropdownAction, i.dropdownMenuActions, i.className, {
            hoverDelegate: e.hoverDelegate
          }), this._newDropdown.value?.update(i.dropdownAction, i.dropdownMenuActions), this._newDropdown.value;
        }
    }
    return super.getActionViewItem(t, e);
  }
  _getDefaultProfileName() {
    let t;
    try {
      t = this._terminalProfileService.getDefaultProfileName();
    } catch {
      t = this._terminalProfileResolverService.defaultProfileName;
    }
    return t;
  }
};
MQc = Ae([F(1, Ul), F(2, yi), F(3, alt), F(4, hTe), F(5, uy), F(6, IJ), F(7, Dr), F(8, Db), F(9, _n), F(10, Og), F(11, mVe), F(12, Td)], MQc), TDi(), E(), xv();
var DQc = class {
  constructor(t) {
    this._terminalEditorService = t;
  }
  canSerialize(t) {
    return typeof t.terminalInstance?.persistentProcessId == "number" && t.terminalInstance.shouldPersist;
  }
  serialize(t) {
    if (this.canSerialize(t)) return JSON.stringify(this._toJson(t.terminalInstance));
  }
  deserialize(t, e) {
    const n = JSON.parse(e);
    return this._terminalEditorService.reviveInput(n);
  }
  _toJson(t) {
    return {
      id: t.persistentProcessId,
      pid: t.processId || 0,
      title: t.title,
      titleSource: t.titleSource,
      cwd: "",
      icon: t.icon,
      color: t.color,
      hasChildProcesses: t.hasChildProcesses,
      isFeatureTerminal: t.shellLaunchConfig.isFeatureTerminal,
      hideFromUser: t.shellLaunchConfig.hideFromUser,
      reconnectionProperties: t.shellLaunchConfig.reconnectionProperties,
      shellIntegrationNonce: t.shellIntegrationNonce
    };
  }
};
DQc = Ae([F(0, alt)], DQc), E(), qt(), Ve(), Sn(), Vi(), dB(), kt(), UC(), xv(), TDi(), Ixt(), ex(), Nd(), $o(), jp();
var NQc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._editorService = t, this._editorGroupsService = e, this._terminalInstanceService = n, this._instantiationService = i, this.instances = [], this._activeInstanceIndex = -1, this._isShuttingDown = !1, this._editorInputs = new Map(), this._instanceDisposables = new Map(), this._onDidDisposeInstance = this._register(new Ze()), this.onDidDisposeInstance = this._onDidDisposeInstance.event, this._onDidFocusInstance = this._register(new Ze()), this.onDidFocusInstance = this._onDidFocusInstance.event, this._onDidChangeInstanceCapability = this._register(new Ze()), this.onDidChangeInstanceCapability = this._onDidChangeInstanceCapability.event, this._onDidChangeActiveInstance = this._register(new Ze()), this.onDidChangeActiveInstance = this._onDidChangeActiveInstance.event, this._onDidChangeInstances = this._register(new Ze()), this.onDidChangeInstances = this._onDidChangeInstances.event, this._terminalEditorActive = is.terminalEditorActive.bindTo(s), this._register(On(() => {
      for (const o of this._instanceDisposables.values()) Bc(o);
    })), this._register(r.onWillShutdown(() => this._isShuttingDown = !0)), this._register(this._editorService.onDidActiveEditorChange(() => {
      const o = this._editorService.activeEditor,
        a = o instanceof jV ? o?.terminalInstance : void 0,
        l = !!a && o instanceof jV;
      if (this._terminalEditorActive.set(l), l) o?.setGroup(this._editorService.activeEditorPane?.group), this.setActiveInstance(a);else for (const c of this.instances) c.resetFocusContextKey();
    })), this._register(this._editorService.onDidVisibleEditorsChange(() => {
      const o = this.instances.map(c => c.instanceId),
        l = this._getActiveTerminalEditors().find(c => {
          const u = c instanceof jV ? c.terminalInstance?.instanceId : void 0;
          return u === void 0 ? !1 : !o.includes(u);
        });
      l instanceof jV && l.terminalInstance && (this._editorInputs.set(l.terminalInstance.resource.path, l), this.instances.push(l.terminalInstance));
    })), this._register(this._editorService.onDidCloseEditor(o => {
      const a = o.editor instanceof jV ? o.editor.terminalInstance : void 0;
      if (a) {
        const l = this.instances.findIndex(c => c === a);
        if (l !== -1) {
          const c = this.instances[l] === this.activeInstance;
          this._removeInstance(a), c && this.setActiveInstance(void 0);
        }
      }
    }));
  }
  _getActiveTerminalEditors() {
    return this._editorService.visibleEditors.filter(t => t instanceof jV && t.terminalInstance?.instanceId);
  }
  get activeInstance() {
    if (!(this.instances.length === 0 || this._activeInstanceIndex === -1)) return this.instances[this._activeInstanceIndex];
  }
  setActiveInstance(t) {
    this._activeInstanceIndex = t ? this.instances.findIndex(e => e === t) : -1, this._onDidChangeActiveInstance.fire(this.activeInstance);
  }
  async focusInstance(t) {
    return t.focusWhenReady(!0);
  }
  async focusActiveInstance() {
    return this.activeInstance?.focusWhenReady(!0);
  }
  async openEditor(t, e) {
    const n = this.resolveResource(t);
    n && (await this._activeOpenEditorRequest?.promise, this._activeOpenEditorRequest = {
      instanceId: t.instanceId,
      promise: this._editorService.openEditor({
        resource: n,
        description: t.description || t.shellLaunchConfig.type,
        options: {
          pinned: !0,
          forceReload: !0,
          preserveFocus: e?.preserveFocus
        }
      }, e?.viewColumn ?? hB)
    }, await this._activeOpenEditorRequest?.promise, this._activeOpenEditorRequest = void 0);
  }
  resolveResource(t) {
    const e = t.resource,
      n = e.path,
      i = this._editorInputs.get(n);
    if (i) return i.resource;
    t.target = Jb.Editor;
    const r = this._instantiationService.createInstance(jV, e, t);
    return this._registerInstance(n, r, t), r.resource;
  }
  getInputFromResource(t) {
    const e = this._editorInputs.get(t.path);
    if (!e) throw new Error(`Could not get input from resource: ${t.path}`);
    return e;
  }
  _registerInstance(t, e, n) {
    this._editorInputs.set(t, e), this._instanceDisposables.set(t, [n.onDidFocus(this._onDidFocusInstance.fire, this._onDidFocusInstance), n.onDisposed(this._onDidDisposeInstance.fire, this._onDidDisposeInstance), n.capabilities.onDidAddCapabilityType(() => this._onDidChangeInstanceCapability.fire(n)), n.capabilities.onDidRemoveCapabilityType(() => this._onDidChangeInstanceCapability.fire(n))]), this.instances.push(n), this._onDidChangeInstances.fire();
  }
  _removeInstance(t) {
    const e = t.resource.path;
    this._editorInputs.delete(e);
    const n = this.instances.findIndex(r => r === t);
    n !== -1 && this.instances.splice(n, 1);
    const i = this._instanceDisposables.get(e);
    this._instanceDisposables.delete(e), i && Bc(i), this._onDidChangeInstances.fire();
  }
  getInstanceFromResource(t) {
    return MAl(this.instances, t);
  }
  splitInstance(t, e = {}) {
    if (t.target === Jb.Editor) {
      const r = this._editorInputs.get(t.resource.path)?.group;
      r && this._editorGroupsService.activateGroup(r);
    }
    const n = this._terminalInstanceService.createInstance(e, Jb.Editor),
      i = this.resolveResource(n);
    return i && this._editorService.openEditor({
      resource: st.revive(i),
      description: n.description,
      options: {
        pinned: !0,
        forceReload: !0
      }
    }, _2), n;
  }
  reviveInput(t) {
    if ("pid" in t) {
      const e = {
          ...t,
          findRevivedId: !0
        },
        n = this._terminalInstanceService.createInstance({
          attachPersistentProcess: e
        }, Jb.Editor),
        i = this._instantiationService.createInstance(jV, n.resource, n);
      return this._registerInstance(n.resource.path, i, n), i;
    } else throw new Error(`Could not revive terminal editor input, ${t}`);
  }
  detachInstance(t) {
    const e = t.resource.path,
      n = this._editorInputs.get(e);
    n?.detachInstance(), this._removeInstance(t), this._isShuttingDown || n?.dispose();
  }
  async revealActiveEditor(t) {
    const e = this.activeInstance;
    if (!e || this._activeOpenEditorRequest?.instanceId === e.instanceId) return;
    const n = this._editorInputs.get(e.resource.path);
    this._editorService.openEditor(n, {
      pinned: !0,
      forceReload: !0,
      preserveFocus: t,
      activation: MZ.PRESERVE
    });
  }
};
NQc = Ae([F(0, mr), F(1, wa), F(2, xJ), F(3, _n), F(4, Cp), F(5, Dr)], NQc), E(), Xn(), qt(), Ve(), Vi(), kt(), dk(), YT(), Gu(), E(), wR(), qt(), Ve(), wRe(), Iv(), kt(), xv(), dk(), UC(), qn(), E(), qt(), Ve(), Eo(), Sn(), Lt(), Wm(), ss(), Vi(), wg(), Un(), kt(), To(), er(), jl(), wr(), E(), id(), wg(), dk(), jl(), kt(), er(), wr(), ur(), Iv(), Xi();
var $Qs = class extends Bpt {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(t, {
      mergeViewWithContainerWhenSingleView: !1
    }, s, n, i, a, l, o, r, c, u, d), this.constantViewDescriptors = new Map(), this.allViews = new Map(), this._register(e(h => {
      this.filterValue = h, this.onFilterChanged(h);
    })), this._register(this.viewContainerModel.onDidChangeActiveViewDescriptors(() => {
      this.updateAllViews(this.viewContainerModel.activeViewDescriptors);
    }));
  }
  updateAllViews(t) {
    t.forEach(e => {
      const n = this.getFilterOn(e);
      n && (this.allViews.has(n) || this.allViews.set(n, new Map()), this.allViews.get(n).set(e.id, e), this.filterValue && !this.filterValue.includes(n) && this.panes.find(i => i.id === e.id) && this.viewContainerModel.setVisible(e.id, !1));
    });
  }
  addConstantViewDescriptors(t) {
    t.forEach(e => this.constantViewDescriptors.set(e.id, e));
  }
  onFilterChanged(t) {
    this.allViews.size === 0 && this.updateAllViews(this.viewContainerModel.activeViewDescriptors), this.getViewsNotForTarget(t).forEach(e => this.viewContainerModel.setVisible(e.id, !1)), this.getViewsForTarget(t).forEach(e => this.viewContainerModel.setVisible(e.id, !0));
  }
  getViewsForTarget(t) {
    const e = [];
    for (let n = 0; n < t.length; n++) this.allViews.has(t[n]) && e.push(...Array.from(this.allViews.get(t[n]).values()));
    return e;
  }
  getViewsNotForTarget(t) {
    const e = this.allViews.keys();
    let n = e.next(),
      i = [];
    for (; !n.done;) {
      let r = !1;
      t.forEach(s => {
        n.value === s && (r = !0);
      }), r || (i = i.concat(this.getViewsForTarget([n.value]))), n = e.next();
    }
    return i;
  }
  onDidAddViewDescriptors(t) {
    const e = super.onDidAddViewDescriptors(t);
    for (let n = 0; n < t.length; n++) this.constantViewDescriptors.has(t[n].viewDescriptor.id) && e[n].setExpanded(!1);
    return this.allViews.size === 0 && this.updateAllViews(this.viewContainerModel.activeViewDescriptors), e;
  }
  openView(t, e) {
    const n = super.openView(t, e);
    if (n) {
      const i = Array.from(this.allViews.entries()).find(r => r[1].has(t));
      i && !this.filterValue?.includes(i[0]) && this.setFilter(i[1].get(t));
    }
    return n;
  }
};
$Qs = Ae([F(2, fi), F(3, Td), F(4, yi), F(5, _n), F(6, Ul), F(7, Og), F(8, nd), F(9, kr), F(10, KS), F(11, Ni)], $Qs), ug(), dk(), yX(), Nd(), $o(), id(), Iv(), r7(), YT();
var LQc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.viewDescriptorService = t, this.paneCompositeService = e, this.contextKeyService = n, this.layoutService = i, this.editorService = r, this._onDidChangeViewVisibility = this._register(new Ze()), this.onDidChangeViewVisibility = this._onDidChangeViewVisibility.event, this._onDidChangeViewContainerVisibility = this._register(new Ze()), this.onDidChangeViewContainerVisibility = this._onDidChangeViewContainerVisibility.event, this._onDidChangeFocusedView = this._register(new Ze()), this.onDidChangeFocusedView = this._onDidChangeFocusedView.event, this.viewContainerDisposables = this._register(new ua()), this.workbenchCommandRegistry = s, this.viewDisposable = new Map(), this.enabledViewContainersContextKeys = new Map(), this.visibleViewContextKeys = new Map(), this.viewPaneContainers = new Map(), this._register(On(() => {
      this.viewDisposable.forEach(o => o.dispose()), this.viewDisposable.clear();
    })), this.viewDescriptorService.viewContainers.forEach(o => this.onDidRegisterViewContainer(o, this.viewDescriptorService.getViewContainerLocation(o))), this._register(this.viewDescriptorService.onDidChangeViewContainers(({
      added: o,
      removed: a
    }) => this.onDidChangeContainers(o, a))), this._register(this.viewDescriptorService.onDidChangeContainerLocation(({
      viewContainer: o,
      from: a,
      to: l
    }) => this.onDidChangeContainerLocation(o, a, l))), this._register(this.paneCompositeService.onDidPaneCompositeOpen(o => this._onDidChangeViewContainerVisibility.fire({
      id: o.composite.getId(),
      visible: !0,
      location: o.viewContainerLocation
    }))), this._register(this.paneCompositeService.onDidPaneCompositeClose(o => this._onDidChangeViewContainerVisibility.fire({
      id: o.composite.getId(),
      visible: !1,
      location: o.viewContainerLocation
    }))), this.focusedViewContextKey = s7.bindTo(n);
  }
  onViewsAdded(t) {
    for (const e of t) this.onViewsVisibilityChanged(e, e.isBodyVisible());
  }
  onViewsVisibilityChanged(t, e) {
    this.getOrCreateActiveViewContextKey(t).set(e), this._onDidChangeViewVisibility.fire({
      id: t.id,
      visible: e
    });
  }
  onViewsRemoved(t) {
    for (const e of t) this.onViewsVisibilityChanged(e, !1);
  }
  getOrCreateActiveViewContextKey(t) {
    const e = db0(t.id);
    let n = this.visibleViewContextKeys.get(e);
    return n || (n = new pn(e, !1).bindTo(this.contextKeyService), this.visibleViewContextKeys.set(e, n)), n;
  }
  onDidChangeContainers(t, e) {
    for (const {
      container: n,
      location: i
    } of e) this.onDidDeregisterViewContainer(n, i);
    for (const {
      container: n,
      location: i
    } of t) this.onDidRegisterViewContainer(n, i);
  }
  onDidRegisterViewContainer(t, e) {
    this.registerPaneComposite(t, e);
    const n = new Pt(),
      i = this.viewDescriptorService.getViewContainerModel(t);
    this.onViewDescriptorsAdded(i.allViewDescriptors, t), n.add(i.onDidChangeAllViewDescriptors(({
      added: r,
      removed: s
    }) => {
      this.onViewDescriptorsAdded(r, t), this.onViewDescriptorsRemoved(s);
    })), this.updateViewContainerEnablementContextKey(t), n.add(i.onDidChangeActiveViewDescriptors(() => this.updateViewContainerEnablementContextKey(t))), n.add(this.registerOpenViewContainerAction(t)), this.viewContainerDisposables.set(t.id, n);
  }
  onDidDeregisterViewContainer(t, e) {
    this.deregisterPaneComposite(t, e), this.viewContainerDisposables.deleteAndDispose(t.id);
  }
  onDidChangeContainerLocation(t, e, n) {
    this.deregisterPaneComposite(t, e), this.registerPaneComposite(t, n), this.layoutService.isVisible(HQs(n)) && this.viewDescriptorService.getViewContainersByLocation(n).filter(i => this.isViewContainerActive(i.id)).length === 1 && this.openViewContainer(t.id);
  }
  onViewDescriptorsAdded(t, e) {
    if (this.viewDescriptorService.getViewContainerLocation(e) !== null) for (const i of t) {
      const r = new Pt();
      r.add(this.registerOpenViewAction(i)), r.add(this.registerFocusViewAction(i, e.title)), r.add(this.registerResetViewLocationAction(i)), this.viewDisposable.set(i, r);
    }
  }
  onViewDescriptorsRemoved(t) {
    for (const e of t) {
      const n = this.viewDisposable.get(e);
      n && (n.dispose(), this.viewDisposable.delete(e));
    }
  }
  updateViewContainerEnablementContextKey(t) {
    let e = this.enabledViewContainersContextKeys.get(t.id);
    e || (e = this.contextKeyService.createKey(OQc(t.id), !1), this.enabledViewContainersContextKeys.set(t.id, e)), e.set(!(t.hideIfEmpty && this.viewDescriptorService.getViewContainerModel(t).activeViewDescriptors.length === 0));
  }
  async openComposite(t, e, n) {
    return this.paneCompositeService.openPaneComposite(t, e, n);
  }
  getComposite(t, e) {
    return this.paneCompositeService.getPaneComposite(t, e);
  }
  isViewContainerVisible(t) {
    const e = this.viewDescriptorService.getViewContainerById(t);
    if (!e) return !1;
    const n = this.viewDescriptorService.getViewContainerLocation(e);
    return n === null ? !1 : this.paneCompositeService.getActivePaneComposite(n)?.getId() === t;
  }
  isViewContainerActive(t) {
    const e = this.viewDescriptorService.getViewContainerById(t);
    return e ? e.hideIfEmpty ? this.viewDescriptorService.getViewContainerModel(e).activeViewDescriptors.length > 0 : !0 : !1;
  }
  getVisibleViewContainer(t) {
    const e = this.paneCompositeService.getActivePaneComposite(t)?.getId();
    return e ? this.viewDescriptorService.getViewContainerById(e) : null;
  }
  getActiveViewPaneContainerWithId(t) {
    const e = this.viewDescriptorService.getViewContainerById(t);
    return e ? this.getActiveViewPaneContainer(e) : null;
  }
  async openViewContainer(t, e) {
    const n = this.viewDescriptorService.getViewContainerById(t);
    if (n) {
      const i = this.viewDescriptorService.getViewContainerLocation(n);
      if (i !== null) return (await this.paneCompositeService.openPaneComposite(t, i, e)) || null;
    }
    return null;
  }
  async closeViewContainer(t) {
    const e = this.viewDescriptorService.getViewContainerById(t);
    if (e) {
      const n = this.viewDescriptorService.getViewContainerLocation(e),
        i = n !== null && this.paneCompositeService.getActivePaneComposite(n);
      if (n !== null) return i ? this.layoutService.setPartHidden(!0, HQs(n)) : void 0;
    }
  }
  isViewVisible(t) {
    return this.getActiveViewWithId(t)?.isBodyVisible() || !1;
  }
  getActiveViewWithId(t) {
    const e = this.viewDescriptorService.getViewContainerByViewId(t);
    if (e) {
      const n = this.getActiveViewPaneContainer(e);
      if (n) return n.getView(t);
    }
    return null;
  }
  getViewWithId(t) {
    const e = this.viewDescriptorService.getViewContainerByViewId(t);
    if (e) {
      const n = this.viewPaneContainers.get(e.id);
      if (n) return n.getView(t);
    }
    return null;
  }
  getFocusedView() {
    const t = this.contextKeyService.getContextKeyValue(s7.key) ?? "";
    return this.viewDescriptorService.getViewDescriptorById(t.toString());
  }
  getFocusedViewName() {
    const t = this.editorService.activeTextEditorControl?.hasTextFocus() ? D(13344, null) : void 0;
    return this.getFocusedView()?.name?.value ?? t ?? "";
  }
  async openView(t, e) {
    const n = this.viewDescriptorService.getViewContainerByViewId(t);
    if (!n || !this.viewDescriptorService.getViewContainerModel(n).activeViewDescriptors.some(s => s.id === t)) return null;
    const i = this.viewDescriptorService.getViewContainerLocation(n),
      r = this.getComposite(n.id, i);
    if (r) {
      const s = await this.openComposite(r.id, i);
      if (s && s.openView) return s.openView(t, e) || null;
      e && s?.focus();
    }
    return null;
  }
  closeView(t) {
    const e = this.viewDescriptorService.getViewContainerByViewId(t);
    if (e) {
      const n = this.getActiveViewPaneContainer(e);
      if (n) {
        const i = n.getView(t);
        if (i) if (n.views.length === 1) {
          const r = this.viewDescriptorService.getViewContainerLocation(e);
          r === 0 ? this.paneCompositeService.hideActivePaneComposite(r) : (r === 1 || r === 2) && this.paneCompositeService.hideActivePaneComposite(r), this.focusedViewContextKey.get() === t && this.focusedViewContextKey.reset();
        } else i.setExpanded(!1);
      }
    }
  }
  getActiveViewPaneContainer(t) {
    const e = this.viewDescriptorService.getViewContainerLocation(t);
    if (e === null) return null;
    const n = this.paneCompositeService.getActivePaneComposite(e);
    return n?.getId() === t.id && n.getViewPaneContainer() || null;
  }
  getViewProgressIndicator(t) {
    const e = this.viewDescriptorService.getViewContainerByViewId(t);
    if (!e) return;
    const n = this.viewPaneContainers.get(e.id);
    if (!n) return;
    const i = n.getView(t);
    if (i) return n.isViewMergedWithContainer() ? this.getViewContainerProgressIndicator(e) : i.getProgressIndicator();
  }
  getViewContainerProgressIndicator(t) {
    const e = this.viewDescriptorService.getViewContainerLocation(t);
    if (e !== null) return this.paneCompositeService.getProgressIndicator(t.id, e);
  }
  registerOpenViewContainerAction(t) {
    const e = new Pt();
    if (t.openCommandActionDescriptor) {
      const {
          id: n,
          mnemonicTitle: i,
          keybindings: r,
          order: s
        } = t.openCommandActionDescriptor ?? {
          id: t.id
        },
        o = t.openCommandActionDescriptor.title ?? t.title,
        a = this;
      if (e.add(this.workbenchCommandRegistry.registerAction2(class extends ln {
        constructor() {
          super({
            id: n,
            get title() {
              const c = a.viewDescriptorService.getViewContainerLocation(t),
                u = typeof o == "string" ? o : o.value,
                d = typeof o == "string" ? o : o.original;
              return c === 0 ? {
                value: D(13345, null, u),
                original: `Show ${d}`
              } : {
                value: D(13346, null, u),
                original: `Toggle ${d}`
              };
            },
            category: Zi.View,
            precondition: ft.has(OQc(t.id)),
            keybinding: r ? {
              ...r,
              weight: 200
            } : void 0,
            f1: !0
          });
        }
        async run(c) {
          const u = c.get(wa),
            d = c.get(KS),
            h = c.get(Td),
            p = c.get(bb),
            f = d.getViewContainerLocation(t);
          switch (f) {
            case 2:
            case 0:
              {
                const g = f === 0 ? "workbench.parts.sidebar" : "workbench.parts.auxiliarybar";
                !p.isViewContainerVisible(t.id) || !h.hasFocus(g) ? await p.openViewContainer(t.id, !0) : u.activeGroup.focus();
                break;
              }
            case 1:
              !p.isViewContainerVisible(t.id) || !h.hasFocus("workbench.parts.panel") ? await p.openViewContainer(t.id, !0) : p.closeViewContainer(t.id);
              break;
          }
        }
      })), i) {
        const l = this.viewDescriptorService.getDefaultViewContainerLocation(t);
        e.add(Gi.appendMenuItem(Nt.MenubarViewMenu, {
          command: {
            id: n,
            title: i
          },
          group: l === 0 ? "3_sidebar" : l === 2 ? "4_auxbar" : "5_panel",
          when: ft.and(ft.has(OQc(t.id)), ft.notEquals(BA.key, !0)),
          order: s ?? Number.MAX_VALUE
        }));
      }
    }
    return e;
  }
  registerOpenViewAction(t) {
    const e = new Pt(),
      n = t.openCommandActionDescriptor?.title ?? t.name,
      i = t.openCommandActionDescriptor?.id ?? `${t.id}.open`,
      r = this;
    if (e.add(this.workbenchCommandRegistry.registerAction2(class extends ln {
      constructor() {
        super({
          id: i,
          get title() {
            const o = r.viewDescriptorService.getViewLocationById(t.id),
              a = typeof n == "string" ? n : n.value,
              l = typeof n == "string" ? n : n.original;
            return o === 0 ? {
              value: D(13347, null, a),
              original: `Show ${l}`
            } : {
              value: D(13348, null, a),
              original: `Toggle ${l}`
            };
          },
          category: Zi.View,
          precondition: ft.has(`${t.id}.active`),
          keybinding: t.openCommandActionDescriptor?.keybindings ? {
            ...t.openCommandActionDescriptor.keybindings,
            weight: 200
          } : void 0,
          f1: t.openCommandActionDescriptor ? !0 : void 0,
          metadata: {
            description: D(13349, null, t.name.value),
            args: [{
              name: "options",
              schema: {
                type: "object",
                properties: {
                  preserveFocus: {
                    type: "boolean",
                    default: !1,
                    description: D(13350, null)
                  }
                }
              }
            }]
          }
        });
      }
      async run(o, a) {
        const l = o.get(wa),
          c = o.get(KS),
          u = o.get(Td),
          d = o.get(bb),
          h = o.get(Dr);
        if (s7.getValue(h) === t.id && !a?.preserveFocus) {
          const f = c.getViewLocationById(t.id);
          c.getViewLocationById(t.id) === 0 ? l.activeGroup.focus() : f !== null && u.setPartHidden(!0, HQs(f));
        } else await d.openView(t.id, !a?.preserveFocus);
      }
    })), t.openCommandActionDescriptor?.mnemonicTitle) {
      const s = this.viewDescriptorService.getDefaultContainerById(t.id);
      if (s) {
        const o = this.viewDescriptorService.getDefaultViewContainerLocation(s),
          a = t.id === "terminal";
        e.add(Gi.appendMenuItem(Nt.MenubarViewMenu, {
          command: {
            id: i,
            title: t.openCommandActionDescriptor.mnemonicTitle
          },
          group: o === 0 ? "3_sidebar" : o === 2 ? "4_auxbar" : "5_panel",
          when: ft.and(ft.has(`${t.id}.active`), a ? void 0 : ft.notEquals(BA.key, !0)),
          order: t.openCommandActionDescriptor.order ?? Number.MAX_VALUE
        }));
      }
    }
    return e;
  }
  registerFocusViewAction(t, e) {
    const n = t.focusCommand ? t.focusCommand.id : `${t.id}.focus`;
    return this.workbenchCommandRegistry.registerAction2(class extends ln {
      constructor() {
        const r = xt(13351, "Focus on {0} View", t.name.value);
        super({
          id: n,
          title: r,
          category: e,
          menu: [{
            id: Nt.CommandPalette,
            when: t.when ?? void 0
          }],
          keybinding: {
            when: ft.has(`${t.id}.active`),
            weight: 200,
            primary: t.focusCommand?.keybindings?.primary,
            secondary: t.focusCommand?.keybindings?.secondary,
            linux: t.focusCommand?.keybindings?.linux,
            mac: t.focusCommand?.keybindings?.mac,
            win: t.focusCommand?.keybindings?.win
          },
          metadata: {
            description: r.value,
            args: [{
              name: "focusOptions",
              description: "Focus Options",
              schema: {
                type: "object",
                properties: {
                  preserveFocus: {
                    type: "boolean",
                    default: !1
                  }
                }
              }
            }]
          }
        });
      }
      run(r, s) {
        r.get(bb).openView(t.id, !s?.preserveFocus);
      }
    });
  }
  registerResetViewLocationAction(t) {
    return this.workbenchCommandRegistry.registerAction2(class extends ln {
      constructor() {
        super({
          id: `${t.id}.resetViewLocation`,
          title: xt(13352, "Reset Location"),
          menu: [{
            id: Nt.ViewTitleContext,
            when: ft.and(ft.equals("view", t.id), ft.equals(`${t.id}.defaultViewLocation`, !1)),
            group: "1_hide",
            order: 2
          }]
        });
      }
      run(n) {
        const i = n.get(KS),
          r = i.getDefaultContainerById(t.id),
          s = i.getViewContainerModel(r);
        if (r.hideIfEmpty && s.visibleViewDescriptors.length === 0) {
          const o = i.getDefaultViewContainerLocation(r);
          i.moveViewContainerToLocation(r, o, void 0, this.desc.id);
        }
        i.moveViewsToContainer([t], r, void 0, this.desc.id), n.get(bb).openView(t.id, !0);
      }
    });
  }
  registerPaneComposite(t, e) {
    const n = this;
    let i = class extends pjc {
      constructor(r, s, o, a, l, c) {
        super(t.id, s, o, a, l, c, r);
      }
      createViewPaneContainer(r) {
        const s = this._register(new Pt()),
          o = n.createViewPaneContainer(r, t, e, s, this.instantiationService);
        return o instanceof $Qs || s.add(sn.any(o.onDidAddViews, o.onDidRemoveViews, o.onTitleAreaUpdate)(() => {
          this.updateTitleArea();
        })), o;
      }
    };
    i = Ae([F(0, kr), F(1, yi), F(2, _n), F(3, Ul), F(4, Og), F(5, nd)], i), Ui.as(cLb(e)).registerPaneComposite(aGE.create(i, t.id, typeof t.title == "string" ? t.title : t.title.value, Zo(t.icon) ? t.icon : void 0, t.order, t.requestedIndex, t.icon instanceof st ? t.icon : void 0));
  }
  deregisterPaneComposite(t, e) {
    Ui.as(cLb(e)).deregisterPaneComposite(t.id);
  }
  createViewPaneContainer(t, e, n, i, r) {
    const s = r.createInstance(e.ctorDescriptor.ctor, ...(e.ctorDescriptor.staticArguments || []));
    return this.viewPaneContainers.set(s.getId(), s), i.add(On(() => this.viewPaneContainers.delete(s.getId()))), i.add(s.onDidAddViews(o => this.onViewsAdded(o))), i.add(s.onDidChangeViewVisibility(o => this.onViewsVisibilityChanged(o, o.isBodyVisible()))), i.add(s.onDidRemoveViews(o => this.onViewsRemoved(o))), i.add(s.onDidFocusView(o => {
      this.focusedViewContextKey.get() !== o.id && (this.focusedViewContextKey.set(o.id), this._onDidChangeFocusedView.fire());
    })), i.add(s.onDidBlurView(o => {
      this.focusedViewContextKey.get() === o.id && (this.focusedViewContextKey.reset(), this._onDidChangeFocusedView.fire());
    })), s;
  }
};
LQc = Ae([F(0, KS), F(1, jO), F(2, Dr), F(3, Td), F(4, mr), F(5, yV)], LQc);
function OQc(t) {
  return `viewContainer.${t}.enabled`;
}
function cLb(t) {
  switch (t) {
    case 2:
      return cQe.Auxiliary;
    case 1:
      return cQe.Panels;
    case 0:
    default:
      return cQe.Viewlets;
  }
}
function HQs(t) {
  switch (t) {
    case 2:
      return "workbench.parts.auxiliarybar";
    case 1:
      return "workbench.parts.panel";
    case 0:
    default:
      return "workbench.parts.sidebar";
  }
}
Cn(bb, LQc, 0), ho();