var c2m = /^(\s+)(\d+)(: |  )(\s*)(.*)$/,
  l2m = /^(\S.*):$/,
  Hme = class extends xia {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
      super(Hme.ID, e, o, n, p, t, f, g, b), this.modelService = i, this.contextService = r, this.labelService = s, this.contextViewService = a, this.commandService = c, this.openerService = l, this.notificationService = u, this.configurationService = v, this.logService = y, this.hoverService = w, this.runSearchDelayer = new bg(0), this.pauseSearching = !1, this.showingIncludesExcludes = !1, this.ongoingOperations = 0, this.updatingModelForSearch = !1, this.container = ze(".search-editor"), this.searchOperation = this._register(new kus(h)), this._register(this.messageDisposables = new We()), this.searchHistoryDelayer = new bg(2e3), this.searchModel = this._register(this.instantiationService.createInstance(Orn));
    }
    get searchResultEditor() {
      return this.editorControl;
    }
    createEditor(e) {
      Ze(e, this.container), this.queryEditorContainer = Ze(this.container, ze(".query-container"));
      const t = Ze(this.container, ze(".search-results"));
      super.createEditor(t), this.registerEditorListeners();
      const n = al(this.scopedContextKeyService);
      S7.bindTo(n).set(!0), this.createQueryEditor(this.queryEditorContainer, this._register(this.instantiationService.createChild(new wy([Tn, n]))), vc.InputBoxFocusedKey.bindTo(n));
    }
    createQueryEditor(e, t, n) {
      const i = wXe({
        inputBorder: zSk
      });
      this.queryEditorWidget = this._register(t.createInstance(tke, e, {
        _hideReplaceToggle: !0,
        showContextToggle: !0,
        inputBoxStyles: i,
        toggleStyles: C$
      })), this._register(this.queryEditorWidget.onReplaceToggled(() => this.reLayout())), this._register(this.queryEditorWidget.onDidHeightChange(() => this.reLayout())), this._register(this.queryEditorWidget.onSearchSubmit(({
        delay: l
      }) => this.triggerSearch({
        delay: l
      }))), this.queryEditorWidget.searchInput ? this._register(this.queryEditorWidget.searchInput.onDidOptionChange(() => this.triggerSearch({
        resetCursor: !1
      }))) : this.logService.warn("SearchEditor: SearchWidget.searchInput is undefined, cannot register onDidOptionChange listener"), this._register(this.queryEditorWidget.onDidToggleContext(() => this.triggerSearch({
        resetCursor: !1
      }))), this.includesExcludesContainer = Ze(e, ze(".includes-excludes"));
      const r = k(9637, null);
      this.toggleQueryDetailsButton = Ze(this.includesExcludesContainer, ze(".expand" + Ft.asCSSSelector(uxr), {
        tabindex: 0,
        role: "button",
        "aria-label": r
      })), this._register(this.hoverService.setupManagedHover(dh("element"), this.toggleQueryDetailsButton, r)), this._register(Yt(this.toggleQueryDetailsButton, On.CLICK, l => {
        Xc.stop(l), this.toggleIncludesExcludes();
      })), this._register(Yt(this.toggleQueryDetailsButton, On.KEY_UP, l => {
        const u = new Cu(l);
        (u.equals(ve.Enter) || u.equals(ve.Space)) && (Xc.stop(l), this.toggleIncludesExcludes());
      })), this._register(Yt(this.toggleQueryDetailsButton, On.KEY_DOWN, l => {
        new Cu(l).equals(Me.Shift | ve.Tab) && (this.queryEditorWidget.isReplaceActive() ? this.queryEditorWidget.focusReplaceAllAction() : this.queryEditorWidget.isReplaceShown() ? this.queryEditorWidget.replaceInput?.focusOnPreserve() : this.queryEditorWidget.focusRegexAction(), Xc.stop(l));
      }));
      const s = Ze(this.includesExcludesContainer, ze(".file-types.includes")),
        o = k(9638, null);
      Ze(s, ze("h4", void 0, o)), this.inputPatternIncludes = this._register(t.createInstance(dxr, s, this.contextViewService, {
        ariaLabel: k(9639, null),
        inputBoxStyles: i
      })), this._register(this.inputPatternIncludes.onSubmit(l => this.triggerSearch({
        resetCursor: !1,
        delay: l ? this.searchConfig.searchOnTypeDebouncePeriod : 0
      }))), this._register(this.inputPatternIncludes.onChangeSearchInEditorsBox(() => this.triggerSearch()));
      const a = Ze(this.includesExcludesContainer, ze(".file-types.excludes")),
        c = k(9640, null);
      Ze(a, ze("h4", void 0, c)), this.inputPatternExcludes = this._register(t.createInstance(hxr, a, this.contextViewService, {
        ariaLabel: k(9641, null),
        inputBoxStyles: i
      })), this._register(this.inputPatternExcludes.onSubmit(l => this.triggerSearch({
        resetCursor: !1,
        delay: l ? this.searchConfig.searchOnTypeDebouncePeriod : 0
      }))), this._register(this.inputPatternExcludes.onChangeIgnoreBox(() => this.triggerSearch())), this.messageBox = Ze(e, ze(".messages.text-search-provider-messages")), [this.queryEditorWidget.searchInputFocusTracker, this.queryEditorWidget.replaceInputFocusTracker, this.inputPatternExcludes.inputFocusTracker, this.inputPatternIncludes.inputFocusTracker].forEach(l => {
        l && (this._register(l.onDidFocus(() => setTimeout(() => n.set(!0), 0))), this._register(l.onDidBlur(() => n.set(!1))));
      });
    }
    toggleRunAgainMessage(e) {
      if (Hd(this.messageBox), this.messageDisposables.clear(), e) {
        const t = Ze(this.messageBox, ze("a.pointer.prominent.message", {}, k(9642, null)));
        this.messageDisposables.add(Yt(t, On.CLICK, async () => {
          await this.triggerSearch(), this.searchResultEditor.focus();
        }));
      }
    }
    _getContributions() {
      const e = [FQt.ID];
      return YC.getEditorContributions().filter(t => e.indexOf(t.id) === -1);
    }
    getCodeEditorWidgetOptions() {
      return {
        contributions: this._getContributions()
      };
    }
    registerEditorListeners() {
      this._register(this.searchResultEditor.onMouseUp(e => {
        if (e.event.detail === 1) {
          const t = this.searchConfig.searchEditor.singleClickBehaviour,
            n = e.target.position;
          if (n && t === "peekDefinition") {
            const i = this.searchResultEditor.getModel()?.getLineContent(n.lineNumber) ?? "";
            (i.match(l2m) || i.match(c2m)) && (this.searchResultEditor.setSelection(_t.fromPositions(n)), this.commandService.executeCommand("editor.action.peekDefinition"));
          }
        } else if (e.event.detail === 2) {
          const t = this.searchConfig.searchEditor.doubleClickBehaviour,
            n = e.target.position;
          if (n && t !== "selectWord") {
            const i = this.searchResultEditor.getModel()?.getLineContent(n.lineNumber) ?? "";
            i.match(c2m) ? (this.searchResultEditor.setSelection(_t.fromPositions(n)), this.commandService.executeCommand(t === "goToLocation" ? "editor.action.goToDeclaration" : "editor.action.openDeclarationToTheSide")) : i.match(l2m) && (this.searchResultEditor.setSelection(_t.fromPositions(n)), this.commandService.executeCommand("editor.action.peekDefinition"));
          }
        }
      })), this._register(this.searchResultEditor.onDidChangeModelContent(() => {
        this.updatingModelForSearch || this.getInput()?.setDirty(!0);
      }));
    }
    getControl() {
      return this.searchResultEditor;
    }
    focus() {
      super.focus();
      const e = this.loadEditorViewState(this.getInput());
      e && e.focused === "editor" ? this.searchResultEditor.focus() : this.queryEditorWidget.focus();
    }
    focusSearchInput() {
      this.queryEditorWidget.searchInput?.focus();
    }
    focusFilesToIncludeInput() {
      this.showingIncludesExcludes || this.toggleIncludesExcludes(!0), this.inputPatternIncludes.focus();
    }
    focusFilesToExcludeInput() {
      this.showingIncludesExcludes || this.toggleIncludesExcludes(!0), this.inputPatternExcludes.focus();
    }
    focusNextInput() {
      this.queryEditorWidget.searchInputHasFocus() ? this.showingIncludesExcludes ? this.inputPatternIncludes.focus() : this.searchResultEditor.focus() : this.inputPatternIncludes.inputHasFocus() ? this.inputPatternExcludes.focus() : this.inputPatternExcludes.inputHasFocus() ? this.searchResultEditor.focus() : this.searchResultEditor.hasWidgetFocus();
    }
    focusPrevInput() {
      this.queryEditorWidget.searchInputHasFocus() ? this.searchResultEditor.focus() : this.inputPatternIncludes.inputHasFocus() ? this.queryEditorWidget.searchInput?.focus() : this.inputPatternExcludes.inputHasFocus() ? this.inputPatternIncludes.focus() : this.searchResultEditor.hasWidgetFocus();
    }
    setQuery(e) {
      this.queryEditorWidget.searchInput?.setValue(e);
    }
    selectQuery() {
      this.queryEditorWidget.searchInput?.select();
    }
    toggleWholeWords() {
      this.queryEditorWidget.searchInput?.setWholeWords(!this.queryEditorWidget.searchInput.getWholeWords()), this.triggerSearch({
        resetCursor: !1
      });
    }
    toggleRegex() {
      this.queryEditorWidget.searchInput?.setRegex(!this.queryEditorWidget.searchInput.getRegex()), this.triggerSearch({
        resetCursor: !1
      });
    }
    toggleCaseSensitive() {
      this.queryEditorWidget.searchInput?.setCaseSensitive(!this.queryEditorWidget.searchInput.getCaseSensitive()), this.triggerSearch({
        resetCursor: !1
      });
    }
    toggleContextLines() {
      this.queryEditorWidget.toggleContextLines();
    }
    modifyContextLines(e) {
      this.queryEditorWidget.modifyContextLines(e);
    }
    toggleQueryDetails(e) {
      this.toggleIncludesExcludes(e);
    }
    deleteResultBlock() {
      const e = new Set(),
        t = this.searchResultEditor.getSelections(),
        n = this.searchResultEditor.getModel();
      if (!(t && n)) return;
      const i = n.getLineCount(),
        r = 1,
        s = l => {
          for (let u = l; u >= r; u--) {
            const h = n.getLineContent(u);
            if (e.add(u), h[0] !== void 0 && h[0] !== " ") break;
          }
        },
        o = l => {
          e.add(l);
          for (let u = l + 1; u <= i; u++) {
            const h = n.getLineContent(u);
            if (h[0] !== void 0 && h[0] !== " ") return u;
            e.add(u);
          }
        },
        a = [];
      for (const l of t) {
        const u = l.startLineNumber;
        a.push(o(u)), s(u);
        for (let h = l.startLineNumber; h <= l.endLineNumber; h++) e.add(h);
      }
      a.length === 0 && a.push(1);
      const c = l => l !== void 0;
      n.pushEditOperations(this.searchResultEditor.getSelections(), [...e].map(l => ({
        range: new _t(l, 1, l + 1, 1),
        text: ""
      })), () => a.filter(c).map(l => new Ja(l, 1, l, 1)));
    }
    cleanState() {
      this.getInput()?.setDirty(!1);
    }
    get searchConfig() {
      return this.configurationService.getValue("search");
    }
    iterateThroughMatches(e) {
      const t = this.searchResultEditor.getModel();
      if (!t) return;
      const n = t.getLineCount() ?? 1,
        i = t.getLineLength(n),
        r = e ? new Yn(n, i) : new Yn(1, 1),
        s = this.searchResultEditor.getSelection()?.getStartPosition() ?? r,
        o = this.getInput()?.getMatchRanges();
      if (!o) return;
      const a = (e ? YSk : KSk)(o, s);
      if (!a) return;
      this.searchResultEditor.setSelection(a), this.searchResultEditor.revealLineInCenterIfOutsideViewport(a.startLineNumber), this.searchResultEditor.focus();
      const c = t.getLineContent(a.startLineNumber),
        l = t.getValueInRange(a);
      let u = "";
      for (let h = a.startLineNumber; h >= 1; h--) if (t.getValueInRange(new _t(h, 1, h, 2)) !== " ") {
        u = t.getLineContent(h);
        break;
      }
      Gy(k(9643, null, l, c, u.slice(0, u.length - 1)));
    }
    focusNextResult() {
      this.iterateThroughMatches(!1);
    }
    focusPreviousResult() {
      this.iterateThroughMatches(!0);
    }
    focusAllResults() {
      this.searchResultEditor.setSelections((this.getInput()?.getMatchRanges() ?? []).map(e => new Ja(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn))), this.searchResultEditor.focus();
    }
    async triggerSearch(e) {
      const t = this.searchConfig.searchEditor.focusResultsOnSearch;
      e === void 0 ? e = {
        focusResults: t
      } : e.focusResults === void 0 && (e.focusResults = t);
      const n = {
        resetCursor: !0,
        delay: 0,
        ...e
      };
      this.queryEditorWidget.searchInput?.inputBox.isInputValid() && (this.pauseSearching || (await this.runSearchDelayer.trigger(async () => {
        this.toggleRunAgainMessage(!1), await this.doRunSearch(), n.resetCursor && (this.searchResultEditor.setPosition(new Yn(1, 1)), this.searchResultEditor.setScrollPosition({
          scrollTop: 0,
          scrollLeft: 0
        })), n.focusResults && this.searchResultEditor.focus();
      }, n.delay)));
    }
    readConfigFromWidget() {
      return {
        isCaseSensitive: this.queryEditorWidget.searchInput?.getCaseSensitive() ?? !1,
        contextLines: this.queryEditorWidget.getContextLines(),
        filesToExclude: this.inputPatternExcludes.getValue(),
        filesToInclude: this.inputPatternIncludes.getValue(),
        query: this.queryEditorWidget.searchInput?.getValue() ?? "",
        isRegexp: this.queryEditorWidget.searchInput?.getRegex() ?? !1,
        matchWholeWord: this.queryEditorWidget.searchInput?.getWholeWords() ?? !1,
        useExcludeSettingsAndIgnoreFiles: this.inputPatternExcludes.useExcludesAndIgnoreFiles(),
        onlyOpenEditors: this.inputPatternIncludes.onlySearchInOpenEditors(),
        showIncludesExcludes: this.showingIncludesExcludes,
        notebookSearchConfig: {
          includeMarkupInput: this.queryEditorWidget.getNotebookFilters().markupInput,
          includeMarkupPreview: this.queryEditorWidget.getNotebookFilters().markupPreview,
          includeCodeInput: this.queryEditorWidget.getNotebookFilters().codeInput,
          includeOutput: this.queryEditorWidget.getNotebookFilters().codeOutput
        }
      };
    }
    async doRunSearch() {
      this.searchModel.cancelSearch(!0);
      const e = this.getInput();
      if (!e) return;
      this.searchHistoryDelayer.trigger(() => {
        this.queryEditorWidget.searchInput?.onSearchSubmit(), this.inputPatternExcludes.onSearchSubmit(), this.inputPatternIncludes.onSearchSubmit();
      });
      const t = this.readConfigFromWidget();
      if (!t.query) return;
      const n = {
          pattern: t.query,
          isRegExp: t.isRegexp,
          isCaseSensitive: t.isCaseSensitive,
          isWordMatch: t.matchWholeWord
        },
        i = {
          _reason: "searchEditor",
          extraFileResources: this.instantiationService.invokeFunction(Qtr),
          maxResults: this.searchConfig.maxResults ?? void 0,
          disregardIgnoreFiles: !t.useExcludeSettingsAndIgnoreFiles || void 0,
          disregardExcludeSettings: !t.useExcludeSettingsAndIgnoreFiles || void 0,
          excludePattern: [{
            pattern: t.filesToExclude
          }],
          includePattern: t.filesToInclude,
          onlyOpenEditors: t.onlyOpenEditors,
          previewOptions: {
            matchLines: 1,
            charsPerLine: 1e3
          },
          surroundingContext: t.contextLines,
          isSmartCase: this.searchConfig.smartCase,
          expandPatterns: !0,
          notebookSearchConfig: {
            includeMarkupInput: t.notebookSearchConfig.includeMarkupInput,
            includeMarkupPreview: t.notebookSearchConfig.includeMarkupPreview,
            includeCodeInput: t.notebookSearchConfig.includeCodeInput,
            includeOutput: t.notebookSearchConfig.includeOutput
          },
          useIndex: !1
        },
        r = this.contextService.getWorkspace().folders;
      let s;
      try {
        s = this.instantiationService.createInstance(rz).text(n, r.map(u => u.uri), i);
      } catch {
        return;
      }
      this.searchOperation.start(500), this.ongoingOperations++;
      const {
        configurationModel: o
      } = await e.resolveModels();
      o.updateConfig(t);
      const a = this.searchModel.search(s);
      e.ongoingSearchOperation = a.asyncResults.finally(() => {
        this.ongoingOperations--, this.ongoingOperations === 0 && this.searchOperation.stop();
      });
      const c = await e.ongoingSearchOperation;
      await this.onSearchComplete(c, t, e);
    }
    async onSearchComplete(e, t, n) {
      const i = this.getInput();
      if (!i || i !== n || JSON.stringify(t) !== JSON.stringify(this.readConfigFromWidget())) return;
      i.ongoingSearchOperation = void 0;
      const r = this.searchConfig.sortOrder;
      r === "modified" && (await this.retrieveFileStats(this.searchModel.searchResult)), uhe.get(this.searchResultEditor)?.closeWidget(!1);
      const o = l => this.labelService.getUriLabel(l, {
          relative: !0
        }),
        a = s2m(this.searchModel.searchResult, t.filesToInclude, t.filesToExclude, t.contextLines, o, r, e?.limitHit),
        {
          resultsModel: c
        } = await i.resolveModels();
      if (this.updatingModelForSearch = !0, this.modelService.updateModel(c, a.text), this.updatingModelForSearch = !1, e && e.messages) for (const l of e.messages) this.addMessage(l);
      this.reLayout(), i.setDirty(!i.hasCapability(4)), i.setMatchRanges(a.matchRanges);
    }
    addMessage(e) {
      let t;
      this.messageBox.firstChild ? t = this.messageBox.firstChild : t = Ze(this.messageBox, ze(".message")), Ze(t, kNm(e, this.instantiationService, this.notificationService, this.openerService, this.commandService, this.messageDisposables, () => this.triggerSearch()));
    }
    async retrieveFileStats(e) {
      const t = e.matches().filter(n => !n.fileStat).map(n => n.resolveFileStat(this.fileService));
      await Promise.all(t);
    }
    layout(e) {
      this.dimension = e, this.reLayout();
    }
    getSelected() {
      const e = this.searchResultEditor.getSelection();
      return e ? this.searchResultEditor.getModel()?.getValueInRange(e) ?? "" : "";
    }
    reLayout() {
      this.dimension && (this.queryEditorWidget.setWidth(this.dimension.width - 28), this.searchResultEditor.layout({
        height: this.dimension.height - uee(this.queryEditorContainer),
        width: this.dimension.width
      }), this.inputPatternExcludes.setWidth(this.dimension.width - 28), this.inputPatternIncludes.setWidth(this.dimension.width - 28));
    }
    getInput() {
      return this.input;
    }
    setSearchConfig(e) {
      this.priorConfig = e, e.query !== void 0 && this.queryEditorWidget.setValue(e.query), e.isCaseSensitive !== void 0 && this.queryEditorWidget.searchInput?.setCaseSensitive(e.isCaseSensitive), e.isRegexp !== void 0 && this.queryEditorWidget.searchInput?.setRegex(e.isRegexp), e.matchWholeWord !== void 0 && this.queryEditorWidget.searchInput?.setWholeWords(e.matchWholeWord), e.contextLines !== void 0 && this.queryEditorWidget.setContextLines(e.contextLines), e.filesToExclude !== void 0 && this.inputPatternExcludes.setValue(e.filesToExclude), e.filesToInclude !== void 0 && this.inputPatternIncludes.setValue(e.filesToInclude), e.onlyOpenEditors !== void 0 && this.inputPatternIncludes.setOnlySearchInOpenEditors(e.onlyOpenEditors), e.useExcludeSettingsAndIgnoreFiles !== void 0 && this.inputPatternExcludes.setUseExcludesAndIgnoreFiles(e.useExcludeSettingsAndIgnoreFiles), e.showIncludesExcludes !== void 0 && this.toggleIncludesExcludes(e.showIncludesExcludes);
    }
    async setInput(e, t, n, i) {
      if (await super.setInput(e, t, n, i), i.isCancellationRequested) return;
      const {
        configurationModel: r,
        resultsModel: s
      } = await e.resolveModels();
      if (!i.isCancellationRequested && (this.searchResultEditor.setModel(s), this.pauseSearching = !0, this.toggleRunAgainMessage(!e.ongoingSearchOperation && s.getLineCount() === 1 && s.getValueLength() === 0 && r.config.query !== ""), this.setSearchConfig(r.config), this._register(r.onConfigDidUpdate(o => {
        o !== this.priorConfig && (this.pauseSearching = !0, this.setSearchConfig(o), this.pauseSearching = !1);
      })), this.restoreViewState(n), t?.preserveFocus || this.focus(), this.pauseSearching = !1, e.ongoingSearchOperation)) {
        const o = this.readConfigFromWidget();
        e.ongoingSearchOperation.then(a => {
          this.onSearchComplete(a, o, e);
        });
      }
    }
    toggleIncludesExcludes(e) {
      const t = "expanded";
      e ?? !this.includesExcludesContainer.classList.contains(t) ? (this.toggleQueryDetailsButton.setAttribute("aria-expanded", "true"), this.includesExcludesContainer.classList.add(t)) : (this.toggleQueryDetailsButton.setAttribute("aria-expanded", "false"), this.includesExcludesContainer.classList.remove(t)), this.showingIncludesExcludes = this.includesExcludesContainer.classList.contains(t), this.reLayout();
    }
    toEditorViewStateResource(e) {
      if (e.typeId === OMt) return e.modelUri;
    }
    computeEditorViewState(e) {
      const n = this.getControl().saveViewState();
      if (n && e.toString() === this.getInput()?.modelUri.toString()) return {
        ...n,
        focused: this.searchResultEditor.hasWidgetFocus() ? "editor" : "input"
      };
    }
    tracksEditorViewState(e) {
      return e.typeId === OMt;
    }
    restoreViewState(e) {
      const t = this.loadEditorViewState(this.getInput(), e);
      t && this.searchResultEditor.restoreViewState(t);
    }
    getAriaLabel() {
      return this.getInput()?.getName() ?? k(9644, null);
    }
  };
Hme.ID = rIa, Hme.SEARCH_EDITOR_VIEW_STATE_PREFERENCE_KEY = "searchEditorViewState", Hme = re([C(1, Gr), C(2, _n), C(3, yc), C(4, ei), C(5, pc), C(6, wt), C(7, Mv), C(8, Wn), C(9, zs), C(10, pi), C(11, _2), C(12, Fv), C(13, ys), C(14, hn), C(15, qt), C(16, Mi), C(17, Gn), C(18, _a)], Hme);
var zSk = Nt("searchEditor.textInputBorder", WCe, k(9645, null));
function KSk(e, t) {
  for (const n of e) if (Yn.isBefore(t, n.getStartPosition())) return n;
  return e[0];
}
function YSk(e, t) {
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n];
    if (Yn.isBefore(i.getStartPosition(), t)) return i;
  }
  return e[e.length - 1];
}
I(), hi(), Dv(), Sn(), nt(), xu(), ap(), di(), Op(), I(), Ct(), ga(), Ui(), Qt(), Gl(), ut(), jc(), nt(), Vn(), ap(), Nc(), Iz(), I(), Gl(), El(), nt(), rQ(), Ir(), Av(), Ct(), lc(), pT();
var vxr = class {
    constructor(e) {
      this.config = e, this._onConfigDidUpdate = new be(), this.onConfigDidUpdate = this._onConfigDidUpdate.event;
    }
    updateConfig(e) {
      this.config = e, this._onConfigDidUpdate.fire(e);
    }
  },
  XSk = class {
    constructor(e) {
      this.resource = e;
    }
    async resolve() {
      return al($Zn.models.get(this.resource)).resolve();
    }
  },
  ZSk = class {
    constructor() {
      this.models = new $c();
    }
    initializeModelFromExistingModel(e, t, n) {
      if (this.models.has(t)) throw Error("Unable to contruct model for resource that already exists");
      const i = e.get(gc),
        r = e.get(yc),
        s = e.get(wt),
        o = e.get(wH);
      let a;
      this.models.set(t, {
        resolve: () => (a || (a = (async () => {
          const c = await this.tryFetchModelFromBackupService(t, i, r, o, s);
          return c || Promise.resolve({
            resultsModel: r.getModel(t) ?? r.createModel("", i.createById(pit), t),
            configurationModel: new vxr(n)
          });
        })()), a)
      });
    }
    initializeModelFromRawData(e, t, n, i) {
      if (this.models.has(t)) throw Error("Unable to contruct model for resource that already exists");
      const r = e.get(gc),
        s = e.get(yc),
        o = e.get(wt),
        a = e.get(wH);
      let c;
      this.models.set(t, {
        resolve: () => (c || (c = (async () => {
          const l = await this.tryFetchModelFromBackupService(t, r, s, a, o);
          return l || Promise.resolve({
            resultsModel: s.createModel(i ?? "", r.createById(pit), t),
            configurationModel: new vxr(n)
          });
        })()), c)
      });
    }
    initializeModelFromExistingFile(e, t, n) {
      if (this.models.has(t)) throw Error("Unable to contruct model for resource that already exists");
      const i = e.get(gc),
        r = e.get(yc),
        s = e.get(wt),
        o = e.get(wH);
      let a;
      this.models.set(t, {
        resolve: async () => (a || (a = (async () => {
          const c = await this.tryFetchModelFromBackupService(t, i, r, o, s);
          if (c) return c;
          const {
            text: l,
            config: u
          } = await s.invokeFunction(o2m, n);
          return {
            resultsModel: r.createModel(l ?? "", i.createById(pit), t),
            configurationModel: new vxr(u)
          };
        })()), a)
      });
    }
    async tryFetchModelFromBackupService(e, t, n, i, r) {
      const s = await i.resolve({
        resource: e,
        typeId: TNm
      });
      let o = n.getModel(e);
      if (!o && s) {
        const a = await hCi(s.value);
        o = n.createModel(a, t.createById(pit), e);
      }
      if (o) {
        const a = o.getValue(),
          {
            text: c,
            config: l
          } = a2m(a);
        return n.destroyModel(e), {
          resultsModel: n.createModel(c ?? "", t.createById(pit), e),
          configurationModel: new vxr(l)
        };
      } else return;
    }
  },
  $Zn = new ZSk();
Tu(), Dg(), gL(), Sn(), Fo(), Bx(), we(), Si(), hh();
var HZn = ".code-search",
  QSk = Fi("search-editor-label-icon", Oe.search, k(9646, null)),
  iO = class extends p0 {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      if (super(), this.modelUri = e, this.backingUri = t, this.modelService = n, this.textFileService = i, this.fileDialogService = r, this.instantiationService = s, this.workingCopyService = o, this.telemetryService = a, this.pathService = c, this.dirty = !1, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this.oldDecorationsIDs = [], this.configChangeListenerDisposable = this._register(new on()), this.model = s.createInstance(XSk, e), this.modelUri.scheme !== iIa) throw Error("SearchEditorInput must be invoked with a SearchEditorScheme uri");
      this.memento = new b9(iO.ID, l), this._register(l.onWillSaveState(() => this.memento.saveMemento()));
      const u = this,
        h = new class {
          constructor() {
            this.typeId = TNm, this.resource = u.modelUri, this.capabilities = u.hasCapability(4) ? 2 : 0, this.onDidChangeDirty = u.onDidChangeDirty, this.onDidChangeContent = u.onDidChangeContent, this.onDidSave = u.onDidSave;
          }
          get name() {
            return u.getName();
          }
          isDirty() {
            return u.isDirty();
          }
          isModified() {
            return u.isDirty();
          }
          backup(p) {
            return u.backup(p);
          }
          save(p) {
            return u.save(0, p).then(g => !!g);
          }
          revert(p) {
            return u.revert(0, p);
          }
        }();
      this._register(this.workingCopyService.registerWorkingCopy(h));
    }
    get typeId() {
      return iO.ID;
    }
    get editorId() {
      return this.typeId;
    }
    getIcon() {
      return QSk;
    }
    get capabilities() {
      let e = 8;
      return this.backingUri || (e |= 4), e;
    }
    get resource() {
      return this.backingUri || this.modelUri;
    }
    async save(e, t) {
      if (!(await this.resolveModels()).resultsModel.isDisposed()) return this.backingUri ? (await this.textFileService.write(this.backingUri, await this.serializeForDisk(), t), this.setDirty(!1), this._onDidSave.fire({
        reason: t?.reason,
        source: t?.source
      }), this) : this.saveAs(e, t);
    }
    tryReadConfigSync() {
      return this._cachedConfigurationModel?.config;
    }
    async serializeForDisk() {
      const {
        configurationModel: e,
        resultsModel: t
      } = await this.resolveModels();
      return jSk(e.config) + `
` + t.getValue();
    }
    registerConfigChangeListeners(e) {
      this.configChangeListenerDisposable.clear(), this.isDisposed() || (this.configChangeListenerDisposable.value = e.onConfigDidUpdate(() => {
        this.lastLabel !== this.getName() && (this._onDidChangeLabel.fire(), this.lastLabel = this.getName()), this.memento.getMemento(1, 1).searchConfig = e.config;
      }));
    }
    async resolveModels() {
      return this.model.resolve().then(e => (this._cachedResultsModel = e.resultsModel, this._cachedConfigurationModel = e.configurationModel, this.lastLabel !== this.getName() && (this._onDidChangeLabel.fire(), this.lastLabel = this.getName()), this.registerConfigChangeListeners(e.configurationModel), e));
    }
    async saveAs(e, t) {
      const n = await this.fileDialogService.pickFileToSave(await this.suggestFileName(), t?.availableFileSystems);
      if (n) {
        const i = await this.serializeForDisk();
        if (await this.textFileService.create([{
          resource: n,
          value: i,
          options: {
            overwrite: !0
          }
        }])) {
          if (this.setDirty(!1), !xc(n, this.modelUri)) {
            const r = this.instantiationService.invokeFunction(MFe, {
              fileUri: n,
              from: "existingFile"
            });
            return r.setMatchRanges(this.getMatchRanges()), r;
          }
          return this;
        }
      }
    }
    getName(e = 12) {
      const t = i => i.length < e ? i : `${i.slice(0, e - 3)}...`;
      if (this.backingUri) {
        const i = Cd.getOriginalUri(this);
        return k(9647, null, du((i ?? this.backingUri).path, HZn));
      }
      const n = this._cachedConfigurationModel?.config?.query?.trim();
      return n ? k(9648, null, t(n)) : k(9649, null);
    }
    setDirty(e) {
      const t = this.dirty;
      this.dirty = e, t !== e && this._onDidChangeDirty.fire();
    }
    isDirty() {
      return this.dirty;
    }
    async rename(e, t) {
      if (o1(t) === HZn) return {
        editor: this.instantiationService.invokeFunction(MFe, {
          from: "existingFile",
          fileUri: t
        })
      };
    }
    dispose() {
      this.modelService.destroyModel(this.modelUri), super.dispose();
    }
    matches(e) {
      return super.matches(e) ? !0 : e instanceof iO ? !!(e.modelUri.fragment && e.modelUri.fragment === this.modelUri.fragment) || !!(e.backingUri && xc(e.backingUri, this.backingUri)) : !1;
    }
    getMatchRanges() {
      return (this._cachedResultsModel?.getAllDecorations() ?? []).filter(e => e.options.className === ENm).filter(({
        range: e
      }) => !(e.startColumn === 1 && e.endColumn === 1)).map(({
        range: e
      }) => e);
    }
    async setMatchRanges(e) {
      this.oldDecorationsIDs = (await this.resolveModels()).resultsModel.deltaDecorations(this.oldDecorationsIDs, e.map(t => ({
        range: t,
        options: {
          description: "search-editor-find-match",
          className: ENm,
          stickiness: 1
        }
      })));
    }
    async revert(e, t) {
      if (t?.soft) {
        this.setDirty(!1);
        return;
      }
      if (this.backingUri) {
        const {
            config: n,
            text: i
          } = await this.instantiationService.invokeFunction(o2m, this.backingUri),
          {
            resultsModel: r,
            configurationModel: s
          } = await this.resolveModels();
        r.setValue(i), s.updateConfig(n);
      } else (await this.resolveModels()).resultsModel.setValue("");
      super.revert(e, t), this.setDirty(!1);
    }
    async backup(e) {
      const t = await this.serializeForDisk();
      return e.isCancellationRequested ? {} : {
        content: Xts(Ai.fromString(t))
      };
    }
    async suggestFileName() {
      const t = ((await this.resolveModels()).configurationModel.config.query.replace(/[^\w \-_]+/g, "_") || "Search") + HZn;
      return Zr(await this.fileDialogService.defaultFilePath(this.pathService.defaultUriScheme), t);
    }
    toUntyped() {
      if (!this.hasCapability(4)) return {
        resource: this.resource,
        options: {
          override: iO.ID
        }
      };
    }
  };
iO.ID = OMt, iO = re([C(2, yc), C(3, tm), C(4, Uf), C(5, wt), C(6, VM), C(7, jh), C(8, ql), C(9, _n)], iO);
var MFe = (e, t) => {
  const n = e.get(_n),
    i = e.get(qt),
    r = e.get(wt),
    s = t.from === "model" ? t.modelUri : Ae.from({
      scheme: iIa,
      fragment: `${Math.random()}`
    });
  if (!$Zn.models.has(s)) if (t.from === "existingFile") r.invokeFunction(o => $Zn.initializeModelFromExistingFile(o, s, t.fileUri));else {
    const o = i.getValue("search").searchEditor,
      a = o.reusePriorSearchConfiguration,
      c = o.defaultNumberOfContextLines,
      l = a ? new b9(iO.ID, n).getMemento(1, 1).searchConfig : {},
      h = {
        ...r2m(),
        ...l,
        ...t.config
      };
    c != null && (h.contextLines = t?.config?.contextLines ?? c), t.from === "rawData" ? (t.resultsContents && (h.contextLines = 0), r.invokeFunction(p => $Zn.initializeModelFromRawData(p, s, h, t.resultsContents))) : r.invokeFunction(p => $Zn.initializeModelFromExistingModel(p, s, h));
  }
  return r.createInstance(iO, s, t.from === "existingFile" ? t.fileUri : t.from === "model" ? t.backupOf : void 0);
};
tj(), Gc(), $i(), L8();
var JSk = e => {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.toggleCaseSensitive();
  },
  ekk = e => {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.toggleWholeWords();
  },
  tkk = e => {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.toggleRegex();
  },
  nkk = e => {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.toggleContextLines();
  },
  u2m = (e, t) => {
    const n = e.get(hn);
    n.activeEditor instanceof iO && n.activeEditorPane.modifyContextLines(t);
  },
  ikk = e => {
    const t = e.get(hn);
    t.activeEditor instanceof iO && t.activeEditorPane.focusAllResults();
  };
async function rkk(e) {
  const t = e.get(Oc),
    n = e.get(wt),
    i = VA(t);
  i ? await n.invokeFunction(WZn, {
    filesToInclude: i.searchIncludePattern.getValue(),
    onlyOpenEditors: i.searchIncludePattern.onlySearchInOpenEditors(),
    filesToExclude: i.searchExcludePattern.getValue(),
    isRegexp: i.searchAndReplaceWidget.searchInput?.getRegex(),
    isCaseSensitive: i.searchAndReplaceWidget.searchInput?.getCaseSensitive(),
    matchWholeWord: i.searchAndReplaceWidget.searchInput?.getWholeWords(),
    useExcludeSettingsAndIgnoreFiles: i.searchExcludePattern.useExcludesAndIgnoreFiles(),
    showIncludesExcludes: !!(i.searchIncludePattern.getValue() || i.searchExcludePattern.getValue() || !i.searchExcludePattern.useExcludesAndIgnoreFiles())
  }) : await n.invokeFunction(WZn);
}