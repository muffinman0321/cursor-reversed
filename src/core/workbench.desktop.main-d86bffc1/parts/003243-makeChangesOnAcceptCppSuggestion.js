async makeChangesOnAcceptCppSuggestion({
      model: e,
      eol: t,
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
      let a = Cnt(e, n);
      if (!a) return {
        type: CF.NotAccepted
      };
      let c = MFt(n.originalText ?? "", t);
      const l = MFt(n.replaceText ?? "", t),
        {
          changes: u
        } = await this._diffingService.wordDiff(c, l);
      if (o) return {
        type: CF.NotAccepted
      };
      const h = async g => {
          this.updateVisibleSuggestionText(i, u, g, e, n.undoRedoGroup, t, n);
          const {
              wordDiffs: f,
              charDiffs: v
            } = ffr(c, l, t),
            y = this.suggestionTypeMap.get(n.decorationId) === ttt.PreviewBox ? f : v;
          return this.updateSuggestionGreenHighlights(e, n, y), this.updateSuggestionState({
            suggestionIsCurrentlyHidden: !1,
            hasBeenSeen: !0
          }), {
            type: CF.AcceptedAll
          };
        },
        p = async g => {
          const f = this.makeEditsForNextWordAccept({
            model: e,
            suggestion: n,
            editor: i,
            changes: u
          });
          if (f.type === CF.NotAccepted) return f;
          if (f.type === CF.AcceptedAll) return await h(g);
          {
            this.updateSuggestionState({
              suggestionIsCurrentlyHidden: !0,
              hasBeenSeen: !0
            });
            const v = e.getValueInRange(g),
              {
                wordDiffs: b,
                charDiffs: y
              } = ffr(c, v, t),
              E = this.suggestionTypeMap.get(n.decorationId) === ttt.PreviewBox ? b : y;
            return this.updateSuggestionGreenHighlights(e, n, E), f;
          }
        };
      return s ? await p(a) : await h(a);
    }
    increaseCppUsage() {
      this._reactiveStorageService.setApplicationUserPersistentStorage("cppShown", e => (e ?? 0) + 1);
    }
    getHiddenSuggestion(e, t) {
      const n = this.getCurrentSuggestion();
      return n === void 0 || !n.suggestionIsCurrentlyHidden ? null : n;
    }
    getVisibleSuggestion() {
      const e = this.getCurrentSuggestion();
      return e === void 0 || e.suggestionIsCurrentlyHidden ? null : e;
    }
    disableAndHideCopilotSuggestion(e) {
      this.editorThatWeHidGhostTextOn !== void 0 && this.unhideCopilotSuggestion(this.editorThatWeHidGhostTextOn), this.editorThatWeHidGhostTextOn = e, F1.get(this.editorThatWeHidGhostTextOn)?.model.get()?.clearCopilotSuggestions(), F1.get(e)?.model.get()?.isHidden.set(!0, void 0);
    }
    unhideCopilotSuggestion(e) {
      F1.get(e)?.model.get()?.isHidden.set(!1, void 0);
    }
    saveEditorSelectionInSuggestion(e, t, n) {
      const i = e.getSelection();
      this.updateSuggestionState({
        editorSelectionBeforePeek: i !== null ? i : void 0
      });
    }
    saveCurrentTextIntoSuggestion(e, t) {
      const n = Cnt(e, t);
      if (n) {
        const i = e.getValueInRange(n),
          r = {
            ...t,
            originalText: i
          };
        return this.updateSuggestionState(r), r;
      }
      return t;
    }
    getEditorCurrentPositionRange(e) {
      const t = e.getPosition();
      return t === null ? null : new K3({
        startLineNumber: t.lineNumber,
        startColumn: t.column,
        endLineNumberInclusive: t.lineNumber,
        endColumn: t.column
      });
    }
    async acceptFullSuggestion(e, t, n, i) {
      return await this.acceptSuggestion(!1, e, t, n, i);
    }
    async acceptNextWordSuggestion(e, t, n) {
      return await this.acceptSuggestion(!0, e, t, n);
    }
    async acceptSuggestion(e, t, n, i, r) {
      let s = !1;
      t?.signal.addEventListener("abort", () => {
        s = !0;
      }, {
        once: !0
      }), i || (i = this.getFocusedCodeEditor() ?? void 0);
      const o = i?.getModel();
      if (!i || !o) return {
        type: CF.NotAccepted
      };
      const a = o.getEOL(),
        c = this.getEditorCurrentPositionRange(i),
        l = this._codeEditorService.getActiveCodeEditor(),
        u = l === i;
      if (!(this.isTextFocusedOrSimilarlyFocused(i, l) || (r === "searchView" || r === "problemsView") && u) || c === null) return {
        type: CF.NotAccepted
      };
      let p = n ?? this.getHiddenSuggestion(o, c);
      if (p === null) return {
        type: CF.NotAccepted
      };
      this._telemetryService.publicLogCapture("cursor.peekcppsuggestion"), this.increaseCppUsage(), p = this.saveCurrentTextIntoSuggestion(o, p), this.saveEditorSelectionInSuggestion(i, o, p);
      const g = await this.makeChangesOnAcceptCppSuggestion({
        model: o,
        eol: a,
        suggestion: p,
        abortController: t,
        onlyAcceptFirstWord: e,
        editor: i
      });
      return s ? {
        type: CF.NotAccepted
      } : (this.disableAndHideCopilotSuggestion(i), g);
    }
    async displayFusedCursorPrediction({
      editor: e,
      model: t,
      fusedCursorPrediction: n,
      oldText: i,
      newText: r
    }) {
      const s = this._workspaceContextService.resolveRelativePath(n.relativePath);
      if (!s) return;
      const o = await this._cursorPredictionService.getMultifileCursorPredictionEditor(s),
        a = o || e,
        l = o?.getModel() || t;
      if (!l) return;
      let u = n.lineNumberOneIndexed;
      const h = e.getPosition(),
        p = Sl.isEqual(t.uri, l.uri);
      if (n.shouldAdjustLineNumber && h && p && u > h.lineNumber) {
        const f = t.getEOL();
        u += r.split(f).length - i.split(f).length;
      }
      if (this.overlapsInlineDiff(l.uri, u, {
        onlyCheckCurrentlyGenerating: !1
      })) return;
      const g = n.shouldRetriggerCpp && i !== r;
      this.abortAllCppRequests(n.requestId), await this._cursorPredictionService.manuallyCreateCursorPrediction({
        editor: a,
        model: l,
        lineNumber: u,
        triggerCppCallback: g ? (f, v, b, y) => {
          this.fireCppSuggestionFromTrigger(f, v, b, y, n.requestId);
        } : null,
        sourceCptRequestId: n.requestId,
        sourceEditor: e,
        predictedUri: s,
        bindingId: n.bindingId
      });
    }
    removeSuggestion() {
      this.suggestion.change(void 0);
    }
    cleanupAfterNextWordSuggestion(e, t) {
      const n = e.getModel();
      if (!n) return;
      const i = this.getEditorCurrentPositionRange(e);
      if (i === null) return;
      const r = this.getHiddenSuggestion(n, i);
      r !== null && this.cppEventLogger.recordPartialAcceptSuggestionEvent(n, r, t);
    }
    cleanupAfterAcceptSuggestion(e, t, n) {
      const i = n?.shouldDisplayFollowup ?? !0;
      this.abortAllCppRequests(t?.requestId);
      const r = this.getEditorCurrentPositionRange(e),
        s = e.getModel();
      if (!s || r === null) return;
      const o = t ?? this.getVisibleSuggestion();
      if (o !== null && (this.lastAcceptedSuggestionDetails = {
        requestId: o.requestId,
        modelVersion: s.getVersionId(),
        modelId: s.id
      }, this.numberOfClearedSuggestionsSinceLastAccept = 0, this.clearSuggestions(this.persistentStorage().cppConfig?.isGhostText && !this.suggestion.value?.immediatelySeen), this.cppEventLogger.recordAcceptSuggestionEvent(s, o), i)) {
        if (o.onAcceptDisplayId !== void 0) {
          const a = this.followupSuggestions.getAndEvictMatchingSuggestion(o.onAcceptDisplayId);
          if (a) {
            this.displayCppSuggestion(e, s, a);
            return;
          }
        }
        o.nextActionId && this.displayNextActionIfAvailable(e, s, {
          nextActionId: o.nextActionId,
          originalText: o.originalText,
          replaceText: o.replaceText,
          requestId: o.requestId
        });
      }
    }
    displayNextActionIfAvailable(e, t, {
      nextActionId: n,
      originalText: i,
      replaceText: r,
      requestId: s
    }) {
      const o = this.previousNextActions.get(n);
      if (!o) {
        this.displayFusedCursorPredictionOnceReady = {
          uri: t.uri,
          fusedCursorPredictionId: n,
          oldText: i,
          newText: r
        };
        return;
      }
      if (o.action === "fusedCursorPrediction") {
        this.displayFusedCursorPrediction({
          editor: e,
          model: t,
          fusedCursorPrediction: o.fusedCursorPrediction,
          oldText: i,
          newText: r
        });
        return;
      } else if (o.action === "nextEdit") this.fireCppSuggestionFromTrigger(t.uri, e, TC.Unknown, void 0, s);else {
        let a = o;
      }
    }
    revertSuggestion(e, t = {
      removeGreens: !0
    }) {
      const n = this.getVisibleSuggestion();
      if (n === null) return;
      const i = e.getModel(),
        r = this.getEditorCurrentPositionRange(e);
      if (!(e === null || e.hasTextFocus() === !1 || i === void 0 || i === null || r === null)) {
        this._telemetryService.publicLogCapture("cursor.revertcppsuggestion"), this.cppEventLogger.recordRejectSuggestionEvent(i, n);
        try {
          this.analyticsService.trackEvent("tab.reject");
        } catch {}
        this.removeAllHighlights(i, t), this.updateSuggestionStateHalfSilently({
          suggestionIsCurrentlyHidden: !0,
          hasBeenSeen: !0,
          editorSelectionBeforePeek: void 0
        }), this.reallowCopilotIfWePreviousHidCopilotSuggestions();
      }
    }
    abortAllCppRequests(e, t) {
      this.streams.forEach(n => {
        t && this.multidiffRestStreams.has(n.generationUUID) || n.generationUUID !== e && n.abortController.abort();
      }), this.streams = this.streams.filter(n => n.generationUUID === e || t && this.multidiffRestStreams.has(n.generationUUID)), this.holdDownAbortController?.abort(), this.holdDownAbortController = void 0;
    }
    rejectSuggestionForTelemetryIfExists(e) {
      const t = this.getCurrentSuggestion();
      if (t === void 0) return;
      const n = e.getModel();
      n != null && (this.cppEventLogger.recordRejectSuggestionEvent(n, t), this._telemetryService.publicLogCapture("cursor.rejectcppsuggestion"));
    }
    rejectAndResetAllCppSuggestions(e = {
      removeGreens: !0,
      abortAll: !0,
      skipMultidiff: !1
    }) {
      e.abortAll && this.abortAllCppRequests(void 0, e.skipMultidiff);
      const t = this._codeEditorService.getActiveCodeEditor();
      t != null && (this.rejectSuggestionForTelemetryIfExists(t), this.revertSuggestion(t, e), this.clearSuggestions(void 0, e));
    }
    clearDecorationsSlowEnumeratesAllDecorations() {
      const e = this._codeEditorService.getActiveCodeEditor(),
        t = e?.getModel();
      if (e == null || t === null || t === void 0) return;
      this.removeAllHighlights(t);
      const n = t.getAllDecorations(),
        i = n.filter(o => o.options.className === MGm || o.options.className === VGm || o.options.className === G5a || o.options.className === Ksw || o.options.className === G5a).map(o => o.id);
      i.length > 0 && t.deltaDecorations(i, []);
      const r = n.filter(o => o.options.description === "cpp-truncation-cache").map(o => o.id);
      r.length > 0 && t.deltaDecorations(r, []), this.truncationCache.delete(t.uri);
      const s = this.getCurrentSuggestion();
      s !== void 0 && s.decorationId !== void 0 && t.deltaDecorations([s.decorationId], []);
    }
    clearDecorationsFast(e = {
      removeGreens: !0
    }) {
      const n = this._codeEditorService.getActiveCodeEditor()?.getModel();
      if (n == null) return;
      const i = this.decIdsThatAreNotInReactiveStorage.green,
        r = Object.values(this.decIdsThatAreNotInReactiveStorage).filter(c => c !== i).flat(),
        s = e.removeGreens ? [...this.extraGreensToRemove, ...i, ...r] : [...r];
      e.removeGreens === !1 ? this.extraGreensToRemove.push(...i) : this.extraGreensToRemove = [], s.length > 0 && n.deltaDecorations(s, []), this.decIdsThatAreNotInReactiveStorage = Object.fromEntries(Object.keys(this.decIdsThatAreNotInReactiveStorage).map(c => [c, []]));
      const o = this.getCurrentSuggestion();
      if (o === void 0) return;
      const a = [o.decorationId];
      a.length > 0 && n.deltaDecorations(a, []);
    }
    clearSuggestions(e, t = {
      removeGreens: !0
    }) {
      e !== !0 && this.clearDecorationsFast(t), this.suggestion.value !== void 0 && (this.numberOfClearedSuggestionsSinceLastAccept += 1), this.suggestion.change(void 0);
    }
    removeAllHighlights(e, t = {
      removeGreens: !0
    }) {
      this.hideCursorHighlight(), t.removeGreens !== !1 && this.clearAllGreenHighlights(e);
    }
    isOnShortestEditPath({
      event: e,
      model: t
    }, n) {
      const i = this._codeEditorService.getActiveCodeEditor();
      if (i == null || i.getModel()?.id !== t.id) return !1;
      const r = this.getCurrentSuggestion();
      if (r === void 0) return !1;
      let s;
      if (n === void 0) {
        const a = this.getPreviousModelValue(t);
        if (a === void 0) return !1;
        s = a;
      } else s = n;
      const o = EKo(s, t.uri);
      return this.editsCacheForWordAccepts.checkChangeExists(e, !0) ? !0 : gsw({
        event: e,
        model: t,
        proposedSuggestion: r,
        previousModelValue: o
      });
    }
    async formatDiffHistory(e, t, n, i) {
      const r = performance.now();
      await this._formatDiffHistoryImpl(e, t, n, i);
      const o = performance.now() - r;
      this._metricsService.distribution({
        stat: "cpp.client.formatDiffHistory",
        value: o
      });
    }
    modelDisposalToken(e) {
      if (e.isDisposed()) return ur.Cancelled;
      let t = this.modelDisposalTokens.get(e.id);
      if (t === void 0) {
        const n = new So(),
          i = e.onWillDispose(() => {
            this.modelDisposalTokens.delete(e.id), i.dispose(), n.dispose(!0);
          });
        t = {
          cts: n,
          listener: i
        }, this.modelDisposalTokens.set(e.id, t);
      }
      return t.cts.token;
    }
    async _formatDiffHistoryImpl(e, t, n, i) {
      if (n.getValueLength() > $5a || n.isDisposed()) return;
      const r = this._everythingProviderService.onlyLocalProvider;
      if (r === void 0) return;
      const s = this.modelDisposalToken(n),
        o = await Pk(r.runCommand(kbe.FormatDiffHistory, {
          uri: n.uri.toString(),
          changes: e.changes,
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
    checkOverlappingSuggestion(e, t) {
      const n = this.getCurrentSuggestion();
      if (n === void 0 || n.uri.toString() !== e.uri.toString()) return null;
      const i = e.getDecorationRange(n.decorationId);
      return i && i.startLineNumber <= t.endLineNumberInclusive && i.endLineNumber >= t.startLineNumber ? n : null;
    }
    async *streamCpp(e, t, n) {
      let i = !1,
        r = !1;
      for (;;) {
        if (e.signal.aborted) return;
        const s = await t.flushCpp(n);
        if (s.type === "failure") throw new Error(s.reason);
        !i && s.modelInfo !== void 0 && (i = !0, yield {
          case: "modelInfo",
          modelInfo: s.modelInfo
        });
        const o = s.buffer;
        for (const a of o) {
          if (a === eow) {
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
            const c = a;
            throw new Error("Unknown flushCppResponse: " + JSON.stringify(a));
          }
        }
        if (r) return;
        await new Promise(a => setTimeout(a, 5));
      }
    }
    async maybeGetSha256Hash(e, t) {
      if (t || Math.random() < (this.persistentStorage().cppConfig?.checkFilesyncHashPercent ?? 0)) return fgt(e);
    }
    async fastCurrentFileInfoForNotebooks(e, t, n, i, r) {
      const s = e.getEOL(),
        o = this.getNotebookCellInfo(e, t, s);
      if (o === null) return;
      const {
        numLinesAddedBefore: a,
        cellValues: c
      } = o;
      let l = 0;
      const u = [0];
      for (const h of c.slice(0, -1)) l += h.split(`
`).length, u.push(l);
      return new JC({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(e.uri),
        contents: c.join(s),
        sha256Hash: i ? await this.maybeGetSha256Hash(c.join(s), this.isDev) : void 0,
        selection: void 0,
        cursorPosition: new L6({
          line: n.lineNumber - 1 + a,
          column: n.column - 1
        }),
        languageId: "",
        fileVersion: r,
        cellStartLines: u,
        workspaceRootPath: this._workspaceContextService.getWorkspaceFolder(e.uri)?.uri.fsPath,
        lineEnding: s
      });
    }
    async fastCurrentFileInfoDoesNotWorkForNotebooks(e, t, n, i, r, s) {
      if (e.scheme !== ft.aiChat && n !== null) return new JC({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(e),
        contents: t,
        sha256Hash: i ? await this.maybeGetSha256Hash(t, this.isDev) : void 0,
        cursorPosition: new L6({
          line: n.lineNumber - 1,
          column: n.column - 1
        }),
        selection: void 0,
        languageId: "",
        fileVersion: s,
        workspaceRootPath: this._workspaceContextService.getWorkspaceFolder(e)?.uri.fsPath,
        lineEnding: r
      });
    }
    async fastPeriodicallyReloadCppConfig() {
      Date.now() - this.lastReloadConfigTimestamp > 1e3 * 60 && (await this.loadCppConfigIncludingHandlingProAccess(), this.debouncer.setDebouncingDurations(this.getNewDebounceDurations()), this._importPredictionService.handleNewImportPredictionConfig());
    }
    async loadCppConfigIncludingHandlingProAccess() {
      this.lastReloadConfigTimestamp = Date.now(), await this.keepCppModelStateUpdated();
      const t = await (await this.aiClient()).cppConfig(new Aji({
        supportsCpt: !0,
        model: this.persistentStorage().cppModel ?? ""
      }));
      this._applyConfig(t), this._cursorCredsService.setGeoCppBackendUrl(t.geoCppBackendUrl);
    }
    async forceApplyCppConfig() {
      const t = await (await this.aiClient()).cppConfig(new Aji({}));
      this._applyConfig(t);
    }
    maybeUnsetModelSelectionOnce() {
      (this.persistentStorage().hasResetModelOnce === !1 || this.persistentStorage().hasResetModelOnce === void 0) && (this._reactiveStorageService.setApplicationUserPersistentStorage("cppModel", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasResetModelOnce", !0));
    }
    async _applyConfig(e) {
      const t = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.shouldLetUserEnableCppEvenIfNotPro;
      this.persistentStorage().cppEnabled === !0 && e.shouldLetUserEnableCppEvenIfNotPro === !1 && t === !0 && Ygo(this._cursorAuthenticationService.membershipType()) === !1 && this.showingCppUpsell.change(!0), this.maybeUnsetModelSelectionOnce(), this._reactiveStorageService.setApplicationUserPersistentStorage("cppConfig", e), this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.SetEnableCppWhitespaceDiffHistoryMode, {
        enabled: e.useWhitespaceDiffHistory
      }), this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.SetEnableCppIncludeUnchangedLines, {
        enabled: e.includeUnchangedLines
      }), this._cppTypeService.setSuggestionHintsConfig(e.suggestionHintConfig);
    }
    async getCppReport() {
      const e = this._cppDiffingProviderBridgeService.getDiffingProvider();
      if (e !== void 0) return await e.getCppReport();
    }
    async handleTabAction(e) {
      if (!this.isHandlingTabAccept) {
        this.isHandlingTabAccept = !0;
        try {
          if (this.persistentStorage().cppEnabled !== !0) return;
          let t = this.getFocusedCodeEditor();
          if (t || (t = this._codeEditorService.getActiveCodeEditor()), !t || !now(e) && this.hasMultipleLinesSelection() && !this.isInVimNonInsertMode() || this.persistentStorage().cppAutoImportEnabled && t !== null && this._importPredictionService.maybeAcceptShownImport(t)) return;
          this.goToFileVisibleKey.reset(), this.codePreviewVisibleKey.reset();
          const n = this.suggestion.value;
          if (n !== void 0 && !this._cursorPredictionService.tabToLineBeforeAcceptingCpp(n.source)) {
            if (!this.shouldTabInsteadOfAccepting()) {
              this.dontTriggerCppBecauseChangeIsFromCpp = !0;
              const i = await this.acceptFullSuggestion(this.holdDownAbortController, void 0, t, e);
              if (t !== null) {
                const r = i.type !== CF.NotAccepted;
                this.cleanupAfterAcceptSuggestion(t, n, {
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
                const c = r.getDecorationRange(a.decorationId);
                return c !== null && c.intersectRanges({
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
                const c = await this.acceptFullSuggestion(this.holdDownAbortController, a, i ?? void 0);
                if (i !== null) {
                  const l = c.type !== CF.NotAccepted;
                  this.cleanupAfterAcceptSuggestion(i, a, {
                    shouldDisplayFollowup: l
                  }), l && this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.showCorrectUI(i);
                }
              } catch (c) {
                console.error(c);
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
    setShouldAcceptTab(e) {
      this.shouldAcceptTabContextKey.set(e);
      for (const t of this._codeEditorService.listCodeEditors()) {
        const n = t.getId();
        let i = this._editorScopedTabKeys.get(n);
        i || (i = t.contextKeyService.createKey(H5a, e), this._editorScopedTabKeys.set(n, i)), i.set(e);
      }
    }
    updateShouldAcceptTabContextKey() {
      if (!this.boundToTab) {
        this.setShouldAcceptTab(!0);
        return;
      }
      const e = this._contextKeyService.getContextKeyValue(b0t.key) ?? !1,
        t = this._contextKeyService.getContextKeyValue(mn.focus.key) ?? !1;
      if (e && !t) {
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
    formatSnoozedTimeRemaining(e) {
      const t = Date.now(),
        n = this.getSnoozeDuration() ?? 0,
        i = Math.max(0, e + n - t),
        r = Math.floor(i / (1e3 * 60 * 60)),
        s = Math.floor(i % (1e3 * 60 * 60) / (1e3 * 60)),
        o = Math.floor(i % (1e3 * 60) / 1e3);
      return r > 0 ? `${r}h ${s}m` : `${s}m ${o}s`;
    }
    _renderSnoozeButtons(e) {
      const t = document.createElement("div");
      t.classList.add("cpp-status-bar-hover-element");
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
          c = this.getSnoozeDuration();
        if (a !== void 0 && c !== void 0) {
          const l = this.formatSnoozedTimeRemaining(a),
            u = document.createElement("span");
          u.textContent = `(${l} remaining)`, u.style.color = "var(--vscode-descriptionForeground)", u.style.fontSize = "0.9em", u.style.fontVariantNumeric = "tabular-nums", r.appendChild(u);
          const h = ua(),
            p = h.setInterval(() => {
              const g = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed;
              if (g === void 0) {
                h.clearInterval(p);
                return;
              }
              const f = Date.now(),
                v = this.getSnoozeDuration() ?? 0;
              if (Math.max(0, g + v - f) === 0) {
                this.unsnoozeCpp(), h.clearInterval(p);
                return;
              }
              const y = this.formatSnoozedTimeRemaining(g);
              u.textContent = `(${y} remaining)`;
            }, 1e3);
          e.add({
            dispose: () => h.clearInterval(p)
          });
        }
      }
      return t.appendChild(r), t;
    }