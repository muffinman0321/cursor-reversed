var tke = class extends mR {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this.contextViewService = n, this.contextKeyService = i, this.keybindingService = r, this.clipboardServce = s, this.configurationService = o, this.accessibilityService = a, this.contextMenuService = c, this.instantiationService = l, this.editorService = u, this.repositoryService = h, this.ignoreGlobalFindBufferOnNextFocus = !1, this.previousGlobalFindBufferValue = null, this._onSearchSubmit = this._register(new be()), this.onSearchSubmit = this._onSearchSubmit.event, this._onSearchCancel = this._register(new be()), this.onSearchCancel = this._onSearchCancel.event, this._onReplaceToggled = this._register(new be()), this.onReplaceToggled = this._onReplaceToggled.event, this._onReplaceStateChange = this._register(new be()), this.onReplaceStateChange = this._onReplaceStateChange.event, this._onPreserveCaseChange = this._register(new be()), this.onPreserveCaseChange = this._onPreserveCaseChange.event, this._onReplaceValueChanged = this._register(new be()), this.onReplaceValueChanged = this._onReplaceValueChanged.event, this._onReplaceAll = this._register(new be()), this.onReplaceAll = this._onReplaceAll.event, this._onBlur = this._register(new be()), this.onBlur = this._onBlur.event, this._onDidHeightChange = this._register(new be()), this.onDidHeightChange = this._onDidHeightChange.event, this._onDidToggleContext = this._register(new be()), this.onDidToggleContext = this._onDidToggleContext.event, this._searchInputListeners = this._register(new We()), this._replaceInputListeners = this._register(new We()), this.replaceActive = vc.ReplaceActiveKey.bindTo(this.contextKeyService), this.searchInputBoxFocused = vc.SearchInputBoxFocusedKey.bindTo(this.contextKeyService), this.replaceInputBoxFocused = vc.ReplaceInputBoxFocusedKey.bindTo(this.contextKeyService);
    const p = t.notebookOptions ?? {
      isInNotebookMarkdownInput: !0,
      isInNotebookMarkdownPreview: !0,
      isInNotebookCellInput: !0,
      isInNotebookCellOutput: !0
    };
    this._notebookFilters = this._register(new $Im(p.isInNotebookMarkdownInput, p.isInNotebookMarkdownPreview, p.isInNotebookCellInput, p.isInNotebookCellOutput, {
      findScopeType: Pte.None
    })), this._register(this._notebookFilters.onDidChange(() => {
      this.searchInput && this.searchInput.updateFilterStyles();
    })), this._register(this.editorService.onDidEditorsChange(g => {
      this.searchInput && g.event.editor instanceof BC && (g.event.kind === 5 || g.event.kind === 6) && (this.searchInput.filterVisible = this._hasNotebookOpen());
    })), this._replaceHistoryDelayer = new bg(500), this._toggleReplaceButtonListener = this._register(new on()), this.render(e, t), this._register(this.configurationService.onDidChangeConfiguration(g => {
      g.affectsConfiguration("editor.accessibilitySupport") && this.updateAccessibilitySupport();
    })), this._register(this.accessibilityService.onDidChangeScreenReaderOptimized(() => this.updateAccessibilitySupport())), this.updateAccessibilitySupport();
  }
  _hasNotebookOpen() {
    return this.editorService.editors.some(t => t instanceof BC);
  }
  getNotebookFilters() {
    return this._notebookFilters;
  }
  focus(e = !0, t = !1, n = !1) {
    this.ignoreGlobalFindBufferOnNextFocus = n, t && this.isReplaceShown() ? this.replaceInput && (this.replaceInput.focus(), e && this.replaceInput.select()) : this.searchInput && (this.searchInput.focus(), e && this.searchInput.select());
  }
  setWidth(e) {
    this.searchInput?.inputBox.layout(), this.replaceInput && (this.replaceInput.width = e - 28, this.replaceInput.inputBox.layout());
  }
  clear() {
    this.searchInput?.clear(), this.replaceInput?.setValue(""), this.setReplaceAllActionState(!1);
  }
  isReplaceShown() {
    return this.replaceContainer ? !this.replaceContainer.classList.contains("disabled") : !1;
  }
  isReplaceActive() {
    return !!this.replaceActive.get();
  }
  getReplaceValue() {
    return this.replaceInput?.getValue() ?? "";
  }
  toggleReplace(e) {
    (e === void 0 || e !== this.isReplaceShown()) && this.onToggleReplaceButton();
  }
  getSearchHistory() {
    return this.searchInput?.inputBox.getHistory() ?? [];
  }
  getReplaceHistory() {
    return this.replaceInput?.inputBox.getHistory() ?? [];
  }
  prependSearchHistory(e) {
    this.searchInput?.inputBox.prependHistory(e);
  }
  prependReplaceHistory(e) {
    this.replaceInput?.inputBox.prependHistory(e);
  }
  clearHistory() {
    this.searchInput?.inputBox.clearHistory(), this.replaceInput?.inputBox.clearHistory();
  }
  showNextSearchTerm() {
    this.searchInput?.inputBox.showNextValue();
  }
  showPreviousSearchTerm() {
    this.searchInput?.inputBox.showPreviousValue();
  }
  showNextReplaceTerm() {
    this.replaceInput?.inputBox.showNextValue();
  }
  showPreviousReplaceTerm() {
    this.replaceInput?.inputBox.showPreviousValue();
  }
  searchInputHasFocus() {
    return !!this.searchInputBoxFocused.get();
  }
  replaceInputHasFocus() {
    return !!this.replaceInput?.inputBox.hasFocus();
  }
  focusReplaceAllAction() {
    this.replaceActionBar?.focus(!0);
  }
  focusRegexAction() {
    this.searchInput?.focusOnRegex();
  }
  set replaceButtonVisibility(e) {
    this.toggleReplaceButton && (this.toggleReplaceButton.element.style.display = e ? "" : "none");
  }
  render(e, t) {
    this.domNode = Ze(e, ze(".search-widget")), this.domNode.style.position = "relative", t._hideReplaceToggle || this.renderToggleReplaceButton(this.domNode), this.renderSearchInput(this.domNode, t), this.renderReplaceInput(this.domNode, t);
  }
  updateAccessibilitySupport() {
    this.searchInput?.setFocusInputOnOptionClick(!this.accessibilityService.isScreenReaderOptimized());
  }
  renderToggleReplaceButton(e) {
    const t = {
      buttonBackground: void 0,
      buttonBorder: void 0,
      buttonForeground: void 0,
      buttonHoverBackground: void 0,
      buttonSecondaryBackground: void 0,
      buttonSecondaryForeground: void 0,
      buttonSecondaryHoverBackground: void 0,
      buttonSeparator: void 0,
      title: k(9542, null),
      hoverDelegate: dh("element")
    };
    this.toggleReplaceButton = this._register(new Kx(e, t)), this.toggleReplaceButton.element.setAttribute("aria-expanded", "false"), this.toggleReplaceButton.element.classList.add("toggle-replace-button"), this.toggleReplaceButton.icon = ZEa, this._toggleReplaceButtonListener.value = this.toggleReplaceButton.onDidClick(() => this.onToggleReplaceButton());
  }
  renderSearchInput(e, t) {
    const n = t.searchHistory || [],
      i = {
        label: k(9543, null),
        validation: s => this.validateSearchInput(s),
        placeholder: k(9544, null),
        appendCaseSensitiveLabel: Fct("", this.keybindingService.lookupKeybinding(Ub.ToggleCaseSensitiveCommandId)),
        appendWholeWordsLabel: Fct("", this.keybindingService.lookupKeybinding(Ub.ToggleWholeWordCommandId)),
        appendRegexLabel: Fct("", this.keybindingService.lookupKeybinding(Ub.ToggleRegexCommandId)),
        history: new Set(n),
        showHistoryHint: () => Pet(this.keybindingService),
        flexibleHeight: !0,
        flexibleMaxHeight: tke.INPUT_MAX_HEIGHT,
        showCommonFindToggles: !0,
        inputBoxStyles: t.inputBoxStyles,
        toggleStyles: t.toggleStyles
      },
      r = Ze(e, ze(".search-container.input-box"));
    this.searchInput = this._register(new iSk(r, this.contextViewService, i, this.contextKeyService, this.contextMenuService, this.instantiationService, this._notebookFilters, this._hasNotebookOpen())), this._searchInputListeners.clear(), this._register(this.searchInput.onKeyDown(s => this.onSearchInputKeyDown(s))), this.searchInput.setValue(t.value || ""), this.searchInput.setRegex(!!t.isRegex), this.searchInput.setCaseSensitive(!!t.isCaseSensitive), this.searchInput.setWholeWords(!!t.isWholeWords), this._register(this.searchInput.onCaseSensitiveKeyDown(s => this.onCaseSensitiveKeyDown(s))), this._register(this.searchInput.onRegexKeyDown(s => this.onRegexKeyDown(s))), this._searchInputListeners.add(this.searchInput.inputBox.onDidChange(() => this.onSearchInputChanged())), this._searchInputListeners.add(this.searchInput.inputBox.onDidHeightChange(() => this._onDidHeightChange.fire())), this._register(this.onReplaceValueChanged(() => {
      this._replaceHistoryDelayer.trigger(() => this.replaceInput?.inputBox.addToHistory());
    })), this.searchInputFocusTracker = this._register(uw(this.searchInput.inputBox.inputElement)), this._searchInputListeners.add(this.searchInputFocusTracker.onDidFocus(async () => {
      this.searchInputBoxFocused.set(!0);
      const s = this.searchConfiguration.globalFindClipboard;
      if (!this.ignoreGlobalFindBufferOnNextFocus && s) {
        const o = await this.clipboardServce.readFindText();
        o && this.previousGlobalFindBufferValue !== o && (this.searchInput?.inputBox.addToHistory(), this.searchInput?.setValue(o), this.searchInput?.select()), this.previousGlobalFindBufferValue = o;
      }
      this.ignoreGlobalFindBufferOnNextFocus = !1, this.repositoryService.grepProvider?.warmup();
    })), this._searchInputListeners.add(this.searchInputFocusTracker.onDidBlur(() => this.searchInputBoxFocused.set(!1))), this.showContextToggle = this._register(new z3({
      isChecked: !1,
      title: Fct(k(9545, null), this.keybindingService.lookupKeybinding(INm)),
      icon: $yk,
      hoverDelegate: dh("element"),
      ...C$
    })), this._register(this.showContextToggle.onChange(() => this.onContextLinesChanged())), t.showContextToggle && (this.contextLinesInput = this._register(new L5(r, this.contextViewService, {
      type: "number",
      inputBoxStyles: uN
    })), this.contextLinesInput.element.classList.add("context-lines-input"), this.contextLinesInput.value = "" + (this.configurationService.getValue("search").searchEditor.defaultNumberOfContextLines ?? 1), this._searchInputListeners.add(this.contextLinesInput.onDidChange(s => {
      s !== "0" && (this.showContextToggle.checked = !0), this.onContextLinesChanged();
    })), Ze(r, this.showContextToggle.domNode));
  }
  onContextLinesChanged() {
    this._onDidToggleContext.fire(), this.contextLinesInput.value.includes("-") && (this.contextLinesInput.value = "0"), this._onDidToggleContext.fire();
  }
  setContextLines(e) {
    this.contextLinesInput && (e === 0 ? this.showContextToggle.checked = !1 : (this.showContextToggle.checked = !0, this.contextLinesInput.value = "" + e));
  }
  renderReplaceInput(e, t) {
    this.replaceContainer = Ze(e, ze(".replace-container.disabled"));
    const n = Ze(this.replaceContainer, ze(".replace-input"));
    this._replaceInputListeners.clear(), this.replaceInput = this._register(new NWt(n, this.contextViewService, {
      label: k(9546, null),
      placeholder: k(9547, null),
      appendPreserveCaseLabel: Fct("", this.keybindingService.lookupKeybinding(Ub.TogglePreserveCaseId)),
      history: new Set(t.replaceHistory),
      showHistoryHint: () => Pet(this.keybindingService),
      flexibleHeight: !0,
      flexibleMaxHeight: tke.INPUT_MAX_HEIGHT,
      inputBoxStyles: t.inputBoxStyles,
      toggleStyles: t.toggleStyles
    }, this.contextKeyService, !0)), this._replaceInputListeners.add(this.replaceInput.onDidOptionChange(i => {
      i || this.replaceInput && this._onPreserveCaseChange.fire(this.replaceInput.getPreserveCase());
    })), this._register(this.replaceInput.onKeyDown(i => this.onReplaceInputKeyDown(i))), this.replaceInput.setValue(t.replaceValue || ""), this._replaceInputListeners.add(this.replaceInput.inputBox.onDidChange(() => this._onReplaceValueChanged.fire())), this._replaceInputListeners.add(this.replaceInput.inputBox.onDidHeightChange(() => this._onDidHeightChange.fire())), this.replaceAllAction = this._register(new pxr(this)), this.replaceAllAction.label = tke.REPLACE_ALL_DISABLED_LABEL, this.replaceActionBar = this._register(new pm(this.replaceContainer)), this.replaceActionBar.push([this.replaceAllAction], {
      icon: !0,
      label: !1
    }), this.onkeydown(this.replaceActionBar.domNode, i => this.onReplaceActionbarKeyDown(i)), this.replaceInputFocusTracker = this._register(uw(this.replaceInput.inputBox.inputElement)), this._replaceInputListeners.add(this.replaceInputFocusTracker.onDidFocus(() => this.replaceInputBoxFocused.set(!0))), this._replaceInputListeners.add(this.replaceInputFocusTracker.onDidBlur(() => this.replaceInputBoxFocused.set(!1))), this._register(this.replaceInput.onPreserveCaseKeyDown(i => this.onPreserveCaseKeyDown(i)));
  }
  triggerReplaceAll() {
    return this._onReplaceAll.fire(), Promise.resolve(null);
  }
  onToggleReplaceButton() {
    this.replaceContainer?.classList.toggle("disabled"), this.isReplaceShown() ? (this.toggleReplaceButton?.element.classList.remove(...Ft.asClassNameArray(ZEa)), this.toggleReplaceButton?.element.classList.add(...Ft.asClassNameArray(_Nm))) : (this.toggleReplaceButton?.element.classList.remove(...Ft.asClassNameArray(_Nm)), this.toggleReplaceButton?.element.classList.add(...Ft.asClassNameArray(ZEa))), this.toggleReplaceButton?.element.setAttribute("aria-expanded", this.isReplaceShown() ? "true" : "false"), this.updateReplaceActiveState(), this._onReplaceToggled.fire();
  }
  setValue(e) {
    this.searchInput?.setValue(e);
  }
  setReplaceAllActionState(e) {
    this.replaceAllAction && this.replaceAllAction.enabled !== e && (this.replaceAllAction.enabled = e, this.replaceAllAction.label = e ? tke.REPLACE_ALL_ENABLED_LABEL(this.keybindingService) : tke.REPLACE_ALL_DISABLED_LABEL, this.updateReplaceActiveState());
  }
  updateReplaceActiveState() {
    const e = this.isReplaceActive(),
      t = this.isReplaceShown() && !!this.replaceAllAction?.enabled;
    e !== t && (this.replaceActive.set(t), this._onReplaceStateChange.fire(t), this.replaceInput?.inputBox.layout());
  }
  validateSearchInput(e) {
    if (e.length === 0 || !this.searchInput?.getRegex()) return null;
    try {
      new RegExp(e, "u");
    } catch (t) {
      return {
        content: t.message
      };
    }
    return null;
  }
  onSearchInputChanged() {
    if (this.searchInput?.clearMessage(), this.setReplaceAllActionState(!1), this.searchConfiguration.searchOnType) if (this.searchInput?.getRegex()) try {
      const e = new RegExp(this.searchInput.getValue(), "ug"),
        t = `
								~!@#$%^&*()_+
								\`1234567890-=
								qwertyuiop[]\\
								QWERTYUIOP{}|
								asdfghjkl;'
								ASDFGHJKL:"
								zxcvbnm,./
								ZXCVBNM<>? `.match(e)?.length ?? 0,
        n = t < 50 ? 1 : t < 100 ? 5 : 10;
      this.submitSearch(!0, this.searchConfiguration.searchOnTypeDebouncePeriod * n);
    } catch {} else this.submitSearch(!0, this.searchConfiguration.searchOnTypeDebouncePeriod);
  }
  onSearchInputKeyDown(e) {
    if (e.equals(NNm | ve.Enter) && (this.searchInput?.inputBox.insertAtCursor(`
`), e.preventDefault()), e.equals(ve.Enter)) this.searchInput?.onSearchSubmit(), this.submitSearch(), e.preventDefault();else if (e.equals(ve.Escape)) this._onSearchCancel.fire({
      focus: !0
    }), e.preventDefault();else if (e.equals(ve.Tab)) this.isReplaceShown() ? this.replaceInput?.focus() : this.searchInput?.focusOnCaseSensitive(), e.preventDefault();else if (e.equals(ve.UpArrow)) ONm(e, this.searchInput?.getValue() ?? "", this.searchInput?.domNode.querySelector("textarea") ?? null);else if (e.equals(ve.DownArrow)) FNm(e, this.searchInput?.getValue() ?? "", this.searchInput?.domNode.querySelector("textarea") ?? null);else if (e.equals(ve.PageUp)) {
      const t = this.searchInput?.inputBox.inputElement;
      t && (t.setSelectionRange(0, 0), t.focus(), e.preventDefault());
    } else if (e.equals(ve.PageDown)) {
      const t = this.searchInput?.inputBox.inputElement;
      if (t) {
        const n = t.value.length;
        t.setSelectionRange(n, n), t.focus(), e.preventDefault();
      }
    }
  }
  onCaseSensitiveKeyDown(e) {
    e.equals(Me.Shift | ve.Tab) && this.isReplaceShown() && (this.replaceInput?.focus(), e.preventDefault());
  }
  onRegexKeyDown(e) {
    e.equals(ve.Tab) && this.isReplaceShown() && (this.replaceInput?.focusOnPreserve(), e.preventDefault());
  }
  onPreserveCaseKeyDown(e) {
    e.equals(ve.Tab) ? (this.isReplaceActive() ? this.focusReplaceAllAction() : this._onBlur.fire(), e.preventDefault()) : e.equals(Me.Shift | ve.Tab) && (this.focusRegexAction(), e.preventDefault());
  }
  onReplaceInputKeyDown(e) {
    e.equals(NNm | ve.Enter) && (this.replaceInput?.inputBox.insertAtCursor(`
`), e.preventDefault()), e.equals(ve.Enter) ? (this.submitSearch(), e.preventDefault()) : e.equals(ve.Tab) ? (this.searchInput?.focusOnCaseSensitive(), e.preventDefault()) : e.equals(Me.Shift | ve.Tab) ? (this.searchInput?.focus(), e.preventDefault()) : e.equals(ve.UpArrow) ? ONm(e, this.replaceInput?.getValue() ?? "", this.replaceInput?.domNode.querySelector("textarea") ?? null) : e.equals(ve.DownArrow) && FNm(e, this.replaceInput?.getValue() ?? "", this.replaceInput?.domNode.querySelector("textarea") ?? null);
  }
  onReplaceActionbarKeyDown(e) {
    e.equals(Me.Shift | ve.Tab) && (this.focusRegexAction(), e.preventDefault());
  }
  async submitSearch(e = !1, t = 0) {
    if (this.searchInput?.validate(), !this.searchInput?.inputBox.isInputValid()) return;
    const n = this.searchInput.getValue(),
      i = this.searchConfiguration.globalFindClipboard;
    n && i && (await this.clipboardServce.writeFindText(n)), this._onSearchSubmit.fire({
      triggeredOnType: e,
      delay: t
    });
  }
  getContextLines() {
    return this.showContextToggle.checked ? +this.contextLinesInput.value : 0;
  }
  modifyContextLines(e) {
    const n = +this.contextLinesInput.value + (e ? 1 : -1);
    this.showContextToggle.checked = n !== 0, this.contextLinesInput.value = "" + n;
  }
  toggleContextLines() {
    this.showContextToggle.checked = !this.showContextToggle.checked, this.onContextLinesChanged();
  }
  dispose() {
    this.setReplaceAllActionState(!1), super.dispose();
  }
  get searchConfiguration() {
    return this.configurationService.getValue("search");
  }
};
tke.INPUT_MAX_HEIGHT = 134, tke.REPLACE_ALL_DISABLED_LABEL = k(9540, null), tke.REPLACE_ALL_ENABLED_LABEL = e => {
  const t = e.lookupKeybinding(pxr.ID);
  return Fct(k(9541, null), t);
}, tke = re([C(2, Mv), C(3, Tn), C(4, Yr), C(5, Fu), C(6, qt), C(7, Cm), C(8, Jo), C(9, wt), C(10, hn), C(11, hH)], tke);
function rSk() {
  rs.registerCommandAndKeybindingRule({
    id: pxr.ID,
    weight: 200,
    when: he.and(vc.SearchViewVisibleKey, vc.ReplaceActiveKey, C5u),
    primary: Me.Alt | Me.CtrlCmd | ve.Enter,
    handler: e => {
      const t = e.get(Oc);
      if (Qyk(t)) {
        const n = VA(t);
        n && new pxr(n.searchAndReplaceWidget).run();
      }
    }
  });
}
Cit(), I(), Ct(), Vn(), Ir(), nt();
var sIa = vn("searchHistoryService"),
  lie = class {
    constructor(e) {
      this.storageService = e, this._onDidClearHistory = new be(), this.onDidClearHistory = this._onDidClearHistory.event;
    }
    clearHistory() {
      this.storageService.remove(lie.SEARCH_HISTORY_KEY, 1), this._onDidClearHistory.fire();
    }
    load() {
      let e;
      const t = this.storageService.get(lie.SEARCH_HISTORY_KEY, 1);
      if (t) try {
        e = lie.bounded(JSON.parse(t));
      } catch {}
      return e || {};
    }
    save(e) {
      e = lie.bounded(e), Ofe(e) ? this.storageService.remove(lie.SEARCH_HISTORY_KEY, 1) : this.storageService.store(lie.SEARCH_HISTORY_KEY, JSON.stringify(e), 1, 0);
    }
    static bounded(e) {
      const t = {};
      for (const n of ["search", "replace", "include", "exclude"]) {
        const i = e[n],
          r = Array.isArray(i) ? i.filter(s => typeof s == "string" && s.length <= lie.MAX_ENTRY_LENGTH) : void 0;
        r && r.length && (t[n] = r.slice(-lie.MAX_ENTRIES_PER_KEY));
      }
      return t;
    }
  };
lie.SEARCH_HISTORY_KEY = "workbench.search.history", lie.MAX_ENTRY_LENGTH = 2048, lie.MAX_ENTRIES_PER_KEY = 100, lie = re([C(0, _n)], lie), $i(), QS(), Xte(), pT(), Dg(), zw(), Xn(), QT(), Ff(), yu(), Ty(), Cw(), iT(), eh(), rr(), jl(), Tg(), My(), ea(), qp(), Ks(), sz();