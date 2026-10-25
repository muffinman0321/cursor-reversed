async setOptions(e) {
    if (e?.isReadOnly !== void 0 && (this._readOnly = e?.isReadOnly), !this.viewModel) return;
    this.viewModel.updateOptions({
      isReadOnly: this._readOnly
    }), this.notebookOptions.updateOptions(this._readOnly);
    const t = e?.cellOptions ?? this._parseIndexedCellOptions(e);
    if (t) {
      const n = this.viewModel.viewCells.find(i => i.uri.toString() === t.resource.toString());
      if (n) {
        this.focusElement(n);
        const i = t.options?.selection;
        i ? (n.updateEditState(X_.Editing, "setOptions"), n.focusMode = Qw.Editor, await this.revealRangeInCenterIfOutsideViewportAsync(n, new _t(i.startLineNumber, i.startColumn, i.endLineNumber || i.startLineNumber, i.endColumn || i.startColumn))) : this._list.revealCell(n, e?.cellRevealType ?? 4);
        const r = this._renderedEditors.get(n);
        if (r) {
          if (t.options?.selection) {
            const {
                selection: s
              } = t.options,
              o = new _t(s.startLineNumber, s.startColumn, s.endLineNumber || s.startLineNumber, s.endColumn || s.startColumn);
            r.setSelection(o), r.revealPositionInCenterIfOutsideViewport({
              lineNumber: s.startLineNumber,
              column: s.startColumn
            }), await this.revealRangeInCenterIfOutsideViewportAsync(n, o);
          }
          t.options?.preserveFocus || r.focus();
        }
      }
    }
    if (e?.cellSelections) {
      const n = e.cellSelections[0].start,
        i = this.viewModel.cellAt(n);
      i && (this.viewModel.updateSelectionsState({
        kind: s_.Index,
        focus: {
          start: n,
          end: n + 1
        },
        selections: e.cellSelections
      }), this.revealInCenterIfOutsideViewport(i));
    }
    this._updateForOptions(), this._onDidChangeOptions.fire();
  }
  _parseIndexedCellOptions(e) {
    if (e?.indexedCellOptions) {
      const t = this.cellAt(e.indexedCellOptions.index);
      if (t) return {
        resource: t.uri,
        options: {
          selection: e.indexedCellOptions.selection,
          preserveFocus: !1
        }
      };
    }
  }
  _detachModel() {
    this._localStore.clear(), this._localCellStateListeners.clearAndDisposeAll(), this._list.detachViewModel(), this.viewModel?.dispose(), this.viewModel = void 0, this._webview?.dispose(), this._webview?.element.remove(), this._webview = null, this._webviewResolvePromise = null, this._list.clear();
  }
  _updateForOptions() {
    this.viewModel && (this._editorEditable.set(!this.viewModel.options.isReadOnly), this._overflowContainer.classList.toggle("notebook-editor-editable", !this.viewModel.options.isReadOnly), this.getDomNode().classList.toggle("notebook-editor-editable", !this.viewModel.options.isReadOnly));
  }
  async _resolveWebview(e) {
    return this.textModel ? this._webviewResolvePromise ? this._webviewResolvePromise : (this._webview || this._ensureWebview(this.getId(), this.textModel.viewType, this.textModel.uri), this._webviewResolvePromise = (async () => {
      if (!this._webview) throw new Error("Notebook output webview object is not created successfully.");
      if (await this._webview.createWebview(this.creationOptions.codeWindow ?? rn, e), !this._webview.webview) throw new Error("Notebook output webview element was not created successfully.");
      return this._localStore.add(this._webview.webview.onDidBlur(() => {
        this._outputFocus.set(!1), this._webviewFocused = !1, this.updateEditorFocus(), this.updateCellFocusMode();
      })), this._localStore.add(this._webview.webview.onDidFocus(() => {
        this._outputFocus.set(!0), this.updateEditorFocus(), this._webviewFocused = !0;
      })), this._localStore.add(this._webview.onMessage(t => {
        this._onDidReceiveMessage.fire(t);
      })), this._webview;
    })(), this._webviewResolvePromise) : null;
  }
  _ensureWebview(e, t, n) {
    if (this._webview) return;
    const i = this;
    this._webview = this.instantiationService.createInstance(Fnn, {
      get creationOptions() {
        return i.creationOptions;
      },
      setScrollTop(r) {
        i._list.scrollTop = r;
      },
      triggerScroll(r) {
        i._list.triggerScrollFromMouseWheelEvent(r);
      },
      getCellByInfo: i.getCellByInfo.bind(i),
      getCellById: i._getCellById.bind(i),
      toggleNotebookCellSelection: i._toggleNotebookCellSelection.bind(i),
      focusNotebookCell: i.focusNotebookCell.bind(i),
      focusNextNotebookCell: i.focusNextNotebookCell.bind(i),
      updateOutputHeight: i._updateOutputHeight.bind(i),
      scheduleOutputHeightAck: i._scheduleOutputHeightAck.bind(i),
      updateMarkupCellHeight: i._updateMarkupCellHeight.bind(i),
      setMarkupCellEditState: i._setMarkupCellEditState.bind(i),
      didStartDragMarkupCell: i._didStartDragMarkupCell.bind(i),
      didDragMarkupCell: i._didDragMarkupCell.bind(i),
      didDropMarkupCell: i._didDropMarkupCell.bind(i),
      didEndDragMarkupCell: i._didEndDragMarkupCell.bind(i),
      didResizeOutput: i._didResizeOutput.bind(i),
      updatePerformanceMetadata: i._updatePerformanceMetadata.bind(i),
      didFocusOutputInputChange: i._didFocusOutputInputChange.bind(i)
    }, e, t, n, {
      ...this._notebookOptions.computeWebviewOptions(),
      fontFamily: this._generateFontFamily()
    }, this.notebookRendererMessaging.getScoped(this._uuid)), this._webview.element.style.width = "100%", this._list.attachWebview(this._webview.element);
  }
  async _attachModel(e, t, n, i) {
    this._ensureWebview(this.getId(), e.viewType, e.uri), this.viewModel = this.instantiationService.createInstance(hka, t, e, this._viewContext, this.getLayoutInfo(), {
      isReadOnly: this._readOnly
    }), this._viewContext.eventDispatcher.emit([new $Tm({
      width: !0,
      fontInfo: !0
    }, this.getLayoutInfo())]), this.notebookOptions.updateOptions(this._readOnly), this._updateForOptions(), this._updateForNotebookConfiguration();
    {
      this.viewModel.restoreEditorViewState(n);
      const o = n?.contributionsState || {};
      for (const [a, c] of this._contributions) typeof c.restoreViewState == "function" && c.restoreViewState(o[a]);
    }
    this._localStore.add(this.viewModel.onDidChangeViewCells(o => {
      this._onDidChangeViewCells.fire(o);
    })), this._localStore.add(this.viewModel.onDidChangeSelection(() => {
      this._onDidChangeSelection.fire(), this.updateSelectedMarkdownPreviews();
    })), this._localStore.add(this._list.onWillScroll(o => {
      this._webview?.isResolved() && (this._webviewTransparentCover.style.transform = `translateY(${o.scrollTop})`);
    }));
    let r = !1;
    const s = this._localStore.add(new on());
    this._localStore.add(this._list.onDidChangeContentHeight(() => {
      r || (r = !0, s.value = E_(Ii(this.getDomNode()), () => {
        r = !1, this._updateScrollHeight();
      }, 100));
    })), this._localStore.add(this._list.onDidRemoveOutputs(o => {
      o.forEach(a => this.removeInset(a));
    })), this._localStore.add(this._list.onDidHideOutputs(o => {
      o.forEach(a => this.hideInset(a));
    })), this._localStore.add(this._list.onDidRemoveCellsFromView(o => {
      const a = [],
        c = [];
      for (const l of o) if (l.cellKind === eu.Markup) {
        const u = l;
        this.viewModel?.viewCells.find(h => h.handle === u.handle) ? a.push(u) : c.push(u);
      }
      this.hideMarkupPreviews(a), this.deleteMarkupPreviews(c);
    })), await this._warmupWithMarkdownRenderer(this.viewModel, n, i), i?.mark("customMarkdownLoaded");
    for (const o of this.viewModel.viewCells) this._localCellStateListeners.set(o.id, this._bindCellListener(o));
    this._lastCellWithEditorFocus = this.viewModel.viewCells.find(o => this.getActiveCell() === o && o.focusMode === Qw.Editor) ?? null, this._localStore.add(this.viewModel.onDidChangeViewCells(o => {
      if (this._isDisposed) return;
      const a = this.viewModel.viewCells,
        c = new Set(a.map(l => l.id));
      for (const l of [...this._localCellStateListeners.keys()]) c.has(l) || this._localCellStateListeners.deleteAndDispose(l);
      for (const l of a) this._localCellStateListeners.has(l.id) || this._localCellStateListeners.set(l.id, this._bindCellListener(l));
      o.splices.some(l => l[2].some(u => u.cellKind === eu.Markup)) && this._backgroundMarkdownRendering();
    })), this._dimension ? this._list.layout(this.getBodyHeight(this._dimension.height), this._dimension.width) : this._list.layout(), this._dndController?.clearGlobalDragState(), this.restoreListViewState(n);
  }
  _bindCellListener(e) {
    const t = new We();
    return t.add(e.onDidChangeLayout(n => {
      (n.totalHeight || n.outerWidth) && this.layoutNotebookCell(e, e.layoutInfo.totalHeight, n.context);
    })), e.cellKind === eu.Code && t.add(e.onDidRemoveOutputs(n => {
      n.forEach(i => this.removeInset(i));
    })), t.add(e.onDidChangeState(n => {
      n.inputCollapsedChanged && e.isInputCollapsed && e.cellKind === eu.Markup && this.hideMarkupPreviews([e]), n.outputCollapsedChanged && e.isOutputCollapsed && e.cellKind === eu.Code && e.outputsViewModels.forEach(i => this.hideInset(i)), n.focusModeChanged && this._validateCellFocusMode(e);
    })), t.add(e.onCellDecorationsChanged(n => {
      n.added.forEach(i => {
        i.className && this.deltaCellContainerClassNames(e.id, [i.className], [], e.cellKind), i.outputClassName && this.deltaCellContainerClassNames(e.id, [i.outputClassName], [], e.cellKind);
      }), n.removed.forEach(i => {
        i.className && this.deltaCellContainerClassNames(e.id, [], [i.className], e.cellKind), i.outputClassName && this.deltaCellContainerClassNames(e.id, [], [i.outputClassName], e.cellKind);
      });
    })), t;
  }
  _validateCellFocusMode(e) {
    e.focusMode === Qw.Editor && (this._lastCellWithEditorFocus && this._lastCellWithEditorFocus !== e && (this._lastCellWithEditorFocus.focusMode = Qw.Container), this._lastCellWithEditorFocus = e);
  }
  async _warmupWithMarkdownRenderer(e, t, n) {
    this.logService.debug("NotebookEditorWidget", "warmup " + this.viewModel?.uri.toString()), await this._resolveWebview(n), n?.mark("webviewCommLoaded"), this.logService.debug("NotebookEditorWidget", "warmup - webview resolved"), this._webview.element.style.visibility = "hidden", await this._warmupViewportMarkdownCells(e, t), this.logService.debug("NotebookEditorWidget", "warmup - viewport warmed up"), this._list.layout(0, 0), this._list.attachViewModel(e), this._list.scrollTop = t?.scrollPosition?.top ?? 0, this._debug("finish initial viewport warmup and view state restore."), this._webview.element.style.visibility = "visible", this.logService.debug("NotebookEditorWidget", "warmup - list view model attached, set to visible"), this._onDidAttachViewModel.fire();
  }
  async _warmupViewportMarkdownCells(e, t) {
    if (t && t.cellTotalHeights) {
      const n = t.cellTotalHeights,
        i = t.scrollPosition?.top ?? 0,
        r = i + Math.max(this._dimension?.height ?? 0, 1080);
      let s = 0;
      const o = [];
      for (let a = 0; a < e.length; a++) {
        const c = e.cellAt(a),
          l = n[a] ?? 0;
        if (s + l < i) {
          s += l;
          continue;
        }
        if (c.cellKind === eu.Markup && o.push([c, s]), s += l, s > r) break;
      }
      await this._webview.initializeMarkup(o.map(([a, c]) => this.createMarkupCellInitialization(a, c)));
    } else {
      const n = e.viewCells.filter(o => o.cellKind === eu.Markup).slice(0, 5).map(o => this.createMarkupCellInitialization(o, -1e4));
      await this._webview.initializeMarkup(n);
      let i = 0;
      const r = [],
        s = Math.max(this._dimension?.height ?? 0, 1080);
      for (const o of e.viewCells) if (o.cellKind === eu.Markup && r.push({
        id: o.id,
        top: i
      }), i += o.getHeight(this.getLayoutInfo().fontInfo.lineHeight), i > s) break;
      this._webview?.updateScrollTops([], r);
    }
  }
  createMarkupCellInitialization(e, t) {
    return {
      mime: e.mime,
      cellId: e.id,
      cellHandle: e.handle,
      content: e.getText(),
      offset: t,
      visible: !1,
      metadata: e.metadata
    };
  }
  restoreListViewState(e) {
    if (!this.viewModel) return;
    e?.scrollPosition !== void 0 ? (this._list.scrollTop = e.scrollPosition.top, this._list.scrollLeft = e.scrollPosition.left) : (this._list.scrollTop = 0, this._list.scrollLeft = 0);
    const t = typeof e?.focus == "number" ? e.focus : 0;
    if (t < this.viewModel.length) {
      const n = this.viewModel.cellAt(t);
      n && this.viewModel?.updateSelectionsState({
        kind: s_.Handle,
        primary: n.handle,
        selections: [n.handle]
      });
    } else this._list.length > 0 && this.viewModel.updateSelectionsState({
      kind: s_.Index,
      focus: {
        start: 0,
        end: 1
      },
      selections: [{
        start: 0,
        end: 1
      }]
    });
    if (e?.editorFocused) {
      const n = this.viewModel.cellAt(t);
      n && (n.focusMode = Qw.Editor);
    }
  }
  _restoreSelectedKernel(e) {
    if (e?.selectedKernelId && this.textModel) {
      const t = this.notebookKernelService.getMatchingKernel(this.textModel),
        n = t.all.find(i => i.id === e.selectedKernelId);
      n && !t.selected && this.notebookKernelService.selectKernelForNotebook(n, this.textModel);
    }
  }
  getEditorViewState() {
    const e = this.viewModel?.getEditorViewState();
    if (!e) return {
      editingCells: {},
      cellLineNumberStates: {},
      editorViewStates: {},
      collapsedInputCells: {},
      collapsedOutputCells: {}
    };
    if (this._list) {
      e.scrollPosition = {
        left: this._list.scrollLeft,
        top: this._list.scrollTop
      };
      const n = {};
      for (let i = 0; i < this.viewModel.length; i++) {
        const r = this.viewModel.cellAt(i);
        n[i] = r.layoutInfo.totalHeight;
      }
      if (e.cellTotalHeights = n, this.viewModel) {
        const i = this.viewModel.getFocus(),
          r = this.viewModel.cellAt(i.start);
        if (r) {
          const s = this._list.domElementOfElement(r),
            o = r.getEditState() === X_.Editing && !!(s && s.ownerDocument.activeElement && s.contains(s.ownerDocument.activeElement));
          e.editorFocused = o, e.focus = i.start;
        }
      }
    }
    const t = {};
    for (const [n, i] of this._contributions) typeof i.saveViewState == "function" && (t[n] = i.saveViewState());
    return e.contributionsState = t, this.textModel?.uri.scheme === ft.untitled && (e.selectedKernelId = this.activeKernel?.id), e;
  }
  _allowScrollBeyondLastLine() {
    return this._scrollBeyondLastLine && !this.isReplHistory;
  }
  getBodyHeight(e) {
    return Math.max(e - (this._notebookTopToolbar?.useGlobalToolbar ? 26 : 0), 0);
  }
  layout(e, t, n) {
    if (!t && !this._shadowElement) {
      this._dimension = e;
      return;
    }
    if (e.width <= 0 || e.height <= 0) {
      this.onWillHide();
      return;
    }
    const i = this.layoutService.whenContainerStylesLoaded(Ii(this.getDomNode()));
    i ? i.then(() => this.layoutNotebook(e, t)) : this.layoutNotebook(e, t);
  }
  layoutNotebook(e, t) {
    t && (this._shadowElement = t), this._dimension = e;
    const n = this.getBodyHeight(e.height) - this.getLayoutInfo().stickyHeight;
    y3t(this._body, e.width, n);
    const i = n;
    this._list.getRenderHeight() < i ? (this._list.updateOptions({
      paddingBottom: this._allowScrollBeyondLastLine() ? Math.max(0, i - 50) : 0,
      paddingTop: 0
    }), this._list.layout(i, e.width)) : (this._list.layout(i, e.width), this._list.updateOptions({
      paddingBottom: this._allowScrollBeyondLastLine() ? Math.max(0, i - 50) : 0,
      paddingTop: 0
    })), this._overlayContainer.inert = !1, this.layoutContainerOverShadowElement(t ?? this._shadowElement), this._webviewTransparentCover && (this._webviewTransparentCover.style.height = `${e.height}px`, this._webviewTransparentCover.style.width = `${e.width}px`), this._notebookTopToolbar.layout(this._dimension), this._notebookOverviewRuler.layout(), this._viewContext?.eventDispatcher.emit([new $Tm({
      width: !0,
      fontInfo: !0
    }, this.getLayoutInfo())]);
  }
  layoutContainerOverShadowElement(e) {
    if (!e) return;
    const t = this.layoutService.getContainer(Ii(this.getDomNode()), "workbench.parts.editor");
    this._overlayContainer.style.visibility = "visible", this._overlayLayout.setAnchorElement(e, {
      clippingContainer: t
    }), this._overlayLayout.reapplyLayoutStyles();
  }
  focus() {
    if (this._isVisible = !0, this._editorFocus.set(!0), this._webviewFocused) this._webview?.focusWebview();else {
      if (this.viewModel) {
        const e = this.viewModel.getFocus(),
          t = this.viewModel.cellAt(e.start);
        if (this.hasEditorFocus() || (this.focusContainer(), this.updateEditorFocus()), t && t.focusMode === Qw.Editor) {
          t.updateEditState(X_.Editing, "editorWidget.focus"), t.focusMode = Qw.Editor, this.focusEditor(t);
          return;
        }
      }
      this._list.domFocus();
    }
    this._currentProgress && this.showProgress();
  }
  onShow() {
    this._isVisible = !0;
  }
  focusEditor(e) {
    for (const [t, n] of this._renderedEditors.entries()) if (t === e) {
      n.focus();
      return;
    }
  }
  focusContainer(e = !1) {
    this._webviewFocused ? this._webview?.focusWebview() : this._list.focusContainer(e);
  }
  selectOutputContent(e) {
    this._webview?.selectOutputContents(e);
  }
  selectInputContents(e) {
    this._webview?.selectInputContents(e);
  }
  onWillHide() {
    this._isVisible = !1, this._editorFocus.set(!1), this._overlayContainer.inert = !0, this._overlayContainer.style.visibility = "hidden", this._overlayContainer.style.left = "-50000px", this._notebookTopToolbarContainer.style.display = "none", this.clearActiveCellWidgets();
  }
  clearActiveCellWidgets() {
    this._renderedEditors.forEach((e, t) => {
      this.getActiveCell() === t && e && (pP.get(e)?.cancelSuggestWidget(), AH.get(e)?.clearWidgets(), CL.get(e)?.clearWidgets());
    }), this._renderedEditors.forEach((e, t) => {
      F1.get(e)?.model.get()?.inlineEditState.get() && e.render(!0);
    });
  }
  editorHasDomFocus() {
    return SM(this.getDomNode());
  }
  updateEditorFocus() {
    this._focusTracker.refreshState();
    const e = this.editorHasDomFocus();
    this._editorFocus.set(e), this.viewModel?.setEditorFocus(e);
  }
  updateCellFocusMode() {
    const e = this.getActiveCell();
    e?.focusMode === Qw.Output && !this._webviewFocused && (e.focusMode = Qw.Container);
  }
  hasEditorFocus() {
    return this.updateEditorFocus(), this.editorHasDomFocus();
  }
  hasWebviewFocus() {
    return this._webviewFocused;
  }
  hasOutputTextSelection() {
    if (!this.hasEditorFocus()) return !1;
    const e = Ii(this.getDomNode()).getSelection();
    if (e?.rangeCount !== 1) return !1;
    const t = e.getRangeAt(0);
    if (t.startContainer === t.endContainer && t.endOffset - t.startOffset === 0) return !1;
    let n = t.commonAncestorContainer;
    if (!this._body.contains(n)) return !1;
    for (; n && n !== this._body;) {
      if (n.classList && n.classList.contains("output")) return !0;
      n = n.parentNode;
    }
    return !1;
  }
  _didFocusOutputInputChange(e) {
    this._outputInputFocus.set(e);
  }
  focusElement(e) {
    this.viewModel?.updateSelectionsState({
      kind: s_.Handle,
      primary: e.handle,
      selections: [e.handle]
    });
  }
  get scrollTop() {
    return this._list.scrollTop;
  }
  get scrollBottom() {
    return this._list.scrollTop + this._list.getRenderHeight();
  }
  getAbsoluteTopOfElement(e) {
    return this._list.getCellViewScrollTop(e);
  }
  getHeightOfElement(e) {
    return this._list.elementHeight(e);
  }
  scrollToBottom() {
    this._list.scrollToBottom();
  }
  setScrollTop(e) {
    this._list.scrollTop = e;
  }
  revealCellRangeInView(e) {
    return this._list.revealCells(e);
  }
  revealInView(e) {
    return this._list.revealCell(e, 1);
  }
  revealInViewAtTop(e) {
    this._list.revealCell(e, 2);
  }
  revealInCenter(e) {
    this._list.revealCell(e, 3);
  }
  async revealInCenterIfOutsideViewport(e) {
    await this._list.revealCell(e, 4);
  }
  async revealFirstLineIfOutsideViewport(e) {
    await this._list.revealCell(e, 6);
  }
  async revealLineInViewAsync(e, t) {
    return this._list.revealRangeInCell(e, new _t(t, 1, t, 1), PEe.Default);
  }
  async revealLineInCenterAsync(e, t) {
    return this._list.revealRangeInCell(e, new _t(t, 1, t, 1), PEe.Center);
  }
  async revealLineInCenterIfOutsideViewportAsync(e, t) {
    return this._list.revealRangeInCell(e, new _t(t, 1, t, 1), PEe.CenterIfOutsideViewport);
  }
  async revealRangeInViewAsync(e, t) {
    return this._list.revealRangeInCell(e, t, PEe.Default);
  }
  async revealRangeInCenterAsync(e, t) {
    return this._list.revealRangeInCell(e, t, PEe.Center);
  }
  async revealRangeInCenterIfOutsideViewportAsync(e, t) {
    return this._list.revealRangeInCell(e, t, PEe.CenterIfOutsideViewport);
  }
  revealCellOffsetInCenter(e, t) {
    return this._list.revealCellOffsetInCenter(e, t);
  }
  revealOffsetInCenterIfOutsideViewport(e) {
    return this._list.revealOffsetInCenterIfOutsideViewport(e);
  }
  getViewIndexByModelIndex(e) {
    if (!this._listViewInfoAccessor) return -1;
    const t = this.viewModel?.viewCells[e];
    return t ? this._listViewInfoAccessor.getViewIndex(t) : -1;
  }
  getViewHeight(e) {
    return this._listViewInfoAccessor ? this._listViewInfoAccessor.getViewHeight(e) : -1;
  }
  getCellRangeFromViewRange(e, t) {
    return this._listViewInfoAccessor.getCellRangeFromViewRange(e, t);
  }
  getCellsInRange(e) {
    return this._listViewInfoAccessor.getCellsInRange(e);
  }
  setCellEditorSelection(e, t) {
    this._list.setCellEditorSelection(e, t);
  }
  setHiddenAreas(e) {
    return this._list.setHiddenAreas(e, !0);
  }
  getVisibleRangesPlusViewportAboveAndBelow() {
    return this._listViewInfoAccessor.getVisibleRangesPlusViewportAboveAndBelow();
  }
  deltaCellDecorations(e, t) {
    const n = this.viewModel?.deltaCellDecorations(e, t) || [];
    return this._onDidChangeDecorations.fire(), n;
  }
  deltaCellContainerClassNames(e, t, n, i) {
    i === eu.Markup ? this._webview?.deltaMarkupPreviewClassNames(e, t, n) : this._webview?.deltaCellOutputContainerClassNames(e, t, n);
  }
  changeModelDecorations(e) {
    return this.viewModel?.changeModelDecorations(e) || null;
  }
  changeViewZones(e) {
    this._list.changeViewZones(e), this._onDidChangeLayout.fire();
  }
  getViewZoneLayoutInfo(e) {
    return this._list.getViewZoneLayoutInfo(e);
  }
  changeCellOverlays(e) {
    this._list.changeCellOverlays(e);
  }
  async _loadKernelPreloads() {
    if (!this.hasModel()) return;
    const {
      selected: e
    } = this.notebookKernelService.getMatchingKernel(this.textModel);
    this._webview?.isResolved() || (await this._resolveWebview()), this._webview?.updateKernelPreloads(e);
  }
  get activeKernel() {
    return this.textModel && this.notebookKernelService.getSelectedOrSuggestedKernel(this.textModel);
  }
  async cancelNotebookCells(e) {
    if (!(!this.viewModel || !this.hasModel())) return e || (e = this.viewModel.viewCells), this.notebookExecutionService.cancelNotebookCellHandles(this.textModel, Array.from(e).map(t => t.handle));
  }
  async executeNotebookCells(e) {
    if (!this.viewModel || !this.hasModel()) {
      this.logService.info("notebookEditorWidget", "No NotebookViewModel, cannot execute cells");
      return;
    }
    return e || (e = this.viewModel.viewCells), this.notebookExecutionService.executeNotebookCells(this.textModel, Array.from(e).map(t => t.model), this.scopedContextKeyService);
  }
  async layoutNotebookCell(e, t, n) {
    if (this._debug("layout cell", e.handle, t), this._list.getViewIndex(e) === void 0) return;
    if (this._pendingLayouts?.has(e)) {
      const o = this._pendingLayouts.get(e);
      this._layoutDisposables.delete(o);
    }
    const r = new $p(),
      s = () => {
        if (this._isDisposed || !this.viewModel?.hasCell(e) || this._list.getViewIndex(e) === void 0 || this._list.elementHeight(e) === t) return;
        const o = this._pendingLayouts?.get(e);
        if (this._pendingLayouts?.delete(e), !this.hasEditorFocus()) {
          const a = this.viewModel?.getCellIndex(e),
            c = this.visibleRanges;
          if (a !== void 0 && c && c.length && c[0].start === a && this._list.scrollTop > this.getAbsoluteTopOfElement(e)) return this._list.updateElementHeight2(e, t, Math.min(a + 1, this.getLength() - 1));
        }
        this._list.updateElementHeight2(e, t), r.complete(void 0), o && this._layoutDisposables.delete(o);
      };
    if (this._list.inRenderingTransaction) {
      const o = E_(Ii(this.getDomNode()), s),
        a = en(() => {
          o.dispose(), r.complete(void 0);
        });
      this._pendingLayouts?.set(e, a), this._layoutDisposables.add(a);
    } else s();
    return r.p;
  }
  getActiveCell() {
    const e = this._list.getFocusedElements();
    if (e && e.length) return e[0];
  }
  _toggleNotebookCellSelection(e, t) {
    const n = this._list.getSelectedElements(),
      i = n.includes(e),
      r = t ? n[n.length - 1] ?? e : e,
      s = this._list.getViewIndex(e),
      o = this._list.getViewIndex(r),
      a = this.getCellsInViewRange(s, o);
    i ? this._list.selectElements(n.filter(c => !a.includes(c))) : (this.focusElement(e), this._list.selectElements([...n.filter(c => !a.includes(c)), ...a]));
  }
  getCellsInViewRange(e, t) {
    const n = [];
    for (let i = 0; i < this._list.length; ++i) {
      const r = this._list.element(i);
      r && (i >= e && i <= t || i >= t && i <= e) && n.push(r);
    }
    return n;
  }
  async focusNotebookCell(e, t, n) {
    if (!this._isDisposed) if (e.focusedOutputId = void 0, t === "editor") {
      if (e.isInputCollapsed = !1, this.focusElement(e), this._list.focusView(), e.updateEditState(X_.Editing, "focusNotebookCell"), e.focusMode = Qw.Editor, !n?.skipReveal) if (typeof n?.focusEditorLine == "number") {
        this._cursorNavMode.set(!0), await this.revealLineInViewAsync(e, n.focusEditorLine);
        const i = this._renderedEditors.get(e),
          r = n.focusEditorLine;
        i?.setSelection({
          startLineNumber: r,
          startColumn: 1,
          endLineNumber: r,
          endColumn: 1
        });
      } else {
        const i = e.getSelectionsStartPosition();
        if (i?.length) {
          const r = i[0];
          await this.revealRangeInViewAsync(e, _t.fromPositions(r, r));
        } else await this.revealInView(e);
      }
    } else if (t === "output") {
      if (this.focusElement(e), this.hasEditorFocus() || this._list.focusView(), !this._webview) return;
      const i = e.outputsViewModels.find(s => s.model.alternativeOutputId)?.model.alternativeOutputId,
        r = n?.outputId ?? i ?? e.id;
      this._webview.focusOutput(r, n?.altOutputId, n?.outputWebviewFocused || this._webviewFocused), e.updateEditState(X_.Preview, "focusNotebookCell"), e.focusMode = Qw.Output, e.focusedOutputId = n?.outputId, this._outputFocus.set(!0), n?.skipReveal || this.revealInCenterIfOutsideViewport(e);
    } else {
      const i = this._list.domElementOfElement(e);
      i && i.ownerDocument.activeElement && i.contains(i.ownerDocument.activeElement) && i.ownerDocument.activeElement.blur(), this._webview?.blurOutput(), e.updateEditState(X_.Preview, "focusNotebookCell"), e.focusMode = Qw.Container, this.focusElement(e), n?.skipReveal || (typeof n?.focusEditorLine == "number" ? (this._cursorNavMode.set(!0), await this.revealInView(e)) : n?.revealBehavior === DYt.firstLine ? await this.revealFirstLineIfOutsideViewport(e) : n?.revealBehavior === DYt.fullCell ? await this.revealInView(e) : await this.revealInCenterIfOutsideViewport(e)), this._list.focusView(), this.updateEditorFocus();
    }
  }
  async focusNextNotebookCell(e, t) {
    const n = this.viewModel?.getCellIndex(e);
    if (typeof n != "number") return;
    const i = this.viewModel?.cellAt(n + 1);
    i && (await this.focusNotebookCell(i, t));
  }
  async _warmupCell(e) {
    if (e.isOutputCollapsed) return;
    const t = e.outputsViewModels;
    for (const n of t.slice(0, qSa)) {
      const [i, r] = n.resolveMimeTypes(this.textModel, void 0);
      if (!i.find(l => l.isTrusted) || i.length === 0) continue;
      const s = i[r];
      if (!s) return;
      const o = this._notebookService.getRendererInfo(s.rendererId);
      if (!o) return;
      const a = {
          type: 1,
          renderer: o,
          source: n,
          mimeType: s.mimeType
        },
        c = this._webview?.insetMapping.get(a.source);
      if (!c || !c.initialized) {
        const l = new Promise(u => {
          this._register(It.any(this.onDidRenderOutput, this.onDidRemoveOutput)(h => {
            h.model === a.source.model && u();
          }));
        });
        this.createOutput(e, a, 0, !1), await l;
      } else this.createOutput(e, a, 0, !1);
      return;
    }
  }
  async _warmupAll(e) {
    if (!this.hasModel() || !this.viewModel) return;
    const t = this.viewModel.viewCells,
      n = [];
    for (let i = 0; i < t.length; i++) t[i].cellKind === eu.Markup && !this._webview.markupPreviewMapping.has(t[i].id) && n.push(this.createMarkupPreview(t[i]));
    if (e && this._list) for (let i = 0; i < this._list.length; i++) {
      const r = this._list.element(i);
      r?.cellKind === eu.Code && n.push(this._warmupCell(r));
    }
    return Promise.all(n);
  }
  async _warmupSelection(e, t) {
    if (!this.hasModel() || !this.viewModel) return;
    const n = this.viewModel.viewCells,
      i = [];
    for (const r of t) for (let s = r.start; s < r.end; s++) n[s].cellKind === eu.Markup && !this._webview.markupPreviewMapping.has(n[s].id) && i.push(this.createMarkupPreview(n[s]));
    if (e && this._list) for (const r of t) for (let s = r.start; s < r.end; s++) {
      const o = this._list.element(s);
      o?.cellKind === eu.Code && i.push(this._warmupCell(o));
    }
    return Promise.all(i);
  }
  async find(e, t, n, i = !1, r = !1, s) {
    if (!this._notebookViewModel) return [];
    s || (s = this.getId());
    const o = this._notebookViewModel.find(e, t).filter(l => l.length > 0);
    if (!t.includeMarkupPreview && !t.includeOutput || t.findScope?.findScopeType === Pte.Text) return this._webview?.findStop(s), o;
    const a = {};
    if (o.forEach(l => {
      a[l.cell.id] = l;
    }), this._webview) {
      const l = Date.now();
      t.findScope && t.findScope.findScopeType === Pte.Cells && t.findScope.selectedCellRanges ? await this._warmupSelection(!!t.includeOutput, t.findScope.selectedCellRanges) : await this._warmupAll(!!t.includeOutput);
      const u = Date.now();
      if (this.logService.debug("Find", `Warmup time: ${u - l}ms`), n.isCancellationRequested) return [];
      let h = [];
      t.findScope && t.findScope.findScopeType === Pte.Cells && t.findScope.selectedCellRanges && (h = cne(t.findScope.selectedCellRanges).map(f => this._notebookViewModel?.viewCells[f].id ?? ""));
      const p = await this._webview.find(e, {
        caseSensitive: t.caseSensitive,
        wholeWord: t.wholeWord,
        includeMarkup: !!t.includeMarkupPreview,
        includeOutput: !!t.includeOutput,
        shouldGetSearchPreviewInfo: r,
        ownerID: s,
        findIds: h
      });
      if (n.isCancellationRequested) return [];
      p.forEach(g => {
        const f = this._notebookViewModel.viewCells.find(b => b.id === g.cellId);
        if (!f) return;
        if (g.type === "preview") {
          if (f.getEditState() === X_.Preview && !t.includeMarkupPreview || f.getEditState() === X_.Editing && t.includeMarkupInput) return;
        } else if (!t.includeOutput) return;
        const v = a[g.cellId];
        v ? v.webviewMatches.push(g) : a[g.cellId] = new BTr(this._notebookViewModel.viewCells.find(b => b.id === g.cellId), this._notebookViewModel.viewCells.findIndex(b => b.id === g.cellId), [], [g]);
      });
    }
    const c = [];
    return this._notebookViewModel.viewCells.forEach((l, u) => {
      a[l.id] && c.push(new BTr(l, u, a[l.id].contentMatches, a[l.id].webviewMatches));
    }), c;
  }
  async findHighlightCurrent(e, t) {
    return this._webview ? this._webview?.findHighlightCurrent(e, t ?? this.getId()) : 0;
  }
  async findUnHighlightCurrent(e, t) {
    if (this._webview) return this._webview?.findUnHighlightCurrent(e, t ?? this.getId());
  }
  findStop(e) {
    this._webview?.findStop(e ?? this.getId());
  }
  getLayoutInfo() {
    if (!this._list) throw new Error("Editor is not initalized successfully");
    return this._fontInfo || this._generateFontInfo(), {
      width: this._dimension?.width ?? 0,
      height: this._dimension?.height ?? 0,
      scrollHeight: this._list?.getScrollHeight() ?? 0,
      fontInfo: this._fontInfo,
      stickyHeight: this._notebookStickyScroll?.getCurrentStickyHeight() ?? 0
    };
  }
  async createMarkupPreview(e) {
    if (!this._webview || (this._webview.isResolved() || (await this._resolveWebview()), !this._webview || !this._list.webviewElement) || !this.viewModel || !this._list.viewModel || this.viewModel.getCellIndex(e) === -1 || this.cellIsHidden(e)) return;
    const t = parseInt(this._list.webviewElement.domNode.style.top, 10),
      n = t ? 0 - t : 0,
      i = this._list.getCellViewScrollTop(e);
    await this._webview.showMarkupPreview({
      mime: e.mime,
      cellHandle: e.handle,
      cellId: e.id,
      content: e.getText(),
      offset: i + n,
      visible: !0,
      metadata: e.metadata
    });
  }
  cellIsHidden(e) {
    const t = this.viewModel.getCellIndex(e);
    return this.viewModel.getHiddenRanges().some(i => t >= i.start && t <= i.end);
  }
  async unhideMarkupPreviews(e) {
    this._webview && (this._webview.isResolved() || (await this._resolveWebview()), await this._webview?.unhideMarkupPreviews(e.map(t => t.id)));
  }
  async hideMarkupPreviews(e) {
    !this._webview || !e.length || (this._webview.isResolved() || (await this._resolveWebview()), await this._webview?.hideMarkupPreviews(e.map(t => t.id)));
  }
  async deleteMarkupPreviews(e) {
    this._webview && (this._webview.isResolved() || (await this._resolveWebview()), await this._webview?.deleteMarkupPreviews(e.map(t => t.id)));
  }
  async updateSelectedMarkdownPreviews() {
    if (!this._webview) return;
    this._webview.isResolved() || (await this._resolveWebview());
    const e = this.getSelectionViewModels().map(t => t.id);
    await this._webview?.updateMarkupPreviewSelections(e.length > 1 ? e : []);
  }
  async createOutput(e, t, n, i) {
    this._insetModifyQueueByOutputId.queue(t.source.model.outputId, async () => {
      if (this._isDisposed || !this._webview || (this._webview.isResolved() || (await this._resolveWebview()), !this._webview) || !this._list.webviewElement) return;
      t.type === 1 && this.notebookRendererMessaging.prepare(t.renderer.id);
      const r = parseInt(this._list.webviewElement.domNode.style.top, 10),
        s = r ? 0 - r : 0,
        o = this._list.getCellViewScrollTop(e) + s,
        a = this._webview.insetMapping.get(t.source);
      if (!a || !a.renderer && t.type === 1) i ? this._webview.requestCreateOutputWhenWebviewIdle({
        cellId: e.id,
        cellHandle: e.handle,
        cellUri: e.uri,
        executionId: e.internalMetadata.executionId
      }, t, o, n) : this._webview.createOutput({
        cellId: e.id,
        cellHandle: e.handle,
        cellUri: e.uri,
        executionId: e.internalMetadata.executionId
      }, t, o, n);else if (a.renderer && t.type === 1 && a.renderer.id !== t.renderer.id) this._webview.removeInsets([t.source]), this._webview.createOutput({
        cellId: e.id,
        cellHandle: e.handle,
        cellUri: e.uri
      }, t, o, n);else if (a.versionId !== t.source.model.versionId) this._webview.updateOutput({
        cellId: e.id,
        cellHandle: e.handle,
        cellUri: e.uri,
        executionId: e.internalMetadata.executionId
      }, t, o, n);else {
        const c = e.outputsViewModels.indexOf(t.source),
          l = e.getOutputOffset(c);
        this._webview.updateScrollTops([{
          cell: e,
          output: t.source,
          cellTop: o,
          outputOffset: l,
          forceDisplay: !e.isOutputCollapsed
        }], []);
      }
    });
  }