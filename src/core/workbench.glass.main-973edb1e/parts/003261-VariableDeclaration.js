var I4c = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._editor = t, this._host = e, this._model = n, this._ghostTextIndicator = i, this._focusIsInMenu = r, this._instantiationService = s, this._tabAction = ea(o => this._model.read(o)?.tabAction.read(o) ?? Zce.Inactive), this._uiState = ea(this, o => {
      const a = this._model.read(o);
      if (!a || !this._constructorDone.read(o)) return;
      a.handleInlineEditShown();
      const l = a.inlineEdit;
      let c = tne.fromEdit(l.edit),
        u = l.edit.apply(l.originalText),
        d = u2r(c, l.originalText, new q1t(u));
      const h = l.originalText.lineRange.intersect(l.originalLineRange.join(md.ofLength(l.originalLineRange.startLineNumber, l.lineEdit.newLines.length)));
      let p = this.determineRenderState(a, o, d, new q1t(u), h);
      if (!p) {
        a.abort(`unable to determine view: tried to render ${this._previousView?.view}`);
        return;
      }
      if (p.kind === "sideBySide") {
        const g = IfE(u, l.modifiedLineRange);
        u = g.applyToString(u), c = TfE(c, g), d = u2r(c, l.originalText, new q1t(u));
      }
      return this._previewTextModel.setLanguage(this._editor.getModel().getLanguageId()), this._previewTextModel.getValue() !== u && this._previewTextModel.setValue(u), a.showCollapsed.read(o) && !this._indicator.read(o)?.isHoverVisible.read(o) && (p = {
        kind: "collapsed"
      }), {
        state: p,
        diff: d,
        edit: l,
        newText: u,
        newTextLineCount: l.modifiedLineRange.length,
        originalDisplayRange: h
      };
    }), this._indicatorCyclicDependencyCircuitBreaker = Sc(this, !1), this._indicator = Jde(this, (o, a) => {
      if (!this._indicatorCyclicDependencyCircuitBreaker.read(o)) return;
      const l = A8({
          owner: this,
          equalsFn: xyt(CIr())
        }, u => {
          const d = this._ghostTextIndicator.read(u);
          if (d) return d.lineRange;
          const h = this._uiState.read(u);
          return h?.state?.kind === "insertionMultiLine" ? this._insertion.originalLines.read(u) : h?.originalDisplayRange;
        }),
        c = ea(this, u => {
          const d = this._model.read(u);
          if (d) return d;
          const h = this._ghostTextIndicator.read(u);
          return h ? h.model : d;
        });
      return a.add(this._instantiationService.createInstance(v4c, this._editorObs, l, this._gutterIndicatorOffset, this._host, c, this._inlineEditsIsHovered, this._focusIsInMenu));
    }), this._inlineEditsIsHovered = ea(this, o => this._sideBySide.isHovered.read(o) || this._wordReplacementViews.read(o).some(a => a.isHovered.read(o)) || this._deletion.isHovered.read(o) || this._inlineDiffView.isHovered.read(o) || this._lineReplacementView.isHovered.read(o) || this._insertion.isHovered.read(o)), this._gutterIndicatorOffset = ea(this, o => this._uiState.read(o)?.state?.kind === "insertionMultiLine" ? this._insertion.startLineOffset.read(o) : 0), this._editorObs = G3(this._editor), this._constructorDone = Sc(this, !1), this._previewTextModel = this._register(this._instantiationService.createInstance(sB, "", this._editor.getModel().getLanguageId(), {
      ...sB.DEFAULT_CREATION_OPTIONS,
      bracketPairColorizationOptions: {
        enabled: !0,
        independentColorPoolPerBracketType: !1
      }
    }, null, !1, !1)), this._sideBySide = this._register(this._instantiationService.createInstance(Kqs, this._editor, this._model.map(o => o?.inlineEdit), this._previewTextModel, this._uiState.map(o => o && o.state?.kind === "sideBySide" ? {
      newTextLineCount: o.newTextLineCount,
      originalDisplayRange: o.originalDisplayRange
    } : void 0), this._tabAction)), this._deletion = this._register(this._instantiationService.createInstance(NfE, this._editor, this._model.map(o => o?.inlineEdit), this._uiState.map(o => o && o.state?.kind === "deletion" ? {
      originalRange: o.state.originalRange,
      deletions: o.state.deletions
    } : void 0), this._tabAction)), this._insertion = this._register(this._instantiationService.createInstance(w4c, this._editor, this._uiState.map(o => o && o.state?.kind === "insertionMultiLine" ? {
      lineNumber: o.state.lineNumber,
      startColumn: o.state.column,
      text: o.state.text
    } : void 0), this._tabAction)), this._inlineCollapsedView = this._register(this._instantiationService.createInstance(PfE, this._editor, this._model.map((o, a) => this._uiState.read(a)?.state?.kind === "collapsed" ? o?.inlineEdit : void 0))), this._inlineDiffViewState = ea(this, o => {
      const a = this._uiState.read(o);
      if (!(!a || !a.state) && !(a.state.kind === "wordReplacements" || a.state.kind === "lineReplacement" || a.state.kind === "insertionMultiLine" || a.state.kind === "collapsed")) return {
        modifiedText: new q1t(a.newText),
        diff: a.diff,
        mode: a.state.kind,
        modifiedCodeEditor: this._sideBySide.previewEditor
      };
    }), this._inlineDiffView = this._register(new OfE(this._editor, this._inlineDiffViewState, this._previewTextModel)), this._useCodeShifting = this._editorObs.getOption(64).map(o => o.edits.allowCodeShifting), this._renderSideBySide = this._editorObs.getOption(64).map(o => o.edits.renderSideBySide), this._useMultiLineGhostText = this._editorObs.getOption(64).map(o => o.edits.useMultiLineGhostText), this._wordReplacementViews = Xoi(this, this._uiState.map(o => o?.state?.kind === "wordReplacements" ? o.state.replacements : []), (o, a) => a.add(this._instantiationService.createInstance(Drn, this._editorObs, o, this._tabAction))), this._lineReplacementView = this._register(this._instantiationService.createInstance(C4c, this._editorObs, this._uiState.map(o => o?.state?.kind === "lineReplacement" ? {
      originalRange: o.state.originalRange,
      modifiedRange: o.state.modifiedRange,
      modifiedLines: o.state.modifiedLines,
      replacements: o.state.replacements
    } : void 0), this._tabAction)), this._register(BI((o, a) => {
      const l = this._model.read(o);
      l && a.add(sn.any(this._sideBySide.onDidClick, this._deletion.onDidClick, this._lineReplacementView.onDidClick, this._insertion.onDidClick, ...this._wordReplacementViews.read(o).map(c => c.onDidClick), this._inlineDiffView.onDidClick)(c => {
        this._viewHasBeenShownLongerThan(350) && (c.preventDefault(), l.accept());
      }));
    })), this._indicator.recomputeInitiallyAndOnChange(this._store), this._wordReplacementViews.recomputeInitiallyAndOnChange(this._store), this._indicatorCyclicDependencyCircuitBreaker.set(!0, void 0), this._constructorDone.set(!0, void 0);
  }
  getCacheId(t) {
    const e = t.inlineEdit;
    return this._host.get()?.inPartialAcceptFlow.get() ? `${e.inlineCompletion.id}_${e.edit.edits.map(n => n.range.toString() + n.text).join(",")}` : e.inlineCompletion.id;
  }
  determineView(t, e, n, i, r) {
    const s = t.inlineEdit,
      o = this._previousView?.id === this.getCacheId(t),
      a = this._previousView?.editorWidth !== this._editorObs.layoutInfoWidth.read(e) && (this._previousView?.view === "sideBySide" || this._previousView?.view === "lineReplacement");
    if (o && !a) return this._previousView.view;
    const l = n.flatMap(f => f.innerChanges ?? []),
      c = l.length === 1;
    if (c && this._useCodeShifting.read(e) !== "never" && UfE(n, s.cursorPosition)) return "insertionInline";
    if (l.map(f => ({
      original: s.originalText.getValueOfRange(f.originalRange),
      modified: i.getValueOfRange(f.modifiedRange)
    })).every(({
      original: f,
      modified: g
    }) => g.trim() === "" && f.length > 0 && (f.length > g.length || f.trim() !== ""))) return "deletion";
    if (jfE(n) && this._useMultiLineGhostText.read(e) && this._useCodeShifting.read(e) === "always") return "insertionMultiLine";
    const d = s.originalLineRange.length,
      h = s.modifiedLineRange.length;
    return l.every(f => N6.ofRange(f.originalRange).columnCount < Drn.MAX_LENGTH && N6.ofRange(f.modifiedRange).columnCount < Drn.MAX_LENGTH) && c && d === 1 && h === 1 && (!l.some(f => f.originalRange.isEmpty()) || !Vdb(l.map(f => new f2(f.originalRange, "")), s.originalText).some(f => f.range.isEmpty() && N6.ofRange(f.range).columnCount < Drn.MAX_LENGTH)) ? "wordReplacements" : d > 0 && h > 0 ? this._renderSideBySide.read(e) !== "never" && Kqs.fitsInsideViewport(this._editor, this._previewTextModel, s, r, e) ? "sideBySide" : "lineReplacement" : "sideBySide";
  }
  determineRenderState(t, e, n, i, r) {
    const s = t.inlineEdit,
      o = this.determineView(t, e, n, i, r);
    switch (this._previousView = {
      id: this.getCacheId(t),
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
    const a = n.flatMap(c => c.innerChanges ?? []);
    if (o === "deletion") return {
      kind: "deletion",
      originalRange: s.originalLineRange,
      deletions: a.map(c => c.originalRange)
    };
    if (o === "insertionMultiLine") {
      const c = a[0];
      return {
        kind: "insertionMultiLine",
        lineNumber: c.originalRange.startLineNumber,
        column: c.originalRange.startColumn,
        text: i.getValueOfRange(c.modifiedRange)
      };
    }
    const l = a.map(c => new f2(c.originalRange, i.getValueOfRange(c.modifiedRange)));
    if (l.length !== 0) {
      if (o === "wordReplacements") {
        let c = $fE(l, s.originalText);
        return c.some(u => u.range.isEmpty()) && (c = Vdb(l, s.originalText)), {
          kind: "wordReplacements",
          replacements: c
        };
      }
      if (o === "lineReplacement") return {
        kind: "lineReplacement",
        originalRange: s.originalLineRange,
        modifiedRange: s.modifiedLineRange,
        modifiedLines: s.modifiedLineRange.mapToLineArray(c => i.getLineAt(c)),
        replacements: a.map(c => ({
          originalRange: c.originalRange,
          modifiedRange: c.modifiedRange
        }))
      };
    }
  }
  _viewHasBeenShownLongerThan(t) {
    const e = this._previousView?.timestamp;
    if (!e) throw new Ph("viewHasBeenShownLongThan called before a view has been shown");
    return Date.now() - e >= t;
  }
};
I4c = Ae([F(5, _n)], I4c);
function UfE(t, e) {
  if (!e) return !1;
  const n = e;
  return t.every(r => r.innerChanges.every(s => i(s)));
  function i(r) {
    if (!r.originalRange.isEmpty() || !(r.modifiedRange.startLineNumber === r.modifiedRange.endLineNumber)) return !1;
    const o = r.originalRange.getStartPosition();
    return !!(n.isBeforeOrEqual(o) || o.lineNumber < n.lineNumber);
  }
}
function jfE(t) {
  const e = t.flatMap(i => i.innerChanges ?? []);
  if (e.length !== 1) return !1;
  const n = e[0];
  return !(!n.originalRange.isEmpty() || n.modifiedRange.startLineNumber === n.modifiedRange.endLineNumber);
}
function $fE(t, e) {
  return Kdb(t, e, n => /^[a-zA-Z]$/.test(n));
}
function Vdb(t, e) {
  return Kdb(t, e, n => !/^\s$/.test(n));
}
function Kdb(t, e, n) {
  const i = [];
  t.sort((s, o) => zt.compareRangesUsingStarts(s.range, o.range));
  for (const s of t) {
    let o = s.range.startColumn - 1,
      a = s.range.endColumn - 2,
      l = "",
      c = "";
    const u = e.getLineAt(s.range.startLineNumber),
      d = e.getLineAt(s.range.endLineNumber);
    if (r(u[o])) for (; r(u[o - 1]);) l = u[o - 1] + l, o--;
    if (r(d[a]) || a < o) for (; r(d[a + 1]);) c += d[a + 1], a++;
    let h = new f2(new zt(s.range.startLineNumber, o + 1, s.range.endLineNumber, a + 2), l + s.text + c);
    i.length > 0 && zt.areIntersectingOrTouching(i[i.length - 1].range, h.range) && (h = f2.joinEdits([i.pop(), h], e)), i.push(h);
  }
  function r(s) {
    return s === void 0 ? !1 : n(s);
  }
  return i;
}
var xqi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._editor = t, this._edit = e, this._model = n, this._focusIsInMenu = i, this._inlineEdit = ea(this, s => {
      const o = this._model.read(s);
      if (!o) return;
      const a = this._edit.read(s);
      if (!a) return;
      const l = this._editor.getModel();
      if (!l) return;
      const c = o.inlineEditState.read(s)?.inlineCompletion.updatedEdit.read(s);
      if (!c) return;
      const d = (o.inPartialAcceptFlow.read(s) ? [c.edits[0]] : c.edits).map(f => {
          const g = zt.fromPositions(l.getPositionAt(f.replaceRange.start), l.getPositionAt(f.replaceRange.endExclusive));
          return new f2(g, f.newText);
        }),
        h = new mhe(d),
        p = new I8t(l);
      return new Pdb(p, h, o.primaryPosition.read(void 0), a.commands, a.inlineCompletion);
    }), this._inlineEditModel = ea(this, s => {
      const o = this._model.read(s);
      if (!o) return;
      const a = this._inlineEdit.read(s);
      if (!a) return;
      const l = ea(this, c => {
        if (this._editorObs.isFocused.read(c)) {
          if (o.tabShouldJumpToInlineEdit.read(c)) return Zce.Jump;
          if (o.tabShouldAcceptInlineEdit.read(c)) return Zce.Accept;
        }
        return Zce.Inactive;
      });
      return new Mdb(o, a, l);
    }), this._inlineEditHost = ea(this, s => {
      const o = this._model.read(s);
      if (o) return new rfE(o);
    }), this._ghostTextIndicator = ea(this, s => {
      const o = this._model.read(s);
      if (!o) return;
      const a = o.inlineCompletionState.read(s);
      if (!a) return;
      const l = a.inlineCompletion;
      if (!l || !l.sourceInlineCompletion.showInlineEditMenu) return;
      const c = md.ofLength(a.primaryGhostText.lineNumber, 1);
      return new sfE(this._editor, o, c, l);
    }), this._editorObs = G3(this._editor), this._register(r.createInstance(I4c, this._editor, this._inlineEditHost, this._inlineEditModel, this._ghostTextIndicator, this._focusIsInMenu));
  }
};
xqi.hot = nci(xqi), xqi = Ae([F(4, _n)], xqi);
var x4c = class extends at {
  constructor(t, e, n, i) {
    super(), this._editor = t, this._model = e, this._focusIsInMenu = n, this._instantiationService = i, this._ghostTexts = ea(this, r => this._model.read(r)?.ghostTexts.read(r) ?? []), this._inlineEdit = ea(this, r => this._model.read(r)?.inlineEditState.read(r)?.inlineEdit), this._everHadInlineEdit = int(this, (r, s) => s || !!this._inlineEdit.read(r) || !!this._model.read(r)?.inlineCompletionState.read(r)?.inlineCompletion?.sourceInlineCompletion.showInlineEditMenu), this._inlineEditWidget = n0e(r => {
      if (this._everHadInlineEdit.read(r)) return this._instantiationService.createInstance(xqi.hot.read(r), this._editor, this._inlineEdit, this._model, this._focusIsInMenu);
    }), this._stablizedGhostTexts = lvk(this._ghostTexts, this._store), this._editorObs = G3(this._editor), this._ghostTextWidgets = Xoi(this, this._stablizedGhostTexts, (r, s) => n0e(o => this._instantiationService.createInstance(fCt.hot.read(o), this._editor, {
      ghostText: r,
      warning: this._model.map((a, l) => {
        const c = a?.warning?.read(l);
        return c ? {
          icon: c.icon
        } : void 0;
      }),
      minReservedLineCount: _E(0),
      targetTextModel: this._model.map(a => a?.textModel)
    }, this._editorObs.getOption(64).map(a => ({
      syntaxHighlightingEnabled: a.syntaxHighlightingEnabled
    })), !1, !1)).recomputeInitiallyAndOnChange(s)).recomputeInitiallyAndOnChange(this._store), this._inlineEditWidget.recomputeInitiallyAndOnChange(this._store), this._fontFamily = this._editorObs.getOption(64).map(r => r.fontFamily), this._register(Ml1(ea(r => {
      const s = this._fontFamily.read(r);
      return s === "" || s === "default" ? "" : `
.monaco-editor .ghost-text-decoration,
.monaco-editor .ghost-text-decoration-preview,
.monaco-editor .ghost-text {
	font-family: ${s};
}`;
    }))), this._register(new kPr(this._editor, this._model, this._instantiationService));
  }
  shouldShowHoverAtViewZone(t) {
    return this._ghostTextWidgets.get()[0]?.get().ownsViewZone(t) ?? !1;
  }
};
x4c = Ae([F(3, _n)], x4c), SPr(), y0i();
var $R = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(), this.editor = t, this._instantiationService = e, this._contextKeyService = n, this._configurationService = i, this._commandService = r, this._debounceService = s, this._languageFeaturesService = o, this._accessibilitySignalService = a, this._keybindingService = l, this._accessibilityService = c, this._enabled = ea(this, h => this._enabledInConfig.read(h) && (!this._isScreenReaderEnabled.read(h) || !this._editorDictationInProgress.read(h))), this._focusIsInMenu = Sc(this, !1), this._focusIsInEditorOrMenu = ea(this, h => {
      const p = this._editorObs.isFocused.read(h),
        f = this._focusIsInMenu.read(h);
      return p || f;
    }), this._cursorIsInIndentation = ea(this, h => {
      const p = this._editorObs.cursorPosition.read(h);
      if (p === null) return !1;
      const f = this._editorObs.model.read(h);
      if (!f) return !1;
      this._editorObs.versionId.read(h);
      const g = f.getLineIndentColumn(p.lineNumber);
      return p.column <= g;
    }), this.model = n0e(this, h => {
      if (this._editorObs.isReadonly.read(h)) return;
      const p = this._editorObs.model.read(h);
      return p ? this._instantiationService.createInstance(i4c, p, this._suggestWidgetAdapter.selectedItem, this._editorObs.versionId, this._positions, this._debounceValue, this._enabled, this.editor) : void 0;
    }), this._playAccessibilitySignal = i0e(this), this._editorObs = G3(this.editor), this._positions = ea(this, h => this._editorObs.selections.read(h)?.map(p => p.getEndPosition()) ?? [new rr(1, 1)]), this._suggestWidgetAdapter = this._register(new ifE(this._editorObs, h => this.model.get()?.handleSuggestAccepted(h), () => this.model.get()?.selectedInlineCompletion.get()?.toSingleTextEdit(void 0))), this._enabledInConfig = qv(this, this.editor.onDidChangeConfiguration, () => this.editor.getOption(64).enabled), this._isScreenReaderEnabled = qv(this, this._accessibilityService.onDidChangeScreenReaderOptimized, () => this._accessibilityService.isScreenReaderOptimized()), this._editorDictationInProgress = qv(this, this._contextKeyService.onDidChangeContext, () => this._contextKeyService.getContext(this.editor.getDomNode()).getValue("editorDictation.inProgress") === !0), this._debounceValue = this._debounceService.for(this._languageFeaturesService.inlineCompletionsProvider, "InlineCompletionsDebounce", {
      min: 50,
      max: 50
    }), this.model.recomputeInitiallyAndOnChange(this._store), this._hideInlineEditOnSelectionChange = this._editorObs.getOption(64).map(h => !0), this._view = this._register(this._instantiationService.createInstance(x4c, this.editor, this.model, this._focusIsInMenu)), $R._instances.add(this), this._register(On(() => $R._instances.delete(this))), this._register(eh(h => {
      const p = this.model.read(h);
      if (p && p.state.read(h) !== void 0) for (const f of $R._instances) f !== this && f.reject();
    })), this._register(lF(this._editorObs.onDidType, (h, p) => {
      this._enabled.get() && this.model.get()?.trigger();
    })), this._register(lF(this._editorObs.onDidPaste, (h, p) => {
      this._enabled.get() && this.model.get()?.trigger();
    })), this._register(this._commandService.onDidExecuteCommand(h => {
      if (new Set([Gyt.Tab.id, Gyt.DeleteLeft.id, Gyt.DeleteRight.id, Hbn, "acceptSelectedSuggestion"]).has(h.commandId) && t.hasTextFocus() && this._enabled.get()) {
        let f = !1;
        h.commandId === Hbn && (f = !0), this._editorObs.forceUpdate(g => {
          this.model.get()?.trigger(g, {
            noDelay: f
          });
        });
      }
    })), this._register(lF(this._editorObs.selections, (h, p, f) => {
      if (f.some(g => g.reason === 3 || g.source === "api")) {
        if (!this._hideInlineEditOnSelectionChange.get() && this.model.get()?.state.get()?.kind === "inlineEdit") return;
        const g = this.model.get();
        if (!g) return;
        g.state.get()?.kind === "ghostText" && this.model.get()?.stop();
      }
    })), this._register(eh(h => {
      if (this._focusIsInEditorOrMenu.read(h) || this._contextKeyService.getContextKeyValue("accessibleViewIsShown") || this._configurationService.getValue("editor.inlineSuggest.keepOnBlur") || t.getOption(64).keepOnBlur || I0e.dropDownVisible) return;
      const f = this.model.read(void 0);
      f && (f.state.read(void 0)?.inlineCompletion?.request.isExplicitRequest && f.inlineEditAvailable.read(void 0) || vf(g => {
        f.stop("automatic", g);
      }));
    })), this._register(eh(h => {
      const p = this.model.read(h)?.inlineCompletionState.read(h);
      p?.suggestItem ? p.primaryGhostText.lineCount >= 2 && this._suggestWidgetAdapter.forceRenderingAbove() : this._suggestWidgetAdapter.stopForceRenderingAbove();
    })), this._register(On(() => {
      this._suggestWidgetAdapter.stopForceRenderingAbove();
    }));
    const u = int(this, (h, p) => {
      const g = this.model.read(h)?.state.read(h);
      return this._suggestWidgetAdapter.selectedItem.get() ? p : g?.inlineCompletion?.semanticId;
    });
    this._register(ml1(ea(h => (this._playAccessibilitySignal.read(h), u.read(h), {})), async (h, p, f, g) => {
      const _ = this.model.get(),
        b = _?.state.get();
      if (!b || !_) return;
      const y = b.kind === "ghostText" ? _.textModel.getLineContent(b.primaryGhostText.lineNumber) : "";
      await pd(50, z4t(g)), await Myt(this._suggestWidgetAdapter.selectedItem, Dv, () => !1, z4t(g)), await this._accessibilitySignalService.playSignal(Nb.inlineSuggestion), this.editor.getOption(8) && (b.kind === "ghostText" ? this._provideScreenReaderUpdate(b.primaryGhostText.renderForScreenReader(y)) : this._provideScreenReaderUpdate(""));
    })), this._register(this._configurationService.onDidChangeConfiguration(h => {
      h.affectsConfiguration("accessibility.verbosity.inlineCompletions") && this.editor.updateOptions({
        inlineCompletionsAccessibilityVerbose: this._configurationService.getValue("accessibility.verbosity.inlineCompletions")
      });
    })), this.editor.updateOptions({
      inlineCompletionsAccessibilityVerbose: this._configurationService.getValue("accessibility.verbosity.inlineCompletions")
    });
    const d = new cJp(this._contextKeyService);
    this._register(d.bind(VS.cursorInIndentation, this._cursorIsInIndentation)), this._register(d.bind(VS.hasSelection, h => !this._editorObs.cursorSelection.read(h)?.isEmpty())), this._register(d.bind(VS.cursorAtInlineEdit, this.model.map((h, p) => h?.inlineEditState?.read(p)?.cursorAtInlineEdit))), this._register(d.bind(VS.tabShouldAcceptInlineEdit, this.model.map((h, p) => !!h?.tabShouldAcceptInlineEdit.read(p)))), this._register(d.bind(VS.tabShouldJumpToInlineEdit, this.model.map((h, p) => !!h?.tabShouldJumpToInlineEdit.read(p)))), this._register(d.bind(VS.inlineEditVisible, h => this.model.read(h)?.inlineEditState.read(h) !== void 0)), this._register(d.bind(VS.inlineSuggestionHasIndentation, h => this.model.read(h)?.getIndentationInfo(h)?.startsWithIndentation)), this._register(d.bind(VS.inlineSuggestionHasIndentationLessThanTabSize, h => this.model.read(h)?.getIndentationInfo(h)?.startsWithIndentationLessThanTabSize)), this._register(d.bind(VS.suppressSuggestions, h => {
      const f = this.model.read(h)?.inlineCompletionState.read(h);
      return f?.primaryGhostText && f?.inlineCompletion ? f.inlineCompletion.source.inlineCompletions.suppressSuggestions : void 0;
    })), this._register(d.bind(VS.inlineSuggestionVisible, h => {
      const f = this.model.read(h)?.inlineCompletionState.read(h);
      return !!f?.inlineCompletion && f?.primaryGhostText !== void 0 && !f?.primaryGhostText.isEmpty();
    })), this._register(this._instantiationService.createInstance(t4c, this.editor));
  }
  static getInFocusedEditorOrParent(t) {
    const e = Hta(t);
    return e ? $R.get(e) : null;
  }
  static get(t) {
    return TmE(t.getContribution($R.ID));
  }
  playAccessibilitySignal(t) {
    this._playAccessibilitySignal.trigger(t);
  }
  _provideScreenReaderUpdate(t) {
    const e = this._contextKeyService.getContextKeyValue("accessibleViewIsShown"),
      n = this._keybindingService.lookupKeybinding("editor.action.accessibleView");
    let i;
    !e && n && this.editor.getOption(155) && (i = D(1345, null, n.getAriaLabel())), R8(i ? t + ", " + i : t);
  }
  shouldShowHoverAt(t) {
    const e = this.model.get()?.primaryGhostText.get();
    return e ? e.parts.some(n => t.containsPosition(new rr(e.lineNumber, n.column))) : !1;
  }
  shouldShowHoverAtViewZone(t) {
    return this._view.shouldShowHoverAtViewZone(t);
  }
  reject() {
    vf(t => {
      const e = this.model.get();
      e && e.stop("explicitCancel", t);
    });
  }
  jump() {
    const t = this.model.get();
    t && t.jump();
  }
};
$R._instances = new Set(), $R.hot = nci($R), $R.ID = "editor.contrib.inlineCompletionsController", $R = Ae([F(1, _n), F(2, Dr), F(3, fi), F(4, sr), F(5, E0e), F(6, Dd), F(7, Fx), F(8, Nl), F(9, Q1)], $R), MTt(), Ss();
var Ydb = class Apy extends xu {
  constructor() {
    super({
      id: Apy.ID,
      label: xt(1323, "Show Next Inline Suggestion"),
      precondition: ft.and(ui.writable, VS.inlineSuggestionVisible),
      kbOpts: {
        weight: 100,
        primary: dt.Alt | Xe.BracketRight
      }
    });
  }
  async run(e, n) {
    $R.get(n)?.model.get()?.next();
  }
};
Ydb.ID = kta;
var HfE = Ydb,
  Xdb = class Rpy extends xu {
    constructor() {
      super({
        id: Rpy.ID,
        label: xt(1324, "Show Previous Inline Suggestion"),
        precondition: ft.and(ui.writable, VS.inlineSuggestionVisible),
        kbOpts: {
          weight: 100,
          primary: dt.Alt | Xe.BracketLeft
        }
      });
    }
    async run(e, n) {
      $R.get(n)?.model.get()?.previous();
    }
  };
Xdb.ID = Sta;
var WfE = Xdb,
  GfE = class extends xu {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.trigger",
        label: xt(1325, "Trigger Inline Suggestion"),
        precondition: ui.writable
      });
    }
    async run(t, e) {
      const n = $R.get(e);
      await nl1(async i => {
        await n?.model.get()?.triggerExplicitly(i), n?.playAccessibilitySignal(i);
      });
    }
  },
  qfE = class extends xu {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.triggerInlineEditExplicit",
        label: xt(1326, "Trigger Next Edit Suggestion"),
        precondition: ui.writable
      });
    }
    async run(t, e) {
      const n = t.get($r),
        i = $R.get(e);
      await i?.model.get()?.triggerExplicitly(void 0, !0), i?.model.get()?.inlineEditAvailable.get() || n.notify({
        severity: ii.Info,
        message: D(1314, null)
      });
    }
  },
  zfE = class extends Uj {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.triggerInlineEdit",
        precondition: ui.writable
      });
    }
    async runEditorCommand(t, e, n) {
      await $R.get(e)?.model.get()?.trigger(void 0, {
        onlyFetchInlineEdits: !0
      });
    }
  },
  VfE = class extends xu {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.acceptNextWord",
        label: xt(1327, "Accept Next Word Of Inline Suggestion"),
        alias: "Accept Next Word Of Inline Suggestion",
        precondition: ft.and(ui.writable, ft.or(VS.inlineSuggestionVisible, nrs)),
        kbOpts: {
          weight: 101,
          primary: dt.CtrlCmd | Xe.RightArrow,
          kbExpr: ft.and(ui.writable, ft.or(VS.inlineSuggestionVisible, nrs))
        },
        menuOpts: [{
          menuId: Nt.InlineSuggestionToolbar,
          title: D(1315, null),
          group: "primary",
          order: 2
        }]
      });
    }
    async run(t, e) {
      const n = t?.get(p$),
        i = t?.get(Dr);
      if (n && (await n.acceptNextWord()) || i === void 0 || !i.getContextKeyValue(VS.inlineSuggestionVisible.key)) return;
      const r = $R.get(e);
      await r?.model.get()?.acceptNextWord(r.editor);
    }
  },
  KfE = class extends xu {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.acceptNextLine",
        label: xt(1328, "Accept Next Line Of Inline Suggestion"),
        precondition: ft.and(ui.writable, VS.inlineSuggestionVisible),
        kbOpts: {
          weight: 101
        },
        menuOpts: [{
          menuId: Nt.InlineSuggestionToolbar,
          title: D(1316, null),
          group: "secondary",
          order: 2
        }]
      });
    }
    async run(t, e) {
      const n = $R.get(e);
      await n?.model.get()?.acceptNextLine(n.editor);
    }
  },
  YfE = class extends xu {
    constructor() {
      super({
        id: Hbn,
        label: xt(1329, "Accept Inline Suggestion"),
        alias: "Accept Inline Suggestion",
        precondition: ft.or(VS.inlineSuggestionVisible, VS.inlineEditVisible),
        menuOpts: [{
          menuId: Nt.InlineSuggestionToolbar,
          title: D(1317, null),
          group: "primary",
          order: 2
        }, {
          menuId: Nt.InlineEditsActions,
          title: D(1318, null),
          group: "primary",
          order: 2
        }],
        kbOpts: [{
          primary: Xe.Tab,
          weight: 200,
          kbExpr: ft.or(ft.and(VS.inlineSuggestionVisible, ui.tabMovesFocus.toNegated(), Yv.Visible.toNegated(), ui.hoverFocused.toNegated(), VS.inlineSuggestionHasIndentationLessThanTabSize), ft.and(VS.inlineEditVisible, ui.tabMovesFocus.toNegated(), Yv.Visible.toNegated(), ui.hoverFocused.toNegated(), VS.tabShouldAcceptInlineEdit))
        }]
      });
    }
    async run(t, e) {
      const n = $R.getInFocusedEditorOrParent(t);
      n && (n.model.get()?.accept(n.editor), n.editor.focus());
    }
  };
Ga.registerKeybindingRule({
  id: Hbn,
  weight: 202,
  primary: Xe.Tab,
  when: ft.and(VS.inInlineEditsPreviewEditor)
});
var XfE = class extends xu {
    constructor() {
      super({
        id: wta,
        label: xt(1330, "Jump to next inline edit"),
        precondition: VS.inlineEditVisible,
        menuOpts: [{
          menuId: Nt.InlineEditsActions,
          title: D(1319, null),
          group: "primary",
          order: 1,
          when: VS.cursorAtInlineEdit.toNegated()
        }],
        kbOpts: {
          primary: Xe.Tab,
          weight: 201,
          kbExpr: ft.and(VS.inlineEditVisible, ui.tabMovesFocus.toNegated(), Yv.Visible.toNegated(), ui.hoverFocused.toNegated(), VS.tabShouldJumpToInlineEdit)
        }
      });
    }
    async run(t, e) {
      const n = $R.get(e);
      n && n.jump();
    }
  },
  QfE = class extends xu {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.acceptNextInlineEditPart",
        label: xt(1331, "Accept Next Inline Edit Part"),
        precondition: ft.and(ui.writable, VS.inlineEditVisible),
        kbOpts: {
          weight: 101,
          kbExpr: ft.and(ui.writable, VS.inlineEditVisible)
        }
      });
    }
    async run(t, e) {
      const n = $R.get(e);
      await n?.model.get()?.acceptNextInlineEditPart(n.editor);
    }
  },
  Qdb = class Ppy extends xu {
    constructor() {
      super({
        id: Ppy.ID,
        label: xt(1332, "Hide Inline Suggestion"),
        precondition: ft.or(VS.inlineSuggestionVisible, VS.inlineEditVisible),
        kbOpts: {
          weight: 190,
          primary: Xe.Escape
        },
        menuOpts: [{
          menuId: Nt.InlineEditsActions,
          title: D(1320, null),
          group: "primary",
          order: 3
        }]
      });
    }
    async run(e, n) {
      const i = $R.getInFocusedEditorOrParent(e);
      vf(r => {
        i?.model.get()?.stop("explicitCancel", r);
      }), i?.editor.focus();
    }
  };
Qdb.ID = Cta;
var A4c = Qdb,
  Zdb = class Mpy extends xu {
    constructor() {
      super({
        id: Mpy.ID,
        label: xt(1333, "Toggle Inline Suggestions Show Collapsed"),
        precondition: ft.true()
      });
    }
    async run(e, n) {
      const i = e.get(fi),
        r = i.getValue("editor.inlineSuggest.edits.showCollapsed");
      i.updateValue("editor.inlineSuggest.edits.showCollapsed", !r);
    }
  };
Zdb.ID = yPr;
var ZfE = Zdb;
Ga.registerKeybindingRule({
  id: A4c.ID,
  weight: -1,
  primary: Xe.Escape,
  secondary: [dt.Shift | Xe.Escape],
  when: ft.and(VS.inInlineEditsPreviewEditor)
});
var Jdb = class Dpy extends ln {
  constructor() {
    super({
      id: Dpy.ID,
      title: D(1321, null),
      f1: !1,
      precondition: void 0,
      menu: [{
        id: Nt.InlineSuggestionToolbar,
        group: "secondary",
        order: 10
      }],
      toggled: ft.equals("config.editor.inlineSuggest.showToolbar", "always")
    });
  }
  async run(e) {
    const n = e.get(fi),
      r = n.getValue("editor.inlineSuggest.showToolbar") === "always" ? "onHover" : "always";
    n.updateValue("editor.inlineSuggest.showToolbar", r);
  }
};
Jdb.ID = "editor.action.inlineSuggest.toggleAlwaysShowToolbar";
var JfE = Jdb,
  egE = class extends xu {
    constructor() {
      super({
        id: "editor.action.inlineSuggest.dev.extractRepro",
        label: D(1322, null),
        alias: "Developer: Inline Suggest Extract Repro",
        precondition: VS.inlineEditVisible
      });
    }
    async run(t, e) {
      const n = t.get(Wf),
        r = $R.get(e)?.model.get();
      if (!r) return;
      const s = r.extractReproSample(),
        a = C0(JSON.stringify({
          inlineCompletion: s.inlineCompletion
        }, null, 4)).map(c => "// " + c).join(`
`),
        l = `${s.documentValue}

// <json>
${a}
// </json>
`;
      return await n.writeText(l), {
        reproCase: l
      };
    }
  };
E(), qn(), Rk(), Ve(), Qc(), Js(), Vp(), SRe(), CPr(), Coe(), Lt(), Cy(), kt(), kc(), zv(), tQr();