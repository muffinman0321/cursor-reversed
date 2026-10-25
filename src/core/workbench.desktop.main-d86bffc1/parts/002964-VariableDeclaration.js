var vak = "InteractiveEditorViewState",
  CXn = 8,
  i0a = 10,
  TXn = 8,
  r0a = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super(yZi, e, t, n), this._accessibilityService = b, this._notebookWidget = {
        value: void 0
      }, this._widgetDisposableStore = this._register(new We()), this._groupListener = this._register(new on()), this._onDidFocusWidget = this._register(new be()), this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeScroll = this._register(new be()), this.onDidChangeScroll = this._onDidChangeScroll.event, this._notebookWidgetService = r, this._configurationService = l, this._notebookKernelService = o, this._languageService = a, this._keybindingService = c, this._menuService = u, this._contextMenuService = h, this._editorGroupService = p, this._extensionService = v, this._rootElement = ze(".interactive-editor"), this._contextKeyService = this._register(s.createScoped(this._rootElement)), this._contextKeyService.createKey("isCompositeNotebook", !0), this._instantiationService = this._register(i.createChild(new wy([Tn, this._contextKeyService]))), this._editorOptions = this._computeEditorOptions(), this._register(this._configurationService.onDidChangeConfiguration(y => {
        (y.affectsConfiguration("editor") || y.affectsConfiguration("notebook")) && (this._editorOptions = this._computeEditorOptions());
      })), this._notebookOptions = i.createInstance(qRt, this.window, !0, {
        cellToolbarInteraction: "hover",
        globalToolbar: !0,
        stickyScrollEnabled: !1,
        dragAndDropEnabled: !1,
        disableRulers: !0
      }), this._editorMemento = this.getEditorMemento(p, g, vak), this._register(this._keybindingService.onDidUpdateKeybindings(this._updateInputHint, this)), this._register(f.onDidChangeExecution(y => {
        if (y.type === Wz.cell && xc(y.notebook, this._notebookWidget.value?.viewModel?.notebookDocument.uri)) {
          const w = this._notebookWidget.value?.getCellByHandle(y.cellHandle);
          w && y.changed?.state && this._scrollIfNecessary(w);
        }
      }));
    }
    get onDidFocus() {
      return this._onDidFocusWidget.event;
    }
    get inputCellContainerHeight() {
      return 21 + CXn * 2 + TXn * 2;
    }
    get inputCellEditorHeight() {
      return 19 + TXn * 2;
    }
    createEditor(e) {
      Ze(e, this._rootElement), this._rootElement.style.position = "relative", this._notebookEditorContainer = Ze(this._rootElement, ze(".notebook-editor-container")), this._inputCellContainer = Ze(this._rootElement, ze(".input-cell-container")), this._inputCellContainer.style.position = "absolute", this._inputCellContainer.style.height = `${this.inputCellContainerHeight}px`, this._inputFocusIndicator = Ze(this._inputCellContainer, ze(".input-focus-indicator")), this._inputRunButtonContainer = Ze(this._inputCellContainer, ze(".run-button-container")), this._setupRunButtonToolbar(this._inputRunButtonContainer), this._inputEditorContainer = Ze(this._inputCellContainer, ze(".input-editor-container")), this._createLayoutStyles();
    }
    _setupRunButtonToolbar(e) {
      const t = this._register(this._menuService.createMenu(Le.ReplInputExecute, this._contextKeyService));
      this._runbuttonToolbar = this._register(new yve(e, this._contextMenuService, {
        getKeyBinding: r => this._keybindingService.lookupKeybinding(r.id),
        actionViewItemProvider: (r, s) => ED(this._instantiationService, r, s),
        renderDropdownAsChildElement: !0
      }));
      const {
        primary: n,
        secondary: i
      } = dN(t.getActions({
        shouldForwardArgs: !0
      }));
      this._runbuttonToolbar.setActions([...n, ...i]);
    }
    _createLayoutStyles() {
      this._styleElement = pS(this._rootElement);
      const e = [],
        {
          codeCellLeftMargin: t,
          cellRunGutter: n
        } = this._notebookOptions.getLayoutConfiguration(),
        {
          focusIndicator: i
        } = this._notebookOptions.getDisplayOptions(),
        r = this._notebookOptions.getCellEditorContainerLeftMargin();
      e.push(`
			.interactive-editor .input-cell-container {
				padding: ${CXn}px ${i0a}px ${CXn}px ${r}px;
			}
		`), i === "gutter" ? e.push(`
				.interactive-editor .input-cell-container:focus-within .input-focus-indicator::before {
					border-color: var(--vscode-notebook-focusedCellBorder) !important;
				}
				.interactive-editor .input-focus-indicator::before {
					border-color: var(--vscode-notebook-inactiveFocusedCellBorder) !important;
				}
				.interactive-editor .input-cell-container .input-focus-indicator {
					display: block;
					top: ${CXn}px;
				}
				.interactive-editor .input-cell-container {
					border-top: 1px solid var(--vscode-notebook-inactiveFocusedCellBorder);
				}
			`) : e.push(`
				.interactive-editor .input-cell-container {
					border-top: 1px solid var(--vscode-notebook-inactiveFocusedCellBorder);
				}
				.interactive-editor .input-cell-container .input-focus-indicator {
					display: none;
				}
			`), e.push(`
			.interactive-editor .input-cell-container .run-button-container {
				width: ${n}px;
				left: ${t}px;
				margin-top: ${TXn - 2}px;
			}
		`), this._styleElement.textContent = e.join(`
`);
    }
    _computeEditorOptions() {
      let e;
      this._codeEditorWidget && (e = this._codeEditorWidget.getModel()?.getLanguageId());
      const t = lu(this._configurationService.getValue("editor", {
          overrideIdentifier: e
        })),
        n = TRt(this._configurationService);
      return Object.freeze({
        ...t,
        ...n,
        ariaLabel: k(9116, null),
        glyphMargin: !0,
        padding: {
          top: TXn,
          bottom: TXn
        },
        hover: {
          enabled: !0
        },
        rulers: []
      });
    }
    saveState() {
      this._saveEditorViewState(this.input), super.saveState();
    }
    getViewState() {
      const e = this.input;
      if (e instanceof WQ) return this._saveEditorViewState(e), this._loadNotebookEditorViewState(e);
    }
    _saveEditorViewState(e) {
      if (this._notebookWidget.value && e instanceof WQ) {
        if (this._notebookWidget.value.isDisposed) return;
        const t = this._notebookWidget.value.getEditorViewState(),
          n = this._codeEditorWidget.saveViewState();
        this._editorMemento.saveEditorState(this.group, e.resource, {
          notebook: t,
          input: n
        });
      }
    }
    _loadNotebookEditorViewState(e) {
      const t = this._editorMemento.loadEditorState(this.group, e.resource);
      if (t) return t;
      for (const n of this._editorGroupService.getGroups(1)) if (n.activeEditorPane !== this && n.activeEditorPane === this && n.activeEditor?.matches(e)) {
        const i = this._notebookWidget.value?.getEditorViewState(),
          r = this._codeEditorWidget.saveViewState();
        return {
          notebook: i,
          input: r
        };
      }
    }
    async setInput(e, t, n, i) {
      this._notebookWidget.value?.onWillHide(), this._codeEditorWidget?.dispose(), this._widgetDisposableStore.clear(), this._notebookWidget = this._instantiationService.invokeFunction(this._notebookWidgetService.retrieveWidget, this.group.id, e, {
        isReplHistory: !0,
        isReadOnly: !0,
        contributions: Nnn.getSomeEditorContributions([rMt.id, sMt.id, JSe.id]),
        menuIds: {
          notebookToolbar: Le.InteractiveToolbar,
          cellTitleToolbar: Le.InteractiveCellTitle,
          cellDeleteToolbar: Le.InteractiveCellDelete,
          cellInsertToolbar: Le.NotebookCellBetween,
          cellTopInsertToolbar: Le.NotebookCellListTop,
          cellExecuteToolbar: Le.InteractiveCellExecute,
          cellExecutePrimary: void 0
        },
        cellEditorContributions: YC.getSomeEditorContributions([bWe, xH.ID, FI.ID, Tae.ID, kne.ID]),
        options: this._notebookOptions,
        codeWindow: this.window
      }, void 0, this.window);
      const r = ["workbench.notebook.cellToolbar", "editor.contrib.inlineCompletionsController"],
        s = Tka().cellEditorContributions?.filter(u => r.indexOf(u.id) === -1);
      if (this._codeEditorWidget = this._instantiationService.createInstance(Ow, this._inputEditorContainer, this._editorOptions, {
        isSimpleWidget: !1,
        contributions: s
      }), this._lastLayoutDimensions) {
        this._notebookEditorContainer.style.height = `${this._lastLayoutDimensions.dimension.height - this.inputCellContainerHeight}px`, this._notebookWidget.value.layout(new Pc(this._lastLayoutDimensions.dimension.width, this._lastLayoutDimensions.dimension.height - this.inputCellContainerHeight), this._notebookEditorContainer);
        const u = this._notebookOptions.getCellEditorContainerLeftMargin(),
          h = Math.min(this._lastLayoutDimensions.dimension.height / 2, this.inputCellEditorHeight);
        this._codeEditorWidget.layout(this._validateDimension(this._lastLayoutDimensions.dimension.width - u - i0a, h)), this._inputFocusIndicator.style.height = `${this.inputCellEditorHeight}px`, this._inputCellContainer.style.top = `${this._lastLayoutDimensions.dimension.height - this.inputCellContainerHeight}px`, this._inputCellContainer.style.width = `${this._lastLayoutDimensions.dimension.width}px`;
      }
      await super.setInput(e, t, n, i);
      const o = await e.resolve();
      if (this._runbuttonToolbar && (this._runbuttonToolbar.context = e.resource), o === null) throw new Error("The REPL model could not be resolved");
      this._notebookWidget.value?.setParentContextKeyService(this._contextKeyService);
      const a = t?.viewState ?? this._loadNotebookEditorViewState(e);
      await this._extensionService.whenInstalledExtensionsRegistered(), await this._notebookWidget.value.setModel(o.notebook, a?.notebook, void 0, "repl"), o.notebook.setCellCollapseDefault(this._notebookOptions.getCellCollapseDefault()), this._notebookWidget.value.setOptions({
        isReadOnly: !0
      }), this._widgetDisposableStore.add(this._notebookWidget.value.onDidResizeOutput(u => {
        this._scrollIfNecessary(u);
      })), this._widgetDisposableStore.add(this._notebookWidget.value.onDidFocusWidget(() => this._onDidFocusWidget.fire())), this._widgetDisposableStore.add(this._notebookOptions.onDidChangeOptions(u => {
        (u.compactView || u.focusIndicator) && (this._styleElement?.remove(), this._createLayoutStyles()), this._lastLayoutDimensions && this.isVisible() && this.layout(this._lastLayoutDimensions.dimension, this._lastLayoutDimensions.position), u.interactiveWindowCollapseCodeCells && o.notebook.setCellCollapseDefault(this._notebookOptions.getCellCollapseDefault());
      }));
      const c = await e.resolveInput(o.notebook);
      this._codeEditorWidget.setModel(c), a?.input && this._codeEditorWidget.restoreViewState(a.input), this._editorOptions = this._computeEditorOptions(), this._codeEditorWidget.updateOptions(this._editorOptions), this._widgetDisposableStore.add(this._codeEditorWidget.onDidFocusEditorWidget(() => this._onDidFocusWidget.fire())), this._widgetDisposableStore.add(this._codeEditorWidget.onDidContentSizeChange(u => {
        u.contentHeightChanged && this._lastLayoutDimensions && this._layoutWidgets(this._lastLayoutDimensions.dimension, this._lastLayoutDimensions.position);
      })), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeCursorPosition(u => this._onDidChangeSelection.fire({
        reason: this._toEditorPaneSelectionChangeReason(u)
      }))), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeModelContent(() => this._onDidChangeSelection.fire({
        reason: 3
      }))), this._widgetDisposableStore.add(this._notebookKernelService.onDidChangeNotebookAffinity(this._syncWithKernel, this)), this._widgetDisposableStore.add(this._notebookKernelService.onDidChangeSelectedNotebooks(this._syncWithKernel, this)), this._widgetDisposableStore.add(this.themeService.onDidColorThemeChange(() => {
        this.isVisible() && this._updateInputHint();
      })), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeModelContent(() => {
        this.isVisible() && this._updateInputHint();
      })), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeModelDecorations(() => {
        this.isVisible() && this._updateInputHint();
      }));
      const l = wct.bindTo(this._contextKeyService);
      e.resource && e.historyService.has(e.resource) ? l.set("top") : l.set("none"), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeCursorPosition(({
        position: u
      }) => {
        const h = this._codeEditorWidget._getViewModel(),
          p = h.getLineCount(),
          g = h.getLineLength(p) + 1,
          f = h.coordinatesConverter.convertModelPositionToViewPosition(u),
          v = f.lineNumber === 1 && f.column === 1,
          b = f.lineNumber === p && f.column === g;
        v ? b ? l.set("both") : l.set("top") : b ? l.set("bottom") : l.set("none");
      })), this._widgetDisposableStore.add(c.onDidChangeContent(() => {
        const u = c.getValue();
        if (this.input?.resource && u !== "") {
          const h = this.input.historyService;
          h.matchesCurrent(this.input.resource, u) || h.replaceLast(this.input.resource, u);
        }
      })), this._widgetDisposableStore.add(this._notebookWidget.value.onDidScroll(() => this._onDidChangeScroll.fire())), this._widgetDisposableStore.add(this._notebookWidget.value.onDidChangeViewCells(this.handleViewCellChange, this)), this._updateInputHint(), this._syncWithKernel();
    }
    handleViewCellChange(e) {
      const t = this._notebookWidget.value;
      if (t) for (const n of e.splices) {
        const [i, r, s] = n;
        if (s.length) {
          const o = t.viewModel;
          if (o) {
            this.handleAppend(t, o);
            break;
          }
        }
      }
    }
    handleAppend(e, t) {
      this._notebookWidgetService.updateReplContextKey(t.notebookDocument.uri.toString());
      const n = this._configurationService.getValue("accessibility.replEditor.autoFocusReplExecution");
      this._accessibilityService.isScreenReaderOptimized() && (n === "lastExecution" ? setTimeout(() => {
        const i = t.length - 1;
        if (i >= 0) {
          const r = t.viewCells[i];
          e.focusNotebookCell(r, "container");
        }
      }, 0) : n === "input" && this._codeEditorWidget.focus());
    }
    setOptions(e) {
      this._notebookWidget.value?.setOptions(e), super.setOptions(e);
    }
    _toEditorPaneSelectionChangeReason(e) {
      switch (e.source) {
        case "api":
          return 1;
        case "code.navigation":
          return 4;
        case "code.jump":
          return 5;
        default:
          return 2;
      }
    }
    _cellAtBottom(e) {
      const t = this._notebookWidget.value?.visibleRanges || [];
      return this._notebookWidget.value?.getCellIndex(e) === Math.max(...t.map(i => i.end - 1));
    }
    _scrollIfNecessary(e) {
      this._notebookWidget.value.getCellIndex(e) === this._notebookWidget.value.getLength() - 1 && (this._configurationService.getValue(_Fe.interactiveWindowAlwaysScrollOnNewCell) || this._cellAtBottom(e)) && this._notebookWidget.value.scrollToBottom();
    }
    _syncWithKernel() {
      const e = this._notebookWidget.value?.textModel,
        t = this._codeEditorWidget.getModel();
      if (e && t) {
        const n = this._notebookKernelService.getMatchingKernel(e),
          i = n.selected ?? (n.suggestions.length === 1 ? n.suggestions[0] : void 0) ?? (n.all.length === 1 ? n.all[0] : void 0);
        if (i) {
          const r = i.supportedLanguages[0];
          if (r && r !== "plaintext") {
            const s = this._languageService.createById(r).languageId;
            t.setLanguage(s);
          }
          ySa.bindTo(this._contextKeyService).set(i.id);
        }
      }
    }
    layout(e, t) {
      this._rootElement.classList.toggle("mid-width", e.width < 1e3 && e.width >= 600), this._rootElement.classList.toggle("narrow-width", e.width < 600);
      const n = e.height !== this._lastLayoutDimensions?.dimension.height;
      this._lastLayoutDimensions = {
        dimension: e,
        position: t
      }, this._notebookWidget.value && (n && this._codeEditorWidget && pP.get(this._codeEditorWidget)?.cancelSuggestWidget(), this._notebookEditorContainer.style.height = `${this._lastLayoutDimensions.dimension.height - this.inputCellContainerHeight}px`, this._layoutWidgets(e, t));
    }
    _layoutWidgets(e, t) {
      const n = this._codeEditorWidget.hasModel() ? this._codeEditorWidget.getContentHeight() : this.inputCellEditorHeight,
        i = Math.min(e.height / 2, n),
        r = this._notebookOptions.getCellEditorContainerLeftMargin(),
        s = i + CXn * 2;
      this._notebookEditorContainer.style.height = `${e.height - s}px`, this._notebookWidget.value.layout(e.with(e.width, e.height - s), this._notebookEditorContainer, t), this._codeEditorWidget.layout(this._validateDimension(e.width - r - i0a, i)), this._inputFocusIndicator.style.height = `${n}px`, this._inputCellContainer.style.top = `${e.height - s}px`, this._inputCellContainer.style.width = `${e.width}px`;
    }
    _validateDimension(e, t) {
      return new Pc(Math.max(0, e), Math.max(0, t));
    }
    _hasConflictingDecoration() {
      return !!this._codeEditorWidget.getLineDecorations(1)?.find(e => e.options.beforeContentClassName || e.options.afterContentClassName || e.options.before?.content || e.options.after?.content);
    }
    _updateInputHint() {
      if (!this._codeEditorWidget) return;
      const e = !this._codeEditorWidget.hasModel() || this._configurationService.getValue(_Fe.showExecutionHint) === !1 || this._codeEditorWidget.getModel().getValueLength() !== 0 || this._hasConflictingDecoration();
      !this._hintElement && !e ? this._hintElement = this._instantiationService.createInstance(Ein, this._codeEditorWidget) : this._hintElement && e && (this._hintElement.dispose(), this._hintElement = void 0);
    }
    getScrollPosition() {
      return {
        scrollTop: this._notebookWidget.value?.scrollTop ?? 0,
        scrollLeft: 0
      };
    }
    setScrollPosition(e) {
      this._notebookWidget.value?.setScrollTop(e.scrollTop);
    }
    focus() {
      super.focus(), this._notebookWidget.value?.onShow(), this._codeEditorWidget.focus();
    }
    focusHistory() {
      this._notebookWidget.value.focus();
    }
    setEditorVisible(e) {
      super.setEditorVisible(e), this._groupListener.value = this.group.onWillCloseEditor(t => this._saveEditorViewState(t.editor)), e || (this._saveEditorViewState(this.input), this.input && this._notebookWidget.value && this._notebookWidget.value.onWillHide()), this._updateInputHint();
    }
    clearInput() {
      this._notebookWidget.value && (this._saveEditorViewState(this.input), this._notebookWidget.value.onWillHide()), this._codeEditorWidget?.dispose(), this._notebookWidget = {
        value: void 0
      }, this._widgetDisposableStore.clear(), super.clearInput();
    }
    getControl() {
      return {
        notebookEditor: this._notebookWidget.value,
        activeCodeEditor: this.getActiveCodeEditor(),
        onDidChangeActiveEditor: It.None
      };
    }
    getActiveCodeEditor() {
      if (this._codeEditorWidget) return this._codeEditorWidget.hasWidgetFocus() || !this._notebookWidget.value?.activeCodeEditor ? this._codeEditorWidget : this._notebookWidget.value.activeCodeEditor;
    }
  };
r0a = re([C(1, Gr), C(2, _n), C(3, wt), C(4, LH), C(5, Tn), C(6, ZF), C(7, gc), C(8, Yr), C(9, qt), C(10, hu), C(11, Jo), C(12, ys), C(13, Fv), C(14, ET), C(15, Ua), C(16, Cm)], r0a);
function _ce(e) {
  const t = e;
  return t?.activeCodeEditor instanceof Ow && t?.notebookEditor instanceof GTr;
}
sf();
var JGe = De(7395, "Interactive Window");
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(n0a, XVt, "Interactive Window"), [new uc(E9)]);
var EXn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.instantiationService = i, e.getContributedNotebookType("interactive") || this._register(e.registerContributedNotebookType("interactive", {
      providerDisplayName: "Interactive Notebook",
      displayName: "Interactive",
      filenamePattern: ["*.interactive"],
      priority: _b.builtin
    })), t.registerEditor(`${ft.vscodeInteractiveInput}:/**`, {
      id: "vscode-interactive-input",
      label: "Interactive Editor",
      priority: _b.exclusive
    }, {
      canSupportResource: s => s.scheme === ft.vscodeInteractiveInput,
      singlePerResource: !0
    }, {
      createEditorInput: ({
        resource: s
      }) => n.getEditors(1).find(a => a.editor instanceof E9 && a.editor.inputResource.toString() === s.toString())
    }), t.registerEditor("*.interactive", {
      id: "interactive",
      label: "Interactive Editor",
      priority: _b.exclusive
    }, {
      canSupportResource: s => s.scheme === ft.untitled && o1(s) === ".interactive" || s.scheme === ft.vscodeNotebookCell && o1(s) === ".interactive",
      singlePerResource: !0
    }, {
      createEditorInput: ({
        resource: s,
        options: o
      }) => {
        const a = vm.parse(s);
        let c,
          l = s;
        a && (c = {
          resource: s,
          options: o
        }, l = a.notebook);
        const u = {
          ...o,
          cellOptions: c,
          cellRevealType: void 0,
          cellSelections: void 0,
          isReadOnly: void 0,
          viewState: void 0,
          indexedCellOptions: void 0
        };
        return {
          editor: s0a(l, this.instantiationService),
          options: u
        };
      },
      createUntitledEditorInput: ({
        resource: s,
        options: o
      }) => {
        if (!s) throw new Error("Interactive window editors must have a resource name");
        const a = vm.parse(s);
        let c;
        a && (c = {
          resource: s,
          options: o
        });
        const l = {
          ...o,
          cellOptions: c,
          cellRevealType: void 0,
          cellSelections: void 0,
          isReadOnly: void 0,
          viewState: void 0,
          indexedCellOptions: void 0
        };
        return {
          editor: s0a(s, this.instantiationService),
          options: l
        };
      }
    });
  }
};
EXn.ID = "workbench.contrib.interactiveDocument", EXn = re([C(0, P_), C(1, Vx), C(2, hn), C(3, wt)], EXn);
var IXn = class {
  constructor(e, t) {
    this._modelService = t, this._registration = e.registerTextModelContentProvider(ft.vscodeInteractiveInput, this);
  }
  dispose() {
    this._registration.dispose();
  }
  async provideTextContent(e) {
    const t = this._modelService.getModel(e);
    return t || this._modelService.createModel("", null, e, !1);
  }
};
IXn.ID = "workbench.contrib.interactiveInputContentProvider", IXn = re([C(0, wc), C(1, yc)], IXn);
function s0a(e, t) {
  const n = /\/Interactive-(\d+)/.exec(e.path),
    i = n && n[1] ? `/InteractiveInput-${n[1]}` : "InteractiveInput",
    r = Ae.from({
      scheme: ft.vscodeInteractiveInput,
      path: i
    });
  return E9.create(t, e, r);
}
var xXn = class extends Ee {
  constructor(e, t, n) {
    super(), this._instantiationService = e, this._workingCopyEditorService = t, this._extensionService = n, this._installHandler();
  }
  handles(e) {
    const t = this._getViewType(e);
    return !!t && t === "interactive";
  }
  isOpen(e, t) {
    return this.handles(e) ? t instanceof E9 && xc(e.resource, t.resource) : !1;
  }
  createEditor(e) {
    return s0a(e.resource, this._instantiationService);
  }
  async _installHandler() {
    await this._extensionService.whenInstalledExtensionsRegistered(), this._register(this._workingCopyEditorService.registerHandler(this));
  }
  _getViewType(e) {
    return JVt.parse(e.typeId)?.viewType;
  }
};
xXn.ID = "workbench.contrib.interactiveWindowWorkingCopyEditorHandler", xXn = re([C(0, wt), C(1, ome), C(2, Ua)], xXn), ls(EXn.ID, EXn, ds.BlockRestore), ls(IXn.ID, IXn, {
  editorTypeId: XVt
}), ls(xXn.ID, xXn, {
  editorTypeId: XVt
});
var o0a = class {
  canSerialize(e) {
    return e instanceof E9 ? Ae.isUri(e.primary.resource) && Ae.isUri(e.inputResource) : !1;
  }
  serialize(e) {
    if (this.canSerialize(e)) return JSON.stringify({
      resource: e.primary.resource,
      inputResource: e.inputResource,
      name: e.getName(),
      language: e.language
    });
  }
  deserialize(e, t) {
    const n = CY(t);
    if (!n) return;
    const {
      resource: i,
      inputResource: r,
      name: s,
      language: o
    } = n;
    return !Ae.isUri(i) || !Ae.isUri(r) ? void 0 : E9.create(e, i, r, s, o);
  }
};