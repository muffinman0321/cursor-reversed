var GGe = class extends YP {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(null, e, {
      hoverDelegate: r?.hoverDelegate
    }), this._options = r, this._contextMenuProvider = s, this._container = null, this._dropdownContainer = null, this._renderListeners = this._register(new We()), this._primaryAction = new V3(e, {
      hoverDelegate: r?.hoverDelegate
    }, o, a, c, l, s, u, h), r?.actionRunner && (this._primaryAction.actionRunner = r.actionRunner), this._dropdown = new BV(t, n, this._contextMenuProvider, {
      menuAsChild: r?.menuAsChild ?? !0,
      classNames: i ? ["codicon", "codicon-chevron-down", i] : ["codicon", "codicon-chevron-down"],
      actionRunner: this._options?.actionRunner,
      keybindingProvider: this._options?.getKeyBinding ?? (p => o.lookupKeybinding(p.id)),
      hoverDelegate: r?.hoverDelegate,
      skipTelemetry: r?.skipTelemetry
    });
  }
  get onDidChangeDropdownVisibility() {
    return this._dropdown.onDidChangeVisibility;
  }
  set actionRunner(e) {
    super.actionRunner = e, this._primaryAction.actionRunner = e, this._dropdown.actionRunner = e;
  }
  setActionContext(e) {
    super.setActionContext(e), this._primaryAction.setActionContext(e), this._dropdown.setActionContext(e);
  }
  render(e) {
    this._container = e, super.render(this._container), this._container.classList.add("monaco-dropdown-with-primary");
    const t = ze(".action-container");
    t.role = "button", t.ariaDisabled = String(!this.action.enabled), this._primaryAction.render(Ze(this._container, t)), this._dropdownContainer = ze(".dropdown-action-container"), this._dropdown.render(Ze(this._container, this._dropdownContainer)), this._renderListeners.clear(), this._renderListeners.add(Yt(t, On.KEY_DOWN, n => {
      if (!this.action.enabled) return;
      const i = new Cu(n);
      i.equals(ve.RightArrow) && (this._primaryAction.element.tabIndex = -1, this._dropdown.focus(), i.stopPropagation());
    })), this._renderListeners.add(Yt(this._dropdownContainer, On.KEY_DOWN, n => {
      if (!this.action.enabled) return;
      const i = new Cu(n);
      i.equals(ve.LeftArrow) && (this._primaryAction.element.tabIndex = 0, this._dropdown.setFocusable(!1), this._primaryAction.element?.focus(), i.stopPropagation());
    })), this.updateEnabled();
  }
  focus(e) {
    e ? this._dropdown.focus() : (this._primaryAction.element.tabIndex = 0, this._primaryAction.element.focus());
  }
  blur() {
    this._primaryAction.element.tabIndex = -1, this._dropdown.blur(), this._container.blur();
  }
  setFocusable(e) {
    e ? this._primaryAction.element.tabIndex = 0 : (this._primaryAction.element.tabIndex = -1, this._dropdown.setFocusable(!1));
  }
  updateEnabled() {
    const e = !this.action.enabled;
    this.element?.classList.toggle("disabled", e);
  }
  update(e, t, n) {
    this._dropdown.dispose(), this._dropdown = new BV(e, t, this._contextMenuProvider, {
      menuAsChild: this._options?.menuAsChild ?? !0,
      classNames: ["codicon", n || "codicon-chevron-down"],
      actionRunner: this._options?.actionRunner,
      hoverDelegate: this._options?.hoverDelegate,
      keybindingProvider: this._options?.getKeyBinding
    }), this._dropdownContainer && this._dropdown.render(this._dropdownContainer);
  }
  showDropdown() {
    this._dropdown.show();
  }
  dispose() {
    this._primaryAction.dispose(), this._dropdown.dispose(), super.dispose();
  }
};
GGe = re([C(5, Jo), C(6, Yr), C(7, pi), C(8, Tn), C(9, Gr), C(10, Cm), C(11, Sve)], GGe), mm(), ni(), sf(), ka(), nt(), ao();
var ska = class extends tie {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.notebookEditor = e, this.contextKeyService = t, this.cellContainer = n, this.runButtonContainer = i, this.keybindingService = a, this.contextMenuService = c, this.instantiationService = l, this.primaryMenu = this._register(o.createMenu(r, t)), this.secondaryMenu = this._register(o.createMenu(s, t)), this.createRunCellToolbar(i, n, t);
    const u = () => {
      const p = this.getCellToolbarActions(this.primaryMenu).primary[0];
      this.toolbar.setActions(p ? [p] : []);
    };
    u(), this._register(this.primaryMenu.onDidChange(u)), this._register(this.secondaryMenu.onDidChange(u)), this._register(this.notebookEditor.notebookOptions.onDidChangeOptions(u));
  }
  didRenderCell(e) {
    if (this.cellDisposables.add(tEm(this.notebookEditor, e, this.runButtonContainer)), this.notebookEditor.hasModel()) {
      const t = {
        ui: !0,
        cell: e,
        notebookEditor: this.notebookEditor,
        $mid: G0.NotebookCellActionContext
      };
      this.toolbar.context = t;
    }
  }
  getCellToolbarActions(e) {
    return dN(e.getActions({
      shouldForwardArgs: !0
    }), t => /^inline/.test(t));
  }
  createRunCellToolbar(e, t, n) {
    const i = this._register(new We()),
      r = this._register(new dr("notebook.moreRunActions", k(8346, null), "codicon-chevron-down", !0)),
      s = a => this.keybindingService.lookupKeybinding(a.id, o),
      o = this._register(DJS(n));
    this.toolbar = this._register(new yve(e, this.contextMenuService, {
      getKeyBinding: s,
      actionViewItemProvider: (a, c) => {
        i.clear();
        const l = this.getCellToolbarActions(this.primaryMenu).primary[0];
        if (!(l instanceof iv)) return;
        const u = this.getCellToolbarActions(this.secondaryMenu).secondary;
        if (!u.length) return;
        const h = this.instantiationService.createInstance(GGe, l, r, u, "notebook-cell-run-toolbar", {
          ...c,
          getKeyBinding: s
        });
        return i.add(h.onDidChangeDropdownVisibility(p => {
          t.classList.toggle("cell-run-toolbar-dropdown-active", p);
        })), h;
      },
      renderDropdownAsChildElement: !0
    }));
  }
};
ska = re([C(6, hu), C(7, Yr), C(8, Jo), C(9, wt)], ska);
function DJS(e) {
  const t = e.createScoped(document.createElement("div"));
  return VU.bindTo(t).set(!0), mn.editorTextFocus.bindTo(t).set(!0), mn.focus.bindTo(t).set(!0), mn.textInputFocus.bindTo(t).set(!0), aTr.bindTo(t).set("idle"), R9.bindTo(t).set(!0), dv.bindTo(t).set(!0), NQ.bindTo(t).set("code"), t;
}
I(), Jt();
var nEm = class extends tie {
  constructor(e, t) {
    super(), this.notebookEditor = e, this._register(Yt(t, On.DBLCLICK, n => {
      !this.currentCell || !this.notebookEditor.hasModel() || (this.currentCell.isInputCollapsed ? this.currentCell.isInputCollapsed = !1 : this.currentCell.isOutputCollapsed = !1);
    })), this._register(Yt(t, On.CLICK, n => {
      if (!this.currentCell || !this.notebookEditor.hasModel()) return;
      const i = n.target;
      i && i.classList && i.classList.contains("expandInputIcon") && (this.currentCell.isInputCollapsed = !1);
    }));
  }
};
I(), Jt(), Si(), Ar(), ut(), ao(), Kg();
var iEm = ze,
  oka = class extends tie {
    constructor(e, t, n) {
      super(), this.notebookEditor = e;
      const i = Ze(t, iEm("span.expandOutputPlaceholder"));
      i.textContent = k(8347, null);
      const r = Ze(t, iEm("span.expandOutputIcon"));
      r.classList.add(...Ft.asClassNameArray(Oe.more));
      const s = n.lookupKeybinding(iBo);
      s && (i.title = k(8348, null, s.getLabel()), t.title = k(8349, null, s.getLabel())), xp(t), this._register(Yt(r, On.CLICK, () => this.expand())), this._register(Yt(t, On.DBLCLICK, () => this.expand()));
    }
    expand() {
      !this.currentCell || !this.currentCell || this.notebookEditor.textModel.cells.indexOf(this.currentCell.model) < 0 || (this.currentCell.isOutputCollapsed = !this.currentCell.isOutputCollapsed);
    }
  };
oka = re([C(2, Yr)], oka), I(), Jt(), Si(), Ar(), ut(), Kg(), dd(), we();
var aka = class extends tie {
  constructor(e, t, n) {
    super(), this._notebookEditor = e, this._container = t, this._notebookExecutionStateService = n, this._runButtonListener = this._register(new on()), this._cellExecutionListener = this._register(new on());
  }
  didRenderCell(e) {
    this.update(e);
  }
  update(e) {
    if (!this._notebookEditor.hasModel()) {
      this._cellExecutionListener.clear(), this._runButtonListener.clear();
      return;
    }
    if (e.isInputCollapsed || e.getEditState() === X_.Editing) this._cellExecutionListener.clear(), this._runButtonListener.clear(), xp(this._container);else if (e.foldingState === 2) {
      const t = this._notebookEditor.getViewModel().getCellIndex(e),
        n = this._notebookEditor.getViewModel().getFoldedLength(t),
        i = this.getRunFoldedSectionButton({
          start: t,
          end: t + n + 1
        });
      i ? Cp(this._container, i, this.getHiddenCellsLabel(n), this.getHiddenCellHintButton(e)) : Cp(this._container, this.getHiddenCellsLabel(n), this.getHiddenCellHintButton(e)), Jg(this._container);
      const r = e.layoutInfo.previewHeight;
      this._container.style.top = `${r}px`;
    } else this._cellExecutionListener.clear(), this._runButtonListener.clear(), xp(this._container);
  }
  getHiddenCellsLabel(e) {
    const t = e === 1 ? k(8350, null) : k(8351, null, e);
    return ze("span.notebook-folded-hint-label", void 0, t);
  }
  getHiddenCellHintButton(e) {
    const t = ze("span.cell-expand-part-button");
    return t.classList.add(...Ft.asClassNameArray(Oe.more)), this._register(Yt(t, On.CLICK, () => {
      const n = this._notebookEditor.getContribution(cFe.id),
        i = this._notebookEditor.getCellIndex(e);
      typeof i == "number" && n.setFoldingStateDown(i, 1, 1);
    })), t;
  }
  getRunFoldedSectionButton(e) {
    const t = ze("span.folded-cell-run-section-button"),
      n = this._notebookEditor.getCellsInRange(e);
    if (!n.some(o => o.cellKind === eu.Code)) return;
    const s = n.some(o => {
      const a = this._notebookExecutionStateService.getCellExecution(o.uri);
      return a && a.state === R1.Executing;
    }) ? Ft.modify($Ge, "spin") : Oe.play;
    return t.classList.add(...Ft.asClassNameArray(s)), this._runButtonListener.value = Yt(t, On.CLICK, () => {
      this._notebookEditor.executeNotebookCells(n);
    }), this._cellExecutionListener.value = this._notebookExecutionStateService.onDidChangeExecution(() => {
      const a = n.some(c => {
        const l = this._notebookExecutionStateService.getCellExecution(c.uri);
        return l && l.state === R1.Executing;
      }) ? Ft.modify($Ge, "spin") : Oe.play;
      t.className = "", t.classList.add("folded-cell-run-section-button", ...Ft.asClassNameArray(a));
    }), t;
  }
  updateInternalLayoutNow(e) {
    this.update(e);
  }
};
aka = re([C(2, ET)], aka), I(), Jt(), NE(), gn(), Lr(), Si(), Ar(), we(), KP(), wd(), El(), ZYe(), ut(), Hp(), Sn(), dn(), nt(), XC(), ao(), Kg();
var cka = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.notebookEditor = e, this.viewCell = t, this.templateData = n, this.renderedEditors = i, this.accessibilityService = r, this.contextKeyService = s, this.instantiationService = o, this.languageService = a, this.configurationService = c, this.keybindingService = l, this.editor = null, this.localDisposables = this._register(new We()), this.focusSwitchDisposable = this._register(new on()), this.editorDisposables = this._register(new We()), this._isDisposed = !1, this.constructDOM(), this.editorPart = n.editorPart, this.cellEditorOptions = this._register(new vYn(this.notebookEditor.getBaseCellEditorOptions(t.language), this.notebookEditor.notebookOptions, this.configurationService)), this.cellEditorOptions.setLineNumbers(this.viewCell.lineNumbers), this.editorOptions = this.cellEditorOptions.getValue(this.viewCell.internalMetadata, this.viewCell.uri), this._register(en(() => i.delete(this.viewCell))), this.registerListeners(), this.templateData.cellParts.scheduleRenderCell(this.viewCell), this._register(en(() => {
      this.templateData.cellParts.unrenderCell(this.viewCell);
    })), this._register(this.accessibilityService.onDidChangeScreenReaderOptimized(() => {
      this.viewUpdate();
    })), this.updateForHover(), this.updateForFocusModeChange(), this.foldingState = t.foldingState, this.layoutFoldingIndicator(), this.updateFoldingIconShowClass(), this.viewCell.layoutInfo.totalHeight > 0 && this.relayoutCell(), this.viewUpdate(), this.layoutCellParts(), this._register(this.viewCell.onDidChangeLayout(() => {
      this.layoutCellParts();
    }));
  }
  layoutCellParts() {
    this.templateData.cellParts.updateInternalLayoutNow(this.viewCell);
  }
  constructDOM() {
    const e = `aria-markup-cell-${this.viewCell.id}`;
    this.markdownAccessibilityContainer = this.templateData.cellContainer, this.markdownAccessibilityContainer.id = e, this.markdownAccessibilityContainer.style.height = "1px", this.markdownAccessibilityContainer.style.overflow = "hidden", this.markdownAccessibilityContainer.style.position = "absolute", this.markdownAccessibilityContainer.style.top = "100000px", this.markdownAccessibilityContainer.style.left = "10000px", this.markdownAccessibilityContainer.ariaHidden = "false", this.templateData.rootContainer.setAttribute("aria-describedby", e), this.templateData.container.classList.toggle("webview-backed-markdown-cell", !0);
  }
  registerListeners() {
    this._register(this.viewCell.onDidChangeState(e => {
      this.templateData.cellParts.updateState(this.viewCell, e);
    })), this._register(this.viewCell.model.onDidChangeMetadata(() => {
      this.viewUpdate();
    })), this._register(this.viewCell.onDidChangeState(e => {
      if ((e.editStateChanged || e.contentChanged) && this.viewUpdate(), e.focusModeChanged && this.updateForFocusModeChange(), e.foldingStateChanged) {
        const t = this.viewCell.foldingState;
        t !== this.foldingState && (this.foldingState = t, this.layoutFoldingIndicator());
      }
      e.cellIsHoveredChanged && this.updateForHover(), e.inputCollapsedChanged && (this.updateCollapsedState(), this.viewUpdate()), e.cellLineNumberChanged && this.cellEditorOptions.setLineNumbers(this.viewCell.lineNumbers);
    })), this._register(this.notebookEditor.notebookOptions.onDidChangeOptions(e => {
      e.showFoldingControls && this.updateFoldingIconShowClass();
    })), this._register(this.viewCell.onDidChangeLayout(e => {
      const t = this.editor?.getLayoutInfo();
      e.outerWidth && this.viewCell.getEditState() === X_.Editing && t && t.width !== this.viewCell.layoutInfo.editorWidth && this.onCellEditorWidthChange();
    })), this._register(this.cellEditorOptions.onDidChange(() => this.updateMarkupCellOptions()));
  }
  updateMarkupCellOptions() {
    if (this.updateEditorOptions(this.cellEditorOptions.getUpdatedValue(this.viewCell.internalMetadata, this.viewCell.uri)), this.editor) {
      this.editor.updateOptions(this.cellEditorOptions.getUpdatedValue(this.viewCell.internalMetadata, this.viewCell.uri));
      const e = new So();
      this._register({
        dispose() {
          e.dispose(!0);
        }
      }), Pk(this.viewCell.resolveTextModel(), e.token).then(t => {
        this._isDisposed || t && t.updateOptions({
          indentSize: this.cellEditorOptions.indentSize,
          tabSize: this.cellEditorOptions.tabSize,
          insertSpaces: this.cellEditorOptions.insertSpaces
        });
      });
    }
  }
  updateCollapsedState() {
    this.viewCell.isInputCollapsed ? this.notebookEditor.hideMarkupPreviews([this.viewCell]) : this.notebookEditor.unhideMarkupPreviews([this.viewCell]);
  }
  updateForHover() {
    this.templateData.container.classList.toggle("markdown-cell-hover", this.viewCell.cellIsHovered);
  }
  updateForFocusModeChange() {
    this.viewCell.focusMode === Qw.Editor && this.focusEditorIfNeeded(), this.templateData.container.classList.toggle("cell-editor-focus", this.viewCell.focusMode === Qw.Editor);
  }
  dispose() {
    this._isDisposed = !0, this.notebookEditor.getActiveCell() === this.viewCell && this.viewCell.focusMode === Qw.Editor && (this.notebookEditor.hasEditorFocus() || this.notebookEditor.getDomNode().ownerDocument.activeElement === this.notebookEditor.getDomNode().ownerDocument.body) && this.notebookEditor.focusContainer(), this.viewCell.detachTextEditor(), super.dispose();
  }
  updateFoldingIconShowClass() {
    const e = this.notebookEditor.notebookOptions.getDisplayOptions().showFoldingControls;
    this.templateData.foldingIndicator.classList.remove("mouseover", "always"), this.templateData.foldingIndicator.classList.add(e);
  }
  viewUpdate() {
    this.viewCell.isInputCollapsed ? this.viewUpdateCollapsed() : this.viewCell.getEditState() === X_.Editing ? this.viewUpdateEditing() : this.viewUpdatePreview();
  }
  viewUpdateCollapsed() {
    Jg(this.templateData.cellInputCollapsedContainer), xp(this.editorPart), this.templateData.cellInputCollapsedContainer.innerText = "", Ze(this.templateData.cellInputCollapsedContainer, ze("span")).classList.add(...Ft.asClassNameArray(Oe.markdown));
    const t = ze("div");
    t.classList.add("cell-collapse-preview");
    const n = this.getRichText(this.viewCell.textBuffer, this.viewCell.language);
    USi(t, n), this.templateData.cellInputCollapsedContainer.appendChild(t);
    const i = Ze(t, ze("span.expandInputIcon"));
    i.classList.add(...Ft.asClassNameArray(Oe.more));
    const r = this.keybindingService.lookupKeybinding(Far);
    r && (t.title = k(8352, null, r.getLabel()), i.title = k(8353, null, r.getLabel())), this.markdownAccessibilityContainer.ariaHidden = "true", this.templateData.container.classList.toggle("input-collapsed", !0), this.viewCell.renderedMarkdownHeight = 0, this.viewCell.layoutChange({});
  }
  getRichText(e, t) {
    return dYc(this.languageService, e.getLineContent(1), t);
  }
  viewUpdateEditing() {
    let e;
    if (Jg(this.editorPart), this.markdownAccessibilityContainer.ariaHidden = "true", xp(this.templateData.cellInputCollapsedContainer), this.notebookEditor.hideMarkupPreviews([this.viewCell]), this.templateData.container.classList.toggle("input-collapsed", !1), this.templateData.container.classList.toggle("markdown-cell-edit-mode", !0), this.editor && this.editor.hasModel()) e = this.editor.getContentHeight(), this.viewCell.attachTextEditor(this.editor), this.focusEditorIfNeeded(), this.bindEditorListeners(this.editor), this.editor.layout({
      width: this.viewCell.layoutInfo.editorWidth,
      height: e
    });else {
      this.editorDisposables.clear();
      const t = this.notebookEditor.notebookOptions.computeMarkdownCellEditorWidth(this.notebookEditor.getLayoutInfo().width),
        n = this.viewCell.lineCount,
        i = this.viewCell.layoutInfo.fontInfo?.lineHeight || 17,
        r = this.notebookEditor.notebookOptions.computeEditorPadding(this.viewCell.internalMetadata, this.viewCell.uri);
      e = Math.max(n, 1) * i + r.top + r.bottom, this.templateData.editorContainer.innerText = "";
      const s = this.contextKeyService.createScoped(this.templateData.editorPart);
      mn.inCompositeEditor.bindTo(s).set(!0);
      const o = this.editorDisposables.add(this.instantiationService.createChild(new wy([Tn, s])));
      this.editorDisposables.add(s), this.editor = this.editorDisposables.add(o.createInstance(Ow, this.templateData.editorContainer, {
        ...this.editorOptions,
        dimension: {
          width: t,
          height: e
        }
      }, {
        contributions: this.notebookEditor.creationOptions.cellEditorContributions
      })), this.templateData.currentEditor = this.editor, this.editorDisposables.add(this.editor.onDidBlurEditorWidget(() => {
        this.editor && eSe.get(this.editor)?.stopHighlighting();
      })), this.editorDisposables.add(this.editor.onDidFocusEditorWidget(() => {
        this.editor && eSe.get(this.editor)?.restoreViewState(!0);
      }));
      const a = new So();
      this.editorDisposables.add({
        dispose() {
          a.dispose(!0);
        }
      }), Pk(this.viewCell.resolveTextModel(), a.token).then(c => {
        if (!c) return;
        this.editor.setModel(c), c.updateOptions({
          indentSize: this.cellEditorOptions.indentSize,
          tabSize: this.cellEditorOptions.tabSize,
          insertSpaces: this.cellEditorOptions.insertSpaces
        });
        const l = this.editor.getContentHeight();
        l !== e && (this.editor.layout({
          width: t,
          height: l
        }), e = l), this.viewCell.attachTextEditor(this.editor), this.viewCell.getEditState() === X_.Editing && this.focusEditorIfNeeded(), this.bindEditorListeners(this.editor), this.viewCell.editorHeight = e;
      });
    }
    this.viewCell.editorHeight = e, this.focusEditorIfNeeded(), this.renderedEditors.set(this.viewCell, this.editor);
  }
  viewUpdatePreview() {
    this.viewCell.detachTextEditor(), xp(this.editorPart), xp(this.templateData.cellInputCollapsedContainer), this.markdownAccessibilityContainer.ariaHidden = "false", this.templateData.container.classList.toggle("input-collapsed", !1), this.templateData.container.classList.toggle("markdown-cell-edit-mode", !1), this.renderedEditors.delete(this.viewCell), this.markdownAccessibilityContainer.innerText = "", this.viewCell.renderedHtml && (this.accessibilityService.isScreenReaderOptimized() ? USi(this.markdownAccessibilityContainer, this.viewCell.renderedHtml) : Hd(this.markdownAccessibilityContainer)), this.notebookEditor.createMarkupPreview(this.viewCell);
  }
  focusEditorIfNeeded() {
    if (this.viewCell.focusMode === Qw.Editor && (this.notebookEditor.hasEditorFocus() || this.notebookEditor.getDomNode().ownerDocument.activeElement === this.notebookEditor.getDomNode().ownerDocument.body)) {
      if (!this.editor) return;
      this.editor.focus();
      const e = this.editor.getSelection();
      if (!e) return;
      this.notebookEditor.revealRangeInViewAsync(this.viewCell, e);
    }
  }
  layoutEditor(e) {
    this.editor?.layout(e);
  }
  onCellEditorWidthChange() {
    const e = this.editor.getContentHeight();
    this.layoutEditor({
      width: this.viewCell.layoutInfo.editorWidth,
      height: e
    });
  }
  relayoutCell() {
    this.notebookEditor.layoutNotebookCell(this.viewCell, this.viewCell.layoutInfo.totalHeight), this.layoutFoldingIndicator();
  }
  updateEditorOptions(e) {
    this.editorOptions = e, this.editor?.updateOptions(this.editorOptions);
  }
  layoutFoldingIndicator() {
    switch (this.foldingState) {
      case 0:
        this.templateData.foldingIndicator.style.display = "none", this.templateData.foldingIndicator.innerText = "";
        break;
      case 2:
        this.templateData.foldingIndicator.style.display = "", Cp(this.templateData.foldingIndicator, D5(H1m));
        break;
      case 1:
        this.templateData.foldingIndicator.style.display = "", Cp(this.templateData.foldingIndicator, D5(W1m));
        break;
      default:
        break;
    }
  }
  bindEditorListeners(e) {
    this.localDisposables.clear(), this.focusSwitchDisposable.clear(), this.localDisposables.add(e.onDidContentSizeChange(n => {
      n.contentHeightChanged && this.onCellEditorHeightChange(e, n.contentHeight);
    })), this.localDisposables.add(e.onDidChangeCursorSelection(n => {
      if (n.source === "restoreState") return;
      const i = e.getSelections();
      if (i?.length) {
        const r = e.getContentHeight(),
          s = this.viewCell.layoutInfo.editorHeight;
        r !== s && this.onCellEditorHeightChange(e, r);
        const o = i[i.length - 1];
        this.notebookEditor.revealRangeInViewAsync(this.viewCell, o);
      }
    }));
    const t = () => this.viewCell.focusMode = e.hasWidgetFocus() ? Qw.Editor : Qw.Container;
    this.localDisposables.add(e.onDidFocusEditorWidget(() => {
      t();
    })), this.localDisposables.add(e.onDidBlurEditorWidget(() => {
      this.templateData.container.ownerDocument.activeElement?.contains(this.templateData.container) ? this.focusSwitchDisposable.value = nl(() => t(), 300) : t();
    })), t();
  }
  onCellEditorHeightChange(e, t) {
    const n = e.getLayoutInfo();
    this.viewCell.editorHeight = t, e.layout({
      width: n.width,
      height: t
    });
  }
};
cka = re([C(4, Cm), C(5, Tn), C(6, wt), C(7, gc), C(8, qt), C(9, Yr)], cka), dd();
var vP = ze,
  lka = class extends Ee {
    constructor(e, t) {
      super(), this.configurationService = t;
      const n = this.configurationService.getValue("editor");
      this.lineHeight = Tue.createFromRawSettings(n, M5.getInstance(e).value).lineHeight;
    }
    getHeight(e) {
      return e.getHeight(this.lineHeight);
    }
    getDynamicHeight(e) {
      return e.getDynamicHeight();
    }
    getTemplateId(e) {
      return e.cellKind === eu.Markup ? $nn.TEMPLATE_ID : Hnn.TEMPLATE_ID;
    }
  };
lka = re([C(1, qt)], lka);
var rEm = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.instantiationService = e, this.notebookEditor = t, this.contextMenuService = n, this.menuService = i, this.keybindingService = s, this.notificationService = o, this.contextKeyServiceProvider = a, this.dndController = l, this.editorOptions = this._register(new vYn(this.notebookEditor.getBaseCellEditorOptions(c), this.notebookEditor.notebookOptions, r));
    }
    dispose() {
      super.dispose(), this.dndController = void 0;
    }
  },
  $nn = class extends rEm {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(s, e, o, a, r, c, l, i, "markdown", t), this.renderedEditors = n, this._notebookExecutionStateService = u;
    }
    get templateId() {
      return $nn.TEMPLATE_ID;
    }
    renderTemplate(e) {
      e.classList.add("markdown-cell-row");
      const t = Ze(e, ze(".cell-inner-container")),
        n = new We(),
        i = n.add(this.contextKeyServiceProvider(t)),
        r = Ze(e, vP(".cell-decoration")),
        s = Ze(t, vP(".cell-title-toolbar")),
        o = new KW(Ze(t, vP(".cell-focus-indicator.cell-focus-indicator-top"))),
        a = new KW(Ze(t, ze(".cell-focus-indicator.cell-focus-indicator-side.cell-focus-indicator-left"))),
        c = Ze(a.domNode, ze(".notebook-folding-indicator")),
        l = new KW(Ze(t, ze(".cell-focus-indicator.cell-focus-indicator-side.cell-focus-indicator-right"))),
        u = Ze(t, vP(".cell.code")),
        h = Ze(u, vP(".cell-editor-part")),
        p = Ze(u, vP(".input-collapse-container"));
      p.style.display = "none";
      const g = Ze(h, vP(".cell-editor-container"));
      h.style.display = "none";
      const f = Ze(t, vP(".cell-comment-container")),
        v = Ze(t, vP(".cell.markdown")),
        b = Ze(t, vP(".cell-bottom-toolbar-container")),
        y = n.add(this.instantiationService.createChild(new wy([Tn, i]))),
        w = {
          toggle: (D, L) => t.classList.toggle(D, L)
        },
        E = n.add(y.createInstance(FTr, s, w, this.notebookEditor.creationOptions.menuIds.cellTitleToolbar, this.notebookEditor.creationOptions.menuIds.cellDeleteToolbar, this.notebookEditor)),
        x = new KW(Ze(t, vP(".cell-focus-indicator.cell-focus-indicator-bottom"))),
        A = new D1m(Ii(e), [n.add(y.createInstance(NTr, this.notebookEditor, t, h, void 0)), n.add(new eEm(this.notebookEditor, E, o, a, l, x)), n.add(new aka(this.notebookEditor, Ze(t, vP(".notebook-folded-hint")), this._notebookExecutionStateService)), n.add(new ZTm(this.notebookEditor, e, r)), n.add(y.createInstance(LTr, this.notebookEditor, f)), n.add(new nEm(this.notebookEditor, p)), n.add(new JTm(t, void 0, this.notebookEditor)), n.add(new GTm(t)), n.add(y.createInstance(DTr, this.notebookEditor))], [E, n.add(y.createInstance(OTr, this.notebookEditor, s, b))]);
      return n.add(A), {
        rootContainer: e,
        cellInputCollapsedContainer: p,
        instantiationService: y,
        container: t,
        cellContainer: v,
        editorPart: h,
        editorContainer: g,
        foldingIndicator: c,
        templateDisposables: n,
        elementDisposables: n.add(new We()),
        cellParts: A,
        toJSON: () => ({})
      };
    }
    renderElement(e, t, n, i) {
      if (!this.notebookEditor.hasModel()) throw new Error("The notebook editor is not attached with view model yet.");
      n.currentRenderedCell = e, n.currentEditor = void 0, n.editorPart.style.display = "none", n.cellContainer.innerText = "", i !== void 0 && n.elementDisposables.add(n.instantiationService.createInstance(cka, this.notebookEditor, e, n, this.renderedEditors));
    }
    disposeTemplate(e) {
      e.templateDisposables.dispose();
    }
    disposeElement(e, t, n) {
      n.elementDisposables.clear();
    }
  };
$nn.TEMPLATE_ID = "markdown_cell", $nn = re([C(4, qt), C(5, wt), C(6, Jo), C(7, hu), C(8, Yr), C(9, pi), C(10, ET)], $nn);
var Hnn = class extends rEm {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(c, e, o, a, s, l, u, r, ky, i), this.renderedEditors = t, this.editorPool = n;
  }
  get templateId() {
    return Hnn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    e.classList.add("code-cell-row");
    const t = Ze(e, ze(".cell-inner-container")),
      n = new We(),
      i = n.add(this.contextKeyServiceProvider(t)),
      r = Ze(e, vP(".cell-decoration")),
      s = new KW(Ze(t, vP(".cell-focus-indicator.cell-focus-indicator-top"))),
      o = Ze(t, vP(".cell-title-toolbar")),
      a = new KW(Ze(t, ze(".cell-focus-indicator.cell-focus-indicator-side.cell-focus-indicator-left"))),
      c = Ze(t, vP(".cell.code")),
      l = Ze(c, vP(".run-button-container")),
      u = Ze(c, vP(".input-collapse-container"));
    u.style.display = "none";
    const h = Ze(a.domNode, vP("div.execution-count-label"));
    h.title = k(8358, null);
    const p = Ze(c, vP(".cell-editor-part")),
      g = Ze(p, vP(".cell-editor-container")),
      f = Ze(t, vP(".cell-comment-container")),
      v = n.add(this.contextKeyServiceProvider(p)),
      b = n.add(this.instantiationService.createChild(new wy([Tn, v])));
    mn.inCompositeEditor.bindTo(v).set(!0);
    const y = b.createInstance(Ow, g, {
      ...this.editorOptions.getDefaultValue(),
      dimension: {
        width: 0,
        height: 0
      },
      scrollbar: {
        vertical: "hidden",
        horizontal: "auto",
        handleMouseWheel: !1,
        useShadows: !1
      }
    }, {
      contributions: this.notebookEditor.creationOptions.cellEditorContributions
    });
    n.add(y);
    const w = new KW(Ze(t, vP(".output"))),
      E = Ze(w.domNode, vP(".output-collapse-container")),
      x = new KW(Ze(t, vP(".output-show-more-container"))),
      A = new KW(Ze(t, ze(".cell-focus-indicator.cell-focus-indicator-side.cell-focus-indicator-right"))),
      M = Ze(t, vP(".cell-editor-focus-sink"));
    M.setAttribute("tabindex", "0");
    const D = Ze(t, vP(".cell-bottom-toolbar-container")),
      L = new KW(Ze(t, vP(".cell-focus-indicator.cell-focus-indicator-bottom"))),
      O = n.add(this.instantiationService.createChild(new wy([Tn, i]))),
      F = {
        toggle: (X, K) => t.classList.toggle(X, K)
      },
      H = n.add(O.createInstance(FTr, o, F, this.notebookEditor.creationOptions.menuIds.cellTitleToolbar, this.notebookEditor.creationOptions.menuIds.cellDeleteToolbar, this.notebookEditor)),
      B = n.add(new eEm(this.notebookEditor, H, s, a, A, L)),
      G = [B, n.add(O.createInstance(NTr, this.notebookEditor, t, p, y)), n.add(O.createInstance(JSa, p, u)), n.add(new ZTm(this.notebookEditor, e, r)), n.add(O.createInstance(LTr, this.notebookEditor, f)), n.add(O.createInstance(QSa, this.notebookEditor, h)), n.add(O.createInstance(oka, this.notebookEditor, E)), n.add(new nEm(this.notebookEditor, u)), n.add(new JTm(t, M, this.notebookEditor)), n.add(new GTm(t)), n.add(O.createInstance(DTr, this.notebookEditor))],
      {
        cellExecutePrimary: j,
        cellExecuteToolbar: q
      } = this.notebookEditor.creationOptions.menuIds;
    j && q && G.push(n.add(O.createInstance(ska, this.notebookEditor, i, t, l, j, q)));
    const z = new D1m(Ii(e), G, [H, n.add(O.createInstance(OTr, this.notebookEditor, o, D))]);
    n.add(z);
    const Y = {
        rootContainer: e,
        editorPart: p,
        cellInputCollapsedContainer: u,
        cellOutputCollapsedContainer: E,
        instantiationService: O,
        container: t,
        cellContainer: c,
        focusSinkElement: M,
        outputContainer: w,
        outputShowMoreContainer: x,
        editor: y,
        templateDisposables: n,
        elementDisposables: n.add(new We()),
        cellParts: z,
        toJSON: () => ({})
      },
      Z = [a.domNode, B.codeFocusIndicator.domNode, B.outputFocusIndicator.domNode];
    return this.dndController?.registerDragHandle(Y, e, Z, () => new IJS().getDragImage(Y, Y.editor, "code")), Y;
  }
  renderElement(e, t, n, i) {
    if (!this.notebookEditor.hasModel()) throw new Error("The notebook editor is not attached with view model yet.");
    n.currentRenderedCell = e, i !== void 0 && (n.outputContainer.domNode.innerText = "", n.outputContainer.domNode.appendChild(n.cellOutputCollapsedContainer), n.elementDisposables.add(n.instantiationService.createInstance(rka, this.notebookEditor, e, n, this.editorPool)), this.renderedEditors.set(e, n.editor));
  }
  disposeTemplate(e) {
    e.templateDisposables.dispose();
  }
  disposeElement(e, t, n, i) {
    n.elementDisposables.clear(), this.renderedEditors.delete(e);
  }
};
Hnn.TEMPLATE_ID = "code_cell", Hnn = re([C(5, qt), C(6, Jo), C(7, hu), C(8, wt), C(9, Yr), C(10, pi)], Hnn), I(), Ct(), we();
var PJS = class extends Ee {
  constructor() {
    super(...arguments), this._onDidChangeLayout = this._register(new be()), this.onDidChangeLayout = this._onDidChangeLayout.event, this._onDidChangeMetadata = this._register(new be()), this.onDidChangeMetadata = this._onDidChangeMetadata.event, this._onDidChangeCellState = this._register(new be()), this.onDidChangeCellState = this._onDidChangeCellState.event;
  }
  emit(e) {
    for (let t = 0, n = e.length; t < n; t++) {
      const i = e[t];
      switch (i.type) {
        case MTr.LayoutChanged:
          this._onDidChangeLayout.fire(i);
          break;
        case MTr.MetadataChanged:
          this._onDidChangeMetadata.fire(i);
          break;
        case MTr.CellStateChanged:
          this._onDidChangeCellState.fire(i);
          break;
      }
    }
  }
};
I(), HT(), Dfe(), ii(), Ct(), we(), mA(), Ls(), rr(), pyn(), bzc(), Av(), jl(), nt(), zP(), I(), HT(), gn(), we(), rr(), Aft(), Sn(), I(), we(), gXs(), oc(), Kg();