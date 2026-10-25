var oIb = class {
    constructor(e, t, n) {
      this.edit = e, this.commands = t, this.inlineCompletion = n;
    }
    get range() {
      return this.edit.range;
    }
    get text() {
      return this.edit.text;
    }
    equals(e) {
      return this.edit.equals(e.edit) && this.inlineCompletion === e.inlineCompletion;
    }
  },
  zqo = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this.textModel = e, this._selectedSuggestItem = t, this._textModelVersionId = n, this._positions = i, this._debounceValue = r, this._enabled = s, this._editor = o, this._instantiationService = a, this._commandService = c, this._languageConfigurationService = l, this._accessibilityService = u, this._isActive = Qo(this, !1), this._onlyRequestInlineEditsSignal = bY(this), this._forceUpdateExplicitlySignal = bY(this), this._noDelaySignal = bY(this), this.isHidden = Qo(this, !1), this._selectedInlineCompletionId = Qo(this, void 0), this.primaryPosition = Os(this, g => this._positions.read(g)[0] ?? new Yn(1, 1)), this._isAcceptingPartially = !1, this._onDidAccept = this._register(new be()), this.onDidAccept = this._onDidAccept.event, this._lastShownInlineCompletionInfo = void 0, this._lastAcceptedInlineCompletionInfo = void 0, this._didUndoInlineEdits = Jis({
        owner: this,
        createEmptyChangeSummary: () => ({
          didUndo: !1
        }),
        handleChange: (g, f) => (f.didUndo = g.didChange(this._textModelVersionId) && !!g.change?.isUndoing, !0)
      }, (g, f) => {
        const v = this._textModelVersionId.read(g);
        return v !== null && this._lastAcceptedInlineCompletionInfo && this._lastAcceptedInlineCompletionInfo.textModelVersionIdAfter === v - 1 && this._lastAcceptedInlineCompletionInfo.inlineCompletion.isInlineEdit && f.didUndo ? (this._lastAcceptedInlineCompletionInfo = void 0, !0) : !1;
      }), this._preserveCurrentCompletionReasons = new Set([1, 0, 2]), this.dontRefetchSignal = bY(this), this._fetchInlineCompletionsPromise = Jis({
        owner: this,
        createEmptyChangeSummary: () => ({
          dontRefetch: !1,
          preserveCurrentCompletion: !1,
          inlineCompletionTriggerKind: uve.Automatic,
          onlyRequestInlineEdits: !1,
          shouldDebounce: !0
        }),
        handleChange: (g, f) => (g.didChange(this._textModelVersionId) && this._preserveCurrentCompletionReasons.has(this._getReason(g.change)) ? f.preserveCurrentCompletion = !0 : g.didChange(this._forceUpdateExplicitlySignal) ? f.inlineCompletionTriggerKind = uve.Explicit : g.didChange(this.dontRefetchSignal) ? f.dontRefetch = !0 : g.didChange(this._onlyRequestInlineEditsSignal) ? f.onlyRequestInlineEdits = !0 : g.didChange(this._noDelaySignal) && (f.shouldDebounce = !1), !0)
      }, (g, f) => {
        if (this._source.clearOperationOnTextModelChange.read(g), this._noDelaySignal.read(g), this.dontRefetchSignal.read(g), this._onlyRequestInlineEditsSignal.read(g), this._forceUpdateExplicitlySignal.read(g), !(this._enabled.read(g) && this._selectedSuggestItem.read(g) || this._isActive.read(g))) {
          this._source.cancelUpdate();
          return;
        }
        this._textModelVersionId.read(g);
        const b = this._source.suggestWidgetInlineCompletions.read(void 0),
          y = this._selectedSuggestItem.read(g);
        if (b && !y) {
          const D = this._source.inlineCompletions.read(void 0);
          Gh(L => {
            (!D || b.request.versionId > D.request.versionId) && this._source.inlineCompletions.set(b.clone(), L), this._source.clearSuggestWidgetInlineCompletions(L);
          });
        }
        const w = this.primaryPosition.read(void 0);
        if (f.dontRefetch) return Promise.resolve(!0);
        if (this._didUndoInlineEdits.read(g)) {
          Gh(D => {
            this._source.clear(D);
          });
          return;
        }
        let E = {
          triggerKind: f.inlineCompletionTriggerKind,
          selectedSuggestionInfo: y?.toSelectedSuggestionInfo(),
          includeInlineCompletions: !f.onlyRequestInlineEdits,
          includeInlineEdits: this._inlineEditsEnabled.read(g)
        };
        E.triggerKind === uve.Automatic && this.textModel.getAlternativeVersionId() === this._lastShownInlineCompletionInfo?.alternateTextModelVersionId && (E = {
          ...E,
          includeInlineCompletions: !this._lastShownInlineCompletionInfo.inlineCompletion.isInlineEdit,
          includeInlineEdits: this._lastShownInlineCompletionInfo.inlineCompletion.isInlineEdit
        });
        const x = this.selectedInlineCompletion.read(void 0) ?? this._inlineCompletionItems.read(void 0)?.inlineEdit,
          A = f.preserveCurrentCompletion || x?.forwardStable ? x : void 0,
          M = this._jumpedToId.map(D => !!D && D === this._inlineCompletionItems.read(void 0)?.inlineEdit?.semanticId);
        return this._source.fetch(w, E, A, f.shouldDebounce, M);
      }), this._inlineCompletionItems = O3({
        owner: this
      }, g => {
        const f = this._source.inlineCompletions.read(g);
        if (!f) return;
        const v = this.primaryPosition.read(g);
        let b;
        const y = [];
        for (const w of f.inlineCompletions) w.sourceInlineCompletion.isInlineEdit ? b = w : w.isVisible(this.textModel, v, g) && y.push(w);
        return y.length !== 0 && (b = void 0), {
          inlineCompletions: y,
          inlineEdit: b
        };
      }), this._filteredInlineCompletionItems = O3({
        owner: this,
        equalsFn: RSi()
      }, g => this.isHidden.read(g) ? [] : this._inlineCompletionItems.read(g)?.inlineCompletions ?? []), this.selectedInlineCompletionIndex = Os(this, g => {
        const f = this._selectedInlineCompletionId.read(g),
          v = this._filteredInlineCompletionItems.read(g),
          b = this._selectedInlineCompletionId === void 0 ? -1 : v.findIndex(y => y.semanticId === f);
        return b === -1 ? (this._selectedInlineCompletionId.set(void 0, void 0), 0) : b;
      }), this.selectedInlineCompletion = Os(this, g => {
        const f = this._filteredInlineCompletionItems.read(g),
          v = this.selectedInlineCompletionIndex.read(g);
        return f[v];
      }), this.activeCommands = O3({
        owner: this,
        equalsFn: RSi()
      }, g => this.selectedInlineCompletion.read(g)?.source.inlineCompletions.commands ?? []), this.inlineCompletionsCount = Os(this, g => {
        if (this.lastTriggerKind.read(g) === uve.Explicit) return this._filteredInlineCompletionItems.read(g).length;
      }), this._hasVisiblePeekWidgets = Os(this, g => this._editorObs.openedPeekWidgets.read(g) > 0), this.state = O3({
        owner: this,
        equalsFn: (g, f) => !g || !f ? g === f : g.kind === "ghostText" && f.kind === "ghostText" ? v9u(g.ghostTexts, f.ghostTexts) && g.inlineCompletion === f.inlineCompletion && g.suggestItem === f.suggestItem : g.kind === "inlineEdit" && f.kind === "inlineEdit" ? g.inlineEdit.equals(f.inlineEdit) && g.cursorAtInlineEdit === f.cursorAtInlineEdit : !1
      }, g => {
        const f = this.textModel,
          b = this._inlineCompletionItems.read(g)?.inlineEdit;
        if (b) {
          if (this._hasVisiblePeekWidgets.read(g)) return;
          let w = b.toSingleTextEdit(g);
          w = VHe(w, f);
          const E = this.primaryPosition.read(g),
            x = Zl.fromRangeInclusive(w.range).addMargin(1, 1).contains(E.lineNumber);
          if (!(x || (b.inlineCompletion.cursorShowRange?.containsPosition(E) ?? !0)) && !this._inAcceptFlow.read(g)) return;
          const M = b.inlineCompletion.source.inlineCompletions.commands,
            D = new oIb(w, M ?? [], b.inlineCompletion),
            L = b.updatedEdit.read(g),
            O = L ? wee.fromOffsetEdit(L, new svt(this.textModel)).edits : [w];
          return {
            kind: "inlineEdit",
            inlineEdit: D,
            inlineCompletion: b,
            edits: O,
            cursorAtInlineEdit: x
          };
        }
        const y = this._selectedSuggestItem.read(g);
        if (y) {
          const w = VHe(y.toSingleTextEdit(), f),
            E = this._computeAugmentation(w, g);
          if (!this._suggestPreviewEnabled.read(g) && !E) return;
          const A = E?.edit ?? w,
            M = E ? E.edit.text.length - w.text.length : 0,
            D = this._suggestPreviewMode.read(g),
            L = this._positions.read(g),
            O = [A, ...Kqo(this.textModel, L, A)],
            F = O.map((B, G) => IDp(B, f, D, L[G], M)).filter(Pl),
            H = F[0] ?? new VWt(A.range.endLineNumber, []);
          return {
            kind: "ghostText",
            edits: O,
            primaryGhostText: H,
            ghostTexts: F,
            inlineCompletion: E?.completion,
            suggestItem: y
          };
        } else {
          if (!this._isActive.read(g)) return;
          const w = this.selectedInlineCompletion.read(g);
          if (!w) return;
          const E = w.toSingleTextEdit(g),
            x = this._inlineSuggestMode.read(g),
            A = this._positions.read(g),
            M = [E, ...Kqo(this.textModel, A, E)],
            D = M.map((L, O) => IDp(L, f, x, A[O], 0)).filter(Pl);
          return D[0] ? {
            kind: "ghostText",
            edits: M,
            primaryGhostText: D[0],
            ghostTexts: D,
            inlineCompletion: w,
            suggestItem: void 0
          } : void 0;
        }
      }), this.status = Os(this, g => {
        if (this._source.loading.read(g)) return "loading";
        const f = this.state.read(g);
        return f?.kind === "ghostText" ? "ghostText" : f?.kind === "inlineEdit" ? "inlineEdit" : "noSuggestion";
      }), this.inlineCompletionState = Os(this, g => {
        const f = this.state.read(g);
        if (!(!f || f.kind !== "ghostText") && !this._editorObs.inComposition.read(g)) return f;
      }), this.inlineEditState = Os(this, g => {
        const f = this.state.read(g);
        if (!(!f || f.kind !== "inlineEdit")) return f;
      }), this.inlineEditAvailable = Os(this, g => !!this.inlineEditState.read(g)), this.warning = Os(this, g => this.inlineCompletionState.read(g)?.inlineCompletion?.sourceInlineCompletion.warning), this.ghostTexts = O3({
        owner: this,
        equalsFn: v9u
      }, g => {
        const f = this.inlineCompletionState.read(g);
        if (f) return f.ghostTexts;
      }), this.primaryGhostText = O3({
        owner: this,
        equalsFn: _9u
      }, g => {
        const f = this.inlineCompletionState.read(g);
        if (f) return f?.primaryGhostText;
      }), this.showCollapsed = Os(this, g => {
        const f = this.state.read(g);
        if (!f || f.kind !== "inlineEdit") return !1;
        const v = f.inlineCompletion.updatedEditModelVersion === this._textModelVersionId.read(g);
        return (this._inlineEditsShowCollapsedEnabled.read(g) || !v) && this._jumpedToId.read(g) !== f.inlineCompletion.semanticId && !this._inAcceptFlow.read(g);
      }), this._tabShouldIndent = Os(this, g => {
        if (this._inAcceptFlow.read(g)) return !1;
        function f(y) {
          return y.startLineNumber !== y.endLineNumber;
        }
        function v(y, w) {
          const E = y.getLineIndentColumn(w),
            x = y.getLineLastNonWhitespaceColumn(w),
            A = Math.max(x, E);
          return new _t(w, E, w, A);
        }
        return this._editorObs.selections.read(g)?.some(y => y.isEmpty() ? this.textModel.getLineLength(y.startLineNumber) === 0 : f(y) || y.containsRange(v(this.textModel, y.startLineNumber)));
      }), this.tabShouldJumpToInlineEdit = Os(this, g => {
        if (this._tabShouldIndent.read(g)) return !1;
        const f = this.inlineEditState.read(g);
        return f ? this.showCollapsed.read(g) ? !0 : !f.cursorAtInlineEdit : !1;
      }), this.tabShouldAcceptInlineEdit = Os(this, g => {
        const f = this.inlineEditState.read(g);
        return !f || this.showCollapsed.read(g) ? !1 : f.inlineEdit.range.startLineNumber === this._editorObs.cursorLineNumber.read(g) || this._jumpedToId.read(g) === f.inlineCompletion.semanticId ? !0 : this._tabShouldIndent.read(g) ? !1 : f.cursorAtInlineEdit;
      }), this._inAcceptPartialFlow = Qo(this, !1), this.inPartialAcceptFlow = this._inAcceptPartialFlow, this._jumpedToId = Qo(this, void 0), this._inAcceptFlow = Qo(this, !1), this.inAcceptFlow = this._inAcceptFlow, this._source = this._register(this._instantiationService.createInstance(fHn, this.textModel, this._textModelVersionId, this._debounceValue)), this.lastTriggerKind = this._source.inlineCompletions.map(this, g => g?.request.context.triggerKind), this._editorObs = fR(this._editor), this._suggestPreviewEnabled = this._editorObs.getOption(123).map(g => g.preview), this._suggestPreviewMode = this._editorObs.getOption(123).map(g => g.previewMode), this._inlineSuggestMode = this._editorObs.getOption(64).map(g => g.mode), this._inlineEditsEnabled = this._editorObs.getOption(64).map(g => !!g.edits.enabled), this._inlineEditsShowCollapsedEnabled = this._editorObs.getOption(64).map(g => g.edits.showCollapsed), this._register(f9e(this._fetchInlineCompletionsPromise));
      let h;
      this._register(Kc(g => {
        const v = this.inlineCompletionState.read(g)?.inlineCompletion;
        if (v?.semanticId !== h?.semanticId && (h = v, v)) {
          const b = v.inlineCompletion,
            y = b.source;
          y.provider.handleItemDidShow?.(y.inlineCompletions, b.sourceInlineCompletion, b.insertText);
        }
      })), this._register(Kc(g => {
        const f = this._source.inlineCompletions.read(g);
        if (f) {
          for (const v of f.inlineCompletions) if (v.updatedEdit.read(g) === void 0) {
            this.stop();
            break;
          }
        }
      })), this._register(Kc(g => {
        this._editorObs.versionId.read(g), this._inAcceptFlow.set(!1, void 0);
      })), this._register(Kc(g => {
        this.state.map(v => !v || v.kind === "inlineEdit" && !v.cursorAtInlineEdit).read(g) && this._jumpedToId.set(void 0, void 0);
      }));
      const p = this.inlineEditState.map(g => g?.inlineCompletion.semanticId);
      this._register(Kc(g => {
        p.read(g) && (this._editor.pushUndoStop(), this._lastShownInlineCompletionInfo = {
          alternateTextModelVersionId: this.textModel.getAlternativeVersionId(),
          inlineCompletion: this.state.get().inlineCompletion.inlineCompletion
        });
      })), this._didUndoInlineEdits.recomputeInitiallyAndOnChange(this._store);
    }
    get isAcceptingPartially() {
      return this._isAcceptingPartially;
    }
    debugGetSelectedSuggestItem() {
      return this._selectedSuggestItem;
    }
    getIndentationInfo(e) {
      let t = !1,
        n = !0;
      const i = this?.primaryGhostText.read(e);
      if (this?._selectedSuggestItem && i && i.parts.length > 0) {
        const {
            column: r,
            lines: s
          } = i.parts[0],
          o = s[0].line,
          a = this.textModel.getLineIndentColumn(i.lineNumber);
        if (r <= a) {
          let l = c$(o);
          l === -1 && (l = o.length - 1), t = l > 0;
          const u = this.textModel.getOptions().tabSize;
          n = kM.visibleColumnFromColumn(o, l + 1, u) < u;
        }
      }
      return {
        startsWithIndentation: t,
        startsWithIndentationLessThanTabSize: n
      };
    }
    _getReason(e) {
      return e?.isUndoing ? 0 : e?.isRedoing ? 1 : this.isAcceptingPartially ? 2 : 3;
    }
    async trigger(e, t) {
      u3t(e, n => {
        t?.onlyFetchInlineEdits && this._onlyRequestInlineEditsSignal.trigger(n), t?.noDelay && this._noDelaySignal.trigger(n), this._isActive.set(!0, n);
      }), await this._fetchInlineCompletionsPromise.get();
    }
    async triggerExplicitly(e, t = !1) {
      u3t(e, n => {
        t && this._onlyRequestInlineEditsSignal.trigger(n), this._isActive.set(!0, n), this._inAcceptFlow.set(!0, n), this._forceUpdateExplicitlySignal.trigger(n);
      }), await this._fetchInlineCompletionsPromise.get();
    }
    stop(e = "automatic", t) {
      u3t(t, n => {
        if (e === "explicitCancel") {
          const i = this.state.get()?.inlineCompletion,
            r = i?.source,
            s = i?.sourceInlineCompletion;
          s && r?.provider.handleRejection && r.provider.handleRejection(r.inlineCompletions, s);
        }
        this._inAcceptPartialFlow.set(!1, n), this._isActive.set(!1, n), this._source.clear(n);
      });
    }
    _computeAugmentation(e, t) {
      const n = this.textModel,
        i = this._source.suggestWidgetInlineCompletions.read(t),
        r = i ? i.inlineCompletions : [this.selectedInlineCompletion.read(t)].filter(Pl);
      return Gbi(r, o => {
        let a = o.toSingleTextEdit(t);
        return a = VHe(a, n, _t.fromPositions(a.range.getStartPosition(), e.range.getEndPosition())), EDp(a, e) ? {
          completion: o,
          edit: a
        } : void 0;
      });
    }
    async _deltaSelectedInlineCompletionIndex(e) {
      await this.triggerExplicitly();
      const t = this._filteredInlineCompletionItems.get() || [];
      if (t.length > 0) {
        const n = (this.selectedInlineCompletionIndex.get() + e + t.length) % t.length;
        this._selectedInlineCompletionId.set(t[n].semanticId, void 0);
      } else this._selectedInlineCompletionId.set(void 0, void 0);
    }
    async next() {
      await this._deltaSelectedInlineCompletionIndex(1);
    }
    async previous() {
      await this._deltaSelectedInlineCompletionIndex(-1);
    }
    async accept(e = this._editor) {
      if (e.getModel() !== this.textModel) throw new ld();
      if (this._inAcceptPartialFlow.get()) {
        this._inAcceptPartialFlow.set(!1, void 0), this.jump();
        return;
      }
      let t;
      const n = this.state.get();
      if (n?.kind === "ghostText") {
        if (!n || n.primaryGhostText.isEmpty() || !n.inlineCompletion) return;
        t = n.inlineCompletion;
      } else if (n?.kind === "inlineEdit") t = n.inlineCompletion;else return;
      const i = t.toInlineCompletion(void 0);
      if (i.command && i.source.addRef(), e.pushUndoStop(), i.snippetInfo) e.executeEdits("inlineSuggestion.accept", [Iv.replace(i.range, ""), ...i.additionalTextEdits]), e.setPosition(i.snippetInfo.range.getStartPosition(), "inlineCompletionAccept"), Ew.get(e)?.insert(i.snippetInfo.snippet, {
        undoStopBefore: !1
      });else {
        const r = n.edits,
          s = HXs(r).map(o => Ja.fromPositions(o));
        if (e.executeEdits("inlineSuggestion.accept", [...r.map(o => Iv.replace(o.range, o.text)), ...i.additionalTextEdits]), e.setSelections(n.kind === "inlineEdit" ? s.slice(-1) : s, "inlineCompletionAccept"), n.kind === "inlineEdit" && !this._accessibilityService.isMotionReduced()) {
          const o = new wee(r).getNewRanges(),
            a = this._store.add(new aIb(e, o, () => {
              this._store.delete(a);
            }));
        }
      }
      this._onDidAccept.fire(), this.stop(), i.command && (await this._commandService.executeCommand(i.command.id, ...(i.command.arguments || [])).then(void 0, s1), i.source.removeRef()), this._inAcceptFlow.set(!0, void 0), this._lastAcceptedInlineCompletionInfo = {
        textModelVersionIdAfter: this.textModel.getVersionId(),
        inlineCompletion: i
      };
    }
    async acceptNextWord(e) {
      await this._acceptNext(e, (t, n) => {
        const i = this.textModel.getLanguageIdAtPosition(t.lineNumber, t.column),
          r = this._languageConfigurationService.getLanguageConfiguration(i),
          s = new RegExp(r.wordDefinition.source, r.wordDefinition.flags.replace("g", "")),
          o = n.match(s);
        let a = 0;
        o && o.index !== void 0 ? o.index === 0 ? a = o[0].length : a = o.index : a = n.length;
        const l = /\s+/g.exec(n);
        return l && l.index !== void 0 && l.index + l[0].length < a && (a = l.index + l[0].length), a;
      }, 0);
    }
    async acceptNextLine(e) {
      await this._acceptNext(e, (t, n) => {
        const i = n.match(/\n/);
        return i && i.index !== void 0 ? i.index + 1 : n.length;
      }, 1);
    }
    async clearCopilotSuggestions() {
      Gh(e => {
        this._source.clear(e);
      });
    }
    async _acceptNext(e, t, n) {
      if (e.getModel() !== this.textModel) throw new ld();
      const i = this.inlineCompletionState.get();
      if (!i || i.primaryGhostText.isEmpty() || !i.inlineCompletion) return;
      const r = i.primaryGhostText,
        s = i.inlineCompletion.toInlineCompletion(void 0);
      if (s.snippetInfo || s.filterText !== s.insertText) {
        await this.accept(e);
        return;
      }
      const o = r.parts[0],
        a = new Yn(r.lineNumber, o.column),
        c = o.text,
        l = t(a, c);
      if (l === c.length && r.parts.length === 1) {
        this.accept(e);
        return;
      }
      const u = c.substring(0, l),
        h = this._positions.get(),
        p = h[0];
      s.source.addRef();
      try {
        this._isAcceptingPartially = !0;
        try {
          e.pushUndoStop();
          const g = _t.fromPositions(p, a),
            f = e.getModel().getValueInRange(g) + u,
            v = new FE(g, f),
            b = [v, ...Kqo(this.textModel, h, v)],
            y = HXs(b).map(w => Ja.fromPositions(w));
          e.executeEdits("inlineSuggestion.accept", b.map(w => Iv.replace(w.range, w.text))), e.setSelections(y, "inlineCompletionPartialAccept"), e.revealPositionInCenterIfOutsideViewport(e.getPosition(), 1);
        } finally {
          this._isAcceptingPartially = !1;
        }
        if (s.source.provider.handlePartialAccept) {
          const g = _t.fromPositions(s.range.getStartPosition(), jP.ofText(u).addToPosition(a)),
            v = e.getModel().getValueInRange(g, 1).length;
          s.source.provider.handlePartialAccept(s.source.inlineCompletions, s.sourceInlineCompletion, v, {
            kind: n,
            acceptedLength: v
          });
        }
      } finally {
        s.source.removeRef();
      }
    }
    async acceptNextInlineEditPart(e) {
      if (e.getModel() !== this.textModel) throw new ld();
      const t = this.inlineEditState.get(),
        n = t?.inlineCompletion.updatedEdit.get(),
        i = t?.inlineCompletion.toInlineCompletion(void 0);
      if (!n || n.isEmpty || !i) return;
      const r = n.edits[0],
        s = new FE(_t.fromPositions(this.textModel.getPositionAt(r.replaceRange.start), this.textModel.getPositionAt(r.replaceRange.endExclusive)), r.newText);
      if (!this._editor.getSelection()?.getStartPosition().equals(s.range.getStartPosition()) || !this._inAcceptPartialFlow.get()) {
        this._inAcceptPartialFlow.set(!0, void 0), this.jump();
        return;
      }
      const a = n.edits[1] ?? void 0,
        c = a ? new FE(_t.fromPositions(this.textModel.getPositionAt(a.replaceRange.start), this.textModel.getPositionAt(a.replaceRange.endExclusive)), a.newText) : void 0;
      i.source.addRef();
      try {
        this._isAcceptingPartially = !0;
        try {
          e.pushUndoStop();
          let l;
          if (c) {
            const [h, p] = p9u([s, c]);
            l = [Ja.fromPositions(p.getStartPosition())];
          } else l = HXs([s]).map(h => Ja.fromPositions(h));
          const u = [s];
          e.executeEdits("inlineSuggestion.accept", u.map(h => Iv.replace(h.range, h.text))), e.setSelections(l, "inlineCompletionPartialAccept"), e.revealPositionInCenterIfOutsideViewport(e.getPosition(), 1);
        } finally {
          this._isAcceptingPartially = !1;
        }
      } finally {
        i.source.removeRef();
      }
    }
    handleSuggestAccepted(e) {
      const t = VHe(e.toSingleTextEdit(), this.textModel),
        n = this._computeAugmentation(t, void 0);
      if (!n) return;
      const i = n.completion.source,
        r = n.completion.sourceInlineCompletion,
        s = n.completion.toInlineCompletion(void 0),
        a = this.textModel.getValueLengthInRange(s.range, 1) + t.text.length;
      i.provider.handlePartialAccept?.(i.inlineCompletions, r, t.text.length, {
        kind: 2,
        acceptedLength: a
      });
    }
    extractReproSample() {
      const e = this.textModel.getValue(),
        t = this.state.get()?.inlineCompletion?.toInlineCompletion(void 0);
      return {
        documentValue: e,
        inlineCompletion: t?.sourceInlineCompletion
      };
    }
    jump() {
      const e = this.inlineEditState.get();
      e && Gh(t => {
        this._jumpedToId.set(e.inlineCompletion.semanticId, t), this.dontRefetchSignal.trigger(t);
        const n = e.inlineCompletion.toSingleTextEdit(void 0);
        if (this._editor.setPosition(n.range.getStartPosition(), "inlineCompletions.jump"), n.range.startLineNumber === n.range.endLineNumber && !n.text.includes(`
`)) this._editor.revealPosition(n.range.getStartPosition());else {
          const r = new _t(n.range.startLineNumber - 1, 1, n.range.endLineNumber + 1, 1);
          this._editor.revealRange(r, 1);
        }
        this._editor.focus();
      });
    }
    async handleInlineEditShown(e) {
      e.didShow || (e.markAsShown(), e.source.provider.handleItemDidShow?.(e.source.inlineCompletions, e.sourceInlineCompletion, e.insertText), e.shownCommand && (await this._commandService.executeCommand(e.shownCommand.id, ...(e.shownCommand.arguments || []))));
    }
  };
zqo = re([C(7, wt), C(8, Wn), C(9, bC), C(10, Cm)], zqo);
function Kqo(e, t, n) {
  if (t.length === 1) return [];
  const i = t[0],
    r = t.slice(1),
    s = n.range.getStartPosition(),
    o = n.range.getEndPosition(),
    a = e.getValueInRange(_t.fromPositions(i, o)),
    c = h9u(i, s);
  if (c.lineNumber < 1) return Vr(new ld(`positionWithinTextEdit line number should be bigger than 0.
			Invalid subtraction between ${i.toString()} and ${s.toString()}`)), [];
  const l = v7v(n.text, c);
  return r.map(u => {
    const h = f7v(h9u(u, s), o),
      p = e.getValueInRange(_t.fromPositions(u, h)),
      g = Vre(a, p),
      f = _t.fromPositions(u, u.delta(0, g));
    return new FE(f, l);
  });
}
var aIb = class extends Ee {
  constructor(e, t, n) {
    super(), n && this._register({
      dispose: () => n()
    }), this._register(fR(e).setDecorations(Nw(t.map(s => ({
      range: s,
      options: {
        description: "animation",
        className: "edits-fadeout-decoration",
        zIndex: 1
      }
    })))));
    const i = new TDp(1, 0, 1e3, FEb),
      r = new BEb(i);
    this._register(Kc(s => {
      const o = r.getValue(s);
      e.getContainerDomNode().style.setProperty("--animation-opacity", o.toString()), i.isFinished() && this.dispose();
    }));
  }
};
I(), br(), HT(), Ct(), we(), ya(), rr(), tG(), Vp(), I(), gS(), br(), Lr(), ii(), Ct(), Hr(), Xre(), we(), qn(), sR(), Ir(), jft(), Cc(), hR(), ya(), rr(), wd(), I(), gn(), we(), lc(), gee(), Vp(), Sn(), Mn(), nt(), Vn();
var Yqo = class {
    constructor(e) {
      this.name = e;
    }
    select(e, t, n) {
      if (n.length === 0) return 0;
      const i = n[0].score[0];
      for (let r = 0; r < n.length; r++) {
        const {
          score: s,
          completion: o
        } = n[r];
        if (s[0] !== i) break;
        if (o.preselect) return r;
      }
      return 0;
    }
  },
  ODp = class extends Yqo {
    constructor() {
      super("first");
    }
    memorize(e, t, n) {}
    toJSON() {}
    fromJSON() {}
  },
  cIb = class extends Yqo {
    constructor() {
      super("recentlyUsed"), this._cache = new ug(300, .66), this._seq = 0;
    }
    memorize(e, t, n) {
      const i = `${e.getLanguageId()}/${n.textLabel}`;
      this._cache.set(i, {
        touch: this._seq++,
        type: n.completion.kind,
        insertText: n.completion.insertText
      });
    }
    select(e, t, n) {
      if (n.length === 0) return 0;
      const i = e.getLineContent(t.lineNumber).substr(t.column - 10, t.column - 1);
      if (/\s$/.test(i)) return super.select(e, t, n);
      const r = n[0].score[0];
      let s = -1,
        o = -1,
        a = -1;
      for (let c = 0; c < n.length && n[c].score[0] === r; c++) {
        const l = `${e.getLanguageId()}/${n[c].textLabel}`,
          u = this._cache.peek(l);
        if (u && u.touch > a && u.type === n[c].completion.kind && u.insertText === n[c].completion.insertText && (a = u.touch, o = c), n[c].completion.preselect && s === -1) return s = c;
      }
      return o !== -1 ? o : s !== -1 ? s : 0;
    }
    toJSON() {
      return this._cache.toJSON();
    }
    fromJSON(e) {
      this._cache.clear();
      const t = 0;
      for (const [n, i] of e) i.touch = t, i.type = typeof i.type == "number" ? i.type : _ft.fromString(i.type), this._cache.set(n, i);
      this._seq = this._cache.size;
    }
  },
  lIb = class extends Yqo {
    constructor() {
      super("recentlyUsedByPrefix"), this._trie = I6.forStrings(), this._seq = 0;
    }
    memorize(e, t, n) {
      const {
          word: i
        } = e.getWordUntilPosition(t),
        r = `${e.getLanguageId()}/${i}`;
      this._trie.set(r, {
        type: n.completion.kind,
        insertText: n.completion.insertText,
        touch: this._seq++
      });
    }
    select(e, t, n) {
      const {
        word: i
      } = e.getWordUntilPosition(t);
      if (!i) return super.select(e, t, n);
      const r = `${e.getLanguageId()}/${i}`;
      let s = this._trie.get(r);
      if (s || (s = this._trie.findSubstr(r)), s) for (let o = 0; o < n.length; o++) {
        const {
          kind: a,
          insertText: c
        } = n[o].completion;
        if (a === s.type && c === s.insertText) return o;
      }
      return super.select(e, t, n);
    }
    toJSON() {
      const e = [];
      return this._trie.forEach((t, n) => e.push([n, t])), e.sort((t, n) => -(t[1].touch - n[1].touch)).forEach((t, n) => t[1].touch = n), e.slice(0, 200);
    }
    fromJSON(e) {
      if (this._trie.clear(), e.length > 0) {
        this._seq = e[0][1].touch + 1;
        for (const [t, n] of e) n.type = typeof n.type == "number" ? n.type : _ft.fromString(n.type), this._trie.set(t, n);
      }
    }
  },
  Kst = class {
    constructor(e, t) {
      this._storageService = e, this._configService = t, this._disposables = new We(), this._persistSoon = new sc(() => this._saveState(), 500), this._disposables.add(e.onWillSaveState(n => {
        n.reason === TY.SHUTDOWN && this._saveState();
      }));
    }
    dispose() {
      this._disposables.dispose(), this._persistSoon.dispose();
    }
    memorize(e, t, n) {
      this._withStrategy(e, t).memorize(e, t, n), this._persistSoon.schedule();
    }
    select(e, t, n) {
      return this._withStrategy(e, t).select(e, t, n);
    }
    _withStrategy(e, t) {
      const n = this._configService.getValue("editor.suggestSelection", {
        overrideIdentifier: e.getLanguageIdAtPosition(t.lineNumber, t.column),
        resource: e.uri
      });
      if (this._strategy?.name !== n) {
        this._saveState();
        const i = Kst._strategyCtors.get(n) || ODp;
        this._strategy = new i();
        try {
          const s = this._configService.getValue("editor.suggest.shareSuggestSelections") ? 0 : 1,
            o = this._storageService.get(`${Kst._storagePrefix}/${n}`, s);
          o && this._strategy.fromJSON(JSON.parse(o));
        } catch {}
      }
      return this._strategy;
    }
    _saveState() {
      if (this._strategy) {
        const t = this._configService.getValue("editor.suggest.shareSuggestSelections") ? 0 : 1,
          n = JSON.stringify(this._strategy);
        this._storageService.store(`${Kst._storagePrefix}/${this._strategy.name}`, n, t, 1);
      }
    }
  };
Kst._strategyCtors = new Map([["recentlyUsedByPrefix", lIb], ["recentlyUsed", cIb], ["first", ODp]]), Kst._storagePrefix = "suggest/memories", Kst = re([C(0, _n), C(1, qt)], Kst);
var Vgr = vn("ISuggestMemories");
un(Vgr, Kst, 1), I(), we(), dn(), ut();
var IQt = class {
  constructor(e, t) {
    this._editor = e, this._enabled = !1, this._selectionListener = new on(), this._ckAtEnd = IQt.AtEnd.bindTo(t), this._configListener = this._editor.onDidChangeConfiguration(n => n.hasChanged(128) && this._update()), this._update();
  }
  dispose() {
    this._configListener.dispose(), this._selectionListener.dispose(), this._ckAtEnd.reset();
  }
  _update() {
    const e = this._editor.getOption(128) === "on";
    if (this._enabled !== e) if (this._enabled = e, this._enabled) {
      const t = () => {
        if (!this._editor.hasModel()) {
          this._ckAtEnd.set(!1);
          return;
        }
        const n = this._editor.getModel(),
          i = this._editor.getSelection(),
          r = n.getWordAtPosition(i.getStartPosition());
        if (!r) {
          this._ckAtEnd.set(!1);
          return;
        }
        this._ckAtEnd.set(r.endColumn === i.getStartPosition().column && i.getStartPosition().lineNumber === i.getEndPosition().lineNumber);
      };
      this._selectionListener.value = this._editor.onDidChangeCursorSelection(t), t();
    } else this._selectionListener.value && (this._ckAtEnd.reset(), this._selectionListener.clear());
  }
};
IQt.AtEnd = new Mt("atEndOfWord", !1, {
  type: "boolean",
  description: k(1628, null)
}), IQt = re([C(1, Tn)], IQt), ut(), wi(), dn(), nt(), Xn(), I(), we(), dn();
var K2e = class extends Ee {
  constructor(e, t) {
    super(), this._editor = e, this._index = 0, this._listener = this._register(new on()), this._ckOtherSuggestions = K2e.OtherSuggestions.bindTo(t);
  }
  dispose() {
    this.reset(), super.dispose();
  }
  reset() {
    this._ckOtherSuggestions.reset(), this._listener.clear(), this._model = void 0, this._acceptNext = void 0, this._ignore = !1;
  }
  set({
    model: e,
    index: t
  }, n) {
    if (e.items.length === 0) {
      this.reset();
      return;
    }
    if (K2e._moveIndex(!0, e, t) === t) {
      this.reset();
      return;
    }
    this._acceptNext = n, this._model = e, this._index = t, this._listener.value = this._editor.onDidChangeCursorPosition(() => {
      this._ignore || this.reset();
    }), this._ckOtherSuggestions.set(!0);
  }
  static _moveIndex(e, t, n) {
    let i = n;
    for (let r = t.items.length; r > 0 && (i = (i + t.items.length + (e ? 1 : -1)) % t.items.length, !(i === n || !t.items[i].completion.additionalTextEdits)); r--);
    return i;
  }
  next() {
    this._move(!0);
  }
  prev() {
    this._move(!1);
  }
  _move(e) {
    if (this._model) try {
      this._ignore = !0, this._index = K2e._moveIndex(e, this._model, this._index), this._acceptNext({
        index: this._index,
        item: this._model.items[this._index],
        model: this._model
      });
    } finally {
      this._ignore = !1;
    }
  }
};
K2e.OtherSuggestions = new Mt("hasOtherSuggestions", !1), K2e = re([C(1, Tn)], K2e), I(), br(), we(), P3t();
var uIb = class {
  constructor(e, t, n, i, r) {
    this._disposables = new We(), this._disposables.add(i.onDidSuggest(s => {
      s.completionModel.items.length === 0 && this.reset();
    })), this._disposables.add(i.onDidCancel(s => {
      this.reset();
    })), this._disposables.add(n.onDidShow(() => this._onItem(n.getFocusedItem()))), this._disposables.add(n.onDidFocus(this._onItem, this)), this._disposables.add(n.onDidHide(this.reset, this)), this._disposables.add(e.onWillType(s => {
      if (this._active && !n.isFrozen() && i.state !== 0) {
        const o = s.charCodeAt(s.length - 1);
        this._active.acceptCharacters.has(o) && e.getOption(0) && r(this._active.item);
      }
    }));
  }
  _onItem(e) {
    if (!e || !iy(e.item.completion.commitCharacters)) {
      this.reset();
      return;
    }
    if (this._active && this._active.item.item === e.item) return;
    const t = new sbn();
    for (const n of e.item.completion.commitCharacters) n.length > 0 && t.add(n.charCodeAt(0));
    this._active = {
      acceptCharacters: t,
      item: e
    };
  }
  reset() {
    this._active = void 0;
  }
  dispose() {
    this._disposables.dispose();
  }
};
I(), gn(), Lr(), ii(), Ct(), we(), Ls(), vf(), TD(), I(), br(), rr(), I(), l2(), ya(), rr();