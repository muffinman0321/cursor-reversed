cqt = L({
    "suggestController.js"() {
      "use strict";

      E(), gD(), ho(), fo(), bi(), qt(), Oa(), Jke(), Ve(), Ri(), GN(), Eo(), obn(), Fd(), $j(), qc(), Js(), hf(), tCe(), P6e(), yJp(), hvk(), Lt(), ds(), Vi(), kt(), Xi(), vot(), pvk(), mvk(), TJp(), vvk(), OJp(), zv(), qn(), AC(), Ja(), FJp = !1, ZXr = ui.textInputFocus, BJp = class {
        constructor(t, e) {
          if (this._model = t, this._position = e, this._decorationOptions = eg.register({
            description: "suggest-line-suffix",
            stickiness: 1
          }), t.getLineMaxColumn(e.lineNumber) !== e.column) {
            const i = t.getOffsetAt(e),
              r = t.getPositionAt(i + 1);
            t.changeDecorations(s => {
              this._marker && s.removeDecoration(this._marker), this._marker = s.addDecoration(zt.fromPositions(e, r), this._decorationOptions);
            });
          }
        }
        dispose() {
          this._marker && !this._model.isDisposed() && this._model.changeDecorations(t => {
            t.removeDecoration(this._marker), this._marker = void 0;
          });
        }
        delta(t) {
          if (this._model.isDisposed() || this._position.lineNumber !== t.lineNumber) return 0;
          if (this._marker) {
            const e = this._model.getDecorationRange(this._marker);
            return this._model.getOffsetAt(e.getStartPosition()) - this._model.getOffsetAt(t);
          } else return this._model.getLineMaxColumn(t.lineNumber) - t.column;
        }
      }, oX = class {
        constructor(t, e, n, i, r, s, o, a) {
          this._memoryService = e, this._commandService = n, this._contextKeyService = i, this._instantiationService = r, this._logService = s, this._reactiveStorageService = o, this._telemetryService = a, this._lineSuffix = new ei(), this._toDispose = new Pt(), this._selectors = new UJp(d => d.priority), this._onWillInsertSuggestItem = new Ze(), this.onWillInsertSuggestItem = this._onWillInsertSuggestItem.event, this._onFireCommand = new Ze(), this.onFireCommand = this._onFireCommand.event, this.editor = t, this.model = r.createInstance(LEn, this.editor), this._selectors.register({
            priority: 0,
            select: (d, h, p) => this._memoryService.select(d, h, p)
          });
          const l = Yv.InsertMode.bindTo(i);
          l.set(t.getOption(123).insertMode), this._toDispose.add(this.model.onDidTrigger(() => l.set(t.getOption(123).insertMode))), this.widget = this._toDispose.add(new Fyt(Qr(t.getDomNode()), () => {
            const d = this._instantiationService.createInstance(aqe, this.editor);
            this._toDispose.add(d), this._toDispose.add(d.onDidSelect(_ => this._insertSuggestion(_, 0), this));
            const h = new SJp(this.editor, this._reactiveStorageService, d, this.model, _ => this._insertSuggestion(_, 2));
            this._toDispose.add(h);
            const p = Yv.MakesTextEdit.bindTo(this._contextKeyService),
              f = Yv.HasInsertAndReplaceRange.bindTo(this._contextKeyService),
              g = Yv.CanResolve.bindTo(this._contextKeyService);
            return this._toDispose.add(On(() => {
              p.reset(), f.reset(), g.reset();
            })), this._toDispose.add(d.onDidFocus(({
              item: _
            }) => {
              const b = this.editor.getPosition(),
                y = _.editStart.column,
                S = b.column;
              let k = !0;
              this.editor.getOption(1) === "smart" && this.model.state === 2 && !_.completion.additionalTextEdits && !(_.completion.insertTextRules & 4) && S - y === _.completion.insertText.length && (k = this.editor.getModel().getValueInRange({
                startLineNumber: b.lineNumber,
                startColumn: y,
                endLineNumber: b.lineNumber,
                endColumn: S
              }) !== _.completion.insertText), p.set(k), f.set(!rr.equals(_.editInsertEnd, _.editReplaceEnd)), g.set(!!_.provider.resolveCompletionItem || !!_.completion.documentation || _.completion.detail !== _.completion.label);
            })), this._toDispose.add(d.onDetailsKeyDown(_ => {
              if (_.toKeyCodeChord().equals(new eoe(!0, !1, !1, !1, Xe.KeyC)) || vr && _.toKeyCodeChord().equals(new eoe(!1, !1, !1, !0, Xe.KeyC))) {
                _.stopPropagation();
                return;
              }
              _.toKeyCodeChord().isModifierKey() || this.editor.focus();
            })), d;
          })), this._overtypingCapturer = this._toDispose.add(new Fyt(Qr(t.getDomNode()), () => this._toDispose.add(new EJp(this.editor, this.model)))), this._alternatives = this._toDispose.add(new Fyt(Qr(t.getDomNode()), () => this._toDispose.add(new RFe(this.editor, this._contextKeyService)))), this._toDispose.add(r.createInstance(lqt, t)), this._toDispose.add(this.model.onDidTrigger(d => {
            this.widget.value.showTriggered(d.auto, d.shy ? 250 : 50), this._lineSuffix.value = new BJp(this.editor.getModel(), d.position);
          })), this._toDispose.add(this.model.onDidSuggest(d => {
            if (d.triggerOptions.shy) return;
            let h = -1;
            for (const f of this._selectors.itemsOrderedByPriorityDesc) if (h = f.select(this.editor.getModel(), this.editor.getPosition(), d.completionModel.items), h !== -1) break;
            if (h === -1 && (h = 0), this.model.state === 0) return;
            let p = !1;
            if (d.triggerOptions.auto) {
              const f = this.editor.getOption(123);
              f.selectionMode === "never" || f.selectionMode === "always" ? p = f.selectionMode === "never" : f.selectionMode === "whenTriggerCharacter" ? p = d.triggerOptions.triggerKind !== 1 : f.selectionMode === "whenQuickSuggestion" && (p = d.triggerOptions.triggerKind === 1 && !d.triggerOptions.refilter);
            }
            this.widget.value.showSuggestions(d.completionModel, h, d.isFrozen, d.triggerOptions.auto, p);
          })), this._toDispose.add(this.model.onDidCancel(d => {
            this._lineSuffix.clear(), d.retrigger || this.widget.value.hideWidget();
          })), this._toDispose.add(this.editor.onDidBlurEditorWidget(() => {
            FJp || (this.model.cancel(), this.model.clear());
          }));
          const c = Yv.AcceptSuggestionsOnEnter.bindTo(i),
            u = () => {
              const d = this.editor.getOption(1);
              c.set(d === "on" || d === "smart");
            };
          this._toDispose.add(this.editor.onDidChangeConfiguration(() => u())), u();
        }
        static get(t) {
          return t.getContribution(oX.ID);
        }
        dispose() {
          this._alternatives.dispose(), this._toDispose.dispose(), this.widget.dispose(), this.model.dispose(), this._lineSuffix.dispose(), this._onWillInsertSuggestItem.dispose();
        }
        _insertSuggestion(t, e) {
          if (!t || !t.item) {
            this._alternatives.value.reset(), this.model.cancel(), this.model.clear();
            return;
          }
          if (!this.editor.hasModel()) return;
          const n = $x.get(this.editor);
          if (!n) return;
          this._onWillInsertSuggestItem.fire({
            item: t.item
          });
          const i = this.editor.getModel(),
            r = i.getAlternativeVersionId(),
            {
              item: s
            } = t,
            o = [],
            a = new Al();
          e & 1 || this.editor.pushUndoStop();
          const l = this.getOverwriteInfo(s, !!(e & 8));
          this._memoryService.memorize(i, this.editor.getPosition(), s);
          const c = s.isResolved;
          let u = -1,
            d = -1;
          if (Array.isArray(s.completion.additionalTextEdits)) {
            this.model.cancel();
            const p = Bnt.capture(this.editor);
            this.editor.executeEdits("suggestController.additionalTextEdits.sync", s.completion.additionalTextEdits.map(f => {
              let g = zt.lift(f.range);
              if (g.startLineNumber === s.position.lineNumber && g.startColumn > s.position.column) {
                const _ = this.editor.getPosition().column - s.position.column,
                  b = _,
                  y = zt.spansMultipleLines(g) ? 0 : _;
                g = new zt(g.startLineNumber, g.startColumn + b, g.endLineNumber, g.endColumn + y);
              }
              return Ak.replaceMove(g, f.text);
            })), p.restoreRelativeVerticalPositionOfCursor(this.editor);
          } else if (!c) {
            const p = new eT();
            let f;
            const g = i.onDidChangeContent(S => {
                if (S.isFlush) {
                  a.cancel(), g.dispose();
                  return;
                }
                for (const k of S.changes) {
                  const w = zt.getEndPosition(k.range);
                  (!f || rr.isBefore(w, f)) && (f = w);
                }
              }),
              _ = e;
            e |= 2;
            let b = !1;
            const y = this.editor.onWillType(() => {
              y.dispose(), b = !0, _ & 2 || this.editor.pushUndoStop();
            });
            o.push(s.resolve(a.token).then(() => {
              if (!s.completion.additionalTextEdits || a.token.isCancellationRequested) return;
              if (f && s.completion.additionalTextEdits.some(k => rr.isBefore(f, zt.getStartPosition(k.range)))) return !1;
              b && this.editor.pushUndoStop();
              const S = Bnt.capture(this.editor);
              return this.editor.executeEdits("suggestController.additionalTextEdits.async", s.completion.additionalTextEdits.map(k => Ak.replaceMove(zt.lift(k.range), k.text))), S.restoreRelativeVerticalPositionOfCursor(this.editor), (b || !(_ & 2)) && this.editor.pushUndoStop(), !0;
            }).then(S => {
              this._logService.trace("[suggest] async resolving of edits DONE (ms, applied?)", p.elapsed(), S), d = S === !0 ? 1 : S === !1 ? 0 : -2;
            }).finally(() => {
              g.dispose(), y.dispose();
            }));
          }
          let {
            insertText: h
          } = s.completion;
          if (s.completion.insertTextRules & 4 || (h = T0e.escape(h)), this.model.cancel(), n.insert(h, {
            overwriteBefore: l.overwriteBefore,
            overwriteAfter: l.overwriteAfter,
            undoStopBefore: !1,
            undoStopAfter: !1,
            adjustWhitespace: !(s.completion.insertTextRules & 1),
            clipboardText: t.model.clipboardText,
            overtypingCapturer: this._overtypingCapturer.value
          }), e & 2 || this.editor.pushUndoStop(), s.completion.command) if (s.completion.command.id === JXr.id) this.model.trigger({
            auto: !0,
            retrigger: !0
          });else {
            this._onFireCommand.fire(s.completion.command);
            const p = new eT();
            o.push(this._commandService.executeCommand(s.completion.command.id, ...(s.completion.command.arguments ? [...s.completion.command.arguments] : [])).catch(f => {
              s.completion.extensionId ? aP(f) : Sr(f);
            }).finally(() => {
              u = p.elapsed();
            }));
          }
          e & 4 && this._alternatives.value.set(t, p => {
            for (a.cancel(); i.canUndo();) {
              r !== i.getAlternativeVersionId() && i.undo(), this._insertSuggestion(p, 3 | (e & 8 ? 8 : 0));
              break;
            }
          }), this._alertCompletionItem(s), Promise.all(o).finally(() => {
            this.model.clear(), a.dispose();
          });
        }
        getOverwriteInfo(t, e) {
          Gv(this.editor.hasModel());
          let n = this.editor.getOption(123).insertMode === "replace";
          e && (n = !n);
          const i = t.position.column - t.editStart.column,
            r = (n ? t.editReplaceEnd.column : t.editInsertEnd.column) - t.position.column,
            s = this.editor.getPosition().column - t.position.column,
            o = this._lineSuffix.value ? this._lineSuffix.value.delta(this.editor.getPosition()) : 0;
          return {
            overwriteBefore: i + s,
            overwriteAfter: r + o
          };
        }
        _alertCompletionItem(t) {
          if (TC(t.completion.additionalTextEdits)) {
            const e = D(1597, null, t.textLabel, t.completion.additionalTextEdits.length);
            R8(e);
          }
        }
        triggerSuggest(t, e, n) {
          this.editor.hasModel() && (this.model.trigger({
            auto: e ?? !1,
            completionOptions: {
              providerFilter: t,
              kindFilter: n ? new Set() : void 0
            }
          }), this.editor.revealPosition(this.editor.getPosition(), 0), this.editor.focus());
        }
        triggerSuggestAndAcceptBest(t) {
          if (!this.editor.hasModel()) return;
          const e = this.editor.getPosition(),
            n = () => {
              e.equals(this.editor.getPosition()) && this._commandService.executeCommand(t.fallback);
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
          sn.once(this.model.onDidTrigger)(r => {
            const s = [];
            sn.any(this.model.onDidTrigger, this.model.onDidCancel)(() => {
              Bc(s), n();
            }, void 0, s), this.model.onDidSuggest(({
              completionModel: o
            }) => {
              if (Bc(s), o.items.length === 0) {
                n();
                return;
              }
              const a = this._memoryService.select(this.editor.getModel(), this.editor.getPosition(), o.items),
                l = o.items[a];
              if (!i(l)) {
                n();
                return;
              }
              this.editor.pushUndoStop(), this._insertSuggestion({
                index: a,
                item: l,
                model: o
              }, 7);
            }, void 0, s);
          }), this.model.trigger({
            auto: !1,
            shy: !0
          }), this.editor.revealPosition(e, 0), this.editor.focus();
        }
        acceptSelectedSuggestion(t, e) {
          const n = this.widget.value.getFocusedItem();
          let i = 0;
          t && (i |= 4), e && (i |= 8), this._insertSuggestion(n, i);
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
        registerSelector(t) {
          return this._selectors.register(t);
        }
      }, oX.ID = "editor.contrib.suggestController", oX = Ae([F(1, x0i), F(2, sr), F(3, Dr), F(4, _n), F(5, Ni), F(6, ia), F(7, Ov)], oX), UJp = class {
        constructor(t) {
          this.prioritySelector = t, this._items = new Array();
        }
        register(t) {
          if (this._items.indexOf(t) !== -1) throw new Error("Value is already registered");
          return this._items.push(t), this._items.sort((e, n) => this.prioritySelector(n) - this.prioritySelector(e)), {
            dispose: () => {
              const e = this._items.indexOf(t);
              e >= 0 && this._items.splice(e, 1);
            }
          };
        }
        get itemsOrderedByPriorityDesc() {
          return this._items;
        }
      }, KUa = class ody extends xu {
        constructor() {
          super({
            id: ody.id,
            label: xt(1605, "Trigger Suggest"),
            precondition: ft.and(ui.writable, ui.hasCompletionItemProvider, Yv.Visible.toNegated()),
            kbOpts: {
              kbExpr: ZXr,
              primary: dt.CtrlCmd | Xe.Space,
              secondary: [dt.CtrlCmd | Xe.KeyI],
              mac: {
                primary: dt.WinCtrl | Xe.Space,
                secondary: [dt.Alt | Xe.Escape, dt.CtrlCmd | Xe.KeyI]
              },
              weight: 100
            }
          });
        }
        run(e, n, i) {
          const r = oX.get(n);
          if (!r) return;
          let s;
          i && typeof i == "object" && i.auto === !0 && (s = !0), r.triggerSuggest(void 0, s, void 0);
        }
      }, KUa.id = "editor.action.triggerSuggest", JXr = KUa, nv(oX.ID, oX, 2), Il(JXr), cpe = 190, oJ = Uj.bindToContribution(oX.get), Zc(new oJ({
        id: "acceptSelectedSuggestion",
        precondition: ft.and(Yv.Visible, Yv.HasFocusedSuggestion),
        handler(t) {
          t.acceptSelectedSuggestion(!0, !1);
        },
        kbOpts: [{
          primary: Xe.Tab,
          kbExpr: ft.and(Yv.Visible, ui.textInputFocus),
          weight: cpe
        }, {
          primary: Xe.Enter,
          kbExpr: ft.and(Yv.Visible, ui.textInputFocus, Yv.AcceptSuggestionsOnEnter, Yv.MakesTextEdit),
          weight: cpe
        }],
        menuOpts: [{
          menuId: got,
          title: D(1598, null),
          group: "left",
          order: 1,
          when: Yv.HasInsertAndReplaceRange.toNegated()
        }, {
          menuId: got,
          title: D(1599, null),
          group: "left",
          order: 1,
          when: ft.and(Yv.HasInsertAndReplaceRange, Yv.InsertMode.isEqualTo("insert"))
        }, {
          menuId: got,
          title: D(1600, null),
          group: "left",
          order: 1,
          when: ft.and(Yv.HasInsertAndReplaceRange, Yv.InsertMode.isEqualTo("replace"))
        }]
      })), Zc(new oJ({
        id: "acceptAlternativeSelectedSuggestion",
        precondition: ft.and(Yv.Visible, ui.textInputFocus, Yv.HasFocusedSuggestion),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: dt.Shift | Xe.Enter,
          secondary: [dt.Shift | Xe.Tab]
        },
        handler(t) {
          t.acceptSelectedSuggestion(!1, !0);
        },
        menuOpts: [{
          menuId: got,
          group: "left",
          order: 2,
          when: ft.and(Yv.HasInsertAndReplaceRange, Yv.InsertMode.isEqualTo("insert")),
          title: D(1601, null)
        }, {
          menuId: got,
          group: "left",
          order: 2,
          when: ft.and(Yv.HasInsertAndReplaceRange, Yv.InsertMode.isEqualTo("replace")),
          title: D(1602, null)
        }]
      })), us.registerCommandAlias("acceptSelectedSuggestionOnEnter", "acceptSelectedSuggestion"), Zc(new oJ({
        id: "hideSuggestWidget",
        precondition: Yv.Visible,
        handler: t => t.cancelSuggestWidget(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: Xe.Escape,
          secondary: [dt.Shift | Xe.Escape]
        }
      })), Zc(new oJ({
        id: "selectNextSuggestion",
        precondition: ft.and(Yv.Visible, ft.or(Yv.MultipleSuggestions, Yv.HasFocusedSuggestion.negate())),
        handler: t => t.selectNextSuggestion(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: Xe.DownArrow,
          secondary: [dt.CtrlCmd | Xe.DownArrow],
          mac: {
            primary: Xe.DownArrow,
            secondary: [dt.CtrlCmd | Xe.DownArrow, dt.WinCtrl | Xe.KeyN]
          }
        }
      })), Zc(new oJ({
        id: "selectNextPageSuggestion",
        precondition: ft.and(Yv.Visible, ft.or(Yv.MultipleSuggestions, Yv.HasFocusedSuggestion.negate())),
        handler: t => t.selectNextPageSuggestion(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: Xe.PageDown,
          secondary: [dt.CtrlCmd | Xe.PageDown]
        }
      })), Zc(new oJ({
        id: "selectLastSuggestion",
        precondition: ft.and(Yv.Visible, ft.or(Yv.MultipleSuggestions, Yv.HasFocusedSuggestion.negate())),
        handler: t => t.selectLastSuggestion()
      })), Zc(new oJ({
        id: "selectPrevSuggestion",
        precondition: ft.and(Yv.Visible, ft.or(Yv.MultipleSuggestions, Yv.HasFocusedSuggestion.negate())),
        handler: t => t.selectPrevSuggestion(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: Xe.UpArrow,
          secondary: [dt.CtrlCmd | Xe.UpArrow],
          mac: {
            primary: Xe.UpArrow,
            secondary: [dt.CtrlCmd | Xe.UpArrow, dt.WinCtrl | Xe.KeyP]
          }
        }
      })), Zc(new oJ({
        id: "selectPrevPageSuggestion",
        precondition: ft.and(Yv.Visible, ft.or(Yv.MultipleSuggestions, Yv.HasFocusedSuggestion.negate())),
        handler: t => t.selectPrevPageSuggestion(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: Xe.PageUp,
          secondary: [dt.CtrlCmd | Xe.PageUp]
        }
      })), Zc(new oJ({
        id: "selectFirstSuggestion",
        precondition: ft.and(Yv.Visible, ft.or(Yv.MultipleSuggestions, Yv.HasFocusedSuggestion.negate())),
        handler: t => t.selectFirstSuggestion()
      })), Zc(new oJ({
        id: "focusSuggestion",
        precondition: ft.and(Yv.Visible, Yv.HasFocusedSuggestion.negate()),
        handler: t => t.focusSuggestion(),
        kbOpts: {
          weight: cpe,
          kbExpr: ZXr,
          primary: dt.CtrlCmd | Xe.Space,
          secondary: [dt.CtrlCmd | Xe.KeyI],
          mac: {
            primary: dt.WinCtrl | Xe.Space,
            secondary: [dt.CtrlCmd | Xe.KeyI]
          }
        }
      })), Zc(new oJ({
        id: "focusAndAcceptSuggestion",
        precondition: ft.and(Yv.Visible, Yv.HasFocusedSuggestion.negate()),
        handler: t => {
          t.focusSuggestion(), t.acceptSelectedSuggestion(!0, !1);
        }
      })), Zc(new oJ({
        id: "toggleSuggestionDetails",
        precondition: ft.and(Yv.Visible, Yv.HasFocusedSuggestion),
        handler: t => t.toggleSuggestionDetails(),
        kbOpts: {
          weight: cpe,
          kbExpr: ZXr,
          primary: dt.CtrlCmd | Xe.Space,
          secondary: [dt.CtrlCmd | Xe.KeyI],
          mac: {
            primary: dt.WinCtrl | Xe.Space,
            secondary: [dt.CtrlCmd | Xe.KeyI]
          }
        },
        menuOpts: [{
          menuId: got,
          group: "right",
          order: 1,
          when: ft.and(Yv.DetailsVisible, Yv.CanResolve),
          title: D(1603, null)
        }, {
          menuId: got,
          group: "right",
          order: 1,
          when: ft.and(Yv.DetailsVisible.toNegated(), Yv.CanResolve),
          title: D(1604, null)
        }]
      })), Zc(new oJ({
        id: "toggleExplainMode",
        precondition: Yv.Visible,
        handler: t => t.toggleExplainMode(),
        kbOpts: {
          weight: 100,
          primary: dt.CtrlCmd | Xe.Slash
        }
      })), Zc(new oJ({
        id: "toggleSuggestionFocus",
        precondition: Yv.Visible,
        handler: t => t.toggleSuggestionFocus(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: dt.CtrlCmd | dt.Alt | Xe.Space,
          mac: {
            primary: dt.WinCtrl | dt.Alt | Xe.Space
          }
        }
      })), Zc(new oJ({
        id: "insertBestCompletion",
        precondition: ft.and(ui.textInputFocus, ft.equals("config.editor.tabCompletion", "on"), lqt.AtEnd, Yv.Visible.toNegated(), RFe.OtherSuggestions.toNegated(), $x.InSnippetMode.toNegated()),
        handler: (t, e) => {
          t.triggerSuggestAndAcceptBest(Sg(e) ? {
            fallback: "tab",
            ...e
          } : {
            fallback: "tab"
          });
        },
        kbOpts: {
          weight: cpe,
          primary: Xe.Tab
        }
      })), Zc(new oJ({
        id: "insertNextSuggestion",
        precondition: ft.and(ui.textInputFocus, ft.equals("config.editor.tabCompletion", "on"), RFe.OtherSuggestions, Yv.Visible.toNegated(), $x.InSnippetMode.toNegated()),
        handler: t => t.acceptNextSuggestion(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: Xe.Tab
        }
      })), Zc(new oJ({
        id: "insertPrevSuggestion",
        precondition: ft.and(ui.textInputFocus, ft.equals("config.editor.tabCompletion", "on"), RFe.OtherSuggestions, Yv.Visible.toNegated(), $x.InSnippetMode.toNegated()),
        handler: t => t.acceptPrevSuggestion(),
        kbOpts: {
          weight: cpe,
          kbExpr: ui.textInputFocus,
          primary: dt.Shift | Xe.Tab
        }
      })), Il(class extends xu {
        constructor() {
          super({
            id: "editor.action.resetSuggestSize",
            label: xt(1606, "Reset Suggest Widget Size"),
            precondition: void 0
          });
        }
        run(t, e) {
          oX.get(e)?.resetWidgetSize();
        }
      });
    }
  }),
  kvk = L({
    "ghostTextView.css"() {}
  })