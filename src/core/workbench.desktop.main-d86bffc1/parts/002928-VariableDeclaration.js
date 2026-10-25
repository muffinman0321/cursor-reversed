var vEm = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(), this.notebookEditor = e, this.cell = t, this.templateData = n, this.style = i, this.instantiationService = r, this.languageService = s, this.modelService = o, this.textModelService = a, this.contextMenuService = c, this.keybindingService = l, this.notificationService = u, this.menuService = h, this.contextKeyService = p, this.configurationService = g, this.textConfigurationService = f, this._metadataLocalDisposable = this._register(new We()), this._outputLocalDisposable = this._register(new We()), this._sourceEditorRenderListeners = this._register(new We()), this._toolbarListeners = this._register(new We()), this._whitespaceOptionListener = this._register(new on()), this._ignoreMetadata = !1, this._ignoreOutputs = !1, this._isDisposed = !1, this._metadataEditorDisposeStore = this._register(new We()), this._outputEditorDisposeStore = this._register(new We()), this._register(t.onDidLayoutChange(v => {
        this.layout(v);
      })), this._register(t.onDidLayoutChange(v => this.updateBorders())), this.init(), this.buildBody(), this._register(t.onDidStateChange(() => {
        this.updateOutputRendering(this.cell.renderOutput);
      }));
    }
    buildBody() {
      const e = this.templateData.body;
      switch (this._diffEditorContainer = this.templateData.diffEditorContainer, e.classList.remove("left", "right", "full"), this.style) {
        case "left":
          e.classList.add("left");
          break;
        case "right":
          e.classList.add("right");
          break;
        default:
          e.classList.add("full");
          break;
      }
      this.styleContainer(this._diffEditorContainer), this.updateSourceEditor(), this.cell.modified && this._register(this.cell.modified.textModel.onDidChangeContent(() => this._cellHeader.refresh())), this._ignoreMetadata = this.configurationService.getValue("notebook.diff.ignoreMetadata"), this._ignoreMetadata ? this._disposeMetadata() : this._buildMetadata(), this._ignoreOutputs = this.configurationService.getValue("notebook.diff.ignoreOutputs") || !!this.notebookEditor.textModel?.transientOptions.transientOutputs, this._ignoreOutputs ? this._disposeOutput() : this._buildOutput(), this._register(this.configurationService.onDidChangeConfiguration(t => {
        let n = !1,
          i = !1;
        if (t.affectsConfiguration("notebook.diff.ignoreMetadata")) {
          const r = this.configurationService.getValue("notebook.diff.ignoreMetadata");
          r !== void 0 && this._ignoreMetadata !== r && (this._ignoreMetadata = r, this._metadataLocalDisposable.clear(), this.configurationService.getValue("notebook.diff.ignoreMetadata") ? this._disposeMetadata() : (this.cell.metadataStatusHeight = 25, this._buildMetadata(), this.updateMetadataRendering(), n = !0));
        }
        if (t.affectsConfiguration("notebook.diff.ignoreOutputs")) {
          const r = this.configurationService.getValue("notebook.diff.ignoreOutputs");
          r !== void 0 && this._ignoreOutputs !== (r || this.notebookEditor.textModel?.transientOptions.transientOutputs) && (this._ignoreOutputs = r || !!this.notebookEditor.textModel?.transientOptions.transientOutputs, this._outputLocalDisposable.clear(), this._ignoreOutputs ? (this._disposeOutput(), this.cell.layoutChange()) : (this.cell.outputStatusHeight = 25, this._buildOutput(), i = !0));
        }
        (n || i) && this.layout({
          metadataHeight: n,
          outputTotalHeight: i
        });
      }));
    }
    updateMetadataRendering() {
      this.cell.metadataFoldingState === tK.Expanded ? (this._metadataInfoContainer.style.display = "block", !this._metadataEditorContainer || !this._metadataEditor ? (this._metadataEditorContainer = Ze(this._metadataInfoContainer, ze(".metadata-editor-container")), this._buildMetadataEditor()) : this.cell.metadataHeight = this._metadataEditor.getContentHeight()) : (this._metadataInfoContainer.style.display = "none", this.cell.metadataHeight = 0);
    }
    updateOutputRendering(e) {
      this.cell.outputFoldingState === tK.Expanded ? (this._outputInfoContainer.style.display = "block", e ? (this._hideOutputsRaw(), this._buildOutputRendererContainer(), this._showOutputsRenderer(), this._showOutputsEmptyView()) : (this._hideOutputsRenderer(), this._buildOutputRawContainer(), this._showOutputsRaw())) : (this._outputInfoContainer.style.display = "none", this._hideOutputsRaw(), this._hideOutputsRenderer(), this._hideOutputsEmptyView());
    }
    _buildOutputRawContainer() {
      this._outputEditorContainer || (this._outputEditorContainer = Ze(this._outputInfoContainer, ze(".output-editor-container")), this._buildOutputEditor());
    }
    _showOutputsRaw() {
      this._outputEditorContainer && (this._outputEditorContainer.style.display = "block", this.cell.rawOutputHeight = this._outputEditor.getContentHeight());
    }
    _showOutputsEmptyView() {
      this.cell.layoutChange();
    }
    _hideOutputsRaw() {
      this._outputEditorContainer && (this._outputEditorContainer.style.display = "none", this.cell.rawOutputHeight = 0);
    }
    _hideOutputsEmptyView() {
      this.cell.layoutChange();
    }
    _applySanitizedMetadataChanges(e, t) {
      const n = {};
      try {
        const i = JSON.parse(t),
          r = new Set([...Object.keys(i)]);
        for (const o of r) switch (o) {
          case "inputCollapsed":
          case "outputCollapsed":
            typeof i[o] == "boolean" ? n[o] = i[o] : n[o] = e[o];
            break;
          default:
            n[o] = i[o];
            break;
        }
        const s = this.notebookEditor.textModel.cells.indexOf(this.cell.modified.textModel);
        if (s < 0) return;
        this.notebookEditor.textModel.applyEdits([{
          editType: 3,
          index: s,
          metadata: n
        }], !0, void 0, () => {}, void 0, !0);
      } catch {}
    }
    async _buildMetadataEditor() {
      if (this._metadataEditorDisposeStore.clear(), this.cell instanceof dxe) {
        this._metadataEditor = this.instantiationService.createInstance(hN, this._metadataEditorContainer, {
          ...vTr,
          overflowWidgetsDomNode: this.notebookEditor.getOverflowContainerDomNode(),
          readOnly: !1,
          originalEditable: !1,
          ignoreTrimWhitespace: !1,
          automaticLayout: !1,
          dimension: {
            height: this.cell.layoutInfo.metadataHeight,
            width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !0, !0)
          }
        }, {
          originalEditor: lct(),
          modifiedEditor: lct()
        });
        const e = this._register(Ika(this.configurationService));
        e.options.enabled && this._metadataEditor.updateOptions({
          hideUnchangedRegions: e.options
        }), this._metadataEditorDisposeStore.add(e.onDidChangeEnablement(() => {
          this._metadataEditor && this._metadataEditor.updateOptions({
            hideUnchangedRegions: e.options
          });
        })), this.layout({
          metadataHeight: !0
        }), this._metadataEditorDisposeStore.add(this._metadataEditor), this._metadataEditorContainer?.classList.add("diff");
        const [t, n] = await Promise.all([this.textModelService.createModelReference(vm.generateCellPropertyUri(this.cell.originalDocument.uri, this.cell.original.handle, ft.vscodeNotebookCellMetadata)), this.textModelService.createModelReference(vm.generateCellPropertyUri(this.cell.modifiedDocument.uri, this.cell.modified.handle, ft.vscodeNotebookCellMetadata))]);
        if (this._isDisposed) {
          t.dispose(), n.dispose();
          return;
        }
        this._metadataEditorDisposeStore.add(t), this._metadataEditorDisposeStore.add(n);
        const i = this._metadataEditor.createViewModel({
          original: t.object.textEditorModel,
          modified: n.object.textEditorModel
        });
        if (this._metadataEditor.setModel(i), await i.waitForDiff(), this._isDisposed) return;
        this.cell.metadataHeight = this._metadataEditor.getContentHeight(), this._metadataEditorDisposeStore.add(this._metadataEditor.onDidContentSizeChange(s => {
          s.contentHeightChanged && this.cell.metadataFoldingState === tK.Expanded && (this.cell.metadataHeight = s.contentHeight);
        }));
        let r = !1;
        this._metadataEditorDisposeStore.add(n.object.textEditorModel.onDidChangeContent(() => {
          r = !0;
          const s = n.object.textEditorModel.getValue();
          this._applySanitizedMetadataChanges(this.cell.modified.metadata, s), this._metadataHeader.refresh(), r = !1;
        })), this._metadataEditorDisposeStore.add(this.cell.modified.textModel.onDidChangeMetadata(() => {
          if (r) return;
          const s = NRt(this.notebookEditor.textModel?.transientOptions.transientCellMetadata, this.cell.modified?.metadata || {}, this.cell.modified?.language, !0);
          n.object.textEditorModel.setValue(s);
        }));
        return;
      } else {
        this._metadataEditor = this.instantiationService.createInstance(Ow, this._metadataEditorContainer, {
          ...fTr,
          dimension: {
            width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0),
            height: this.cell.layoutInfo.metadataHeight
          },
          overflowWidgetsDomNode: this.notebookEditor.getOverflowContainerDomNode(),
          readOnly: !1
        }, {}), this.layout({
          metadataHeight: !0
        }), this._metadataEditorDisposeStore.add(this._metadataEditor);
        const e = this.languageService.createById("jsonc"),
          t = NRt(this.notebookEditor.textModel?.transientOptions.transientCellMetadata, this.cell.type === "insert" ? this.cell.modified.metadata || {} : this.cell.original.metadata || {}, void 0, !0),
          n = this.cell.type === "insert" ? this.cell.modified.uri : this.cell.original.uri,
          i = this.cell.type === "insert" ? this.cell.modified.handle : this.cell.original.handle,
          r = vm.generateCellPropertyUri(n, i, ft.vscodeNotebookCellMetadata),
          s = this.modelService.createModel(t, e, r, !1);
        this._metadataEditor.setModel(s), this._metadataEditorDisposeStore.add(s), this.cell.metadataHeight = this._metadataEditor.getContentHeight(), this._metadataEditorDisposeStore.add(this._metadataEditor.onDidContentSizeChange(o => {
          o.contentHeightChanged && this.cell.metadataFoldingState === tK.Expanded && (this.cell.metadataHeight = o.contentHeight);
        }));
      }
    }
    _buildOutputEditor() {
      if (this._outputEditorDisposeStore.clear(), (this.cell.type === "modified" || this.cell.type === "unchanged") && !this.notebookEditor.textModel.transientOptions.transientOutputs) {
        const i = xnn(this.cell.original?.outputs || []),
          r = xnn(this.cell.modified?.outputs || []);
        if (i !== r) {
          const s = this.languageService.createById("json"),
            o = this.modelService.createModel(i, s, void 0, !0),
            a = this.modelService.createModel(r, s, void 0, !0);
          this._outputEditorDisposeStore.add(o), this._outputEditorDisposeStore.add(a);
          const c = this.notebookEditor.getLayoutInfo().fontInfo.lineHeight || 17,
            l = Math.max(o.getLineCount(), a.getLineCount());
          this._outputEditor = this.instantiationService.createInstance(hN, this._outputEditorContainer, {
            ...vTr,
            overflowWidgetsDomNode: this.notebookEditor.getOverflowContainerDomNode(),
            readOnly: !0,
            ignoreTrimWhitespace: !1,
            automaticLayout: !1,
            dimension: {
              height: Math.min(STr, this.cell.layoutInfo.rawOutputHeight || c * l),
              width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0)
            },
            accessibilityVerbose: this.configurationService.getValue("accessibility.verbosity.diffEditor") ?? !1
          }, {
            originalEditor: lct(),
            modifiedEditor: lct()
          }), this._outputEditorDisposeStore.add(this._outputEditor), this._outputEditorContainer?.classList.add("diff"), this._outputEditor.setModel({
            original: o,
            modified: a
          }), this._outputEditor.restoreViewState(this.cell.getOutputEditorViewState()), this.cell.rawOutputHeight = this._outputEditor.getContentHeight(), this._outputEditorDisposeStore.add(this._outputEditor.onDidContentSizeChange(u => {
            u.contentHeightChanged && this.cell.outputFoldingState === tK.Expanded && (this.cell.rawOutputHeight = u.contentHeight);
          })), this._outputEditorDisposeStore.add(this.cell.modified.textModel.onDidChangeOutputs(() => {
            const u = xnn(this.cell.modified?.outputs || []);
            a.setValue(u), this._outputHeader.refresh();
          }));
          return;
        }
      }
      this._outputEditor = this.instantiationService.createInstance(Ow, this._outputEditorContainer, {
        ...fTr,
        dimension: {
          width: Math.min(STr, this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, this.cell.type === "unchanged" || this.cell.type === "modified") - 32),
          height: this.cell.layoutInfo.rawOutputHeight
        },
        overflowWidgetsDomNode: this.notebookEditor.getOverflowContainerDomNode()
      }, {}), this._outputEditorDisposeStore.add(this._outputEditor);
      const e = this.languageService.createById("json"),
        t = xnn(this.notebookEditor.textModel.transientOptions.transientOutputs ? [] : this.cell.type === "insert" ? this.cell.modified?.outputs || [] : this.cell.original?.outputs || []),
        n = this.modelService.createModel(t, e, void 0, !0);
      this._outputEditorDisposeStore.add(n), this._outputEditor.setModel(n), this._outputEditor.restoreViewState(this.cell.getOutputEditorViewState()), this.cell.rawOutputHeight = this._outputEditor.getContentHeight(), this._outputEditorDisposeStore.add(this._outputEditor.onDidContentSizeChange(i => {
        i.contentHeightChanged && this.cell.outputFoldingState === tK.Expanded && (this.cell.rawOutputHeight = i.contentHeight);
      }));
    }
    layoutNotebookCell() {
      this.notebookEditor.layoutNotebookCell(this.cell, this.cell.layoutInfo.totalHeight);
    }
    updateBorders() {
      this.templateData.leftBorder.style.height = `${this.cell.layoutInfo.totalHeight - 32}px`, this.templateData.rightBorder.style.height = `${this.cell.layoutInfo.totalHeight - 32}px`, this.templateData.bottomBorder.style.top = `${this.cell.layoutInfo.totalHeight - 32}px`;
    }
    dispose() {
      this._outputEditor && this.cell.saveOutputEditorViewState(this._outputEditor.saveViewState()), this._metadataEditor && this.cell.saveMetadataEditorViewState(this._metadataEditor.saveViewState()), this._metadataEditorDisposeStore.dispose(), this._outputEditorDisposeStore.dispose(), this._isDisposed = !0, super.dispose();
    }
  },
  _Em = class extends vEm {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f), this.cell = t, this.templateData = n, this.updateBorders();
    }
    init() {
      this._diagonalFill = this.templateData.diagonalFill;
    }
    buildBody() {
      const e = this.templateData.body;
      switch (this._diffEditorContainer = this.templateData.diffEditorContainer, e.classList.remove("left", "right", "full"), this.style) {
        case "left":
          e.classList.add("left");
          break;
        case "right":
          e.classList.add("right");
          break;
        default:
          e.classList.add("full");
          break;
      }
      this.styleContainer(this._diffEditorContainer), this.updateSourceEditor(), this.configurationService.getValue("notebook.diff.ignoreMetadata") ? this._disposeMetadata() : this._buildMetadata(), this.configurationService.getValue("notebook.diff.ignoreOutputs") || this.notebookEditor.textModel?.transientOptions.transientOutputs ? this._disposeOutput() : this._buildOutput(), this._register(this.configurationService.onDidChangeConfiguration(t => {
        let n = !1,
          i = !1;
        t.affectsConfiguration("notebook.diff.ignoreMetadata") && (this._metadataLocalDisposable.clear(), this.configurationService.getValue("notebook.diff.ignoreMetadata") ? this._disposeMetadata() : (this.cell.metadataStatusHeight = 25, this._buildMetadata(), this.updateMetadataRendering(), n = !0)), t.affectsConfiguration("notebook.diff.ignoreOutputs") && (this._outputLocalDisposable.clear(), this.configurationService.getValue("notebook.diff.ignoreOutputs") || this.notebookEditor.textModel?.transientOptions.transientOutputs ? this._disposeOutput() : (this.cell.outputStatusHeight = 25, this._buildOutput(), i = !0)), (n || i) && this.layout({
          metadataHeight: n,
          outputTotalHeight: i
        });
      }));
    }
    updateSourceEditor() {
      this._cellHeaderContainer = this.templateData.cellHeaderContainer, this._cellHeaderContainer.style.display = "flex", this._cellHeaderContainer.innerText = "", this._editorContainer = this.templateData.editorContainer, this._editorContainer.classList.add("diff");
      const e = () => {
        if (this.cell.cellFoldingState === tK.Collapsed) {
          this._editorContainer.style.display = "none", this.cell.editorHeight = 0;
          return;
        }
        const t = this.notebookEditor.getLayoutInfo().fontInfo.lineHeight || 17,
          n = this.cell.computeInputEditorHeight(t);
        if (this._editorContainer.style.height = `${n}px`, this._editorContainer.style.display = "block", this._editor) {
          const i = this._editor.getContentHeight();
          i >= 0 && (this.cell.editorHeight = i);
          return;
        }
        this._editor = this.templateData.sourceEditor, this._editor.layout({
          width: (this.notebookEditor.getLayoutInfo().width - 2 * uxe) / 2 - 18,
          height: n
        }), this._editor.updateOptions({
          readOnly: this.readonly
        }), this.cell.editorHeight = n, this._sourceEditorRenderListeners.clear(), this._sourceEditorRenderListeners.add(this._editor.onDidContentSizeChange(i => {
          this.cell.cellFoldingState === tK.Expanded && i.contentHeightChanged && this.cell.layoutInfo.editorHeight !== i.contentHeight && (this.cell.editorHeight = i.contentHeight);
        })), this._initializeSourceDiffEditor(this.nestedCellViewModel);
      };
      this._cellHeader = this._register(this.instantiationService.createInstance(jGe, this.cell, this._cellHeaderContainer, this.notebookEditor, {
        updateInfoRendering: () => e(),
        checkIfModified: () => ({
          reason: void 0
        }),
        getFoldingState: () => this.cell.cellFoldingState,
        updateFoldingState: t => this.cell.cellFoldingState = t,
        unChangedLabel: "Input",
        changedLabel: "Input",
        prefix: "input",
        menuId: Le.NotebookDiffCellInputTitle
      })), this._cellHeader.buildHeader(), e(), this._initializeSourceDiffEditor(this.nestedCellViewModel);
    }
    calculateDiagonalFillHeight() {
      return this.cell.layoutInfo.cellStatusHeight + this.cell.layoutInfo.editorHeight + this.cell.layoutInfo.editorMargin + this.cell.layoutInfo.metadataStatusHeight + this.cell.layoutInfo.metadataHeight + this.cell.layoutInfo.outputTotalHeight + this.cell.layoutInfo.outputStatusHeight;
    }
    async _initializeSourceDiffEditor(e) {
      const t = await this.textModelService.createModelReference(e.uri);
      if (this._isDisposed) return;
      const n = t.object.textEditorModel;
      this._register(t), this._editor.setModel(n);
      const i = this.cell.getSourceEditorViewState();
      i && this._editor.restoreViewState(i);
      const r = this._editor.getContentHeight();
      this.cell.editorHeight = r;
      const s = `${this.calculateDiagonalFillHeight()}px`;
      this._diagonalFill.style.height !== s && (this._diagonalFill.style.height = s);
    }
    _disposeMetadata() {
      this.cell.metadataStatusHeight = 0, this.cell.metadataHeight = 0, this.templateData.cellHeaderContainer.style.display = "none", this.templateData.metadataHeaderContainer.style.display = "none", this.templateData.metadataInfoContainer.style.display = "none", this._metadataEditor = void 0;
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
    _buildOutput() {
      this.templateData.outputHeaderContainer.style.display = "flex", this.templateData.outputInfoContainer.style.display = "block", this._outputHeaderContainer = this.templateData.outputHeaderContainer, this._outputInfoContainer = this.templateData.outputInfoContainer, this._outputHeaderContainer.innerText = "", this._outputInfoContainer.innerText = "", this._outputHeader = this.instantiationService.createInstance(jGe, this.cell, this._outputHeaderContainer, this.notebookEditor, {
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
    _disposeOutput() {
      this._hideOutputsRaw(), this._hideOutputsRenderer(), this._hideOutputsEmptyView(), this.cell.rawOutputHeight = 0, this.cell.outputMetadataHeight = 0, this.cell.outputStatusHeight = 0, this.templateData.outputHeaderContainer.style.display = "none", this.templateData.outputInfoContainer.style.display = "none", this._outputViewContainer = void 0;
    }
  },
  Aka = class extends _Em {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      super(e, t, n, "left", o, i, r, s, a, c, l, u, h, p, g);
    }
    get nestedCellViewModel() {
      return this.cell.original;
    }
    get readonly() {
      return !0;
    }
    styleContainer(e) {
      e.classList.remove("inserted"), e.classList.add("removed");
    }
    layout(e) {
      E_(Ii(this._diffEditorContainer), () => {
        (e.editorHeight || e.outerWidth) && this._editor && (this._editorContainer.style.height = `${this.cell.layoutInfo.editorHeight}px`, this._editor.layout({
          width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !1),
          height: this.cell.layoutInfo.editorHeight
        })), e.outerWidth && this._editor && (this._editorContainer.style.height = `${this.cell.layoutInfo.editorHeight}px`, this._editor.layout()), (e.metadataHeight || e.outerWidth) && this._metadataEditor?.layout({
          width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !1),
          height: this.cell.layoutInfo.metadataHeight
        }), (e.outputTotalHeight || e.outerWidth) && this._outputEditor?.layout({
          width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !1),
          height: this.cell.layoutInfo.outputTotalHeight
        }), this._diagonalFill && (this._diagonalFill.style.height = `${this.calculateDiagonalFillHeight()}px`), this.layoutNotebookCell();
      });
    }
    _buildOutputRendererContainer() {
      if (!this._outputViewContainer) {
        this._outputViewContainer = Ze(this._outputInfoContainer, ze(".output-view-container")), this._outputEmptyElement = Ze(this._outputViewContainer, ze(".output-empty-view"));
        const e = Ze(this._outputEmptyElement, ze("span"));
        e.innerText = "No outputs to render", this.cell.original?.outputs.length ? this._outputEmptyElement.style.display = "none" : this._outputEmptyElement.style.display = "block", this.cell.layoutChange(), this._outputLeftView = this.instantiationService.createInstance(Gnn, this.notebookEditor, this.notebookEditor.textModel, this.cell, this.cell.original, C0.Original, this._outputViewContainer), this._register(this._outputLeftView), this._outputLeftView.render();
        const t = this.notebookEditor.onDidDynamicOutputRendered(n => {
          n.cell.uri.toString() === this.cell.original.uri.toString() && (this.notebookEditor.deltaCellOutputContainerClassNames(C0.Original, this.cell.original.id, ["nb-cellDeleted"], []), t.dispose());
        });
        this._register(t);
      }
      this._outputViewContainer.style.display = "block";
    }
    _decorate() {
      this.notebookEditor.deltaCellOutputContainerClassNames(C0.Original, this.cell.original.id, ["nb-cellDeleted"], []);
    }
    _showOutputsRenderer() {
      this._outputViewContainer && (this._outputViewContainer.style.display = "block", this._outputLeftView?.showOutputs(), this._decorate());
    }
    _hideOutputsRenderer() {
      this._outputViewContainer && (this._outputViewContainer.style.display = "none", this._outputLeftView?.hideOutputs());
    }
    dispose() {
      this._editor && this.cell.saveSpirceEditorViewState(this._editor.saveViewState()), super.dispose();
    }
  };
Aka = re([C(3, gc), C(4, yc), C(5, wc), C(6, wt), C(7, Jo), C(8, Yr), C(9, pi), C(10, hu), C(11, Tn), C(12, qt), C(13, Fv)], Aka);
var Rka = class extends _Em {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e, t, n, "right", i, r, s, o, a, c, l, u, h, p, g);
  }
  get nestedCellViewModel() {
    return this.cell.modified;
  }
  get readonly() {
    return !1;
  }
  styleContainer(e) {
    e.classList.remove("removed"), e.classList.add("inserted");
  }
  _buildOutputRendererContainer() {
    if (!this._outputViewContainer) {
      this._outputViewContainer = Ze(this._outputInfoContainer, ze(".output-view-container")), this._outputEmptyElement = Ze(this._outputViewContainer, ze(".output-empty-view")), this._outputEmptyElement.innerText = "No outputs to render", this.cell.modified?.outputs.length ? this._outputEmptyElement.style.display = "none" : this._outputEmptyElement.style.display = "block", this.cell.layoutChange(), this._outputRightView = this.instantiationService.createInstance(Gnn, this.notebookEditor, this.notebookEditor.textModel, this.cell, this.cell.modified, C0.Modified, this._outputViewContainer), this._register(this._outputRightView), this._outputRightView.render();
      const e = this.notebookEditor.onDidDynamicOutputRendered(t => {
        t.cell.uri.toString() === this.cell.modified.uri.toString() && (this.notebookEditor.deltaCellOutputContainerClassNames(C0.Modified, this.cell.modified.id, ["nb-cellAdded"], []), e.dispose());
      });
      this._register(e);
    }
    this._outputViewContainer.style.display = "block";
  }
  _decorate() {
    this.notebookEditor.deltaCellOutputContainerClassNames(C0.Modified, this.cell.modified.id, ["nb-cellAdded"], []);
  }
  _showOutputsRenderer() {
    this._outputViewContainer && (this._outputViewContainer.style.display = "block", this._outputRightView?.showOutputs(), this._decorate());
  }
  _hideOutputsRenderer() {
    this._outputViewContainer && (this._outputViewContainer.style.display = "none", this._outputRightView?.hideOutputs());
  }
  layout(e) {
    E_(Ii(this._diffEditorContainer), () => {
      (e.editorHeight || e.outerWidth) && this._editor && (this._editorContainer.style.height = `${this.cell.layoutInfo.editorHeight}px`, this._editor.layout({
        width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !1),
        height: this.cell.layoutInfo.editorHeight
      })), e.outerWidth && this._editor && (this._editorContainer.style.height = `${this.cell.layoutInfo.editorHeight}px`, this._editor.layout()), (e.metadataHeight || e.outerWidth) && this._metadataEditor?.layout({
        width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !0),
        height: this.cell.layoutInfo.metadataHeight
      }), (e.outputTotalHeight || e.outerWidth) && this._outputEditor?.layout({
        width: this.cell.getComputedCellContainerWidth(this.notebookEditor.getLayoutInfo(), !1, !1),
        height: this.cell.layoutInfo.outputTotalHeight
      }), this.layoutNotebookCell(), this._diagonalFill && (this._diagonalFill.style.height = `${this.calculateDiagonalFillHeight()}px`);
    });
  }
  dispose() {
    this._editor && this.cell.saveSpirceEditorViewState(this._editor.saveViewState()), super.dispose();
  }
};
Rka = re([C(3, wt), C(4, gc), C(5, yc), C(6, wc), C(7, Jo), C(8, Yr), C(9, pi), C(10, hu), C(11, Tn), C(12, qt), C(13, Fv)], Rka);