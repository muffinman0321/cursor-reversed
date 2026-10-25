var JmE = class {
    constructor(t, e, n) {
      this.edit = t, this.commands = e, this.inlineCompletion = n;
    }
    get range() {
      return this.edit.range;
    }
    get text() {
      return this.edit.text;
    }
    equals(t) {
      return this.edit.equals(t.edit) && this.inlineCompletion === t.inlineCompletion;
    }
  },
  i4c = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this.textModel = t, this._selectedSuggestItem = e, this._textModelVersionId = n, this._positions = i, this._debounceValue = r, this._enabled = s, this._editor = o, this._instantiationService = a, this._commandService = l, this._languageConfigurationService = c, this._accessibilityService = u, this._isActive = Sc(this, !1), this._onlyRequestInlineEditsSignal = i0e(this), this._forceUpdateExplicitlySignal = i0e(this), this._noDelaySignal = i0e(this), this.isHidden = Sc(this, !1), this._selectedInlineCompletionId = Sc(this, void 0), this.primaryPosition = ea(this, p => this._positions.read(p)[0] ?? new rr(1, 1)), this._isAcceptingPartially = !1, this._onDidAccept = this._register(new Ze()), this.onDidAccept = this._onDidAccept.event, this._lastShownInlineCompletionInfo = void 0, this._lastAcceptedInlineCompletionInfo = void 0, this._didUndoInlineEdits = MVo({
        owner: this,
        createEmptyChangeSummary: () => ({
          didUndo: !1
        }),
        handleChange: (p, f) => (f.didUndo = p.didChange(this._textModelVersionId) && !!p.change?.isUndoing, !0)
      }, (p, f) => {
        const g = this._textModelVersionId.read(p);
        return g !== null && this._lastAcceptedInlineCompletionInfo && this._lastAcceptedInlineCompletionInfo.textModelVersionIdAfter === g - 1 && this._lastAcceptedInlineCompletionInfo.inlineCompletion.isInlineEdit && f.didUndo ? (this._lastAcceptedInlineCompletionInfo = void 0, !0) : !1;
      }), this._preserveCurrentCompletionReasons = new Set([1, 0, 2]), this.dontRefetchSignal = i0e(this), this._fetchInlineCompletionsPromise = MVo({
        owner: this,
        createEmptyChangeSummary: () => ({
          dontRefetch: !1,
          preserveCurrentCompletion: !1,
          inlineCompletionTriggerKind: iRe.Automatic,
          onlyRequestInlineEdits: !1,
          shouldDebounce: !0
        }),
        handleChange: (p, f) => (p.didChange(this._textModelVersionId) && this._preserveCurrentCompletionReasons.has(this._getReason(p.change)) ? f.preserveCurrentCompletion = !0 : p.didChange(this._forceUpdateExplicitlySignal) ? f.inlineCompletionTriggerKind = iRe.Explicit : p.didChange(this.dontRefetchSignal) ? f.dontRefetch = !0 : p.didChange(this._onlyRequestInlineEditsSignal) ? f.onlyRequestInlineEdits = !0 : p.didChange(this._noDelaySignal) && (f.shouldDebounce = !1), !0)
      }, (p, f) => {
        if (this._source.clearOperationOnTextModelChange.read(p), this._noDelaySignal.read(p), this.dontRefetchSignal.read(p), this._onlyRequestInlineEditsSignal.read(p), this._forceUpdateExplicitlySignal.read(p), !(this._enabled.read(p) && this._selectedSuggestItem.read(p) || this._isActive.read(p))) {
          this._source.cancelUpdate();
          return;
        }
        this._textModelVersionId.read(p);
        const _ = this._source.suggestWidgetInlineCompletions.read(void 0),
          b = this._selectedSuggestItem.read(p);
        if (_ && !b) {
          const I = this._source.inlineCompletions.read(void 0);
          vf(A => {
            (!I || _.request.versionId > I.request.versionId) && this._source.inlineCompletions.set(_.clone(), A), this._source.clearSuggestWidgetInlineCompletions(A);
          });
        }
        const y = this.primaryPosition.read(void 0);
        if (f.dontRefetch) return Promise.resolve(!0);
        if (this._didUndoInlineEdits.read(p)) {
          vf(I => {
            this._source.clear(I);
          });
          return;
        }
        let S = {
          triggerKind: f.inlineCompletionTriggerKind,
          selectedSuggestionInfo: b?.toSelectedSuggestionInfo(),
          includeInlineCompletions: !f.onlyRequestInlineEdits,
          includeInlineEdits: this._inlineEditsEnabled.read(p)
        };
        S.triggerKind === iRe.Automatic && this.textModel.getAlternativeVersionId() === this._lastShownInlineCompletionInfo?.alternateTextModelVersionId && (S = {
          ...S,
          includeInlineCompletions: !this._lastShownInlineCompletionInfo.inlineCompletion.isInlineEdit,
          includeInlineEdits: this._lastShownInlineCompletionInfo.inlineCompletion.isInlineEdit
        });
        const k = this.selectedInlineCompletion.read(void 0) ?? this._inlineCompletionItems.read(void 0)?.inlineEdit,
          w = f.preserveCurrentCompletion || k?.forwardStable ? k : void 0,
          T = this._jumpedToId.map(I => !!I && I === this._inlineCompletionItems.read(void 0)?.inlineEdit?.semanticId);
        return this._source.fetch(y, S, w, f.shouldDebounce, T);
      }), this._inlineCompletionItems = A8({
        owner: this
      }, p => {
        const f = this._source.inlineCompletions.read(p);
        if (!f) return;
        const g = this.primaryPosition.read(p);
        let _;
        const b = [];
        for (const y of f.inlineCompletions) y.sourceInlineCompletion.isInlineEdit ? _ = y : y.isVisible(this.textModel, g, p) && b.push(y);
        return b.length !== 0 && (_ = void 0), {
          inlineCompletions: b,
          inlineEdit: _
        };
      }), this._filteredInlineCompletionItems = A8({
        owner: this,
        equalsFn: wIr()
      }, p => this.isHidden.read(p) ? [] : this._inlineCompletionItems.read(p)?.inlineCompletions ?? []), this.selectedInlineCompletionIndex = ea(this, p => {
        const f = this._selectedInlineCompletionId.read(p),
          g = this._filteredInlineCompletionItems.read(p),
          _ = this._selectedInlineCompletionId === void 0 ? -1 : g.findIndex(b => b.semanticId === f);
        return _ === -1 ? (this._selectedInlineCompletionId.set(void 0, void 0), 0) : _;
      }), this.selectedInlineCompletion = ea(this, p => {
        const f = this._filteredInlineCompletionItems.read(p),
          g = this.selectedInlineCompletionIndex.read(p);
        return f[g];
      }), this.activeCommands = A8({
        owner: this,
        equalsFn: wIr()
      }, p => this.selectedInlineCompletion.read(p)?.source.inlineCompletions.commands ?? []), this.inlineCompletionsCount = ea(this, p => {
        if (this.lastTriggerKind.read(p) === iRe.Explicit) return this._filteredInlineCompletionItems.read(p).length;
      }), this._hasVisiblePeekWidgets = ea(this, p => this._editorObs.openedPeekWidgets.read(p) > 0), this.state = A8({
        owner: this,
        equalsFn: (p, f) => !p || !f ? p === f : p.kind === "ghostText" && f.kind === "ghostText" ? uJp(p.ghostTexts, f.ghostTexts) && p.inlineCompletion === f.inlineCompletion && p.suggestItem === f.suggestItem : p.kind === "inlineEdit" && f.kind === "inlineEdit" ? p.inlineEdit.equals(f.inlineEdit) && p.cursorAtInlineEdit === f.cursorAtInlineEdit : !1
      }, p => {
        const f = this.textModel,
          _ = this._inlineCompletionItems.read(p)?.inlineEdit;
        if (_) {
          if (this._hasVisiblePeekWidgets.read(p)) return;
          let y = _.toSingleTextEdit(p);
          y = _pt(y, f);
          const S = this.primaryPosition.read(p),
            k = md.fromRangeInclusive(y.range).addMargin(1, 1).contains(S.lineNumber);
          if (!(k || (_.inlineCompletion.cursorShowRange?.containsPosition(S) ?? !0)) && !this._inAcceptFlow.read(p)) return;
          const T = _.inlineCompletion.source.inlineCompletions.commands,
            I = new JmE(y, T ?? [], _.inlineCompletion),
            A = _.updatedEdit.read(p),
            P = A ? mhe.fromOffsetEdit(A, new I8t(this.textModel)).edits : [y];
          return {
            kind: "inlineEdit",
            inlineEdit: I,
            inlineCompletion: _,
            edits: P,
            cursorAtInlineEdit: k
          };
        }
        const b = this._selectedSuggestItem.read(p);
        if (b) {
          const y = _pt(b.toSingleTextEdit(), f),
            S = this._computeAugmentation(y, p);
          if (!this._suggestPreviewEnabled.read(p) && !S) return;
          const w = S?.edit ?? y,
            T = S ? S.edit.text.length - y.text.length : 0,
            I = this._suggestPreviewMode.read(p),
            A = this._positions.read(p),
            P = [w, ...r4c(this.textModel, A, w)],
            M = P.map((O, U) => Sdb(O, f, I, A[U], T)).filter(Ym),
            N = M[0] ?? new NEn(w.range.endLineNumber, []);
          return {
            kind: "ghostText",
            edits: P,
            primaryGhostText: N,
            ghostTexts: M,
            inlineCompletion: S?.completion,
            suggestItem: b
          };
        } else {
          if (!this._isActive.read(p)) return;
          const y = this.selectedInlineCompletion.read(p);
          if (!y) return;
          const S = y.toSingleTextEdit(p),
            k = this._inlineSuggestMode.read(p),
            w = this._positions.read(p),
            T = [S, ...r4c(this.textModel, w, S)],
            I = T.map((A, P) => Sdb(A, f, k, w[P], 0)).filter(Ym);
          return I[0] ? {
            kind: "ghostText",
            edits: T,
            primaryGhostText: I[0],
            ghostTexts: I,
            inlineCompletion: y,
            suggestItem: void 0
          } : void 0;
        }
      }), this.status = ea(this, p => {
        if (this._source.loading.read(p)) return "loading";
        const f = this.state.read(p);
        return f?.kind === "ghostText" ? "ghostText" : f?.kind === "inlineEdit" ? "inlineEdit" : "noSuggestion";
      }), this.inlineCompletionState = ea(this, p => {
        const f = this.state.read(p);
        if (!(!f || f.kind !== "ghostText") && !this._editorObs.inComposition.read(p)) return f;
      }), this.inlineEditState = ea(this, p => {
        const f = this.state.read(p);
        if (!(!f || f.kind !== "inlineEdit")) return f;
      }), this.inlineEditAvailable = ea(this, p => !!this.inlineEditState.read(p)), this.warning = ea(this, p => this.inlineCompletionState.read(p)?.inlineCompletion?.sourceInlineCompletion.warning), this.ghostTexts = A8({
        owner: this,
        equalsFn: uJp
      }, p => {
        const f = this.inlineCompletionState.read(p);
        if (f) return f.ghostTexts;
      }), this.primaryGhostText = A8({
        owner: this,
        equalsFn: dJp
      }, p => {
        const f = this.inlineCompletionState.read(p);
        if (f) return f?.primaryGhostText;
      }), this.showCollapsed = ea(this, p => {
        const f = this.state.read(p);
        if (!f || f.kind !== "inlineEdit") return !1;
        const g = f.inlineCompletion.updatedEditModelVersion === this._textModelVersionId.read(p);
        return (this._inlineEditsShowCollapsedEnabled.read(p) || !g) && this._jumpedToId.read(p) !== f.inlineCompletion.semanticId && !this._inAcceptFlow.read(p);
      }), this._tabShouldIndent = ea(this, p => {
        if (this._inAcceptFlow.read(p)) return !1;
        function f(b) {
          return b.startLineNumber !== b.endLineNumber;
        }
        function g(b, y) {
          const S = b.getLineIndentColumn(y),
            k = b.getLineLastNonWhitespaceColumn(y),
            w = Math.max(k, S);
          return new zt(y, S, y, w);
        }
        return this._editorObs.selections.read(p)?.some(b => b.isEmpty() ? this.textModel.getLineLength(b.startLineNumber) === 0 : f(b) || b.containsRange(g(this.textModel, b.startLineNumber)));
      }), this.tabShouldJumpToInlineEdit = ea(this, p => {
        if (this._tabShouldIndent.read(p)) return !1;
        const f = this.inlineEditState.read(p);
        return f ? this.showCollapsed.read(p) ? !0 : !f.cursorAtInlineEdit : !1;
      }), this.tabShouldAcceptInlineEdit = ea(this, p => {
        const f = this.inlineEditState.read(p);
        return !f || this.showCollapsed.read(p) ? !1 : f.inlineEdit.range.startLineNumber === this._editorObs.cursorLineNumber.read(p) || this._jumpedToId.read(p) === f.inlineCompletion.semanticId ? !0 : this._tabShouldIndent.read(p) ? !1 : f.cursorAtInlineEdit;
      }), this._inAcceptPartialFlow = Sc(this, !1), this.inPartialAcceptFlow = this._inAcceptPartialFlow, this._jumpedToId = Sc(this, void 0), this._inAcceptFlow = Sc(this, !1), this.inAcceptFlow = this._inAcceptFlow, this._source = this._register(this._instantiationService.createInstance(yqi, this.textModel, this._textModelVersionId, this._debounceValue)), this.lastTriggerKind = this._source.inlineCompletions.map(this, p => p?.request.context.triggerKind), this._editorObs = G3(this._editor), this._suggestPreviewEnabled = this._editorObs.getOption(123).map(p => p.preview), this._suggestPreviewMode = this._editorObs.getOption(123).map(p => p.previewMode), this._inlineSuggestMode = this._editorObs.getOption(64).map(p => p.mode), this._inlineEditsEnabled = this._editorObs.getOption(64).map(p => !!p.edits.enabled), this._inlineEditsShowCollapsedEnabled = this._editorObs.getOption(64).map(p => p.edits.showCollapsed), this._register(Rve(this._fetchInlineCompletionsPromise));
      let d;
      this._register(eh(p => {
        const g = this.inlineCompletionState.read(p)?.inlineCompletion;
        if (g?.semanticId !== d?.semanticId && (d = g, g)) {
          const _ = g.inlineCompletion,
            b = _.source;
          b.provider.handleItemDidShow?.(b.inlineCompletions, _.sourceInlineCompletion, _.insertText);
        }
      })), this._register(eh(p => {
        const f = this._source.inlineCompletions.read(p);
        if (f) {
          for (const g of f.inlineCompletions) if (g.updatedEdit.read(p) === void 0) {
            this.stop();
            break;
          }
        }
      })), this._register(eh(p => {
        this._editorObs.versionId.read(p), this._inAcceptFlow.set(!1, void 0);
      })), this._register(eh(p => {
        this.state.map(g => !g || g.kind === "inlineEdit" && !g.cursorAtInlineEdit).read(p) && this._jumpedToId.set(void 0, void 0);
      }));
      const h = this.inlineEditState.map(p => p?.inlineCompletion.semanticId);
      this._register(eh(p => {
        h.read(p) && (this._editor.pushUndoStop(), this._lastShownInlineCompletionInfo = {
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
    getIndentationInfo(t) {
      let e = !1,
        n = !0;
      const i = this?.primaryGhostText.read(t);
      if (this?._selectedSuggestItem && i && i.parts.length > 0) {
        const {
            column: r,
            lines: s
          } = i.parts[0],
          o = s[0].line,
          a = this.textModel.getLineIndentColumn(i.lineNumber);
        if (r <= a) {
          let c = vY(o);
          c === -1 && (c = o.length - 1), e = c > 0;
          const u = this.textModel.getOptions().tabSize;
          n = KN.visibleColumnFromColumn(o, c + 1, u) < u;
        }
      }
      return {
        startsWithIndentation: e,
        startsWithIndentationLessThanTabSize: n
      };
    }
    _getReason(t) {
      return t?.isUndoing ? 0 : t?.isRedoing ? 1 : this.isAcceptingPartially ? 2 : 3;
    }
    async trigger(t, e) {
      Avn(t, n => {
        e?.onlyFetchInlineEdits && this._onlyRequestInlineEditsSignal.trigger(n), e?.noDelay && this._noDelaySignal.trigger(n), this._isActive.set(!0, n);
      }), await this._fetchInlineCompletionsPromise.get();
    }
    async triggerExplicitly(t, e = !1) {
      Avn(t, n => {
        e && this._onlyRequestInlineEditsSignal.trigger(n), this._isActive.set(!0, n), this._inAcceptFlow.set(!0, n), this._forceUpdateExplicitlySignal.trigger(n);
      }), await this._fetchInlineCompletionsPromise.get();
    }
    stop(t = "automatic", e) {
      Avn(e, n => {
        if (t === "explicitCancel") {
          const i = this.state.get()?.inlineCompletion,
            r = i?.source,
            s = i?.sourceInlineCompletion;
          s && r?.provider.handleRejection && r.provider.handleRejection(r.inlineCompletions, s);
        }
        this._inAcceptPartialFlow.set(!1, n), this._isActive.set(!1, n), this._source.clear(n);
      });
    }
    _computeAugmentation(t, e) {
      const n = this.textModel,
        i = this._source.suggestWidgetInlineCompletions.read(e),
        r = i ? i.inlineCompletions : [this.selectedInlineCompletion.read(e)].filter(Ym);
      return GYy(r, o => {
        let a = o.toSingleTextEdit(e);
        return a = _pt(a, n, zt.fromPositions(a.range.getStartPosition(), t.range.getEndPosition())), ydb(a, t) ? {
          completion: o,
          edit: a
        } : void 0;
      });
    }
    async _deltaSelectedInlineCompletionIndex(t) {
      await this.triggerExplicitly();
      const e = this._filteredInlineCompletionItems.get() || [];
      if (e.length > 0) {
        const n = (this.selectedInlineCompletionIndex.get() + t + e.length) % e.length;
        this._selectedInlineCompletionId.set(e[n].semanticId, void 0);
      } else this._selectedInlineCompletionId.set(void 0, void 0);
    }
    async next() {
      await this._deltaSelectedInlineCompletionIndex(1);
    }
    async previous() {
      await this._deltaSelectedInlineCompletionIndex(-1);
    }
    async accept(t = this._editor) {
      if (t.getModel() !== this.textModel) throw new Ph();
      if (this._inAcceptPartialFlow.get()) {
        this._inAcceptPartialFlow.set(!1, void 0), this.jump();
        return;
      }
      let e;
      const n = this.state.get();
      if (n?.kind === "ghostText") {
        if (!n || n.primaryGhostText.isEmpty() || !n.inlineCompletion) return;
        e = n.inlineCompletion;
      } else if (n?.kind === "inlineEdit") e = n.inlineCompletion;else return;
      const i = e.toInlineCompletion(void 0);
      if (i.command && i.source.addRef(), t.pushUndoStop(), i.snippetInfo) t.executeEdits("inlineSuggestion.accept", [Ak.replace(i.range, ""), ...i.additionalTextEdits]), t.setPosition(i.snippetInfo.range.getStartPosition(), "inlineCompletionAccept"), $x.get(t)?.insert(i.snippetInfo.snippet, {
        undoStopBefore: !1
      });else {
        const r = n.edits,
          s = MUa(r).map(o => _u.fromPositions(o));
        if (t.executeEdits("inlineSuggestion.accept", [...r.map(o => Ak.replace(o.range, o.text)), ...i.additionalTextEdits]), t.setSelections(n.kind === "inlineEdit" ? s.slice(-1) : s, "inlineCompletionAccept"), n.kind === "inlineEdit" && !this._accessibilityService.isMotionReduced()) {
          const o = new mhe(r).getNewRanges(),
            a = this._store.add(new efE(t, o, () => {
              this._store.delete(a);
            }));
        }
      }
      this._onDidAccept.fire(), this.stop(), i.command && (await this._commandService.executeCommand(i.command.id, ...(i.command.arguments || [])).then(void 0, aP), i.source.removeRef()), this._inAcceptFlow.set(!0, void 0), this._lastAcceptedInlineCompletionInfo = {
        textModelVersionIdAfter: this.textModel.getVersionId(),
        inlineCompletion: i
      };
    }
    async acceptNextWord(t) {
      await this._acceptNext(t, (e, n) => {
        const i = this.textModel.getLanguageIdAtPosition(e.lineNumber, e.column),
          r = this._languageConfigurationService.getLanguageConfiguration(i),
          s = new RegExp(r.wordDefinition.source, r.wordDefinition.flags.replace("g", "")),
          o = n.match(s);
        let a = 0;
        o && o.index !== void 0 ? o.index === 0 ? a = o[0].length : a = o.index : a = n.length;
        const c = /\s+/g.exec(n);
        return c && c.index !== void 0 && c.index + c[0].length < a && (a = c.index + c[0].length), a;
      }, 0);
    }
    async acceptNextLine(t) {
      await this._acceptNext(t, (e, n) => {
        const i = n.match(/\n/);
        return i && i.index !== void 0 ? i.index + 1 : n.length;
      }, 1);
    }
    async clearCopilotSuggestions() {
      vf(t => {
        this._source.clear(t);
      });
    }
    async _acceptNext(t, e, n) {
      if (t.getModel() !== this.textModel) throw new Ph();
      const i = this.inlineCompletionState.get();
      if (!i || i.primaryGhostText.isEmpty() || !i.inlineCompletion) return;
      const r = i.primaryGhostText,
        s = i.inlineCompletion.toInlineCompletion(void 0);
      if (s.snippetInfo || s.filterText !== s.insertText) {
        await this.accept(t);
        return;
      }
      const o = r.parts[0],
        a = new rr(r.lineNumber, o.column),
        l = o.text,
        c = e(a, l);
      if (c === l.length && r.parts.length === 1) {
        this.accept(t);
        return;
      }
      const u = l.substring(0, c),
        d = this._positions.get(),
        h = d[0];
      s.source.addRef();
      try {
        this._isAcceptingPartially = !0;
        try {
          t.pushUndoStop();
          const p = zt.fromPositions(h, a),
            f = t.getModel().getValueInRange(p) + u,
            g = new f2(p, f),
            _ = [g, ...r4c(this.textModel, d, g)],
            b = MUa(_).map(y => _u.fromPositions(y));
          t.executeEdits("inlineSuggestion.accept", _.map(y => Ak.replace(y.range, y.text))), t.setSelections(b, "inlineCompletionPartialAccept"), t.revealPositionInCenterIfOutsideViewport(t.getPosition(), 1);
        } finally {
          this._isAcceptingPartially = !1;
        }
        if (s.source.provider.handlePartialAccept) {
          const p = zt.fromPositions(s.range.getStartPosition(), N6.ofText(u).addToPosition(a)),
            g = t.getModel().getValueInRange(p, 1).length;
          s.source.provider.handlePartialAccept(s.source.inlineCompletions, s.sourceInlineCompletion, g, {
            kind: n,
            acceptedLength: g
          });
        }
      } finally {
        s.source.removeRef();
      }
    }
    async acceptNextInlineEditPart(t) {
      if (t.getModel() !== this.textModel) throw new Ph();
      const e = this.inlineEditState.get(),
        n = e?.inlineCompletion.updatedEdit.get(),
        i = e?.inlineCompletion.toInlineCompletion(void 0);
      if (!n || n.isEmpty || !i) return;
      const r = n.edits[0],
        s = new f2(zt.fromPositions(this.textModel.getPositionAt(r.replaceRange.start), this.textModel.getPositionAt(r.replaceRange.endExclusive)), r.newText);
      if (!this._editor.getSelection()?.getStartPosition().equals(s.range.getStartPosition()) || !this._inAcceptPartialFlow.get()) {
        this._inAcceptPartialFlow.set(!0, void 0), this.jump();
        return;
      }
      const a = n.edits[1] ?? void 0,
        l = a ? new f2(zt.fromPositions(this.textModel.getPositionAt(a.replaceRange.start), this.textModel.getPositionAt(a.replaceRange.endExclusive)), a.newText) : void 0;
      i.source.addRef();
      try {
        this._isAcceptingPartially = !0;
        try {
          t.pushUndoStop();
          let c;
          if (l) {
            const [d, h] = oJp([s, l]);
            c = [_u.fromPositions(h.getStartPosition())];
          } else c = MUa([s]).map(d => _u.fromPositions(d));
          const u = [s];
          t.executeEdits("inlineSuggestion.accept", u.map(d => Ak.replace(d.range, d.text))), t.setSelections(c, "inlineCompletionPartialAccept"), t.revealPositionInCenterIfOutsideViewport(t.getPosition(), 1);
        } finally {
          this._isAcceptingPartially = !1;
        }
      } finally {
        i.source.removeRef();
      }
    }
    handleSuggestAccepted(t) {
      const e = _pt(t.toSingleTextEdit(), this.textModel),
        n = this._computeAugmentation(e, void 0);
      if (!n) return;
      const i = n.completion.source,
        r = n.completion.sourceInlineCompletion,
        s = n.completion.toInlineCompletion(void 0),
        a = this.textModel.getValueLengthInRange(s.range, 1) + e.text.length;
      i.provider.handlePartialAccept?.(i.inlineCompletions, r, e.text.length, {
        kind: 2,
        acceptedLength: a
      });
    }
    extractReproSample() {
      const t = this.textModel.getValue(),
        e = this.state.get()?.inlineCompletion?.toInlineCompletion(void 0);
      return {
        documentValue: t,
        inlineCompletion: e?.sourceInlineCompletion
      };
    }
    jump() {
      const t = this.inlineEditState.get();
      t && vf(e => {
        this._jumpedToId.set(t.inlineCompletion.semanticId, e), this.dontRefetchSignal.trigger(e);
        const n = t.inlineCompletion.toSingleTextEdit(void 0);
        if (this._editor.setPosition(n.range.getStartPosition(), "inlineCompletions.jump"), n.range.startLineNumber === n.range.endLineNumber && !n.text.includes(`
`)) this._editor.revealPosition(n.range.getStartPosition());else {
          const r = new zt(n.range.startLineNumber - 1, 1, n.range.endLineNumber + 1, 1);
          this._editor.revealRange(r, 1);
        }
        this._editor.focus();
      });
    }
    async handleInlineEditShown(t) {
      t.didShow || (t.markAsShown(), t.source.provider.handleItemDidShow?.(t.source.inlineCompletions, t.sourceInlineCompletion, t.insertText), t.shownCommand && (await this._commandService.executeCommand(t.shownCommand.id, ...(t.shownCommand.arguments || []))));
    }
  };
i4c = Ae([F(7, _n), F(8, sr), F(9, yA), F(10, Q1)], i4c);
function r4c(t, e, n) {
  if (e.length === 1) return [];
  const i = e[0],
    r = e.slice(1),
    s = n.range.getStartPosition(),
    o = n.range.getEndPosition(),
    a = t.getValueInRange(zt.fromPositions(i, o)),
    l = sJp(i, s);
  if (l.lineNumber < 1) return Sr(new Ph(`positionWithinTextEdit line number should be bigger than 0.
			Invalid subtraction between ${i.toString()} and ${s.toString()}`)), [];
  const c = avk(n.text, l);
  return r.map(u => {
    const d = ovk(sJp(u, s), o),
      h = t.getValueInRange(zt.fromPositions(u, d)),
      p = xke(a, h),
      f = zt.fromPositions(u, u.delta(0, p));
    return new f2(f, c);
  });
}
var efE = class extends at {
  constructor(t, e, n) {
    super(), n && this._register({
      dispose: () => n()
    }), this._register(G3(t).setDecorations(_E(e.map(s => ({
      range: s,
      options: {
        description: "animation",
        className: "edits-fadeout-decoration",
        zIndex: 1
      }
    })))));
    const i = new bdb(1, 0, 1e3, RmE),
      r = new PmE(i);
    this._register(eh(s => {
      const o = r.getValue(s);
      t.getContainerDomNode().style.setProperty("--animation-opacity", o.toString()), i.isFinished() && this.dispose();
    }));
  }
};
E(), ho(), p4(), qt(), Ve(), qc(), Js(), IZ(), Ey(), P6e(), rJp(), cqt(), Qc();
var tfE = class extends at {
    constructor(t, e, n) {
      super(), this.editor = t, this.suggestControllerPreselector = e, this.onWillAccept = n, this.isSuggestWidgetVisible = !1, this.isShiftKeyPressed = !1, this._isActive = !1, this._currentSuggestItemInfo = void 0, this._onDidSelectedItemChange = this._register(new Ze()), this.onDidSelectedItemChange = this._onDidSelectedItemChange.event, this._register(t.onKeyDown(r => {
        r.shiftKey && !this.isShiftKeyPressed && (this.isShiftKeyPressed = !0, this.update(this._isActive));
      })), this._register(t.onKeyUp(r => {
        r.shiftKey && this.isShiftKeyPressed && (this.isShiftKeyPressed = !1, this.update(this._isActive));
      }));
      const i = oX.get(this.editor);
      if (i) {
        this._register(i.registerSelector({
          priority: 100,
          select: (o, a, l) => {
            const c = this.editor.getModel();
            if (!c) return -1;
            const u = this.suggestControllerPreselector(),
              d = u ? _pt(u, c) : void 0;
            if (!d) return -1;
            const h = rr.lift(a),
              p = l.map((g, _) => {
                const b = s4c.fromSuggestion(i, c, h, g, this.isShiftKeyPressed),
                  y = _pt(b.toSingleTextEdit(), c),
                  S = ydb(d, y);
                return {
                  index: _,
                  valid: S,
                  prefixLength: y.text.length,
                  suggestItem: g
                };
              }).filter(g => g && g.valid && g.prefixLength > 0),
              f = RPo(p, x6(g => g.prefixLength, Ij));
            return f ? f.index : -1;
          }
        }));
        let r = !1;
        const s = () => {
          r || (r = !0, this._register(i.widget.value.onDidShow(() => {
            this.isSuggestWidgetVisible = !0, this.update(!0);
          })), this._register(i.widget.value.onDidHide(() => {
            this.isSuggestWidgetVisible = !1, this.update(!1);
          })), this._register(i.widget.value.onDidFocus(() => {
            this.isSuggestWidgetVisible = !0, this.update(!0);
          })));
        };
        this._register(sn.once(i.model.onDidTrigger)(o => {
          s();
        })), this._register(i.onWillInsertSuggestItem(o => {
          const a = this.editor.getPosition(),
            l = this.editor.getModel();
          if (!a || !l) return;
          const c = s4c.fromSuggestion(i, l, a, o.item, this.isShiftKeyPressed);
          this.onWillAccept(c);
        }));
      }
      this.update(this._isActive);
    }
    get selectedItem() {
      return this._currentSuggestItemInfo;
    }
    update(t) {
      const e = this.getSuggestItemInfo();
      (this._isActive !== t || !nfE(this._currentSuggestItemInfo, e)) && (this._isActive = t, this._currentSuggestItemInfo = e, this._onDidSelectedItemChange.fire());
    }
    getSuggestItemInfo() {
      const t = oX.get(this.editor);
      if (!t || !this.isSuggestWidgetVisible) return;
      const e = t.widget.value.getFocusedItem(),
        n = this.editor.getPosition(),
        i = this.editor.getModel();
      if (!(!e || !n || !i)) return s4c.fromSuggestion(t, i, n, e.item, this.isShiftKeyPressed);
    }
    stopForceRenderingAbove() {
      oX.get(this.editor)?.stopForceRenderingAbove();
    }
    forceRenderingAbove() {
      oX.get(this.editor)?.forceRenderingAbove();
    }
  },
  s4c = class Epy {
    constructor(e, n, i, r) {
      this.range = e, this.insertText = n, this.completionItemKind = i, this.isSnippetText = r;
    }
    static fromSuggestion(e, n, i, r, s) {
      let {
          insertText: o
        } = r.completion,
        a = !1;
      if (r.completion.insertTextRules & 4) {
        const c = new T0e().parse(o);
        c.children.length < 100 && nbe.adjustWhitespace(n, i, !0, c), o = c.toString(), a = !0;
      }
      const l = e.getOverwriteInfo(r, s);
      return new Epy(zt.fromPositions(i.delta(0, -l.overwriteBefore), i.delta(0, Math.max(l.overwriteAfter, 0))), o, r.completion.kind, a);
    }
    equals(e) {
      return this.range.equalsRange(e.range) && this.insertText === e.insertText && this.completionItemKind === e.completionItemKind && this.isSnippetText === e.isSnippetText;
    }
    toSelectedSuggestionInfo() {
      return new qnh(this.range, this.insertText, this.completionItemKind, this.isSnippetText);
    }
    toSingleTextEdit() {
      return new f2(this.range, this.insertText);
    }
  };
function nfE(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t.equals(e);
}
var ifE = class extends at {
  constructor(t, e, n) {
    super(), this._editorObs = t, this._handleSuggestAccepted = e, this._suggestControllerPreselector = n, this._suggestWidgetAdaptor = this._register(new tfE(this._editorObs.editor, () => (this._editorObs.forceUpdate(), this._suggestControllerPreselector()), i => this._editorObs.forceUpdate(r => {
      this._handleSuggestAccepted(i);
    }))), this.selectedItem = qv(this, i => this._suggestWidgetAdaptor.onDidSelectedItemChange(() => {
      this._editorObs.forceUpdate(r => i(void 0));
    }), () => this._suggestWidgetAdaptor.selectedItem);
  }
  stopForceRenderingAbove() {
    this._suggestWidgetAdaptor.stopForceRenderingAbove();
  }
  forceRenderingAbove() {
    this._suggestWidgetAdaptor.forceRenderingAbove();
  }
};
T0i(), E(), qn(), Ve(), Qc(), kt(), AZ(), CPr(), T0i(), tQr(), E(), Fnt(), Ve(), Qc(), kt(), AZ(), yD(), Js(), IZ(), Gci(), E(), E(), ho(), gE(), Da(), yD(), oqt(), qc(), Js(), IZ();
var o4c = class LGn {
  constructor(e) {
    this.edits = e, GPo(s$e(e, (n, i) => n.lineRange.endLineNumberExclusive <= i.lineRange.startLineNumber));
  }
  static deserialize(e) {
    return new LGn(e.map(n => Hqs.deserialize(n)));
  }
  static fromEdit(e, n) {
    const i = mhe.fromOffsetEdit(e, n);
    return LGn.fromTextEdit(i, n);
  }
  static fromTextEdit(e, n) {
    const i = e.edits,
      r = [],
      s = [];
    for (let o = 0; o < i.length; o++) {
      const a = i[o],
        l = o + 1 < i.length ? i[o + 1] : void 0;
      if (s.push(a), l && l.range.startLineNumber === a.range.endLineNumber) continue;
      const c = f2.joinEdits(s, n);
      s.length = 0;
      const u = Hqs.fromSingleTextEdit(c, n);
      r.push(u);
    }
    return new LGn(r);
  }
  static createFromUnsorted(e) {
    const n = e.slice();
    return n.sort(x6(i => i.lineRange.startLineNumber, Ij)), new LGn(n);
  }
  toEdit(e) {
    const n = [];
    for (const i of this.edits) {
      const r = i.toSingleEdit(e);
      n.push(r);
    }
    return new bot(n);
  }
  toString() {
    return this.edits.map(e => e.toString()).join(",");
  }
  serialize() {
    return this.edits.map(e => e.serialize());
  }
  getNewLineRanges() {
    const e = [];
    let n = 0;
    for (const i of this.edits) e.push(md.ofLength(i.lineRange.startLineNumber + n, i.newLines.length)), n += i.newLines.length - i.lineRange.length;
    return e;
  }
  mapLineNumber(e) {
    let n = 0;
    for (const i of this.edits) {
      if (i.lineRange.endLineNumberExclusive > e) break;
      n += i.newLines.length - i.lineRange.length;
    }
    return e + n;
  }
  mapLineRange(e) {
    return new md(this.mapLineNumber(e.startLineNumber), this.mapLineNumber(e.endLineNumberExclusive));
  }
  rebase(e) {
    return new LGn(this.edits.map(n => new Hqs(e.mapLineRange(n.lineRange), n.newLines)));
  }
  humanReadablePatch(e) {
    const n = [];
    function i(a, l, c, u) {
      const d = c === "unmodified" ? " " : c === "deleted" ? "-" : "+";
      u === void 0 && (u = "[[[[[ WARNING: LINE DOES NOT EXIST ]]]]]");
      const h = a === -1 ? "   " : a.toString().padStart(3, " "),
        p = l === -1 ? "   " : l.toString().padStart(3, " ");
      n.push(`${d} ${h} ${p} ${u}`);
    }
    function r() {
      n.push("---");
    }
    let s = 0,
      o = !0;
    for (const a of Rbr(this.edits, (l, c) => l.lineRange.distanceToRange(c.lineRange) <= 5)) {
      o ? o = !1 : r();
      let l = a[0].lineRange.startLineNumber - 2;
      for (const c of a) {
        for (let h = Math.max(1, l); h < c.lineRange.startLineNumber; h++) i(h, h + s, "unmodified", e[h - 1]);
        const u = c.lineRange,
          d = c.newLines;
        for (const h of u.mapToLineArray(p => p)) {
          const p = e[h - 1];
          i(h, -1, "deleted", p);
        }
        for (let h = 0; h < d.length; h++) {
          const p = d[h];
          i(-1, u.startLineNumber + s + h, "added", p);
        }
        l = u.endLineNumberExclusive, s += c.newLines.length - c.lineRange.length;
      }
      for (let c = l; c <= Math.min(l + 2, e.length); c++) i(c, c + s, "unmodified", e[c - 1]);
    }
    return n.join(`
`);
  }
  apply(e) {
    const n = [];
    let i = 0;
    for (const r of this.edits) {
      for (; i < r.lineRange.startLineNumber - 1;) n.push(e[i]), i++;
      for (const s of r.newLines) n.push(s);
      i = r.lineRange.endLineNumberExclusive - 1;
    }
    for (; i < e.length;) n.push(e[i]), i++;
    return n;
  }
  toSingleEdit() {}
};
o4c.empty = new o4c([]);