var jTr = class extends vEm {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e, t, n, "full", i, r, s, o, a, c, l, u, h, p, g), this.cell = t, this.templateData = n, this._editorViewStateChanged = !1, this.updateBorders();
  }
  init() {}
  styleContainer(e) {
    e.classList.remove("inserted", "removed");
  }
  buildBody() {
    super.buildBody(), this.cell.displayIconToHideUnmodifiedCells ? (this._register(this.templateData.marginOverlay.onAction(() => this.cell.hideUnchangedCells())), this.templateData.marginOverlay.show()) : this.templateData.marginOverlay.hide();
  }
  _disposeMetadata() {
    this.cell.metadataStatusHeight = 0, this.cell.metadataHeight = 0, this.templateData.metadataHeaderContainer.style.display = "none", this.templateData.metadataInfoContainer.style.display = "none", this._metadataEditor = void 0;
  }
  _buildMetadata() {
    this._metadataHeaderContainer = this.templateData.metadataHeaderContainer, this._metadataInfoContainer = this.templateData.metadataInfoContainer, this._metadataHeaderContainer.style.display = "flex", this._metadataInfoContainer.style.display = "block", this._metadataHeaderContainer.innerText = "", this._metadataInfoContainer.innerText = "", this._metadataHeader = this.instantiationService.createInstance(jGe, this.cell, this._metadataHeaderContainer, this.notebookEditor, {
      updateInfoRendering: this.updateMetadataRendering.bind(this),
      checkIfModified: () => this.cell.checkMetadataIfModified(),
      getFoldingState: () => this.cell.metadataFoldingState,
      updateFoldingState: e => {
        this.cell.metadataFoldingState = e;
      },
      unChangedLabel: "Metadata",
      changedLabel: "Metadata changed",
      prefix: "metadata",
      menuId: Le.NotebookDiffCellMetadataTitle
    }), this._metadataLocalDisposable.add(this._metadataHeader), this._metadataHeader.buildHeader();
  }
  _disposeOutput() {
    this._hideOutputsRaw(), this._hideOutputsRenderer(), this._hideOutputsEmptyView(), this.cell.rawOutputHeight = 0, this.cell.outputMetadataHeight = 0, this.cell.outputStatusHeight = 0, this.templateData.outputHeaderContainer.style.display = "none", this.templateData.outputInfoContainer.style.display = "none", this._outputViewContainer = void 0;
  }
  _buildOutput() {
    this.templateData.outputHeaderContainer.style.display = "flex", this.templateData.outputInfoContainer.style.display = "block", this._outputHeaderContainer = this.templateData.outputHeaderContainer, this._outputInfoContainer = this.templateData.outputInfoContainer, this._outputHeaderContainer.innerText = "", this._outputInfoContainer.innerText = "", this.cell.checkIfOutputsModified() ? this._outputInfoContainer.classList.add("modified") : this._outputInfoContainer.classList.remove("modified"), this._outputHeader = this.instantiationService.createInstance(jGe, this.cell, this._outputHeaderContainer, this.notebookEditor, {
      updateInfoRendering: this.updateOutputRendering.bind(this),
      checkIfModified: () => this.cell.checkIfOutputsModified(),
      getFoldingState: () => this.cell.outputFoldingState,
      updateFoldingState: e => {
        this.cell.outputFoldingState = e;
      },
      unChangedLabel: "Outputs",
      changedLabel: "Outputs changed",
      prefix: "output",
      menuId: Le.NotebookDiffCellOutputsTitle
    }), this._outputLocalDisposable.add(this._outputHeader), this._outputHeader.buildHeader();
  }
  _buildOutputRendererContainer() {
    if (!this._outputViewContainer) {
      this._outputViewContainer = Ze(this._outputInfoContainer, ze(".output-view-container")), this._outputEmptyElement = Ze(this._outputViewContainer, ze(".output-empty-view")), this._outputEmptyElement.innerText = "No outputs to render", !this.cell.checkIfOutputsModified() && this.cell.modified.outputs.length === 0 ? this._outputEmptyElement.style.display = "block" : this._outputEmptyElement.style.display = "none", this.cell.layoutChange(), this._register(this.cell.modified.textModel.onDidChangeOutputs(() => {
        !this.cell.checkIfOutputsModified() && this.cell.modified.outputs.length === 0 ? this._outputEmptyElement.style.display = "block" : this._outputEmptyElement.style.display = "none", this._decorate();
      })), this._outputLeftContainer = Ze(this._outputViewContainer, ze(".output-view-container-left")), this._outputRightContainer = Ze(this._outputViewContainer, ze(".output-view-container-right")), this._outputMetadataContainer = Ze(this._outputViewContainer, ze(".output-view-container-metadata"));
      const e = this.cell.checkIfOutputsModified(),
        t = e && e.kind === 1 && this.cell.original.outputs.length === 1 && this.cell.modified.outputs.length === 1 && _QS(this.cell.original.outputs[0], this.cell.modified.outputs[0]) === 1;
      if (e && !t) {
        const n = this.notebookEditor.onDidDynamicOutputRendered(r => {
            r.cell.uri.toString() === this.cell.original.uri.toString() && this.cell.checkIfOutputsModified() && (this.notebookEditor.deltaCellOutputContainerClassNames(C0.Original, this.cell.original.id, ["nb-cellDeleted"], []), n.dispose());
          }),
          i = this.notebookEditor.onDidDynamicOutputRendered(r => {
            r.cell.uri.toString() === this.cell.modified.uri.toString() && this.cell.checkIfOutputsModified() && (this.notebookEditor.deltaCellOutputContainerClassNames(C0.Modified, this.cell.modified.id, ["nb-cellAdded"], []), i.dispose());
          });
        this._register(n), this._register(i);
      }
      if (this._outputLeftView = this.instantiationService.createInstance(Gnn, this.notebookEditor, this.notebookEditor.textModel, this.cell, this.cell.original, C0.Original, this._outputLeftContainer), this._outputLeftView.render(), this._register(this._outputLeftView), this._outputRightView = this.instantiationService.createInstance(Gnn, this.notebookEditor, this.notebookEditor.textModel, this.cell, this.cell.modified, C0.Modified, this._outputRightContainer), this._outputRightView.render(), this._register(this._outputRightView), e && !t && this._decorate(), t) {
        this._outputMetadataContainer.style.top = `${this.cell.layoutInfo.rawOutputHeight}px`, this._outputMetadataEditor = this.instantiationService.createInstance(hN, this._outputMetadataContainer, {
          ...vTr,
          overflowWidgetsDomNode: this.notebookEditor.getOverflowContainerDomNode(),
          readOnly: !0,
          ignoreTrimWhitespace: !1,
          automaticLayout: !1,
          dimension: {
            height: STr,
            width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0)
          }
        }, {
          originalEditor: lct(),
          modifiedEditor: lct()
        }), this._register(this._outputMetadataEditor);
        const n = JSON.stringify(this.cell.original.outputs[0].metadata ?? {}, void 0, "	"),
          i = JSON.stringify(this.cell.modified.outputs[0].metadata ?? {}, void 0, "	"),
          r = this.languageService.createById("json"),
          s = this.modelService.createModel(n, r, void 0, !0),
          o = this.modelService.createModel(i, r, void 0, !0);
        this._outputMetadataEditor.setModel({
          original: s,
          modified: o
        }), this.cell.outputMetadataHeight = this._outputMetadataEditor.getContentHeight(), this._register(this._outputMetadataEditor.onDidContentSizeChange(a => {
          this.cell.outputMetadataHeight = a.contentHeight;
        }));
      }
    }
    this._outputViewContainer.style.display = "block";
  }
  _decorate() {
    this.cell.checkIfOutputsModified() ? (this.notebookEditor.deltaCellOutputContainerClassNames(C0.Original, this.cell.original.id, ["nb-cellDeleted"], []), this.notebookEditor.deltaCellOutputContainerClassNames(C0.Modified, this.cell.modified.id, ["nb-cellAdded"], [])) : (this.notebookEditor.deltaCellOutputContainerClassNames(C0.Original, this.cell.original.id, [], ["nb-cellDeleted"]), this.notebookEditor.deltaCellOutputContainerClassNames(C0.Modified, this.cell.modified.id, [], ["nb-cellAdded"]));
  }
  _showOutputsRenderer() {
    this._outputViewContainer && (this._outputViewContainer.style.display = "block", this._outputLeftView?.showOutputs(), this._outputRightView?.showOutputs(), this._outputMetadataEditor?.layout({
      width: this._editor?.getViewWidth() || this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0),
      height: this.cell.layoutInfo.outputMetadataHeight
    }), this._decorate());
  }
  _hideOutputsRenderer() {
    this._outputViewContainer && (this._outputViewContainer.style.display = "none", this._outputLeftView?.hideOutputs(), this._outputRightView?.hideOutputs());
  }
  updateSourceEditor() {
    this._cellHeaderContainer = this.templateData.cellHeaderContainer, this._cellHeaderContainer.style.display = "flex", this._cellHeaderContainer.innerText = "";
    const e = this.cell.modified;
    this._editorContainer = this.templateData.editorContainer, this._editorContainer.classList.add("diff");
    const t = () => {
      if (this.cell.cellFoldingState === tK.Collapsed) {
        this._editorContainer.style.display = "none", this.cell.editorHeight = 0;
        return;
      }
      const a = e.textModel.textBuffer.getLineCount(),
        c = this.notebookEditor.getLayoutInfo().fontInfo.lineHeight || 17,
        l = this.cell.layoutInfo.editorHeight !== 0 ? this.cell.layoutInfo.editorHeight : this.cell.computeInputEditorHeight(c);
      if (this._editorContainer.style.height = `${l}px`, this._editorContainer.style.display = "block", this._editor) {
        const p = this._editor.getContentHeight();
        p >= 0 && (this.cell.editorHeight = p);
        return;
      }
      this._editor = this.templateData.sourceEditor;
      const u = {
          padding: lFe(a)
        },
        h = this._register(Ika(this.configurationService));
      h.options.enabled && (u.hideUnchangedRegions = h.options), this._editor.updateOptions(u), this._sourceEditorRenderListeners.clear(), this._sourceEditorRenderListeners.add(h.onDidChangeEnablement(() => {
        u.hideUnchangedRegions = h.options, this._editor?.updateOptions(u);
      })), this._editor.layout({
        width: this.notebookEditor.getLayoutInfo().width - 2 * uxe,
        height: l
      }), this._sourceEditorRenderListeners.add(this._editor.onDidContentSizeChange(p => {
        this.cell.cellFoldingState === tK.Expanded && p.contentHeightChanged && this.cell.layoutInfo.editorHeight !== p.contentHeight && (this.cell.editorHeight = p.contentHeight);
      })), this._initializeSourceDiffEditor();
    };
    this._cellHeader = this._register(this.instantiationService.createInstance(jGe, this.cell, this._cellHeaderContainer, this.notebookEditor, {
      updateInfoRendering: () => t(),
      checkIfModified: () => this.cell.modified?.textModel.getTextBufferHash() !== this.cell.original?.textModel.getTextBufferHash() ? {
        reason: void 0
      } : !1,
      getFoldingState: () => this.cell.cellFoldingState,
      updateFoldingState: a => this.cell.cellFoldingState = a,
      unChangedLabel: "Input",
      changedLabel: "Input changed",
      prefix: "input",
      menuId: Le.NotebookDiffCellInputTitle
    })), this._cellHeader.buildHeader(), t();
    const n = this.contextKeyService.createScoped(this.templateData.inputToolbarContainer);
    this._register(n);
    const i = yYn.bindTo(n);
    i.set(this.cell.modified.textModel.getTextBufferHash() !== this.cell.original.textModel.getTextBufferHash());
    const r = pQS.bindTo(n),
      s = this.textConfigurationService.getValue(this.cell.modified.uri, "diffEditor.ignoreTrimWhitespace");
    r.set(s), this._toolbar = this.templateData.toolbar, this._toolbar.context = this.cell;
    const o = () => {
      const a = this.textConfigurationService.getValue(this.cell.modified.uri, "diffEditor.ignoreTrimWhitespace");
      r.set(a);
      const c = this.cell.modified.textModel.getTextBufferHash() !== this.cell.original.textModel.getTextBufferHash();
      if (i.set(c), c) {
        const l = this.menuService.getMenuActions(Le.NotebookDiffCellInputTitle, n, {
            shouldForwardArgs: !0
          }),
          u = HY(l);
        this._toolbar.setActions(u);
      } else this._toolbar.setActions([]);
    };
    this._toolbarListeners.clear(), this._toolbarListeners.add(this.cell.modified.textModel.onDidChangeContent(() => o())), this._toolbarListeners.add(this.textConfigurationService.onDidChangeConfiguration(a => {
      a.affectsConfiguration(this.cell.modified.uri, "diffEditor") && a.affectedKeys.has("diffEditor.ignoreTrimWhitespace") && o();
    })), o();
  }
  async _initializeSourceDiffEditor() {
    const [e, t] = await Promise.all([this.textModelService.createModelReference(this.cell.original.uri), this.textModelService.createModelReference(this.cell.modified.uri)]);
    if (this._register(e), this._register(t), this._isDisposed) {
      e.dispose(), t.dispose();
      return;
    }
    const n = this._register(this._editor.createViewModel({
      original: e.object.textEditorModel,
      modified: t.object.textEditorModel
    }));
    await n.waitForDiff(), this._editor.setModel(n);
    const i = () => {
        this._editorViewStateChanged = !0;
      },
      r = a => {
        (a.scrollTopChanged || a.scrollLeftChanged) && (this._editorViewStateChanged = !0);
      };
    this.updateEditorOptionsForWhitespace(), this._register(this._editor.getOriginalEditor().onDidChangeCursorSelection(i)), this._register(this._editor.getOriginalEditor().onDidScrollChange(r)), this._register(this._editor.getModifiedEditor().onDidChangeCursorSelection(i)), this._register(this._editor.getModifiedEditor().onDidScrollChange(r));
    const s = this.cell.getSourceEditorViewState();
    s && this._editor.restoreViewState(s);
    const o = this._editor.getContentHeight();
    this.cell.editorHeight = o;
  }
  updateEditorOptionsForWhitespace() {
    const e = this._editor;
    if (!e) return;
    const t = e.getModel()?.modified.uri || e.getModel()?.original.uri;
    if (!t) return;
    const n = this.textConfigurationService.getValue(t, "diffEditor.ignoreTrimWhitespace");
    e.updateOptions({
      ignoreTrimWhitespace: n
    }), this._whitespaceOptionListener.value = this.textConfigurationService.onDidChangeConfiguration(i => {
      if (i.affectsConfiguration(t, "diffEditor") && i.affectedKeys.has("diffEditor.ignoreTrimWhitespace")) {
        const r = this.textConfigurationService.getValue(t, "diffEditor.ignoreTrimWhitespace");
        e.updateOptions({
          ignoreTrimWhitespace: r
        });
      }
    });
  }
  layout(e) {
    E_(Ii(this._diffEditorContainer), () => {
      e.editorHeight && this._editor && (this._editorContainer.style.height = `${this.cell.layoutInfo.editorHeight}px`, this._editor.layout({
        width: this._editor.getViewWidth(),
        height: this.cell.layoutInfo.editorHeight
      })), e.outerWidth && this._editor && (this._editorContainer.style.height = `${this.cell.layoutInfo.editorHeight}px`, this._editor.layout()), (e.metadataHeight || e.outerWidth) && this._metadataEditorContainer && (this._metadataEditorContainer.style.height = `${this.cell.layoutInfo.metadataHeight}px`, this._metadataEditor?.layout({
        width: this._editor?.getViewWidth() || this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0),
        height: this.cell.layoutInfo.metadataHeight
      })), (e.outputTotalHeight || e.outerWidth) && (this._outputEditorContainer && (this._outputEditorContainer.style.height = `${this.cell.layoutInfo.outputTotalHeight}px`, this._outputEditor?.layout({
        width: this._editor?.getViewWidth() || this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0),
        height: this.cell.layoutInfo.outputTotalHeight
      })), this._outputMetadataContainer && (this._outputMetadataContainer.style.height = `${this.cell.layoutInfo.outputMetadataHeight}px`, this._outputMetadataContainer.style.top = `${this.cell.layoutInfo.outputTotalHeight - this.cell.layoutInfo.outputMetadataHeight}px`, this._outputMetadataEditor?.layout({
        width: this._editor?.getViewWidth() || this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0),
        height: this.cell.layoutInfo.outputMetadataHeight
      }))), this.layoutNotebookCell();
    });
  }
  dispose() {
    this._editor && this._editor.setModel(null), this._editor && this._editorViewStateChanged && this.cell.saveSpirceEditorViewState(this._editor.saveViewState()), super.dispose();
  }
};
jTr = re([C(3, wt), C(4, gc), C(5, yc), C(6, wc), C(7, Jo), C(8, Yr), C(9, pi), C(10, hu), C(11, Tn), C(12, qt), C(13, Fv)], jTr);
var rek = class extends Ee {
    constructor(e) {
      super(), this.container = e, this._nodes = _u("div.diff-hidden-cells", [_u("div.center@content", {
        style: {
          display: "flex"
        }
      }, [ze("a", {
        title: k(8106, null),
        role: "button",
        onclick: () => {
          this._action.fire();
        }
      }, ...bS("$(unfold)"))])]), this._action = this._register(new be()), this.onAction = this._action.event, this._nodes.root.style.display = "none", e.appendChild(this._nodes.root);
    }
    show() {
      this._nodes.root.style.display = "block";
    }
    hide() {
      this._nodes.root.style.display = "none";
    }
    dispose() {
      this.hide(), this.container.removeChild(this._nodes.root), Cp(this._nodes.root), super.dispose();
    }
  },
  bEm = class extends Ee {
    constructor(e) {
      super(), this.container = e, this._nodes = _u("div.diff-hidden-cells", [_u("div.center@content", {
        style: {
          display: "flex"
        }
      }, [ze("a", {
        title: k(8107, null),
        role: "button",
        onclick: () => {
          this._action.fire();
        }
      }, ...bS("$(fold)"))])]), this._action = this._register(new be()), this.onAction = this._action.event, this._nodes.root.style.display = "none", e.appendChild(this._nodes.root);
    }
    show() {
      this._nodes.root.style.display = "block";
    }
    hide() {
      this._nodes.root.style.display = "none";
    }
    dispose() {
      this.hide(), this.container.removeChild(this._nodes.root), Cp(this._nodes.root), super.dispose();
    }
  };
KP(), Sse(), ni(), ka(), tr(), e0e(), yee(), ID(), Hp(), ut(), Cc(), _6e();
var Mka = class {
  constructor(e, t) {
    this.configurationService = t;
    const n = this.configurationService.getValue("editor");
    this.lineHeight = Tue.createFromRawSettings(n, M5.getInstance(e).value).lineHeight;
  }
  getHeight(e) {
    return e.getHeight(this.lineHeight);
  }
  hasDynamicHeight(e) {
    return !1;
  }
  getTemplateId(e) {
    switch (e.type) {
      case "delete":
      case "insert":
        return qnn.TEMPLATE_ID;
      case "modified":
      case "unchanged":
        return znn.TEMPLATE_ID;
      case "placeholder":
        return jnn.TEMPLATE_ID;
      case "modifiedMetadata":
      case "unchangedMetadata":
        return Vnn.TEMPLATE_ID;
    }
  }
};
Mka = re([C(1, qt)], Mka);
var jnn = class {
  constructor(e, t) {
    this.notebookEditor = e, this.instantiationService = t;
  }
  get templateId() {
    return jnn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = ze(".cell-placeholder-body");
    Ze(e, t);
    const n = new We(),
      i = new rek(t),
      r = Ze(t, ze(".contents")),
      s = Ze(r, ze("span.text", {
        title: k(8142, null)
      }));
    return {
      body: t,
      container: e,
      placeholder: s,
      marginOverlay: i,
      elementDisposables: n
    };
  }
  renderElement(e, t, n, i) {
    n.body.classList.remove("left", "right", "full"), n.elementDisposables.add(this.instantiationService.createInstance(iek, e, n));
  }
  disposeTemplate(e) {
    e.container.innerText = "";
  }
  disposeElement(e, t, n) {
    n.elementDisposables.clear();
  }
};
jnn.TEMPLATE_ID = "cell_diff_placeholder", jnn = re([C(1, wt)], jnn);
var Vnn = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this.notebookEditor = e, this.instantiationService = t, this.contextMenuService = n, this.keybindingService = i, this.menuService = r, this.contextKeyService = s, this.notificationService = o, this.themeService = a, this.accessibilityService = c, this.actionBadgeService = l;
  }
  get templateId() {
    return Vnn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = ze(".cell-body");
    Ze(e, t);
    const n = ze(".cell-diff-editor-container");
    Ze(t, n);
    const i = Ze(n, ze(".input-header-container")),
      r = Ze(n, ze(".source-container")),
      {
        editor: s,
        editorContainer: o
      } = this._buildSourceEditor(r),
      a = Ze(r, ze(".editor-input-toolbar-container")),
      c = Ze(a, ze("div.property-toolbar")),
      l = this.instantiationService.createInstance(MI, c, {
        actionViewItemProvider: (y, w) => {
          if (y instanceof iv) return new RYn(y, {
            hoverDelegate: w.hoverDelegate
          }, this.keybindingService, this.notificationService, this.contextKeyService, this.themeService, this.contextMenuService, this.accessibilityService, this.actionBadgeService);
        },
        highlightToggledItems: !0
      }),
      u = Ze(t, ze(".border-container")),
      h = Ze(u, ze(".left-border")),
      p = Ze(u, ze(".right-border")),
      g = Ze(u, ze(".top-border")),
      f = Ze(u, ze(".bottom-border")),
      v = new bEm(t),
      b = new We();
    return {
      body: t,
      container: e,
      diffEditorContainer: n,
      cellHeaderContainer: i,
      sourceEditor: s,
      editorContainer: o,
      inputToolbarContainer: a,
      toolbar: l,
      leftBorder: h,
      rightBorder: p,
      topBorder: g,
      bottomBorder: f,
      marginOverlay: v,
      elementDisposables: b
    };
  }
  _buildSourceEditor(e) {
    return yEm(this.instantiationService, this.notebookEditor, e, {
      readOnly: !0
    });
  }
  renderElement(e, t, n, i) {
    n.body.classList.remove("full"), n.elementDisposables.add(this.instantiationService.createInstance(xka, this.notebookEditor, e, n));
  }
  disposeTemplate(e) {
    e.container.innerText = "", e.sourceEditor.dispose(), e.toolbar?.dispose(), e.elementDisposables.dispose();
  }
  disposeElement(e, t, n) {
    n.toolbar && (n.toolbar.context = void 0), n.elementDisposables.clear();
  }
};
Vnn.TEMPLATE_ID = "notebook_metadata_diff_side_by_side", Vnn = re([C(1, wt), C(2, Jo), C(3, Yr), C(4, hu), C(5, Tn), C(6, pi), C(7, Gr), C(8, Cm), C(9, Sve)], Vnn);
var qnn = class {
  constructor(e, t) {
    this.notebookEditor = e, this.instantiationService = t;
  }
  get templateId() {
    return qnn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = ze(".cell-body");
    Ze(e, t);
    const n = ze(".cell-diff-editor-container");
    Ze(t, n);
    const i = Ze(t, ze(".diagonal-fill")),
      r = Ze(n, ze(".input-header-container")),
      s = Ze(n, ze(".source-container")),
      {
        editor: o,
        editorContainer: a
      } = this._buildSourceEditor(s),
      c = Ze(n, ze(".metadata-header-container")),
      l = Ze(n, ze(".metadata-info-container")),
      u = Ze(n, ze(".output-header-container")),
      h = Ze(n, ze(".output-info-container")),
      p = Ze(t, ze(".border-container")),
      g = Ze(p, ze(".left-border")),
      f = Ze(p, ze(".right-border")),
      v = Ze(p, ze(".top-border")),
      b = Ze(p, ze(".bottom-border"));
    return {
      body: t,
      container: e,
      editorContainer: a,
      diffEditorContainer: n,
      diagonalFill: i,
      cellHeaderContainer: r,
      sourceEditor: o,
      metadataHeaderContainer: c,
      metadataInfoContainer: l,
      outputHeaderContainer: u,
      outputInfoContainer: h,
      leftBorder: g,
      rightBorder: f,
      topBorder: v,
      bottomBorder: b,
      elementDisposables: new We()
    };
  }
  _buildSourceEditor(e) {
    return oek(this.instantiationService, this.notebookEditor, e);
  }
  renderElement(e, t, n, i) {
    switch (n.body.classList.remove("left", "right", "full"), e.type) {
      case "delete":
        n.elementDisposables.add(this.instantiationService.createInstance(Aka, this.notebookEditor, e, n));
        return;
      case "insert":
        n.elementDisposables.add(this.instantiationService.createInstance(Rka, this.notebookEditor, e, n));
        return;
      default:
        break;
    }
  }
  disposeTemplate(e) {
    e.container.innerText = "", e.sourceEditor.dispose(), e.elementDisposables.dispose();
  }
  disposeElement(e, t, n) {
    n.elementDisposables.clear();
  }
};
qnn.TEMPLATE_ID = "cell_diff_single", qnn = re([C(1, wt)], qnn);
var znn = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this.notebookEditor = e, this.instantiationService = t, this.contextMenuService = n, this.keybindingService = i, this.menuService = r, this.contextKeyService = s, this.notificationService = o, this.themeService = a, this.accessibilityService = c, this.actionBadgeService = l;
  }
  get templateId() {
    return znn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = ze(".cell-body");
    Ze(e, t);
    const n = ze(".cell-diff-editor-container");
    Ze(t, n);
    const i = Ze(n, ze(".input-header-container")),
      r = Ze(n, ze(".source-container")),
      {
        editor: s,
        editorContainer: o
      } = this._buildSourceEditor(r),
      a = Ze(r, ze(".editor-input-toolbar-container")),
      c = Ze(a, ze("div.property-toolbar")),
      l = this.instantiationService.createInstance(MI, c, {
        actionViewItemProvider: (A, M) => {
          if (A instanceof iv) return new RYn(A, {
            hoverDelegate: M.hoverDelegate
          }, this.keybindingService, this.notificationService, this.contextKeyService, this.themeService, this.contextMenuService, this.accessibilityService, this.actionBadgeService);
        },
        highlightToggledItems: !0
      }),
      u = Ze(n, ze(".metadata-header-container")),
      h = Ze(n, ze(".metadata-info-container")),
      p = Ze(n, ze(".output-header-container")),
      g = Ze(n, ze(".output-info-container")),
      f = Ze(t, ze(".border-container")),
      v = Ze(f, ze(".left-border")),
      b = Ze(f, ze(".right-border")),
      y = Ze(f, ze(".top-border")),
      w = Ze(f, ze(".bottom-border")),
      E = new bEm(t),
      x = new We();
    return {
      body: t,
      container: e,
      diffEditorContainer: n,
      cellHeaderContainer: i,
      sourceEditor: s,
      editorContainer: o,
      inputToolbarContainer: a,
      toolbar: l,
      metadataHeaderContainer: u,
      metadataInfoContainer: h,
      outputHeaderContainer: p,
      outputInfoContainer: g,
      leftBorder: v,
      rightBorder: b,
      topBorder: y,
      bottomBorder: w,
      marginOverlay: E,
      elementDisposables: x
    };
  }
  _buildSourceEditor(e) {
    return yEm(this.instantiationService, this.notebookEditor, e);
  }
  renderElement(e, t, n, i) {
    switch (n.body.classList.remove("left", "right", "full"), e.type) {
      case "unchanged":
        n.elementDisposables.add(this.instantiationService.createInstance(jTr, this.notebookEditor, e, n));
        return;
      case "modified":
        n.elementDisposables.add(this.instantiationService.createInstance(jTr, this.notebookEditor, e, n));
        return;
      default:
        break;
    }
  }
  disposeTemplate(e) {
    e.container.innerText = "", e.sourceEditor.dispose(), e.toolbar?.dispose(), e.elementDisposables.dispose();
  }
  disposeElement(e, t, n) {
    n.toolbar && (n.toolbar.context = void 0), n.elementDisposables.clear();
  }
};
znn.TEMPLATE_ID = "cell_diff_side_by_side", znn = re([C(1, wt), C(2, Jo), C(3, Yr), C(4, hu), C(5, Tn), C(6, pi), C(7, Gr), C(8, Cm), C(9, Sve)], znn);
var sek = class extends $0i {
    onViewPointer(e) {
      if (N5t(e.browserEvent.target)) {
        const t = typeof e.index > "u" ? [] : [e.index];
        this.list.setFocus(t, e.browserEvent);
      } else super.onViewPointer(e);
    }
  },
  Dka = class extends WV {
    get rowsContainer() {
      return this.view.containerDomNode;
    }
    constructor(e, t, n, i, r, s, o, a, c) {
      super(e, t, n, i, s, r, o, a, c);
    }
    createMouseController(e) {
      return new sek(this);
    }
    getCellViewScrollTop(e) {
      const t = this.indexOf(e);
      return this.view.elementTop(t);
    }
    getScrollHeight() {
      return this.view.scrollHeight;
    }
    triggerScrollFromMouseWheelEvent(e) {
      this.view.delegateScrollFromMouseWheelEvent(e);
    }
    delegateVerticalScrollbarPointerDown(e) {
      this.view.delegateVerticalScrollbarPointerDown(e);
    }
    clear() {
      super.splice(0, this.length);
    }
    updateElementHeight2(e, t) {
      const n = this.indexOf(e),
        i = this.getFocus();
      this.view.updateElementHeight(n, t, i.length ? i[0] : null);
    }
    style(e) {
      const t = this.view.domId;
      this.styleElement || (this.styleElement = pS(this.view.domNode));
      const n = t && `.${t}`,
        i = [];
      e.listBackground && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows { background: ${e.listBackground}; }`), e.listFocusBackground && (i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { background-color: ${e.listFocusBackground}; }`), i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused:hover { background-color: ${e.listFocusBackground}; }`)), e.listFocusForeground && i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { color: ${e.listFocusForeground}; }`), e.listActiveSelectionBackground && (i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { background-color: ${e.listActiveSelectionBackground}; }`), i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected:hover { background-color: ${e.listActiveSelectionBackground}; }`)), e.listActiveSelectionForeground && i.push(`.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { color: ${e.listActiveSelectionForeground}; }`), e.listFocusAndSelectionBackground && i.push(`
				.monaco-drag-image${n},
				.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected.focused { background-color: ${e.listFocusAndSelectionBackground}; }
			`), e.listFocusAndSelectionForeground && i.push(`
				.monaco-drag-image${n},
				.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected.focused { color: ${e.listFocusAndSelectionForeground}; }
			`), e.listInactiveFocusBackground && (i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { background-color:  ${e.listInactiveFocusBackground}; }`), i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused:hover { background-color:  ${e.listInactiveFocusBackground}; }`)), e.listInactiveSelectionBackground && (i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { background-color:  ${e.listInactiveSelectionBackground}; }`), i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected:hover { background-color:  ${e.listInactiveSelectionBackground}; }`)), e.listInactiveSelectionForeground && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { color: ${e.listInactiveSelectionForeground}; }`), e.listHoverBackground && i.push(`.monaco-list${n}:not(.drop-target) > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row:hover:not(.selected):not(.focused) { background-color:  ${e.listHoverBackground}; }`), e.listHoverForeground && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row:hover:not(.selected):not(.focused) { color:  ${e.listHoverForeground}; }`), e.listSelectionOutline && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.selected { outline: 1px dotted ${e.listSelectionOutline}; outline-offset: -1px; }`), e.listFocusOutline && i.push(`
				.monaco-drag-image${n},
				.monaco-list${n}:focus > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { outline: 1px solid ${e.listFocusOutline}; outline-offset: -1px; }
			`), e.listInactiveFocusOutline && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row.focused { outline: 1px dotted ${e.listInactiveFocusOutline}; outline-offset: -1px; }`), e.listHoverOutline && i.push(`.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows > .monaco-list-row:hover { outline: 1px dashed ${e.listHoverOutline}; outline-offset: -1px; }`), e.listDropOverBackground && i.push(`
				.monaco-list${n}.drop-target,
				.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-rows.drop-target,
				.monaco-list${n} > div.monaco-scrollable-element > .monaco-list-row.drop-target { background-color: ${e.listDropOverBackground} !important; color: inherit !important; }
			`);
      const r = i.join(`
`);
      r !== this.styleElement.textContent && (this.styleElement.textContent = r);
    }
  };
Dka = re([C(6, fu), C(7, qt), C(8, wt)], Dka);
function yEm(e, t, n, i = {}) {
  const r = Ze(n, ze(".editor-container"));
  return {
    editor: e.createInstance(hN, r, {
      ...vTr,
      overflowWidgetsDomNode: t.getOverflowContainerDomNode(),
      originalEditable: !1,
      ignoreTrimWhitespace: !1,
      automaticLayout: !1,
      dimension: {
        height: 0,
        width: 0
      },
      renderSideBySide: !0,
      useInlineViewWhenSpaceIsLimited: !1,
      ...i
    }, {
      originalEditor: lct(),
      modifiedEditor: lct()
    }),
    editorContainer: r
  };
}
function oek(e, t, n, i = {}) {
  const r = Ze(n, ze(".editor-container")),
    s = ["editor.contrib.emptyTextEditorHint"];
  return {
    editor: e.createInstance(Ow, r, {
      ...fTr,
      glyphMargin: !1,
      dimension: {
        width: (t.getLayoutInfo().width - 2 * uxe) / 2 - 18,
        height: 0
      },
      automaticLayout: !1,
      overflowWidgetsDomNode: t.getOverflowContainerDomNode(),
      readOnly: !0
    }, {
      contributions: YC.getEditorContributions().filter(a => s.indexOf(a.id) === -1)
    }),
    editorContainer: r
  };
}
dn(), oc(), I(), nt();
var aek = "notebookEditorWorkerService",
  VTr = vn(aek);
Sn(), e0e(), yee(), Ct(), we(), BA(), dd(), gn(), eo(), Mft(), DEe(), I(), Jt(), II(), yee(), Tm(), we(), oc(), us();