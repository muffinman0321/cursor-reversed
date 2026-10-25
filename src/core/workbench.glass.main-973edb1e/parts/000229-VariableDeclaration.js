var mxr,
  coe,
  _ai = L({
    "shiftCommand.js"() {
      "use strict";

      E(), T0(), Da(), Mve(), Js(), wy(), IKo(), vD(), mxr = Object.create(null), coe = class {
        constructor(t, e, n) {
          this._languageConfigurationService = n, this._opts = e, this._selection = t, this._selectionId = null, this._useLastEditRangeForCursorEndPosition = !1, this._selectionStartColumnStaysPut = !1;
        }
        static unshiftIndent(t, e, n, i, r) {
          const s = KN.visibleColumnFromColumn(t, e, n);
          if (r) {
            const o = E7t(" ", i),
              l = KN.prevIndentTabStop(s, i) / i;
            return E7t(o, l);
          } else {
            const l = KN.prevRenderTabStop(s, n) / n;
            return E7t("	", l);
          }
        }
        static shiftIndent(t, e, n, i, r) {
          const s = KN.visibleColumnFromColumn(t, e, n);
          if (r) {
            const o = E7t(" ", i),
              l = KN.nextIndentTabStop(s, i) / i;
            return E7t(o, l);
          } else {
            const l = KN.nextRenderTabStop(s, n) / n;
            return E7t("	", l);
          }
        }
        _addEditOperation(t, e, n) {
          this._useLastEditRangeForCursorEndPosition ? t.addTrackedEditOperation(e, n) : t.addEditOperation(e, n);
        }
        getEditOperations(t, e) {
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
            this._selection.isEmpty() && /^\s*$/.test(t.getLineContent(n)) && (this._useLastEditRangeForCursorEndPosition = !0);
            let l = 0,
              c = 0;
            for (let u = n; u <= i; u++, l = c) {
              c = 0;
              const d = t.getLineContent(u);
              let h = vY(d);
              if (this._opts.isUnshift && (d.length === 0 || h === 0) || !a && !this._opts.isUnshift && d.length === 0) continue;
              if (h === -1 && (h = d.length), u > 1 && KN.visibleColumnFromColumn(d, h + 1, r) % s !== 0 && t.tokenization.isCheapToTokenize(u - 1)) {
                const g = Kvn(this._opts.autoIndent, t, new zt(u - 1, t.getLineMaxColumn(u - 1), u - 1, t.getLineMaxColumn(u - 1)), this._languageConfigurationService);
                if (g) {
                  if (c = l, g.appendText) for (let _ = 0, b = g.appendText.length; _ < b && c < s && g.appendText.charCodeAt(_) === li.Space; _++) c++;
                  g.removeText && (c = Math.max(0, c - g.removeText));
                  for (let _ = 0; _ < c && !(h === 0 || d.charCodeAt(h - 1) !== li.Space); _++) h--;
                }
              }
              if (this._opts.isUnshift && h === 0) continue;
              let p;
              this._opts.isUnshift ? p = coe.unshiftIndent(d, h + 1, r, s, o) : p = coe.shiftIndent(d, h + 1, r, s, o), this._addEditOperation(e, new zt(u, 1, u, h + 1), p), u === n && !this._selection.isEmpty() && (this._selectionStartColumnStaysPut = this._selection.startColumn <= h + 1);
            }
          } else {
            !this._opts.isUnshift && this._selection.isEmpty() && t.getLineLength(n) === 0 && (this._useLastEditRangeForCursorEndPosition = !0);
            const l = o ? E7t(" ", s) : "	";
            for (let c = n; c <= i; c++) {
              const u = t.getLineContent(c);
              let d = vY(u);
              if (!(this._opts.isUnshift && (u.length === 0 || d === 0)) && !(!a && !this._opts.isUnshift && u.length === 0) && (d === -1 && (d = u.length), !(this._opts.isUnshift && d === 0))) if (this._opts.isUnshift) {
                d = Math.min(d, s);
                for (let h = 0; h < d; h++) if (u.charCodeAt(h) === li.Tab) {
                  d = h + 1;
                  break;
                }
                this._addEditOperation(e, new zt(c, 1, c, d + 1), "");
              } else this._addEditOperation(e, new zt(c, 1, c, 1), l), c === n && !this._selection.isEmpty() && (this._selectionStartColumnStaysPut = this._selection.startColumn === 1);
            }
          }
          this._selectionId = e.trackSelection(this._selection);
        }
        computeCursorState(t, e) {
          if (this._useLastEditRangeForCursorEndPosition) {
            const i = e.getInverseEditOperations()[0];
            return new _u(i.range.endLineNumber, i.range.endColumn, i.range.endLineNumber, i.range.endColumn);
          }
          const n = e.getTrackedSelection(this._selectionId);
          if (this._selectionStartColumnStaysPut) {
            const i = this._selection.startColumn;
            return n.startColumn <= i ? n : n.getDirection() === 0 ? new _u(n.startLineNumber, i, n.endLineNumber, n.endColumn) : new _u(n.endLineNumber, n.endColumn, n.startLineNumber, i);
          }
          return n;
        }
      }, coe = Ae([F(2, yA)], coe);
    }
  }),
  XQd,
  QQd,
  ZQd = L({
    "surroundSelectionCommand.js"() {
      "use strict";

      E(), Js(), wy(), XQd = class {
        constructor(t, e, n) {
          this._range = t, this._charBeforeSelection = e, this._charAfterSelection = n;
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(new zt(this._range.startLineNumber, this._range.startColumn, this._range.startLineNumber, this._range.startColumn), this._charBeforeSelection), e.addTrackedEditOperation(new zt(this._range.endLineNumber, this._range.endColumn, this._range.endLineNumber, this._range.endColumn), this._charAfterSelection);
        }
        computeCursorState(t, e) {
          const n = e.getInverseEditOperations(),
            i = n[0].range,
            r = n[1].range;
          return new _u(i.endLineNumber, i.endColumn, r.endLineNumber, r.endColumn - this._charAfterSelection.length);
        }
      }, QQd = class {
        constructor(t, e, n) {
          this._position = t, this._text = e, this._charAfter = n;
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(new zt(this._position.lineNumber, this._position.column, this._position.lineNumber, this._position.column), this._text + this._charAfter);
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return new _u(i.endLineNumber, i.startColumn, i.endLineNumber, i.endColumn - this._charAfter.length);
        }
      };
    }
  });
function Pc1(t, e, n) {
  const i = t.tokenization.getLanguageIdAtPosition(e, 0);
  if (e > 1) {
    let r,
      s = -1;
    for (r = e - 1; r >= 1; r--) {
      if (t.tokenization.getLanguageIdAtPosition(r, 0) !== i) return s;
      const o = t.getLineContent(r);
      if (n.shouldIgnore(r) || /^\s+$/.test(o) || o === "") {
        s = r;
        continue;
      }
      return r;
    }
  }
  return -1;
}
function bai(t, e, n, i = !0, r) {
  if (t < 4) return null;
  const s = r.getLanguageConfiguration(e.tokenization.getLanguageId()).indentRulesSupport;
  if (!s) return null;
  const o = new hxr(e, s, r);
  if (n <= 1) return {
    indentation: "",
    action: null
  };
  for (let l = n - 1; l > 0 && e.getLineContent(l) === ""; l--) if (l === 1) return {
    indentation: "",
    action: null
  };
  const a = Pc1(e, n, o);
  if (a < 0) return null;
  if (a < 1) return {
    indentation: "",
    action: null
  };
  if (o.shouldIncrease(a) || o.shouldIndentNextLine(a)) {
    const l = e.getLineContent(a);
    return {
      indentation: LI(l),
      action: j3.Indent,
      line: a
    };
  } else if (o.shouldDecrease(a)) {
    const l = e.getLineContent(a);
    return {
      indentation: LI(l),
      action: null,
      line: a
    };
  } else {
    if (a === 1) return {
      indentation: LI(e.getLineContent(a)),
      action: null,
      line: a
    };
    const l = a - 1,
      c = s.getIndentMetadata(e.getLineContent(l));
    if (!(c & 3) && c & 4) {
      let u = 0;
      for (let d = l - 1; d > 0; d--) if (!o.shouldIndentNextLine(d)) {
        u = d;
        break;
      }
      return {
        indentation: LI(e.getLineContent(u + 1)),
        action: null,
        line: u + 1
      };
    }
    if (i) return {
      indentation: LI(e.getLineContent(a)),
      action: null,
      line: a
    };
    for (let u = a; u > 0; u--) {
      if (o.shouldIncrease(u)) return {
        indentation: LI(e.getLineContent(u)),
        action: j3.Indent,
        line: u
      };
      if (o.shouldIndentNextLine(u)) {
        let d = 0;
        for (let h = u - 1; h > 0; h--) if (!o.shouldIndentNextLine(u)) {
          d = h;
          break;
        }
        return {
          indentation: LI(e.getLineContent(d + 1)),
          action: null,
          line: d + 1
        };
      } else if (o.shouldDecrease(u)) return {
        indentation: LI(e.getLineContent(u)),
        action: null,
        line: u
      };
    }
    return {
      indentation: LI(e.getLineContent(1)),
      action: null,
      line: 1
    };
  }
}
function yai(t, e, n, i, r, s) {
  if (t < 4) return null;
  const o = s.getLanguageConfiguration(n);
  if (!o) return null;
  const a = s.getLanguageConfiguration(n).indentRulesSupport;
  if (!a) return null;
  const l = new hxr(e, a, s),
    c = bai(t, e, i, void 0, s);
  if (c) {
    const u = c.line;
    if (u !== void 0) {
      let d = !0;
      for (let h = u; h < i - 1; h++) if (!/^\s*$/.test(e.getLineContent(h))) {
        d = !1;
        break;
      }
      if (d) {
        const h = o.onEnter(t, "", e.getLineContent(u), "");
        if (h) {
          let p = LI(e.getLineContent(u));
          return h.removeText && (p = p.substring(0, p.length - h.removeText)), h.indentAction === j3.Indent || h.indentAction === j3.IndentOutdent ? p = r.shiftIndent(p) : h.indentAction === j3.Outdent && (p = r.unshiftIndent(p)), l.shouldDecrease(i) && (p = r.unshiftIndent(p)), h.appendText && (p += h.appendText), LI(p);
        }
      }
    }
    return l.shouldDecrease(i) ? c.action === j3.Indent ? c.indentation : r.unshiftIndent(c.indentation) : c.action === j3.Indent ? r.shiftIndent(c.indentation) : c.indentation;
  }
  return null;
}
function Mc1(t, e, n, i, r) {
  if (t < 4) return null;
  const s = e.getLanguageIdAtPosition(n.startLineNumber, n.startColumn),
    o = r.getLanguageConfiguration(s).indentRulesSupport;
  if (!o) return null;
  e.tokenization.forceTokenization(n.startLineNumber);
  const l = new pxr(e, r).getProcessedTokenContextAroundRange(n),
    c = l.afterRangeProcessedTokens,
    u = l.beforeRangeProcessedTokens,
    d = LI(u.getLineContent()),
    h = Nc1(e, n.startLineNumber, u),
    p = CKo(e, n.getStartPosition()),
    f = e.getLineContent(n.startLineNumber),
    g = LI(f),
    _ = bai(t, h, n.startLineNumber + 1, void 0, r);
  if (!_) {
    const y = p ? g : d;
    return {
      beforeEnter: y,
      afterEnter: y
    };
  }
  let b = p ? g : _.indentation;
  return _.action === j3.Indent && (b = i.shiftIndent(b)), o.shouldDecrease(c.getLineContent()) && (b = i.unshiftIndent(b)), {
    beforeEnter: p ? g : d,
    afterEnter: b
  };
}
function Dc1(t, e, n, i, r, s) {
  const o = t.autoIndent;
  if (o < 4 || CKo(e, n.getStartPosition())) return null;
  const l = e.getLanguageIdAtPosition(n.startLineNumber, n.startColumn),
    c = s.getLanguageConfiguration(l).indentRulesSupport;
  if (!c) return null;
  const d = new pxr(e, s).getProcessedTokenContextAroundRange(n),
    h = d.beforeRangeProcessedTokens.getLineContent(),
    p = d.afterRangeProcessedTokens.getLineContent(),
    f = h + p,
    g = h + i + p;
  if (!c.shouldDecrease(f) && c.shouldDecrease(g)) {
    const b = bai(o, e, n.startLineNumber, !1, s);
    if (!b) return null;
    let y = b.indentation;
    return b.action !== j3.Indent && (y = r.unshiftIndent(y)), y;
  }
  const _ = n.startLineNumber - 1;
  if (_ > 0) {
    const b = e.getLineContent(_);
    if (c.shouldIndentNextLine(b) && c.shouldIncrease(g)) {
      const S = bai(o, e, n.startLineNumber, !1, s)?.indentation;
      if (S !== void 0) {
        const k = e.getLineContent(n.startLineNumber),
          w = LI(k),
          I = r.shiftIndent(S) === w,
          A = /^\s*$/.test(f),
          P = t.autoClosingPairs.autoClosingPairsOpenByEnd.get(i),
          N = P && P.length > 0 && A;
        if (I && N) return S;
      }
    }
  }
  return null;
}
function JQd(t, e, n) {
  const i = n.getLanguageConfiguration(t.getLanguageId()).indentRulesSupport;
  return !i || e < 1 || e > t.getLineCount() ? null : i.getIndentMetadata(t.getLineContent(e));
}
function Nc1(t, e, n) {
  return {
    tokenization: {
      getLineTokens: r => r === e ? n : t.tokenization.getLineTokens(r),
      getLanguageId: () => t.getLanguageId(),
      getLanguageIdAtPosition: (r, s) => t.getLanguageIdAtPosition(r, s)
    },
    getLineContent: r => r === e ? n.getLineContent() : t.getLineContent(r)
  };
}
var xKo = L({
  "autoIndent.js"() {
    "use strict";

    E(), Da(), Hyt(), EKo();
  }
});
function AKo(t, e) {
  return t === " " ? e === 5 || e === 6 ? 6 : 5 : 4;
}
function fxr(t, e) {
  return tZd(t) && !tZd(e) ? !0 : t === 5 ? !1 : eZd(t) !== eZd(e);
}
function eZd(t) {
  return t === 6 || t === 5 ? "space" : t;
}
function tZd(t) {
  return t === 4 || t === 5 || t === 6;
}
function nZd(t, e, n, i, r) {
  if (t.autoClosingOvertype === "never" || !t.autoClosingPairs.autoClosingPairsCloseSingleChar.has(r)) return !1;
  for (let s = 0, o = n.length; s < o; s++) {
    const a = n[s];
    if (!a.isEmpty()) return !1;
    const l = a.getPosition(),
      c = e.getLineContent(l.lineNumber);
    if (c.charAt(l.column - 1) !== r) return !1;
    const d = jyt(r);
    if ((l.column > 2 ? c.charCodeAt(l.column - 2) : li.Null) === li.Backslash && d) return !1;
    if (t.autoClosingOvertype === "auto") {
      let p = !1;
      for (let f = 0, g = i.length; f < g; f++) {
        const _ = i[f];
        if (l.lineNumber === _.startLineNumber && l.column === _.startColumn) {
          p = !0;
          break;
        }
      }
      if (!p) return !1;
    }
  }
  return !0;
}
function I7t(t, e, n) {
  return n ? new rai(t, e, !0) : new CW(t, e, !0);
}
function gxr(t, e, n) {
  return n = n || 1, coe.shiftIndent(e, e.length + n, t.tabSize, t.indentSize, t.insertSpaces);
}
function Sai(t, e, n) {
  return n = n || 1, coe.unshiftIndent(e, e.length + n, t.tabSize, t.indentSize, t.insertSpaces);
}
function iZd(t, e) {
  return jyt(e) ? t.autoSurround === "quotes" || t.autoSurround === "languageDefined" : t.autoSurround === "brackets" || t.autoSurround === "languageDefined";
}