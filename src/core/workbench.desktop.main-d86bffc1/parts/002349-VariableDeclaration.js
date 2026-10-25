var Ezo = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._editor = e, this._host = t, this._model = n, this._ghostTextIndicator = i, this._focusIsInMenu = r, this._instantiationService = s, this._tabAction = Os(o => this._model.read(o)?.tabAction.read(o) ?? pQ.Inactive), this._uiState = Os(this, o => {
      const a = this._model.read(o);
      if (!a || !this._constructorDone.read(o)) return;
      a.handleInlineEditShown();
      const c = a.inlineEdit;
      let l = FV.fromEdit(c.edit),
        u = c.edit.apply(c.originalText),
        h = K0i(l, c.originalText, new bXe(u));
      const p = c.originalText.lineRange.intersect(c.originalLineRange.join(Zl.ofLength(c.originalLineRange.startLineNumber, c.lineEdit.newLines.length)));
      let g = this.determineRenderState(a, o, h, new bXe(u), p);
      if (!g) {
        a.abort(`unable to determine view: tried to render ${this._previousView?.view}`);
        return;
      }
      if (g.kind === "sideBySide") {
        const v = YIb(u, c.modifiedLineRange);
        u = v.applyToString(u), l = zIb(l, v), h = K0i(l, c.originalText, new bXe(u));
      }
      return this._previewTextModel.setLanguage(this._editor.getModel().getLanguageId()), this._previewTextModel.getValue() !== u && this._previewTextModel.setValue(u), a.showCollapsed.read(o) && !this._indicator.read(o)?.isHoverVisible.read(o) && (g = {
        kind: "collapsed"
      }), {
        state: g,
        diff: h,
        edit: c,
        newText: u,
        newTextLineCount: c.modifiedLineRange.length,
        originalDisplayRange: p
      };
    }), this._indicatorCyclicDependencyCircuitBreaker = Qo(this, !1), this._indicator = lee(this, (o, a) => {
      if (!this._indicatorCyclicDependencyCircuitBreaker.read(o)) return;
      const c = O3({
          owner: this,
          equalsFn: oYe(MSi())
        }, u => {
          const h = this._ghostTextIndicator.read(u);
          if (h) return h.lineRange;
          const p = this._uiState.read(u);
          return p?.state?.kind === "insertionMultiLine" ? this._insertion.originalLines.read(u) : p?.originalDisplayRange;
        }),
        l = Os(this, u => {
          const h = this._model.read(u);
          if (h) return h;
          const p = this._ghostTextIndicator.read(u);
          return p ? p.model : h;
        });
      return a.add(this._instantiationService.createInstance(fzo, this._editorObs, c, this._gutterIndicatorOffset, this._host, l, this._inlineEditsIsHovered, this._focusIsInMenu));
    }), this._inlineEditsIsHovered = Os(this, o => this._sideBySide.isHovered.read(o) || this._wordReplacementViews.read(o).some(a => a.isHovered.read(o)) || this._deletion.isHovered.read(o) || this._inlineDiffView.isHovered.read(o) || this._lineReplacementView.isHovered.read(o) || this._insertion.isHovered.read(o)), this._gutterIndicatorOffset = Os(this, o => this._uiState.read(o)?.state?.kind === "insertionMultiLine" ? this._insertion.startLineOffset.read(o) : 0), this._editorObs = fR(this._editor), this._constructorDone = Qo(this, !1), this._previewTextModel = this._register(this._instantiationService.createInstance(wD, "", this._editor.getModel().getLanguageId(), {
      ...wD.DEFAULT_CREATION_OPTIONS,
      bracketPairColorizationOptions: {
        enabled: !0,
        independentColorPoolPerBracketType: !1
      }
    }, null, !1, !1)), this._sideBySide = this._register(this._instantiationService.createInstance(Qgr, this._editor, this._model.map(o => o?.inlineEdit), this._previewTextModel, this._uiState.map(o => o && o.state?.kind === "sideBySide" ? {
      newTextLineCount: o.newTextLineCount,
      originalDisplayRange: o.originalDisplayRange
    } : void 0), this._tabAction)), this._deletion = this._register(this._instantiationService.createInstance(nxb, this._editor, this._model.map(o => o?.inlineEdit), this._uiState.map(o => o && o.state?.kind === "deletion" ? {
      originalRange: o.state.originalRange,
      deletions: o.state.deletions
    } : void 0), this._tabAction)), this._insertion = this._register(this._instantiationService.createInstance(kzo, this._editor, this._uiState.map(o => o && o.state?.kind === "insertionMultiLine" ? {
      lineNumber: o.state.lineNumber,
      startColumn: o.state.column,
      text: o.state.text
    } : void 0), this._tabAction)), this._inlineCollapsedView = this._register(this._instantiationService.createInstance(JIb, this._editor, this._model.map((o, a) => this._uiState.read(a)?.state?.kind === "collapsed" ? o?.inlineEdit : void 0))), this._inlineDiffViewState = Os(this, o => {
      const a = this._uiState.read(o);
      if (!(!a || !a.state) && !(a.state.kind === "wordReplacements" || a.state.kind === "lineReplacement" || a.state.kind === "insertionMultiLine" || a.state.kind === "collapsed")) return {
        modifiedText: new bXe(a.newText),
        diff: a.diff,
        mode: a.state.kind,
        modifiedCodeEditor: this._sideBySide.previewEditor
      };
    }), this._inlineDiffView = this._register(new rxb(this._editor, this._inlineDiffViewState, this._previewTextModel)), this._useCodeShifting = this._editorObs.getOption(64).map(o => o.edits.allowCodeShifting), this._renderSideBySide = this._editorObs.getOption(64).map(o => o.edits.renderSideBySide), this._useMultiLineGhostText = this._editorObs.getOption(64).map(o => o.edits.useMultiLineGhostText), this._wordReplacementViews = W_n(this, this._uiState.map(o => o?.state?.kind === "wordReplacements" ? o.state.replacements : []), (o, a) => a.add(this._instantiationService.createInstance(LIt, this._editorObs, o, this._tabAction))), this._lineReplacementView = this._register(this._instantiationService.createInstance(wzo, this._editorObs, this._uiState.map(o => o?.state?.kind === "lineReplacement" ? {
      originalRange: o.state.originalRange,
      modifiedRange: o.state.modifiedRange,
      modifiedLines: o.state.modifiedLines,
      replacements: o.state.replacements
    } : void 0), this._tabAction)), this._register(aw((o, a) => {
      const c = this._model.read(o);
      c && a.add(It.any(this._sideBySide.onDidClick, this._deletion.onDidClick, this._lineReplacementView.onDidClick, this._insertion.onDidClick, ...this._wordReplacementViews.read(o).map(l => l.onDidClick), this._inlineDiffView.onDidClick)(l => {
        this._viewHasBeenShownLongerThan(350) && (l.preventDefault(), c.accept());
      }));
    })), this._indicator.recomputeInitiallyAndOnChange(this._store), this._wordReplacementViews.recomputeInitiallyAndOnChange(this._store), this._indicatorCyclicDependencyCircuitBreaker.set(!0, void 0), this._constructorDone.set(!0, void 0);
  }
  getCacheId(e) {
    const t = e.inlineEdit;
    return this._host.get()?.inPartialAcceptFlow.get() ? `${t.inlineCompletion.id}_${t.edit.edits.map(n => n.range.toString() + n.text).join(",")}` : t.inlineCompletion.id;
  }
  determineView(e, t, n, i, r) {
    const s = e.inlineEdit,
      o = this._previousView?.id === this.getCacheId(e),
      a = this._previousView?.editorWidth !== this._editorObs.layoutInfoWidth.read(t) && (this._previousView?.view === "sideBySide" || this._previousView?.view === "lineReplacement");
    if (o && !a) return this._previousView.view;
    const c = n.flatMap(f => f.innerChanges ?? []),
      l = c.length === 1;
    if (l && this._useCodeShifting.read(t) !== "never" && axb(n, s.cursorPosition)) return "insertionInline";
    if (c.map(f => ({
      original: s.originalText.getValueOfRange(f.originalRange),
      modified: i.getValueOfRange(f.modifiedRange)
    })).every(({
      original: f,
      modified: v
    }) => v.trim() === "" && f.length > 0 && (f.length > v.length || f.trim() !== ""))) return "deletion";
    if (cxb(n) && this._useMultiLineGhostText.read(t) && this._useCodeShifting.read(t) === "always") return "insertionMultiLine";
    const h = s.originalLineRange.length,
      p = s.modifiedLineRange.length;
    return c.every(f => jP.ofRange(f.originalRange).columnCount < LIt.MAX_LENGTH && jP.ofRange(f.modifiedRange).columnCount < LIt.MAX_LENGTH) && l && h === 1 && p === 1 && (!c.some(f => f.originalRange.isEmpty()) || !aPp(c.map(f => new FE(f.originalRange, "")), s.originalText).some(f => f.range.isEmpty() && jP.ofRange(f.range).columnCount < LIt.MAX_LENGTH)) ? "wordReplacements" : h > 0 && p > 0 ? this._renderSideBySide.read(t) !== "never" && Qgr.fitsInsideViewport(this._editor, this._previewTextModel, s, r, t) ? "sideBySide" : "lineReplacement" : "sideBySide";
  }
  determineRenderState(e, t, n, i, r) {
    const s = e.inlineEdit,
      o = this.determineView(e, t, n, i, r);
    switch (this._previousView = {
      id: this.getCacheId(e),
      view: o,
      editorWidth: this._editor.getLayoutInfo().width,
      timestamp: Date.now()
    }, o) {
      case "insertionInline":
        return {
          kind: "insertionInline"
        };
      case "sideBySide":
        return {
          kind: "sideBySide"
        };
      case "collapsed":
        return {
          kind: "collapsed"
        };
    }
    const a = n.flatMap(l => l.innerChanges ?? []);
    if (o === "deletion") return {
      kind: "deletion",
      originalRange: s.originalLineRange,
      deletions: a.map(l => l.originalRange)
    };
    if (o === "insertionMultiLine") {
      const l = a[0];
      return {
        kind: "insertionMultiLine",
        lineNumber: l.originalRange.startLineNumber,
        column: l.originalRange.startColumn,
        text: i.getValueOfRange(l.modifiedRange)
      };
    }
    const c = a.map(l => new FE(l.originalRange, i.getValueOfRange(l.modifiedRange)));
    if (c.length !== 0) {
      if (o === "wordReplacements") {
        let l = lxb(c, s.originalText);
        return l.some(u => u.range.isEmpty()) && (l = aPp(c, s.originalText)), {
          kind: "wordReplacements",
          replacements: l
        };
      }
      if (o === "lineReplacement") return {
        kind: "lineReplacement",
        originalRange: s.originalLineRange,
        modifiedRange: s.modifiedLineRange,
        modifiedLines: s.modifiedLineRange.mapToLineArray(l => i.getLineAt(l)),
        replacements: a.map(l => ({
          originalRange: l.originalRange,
          modifiedRange: l.modifiedRange
        }))
      };
    }
  }
  _viewHasBeenShownLongerThan(e) {
    const t = this._previousView?.timestamp;
    if (!t) throw new ld("viewHasBeenShownLongThan called before a view has been shown");
    return Date.now() - t >= e;
  }
};
Ezo = re([C(5, wt)], Ezo);
function axb(e, t) {
  if (!t) return !1;
  const n = t;
  return e.every(r => r.innerChanges.every(s => i(s)));
  function i(r) {
    if (!r.originalRange.isEmpty() || !(r.modifiedRange.startLineNumber === r.modifiedRange.endLineNumber)) return !1;
    const o = r.originalRange.getStartPosition();
    return !!(n.isBeforeOrEqual(o) || o.lineNumber < n.lineNumber);
  }
}
function cxb(e) {
  const t = e.flatMap(i => i.innerChanges ?? []);
  if (t.length !== 1) return !1;
  const n = t[0];
  return !(!n.originalRange.isEmpty() || n.modifiedRange.startLineNumber === n.modifiedRange.endLineNumber);
}
function lxb(e, t) {
  return cPp(e, t, n => /^[a-zA-Z]$/.test(n));
}
function aPp(e, t) {
  return cPp(e, t, n => !/^\s$/.test(n));
}
function cPp(e, t, n) {
  const i = [];
  e.sort((s, o) => _t.compareRangesUsingStarts(s.range, o.range));
  for (const s of e) {
    let o = s.range.startColumn - 1,
      a = s.range.endColumn - 2,
      c = "",
      l = "";
    const u = t.getLineAt(s.range.startLineNumber),
      h = t.getLineAt(s.range.endLineNumber);
    if (r(u[o])) for (; r(u[o - 1]);) c = u[o - 1] + c, o--;
    if (r(h[a]) || a < o) for (; r(h[a + 1]);) l += h[a + 1], a++;
    let p = new FE(new _t(s.range.startLineNumber, o + 1, s.range.endLineNumber, a + 2), c + s.text + l);
    i.length > 0 && _t.areIntersectingOrTouching(i[i.length - 1].range, p.range) && (p = FE.joinEdits([i.pop(), p], t)), i.push(p);
  }
  function r(s) {
    return s === void 0 ? !1 : n(s);
  }
  return i;
}
var EHn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._editor = e, this._edit = t, this._model = n, this._focusIsInMenu = i, this._inlineEdit = Os(this, s => {
      const o = this._model.read(s);
      if (!o) return;
      const a = this._edit.read(s);
      if (!a) return;
      const c = this._editor.getModel();
      if (!c) return;
      const l = o.inlineEditState.read(s)?.inlineCompletion.updatedEdit.read(s);
      if (!l) return;
      const h = (o.inPartialAcceptFlow.read(s) ? [l.edits[0]] : l.edits).map(f => {
          const v = _t.fromPositions(c.getPositionAt(f.replaceRange.start), c.getPositionAt(f.replaceRange.endExclusive));
          return new FE(v, f.newText);
        }),
        p = new wee(h),
        g = new svt(c);
      return new VDp(g, p, o.primaryPosition.read(void 0), a.commands, a.inlineCompletion);
    }), this._inlineEditModel = Os(this, s => {
      const o = this._model.read(s);
      if (!o) return;
      const a = this._inlineEdit.read(s);
      if (!a) return;
      const c = Os(this, l => {
        if (this._editorObs.isFocused.read(l)) {
          if (o.tabShouldJumpToInlineEdit.read(l)) return pQ.Jump;
          if (o.tabShouldAcceptInlineEdit.read(l)) return pQ.Accept;
        }
        return pQ.Inactive;
      });
      return new qDp(o, a, c);
    }), this._inlineEditHost = Os(this, s => {
      const o = this._model.read(s);
      if (o) return new EIb(o);
    }), this._ghostTextIndicator = Os(this, s => {
      const o = this._model.read(s);
      if (!o) return;
      const a = o.inlineCompletionState.read(s);
      if (!a) return;
      const c = a.inlineCompletion;
      if (!c || !c.sourceInlineCompletion.showInlineEditMenu) return;
      const l = Zl.ofLength(a.primaryGhostText.lineNumber, 1);
      return new IIb(this._editor, o, l, c);
    }), this._editorObs = fR(this._editor), this._register(r.createInstance(Ezo, this._editor, this._inlineEditHost, this._inlineEditModel, this._ghostTextIndicator, this._focusIsInMenu));
  }
};
EHn.hot = pSn(EHn), EHn = re([C(4, wt)], EHn);
var Izo = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._editor = e, this._model = t, this._focusIsInMenu = n, this._instantiationService = i, this._ghostTexts = Os(this, r => this._model.read(r)?.ghostTexts.read(r) ?? []), this._inlineEdit = Os(this, r => this._model.read(r)?.inlineEditState.read(r)?.inlineEdit), this._everHadInlineEdit = v9e(this, (r, s) => s || !!this._inlineEdit.read(r) || !!this._model.read(r)?.inlineCompletionState.read(r)?.inlineCompletion?.sourceInlineCompletion.showInlineEditMenu), this._inlineEditWidget = lue(r => {
      if (this._everHadInlineEdit.read(r)) return this._instantiationService.createInstance(EHn.hot.read(r), this._editor, this._inlineEdit, this._model, this._focusIsInMenu);
    }), this._stablizedGhostTexts = _7v(this._ghostTexts, this._store), this._editorObs = fR(this._editor), this._ghostTextWidgets = W_n(this, this._stablizedGhostTexts, (r, s) => lue(o => this._instantiationService.createInstance(Oet.hot.read(o), this._editor, {
      ghostText: r,
      warning: this._model.map((a, c) => {
        const l = a?.warning?.read(c);
        return l ? {
          icon: l.icon
        } : void 0;
      }),
      minReservedLineCount: Nw(0),
      targetTextModel: this._model.map(a => a?.textModel)
    }, this._editorObs.getOption(64).map(a => ({
      syntaxHighlightingEnabled: a.syntaxHighlightingEnabled
    })), !1, !1)).recomputeInitiallyAndOnChange(s)).recomputeInitiallyAndOnChange(this._store), this._inlineEditWidget.recomputeInitiallyAndOnChange(this._store), this._fontFamily = this._editorObs.getOption(64).map(r => r.fontFamily), this._register(s7g(Os(r => {
      const s = this._fontFamily.read(r);
      return s === "" || s === "default" ? "" : `
.monaco-editor .ghost-text-decoration,
.monaco-editor .ghost-text-decoration-preview,
.monaco-editor .ghost-text {
	font-family: ${s};
}`;
    }))), this._register(new F1i(this._editor, this._model, this._instantiationService));
  }
  shouldShowHoverAtViewZone(e) {
    return this._ghostTextWidgets.get()[0]?.get().ownsViewZone(e) ?? !1;
  }
};
Izo = re([C(3, wt)], Izo), O1i();
var F1 = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.editor = e, this._instantiationService = t, this._contextKeyService = n, this._configurationService = i, this._commandService = r, this._debounceService = s, this._languageFeaturesService = o, this._accessibilitySignalService = a, this._keybindingService = c, this._accessibilityService = l, this._enabled = Os(this, p => this._enabledInConfig.read(p) && (!this._isScreenReaderEnabled.read(p) || !this._editorDictationInProgress.read(p))), this._focusIsInMenu = Qo(this, !1), this._focusIsInEditorOrMenu = Os(this, p => {
      const g = this._editorObs.isFocused.read(p),
        f = this._focusIsInMenu.read(p);
      return g || f;
    }), this._cursorIsInIndentation = Os(this, p => {
      const g = this._editorObs.cursorPosition.read(p);
      if (g === null) return !1;
      const f = this._editorObs.model.read(p);
      if (!f) return !1;
      this._editorObs.versionId.read(p);
      const v = f.getLineIndentColumn(g.lineNumber);
      return g.column <= v;
    }), this.model = lue(this, p => {
      if (this._editorObs.isReadonly.read(p)) return;
      const g = this._editorObs.model.read(p);
      return g ? this._instantiationService.createInstance(zqo, g, this._suggestWidgetAdapter.selectedItem, this._editorObs.versionId, this._positions, this._debounceValue, this._enabled, this.editor) : void 0;
    }), this._playAccessibilitySignal = bY(this), this._editorObs = fR(this.editor), this._positions = Os(this, p => this._editorObs.selections.read(p)?.map(g => g.getEndPosition()) ?? [new Yn(1, 1)]), this._suggestWidgetAdapter = this._register(new TIb(this._editorObs, p => this.model.get()?.handleSuggestAccepted(p), () => this.model.get()?.selectedInlineCompletion.get()?.toSingleTextEdit(void 0))), this._enabledInConfig = Yp(this, this.editor.onDidChangeConfiguration, () => this.editor.getOption(64).enabled), this._isScreenReaderEnabled = Yp(this, this._accessibilityService.onDidChangeScreenReaderOptimized, () => this._accessibilityService.isScreenReaderOptimized()), this._editorDictationInProgress = Yp(this, this._contextKeyService.onDidChangeContext, () => this._contextKeyService.getContext(this.editor.getDomNode()).getValue("editorDictation.inProgress") === !0), this._debounceValue = this._debounceService.for(this._languageFeaturesService.inlineCompletionsProvider, "InlineCompletionsDebounce", {
      min: 50,
      max: 50
    }), this.model.recomputeInitiallyAndOnChange(this._store), this._hideInlineEditOnSelectionChange = this._editorObs.getOption(64).map(p => !0), this._view = this._register(this._instantiationService.createInstance(Izo, this.editor, this.model, this._focusIsInMenu)), F1._instances.add(this), this._register(en(() => F1._instances.delete(this))), this._register(Kc(p => {
      const g = this.model.read(p);
      if (g && g.state.read(p) !== void 0) for (const f of F1._instances) f !== this && f.reject();
    })), this._register(KO(this._editorObs.onDidType, (p, g) => {
      this._enabled.get() && this.model.get()?.trigger();
    })), this._register(KO(this._editorObs.onDidPaste, (p, g) => {
      this._enabled.get() && this.model.get()?.trigger();
    })), this._register(this._commandService.onDidExecuteCommand(p => {
      if (new Set([SMe.Tab.id, SMe.DeleteLeft.id, SMe.DeleteRight.id, t9t, "acceptSelectedSuggestion"]).has(p.commandId) && e.hasTextFocus() && this._enabled.get()) {
        let f = !1;
        p.commandId === t9t && (f = !0), this._editorObs.forceUpdate(v => {
          this.model.get()?.trigger(v, {
            noDelay: f
          });
        });
      }
    })), this._register(KO(this._editorObs.selections, (p, g, f) => {
      if (f.some(v => v.reason === 3 || v.source === "api")) {
        if (!this._hideInlineEditOnSelectionChange.get() && this.model.get()?.state.get()?.kind === "inlineEdit") return;
        const v = this.model.get();
        if (!v) return;
        v.state.get()?.kind === "ghostText" && this.model.get()?.stop();
      }
    })), this._register(Kc(p => {
      if (this._focusIsInEditorOrMenu.read(p) || this._contextKeyService.getContextKeyValue("accessibleViewIsShown") || this._configurationService.getValue("editor.inlineSuggest.keepOnBlur") || e.getOption(64).keepOnBlur || Oue.dropDownVisible) return;
      const f = this.model.read(void 0);
      f && (f.state.read(void 0)?.inlineCompletion?.request.isExplicitRequest && f.inlineEditAvailable.read(void 0) || Gh(v => {
        f.stop("automatic", v);
      }));
    })), this._register(Kc(p => {
      const g = this.model.read(p)?.inlineCompletionState.read(p);
      g?.suggestItem ? g.primaryGhostText.lineCount >= 2 && this._suggestWidgetAdapter.forceRenderingAbove() : this._suggestWidgetAdapter.stopForceRenderingAbove();
    })), this._register(en(() => {
      this._suggestWidgetAdapter.stopForceRenderingAbove();
    }));
    const u = v9e(this, (p, g) => {
      const v = this.model.read(p)?.state.read(p);
      return this._suggestWidgetAdapter.selectedItem.get() ? g : v?.inlineCompletion?.semanticId;
    });
    this._register(H8g(Os(p => (this._playAccessibilitySignal.read(p), u.read(p), {})), async (p, g, f, v) => {
      const b = this.model.get(),
        y = b?.state.get();
      if (!y || !b) return;
      const w = y.kind === "ghostText" ? b.textModel.getLineContent(y.primaryGhostText.lineNumber) : "";
      await $l(50, Kmt(v)), await g9e(this._suggestWidgetAdapter.selectedItem, dm, () => !1, Kmt(v)), await this._accessibilitySignalService.playSignal(Of.inlineSuggestion), this.editor.getOption(8) && (y.kind === "ghostText" ? this._provideScreenReaderUpdate(y.primaryGhostText.renderForScreenReader(w)) : this._provideScreenReaderUpdate(""));
    })), this._register(this._configurationService.onDidChangeConfiguration(p => {
      p.affectsConfiguration("accessibility.verbosity.inlineCompletions") && this.editor.updateOptions({
        inlineCompletionsAccessibilityVerbose: this._configurationService.getValue("accessibility.verbosity.inlineCompletions")
      });
    })), this.editor.updateOptions({
      inlineCompletionsAccessibilityVerbose: this._configurationService.getValue("accessibility.verbosity.inlineCompletions")
    });
    const h = new f9u(this._contextKeyService);
    this._register(h.bind(Xb.cursorInIndentation, this._cursorIsInIndentation)), this._register(h.bind(Xb.hasSelection, p => !this._editorObs.cursorSelection.read(p)?.isEmpty())), this._register(h.bind(Xb.cursorAtInlineEdit, this.model.map((p, g) => p?.inlineEditState?.read(g)?.cursorAtInlineEdit))), this._register(h.bind(Xb.tabShouldAcceptInlineEdit, this.model.map((p, g) => !!p?.tabShouldAcceptInlineEdit.read(g)))), this._register(h.bind(Xb.tabShouldJumpToInlineEdit, this.model.map((p, g) => !!p?.tabShouldJumpToInlineEdit.read(g)))), this._register(h.bind(Xb.inlineEditVisible, p => this.model.read(p)?.inlineEditState.read(p) !== void 0)), this._register(h.bind(Xb.inlineSuggestionHasIndentation, p => this.model.read(p)?.getIndentationInfo(p)?.startsWithIndentation)), this._register(h.bind(Xb.inlineSuggestionHasIndentationLessThanTabSize, p => this.model.read(p)?.getIndentationInfo(p)?.startsWithIndentationLessThanTabSize)), this._register(h.bind(Xb.suppressSuggestions, p => {
      const f = this.model.read(p)?.inlineCompletionState.read(p);
      return f?.primaryGhostText && f?.inlineCompletion ? f.inlineCompletion.source.inlineCompletions.suppressSuggestions : void 0;
    })), this._register(h.bind(Xb.inlineSuggestionVisible, p => {
      const f = this.model.read(p)?.inlineCompletionState.read(p);
      return !!f?.inlineCompletion && f?.primaryGhostText !== void 0 && !f?.primaryGhostText.isEmpty();
    })), this._register(this._instantiationService.createInstance(Vqo, this.editor));
  }
  static getInFocusedEditorOrParent(e) {
    const t = Khs(e);
    return t ? F1.get(t) : null;
  }
  static get(e) {
    return CEb(e.getContribution(F1.ID));
  }
  playAccessibilitySignal(e) {
    this._playAccessibilitySignal.trigger(e);
  }
  _provideScreenReaderUpdate(e) {
    const t = this._contextKeyService.getContextKeyValue("accessibleViewIsShown"),
      n = this._keybindingService.lookupKeybinding("editor.action.accessibleView");
    let i;
    !t && n && this.editor.getOption(155) && (i = k(1345, null, n.getAriaLabel())), Gy(i ? e + ", " + i : e);
  }
  shouldShowHoverAt(e) {
    const t = this.model.get()?.primaryGhostText.get();
    return t ? t.parts.some(n => e.containsPosition(new Yn(t.lineNumber, n.column))) : !1;
  }
  shouldShowHoverAtViewZone(e) {
    return this._view.shouldShowHoverAtViewZone(e);
  }
  reject() {
    Gh(e => {
      const t = this.model.get();
      t && t.stop("explicitCancel", e);
    });
  }
  jump() {
    const e = this.model.get();
    e && e.jump();
  }
};
F1._instances = new Set(), F1.hot = pSn(F1), F1.ID = "editor.contrib.inlineCompletionsController", F1 = re([C(1, wt), C(2, Tn), C(3, qt), C(4, Wn), C(5, Cee), C(6, sl), C(7, P0), C(8, Yr), C(9, Cm)], F1), I(), Na(), Vn(), sd(), we(), Ct(), kd(), dn(), ea(), Mn(), xo(), Sn(), e9(), O0(), wo(), jr(), Ks(), qE(), t9(), hm(), T8(), I(), hm();
function Jst() {
  return !Dc.localMode;
}
var xzo = new Mt("cppSuggestion", !1),
  Fz = new Mt("backgroundComposerEnabled", !1),
  uxb = new Mt("showBackgroundAgentHistoryAction", !1),
  MQt = new Mt("isSharedChatsEnabled", !1),
  Jgr = new Mt("isSharedCanvasesEnabled", !1),
  dxb = new Mt("hasEnvironmentJsonOnDisk", !1),
  Azo = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this._reactiveStorageService = e, this._storageService = t, this.contextKeyService = n, this._configurationService = i, this._backgroundComposerDataService = r, this._aiServerConfigService = s, this._cursorAuthenticationService = o, this._privateInferenceEnablementService = a, this._cppService = c, this._codeEditorService = l, this._environmentService = u, this._experimentService = h, this._cppSuggestionListener = this._register(new on()), this._sharedChatsGatesListener = this._register(new on()), this._sharedCanvasesGatesListener = this._register(new on()), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
    }
    bindInitialKeys() {
      this._bindCppSuggestionKey(), this._bindBackgroundComposerEnabledKey(), this._bindShowBackgroundAgentHistoryActionKey(), this._bindIsSharedChatsEnabledKey(), this._bindIsSharedCanvasesEnabledKey(), this._bindComposerSubmitOnCmdEnterKey(), this._bindHasEnvironmentJsonOnDiskKey();
    }
    _bindCppSuggestionKey() {
      const e = xzo.bindTo(this.contextKeyService),
        t = () => {
          this._cppSuggestionListener.value = this._cppService.suggestion.event(() => {
            const n = this._configurationService.getValue(E_n) === !0;
            e.set(this._cppService.suggestion.value !== void 0 && n);
          });
        };
      this._codeEditorService.listCodeEditors().length > 0 ? t() : this._cppSuggestionListener.value = It.once(this._codeEditorService.onCodeEditorAdd)(t);
    }
    _bindBackgroundComposerEnabledKey() {
      const e = Fz.bindTo(this.contextKeyService);
      this.reactiveStorageRoot.onChangeEffect({
        deps: [() => this._cursorAuthenticationService.reactivePrivacyMode(), () => this._cursorAuthenticationService.isBackgroundComposerEnabled()],
        onChange: () => {
          e.set(this._cursorAuthenticationService.isBackgroundComposerEnabled());
        },
        runNowToo: !0
      });
    }
    _bindShowBackgroundAgentHistoryActionKey() {
      const e = uxb.bindTo(this.contextKeyService);
      e.set(!1), this.reactiveStorageRoot.onChangeEffect({
        deps: [() => this._aiServerConfigService.cachedServerConfig.backgroundComposerConfig?.showBackgroundAgentHistoryAction],
        onChange: () => {
          const t = this._aiServerConfigService.cachedServerConfig.backgroundComposerConfig?.showBackgroundAgentHistoryAction ?? !1;
          e.set(t);
        },
        runNowToo: !0
      });
    }
    _bindIsSharedChatsEnabledKey() {
      const e = MQt.bindTo(this.contextKeyService),
        t = () => {
          const n = Jst() && XD(this._privateInferenceEnablementService, "share-conversation") && this._experimentService.checkFeatureGate("shared_chats", {
            disableExposureLog: !1
          });
          e.set(n);
        };
      t(), this._sharedChatsGatesListener.value = this._experimentService.onDidChangeGates(n => {
        (n.changedGates === void 0 || n.changedGates.has("shared_chats")) && t();
      });
    }
    _bindIsSharedCanvasesEnabledKey() {
      const e = Jgr.bindTo(this.contextKeyService),
        t = () => {
          const n = !Dc.localMode && this._experimentService.checkFeatureGate("shared_canvases", {
            disableExposureLog: !1
          });
          e.set(n);
        };
      t(), this._sharedCanvasesGatesListener.value = this._experimentService.onDidChangeGates(n => {
        (n.changedGates === void 0 || n.changedGates.has("shared_canvases")) && t();
      });
    }
    _bindComposerSubmitOnCmdEnterKey() {
      const e = WXi.bindTo(this.contextKeyService),
        t = this._register(Rh(this._storageService, "chatSubmitOnCmdEnter")),
        n = () => {
          e.set(t.get() === !0);
        };
      this.reactiveStorageRoot.onChangeEffect({
        deps: [() => t.get()],
        onChange: n,
        runNowToo: !0
      });
    }
    _bindHasEnvironmentJsonOnDiskKey() {
      if (this._environmentService.isGlass) return;
      const e = dxb.bindTo(this.contextKeyService);
      this.reactiveStorageRoot.onChangeEffect({
        deps: [() => this._backgroundComposerDataService.data.hasEnvironmentJsonOnDisk],
        onChange: () => {
          e.set(this._backgroundComposerDataService.data.hasEnvironmentJsonOnDisk ?? !1);
        },
        runNowToo: !0
      });
    }
  };
Azo = re([C(0, Co), C(1, _n), C(2, Tn), C(3, qt), C(4, iE), C(5, KS), C(6, Xs), C(7, A1), C(8, D2), C(9, ic), C(10, nr), C(11, zr)], Azo), un(UWi, Azo, 1), ea();
var lPp = class eQm extends Ka {
  constructor() {
    super({
      id: eQm.ID,
      label: De(1323, "Show Next Inline Suggestion"),
      precondition: he.and(mn.writable, Xb.inlineSuggestionVisible),
      kbOpts: {
        weight: 100,
        primary: Me.Alt | ve.BracketRight
      }
    });
  }
  async run(t, n) {
    F1.get(n)?.model.get()?.next();
  }
};
lPp.ID = xhs;
var hxb = lPp,
  uPp = class tQm extends Ka {
    constructor() {
      super({
        id: tQm.ID,
        label: De(1324, "Show Previous Inline Suggestion"),
        precondition: he.and(mn.writable, Xb.inlineSuggestionVisible),
        kbOpts: {
          weight: 100,
          primary: Me.Alt | ve.BracketLeft
        }
      });
    }
    async run(t, n) {
      F1.get(n)?.model.get()?.previous();
    }
  };
uPp.ID = Ihs;
var pxb = uPp,
  mxb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.trigger",
        label: De(1325, "Trigger Inline Suggestion"),
        precondition: mn.writable
      });
    }
    async run(e, t) {
      const n = F1.get(t);
      await A8g(async i => {
        await n?.model.get()?.triggerExplicitly(i), n?.playAccessibilitySignal(i);
      });
    }
  },
  gxb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.triggerInlineEditExplicit",
        label: De(1326, "Trigger Next Edit Suggestion"),
        precondition: mn.writable
      });
    }
    async run(e, t) {
      const n = e.get(pi),
        i = F1.get(t);
      await i?.model.get()?.triggerExplicitly(void 0, !0), i?.model.get()?.inlineEditAvailable.get() || n.notify({
        severity: _i.Info,
        message: k(1314, null)
      });
    }
  },
  fxb = class extends h2 {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.triggerInlineEdit",
        precondition: mn.writable
      });
    }
    async runEditorCommand(e, t, n) {
      await F1.get(t)?.model.get()?.trigger(void 0, {
        onlyFetchInlineEdits: !0
      });
    }
  },
  vxb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.acceptNextWord",
        label: De(1327, "Accept Next Word Of Inline Suggestion"),
        alias: "Accept Next Word Of Inline Suggestion",
        precondition: he.and(mn.writable, he.or(Xb.inlineSuggestionVisible, xzo)),
        kbOpts: {
          weight: 101,
          primary: Me.CtrlCmd | ve.RightArrow,
          kbExpr: he.and(mn.writable, he.or(Xb.inlineSuggestionVisible, xzo))
        },
        menuOpts: [{
          menuId: Le.InlineSuggestionToolbar,
          title: k(1315, null),
          group: "primary",
          order: 2
        }]
      });
    }
    async run(e, t) {
      const n = e?.get(D2),
        i = e?.get(Tn);
      if (n && (await n.acceptNextWord()) || i === void 0 || !i.getContextKeyValue(Xb.inlineSuggestionVisible.key)) return;
      const r = F1.get(t);
      await r?.model.get()?.acceptNextWord(r.editor);
    }
  },
  _xb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.acceptNextLine",
        label: De(1328, "Accept Next Line Of Inline Suggestion"),
        precondition: he.and(mn.writable, Xb.inlineSuggestionVisible),
        kbOpts: {
          weight: 101
        },
        menuOpts: [{
          menuId: Le.InlineSuggestionToolbar,
          title: k(1316, null),
          group: "secondary",
          order: 2
        }]
      });
    }
    async run(e, t) {
      const n = F1.get(t);
      await n?.model.get()?.acceptNextLine(n.editor);
    }
  },
  bxb = class extends Ka {
    constructor() {
      super({
        id: t9t,
        label: De(1329, "Accept Inline Suggestion"),
        alias: "Accept Inline Suggestion",
        precondition: he.or(Xb.inlineSuggestionVisible, Xb.inlineEditVisible),
        menuOpts: [{
          menuId: Le.InlineSuggestionToolbar,
          title: k(1317, null),
          group: "primary",
          order: 2
        }, {
          menuId: Le.InlineEditsActions,
          title: k(1318, null),
          group: "primary",
          order: 2
        }],
        kbOpts: [{
          primary: ve.Tab,
          weight: 200,
          kbExpr: he.or(he.and(Xb.inlineSuggestionVisible, mn.tabMovesFocus.toNegated(), Um.Visible.toNegated(), mn.hoverFocused.toNegated(), Xb.inlineSuggestionHasIndentationLessThanTabSize), he.and(Xb.inlineEditVisible, mn.tabMovesFocus.toNegated(), Um.Visible.toNegated(), mn.hoverFocused.toNegated(), Xb.tabShouldAcceptInlineEdit))
        }]
      });
    }
    async run(e, t) {
      const n = F1.getInFocusedEditorOrParent(e);
      n && (n.model.get()?.accept(n.editor), n.editor.focus());
    }
  };
rs.registerKeybindingRule({
  id: t9t,
  weight: 202,
  primary: ve.Tab,
  when: he.and(Xb.inInlineEditsPreviewEditor)
});