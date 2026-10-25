function BWt(e, t = "single", n = !1) {
  if (!e.hasModel()) return null;
  const i = e.getSelection();
  if (t === "single" && i.startLineNumber === i.endLineNumber || t === "multiple") {
    if (i.isEmpty()) {
      const r = e.getConfiguredWordAtPosition(i.getStartPosition());
      if (r && n === !1) return r.word;
    } else if (e.getModel().getValueLengthInRange(i) < X5u) return e.getModel().getValueInRange(i);
  }
  return null;
}
var X5u,
  sB,
  UWt,
  RXs,
  Z5u,
  Q5u,
  J5u,
  MXs,
  e9u,
  t9u,
  n9u,
  DXs,
  i9u,
  r9u,
  PXs,
  abe,
  $Wt = W({
    "findController.js"() {
      "use strict";

      I(), gn(), Hr(), we(), Ls(), Cc(), RV(), wd(), Ab(), a8e(), n7v(), RHi(), FHi(), ut(), ni(), Lp(), dn(), ka(), ao(), tr(), tc(), Vn(), us(), yu(), Ct(), s7v(), o7v(), X5u = 524288, sB = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this._editor = e, this._findWidgetVisible = iLe.bindTo(t), this._contextKeyService = t, this._storageService = n, this._clipboardService = i, this._notificationService = r, this._hoverService = s, this._updateHistoryDelayer = new bg(500), this._state = this._register(new ELn()), this.loadQueryState(), this._register(this._state.onFindReplaceStateChange(o => this._onStateChanged(o))), this._model = null, this._register(this._editor.onDidChangeModel(() => {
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
        static get(e) {
          return e.getContribution(sB.ID);
        }
        dispose() {
          this.disposeModel(), super.dispose();
        }
        disposeModel() {
          this._model && (this._model.dispose(), this._model = null);
        }
        _onStateChanged(e) {
          this.saveQueryState(e), e.isRevealed && (this._state.isRevealed ? this._findWidgetVisible.set(!0) : (this._findWidgetVisible.reset(), this.disposeModel())), e.searchString && this.setGlobalBufferTerm(this._state.searchString);
        }
        saveQueryState(e) {
          e.isRegex && this._storageService.store("editor.isRegex", this._state.actualIsRegex, 1, 1), e.wholeWord && this._storageService.store("editor.wholeWord", this._state.actualWholeWord, 1, 1), e.matchCase && this._storageService.store("editor.matchCase", this._state.actualMatchCase, 1, 1), e.preserveCase && this._storageService.store("editor.preserveCase", this._state.actualPreserveCase, 1, 1);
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
          return !!CLn.getValue(this._contextKeyService);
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
            let e = this._editor.getSelections();
            e = e.map(t => (t.endColumn === 1 && t.endLineNumber > t.startLineNumber && (t = t.setEndPosition(t.endLineNumber - 1, this._editor.getModel().getLineMaxColumn(t.endLineNumber - 1))), t.isEmpty() ? null : t)).filter(t => !!t), e.length && this._state.change({
              searchScope: e
            }, !0);
          }
        }
        setSearchString(e) {
          this._state.isRegex && (e = KC(e)), this._state.change({
            searchString: e
          }, !1);
        }
        highlightFindOptions(e = !1) {}
        async _start(e, t) {
          if (this.disposeModel(), !this._editor.hasModel()) return;
          const n = {
            ...t,
            isRevealed: !0
          };
          if (e.seedSearchStringFromSelection === "single") {
            const i = BWt(this._editor, e.seedSearchStringFromSelection, e.seedSearchStringFromNonEmptySelection);
            i && (this._state.isRegex ? n.searchString = KC(i) : n.searchString = i);
          } else if (e.seedSearchStringFromSelection === "multiple" && !e.updateSearchScope) {
            const i = BWt(this._editor, e.seedSearchStringFromSelection);
            i && (n.searchString = i);
          }
          if (!n.searchString && e.seedSearchStringFromGlobalClipboard) {
            const i = await this.getGlobalBufferTerm();
            if (!this._editor.hasModel()) return;
            i && (n.searchString = i);
          }
          if (e.forceRevealReplace || n.isReplaceRevealed ? n.isReplaceRevealed = !0 : this._findWidgetVisible.get() || (n.isReplaceRevealed = !1), e.updateSearchScope) {
            const i = this._editor.getSelections();
            i.some(r => !r.isEmpty()) && (n.searchScope = i);
          }
          n.loop = e.loop, this._state.change(n, !1), this._model || (this._model = new E5u(this._editor, this._state));
        }
        start(e, t) {
          return this._start(e, t);
        }
        moveToNextMatch() {
          return this._model ? (this._model.moveToNextMatch(), !0) : !1;
        }
        moveToPrevMatch() {
          return this._model ? (this._model.moveToPrevMatch(), !0) : !1;
        }
        goToMatch(e) {
          return this._model ? (this._model.moveToMatch(e), !0) : !1;
        }
        replace() {
          return this._model ? (this._model.replace(), !0) : !1;
        }
        replaceAll() {
          return this._model ? this._editor.getModel()?.isTooLargeForHeapOperation() ? (this._notificationService.warn(k(1076, null)), !1) : (this._model.replaceAll(), !0) : !1;
        }
        selectAllMatches() {
          return this._model ? (this._model.selectAllMatches(), this._editor.focus(), !0) : !1;
        }
        async getGlobalBufferTerm() {
          return this._editor.getOption(43).globalFindClipboard && this._editor.hasModel() && !this._editor.getModel().isTooLargeForSyncing() ? this._clipboardService.readFindText() : "";
        }
        setGlobalBufferTerm(e) {
          this._editor.getOption(43).globalFindClipboard && this._editor.hasModel() && !this._editor.getModel().isTooLargeForSyncing() && this._clipboardService.writeFindText(e);
        }
      }, sB.ID = "editor.contrib.findController", sB = re([C(1, Tn), C(2, _n), C(3, Fu), C(4, pi), C(5, _a)], sB), UWt = class extends sB {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(e, n, o, a, s, c), this._contextViewService = t, this._keybindingService = i, this._themeService = r, this._onWidgetHeightChanged = this._register(new be()), this.onWidgetHeightChanged = this._onWidgetHeightChanged.event, this._widget = null, this._findOptionsWidget = null, this._findWidgetSearchHistory = sbe.getOrCreate(o), this._replaceWidgetHistory = obe.getOrCreate(o);
        }
        async _start(e, t) {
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
          e.updateSearchScope = e.updateSearchScope || i, await super._start(e, t), this._widget && (e.shouldFocus === 2 ? this._widget.focusReplaceInput() : e.shouldFocus === 1 && this._widget.focusFindInput());
        }
        focusFindInputWithoutSelecting() {
          this._widget?.focusFindInputWithoutSelecting();
        }
        isActive() {
          return this._widget?.isActive() ?? !1;
        }
        highlightFindOptions(e = !1) {
          this._widget || this._createFindWidget(), this._state.isRevealed && !e ? this._widget.highlightFindOptions() : this._findOptionsWidget.highlightFindOptions();
        }
        _createFindWidget() {
          this._widget = this._register(new Y5u(this._editor, this, this._state, this._contextViewService, this._keybindingService, this._contextKeyService, this._themeService, this._storageService, this._notificationService, this._hoverService, this._findWidgetSearchHistory, this._replaceWidgetHistory)), this._register(this._widget.onDidChangeHeight(e => this._onWidgetHeightChanged.fire(e))), this._findOptionsWidget = this._register(new I5u(this._editor, this._state, this._keybindingService));
        }
        saveViewState() {
          return this._widget?.getViewState();
        }
        restoreViewState(e) {
          this._widget?.setViewState(e);
        }
      }, UWt = re([C(1, Mv), C(2, Tn), C(3, Yr), C(4, Gr), C(5, pi), C(6, _n), C(7, Fu), C(8, _a)], UWt), RXs = Q$c(new zrs({
        id: bw.StartFindAction,
        label: De(1083, "Find"),
        precondition: he.or(mn.focus, he.has("editorIsOpen"), he.has("activeEditorIsReviewChanges")),
        kbOpts: {
          kbExpr: he.or(mn.focus, he.has("activeEditorIsReviewChanges")),
          primary: Me.CtrlCmd | ve.KeyF,
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarEditMenu,
          group: "3_find",
          title: k(1077, null),
          order: 1
        }
      })), RXs.addImplementation(0, (e, t, n) => {
        const i = sB.get(t);
        return i ? i.start({
          forceRevealReplace: !1,
          seedSearchStringFromSelection: t.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
          seedSearchStringFromNonEmptySelection: t.getOption(43).seedSearchStringFromSelection === "selection",
          seedSearchStringFromGlobalClipboard: t.getOption(43).globalFindClipboard,
          shouldFocus: 1,
          shouldAnimate: !0,
          updateSearchScope: !1,
          loop: t.getOption(43).loop
        }) : !1;
      }), Z5u = {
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
      }, Q5u = class extends Ka {
        constructor() {
          super({
            id: bw.StartFindWithArgs,
            label: De(1084, "Find with Arguments"),
            precondition: void 0,
            kbOpts: {
              kbExpr: null,
              primary: 0,
              weight: 100
            },
            metadata: Z5u
          });
        }
        async run(e, t, n) {
          const i = sB.get(t);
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
              seedSearchStringFromSelection: i.getState().searchString.length === 0 && t.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
              seedSearchStringFromNonEmptySelection: t.getOption(43).seedSearchStringFromSelection === "selection",
              seedSearchStringFromGlobalClipboard: !0,
              shouldFocus: 1,
              shouldAnimate: !0,
              updateSearchScope: n?.findInSelection || !1,
              loop: t.getOption(43).loop
            }, r), i.setGlobalBufferTerm(i.getState().searchString);
          }
        }
      }, J5u = class extends Ka {
        constructor() {
          super({
            id: bw.StartFindWithSelection,
            label: De(1085, "Find with Selection"),
            precondition: void 0,
            kbOpts: {
              kbExpr: null,
              primary: 0,
              mac: {
                primary: Me.CtrlCmd | ve.KeyE
              },
              weight: 100
            }
          });
        }
        async run(e, t) {
          const n = sB.get(t);
          n && (await n.start({
            forceRevealReplace: !1,
            seedSearchStringFromSelection: "multiple",
            seedSearchStringFromNonEmptySelection: !1,
            seedSearchStringFromGlobalClipboard: !1,
            shouldFocus: 0,
            shouldAnimate: !0,
            updateSearchScope: !1,
            loop: t.getOption(43).loop
          }), n.setGlobalBufferTerm(n.getState().searchString));
        }
      }, MXs = class extends Ka {
        async run(e, t) {
          const n = sB.get(t);
          n && !this._run(n) && (await n.start({
            forceRevealReplace: !1,
            seedSearchStringFromSelection: n.getState().searchString.length === 0 && t.getOption(43).seedSearchStringFromSelection !== "never" ? "single" : "none",
            seedSearchStringFromNonEmptySelection: t.getOption(43).seedSearchStringFromSelection === "selection",
            seedSearchStringFromGlobalClipboard: !0,
            shouldFocus: 0,
            shouldAnimate: !0,
            updateSearchScope: !1,
            loop: t.getOption(43).loop
          }), this._run(n));
        }
      }, e9u = class extends MXs {
        constructor() {
          super({
            id: bw.NextMatchFindAction,
            label: De(1086, "Find Next"),
            precondition: void 0,
            kbOpts: [{
              kbExpr: he.or(mn.focus, he.has("activeEditorIsReviewChanges")),
              primary: ve.F3,
              mac: {
                primary: Me.CtrlCmd | ve.KeyG,
                secondary: [ve.F3]
              },
              weight: 100
            }, {
              kbExpr: he.and(mn.focus, CLn),
              primary: ve.Enter,
              weight: 100
            }]
          });
        }
        _run(e) {
          return e.moveToNextMatch() ? (e.editor.pushUndoStop(), !0) : !1;
        }
      }, t9u = class extends MXs {
        constructor() {
          super({
            id: bw.PreviousMatchFindAction,
            label: De(1087, "Find Previous"),
            precondition: void 0,
            kbOpts: [{
              kbExpr: he.or(mn.focus, he.has("activeEditorIsReviewChanges")),
              primary: Me.Shift | ve.F3,
              mac: {
                primary: Me.CtrlCmd | Me.Shift | ve.KeyG,
                secondary: [Me.Shift | ve.F3]
              },
              weight: 100
            }, {
              kbExpr: he.and(mn.focus, CLn),
              primary: Me.Shift | ve.Enter,
              weight: 100
            }]
          });
        }
        _run(e) {
          return e.moveToPrevMatch();
        }
      }, n9u = class extends Ka {
        constructor() {
          super({
            id: bw.GoToMatchFindAction,
            label: De(1088, "Go to Match..."),
            precondition: iLe
          }), this._highlightDecorations = [];
        }
        run(e, t, n) {
          const i = sB.get(t);
          if (!i) return;
          const r = i.getState().matchesCount;
          if (r < 1) {
            e.get(pi).notify({
              severity: _i.Warning,
              message: k(1078, null)
            });
            return;
          }
          const s = e.get(Vs),
            o = new We(),
            a = o.add(s.createInputBox());
          a.placeholder = k(1079, null, r);
          const c = u => {
              const h = parseInt(u);
              if (isNaN(h)) return;
              const p = i.getState().matchesCount;
              if (h > 0 && h <= p) return h - 1;
              if (h < 0 && h >= -p) return p + h;
            },
            l = u => {
              const h = c(u);
              if (typeof h == "number") {
                a.validationMessage = void 0, i.goToMatch(h);
                const p = i.getState().currentMatch;
                p && this.addDecorations(t, p);
              } else a.validationMessage = k(1080, null, i.getState().matchesCount), this.clearDecorations(t);
            };
          o.add(a.onDidChangeValue(u => {
            l(u);
          })), o.add(a.onDidAccept(() => {
            const u = c(a.value);
            typeof u == "number" ? (i.goToMatch(u), a.hide()) : a.validationMessage = k(1081, null, i.getState().matchesCount);
          })), o.add(a.onDidHide(() => {
            this.clearDecorations(t), o.dispose();
          })), a.show();
        }
        clearDecorations(e) {
          e.changeDecorations(t => {
            this._highlightDecorations = t.deltaDecorations(this._highlightDecorations, []);
          });
        }
        addDecorations(e, t) {
          e.changeDecorations(n => {
            this._highlightDecorations = n.deltaDecorations(this._highlightDecorations, [{
              range: t,
              options: {
                description: "find-match-quick-access-range-highlight",
                className: "rangeHighlight",
                isWholeLine: !0
              }
            }, {
              range: t,
              options: {
                description: "find-match-quick-access-range-highlight-overview",
                overviewRuler: {
                  color: jS(Qos),
                  position: ME.Full
                }
              }
            }]);
          });
        }
      }, DXs = class extends Ka {
        async run(e, t) {
          const n = sB.get(t);
          if (!n) return;
          const i = BWt(t, "single", !1);
          i && n.setSearchString(i), this._run(n) || (await n.start({
            forceRevealReplace: !1,
            seedSearchStringFromSelection: "none",
            seedSearchStringFromNonEmptySelection: !1,
            seedSearchStringFromGlobalClipboard: !1,
            shouldFocus: 0,
            shouldAnimate: !0,
            updateSearchScope: !1,
            loop: t.getOption(43).loop
          }), this._run(n));
        }
      }, i9u = class extends DXs {
        constructor() {
          super({
            id: bw.NextSelectionMatchFindAction,
            label: De(1089, "Find Next Selection"),
            precondition: void 0,
            kbOpts: {
              kbExpr: mn.focus,
              primary: Me.CtrlCmd | ve.F3,
              weight: 100
            }
          });
        }
        _run(e) {
          return e.moveToNextMatch();
        }
      }, r9u = class extends DXs {
        constructor() {
          super({
            id: bw.PreviousSelectionMatchFindAction,
            label: De(1090, "Find Previous Selection"),
            precondition: void 0,
            kbOpts: {
              kbExpr: mn.focus,
              primary: Me.CtrlCmd | Me.Shift | ve.F3,
              weight: 100
            }
          });
        }
        _run(e) {
          return e.moveToPrevMatch();
        }
      }, PXs = Q$c(new zrs({
        id: bw.StartFindReplaceAction,
        label: De(1091, "Replace"),
        precondition: he.or(mn.focus, he.has("editorIsOpen")),
        kbOpts: {
          kbExpr: null,
          primary: Me.CtrlCmd | ve.KeyH,
          mac: {
            primary: Me.CtrlCmd | Me.Alt | ve.KeyF
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarEditMenu,
          group: "3_find",
          title: k(1082, null),
          order: 2
        }
      })), PXs.addImplementation(0, (e, t, n) => {
        if (!t.hasModel() || t.getOption(96)) return !1;
        const i = sB.get(t);
        if (!i) return !1;
        const r = t.getSelection(),
          s = i.isFindInputFocused(),
          o = !r.isEmpty() && r.startLineNumber === r.endLineNumber && t.getOption(43).seedSearchStringFromSelection !== "never" && !s,
          a = s || o ? 2 : 1;
        return i.start({
          forceRevealReplace: !0,
          seedSearchStringFromSelection: o ? "single" : "none",
          seedSearchStringFromNonEmptySelection: t.getOption(43).seedSearchStringFromSelection === "selection",
          seedSearchStringFromGlobalClipboard: t.getOption(43).seedSearchStringFromSelection !== "never",
          shouldFocus: a,
          shouldAnimate: !0,
          updateSearchScope: !1,
          loop: t.getOption(43).loop
        });
      }), vp(sB.ID, UWt, 0), vo(Q5u), vo(J5u), vo(e9u), vo(t9u), vo(n9u), vo(i9u), vo(r9u), abe = h2.bindToContribution(sB.get), Hc(new abe({
        id: bw.CloseFindWidgetCommand,
        precondition: iLe,
        handler: e => e.closeFindWidget(),
        kbOpts: {
          weight: 105,
          kbExpr: he.and(mn.focus, he.not("isComposing")),
          primary: ve.Escape,
          secondary: [Me.Shift | ve.Escape]
        }
      })), Hc(new abe({
        id: bw.ToggleCaseSensitiveCommand,
        precondition: void 0,
        handler: e => e.toggleCaseSensitive(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: Jkt.primary,
          mac: Jkt.mac,
          win: Jkt.win,
          linux: Jkt.linux
        }
      })), Hc(new abe({
        id: bw.ToggleWholeWordCommand,
        precondition: void 0,
        handler: e => e.toggleWholeWords(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: ewt.primary,
          mac: ewt.mac,
          win: ewt.win,
          linux: ewt.linux
        }
      })), Hc(new abe({
        id: bw.ToggleRegexCommand,
        precondition: void 0,
        handler: e => e.toggleRegex(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: twt.primary,
          mac: twt.mac,
          win: twt.win,
          linux: twt.linux
        }
      })), Hc(new abe({
        id: bw.ToggleSearchScopeCommand,
        precondition: void 0,
        handler: e => e.toggleSearchScope(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: TLn.primary,
          mac: TLn.mac,
          win: TLn.win,
          linux: TLn.linux
        }
      })), Hc(new abe({
        id: bw.TogglePreserveCaseCommand,
        precondition: void 0,
        handler: e => e.togglePreserveCase(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: RWt.primary,
          mac: RWt.mac,
          win: RWt.win,
          linux: RWt.linux
        }
      })), Hc(new abe({
        id: bw.ReplaceOneAction,
        precondition: iLe,
        handler: e => e.replace(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: Me.CtrlCmd | Me.Shift | ve.Digit1
        }
      })), Hc(new abe({
        id: bw.ReplaceOneAction,
        precondition: iLe,
        handler: e => e.replace(),
        kbOpts: {
          weight: 105,
          kbExpr: he.and(mn.focus, xHi),
          primary: ve.Enter
        }
      })), Hc(new abe({
        id: bw.ReplaceAllAction,
        precondition: iLe,
        handler: e => e.replaceAll(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: Me.CtrlCmd | Me.Alt | ve.Enter
        }
      })), Hc(new abe({
        id: bw.ReplaceAllAction,
        precondition: iLe,
        handler: e => e.replaceAll(),
        kbOpts: {
          weight: 105,
          kbExpr: he.and(mn.focus, xHi),
          primary: void 0,
          mac: {
            primary: Me.CtrlCmd | ve.Enter
          }
        }
      })), Hc(new abe({
        id: bw.SelectAllMatchesAction,
        precondition: iLe,
        handler: e => e.selectAllMatches(),
        kbOpts: {
          weight: 105,
          kbExpr: mn.focus,
          primary: Me.Alt | ve.Enter
        }
      }));
    }
  }),
  Co,
  Na = W({
    "reactiveStorageServiceTypes.js"() {
      "use strict";

      I(), nt(), Co = Zu("reactiveStorageService");
    }
  });
function HWt(e) {
  return e.scheme === ft.vscodeRemote ? e.authority : void 0;
}
function sLe(e) {
  if (!e) return;
  const t = e.indexOf("+");
  return t < 0 ? e : e.substr(0, t);
}
function a7v(e) {
  const {
    host: t,
    port: n
  } = c7v(e);
  if (typeof n > "u") throw new Error(`Invalid remote authority: ${e}. It must either be a remote of form <remoteName>+<arg> or a remote host of form <host>:<port>.`);
  return {
    host: t,
    port: n
  };
}
function c7v(e) {
  const t = e.match(/^(\[[0-9a-z:]+\]):(\d+)$/);
  if (t) return {
    host: t[1],
    port: parseInt(t[2], 10)
  };
  const n = e.match(/^(\[[0-9a-z:]+\])$/);
  if (n) return {
    host: n[1],
    port: void 0
  };
  const i = e.match(/(.*):(\d+)$/);
  return i ? {
    host: i[1],
    port: parseInt(i[2], 10)
  } : {
    host: e,
    port: void 0
  };
}
function l7v(e) {
  return s9u.has(e.toLowerCase());
}
var s9u,
  voe = W({
    "remoteHosts.js"() {
      "use strict";

      I(), hi(), s9u = new Set(["localhost", "127.0.0.1", "::1", "[::1]", "0000:0000:0000:0000:0000:0000:0000:0001", "[0000:0000:0000:0000:0000:0000:0000:0001]"]);
    }
  });
function xLn(e) {
  if (typeof e == "object" && e !== null && e.supported !== !0) return e.description;
}
function BHi(e) {
  return oLe(e);
}
function oLe(e) {
  return e.contributes && e.contributes.localizations ? e.contributes.localizations.length > 0 : !1;
}
function u7v(e) {
  return e.contributes && e.contributes.authentication ? e.contributes.authentication.length > 0 : !1;
}
function LXs(e, t) {
  if (t) {
    const n = `onResolveRemoteAuthority:${sLe(t)}`;
    return !!e.activationEvents?.includes(n);
  }
  return !1;
}
function d7v(e) {
  return e.map(t => {
    const [n, i] = t.split("@");
    return {
      proposalName: n,
      version: i ? parseInt(i) : void 0
    };
  });
}
function h7v(e) {
  return e.map(t => t.split("@")[0]);
}
var o9u,
  a9u,
  NXs,
  c9u,
  WWt,
  Bu,
  _oe,
  CN,
  p7v,
  V_ = W({
    "extensions.js"() {
      "use strict";

      I(), Ls(), nt(), voe(), o9u = "extensions.user.cache", a9u = "extensions.builtin.cache", NXs = "undefined_publisher", c9u = ["ui", "workspace", "web"], WWt = ["AI", "Azure", "Chat", "Data Science", "Debuggers", "Extension Packs", "Education", "Formatters", "Keymaps", "Language Packs", "Linters", "Machine Learning", "Notebooks", "Programming Languages", "SCM Providers", "Snippets", "Testing", "Themes", "Visualization", "Other"], Bu = class {
        constructor(e) {
          this.value = e, this._lower = e.toLowerCase();
        }
        static equals(e, t) {
          if (typeof e > "u" || e === null) return typeof t > "u" || t === null;
          if (typeof t > "u" || t === null) return !1;
          if (typeof e == "string" || typeof t == "string") {
            const n = typeof e == "string" ? e : e.value,
              i = typeof t == "string" ? t : t.value;
            return jb(n, i);
          }
          return e._lower === t._lower;
        }
        static toKey(e) {
          return typeof e == "string" ? e.toLowerCase() : e._lower;
        }
      }, _oe = class {
        constructor(e) {
          if (this._set = new Set(), e) for (const t of e) this.add(t);
        }
        get size() {
          return this._set.size;
        }
        add(e) {
          this._set.add(Bu.toKey(e));
        }
        delete(e) {
          return this._set.delete(Bu.toKey(e));
        }
        has(e) {
          return this._set.has(Bu.toKey(e));
        }
      }, CN = class {
        constructor() {
          this._map = new Map();
        }
        clear() {
          this._map.clear();
        }
        delete(e) {
          this._map.delete(Bu.toKey(e));
        }
        get(e) {
          return this._map.get(Bu.toKey(e));
        }
        has(e) {
          return this._map.has(Bu.toKey(e));
        }
        set(e, t) {
          this._map.set(Bu.toKey(e), t);
        }
        values() {
          return this._map.values();
        }
        forEach(e) {
          this._map.forEach(e);
        }
        [Symbol.iterator]() {
          return this._map[Symbol.iterator]();
        }
      }, p7v = vn("IBuiltinExtensionsScannerService");
    }
  });
function l9u(e, t) {
  const {
    os: n,
    tildify: i,
    relative: r
  } = t;
  if (r) {
    const a = m7v(e, r, n);
    if (typeof a == "string") return a;
  }
  let s = e.fsPath;
  if (n === 1 && !Ho ? s = s.replace(/\//g, "\\") : n !== 1 && Ho && (s = s.replace(/\\/g, "/")), n !== 1 && i?.userHome) {
    const a = i.userHome.fsPath;
    let c;
    e.scheme !== i.userHome.scheme && e.path[0] === su.sep && e.path[1] !== su.sep ? c = i.userHome.with({
      path: e.path
    }).fsPath : c = s, s = Let(c, a, n);
  }
  return (n === 1 ? rw : su).normalize(Aq(s, n === 1));
}
function m7v(e, t, n) {
  const i = n === 1 ? rw : su,
    r = n === 3 ? Sl : Wfe,
    s = t.getWorkspace(),
    o = s.folders.at(0);
  if (!o) return;
  e.scheme !== o.uri.scheme && e.path[0] === su.sep && e.path[1] !== su.sep && (e = o.uri.with({
    path: e.path
  }));
  const a = t.getWorkspaceFolder(e);
  if (!a) return;
  let c;
  if (r.isEqual(a.uri, e) ? c = "" : c = r.relativePath(a.uri, e) ?? "", c && (c = i.normalize(c)), s.folders.length > 1 && !t.noPrefix) {
    const l = a.name ? a.name : r.basenameOrAuthority(a.uri);
    c = c ? `${l} \u2022 ${c}` : l;
  }
  return c;
}
function Aq(e, t = Ho) {
  return igt(e, t) ? e.charAt(0).toUpperCase() + e.slice(1) : e;
}
function Let(e, t, n = dp) {
  if (n === 1 || !e || !t) return e;
  let i = UHi.original === t ? UHi.normalized : void 0;
  i || (i = t, Ho && (i = eMe(i)), i = `${jre(i, su.sep)}${su.sep}`, UHi = {
    original: t,
    normalized: i
  });
  let r = e;
  return Ho && (r = eMe(r)), (n === 3 ? r.startsWith(i) : WKe(r, i)) ? `~/${r.substr(i.length)}` : e;
}
function OXs(e, t) {
  return e.replace(/^~($|\/|\\)/, `${t}$1`);
}
function FXs(e, t = hS) {
  const n = new Array(e.length);
  let i = !1;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (s === "") {
      n[r] = `.${t}`;
      continue;
    }
    if (!s) {
      n[r] = s;
      continue;
    }
    i = !0;
    let o = "",
      a = s;
    a.indexOf(GWt) === 0 ? (o = a.substr(0, a.indexOf(GWt) + GWt.length), a = a.substr(a.indexOf(GWt) + GWt.length)) : a.indexOf(t) === 0 ? (o = a.substr(0, a.indexOf(t) + t.length), a = a.substr(a.indexOf(t) + t.length)) : a.indexOf(jWt) === 0 && (o = a.substr(0, a.indexOf(jWt) + jWt.length), a = a.substr(a.indexOf(jWt) + jWt.length));
    const c = a.split(t);
    for (let l = 1; i && l <= c.length; l++) for (let u = c.length - l; i && u >= 0; u--) {
      i = !1;
      let h = c.slice(u, u + l).join(t);
      for (let p = 0; !i && p < e.length; p++) if (p !== r && e[p] && e[p].indexOf(h) > -1) {
        const g = u + l === c.length,
          f = u > 0 && e[p].indexOf(t) > -1 ? t + h : h,
          v = e[p].endsWith(f);
        i = !g || v;
      }
      if (!i) {
        let p = "";
        (c[0].endsWith(":") || o !== "") && (u === 1 && (u = 0, l++, h = c[0] + t + h), u > 0 && (p = c[0] + t), p = o + p), u > 0 && (p = p + $Xs + t), p = p + h, u + l < c.length && (p = p + t + $Xs), n[r] = p;
      }
    }
    i && (n[r] = s);
  }
  return n;
}
function u9u(e, t = Object.create(null)) {
  const n = [];
  let i = !1,
    r = "";
  for (const s of e) if (s === "$" || i && s === "{") r && n.push({
    value: r,
    type: 0
  }), r = "", i = !0;else if (s === "}" && i) {
    const o = t[r];
    if (typeof o == "string") o.length && n.push({
      value: o,
      type: 1
    });else if (o) {
      const a = n[n.length - 1];
      (!a || a.type !== 2) && n.push({
        value: o.label,
        type: 2
      });
    }
    r = "", i = !1;
  } else r += s;
  return r && !i && n.push({
    value: r,
    type: 0
  }), n.filter((s, o) => {
    if (s.type === 2) {
      const a = n[o - 1],
        c = n[o + 1];
      return [a, c].every(l => l && (l.type === 1 || l.type === 0) && l.value.length > 0);
    }
    return !0;
  }).map(s => s.value).join("");
}
function Net(e, t) {
  return Di || t ? e.replace(/\(&&\w\)|&&/g, "").replace(/&/g, Di ? "&" : "&&") : e.replace(/&&|&/g, n => n === "&" ? "&&" : "&");
}
function ALn(e, t) {
  const n = e.replace(/\(&&\w\)|&&/g, "");
  if (t) return n;
  if (Di) return {
    withMnemonic: n,
    withoutMnemonic: n
  };
  let i;
  return Ho ? i = e.replace(/&&|&/g, r => r === "&" ? "&&" : "&") : i = e.replace(/&&/g, "_"), {
    withMnemonic: i,
    withoutMnemonic: n
  };
}
function BXs(e) {
  return e.replace(/&/g, "&&");
}
function UXs(e) {
  if (e.endsWith("]")) {
    const t = e.lastIndexOf(" [", e.length - 2);
    if (t !== -1) {
      const n = d9u(e.substring(0, t)),
        i = e.substring(t);
      return {
        name: n.name + i,
        parentPath: n.parentPath
      };
    }
  }
  return d9u(e);
}
function d9u(e) {
  const t = e.indexOf("/") !== -1 ? su : rw,
    n = t.basename(e),
    i = t.dirname(e);
  return n.length ? {
    name: n,
    parentPath: i
  } : {
    name: i,
    parentPath: ""
  };
}
var UHi,
  $Xs,
  GWt,
  jWt,
  aT = W({
    "labels.js"() {
      "use strict";

      I(), wI(), ga(), qn(), Ui(), Ls(), UHi = Object.create(null), $Xs = "\u2026", GWt = "\\\\", jWt = "~";
    }
  });
function g7v() {
  return m9u;
}
function f7v(e, t) {
  return new Yn(e.lineNumber + t.lineNumber - 1, t.lineNumber === 1 ? e.column + t.column - 1 : t.column);
}
function h9u(e, t) {
  return new Yn(e.lineNumber - t.lineNumber + 1, e.lineNumber - t.lineNumber === 0 ? e.column - t.column + 1 : e.column);
}
function v7v(e, t) {
  const i = new b5t(e).getOffset(t);
  return e.substring(i);
}
function HXs(e) {
  return p9u(e).map(n => n.getEndPosition());
}
function p9u(e) {
  const t = l6c.createSortPermutation(e, OP(r => r.range, _t.compareRangesUsingStarts)),
    i = new wee(t.apply(e)).getNewRanges();
  return t.inverse().apply(i);
}
function _7v(e, t) {
  const n = Qo("result", []),
    i = [];
  return t.add(Kc(r => {
    const s = e.read(r);
    Gh(o => {
      if (s.length !== i.length) {
        i.length = s.length;
        for (let a = 0; a < i.length; a++) i[a] || (i[a] = Qo("item", s[a]));
        n.set([...i], o);
      }
      i.forEach((a, c) => a.set(s[c], o));
    });
  })), n;
}