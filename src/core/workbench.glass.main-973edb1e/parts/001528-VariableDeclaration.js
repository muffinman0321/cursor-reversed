var cCt = L({
    "goToSymbol.js"() {
      "use strict";

      E(), ho(), fo(), bi(), Yi(), Fd(), Bf(), uSt(), g_(), i9t(), ihe("_executeDefinitionProvider", (t, e, n) => {
        const i = t.get(Dd),
          r = mot(i.definitionProvider, e, n, !1, Qs.None);
        return EFe(() => r);
      }), ihe("_executeDefinitionProvider_recursive", (t, e, n) => {
        const i = t.get(Dd),
          r = mot(i.definitionProvider, e, n, !0, Qs.None);
        return EFe(() => r);
      }), ihe("_executeTypeDefinitionProvider", (t, e, n) => {
        const i = t.get(Dd),
          r = gXr(i.typeDefinitionProvider, e, n, !1, Qs.None);
        return EFe(() => r);
      }), ihe("_executeTypeDefinitionProvider_recursive", (t, e, n) => {
        const i = t.get(Dd),
          r = gXr(i.typeDefinitionProvider, e, n, !0, Qs.None);
        return EFe(() => r);
      }), ihe("_executeDeclarationProvider", (t, e, n) => {
        const i = t.get(Dd),
          r = N8a(i.declarationProvider, e, n, !1, Qs.None);
        return EFe(() => r);
      }), ihe("_executeDeclarationProvider_recursive", (t, e, n) => {
        const i = t.get(Dd),
          r = N8a(i.declarationProvider, e, n, !0, Qs.None);
        return EFe(() => r);
      }), ihe("_executeReferenceProvider", (t, e, n) => {
        const i = t.get(Dd),
          r = _En(i.referenceProvider, e, n, !1, !1, Qs.None);
        return EFe(() => r);
      }), ihe("_executeReferenceProvider_recursive", (t, e, n) => {
        const i = t.get(Dd),
          r = _En(i.referenceProvider, e, n, !1, !0, Qs.None);
        return EFe(() => r);
      }), ihe("_executeImplementationProvider", (t, e, n) => {
        const i = t.get(Dd),
          r = e0i(i.implementationProvider, e, n, !1, Qs.None);
        return EFe(() => r);
      }), ihe("_executeImplementationProvider_recursive", (t, e, n) => {
        const i = t.get(Dd),
          r = e0i(i.implementationProvider, e, n, !0, Qs.None);
        return EFe(() => r);
      });
    }
  }),
  t0i,
  n0i,
  i0i,
  vXr,
  _Xr,
  bXr,
  yXr,
  SXr,
  r0i,
  kXr,
  uCt,
  bEn,
  L8a,
  O8a,
  F8a,
  B8a,
  LQp,
  U8a = L({
    "goToCommands.js"() {
      "use strict";

      E(), gD(), Xn(), Oa(), Eo(), Sn(), M6e(), A0(), Fd(), lf(), A0e(), qc(), Js(), hf(), Ey(), M8a(), uSt(), Egk(), eui(), Yve(), Lt(), ss(), ds(), Vi(), kt(), Gs(), sb(), cCt(), Bf(), PT(), A_(), rp(), Gi.appendMenuItem(Nt.EditorContext, {
        submenu: Nt.EditorContextPeek,
        title: D(1176, null),
        group: "navigation",
        order: 100
      }), r0i = class edy {
        constructor(e, n) {
          this.model = e, this.position = n;
        }
        static is(e) {
          return !e || typeof e != "object" ? !1 : !!(e instanceof edy || rr.isIPosition(e.position) && e.model);
        }
      }, kXr = class Cft extends fP {
        static all() {
          return Cft._allSymbolNavigationCommands.values();
        }
        static _patchConfig(e) {
          const n = {
            ...e,
            f1: !0
          };
          if (n.menu) for (const i of ip.wrap(n.menu)) (i.id === Nt.EditorContext || i.id === Nt.EditorContextPeek) && (i.when = ft.and(e.precondition, i.when));
          return n;
        }
        constructor(e, n) {
          super(Cft._patchConfig(n)), this.configuration = e, Cft._allSymbolNavigationCommands.set(n.id, this);
        }
        runEditorCommand(e, n, i, r) {
          if (!n.hasModel()) return Promise.resolve(void 0);
          const s = e.get($r),
            o = e.get(Xu),
            a = e.get(Jte),
            l = e.get(Zki),
            c = e.get(Dd),
            u = e.get(_n),
            d = e.get(Mh),
            h = n.getModel(),
            p = n.getPosition(),
            f = r0i.is(i) ? i : new r0i(h, p),
            g = new RHe(n, 5),
            _ = performance.now(),
            b = QE(this._getLocationModel(c, f.model, f.position, g.token), g.token).then(async y => {
              if (!y || g.token.isCancellationRequested) return;
              R8(y.ariaMessage);
              let S;
              if (y.referenceAt(h.uri, p)) {
                const w = this._getAlternativeCommand(n);
                w !== void 0 && !Cft._activeAlternativeCommands.has(w) && Cft._allSymbolNavigationCommands.has(w) && (S = Cft._allSymbolNavigationCommands.get(w));
              }
              this.configuration.onlyGoToDefIfDefAndSingleResult && (S = null);
              const k = y.references.length;
              if (k === 0) {
                if (!this.configuration.muteMessage) {
                  const w = h.getWordAtPosition(p);
                  Rz.get(n)?.showMessage(this._getNoResultFoundMessage(w), p);
                }
              } else if (k === 1 && S) Cft._activeAlternativeCommands.add(this.desc.id), u.invokeFunction(w => S.runEditorCommand(w, n, i, r).finally(() => {
                Cft._activeAlternativeCommands.delete(this.desc.id);
              }));else return this._onResult(o, l, d, n, y, _, r);
            }, y => {
              s.error(y);
            }).finally(() => {
              g.dispose();
            });
          return a.showWhile(b, 250), b;
        }
        async _onResult(e, n, i, r, s, o, a) {
          const l = this._getGoToPreference(r);
          if (!(r instanceof Kve) && (this.configuration.openInPeek || l === "peek" && s.references.length > 1)) {
            const c = performance.now() - o;
            i.distribution({
              stat: "editor.goToSymbol.duration",
              value: c,
              tags: {
                type: this.desc.id,
                outcome: "peek"
              }
            }), this._openInPeek(r, s, a);
          } else {
            const c = s.firstReference(),
              u = s.references.length > 1 && l === "gotoAndPeek",
              d = performance.now() - o;
            i.distribution({
              stat: "editor.goToSymbol.duration",
              value: d,
              tags: {
                type: this.desc.id,
                outcome: u ? "gotoAndPeek" : "goto"
              }
            });
            const h = await this._openReference(r, e, c, this.configuration.openToSide, !u);
            u && h ? this._openInPeek(h, s, a) : s.dispose(), l === "goto" && n.put(c);
          }
        }
        async _openReference(e, n, i, r, s) {
          let o;
          if (ph1(i) && (o = i.targetSelectionRange), o || (o = i.range), !o) return;
          const a = await n.openCodeEditor({
            resource: i.uri,
            options: {
              selection: zt.collapseToStart(o),
              selectionRevealType: 3,
              selectionSource: "code.jump"
            }
          }, e, r);
          if (a) {
            if (s) {
              const l = a.getModel(),
                c = a.createDecorationsCollection([{
                  range: o,
                  options: {
                    description: "symbol-navigate-action-highlight",
                    className: "symbolHighlight"
                  }
                }]);
              setTimeout(() => {
                a.getModel() === l && c.clear();
              }, 350);
            }
            return a;
          }
        }
        _openInPeek(e, n, i) {
          const r = Z2e.get(e);
          r && e.hasModel() ? r.toggleWidget(i ?? e.getSelection(), XE(s => Promise.resolve(n)), this.configuration.openInPeek) : n.dispose();
        }
      }, kXr._allSymbolNavigationCommands = new Map(), kXr._activeAlternativeCommands = new Set(), uCt = kXr, bEn = class extends uCt {
        async _getLocationModel(t, e, n, i) {
          return new Zve(await mot(t.definitionProvider, e, n, !1, i), D(1177, null));
        }
        _getNoResultFoundMessage(t) {
          return t && t.word ? D(1178, null, t.word) : D(1179, null);
        }
        _getAlternativeCommand(t) {
          return t.getOption(60).alternativeDefinitionCommand;
        }
        _getGoToPreference(t) {
          return t.getOption(60).multipleDefinitions;
        }
      }, Ht((t0i = class extends bEn {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: t0i.id,
            title: {
              ...xt(1203, "Go to Definition"),
              mnemonicTitle: D(1180, null)
            },
            precondition: ui.hasDefinitionProvider,
            keybinding: [{
              when: ui.editorTextFocus,
              primary: Xe.F12,
              weight: 100
            }, {
              when: ft.and(ui.editorTextFocus, vve),
              primary: dt.CtrlCmd | Xe.F12,
              weight: 100
            }],
            menu: [{
              id: Nt.EditorContext,
              group: "navigation",
              order: 1.1
            }, {
              id: Nt.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 2
            }]
          }), us.registerCommandAlias("editor.action.goToDeclaration", t0i.id);
        }
      }, t0i.id = "editor.action.revealDefinition", t0i)), Ht((n0i = class extends bEn {
        constructor() {
          super({
            openToSide: !0,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: n0i.id,
            title: xt(1204, "Open Definition to the Side"),
            precondition: ft.and(ui.hasDefinitionProvider, ui.isInEmbeddedEditor.toNegated()),
            keybinding: [{
              when: ui.editorTextFocus,
              primary: Xl(wf, Xe.F12),
              mac: {
                primary: Xl(ag, Xe.F12)
              },
              weight: 100
            }, {
              when: ft.and(ui.editorTextFocus, vve),
              primary: Xl(wf, dt.CtrlCmd | Xe.F12),
              mac: {
                primary: Xl(ag, dt.CtrlCmd | Xe.F12)
              },
              weight: 100
            }]
          }), us.registerCommandAlias("editor.action.openDeclarationToTheSide", n0i.id);
        }
      }, n0i.id = "editor.action.revealDefinitionAside", n0i)), Ht((i0i = class extends bEn {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: i0i.id,
            title: xt(1205, "Peek Definition"),
            precondition: ft.and(ui.hasDefinitionProvider, qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated()),
            keybinding: {
              when: ui.editorTextFocus,
              primary: dt.Alt | Xe.F12,
              linux: {
                primary: dt.CtrlCmd | dt.Shift | Xe.F10
              },
              weight: 100
            },
            menu: {
              id: Nt.EditorContextPeek,
              group: "peek",
              order: 2
            }
          }), us.registerCommandAlias("editor.action.previewDeclaration", i0i.id);
        }
      }, i0i.id = "editor.action.peekDefinition", i0i)), L8a = class extends uCt {
        async _getLocationModel(t, e, n, i) {
          return new Zve(await N8a(t.declarationProvider, e, n, !1, i), D(1181, null));
        }
        _getNoResultFoundMessage(t) {
          return t && t.word ? D(1182, null, t.word) : D(1183, null);
        }
        _getAlternativeCommand(t) {
          return t.getOption(60).alternativeDeclarationCommand;
        }
        _getGoToPreference(t) {
          return t.getOption(60).multipleDeclarations;
        }
      }, Ht((vXr = class extends L8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: vXr.id,
            title: {
              ...xt(1206, "Go to Declaration"),
              mnemonicTitle: D(1184, null)
            },
            precondition: ft.and(ui.hasDeclarationProvider, ui.isInEmbeddedEditor.toNegated()),
            menu: [{
              id: Nt.EditorContext,
              group: "navigation",
              order: 1.3
            }, {
              id: Nt.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 3
            }]
          });
        }
        _getNoResultFoundMessage(t) {
          return t && t.word ? D(1185, null, t.word) : D(1186, null);
        }
      }, vXr.id = "editor.action.revealDeclaration", vXr)), Ht(class extends L8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: "editor.action.peekDeclaration",
            title: xt(1207, "Peek Declaration"),
            precondition: ft.and(ui.hasDeclarationProvider, qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated()),
            menu: {
              id: Nt.EditorContextPeek,
              group: "peek",
              order: 3
            }
          });
        }
      }), O8a = class extends uCt {
        async _getLocationModel(t, e, n, i) {
          return new Zve(await gXr(t.typeDefinitionProvider, e, n, !1, i), D(1187, null));
        }
        _getNoResultFoundMessage(t) {
          return t && t.word ? D(1188, null, t.word) : D(1189, null);
        }
        _getAlternativeCommand(t) {
          return t.getOption(60).alternativeTypeDefinitionCommand;
        }
        _getGoToPreference(t) {
          return t.getOption(60).multipleTypeDefinitions;
        }
      }, Ht((_Xr = class extends O8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: _Xr.ID,
            title: {
              ...xt(1208, "Go to Type Definition"),
              mnemonicTitle: D(1190, null)
            },
            precondition: ui.hasTypeDefinitionProvider,
            keybinding: {
              when: ui.editorTextFocus,
              primary: 0,
              weight: 100
            },
            menu: [{
              id: Nt.EditorContext,
              group: "navigation",
              order: 1.4
            }, {
              id: Nt.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 3
            }]
          });
        }
      }, _Xr.ID = "editor.action.goToTypeDefinition", _Xr)), Ht((bXr = class extends O8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: bXr.ID,
            title: xt(1209, "Peek Type Definition"),
            precondition: ft.and(ui.hasTypeDefinitionProvider, qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated()),
            menu: {
              id: Nt.EditorContextPeek,
              group: "peek",
              order: 4
            }
          });
        }
      }, bXr.ID = "editor.action.peekTypeDefinition", bXr)), F8a = class extends uCt {
        async _getLocationModel(t, e, n, i) {
          return new Zve(await e0i(t.implementationProvider, e, n, !1, i), D(1191, null));
        }
        _getNoResultFoundMessage(t) {
          return t && t.word ? D(1192, null, t.word) : D(1193, null);
        }
        _getAlternativeCommand(t) {
          return t.getOption(60).alternativeImplementationCommand;
        }
        _getGoToPreference(t) {
          return t.getOption(60).multipleImplementations;
        }
      }, Ht((yXr = class extends F8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: yXr.ID,
            title: {
              ...xt(1210, "Go to Implementations"),
              mnemonicTitle: D(1194, null)
            },
            precondition: ui.hasImplementationProvider,
            keybinding: {
              when: ui.editorTextFocus,
              primary: dt.CtrlCmd | Xe.F12,
              weight: 100
            },
            menu: [{
              id: Nt.EditorContext,
              group: "navigation",
              order: 1.45
            }, {
              id: Nt.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 4
            }]
          });
        }
      }, yXr.ID = "editor.action.goToImplementation", yXr)), Ht((SXr = class extends F8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: SXr.ID,
            title: xt(1211, "Peek Implementations"),
            precondition: ft.and(ui.hasImplementationProvider, qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated()),
            keybinding: {
              when: ui.editorTextFocus,
              primary: dt.CtrlCmd | dt.Shift | Xe.F12,
              weight: 100
            },
            menu: {
              id: Nt.EditorContextPeek,
              group: "peek",
              order: 5
            }
          });
        }
      }, SXr.ID = "editor.action.peekImplementation", SXr)), B8a = class extends uCt {
        _getNoResultFoundMessage(t) {
          return t ? D(1195, null, t.word) : D(1196, null);
        }
        _getAlternativeCommand(t) {
          return t.getOption(60).alternativeReferenceCommand;
        }
        _getGoToPreference(t) {
          return t.getOption(60).multipleReferences;
        }
      }, Ht(class extends B8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: "editor.action.goToReferences",
            title: {
              ...xt(1212, "Go to References"),
              mnemonicTitle: D(1197, null)
            },
            precondition: ft.and(ui.hasReferenceProvider, qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated()),
            keybinding: {
              when: ui.editorTextFocus,
              primary: dt.Shift | Xe.F12,
              weight: 100
            },
            menu: [{
              id: Nt.EditorContext,
              group: "navigation",
              order: 1.45
            }, {
              id: Nt.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 5
            }]
          });
        }
        async _getLocationModel(e, n, i, r) {
          return new Zve(await _En(e.referenceProvider, n, i, !0, !1, r), D(1198, null));
        }
      }), Ht(class extends B8a {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: "editor.action.referenceSearch.trigger",
            title: xt(1213, "Peek References"),
            precondition: ft.and(ui.hasReferenceProvider, qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated()),
            menu: {
              id: Nt.EditorContextPeek,
              group: "peek",
              order: 6
            }
          });
        }
        async _getLocationModel(e, n, i, r) {
          return new Zve(await _En(e.referenceProvider, n, i, !1, !1, r), D(1199, null));
        }
      }), LQp = class extends uCt {
        constructor(t, e, n) {
          super(t, {
            id: "editor.action.goToLocation",
            title: xt(1214, "Go to Any Symbol"),
            precondition: ft.and(qj.notInPeekEditor, ui.isInEmbeddedEditor.toNegated())
          }), this._references = e, this._gotoMultipleBehaviour = n;
        }
        async _getLocationModel(t, e, n, i) {
          return new Zve(this._references, D(1200, null));
        }
        _getNoResultFoundMessage(t) {
          return t && D(1201, null, t.word) || "";
        }
        _getGoToPreference(t) {
          return this._gotoMultipleBehaviour ?? t.getOption(60).multipleReferences;
        }
        _getAlternativeCommand() {}
      }, us.registerCommand({
        id: "editor.action.goToLocations",
        metadata: {
          description: "Go to locations from a position in a file",
          args: [{
            name: "uri",
            description: "The text document in which to start",
            constraint: st
          }, {
            name: "position",
            description: "The position at which to start",
            constraint: rr.isIPosition
          }, {
            name: "locations",
            description: "An array of locations.",
            constraint: Array
          }, {
            name: "multiple",
            description: "Define what to do when having multiple results, either `peek`, `gotoAndPeek`, or `goto`"
          }, {
            name: "noResultsMessage",
            description: "Human readable message that shows when locations is empty."
          }]
        },
        handler: async (t, e, n, i, r, s, o) => {
          Gv(st.isUri(e)), Gv(rr.isIPosition(n)), Gv(Array.isArray(i)), Gv(typeof r > "u" || typeof r == "string"), Gv(typeof o > "u" || typeof o == "boolean");
          const a = t.get(Xu),
            l = await a.openCodeEditor({
              resource: e
            }, a.getFocusedCodeEditor());
          if (Z1(l)) return l.setPosition(n), l.revealPositionInCenterIfOutsideViewport(n, 0), l.invokeWithinContext(c => {
            const u = new class extends LQp {
              _getNoResultFoundMessage(d) {
                return s || super._getNoResultFoundMessage(d);
              }
            }({
              muteMessage: !s,
              openInPeek: !!o,
              openToSide: !1
            }, i, r);
            c.get(_n).invokeFunction(u.run.bind(u), l);
          });
        }
      }), us.registerCommand({
        id: "editor.action.peekLocations",
        metadata: {
          description: "Peek locations from a position in a file",
          args: [{
            name: "uri",
            description: "The text document in which to start",
            constraint: st
          }, {
            name: "position",
            description: "The position at which to start",
            constraint: rr.isIPosition
          }, {
            name: "locations",
            description: "An array of locations.",
            constraint: Array
          }, {
            name: "multiple",
            description: "Define what to do when having multiple results, either `peek`, `gotoAndPeek`, or `goto`"
          }]
        },
        handler: async (t, e, n, i, r) => {
          t.get(sr).executeCommand("editor.action.goToLocations", e, n, i, r, void 0, !0);
        }
      }), us.registerCommand({
        id: "editor.action.findReferences",
        handler: (t, e, n) => {
          Gv(st.isUri(e)), Gv(rr.isIPosition(n));
          const i = t.get(Dd),
            r = t.get(Xu);
          return r.openCodeEditor({
            resource: e
          }, r.getFocusedCodeEditor()).then(s => {
            if (!Z1(s) || !s.hasModel()) return;
            const o = Z2e.get(s);
            if (!o) return;
            const a = XE(c => _En(i.referenceProvider, s.getModel(), rr.lift(n), !1, !1, c).then(u => new Zve(u, D(1202, null)))),
              l = new zt(n.lineNumber, n.column, n.lineNumber, n.column);
            return Promise.resolve(o.toggleWidget(l, a, !1));
          });
        }
      }), us.registerCommandAlias("editor.action.showReferences", "editor.action.peekLocations");
    }
  });
async function Igk(t, e, n, i) {
  const r = t.get(zh),
    s = t.get(Og),
    o = t.get(sr),
    a = t.get(_n),
    l = t.get($r);
  if (await i.item.resolve(Qs.None), !i.part.location) return;
  const c = i.part.location,
    u = [],
    d = new Set(Gi.getMenuItems(Nt.EditorContext).map(p => lnt(p) ? p.command.id : xi()));
  for (const p of uCt.all()) d.has(p.desc.id) && u.push(new rl(p.desc.id, cF.label(p.desc, {
    renderShortTitle: !0
  }), void 0, !0, async () => {
    const f = await r.createModelReference(c.uri);
    try {
      const g = new r0i(f.object.textEditorModel, zt.getStartPosition(c.range)),
        _ = i.item.anchor.range;
      await a.invokeFunction(p.runEditorCommand.bind(p), e, g, _);
    } finally {
      f.dispose();
    }
  }));
  if (i.part.command) {
    const {
      command: p
    } = i.part;
    u.push(new Qh()), u.push(new rl(p.id, p.title, void 0, !0, async () => {
      try {
        await o.executeCommand(p.id, ...(p.arguments ?? []));
      } catch (f) {
        l.notify({
          severity: ii.Error,
          source: i.item.provider.displayName,
          message: f
        });
      }
    }));
  }
  const h = e.getOption(132);
  s.showContextMenu({
    domForShadowRoot: h ? e.getDomNode() ?? void 0 : void 0,
    getAnchor: () => {
      const p = Ox(n);
      return {
        x: p.left,
        y: p.top + p.height + 8
      };
    },
    getActions: () => u,
    onHide: () => {
      e.focus();
    },
    autoSelectFirstItem: !0
  });
}
async function OQp(t, e, n, i) {
  var r = [];
  try {
    const a = t.get(zh),
      l = FQp(r, await a.createModelReference(i.uri));
    await n.invokeWithinContext(async c => {
      const u = e.hasSideBySideModifier,
        d = c.get(Dr),
        h = qj.inPeekEditor.getValue(d),
        p = !u && n.getOption(93) && !h;
      return new bEn({
        openToSide: u,
        openInPeek: p,
        muteMessage: !0
      }, {
        title: {
          value: "",
          original: ""
        },
        id: "",
        precondition: void 0
      }).run(c, new r0i(l.object.textEditorModel, zt.getStartPosition(i.range)), zt.lift(i.range));
    });
  } catch (a) {
    var s = a,
      o = !0;
  } finally {
    BQp(r, s, o);
  }
}
var j8a,
  $8a,
  FQp,
  BQp,
  UQp = L({
    "inlayHintsLocations.js"() {
      "use strict";

      E(), qn(), gu(), fo(), ta(), Js(), Pm(), U8a(), Yve(), ss(), ds(), Vi(), wg(), kt(), Gs(), j8a = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), $8a = t => {
        throw TypeError(t);
      }, FQp = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && $8a("Object expected");
          var i, r;
          n && (i = e[j8a("asyncDispose")]), i === void 0 && (i = e[j8a("dispose")], n && (r = i)), typeof i != "function" && $8a("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, BQp = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      };
    }
  });
function xgk(t) {
  return t.replace(/[ \t]/g, "\xA0");
}