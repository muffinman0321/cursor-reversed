var QGm = !1,
  pan = QGm ? console.log : () => {},
  z5a = QGm ? console.error : () => {},
  pow = async (e, t, n, i) => {
    (await t.exists(e)) && (await n.open(e, {
      openToSide: i?.inNewTab ?? !1,
      editorOptions: {
        revealIfVisible: !0,
        revealIfOpened: !0,
        source: SR.USER,
        preserveFocus: !0
      },
      fromUserGesture: !0
    }));
  },
  ODt = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(), this._reactiveStorageService = e, this._workspaceContextService = t, this._instantiationService = n, this._codeEditorService = i, this._textModelService = r, this._statusbarService = s, this.cppEventLogger = o, this._cursorPredictionBadHeuristics = a, this._fileService = c, this._openerService = l, this._editorGroupsService = u, this._contextKeyService = h, this._aiService = p, this._inlineDiffService = g, this._storageService = f, this._onDidChangePreviewVisibility = this._register(new be()), this.onDidChangePreviewVisibility = this._onDidChangePreviewVisibility.event, this._isPreviewVisible = !1, this.recentlyRejectedPredictions = new Map(), this._hadJustTriggered = !1, this.previousCursorPositions = [], this.editorListeners = this._register(new fo()), this.overlayWidgetFadeTimeoutId = void 0, this.retriggerCppOnAccept = !1, this.gutterSymbolDecorationId = void 0, this.destinationHighlightDecorationId = void 0, this.monotonicallyIncreasingPredictionIdCounter = 1, this.currentlyClearingPrediction = !1, this.goBackIndicatorDisplayCount = 0, this.MAX_GO_BACK_INDICATOR_DISPLAYS = 2, this.acceptedJumpsPerRequestId = new ug(20), this.cursorPrediction = this._register(new vv(void 0)), this.outOfRangeIndicatorEditorIdMap = new Map(), this.shouldMockCursorPrediction = this._register(Rh(this._storageService, "shouldMockCursorPrediction")), this.tabPredictionGoToFileVisibleKey = Hti.bindTo(this._contextKeyService), this.tabPredictionCodePreviewVisibleKey = Wti.bindTo(this._contextKeyService), this.aiServerBackendClient = this._instantiationService.createInstance(fb, {
        service: tEe
      }), this._register(Yt(ua(), On.RESIZE, () => {
        this.clearPredictionOnAllEditors();
      })), this._register(this._codeEditorService.onCodeEditorRemove(v => {
        const b = this.getOutOfRangeIndicator(v);
        b !== void 0 && (b.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(v.getId())), this.editorListeners.deleteAndDispose(v.getId());
        const y = this.cursorPrediction.value;
        y && v.getModel() && Sl.isEqual(v.getModel().uri, y.uri) && this.clearPrediction({
          editor: v,
          registerReject: !0
        });
      })), this._register(this._fileService.onDidFilesChange(v => this.onDidFilesChange(v)));
    }
    aiClient() {
      return this.aiServerBackendClient.get();
    }
    clearCursorPrediction(e) {
      const t = this._codeEditorService.getActiveCodeEditor();
      if (t) {
        const n = e?.registerReject ?? !0;
        this.clearPrediction({
          editor: t,
          registerReject: n
        });
      }
    }
    onDidFilesChange(e) {
      const t = this.cursorPrediction.value;
      t && e.contains(t.uri, 2) && this.clearPredictionForDeletedFile(t);
    }
    set hadJustTriggered(e) {
      this._hadJustTriggered = e, e || (this.previousCursorPositions = []);
    }
    get hadJustTriggered() {
      return this._hadJustTriggered;
    }
    persistentStorage() {
      return this._reactiveStorageService.applicationUserPersistentStorage;
    }
    async maybeAcceptCursorPrediction({
      event: e,
      triggerCppCallback: t
    }) {
      const n = this.cursorPrediction.value;
      if (n === void 0) return;
      const i = n.lineNumber;
      let r,
        s = !1;
      const o = this._codeEditorService.getActiveCodeEditor();
      if (o && o.getModel() && Sl.isEqual(o.getModel().uri, n.uri)) r = o;else {
        s = !0;
        const c = this._editorGroupsService.groups.find(l => l.activeEditor?.resource && Sl.isEqual(l.activeEditor.resource, n.uri));
        if (r = c?.activeEditorPane?.getControl(), !c || !r) {
          await pow(n.uri, this._fileService, this._openerService, {
            inNewTab: !1
          });
          const l = this._editorGroupsService.groups.find(u => u.activeEditor?.resource && Sl.isEqual(u.activeEditor.resource, n.uri));
          if (r = l?.activeEditorPane?.getControl(), !l || !r) {
            pan("[CURSOR PREDICTION] Failed to open predicted file");
            return;
          }
        }
      }
      const a = r.getModel();
      if (a && Sl.isEqual(a.uri, n.uri)) {
        if (this.shouldTabInsteadOfAccepting(r, a)) return;
        const c = Math.max(1, a.getLineFirstNonWhitespaceColumn(i)),
          l = r.getPosition();
        if (l && this.previousCursorPositions.push({
          position: l,
          prediction: xl(n)
        }), r.hasTextFocus() || r.focus(), r.setPosition({
          lineNumber: i,
          column: c
        }, L_n), r.revealLineInCenterIfOutsideViewport(i), e.stopPropagation(), e.stopImmediatePropagation(), e.preventDefault(), this.hadJustTriggered = !0, this.clearPrediction({
          editor: r,
          registerReject: !1
        }), this.cppEventLogger.recordAcceptCursorPredictionEvent(a, n), n.sourceCptRequestId) {
          const u = this.acceptedJumpsPerRequestId.get(n.sourceCptRequestId) ?? 0;
          this.acceptedJumpsPerRequestId.set(n.sourceCptRequestId, u + 1);
        }
        s && this.goBackIndicatorDisplayCount < this.MAX_GO_BACK_INDICATOR_DISPLAYS && (this.getOrCreateOutOfRangeIndicator(r, void 0, !0).show(), this.goBackIndicatorDisplayCount++), this.retriggerCppOnAccept && t?.(a.uri, r, TC.CursorPrediction, void 0, n.sourceCptRequestId), this.retriggerCppOnAccept = !1;
      }
    }
    isInVimNonInsertMode() {
      const e = this._statusbarService.getViewModel();
      for (const t of [...e.getEntries(0), ...e.getEntries(1)]) if (t.id === "vscodevim.vim.primary" && !["INSERT"].some(n => (t.container.textContent ?? "").includes(n))) return !0;
      return !1;
    }
    shouldTabInsteadOfAccepting(e, t) {
      if (this.isInVimNonInsertMode() || this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel) return !1;
      const n = e.getPosition()?.lineNumber;
      return n === void 0 ? !1 : t.getLineFirstNonWhitespaceColumn(n) === 0;
    }
    overlapsInlineDiff(e, t) {
      const n = this._inlineDiffService.inlineDiffs.nonReactive();
      if (n === void 0) return !1;
      const i = this._aiService.inprogressAIGenerations.value.map(r => r.generationUUID);
      return n.some(r => {
        const s = i.includes(r.generationUUID),
          o = t >= r.currentRange.startLineNumber && t <= r.currentRange.endLineNumberExclusive,
          a = Sl.isEqual(r.uri, e) || e.fsPath === r.uri.fsPath;
        return s && o && a;
      });
    }
    async clearPrediction({
      editor: e,
      onlyRemoveOverlayWidget: t,
      registerReject: n
    }) {
      const i = this.cursorPrediction.value;
      if (i !== void 0) {
        this.tabPredictionGoToFileVisibleKey.set(!1), this.tabPredictionCodePreviewVisibleKey.set(!1), this.currentlyClearingPrediction = !0;
        try {
          if (this.overlayWidget?.dispose(), this.overlayWidget = void 0, t === !0) return;
          const r = e.getModel();
          if (r !== null && Sl.isEqual(r.uri, i.uri)) r.deltaDecorations([i.decorationId], []), this.gutterSymbolDecorationId !== void 0 && (r.deltaDecorations([this.gutterSymbolDecorationId], []), this.gutterSymbolDecorationId = void 0), this.destinationHighlightDecorationId !== void 0 && (r.deltaDecorations([this.destinationHighlightDecorationId], []), this.destinationHighlightDecorationId = void 0), n && i !== void 0 && (this.cppEventLogger.recordRejectCursorPredictionEvent(r, i), this.recordRejectedPrediction(i.uri, i.lineNumber));else {
            const o = await this._textModelService.createModelReference(i.uri);
            try {
              const a = o.object.textEditorModel;
              a.deltaDecorations([i.decorationId], []), n && i !== void 0 && (this.cppEventLogger.recordRejectCursorPredictionEvent(a, i), this.recordRejectedPrediction(i.uri, i.lineNumber));
            } finally {
              o.dispose();
            }
          }
          this.hintWidget && (this.hintWidget.dispose(), this.hintWidget = void 0);
          const s = this.getOutOfRangeIndicator(e);
          s && (s.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(e.getId())), this.cursorPrediction.change(void 0);
        } catch (r) {
          z5a("[CURSOR PREDICTION] error clearing prediction", r);
        } finally {
          this.currentlyClearingPrediction = !1;
        }
      }
    }
    clearPredictionForDeletedFile(e) {
      this.currentlyClearingPrediction = !0;
      try {
        this.tabPredictionGoToFileVisibleKey.set(!1), this.tabPredictionCodePreviewVisibleKey.set(!1), this.overlayWidget && (this.overlayWidget.dispose(), this.overlayWidget = void 0), this.hintWidget && (this.hintWidget.dispose(), this.hintWidget = void 0);
        for (const t of this._codeEditorService.listCodeEditors()) {
          const n = this.getOutOfRangeIndicator(t);
          n && !Sl.isEqual(t.getModel()?.uri, e.uri) && (n.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(t.getId()));
        }
        this.cursorPrediction.change(void 0), pan("[CURSOR PREDICTION] Successfully cleared prediction for deleted file");
      } catch (t) {
        z5a("[CURSOR PREDICTION] Error clearing prediction for deleted file:", t);
      } finally {
        this.currentlyClearingPrediction = !1;
      }
    }
    hideWidgetsIfConflictsWithCppSuggestion(e, t) {
      const n = this.cursorPrediction.value;
      if (n === void 0) return;
      const i = e.getModel();
      i !== null && Sl.isEqual(i.uri, n.uri) && n.lineNumber >= t.startLineNumber && n.lineNumber < t.endLineNumberExclusive && (this.clearPrediction({
        editor: e,
        onlyRemoveOverlayWidget: !0,
        registerReject: !1
      }), this.hintWidget?.hide());
    }
    maybeShowHintLineWidget() {
      this.cursorPrediction.value === void 0 || this.hintWidget === void 0 || (this.hintWidget.show(), this.retriggerCppOnAccept = !0);
    }
    async getMultifileCursorPredictionEditor(e) {
      if (this.currentlyClearingPrediction === !0) return;
      const t = this._codeEditorService.getActiveCodeEditor();
      if (t && Sl.isEqual(t.getModel()?.uri, e)) return t;
      const n = this._codeEditorService.listCodeEditors();
      for (const i of n) if (Sl.isEqual(i.getModel()?.uri, e)) return i;
    }
    getOutOfRangeIndicator(e) {
      return this.outOfRangeIndicatorEditorIdMap.get(e.getId());
    }
    getOrCreateOutOfRangeIndicator(e, t, n) {
      const i = this.outOfRangeIndicatorEditorIdMap.get(e.getId());
      if (i !== void 0 && i.targetFilePath === t) return i;
      i && i.dispose();
      const r = this._instantiationService.createInstance(q5a, e, t, n);
      return this.outOfRangeIndicatorEditorIdMap.set(e.getId(), r), r;
    }
    async createPrediction(e) {
      let t = e.model,
        n = e.model.uri,
        i = e.editor;
      if (e.predictedUri !== void 0) {
        n = e.predictedUri;
        const u = await this.getMultifileCursorPredictionEditor(e.predictedUri);
        if (u !== void 0) {
          i = u;
          const h = i.getModel();
          if (h === null) return;
          t = h;
        }
      }
      let r = e.predictedLineNumberInRange;
      if (this.currentlyClearingPrediction === !0) return;
      await this.clearPrediction({
        editor: i,
        registerReject: !0
      });
      const s = i.getPosition();
      if (r === void 0 || s === null || Math.abs(s.lineNumber - r) <= 1 || this.overlapsInlineDiff(t.uri, r) === !0 || this._cursorPredictionBadHeuristics.isValidCursorPredictionCase({
        predictedLineNumber: r,
        cppSuggestionRange: e.cppSuggestionRange
      }).valid === !1) return;
      const o = this.getDecoration({
          model: t,
          lineNumber: r
        }),
        a = t.deltaDecorations([], [o]).at(0);
      if (a === void 0) return;
      if (this.overlayWidgetFadeTimeoutId !== void 0 && clearTimeout(this.overlayWidgetFadeTimeoutId), Sl.isEqual(i.getModel()?.uri, n)) this.getOrCreateOutOfRangeIndicator(i).show(), this.hintWidget = this._instantiationService.createInstance(han, i, a);else {
        pan("[CURSOR PREDICTION] Prediction is in a non-visible editor");
        return;
      }
      if (!this.editorListeners.has(i.getId())) {
        const u = new We();
        u.add(i.onDidChangeModel(h => {
          this.hadJustTriggered = !1, this.clearPrediction({
            editor: i,
            registerReject: !0
          });
        })), u.add(i.onDidBlurEditorText(() => {
          this.hadJustTriggered = !1, this.clearPrediction({
            editor: i,
            registerReject: !0
          });
        })), u.add(i.onDidChangeModelContent(() => {
          this.hadJustTriggered = !1, !(aDr.current === !0 && this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel === !0) && this.clearPrediction({
            editor: i,
            registerReject: !0
          });
        })), u.add(i.onDidChangeCursorPosition(h => {
          this.hadJustTriggered && (this.hadJustTriggered = !1);
        })), u.add(i.onDidScrollChange(() => {
          this.handleEditorScroll(i);
        })), this.editorListeners.set(i.getId(), u);
      }
      const l = {
        source: e.source,
        monotonicallyIncreasingPredictionId: this.monotonicallyIncreasingPredictionIdCounter++,
        requestId: e.generationUuid ?? "",
        decorationId: a,
        uri: n,
        lineNumber: r,
        text: e.predictionText,
        sourceCptRequestId: e.sourceCptRequestId,
        bindingId: e.bindingId
      };
      return this.cppEventLogger.recordSuggestCursorPredictionEvent(t, l), this.cursorPrediction.change(l), l;
    }
    async createMultifileCursorPrediction(e) {
      let t = e.predictedUri ?? e.model.uri,
        n,
        i = await this.getMultifileCursorPredictionEditor(t);
      if (i) n = i.getModel() ?? void 0;else try {
        const v = await this._textModelService.createModelReference(t);
        n = v.object.textEditorModel, v.dispose();
      } catch (v) {
        z5a("[CURSOR PREDICTION] Failed to get model reference for non-visible target URI:", t, v);
        return;
      }
      if (!n) {
        pan("[CURSOR PREDICTION] Could not find or load target model for URI:", t);
        return;
      }
      const r = e.sourceEditor ?? e.editor,
        s = e.predictedLineNumberInRange;
      if (this.currentlyClearingPrediction === !0) return;
      await this.clearPrediction({
        editor: r,
        registerReject: !0
      }), i && i !== r && (await this.clearPrediction({
        editor: i,
        registerReject: !1
      }));
      const o = r.getPosition();
      if (s === void 0 || o === null || Sl.isEqual(r.getModel()?.uri, t) && Math.abs(o.lineNumber - s) <= 1 || this.overlapsInlineDiff(t, s) === !0 || this._cursorPredictionBadHeuristics.isValidCursorPredictionCase({
        predictedLineNumber: s,
        cppSuggestionRange: e.cppSuggestionRange
      }).valid === !1) return;
      const a = this.getDecoration({
          model: n,
          lineNumber: s
        }),
        c = n.deltaDecorations([], [a]).at(0);
      if (c === void 0) {
        pan("[CURSOR PREDICTION] Failed to create decoration on target model");
        return;
      }
      this.overlayWidgetFadeTimeoutId !== void 0 && clearTimeout(this.overlayWidgetFadeTimeoutId);
      const l = this._codeEditorService.getActiveCodeEditor(),
        u = this._workspaceContextService.asRelativePath(t);
      let h = !1;
      i && (h = i.getVisibleRanges().some(b => s >= b.startLineNumber && s <= b.endLineNumber));
      const p = l ?? r;
      if (Sl.isEqual(t, p.getModel()?.uri) || this.getOrCreateOutOfRangeIndicator(p, u).show(), i) {
        if (this.hintWidget?.dispose(), this.hintWidget = this._instantiationService.createInstance(han, i, c), h) {
          this.hintWidget.show();
          const v = this.getOutOfRangeIndicator(i);
          v && (v.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(i.getId()));
        } else this.hintWidget.hide(), this.getOrCreateOutOfRangeIndicator(i, "").show();
      } else i || (this.hintWidget?.dispose(), this.hintWidget = void 0);
      const g = new Set();
      g.add(r), i && i !== r && g.add(i);
      for (const v of Array.from(g)) if (!this.editorListeners.has(v.getId())) {
        const b = new We();
        b.add(v.onDidChangeModel(() => {
          this.hadJustTriggered = !1, this.clearPrediction({
            editor: v,
            registerReject: !0
          });
        })), b.add(v.onDidBlurEditorText(() => {
          this.hadJustTriggered = !1, this.clearPrediction({
            editor: v,
            registerReject: !0
          });
        })), b.add(v.onDidChangeModelContent(() => {
          this.hadJustTriggered = !1, aDr.current === !0 && this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel === !0 || (this.clearPrediction({
            editor: v,
            registerReject: !0
          }), this.clearRejectedPredictions());
        })), b.add(v.onDidChangeCursorPosition(() => {
          this.hadJustTriggered && (this.hadJustTriggered = !1);
        })), b.add(v.onDidScrollChange(() => {
          this.handleEditorScroll(v, void 0, i);
        })), this.editorListeners.set(v.getId(), b);
      }
      const f = {
        source: e.source,
        monotonicallyIncreasingPredictionId: this.monotonicallyIncreasingPredictionIdCounter++,
        requestId: e.generationUuid ?? "",
        decorationId: c,
        uri: t,
        lineNumber: s,
        text: e.predictionText,
        sourceCptRequestId: e.sourceCptRequestId,
        bindingId: e.bindingId
      };
      return this.cppEventLogger.recordSuggestCursorPredictionEvent(n, f), this.cursorPrediction.change(f), f;
    }
    isShowingCursorPrediction(e) {
      const t = this.cursorPrediction.value;
      return t === void 0 ? !1 : Sl.isEqual(t.uri, e.getModel()?.uri);
    }
    tabToLineBeforeAcceptingCpp(e) {
      return e === TC.CursorPrediction && this.cursorPrediction.value !== void 0;
    }
    isShowingCursorPredictionForDifferentFile(e) {
      const t = this.cursorPrediction.value;
      return t === void 0 ? !1 : !Sl.isEqual(t.uri, e.getModel()?.uri);
    }
    async manuallyCreateCursorPrediction(e) {
      const t = e.predictedUri || e.model.uri;
      if (this.wasRecentlyRejected(t, e.lineNumber)) {
        pan("[CURSOR PREDICTION] Skipping recently rejected prediction for line", e.lineNumber);
        return;
      }
      e.triggerCppCallback === null ? this.retriggerCppOnAccept = !0 : this.retriggerCppOnAccept = !1;
      const n = await this.getMultifileCursorPredictionEditor(e.predictedUri || e.model.uri);
      let i = e.editor,
        r = e.model;
      if (n !== void 0) {
        i = n;
        const a = i.getModel();
        if (a === null) return;
        r = a;
      }
      e.predictedUri !== e.sourceEditor?.getModel()?.uri && (this.hintWidget?.dispose(), this.hintWidget = void 0);
      let s;
      const o = e.predictedUri?.path.endsWith(".ipynb");
      if (e.predictedUri !== e.sourceEditor?.getModel()?.uri && !o ? s = await this.createMultifileCursorPrediction({
        editor: i,
        model: r,
        predictedLineNumberInRange: e.lineNumber,
        predictionText: "",
        generationUuid: e.sourceCptRequestId,
        source: Nji.UNSPECIFIED,
        predictedUri: e.predictedUri || e.model.uri,
        sourceCptRequestId: e.sourceCptRequestId,
        sourceEditor: e.sourceEditor,
        bindingId: e.bindingId
      }) : s = await this.createPrediction({
        editor: i,
        model: r,
        predictedLineNumberInRange: e.lineNumber,
        predictionText: "",
        generationUuid: e.sourceCptRequestId,
        source: Nji.UNSPECIFIED,
        predictedUri: e.predictedUri || e.model.uri,
        sourceCptRequestId: e.sourceCptRequestId,
        sourceEditor: e.sourceEditor,
        bindingId: e.bindingId
      }), s !== void 0 && e.triggerCppCallback !== null) {
        const a = new Yn(s.lineNumber, 1);
        e.triggerCppCallback(r.uri, i, TC.CursorPrediction, a);
      }
    }
    getDecoration({
      model: e,
      lineNumber: t
    }) {
      return {
        range: {
          startLineNumber: t,
          startColumn: 1,
          endLineNumber: t,
          endColumn: e.getLineMaxColumn(t)
        },
        options: {
          description: "next cursor prediction",
          stickiness: 1
        }
      };
    }
    dispose() {
      this.tabPredictionGoToFileVisibleKey.set(!1), this.tabPredictionCodePreviewVisibleKey.set(!1), this.outOfRangeIndicatorEditorIdMap.forEach(e => e.dispose()), this.outOfRangeIndicatorEditorIdMap.clear(), super.dispose();
    }
    updateHintLineWidgetMarginLeft(e) {
      this.hintWidget?.updateMarginLeft(e);
    }
    getOpenVisibleRanges() {
      const e = [],
        t = this.persistentStorage().cppConfig?.excludeRecentlyViewedFilesPatterns ?? [];
      for (const n of this._codeEditorService.listCodeEditors()) {
        const i = n.getModel();
        if (Wp(n) && i) {
          const r = i.uri,
            s = this._workspaceContextService.asRelativePath(r),
            o = [ft.file, ft.inMemory, ft.vscodeNotebookCell, ft.vscodeFileResource, ft.vscodeRemote, ft.vscodeRemoteResource, ft.vscodeManagedRemoteResource];
          if (s === void 0 || s === "" || s.includes("anysphere") || !o.some(c => FP(i.uri, c)) || t.some(c => s.includes(c))) continue;
          const a = n.getVisibleRanges().map(c => new Sro({
            startLineNumberInclusive: c.startLineNumber,
            endLineNumberExclusive: c.endLineNumber
          }));
          e.push(new kro({
            filename: s,
            visibleRanges: a
          }));
        }
      }
      return e;
    }
    async getLineContent(e, t) {
      const n = await this._textModelService.createModelReference(e);
      try {
        return n.object.textEditorModel.getLineContent(t);
      } finally {
        n.dispose();
      }
    }
    clearPredictionOnAllEditors() {
      for (const e of this._codeEditorService.listCodeEditors()) this.clearPrediction({
        editor: e,
        registerReject: !1
      });
    }
    setPreviewVisible(e) {
      this._isPreviewVisible = e, this._onDidChangePreviewVisibility.fire(e);
    }
    isPreviewVisible() {
      return this._isPreviewVisible;
    }
    getAcceptedJumpsCount(e) {
      return this.acceptedJumpsPerRequestId.get(e) ?? 0;
    }
    handleEditorScroll(e, t, n) {
      if (!t && (t = this.cursorPrediction.value, !t)) return;
      const i = n || e;
      if (!(i === e || n && e === n)) return;
      const s = Sl.isEqual(e.getModel()?.uri, t.uri),
        a = i.getVisibleRanges().some(u => t.lineNumber >= u.startLineNumber && t.lineNumber <= u.endLineNumber),
        c = this.getOutOfRangeIndicator(i);
      if (c?.isGoBackIndicator) return;
      const l = !s && e.getModel()?.uri.toString() !== t.uri.toString();
      if (a) s && (this.hintWidget && this.hintWidget.show(), c && !l && c.hide());else if (this.hintWidget && this.hintWidget.hide(), l) {
        const u = this._workspaceContextService.asRelativePath(t.uri);
        this.getOrCreateOutOfRangeIndicator(i, u.toString()).show();
      } else this.getOrCreateOutOfRangeIndicator(i, "").show();
    }
    recordRejectedPrediction(e, t) {
      const n = `${e.toString()}:${t}`,
        i = Date.now(),
        r = this.recentlyRejectedPredictions.get(n);
      if (r ? (r.count++, r.timestamp = i) : this.recentlyRejectedPredictions.set(n, {
        uri: e,
        lineNumber: t,
        count: 1,
        timestamp: i
      }), this.recentlyRejectedPredictions.size > ODt.MAX_REJECTED_PREDICTIONS) {
        let s = null,
          o = Number.MAX_SAFE_INTEGER;
        for (const [a, c] of this.recentlyRejectedPredictions.entries()) c.timestamp < o && (o = c.timestamp, s = a);
        s && this.recentlyRejectedPredictions.delete(s);
      }
    }
    clearRejectedPredictions() {
      this.recentlyRejectedPredictions.clear();
    }
    wasRecentlyRejected(e, t) {
      const i = Date.now() - ODt.REJECTION_EXPIRY_MS;
      for (const [o, a] of this.recentlyRejectedPredictions.entries()) a.timestamp < i && this.recentlyRejectedPredictions.delete(o);
      const r = `${e.toString()}:${t}`,
        s = this.recentlyRejectedPredictions.get(r);
      return s !== void 0 && s.count >= 2;
    }
  };
ODt.MAX_REJECTED_PREDICTIONS = 5, ODt.REJECTION_EXPIRY_MS = 30 * 1e3, ODt = re([C(0, Co), C(1, ei), C(2, wt), C(3, ic), C(4, wc), C(5, CS), C(6, Uoe), C(7, ZGm), C(8, Mi), C(9, zs), C(10, ys), C(11, Tn), C(12, ju), C(13, QD), C(14, _n)], ODt), un(ntt, ODt, 2), I(), ENe(), RA(), J$(), Lr(), kd(), jl(), yZ(), nt(), W_(), Na(), qp(), di(), lT(), M1(), rr(), we(), Ih(), ea(), ya(), Mn(), I(), we(), Jt(), us(), oc(), eo(), Sn(), Na(), ao(), xo();
var jti = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this._editor = e, this._decorationId = t, this._actionTitle = n, this._symbolName = i, this._configurationService = s, this._reactiveStorageService = o, this._keybindingService = a, this._isHovering = !1, this._id = "importPredictionWidget." + zn(), this._domNode = ze("div.importPredictionWidgetBackground"), this._textDomNode = ze("span", {}, ""), Ze(this._domNode, this._textDomNode);
    const c = r.getColorTheme().getColor(Fh),
      l = h => {
        h && (this._domNode.style.backgroundColor = h.toString(), this._domNode.style.zIndex = "1", this._domNode.style.width = "1000px", this._domNode.style.marginLeft = "0px", this._domNode.style.whiteSpace = "pre", this._domNode.style.fontFamily = "monospace", this._domNode.style.zIndex = "4", this._domNode.className = "import-prediction-widget", this.updateTextContent(), this._domNode.classList.add("fancy"));
      };
    this._register(r.onDidColorThemeChange(h => {
      const p = h.getColor(Fh);
      l(p);
    })), l(c), this._textDomNode.style.fontSize = this._editor.getOption(54) + "px", this._register(this._configurationService.onDidChangeConfiguration(h => {
      h.affectsConfiguration("editor.fontSize") && (this._textDomNode.style.fontSize = this._configurationService.getValue("editor.fontSize") + "px");
    })), this._register(this._keybindingService.onDidUpdateKeybindings(() => {
      const h = this._keybindingService.lookupKeybinding(dMe)?.getLabel();
      this._tabKeybinding = h ?? void 0, this.updateTextContent();
    }));
    const u = this._keybindingService.lookupKeybinding(dMe)?.getLabel();
    this._tabKeybinding = u ?? void 0, this._editor.addContentWidget(this), this._register(this._editor.onDidChangeModelContent(() => this.updatePosition())), this._register(this._editor.onDidChangeCursorPosition(() => this.updatePosition())), this._domNode.addEventListener("mouseenter", () => {
      this._isHovering = !0, this.updateTextContent();
    }), this._domNode.addEventListener("mouseleave", () => {
      this._isHovering = !1, this.updateTextContent();
    });
  }
  updateTextContent() {
    const e = this._actionTitle.match(/import from "([^"]*)"|"from ((?:\w|\.|:)+) import |"import ((?:\w|\.|:)+)"|"import ((?:\w|\.|:)+) as ((?:\w|\.|:)+)"/),
      t = e ? e[1] ?? e[2] ?? e[3] ?? e[4] ?? "" : "",
      n = this._reactiveStorageService.applicationUserPersistentStorage.howManyTimesHasUserAcceptedImportPrediction ?? 0,
      i = this._isHovering || n < 3,
      r = this._tabKeybinding ? ` (press ${this._tabKeybinding} or ESC)` : " (press TAB or ESC)";
    i ? this._symbolName ? this._textDomNode.textContent = `import ${this._symbolName}${r}` : t.length > 0 ? this._textDomNode.textContent = `import from "${t}"${r}` : this._textDomNode.textContent = `import${r}` : t.length > 0 ? this._textDomNode.textContent = `\u2191 import from "${t}"` : this._textDomNode.textContent = "\u2191 import";
  }
  dispose() {
    super.dispose(), this._editor.removeContentWidget(this), this._domNode.remove();
  }
  hide() {
    this._editor.removeContentWidget(this);
  }
  show() {
    this._editor.addContentWidget(this);
  }
  getId() {
    return this._id;
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    const e = this._editor.getModel();
    if (e === null) return null;
    const t = e.getDecorationRange(this._decorationId);
    if (t === null || t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn) return this.hide(), null;
    const n = e.getLineMaxColumn(t.startLineNumber);
    return {
      position: {
        lineNumber: t.startLineNumber,
        column: n
      },
      preference: jti._posPref
    };
  }
  updatePosition() {
    this.getPosition() && this._editor.layoutContentWidget(this);
  }
};
jti._posPref = [0], jti = re([C(4, Gr), C(5, qt), C(6, Co), C(7, Yr)], jti), lc(), Ui(), Qt(), wve(), wi(), Ov(), Ct(), eh(), MN(), Vn();
var mow = 5,
  gow = 7,
  fow = 4,
  vow = 5,
  _ow = 5e3 * 60,
  bow = !1,
  KA = bow ? console.log : () => {},
  K5a = e => e.match(/^Cannot find name '(.*?)'/)?.[1],
  JGm = e => e.match(/^"(.*?)" is not defined$/)?.[1],
  yow = e => e.match(/^Could not find name `([^`]+)`/)?.[1],
  Sow = {
    ts: {
      2304: K5a,
      2503: K5a,
      2552: K5a
    },
    Pylance: {
      reportUndefinedVariable: JGm
    },
    basedpyright: {
      reportUndefinedVariable: JGm
    },
    Pyrefly: {
      "unknown-name": yow
    }
  };
function Y5a(e) {
  const t = typeof e.code == "string" ? e.code : e.code?.value;
  if (!(e.source === void 0 || t === void 0)) return Sow[e.source]?.[t]?.(e.message);
}