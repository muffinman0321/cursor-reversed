async registerEditorListenersToEditor(e) {
      const t = e.getId();
      if (!this.editorListeners.has(t)) {
        this.editorListeners.set(t, [e.onDidDispose(() => {
          this.editorListeners.get(t)?.forEach(n => n.dispose()), this.editorListeners.delete(t), this.clearModelListenersForEditor(t), this._editorScopedTabKeys.delete(t);
        })]);
        try {
          this.editorListeners.has(t) || this.editorListeners.set(t, []), this.editorListeners.get(t).push(e.onDidBlurEditorText(() => {
            this.rejectAndResetAllCppSuggestions({
              removeGreens: !0,
              abortAll: !0,
              skipMultidiff: !0
            }), this.numberOfClearedSuggestionsSinceLastAccept = 0;
          }));
          const n = new gLp(e, this._languageFeaturesService.signatureHelpProvider);
          this.editorListeners.get(t).push(n), n !== void 0 && this.editorListeners.get(t).push(n.onChangedHints(r => {
            const s = this._cppTypeService.getRelevantParameterHints(e);
            this._cppTypeService.onChangedParameterHints(e, r), s.length === 0 && r !== void 0 && this.fireCppSuggestionDebounced(e, TC.ParameterHints);
          }));
          const i = e.getModel();
          i !== null && (await this.registerModelListenerToEditorModel(e, i)), this.editorListeners.has(t) || this.editorListeners.set(t, []), this.editorListeners.get(t).push(e.onDidChangeModel(() => {
            const r = e.getModel();
            r !== null && this.registerModelListenerToEditorModel(e, r);
          })), this.editorListeners.has(t) || this.editorListeners.set(t, []), this.editorListeners.get(t).push(e.onDidChangeCursorPosition(r => {
            const s = this._codeEditorService.getActiveCodeEditor();
            if (s !== e && !this.isReferenceFocused(e, s) && !this.isFindFocused(e)) return;
            this.lastCursorMovementWasCursorPrediction = r.source === L_n, r.source === L_n && this.addToCursorPredictionsAcceptedSinceLastEdit(e, r.position);
            const o = e.getModel();
            if (o !== null && this.getCurrentSuggestion() === void 0 && this.didShowGreenHighlights && (this.didShowGreenHighlights = !1, this.clearDecorationsSlowEnumeratesAllDecorations()), r.source === "cpp-peek" || r.source === "cpp-next-suggestion" || r.source === "cpp-revert" || r.source === L_n) return;
            if (r.reason === 2 && r.source === "modelChange") return;
            this.usingFusedCursorPredictionModel() && (this.displayFusedCursorPredictionOnceReady = void 0, this.activeNextActionId = void 0, this._cursorPredictionService.clearCursorPrediction());
            const a = e.getModel()?.uri;
            if (a === void 0 || (this.updateRecentDiagnostics(a, r.position), this.holdDownAbortController?.abort(), this.holdDownAbortController = void 0, r.source === "restoreState")) return;
            let u = this._markerService.read({
              resource: a
            }).filter(h => [ac.Error, ac.Warning].includes(h.severity) && Math.abs(h.startLineNumber - r.position.lineNumber) <= j5a).filter(h => h.severity === ac.Error && Math.abs(h.startLineNumber - r.position.lineNumber) <= 1);
            if (this.persistentStorage().cppEnabled === !0) {
              const h = e.getSelection();
              if (h === null) return;
              const p = this.getCurrentSuggestion();
              let g = !1;
              if (o === null) return;
              if (p === void 0) this.clearDecorationsFast();else {
                const y = {
                  range: o.getDecorationRange(p.decorationId),
                  id: p.decorationId
                };
                if (y === void 0 || y.range === null) return;
                const w = {
                  ...y.range,
                  endColumn: 1e4,
                  startLineNumber: p.startingSuggestionRange.startLineNumber,
                  startColumn: p.startingSuggestionRange.startColumn
                };
                g = !!(y.range !== null && h.intersectRanges(w)), g || (this.markEditAsRejected(e, !1), this.rejectAndResetAllCppSuggestions(), this._cursorPredictionService.maybeShowHintLineWidget());
              }
              if (!this.streams.find(b => b.modelId === o.id && b.modelVersion === o.getVersionId() && b.position !== void 0 && b.position.equals(r.position)) && !g) if ((u.length > 0 || Jsw) && this.lastLine !== r.position.lineNumber) this.fireCppSuggestionDebounced(e, TC.LinterErrors);else {
                const b = this.lastLine === r.position.lineNumber,
                  y = this.hasRejectedTooManySuggestions(),
                  w = this.isUserReadingCode();
                !b && !y && !w ? this.fireCppSuggestionDebounced(e, TC.LineChange) : $B("[Cpp] Suppressed cursor movement trigger. Conditions (all should be false to trigger):", JSON.stringify({
                  linesAreTheSame: b,
                  hasRejectedTooManySuggestions: y,
                  isUserReadingCode: w
                }));
              }
              this.lastLine = r.position.lineNumber;
            }
            this.persistentStorage().cppAutoImportEnabled && this.showNearLocationLintErrorsToImportPredictionService({
              editor: e,
              uri: a,
              source: "onDidChangeCursorPosition"
            });
          })), this.registerRecentlyViewedFilesInfoListenersToEditor(e);
        } catch (n) {
          console.error("Cpp: error", n);
        }
      }
    }
    addToCursorPredictionsAcceptedSinceLastEdit(e, t) {
      const n = e.getModel()?.uri,
        i = e.getModel()?.getVersionId();
      n !== void 0 && i !== void 0 && (this.cursorPredictionsAcceptedSinceLastEdit = [...this.cursorPredictionsAcceptedSinceLastEdit, {
        uri: n,
        modelVersion: i,
        position: t
      }]);
    }
    hasRejectedTooManySuggestions() {
      return this.numberOfClearedSuggestionsSinceLastAccept > (this.persistentStorage().cppConfig?.maxNumberOfClearedSuggestionsSinceLastAccept ?? 20);
    }
    isUserReadingCode() {
      return this.lastEditTime === void 0 || Date.now() - this.lastEditTime >= 6e4;
    }
    registerRecentlyViewedFilesInfoListenersToEditor(e) {
      const t = e.getId(),
        n = this.persistentStorage().cppConfig?.excludeRecentlyViewedFilesPatterns ?? [];
      this.editorListeners.has(t) || this.editorListeners.set(t, []), this.editorListeners.get(t).push(e.onDidFocusEditorText(() => {
        const i = e.getModel();
        if (i == null) return;
        const r = this._workspaceContextService.asRelativePath(i.uri),
          s = [ft.file, ft.inMemory, ft.vscodeNotebookCell, ft.vscodeFileResource, ft.vscodeRemote, ft.vscodeRemoteResource, ft.vscodeManagedRemoteResource];
        if (this._cursorIgnoreService.shouldBlockUriFromReading(i.uri) || !Wp(e) || n.some(l => r.includes(l)) || !s.some(l => FP(i.uri, l))) return;
        const a = e.getVisibleRanges(),
          c = i.uri;
        this.recentlyViewedFilesInfo.set(c, {
          visibleRanges: a,
          lastViewedAt: Date.now()
        }), this.persistentStorage().cppAutoImportEnabled && this.showNearLocationLintErrorsToImportPredictionService({
          editor: e,
          uri: c,
          source: "onDidFocusEditorText"
        });
      })), this.editorListeners.has(t) || this.editorListeners.set(t, []), this.editorListeners.get(t).push(e.onDidScrollChange(() => {
        const i = e.getModel(),
          r = i?.uri;
        if (i == null || r == null) return;
        const s = this._workspaceContextService.asRelativePath(r),
          o = [ft.file, ft.inMemory, ft.vscodeNotebookCell, ft.vscodeFileResource, ft.vscodeRemote, ft.vscodeRemoteResource, ft.vscodeManagedRemoteResource];
        !Wp(e) || n.some(a => s.includes(a)) || !o.some(a => FP(r, a)) || this.recentlyViewedFilesInfo.set(r, {
          visibleRanges: e.getVisibleRanges(),
          lastViewedAt: Date.now()
        });
      }));
    }
    async fireOnCacheMiss(e, t, n, i, r) {
      t !== null ? await this.fireCppSuggestionDebouncedDiffHistory(e, t, TC.Typing, i) : await this.formatDiffHistory(e, t, n, i);
    }
    async triggerCppIfLintErrorComesUp(e, t, n, i, r, s) {
      const o = this._workspaceContextService.asRelativePath(n?.uri ?? Ae.file("")),
        a = new AbortController();
      this.triggerCppOnLintErrorAbortControllers.set(o, a);
      let c = !1;
      a.signal.addEventListener("abort", () => {
        c = !0;
      }, {
        once: !0
      });
      for (let l = 0; l < r / 50; l++) {
        if (await new Promise(g => setTimeout(g, 50)), c) return;
        const u = this._markerService.read({
            resource: n.uri
          }),
          h = t.getPosition();
        if (h === null) return;
        if (u.filter(g => g.severity === ac.Error && Math.abs(g.startLineNumber - h.lineNumber) <= 1).length > 0) {
          this.fireCppSuggestionFromTrigger(n.uri, t, TC.LinterErrors);
          break;
        }
      }
    }
    async continueModelChangeListener(e, t, n, i, r = {
      removeGreens: !0
    }, s) {
      if (this.shouldSkipCppBecauseFileIsTooLarge(n)) return;
      const o = async () => {
        await this.formatDiffHistory(e, t, n, i), mIe.get(t)?.update();
      };
      this.lastCursorMovementWasCursorPrediction = !1;
      const a = this.getCurrentSuggestion();
      if (a !== void 0) {
        const h = n.getDecorationRange(a.decorationId);
        if (h !== null) {
          const g = n.getValueInRange(h).replace(/\r\n/g, `
`),
            f = a.replaceText.replace(/\r\n/g, `
`);
          if (g === f) return a.nextActionId !== void 0 ? (this.displayNextActionIfAvailable(t, n, {
            nextActionId: a.nextActionId,
            originalText: a.originalText,
            replaceText: a.replaceText,
            requestId: a.requestId
          }), this.clearSuggestions(!0)) : this.clearSuggestions(), o();
        }
      }
      const c = () => {
        const h = this.getCurrentSuggestion();
        if (h === void 0) return;
        const p = n.getDecorationRange(h.decorationId);
        if (p === null) return;
        const g = n.getDecorationOptions(h.decorationId);
        if (g === null || p.startLineNumber <= (t.getPosition()?.lineNumber ?? 0)) return;
        const f = {
          ...p,
          startLineNumber: p.startLineNumber - 1
        };
        n.changeDecorations(v => {
          v.removeDecoration(h.decorationId);
          const b = v.addDecoration(f, g);
          this.updateSuggestionState({
            decorationId: b
          });
        });
      };
      if (this.isOnShortestEditPath({
        event: e,
        model: n
      }, s)) return AGm(e.changes) && c(), o();
      const u = this.isGuaranteedCacheMiss(e);
      if (this.markEditAsRejected(t, !0), this.rejectAndResetAllCppSuggestions({
        removeGreens: !1,
        abortAll: u
      }), (!this.persistentStorage().cppAutoImportEnabled || !this._importPredictionService.isShowingImportSuggestion()) && this.allowCppTriggerInComments(t)) {
        const h = this.suggestionsCache.popCacheHit(n);
        if (h !== void 0) return this.logCppTime(h), this.displayCppSuggestion(t, n, h), o();
      }
      await this.fireOnCacheMiss(e, t, n, i, r);
    }
    isGuaranteedCacheMiss(e) {
      return e.changes.some(t => t.text.includes(`
`) || t.rangeLength > 0);
    }
    logCppTime(e) {
      const t = performance.now() + performance.timeOrigin - e.suggestionTriggerTime,
        n = performance.now() - (this.lastStart ?? 0);
      this._metricsService.distribution({
        stat: "cppclient.time_since_start",
        value: t
      }), this._metricsService.distribution({
        stat: "cppclient.time_since_trigger",
        value: n
      });
    }
    onCommentLine(e, t) {
      const n = e.getPosition();
      if (n === null) return;
      const i = n.lineNumber;
      return t.getLineContent(i).trim().startsWith("//");
    }
    getPreviousModelValue(e) {
      const t = this.cachedModelValuesKey(e);
      return this.cachedPreviousModelValues.get(t);
    }
    async registerModelListenerToEditorModel(e, t) {
      if (this.shouldSkipCppBecauseFileIsTooLarge(t)) return;
      if (this._cursorIgnoreService.shouldBlockUriFromReading(t.uri)) {
        const c = this._cursorIgnoreService.shouldIgnoreUriSync(t.uri);
        if (!(c && "source" in c && typeof c.source == "string" && c.source.includes("still loading"))) return;
      }
      const i = this._workspaceContextService.asRelativePath(t?.uri ?? Ae.file(""));
      if ((await this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.GetModelValue, {
        relativePath: i
      })) === void 0) {
        let c;
        if (t.uri.scheme === "vscode-notebook-cell") {
          const l = t.getEOL(),
            u = this.getNotebookCellInfo(t, e, l);
          u !== null && (c = u.cellValues.join(l));
        } else c = t.isDisposed() ? void 0 : t.getValue();
        c !== void 0 && (await this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.InitModel, {
          relativePath: i,
          currentModelValue: c,
          modelVersion: t.getVersionId()
        }));
      }
      if (!t || t.uri.scheme !== "vscode-notebook-cell" && t.uri.scheme !== "file" && t.uri.scheme !== "vscode-remote" && t.uri.scheme !== "untitled" || t.isDisposed()) return;
      this.clearModelListenersForEditor(e.getId());
      const r = [t.onDidChangeContent(async c => {
          this.lastStart = performance.now();
          const l = t.getEOL();
          if (this.lastEditTime = Date.now(), !(this.modelListeners.has(i) && this.modelListeners.get(i).size > 1 && e.getId() !== this._codeEditorService.getActiveCodeEditor()?.getId()) && (this.cursorPredictionsAcceptedSinceLastEdit = [], this.suggestionsCache.addEditAndUpdateCachedSuggestions(c, t), this.triggerCppOnLintErrorAbortControllers.get(i)?.abort(), this.persistentStorage().cppEnabled !== !1)) {
            if (this.persistentStorage().cppAutoImportEnabled && (this._importPredictionService.markFileAsUpdated(t.uri), c.changes.length === 1 && c.changes[0].text.length > 20 && c.changes[0].text.length < 5e3)) {
              const u = c.changes[0],
                h = u.text.split(`
`),
                p = {
                  startLineNumber: u.range.startLineNumber,
                  startColumn: u.range.startColumn,
                  endLineNumber: u.range.endLineNumber + h.length - 1,
                  endColumn: h.length === 1 ? u.range.endColumn + h[0].length : h[h.length - 1].length
                };
              this._importPredictionService.handleNewGreens(t, [p]), this.showNearLocationLintErrorsToImportPredictionService({
                editor: e,
                uri: t.uri,
                source: "onDidChangeContent"
              });
            }
            if (mIe.get(e)?.setChangesSinceLastUpdate(!0), this.dontTriggerCppBecauseChangeIsFromCpp === !0) {
              const u = this.getPreviousModelValue(t);
              if (await this.formatDiffHistory(c, e, t, l), this.dontTriggerCppBecauseChangeIsFromCpp = !1, this.getCurrentSuggestion() !== void 0) return;
              this.triggerCppIfLintErrorComesUp(c, e, t, l, 2e3, u);
              return;
            }
            this.isAllowedCpp() && this.isCppEnabledForEditor(e) && this.disableAndHideCopilotSuggestion(e), this.continueModelChangeListener(c, e, t, l);
          }
        })],
        s = pP.get(e);
      s && (r.push(this._cppTypeService.registerSuggestListener(e, t, i, s, () => {
        this.fireCppSuggestionDebounced(e, TC.LspSuggestions);
      })), r.push(this._cppTypeService.registerCancelListener(e, t, i, s))), this.modelListeners.has(i) || this.modelListeners.set(i, new Map());
      const o = this.modelListeners.get(i),
        a = e.getId();
      o?.has(a) || o?.set(a, []), o?.get(a)?.push(...r), this.persistentStorage().cppAutoImportEnabled && o?.get(a)?.push(this._markerService.onMarkerChanged(async c => {
        this._codeEditorService.getActiveCodeEditor()?.getId() === e.getId() && c.some(l => l.toString() === t.uri.toString()) && this.showNearLocationLintErrorsToImportPredictionService({
          editor: e,
          uri: t.uri,
          source: "onMarkerChanged"
        });
      }));
    }
    shouldSkipCppBecauseFileIsTooLarge(e) {
      return e.getValueLength() > $5a;
    }
    triggerCppSuggestion(e, t) {
      this.fireCppSuggestionDebounced(e, t, !0);
    }
    fireCppSuggestionDebounced(e, t, n = !1) {
      if (!e) return;
      const i = e.getModel(),
        r = i?.uri;
      if (!r || this.shouldSkipCppBecauseFileIsTooLarge(i)) return;
      const {
        requestIdsToCancel: s,
        ...o
      } = this.debouncer.runRequest();
      this.streams.forEach(c => {
        s.includes(c.generationUUID) && c.abortController.abort();
      });
      const a = e.getSelection();
      a !== null && !this.isFindFocused(e) && !n && (a.startLineNumber !== a.endLineNumber || a.startColumn !== a.endColumn) || this.fireCppSuggestionFromTrigger(r, e, t, void 0, void 0, {
        ...o,
        modelVersion: i.getVersionId(),
        modelId: i.id,
        position: e.getPosition() ?? void 0,
        permitSelection: n
      });
    }
    async fireCppSuggestionDebouncedDiffHistory(e, t, n, i) {
      if (!t) return;
      const r = t.getModel(),
        s = r?.uri;
      if (!s || this.shouldSkipCppBecauseFileIsTooLarge(r)) return;
      const o = t.getSelection();
      if (o !== null && (o.startLineNumber !== o.endLineNumber || o.startColumn !== o.endColumn)) return;
      const {
        requestIdsToCancel: a,
        ...c
      } = this.debouncer.runRequest();
      this.streams.forEach(l => {
        a.includes(l.generationUUID) && l.abortController.abort();
      }), await this.formatDiffHistory(e, t, r, i), !r.isDisposed() && this.getCurrentSuggestion() === void 0 && this.fireCppSuggestionFromTrigger(s, t, n, void 0, void 0, {
        ...c,
        modelVersion: r.getVersionId(),
        modelId: r.id,
        position: t.getPosition() ?? void 0
      });
    }
    async fireCppSuggestionFromTrigger(e, t, n, i, r, s) {
      if (!this.isCppEnabled(t)) {
        this.reallowCopilotIfWePreviousHidCopilotSuggestions();
        return;
      }
      const o = t.getModel();
      if (o === null || this.shouldSkipCppBecauseFileIsTooLarge(o)) return;
      if (this.getCurrentSuggestion() !== void 0 && n !== TC.LinterErrors && n !== TC.CursorPrediction && n !== TC.LspSuggestions) {
        mIe.get(t)?.update();
        return;
      }
      let a;
      try {
        if (this.streams.length > this.maxConcurrentCppRequests && this.isDev) {
          const b = performance.now() + performance.timeOrigin;
          $B(`[Cpp] stream debug info: Too many streams (${this.streams.length}) streams (now: ${b})`, JSON.stringify(this.streams.map(y => ({
            uuid: y.generationUUID,
            source: y.source,
            startTime: y.startTime
          })), null, 2)), this._aiAssertService.assert(this.streams.length <= this.maxConcurrentCppRequests, `The size of cppService this.streams is too big! ${this.streams.length}`);
        }
        for (; this.streams.length >= this.maxConcurrentCppRequests;) this.streams.shift()?.abortController.abort();
        let c,
          l,
          u,
          h,
          p,
          g = r !== void 0 ? this.multidiffRestStreams.get(r) : void 0,
          f = this.streams.find(b => b.generationUUID === r);
        s !== void 0 ? (c = s.abortController, a = s.generationUUID, l = s.startTime, u = s.modelVersion, h = s.modelId, p = s.position, this.streams.push({
          ...s,
          source: n
        })) : g && f !== void 0 ? (c = f.abortController, a = f.generationUUID, l = f.startTime, u = f.modelVersion, h = f.modelId, p = f.position) : (a = zn(), c = new AbortController(), l = performance.now() + performance.timeOrigin, u = o.getVersionId(), h = o.id, p = t.getPosition() ?? void 0, this.streams.push({
          startTime: l,
          generationUUID: a,
          abortController: c,
          source: n,
          modelVersion: u,
          modelId: h,
          position: p
        })), this.latestGenerationUUID = a;
        let v = !1;
        if (c.signal.addEventListener("abort", () => {
          v = !0, this.streams = this.streams.filter(b => b.generationUUID !== a);
        }, {
          once: !0
        }), v) return;
        await this.immediatelyFireCppFromTrigger(e, t, c, a, l, n, {
          overridePosition: i
        });
      } catch {
        this.streams = this.streams.filter(l => l.generationUUID !== a);
      }
    }
    isCppEnabled(e) {
      return this.isAllowedCpp() && this.isCppEnabledForEditor(e);
    }
    async immediatelyFireCppFromTrigger(e, t, n, i, r, s, o) {
      if (this._reactiveStorageService.applicationUserPersistentStorage.oneTimeSettings.shouldDisableGithubCopilot === !0) try {
        const p = this._configurationService.getValue("github.copilot");
        p !== null && typeof p == "object" && p.enable?.["*"] === !0 && this._commandService.executeCommand("github.copilot.toggleCopilot");
      } finally {
        this._reactiveStorageService.setApplicationUserPersistentStorage("oneTimeSettings", "shouldDisableGithubCopilot", !1);
      }
      this.disableAndHideCopilotSuggestion(t);
      const a = t.getModel();
      if (a === null || this.shouldSkipCppBecauseFileIsTooLarge(a)) return;
      const c = a.getValue(),
        l = a.getVersionId();
      try {
        await this.executeBeforeTabFileReadHook(e.fsPath, c, i);
      } catch (p) {
        if (p instanceof uTt) return;
      }
      const u = o?.overridePosition ?? t.getPosition();
      if (u === null || c === void 0) {
        this.reallowCopilotIfWePreviousHidCopilotSuggestions();
        return;
      }
      if (this.usingFusedCursorPredictionModel() && this._cursorPredictionService.isShowingCursorPrediction(t) && s !== TC.CursorPrediction && s !== TC.LineChange || !this.allowCppTriggerInComments(t, u) && s !== TC.CursorPrediction || this.overlapsInlineDiff(e, u.lineNumber, {
        onlyCheckCurrentlyGenerating: !0
      }) || this.shouldNotTriggerFromInlineDiffReject) return;
      const {
        success: h
      } = await this.runCpp({
        uri: e,
        editor: t,
        position: u,
        abortController: n,
        generationUUID: i,
        modelValue: c,
        modelVersion: l,
        context: {
          startOfCpp: r
        },
        source: s
      });
      h ? this.disableAndHideCopilotSuggestion(t) : (this.latestGenerationUUID === i && this.reallowCopilotIfWePreviousHidCopilotSuggestions(), this.streams = this.streams.filter(p => p.generationUUID !== i));
    }
    allowCppTriggerInComments(e, t) {
      if (this._reactiveStorageService.applicationUserPersistentStorage.cppTriggerInComments === !1) {
        const n = e.getModel();
        if (n === null) return !0;
        const i = n.getValue(),
          r = t ?? e.getPosition();
        if (r === null || i === void 0) return $B("[Cpp] Bad Case: position or modelValue is undefined"), !0;
        if (n.getLineContent(r.lineNumber).trim() === "") {
          let o = r.lineNumber - 1,
            a = r.lineNumber + 1;
          for (; o > 0 && n.getLineContent(o).trim() === "";) o--;
          for (; a <= n.getLineCount() && n.getLineContent(a).trim() === "";) a++;
          const c = o > 0 ? n.getTokenTypeAtPosition_DANGEROUS_BECAUSE_COSTS_1_MS(new Yn(o, n.getLineMaxColumn(o))) : null,
            l = a <= n.getLineCount() ? n.getTokenTypeAtPosition_DANGEROUS_BECAUSE_COSTS_1_MS(new Yn(a, 1)) : null;
          if (c === 1 && l === 1) return !1;
        } else if (n.getTokenTypeAtPosition_DANGEROUS_BECAUSE_COSTS_1_MS(r) === 1) return !1;
      }
      return !0;
    }
    usingFusedCursorPredictionModel() {
      return !!this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel;
    }
    overlapsInlineDiff(e, t, {
      onlyCheckCurrentlyGenerating: n
    }) {
      const i = this._inlineDiffService.inlineDiffs.nonReactive();
      if (i === void 0) return !1;
      const r = this._aiService.inprogressAIGenerations.value.map(s => s.generationUUID);
      return i.some(s => {
        if (n && !r.includes(s.generationUUID)) return !1;
        const o = t >= s.currentRange.startLineNumber && t <= s.currentRange.endLineNumberExclusive,
          a = Sl.isEqual(s.uri, e) || e.fsPath === s.uri.fsPath;
        return o && a;
      });
    }
    getModelValueAfterChange(e, t, n) {
      try {
        const i = new osw("sample-path", e.getValue()),
          r = new oDr(t.startLineNumber, t.startColumn, t.endLineNumberInclusive, t.endColumn).asZeroIndexed();
        return i.applyChange(new asw(n, r, "sample-path", new Date())), i.content;
      } catch (i) {
        return console.error("Cpp: error", i), "<ERRORED>";
      }
    }
    updateRecentDiagnostics(e, t) {
      const n = this._markerService.read({
        resource: e
      });
      let i,
        r = this.filterLinterErrors(n).map(a => ({
          message: a.message,
          relatedInformation: a.relatedInformation ?? [],
          source: a.source,
          severity: UMr(a.severity),
          uri: e.toString(),
          range: {
            startPosition: {
              line: nm(a.startLineNumber),
              column: nm(a.startColumn)
            },
            endPosition: {
              line: nm(a.endLineNumber),
              column: nm(a.endColumn)
            }
          }
        }));
      r.length > 0 && (r = r.filter((a, c, l) => c === l.findIndex(u => u.range.startPosition.line === a.range.startPosition.line && u.range.startPosition.column === a.range.startPosition.column && u.range.endPosition.line === a.range.endPosition.line && u.range.endPosition.column === a.range.endPosition.column && u.message === a.message)), i = new mN({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(e),
        errors: r,
        fileContents: void 0
      }));
      const s = i;
      s !== void 0 && s.errors.length > 0 && this.recentDiagnostics.push(...s.errors.filter(a => a.range !== void 0).map(a => ({
        errors: [{
          ...a,
          source: "",
          uri: e.toString(),
          relatedInformation: a.relatedInformation,
          severity: a.severity ?? I6e.UNSPECIFIED,
          range: {
            startPosition: {
              line: nm(a.range?.startPosition?.line || 0),
              column: nm(a.range?.startPosition?.column || 0)
            },
            endPosition: {
              line: nm(a.range?.endPosition?.line || 0),
              column: nm(a.range?.endPosition?.column || 0)
            }
          }
        }],
        timestamp: Date.now()
      }))), this.recentDiagnostics.sort((a, c) => c.timestamp - a.timestamp), this.recentDiagnostics = this.recentDiagnostics.filter((a, c, l) => c === l.findIndex(u => u.errors[0].range.startPosition.line === a.errors[0].range.startPosition.line && u.errors[0].range.startPosition.column === a.errors[0].range.startPosition.column && u.errors[0].range.endPosition.line === a.errors[0].range.endPosition.line && u.errors[0].range.endPosition.column === a.errors[0].range.endPosition.column && u.errors[0].message === a.errors[0].message && u.errors[0].uri === a.errors[0].uri));
      const o = n.map(a => ({
        message: a.message,
        relatedInformation: LGm(a.relatedInformation),
        source: a.source,
        uri: e.toString(),
        range: {
          startPosition: {
            line: nm(a.startLineNumber),
            column: nm(a.startColumn)
          },
          endPosition: {
            line: nm(a.endLineNumber),
            column: nm(a.endColumn)
          }
        }
      }));
      this.recentDiagnostics = this.recentDiagnostics.filter(a => o.some(c => c.message === a.errors[0].message && c.uri === a.errors[0].uri && c.range.startPosition.line === a.errors[0].range.startPosition.line && c.range.startPosition.column === a.errors[0].range.startPosition.column && c.range.endPosition.line === a.errors[0].range.endPosition.line && c.range.endPosition.column === a.errors[0].range.endPosition.column)), this.recentDiagnostics = this.recentDiagnostics.filter(a => Date.now() - a.timestamp < 1e3 * 20), this.recentDiagnostics = this.recentDiagnostics.slice(0, Math.min(this.recentDiagnostics.length, 10));
    }
    getRecentAndNearLocationLinterErrors(e, t) {
      const n = this._markerService.read({
        resource: e
      });
      let i;
      const r = this.filterLinterErrors(n);
      let o = (t !== void 0 ? [t, ...r.filter(c => c !== t)] : r).map(c => ({
        message: c.message,
        relatedInformation: LGm(c.relatedInformation),
        source: c.source,
        range: {
          startPosition: {
            line: nm(c.startLineNumber),
            column: nm(c.startColumn)
          },
          endPosition: {
            line: nm(c.endLineNumber),
            column: nm(c.endColumn)
          }
        },
        severity: UMr(c.severity),
        uri: e.toString()
      })).slice(0, Xsw);
      const a = Date.now() - 2e4;
      return o.push(...this.recentDiagnostics.filter(c => c.timestamp > a).map(c => c.errors).flat().slice(0, Ysw)), o = o.filter((c, l, u) => l === u.findIndex(h => h.range.startPosition.line === c.range.startPosition.line && h.range.startPosition.column === c.range.startPosition.column && h.range.endPosition.line === c.range.endPosition.line && h.range.endPosition.column === c.range.endPosition.column && h.message === c.message && h.uri === c.uri)), o.length > 0 && (i = new mN({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(e),
        errors: o,
        fileContents: void 0
      })), i;
    }
    showNearLocationLintErrorsToImportPredictionService({
      editor: e,
      uri: t,
      source: n
    }) {
      const i = e.getPosition();
      if (i === null) return;
      const r = this._markerService.read({
        resource: t
      });
      let o = this.filterLinterErrors(r, ac.Warning).filter(a => Math.abs(a.startLineNumber - i.lineNumber) <= j5a);
      this._importPredictionService.handleUpdatedLintErrors({
        openEditor: e,
        uri: t,
        position: i,
        allMarkers: o,
        source: n
      });
    }
    overrideDiffHistory(e) {
      this.overriddenDiffHistory = e;
    }
    async getGlobalDiffTrajectoriesAllowEvalOverride() {
      return !1 ? this.overriddenDiffHistory ? (console.warn("NOTE: Using overridden diff history"), this.overriddenDiffHistory) : this.getCppDiffHistory() : this.getCppDiffHistory();
    }
    async getCppDiffHistory() {
      const e = await this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.CompileGlobalDiffTrajectories, {});
      return e === void 0 ? [] : e;
    }
    debugPrintDiffTrajectories(e) {
      $B("[--------------------------------"), $B("[Diff Trajectories]"), e?.forEach(t => {
        $B(`File: ${t.fileName}`), t.diffHistory.forEach(n => {
          $B(n);
        }), $B("---");
      });
    }
    async getPartialCppRequest({
      editor: e,
      uri: t,
      modelValue: n,
      modelVersion: i,
      position: r,
      source: s,
      shouldRelyOnFileSyncForFile: o
    }) {
      const a = this.getRecentAndNearLocationLinterErrors(t),
        c = e.getModel();
      if (c === null) throw new Error("Model is null");
      const l = c.getEOL();
      let u;
      if (t.scheme === "vscode-notebook-cell" && r !== null ? u = await this.fastCurrentFileInfoForNotebooks(c, e, r, o) : u = await this.fastCurrentFileInfoDoesNotWorkForNotebooks(t, n, r, o, l, i), u !== void 0 && u.cursorPosition !== void 0) {
        const D = !o ? this.truncateCurrentFile(u?.contents ?? "", u.cursorPosition.line, l, c) : u?.contents;
        u.contents = D ?? "";
      }
      if (this._cppDiffingProviderBridgeService.getDiffingProvider() === void 0) throw new Error("Diffing provider is undefined");
      let h;
      const p = performance.now();
      let g;
      const f = this.cachedDiffHistories.get(this.diffHistoryKey(c)) ?? void 0;
      if (f === void 0 || f.monotonicId < this.monotonicallyIncreasingDiffHistoryId) {
        const M = await this.getCppDiffHistory();
        if (M === void 0) throw new Error("Compile Diff Trajectories not registered in extension host");
        g = M, this.monotonicallyIncreasingDiffHistoryId++, this.cachedDiffHistories.set(this.diffHistoryKey(c), {
          diffHistory: g,
          monotonicId: this.monotonicallyIncreasingDiffHistoryId
        });
      } else g = f.diffHistory;
      const v = this._workspaceContextService.asRelativePath(c.uri),
        b = g.find(M => M.fileName === v);
      if (b) {
        const M = b.diffHistory.at(-1);
      }
      h = {
        fileDiffHistories: g,
        diffHistory: [],
        blockDiffPatches: [],
        mergedDiffHistories: []
      };
      const y = performance.now();
      this._metricsService.distribution({
        stat: "cppclient.immediatelyFire.diffHistory",
        value: y - p
      });
      const w = performance.now(),
        E = this.persistentStorage().cppConfig?.enableRvfTracking === !0 ? await this.getAdditionalFilesInfo(e, t) : [],
        x = performance.now();
      this._metricsService.distribution({
        stat: "cppclient.immediatelyFire.additionalFiles",
        value: x - w
      });
      const A = s === TC.ManualTrigger ? yhe.OP : this._reactiveStorageService.applicationUserPersistentStorage.cppControlToken ?? void 0;
      return {
        ...h,
        linterErrors: a,
        currentFile: u,
        additionalFiles: E,
        controlToken: A,
        cppIntentInfo: {
          source: s
        },
        clientTime: Date.now(),
        clientTimezoneOffset: new Date().getTimezoneOffset()
      };
    }
    getOtherFilesRelativePath(e) {
      return e.scheme === ft.vscodeNotebookCell ? this._workspaceContextService.asRelativePath(e) + "#" + e.fragment : this._workspaceContextService.asRelativePath(e);
    }
    getWorktreeRootFromUri(e) {
      try {
        if (!NEe(e)) return;
        const t = e.fsPath;
        if (!t || typeof t != "string") return;
        const n = t.replace(/\\/g, "/"),
          i = tnt.replace(/\\/g, "/") + "/",
          r = n.indexOf(i);
        if (r === -1) return;
        const s = r + i.length;
        if (s >= n.length) return;
        const a = n.substring(s).split("/").filter(p => p.length > 0);
        if (a.length < 2) return;
        const c = a[0],
          l = a[1];
        if (!c || !l) return;
        const u = s + c.length + 1 + l.length;
        return u > n.length ? void 0 : n.substring(0, u);
      } catch {
        return;
      }
    }
    shouldIncludeFileInPrompt(e, t) {
      try {
        const n = this.getWorktreeRootFromUri(e);
        if (t === void 0) return n === void 0;
        if (n === void 0 || typeof t != "string" || typeof n != "string") return !1;
        const i = t.replace(/\\/g, "/").toLowerCase(),
          r = n.replace(/\\/g, "/").toLowerCase();
        return i === r;
      } catch {
        return !0;
      }
    }