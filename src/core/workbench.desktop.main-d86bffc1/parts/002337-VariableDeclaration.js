var rDp = class extends Ee {
    constructor(e) {
      super(), this.editor = e, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._computed = 0, this._limited = !1;
    }
    get limit() {
      return this.editor.getOptions().get(49);
    }
    get computed() {
      return this._computed;
    }
    get limited() {
      return this._limited;
    }
    update(e, t) {
      (e !== this._computed || t !== this._limited) && (this._computed = e, this._limited = t, this._onDidChange.fire());
    }
  },
  e7 = class extends Ka {
    runEditorCommand(e, t, n) {
      const i = e.get(bC),
        r = T9.get(t);
      if (!r) return;
      const s = r.getFoldingModel();
      if (s) return this.reportTelemetry(e, t), s.then(o => {
        if (o) {
          this.invoke(r, o, t, n, i);
          const a = t.getSelection();
          a && r.reveal(a.getStartPosition());
        }
      });
    }
    getSelectedLines(e) {
      const t = e.getSelections();
      return t ? t.map(n => n.startLineNumber) : [];
    }
    getLineNumbers(e, t) {
      return e && e.selectionLines ? e.selectionLines.map(n => n + 1) : this.getSelectedLines(t);
    }
    run(e, t) {}
  };
function ZTb(e) {
  return !e || e.length === 0 ? {
    startsInside: () => !1
  } : {
    startsInside(t, n) {
      for (const i of e) {
        const r = i.startLineNumber;
        if (r >= t && r <= n) return !0;
      }
      return !1;
    }
  };
}
function sDp(e) {
  if (!dm(e)) {
    if (!up(e)) return !1;
    const t = e;
    if (!dm(t.levels) && !R0(t.levels) || !dm(t.direction) && !ns(t.direction) || !dm(t.selectionLines) && (!Array.isArray(t.selectionLines) || !t.selectionLines.every(R0))) return !1;
  }
  return !0;
}
var QTb = class extends e7 {
    constructor() {
      super({
        id: "editor.unfold",
        label: De(1119, "Unfold"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.BracketRight,
          mac: {
            primary: Me.CtrlCmd | Me.Alt | ve.BracketRight
          },
          weight: 100
        },
        metadata: {
          description: "Unfold the content in the editor",
          args: [{
            name: "Unfold editor argument",
            description: `Property-value pairs that can be passed through this argument:
						* 'levels': Number of levels to unfold. If not set, defaults to 1.
						* 'direction': If 'up', unfold given number of levels up otherwise unfolds down.
						* 'selectionLines': Array of the start lines (0-based) of the editor selections to apply the unfold action to. If not set, the active selection(s) will be used.
						`,
            constraint: sDp,
            schema: {
              type: "object",
              properties: {
                levels: {
                  type: "number",
                  default: 1
                },
                direction: {
                  type: "string",
                  enum: ["up", "down"],
                  default: "down"
                },
                selectionLines: {
                  type: "array",
                  items: {
                    type: "number"
                  }
                }
              }
            }
          }]
        }
      });
    }
    invoke(e, t, n, i) {
      const r = i && i.levels || 1,
        s = this.getLineNumbers(i, n);
      i && i.direction === "up" ? QMp(t, !1, r, s) : wQt(t, !1, r, s);
    }
  },
  JTb = class extends e7 {
    constructor() {
      super({
        id: "editor.unfoldRecursively",
        label: De(1120, "Unfold Recursively"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.BracketRight),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.BracketRight)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n, i) {
      wQt(t, !1, Number.MAX_VALUE, this.getSelectedLines(n));
    }
  },
  eEb = class extends e7 {
    constructor() {
      super({
        id: "editor.fold",
        label: De(1121, "Fold"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.BracketLeft,
          mac: {
            primary: Me.CtrlCmd | Me.Alt | ve.BracketLeft
          },
          weight: 100
        },
        metadata: {
          description: "Fold the content in the editor",
          args: [{
            name: "Fold editor argument",
            description: `Property-value pairs that can be passed through this argument:
							* 'levels': Number of levels to fold.
							* 'direction': If 'up', folds given number of levels up otherwise folds down.
							* 'selectionLines': Array of the start lines (0-based) of the editor selections to apply the fold action to. If not set, the active selection(s) will be used.
							If no levels or direction is set, folds the region at the locations or if already collapsed, the first uncollapsed parent instead.
						`,
            constraint: sDp,
            schema: {
              type: "object",
              properties: {
                levels: {
                  type: "number"
                },
                direction: {
                  type: "string",
                  enum: ["up", "down"]
                },
                selectionLines: {
                  type: "array",
                  items: {
                    type: "number"
                  }
                }
              }
            }
          }]
        }
      });
    }
    invoke(e, t, n, i) {
      const r = this.getLineNumbers(i, n),
        s = i && i.levels,
        o = i && i.direction;
      typeof s != "number" && typeof o != "string" ? PTb(t, !0, r) : o === "up" ? QMp(t, !0, s || 1, r) : wQt(t, !0, s || 1, r);
    }
  },
  tEb = class extends e7 {
    constructor() {
      super({
        id: "editor.toggleFold",
        label: De(1122, "Toggle Fold"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyL),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyL)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      Pqo(t, 1, i);
    }
  },
  nEb = class extends e7 {
    constructor() {
      super({
        id: "editor.foldRecursively",
        label: De(1123, "Fold Recursively"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.BracketLeft),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.BracketLeft)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      wQt(t, !0, Number.MAX_VALUE, i);
    }
  },
  iEb = class extends e7 {
    constructor() {
      super({
        id: "editor.toggleFoldRecursively",
        label: De(1124, "Toggle Fold Recursively"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | Me.Shift | ve.KeyL),
          mac: {
            primary: Js(Th, Me.CtrlCmd | Me.Shift | ve.KeyL)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      Pqo(t, Number.MAX_VALUE, i);
    }
  },
  rEb = class extends e7 {
    constructor() {
      super({
        id: "editor.foldAllBlockComments",
        label: De(1125, "Fold All Block Comments"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Slash),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Slash)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n, i, r) {
      if (t.regions.hasTypes()) Nqo(t, DY.Comment.value, !0);else {
        const s = n.getModel();
        if (!s) return;
        const o = r.getLanguageConfiguration(s.getLanguageId()).comments;
        if (o && o.blockCommentStartToken) {
          const a = new RegExp("^\\s*" + KC(o.blockCommentStartToken));
          Lqo(t, a, !0);
        }
      }
    }
  },
  sEb = class extends e7 {
    constructor() {
      super({
        id: "editor.foldAllMarkerRegions",
        label: De(1126, "Fold All Regions"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Digit8),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Digit8)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n, i, r) {
      if (t.regions.hasTypes()) Nqo(t, DY.Region.value, !0);else {
        const s = n.getModel();
        if (!s) return;
        const o = r.getLanguageConfiguration(s.getLanguageId()).foldingRules;
        if (o && o.markers && o.markers.start) {
          const a = new RegExp(o.markers.start);
          Lqo(t, a, !0);
        }
      }
    }
  },
  oEb = class extends e7 {
    constructor() {
      super({
        id: "editor.unfoldAllMarkerRegions",
        label: De(1127, "Unfold All Regions"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Digit9),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Digit9)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n, i, r) {
      if (t.regions.hasTypes()) Nqo(t, DY.Region.value, !1);else {
        const s = n.getModel();
        if (!s) return;
        const o = r.getLanguageConfiguration(s.getLanguageId()).foldingRules;
        if (o && o.markers && o.markers.start) {
          const a = new RegExp(o.markers.start);
          Lqo(t, a, !1);
        }
      }
    }
  },
  aEb = class extends e7 {
    constructor() {
      super({
        id: "editor.foldAllExcept",
        label: De(1128, "Fold All Except Selected"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Minus),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Minus)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      JMp(t, !0, i);
    }
  },
  cEb = class extends e7 {
    constructor() {
      super({
        id: "editor.unfoldAllExcept",
        label: De(1129, "Unfold All Except Selected"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Equal),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Equal)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      JMp(t, !1, i);
    }
  },
  lEb = class extends e7 {
    constructor() {
      super({
        id: "editor.foldAll",
        label: De(1130, "Fold All"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Digit0),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Digit0)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      wQt(t, !0);
    }
  },
  uEb = class extends e7 {
    constructor() {
      super({
        id: "editor.unfoldAll",
        label: De(1131, "Unfold All"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyJ),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyJ)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      wQt(t, !1);
    }
  },
  Dgr = class qZm extends e7 {
    getFoldingLevel() {
      return parseInt(this.id.substr(qZm.ID_PREFIX.length));
    }
    invoke(t, n, i) {
      LTb(n, this.getFoldingLevel(), !0, this.getSelectedLines(i));
    }
  };
Dgr.ID_PREFIX = "editor.foldLevel", Dgr.ID = e => Dgr.ID_PREFIX + e;
var oDp = Dgr,
  dEb = class extends e7 {
    constructor() {
      super({
        id: "editor.gotoParentFold",
        label: De(1132, "Go to Parent Fold"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      if (i.length > 0) {
        const r = NTb(i[0], t);
        r !== null && n.setSelection({
          startLineNumber: r,
          startColumn: 1,
          endLineNumber: r,
          endColumn: 1
        });
      }
    }
  },
  hEb = class extends e7 {
    constructor() {
      super({
        id: "editor.gotoPreviousFold",
        label: De(1133, "Go to Previous Folding Range"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      if (i.length > 0) {
        const r = OTb(i[0], t);
        r !== null && n.setSelection({
          startLineNumber: r,
          startColumn: 1,
          endLineNumber: r,
          endColumn: 1
        });
      }
    }
  },
  pEb = class extends e7 {
    constructor() {
      super({
        id: "editor.gotoNextFold",
        label: De(1134, "Go to Next Folding Range"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = this.getSelectedLines(n);
      if (i.length > 0) {
        const r = FTb(i[0], t);
        r !== null && n.setSelection({
          startLineNumber: r,
          startColumn: 1,
          endLineNumber: r,
          endColumn: 1
        });
      }
    }
  },
  mEb = class extends e7 {
    constructor() {
      super({
        id: "editor.createFoldingRangeFromSelection",
        label: De(1135, "Create Folding Range from Selection"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Comma),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Comma)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = [],
        r = n.getSelections();
      if (r) {
        for (const s of r) {
          let o = s.endLineNumber;
          s.endColumn === 1 && --o, o > s.startLineNumber && (i.push({
            startLineNumber: s.startLineNumber,
            endLineNumber: o,
            type: void 0,
            isCollapsed: !0,
            source: 1
          }), n.setSelection({
            startLineNumber: s.startLineNumber,
            startColumn: 1,
            endLineNumber: s.startLineNumber,
            endColumn: 1
          }));
        }
        if (i.length > 0) {
          i.sort((o, a) => o.startLineNumber - a.startLineNumber);
          const s = Gpe.sanitizeAndMerge(t.regions, i, n.getModel()?.getLineCount());
          t.updatePost(Gpe.fromFoldRanges(s));
        }
      }
    }
  },
  gEb = class extends e7 {
    constructor() {
      super({
        id: "editor.removeManualFoldingRanges",
        label: De(1136, "Remove Manual Folding Ranges"),
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.Period),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.Period)
          },
          weight: 100
        }
      });
    }
    invoke(e, t, n) {
      const i = n.getSelections();
      if (i) {
        const r = [];
        for (const s of i) {
          const {
            startLineNumber: o,
            endLineNumber: a
          } = s;
          r.push(a >= o ? {
            startLineNumber: o,
            endLineNumber: a
          } : {
            endLineNumber: a,
            startLineNumber: o
          });
        }
        t.removeManualRanges(r), e.triggerFoldingModelChanged();
      }
    }
  },
  fEb = class extends e7 {
    constructor() {
      super({
        id: "editor.toggleImportFold",
        label: De(1137, "Toggle Import Fold"),
        alias: "Toggle Import Fold",
        precondition: P4,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          weight: 100
        }
      });
    }
    async invoke(e, t) {
      const n = [],
        i = t.regions;
      for (let r = i.length - 1; r >= 0; r--) i.getType(r) === DY.Imports.value && n.push(i.toRegion(r));
      t.toggleCollapseState(n), e.triggerFoldingModelChanged();
    }
  };
vp(T9.ID, T9, 0), vo(QTb), vo(JTb), vo(eEb), vo(nEb), vo(iEb), vo(lEb), vo(uEb), vo(rEb), vo(sEb), vo(oEb), vo(aEb), vo(cEb), vo(tEb), vo(dEb), vo(hEb), vo(pEb), vo(mEb), vo(gEb), vo(fEb);
for (let e = 1; e <= 7; e++) B7g(new oDp({
  id: oDp.ID(e),
  label: De(1138, "Fold Level {0}", e),
  precondition: P4,
  kbOpts: {
    kbExpr: mn.editorTextFocus,
    primary: Js(Pd, Me.CtrlCmd | ve.Digit0 + e),
    mac: {
      primary: Js(Th, Me.CtrlCmd | ve.Digit0 + e)
    },
    weight: 100
  }
}));
xi.registerCommand("_executeFoldingRangeProvider", async function (e, ...t) {
  const [n] = t;
  if (!(n instanceof Ae)) throw C_();
  const i = e.get(sl),
    r = e.get(yc).getModel(n);
  if (!r) throw C_();
  const s = e.get(qt);
  if (!s.getValue("editor.folding", {
    resource: n
  })) return [];
  const o = e.get(bC),
    a = s.getValue("editor.foldingStrategy", {
      resource: n
    }),
    c = {
      get limit() {
        return s.getValue("editor.foldingMaximumRegions", {
          resource: n
        });
      },
      update: (g, f) => {}
    },
    l = new Oqo(r, o, c);
  let u = l;
  if (a !== "indentation") {
    const g = T9.getFoldingRangeProviders(i, r);
    g.length && (u = new Bqo(r, g, () => {}, c, l));
  }
  const h = await u.compute(ur.None),
    p = [];
  try {
    if (h) for (let g = 0; g < h.length; g++) {
      const f = h.getType(g);
      p.push({
        start: h.getStartLineNumber(g),
        end: h.getEndLineNumber(g),
        kind: f ? DY.fromValue(f) : void 0
      });
    }
    return p;
  } finally {
    u.dispose();
  }
}), I(), Cc(), ACi(), ut();
var vEb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.fontZoomIn",
        label: De(1148, "Increase Editor Font Size"),
        precondition: void 0
      });
    }
    run(e, t) {
      Cue.setZoomLevel(Cue.getZoomLevel() + 1);
    }
  },
  _Eb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.fontZoomOut",
        label: De(1149, "Decrease Editor Font Size"),
        precondition: void 0
      });
    }
    run(e, t) {
      Cue.setZoomLevel(Cue.getZoomLevel() - 1);
    }
  },
  bEb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.fontZoomReset",
        label: De(1150, "Reset Editor Font Size"),
        precondition: void 0
      });
    }
    run(e, t) {
      Cue.setZoomLevel(0);
    }
  };
vo(vEb), vo(_Eb), vo(bEb), I(), br(), Lr(), ii(), Hr(), we(), Cc(), kd(), P3t(), rr(), wd(), TD(), Ih(), I(), br(), Lr(), ii(), Ag(), l2(), Ir(), Qt(), wve(), Dv(), ya(), rr(), vf(), TD(), jl(), I(), hR(), rr(), jft();
var Uqo = class VUa {
  static _handleEolEdits(t, n) {
    let i;
    const r = [];
    for (const s of n) typeof s.eol == "number" && (i = s.eol), s.range && typeof s.text == "string" && r.push(s);
    return typeof i == "number" && t.hasModel() && t.getModel().pushEOL(i), r;
  }
  static _isFullModelReplaceEdit(t, n) {
    if (!t.hasModel()) return !1;
    const i = t.getModel(),
      r = i.validateRange(n.range);
    return i.getFullModelRange().equalsRange(r);
  }
  static execute(t, n, i) {
    i && t.pushUndoStop();
    const r = BMe.capture(t),
      s = VUa._handleEolEdits(t, n);
    s.length === 1 && VUa._isFullModelReplaceEdit(t, s[0]) ? t.executeEdits("formatEditsCommand", s.map(o => Iv.replace(_t.lift(o.range), o.text))) : t.executeEdits("formatEditsCommand", s.map(o => Iv.replaceMove(_t.lift(o.range), o.text))), i && t.pushUndoStop(), r.restoreRelativeVerticalPositionOfCursor(t);
  }
};
wi(), V_(), nt(), Ih(), Xn(), QT();
function pHn(e, t, n) {
  const i = [],
    r = new _oe(),
    s = e.ordered(n);
  for (const a of s) i.push(a), a.extensionId && r.add(a.extensionId);
  const o = t.ordered(n);
  for (const a of o) {
    if (a.extensionId) {
      if (r.has(a.extensionId)) continue;
      r.add(a.extensionId);
    }
    i.push({
      displayName: a.displayName,
      extensionId: a.extensionId,
      provideDocumentFormattingEdits(c, l, u) {
        return a.provideDocumentRangeFormattingEdits(c, c.getFullModelRange(), l, u);
      }
    });
  }
  return i;
}
var aDp = class qUa {
  static setFormatterSelector(t) {
    return {
      dispose: qUa._selectors.unshift(t)
    };
  }
  static async select(t, n, i, r) {
    if (t.length === 0) return;
    const s = ba.first(qUa._selectors);
    if (s) return await s(t, n, i, r);
  }
};
aDp._selectors = new hA();
var Pgr = aDp;
async function Lgr(e, t, n, i, r, s, o) {
  const a = e.get(wt),
    {
      documentRangeFormattingEditProvider: c
    } = e.get(sl),
    l = Wp(t) ? t.getModel() : t,
    u = c.ordered(l),
    h = await Pgr.select(u, l, i, 2);
  h && (r.report(h), await a.invokeFunction(cDp, h, t, n, s, o));
}
async function cDp(e, t, n, i, r, s) {
  const o = e.get(ZC),
    a = e.get(Gn),
    c = e.get(P0);
  let l, u;
  Wp(n) ? (l = n.getModel(), u = new zMe(n, 5, void 0, r)) : (l = n, u = new rkn(n, r));
  const h = [];
  let p = 0;
  for (const y of fV(i).sort(_t.compareRangesUsingStarts)) p > 0 && _t.areIntersectingOrTouching(h[p - 1], y) ? h[p - 1] = _t.fromPositions(h[p - 1].getStartPosition(), y.getEndPosition()) : p = h.push(y);
  const g = async y => {
      a.trace("[format][provideDocumentRangeFormattingEdits] (request)", t.extensionId?.value, y);
      const w = (await t.provideDocumentRangeFormattingEdits(l, y, l.getFormattingOptions(), u.token)) || [];
      return a.trace("[format][provideDocumentRangeFormattingEdits] (response)", t.extensionId?.value, w), w;
    },
    f = (y, w) => {
      if (!y.length || !w.length) return !1;
      const E = y.reduce((x, A) => _t.plusRange(x, A.range), y[0].range);
      if (!w.some(x => _t.intersectRanges(E, x.range))) return !1;
      for (const x of y) for (const A of w) if (_t.intersectRanges(x.range, A.range)) return !0;
      return !1;
    },
    v = [],
    b = [];
  try {
    if (typeof t.provideDocumentRangesFormattingEdits == "function") {
      a.trace("[format][provideDocumentRangeFormattingEdits] (request)", t.extensionId?.value, h);
      const y = (await t.provideDocumentRangesFormattingEdits(l, h, l.getFormattingOptions(), u.token)) || [];
      a.trace("[format][provideDocumentRangeFormattingEdits] (response)", t.extensionId?.value, y), b.push(y);
    } else {
      for (const y of h) {
        if (u.token.isCancellationRequested) return !0;
        b.push(await g(y));
      }
      for (let y = 0; y < h.length; ++y) for (let w = y + 1; w < h.length; ++w) {
        if (u.token.isCancellationRequested) return !0;
        if (f(b[y], b[w])) {
          const E = _t.plusRange(h[y], h[w]),
            x = await g(E);
          h.splice(w, 1), h.splice(y, 1), h.push(E), b.splice(w, 1), b.splice(y, 1), b.push(x), y = 0, w = 0;
        }
      }
    }
    for (const y of b) {
      if (u.token.isCancellationRequested) return !0;
      const w = await o.computeMoreMinimalEdits(l.uri, y);
      w && v.push(...w);
    }
  } finally {
    u.dispose();
  }
  if (v.length === 0) return !1;
  if (Wp(n)) Uqo.execute(n, v, !0), n.revealPositionInCenterIfOutsideViewport(n.getPosition(), 1);else {
    const [{
        range: y
      }] = v,
      w = new Ja(y.startLineNumber, y.startColumn, y.endLineNumber, y.endColumn);
    l.pushEditOperations([w], v.map(E => ({
      text: E.text,
      range: _t.lift(E.range),
      forceMoveMarkers: !0
    })), E => {
      for (const {
        range: x
      } of E) if (_t.areIntersectingOrTouching(x, w)) return [new Ja(x.startLineNumber, x.startColumn, x.endLineNumber, x.endColumn)];
      return null;
    });
  }
  return c.playSignal(Of.format, {
    userGesture: s
  }), !0;
}
async function Ngr(e, t, n, i, r, s) {
  const o = e.get(wt),
    a = e.get(sl),
    c = Wp(t) ? t.getModel() : t,
    l = pHn(a.documentFormattingEditProvider, a.documentRangeFormattingEditProvider, c),
    u = await Pgr.select(l, c, n, 1);
  u && (i.report(u), await o.invokeFunction(lDp, u, t, n, r, s));
}
async function lDp(e, t, n, i, r, s) {
  const o = e.get(ZC),
    a = e.get(P0);
  let c, l;
  Wp(n) ? (c = n.getModel(), l = new zMe(n, 5, void 0, r)) : (c = n, l = new rkn(n, r));
  let u;
  try {
    const h = await t.provideDocumentFormattingEdits(c, c.getFormattingOptions(), l.token);
    if (u = await o.computeMoreMinimalEdits(c.uri, h), l.token.isCancellationRequested) return !0;
  } finally {
    l.dispose();
  }
  if (!u || u.length === 0) return !1;
  if (Wp(n)) Uqo.execute(n, u, i !== 2), i !== 2 && n.revealPositionInCenterIfOutsideViewport(n.getPosition(), 1);else {
    const [{
        range: h
      }] = u,
      p = new Ja(h.startLineNumber, h.startColumn, h.endLineNumber, h.endColumn);
    c.pushEditOperations([p], u.map(g => ({
      text: g.text,
      range: _t.lift(g.range),
      forceMoveMarkers: !0
    })), g => {
      for (const {
        range: f
      } of g) if (_t.areIntersectingOrTouching(f, p)) return [new Ja(f.startLineNumber, f.startColumn, f.endLineNumber, f.endColumn)];
      return null;
    });
  }
  return a.playSignal(Of.format, {
    userGesture: s
  }), !0;
}
async function yEb(e, t, n, i, r, s) {
  const o = t.documentRangeFormattingEditProvider.ordered(n);
  for (const a of o) {
    const c = await Promise.resolve(a.provideDocumentRangeFormattingEdits(n, i, r, s)).catch(s1);
    if (iy(c)) return await e.computeMoreMinimalEdits(n.uri, c);
  }
}
async function SEb(e, t, n, i, r) {
  const s = pHn(t.documentFormattingEditProvider, t.documentRangeFormattingEditProvider, n);
  for (const o of s) {
    const a = await Promise.resolve(o.provideDocumentFormattingEdits(n, i, r)).catch(s1);
    if (iy(a)) return await e.computeMoreMinimalEdits(n.uri, a);
  }
}
async function $qo(e, t, n, i, r) {
  const s = Wp(n) ? n.getModel() : n,
    o = pHn(t.documentFormattingEditProvider, t.documentRangeFormattingEditProvider, s),
    a = await Pgr.select(o, s, i, 1);
  if (a) {
    const c = await Promise.resolve(a.provideDocumentFormattingEdits(s, s.getOptions(), r)).catch(s1);
    return await e.computeMoreMinimalEdits(s.uri, c);
  }
}
function uDp(e, t, n, i, r, s, o) {
  const a = t.onTypeFormattingEditProvider.ordered(n);
  return a.length === 0 || a[0].autoFormatTriggerCharacters.indexOf(r) < 0 ? Promise.resolve(void 0) : Promise.resolve(a[0].provideOnTypeFormattingEdits(n, i, r, s, o)).catch(s1).then(c => e.computeMoreMinimalEdits(n.uri, c));
}
xi.registerCommand("_executeFormatRangeProvider", async function (e, ...t) {
  const [n, i, r] = t;
  Pm(Ae.isUri(n)), Pm(_t.isIRange(i));
  const s = e.get(wc),
    o = e.get(ZC),
    a = e.get(sl),
    c = await s.createModelReference(n);
  try {
    return yEb(o, a, c.object.textEditorModel, _t.lift(i), r, ur.None);
  } finally {
    c.dispose();
  }
}), xi.registerCommand("_executeFormatDocumentProvider", async function (e, ...t) {
  const [n, i] = t;
  Pm(Ae.isUri(n));
  const r = e.get(wc),
    s = e.get(ZC),
    o = e.get(sl),
    a = await r.createModelReference(n);
  try {
    return SEb(s, o, a.object.textEditorModel, i, ur.None);
  } finally {
    a.dispose();
  }
}), xi.registerCommand("_executeFormatOnTypeProvider", async function (e, ...t) {
  const [n, i, r, s] = t;
  Pm(Ae.isUri(n)), Pm(Yn.isIPosition(i)), Pm(typeof r == "string");
  const o = e.get(wc),
    a = e.get(ZC),
    c = e.get(sl),
    l = await o.createModelReference(n);
  try {
    return uDp(a, c, l.object.textEditorModel, Yn.lift(i), r, s, ur.None);
  } finally {
    l.dispose();
  }
}), ut(), QT(), wi(), dn(), nt(), bp();
var TQt = class {
  constructor(e, t, n, i) {
    this._editor = e, this._languageFeaturesService = t, this._workerService = n, this._accessibilitySignalService = i, this._disposables = new We(), this._sessionDisposables = new We(), this._disposables.add(t.onTypeFormattingEditProvider.onDidChange(this._update, this)), this._disposables.add(e.onDidChangeModel(() => this._update())), this._disposables.add(e.onDidChangeModelLanguage(() => this._update())), this._disposables.add(e.onDidChangeConfiguration(r => {
      r.hasChanged(58) && this._update();
    })), this._update();
  }
  dispose() {
    this._disposables.dispose(), this._sessionDisposables.dispose();
  }
  _update() {
    if (this._sessionDisposables.clear(), !this._editor.getOption(58) || !this._editor.hasModel()) return;
    const e = this._editor.getModel(),
      [t] = this._languageFeaturesService.onTypeFormattingEditProvider.ordered(e);
    if (!t || !t.autoFormatTriggerCharacters) return;
    const n = new sbn();
    for (const i of t.autoFormatTriggerCharacters) n.add(i.charCodeAt(0));
    this._sessionDisposables.add(this._editor.onDidType(i => {
      const r = i.charCodeAt(i.length - 1);
      n.has(r) && this._trigger(String.fromCharCode(r));
    }));
  }
  _trigger(e) {
    if (!this._editor.hasModel() || this._editor.getSelections().length > 1 || !this._editor.getSelection().isEmpty()) return;
    const t = this._editor.getModel(),
      n = this._editor.getPosition(),
      i = new So(),
      r = this._editor.onDidChangeModelContent(s => {
        if (s.isFlush) {
          i.cancel(), r.dispose();
          return;
        }
        for (let o = 0, a = s.changes.length; o < a; o++) if (s.changes[o].range.endLineNumber <= n.lineNumber) {
          i.cancel(), r.dispose();
          return;
        }
      });
    uDp(this._workerService, this._languageFeaturesService, t, n, e, t.getFormattingOptions(), i.token).then(s => {
      i.token.isCancellationRequested || iy(s) && (this._accessibilitySignalService.playSignal(Of.format, {
        userGesture: !1
      }), Uqo.execute(this._editor, s, !0));
    }).finally(() => {
      r.dispose();
    });
  }
};
TQt.ID = "editor.contrib.autoFormat", TQt = re([C(1, sl), C(2, ZC), C(3, P0)], TQt);
var mHn = class {
  constructor(e, t, n) {
    this.editor = e, this._languageFeaturesService = t, this._instantiationService = n, this._callOnDispose = new We(), this._callOnModel = new We(), this._callOnDispose.add(e.onDidChangeConfiguration(() => this._update())), this._callOnDispose.add(e.onDidChangeModel(() => this._update())), this._callOnDispose.add(e.onDidChangeModelLanguage(() => this._update())), this._callOnDispose.add(t.documentRangeFormattingEditProvider.onDidChange(this._update, this));
  }
  dispose() {
    this._callOnDispose.dispose(), this._callOnModel.dispose();
  }
  _update() {
    this._callOnModel.clear(), this.editor.getOption(57) && this.editor.hasModel() && this._languageFeaturesService.documentRangeFormattingEditProvider.has(this.editor.getModel()) && this._callOnModel.add(this.editor.onDidPaste(({
      range: e
    }) => this._trigger(e)));
  }
  _trigger(e) {
    this.editor.hasModel() && (this.editor.getSelections().length > 1 || this._instantiationService.invokeFunction(Lgr, this.editor, e, 2, Iue.None, ur.None, !1).catch(Vr));
  }
};
mHn.ID = "editor.contrib.formatOnPaste", mHn = re([C(1, sl), C(2, wt)], mHn);
var kEb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.formatDocument",
        label: De(1151, "Format Document"),
        precondition: he.and(mn.notInCompositeEditor, mn.writable, mn.hasDocumentFormattingProvider),
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Shift | Me.Alt | ve.KeyF,
          linux: {
            primary: Me.CtrlCmd | Me.Shift | ve.KeyI
          },
          weight: 100
        },
        contextMenuOpts: {
          group: "1_modification",
          order: 1.3
        }
      });
    }
    async run(e, t) {
      if (t.hasModel()) {
        const n = e.get(wt);
        await e.get(_2).showWhile(n.invokeFunction(Ngr, t, 1, Iue.None, ur.None, !0), 250);
      }
    }
  },
  wEb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.formatSelection",
        label: De(1152, "Format Selection"),
        precondition: he.and(mn.writable, mn.hasDocumentSelectionFormattingProvider),
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyF),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyF)
          },
          weight: 100
        },
        contextMenuOpts: {
          when: mn.hasNonEmptySelection,
          group: "1_modification",
          order: 1.31
        }
      });
    }
    async run(e, t) {
      if (!t.hasModel()) return;
      const n = e.get(wt),
        i = t.getModel(),
        r = t.getSelections().map(o => o.isEmpty() ? new _t(o.startLineNumber, 1, o.startLineNumber, i.getLineMaxColumn(o.startLineNumber)) : o);
      await e.get(_2).showWhile(n.invokeFunction(Lgr, t, r, 1, Iue.None, ur.None, !0), 250);
    }
  };
vp(TQt.ID, TQt, 2), vp(mHn.ID, mHn, 2), vo(kEb), vo(wEb), xi.registerCommand("editor.action.format", async e => {
  const t = e.get(ic).getFocusedCodeEditor();
  if (!t || !t.hasModel()) return;
  const n = e.get(Wn);
  t.getSelection().isEmpty() ? await n.executeCommand("editor.action.formatDocument") : await n.executeCommand("editor.action.formatSelection");
}), I(), Lr(), Ir(), Qt(), jl(), Ese(), wi(), xi.registerCommand("_executeDocumentSymbolProvider", async function (e, ...t) {
  const [n] = t;
  Pm(Ae.isUri(n));
  const i = e.get(Tse),
    s = await e.get(wc).createModelReference(n);
  try {
    return (await i.getOrCreate(s.object.textEditorModel, ur.None)).getTopLevelSymbols();
  } finally {
    s.dispose();
  }
}), xi.registerCommand("_executeDocumentSymbolNames", async function (e, ...t) {
  const [n] = t;
  Pm(Ae.isUri(n));
  const i = e.get(Tse),
    s = await e.get(wc).createModelReference(n);
  try {
    return (await i.getOrCreate(s.object.textEditorModel, ur.None)).getTopLevelSymbolNames();
  } finally {
    s.dispose();
  }
}), I(), I();
var TB = new class {
  constructor() {
    this._implementations = [];
  }
  register(t) {
    return this._implementations.push(t), {
      dispose: () => {
        const n = this._implementations.indexOf(t);
        n !== -1 && this._implementations.splice(n, 1);
      }
    };
  }
  getImplementations() {
    return this._implementations;
  }
}();
ni(), I(), yus(), we(), Ya(), nt();
function CEb(e) {
  return e instanceof Hqo ? e._instance : e;
}
var Hqo = class extends Ee {
  constructor(e) {
    super(), this.instantiationService = e, this._autorun = this._register(new on());
  }
  init(...e) {}
};
function TEb(e, t) {
  return class extends t {
    init(...i) {
      this._autorun.value = aw((r, s) => {
        const o = e.read(r);
        this._instance = s.add(this.instantiationService.createInstance(o, ...i));
      });
    }
  };
}
var dDp = class extends Hqo {
  constructor(e) {
    super(e), this.init();
  }
};
dDp = re([C(0, wt)], dDp);
function hDp(e) {
  return Gft() ? TEb(e, Wqo) : e.get();
}
var Wqo = class extends Hqo {
  constructor(e, t) {
    super(t), this.init(e);
  }
};
Wqo = re([C(1, wt)], Wqo), Cc(), Eve(), I(), Hr(), Ya(), Ls(), ut(), ni(), Lp(), Sn(), dn(), ob(), tr(), Cc(), wd(), I(), Lr(), ii(), Ky(), we(), sR(), Ir(), Qt(), ya(), rr(), Vp(), jl(), ut(), ni(), wi(), dn(), I(), rr();
function EEb(e) {
  const t = new Map(),
    n = [],
    i = s => {
      const o = `${s.startLineNumber},${s.startColumn},${s.endLineNumber},${s.endColumn}`;
      let a = t.get(o);
      return a === void 0 && (a = n.length, n.push([s.startLineNumber, s.startColumn, s.endLineNumber, s.endColumn]), t.set(o, a)), a;
    },
    r = [];
  for (const s of e.suggestions) {
    let o;
    s.range && (o = _t.isIRange(s.range) ? i(s.range) : [i(s.range.insert), i(s.range.replace)]), r.push({
      a: s.label,
      b: s.kind,
      m: s.tags,
      c: s.detail,
      d: s.documentation,
      e: s.sortText,
      f: s.filterText,
      g: s.preselect,
      h: s.insertText,
      i: s.insertTextRules,
      j: o,
      k: s.commitCharacters,
      l: s.additionalTextEdits,
      n: s.command
    });
  }
  return {
    $compactCompletionList: 1,
    ranges: n,
    suggestions: r,
    incomplete: e.incomplete,
    duration: e.duration
  };
}
Ih(), X1e(), fv(), cgt();