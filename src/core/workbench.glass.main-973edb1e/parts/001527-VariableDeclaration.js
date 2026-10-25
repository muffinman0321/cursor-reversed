var lCt,
  Z2e,
  M8a = L({
    "referencesController.js"() {
      "use strict";

      E(), Xn(), bi(), Oa(), Ve(), lf(), qc(), Js(), Yve(), A0e(), Lt(), ds(), ur(), Vi(), kt(), NT(), g2(), Gs(), er(), uSt(), Tgk(), hf(), A_(), lCt = new pn("referenceSearchVisible", !1, D(1216, null)), Z2e = class {
        constructor(t, e, n, i, r, s, o, a) {
          this._defaultTreeKeyboardSupport = t, this._editor = e, this._editorService = i, this._notificationService = r, this._instantiationService = s, this._storageService = o, this._configurationService = a, this._disposables = new Pt(), this._requestIdPool = 0, this._ignoreModelChangeEvent = !1, this._referenceSearchVisible = lCt.bindTo(n);
        }
        static get(t) {
          return t.getContribution(Z2e.ID);
        }
        dispose() {
          this._referenceSearchVisible.reset(), this._disposables.dispose(), this._widget?.dispose(), this._model?.dispose(), this._widget = void 0, this._model = void 0;
        }
        getWidget() {
          return this._widget;
        }
        toggleWidget(t, e, n) {
          let i;
          if (this._widget && (i = this._widget.position), this.closeWidget(), i && t.containsPosition(i)) return;
          this._peekMode = n, this._referenceSearchVisible.set(!0), this._disposables.add(this._editor.onDidChangeModelLanguage(() => {
            this.closeWidget();
          })), this._disposables.add(this._editor.onDidChangeModel(() => {
            this._ignoreModelChangeEvent || this.closeWidget();
          }));
          const r = "peekViewLayout",
            s = DQp.fromJSON(this._storageService.get(r, 0, "{}"));
          this._widget = this._instantiationService.createInstance(hXr, this._editor, this._defaultTreeKeyboardSupport, s), this._widget.setTitle(D(1217, null)), this._widget.show(t), this._disposables.add(this._widget.onDidClose(() => {
            e.cancel(), this._widget ? (this._storageService.store(r, JSON.stringify(this._widget.layoutData), 0, 1), this._widget.isClosing || this.closeWidget(), this._widget = void 0) : this.closeWidget();
          })), this._disposables.add(this._widget.onDidSelectReference(a => {
            const {
              element: l,
              kind: c
            } = a;
            if (l) switch (c) {
              case "open":
                (a.source !== "editor" || !this._configurationService.getValue("editor.stablePeek")) && this.openReference(l, !1, !1);
                break;
              case "side":
                this.openReference(l, !0, !1);
                break;
              case "goto":
                n ? this._gotoReference(l, !0) : this.openReference(l, !1, !0);
                break;
            }
          }));
          const o = ++this._requestIdPool;
          e.then(a => {
            if (o !== this._requestIdPool || !this._widget) {
              a.dispose();
              return;
            }
            return this._model?.dispose(), this._model = a, this._widget.setModel(this._model).then(() => {
              if (this._widget && this._model && this._editor.hasModel()) {
                this._model.isEmpty ? this._widget.setMetaTitle("") : this._widget.setMetaTitle(D(1218, null, this._model.title, this._model.references.length));
                const l = this._editor.getModel().uri,
                  c = new rr(t.startLineNumber, t.startColumn),
                  u = this._model.nearestReference(l, c);
                if (u) return this._widget.setSelection(u).then(() => {
                  this._widget && this._editor.getOption(91) === "editor" && this._widget.focusOnPreviewEditor();
                });
              }
            });
          }, a => {
            this._notificationService.error(a);
          });
        }
        changeFocusBetweenPreviewAndReferences() {
          this._widget && (this._widget.isPreviewEditorFocused() ? this._widget.focusOnReferenceTree() : this._widget.focusOnPreviewEditor());
        }
        async goToNextOrPreviousReference(t) {
          if (!this._editor.hasModel() || !this._model || !this._widget) return;
          const e = this._widget.position;
          if (!e) return;
          const n = this._model.nearestReference(this._editor.getModel().uri, e);
          if (!n) return;
          const i = this._model.nextOrPreviousReference(n, t),
            r = this._editor.hasTextFocus(),
            s = this._widget.isPreviewEditorFocused();
          await this._widget.setSelection(i), await this._gotoReference(i, !1), r ? this._editor.focus() : this._widget && s && this._widget.focusOnPreviewEditor();
        }
        async revealReference(t) {
          !this._editor.hasModel() || !this._model || !this._widget || (await this._widget.revealReference(t));
        }
        closeWidget(t = !0) {
          this._widget?.dispose(), this._model?.dispose(), this._referenceSearchVisible.reset(), this._disposables.clear(), this._widget = void 0, this._model = void 0, t && this._editor.focus(), this._requestIdPool += 1;
        }
        _gotoReference(t, e) {
          this._widget?.hide(), this._ignoreModelChangeEvent = !0;
          const n = zt.lift(t.range).collapseToStart();
          return this._editorService.openCodeEditor({
            resource: t.uri,
            options: {
              selection: n,
              selectionSource: "code.jump",
              pinned: e
            }
          }, this._editor).then(i => {
            if (this._ignoreModelChangeEvent = !1, !i || !this._widget) {
              this.closeWidget();
              return;
            }
            if (this._editor === i) this._widget.show(n), this._widget.focusOnReferenceTree();else {
              const r = Z2e.get(i),
                s = this._model.clone();
              this.closeWidget(), i.focus(), r?.toggleWidget(n, XE(o => Promise.resolve(s)), this._peekMode ?? !1);
            }
          }, i => {
            this._ignoreModelChangeEvent = !1, Sr(i);
          });
        }
        openReference(t, e, n) {
          e || this.closeWidget();
          const {
            uri: i,
            range: r
          } = t;
          this._editorService.openCodeEditor({
            resource: i,
            options: {
              selection: r,
              selectionSource: "code.jump",
              pinned: n
            }
          }, this._editor, e);
        }
      }, Z2e.ID = "editor.contrib.referencesController", Z2e = Ae([F(2, Dr), F(3, Xu), F(4, $r), F(5, _n), F(6, yi), F(7, fi)], Z2e), Ga.registerCommandAndKeybindingRule({
        id: "togglePeekWidgetFocus",
        weight: 100,
        primary: Xl(wf, Xe.F2),
        mac: {
          primary: Xl(ag, Xe.F2)
        },
        when: ft.or(lCt, qj.inPeekEditor),
        handler(t) {
          tqt(t, e => {
            e.changeFocusBetweenPreviewAndReferences();
          });
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "goToNextReference",
        weight: 90,
        primary: Xe.F4,
        secondary: [Xe.F12],
        when: ft.or(lCt, qj.inPeekEditor),
        handler(t) {
          tqt(t, e => {
            e.goToNextOrPreviousReference(!0);
          });
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "goToPreviousReference",
        weight: 90,
        primary: dt.Shift | Xe.F4,
        secondary: [dt.Shift | Xe.F12],
        when: ft.or(lCt, qj.inPeekEditor),
        handler(t) {
          tqt(t, e => {
            e.goToNextOrPreviousReference(!1);
          });
        }
      }), us.registerCommandAlias("goToNextReferenceFromEmbeddedEditor", "goToNextReference"), us.registerCommandAlias("goToPreviousReferenceFromEmbeddedEditor", "goToPreviousReference"), us.registerCommandAlias("closeReferenceSearchEditor", "closeReferenceSearch"), us.registerCommand("closeReferenceSearch", t => tqt(t, e => e.closeWidget())), Ga.registerKeybindingRule({
        id: "closeReferenceSearch",
        weight: -1,
        primary: Xe.Escape,
        secondary: [dt.Shift | Xe.Escape],
        when: ft.and(qj.inPeekEditor, ft.not("config.editor.stablePeek"))
      }), Ga.registerKeybindingRule({
        id: "closeReferenceSearch",
        weight: 250,
        primary: Xe.Escape,
        secondary: [dt.Shift | Xe.Escape],
        when: ft.and(lCt, ft.not("config.editor.stablePeek"), ft.or(ui.editorTextFocus, uW.negate()))
      }), Ga.registerCommandAndKeybindingRule({
        id: "revealReference",
        weight: 200,
        primary: Xe.Enter,
        mac: {
          primary: Xe.Enter,
          secondary: [dt.CtrlCmd | Xe.DownArrow]
        },
        when: ft.and(lCt, GI, bui.negate(), yui.negate()),
        handler(t) {
          const n = t.get(pp).lastFocusedList?.getFocus();
          Array.isArray(n) && n[0] instanceof OHe && tqt(t, i => i.revealReference(n[0]));
        }
      }), Ga.registerCommandAndKeybindingRule({
        id: "openReferenceToSide",
        weight: 100,
        primary: dt.CtrlCmd | Xe.Enter,
        mac: {
          primary: dt.WinCtrl | Xe.Enter
        },
        when: ft.and(lCt, GI, bui.negate(), yui.negate()),
        handler(t) {
          const n = t.get(pp).lastFocusedList?.getFocus();
          Array.isArray(n) && n[0] instanceof OHe && tqt(t, i => i.openReference(n[0], !0, !0));
        }
      }), us.registerCommand("openReference", t => {
        const n = t.get(pp).lastFocusedList?.getFocus();
        Array.isArray(n) && n[0] instanceof OHe && tqt(t, i => i.openReference(n[0], !1, !0));
      });
    }
  }),
  pXr,
  Zki,
  mXr,
  fXr,
  Egk = L({
    "symbolNavigation.js"() {
      "use strict";

      E(), qt(), Oa(), Ve(), Rr(), Fd(), lf(), Js(), Lt(), Vi(), Un(), kt(), nu(), NT(), Gs(), pXr = new pn("hasSymbols", !1, D(1234, null)), Zki = Qn("ISymbolNavigationService"), mXr = class extends at {
        constructor(t, e, n, i) {
          super(), this._editorService = e, this._notificationService = n, this._keybindingService = i, this._currentModel = void 0, this._currentIdx = -1, this._currentState = this._register(new ei()), this._ignoreEditorChange = !1, this._ctxHasSymbols = pXr.bindTo(t);
        }
        reset() {
          this._ctxHasSymbols.reset(), this._currentState.clear(), this._currentMessage?.close(), this._currentModel = void 0, this._currentIdx = -1;
        }
        put(t) {
          const e = t.parent.parent;
          if (e.references.length <= 1) {
            this.reset();
            return;
          }
          this._currentModel = e, this._currentIdx = e.references.indexOf(t), this._ctxHasSymbols.set(!0), this._showMessage();
          const n = new fXr(this._editorService),
            i = n.onDidChange(r => {
              if (this._ignoreEditorChange) return;
              const s = this._editorService.getActiveCodeEditor();
              if (!s) return;
              const o = s.getModel(),
                a = s.getPosition();
              if (!o || !a) return;
              let l = !1,
                c = !1;
              for (const u of e.references) if (Xc(u.uri, o.uri)) l = !0, c = c || zt.containsPosition(u.range, a);else if (l) break;
              (!l || !c) && this.reset();
            });
          this._currentState.value = bS(n, i);
        }
        revealNext(t) {
          if (!this._currentModel) return Promise.resolve();
          this._currentIdx += 1, this._currentIdx %= this._currentModel.references.length;
          const e = this._currentModel.references[this._currentIdx];
          return this._showMessage(), this._ignoreEditorChange = !0, this._editorService.openCodeEditor({
            resource: e.uri,
            options: {
              selection: zt.collapseToStart(e.range),
              selectionRevealType: 3
            }
          }, t).finally(() => {
            this._ignoreEditorChange = !1;
          });
        }
        _showMessage() {
          this._currentMessage?.close();
          const t = this._keybindingService.lookupKeybinding("editor.gotoNextSymbolFromResult"),
            e = t ? D(1235, null, this._currentIdx + 1, this._currentModel.references.length, t.getLabel()) : D(1236, null, this._currentIdx + 1, this._currentModel.references.length);
          this._currentMessage = this._notificationService.status(e);
        }
      }, mXr = Ae([F(0, Dr), F(1, Xu), F(2, $r), F(3, Nl)], mXr), Cn(Zki, mXr, 1), Zc(new class extends Uj {
        constructor() {
          super({
            id: "editor.gotoNextSymbolFromResult",
            precondition: pXr,
            kbOpts: {
              weight: 100,
              primary: Xe.F12
            }
          });
        }
        runEditorCommand(t, e) {
          return t.get(Zki).revealNext(e);
        }
      }()), Ga.registerCommandAndKeybindingRule({
        id: "editor.gotoNextSymbolFromResult.cancel",
        weight: 100,
        when: pXr,
        primary: Xe.Escape,
        handler(t) {
          t.get(Zki).reset();
        }
      }), fXr = class {
        constructor(t) {
          this._listener = new Map(), this._disposables = new Pt(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._disposables.add(t.onCodeEditorRemove(this._onDidRemoveEditor, this)), this._disposables.add(t.onCodeEditorAdd(this._onDidAddEditor, this)), t.listCodeEditors().forEach(this._onDidAddEditor, this);
        }
        dispose() {
          this._disposables.dispose(), this._onDidChange.dispose(), Bc(this._listener.values());
        }
        _onDidAddEditor(t) {
          this._listener.set(t, bS(t.onDidChangeCursorPosition(e => this._onDidChange.fire({
            editor: t
          })), t.onDidChangeModelContent(e => this._onDidChange.fire({
            editor: t
          }))));
        }
        _onDidRemoveEditor(t) {
          this._listener.get(t)?.dispose(), this._listener.delete(t);
        }
      }, fXr = Ae([F(0, Xu)], fXr);
    }
  });
function D8a(t, e) {
  return e.uri.scheme === t.uri.scheme ? !0 : !Jet(e.uri, Mt.walkThroughSnippet, Mt.vscodeChatCodeBlock, Mt.vscodeChatCodeCompareBlock);
}
async function Jki(t, e, n, i, r) {
  const o = n.ordered(t, i).map(l => Promise.resolve(r(l, t, e)).then(void 0, c => {
      aP(c);
    })),
    a = await Promise.all(o);
  return xm(a.flat()).filter(l => D8a(t, l));
}
function mot(t, e, n, i, r) {
  return fAe(fA("gotoSymbol.getDefinitionsAtPosition"), () => Jki(e, n, t, i, (s, o, a) => s.provideDefinition(o, a, r)));
}
function N8a(t, e, n, i, r) {
  return fAe(fA("gotoSymbol.getDeclarationsAtPosition"), () => Jki(e, n, t, i, (s, o, a) => s.provideDeclaration(o, a, r)));
}
function e0i(t, e, n, i, r) {
  return fAe(fA("gotoSymbol.getImplementationsAtPosition"), () => Jki(e, n, t, i, (s, o, a) => s.provideImplementation(o, a, r)));
}
function gXr(t, e, n, i, r) {
  return Jki(e, n, t, i, (s, o, a) => s.provideTypeDefinition(o, a, r));
}
function _En(t, e, n, i, r, s) {
  return fAe(fA("gotoSymbol.getReferencesAtPosition"), () => Jki(e, n, t, r, async (o, a, l) => {
    const c = (await o.provideReferences(a, l, {
      includeDeclaration: !0
    }, s))?.filter(d => D8a(a, d));
    if (!i || !c || c.length !== 2) return c;
    const u = (await o.provideReferences(a, l, {
      includeDeclaration: !1
    }, s))?.filter(d => D8a(a, d));
    return u && u.length === 1 ? u : c;
  }));
}
async function EFe(t) {
  const e = await t(),
    n = new Zve(e, ""),
    i = n.references.map(r => r.link);
  return n.dispose(), i;
}