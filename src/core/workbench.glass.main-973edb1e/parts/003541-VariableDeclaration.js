var Jsn = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w) {
    super(), this.workingCopyTypeId = t, this.storedWorkingCopyModelFactory = e, this.untitledWorkingCopyModelFactory = n, this.fileService = i, this.logService = o, this.workingCopyFileService = a, this.uriIdentityService = c, this.fileDialogService = u, this.filesConfigurationService = d, this.pathService = b, this.environmentService = y, this.dialogService = S, this.decorationsService = k, this.stored = this._register(new XVc(this.workingCopyTypeId, this.storedWorkingCopyModelFactory, i, r, s, o, a, l, c, d, h, p, f, g, _, w)), this.untitled = this._register(new QVc(this.workingCopyTypeId, this.untitledWorkingCopyModelFactory, async (T, I) => !!(await this.saveAs(T.resource, void 0, I)), i, s, o, l, h)), this.onDidCreate = sn.any(this.stored.onDidCreate, this.untitled.onDidCreate), this.provideDecorations();
  }
  provideDecorations() {
    const t = this._register(new class extends at {
      constructor(e) {
        super(), this.stored = e, this.label = D(13461, null), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.registerListeners();
      }
      registerListeners() {
        this._register(this.stored.onDidResolve(e => {
          (e.isReadonly() || e.hasState(4)) && this._onDidChange.fire([e.resource]);
        })), this._register(this.stored.onDidRemove(e => this._onDidChange.fire([e]))), this._register(this.stored.onDidChangeReadonly(e => this._onDidChange.fire([e.resource]))), this._register(this.stored.onDidChangeOrphaned(e => this._onDidChange.fire([e.resource])));
      }
      provideDecorations(e) {
        const n = this.stored.get(e);
        if (!n || n.isDisposed()) return;
        const i = n.isReadonly(),
          r = n.hasState(4);
        if (i && r) return {
          color: Jyt,
          letter: yt.lockSmall,
          strikethrough: !0,
          tooltip: D(13462, null)
        };
        if (i) return {
          letter: yt.lockSmall,
          tooltip: D(13463, null)
        };
        if (r) return {
          color: Jyt,
          strikethrough: !0,
          tooltip: D(13464, null)
        };
      }
    }(this.stored));
    this._register(this.decorationsService.registerDecorationsProvider(t));
  }
  get workingCopies() {
    return [...this.stored.workingCopies, ...this.untitled.workingCopies];
  }
  get(t) {
    return this.stored.get(t) ?? this.untitled.get(t);
  }
  resolve(t, e) {
    return st.isUri(t) ? t.scheme === Mt.untitled ? this.untitled.resolve({
      untitledResource: t
    }) : this.stored.resolve(t, e) : this.untitled.resolve(t);
  }
  async saveAs(t, e, n) {
    if (!e) {
      const i = this.get(t);
      i instanceof xjn && i.hasAssociatedFilePath ? e = await this.suggestSavePath(t) : e = await this.fileDialogService.pickFileToSave(await this.suggestSavePath(n?.suggestedTarget ?? t), n?.availableFileSystems);
    }
    if (e) {
      if (this.filesConfigurationService.isReadonly(e)) if (await this.confirmMakeWriteable(e)) this.filesConfigurationService.updateReadonly(e, !1);else return;
      return this.fileService.hasProvider(t) && Xc(t, e) ? this.doSave(t, {
        ...n,
        force: !0
      }) : this.fileService.hasProvider(t) && this.uriIdentityService.extUri.isEqual(t, e) && (await this.fileService.exists(t)) ? (await this.workingCopyFileService.move([{
        file: {
          source: t,
          target: e
        }
      }], Qs.None), (await this.doSave(t, n)) ?? (await this.doSave(e, n))) : this.doSaveAs(t, e, n);
    }
  }
  async doSave(t, e) {
    const n = this.stored.get(t);
    if (n && (await n.save(e))) return n;
  }
  async doSaveAs(t, e, n) {
    let i;
    const r = this.get(t);
    r?.isResolved() ? i = await r.model.snapshot(1, Qs.None) : i = (await this.fileService.readFileStream(t)).value;
    const {
      targetFileExists: s,
      targetStoredFileWorkingCopy: o
    } = await this.doResolveSaveTarget(t, e);
    if (!(r instanceof xjn && r.hasAssociatedFilePath && s && this.uriIdentityService.extUri.isEqual(e, A6(r.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme)) && !(await this.confirmOverwrite(e)) || (await o.model?.update(i, Qs.None), n?.source || (n = {
      ...n,
      source: s ? Jsn.FILE_WORKING_COPY_SAVE_REPLACE_SOURCE : Jsn.FILE_WORKING_COPY_SAVE_CREATE_SOURCE
    }), !(await o.save({
      ...n,
      from: t,
      force: !0
    }))))) {
      try {
        await r?.revert();
      } catch (l) {
        this.logService.error(l);
      }
      return t.scheme === Mt.untitled && this.untitled.notifyDidSave(t, e), o;
    }
  }
  async doResolveSaveTarget(t, e) {
    let n = !1,
      i = this.stored.get(e);
    return i?.isResolved() ? n = !0 : (n = await this.fileService.exists(e), n || (await this.workingCopyFileService.create([{
      resource: e
    }], Qs.None)), this.uriIdentityService.extUri.isEqual(t, e) && this.get(t) ? i = await this.stored.resolve(t) : i = await this.stored.resolve(e)), {
      targetFileExists: n,
      targetStoredFileWorkingCopy: i
    };
  }
  async confirmOverwrite(t) {
    const {
      confirmed: e
    } = await this.dialogService.confirm({
      type: "warning",
      message: D(13465, null, Ta(t)),
      detail: D(13466, null, Ta(t), Ta(Dc(t))),
      primaryButton: D(13467, null)
    });
    return e;
  }
  async confirmMakeWriteable(t) {
    const {
      confirmed: e
    } = await this.dialogService.confirm({
      type: "warning",
      message: D(13468, null, Ta(t)),
      detail: D(13469, null),
      primaryButton: D(13470, null)
    });
    return e;
  }
  async suggestSavePath(t) {
    if (this.fileService.hasProvider(t)) return t;
    const e = this.get(t);
    if (e instanceof xjn && e.hasAssociatedFilePath) return A6(t, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
    const n = await this.fileDialogService.defaultFilePath();
    if (e) {
      const i = js(n, e.name);
      if (await this.pathService.hasValidBasename(i, e.name)) return i;
    }
    return js(n, Ta(t));
  }
  async destroy() {
    await x_.settled([this.stored.destroy(), this.untitled.destroy()]);
  }
};
Jsn.FILE_WORKING_COPY_SAVE_CREATE_SOURCE = NW.registerSource("fileWorkingCopyCreate.source", D(13459, null)), Jsn.FILE_WORKING_COPY_SAVE_REPLACE_SOURCE = NW.registerSource("fileWorkingCopyReplace.source", D(13460, null)), Jsn = Ae([F(3, Vr), F(4, Cp), F(5, Kp), F(6, Ni), F(7, NX), F(8, mme), F(9, rh), F(10, Zy), F(11, gT), F(12, i5), F(13, $r), F(14, Hpt), F(15, mr), F(16, Ejn), F(17, yd), F(18, cs), F(19, ud), F(20, Zbe), F(21, HS)], Jsn), Yi(), Eo(), fo(), ur();
var ZVc = class extends Rpn {
  constructor(t, e, n, i) {
    super(), this._instantiationService = t, this._notebookService = e, this._configurationService = n, this._notebookLoggingService = i, this._disposables = new Pt(), this._workingCopyManagers = new Map(), this._modelListener = new Map(), this._onDidSaveNotebook = new Ze(), this.onDidSaveNotebook = this._onDidSaveNotebook.event, this._onDidChangeDirty = new Ze(), this.onDidChangeDirty = this._onDidChangeDirty.event, this._dirtyStates = new od(), this.modelsToDispose = new Set();
  }
  dispose() {
    this._disposables.dispose(), this._onDidSaveNotebook.dispose(), this._onDidChangeDirty.dispose(), Bc(this._modelListener.values()), Bc(this._workingCopyManagers.values());
  }
  isDirty(t) {
    return this._dirtyStates.get(t) ?? !1;
  }
  isListeningToModel(t) {
    for (const e of this._modelListener.keys()) if (e.resource.toString() === t.toString()) return !0;
    return !1;
  }
  async createReferencedObject(t, e, n, i, r, s) {
    this.modelsToDispose.delete(t);
    const o = st.parse(t),
      a = Lsf.create(e, s);
    let l = this._workingCopyManagers.get(a);
    if (!l) {
      const p = new YVc(e, this._notebookService, this._configurationService, this._notebookLoggingService);
      l = this._instantiationService.createInstance(Jsn, a, p, p), this._workingCopyManagers.set(a, l);
    }
    const c = r || e === "interactive" && this._configurationService.getValue(Qb.InteractiveWindowPromptToSave) !== !0,
      d = await this._instantiationService.createInstance(Z3t, o, n, e, l, c).load({
        limits: i
      });
    let h;
    return this._modelListener.set(d, bS(d.onDidSave(() => this._onDidSaveNotebook.fire(d.resource)), d.onDidChangeDirty(() => {
      const p = d.isDirty();
      this._dirtyStates.set(d.resource, p), p && !h ? h = this.acquire(t, e) : h && (h.dispose(), h = void 0), this._onDidChangeDirty.fire(d);
    }), On(() => h?.dispose()))), d;
  }
  destroyReferencedObject(t, e) {
    this.modelsToDispose.add(t), (async () => {
      try {
        const n = await e;
        if (!this.modelsToDispose.has(t) || (n instanceof Z3t && (await n.canDispose()), !this.modelsToDispose.has(t))) return;
        this._modelListener.get(n)?.dispose(), this._modelListener.delete(n), n.dispose();
      } catch (n) {
        this._notebookLoggingService.error("NotebookModelCollection", "FAILED to destory notebook - " + n);
      } finally {
        this.modelsToDispose.delete(t);
      }
    })();
  }
};
ZVc = Ae([F(0, _n), F(1, zae), F(2, fi), F(3, KVc)], ZVc);
var JVc = class {
  constructor(t, e, n, i) {
    this._notebookService = e, this._extensionService = n, this._uriIdentService = i, this._onWillFailWithConflict = new pei(), this.onWillFailWithConflict = this._onWillFailWithConflict.event, this._data = t.createInstance(ZVc), this.onDidSaveNotebook = this._data.onDidSaveNotebook, this.onDidChangeDirty = this._data.onDidChangeDirty;
  }
  dispose() {
    this._data.dispose();
  }
  isDirty(t) {
    return this._data.isDirty(t);
  }
  createUntitledUri(t) {
    const e = this._notebookService.getContributedNotebookType(Pd(t));
    if (!e) throw new Error("UNKNOWN notebook type: " + t);
    const n = qXs.possibleFileEnding(e.selectors) ?? "";
    for (let i = 1;; i++) {
      const r = st.from({
        scheme: Mt.untitled,
        path: `Untitled-${i}${n}`,
        query: t
      });
      if (!this._notebookService.getNotebookTextModel(r) && !this._data.isListeningToModel(r)) return r;
    }
  }
  async validateResourceViewType(t, e) {
    if (!t && !e) throw new Error("Must provide at least one of resource or viewType");
    if (t?.scheme === RM.scheme) throw new Error(`CANNOT open a cell-uri as notebook. Tried with ${t.toString()}`);
    const n = this._uriIdentService.asCanonicalUri(t ?? this.createUntitledUri(e)),
      i = this._notebookService.getNotebookTextModel(n);
    if (!e) if (i) e = i.viewType;else {
      await this._extensionService.whenInstalledExtensionsRegistered();
      const r = this._notebookService.getContributedNotebookTypes(n);
      e = r.find(s => s.priority === "exclusive")?.id ?? r.find(s => s.priority === "default")?.id ?? r[0]?.id;
    }
    if (!e) throw new Error(`Missing viewType for '${n}'`);
    if (i && i.viewType !== e) {
      await this._onWillFailWithConflict.fireAsync({
        resource: n,
        viewType: e
      }, Qs.None);
      const r = this._notebookService.getNotebookTextModel(n)?.viewType;
      if (r && r !== e) throw new Error(`A notebook with view type '${r}' already exists for '${n}', CANNOT create another notebook with view type ${e}`);
    }
    return {
      resource: n,
      viewType: e
    };
  }
  async createUntitledNotebookTextModel(t) {
    const e = this._uriIdentService.asCanonicalUri(this.createUntitledUri(t));
    return await this._notebookService.createNotebookTextModel(t, e);
  }
  async resolve(t, e, n) {
    let i, r;
    st.isUri(t) ? i = t : t.untitledResource && (t.untitledResource.scheme === Mt.untitled ? i = t.untitledResource : (i = t.untitledResource.with({
      scheme: Mt.untitled
    }), r = !0));
    const s = await this.validateResourceViewType(i, e),
      o = this._data.acquire(s.resource.toString(), s.viewType, r, n?.limits, n?.scratchpad, n?.viewType);
    try {
      const a = await o.object,
        l = () => {
          o.dispose();
        };
      return {
        object: a,
        dispose: l,
        [Symbol.dispose]: l
      };
    } catch (a) {
      throw o.dispose(), a;
    }
  }
};
JVc = Ae([F(0, _n), F(1, zae), F(2, nd), F(3, rh)], JVc), ur(), Xf(), u2(), E(), p4(), qt(), Ve(), hu(), Rr(), ta(), p2(), kt(), Xi(), oU(), E(), kt();
var rmI = Qn("INotebookKernelService"),
  PWR = Qn("INotebookKernelHistoryService");
Gqe();
var eKc = class extends at {
  constructor(t, e, n, i) {
    super(), this._instantiationService = t, this._logService = e, this._notebookService = n, this._accessibilitySignalService = i, this._executions = new od(), this._notebookExecutions = new od(), this._notebookListeners = new od(), this._cellListeners = new od(), this._lastFailedCells = new od(), this._lastCompletedCellHandles = new od(), this._onDidChangeExecution = this._register(new Ze()), this.onDidChangeExecution = this._onDidChangeExecution.event, this._onDidChangeLastRunFailState = this._register(new Ze()), this.onDidChangeLastRunFailState = this._onDidChangeLastRunFailState.event;
  }
  getLastFailedCellForNotebook(t) {
    const e = this._lastFailedCells.get(t);
    return e?.visible ? e.cellHandle : void 0;
  }
  getLastCompletedCellForNotebook(t) {
    return this._lastCompletedCellHandles.get(t);
  }
  forceCancelNotebookExecutions(t) {
    const e = this._executions.get(t);
    if (e) for (const n of e.values()) this._onCellExecutionDidComplete(t, n.cellHandle, n);
    this._notebookExecutions.has(t) && this._onExecutionDidComplete(t);
  }
  getCellExecution(t) {
    const e = RM.parse(t);
    if (!e) throw new Error(`Not a cell URI: ${t}`);
    const n = this._executions.get(e.notebook);
    if (n) return n.get(e.handle);
  }
  getExecution(t) {
    return this._notebookExecutions.get(t)?.[0];
  }
  getCellExecutionsForNotebook(t) {
    const e = this._executions.get(t);
    return e ? Array.from(e.values()) : [];
  }
  getCellExecutionsByHandleForNotebook(t) {
    const e = this._executions.get(t);
    return e ? new Map(e.entries()) : void 0;
  }
  _onCellExecutionDidChange(t, e, n) {
    this._onDidChangeExecution.fire(new tKc(t, e, n));
  }
  _onCellExecutionDidComplete(t, e, n, i) {
    const r = this._executions.get(t);
    if (!r) {
      this._logService.debug(`NotebookExecutionStateService#_onCellExecutionDidComplete - unknown notebook ${t.toString()}`);
      return;
    }
    n.dispose();
    const s = RM.generate(t, e);
    this._cellListeners.get(s)?.dispose(), this._cellListeners.delete(s), r.delete(e), r.size === 0 && (this._executions.delete(t), this._notebookListeners.get(t)?.dispose(), this._notebookListeners.delete(t)), i !== void 0 && (i ? (this._executions.size === 0 && this._accessibilitySignalService.playSignal(Nb.notebookCellCompleted), this._clearLastFailedCell(t)) : (this._accessibilitySignalService.playSignal(Nb.notebookCellFailed), this._setLastFailedCell(t, e)), this._lastCompletedCellHandles.set(t, e)), this._onDidChangeExecution.fire(new tKc(t, e));
  }
  _onExecutionDidChange(t, e) {
    this._onDidChangeExecution.fire(new nKc(t, e));
  }
  _onExecutionDidComplete(t) {
    const e = this._notebookExecutions.get(t);
    if (!Array.isArray(e)) {
      this._logService.debug(`NotebookExecutionStateService#_onCellExecutionDidComplete - unknown notebook ${t.toString()}`);
      return;
    }
    this._notebookExecutions.delete(t), this._onDidChangeExecution.fire(new nKc(t)), e.forEach(n => n.dispose());
  }
  createCellExecution(t, e) {
    const n = this._notebookService.getNotebookTextModel(t);
    if (!n) throw new Error(`Notebook not found: ${t.toString()}`);
    let i = this._executions.get(t);
    if (!i) {
      const s = this._instantiationService.createInstance(VXs, t);
      this._notebookListeners.set(t, s), i = new Map(), this._executions.set(t, i);
    }
    let r = i.get(e);
    return r || (r = this._createNotebookCellExecution(n, e), i.set(e, r), r.initialize(), this._onDidChangeExecution.fire(new tKc(t, e, r))), r;
  }
  createExecution(t) {
    const e = this._notebookService.getNotebookTextModel(t);
    if (!e) throw new Error(`Notebook not found: ${t.toString()}`);
    if (!this._notebookListeners.has(t)) {
      const i = this._instantiationService.createInstance(VXs, t);
      this._notebookListeners.set(t, i);
    }
    let n = this._notebookExecutions.get(t);
    return n || (n = this._createNotebookExecution(e), this._notebookExecutions.set(t, n), this._onDidChangeExecution.fire(new nKc(t, n[0]))), n[0];
  }
  _createNotebookCellExecution(t, e) {
    const n = t.uri,
      i = this._instantiationService.createInstance(iKc, e, t),
      r = bS(i.onDidUpdate(() => this._onCellExecutionDidChange(n, e, i)), i.onDidComplete(s => this._onCellExecutionDidComplete(n, e, i, s)));
    return this._cellListeners.set(RM.generate(n, e), r), i;
  }
  _createNotebookExecution(t) {
    const e = t.uri,
      n = this._instantiationService.createInstance(rKc, t),
      i = bS(n.onDidUpdate(() => this._onExecutionDidChange(e, n)), n.onDidComplete(() => this._onExecutionDidComplete(e)));
    return [n, i];
  }
  _setLastFailedCell(t, e) {
    const n = this._lastFailedCells.get(t),
      i = this._notebookService.getNotebookTextModel(t);
    if (!i) return;
    const r = {
      cellHandle: e,
      disposable: n ? n.disposable : this._getFailedCellListener(i),
      visible: !0
    };
    this._lastFailedCells.set(t, r), this._onDidChangeLastRunFailState.fire({
      visible: !0,
      notebook: t
    });
  }
  _setLastFailedCellVisibility(t, e) {
    const n = this._lastFailedCells.get(t);
    n && this._lastFailedCells.set(t, {
      cellHandle: n.cellHandle,
      disposable: n.disposable,
      visible: e
    }), this._onDidChangeLastRunFailState.fire({
      visible: e,
      notebook: t
    });
  }
  _clearLastFailedCell(t) {
    const e = this._lastFailedCells.get(t);
    e && (e.disposable?.dispose(), this._lastFailedCells.delete(t)), this._onDidChangeLastRunFailState.fire({
      visible: !1,
      notebook: t
    });
  }
  _getFailedCellListener(t) {
    return t.onWillAddRemoveCells(e => {
      const n = this._lastFailedCells.get(t.uri)?.cellHandle;
      if (n !== void 0) {
        const i = t.cells.findIndex(r => r.handle === n);
        e.rawEvent.changes.forEach(([r, s, o]) => {
          s && i >= r && i < r + s && this._setLastFailedCellVisibility(t.uri, !1), o.some(a => a.handle === n) && this._setLastFailedCellVisibility(t.uri, !0);
        });
      }
    });
  }
  dispose() {
    super.dispose(), this._executions.forEach(t => {
      t.forEach(e => e.dispose()), t.clear();
    }), this._executions.clear(), this._notebookExecutions.forEach(t => {
      t.forEach(e => e.dispose());
    }), this._notebookExecutions.clear(), this._cellListeners.forEach(t => t.dispose()), this._notebookListeners.forEach(t => t.dispose()), this._lastFailedCells.forEach(t => t.disposable.dispose());
  }
};
eKc = Ae([F(0, _n), F(1, Ni), F(2, zae), F(3, Fx)], eKc);
var tKc = class {
    constructor(t, e, n) {
      this.notebook = t, this.cellHandle = e, this.changed = n, this.type = HVc.cell;
    }
    affectsCell(t) {
      const e = RM.parse(t);
      return !!e && Xc(this.notebook, e.notebook) && this.cellHandle === e.handle;
    }
    affectsNotebook(t) {
      return Xc(this.notebook, t);
    }
  },
  nKc = class {
    constructor(t, e) {
      this.notebook = t, this.changed = e, this.type = HVc.notebook;
    }
    affectsNotebook(t) {
      return Xc(this.notebook, t);
    }
  },
  VXs = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._notebookService = e, this._notebookKernelService = n, this._notebookExecutionService = i, this._notebookExecutionStateService = r, this._logService = s, this._logService.debug(`NotebookExecution#ctor ${t.toString()}`);
      const o = this._notebookService.getNotebookTextModel(t);
      if (!o) throw new Error("Notebook not found: " + t);
      this._notebookModel = o, this._register(this._notebookModel.onWillAddRemoveCells(a => this.onWillAddRemoveCells(a))), this._register(this._notebookModel.onWillDispose(() => this.onWillDisposeDocument()));
    }
    cancelAll() {
      this._logService.debug("NotebookExecutionListeners#cancelAll");
      const t = this._notebookExecutionStateService.getCellExecutionsForNotebook(this._notebookModel.uri);
      this._notebookExecutionService.cancelNotebookCellHandles(this._notebookModel, t.map(e => e.cellHandle));
    }
    onWillDisposeDocument() {
      this._logService.debug("NotebookExecution#onWillDisposeDocument"), this.cancelAll();
    }
    onWillAddRemoveCells(t) {
      const e = this._notebookExecutionStateService.getCellExecutionsByHandleForNotebook(this._notebookModel.uri),
        n = new Set(),
        i = new Set();
      if (e && t.rawEvent.changes.forEach(([r, s]) => {
        s && this._notebookModel.cells.slice(r, r + s).map(a => a.handle).forEach(a => {
          const l = e.get(a);
          l?.state === Wqe.Executing ? n.add(a) : l && i.add(a);
        });
      }), n.size || i.size) {
        const r = this._notebookKernelService.getSelectedOrSuggestedKernel(this._notebookModel);
        if (r) {
          const o = r.implementsInterrupt ? [...n] : [...n, ...i];
          this._logService.debug(`NotebookExecution#onWillAddRemoveCells, ${JSON.stringify([...o])}`), o.length && r.cancelNotebookCellExecution(this._notebookModel.uri, o);
        }
      }
    }
  };
VXs = Ae([F(1, zae), F(2, rmI), F(3, eCE), F(4, WVc), F(5, Ni)], VXs);
function smI(t, e) {
  if (t.editType === b8e.Output) return {
    editType: 2,
    handle: t.cellHandle,
    append: t.append,
    outputs: t.outputs
  };
  if (t.editType === b8e.OutputItems) return {
    editType: 7,
    items: t.items,
    append: t.append,
    outputId: t.outputId
  };
  if (t.editType === b8e.ExecutionState) {
    const n = {};
    return typeof t.executionOrder < "u" && (n.executionOrder = t.executionOrder), typeof t.runStartTime < "u" && (n.runStartTime = t.runStartTime), {
      editType: 9,
      handle: e,
      internalMetadata: n
    };
  }
  throw new Error("Unknown cell update type");
}
var iKc = class extends at {
  constructor(t, e, n) {
    super(), this.cellHandle = t, this._notebookModel = e, this._logService = n, this._onDidUpdate = this._register(new Ze()), this.onDidUpdate = this._onDidUpdate.event, this._onDidComplete = this._register(new Ze()), this.onDidComplete = this._onDidComplete.event, this._state = Wqe.Unconfirmed, this._didPause = !1, this._isPaused = !1, this._logService.debug(`CellExecution#ctor ${this.getCellLog()}`);
  }
  get state() {
    return this._state;
  }
  get notebook() {
    return this._notebookModel.uri;
  }
  get didPause() {
    return this._didPause;
  }
  get isPaused() {
    return this._isPaused;
  }
  initialize() {
    const t = {
      editType: 9,
      handle: this.cellHandle,
      internalMetadata: {
        executionId: xi(),
        runStartTime: null,
        runEndTime: null,
        lastRunSuccess: null,
        executionOrder: null,
        renderDuration: null
      }
    };
    this._applyExecutionEdits([t]);
  }
  getCellLog() {
    return `${this._notebookModel.uri.toString()}, ${this.cellHandle}`;
  }
  logUpdates(t) {
    const e = t.map(n => b8e[n.editType]).join(", ");
    this._logService.debug(`CellExecution#updateExecution ${this.getCellLog()}, [${e}]`);
  }
  confirm() {
    this._logService.debug(`CellExecution#confirm ${this.getCellLog()}`), this._state = Wqe.Pending, this._onDidUpdate.fire();
  }
  update(t) {
    this.logUpdates(t), t.some(i => i.editType === b8e.ExecutionState) && (this._state = Wqe.Executing), !this._didPause && t.some(i => i.editType === b8e.ExecutionState && i.didPause) && (this._didPause = !0);
    const e = rAe(t, i => i.editType === b8e.ExecutionState && typeof i.isPaused == "boolean");
    if (e && (this._isPaused = e.isPaused), !this._notebookModel.cells.find(i => i.handle === this.cellHandle)) this._logService.debug(`CellExecution#update, updating cell not in notebook: ${this._notebookModel.uri.toString()}, ${this.cellHandle}`);else {
      const i = t.map(r => smI(r, this.cellHandle));
      this._applyExecutionEdits(i);
    }
    t.some(i => i.editType === b8e.ExecutionState) && this._onDidUpdate.fire();
  }
  complete(t) {
    const e = this._notebookModel.cells.find(n => n.handle === this.cellHandle);
    if (!e) this._logService.debug(`CellExecution#complete, completing cell not in notebook: ${this._notebookModel.uri.toString()}, ${this.cellHandle}`);else {
      const n = {
        editType: 9,
        handle: this.cellHandle,
        internalMetadata: {
          lastRunSuccess: t.lastRunSuccess,
          runStartTime: this._didPause ? null : e.internalMetadata.runStartTime,
          runEndTime: this._didPause ? null : t.runEndTime,
          error: t.error
        }
      };
      this._applyExecutionEdits([n]);
    }
    this._onDidComplete.fire(t.lastRunSuccess);
  }
  _applyExecutionEdits(t) {
    this._notebookModel.applyEdits(t, !0, void 0, () => {}, void 0, !1);
  }
};
iKc = Ae([F(2, Ni)], iKc);
var rKc = class extends at {
  constructor(t, e) {
    super(), this._notebookModel = t, this._logService = e, this._onDidUpdate = this._register(new Ze()), this.onDidUpdate = this._onDidUpdate.event, this._onDidComplete = this._register(new Ze()), this.onDidComplete = this._onDidComplete.event, this._state = Hxn.Unconfirmed, this._logService.debug("NotebookExecution#ctor");
  }
  get state() {
    return this._state;
  }
  get notebook() {
    return this._notebookModel.uri;
  }
  debug(t) {
    this._logService.debug(`${t} ${this._notebookModel.uri.toString()}`);
  }
  confirm() {
    this.debug("Execution#confirm"), this._state = Hxn.Pending, this._onDidUpdate.fire();
  }
  begin() {
    this.debug("Execution#begin"), this._state = Hxn.Executing, this._onDidUpdate.fire();
  }
  complete() {
    this.debug("Execution#begin"), this._state = Hxn.Unconfirmed, this._onDidComplete.fire();
  }
};
rKc = Ae([F(1, Ni)], rKc), b4(), Bf(), E();
var omI = "commenteditordecoration";
lf(), E(), Lt(), Ve(), Xi();
var amI = "notebook.rendering",
  KXs = class extends at {
    constructor(t) {
      super(), this._logger = this._register(t.createLogger(amI, {
        name: D(8326, null),
        group: usn
      }));
    }
    debug(t, e) {
      this._logger.debug(`[${t}] ${e}`);
    }
    info(t, e) {
      this._logger.info(`[${t}] ${e}`);
    }
    warn(t, e) {
      this._logger.warn(`[${t}] ${e}`);
    }
    error(t, e) {
      this._logger.error(`[${t}] ${e}`);
    }
  };
KXs.ID = "notebook", KXs = Ae([F(0, gA)], KXs), cz(), E(), A0(), Fd(), hf(), Lt(), Vi(), Gu(), fo(), kt(), rqt(), Js(), M0(), To(), Jf(), sa(), id(), Ve(), ur(), Gs(), Vp(), FA(), _d(), Bf(), $o(), ds(), ta(), wr();
var VM = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this._extensionService = t, this._extensionEnablementService = e, this._configService = n, this._notificationService = i, this._dialogService = r, this._quickInputService = s, this._languageService = o, this._languageFeaturesService = a, this._languageStatusService = l, this._editorService = c, this._workspaceContextService = u, this._languageStatusStore = this._store.add(new Pt()), this._languageStatusAnalysis = this._store.add(new ei()), this._store.add(this._extensionService.onDidChangeExtensions(this._updateConfigValues, this)), this._store.add(v0i.setFormatterSelector((d, h, p, f) => this._selectFormatter(d, h, p, f))), this._store.add(c.onDidActiveEditorChange(this._updateStatus, this)), this._store.add(a.documentFormattingEditProvider.onDidChange(this._updateStatus, this)), this._store.add(a.documentRangeFormattingEditProvider.onDidChange(this._updateStatus, this)), this._store.add(n.onDidChangeConfiguration(d => d.affectsConfiguration(VM.configName) && this._updateStatus())), this._updateConfigValues();
  }
  async _updateConfigValues() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    let t = [...this._extensionService.extensions];
    t = t.sort((e, n) => {
      const i = e.categories?.find(s => s === "Formatters" || s === "Programming Languages"),
        r = n.categories?.find(s => s === "Formatters" || s === "Programming Languages");
      return i && !r ? -1 : !i && r ? 1 : e.name.localeCompare(n.name);
    }), VM.extensionIds.length = 0, VM.extensionItemLabels.length = 0, VM.extensionDescriptions.length = 0, VM.extensionIds.push(null), VM.extensionItemLabels.push(D(7351, null)), VM.extensionDescriptions.push(D(7352, null));
    for (const e of t) (e.main || e.browser) && (VM.extensionIds.push(e.identifier.value), VM.extensionItemLabels.push(e.displayName ?? ""), VM.extensionDescriptions.push(e.description ?? ""));
  }
  static _maybeQuotes(t) {
    return t.match(/\s/) ? `'${t}'` : t;
  }
  async _analyzeFormatter(t, e, n) {
    const i = this._configService.getValue(VM.configName, {
      resource: n.uri,
      overrideIdentifier: n.getLanguageId()
    });
    if (i) {
      const o = e.find(l => am.equals(l.extensionId, i));
      if (o) return o;
      const a = await this._extensionService.getExtension(i);
      if (a && this._extensionEnablementService.isEnabled(fKt(a))) {
        const l = this._languageService.getLanguageName(n.getLanguageId()) || n.getLanguageId();
        return D(t === 1 ? 7353 : 7354, null, a.displayName || a.name, l);
      }
    } else if (e.length === 1) return e[0];
    const r = this._languageService.getLanguageName(n.getLanguageId()) || n.getLanguageId();
    return i ? D(7356, null, i) : D(7355, null, VM._maybeQuotes(r));
  }
  async _selectFormatter(t, e, n, i) {
    const r = await this._analyzeFormatter(i, t, e);
    if (typeof r != "string") return r;
    if (n !== 2) {
      const {
        confirmed: s
      } = await this._dialogService.confirm({
        message: D(7357, null),
        detail: r,
        primaryButton: D(7358, null)
      });
      if (s) return this._pickAndPersistDefaultFormatter(t, e);
    } else this._notificationService.prompt(ii.Info, r, [{
      label: D(7359, null),
      run: () => this._pickAndPersistDefaultFormatter(t, e)
    }], {
      priority: $S.SILENT
    });
  }
  async _pickAndPersistDefaultFormatter(t, e) {
    const n = t.map((s, o) => ({
        index: o,
        label: s.displayName || (s.extensionId ? s.extensionId.value : "?"),
        description: s.extensionId && s.extensionId.value
      })),
      i = this._languageService.getLanguageName(e.getLanguageId()) || e.getLanguageId(),
      r = await this._quickInputService.pick(n, {
        placeHolder: D(7360, null, VM._maybeQuotes(i))
      });
    if (!(!r || !t[r.index].extensionId)) return this._configService.updateValue(VM.configName, t[r.index].extensionId.value, {
      resource: e.uri,
      overrideIdentifier: e.getLanguageId()
    }), t[r.index];
  }
  _updateStatus() {
    this._languageStatusAnalysis.clear();
    const t = hO(this._editorService.activeTextEditorControl);
    if (!t || !t.hasModel()) {
      this._clearStatus();
      return;
    }
    const e = t.getModel(),
      n = g0i(this._languageFeaturesService.documentFormattingEditProvider, this._languageFeaturesService.documentRangeFormattingEditProvider, e);
    if (n.length === 0) {
      this._clearStatus();
      return;
    }
    const i = new Al();
    this._languageStatusAnalysis.value = On(() => i.dispose(!0)), this._analyzeFormatter(1, n, e).then(r => {
      if (i.token.isCancellationRequested) return;
      if (typeof r != "string") {
        this._clearStatus();
        return;
      }
      const s = JSON.stringify([e.id, e.getLanguageId(), r, n.map(a => [a.extensionId?.value, a.displayName])]);
      if (s === this._languageStatusKey) return;
      this._languageStatusStore.clear(), this._languageStatusKey = s;
      const o = {
        id: `formatter/configure/dfl/${xi()}`,
        title: D(7361, null)
      };
      this._languageStatusStore.add(us.registerCommand(o.id, () => this._pickAndPersistDefaultFormatter(n, e))), this._languageStatusStore.add(this._languageStatusService.addStatus({
        id: "formatter.conflict",
        name: D(7362, null),
        selector: {
          language: e.getLanguageId(),
          pattern: e.uri.fsPath
        },
        severity: ii.Error,
        label: D(7363, null),
        detail: r,
        busy: !1,
        source: "",
        command: o,
        accessibilityInfo: void 0
      }));
    });
  }
  _clearStatus() {
    this._languageStatusStore.clear(), this._languageStatusKey = void 0;
  }
};
VM.configName = "editor.defaultFormatter", VM.PRETTIER_EXTENSION_ID = "esbenp.prettier-vscode", VM.extensionIds = [], VM.extensionItemLabels = [], VM.extensionDescriptions = [], VM = Ae([F(0, nd), F(1, mU), F(2, fi), F(3, $r), F(4, ud), F(5, Pl), F(6, Dh), F(7, Dd), F(8, kzi), F(9, mr), F(10, kr)], VM), Ui.as(gf.Workbench).registerWorkbenchContribution(VM, 3, {
  disableInGlass: !0
}), Ui.as(_p.Configuration).registerConfiguration({
  ...c8e,
  properties: {
    [VM.configName]: {
      description: D(7364, null),
      type: ["string", "null"],
      default: null,
      enum: VM.extensionIds,
      enumItemLabels: VM.extensionItemLabels,
      markdownEnumDescriptions: VM.extensionDescriptions
    }
  }
});
async function yMb(t, e, n) {
  const i = t.get(Pl),
    r = t.get(fi),
    s = t.get(Dh),
    o = {
      resource: e.uri,
      overrideIdentifier: e.getLanguageId()
    },
    a = r.getValue(VM.configName, o);
  let l;
  const c = n.map((h, p) => {
      const f = am.equals(h.extensionId, a),
        g = {
          index: p,
          label: h.displayName || "",
          description: f ? D(7365, null) : void 0
        };
      return f && (l = g), g;
    }),
    u = {
      label: D(7366, null)
    },
    d = await i.pick([...c, {
      type: "separator"
    }, u], {
      placeHolder: D(7367, null),
      activeItem: l
    });
  if (d) {
    if (d === u) {
      const h = s.getLanguageName(e.getLanguageId()) || e.getLanguageId(),
        p = await i.pick(c, {
          placeHolder: D(7368, null, VM._maybeQuotes(h))
        });
      p && n[p.index].extensionId && r.updateValue(VM.configName, n[p.index].extensionId.value, o);
      return;
    } else return d.index;
  } else return;
}
Il(class extends xu {
  constructor() {
    super({
      id: "editor.action.formatDocument.multiple",
      label: D(7369, null),
      alias: "Format Document...",
      precondition: ft.and(ui.writable, ui.hasMultipleDocumentFormattingProvider),
      contextMenuOpts: {
        group: "1_modification",
        order: 1.3
      }
    });
  }
  async run(e, n, i) {
    if (!n.hasModel()) return;
    const r = e.get(_n),
      s = e.get(Dd),
      o = n.getModel(),
      a = g0i(s.documentFormattingEditProvider, s.documentRangeFormattingEditProvider, o),
      l = await r.invokeFunction(yMb, o, a);
    typeof l == "number" && (await r.invokeFunction(VZp, a[l], n, 1, Qs.None));
  }
}), Il(class extends xu {
  constructor() {
    super({
      id: "editor.action.formatSelection.multiple",
      label: D(7370, null),
      alias: "Format Code...",
      precondition: ft.and(ft.and(ui.writable), ui.hasMultipleDocumentSelectionFormattingProvider),
      contextMenuOpts: {
        when: ft.and(ui.hasNonEmptySelection),
        group: "1_modification",
        order: 1.31
      }
    });
  }
  async run(e, n) {
    if (!n.hasModel()) return;
    const i = e.get(_n),
      r = e.get(Dd),
      s = n.getModel();
    let o = n.getSelection();
    o.isEmpty() && (o = new zt(o.startLineNumber, 1, o.startLineNumber, s.getLineMaxColumn(o.startLineNumber)));
    const a = r.documentRangeFormattingEditProvider.ordered(s),
      l = await i.invokeFunction(yMb, s, a);
    typeof l == "number" && (await i.invokeFunction(zZp, a[l], n, o, Qs.None, !0));
  }
}), E(), Jxn(), oU(), yy(), Ve(), qt(), Js(), AC();
function SMb(t, e) {
  let n = {};
  if (t) {
    const r = new Set([...Object.keys(e)]);
    for (const s of r) t[s] || (n[s] = e[s]);
  } else n = e;
  return Qrs(n, {});
}