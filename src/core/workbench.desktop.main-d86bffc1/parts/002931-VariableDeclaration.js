var Uka = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this._notebookEditor = e, this._toolbarOptions = t, this.code = n, this.language = i, this._originalIndex = s, this.languageService = o, this.instantiationService = a, this.container = Ze(r, document.createElement("div")), this._register(en(() => {
      r.removeChild(this.container);
    }));
  }
  async render() {
    const e = this.code,
      t = this.language,
      n = await SCi(this.languageService, e, t),
      i = this._notebookEditor.getBaseCellEditorOptions(t).value,
      r = "--notebook-editor-font-family",
      s = "--notebook-editor-font-size",
      o = "--notebook-editor-font-weight",
      c = this._notebookEditor.codeEditors.map(E => E[1]).find(E => E)?.getOptions().get(151),
      l = `font-family: var(${r});font-weight: var(${o});font-size: var(${s});` + i.lineHeight ? `line-height: ${i.lineHeight}px;` : "" + c?.contentLeft ? `margin-left: ${c}px;` : "white-space: pre;",
      u = this.container;
    if (u.classList.add("code-cell-row"), this._toolbarOptions) {
      const E = document.createElement("div");
      E.className = this._toolbarOptions?.className, u.appendChild(E);
      const A = this._register(this.instantiationService.createChild(new wy([Tn, this._notebookEditor.scopedContextKeyService]))).createInstance(UV, E, this._toolbarOptions.menuId, {
        telemetrySource: this._toolbarOptions.telemetrySource,
        hiddenItemStrategy: -1,
        toolbarOptions: {
          primaryGroup: () => !0
        },
        menuOptions: {
          renderShortTitle: !0,
          arg: this._toolbarOptions.argFactory(this._originalIndex)
        }
      });
      this._store.add(A), E.style.position = "absolute", E.style.right = "40px", E.style.zIndex = "10", E.classList.add("hover");
    }
    const h = Ze(u, ze(".cell-inner-container"));
    h.style.position = "relative";
    const p = Ze(h, ze(".cell-focus-indicator.cell-focus-indicator-side.cell-focus-indicator-left")),
      g = Ze(h, ze(".cell.code"));
    Ze(p, ze("div.execution-count-label"));
    const f = Ze(g, ze(".cell-editor-part"));
    let v = Ze(f, ze(".cell-editor-container"));
    return v = Ze(v, ze(".code", {
      style: l
    })), i.fontFamily && v.style.setProperty(r, i.fontFamily), i.fontSize && v.style.setProperty(s, `${i.fontSize}px`), i.fontWeight && v.style.setProperty(o, i.fontWeight), v.innerHTML = gek?.createHTML(n) || n, ry(e).length * (i.lineHeight || fQS) + 12 + 12 + 16 + 16;
  }
};
Uka = re([C(6, gc), C(7, wt)], Uka), I(), we(), Kg();
var fek = class extends Ee {
  constructor(e) {
    super(), this.notebookEditor = e, this.decorators = this._register(new We());
  }
  apply(e) {
    const t = this.notebookEditor.textModel;
    if (!t) return;
    const n = e.filter(r => r.type === "insert").map(r => t.cells[r.modifiedCellIndex]),
      i = this.notebookEditor.deltaCellDecorations([], n.map(r => ({
        handle: r.handle,
        options: {
          className: "nb-insertHighlight",
          outputClassName: "nb-insertHighlight",
          overviewRuler: {
            color: Avr,
            modelRanges: [],
            includeOutput: !0,
            position: W8.Full
          }
        }
      })));
    this.clear(), this.decorators.add(en(() => {
      this.notebookEditor.isDisposed || this.notebookEditor.deltaCellDecorations(i, []);
    }));
  }
  clear() {
    this.decorators.clear();
  }
};
Mn(), I(), we(), zw(), Fo(), nt(), jl();
var vek = vn("INotebookOriginalModelReferenceFactory"),
  $ka = class extends K5e {
    constructor(e, t) {
      super(), this.notebookService = e, this.modelService = t, this.modelsToDispose = new Set();
    }
    async createReferencedObject(e, t, n) {
      this.modelsToDispose.delete(e);
      const i = t.originalURI,
        r = this.notebookService.getNotebookTextModel(i);
      if (r) return r;
      const s = await this.modelService.createModelReference(i),
        o = Ai.fromString(s.object.textEditorModel.getValue()),
        a = nMe(o);
      return s.dispose(), this.notebookService.createNotebookTextModel(n, i, a);
    }
    destroyReferencedObject(e, t) {
      this.modelsToDispose.add(e), (async () => {
        try {
          const n = await t;
          if (!this.modelsToDispose.has(e)) return;
          n.dispose();
        } catch {} finally {
          this.modelsToDispose.delete(e);
        }
      })();
    }
  };
$ka = re([C(0, P_), C(1, wc)], $ka);
var Hka = class {
  constructor(e) {
    this.instantiationService = e, this._resourceModelCollection = void 0, this._asyncModelCollection = void 0;
  }
  get resourceModelCollection() {
    return this._resourceModelCollection || (this._resourceModelCollection = this.instantiationService.createInstance($ka)), this._resourceModelCollection;
  }
  get asyncModelCollection() {
    return this._asyncModelCollection || (this._asyncModelCollection = new its(this.resourceModelCollection)), this._asyncModelCollection;
  }
  async getOrCreate(e, t) {
    const n = e.originalURI.toString();
    return this.asyncModelCollection.acquire(n, e, t);
  }
};
Hka = re([C(0, wt)], Hka);
var Xnn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.notebookEditor = e, this.notebookEditorWorkerService = t, this.instantiationService = n, this.logService = i, this.cellDecorators = new Map(), this.listeners = this._register(new We()), this.logService.debug("inlineDiff", "Watching for previous model"), this._register(Kc(r => {
      this.previous = this.notebookEditor.notebookOptions.previousModelToCompare.read(r), this.previous && (this.logService.debug("inlineDiff", "Previous model set"), this.notebookEditor.hasModel() ? this.initialize() : (this.logService.debug("inlineDiff", "Waiting for model to attach"), this.listeners.add(It.once(this.notebookEditor.onDidAttachViewModel)(() => this.initialize()))));
    }));
  }
  clear() {
    this.listeners.clear(), this.cellDecorators.forEach((e, t) => {
      e.dispose(), this.cellDecorators.delete(t);
    }), this.insertedCellDecorator?.dispose(), this.deletedCellDecorator?.dispose(), this.cachedNotebookDiff = void 0, this.logService.debug("inlineDiff", "Cleared decorations and listeners");
  }
  dispose() {
    this.logService.debug("inlineDiff", "Disposing"), this.clear(), super.dispose();
  }
  initialize() {
    if (this.clear(), !this.previous) return;
    this.insertedCellDecorator = this.instantiationService.createInstance(fek, this.notebookEditor), this.deletedCellDecorator = this.instantiationService.createInstance(Bka, this.notebookEditor, void 0), this._update();
    const e = It.debounce(this.notebookEditor.onDidChangeVisibleRanges, t => t, 100, void 0, void 0, void 0, this._store);
    if (this.listeners.add(e(() => this._update())), this.listeners.add(this.notebookEditor.onDidChangeModel(() => this._update())), this.notebookEditor.textModel) {
      const t = It.debounce(this.notebookEditor.textModel.onDidChangeContent, (i, r) => r, 100, void 0, void 0, void 0, this._store),
        n = It.debounce(this.previous.onDidChangeContent, (i, r) => r, 100, void 0, void 0, void 0, this._store);
      this.listeners.add(t(() => this._update())), this.listeners.add(n(() => this._update()));
    }
    this.logService.debug("inlineDiff", "Initialized");
  }
  async _update() {
    const e = this.notebookEditor.getViewModel()?.notebookDocument;
    if (!this.previous || !e) {
      this.logService.debug("inlineDiff", "Update skipped - no original or current document");
      return;
    }
    if (!this.cachedNotebookDiff || this.cachedNotebookDiff.originalVersion !== this.previous.versionId || this.cachedNotebookDiff.version !== e.versionId) {
      let t = {
        cellDiffInfo: []
      };
      try {
        const n = await this.notebookEditorWorkerService.computeDiff(this.previous.uri, e.uri);
        t = SEm(this.previous, e, n);
      } catch (n) {
        this.logService.error("inlineDiff", `Error computing diff:
` + n);
        return;
      }
      this.cachedNotebookDiff = {
        cellDiffInfo: t.cellDiffInfo,
        originalVersion: this.previous.versionId,
        version: e.versionId
      }, this.insertedCellDecorator?.apply(t.cellDiffInfo), this.deletedCellDecorator?.apply(t.cellDiffInfo, this.previous);
    }
    await this.updateCells(this.previous, e, this.cachedNotebookDiff.cellDiffInfo);
  }
  async updateCells(e, t, n) {
    const i = new Set();
    n.forEach(r => {
      if (r.type === "modified") {
        const s = t.cells[r.modifiedCellIndex],
          o = e.cells[r.originalCellIndex],
          a = this.notebookEditor.codeEditors.find(([c]) => c.handle === s.handle)?.[1];
        if (a) {
          const c = this.cellDecorators.get(s);
          if (c?.modifiedCell !== s || c?.originalCell !== o) {
            c?.dispose();
            const l = this.instantiationService.createInstance(Fka, this.notebookEditor, s, o, a);
            this.cellDecorators.set(s, l), i.add(l), l.add(a.onDidDispose(() => {
              l.dispose(), this.cellDecorators.get(s) === l && this.cellDecorators.delete(s);
            }));
          } else c && i.add(c);
        }
      }
    }), this.cellDecorators.forEach((r, s) => {
      i.has(r) || (r.dispose(), this.cellDecorators.delete(s));
    });
  }
};
Xnn.ID = "workbench.notebook.inlineDiffDecoration", Xnn = re([C(1, VTr), C(2, wt), C(3, kWe)], Xnn), Tj(Xnn.ID, Xnn), un(vek, Hka, 2), un(TEm, Oka, 2);
var Wka = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.rootElement = e, this.groupId = t, this.window = n, this.options = i, this.dimension = r, this.instantiationService = s, this.widgetService = o, this.widget = {
      value: void 0
    };
  }
  get editorWidget() {
    return this.widget.value;
  }
  async show(e, t, n, i) {
    this.widget.value || this.createNotebookWidget(e, this.groupId, this.rootElement), this.dimension && this.widget.value?.layout(this.dimension, this.rootElement, this.position), t && (await this.widget.value?.setOptions({
      ...i
    }), this.widget.value?.notebookOptions.previousModelToCompare.set(n, void 0), await this.widget.value.setModel(t, i?.viewState));
  }
  hide() {
    this.widget.value && (this.widget.value.notebookOptions.previousModelToCompare.set(void 0, void 0), this.widget.value.onWillHide());
  }
  setLayout(e, t) {
    this.dimension = e, this.position = t;
  }
  createNotebookWidget(e, t, n) {
    const i = Nnn.getSomeEditorContributions([Xnn.ID]),
      r = {
        notebookToolbar: Le.NotebookToolbar,
        cellTitleToolbar: Le.NotebookCellTitle,
        cellDeleteToolbar: Le.NotebookCellDelete,
        cellInsertToolbar: Le.NotebookCellBetween,
        cellTopInsertToolbar: Le.NotebookCellListTop,
        cellExecuteToolbar: Le.NotebookCellExecute,
        cellExecutePrimary: void 0
      },
      s = ["editor.contrib.review", "editor.contrib.floatingClickMenu", "editor.contrib.dirtydiff", "editor.contrib.testingOutputPeek", "editor.contrib.testingDecorations", "store.contrib.stickyScrollController", "editor.contrib.findController", "editor.contrib.emptyTextEditorHint"],
      o = YC.getEditorContributions().filter(a => s.indexOf(a.id) === -1);
    this.widget = this.instantiationService.invokeFunction(this.widgetService.retrieveWidget, t, e, {
      contributions: i,
      menuIds: r,
      cellEditorContributions: o,
      options: this.options
    }, this.dimension, this.window), this.rootElement && this.widget.value.getDomNode() && (this.rootElement.setAttribute("aria-flowto", this.widget.value.getDomNode().id || ""), V_n(this.widget.value.getDomNode(), this.rootElement));
  }
  dispose() {
    super.dispose(), this.widget.value && this.widget.value.dispose();
  }
};
Wka = re([C(5, wt), C(6, LH)], Wka), Ya();
var _ek = ze,
  bek = class ktg {
    constructor(t) {
      this.selections = t;
    }
    compare(t) {
      if (!(t instanceof ktg) || this.selections.length !== t.selections.length) return 3;
      for (let n = 0; n < this.selections.length; n++) if (this.selections[n] !== t.selections[n]) return 3;
      return 1;
    }
    restore(t) {
      const n = {
        cellSelections: bUn(this.selections)
      };
      return Object.assign(n, t), n;
    }
  },
  VGe = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(VGe.ID, e, n, o), this.instantiationService = t, this.contextKeyService = i, this.notebookEditorWorkerService = r, this.configurationService = s, this.notebookService = a, this.editorService = c, this.creationOptions = Tka(), this._dimension = void 0, this._modifiedWebview = null, this._originalWebview = null, this._webviewTransparentCover = null, this._inlineView = !1, this._onMouseUp = this._register(new be()), this.onMouseUp = this._onMouseUp.event, this._onDidScroll = this._register(new be()), this.onDidScroll = this._onDidScroll.event, this.onDidChangeScroll = this._onDidScroll.event, this._model = null, this._modifiedResourceDisposableStore = this._register(new We()), this._insetModifyQueueByOutputId = new rMe(), this._onDidDynamicOutputRendered = this._register(new be()), this.onDidDynamicOutputRendered = this._onDidDynamicOutputRendered.event, this._localStore = this._register(new We()), this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._isDisposed = !1, this._currentChangedIndex = Qo(this, -1), this.currentChangedIndex = this._currentChangedIndex, this.pendingLayouts = new WeakMap(), this.diffEditorCalcuator = this.instantiationService.createInstance(qTr, this.fontInfo.lineHeight), this._notebookOptions = t.createInstance(qRt, this.window, !1, void 0), this._register(this._notebookOptions), this._revealFirst = !0;
    }
    get textModel() {
      return this._model?.modified.notebook;
    }
    get inlineNotebookEditor() {
      if (this._inlineView) return this.inlineDiffWidget?.editorWidget;
    }
    get notebookOptions() {
      return this._notebookOptions;
    }
    get isDisposed() {
      return this._isDisposed;
    }
    get fontInfo() {
      return this._fontInfo || (this._fontInfo = this.createFontInfo()), this._fontInfo;
    }
    createFontInfo() {
      const e = this.configurationService.getValue("editor");
      return hve.readFontInfo(this.window, Tue.createFromRawSettings(e, M5.getInstance(this.window).value));
    }
    isOverviewRulerEnabled() {
      return this.configurationService.getValue(Kr.diffOverviewRuler) ?? !1;
    }
    getSelection() {
      const e = this._list.getFocus();
      return new bek(e);
    }
    toggleNotebookCellSelection(e) {}
    updatePerformanceMetadata(e, t, n, i) {}
    async focusNotebookCell(e, t) {}
    async focusNextNotebookCell(e, t) {}
    didFocusOutputInputChange(e) {}
    getScrollTop() {
      return this._list?.scrollTop ?? 0;
    }
    getScrollHeight() {
      return this._list?.scrollHeight ?? 0;
    }
    getScrollPosition() {
      return {
        scrollTop: this.getScrollTop(),
        scrollLeft: this._list?.scrollLeft ?? 0
      };
    }
    setScrollPosition(e) {
      this._list && (this._list.scrollTop = e.scrollTop, e.scrollLeft !== void 0 && (this._list.scrollLeft = e.scrollLeft));
    }
    delegateVerticalScrollbarPointerDown(e) {
      this._list?.delegateVerticalScrollbarPointerDown(e);
    }
    updateOutputHeight(e, t, n, i) {
      const r = e.diffElement,
        s = this.getCellByInfo(e),
        o = s.outputsViewModels.indexOf(t);
      if (r instanceof dxe) {
        const a = vm.parse(e.cellUri);
        if (!a) return;
        r.updateOutputHeight(a.notebook.toString() === this._model?.original.resource.toString() ? C0.Original : C0.Modified, o, n);
      } else r.updateOutputHeight(r.type === "insert" ? C0.Modified : C0.Original, o, n);
      i && this._onDidDynamicOutputRendered.fire({
        cell: s,
        output: t
      });
    }
    setMarkupCellEditState(e, t) {}
    didStartDragMarkupCell(e, t) {}
    didDragMarkupCell(e, t) {}
    didEndDragMarkupCell(e) {}
    didDropMarkupCell(e) {}
    didResizeOutput(e) {}
    async toggleInlineView() {
      this._layoutCancellationTokenSource?.dispose(), this._inlineView = !this._inlineView, this._lastLayoutProperties && (this._inlineView ? (this.layout(this._lastLayoutProperties?.dimension, this._lastLayoutProperties?.position), this.inlineDiffWidget?.show(this.input, this._model?.modified.notebook, this._model?.original.notebook, this._options)) : (this.layout(this._lastLayoutProperties?.dimension, this._lastLayoutProperties?.position), this.inlineDiffWidget?.hide()), this._layoutCancellationTokenSource = new So(), this.updateLayout(this._layoutCancellationTokenSource.token));
    }
    createEditor(e) {
      this._rootElement = Ze(e, ze(".notebook-text-diff-editor")), this._overflowContainer = document.createElement("div"), this._overflowContainer.classList.add("notebook-overflow-widget-container", "monaco-editor"), Ze(e, this._overflowContainer);
      const t = [this.instantiationService.createInstance(qnn, this), this.instantiationService.createInstance(znn, this), this.instantiationService.createInstance(jnn, this), this.instantiationService.createInstance(Vnn, this)];
      this._listViewContainer = Ze(this._rootElement, ze(".notebook-diff-list-view")), this._list = this.instantiationService.createInstance(Dka, "NotebookTextDiff", this._listViewContainer, this.instantiationService.createInstance(Mka, this.window), t, this.contextKeyService, {
        setRowLineHeight: !1,
        setRowHeight: !1,
        supportDynamicHeights: !0,
        horizontalScrolling: !1,
        keyboardSupport: !1,
        mouseSupport: !0,
        multipleSelectionSupport: !1,
        typeNavigationEnabled: !0,
        paddingBottom: 0,
        styleController: n => this._list,
        overrideStyles: {
          listBackground: Fh,
          listActiveSelectionBackground: Fh,
          listActiveSelectionForeground: pd,
          listFocusAndSelectionBackground: Fh,
          listFocusAndSelectionForeground: pd,
          listFocusBackground: Fh,
          listFocusForeground: pd,
          listHoverForeground: pd,
          listHoverBackground: Fh,
          listHoverOutline: cN,
          listFocusOutline: cN,
          listInactiveSelectionBackground: Fh,
          listInactiveSelectionForeground: pd,
          listInactiveFocusBackground: Fh,
          listInactiveFocusOutline: Fh
        },
        accessibilityProvider: {
          getAriaLabel() {
            return null;
          },
          getWidgetAriaLabel() {
            return k(8136, null);
          }
        }
      }), this.inlineDiffWidget = this._register(this.instantiationService.createInstance(Wka, this._rootElement, this.group.id, this.window, this.notebookOptions, this._dimension)), this._register(this._list), this._register(this._list.onMouseUp(n => {
        n.element && (typeof n.index == "number" && this._list.setFocus([n.index]), this._onMouseUp.fire({
          event: n.browserEvent,
          target: n.element
        }));
      })), this._register(this._list.onDidScroll(() => {
        this._onDidScroll.fire();
      })), this._register(this._list.onDidChangeFocus(() => this._onDidChangeSelection.fire({
        reason: 2
      }))), this._overviewRulerContainer = document.createElement("div"), this._overviewRulerContainer.classList.add("notebook-overview-ruler-container"), this._rootElement.appendChild(this._overviewRulerContainer), this._registerOverviewRuler(), this._webviewTransparentCover = Ze(this._list.rowsContainer, _ek(".webview-cover")), this._webviewTransparentCover.style.display = "none", this._register(S9e(this._overflowContainer, n => {
        n.target.classList.contains("slider") && this._webviewTransparentCover && (this._webviewTransparentCover.style.display = "block");
      })), this._register(_rs(this._overflowContainer, () => {
        this._webviewTransparentCover && (this._webviewTransparentCover.style.display = "none");
      })), this._register(this._list.onDidScroll(n => {
        this._webviewTransparentCover.style.top = `${n.scrollTop}px`;
      }));
    }
    _registerOverviewRuler() {
      this._overviewRuler = this._register(this.instantiationService.createInstance(Pka, this, VGe.ENTIRE_DIFF_OVERVIEW_WIDTH, this._overviewRulerContainer));
    }
    _updateOutputsOffsetsInWebview(e, t, n, i, r) {
      if (n.element.style.height = `${t}px`, n.insetMapping) {
        const s = [],
          o = [];
        n.insetMapping.forEach((a, c) => {
          const l = i(a.cellInfo.diffElement);
          if (!(!l || this._list.indexOf(a.cellInfo.diffElement) === void 0)) if (l.outputsViewModels.indexOf(c) < 0) o.push(c);else {
            const h = this._list.getCellViewScrollTop(a.cellInfo.diffElement),
              p = l.outputsViewModels.indexOf(c),
              g = a.cellInfo.diffElement.getOutputOffsetInCell(r, p);
            s.push({
              cell: l,
              output: c,
              cellTop: h,
              outputOffset: g,
              forceDisplay: !1
            });
          }
        }), n.removeInsets(o), s.length && n.updateScrollTops(s, []);
      }
    }
    async setInput(e, t, n, i) {
      this.inlineDiffWidget?.hide(), await super.setInput(e, t, n, i);
      const r = await e.resolve();
      this._model !== r && (this._detachModel(), this._attachModel(r)), this._model = r, this._model !== null && (this._inlineView ? (this._listViewContainer.style.display = "none", this.inlineDiffWidget?.show(e, r.modified.notebook, r.original.notebook, t)) : (this._listViewContainer.style.display = "block", this.inlineDiffWidget?.hide()), this._revealFirst = !0, this._modifiedResourceDisposableStore.clear(), this._layoutCancellationTokenSource = new So(), this._modifiedResourceDisposableStore.add(It.any(this._model.original.notebook.onDidChangeContent, this._model.modified.notebook.onDidChangeContent)(s => {
        this._model !== null && this.editorService.activeEditor !== e && (this._layoutCancellationTokenSource?.dispose(), this._layoutCancellationTokenSource = new So(), this.updateLayout(this._layoutCancellationTokenSource.token));
      })), await this._createOriginalWebview(zn(), this._model.original.viewType, this._model.original.resource), this._originalWebview && this._modifiedResourceDisposableStore.add(this._originalWebview), await this._createModifiedWebview(zn(), this._model.modified.viewType, this._model.modified.resource), this._modifiedWebview && this._modifiedResourceDisposableStore.add(this._modifiedWebview), await this.updateLayout(this._layoutCancellationTokenSource.token, t?.cellSelections ? cne(t.cellSelections) : void 0));
    }
    setVisible(e) {
      super.setVisible(e), e || this.inlineDiffWidget?.hide();
    }
    _detachModel() {
      this._localStore.clear(), this._originalWebview?.dispose(), this._originalWebview?.element.remove(), this._originalWebview = null, this._modifiedWebview?.dispose(), this._modifiedWebview?.element.remove(), this._modifiedWebview = null, this.notebookDiffViewModel?.dispose(), this.notebookDiffViewModel = void 0, this._modifiedResourceDisposableStore.clear(), this._list.clear();
    }
    _attachModel(e) {
      this._model = e, this._eventDispatcher = new bTm();
      const t = () => {
        E_(this.window, () => {
          this._isDisposed || (this._modifiedWebview && this._updateOutputsOffsetsInWebview(this._list.scrollTop, this._list.scrollHeight, this._modifiedWebview, i => i.modified, C0.Modified), this._originalWebview && this._updateOutputsOffsetsInWebview(this._list.scrollTop, this._list.scrollHeight, this._originalWebview, i => i.original, C0.Original));
        });
      };
      this._localStore.add(this._list.onDidChangeContentHeight(() => {
        t();
      })), this._localStore.add(this._list.onDidChangeFocus(i => {
        if (i.indexes.length && this.notebookDiffViewModel && i.indexes[0] < this.notebookDiffViewModel.items.length) {
          const r = this.notebookDiffViewModel.items[i.indexes[0]],
            s = this.notebookDiffViewModel.items.filter(o => o.type !== "unchanged" && o.type !== "unchangedMetadata" && o.type !== "placeholder");
          if (r && r?.type !== "placeholder" && r?.type !== "unchanged" && r?.type !== "unchangedMetadata") return this._currentChangedIndex.set(s.indexOf(r), void 0);
        }
        return this._currentChangedIndex.set(-1, void 0);
      })), this._localStore.add(this._eventDispatcher.onDidChangeCellLayout(() => {
        t();
      }));
      const n = this.notebookDiffViewModel = this._register(new CEm(this._model, this.notebookEditorWorkerService, this.configurationService, this._eventDispatcher, this.notebookService, this.diffEditorCalcuator, this.fontInfo, void 0));
      this._localStore.add(this.notebookDiffViewModel.onDidChangeItems(i => {
        this._originalWebview?.removeInsets([...this._originalWebview?.insetMapping.keys()]), this._modifiedWebview?.removeInsets([...this._modifiedWebview?.insetMapping.keys()]), this._revealFirst && typeof i.firstChangeIndex == "number" && i.firstChangeIndex > -1 && i.firstChangeIndex < this._list.length && (this._revealFirst = !1, this._list.setFocus([i.firstChangeIndex]), this._list.reveal(i.firstChangeIndex, .3)), this._list.splice(i.start, i.deleteCount, i.elements), this.isOverviewRulerEnabled() && this._overviewRuler.updateViewModels(n.items, this._eventDispatcher);
      }));
    }
    async _createModifiedWebview(e, t, n) {
      this._modifiedWebview?.dispose(), this._modifiedWebview = this.instantiationService.createInstance(Fnn, this, e, t, n, {
        ...this._notebookOptions.computeDiffWebviewOptions(),
        fontFamily: this._generateFontFamily()
      }, void 0), this._list.rowsContainer.insertAdjacentElement("afterbegin", this._modifiedWebview.element), this._modifiedWebview.createWebview(this.window), this._modifiedWebview.element.style.width = "calc(50% - 16px)", this._modifiedWebview.element.style.left = "calc(50%)";
    }
    _generateFontFamily() {
      return this.fontInfo.fontFamily ?? '"SF Mono", Monaco, Menlo, Consolas, "Ubuntu Mono", "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace';
    }
    async _createOriginalWebview(e, t, n) {
      this._originalWebview?.dispose(), this._originalWebview = this.instantiationService.createInstance(Fnn, this, e, t, n, {
        ...this._notebookOptions.computeDiffWebviewOptions(),
        fontFamily: this._generateFontFamily()
      }, void 0), this._list.rowsContainer.insertAdjacentElement("afterbegin", this._originalWebview.element), this._originalWebview.createWebview(this.window), this._originalWebview.element.style.width = "calc(50% - 16px)", this._originalWebview.element.style.left = "16px";
    }
    setOptions(e) {
      const t = e?.cellSelections ? cne(e.cellSelections) : void 0;
      t && this._list.setFocus(t);
    }
    async updateLayout(e, t) {
      !this._model || !this.notebookDiffViewModel || (await this.notebookDiffViewModel.computeDiff(e), !e.isCancellationRequested && t && this._list.setFocus(t));
    }
    scheduleOutputHeightAck(e, t, n) {
      const i = e.diffElement;
      let r = C0.Original;
      if (i instanceof dxe) {
        const o = vm.parse(e.cellUri);
        if (!o) return;
        r = o.notebook.toString() === this._model?.original.resource.toString() ? C0.Original : C0.Modified;
      } else r = i.type === "insert" ? C0.Modified : C0.Original;
      const s = r === C0.Modified ? this._modifiedWebview : this._originalWebview;
      E_(this.window, () => {
        s?.ackHeight([{
          cellId: e.cellId,
          outputId: t,
          height: n
        }]);
      }, 10);
    }
    layoutNotebookCell(e, t) {
      const n = (o, a) => {
        this._list.updateElementHeight2(o, a);
      };
      let i = this.pendingLayouts.get(e);
      i && this._localStore.delete(i);
      let r;
      const s = E_(this.window, () => {
        this.pendingLayouts.delete(e), n(e, t), r();
      });
      return i = en(() => {
        s.dispose(), r();
      }), this._localStore.add(i), this.pendingLayouts.set(e, i), new Promise(o => {
        r = o;
      });
    }
    setScrollTop(e) {
      this._list.scrollTop = e;
    }
    triggerScroll(e) {
      this._list.triggerScrollFromMouseWheelEvent(e);
    }
    firstChange() {
      if (!this.notebookDiffViewModel) return;
      const t = this.notebookDiffViewModel.items.findIndex(n => n.type !== "unchanged" && n.type !== "unchangedMetadata" && n.type !== "placeholder");
      t >= 0 && (this._list.setFocus([t]), this._list.reveal(t));
    }
    lastChange() {
      if (!this.notebookDiffViewModel) return;
      const e = this.notebookDiffViewModel.items,
        t = pFt(e, n => n.type !== "unchanged" && n.type !== "unchangedMetadata" && n.type !== "placeholder");
      t >= 0 && (this._list.setFocus([t]), this._list.reveal(t));
    }
    previousChange() {
      if (!this.notebookDiffViewModel) return;
      let e = this._list.getFocus()[0];
      (isNaN(e) || e < 0) && (e = 0);
      let t = e - 1;
      const n = this.notebookDiffViewModel.items;
      for (; t >= 0;) {
        const i = n[t];
        if (i.type !== "unchanged" && i.type !== "unchangedMetadata" && i.type !== "placeholder") break;
        t--;
      }
      if (t >= 0) this._list.setFocus([t]), this._list.reveal(t);else {
        const i = pFt(n, r => r.type !== "unchanged" && r.type !== "unchangedMetadata" && r.type !== "placeholder");
        i >= 0 && (this._list.setFocus([i]), this._list.reveal(i));
      }
    }
    nextChange() {
      if (!this.notebookDiffViewModel) return;
      let e = this._list.getFocus()[0];
      (isNaN(e) || e < 0) && (e = 0);
      let t = e + 1;
      const n = this.notebookDiffViewModel.items;
      for (; t < n.length;) {
        const i = n[t];
        if (i.type !== "unchanged" && i.type !== "unchangedMetadata" && i.type !== "placeholder") break;
        t++;
      }
      if (t < n.length) this._list.setFocus([t]), this._list.reveal(t);else {
        const i = n.findIndex(r => r.type !== "unchanged" && r.type !== "unchangedMetadata" && r.type !== "placeholder");
        i >= 0 && (this._list.setFocus([i]), this._list.reveal(i));
      }
    }
    createOutput(e, t, n, i, r) {
      this._insetModifyQueueByOutputId.queue(n.source.model.outputId + (r === C0.Modified ? "-right" : "left"), async () => {
        const s = r === C0.Modified ? this._modifiedWebview : this._originalWebview;
        if (s) if (s.insetMapping.has(n.source)) {
          const o = this._list.getCellViewScrollTop(e),
            a = t.outputsViewModels.indexOf(n.source),
            c = e.getOutputOffsetInCell(r, a);
          s.updateScrollTops([{
            cell: t,
            output: n.source,
            cellTop: o,
            outputOffset: c,
            forceDisplay: !0
          }], []);
        } else {
          const o = this._list.getCellViewScrollTop(e);
          await s.createOutput({
            diffElement: e,
            cellHandle: t.handle,
            cellId: t.id,
            cellUri: t.uri
          }, n, o, i());
        }
      });
    }
    updateMarkupCellHeight() {}
    getCellByInfo(e) {
      return e.diffElement.getCellByUri(e.cellUri);
    }
    getCellById(e) {
      throw new Error("Not implemented");
    }
    removeInset(e, t, n, i) {
      this._insetModifyQueueByOutputId.queue(n.model.outputId + (i === C0.Modified ? "-right" : "left"), async () => {
        const r = i === C0.Modified ? this._modifiedWebview : this._originalWebview;
        r && r.insetMapping.has(n) && r.removeInsets([n]);
      });
    }
    showInset(e, t, n, i) {
      this._insetModifyQueueByOutputId.queue(n.model.outputId + (i === C0.Modified ? "-right" : "left"), async () => {
        const r = i === C0.Modified ? this._modifiedWebview : this._originalWebview;
        if (!r || !r.insetMapping.has(n)) return;
        const s = this._list.getCellViewScrollTop(e),
          o = t.outputsViewModels.indexOf(n),
          a = e.getOutputOffsetInCell(i, o);
        r.updateScrollTops([{
          cell: t,
          output: n,
          cellTop: s,
          outputOffset: a,
          forceDisplay: !0
        }], []);
      });
    }
    hideInset(e, t, n) {
      this._modifiedWebview?.hideInset(n), this._originalWebview?.hideInset(n);
    }
    getDomNode() {
      return this._rootElement;
    }
    getOverflowContainerDomNode() {
      return this._overflowContainer;
    }
    getControl() {
      return this;
    }
    clearInput() {
      this.inlineDiffWidget?.hide(), super.clearInput(), this._modifiedResourceDisposableStore.clear(), this._list?.splice(0, this._list?.length || 0), this._model = null, this.notebookDiffViewModel?.dispose(), this.notebookDiffViewModel = void 0;
    }
    deltaCellOutputContainerClassNames(e, t, n, i) {
      e === C0.Original ? this._originalWebview?.deltaCellOutputContainerClassNames(t, n, i) : this._modifiedWebview?.deltaCellOutputContainerClassNames(t, n, i);
    }
    getLayoutInfo() {
      if (!this._list) throw new Error("Editor is not initalized successfully");
      return {
        width: this._dimension.width,
        height: this._dimension.height,
        fontInfo: this.fontInfo,
        scrollHeight: this._list?.getScrollHeight() ?? 0,
        stickyHeight: 0
      };
    }
    layout(e, t) {
      this._rootElement.classList.toggle("mid-width", e.width < 1e3 && e.width >= 600), this._rootElement.classList.toggle("narrow-width", e.width < 600);
      const n = this.isOverviewRulerEnabled();
      this._dimension = e.with(e.width - (n ? VGe.ENTIRE_DIFF_OVERVIEW_WIDTH : 0)), this._listViewContainer.style.height = `${e.height}px`, this._listViewContainer.style.width = `${this._dimension.width}px`, this._inlineView ? (this._listViewContainer.style.display = "none", this.inlineDiffWidget?.setLayout(e, t)) : (this.inlineDiffWidget?.hide(), this._listViewContainer.style.display = "block", this._list?.layout(this._dimension.height, this._dimension.width), this._modifiedWebview && (this._modifiedWebview.element.style.width = "calc(50% - 16px)", this._modifiedWebview.element.style.left = "calc(50%)"), this._originalWebview && (this._originalWebview.element.style.width = "calc(50% - 16px)", this._originalWebview.element.style.left = "16px"), this._webviewTransparentCover && (this._webviewTransparentCover.style.height = `${this._dimension.height}px`, this._webviewTransparentCover.style.width = `${this._dimension.width}px`), n && this._overviewRuler.layout()), this._lastLayoutProperties = {
        dimension: e,
        position: t
      }, this._eventDispatcher?.emit([new hQS({
        width: !0,
        fontInfo: !0
      }, this.getLayoutInfo())]);
    }
    dispose() {
      this._isDisposed = !0, this._layoutCancellationTokenSource?.dispose(), this._detachModel(), super.dispose();
    }
  };
VGe.ENTIRE_DIFF_OVERVIEW_WIDTH = 30, VGe.ID = n9, VGe = re([C(1, wt), C(2, Gr), C(3, Tn), C(4, VTr), C(5, qt), C(6, _n), C(7, P_), C(8, hn)], VGe), nie(nK.Base, 10, "notebook-diff-view-viewport-slider"), yx((e, t) => {
  const n = e.getColor(aGc);
  t.addRule(`
	.notebook-text-diff-editor .diagonal-fill {
		background-image: linear-gradient(
			-45deg,
			${n} 12.5%,
			#0000 12.5%, #0000 50%,
			${n} 50%, ${n} 62.5%,
			#0000 62.5%, #0000 100%
		);
		background-size: 8px 8px;
	}
	`), t.addRule(`.notebook-text-diff-editor .cell-body { margin: ${uxe}px; }`), t.addRule(`.notebook-text-diff-editor .cell-placeholder-body { margin: ${uxe}px 0; }`);
}), I(), Vn(), us(), Lr(), nt(), dn(), Sn(), e0e(), yee(), we(), BA(), dd(), Mft(), zw(), I(), Ct(), a6e(), we(), Ya(), nt(), I(), ut(), oc();
var zxC = Nt("multiDiffEditor.headerBackground", {
    dark: "#262626",
    light: "tab.inactiveBackground",
    hcDark: "tab.inactiveBackground",
    hcLight: "tab.inactiveBackground"
  }, k(264, null)),
  KxC = Nt("multiDiffEditor.background", Fh, k(265, null)),
  YxC = Nt("multiDiffEditor.border", {
    dark: "sideBarSectionHeader.border",
    light: "#cccccc",
    hcDark: "sideBarSectionHeader.border",
    hcLight: "#cccccc"
  }, k(266, null));
I(), Jt(), Si(), we(), Ya(), mm(), ID(), ni(), dn(), nt(), XC(), Cc(), iG(), Sse(), unl();