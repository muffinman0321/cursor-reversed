var HTm = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this.viewType = e, this.model = t, this.id = n, this._viewContext = i, this._configurationService = r, this._modelService = s, this._undoRedoService = o, this._codeEditorService = a, this._onDidChangeEditorAttachState = this._register(new be()), this.onDidChangeEditorAttachState = this._onDidChangeEditorAttachState.event, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this._editState = X_.Preview, this._lineNumbers = "inherit", this._focusMode = Qw.Container, this._editorListeners = this._register(new We()), this._hasEditorListeners = !1, this._editorViewStates = null, this._editorTransientState = null, this._resolvedCellDecorations = new Map(), this._textModelRefChangeDisposable = this._register(new on()), this._cellDecorationsChanged = this._register(new be()), this.onCellDecorationsChanged = this._cellDecorationsChanged.event, this._resolvedDecorations = new Map(), this._lastDecorationId = 0, this._cellStatusBarItems = new Map(), this._onDidChangeCellStatusBarItems = this._register(new be()), this.onDidChangeCellStatusBarItems = this._onDidChangeCellStatusBarItems.event, this._lastStatusBarId = 0, this._dragging = !1, this._inputCollapsed = !1, this._outputCollapsed = !1, this._commentHeight = 0, this._isDisposed = !1, this._isReadonly = !1, this._editStateSource = "", this._register(t.onDidChangeMetadata(() => {
        this._onDidChangeState.fire({
          metadataChanged: !0
        });
      })), this._register(t.onDidChangeInternalMetadata(c => {
        this._onDidChangeState.fire({
          internalMetadataChanged: !0
        }), c.lastRunSuccessChanged && this.layoutChange({});
      })), this._register(this._configurationService.onDidChangeConfiguration(c => {
        c.affectsConfiguration("notebook.lineNumbers") && (this.lineNumbers = "inherit");
      })), this.model.collapseState?.inputCollapsed && (this._inputCollapsed = !0), this.model.collapseState?.outputCollapsed && (this._outputCollapsed = !0), this._commentOptions = this._configurationService.getValue("editor.comments", {
        overrideIdentifier: this.language
      }), this._register(this._configurationService.onDidChangeConfiguration(c => {
        c.affectsConfiguration("editor.comments") && (this._commentOptions = this._configurationService.getValue("editor.comments", {
          overrideIdentifier: this.language
        }));
      }));
    }
    get handle() {
      return this.model.handle;
    }
    get uri() {
      return this.model.uri;
    }
    get lineCount() {
      return this.model.textBuffer.getLineCount();
    }
    get metadata() {
      return this.model.metadata;
    }
    get internalMetadata() {
      return this.model.internalMetadata;
    }
    get language() {
      return this.model.language;
    }
    get mime() {
      if (typeof this.model.mime == "string") return this.model.mime;
      switch (this.language) {
        case "markdown":
          return ab.markdown;
        default:
          return ab.text;
      }
    }
    get lineNumbers() {
      return this._lineNumbers;
    }
    set lineNumbers(e) {
      e !== this._lineNumbers && (this._lineNumbers = e, this._onDidChangeState.fire({
        cellLineNumberChanged: !0
      }));
    }
    get commentOptions() {
      return this._commentOptions;
    }
    set commentOptions(e) {
      this._commentOptions = e;
    }
    get focusMode() {
      return this._focusMode;
    }
    set focusMode(e) {
      this._focusMode !== e && (this._focusMode = e, this._onDidChangeState.fire({
        focusModeChanged: !0
      }));
    }
    get editorAttached() {
      return !!this._textEditor;
    }
    get textModel() {
      return this.model.textModel;
    }
    hasModel() {
      return !!this.textModel;
    }
    get dragging() {
      return this._dragging;
    }
    set dragging(e) {
      this._dragging = e, this._onDidChangeState.fire({
        dragStateChanged: !0
      });
    }
    get isInputCollapsed() {
      return this._inputCollapsed;
    }
    set isInputCollapsed(e) {
      this._inputCollapsed = e, this._onDidChangeState.fire({
        inputCollapsedChanged: !0
      });
    }
    get isOutputCollapsed() {
      return this._outputCollapsed;
    }
    set isOutputCollapsed(e) {
      this._outputCollapsed = e, this._onDidChangeState.fire({
        outputCollapsedChanged: !0
      });
    }
    set commentHeight(e) {
      this._commentHeight !== e && (this._commentHeight = e, this.layoutChange({
        commentHeight: !0
      }, "BaseCellViewModel#commentHeight"));
    }
    updateOptions(e) {
      this._textEditor && typeof e.readonly == "boolean" && this._textEditor.updateOptions({
        readOnly: e.readonly
      }), typeof e.readonly == "boolean" && (this._isReadonly = e.readonly);
    }
    assertTextModelAttached() {
      return !!(this.textModel && this._textEditor && this._textEditor.getModel() === this.textModel);
    }
    attachTextEditor(e, t) {
      if (!e.hasModel()) throw new Error("Invalid editor: model is missing");
      if (this._textEditor === e) {
        if (this._isDisposed) return;
        this._hasEditorListeners || (this._editorListeners.add(this._textEditor.onDidChangeCursorSelection(() => {
          this._onDidChangeState.fire({
            selectionChanged: !0
          });
        })), this._hasEditorListeners = !0, this._onDidChangeState.fire({
          selectionChanged: !0
        }));
        return;
      }
      this._textEditor = e, this._isReadonly && e.updateOptions({
        readOnly: this._isReadonly
      }), this._editorViewStates ? this._restoreViewState(this._editorViewStates) : t && this._restoreViewState({
        contributionsState: {},
        cursorState: [],
        viewState: {
          scrollLeft: 0,
          firstPosition: {
            lineNumber: 1,
            column: 1
          },
          firstPositionDeltaTop: this._viewContext.notebookOptions.getLayoutConfiguration().editorTopPadding
        }
      }), this._editorTransientState && aFe(e.getModel(), this._editorTransientState, this._codeEditorService), !this._isDisposed && (e.changeDecorations(n => {
        this._resolvedDecorations.forEach((i, r) => {
          if (r.startsWith("_lazy_")) {
            const s = n.addDecoration(i.options.range, i.options.options);
            this._resolvedDecorations.get(r).id = s;
          } else {
            const s = n.addDecoration(i.options.range, i.options.options);
            this._resolvedDecorations.get(r).id = s;
          }
        });
      }), this._editorListeners.add(e.onDidChangeCursorSelection(() => {
        this._onDidChangeState.fire({
          selectionChanged: !0
        });
      })), this._hasEditorListeners = !0, this._onDidChangeState.fire({
        selectionChanged: !0
      }), this._onDidChangeEditorAttachState.fire());
    }
    detachTextEditor() {
      this.saveViewState(), this.saveTransientState(), this._textEditor?.changeDecorations(e => {
        this._resolvedDecorations.forEach(t => {
          const n = t.id;
          n && e.removeDecoration(n);
        });
      }), this._textEditor = void 0, this._editorListeners.clear(), this._hasEditorListeners = !1, this._onDidChangeEditorAttachState.fire(), this._textModelRef && (this._textModelRef.dispose(), this._textModelRef = void 0), this._textModelRefChangeDisposable.clear();
    }
    getText() {
      return this.model.getValue();
    }
    getAlternativeId() {
      return this.model.alternativeId;
    }
    getTextLength() {
      return this.model.getTextLength();
    }
    enableAutoLanguageDetection() {
      this.model.enableAutoLanguageDetection();
    }
    saveViewState() {
      this._textEditor && (this._editorViewStates = this._textEditor.saveViewState());
    }
    saveTransientState() {
      !this._textEditor || !this._textEditor.hasModel() || (this._editorTransientState = Tnn(this._textEditor.getModel(), this._codeEditorService));
    }
    saveEditorViewState() {
      return this._textEditor && (this._editorViewStates = this._textEditor.saveViewState()), this._editorViewStates;
    }
    restoreEditorViewState(e, t) {
      this._editorViewStates = e;
    }
    _restoreViewState(e) {
      e && this._textEditor?.restoreViewState(e);
    }
    addModelDecoration(e) {
      if (!this._textEditor) {
        const n = ++this._lastDecorationId,
          i = `_lazy_${this.id};${n}`;
        return this._resolvedDecorations.set(i, {
          options: e
        }), i;
      }
      let t;
      return this._textEditor.changeDecorations(n => {
        t = n.addDecoration(e.range, e.options), this._resolvedDecorations.set(t, {
          id: t,
          options: e
        });
      }), t;
    }
    removeModelDecoration(e) {
      const t = this._resolvedDecorations.get(e);
      this._textEditor && t && t.id !== void 0 && this._textEditor.changeDecorations(n => {
        n.removeDecoration(t.id);
      }), this._resolvedDecorations.delete(e);
    }
    deltaModelDecorations(e, t) {
      return e.forEach(i => {
        this.removeModelDecoration(i);
      }), t.map(i => this.addModelDecoration(i));
    }
    _removeCellDecoration(e) {
      const t = this._resolvedCellDecorations.get(e);
      if (this._resolvedCellDecorations.delete(e), t) {
        for (const n of this._resolvedCellDecorations.values()) t.className === n.className && (t.className = void 0), t.outputClassName === n.outputClassName && (t.outputClassName = void 0), t.gutterClassName === n.gutterClassName && (t.gutterClassName = void 0), t.topClassName === n.topClassName && (t.topClassName = void 0);
        this._cellDecorationsChanged.fire({
          added: [],
          removed: [t]
        });
      }
    }
    _addCellDecoration(e) {
      const t = ++this._lastDecorationId,
        n = `_cell_${this.id};${t}`;
      return this._resolvedCellDecorations.set(n, e), this._cellDecorationsChanged.fire({
        added: [e],
        removed: []
      }), n;
    }
    getCellDecorations() {
      return [...this._resolvedCellDecorations.values()];
    }
    getCellDecorationRange(e) {
      return this._textEditor ? this._textEditor.getModel()?.getDecorationRange(e) ?? null : null;
    }
    deltaCellDecorations(e, t) {
      return e.forEach(i => {
        this._removeCellDecoration(i);
      }), t.map(i => this._addCellDecoration(i));
    }
    deltaCellStatusBarItems(e, t) {
      e.forEach(i => {
        this._cellStatusBarItems.get(i) && this._cellStatusBarItems.delete(i);
      });
      const n = t.map(i => {
        const r = ++this._lastStatusBarId,
          s = `_cell_${this.id};${r}`;
        return this._cellStatusBarItems.set(s, i), s;
      });
      return this._onDidChangeCellStatusBarItems.fire(), n;
    }
    getCellStatusBarItems() {
      return Array.from(this._cellStatusBarItems.values());
    }
    revealRangeInCenter(e) {
      this._textEditor?.revealRangeInCenter(e, KT.Immediate);
    }
    setSelection(e) {
      this._textEditor?.setSelection(e);
    }
    setSelections(e) {
      e.length && (this._textEditor ? this._textEditor?.setSelections(e) : this._editorViewStates && (this._editorViewStates.cursorState = e.map(t => ({
        inSelectionMode: !t.isEmpty(),
        selectionStart: t.getStartPosition(),
        position: t.getEndPosition()
      }))));
    }
    getSelections() {
      return this._textEditor?.getSelections() ?? this._editorViewStates?.cursorState.map(e => new Ja(e.selectionStart.lineNumber, e.selectionStart.column, e.position.lineNumber, e.position.column)) ?? [];
    }
    getSelectionsStartPosition() {
      return this._textEditor ? this._textEditor.getSelections()?.map(t => t.getStartPosition()) : this._editorViewStates?.cursorState?.map(t => t.selectionStart);
    }
    getLineScrollTopOffset(e) {
      if (!this._textEditor) return 0;
      const t = this._viewContext.notebookOptions.computeEditorPadding(this.internalMetadata, this.uri);
      return this._textEditor.getTopForLineNumber(e) + t.top;
    }
    getPositionScrollTopOffset(e) {
      if (!this._textEditor) return 0;
      const t = e instanceof Ja ? e.getPosition() : e.getStartPosition(),
        n = this._viewContext.notebookOptions.computeEditorPadding(this.internalMetadata, this.uri);
      return this._textEditor.getTopForPosition(t.lineNumber, t.column) + n.top;
    }
    cursorAtLineBoundary() {
      if (!this._textEditor || !this.textModel || !this._textEditor.hasTextFocus()) return LEe.None;
      const e = this._textEditor.getSelection();
      if (!e || !e.isEmpty()) return LEe.None;
      const t = this.textModel.getLineLength(e.startLineNumber);
      if (t === 0) return LEe.Both;
      switch (e.startColumn) {
        case 1:
          return LEe.Start;
        case t + 1:
          return LEe.End;
        default:
          return LEe.None;
      }
    }
    cursorAtBoundary() {
      if (!this._textEditor || !this.textModel) return wye.None;
      const e = this._textEditor.getSelection();
      if (!e || !e.isEmpty()) return wye.None;
      const t = this._textEditor.getTopForPosition(1, 1),
        n = this._textEditor.getTopForPosition(this.textModel.getLineCount(), this.textModel.getLineLength(this.textModel.getLineCount())),
        i = this._textEditor.getTopForPosition(e.startLineNumber, e.startColumn);
      return i === n ? i === t ? wye.Both : wye.Bottom : i === t ? wye.Top : wye.None;
    }
    get editStateSource() {
      return this._editStateSource;
    }
    updateEditState(e, t) {
      this._editStateSource = t, e !== this._editState && (this._editState = e, this._onDidChangeState.fire({
        editStateChanged: !0
      }), this._editState === X_.Preview && (this.focusMode = Qw.Container));
    }
    getEditState() {
      return this._editState;
    }
    get textBuffer() {
      return this.model.textBuffer;
    }
    async resolveTextModel() {
      if (!this._textModelRef || !this.textModel) {
        if (this._textModelRef = await this._modelService.createModelReference(this.uri), this._isDisposed) return this.textModel;
        if (!this._textModelRef) throw new Error(`Cannot resolve text model for ${this.uri}`);
        this._textModelRefChangeDisposable.value = this.textModel.onDidChangeContent(() => this.onDidChangeTextModelContent());
      }
      return this.textModel;
    }
    cellStartFind(e, t) {
      let n = [];
      const i = this.textBuffer.getLineCount(),
        r = t.findScope?.selectedTextRanges ?? [new _t(1, 1, i, this.textBuffer.getLineLength(i) + 1)];
      if (this.assertTextModelAttached()) n = this.textModel.findMatches(e, r, t.regex || !1, t.caseSensitive || !1, t.wholeWord && t.wordSeparators || null, t.regex || !1);else {
        const o = new Sue(e, t.regex || !1, t.caseSensitive || !1, t.wholeWord && t.wordSeparators || null).parseSearchRequest();
        if (!o) return null;
        r.forEach(a => {
          n.push(...this.textBuffer.findMatchesLineByLine(new _t(a.startLineNumber, a.startColumn, a.endLineNumber, a.endColumn), o, t.regex || !1, 1e3));
        });
      }
      return n;
    }
    dispose() {
      this._isDisposed = !0, super.dispose(), this._undoRedoService.getUriComparisonKey(this.uri) === this.uri.toString() && this._undoRedoService.removeElements(this.uri), this._textModelRef?.dispose();
    }
    toJSON() {
      return {
        handle: this.handle
      };
    }
  },
  qSa = 500,
  OQ = class extends HTm {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(e, t, zn(), i, r, o, a, c), this.viewContext = i, this._notebookService = s, this.cellKind = eu.Code, this._onLayoutInfoRead = this._register(new be()), this.onLayoutInfoRead = this._onLayoutInfoRead.event, this._onDidStartExecution = this._register(new be()), this.onDidStartExecution = this._onDidStartExecution.event, this._onDidStopExecution = this._register(new be()), this.onDidStopExecution = this._onDidStopExecution.event, this._onDidChangeOutputs = this._register(new be()), this.onDidChangeOutputs = this._onDidChangeOutputs.event, this._onDidRemoveOutputs = this._register(new be()), this.onDidRemoveOutputs = this._onDidRemoveOutputs.event, this._outputCollection = [], this._outputsTop = null, this._pauseableEmitter = this._register(new _V()), this.onDidChangeLayout = this._pauseableEmitter.event, this._editorHeight = 0, this._hoveringOutput = !1, this._focusOnOutput = !1, this._focusInputInOutput = !1, this._outputMinHeight = 0, this.executionErrorDiagnostic = Qo("excecutionError", void 0), this._hasFindResult = this._register(new be()), this.hasFindResult = this._hasFindResult.event, this._outputViewModels = this.model.outputs.map(l => new _Tr(this, l, this._notebookService)), this._register(this.model.onDidChangeOutputs(l => {
        const u = [];
        let h = !1;
        for (let p = l.start; p < l.start + l.deleteCount; p++) this._outputCollection[p] !== void 0 && this._outputCollection[p] !== 0 && (h = !0);
        this._outputCollection.splice(l.start, l.deleteCount, ...l.newOutputs.map(() => 0)), u.push(...this._outputViewModels.splice(l.start, l.deleteCount, ...l.newOutputs.map(p => new _Tr(this, p, this._notebookService)))), this._outputsTop = null, this._onDidChangeOutputs.fire(l), this._onDidRemoveOutputs.fire(u), h && this.layoutChange({
          outputHeight: !0
        }, "CodeCellViewModel#model.onDidChangeOutputs"), this._outputCollection.length || this.executionErrorDiagnostic.set(void 0, void 0), Oo(u);
      })), this._outputCollection = new Array(this.model.outputs.length), this._layoutInfo = {
        fontInfo: n?.fontInfo || null,
        editorHeight: 0,
        editorWidth: n ? this.viewContext.notebookOptions.computeCodeCellEditorWidth(n.width) : 0,
        statusBarHeight: 0,
        commentOffset: 0,
        commentHeight: 0,
        outputContainerOffset: 0,
        outputTotalHeight: 0,
        outputShowMoreContainerHeight: 0,
        outputShowMoreContainerOffset: 0,
        totalHeight: this.computeTotalHeight(17, 0, 0),
        codeIndicatorHeight: 0,
        outputIndicatorHeight: 0,
        bottomToolbarOffset: 0,
        layoutState: yB.Uninitialized,
        estimatedHasHorizontalScrolling: !1
      };
    }
    set editorHeight(e) {
      this._editorHeight !== e && (this._editorHeight = e, this.layoutChange({
        editorHeight: !0
      }, "CodeCellViewModel#editorHeight"));
    }
    get editorHeight() {
      throw new Error("editorHeight is write-only");
    }
    get outputIsHovered() {
      return this._hoveringOutput;
    }
    set outputIsHovered(e) {
      this._hoveringOutput = e, this._onDidChangeState.fire({
        outputIsHoveredChanged: !0
      });
    }
    get outputIsFocused() {
      return this._focusOnOutput;
    }
    set outputIsFocused(e) {
      this._focusOnOutput = e, this._onDidChangeState.fire({
        outputIsFocusedChanged: !0
      });
    }
    get inputInOutputIsFocused() {
      return this._focusInputInOutput;
    }
    set inputInOutputIsFocused(e) {
      this._focusInputInOutput = e;
    }
    get outputMinHeight() {
      return this._outputMinHeight;
    }
    set outputMinHeight(e) {
      this._outputMinHeight = e;
    }
    get layoutInfo() {
      return this._layoutInfo;
    }
    get outputsViewModels() {
      return this._outputViewModels;
    }
    updateExecutionState(e) {
      e.changed ? (this.executionErrorDiagnostic.set(void 0, void 0), this._onDidStartExecution.fire(e)) : this._onDidStopExecution.fire(e);
    }
    updateOptions(e) {
      super.updateOptions(e), (e.cellStatusBarVisibility || e.insertToolbarPosition || e.cellToolbarLocation) && this.layoutChange({});
    }
    pauseLayout() {
      this._pauseableEmitter.pause();
    }
    resumeLayout() {
      this._pauseableEmitter.resume();
    }
    layoutChange(e, t) {
      this._ensureOutputsTop();
      const n = this.viewContext.notebookOptions.getLayoutConfiguration(),
        i = this.viewContext.notebookOptions.computeBottomToolbarDimensions(this.viewType),
        r = e.outputShowMoreContainerHeight ? e.outputShowMoreContainerHeight : this._layoutInfo.outputShowMoreContainerHeight,
        s = Math.max(this._outputMinHeight, this.isOutputCollapsed ? n.collapsedIndicatorHeight : this._outputsTop.getTotalSum()),
        o = e.commentHeight ? this._commentHeight : this._layoutInfo.commentHeight,
        a = this.layoutInfo;
      if (this.isInputCollapsed) {
        const c = n.collapsedIndicatorHeight,
          l = s + r,
          u = n.cellTopMargin + n.collapsedIndicatorHeight,
          h = n.cellTopMargin + n.collapsedIndicatorHeight + n.cellBottomMargin + i.bottomToolbarGap + o + s + r,
          p = h - i.bottomToolbarGap - i.bottomToolbarHeight / 2 - r,
          g = this.viewContext.notebookOptions.computeBottomToolbarOffset(h, this.viewType),
          f = e.outerWidth !== void 0 ? this.viewContext.notebookOptions.computeCodeCellEditorWidth(e.outerWidth) : this._layoutInfo?.editorWidth;
        this._layoutInfo = {
          fontInfo: e.font ?? this._layoutInfo.fontInfo ?? null,
          editorHeight: this._layoutInfo.editorHeight,
          editorWidth: f,
          statusBarHeight: 0,
          outputContainerOffset: u,
          outputTotalHeight: s,
          outputShowMoreContainerHeight: r,
          outputShowMoreContainerOffset: p,
          commentOffset: u + s,
          commentHeight: o,
          totalHeight: h,
          codeIndicatorHeight: c,
          outputIndicatorHeight: l,
          bottomToolbarOffset: g,
          layoutState: this._layoutInfo.layoutState,
          estimatedHasHorizontalScrolling: !1
        };
      } else {
        let c,
          l,
          u,
          h = !1;
        if (!e.editorHeight && this._layoutInfo.layoutState === yB.FromCache && !e.outputHeight) {
          const E = this.estimateEditorHeight(e.font?.lineHeight ?? this._layoutInfo.fontInfo?.lineHeight);
          l = E.editorHeight, h = E.hasHorizontalScrolling, u = this._layoutInfo.totalHeight, c = yB.FromCache;
        } else if (e.editorHeight || this._layoutInfo.layoutState === yB.Measured) l = this._editorHeight, u = this.computeTotalHeight(this._editorHeight, s, r), c = yB.Measured, h = this._layoutInfo.estimatedHasHorizontalScrolling;else {
          const E = this.estimateEditorHeight(e.font?.lineHeight ?? this._layoutInfo.fontInfo?.lineHeight);
          l = E.editorHeight, h = E.hasHorizontalScrolling, u = this.computeTotalHeight(l, s, r), c = yB.Estimated;
        }
        const p = this.viewContext.notebookOptions.computeEditorStatusbarHeight(this.internalMetadata, this.uri),
          g = l + p,
          f = s + r,
          v = n.editorToolbarHeight + n.cellTopMargin + l + p,
          b = u - i.bottomToolbarGap - i.bottomToolbarHeight / 2 - r,
          y = this.viewContext.notebookOptions.computeBottomToolbarOffset(u, this.viewType),
          w = e.outerWidth !== void 0 ? this.viewContext.notebookOptions.computeCodeCellEditorWidth(e.outerWidth) : this._layoutInfo?.editorWidth;
        this._layoutInfo = {
          fontInfo: e.font ?? this._layoutInfo.fontInfo ?? null,
          editorHeight: l,
          editorWidth: w,
          statusBarHeight: p,
          outputContainerOffset: v,
          outputTotalHeight: s,
          outputShowMoreContainerHeight: r,
          outputShowMoreContainerOffset: b,
          commentOffset: v + s,
          commentHeight: o,
          totalHeight: u,
          codeIndicatorHeight: g,
          outputIndicatorHeight: f,
          bottomToolbarOffset: y,
          layoutState: c,
          estimatedHasHorizontalScrolling: h
        };
      }
      this._fireOnDidChangeLayout({
        ...e,
        totalHeight: this.layoutInfo.totalHeight !== a.totalHeight,
        source: t
      });
    }
    _fireOnDidChangeLayout(e) {
      this._pauseableEmitter.fire(e);
    }
    restoreEditorViewState(e, t) {
      super.restoreEditorViewState(e), t !== void 0 && this._layoutInfo.layoutState !== yB.Measured && (this._layoutInfo = {
        ...this._layoutInfo,
        totalHeight: t,
        layoutState: yB.FromCache
      });
    }
    getDynamicHeight() {
      return this._onLayoutInfoRead.fire(), this._layoutInfo.totalHeight;
    }
    getHeight(e) {
      if (this._layoutInfo.layoutState === yB.Uninitialized) {
        const t = this.estimateEditorHeight(e);
        return this.computeTotalHeight(t.editorHeight, 0, 0);
      } else return this._layoutInfo.totalHeight;
    }
    estimateEditorHeight(e = 20) {
      let t = !1;
      const n = this.viewContext.getBaseCellEditorOptions(this.language);
      if (this.layoutInfo.fontInfo && n.value.wordWrap === "off") {
        for (let o = 0; o < this.lineCount; o++) if (this.textBuffer.getLineLastNonWhitespaceColumn(o + 1) * (this.layoutInfo.fontInfo.typicalHalfwidthCharacterWidth + this.layoutInfo.fontInfo.letterSpacing) > this.layoutInfo.editorWidth) {
          t = !0;
          break;
        }
      }
      const i = t ? 12 : 0,
        r = this.viewContext.notebookOptions.computeEditorPadding(this.internalMetadata, this.uri);
      return {
        editorHeight: this.lineCount * e + r.top + r.bottom + i,
        hasHorizontalScrolling: t
      };
    }
    computeTotalHeight(e, t, n) {
      const i = this.viewContext.notebookOptions.getLayoutConfiguration(),
        {
          bottomToolbarGap: r
        } = this.viewContext.notebookOptions.computeBottomToolbarDimensions(this.viewType);
      return i.editorToolbarHeight + i.cellTopMargin + e + this.viewContext.notebookOptions.computeEditorStatusbarHeight(this.internalMetadata, this.uri) + this._commentHeight + t + n + r + i.cellBottomMargin;
    }
    onDidChangeTextModelContent() {
      this.getEditState() !== X_.Editing && (this.updateEditState(X_.Editing, "onDidChangeTextModelContent"), this._onDidChangeState.fire({
        contentChanged: !0
      }));
    }
    onDeselect() {
      this.updateEditState(X_.Preview, "onDeselect");
    }
    updateOutputShowMoreContainerHeight(e) {
      this.layoutChange({
        outputShowMoreContainerHeight: e
      }, "CodeCellViewModel#updateOutputShowMoreContainerHeight");
    }
    updateOutputMinHeight(e) {
      this.outputMinHeight = e;
    }
    unlockOutputHeight() {
      this.outputMinHeight = 0, this.layoutChange({
        outputHeight: !0
      });
    }
    updateOutputHeight(e, t, n) {
      if (e >= this._outputCollection.length) throw new Error("Output index out of range!");
      this._ensureOutputsTop();
      try {
        e === 0 || t > 0 ? this._outputViewModels[e].setVisible(!0) : t === 0 && this._outputViewModels[e].setVisible(!1);
      } catch (i) {
        const r = `Failed to update output height for cell ${this.handle}, output ${e}. this.outputCollection.length: ${this._outputCollection.length}, this._outputViewModels.length: ${this._outputViewModels.length}`;
        throw new Error(`${r}.
 Error: ${i.message}`);
      }
      this._outputViewModels[e].visible.get() && t < 28 && (t = 28), this._outputCollection[e] = t, this._outputsTop.setValue(e, t) && this.layoutChange({
        outputHeight: !0
      }, n);
    }
    getOutputOffsetInContainer(e) {
      if (this._ensureOutputsTop(), e >= this._outputCollection.length) throw new Error("Output index out of range!");
      return this._outputsTop.getPrefixSum(e - 1);
    }
    getOutputOffset(e) {
      return this.layoutInfo.outputContainerOffset + this.getOutputOffsetInContainer(e);
    }
    spliceOutputHeights(e, t, n) {
      if (this._ensureOutputsTop(), this._outputsTop.removeValues(e, t), n.length) {
        const i = new Uint32Array(n.length);
        for (let r = 0; r < n.length; r++) i[r] = n[r];
        this._outputsTop.insertValues(e, i);
      }
      this.layoutChange({
        outputHeight: !0
      }, "CodeCellViewModel#spliceOutputs");
    }
    _ensureOutputsTop() {
      if (!this._outputsTop) {
        const e = new Uint32Array(this._outputCollection.length);
        for (let t = 0; t < this._outputCollection.length; t++) e[t] = this._outputCollection[t];
        this._outputsTop = new QBt(e);
      }
    }
    startFind(e, t) {
      const n = super.cellStartFind(e, t);
      return n === null ? null : {
        cell: this,
        contentMatches: n
      };
    }
    dispose() {
      super.dispose(), this._outputCollection = [], this._outputsTop = null, Oo(this._outputViewModels);
    }
  };
OQ = re([C(4, qt), C(5, P_), C(6, wc), C(7, qP), C(8, ic)], OQ), I(), Ct(), eo(), Sn(), Kg(), dd(), jl(), zP(), kd();
var FQ = class extends HTm {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, t, zn(), r, s, o, a, c), this.foldingDelegate = i, this.viewContext = r, this.cellKind = eu.Markup, this._previewHeight = 0, this._editorHeight = 0, this._statusBarHeight = 0, this._onDidChangeLayout = this._register(new be()), this.onDidChangeLayout = this._onDidChangeLayout.event, this._hoveringOutput = !1, this._focusOnOutput = !1, this._hoveringCell = !1, this.outputsViewModels = [], this._hasFindResult = this._register(new be()), this.hasFindResult = this._hasFindResult.event;
    const {
      bottomToolbarGap: l
    } = this.viewContext.notebookOptions.computeBottomToolbarDimensions(this.viewType);
    this._layoutInfo = {
      editorHeight: 0,
      previewHeight: 0,
      fontInfo: n?.fontInfo || null,
      editorWidth: n?.width ? this.viewContext.notebookOptions.computeMarkdownCellEditorWidth(n.width) : 0,
      commentOffset: 0,
      commentHeight: 0,
      bottomToolbarOffset: l,
      totalHeight: 100,
      layoutState: yB.Uninitialized,
      foldHintHeight: 0,
      statusBarHeight: 0
    }, this._register(this.onDidChangeState(u => {
      this.viewContext.eventDispatcher.emit([new tJS(u, this.model)]), u.foldingStateChanged && this._updateTotalHeight(this._computeTotalHeight(), rBo.Fold);
    }));
  }
  get renderedHtml() {
    return this._renderedHtml;
  }
  set renderedHtml(e) {
    this._renderedHtml !== e && (this._renderedHtml = e, this._onDidChangeState.fire({
      contentChanged: !0
    }));
  }
  get layoutInfo() {
    return this._layoutInfo;
  }
  set renderedMarkdownHeight(e) {
    this._previewHeight = e, this._updateTotalHeight(this._computeTotalHeight());
  }
  set editorHeight(e) {
    this._editorHeight = e, this._statusBarHeight = this.viewContext.notebookOptions.computeStatusBarHeight(), this._updateTotalHeight(this._computeTotalHeight());
  }
  get editorHeight() {
    throw new Error("MarkdownCellViewModel.editorHeight is write only");
  }
  get foldingState() {
    return this.foldingDelegate.getFoldingState(this.foldingDelegate.getCellIndex(this));
  }
  get outputIsHovered() {
    return this._hoveringOutput;
  }
  set outputIsHovered(e) {
    this._hoveringOutput = e;
  }
  get outputIsFocused() {
    return this._focusOnOutput;
  }
  set outputIsFocused(e) {
    this._focusOnOutput = e;
  }
  get inputInOutputIsFocused() {
    return !1;
  }
  set inputInOutputIsFocused(e) {}
  get cellIsHovered() {
    return this._hoveringCell;
  }
  set cellIsHovered(e) {
    this._hoveringCell = e, this._onDidChangeState.fire({
      cellIsHoveredChanged: !0
    });
  }
  _computeTotalHeight() {
    const e = this.viewContext.notebookOptions.getLayoutConfiguration(),
      {
        bottomToolbarGap: t
      } = this.viewContext.notebookOptions.computeBottomToolbarDimensions(this.viewType),
      n = this._computeFoldHintHeight();
    return this.getEditState() === X_.Editing ? this._editorHeight + e.markdownCellTopMargin + e.markdownCellBottomMargin + t + this._statusBarHeight + this._commentHeight : Math.max(1, this._previewHeight + t + n + this._commentHeight);
  }
  _computeFoldHintHeight() {
    return this.getEditState() === X_.Editing || this.foldingState !== 2 ? 0 : this.viewContext.notebookOptions.getLayoutConfiguration().markdownFoldHintHeight;
  }
  updateOptions(e) {
    super.updateOptions(e), (e.cellStatusBarVisibility || e.insertToolbarPosition || e.cellToolbarLocation) && this._updateTotalHeight(this._computeTotalHeight());
  }
  getOutputOffset(e) {
    return -1;
  }
  updateOutputHeight(e, t) {}
  triggerFoldingStateChange() {
    this._onDidChangeState.fire({
      foldingStateChanged: !0
    });
  }
  _updateTotalHeight(e, t) {
    e !== this.layoutInfo.totalHeight && this.layoutChange({
      totalHeight: e,
      context: t
    });
  }
  layoutChange(e) {
    let t, n;
    this.isInputCollapsed ? (t = this.viewContext.notebookOptions.computeCollapsedMarkdownCellHeight(this.viewType), e.totalHeight = t, n = 0) : (t = e.totalHeight === void 0 ? this._layoutInfo.layoutState === yB.Uninitialized ? 100 : this._layoutInfo.totalHeight : e.totalHeight, n = this._computeFoldHintHeight());
    let i;
    if (this.getEditState() === X_.Editing) {
      const r = this.viewContext.notebookOptions.getLayoutConfiguration();
      i = r.editorToolbarHeight + r.cellTopMargin + this._editorHeight + this._statusBarHeight;
    } else i = this._previewHeight;
    this._layoutInfo = {
      fontInfo: e.font || this._layoutInfo.fontInfo,
      editorWidth: e.outerWidth !== void 0 ? this.viewContext.notebookOptions.computeMarkdownCellEditorWidth(e.outerWidth) : this._layoutInfo.editorWidth,
      editorHeight: this._editorHeight,
      statusBarHeight: this._statusBarHeight,
      previewHeight: this._previewHeight,
      bottomToolbarOffset: this.viewContext.notebookOptions.computeBottomToolbarOffset(t, this.viewType),
      totalHeight: t,
      layoutState: yB.Measured,
      foldHintHeight: n,
      commentOffset: i,
      commentHeight: e.commentHeight ? this._commentHeight : this._layoutInfo.commentHeight
    }, this._onDidChangeLayout.fire(e);
  }
  restoreEditorViewState(e, t) {
    super.restoreEditorViewState(e), t !== void 0 && this.layoutInfo.layoutState === yB.Uninitialized && (this._layoutInfo = {
      ...this.layoutInfo,
      totalHeight: t,
      editorHeight: this._editorHeight,
      statusBarHeight: this._statusBarHeight,
      layoutState: yB.FromCache
    }, this.layoutChange({}));
  }
  getDynamicHeight() {
    return null;
  }
  getHeight(e) {
    return this._layoutInfo.layoutState === yB.Uninitialized ? 100 : this._layoutInfo.totalHeight;
  }
  onDidChangeTextModelContent() {
    this._onDidChangeState.fire({
      contentChanged: !0
    });
  }
  onDeselect() {}
  startFind(e, t) {
    const n = super.cellStartFind(e, t);
    return n === null ? null : {
      cell: this,
      contentMatches: n
    };
  }
  dispose() {
    super.dispose(), this.foldingDelegate = null;
  }
};
FQ = re([C(5, qt), C(6, wc), C(7, qP), C(8, ic)], FQ), dd();
var DTr = class extends tie {
  constructor(e, t) {
    super(), this.instantiationService = t, this.cellContextKeyManager = this._register(this.instantiationService.createInstance(PTr, e, void 0));
  }
  didRenderCell(e) {
    this.cellContextKeyManager.updateForElement(e);
  }
};
DTr = re([C(1, wt)], DTr);