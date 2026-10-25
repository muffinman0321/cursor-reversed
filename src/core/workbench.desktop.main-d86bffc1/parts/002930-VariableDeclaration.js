var cek = 20,
  Pka = class extends GW {
    constructor(e, t, n, i) {
      super(i), this.notebookEditor = e, this.width = t, this._diffElementViewModels = [], this._lanes = 2, this._renderAnimationFrame = this._register(new on()), this._insertColor = null, this._removeColor = null, this._insertColorHex = null, this._removeColorHex = null, this._disposables = this._register(new We()), this._domNode = x_(document.createElement("canvas")), this._domNode.setPosition("relative"), this._domNode.setLayerHinting(!0), this._domNode.setContain("strict"), n.appendChild(this._domNode.domNode), this._overviewViewportDomElement = x_(document.createElement("div")), this._overviewViewportDomElement.setClassName("diffViewport"), this._overviewViewportDomElement.setPosition("absolute"), this._overviewViewportDomElement.setWidth(t), n.appendChild(this._overviewViewportDomElement.domNode), this._register(M5.getInstance(Ii(this._domNode.domNode)).onDidChange(() => {
        this._scheduleRender();
      })), this._register(this.themeService.onDidColorThemeChange(r => {
        this.applyColors(r) && this._scheduleRender();
      })), this.applyColors(this.themeService.getColorTheme()), this._register(this.notebookEditor.onDidScroll(() => {
        this._renderOverviewViewport();
      })), this._register(Xp(n, On.POINTER_DOWN, r => {
        this.notebookEditor.delegateVerticalScrollbarPointerDown(r);
      }));
    }
    applyColors(e) {
      const t = e.getColor(Hss) || (e.getColor(fue) || Pbn).transparent(2),
        n = e.getColor(Wss) || (e.getColor(kY) || Lbn).transparent(2),
        i = !t.equals(this._insertColor) || !n.equals(this._removeColor);
      return this._insertColor = t, this._removeColor = n, this._insertColor && (this._insertColorHex = Ri.Format.CSS.formatHexA(this._insertColor)), this._removeColor && (this._removeColorHex = Ri.Format.CSS.formatHexA(this._removeColor)), i;
    }
    layout() {
      this._layoutNow();
    }
    updateViewModels(e, t) {
      this._disposables.clear(), this._diffElementViewModels = e, t && (this._disposables.add(t.onDidChangeLayout(() => {
        this._scheduleRender();
      })), this._disposables.add(t.onDidChangeCellLayout(() => {
        this._scheduleRender();
      }))), this._scheduleRender();
    }
    _scheduleRender() {
      this._renderAnimationFrame.value || (this._renderAnimationFrame.value = w9e(Ii(this._domNode.domNode), this._onRenderScheduled.bind(this), 16));
    }
    _onRenderScheduled() {
      this._renderAnimationFrame.clear(), this._layoutNow();
    }
    _layoutNow() {
      const t = this.notebookEditor.getLayoutInfo().height,
        n = this._diffElementViewModels.map(s => s.totalHeight).reduce((s, o) => s + o, 0),
        i = M5.getInstance(Ii(this._domNode.domNode)).value;
      this._domNode.setWidth(this.width), this._domNode.setHeight(t), this._domNode.domNode.width = this.width * i, this._domNode.domNode.height = t * i;
      const r = this._domNode.domNode.getContext("2d");
      r.clearRect(0, 0, this.width * i, t * i), this._renderCanvas(r, this.width * i, t * i, n * i, i), this._renderOverviewViewport();
    }
    _renderOverviewViewport() {
      const e = this._computeOverviewViewport();
      e ? (this._overviewViewportDomElement.setTop(e.top), this._overviewViewportDomElement.setHeight(e.height)) : (this._overviewViewportDomElement.setTop(0), this._overviewViewportDomElement.setHeight(0));
    }
    _computeOverviewViewport() {
      const e = this.notebookEditor.getLayoutInfo();
      if (!e) return null;
      const t = this.notebookEditor.getScrollTop(),
        n = this.notebookEditor.getScrollHeight(),
        i = Math.max(0, e.height),
        r = Math.max(0, i - 0),
        s = e.height,
        o = Math.round(Math.max(cek, Math.floor(s * r / n))),
        a = (r - o) / (n - s),
        c = Math.round(t * a);
      return {
        height: o,
        top: c
      };
    }
    _renderCanvas(e, t, n, i, r) {
      if (!this._insertColorHex || !this._removeColorHex) return;
      const s = t / this._lanes;
      let o = 0;
      for (let a = 0; a < this._diffElementViewModels.length; a++) {
        const c = this._diffElementViewModels[a],
          l = Math.round(c.totalHeight / i * r * n);
        switch (c.type) {
          case "insert":
            e.fillStyle = this._insertColorHex, e.fillRect(s, o, s, l);
            break;
          case "delete":
            e.fillStyle = this._removeColorHex, e.fillRect(0, o, s, l);
            break;
          case "unchanged":
          case "unchangedMetadata":
            break;
          case "modified":
          case "modifiedMetadata":
            e.fillStyle = this._removeColorHex, e.fillRect(0, o, s, l), e.fillStyle = this._insertColorHex, e.fillRect(s, o, s, l);
            break;
        }
        o += l;
      }
    }
  };
Pka = re([C(3, Gr)], Pka), I(), Ct(), we(), hi(), rZt(), dd(), gn(), I();
function SEm(e, t, n) {
  const i = n.cellsDiff.changes,
    r = [];
  let s = 0,
    o = 0,
    a = -1;
  for (let c = 0; c < i.length; c++) {
    const l = i[c];
    for (let h = 0; h < l.originalStart - s; h++) {
      const p = e.cells[s + h],
        g = t.cells[o + h];
      p.getHashValue() === g.getHashValue() ? r.push({
        originalCellIndex: s + h,
        modifiedCellIndex: o + h,
        type: "unchanged"
      }) : (a === -1 && (a = r.length), r.push({
        originalCellIndex: s + h,
        modifiedCellIndex: o + h,
        type: "modified"
      }));
    }
    const u = lek(l, e, t);
    u.length && a === -1 && (a = r.length), r.push(...u), s = l.originalStart + l.originalLength, o = l.modifiedStart + l.modifiedLength;
  }
  for (let c = s; c < e.cells.length; c++) r.push({
    originalCellIndex: c,
    modifiedCellIndex: c - s + o,
    type: "unchanged"
  });
  return {
    cellDiffInfo: r,
    firstChangeIndex: a
  };
}
function lek(e, t, n) {
  const i = [],
    r = Math.min(e.originalLength, e.modifiedLength);
  for (let s = 0; s < r; s++) {
    const o = t.cells[e.originalStart + s],
      a = n.cells[e.modifiedStart + s];
    if (o.cellKind !== a.cellKind) i.push({
      originalCellIndex: e.originalStart + s,
      type: "delete"
    }), i.push({
      modifiedCellIndex: e.modifiedStart + s,
      type: "insert"
    });else {
      const c = o.equal(a);
      i.push({
        originalCellIndex: e.originalStart + s,
        modifiedCellIndex: e.modifiedStart + s,
        type: c ? "unchanged" : "modified"
      });
    }
  }
  for (let s = r; s < e.originalLength; s++) i.push({
    originalCellIndex: e.originalStart + s,
    type: "delete"
  });
  for (let s = r; s < e.modifiedLength; s++) i.push({
    modifiedCellIndex: e.modifiedStart + s,
    type: "insert"
  });
  return i;
}
var kEm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  wEm = e => {
    throw TypeError(e);
  },
  uek = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && wEm("Object expected");
      var i, r;
      n && (i = t[kEm("asyncDispose")]), i === void 0 && (i = t[kEm("dispose")], n && (r = i)), typeof i != "function" && wEm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  dek = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  CEm = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this.model = e, this.notebookEditorWorkerService = t, this.configurationService = n, this.eventDispatcher = i, this.notebookService = r, this.diffEditorHeightCalculator = s, this.fontInfo = o, this.excludeUnchangedPlaceholder = a, this.placeholderAndRelatedCells = new Map(), this._items = [], this._onDidChangeItems = this._register(new be()), this.onDidChangeItems = this._onDidChangeItems.event, this.disposables = this._register(new We()), this._onDidChange = this._register(new be()), this.diffEditorItems = [], this.onDidChange = this._onDidChange.event, this.originalCellViewModels = [], this.hideOutput = this.model.modified.notebook.transientOptions.transientOutputs || this.configurationService.getValue("notebook.diff.ignoreOutputs"), this.ignoreMetadata = this.configurationService.getValue("notebook.diff.ignoreMetadata"), this._register(this.configurationService.onDidChangeConfiguration(c => {
        let l = !1,
          u = !1;
        if (c.affectsConfiguration("notebook.diff.ignoreMetadata")) {
          const h = this.configurationService.getValue("notebook.diff.ignoreMetadata");
          h !== void 0 && this.ignoreMetadata !== h && (this.ignoreMetadata = h, l = !0, u = !0);
        }
        if (c.affectsConfiguration("notebook.diff.ignoreOutputs")) {
          const h = this.configurationService.getValue("notebook.diff.ignoreOutputs");
          h !== void 0 && this.hideOutput !== (h || this.model.modified.notebook.transientOptions.transientOutputs) && (this.hideOutput = h || !!this.model.modified.notebook.transientOptions.transientOutputs, l = !0);
        }
        u && this.toggleNotebookMetadata(), l && this._onDidChange.fire();
      }));
    }
    get items() {
      return this._items;
    }
    get value() {
      return this.diffEditorItems.filter(e => e.type !== "placeholder").filter(e => this._includeUnchanged ? !0 : e instanceof NYn || e instanceof Knn || e instanceof Ynn ? !(e.type === "unchanged" && e.containerType === "unchanged") : !0).filter(e => e instanceof Ynn ? !this.hideOutput : !0).filter(e => e instanceof Knn ? !this.ignoreMetadata : !0);
    }
    get hasUnchangedCells() {
      return this._hasUnchangedCells === !0;
    }
    get includeUnchanged() {
      return this._includeUnchanged === !0;
    }
    set includeUnchanged(e) {
      this._includeUnchanged = e, this._onDidChange.fire();
    }
    dispose() {
      this.clear(), super.dispose();
    }
    clear() {
      this.disposables.clear(), Oo(Array.from(this.placeholderAndRelatedCells.keys())), this.placeholderAndRelatedCells.clear(), Oo(this.originalCellViewModels), this.originalCellViewModels = [], Oo(this._items), this._items.splice(0, this._items.length);
    }
    async computeDiff(e) {
      const t = await Pk(this.notebookEditorWorkerService.computeDiff(this.model.original.resource, this.model.modified.resource), e);
      if (!t || e.isCancellationRequested) return;
      hek(this.model.original.notebook, this.model.modified.notebook, t.cellsDiff);
      const {
        cellDiffInfo: n,
        firstChangeIndex: i
      } = SEm(this.model.original.notebook, this.model.modified.notebook, t);
      if (!pek(n, this.originalCellViewModels, this.model)) {
        if (await Pk(this.updateViewModels(n, t.metadataChanged, i), e), e.isCancellationRequested) return;
        this.updateDiffEditorItems();
      }
    }
    toggleNotebookMetadata() {
      this.notebookMetadataViewModel && (this.ignoreMetadata ? this._items.length && this._items[0] === this.notebookMetadataViewModel && (this._items.splice(0, 1), this._onDidChangeItems.fire({
        start: 0,
        deleteCount: 1,
        elements: []
      })) : (!this._items.length || this._items[0] !== this.notebookMetadataViewModel) && (this._items.splice(0, 0, this.notebookMetadataViewModel), this._onDidChangeItems.fire({
        start: 0,
        deleteCount: 0,
        elements: [this.notebookMetadataViewModel]
      })));
    }
    updateDiffEditorItems() {
      this.diffEditorItems = [];
      const e = this.model.original.resource,
        t = this.model.modified.resource;
      this._hasUnchangedCells = !1, this.items.forEach(n => {
        switch (n.type) {
          case "delete":
            {
              this.diffEditorItems.push(new NYn(n.original.uri, void 0, n.type, n.type));
              const i = vm.generateCellPropertyUri(e, n.original.handle, ft.vscodeNotebookCellMetadata);
              this.diffEditorItems.push(new Knn(i, void 0, n.type, n.type));
              const r = vm.generateCellPropertyUri(e, n.original.handle, ft.vscodeNotebookCellOutput);
              this.diffEditorItems.push(new Ynn(r, void 0, n.type, n.type));
              break;
            }
          case "insert":
            {
              this.diffEditorItems.push(new NYn(void 0, n.modified.uri, n.type, n.type));
              const i = vm.generateCellPropertyUri(t, n.modified.handle, ft.vscodeNotebookCellMetadata);
              this.diffEditorItems.push(new Knn(void 0, i, n.type, n.type));
              const r = vm.generateCellPropertyUri(t, n.modified.handle, ft.vscodeNotebookCellOutput);
              this.diffEditorItems.push(new Ynn(void 0, r, n.type, n.type));
              break;
            }
          case "modified":
            {
              const i = n.checkIfInputModified() ? n.type : "unchanged",
                r = n.checkIfInputModified() || n.checkMetadataIfModified() || n.checkIfOutputsModified() ? n.type : "unchanged";
              this.diffEditorItems.push(new NYn(n.original.uri, n.modified.uri, i, r));
              const s = vm.generateCellPropertyUri(e, n.original.handle, ft.vscodeNotebookCellMetadata),
                o = vm.generateCellPropertyUri(t, n.modified.handle, ft.vscodeNotebookCellMetadata);
              this.diffEditorItems.push(new Knn(s, o, n.checkMetadataIfModified() ? n.type : "unchanged", r));
              const a = vm.generateCellPropertyUri(e, n.original.handle, ft.vscodeNotebookCellOutput),
                c = vm.generateCellPropertyUri(t, n.modified.handle, ft.vscodeNotebookCellOutput);
              this.diffEditorItems.push(new Ynn(a, c, n.checkIfOutputsModified() ? n.type : "unchanged", r));
              break;
            }
          case "unchanged":
            {
              this._hasUnchangedCells = !0, this.diffEditorItems.push(new NYn(n.original.uri, n.modified.uri, n.type, n.type));
              const i = vm.generateCellPropertyUri(e, n.original.handle, ft.vscodeNotebookCellMetadata),
                r = vm.generateCellPropertyUri(t, n.modified.handle, ft.vscodeNotebookCellMetadata);
              this.diffEditorItems.push(new Knn(i, r, n.type, n.type));
              const s = vm.generateCellPropertyUri(e, n.original.handle, ft.vscodeNotebookCellOutput),
                o = vm.generateCellPropertyUri(t, n.modified.handle, ft.vscodeNotebookCellOutput);
              this.diffEditorItems.push(new Ynn(s, o, n.type, n.type));
              break;
            }
        }
      }), this._onDidChange.fire();
    }
    async updateViewModels(e, t, n) {
      const i = await this.createDiffViewModels(e, t),
        r = this._items.length;
      this.clear(), this._items.splice(0, r);
      let s;
      this.originalCellViewModels = i, i.forEach((o, a) => {
        if (o.type === "unchanged" && !this.excludeUnchangedPlaceholder) {
          if (!s) {
            o.displayIconToHideUnmodifiedCells = !0, s = new vQS(o.mainDocumentTextModel, o.editorEventDispatcher, o.initData), this._items.push(s);
            const l = s;
            this.disposables.add(l.onUnfoldHiddenCells(() => {
              const u = this.placeholderAndRelatedCells.get(l);
              if (!Array.isArray(u)) return;
              const h = this._items.indexOf(l);
              this._items.splice(h, 1, ...u), this._onDidChangeItems.fire({
                start: h,
                deleteCount: 1,
                elements: u
              });
            })), this.disposables.add(o.onHideUnchangedCells(() => {
              const u = this.placeholderAndRelatedCells.get(l);
              if (!Array.isArray(u)) return;
              const h = this._items.indexOf(o);
              this._items.splice(h, u.length, l), this._onDidChangeItems.fire({
                start: h,
                deleteCount: u.length,
                elements: [l]
              });
            }));
          }
          const c = this.placeholderAndRelatedCells.get(s) || [];
          c.push(o), this.placeholderAndRelatedCells.set(s, c), s.hiddenCells.push(o);
        } else s = void 0, this._items.push(o);
      }), this._onDidChangeItems.fire({
        start: 0,
        deleteCount: r,
        elements: this._items,
        firstChangeIndex: n
      });
    }
    async createDiffViewModels(e, t) {
      const n = this.model.original.notebook,
        i = this.model.modified.notebook,
        r = {
          metadataStatusHeight: this.configurationService.getValue("notebook.diff.ignoreMetadata") ? 0 : 25,
          outputStatusHeight: this.configurationService.getValue("notebook.diff.ignoreOutputs") || i.transientOptions.transientOutputs ? 0 : 25,
          fontInfo: this.fontInfo
        },
        s = [];
      return this.notebookMetadataViewModel = this._register(new kTm(this.model.original.notebook, this.model.modified.notebook, t ? "modifiedMetadata" : "unchangedMetadata", this.eventDispatcher, r, this.notebookService, this.diffEditorHeightCalculator)), this.ignoreMetadata || (t && (await this.notebookMetadataViewModel.computeHeights()), s.push(this.notebookMetadataViewModel)), (await Promise.all(e.map(async a => {
        switch (a.type) {
          case "delete":
            return new CTm(n, i, n.cells[a.originalCellIndex], void 0, "delete", this.eventDispatcher, r, this.notebookService, this.configurationService, this.diffEditorHeightCalculator, a.originalCellIndex);
          case "insert":
            return new CTm(i, n, void 0, i.cells[a.modifiedCellIndex], "insert", this.eventDispatcher, r, this.notebookService, this.configurationService, this.diffEditorHeightCalculator, a.modifiedCellIndex);
          case "modified":
            {
              var c = [];
              try {
                const h = uek(c, new kFt(new dxe(this.model.modified.notebook, this.model.original.notebook, n.cells[a.originalCellIndex], i.cells[a.modifiedCellIndex], "modified", this.eventDispatcher, r, this.notebookService, this.configurationService, a.originalCellIndex, this.diffEditorHeightCalculator)));
                return await h.value.computeEditorHeights(), h.transferOut();
              } catch (h) {
                var l = h,
                  u = !0;
              } finally {
                dek(c, l, u);
              }
            }
          case "unchanged":
            return new dxe(this.model.modified.notebook, this.model.original.notebook, n.cells[a.originalCellIndex], i.cells[a.modifiedCellIndex], "unchanged", this.eventDispatcher, r, this.notebookService, this.configurationService, a.originalCellIndex, this.diffEditorHeightCalculator);
        }
      }))).forEach(a => s.push(a)), s;
    }
  };
function hek(e, t, n) {
  const i = n.changes;
  for (let r = 0; r < n.changes.length - 1; r++) {
    const s = i[r],
      o = i[r + 1],
      a = s.originalStart,
      c = s.modifiedStart;
    s.originalLength === 1 && s.modifiedLength === 0 && o.originalStart === a + 2 && o.originalLength === 0 && o.modifiedStart === c + 1 && o.modifiedLength === 1 && e.cells[a].getHashValue() === t.cells[c + 1].getHashValue() && e.cells[a + 1].getHashValue() === t.cells[c].getHashValue() && (s.originalStart = a, s.originalLength = 0, s.modifiedStart = c, s.modifiedLength = 1, o.originalStart = a + 1, o.originalLength = 1, o.modifiedStart = c + 2, o.modifiedLength = 0, r++);
  }
}
function pek(e, t, n) {
  if (e.length !== t.length) return !1;
  const i = n.original.notebook,
    r = n.modified.notebook;
  for (let s = 0; s < t.length; s++) {
    const o = e[s],
      a = t[s];
    if (o.type !== a.type) return !1;
    switch (o.type) {
      case "delete":
        {
          if (i.cells[o.originalCellIndex].handle !== a.original?.handle) return !1;
          continue;
        }
      case "insert":
        {
          if (r.cells[o.modifiedCellIndex].handle !== a.modified?.handle) return !1;
          continue;
        }
      default:
        {
          if (i.cells[o.originalCellIndex].handle !== a.original?.handle || r.cells[o.modifiedCellIndex].handle !== a.modified?.handle) return !1;
          continue;
        }
    }
  }
  return !0;
}
var Lka = class extends GEt {
    constructor(e, t, n, i, r, s, o) {
      super(e, t, n, o), this.type = i, this.containerType = r, this.kind = s;
    }
  },
  NYn = class extends Lka {
    constructor(e, t, n, i) {
      super(e, t, t || e, n, i, "Cell", {
        [WRt.key]: "Cell",
        [GRt.key]: n
      });
    }
  },
  Knn = class extends Lka {
    constructor(e, t, n, i) {
      super(e, t, t || e, n, i, "Metadata", {
        [WRt.key]: "Metadata",
        [GRt.key]: n
      });
    }
  },
  Ynn = class extends Lka {
    constructor(e, t, n, i) {
      super(e, t, t || e, n, i, "Output", {
        [WRt.key]: "Output",
        [GRt.key]: n
      });
    }
  };
zw(), I(), WSn(), TD(), jl(), Sn();
var qTr = class {
  constructor(e, t, n, i) {
    this.lineHeight = e, this.textModelResolverService = t, this.editorWorkerService = n, this.configurationService = i;
  }
  async diffAndComputeHeight(e, t) {
    const [n, i] = await Promise.all([this.textModelResolverService.createModelReference(e), this.textModelResolverService.createModelReference(t)]);
    try {
      const r = await this.editorWorkerService.computeDiff(e, t, {
          ignoreTrimWhitespace: !0,
          maxComputationTimeMs: 0,
          computeMoves: !1
        }, "advanced").then(y => y?.changes || []),
        s = this.configurationService.getValue("diffEditor.hideUnchangedRegions.enabled"),
        o = this.configurationService.getValue("diffEditor.hideUnchangedRegions.minimumLineCount"),
        a = this.configurationService.getValue("diffEditor.hideUnchangedRegions.contextLineCount"),
        c = n.object.textEditorModel.getLineCount(),
        l = i.object.textEditorModel.getLineCount(),
        u = s ? j5t.fromDiffs(r, c, l, o ?? 3, a ?? 3) : [],
        h = r.reduce((y, w) => w.original.isEmpty && !w.modified.isEmpty ? y + w.modified.length : !w.original.isEmpty && !w.modified.isEmpty && w.modified.length > w.original.length ? y + w.modified.length - w.original.length : y, 0),
        p = n.object.textEditorModel.getLineCount(),
        g = u.reduce((y, w) => y + w.lineCount, 0),
        v = u.length * gQS,
        b = p + h - g;
      return b * this.lineHeight + lFe(b).top + lFe(b).bottom + v;
    } finally {
      n.dispose(), i.dispose();
    }
  }
  computeHeightFromLines(e) {
    return e * this.lineHeight + lFe(e).top + lFe(e).bottom;
  }
};
qTr = re([C(1, wc), C(2, ZC), C(3, qt)], qTr), $i(), I(), Jt(), we(), Cc(), ni(), nt(), I(), Ct(), we(), Ya(), nt(), I(), we(), Ya(), gn(), TD(), Ar(), jSn(), OSn(), Ab(), Av(), wue(), rr(), I(), we(), nt(), dd(), Qt(), El(), Gl();
var TEm = vn("INotebookOriginalCellModelFactory"),
  Nka = class extends K5e {
    constructor(e, t) {
      super(), this.modelService = e, this._languageService = t;
    }
    createReferencedObject(e, t, n, i, r) {
      const s = `${t.scheme}-chat-edit`,
        o = Ae.from({
          scheme: s,
          fragment: t.fragment,
          path: t.path
        }),
        a = this._languageService.getLanguageIdByLanguageName(i) ? this._languageService.createById(i) : r === eu.Markup ? this._languageService.createById("markdown") : null;
      return this.modelService.createModel(n, a, o);
    }
    destroyReferencedObject(e, t) {
      t.dispose();
    }
  };
Nka = re([C(0, yc), C(1, gc)], Nka);
var Oka = class {
  constructor(e) {
    this._data = e.createInstance(Nka);
  }
  getOrCreate(e, t, n, i) {
    return this._data.acquire(e.toString(), e, t, n, i);
  }
};
Oka = re([C(0, wt)], Oka);
var Fka = class extends We {
  constructor(e, t, n, i, r, s) {
    super(), this.modifiedCell = t, this.originalCell = n, this.editor = i, this._editorWorkerService = r, this.originalCellModelFactory = s, this._viewZones = [], this.throttledDecorator = new qO(50), this.perEditorDisposables = this.add(new We());
    const o = Yp(e.onDidChangeVisibleRanges, () => e.visibleRanges),
      a = Os(c => {
        if (!o.read(c).map(p => e.getCellsInRange(p)).flat().map(p => p.handle).includes(t.handle)) return;
        const h = e.codeEditors.find(p => p[0].handle === t.handle)?.[1];
        if (h?.getModel() === this.modifiedCell.textModel) return h;
      });
    this.add(aw((c, l) => {
      const u = a.read(c);
      this.perEditorDisposables.clear(), u && (l.add(u.onDidChangeModel(() => {
        this.perEditorDisposables.clear();
      })), l.add(u.onDidChangeModelContent(() => {
        this.update(u);
      })), l.add(u.onDidChangeConfiguration(h => {
        (h.hasChanged(52) || h.hasChanged(68)) && this.update(u);
      })), this.update(u));
    }));
  }
  update(e) {
    this.throttledDecorator.trigger(() => this._updateImpl(e));
  }
  async _updateImpl(e) {
    if (this.isDisposed) return;
    if (e.getOption(63)) {
      this.perEditorDisposables.clear();
      return;
    }
    const t = e.getModel();
    if (!t || t !== this.modifiedCell.textModel) {
      this.perEditorDisposables.clear();
      return;
    }
    const n = this.getOrCreateOriginalModel(e);
    if (!n) {
      this.perEditorDisposables.clear();
      return;
    }
    const i = t.getVersionId(),
      r = await this._editorWorkerService.computeDiff(n.uri, t.uri, {
        computeMoves: !0,
        ignoreTrimWhitespace: !1,
        maxComputationTimeMs: Number.MAX_SAFE_INTEGER
      }, "advanced");
    this.isDisposed || (r && !r.identical && this.modifiedCell.textModel && n && t === e.getModel() && e.getModel()?.getVersionId() === i ? this._updateWithDiff(e, n, r, this.modifiedCell.textModel) : this.perEditorDisposables.clear());
  }
  getOrCreateOriginalModel(e) {
    if (!this._originalModel) {
      const t = e.getModel();
      if (!t) return;
      this._originalModel = this.add(this.originalCellModelFactory.getOrCreate(t.uri, this.originalCell.getValue(), t.getLanguageId(), this.modifiedCell.cellKind)).object;
    }
    return this._originalModel;
  }
  _updateWithDiff(e, t, n, i) {
    if (mek(n, this.diffForPreviouslyAppliedDecorators)) return;
    this.perEditorDisposables.clear();
    const r = e.createDecorationsCollection();
    this.perEditorDisposables.add(en(() => {
      e.changeViewZones(h => {
        for (const p of this._viewZones) h.removeZone(p);
      }), this._viewZones = [], r.clear(), this.diffForPreviouslyAppliedDecorators = void 0;
    })), this.diffForPreviouslyAppliedDecorators = n;
    const s = Zd.createDynamic({
        ...n1i,
        stickiness: 1
      }),
      o = Zd.createDynamic({
        ...Cds,
        stickiness: 1
      }),
      a = (h, p) => Zd.createDynamic({
        description: "chat-editing-decoration",
        overviewRuler: {
          color: ese(h),
          position: ME.Left
        },
        minimap: {
          color: ese(p),
          position: 2
        }
      }),
      c = a(lZo, aZo),
      l = a(Avr, cZo),
      u = a(uZo, g3p);
    e.changeViewZones(h => {
      for (const y of this._viewZones) h.removeZone(y);
      this._viewZones = [];
      const p = [],
        g = t.mightContainNonBasicASCII(),
        f = t.mightContainRTL(),
        v = q5t.fromEditor(this.editor),
        b = i.getLineCount();
      for (const y of n.changes) {
        const w = y.original;
        t.tokenization.forceTokenization(Math.max(1, w.endLineNumberExclusive - 1));
        const E = new V5t(w.mapToLineArray(L => t.tokenization.getLineTokens(L)), [], g, f),
          x = [];
        for (const L of y.innerChanges || []) x.push(new JCe(L.originalRange.delta(-(y.original.startLineNumber - 1)), NSn.className, 0)), !(L.originalRange.isEmpty() && L.originalRange.startLineNumber === 1 && L.modifiedRange.endLineNumber === b) && !L.modifiedRange.isEmpty() && p.push({
          range: L.modifiedRange,
          options: s
        });
        const A = x.length === 1 && x[0].range.isEmpty() && y.original.startLineNumber === 1;
        !y.modified.isEmpty && !(A && y.modified.endLineNumberExclusive - 1 === b) && p.push({
          range: y.modified.toInclusiveRange(),
          options: o
        }), y.original.isEmpty ? p.push({
          range: y.modified.toInclusiveRange(),
          options: l
        }) : y.modified.isEmpty ? p.push({
          range: new _t(y.modified.startLineNumber - 1, 1, y.modified.startLineNumber, 1),
          options: u
        }) : p.push({
          range: y.modified.toInclusiveRange(),
          options: c
        });
        const M = document.createElement("div");
        M.className = "chat-editing-original-zone view-lines line-delete monaco-mouse-cursor-text";
        const D = GSn(E, v, x, M);
        if (!A) {
          const L = {
            afterLineNumber: y.modified.startLineNumber - 1,
            heightInLines: D.heightInLines,
            domNode: M,
            ordinal: 50002
          };
          this._viewZones.push(h.addZone(L));
        }
      }
      r.set(p);
    });
  }
};
Fka = re([C(4, ZC), C(5, TEm)], Fka);
function mek(e, t) {
  return e && t ? !(e.changes.length !== t.changes.length || e.moves.length !== t.moves.length || !EEm(e.changes, t.changes) || !e.moves.some((n, i) => {
    const r = t.moves[i];
    return !EEm(n.changes, r.changes) || n.lineRangeMapping.changedLineCount !== r.lineRangeMapping.changedLineCount || !n.lineRangeMapping.modified.equals(r.lineRangeMapping.modified) || !n.lineRangeMapping.original.equals(r.lineRangeMapping.original);
  })) : !e && !t;
}
function EEm(e, t) {
  return !(e.length !== t.length || e.some((n, i) => {
    const r = t[i];
    return !!(n.changedLineCount !== r.changedLineCount || (n.innerChanges || []).length !== (r.innerChanges || []).length || (n.innerChanges || []).some((s, o) => {
      const a = r.innerChanges[o];
      return !s.modifiedRange.equalsRange(a.modifiedRange) || !s.originalRange.equalsRange(a.originalRange);
    }));
  }));
}
I(), r0e(), we(), Ls(), El(), ZYe(), Kg(), Jt(), ID(), nt(), XC(), dn();
var gek = i0e("notebookRenderer", {
    createHTML: e => e
  }),
  Bka = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._notebookEditor = e, this.toolbar = t, this.languageService = n, this.instantiationService = i, this.zoneRemover = this._register(new We()), this.createdViewZones = new Map(), this.deletedCellInfos = new Map();
    }
    getTop(e) {
      const t = this.deletedCellInfos.get(e);
      if (!t) return;
      if (t.previousIndex === -1) return 0;
      const n = this._notebookEditor.getCellsInRange({
        start: t.previousIndex,
        end: t.previousIndex + 1
      });
      if (!n.length) return this._notebookEditor.getLayoutInfo().height + t.offset;
      const i = n[0],
        r = this._notebookEditor.getHeightOfElement(i);
      return this._notebookEditor.getAbsoluteTopOfElement(i) + r + t.offset;
    }
    reveal(e) {
      const t = this.getTop(e);
      if (typeof t == "number") {
        this._notebookEditor.focusContainer(), this._notebookEditor.revealOffsetInCenterIfOutsideViewport(t);
        const n = this.deletedCellInfos.get(e);
        if (n) {
          const i = n.previousIndex === -1 ? 0 : n.previousIndex;
          this._notebookEditor.setFocus({
            start: i,
            end: i
          }), this._notebookEditor.setSelections([{
            start: i,
            end: i
          }]);
        }
      }
    }
    apply(e, t) {
      this.clear();
      let n = -1;
      const i = {
        cells: [],
        index: 0
      };
      e.forEach(r => {
        if (r.type === "delete") {
          const s = t.cells[r.originalCellIndex];
          s && (i.cells.push({
            cell: s,
            originalIndex: r.originalCellIndex,
            previousIndex: n
          }), i.index = n);
        } else i.cells.length && (this._createWidget(i.index + 1, i.cells), i.cells.length = 0), n = r.modifiedCellIndex;
      }), i.cells.length && this._createWidget(i.index + 1, i.cells);
    }
    clear() {
      this.deletedCellInfos.clear(), this.zoneRemover.clear();
    }
    _createWidget(e, t) {
      this._createWidgetImpl(e, t);
    }
    async _createWidgetImpl(e, t) {
      const n = document.createElement("div"),
        i = [],
        r = await Promise.all(t.map(async o => {
          const a = new Uka(this._notebookEditor, this.toolbar, o.cell.getValue(), o.cell.language, n, o.originalIndex, this.languageService, this.instantiationService);
          i.push(a);
          const c = await a.render();
          return this.deletedCellInfos.set(o.originalIndex, {
            height: c,
            previousIndex: o.previousIndex,
            offset: 0
          }), c;
        }));
      Array.from(this.deletedCellInfos.keys()).sort((o, a) => o - a).forEach(o => {
        const a = this.deletedCellInfos.get(o - 1);
        if (a) {
          const c = this.deletedCellInfos.get(o);
          c && (c.offset = a.height + a.offset);
        }
      });
      const s = r.reduce((o, a) => o + a, 0);
      this._notebookEditor.changeViewZones(o => {
        const a = {
            afterModelPosition: e,
            heightInPx: s + 4,
            domNode: n
          },
          c = o.addZone(a);
        o.layoutZone(c), this.createdViewZones.set(e, c);
        const l = this._notebookEditor.deltaCellDecorations([], [{
          viewZoneId: c,
          options: {
            overviewRuler: {
              color: uZo,
              position: W8.Center
            }
          }
        }]);
        this.zoneRemover.add(en(() => {
          this.createdViewZones.get(e) === c && this.createdViewZones.delete(e), this._notebookEditor.isDisposed || (this._notebookEditor.changeViewZones(u => {
            u.removeZone(c), Oo(i);
          }), this._notebookEditor.deltaCellDecorations(l, []));
        }));
      });
    }
  };
Bka = re([C(2, gc), C(3, wt)], Bka);