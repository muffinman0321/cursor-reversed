_searchWithIncludeOrExclude(e, t) {
      if (!t.length || t.some(n => n === ".")) {
        this.inputPatternIncludes.setValue(""), this.searchWidget.focus();
        return;
      }
      this.showsFileTypes() || this.toggleQueryDetails(!0, !0), (e ? this.inputPatternIncludes : this.inputPatternExcludes).setValue(t.join(", ")), this.searchWidget.focus(!1);
    }
    triggerQueryChange(e) {
      const t = {
        preserveFocus: !0,
        triggeredOnType: !1,
        delay: 0,
        canUseIndex: !0,
        ...e
      };
      if (!(t.triggeredOnType && !this.searchConfig.searchOnType) && !this.pauseSearching) {
        const n = t.triggeredOnType ? t.delay : 0;
        this.triggerQueryDelayer.trigger(() => {
          this._onQueryChanged(t.preserveFocus, t.triggeredOnType, t.canUseIndex);
        }, n);
      }
    }
    _getExcludePattern() {
      return this.inputPatternExcludes.getValue().trim();
    }
    _getIncludePattern() {
      return this.inputPatternIncludes.getValue().trim();
    }
    _onQueryChanged(e, t = !1, n = !0) {
      if (!this.searchWidget.searchInput?.inputBox.isInputValid()) return;
      const i = this.searchWidget.searchInput.getRegex(),
        r = this.searchWidget.getNotebookFilters().markupInput,
        s = this.searchWidget.getNotebookFilters().markupPreview,
        o = this.searchWidget.getNotebookFilters().codeInput,
        a = this.searchWidget.getNotebookFilters().codeOutput,
        c = this.searchWidget.searchInput.getWholeWords(),
        l = this.searchWidget.searchInput.getCaseSensitive(),
        u = this.searchWidget.searchInput.getValue(),
        h = this._getExcludePattern(),
        p = this._getIncludePattern(),
        g = this.inputPatternExcludes.useExcludesAndIgnoreFiles(),
        f = this.inputPatternIncludes.onlySearchInOpenEditors(),
        v = n && this.experimentService.checkFeatureGate("instant_grep_indexing", {
          disableExposureLog: !1
        }) && this.experimentService.checkFeatureGate("instant_grep_user_search", {
          disableExposureLog: !1
        }) && this.repositoryService.indexingGrepEnabled && u.length >= 3 && !f && g;
      if (u.length === 0) {
        this.clearSearchResults(!1), this.clearMessage();
        return;
      }
      const b = {
          pattern: u,
          isRegExp: i,
          isCaseSensitive: l,
          isWordMatch: c,
          notebookInfo: {
            isInNotebookMarkdownInput: r,
            isInNotebookMarkdownPreview: s,
            isInNotebookCellInput: o,
            isInNotebookCellOutput: a
          }
        },
        y = [{
          pattern: this.inputPatternExcludes.getValue()
        }],
        w = this.inputPatternIncludes.getValue(),
        E = b.isRegExp ? 1e4 : 1e3,
        x = {
          _reason: "searchView",
          extraFileResources: this.instantiationService.invokeFunction(Qtr),
          maxResults: this.searchConfig.maxResults ?? void 0,
          disregardIgnoreFiles: !g || void 0,
          disregardExcludeSettings: !g || void 0,
          onlyOpenEditors: f,
          excludePattern: y,
          includePattern: w,
          previewOptions: {
            matchLines: 1,
            charsPerLine: E
          },
          isSmartCase: this.searchConfig.smartCase,
          expandPatterns: !0,
          useIndex: v
        },
        A = this.contextService.getWorkspace().folders,
        M = L => {
          this.searchWidget.searchInput?.showMessage({
            content: L.message,
            type: ZP.ERROR
          }), this.viewModel.searchResult.clear();
        };
      let D;
      try {
        D = this.queryBuilder.text(b, A.map(L => L.uri), x);
      } catch (L) {
        M(L);
        return;
      }
      this.validateQuery(D).then(() => {
        this.onQueryTriggered(D, x, h, p, t), e || this.searchWidget.focus(!1, void 0, !0);
      }, M);
    }
    validateQuery(e) {
      const t = e.folderQueries.map(n => this.fileService.exists(n.folder).catch(() => !1));
      return Promise.all(t).then(n => {
        const i = e.folderQueries.filter((r, s) => n[s]);
        if (!e.folderQueries.length || i.length) e.folderQueries = i;else {
          const r = e.folderQueries[0].folder.fsPath,
            s = k(9499, null, r);
          return Promise.reject(new Error(s));
        }
      });
    }
    onQueryTriggered(e, t, n, i, r) {
      this.addToSearchHistoryDelayer.trigger(() => {
        this.searchWidget.searchInput?.onSearchSubmit(), this.inputPatternExcludes.onSearchSubmit(), this.inputPatternIncludes.onSearchSubmit();
      }), this.viewModel.cancelSearch(!0), this.currentSearchQ = this.currentSearchQ.then(() => this.doSearch(e, n, i, r)).then(() => {}, () => {});
    }
    async _updateResults() {
      if (this.state !== eye.Idle) try {
        const e = this.viewModel.searchResult.fileCount();
        this._visibleMatches !== e && (this._visibleMatches = e, await this.refreshAndUpdateCount());
      } finally {
        this._refreshResultsScheduler.schedule();
      }
    }
    async expandIfSingularResult() {
      if (this.searchConfig.collapseResults !== "alwaysCollapse" && this.viewModel.searchResult.matches().length === 1) {
        const t = this.viewModel.searchResult.matches()[0];
        await this.tree.expandTo(t), t.count() < 50 && (await this.tree.expand(t));
      }
    }
    async onSearchComplete(e, t, n, i, r, s = !0) {
      this.state = eye.Idle, e(), s && (await this.refreshAndUpdateCount());
      const o = !this.viewModel.searchResult.isEmpty();
      if (r?.exit !== 1) {
        if (o) this.viewModel.searchResult.toggleHighlights(this.isVisible()), _x(k(9516, null, this.viewModel.searchResult.count(), this.viewModel.searchResult.fileCount()));else {
          const a = !!t,
            c = !!n;
          let l;
          r ? this.inputPatternIncludes.onlySearchInOpenEditors() ? c && a ? l = k(9500, null, n, t) : c ? l = k(9501, null, n) : a ? l = k(9502, null, t) : l = k(9503, null) : i ? c && a ? l = k(9504, null, n, t) : c ? l = k(9505, null, n) : a ? l = k(9506, null, t) : l = k(9507, null) : c && a ? l = k(9508, null, n, t) : c ? l = k(9509, null, n) : a ? l = k(9510, null, t) : l = k(9511, null) : l = BNm, _x(l);
          const u = this.clearMessage();
          if (Ze(u, l), r) {
            if (c || a || i) {
              const h = i ? this.onSearchInAllFiles.bind(this) : this.onSearchAgain.bind(this),
                p = this.messageDisposables.add(new RFe(k(9513, null), h, this.hoverService));
              Ze(u, p.element);
            } else {
              const h = this.messageDisposables.add(new RFe(k(9514, null), this.onOpenSettings.bind(this), this.hoverService));
              Ze(u, h.element);
            }
          } else {
            const h = this.messageDisposables.add(new RFe(k(9512, null), () => this.triggerQueryChange({
              preserveFocus: !1
            }), this.hoverService));
            Ze(u, h.element);
          }
          if (r) {
            Ze(u, Pj("span", void 0, " - "));
            const h = this.messageDisposables.add(new RFe(k(9515, null), this.onLearnMore.bind(this), this.hoverService));
            Ze(u, h.element);
          }
          this.contextService.getWorkbenchState() === 1 && this.showSearchWithoutFolderMessage(), this.reLayout();
        }
        if (r && r.limitHit && r.messages.push({
          type: Qer.Warning,
          text: k(9517, null)
        }), r && r.messages) for (const a of r.messages) this.addMessage(a);
        this.reLayout();
      }
    }
    async onSearchError(e, t, n, i, r, s, o = !0) {
      return this.state = eye.Idle, Ia(e) ? this.onSearchComplete(t, n, i, r, s, o) : (t(), this.searchWidget.searchInput?.showMessage({
        content: e.message,
        type: ZP.ERROR
      }), this.viewModel.searchResult.clear(), Promise.resolve());
    }
    doSearch(e, t, n, i) {
      let r;
      this.progressService.withProgress({
        location: this.getProgressLocation(),
        delay: i ? 300 : 0
      }, a => new Promise(c => r = c)), this.searchWidget.searchInput?.clearMessage(), this.state = eye.Searching, this.showEmptyStage();
      const s = setTimeout(() => {
        this.state = eye.SlowSearch;
      }, 2e3);
      return this._visibleMatches = 0, this._refreshResultsScheduler.schedule(), this.searchWidget.setReplaceAllActionState(!1), this.tree.setSelection([]), this.tree.setFocus([]), this.viewModel.replaceString = this.searchWidget.getReplaceValue(), this.viewModel.search(e).asyncResults.then(a => (clearTimeout(s), this.onSearchComplete(r, t, n, e.useIndex, a)), a => (clearTimeout(s), this.onSearchError(a, r, t, n, e.useIndex)));
    }
    onOpenSettings(e) {
      Xc.stop(e, !1), this.openSettings("@id:files.exclude,search.exclude,search.useParentIgnoreFiles,search.useGlobalIgnoreFiles,search.useIgnoreFiles");
    }
    openSettings(e) {
      const t = {
        query: e
      };
      return this.contextService.getWorkbenchState() !== 1 ? this.preferencesService.openWorkspaceSettings(t) : this.preferencesService.openUserSettings(t);
    }
    onLearnMore() {
      this.openerService.open(Ae.parse("https://go.microsoft.com/fwlink/?linkid=853977"));
    }
    onSearchInAllFiles() {
      this.triggerQueryChange({
        preserveFocus: !1,
        canUseIndex: !1
      });
    }
    onSearchAgain() {
      this.inputPatternExcludes.setValue(""), this.inputPatternIncludes.setValue(""), this.inputPatternIncludes.setOnlySearchInOpenEditors(!1), this.triggerQueryChange({
        preserveFocus: !1,
        canUseIndex: !1
      });
    }
    onEnableExcludes() {
      this.toggleQueryDetails(!1, !0), this.searchExcludePattern.setUseExcludesAndIgnoreFiles(!0);
    }
    onDisableSearchInOpenEditors() {
      this.toggleQueryDetails(!1, !0), this.inputPatternIncludes.setOnlySearchInOpenEditors(!1);
    }
    updateSearchResultCount(e, t, n = !1, i = !1) {
      const r = this.viewModel.searchResult.fileCount(),
        s = this.viewModel.searchResult.count();
      this.hasSearchResultsKey.set(r > 0);
      const o = this.messagesElement.style.display === "none",
        a = n ? "" : this.buildResultCountMessageMaybeIndexed(s, r, i);
      this.tree.ariaLabel = a + k(9518, null, this.searchResult.query?.contentPattern.pattern ?? "");
      const c = `${a}|${i}|${r > 0}|${!!e}|${!!t}`;
      if (c === this.renderedMessageKey) {
        o ? Jg(this.messagesElement) : r === 0 && xp(this.messagesElement), (o || r > 0) && this.reLayout();
        return;
      }
      const l = this.clearMessage();
      if (this.renderedMessageKey = c, Ze(l, a), i) {
        Ze(l, Pj("span", void 0, " ("));
        const u = Fct(k(9519, null), void 0),
          h = this.messageDisposables.add(new RFe(k(9520, null), () => this.triggerQueryChange({
            canUseIndex: !1
          }), this.hoverService, u));
        Ze(l, h.element), Ze(l, Pj("span", void 0, ")"));
      }
      if (r > 0) {
        if (e) {
          const f = " - " + k(9521, null) + " ",
            v = this.messageDisposables.add(new RFe(k(9522, null), this.onEnableExcludes.bind(this), this.hoverService, k(9523, null)));
          Ze(l, Pj("span", void 0, f, "(", v.element, ")"));
        }
        if (t) {
          const f = " - " + k(9524, null) + " ",
            v = this.messageDisposables.add(new RFe(k(9525, null), this.onDisableSearchInOpenEditors.bind(this), this.hoverService, k(9526, null)));
          Ze(l, Pj("span", void 0, f, "(", v.element, ")"));
        }
        Ze(l, " - ");
        const u = Fct(k(9527, null), this.keybindingService.lookupKeybinding(Ub.OpenInEditorCommandId)),
          h = this.messageDisposables.add(new RFe(k(9528, null), () => this.commandService.executeCommand(Ub.OpenInEditorCommandId), this.hoverService, u));
        Ze(l, h.element);
        const p = Pj("span", void 0, " - ");
        Ze(l, p);
        const g = this.messageDisposables.add(new RFe("", async () => {
          const f = this.constructSearchResultsList(),
            v = [];
          for (const y of f) {
            const w = y.resource;
            if (itr(w.scheme)) for (const E of y.matches) {
              let x;
              if (!y.textModel) x = await GEi(this.textModelService, w, E.range);else {
                const A = y.textModel.getLineCount(),
                  M = new _t(Math.max(E.range.startLineNumber - pWt, 1), Math.max(E.range.startColumn, 1), Math.min(E.range.endLineNumber + pWt + 1, A), Math.min(y.textModel.getLineMaxColumn(Math.min(E.range.endLineNumber + pWt + 1, A)), E.range.endColumn));
                x = await Ggs({
                  model: y.textModel,
                  inBoundsSelectionRange: M
                });
              }
              x && v.push(x);
            }
          }
          const b = await this.composerService.createComposer({});
          b && v.length > 0 && this.composerService.addCodeSelectionsWithInlineMentionsBatch(b.composerId, v, "editor");
        }, this.hoverService, k(9529, null)));
        g.element.classList.add("codicon", "codicon-symbol-method", "search-composer-button"), g.element.style.fontSize = "13px", g.element.style.verticalAlign = "middle", g.element.style.marginBottom = "2px", g.element.style.outline = "none", Ze(l, g.element), p.style.visibility = "visible", p.style.pointerEvents = "auto", g.element.style.visibility = "visible", g.element.style.pointerEvents = "auto", this.reLayout();
      } else o || xp(this.messagesElement);
    }
    addMessage(e) {
      const t = this.messagesElement.firstChild;
      t && (this.renderedMessageKey = void 0, Ze(t, kNm(e, this.instantiationService, this.notificationService, this.openerService, this.commandService, this.messageDisposables, () => this.triggerQueryChange())));
    }
    buildResultCountMessageIndexed(e, t) {
      return k(e === 1 && t === 1 ? 9530 : e === 1 ? 9531 : t === 1 ? 9532 : 9533, null, e, t);
    }
    buildResultCountMessage(e, t) {
      return k(e === 1 && t === 1 ? 9534 : e === 1 ? 9535 : t === 1 ? 9536 : 9537, null, e, t);
    }
    buildResultCountMessageMaybeIndexed(e, t, n) {
      return n ? this.buildResultCountMessageIndexed(e, t) : this.buildResultCountMessage(e, t);
    }
    showSearchWithoutFolderMessage() {
      this.searchWithoutFolderMessageElement = this.clearMessage();
      const e = Ze(this.searchWithoutFolderMessageElement, Pj("p", void 0, k(9538, null))),
        t = this.messageDisposables.add(new RFe(k(9539, null), () => {
          this.commandService.executeCommand(Di && rb ? zxt.ID : ZJt.ID).catch(n => Vr(n));
        }, this.hoverService));
      Ze(e, t.element);
    }
    showEmptyStage(e = !1) {
      ((this.messagesElement.firstChild?.textContent?.indexOf(BNm) ?? -1) > -1 || e || !this.configurationService.getValue().search.searchOnType) && xp(this.messagesElement), Jg(this.resultsElement), this.currentSelectedFileMatch = void 0;
    }
    shouldOpenInNotebookEditor(e, t) {
      return LMt(e) || t.scheme !== ft.untitled && this.notebookService.getContributedNotebookTypes(t).length > 0;
    }
    onFocus(e, t, n, i) {
      const r = this.configurationService.getValue().search.useReplacePreview,
        s = rC(e) ? e.parent().resource : e.resource;
      return r && this.viewModel.isReplaceActive() && this.viewModel.replaceString && !this.shouldOpenInNotebookEditor(e, s) ? this.replaceService.openReplacePreview(e, t, n, i) : this.open(e, t, n, i, s);
    }
    async open(e, t, n, i, r) {
      const s = $Nm(e, this.viewModel),
        o = rC(e) ? e.parent().matches() : [],
        a = r ?? (rC(e) ? e.parent().resource : e.resource);
      let c;
      const l = {
        preserveFocus: t,
        pinned: i,
        selection: s,
        revealIfVisible: !0
      };
      try {
        c = await this.editorService.openEditor({
          resource: a,
          options: l
        }, n ? cb : f1);
        const u = c?.getControl();
        rC(e) && t && Wp(u) ? this.viewModel.searchResult.getRangeHighlightDecorations().highlightRange(u.getModel(), e.range()) : this.viewModel.searchResult.getRangeHighlightDecorations().removeHighlightRange(), Wp(u) && setTimeout(() => {
          const h = u;
          h && h.getModel() && this.cppService.triggerCppSuggestion(h, TC.LineChange);
        }, 50);
      } catch (u) {
        Vr(u);
        return;
      }
      if (c?.getId() === Ant) {
        const u = e.parent();
        if (rC(e)) if (LMt(e)) e.parent().showMatch(e);else {
          const h = c.getControl();
          if (h) {
            u.bindNotebookEditorWidget(h), await u.updateMatchesForEditorWidget();
            const p = o.findIndex(v => v.id() === e.id()),
              g = u.matches(),
              f = p >= g.length ? g[g.length - 1] : g[p];
            LMt(f) && (u.showMatch(f), (!this.tree.getFocus().includes(f) || !this.tree.getSelection().includes(f)) && (this.tree.setSelection([f], Rve()), this.tree.setFocus([f])));
          }
        }
      }
    }
    openEditorWithMultiCursor(e) {
      const t = rC(e) ? e.parent().resource : e.resource;
      return this.editorService.openEditor({
        resource: t,
        options: {
          preserveFocus: !1,
          pinned: !0,
          revealIfVisible: !0
        }
      }).then(n => {
        if (n) {
          let i = null;
          if (uI(e) ? i = e : rC(e) && (i = e.parent()), i) {
            const r = i.matches().map(o => new Ja(o.range().startLineNumber, o.range().startColumn, o.range().endLineNumber, o.range().endColumn)),
              s = iF(n.getControl());
            s && RHn.get(s)?.selectAllUsingSelections(r);
          }
        }
        this.viewModel.searchResult.getRangeHighlightDecorations().removeHighlightRange();
      }, Vr);
    }
    constructSearchResultsList() {
      return this.viewModel.searchResult.matches().map(e => ({
        resource: e.resource,
        textModel: null,
        matches: e.matches().map(t => ({
          lineNumber: t.range().startLineNumber,
          preview: t.text(),
          range: t.range()
        }))
      }));
    }
    onUntitledDidDispose(e) {
      if (!this.viewModel) return;
      let t = this.viewModel.searchResult.matches();
      for (let n = 0, i = t.length; n < i; n++) e.toString() === t[n].resource.toString() && this.viewModel.searchResult.remove(t[n]);
    }
    onFilesChanged(e) {
      if (!this.viewModel || this.searchConfig.sortOrder !== "modified" && !e.gotDeleted()) return;
      const t = this.viewModel.searchResult.matches();
      if (e.gotDeleted()) {
        const n = t.filter(i => e.contains(i.resource, 2));
        this.viewModel.searchResult.remove(n);
      } else {
        const n = t.filter(i => e.contains(i.resource));
        n.length && this.searchConfig.sortOrder === "modified" && this.updateFileStats(n).then(async () => this.refreshTreeController.queue());
      }
    }
    get searchConfig() {
      return this.configurationService.getValue("search");
    }
    clearHistory() {
      this.searchWidget.clearHistory(), this.inputPatternExcludes.clearHistory(), this.inputPatternIncludes.clearHistory();
    }
    saveState() {
      if (!this.searchWidget) return;
      const e = this.inputPatternExcludes?.getValue().trim() ?? "",
        t = this.inputPatternIncludes?.getValue().trim() ?? "",
        n = this.inputPatternIncludes?.onlySearchInOpenEditors() ?? !1,
        i = this.inputPatternExcludes?.useExcludesAndIgnoreFiles() ?? !0,
        r = this.viewModel.preserveCase;
      if (this.searchWidget.searchInput) {
        const o = this.searchWidget.searchInput.getRegex(),
          a = this.searchWidget.searchInput.getWholeWords(),
          c = this.searchWidget.searchInput.getCaseSensitive(),
          l = this.searchWidget.searchInput.getValue(),
          u = this.searchWidget.getNotebookFilters().codeInput,
          h = this.searchWidget.getNotebookFilters().codeOutput,
          p = this.searchWidget.getNotebookFilters().markupInput,
          g = this.searchWidget.getNotebookFilters().markupPreview;
        this.viewletState["query.contentPattern"] = l, this.viewletState["query.regex"] = o, this.viewletState["query.wholeWords"] = a, this.viewletState["query.caseSensitive"] = c, this.viewletState["query.isInNotebookMarkdownInput"] = p, this.viewletState["query.isInNotebookMarkdownPreview"] = g, this.viewletState["query.isInNotebookCellInput"] = u, this.viewletState["query.isInNotebookCellOutput"] = h;
      }
      this.viewletState["query.folderExclusions"] = e, this.viewletState["query.folderIncludes"] = t, this.viewletState["query.useExcludesAndIgnoreFiles"] = i, this.viewletState["query.preserveCase"] = r, this.viewletState["query.onlyOpenEditors"] = n;
      const s = this.searchAndReplaceWidget.isReplaceShown();
      this.viewletState["view.showReplace"] = s, this.viewletState["view.treeLayout"] = this.isTreeLayoutViewVisible, this.viewletState["query.replaceText"] = s && this.searchWidget.getReplaceValue(), this._saveSearchHistoryService(), this.memento.saveMemento(), super.saveState();
    }
    _saveSearchHistoryService() {
      if (this.searchWidget === void 0) return;
      const e = Object.create(null),
        t = this.searchWidget.getSearchHistory();
      t && t.length && (e.search = t);
      const n = this.searchWidget.getReplaceHistory();
      if (n && n.length && (e.replace = n), this.inputPatternExcludes) {
        const i = this.inputPatternExcludes.getHistory();
        i && i.length && (e.exclude = i);
      }
      if (this.inputPatternIncludes) {
        const i = this.inputPatternIncludes.getHistory();
        i && i.length && (e.include = i);
      }
      this.searchHistoryService.save(e);
    }
    async retrieveFileStats() {
      const e = this.searchResult.matches().filter(t => !t.fileStat).map(t => t.resolveFileStat(this.fileService));
      await Promise.all(e);
    }
    async updateFileStats(e) {
      const t = e.map(n => n.resolveFileStat(this.fileService));
      await Promise.all(t);
    }
    removeFileStats() {
      for (const e of this.searchResult.matches()) e.fileStat = void 0;
    }
    dispose() {
      this.isDisposed = !0, this.saveState(), super.dispose();
    }