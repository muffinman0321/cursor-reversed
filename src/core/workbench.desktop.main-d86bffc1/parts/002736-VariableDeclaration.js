var MQ = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.editorService = e, this.editorGroupService = t, this.contextService = n, this.storageService = i, this.configurationService = r, this.fileService = s, this.workspacesService = o, this.instantiationService = a, this.layoutService = c, this.contextKeyService = l, this.logService = u, this.activeEditorListeners = this._register(new We()), this.lastActiveEditor = void 0, this._onDidChangeEditorNavigationStack = this._register(new be()), this.onDidChangeEditorNavigationStack = this._onDidChangeEditorNavigationStack.event, this.defaultScopedEditorNavigationStack = void 0, this.editorGroupScopedNavigationStacks = new Map(), this.editorScopedNavigationStacks = new Map(), this.editorNavigationScope = 0, this.recentlyUsedEditorsStack = void 0, this.recentlyUsedEditorsStackIndex = 0, this.recentlyUsedEditorsInGroupStack = void 0, this.recentlyUsedEditorsInGroupStackIndex = 0, this.navigatingInRecentlyUsedEditorsStack = !1, this.navigatingInRecentlyUsedEditorsInGroupStack = !1, this.recentlyClosedEditors = [], this.ignoreEditorCloseEvent = !1, this.history = void 0, this.editorHistoryListeners = this._register(new fo()), this.resourceExcludeMatcher = this._register(new k9e(rn, () => {
      const h = this._register(this.instantiationService.createInstance(PZ, p => Jer(p ? this.configurationService.getValue({
        resource: p
      }) : this.configurationService.getValue()) || Object.create(null), p => p.affectsConfiguration(xos) || p.affectsConfiguration(UEo)));
      return this._register(h.onExpressionChange(() => this.removeExcludedFromHistory())), h;
    })), this.editorHelper = this.instantiationService.createInstance(k0r), this.canNavigateBackContextKey = new Mt("canNavigateBack", !1, k(12839, null)).bindTo(this.contextKeyService), this.canNavigateForwardContextKey = new Mt("canNavigateForward", !1, k(12840, null)).bindTo(this.contextKeyService), this.canNavigateBackInNavigationsContextKey = new Mt("canNavigateBackInNavigationLocations", !1, k(12841, null)).bindTo(this.contextKeyService), this.canNavigateForwardInNavigationsContextKey = new Mt("canNavigateForwardInNavigationLocations", !1, k(12842, null)).bindTo(this.contextKeyService), this.canNavigateToLastNavigationLocationContextKey = new Mt("canNavigateToLastNavigationLocation", !1, k(12843, null)).bindTo(this.contextKeyService), this.canNavigateBackInEditsContextKey = new Mt("canNavigateBackInEditLocations", !1, k(12844, null)).bindTo(this.contextKeyService), this.canNavigateForwardInEditsContextKey = new Mt("canNavigateForwardInEditLocations", !1, k(12845, null)).bindTo(this.contextKeyService), this.canNavigateToLastEditLocationContextKey = new Mt("canNavigateToLastEditLocation", !1, k(12846, null)).bindTo(this.contextKeyService), this.canReopenClosedEditorContextKey = new Mt("canReopenClosedEditor", !1, k(12847, null)).bindTo(this.contextKeyService), this.registerListeners(), this.editorService.activeEditorPane && this.onDidActiveEditorChange();
  }
  getRecentLocations(e = 100) {
    return this.getStack().getRecentLocations(e);
  }
  registerListeners() {
    this.registerMouseNavigationListener(), this._register(this.editorService.onDidActiveEditorChange(() => this.onDidActiveEditorChange())), this._register(this.editorService.onDidOpenEditorFail(e => this.remove(e.editor))), this._register(this.editorService.onDidCloseEditor(e => this.onDidCloseEditor(e))), this._register(this.editorService.onDidMostRecentlyActiveEditorsChange(() => this.handleEditorEventInRecentEditorsStack())), this._register(this.editorGroupService.onDidRemoveGroup(e => this.onDidRemoveGroup(e))), this._register(this.fileService.onDidFilesChange(e => this.onDidFilesChange(e))), this._register(this.fileService.onDidRunOperation(e => this.onDidFilesChange(e))), this._register(this.storageService.onWillSaveState(() => this.saveState())), this.registerEditorNavigationScopeChangeListener(), this._register(this.onDidChangeEditorNavigationStack(() => this.updateContextKeys())), this._register(this.editorGroupService.onDidChangeActiveGroup(() => this.updateContextKeys()));
  }
  onDidCloseEditor(e) {
    this.handleEditorCloseEventInHistory(e), this.handleEditorCloseEventInReopen(e);
  }
  registerMouseNavigationListener() {
    const e = this._register(new We()),
      t = () => {
        e.clear(), this.configurationService.getValue(MQ.MOUSE_NAVIGATION_SETTING) && this._register(It.runAndSubscribe(this.layoutService.onDidAddContainer, ({
          container: n,
          disposables: i
        }) => {
          const r = i.add(new We());
          r.add(Yt(n, On.MOUSE_DOWN, s => this.onMouseDownOrUp(s, !0))), r.add(Yt(n, On.MOUSE_UP, s => this.onMouseDownOrUp(s, !1))), e.add(r);
        }, {
          container: this.layoutService.mainContainer,
          disposables: this._store
        }));
      };
    this._register(this.configurationService.onDidChangeConfiguration(n => {
      n.affectsConfiguration(MQ.MOUSE_NAVIGATION_SETTING) && t();
    })), t();
  }
  onMouseDownOrUp(e, t) {
    switch (e.button) {
      case 3:
        Xc.stop(e), t && this.goBack();
        break;
      case 4:
        Xc.stop(e), t && this.goForward();
        break;
    }
  }
  onDidRemoveGroup(e) {
    this.handleEditorGroupRemoveInNavigationStacks(e);
  }
  onDidActiveEditorChange() {
    const e = this.editorGroupService.activeGroup,
      t = e.activeEditorPane;
    if (!(this.lastActiveEditor && this.editorHelper.matchesEditorIdentifier(this.lastActiveEditor, t))) {
      if (this.lastActiveEditor = t?.input ? {
        editor: t.input,
        groupId: t.group.id
      } : void 0, this.activeEditorListeners.clear(), !t?.group.isTransient(t.input)) this.handleActiveEditorChange(e, t);else {
        this.logService.trace(`[History]: ignoring transient editor change until becoming non-transient (editor: ${t.input?.resource?.toString()}})`);
        const n = e.onDidModelChange(i => {
          i.kind === 12 && i.editor === t.input && !t.group.isTransient(t.input) && (n.dispose(), this.handleActiveEditorChange(e, t));
        });
        this.activeEditorListeners.add(n);
      }
      Zwn(t) && this.activeEditorListeners.add(t.onDidChangeSelection(n => {
        t.group.isTransient(t.input) ? this.logService.trace(`[History]: ignoring transient editor selection change (editor: ${t.input?.resource?.toString()}})`) : this.handleActiveEditorSelectionChangeEvent(e, t, n);
      })), this.updateContextKeys();
    }
  }
  onDidFilesChange(e) {
    e instanceof $9e ? e.gotDeleted() && this.remove(e) : e.isOperation(1) ? this.remove(e) : e.isOperation(2) && e.target.isFile && this.move(e);
  }
  handleActiveEditorChange(e, t) {
    this.handleActiveEditorChangeInHistory(t), this.handleActiveEditorChangeInNavigationStacks(e, t);
  }
  handleActiveEditorSelectionChangeEvent(e, t, n) {
    this.handleActiveEditorSelectionChangeInNavigationStacks(e, t, n);
  }
  move(e) {
    this.moveInHistory(e), this.moveInEditorNavigationStacks(e);
  }
  remove(e) {
    this.removeFromHistory(e), this.removeFromEditorNavigationStacks(e), this.removeFromRecentlyClosedEditors(e), this.removeFromRecentlyOpened(e);
  }
  removeFromRecentlyOpened(e) {
    let t;
    oy(e) ? t = Cd.getOriginalUri(e) : e instanceof $9e || (t = e.resource), t && this.workspacesService.removeRecentlyOpened([t]);
  }
  clear() {
    this.clearRecentlyOpened(), this.clearEditorNavigationStacks(), this.recentlyClosedEditors = [], this.updateContextKeys();
  }
  updateContextKeys() {
    this.contextKeyService.bufferChangeEvents(() => {
      const e = this.getStack();
      this.canNavigateBackContextKey.set(e.canGoBack(0)), this.canNavigateForwardContextKey.set(e.canGoForward(0)), this.canNavigateBackInNavigationsContextKey.set(e.canGoBack(2)), this.canNavigateForwardInNavigationsContextKey.set(e.canGoForward(2)), this.canNavigateToLastNavigationLocationContextKey.set(e.canGoLast(2)), this.canNavigateBackInEditsContextKey.set(e.canGoBack(1)), this.canNavigateForwardInEditsContextKey.set(e.canGoForward(1)), this.canNavigateToLastEditLocationContextKey.set(e.canGoLast(1)), this.canReopenClosedEditorContextKey.set(this.recentlyClosedEditors.length > 0);
    });
  }
  registerEditorNavigationScopeChangeListener() {
    const e = () => {
      this.disposeEditorNavigationStacks();
      const t = this.configurationService.getValue(MQ.NAVIGATION_SCOPE_SETTING);
      t === "editorGroup" ? this.editorNavigationScope = 1 : t === "editor" ? this.editorNavigationScope = 2 : this.editorNavigationScope = 0;
    };
    this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration(MQ.NAVIGATION_SCOPE_SETTING) && e();
    })), e();
  }
  getStack(e = this.editorGroupService.activeGroup, t = e.activeEditor) {
    switch (this.editorNavigationScope) {
      case 2:
        {
          if (!t) return new oFS();
          let n = this.editorScopedNavigationStacks.get(e.id);
          n || (n = new Map(), this.editorScopedNavigationStacks.set(e.id, n));
          let i = n.get(t)?.stack;
          if (!i) {
            const r = new We();
            i = r.add(this.instantiationService.createInstance(jqn, 2)), r.add(i.onDidChange(() => this._onDidChangeEditorNavigationStack.fire())), n.set(t, {
              stack: i,
              disposable: r
            });
          }
          return i;
        }
      case 1:
        {
          let n = this.editorGroupScopedNavigationStacks.get(e.id)?.stack;
          if (!n) {
            const i = new We();
            n = i.add(this.instantiationService.createInstance(jqn, 1)), i.add(n.onDidChange(() => this._onDidChangeEditorNavigationStack.fire())), this.editorGroupScopedNavigationStacks.set(e.id, {
              stack: n,
              disposable: i
            });
          }
          return n;
        }
      case 0:
        return this.defaultScopedEditorNavigationStack || (this.defaultScopedEditorNavigationStack = this._register(this.instantiationService.createInstance(jqn, 0)), this._register(this.defaultScopedEditorNavigationStack.onDidChange(() => this._onDidChangeEditorNavigationStack.fire()))), this.defaultScopedEditorNavigationStack;
    }
  }
  goForward(e) {
    return this.getStack().goForward(e);
  }
  goBack(e) {
    return this.getStack().goBack(e);
  }
  goPrevious(e) {
    return this.getStack().goPrevious(e);
  }
  goLast(e) {
    return this.getStack().goLast(e);
  }
  handleActiveEditorChangeInNavigationStacks(e, t) {
    this.getStack(e, t?.input).handleActiveEditorChange(t);
  }
  handleActiveEditorSelectionChangeInNavigationStacks(e, t, n) {
    this.getStack(e, t.input).handleActiveEditorSelectionChange(t, n);
  }
  handleEditorCloseEventInHistory(e) {
    const t = this.editorScopedNavigationStacks.get(e.groupId);
    if (t) {
      const n = t.get(e.editor);
      n && (n.disposable.dispose(), t.delete(e.editor)), t.size === 0 && this.editorScopedNavigationStacks.delete(e.groupId);
    }
  }
  handleEditorGroupRemoveInNavigationStacks(e) {
    this.defaultScopedEditorNavigationStack?.remove(e.id);
    const t = this.editorGroupScopedNavigationStacks.get(e.id);
    t && (t.disposable.dispose(), this.editorGroupScopedNavigationStacks.delete(e.id));
  }
  clearEditorNavigationStacks() {
    this.withEachEditorNavigationStack(e => e.clear());
  }
  removeFromEditorNavigationStacks(e) {
    this.withEachEditorNavigationStack(t => t.remove(e));
  }
  moveInEditorNavigationStacks(e) {
    this.withEachEditorNavigationStack(t => t.move(e));
  }
  withEachEditorNavigationStack(e) {
    this.defaultScopedEditorNavigationStack && e(this.defaultScopedEditorNavigationStack);
    for (const [, t] of this.editorGroupScopedNavigationStacks) e(t.stack);
    for (const [, t] of this.editorScopedNavigationStacks) for (const [, n] of t) e(n.stack);
  }
  disposeEditorNavigationStacks() {
    this.defaultScopedEditorNavigationStack?.dispose(), this.defaultScopedEditorNavigationStack = void 0;
    for (const [, e] of this.editorGroupScopedNavigationStacks) e.disposable.dispose();
    this.editorGroupScopedNavigationStacks.clear();
    for (const [, e] of this.editorScopedNavigationStacks) for (const [, t] of e) t.disposable.dispose();
    this.editorScopedNavigationStacks.clear();
  }
  openNextRecentlyUsedEditor(e) {
    const [t, n] = this.ensureRecentlyUsedStack(i => i - 1, e);
    return this.doNavigateInRecentlyUsedEditorsStack(t[n], e);
  }
  openPreviouslyUsedEditor(e) {
    const [t, n] = this.ensureRecentlyUsedStack(i => i + 1, e);
    return this.doNavigateInRecentlyUsedEditorsStack(t[n], e);
  }
  async doNavigateInRecentlyUsedEditorsStack(e, t) {
    if (e) {
      const n = typeof t != "number" || !this.editorGroupService.getGroup(t);
      n ? this.navigatingInRecentlyUsedEditorsStack = !0 : this.navigatingInRecentlyUsedEditorsInGroupStack = !0;
      const i = this.editorGroupService.getGroup(e.groupId) ?? this.editorGroupService.activeGroup;
      try {
        await i.openEditor(e.editor);
      } finally {
        n ? this.navigatingInRecentlyUsedEditorsStack = !1 : this.navigatingInRecentlyUsedEditorsInGroupStack = !1;
      }
    }
  }
  ensureRecentlyUsedStack(e, t) {
    let n, i;
    const r = typeof t == "number" ? this.editorGroupService.getGroup(t) : void 0;
    r ? (n = this.recentlyUsedEditorsInGroupStack || r.getEditors(0).map(o => ({
      groupId: r.id,
      editor: o
    })), i = this.recentlyUsedEditorsInGroupStackIndex) : (n = this.recentlyUsedEditorsStack || this.editorService.getEditors(0), i = this.recentlyUsedEditorsStackIndex);
    let s = e(i);
    return s < 0 ? s = 0 : s > n.length - 1 && (s = n.length - 1), r ? (this.recentlyUsedEditorsInGroupStack = n, this.recentlyUsedEditorsInGroupStackIndex = s) : (this.recentlyUsedEditorsStack = n, this.recentlyUsedEditorsStackIndex = s), [n, s];
  }
  handleEditorEventInRecentEditorsStack() {
    this.navigatingInRecentlyUsedEditorsStack || (this.recentlyUsedEditorsStack = void 0, this.recentlyUsedEditorsStackIndex = 0), this.navigatingInRecentlyUsedEditorsInGroupStack || (this.recentlyUsedEditorsInGroupStack = void 0, this.recentlyUsedEditorsInGroupStackIndex = 0);
  }
  handleEditorCloseEventInReopen(e) {
    if (this.ignoreEditorCloseEvent) return;
    const {
      editor: t,
      context: n
    } = e;
    if (n === qV.REPLACE || n === qV.MOVE) return;
    const i = t.toUntyped();
    if (!i) return;
    const r = [],
      s = Cd.getOriginalUri(t, {
        supportSideBySide: Qd.BOTH
      });
    Ae.isUri(s) ? r.push(s) : s && r.push(...id([s.primary, s.secondary])), this.removeFromRecentlyClosedEditors(t), this.recentlyClosedEditors.push({
      editorId: t.editorId,
      editor: i,
      resource: Cd.getOriginalUri(t),
      associatedResources: r,
      index: e.index,
      sticky: e.sticky
    }), this.recentlyClosedEditors.length > MQ.MAX_RECENTLY_CLOSED_EDITORS && this.recentlyClosedEditors.shift(), this.canReopenClosedEditorContextKey.set(!0);
  }
  async reopenLastClosedEditor() {
    const e = this.recentlyClosedEditors.pop();
    let t;
    return e && (t = this.doReopenLastClosedEditor(e)), this.canReopenClosedEditorContextKey.set(this.recentlyClosedEditors.length > 0), t;
  }
  async doReopenLastClosedEditor(e) {
    const t = {
      pinned: !0,
      sticky: e.sticky,
      index: e.index,
      ignoreError: !0
    };
    (e.sticky && !this.editorGroupService.activeGroup.isSticky(e.index) || !e.sticky && this.editorGroupService.activeGroup.isSticky(e.index)) && (t.index = void 0);
    let n;
    if (!this.editorGroupService.activeGroup.contains(e.editor)) {
      this.ignoreEditorCloseEvent = !0;
      try {
        n = await this.editorService.openEditor({
          ...e.editor,
          options: {
            ...e.editor.options,
            ...t
          }
        });
      } finally {
        this.ignoreEditorCloseEvent = !1;
      }
    }
    n || (Ves(this.recentlyClosedEditors, e), this.reopenLastClosedEditor());
  }
  removeFromRecentlyClosedEditors(e) {
    this.recentlyClosedEditors = this.recentlyClosedEditors.filter(t => oy(e) && t.editorId !== e.editorId ? !0 : !(t.resource && this.editorHelper.matchesFile(t.resource, e) || t.associatedResources.some(n => this.editorHelper.matchesFile(n, e)))), this.canReopenClosedEditorContextKey.set(this.recentlyClosedEditors.length > 0);
  }
  handleActiveEditorChangeInHistory(e) {
    const t = e?.input;
    !t || t.isDisposed() || !this.includeInHistory(t) || this.addToHistory(t);
  }
  addToHistory(e) {
    this.removeFromHistory(e), this.doAddToHistory(e);
  }
  doAddToHistory(e, t = !0) {
    this.ensureHistoryLoaded(this.history);
    const n = this.editorHelper.preferResourceEditorInput(e);
    n && (t ? this.history.unshift(n) : this.history.push(n), this.history.length > MQ.MAX_HISTORY_ITEMS && this.editorHelper.clearOnEditorDispose(this.history.pop(), this.editorHistoryListeners), oy(e) && this.editorHelper.onEditorDispose(e, () => this.updateHistoryOnEditorDispose(n), this.editorHistoryListeners));
  }
  updateHistoryOnEditorDispose(e) {
    if (oy(e)) {
      if (!Qul(e)) this.removeFromHistory(e);else {
        const t = [],
          n = e.primary.matches(e.secondary) ? [e.primary] : [e.primary, e.secondary];
        for (const i of n) {
          const r = this.editorHelper.preferResourceEditorInput(i);
          A$(r) && this.includeInHistory(r) && t.push(r);
        }
        this.replaceInHistory(e, ...t);
      }
    } else this.includeInHistory(e) || this.removeFromHistory(e);
  }
  includeInHistory(e) {
    return oy(e) ? !(e instanceof eS) : !this.resourceExcludeMatcher.value.matches(e.resource);
  }
  removeExcludedFromHistory() {
    this.ensureHistoryLoaded(this.history), this.history = this.history.filter(e => {
      const t = this.includeInHistory(e);
      return t || this.editorHelper.clearOnEditorDispose(e, this.editorHistoryListeners), t;
    });
  }
  moveInHistory(e) {
    e.isOperation(2) && this.removeFromHistory(e) && this.addToHistory({
      resource: e.target.resource
    });
  }
  removeFromHistory(e) {
    let t = !1;
    return this.ensureHistoryLoaded(this.history), this.history = this.history.filter(n => {
      const i = this.editorHelper.matchesEditor(e, n);
      return i && (this.editorHelper.clearOnEditorDispose(e, this.editorHistoryListeners), t = !0), !i;
    }), t;
  }
  replaceInHistory(e, ...t) {
    this.ensureHistoryLoaded(this.history);
    let n = !1;
    const i = [];
    for (const r of this.history) this.editorHelper.matchesEditor(e, r) ? (this.editorHelper.clearOnEditorDispose(e, this.editorHistoryListeners), n || (i.push(...t), n = !0)) : t.some(s => this.editorHelper.matchesEditor(s, r)) || i.push(r);
    n || i.push(...t), this.history = i;
  }
  clearRecentlyOpened() {
    this.history = [], this.editorHistoryListeners.clearAndDisposeAll();
  }
  getHistory() {
    return this.ensureHistoryLoaded(this.history), this.history;
  }
  ensureHistoryLoaded(e) {
    if (!this.history) {
      this.history = [];
      for (const t of this.loadHistoryFromStorage()) this.includeInHistory(t) && this.doAddToHistory(t, !1);
      this.editorGroupService.isReady ? this.loadHistory() : (async () => (await this.editorGroupService.whenReady, this.loadHistory()))();
    }
  }
  loadHistory() {
    const e = [...this.editorService.getEditors(0)].reverse(),
      t = new Set();
    for (const {
      editor: n
    } of e) if (this.includeInHistory(n)) {
      if (n.resource) {
        const i = `${n.resource.toString()}/${n.editorId}`;
        if (t.has(i)) continue;
        t.add(i);
      }
      this.addToHistory(n);
    }
  }
  loadHistoryFromStorage() {
    const e = [],
      t = this.storageService.get(MQ.HISTORY_STORAGE_KEY, 1);
    if (t) try {
      const n = JSON.parse(t);
      for (const i of n) if (!(!i.editor || !i.editor.resource)) try {
        e.push({
          ...i.editor,
          resource: typeof i.editor.resource == "string" ? Ae.parse(i.editor.resource) : Ae.from(i.editor.resource)
        });
      } catch (r) {
        Vr(r);
      }
    } catch (n) {
      Vr(n);
    }
    return e;
  }
  saveState() {
    if (!this.history) return;
    const e = [];
    for (const t of this.history) oy(t) || !A$(t) || e.push({
      editor: {
        ...t,
        resource: t.resource.toString()
      }
    });
    this.storageService.store(MQ.HISTORY_STORAGE_KEY, JSON.stringify(e), 1, 1);
  }
  getLastActiveWorkspaceRoot(e, t) {
    const n = this.contextService.getWorkspace().folders;
    if (n.length !== 0) {
      if (n.length === 1) {
        const i = n[0].uri;
        return (!e || i.scheme === e) && (!t || i.authority === t) ? i : void 0;
      }
      for (const i of this.getHistory()) {
        if (oy(i) || e && i.resource.scheme !== e || t && i.resource.authority !== t) continue;
        const r = this.contextService.getWorkspaceFolder(i.resource);
        if (r) return r.uri;
      }
      for (const i of n) {
        const r = i.uri;
        if ((!e || r.scheme === e) && (!t || r.authority === t)) return r;
      }
    }
  }
  getLastActiveFile(e, t) {
    for (const n of this.getHistory()) {
      let i;
      if (oy(n) ? i = Cd.getOriginalUri(n, {
        filterByScheme: e
      }) : i = n.resource, i && i.scheme === e && (!t || i.authority === t)) return i;
    }
  }
  dispose() {
    super.dispose();
    for (const [, e] of this.editorGroupScopedNavigationStacks) e.disposable.dispose();
    for (const [, e] of this.editorScopedNavigationStacks) for (const [, t] of e) t.disposable.dispose();
  }
};
MQ.MOUSE_NAVIGATION_SETTING = "workbench.editor.mouseBackForwardToNavigate", MQ.NAVIGATION_SCOPE_SETTING = "workbench.editor.navigationScope", MQ.MAX_RECENTLY_CLOSED_EDITORS = 20, MQ.MAX_HISTORY_ITEMS = 200, MQ.HISTORY_STORAGE_KEY = "history.entries", MQ = re([C(0, hn), C(1, ys), C(2, ei), C(3, _n), C(4, qt), C(5, Mi), C(6, JD), C(7, wt), C(8, Vc), C(9, Tn), C(10, Gn)], MQ), un(h0, MQ, 0);
var Yfm = class {
    constructor(e, t, n) {
      this.editorIdentifier = e, this.selection = t, this.reason = n;
    }
    justifiesNewNavigationEntry(e) {
      if (this.editorIdentifier.groupId !== e.editorIdentifier.groupId || !this.editorIdentifier.editor.matches(e.editorIdentifier.editor) || !this.selection || !e.selection) return !0;
      const t = this.selection.compare(e.selection);
      return t === 2 && (e.reason === 4 || e.reason === 5) ? !0 : t === 3;
    }
  },
  jqn = class extends Ee {
    constructor(e, t) {
      super(), this.scope = e, this.instantiationService = t, this.selectionsStack = this._register(this.instantiationService.createInstance(gGe, 0, this.scope)), this.editsStack = this._register(this.instantiationService.createInstance(gGe, 1, this.scope)), this.navigationsStack = this._register(this.instantiationService.createInstance(gGe, 2, this.scope)), this.stacks = [this.selectionsStack, this.editsStack, this.navigationsStack], this.onDidChange = It.any(this.selectionsStack.onDidChange, this.editsStack.onDidChange, this.navigationsStack.onDidChange);
    }
    canGoForward(e) {
      return this.getStack(e).canGoForward();
    }
    goForward(e) {
      return this.getStack(e).goForward();
    }
    canGoBack(e) {
      return this.getStack(e).canGoBack();
    }
    goBack(e) {
      return this.getStack(e).goBack();
    }
    goPrevious(e) {
      return this.getStack(e).goPrevious();
    }
    canGoLast(e) {
      return this.getStack(e).canGoLast();
    }
    goLast(e) {
      return this.getStack(e).goLast();
    }
    setNavigateHandler(e) {
      for (const t of this.stacks) t.setNavigateHandler(e);
    }
    getStack(e = 0) {
      switch (e) {
        case 0:
          return this.selectionsStack;
        case 1:
          return this.editsStack;
        case 2:
          return this.navigationsStack;
      }
    }
    getRecentLocations(e, t) {
      return this.getStack(t).getRecentLocations(e);
    }
    getDebugState(e) {
      return this.getStack(e).getDebugState();
    }
    handleActiveEditorChange(e) {
      this.selectionsStack.notifyNavigation(e);
    }
    handleActiveEditorSelectionChange(e, t) {
      const n = this.selectionsStack.current;
      this.selectionsStack.notifyNavigation(e, t), t.reason === 3 ? this.editsStack.notifyNavigation(e, t) : (t.reason === 4 || t.reason === 5) && !this.selectionsStack.isNavigating() && (t.reason === 5 && !this.navigationsStack.isNavigating() && n && this.navigationsStack.addOrReplace(n.groupId, n.editor, n.selection), this.navigationsStack.notifyNavigation(e, t));
    }
    clear() {
      for (const e of this.stacks) e.clear();
    }
    remove(e) {
      for (const t of this.stacks) t.remove(e);
    }
    retain(e) {
      for (const t of this.stacks) t.retain(e);
    }
    move(e) {
      for (const t of this.stacks) t.move(e);
    }
  };
jqn = re([C(1, wt)], jqn);
var oFS = class {
    constructor() {
      this.onDidChange = It.None;
    }
    canGoForward() {
      return !1;
    }
    async goForward() {}
    canGoBack() {
      return !1;
    }
    async goBack() {}
    async goPrevious() {}
    canGoLast() {
      return !1;
    }
    async goLast() {}
    handleActiveEditorChange() {}
    handleActiveEditorSelectionChange() {}
    getRecentLocations(e, t) {
      return [];
    }
    clear() {}
    remove() {}
    move() {}
    dispose() {}
  },
  gGe = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.filter = e, this.scope = t, this.editorService = i, this.editorGroupService = r, this.logService = s, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.mapEditorToDisposable = this._register(new fo()), this.mapGroupToDisposable = this._register(new fo()), this.stack = [], this.index = -1, this.previousIndex = -1, this.navigating = !1, this.currentSelectionState = void 0, this.editorHelper = n.createInstance(k0r), this.registerListeners();
    }
    get current() {
      return this.stack[this.index];
    }
    getRecentLocations(e) {
      const t = [];
      if (this.index === -1) return t;
      const n = s => {
        const o = this.stack[s].editor.resource,
          a = this.stack[s].selection;
        o !== void 0 && a !== void 0 && a instanceof Rur && t.push({
          uri: o,
          location: a.getSelection()
        });
      };
      let i = this.index + 1,
        r = this.index - 1;
      for (; i < this.stack.length || r >= 0;) {
        if (i < this.stack.length) {
          if (t.length >= e) break;
          n(i), i++;
        }
        if (r >= 0) {
          if (t.length >= e) break;
          n(r), r--;
        }
      }
      return t;
    }
    set current(e) {
      e && (this.stack[this.index] = e);
    }
    setNavigateHandler(e) {
      this._navigateHandler = e;
    }
    registerListeners() {
      this._register(this.onDidChange(() => this.traceStack())), this._register(this.logService.onDidChangeLogLevel(() => this.traceStack())), this._register(this.editorGroupService.onDidRemoveGroup(e => {
        this.mapGroupToDisposable.deleteAndDispose(e.id);
      }));
    }
    traceStack() {
      if (this.logService.getLevel() !== Nh.Trace) return;
      const e = [];
      for (const t of this.stack) typeof t.selection?.log == "function" ? e.push(`- group: ${t.groupId}, editor: ${t.editor.resource?.toString()}, selection: ${t.selection.log()}`) : e.push(`- group: ${t.groupId}, editor: ${t.editor.resource?.toString()}, selection: <none>`);
      e.length === 0 ? this.trace(`index: ${this.index}, navigating: ${this.isNavigating()}: <empty>`) : this.trace(`index: ${this.index}, navigating: ${this.isNavigating()}
${e.join(`
`)}
			`);
    }
    trace(e, t = null, n) {
      if (this.logService.getLevel() !== Nh.Trace) return;
      let i;
      switch (this.filter) {
        case 0:
          i = "global";
          break;
        case 1:
          i = "edits";
          break;
        case 2:
          i = "navigation";
          break;
      }
      let r;
      switch (this.scope) {
        case 0:
          r = "default";
          break;
        case 1:
          r = "editorGroup";
          break;
        case 2:
          r = "editor";
          break;
      }
      t !== null ? this.logService.trace(`[History stack ${i}-${r}]: ${e} (editor: ${t?.resource?.toString()}, event: ${this.traceEvent(n)})`) : this.logService.trace(`[History stack ${i}-${r}]: ${e}`);
    }
    traceEvent(e) {
      if (!e) return "<none>";
      switch (e.reason) {
        case 3:
          return "edit";
        case 4:
          return "navigation";
        case 5:
          return "jump";
        case 1:
          return "programmatic";
        case 2:
          return "user";
      }
    }
    registerGroupListeners(e) {
      if (!this.mapGroupToDisposable.has(e)) {
        const t = this.editorGroupService.getGroup(e);
        t && this.mapGroupToDisposable.set(e, t.onWillMoveEditor(n => this.onWillMoveEditor(n)));
      }
    }
    onWillMoveEditor(e) {
      if (this.trace("onWillMoveEditor()", e.editor), this.scope !== 1) for (const t of this.stack) t.groupId === e.groupId && this.editorHelper.matchesEditor(e.editor, t.editor) && (t.groupId = e.target);
    }
    notifyNavigation(e, t) {
      this.trace("notifyNavigation()", e?.input, t);
      const n = Zwn(e),
        i = e?.input && !e.input.isDisposed();
      this.navigating ? (this.trace("notifyNavigation() ignoring (navigating)", e?.input, t), n && i ? (this.trace("notifyNavigation() updating current selection state", e?.input, t), this.currentSelectionState = new Yfm({
        groupId: e.group.id,
        editor: e.input
      }, e.getSelection(), t?.reason)) : (this.trace("notifyNavigation() dropping current selection state", e?.input, t), this.currentSelectionState = void 0)) : (this.trace("notifyNavigation() not ignoring", e?.input, t), n && i ? this.onSelectionAwareEditorNavigation(e.group.id, e.input, e.getSelection(), t) : (this.currentSelectionState = void 0, i && this.onNonSelectionAwareEditorNavigation(e.group.id, e.input)));
    }
    onSelectionAwareEditorNavigation(e, t, n, i) {
      if (this.current?.groupId === e && !n && this.editorHelper.matchesEditor(this.current.editor, t)) return;
      this.trace("onSelectionAwareEditorNavigation()", t, i);
      const r = new Yfm({
        groupId: e,
        editor: t
      }, n, i?.reason);
      !this.currentSelectionState || this.currentSelectionState.justifiesNewNavigationEntry(r) ? this.doAdd(e, t, r.selection) : this.doReplace(e, t, r.selection), this.currentSelectionState = r;
    }
    onNonSelectionAwareEditorNavigation(e, t) {
      this.current?.groupId === e && this.editorHelper.matchesEditor(this.current.editor, t) || (this.trace("onNonSelectionAwareEditorNavigation()", t), this.doAdd(e, t));
    }
    doAdd(e, t, n) {
      this.navigating || this.addOrReplace(e, t, n);
    }
    doReplace(e, t, n) {
      this.navigating || this.addOrReplace(e, t, n, !0);
    }
    addOrReplace(e, t, n, i) {
      this.registerGroupListeners(e);
      let r = !1;
      this.current && (i || this.shouldReplaceStackEntry(this.current, {
        groupId: e,
        editor: t,
        selection: n
      })) && (r = !0);
      const s = this.editorHelper.preferResourceEditorInput(t);
      if (!s) return;
      r ? this.trace("replace()", s) : this.trace("add()", s);
      const o = {
          groupId: e,
          editor: s,
          selection: n
        },
        a = [];
      if (r) this.current && a.push(this.current), this.current = o;else {
        if (this.stack.length > this.index + 1) {
          for (let u = this.index + 1; u < this.stack.length; u++) a.push(this.stack[u]);
          this.stack = this.stack.slice(0, this.index + 1);
        }
        this.stack.splice(this.index + 1, 0, o);
        const l = !0 ? gGe.MAX_LONG_HISTORY_STACK_SIZE : gGe.MAX_STACK_SIZE;
        this.stack.length > l ? (a.push(this.stack.shift()), this.previousIndex >= 0 && this.previousIndex--) : this.setIndex(this.index + 1, !0);
      }
      for (const c of a) this.editorHelper.clearOnEditorDispose(c.editor, this.mapEditorToDisposable);
      oy(s) && this.editorHelper.onEditorDispose(s, () => this.remove(s), this.mapEditorToDisposable), this._onDidChange.fire();
    }
    shouldReplaceStackEntry(e, t) {
      return e.groupId !== t.groupId || !this.editorHelper.matchesEditor(e.editor, t.editor) ? !1 : e.selection ? t.selection ? e.selection.compare(t.selection) === 1 : !1 : !0;
    }
    move(e) {
      if (e.isOperation(2)) for (const t of this.stack) this.editorHelper.matchesEditor(e, t.editor) && (t.editor = {
        resource: e.target.resource
      });
    }
    remove(e) {
      const t = this.stack.length;
      this.stack = this.stack.filter(n => {
        const i = typeof e == "number" ? n.groupId === e : this.editorHelper.matchesEditor(e, n.editor);
        return i && this.editorHelper.clearOnEditorDispose(n.editor, this.mapEditorToDisposable), !i;
      }), t !== this.stack.length && (this.flatten(), this.index = this.stack.length - 1, this.previousIndex = -1, typeof e == "number" && this.mapGroupToDisposable.deleteAndDispose(e), this._onDidChange.fire());
    }
    retain(e) {
      const t = [];
      let n = -1;
      for (let i = 0; i < this.stack.length; i++) {
        const r = this.stack[i];
        e(r) ? (t.length === 0 || !this.shouldReplaceStackEntry(r, t[t.length - 1])) && t.push(r) : this.editorHelper.clearOnEditorDispose(r.editor, this.mapEditorToDisposable), i <= this.index && (n = t.length - 1);
      }
      t.length !== this.stack.length && (this.stack = t, this.index = t.length === 0 ? -1 : Math.max(n, 0), this.previousIndex = -1, this._onDidChange.fire());
    }
    flatten() {
      const e = [];
      let t;
      for (const n of this.stack) t && this.shouldReplaceStackEntry(n, t) || (t = n, e.push(n));
      this.stack = e;
    }
    clear() {
      this.index = -1, this.previousIndex = -1, this.stack.splice(0), this.mapEditorToDisposable.clearAndDisposeAll(), this.mapGroupToDisposable.clearAndDisposeAll();
    }
    dispose() {
      this.clear(), super.dispose();
    }
    canGoForward() {
      return this.stack.length > this.index + 1;
    }
    async goForward() {
      if (!(await this.maybeGoCurrent()) && this.canGoForward()) return this.setIndex(this.index + 1), this.navigate();
    }
    canGoBack() {
      return this.index > 0;
    }
    async goBack() {
      if (!(await this.maybeGoCurrent()) && this.canGoBack()) return this.setIndex(this.index - 1), this.navigate();
    }
    async goPrevious() {
      if (!(await this.maybeGoCurrent())) return this.previousIndex === -1 ? this.goBack() : (this.setIndex(this.previousIndex), this.navigate());
    }
    canGoLast() {
      return this.stack.length > 0;
    }
    async goLast() {
      if (this.canGoLast()) return this.setIndex(this.stack.length - 1), this.navigate();
    }
    async maybeGoCurrent() {
      return this.filter === 0 || this.isCurrentSelectionActive() ? !1 : (await this.navigate(), !0);
    }
    isCurrentSelectionActive() {
      if (!this.current?.selection) return !1;
      const e = this.editorService.activeEditorPane;
      if (!Zwn(e) || e.group.id !== this.current.groupId || !e.input || !this.editorHelper.matchesEditor(e.input, this.current.editor)) return !1;
      const t = e.getSelection();
      return t ? t.compare(this.current.selection) === 1 : !1;
    }
    setIndex(e, t) {
      this.previousIndex = this.index, this.index = e, t || this._onDidChange.fire();
    }
    async navigate() {
      this.navigating = !0;
      try {
        this.current && (await this.doNavigate(this.current));
      } finally {
        this.navigating = !1;
      }
    }
    doNavigate(e) {
      if (this._navigateHandler) return this._navigateHandler(e);
      let t = Object.create(null);
      return e.selection && (t = e.selection.restore(t)), oy(e.editor) ? this.editorService.openEditor(e.editor, t, e.groupId) : this.editorService.openEditor({
        ...e.editor,
        options: {
          ...e.editor.options,
          ...t
        }
      }, e.groupId);
    }
    isNavigating() {
      return this.navigating;
    }
    getDebugState() {
      return {
        entries: this.stack.map(e => ({
          uri: e.editor.resource?.toString(),
          line: e.selection instanceof Rur ? e.selection.getSelection().startLineNumber : void 0
        })),
        index: this.index
      };
    }
  };
gGe.MAX_STACK_SIZE = 50, gGe.MAX_LONG_HISTORY_STACK_SIZE = 100, gGe = re([C(2, wt), C(3, hn), C(4, ys), C(5, Gn)], gGe);