GTr = re([C(2, wt), C(3, Tna), C(4, LH), C(5, ZF), C(6, P_), C(7, qt), C(8, Tn), C(9, Vc), C(10, Jo), C(11, E_r), C(12, _2), C(13, kWe)], GTr), nie(nK.Base, 5, "notebook-progress-bar"), nie(nK.Base, 10, "notebook-list-insertion-indicator"), nie(nK.Base, 20, "notebook-cell-editor-outline"), nie(nK.Base, 25, "notebook-scrollbar"), nie(nK.Base, 26, "notebook-cell-status"), nie(nK.Base, 26, "notebook-folding-indicator"), nie(nK.Base, 27, "notebook-output"), nie(nK.Base, 28, "notebook-cell-bottom-toolbar-container"), nie(nK.Base, 29, "notebook-run-button-container"), nie(nK.Base, 29, "notebook-input-collapse-condicon"), nie(nK.Base, 30, "notebook-cell-output-toolbar"), nie(nK.Sash, 1, "notebook-cell-expand-part-button"), nie(nK.Sash, 2, "notebook-cell-toolbar"), nie(nK.Sash, 3, "notebook-cell-toolbar-dropdown-active");
var Eka = Nt("notebook.cellBorderColor", {
    dark: pa(WW, 1),
    light: pa(WW, 1),
    hcDark: Az,
    hcLight: Az
  }, k(8236, null)),
  AxC = Nt("notebook.focusedEditorBorder", cN, k(8237, null)),
  QJS = Nt("notebookStatusSuccessIcon.foreground", RTr, k(8238, null)),
  JJS = Nt("notebookEditorOverviewRuler.runningCellForeground", RTr, k(8239, null)),
  eek = Nt("notebookStatusErrorIcon.foreground", Abn, k(8240, null)),
  RxC = Nt("notebookStatusRunningIcon.foreground", pd, k(8241, null)),
  MxC = Nt("notebook.outputContainerBorderColor", null, k(8242, null)),
  DxC = Nt("notebook.outputContainerBackgroundColor", null, k(8243, null)),
  PxC = Nt("notebook.cellToolbarSeparator", {
    dark: Ri.fromHex("#808080").transparent(.35),
    light: Ri.fromHex("#808080").transparent(.35),
    hcDark: hc,
    hcLight: hc
  }, k(8244, null)),
  fEm = Nt("notebook.focusedCellBackground", null, k(8245, null)),
  LxC = Nt("notebook.selectedCellBackground", {
    dark: WW,
    light: WW,
    hcDark: null,
    hcLight: null
  }, k(8246, null)),
  NxC = Nt("notebook.cellHoverBackground", {
    dark: pa(fEm, .5),
    light: pa(fEm, .7),
    hcDark: null,
    hcLight: null
  }, k(8247, null)),
  OxC = Nt("notebook.selectedCellBorder", {
    dark: Eka,
    light: Eka,
    hcDark: hc,
    hcLight: hc
  }, k(8248, null)),
  FxC = Nt("notebook.inactiveSelectedCellBorder", {
    dark: null,
    light: null,
    hcDark: cN,
    hcLight: cN
  }, k(8249, null)),
  BxC = Nt("notebook.focusedCellBorder", cN, k(8250, null)),
  UxC = Nt("notebook.inactiveFocusedCellBorder", Eka, k(8251, null)),
  $xC = Nt("notebook.cellStatusBarItemHoverBackground", {
    light: new Ri(new Gs(0, 0, 0, .08)),
    dark: new Ri(new Gs(255, 255, 255, .15)),
    hcDark: new Ri(new Gs(255, 255, 255, .15)),
    hcLight: new Ri(new Gs(0, 0, 0, .08))
  }, k(8252, null)),
  HxC = Nt("notebook.cellInsertionIndicator", cN, k(8253, null)),
  WxC = Nt("notebookScrollbarSlider.background", Ygt, k(8254, null)),
  GxC = Nt("notebookScrollbarSlider.hoverBackground", Xgt, k(8255, null)),
  jxC = Nt("notebookScrollbarSlider.activeBackground", Zgt, k(8256, null)),
  VxC = Nt("notebook.symbolHighlightBackground", {
    dark: Ri.fromHex("#ffffff0b"),
    light: Ri.fromHex("#fdff0033"),
    hcDark: null,
    hcLight: null
  }, k(8257, null)),
  qxC = Nt("notebook.cellEditorBackground", {
    light: cj,
    dark: cj,
    hcDark: null,
    hcLight: null
  }, k(8258, null)),
  cct = Nt("notebook.editorBackground", {
    light: NXt,
    dark: NXt,
    hcDark: null,
    hcLight: null
  }, k(8259, null));
Lr(), nt(), I(), Jt(), cw(), NV(), we(), Sn(), dn(), nt(), ao(), Em(), us(), I(), Jt(), we(), hi(), nt(), KP(), Gl(), El(), dd(), ka(), ni(), ao(), tr(), mm(), dn(), I(), Jt(), ut(), we(), zw(), Ar(), jg(), Hr(), tc();
var tek = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this._notebookEditor = e, this._notebookTextModel = t, this._notebookService = n, this._quickInputService = i, this._diffElementViewModel = r, this._diffSide = s, this._nestedCell = o, this._outputContainer = a, this.output = c, this.resizeListener = this._register(new We());
    }
    render(e, t) {
      const n = document.createElement("div");
      let i;
      const [r, s] = this.output.resolveMimeTypes(this._notebookTextModel, void 0),
        o = this.output.pickedMimeType || r[s];
      if (r.length > 1) {
        n.style.position = "relative";
        const c = ze(".multi-mimetype-output");
        c.classList.add(...Ft.asClassNameArray(G1m)), c.tabIndex = 0, c.title = k(8108, null, r.map(l => l.mimeType).join(", ")), n.appendChild(c), this.resizeListener.add(Xp(c, "mousedown", async l => {
          l.leftButton && (l.preventDefault(), l.stopPropagation(), await this.pickActiveMimeTypeRenderer(this._notebookTextModel, this.output));
        })), this.resizeListener.add(Yt(c, On.KEY_DOWN, async l => {
          const u = new Cu(l);
          (u.equals(ve.Enter) || u.equals(ve.Space)) && (l.preventDefault(), l.stopPropagation(), await this.pickActiveMimeTypeRenderer(this._notebookTextModel, this.output));
        }));
      }
      const a = ze(".output-inner-container");
      if (Ze(n, a), r.length !== 0) {
        const c = this._notebookService.getRendererInfo(o.rendererId);
        i = c ? {
          type: 1,
          renderer: c,
          source: this.output,
          mimeType: o.mimeType
        } : this._renderMissingRenderer(this.output, o.mimeType), this.output.pickedMimeType = o;
      }
      this.domNode = n, this.renderResult = i, i && (t ? this._outputContainer.insertBefore(n, t) : this._outputContainer.appendChild(n), this._notebookEditor.createOutput(this._diffElementViewModel, this._nestedCell, i, () => this.getOutputOffsetInCell(e), this._diffElementViewModel instanceof dxe ? this._diffSide : this._diffElementViewModel.type === "insert" ? C0.Modified : C0.Original));
    }
    _renderMissingRenderer(e, t) {
      if (!e.model.outputs.length) return this._renderMessage(e, k(8109, null));
      if (!t) {
        const i = e.model.outputs.map(r => r.mime).join(", ");
        return this._renderMessage(e, k(8110, null, i));
      }
      return this._renderSearchForMimetype(e, t);
    }
    _renderSearchForMimetype(e, t) {
      const n = `@tag:notebookRenderer ${t}`,
        i = ze("p", void 0, `No renderer could be found for mimetype "${t}", but one might be available on the Marketplace.`),
        r = ze("a", {
          href: `command:workbench.extensions.search?%22${n}%22`,
          class: "monaco-button monaco-text-button",
          tabindex: 0,
          role: "button",
          style: "padding: 8px; text-decoration: none; color: rgb(255, 255, 255); background-color: rgb(14, 99, 156); max-width: 200px;"
        }, "Search Marketplace");
      return {
        type: 0,
        source: e,
        htmlContent: i.outerHTML + r.outerHTML
      };
    }
    _renderMessage(e, t) {
      const n = ze("p", void 0, t);
      return {
        type: 0,
        source: e,
        htmlContent: n.outerHTML
      };
    }
    async pickActiveMimeTypeRenderer(e, t) {
      const [n, i] = t.resolveMimeTypes(e, void 0),
        r = n.filter(c => c.isTrusted).map((c, l) => ({
          label: c.mimeType,
          id: c.mimeType,
          index: l,
          picked: l === i,
          detail: this.generateRendererInfo(c.rendererId),
          description: l === i ? k(8111, null) : void 0
        })),
        s = new We(),
        o = s.add(this._quickInputService.createQuickPick());
      o.items = r, o.activeItems = r.filter(c => !!c.picked), o.placeholder = r.length !== n.length ? k(8112, null) : k(8113, null);
      const a = await new Promise(c => {
        s.add(o.onDidAccept(() => {
          c(o.selectedItems.length === 1 ? o.selectedItems[0].index : void 0), s.dispose();
        })), o.show();
      });
      if (a !== void 0 && a !== i) {
        const c = this._nestedCell.outputsViewModels.indexOf(t),
          l = this.domNode.nextElementSibling;
        this.resizeListener.clear();
        const u = this.domNode;
        u && (u.remove(), this._notebookEditor.removeInset(this._diffElementViewModel, this._nestedCell, t, this._diffSide)), t.pickedMimeType = n[a], this.render(c, l);
      }
    }
    generateRendererInfo(e) {
      const t = this._notebookService.getRendererInfo(e);
      return t ? `${t.displayName !== "" ? t.displayName : t.id} (${t.extensionId.value})` : k(8114, null);
    }
    getCellOutputCurrentIndex() {
      return this._diffElementViewModel.getNestedCellViewModel(this._diffSide).outputs.indexOf(this.output.model);
    }
    updateHeight(e, t) {
      this._diffElementViewModel.updateOutputHeight(this._diffSide, e, t);
    }
    getOutputOffsetInContainer(e) {
      return this._diffElementViewModel.getOutputOffsetInContainer(this._diffSide, e);
    }
    getOutputOffsetInCell(e) {
      return this._diffElementViewModel.getOutputOffsetInCell(this._diffSide, e);
    }
  },
  Gnn = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this._editor = e, this._notebookTextModel = t, this._diffElementViewModel = n, this._nestedCellViewModel = i, this._diffSide = r, this._outputContainer = s, this._notebookService = o, this._quickInputService = a, this._outputEntries = new Map(), this._register(this._diffElementViewModel.onDidLayoutChange(() => {
        this._outputEntries.forEach((c, l) => {
          const u = i.outputs.indexOf(l.model);
          if (u >= 0) {
            const h = this._diffElementViewModel.getOutputOffsetInContainer(this._diffSide, u);
            c.domNode.style.top = `${h}px`;
          }
        });
      })), this._register(this._nestedCellViewModel.textModel.onDidChangeOutputs(c => {
        this._updateOutputs(c);
      }));
    }
    _updateOutputs(e) {
      const t = [];
      this._outputEntries.forEach((r, s) => {
        this._nestedCellViewModel.outputsViewModels.indexOf(s) < 0 && (t.push(s), r.domNode.remove(), this._editor.removeInset(this._diffElementViewModel, this._nestedCellViewModel, s, this._diffSide));
      }), t.forEach(r => {
        this._outputEntries.get(r)?.dispose(), this._outputEntries.delete(r);
      });
      let n;
      this._nestedCellViewModel.outputsViewModels.reverse().forEach(r => {
        if (this._outputEntries.has(r)) {
          n = this._outputEntries.get(r).domNode;
          return;
        }
        const s = this._nestedCellViewModel.outputsViewModels.indexOf(r);
        this._renderOutput(r, s, n), n = this._outputEntries.get(r)?.domNode;
      });
    }
    render() {
      for (let e = 0; e < this._nestedCellViewModel.outputsViewModels.length; e++) {
        const t = this._nestedCellViewModel.outputsViewModels[e];
        this._renderOutput(t, e, void 0);
      }
    }
    showOutputs() {
      for (let e = 0; e < this._nestedCellViewModel.outputsViewModels.length; e++) {
        const t = this._nestedCellViewModel.outputsViewModels[e];
        this._editor.showInset(this._diffElementViewModel, t.cellViewModel, t, this._diffSide);
      }
    }
    hideOutputs() {
      this._outputEntries.forEach((e, t) => {
        this._editor.hideInset(this._diffElementViewModel, this._nestedCellViewModel, t);
      });
    }
    _renderOutput(e, t, n) {
      this._outputEntries.has(e) || this._outputEntries.set(e, new tek(this._editor, this._notebookTextModel, this._notebookService, this._quickInputService, this._diffElementViewModel, this._diffSide, this._nestedCellViewModel, this._outputContainer, e)), this._outputEntries.get(e).render(t, n);
    }
  };
Gnn = re([C(6, P_), C(7, Vs)], Gnn), Cc(), NE(), jl(), Sn(), us(), ID(), ap(), Hp(), Sse(), wi(), ut(), Ct(), L_(), I(), Ct(), we();
function Ika(e) {
  return nek(e);
}
function nek(e) {
  const t = new We(),
    n = t.add(new be()),
    i = {
      options: {
        enabled: e.getValue("diffEditor.hideUnchangedRegions.enabled"),
        minimumLineCount: e.getValue("diffEditor.hideUnchangedRegions.minimumLineCount"),
        contextLineCount: e.getValue("diffEditor.hideUnchangedRegions.contextLineCount"),
        revealLineCount: e.getValue("diffEditor.hideUnchangedRegions.revealLineCount")
      },
      onDidChangeEnablement: n.event.bind(n),
      dispose: () => t.dispose()
    };
  return t.add(e.onDidChangeConfiguration(r => {
    r.affectsConfiguration("diffEditor.hideUnchangedRegions.minimumLineCount") && (i.options.minimumLineCount = e.getValue("diffEditor.hideUnchangedRegions.minimumLineCount")), r.affectsConfiguration("diffEditor.hideUnchangedRegions.contextLineCount") && (i.options.contextLineCount = e.getValue("diffEditor.hideUnchangedRegions.contextLineCount")), r.affectsConfiguration("diffEditor.hideUnchangedRegions.revealLineCount") && (i.options.revealLineCount = e.getValue("diffEditor.hideUnchangedRegions.revealLineCount")), r.affectsConfiguration("diffEditor.hideUnchangedRegions.enabled") && (i.options.enabled = e.getValue("diffEditor.hideUnchangedRegions.enabled"), n.fire(i.options.enabled));
  })), i;
}
_6e();
function lct() {
  return {
    isSimpleWidget: !1,
    contributions: YC.getSomeEditorContributions([zpe.ID, bWe, xH.ID, pP.ID, Ew.ID, Nne.ID])
  };
}
var iek = class extends Ee {
    constructor(e, t) {
      super(), t.body.classList.remove("left", "right", "full");
      const n = e.hiddenCells.length === 1 ? k(8104, null, e.hiddenCells.length) : k(8105, null, e.hiddenCells.length);
      t.placeholder.innerText = n, this._register(Yt(t.placeholder, "dblclick", i => {
        i.button === 0 && (i.preventDefault(), e.showHiddenCells());
      })), this._register(t.marginOverlay.onAction(() => e.showHiddenCells())), t.marginOverlay.show();
    }
  },
  jGe = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      super(), this.cell = e, this.propertyHeaderContainer = t, this.notebookEditor = n, this.accessor = i, this.contextMenuService = r, this.keybindingService = s, this.commandService = o, this.notificationService = a, this.menuService = c, this.contextKeyService = l, this.themeService = u, this.telemetryService = h, this.accessibilityService = p, this.actionBadgeService = g;
    }
    buildHeader() {
      this._foldingIndicator = Ze(this.propertyHeaderContainer, ze(".property-folding-indicator")), this._foldingIndicator.classList.add(this.accessor.prefix);
      const e = Ze(this.propertyHeaderContainer, ze("div.property-status"));
      this._statusSpan = Ze(e, ze("span")), this._description = Ze(e, ze("span.property-description"));
      const t = Ze(this.propertyHeaderContainer, ze("div.property-toolbar"));
      this._toolbar = this._register(new MI(t, {
        actionViewItemProvider: (i, r) => {
          if (i instanceof iv) return new RYn(i, {
            hoverDelegate: r.hoverDelegate
          }, this.keybindingService, this.notificationService, this.contextKeyService, this.themeService, this.contextMenuService, this.accessibilityService, this.actionBadgeService);
        }
      }, this.menuService, this.contextKeyService, this.contextMenuService, this.keybindingService, this.commandService, this.telemetryService)), this._toolbar.context = this.cell;
      const n = this.contextKeyService.createScoped(t);
      this._register(n), this._propertyChanged = SYn.bindTo(n), this._propertyExpanded = STm.bindTo(n), this._menu = this._register(this.menuService.createMenu(this.accessor.menuId, n)), this._register(this._menu.onDidChange(() => this.updateMenu())), this._register(this.notebookEditor.onMouseUp(i => {
        if (!i.event.target || i.target !== this.cell) return;
        const r = i.event.target;
        if (r === this.propertyHeaderContainer || r === this._foldingIndicator || this._foldingIndicator.contains(r) || r === e || e.contains(r)) {
          const s = this.accessor.getFoldingState();
          this.accessor.updateFoldingState(s === tK.Expanded ? tK.Collapsed : tK.Expanded), this._updateFoldingIcon(), this.accessor.updateInfoRendering(this.cell.renderOutput);
        }
      })), this.refresh(), this.accessor.updateInfoRendering(this.cell.renderOutput);
    }
    refresh() {
      this.updateMenu(), this._updateFoldingIcon();
      const e = this.accessor.checkIfModified();
      this._propertyChanged && this._propertyChanged.set(!!e), e ? (this._statusSpan.textContent = this.accessor.changedLabel, this._statusSpan.style.fontWeight = "bold", e.reason && (this._description.textContent = e.reason), this.propertyHeaderContainer.classList.add("modified")) : (this._statusSpan.textContent = this.accessor.unChangedLabel, this._statusSpan.style.fontWeight = "normal", this._description.textContent = "", this.propertyHeaderContainer.classList.remove("modified"));
    }
    updateMenu() {
      if (this.accessor.checkIfModified()) {
        const t = HY(this._menu.getActions({
          shouldForwardArgs: !0
        }));
        this._toolbar.setActions(t);
      } else this._toolbar.setActions([]);
    }
    _updateFoldingIcon() {
      this.accessor.getFoldingState() === tK.Collapsed ? (Cp(this._foldingIndicator, D5(H1m)), this._propertyExpanded?.set(!1)) : (Cp(this._foldingIndicator, D5(W1m)), this._propertyExpanded?.set(!0));
    }
  };
jGe = re([C(4, Jo), C(5, Yr), C(6, Wn), C(7, pi), C(8, hu), C(9, Tn), C(10, Gr), C(11, jh), C(12, Cm), C(13, Sve)], jGe);
var xka = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.notebookEditor = e, this.viewModel = t, this.templateData = n, this.instantiationService = i, this.textModelService = r, this.menuService = s, this.contextKeyService = o, this.textConfigurationService = a, this.configurationService = c, this._sourceEditorRenderListeners = this._register(new We()), this._toolbarListener = this._register(new on()), this._whitespaceOptionListener = this._register(new on()), this._editor = n.sourceEditor, this._cellHeaderContainer = this.templateData.cellHeaderContainer, this._editorContainer = this.templateData.editorContainer, this._diffEditorContainer = this.templateData.diffEditorContainer, this._editorViewStateChanged = !1, this._register(t.onDidLayoutChange(l => {
      this.layout(l), this.updateBorders();
    })), this.buildBody(), this.updateBorders();
  }
  buildBody() {
    const e = this.templateData.body;
    e.classList.remove("full"), e.classList.add("full"), this.updateSourceEditor(), this.viewModel instanceof kTm && this._register(this.viewModel.modifiedMetadata.onDidChange(t => {
      this._cellHeader.refresh();
    }));
  }
  layoutNotebookCell() {
    this.notebookEditor.layoutNotebookCell(this.viewModel, this.viewModel.layoutInfo.totalHeight);
  }
  updateBorders() {
    this.templateData.leftBorder.style.height = `${this.viewModel.layoutInfo.totalHeight - 32}px`, this.templateData.rightBorder.style.height = `${this.viewModel.layoutInfo.totalHeight - 32}px`, this.templateData.bottomBorder.style.top = `${this.viewModel.layoutInfo.totalHeight - 32}px`;
  }
  updateSourceEditor() {
    this._cellHeaderContainer.style.display = "flex", this._cellHeaderContainer.innerText = "", this._editorContainer.classList.add("diff");
    const e = () => {
        if (this.viewModel.cellFoldingState === tK.Collapsed) {
          this._editorContainer.style.display = "none", this.viewModel.editorHeight = 0;
          return;
        }
        const s = this.notebookEditor.getLayoutInfo().fontInfo.lineHeight || 17,
          o = this.viewModel.layoutInfo.editorHeight !== 0 ? this.viewModel.layoutInfo.editorHeight : this.viewModel.computeInputEditorHeight(s);
        this._editorContainer.style.height = `${o}px`, this._editorContainer.style.display = "block";
        const a = this._editor.getContentHeight();
        return a >= 0 && (this.viewModel.editorHeight = a), o;
      },
      t = () => {
        const s = e();
        if (!s) return;
        const o = this.viewModel.modifiedMetadata.textBuffer.getLineCount(),
          a = {
            padding: lFe(o)
          },
          c = this._register(Ika(this.configurationService));
        c.options.enabled && (a.hideUnchangedRegions = c.options), this._editor.updateOptions(a), this._sourceEditorRenderListeners.clear(), this._sourceEditorRenderListeners.add(c.onDidChangeEnablement(() => {
          a.hideUnchangedRegions = c.options, this._editor.updateOptions(a);
        })), this._editor.layout({
          width: this.notebookEditor.getLayoutInfo().width - 2 * uxe,
          height: s
        }), this._sourceEditorRenderListeners.add(this._editor.onDidContentSizeChange(l => {
          this.viewModel.cellFoldingState === tK.Expanded && l.contentHeightChanged && this.viewModel.layoutInfo.editorHeight !== l.contentHeight && (this.viewModel.editorHeight = l.contentHeight);
        })), this._initializeSourceDiffEditor();
      };
    this._cellHeader = this._register(this.instantiationService.createInstance(jGe, this.viewModel, this._cellHeaderContainer, this.notebookEditor, {
      updateInfoRendering: () => t(),
      checkIfModified: () => this.viewModel.originalMetadata.getHash() !== this.viewModel.modifiedMetadata.getHash() ? {
        reason: void 0
      } : !1,
      getFoldingState: () => this.viewModel.cellFoldingState,
      updateFoldingState: s => this.viewModel.cellFoldingState = s,
      unChangedLabel: "Notebook Metadata",
      changedLabel: "Notebook Metadata changed",
      prefix: "metadata",
      menuId: Le.NotebookDiffDocumentMetadata
    })), this._cellHeader.buildHeader(), t();
    const n = this.contextKeyService.createScoped(this.templateData.inputToolbarContainer);
    this._register(n);
    const i = LSa.bindTo(n);
    i.set(this.viewModel.originalMetadata.getHash() !== this.viewModel.modifiedMetadata.getHash()), this._toolbar = this.templateData.toolbar, this._toolbar.context = this.viewModel;
    const r = () => {
      const s = this.viewModel.originalMetadata.getHash() !== this.viewModel.modifiedMetadata.getHash();
      if (i.set(s), s) {
        const o = this.menuService.getMenuActions(Le.NotebookDiffDocumentMetadata, n, {
            shouldForwardArgs: !0
          }),
          a = HY(o);
        this._toolbar.setActions(a);
      } else this._toolbar.setActions([]);
    };
    this._toolbarListener.value = this.viewModel.modifiedMetadata.onDidChange(() => {
      r();
    }), r();
  }
  async _initializeSourceDiffEditor() {
    const [e, t] = await Promise.all([this.textModelService.createModelReference(this.viewModel.originalMetadata.uri), this.textModelService.createModelReference(this.viewModel.modifiedMetadata.uri)]);
    if (this._store.isDisposed) {
      e.dispose(), t.dispose();
      return;
    }
    this._register(e), this._register(t);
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
    const s = this.viewModel.getSourceEditorViewState();
    s && this._editor.restoreViewState(s);
    const o = this._editor.getContentHeight();
    this.viewModel.editorHeight = o;
  }
  updateEditorOptionsForWhitespace() {
    const e = this._editor,
      t = e.getModel()?.modified.uri || e.getModel()?.original.uri;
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
      e.editorHeight && (this._editorContainer.style.height = `${this.viewModel.layoutInfo.editorHeight}px`, this._editor.layout({
        width: this._editor.getViewWidth(),
        height: this.viewModel.layoutInfo.editorHeight
      })), e.outerWidth && (this._editorContainer.style.height = `${this.viewModel.layoutInfo.editorHeight}px`, this._editor.layout()), this.layoutNotebookCell();
    });
  }
  dispose() {
    this._editor.setModel(null), this._editorViewStateChanged && this.viewModel.saveSpirceEditorViewState(this._editor.saveViewState()), super.dispose();
  }
};
xka = re([C(3, wt), C(4, wc), C(5, hu), C(6, Tn), C(7, Fv), C(8, qt)], xka);