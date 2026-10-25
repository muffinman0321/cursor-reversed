async makeChangesOnAcceptCppSuggestion({
      model: t,
      eol: e,
      suggestion: n,
      editor: i,
      abortController: r,
      onlyAcceptFirstWord: s
    }) {
      let o = !1;
      r?.signal.addEventListener("abort", () => {
        o = !0;
      }, {
        once: !0
      });
      let a = LTt(t, n);
      if (!a) return {
        type: HB.NotAccepted
      };
      let l = Fpn(n.originalText ?? "", e);
      const c = Fpn(n.replaceText ?? "", e),
        {
          changes: u
        } = await this._diffingService.wordDiff(l, c);
      if (o) return {
        type: HB.NotAccepted
      };
      const d = async p => {
          this.updateVisibleSuggestionText(i, u, p, t, n.undoRedoGroup, e, n);
          const {
              wordDiffs: f,
              charDiffs: g
            } = ozs(l, c, e),
            b = this.suggestionTypeMap.get(n.decorationId) === OCt.PreviewBox ? f : g;
          return this.updateSuggestionGreenHighlights(t, n, b), this.updateSuggestionState({
            suggestionIsCurrentlyHidden: !1,
            hasBeenSeen: !0
          }), {
            type: HB.AcceptedAll
          };
        },
        h = async p => {
          const f = this.makeEditsForNextWordAccept({
            model: t,
            suggestion: n,
            editor: i,
            changes: u
          });
          if (f.type === HB.NotAccepted) return f;
          if (f.type === HB.AcceptedAll) return await d(p);
          {
            this.updateSuggestionState({
              suggestionIsCurrentlyHidden: !0,
              hasBeenSeen: !0
            });
            const g = t.getValueInRange(p),
              {
                wordDiffs: _,
                charDiffs: b
              } = ozs(l, g, e),
              S = this.suggestionTypeMap.get(n.decorationId) === OCt.PreviewBox ? _ : b;
            return this.updateSuggestionGreenHighlights(t, n, S), f;
          }
        };
      return s ? await h(a) : await d(a);
    }
    increaseCppUsage() {
      this._reactiveStorageService.setApplicationUserPersistentStorage("cppShown", t => (t ?? 0) + 1);
    }
    getHiddenSuggestion(t, e) {
      const n = this.getCurrentSuggestion();
      return n === void 0 || !n.suggestionIsCurrentlyHidden ? null : n;
    }
    getVisibleSuggestion() {
      const t = this.getCurrentSuggestion();
      return t === void 0 || t.suggestionIsCurrentlyHidden ? null : t;
    }
    disableAndHideCopilotSuggestion(t) {
      this.editorThatWeHidGhostTextOn !== void 0 && this.unhideCopilotSuggestion(this.editorThatWeHidGhostTextOn), this.editorThatWeHidGhostTextOn = t, $R.get(this.editorThatWeHidGhostTextOn)?.model.get()?.clearCopilotSuggestions(), $R.get(t)?.model.get()?.isHidden.set(!0, void 0);
    }
    unhideCopilotSuggestion(t) {
      $R.get(t)?.model.get()?.isHidden.set(!1, void 0);
    }
    saveEditorSelectionInSuggestion(t, e, n) {
      const i = t.getSelection();
      this.updateSuggestionState({
        editorSelectionBeforePeek: i !== null ? i : void 0
      });
    }
    saveCurrentTextIntoSuggestion(t, e) {
      const n = LTt(t, e);
      if (n) {
        const i = t.getValueInRange(n),
          r = {
            ...e,
            originalText: i
          };
        return this.updateSuggestionState(r), r;
      }
      return e;
    }
    getEditorCurrentPositionRange(t) {
      const e = t.getPosition();
      return e === null ? null : new C8({
        startLineNumber: e.lineNumber,
        startColumn: e.column,
        endLineNumberInclusive: e.lineNumber,
        endColumn: e.column
      });
    }
    async acceptFullSuggestion(t, e, n, i) {
      return await this.acceptSuggestion(!1, t, e, n, i);
    }
    async acceptNextWordSuggestion(t, e, n) {
      return await this.acceptSuggestion(!0, t, e, n);
    }
    async acceptSuggestion(t, e, n, i, r) {
      let s = !1;
      e?.signal.addEventListener("abort", () => {
        s = !0;
      }, {
        once: !0
      }), i || (i = this.getFocusedCodeEditor() ?? void 0);
      const o = i?.getModel();
      if (!i || !o) return {
        type: HB.NotAccepted
      };
      const a = o.getEOL(),
        l = this.getEditorCurrentPositionRange(i),
        c = this._codeEditorService.getActiveCodeEditor(),
        u = c === i;
      if (!(this.isTextFocusedOrSimilarlyFocused(i, c) || (r === "searchView" || r === "problemsView") && u) || l === null) return {
        type: HB.NotAccepted
      };
      let h = n ?? this.getHiddenSuggestion(o, l);
      if (h === null) return {
        type: HB.NotAccepted
      };
      this._telemetryService.publicLogCapture("cursor.peekcppsuggestion"), this.increaseCppUsage(), h = this.saveCurrentTextIntoSuggestion(o, h), this.saveEditorSelectionInSuggestion(i, o, h);
      const p = await this.makeChangesOnAcceptCppSuggestion({
        model: o,
        eol: a,
        suggestion: h,
        abortController: e,
        onlyAcceptFirstWord: t,
        editor: i
      });
      return s ? {
        type: HB.NotAccepted
      } : (this.disableAndHideCopilotSuggestion(i), p);
    }
    async displayFusedCursorPrediction({
      editor: t,
      model: e,
      fusedCursorPrediction: n,
      oldText: i,
      newText: r
    }) {
      const s = this._workspaceContextService.resolveRelativePath(n.relativePath);
      if (!s) return;
      const o = await this._cursorPredictionService.getMultifileCursorPredictionEditor(s),
        a = o || t,
        c = o?.getModel() || e;
      if (!c) return;
      let u = n.lineNumberOneIndexed;
      const d = t.getPosition(),
        h = Iu.isEqual(e.uri, c.uri);
      if (n.shouldAdjustLineNumber && d && h && u > d.lineNumber) {
        const f = e.getEOL();
        u += r.split(f).length - i.split(f).length;
      }
      if (this.overlapsInlineDiff(c.uri, u, {
        onlyCheckCurrentlyGenerating: !1
      })) return;
      const p = n.shouldRetriggerCpp && i !== r;
      this.abortAllCppRequests(n.requestId), await this._cursorPredictionService.manuallyCreateCursorPrediction({
        editor: a,
        model: c,
        lineNumber: u,
        triggerCppCallback: p ? (f, g, _, b) => {
          this.fireCppSuggestionFromTrigger(f, g, _, b, n.requestId);
        } : null,
        sourceCptRequestId: n.requestId,
        sourceEditor: t,
        predictedUri: s,
        bindingId: n.bindingId
      });
    }
    removeSuggestion() {
      this.suggestion.change(void 0);
    }
    cleanupAfterNextWordSuggestion(t, e) {
      const n = t.getModel();
      if (!n) return;
      const i = this.getEditorCurrentPositionRange(t);
      if (i === null) return;
      const r = this.getHiddenSuggestion(n, i);
      r !== null && this.cppEventLogger.recordPartialAcceptSuggestionEvent(n, r, e);
    }
    cleanupAfterAcceptSuggestion(t, e, n) {
      const i = n?.shouldDisplayFollowup ?? !0;
      this.abortAllCppRequests(e?.requestId);
      const r = this.getEditorCurrentPositionRange(t),
        s = t.getModel();
      if (!s || r === null) return;
      const o = e ?? this.getVisibleSuggestion();
      if (o !== null && (this.lastAcceptedSuggestionDetails = {
        requestId: o.requestId,
        modelVersion: s.getVersionId(),
        modelId: s.id
      }, this.numberOfClearedSuggestionsSinceLastAccept = 0, this.clearSuggestions(this.persistentStorage().cppConfig?.isGhostText && !this.suggestion.value?.immediatelySeen), this.cppEventLogger.recordAcceptSuggestionEvent(s, o), i)) {
        if (o.onAcceptDisplayId !== void 0) {
          const a = this.followupSuggestions.getAndEvictMatchingSuggestion(o.onAcceptDisplayId);
          if (a) {
            this.displayCppSuggestion(t, s, a);
            return;
          }
        }
        o.nextActionId && this.displayNextActionIfAvailable(t, s, {
          nextActionId: o.nextActionId,
          originalText: o.originalText,
          replaceText: o.replaceText,
          requestId: o.requestId
        });
      }
    }
    displayNextActionIfAvailable(t, e, {
      nextActionId: n,
      originalText: i,
      replaceText: r,
      requestId: s
    }) {
      const o = this.previousNextActions.get(n);
      if (!o) {
        this.displayFusedCursorPredictionOnceReady = {
          uri: e.uri,
          fusedCursorPredictionId: n,
          oldText: i,
          newText: r
        };
        return;
      }
      if (o.action === "fusedCursorPrediction") {
        this.displayFusedCursorPrediction({
          editor: t,
          model: e,
          fusedCursorPrediction: o.fusedCursorPrediction,
          oldText: i,
          newText: r
        });
        return;
      } else if (o.action === "nextEdit") this.fireCppSuggestionFromTrigger(e.uri, t, YI.Unknown, void 0, s);else {
        let a = o;
      }
    }
    revertSuggestion(t, e = {
      removeGreens: !0
    }) {
      const n = this.getVisibleSuggestion();
      if (n === null) return;
      const i = t.getModel(),
        r = this.getEditorCurrentPositionRange(t);
      if (!(t === null || t.hasTextFocus() === !1 || i === void 0 || i === null || r === null)) {
        this._telemetryService.publicLogCapture("cursor.revertcppsuggestion"), this.cppEventLogger.recordRejectSuggestionEvent(i, n);
        try {
          this.analyticsService.trackEvent("tab.reject");
        } catch {}
        this.removeAllHighlights(i, e), this.updateSuggestionStateHalfSilently({
          suggestionIsCurrentlyHidden: !0,
          hasBeenSeen: !0,
          editorSelectionBeforePeek: void 0
        }), this.reallowCopilotIfWePreviousHidCopilotSuggestions();
      }
    }
    abortAllCppRequests(t, e) {
      this.streams.forEach(n => {
        e && this.multidiffRestStreams.has(n.generationUUID) || n.generationUUID !== t && n.abortController.abort();
      }), this.streams = this.streams.filter(n => n.generationUUID === t || e && this.multidiffRestStreams.has(n.generationUUID)), this.holdDownAbortController?.abort(), this.holdDownAbortController = void 0;
    }
    rejectSuggestionForTelemetryIfExists(t) {
      const e = this.getCurrentSuggestion();
      if (e === void 0) return;
      const n = t.getModel();
      n != null && (this.cppEventLogger.recordRejectSuggestionEvent(n, e), this._telemetryService.publicLogCapture("cursor.rejectcppsuggestion"));
    }
    rejectAndResetAllCppSuggestions(t = {
      removeGreens: !0,
      abortAll: !0,
      skipMultidiff: !1
    }) {
      t.abortAll && this.abortAllCppRequests(void 0, t.skipMultidiff);
      const e = this._codeEditorService.getActiveCodeEditor();
      e != null && (this.rejectSuggestionForTelemetryIfExists(e), this.revertSuggestion(e, t), this.clearSuggestions(void 0, t));
    }
    clearDecorationsSlowEnumeratesAllDecorations() {
      const t = this._codeEditorService.getActiveCodeEditor(),
        e = t?.getModel();
      if (t == null || e === null || e === void 0) return;
      this.removeAllHighlights(e);
      const n = e.getAllDecorations(),
        i = n.filter(o => o.options.className === fty || o.options.className === Rty || o.options.className === Kuu || o.options.className === I6x || o.options.className === Kuu).map(o => o.id);
      i.length > 0 && e.deltaDecorations(i, []);
      const r = n.filter(o => o.options.description === "cpp-truncation-cache").map(o => o.id);
      r.length > 0 && e.deltaDecorations(r, []), this.truncationCache.delete(e.uri);
      const s = this.getCurrentSuggestion();
      s !== void 0 && s.decorationId !== void 0 && e.deltaDecorations([s.decorationId], []);
    }
    clearDecorationsFast(t = {
      removeGreens: !0
    }) {
      const n = this._codeEditorService.getActiveCodeEditor()?.getModel();
      if (n == null) return;
      const i = this.decIdsThatAreNotInReactiveStorage.green,
        r = Object.values(this.decIdsThatAreNotInReactiveStorage).filter(l => l !== i).flat(),
        s = t.removeGreens ? [...this.extraGreensToRemove, ...i, ...r] : [...r];
      t.removeGreens === !1 ? this.extraGreensToRemove.push(...i) : this.extraGreensToRemove = [], s.length > 0 && n.deltaDecorations(s, []), this.decIdsThatAreNotInReactiveStorage = Object.fromEntries(Object.keys(this.decIdsThatAreNotInReactiveStorage).map(l => [l, []]));
      const o = this.getCurrentSuggestion();
      if (o === void 0) return;
      const a = [o.decorationId];
      a.length > 0 && n.deltaDecorations(a, []);
    }
    clearSuggestions(t, e = {
      removeGreens: !0
    }) {
      t !== !0 && this.clearDecorationsFast(e), this.suggestion.value !== void 0 && (this.numberOfClearedSuggestionsSinceLastAccept += 1), this.suggestion.change(void 0);
    }
    removeAllHighlights(t, e = {
      removeGreens: !0
    }) {
      this.hideCursorHighlight(), e.removeGreens !== !1 && this.clearAllGreenHighlights(t);
    }
    isOnShortestEditPath({
      event: t,
      model: e
    }, n) {
      const i = this._codeEditorService.getActiveCodeEditor();
      if (i == null || i.getModel()?.id !== e.id) return !1;
      const r = this.getCurrentSuggestion();
      if (r === void 0) return !1;
      let s;
      if (n === void 0) {
        const a = this.getPreviousModelValue(e);
        if (a === void 0) return !1;
        s = a;
      } else s = n;
      const o = C9c(s, e.uri);
      return this.editsCacheForWordAccepts.checkChangeExists(t, !0) ? !0 : KOx({
        event: t,
        model: e,
        proposedSuggestion: r,
        previousModelValue: o
      });
    }
    async formatDiffHistory(t, e, n, i) {
      const r = performance.now();
      await this._formatDiffHistoryImpl(t, e, n, i);
      const o = performance.now() - r;
      this._metricsService.distribution({
        stat: "cpp.client.formatDiffHistory",
        value: o
      });
    }
    modelDisposalToken(t) {
      if (t.isDisposed()) return Qs.Cancelled;
      let e = this.modelDisposalTokens.get(t.id);
      if (e === void 0) {
        const n = new Al(),
          i = t.onWillDispose(() => {
            this.modelDisposalTokens.delete(t.id), i.dispose(), n.dispose(!0);
          });
        e = {
          cts: n,
          listener: i
        }, this.modelDisposalTokens.set(t.id, e);
      }
      return e.cts.token;
    }
    async _formatDiffHistoryImpl(t, e, n, i) {
      if (n.getValueLength() > quu || n.isDisposed()) return;
      const r = this._everythingProviderService.onlyLocalProvider;
      if (r === void 0) return;
      const s = this.modelDisposalToken(n),
        o = await QE(r.runCommand(pPe.FormatDiffHistory, {
          uri: n.uri.toString(),
          changes: t.changes,
          behavior: this.persistentStorage().cppConfig?.mergeBehavior,
          modelVersion: n.getVersionId(),
          eol: i
        }), s);
      o !== void 0 && (this.mostRecentDiffFlushedModelVersionAndId = {
        modelVersion: n.getVersionId(),
        modelId: n.id
      }, this.monotonicallyIncreasingDiffHistoryId++, this.cachedDiffHistories.set(this.diffHistoryKey(n), {
        diffHistory: o,
        monotonicId: this.monotonicallyIncreasingDiffHistoryId
      }), this.cachedPreviousModelValues.set(this.cachedModelValuesKey(n), n.getValue()));
    }
    checkOverlappingSuggestion(t, e) {
      const n = this.getCurrentSuggestion();
      if (n === void 0 || n.uri.toString() !== t.uri.toString()) return null;
      const i = t.getDecorationRange(n.decorationId);
      return i && i.startLineNumber <= e.endLineNumberInclusive && i.endLineNumber >= e.startLineNumber ? n : null;
    }
    async *streamCpp(t, e, n) {
      let i = !1,
        r = !1;
      for (;;) {
        if (t.signal.aborted) return;
        const s = await e.flushCpp(n);
        if (s.type === "failure") throw new Error(s.reason);
        !i && s.modelInfo !== void 0 && (i = !0, yield {
          case: "modelInfo",
          modelInfo: s.modelInfo
        });
        const o = s.buffer;
        for (const a of o) {
          if (a === D6x) {
            r = !0;
            break;
          }
          if (typeof a == "string") yield {
            case: "text",
            text: a
          };else if (a.case === "rangeToReplace") yield {
            case: "rangeToReplaceOneIndexed",
            range: {
              ...a.rangeToReplaceOneIndexed,
              shouldRemoveLeadingEol: a.rangeToReplaceOneIndexed.shouldRemoveLeadingEol ?? !1
            },
            bindingId: a.bindingId
          };else if (a.case === "doneEdit") yield {
            case: "doneEdit"
          };else if (a.case === "cursorPredictionTarget") a.cursorPredictionTarget !== void 0 && (yield {
            case: "fusedCursorPrediction",
            prediction: {
              ...a.cursorPredictionTarget,
              requestId: n,
              shouldAdjustLineNumber: !0,
              bindingId: a.bindingId
            }
          });else if (a.case === "beginEdit") yield {
            case: "beginEdit"
          };else {
            const l = a;
            throw new Error("Unknown flushCppResponse: " + JSON.stringify(a));
          }
        }
        if (r) return;
        await new Promise(a => setTimeout(a, 5));
      }
    }
    async maybeGetSha256Hash(t, e) {
      if (e || Math.random() < (this.persistentStorage().cppConfig?.checkFilesyncHashPercent ?? 0)) return d9t(t);
    }
    async fastCurrentFileInfoForNotebooks(t, e, n, i, r) {
      const s = t.getEOL(),
        o = this.getNotebookCellInfo(t, e, s);
      if (o === null) return;
      const {
        numLinesAddedBefore: a,
        cellValues: l
      } = o;
      let c = 0;
      const u = [0];
      for (const d of l.slice(0, -1)) c += d.split(`
`).length, u.push(c);
      return new nI({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(t.uri),
        contents: l.join(s),
        sha256Hash: i ? await this.maybeGetSha256Hash(l.join(s), this.isDev) : void 0,
        selection: void 0,
        cursorPosition: new pW({
          line: n.lineNumber - 1 + a,
          column: n.column - 1
        }),
        languageId: "",
        fileVersion: r,
        cellStartLines: u,
        workspaceRootPath: this._workspaceContextService.getWorkspaceFolder(t.uri)?.uri.fsPath,
        lineEnding: s
      });
    }
    async fastCurrentFileInfoDoesNotWorkForNotebooks(t, e, n, i, r, s) {
      if (t.scheme !== Mt.aiChat && n !== null) return new nI({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(t),
        contents: e,
        sha256Hash: i ? await this.maybeGetSha256Hash(e, this.isDev) : void 0,
        cursorPosition: new pW({
          line: n.lineNumber - 1,
          column: n.column - 1
        }),
        selection: void 0,
        languageId: "",
        fileVersion: s,
        workspaceRootPath: this._workspaceContextService.getWorkspaceFolder(t)?.uri.fsPath,
        lineEnding: r
      });
    }
    async fastPeriodicallyReloadCppConfig() {
      Date.now() - this.lastReloadConfigTimestamp > 1e3 * 60 && (await this.loadCppConfigIncludingHandlingProAccess(), this.debouncer.setDebouncingDurations(this.getNewDebounceDurations()), this._importPredictionService.handleNewImportPredictionConfig());
    }
    async loadCppConfigIncludingHandlingProAccess() {
      this.lastReloadConfigTimestamp = Date.now(), await this.keepCppModelStateUpdated();
      const e = await (await this.aiClient()).cppConfig(new EEr({
        supportsCpt: !0,
        model: this.persistentStorage().cppModel ?? ""
      }));
      this._applyConfig(e), this._cursorCredsService.setGeoCppBackendUrl(e.geoCppBackendUrl);
    }
    async forceApplyCppConfig() {
      const e = await (await this.aiClient()).cppConfig(new EEr({}));
      this._applyConfig(e);
    }
    maybeUnsetModelSelectionOnce() {
      (this.persistentStorage().hasResetModelOnce === !1 || this.persistentStorage().hasResetModelOnce === void 0) && (this._reactiveStorageService.setApplicationUserPersistentStorage("cppModel", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasResetModelOnce", !0));
    }
    async _applyConfig(t) {
      const e = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.shouldLetUserEnableCppEvenIfNotPro;
      this.persistentStorage().cppEnabled === !0 && t.shouldLetUserEnableCppEvenIfNotPro === !1 && e === !0 && xns(this._cursorAuthenticationService.membershipType()) === !1 && this.showingCppUpsell.change(!0), this.maybeUnsetModelSelectionOnce(), this._reactiveStorageService.setApplicationUserPersistentStorage("cppConfig", t), this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.SetEnableCppWhitespaceDiffHistoryMode, {
        enabled: t.useWhitespaceDiffHistory
      }), this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.SetEnableCppIncludeUnchangedLines, {
        enabled: t.includeUnchangedLines
      }), this._cppTypeService.setSuggestionHintsConfig(t.suggestionHintConfig);
    }
    async getCppReport() {
      const t = this._cppDiffingProviderBridgeService.getDiffingProvider();
      if (t !== void 0) return await t.getCppReport();
    }
    async handleTabAction(t) {
      if (!this.isHandlingTabAccept) {
        this.isHandlingTabAccept = !0;
        try {
          if (this.persistentStorage().cppEnabled !== !0) return;
          let e = this.getFocusedCodeEditor();
          if (e || (e = this._codeEditorService.getActiveCodeEditor()), !e || !L6x(t) && this.hasMultipleLinesSelection() && !this.isInVimNonInsertMode() || this.persistentStorage().cppAutoImportEnabled && e !== null && this._importPredictionService.maybeAcceptShownImport(e)) return;
          this.goToFileVisibleKey.reset(), this.codePreviewVisibleKey.reset();
          const n = this.suggestion.value;
          if (n !== void 0 && !this._cursorPredictionService.tabToLineBeforeAcceptingCpp(n.source)) {
            if (!this.shouldTabInsteadOfAccepting()) {
              this.dontTriggerCppBecauseChangeIsFromCpp = !0;
              const i = await this.acceptFullSuggestion(this.holdDownAbortController, void 0, e, t);
              if (e !== null) {
                const r = i.type !== HB.NotAccepted;
                this.cleanupAfterAcceptSuggestion(e, n, {
                  shouldDisplayFollowup: r
                });
              }
              this.maybeRefocusFind();
            }
          } else if ((this.additionalSuggestion.value.length ?? 0) > 0) {
            const i = this._codeEditorService.getActiveCodeEditor(),
              r = i?.getModel() ?? void 0,
              s = i?.getPosition(),
              o = this.additionalSuggestion.value.filter(a => {
                if (r === void 0 || s === void 0 || s === null) return !1;
                const l = r.getDecorationRange(a.decorationId);
                return l !== null && l.intersectRanges({
                  startLineNumber: Math.max(0, s.lineNumber - 5),
                  startColumn: s.column,
                  endLineNumber: Math.min(r.getLineCount(), s.lineNumber + 5),
                  endColumn: s.column
                });
              });
            if (o !== void 0 && o.length > 0) {
              this.dontTriggerCppBecauseChangeIsFromCpp = !0;
              const a = o[0];
              try {
                const l = await this.acceptFullSuggestion(this.holdDownAbortController, a, i ?? void 0);
                if (i !== null) {
                  const c = l.type !== HB.NotAccepted;
                  this.cleanupAfterAcceptSuggestion(i, a, {
                    shouldDisplayFollowup: c
                  }), c && this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.showCorrectUI(i);
                }
              } catch (l) {
                console.error(l);
              }
              this.maybeRefocusFind();
            } else this._cursorPredictionService.maybeAcceptCursorPrediction({
              event: new KeyboardEvent("keydown", {
                key: "Tab"
              }),
              triggerCppCallback: this.fireCppSuggestionFromTrigger.bind(this)
            });
          } else this._cursorPredictionService.maybeAcceptCursorPrediction({
            event: new KeyboardEvent("keydown", {
              key: "Tab"
            }),
            triggerCppCallback: this.fireCppSuggestionFromTrigger.bind(this)
          });
        } finally {
          this.isHandlingTabAccept = !1;
        }
      }
    }
    setShouldAcceptTab(t) {
      this.shouldAcceptTabContextKey.set(t);
      for (const e of this._codeEditorService.listCodeEditors()) {
        const n = e.getId();
        let i = this._editorScopedTabKeys.get(n);
        i || (i = e.contextKeyService.createKey(zuu, t), this._editorScopedTabKeys.set(n, i)), i.set(t);
      }
    }
    updateShouldAcceptTabContextKey() {
      if (!this.boundToTab) {
        this.setShouldAcceptTab(!0);
        return;
      }
      const t = this._contextKeyService.getContextKeyValue(RTt.key) ?? !1,
        e = this._contextKeyService.getContextKeyValue(ui.focus.key) ?? !1;
      if (t && !e) {
        this.setShouldAcceptTab(!1);
        return;
      }
      const n = this.getFocusedCodeEditor();
      if (!n) {
        this.setShouldAcceptTab(!1);
        return;
      }
      if (this._reactiveStorageService.applicationUserPersistentStorage.cppInCmdF === !0 && this.isFindActive(n) && this.suggestion.value !== void 0) {
        this.setShouldAcceptTab(!0);
        return;
      }
      if (!n.getModel()) {
        this.setShouldAcceptTab(!1);
        return;
      }
      if (this.hasMultipleLinesSelection() && !this.isInVimNonInsertMode()) {
        this.setShouldAcceptTab(!1);
        return;
      }
      if (this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.isShowingImportSuggestion()) {
        this.setShouldAcceptTab(!0);
        return;
      }
      if (this.shouldTabInsteadOfAccepting()) {
        this.setShouldAcceptTab(!1);
        return;
      }
      const r = this.suggestion.value !== void 0,
        s = this._cursorPredictionService.isShowingCursorPrediction(n),
        o = this._cursorPredictionService.isShowingCursorPredictionForDifferentFile(n);
      this.setShouldAcceptTab(r || s || o);
    }
    formatSnoozedTimeRemaining(t) {
      const e = Date.now(),
        n = this.getSnoozeDuration() ?? 0,
        i = Math.max(0, t + n - e),
        r = Math.floor(i / (1e3 * 60 * 60)),
        s = Math.floor(i % (1e3 * 60 * 60) / (1e3 * 60)),
        o = Math.floor(i % (1e3 * 60) / 1e3);
      return r > 0 ? `${r}h ${s}m` : `${s}m ${o}s`;
    }
    _renderSnoozeButtons(t) {
      const e = document.createElement("div");
      e.classList.add("cpp-status-bar-hover-element");
      const n = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed !== void 0,
        i = this._reactiveStorageService.applicationUserPersistentStorage.cppEnabled,
        r = document.createElement("div");
      r.style.display = "flex", r.style.alignItems = "center", r.style.gap = "8px", r.style.opacity = i || n ? "1" : "0.5", r.style.pointerEvents = i || n ? "auto" : "none";
      const s = document.createElement("div");
      s.style.display = "flex", s.style.alignItems = "center", s.style.gap = "2px";
      const o = document.createElement("a");
      if (o.href = "#", o.textContent = n ? "Unsnooze" : "Snooze", o.onclick = a => {
        a.preventDefault(), n ? this._commandService.executeCommand("editor.cpp.unsnooze") : this._commandService.executeCommand("editor.cpp.snooze");
      }, s.appendChild(o), n || s.appendChild(this._createTooltipIcon("Temporarily disable Cursor Tab suggestions for a specified duration. You can unsnooze at any time.")), r.appendChild(s), n) {
        const a = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed,
          l = this.getSnoozeDuration();
        if (a !== void 0 && l !== void 0) {
          const c = this.formatSnoozedTimeRemaining(a),
            u = document.createElement("span");
          u.textContent = `(${c} remaining)`, u.style.color = "var(--vscode-descriptionForeground)", u.style.fontSize = "0.9em", u.style.fontVariantNumeric = "tabular-nums", r.appendChild(u);
          const d = al(),
            h = d.setInterval(() => {
              const p = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed;
              if (p === void 0) {
                d.clearInterval(h);
                return;
              }
              const f = Date.now(),
                g = this.getSnoozeDuration() ?? 0;
              if (Math.max(0, p + g - f) === 0) {
                this.unsnoozeCpp(), d.clearInterval(h);
                return;
              }
              const b = this.formatSnoozedTimeRemaining(p);
              u.textContent = `(${b} remaining)`;
            }, 1e3);
          t.add({
            dispose: () => d.clearInterval(h)
          });
        }
      }
      return e.appendChild(r), e;
    }