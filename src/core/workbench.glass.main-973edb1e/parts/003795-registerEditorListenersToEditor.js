async registerEditorListenersToEditor(t) {
      const e = t.getId();
      if (!this.editorListeners.has(e)) {
        this.editorListeners.set(e, [t.onDidDispose(() => {
          this.editorListeners.get(e)?.forEach(n => n.dispose()), this.editorListeners.delete(e), this.clearModelListenersForEditor(e), this._editorScopedTabKeys.delete(e);
        })]);
        try {
          this.editorListeners.has(e) || this.editorListeners.set(e, []), this.editorListeners.get(e).push(t.onDidBlurEditorText(() => {
            this.rejectAndResetAllCppSuggestions({
              removeGreens: !0,
              abortAll: !0,
              skipMultidiff: !0
            }), this.numberOfClearedSuggestionsSinceLastAccept = 0;
          }));
          const n = new epb(t, this._languageFeaturesService.signatureHelpProvider);
          this.editorListeners.get(e).push(n), n !== void 0 && this.editorListeners.get(e).push(n.onChangedHints(r => {
            const s = this._cppTypeService.getRelevantParameterHints(t);
            this._cppTypeService.onChangedParameterHints(t, r), s.length === 0 && r !== void 0 && this.fireCppSuggestionDebounced(t, YI.ParameterHints);
          }));
          const i = t.getModel();
          i !== null && (await this.registerModelListenerToEditorModel(t, i)), this.editorListeners.has(e) || this.editorListeners.set(e, []), this.editorListeners.get(e).push(t.onDidChangeModel(() => {
            const r = t.getModel();
            r !== null && this.registerModelListenerToEditorModel(t, r);
          })), this.editorListeners.has(e) || this.editorListeners.set(e, []), this.editorListeners.get(e).push(t.onDidChangeCursorPosition(r => {
            const s = this._codeEditorService.getActiveCodeEditor();
            if (s !== t && !this.isReferenceFocused(t, s) && !this.isFindFocused(t)) return;
            this.lastCursorMovementWasCursorPrediction = r.source === Bni, r.source === Bni && this.addToCursorPredictionsAcceptedSinceLastEdit(t, r.position);
            const o = t.getModel();
            if (o !== null && this.getCurrentSuggestion() === void 0 && this.didShowGreenHighlights && (this.didShowGreenHighlights = !1, this.clearDecorationsSlowEnumeratesAllDecorations()), r.source === "cpp-peek" || r.source === "cpp-next-suggestion" || r.source === "cpp-revert" || r.source === Bni) return;
            if (r.reason === 2 && r.source === "modelChange") return;
            this.usingFusedCursorPredictionModel() && (this.displayFusedCursorPredictionOnceReady = void 0, this.activeNextActionId = void 0, this._cursorPredictionService.clearCursorPrediction());
            const a = t.getModel()?.uri;
            if (a === void 0 || (this.updateRecentDiagnostics(a, r.position), this.holdDownAbortController?.abort(), this.holdDownAbortController = void 0, r.source === "restoreState")) return;
            let u = this._markerService.read({
              resource: a
            }).filter(d => [Qu.Error, Qu.Warning].includes(d.severity) && Math.abs(d.startLineNumber - r.position.lineNumber) <= Yuu).filter(d => d.severity === Qu.Error && Math.abs(d.startLineNumber - r.position.lineNumber) <= 1);
            if (this.persistentStorage().cppEnabled === !0) {
              const d = t.getSelection();
              if (d === null) return;
              const h = this.getCurrentSuggestion();
              let p = !1;
              if (o === null) return;
              if (h === void 0) this.clearDecorationsFast();else {
                const b = {
                  range: o.getDecorationRange(h.decorationId),
                  id: h.decorationId
                };
                if (b === void 0 || b.range === null) return;
                const y = {
                  ...b.range,
                  endColumn: 1e4,
                  startLineNumber: h.startingSuggestionRange.startLineNumber,
                  startColumn: h.startingSuggestionRange.startColumn
                };
                p = !!(b.range !== null && d.intersectRanges(y)), p || (this.markEditAsRejected(t, !1), this.rejectAndResetAllCppSuggestions(), this._cursorPredictionService.maybeShowHintLineWidget());
              }
              if (!this.streams.find(_ => _.modelId === o.id && _.modelVersion === o.getVersionId() && _.position !== void 0 && _.position.equals(r.position)) && !p) if ((u.length > 0 || M6x) && this.lastLine !== r.position.lineNumber) this.fireCppSuggestionDebounced(t, YI.LinterErrors);else {
                const _ = this.lastLine === r.position.lineNumber,
                  b = this.hasRejectedTooManySuggestions(),
                  y = this.isUserReadingCode();
                !_ && !b && !y ? this.fireCppSuggestionDebounced(t, YI.LineChange) : QU("[Cpp] Suppressed cursor movement trigger. Conditions (all should be false to trigger):", JSON.stringify({
                  linesAreTheSame: _,
                  hasRejectedTooManySuggestions: b,
                  isUserReadingCode: y
                }));
              }
              this.lastLine = r.position.lineNumber;
            }
            this.persistentStorage().cppAutoImportEnabled && this.showNearLocationLintErrorsToImportPredictionService({
              editor: t,
              uri: a,
              source: "onDidChangeCursorPosition"
            });
          })), this.registerRecentlyViewedFilesInfoListenersToEditor(t);
        } catch (n) {
          console.error("Cpp: error", n);
        }
      }
    }
    addToCursorPredictionsAcceptedSinceLastEdit(t, e) {
      const n = t.getModel()?.uri,
        i = t.getModel()?.getVersionId();
      n !== void 0 && i !== void 0 && (this.cursorPredictionsAcceptedSinceLastEdit = [...this.cursorPredictionsAcceptedSinceLastEdit, {
        uri: n,
        modelVersion: i,
        position: e
      }]);
    }
    hasRejectedTooManySuggestions() {
      return this.numberOfClearedSuggestionsSinceLastAccept > (this.persistentStorage().cppConfig?.maxNumberOfClearedSuggestionsSinceLastAccept ?? 20);
    }
    isUserReadingCode() {
      return this.lastEditTime === void 0 || Date.now() - this.lastEditTime >= 6e4;
    }
    registerRecentlyViewedFilesInfoListenersToEditor(t) {
      const e = t.getId(),
        n = this.persistentStorage().cppConfig?.excludeRecentlyViewedFilesPatterns ?? [];
      this.editorListeners.has(e) || this.editorListeners.set(e, []), this.editorListeners.get(e).push(t.onDidFocusEditorText(() => {
        const i = t.getModel();
        if (i == null) return;
        const r = this._workspaceContextService.asRelativePath(i.uri),
          s = [Mt.file, Mt.inMemory, Mt.vscodeNotebookCell, Mt.vscodeFileResource, Mt.vscodeRemote, Mt.vscodeRemoteResource, Mt.vscodeManagedRemoteResource];
        if (this._cursorIgnoreService.shouldBlockUriFromReading(i.uri) || !Z1(t) || n.some(c => r.includes(c)) || !s.some(c => Ake(i.uri, c))) return;
        const a = t.getVisibleRanges(),
          l = i.uri;
        this.recentlyViewedFilesInfo.set(l, {
          visibleRanges: a,
          lastViewedAt: Date.now()
        }), this.persistentStorage().cppAutoImportEnabled && this.showNearLocationLintErrorsToImportPredictionService({
          editor: t,
          uri: l,
          source: "onDidFocusEditorText"
        });
      })), this.editorListeners.has(e) || this.editorListeners.set(e, []), this.editorListeners.get(e).push(t.onDidScrollChange(() => {
        const i = t.getModel(),
          r = i?.uri;
        if (i == null || r == null) return;
        const s = this._workspaceContextService.asRelativePath(r),
          o = [Mt.file, Mt.inMemory, Mt.vscodeNotebookCell, Mt.vscodeFileResource, Mt.vscodeRemote, Mt.vscodeRemoteResource, Mt.vscodeManagedRemoteResource];
        !Z1(t) || n.some(a => s.includes(a)) || !o.some(a => Ake(r, a)) || this.recentlyViewedFilesInfo.set(r, {
          visibleRanges: t.getVisibleRanges(),
          lastViewedAt: Date.now()
        });
      }));
    }
    async fireOnCacheMiss(t, e, n, i, r) {
      e !== null ? await this.fireCppSuggestionDebouncedDiffHistory(t, e, YI.Typing, i) : await this.formatDiffHistory(t, e, n, i);
    }
    async triggerCppIfLintErrorComesUp(t, e, n, i, r, s) {
      const o = this._workspaceContextService.asRelativePath(n?.uri ?? st.file("")),
        a = new AbortController();
      this.triggerCppOnLintErrorAbortControllers.set(o, a);
      let l = !1;
      a.signal.addEventListener("abort", () => {
        l = !0;
      }, {
        once: !0
      });
      for (let c = 0; c < r / 50; c++) {
        if (await new Promise(p => setTimeout(p, 50)), l) return;
        const u = this._markerService.read({
            resource: n.uri
          }),
          d = e.getPosition();
        if (d === null) return;
        if (u.filter(p => p.severity === Qu.Error && Math.abs(p.startLineNumber - d.lineNumber) <= 1).length > 0) {
          this.fireCppSuggestionFromTrigger(n.uri, e, YI.LinterErrors);
          break;
        }
      }
    }
    async continueModelChangeListener(t, e, n, i, r = {
      removeGreens: !0
    }, s) {
      if (this.shouldSkipCppBecauseFileIsTooLarge(n)) return;
      const o = async () => {
        await this.formatDiffHistory(t, e, n, i), f8e.get(e)?.update();
      };
      this.lastCursorMovementWasCursorPrediction = !1;
      const a = this.getCurrentSuggestion();
      if (a !== void 0) {
        const d = n.getDecorationRange(a.decorationId);
        if (d !== null) {
          const p = n.getValueInRange(d).replace(/\r\n/g, `
`),
            f = a.replaceText.replace(/\r\n/g, `
`);
          if (p === f) return a.nextActionId !== void 0 ? (this.displayNextActionIfAvailable(e, n, {
            nextActionId: a.nextActionId,
            originalText: a.originalText,
            replaceText: a.replaceText,
            requestId: a.requestId
          }), this.clearSuggestions(!0)) : this.clearSuggestions(), o();
        }
      }
      const l = () => {
        const d = this.getCurrentSuggestion();
        if (d === void 0) return;
        const h = n.getDecorationRange(d.decorationId);
        if (h === null) return;
        const p = n.getDecorationOptions(d.decorationId);
        if (p === null || h.startLineNumber <= (e.getPosition()?.lineNumber ?? 0)) return;
        const f = {
          ...h,
          startLineNumber: h.startLineNumber - 1
        };
        n.changeDecorations(g => {
          g.removeDecoration(d.decorationId);
          const _ = g.addDecoration(f, p);
          this.updateSuggestionState({
            decorationId: _
          });
        });
      };
      if (this.isOnShortestEditPath({
        event: t,
        model: n
      }, s)) return pty(t.changes) && l(), o();
      const u = this.isGuaranteedCacheMiss(t);
      if (this.markEditAsRejected(e, !0), this.rejectAndResetAllCppSuggestions({
        removeGreens: !1,
        abortAll: u
      }), (!this.persistentStorage().cppAutoImportEnabled || !this._importPredictionService.isShowingImportSuggestion()) && this.allowCppTriggerInComments(e)) {
        const d = this.suggestionsCache.popCacheHit(n);
        if (d !== void 0) return this.logCppTime(d), this.displayCppSuggestion(e, n, d), o();
      }
      await this.fireOnCacheMiss(t, e, n, i, r);
    }
    isGuaranteedCacheMiss(t) {
      return t.changes.some(e => e.text.includes(`
`) || e.rangeLength > 0);
    }
    logCppTime(t) {
      const e = performance.now() + performance.timeOrigin - t.suggestionTriggerTime,
        n = performance.now() - (this.lastStart ?? 0);
      this._metricsService.distribution({
        stat: "cppclient.time_since_start",
        value: e
      }), this._metricsService.distribution({
        stat: "cppclient.time_since_trigger",
        value: n
      });
    }
    onCommentLine(t, e) {
      const n = t.getPosition();
      if (n === null) return;
      const i = n.lineNumber;
      return e.getLineContent(i).trim().startsWith("//");
    }
    getPreviousModelValue(t) {
      const e = this.cachedModelValuesKey(t);
      return this.cachedPreviousModelValues.get(e);
    }
    async registerModelListenerToEditorModel(t, e) {
      if (this.shouldSkipCppBecauseFileIsTooLarge(e)) return;
      if (this._cursorIgnoreService.shouldBlockUriFromReading(e.uri)) {
        const l = this._cursorIgnoreService.shouldIgnoreUriSync(e.uri);
        if (!(l && "source" in l && typeof l.source == "string" && l.source.includes("still loading"))) return;
      }
      const i = this._workspaceContextService.asRelativePath(e?.uri ?? st.file(""));
      if ((await this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.GetModelValue, {
        relativePath: i
      })) === void 0) {
        let l;
        if (e.uri.scheme === "vscode-notebook-cell") {
          const c = e.getEOL(),
            u = this.getNotebookCellInfo(e, t, c);
          u !== null && (l = u.cellValues.join(c));
        } else l = e.isDisposed() ? void 0 : e.getValue();
        l !== void 0 && (await this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.InitModel, {
          relativePath: i,
          currentModelValue: l,
          modelVersion: e.getVersionId()
        }));
      }
      if (!e || e.uri.scheme !== "vscode-notebook-cell" && e.uri.scheme !== "file" && e.uri.scheme !== "vscode-remote" && e.uri.scheme !== "untitled" || e.isDisposed()) return;
      this.clearModelListenersForEditor(t.getId());
      const r = [e.onDidChangeContent(async l => {
          this.lastStart = performance.now();
          const c = e.getEOL();
          if (this.lastEditTime = Date.now(), !(this.modelListeners.has(i) && this.modelListeners.get(i).size > 1 && t.getId() !== this._codeEditorService.getActiveCodeEditor()?.getId()) && (this.cursorPredictionsAcceptedSinceLastEdit = [], this.suggestionsCache.addEditAndUpdateCachedSuggestions(l, e), this.triggerCppOnLintErrorAbortControllers.get(i)?.abort(), this.persistentStorage().cppEnabled !== !1)) {
            if (this.persistentStorage().cppAutoImportEnabled && (this._importPredictionService.markFileAsUpdated(e.uri), l.changes.length === 1 && l.changes[0].text.length > 20 && l.changes[0].text.length < 5e3)) {
              const u = l.changes[0],
                d = u.text.split(`
`),
                h = {
                  startLineNumber: u.range.startLineNumber,
                  startColumn: u.range.startColumn,
                  endLineNumber: u.range.endLineNumber + d.length - 1,
                  endColumn: d.length === 1 ? u.range.endColumn + d[0].length : d[d.length - 1].length
                };
              this._importPredictionService.handleNewGreens(e, [h]), this.showNearLocationLintErrorsToImportPredictionService({
                editor: t,
                uri: e.uri,
                source: "onDidChangeContent"
              });
            }
            if (f8e.get(t)?.setChangesSinceLastUpdate(!0), this.dontTriggerCppBecauseChangeIsFromCpp === !0) {
              const u = this.getPreviousModelValue(e);
              if (await this.formatDiffHistory(l, t, e, c), this.dontTriggerCppBecauseChangeIsFromCpp = !1, this.getCurrentSuggestion() !== void 0) return;
              this.triggerCppIfLintErrorComesUp(l, t, e, c, 2e3, u);
              return;
            }
            this.isAllowedCpp() && this.isCppEnabledForEditor(t) && this.disableAndHideCopilotSuggestion(t), this.continueModelChangeListener(l, t, e, c);
          }
        })],
        s = oX.get(t);
      s && (r.push(this._cppTypeService.registerSuggestListener(t, e, i, s, () => {
        this.fireCppSuggestionDebounced(t, YI.LspSuggestions);
      })), r.push(this._cppTypeService.registerCancelListener(t, e, i, s))), this.modelListeners.has(i) || this.modelListeners.set(i, new Map());
      const o = this.modelListeners.get(i),
        a = t.getId();
      o?.has(a) || o?.set(a, []), o?.get(a)?.push(...r), this.persistentStorage().cppAutoImportEnabled && o?.get(a)?.push(this._markerService.onMarkerChanged(async l => {
        this._codeEditorService.getActiveCodeEditor()?.getId() === t.getId() && l.some(c => c.toString() === e.uri.toString()) && this.showNearLocationLintErrorsToImportPredictionService({
          editor: t,
          uri: e.uri,
          source: "onMarkerChanged"
        });
      }));
    }
    shouldSkipCppBecauseFileIsTooLarge(t) {
      return t.getValueLength() > quu;
    }
    triggerCppSuggestion(t, e) {
      this.fireCppSuggestionDebounced(t, e, !0);
    }
    fireCppSuggestionDebounced(t, e, n = !1) {
      if (!t) return;
      const i = t.getModel(),
        r = i?.uri;
      if (!r || this.shouldSkipCppBecauseFileIsTooLarge(i)) return;
      const {
        requestIdsToCancel: s,
        ...o
      } = this.debouncer.runRequest();
      this.streams.forEach(l => {
        s.includes(l.generationUUID) && l.abortController.abort();
      });
      const a = t.getSelection();
      a !== null && !this.isFindFocused(t) && !n && (a.startLineNumber !== a.endLineNumber || a.startColumn !== a.endColumn) || this.fireCppSuggestionFromTrigger(r, t, e, void 0, void 0, {
        ...o,
        modelVersion: i.getVersionId(),
        modelId: i.id,
        position: t.getPosition() ?? void 0,
        permitSelection: n
      });
    }
    async fireCppSuggestionDebouncedDiffHistory(t, e, n, i) {
      if (!e) return;
      const r = e.getModel(),
        s = r?.uri;
      if (!s || this.shouldSkipCppBecauseFileIsTooLarge(r)) return;
      const o = e.getSelection();
      if (o !== null && (o.startLineNumber !== o.endLineNumber || o.startColumn !== o.endColumn)) return;
      const {
        requestIdsToCancel: a,
        ...l
      } = this.debouncer.runRequest();
      this.streams.forEach(c => {
        a.includes(c.generationUUID) && c.abortController.abort();
      }), await this.formatDiffHistory(t, e, r, i), !r.isDisposed() && this.getCurrentSuggestion() === void 0 && this.fireCppSuggestionFromTrigger(s, e, n, void 0, void 0, {
        ...l,
        modelVersion: r.getVersionId(),
        modelId: r.id,
        position: e.getPosition() ?? void 0
      });
    }
    async fireCppSuggestionFromTrigger(t, e, n, i, r, s) {
      if (!this.isCppEnabled(e)) {
        this.reallowCopilotIfWePreviousHidCopilotSuggestions();
        return;
      }
      const o = e.getModel();
      if (o === null || this.shouldSkipCppBecauseFileIsTooLarge(o)) return;
      if (this.getCurrentSuggestion() !== void 0 && n !== YI.LinterErrors && n !== YI.CursorPrediction && n !== YI.LspSuggestions) {
        f8e.get(e)?.update();
        return;
      }
      let a;
      try {
        if (this.streams.length > this.maxConcurrentCppRequests && this.isDev) {
          const _ = performance.now() + performance.timeOrigin;
          QU(`[Cpp] stream debug info: Too many streams (${this.streams.length}) streams (now: ${_})`, JSON.stringify(this.streams.map(b => ({
            uuid: b.generationUUID,
            source: b.source,
            startTime: b.startTime
          })), null, 2)), this._aiAssertService.assert(this.streams.length <= this.maxConcurrentCppRequests, `The size of cppService this.streams is too big! ${this.streams.length}`);
        }
        for (; this.streams.length >= this.maxConcurrentCppRequests;) this.streams.shift()?.abortController.abort();
        let l,
          c,
          u,
          d,
          h,
          p = r !== void 0 ? this.multidiffRestStreams.get(r) : void 0,
          f = this.streams.find(_ => _.generationUUID === r);
        s !== void 0 ? (l = s.abortController, a = s.generationUUID, c = s.startTime, u = s.modelVersion, d = s.modelId, h = s.position, this.streams.push({
          ...s,
          source: n
        })) : p && f !== void 0 ? (l = f.abortController, a = f.generationUUID, c = f.startTime, u = f.modelVersion, d = f.modelId, h = f.position) : (a = xi(), l = new AbortController(), c = performance.now() + performance.timeOrigin, u = o.getVersionId(), d = o.id, h = e.getPosition() ?? void 0, this.streams.push({
          startTime: c,
          generationUUID: a,
          abortController: l,
          source: n,
          modelVersion: u,
          modelId: d,
          position: h
        })), this.latestGenerationUUID = a;
        let g = !1;
        if (l.signal.addEventListener("abort", () => {
          g = !0, this.streams = this.streams.filter(_ => _.generationUUID !== a);
        }, {
          once: !0
        }), g) return;
        await this.immediatelyFireCppFromTrigger(t, e, l, a, c, n, {
          overridePosition: i
        });
      } catch {
        this.streams = this.streams.filter(c => c.generationUUID !== a);
      }
    }
    isCppEnabled(t) {
      return this.isAllowedCpp() && this.isCppEnabledForEditor(t);
    }
    async immediatelyFireCppFromTrigger(t, e, n, i, r, s, o) {
      if (this._reactiveStorageService.applicationUserPersistentStorage.oneTimeSettings.shouldDisableGithubCopilot === !0) try {
        const h = this._configurationService.getValue("github.copilot");
        h !== null && typeof h == "object" && h.enable?.["*"] === !0 && this._commandService.executeCommand("github.copilot.toggleCopilot");
      } finally {
        this._reactiveStorageService.setApplicationUserPersistentStorage("oneTimeSettings", "shouldDisableGithubCopilot", !1);
      }
      this.disableAndHideCopilotSuggestion(e);
      const a = e.getModel();
      if (a === null || this.shouldSkipCppBecauseFileIsTooLarge(a)) return;
      const l = a.getValue(),
        c = a.getVersionId();
      try {
        await this.executeBeforeTabFileReadHook(t.fsPath, l, i);
      } catch (h) {
        if (h instanceof sYt) return;
      }
      const u = o?.overridePosition ?? e.getPosition();
      if (u === null || l === void 0) {
        this.reallowCopilotIfWePreviousHidCopilotSuggestions();
        return;
      }
      if (this.usingFusedCursorPredictionModel() && this._cursorPredictionService.isShowingCursorPrediction(e) && s !== YI.CursorPrediction && s !== YI.LineChange || !this.allowCppTriggerInComments(e, u) && s !== YI.CursorPrediction || this.overlapsInlineDiff(t, u.lineNumber, {
        onlyCheckCurrentlyGenerating: !0
      }) || this.shouldNotTriggerFromInlineDiffReject) return;
      const {
        success: d
      } = await this.runCpp({
        uri: t,
        editor: e,
        position: u,
        abortController: n,
        generationUUID: i,
        modelValue: l,
        modelVersion: c,
        context: {
          startOfCpp: r
        },
        source: s
      });
      d ? this.disableAndHideCopilotSuggestion(e) : (this.latestGenerationUUID === i && this.reallowCopilotIfWePreviousHidCopilotSuggestions(), this.streams = this.streams.filter(h => h.generationUUID !== i));
    }
    allowCppTriggerInComments(t, e) {
      if (this._reactiveStorageService.applicationUserPersistentStorage.cppTriggerInComments === !1) {
        const n = t.getModel();
        if (n === null) return !0;
        const i = n.getValue(),
          r = e ?? t.getPosition();
        if (r === null || i === void 0) return QU("[Cpp] Bad Case: position or modelValue is undefined"), !0;
        if (n.getLineContent(r.lineNumber).trim() === "") {
          let o = r.lineNumber - 1,
            a = r.lineNumber + 1;
          for (; o > 0 && n.getLineContent(o).trim() === "";) o--;
          for (; a <= n.getLineCount() && n.getLineContent(a).trim() === "";) a++;
          const l = o > 0 ? n.getTokenTypeAtPosition_DANGEROUS_BECAUSE_COSTS_1_MS(new rr(o, n.getLineMaxColumn(o))) : null,
            c = a <= n.getLineCount() ? n.getTokenTypeAtPosition_DANGEROUS_BECAUSE_COSTS_1_MS(new rr(a, 1)) : null;
          if (l === 1 && c === 1) return !1;
        } else if (n.getTokenTypeAtPosition_DANGEROUS_BECAUSE_COSTS_1_MS(r) === 1) return !1;
      }
      return !0;
    }
    usingFusedCursorPredictionModel() {
      return !!this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel;
    }
    overlapsInlineDiff(t, e, {
      onlyCheckCurrentlyGenerating: n
    }) {
      const i = this._inlineDiffService.inlineDiffs.nonReactive();
      if (i === void 0) return !1;
      const r = this._aiService.inprogressAIGenerations.value.map(s => s.generationUUID);
      return i.some(s => {
        if (n && !r.includes(s.generationUUID)) return !1;
        const o = e >= s.currentRange.startLineNumber && e <= s.currentRange.endLineNumberExclusive,
          a = Iu.isEqual(s.uri, t) || t.fsPath === s.uri.fsPath;
        return o && a;
      });
    }
    getModelValueAfterChange(t, e, n) {
      try {
        const i = new UOx("sample-path", t.getValue()),
          r = new vio(e.startLineNumber, e.startColumn, e.endLineNumberInclusive, e.endColumn).asZeroIndexed();
        return i.applyChange(new jOx(n, r, "sample-path", new Date())), i.content;
      } catch (i) {
        return console.error("Cpp: error", i), "<ERRORED>";
      }
    }
    updateRecentDiagnostics(t, e) {
      const n = this._markerService.read({
        resource: t
      });
      let i,
        r = this.filterLinterErrors(n).map(a => ({
          message: a.message,
          relatedInformation: a.relatedInformation ?? [],
          source: a.source,
          severity: bio(a.severity),
          uri: t.toString(),
          range: {
            startPosition: {
              line: vg(a.startLineNumber),
              column: vg(a.startColumn)
            },
            endPosition: {
              line: vg(a.endLineNumber),
              column: vg(a.endColumn)
            }
          }
        }));
      r.length > 0 && (r = r.filter((a, l, c) => l === c.findIndex(u => u.range.startPosition.line === a.range.startPosition.line && u.range.startPosition.column === a.range.startPosition.column && u.range.endPosition.line === a.range.endPosition.line && u.range.endPosition.column === a.range.endPosition.column && u.message === a.message)), i = new rF({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(t),
        errors: r,
        fileContents: void 0
      }));
      const s = i;
      s !== void 0 && s.errors.length > 0 && this.recentDiagnostics.push(...s.errors.filter(a => a.range !== void 0).map(a => ({
        errors: [{
          ...a,
          source: "",
          uri: t.toString(),
          relatedInformation: a.relatedInformation,
          severity: a.severity ?? ktt.UNSPECIFIED,
          range: {
            startPosition: {
              line: vg(a.range?.startPosition?.line || 0),
              column: vg(a.range?.startPosition?.column || 0)
            },
            endPosition: {
              line: vg(a.range?.endPosition?.line || 0),
              column: vg(a.range?.endPosition?.column || 0)
            }
          }
        }],
        timestamp: Date.now()
      }))), this.recentDiagnostics.sort((a, l) => l.timestamp - a.timestamp), this.recentDiagnostics = this.recentDiagnostics.filter((a, l, c) => l === c.findIndex(u => u.errors[0].range.startPosition.line === a.errors[0].range.startPosition.line && u.errors[0].range.startPosition.column === a.errors[0].range.startPosition.column && u.errors[0].range.endPosition.line === a.errors[0].range.endPosition.line && u.errors[0].range.endPosition.column === a.errors[0].range.endPosition.column && u.errors[0].message === a.errors[0].message && u.errors[0].uri === a.errors[0].uri));
      const o = n.map(a => ({
        message: a.message,
        relatedInformation: bty(a.relatedInformation),
        source: a.source,
        uri: t.toString(),
        range: {
          startPosition: {
            line: vg(a.startLineNumber),
            column: vg(a.startColumn)
          },
          endPosition: {
            line: vg(a.endLineNumber),
            column: vg(a.endColumn)
          }
        }
      }));
      this.recentDiagnostics = this.recentDiagnostics.filter(a => o.some(l => l.message === a.errors[0].message && l.uri === a.errors[0].uri && l.range.startPosition.line === a.errors[0].range.startPosition.line && l.range.startPosition.column === a.errors[0].range.startPosition.column && l.range.endPosition.line === a.errors[0].range.endPosition.line && l.range.endPosition.column === a.errors[0].range.endPosition.column)), this.recentDiagnostics = this.recentDiagnostics.filter(a => Date.now() - a.timestamp < 1e3 * 20), this.recentDiagnostics = this.recentDiagnostics.slice(0, Math.min(this.recentDiagnostics.length, 10));
    }
    getRecentAndNearLocationLinterErrors(t, e) {
      const n = this._markerService.read({
        resource: t
      });
      let i;
      const r = this.filterLinterErrors(n);
      let o = (e !== void 0 ? [e, ...r.filter(l => l !== e)] : r).map(l => ({
        message: l.message,
        relatedInformation: bty(l.relatedInformation),
        source: l.source,
        range: {
          startPosition: {
            line: vg(l.startLineNumber),
            column: vg(l.startColumn)
          },
          endPosition: {
            line: vg(l.endLineNumber),
            column: vg(l.endColumn)
          }
        },
        severity: bio(l.severity),
        uri: t.toString()
      })).slice(0, A6x);
      const a = Date.now() - 2e4;
      return o.push(...this.recentDiagnostics.filter(l => l.timestamp > a).map(l => l.errors).flat().slice(0, x6x)), o = o.filter((l, c, u) => c === u.findIndex(d => d.range.startPosition.line === l.range.startPosition.line && d.range.startPosition.column === l.range.startPosition.column && d.range.endPosition.line === l.range.endPosition.line && d.range.endPosition.column === l.range.endPosition.column && d.message === l.message && d.uri === l.uri)), o.length > 0 && (i = new rF({
        relativeWorkspacePath: this._workspaceContextService.asRelativePath(t),
        errors: o,
        fileContents: void 0
      })), i;
    }
    showNearLocationLintErrorsToImportPredictionService({
      editor: t,
      uri: e,
      source: n
    }) {
      const i = t.getPosition();
      if (i === null) return;
      const r = this._markerService.read({
        resource: e
      });
      let o = this.filterLinterErrors(r, Qu.Warning).filter(a => Math.abs(a.startLineNumber - i.lineNumber) <= Yuu);
      this._importPredictionService.handleUpdatedLintErrors({
        openEditor: t,
        uri: e,
        position: i,
        allMarkers: o,
        source: n
      });
    }
    overrideDiffHistory(t) {
      this.overriddenDiffHistory = t;
    }
    async getGlobalDiffTrajectoriesAllowEvalOverride() {
      return !1 ? this.overriddenDiffHistory ? (console.warn("NOTE: Using overridden diff history"), this.overriddenDiffHistory) : this.getCppDiffHistory() : this.getCppDiffHistory();
    }
    async getCppDiffHistory() {
      const t = await this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.CompileGlobalDiffTrajectories, {});
      return t === void 0 ? [] : t;
    }
    debugPrintDiffTrajectories(t) {
      QU("[--------------------------------"), QU("[Diff Trajectories]"), t?.forEach(e => {
        QU(`File: ${e.fileName}`), e.diffHistory.forEach(n => {
          QU(n);
        }), QU("---");
      });
    }
    async getPartialCppRequest({
      editor: t,
      uri: e,
      modelValue: n,
      modelVersion: i,
      position: r,
      source: s,
      shouldRelyOnFileSyncForFile: o
    }) {
      const a = this.getRecentAndNearLocationLinterErrors(e),
        l = t.getModel();
      if (l === null) throw new Error("Model is null");
      const c = l.getEOL();
      let u;
      if (e.scheme === "vscode-notebook-cell" && r !== null ? u = await this.fastCurrentFileInfoForNotebooks(l, t, r, o) : u = await this.fastCurrentFileInfoDoesNotWorkForNotebooks(e, n, r, o, c, i), u !== void 0 && u.cursorPosition !== void 0) {
        const I = !o ? this.truncateCurrentFile(u?.contents ?? "", u.cursorPosition.line, c, l) : u?.contents;
        u.contents = I ?? "";
      }
      if (this._cppDiffingProviderBridgeService.getDiffingProvider() === void 0) throw new Error("Diffing provider is undefined");
      let d;
      const h = performance.now();
      let p;
      const f = this.cachedDiffHistories.get(this.diffHistoryKey(l)) ?? void 0;
      if (f === void 0 || f.monotonicId < this.monotonicallyIncreasingDiffHistoryId) {
        const T = await this.getCppDiffHistory();
        if (T === void 0) throw new Error("Compile Diff Trajectories not registered in extension host");
        p = T, this.monotonicallyIncreasingDiffHistoryId++, this.cachedDiffHistories.set(this.diffHistoryKey(l), {
          diffHistory: p,
          monotonicId: this.monotonicallyIncreasingDiffHistoryId
        });
      } else p = f.diffHistory;
      const g = this._workspaceContextService.asRelativePath(l.uri),
        _ = p.find(T => T.fileName === g);
      if (_) {
        const T = _.diffHistory.at(-1);
      }
      d = {
        fileDiffHistories: p,
        diffHistory: [],
        blockDiffPatches: [],
        mergedDiffHistories: []
      };
      const b = performance.now();
      this._metricsService.distribution({
        stat: "cppclient.immediatelyFire.diffHistory",
        value: b - h
      });
      const y = performance.now(),
        S = this.persistentStorage().cppConfig?.enableRvfTracking === !0 ? await this.getAdditionalFilesInfo(t, e) : [],
        k = performance.now();
      this._metricsService.distribution({
        stat: "cppclient.immediatelyFire.additionalFiles",
        value: k - y
      });
      const w = s === YI.ManualTrigger ? Xke.OP : this._reactiveStorageService.applicationUserPersistentStorage.cppControlToken ?? void 0;
      return {
        ...d,
        linterErrors: a,
        currentFile: u,
        additionalFiles: S,
        controlToken: w,
        cppIntentInfo: {
          source: s
        },
        clientTime: Date.now(),
        clientTimezoneOffset: new Date().getTimezoneOffset()
      };
    }
    getOtherFilesRelativePath(t) {
      return t.scheme === Mt.vscodeNotebookCell ? this._workspaceContextService.asRelativePath(t) + "#" + t.fragment : this._workspaceContextService.asRelativePath(t);
    }
    getWorktreeRootFromUri(t) {
      try {
        if (!t9e(t)) return;
        const e = t.fsPath;
        if (!e || typeof e != "string") return;
        const n = e.replace(/\\/g, "/"),
          i = fTt.replace(/\\/g, "/") + "/",
          r = n.indexOf(i);
        if (r === -1) return;
        const s = r + i.length;
        if (s >= n.length) return;
        const a = n.substring(s).split("/").filter(h => h.length > 0);
        if (a.length < 2) return;
        const l = a[0],
          c = a[1];
        if (!l || !c) return;
        const u = s + l.length + 1 + c.length;
        return u > n.length ? void 0 : n.substring(0, u);
      } catch {
        return;
      }
    }
    shouldIncludeFileInPrompt(t, e) {
      try {
        const n = this.getWorktreeRootFromUri(t);
        if (e === void 0) return n === void 0;
        if (n === void 0 || typeof e != "string" || typeof n != "string") return !1;
        const i = e.replace(/\\/g, "/").toLowerCase(),
          r = n.replace(/\\/g, "/").toLowerCase();
        return i === r;
      } catch {
        return !0;
      }
    }