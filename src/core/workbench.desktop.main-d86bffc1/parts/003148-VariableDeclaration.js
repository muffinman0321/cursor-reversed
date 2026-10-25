var ROa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this._openerService = e, this._instantiationService = t, this._configurationService = n, this._modelService = i, this._contextViewService = r, this._contextKeyService = s, this._accessibilityService = o, this._keybindingService = a, this._layoutService = c, this._menuService = l, this._commandService = u, this._storageService = h, this.textModelResolverService = p, this._quickInputService = g, this._isInQuickPick = !1, this._toolbarMenu = this._register(new on()), this._showDisposables = this._register(new on()), this._renderDisposables = this._register(new on()), this._lastProviderListener = this._register(new on()), this._helpClearListener = this._register(new on()), this._configureKeybindingsDisposables = this._register(new on()), this._accessiblityHelpIsShown = tae.bindTo(this._contextKeyService), this._accessibleViewIsShown = fL.bindTo(this._contextKeyService), this._accessibleViewSupportsNavigation = Pzt.bindTo(this._contextKeyService), this._accessibleViewVerbosityEnabled = onr.bindTo(this._contextKeyService), this._accessibleViewGoToSymbolSupported = anr.bindTo(this._contextKeyService), this._accessibleViewCurrentProviderId = c9.bindTo(this._contextKeyService), this._accessibleViewInCodeBlock = BRh.bindTo(this._contextKeyService), this._accessibleViewContainsCodeBlocks = URh.bindTo(this._contextKeyService), this._onLastLine = IAo.bindTo(this._contextKeyService), this._hasUnassignedKeybindings = cnr.bindTo(this._contextKeyService), this._hasAssignedKeybindings = lnr.bindTo(this._contextKeyService), this._container = document.createElement("div"), this._container.classList.add("accessible-view"), this._configurationService.getValue("accessibility.hideAccessibleView") && this._container.classList.add("hide");
    const f = {
        contributions: YC.getEditorContributions().filter(E => E.id !== J8.ID)
      },
      v = document.createElement("div");
    v.classList.add("accessible-view-title-bar"), this._title = document.createElement("div"), this._title.classList.add("accessible-view-title"), v.appendChild(this._title);
    const b = document.createElement("div");
    b.classList.add("accessible-view-action-bar"), v.appendChild(b), this._container.appendChild(v), this._toolbar = this._register(t.createInstance(MI, b, {
      orientation: p1.HORIZONTAL
    })), this._toolbar.context = {
      viewId: "accessibleView"
    };
    const y = this._toolbar.getElement();
    y.tabIndex = 0;
    const w = {
      ...TRt(this._configurationService),
      lineDecorationsWidth: 6,
      dragAndDrop: !1,
      cursorWidth: 1,
      wordWrap: "off",
      wrappingStrategy: "advanced",
      wrappingIndent: "none",
      padding: {
        top: 2,
        bottom: 2
      },
      quickSuggestions: !1,
      renderWhitespace: "none",
      dropIntoEditor: {
        enabled: !1
      },
      readOnly: !0,
      fontFamily: "var(--monaco-monospace-font)"
    };
    this._register(this.textModelResolverService.registerTextModelContentProvider(ft.accessibleView, this)), this._editorWidget = this._register(this._instantiationService.createInstance(Ow, this._container, w, f)), this._register(this._accessibilityService.onDidChangeScreenReaderOptimized(() => {
      this._currentProvider && this._accessiblityHelpIsShown.get() && this.show(this._currentProvider);
    })), this._register(this._configurationService.onDidChangeConfiguration(E => {
      DQt(this._currentProvider) && E.affectsConfiguration(this._currentProvider.verbositySettingKey) && (this._accessiblityHelpIsShown.get() && this.show(this._currentProvider), this._accessibleViewVerbosityEnabled.set(this._configurationService.getValue(this._currentProvider.verbositySettingKey)), this._updateToolbar(this._currentProvider.actions, this._currentProvider.options.type)), E.affectsConfiguration("accessibility.hideAccessibleView") && this._container.classList.toggle("hide", this._configurationService.getValue("accessibility.hideAccessibleView"));
    })), this._register(this._editorWidget.onDidDispose(() => this._resetContextKeys())), this._register(this._editorWidget.onDidChangeCursorPosition(() => {
      this._onLastLine.set(this._editorWidget.getPosition()?.lineNumber === this._editorWidget.getModel()?.getLineCount());
    })), this._register(this._editorWidget.onDidChangeCursorPosition(() => {
      const E = this._editorWidget.getPosition()?.lineNumber;
      if (this._codeBlocks && E !== void 0) {
        const x = this._codeBlocks.find(A => A.startLine <= E && A.endLine >= E) !== void 0;
        this._accessibleViewInCodeBlock.set(x);
      }
    }));
  }
  get editorWidget() {
    return this._editorWidget;
  }
  provideTextContent(e) {
    return this._getTextModel(e);
  }
  _resetContextKeys() {
    this._accessiblityHelpIsShown.reset(), this._accessibleViewIsShown.reset(), this._accessibleViewSupportsNavigation.reset(), this._accessibleViewVerbosityEnabled.reset(), this._accessibleViewGoToSymbolSupported.reset(), this._accessibleViewCurrentProviderId.reset(), this._hasAssignedKeybindings.reset(), this._hasUnassignedKeybindings.reset();
  }
  getPosition(e) {
    if (!(!e || !this._lastProvider || this._lastProvider.id !== e)) return this._editorWidget.getPosition() || void 0;
  }
  setPosition(e, t, n) {
    if (this._editorWidget.setPosition(e), t && this._editorWidget.revealPosition(e), n) {
      const i = this._editorWidget.getModel()?.getLineLength(e.lineNumber) ?? 0;
      i && this._editorWidget.setSelection({
        startLineNumber: e.lineNumber,
        startColumn: 1,
        endLineNumber: e.lineNumber,
        endColumn: i + 1
      });
    }
  }
  getCodeBlockContext() {
    const e = this._editorWidget.getPosition();
    if (!this._codeBlocks?.length || !e) return;
    const t = this._codeBlocks?.findIndex(i => i.startLine <= e?.lineNumber && i.endLine >= e?.lineNumber),
      n = t !== void 0 && t > -1 ? this._codeBlocks[t] : void 0;
    if (!(!n || t === void 0)) return {
      code: n.code,
      languageId: n.languageId,
      codeBlockIndex: t,
      element: void 0
    };
  }
  navigateToCodeBlock(e) {
    const t = this._editorWidget.getPosition();
    if (!this._codeBlocks?.length || !t) return;
    let n;
    const i = this._codeBlocks;
    e === "previous" ? n = Ure(i, r => r.endLine < t.lineNumber) : n = i.find(r => r.startLine > t.lineNumber), n && this.setPosition(new Yn(n.startLine, 1), !0);
  }
  showLastProvider(e) {
    !this._lastProvider || this._lastProvider.options.id !== e || this.show(this._lastProvider);
  }
  show(e, t, n, i) {
    if (e = e ?? this._currentProvider, !e) return;
    e.onOpen?.();
    const r = new We();
    this._showDisposables.value = r;
    const s = {
      getAnchor: () => ({
        x: ua().innerWidth / 2 - Math.min(this._layoutService.activeContainerDimension.width * .62, 600) / 2,
        y: this._layoutService.activeContainerOffset.quickPickTop
      }),
      render: o => (this._viewContainer = o, this._viewContainer.classList.add("accessible-view-container"), this._render(e, o, n), en(() => this._renderDisposables.clear())),
      onHide: () => {
        r.dispose(), this._toolbarMenu.clear(), n || (this._currentProvider?.dispose(), this._currentProvider = void 0, this._resetContextKeys());
      }
    };
    this._contextViewService.showContextView(s), i && queueMicrotask(() => {
      this._editorWidget.revealLine(i.lineNumber), this._editorWidget.setSelection({
        startLineNumber: i.lineNumber,
        startColumn: i.column,
        endLineNumber: i.lineNumber,
        endColumn: i.column
      });
    }), t && this._currentProvider && this.showSymbol(this._currentProvider, t), e.options.id && this._setLastProvider(e), e instanceof nfr && this._storageService.store(`${Gki}${e.id}`, !0, -1, 0), e.onDidChangeContent && !r.isDisposed && r.add(e.onDidChangeContent(() => {
      this._viewContainer && this._render(e, this._viewContainer, n);
    }));
  }
  _setLastProvider(e) {
    this._lastProvider = e, this._lastProviderListener.value = DQt(e) && e.onDidRequestClearLastProvider ? e.onDidRequestClearLastProvider(t => {
      this._lastProvider?.options.id === t && this._setLastProvider(void 0);
    }) : void 0;
  }
  previous() {
    const e = this._currentProvider?.providePreviousContent?.();
    !this._currentProvider || !this._viewContainer || !e || this._render(this._currentProvider, this._viewContainer, void 0, e);
  }
  next() {
    const e = this._currentProvider?.provideNextContent?.();
    !this._currentProvider || !this._viewContainer || !e || this._render(this._currentProvider, this._viewContainer, void 0, e);
  }
  _verbosityEnabled() {
    return this._currentProvider ? DQt(this._currentProvider) ? this._configurationService.getValue(this._currentProvider.verbositySettingKey) === !0 : this._storageService.getBoolean(`${Gki}${this._currentProvider.id}`, -1, !1) : !1;
  }
  goToSymbol() {
    this._currentProvider && (this._isInQuickPick = !0, this._instantiationService.createInstance(DOa, this).show(this._currentProvider));
  }
  calculateCodeBlocks(e) {
    this._codeBlocks = [], this._accessibleViewContainsCodeBlocks.set(!1);
  }
  getSymbols() {
    const e = this._currentProvider ? this._currentProvider : void 0;
    if (!this._currentContent || !e) return;
    const t = "getSymbols" in e ? e.getSymbols?.() || [] : [];
    if (t?.length) return t;
    if (e.options.language && e.options.language !== "markdown") return;
    const n = AI.lexer(this._currentContent);
    if (n) return this._convertTokensToSymbols(n, t), t.length ? t : void 0;
  }
  openHelpLink() {
    this._currentProvider?.options.readMoreUrl && this._openerService.open(Ae.parse(this._currentProvider.options.readMoreUrl));
  }
  configureKeybindings(e) {
    this._isInQuickPick = !0;
    const t = this._updateLastProvider(),
      n = e ? t?.options?.configureKeybindingItems : t?.options?.configuredKeybindingItems;
    if (!n) return;
    const i = new We();
    this._configureKeybindingsDisposables.value = i;
    const r = i.add(this._quickInputService.createQuickPick());
    r.items = n, r.title = k(4678, null), r.placeholder = k(4679, null), r.show(), i.add(r.onDidAccept(async () => {
      const s = r.selectedItems[0];
      s && (await this._commandService.executeCommand("workbench.action.openGlobalKeybindings", s.id)), r.dispose();
    })), i.add(r.onDidHide(() => {
      !r.selectedItems.length && t && this.show(t), i.dispose(), this._isInQuickPick = !1;
    }));
  }
  _convertTokensToSymbols(e, t) {
    let n;
    for (const i of e) {
      let r;
      if ("type" in i) switch (i.type) {
        case "heading":
        case "paragraph":
        case "code":
          r = i.text;
          break;
        case "list":
          {
            const s = i.items[0];
            if (!s) break;
            n = `- ${s.text}`, r = i.items.map(o => o.text).join(", ");
            break;
          }
      }
      r && (t.push({
        markdownToParse: r,
        label: k(4680, null, i.type, r),
        ariaLabel: k(4681, null, i.type, r),
        firstListItem: n
      }), n = void 0);
    }
  }
  showSymbol(e, t) {
    if (!this._currentContent) return;
    let n = t.lineNumber;
    const i = t.markdownToParse;
    if (!(n === void 0 && i === void 0)) {
      if (n === void 0 && i) {
        const r = this._currentContent.split(`
`).findIndex(s => s.includes(i.split(`
`)[0]) || t.firstListItem && s.includes(t.firstListItem)) ?? -1;
        r >= 0 && (n = r + 1);
      }
      n !== void 0 && (this._isInQuickPick = !1, this.show(e, void 0, void 0, {
        lineNumber: n,
        column: 1
      }), this._updateContextKeys(e, !0));
    }
  }
  disableHint() {
    DQt(this._currentProvider) && (this._configurationService.updateValue(this._currentProvider?.verbositySettingKey, !1), Gy(k(4682, null, this._currentProvider.verbositySettingKey)));
  }
  _updateContextKeys(e, t) {
    e.options.type === "help" ? (this._accessiblityHelpIsShown.set(t), this._accessibleViewIsShown.reset()) : (this._accessibleViewIsShown.set(t), this._accessiblityHelpIsShown.reset()), this._accessibleViewSupportsNavigation.set(e.provideNextContent !== void 0 || e.providePreviousContent !== void 0), this._accessibleViewVerbosityEnabled.set(this._verbosityEnabled()), this._accessibleViewGoToSymbolSupported.set(this._goToSymbolsSupported() ? this.getSymbols()?.length > 0 : !1);
  }
  _updateContent(e, t) {
    let n = t ?? e.provideContent();
    if (e.options.type === "view") {
      this._currentContent = n, this._hasUnassignedKeybindings.reset(), this._hasAssignedKeybindings.reset();
      return;
    }
    const i = this._readMoreHint(e),
      r = this._disableVerbosityHint(e),
      s = this._screenReaderModeHint(e),
      o = this._exitDialogHint(e);
    let a = "",
      c = "";
    const l = gVk(this._keybindingService, s + n + i + r + o);
    l && (n = l.content.value, l.configureKeybindingItems ? (e.options.configureKeybindingItems = l.configureKeybindingItems, this._hasUnassignedKeybindings.set(!0), a = this._configureUnassignedKbHint()) : this._hasAssignedKeybindings.reset(), l.configuredKeybindingItems ? (e.options.configuredKeybindingItems = l.configuredKeybindingItems, this._hasAssignedKeybindings.set(!0), c = this._configureAssignedKbHint()) : this._hasAssignedKeybindings.reset()), this._currentContent = n + a + c;
  }
  _render(e, t, n, i) {
    this._currentProvider = e, this._accessibleViewCurrentProviderId.set(e.id);
    const r = this._verbosityEnabled();
    this._updateContent(e, i), this.calculateCodeBlocks(this._currentContent), this._updateContextKeys(e, !0);
    const s = this._editorWidget.hasTextFocus() || this._editorWidget.hasWidgetFocus();
    this._getTextModel(Ae.from({
      path: `accessible-view-${e.id}`,
      scheme: ft.accessibleView,
      fragment: this._currentContent
    })).then(c => {
      if (!c || (this._editorWidget.setModel(c), !this._editorWidget.getDomNode())) return;
      c.setLanguage(e.options.language ?? "markdown"), t.appendChild(this._container);
      let u = "";
      const h = this._accessibleViewSupportsNavigation.get() || this._accessibleViewVerbosityEnabled.get() || this._accessibleViewGoToSymbolSupported.get() || e.actions?.length;
      r && !n && h && (u = e.options.position ? k(4683, null) : k(4684, null));
      let p = e.options.type === "help" ? k(4685, null) : k(4686, null);
      if (this._title.textContent = p, u && e.options.type === "view" ? p = k(4687, null, u) : u && (p = k(4688, null, u)), Ho && s && (p = ""), this._editorWidget.updateOptions({
        ariaLabel: p
      }), this._editorWidget.focus(), this._currentProvider?.options.position) {
        const g = this._editorWidget.getPosition(),
          f = g?.lineNumber === 1 && g.column === 1;
        if (this._currentProvider.options.position === "bottom" || this._currentProvider.options.position === "initial-bottom" && f) {
          const v = this.editorWidget.getModel()?.getLineCount(),
            b = v !== void 0 && v > 0 ? new Yn(v, 1) : void 0;
          b && (this._editorWidget.setPosition(b), this._editorWidget.revealLine(b.lineNumber));
        }
      }
    }), this._updateToolbar(this._currentProvider.actions, e.options.type);
    const o = c => {
        this._isInQuickPick || e.onClose(), c?.stopPropagation(), this._contextViewService.hideContextView(), !this._isInQuickPick && (this._updateContextKeys(e, !1), this._setLastProvider(void 0), this._currentContent = void 0, this._currentProvider?.dispose(), this._currentProvider = void 0);
      },
      a = new We();
    this._renderDisposables.value = a, a.add(this._editorWidget.onKeyDown(c => {
      if (c.keyCode === ve.Enter) this._commandService.executeCommand("editor.action.openLink");else if (c.keyCode === ve.Escape || fVk(c.browserEvent, this._keybindingService, this._configurationService)) o(c);else if (c.keyCode === ve.KeyH && e.options.readMoreUrl) {
        const l = e.options.readMoreUrl;
        Gy(oI.openingDocs), this._openerService.open(Ae.parse(l)), c.preventDefault(), c.stopPropagation();
      }
      e instanceof qpe && e.onKeyDown?.(c);
    })), a.add(Yt(this._toolbar.getElement(), On.KEY_DOWN, c => {
      new Cu(c).equals(ve.Escape) && o(c);
    })), a.add(this._editorWidget.onDidBlurEditorWidget(() => {
      yD(this._toolbar.getElement()) || o();
    })), a.add(this._editorWidget.onDidContentSizeChange(() => this._layout())), a.add(this._layoutService.onDidLayoutActiveContainer(() => this._layout()));
  }
  _updateToolbar(e, t) {
    this._toolbar.setAriaLabel(k(t === "help" ? 4689 : 4690, null));
    const n = this._menuService.createMenu(Le.AccessibleView, this._contextKeyService);
    this._toolbarMenu.value = n;
    const i = HY(n.getActions({}));
    if (e) {
      for (const r of e) r.class = r.class || Ft.asClassName(Oe.primitiveSquare), r.checked = void 0;
      this._toolbar.setActions([...e, ...i]);
    } else this._toolbar.setActions(i);
  }
  _layout() {
    const e = this._layoutService.activeContainerDimension,
      t = e.height && e.height * .4,
      n = Math.min(t, this._editorWidget.getContentHeight()),
      i = Math.min(e.width * .62, 600);
    this._editorWidget.layout({
      width: i,
      height: n
    });
  }
  async _getTextModel(e) {
    const t = this._modelService.getModel(e);
    return t && !t.isDisposed() ? t : this._modelService.createModel(e.fragment, null, e, !1);
  }
  _goToSymbolsSupported() {
    return this._currentProvider ? this._currentProvider.options.type === "help" || this._currentProvider.options.language === "markdown" || this._currentProvider.options.language === void 0 || this._currentProvider instanceof qpe && !!this._currentProvider.getSymbols?.() : !1;
  }
  _updateLastProvider() {
    const e = this._currentProvider;
    return e ? DQt(e) ? new qpe(e.id, e.options, e.provideContent.bind(e), e.onClose.bind(e), e.verbositySettingKey, e.onOpen?.bind(e), e.actions, e.provideNextContent?.bind(e), e.providePreviousContent?.bind(e), e.onDidChangeContent?.bind(e), e.onKeyDown?.bind(e), e.getSymbols?.bind(e), e.onDidRequestClearLastProvider) : new nfr(e.id, e.options, e.provideContent.bind(e), e.onClose.bind(e), e.onOpen?.bind(e), e.provideNextContent?.bind(e), e.providePreviousContent?.bind(e), e.actions, e.onDidChangeContent?.bind(e)) : void 0;
  }
  showAccessibleViewHelp() {
    const e = this._updateLastProvider();
    if (!e) return;
    let t = !1;
    this._helpClearListener.value = DQt(e) ? e.onDidRequestClearLastProvider?.(r => {
      e.options.id === r && (t = !0);
    }) : void 0;
    const n = () => {
      if (this._helpClearListener.clear(), this._contextViewService.hideContextView(), t) {
        e.dispose();
        return;
      }
      queueMicrotask(() => this.show(e));
    };
    let i;
    e instanceof qpe ? i = new qpe(e.id, {
      type: "help"
    }, () => e.options.customHelp ? e?.options.customHelp() : this._accessibleViewHelpDialogContent(this._goToSymbolsSupported()), n, e.verbositySettingKey) : i = new nfr(e.id, {
      type: "help"
    }, () => e.options.customHelp ? e?.options.customHelp() : this._accessibleViewHelpDialogContent(this._goToSymbolsSupported()), n), this._contextViewService.hideContextView(), i && queueMicrotask(() => this.show(i, void 0, !0));
  }
  _accessibleViewHelpDialogContent(e) {
    const t = this._navigationHint(),
      n = this._goToSymbolHint(e),
      i = k(4691, null);
    let r = k(4692, null);
    return t && (r += " - " + t + `
`), n && (r += " - " + n + `
`), i && (r += " - " + i + `
`), r;
  }
  _navigationHint() {
    return k(4693, null, "<keybinding:editor.action.accessibleViewNext", "<keybinding:editor.action.accessibleViewPrevious>");
  }
  _disableVerbosityHint(e) {
    return e.options.type === "help" && this._verbosityEnabled() ? k(4694, null, "<keybinding:editor.action.accessibleViewDisableHint>") : "";
  }
  _goToSymbolHint(e) {
    if (e) return k(4695, null, "<keybinding:editor.action.accessibleViewGoToSymbol>");
  }
  _configureUnassignedKbHint() {
    const e = this._keybindingService.lookupKeybinding("editor.action.accessibilityHelpConfigureKeybindings")?.getAriaLabel(),
      t = e ? "(" + e + ")" : "by assigning a keybinding to the command Accessibility Help Configure Unassigned Keybindings.";
    return k(4696, null, t);
  }
  _configureAssignedKbHint() {
    const e = this._keybindingService.lookupKeybinding("editor.action.accessibilityHelpConfigureAssignedKeybindings")?.getAriaLabel(),
      t = e ? "(" + e + ")" : "by assigning a keybinding to the command Accessibility Help Configure Assigned Keybindings.";
    return k(4697, null, t);
  }
  _screenReaderModeHint(e) {
    const t = this._accessibilityService.isScreenReaderOptimized();
    let n = "";
    const i = Di ? oI.changeConfigToOnMac : oI.changeConfigToOnWinLinux;
    return t && e.id === "editor" ? (n = oI.auto_on, n += `
`) : t || (n = oI.auto_off + `
` + i, n += `
`), n;
  }
  _exitDialogHint(e) {
    return this._verbosityEnabled() && !e.options.position ? k(4698, null) : "";
  }
  _readMoreHint(e) {
    return e.options.readMoreUrl ? k(4699, null, "<keybinding:editor.action.accessibilityHelpOpenHelpLink>") : "";
  }
};
ROa = re([C(0, zs), C(1, wt), C(2, qt), C(3, yc), C(4, Mv), C(5, Tn), C(6, Cm), C(7, Yr), C(8, kC), C(9, hu), C(10, Wn), C(11, _n), C(12, wc), C(13, Vs)], ROa);
var MOa = class extends Ee {
  constructor(e, t, n) {
    super(), this._instantiationService = e, this._configurationService = t, this._keybindingService = n;
  }
  show(e, t) {
    this._accessibleView || (this._accessibleView = this._register(this._instantiationService.createInstance(ROa))), this._accessibleView.show(e, void 0, void 0, t);
  }
  configureKeybindings(e) {
    this._accessibleView?.configureKeybindings(e);
  }
  openHelpLink() {
    this._accessibleView?.openHelpLink();
  }
  showLastProvider(e) {
    this._accessibleView?.showLastProvider(e);
  }
  next() {
    this._accessibleView?.next();
  }
  previous() {
    this._accessibleView?.previous();
  }
  goToSymbol() {
    this._accessibleView?.goToSymbol();
  }
  getOpenAriaHint(e) {
    if (!this._configurationService.getValue(e)) return null;
    const t = this._keybindingService.lookupKeybinding("editor.action.accessibleView")?.getAriaLabel();
    let n = null;
    return t ? n = k(4700, null, t) : n = k(4701, null), n;
  }
  disableHint() {
    this._accessibleView?.disableHint();
  }
  showAccessibleViewHelp() {
    this._accessibleView?.showAccessibleViewHelp();
  }
  getPosition(e) {
    return this._accessibleView?.getPosition(e) ?? void 0;
  }
  getLastPosition() {
    const e = this._accessibleView?.editorWidget.getModel()?.getLineCount();
    return e !== void 0 && e > 0 ? new Yn(e, 1) : void 0;
  }
  setPosition(e, t, n) {
    this._accessibleView?.setPosition(e, t, n);
  }
  getCodeBlockContext() {
    return this._accessibleView?.getCodeBlockContext();
  }
  navigateToCodeBlock(e) {
    this._accessibleView?.navigateToCodeBlock(e);
  }
};
MOa = re([C(0, wt), C(1, qt), C(2, Yr)], MOa);
var DOa = class {
  constructor(e, t) {
    this._accessibleView = e, this._quickInputService = t;
  }
  show(e) {
    const t = new We(),
      n = t.add(this._quickInputService.createQuickPick());
    n.placeholder = k(4702, null), n.title = k(4703, null);
    const i = [],
      r = this._accessibleView.getSymbols();
    if (r) {
      for (const s of r) i.push({
        label: s.label,
        ariaLabel: s.ariaLabel,
        firstListItem: s.firstListItem,
        lineNumber: s.lineNumber,
        endLineNumber: s.endLineNumber,
        markdownToParse: s.markdownToParse
      });
      n.canSelectMany = !1, n.items = i, n.show(), t.add(n.onDidAccept(() => {
        this._accessibleView.showSymbol(e, n.selectedItems[0]), n.hide();
      })), t.add(n.onDidHide(() => {
        n.selectedItems.length === 0 && this._accessibleView.show(e), t.dispose();
      }));
    }
  }
};
DOa = re([C(1, Vs)], DOa);
function fVk(e, t, n) {
  if (!n.getValue("accessibility.accessibleView.closeOnKeyPress")) return !1;
  const i = new Cu(e),
    s = t.softDispatch(i, i.target).kind === 1;
  return t.inChordMode || s ? !1 : vVk(e) && !e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey;
}
function vVk(e) {
  return !!e.code.match(/^(Key[A-Z]|Digit[0-9]|Equal|Comma|Period|Slash|Quote|Backquote|Backslash|Minus|Semicolon|Space|Enter)$/);
}
un(t7, MOa, 1), I(), Lr(), Si(), kg(), Hr(), ut(), ni(), Lp(), Sn(), dn(), Nc(), jc(), Mn(), tr(), lo(), pr(), di(), Id(), ms(), I(), kd(), ut(), dn(), xu(), tc(), ap();
var e7m = new Mt("shareProviderCount", 0, k(9664, null)),
  POa = class {
    constructor(e, t, n, i, r) {
      this.contextKeyService = e, this.labelService = t, this.quickInputService = n, this.codeEditorService = i, this.telemetryService = r, this._providers = new Set(), this.providerCount = e7m.bindTo(this.contextKeyService);
    }
    registerShareProvider(e) {
      return this._providers.add(e), this.providerCount.set(this._providers.size), {
        dispose: () => {
          this._providers.delete(e), this.providerCount.set(this._providers.size);
        }
      };
    }
    getShareActions() {
      return [];
    }
    async provideShare(e, t) {
      const n = this.codeEditorService.getActiveCodeEditor()?.getModel()?.getLanguageId() ?? "",
        i = [...this._providers.values()].filter(o => LHn(o.selector, e.resourceUri, n, !0, void 0, void 0) > 0).sort((o, a) => o.priority - a.priority);
      if (i.length === 0) return;
      if (i.length === 1) return i[0].provideShare(e, t);
      const r = i.map(o => ({
          label: o.label,
          provider: o
        })),
        s = await this.quickInputService.pick(r, {
          canPickMany: !1,
          placeHolder: k(9665, null, this.labelService.getUriLabel(e.resourceUri))
        }, t);
      if (s !== void 0) return s.provider.provideShare(e, t);
    }
  };
POa = re([C(0, Tn), C(1, pc), C(2, Vs), C(3, ic), C(4, jh)], POa), $i(), bp(), kd(), _h(), Ux(), we();
var _Vk = [Le.EditorContextShare, Le.SCMResourceContextShare, Le.OpenEditorsContextShare, Le.EditorTitleContextShare, Le.MenubarShare, Le.ExplorerContextShare],
  bDt = class extends Ee {
    constructor(e, t) {
      super(), this.shareService = e, this.configurationService = t, this._disposables = this._register(new on()), this.configurationService.getValue(bDt.SHARE_ENABLED_SETTING) && this.registerActions(), this._register(this.configurationService.onDidChangeConfiguration(n => {
        if (n.affectsConfiguration(bDt.SHARE_ENABLED_SETTING)) {
          const i = this.configurationService.getValue(bDt.SHARE_ENABLED_SETTING);
          i === !0 && this._disposables.value === void 0 ? this.registerActions() : i === !1 && this._disposables.value !== void 0 && this._disposables.clear();
        }
      }));
    }
    registerActions() {
      var e;
      const t = this._disposables.value ?? new We();
      this._disposables.value = t, t.add(Ye((e = class extends vt {
        constructor() {
          super({
            id: e.ID,
            title: e.LABEL,
            f1: !0,
            icon: Oe.linkExternal,
            precondition: he.and(e7m.notEqualsTo(0), eEt.notEqualsTo(0)),
            keybinding: {
              weight: 200,
              primary: Me.Alt | Me.CtrlCmd | ve.KeyS
            }
          });
        }
        async run(i, ...r) {
          const s = i.get(Bbr),
            o = i.get(hn)?.activeEditor,
            a = (o && Cd.getOriginalUri(o, {
              supportSideBySide: Qd.PRIMARY
            })) ?? i.get(ei).getWorkspace().folders[0].uri,
            c = i.get(Fu),
            l = i.get(Mc),
            u = i.get(zs),
            h = i.get(Om),
            p = i.get(ic).getActiveCodeEditor()?.getSelection() ?? void 0,
            g = await h.withProgress({
              location: 10,
              detail: k(9657, null)
            }, async () => s.provideShare({
              resourceUri: a,
              selection: p
            }, ur.None));
          if (g) {
            const f = g.toString(),
              v = typeof g == "string";
            await c.writeText(f), l.prompt({
              type: _i.Info,
              message: k(v ? 9658 : 9659, null),
              custom: {
                icon: Oe.check,
                markdownDetails: [{
                  markdown: new Lc(`<div aria-label='${f}'>${f}</div>`, {
                    supportHtml: !0
                  }),
                  classes: [v ? "share-dialog-input-text" : "share-dialog-input-link"]
                }]
              },
              cancelButton: k(9660, null),
              buttons: v ? [] : [{
                label: k(9661, null),
                run: () => {
                  u.open(g, {
                    openExternal: !0
                  });
                }
              }]
            });
          }
        }
      }, e.ID = "workbench.action.share", e.LABEL = De(9663, "Share..."), e)));
      const n = this.shareService.getShareActions();
      for (const i of _Vk) for (const r of n) t.add(Fn.appendMenuItem(i, r));
    }
  };
bDt.SHARE_ENABLED_SETTING = "workbench.experimental.share.enabled", bDt = re([C(0, Bbr), C(1, qt)], bDt), un(Bbr, POa, 1);
var bVk = yn.as(Mu.Workbench);
bVk.registerWorkbenchContribution(bDt, 4), yn.as(gu.Configuration).registerConfiguration({
  ...lz,
  properties: {
    "workbench.experimental.share.enabled": {
      type: "boolean",
      default: !1,
      tags: ["experimental"],
      markdownDescription: k(9662, null),
      restricted: !1
    }
  }
}), I(), we(), ut(), ni(), Lp(), dn(), tr(), pr(), ms(), $i(), cE(), kd(), I(), Ui(), Qt();
function yVk(e, t, n) {
  let i, r;
  Ae.isUri(t) ? i = t : typeof t == "object" && t !== null && "uri" in t && Ae.isUri(t.uri) && (i = t.uri, r = "lineNumber" in t && typeof t.lineNumber == "number" ? t.lineNumber : void 0);
  const s = e.getFocusedCodeEditor(),
    o = e.getActiveCodeEditor(),
    a = i ?? n,
    c = [s, o, ...e.listCodeEditors()],
    l = a ? c.find(g => g && xc(g.getModel()?.uri, a)) ?? null : s ?? o,
    u = a ?? l?.getModel()?.uri,
    h = l?.getSelection();
  let p;
  return h && !h.isEmpty() ? p = {
    startLine: h.startLineNumber,
    endLine: h.endLineNumber
  } : r !== void 0 && (p = {
    startLine: r,
    endLine: r
  }), {
    resourceUri: u,
    lineRange: p
  };
}
Nc(), I(), Ui(), I();
var SVk = ["origin.cursor.com", "origin-staging.cursor.com", "github.com"];
function kVk(e) {
  return e.replace(/\.git$/i, "");
}
function LOa(e) {
  const t = e.map(kVk).filter(Boolean);
  if (t[0]?.toLowerCase() === "git" && t.shift(), t.length < 2) return;
  const n = t[t.length - 1];
  return {
    owner: t.slice(0, -1).join("/"),
    repo: n
  };
}
function wVk(e, t) {
  const n = e.trim();
  if (!n) return;
  const i = t.toLowerCase();
  if (/^https:\/\//i.test(n)) {
    let a;
    try {
      a = new URL(n);
    } catch {
      return;
    }
    return a.protocol !== "https:" || a.hostname.toLowerCase() !== i ? void 0 : LOa(a.pathname.split("/").filter(Boolean));
  }
  if (/^ssh:\/\//i.test(n)) {
    let a;
    try {
      a = new URL(n);
    } catch {
      return;
    }
    return a.protocol !== "ssh:" || a.hostname.toLowerCase() !== i ? void 0 : LOa(a.pathname.split("/").filter(Boolean));
  }
  const r = i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    o = new RegExp(`^[^@\\s]+@${r}:([^\\s]+)$`, "i").exec(n);
  if (o?.[1]) return LOa(o[1].split("/"));
}
I();
var CVk = ["anysphere", "withgraphite"],
  TVk = new Set(CVk.map(e => e.trim().toLowerCase()).filter(Boolean));
function t7m(e) {
  return TVk.has(e.trim().toLowerCase());
}
var EVk = "https://cursor.com/codebase";
function n7m(e) {
  return e.split("/").map(t => encodeURIComponent(t)).join("/");
}
function i7m(e) {
  const t = e.provider.remotes;
  if (t) for (const n of SVk) for (const i of t) {
    if (!i.fetchUrl) continue;
    const r = wVk(i.fetchUrl, n);
    if (r) return r;
  }
}
function IVk(e) {
  for (const t of e.repositories) {
    if (t.provider.contextValue !== "git") continue;
    const n = i7m(t);
    if (n && t7m(n.owner)) return !0;
  }
  return !1;
}
function xVk(e, t) {
  const n = t.getRepository(e);
  if (!n || n.provider.contextValue !== "git" || !n.provider.rootUri) return;
  const i = i7m(n);
  if (!i || !t7m(i.owner)) return;
  const s = n.provider.historyProvider.get()?.historyItemRef?.get(),
    o = s?.name || s?.revision;
  if (!o) return;
  const a = Sl.relativePath(n.provider.rootUri, e);
  if (a) return {
    slug: i,
    refKey: o,
    relativePath: a
  };
}
function AVk({
  fileUri: e,
  scmService: t,
  lineRange: n
}) {
  const i = xVk(e, t);
  if (!i) return;
  const {
      slug: r,
      refKey: s,
      relativePath: o
    } = i,
    a = `/${n7m(s)}`,
    c = n7m(`/${o}`);
  let l = "";
  return n && (l = `#L${n.startLine}`, n.startLine !== n.endLine && (l += `-L${n.endLine}`)), `${EVk}/${r.owner}/${r.repo}/blob${a}${c}${l}`;
}
var rMr,
  sMr,
  oMr = new Mt("cursorOrigin.codeBrowseAllowed", !1),
  r7m = De(5363, "Cursor Origin");
function RVk(e) {
  const t = e.activeEditor;
  return t ? Cd.getOriginalUri(t, {
    supportSideBySide: Qd.PRIMARY
  }) : void 0;
}
async function s7m(e, t) {
  const n = e.get(H0),
    i = e.get(Fu),
    r = e.get(pi),
    s = e.get(ic),
    o = RVk(e.get(hn)),
    {
      resourceUri: a,
      lineRange: c
    } = yVk(s, t.resourceUri, o);
  if (!a) {
    r.warn(De(5364, "No file is currently open.").value);
    return;
  }
  const l = AVk({
    fileUri: a,
    scmService: n,
    lineRange: t.includeSelectionRange ? c : void 0
  });
  if (l) {
    await i.writeText(l);
    return;
  }
  r.warn(De(5365, "Could not build a cursor.com link. Open a file in a git repository with an eligible remote.").value);
}
Ye((rMr = class extends vt {
  constructor() {
    super({
      id: rMr.ID,
      title: De(5366, "Copy cursor.com link (with selection)"),
      category: r7m,
      f1: !0,
      precondition: oMr
    });
  }
  async run(e, t) {
    return s7m(e, {
      resourceUri: t,
      includeSelectionRange: !0
    });
  }
}, rMr.ID = "cursorOrigin.copyCodeLink", rMr)), Ye((sMr = class extends vt {
  constructor() {
    super({
      id: sMr.ID,
      title: De(5367, "Copy cursor.com link (file only)"),
      category: r7m,
      f1: !0,
      precondition: oMr
    });
  }
  async run(e, t) {
    await s7m(e, {
      resourceUri: t,
      includeSelectionRange: !1
    });
  }
}, sMr.ID = "cursorOrigin.copyCodeLinkWithoutRange", sMr));
var aMr = he.and(oMr, he.has("config.git.enabled"), he.not("git.missing"));
Fn.appendMenuItem(Le.EditorContextShare, {
  command: {
    id: "cursorOrigin.copyCodeLink",
    title: De(5368, "Copy cursor.com link")
  },
  when: aMr,
  group: "0_cursor",
  order: 0
}), Fn.appendMenuItem(Le.ExplorerContextShare, {
  command: {
    id: "cursorOrigin.copyCodeLinkWithoutRange",
    title: De(5369, "Copy cursor.com link")
  },
  when: aMr,
  group: "0_cursor",
  order: 0
}), Fn.appendMenuItem(Le.EditorTitleContextShare, {
  command: {
    id: "cursorOrigin.copyCodeLinkWithoutRange",
    title: De(5370, "Copy cursor.com link")
  },
  when: aMr,
  group: "0_cursor",
  order: 0
}), Fn.appendMenuItem(Le.EditorLineNumberContext, {
  command: {
    id: "cursorOrigin.copyCodeLink",
    title: De(5371, "Copy cursor.com link")
  },
  when: aMr,
  group: "1_cutcopypaste",
  order: 3
});
var NOa = class extends Ee {
  constructor(e, t) {
    super(), this._scmService = e, this._repoRemoteListeners = this._register(new fo()), this._codeBrowseAllowedKey = oMr.bindTo(t), this._register(this._scmService.onDidAddRepository(n => {
      this._trackRepository(n), this._refreshContext();
    })), this._register(this._scmService.onDidRemoveRepository(n => {
      this._repoRemoteListeners.deleteAndDispose(n.id), this._refreshContext();
    }));
    for (const n of this._scmService.repositories) this._trackRepository(n);
    this._refreshContext();
  }
  _trackRepository(e) {
    if (this._repoRemoteListeners.has(e.id)) return;
    const t = e.provider.onDidChangeRemotes?.(() => this._refreshContext());
    t && this._repoRemoteListeners.set(e.id, t);
  }
  _refreshContext() {
    this._codeBrowseAllowedKey.set(IVk(this._scmService));
  }
};
NOa = re([C(0, H0), C(1, Tn)], NOa), yn.as(Mu.Workbench).registerWorkbenchContribution(NOa, 3), I(), ms(), I(), we(), ut(), Uu(), ni(), ao(), E8n(), Nc(), $i(), M1();