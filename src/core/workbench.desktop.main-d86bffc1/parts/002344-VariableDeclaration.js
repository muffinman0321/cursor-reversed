var yIb = !1,
  nzo = mn.textInputFocus,
  SIb = class {
    constructor(e, t) {
      if (this._model = e, this._position = t, this._decorationOptions = Zd.register({
        description: "suggest-line-suffix",
        stickiness: 1
      }), e.getLineMaxColumn(t.lineNumber) !== t.column) {
        const i = e.getOffsetAt(t),
          r = e.getPositionAt(i + 1);
        e.changeDecorations(s => {
          this._marker && s.removeDecoration(this._marker), this._marker = s.addDecoration(_t.fromPositions(t, r), this._decorationOptions);
        });
      }
    }
    dispose() {
      this._marker && !this._model.isDisposed() && this._model.changeDecorations(e => {
        e.removeDecoration(this._marker), this._marker = void 0;
      });
    }
    delta(e) {
      if (this._model.isDisposed() || this._position.lineNumber !== e.lineNumber) return 0;
      if (this._marker) {
        const t = this._model.getDecorationRange(this._marker);
        return this._model.getOffsetAt(t.getStartPosition()) - this._model.getOffsetAt(e);
      } else return this._model.getLineMaxColumn(e.lineNumber) - e.column;
    }
  },
  pP = class {
    constructor(e, t, n, i, r, s, o, a) {
      this._memoryService = t, this._commandService = n, this._contextKeyService = i, this._instantiationService = r, this._logService = s, this._reactiveStorageService = o, this._telemetryService = a, this._lineSuffix = new on(), this._toDispose = new We(), this._selectors = new kIb(h => h.priority), this._onWillInsertSuggestItem = new be(), this.onWillInsertSuggestItem = this._onWillInsertSuggestItem.event, this._onFireCommand = new be(), this.onFireCommand = this._onFireCommand.event, this.editor = e, this.model = r.createInstance(vHn, this.editor), this._selectors.register({
        priority: 0,
        select: (h, p, g) => this._memoryService.select(h, p, g)
      });
      const c = Um.InsertMode.bindTo(i);
      c.set(e.getOption(123).insertMode), this._toDispose.add(this.model.onDidTrigger(() => c.set(e.getOption(123).insertMode))), this.widget = this._toDispose.add(new k9e(Ii(e.getDomNode()), () => {
        const h = this._instantiationService.createInstance(qHe, this.editor);
        this._toDispose.add(h), this._toDispose.add(h.onDidSelect(b => this._insertSuggestion(b, 0), this));
        const p = new uIb(this.editor, this._reactiveStorageService, h, this.model, b => this._insertSuggestion(b, 2));
        this._toDispose.add(p);
        const g = Um.MakesTextEdit.bindTo(this._contextKeyService),
          f = Um.HasInsertAndReplaceRange.bindTo(this._contextKeyService),
          v = Um.CanResolve.bindTo(this._contextKeyService);
        return this._toDispose.add(en(() => {
          g.reset(), f.reset(), v.reset();
        })), this._toDispose.add(h.onDidFocus(({
          item: b
        }) => {
          const y = this.editor.getPosition(),
            w = b.editStart.column,
            E = y.column;
          let x = !0;
          this.editor.getOption(1) === "smart" && this.model.state === 2 && !b.completion.additionalTextEdits && !(b.completion.insertTextRules & 4) && E - w === b.completion.insertText.length && (x = this.editor.getModel().getValueInRange({
            startLineNumber: y.lineNumber,
            startColumn: w,
            endLineNumber: y.lineNumber,
            endColumn: E
          }) !== b.completion.insertText), g.set(x), f.set(!Yn.equals(b.editInsertEnd, b.editReplaceEnd)), v.set(!!b.provider.resolveCompletionItem || !!b.completion.documentation || b.completion.detail !== b.completion.label);
        })), this._toDispose.add(h.onDetailsKeyDown(b => {
          if (b.toKeyCodeChord().equals(new mY(!0, !1, !1, !1, ve.KeyC)) || Di && b.toKeyCodeChord().equals(new mY(!1, !1, !1, !0, ve.KeyC))) {
            b.stopPropagation();
            return;
          }
          b.toKeyCodeChord().isModifierKey() || this.editor.focus();
        })), h;
      })), this._overtypingCapturer = this._toDispose.add(new k9e(Ii(e.getDomNode()), () => this._toDispose.add(new pIb(this.editor, this.model)))), this._alternatives = this._toDispose.add(new k9e(Ii(e.getDomNode()), () => this._toDispose.add(new K2e(this.editor, this._contextKeyService)))), this._toDispose.add(r.createInstance(IQt, e)), this._toDispose.add(this.model.onDidTrigger(h => {
        this.widget.value.showTriggered(h.auto, h.shy ? 250 : 50), this._lineSuffix.value = new SIb(this.editor.getModel(), h.position);
      })), this._toDispose.add(this.model.onDidSuggest(h => {
        if (h.triggerOptions.shy) return;
        let p = -1;
        for (const f of this._selectors.itemsOrderedByPriorityDesc) if (p = f.select(this.editor.getModel(), this.editor.getPosition(), h.completionModel.items), p !== -1) break;
        if (p === -1 && (p = 0), this.model.state === 0) return;
        let g = !1;
        if (h.triggerOptions.auto) {
          const f = this.editor.getOption(123);
          f.selectionMode === "never" || f.selectionMode === "always" ? g = f.selectionMode === "never" : f.selectionMode === "whenTriggerCharacter" ? g = h.triggerOptions.triggerKind !== 1 : f.selectionMode === "whenQuickSuggestion" && (g = h.triggerOptions.triggerKind === 1 && !h.triggerOptions.refilter);
        }
        this.widget.value.showSuggestions(h.completionModel, p, h.isFrozen, h.triggerOptions.auto, g);
      })), this._toDispose.add(this.model.onDidCancel(h => {
        this._lineSuffix.clear(), h.retrigger || this.widget.value.hideWidget();
      })), this._toDispose.add(this.editor.onDidBlurEditorWidget(() => {
        yIb || (this.model.cancel(), this.model.clear());
      }));
      const l = Um.AcceptSuggestionsOnEnter.bindTo(i),
        u = () => {
          const h = this.editor.getOption(1);
          l.set(h === "on" || h === "smart");
        };
      this._toDispose.add(this.editor.onDidChangeConfiguration(() => u())), u();
    }
    static get(e) {
      return e.getContribution(pP.ID);
    }
    dispose() {
      this._alternatives.dispose(), this._toDispose.dispose(), this.widget.dispose(), this.model.dispose(), this._lineSuffix.dispose(), this._onWillInsertSuggestItem.dispose();
    }
    _insertSuggestion(e, t) {
      if (!e || !e.item) {
        this._alternatives.value.reset(), this.model.cancel(), this.model.clear();
        return;
      }
      if (!this.editor.hasModel()) return;
      const n = Ew.get(this.editor);
      if (!n) return;
      this._onWillInsertSuggestItem.fire({
        item: e.item
      });
      const i = this.editor.getModel(),
        r = i.getAlternativeVersionId(),
        {
          item: s
        } = e,
        o = [],
        a = new So();
      t & 1 || this.editor.pushUndoStop();
      const c = this.getOverwriteInfo(s, !!(t & 8));
      this._memoryService.memorize(i, this.editor.getPosition(), s);
      const l = s.isResolved;
      let u = -1,
        h = -1;
      if (Array.isArray(s.completion.additionalTextEdits)) {
        this.model.cancel();
        const g = BMe.capture(this.editor);
        this.editor.executeEdits("suggestController.additionalTextEdits.sync", s.completion.additionalTextEdits.map(f => {
          let v = _t.lift(f.range);
          if (v.startLineNumber === s.position.lineNumber && v.startColumn > s.position.column) {
            const b = this.editor.getPosition().column - s.position.column,
              y = b,
              w = _t.spansMultipleLines(v) ? 0 : b;
            v = new _t(v.startLineNumber, v.startColumn + y, v.endLineNumber, v.endColumn + w);
          }
          return Iv.replaceMove(v, f.text);
        })), g.restoreRelativeVerticalPositionOfCursor(this.editor);
      } else if (!l) {
        const g = new Dk();
        let f;
        const v = i.onDidChangeContent(E => {
            if (E.isFlush) {
              a.cancel(), v.dispose();
              return;
            }
            for (const x of E.changes) {
              const A = _t.getEndPosition(x.range);
              (!f || Yn.isBefore(A, f)) && (f = A);
            }
          }),
          b = t;
        t |= 2;
        let y = !1;
        const w = this.editor.onWillType(() => {
          w.dispose(), y = !0, b & 2 || this.editor.pushUndoStop();
        });
        o.push(s.resolve(a.token).then(() => {
          if (!s.completion.additionalTextEdits || a.token.isCancellationRequested) return;
          if (f && s.completion.additionalTextEdits.some(x => Yn.isBefore(f, _t.getStartPosition(x.range)))) return !1;
          y && this.editor.pushUndoStop();
          const E = BMe.capture(this.editor);
          return this.editor.executeEdits("suggestController.additionalTextEdits.async", s.completion.additionalTextEdits.map(x => Iv.replaceMove(_t.lift(x.range), x.text))), E.restoreRelativeVerticalPositionOfCursor(this.editor), (y || !(b & 2)) && this.editor.pushUndoStop(), !0;
        }).then(E => {
          this._logService.trace("[suggest] async resolving of edits DONE (ms, applied?)", g.elapsed(), E), h = E === !0 ? 1 : E === !1 ? 0 : -2;
        }).finally(() => {
          v.dispose(), w.dispose();
        }));
      }
      let {
        insertText: p
      } = s.completion;
      if (s.completion.insertTextRules & 4 || (p = Lae.escape(p)), this.model.cancel(), n.insert(p, {
        overwriteBefore: c.overwriteBefore,
        overwriteAfter: c.overwriteAfter,
        undoStopBefore: !1,
        undoStopAfter: !1,
        adjustWhitespace: !(s.completion.insertTextRules & 1),
        clipboardText: e.model.clipboardText,
        overtypingCapturer: this._overtypingCapturer.value
      }), t & 2 || this.editor.pushUndoStop(), s.completion.command) if (s.completion.command.id === izo.id) this.model.trigger({
        auto: !0,
        retrigger: !0
      });else {
        this._onFireCommand.fire(s.completion.command);
        const g = new Dk();
        o.push(this._commandService.executeCommand(s.completion.command.id, ...(s.completion.command.arguments ? [...s.completion.command.arguments] : [])).catch(f => {
          s.completion.extensionId ? s1(f) : Vr(f);
        }).finally(() => {
          u = g.elapsed();
        }));
      }
      t & 4 && this._alternatives.value.set(e, g => {
        for (a.cancel(); i.canUndo();) {
          r !== i.getAlternativeVersionId() && i.undo(), this._insertSuggestion(g, 3 | (t & 8 ? 8 : 0));
          break;
        }
      }), this._alertCompletionItem(s), Promise.all(o).finally(() => {
        this.model.clear(), a.dispose();
      });
    }
    getOverwriteInfo(e, t) {
      Pm(this.editor.hasModel());
      let n = this.editor.getOption(123).insertMode === "replace";
      t && (n = !n);
      const i = e.position.column - e.editStart.column,
        r = (n ? e.editReplaceEnd.column : e.editInsertEnd.column) - e.position.column,
        s = this.editor.getPosition().column - e.position.column,
        o = this._lineSuffix.value ? this._lineSuffix.value.delta(this.editor.getPosition()) : 0;
      return {
        overwriteBefore: i + s,
        overwriteAfter: r + o
      };
    }
    _alertCompletionItem(e) {
      if (iy(e.completion.additionalTextEdits)) {
        const t = k(1597, null, e.textLabel, e.completion.additionalTextEdits.length);
        Gy(t);
      }
    }
    triggerSuggest(e, t, n) {
      this.editor.hasModel() && (this.model.trigger({
        auto: t ?? !1,
        completionOptions: {
          providerFilter: e,
          kindFilter: n ? new Set() : void 0
        }
      }), this.editor.revealPosition(this.editor.getPosition(), 0), this.editor.focus());
    }
    triggerSuggestAndAcceptBest(e) {
      if (!this.editor.hasModel()) return;
      const t = this.editor.getPosition(),
        n = () => {
          t.equals(this.editor.getPosition()) && this._commandService.executeCommand(e.fallback);
        },
        i = r => {
          if (r.completion.insertTextRules & 4 || r.completion.additionalTextEdits) return !0;
          const s = this.editor.getPosition(),
            o = r.editStart.column,
            a = s.column;
          return a - o !== r.completion.insertText.length ? !0 : this.editor.getModel().getValueInRange({
            startLineNumber: s.lineNumber,
            startColumn: o,
            endLineNumber: s.lineNumber,
            endColumn: a
          }) !== r.completion.insertText;
        };
      It.once(this.model.onDidTrigger)(r => {
        const s = [];
        It.any(this.model.onDidTrigger, this.model.onDidCancel)(() => {
          Oo(s), n();
        }, void 0, s), this.model.onDidSuggest(({
          completionModel: o
        }) => {
          if (Oo(s), o.items.length === 0) {
            n();
            return;
          }
          const a = this._memoryService.select(this.editor.getModel(), this.editor.getPosition(), o.items),
            c = o.items[a];
          if (!i(c)) {
            n();
            return;
          }
          this.editor.pushUndoStop(), this._insertSuggestion({
            index: a,
            item: c,
            model: o
          }, 7);
        }, void 0, s);
      }), this.model.trigger({
        auto: !1,
        shy: !0
      }), this.editor.revealPosition(t, 0), this.editor.focus();
    }
    acceptSelectedSuggestion(e, t) {
      const n = this.widget.value.getFocusedItem();
      let i = 0;
      e && (i |= 4), t && (i |= 8), this._insertSuggestion(n, i);
    }
    acceptNextSuggestion() {
      this._alternatives.value.next();
    }
    acceptPrevSuggestion() {
      this._alternatives.value.prev();
    }
    cancelSuggestWidget() {
      this.model.cancel(), this.model.clear(), this.widget.value.hideWidget();
    }
    focusSuggestion() {
      this.widget.value.focusSelected();
    }
    selectNextSuggestion() {
      this.widget.value.selectNext();
    }
    selectNextPageSuggestion() {
      this.widget.value.selectNextPage();
    }
    selectLastSuggestion() {
      this.widget.value.selectLast();
    }
    selectPrevSuggestion() {
      this.widget.value.selectPrevious();
    }
    selectPrevPageSuggestion() {
      this.widget.value.selectPreviousPage();
    }
    selectFirstSuggestion() {
      this.widget.value.selectFirst();
    }
    toggleSuggestionDetails() {
      this.widget.value.toggleDetails();
    }
    toggleExplainMode() {
      this.widget.value.toggleExplainMode();
    }
    toggleSuggestionFocus() {
      this.widget.value.toggleDetailsFocus();
    }
    resetWidgetSize() {
      this.widget.value.resetPersistedSize();
    }
    forceRenderingAbove() {
      this.widget.value.forceRenderingAbove();
    }
    stopForceRenderingAbove() {
      this.widget.isInitialized && this.widget.value.stopForceRenderingAbove();
    }
    registerSelector(e) {
      return this._selectors.register(e);
    }
  };
pP.ID = "editor.contrib.suggestController", pP = re([C(1, Vgr), C(2, Wn), C(3, Tn), C(4, wt), C(5, Gn), C(6, Co), C(7, jh)], pP);
var kIb = class {
    constructor(e) {
      this.prioritySelector = e, this._items = new Array();
    }
    register(e) {
      if (this._items.indexOf(e) !== -1) throw new Error("Value is already registered");
      return this._items.push(e), this._items.sort((t, n) => this.prioritySelector(n) - this.prioritySelector(t)), {
        dispose: () => {
          const t = this._items.indexOf(e);
          t >= 0 && this._items.splice(t, 1);
        }
      };
    }
    get itemsOrderedByPriorityDesc() {
      return this._items;
    }
  },
  GDp = class XZm extends Ka {
    constructor() {
      super({
        id: XZm.id,
        label: De(1605, "Trigger Suggest"),
        precondition: he.and(mn.writable, mn.hasCompletionItemProvider, Um.Visible.toNegated()),
        kbOpts: {
          kbExpr: nzo,
          primary: Me.CtrlCmd | ve.Space,
          secondary: [Me.CtrlCmd | ve.KeyI],
          mac: {
            primary: Me.WinCtrl | ve.Space,
            secondary: [Me.Alt | ve.Escape, Me.CtrlCmd | ve.KeyI]
          },
          weight: 100
        }
      });
    }
    run(t, n, i) {
      const r = pP.get(n);
      if (!r) return;
      let s;
      i && typeof i == "object" && i.auto === !0 && (s = !0), r.triggerSuggest(void 0, s, void 0);
    }
  };
GDp.id = "editor.action.triggerSuggest";
var izo = GDp;
vp(pP.ID, pP, 2), vo(izo);
var Nae = 190,
  Oz = h2.bindToContribution(pP.get);
Hc(new Oz({
  id: "acceptSelectedSuggestion",
  precondition: he.and(Um.Visible, Um.HasFocusedSuggestion),
  handler(e) {
    e.acceptSelectedSuggestion(!0, !1);
  },
  kbOpts: [{
    primary: ve.Tab,
    kbExpr: he.and(Um.Visible, mn.textInputFocus),
    weight: Nae
  }, {
    primary: ve.Enter,
    kbExpr: he.and(Um.Visible, mn.textInputFocus, Um.AcceptSuggestionsOnEnter, Um.MakesTextEdit),
    weight: Nae
  }],
  menuOpts: [{
    menuId: zst,
    title: k(1598, null),
    group: "left",
    order: 1,
    when: Um.HasInsertAndReplaceRange.toNegated()
  }, {
    menuId: zst,
    title: k(1599, null),
    group: "left",
    order: 1,
    when: he.and(Um.HasInsertAndReplaceRange, Um.InsertMode.isEqualTo("insert"))
  }, {
    menuId: zst,
    title: k(1600, null),
    group: "left",
    order: 1,
    when: he.and(Um.HasInsertAndReplaceRange, Um.InsertMode.isEqualTo("replace"))
  }]
})), Hc(new Oz({
  id: "acceptAlternativeSelectedSuggestion",
  precondition: he.and(Um.Visible, mn.textInputFocus, Um.HasFocusedSuggestion),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: Me.Shift | ve.Enter,
    secondary: [Me.Shift | ve.Tab]
  },
  handler(e) {
    e.acceptSelectedSuggestion(!1, !0);
  },
  menuOpts: [{
    menuId: zst,
    group: "left",
    order: 2,
    when: he.and(Um.HasInsertAndReplaceRange, Um.InsertMode.isEqualTo("insert")),
    title: k(1601, null)
  }, {
    menuId: zst,
    group: "left",
    order: 2,
    when: he.and(Um.HasInsertAndReplaceRange, Um.InsertMode.isEqualTo("replace")),
    title: k(1602, null)
  }]
})), xi.registerCommandAlias("acceptSelectedSuggestionOnEnter", "acceptSelectedSuggestion"), Hc(new Oz({
  id: "hideSuggestWidget",
  precondition: Um.Visible,
  handler: e => e.cancelSuggestWidget(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: ve.Escape,
    secondary: [Me.Shift | ve.Escape]
  }
})), Hc(new Oz({
  id: "selectNextSuggestion",
  precondition: he.and(Um.Visible, he.or(Um.MultipleSuggestions, Um.HasFocusedSuggestion.negate())),
  handler: e => e.selectNextSuggestion(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: ve.DownArrow,
    secondary: [Me.CtrlCmd | ve.DownArrow],
    mac: {
      primary: ve.DownArrow,
      secondary: [Me.CtrlCmd | ve.DownArrow, Me.WinCtrl | ve.KeyN]
    }
  }
})), Hc(new Oz({
  id: "selectNextPageSuggestion",
  precondition: he.and(Um.Visible, he.or(Um.MultipleSuggestions, Um.HasFocusedSuggestion.negate())),
  handler: e => e.selectNextPageSuggestion(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: ve.PageDown,
    secondary: [Me.CtrlCmd | ve.PageDown]
  }
})), Hc(new Oz({
  id: "selectLastSuggestion",
  precondition: he.and(Um.Visible, he.or(Um.MultipleSuggestions, Um.HasFocusedSuggestion.negate())),
  handler: e => e.selectLastSuggestion()
})), Hc(new Oz({
  id: "selectPrevSuggestion",
  precondition: he.and(Um.Visible, he.or(Um.MultipleSuggestions, Um.HasFocusedSuggestion.negate())),
  handler: e => e.selectPrevSuggestion(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: ve.UpArrow,
    secondary: [Me.CtrlCmd | ve.UpArrow],
    mac: {
      primary: ve.UpArrow,
      secondary: [Me.CtrlCmd | ve.UpArrow, Me.WinCtrl | ve.KeyP]
    }
  }
})), Hc(new Oz({
  id: "selectPrevPageSuggestion",
  precondition: he.and(Um.Visible, he.or(Um.MultipleSuggestions, Um.HasFocusedSuggestion.negate())),
  handler: e => e.selectPrevPageSuggestion(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: ve.PageUp,
    secondary: [Me.CtrlCmd | ve.PageUp]
  }
})), Hc(new Oz({
  id: "selectFirstSuggestion",
  precondition: he.and(Um.Visible, he.or(Um.MultipleSuggestions, Um.HasFocusedSuggestion.negate())),
  handler: e => e.selectFirstSuggestion()
})), Hc(new Oz({
  id: "focusSuggestion",
  precondition: he.and(Um.Visible, Um.HasFocusedSuggestion.negate()),
  handler: e => e.focusSuggestion(),
  kbOpts: {
    weight: Nae,
    kbExpr: nzo,
    primary: Me.CtrlCmd | ve.Space,
    secondary: [Me.CtrlCmd | ve.KeyI],
    mac: {
      primary: Me.WinCtrl | ve.Space,
      secondary: [Me.CtrlCmd | ve.KeyI]
    }
  }
})), Hc(new Oz({
  id: "focusAndAcceptSuggestion",
  precondition: he.and(Um.Visible, Um.HasFocusedSuggestion.negate()),
  handler: e => {
    e.focusSuggestion(), e.acceptSelectedSuggestion(!0, !1);
  }
})), Hc(new Oz({
  id: "toggleSuggestionDetails",
  precondition: he.and(Um.Visible, Um.HasFocusedSuggestion),
  handler: e => e.toggleSuggestionDetails(),
  kbOpts: {
    weight: Nae,
    kbExpr: nzo,
    primary: Me.CtrlCmd | ve.Space,
    secondary: [Me.CtrlCmd | ve.KeyI],
    mac: {
      primary: Me.WinCtrl | ve.Space,
      secondary: [Me.CtrlCmd | ve.KeyI]
    }
  },
  menuOpts: [{
    menuId: zst,
    group: "right",
    order: 1,
    when: he.and(Um.DetailsVisible, Um.CanResolve),
    title: k(1603, null)
  }, {
    menuId: zst,
    group: "right",
    order: 1,
    when: he.and(Um.DetailsVisible.toNegated(), Um.CanResolve),
    title: k(1604, null)
  }]
})), Hc(new Oz({
  id: "toggleExplainMode",
  precondition: Um.Visible,
  handler: e => e.toggleExplainMode(),
  kbOpts: {
    weight: 100,
    primary: Me.CtrlCmd | ve.Slash
  }
})), Hc(new Oz({
  id: "toggleSuggestionFocus",
  precondition: Um.Visible,
  handler: e => e.toggleSuggestionFocus(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: Me.CtrlCmd | Me.Alt | ve.Space,
    mac: {
      primary: Me.WinCtrl | Me.Alt | ve.Space
    }
  }
})), Hc(new Oz({
  id: "insertBestCompletion",
  precondition: he.and(mn.textInputFocus, he.equals("config.editor.tabCompletion", "on"), IQt.AtEnd, Um.Visible.toNegated(), K2e.OtherSuggestions.toNegated(), Ew.InSnippetMode.toNegated()),
  handler: (e, t) => {
    e.triggerSuggestAndAcceptBest(up(t) ? {
      fallback: "tab",
      ...t
    } : {
      fallback: "tab"
    });
  },
  kbOpts: {
    weight: Nae,
    primary: ve.Tab
  }
})), Hc(new Oz({
  id: "insertNextSuggestion",
  precondition: he.and(mn.textInputFocus, he.equals("config.editor.tabCompletion", "on"), K2e.OtherSuggestions, Um.Visible.toNegated(), Ew.InSnippetMode.toNegated()),
  handler: e => e.acceptNextSuggestion(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: ve.Tab
  }
})), Hc(new Oz({
  id: "insertPrevSuggestion",
  precondition: he.and(mn.textInputFocus, he.equals("config.editor.tabCompletion", "on"), K2e.OtherSuggestions, Um.Visible.toNegated(), Ew.InSnippetMode.toNegated()),
  handler: e => e.acceptPrevSuggestion(),
  kbOpts: {
    weight: Nae,
    kbExpr: mn.textInputFocus,
    primary: Me.Shift | ve.Tab
  }
})), vo(class extends Ka {
  constructor() {
    super({
      id: "editor.action.resetSuggestSize",
      label: De(1606, "Reset Suggest Widget Size"),
      precondition: void 0
    });
  }
  run(e, t) {
    pP.get(t)?.resetWidgetSize();
  }
}), Ya();
var wIb = class extends Ee {
    constructor(e, t, n) {
      super(), this.editor = e, this.suggestControllerPreselector = t, this.onWillAccept = n, this.isSuggestWidgetVisible = !1, this.isShiftKeyPressed = !1, this._isActive = !1, this._currentSuggestItemInfo = void 0, this._onDidSelectedItemChange = this._register(new be()), this.onDidSelectedItemChange = this._onDidSelectedItemChange.event, this._register(e.onKeyDown(r => {
        r.shiftKey && !this.isShiftKeyPressed && (this.isShiftKeyPressed = !0, this.update(this._isActive));
      })), this._register(e.onKeyUp(r => {
        r.shiftKey && this.isShiftKeyPressed && (this.isShiftKeyPressed = !1, this.update(this._isActive));
      }));
      const i = pP.get(this.editor);
      if (i) {
        this._register(i.registerSelector({
          priority: 100,
          select: (o, a, c) => {
            const l = this.editor.getModel();
            if (!l) return -1;
            const u = this.suggestControllerPreselector(),
              h = u ? VHe(u, l) : void 0;
            if (!h) return -1;
            const p = Yn.lift(a),
              g = c.map((v, b) => {
                const y = rzo.fromSuggestion(i, l, p, v, this.isShiftKeyPressed),
                  w = VHe(y.toSingleTextEdit(), l),
                  E = EDp(h, w);
                return {
                  index: b,
                  valid: E,
                  prefixLength: w.text.length,
                  suggestItem: v
                };
              }).filter(v => v && v.valid && v.prefixLength > 0),
              f = Hes(g, OP(v => v.prefixLength, b5));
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
        this._register(It.once(i.model.onDidTrigger)(o => {
          s();
        })), this._register(i.onWillInsertSuggestItem(o => {
          const a = this.editor.getPosition(),
            c = this.editor.getModel();
          if (!a || !c) return;
          const l = rzo.fromSuggestion(i, c, a, o.item, this.isShiftKeyPressed);
          this.onWillAccept(l);
        }));
      }
      this.update(this._isActive);
    }
    get selectedItem() {
      return this._currentSuggestItemInfo;
    }
    update(e) {
      const t = this.getSuggestItemInfo();
      (this._isActive !== e || !CIb(this._currentSuggestItemInfo, t)) && (this._isActive = e, this._currentSuggestItemInfo = t, this._onDidSelectedItemChange.fire());
    }
    getSuggestItemInfo() {
      const e = pP.get(this.editor);
      if (!e || !this.isSuggestWidgetVisible) return;
      const t = e.widget.value.getFocusedItem(),
        n = this.editor.getPosition(),
        i = this.editor.getModel();
      if (!(!t || !n || !i)) return rzo.fromSuggestion(e, i, n, t.item, this.isShiftKeyPressed);
    }
    stopForceRenderingAbove() {
      pP.get(this.editor)?.stopForceRenderingAbove();
    }
    forceRenderingAbove() {
      pP.get(this.editor)?.forceRenderingAbove();
    }
  },
  rzo = class ZZm {
    constructor(t, n, i, r) {
      this.range = t, this.insertText = n, this.completionItemKind = i, this.isSnippetText = r;
    }
    static fromSuggestion(t, n, i, r, s) {
      let {
          insertText: o
        } = r.completion,
        a = !1;
      if (r.completion.insertTextRules & 4) {
        const l = new Lae().parse(o);
        l.children.length < 100 && Vpe.adjustWhitespace(n, i, !0, l), o = l.toString(), a = !0;
      }
      const c = t.getOverwriteInfo(r, s);
      return new ZZm(_t.fromPositions(i.delta(0, -c.overwriteBefore), i.delta(0, Math.max(c.overwriteAfter, 0))), o, r.completion.kind, a);
    }
    equals(t) {
      return this.range.equalsRange(t.range) && this.insertText === t.insertText && this.completionItemKind === t.completionItemKind && this.isSnippetText === t.isSnippetText;
    }
    toSelectedSuggestionInfo() {
      return new Pzc(this.range, this.insertText, this.completionItemKind, this.isSnippetText);
    }
    toSingleTextEdit() {
      return new FE(this.range, this.insertText);
    }
  };
function CIb(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.equals(t);
}
var TIb = class extends Ee {
  constructor(e, t, n) {
    super(), this._editorObs = e, this._handleSuggestAccepted = t, this._suggestControllerPreselector = n, this._suggestWidgetAdaptor = this._register(new wIb(this._editorObs.editor, () => (this._editorObs.forceUpdate(), this._suggestControllerPreselector()), i => this._editorObs.forceUpdate(r => {
      this._handleSuggestAccepted(i);
    }))), this.selectedItem = Yp(this, i => this._suggestWidgetAdaptor.onDidSelectedItemChange(() => {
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
RLn(), I(), Jt(), we(), Ya(), nt(), iG(), U1i(), RLn(), VHi(), I(), a6e(), we(), Ya(), nt(), iG(), bA(), rr(), tG(), tkn(), I(), I(), br(), qC(), Ls(), bA(), iwt(), ya(), rr(), tG();
var szo = class Jan {
  constructor(t) {
    this.edits = t, Uvn(YRe(t, (n, i) => n.lineRange.endLineNumberExclusive <= i.lineRange.startLineNumber));
  }
  static deserialize(t) {
    return new Jan(t.map(n => qgr.deserialize(n)));
  }
  static fromEdit(t, n) {
    const i = wee.fromOffsetEdit(t, n);
    return Jan.fromTextEdit(i, n);
  }
  static fromTextEdit(t, n) {
    const i = t.edits,
      r = [],
      s = [];
    for (let o = 0; o < i.length; o++) {
      const a = i[o],
        c = o + 1 < i.length ? i[o + 1] : void 0;
      if (s.push(a), c && c.range.startLineNumber === a.range.endLineNumber) continue;
      const l = FE.joinEdits(s, n);
      s.length = 0;
      const u = qgr.fromSingleTextEdit(l, n);
      r.push(u);
    }
    return new Jan(r);
  }
  static createFromUnsorted(t) {
    const n = t.slice();
    return n.sort(OP(i => i.lineRange.startLineNumber, b5)), new Jan(n);
  }
  toEdit(t) {
    const n = [];
    for (const i of this.edits) {
      const r = i.toSingleEdit(t);
      n.push(r);
    }
    return new c8e(n);
  }
  toString() {
    return this.edits.map(t => t.toString()).join(",");
  }
  serialize() {
    return this.edits.map(t => t.serialize());
  }
  getNewLineRanges() {
    const t = [];
    let n = 0;
    for (const i of this.edits) t.push(Zl.ofLength(i.lineRange.startLineNumber + n, i.newLines.length)), n += i.newLines.length - i.lineRange.length;
    return t;
  }
  mapLineNumber(t) {
    let n = 0;
    for (const i of this.edits) {
      if (i.lineRange.endLineNumberExclusive > t) break;
      n += i.newLines.length - i.lineRange.length;
    }
    return t + n;
  }
  mapLineRange(t) {
    return new Zl(this.mapLineNumber(t.startLineNumber), this.mapLineNumber(t.endLineNumberExclusive));
  }
  rebase(t) {
    return new Jan(this.edits.map(n => new qgr(t.mapLineRange(n.lineRange), n.newLines)));
  }
  humanReadablePatch(t) {
    const n = [];
    function i(a, c, l, u) {
      const h = l === "unmodified" ? " " : l === "deleted" ? "-" : "+";
      u === void 0 && (u = "[[[[[ WARNING: LINE DOES NOT EXIST ]]]]]");
      const p = a === -1 ? "   " : a.toString().padStart(3, " "),
        g = c === -1 ? "   " : c.toString().padStart(3, " ");
      n.push(`${h} ${p} ${g} ${u}`);
    }
    function r() {
      n.push("---");
    }
    let s = 0,
      o = !0;
    for (const a of qbi(this.edits, (c, l) => c.lineRange.distanceToRange(l.lineRange) <= 5)) {
      o ? o = !1 : r();
      let c = a[0].lineRange.startLineNumber - 2;
      for (const l of a) {
        for (let p = Math.max(1, c); p < l.lineRange.startLineNumber; p++) i(p, p + s, "unmodified", t[p - 1]);
        const u = l.lineRange,
          h = l.newLines;
        for (const p of u.mapToLineArray(g => g)) {
          const g = t[p - 1];
          i(p, -1, "deleted", g);
        }
        for (let p = 0; p < h.length; p++) {
          const g = h[p];
          i(-1, u.startLineNumber + s + p, "added", g);
        }
        c = u.endLineNumberExclusive, s += l.newLines.length - l.lineRange.length;
      }
      for (let l = c; l <= Math.min(c + 2, t.length); l++) i(l, l + s, "unmodified", t[l - 1]);
    }
    return n.join(`
`);
  }
  apply(t) {
    const n = [];
    let i = 0;
    for (const r of this.edits) {
      for (; i < r.lineRange.startLineNumber - 1;) n.push(t[i]), i++;
      for (const s of r.newLines) n.push(s);
      i = r.lineRange.endLineNumberExclusive - 1;
    }
    for (; i < t.length;) n.push(t[i]), i++;
    return n;
  }
  toSingleEdit() {}
};
szo.empty = new szo([]);
var jDp = szo,
  qgr = class UPr {
    constructor(t, n) {
      this.lineRange = t, this.newLines = n;
    }
    static deserialize(t) {
      return new UPr(Zl.ofLength(t[0], t[1] - t[0]), t[2]);
    }
    static fromSingleTextEdit(t, n) {
      const i = ry(t.text);
      let r = t.range.startLineNumber;
      const s = n.getValueOfRange(_t.fromPositions(new Yn(t.range.startLineNumber, 1), t.range.getStartPosition()));
      i[0] = s + i[0];
      let o = t.range.endLineNumber + 1;
      const a = n.getTransformer().getLineLength(t.range.endLineNumber) + 1,
        c = n.getValueOfRange(_t.fromPositions(t.range.getEndPosition(), new Yn(t.range.endLineNumber, a)));
      i[i.length - 1] = i[i.length - 1] + c;
      const l = t.range.startColumn === n.getTransformer().getLineLength(t.range.startLineNumber) + 1,
        u = t.range.endColumn === 1;
      return l && i[0].length === s.length && (r++, i.shift()), i.length > 0 && r < o && u && i[i.length - 1].length === c.length && (o--, i.pop()), new UPr(new Zl(r, o), i);
    }
    toSingleTextEdit(t) {
      if (this.newLines.length === 0) {
        const n = t.getTransformer().textLength;
        if (this.lineRange.endLineNumberExclusive === n.lineCount + 2) {
          let i;
          if (this.lineRange.startLineNumber > 1) {
            const s = this.lineRange.startLineNumber - 1,
              o = t.getTransformer().getLineLength(s) + 1;
            i = new Yn(s, o);
          } else i = new Yn(1, 1);
          const r = n.addToPosition(new Yn(1, 1));
          return new FE(_t.fromPositions(i, r), "");
        } else return new FE(new _t(this.lineRange.startLineNumber, 1, this.lineRange.endLineNumberExclusive, 1), "");
      } else if (this.lineRange.isEmpty) {
        let n, i, r;
        const s = this.lineRange.startLineNumber;
        return s === t.getTransformer().textLength.lineCount + 2 ? (n = s - 1, i = t.getTransformer().getLineLength(n) + 1, r = this.newLines.map(o => `
` + o).join("")) : (n = s, i = 1, r = this.newLines.map(o => o + `
`).join("")), new FE(_t.fromPositions(new Yn(n, i)), r);
      } else {
        const n = this.lineRange.endLineNumberExclusive - 1,
          i = t.getTransformer().getLineLength(n) + 1,
          r = new _t(this.lineRange.startLineNumber, 1, n, i),
          s = this.newLines.join(`
`);
        return new FE(r, s);
      }
    }
    toSingleEdit(t) {
      const n = this.toSingleTextEdit(t),
        i = t.getTransformer().getOffsetRange(n.range);
      return new TN(i, n.text);
    }
    toString() {
      return `${this.lineRange}->${JSON.stringify(this.newLines)}`;
    }
    serialize() {
      return [this.lineRange.startLineNumber, this.lineRange.endLineNumberExclusive, this.newLines];
    }
    removeCommonSuffixPrefixLines(t) {
      let n = this.lineRange.startLineNumber,
        i = this.lineRange.endLineNumberExclusive,
        r = 0;
      for (; n < i && r < this.newLines.length && this.newLines[r] === t.getLineAt(n);) n++, r++;
      let s = 0;
      for (; n < i && s + r < this.newLines.length && this.newLines[this.newLines.length - 1 - s] === t.getLineAt(i - 1);) i--, s++;
      return r === 0 && s === 0 ? this : new UPr(new Zl(n, i), this.newLines.slice(r, this.newLines.length - s));
    }
    toLineEdit() {
      return new jDp([this]);
    }
  },
  VDp = class {
    constructor(e, t, n, i, r) {
      this.originalText = e, this.edit = t, this.cursorPosition = n, this.commands = i, this.inlineCompletion = r, this.lineEdit = qgr.fromSingleTextEdit(this.edit.toSingle(this.originalText), this.originalText), this.originalLineRange = this.lineEdit.lineRange, this.modifiedLineRange = this.lineEdit.toLineEdit().getNewLineRanges()[0];
    }
    equals(e) {
      return this.originalText.getValue() === e.originalText.getValue() && this.edit.equals(e.edit) && this.cursorPosition.equals(e.cursorPosition) && this.commands === e.commands && this.inlineCompletion === e.inlineCompletion;
    }
  };
I(), Ya(), ut(), iG(), tG(), I();