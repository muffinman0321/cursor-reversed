var EPp = class sQm extends Ka {
  constructor() {
    super({
      id: sQm.ID,
      label: De(1290, "Convert Indentation to Spaces"),
      precondition: mn.writable,
      metadata: {
        description: De(1291, "Convert the tab indentation to spaces.")
      }
    });
  }
  run(t, n) {
    const i = n.getModel();
    if (!i) return;
    const r = i.getOptions(),
      s = n.getSelection();
    if (!s) return;
    const o = new uAb(s, r.tabSize);
    n.pushUndoStop(), n.executeCommands(this.id, [o]), n.pushUndoStop(), i.updateOptions({
      insertSpaces: !0
    });
  }
};
EPp.ID = "editor.action.indentationToSpaces";
var IPp = EPp,
  xPp = class oQm extends Ka {
    constructor() {
      super({
        id: oQm.ID,
        label: De(1292, "Convert Indentation to Tabs"),
        precondition: mn.writable,
        metadata: {
          description: De(1293, "Convert the spaces indentation to tabs.")
        }
      });
    }
    run(t, n) {
      const i = n.getModel();
      if (!i) return;
      const r = i.getOptions(),
        s = n.getSelection();
      if (!s) return;
      const o = new dAb(s, r.tabSize);
      n.pushUndoStop(), n.executeCommands(this.id, [o]), n.pushUndoStop(), i.updateOptions({
        insertSpaces: !1
      });
    }
  };
xPp.ID = "editor.action.indentationToTabs";
var APp = xPp,
  Hzo = class extends Ka {
    constructor(e, t, n) {
      super(n), this.insertSpaces = e, this.displaySizeOnly = t;
    }
    run(e, t) {
      const n = e.get(Vs),
        i = e.get(yc),
        r = t.getModel();
      if (!r) return;
      const s = i.getCreationOptions(r.getLanguageId(), r.uri, r.isForSimpleWidget),
        o = r.getOptions(),
        a = [1, 2, 3, 4, 5, 6, 7, 8].map(l => ({
          id: l.toString(),
          label: l.toString(),
          description: l === s.tabSize && l === o.tabSize ? k(1286, null) : l === s.tabSize ? k(1287, null) : l === o.tabSize ? k(1288, null) : void 0
        })),
        c = Math.min(r.getOptions().tabSize - 1, 7);
      setTimeout(() => {
        n.pick(a, {
          placeHolder: k(1289, null),
          activeItem: a[c]
        }).then(l => {
          if (l && r && !r.isDisposed()) {
            const u = parseInt(l.label, 10);
            this.displaySizeOnly ? r.updateOptions({
              tabSize: u
            }) : r.updateOptions({
              tabSize: u,
              indentSize: u,
              insertSpaces: this.insertSpaces
            });
          }
        });
      }, 50);
    }
  },
  RPp = class aQm extends Hzo {
    constructor() {
      super(!1, !1, {
        id: aQm.ID,
        label: De(1294, "Indent Using Tabs"),
        precondition: void 0,
        metadata: {
          description: De(1295, "Use indentation with tabs.")
        }
      });
    }
  };
RPp.ID = "editor.action.indentUsingTabs";
var MPp = RPp,
  DPp = class cQm extends Hzo {
    constructor() {
      super(!0, !1, {
        id: cQm.ID,
        label: De(1296, "Indent Using Spaces"),
        precondition: void 0,
        metadata: {
          description: De(1297, "Use indentation with spaces.")
        }
      });
    }
  };
DPp.ID = "editor.action.indentUsingSpaces";
var PPp = DPp,
  LPp = class lQm extends Hzo {
    constructor() {
      super(!0, !0, {
        id: lQm.ID,
        label: De(1298, "Change Tab Display Size"),
        precondition: void 0,
        metadata: {
          description: De(1299, "Change the space size equivalent of the tab.")
        }
      });
    }
  };
LPp.ID = "editor.action.changeTabDisplaySize";
var NPp = LPp,
  OPp = class uQm extends Ka {
    constructor() {
      super({
        id: uQm.ID,
        label: De(1300, "Detect Indentation from Content"),
        precondition: void 0,
        metadata: {
          description: De(1301, "Detect the indentation from content.")
        }
      });
    }
    run(t, n) {
      const i = t.get(yc),
        r = n.getModel();
      if (!r) return;
      const s = i.getCreationOptions(r.getLanguageId(), r.uri, r.isForSimpleWidget);
      r.detectIndentation(s.insertSpaces, s.tabSize);
    }
  };
OPp.ID = "editor.action.detectIndentation";
var FPp = OPp,
  oAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.reindentlines",
        label: De(1302, "Reindent Lines"),
        precondition: mn.writable,
        metadata: {
          description: De(1303, "Reindent the lines of the editor.")
        }
      });
    }
    run(e, t) {
      const n = e.get(bC),
        i = t.getModel();
      if (!i) return;
      const r = TPp(i, n, 1, i.getLineCount());
      r.length > 0 && (t.pushUndoStop(), t.executeEdits(this.id, r), t.pushUndoStop());
    }
  },
  aAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.reindentselectedlines",
        label: De(1304, "Reindent Selected Lines"),
        precondition: mn.writable,
        metadata: {
          description: De(1305, "Reindent the selected lines of the editor.")
        }
      });
    }
    run(e, t) {
      const n = e.get(bC),
        i = t.getModel();
      if (!i) return;
      const r = t.getSelections();
      if (r === null) return;
      const s = [];
      for (const o of r) {
        let a = o.startLineNumber,
          c = o.endLineNumber;
        if (a !== c && o.endColumn === 1 && c--, a === 1) {
          if (a === c) continue;
        } else a--;
        const l = TPp(i, n, a, c);
        s.push(...l);
      }
      s.length > 0 && (t.pushUndoStop(), t.executeEdits(this.id, s), t.pushUndoStop());
    }
  },
  cAb = class {
    constructor(e, t) {
      this._initialSelection = t, this._edits = [], this._selectionId = null;
      for (const n of e) n.range && typeof n.text == "string" && this._edits.push(n);
    }
    getEditOperations(e, t) {
      for (const i of this._edits) t.addEditOperation(_t.lift(i.range), i.text);
      let n = !1;
      Array.isArray(this._edits) && this._edits.length === 1 && this._initialSelection.isEmpty() && (this._edits[0].range.startColumn === this._initialSelection.endColumn && this._edits[0].range.startLineNumber === this._initialSelection.endLineNumber ? (n = !0, this._selectionId = t.trackSelection(this._initialSelection, !0)) : this._edits[0].range.endColumn === this._initialSelection.startColumn && this._edits[0].range.endLineNumber === this._initialSelection.startLineNumber && (n = !0, this._selectionId = t.trackSelection(this._initialSelection, !1))), n || (this._selectionId = t.trackSelection(this._initialSelection));
    }
    computeCursorState(e, t) {
      return t.getTrackedSelection(this._selectionId);
    }
  },
  AHn = class {
    constructor(e, t) {
      this.editor = e, this._languageConfigurationService = t, this.callOnDispose = new We(), this.callOnModel = new We(), this.callOnDispose.add(e.onDidChangeConfiguration(() => this.update())), this.callOnDispose.add(e.onDidChangeModel(() => this.update())), this.callOnDispose.add(e.onDidChangeModelLanguage(() => this.update()));
    }
    update() {
      this.callOnModel.clear(), !(this.editor.getOption(12) < 4 || this.editor.getOption(57)) && this.editor.hasModel() && this.callOnModel.add(this.editor.onDidPaste(({
        range: e
      }) => {
        this.trigger(e);
      }));
    }
    trigger(e) {
      const t = this.editor.getSelections();
      if (t === null || t.length > 1) return;
      const n = this.editor.getModel();
      if (!n || this.rangeContainsOnlyWhitespaceCharacters(n, e) || lAb(n, e) || !n.tokenization.isCheapToTokenize(e.getStartPosition().lineNumber)) return;
      const r = this.editor.getOption(12),
        {
          tabSize: s,
          indentSize: o,
          insertSpaces: a
        } = n.getOptions(),
        c = [],
        l = {
          shiftIndent: g => SY.shiftIndent(g, g.length + 1, s, o, a),
          unshiftIndent: g => SY.unshiftIndent(g, g.length + 1, s, o, a)
        };
      let u = e.startLineNumber;
      for (; u <= e.endLineNumber;) {
        if (this.shouldIgnoreLine(n, u)) {
          u++;
          continue;
        }
        break;
      }
      if (u > e.endLineNumber) return;
      let h = n.getLineContent(u);
      if (!/\S/.test(h.substring(0, e.startColumn - 1))) {
        const g = bbn(r, n, n.getLanguageId(), u, l, this._languageConfigurationService);
        if (g !== null) {
          const f = M0(h),
            v = Cne(g, s),
            b = Cne(f, s);
          if (v !== b) {
            const y = xHn(v, s, a);
            c.push({
              range: new _t(u, 1, u, f.length + 1),
              text: y
            }), h = y + h.substring(f.length);
          } else {
            const y = sWc(n, u, this._languageConfigurationService);
            if (y === 0 || y === 8) return;
          }
        }
      }
      const p = u;
      for (; u < e.endLineNumber;) {
        if (!/\S/.test(n.getLineContent(u + 1))) {
          u++;
          continue;
        }
        break;
      }
      if (u !== e.endLineNumber) {
        const f = bbn(r, {
          tokenization: {
            getLineTokens: v => n.tokenization.getLineTokens(v),
            getLanguageId: () => n.getLanguageId(),
            getLanguageIdAtPosition: (v, b) => n.getLanguageIdAtPosition(v, b)
          },
          getLineContent: v => v === p ? h : n.getLineContent(v)
        }, n.getLanguageId(), u + 1, l, this._languageConfigurationService);
        if (f !== null) {
          const v = Cne(f, s),
            b = Cne(M0(n.getLineContent(u + 1)), s);
          if (v !== b) {
            const y = v - b;
            for (let w = u + 1; w <= e.endLineNumber; w++) {
              const E = n.getLineContent(w),
                x = M0(E),
                M = Cne(x, s) + y,
                D = xHn(M, s, a);
              D !== x && c.push({
                range: new _t(w, 1, w, x.length + 1),
                text: D
              });
            }
          }
        }
      }
      if (c.length > 0) {
        this.editor.pushUndoStop();
        const g = new cAb(c, this.editor.getSelection());
        this.editor.executeCommand("autoIndentOnPaste", g), this.editor.pushUndoStop();
      }
    }
    rangeContainsOnlyWhitespaceCharacters(e, t) {
      const n = r => r.trim().length === 0;
      let i = !0;
      if (t.startLineNumber === t.endLineNumber) {
        const s = e.getLineContent(t.startLineNumber).substring(t.startColumn - 1, t.endColumn - 1);
        i = n(s);
      } else for (let r = t.startLineNumber; r <= t.endLineNumber; r++) {
        const s = e.getLineContent(r);
        if (r === t.startLineNumber) {
          const o = s.substring(t.startColumn - 1);
          i = n(o);
        } else if (r === t.endLineNumber) {
          const o = s.substring(0, t.endColumn - 1);
          i = n(o);
        } else i = e.getLineFirstNonWhitespaceColumn(r) === 0;
        if (!i) break;
      }
      return i;
    }
    shouldIgnoreLine(e, t) {
      e.tokenization.forceTokenization(t);
      const n = e.getLineFirstNonWhitespaceColumn(t);
      if (n === 0) return !0;
      const i = e.tokenization.getLineTokens(t);
      if (i.getCount() > 0) {
        const r = i.findTokenIndexAtOffset(n);
        if (r >= 0 && i.getStandardTokenType(r) === 1) return !0;
      }
      return !1;
    }
    dispose() {
      this.callOnDispose.dispose(), this.callOnModel.dispose();
    }
  };
AHn.ID = "editor.contrib.autoIndentOnPaste", AHn = re([C(1, bC)], AHn);
function lAb(e, t) {
  const n = i => f$g(e, i) === 2;
  return n(t.getStartPosition()) || n(t.getEndPosition());
}
function BPp(e, t, n, i) {
  if (e.getLineCount() === 1 && e.getLineMaxColumn(1) === 1) return;
  let r = "";
  for (let o = 0; o < n; o++) r += " ";
  const s = new RegExp(r, "gi");
  for (let o = 1, a = e.getLineCount(); o <= a; o++) {
    let c = e.getLineFirstNonWhitespaceColumn(o);
    if (c === 0 && (c = e.getLineMaxColumn(o)), c === 1) continue;
    const l = new _t(o, 1, o, c),
      u = e.getValueInRange(l),
      h = i ? u.replace(/\t/ig, r) : u.replace(s, "	");
    t.addEditOperation(l, h);
  }
}
var uAb = class {
    constructor(e, t) {
      this.selection = e, this.tabSize = t, this.selectionId = null;
    }
    getEditOperations(e, t) {
      this.selectionId = t.trackSelection(this.selection), BPp(e, t, this.tabSize, !0);
    }
    computeCursorState(e, t) {
      return t.getTrackedSelection(this.selectionId);
    }
  },
  dAb = class {
    constructor(e, t) {
      this.selection = e, this.tabSize = t, this.selectionId = null;
    }
    getEditOperations(e, t) {
      this.selectionId = t.trackSelection(this.selection), BPp(e, t, this.tabSize, !1);
    }
    computeCursorState(e, t) {
      return t.getTrackedSelection(this.selectionId);
    }
  };
vp(AHn.ID, AHn, 2), vo(IPp), vo(APp), vo(MPp), vo(PPp), vo(NPp), vo(FPp), vo(oAb), vo(aAb), I(), Cc(), Eve(), pXs(), h5u(), vp(foe.ID, foe, 1), RXe.register(yLn), I(), gn(), ii(), Hr(), wve(), Cc(), rr(), vf(), wd(), Av(), TD(), ut(), I(), vf();
var hAb = class {
    constructor(e, t, n) {
      this._editRange = e, this._originalSelection = t, this._text = n;
    }
    getEditOperations(e, t) {
      t.addTrackedEditOperation(this._editRange, this._text);
    }
    computeCursorState(e, t) {
      const i = t.getInverseEditOperations()[0].range;
      return this._originalSelection.isEmpty() ? new Ja(i.endLineNumber, Math.min(this._originalSelection.positionColumn, i.endColumn), i.endLineNumber, Math.min(this._originalSelection.positionColumn, i.endColumn)) : new Ja(i.endLineNumber, i.endColumn - this._text.length, i.endLineNumber, i.endColumn);
    }
  },
  X2e = class {
    static get(e) {
      return e.getContribution(X2e.ID);
    }
    constructor(e, t) {
      this.editor = e, this.editorWorkerService = t, this.decorations = this.editor.createDecorationsCollection();
    }
    dispose() {}
    run(e, t) {
      this.currentRequest?.cancel();
      const n = this.editor.getSelection(),
        i = this.editor.getModel();
      if (!i || !n) return;
      let r = n;
      if (r.startLineNumber !== r.endLineNumber) return;
      const s = new ikn(this.editor, 5),
        o = i.uri;
      return this.editorWorkerService.canNavigateValueSet(o) ? (this.currentRequest = Vb(a => this.editorWorkerService.navigateValueSet(o, r, t)), this.currentRequest.then(a => {
        if (!a || !a.range || !a.value || !s.validate(this.editor)) return;
        const c = _t.lift(a.range);
        let l = a.range;
        const u = a.value.length - (r.endColumn - r.startColumn);
        l = {
          startLineNumber: l.startLineNumber,
          startColumn: l.startColumn,
          endLineNumber: l.endLineNumber,
          endColumn: l.startColumn + a.value.length
        }, u > 1 && (r = new Ja(r.startLineNumber, r.startColumn, r.endLineNumber, r.endColumn + u - 1));
        const h = new hAb(c, r, a.value);
        this.editor.pushUndoStop(), this.editor.executeCommand(e, h), this.editor.pushUndoStop(), this.decorations.set([{
          range: l,
          options: X2e.DECORATION
        }]), this.decorationRemover?.cancel(), this.decorationRemover = $l(350), this.decorationRemover.then(() => this.decorations.clear()).catch(Vr);
      }).catch(Vr)) : Promise.resolve(void 0);
    }
  };
X2e.ID = "editor.contrib.inPlaceReplaceController", X2e.DECORATION = Zd.register({
  description: "in-place-replace",
  className: "valueSetReplacement"
}), X2e = re([C(1, ZC)], X2e);
var pAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inPlaceReplace.up",
        label: De(1383, "Replace with Previous Value"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.Comma,
          weight: 100
        }
      });
    }
    run(e, t) {
      const n = X2e.get(t);
      return n ? n.run(this.id, !1) : Promise.resolve(void 0);
    }
  },
  mAb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.inPlaceReplace.down",
        label: De(1384, "Replace with Next Value"),
        precondition: mn.writable,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.Period,
          weight: 100
        }
      });
    }
    run(e, t) {
      const n = X2e.get(t);
      return n ? n.run(this.id, !0) : Promise.resolve(void 0);
    }
  };
vp(X2e.ID, X2e, 4), vo(pAb), vo(mAb), I(), Cc(), I(), Ls(), hR(), ya();
var gAb = class {
  constructor(e) {
    this._selection = e, this._selectionId = null;
  }
  getEditOperations(e, t) {
    const n = fAb(e);
    n && t.addEditOperation(n.range, n.text), this._selectionId = t.trackSelection(this._selection);
  }
  computeCursorState(e, t) {
    return t.getTrackedSelection(this._selectionId);
  }
};
function fAb(e) {
  const t = e.getLineCount(),
    n = e.getLineContent(t),
    i = eue(n) === -1;
  if (!(!t || i)) return Iv.insert(new Yn(t, e.getLineMaxColumn(t)), e.getEOL());
}
wd(), ut();
var UPp = class dQm extends Ka {
  constructor() {
    super({
      id: dQm.ID,
      label: De(1385, "Insert Final New Line"),
      precondition: mn.writable
    });
  }
  run(t, n, i) {
    const r = n.getSelection();
    if (r === null) return;
    const s = new gAb(r);
    n.pushUndoStop(), n.executeCommands(this.id, [s]), n.pushUndoStop();
  }
};
UPp.ID = "editor.action.insertFinalNewLine";
var vAb = UPp;
vo(vAb), I(), Hr(), Cc(), nss(), wd(), ut();
var _Ab = class extends Ka {
  constructor() {
    super({
      id: "expandLineSelection",
      label: De(1386, "Expand Line Selection"),
      precondition: void 0,
      kbOpts: {
        weight: 0,
        kbExpr: mn.textInputFocus,
        primary: Me.CtrlCmd | ve.Alt | ve.KeyL
      }
    });
  }
  run(e, t, n) {
    if (n = n || {}, !t.hasModel()) return;
    const i = t._getViewModel();
    i.model.pushStackElement(), i.setCursorStates(n.source, 3, I5.expandLineSelection(i, i.getCursorStates())), i.revealAllCursors(n.source, !0);
  }
};
vo(_Ab), I(), Hr(), _Ye(), Cc(), M3t(), I(), Ls(), hR(), rr();
var bAb = class {
  constructor(e, t, n) {
    this._selection = e, this._cursors = t, this._selectionId = null, this._trimInRegexesAndStrings = n;
  }
  getEditOperations(e, t) {
    const n = Wzo(e, this._cursors, this._trimInRegexesAndStrings);
    for (let i = 0, r = n.length; i < r; i++) {
      const s = n[i];
      t.addEditOperation(s.range, s.text);
    }
    this._selectionId = t.trackSelection(this._selection);
  }
  computeCursorState(e, t) {
    return t.getTrackedSelection(this._selectionId);
  }
};
function Wzo(e, t, n) {
  t.sort((a, c) => a.lineNumber === c.lineNumber ? a.column - c.column : a.lineNumber - c.lineNumber);
  for (let a = t.length - 2; a >= 0; a--) t[a].lineNumber === t[a + 1].lineNumber && t.splice(a, 1);
  const i = [];
  let r = 0,
    s = 0;
  const o = t.length;
  for (let a = 1, c = e.getLineCount(); a <= c; a++) {
    const l = e.getLineContent(a),
      u = l.length + 1;
    let h = 0;
    if (s < o && t[s].lineNumber === a && (h = t[s].column, s++, h === u) || l.length === 0) continue;
    const p = eue(l);
    let g = 0;
    if (p === -1) g = 1;else if (p !== l.length - 1) g = p + 2;else continue;
    if (!n) {
      if (!e.tokenization.hasAccurateTokensForLine(a)) continue;
      const f = e.tokenization.getLineTokens(a),
        v = f.getStandardTokenType(f.findTokenIndexAtOffset(g));
      if (v === 2 || v === 3) continue;
    }
    g = Math.max(h, g), i[r++] = Iv.delete(new _t(a, g, a, u));
  }
  return i;
}
Hki(), $ki(), hR(), ya(), rr(), vf(), wd(), I(), rr(), vf();
var $Pp = class {
  constructor(e, t, n) {
    this._selection = e, this._isCopyingDown = t, this._noop = n || !1, this._selectionDirection = 0, this._selectionId = null, this._startLineNumberDelta = 0, this._endLineNumberDelta = 0;
  }
  getEditOperations(e, t) {
    let n = this._selection;
    this._startLineNumberDelta = 0, this._endLineNumberDelta = 0, n.startLineNumber < n.endLineNumber && n.endColumn === 1 && (this._endLineNumberDelta = 1, n = n.setEndPosition(n.endLineNumber - 1, e.getLineMaxColumn(n.endLineNumber - 1)));
    const i = [];
    for (let s = n.startLineNumber; s <= n.endLineNumber; s++) i.push(e.getLineContent(s));
    const r = i.join(`
`);
    r === "" && this._isCopyingDown && (this._startLineNumberDelta++, this._endLineNumberDelta++), this._noop ? t.addEditOperation(new _t(n.endLineNumber, e.getLineMaxColumn(n.endLineNumber), n.endLineNumber + 1, 1), n.endLineNumber === e.getLineCount() ? "" : `
`) : this._isCopyingDown ? t.addEditOperation(new _t(n.startLineNumber, 1, n.startLineNumber, 1), r + `
`) : t.addEditOperation(new _t(n.endLineNumber, e.getLineMaxColumn(n.endLineNumber), n.endLineNumber, e.getLineMaxColumn(n.endLineNumber)), `
` + r), this._selectionId = t.trackSelection(n), this._selectionDirection = this._selection.getDirection();
  }
  computeCursorState(e, t) {
    let n = t.getTrackedSelection(this._selectionId);
    if (this._startLineNumberDelta !== 0 || this._endLineNumberDelta !== 0) {
      let i = n.startLineNumber,
        r = n.startColumn,
        s = n.endLineNumber,
        o = n.endColumn;
      this._startLineNumberDelta !== 0 && (i = i + this._startLineNumberDelta, r = 1), this._endLineNumberDelta !== 0 && (s = s + this._endLineNumberDelta, o = 1), n = Ja.createWithDirection(i, r, s, o, this._selectionDirection);
    }
    return n;
  }
};
I(), Ls(), vbn(), rr(), vf(), fYe(), VT(), Tss(), Css();
var Gzo = class {
  constructor(e, t, n, i) {
    this._languageConfigurationService = i, this._selection = e, this._isMovingDown = t, this._autoIndent = n, this._selectionId = null, this._moveEndLineSelectionShrink = !1;
  }
  getEditOperations(e, t) {
    const n = () => e.getLanguageId(),
      i = (u, h) => e.getLanguageIdAtPosition(u, h),
      r = e.getLineCount();
    if (this._isMovingDown && this._selection.endLineNumber === r) {
      this._selectionId = t.trackSelection(this._selection);
      return;
    }
    if (!this._isMovingDown && this._selection.startLineNumber === 1) {
      this._selectionId = t.trackSelection(this._selection);
      return;
    }
    this._moveEndPositionDown = !1;
    let s = this._selection;
    s.startLineNumber < s.endLineNumber && s.endColumn === 1 && (this._moveEndPositionDown = !0, s = s.setEndPosition(s.endLineNumber - 1, e.getLineMaxColumn(s.endLineNumber - 1)));
    const {
        tabSize: o,
        indentSize: a,
        insertSpaces: c
      } = e.getOptions(),
      l = this.buildIndentConverter(o, a, c);
    if (s.startLineNumber === s.endLineNumber && e.getLineMaxColumn(s.startLineNumber) === 1) {
      const u = s.startLineNumber,
        h = this._isMovingDown ? u + 1 : u - 1;
      e.getLineMaxColumn(h) === 1 ? t.addEditOperation(new _t(1, 1, 1, 1), null) : (t.addEditOperation(new _t(u, 1, u, 1), e.getLineContent(h)), t.addEditOperation(new _t(h, 1, h, e.getLineMaxColumn(h)), null)), s = new Ja(h, 1, h, 1);
    } else {
      let u, h;
      if (this._isMovingDown) {
        u = s.endLineNumber + 1, h = e.getLineContent(u), t.addEditOperation(new _t(u - 1, e.getLineMaxColumn(u - 1), u, e.getLineMaxColumn(u)), null);
        let p = h;
        if (this.shouldAutoIndent(e, s)) {
          const g = this.matchEnterRule(e, l, o, u, s.startLineNumber - 1);
          if (g !== null) {
            const v = M0(e.getLineContent(u)),
              b = g + Cne(v, o);
            p = xHn(b, o, c) + this.trimStart(h);
          } else {
            const v = {
                tokenization: {
                  getLineTokens: y => y === s.startLineNumber ? e.tokenization.getLineTokens(u) : e.tokenization.getLineTokens(y),
                  getLanguageId: n,
                  getLanguageIdAtPosition: i
                },
                getLineContent: y => y === s.startLineNumber ? e.getLineContent(u) : e.getLineContent(y)
              },
              b = bbn(this._autoIndent, v, e.getLanguageIdAtPosition(u, 1), s.startLineNumber, l, this._languageConfigurationService);
            if (b !== null) {
              const y = M0(e.getLineContent(u)),
                w = Cne(b, o),
                E = Cne(y, o);
              w !== E && (p = xHn(w, o, c) + this.trimStart(h));
            }
          }
          t.addEditOperation(new _t(s.startLineNumber, 1, s.startLineNumber, 1), p + `
`);
          const f = this.matchEnterRuleMovingDown(e, l, o, s.startLineNumber, u, p);
          if (f !== null) f !== 0 && this.getIndentEditsOfMovingBlock(e, t, s, o, c, f);else {
            const v = {
                tokenization: {
                  getLineTokens: y => y === s.startLineNumber ? e.tokenization.getLineTokens(u) : y >= s.startLineNumber + 1 && y <= s.endLineNumber + 1 ? e.tokenization.getLineTokens(y - 1) : e.tokenization.getLineTokens(y),
                  getLanguageId: n,
                  getLanguageIdAtPosition: i
                },
                getLineContent: y => y === s.startLineNumber ? p : y >= s.startLineNumber + 1 && y <= s.endLineNumber + 1 ? e.getLineContent(y - 1) : e.getLineContent(y)
              },
              b = bbn(this._autoIndent, v, e.getLanguageIdAtPosition(u, 1), s.startLineNumber + 1, l, this._languageConfigurationService);
            if (b !== null) {
              const y = M0(e.getLineContent(s.startLineNumber)),
                w = Cne(b, o),
                E = Cne(y, o);
              if (w !== E) {
                const x = w - E;
                this.getIndentEditsOfMovingBlock(e, t, s, o, c, x);
              }
            }
          }
        } else t.addEditOperation(new _t(s.startLineNumber, 1, s.startLineNumber, 1), p + `
`);
      } else if (u = s.startLineNumber - 1, h = e.getLineContent(u), t.addEditOperation(new _t(u, 1, u + 1, 1), null), t.addEditOperation(new _t(s.endLineNumber, e.getLineMaxColumn(s.endLineNumber), s.endLineNumber, e.getLineMaxColumn(s.endLineNumber)), `
` + h), this.shouldAutoIndent(e, s)) {
        const p = {
            tokenization: {
              getLineTokens: f => f === u ? e.tokenization.getLineTokens(s.startLineNumber) : e.tokenization.getLineTokens(f),
              getLanguageId: n,
              getLanguageIdAtPosition: i
            },
            getLineContent: f => f === u ? e.getLineContent(s.startLineNumber) : e.getLineContent(f)
          },
          g = this.matchEnterRule(e, l, o, s.startLineNumber, s.startLineNumber - 2);
        if (g !== null) g !== 0 && this.getIndentEditsOfMovingBlock(e, t, s, o, c, g);else {
          const f = bbn(this._autoIndent, p, e.getLanguageIdAtPosition(s.startLineNumber, 1), u, l, this._languageConfigurationService);
          if (f !== null) {
            const v = M0(e.getLineContent(s.startLineNumber)),
              b = Cne(f, o),
              y = Cne(v, o);
            if (b !== y) {
              const w = b - y;
              this.getIndentEditsOfMovingBlock(e, t, s, o, c, w);
            }
          }
        }
      }
    }
    this._selectionId = t.trackSelection(s);
  }
  buildIndentConverter(e, t, n) {
    return {
      shiftIndent: i => SY.shiftIndent(i, i.length + 1, e, t, n),
      unshiftIndent: i => SY.unshiftIndent(i, i.length + 1, e, t, n)
    };
  }
  parseEnterResult(e, t, n, i, r) {
    if (r) {
      let s = r.indentation;
      r.indentAction === lR.None || r.indentAction === lR.Indent ? s = r.indentation + r.appendText : r.indentAction === lR.IndentOutdent ? s = r.indentation : r.indentAction === lR.Outdent && (s = t.unshiftIndent(r.indentation) + r.appendText);
      const o = e.getLineContent(i);
      if (this.trimStart(o).indexOf(this.trimStart(s)) >= 0) {
        const a = M0(e.getLineContent(i));
        let c = M0(s);
        const l = sWc(e, i, this._languageConfigurationService);
        l !== null && l & 2 && (c = t.unshiftIndent(c));
        const u = Cne(c, n),
          h = Cne(a, n);
        return u - h;
      }
    }
    return null;
  }
  matchEnterRuleMovingDown(e, t, n, i, r, s) {
    if (eue(s) >= 0) {
      const o = e.getLineMaxColumn(r),
        a = W3t(this._autoIndent, e, new _t(r, o, r, o), this._languageConfigurationService);
      return this.parseEnterResult(e, t, n, i, a);
    } else {
      let o = i - 1;
      for (; o >= 1;) {
        const l = e.getLineContent(o);
        if (eue(l) >= 0) break;
        o--;
      }
      if (o < 1 || i > e.getLineCount()) return null;
      const a = e.getLineMaxColumn(o),
        c = W3t(this._autoIndent, e, new _t(o, a, o, a), this._languageConfigurationService);
      return this.parseEnterResult(e, t, n, i, c);
    }
  }
  matchEnterRule(e, t, n, i, r, s) {
    let o = r;
    for (; o >= 1;) {
      let l;
      if (o === r && s !== void 0 ? l = s : l = e.getLineContent(o), eue(l) >= 0) break;
      o--;
    }
    if (o < 1 || i > e.getLineCount()) return null;
    const a = e.getLineMaxColumn(o),
      c = W3t(this._autoIndent, e, new _t(o, a, o, a), this._languageConfigurationService);
    return this.parseEnterResult(e, t, n, i, c);
  }
  trimStart(e) {
    return e.replace(/^\s+/, "");
  }
  shouldAutoIndent(e, t) {
    if (this._autoIndent < 4 || !e.tokenization.isCheapToTokenize(t.startLineNumber)) return !1;
    const n = e.getLanguageIdAtPosition(t.startLineNumber, 1),
      i = e.getLanguageIdAtPosition(t.endLineNumber, 1);
    return !(n !== i || this._languageConfigurationService.getLanguageConfiguration(n).indentRulesSupport === null);
  }
  getIndentEditsOfMovingBlock(e, t, n, i, r, s) {
    for (let o = n.startLineNumber; o <= n.endLineNumber; o++) {
      const a = e.getLineContent(o),
        c = M0(a),
        u = Cne(c, i) + s,
        h = xHn(u, i, r);
      h !== c && (t.addEditOperation(new _t(o, 1, o, c.length + 1), h), o === n.endLineNumber && n.endColumn <= c.length + 1 && h === "" && (this._moveEndLineSelectionShrink = !0));
    }
  }
  computeCursorState(e, t) {
    let n = t.getTrackedSelection(this._selectionId);
    return this._moveEndPositionDown && (n = n.setEndPosition(n.endLineNumber + 1, 1)), this._moveEndLineSelectionShrink && n.startLineNumber < n.endLineNumber && (n = n.setEndPosition(n.endLineNumber, 2)), n;
  }
};
Gzo = re([C(3, bC)], Gzo), I(), hR(), rr();
var HPp = class WPr {
  static getCollator() {
    return WPr._COLLATOR || (WPr._COLLATOR = new Intl.Collator()), WPr._COLLATOR;
  }
  constructor(t, n) {
    this.selection = t, this.descending = n, this.selectionId = null;
  }
  getEditOperations(t, n) {
    const i = yAb(t, this.selection, this.descending);
    i && n.addEditOperation(i.range, i.text), this.selectionId = n.trackSelection(this.selection);
  }
  computeCursorState(t, n) {
    return n.getTrackedSelection(this.selectionId);
  }
  static canRun(t, n, i) {
    if (t === null) return !1;
    const r = WPp(t, n, i);
    if (!r) return !1;
    for (let s = 0, o = r.before.length; s < o; s++) if (r.before[s] !== r.after[s]) return !0;
    return !1;
  }
};
HPp._COLLATOR = null;
var jzo = HPp;
function WPp(e, t, n) {
  const i = t.startLineNumber;
  let r = t.endLineNumber;
  if (t.endColumn === 1 && r--, i >= r) return null;
  const s = [];
  for (let a = i; a <= r; a++) s.push(e.getLineContent(a));
  let o = s.slice(0);
  return o.sort(jzo.getCollator().compare), n === !0 && (o = o.reverse()), {
    startLineNumber: i,
    endLineNumber: r,
    before: s,
    after: o
  };
}
function yAb(e, t, n) {
  const i = WPp(e, t, n);
  return i ? Iv.replace(new _t(i.startLineNumber, 1, i.endLineNumber, e.getLineMaxColumn(i.endLineNumber)), i.after.join(`
`)) : null;
}
ut(), ni(), VT(), Sn();