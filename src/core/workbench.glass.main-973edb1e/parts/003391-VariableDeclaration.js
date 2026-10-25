var vYs = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this.editorGroupService = e, this.instantiationService = n, this.fileService = i, this.configurationService = r, this.contextService = s, this.uriIdentityService = o, this.editorResolverService = a, this.workspaceTrustRequestService = l, this.hostService = c, this.textEditorService = u, this._onDidActiveEditorChange = this._register(new Ze()), this.onDidActiveEditorChange = this._onDidActiveEditorChange.event, this._onDidVisibleEditorsChange = this._register(new Ze()), this.onDidVisibleEditorsChange = this._onDidVisibleEditorsChange.event, this._onDidEditorsChange = this._register(new Ze()), this.onDidEditorsChange = this._onDidEditorsChange.event, this._onWillOpenEditor = this._register(new Ze()), this.onWillOpenEditor = this._onWillOpenEditor.event, this._onDidCloseEditor = this._register(new Ze()), this.onDidCloseEditor = this._onDidCloseEditor.event, this._onDidOpenEditorFail = this._register(new Ze()), this.onDidOpenEditorFail = this._onDidOpenEditorFail.event, this._onDidMostRecentlyActiveEditorsChange = this._register(new Ze()), this.onDidMostRecentlyActiveEditorsChange = this._onDidMostRecentlyActiveEditorsChange.event, this.lastActiveEditor = void 0, this.activeOutOfWorkspaceWatchers = new od(), this.closeOnFileDelete = !1, this.editorGroupsContainer = t ?? e, this.editorsObserver = this._register(this.instantiationService.createInstance(Csn, this.editorGroupsContainer)), this.onConfigurationUpdated(), this.registerListeners();
  }
  createScoped(t, e) {
    return e.add(this.instantiationService.createInstance(vYs, t === "main" ? this.editorGroupService.mainPart : t));
  }
  registerListeners() {
    this.editorGroupsContainer === this.editorGroupService.mainPart || this.editorGroupsContainer === this.editorGroupService ? this.editorGroupService.whenReady.then(() => this.onEditorGroupsReady()) : this.onEditorGroupsReady(), this._register(this.editorGroupsContainer.onDidChangeActiveGroup(t => this.handleActiveEditorChange(t))), this._register(this.editorGroupsContainer.onDidAddGroup(t => this.registerGroupListeners(t))), this._register(this.editorsObserver.onDidMostRecentlyActiveEditorsChange(() => this._onDidMostRecentlyActiveEditorsChange.fire())), this._register(this.onDidVisibleEditorsChange(() => this.handleVisibleEditorsChange())), this._register(this.fileService.onDidRunOperation(t => this.onDidRunFileOperation(t))), this._register(this.fileService.onDidFilesChange(t => this.onDidFilesChange(t))), this._register(this.configurationService.onDidChangeConfiguration(t => this.onConfigurationUpdated(t)));
  }
  onEditorGroupsReady() {
    for (const t of this.editorGroupsContainer.groups) this.registerGroupListeners(t);
    this.activeEditor && (this.doHandleActiveEditorChangeEvent(), this._onDidVisibleEditorsChange.fire());
  }
  handleActiveEditorChange(t) {
    t === this.editorGroupsContainer.activeGroup && (!this.lastActiveEditor && !t.activeEditor || this.doHandleActiveEditorChangeEvent());
  }
  doHandleActiveEditorChangeEvent() {
    const t = this.editorGroupsContainer.activeGroup;
    this.lastActiveEditor = t.activeEditor ?? void 0, this._onDidActiveEditorChange.fire();
  }
  registerGroupListeners(t) {
    const e = new Pt();
    e.add(t.onDidModelChange(n => {
      this._onDidEditorsChange.fire({
        groupId: t.id,
        event: n
      });
    })), e.add(t.onDidActiveEditorChange(() => {
      this.handleActiveEditorChange(t), this._onDidVisibleEditorsChange.fire();
    })), e.add(t.onWillOpenEditor(n => {
      this._onWillOpenEditor.fire(n);
    })), e.add(t.onDidCloseEditor(n => {
      this._onDidCloseEditor.fire(n);
    })), e.add(t.onDidOpenEditorFail(n => {
      this._onDidOpenEditorFail.fire({
        editor: n,
        groupId: t.id
      });
    })), sn.once(t.onWillDispose)(() => {
      Bc(e);
    });
  }
  handleVisibleEditorsChange() {
    const t = new lZ();
    for (const e of this.visibleEditors) {
      const n = Tk(xm([$m.getCanonicalUri(e, {
        supportSideBySide: Mm.PRIMARY
      }), $m.getCanonicalUri(e, {
        supportSideBySide: Mm.SECONDARY
      })]), i => i.toString());
      for (const i of n) this.fileService.hasProvider(i) && !this.contextService.isInsideWorkspace(i) && t.add(i);
    }
    for (const e of this.activeOutOfWorkspaceWatchers.keys()) t.has(e) || (Bc(this.activeOutOfWorkspaceWatchers.get(e)), this.activeOutOfWorkspaceWatchers.delete(e));
    for (const e of t.keys()) if (!this.activeOutOfWorkspaceWatchers.get(e)) {
      const n = this.fileService.watch(e);
      this.activeOutOfWorkspaceWatchers.set(e, n);
    }
  }
  async onDidRunFileOperation(t) {
    t.isOperation(2) && this.handleMovedFile(t.resource, t.target.resource), (t.isOperation(1) || t.isOperation(2)) && this.handleDeletedFile(t.resource, !1, t.target ? t.target.resource : void 0);
  }
  onDidFilesChange(t) {
    t.gotDeleted() && this.handleDeletedFile(t, !0);
  }
  async handleMovedFile(t, e) {
    for (const n of this.editorGroupsContainer.groups) {
      const i = [];
      for (const r of n.editors) {
        const s = r.resource;
        if (!s || !this.uriIdentityService.extUri.isEqualOrParent(s, t)) continue;
        let o;
        if (this.uriIdentityService.extUri.isEqual(t, s)) o = e;else {
          const c = NMo(s.path, t.path, this.uriIdentityService.extUri.ignorePathCasing(s));
          o = js(e, s.path.substr(c + t.path.length + 1));
        }
        const a = await r.rename(n.id, o);
        if (!a) return;
        const l = {
          preserveFocus: !0,
          pinned: n.isPinned(r),
          sticky: n.isSticky(r),
          index: n.getIndexOfEditor(r),
          inactive: !n.isActive(r)
        };
        Pk(a.editor) ? i.push({
          editor: r,
          replacement: a.editor,
          options: {
            ...a.options,
            ...l
          }
        }) : i.push({
          editor: r,
          replacement: {
            ...a.editor,
            options: {
              ...a.editor.options,
              ...l
            }
          }
        });
      }
      i.length && this.replaceEditors(i, n);
    }
  }
  onConfigurationUpdated(t) {
    if (t && !t.affectsConfiguration("workbench.editor.closeOnFileDelete")) return;
    const e = this.configurationService.getValue();
    typeof e.workbench?.editor?.closeOnFileDelete == "boolean" ? this.closeOnFileDelete = e.workbench.editor.closeOnFileDelete : this.closeOnFileDelete = !1;
  }
  handleDeletedFile(t, e, n) {
    if (!(e && !this.closeOnFileDelete)) for (const i of this.getAllNonDirtyEditors({
      includeUntitled: !1,
      supportSideBySide: !0
    })) (async () => {
      const r = i.resource;
      if (r && (this.closeOnFileDelete || !e)) {
        if (n && this.uriIdentityService.extUri.isEqualOrParent(r, n)) return;
        let s = !1;
        if (t instanceof att ? s = t.contains(r, 2) : s = this.uriIdentityService.extUri.isEqualOrParent(r, t), !s) return;
        let o = !1;
        e && this.fileService.hasProvider(r) && (await pd(100), o = await this.fileService.exists(r)), !o && !i.isDisposed() && i.dispose();
      }
    })();
  }
  getAllNonDirtyEditors(t) {
    const e = [];
    function n(i) {
      i.hasCapability(4) && !t.includeUntitled || i.isDirty() || e.push(i);
    }
    for (const i of this.editors) t.supportSideBySide && i instanceof pC ? (n(i.primary), n(i.secondary)) : n(i);
    return e;
  }
  get activeEditorPane() {
    return this.editorGroupsContainer.activeGroup?.activeEditorPane;
  }
  get activeTextEditorControl() {
    const t = this.activeEditorPane;
    if (t) {
      const e = t.getControl();
      if (Z1(e) || Gj(e)) return e;
      if (Vbn(e) && Z1(e.activeCodeEditor)) return e.activeCodeEditor;
    }
  }
  get activeTextEditorLanguageId() {
    let t;
    const e = this.activeTextEditorControl;
    return Gj(e) ? t = e.getModifiedEditor() : t = e, t?.getModel()?.getLanguageId();
  }
  get count() {
    return this.editorsObserver.count;
  }
  get editors() {
    return this.getEditors(1).map(({
      editor: t
    }) => t);
  }
  getEditors(t, e) {
    switch (t) {
      case 0:
        return e?.excludeSticky ? this.editorsObserver.editors.filter(({
          groupId: n,
          editor: i
        }) => !this.editorGroupsContainer.getGroup(n)?.isSticky(i)) : this.editorsObserver.editors;
      case 1:
        {
          const n = [];
          for (const i of this.editorGroupsContainer.getGroups(2)) n.push(...i.getEditors(1, e).map(r => ({
            editor: r,
            groupId: i.id
          })));
          return n;
        }
    }
  }
  get activeEditor() {
    const t = this.editorGroupsContainer.activeGroup;
    return t ? t.activeEditor ?? void 0 : void 0;
  }
  get visibleEditorPanes() {
    return xm(this.editorGroupsContainer.groups.map(t => t.activeEditorPane));
  }
  get visibleTextEditorControls() {
    return this.doGetVisibleTextEditorControls(this.visibleEditorPanes);
  }
  doGetVisibleTextEditorControls(t) {
    const e = [];
    for (const n of t) {
      const i = [];
      n instanceof L$ ? (i.push(n.getPrimaryEditorPane()?.getControl()), i.push(n.getSecondaryEditorPane()?.getControl())) : i.push(n.getControl());
      for (const r of i) (Z1(r) || Gj(r)) && e.push(r);
    }
    return e;
  }
  getVisibleTextEditorControls(t) {
    return this.doGetVisibleTextEditorControls(xm(this.editorGroupsContainer.getGroups(t === 1 ? 2 : 1).map(e => e.activeEditorPane)));
  }
  get visibleEditors() {
    return xm(this.editorGroupsContainer.groups.map(t => t.activeEditor));
  }
  async openEditor(t, e, n) {
    let i,
      r = Pk(t) ? e : t.options,
      s;
    if (Db1(e) && (n = e), !Pk(t)) {
      const o = await this.editorResolverService.resolveEditor(t, n);
      if (o === 1) return;
      uyn(o) && (i = o.editor, r = o.options, s = o.group);
    }
    if (i || (i = Pk(t) ? t : await this.textEditorService.resolveTextEditor(t)), !s) {
      let o;
      const a = this.instantiationService.invokeFunction(dDi, {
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
  async openEditors(t, e, n) {
    if (n?.validateTrust && !(await this.handleWorkspaceTrust(t))) return [];
    const i = new Map();
    for (const s of t) {
      let o, a;
      if (!Y8t(s)) {
        const c = await this.editorResolverService.resolveEditor(s, e);
        if (c === 1) continue;
        uyn(c) && (o = c, a = c.group);
      }
      if (o || (o = Y8t(s) ? s : {
        editor: await this.textEditorService.resolveTextEditor(s),
        options: s.options
      }), !a) {
        const c = this.instantiationService.invokeFunction(dDi, o, e);
        c instanceof Promise ? [a] = await c : [a] = c;
      }
      let l = i.get(a);
      l || (l = [], i.set(a, l)), l.push(o);
    }
    const r = [];
    for (const [s, o] of i) r.push(s.openEditors(o));
    return xm(await x_.settled(r));
  }
  async handleWorkspaceTrust(t) {
    const {
      resources: e,
      diffMode: n,
      mergeMode: i
    } = this.extractEditorResources(t);
    switch (await this.workspaceTrustRequestService.requestOpenFilesTrust(e)) {
      case 1:
        return !0;
      case 2:
        return await this.hostService.openWindow(e.map(s => ({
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
  extractEditorResources(t) {
    const e = new lZ();
    let n = !1,
      i = !1;
    for (const r of t) if (Y8t(r)) {
      const s = $m.getOriginalUri(r.editor, {
        supportSideBySide: Mm.BOTH
      });
      st.isUri(s) ? e.add(s) : s && (s.primary && e.add(s.primary), s.secondary && e.add(s.secondary), n = r.editor instanceof DP);
    } else RRe(r) && (st.isUri(r.input1) && e.add(r.input1.resource), st.isUri(r.input2) && e.add(r.input2.resource), st.isUri(r.base) && e.add(r.base.resource), st.isUri(r.result) && e.add(r.result.resource), i = !0), sne(r) ? (st.isUri(r.original.resource) && e.add(r.original.resource), st.isUri(r.modified.resource) && e.add(r.modified.resource), n = !0) : jY(r) && e.add(r.resource);
    return {
      resources: Array.from(e.keys()),
      diffMode: n,
      mergeMode: i
    };
  }
  isOpened(t) {
    return this.editorsObserver.hasEditor({
      resource: this.uriIdentityService.asCanonicalUri(t.resource),
      typeId: t.typeId,
      editorId: t.editorId
    });
  }
  isVisible(t) {
    for (const e of this.editorGroupsContainer.groups) if (e.activeEditor?.matches(t)) return !0;
    return !1;
  }
  async closeEditor({
    editor: t,
    groupId: e
  }, n) {
    await this.editorGroupsContainer.getGroup(e)?.closeEditor(t, n);
  }
  async closeEditors(t, e) {
    const n = new Map();
    for (const {
      editor: i,
      groupId: r
    } of t) {
      const s = this.editorGroupsContainer.getGroup(r);
      if (!s) continue;
      let o = n.get(s);
      o || (o = [], n.set(s, o)), o.push(i);
    }
    for (const [i, r] of n) await i.closeEditors(r, e);
  }
  findEditors(t, e, n) {
    const i = st.isUri(t) ? t : t.resource,
      r = st.isUri(t) ? void 0 : t.typeId;
    if (e?.supportSideBySide !== Mm.ANY && e?.supportSideBySide !== Mm.SECONDARY && !this.editorsObserver.hasEditors(i)) return st.isUri(t) || Dv(n) ? [] : void 0;
    if (Dv(n)) {
      const s = [];
      for (const o of this.editorGroupsContainer.getGroups(1)) {
        const a = [];
        if (st.isUri(t)) a.push(...this.findEditors(t, e, o));else {
          const l = this.findEditors(t, e, o);
          l && a.push(l);
        }
        s.push(...a.map(l => ({
          editor: l,
          groupId: o.id
        })));
      }
      return s;
    } else {
      const s = typeof n == "number" ? this.editorGroupsContainer.getGroup(n) : n;
      if (st.isUri(t)) return s ? s.findEditors(i, e) : [];
      {
        if (!s) return;
        const o = s.findEditors(i, e);
        for (const a of o) if (a.typeId === r) return a;
        return;
      }
    }
  }
  async replaceEditors(t, e) {
    const n = typeof e == "number" ? this.editorGroupsContainer.getGroup(e) : e,
      i = [];
    for (const r of t) {
      let s;
      if (!Pk(r.replacement)) {
        const o = await this.editorResolverService.resolveEditor(r.replacement, n);
        if (o === 1) continue;
        uyn(o) && (s = {
          editor: r.editor,
          replacement: o.editor,
          options: o.options,
          forceReplaceDirty: r.forceReplaceDirty
        });
      }
      s || (s = {
        editor: r.editor,
        replacement: kfh(r) ? r.replacement : await this.textEditorService.resolveTextEditor(r.replacement),
        options: kfh(r) ? r.options : r.replacement.options,
        forceReplaceDirty: r.forceReplaceDirty
      }), i.push(s);
    }
    return n?.replaceEditors(i);
  }
  async save(t, e) {
    Array.isArray(t) || (t = [t]);
    const n = this.getUniqueEditors(t),
      i = [],
      r = [];
    if (e?.saveAs) r.push(...n);else for (const {
      groupId: o,
      editor: a
    } of n) a.hasCapability(4) ? r.push({
      groupId: o,
      editor: a
    }) : i.push({
      groupId: o,
      editor: a
    });
    const s = await x_.settled(i.map(({
      groupId: o,
      editor: a
    }) => (e?.reason === 1 && this.editorGroupsContainer.getGroup(o)?.pinEditor(a), a.save(o, e))));
    for (const {
      groupId: o,
      editor: a
    } of r) {
      if (a.isDisposed()) continue;
      const c = {
          pinned: !0,
          viewState: (await this.openEditor(a, o))?.getViewState()
        },
        u = e?.saveAs ? await a.saveAs(o, e) : await a.save(o, e);
      if (s.push(u), !u) break;
      if (!a.matches(u)) {
        const d = a.hasCapability(4) ? this.editorGroupsContainer.groups.map(h => h.id) : [o];
        for (const h of d) u instanceof MA ? await this.replaceEditors([{
          editor: a,
          replacement: u,
          options: c
        }], h) : await this.replaceEditors([{
          editor: a,
          replacement: {
            ...u,
            options: c
          }
        }], h);
      }
    }
    return {
      success: s.every(o => !!o),
      editors: xm(s)
    };
  }
  saveAll(t) {
    return this.save(this.getAllModifiedEditors(t), t);
  }
  async revert(t, e) {
    Array.isArray(t) || (t = [t]);
    const n = this.getUniqueEditors(t);
    return await x_.settled(n.map(async ({
      groupId: i,
      editor: r
    }) => (this.editorGroupsContainer.getGroup(i)?.pinEditor(r), r.revert(i, e)))), !n.some(({
      editor: i
    }) => i.isDirty());
  }
  async revertAll(t) {
    return this.revert(this.getAllModifiedEditors(t), t);
  }
  getAllModifiedEditors(t) {
    const e = [];
    for (const n of this.editorGroupsContainer.getGroups(1)) for (const i of n.getEditors(0)) i.isModified() && ((typeof t?.includeUntitled == "boolean" || !t?.includeUntitled?.includeScratchpad) && i.hasCapability(512) || !t?.includeUntitled && i.hasCapability(4) || t?.excludeSticky && n.isSticky(i) || e.push({
      groupId: n.id,
      editor: i
    }));
    return e;
  }
  getUniqueEditors(t) {
    const e = [];
    for (const {
      editor: n,
      groupId: i
    } of t) e.some(r => r.editor.matches(n)) || e.push({
      editor: n,
      groupId: i
    });
    return e;
  }
  dispose() {
    super.dispose(), this.activeOutOfWorkspaceWatchers.forEach(t => Bc(t)), this.activeOutOfWorkspaceWatchers.clear();
  }
};
vYs = Ae([F(1, wa), F(2, _n), F(3, Vr), F(4, fi), F(5, kr), F(6, rh), F(7, NF), F(8, zCe), F(9, Ec), F(10, D3t), F(11, KB)], vYs), Cn(mr, new qp(vYs, [void 0], !1)), E(), WB(), ho(), Ve(), Rr(), Sn(), ur(), dB(), cd(), Nd(), Yi(), LF(), Gu(), Lt(), Gs(), Un(), er(), id(), Xi(), vxt(), kt(), OV(), qt();
var oIe = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.editorGroupService = t, this.instantiationService = e, this.configurationService = n, this.quickInputService = i, this.notificationService = r, this.storageService = s, this.extensionService = o, this.logService = a, this._onDidChangeEditorRegistrations = this._register(new Lse()), this.onDidChangeEditorRegistrations = this._onDidChangeEditorRegistrations.event, this._editors = new Map(), this._flattenedEditors = new Map(), this._shouldReFlattenEditors = !0, this.cache = new Set(JSON.parse(this.storageService.get(oIe.cacheStorageID, 0, JSON.stringify([])))), this.storageService.remove(oIe.cacheStorageID, 0), this._register(this.storageService.onWillSaveState(() => {
      this.cacheEditors();
    })), this._register(this.extensionService.onDidRegisterExtensions(() => {
      this.cache = void 0;
    }));
  }
  resolveUntypedInputAndGroup(t, e) {
    const n = t,
      i = this.instantiationService.invokeFunction(dDi, n, e);
    if (i instanceof Promise) return i.then(([r, s]) => [n, r, s]);
    {
      const [r, s] = i;
      return [n, r, s];
    }
  }
  async resolveEditor(t, e) {
    if (this._flattenedEditors = this._flattenEditorsMap(), U6e(t)) return this.doResolveSideBySideEditor(t, e);
    let n;
    const i = this.resolveUntypedInputAndGroup(t, e);
    if (i instanceof Promise ? n = await i : n = i, !n) return 2;
    const [r, s, o] = n;
    o && (r.options = {
      ...r.options,
      activation: o
    });
    let a = $m.getCanonicalUri(r, {
      supportSideBySide: Mm.PRIMARY
    });
    if (this.cache && a && this.resourceMatchesCache(a) && (await this.extensionService.whenInstalledExtensionsRegistered()), a === void 0) a = st.from({
      scheme: Mt.untitled
    });else if (a.scheme === void 0 || a === null) return 2;
    if (r.options?.override === sit.PICK) {
      const d = await this.doPickEditor(r);
      if (!d) return 1;
      r.options = d;
    }
    let {
      editor: l,
      conflictingDefault: c
    } = this.getEditor(a, r.options?.override);
    if (!l && (r.options?.override || Y8t(t))) return 2;
    if (!l) {
      const d = this.getEditor(a, lT.id);
      if (l = d?.editor, c = d?.conflictingDefault, !l) return 2;
    }
    if (sne(r) && r.options?.override === void 0) {
      let d = $m.getCanonicalUri(r, {
        supportSideBySide: Mm.SECONDARY
      });
      d || (d = st.from({
        scheme: Mt.untitled
      }));
      const {
        editor: h
      } = this.getEditor(d, void 0);
      if (!h || l.editorInfo.id !== h.editorInfo.id) {
        const {
          editor: p,
          conflictingDefault: f
        } = this.getEditor(a, lT.id);
        l = p, c = f;
      }
      if (!l) return 2;
    }
    if (r.options = {
      override: l.editorInfo.id,
      ...r.options
    }, l.editorFactoryObject.createDiffEditorInput === void 0 && sne(r)) return 2;
    const u = await this.doResolveEditor(r, s, l);
    return c && u && (await this.doHandleConflictingDefaults(a, l.editorInfo.label, r, u.editor, s)), u ? (u.editor.editorId !== l.editorInfo.id && this.logService.warn(`Editor ID Mismatch: ${u.editor.editorId} !== ${l.editorInfo.id}. This will cause bugs. Please ensure editorInput.editorId matches the registered id`), {
      ...u,
      group: s
    }) : 1;
  }
  async doResolveSideBySideEditor(t, e) {
    const n = await this.resolveEditor(t.primary, e);
    if (!uyn(n)) return 2;
    const i = await this.resolveEditor(t.secondary, n.group ?? e);
    return uyn(i) ? {
      group: n.group ?? i.group,
      editor: this.instantiationService.createInstance(pC, t.label, t.description, i.editor, n.editor),
      options: t.options
    } : 2;
  }
  bufferChangeEvents(t) {
    this._onDidChangeEditorRegistrations.pause();
    try {
      t();
    } finally {
      this._onDidChangeEditorRegistrations.resume();
    }
  }
  registerEditor(t, e, n, i) {
    let r = this._editors.get(t);
    r === void 0 && (r = new Map(), this._editors.set(t, r));
    let s = r.get(e.id);
    s === void 0 && (s = []);
    const o = LPo(s, {
      globPattern: t,
      editorInfo: e,
      options: n,
      editorFactoryObject: i
    });
    return r.set(e.id, s), this._shouldReFlattenEditors = !0, this._onDidChangeEditorRegistrations.fire(), On(() => {
      o(), s && s.length === 0 && r?.delete(e.id), this._shouldReFlattenEditors = !0, this._onDidChangeEditorRegistrations.fire();
    });
  }
  getAssociationsForResource(t) {
    let n = this.getAllUserAssociations().filter(r => r.filenamePattern && _vs(r.filenamePattern, t));
    n = n.sort((r, s) => (s.filenamePattern?.length ?? 0) - (r.filenamePattern?.length ?? 0));
    const i = this._registeredEditors;
    return n.filter(r => i.find(s => s.editorInfo.id === r.viewType));
  }
  getAllUserAssociations() {
    const t = this.configurationService.inspect(lTl) || {},
      e = t.defaultValue ?? {},
      n = t.workspaceValue ?? {},
      i = t.userValue ?? {},
      r = {
        ...n
      };
    for (const [o, a] of Object.entries({
      ...e,
      ...i
    })) r[o] === void 0 && (r[o] = a);
    const s = [];
    for (const [o, a] of Object.entries(r)) {
      const l = {
        filenamePattern: o,
        viewType: a
      };
      s.push(l);
    }
    return s;
  }
  _flattenEditorsMap() {
    if (!this._shouldReFlattenEditors) return this._flattenedEditors;
    this._shouldReFlattenEditors = !1;
    const t = new Map();
    for (const [e, n] of this._editors) {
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
      t.set(e, i);
    }
    return t;
  }
  get _registeredEditors() {
    return Array.from(this._flattenedEditors.values()).flat();
  }
  updateUserAssociations(t, e) {
    const n = {
        viewType: e,
        filenamePattern: t
      },
      i = this.getAllUserAssociations(),
      r = Object.create(null);
    for (const s of [...i, n]) s.filenamePattern && (r[s.filenamePattern] = s.viewType);
    this.configurationService.updateValue(lTl, r);
  }
  findMatchingEditors(t) {
    const e = this.getAssociationsForResource(t),
      n = [];
    for (const [i, r] of this._flattenedEditors) for (const s of r) (e.find(a => a.viewType === s.editorInfo.id) && s.editorInfo.priority !== nw.exclusive || _vs(i, t)) && n.push(s);
    return n.sort((i, r) => EMe(r.editorInfo.priority) === EMe(i.editorInfo.priority) && typeof r.globPattern == "string" && typeof i.globPattern == "string" ? r.globPattern.length - i.globPattern.length : EMe(r.editorInfo.priority) - EMe(i.editorInfo.priority));
  }
  getEditors(t) {
    if (this._flattenedEditors = this._flattenEditorsMap(), st.isUri(t)) {
      const e = this.findMatchingEditors(t);
      return e.find(n => n.editorInfo.priority === nw.exclusive) ? [] : e.map(n => n.editorInfo);
    }
    return Tk(this._registeredEditors.map(e => e.editorInfo), e => e.id);
  }
  getEditor(t, e) {
    const n = (c, u) => c.find(d => d.options && d.options.canSupportResource !== void 0 ? d.editorInfo.id === u && d.options.canSupportResource(t) : d.editorInfo.id === u);
    if (e && e !== sit.EXCLUSIVE_ONLY) {
      const c = this._registeredEditors;
      return {
        editor: n(c, e),
        conflictingDefault: !1
      };
    }
    const i = this.findMatchingEditors(t),
      r = this.getAssociationsForResource(t),
      s = e === sit.EXCLUSIVE_ONLY ? nw.exclusive : nw.builtin;
    let o = i.filter(c => EMe(c.editorInfo.priority) >= EMe(s) && c.editorInfo.id !== lT.id);
    if (o.length === 0) return {
      editor: r[0] && s !== nw.exclusive ? n(i, r[0].viewType) : void 0,
      conflictingDefault: !1
    };
    const a = o[0].editorInfo.priority === nw.exclusive ? o[0].editorInfo.id : r[0]?.viewType || o[0].editorInfo.id;
    let l = !1;
    return o = o.filter(c => c.editorInfo.priority !== nw.exclusive), r.length === 0 && o.length > 1 && (l = !0), {
      editor: n(i, a),
      conflictingDefault: l
    };
  }
  async doResolveEditor(t, e, n) {
    let i = t.options;
    const r = $m.getCanonicalUri(t, {
      supportSideBySide: Mm.PRIMARY
    });
    if (i && typeof i.activation > "u" && (i = {
      ...i,
      activation: i.preserveFocus ? MZ.RESTORE : void 0
    }), RRe(t)) {
      if (!n.editorFactoryObject.createMergeEditorInput) return;
      const l = await n.editorFactoryObject.createMergeEditorInput(t, e);
      return {
        editor: l.editor,
        options: l.options ?? i
      };
    }
    if (sne(t)) {
      if (!n.editorFactoryObject.createDiffEditorInput) return;
      const l = await n.editorFactoryObject.createDiffEditorInput(t, e);
      return {
        editor: l.editor,
        options: l.options ?? i
      };
    }
    if (cyn(t)) {
      if (!n.editorFactoryObject.createInlineMultiDiffEditorInput) return;
      const l = await n.editorFactoryObject.createInlineMultiDiffEditorInput(t, e);
      return {
        editor: l.editor,
        options: l.options ?? i
      };
    }
    if (lyn(t)) {
      if (!n.editorFactoryObject.createMultiDiffEditorInput) return;
      const l = await n.editorFactoryObject.createMultiDiffEditorInput(t, e);
      return {
        editor: l.editor,
        options: l.options ?? i
      };
    }
    if (U6e(t)) throw new Error("Untyped side by side editor input not supported here.");
    if (mfh(t)) {
      if (!n.editorFactoryObject.createUntitledEditorInput) return;
      const l = await n.editorFactoryObject.createUntitledEditorInput(t, e);
      return {
        editor: l.editor,
        options: l.options ?? i
      };
    }
    if (r === void 0) throw new Error("Undefined resource on non untitled editor input.");
    if (typeof n.options?.singlePerResource == "function" ? n.options.singlePerResource() : n.options?.singlePerResource) {
      const l = this.findExistingEditorsForResource(r, n.editorInfo.id);
      if (l.length) {
        const c = await this.moveExistingEditorForResource(l, e);
        return c ? {
          editor: c,
          options: i
        } : void 0;
      }
    }
    if (!n.editorFactoryObject.createEditorInput) return;
    const o = await n.editorFactoryObject.createEditorInput(t, e);
    return i = o.options ?? i, {
      editor: o.editor,
      options: i
    };
  }
  async moveExistingEditorForResource(t, e) {
    const n = t[0];
    for (const {
      editor: i,
      group: r
    } of t) if (i !== n.editor && !(await r.closeEditor(i))) return;
    if (!(e.id !== n.group.id && !n.group.moveEditor(n.editor, e))) return n.editor;
  }
  findExistingEditorsForResource(t, e) {
    const n = [],
      i = Tk([...this.editorGroupService.groups]);
    for (const r of i) for (const s of r.editors) Xc(s.resource, t) && s.editorId === e && n.push({
      editor: s,
      group: r
    });
    return n;
  }
  async doHandleConflictingDefaults(t, e, n, i, r) {
    const s = this.findMatchingEditors(t),
      o = JSON.parse(this.storageService.get(oIe.conflictingDefaultsStorageID, 0, "{}")),
      a = `*${n2(t)}`,
      l = () => {
        o[a] = [], s.forEach(d => o[a].push(d.editorInfo.id)), this.storageService.store(oIe.conflictingDefaultsStorageID, JSON.stringify(o), 0, 1);
      };
    if (o[a] && o[a].find(d => d === i.editorId)) return;
    const u = this.notificationService.prompt(ii.Warning, D(12398, null), [{
      label: D(12399, null),
      run: async () => {
        const d = await this.doPickEditor(n, !0);
        if (!d) return;
        n.options = d;
        const h = await this.resolveEditor(n, r);
        h === 1 || h === 2 || r.replaceEditors([{
          editor: i,
          replacement: h.editor,
          options: h.options ?? d
        }]);
      }
    }, {
      label: D(12400, null, e),
      run: l
    }]).onDidClose(() => {
      l(), u.dispose();
    });
  }
  mapEditorsToQuickPickEntry(t, e) {
    const n = this.editorGroupService.activeGroup.findEditors(t).at(0);
    let i = t.scheme === Mt.untitled ? this._registeredEditors.filter(u => u.editorInfo.priority !== nw.exclusive) : this.findMatchingEditors(t);
    i = Tk(i, u => u.editorInfo.id);
    const r = this.getAssociationsForResource(t)[0]?.viewType;
    i = i.sort((u, d) => u.editorInfo.id === lT.id ? -1 : d.editorInfo.id === lT.id ? 1 : EMe(d.editorInfo.priority) - EMe(u.editorInfo.priority));
    const s = [],
      o = D(12401, null),
      a = D(12402, null),
      l = D(12403, null);
    let c = r;
    if (!c && i.length > 2 && i[1]?.editorInfo.priority !== nw.option && (c = i[1]?.editorInfo.id), c || (c = lT.id), i.forEach(u => {
      const d = n?.editorId ?? lT.id,
        h = n ? u.editorInfo.id === d : !1,
        p = u.editorInfo.id === c,
        f = {
          id: u.editorInfo.id,
          label: u.editorInfo.label,
          description: h && p ? l : h ? o : p ? a : void 0,
          detail: u.editorInfo.detail ?? u.editorInfo.priority
        };
      s.push(f);
    }), !e && n2(t) !== "") {
      const u = {
        type: "separator"
      };
      s.push(u);
      const d = {
        id: oIe.configureDefaultID,
        label: D(12404, null, `*${n2(t)}`)
      };
      s.push(d);
    }
    return s;
  }
  async doPickEditor(t, e) {
    let n = $m.getOriginalUri(t, {
      supportSideBySide: Mm.PRIMARY
    });
    n === void 0 && (n = st.from({
      scheme: Mt.untitled
    }));
    const i = this.mapEditorsToQuickPickEntry(n, e),
      r = new Pt(),
      s = r.add(this.quickInputService.createQuickPick({
        useSeparators: !0
      })),
      o = e ? D(12405, null, `*${n2(n)}`) : D(12406, null, Ta(n));
    s.placeholder = o, s.canAcceptInBackground = !0, s.items = i;
    const a = s.items.find(c => c.type === "item");
    a && (s.selectedItems = [a]);
    const l = await new Promise(c => {
      r.add(s.onDidAccept(u => {
        let d;
        s.selectedItems.length === 1 && (d = {
          item: s.selectedItems[0],
          keyMods: s.keyMods,
          openInBackground: u.inBackground
        }), n && e && d?.item.id && this.updateUserAssociations(`*${n2(n)}`, d.item.id), c(d);
      })), r.add(s.onDidHide(() => {
        r.dispose(), c(void 0);
      })), r.add(s.onDidTriggerItemButton(u => {
        c({
          item: u.item,
          openInBackground: !1
        }), n && u.item && u.item.id && this.updateUserAssociations(`*${n2(n)}`, u.item.id);
      })), s.show();
    });
    if (s.dispose(), l) return l.item.id === oIe.configureDefaultID ? this.doPickEditor(t, !0) : {
      ...t.options,
      override: l.item.id,
      preserveFocus: l.openInBackground || t.options?.preserveFocus
    };
  }
  cacheEditors() {
    const t = new Set();
    for (const [n, i] of this._flattenedEditors) i.find(s => s.editorInfo.priority !== nw.option && s.editorInfo.id !== lT.id) && (tVt(n) ? t.add(`${n.pattern}`) : t.add(n));
    const e = this.getAllUserAssociations();
    for (const n of e) n.filenamePattern && t.add(n.filenamePattern);
    this.storageService.store(oIe.cacheStorageID, JSON.stringify(Array.from(t)), 0, 1);
  }
  resourceMatchesCache(t) {
    if (!this.cache) return !1;
    for (const e of this.cache) if (_vs(e, t)) return !0;
    return !1;
  }
};
oIe.configureDefaultID = "promptOpenWith.configureDefault", oIe.cacheStorageID = "editorOverrideService.cache", oIe.conflictingDefaultsStorageID = "editorOverrideService.conflictingDefaults", oIe = Ae([F(0, wa), F(1, _n), F(2, fi), F(3, Pl), F(4, $r), F(5, yi), F(6, nd), F(7, Ni)], oIe), Cn(NF, oIe, 0), E(), Xn(), Un(), GN(), Xi();
var yVi = class {
  constructor(t) {
    this.logService = t, this._providers = new Map();
  }
  isEnabled() {
    return this._providers.size > 0;
  }
  registerAiRelatedInformationProvider(t, e) {
    const n = this._providers.get(t) ?? [];
    return n.push(e), this._providers.set(t, n), {
      dispose: () => {
        const i = this._providers.get(t) ?? [],
          r = i.indexOf(e);
        r !== -1 && i.splice(r, 1), i.length === 0 && this._providers.delete(t);
      }
    };
  }
  async getRelatedInformation(t, e, n) {
    if (this._providers.size === 0) throw new Error("No related information providers registered");
    const i = [];
    for (const o of e) {
      const a = this._providers.get(o);
      a && i.push(...a);
    }
    if (i.length === 0) throw new Error("No related information providers registered for the given types");
    const r = eT.create(),
      s = i.map(o => XE(async a => {
        try {
          return (await o.provideAiRelatedInformation(t, a)).filter(c => e.includes(c.type));
        } catch {}
        return [];
      }));
    try {
      const o = await Xd(Promise.allSettled(s), yVi.DEFAULT_TIMEOUT, () => {
        s.forEach(l => l.cancel()), this.logService.warn("[AiRelatedInformationService]: Related information provider timed out");
      });
      return o ? o.filter(l => l.status === "fulfilled").flatMap(l => l.value) : [];
    } finally {
      r.stop(), this.logService.trace(`[AiRelatedInformationService]: getRelatedInformation took ${r.elapsed()}ms`);
    }
  }
};
yVi.DEFAULT_TIMEOUT = 1e3 * 10, yVi = Ae([F(0, Ni)], yVi), Cn(PUc, yVi, 1), WSv(), E(), Lt(), R_(), Eyt(), qn(), iT(), Ns(), Xn(), qt(), PM(), w8t(), E(), Oa(), Jke();