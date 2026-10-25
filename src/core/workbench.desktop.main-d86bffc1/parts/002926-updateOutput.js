async updateOutput(e, t, n) {
    this._insetModifyQueueByOutputId.queue(t.source.model.outputId, async () => {
      if (this._isDisposed || !this._webview || e.isOutputCollapsed || (this._webview.isResolved() || (await this._resolveWebview()), !this._webview || !this._list.webviewElement)) return;
      if (!this._webview.insetMapping.has(t.source)) return this.createOutput(e, t, n, !1);
      t.type === 1 && this.notebookRendererMessaging.prepare(t.renderer.id);
      const i = parseInt(this._list.webviewElement.domNode.style.top, 10),
        r = i ? 0 - i : 0,
        s = this._list.getCellViewScrollTop(e) + r;
      this._webview.updateOutput({
        cellId: e.id,
        cellHandle: e.handle,
        cellUri: e.uri
      }, t, s, n);
    });
  }
  async copyOutputImage(e) {
    this._webview?.copyImage(e);
  }
  removeInset(e) {
    this._insetModifyQueueByOutputId.queue(e.model.outputId, async () => {
      this._isDisposed || !this._webview || (this._webview?.isResolved() && this._webview.removeInsets([e]), this._onDidRemoveOutput.fire(e));
    });
  }
  hideInset(e) {
    this._insetModifyQueueByOutputId.queue(e.model.outputId, async () => {
      this._isDisposed || !this._webview || this._webview?.isResolved() && this._webview.hideInset(e);
    });
  }
  postMessage(e) {
    this._webview?.isResolved() && this._webview.postKernelMessage(e);
  }
  addClassName(e) {
    this._overlayContainer.classList.add(e);
  }
  removeClassName(e) {
    this._overlayContainer.classList.remove(e);
  }
  cellAt(e) {
    return this.viewModel?.cellAt(e);
  }
  getCellByInfo(e) {
    const {
      cellHandle: t
    } = e;
    return this.viewModel?.viewCells.find(n => n.handle === t);
  }
  getCellByHandle(e) {
    return this.viewModel?.getCellByHandle(e);
  }
  getCellsBefore(e) {
    return this.viewModel?.getCellsBefore(e);
  }
  getCellsAfter(e) {
    return this.viewModel?.getCellsAfter(e);
  }
  getCellIndex(e) {
    return this.viewModel?.getCellIndexByHandle(e.handle);
  }
  getNextVisibleCellIndex(e) {
    return this.viewModel?.getNextVisibleCellIndex(e);
  }
  getPreviousVisibleCellIndex(e) {
    return this.viewModel?.getPreviousVisibleCellIndex(e);
  }
  _updateScrollHeight() {
    if (this._isDisposed || !this._webview?.isResolved() || !this._list.webviewElement) return;
    const e = this._list.scrollHeight;
    this._webview.element.style.height = `${e + IYn * 2}px`;
    const t = parseInt(this._list.webviewElement.domNode.style.top, 10),
      n = t ? 0 - t : 0,
      i = [],
      r = [];
    this._webview?.insetMapping.forEach((o, a) => {
      const c = this.viewModel?.getCellByHandle(o.cellInfo.cellHandle);
      if (!c || !(c instanceof OQ) || (this.viewModel?.viewCells.find(g => g.handle === o.cellInfo.cellHandle), this._list.getViewIndex(c) === void 0)) return;
      c.outputsViewModels.indexOf(a) < 0 && r.push(a);
      const u = this._list.getCellViewScrollTop(c),
        h = c.outputsViewModels.indexOf(a),
        p = c.getOutputOffset(h);
      i.push({
        cell: c,
        output: a,
        cellTop: u + n,
        outputOffset: p,
        forceDisplay: !1
      });
    }), this._webview.removeInsets(r);
    const s = [];
    for (const o of this._webview.markupPreviewMapping.keys()) {
      const a = this.viewModel?.viewCells.find(c => c.id === o);
      if (a) {
        const c = this._list.getCellViewScrollTop(a);
        s.push({
          id: o,
          top: c + n
        });
      }
    }
    (s.length || i.length) && (this._debug("_list.onDidChangeContentHeight/markdown", s), this._webview?.updateScrollTops(i, s));
  }
  _updateOutputHeight(e, t, n, i, r) {
    const s = this.viewModel?.viewCells.find(o => o.handle === e.cellHandle);
    if (s && s instanceof OQ) {
      const o = s.outputsViewModels.indexOf(t);
      o > -1 ? (this._debug("update cell output", s.handle, n), s.updateOutputHeight(o, n, r), this.layoutNotebookCell(s, s.layoutInfo.totalHeight), i && this._onDidRenderOutput.fire(t)) : this._debug("tried to update cell output that does not exist");
    }
  }
  _scheduleOutputHeightAck(e, t, n) {
    const i = this._pendingOutputHeightAcks.size === 0;
    this._pendingOutputHeightAcks.set(t, {
      cellId: e.cellId,
      outputId: t,
      height: n
    }), i && E_(Ii(this.getDomNode()), () => {
      this._debug("ack height"), this._updateScrollHeight(), this._webview?.ackHeight([...this._pendingOutputHeightAcks.values()]), this._pendingOutputHeightAcks.clear();
    }, -1);
  }
  _getCellById(e) {
    return this.viewModel?.viewCells.find(t => t.id === e);
  }
  _updateMarkupCellHeight(e, t, n) {
    const i = this._getCellById(e);
    if (i && i instanceof FQ) {
      const {
        bottomToolbarGap: r
      } = this._notebookOptions.computeBottomToolbarDimensions(this.viewModel?.viewType);
      this._debug("updateMarkdownCellHeight", i.handle, t + r, n), i.renderedMarkdownHeight = t;
    }
  }
  _setMarkupCellEditState(e, t) {
    const n = this._getCellById(e);
    n instanceof FQ && (this.revealInView(n), n.updateEditState(t, "setMarkdownCellEditState"));
  }
  _didStartDragMarkupCell(e, t) {
    const n = this._getCellById(e);
    if (n instanceof FQ) {
      const i = this._list.webviewElement ? -parseInt(this._list.webviewElement.domNode.style.top, 10) : 0;
      this._dndController?.startExplicitDrag(n, t.dragOffsetY - i);
    }
  }
  _didDragMarkupCell(e, t) {
    const n = this._getCellById(e);
    if (n instanceof FQ) {
      const i = this._list.webviewElement ? -parseInt(this._list.webviewElement.domNode.style.top, 10) : 0;
      this._dndController?.explicitDrag(n, t.dragOffsetY - i);
    }
  }
  _didDropMarkupCell(e, t) {
    const n = this._getCellById(e);
    if (n instanceof FQ) {
      const i = this._list.webviewElement ? -parseInt(this._list.webviewElement.domNode.style.top, 10) : 0;
      t.dragOffsetY -= i, this._dndController?.explicitDrop(n, t);
    }
  }
  _didEndDragMarkupCell(e) {
    const t = this._getCellById(e);
    t instanceof FQ && this._dndController?.endExplicitDrag(t);
  }
  _didResizeOutput(e) {
    const t = this._getCellById(e);
    t && this._onDidResizeOutputEmitter.fire(t);
  }
  _updatePerformanceMetadata(e, t, n, i) {
    if (!this.hasModel()) return;
    const r = this._getCellById(e),
      s = r ? this.getCellIndex(r) : void 0;
    if (r?.internalMetadata.executionId === t && s !== void 0) {
      const o = r.internalMetadata.renderDuration || {};
      o[i] = (o[i] ?? 0) + n, this.textModel.applyEdits([{
        editType: 9,
        index: s,
        internalMetadata: {
          executionId: t,
          renderDuration: o
        }
      }], !0, void 0, () => {}, void 0, !1);
    }
  }
  getContribution(e) {
    return this._contributions.get(e) || null;
  }
  dispose() {
    this._isDisposed = !0, this._webview?.dispose(), this._webview = null, this._layoutDisposables.dispose(), this.notebookEditorService.removeNotebookEditor(this), Oo(this._contributions.values()), this._contributions.clear(), this._localStore.clear(), this._localCellStateListeners.clearAndDisposeAll(), this._list.dispose(), this._listTopCellToolbar?.dispose(), this._overlayContainer.remove(), this.viewModel?.dispose(), this._renderedEditors.clear(), this._baseCellEditorOptions.forEach(e => e.dispose()), this._baseCellEditorOptions.clear(), this._notebookOverviewRulerContainer.remove(), super.dispose(), this._webview = null, this._webviewResolvePromise = null, this._webviewTransparentCover = null, this._dndController = null, this._listTopCellToolbar = null, this._notebookViewModel = void 0, this._cellContextKeyManager = null, this._notebookTopToolbar = null, this._list = null, this._listViewInfoAccessor = null, this._pendingLayouts = null, this._listDelegate = null;
  }
  toJSON() {
    return {
      notebookUri: this.viewModel?.uri
    };
  }