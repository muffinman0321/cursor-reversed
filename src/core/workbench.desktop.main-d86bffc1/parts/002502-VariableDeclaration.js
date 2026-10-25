var sRy = class {
    constructor(e, t) {
      this._languageService = t, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this.id = e.id, this.viewType = e.notebookType, this.extension = e.extensionId, this.implementsInterrupt = e.supportsInterrupt ?? !1, this.label = e.label, this.description = e.description, this.detail = e.detail, this.supportedLanguages = iy(e.supportedLanguages) ? e.supportedLanguages : t.getRegisteredLanguageIds(), this.implementsExecutionOrder = e.supportsExecutionOrder ?? !1, this.hasVariableProvider = e.hasVariableProvider ?? !1, this.localResourceRoot = Ae.revive(e.extensionLocation), this.preloads = e.preloads?.map(n => ({
        uri: Ae.revive(n.uri),
        provides: n.provides
      })) ?? [];
    }
    get preloadUris() {
      return this.preloads.map(e => e.uri);
    }
    get preloadProvides() {
      return this.preloads.flatMap(e => e.provides);
    }
    update(e) {
      const t = Object.create(null);
      e.label !== void 0 && (this.label = e.label, t.label = !0), e.description !== void 0 && (this.description = e.description, t.description = !0), e.detail !== void 0 && (this.detail = e.detail, t.detail = !0), e.supportedLanguages !== void 0 && (this.supportedLanguages = iy(e.supportedLanguages) ? e.supportedLanguages : this._languageService.getRegisteredLanguageIds(), t.supportedLanguages = !0), e.supportsExecutionOrder !== void 0 && (this.implementsExecutionOrder = e.supportsExecutionOrder, t.hasExecutionOrder = !0), e.supportsInterrupt !== void 0 && (this.implementsInterrupt = e.supportsInterrupt, t.hasInterruptHandler = !0), e.hasVariableProvider !== void 0 && (this.hasVariableProvider = e.hasVariableProvider, t.hasVariableProvider = !0), this._onDidChange.fire(t);
    }
  },
  oRy = class {
    constructor(e) {
      this.notebookType = e;
    }
  },
  PGp = class {
    constructor(e, t, n, i, r, s) {
      this._languageService = t, this._notebookKernelService = n, this._notebookExecutionStateService = i, this._notebookService = r, this._editors = new fo(), this._disposables = new We(), this._kernels = new Map(), this._kernelDetectionTasks = new Map(), this._kernelSourceActionProviders = new Map(), this._kernelSourceActionProvidersEventRegistrations = new Map(), this._executions = new Map(), this._notebookExecutions = new Map(), this.variableRequestIndex = 0, this.variableRequestMap = new Map(), this._proxy = e.getProxy(og.ExtHostNotebookKernels), s.listNotebookEditors().forEach(this._onEditorAdd, this), s.onDidAddNotebookEditor(this._onEditorAdd, this, this._disposables), s.onDidRemoveNotebookEditor(this._onEditorRemove, this, this._disposables), this._disposables.add(en(() => {
        this._executions.forEach(o => {
          o.complete({});
        }), this._notebookExecutions.forEach(o => o.complete());
      })), this._disposables.add(this._notebookExecutionStateService.onDidChangeExecution(o => {
        o.type === Wz.cell && this._proxy.$cellExecutionChanged(o.notebook, o.cellHandle, o.changed?.state);
      })), this._disposables.add(this._notebookKernelService.onDidChangeSelectedNotebooks(o => {
        for (const [a, [c]] of this._kernels) o.oldKernel === c.id ? this._proxy.$acceptNotebookAssociation(a, o.notebook, !1) : o.newKernel === c.id && this._proxy.$acceptNotebookAssociation(a, o.notebook, !0);
      }));
    }
    dispose() {
      this._disposables.dispose();
      for (const [, e] of this._kernels.values()) e.dispose();
      for (const [, e] of this._kernelDetectionTasks.values()) e.dispose();
      for (const [, e] of this._kernelSourceActionProviders.values()) e.dispose();
      this._editors.dispose();
    }
    _onEditorAdd(e) {
      const t = e.onDidReceiveMessage(n => {
        if (!e.hasModel()) return;
        const {
          selected: i
        } = this._notebookKernelService.getMatchingKernel(e.textModel);
        if (i) {
          for (const [r, s] of this._kernels) if (s[0] === i) {
            this._proxy.$acceptKernelMessageFromRenderer(r, e.getId(), n.message);
            break;
          }
        }
      });
      this._editors.set(e, t);
    }
    _onEditorRemove(e) {
      this._editors.deleteAndDispose(e);
    }
    async $postMessage(e, t, n) {
      const i = this._kernels.get(e);
      if (!i) throw new Error("kernel already disposed");
      const [r] = i;
      let s = !1;
      for (const [o] of this._editors) if (o.hasModel() && this._notebookKernelService.getMatchingKernel(o.textModel).selected === r) {
        if (t === void 0) o.postMessage(n), s = !0;else if (o.getId() === t) {
          o.postMessage(n), s = !0;
          break;
        }
      }
      return s;
    }
    $receiveVariable(e, t) {
      const n = this.variableRequestMap.get(e);
      n && n.emitOne(t);
    }
    async $addKernel(e, t) {
      const n = this,
        i = new class extends sRy {
          async executeNotebookCellsRequest(s, o) {
            await n._proxy.$executeCells(e, s, o);
          }
          async cancelNotebookCellExecution(s, o) {
            await n._proxy.$cancelCells(e, s, o);
          }
          provideVariables(s, o, a, c, l) {
            const u = `${e}variables${n.variableRequestIndex++}`;
            if (n.variableRequestMap.has(u)) return n.variableRequestMap.get(u).asyncIterable;
            const h = new uUc();
            return n.variableRequestMap.set(u, h), n._proxy.$provideVariables(e, u, s, o, a, c, l).then(() => {
              h.resolve(), n.variableRequestMap.delete(u);
            }).catch(p => {
              h.reject(p), n.variableRequestMap.delete(u);
            }), h.asyncIterable;
          }
        }(t, this._languageService),
        r = this._disposables.add(new We());
      this._kernels.set(e, [i, r]), r.add(this._notebookKernelService.registerKernel(i));
    }
    $updateKernel(e, t) {
      const n = this._kernels.get(e);
      n && n[0].update(t);
    }
    $removeKernel(e) {
      const t = this._kernels.get(e);
      t && (t[1].dispose(), this._kernels.delete(e));
    }
    $updateNotebookPriority(e, t, n) {
      const i = this._kernels.get(e);
      i && this._notebookKernelService.updateKernelNotebookAffinity(i[0], Ae.revive(t), n);
    }
    $createExecution(e, t, n, i) {
      const r = Ae.revive(n),
        s = this._notebookService.getNotebookTextModel(r);
      if (!s) throw new Error(`Notebook not found: ${r.toString()}`);
      const o = this._notebookKernelService.getMatchingKernel(s);
      if (!o.selected || o.selected.id !== t) throw new Error(`Kernel is not selected: ${o.selected?.id} !== ${t}`);
      const a = this._notebookExecutionStateService.createCellExecution(r, i);
      a.confirm(), this._executions.set(e, a);
    }
    $updateExecution(e, t) {
      const n = t.value;
      try {
        this._executions.get(e)?.update(n.map(jae.fromCellExecuteUpdateDto));
      } catch (i) {
        Vr(i);
      }
    }
    $completeExecution(e, t) {
      try {
        this._executions.get(e)?.complete(jae.fromCellExecuteCompleteDto(t.value));
      } catch (n) {
        Vr(n);
      } finally {
        this._executions.delete(e);
      }
    }
    $createNotebookExecution(e, t, n) {
      const i = Ae.revive(n),
        r = this._notebookService.getNotebookTextModel(i);
      if (!r) throw new Error(`Notebook not found: ${i.toString()}`);
      const s = this._notebookKernelService.getMatchingKernel(r);
      if (!s.selected || s.selected.id !== t) throw new Error(`Kernel is not selected: ${s.selected?.id} !== ${t}`);
      const o = this._notebookExecutionStateService.createExecution(i);
      o.confirm(), this._notebookExecutions.set(e, o);
    }
    $beginNotebookExecution(e) {
      try {
        this._notebookExecutions.get(e)?.begin();
      } catch (t) {
        Vr(t);
      }
    }
    $completeNotebookExecution(e) {
      try {
        this._notebookExecutions.get(e)?.complete();
      } catch (t) {
        Vr(t);
      } finally {
        this._notebookExecutions.delete(e);
      }
    }
    async $addKernelDetectionTask(e, t) {
      const n = new oRy(t),
        i = this._notebookKernelService.registerNotebookKernelDetectionTask(n);
      this._kernelDetectionTasks.set(e, [n, i]);
    }
    $removeKernelDetectionTask(e) {
      const t = this._kernelDetectionTasks.get(e);
      t && (t[1].dispose(), this._kernelDetectionTasks.delete(e));
    }
    async $addKernelSourceActionProvider(e, t, n) {
      const i = {
        viewType: n,
        provideKernelSourceActions: async () => (await this._proxy.$provideKernelSourceActions(e, ur.None)).map(o => {
          let a = o.documentation;
          return o.documentation && typeof o.documentation != "string" && (a = Ae.revive(o.documentation)), {
            label: o.label,
            command: o.command,
            description: o.description,
            detail: o.detail,
            documentation: a
          };
        })
      };
      if (typeof t == "number") {
        const s = new be();
        this._kernelSourceActionProvidersEventRegistrations.set(t, s), i.onDidChangeSourceActions = s.event;
      }
      const r = this._notebookKernelService.registerKernelSourceActionProvider(n, i);
      this._kernelSourceActionProviders.set(e, [i, r]);
    }
    $removeKernelSourceActionProvider(e, t) {
      const n = this._kernelSourceActionProviders.get(e);
      n && (n[1].dispose(), this._kernelSourceActionProviders.delete(e)), typeof t == "number" && this._kernelSourceActionProvidersEventRegistrations.delete(t);
    }
    $emitNotebookKernelSourceActionsChangeEvent(e) {
      const t = this._kernelSourceActionProvidersEventRegistrations.get(e);
      t instanceof be && t.fire(void 0);
    }
    $variablesUpdated(e) {
      this._notebookKernelService.notifyVariablesChange(Ae.revive(e));
    }
  };
PGp = re([Wg(zp.MainThreadNotebookKernels), C(1, gc), C(2, ZF), C(3, ET), C(4, P_), C(5, LH)], PGp), I(), Dfe(), we(), nt(), Xn(), I(), Ct(), we(), lc(), Qt(), dd(), aae(), ul();
var wna = class {
  constructor(e, t, n) {
    this._notebookEditorModelResolverService = t, this._uriIdentityService = n, this._disposables = new We(), this._documentEventListenersMapping = new $c(), this._proxy = e.getProxy(og.ExtHostNotebookDocuments), this._modelReferenceCollection = new p3p(this._uriIdentityService.extUri), this._disposables.add(this._notebookEditorModelResolverService.onDidChangeDirty(i => this._proxy.$acceptDirtyStateChanged(i.resource, i.isDirty()))), this._disposables.add(this._notebookEditorModelResolverService.onDidSaveNotebook(i => this._proxy.$acceptModelSaved(i))), this._disposables.add(t.onWillFailWithConflict(i => {
      this._modelReferenceCollection.remove(i.resource);
    }));
  }
  dispose() {
    Mk(this._disposables, this._modelReferenceCollection), Oo(this._documentEventListenersMapping.values());
  }
  handleNotebooksAdded(e) {
    for (const t of e) {
      const n = new We();
      n.add(t.onDidChangeContent(i => {
        const r = {
          versionId: i.versionId,
          rawEvents: []
        };
        for (const o of i.rawEvents) switch (o.kind) {
          case xf.ModelChange:
            r.rawEvents.push({
              kind: o.kind,
              changes: o.changes.map(a => [a[0], a[1], a[2].map(c => jae.toNotebookCellDto(c))])
            });
            break;
          case xf.Move:
            r.rawEvents.push({
              kind: o.kind,
              index: o.index,
              length: o.length,
              newIdx: o.newIdx
            });
            break;
          case xf.Output:
            r.rawEvents.push({
              kind: o.kind,
              index: o.index,
              outputs: o.outputs.map(jae.toNotebookOutputDto)
            });
            break;
          case xf.OutputItem:
            r.rawEvents.push({
              kind: o.kind,
              index: o.index,
              outputId: o.outputId,
              outputItems: o.outputItems.map(jae.toNotebookOutputItemDto),
              append: o.append
            });
            break;
          case xf.ChangeCellLanguage:
          case xf.ChangeCellContent:
          case xf.ChangeCellMetadata:
          case xf.ChangeCellInternalMetadata:
            r.rawEvents.push(o);
            break;
        }
        const s = i.rawEvents.find(o => o.kind === xf.ChangeDocumentMetadata);
        this._proxy.$acceptModelChanged(t.uri, new xne(r), this._notebookEditorModelResolverService.isDirty(t.uri), s ? t.metadata : void 0);
      })), this._documentEventListenersMapping.set(t.uri, n);
    }
  }
  handleNotebooksRemoved(e) {
    for (const t of e) this._documentEventListenersMapping.get(t)?.dispose(), this._documentEventListenersMapping.delete(t);
  }
  async $tryCreateNotebook(e) {
    if (e.content) {
      const t = await this._notebookEditorModelResolverService.resolve({
        untitledResource: void 0
      }, e.viewType);
      if (It.once(t.object.notebook.onWillDispose)(() => {
        t.dispose();
      }), this._proxy.$acceptDirtyStateChanged(t.object.resource, !0), e.content) {
        const n = jae.fromNotebookDataDto(e.content);
        t.object.notebook.reset(n.cells, n.metadata, t.object.notebook.transientOptions);
      }
      return t.object.notebook.uri;
    } else return (await this._notebookEditorModelResolverService.createUntitledNotebookTextModel(e.viewType)).uri;
  }
  async $tryOpenNotebook(e) {
    const t = Ae.revive(e),
      n = await this._notebookEditorModelResolverService.resolve(t, void 0);
    return e.scheme === "untitled" && n.object.notebook.onWillDispose(() => {
      n.dispose();
    }), this._modelReferenceCollection.add(t, n), t;
  }
  async $trySaveNotebook(e) {
    const t = Ae.revive(e),
      n = await this._notebookEditorModelResolverService.resolve(t),
      i = await n.object.save();
    return n.dispose(), i;
  }
};
wna = re([C(1, XG), C(2, xa)], wna), I(), we(), bu(), Qt(), Sn(), xD(), Kg(), zEe(), Gc(), $i();
var aRy = class {
    constructor(e, t) {
      this.editor = e, this.disposables = t;
    }
    dispose() {
      this.disposables.dispose();
    }
  },
  Cna = class {
    constructor(e, t, n, i, r) {
      this._editorService = t, this._notebookEditorService = n, this._editorGroupService = i, this._configurationService = r, this._disposables = new We(), this._mainThreadEditors = new Map(), this._proxy = e.getProxy(og.ExtHostNotebookEditors), this._editorService.onDidActiveEditorChange(() => this._updateEditorViewColumns(), this, this._disposables), this._editorGroupService.onDidRemoveGroup(() => this._updateEditorViewColumns(), this, this._disposables), this._editorGroupService.onDidMoveGroup(() => this._updateEditorViewColumns(), this, this._disposables);
    }
    dispose() {
      this._disposables.dispose(), Oo(this._mainThreadEditors.values());
    }
    handleEditorsAdded(e) {
      for (const t of e) {
        const n = new We();
        n.add(t.onDidChangeVisibleRanges(() => {
          this._proxy.$acceptEditorPropertiesChanged(t.getId(), {
            visibleRanges: {
              ranges: t.visibleRanges
            }
          });
        })), n.add(t.onDidChangeSelection(() => {
          this._proxy.$acceptEditorPropertiesChanged(t.getId(), {
            selections: {
              selections: t.getSelections()
            }
          });
        }));
        const i = new aRy(t, n);
        this._mainThreadEditors.set(t.getId(), i);
      }
    }
    handleEditorsRemoved(e) {
      for (const t of e) this._mainThreadEditors.get(t)?.dispose(), this._mainThreadEditors.delete(t);
    }
    _updateEditorViewColumns() {
      const e = Object.create(null);
      for (const t of this._editorService.visibleEditorPanes) {
        const n = zv(t);
        n && this._mainThreadEditors.has(n.getId()) && (e[n.getId()] = tHe(this._editorGroupService, t.group));
      }
      Wd(e, this._currentViewColumnInfo) || (this._currentViewColumnInfo = e, this._proxy.$acceptEditorViewColumns(e));
    }
    async $tryShowNotebookDocument(e, t, n) {
      const i = {
          cellSelections: n.selections,
          preserveFocus: n.preserveFocus,
          pinned: n.pinned,
          activation: n.preserveFocus ? YU.RESTORE : void 0,
          label: n.label,
          override: t
        },
        r = await this._editorService.openEditor({
          resource: Ae.revive(e),
          options: i
        }, eHe(this._editorGroupService, this._configurationService, n.position)),
        s = zv(r);
      if (s) return s.getId();
      throw new Error(`Notebook Editor creation failure for document ${JSON.stringify(e)}`);
    }
    async $tryRevealRange(e, t, n) {
      const i = this._notebookEditorService.getNotebookEditor(e);
      if (!i) return;
      const r = i;
      if (!r.hasModel() || t.start >= r.getLength()) return;
      const s = r.cellAt(t.start);
      switch (n) {
        case lWn.Default:
          return r.revealCellRangeInView(t);
        case lWn.InCenter:
          return r.revealInCenter(s);
        case lWn.InCenterIfOutsideViewport:
          return r.revealInCenterIfOutsideViewport(s);
        case lWn.AtTop:
          return r.revealInViewAtTop(s);
      }
    }
    $trySetSelections(e, t) {
      const n = this._notebookEditorService.getNotebookEditor(e);
      n && (n.setSelections(t), t.length && n.setFocus({
        start: t[0].start,
        end: t[0].start + 1
      }));
    }
  };
Cna = re([C(1, hn), C(2, LH), C(3, ys), C(4, qt)], Cna), zEe(), Kg(), zw(), Gc(), $i();
var LGp = class {
    constructor(e, t, n, i) {
      this.documents = e, this.textEditors = t, this.activeEditor = n, this.visibleEditors = i;
    }
    static delta(e, t) {
      if (!e) return {
        addedDocuments: [...t.documents],
        removedDocuments: [],
        addedEditors: [...t.textEditors.values()],
        removedEditors: [],
        visibleEditors: [...t.visibleEditors].map(o => o[0])
      };
      const n = Rvn(e.documents, t.documents),
        i = Oes(e.textEditors, t.textEditors),
        r = e.activeEditor !== t.activeEditor ? t.activeEditor : void 0,
        s = Oes(e.visibleEditors, t.visibleEditors);
      return {
        addedDocuments: n.added,
        removedDocuments: n.removed.map(o => o.uri),
        addedEditors: i.added,
        removedEditors: i.removed.map(o => o.getId()),
        newActiveEditor: r,
        visibleEditors: s.added.length === 0 && s.removed.length === 0 ? void 0 : [...t.visibleEditors].map(o => o[0])
      };
    }
  },
  uyr = class {
    constructor(e, t, n, i, r, s, o) {
      this._notebookService = n, this._notebookEditorService = i, this._editorService = r, this._editorGroupService = s, this._logService = o, this._disposables = new We(), this._editorListeners = new fo(), this._proxy = e.getProxy(og.ExtHostNotebook), this._mainThreadNotebooks = t.createInstance(wna, e), this._mainThreadEditors = t.createInstance(Cna, e), e.set(zp.MainThreadNotebookDocuments, this._mainThreadNotebooks), e.set(zp.MainThreadNotebookEditors, this._mainThreadEditors), this._notebookService.onWillAddNotebookDocument(() => this._updateState(), this, this._disposables), this._notebookService.onDidRemoveNotebookDocument(() => this._updateState(), this, this._disposables), this._editorService.onDidActiveEditorChange(() => this._updateState(), this, this._disposables), this._editorService.onDidVisibleEditorsChange(() => this._updateState(), this, this._disposables), this._notebookEditorService.onDidAddNotebookEditor(this._handleEditorAdd, this, this._disposables), this._notebookEditorService.onDidRemoveNotebookEditor(this._handleEditorRemove, this, this._disposables), this._updateState();
    }
    dispose() {
      Mk(this._mainThreadNotebooks, this._mainThreadEditors, this._disposables, this._editorListeners);
    }
    _handleEditorAdd(e) {
      this._editorListeners.set(e.getId(), T_(e.onDidChangeModel(() => this._updateState()), e.onDidFocusWidget(() => this._updateState(e)))), this._updateState();
    }
    _handleEditorRemove(e) {
      this._editorListeners.deleteAndDispose(e.getId()), this._updateState();
    }
    _updateState(e) {
      const t = new Map(),
        n = new Map();
      for (const o of this._notebookEditorService.listNotebookEditors()) o.hasModel() && t.set(o.getId(), o);
      const i = zv(this._editorService.activeEditorPane);
      let r = null;
      i ? r = i.getId() : e?.textModel && (r = e.getId()), r && !t.has(r) && (this._logService.trace("MainThreadNotebooksAndEditors#_updateState: active editor is not in editors list", r, t.keys()), r = null);
      for (const o of this._editorService.visibleEditorPanes) {
        const a = zv(o);
        a?.hasModel() && t.has(a.getId()) && n.set(a.getId(), a);
      }
      const s = new LGp(new Set(this._notebookService.listNotebookDocuments()), t, r, n);
      this._onDelta(LGp.delta(this._currentState, s)), this._currentState = s;
    }
    _onDelta(e) {
      if (uyr._isDeltaEmpty(e)) return;
      const t = {
        removedDocuments: e.removedDocuments,
        removedEditors: e.removedEditors,
        newActiveEditor: e.newActiveEditor,
        visibleEditors: e.visibleEditors,
        addedDocuments: e.addedDocuments.map(uyr._asModelAddData),
        addedEditors: e.addedEditors.map(this._asEditorAddData, this)
      };
      this._proxy.$acceptDocumentAndEditorsDelta(new xne(t)), this._mainThreadEditors.handleEditorsRemoved(e.removedEditors), this._mainThreadNotebooks.handleNotebooksRemoved(e.removedDocuments), this._mainThreadNotebooks.handleNotebooksAdded(e.addedDocuments), this._mainThreadEditors.handleEditorsAdded(e.addedEditors);
    }
    static _isDeltaEmpty(e) {
      return !(e.addedDocuments !== void 0 && e.addedDocuments.length > 0 || e.removedDocuments !== void 0 && e.removedDocuments.length > 0 || e.addedEditors !== void 0 && e.addedEditors.length > 0 || e.removedEditors !== void 0 && e.removedEditors.length > 0 || e.visibleEditors !== void 0 && e.visibleEditors.length > 0 || e.newActiveEditor !== void 0);
    }
    static _asModelAddData(e) {
      return {
        viewType: e.viewType,
        uri: e.uri,
        metadata: e.metadata,
        versionId: e.versionId,
        cells: e.cells.map(jae.toNotebookCellDto)
      };
    }
    _asEditorAddData(e) {
      const t = this._editorService.visibleEditorPanes.find(n => zv(n) === e);
      return {
        id: e.getId(),
        documentUri: e.textModel.uri,
        selections: e.getSelections(),
        visibleRanges: e.visibleRanges,
        viewColumn: t && tHe(this._editorGroupService, t.group),
        viewType: e.getViewModel().viewType
      };
    }
  };
uyr = re([ZQt, C(1, wt), C(2, P_), C(3, LH), C(4, hn), C(5, ys), C(6, Gn)], uyr), I(), we(), I(), nt();
var Tna = vn("INotebookRendererMessagingService"),
  NGp = class extends Ee {
    constructor(e, t) {
      super(), this.messaging = t, this.proxy = e.getProxy(og.ExtHostNotebookRenderers), this._register(t.onShouldPostMessage(n => {
        this.proxy.$postRendererMessage(n.editorId, n.rendererId, n.message);
      }));
    }
    $postMessage(e, t, n) {
      return this.messaging.receiveMessage(e, t, n);
    }
  };
NGp = re([Wg(zp.MainThreadNotebookRenderers), C(1, Tna)], NGp), I(), ut(), nt(), gn(), I(), Fo(), ii(), Ct(), we(), hi(), Ir(), Sn(), YEe(), dd(), I(), nt();
var kWe = vn("INotebookLoggingService");
zw(), aE();
var jot = class extends xpe {
  constructor(e, t, n, i, r, s) {
    super(), this.resource = e, this._hasAssociatedFilePath = t, this.viewType = n, this._workingCopyManager = i, this._filesConfigurationService = s, this._onDidChangeDirty = this._register(new be()), this._onDidSave = this._register(new be()), this._onDidChangeOrphaned = this._register(new be()), this._onDidChangeReadonly = this._register(new be()), this._onDidRevertUntitled = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidSave = this._onDidSave.event, this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.onDidRevertUntitled = this._onDidRevertUntitled.event, this._workingCopyListeners = this._register(new We()), this.scratchPad = r;
  }
  dispose() {
    this._workingCopy?.dispose(), super.dispose();
  }
  get notebook() {
    return this._workingCopy?.model?.notebookModel;
  }
  isResolved() {
    return !!this._workingCopy?.model?.notebookModel;
  }
  async canDispose() {
    return this._workingCopy && jot._isStoredFileWorkingCopy(this._workingCopy) ? this._workingCopyManager.stored.canDispose(this._workingCopy) : !0;
  }
  isDirty() {
    return this._workingCopy?.isDirty() ?? !1;
  }
  isModified() {
    return this._workingCopy?.isModified() ?? !1;
  }
  isOrphaned() {
    return jot._isStoredFileWorkingCopy(this._workingCopy) && this._workingCopy.hasState(4);
  }
  hasAssociatedFilePath() {
    return !jot._isStoredFileWorkingCopy(this._workingCopy) && !!this._workingCopy?.hasAssociatedFilePath;
  }
  isReadonly() {
    return jot._isStoredFileWorkingCopy(this._workingCopy) ? this._workingCopy?.isReadonly() : this._filesConfigurationService.isReadonly(this.resource);
  }
  get hasErrorState() {
    return this._workingCopy && "hasState" in this._workingCopy ? this._workingCopy.hasState(5) : !1;
  }
  async revert(e) {
    return Pm(this.isResolved()), this._workingCopy.revert(e);
  }
  async save(e) {
    return Pm(this.isResolved()), this._workingCopy.save(e);
  }
  async load(e) {
    return !this._workingCopy || !this._workingCopy.model ? (this.resource.scheme === ft.untitled ? (this._hasAssociatedFilePath ? this._workingCopy = await this._workingCopyManager.resolve({
      associatedResource: this.resource
    }) : this._workingCopy = await this._workingCopyManager.resolve({
      untitledResource: this.resource,
      isScratchpad: this.scratchPad
    }), this._register(this._workingCopy.onDidRevert(() => this._onDidRevertUntitled.fire()))) : (this._workingCopy = await this._workingCopyManager.resolve(this.resource, {
      limits: e?.limits,
      reload: e?.forceReadFromFile ? {
        async: !1,
        force: !0
      } : void 0
    }), this._workingCopyListeners.add(this._workingCopy.onDidSave(t => this._onDidSave.fire(t))), this._workingCopyListeners.add(this._workingCopy.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire())), this._workingCopyListeners.add(this._workingCopy.onDidChangeReadonly(() => this._onDidChangeReadonly.fire()))), this._workingCopyListeners.add(this._workingCopy.onDidChangeDirty(() => this._onDidChangeDirty.fire(), void 0)), this._workingCopyListeners.add(this._workingCopy.onWillDispose(() => {
      this._workingCopyListeners.clear(), this._workingCopy?.model?.dispose();
    }))) : await this._workingCopyManager.resolve(this.resource, {
      reload: {
        async: !e?.forceReadFromFile,
        force: e?.forceReadFromFile
      },
      limits: e?.limits
    }), Pm(this.isResolved()), this;
  }
  async saveAs(e) {
    const t = await this._workingCopyManager.saveAs(this.resource, e);
    if (t) return {
      resource: t.resource
    };
  }
  static _isStoredFileWorkingCopy(e) {
    return !(e && e.capabilities & 2);
  }
};
jot = re([C(5, Zw)], jot);
var Uxt = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._notebookModel = e, this._notebookService = t, this._configurationService = n, this._notebookLogService = i, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this.configuration = void 0, this.onWillDispose = e.onWillDispose.bind(e), this._register(e.onDidChangeContent(s => {
        for (const o of s.rawEvents) if (o.kind !== xf.Initialize && !o.transient) {
          this._onDidChangeContent.fire({
            isRedoing: !1,
            isUndoing: !1,
            isInitial: !1
          });
          break;
        }
      }));
      const r = this._configurationService.getValue(Kr.remoteSaving);
      (r || e.uri.scheme === ft.vscodeRemote) && (this.configuration = {
        backupDelay: 1e4
      }), r && this.setSaveDelegate().catch(console.error);
    }
    async setSaveDelegate() {
      await this.getNotebookSerializer(), this.save = async (e, t) => {
        try {
          let n = this._notebookService.tryGetDataProviderSync(this.notebookModel.viewType)?.serializer;
          if (n || (this._notebookLogService.info("WorkingCopyModel", "No serializer found for notebook model, checking if provider still needs to be resolved"), n = await this.getNotebookSerializer()), t.isCancellationRequested) throw new Ml();
          return await n.save(this._notebookModel.uri, this._notebookModel.versionId, e, t);
        } catch (n) {
          throw n;
        }
      };
    }
    dispose() {
      this._notebookModel.dispose(), super.dispose();
    }
    get notebookModel() {
      return this._notebookModel;
    }
    async snapshot(e, t) {
      return this._notebookService.createNotebookTextDocumentSnapshot(this._notebookModel.uri, e, t);
    }
    async update(e, t) {
      const n = await this.getNotebookSerializer(),
        i = await b6(e),
        r = await n.dataToNotebook(i);
      if (t.isCancellationRequested) throw new Ml();
      this._notebookLogService.info("WorkingCopyModel", "Notebook content updated from file system - " + this._notebookModel.uri.toString()), this._notebookModel.reset(r.cells, r.metadata, n.options);
    }
    async getNotebookSerializer() {
      const e = await this._notebookService.withNotebookDataProvider(this.notebookModel.viewType);
      if (!(e instanceof k7e)) throw new Error("CANNOT open file notebook with this provider");
      return e.serializer;
    }
    get versionId() {
      return this._notebookModel.alternativeVersionId;
    }
    pushStackElement() {
      this._notebookModel.pushStackElement();
    }
  },
  Ena = class {
    constructor(e, t, n, i) {
      this._viewType = e, this._notebookService = t, this._configurationService = n, this._notebookLogService = i;
    }
    async createModel(e, t, n) {
      const i = this._notebookService.getNotebookTextModel(e) ?? (await this._notebookService.createNotebookTextModel(this._viewType, e, t));
      return new Uxt(i, this._notebookService, this._configurationService, this._notebookLogService);
    }
  };
Ena = re([C(1, P_), C(2, qt), C(3, kWe)], Ena);
var cRy = class {
    constructor(e) {
      this._proxy = e.getProxy(og.ExtHostNotebookDocumentSaveParticipant);
    }
    async participate(e, t, n, i) {
      if (!e.model || !(e.model instanceof Uxt)) return;
      let r;
      const s = new Promise((o, a) => {
        r = setTimeout(() => a(new Error(k(2779, null))), 1750), this._proxy.$participateInSave(e.resource, t.reason, i).then(c => {
          clearTimeout(r);
        }).then(o, a);
      });
      return BP(s, i);
    }
  },
  OGp = class {
    constructor(e, t, n) {
      this.workingCopyFileService = n, this._saveParticipantDisposable = this.workingCopyFileService.addSaveParticipant(t.createInstance(cRy, e));
    }
    dispose() {
      this._saveParticipantDisposable.dispose();
    }
  };
OGp = re([ZQt, C(1, wt), C(2, RH)], OGp), I(), we(), jT();
var FGp = class {
  constructor(e, t) {
    this._disposables = new We(), this._proxy = e.getProxy(og.ExtHostInteractive), this._disposables.add(t.onWillAddInteractiveDocument(n => {
      this._proxy.$willAddInteractiveDocument(n.inputUri, `
`, ky, n.notebookUri);
    })), this._disposables.add(t.onWillRemoveInteractiveDocument(n => {
      this._proxy.$willRemoveInteractiveDocument(n.inputUri, n.notebookUri);
    }));
  }
  dispose() {
    this._disposables.dispose();
  }
};
FGp = re([Wg(zp.MainThreadInteractive), C(1, TZo)], FGp), I(), e_(), xo(), qn(), ut(), _h(), pr(), Ux(), ms(), ipe(), I(), ut(), Ui(), Sn(), $i(), we(), Nc(), $Z(), di(), qn(), Ls(), aT(), xu(), Ct(), gn(), Xa(), hi(), Hhe(), py(), Op(), Dv(), dn(), Jt(), OEe(), Hp(), AF();