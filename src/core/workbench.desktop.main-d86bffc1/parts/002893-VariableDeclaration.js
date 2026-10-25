var ORt = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A) {
    super(), this.workingCopyTypeId = e, this.storedWorkingCopyModelFactory = t, this.untitledWorkingCopyModelFactory = n, this.fileService = i, this.logService = o, this.workingCopyFileService = a, this.uriIdentityService = l, this.fileDialogService = u, this.filesConfigurationService = h, this.pathService = y, this.environmentService = w, this.dialogService = E, this.decorationsService = x, this.stored = this._register(new tSa(this.workingCopyTypeId, this.storedWorkingCopyModelFactory, i, r, s, o, a, c, l, h, p, g, f, v, b, A)), this.untitled = this._register(new nSa(this.workingCopyTypeId, this.untitledWorkingCopyModelFactory, async (M, D) => !!(await this.saveAs(M.resource, void 0, D)), i, s, o, c, p)), this.onDidCreate = It.any(this.stored.onDidCreate, this.untitled.onDidCreate), this.provideDecorations();
  }
  provideDecorations() {
    const e = this._register(new class extends Ee {
      constructor(t) {
        super(), this.stored = t, this.label = k(13461, null), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.registerListeners();
      }
      registerListeners() {
        this._register(this.stored.onDidResolve(t => {
          (t.isReadonly() || t.hasState(4)) && this._onDidChange.fire([t.resource]);
        })), this._register(this.stored.onDidRemove(t => this._onDidChange.fire([t]))), this._register(this.stored.onDidChangeReadonly(t => this._onDidChange.fire([t.resource]))), this._register(this.stored.onDidChangeOrphaned(t => this._onDidChange.fire([t.resource])));
      }
      provideDecorations(t) {
        const n = this.stored.get(t);
        if (!n || n.isDisposed()) return;
        const i = n.isReadonly(),
          r = n.hasState(4);
        if (i && r) return {
          color: N9e,
          letter: Oe.lockSmall,
          strikethrough: !0,
          tooltip: k(13462, null)
        };
        if (i) return {
          letter: Oe.lockSmall,
          tooltip: k(13463, null)
        };
        if (r) return {
          color: N9e,
          strikethrough: !0,
          tooltip: k(13464, null)
        };
      }
    }(this.stored));
    this._register(this.decorationsService.registerDecorationsProvider(e));
  }
  get workingCopies() {
    return [...this.stored.workingCopies, ...this.untitled.workingCopies];
  }
  get(e) {
    return this.stored.get(e) ?? this.untitled.get(e);
  }
  resolve(e, t) {
    return Ae.isUri(e) ? e.scheme === ft.untitled ? this.untitled.resolve({
      untitledResource: e
    }) : this.stored.resolve(e, t) : this.untitled.resolve(e);
  }
  async saveAs(e, t, n) {
    if (!t) {
      const i = this.get(e);
      i instanceof Mnn && i.hasAssociatedFilePath ? t = await this.suggestSavePath(e) : t = await this.fileDialogService.pickFileToSave(await this.suggestSavePath(n?.suggestedTarget ?? e), n?.availableFileSystems);
    }
    if (t) {
      if (this.filesConfigurationService.isReadonly(t)) if (await this.confirmMakeWriteable(t)) this.filesConfigurationService.updateReadonly(t, !1);else return;
      return this.fileService.hasProvider(e) && xc(e, t) ? this.doSave(e, {
        ...n,
        force: !0
      }) : this.fileService.hasProvider(e) && this.uriIdentityService.extUri.isEqual(e, t) && (await this.fileService.exists(e)) ? (await this.workingCopyFileService.move([{
        file: {
          source: e,
          target: t
        }
      }], ur.None), (await this.doSave(e, n)) ?? (await this.doSave(t, n))) : this.doSaveAs(e, t, n);
    }
  }
  async doSave(e, t) {
    const n = this.stored.get(e);
    if (n && (await n.save(t))) return n;
  }
  async doSaveAs(e, t, n) {
    let i;
    const r = this.get(e);
    r?.isResolved() ? i = await r.model.snapshot(1, ur.None) : i = (await this.fileService.readFileStream(e)).value;
    const {
      targetFileExists: s,
      targetStoredFileWorkingCopy: o
    } = await this.doResolveSaveTarget(e, t);
    if (!(r instanceof Mnn && r.hasAssociatedFilePath && s && this.uriIdentityService.extUri.isEqual(t, rN(r.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme)) && !(await this.confirmOverwrite(t)) || (await o.model?.update(i, ur.None), n?.source || (n = {
      ...n,
      source: s ? ORt.FILE_WORKING_COPY_SAVE_REPLACE_SOURCE : ORt.FILE_WORKING_COPY_SAVE_CREATE_SOURCE
    }), !(await o.save({
      ...n,
      from: e,
      force: !0
    }))))) {
      try {
        await r?.revert();
      } catch (c) {
        this.logService.error(c);
      }
      return e.scheme === ft.untitled && this.untitled.notifyDidSave(e, t), o;
    }
  }
  async doResolveSaveTarget(e, t) {
    let n = !1,
      i = this.stored.get(t);
    return i?.isResolved() ? n = !0 : (n = await this.fileService.exists(t), n || (await this.workingCopyFileService.create([{
      resource: t
    }], ur.None)), this.uriIdentityService.extUri.isEqual(e, t) && this.get(e) ? i = await this.stored.resolve(e) : i = await this.stored.resolve(t)), {
      targetFileExists: n,
      targetStoredFileWorkingCopy: i
    };
  }
  async confirmOverwrite(e) {
    const {
      confirmed: t
    } = await this.dialogService.confirm({
      type: "warning",
      message: k(13465, null, _o(e)),
      detail: k(13466, null, _o(e), _o(fl(e))),
      primaryButton: k(13467, null)
    });
    return t;
  }
  async confirmMakeWriteable(e) {
    const {
      confirmed: t
    } = await this.dialogService.confirm({
      type: "warning",
      message: k(13468, null, _o(e)),
      detail: k(13469, null),
      primaryButton: k(13470, null)
    });
    return t;
  }
  async suggestSavePath(e) {
    if (this.fileService.hasProvider(e)) return e;
    const t = this.get(e);
    if (t instanceof Mnn && t.hasAssociatedFilePath) return rN(e, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
    const n = await this.fileDialogService.defaultFilePath();
    if (t) {
      const i = Zr(n, t.name);
      if (await this.pathService.hasValidBasename(i, t.name)) return i;
    }
    return Zr(n, _o(e));
  }
  async destroy() {
    await Lm.settled([this.stored.destroy(), this.untitled.destroy()]);
  }
};
ORt.FILE_WORKING_COPY_SAVE_CREATE_SOURCE = U5.registerSource("fileWorkingCopyCreate.source", k(13459, null)), ORt.FILE_WORKING_COPY_SAVE_REPLACE_SOURCE = U5.registerSource("fileWorkingCopyReplace.source", k(13460, null)), ORt = re([C(3, Mi), C(4, Ed), C(5, pc), C(6, Gn), C(7, RH), C(8, wH), C(9, xa), C(10, Uf), C(11, Zw), C(12, VM), C(13, pi), C(14, ome), C(15, hn), C(16, Ann), C(17, ql), C(18, nr), C(19, Mc), C(20, _ae), C(21, Om)], ORt), hi(), Ir(), Lr(), Sn();
var iSa = class extends K5e {
  constructor(e, t, n, i) {
    super(), this._instantiationService = e, this._notebookService = t, this._configurationService = n, this._notebookLoggingService = i, this._disposables = new We(), this._workingCopyManagers = new Map(), this._modelListener = new Map(), this._onDidSaveNotebook = new be(), this.onDidSaveNotebook = this._onDidSaveNotebook.event, this._onDidChangeDirty = new be(), this.onDidChangeDirty = this._onDidChangeDirty.event, this._dirtyStates = new $c(), this.modelsToDispose = new Set();
  }
  dispose() {
    this._disposables.dispose(), this._onDidSaveNotebook.dispose(), this._onDidChangeDirty.dispose(), Oo(this._modelListener.values()), Oo(this._workingCopyManagers.values());
  }
  isDirty(e) {
    return this._dirtyStates.get(e) ?? !1;
  }
  isListeningToModel(e) {
    for (const t of this._modelListener.keys()) if (t.resource.toString() === e.toString()) return !0;
    return !1;
  }
  async createReferencedObject(e, t, n, i, r, s) {
    this.modelsToDispose.delete(e);
    const o = Ae.parse(e),
      a = JVt.create(t, s);
    let c = this._workingCopyManagers.get(a);
    if (!c) {
      const g = new Ena(t, this._notebookService, this._configurationService, this._notebookLoggingService);
      c = this._instantiationService.createInstance(ORt, a, g, g), this._workingCopyManagers.set(a, c);
    }
    const l = r || t === "interactive" && this._configurationService.getValue(Kr.InteractiveWindowPromptToSave) !== !0,
      h = await this._instantiationService.createInstance(jot, o, n, t, c, l).load({
        limits: i
      });
    let p;
    return this._modelListener.set(h, T_(h.onDidSave(() => this._onDidSaveNotebook.fire(h.resource)), h.onDidChangeDirty(() => {
      const g = h.isDirty();
      this._dirtyStates.set(h.resource, g), g && !p ? p = this.acquire(e, t) : p && (p.dispose(), p = void 0), this._onDidChangeDirty.fire(h);
    }), en(() => p?.dispose()))), h;
  }
  destroyReferencedObject(e, t) {
    this.modelsToDispose.add(e), (async () => {
      try {
        const n = await t;
        if (!this.modelsToDispose.has(e) || (n instanceof jot && (await n.canDispose()), !this.modelsToDispose.has(e))) return;
        this._modelListener.get(n)?.dispose(), this._modelListener.delete(n), n.dispose();
      } catch (n) {
        this._notebookLoggingService.error("NotebookModelCollection", "FAILED to destory notebook - " + n);
      } finally {
        this.modelsToDispose.delete(e);
      }
    })();
  }
};
iSa = re([C(0, wt), C(1, P_), C(2, qt), C(3, kWe)], iSa);
var rSa = class {
  constructor(e, t, n, i) {
    this._notebookService = t, this._extensionService = n, this._uriIdentService = i, this._onWillFailWithConflict = new Hvn(), this.onWillFailWithConflict = this._onWillFailWithConflict.event, this._data = e.createInstance(iSa), this.onDidSaveNotebook = this._data.onDidSaveNotebook, this.onDidChangeDirty = this._data.onDidChangeDirty;
  }
  dispose() {
    this._data.dispose();
  }
  isDirty(e) {
    return this._data.isDirty(e);
  }
  createUntitledUri(e) {
    const t = this._notebookService.getContributedNotebookType(al(e));
    if (!t) throw new Error("UNKNOWN notebook type: " + e);
    const n = tTr.possibleFileEnding(t.selectors) ?? "";
    for (let i = 1;; i++) {
      const r = Ae.from({
        scheme: ft.untitled,
        path: `Untitled-${i}${n}`,
        query: e
      });
      if (!this._notebookService.getNotebookTextModel(r) && !this._data.isListeningToModel(r)) return r;
    }
  }
  async validateResourceViewType(e, t) {
    if (!e && !t) throw new Error("Must provide at least one of resource or viewType");
    if (e?.scheme === vm.scheme) throw new Error(`CANNOT open a cell-uri as notebook. Tried with ${e.toString()}`);
    const n = this._uriIdentService.asCanonicalUri(e ?? this.createUntitledUri(t)),
      i = this._notebookService.getNotebookTextModel(n);
    if (!t) if (i) t = i.viewType;else {
      await this._extensionService.whenInstalledExtensionsRegistered();
      const r = this._notebookService.getContributedNotebookTypes(n);
      t = r.find(s => s.priority === "exclusive")?.id ?? r.find(s => s.priority === "default")?.id ?? r[0]?.id;
    }
    if (!t) throw new Error(`Missing viewType for '${n}'`);
    if (i && i.viewType !== t) {
      await this._onWillFailWithConflict.fireAsync({
        resource: n,
        viewType: t
      }, ur.None);
      const r = this._notebookService.getNotebookTextModel(n)?.viewType;
      if (r && r !== t) throw new Error(`A notebook with view type '${r}' already exists for '${n}', CANNOT create another notebook with view type ${t}`);
    }
    return {
      resource: n,
      viewType: t
    };
  }
  async createUntitledNotebookTextModel(e) {
    const t = this._uriIdentService.asCanonicalUri(this.createUntitledUri(e));
    return await this._notebookService.createNotebookTextModel(e, t);
  }
  async resolve(e, t, n) {
    let i, r;
    Ae.isUri(e) ? i = e : e.untitledResource && (e.untitledResource.scheme === ft.untitled ? i = e.untitledResource : (i = e.untitledResource.with({
      scheme: ft.untitled
    }), r = !0));
    const s = await this.validateResourceViewType(i, t),
      o = this._data.acquire(s.resource.toString(), s.viewType, r, n?.limits, n?.scratchpad, n?.viewType);
    try {
      const a = await o.object,
        c = () => {
          o.dispose();
        };
      return {
        object: a,
        dispose: c,
        [Symbol.dispose]: c
      };
    } catch (a) {
      throw o.dispose(), a;
    }
  }
};
rSa = re([C(0, wt), C(1, P_), C(2, Ua), C(3, xa)], rSa), Sn(), xu(), d1(), I(), HT(), Ct(), we(), lc(), Ui(), eo(), QT(), nt(), Xn(), dd(), zw();
var sSa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._instantiationService = e, this._logService = t, this._notebookService = n, this._accessibilitySignalService = i, this._executions = new $c(), this._notebookExecutions = new $c(), this._notebookListeners = new $c(), this._cellListeners = new $c(), this._lastFailedCells = new $c(), this._lastCompletedCellHandles = new $c(), this._onDidChangeExecution = this._register(new be()), this.onDidChangeExecution = this._onDidChangeExecution.event, this._onDidChangeLastRunFailState = this._register(new be()), this.onDidChangeLastRunFailState = this._onDidChangeLastRunFailState.event;
  }
  getLastFailedCellForNotebook(e) {
    const t = this._lastFailedCells.get(e);
    return t?.visible ? t.cellHandle : void 0;
  }
  getLastCompletedCellForNotebook(e) {
    return this._lastCompletedCellHandles.get(e);
  }
  forceCancelNotebookExecutions(e) {
    const t = this._executions.get(e);
    if (t) for (const n of t.values()) this._onCellExecutionDidComplete(e, n.cellHandle, n);
    this._notebookExecutions.has(e) && this._onExecutionDidComplete(e);
  }
  getCellExecution(e) {
    const t = vm.parse(e);
    if (!t) throw new Error(`Not a cell URI: ${e}`);
    const n = this._executions.get(t.notebook);
    if (n) return n.get(t.handle);
  }
  getExecution(e) {
    return this._notebookExecutions.get(e)?.[0];
  }
  getCellExecutionsForNotebook(e) {
    const t = this._executions.get(e);
    return t ? Array.from(t.values()) : [];
  }
  getCellExecutionsByHandleForNotebook(e) {
    const t = this._executions.get(e);
    return t ? new Map(t.entries()) : void 0;
  }
  _onCellExecutionDidChange(e, t, n) {
    this._onDidChangeExecution.fire(new oSa(e, t, n));
  }
  _onCellExecutionDidComplete(e, t, n, i) {
    const r = this._executions.get(e);
    if (!r) {
      this._logService.debug(`NotebookExecutionStateService#_onCellExecutionDidComplete - unknown notebook ${e.toString()}`);
      return;
    }
    n.dispose();
    const s = vm.generate(e, t);
    this._cellListeners.get(s)?.dispose(), this._cellListeners.delete(s), r.delete(t), r.size === 0 && (this._executions.delete(e), this._notebookListeners.get(e)?.dispose(), this._notebookListeners.delete(e)), i !== void 0 && (i ? (this._executions.size === 0 && this._accessibilitySignalService.playSignal(Of.notebookCellCompleted), this._clearLastFailedCell(e)) : (this._accessibilitySignalService.playSignal(Of.notebookCellFailed), this._setLastFailedCell(e, t)), this._lastCompletedCellHandles.set(e, t)), this._onDidChangeExecution.fire(new oSa(e, t));
  }
  _onExecutionDidChange(e, t) {
    this._onDidChangeExecution.fire(new aSa(e, t));
  }
  _onExecutionDidComplete(e) {
    const t = this._notebookExecutions.get(e);
    if (!Array.isArray(t)) {
      this._logService.debug(`NotebookExecutionStateService#_onCellExecutionDidComplete - unknown notebook ${e.toString()}`);
      return;
    }
    this._notebookExecutions.delete(e), this._onDidChangeExecution.fire(new aSa(e)), t.forEach(n => n.dispose());
  }
  createCellExecution(e, t) {
    const n = this._notebookService.getNotebookTextModel(e);
    if (!n) throw new Error(`Notebook not found: ${e.toString()}`);
    let i = this._executions.get(e);
    if (!i) {
      const s = this._instantiationService.createInstance(rTr, e);
      this._notebookListeners.set(e, s), i = new Map(), this._executions.set(e, i);
    }
    let r = i.get(t);
    return r || (r = this._createNotebookCellExecution(n, t), i.set(t, r), r.initialize(), this._onDidChangeExecution.fire(new oSa(e, t, r))), r;
  }
  createExecution(e) {
    const t = this._notebookService.getNotebookTextModel(e);
    if (!t) throw new Error(`Notebook not found: ${e.toString()}`);
    if (!this._notebookListeners.has(e)) {
      const i = this._instantiationService.createInstance(rTr, e);
      this._notebookListeners.set(e, i);
    }
    let n = this._notebookExecutions.get(e);
    return n || (n = this._createNotebookExecution(t), this._notebookExecutions.set(e, n), this._onDidChangeExecution.fire(new aSa(e, n[0]))), n[0];
  }
  _createNotebookCellExecution(e, t) {
    const n = e.uri,
      i = this._instantiationService.createInstance(cSa, t, e),
      r = T_(i.onDidUpdate(() => this._onCellExecutionDidChange(n, t, i)), i.onDidComplete(s => this._onCellExecutionDidComplete(n, t, i, s)));
    return this._cellListeners.set(vm.generate(n, t), r), i;
  }
  _createNotebookExecution(e) {
    const t = e.uri,
      n = this._instantiationService.createInstance(lSa, e),
      i = T_(n.onDidUpdate(() => this._onExecutionDidChange(t, n)), n.onDidComplete(() => this._onExecutionDidComplete(t)));
    return [n, i];
  }
  _setLastFailedCell(e, t) {
    const n = this._lastFailedCells.get(e),
      i = this._notebookService.getNotebookTextModel(e);
    if (!i) return;
    const r = {
      cellHandle: t,
      disposable: n ? n.disposable : this._getFailedCellListener(i),
      visible: !0
    };
    this._lastFailedCells.set(e, r), this._onDidChangeLastRunFailState.fire({
      visible: !0,
      notebook: e
    });
  }
  _setLastFailedCellVisibility(e, t) {
    const n = this._lastFailedCells.get(e);
    n && this._lastFailedCells.set(e, {
      cellHandle: n.cellHandle,
      disposable: n.disposable,
      visible: t
    }), this._onDidChangeLastRunFailState.fire({
      visible: t,
      notebook: e
    });
  }
  _clearLastFailedCell(e) {
    const t = this._lastFailedCells.get(e);
    t && (t.disposable?.dispose(), this._lastFailedCells.delete(e)), this._onDidChangeLastRunFailState.fire({
      visible: !1,
      notebook: e
    });
  }
  _getFailedCellListener(e) {
    return e.onWillAddRemoveCells(t => {
      const n = this._lastFailedCells.get(e.uri)?.cellHandle;
      if (n !== void 0) {
        const i = e.cells.findIndex(r => r.handle === n);
        t.rawEvent.changes.forEach(([r, s, o]) => {
          s && i >= r && i < r + s && this._setLastFailedCellVisibility(e.uri, !1), o.some(a => a.handle === n) && this._setLastFailedCellVisibility(e.uri, !0);
        });
      }
    });
  }
  dispose() {
    super.dispose(), this._executions.forEach(e => {
      e.forEach(t => t.dispose()), e.clear();
    }), this._executions.clear(), this._notebookExecutions.forEach(e => {
      e.forEach(t => t.dispose());
    }), this._notebookExecutions.clear(), this._cellListeners.forEach(e => e.dispose()), this._notebookListeners.forEach(e => e.dispose()), this._lastFailedCells.forEach(e => e.disposable.dispose());
  }
};
sSa = re([C(0, wt), C(1, Gn), C(2, P_), C(3, P0)], sSa);
var oSa = class {
    constructor(e, t, n) {
      this.notebook = e, this.cellHandle = t, this.changed = n, this.type = Wz.cell;
    }
    affectsCell(e) {
      const t = vm.parse(e);
      return !!t && xc(this.notebook, t.notebook) && this.cellHandle === t.handle;
    }
    affectsNotebook(e) {
      return xc(this.notebook, e);
    }
  },
  aSa = class {
    constructor(e, t) {
      this.notebook = e, this.changed = t, this.type = Wz.notebook;
    }
    affectsNotebook(e) {
      return xc(this.notebook, e);
    }
  },
  rTr = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._notebookService = t, this._notebookKernelService = n, this._notebookExecutionService = i, this._notebookExecutionStateService = r, this._logService = s, this._logService.debug(`NotebookExecution#ctor ${e.toString()}`);
      const o = this._notebookService.getNotebookTextModel(e);
      if (!o) throw new Error("Notebook not found: " + e);
      this._notebookModel = o, this._register(this._notebookModel.onWillAddRemoveCells(a => this.onWillAddRemoveCells(a))), this._register(this._notebookModel.onWillDispose(() => this.onWillDisposeDocument()));
    }
    cancelAll() {
      this._logService.debug("NotebookExecutionListeners#cancelAll");
      const e = this._notebookExecutionStateService.getCellExecutionsForNotebook(this._notebookModel.uri);
      this._notebookExecutionService.cancelNotebookCellHandles(this._notebookModel, e.map(t => t.cellHandle));
    }
    onWillDisposeDocument() {
      this._logService.debug("NotebookExecution#onWillDisposeDocument"), this.cancelAll();
    }
    onWillAddRemoveCells(e) {
      const t = this._notebookExecutionStateService.getCellExecutionsByHandleForNotebook(this._notebookModel.uri),
        n = new Set(),
        i = new Set();
      if (t && e.rawEvent.changes.forEach(([r, s]) => {
        s && this._notebookModel.cells.slice(r, r + s).map(a => a.handle).forEach(a => {
          const c = t.get(a);
          c?.state === R1.Executing ? n.add(a) : c && i.add(a);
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
rTr = re([C(1, P_), C(2, ZF), C(3, E_r), C(4, ET), C(5, Gn)], rTr);
function jXS(e, t) {
  if (e.editType === dSe.Output) return {
    editType: 2,
    handle: e.cellHandle,
    append: e.append,
    outputs: e.outputs
  };
  if (e.editType === dSe.OutputItems) return {
    editType: 7,
    items: e.items,
    append: e.append,
    outputId: e.outputId
  };
  if (e.editType === dSe.ExecutionState) {
    const n = {};
    return typeof e.executionOrder < "u" && (n.executionOrder = e.executionOrder), typeof e.runStartTime < "u" && (n.runStartTime = e.runStartTime), {
      editType: 9,
      handle: t,
      internalMetadata: n
    };
  }
  throw new Error("Unknown cell update type");
}
var cSa = class extends Ee {
  constructor(e, t, n) {
    super(), this.cellHandle = e, this._notebookModel = t, this._logService = n, this._onDidUpdate = this._register(new be()), this.onDidUpdate = this._onDidUpdate.event, this._onDidComplete = this._register(new be()), this.onDidComplete = this._onDidComplete.event, this._state = R1.Unconfirmed, this._didPause = !1, this._isPaused = !1, this._logService.debug(`CellExecution#ctor ${this.getCellLog()}`);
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
    const e = {
      editType: 9,
      handle: this.cellHandle,
      internalMetadata: {
        executionId: zn(),
        runStartTime: null,
        runEndTime: null,
        lastRunSuccess: null,
        executionOrder: null,
        renderDuration: null
      }
    };
    this._applyExecutionEdits([e]);
  }
  getCellLog() {
    return `${this._notebookModel.uri.toString()}, ${this.cellHandle}`;
  }
  logUpdates(e) {
    const t = e.map(n => dSe[n.editType]).join(", ");
    this._logService.debug(`CellExecution#updateExecution ${this.getCellLog()}, [${t}]`);
  }
  confirm() {
    this._logService.debug(`CellExecution#confirm ${this.getCellLog()}`), this._state = R1.Pending, this._onDidUpdate.fire();
  }
  update(e) {
    this.logUpdates(e), e.some(i => i.editType === dSe.ExecutionState) && (this._state = R1.Executing), !this._didPause && e.some(i => i.editType === dSe.ExecutionState && i.didPause) && (this._didPause = !0);
    const t = Ure(e, i => i.editType === dSe.ExecutionState && typeof i.isPaused == "boolean");
    if (t && (this._isPaused = t.isPaused), !this._notebookModel.cells.find(i => i.handle === this.cellHandle)) this._logService.debug(`CellExecution#update, updating cell not in notebook: ${this._notebookModel.uri.toString()}, ${this.cellHandle}`);else {
      const i = e.map(r => jXS(r, this.cellHandle));
      this._applyExecutionEdits(i);
    }
    e.some(i => i.editType === dSe.ExecutionState) && this._onDidUpdate.fire();
  }
  complete(e) {
    const t = this._notebookModel.cells.find(n => n.handle === this.cellHandle);
    if (!t) this._logService.debug(`CellExecution#complete, completing cell not in notebook: ${this._notebookModel.uri.toString()}, ${this.cellHandle}`);else {
      const n = {
        editType: 9,
        handle: this.cellHandle,
        internalMetadata: {
          lastRunSuccess: e.lastRunSuccess,
          runStartTime: this._didPause ? null : t.internalMetadata.runStartTime,
          runEndTime: this._didPause ? null : e.runEndTime,
          error: e.error
        }
      };
      this._applyExecutionEdits([n]);
    }
    this._onDidComplete.fire(e.lastRunSuccess);
  }
  _applyExecutionEdits(e) {
    this._notebookModel.applyEdits(e, !0, void 0, () => {}, void 0, !1);
  }
};
cSa = re([C(2, Gn)], cSa);
var lSa = class extends Ee {
  constructor(e, t) {
    super(), this._notebookModel = e, this._logService = t, this._onDidUpdate = this._register(new be()), this.onDidUpdate = this._onDidUpdate.event, this._onDidComplete = this._register(new be()), this.onDidComplete = this._onDidComplete.event, this._state = ZVt.Unconfirmed, this._logService.debug("NotebookExecution#ctor");
  }
  get state() {
    return this._state;
  }
  get notebook() {
    return this._notebookModel.uri;
  }
  debug(e) {
    this._logService.debug(`${e} ${this._notebookModel.uri.toString()}`);
  }
  confirm() {
    this.debug("Execution#confirm"), this._state = ZVt.Pending, this._onDidUpdate.fire();
  }
  begin() {
    this.debug("Execution#begin"), this._state = ZVt.Executing, this._onDidUpdate.fire();
  }
  complete() {
    this.debug("Execution#begin"), this._state = ZVt.Unconfirmed, this._onDidComplete.fire();
  }
};
lSa = re([C(1, Gn)], lSa), jT(), Ih(), kd(), I(), ut(), we(), Xn();
var VXS = "notebook.rendering",
  sTr = class extends Ee {
    constructor(e) {
      super(), this._logger = this._register(e.createLogger(VXS, {
        name: k(8326, null),
        group: $xt
      }));
    }
    debug(e, t) {
      this._logger.debug(`[${e}] ${t}`);
    }
    info(e, t) {
      this._logger.info(`[${e}] ${t}`);
    }
    warn(e, t) {
      this._logger.warn(`[${e}] ${t}`);
    }
    error(e, t) {
      this._logger.error(`[${e}] ${t}`);
    }
  };
sTr.ID = "notebook", sTr = re([C(0, c1)], sTr), OW(), I(), Dv(), Cc(), wd(), ut(), dn(), tc(), Lr(), nt(), rr(), V_(), pr(), _h(), ms(), mc(), we(), Sn(), tr(), El(), ES(), jc(), Ih(), $i(), wi(), eo(), di();
var Xx = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this._extensionService = e, this._extensionEnablementService = t, this._configService = n, this._notificationService = i, this._dialogService = r, this._quickInputService = s, this._languageService = o, this._languageFeaturesService = a, this._languageStatusService = c, this._editorService = l, this._workspaceContextService = u, this._languageStatusStore = this._store.add(new We()), this._languageStatusAnalysis = this._store.add(new on()), this._store.add(this._extensionService.onDidChangeExtensions(this._updateConfigValues, this)), this._store.add(Pgr.setFormatterSelector((h, p, g, f) => this._selectFormatter(h, p, g, f))), this._store.add(l.onDidActiveEditorChange(this._updateStatus, this)), this._store.add(a.documentFormattingEditProvider.onDidChange(this._updateStatus, this)), this._store.add(a.documentRangeFormattingEditProvider.onDidChange(this._updateStatus, this)), this._store.add(n.onDidChangeConfiguration(h => h.affectsConfiguration(Xx.configName) && this._updateStatus())), this._updateConfigValues();
  }
  async _updateConfigValues() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    let e = [...this._extensionService.extensions];
    e = e.sort((t, n) => {
      const i = t.categories?.find(s => s === "Formatters" || s === "Programming Languages"),
        r = n.categories?.find(s => s === "Formatters" || s === "Programming Languages");
      return i && !r ? -1 : !i && r ? 1 : t.name.localeCompare(n.name);
    }), Xx.extensionIds.length = 0, Xx.extensionItemLabels.length = 0, Xx.extensionDescriptions.length = 0, Xx.extensionIds.push(null), Xx.extensionItemLabels.push(k(7351, null)), Xx.extensionDescriptions.push(k(7352, null));
    for (const t of e) (t.main || t.browser) && (Xx.extensionIds.push(t.identifier.value), Xx.extensionItemLabels.push(t.displayName ?? ""), Xx.extensionDescriptions.push(t.description ?? ""));
  }
  static _maybeQuotes(e) {
    return e.match(/\s/) ? `'${e}'` : e;
  }
  async _analyzeFormatter(e, t, n) {
    const i = this._configService.getValue(Xx.configName, {
      resource: n.uri,
      overrideIdentifier: n.getLanguageId()
    });
    if (i) {
      const o = t.find(c => Bu.equals(c.extensionId, i));
      if (o) return o;
      const a = await this._extensionService.getExtension(i);
      if (a && this._extensionEnablementService.isEnabled(DNe(a))) {
        const c = this._languageService.getLanguageName(n.getLanguageId()) || n.getLanguageId();
        return k(e === 1 ? 7353 : 7354, null, a.displayName || a.name, c);
      }
    } else if (t.length === 1) return t[0];
    const r = this._languageService.getLanguageName(n.getLanguageId()) || n.getLanguageId();
    return i ? k(7356, null, i) : k(7355, null, Xx._maybeQuotes(r));
  }
  async _selectFormatter(e, t, n, i) {
    const r = await this._analyzeFormatter(i, e, t);
    if (typeof r != "string") return r;
    if (n !== 2) {
      const {
        confirmed: s
      } = await this._dialogService.confirm({
        message: k(7357, null),
        detail: r,
        primaryButton: k(7358, null)
      });
      if (s) return this._pickAndPersistDefaultFormatter(e, t);
    } else this._notificationService.prompt(_i.Info, r, [{
      label: k(7359, null),
      run: () => this._pickAndPersistDefaultFormatter(e, t)
    }], {
      priority: Cy.SILENT
    });
  }
  async _pickAndPersistDefaultFormatter(e, t) {
    const n = e.map((s, o) => ({
        index: o,
        label: s.displayName || (s.extensionId ? s.extensionId.value : "?"),
        description: s.extensionId && s.extensionId.value
      })),
      i = this._languageService.getLanguageName(t.getLanguageId()) || t.getLanguageId(),
      r = await this._quickInputService.pick(n, {
        placeHolder: k(7360, null, Xx._maybeQuotes(i))
      });
    if (!(!r || !e[r.index].extensionId)) return this._configService.updateValue(Xx.configName, e[r.index].extensionId.value, {
      resource: t.uri,
      overrideIdentifier: t.getLanguageId()
    }), e[r.index];
  }
  _updateStatus() {
    this._languageStatusAnalysis.clear();
    const e = iF(this._editorService.activeTextEditorControl);
    if (!e || !e.hasModel()) {
      this._clearStatus();
      return;
    }
    const t = e.getModel(),
      n = pHn(this._languageFeaturesService.documentFormattingEditProvider, this._languageFeaturesService.documentRangeFormattingEditProvider, t);
    if (n.length === 0) {
      this._clearStatus();
      return;
    }
    const i = new So();
    this._languageStatusAnalysis.value = en(() => i.dispose(!0)), this._analyzeFormatter(1, n, t).then(r => {
      if (i.token.isCancellationRequested) return;
      if (typeof r != "string") {
        this._clearStatus();
        return;
      }
      const s = JSON.stringify([t.id, t.getLanguageId(), r, n.map(a => [a.extensionId?.value, a.displayName])]);
      if (s === this._languageStatusKey) return;
      this._languageStatusStore.clear(), this._languageStatusKey = s;
      const o = {
        id: `formatter/configure/dfl/${zn()}`,
        title: k(7361, null)
      };
      this._languageStatusStore.add(xi.registerCommand(o.id, () => this._pickAndPersistDefaultFormatter(n, t))), this._languageStatusStore.add(this._languageStatusService.addStatus({
        id: "formatter.conflict",
        name: k(7362, null),
        selector: {
          language: t.getLanguageId(),
          pattern: t.uri.fsPath
        },
        severity: _i.Error,
        label: k(7363, null),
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
Xx.configName = "editor.defaultFormatter", Xx.PRETTIER_EXTENSION_ID = "esbenp.prettier-vscode", Xx.extensionIds = [], Xx.extensionItemLabels = [], Xx.extensionDescriptions = [], Xx = re([C(0, Ua), C(1, qk), C(2, qt), C(3, pi), C(4, Mc), C(5, Vs), C(6, gc), C(7, sl), C(8, gJt), C(9, hn), C(10, ei)], Xx), yn.as(Mu.Workbench).registerWorkbenchContribution(Xx, 3, {
  disableInGlass: !0
}), yn.as(gu.Configuration).registerConfiguration({
  ...lIe,
  properties: {
    [Xx.configName]: {
      description: k(7364, null),
      type: ["string", "null"],
      default: null,
      enum: Xx.extensionIds,
      enumItemLabels: Xx.extensionItemLabels,
      markdownEnumDescriptions: Xx.extensionDescriptions
    }
  }
});
async function S1m(e, t, n) {
  const i = e.get(Vs),
    r = e.get(qt),
    s = e.get(gc),
    o = {
      resource: t.uri,
      overrideIdentifier: t.getLanguageId()
    },
    a = r.getValue(Xx.configName, o);
  let c;
  const l = n.map((p, g) => {
      const f = Bu.equals(p.extensionId, a),
        v = {
          index: g,
          label: p.displayName || "",
          description: f ? k(7365, null) : void 0
        };
      return f && (c = v), v;
    }),
    u = {
      label: k(7366, null)
    },
    h = await i.pick([...l, {
      type: "separator"
    }, u], {
      placeHolder: k(7367, null),
      activeItem: c
    });
  if (h) {
    if (h === u) {
      const p = s.getLanguageName(t.getLanguageId()) || t.getLanguageId(),
        g = await i.pick(l, {
          placeHolder: k(7368, null, Xx._maybeQuotes(p))
        });
      g && n[g.index].extensionId && r.updateValue(Xx.configName, n[g.index].extensionId.value, o);
      return;
    } else return h.index;
  } else return;
}
vo(class extends Ka {
  constructor() {
    super({
      id: "editor.action.formatDocument.multiple",
      label: k(7369, null),
      alias: "Format Document...",
      precondition: he.and(mn.writable, mn.hasMultipleDocumentFormattingProvider),
      contextMenuOpts: {
        group: "1_modification",
        order: 1.3
      }
    });
  }
  async run(t, n, i) {
    if (!n.hasModel()) return;
    const r = t.get(wt),
      s = t.get(sl),
      o = n.getModel(),
      a = pHn(s.documentFormattingEditProvider, s.documentRangeFormattingEditProvider, o),
      c = await r.invokeFunction(S1m, o, a);
    typeof c == "number" && (await r.invokeFunction(lDp, a[c], n, 1, ur.None));
  }
}), vo(class extends Ka {
  constructor() {
    super({
      id: "editor.action.formatSelection.multiple",
      label: k(7370, null),
      alias: "Format Code...",
      precondition: he.and(he.and(mn.writable), mn.hasMultipleDocumentSelectionFormattingProvider),
      contextMenuOpts: {
        when: he.and(mn.hasNonEmptySelection),
        group: "1_modification",
        order: 1.31
      }
    });
  }
  async run(t, n) {
    if (!n.hasModel()) return;
    const i = t.get(wt),
      r = t.get(sl),
      s = n.getModel();
    let o = n.getSelection();
    o.isEmpty() && (o = new _t(o.startLineNumber, 1, o.startLineNumber, s.getLineMaxColumn(o.startLineNumber)));
    const a = r.documentRangeFormattingEditProvider.ordered(s),
      c = await i.invokeFunction(S1m, s, a);
    typeof c == "number" && (await i.invokeFunction(cDp, a[c], n, o, ur.None, !0));
  }
}), I(), uqt(), dd(), t_(), we(), Ct(), rr(), Av();
function uSa(e, t) {
  let n = {};
  if (e) {
    const r = new Set([...Object.keys(t)]);
    for (const s of r) e[s] || (n[s] = t[s]);
  } else n = t;
  return $Zi(n, {});
}