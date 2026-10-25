constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.creationOptions = e, this.notebookRendererMessaging = i, this.notebookEditorService = r, this.notebookKernelService = s, this._notebookService = o, this.configurationService = a, this.layoutService = l, this.contextMenuService = u, this.notebookExecutionService = h, this.editorProgressService = p, this.logService = g, this._onDidChangeCellState = this._register(new be()), this.onDidChangeCellState = this._onDidChangeCellState.event, this._onDidChangeViewCells = this._register(new be()), this.onDidChangeViewCells = this._onDidChangeViewCells.event, this._onWillChangeModel = this._register(new be()), this.onWillChangeModel = this._onWillChangeModel.event, this._onDidChangeModel = this._register(new be()), this.onDidChangeModel = this._onDidChangeModel.event, this._onDidAttachViewModel = this._register(new be()), this.onDidAttachViewModel = this._onDidAttachViewModel.event, this._onDidChangeOptions = this._register(new be()), this.onDidChangeOptions = this._onDidChangeOptions.event, this._onDidChangeDecorations = this._register(new be()), this.onDidChangeDecorations = this._onDidChangeDecorations.event, this._onDidScroll = this._register(new be()), this.onDidScroll = this._onDidScroll.event, this._onDidChangeLayout = this._register(new be()), this.onDidChangeLayout = this._onDidChangeLayout.event, this._onDidChangeActiveCell = this._register(new be()), this.onDidChangeActiveCell = this._onDidChangeActiveCell.event, this._onDidChangeFocus = this._register(new be()), this.onDidChangeFocus = this._onDidChangeFocus.event, this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeVisibleRanges = this._register(new be()), this.onDidChangeVisibleRanges = this._onDidChangeVisibleRanges.event, this._onDidFocusEmitter = this._register(new be()), this.onDidFocusWidget = this._onDidFocusEmitter.event, this._onDidBlurEmitter = this._register(new be()), this.onDidBlurWidget = this._onDidBlurEmitter.event, this._onDidChangeActiveEditor = this._register(new be()), this.onDidChangeActiveEditor = this._onDidChangeActiveEditor.event, this._onDidChangeActiveKernel = this._register(new be()), this.onDidChangeActiveKernel = this._onDidChangeActiveKernel.event, this._onMouseUp = this._register(new be()), this.onMouseUp = this._onMouseUp.event, this._onMouseDown = this._register(new be()), this.onMouseDown = this._onMouseDown.event, this._onDidReceiveMessage = this._register(new be()), this.onDidReceiveMessage = this._onDidReceiveMessage.event, this._onDidRenderOutput = this._register(new be()), this.onDidRenderOutput = this._onDidRenderOutput.event, this._onDidRemoveOutput = this._register(new be()), this.onDidRemoveOutput = this._onDidRemoveOutput.event, this._onDidResizeOutputEmitter = this._register(new be()), this.onDidResizeOutput = this._onDidResizeOutputEmitter.event, this._webview = null, this._webviewResolvePromise = null, this._webviewTransparentCover = null, this._listDelegate = null, this._dndController = null, this._listTopCellToolbar = null, this._renderedEditors = new Map(), this._localStore = this._register(new We()), this._localCellStateListeners = this._register(new fo()), this._contributions = new Map(), this._insetModifyQueueByOutputId = new rMe(), this._cellContextKeyManager = null, this._uuid = zn(), this._webviewFocused = !1, this._isVisible = !1, this._isDisposed = !1, this._baseCellEditorOptions = new Map(), this._debugFlag = !1, this._backgroundMarkdownRenderRunning = !1, this._lastCellWithEditorFocus = null, this._pendingLayouts = new WeakMap(), this._layoutDisposables = new We(), this._pendingOutputHeightAcks = new Map(), this._dimension = t, this.isReplHistory = e.isReplHistory ?? !1, this._readOnly = e.isReadOnly ?? !1, this._overlayLayout = this._register(new DTm()), this._overlayContainer = this._overlayLayout.content, this.scopedContextKeyService = this._register(c.createScoped(this._overlayContainer)), this.instantiationService = this._register(n.createChild(new wy([Tn, this.scopedContextKeyService]))), this._notebookOptions = e.options ?? this.instantiationService.createInstance(qRt, this.creationOptions?.codeWindow ?? rn, this._readOnly, void 0), this._register(this._notebookOptions);
    const f = this._register(new PJS());
    this._viewContext = new UJS(this._notebookOptions, f, w => this.getBaseCellEditorOptions(w)), this._register(this._viewContext.eventDispatcher.onDidChangeLayout(() => {
      this._onDidChangeLayout.fire();
    })), this._register(this._viewContext.eventDispatcher.onDidChangeCellState(w => {
      this._onDidChangeCellState.fire(w);
    })), this._register(o.onDidChangeOutputRenderers(() => {
      this._updateOutputRenderers();
    })), this._register(this.instantiationService.createInstance(gka, this)), this._register(s.onDidChangeSelectedNotebooks(w => {
      xc(w.notebook, this.viewModel?.uri) && (this._loadKernelPreloads(), this._onDidChangeActiveKernel.fire());
    })), this._scrollBeyondLastLine = this.configurationService.getValue("editor.scrollBeyondLastLine"), this._register(this.configurationService.onDidChangeConfiguration(w => {
      w.affectsConfiguration("editor.scrollBeyondLastLine") && (this._scrollBeyondLastLine = this.configurationService.getValue("editor.scrollBeyondLastLine"), this._dimension && this._isVisible && this.layout(this._dimension));
    })), this._register(this._notebookOptions.onDidChangeOptions(w => {
      (w.cellStatusBarVisibility || w.cellToolbarLocation || w.cellToolbarInteraction) && this._updateForNotebookConfiguration(), w.fontFamily && this._generateFontInfo(), (w.compactView || w.focusIndicator || w.insertToolbarPosition || w.cellToolbarLocation || w.dragAndDropEnabled || w.fontSize || w.markupFontSize || w.markdownLineHeight || w.fontFamily || w.insertToolbarAlignment || w.outputFontSize || w.outputLineHeight || w.outputFontFamily || w.outputWordWrap || w.outputScrolling || w.outputLinkifyFilePaths || w.minimalError) && (this._styleElement?.remove(), this._createLayoutStyles(), this._webview?.updateOptions({
        ...this.notebookOptions.computeWebviewOptions(),
        fontFamily: this._generateFontFamily()
      })), this._dimension && this._isVisible && this.layout(this._dimension);
    }));
    const v = e.codeWindow ? this.layoutService.getContainer(e.codeWindow) : this.layoutService.mainContainer;
    this.notebookEditorService.addNotebookEditor(this);
    const b = zn();
    this._overlayContainer.id = `notebook-${b}`, this._overlayContainer.className = "notebookOverlay", this._overlayContainer.classList.add("notebook-editor"), this._overlayContainer.inert = !0, this._overlayContainer.style.visibility = "hidden", v.appendChild(this._overlayLayout.root), this._createBody(this._overlayContainer), this._generateFontInfo(), this._isVisible = !0, this._editorFocus = dv.bindTo(this.scopedContextKeyService), this._outputFocus = OGe.bindTo(this.scopedContextKeyService), this._outputInputFocus = gYn.bindTo(this.scopedContextKeyService), this._editorEditable = Zx.bindTo(this.scopedContextKeyService), this._cursorNavMode = gSa.bindTo(this.scopedContextKeyService), new Mt(WTr, !1).bindTo(this.scopedContextKeyService).set(!0), this._editorEditable.set(!e.isReadOnly);
    let y;
    Array.isArray(this.creationOptions.contributions) ? y = this.creationOptions.contributions : y = Nnn.getEditorContributions();
    for (const w of y) {
      let E;
      try {
        E = this.instantiationService.createInstance(w.ctor, this);
      } catch (x) {
        Vr(x);
      }
      if (E) if (!this._contributions.has(w.id)) this._contributions.set(w.id, E);else throw E.dispose(), new Error(`DUPLICATE notebook editor contribution: '${w.id}'`);
    }
    this._updateForNotebookConfiguration();
  }
  get isVisible() {
    return this._isVisible;
  }
  get isDisposed() {
    return this._isDisposed;
  }
  set viewModel(e) {
    this._onWillChangeModel.fire(this._notebookViewModel?.notebookDocument), this._notebookViewModel = e, this._onDidChangeModel.fire(e?.notebookDocument);
  }
  get viewModel() {
    return this._notebookViewModel;
  }
  get textModel() {
    return this._notebookViewModel?.notebookDocument;
  }
  get isReadOnly() {
    return this._notebookViewModel?.options.isReadOnly ?? !1;
  }
  get activeCodeEditor() {
    if (this._isDisposed) return;
    const [e] = this._list.getFocusedElements();
    return this._renderedEditors.get(e);
  }
  get activeCellAndCodeEditor() {
    if (this._isDisposed) return;
    const [e] = this._list.getFocusedElements(),
      t = this._renderedEditors.get(e);
    if (t) return [e, t];
  }
  get codeEditors() {
    return [...this._renderedEditors];
  }
  get visibleRanges() {
    return this._list ? this._list.visibleRanges || [] : [];
  }
  get notebookOptions() {
    return this._notebookOptions;
  }
  _debug(...e) {
    this._debugFlag && JQS(...e);
  }
  getId() {
    return this._uuid;
  }
  getViewModel() {
    return this.viewModel;
  }
  getLength() {
    return this.viewModel?.length ?? 0;
  }
  getSelections() {
    return this.viewModel?.getSelections() ?? [];
  }
  setSelections(e) {
    if (!this.viewModel) return;
    const t = this.viewModel.getFocus();
    this.viewModel.updateSelectionsState({
      kind: s_.Index,
      focus: t,
      selections: e
    });
  }
  getFocus() {
    return this.viewModel?.getFocus() ?? {
      start: 0,
      end: 0
    };
  }
  setFocus(e) {
    if (!this.viewModel) return;
    const t = this.viewModel.getSelections();
    this.viewModel.updateSelectionsState({
      kind: s_.Index,
      focus: e,
      selections: t
    });
  }
  getSelectionViewModels() {
    if (!this.viewModel) return [];
    const e = new Set();
    return this.viewModel.getSelections().map(t => this.viewModel.viewCells.slice(t.start, t.end)).reduce((t, n) => (n.forEach(i => {
      e.has(i.handle) || (e.add(i.handle), t.push(i));
    }), t), []);
  }
  hasModel() {
    return !!this._notebookViewModel;
  }
  showProgress() {
    this._currentProgress = this.editorProgressService.show(!0);
  }
  hideProgress() {
    this._currentProgress && (this._currentProgress.done(), this._currentProgress = void 0);
  }
  getBaseCellEditorOptions(e) {
    const t = this._baseCellEditorOptions.get(e);
    if (t) return t;
    {
      const n = new VJS(this, this.notebookOptions, this.configurationService, e);
      return this._baseCellEditorOptions.set(e, n), n;
    }
  }
  _updateForNotebookConfiguration() {
    if (!this._overlayContainer) return;
    this._overlayContainer.classList.remove("cell-title-toolbar-left"), this._overlayContainer.classList.remove("cell-title-toolbar-right"), this._overlayContainer.classList.remove("cell-title-toolbar-hidden");
    const e = this._notebookOptions.computeCellToolbarLocation(this.viewModel?.viewType);
    this._overlayContainer.classList.add(`cell-title-toolbar-${e}`);
    const t = this._notebookOptions.getDisplayOptions().cellToolbarInteraction;
    let n = "hover";
    this._overlayContainer.classList.remove("cell-toolbar-hover"), this._overlayContainer.classList.remove("cell-toolbar-click"), (t === "hover" || t === "click") && (n = t), this._overlayContainer.classList.add(`cell-toolbar-${n}`);
  }
  _generateFontInfo() {
    const e = this.configurationService.getValue("editor"),
      t = Ii(this.getDomNode());
    this._fontInfo = hve.readFontInfo(t, Tue.createFromRawSettings(e, M5.getInstance(t).value));
  }
  _createBody(e) {
    this._notebookTopToolbarContainer = document.createElement("div"), this._notebookTopToolbarContainer.classList.add("notebook-toolbar-container"), this._notebookTopToolbarContainer.style.display = "none", Ze(e, this._notebookTopToolbarContainer), this._notebookStickyScrollContainer = document.createElement("div"), this._notebookStickyScrollContainer.classList.add("notebook-sticky-scroll-container"), Ze(e, this._notebookStickyScrollContainer), this._body = document.createElement("div"), Ze(e, this._body), this._body.classList.add("cell-list-container"), this._createLayoutStyles(), this._createCellList(), this._notebookOverviewRulerContainer = document.createElement("div"), this._notebookOverviewRulerContainer.classList.add("notebook-overview-ruler-container"), this._list.scrollableElement.appendChild(this._notebookOverviewRulerContainer), this._registerNotebookOverviewRuler(), this._register(this.instantiationService.createInstance(XJS, this, this._list.scrollableElement)), this._overflowContainer = document.createElement("div"), this._overflowContainer.classList.add("notebook-overflow-widget-container", "monaco-editor"), Ze(e, this._overflowContainer);
  }
  _generateFontFamily() {
    return this._fontInfo?.fontFamily ?? '"SF Mono", Monaco, Menlo, Consolas, "Ubuntu Mono", "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace';
  }
  _createLayoutStyles() {
    this._styleElement = pS(this._body);
    const {
        cellRightMargin: e,
        cellTopMargin: t,
        cellRunGutter: n,
        cellBottomMargin: i,
        codeCellLeftMargin: r,
        markdownCellGutter: s,
        markdownCellLeftMargin: o,
        markdownCellBottomMargin: a,
        markdownCellTopMargin: c,
        collapsedIndicatorHeight: l,
        focusIndicator: u,
        insertToolbarPosition: h,
        outputFontSize: p,
        focusIndicatorLeftMargin: g,
        focusIndicatorGap: f
      } = this._notebookOptions.getLayoutConfiguration(),
      {
        insertToolbarAlignment: v,
        compactView: b,
        fontSize: y
      } = this._notebookOptions.getDisplayOptions(),
      w = this._notebookOptions.getCellEditorContainerLeftMargin(),
      {
        bottomToolbarGap: E,
        bottomToolbarHeight: x
      } = this._notebookOptions.computeBottomToolbarDimensions(this.viewModel?.viewType),
      A = [];
    this._fontInfo || this._generateFontInfo();
    const M = this._generateFontFamily();
    A.push(`
		.notebook-editor {
			--notebook-cell-output-font-size: ${p}px;
			--notebook-cell-input-preview-font-size: ${y}px;
			--notebook-cell-input-preview-font-family: ${M};
		}
		`), b ? A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .markdown-cell-row div.cell.code { margin-left: ${w}px; }`) : A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .markdown-cell-row div.cell.code { margin-left: ${r}px; }`), u === "border" ? (A.push(`
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-top:before,
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-bottom:before,
			.monaco-workbench .notebookOverlay .monaco-list .markdown-cell-row .cell-inner-container:before,
			.monaco-workbench .notebookOverlay .monaco-list .markdown-cell-row .cell-inner-container:after {
				content: "";
				position: absolute;
				width: 100%;
				height: 1px;
			}

			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-left:before,
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-right:before {
				content: "";
				position: absolute;
				width: 1px;
				height: 100%;
				z-index: 10;
			}

			/* top border */
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-top:before {
				border-top: 1px solid transparent;
			}

			/* left border */
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-left:before {
				border-left: 1px solid transparent;
			}

			/* bottom border */
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-bottom:before {
				border-bottom: 1px solid transparent;
			}

			/* right border */
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-right:before {
				border-right: 1px solid transparent;
			}
			`), A.push(`
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row.code-cell-row.focused .cell-focus-indicator-left:before,
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row.code-cell-row.focused .cell-focus-indicator-right:before,
			.monaco-workbench .notebookOverlay .monaco-list.selection-multiple .monaco-list-row.code-cell-row.selected .cell-focus-indicator-left:before,
			.monaco-workbench .notebookOverlay .monaco-list.selection-multiple .monaco-list-row.code-cell-row.selected .cell-focus-indicator-right:before {
				top: -${t}px; height: calc(100% + ${t + i}px)
			}`)) : (A.push(`
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-left .codeOutput-focus-indicator {
				border-left: 3px solid transparent;
				border-radius: 4px;
				width: 0px;
				margin-left: ${g}px;
				border-color: var(--vscode-notebook-inactiveFocusedCellBorder) !important;
			}

			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row.focused .cell-focus-indicator-left .codeOutput-focus-indicator-container,
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-output-hover .cell-focus-indicator-left .codeOutput-focus-indicator-container,
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .markdown-cell-hover .cell-focus-indicator-left .codeOutput-focus-indicator-container,
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row:hover .cell-focus-indicator-left .codeOutput-focus-indicator-container {
				display: block;
			}

			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-left .codeOutput-focus-indicator-container:hover .codeOutput-focus-indicator {
				border-left: 5px solid transparent;
				margin-left: ${g - 1}px;
			}
			`), A.push(`
			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row.focused .cell-inner-container.cell-output-focus .cell-focus-indicator-left .codeOutput-focus-indicator,
			.monaco-workbench .notebookOverlay .monaco-list:focus-within .monaco-list-row.focused .cell-inner-container .cell-focus-indicator-left .codeOutput-focus-indicator {
				border-color: var(--vscode-notebook-focusedCellBorder) !important;
			}

			.monaco-workbench .notebookOverlay .monaco-list .monaco-list-row .cell-inner-container .cell-focus-indicator-left .output-focus-indicator {
				margin-top: ${f}px;
			}
			`)), h === "betweenCells" || h === "both" ? (A.push(".monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-bottom-toolbar-container { display: flex; }"), A.push(".monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .view-zones .cell-list-top-cell-toolbar-container { display: flex; }")) : (A.push(".monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-bottom-toolbar-container { display: none; }"), A.push(".monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .view-zones .cell-list-top-cell-toolbar-container { display: none; }")), v === "left" && (A.push(`
			.monaco-workbench .notebookOverlay .cell-list-top-cell-toolbar-container .action-item:first-child,
			.monaco-workbench .notebookOverlay .cell-list-top-cell-toolbar-container .action-item:first-child, .monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-bottom-toolbar-container .action-item:first-child {
				margin-right: 0px !important;
			}`), A.push(`
			.monaco-workbench .notebookOverlay .cell-list-top-cell-toolbar-container .monaco-toolbar .action-label,
			.monaco-workbench .notebookOverlay .cell-list-top-cell-toolbar-container .monaco-toolbar .action-label, .monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-bottom-toolbar-container .monaco-toolbar .action-label {
				padding: 0px !important;
				justify-content: center;
				border-radius: 4px;
			}`), A.push(`
			.monaco-workbench .notebookOverlay .cell-list-top-cell-toolbar-container,
			.monaco-workbench .notebookOverlay .cell-list-top-cell-toolbar-container, .monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-bottom-toolbar-container {
				align-items: flex-start;
				justify-content: left;
				margin: 0 16px 0 ${8 + r}px;
			}`), A.push(`
			.monaco-workbench .notebookOverlay .cell-list-top-cell-toolbar-container,
			.notebookOverlay .cell-bottom-toolbar-container .action-item {
				border: 0px;
			}`)), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .code-cell-row div.cell.code { margin-left: ${w}px; }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .view-zones .code-cell-row div.cell.code { margin-left: ${w}px; }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .view-zones .code-cell-row div.cell { margin-right: ${e}px; }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row div.cell { margin-right: ${e}px; }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row > .cell-inner-container { padding-top: ${t}px; }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .markdown-cell-row > .cell-inner-container { padding-bottom: ${a}px; padding-top: ${c}px; }`), A.push(".notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .markdown-cell-row > .cell-inner-container.webview-backed-markdown-cell { padding: 0; }"), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .markdown-cell-row > .webview-backed-markdown-cell.markdown-cell-edit-mode .cell.code { padding-bottom: ${a}px; padding-top: ${c}px; }`), A.push(`.notebookOverlay .output { margin: 0px ${e}px 0px ${w}px; }`), A.push(`.notebookOverlay .output { width: calc(100% - ${w + e}px); }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-comment-container { left: ${w}px; }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-comment-container { width: calc(100% - ${w + e}px); }`), A.push(`.monaco-workbench .notebookOverlay .output .output-collapse-container .expandButton { left: -${n}px; }`), A.push(`.monaco-workbench .notebookOverlay .output .output-collapse-container .expandButton {
			position: absolute;
			width: ${n}px;
			padding: 6px 0px;
		}`), A.push(`.notebookOverlay .output-show-more-container { margin: 0px ${e}px 0px ${w}px; }`), A.push(`.notebookOverlay .output-show-more-container { width: calc(100% - ${w + e}px); }`), A.push(`.notebookOverlay .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row div.cell.markdown { padding-left: ${n}px; }`), A.push(`.monaco-workbench .notebookOverlay > .cell-list-container .notebook-folding-indicator { left: ${(s - 20) / 2 + o}px; }`), A.push(`.notebookOverlay > .cell-list-container .notebook-folded-hint { left: ${s + o + 8}px; }`), A.push(`.notebookOverlay .monaco-list .monaco-list-row :not(.webview-backed-markdown-cell) .cell-focus-indicator-top { height: ${t}px; }`), A.push(`.notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-side { bottom: ${E}px; }`), A.push(`.notebookOverlay .monaco-list .monaco-list-row.code-cell-row .cell-focus-indicator-left { width: ${w}px; }`), A.push(`.notebookOverlay .monaco-list .monaco-list-row.markdown-cell-row .cell-focus-indicator-left { width: ${r}px; }`), A.push(`.notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator.cell-focus-indicator-right { width: ${e}px; }`), A.push(`.notebookOverlay .monaco-list .monaco-list-row .cell-focus-indicator-bottom { height: ${i}px; }`), A.push(`.notebookOverlay .monaco-list .monaco-list-row .cell-shadow-container-bottom { top: ${i}px; }`), A.push(`
			.notebookOverlay .monaco-list.selection-multiple .monaco-list-row:has(+ .monaco-list-row.selected) .cell-focus-indicator-bottom {
				height: ${E + i}px;
			}
		`), A.push(`
			.notebookOverlay .monaco-list .monaco-list-row.code-cell-row.nb-multiCellHighlight:has(+ .monaco-list-row.nb-multiCellHighlight) .cell-focus-indicator-bottom {
				height: ${E + i}px;
				background-color: var(--vscode-notebook-symbolHighlightBackground) !important;
			}

			.notebookOverlay .monaco-list .monaco-list-row.markdown-cell-row.nb-multiCellHighlight:has(+ .monaco-list-row.nb-multiCellHighlight) .cell-focus-indicator-bottom {
				height: ${E + i - 6}px;
				background-color: var(--vscode-notebook-symbolHighlightBackground) !important;
			}
		`), A.push(`
			.monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .input-collapse-container .cell-collapse-preview {
				line-height: ${l}px;
			}

			.monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .input-collapse-container .cell-collapse-preview .monaco-tokenized-source {
				max-height: ${l}px;
			}
		`), A.push(`.monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-bottom-toolbar-container .monaco-toolbar { height: ${x}px }`), A.push(`.monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .view-zones .cell-list-top-cell-toolbar-container .monaco-toolbar { height: ${x}px }`), A.push(`.monaco-workbench .notebookOverlay.cell-title-toolbar-right > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-title-toolbar {
			right: ${e + 26}px;
		}
		.monaco-workbench .notebookOverlay.cell-title-toolbar-left > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-title-toolbar {
			left: ${w + 16}px;
		}
		.monaco-workbench .notebookOverlay.cell-title-toolbar-hidden > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .cell-title-toolbar {
			display: none;
		}`), A.push(`
		.monaco-workbench .notebookOverlay .output > div.foreground.output-inner-container {
			padding: ${uEm}px 8px;
		}
		.monaco-workbench .notebookOverlay > .cell-list-container > .monaco-list > .monaco-scrollable-element > .monaco-list-rows > .monaco-list-row .output-collapse-container {
			padding: ${uEm}px 8px;
		}
		`), this._styleElement.textContent = A.join(`
`);
  }
  _createCellList() {
    this._body.classList.add("cell-list-container"), this._dndController = this._register(new iJS(this, this._body));
    const e = i => this._list.contextKeyService.createScoped(i);
    this._editorPool = this._register(this.instantiationService.createInstance(Cka, this, e));
    const t = [this.instantiationService.createInstance(Hnn, this, this._renderedEditors, this._editorPool, this._dndController, e), this.instantiationService.createInstance($nn, this, this._dndController, this._renderedEditors, e)];
    t.forEach(i => {
      this._register(i);
    }), this._listDelegate = this.instantiationService.createInstance(lka, Ii(this.getDomNode())), this._register(this._listDelegate);
    const n = this.instantiationService.createInstance(wka, () => this.viewModel, this.isReplHistory);
    this._register(n), this._list = this.instantiationService.createInstance(XSa, "NotebookCellList", this._body, this._viewContext.notebookOptions, this._listDelegate, t, this.scopedContextKeyService, {
      setRowLineHeight: !1,
      setRowHeight: !1,
      supportDynamicHeights: !0,
      horizontalScrolling: !1,
      keyboardSupport: !1,
      mouseSupport: !0,
      multipleSelectionSupport: !0,
      selectionNavigation: !0,
      typeNavigationEnabled: !0,
      paddingTop: 0,
      paddingBottom: 0,
      transformOptimization: !1,
      initialSize: this._dimension,
      styleController: i => this._list,
      overrideStyles: {
        listBackground: cct,
        listActiveSelectionBackground: cct,
        listActiveSelectionForeground: pd,
        listFocusAndSelectionBackground: cct,
        listFocusAndSelectionForeground: pd,
        listFocusBackground: cct,
        listFocusForeground: pd,
        listHoverForeground: pd,
        listHoverBackground: cct,
        listHoverOutline: cN,
        listFocusOutline: cN,
        listInactiveSelectionBackground: cct,
        listInactiveSelectionForeground: pd,
        listInactiveFocusBackground: cct,
        listInactiveFocusOutline: cct
      },
      accessibilityProvider: n
    }), this._dndController.setList(this._list), this._register(this._list), this._listViewInfoAccessor = new pJS(this._list), this._register(this._listViewInfoAccessor), this._register(T_(...t)), this._listTopCellToolbar = this._register(this.instantiationService.createInstance(vka, this, this.notebookOptions)), this._webviewTransparentCover = Ze(this._list.rowsContainer, ZJS(".webview-cover")), this._webviewTransparentCover.style.display = "none", this._register(S9e(this._overlayContainer, i => {
      i.target.classList.contains("slider") && this._webviewTransparentCover && (this._webviewTransparentCover.style.display = "block");
    })), this._register(_rs(this._overlayContainer, () => {
      this._webviewTransparentCover && (this._webviewTransparentCover.style.display = "none");
    })), this._register(this._list.onMouseDown(i => {
      i.element && this._onMouseDown.fire({
        event: i.browserEvent,
        target: i.element
      });
    })), this._register(this._list.onMouseUp(i => {
      i.element && this._onMouseUp.fire({
        event: i.browserEvent,
        target: i.element
      });
    })), this._register(this._list.onDidChangeFocus(i => {
      this._onDidChangeActiveEditor.fire(this), this._onDidChangeActiveCell.fire(), this._onDidChangeFocus.fire(), this._cursorNavMode.set(!1);
    })), this._register(this._list.onContextMenu(i => {
      this.showListContextMenu(i);
    })), this._register(this._list.onDidChangeVisibleRanges(() => {
      this._onDidChangeVisibleRanges.fire();
    })), this._register(this._list.onDidScroll(i => {
      i.scrollTop !== i.oldScrollTop && (this._onDidScroll.fire(), this.clearActiveCellWidgets()), i.scrollTop === i.oldScrollTop && i.scrollHeightChanged && this._onDidChangeLayout.fire();
    })), this._focusTracker = this._register(uw(this.getDomNode())), this._register(this._focusTracker.onDidBlur(() => {
      this._editorFocus.set(!1), this.viewModel?.setEditorFocus(!1), this._onDidBlurEmitter.fire();
    })), this._register(this._focusTracker.onDidFocus(() => {
      this._editorFocus.set(!0), this.viewModel?.setEditorFocus(!0), this._onDidFocusEmitter.fire();
    })), this._registerNotebookActionsToolbar(), this._registerNotebookStickyScroll(), this._register(this.configurationService.onDidChangeConfiguration(i => {
      i.affectsConfiguration(n.verbositySettingId) && (this._list.ariaLabel = n?.getWidgetAriaLabel());
    }));
  }
  showListContextMenu(e) {
    this.contextMenuService.showContextMenu({
      menuId: Le.NotebookCellTitle,
      menuActionOptions: {
        shouldForwardArgs: !0
      },
      contextKeyService: this.scopedContextKeyService,
      getAnchor: () => e.anchor,
      getActionsContext: () => ({
        from: "cellContainer"
      })
    });
  }
  _registerNotebookOverviewRuler() {
    this._notebookOverviewRuler = this._register(this.instantiationService.createInstance(fka, this, this._notebookOverviewRulerContainer));
  }
  _registerNotebookActionsToolbar() {
    this._notebookTopToolbar = this._register(this.instantiationService.createInstance(mka, this, this.scopedContextKeyService, this._notebookOptions, this._notebookTopToolbarContainer)), this._register(this._notebookTopToolbar.onDidChangeVisibility(() => {
      this._dimension && this._isVisible && this.layout(this._dimension);
    }));
  }
  _registerNotebookStickyScroll() {
    this._notebookStickyScroll = this._register(this.instantiationService.createInstance(BQ, this._notebookStickyScrollContainer, this, this._list, e => {
      this.isDisposed || (this._dimension && this._isVisible && (e > 0 ? (this.layout(this._dimension), this.setScrollTop(this.scrollTop + e)) : e < 0 && (this.setScrollTop(this.scrollTop + e), this.layout(this._dimension))), this._onDidScroll.fire());
    }));
  }
  _updateOutputRenderers() {
    !this.viewModel || !this._webview || (this._webview.updateOutputRenderers(), this.viewModel.viewCells.forEach(e => {
      e.outputsViewModels.forEach(t => {
        t.pickedMimeType?.rendererId === R0t && t.resetRenderer();
      });
    }));
  }
  getDomNode() {
    return this._overlayContainer;
  }
  getOverflowContainerDomNode() {
    return this._overflowContainer;
  }
  getInnerWebview() {
    return this._webview?.webview;
  }
  setEditorProgressService(e) {
    this.editorProgressService = e;
  }
  setParentContextKeyService(e) {
    this.scopedContextKeyService.updateParent(e);
  }
  async setModel(e, t, n, i) {
    if (this.viewModel === void 0 || !this.viewModel.equal(e)) {
      const r = this._notebookOptions.computeBottomToolbarDimensions(this.viewModel?.viewType);
      this._detachModel(), await this._attachModel(e, i ?? e.viewType, t, n);
      const s = this._notebookOptions.computeBottomToolbarDimensions(this.viewModel?.viewType);
      (r.bottomToolbarGap !== s.bottomToolbarGap || r.bottomToolbarHeight !== s.bottomToolbarHeight) && (this._styleElement?.remove(), this._createLayoutStyles(), this._webview?.updateOptions({
        ...this.notebookOptions.computeWebviewOptions(),
        fontFamily: this._generateFontFamily()
      }));
    } else this.restoreListViewState(t);
    this._restoreSelectedKernel(t), this._loadKernelPreloads(), this._dndController?.clearGlobalDragState(), this._localStore.add(this._list.onDidChangeFocus(() => {
      this.updateContextKeysOnFocusChange();
    })), this.updateContextKeysOnFocusChange(), this._backgroundMarkdownRendering();
  }
  _backgroundMarkdownRendering() {
    this._backgroundMarkdownRenderRunning || (this._backgroundMarkdownRenderRunning = !0, YO(Ii(this.getDomNode()), e => {
      this._backgroundMarkdownRenderingWithDeadline(e);
    }));
  }
  _backgroundMarkdownRenderingWithDeadline(e) {
    const t = Date.now() + e.timeRemaining(),
      n = () => {
        try {
          if (this._backgroundMarkdownRenderRunning = !0, this._isDisposed || !this.viewModel) return;
          const i = this.viewModel.viewCells.find(r => r.cellKind === eu.Markup && !this._webview?.markupPreviewMapping.has(r.id) && !this.cellIsHidden(r));
          if (!i) return;
          this.createMarkupPreview(i);
        } finally {
          this._backgroundMarkdownRenderRunning = !1;
        }
        Date.now() < t ? Gre(n) : this._backgroundMarkdownRendering();
      };
    n();
  }
  updateContextKeysOnFocusChange() {
    if (!this.viewModel) return;
    const e = this._list.getFocusedElements()[0];
    e && (this._cellContextKeyManager || (this._cellContextKeyManager = this._localStore.add(this.instantiationService.createInstance(PTr, this, e))), this._cellContextKeyManager.updateForElement(e));
  }