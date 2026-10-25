Xuu = Ae([F(0, Xu), F(1, ia), F(2, zh), F(3, sr), F(4, Huu), F(5, kr), F(6, g8c), F(7, ts), F(8, zT), F(9, Ov), F(10, kbe), F(11, q3), F(12, _n), F(13, Mh), F(14, zD), F(15, LPi), F(16, Nuu), F(17, Dd), F(18, Lzs), F(19, mr), F(20, fi), F(21, FCt), F(22, yA), F(23, vX), F(24, bb), F(25, wty), F(26, Cty), F(27, Fv), F(28, BCt), F(29, cs), F(30, NE), F(31, Dr), F(32, Nl), F(33, Ql), F(34, RO), F(35, yi), F(36, Zr), F(37, Pr), F(38, PV), F(39, SR)], Xuu), Cn(p$, Xuu, 2);
var N6x = class extends xu {
  constructor() {
    super({
      id: T$e,
      label: "Accept Cursor Tab Suggestion",
      alias: "Accept Cursor Tab Suggestion",
      precondition: ft.equals(zuu, !0),
      kbOpts: {
        primary: Xe.Tab,
        weight: 500
      }
    });
  }
  async run(t, e) {
    const n = t.get(Dr),
      i = $9n.getValue(n),
      r = H9n.getValue(n);
    if (i && !r) {
      t.get(FCt).setPreviewVisible(!0);
      return;
    }
    await t.get(p$).handleTabAction();
  }
};
function L6x(t) {
  if (t === "searchView" || t === "problemsView") return !0;
  if (t === void 0) return !1;
  {
    const e = t;
    return !1;
  }
}
Il(N6x), E(), Cze(), Ve(), cC(), Ss(), Ja(), wr(), kt(), A0(), cM(), Hm(), qc(), Yi(), Un(), lf(), Pm(), _z(), Rr(), ba(), aT_(), fL(), E(), Ve(), qn(), kt(), mT_(), Vi(), b7s();
var Quu = class extends at {
  constructor(t, e, n = !1, i, r) {
    super(), this._editor = t, this.targetFilePath = e, this.isGoBackIndicator = n, this.instantiationService = i, this.contextKeyService = r, this.disposed = !1, this.allowEditorOverflow = !0, this.isVisible = !1, this.goToFileVisibleContextKey = $9n.bindTo(this.contextKeyService), this.codePreviewVisibleContextKey = H9n.bindTo(this.contextKeyService), this._domNode = wi("div.tooltipEditorUiWidget"), this._domNode.style.zIndex = "1000", this._domNode.style.display = "flex", this._domNode.style.flexDirection = "column", this._domNode.style.justifyContent = "flex-start", this._domNode.style.alignItems = "center", this._domNode.style.width = "100%", this._domNode.style.height = "100%", this._domNode.style.top = "0px", this._domNode.style.bottom = "0px", this._domNode.style.left = "0px", this._domNode.style.right = "0px", this._domNode.style.pointerEvents = "none", this._editor.addOverlayWidget(this), this._editor.layoutOverlayWidget(this), this._indicatorSolidDisposable = NZC(this._domNode, this.instantiationService, this._editor, this.targetFilePath, this.isGoBackIndicator);
  }
  getPosition() {
    return {
      preference: 2
    };
  }
  dispose() {
    this.disposed || (this.goToFileVisibleContextKey.set(!1), this.codePreviewVisibleContextKey.set(!1), super.dispose(), this._indicatorSolidDisposable.dispose(), this._editor.removeOverlayWidget(this), this._domNode.remove(), this.disposed = !0);
  }
  getId() {
    return "tooltip.editorUiWidget";
  }
  getDomNode() {
    return this._domNode;
  }
  show() {
    this.isVisible || (this.isVisible = !0, this._domNode.style.display = "flex");
  }
  hide() {
    this.isVisible && (this.isVisible = !1, this._domNode.style.display = "none", this.goToFileVisibleContextKey.set(!1), this.codePreviewVisibleContextKey.set(!1));
  }
};
Quu = Ae([F(3, _n), F(4, Dr)], Quu), D1(), JFe(), E(), Un(), kt();
var Nty = Qn("cursorPredictionBadHeuristics"),
  O6x = class {
    isValidCursorPredictionCase(t) {
      return t.cppSuggestionRange !== void 0 && t.predictedLineNumber >= t.cppSuggestionRange.startLineNumber && t.predictedLineNumber <= t.cppSuggestionRange.endLineNumberInclusive ? (console.log("[Cursor Prediction] Bad Case 1: Do not show prediction if it's in the accepted cpp suggestion range"), {
        valid: !1
      }) : {
        valid: !0
      };
    }
  };
Cn(Nty, O6x, 2), fs(), kc(), Nd(), dB(), qn(), qt(), Vi(), b7s(), Xk(), jc(), U4(), wu(), er(), hu();
var Lty = !1,
  DWn = Lty ? console.log : () => {},
  Zuu = Lty ? console.error : () => {},
  F6x = async (t, e, n, i) => {
    (await e.exists(t)) && (await n.open(t, {
      openToSide: i?.inNewTab ?? !1,
      editorOptions: {
        revealIfVisible: !0,
        revealIfOpened: !0,
        source: pO.USER,
        preserveFocus: !0
      },
      fromUserGesture: !0
    }));
  },
  Ban = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
      super(), this._reactiveStorageService = t, this._workspaceContextService = e, this._instantiationService = n, this._codeEditorService = i, this._textModelService = r, this._statusbarService = s, this.cppEventLogger = o, this._cursorPredictionBadHeuristics = a, this._fileService = l, this._openerService = c, this._editorGroupsService = u, this._contextKeyService = d, this._aiService = h, this._inlineDiffService = p, this._storageService = f, this._onDidChangePreviewVisibility = this._register(new Ze()), this.onDidChangePreviewVisibility = this._onDidChangePreviewVisibility.event, this._isPreviewVisible = !1, this.recentlyRejectedPredictions = new Map(), this._hadJustTriggered = !1, this.previousCursorPositions = [], this.editorListeners = this._register(new ua()), this.overlayWidgetFadeTimeoutId = void 0, this.retriggerCppOnAccept = !1, this.gutterSymbolDecorationId = void 0, this.destinationHighlightDecorationId = void 0, this.monotonicallyIncreasingPredictionIdCounter = 1, this.currentlyClearingPrediction = !1, this.goBackIndicatorDisplayCount = 0, this.MAX_GO_BACK_INDICATOR_DISPLAYS = 2, this.acceptedJumpsPerRequestId = new Mv(20), this.cursorPrediction = this._register(new Pb(void 0)), this.outOfRangeIndicatorEditorIdMap = new Map(), this.shouldMockCursorPrediction = this._register(tp(this._storageService, "shouldMockCursorPrediction")), this.tabPredictionGoToFileVisibleKey = $9n.bindTo(this._contextKeyService), this.tabPredictionCodePreviewVisibleKey = H9n.bindTo(this._contextKeyService), this.aiServerBackendClient = this._instantiationService.createInstance(gb, {
        service: C4e
      }), this._register(si(al(), Mr.RESIZE, () => {
        this.clearPredictionOnAllEditors();
      })), this._register(this._codeEditorService.onCodeEditorRemove(g => {
        const _ = this.getOutOfRangeIndicator(g);
        _ !== void 0 && (_.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(g.getId())), this.editorListeners.deleteAndDispose(g.getId());
        const b = this.cursorPrediction.value;
        b && g.getModel() && Iu.isEqual(g.getModel().uri, b.uri) && this.clearPrediction({
          editor: g,
          registerReject: !0
        });
      })), this._register(this._fileService.onDidFilesChange(g => this.onDidFilesChange(g)));
    }
    aiClient() {
      return this.aiServerBackendClient.get();
    }
    clearCursorPrediction(t) {
      const e = this._codeEditorService.getActiveCodeEditor();
      if (e) {
        const n = t?.registerReject ?? !0;
        this.clearPrediction({
          editor: e,
          registerReject: n
        });
      }
    }
    onDidFilesChange(t) {
      const e = this.cursorPrediction.value;
      e && t.contains(e.uri, 2) && this.clearPredictionForDeletedFile(e);
    }
    set hadJustTriggered(t) {
      this._hadJustTriggered = t, t || (this.previousCursorPositions = []);
    }
    get hadJustTriggered() {
      return this._hadJustTriggered;
    }
    persistentStorage() {
      return this._reactiveStorageService.applicationUserPersistentStorage;
    }
    async maybeAcceptCursorPrediction({
      event: t,
      triggerCppCallback: e
    }) {
      const n = this.cursorPrediction.value;
      if (n === void 0) return;
      const i = n.lineNumber;
      let r,
        s = !1;
      const o = this._codeEditorService.getActiveCodeEditor();
      if (o && o.getModel() && Iu.isEqual(o.getModel().uri, n.uri)) r = o;else {
        s = !0;
        const l = this._editorGroupsService.groups.find(c => c.activeEditor?.resource && Iu.isEqual(c.activeEditor.resource, n.uri));
        if (r = l?.activeEditorPane?.getControl(), !l || !r) {
          await F6x(n.uri, this._fileService, this._openerService, {
            inNewTab: !1
          });
          const c = this._editorGroupsService.groups.find(u => u.activeEditor?.resource && Iu.isEqual(u.activeEditor.resource, n.uri));
          if (r = c?.activeEditorPane?.getControl(), !c || !r) {
            DWn("[CURSOR PREDICTION] Failed to open predicted file");
            return;
          }
        }
      }
      const a = r.getModel();
      if (a && Iu.isEqual(a.uri, n.uri)) {
        if (this.shouldTabInsteadOfAccepting(r, a)) return;
        const l = Math.max(1, a.getLineFirstNonWhitespaceColumn(i)),
          c = r.getPosition();
        if (c && this.previousCursorPositions.push({
          position: c,
          prediction: Jc(n)
        }), r.hasTextFocus() || r.focus(), r.setPosition({
          lineNumber: i,
          column: l
        }, Bni), r.revealLineInCenterIfOutsideViewport(i), t.stopPropagation(), t.stopImmediatePropagation(), t.preventDefault(), this.hadJustTriggered = !0, this.clearPrediction({
          editor: r,
          registerReject: !1
        }), this.cppEventLogger.recordAcceptCursorPredictionEvent(a, n), n.sourceCptRequestId) {
          const u = this.acceptedJumpsPerRequestId.get(n.sourceCptRequestId) ?? 0;
          this.acceptedJumpsPerRequestId.set(n.sourceCptRequestId, u + 1);
        }
        s && this.goBackIndicatorDisplayCount < this.MAX_GO_BACK_INDICATOR_DISPLAYS && (this.getOrCreateOutOfRangeIndicator(r, void 0, !0).show(), this.goBackIndicatorDisplayCount++), this.retriggerCppOnAccept && e?.(a.uri, r, YI.CursorPrediction, void 0, n.sourceCptRequestId), this.retriggerCppOnAccept = !1;
      }
    }
    isInVimNonInsertMode() {
      const t = this._statusbarService.getViewModel();
      for (const e of [...t.getEntries(0), ...t.getEntries(1)]) if (e.id === "vscodevim.vim.primary" && !["INSERT"].some(n => (e.container.textContent ?? "").includes(n))) return !0;
      return !1;
    }
    shouldTabInsteadOfAccepting(t, e) {
      if (this.isInVimNonInsertMode() || this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel) return !1;
      const n = t.getPosition()?.lineNumber;
      return n === void 0 ? !1 : e.getLineFirstNonWhitespaceColumn(n) === 0;
    }
    overlapsInlineDiff(t, e) {
      const n = this._inlineDiffService.inlineDiffs.nonReactive();
      if (n === void 0) return !1;
      const i = this._aiService.inprogressAIGenerations.value.map(r => r.generationUUID);
      return n.some(r => {
        const s = i.includes(r.generationUUID),
          o = e >= r.currentRange.startLineNumber && e <= r.currentRange.endLineNumberExclusive,
          a = Iu.isEqual(r.uri, t) || t.fsPath === r.uri.fsPath;
        return s && o && a;
      });
    }
    async clearPrediction({
      editor: t,
      onlyRemoveOverlayWidget: e,
      registerReject: n
    }) {
      const i = this.cursorPrediction.value;
      if (i !== void 0) {
        this.tabPredictionGoToFileVisibleKey.set(!1), this.tabPredictionCodePreviewVisibleKey.set(!1), this.currentlyClearingPrediction = !0;
        try {
          if (this.overlayWidget?.dispose(), this.overlayWidget = void 0, e === !0) return;
          const r = t.getModel();
          if (r !== null && Iu.isEqual(r.uri, i.uri)) r.deltaDecorations([i.decorationId], []), this.gutterSymbolDecorationId !== void 0 && (r.deltaDecorations([this.gutterSymbolDecorationId], []), this.gutterSymbolDecorationId = void 0), this.destinationHighlightDecorationId !== void 0 && (r.deltaDecorations([this.destinationHighlightDecorationId], []), this.destinationHighlightDecorationId = void 0), n && i !== void 0 && (this.cppEventLogger.recordRejectCursorPredictionEvent(r, i), this.recordRejectedPrediction(i.uri, i.lineNumber));else {
            const o = await this._textModelService.createModelReference(i.uri);
            try {
              const a = o.object.textEditorModel;
              a.deltaDecorations([i.decorationId], []), n && i !== void 0 && (this.cppEventLogger.recordRejectCursorPredictionEvent(a, i), this.recordRejectedPrediction(i.uri, i.lineNumber));
            } finally {
              o.dispose();
            }
          }
          this.hintWidget && (this.hintWidget.dispose(), this.hintWidget = void 0);
          const s = this.getOutOfRangeIndicator(t);
          s && (s.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(t.getId())), this.cursorPrediction.change(void 0);
        } catch (r) {
          Zuu("[CURSOR PREDICTION] error clearing prediction", r);
        } finally {
          this.currentlyClearingPrediction = !1;
        }
      }
    }
    clearPredictionForDeletedFile(t) {
      this.currentlyClearingPrediction = !0;
      try {
        this.tabPredictionGoToFileVisibleKey.set(!1), this.tabPredictionCodePreviewVisibleKey.set(!1), this.overlayWidget && (this.overlayWidget.dispose(), this.overlayWidget = void 0), this.hintWidget && (this.hintWidget.dispose(), this.hintWidget = void 0);
        for (const e of this._codeEditorService.listCodeEditors()) {
          const n = this.getOutOfRangeIndicator(e);
          n && !Iu.isEqual(e.getModel()?.uri, t.uri) && (n.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(e.getId()));
        }
        this.cursorPrediction.change(void 0), DWn("[CURSOR PREDICTION] Successfully cleared prediction for deleted file");
      } catch (e) {
        Zuu("[CURSOR PREDICTION] Error clearing prediction for deleted file:", e);
      } finally {
        this.currentlyClearingPrediction = !1;
      }
    }
    hideWidgetsIfConflictsWithCppSuggestion(t, e) {
      const n = this.cursorPrediction.value;
      if (n === void 0) return;
      const i = t.getModel();
      i !== null && Iu.isEqual(i.uri, n.uri) && n.lineNumber >= e.startLineNumber && n.lineNumber < e.endLineNumberExclusive && (this.clearPrediction({
        editor: t,
        onlyRemoveOverlayWidget: !0,
        registerReject: !1
      }), this.hintWidget?.hide());
    }
    maybeShowHintLineWidget() {
      this.cursorPrediction.value === void 0 || this.hintWidget === void 0 || (this.hintWidget.show(), this.retriggerCppOnAccept = !0);
    }
    async getMultifileCursorPredictionEditor(t) {
      if (this.currentlyClearingPrediction === !0) return;
      const e = this._codeEditorService.getActiveCodeEditor();
      if (e && Iu.isEqual(e.getModel()?.uri, t)) return e;
      const n = this._codeEditorService.listCodeEditors();
      for (const i of n) if (Iu.isEqual(i.getModel()?.uri, t)) return i;
    }
    getOutOfRangeIndicator(t) {
      return this.outOfRangeIndicatorEditorIdMap.get(t.getId());
    }
    getOrCreateOutOfRangeIndicator(t, e, n) {
      const i = this.outOfRangeIndicatorEditorIdMap.get(t.getId());
      if (i !== void 0 && i.targetFilePath === e) return i;
      i && i.dispose();
      const r = this._instantiationService.createInstance(Quu, t, e, n);
      return this.outOfRangeIndicatorEditorIdMap.set(t.getId(), r), r;
    }
    async createPrediction(t) {
      let e = t.model,
        n = t.model.uri,
        i = t.editor;
      if (t.predictedUri !== void 0) {
        n = t.predictedUri;
        const u = await this.getMultifileCursorPredictionEditor(t.predictedUri);
        if (u !== void 0) {
          i = u;
          const d = i.getModel();
          if (d === null) return;
          e = d;
        }
      }
      let r = t.predictedLineNumberInRange;
      if (this.currentlyClearingPrediction === !0) return;
      await this.clearPrediction({
        editor: i,
        registerReject: !0
      });
      const s = i.getPosition();
      if (r === void 0 || s === null || Math.abs(s.lineNumber - r) <= 1 || this.overlapsInlineDiff(e.uri, r) === !0 || this._cursorPredictionBadHeuristics.isValidCursorPredictionCase({
        predictedLineNumber: r,
        cppSuggestionRange: t.cppSuggestionRange
      }).valid === !1) return;
      const o = this.getDecoration({
          model: e,
          lineNumber: r
        }),
        a = e.deltaDecorations([], [o]).at(0);
      if (a === void 0) return;
      if (this.overlayWidgetFadeTimeoutId !== void 0 && clearTimeout(this.overlayWidgetFadeTimeoutId), Iu.isEqual(i.getModel()?.uri, n)) this.getOrCreateOutOfRangeIndicator(i).show(), this.hintWidget = this._instantiationService.createInstance(Mnn, i, a);else {
        DWn("[CURSOR PREDICTION] Prediction is in a non-visible editor");
        return;
      }
      if (!this.editorListeners.has(i.getId())) {
        const u = new Pt();
        u.add(i.onDidChangeModel(d => {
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
          this.hadJustTriggered = !1, !(_io.current === !0 && this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel === !0) && this.clearPrediction({
            editor: i,
            registerReject: !0
          });
        })), u.add(i.onDidChangeCursorPosition(d => {
          this.hadJustTriggered && (this.hadJustTriggered = !1);
        })), u.add(i.onDidScrollChange(() => {
          this.handleEditorScroll(i);
        })), this.editorListeners.set(i.getId(), u);
      }
      const c = {
        source: t.source,
        monotonicallyIncreasingPredictionId: this.monotonicallyIncreasingPredictionIdCounter++,
        requestId: t.generationUuid ?? "",
        decorationId: a,
        uri: n,
        lineNumber: r,
        text: t.predictionText,
        sourceCptRequestId: t.sourceCptRequestId,
        bindingId: t.bindingId
      };
      return this.cppEventLogger.recordSuggestCursorPredictionEvent(e, c), this.cursorPrediction.change(c), c;
    }
    async createMultifileCursorPrediction(t) {
      let e = t.predictedUri ?? t.model.uri,
        n,
        i = await this.getMultifileCursorPredictionEditor(e);
      if (i) n = i.getModel() ?? void 0;else try {
        const g = await this._textModelService.createModelReference(e);
        n = g.object.textEditorModel, g.dispose();
      } catch (g) {
        Zuu("[CURSOR PREDICTION] Failed to get model reference for non-visible target URI:", e, g);
        return;
      }
      if (!n) {
        DWn("[CURSOR PREDICTION] Could not find or load target model for URI:", e);
        return;
      }
      const r = t.sourceEditor ?? t.editor,
        s = t.predictedLineNumberInRange;
      if (this.currentlyClearingPrediction === !0) return;
      await this.clearPrediction({
        editor: r,
        registerReject: !0
      }), i && i !== r && (await this.clearPrediction({
        editor: i,
        registerReject: !1
      }));
      const o = r.getPosition();
      if (s === void 0 || o === null || Iu.isEqual(r.getModel()?.uri, e) && Math.abs(o.lineNumber - s) <= 1 || this.overlapsInlineDiff(e, s) === !0 || this._cursorPredictionBadHeuristics.isValidCursorPredictionCase({
        predictedLineNumber: s,
        cppSuggestionRange: t.cppSuggestionRange
      }).valid === !1) return;
      const a = this.getDecoration({
          model: n,
          lineNumber: s
        }),
        l = n.deltaDecorations([], [a]).at(0);
      if (l === void 0) {
        DWn("[CURSOR PREDICTION] Failed to create decoration on target model");
        return;
      }
      this.overlayWidgetFadeTimeoutId !== void 0 && clearTimeout(this.overlayWidgetFadeTimeoutId);
      const c = this._codeEditorService.getActiveCodeEditor(),
        u = this._workspaceContextService.asRelativePath(e);
      let d = !1;
      i && (d = i.getVisibleRanges().some(_ => s >= _.startLineNumber && s <= _.endLineNumber));
      const h = c ?? r;
      if (Iu.isEqual(e, h.getModel()?.uri) || this.getOrCreateOutOfRangeIndicator(h, u).show(), i) {
        if (this.hintWidget?.dispose(), this.hintWidget = this._instantiationService.createInstance(Mnn, i, l), d) {
          this.hintWidget.show();
          const g = this.getOutOfRangeIndicator(i);
          g && (g.dispose(), this.outOfRangeIndicatorEditorIdMap.delete(i.getId()));
        } else this.hintWidget.hide(), this.getOrCreateOutOfRangeIndicator(i, "").show();
      } else i || (this.hintWidget?.dispose(), this.hintWidget = void 0);
      const p = new Set();
      p.add(r), i && i !== r && p.add(i);
      for (const g of Array.from(p)) if (!this.editorListeners.has(g.getId())) {
        const _ = new Pt();
        _.add(g.onDidChangeModel(() => {
          this.hadJustTriggered = !1, this.clearPrediction({
            editor: g,
            registerReject: !0
          });
        })), _.add(g.onDidBlurEditorText(() => {
          this.hadJustTriggered = !1, this.clearPrediction({
            editor: g,
            registerReject: !0
          });
        })), _.add(g.onDidChangeModelContent(() => {
          this.hadJustTriggered = !1, _io.current === !0 && this.persistentStorage()?.cppConfig?.isFusedCursorPredictionModel === !0 || (this.clearPrediction({
            editor: g,
            registerReject: !0
          }), this.clearRejectedPredictions());
        })), _.add(g.onDidChangeCursorPosition(() => {
          this.hadJustTriggered && (this.hadJustTriggered = !1);
        })), _.add(g.onDidScrollChange(() => {
          this.handleEditorScroll(g, void 0, i);
        })), this.editorListeners.set(g.getId(), _);
      }
      const f = {
        source: t.source,
        monotonicallyIncreasingPredictionId: this.monotonicallyIncreasingPredictionIdCounter++,
        requestId: t.generationUuid ?? "",
        decorationId: l,
        uri: e,
        lineNumber: s,
        text: t.predictionText,
        sourceCptRequestId: t.sourceCptRequestId,
        bindingId: t.bindingId
      };
      return this.cppEventLogger.recordSuggestCursorPredictionEvent(n, f), this.cursorPrediction.change(f), f;
    }
    isShowingCursorPrediction(t) {
      const e = this.cursorPrediction.value;
      return e === void 0 ? !1 : Iu.isEqual(e.uri, t.getModel()?.uri);
    }
    tabToLineBeforeAcceptingCpp(t) {
      return t === YI.CursorPrediction && this.cursorPrediction.value !== void 0;
    }
    isShowingCursorPredictionForDifferentFile(t) {
      const e = this.cursorPrediction.value;
      return e === void 0 ? !1 : !Iu.isEqual(e.uri, t.getModel()?.uri);
    }
    async manuallyCreateCursorPrediction(t) {
      const e = t.predictedUri || t.model.uri;
      if (this.wasRecentlyRejected(e, t.lineNumber)) {
        DWn("[CURSOR PREDICTION] Skipping recently rejected prediction for line", t.lineNumber);
        return;
      }
      t.triggerCppCallback === null ? this.retriggerCppOnAccept = !0 : this.retriggerCppOnAccept = !1;
      const n = await this.getMultifileCursorPredictionEditor(t.predictedUri || t.model.uri);
      let i = t.editor,
        r = t.model;
      if (n !== void 0) {
        i = n;
        const a = i.getModel();
        if (a === null) return;
        r = a;
      }
      t.predictedUri !== t.sourceEditor?.getModel()?.uri && (this.hintWidget?.dispose(), this.hintWidget = void 0);
      let s;
      const o = t.predictedUri?.path.endsWith(".ipynb");
      if (t.predictedUri !== t.sourceEditor?.getModel()?.uri && !o ? s = await this.createMultifileCursorPrediction({
        editor: i,
        model: r,
        predictedLineNumberInRange: t.lineNumber,
        predictionText: "",
        generationUuid: t.sourceCptRequestId,
        source: boi.UNSPECIFIED,
        predictedUri: t.predictedUri || t.model.uri,
        sourceCptRequestId: t.sourceCptRequestId,
        sourceEditor: t.sourceEditor,
        bindingId: t.bindingId
      }) : s = await this.createPrediction({
        editor: i,
        model: r,
        predictedLineNumberInRange: t.lineNumber,
        predictionText: "",
        generationUuid: t.sourceCptRequestId,
        source: boi.UNSPECIFIED,
        predictedUri: t.predictedUri || t.model.uri,
        sourceCptRequestId: t.sourceCptRequestId,
        sourceEditor: t.sourceEditor,
        bindingId: t.bindingId
      }), s !== void 0 && t.triggerCppCallback !== null) {
        const a = new rr(s.lineNumber, 1);
        t.triggerCppCallback(r.uri, i, YI.CursorPrediction, a);
      }
    }
    getDecoration({
      model: t,
      lineNumber: e
    }) {
      return {
        range: {
          startLineNumber: e,
          startColumn: 1,
          endLineNumber: e,
          endColumn: t.getLineMaxColumn(e)
        },
        options: {
          description: "next cursor prediction",
          stickiness: 1
        }
      };
    }
    dispose() {
      this.tabPredictionGoToFileVisibleKey.set(!1), this.tabPredictionCodePreviewVisibleKey.set(!1), this.outOfRangeIndicatorEditorIdMap.forEach(t => t.dispose()), this.outOfRangeIndicatorEditorIdMap.clear(), super.dispose();
    }
    updateHintLineWidgetMarginLeft(t) {
      this.hintWidget?.updateMarginLeft(t);
    }
    getOpenVisibleRanges() {
      const t = [],
        e = this.persistentStorage().cppConfig?.excludeRecentlyViewedFilesPatterns ?? [];
      for (const n of this._codeEditorService.listCodeEditors()) {
        const i = n.getModel();
        if (Z1(n) && i) {
          const r = i.uri,
            s = this._workspaceContextService.asRelativePath(r),
            o = [Mt.file, Mt.inMemory, Mt.vscodeNotebookCell, Mt.vscodeFileResource, Mt.vscodeRemote, Mt.vscodeRemoteResource, Mt.vscodeManagedRemoteResource];
          if (s === void 0 || s === "" || s.includes("anysphere") || !o.some(l => Ake(i.uri, l)) || e.some(l => s.includes(l))) continue;
          const a = n.getVisibleRanges().map(l => new Nqo({
            startLineNumberInclusive: l.startLineNumber,
            endLineNumberExclusive: l.endLineNumber
          }));
          t.push(new Lqo({
            filename: s,
            visibleRanges: a
          }));
        }
      }
      return t;
    }
    async getLineContent(t, e) {
      const n = await this._textModelService.createModelReference(t);
      try {
        return n.object.textEditorModel.getLineContent(e);
      } finally {
        n.dispose();
      }
    }
    clearPredictionOnAllEditors() {
      for (const t of this._codeEditorService.listCodeEditors()) this.clearPrediction({
        editor: t,
        registerReject: !1
      });
    }
    setPreviewVisible(t) {
      this._isPreviewVisible = t, this._onDidChangePreviewVisibility.fire(t);
    }
    isPreviewVisible() {
      return this._isPreviewVisible;
    }
    getAcceptedJumpsCount(t) {
      return this.acceptedJumpsPerRequestId.get(t) ?? 0;
    }
    handleEditorScroll(t, e, n) {
      if (!e && (e = this.cursorPrediction.value, !e)) return;
      const i = n || t;
      if (!(i === t || n && t === n)) return;
      const s = Iu.isEqual(t.getModel()?.uri, e.uri),
        a = i.getVisibleRanges().some(u => e.lineNumber >= u.startLineNumber && e.lineNumber <= u.endLineNumber),
        l = this.getOutOfRangeIndicator(i);
      if (l?.isGoBackIndicator) return;
      const c = !s && t.getModel()?.uri.toString() !== e.uri.toString();
      if (a) s && (this.hintWidget && this.hintWidget.show(), l && !c && l.hide());else if (this.hintWidget && this.hintWidget.hide(), c) {
        const u = this._workspaceContextService.asRelativePath(e.uri);
        this.getOrCreateOutOfRangeIndicator(i, u.toString()).show();
      } else this.getOrCreateOutOfRangeIndicator(i, "").show();
    }
    recordRejectedPrediction(t, e) {
      const n = `${t.toString()}:${e}`,
        i = Date.now(),
        r = this.recentlyRejectedPredictions.get(n);
      if (r ? (r.count++, r.timestamp = i) : this.recentlyRejectedPredictions.set(n, {
        uri: t,
        lineNumber: e,
        count: 1,
        timestamp: i
      }), this.recentlyRejectedPredictions.size > Ban.MAX_REJECTED_PREDICTIONS) {
        let s = null,
          o = Number.MAX_SAFE_INTEGER;
        for (const [a, l] of this.recentlyRejectedPredictions.entries()) l.timestamp < o && (o = l.timestamp, s = a);
        s && this.recentlyRejectedPredictions.delete(s);
      }
    }
    clearRejectedPredictions() {
      this.recentlyRejectedPredictions.clear();
    }
    wasRecentlyRejected(t, e) {
      const i = Date.now() - Ban.REJECTION_EXPIRY_MS;
      for (const [o, a] of this.recentlyRejectedPredictions.entries()) a.timestamp < i && this.recentlyRejectedPredictions.delete(o);
      const r = `${t.toString()}:${e}`,
        s = this.recentlyRejectedPredictions.get(r);
      return s !== void 0 && s.count >= 2;
    }
  };
Ban.MAX_REJECTED_PREDICTIONS = 5, Ban.REJECTION_EXPIRY_MS = 30 * 1e3, Ban = Ae([F(0, ia), F(1, kr), F(2, _n), F(3, Xu), F(4, zh), F(5, zD), F(6, kbe), F(7, Nty), F(8, Vr), F(9, oc), F(10, wa), F(11, Dr), F(12, Ql), F(13, RO), F(14, yi)], Ban), Cn(FCt, Ban, 2), E(), Cze(), cM(), _z(), fo(), lf(), Pm(), Kae(), kt(), oT(), Ja(), Hm(), wr(), cC(), fL(), Js(), Ve(), Bf(), Ss(), qc(), Un(), E(), Ve(), qn(), jl(), Ip(), ta(), ur(), Ja(), nu(), ba();
var ber = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this._editor = t, this._decorationId = e, this._actionTitle = n, this._symbolName = i, this._configurationService = s, this._reactiveStorageService = o, this._keybindingService = a, this._isHovering = !1, this._id = "importPredictionWidget." + xi(), this._domNode = wi("div.importPredictionWidgetBackground"), this._textDomNode = wi("span", {}, ""), gr(this._domNode, this._textDomNode);
    const l = r.getColorTheme().getColor(Jk),
      c = d => {
        d && (this._domNode.style.backgroundColor = d.toString(), this._domNode.style.zIndex = "1", this._domNode.style.width = "1000px", this._domNode.style.marginLeft = "0px", this._domNode.style.whiteSpace = "pre", this._domNode.style.fontFamily = "monospace", this._domNode.style.zIndex = "4", this._domNode.className = "import-prediction-widget", this.updateTextContent(), this._domNode.classList.add("fancy"));
      };
    this._register(r.onDidColorThemeChange(d => {
      const h = d.getColor(Jk);
      c(h);
    })), c(l), this._textDomNode.style.fontSize = this._editor.getOption(54) + "px", this._register(this._configurationService.onDidChangeConfiguration(d => {
      d.affectsConfiguration("editor.fontSize") && (this._textDomNode.style.fontSize = this._configurationService.getValue("editor.fontSize") + "px");
    })), this._register(this._keybindingService.onDidUpdateKeybindings(() => {
      const d = this._keybindingService.lookupKeybinding(T$e)?.getLabel();
      this._tabKeybinding = d ?? void 0, this.updateTextContent();
    }));
    const u = this._keybindingService.lookupKeybinding(T$e)?.getLabel();
    this._tabKeybinding = u ?? void 0, this._editor.addContentWidget(this), this._register(this._editor.onDidChangeModelContent(() => this.updatePosition())), this._register(this._editor.onDidChangeCursorPosition(() => this.updatePosition())), this._domNode.addEventListener("mouseenter", () => {
      this._isHovering = !0, this.updateTextContent();
    }), this._domNode.addEventListener("mouseleave", () => {
      this._isHovering = !1, this.updateTextContent();
    });
  }
  updateTextContent() {
    const t = this._actionTitle.match(/import from "([^"]*)"|"from ((?:\w|\.|:)+) import |"import ((?:\w|\.|:)+)"|"import ((?:\w|\.|:)+) as ((?:\w|\.|:)+)"/),
      e = t ? t[1] ?? t[2] ?? t[3] ?? t[4] ?? "" : "",
      n = this._reactiveStorageService.applicationUserPersistentStorage.howManyTimesHasUserAcceptedImportPrediction ?? 0,
      i = this._isHovering || n < 3,
      r = this._tabKeybinding ? ` (press ${this._tabKeybinding} or ESC)` : " (press TAB or ESC)";
    i ? this._symbolName ? this._textDomNode.textContent = `import ${this._symbolName}${r}` : e.length > 0 ? this._textDomNode.textContent = `import from "${e}"${r}` : this._textDomNode.textContent = `import${r}` : e.length > 0 ? this._textDomNode.textContent = `\u2191 import from "${e}"` : this._textDomNode.textContent = "\u2191 import";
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
    const t = this._editor.getModel();
    if (t === null) return null;
    const e = t.getDecorationRange(this._decorationId);
    if (e === null || e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn) return this.hide(), null;
    const n = t.getLineMaxColumn(e.startLineNumber);
    return {
      position: {
        lineNumber: e.startLineNumber,
        column: n
      },
      preference: ber._posPref
    };
  }
  updatePosition() {
    this.getPosition() && this._editor.layoutContentWidget(this);
  }
};
ber._posPref = [0], ber = Ae([F(4, Ul), F(5, fi), F(6, ia), F(7, Nl)], ber), hu(), Rr(), Sn(), M6e(), ds(), Kg(), qt(), jc(), U4(), er();
var B6x = 5,
  U6x = 7,
  j6x = 4,
  $6x = 5,
  H6x = 5e3 * 60,
  W6x = !1,
  p3 = W6x ? console.log : () => {},
  Juu = t => t.match(/^Cannot find name '(.*?)'/)?.[1],
  Oty = t => t.match(/^"(.*?)" is not defined$/)?.[1],
  G6x = t => t.match(/^Could not find name `([^`]+)`/)?.[1],
  q6x = {
    ts: {
      2304: Juu,
      2503: Juu,
      2552: Juu
    },
    Pylance: {
      reportUndefinedVariable: Oty
    },
    basedpyright: {
      reportUndefinedVariable: Oty
    },
    Pyrefly: {
      "unknown-name": G6x
    }
  };
function edu(t) {
  const e = typeof t.code == "string" ? t.code : t.code?.value;
  if (!(t.source === void 0 || e === void 0)) return q6x[t.source]?.[e]?.(t.message);
}