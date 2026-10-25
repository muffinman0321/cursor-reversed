function f0i(t, e = "single", n = !1) {
  if (!t.hasModel()) return null;
  const i = t.getSelection();
  if (e === "single" && i.startLineNumber === i.endLineNumber || e === "multiple") {
    if (i.isEmpty()) {
      const r = t.getConfiguredWordAtPosition(i.getStartPosition());
      if (r && n === !1) return r.word;
    } else if (t.getModel().getValueLengthInRange(i) < RZp) return t.getModel().getValueInRange(i);
  }
  return null;
}
var RZp,
  DB,
  xEn,
  PZp,
  MZp,
  DZp,
  NZp,
  lUa,
  LZp,
  OZp,
  FZp,
  cUa,
  BZp,
  UZp,
  jZp,
  tPe,
  iqt = L({
    "findController.js"() {
      "use strict";

      E(), Xn(), Oa(), Ve(), Da(), Fd(), doe(), hf(), Jw(), hCt(), Ogk(), Y8a(), AZp(), Lt(), ss(), M_(), Vi(), wg(), nu(), Gs(), Gu(), er(), jl(), f1(), qt(), Ugk(), jgk(), RZp = 524288, DB = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this._editor = t, this._findWidgetVisible = sqe.bindTo(e), this._contextKeyService = e, this._storageService = n, this._clipboardService = i, this._notificationService = r, this._hoverService = s, this._updateHistoryDelayer = new OI(500), this._state = this._register(new K8a()), this.loadQueryState(), this._register(this._state.onFindReplaceStateChange(o => this._onStateChanged(o))), this._model = null, this._register(this._editor.onDidChangeModel(() => {
            const o = this._editor.getModel() && this._state.isRevealed;
            this.disposeModel(), this._state.change({
              searchScope: null,
              matchCase: this._storageService.getBoolean("editor.matchCase", 1, !1),
              wholeWord: this._storageService.getBoolean("editor.wholeWord", 1, !1),
              isRegex: this._storageService.getBoolean("editor.isRegex", 1, !1),
              preserveCase: this._storageService.getBoolean("editor.preserveCase", 1, !1)
            }, !1), o && this._start({
              forceRevealReplace: !1,
              seedSearchStringFromSelection: "none",
              seedSearchStringFromNonEmptySelection: !1,
              seedSearchStringFromGlobalClipboard: !1,
              shouldFocus: 0,
              shouldAnimate: !1,
              updateSearchScope: !1,
              loop: this._editor.getOption(43).loop
            });
          })), this._register(this._state.onFindReplaceStateChange(o => this._onDidChangeState.fire(o)));
        }
        get editor() {
          return this._editor;
        }
        static get(t) {
          return t.getContribution(DB.ID);
        }
        dispose() {
          this.disposeModel(), super.dispose();
        }
        disposeModel() {
          this._model && (this._model.dispose(), this._model = null);
        }
        _onStateChanged(t) {
          this.saveQueryState(t), t.isRevealed && (this._state.isRevealed ? this._findWidgetVisible.set(!0) : (this._findWidgetVisible.reset(), this.disposeModel())), t.searchString && this.setGlobalBufferTerm(this._state.searchString);
        }
        saveQueryState(t) {
          t.isRegex && this._storageService.store("editor.isRegex", this._state.actualIsRegex, 1, 1), t.wholeWord && this._storageService.store("editor.wholeWord", this._state.actualWholeWord, 1, 1), t.matchCase && this._storageService.store("editor.matchCase", this._state.actualMatchCase, 1, 1), t.preserveCase && this._storageService.store("editor.preserveCase", this._state.actualPreserveCase, 1, 1);
        }
        loadQueryState() {
          this._state.change({
            matchCase: this._storageService.getBoolean("editor.matchCase", 1, this._state.matchCase),
            wholeWord: this._storageService.getBoolean("editor.wholeWord", 1, this._state.wholeWord),
            isRegex: this._storageService.getBoolean("editor.isRegex", 1, this._state.isRegex),
            preserveCase: this._storageService.getBoolean("editor.preserveCase", 1, this._state.preserveCase)
          }, !1);
        }
        isFindInputFocused() {
          return !!nqt.getValue(this._contextKeyService);
        }
        getState() {
          return this._state;
        }
        closeFindWidget() {
          this._state.change({
            isRevealed: !1,
            searchScope: null
          }, !1), this._editor.focus();
        }
        toggleCaseSensitive() {
          this._state.change({
            matchCase: !this._state.matchCase
          }, !1), this._state.isRevealed || this.highlightFindOptions();
        }
        toggleWholeWords() {
          this._state.change({
            wholeWord: !this._state.wholeWord
          }, !1), this._state.isRevealed || this.highlightFindOptions();
        }
        toggleRegex() {
          this._state.change({
            isRegex: !this._state.isRegex
          }, !1), this._state.isRevealed || this.highlightFindOptions();
        }
        togglePreserveCase() {
          this._state.change({
            preserveCase: !this._state.preserveCase
          }, !1), this._state.isRevealed || this.highlightFindOptions();
        }
        toggleSearchScope() {
          if (this._state.searchScope) this._state.change({
            searchScope: null
          }, !0);else if (this._editor.hasModel()) {
            let t = this._editor.getSelections();
            t = t.map(e => (e.endColumn === 1 && e.endLineNumber > e.startLineNumber && (e = e.setEndPosition(e.endLineNumber - 1, this._editor.getModel().getLineMaxColumn(e.endLineNumber - 1))), e.isEmpty() ? null : e)).filter(e => !!e), t.length && this._state.change({
              searchScope: t
            }, !0);
          }
        }
        setSearchString(t) {
          this._state.isRegex && (t = NI(t)), this._state.change({
            searchString: t
          }, !1);
        }
        highlightFindOptions(t = !1) {}
        async _start(t, e) {
          if (this.disposeModel(), !this._editor.hasModel()) return;
          const n = {
            ...e,
            isRevealed: !0
          };
          if (t.seedSearchStringFromSelection === "single") {
            const i = f0i(this._editor, t.seedSearchStringFromSelection, t.seedSearchStringFromNonEmptySelection);
            i && (this._state.isRegex ? n.searchString = NI(i) : n.searchString = i);
          } else if (t.seedSearchStringFromSelection === "multiple" && !t.updateSearchScope) {
            const i = f0i(this._editor, t.seedSearchStringFromSelection);
            i && (n.searchString = i);
          }
          if (!n.searchString && t.seedSearchStringFromGlobalClipboard) {
            const i = await this.getGlobalBufferTerm();
            if (!this._editor.hasModel()) return;
            i && (n.searchString = i);
          }
          if (t.forceRevealReplace || n.isReplaceRevealed ? n.isReplaceRevealed = !0 : this._findWidgetVisible.get() || (n.isReplaceRevealed = !1), t.updateSearchScope) {
            const i = this._editor.getSelections();
            i.some(r => !r.isEmpty()) && (n.searchScope = i);
          }
          n.loop = t.loop, this._state.change(n, !1), this._model || (this._model = new nZp(this._editor, this._state));
        }
        start(t, e) {
          return this._start(t, e);
        }
        moveToNextMatch() {
          return this._model ? (this._model.moveToNextMatch(), !0) : !1;
        }
        moveToPrevMatch() {
          return this._model ? (this._model.moveToPrevMatch(), !0) : !1;
        }
        goToMatch(t) {
          return this._model ? (this._model.moveToMatch(t), !0) : !1;
        }
        replace() {
          return this._model ? (this._model.replace(), !0) : !1;
        }
        replaceAll() {
          return this._model ? this._editor.getModel()?.isTooLargeForHeapOperation() ? (this._notificationService.warn(D(1076, null)), !1) : (this._model.replaceAll(), !0) : !1;
        }
        selectAllMatches() {
          return this._model ? (this._model.selectAllMatches(), this._editor.focus(), !0) : !1;
        }
        async getGlobalBufferTerm() {
          return this._editor.getOption(43).globalFindClipboard && this._editor.hasModel() && !this._editor.getModel().isTooLargeForSyncing() ? this._clipboardService.readFindText() : "";
        }
        setGlobalBufferTerm(t) {
          this._editor.getOption(43).globalFindClipboard && this._editor.hasModel() && !this._editor.getModel().isTooLargeForSyncing() && this._clipboardService.writeFindText(t);
        }
      }, DB.ID = "editor.contrib.findController", DB = Ae([F(1, Dr), F(2, yi), F(3, Wf), F(4, $r), F(5, iv)], DB), xEn = class extends DB {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(t, n, o, a, s, l), this._contextViewService = e, this._keybindingService = i, this._themeService = r, this._onWidgetHeightChanged = this._register(new Ze()), this.onWidgetHeightChanged = this._onWidgetHeightChanged.event, this._widget = null, this._findOptionsWidget = null, this._findWidgetSearchHistory = J2e.getOrCreate(o), this._replaceWidgetHistory = ePe.getOrCreate(o);
        }
        async _start(t, e) {
          this._widget || this._createFindWidget();
          const n = this._editor.getSelection();
          let i = !1;
          switch (this._editor.getOption(43).autoFindInSelection) {
            case "always":
              i = !0;
              break;
            case "never":
              i = !1;
              break;
            case "multiline":
              {
                i = !!n && n.startLineNumber !== n.endLineNumber;
                break;
              }
            default:
              break;
          }
          t.updateSearchScope = t.updateSearchScope || i, await super._start(t, e), this._widget && (t.shouldFocus === 2 ? this._widget.focusReplaceInput() : t.shouldFocus === 1 && this._widget.focusFindInput());
        }
        focusFindInputWithoutSelecting() {
          this._widget?.focusFindInputWithoutSelecting();
        }
        isActive() {
          return this._widget?.isActive() ?? !1;
        }
        highlightFindOptions(t = !1) {
          this._widget || this._createFindWidget(), this._state.isRevealed && !t ? this._widget.highlightFindOptions() : this._findOptionsWidget.highlightFindOptions();
        }
        _createFindWidget() {
          this._widget = this._register(new xZp(this._editor, this, this._state, this._contextViewService, this._keybindingService, this._contextKeyService, this._themeService, this._storageService, this._notificationService, this._hoverService, this._findWidgetSearchHistory, this._replaceWidgetHistory)), this._register(this._widget.onDidChangeHeight(t => this._onWidgetHeightChanged.fire(t))), this._findOptionsWidget = this._register(new iZp(this._editor, this._state, this._keybindingService));
        }
        saveViewState() {
          return this._widget?.getViewState();
        }
        restoreViewState(t) {
          this._widget?.setViewState(t);
        }
      }, xEn = Ae([F(1, XN), F(2, Dr), F(3, Nl), F(4, Ul), F(5, $r), F(6, yi), F(7, Wf), F(8, iv)], xEn), PZp = sQd(new sKo({
        id: NC.StartFindAction,
        label: xt(1083, "Find"),
        precondition: ft.or(ui.focus, ft.has("editorIsOpen"), ft.has("activeEditorIsReviewChanges")),
        kbOpts: {
          kbExpr: ft.or(ui.focus, ft.has("activeEditorIsReviewChanges")),
          primary: dt.CtrlCmd | Xe.KeyF,
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarEditMenu,
          group: "3_find",
          title: D(1077, null),
          order: 1
        }
      })), PZp.addImplementation(0, (t, e, n) => {
        const i = DB.get(e);
        return i ? i.start({
          forceRevealReplace: !1,
          seedSearchStringFromSelection: e.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
          seedSearchStringFromNonEmptySelection: e.getOption(43).seedSearchStringFromSelection === "selection",
          seedSearchStringFromGlobalClipboard: e.getOption(43).globalFindClipboard,
          shouldFocus: 1,
          shouldAnimate: !0,
          updateSearchScope: !1,
          loop: e.getOption(43).loop
        }) : !1;
      }), MZp = {
        description: "Open a new In-Editor Find Widget.",
        args: [{
          name: "Open a new In-Editor Find Widget args",
          schema: {
            properties: {
              searchString: {
                type: "string"
              },
              replaceString: {
                type: "string"
              },
              isRegex: {
                type: "boolean"
              },
              matchWholeWord: {
                type: "boolean"
              },
              isCaseSensitive: {
                type: "boolean"
              },
              preserveCase: {
                type: "boolean"
              },
              findInSelection: {
                type: "boolean"
              }
            }
          }
        }]
      }, DZp = class extends xu {
        constructor() {
          super({
            id: NC.StartFindWithArgs,
            label: xt(1084, "Find with Arguments"),
            precondition: void 0,
            kbOpts: {
              kbExpr: null,
              primary: 0,
              weight: 100
            },
            metadata: MZp
          });
        }
        async run(t, e, n) {
          const i = DB.get(e);
          if (i) {
            const r = n ? {
              searchString: n.searchString,
              replaceString: n.replaceString,
              isReplaceRevealed: n.replaceString !== void 0,
              isRegex: n.isRegex,
              wholeWord: n.matchWholeWord,
              matchCase: n.isCaseSensitive,
              preserveCase: n.preserveCase
            } : {};
            await i.start({
              forceRevealReplace: !1,
              seedSearchStringFromSelection: i.getState().searchString.length === 0 && e.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
              seedSearchStringFromNonEmptySelection: e.getOption(43).seedSearchStringFromSelection === "selection",
              seedSearchStringFromGlobalClipboard: !0,
              shouldFocus: 1,
              shouldAnimate: !0,
              updateSearchScope: n?.findInSelection || !1,
              loop: e.getOption(43).loop
            }, r), i.setGlobalBufferTerm(i.getState().searchString);
          }
        }
      }, NZp = class extends xu {
        constructor() {
          super({
            id: NC.StartFindWithSelection,
            label: xt(1085, "Find with Selection"),
            precondition: void 0,
            kbOpts: {
              kbExpr: null,
              primary: 0,
              mac: {
                primary: dt.CtrlCmd | Xe.KeyE
              },
              weight: 100
            }
          });
        }
        async run(t, e) {
          const n = DB.get(e);
          n && (await n.start({
            forceRevealReplace: !1,
            seedSearchStringFromSelection: "multiple",
            seedSearchStringFromNonEmptySelection: !1,
            seedSearchStringFromGlobalClipboard: !1,
            shouldFocus: 0,
            shouldAnimate: !0,
            updateSearchScope: !1,
            loop: e.getOption(43).loop
          }), n.setGlobalBufferTerm(n.getState().searchString));
        }
      }, lUa = class extends xu {
        async run(t, e) {
          const n = DB.get(e);
          n && !this._run(n) && (await n.start({
            forceRevealReplace: !1,
            seedSearchStringFromSelection: n.getState().searchString.length === 0 && e.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
            seedSearchStringFromNonEmptySelection: e.getOption(43).seedSearchStringFromSelection === "selection",
            seedSearchStringFromGlobalClipboard: !0,
            shouldFocus: 0,
            shouldAnimate: !0,
            updateSearchScope: !1,
            loop: e.getOption(43).loop
          }), this._run(n));
        }
      }, LZp = class extends lUa {
        constructor() {
          super({
            id: NC.NextMatchFindAction,
            label: xt(1086, "Find Next"),
            precondition: void 0,
            kbOpts: [{
              kbExpr: ft.or(ui.focus, ft.has("activeEditorIsReviewChanges")),
              primary: Xe.F3,
              mac: {
                primary: dt.CtrlCmd | Xe.KeyG,
                secondary: [Xe.F3]
              },
              weight: 100
            }, {
              kbExpr: ft.and(ui.focus, nqt),
              primary: Xe.Enter,
              weight: 100
            }]
          });
        }
        _run(t) {
          return t.moveToNextMatch() ? (t.editor.pushUndoStop(), !0) : !1;
        }
      }, OZp = class extends lUa {
        constructor() {
          super({
            id: NC.PreviousMatchFindAction,
            label: xt(1087, "Find Previous"),
            precondition: void 0,
            kbOpts: [{
              kbExpr: ft.or(ui.focus, ft.has("activeEditorIsReviewChanges")),
              primary: dt.Shift | Xe.F3,
              mac: {
                primary: dt.CtrlCmd | dt.Shift | Xe.KeyG,
                secondary: [dt.Shift | Xe.F3]
              },
              weight: 100
            }, {
              kbExpr: ft.and(ui.focus, nqt),
              primary: dt.Shift | Xe.Enter,
              weight: 100
            }]
          });
        }
        _run(t) {
          return t.moveToPrevMatch();
        }
      }, FZp = class extends xu {
        constructor() {
          super({
            id: NC.GoToMatchFindAction,
            label: xt(1088, "Go to Match..."),
            precondition: sqe
          }), this._highlightDecorations = [];
        }
        run(t, e, n) {
          const i = DB.get(e);
          if (!i) return;
          const r = i.getState().matchesCount;
          if (r < 1) {
            t.get($r).notify({
              severity: ii.Warning,
              message: D(1078, null)
            });
            return;
          }
          const s = t.get(Pl),
            o = new Pt(),
            a = o.add(s.createInputBox());
          a.placeholder = D(1079, null, r);
          const l = u => {
              const d = parseInt(u);
              if (isNaN(d)) return;
              const h = i.getState().matchesCount;
              if (d > 0 && d <= h) return d - 1;
              if (d < 0 && d >= -h) return h + d;
            },
            c = u => {
              const d = l(u);
              if (typeof d == "number") {
                a.validationMessage = void 0, i.goToMatch(d);
                const h = i.getState().currentMatch;
                h && this.addDecorations(e, h);
              } else a.validationMessage = D(1080, null, i.getState().matchesCount), this.clearDecorations(e);
            };
          o.add(a.onDidChangeValue(u => {
            c(u);
          })), o.add(a.onDidAccept(() => {
            const u = l(a.value);
            typeof u == "number" ? (i.goToMatch(u), a.hide()) : a.validationMessage = D(1081, null, i.getState().matchesCount);
          })), o.add(a.onDidHide(() => {
            this.clearDecorations(e), o.dispose();
          })), a.show();
        }
        clearDecorations(t) {
          t.changeDecorations(e => {
            this._highlightDecorations = e.deltaDecorations(this._highlightDecorations, []);
          });
        }
        addDecorations(t, e) {
          t.changeDecorations(n => {
            this._highlightDecorations = n.deltaDecorations(this._highlightDecorations, [{
              range: e,
              options: {
                description: "find-match-quick-access-range-highlight",
                className: "rangeHighlight",
                isWholeLine: !0
              }
            }, {
              range: e,
              options: {
                description: "find-match-quick-access-range-highlight-overview",
                overviewRuler: {
                  color: jI(AYo),
                  position: aO.Full
                }
              }
            }]);
          });
        }
      }, cUa = class extends xu {
        async run(t, e) {
          const n = DB.get(e);
          if (!n) return;
          const i = f0i(e, "single", !1);
          i && n.setSearchString(i), this._run(n) || (await n.start({
            forceRevealReplace: !1,
            seedSearchStringFromSelection: "none",
            seedSearchStringFromNonEmptySelection: !1,
            seedSearchStringFromGlobalClipboard: !1,
            shouldFocus: 0,
            shouldAnimate: !0,
            updateSearchScope: !1,
            loop: e.getOption(43).loop
          }), this._run(n));
        }
      }, BZp = class extends cUa {
        constructor() {
          super({
            id: NC.NextSelectionMatchFindAction,
            label: xt(1089, "Find Next Selection"),
            precondition: void 0,
            kbOpts: {
              kbExpr: ui.focus,
              primary: dt.CtrlCmd | Xe.F3,
              weight: 100
            }
          });
        }
        _run(t) {
          return t.moveToNextMatch();
        }
      }, UZp = class extends cUa {
        constructor() {
          super({
            id: NC.PreviousSelectionMatchFindAction,
            label: xt(1090, "Find Previous Selection"),
            precondition: void 0,
            kbOpts: {
              kbExpr: ui.focus,
              primary: dt.CtrlCmd | dt.Shift | Xe.F3,
              weight: 100
            }
          });
        }
        _run(t) {
          return t.moveToPrevMatch();
        }
      }, jZp = sQd(new sKo({
        id: NC.StartFindReplaceAction,
        label: xt(1091, "Replace"),
        precondition: ft.or(ui.focus, ft.has("editorIsOpen")),
        kbOpts: {
          kbExpr: null,
          primary: dt.CtrlCmd | Xe.KeyH,
          mac: {
            primary: dt.CtrlCmd | dt.Alt | Xe.KeyF
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarEditMenu,
          group: "3_find",
          title: D(1082, null),
          order: 2
        }
      })), jZp.addImplementation(0, (t, e, n) => {
        if (!e.hasModel() || e.getOption(96)) return !1;
        const i = DB.get(e);
        if (!i) return !1;
        const r = e.getSelection(),
          s = i.isFindInputFocused(),
          o = !r.isEmpty() && r.startLineNumber === r.endLineNumber && e.getOption(43).seedSearchStringFromSelection !== "never" && !s,
          a = s || o ? 2 : 1;
        return i.start({
          forceRevealReplace: !0,
          seedSearchStringFromSelection: o ? "single" : "none",
          seedSearchStringFromNonEmptySelection: e.getOption(43).seedSearchStringFromSelection === "selection",
          seedSearchStringFromGlobalClipboard: e.getOption(43).seedSearchStringFromSelection !== "never",
          shouldFocus: a,
          shouldAnimate: !0,
          updateSearchScope: !1,
          loop: e.getOption(43).loop
        });
      }), nv(DB.ID, xEn, 0), Il(DZp), Il(NZp), Il(LZp), Il(OZp), Il(FZp), Il(BZp), Il(UZp), tPe = Uj.bindToContribution(DB.get), Zc(new tPe({
        id: NC.CloseFindWidgetCommand,
        precondition: sqe,
        handler: t => t.closeFindWidget(),
        kbOpts: {
          weight: 105,
          kbExpr: ft.and(ui.focus, ft.not("isComposing")),
          primary: Xe.Escape,
          secondary: [dt.Shift | Xe.Escape]
        }
      })), Zc(new tPe({
        id: NC.ToggleCaseSensitiveCommand,
        precondition: void 0,
        handler: t => t.toggleCaseSensitive(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: kEn.primary,
          mac: kEn.mac,
          win: kEn.win,
          linux: kEn.linux
        }
      })), Zc(new tPe({
        id: NC.ToggleWholeWordCommand,
        precondition: void 0,
        handler: t => t.toggleWholeWords(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: wEn.primary,
          mac: wEn.mac,
          win: wEn.win,
          linux: wEn.linux
        }
      })), Zc(new tPe({
        id: NC.ToggleRegexCommand,
        precondition: void 0,
        handler: t => t.toggleRegex(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: CEn.primary,
          mac: CEn.mac,
          win: CEn.win,
          linux: CEn.linux
        }
      })), Zc(new tPe({
        id: NC.ToggleSearchScopeCommand,
        precondition: void 0,
        handler: t => t.toggleSearchScope(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: l0i.primary,
          mac: l0i.mac,
          win: l0i.win,
          linux: l0i.linux
        }
      })), Zc(new tPe({
        id: NC.TogglePreserveCaseCommand,
        precondition: void 0,
        handler: t => t.togglePreserveCase(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: TEn.primary,
          mac: TEn.mac,
          win: TEn.win,
          linux: TEn.linux
        }
      })), Zc(new tPe({
        id: NC.ReplaceOneAction,
        precondition: sqe,
        handler: t => t.replace(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: dt.CtrlCmd | dt.Shift | Xe.Digit1
        }
      })), Zc(new tPe({
        id: NC.ReplaceOneAction,
        precondition: sqe,
        handler: t => t.replace(),
        kbOpts: {
          weight: 105,
          kbExpr: ft.and(ui.focus, RXr),
          primary: Xe.Enter
        }
      })), Zc(new tPe({
        id: NC.ReplaceAllAction,
        precondition: sqe,
        handler: t => t.replaceAll(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: dt.CtrlCmd | dt.Alt | Xe.Enter
        }
      })), Zc(new tPe({
        id: NC.ReplaceAllAction,
        precondition: sqe,
        handler: t => t.replaceAll(),
        kbOpts: {
          weight: 105,
          kbExpr: ft.and(ui.focus, RXr),
          primary: void 0,
          mac: {
            primary: dt.CtrlCmd | Xe.Enter
          }
        }
      })), Zc(new tPe({
        id: NC.SelectAllMatchesAction,
        precondition: sqe,
        handler: t => t.selectAllMatches(),
        kbOpts: {
          weight: 105,
          kbExpr: ui.focus,
          primary: dt.Alt | Xe.Enter
        }
      }));
    }
  }),
  ia,
  Ja = L({
    "reactiveStorageServiceTypes.js"() {
      "use strict";

      E(), kt(), ia = gl("reactiveStorageService");
    }
  }),
  FXr,
  $Zp = L({
    "formattingEdit.js"() {
      "use strict";

      E(), $j(), Js(), obn(), FXr = class Svu {
        static _handleEolEdits(e, n) {
          let i;
          const r = [];
          for (const s of n) typeof s.eol == "number" && (i = s.eol), s.range && typeof s.text == "string" && r.push(s);
          return typeof i == "number" && e.hasModel() && e.getModel().pushEOL(i), r;
        }
        static _isFullModelReplaceEdit(e, n) {
          if (!e.hasModel()) return !1;
          const i = e.getModel(),
            r = i.validateRange(n.range);
          return i.getFullModelRange().equalsRange(r);
        }
        static execute(e, n, i) {
          i && e.pushUndoStop();
          const r = Bnt.capture(e),
            s = Svu._handleEolEdits(e, n);
          s.length === 1 && Svu._isFullModelReplaceEdit(e, s[0]) ? e.executeEdits("formatEditsCommand", s.map(o => Ak.replace(zt.lift(o.range), o.text))) : e.executeEdits("formatEditsCommand", s.map(o => Ak.replaceMove(zt.lift(o.range), o.text))), i && e.pushUndoStop(), r.restoreRelativeVerticalPositionOfCursor(e);
        }
      };
    }
  });
function AEn(t) {
  return t.scheme === Mt.vscodeRemote ? t.authority : void 0;
}
function xFe(t) {
  if (!t) return;
  const e = t.indexOf("+");
  return e < 0 ? t : t.substr(0, e);
}
function $gk(t) {
  const {
    host: e,
    port: n
  } = Hgk(t);
  if (typeof n > "u") throw new Error(`Invalid remote authority: ${t}. It must either be a remote of form <remoteName>+<arg> or a remote host of form <host>:<port>.`);
  return {
    host: e,
    port: n
  };
}
function Hgk(t) {
  const e = t.match(/^(\[[0-9a-z:]+\]):(\d+)$/);
  if (e) return {
    host: e[1],
    port: parseInt(e[2], 10)
  };
  const n = t.match(/^(\[[0-9a-z:]+\])$/);
  if (n) return {
    host: n[1],
    port: void 0
  };
  const i = t.match(/(.*):(\d+)$/);
  return i ? {
    host: i[1],
    port: parseInt(i[2], 10)
  } : {
    host: t,
    port: void 0
  };
}
function Wgk(t) {
  return HZp.has(t.toLowerCase());
}
var HZp,
  ape = L({
    "remoteHosts.js"() {
      "use strict";

      E(), Yi(), HZp = new Set(["localhost", "127.0.0.1", "::1", "[::1]", "0000:0000:0000:0000:0000:0000:0000:0001", "[0000:0000:0000:0000:0000:0000:0000:0001]"]);
    }
  });
function Ggk(t) {
  if (typeof t == "object" && t !== null && t.supported !== !0) return t.description;
}
function uUa(t) {
  return REn(t);
}
function REn(t) {
  return t.contributes && t.contributes.localizations ? t.contributes.localizations.length > 0 : !1;
}
function qgk(t) {
  return t.contributes && t.contributes.authentication ? t.contributes.authentication.length > 0 : !1;
}
function dUa(t, e) {
  if (e) {
    const n = `onResolveRemoteAuthority:${xFe(e)}`;
    return !!t.activationEvents?.includes(n);
  }
  return !1;
}
function zgk(t) {
  return t.map(e => {
    const [n, i] = e.split("@");
    return {
      proposalName: n,
      version: i ? parseInt(i) : void 0
    };
  });
}
function Vgk(t) {
  return t.map(e => e.split("@")[0]);
}
var WZp,
  GZp,
  hUa,
  qZp,
  pUa,
  am,
  ebe,
  D4,
  Kgk,
  M0 = L({
    "extensions.js"() {
      "use strict";

      E(), Da(), kt(), ape(), WZp = "extensions.user.cache", GZp = "extensions.builtin.cache", hUa = "undefined_publisher", qZp = ["ui", "workspace", "web"], pUa = ["AI", "Azure", "Chat", "Data Science", "Debuggers", "Extension Packs", "Education", "Formatters", "Keymaps", "Language Packs", "Linters", "Machine Learning", "Notebooks", "Programming Languages", "SCM Providers", "Snippets", "Testing", "Themes", "Visualization", "Other"], am = class {
        constructor(t) {
          this.value = t, this._lower = t.toLowerCase();
        }
        static equals(t, e) {
          if (typeof t > "u" || t === null) return typeof e > "u" || e === null;
          if (typeof e > "u" || e === null) return !1;
          if (typeof t == "string" || typeof e == "string") {
            const n = typeof t == "string" ? t : t.value,
              i = typeof e == "string" ? e : e.value;
            return q0(n, i);
          }
          return t._lower === e._lower;
        }
        static toKey(t) {
          return typeof t == "string" ? t.toLowerCase() : t._lower;
        }
      }, ebe = class {
        constructor(t) {
          if (this._set = new Set(), t) for (const e of t) this.add(e);
        }
        get size() {
          return this._set.size;
        }
        add(t) {
          this._set.add(am.toKey(t));
        }
        delete(t) {
          return this._set.delete(am.toKey(t));
        }
        has(t) {
          return this._set.has(am.toKey(t));
        }
      }, D4 = class {
        constructor() {
          this._map = new Map();
        }
        clear() {
          this._map.clear();
        }
        delete(t) {
          this._map.delete(am.toKey(t));
        }
        get(t) {
          return this._map.get(am.toKey(t));
        }
        has(t) {
          return this._map.has(am.toKey(t));
        }
        set(t, e) {
          this._map.set(am.toKey(t), e);
        }
        values() {
          return this._map.values();
        }
        forEach(t) {
          this._map.forEach(t);
        }
        [Symbol.iterator]() {
          return this._map[Symbol.iterator]();
        }
      }, Kgk = Qn("IBuiltinExtensionsScannerService");
    }
  });
function g0i(t, e, n) {
  const i = [],
    r = new ebe(),
    s = t.ordered(n);
  for (const a of s) i.push(a), a.extensionId && r.add(a.extensionId);
  const o = e.ordered(n);
  for (const a of o) {
    if (a.extensionId) {
      if (r.has(a.extensionId)) continue;
      r.add(a.extensionId);
    }
    i.push({
      displayName: a.displayName,
      extensionId: a.extensionId,
      provideDocumentFormattingEdits(l, c, u) {
        return a.provideDocumentRangeFormattingEdits(l, l.getFullModelRange(), c, u);
      }
    });
  }
  return i;
}
async function BXr(t, e, n, i, r, s, o) {
  const a = t.get(_n),
    {
      documentRangeFormattingEditProvider: l
    } = t.get(Dd),
    c = Z1(e) ? e.getModel() : e,
    u = l.ordered(c),
    d = await v0i.select(u, c, i, 2);
  d && (r.report(d), await a.invokeFunction(zZp, d, e, n, s, o));
}
async function zZp(t, e, n, i, r, s) {
  const o = t.get(CD),
    a = t.get(Ni),
    l = t.get(Fx);
  let c, u;
  Z1(n) ? (c = n.getModel(), u = new RHe(n, 5, void 0, r)) : (c = n, u = new Zci(n, r));
  const d = [];
  let h = 0;
  for (const b of Tte(i).sort(zt.compareRangesUsingStarts)) h > 0 && zt.areIntersectingOrTouching(d[h - 1], b) ? d[h - 1] = zt.fromPositions(d[h - 1].getStartPosition(), b.getEndPosition()) : h = d.push(b);
  const p = async b => {
      a.trace("[format][provideDocumentRangeFormattingEdits] (request)", e.extensionId?.value, b);
      const y = (await e.provideDocumentRangeFormattingEdits(c, b, c.getFormattingOptions(), u.token)) || [];
      return a.trace("[format][provideDocumentRangeFormattingEdits] (response)", e.extensionId?.value, y), y;
    },
    f = (b, y) => {
      if (!b.length || !y.length) return !1;
      const S = b.reduce((k, w) => zt.plusRange(k, w.range), b[0].range);
      if (!y.some(k => zt.intersectRanges(S, k.range))) return !1;
      for (const k of b) for (const w of y) if (zt.intersectRanges(k.range, w.range)) return !0;
      return !1;
    },
    g = [],
    _ = [];
  try {
    if (typeof e.provideDocumentRangesFormattingEdits == "function") {
      a.trace("[format][provideDocumentRangeFormattingEdits] (request)", e.extensionId?.value, d);
      const b = (await e.provideDocumentRangesFormattingEdits(c, d, c.getFormattingOptions(), u.token)) || [];
      a.trace("[format][provideDocumentRangeFormattingEdits] (response)", e.extensionId?.value, b), _.push(b);
    } else {
      for (const b of d) {
        if (u.token.isCancellationRequested) return !0;
        _.push(await p(b));
      }
      for (let b = 0; b < d.length; ++b) for (let y = b + 1; y < d.length; ++y) {
        if (u.token.isCancellationRequested) return !0;
        if (f(_[b], _[y])) {
          const S = zt.plusRange(d[b], d[y]),
            k = await p(S);
          d.splice(y, 1), d.splice(b, 1), d.push(S), _.splice(y, 1), _.splice(b, 1), _.push(k), b = 0, y = 0;
        }
      }
    }
    for (const b of _) {
      if (u.token.isCancellationRequested) return !0;
      const y = await o.computeMoreMinimalEdits(c.uri, b);
      y && g.push(...y);
    }
  } finally {
    u.dispose();
  }
  if (g.length === 0) return !1;
  if (Z1(n)) FXr.execute(n, g, !0), n.revealPositionInCenterIfOutsideViewport(n.getPosition(), 1);else {
    const [{
        range: b
      }] = g,
      y = new _u(b.startLineNumber, b.startColumn, b.endLineNumber, b.endColumn);
    c.pushEditOperations([y], g.map(S => ({
      text: S.text,
      range: zt.lift(S.range),
      forceMoveMarkers: !0
    })), S => {
      for (const {
        range: k
      } of S) if (zt.areIntersectingOrTouching(k, y)) return [new _u(k.startLineNumber, k.startColumn, k.endLineNumber, k.endColumn)];
      return null;
    });
  }
  return l.playSignal(Nb.format, {
    userGesture: s
  }), !0;
}
async function mUa(t, e, n, i, r, s) {
  const o = t.get(_n),
    a = t.get(Dd),
    l = Z1(e) ? e.getModel() : e,
    c = g0i(a.documentFormattingEditProvider, a.documentRangeFormattingEditProvider, l),
    u = await v0i.select(c, l, n, 1);
  u && (i.report(u), await o.invokeFunction(VZp, u, e, n, r, s));
}