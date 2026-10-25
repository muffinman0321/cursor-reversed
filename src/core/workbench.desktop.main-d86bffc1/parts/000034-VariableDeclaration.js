var Nki,
  SY,
  vbn = W({
    "shiftCommand.js"() {
      "use strict";

      I(), jy(), Ls(), tse(), rr(), vf(), Css(), VT(), Nki = Object.create(null), SY = class {
        constructor(e, t, n) {
          this._languageConfigurationService = n, this._opts = t, this._selection = e, this._selectionId = null, this._useLastEditRangeForCursorEndPosition = !1, this._selectionStartColumnStaysPut = !1;
        }
        static unshiftIndent(e, t, n, i, r) {
          const s = kM.visibleColumnFromColumn(e, t, n);
          if (r) {
            const o = jgt(" ", i),
              c = kM.prevIndentTabStop(s, i) / i;
            return jgt(o, c);
          } else {
            const c = kM.prevRenderTabStop(s, n) / n;
            return jgt("	", c);
          }
        }
        static shiftIndent(e, t, n, i, r) {
          const s = kM.visibleColumnFromColumn(e, t, n);
          if (r) {
            const o = jgt(" ", i),
              c = kM.nextIndentTabStop(s, i) / i;
            return jgt(o, c);
          } else {
            const c = kM.nextRenderTabStop(s, n) / n;
            return jgt("	", c);
          }
        }
        _addEditOperation(e, t, n) {
          this._useLastEditRangeForCursorEndPosition ? e.addTrackedEditOperation(t, n) : e.addEditOperation(t, n);
        }
        getEditOperations(e, t) {
          const n = this._selection.startLineNumber;
          let i = this._selection.endLineNumber;
          this._selection.endColumn === 1 && n !== i && (i = i - 1);
          const {
              tabSize: r,
              indentSize: s,
              insertSpaces: o
            } = this._opts,
            a = n === i;
          if (this._opts.useTabStops) {
            this._selection.isEmpty() && /^\s*$/.test(e.getLineContent(n)) && (this._useLastEditRangeForCursorEndPosition = !0);
            let c = 0,
              l = 0;
            for (let u = n; u <= i; u++, c = l) {
              l = 0;
              const h = e.getLineContent(u);
              let p = c$(h);
              if (this._opts.isUnshift && (h.length === 0 || p === 0) || !a && !this._opts.isUnshift && h.length === 0) continue;
              if (p === -1 && (p = h.length), u > 1 && kM.visibleColumnFromColumn(h, p + 1, r) % s !== 0 && e.tokenization.isCheapToTokenize(u - 1)) {
                const v = W3t(this._opts.autoIndent, e, new _t(u - 1, e.getLineMaxColumn(u - 1), u - 1, e.getLineMaxColumn(u - 1)), this._languageConfigurationService);
                if (v) {
                  if (l = c, v.appendText) for (let b = 0, y = v.appendText.length; b < y && l < s && v.appendText.charCodeAt(b) === Cn.Space; b++) l++;
                  v.removeText && (l = Math.max(0, l - v.removeText));
                  for (let b = 0; b < l && !(p === 0 || h.charCodeAt(p - 1) !== Cn.Space); b++) p--;
                }
              }
              if (this._opts.isUnshift && p === 0) continue;
              let g;
              this._opts.isUnshift ? g = SY.unshiftIndent(h, p + 1, r, s, o) : g = SY.shiftIndent(h, p + 1, r, s, o), this._addEditOperation(t, new _t(u, 1, u, p + 1), g), u === n && !this._selection.isEmpty() && (this._selectionStartColumnStaysPut = this._selection.startColumn <= p + 1);
            }
          } else {
            !this._opts.isUnshift && this._selection.isEmpty() && e.getLineLength(n) === 0 && (this._useLastEditRangeForCursorEndPosition = !0);
            const c = o ? jgt(" ", s) : "	";
            for (let l = n; l <= i; l++) {
              const u = e.getLineContent(l);
              let h = c$(u);
              if (!(this._opts.isUnshift && (u.length === 0 || h === 0)) && !(!a && !this._opts.isUnshift && u.length === 0) && (h === -1 && (h = u.length), !(this._opts.isUnshift && h === 0))) if (this._opts.isUnshift) {
                h = Math.min(h, s);
                for (let p = 0; p < h; p++) if (u.charCodeAt(p) === Cn.Tab) {
                  h = p + 1;
                  break;
                }
                this._addEditOperation(t, new _t(l, 1, l, h + 1), "");
              } else this._addEditOperation(t, new _t(l, 1, l, 1), c), l === n && !this._selection.isEmpty() && (this._selectionStartColumnStaysPut = this._selection.startColumn === 1);
            }
          }
          this._selectionId = t.trackSelection(this._selection);
        }
        computeCursorState(e, t) {
          if (this._useLastEditRangeForCursorEndPosition) {
            const i = t.getInverseEditOperations()[0];
            return new Ja(i.range.endLineNumber, i.range.endColumn, i.range.endLineNumber, i.range.endColumn);
          }
          const n = t.getTrackedSelection(this._selectionId);
          if (this._selectionStartColumnStaysPut) {
            const i = this._selection.startColumn;
            return n.startColumn <= i ? n : n.getDirection() === 0 ? new Ja(n.startLineNumber, i, n.endLineNumber, n.endColumn) : new Ja(n.endLineNumber, n.endColumn, n.startLineNumber, i);
          }
          return n;
        }
      }, SY = re([C(2, bC)], SY);
    }
  }),
  nWc,
  iWc,
  rWc = W({
    "surroundSelectionCommand.js"() {
      "use strict";

      I(), rr(), vf(), nWc = class {
        constructor(e, t, n) {
          this._range = e, this._charBeforeSelection = t, this._charAfterSelection = n;
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(new _t(this._range.startLineNumber, this._range.startColumn, this._range.startLineNumber, this._range.startColumn), this._charBeforeSelection), t.addTrackedEditOperation(new _t(this._range.endLineNumber, this._range.endColumn, this._range.endLineNumber, this._range.endColumn), this._charAfterSelection);
        }
        computeCursorState(e, t) {
          const n = t.getInverseEditOperations(),
            i = n[0].range,
            r = n[1].range;
          return new Ja(i.endLineNumber, i.endColumn, r.endLineNumber, r.endColumn - this._charAfterSelection.length);
        }
      }, iWc = class {
        constructor(e, t, n) {
          this._position = e, this._text = t, this._charAfter = n;
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(new _t(this._position.lineNumber, this._position.column, this._position.lineNumber, this._position.column), this._text + this._charAfter);
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return new Ja(i.endLineNumber, i.startColumn, i.endLineNumber, i.endColumn - this._charAfter.length);
        }
      };
    }
  });
function v$g(e, t, n) {
  const i = e.tokenization.getLanguageIdAtPosition(t, 0);
  if (t > 1) {
    let r,
      s = -1;
    for (r = t - 1; r >= 1; r--) {
      if (e.tokenization.getLanguageIdAtPosition(r, 0) !== i) return s;
      const o = e.getLineContent(r);
      if (n.shouldIgnore(r) || /^\s+$/.test(o) || o === "") {
        s = r;
        continue;
      }
      return r;
    }
  }
  return -1;
}
function _bn(e, t, n, i = !0, r) {
  if (e < 4) return null;
  const s = r.getLanguageConfiguration(t.tokenization.getLanguageId()).indentRulesSupport;
  if (!s) return null;
  const o = new Pki(t, s, r);
  if (n <= 1) return {
    indentation: "",
    action: null
  };
  for (let c = n - 1; c > 0 && t.getLineContent(c) === ""; c--) if (c === 1) return {
    indentation: "",
    action: null
  };
  const a = v$g(t, n, o);
  if (a < 0) return null;
  if (a < 1) return {
    indentation: "",
    action: null
  };
  if (o.shouldIncrease(a) || o.shouldIndentNextLine(a)) {
    const c = t.getLineContent(a);
    return {
      indentation: M0(c),
      action: lR.Indent,
      line: a
    };
  } else if (o.shouldDecrease(a)) {
    const c = t.getLineContent(a);
    return {
      indentation: M0(c),
      action: null,
      line: a
    };
  } else {
    if (a === 1) return {
      indentation: M0(t.getLineContent(a)),
      action: null,
      line: a
    };
    const c = a - 1,
      l = s.getIndentMetadata(t.getLineContent(c));
    if (!(l & 3) && l & 4) {
      let u = 0;
      for (let h = c - 1; h > 0; h--) if (!o.shouldIndentNextLine(h)) {
        u = h;
        break;
      }
      return {
        indentation: M0(t.getLineContent(u + 1)),
        action: null,
        line: u + 1
      };
    }
    if (i) return {
      indentation: M0(t.getLineContent(a)),
      action: null,
      line: a
    };
    for (let u = a; u > 0; u--) {
      if (o.shouldIncrease(u)) return {
        indentation: M0(t.getLineContent(u)),
        action: lR.Indent,
        line: u
      };
      if (o.shouldIndentNextLine(u)) {
        let h = 0;
        for (let p = u - 1; p > 0; p--) if (!o.shouldIndentNextLine(u)) {
          h = p;
          break;
        }
        return {
          indentation: M0(t.getLineContent(h + 1)),
          action: null,
          line: h + 1
        };
      } else if (o.shouldDecrease(u)) return {
        indentation: M0(t.getLineContent(u)),
        action: null,
        line: u
      };
    }
    return {
      indentation: M0(t.getLineContent(1)),
      action: null,
      line: 1
    };
  }
}
function bbn(e, t, n, i, r, s) {
  if (e < 4) return null;
  const o = s.getLanguageConfiguration(n);
  if (!o) return null;
  const a = s.getLanguageConfiguration(n).indentRulesSupport;
  if (!a) return null;
  const c = new Pki(t, a, s),
    l = _bn(e, t, i, void 0, s);
  if (l) {
    const u = l.line;
    if (u !== void 0) {
      let h = !0;
      for (let p = u; p < i - 1; p++) if (!/^\s*$/.test(t.getLineContent(p))) {
        h = !1;
        break;
      }
      if (h) {
        const p = o.onEnter(e, "", t.getLineContent(u), "");
        if (p) {
          let g = M0(t.getLineContent(u));
          return p.removeText && (g = g.substring(0, g.length - p.removeText)), p.indentAction === lR.Indent || p.indentAction === lR.IndentOutdent ? g = r.shiftIndent(g) : p.indentAction === lR.Outdent && (g = r.unshiftIndent(g)), c.shouldDecrease(i) && (g = r.unshiftIndent(g)), p.appendText && (g += p.appendText), M0(g);
        }
      }
    }
    return c.shouldDecrease(i) ? l.action === lR.Indent ? l.indentation : r.unshiftIndent(l.indentation) : l.action === lR.Indent ? r.shiftIndent(l.indentation) : l.indentation;
  }
  return null;
}
function _$g(e, t, n, i, r) {
  if (e < 4) return null;
  const s = t.getLanguageIdAtPosition(n.startLineNumber, n.startColumn),
    o = r.getLanguageConfiguration(s).indentRulesSupport;
  if (!o) return null;
  t.tokenization.forceTokenization(n.startLineNumber);
  const c = new Lki(t, r).getProcessedTokenContextAroundRange(n),
    l = c.afterRangeProcessedTokens,
    u = c.beforeRangeProcessedTokens,
    h = M0(u.getLineContent()),
    p = y$g(t, n.startLineNumber, u),
    g = Sss(t, n.getStartPosition()),
    f = t.getLineContent(n.startLineNumber),
    v = M0(f),
    b = _bn(e, p, n.startLineNumber + 1, void 0, r);
  if (!b) {
    const w = g ? v : h;
    return {
      beforeEnter: w,
      afterEnter: w
    };
  }
  let y = g ? v : b.indentation;
  return b.action === lR.Indent && (y = i.shiftIndent(y)), o.shouldDecrease(l.getLineContent()) && (y = i.unshiftIndent(y)), {
    beforeEnter: g ? v : h,
    afterEnter: y
  };
}
function b$g(e, t, n, i, r, s) {
  const o = e.autoIndent;
  if (o < 4 || Sss(t, n.getStartPosition())) return null;
  const c = t.getLanguageIdAtPosition(n.startLineNumber, n.startColumn),
    l = s.getLanguageConfiguration(c).indentRulesSupport;
  if (!l) return null;
  const h = new Lki(t, s).getProcessedTokenContextAroundRange(n),
    p = h.beforeRangeProcessedTokens.getLineContent(),
    g = h.afterRangeProcessedTokens.getLineContent(),
    f = p + g,
    v = p + i + g;
  if (!l.shouldDecrease(f) && l.shouldDecrease(v)) {
    const y = _bn(o, t, n.startLineNumber, !1, s);
    if (!y) return null;
    let w = y.indentation;
    return y.action !== lR.Indent && (w = r.unshiftIndent(w)), w;
  }
  const b = n.startLineNumber - 1;
  if (b > 0) {
    const y = t.getLineContent(b);
    if (l.shouldIndentNextLine(y) && l.shouldIncrease(v)) {
      const E = _bn(o, t, n.startLineNumber, !1, s)?.indentation;
      if (E !== void 0) {
        const x = t.getLineContent(n.startLineNumber),
          A = M0(x),
          D = r.shiftIndent(E) === A,
          L = /^\s*$/.test(f),
          O = e.autoClosingPairs.autoClosingPairsOpenByEnd.get(i),
          H = O && O.length > 0 && L;
        if (D && H) return E;
      }
    }
  }
  return null;
}
function sWc(e, t, n) {
  const i = n.getLanguageConfiguration(e.getLanguageId()).indentRulesSupport;
  return !i || t < 1 || t > e.getLineCount() ? null : i.getIndentMetadata(e.getLineContent(t));
}
function y$g(e, t, n) {
  return {
    tokenization: {
      getLineTokens: r => r === t ? n : e.tokenization.getLineTokens(r),
      getLanguageId: () => e.getLanguageId(),
      getLanguageIdAtPosition: (r, s) => e.getLanguageIdAtPosition(r, s)
    },
    getLineContent: r => r === t ? n.getLineContent() : e.getLineContent(r)
  };
}
var Tss = W({
  "autoIndent.js"() {
    "use strict";

    I(), Ls(), fYe(), wss();
  }
});
function Ess(e, t) {
  return e === " " ? t === 5 || t === 6 ? 6 : 5 : 4;
}
function Oki(e, t) {
  return aWc(e) && !aWc(t) ? !0 : e === 5 ? !1 : oWc(e) !== oWc(t);
}
function oWc(e) {
  return e === 6 || e === 5 ? "space" : e;
}
function aWc(e) {
  return e === 4 || e === 5 || e === 6;
}
function cWc(e, t, n, i, r) {
  if (e.autoClosingOvertype === "never" || !e.autoClosingPairs.autoClosingPairsCloseSingleChar.has(r)) return !1;
  for (let s = 0, o = n.length; s < o; s++) {
    const a = n[s];
    if (!a.isEmpty()) return !1;
    const c = a.getPosition(),
      l = t.getLineContent(c.lineNumber);
    if (l.charAt(c.column - 1) !== r) return !1;
    const h = hYe(r);
    if ((c.column > 2 ? l.charCodeAt(c.column - 2) : Cn.Null) === Cn.Backslash && h) return !1;
    if (e.autoClosingOvertype === "auto") {
      let g = !1;
      for (let f = 0, v = i.length; f < v; f++) {
        const b = i[f];
        if (c.lineNumber === b.startLineNumber && c.column === b.startColumn) {
          g = !0;
          break;
        }
      }
      if (!g) return !1;
    }
  }
  return !0;
}
function Vgt(e, t, n) {
  return n ? new nbn(e, t, !0) : new w6(e, t, !0);
}
function Fki(e, t, n) {
  return n = n || 1, SY.shiftIndent(t, t.length + n, e.tabSize, e.indentSize, e.insertSpaces);
}
function ybn(e, t, n) {
  return n = n || 1, SY.unshiftIndent(t, t.length + n, e.tabSize, e.indentSize, e.insertSpaces);
}
function lWc(e, t) {
  return hYe(t) ? e.autoSurround === "quotes" || e.autoSurround === "languageDefined" : e.autoSurround === "brackets" || e.autoSurround === "languageDefined";
}