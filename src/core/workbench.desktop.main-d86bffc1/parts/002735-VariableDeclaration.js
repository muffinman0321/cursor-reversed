var S0r = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this.editorGroupService = t, this.instantiationService = n, this.fileService = i, this.configurationService = r, this.contextService = s, this.uriIdentityService = o, this.editorResolverService = a, this.workspaceTrustRequestService = c, this.hostService = l, this.textEditorService = u, this._onDidActiveEditorChange = this._register(new be()), this.onDidActiveEditorChange = this._onDidActiveEditorChange.event, this._onDidVisibleEditorsChange = this._register(new be()), this.onDidVisibleEditorsChange = this._onDidVisibleEditorsChange.event, this._onDidEditorsChange = this._register(new be()), this.onDidEditorsChange = this._onDidEditorsChange.event, this._onWillOpenEditor = this._register(new be()), this.onWillOpenEditor = this._onWillOpenEditor.event, this._onDidCloseEditor = this._register(new be()), this.onDidCloseEditor = this._onDidCloseEditor.event, this._onDidOpenEditorFail = this._register(new be()), this.onDidOpenEditorFail = this._onDidOpenEditorFail.event, this._onDidMostRecentlyActiveEditorsChange = this._register(new be()), this.onDidMostRecentlyActiveEditorsChange = this._onDidMostRecentlyActiveEditorsChange.event, this.lastActiveEditor = void 0, this.activeOutOfWorkspaceWatchers = new $c(), this.closeOnFileDelete = !1, this.editorGroupsContainer = e ?? t, this.editorsObserver = this._register(this.instantiationService.createInstance(iRt, this.editorGroupsContainer)), this.onConfigurationUpdated(), this.registerListeners();
  }
  createScoped(e, t) {
    return t.add(this.instantiationService.createInstance(S0r, e === "main" ? this.editorGroupService.mainPart : e));
  }
  registerListeners() {
    this.editorGroupsContainer === this.editorGroupService.mainPart || this.editorGroupsContainer === this.editorGroupService ? this.editorGroupService.whenReady.then(() => this.onEditorGroupsReady()) : this.onEditorGroupsReady(), this._register(this.editorGroupsContainer.onDidChangeActiveGroup(e => this.handleActiveEditorChange(e))), this._register(this.editorGroupsContainer.onDidAddGroup(e => this.registerGroupListeners(e))), this._register(this.editorsObserver.onDidMostRecentlyActiveEditorsChange(() => this._onDidMostRecentlyActiveEditorsChange.fire())), this._register(this.onDidVisibleEditorsChange(() => this.handleVisibleEditorsChange())), this._register(this.fileService.onDidRunOperation(e => this.onDidRunFileOperation(e))), this._register(this.fileService.onDidFilesChange(e => this.onDidFilesChange(e))), this._register(this.configurationService.onDidChangeConfiguration(e => this.onConfigurationUpdated(e)));
  }
  onEditorGroupsReady() {
    for (const e of this.editorGroupsContainer.groups) this.registerGroupListeners(e);
    this.activeEditor && (this.doHandleActiveEditorChangeEvent(), this._onDidVisibleEditorsChange.fire());
  }
  handleActiveEditorChange(e) {
    e === this.editorGroupsContainer.activeGroup && (!this.lastActiveEditor && !e.activeEditor || this.doHandleActiveEditorChangeEvent());
  }
  doHandleActiveEditorChangeEvent() {
    const e = this.editorGroupsContainer.activeGroup;
    this.lastActiveEditor = e.activeEditor ?? void 0, this._onDidActiveEditorChange.fire();
  }
  registerGroupListeners(e) {
    const t = new We();
    t.add(e.onDidModelChange(n => {
      this._onDidEditorsChange.fire({
        groupId: e.id,
        event: n
      });
    })), t.add(e.onDidActiveEditorChange(() => {
      this.handleActiveEditorChange(e), this._onDidVisibleEditorsChange.fire();
    })), t.add(e.onWillOpenEditor(n => {
      this._onWillOpenEditor.fire(n);
    })), t.add(e.onDidCloseEditor(n => {
      this._onDidCloseEditor.fire(n);
    })), t.add(e.onDidOpenEditorFail(n => {
      this._onDidOpenEditorFail.fire({
        editor: n,
        groupId: e.id
      });
    })), It.once(e.onWillDispose)(() => {
      Oo(t);
    });
  }
  handleVisibleEditorsChange() {
    const e = new UO();
    for (const t of this.visibleEditors) {
      const n = eg(id([Cd.getCanonicalUri(t, {
        supportSideBySide: Qd.PRIMARY
      }), Cd.getCanonicalUri(t, {
        supportSideBySide: Qd.SECONDARY
      })]), i => i.toString());
      for (const i of n) this.fileService.hasProvider(i) && !this.contextService.isInsideWorkspace(i) && e.add(i);
    }
    for (const t of this.activeOutOfWorkspaceWatchers.keys()) e.has(t) || (Oo(this.activeOutOfWorkspaceWatchers.get(t)), this.activeOutOfWorkspaceWatchers.delete(t));
    for (const t of e.keys()) if (!this.activeOutOfWorkspaceWatchers.get(t)) {
      const n = this.fileService.watch(t);
      this.activeOutOfWorkspaceWatchers.set(t, n);
    }
  }
  async onDidRunFileOperation(e) {
    e.isOperation(2) && this.handleMovedFile(e.resource, e.target.resource), (e.isOperation(1) || e.isOperation(2)) && this.handleDeletedFile(e.resource, !1, e.target ? e.target.resource : void 0);
  }
  onDidFilesChange(e) {
    e.gotDeleted() && this.handleDeletedFile(e, !0);
  }
  async handleMovedFile(e, t) {
    for (const n of this.editorGroupsContainer.groups) {
      const i = [];
      for (const r of n.editors) {
        const s = r.resource;
        if (!s || !this.uriIdentityService.extUri.isEqualOrParent(s, e)) continue;
        let o;
        if (this.uriIdentityService.extUri.isEqual(e, s)) o = t;else {
          const l = jts(s.path, e.path, this.uriIdentityService.extUri.ignorePathCasing(s));
          o = Zr(t, s.path.substr(l + e.path.length + 1));
        }
        const a = await r.rename(n.id, o);
        if (!a) return;
        const c = {
          preserveFocus: !0,
          pinned: n.isPinned(r),
          sticky: n.isSticky(r),
          index: n.getIndexOfEditor(r),
          inactive: !n.isActive(r)
        };
        oy(a.editor) ? i.push({
          editor: r,
          replacement: a.editor,
          options: {
            ...a.options,
            ...c
          }
        }) : i.push({
          editor: r,
          replacement: {
            ...a.editor,
            options: {
              ...a.editor.options,
              ...c
            }
          }
        });
      }
      i.length && this.replaceEditors(i, n);
    }
  }
  onConfigurationUpdated(e) {
    if (e && !e.affectsConfiguration("workbench.editor.closeOnFileDelete")) return;
    const t = this.configurationService.getValue();
    typeof t.workbench?.editor?.closeOnFileDelete == "boolean" ? this.closeOnFileDelete = t.workbench.editor.closeOnFileDelete : this.closeOnFileDelete = !1;
  }
  handleDeletedFile(e, t, n) {
    if (!(t && !this.closeOnFileDelete)) for (const i of this.getAllNonDirtyEditors({
      includeUntitled: !1,
      supportSideBySide: !0
    })) (async () => {
      const r = i.resource;
      if (r && (this.closeOnFileDelete || !t)) {
        if (n && this.uriIdentityService.extUri.isEqualOrParent(r, n)) return;
        let s = !1;
        if (e instanceof $9e ? s = e.contains(r, 2) : s = this.uriIdentityService.extUri.isEqualOrParent(r, e), !s) return;
        let o = !1;
        t && this.fileService.hasProvider(r) && (await $l(100), o = await this.fileService.exists(r)), !o && !i.isDisposed() && i.dispose();
      }
    })();
  }
  getAllNonDirtyEditors(e) {
    const t = [];
    function n(i) {
      i.hasCapability(4) && !e.includeUntitled || i.isDirty() || t.push(i);
    }
    for (const i of this.editors) e.supportSideBySide && i instanceof wk ? (n(i.primary), n(i.secondary)) : n(i);
    return t;
  }
  get activeEditorPane() {
    return this.editorGroupsContainer.activeGroup?.activeEditorPane;
  }
  get activeTextEditorControl() {
    const e = this.activeEditorPane;
    if (e) {
      const t = e.getControl();
      if (Wp(t) || XP(t)) return t;
      if (a9t(t) && Wp(t.activeCodeEditor)) return t.activeCodeEditor;
    }
  }
  get activeTextEditorLanguageId() {
    let e;
    const t = this.activeTextEditorControl;
    return XP(t) ? e = t.getModifiedEditor() : e = t, e?.getModel()?.getLanguageId();
  }
  get count() {
    return this.editorsObserver.count;
  }
  get editors() {
    return this.getEditors(1).map(({
      editor: e
    }) => e);
  }
  getEditors(e, t) {
    switch (e) {
      case 0:
        return t?.excludeSticky ? this.editorsObserver.editors.filter(({
          groupId: n,
          editor: i
        }) => !this.editorGroupsContainer.getGroup(n)?.isSticky(i)) : this.editorsObserver.editors;
      case 1:
        {
          const n = [];
          for (const i of this.editorGroupsContainer.getGroups(2)) n.push(...i.getEditors(1, t).map(r => ({
            editor: r,
            groupId: i.id
          })));
          return n;
        }
    }
  }
  get activeEditor() {
    const e = this.editorGroupsContainer.activeGroup;
    return e ? e.activeEditor ?? void 0 : void 0;
  }
  get visibleEditorPanes() {
    return id(this.editorGroupsContainer.groups.map(e => e.activeEditorPane));
  }
  get visibleTextEditorControls() {
    return this.doGetVisibleTextEditorControls(this.visibleEditorPanes);
  }
  doGetVisibleTextEditorControls(e) {
    const t = [];
    for (const n of e) {
      const i = [];
      n instanceof y9 ? (i.push(n.getPrimaryEditorPane()?.getControl()), i.push(n.getSecondaryEditorPane()?.getControl())) : i.push(n.getControl());
      for (const r of i) (Wp(r) || XP(r)) && t.push(r);
    }
    return t;
  }
  getVisibleTextEditorControls(e) {
    return this.doGetVisibleTextEditorControls(id(this.editorGroupsContainer.getGroups(e === 1 ? 2 : 1).map(t => t.activeEditorPane)));
  }
  get visibleEditors() {
    return id(this.editorGroupsContainer.groups.map(e => e.activeEditor));
  }
  async openEditor(e, t, n) {
    let i,
      r = oy(e) ? t : e.options,
      s;
    if (MJg(t) && (n = t), !oy(e)) {
      const o = await this.editorResolverService.resolveEditor(e, n);
      if (o === 1) return;
      Q9t(o) && (i = o.editor, r = o.options, s = o.group);
    }
    if (i || (i = oy(e) ? e : await this.textEditorService.resolveTextEditor(e)), !s) {
      let o;
      const a = this.instantiationService.invokeFunction(A8n, {
        editor: i,
        options: r
      }, n);
      a instanceof Promise ? [s, o] = await a : [s, o] = a, o && (r = {
        ...r,
        activation: o
      });
    }
    return s.openEditor(i, r);
  }
  async openEditors(e, t, n) {
    if (n?.validateTrust && !(await this.handleWorkspaceTrust(e))) return [];
    const i = new Map();
    for (const s of e) {
      let o, a;
      if (!Pvt(s)) {
        const l = await this.editorResolverService.resolveEditor(s, t);
        if (l === 1) continue;
        Q9t(l) && (o = l, a = l.group);
      }
      if (o || (o = Pvt(s) ? s : {
        editor: await this.textEditorService.resolveTextEditor(s),
        options: s.options
      }), !a) {
        const l = this.instantiationService.invokeFunction(A8n, o, t);
        l instanceof Promise ? [a] = await l : [a] = l;
      }
      let c = i.get(a);
      c || (c = [], i.set(a, c)), c.push(o);
    }
    const r = [];
    for (const [s, o] of i) r.push(s.openEditors(o));
    return id(await Lm.settled(r));
  }
  async handleWorkspaceTrust(e) {
    const {
      resources: t,
      diffMode: n,
      mergeMode: i
    } = this.extractEditorResources(e);
    switch (await this.workspaceTrustRequestService.requestOpenFilesTrust(t)) {
      case 1:
        return !0;
      case 2:
        return await this.hostService.openWindow(t.map(s => ({
          fileUri: s
        })), {
          forceNewWindow: !0,
          diffMode: n,
          mergeMode: i
        }), !1;
      case 3:
        return !1;
    }
  }
  extractEditorResources(e) {
    const t = new UO();
    let n = !1,
      i = !1;
    for (const r of e) if (Pvt(r)) {
      const s = Cd.getOriginalUri(r.editor, {
        supportSideBySide: Qd.BOTH
      });
      Ae.isUri(s) ? t.add(s) : s && (s.primary && t.add(s.primary), s.secondary && t.add(s.secondary), n = r.editor instanceof rI);
    } else $ve(r) && (Ae.isUri(r.input1) && t.add(r.input1.resource), Ae.isUri(r.input2) && t.add(r.input2.resource), Ae.isUri(r.base) && t.add(r.base.resource), Ae.isUri(r.result) && t.add(r.result.resource), i = !0), VV(r) ? (Ae.isUri(r.original.resource) && t.add(r.original.resource), Ae.isUri(r.modified.resource) && t.add(r.modified.resource), n = !0) : A$(r) && t.add(r.resource);
    return {
      resources: Array.from(t.keys()),
      diffMode: n,
      mergeMode: i
    };
  }
  isOpened(e) {
    return this.editorsObserver.hasEditor({
      resource: this.uriIdentityService.asCanonicalUri(e.resource),
      typeId: e.typeId,
      editorId: e.editorId
    });
  }
  isVisible(e) {
    for (const t of this.editorGroupsContainer.groups) if (t.activeEditor?.matches(e)) return !0;
    return !1;
  }
  async closeEditor({
    editor: e,
    groupId: t
  }, n) {
    await this.editorGroupsContainer.getGroup(t)?.closeEditor(e, n);
  }
  async closeEditors(e, t) {
    const n = new Map();
    for (const {
      editor: i,
      groupId: r
    } of e) {
      const s = this.editorGroupsContainer.getGroup(r);
      if (!s) continue;
      let o = n.get(s);
      o || (o = [], n.set(s, o)), o.push(i);
    }
    for (const [i, r] of n) await i.closeEditors(r, t);
  }
  findEditors(e, t, n) {
    const i = Ae.isUri(e) ? e : e.resource,
      r = Ae.isUri(e) ? void 0 : e.typeId;
    if (t?.supportSideBySide !== Qd.ANY && t?.supportSideBySide !== Qd.SECONDARY && !this.editorsObserver.hasEditors(i)) return Ae.isUri(e) || dm(n) ? [] : void 0;
    if (dm(n)) {
      const s = [];
      for (const o of this.editorGroupsContainer.getGroups(1)) {
        const a = [];
        if (Ae.isUri(e)) a.push(...this.findEditors(e, t, o));else {
          const c = this.findEditors(e, t, o);
          c && a.push(c);
        }
        s.push(...a.map(c => ({
          editor: c,
          groupId: o.id
        })));
      }
      return s;
    } else {
      const s = typeof n == "number" ? this.editorGroupsContainer.getGroup(n) : n;
      if (Ae.isUri(e)) return s ? s.findEditors(i, t) : [];
      {
        if (!s) return;
        const o = s.findEditors(i, t);
        for (const a of o) if (a.typeId === r) return a;
        return;
      }
    }
  }
  async replaceEditors(e, t) {
    const n = typeof t == "number" ? this.editorGroupsContainer.getGroup(t) : t,
      i = [];
    for (const r of e) {
      let s;
      if (!oy(r.replacement)) {
        const o = await this.editorResolverService.resolveEditor(r.replacement, n);
        if (o === 1) continue;
        Q9t(o) && (s = {
          editor: r.editor,
          replacement: o.editor,
          options: o.options,
          forceReplaceDirty: r.forceReplaceDirty
        });
      }
      s || (s = {
        editor: r.editor,
        replacement: idl(r) ? r.replacement : await this.textEditorService.resolveTextEditor(r.replacement),
        options: idl(r) ? r.options : r.replacement.options,
        forceReplaceDirty: r.forceReplaceDirty
      }), i.push(s);
    }
    return n?.replaceEditors(i);
  }
  async save(e, t) {
    Array.isArray(e) || (e = [e]);
    const n = this.getUniqueEditors(e),
      i = [],
      r = [];
    if (t?.saveAs) r.push(...n);else for (const {
      groupId: o,
      editor: a
    } of n) a.hasCapability(4) ? r.push({
      groupId: o,
      editor: a
    }) : i.push({
      groupId: o,
      editor: a
    });
    const s = await Lm.settled(i.map(({
      groupId: o,
      editor: a
    }) => (t?.reason === 1 && this.editorGroupsContainer.getGroup(o)?.pinEditor(a), a.save(o, t))));
    for (const {
      groupId: o,
      editor: a
    } of r) {
      if (a.isDisposed()) continue;
      const l = {
          pinned: !0,
          viewState: (await this.openEditor(a, o))?.getViewState()
        },
        u = t?.saveAs ? await a.saveAs(o, t) : await a.save(o, t);
      if (s.push(u), !u) break;
      if (!a.matches(u)) {
        const h = a.hasCapability(4) ? this.editorGroupsContainer.groups.map(p => p.id) : [o];
        for (const p of h) u instanceof p0 ? await this.replaceEditors([{
          editor: a,
          replacement: u,
          options: l
        }], p) : await this.replaceEditors([{
          editor: a,
          replacement: {
            ...u,
            options: l
          }
        }], p);
      }
    }
    return {
      success: s.every(o => !!o),
      editors: id(s)
    };
  }
  saveAll(e) {
    return this.save(this.getAllModifiedEditors(e), e);
  }
  async revert(e, t) {
    Array.isArray(e) || (e = [e]);
    const n = this.getUniqueEditors(e);
    return await Lm.settled(n.map(async ({
      groupId: i,
      editor: r
    }) => (this.editorGroupsContainer.getGroup(i)?.pinEditor(r), r.revert(i, t)))), !n.some(({
      editor: i
    }) => i.isDirty());
  }
  async revertAll(e) {
    return this.revert(this.getAllModifiedEditors(e), e);
  }
  getAllModifiedEditors(e) {
    const t = [];
    for (const n of this.editorGroupsContainer.getGroups(1)) for (const i of n.getEditors(0)) i.isModified() && ((typeof e?.includeUntitled == "boolean" || !e?.includeUntitled?.includeScratchpad) && i.hasCapability(512) || !e?.includeUntitled && i.hasCapability(4) || e?.excludeSticky && n.isSticky(i) || t.push({
      groupId: n.id,
      editor: i
    }));
    return t;
  }
  getUniqueEditors(e) {
    const t = [];
    for (const {
      editor: n,
      groupId: i
    } of e) t.some(r => r.editor.matches(n)) || t.push({
      editor: n,
      groupId: i
    });
    return t;
  }
  dispose() {
    super.dispose(), this.activeOutOfWorkspaceWatchers.forEach(e => Oo(e)), this.activeOutOfWorkspaceWatchers.clear();
  }
};
S0r = re([C(1, ys), C(2, wt), C(3, Mi), C(4, qt), C(5, ei), C(6, xa), C(7, Vx), C(8, cz), C(9, ec), C(10, Jot), C(11, I8)], S0r), un(hn, new uc(S0r, [void 0], !1)), I(), ZD(), br(), we(), Ui(), Qt(), Sn(), xD(), Nc(), Gc(), hi(), qx(), tc(), ut(), tr(), Mn(), Vn(), mc(), Xn(), Krt(), nt(), j8(), Ct();
var yme = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.editorGroupService = e, this.instantiationService = t, this.configurationService = n, this.quickInputService = i, this.notificationService = r, this.storageService = s, this.extensionService = o, this.logService = a, this._onDidChangeEditorRegistrations = this._register(new _V()), this.onDidChangeEditorRegistrations = this._onDidChangeEditorRegistrations.event, this._editors = new Map(), this._flattenedEditors = new Map(), this._shouldReFlattenEditors = !0, this.cache = new Set(JSON.parse(this.storageService.get(yme.cacheStorageID, 0, JSON.stringify([])))), this.storageService.remove(yme.cacheStorageID, 0), this._register(this.storageService.onWillSaveState(() => {
      this.cacheEditors();
    })), this._register(this.extensionService.onDidRegisterExtensions(() => {
      this.cache = void 0;
    }));
  }
  resolveUntypedInputAndGroup(e, t) {
    const n = e,
      i = this.instantiationService.invokeFunction(A8n, n, t);
    if (i instanceof Promise) return i.then(([r, s]) => [n, r, s]);
    {
      const [r, s] = i;
      return [n, r, s];
    }
  }
  async resolveEditor(e, t) {
    if (this._flattenedEditors = this._flattenEditorsMap(), C0e(e)) return this.doResolveSideBySideEditor(e, t);
    let n;
    const i = this.resolveUntypedInputAndGroup(e, t);
    if (i instanceof Promise ? n = await i : n = i, !n) return 2;
    const [r, s, o] = n;
    o && (r.options = {
      ...r.options,
      activation: o
    });
    let a = Cd.getCanonicalUri(r, {
      supportSideBySide: Qd.PRIMARY
    });
    if (this.cache && a && this.resourceMatchesCache(a) && (await this.extensionService.whenInstalledExtensionsRegistered()), a === void 0) a = Ae.from({
      scheme: ft.untitled
    });else if (a.scheme === void 0 || a === null) return 2;
    if (r.options?.override === x6e.PICK) {
      const h = await this.doPickEditor(r);
      if (!h) return 1;
      r.options = h;
    }
    let {
      editor: c,
      conflictingDefault: l
    } = this.getEditor(a, r.options?.override);
    if (!c && (r.options?.override || Pvt(e))) return 2;
    if (!c) {
      const h = this.getEditor(a, yS.id);
      if (c = h?.editor, l = h?.conflictingDefault, !c) return 2;
    }
    if (VV(r) && r.options?.override === void 0) {
      let h = Cd.getCanonicalUri(r, {
        supportSideBySide: Qd.SECONDARY
      });
      h || (h = Ae.from({
        scheme: ft.untitled
      }));
      const {
        editor: p
      } = this.getEditor(h, void 0);
      if (!p || c.editorInfo.id !== p.editorInfo.id) {
        const {
          editor: g,
          conflictingDefault: f
        } = this.getEditor(a, yS.id);
        c = g, l = f;
      }
      if (!c) return 2;
    }
    if (r.options = {
      override: c.editorInfo.id,
      ...r.options
    }, c.editorFactoryObject.createDiffEditorInput === void 0 && VV(r)) return 2;
    const u = await this.doResolveEditor(r, s, c);
    return l && u && (await this.doHandleConflictingDefaults(a, c.editorInfo.label, r, u.editor, s)), u ? (u.editor.editorId !== c.editorInfo.id && this.logService.warn(`Editor ID Mismatch: ${u.editor.editorId} !== ${c.editorInfo.id}. This will cause bugs. Please ensure editorInput.editorId matches the registered id`), {
      ...u,
      group: s
    }) : 1;
  }
  async doResolveSideBySideEditor(e, t) {
    const n = await this.resolveEditor(e.primary, t);
    if (!Q9t(n)) return 2;
    const i = await this.resolveEditor(e.secondary, n.group ?? t);
    return Q9t(i) ? {
      group: n.group ?? i.group,
      editor: this.instantiationService.createInstance(wk, e.label, e.description, i.editor, n.editor),
      options: e.options
    } : 2;
  }
  bufferChangeEvents(e) {
    this._onDidChangeEditorRegistrations.pause();
    try {
      e();
    } finally {
      this._onDidChangeEditorRegistrations.resume();
    }
  }
  registerEditor(e, t, n, i) {
    let r = this._editors.get(e);
    r === void 0 && (r = new Map(), this._editors.set(e, r));
    let s = r.get(t.id);
    s === void 0 && (s = []);
    const o = OKe(s, {
      globPattern: e,
      editorInfo: t,
      options: n,
      editorFactoryObject: i
    });
    return r.set(t.id, s), this._shouldReFlattenEditors = !0, this._onDidChangeEditorRegistrations.fire(), en(() => {
      o(), s && s.length === 0 && r?.delete(t.id), this._shouldReFlattenEditors = !0, this._onDidChangeEditorRegistrations.fire();
    });
  }
  getAssociationsForResource(e) {
    let n = this.getAllUserAssociations().filter(r => r.filenamePattern && llr(r.filenamePattern, e));
    n = n.sort((r, s) => (s.filenamePattern?.length ?? 0) - (r.filenamePattern?.length ?? 0));
    const i = this._registeredEditors;
    return n.filter(r => i.find(s => s.editorInfo.id === r.viewType));
  }
  getAllUserAssociations() {
    const e = this.configurationService.inspect(C5o) || {},
      t = e.defaultValue ?? {},
      n = e.workspaceValue ?? {},
      i = e.userValue ?? {},
      r = {
        ...n
      };
    for (const [o, a] of Object.entries({
      ...t,
      ...i
    })) r[o] === void 0 && (r[o] = a);
    const s = [];
    for (const [o, a] of Object.entries(r)) {
      const c = {
        filenamePattern: o,
        viewType: a
      };
      s.push(c);
    }
    return s;
  }
  _flattenEditorsMap() {
    if (!this._shouldReFlattenEditors) return this._flattenedEditors;
    this._shouldReFlattenEditors = !1;
    const e = new Map();
    for (const [t, n] of this._editors) {
      const i = [];
      for (const r of n.values()) {
        let s;
        for (const o of r) s || (s = {
          editorInfo: o.editorInfo,
          globPattern: o.globPattern,
          options: {},
          editorFactoryObject: {}
        }), s.options = {
          ...s.options,
          ...o.options
        }, s.editorFactoryObject = {
          ...s.editorFactoryObject,
          ...o.editorFactoryObject
        };
        s && i.push(s);
      }
      e.set(t, i);
    }
    return e;
  }
  get _registeredEditors() {
    return Array.from(this._flattenedEditors.values()).flat();
  }
  updateUserAssociations(e, t) {
    const n = {
        viewType: t,
        filenamePattern: e
      },
      i = this.getAllUserAssociations(),
      r = Object.create(null);
    for (const s of [...i, n]) s.filenamePattern && (r[s.filenamePattern] = s.viewType);
    this.configurationService.updateValue(C5o, r);
  }
  findMatchingEditors(e) {
    const t = this.getAssociationsForResource(e),
      n = [];
    for (const [i, r] of this._flattenedEditors) for (const s of r) (t.find(a => a.viewType === s.editorInfo.id) && s.editorInfo.priority !== _b.exclusive || llr(i, e)) && n.push(s);
    return n.sort((i, r) => Rye(r.editorInfo.priority) === Rye(i.editorInfo.priority) && typeof r.globPattern == "string" && typeof i.globPattern == "string" ? r.globPattern.length - i.globPattern.length : Rye(r.editorInfo.priority) - Rye(i.editorInfo.priority));
  }
  getEditors(e) {
    if (this._flattenedEditors = this._flattenEditorsMap(), Ae.isUri(e)) {
      const t = this.findMatchingEditors(e);
      return t.find(n => n.editorInfo.priority === _b.exclusive) ? [] : t.map(n => n.editorInfo);
    }
    return eg(this._registeredEditors.map(t => t.editorInfo), t => t.id);
  }
  getEditor(e, t) {
    const n = (l, u) => l.find(h => h.options && h.options.canSupportResource !== void 0 ? h.editorInfo.id === u && h.options.canSupportResource(e) : h.editorInfo.id === u);
    if (t && t !== x6e.EXCLUSIVE_ONLY) {
      const l = this._registeredEditors;
      return {
        editor: n(l, t),
        conflictingDefault: !1
      };
    }
    const i = this.findMatchingEditors(e),
      r = this.getAssociationsForResource(e),
      s = t === x6e.EXCLUSIVE_ONLY ? _b.exclusive : _b.builtin;
    let o = i.filter(l => Rye(l.editorInfo.priority) >= Rye(s) && l.editorInfo.id !== yS.id);
    if (o.length === 0) return {
      editor: r[0] && s !== _b.exclusive ? n(i, r[0].viewType) : void 0,
      conflictingDefault: !1
    };
    const a = o[0].editorInfo.priority === _b.exclusive ? o[0].editorInfo.id : r[0]?.viewType || o[0].editorInfo.id;
    let c = !1;
    return o = o.filter(l => l.editorInfo.priority !== _b.exclusive), r.length === 0 && o.length > 1 && (c = !0), {
      editor: n(i, a),
      conflictingDefault: c
    };
  }
  async doResolveEditor(e, t, n) {
    let i = e.options;
    const r = Cd.getCanonicalUri(e, {
      supportSideBySide: Qd.PRIMARY
    });
    if (i && typeof i.activation > "u" && (i = {
      ...i,
      activation: i.preserveFocus ? YU.RESTORE : void 0
    }), $ve(e)) {
      if (!n.editorFactoryObject.createMergeEditorInput) return;
      const c = await n.editorFactoryObject.createMergeEditorInput(e, t);
      return {
        editor: c.editor,
        options: c.options ?? i
      };
    }
    if (VV(e)) {
      if (!n.editorFactoryObject.createDiffEditorInput) return;
      const c = await n.editorFactoryObject.createDiffEditorInput(e, t);
      return {
        editor: c.editor,
        options: c.options ?? i
      };
    }
    if (Z9t(e)) {
      if (!n.editorFactoryObject.createInlineMultiDiffEditorInput) return;
      const c = await n.editorFactoryObject.createInlineMultiDiffEditorInput(e, t);
      return {
        editor: c.editor,
        options: c.options ?? i
      };
    }
    if (X9t(e)) {
      if (!n.editorFactoryObject.createMultiDiffEditorInput) return;
      const c = await n.editorFactoryObject.createMultiDiffEditorInput(e, t);
      return {
        editor: c.editor,
        options: c.options ?? i
      };
    }
    if (C0e(e)) throw new Error("Untyped side by side editor input not supported here.");
    if (Zul(e)) {
      if (!n.editorFactoryObject.createUntitledEditorInput) return;
      const c = await n.editorFactoryObject.createUntitledEditorInput(e, t);
      return {
        editor: c.editor,
        options: c.options ?? i
      };
    }
    if (r === void 0) throw new Error("Undefined resource on non untitled editor input.");
    if (typeof n.options?.singlePerResource == "function" ? n.options.singlePerResource() : n.options?.singlePerResource) {
      const c = this.findExistingEditorsForResource(r, n.editorInfo.id);
      if (c.length) {
        const l = await this.moveExistingEditorForResource(c, t);
        return l ? {
          editor: l,
          options: i
        } : void 0;
      }
    }
    if (!n.editorFactoryObject.createEditorInput) return;
    const o = await n.editorFactoryObject.createEditorInput(e, t);
    return i = o.options ?? i, {
      editor: o.editor,
      options: i
    };
  }
  async moveExistingEditorForResource(e, t) {
    const n = e[0];
    for (const {
      editor: i,
      group: r
    } of e) if (i !== n.editor && !(await r.closeEditor(i))) return;
    if (!(t.id !== n.group.id && !n.group.moveEditor(n.editor, t))) return n.editor;
  }
  findExistingEditorsForResource(e, t) {
    const n = [],
      i = eg([...this.editorGroupService.groups]);
    for (const r of i) for (const s of r.editors) xc(s.resource, e) && s.editorId === t && n.push({
      editor: s,
      group: r
    });
    return n;
  }
  async doHandleConflictingDefaults(e, t, n, i, r) {
    const s = this.findMatchingEditors(e),
      o = JSON.parse(this.storageService.get(yme.conflictingDefaultsStorageID, 0, "{}")),
      a = `*${o1(e)}`,
      c = () => {
        o[a] = [], s.forEach(h => o[a].push(h.editorInfo.id)), this.storageService.store(yme.conflictingDefaultsStorageID, JSON.stringify(o), 0, 1);
      };
    if (o[a] && o[a].find(h => h === i.editorId)) return;
    const u = this.notificationService.prompt(_i.Warning, k(12398, null), [{
      label: k(12399, null),
      run: async () => {
        const h = await this.doPickEditor(n, !0);
        if (!h) return;
        n.options = h;
        const p = await this.resolveEditor(n, r);
        p === 1 || p === 2 || r.replaceEditors([{
          editor: i,
          replacement: p.editor,
          options: p.options ?? h
        }]);
      }
    }, {
      label: k(12400, null, t),
      run: c
    }]).onDidClose(() => {
      c(), u.dispose();
    });
  }
  mapEditorsToQuickPickEntry(e, t) {
    const n = this.editorGroupService.activeGroup.findEditors(e).at(0);
    let i = e.scheme === ft.untitled ? this._registeredEditors.filter(u => u.editorInfo.priority !== _b.exclusive) : this.findMatchingEditors(e);
    i = eg(i, u => u.editorInfo.id);
    const r = this.getAssociationsForResource(e)[0]?.viewType;
    i = i.sort((u, h) => u.editorInfo.id === yS.id ? -1 : h.editorInfo.id === yS.id ? 1 : Rye(h.editorInfo.priority) - Rye(u.editorInfo.priority));
    const s = [],
      o = k(12401, null),
      a = k(12402, null),
      c = k(12403, null);
    let l = r;
    if (!l && i.length > 2 && i[1]?.editorInfo.priority !== _b.option && (l = i[1]?.editorInfo.id), l || (l = yS.id), i.forEach(u => {
      const h = n?.editorId ?? yS.id,
        p = n ? u.editorInfo.id === h : !1,
        g = u.editorInfo.id === l,
        f = {
          id: u.editorInfo.id,
          label: u.editorInfo.label,
          description: p && g ? c : p ? o : g ? a : void 0,
          detail: u.editorInfo.detail ?? u.editorInfo.priority
        };
      s.push(f);
    }), !t && o1(e) !== "") {
      const u = {
        type: "separator"
      };
      s.push(u);
      const h = {
        id: yme.configureDefaultID,
        label: k(12404, null, `*${o1(e)}`)
      };
      s.push(h);
    }
    return s;
  }
  async doPickEditor(e, t) {
    let n = Cd.getOriginalUri(e, {
      supportSideBySide: Qd.PRIMARY
    });
    n === void 0 && (n = Ae.from({
      scheme: ft.untitled
    }));
    const i = this.mapEditorsToQuickPickEntry(n, t),
      r = new We(),
      s = r.add(this.quickInputService.createQuickPick({
        useSeparators: !0
      })),
      o = t ? k(12405, null, `*${o1(n)}`) : k(12406, null, _o(n));
    s.placeholder = o, s.canAcceptInBackground = !0, s.items = i;
    const a = s.items.find(l => l.type === "item");
    a && (s.selectedItems = [a]);
    const c = await new Promise(l => {
      r.add(s.onDidAccept(u => {
        let h;
        s.selectedItems.length === 1 && (h = {
          item: s.selectedItems[0],
          keyMods: s.keyMods,
          openInBackground: u.inBackground
        }), n && t && h?.item.id && this.updateUserAssociations(`*${o1(n)}`, h.item.id), l(h);
      })), r.add(s.onDidHide(() => {
        r.dispose(), l(void 0);
      })), r.add(s.onDidTriggerItemButton(u => {
        l({
          item: u.item,
          openInBackground: !1
        }), n && u.item && u.item.id && this.updateUserAssociations(`*${o1(n)}`, u.item.id);
      })), s.show();
    });
    if (s.dispose(), c) return c.item.id === yme.configureDefaultID ? this.doPickEditor(e, !0) : {
      ...e.options,
      override: c.item.id,
      preserveFocus: c.openInBackground || e.options?.preserveFocus
    };
  }
  cacheEditors() {
    const e = new Set();
    for (const [n, i] of this._flattenedEditors) i.find(s => s.editorInfo.priority !== _b.option && s.editorInfo.id !== yS.id) && (Int(n) ? e.add(`${n.pattern}`) : e.add(n));
    const t = this.getAllUserAssociations();
    for (const n of t) n.filenamePattern && e.add(n.filenamePattern);
    this.storageService.store(yme.cacheStorageID, JSON.stringify(Array.from(e)), 0, 1);
  }
  resourceMatchesCache(e) {
    if (!this.cache) return !1;
    for (const t of this.cache) if (llr(t, e)) return !0;
    return !1;
  }
};
yme.configureDefaultID = "promptOpenWith.configureDefault", yme.cacheStorageID = "editorOverrideService.cache", yme.conflictingDefaultsStorageID = "editorOverrideService.conflictingDefaults", yme = re([C(0, ys), C(1, wt), C(2, qt), C(3, Vs), C(4, pi), C(5, _n), C(6, Ua), C(7, Gn)], yme), un(Vx, yme, 0), I(), gn(), Mn(), sR(), Xn();
var Gqn = class {
  constructor(e) {
    this.logService = e, this._providers = new Map();
  }
  isEnabled() {
    return this._providers.size > 0;
  }
  registerAiRelatedInformationProvider(e, t) {
    const n = this._providers.get(e) ?? [];
    return n.push(t), this._providers.set(e, n), {
      dispose: () => {
        const i = this._providers.get(e) ?? [],
          r = i.indexOf(t);
        r !== -1 && i.splice(r, 1), i.length === 0 && this._providers.delete(e);
      }
    };
  }
  async getRelatedInformation(e, t, n) {
    if (this._providers.size === 0) throw new Error("No related information providers registered");
    const i = [];
    for (const o of t) {
      const a = this._providers.get(o);
      a && i.push(...a);
    }
    if (i.length === 0) throw new Error("No related information providers registered for the given types");
    const r = Dk.create(),
      s = i.map(o => Vb(async a => {
        try {
          return (await o.provideAiRelatedInformation(e, a)).filter(l => t.includes(l.type));
        } catch {}
        return [];
      }));
    try {
      const o = await op(Promise.allSettled(s), Gqn.DEFAULT_TIMEOUT, () => {
        s.forEach(c => c.cancel()), this.logService.warn("[AiRelatedInformationService]: Related information provider timed out");
      });
      return o ? o.filter(c => c.status === "fulfilled").flatMap(c => c.value) : [];
    } finally {
      r.stop(), this.logService.trace(`[AiRelatedInformationService]: getRelatedInformation took ${r.elapsed()}ms`);
    }
  }
};
Gqn.DEFAULT_TIMEOUT = 1e3 * 10, Gqn = re([C(0, Gn)], Gqn), un(kGn, Gqn, 1), I(), ut(), Qt(), Nc(), $i(), L8(), Wi(), di(), we(), Vn(), Ct(), Sn(), Gc(), pT(), nt(), ep(), dn(), br(), Mn(), Jt(), FR(), hi(), ii(), enr(), Tu(), ul(), Nd(), Xn(), ro(), I8n();