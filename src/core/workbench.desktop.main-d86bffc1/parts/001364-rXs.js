function rXs(e, t, n, i, r) {
  return Vfe(GT("gotoSymbol.getDeclarationsAtPosition"), () => mLn(t, n, e, i, (s, o, a) => s.provideDeclaration(o, a, r)));
}
function gLn(e, t, n, i, r) {
  return Vfe(GT("gotoSymbol.getImplementationsAtPosition"), () => mLn(t, n, e, i, (s, o, a) => s.provideImplementation(o, a, r)));
}
function fHi(e, t, n, i, r) {
  return mLn(t, n, e, i, (s, o, a) => s.provideTypeDefinition(o, a, r));
}
function EWt(e, t, n, i, r, s) {
  return Vfe(GT("gotoSymbol.getReferencesAtPosition"), () => mLn(t, n, e, r, async (o, a, c) => {
    const l = (await o.provideReferences(a, c, {
      includeDeclaration: !0
    }, s))?.filter(h => iXs(a, h));
    if (!i || !l || l.length !== 2) return l;
    const u = (await o.provideReferences(a, c, {
      includeDeclaration: !1
    }, s))?.filter(h => iXs(a, h));
    return u && u.length === 1 ? u : l;
  }));
}
async function Y1e(e) {
  const t = await e(),
    n = new GY(t, ""),
    i = n.references.map(r => r.link);
  return n.dispose(), i;
}
var Qkt = W({
    "goToSymbol.js"() {
      "use strict";

      I(), br(), Lr(), ii(), hi(), Cc(), Ih(), $Xe(), fv(), cgt(), yY("_executeDefinitionProvider", (e, t, n) => {
        const i = e.get(sl),
          r = s8e(i.definitionProvider, t, n, !1, ur.None);
        return Y1e(() => r);
      }), yY("_executeDefinitionProvider_recursive", (e, t, n) => {
        const i = e.get(sl),
          r = s8e(i.definitionProvider, t, n, !0, ur.None);
        return Y1e(() => r);
      }), yY("_executeTypeDefinitionProvider", (e, t, n) => {
        const i = e.get(sl),
          r = fHi(i.typeDefinitionProvider, t, n, !1, ur.None);
        return Y1e(() => r);
      }), yY("_executeTypeDefinitionProvider_recursive", (e, t, n) => {
        const i = e.get(sl),
          r = fHi(i.typeDefinitionProvider, t, n, !0, ur.None);
        return Y1e(() => r);
      }), yY("_executeDeclarationProvider", (e, t, n) => {
        const i = e.get(sl),
          r = rXs(i.declarationProvider, t, n, !1, ur.None);
        return Y1e(() => r);
      }), yY("_executeDeclarationProvider_recursive", (e, t, n) => {
        const i = e.get(sl),
          r = rXs(i.declarationProvider, t, n, !0, ur.None);
        return Y1e(() => r);
      }), yY("_executeReferenceProvider", (e, t, n) => {
        const i = e.get(sl),
          r = EWt(i.referenceProvider, t, n, !1, !1, ur.None);
        return Y1e(() => r);
      }), yY("_executeReferenceProvider_recursive", (e, t, n) => {
        const i = e.get(sl),
          r = EWt(i.referenceProvider, t, n, !1, !0, ur.None);
        return Y1e(() => r);
      }), yY("_executeImplementationProvider", (e, t, n) => {
        const i = e.get(sl),
          r = gLn(i.implementationProvider, t, n, !1, ur.None);
        return Y1e(() => r);
      }), yY("_executeImplementationProvider_recursive", (e, t, n) => {
        const i = e.get(sl),
          r = gLn(i.implementationProvider, t, n, !0, ur.None);
        return Y1e(() => r);
      });
    }
  }),
  sXs,
  yp,
  Tp = W({
    "metricsService.js"() {
      "use strict";

      I(), nt(), sXs = Zu("windowMetricsService"), yp = vn("metricsService");
    }
  }),
  fLn,
  vLn,
  _Ln,
  vHi,
  _Hi,
  bHi,
  yHi,
  SHi,
  bLn,
  kHi,
  o8e,
  IWt,
  oXs,
  aXs,
  cXs,
  lXs,
  r5u,
  wHi = W({
    "goToCommands.js"() {
      "use strict";

      I(), gS(), gn(), Hr(), Ir(), Qt(), wve(), Dv(), Cc(), kd(), E$(), ya(), rr(), wd(), Vp(), hHi(), $Xe(), Y8v(), IXe(), UU(), ut(), ni(), wi(), dn(), nt(), tr(), bp(), Qkt(), Ih(), Ag(), sf(), Tp(), Fn.appendMenuItem(Le.EditorContext, {
        submenu: Le.EditorContextPeek,
        title: k(1176, null),
        group: "navigation",
        order: 100
      }), bLn = class xXm {
        constructor(t, n) {
          this.model = t, this.position = n;
        }
        static is(t) {
          return !t || typeof t != "object" ? !1 : !!(t instanceof xXm || Yn.isIPosition(t.position) && t.model);
        }
      }, kHi = class hVe extends bx {
        static all() {
          return hVe._allSymbolNavigationCommands.values();
        }
        static _patchConfig(t) {
          const n = {
            ...t,
            f1: !0
          };
          if (n.menu) for (const i of ba.wrap(n.menu)) (i.id === Le.EditorContext || i.id === Le.EditorContextPeek) && (i.when = he.and(t.precondition, i.when));
          return n;
        }
        constructor(t, n) {
          super(hVe._patchConfig(n)), this.configuration = t, hVe._allSymbolNavigationCommands.set(n.id, this);
        }
        runEditorCommand(t, n, i, r) {
          if (!n.hasModel()) return Promise.resolve(void 0);
          const s = t.get(pi),
            o = t.get(ic),
            a = t.get(_2),
            c = t.get(pLn),
            l = t.get(sl),
            u = t.get(wt),
            h = t.get(yp),
            p = n.getModel(),
            g = n.getPosition(),
            f = bLn.is(i) ? i : new bLn(p, g),
            v = new zMe(n, 5),
            b = performance.now(),
            y = Pk(this._getLocationModel(l, f.model, f.position, v.token), v.token).then(async w => {
              if (!w || v.token.isCancellationRequested) return;
              Gy(w.ariaMessage);
              let E;
              if (w.referenceAt(p.uri, g)) {
                const A = this._getAlternativeCommand(n);
                A !== void 0 && !hVe._activeAlternativeCommands.has(A) && hVe._allSymbolNavigationCommands.has(A) && (E = hVe._allSymbolNavigationCommands.get(A));
              }
              this.configuration.onlyGoToDefIfDefAndSingleResult && (E = null);
              const x = w.references.length;
              if (x === 0) {
                if (!this.configuration.muteMessage) {
                  const A = p.getWordAtPosition(g);
                  y2.get(n)?.showMessage(this._getNoResultFoundMessage(A), g);
                }
              } else if (x === 1 && E) hVe._activeAlternativeCommands.add(this.desc.id), u.invokeFunction(A => E.runEditorCommand(A, n, i, r).finally(() => {
                hVe._activeAlternativeCommands.delete(this.desc.id);
              }));else return this._onResult(o, c, h, n, w, b, r);
            }, w => {
              s.error(w);
            }).finally(() => {
              v.dispose();
            });
          return a.showWhile(y, 250), y;
        }
        async _onResult(t, n, i, r, s, o, a) {
          const c = this._getGoToPreference(r);
          if (!(r instanceof M6) && (this.configuration.openInPeek || c === "peek" && s.references.length > 1)) {
            const l = performance.now() - o;
            i.distribution({
              stat: "editor.goToSymbol.duration",
              value: l,
              tags: {
                type: this.desc.id,
                outcome: "peek"
              }
            }), this._openInPeek(r, s, a);
          } else {
            const l = s.firstReference(),
              u = s.references.length > 1 && c === "gotoAndPeek",
              h = performance.now() - o;
            i.distribution({
              stat: "editor.goToSymbol.duration",
              value: h,
              tags: {
                type: this.desc.id,
                outcome: u ? "gotoAndPeek" : "goto"
              }
            });
            const p = await this._openReference(r, t, l, this.configuration.openToSide, !u);
            u && p ? this._openInPeek(p, s, a) : s.dispose(), c === "goto" && n.put(l);
          }
        }
        async _openReference(t, n, i, r, s) {
          let o;
          if (YWg(i) && (o = i.targetSelectionRange), o || (o = i.range), !o) return;
          const a = await n.openCodeEditor({
            resource: i.uri,
            options: {
              selection: _t.collapseToStart(o),
              selectionRevealType: 3,
              selectionSource: "code.jump"
            }
          }, t, r);
          if (a) {
            if (s) {
              const c = a.getModel(),
                l = a.createDecorationsCollection([{
                  range: o,
                  options: {
                    description: "symbol-navigate-action-highlight",
                    className: "symbolHighlight"
                  }
                }]);
              setTimeout(() => {
                a.getModel() === c && l.clear();
              }, 350);
            }
            return a;
          }
        }
        _openInPeek(t, n, i) {
          const r = uhe.get(t);
          r && t.hasModel() ? r.toggleWidget(i ?? t.getSelection(), Vb(s => Promise.resolve(n)), this.configuration.openInPeek) : n.dispose();
        }
      }, kHi._allSymbolNavigationCommands = new Map(), kHi._activeAlternativeCommands = new Set(), o8e = kHi, IWt = class extends o8e {
        async _getLocationModel(e, t, n, i) {
          return new GY(await s8e(e.definitionProvider, t, n, !1, i), k(1177, null));
        }
        _getNoResultFoundMessage(e) {
          return e && e.word ? k(1178, null, e.word) : k(1179, null);
        }
        _getAlternativeCommand(e) {
          return e.getOption(60).alternativeDefinitionCommand;
        }
        _getGoToPreference(e) {
          return e.getOption(60).multipleDefinitions;
        }
      }, Ye((fLn = class extends IWt {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: fLn.id,
            title: {
              ...De(1203, "Go to Definition"),
              mnemonicTitle: k(1180, null)
            },
            precondition: mn.hasDefinitionProvider,
            keybinding: [{
              when: mn.editorTextFocus,
              primary: ve.F12,
              weight: 100
            }, {
              when: he.and(mn.editorTextFocus, HV),
              primary: Me.CtrlCmd | ve.F12,
              weight: 100
            }],
            menu: [{
              id: Le.EditorContext,
              group: "navigation",
              order: 1.1
            }, {
              id: Le.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 2
            }]
          }), xi.registerCommandAlias("editor.action.goToDeclaration", fLn.id);
        }
      }, fLn.id = "editor.action.revealDefinition", fLn)), Ye((vLn = class extends IWt {
        constructor() {
          super({
            openToSide: !0,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: vLn.id,
            title: De(1204, "Open Definition to the Side"),
            precondition: he.and(mn.hasDefinitionProvider, mn.isInEmbeddedEditor.toNegated()),
            keybinding: [{
              when: mn.editorTextFocus,
              primary: Js(Pd, ve.F12),
              mac: {
                primary: Js(Th, ve.F12)
              },
              weight: 100
            }, {
              when: he.and(mn.editorTextFocus, HV),
              primary: Js(Pd, Me.CtrlCmd | ve.F12),
              mac: {
                primary: Js(Th, Me.CtrlCmd | ve.F12)
              },
              weight: 100
            }]
          }), xi.registerCommandAlias("editor.action.openDeclarationToTheSide", vLn.id);
        }
      }, vLn.id = "editor.action.revealDefinitionAside", vLn)), Ye((_Ln = class extends IWt {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: _Ln.id,
            title: De(1205, "Peek Definition"),
            precondition: he.and(mn.hasDefinitionProvider, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
            keybinding: {
              when: mn.editorTextFocus,
              primary: Me.Alt | ve.F12,
              linux: {
                primary: Me.CtrlCmd | Me.Shift | ve.F10
              },
              weight: 100
            },
            menu: {
              id: Le.EditorContextPeek,
              group: "peek",
              order: 2
            }
          }), xi.registerCommandAlias("editor.action.previewDeclaration", _Ln.id);
        }
      }, _Ln.id = "editor.action.peekDefinition", _Ln)), oXs = class extends o8e {
        async _getLocationModel(e, t, n, i) {
          return new GY(await rXs(e.declarationProvider, t, n, !1, i), k(1181, null));
        }
        _getNoResultFoundMessage(e) {
          return e && e.word ? k(1182, null, e.word) : k(1183, null);
        }
        _getAlternativeCommand(e) {
          return e.getOption(60).alternativeDeclarationCommand;
        }
        _getGoToPreference(e) {
          return e.getOption(60).multipleDeclarations;
        }
      }, Ye((vHi = class extends oXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: vHi.id,
            title: {
              ...De(1206, "Go to Declaration"),
              mnemonicTitle: k(1184, null)
            },
            precondition: he.and(mn.hasDeclarationProvider, mn.isInEmbeddedEditor.toNegated()),
            menu: [{
              id: Le.EditorContext,
              group: "navigation",
              order: 1.3
            }, {
              id: Le.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 3
            }]
          });
        }
        _getNoResultFoundMessage(e) {
          return e && e.word ? k(1185, null, e.word) : k(1186, null);
        }
      }, vHi.id = "editor.action.revealDeclaration", vHi)), Ye(class extends oXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: "editor.action.peekDeclaration",
            title: De(1207, "Peek Declaration"),
            precondition: he.and(mn.hasDeclarationProvider, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
            menu: {
              id: Le.EditorContextPeek,
              group: "peek",
              order: 3
            }
          });
        }
      }), aXs = class extends o8e {
        async _getLocationModel(e, t, n, i) {
          return new GY(await fHi(e.typeDefinitionProvider, t, n, !1, i), k(1187, null));
        }
        _getNoResultFoundMessage(e) {
          return e && e.word ? k(1188, null, e.word) : k(1189, null);
        }
        _getAlternativeCommand(e) {
          return e.getOption(60).alternativeTypeDefinitionCommand;
        }
        _getGoToPreference(e) {
          return e.getOption(60).multipleTypeDefinitions;
        }
      }, Ye((_Hi = class extends aXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: _Hi.ID,
            title: {
              ...De(1208, "Go to Type Definition"),
              mnemonicTitle: k(1190, null)
            },
            precondition: mn.hasTypeDefinitionProvider,
            keybinding: {
              when: mn.editorTextFocus,
              primary: 0,
              weight: 100
            },
            menu: [{
              id: Le.EditorContext,
              group: "navigation",
              order: 1.4
            }, {
              id: Le.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 3
            }]
          });
        }
      }, _Hi.ID = "editor.action.goToTypeDefinition", _Hi)), Ye((bHi = class extends aXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: bHi.ID,
            title: De(1209, "Peek Type Definition"),
            precondition: he.and(mn.hasTypeDefinitionProvider, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
            menu: {
              id: Le.EditorContextPeek,
              group: "peek",
              order: 4
            }
          });
        }
      }, bHi.ID = "editor.action.peekTypeDefinition", bHi)), cXs = class extends o8e {
        async _getLocationModel(e, t, n, i) {
          return new GY(await gLn(e.implementationProvider, t, n, !1, i), k(1191, null));
        }
        _getNoResultFoundMessage(e) {
          return e && e.word ? k(1192, null, e.word) : k(1193, null);
        }
        _getAlternativeCommand(e) {
          return e.getOption(60).alternativeImplementationCommand;
        }
        _getGoToPreference(e) {
          return e.getOption(60).multipleImplementations;
        }
      }, Ye((yHi = class extends cXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: yHi.ID,
            title: {
              ...De(1210, "Go to Implementations"),
              mnemonicTitle: k(1194, null)
            },
            precondition: mn.hasImplementationProvider,
            keybinding: {
              when: mn.editorTextFocus,
              primary: Me.CtrlCmd | ve.F12,
              weight: 100
            },
            menu: [{
              id: Le.EditorContext,
              group: "navigation",
              order: 1.45
            }, {
              id: Le.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 4
            }]
          });
        }
      }, yHi.ID = "editor.action.goToImplementation", yHi)), Ye((SHi = class extends cXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: SHi.ID,
            title: De(1211, "Peek Implementations"),
            precondition: he.and(mn.hasImplementationProvider, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
            keybinding: {
              when: mn.editorTextFocus,
              primary: Me.CtrlCmd | Me.Shift | ve.F12,
              weight: 100
            },
            menu: {
              id: Le.EditorContextPeek,
              group: "peek",
              order: 5
            }
          });
        }
      }, SHi.ID = "editor.action.peekImplementation", SHi)), lXs = class extends o8e {
        _getNoResultFoundMessage(e) {
          return e ? k(1195, null, e.word) : k(1196, null);
        }
        _getAlternativeCommand(e) {
          return e.getOption(60).alternativeReferenceCommand;
        }
        _getGoToPreference(e) {
          return e.getOption(60).multipleReferences;
        }
      }, Ye(class extends lXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !1,
            muteMessage: !1
          }, {
            id: "editor.action.goToReferences",
            title: {
              ...De(1212, "Go to References"),
              mnemonicTitle: k(1197, null)
            },
            precondition: he.and(mn.hasReferenceProvider, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
            keybinding: {
              when: mn.editorTextFocus,
              primary: Me.Shift | ve.F12,
              weight: 100
            },
            menu: [{
              id: Le.EditorContext,
              group: "navigation",
              order: 1.45
            }, {
              id: Le.MenubarGoMenu,
              precondition: null,
              group: "4_symbol_nav",
              order: 5
            }]
          });
        }
        async _getLocationModel(t, n, i, r) {
          return new GY(await EWt(t.referenceProvider, n, i, !0, !1, r), k(1198, null));
        }
      }), Ye(class extends lXs {
        constructor() {
          super({
            openToSide: !1,
            openInPeek: !0,
            muteMessage: !1
          }, {
            id: "editor.action.referenceSearch.trigger",
            title: De(1213, "Peek References"),
            precondition: he.and(mn.hasReferenceProvider, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
            menu: {
              id: Le.EditorContextPeek,
              group: "peek",
              order: 6
            }
          });
        }
        async _getLocationModel(t, n, i, r) {
          return new GY(await EWt(t.referenceProvider, n, i, !1, !1, r), k(1199, null));
        }
      }), r5u = class extends o8e {
        constructor(e, t, n) {
          super(e, {
            id: "editor.action.goToLocation",
            title: De(1214, "Go to Any Symbol"),
            precondition: he.and(rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated())
          }), this._references = t, this._gotoMultipleBehaviour = n;
        }
        async _getLocationModel(e, t, n, i) {
          return new GY(this._references, k(1200, null));
        }
        _getNoResultFoundMessage(e) {
          return e && k(1201, null, e.word) || "";
        }
        _getGoToPreference(e) {
          return this._gotoMultipleBehaviour ?? e.getOption(60).multipleReferences;
        }
        _getAlternativeCommand() {}
      }, xi.registerCommand({
        id: "editor.action.goToLocations",
        metadata: {
          description: "Go to locations from a position in a file",
          args: [{
            name: "uri",
            description: "The text document in which to start",
            constraint: Ae
          }, {
            name: "position",
            description: "The position at which to start",
            constraint: Yn.isIPosition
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
        handler: async (e, t, n, i, r, s, o) => {
          Pm(Ae.isUri(t)), Pm(Yn.isIPosition(n)), Pm(Array.isArray(i)), Pm(typeof r > "u" || typeof r == "string"), Pm(typeof o > "u" || typeof o == "boolean");
          const a = e.get(ic),
            c = await a.openCodeEditor({
              resource: t
            }, a.getFocusedCodeEditor());
          if (Wp(c)) return c.setPosition(n), c.revealPositionInCenterIfOutsideViewport(n, 0), c.invokeWithinContext(l => {
            const u = new class extends r5u {
              _getNoResultFoundMessage(h) {
                return s || super._getNoResultFoundMessage(h);
              }
            }({
              muteMessage: !s,
              openInPeek: !!o,
              openToSide: !1
            }, i, r);
            l.get(wt).invokeFunction(u.run.bind(u), c);
          });
        }
      }), xi.registerCommand({
        id: "editor.action.peekLocations",
        metadata: {
          description: "Peek locations from a position in a file",
          args: [{
            name: "uri",
            description: "The text document in which to start",
            constraint: Ae
          }, {
            name: "position",
            description: "The position at which to start",
            constraint: Yn.isIPosition
          }, {
            name: "locations",
            description: "An array of locations.",
            constraint: Array
          }, {
            name: "multiple",
            description: "Define what to do when having multiple results, either `peek`, `gotoAndPeek`, or `goto`"
          }]
        },
        handler: async (e, t, n, i, r) => {
          e.get(Wn).executeCommand("editor.action.goToLocations", t, n, i, r, void 0, !0);
        }
      }), xi.registerCommand({
        id: "editor.action.findReferences",
        handler: (e, t, n) => {
          Pm(Ae.isUri(t)), Pm(Yn.isIPosition(n));
          const i = e.get(sl),
            r = e.get(ic);
          return r.openCodeEditor({
            resource: t
          }, r.getFocusedCodeEditor()).then(s => {
            if (!Wp(s) || !s.hasModel()) return;
            const o = uhe.get(s);
            if (!o) return;
            const a = Vb(l => EWt(i.referenceProvider, s.getModel(), Yn.lift(n), !1, !1, l).then(u => new GY(u, k(1202, null)))),
              c = new _t(n.lineNumber, n.column, n.lineNumber, n.column);
            return Promise.resolve(o.toggleWidget(c, a, !1));
          });
        }
      }), xi.registerCommandAlias("editor.action.showReferences", "editor.action.peekLocations");
    }
  });
async function X8v(e, t, n, i) {
  const r = e.get(wc),
    s = e.get(Jo),
    o = e.get(Wn),
    a = e.get(wt),
    c = e.get(pi);
  if (await i.item.resolve(ur.None), !i.part.location) return;
  const l = i.part.location,
    u = [],
    h = new Set(Fn.getMenuItems(Le.EditorContext).map(g => $Ce(g) ? g.command.id : zn()));
  for (const g of o8e.all()) h.has(g.desc.id) && u.push(new dr(g.desc.id, iv.label(g.desc, {
    renderShortTitle: !0
  }), void 0, !0, async () => {
    const f = await r.createModelReference(l.uri);
    try {
      const v = new bLn(f.object.textEditorModel, _t.getStartPosition(l.range)),
        b = i.item.anchor.range;
      await a.invokeFunction(g.runEditorCommand.bind(g), t, v, b);
    } finally {
      f.dispose();
    }
  }));
  if (i.part.command) {
    const {
      command: g
    } = i.part;
    u.push(new Jc()), u.push(new dr(g.id, g.title, void 0, !0, async () => {
      try {
        await o.executeCommand(g.id, ...(g.arguments ?? []));
      } catch (f) {
        c.notify({
          severity: _i.Error,
          source: i.item.provider.displayName,
          message: f
        });
      }
    }));
  }
  const p = t.getOption(132);
  s.showContextMenu({
    domForShadowRoot: p ? t.getDomNode() ?? void 0 : void 0,
    getAnchor: () => {
      const g = Nk(n);
      return {
        x: g.left,
        y: g.top + g.height + 8
      };
    },
    getActions: () => u,
    onHide: () => {
      t.focus();
    },
    autoSelectFirstItem: !0
  });
}
async function s5u(e, t, n, i) {
  var r = [];
  try {
    const a = e.get(wc),
      c = o5u(r, await a.createModelReference(i.uri));
    await n.invokeWithinContext(async l => {
      const u = t.hasSideBySideModifier,
        h = l.get(Tn),
        p = rF.inPeekEditor.getValue(h),
        g = !u && n.getOption(93) && !p;
      return new IWt({
        openToSide: u,
        openInPeek: g,
        muteMessage: !0
      }, {
        title: {
          value: "",
          original: ""
        },
        id: "",
        precondition: void 0
      }).run(l, new bLn(c.object.textEditorModel, _t.getStartPosition(i.range)), _t.lift(i.range));
    });
  } catch (a) {
    var s = a,
      o = !0;
  } finally {
    a5u(r, s, o);
  }
}
var uXs,
  dXs,
  o5u,
  a5u,
  c5u = W({
    "inlayHintsLocations.js"() {
      "use strict";

      I(), Jt(), zo(), Lr(), eo(), rr(), jl(), wHi(), UU(), ni(), wi(), dn(), ka(), nt(), tr(), uXs = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), dXs = e => {
        throw TypeError(e);
      }, o5u = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && dXs("Object expected");
          var i, r;
          n && (i = t[uXs("asyncDispose")]), i === void 0 && (i = t[uXs("dispose")], n && (r = i)), typeof i != "function" && dXs("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, a5u = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      };
    }
  });
function Z8v(e) {
  return e.replace(/[ \t]/g, "\xA0");
}