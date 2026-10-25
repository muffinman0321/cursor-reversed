var TAm = Aer,
  EAm = "cursor_backend_control_automation_mcp",
  SXn = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.environmentService = e, this.mcpProviderService = t, this.aiService = n, this.glassAlertDialogService = i, this.cursorAuthenticationService = r, this.experimentService = s, this.registration = this._register(new on()), this.environmentService.isGlass && (this._register(o.onDidShutdown(() => {
        this.unregisterProvider();
      })), this._register(this.experimentService.onDidChangeGates(a => {
        (a.changedGates === void 0 || a.changedGates.has(EAm)) && this.syncProviderRegistration();
      })), this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
        this.syncProviderRegistration();
      })), this.syncProviderRegistration(), this._register(en(() => {
        this.unregisterProvider();
      })));
    }
    async confirmAutomationRequest(e) {
      return this.glassAlertDialogService.confirm({
        title: e.title,
        description: e.detail,
        primaryLabel: e.primaryButton,
        regretLabel: e.cancelButton
      });
    }
    syncProviderRegistration() {
      const e = fy_({
        isGlass: this.environmentService.isGlass,
        isAutomationToolsEnabled: this.isAutomationToolsEnabled()
      });
      if (e && this.registration.value === void 0) {
        this.registration.value = this.mcpProviderService.registerMcpProvider(this.createProvider());
        return;
      }
      !e && this.registration.value !== void 0 && this.unregisterProvider();
    }
    unregisterProvider() {
      this.registration.clear();
    }
    createProvider() {
      return {
        id: TAm,
        name: TAm,
        instructions: V0h,
        shouldAutoApproveTool: gy_,
        listOfferings: async () => ({
          tools: my_({
            isAutomationToolsEnabled: this.isAutomationToolsEnabled()
          }),
          prompts: []
        }),
        callTool: async (e, t) => {
          try {
            if (!this.isAutomationToolsEnabled()) return {
              content: [{
                type: "text",
                text: "Error: cursor-backend-control automation tools are not enabled"
              }]
            };
            const n = {
              aiService: this.aiService,
              approvalService: this,
              privacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum()
            };
            switch (e) {
              case MTo:
                return await zy_(t, n);
              case DTo:
                return await Ky_(t, n);
              case PTo:
                return await Yy_(t, n);
              case LTo:
                return await Xy_(t, n);
              case NTo:
                return await Jy_(t, n);
              default:
                throw new Error(`Unknown tool: ${e}`);
            }
          } catch (n) {
            if (Ia(n)) throw n;
            return {
              content: [{
                type: "text",
                text: `Failed to run backend control tool: ${n instanceof Error ? n.message : String(n)}`
              }]
            };
          }
        }
      };
    }
    isAutomationToolsEnabled() {
      const e = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
      return py_({
        isFeatureGateEnabled: this.experimentService.checkFeatureGate(EAm, {
          disableExposureLog: !0
        }),
        privacyMode: e
      });
    }
  };
SXn.ID = "workbench.contrib.cursorBackendControlMcp", SXn = re([C(0, nr), C(1, KNe), C(2, ju), C(3, CAm), C(4, Xs), C(5, zr), C(6, Ed)], SXn), ls(SXn.ID, SXn, ds.AfterRestored), I(), ro();
var pak = "glass-typography-refresh";
rn.document.body.classList.add(pak), I(), Ag(), Hr(), we(), f2(), hi(), Ui(), Ls(), Qt(), hR(), jT(), Gl(), jl(), UU(), ut(), ni(), Sn(), _h(), dn(), xD(), wm(), Mn(), nt(), Xn(), pr(), oc(), W0(), ms(), Nc(), My(), I(), dn();
var wct = new Mt("interactiveInputCursorAtBoundary", "none"),
  _Fe = {
    interactiveWindowAlwaysScrollOnNewCell: "interactiveWindow.alwaysScrollOnNewCell",
    executeWithShiftEnter: "interactiveWindow.executeWithShiftEnter",
    showExecutionHint: "interactiveWindow.showExecutionHint"
  };
I(), Jt(), cw(), Ct(), we(), kd(), KP(), dn(), nt(), Vn(), us(), BA(), Gc(), jT(), El(), ni(), ao(), Sn(), jMe(), ka(), mm(), Cc(), L_(), mc(), Ui(), dd(), bu(), nLe(), EXt(), I(), Jt(), gS(), g0e(), Ct(), we(), qn(), ut(), Sn(), ao();
var Ein = class extends Ee {
  constructor(e, t, n) {
    super(), this.editor = e, this.configurationService = t, this.keybindingService = n, this.ariaLabel = "", this._register(this.editor.onDidChangeConfiguration(r => {
      this.domNode && r.hasChanged(52) && this.editor.applyFontInfo(this.domNode);
    }));
    const i = It.debounce(this.editor.onDidFocusEditorText, () => {}, 500);
    this._register(i(() => {
      this.editor.hasTextFocus() && this.ariaLabel && t.getValue("accessibility.verbosity.replEditor") && _x(this.ariaLabel);
    })), this._register(t.onDidChangeConfiguration(r => {
      r.affectsConfiguration(_Fe.executeWithShiftEnter) && this.setHint();
    })), this.editor.addContentWidget(this);
  }
  getId() {
    return Ein.ID;
  }
  getPosition() {
    return {
      position: {
        lineNumber: 1,
        column: 1
      },
      preference: [0]
    };
  }
  getDomNode() {
    return this.domNode || (this.domNode = ze(".empty-editor-hint"), this.domNode.style.width = "max-content", this.domNode.style.paddingLeft = "4px", this.setHint(), this._register(Yt(this.domNode, "click", () => {
      this.editor.focus();
    })), this.editor.applyFontInfo(this.domNode)), this.domNode;
  }
  setHint() {
    if (!this.domNode) return;
    for (; this.domNode.firstChild;) this.domNode.removeChild(this.domNode.firstChild);
    const e = ze("div.empty-hint-text");
    e.style.cursor = "text", e.style.whiteSpace = "nowrap";
    const t = this.getKeybinding(),
      n = t?.getLabel();
    if (t && n) {
      const i = k(7403, null, n),
        [r, s] = i.split(n).map(c => {
          const l = ze("span", void 0, c);
          return l.style.fontStyle = "italic", l;
        });
      e.appendChild(r), this.label && this.label.dispose(), this.label = this._register(new Cve(e, dp)), this.label.set(t), this.label.element.style.width = "min-content", this.label.element.style.display = "inline", e.appendChild(s), this.domNode.append(e);
      const o = this.keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getLabel(),
        a = o ? k(7404, null, o) : k(7405, null);
      this.ariaLabel = i.concat(a, k(7406, null, "accessibility.verbosity.replEditor"));
    }
  }
  getKeybinding() {
    const e = this.keybindingService.lookupKeybindings("interactive.execute"),
      t = this.configurationService.getValue(_Fe.executeWithShiftEnter),
      n = (i, r = "") => {
        const s = i.getDispatchChords(),
          o = r + "Enter",
          a = r + "[Enter]";
        return s.length === 1 && (s[0] === o || s[0] === a);
      };
    if (t) {
      const i = e.find(r => n(r, "shift+"));
      if (i) return i;
    } else {
      let i = e.find(r => n(r));
      if (i || (i = this.keybindingService.lookupKeybindings("python.execInREPLEnter").find(r => n(r)), i)) return i;
    }
    return e?.[0];
  }
  dispose() {
    super.dispose(), this.editor.removeContentWidget(this), this.label?.dispose();
  }
};
Ein.ID = "replInput.widget.emptyHint", Ein = re([C(1, qt), C(2, Yr)], Ein), XC();
var mak = "interactiveInputDecoration",
  gak = "InteractiveEditorViewState",
  kXn = 8,
  t0a = 10,
  wXn = 8,
  n0a = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super(XVt, e, t, n), this._notebookWidget = {
        value: void 0
      }, this._widgetDisposableStore = this._register(new We()), this._groupListener = this._register(new on()), this._onDidFocusWidget = this._register(new be()), this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeScroll = this._register(new be()), this.onDidChangeScroll = this._onDidChangeScroll.event, this._notebookWidgetService = r, this._configurationService = u, this._notebookKernelService = a, this._languageService = c, this._keybindingService = l, this._menuService = h, this._contextMenuService = p, this._editorGroupService = g, this._notebookExecutionStateService = v, this._extensionService = b, this._rootElement = ze(".interactive-editor"), this._contextKeyService = this._register(s.createScoped(this._rootElement)), this._contextKeyService.createKey("isCompositeNotebook", !0), this._instantiationService = this._register(i.createChild(new wy([Tn, this._contextKeyService]))), this._editorOptions = this._computeEditorOptions(), this._register(this._configurationService.onDidChangeConfiguration(y => {
        (y.affectsConfiguration("editor") || y.affectsConfiguration("notebook")) && (this._editorOptions = this._computeEditorOptions());
      })), this._notebookOptions = i.createInstance(qRt, this.window, !0, {
        cellToolbarInteraction: "hover",
        globalToolbar: !0,
        stickyScrollEnabled: !1,
        dragAndDropEnabled: !1,
        disableRulers: !0
      }), this._editorMemento = this.getEditorMemento(g, f, gak), o.registerDecorationType("interactive-decoration", mak, {}), this._register(this._keybindingService.onDidUpdateKeybindings(this._updateInputHint, this)), this._register(this._notebookExecutionStateService.onDidChangeExecution(y => {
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
      return 21 + kXn * 2 + wXn * 2;
    }
    get inputCellEditorHeight() {
      return 19 + wXn * 2;
    }
    createEditor(e) {
      Ze(e, this._rootElement), this._rootElement.style.position = "relative", this._notebookEditorContainer = Ze(this._rootElement, ze(".notebook-editor-container")), this._inputCellContainer = Ze(this._rootElement, ze(".input-cell-container")), this._inputCellContainer.style.position = "absolute", this._inputCellContainer.style.height = `${this.inputCellContainerHeight}px`, this._inputFocusIndicator = Ze(this._inputCellContainer, ze(".input-focus-indicator")), this._inputRunButtonContainer = Ze(this._inputCellContainer, ze(".run-button-container")), this._setupRunButtonToolbar(this._inputRunButtonContainer), this._inputEditorContainer = Ze(this._inputCellContainer, ze(".input-editor-container")), this._createLayoutStyles();
    }
    _setupRunButtonToolbar(e) {
      const t = this._register(this._menuService.createMenu(Le.InteractiveInputExecute, this._contextKeyService));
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
				padding: ${kXn}px ${t0a}px ${kXn}px ${r}px;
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
					top: ${kXn}px;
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
				margin-top: ${wXn - 2}px;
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
        glyphMargin: !0,
        padding: {
          top: wXn,
          bottom: wXn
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
      if (e instanceof E9) return this._saveEditorViewState(e), this._loadNotebookEditorViewState(e);
    }
    _saveEditorViewState(e) {
      if (this._notebookWidget.value && e instanceof E9) {
        if (this._notebookWidget.value.isDisposed) return;
        const t = this._notebookWidget.value.getEditorViewState(),
          n = this._codeEditorWidget.saveViewState();
        this._editorMemento.saveEditorState(this.group, e.notebookEditorInput.resource, {
          notebook: t,
          input: n
        });
      }
    }
    _loadNotebookEditorViewState(e) {
      const t = this._editorMemento.loadEditorState(this.group, e.notebookEditorInput.resource);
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
      const r = e.notebookEditorInput;
      if (this._notebookWidget.value?.onWillHide(), this._codeEditorWidget?.dispose(), this._widgetDisposableStore.clear(), this._notebookWidget = this._instantiationService.invokeFunction(this._notebookWidgetService.retrieveWidget, this.group.id, r, {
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
      }, void 0, this.window), this._codeEditorWidget = this._instantiationService.createInstance(Ow, this._inputEditorContainer, this._editorOptions, {
        isSimpleWidget: !1,
        contributions: YC.getSomeEditorContributions([zpe.ID, bWe, xH.ID, pP.ID, ZHe.ID, Ew.ID, Nne.ID, FI.ID, Tae.ID, kne.ID])
      }), this._lastLayoutDimensions) {
        this._notebookEditorContainer.style.height = `${this._lastLayoutDimensions.dimension.height - this.inputCellContainerHeight}px`, this._notebookWidget.value.layout(new Pc(this._lastLayoutDimensions.dimension.width, this._lastLayoutDimensions.dimension.height - this.inputCellContainerHeight), this._notebookEditorContainer);
        const u = this._notebookOptions.getCellEditorContainerLeftMargin(),
          h = Math.min(this._lastLayoutDimensions.dimension.height / 2, this.inputCellEditorHeight);
        this._codeEditorWidget.layout(this._validateDimension(this._lastLayoutDimensions.dimension.width - u - t0a, h)), this._inputFocusIndicator.style.height = `${this.inputCellEditorHeight}px`, this._inputCellContainer.style.top = `${this._lastLayoutDimensions.dimension.height - this.inputCellContainerHeight}px`, this._inputCellContainer.style.width = `${this._lastLayoutDimensions.dimension.width}px`;
      }
      await super.setInput(e, t, n, i);
      const s = await e.resolve();
      if (this._runbuttonToolbar && (this._runbuttonToolbar.context = e.resource), s === null) throw new Error("The Interactive Window model could not be resolved");
      this._notebookWidget.value?.setParentContextKeyService(this._contextKeyService);
      const o = t?.viewState ?? this._loadNotebookEditorViewState(e);
      await this._extensionService.whenInstalledExtensionsRegistered(), await this._notebookWidget.value.setModel(s.notebook, o?.notebook), s.notebook.setCellCollapseDefault(this._notebookOptions.getCellCollapseDefault()), this._notebookWidget.value.setOptions({
        isReadOnly: !0
      }), this._widgetDisposableStore.add(this._notebookWidget.value.onDidResizeOutput(u => {
        this._scrollIfNecessary(u);
      })), this._widgetDisposableStore.add(this._notebookWidget.value.onDidFocusWidget(() => this._onDidFocusWidget.fire())), this._widgetDisposableStore.add(this._notebookOptions.onDidChangeOptions(u => {
        (u.compactView || u.focusIndicator) && (this._styleElement?.remove(), this._createLayoutStyles()), this._lastLayoutDimensions && this.isVisible() && this.layout(this._lastLayoutDimensions.dimension, this._lastLayoutDimensions.position), u.interactiveWindowCollapseCodeCells && s.notebook.setCellCollapseDefault(this._notebookOptions.getCellCollapseDefault());
      }));
      const a = this._notebookWidget.value?.activeKernel?.supportedLanguages[0] ?? e.language ?? ky,
        c = await e.resolveInput(a);
      c.setLanguage(a), this._codeEditorWidget.setModel(c), o?.input && this._codeEditorWidget.restoreViewState(o.input), this._editorOptions = this._computeEditorOptions(), this._codeEditorWidget.updateOptions(this._editorOptions), this._widgetDisposableStore.add(this._codeEditorWidget.onDidFocusEditorWidget(() => this._onDidFocusWidget.fire())), this._widgetDisposableStore.add(this._codeEditorWidget.onDidContentSizeChange(u => {
        u.contentHeightChanged && this._lastLayoutDimensions && this._layoutWidgets(this._lastLayoutDimensions.dimension, this._lastLayoutDimensions.position);
      })), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeCursorPosition(u => this._onDidChangeSelection.fire({
        reason: this._toEditorPaneSelectionChangeReason(u)
      }))), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeModelContent(() => this._onDidChangeSelection.fire({
        reason: 3
      }))), this._widgetDisposableStore.add(this._notebookKernelService.onDidChangeNotebookAffinity(this._syncWithKernel, this)), this._widgetDisposableStore.add(this._notebookKernelService.onDidChangeSelectedNotebooks(this._syncWithKernel, this)), this._widgetDisposableStore.add(this.themeService.onDidColorThemeChange(() => {
        this.isVisible() && this._updateInputHint();
      })), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeModelContent(() => {
        this.isVisible() && this._updateInputHint();
      })), this._codeEditorWidget.onDidChangeModelDecorations(() => {
        this.isVisible() && this._updateInputHint();
      }), this._widgetDisposableStore.add(this._codeEditorWidget.onDidChangeModel(() => {
        this._updateInputHint();
      })), this._configurationService.onDidChangeConfiguration(u => {
        u.affectsConfiguration(_Fe.showExecutionHint) && this._updateInputHint();
      });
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
        if (this.input?.resource) {
          const h = this.input.historyService;
          h.matchesCurrent(this.input.resource, u) || h.replaceLast(this.input.resource, u);
        }
      })), this._widgetDisposableStore.add(this._notebookWidget.value.onDidScroll(() => this._onDidChangeScroll.fire())), this._syncWithKernel(), this._updateInputHint();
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
        s = i + kXn * 2;
      this._notebookEditorContainer.style.height = `${e.height - s}px`, this._notebookWidget.value.layout(e.with(e.width, e.height - s), this._notebookEditorContainer, t), this._codeEditorWidget.layout(this._validateDimension(e.width - r - t0a, i)), this._inputFocusIndicator.style.height = `${n}px`, this._inputCellContainer.style.top = `${e.height - s}px`, this._inputCellContainer.style.width = `${e.width}px`;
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
        activeCodeEditor: this._codeEditorWidget,
        onDidChangeActiveEditor: It.None
      };
    }
  };
n0a = re([C(1, Gr), C(2, _n), C(3, wt), C(4, LH), C(5, Tn), C(6, ic), C(7, ZF), C(8, gc), C(9, Yr), C(10, qt), C(11, hu), C(12, Jo), C(13, ys), C(14, Fv), C(15, ET), C(16, Ua)], n0a), dd(), zw(), zEe(), Gc(), qx(), $i(), mc(), I(), Jt(), cw(), Ct(), we(), KP(), dn(), nt(), Vn(), us(), BA(), Gc(), El(), ni(), ao(), Sn(), jMe(), ka(), mm(), Cc(), L_(), mc(), Ui(), dd(), bu(), EXt(), nLe(), I(), jl(), L_(), Sn(), jc(), Wi(), xu(), dd(), ZZ(), aae(), zw(), ipe(), $i(), mc(), aE(), Si(), ut(), hh();
var fak = Fi("repl-editor-label-icon", Oe.debugLineByLine, k(9131, null)),
  WQ = class extends BC {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(e, void 0, "jupyter-notebook", {}, n, i, r, s, o, a, c, l, u, h), this.historyService = p, this._textModelService = g, this.isDisposing = !1, this.isScratchpad = e.scheme === "untitled" && f.getValue(Kr.InteractiveWindowPromptToSave) !== !0, this.label = t ?? this.createEditorLabel(e);
    }
    getIcon() {
      return fak;
    }
    createEditorLabel(e) {
      if (!e) return "REPL";
      if (e.scheme === "untitled") {
        const n = new RegExp("Untitled-(\\d+).").exec(e.path);
        if (n?.length === 2) return `REPL - ${n[1]}`;
      }
      const t = e.path.split("/").pop();
      return t ? `REPL - ${t}` : "REPL";
    }
    get typeId() {
      return WQ.ID;
    }
    get editorId() {
      return "repl";
    }
    getName() {
      return this.label;
    }
    get editorInputs() {
      return [this];
    }
    get capabilities() {
      const e = super.capabilities,
        t = this.isScratchpad ? 512 : 0;
      return e | 2 | t;
    }
    async resolve() {
      const e = await super.resolve();
      return e && this.ensureInputBoxCell(e.notebook), e;
    }
    ensureInputBoxCell(e) {
      const t = e.cells[e.cells.length - 1];
      (!t || t.cellKind === eu.Markup || t.outputs.length > 0 || t.internalMetadata.executionOrder !== void 0) && e.applyEdits([{
        editType: 1,
        index: e.cells.length,
        count: 0,
        cells: [{
          cellKind: eu.Code,
          language: "python",
          mime: void 0,
          outputs: [],
          source: ""
        }]
      }], !0, void 0, () => {}, void 0, !1);
    }
    async resolveInput(e) {
      if (this.inputModelRef) return this.inputModelRef.object.textEditorModel;
      const t = e.cells[e.cells.length - 1];
      if (!t) throw new Error("The REPL editor requires at least one cell for the input box.");
      return this.inputModelRef = await this._textModelService.createModelReference(t.uri), this.inputModelRef.object.textEditorModel;
    }
    dispose() {
      this.isDisposing || (this.isDisposing = !0, this.editorModelReference?.object.revert({
        soft: !0
      }), this.inputModelRef?.dispose(), super.dispose());
    }
  };
WQ.ID = "workbench.editorinputs.replEditorInput", WQ = re([C(2, P_), C(3, XG), C(4, Uf), C(5, pc), C(6, Mi), C(7, Zw), C(8, Ua), C(9, hn), C(10, Fv), C(11, iae), C(12, mot), C(13, wc), C(14, qt)], WQ), XC(), ut(), Hp();