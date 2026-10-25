constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K) {
      super(e, M, x, h, f, u, l, O, w, F), this.fileService = t, this.editorService = n, this.codeEditorService = i, this.progressService = r, this.notificationService = s, this.dialogService = o, this.commandService = a, this.contextViewService = c, this.contextService = p, this.searchViewModelWorkbenchService = g, this.replaceService = v, this.textFileService = b, this.preferencesService = y, this.searchHistoryService = E, this.accessibilityService = A, this.storageService = D, this.searchService = L, this.notebookService = H, this.logService = B, this.accessibilitySignalService = G, this.composerService = j, this.workspaceContextService = q, this.aiService = z, this.textModelService = Y, this.cppService = Z, this.experimentService = X, this.repositoryService = K, this.isDisposed = !1, this.lastFocusState = "input", this.messageDisposables = new We(), this.currentSearchQ = Promise.resolve(), this.pauseSearching = !1, this._visibleMatches = 0, this._onSearchResultChangedDisposable = this._register(new on()), this.renderBodyListeners = this._register(new We()), this.container = ze(".search-view"), this.viewletVisible = vc.SearchViewVisibleKey.bindTo(this.contextKeyService), this.firstMatchFocused = vc.FirstMatchFocusKey.bindTo(this.contextKeyService), this.fileMatchOrMatchFocused = vc.FileMatchOrMatchFocusKey.bindTo(this.contextKeyService), this.fileMatchOrFolderMatchFocus = vc.FileMatchOrFolderMatchFocusKey.bindTo(this.contextKeyService), this.fileMatchOrFolderMatchWithResourceFocus = vc.FileMatchOrFolderMatchWithResourceFocusKey.bindTo(this.contextKeyService), this.fileMatchFocused = vc.FileFocusKey.bindTo(this.contextKeyService), this.folderMatchFocused = vc.FolderFocusKey.bindTo(this.contextKeyService), this.folderMatchWithResourceFocused = vc.ResourceFolderFocusKey.bindTo(this.contextKeyService), this.searchResultHeaderFocused = vc.SearchResultHeaderFocused.bindTo(this.contextKeyService), this.hasSearchResultsKey = vc.HasSearchResults.bindTo(this.contextKeyService), this.matchFocused = vc.MatchFocusKey.bindTo(this.contextKeyService), this.searchStateKey = E9n.bindTo(this.contextKeyService), this.hasSearchPatternKey = vc.ViewHasSearchPatternKey.bindTo(this.contextKeyService), this.hasReplacePatternKey = vc.ViewHasReplacePatternKey.bindTo(this.contextKeyService), this.hasFilePatternKey = vc.ViewHasFilePatternKey.bindTo(this.contextKeyService), this.hasSomeCollapsibleResultKey = vc.ViewHasSomeCollapsibleKey.bindTo(this.contextKeyService), this.treeViewKey = vc.InTreeViewKey.bindTo(this.contextKeyService), this.refreshTreeController = this._register(this.instantiationService.createInstance(aIa, this, () => this.searchConfig)), this.contextKeyService = this._register(this.contextKeyService.createScoped(this.container)), vc.SearchViewFocusedKey.bindTo(this.contextKeyService).set(!0), this.inputBoxFocused = vc.InputBoxFocusedKey.bindTo(this.contextKeyService), this.inputPatternIncludesFocused = vc.PatternIncludesFocusedKey.bindTo(this.contextKeyService), this.inputPatternExclusionsFocused = vc.PatternExcludesFocusedKey.bindTo(this.contextKeyService), this.isEditableItem = vc.IsEditableItemKey.bindTo(this.contextKeyService), this.instantiationService = this._register(this.instantiationService.createChild(new wy([Tn, this.contextKeyService]))), this._register(this.configurationService.onDidChangeConfiguration(async Q => {
        Q.affectsConfiguration("search.sortOrder") && (this.searchConfig.sortOrder === "modified" && this.removeFileStats(), await this.refreshTreeController.queue());
      })), this.viewModel = this.searchViewModelWorkbenchService.searchModel, this.queryBuilder = this.instantiationService.createInstance(rz), this.memento = new b9(this.id, D), this.viewletState = this.memento.getMemento(1, 1), this.viewletState["query.queryDetailsExpanded"] = this.viewletState["query.queryDetailsExpanded"] ?? !0, this._register(this.fileService.onDidFilesChange(Q => this.onFilesChanged(Q))), this._register(this.textFileService.untitled.onWillDispose(Q => this.onUntitledDidDispose(Q.resource))), this._register(this.contextService.onDidChangeWorkbenchState(() => this.onDidChangeWorkbenchState())), this._register(this.searchHistoryService.onDidClearHistory(() => this.clearHistory())), this._register(this.configurationService.onDidChangeConfiguration(Q => this.onConfigurationUpdated(Q))), this.delayedRefresh = this._register(new bg(250)), this.addToSearchHistoryDelayer = this._register(new bg(2e3)), this.toggleCollapseStateDelayer = this._register(new bg(100)), this.triggerQueryDelayer = this._register(new bg(0)), this.treeAccessibilityProvider = this.instantiationService.createInstance(nIa, this), this.isTreeLayoutViewVisible = this.viewletState["view.treeLayout"] ?? this.searchConfig.defaultViewMode === "tree", this._refreshResultsScheduler = this._register(new sc(this._updateResults.bind(this), 80)), this._register(this.storageService.onWillSaveState(() => {
        this._saveSearchHistoryService();
      })), this._register(this.storageService.onDidChangeValue(1, lie.SEARCH_HISTORY_KEY, this._store)(() => {
        const Q = this.searchHistoryService.load();
        Q.include && this.inputPatternIncludes.prependHistory(Q.include), Q.exclude && this.inputPatternExcludes.prependHistory(Q.exclude), Q.search && this.searchWidget.prependSearchHistory(Q.search), Q.replace && this.searchWidget.prependReplaceHistory(Q.replace);
      })), this.changedWhileHidden = this.hasSearchResults();
    }
    async queueRefreshTree() {
      return this.refreshTreeController.queue();
    }
    get isTreeLayoutViewVisible() {
      return this.treeViewKey.get() ?? !1;
    }
    set isTreeLayoutViewVisible(e) {
      this.treeViewKey.set(e);
    }
    async setTreeView(e) {
      if (e !== this.isTreeLayoutViewVisible) return this.isTreeLayoutViewVisible = e, this.updateIndentStyles(this.themeService.getFileIconTheme()), this.refreshTreeController.queue();
    }
    get state() {
      return this.searchStateKey.get() ?? eye.Idle;
    }
    set state(e) {
      this.searchStateKey.set(e);
    }
    getContainer() {
      return this.container;
    }
    get searchResult() {
      return this.viewModel && this.viewModel.searchResult;
    }
    get model() {
      return this.viewModel;
    }
    onDidChangeWorkbenchState() {
      this.contextService.getWorkbenchState() !== 1 && this.searchWithoutFolderMessageElement && xp(this.searchWithoutFolderMessageElement);
    }
    refreshInputs() {
      this.pauseSearching = !0, this.searchWidget.setValue(this.viewModel.searchResult.query?.contentPattern.pattern ?? ""), this.searchWidget.setReplaceAllActionState(!1), this.searchWidget.toggleReplace(!0), this.inputPatternIncludes.setOnlySearchInOpenEditors(this.viewModel.searchResult.query?.onlyOpenEditors || !1), this.inputPatternExcludes.setUseExcludesAndIgnoreFiles(!this.viewModel.searchResult.query?.userDisabledExcludesAndIgnoreFiles || !0), this.searchIncludePattern.setValue(""), this.searchExcludePattern.setValue(""), this.pauseSearching = !1;
    }
    async replaceSearchModel(e, t) {
      let n;
      this.progressService.withProgress({
        location: this.getProgressLocation(),
        delay: 0
      }, r => new Promise(s => n = s));
      const i = setTimeout(() => {
        this.state = eye.SlowSearch;
      }, 2e3);
      this._refreshResultsScheduler.schedule(), e.location = Ern.PANEL, e.replaceActive = this.viewModel.isReplaceActive(), e.replaceString = this.searchWidget.getReplaceValue(), this._onSearchResultChangedDisposable.clear(), this._onSearchResultChangedDisposable.value = e.onSearchResultChanged(async r => this.onSearchResultsChanged(r)), this.searchViewModelWorkbenchService.searchModel = e, this.viewModel = e, this.tree.setInput(this.viewModel.searchResult), await this.onSearchResultsChanged(), this.refreshInputs(), t.then(r => (clearTimeout(i), this.onSearchComplete(n, void 0, void 0, void 0, r)), r => (clearTimeout(i), this.onSearchError(r, n, void 0, void 0))), await this.expandIfSingularResult();
    }
    renderBody(e) {
      super.renderBody(e), this.renderBodyListeners.clear(), this.container = Ze(e, ze(".search-view")), this.searchWidgetsContainerElement = Ze(this.container, Pj(".search-widgets-container")), this.createSearchWidget(this.searchWidgetsContainerElement);
      const t = this.searchHistoryService.load(),
        n = this.viewletState["query.filePatterns"] || "",
        i = this.viewletState["query.folderExclusions"] || "",
        r = t.exclude || [],
        s = this.viewletState["query.folderIncludes"] || "",
        o = t.include || [],
        a = this.viewletState["query.onlyOpenEditors"] || !1,
        c = this.viewletState["query.queryDetailsExpanded"] || "",
        l = typeof this.viewletState["query.useExcludesAndIgnoreFiles"] == "boolean" ? this.viewletState["query.useExcludesAndIgnoreFiles"] : !0;
      this.queryDetails = Ze(this.searchWidgetsContainerElement, Pj(".query-details"));
      const u = k(9475, null);
      this.toggleQueryDetailsButton = Ze(this.queryDetails, Pj(".more" + Ft.asCSSSelector(uxr), {
        tabindex: 0,
        role: "button",
        "aria-label": u
      })), this._register(this.hoverService.setupManagedHover(dh("element"), this.toggleQueryDetailsButton, u)), this.renderBodyListeners.add(Yt(this.toggleQueryDetailsButton, On.CLICK, w => {
        Xc.stop(w), this.toggleQueryDetails(!this.accessibilityService.isScreenReaderOptimized());
      })), this.renderBodyListeners.add(Yt(this.toggleQueryDetailsButton, On.KEY_UP, w => {
        const E = new Cu(w);
        (E.equals(ve.Enter) || E.equals(ve.Space)) && (Xc.stop(w), this.toggleQueryDetails(!1));
      })), this.renderBodyListeners.add(Yt(this.toggleQueryDetailsButton, On.KEY_DOWN, w => {
        new Cu(w).equals(Me.Shift | ve.Tab) && (this.searchWidget.isReplaceActive() ? this.searchWidget.focusReplaceAllAction() : this.searchWidget.isReplaceShown() ? this.searchWidget.replaceInput?.focusOnPreserve() : this.searchWidget.focusRegexAction(), Xc.stop(w));
      }));
      const h = Ze(this.queryDetails, Pj(".file-types.includes")),
        p = k(9476, null);
      Ze(h, Pj("h4", void 0, p)), this.inputPatternIncludes = this._register(this.instantiationService.createInstance(dxr, h, this.contextViewService, {
        ariaLabel: p,
        placeholder: k(9477, null),
        showPlaceholderOnFocus: !0,
        history: o,
        inputBoxStyles: uN
      })), this.inputPatternIncludes.setValue(s), this.inputPatternIncludes.setOnlySearchInOpenEditors(a), this._register(this.inputPatternIncludes.onCancel(() => this.cancelSearch(!1))), this._register(this.inputPatternIncludes.onChangeSearchInEditorsBox(() => this.triggerQueryChange())), this.trackInputBox(this.inputPatternIncludes.inputFocusTracker, this.inputPatternIncludesFocused);
      const g = Ze(this.queryDetails, Pj(".file-types.excludes")),
        f = k(9478, null);
      Ze(g, Pj("h4", void 0, f)), this.inputPatternExcludes = this._register(this.instantiationService.createInstance(hxr, g, this.contextViewService, {
        ariaLabel: f,
        placeholder: k(9479, null),
        showPlaceholderOnFocus: !0,
        history: r,
        inputBoxStyles: uN
      })), this.inputPatternExcludes.setValue(i), this.inputPatternExcludes.setUseExcludesAndIgnoreFiles(l), this._register(this.inputPatternExcludes.onCancel(() => this.cancelSearch(!1))), this._register(this.inputPatternExcludes.onChangeIgnoreBox(() => this.triggerQueryChange())), this.trackInputBox(this.inputPatternExcludes.inputFocusTracker, this.inputPatternExclusionsFocused);
      const v = () => this.hasFilePatternKey.set(this.inputPatternIncludes.getValue().length > 0 || this.inputPatternExcludes.getValue().length > 0);
      v();
      const b = w => {
        this.triggerQueryChange({
          triggeredOnType: w,
          delay: this.searchConfig.searchOnTypeDebouncePeriod
        }), w && v();
      };
      this._register(this.inputPatternIncludes.onSubmit(b)), this._register(this.inputPatternExcludes.onSubmit(b)), this.messagesElement = Ze(this.container, Pj(".messages.text-search-provider-messages")), this.messagesElement.style.zIndex = "1";
      const y = () => {
        this.messagesElement.style.backgroundColor = this.themeService.getColorTheme().getColor(cj)?.toString() ?? "";
      };
      y(), this.renderBodyListeners.add(this.themeService.onDidColorThemeChange(() => {
        y();
      })), this.contextService.getWorkbenchState() === 1 && this.showSearchWithoutFolderMessage(), this.createSearchResultsView(this.container), (n !== "" || i !== "" || s !== "" || c !== "" || !l) && this.toggleQueryDetails(!0, !0, !0), this._onSearchResultChangedDisposable.value = this.viewModel.onSearchResultChanged(async w => await this.onSearchResultsChanged(w)), this.renderBodyListeners.add(this.onDidChangeBodyVisibility(w => this.onVisibilityChanged(w))), this.updateIndentStyles(this.themeService.getFileIconTheme()), this.renderBodyListeners.add(this.themeService.onDidFileIconThemeChange(this.updateIndentStyles, this));
    }
    updateIndentStyles(e) {
      this.resultsElement.classList.toggle("hide-arrows", this.isTreeLayoutViewVisible && e.hidesExplorerArrows);
    }
    async onVisibilityChanged(e) {
      this.viewletVisible.set(e), e ? this.changedWhileHidden && (await this.refreshAndUpdateCount(), this.changedWhileHidden = !1) : this.lastFocusState = "input", this.viewModel?.searchResult.toggleHighlights(e);
    }
    get searchAndReplaceWidget() {
      return this.searchWidget;
    }
    get searchIncludePattern() {
      return this.inputPatternIncludes;
    }
    get searchExcludePattern() {
      return this.inputPatternExcludes;
    }
    createSearchWidget(e) {
      const t = this.viewletState["query.contentPattern"] || "",
        n = this.viewletState["query.replaceText"] || "",
        i = this.viewletState["query.regex"] === !0,
        r = this.viewletState["query.wholeWords"] === !0,
        s = this.viewletState["query.caseSensitive"] === !0,
        o = this.searchHistoryService.load(),
        a = o.search || this.viewletState["query.searchHistory"] || [],
        c = o.replace || this.viewletState["query.replaceHistory"] || [],
        l = typeof this.viewletState["view.showReplace"] == "boolean" ? this.viewletState["view.showReplace"] : !0,
        u = this.viewletState["query.preserveCase"] === !0,
        h = this.viewletState["query.isInNotebookMarkdownInput"] ?? !0,
        p = this.viewletState["query.isInNotebookMarkdownPreview"] ?? !0,
        g = this.viewletState["query.isInNotebookCellInput"] ?? !0,
        f = this.viewletState["query.isInNotebookCellOutput"] ?? !0;
      if (this.searchWidget = this._register(this.instantiationService.createInstance(tke, e, {
        value: t,
        replaceValue: n,
        isRegex: i,
        isCaseSensitive: s,
        isWholeWords: r,
        searchHistory: a,
        replaceHistory: c,
        preserveCase: u,
        inputBoxStyles: uN,
        toggleStyles: C$,
        notebookOptions: {
          isInNotebookMarkdownInput: h,
          isInNotebookMarkdownPreview: p,
          isInNotebookCellInput: g,
          isInNotebookCellOutput: f
        }
      })), !this.searchWidget.searchInput || !this.searchWidget.replaceInput) {
        this.logService.warn(`Cannot fully create search widget. Search or replace input undefined. SearchInput: ${this.searchWidget.searchInput}, ReplaceInput: ${this.searchWidget.replaceInput}`);
        return;
      }
      l && this.searchWidget.toggleReplace(!0), this._register(this.searchWidget.onSearchSubmit(y => this.triggerQueryChange(y))), this._register(this.searchWidget.onSearchCancel(({
        focus: y
      }) => this.cancelSearch(y))), this._register(this.searchWidget.searchInput.onDidOptionChange(() => {
        this.triggerQueryChange();
      })), this._register(this.searchWidget.getNotebookFilters().onDidChange(() => this.triggerQueryChange()));
      const v = () => this.hasSearchPatternKey.set(this.searchWidget.searchInput ? this.searchWidget.searchInput.getValue().length > 0 : !1);
      v(), this._register(this.searchWidget.searchInput.onDidChange(() => v()));
      const b = () => this.hasReplacePatternKey.set(this.searchWidget.getReplaceValue().length > 0);
      b(), this._register(this.searchWidget.replaceInput.inputBox.onDidChange(() => b())), this._register(this.searchWidget.onDidHeightChange(() => this.reLayout())), this._register(this.searchWidget.onReplaceToggled(() => this.reLayout())), this._register(this.searchWidget.onReplaceStateChange(async y => {
        this.viewModel.replaceActive = y, await this.refreshTreeController.queue();
      })), this._register(this.searchWidget.onPreserveCaseChange(async y => {
        this.viewModel.preserveCase = y, await this.refreshTreeController.queue();
      })), this._register(this.searchWidget.onReplaceValueChanged(() => {
        this.viewModel.replaceString = this.searchWidget.getReplaceValue(), this.delayedRefresh.trigger(async () => this.refreshTreeController.queue());
      })), this._register(this.searchWidget.onBlur(() => {
        this.toggleQueryDetailsButton.focus();
      })), this._register(this.searchWidget.onReplaceAll(() => this.replaceAll())), this.trackInputBox(this.searchWidget.searchInputFocusTracker), this.trackInputBox(this.searchWidget.replaceInputFocusTracker);
    }
    async onConfigurationUpdated(e) {
      if (e && (e.affectsConfiguration("search.decorations.colors") || e.affectsConfiguration("search.decorations.badges"))) return this.refreshTreeController.queue();
    }
    trackInputBox(e, t) {
      e && (this._register(e.onDidFocus(() => {
        this.lastFocusState = "input", this.inputBoxFocused.set(!0), t?.set(!0);
      })), this._register(e.onDidBlur(() => {
        this.inputBoxFocused.set(this.searchWidget.searchInputHasFocus() || this.searchWidget.replaceInputHasFocus() || this.inputPatternIncludes.inputHasFocus() || this.inputPatternExcludes.inputHasFocus()), t?.set(!1);
      })));
    }
    async onSearchResultsChanged(e) {
      if (this.isVisible()) return this.refreshAndUpdateCount(e);
      this.changedWhileHidden = !0;
    }
    async refreshAndUpdateCount(e) {
      return this.searchWidget.setReplaceAllActionState(!this.viewModel.searchResult.isEmpty()), this.updateSearchResultCount(this.viewModel.searchResult.query.userDisabledExcludesAndIgnoreFiles, this.viewModel.searchResult.query?.onlyOpenEditors, e?.clearingAll, this.viewModel.searchResult.query?.useIndex), this.refreshTreeController.queue(e);
    }
    originalShouldCollapse(e) {
      const t = this.searchConfig.collapseResults;
      return t === "alwaysCollapse" || !rC(e) && e.count() > 10 && t !== "alwaysExpand" ? HU.PreserveOrCollapsed : HU.PreserveOrExpanded;
    }
    shouldCollapseAccordingToConfig(e) {
      return this.originalShouldCollapse(e) === HU.PreserveOrCollapsed;
    }
    replaceAll() {
      if (this.viewModel.searchResult.count() === 0) return;
      const e = this.viewModel.searchResult.count(),
        t = this.viewModel.searchResult.fileCount(),
        n = this.searchWidget.getReplaceValue() || "",
        i = this.buildAfterReplaceAllMessage(e, t, n);
      let r, s;
      this.progressService.withProgress({
        location: this.getProgressLocation(),
        delay: 100,
        total: e
      }, a => (s = a, new Promise(c => r = c)));
      const o = {
        title: k(9480, null),
        message: this.buildReplaceAllConfirmationMessage(e, t, n),
        primaryButton: k(9481, null)
      };
      this.dialogService.confirm(o).then(a => {
        a.confirmed ? (this.searchWidget.setReplaceAllActionState(!1), this.viewModel.searchResult.replaceAll(s).then(() => {
          r();
          const c = this.clearMessage();
          Ze(c, i), this.reLayout();
        }, c => {
          r(), Ia(c), this.notificationService.error(c);
        })) : r();
      });
    }
    buildAfterReplaceAllMessage(e, t, n) {
      return e === 1 ? t === 1 ? n ? k(9482, null, e, t, n) : k(9483, null, e, t) : n ? k(9484, null, e, t, n) : k(9485, null, e, t) : t === 1 ? n ? k(9486, null, e, t, n) : k(9487, null, e, t) : n ? k(9488, null, e, t, n) : k(9489, null, e, t);
    }
    buildReplaceAllConfirmationMessage(e, t, n) {
      return e === 1 ? t === 1 ? n ? k(9490, null, e, t, n) : k(9491, null, e, t) : n ? k(9492, null, e, t, n) : k(9493, null, e, t) : t === 1 ? n ? k(9494, null, e, t, n) : k(9495, null, e, t) : n ? k(9496, null, e, t, n) : k(9497, null, e, t);
    }
    clearMessage() {
      this.searchWithoutFolderMessageElement = void 0, this.renderedMessageKey = void 0;
      const e = this.messagesElement.style.display === "none";
      Hd(this.messagesElement), Jg(this.messagesElement), this.messageDisposables.clear();
      const t = Ze(this.messagesElement, Pj(".message"));
      return e && this.reLayout(), t;
    }
    createSearchResultsView(e) {
      this.resultsElement = Ze(e, Pj(".results.show-file-icons.file-icon-themable-tree"));
      const t = this.instantiationService.createInstance(CNm),
        n = {
          getId(r) {
            return r.id();
          }
        };
      this.searchDataSource = this.instantiationService.createInstance(oIa, this), this.treeLabels = this._register(this.instantiationService.createInstance(CH, {
        onDidChangeVisibility: this.onDidChangeBodyVisibility
      })), this.tree = this._register(this.instantiationService.createInstance(_vt, "SearchView", this.resultsElement, t, {
        isIncompressible: r => !(QM(r) && !$me(r.parent()) && !xrn(r.parent()) && !AZn(r.parent()))
      }, [this._register(this.instantiationService.createInstance(Mrn, this, this.treeLabels)), this._register(this.instantiationService.createInstance(Drn, this, this.treeLabels)), this._register(this.instantiationService.createInstance(Rrn, this.treeLabels)), this._register(this.instantiationService.createInstance(Prn, this))], this.searchDataSource, {
        identityProvider: n,
        accessibilityProvider: this.treeAccessibilityProvider,
        dnd: this.instantiationService.createInstance($Hn, r => uI(r) ? r.resource : rC(r) ? q3(r.parent().resource, r.range()) : null),
        multipleSelectionSupport: !0,
        selectionNavigation: !0,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles,
        paddingBottom: CNm.ITEM_HEIGHT,
        collapseByDefault: r => QM(r) && r.matches().length === 1 && QM(r.matches()[0]) ? !1 : this.shouldCollapseAccordingToConfig(r)
      })), vc.SearchResultListFocusedKey.bindTo(this.tree.contextKeyService), this.tree.setInput(this.viewModel.searchResult), this._register(this.tree.onContextMenu(r => this.onContextMenu(r)));
      const i = () => this.toggleCollapseStateDelayer.trigger(() => this.hasSomeCollapsibleResultKey.set(this.hasSomeCollapsible()));
      i(), this._register(this.tree.onDidChangeCollapseState(() => i())), this._register(this.tree.onDidChangeModel(() => i())), this._register(It.debounce(this.tree.onDidOpen, (r, s) => s, UNm, !0)(r => {
        if (rC(r.element)) {
          const s = r.element;
          this.currentSelectedFileMatch?.setSelectedMatch(null), this.currentSelectedFileMatch = s.parent(), this.currentSelectedFileMatch.setSelectedMatch(s), this.onFocus(s, r.editorOptions.preserveFocus, r.sideBySide, r.editorOptions.pinned);
        }
      })), this._register(It.debounce(this.tree.onDidChangeFocus, (r, s) => s, UNm, !0)(() => {
        const r = this.tree.getSelection(),
          s = this.tree.getFocus()[0];
        r.length > 1 && rC(s) && this.onFocus(s, !0);
      })), this._register(It.any(this.tree.onDidFocus, this.tree.onDidChangeFocus)(() => {
        const r = this.tree.getFocus()[0];
        if (this.tree.isDOMFocused()) {
          const o = this.tree.getFirstElementChild(this.tree.getInput());
          this.firstMatchFocused.set(o === r), this.fileMatchOrMatchFocused.set(!!r), this.fileMatchFocused.set(uI(r)), this.folderMatchFocused.set(QM(r)), this.matchFocused.set(rC(r)), this.fileMatchOrFolderMatchFocus.set(uI(r) || QM(r)), this.fileMatchOrFolderMatchWithResourceFocus.set(uI(r) || Irn(r)), this.folderMatchWithResourceFocused.set(Irn(r)), this.searchResultHeaderFocused.set(Pyk(r)), this.lastFocusState = "tree";
        }
        let s = !1;
        rC(r) ? s = !r.isReadonly : (uI(r) || QM(r)) && (s = !r.hasOnlyReadOnlyMatches()), this.isEditableItem.set(s);
      })), this._register(this.tree.onDidBlur(() => {
        this.firstMatchFocused.reset(), this.fileMatchOrMatchFocused.reset(), this.fileMatchFocused.reset(), this.folderMatchFocused.reset(), this.matchFocused.reset(), this.fileMatchOrFolderMatchFocus.reset(), this.fileMatchOrFolderMatchWithResourceFocus.reset(), this.folderMatchWithResourceFocused.reset(), this.searchResultHeaderFocused.reset(), this.isEditableItem.reset();
      })), this._register(this.tree.onKeyDown(async r => {
        new Cu(r).keyCode === ve.Tab && this.contextKeyService.getContextKeyValue("cpp.shouldAcceptTab") === !0 && (r.preventDefault(), r.stopPropagation(), r.stopImmediatePropagation(), await this.cppService.handleTabAction("searchView"));
      }));
    }
    onContextMenu(e) {
      e.browserEvent.preventDefault(), e.browserEvent.stopPropagation();
      const t = this.tree.getSelection();
      let n, i;
      t && t.length > 0 ? (n = e.element, i = t) : i = e.element, this.contextMenuService.showContextMenu({
        menuId: Le.SearchContext,
        menuActionOptions: {
          shouldForwardArgs: !0,
          arg: n
        },
        contextKeyService: this.contextKeyService,
        getAnchor: () => e.anchor,
        getActionsContext: () => i
      });
    }
    hasSomeCollapsible() {
      const e = this.getControl(),
        t = e.navigate();
      let n = t.first();
      do if (n && !e.isCollapsed(n)) return !0; while (n = t.next());
      return !1;
    }
    async selectNextMatch() {
      if (!this.hasSearchResults()) return;
      const [e] = this.tree.getSelection();
      e && !rC(e) && this.tree.isCollapsed(e) && (await this.tree.expand(e));
      const t = this.tree.navigate(e);
      let n = t.next();
      for (n || (n = t.first()); n && !rC(n);) this.tree.isCollapsed(n) && (await this.tree.expand(n)), n = t.next();
      if (n) {
        n === e && this.tree.setFocus([]);
        const i = Rve(void 0, !1, !1);
        this.tree.setFocus([n], i), this.tree.setSelection([n], i), this.tree.reveal(n);
        const r = this.treeAccessibilityProvider.getAriaLabel(n);
        r && _x(r);
      }
    }
    async selectPreviousMatch() {
      if (!this.hasSearchResults()) return;
      const [e] = this.tree.getSelection();
      let t = this.tree.navigate(e),
        n = t.previous();
      for (; !n || !rC(n) && !this.tree.isCollapsed(n);) {
        const i = n ? t.previous() : t.last();
        if (!n && !i) return;
        n = i;
      }
      for (; n && !rC(n);) {
        const i = t.next();
        if (!i) break;
        await this.tree.expand(n), t = this.tree.navigate(i), n = i ? t.previous() : t.last();
      }
      if (n) {
        n === e && this.tree.setFocus([]);
        const i = Rve(void 0, !1, !1);
        this.tree.setFocus([n], i), this.tree.setSelection([n], i), this.tree.reveal(n);
        const r = this.treeAccessibilityProvider.getAriaLabel(n);
        r && _x(r);
      }
    }
    moveFocusToResults() {
      this.tree.domFocus();
    }
    focus() {
      if (super.focus(), this.lastFocusState === "input" || !this.hasSearchResults()) {
        const e = this.searchConfig.seedOnFocus ? this.updateTextFromSelection({
          allowSearchOnType: !1
        }) : !1;
        this.searchWidget.focus(void 0, void 0, e);
      } else this.tree.domFocus();
    }
    updateTextFromFindWidgetOrSelection({
      allowUnselectedWord: e = !0,
      allowSearchOnType: t = !0
    }, n) {
      let i = n ?? this.editorService.activeTextEditorControl;
      if (Wp(i) && !i?.hasTextFocus()) {
        const r = sB.get(i);
        if (r && r.isFindInputFocused()) return this.updateTextFromFindWidget(r, {
          allowSearchOnType: t
        });
        i = this.codeEditorService.listCodeEditors().find(o => o instanceof M6 && o.getParentEditor() === i && o.hasTextFocus()) ?? i;
      }
      return this.updateTextFromSelection({
        allowUnselectedWord: e,
        allowSearchOnType: t
      }, i);
    }
    updateTextFromFindWidget(e, {
      allowSearchOnType: t = !0
    }) {
      if (!this.searchConfig.seedWithNearestWord && (ua().getSelection()?.toString() ?? "") === "") return !1;
      const n = e.getState().searchString;
      return n === "" ? !1 : (this.searchWidget.searchInput?.setCaseSensitive(e.getState().matchCase), this.searchWidget.searchInput?.setWholeWords(e.getState().wholeWord), this.searchWidget.searchInput?.setRegex(e.getState().isRegex), this.updateText(n, t), !0);
    }
    updateTextFromSelection({
      allowUnselectedWord: e = !0,
      allowSearchOnType: t = !0
    }, n) {
      const i = this.configurationService.getValue("editor").find.seedSearchStringFromSelection;
      if (!i || i === "never") return !1;
      let r = this.getSearchTextFromEditor(e, n);
      return r === null ? !1 : (this.searchWidget.searchInput?.getRegex() && (r = KC(r)), this.updateText(r, t), !0);
    }
    updateText(e, t = !0) {
      t && !this.viewModel.searchResult.isDirty ? this.searchWidget.setValue(e) : (this.pauseSearching = !0, this.searchWidget.setValue(e), this.pauseSearching = !1);
    }
    focusNextInputBox() {
      if (this.searchWidget.searchInputHasFocus()) {
        this.searchWidget.isReplaceShown() ? this.searchWidget.focus(!0, !0) : this.moveFocusFromSearchOrReplace();
        return;
      }
      if (this.searchWidget.replaceInputHasFocus()) {
        this.moveFocusFromSearchOrReplace();
        return;
      }
      if (this.inputPatternIncludes.inputHasFocus()) {
        this.inputPatternExcludes.focus(), this.inputPatternExcludes.select();
        return;
      }
      if (this.inputPatternExcludes.inputHasFocus()) {
        this.selectTreeIfNotSelected();
        return;
      }
    }
    moveFocusFromSearchOrReplace() {
      this.showsFileTypes() ? this.toggleQueryDetails(!0, this.showsFileTypes()) : this.selectTreeIfNotSelected();
    }
    focusPreviousInputBox() {
      if (!this.searchWidget.searchInputHasFocus()) {
        if (this.searchWidget.replaceInputHasFocus()) {
          this.searchWidget.focus(!0);
          return;
        }
        if (this.inputPatternIncludes.inputHasFocus()) {
          this.searchWidget.focus(!0, !0);
          return;
        }
        if (this.inputPatternExcludes.inputHasFocus()) {
          this.inputPatternIncludes.focus(), this.inputPatternIncludes.select();
          return;
        }
        if (this.tree.isDOMFocused()) {
          this.moveFocusFromResults();
          return;
        }
      }
    }
    moveFocusFromResults() {
      this.showsFileTypes() ? this.toggleQueryDetails(!0, !0, !1, !0) : this.searchWidget.focus(!0, !0);
    }
    reLayout() {
      if (this.isDisposed || !this.size) return;
      const e = this.searchConfig.actionsPosition;
      this.getContainer().classList.toggle(LZn.ACTIONS_RIGHT_CLASS_NAME, e === "right"), this.searchWidget.setWidth(this.size.width - 28), this.inputPatternExcludes.setWidth(this.size.width - 28), this.inputPatternIncludes.setWidth(this.size.width - 28);
      const t = uee(this.searchWidgetsContainerElement),
        n = uee(this.messagesElement);
      this.tree.layout(this.size.height - t - n, this.size.width - 28);
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this.size = new Pc(t, e), this.reLayout();
    }
    getControl() {
      return this.tree;
    }
    allSearchFieldsClear() {
      return this.searchWidget.getReplaceValue() === "" && (!this.searchWidget.searchInput || this.searchWidget.searchInput.getValue() === "");
    }
    allFilePatternFieldsClear() {
      return this.searchExcludePattern.getValue() === "" && this.searchIncludePattern.getValue() === "";
    }
    hasSearchResults() {
      return !this.viewModel.searchResult.isEmpty();
    }
    clearSearchResults(e = !0) {
      this.viewModel.searchResult.clear(), this.showEmptyStage(!0), this.contextService.getWorkbenchState() === 1 && this.showSearchWithoutFolderMessage(), e && (this.allSearchFieldsClear() && this.clearFilePatternFields(), this.searchWidget.clear()), this.viewModel.cancelSearch(), this.tree.ariaLabel = k(9498, null), this.accessibilitySignalService.playSignal(Of.clear), this.reLayout();
    }
    clearFilePatternFields() {
      this.searchExcludePattern.clear(), this.searchIncludePattern.clear();
    }
    cancelSearch(e = !0) {
      return this.viewModel.cancelSearch() ? (e && this.searchWidget.focus(), !0) : !1;
    }
    selectTreeIfNotSelected() {
      if (this.tree.getNode(void 0) && (this.tree.domFocus(), this.tree.getSelection().length === 0)) {
        const t = Rve();
        this.tree.focusNext(void 0, void 0, t), this.tree.setSelection(this.tree.getFocus(), t);
      }
    }
    getSearchTextFromEditor(e, t) {
      if (!!!t && SM(this.getContainer())) return null;
      if (t = t ?? this.editorService.activeTextEditorControl, !t) {
        const o = ua().getSelection()?.toString().trim();
        return o && o.length > 0 ? o : null;
      }
      const i = this.searchConfig.seedWithNearestWord && e;
      return HNm(i, t);
    }
    showsFileTypes() {
      return this.queryDetails.classList.contains("more");
    }
    toggleCaseSensitive() {
      this.searchWidget.searchInput?.setCaseSensitive(!this.searchWidget.searchInput.getCaseSensitive()), this.triggerQueryChange();
    }
    toggleWholeWords() {
      this.searchWidget.searchInput?.setWholeWords(!this.searchWidget.searchInput.getWholeWords()), this.triggerQueryChange();
    }
    toggleRegex() {
      this.searchWidget.searchInput?.setRegex(!this.searchWidget.searchInput.getRegex()), this.triggerQueryChange();
    }
    togglePreserveCase() {
      this.searchWidget.replaceInput?.setPreserveCase(!this.searchWidget.replaceInput.getPreserveCase()), this.triggerQueryChange();
    }
    setSearchParameters(e = {}) {
      typeof e.isCaseSensitive == "boolean" && this.searchWidget.searchInput?.setCaseSensitive(e.isCaseSensitive), typeof e.matchWholeWord == "boolean" && this.searchWidget.searchInput?.setWholeWords(e.matchWholeWord), typeof e.isRegex == "boolean" && this.searchWidget.searchInput?.setRegex(e.isRegex), typeof e.filesToInclude == "string" && this.searchIncludePattern.setValue(String(e.filesToInclude)), typeof e.filesToExclude == "string" && this.searchExcludePattern.setValue(String(e.filesToExclude)), typeof e.query == "string" && this.searchWidget.searchInput?.setValue(e.query), typeof e.replace == "string" ? this.searchWidget.replaceInput?.setValue(e.replace) : this.searchWidget.replaceInput && this.searchWidget.replaceInput.getValue() !== "" && this.searchWidget.replaceInput.setValue(""), typeof e.triggerSearch == "boolean" && e.triggerSearch && this.triggerQueryChange(), typeof e.preserveCase == "boolean" && this.searchWidget.replaceInput?.setPreserveCase(e.preserveCase), typeof e.useExcludeSettingsAndIgnoreFiles == "boolean" && this.inputPatternExcludes.setUseExcludesAndIgnoreFiles(e.useExcludeSettingsAndIgnoreFiles), typeof e.onlyOpenEditors == "boolean" && this.searchIncludePattern.setOnlySearchInOpenEditors(e.onlyOpenEditors);
    }
    toggleQueryDetails(e = !0, t, n, i) {
      const r = "more";
      t = typeof t > "u" ? !this.queryDetails.classList.contains(r) : !!t, this.viewletState["query.queryDetailsExpanded"] = t, n = !!n, t ? (this.toggleQueryDetailsButton.setAttribute("aria-expanded", "true"), this.queryDetails.classList.add(r), e && (i ? (this.inputPatternExcludes.focus(), this.inputPatternExcludes.select()) : (this.inputPatternIncludes.focus(), this.inputPatternIncludes.select()))) : (this.toggleQueryDetailsButton.setAttribute("aria-expanded", "false"), this.queryDetails.classList.remove(r), e && this.searchWidget.focus()), !n && this.size && this.reLayout();
    }
    searchInFolders(e = []) {
      this._searchWithIncludeOrExclude(!0, e);
    }
    searchOutsideOfFolders(e = []) {
      this._searchWithIncludeOrExclude(!1, e);
    }