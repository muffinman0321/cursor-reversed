var Chb = whb,
  OgE = class extends xu {
    constructor() {
      super({
        id: "editor.action.reindentlines",
        label: xt(1302, "Reindent Lines"),
        precondition: ui.writable,
        metadata: {
          description: xt(1303, "Reindent the lines of the editor.")
        }
      });
    }
    run(t, e) {
      const n = t.get(yA),
        i = e.getModel();
      if (!i) return;
      const r = hhb(i, n, 1, i.getLineCount());
      r.length > 0 && (e.pushUndoStop(), e.executeEdits(this.id, r), e.pushUndoStop());
    }
  },
  FgE = class extends xu {
    constructor() {
      super({
        id: "editor.action.reindentselectedlines",
        label: xt(1304, "Reindent Selected Lines"),
        precondition: ui.writable,
        metadata: {
          description: xt(1305, "Reindent the selected lines of the editor.")
        }
      });
    }
    run(t, e) {
      const n = t.get(yA),
        i = e.getModel();
      if (!i) return;
      const r = e.getSelections();
      if (r === null) return;
      const s = [];
      for (const o of r) {
        let a = o.startLineNumber,
          l = o.endLineNumber;
        if (a !== l && o.endColumn === 1 && l--, a === 1) {
          if (a === l) continue;
        } else a--;
        const c = hhb(i, n, a, l);
        s.push(...c);
      }
      s.length > 0 && (e.pushUndoStop(), e.executeEdits(this.id, s), e.pushUndoStop());
    }
  },
  BgE = class {
    constructor(t, e) {
      this._initialSelection = e, this._edits = [], this._selectionId = null;
      for (const n of t) n.range && typeof n.text == "string" && this._edits.push(n);
    }
    getEditOperations(t, e) {
      for (const i of this._edits) e.addEditOperation(zt.lift(i.range), i.text);
      let n = !1;
      Array.isArray(this._edits) && this._edits.length === 1 && this._initialSelection.isEmpty() && (this._edits[0].range.startColumn === this._initialSelection.endColumn && this._edits[0].range.startLineNumber === this._initialSelection.endLineNumber ? (n = !0, this._selectionId = e.trackSelection(this._initialSelection, !0)) : this._edits[0].range.endColumn === this._initialSelection.startColumn && this._edits[0].range.endLineNumber === this._initialSelection.startLineNumber && (n = !0, this._selectionId = e.trackSelection(this._initialSelection, !1))), n || (this._selectionId = e.trackSelection(this._initialSelection));
    }
    computeCursorState(t, e) {
      return e.getTrackedSelection(this._selectionId);
    }
  },
  Pqi = class {
    constructor(t, e) {
      this.editor = t, this._languageConfigurationService = e, this.callOnDispose = new Pt(), this.callOnModel = new Pt(), this.callOnDispose.add(t.onDidChangeConfiguration(() => this.update())), this.callOnDispose.add(t.onDidChangeModel(() => this.update())), this.callOnDispose.add(t.onDidChangeModelLanguage(() => this.update()));
    }
    update() {
      this.callOnModel.clear(), !(this.editor.getOption(12) < 4 || this.editor.getOption(57)) && this.editor.hasModel() && this.callOnModel.add(this.editor.onDidPaste(({
        range: t
      }) => {
        this.trigger(t);
      }));
    }
    trigger(t) {
      const e = this.editor.getSelections();
      if (e === null || e.length > 1) return;
      const n = this.editor.getModel();
      if (!n || this.rangeContainsOnlyWhitespaceCharacters(n, t) || UgE(n, t) || !n.tokenization.isCheapToTokenize(t.getStartPosition().lineNumber)) return;
      const r = this.editor.getOption(12),
        {
          tabSize: s,
          indentSize: o,
          insertSpaces: a
        } = n.getOptions(),
        l = [],
        c = {
          shiftIndent: p => coe.shiftIndent(p, p.length + 1, s, o, a),
          unshiftIndent: p => coe.unshiftIndent(p, p.length + 1, s, o, a)
        };
      let u = t.startLineNumber;
      for (; u <= t.endLineNumber;) {
        if (this.shouldIgnoreLine(n, u)) {
          u++;
          continue;
        }
        break;
      }
      if (u > t.endLineNumber) return;
      let d = n.getLineContent(u);
      if (!/\S/.test(d.substring(0, t.startColumn - 1))) {
        const p = yai(r, n, n.getLanguageId(), u, c, this._languageConfigurationService);
        if (p !== null) {
          const f = LI(d),
            g = pfe(p, s),
            _ = pfe(f, s);
          if (g !== _) {
            const b = Rqi(g, s, a);
            l.push({
              range: new zt(u, 1, u, f.length + 1),
              text: b
            }), d = b + d.substring(f.length);
          } else {
            const b = JQd(n, u, this._languageConfigurationService);
            if (b === 0 || b === 8) return;
          }
        }
      }
      const h = u;
      for (; u < t.endLineNumber;) {
        if (!/\S/.test(n.getLineContent(u + 1))) {
          u++;
          continue;
        }
        break;
      }
      if (u !== t.endLineNumber) {
        const f = yai(r, {
          tokenization: {
            getLineTokens: g => n.tokenization.getLineTokens(g),
            getLanguageId: () => n.getLanguageId(),
            getLanguageIdAtPosition: (g, _) => n.getLanguageIdAtPosition(g, _)
          },
          getLineContent: g => g === h ? d : n.getLineContent(g)
        }, n.getLanguageId(), u + 1, c, this._languageConfigurationService);
        if (f !== null) {
          const g = pfe(f, s),
            _ = pfe(LI(n.getLineContent(u + 1)), s);
          if (g !== _) {
            const b = g - _;
            for (let y = u + 1; y <= t.endLineNumber; y++) {
              const S = n.getLineContent(y),
                k = LI(S),
                T = pfe(k, s) + b,
                I = Rqi(T, s, a);
              I !== k && l.push({
                range: new zt(y, 1, y, k.length + 1),
                text: I
              });
            }
          }
        }
      }
      if (l.length > 0) {
        this.editor.pushUndoStop();
        const p = new BgE(l, this.editor.getSelection());
        this.editor.executeCommand("autoIndentOnPaste", p), this.editor.pushUndoStop();
      }
    }
    rangeContainsOnlyWhitespaceCharacters(t, e) {
      const n = r => r.trim().length === 0;
      let i = !0;
      if (e.startLineNumber === e.endLineNumber) {
        const s = t.getLineContent(e.startLineNumber).substring(e.startColumn - 1, e.endColumn - 1);
        i = n(s);
      } else for (let r = e.startLineNumber; r <= e.endLineNumber; r++) {
        const s = t.getLineContent(r);
        if (r === e.startLineNumber) {
          const o = s.substring(e.startColumn - 1);
          i = n(o);
        } else if (r === e.endLineNumber) {
          const o = s.substring(0, e.endColumn - 1);
          i = n(o);
        } else i = t.getLineFirstNonWhitespaceColumn(r) === 0;
        if (!i) break;
      }
      return i;
    }
    shouldIgnoreLine(t, e) {
      t.tokenization.forceTokenization(e);
      const n = t.getLineFirstNonWhitespaceColumn(e);
      if (n === 0) return !0;
      const i = t.tokenization.getLineTokens(e);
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
Pqi.ID = "editor.contrib.autoIndentOnPaste", Pqi = Ae([F(1, yA)], Pqi);
function UgE(t, e) {
  const n = i => Rc1(t, i) === 2;
  return n(e.getStartPosition()) || n(e.getEndPosition());
}
function Thb(t, e, n, i) {
  if (t.getLineCount() === 1 && t.getLineMaxColumn(1) === 1) return;
  let r = "";
  for (let o = 0; o < n; o++) r += " ";
  const s = new RegExp(r, "gi");
  for (let o = 1, a = t.getLineCount(); o <= a; o++) {
    let l = t.getLineFirstNonWhitespaceColumn(o);
    if (l === 0 && (l = t.getLineMaxColumn(o)), l === 1) continue;
    const c = new zt(o, 1, o, l),
      u = t.getValueInRange(c),
      d = i ? u.replace(/\t/ig, r) : u.replace(s, "	");
    e.addEditOperation(c, d);
  }
}
var jgE = class {
    constructor(t, e) {
      this.selection = t, this.tabSize = e, this.selectionId = null;
    }
    getEditOperations(t, e) {
      this.selectionId = e.trackSelection(this.selection), Thb(t, e, this.tabSize, !0);
    }
    computeCursorState(t, e) {
      return e.getTrackedSelection(this.selectionId);
    }
  },
  $gE = class {
    constructor(t, e) {
      this.selection = t, this.tabSize = e, this.selectionId = null;
    }
    getEditOperations(t, e) {
      this.selectionId = e.trackSelection(this.selection), Thb(t, e, this.tabSize, !1);
    }
    computeCursorState(t, e) {
      return e.getTrackedSelection(this.selectionId);
    }
  };
nv(Pqi.ID, Pqi, 2), Il(mhb), Il(ghb), Il(_hb), Il(yhb), Il(khb), Il(Chb), Il(OgE), Il(FgE), E(), Fd(), SRe(), W8a(), WQp(), nv(J_e.ID, J_e, 1), rSt.register(s0i), E(), Oa(), Fd(), fKo(), hf(), Lt();
var HgE = class extends xu {
  constructor() {
    super({
      id: "expandLineSelection",
      label: xt(1386, "Expand Line Selection"),
      precondition: void 0,
      kbOpts: {
        weight: 0,
        kbExpr: ui.textInputFocus,
        primary: dt.CtrlCmd | Xe.Alt | Xe.KeyL
      }
    });
  }
  run(t, e, n) {
    if (n = n || {}, !e.hasModel()) return;
    const i = e._getViewModel();
    i.model.pushStackElement(), i.setCursorStates(n.source, 3, jj.expandLineSelection(i, i.getCursorStates())), i.revealAllCursors(n.source, !0);
  }
};
Il(HgE), E(), Oa(), Zvn(), Fd(), Gvn(), E(), Da(), $j(), Js();
var WgE = class {
  constructor(t, e, n) {
    this._selection = t, this._cursors = e, this._selectionId = null, this._trimInRegexesAndStrings = n;
  }
  getEditOperations(t, e) {
    const n = Ehb(t, this._cursors, this._trimInRegexesAndStrings);
    for (let i = 0, r = n.length; i < r; i++) {
      const s = n[i];
      e.addEditOperation(s.range, s.text);
    }
    this._selectionId = e.trackSelection(this._selection);
  }
  computeCursorState(t, e) {
    return e.getTrackedSelection(this._selectionId);
  }
};
function Ehb(t, e, n) {
  e.sort((a, l) => a.lineNumber === l.lineNumber ? a.column - l.column : a.lineNumber - l.lineNumber);
  for (let a = e.length - 2; a >= 0; a--) e[a].lineNumber === e[a + 1].lineNumber && e.splice(a, 1);
  const i = [];
  let r = 0,
    s = 0;
  const o = e.length;
  for (let a = 1, l = t.getLineCount(); a <= l; a++) {
    const c = t.getLineContent(a),
      u = c.length + 1;
    let d = 0;
    if (s < o && e[s].lineNumber === a && (d = e[s].column, s++, d === u) || c.length === 0) continue;
    const h = cAe(c);
    let p = 0;
    if (h === -1) p = 1;else if (h !== c.length - 1) p = h + 2;else continue;
    if (!n) {
      if (!t.tokenization.hasAccurateTokensForLine(a)) continue;
      const f = t.tokenization.getLineTokens(a),
        g = f.getStandardTokenType(f.findTokenIndexAtOffset(p));
      if (g === 2 || g === 3) continue;
    }
    p = Math.max(d, p), i[r++] = Ak.delete(new zt(a, p, a, u));
  }
  return i;
}
yxr(), bxr(), $j(), qc(), Js(), wy(), hf(), E(), Js(), wy();
var Ihb = class {
  constructor(t, e, n) {
    this._selection = t, this._isCopyingDown = e, this._noop = n || !1, this._selectionDirection = 0, this._selectionId = null, this._startLineNumberDelta = 0, this._endLineNumberDelta = 0;
  }
  getEditOperations(t, e) {
    let n = this._selection;
    this._startLineNumberDelta = 0, this._endLineNumberDelta = 0, n.startLineNumber < n.endLineNumber && n.endColumn === 1 && (this._endLineNumberDelta = 1, n = n.setEndPosition(n.endLineNumber - 1, t.getLineMaxColumn(n.endLineNumber - 1)));
    const i = [];
    for (let s = n.startLineNumber; s <= n.endLineNumber; s++) i.push(t.getLineContent(s));
    const r = i.join(`
`);
    r === "" && this._isCopyingDown && (this._startLineNumberDelta++, this._endLineNumberDelta++), this._noop ? e.addEditOperation(new zt(n.endLineNumber, t.getLineMaxColumn(n.endLineNumber), n.endLineNumber + 1, 1), n.endLineNumber === t.getLineCount() ? "" : `
`) : this._isCopyingDown ? e.addEditOperation(new zt(n.startLineNumber, 1, n.startLineNumber, 1), r + `
`) : e.addEditOperation(new zt(n.endLineNumber, t.getLineMaxColumn(n.endLineNumber), n.endLineNumber, t.getLineMaxColumn(n.endLineNumber)), `
` + r), this._selectionId = e.trackSelection(n), this._selectionDirection = this._selection.getDirection();
  }
  computeCursorState(t, e) {
    let n = e.getTrackedSelection(this._selectionId);
    if (this._startLineNumberDelta !== 0 || this._endLineNumberDelta !== 0) {
      let i = n.startLineNumber,
        r = n.startColumn,
        s = n.endLineNumber,
        o = n.endColumn;
      this._startLineNumberDelta !== 0 && (i = i + this._startLineNumberDelta, r = 1), this._endLineNumberDelta !== 0 && (s = s + this._endLineNumberDelta, o = 1), n = _u.createWithDirection(i, r, s, o, this._selectionDirection);
    }
    return n;
  }
};
E(), Da(), _ai(), Js(), wy(), Hyt(), vD(), xKo(), IKo();
var H4c = class {
  constructor(t, e, n, i) {
    this._languageConfigurationService = i, this._selection = t, this._isMovingDown = e, this._autoIndent = n, this._selectionId = null, this._moveEndLineSelectionShrink = !1;
  }
  getEditOperations(t, e) {
    const n = () => t.getLanguageId(),
      i = (u, d) => t.getLanguageIdAtPosition(u, d),
      r = t.getLineCount();
    if (this._isMovingDown && this._selection.endLineNumber === r) {
      this._selectionId = e.trackSelection(this._selection);
      return;
    }
    if (!this._isMovingDown && this._selection.startLineNumber === 1) {
      this._selectionId = e.trackSelection(this._selection);
      return;
    }
    this._moveEndPositionDown = !1;
    let s = this._selection;
    s.startLineNumber < s.endLineNumber && s.endColumn === 1 && (this._moveEndPositionDown = !0, s = s.setEndPosition(s.endLineNumber - 1, t.getLineMaxColumn(s.endLineNumber - 1)));
    const {
        tabSize: o,
        indentSize: a,
        insertSpaces: l
      } = t.getOptions(),
      c = this.buildIndentConverter(o, a, l);
    if (s.startLineNumber === s.endLineNumber && t.getLineMaxColumn(s.startLineNumber) === 1) {
      const u = s.startLineNumber,
        d = this._isMovingDown ? u + 1 : u - 1;
      t.getLineMaxColumn(d) === 1 ? e.addEditOperation(new zt(1, 1, 1, 1), null) : (e.addEditOperation(new zt(u, 1, u, 1), t.getLineContent(d)), e.addEditOperation(new zt(d, 1, d, t.getLineMaxColumn(d)), null)), s = new _u(d, 1, d, 1);
    } else {
      let u, d;
      if (this._isMovingDown) {
        u = s.endLineNumber + 1, d = t.getLineContent(u), e.addEditOperation(new zt(u - 1, t.getLineMaxColumn(u - 1), u, t.getLineMaxColumn(u)), null);
        let h = d;
        if (this.shouldAutoIndent(t, s)) {
          const p = this.matchEnterRule(t, c, o, u, s.startLineNumber - 1);
          if (p !== null) {
            const g = LI(t.getLineContent(u)),
              _ = p + pfe(g, o);
            h = Rqi(_, o, l) + this.trimStart(d);
          } else {
            const g = {
                tokenization: {
                  getLineTokens: b => b === s.startLineNumber ? t.tokenization.getLineTokens(u) : t.tokenization.getLineTokens(b),
                  getLanguageId: n,
                  getLanguageIdAtPosition: i
                },
                getLineContent: b => b === s.startLineNumber ? t.getLineContent(u) : t.getLineContent(b)
              },
              _ = yai(this._autoIndent, g, t.getLanguageIdAtPosition(u, 1), s.startLineNumber, c, this._languageConfigurationService);
            if (_ !== null) {
              const b = LI(t.getLineContent(u)),
                y = pfe(_, o),
                S = pfe(b, o);
              y !== S && (h = Rqi(y, o, l) + this.trimStart(d));
            }
          }
          e.addEditOperation(new zt(s.startLineNumber, 1, s.startLineNumber, 1), h + `
`);
          const f = this.matchEnterRuleMovingDown(t, c, o, s.startLineNumber, u, h);
          if (f !== null) f !== 0 && this.getIndentEditsOfMovingBlock(t, e, s, o, l, f);else {
            const g = {
                tokenization: {
                  getLineTokens: b => b === s.startLineNumber ? t.tokenization.getLineTokens(u) : b >= s.startLineNumber + 1 && b <= s.endLineNumber + 1 ? t.tokenization.getLineTokens(b - 1) : t.tokenization.getLineTokens(b),
                  getLanguageId: n,
                  getLanguageIdAtPosition: i
                },
                getLineContent: b => b === s.startLineNumber ? h : b >= s.startLineNumber + 1 && b <= s.endLineNumber + 1 ? t.getLineContent(b - 1) : t.getLineContent(b)
              },
              _ = yai(this._autoIndent, g, t.getLanguageIdAtPosition(u, 1), s.startLineNumber + 1, c, this._languageConfigurationService);
            if (_ !== null) {
              const b = LI(t.getLineContent(s.startLineNumber)),
                y = pfe(_, o),
                S = pfe(b, o);
              if (y !== S) {
                const k = y - S;
                this.getIndentEditsOfMovingBlock(t, e, s, o, l, k);
              }
            }
          }
        } else e.addEditOperation(new zt(s.startLineNumber, 1, s.startLineNumber, 1), h + `
`);
      } else if (u = s.startLineNumber - 1, d = t.getLineContent(u), e.addEditOperation(new zt(u, 1, u + 1, 1), null), e.addEditOperation(new zt(s.endLineNumber, t.getLineMaxColumn(s.endLineNumber), s.endLineNumber, t.getLineMaxColumn(s.endLineNumber)), `
` + d), this.shouldAutoIndent(t, s)) {
        const h = {
            tokenization: {
              getLineTokens: f => f === u ? t.tokenization.getLineTokens(s.startLineNumber) : t.tokenization.getLineTokens(f),
              getLanguageId: n,
              getLanguageIdAtPosition: i
            },
            getLineContent: f => f === u ? t.getLineContent(s.startLineNumber) : t.getLineContent(f)
          },
          p = this.matchEnterRule(t, c, o, s.startLineNumber, s.startLineNumber - 2);
        if (p !== null) p !== 0 && this.getIndentEditsOfMovingBlock(t, e, s, o, l, p);else {
          const f = yai(this._autoIndent, h, t.getLanguageIdAtPosition(s.startLineNumber, 1), u, c, this._languageConfigurationService);
          if (f !== null) {
            const g = LI(t.getLineContent(s.startLineNumber)),
              _ = pfe(f, o),
              b = pfe(g, o);
            if (_ !== b) {
              const y = _ - b;
              this.getIndentEditsOfMovingBlock(t, e, s, o, l, y);
            }
          }
        }
      }
    }
    this._selectionId = e.trackSelection(s);
  }
  buildIndentConverter(t, e, n) {
    return {
      shiftIndent: i => coe.shiftIndent(i, i.length + 1, t, e, n),
      unshiftIndent: i => coe.unshiftIndent(i, i.length + 1, t, e, n)
    };
  }
  parseEnterResult(t, e, n, i, r) {
    if (r) {
      let s = r.indentation;
      r.indentAction === j3.None || r.indentAction === j3.Indent ? s = r.indentation + r.appendText : r.indentAction === j3.IndentOutdent ? s = r.indentation : r.indentAction === j3.Outdent && (s = e.unshiftIndent(r.indentation) + r.appendText);
      const o = t.getLineContent(i);
      if (this.trimStart(o).indexOf(this.trimStart(s)) >= 0) {
        const a = LI(t.getLineContent(i));
        let l = LI(s);
        const c = JQd(t, i, this._languageConfigurationService);
        c !== null && c & 2 && (l = e.unshiftIndent(l));
        const u = pfe(l, n),
          d = pfe(a, n);
        return u - d;
      }
    }
    return null;
  }
  matchEnterRuleMovingDown(t, e, n, i, r, s) {
    if (cAe(s) >= 0) {
      const o = t.getLineMaxColumn(r),
        a = Kvn(this._autoIndent, t, new zt(r, o, r, o), this._languageConfigurationService);
      return this.parseEnterResult(t, e, n, i, a);
    } else {
      let o = i - 1;
      for (; o >= 1;) {
        const c = t.getLineContent(o);
        if (cAe(c) >= 0) break;
        o--;
      }
      if (o < 1 || i > t.getLineCount()) return null;
      const a = t.getLineMaxColumn(o),
        l = Kvn(this._autoIndent, t, new zt(o, a, o, a), this._languageConfigurationService);
      return this.parseEnterResult(t, e, n, i, l);
    }
  }
  matchEnterRule(t, e, n, i, r, s) {
    let o = r;
    for (; o >= 1;) {
      let c;
      if (o === r && s !== void 0 ? c = s : c = t.getLineContent(o), cAe(c) >= 0) break;
      o--;
    }
    if (o < 1 || i > t.getLineCount()) return null;
    const a = t.getLineMaxColumn(o),
      l = Kvn(this._autoIndent, t, new zt(o, a, o, a), this._languageConfigurationService);
    return this.parseEnterResult(t, e, n, i, l);
  }
  trimStart(t) {
    return t.replace(/^\s+/, "");
  }
  shouldAutoIndent(t, e) {
    if (this._autoIndent < 4 || !t.tokenization.isCheapToTokenize(e.startLineNumber)) return !1;
    const n = t.getLanguageIdAtPosition(e.startLineNumber, 1),
      i = t.getLanguageIdAtPosition(e.endLineNumber, 1);
    return !(n !== i || this._languageConfigurationService.getLanguageConfiguration(n).indentRulesSupport === null);
  }
  getIndentEditsOfMovingBlock(t, e, n, i, r, s) {
    for (let o = n.startLineNumber; o <= n.endLineNumber; o++) {
      const a = t.getLineContent(o),
        l = LI(a),
        u = pfe(l, i) + s,
        d = Rqi(u, i, r);
      d !== l && (e.addEditOperation(new zt(o, 1, o, l.length + 1), d), o === n.endLineNumber && n.endColumn <= l.length + 1 && d === "" && (this._moveEndLineSelectionShrink = !0));
    }
  }
  computeCursorState(t, e) {
    let n = e.getTrackedSelection(this._selectionId);
    return this._moveEndPositionDown && (n = n.setEndPosition(n.endLineNumber + 1, 1)), this._moveEndLineSelectionShrink && n.startLineNumber < n.endLineNumber && (n = n.setEndPosition(n.endLineNumber, 2)), n;
  }
};
H4c = Ae([F(3, yA)], H4c), E(), $j(), Js();
var xhb = class Jso {
  static getCollator() {
    return Jso._COLLATOR || (Jso._COLLATOR = new Intl.Collator()), Jso._COLLATOR;
  }
  constructor(e, n) {
    this.selection = e, this.descending = n, this.selectionId = null;
  }
  getEditOperations(e, n) {
    const i = GgE(e, this.selection, this.descending);
    i && n.addEditOperation(i.range, i.text), this.selectionId = n.trackSelection(this.selection);
  }
  computeCursorState(e, n) {
    return n.getTrackedSelection(this.selectionId);
  }
  static canRun(e, n, i) {
    if (e === null) return !1;
    const r = Ahb(e, n, i);
    if (!r) return !1;
    for (let s = 0, o = r.before.length; s < o; s++) if (r.before[s] !== r.after[s]) return !0;
    return !1;
  }
};
xhb._COLLATOR = null;
var W4c = xhb;
function Ahb(t, e, n) {
  const i = e.startLineNumber;
  let r = e.endLineNumber;
  if (e.endColumn === 1 && r--, i >= r) return null;
  const s = [];
  for (let a = i; a <= r; a++) s.push(t.getLineContent(a));
  let o = s.slice(0);
  return o.sort(W4c.getCollator().compare), n === !0 && (o = o.reverse()), {
    startLineNumber: i,
    endLineNumber: r,
    before: s,
    after: o
  };
}
function GgE(t, e, n) {
  const i = Ahb(t, e, n);
  return i ? Ak.replace(new zt(i.startLineNumber, 1, i.endLineNumber, t.getLineMaxColumn(i.endLineNumber)), i.after.join(`
`)) : null;
}
Lt(), ss(), vD(), ur();
var Rhb = class extends xu {
    constructor(t, e) {
      super(e), this.down = t;
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = e.getSelections().map((s, o) => ({
        selection: s,
        index: o,
        ignore: !1
      }));
      n.sort((s, o) => zt.compareRangesUsingStarts(s.selection, o.selection));
      let i = n[0];
      for (let s = 1; s < n.length; s++) {
        const o = n[s];
        i.selection.endLineNumber === o.selection.startLineNumber && (i.index < o.index ? o.ignore = !0 : (i.ignore = !0, i = o));
      }
      const r = [];
      for (const s of n) r.push(new Ihb(s.selection, this.down, s.ignore));
      e.pushUndoStop(), e.executeCommands(this.id, r), e.pushUndoStop();
    }
  },
  qgE = class extends Rhb {
    constructor() {
      super(!1, {
        id: "editor.action.copyLinesUpAction",
        label: xt(1392, "Copy Line Up"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Alt | dt.Shift | Xe.UpArrow,
          linux: {
            primary: dt.CtrlCmd | dt.Alt | dt.Shift | Xe.UpArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "2_line",
          title: D(1387, null),
          order: 1
        }
      });
    }
  },
  zgE = class extends Rhb {
    constructor() {
      super(!0, {
        id: "editor.action.copyLinesDownAction",
        label: xt(1393, "Copy Line Down"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Alt | dt.Shift | Xe.DownArrow,
          linux: {
            primary: dt.CtrlCmd | dt.Alt | dt.Shift | Xe.DownArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "2_line",
          title: D(1388, null),
          order: 2
        }
      });
    }
  },
  VgE = class extends xu {
    constructor() {
      super({
        id: "editor.action.duplicateSelection",
        label: xt(1394, "Duplicate Selection"),
        precondition: ui.writable,
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "2_line",
          title: D(1389, null),
          order: 5
        }
      });
    }
    run(t, e, n) {
      if (!e.hasModel()) return;
      const i = [],
        r = e.getSelections(),
        s = e.getModel();
      for (const o of r) if (o.isEmpty()) i.push(new Ihb(o, !0));else {
        const a = new _u(o.endLineNumber, o.endColumn, o.endLineNumber, o.endColumn);
        i.push(new gQd(a, s.getValueInRange(o)));
      }
      e.pushUndoStop(), e.executeCommands(this.id, i), e.pushUndoStop();
    }
  },
  Phb = class extends xu {
    constructor(t, e) {
      super(e), this.down = t;
    }
    run(t, e) {
      const n = t.get(yA),
        i = [],
        r = e.getSelections() || [],
        s = e.getOption(12);
      for (const o of r) i.push(new H4c(o, this.down, s, n));
      e.pushUndoStop(), e.executeCommands(this.id, i), e.pushUndoStop();
    }
  },
  KgE = class extends Phb {
    constructor() {
      super(!1, {
        id: "editor.action.moveLinesUpAction",
        label: xt(1395, "Move Line Up"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Alt | Xe.UpArrow,
          linux: {
            primary: dt.Alt | Xe.UpArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "2_line",
          title: D(1390, null),
          order: 3
        }
      });
    }
  },
  YgE = class extends Phb {
    constructor() {
      super(!0, {
        id: "editor.action.moveLinesDownAction",
        label: xt(1396, "Move Line Down"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Alt | Xe.DownArrow,
          linux: {
            primary: dt.Alt | Xe.DownArrow
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "2_line",
          title: D(1391, null),
          order: 4
        }
      });
    }
  },
  Mhb = class extends xu {
    constructor(t, e) {
      super(e), this.descending = t;
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = e.getModel();
      let i = e.getSelections();
      i.length === 1 && i[0].isEmpty() && (i = [new _u(1, 1, n.getLineCount(), n.getLineMaxColumn(n.getLineCount()))]);
      for (const s of i) if (!W4c.canRun(e.getModel(), s, this.descending)) return;
      const r = [];
      for (let s = 0, o = i.length; s < o; s++) r[s] = new W4c(i[s], this.descending);
      e.pushUndoStop(), e.executeCommands(this.id, r), e.pushUndoStop();
    }
  },
  XgE = class extends Mhb {
    constructor() {
      super(!1, {
        id: "editor.action.sortLinesAscending",
        label: xt(1397, "Sort Lines Ascending"),
        precondition: ui.writable
      });
    }
  },
  QgE = class extends Mhb {
    constructor() {
      super(!0, {
        id: "editor.action.sortLinesDescending",
        label: xt(1398, "Sort Lines Descending"),
        precondition: ui.writable
      });
    }
  },
  ZgE = class extends xu {
    constructor() {
      super({
        id: "editor.action.removeDuplicateLines",
        label: xt(1399, "Delete Duplicate Lines"),
        precondition: ui.writable
      });
    }
    run(t, e) {
      if (!e.hasModel()) return;
      const n = e.getModel();
      if (n.getLineCount() === 1 && n.getLineMaxColumn(1) === 1) return;
      const i = [],
        r = [];
      let s = 0,
        o = !0,
        a = e.getSelections();
      a.length === 1 && a[0].isEmpty() && (a = [new _u(1, 1, n.getLineCount(), n.getLineMaxColumn(n.getLineCount()))], o = !1);
      for (const l of a) {
        const c = new Set(),
          u = [];
        for (let f = l.startLineNumber; f <= l.endLineNumber; f++) {
          const g = n.getLineContent(f);
          c.has(g) || (u.push(g), c.add(g));
        }
        const d = new _u(l.startLineNumber, 1, l.endLineNumber, n.getLineMaxColumn(l.endLineNumber)),
          h = l.startLineNumber - s,
          p = new _u(h, 1, h + u.length - 1, u[u.length - 1].length);
        i.push(Ak.replace(d, u.join(`
`))), r.push(p), s += l.endLineNumber - l.startLineNumber + 1 - u.length;
      }
      e.pushUndoStop(), e.executeEdits(this.id, i, o ? r : void 0), e.pushUndoStop();
    }
  },
  Dhb = class jpy extends xu {
    constructor() {
      super({
        id: jpy.ID,
        label: xt(1400, "Trim Trailing Whitespace"),
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xl(wf, dt.CtrlCmd | Xe.KeyX),
          mac: {
            primary: Xl(ag, dt.CtrlCmd | Xe.KeyX)
          },
          weight: 100
        }
      });
    }
    run(e, n, i) {
      let r = [];
      i.reason === "auto-save" && (r = (n.getSelections() || []).map(u => new rr(u.positionLineNumber, u.positionColumn)));
      const s = n.getSelection();
      if (s === null) return;
      const o = e.get(fi),
        a = n.getModel(),
        l = o.getValue("files.trimTrailingWhitespaceInRegexAndStrings", {
          overrideIdentifier: a?.getLanguageId(),
          resource: a?.uri
        }),
        c = new WgE(s, r, l);
      n.pushUndoStop(), n.executeCommands(this.id, [c]), n.pushUndoStop();
    }
  };
Dhb.ID = "editor.action.trimTrailingWhitespace";