var VRt = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.notebookEditor = e, this.viewCell = t, this.cellOutputContainer = n, this.outputContainer = i, this.output = r, this.notebookService = s, this.quickInputService = o, this.menuService = c, this.extensionsWorkbenchService = l, this.instantiationService = u, this.toolbarDisposables = this._register(new We()), this.toolbarAttached = !1, this._outputHeightTimer = null, this.contextKeyService = a, this._register(this.output.model.onDidChangeData(() => {
      this.rerender();
    })), this._register(this.output.onDidResetRenderer(() => {
      this.rerender();
    }));
  }
  detach() {
    this.renderedOutputContainer?.remove();
    let e = 0;
    if (this.innerContainer) {
      for (let t = 0; t < this.innerContainer.childNodes.length && (this.innerContainer.childNodes[t].className === "rendered-output" && e++, !(e > 1)); t++);
      e === 0 && this.innerContainer.remove();
    }
    this.notebookEditor.removeInset(this.output);
  }
  updateDOMTop(e) {
    this.innerContainer && (this.innerContainer.style.top = `${e}px`);
  }
  rerender() {
    if (this.notebookEditor.hasModel() && this.innerContainer && this.renderResult && this.renderResult.type === 1) {
      const [e, t] = this.output.resolveMimeTypes(this.notebookEditor.textModel, this.notebookEditor.activeKernel?.preloadProvides),
        n = e[t];
      if (n.mimeType === this.renderResult.mimeType && n.rendererId === this.renderResult.renderer.id) {
        const i = this.viewCell.outputsViewModels.indexOf(this.output);
        this.notebookEditor.updateOutput(this.viewCell, this.renderResult, this.viewCell.getOutputOffset(i));
        return;
      }
    }
    if (this.innerContainer) {
      const e = this.innerContainer.nextElementSibling;
      this.toolbarDisposables.clear();
      const t = this.innerContainer;
      t && (t.remove(), this.notebookEditor.removeInset(this.output)), this.render(e);
    } else {
      const e = this.cellOutputContainer.renderedOutputEntries.findIndex(n => n.element === this),
        t = e > 0 && this.cellOutputContainer.renderedOutputEntries[e - 1].element.innerContainer?.parentElement ? this.cellOutputContainer.renderedOutputEntries[e - 1].element.innerContainer : void 0;
      this.render(t);
    }
    this._relayoutCell();
  }
  _generateInnerOutputContainer(e, t) {
    return this.innerContainer = ze(".output-inner-container"), e && e.nextElementSibling ? this.outputContainer.domNode.insertBefore(this.innerContainer, e.nextElementSibling) : this.outputContainer.domNode.appendChild(this.innerContainer), this.innerContainer.setAttribute("output-mime-type", t.mimeType), this.innerContainer;
  }
  render(e) {
    const t = this.viewCell.outputsViewModels.indexOf(this.output);
    if (this.viewCell.isOutputCollapsed || !this.notebookEditor.hasModel()) {
      this.cellOutputContainer.flagAsStale();
      return;
    }
    if (!vm.parse(this.viewCell.uri)?.notebook) return;
    const i = this.notebookEditor.textModel,
      [r, s] = this.output.resolveMimeTypes(i, this.notebookEditor.activeKernel?.preloadProvides);
    if (!r.find(l => l.isTrusted) || r.length === 0) {
      this.viewCell.updateOutputHeight(t, 0, "CellOutputElement#noMimeType");
      return;
    }
    const o = r[s];
    let a = this.notebookService.getRendererInfo(o.rendererId);
    !a && o.mimeType.indexOf("text/") > -1 && (a = this.notebookService.getRendererInfo("vscode.builtin-renderer"));
    const c = this._generateInnerOutputContainer(e, o);
    if (t === 0 || this.output.visible.get() ? this._attachToolbar(c, i, this.notebookEditor.activeKernel, t, r) : (this._register(Kc(l => {
      const u = l.readObservable(this.output.visible);
      u && !this.toolbarAttached ? this._attachToolbar(c, i, this.notebookEditor.activeKernel, t, r) : u || this.toolbarDisposables.clear(), this.cellOutputContainer.checkForHiddenOutputs();
    })), this.cellOutputContainer.hasHiddenOutputs.set(!0, void 0)), this.renderedOutputContainer = Ze(c, ze(".rendered-output")), this.renderResult = a ? {
      type: 1,
      renderer: a,
      source: this.output,
      mimeType: o.mimeType
    } : this._renderMissingRenderer(this.output, o.mimeType), this.output.pickedMimeType = o, !this.renderResult) {
      this.viewCell.updateOutputHeight(t, 0, "CellOutputElement#renderResultUndefined");
      return;
    }
    return this.notebookEditor.createOutput(this.viewCell, this.renderResult, this.viewCell.getOutputOffset(t), !1), c.classList.add("background"), {
      initRenderIsSynchronous: !1
    };
  }
  _renderMissingRenderer(e, t) {
    if (!e.model.outputs.length) return this._renderMessage(e, k(8332, null));
    if (!t) {
      const i = e.model.outputs.map(r => r.mime).join(", ");
      return this._renderMessage(e, k(8333, null, i));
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
  shouldEnableCopy(e) {
    if (!e.find(t => DSa.indexOf(t.mimeType) || t.mimeType.startsWith("image/"))) return !1;
    if (xnt(e[0].mimeType)) {
      const t = this.output.cellViewModel,
        n = t.outputsViewModels.indexOf(this.output);
      if (n > 0) {
        const i = t.model.outputs[n - 1];
        return !xnt(i.outputs[0].mime);
      }
    }
    return !0;
  }
  async _attachToolbar(e, t, n, i, r) {
    const s = r.filter(b => b.isTrusted).length > 1,
      o = this.shouldEnableCopy(r);
    if (i > 0 && !s && !o || !this.notebookEditor.hasModel()) return;
    e.style.position = "relative";
    const a = ze(".cell-output-toolbar");
    e.appendChild(a);
    const c = this.toolbarDisposables.add(this.instantiationService.createInstance(MI, a, {
      renderDropdownAsChildElement: !1
    }));
    c.context = {
      ui: !0,
      cell: this.output.cellViewModel,
      outputViewModel: this.output,
      notebookEditor: this.notebookEditor,
      $mid: G0.NotebookCellActionContext
    };
    const l = this.toolbarDisposables.add(new dr("notebook.output.pickMimetype", k(8334, null), Ft.asClassName(G1m), void 0, async b => this._pickActiveMimeTypeRenderer(e, t, n, this.output))),
      u = this.toolbarDisposables.add(this.contextKeyService.createScoped(e)),
      h = I1m.bindTo(u),
      p = E1m.bindTo(u),
      g = JXS.bindTo(u);
    p.set(i === 0), r[i] && g.set(r[i].mimeType), this.toolbarDisposables.add(Kc(b => {
      h.set(b.readObservable(this.cellOutputContainer.hasHiddenOutputs));
    }));
    const f = this.toolbarDisposables.add(this.menuService.createMenu(Le.NotebookOutputToolbar, u)),
      v = () => {
        let {
          secondary: b
        } = dN(f.getActions({
          shouldForwardArgs: !0
        }), () => !1);
        o || (b = b.filter(y => y.id !== fTm)), s && (b = [l, ...b]), c.setActions([], b);
      };
    v(), this.toolbarDisposables.add(f.onDidChange(v));
  }
  async _pickActiveMimeTypeRenderer(e, t, n, i) {
    const [r, s] = i.resolveMimeTypes(t, n?.preloadProvides),
      o = [],
      a = [];
    r.forEach((v, b) => {
      v.isTrusted && (v.rendererId === R0t ? a : o).push({
        label: v.mimeType,
        id: v.mimeType,
        index: b,
        picked: b === s,
        detail: this._generateRendererInfo(v.rendererId),
        description: b === s ? k(8335, null) : void 0
      });
    }), a.some(v => MJS.includes(v.id)) && a.push({
      label: k(8336, null),
      id: "installRenderers",
      index: r.length
    });
    const c = new We(),
      l = c.add(this.quickInputService.createQuickPick({
        useSeparators: !0
      }));
    l.items = [...o, {
      type: "separator"
    }, ...a], l.activeItems = o.filter(v => !!v.picked), l.placeholder = o.length !== r.length ? k(8337, null) : k(8338, null);
    const u = await new Promise(v => {
      c.add(l.onDidAccept(() => {
        v(l.selectedItems.length === 1 ? l.selectedItems[0] : void 0), c.dispose();
      })), l.show();
    });
    if (u === void 0 || u.index === s) return;
    if (u.id === "installRenderers") {
      this._showJupyterExtension();
      return;
    }
    const h = e.nextElementSibling;
    this.toolbarDisposables.clear();
    const p = this.innerContainer;
    p && (p.remove(), this.notebookEditor.removeInset(i)), i.pickedMimeType = r[u.index], this.viewCell.updateOutputMinHeight(this.viewCell.layoutInfo.outputTotalHeight);
    const {
      mimeType: g,
      rendererId: f
    } = r[u.index];
    this.notebookService.updateMimePreferredRenderer(t.viewType, g, f, r.map(v => v.mimeType)), this.render(h), this._validateFinalOutputHeight(!1), this._relayoutCell();
  }
  async _showJupyterExtension() {
    await this.extensionsWorkbenchService.openSearch(`@id:${kUn}`);
  }
  _generateRendererInfo(e) {
    const t = this.notebookService.getRendererInfo(e);
    return t ? `${t.displayName !== "" ? t.displayName : t.id} (${t.extensionId.value})` : k(8339, null);
  }
  _validateFinalOutputHeight(e) {
    this._outputHeightTimer !== null && clearTimeout(this._outputHeightTimer), e ? this.viewCell.unlockOutputHeight() : this._outputHeightTimer = setTimeout(() => {
      this.viewCell.unlockOutputHeight();
    }, 1e3);
  }
  _relayoutCell() {
    this.notebookEditor.layoutNotebookCell(this.viewCell, this.viewCell.layoutInfo.totalHeight);
  }
  dispose() {
    this._outputHeightTimer && (this.viewCell.unlockOutputHeight(), clearTimeout(this._outputHeightTimer)), super.dispose();
  }
};
VRt = re([C(5, P_), C(6, Vs), C(7, Tn), C(8, hu), C(9, mh), C(10, wt)], VRt);
var DYn = class {
    constructor(e, t) {
      this.model = e, this.element = t;
    }
  },
  nka = class extends tie {
    constructor(e, t, n, i, r, s, o) {
      super(), this.notebookEditor = e, this.viewCell = t, this.templateData = n, this.options = i, this.openerService = r, this._notebookExecutionStateService = s, this.instantiationService = o, this._outputEntries = [], this._hasStaleOutputs = !1, this.hasHiddenOutputs = Qo("hasHiddenOutputs", !1), this._outputHeightTimer = null, this._register(t.onDidStartExecution(() => {
        t.updateOutputMinHeight(t.layoutInfo.outputTotalHeight);
      })), this._register(t.onDidStopExecution(() => {
        this._validateFinalOutputHeight(!1);
      })), this._register(t.onDidChangeOutputs(a => {
        const l = this._notebookExecutionStateService.getCellExecution(t.uri) ? 1 : 2;
        this._updateOutputs(a, l);
      })), this._register(t.onDidChangeLayout(() => {
        this.updateInternalLayoutNow(t);
      }));
    }
    checkForHiddenOutputs() {
      this._outputEntries.find(e => e.model.visible) ? this.hasHiddenOutputs.set(!0, void 0) : this.hasHiddenOutputs.set(!1, void 0);
    }
    get renderedOutputEntries() {
      return this._outputEntries;
    }
    updateInternalLayoutNow(e) {
      this.templateData.outputContainer.setTop(e.layoutInfo.outputContainerOffset), this.templateData.outputShowMoreContainer.setTop(e.layoutInfo.outputShowMoreContainerOffset), this._outputEntries.forEach(t => {
        const n = this.viewCell.outputsViewModels.indexOf(t.model);
        if (n >= 0) {
          const i = this.viewCell.getOutputOffsetInContainer(n);
          t.element.updateDOMTop(i);
        }
      });
    }
    render() {
      try {
        this._doRender();
      } finally {
        this._relayoutCell();
      }
    }
    flagAsStale() {
      this._hasStaleOutputs = !0;
    }
    _doRender() {
      if (this.viewCell.outputsViewModels.length > 0) {
        this.viewCell.layoutInfo.outputTotalHeight !== 0 && this.viewCell.updateOutputMinHeight(this.viewCell.layoutInfo.outputTotalHeight), Jg(this.templateData.outputContainer.domNode);
        for (let e = 0; e < Math.min(this.options.limit, this.viewCell.outputsViewModels.length); e++) {
          const t = this.viewCell.outputsViewModels[e],
            n = this.instantiationService.createInstance(VRt, this.notebookEditor, this.viewCell, this, this.templateData.outputContainer, t);
          this._outputEntries.push(new DYn(t, n)), n.render(void 0);
        }
        this.viewCell.outputsViewModels.length > this.options.limit && (Jg(this.templateData.outputShowMoreContainer.domNode), this.viewCell.updateOutputShowMoreContainerHeight(46)), this._validateFinalOutputHeight(!1);
      } else xp(this.templateData.outputContainer.domNode);
      this.templateData.outputShowMoreContainer.domNode.innerText = "", this.viewCell.outputsViewModels.length > this.options.limit ? this.templateData.outputShowMoreContainer.domNode.appendChild(this._generateShowMoreElement(this.templateData.templateDisposables)) : (xp(this.templateData.outputShowMoreContainer.domNode), this.viewCell.updateOutputShowMoreContainerHeight(0));
    }
    viewUpdateShowOutputs(e) {
      this._hasStaleOutputs && (this._hasStaleOutputs = !1, this._outputEntries.forEach(t => {
        t.element.rerender();
      }));
      for (let t = 0; t < this._outputEntries.length; t++) {
        const i = this._outputEntries[t].element;
        i.renderResult ? this.notebookEditor.createOutput(this.viewCell, i.renderResult, this.viewCell.getOutputOffset(t), !1) : i.render(void 0);
      }
      this._relayoutCell();
    }
    viewUpdateHideOuputs() {
      for (let e = 0; e < this._outputEntries.length; e++) this.notebookEditor.hideInset(this._outputEntries[e].model);
    }
    _validateFinalOutputHeight(e) {
      this._outputHeightTimer !== null && clearTimeout(this._outputHeightTimer);
      const t = this._notebookExecutionStateService.getCellExecution(this.viewCell.uri);
      e ? this.viewCell.unlockOutputHeight() : t?.state !== R1.Executing && (this._outputHeightTimer = setTimeout(() => {
        this.viewCell.unlockOutputHeight();
      }, 200));
    }
    _updateOutputs(e, t = 2) {
      const n = this.viewCell.layoutInfo.outputTotalHeight;
      this.viewCell.updateOutputMinHeight(n), this.viewCell.outputsViewModels.length ? Jg(this.templateData.outputContainer.domNode) : xp(this.templateData.outputContainer.domNode), this.viewCell.spliceOutputHeights(e.start, e.deleteCount, e.newOutputs.map(i => 0)), this._renderNow(e, t);
    }
    _renderNow(e, t) {
      if (e.start >= this.options.limit) return;
      const n = this._outputEntries.slice(0, e.start),
        i = this._outputEntries.slice(e.start, e.start + e.deleteCount),
        r = this._outputEntries.slice(e.start + e.deleteCount);
      let s = this.viewCell.outputsViewModels.slice(e.start, e.start + e.newOutputs.length);
      if (n.length + s.length + r.length > this.options.limit) {
        if (n.length + s.length > this.options.limit) {
          [...i, ...r].forEach(a => {
            a.element.detach(), a.element.dispose();
          }), s = s.slice(0, this.options.limit - n.length);
          const o = s.map(a => new DYn(a, this.instantiationService.createInstance(VRt, this.notebookEditor, this.viewCell, this, this.templateData.outputContainer, a)));
          this._outputEntries = [...n, ...o];
          for (let a = n.length; a < this._outputEntries.length; a++) this._outputEntries[a].element.render(void 0);
        } else {
          const o = r.slice(this.options.limit - n.length - s.length);
          [...i, ...o].forEach(l => {
            l.element.detach(), l.element.dispose();
          });
          const a = n.length + s.length,
            c = s.map(l => new DYn(l, this.instantiationService.createInstance(VRt, this.notebookEditor, this.viewCell, this, this.templateData.outputContainer, l)));
          this._outputEntries = [...n, ...c, ...r.slice(0, this.options.limit - n.length - s.length)];
          for (let l = n.length; l < a; l++) {
            const u = l - 1 >= 0 && this._outputEntries[l - 1] && this._outputEntries[l - 1].element.innerContainer?.parentElement ? this._outputEntries[l - 1].element.innerContainer : void 0;
            this._outputEntries[l].element.render(u);
          }
        }
      } else {
        i.forEach(l => {
          l.element.detach(), l.element.dispose();
        });
        const o = n.length + s.length,
          a = s.map(l => new DYn(l, this.instantiationService.createInstance(VRt, this.notebookEditor, this.viewCell, this, this.templateData.outputContainer, l)));
        let c = [];
        if (n.length + a.length + r.length < this.viewCell.outputsViewModels.length) {
          const l = Math.min(this.options.limit, this.viewCell.outputsViewModels.length);
          c = this.viewCell.outputsViewModels.slice(n.length + a.length + r.length, l).map(u => new DYn(u, this.instantiationService.createInstance(VRt, this.notebookEditor, this.viewCell, this, this.templateData.outputContainer, u)));
        }
        this._outputEntries = [...n, ...a, ...r, ...c];
        for (let l = n.length; l < o; l++) {
          const u = l - 1 >= 0 && this._outputEntries[l - 1] && this._outputEntries[l - 1].element.innerContainer?.parentElement ? this._outputEntries[l - 1].element.innerContainer : void 0;
          this._outputEntries[l].element.render(u);
        }
        for (let l = 0; l < c.length; l++) this._outputEntries[n.length + s.length + r.length + l].element.render(void 0);
      }
      this.viewCell.outputsViewModels.length > this.options.limit ? (Jg(this.templateData.outputShowMoreContainer.domNode), this.templateData.outputShowMoreContainer.domNode.hasChildNodes() || this.templateData.outputShowMoreContainer.domNode.appendChild(this._generateShowMoreElement(this.templateData.templateDisposables)), this.viewCell.updateOutputShowMoreContainerHeight(46)) : xp(this.templateData.outputShowMoreContainer.domNode), this._relayoutCell(), this._validateFinalOutputHeight(t === 2 && this.viewCell.outputsViewModels.length === 0);
    }
    _generateShowMoreElement(e) {
      const t = {
          value: `There are more than ${this.options.limit} outputs, [show more (open the raw output data in a text editor) ...](command:workbench.action.openLargeOutput)`,
          isTrusted: !0,
          supportThemeIcons: !0
        },
        n = a0e(t, {
          actionHandler: {
            callback: i => {
              i === "command:workbench.action.openLargeOutput" && this.openerService.open(vm.generateCellOutputUriWithId(this.notebookEditor.textModel.uri));
            },
            disposables: e
          }
        });
      return e.add(n), n.element.classList.add("output-show-more"), n.element;
    }
    _relayoutCell() {
      this.notebookEditor.layoutNotebookCell(this.viewCell, this.viewCell.layoutInfo.totalHeight);
    }
    dispose() {
      this.viewCell.updateOutputMinHeight(0), this._outputHeightTimer && clearTimeout(this._outputHeightTimer), this._outputEntries.forEach(e => {
        e.element.dispose();
      }), super.dispose();
    }
  };
nka = re([C(4, zs), C(5, ET), C(6, wt)], nka);
var MJS = ["application/geo+json", "application/vdom.v1+json", "application/vnd.dataresource+json", "application/vnd.plotly.v1+json", "application/vnd.vega.v2+json", "application/vnd.vega.v3+json", "application/vnd.vega.v4+json", "application/vnd.vega.v5+json", "application/vnd.vegalite.v1+json", "application/vnd.vegalite.v2+json", "application/vnd.vegalite.v3+json", "application/vnd.vegalite.v4+json", "application/x-nteract-model-debug+json", "image/svg+xml", "text/latex", "text/vnd.plotly.v1+html", "application/vnd.jupyter.widget-view+json", "application/vnd.code.notebook.error"];
I(), Jt(), NE(), we(), ut(), Ar(), dd();
var ika = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._cell = t, this._element = n, this._executionStateService = i, this._visible = !1, this._update(), this._register(this._executionStateService.onDidChangeExecution(r => {
      r.type === Wz.cell && r.affectsCell(this._cell.uri) && this._update();
    })), this._register(this._cell.model.onDidChangeInternalMetadata(() => this._update()));
  }
  setVisibility(e) {
    this._visible = e, this._update();
  }
  _update() {
    if (!this._visible) return;
    const e = this._executionStateService.getCellExecution(this._cell.uri),
      t = this._getItemForState(e, this._cell.model.internalMetadata);
    t ? (this._element.style.display = "", Cp(this._element, ...bS(t.text)), this._element.title = t.tooltip ?? "") : (this._element.style.display = "none", Cp(this._element));
  }
  _getItemForState(e, t) {
    const n = e?.state,
      {
        lastRunSuccess: i
      } = t;
    if (!n && i) return {
      text: `$(${B1m.id})`,
      tooltip: k(8342, null)
    };
    if (!n && i === !1) return {
      text: `$(${U1m.id})`,
      tooltip: k(8343, null)
    };
    if (n === R1.Pending || n === R1.Unconfirmed) return {
      text: `$(${$1m.id})`,
      tooltip: k(8344, null)
    };
    if (n === R1.Executing) return {
      text: `$(${Ft.modify($Ge, "spin").id})`,
      tooltip: k(8345, null)
    };
  }
};
ika = re([C(3, ET)], ika);
var rka = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.notebookEditor = e, this.viewCell = t, this.templateData = n, this.editorPool = i, this.instantiationService = r, this.keybindingService = s, this.languageService = a, this.configurationService = c, this._isDisposed = !1, this._pendingLayout = this._register(new on()), this._cellEditorOptions = this._register(new vYn(this.notebookEditor.getBaseCellEditorOptions(t.language), this.notebookEditor.notebookOptions, this.configurationService)), this._outputContainerRenderer = this.instantiationService.createInstance(nka, e, t, n, {
      limit: qSa
    }), this.cellParts = this._register(n.cellParts.concatContentPart([this._cellEditorOptions, this._outputContainerRenderer], Ii(e.getDomNode())));
    const u = this.calculateInitEditorHeight();
    this.initializeEditor(u), this._renderedInputCollapseState = !1, this.registerNotebookEditorListeners(), this.registerViewCellLayoutChange(), this.registerCellEditorEventListeners(), this.registerMouseListener(), this._register(It.any(this.viewCell.onDidStartExecution, this.viewCell.onDidStopExecution)(p => {
      this.cellParts.updateForExecutionState(this.viewCell, p);
    })), this._register(this.viewCell.onDidChangeState(p => {
      if (this.cellParts.updateState(this.viewCell, p), p.outputIsHoveredChanged && this.updateForOutputHover(), p.outputIsFocusedChanged && this.updateForOutputFocus(), (p.metadataChanged || p.internalMetadataChanged) && this.updateEditorOptions(), p.inputCollapsedChanged || p.outputCollapsedChanged) {
        this.viewCell.pauseLayout();
        const g = this.updateForCollapseState();
        this.viewCell.resumeLayout(), g && this.relayoutCell();
      }
      p.focusModeChanged && this.updateEditorForFocusModeChange(!0);
    })), this.cellParts.scheduleRenderCell(this.viewCell), this._register(en(() => {
      this.cellParts.unrenderCell(this.viewCell);
    })), this.updateEditorOptions(), this.updateEditorForFocusModeChange(!1), this.updateForOutputHover(), this.updateForOutputFocus(), this.viewCell.editorHeight = u, this._outputContainerRenderer.render(), this._renderedOutputCollapseState = !1, this.initialViewUpdateExpanded(), this._register(this.viewCell.onLayoutInfoRead(() => {
      this.cellParts.prepareLayout();
    }));
    const h = Ze(this.templateData.cellInputCollapsedContainer, ze(".collapsed-execution-icon"));
    this._register(en(() => {
      h.remove();
    })), this._collapsedExecutionIcon = this._register(this.instantiationService.createInstance(ika, this.notebookEditor, this.viewCell, h)), this.updateForCollapseState(), this._register(It.runAndSubscribe(t.onDidChangeOutputs, this.updateForOutputs.bind(this))), this._register(It.runAndSubscribe(t.onDidChangeLayout, this.updateForLayout.bind(this))), this._cellEditorOptions.setLineNumbers(this.viewCell.lineNumbers), n.editor.updateOptions(this._cellEditorOptions.getUpdatedValue(this.viewCell.internalMetadata, this.viewCell.uri));
  }
  updateCodeCellOptions(e) {
    e.editor.updateOptions(this._cellEditorOptions.getUpdatedValue(this.viewCell.internalMetadata, this.viewCell.uri));
    const t = new So();
    this._register({
      dispose() {
        t.dispose(!0);
      }
    }), Pk(this.viewCell.resolveTextModel(), t.token).then(n => {
      this._isDisposed || n && n.updateOptions({
        indentSize: this._cellEditorOptions.indentSize,
        tabSize: this._cellEditorOptions.tabSize,
        insertSpaces: this._cellEditorOptions.insertSpaces
      });
    });
  }
  updateForLayout() {
    this._pendingLayout.value = b3t(Ii(this.notebookEditor.getDomNode()), () => {
      this.cellParts.updateInternalLayoutNow(this.viewCell);
    });
  }
  updateForOutputHover() {
    this.templateData.container.classList.toggle("cell-output-hover", this.viewCell.outputIsHovered);
  }
  updateForOutputFocus() {
    this.templateData.container.classList.toggle("cell-output-focus", this.viewCell.outputIsFocused);
  }
  calculateInitEditorHeight() {
    const e = this.viewCell.lineCount,
      t = this.viewCell.layoutInfo.fontInfo?.lineHeight || 17,
      n = this.notebookEditor.notebookOptions.computeEditorPadding(this.viewCell.internalMetadata, this.viewCell.uri);
    return this.viewCell.layoutInfo.editorHeight === 0 ? e * t + n.top + n.bottom : this.viewCell.layoutInfo.editorHeight;
  }
  initializeEditor(e) {
    const t = this.viewCell.layoutInfo.editorWidth;
    this.layoutEditor({
      width: t,
      height: e
    });
    const n = new So();
    this._register({
      dispose() {
        n.dispose(!0);
      }
    }), Pk(this.viewCell.resolveTextModel(), n.token).then(i => {
      if (!(this._isDisposed || i?.isDisposed())) {
        if (i && this.templateData.editor) {
          if (this._reigsterModelListeners(i), this.templateData.editor.setModel(i), this._isDisposed) return;
          i.updateOptions({
            indentSize: this._cellEditorOptions.indentSize,
            tabSize: this._cellEditorOptions.tabSize,
            insertSpaces: this._cellEditorOptions.insertSpaces
          }), this.viewCell.attachTextEditor(this.templateData.editor, this.viewCell.layoutInfo.estimatedHasHorizontalScrolling);
          const r = () => {
            this.notebookEditor.getActiveCell() === this.viewCell && this.viewCell.focusMode === Qw.Editor && (this.notebookEditor.hasEditorFocus() || this.notebookEditor.getDomNode().ownerDocument.activeElement === this.notebookEditor.getDomNode().ownerDocument.body) && this.templateData.editor?.focus();
          };
          r();
          const s = this.templateData.editor?.getContentHeight();
          if (s !== void 0 && s !== e && this.onCellEditorHeightChange(s), this._isDisposed) return;
          r();
        }
        this._register(this._cellEditorOptions.onDidChange(() => this.updateCodeCellOptions(this.templateData)));
      }
    });
  }
  updateForOutputs() {
    FSi(this.viewCell.outputsViewModels.length > 0, this.templateData.focusSinkElement);
  }
  updateEditorOptions() {
    const e = this.templateData.editor;
    if (!e) return;
    const t = this.notebookEditor.isReadOnly,
      n = this.notebookEditor.notebookOptions.computeEditorPadding(this.viewCell.internalMetadata, this.viewCell.uri),
      i = e.getOptions();
    (i.get(96) !== t || i.get(88) !== n) && e.updateOptions({
      readOnly: this.notebookEditor.isReadOnly,
      padding: this.notebookEditor.notebookOptions.computeEditorPadding(this.viewCell.internalMetadata, this.viewCell.uri)
    });
  }
  registerNotebookEditorListeners() {
    this._register(this.notebookEditor.onDidScroll(() => {
      this.adjustEditorPosition();
    })), this._register(this.notebookEditor.onDidChangeLayout(() => {
      this.adjustEditorPosition(), this.onCellWidthChange();
    }));
  }
  adjustEditorPosition() {
    const n = this.notebookEditor.scrollTop,
      i = this.notebookEditor.getAbsoluteTopOfElement(this.viewCell),
      r = n - i + -7,
      s = this.notebookEditor.getLayoutInfo(),
      o = s.height - s.stickyHeight - 26,
      a = this.viewCell.layoutInfo.editorHeight - o,
      c = a > 20 ? H_(0, r, a) : 0;
    this.templateData.editorPart.style.top = `${c}px`, this.templateData.editor?.setScrollTop(c);
  }
  registerViewCellLayoutChange() {
    this._register(this.viewCell.onDidChangeLayout(e => {
      e.outerWidth !== void 0 && this.templateData.editor.getLayoutInfo().width !== this.viewCell.layoutInfo.editorWidth && (this.onCellWidthChange(), this.adjustEditorPosition());
    }));
  }
  registerCellEditorEventListeners() {
    this._register(this.templateData.editor.onDidContentSizeChange(e => {
      e.contentHeightChanged && this.viewCell.layoutInfo.editorHeight !== e.contentHeight && (this.onCellEditorHeightChange(e.contentHeight), this.adjustEditorPosition());
    })), this._register(this.templateData.editor.onDidChangeCursorSelection(e => {
      if (e.source === "restoreState" || e.oldModelVersionId === 0) return;
      const t = this.templateData.editor.getSelections();
      if (t?.length) {
        const n = this.templateData.editor.getContentHeight(),
          i = this.viewCell.layoutInfo.editorHeight;
        if (n !== i && (this.onCellEditorHeightChange(n), this._isDisposed)) return;
        const r = t[t.length - 1];
        this.notebookEditor.revealRangeInViewAsync(this.viewCell, r);
      }
    })), this._register(this.templateData.editor.onDidBlurEditorWidget(() => {
      J8.get(this.templateData.editor)?.hideCodeActions(), J8.get(this.templateData.editor)?.hideLightBulbWidget();
    }));
  }
  _reigsterModelListeners(e) {
    this._register(e.onDidChangeTokens(() => {
      if (this.viewCell.isInputCollapsed && this._inputCollapseElement) {
        const t = this._getRichTextFromLineTokens(e);
        USi(this._inputCollapseElement, t), this._attachInputExpandButton(this._inputCollapseElement);
      }
    }));
  }
  registerMouseListener() {
    this._register(this.templateData.editor.onMouseDown(e => {
      e.event.rightButton && e.event.preventDefault();
    }));
  }
  shouldPreserveEditor() {
    return this.notebookEditor.getActiveCell() === this.viewCell && this.viewCell.focusMode === Qw.Editor && (this.notebookEditor.hasEditorFocus() || this.notebookEditor.getDomNode().ownerDocument.activeElement === this.notebookEditor.getDomNode().ownerDocument.body);
  }
  updateEditorForFocusModeChange(e) {
    this.shouldPreserveEditor() && (e ? this.templateData.editor?.focus() : this._register(w9e(Ii(this.templateData.container), () => {
      this.templateData.editor?.focus();
    }))), this.templateData.container.classList.toggle("cell-editor-focus", this.viewCell.focusMode === Qw.Editor), this.templateData.container.classList.toggle("cell-output-focus", this.viewCell.focusMode === Qw.Output);
  }
  updateForCollapseState() {
    return this.viewCell.isOutputCollapsed === this._renderedOutputCollapseState && this.viewCell.isInputCollapsed === this._renderedInputCollapseState ? !1 : (this.viewCell.layoutChange({
      editorHeight: !0
    }), this.viewCell.isInputCollapsed ? this._collapseInput() : this._showInput(), this.viewCell.isOutputCollapsed ? this._collapseOutput() : this._showOutput(!1), this.relayoutCell(), this._renderedOutputCollapseState = this.viewCell.isOutputCollapsed, this._renderedInputCollapseState = this.viewCell.isInputCollapsed, !0);
  }
  _collapseInput() {
    xp(this.templateData.editorPart), this.templateData.container.classList.toggle("input-collapsed", !0), this._removeInputCollapsePreview(), this._collapsedExecutionIcon.setVisibility(!0);
    const e = this.templateData.editor.hasModel() ? this._getRichTextFromLineTokens(this.templateData.editor.getModel()) : this._getRichText(this.viewCell.textBuffer, this.viewCell.language),
      t = ze("div.cell-collapse-preview");
    USi(t, e), this._inputCollapseElement = t, this.templateData.cellInputCollapsedContainer.appendChild(t), this._attachInputExpandButton(t), Jg(this.templateData.cellInputCollapsedContainer);
  }
  _attachInputExpandButton(e) {
    const t = ze("span.expandInputIcon"),
      n = this.keybindingService.lookupKeybinding(Far);
    n && (e.title = k(8340, null, n.getLabel()), t.title = k(8341, null, n.getLabel())), t.classList.add(...Ft.asClassNameArray(Oe.more)), e.appendChild(t);
  }
  _showInput() {
    this._collapsedExecutionIcon.setVisibility(!1), Jg(this.templateData.editorPart), xp(this.templateData.cellInputCollapsedContainer);
  }
  _getRichText(e, t) {
    return dYc(this.languageService, e.getLineContent(1), t);
  }
  _getRichTextFromLineTokens(e) {
    let t = '<div class="monaco-tokenized-source">';
    const i = e.tokenization.getLineTokens(1).inflate(),
      r = e.getLineContent(1);
    let s = 0;
    for (let o = 0, a = i.getCount(); o < a; o++) {
      const c = i.getClassName(o),
        l = i.getEndOffset(o);
      t += `<span class="${c}">${uY(r.substring(s, l))}</span>`, s = l;
    }
    return t += "</div>", t;
  }
  _removeInputCollapsePreview() {
    const e = this.templateData.cellInputCollapsedContainer.children,
      t = [];
    for (let n = 0; n < e.length; n++) e[n].classList.contains("cell-collapse-preview") && t.push(e[n]);
    t.forEach(n => {
      n.remove();
    });
  }
  _updateOutputInnerContainer(e) {
    const t = this.templateData.outputContainer.domNode.children;
    for (let n = 0; n < t.length; n++) t[n].classList.contains("output-inner-container") && FSi(!e, t[n]);
  }
  _collapseOutput() {
    this.templateData.container.classList.toggle("output-collapsed", !0), Jg(this.templateData.cellOutputCollapsedContainer), this._updateOutputInnerContainer(!0), this._outputContainerRenderer.viewUpdateHideOuputs();
  }
  _showOutput(e) {
    this.templateData.container.classList.toggle("output-collapsed", !1), xp(this.templateData.cellOutputCollapsedContainer), this._updateOutputInnerContainer(!1), this._outputContainerRenderer.viewUpdateShowOutputs(e);
  }
  initialViewUpdateExpanded() {
    this.templateData.container.classList.toggle("input-collapsed", !1), Jg(this.templateData.editorPart), xp(this.templateData.cellInputCollapsedContainer), this.templateData.container.classList.toggle("output-collapsed", !1), this._showOutput(!0);
  }
  layoutEditor(e) {
    const t = this.notebookEditor.getLayoutInfo(),
      n = Math.min(t.height - t.stickyHeight - 26, e.height);
    this.templateData.editor?.layout({
      width: e.width,
      height: n
    }, !0);
  }
  onCellWidthChange() {
    if (!this.templateData.editor.hasModel()) return;
    const e = this.templateData.editor.getContentHeight();
    this.viewCell.editorHeight = e, this.relayoutCell(), this.layoutEditor({
      width: this.viewCell.layoutInfo.editorWidth,
      height: e
    });
  }
  onCellEditorHeightChange(e) {
    const t = this.templateData.editor.getLayoutInfo();
    this.viewCell.editorHeight = e, this.relayoutCell(), this.layoutEditor({
      width: t.width,
      height: e
    });
  }
  relayoutCell() {
    this.notebookEditor.layoutNotebookCell(this.viewCell, this.viewCell.layoutInfo.totalHeight);
  }
  dispose() {
    this._isDisposed = !0, this.shouldPreserveEditor() && this.editorPool.preserveFocusedEditor(this.viewCell), this.viewCell.detachTextEditor(), this._removeInputCollapsePreview(), this._outputContainerRenderer.dispose(), this._pendingLayout.clear(), super.dispose();
  }
};
rka = re([C(4, wt), C(5, Yr), C(6, zs), C(7, gc), C(8, qt), C(9, ET)], rka), I(), jMe(), zo(), we(), UF(), wd(), ut(), I(), Jt(), jg(), OE(), d0e(), Hr(), we(), mm(), dn(), ao(), tr(), us(), ka(), Hp(), _6e();