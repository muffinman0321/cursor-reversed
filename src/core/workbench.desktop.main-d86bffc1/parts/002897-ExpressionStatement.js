Ye(class extends Y4 {
  constructor() {
    super({
      id: uTm,
      title: De(8024, "Select Indentation"),
      f1: !0,
      precondition: he.and(IT, Zx, eie)
    });
  }
  async runWithContext(t, n) {
    await this.showNotebookIndentationPicker(t, n);
  }
  async showNotebookIndentationPicker(t, n) {
    const i = t.get(Vs),
      r = t.get(hn),
      s = t.get(wt),
      o = zv(r.activeEditorPane);
    if (!o || o.isDisposed) return i.pick([{
      label: k(8017, null)
    }]);
    if (o.isReadOnly) return i.pick([{
      label: k(8018, null)
    }]);
    const a = [new eTm(), new nTm(), new rTm(), new cTm(), new oTm()].map(l => ({
      id: l.desc.id,
      label: l.desc.title.toString(),
      run: () => {
        s.invokeFunction(l.run);
      }
    }));
    a.splice(3, 0, {
      type: "separator",
      label: k(8019, null)
    }), a.unshift({
      type: "separator",
      label: k(8020, null)
    });
    const c = await i.pick(a, {
      placeHolder: k(8021, null),
      matchOnDetail: !0
    });
    c && (c.run(), n.notebookEditor.focus());
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: oQS,
      title: k(8022, null),
      keybinding: {
        when: he.and(dv, Zx, he.not(QP)),
        primary: Me.CtrlCmd | ve.Slash,
        weight: 200
      }
    });
  }
  async runWithContext(t, n) {
    const i = t.get(bC);
    n.selectedCells.forEach(async r => {
      const s = await r.resolveTextModel(),
        o = r.commentOptions,
        a = new qMp(i, new Ja(1, 1, s.getLineCount(), s.getLineMaxColumn(s.getLineCount())), s.getOptions().tabSize, 0, o.insertSpace ?? !0, o.ignoreEmptyLines ?? !0, !1),
        c = r.getSelections(),
        l = c.map(h => s._setTrackedRange(null, h, 1));
      Xyn.executeCommands(s, c, [a]);
      const u = l.map(h => s._getTrackedRange(h)).filter(h => !!h).map(h => new Ja(h.startLineNumber, h.startColumn, h.endLineNumber, h.endColumn));
      r.setSelections(u ?? []);
    });
  }
}), I(), ut(), ni(), Lp(), lo(), Xn(), I(), dd();
function MSa(e, t, n = !1) {
  const i = [];
  for (let s = 0; s < t.outputsViewModels.length; s++) {
    const o = t.outputsViewModels[s],
      a = t.model.outputs[s],
      [c, l] = o.resolveMimeTypes(e, void 0),
      u = c[l].mimeType;
    let h = a.outputs.find(g => g.mime === u);
    if ((!h || u.startsWith("image")) && (h = a.outputs.find(g => !g.mime.startsWith("image"))), !h) continue;
    let p = "";
    if (xnt(u)) {
      const {
        text: g,
        count: f
      } = pTm(o);
      p = g, f > 1 && (s += f - 1);
    } else p = gTm(u, h, n);
    i.push(p);
  }
  let r;
  return i.length > 1 ? r = i.map((s, o) => `Cell output ${o + 1} of ${i.length}
${s}`).join(`
`) : r = i[0] ?? "", r;
}
function pTm(e) {
  let t = "";
  const n = e.cellViewModel;
  let i = n.outputsViewModels.indexOf(e),
    r = 0;
  for (; i < n.model.outputs.length;) {
    const o = n.model.outputs[i].outputs.find(a => xnt(a.mime));
    if (!o) break;
    t = t + mTm.decode(o.data.buffer), i = i + 1, r++;
  }
  return {
    text: t.trim(),
    count: r
  };
}
var mTm = new TextDecoder();
function gTm(e, t, n = !1) {
  let i = `${e}`;
  const r = 1e5;
  if (i = mTm.decode(t.data.slice(0, r).buffer), t.data.byteLength > r) i = i + "...(truncated)";else if (e === "application/vnd.code.notebook.error") {
    i = i.replace(/\\u001b\[[0-9;]*m/gi, "");
    try {
      const s = JSON.parse(i);
      !s.stack || n ? i = `${s.name}: ${s.message}` : i = s.stack;
    } catch {}
  }
  return i.trim();
}
async function aQS(e, t, n, i) {
  const r = t.model,
    s = e && DSa.includes(e) ? r.outputs.find(a => a.mime === e) : r.outputs.find(a => DSa.includes(a.mime));
  if (e = s?.mime, !e || !s) return;
  const o = xnt(e) ? pTm(t).text : gTm(e, s);
  try {
    await n.writeText(o);
  } catch (a) {
    i.error(`Failed to copy content: ${a}`);
  }
}
var DSa = ["text/latex", "text/html", "application/vnd.code.notebook.error", "application/vnd.code.notebook.stdout", "application/x.notebook.stdout", "application/x.notebook.stream", "application/vnd.code.notebook.stderr", "application/x.notebook.stderr", "text/plain", "text/markdown", "application/json"];
$i(), Kg(), dd(), dn(), aae();
var fTm = "notebook.cellOutput.copy";
Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.cellOuput.showEmptyOutputs",
      title: k(7994, null),
      menu: {
        id: Le.NotebookOutputToolbar,
        when: he.and(BGe, I1m)
      },
      f1: !1,
      category: Jz
    });
  }
  run(t, n) {
    const i = n.cell;
    if (i && i.cellKind === eu.Code) for (let r = 1; r < i.outputsViewModels.length; r++) i.outputsViewModels[r].visible.get() || (i.outputsViewModels[r].setVisible(!0, !0), i.updateOutputHeight(r, 1, "command"));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: fTm,
      title: k(7995, null),
      menu: {
        id: Le.NotebookOutputToolbar,
        when: BGe
      },
      category: Jz,
      icon: j1m
    });
  }
  getNoteboookEditor(t, n) {
    return n && "notebookEditor" in n ? n.notebookEditor : zv(t.activeEditorPane);
  }
  async run(t, n) {
    const i = this.getNoteboookEditor(t.get(hn), n);
    if (!i) return;
    let r;
    if (n && "outputId" in n && typeof n.outputId == "string" ? r = vTm(n.outputId, i) : n && "outputViewModel" in n && (r = n.outputViewModel), !r) {
      const o = i.getActiveCell();
      if (!o) return;
      o.focusedOutputId !== void 0 ? r = o.outputsViewModels.find(a => a.model.outputId === o.focusedOutputId) : r = o.outputsViewModels.find(a => a.pickedMimeType?.isTrusted);
    }
    if (!r) return;
    const s = r.pickedMimeType?.mimeType;
    if (s?.startsWith("image/")) {
      const o = {
        skipReveal: !0,
        outputId: r.model.outputId,
        altOutputId: r.model.alternativeOutputId
      };
      await i.focusNotebookCell(r.cellViewModel, "output", o), i.copyOutputImage(r);
    } else {
      const o = t.get(Fu),
        a = t.get(Gn);
      aQS(s, r, o, a);
    }
  }
});
function vTm(e, t) {
  const n = t.getViewModel();
  if (n) {
    const i = n.viewCells.filter(r => r.cellKind === eu.Code);
    for (const r of i) {
      const s = r.outputsViewModels.find(o => o.model.outputId === e || o.model.alternativeOutputId === e);
      if (s) return s;
    }
  }
}
var cQS = "notebook.cellOutput.openInTextEditor";
Ye(class extends vt {
  constructor() {
    super({
      id: cQS,
      title: k(7996, null),
      f1: !1,
      category: Jz,
      icon: j1m
    });
  }
  getNoteboookEditor(t, n) {
    return n && "notebookEditor" in n ? n.notebookEditor : zv(t.activeEditorPane);
  }
  async run(t, n) {
    const i = this.getNoteboookEditor(t.get(hn), n),
      r = t.get(XG);
    if (!i) return;
    let s;
    n && "outputId" in n && typeof n.outputId == "string" ? s = vTm(n.outputId, i) : n && "outputViewModel" in n && (s = n.outputViewModel);
    const o = t.get(zs);
    if (s?.model.outputId && i.textModel?.uri) {
      const a = await r.resolve(i.textModel.uri);
      await o.open(vm.generateCellOutputUriWithId(i.textModel.uri, s.model.outputId)), a.dispose();
    }
  }
}), I(), ut(), ni(), dn(), Op(), I(), dn();
var bYn = new Mt("notebookVariableViewEnabled", !1),
  lQS = "notebook.openVariablesView";
Ye(class extends Y4 {
  constructor() {
    super({
      id: lQS,
      title: De(8103, "View Variables"),
      menu: [{
        id: Le.InteractiveToolbar,
        group: "navigation",
        when: he.and(uTr, he.notEquals("jupyter.kernel.isjupyter", !0), bYn)
      }, {
        id: Le.EditorTitle,
        order: -1,
        group: "navigation",
        when: he.and(uTr, he.notEquals("jupyter.kernel.isjupyter", !0), he.notEquals("config.notebook.globalToolbar", !0), bYn)
      }, {
        id: Le.NotebookToolbar,
        order: -1,
        group: "navigation",
        when: he.and(uTr, he.notEquals("jupyter.kernel.isjupyter", !0), he.equals("config.notebook.globalToolbar", !0), bYn)
      }]
    });
  }
  async runWithContext(t, n) {
    t.get(Oc).openView("workbench.notebook.variables", !0);
  }
}), I(), ut(), ni(), Sn(), dn(), Id(), I(), Ct(), t_(), we(), Sse(), I();
var uQS = {
    top: 24,
    bottom: 24
  },
  _Tm = {
    top: 12,
    bottom: 12
  };
function lFe(e) {
  return e === 1 ? uQS : _Tm;
}
var fTr = {
    padding: _Tm,
    scrollBeyondLastLine: !1,
    scrollbar: {
      verticalScrollbarSize: 14,
      horizontal: "auto",
      vertical: "auto",
      useShadows: !0,
      verticalHasArrows: !1,
      horizontalHasArrows: !1,
      alwaysConsumeMouseWheel: !1
    },
    renderLineHighlightOnlyWhenFocus: !0,
    overviewRulerLanes: 0,
    overviewRulerBorder: !1,
    selectOnLineNumbers: !1,
    wordWrap: "off",
    lineNumbers: "off",
    glyphMargin: !0,
    fixedOverflowWidgets: !0,
    minimap: {
      enabled: !1
    },
    renderValidationDecorations: "on",
    renderLineHighlight: "none",
    readOnly: !0
  },
  vTr = {
    ...fTr,
    glyphMargin: !0,
    enableSplitViewResizing: !1,
    renderIndicators: !0,
    renderMarginRevertIcon: !1,
    readOnly: !1,
    isInEmbeddedEditor: !0,
    renderOverviewRuler: !1,
    wordWrap: "off",
    diffWordWrap: "off",
    diffAlgorithm: "advanced",
    renderSideBySide: !0,
    useInlineViewWhenSpaceIsLimited: !1
  };
I(), Ct(), we(), eo(), Aft(), I(), Ct(), we(), Ya(), dd();
var dQS = 0,
  _Tr = class extends Ee {
    constructor(e, t, n) {
      super(), this.cellViewModel = e, this._outputRawData = t, this._notebookService = n, this._onDidResetRendererEmitter = this._register(new be()), this.onDidResetRenderer = this._onDidResetRendererEmitter.event, this.alwaysShow = !1, this.visible = Qo("outputVisible", !1), this.outputHandle = dQS++;
    }
    setVisible(e = !0, t = !1) {
      !e && this.alwaysShow || (t && e && (this.alwaysShow = !0), this.visible.set(e, void 0));
    }
    get model() {
      return this._outputRawData;
    }
    get pickedMimeType() {
      return this._pickedMimeType;
    }
    set pickedMimeType(e) {
      this._pickedMimeType = e;
    }
    hasMultiMimeType() {
      if (this._outputRawData.outputs.length < 2) return !1;
      const e = this._outputRawData.outputs[0].mime;
      return this._outputRawData.outputs.some(t => t.mime !== e);
    }
    resolveMimeTypes(e, t) {
      const n = this._notebookService.getOutputMimeTypeInfo(e, t, this.model),
        i = n.findIndex(r => r.rendererId !== R0t && r.isTrusted);
      return [n, Math.max(i, 0)];
    }
    resetRenderer() {
      this._pickedMimeType = void 0, this.model.bumpVersion(), this._onDidResetRendererEmitter.fire();
    }
    toRawJSON() {
      return {
        outputs: this._outputRawData.outputs
      };
    }
  };
zw();
var bTr = class extends Ee {
  constructor(e, t) {
    super(), this.textModel = e, this._notebookService = t, this._onDidChangeState = this._register(new be()), this._hoveringOutput = !1, this._focusOnOutput = !1, this._focusInputInOutput = !1, this._outputCollection = [], this._outputsTop = null, this._onDidChangeOutputLayout = this._register(new be()), this.onDidChangeOutputLayout = this._onDidChangeOutputLayout.event, this._id = zn(), this._outputViewModels = this.textModel.outputs.map(n => new _Tr(this, n, this._notebookService)), this._register(this.textModel.onDidChangeOutputs(n => {
      this._outputCollection.splice(n.start, n.deleteCount, ...n.newOutputs.map(() => 0)), this._outputViewModels.splice(n.start, n.deleteCount, ...n.newOutputs.map(r => new _Tr(this, r, this._notebookService))).forEach(r => r.dispose()), this._outputsTop = null, this._onDidChangeOutputLayout.fire();
    })), this._outputCollection = new Array(this.textModel.outputs.length);
  }
  get id() {
    return this._id;
  }
  get outputs() {
    return this.textModel.outputs;
  }
  get language() {
    return this.textModel.language;
  }
  get metadata() {
    return this.textModel.metadata;
  }
  get uri() {
    return this.textModel.uri;
  }
  get handle() {
    return this.textModel.handle;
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
  get outputsViewModels() {
    return this._outputViewModels;
  }
  _ensureOutputsTop() {
    if (!this._outputsTop) {
      const e = new Uint32Array(this._outputCollection.length);
      for (let t = 0; t < this._outputCollection.length; t++) e[t] = this._outputCollection[t];
      this._outputsTop = new QBt(e);
    }
  }
  getOutputOffset(e) {
    if (this._ensureOutputsTop(), e >= this._outputCollection.length) throw new Error("Output index out of range!");
    return this._outputsTop.getPrefixSum(e - 1);
  }
  updateOutputHeight(e, t) {
    if (e >= this._outputCollection.length) throw new Error("Output index out of range!");
    this._ensureOutputsTop(), this._outputCollection[e] = t, this._outputsTop.setValue(e, t) && this._onDidChangeOutputLayout.fire();
  }
  getOutputTotalHeight() {
    return this._ensureOutputsTop(), this._outputsTop?.getTotalSum() ?? 0;
  }
  dispose() {
    super.dispose(), this._outputViewModels.forEach(e => {
      e.dispose();
    });
  }
};
bTr = re([C(1, P_)], bTr), I(), Ct(), we();
var PSa = (e => (e[e.LayoutChanged = 1] = "LayoutChanged", e[e.CellLayoutChanged = 2] = "CellLayoutChanged", e))(PSa || {}),
  hQS = class {
    constructor(e, t) {
      this.source = e, this.value = t, this.type = 1;
    }
  },
  bTm = class extends Ee {
    constructor() {
      super(...arguments), this._onDidChangeLayout = this._register(new be()), this.onDidChangeLayout = this._onDidChangeLayout.event, this._onDidChangeCellLayout = this._register(new be()), this.onDidChangeCellLayout = this._onDidChangeCellLayout.event;
    }
    emit(e) {
      for (let t = 0, n = e.length; t < n; t++) {
        const i = e[t];
        switch (i.type) {
          case 1:
            this._onDidChangeLayout.fire(i);
            break;
          case 2:
            this._onDidChangeCellLayout.fire(i);
            break;
        }
      }
    }
  };
I(), dn(), ut();
var C0 = (e => (e[e.Original = 0] = "Original", e[e.Modified = 1] = "Modified", e))(C0 || {}),
  uxe = 16,
  yYn = new Mt("notebook.diffEditor.cell.inputChanged", !1),
  LSa = new Mt("notebook.diffEditor.metadataChanged", !1),
  yTm = "notebook.diffEditor.cell.ignoreWhitespace",
  pQS = new Mt(yTm, !1),
  SYn = new Mt("notebook.diffEditor.cell.property.changed", !1),
  STm = new Mt("notebook.diffEditor.cell.property.expanded", !1),
  mQS = new Mt("notebook.diffEditor.allCollapsed", void 0, k(8137, null)),
  kYn = new Mt("notebook.diffEditor.hasUnchangedCells", void 0, k(8138, null)),
  NSa = new Mt("notebook.diffEditor.unchangedCellsAreHidden", void 0, k(8139, null)),
  WRt = new Mt("notebook.diffEditor.item.kind", void 0, k(8140, null)),
  GRt = new Mt("notebook.diffEditor.item.state", void 0, k(8141, null));
Kg(), dd(), hi();
var yTr = 25,
  gQS = 24,
  fQS = 17,
  tK = (e => (e[e.Expanded = 0] = "Expanded", e[e.Collapsed = 1] = "Collapsed", e))(tK || {}),
  STr = 1440,
  OSa = class extends Ee {
    constructor(e, t, n) {
      super(), this.mainDocumentTextModel = e, this.editorEventDispatcher = t, this.initData = n, this._layoutInfoEmitter = this._register(new be()), this.onDidLayoutChange = this._layoutInfoEmitter.event, this._register(this.editorEventDispatcher.onDidChangeLayout(i => this._layoutInfoEmitter.fire({
        outerWidth: !0
      })));
    }
  },
  vQS = class extends OSa {
    constructor(e, t, n) {
      super(e, t, n), this.type = "placeholder", this.hiddenCells = [], this._unfoldHiddenCells = this._register(new be()), this.onUnfoldHiddenCells = this._unfoldHiddenCells.event, this.renderOutput = !1;
    }
    get totalHeight() {
      return 24 + 2 * uxe;
    }
    getHeight(e) {
      return this.totalHeight;
    }
    layoutChange() {}
    showHiddenCells() {
      this._unfoldHiddenCells.fire();
    }
  },
  kTm = class extends OSa {
    constructor(e, t, n, i, r, s, o) {
      super(e, i, r), this.originalDocumentTextModel = e, this.modifiedDocumentTextModel = t, this.type = n, this.editorHeightCalculator = o, this.renderOutput = !1, this._sourceEditorViewState = null;
      const a = yTr;
      this._layoutInfo = {
        width: 0,
        editorHeight: 0,
        editorMargin: 0,
        metadataHeight: 0,
        cellStatusHeight: a,
        metadataStatusHeight: 0,
        rawOutputHeight: 0,
        outputTotalHeight: 0,
        outputStatusHeight: 0,
        outputMetadataHeight: 0,
        bodyMargin: 32,
        totalHeight: 82 + a + 0,
        layoutState: yB.Uninitialized
      }, this.cellFoldingState = n === "modifiedMetadata" ? 0 : 1, this.originalMetadata = this._register(new k1m(e)), this.modifiedMetadata = this._register(new k1m(t));
    }
    set editorHeight(e) {
      this._layout({
        editorHeight: e
      });
    }
    get editorHeight() {
      throw new Error("Use Cell.layoutInfo.editorHeight");
    }
    set editorMargin(e) {
      this._layout({
        editorMargin: e
      });
    }
    get editorMargin() {
      throw new Error("Use Cell.layoutInfo.editorMargin");
    }
    get layoutInfo() {
      return this._layoutInfo;
    }
    get totalHeight() {
      return this.layoutInfo.totalHeight;
    }
    async computeHeights() {
      if (this.type === "unchangedMetadata") this.editorHeight = this.editorHeightCalculator.computeHeightFromLines(this.originalMetadata.textBuffer.getLineCount());else {
        const e = this.originalMetadata.uri,
          t = this.modifiedMetadata.uri;
        this.editorHeight = await this.editorHeightCalculator.diffAndComputeHeight(e, t);
      }
    }
    layoutChange() {
      this._layout({
        recomputeOutput: !0
      });
    }
    _layout(e) {
      const t = e.width !== void 0 ? e.width : this._layoutInfo.width,
        n = e.editorHeight !== void 0 ? e.editorHeight : this._layoutInfo.editorHeight,
        i = e.editorMargin !== void 0 ? e.editorMargin : this._layoutInfo.editorMargin,
        r = e.cellStatusHeight !== void 0 ? e.cellStatusHeight : this._layoutInfo.cellStatusHeight,
        s = e.bodyMargin !== void 0 ? e.bodyMargin : this._layoutInfo.bodyMargin,
        o = n + i + r + s,
        a = {
          width: t,
          editorHeight: n,
          editorMargin: i,
          metadataHeight: 0,
          cellStatusHeight: r,
          metadataStatusHeight: 0,
          outputTotalHeight: 0,
          outputStatusHeight: 0,
          bodyMargin: s,
          rawOutputHeight: 0,
          outputMetadataHeight: 0,
          totalHeight: o,
          layoutState: yB.Measured
        };
      let c = !1;
      const l = {};
      a.width !== this._layoutInfo.width && (l.width = !0, c = !0), a.editorHeight !== this._layoutInfo.editorHeight && (l.editorHeight = !0, c = !0), a.editorMargin !== this._layoutInfo.editorMargin && (l.editorMargin = !0, c = !0), a.cellStatusHeight !== this._layoutInfo.cellStatusHeight && (l.cellStatusHeight = !0, c = !0), a.bodyMargin !== this._layoutInfo.bodyMargin && (l.bodyMargin = !0, c = !0), a.totalHeight !== this._layoutInfo.totalHeight && (l.totalHeight = !0, c = !0), c && (this._layoutInfo = a, this._fireLayoutChangeEvent(l));
    }
    getHeight(e) {
      if (this._layoutInfo.layoutState === yB.Uninitialized) {
        const t = this.cellFoldingState === 1 ? 0 : this.computeInputEditorHeight(e);
        return this._computeTotalHeight(t);
      } else return this._layoutInfo.totalHeight;
    }
    _computeTotalHeight(e) {
      return e + this._layoutInfo.editorMargin + this._layoutInfo.metadataHeight + this._layoutInfo.cellStatusHeight + this._layoutInfo.metadataStatusHeight + this._layoutInfo.outputTotalHeight + this._layoutInfo.outputStatusHeight + this._layoutInfo.outputMetadataHeight + this._layoutInfo.bodyMargin;
    }
    computeInputEditorHeight(e) {
      return this.editorHeightCalculator.computeHeightFromLines(Math.max(this.originalMetadata.textBuffer.getLineCount(), this.modifiedMetadata.textBuffer.getLineCount()));
    }
    _fireLayoutChangeEvent(e) {
      this._layoutInfoEmitter.fire(e), this.editorEventDispatcher.emit([{
        type: PSa.CellLayoutChanged,
        source: this._layoutInfo
      }]);
    }
    getComputedCellContainerWidth(e, t, n) {
      return n ? e.width - 2 * uxe + (t ? hN.ENTIRE_DIFF_OVERVIEW_WIDTH : 0) - 2 : (e.width - 2 * uxe + (t ? hN.ENTIRE_DIFF_OVERVIEW_WIDTH : 0)) / 2 - 18 - 2;
    }
    getSourceEditorViewState() {
      return this._sourceEditorViewState;
    }
    saveSpirceEditorViewState(e) {
      this._sourceEditorViewState = e;
    }
  },
  wTm = class extends OSa {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(e, r, s), this.type = i, this.index = a, this.configurationService = c, this.diffEditorHeightCalculator = l, this._stateChangeEmitter = this._register(new be()), this.onDidStateChange = this._stateChangeEmitter.event, this._hideUnchangedCells = this._register(new be()), this.onHideUnchangedCells = this._hideUnchangedCells.event, this._renderOutput = !0, this._sourceEditorViewState = null, this._outputEditorViewState = null, this._metadataEditorViewState = null, this.original = t ? this._register(new bTr(t, o)) : void 0, this.modified = n ? this._register(new bTr(n, o)) : void 0;
      const u = this._estimateEditorHeight(s.fontInfo),
        h = yTr;
      this._layoutInfo = {
        width: 0,
        editorHeight: u,
        editorMargin: 0,
        metadataHeight: 0,
        cellStatusHeight: h,
        metadataStatusHeight: this.ignoreMetadata ? 0 : yTr,
        rawOutputHeight: 0,
        outputTotalHeight: 0,
        outputStatusHeight: this.ignoreOutputs ? 0 : yTr,
        outputMetadataHeight: 0,
        bodyMargin: 32,
        totalHeight: 82 + h + u,
        layoutState: yB.Uninitialized
      }, this.cellFoldingState = n?.getTextBufferHash() !== t?.getTextBufferHash() ? 0 : 1, this.metadataFoldingState = 1, this.outputFoldingState = 1;
    }
    hideUnchangedCells() {
      this._hideUnchangedCells.fire();
    }
    set rawOutputHeight(e) {
      this._layout({
        rawOutputHeight: Math.min(STr, e)
      });
    }
    get rawOutputHeight() {
      throw new Error("Use Cell.layoutInfo.rawOutputHeight");
    }
    set outputStatusHeight(e) {
      this._layout({
        outputStatusHeight: e
      });
    }
    get outputStatusHeight() {
      throw new Error("Use Cell.layoutInfo.outputStatusHeight");
    }
    set outputMetadataHeight(e) {
      this._layout({
        outputMetadataHeight: e
      });
    }
    get outputMetadataHeight() {
      throw new Error("Use Cell.layoutInfo.outputStatusHeight");
    }
    set editorHeight(e) {
      this._layout({
        editorHeight: e
      });
    }
    get editorHeight() {
      throw new Error("Use Cell.layoutInfo.editorHeight");
    }
    set editorMargin(e) {
      this._layout({
        editorMargin: e
      });
    }
    get editorMargin() {
      throw new Error("Use Cell.layoutInfo.editorMargin");
    }
    set metadataStatusHeight(e) {
      this._layout({
        metadataStatusHeight: e
      });
    }
    get metadataStatusHeight() {
      throw new Error("Use Cell.layoutInfo.outputStatusHeight");
    }
    set metadataHeight(e) {
      this._layout({
        metadataHeight: e
      });
    }
    get metadataHeight() {
      throw new Error("Use Cell.layoutInfo.metadataHeight");
    }
    set renderOutput(e) {
      this._renderOutput = e, this._layout({
        recomputeOutput: !0
      }), this._stateChangeEmitter.fire({
        renderOutput: this._renderOutput
      });
    }
    get renderOutput() {
      return this._renderOutput;
    }
    get layoutInfo() {
      return this._layoutInfo;
    }
    get totalHeight() {
      return this.layoutInfo.totalHeight;
    }
    get ignoreOutputs() {
      return this.configurationService.getValue("notebook.diff.ignoreOutputs") || !!this.mainDocumentTextModel?.transientOptions.transientOutputs;
    }
    get ignoreMetadata() {
      return this.configurationService.getValue("notebook.diff.ignoreMetadata");
    }
    layoutChange() {
      this._layout({
        recomputeOutput: !0
      });
    }
    _estimateEditorHeight(e) {
      const t = e?.lineHeight ?? 17;
      switch (this.type) {
        case "unchanged":
        case "insert":
          {
            const n = this.modified.textModel.textBuffer.getLineCount();
            return n * t + lFe(n).top + lFe(n).bottom;
          }
        case "delete":
        case "modified":
          {
            const n = this.original.textModel.textBuffer.getLineCount();
            return n * t + lFe(n).top + lFe(n).bottom;
          }
      }
    }
    _layout(e) {
      const t = e.width !== void 0 ? e.width : this._layoutInfo.width,
        n = e.editorHeight !== void 0 ? e.editorHeight : this._layoutInfo.editorHeight,
        i = e.editorMargin !== void 0 ? e.editorMargin : this._layoutInfo.editorMargin,
        r = e.metadataHeight !== void 0 ? e.metadataHeight : this._layoutInfo.metadataHeight,
        s = e.cellStatusHeight !== void 0 ? e.cellStatusHeight : this._layoutInfo.cellStatusHeight,
        o = e.metadataStatusHeight !== void 0 ? e.metadataStatusHeight : this._layoutInfo.metadataStatusHeight,
        a = e.rawOutputHeight !== void 0 ? e.rawOutputHeight : this._layoutInfo.rawOutputHeight,
        c = e.outputStatusHeight !== void 0 ? e.outputStatusHeight : this._layoutInfo.outputStatusHeight,
        l = e.bodyMargin !== void 0 ? e.bodyMargin : this._layoutInfo.bodyMargin,
        u = e.outputMetadataHeight !== void 0 ? e.outputMetadataHeight : this._layoutInfo.outputMetadataHeight,
        h = this.ignoreOutputs ? 0 : e.recomputeOutput || e.rawOutputHeight !== void 0 || e.outputMetadataHeight !== void 0 ? this._getOutputTotalHeight(a, u) : this._layoutInfo.outputTotalHeight,
        p = n + i + s + r + o + h + c + l,
        g = {
          width: t,
          editorHeight: n,
          editorMargin: i,
          metadataHeight: r,
          cellStatusHeight: s,
          metadataStatusHeight: o,
          outputTotalHeight: h,
          outputStatusHeight: c,
          bodyMargin: l,
          rawOutputHeight: a,
          outputMetadataHeight: u,
          totalHeight: p,
          layoutState: yB.Measured
        };
      let f = !1;
      const v = {};
      g.width !== this._layoutInfo.width && (v.width = !0, f = !0), g.editorHeight !== this._layoutInfo.editorHeight && (v.editorHeight = !0, f = !0), g.editorMargin !== this._layoutInfo.editorMargin && (v.editorMargin = !0, f = !0), g.metadataHeight !== this._layoutInfo.metadataHeight && (v.metadataHeight = !0, f = !0), g.cellStatusHeight !== this._layoutInfo.cellStatusHeight && (v.cellStatusHeight = !0, f = !0), g.metadataStatusHeight !== this._layoutInfo.metadataStatusHeight && (v.metadataStatusHeight = !0, f = !0), g.outputTotalHeight !== this._layoutInfo.outputTotalHeight && (v.outputTotalHeight = !0, f = !0), g.outputStatusHeight !== this._layoutInfo.outputStatusHeight && (v.outputStatusHeight = !0, f = !0), g.bodyMargin !== this._layoutInfo.bodyMargin && (v.bodyMargin = !0, f = !0), g.outputMetadataHeight !== this._layoutInfo.outputMetadataHeight && (v.outputMetadataHeight = !0, f = !0), g.totalHeight !== this._layoutInfo.totalHeight && (v.totalHeight = !0, f = !0), f && (this._layoutInfo = g, this._fireLayoutChangeEvent(v));
    }
    getHeight(e) {
      if (this._layoutInfo.layoutState === yB.Uninitialized) {
        const t = this.cellFoldingState === 1 ? 0 : this.computeInputEditorHeight(e);
        return this._computeTotalHeight(t);
      } else return this._layoutInfo.totalHeight;
    }
    _computeTotalHeight(e) {
      return e + this._layoutInfo.editorMargin + this._layoutInfo.metadataHeight + this._layoutInfo.cellStatusHeight + this._layoutInfo.metadataStatusHeight + this._layoutInfo.outputTotalHeight + this._layoutInfo.outputStatusHeight + this._layoutInfo.outputMetadataHeight + this._layoutInfo.bodyMargin;
    }
    computeInputEditorHeight(e) {
      const t = Math.max(this.original?.textModel.textBuffer.getLineCount() ?? 1, this.modified?.textModel.textBuffer.getLineCount() ?? 1);
      return this.diffEditorHeightCalculator.computeHeightFromLines(t);
    }
    _getOutputTotalHeight(e, t) {
      return this.outputFoldingState === 1 ? 0 : this.renderOutput ? this.isOutputEmpty() ? 24 : this.getRichOutputTotalHeight() + t : e;
    }
    _fireLayoutChangeEvent(e) {
      this._layoutInfoEmitter.fire(e), this.editorEventDispatcher.emit([{
        type: PSa.CellLayoutChanged,
        source: this._layoutInfo
      }]);
    }
    getComputedCellContainerWidth(e, t, n) {
      return n ? e.width - 2 * uxe + (t ? hN.ENTIRE_DIFF_OVERVIEW_WIDTH : 0) - 2 : (e.width - 2 * uxe + (t ? hN.ENTIRE_DIFF_OVERVIEW_WIDTH : 0)) / 2 - 18 - 2;
    }
    getOutputEditorViewState() {
      return this._outputEditorViewState;
    }
    saveOutputEditorViewState(e) {
      this._outputEditorViewState = e;
    }
    getMetadataEditorViewState() {
      return this._metadataEditorViewState;
    }
    saveMetadataEditorViewState(e) {
      this._metadataEditorViewState = e;
    }
    getSourceEditorViewState() {
      return this._sourceEditorViewState;
    }
    saveSpirceEditorViewState(e) {
      this._sourceEditorViewState = e;
    }
  },
  dxe = class extends wTm {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, n, i, r, s, o, a, l, c, u), this.otherDocumentTextModel = t, this.type = r, this.cellFoldingState = this.modified.textModel.getValue() !== this.original.textModel.getValue() ? 0 : 1, this.metadataFoldingState = 1, this.outputFoldingState = 1, this.checkMetadataIfModified() && (this.metadataFoldingState = 0), this.checkIfOutputsModified() && (this.outputFoldingState = 0), this._register(this.original.onDidChangeOutputLayout(() => {
        this._layout({
          recomputeOutput: !0
        });
      })), this._register(this.modified.onDidChangeOutputLayout(() => {
        this._layout({
          recomputeOutput: !0
        });
      })), this._register(this.modified.textModel.onDidChangeContent(() => {
        if (e.transientOptions.cellContentMetadata) {
          const h = [...Object.keys(e.transientOptions.cellContentMetadata)],
            p = Object.assign({}, this.modified.metadata),
            g = this.original.metadata;
          for (const f of h) f in g && (p[f] = g[f]);
          this.modified.textModel.metadata = p;
        }
      }));
    }
    get originalDocument() {
      return this.otherDocumentTextModel;
    }
    get modifiedDocument() {
      return this.mainDocumentTextModel;
    }
    checkIfInputModified() {
      return this.original.textModel.getTextBufferHash() === this.modified.textModel.getTextBufferHash() ? !1 : {
        reason: "Cell content has changed"
      };
    }
    checkIfOutputsModified() {
      if (this.mainDocumentTextModel.transientOptions.transientOutputs || this.ignoreOutputs) return !1;
      const e = bQS(this.original?.outputs ?? [], this.modified?.outputs ?? []);
      return e === 0 ? !1 : {
        reason: e === 1 ? "Output metadata has changed" : void 0,
        kind: e
      };
    }
    checkMetadataIfModified() {
      return this.ignoreMetadata ? !1 : vC(NRt(this.mainDocumentTextModel.transientOptions.transientCellMetadata, this.original?.metadata || {}, this.original?.language)) !== vC(NRt(this.mainDocumentTextModel.transientOptions.transientCellMetadata, this.modified?.metadata ?? {}, this.modified?.language)) ? {
        reason: void 0
      } : !1;
    }
    updateOutputHeight(e, t, n) {
      e === C0.Original ? this.original.updateOutputHeight(t, n) : this.modified.updateOutputHeight(t, n);
    }
    getOutputOffsetInContainer(e, t) {
      return e === C0.Original ? this.original.getOutputOffset(t) : this.modified.getOutputOffset(t);
    }
    getOutputOffsetInCell(e, t) {
      const n = this.getOutputOffsetInContainer(e, t);
      return this._layoutInfo.editorHeight + this._layoutInfo.editorMargin + this._layoutInfo.metadataHeight + this._layoutInfo.cellStatusHeight + this._layoutInfo.metadataStatusHeight + this._layoutInfo.outputStatusHeight + this._layoutInfo.bodyMargin / 2 + n;
    }
    isOutputEmpty() {
      return this.mainDocumentTextModel.transientOptions.transientOutputs ? !0 : this.checkIfOutputsModified() ? !1 : (this.original?.outputs || []).length === 0;
    }
    getRichOutputTotalHeight() {
      return Math.max(this.original.getOutputTotalHeight(), this.modified.getOutputTotalHeight());
    }
    getNestedCellViewModel(e) {
      return e === C0.Original ? this.original : this.modified;
    }
    getCellByUri(e) {
      return e.toString() === this.original.uri.toString() ? this.original : this.modified;
    }
    computeInputEditorHeight(e) {
      return this.type === "modified" && typeof this.editorHeightWithUnchangedLinesCollapsed == "number" && this.checkIfInputModified() ? this.editorHeightWithUnchangedLinesCollapsed : super.computeInputEditorHeight(e);
    }
    async computeModifiedInputEditorHeight() {
      this.checkIfInputModified() && (this.editorHeightWithUnchangedLinesCollapsed = this._layoutInfo.editorHeight = await this.diffEditorHeightCalculator.diffAndComputeHeight(this.original.uri, this.modified.uri));
    }
    async computeModifiedMetadataEditorHeight() {
      if (this.checkMetadataIfModified()) {
        const e = vm.generateCellPropertyUri(this.originalDocument.uri, this.original.handle, ft.vscodeNotebookCellMetadata),
          t = vm.generateCellPropertyUri(this.modifiedDocument.uri, this.modified.handle, ft.vscodeNotebookCellMetadata);
        this._layoutInfo.metadataHeight = await this.diffEditorHeightCalculator.diffAndComputeHeight(e, t);
      }
    }
    async computeEditorHeights() {
      this.type !== "unchanged" && (await Promise.all([this.computeModifiedInputEditorHeight(), this.computeModifiedMetadataEditorHeight()]));
    }
  },
  CTm = class extends wTm {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, n, i, r, s, o, a, u, c, l), this.otherDocumentTextModel = t, this.type = r, this._register(this.cellViewModel.onDidChangeOutputLayout(() => {
        this._layout({
          recomputeOutput: !0
        });
      }));
    }
    get cellViewModel() {
      return this.type === "insert" ? this.modified : this.original;
    }
    get originalDocument() {
      return this.type === "insert" ? this.otherDocumentTextModel : this.mainDocumentTextModel;
    }
    get modifiedDocument() {
      return this.type === "insert" ? this.mainDocumentTextModel : this.otherDocumentTextModel;
    }
    checkIfInputModified() {
      return {
        reason: "Cell content has changed"
      };
    }
    getNestedCellViewModel(e) {
      return this.type === "insert" ? this.modified : this.original;
    }
    checkIfOutputsModified() {
      return !1;
    }
    checkMetadataIfModified() {
      return !1;
    }
    updateOutputHeight(e, t, n) {
      this.cellViewModel?.updateOutputHeight(t, n);
    }
    getOutputOffsetInContainer(e, t) {
      return this.cellViewModel.getOutputOffset(t);
    }
    getOutputOffsetInCell(e, t) {
      const n = this.cellViewModel.getOutputOffset(t);
      return this._layoutInfo.editorHeight + this._layoutInfo.editorMargin + this._layoutInfo.metadataHeight + this._layoutInfo.cellStatusHeight + this._layoutInfo.metadataStatusHeight + this._layoutInfo.outputStatusHeight + this._layoutInfo.bodyMargin / 2 + n;
    }
    isOutputEmpty() {
      return this.mainDocumentTextModel.transientOptions.transientOutputs ? !0 : (this.original?.outputs || this.modified?.outputs || []).length === 0;
    }
    getRichOutputTotalHeight() {
      return this.cellViewModel?.getOutputTotalHeight() ?? 0;
    }
    getCellByUri(e) {
      return this.cellViewModel;
    }
  };
function _QS(e, t) {
  if (vC(e.metadata) === vC(t.metadata)) return 2;
  for (let n = 0; n < e.outputs.length; n++) {
    const i = e.outputs[n],
      r = t.outputs[n];
    if (i.mime !== r.mime || i.data.buffer.length !== r.data.buffer.length) return 2;
    for (let s = 0; s < i.data.buffer.length; s++) if (i.data.buffer[s] !== r.data.buffer[s]) return 2;
  }
  return 1;
}