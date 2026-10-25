var T6,
  abn,
  bki = W({
    "cursorWordOperations.js"() {
      "use strict";

      I(), jy(), Ls(), nse(), vki(), obn(), ya(), rr(), T6 = class lO {
        static _createWord(t, n, i, r, s) {
          return {
            start: r,
            end: s,
            wordType: n,
            nextCharClass: i
          };
        }
        static _createIntlWord(t, n) {
          return {
            start: t.index,
            end: t.index + t.segment.length,
            wordType: 1,
            nextCharClass: n
          };
        }
        static _findPreviousWordOnLine(t, n, i) {
          const r = n.getLineContent(i.lineNumber);
          return this._doFindPreviousWordOnLine(r, t, i);
        }
        static _doFindPreviousWordOnLine(t, n, i) {
          let r = 0;
          const s = n.findPrevIntlWordBeforeOrAtOffset(t, i.column - 2);
          for (let o = i.column - 2; o >= 0; o--) {
            const a = t.charCodeAt(o),
              c = n.get(a);
            if (s && o === s.index) return this._createIntlWord(s, c);
            if (c === 0) {
              if (r === 2) return this._createWord(t, r, c, o + 1, this._findEndOfWord(t, n, r, o + 1));
              r = 1;
            } else if (c === 2) {
              if (r === 1) return this._createWord(t, r, c, o + 1, this._findEndOfWord(t, n, r, o + 1));
              r = 2;
            } else if (c === 1 && r !== 0) return this._createWord(t, r, c, o + 1, this._findEndOfWord(t, n, r, o + 1));
          }
          return r !== 0 ? this._createWord(t, r, 1, 0, this._findEndOfWord(t, n, r, 0)) : null;
        }
        static _findEndOfWord(t, n, i, r) {
          const s = n.findNextIntlWordAtOrAfterOffset(t, r),
            o = t.length;
          for (let a = r; a < o; a++) {
            const c = t.charCodeAt(a),
              l = n.get(c);
            if (s && a === s.index + s.segment.length || l === 1 || i === 1 && l === 2 || i === 2 && l === 0) return a;
          }
          return o;
        }
        static _findNextWordOnLine(t, n, i) {
          const r = n.getLineContent(i.lineNumber);
          return this._doFindNextWordOnLine(r, t, i);
        }
        static _doFindNextWordOnLine(t, n, i) {
          let r = 0;
          const s = t.length,
            o = n.findNextIntlWordAtOrAfterOffset(t, i.column - 1);
          for (let a = i.column - 1; a < s; a++) {
            const c = t.charCodeAt(a),
              l = n.get(c);
            if (o && a === o.index) return this._createIntlWord(o, l);
            if (l === 0) {
              if (r === 2) return this._createWord(t, r, l, this._findStartOfWord(t, n, r, a - 1), a);
              r = 1;
            } else if (l === 2) {
              if (r === 1) return this._createWord(t, r, l, this._findStartOfWord(t, n, r, a - 1), a);
              r = 2;
            } else if (l === 1 && r !== 0) return this._createWord(t, r, l, this._findStartOfWord(t, n, r, a - 1), a);
          }
          return r !== 0 ? this._createWord(t, r, 1, this._findStartOfWord(t, n, r, s - 1), s) : null;
        }
        static _findStartOfWord(t, n, i, r) {
          const s = n.findPrevIntlWordBeforeOrAtOffset(t, r);
          for (let o = r; o >= 0; o--) {
            const a = t.charCodeAt(o),
              c = n.get(a);
            if (s && o === s.index) return o;
            if (c === 1 || i === 1 && c === 2 || i === 2 && c === 0) return o + 1;
          }
          return 0;
        }
        static moveWordLeft(t, n, i, r, s) {
          let o = i.lineNumber,
            a = i.column;
          a === 1 && o > 1 && (o = o - 1, a = n.getLineMaxColumn(o));
          let c = lO._findPreviousWordOnLine(t, n, new Yn(o, a));
          if (r === 0) return new Yn(o, c ? c.start + 1 : 1);
          if (r === 1) return !s && c && c.wordType === 2 && c.end - c.start === 1 && c.nextCharClass === 0 && (c = lO._findPreviousWordOnLine(t, n, new Yn(o, c.start + 1))), new Yn(o, c ? c.start + 1 : 1);
          if (r === 3) {
            for (; c && c.wordType === 2;) c = lO._findPreviousWordOnLine(t, n, new Yn(o, c.start + 1));
            return new Yn(o, c ? c.start + 1 : 1);
          }
          return c && a <= c.end + 1 && (c = lO._findPreviousWordOnLine(t, n, new Yn(o, c.start + 1))), new Yn(o, c ? c.end + 1 : 1);
        }
        static _moveWordPartLeft(t, n) {
          const i = n.lineNumber,
            r = t.getLineMaxColumn(i);
          if (n.column === 1) return i > 1 ? new Yn(i - 1, t.getLineMaxColumn(i - 1)) : n;
          const s = t.getLineContent(i);
          for (let o = n.column - 1; o > 1; o--) {
            const a = s.charCodeAt(o - 2),
              c = s.charCodeAt(o - 1);
            if (a === Cn.Underline && c !== Cn.Underline) return new Yn(i, o);
            if (a === Cn.Dash && c !== Cn.Dash) return new Yn(i, o);
            if ((HKe(a) || yyi(a)) && $fe(c)) return new Yn(i, o);
            if ($fe(a) && $fe(c) && o + 1 < r) {
              const l = s.charCodeAt(o);
              if (HKe(l) || yyi(l)) return new Yn(i, o);
            }
          }
          return new Yn(i, 1);
        }
        static moveWordRight(t, n, i, r) {
          let s = i.lineNumber,
            o = i.column,
            a = !1;
          o === n.getLineMaxColumn(s) && s < n.getLineCount() && (a = !0, s = s + 1, o = 1);
          let c = lO._findNextWordOnLine(t, n, new Yn(s, o));
          if (r === 2) c && c.wordType === 2 && c.end - c.start === 1 && c.nextCharClass === 0 && (c = lO._findNextWordOnLine(t, n, new Yn(s, c.end + 1))), c ? o = c.end + 1 : o = n.getLineMaxColumn(s);else if (r === 3) {
            for (a && (o = 0); c && (c.wordType === 2 || c.start + 1 <= o);) c = lO._findNextWordOnLine(t, n, new Yn(s, c.end + 1));
            c ? o = c.start + 1 : o = n.getLineMaxColumn(s);
          } else c && !a && o >= c.start + 1 && (c = lO._findNextWordOnLine(t, n, new Yn(s, c.end + 1))), c ? o = c.start + 1 : o = n.getLineMaxColumn(s);
          return new Yn(s, o);
        }
        static _moveWordPartRight(t, n) {
          const i = n.lineNumber,
            r = t.getLineMaxColumn(i);
          if (n.column === r) return i < t.getLineCount() ? new Yn(i + 1, 1) : n;
          const s = t.getLineContent(i);
          for (let o = n.column + 1; o < r; o++) {
            const a = s.charCodeAt(o - 2),
              c = s.charCodeAt(o - 1);
            if (a !== Cn.Underline && c === Cn.Underline) return new Yn(i, o);
            if (a !== Cn.Dash && c === Cn.Dash) return new Yn(i, o);
            if ((HKe(a) || yyi(a)) && $fe(c)) return new Yn(i, o);
            if ($fe(a) && $fe(c) && o + 1 < r) {
              const l = s.charCodeAt(o);
              if (HKe(l) || yyi(l)) return new Yn(i, o);
            }
          }
          return new Yn(i, r);
        }
        static _deleteWordLeftWhitespace(t, n) {
          const i = t.getLineContent(n.lineNumber),
            r = n.column - 2,
            s = eue(i, r);
          return s + 1 < r ? new _t(n.lineNumber, s + 2, n.lineNumber, n.column) : null;
        }
        static deleteWordLeft(t, n) {
          const i = t.wordSeparators,
            r = t.model,
            s = t.selection,
            o = t.whitespaceHeuristics;
          if (!s.isEmpty()) return s;
          if ($gt.isAutoClosingPairDelete(t.autoClosingDelete, t.autoClosingBrackets, t.autoClosingQuotes, t.autoClosingPairs.autoClosingPairsOpenByEnd, t.model, [t.selection], t.autoClosedCharacters)) {
            const h = t.selection.getPosition();
            return new _t(h.lineNumber, h.column - 1, h.lineNumber, h.column + 1);
          }
          const a = new Yn(s.positionLineNumber, s.positionColumn);
          let c = a.lineNumber,
            l = a.column;
          if (c === 1 && l === 1) return null;
          if (o) {
            const h = this._deleteWordLeftWhitespace(r, a);
            if (h) return h;
          }
          let u = lO._findPreviousWordOnLine(i, r, a);
          return n === 0 ? u ? l = u.start + 1 : l > 1 ? l = 1 : (c--, l = r.getLineMaxColumn(c)) : (u && l <= u.end + 1 && (u = lO._findPreviousWordOnLine(i, r, new Yn(c, u.start + 1))), u ? l = u.end + 1 : l > 1 ? l = 1 : (c--, l = r.getLineMaxColumn(c))), new _t(c, l, a.lineNumber, a.column);
        }
        static deleteInsideWord(t, n, i) {
          if (!i.isEmpty()) return i;
          const r = new Yn(i.positionLineNumber, i.positionColumn),
            s = this._deleteInsideWordWhitespace(n, r);
          return s || this._deleteInsideWordDetermineDeleteRange(t, n, r);
        }
        static _charAtIsWhitespace(t, n) {
          const i = t.charCodeAt(n);
          return i === Cn.Space || i === Cn.Tab;
        }
        static _deleteInsideWordWhitespace(t, n) {
          const i = t.getLineContent(n.lineNumber),
            r = i.length;
          if (r === 0) return null;
          let s = Math.max(n.column - 2, 0);
          if (!this._charAtIsWhitespace(i, s)) return null;
          let o = Math.min(n.column - 1, r - 1);
          if (!this._charAtIsWhitespace(i, o)) return null;
          for (; s > 0 && this._charAtIsWhitespace(i, s - 1);) s--;
          for (; o + 1 < r && this._charAtIsWhitespace(i, o + 1);) o++;
          return new _t(n.lineNumber, s + 1, n.lineNumber, o + 2);
        }
        static _deleteInsideWordDetermineDeleteRange(t, n, i) {
          const r = n.getLineContent(i.lineNumber),
            s = r.length;
          if (s === 0) return i.lineNumber > 1 ? new _t(i.lineNumber - 1, n.getLineMaxColumn(i.lineNumber - 1), i.lineNumber, 1) : i.lineNumber < n.getLineCount() ? new _t(i.lineNumber, 1, i.lineNumber + 1, 1) : new _t(i.lineNumber, 1, i.lineNumber, 1);
          const o = h => h.start + 1 <= i.column && i.column <= h.end + 1,
            a = (h, p) => (h = Math.min(h, i.column), p = Math.max(p, i.column), new _t(i.lineNumber, h, i.lineNumber, p)),
            c = h => {
              let p = h.start + 1,
                g = h.end + 1,
                f = !1;
              for (; g - 1 < s && this._charAtIsWhitespace(r, g - 1);) f = !0, g++;
              if (!f) for (; p > 1 && this._charAtIsWhitespace(r, p - 2);) p--;
              return a(p, g);
            },
            l = lO._findPreviousWordOnLine(t, n, i);
          if (l && o(l)) return c(l);
          const u = lO._findNextWordOnLine(t, n, i);
          return u && o(u) ? c(u) : l && u ? a(l.end + 1, u.start + 1) : l ? a(l.start + 1, l.end + 1) : u ? a(u.start + 1, u.end + 1) : a(1, s + 1);
        }
        static _deleteWordPartLeft(t, n) {
          if (!n.isEmpty()) return n;
          const i = n.getPosition(),
            r = lO._moveWordPartLeft(t, i);
          return new _t(i.lineNumber, i.column, r.lineNumber, r.column);
        }
        static _findFirstNonWhitespaceChar(t, n) {
          const i = t.length;
          for (let r = n; r < i; r++) {
            const s = t.charAt(r);
            if (s !== " " && s !== "	") return r;
          }
          return i;
        }
        static _deleteWordRightWhitespace(t, n) {
          const i = t.getLineContent(n.lineNumber),
            r = n.column - 1,
            s = this._findFirstNonWhitespaceChar(i, r);
          return r + 1 < s ? new _t(n.lineNumber, n.column, n.lineNumber, s + 1) : null;
        }
        static deleteWordRight(t, n) {
          const i = t.wordSeparators,
            r = t.model,
            s = t.selection,
            o = t.whitespaceHeuristics;
          if (!s.isEmpty()) return s;
          const a = new Yn(s.positionLineNumber, s.positionColumn);
          let c = a.lineNumber,
            l = a.column;
          const u = r.getLineCount(),
            h = r.getLineMaxColumn(c);
          if (c === u && l === h) return null;
          if (o) {
            const g = this._deleteWordRightWhitespace(r, a);
            if (g) return g;
          }
          let p = lO._findNextWordOnLine(i, r, a);
          return n === 2 ? p ? l = p.end + 1 : l < h || c === u ? l = h : (c++, p = lO._findNextWordOnLine(i, r, new Yn(c, 1)), p ? l = p.start + 1 : l = r.getLineMaxColumn(c)) : (p && l >= p.start + 1 && (p = lO._findNextWordOnLine(i, r, new Yn(c, p.end + 1))), p ? l = p.start + 1 : l < h || c === u ? l = h : (c++, p = lO._findNextWordOnLine(i, r, new Yn(c, 1)), p ? l = p.start + 1 : l = r.getLineMaxColumn(c))), new _t(c, l, a.lineNumber, a.column);
        }
        static _deleteWordPartRight(t, n) {
          if (!n.isEmpty()) return n;
          const i = n.getPosition(),
            r = lO._moveWordPartRight(t, i);
          return new _t(i.lineNumber, i.column, r.lineNumber, r.column);
        }
        static _createWordAtPosition(t, n, i) {
          const r = new _t(n, i.start + 1, n, i.end + 1);
          return {
            word: t.getValueInRange(r),
            startColumn: r.startColumn,
            endColumn: r.endColumn
          };
        }
        static getWordAtPosition(t, n, i, r) {
          const s = hue(n, i),
            o = lO._findPreviousWordOnLine(s, t, r);
          if (o && o.wordType === 1 && o.start <= r.column - 1 && r.column - 1 <= o.end) return lO._createWordAtPosition(t, r.lineNumber, o);
          const a = lO._findNextWordOnLine(s, t, r);
          return a && a.wordType === 1 && a.start <= r.column - 1 && r.column - 1 <= a.end ? lO._createWordAtPosition(t, r.lineNumber, a) : null;
        }
        static word(t, n, i, r, s) {
          const o = hue(t.wordSeparators, t.wordSegmenterLocales),
            a = lO._findPreviousWordOnLine(o, n, s),
            c = lO._findNextWordOnLine(o, n, s);
          if (!r) {
            let g, f;
            return a && a.wordType === 1 && a.start <= s.column - 1 && s.column - 1 <= a.end ? (g = a.start + 1, f = a.end + 1) : c && c.wordType === 1 && c.start <= s.column - 1 && s.column - 1 <= c.end ? (g = c.start + 1, f = c.end + 1) : (a ? g = a.end + 1 : g = 1, c ? f = c.start + 1 : f = n.getLineMaxColumn(s.lineNumber)), new UW(new _t(s.lineNumber, g, s.lineNumber, f), 1, 0, new Yn(s.lineNumber, f), 0);
          }
          let l, u;
          a && a.wordType === 1 && a.start < s.column - 1 && s.column - 1 < a.end ? (l = a.start + 1, u = a.end + 1) : c && c.wordType === 1 && c.start < s.column - 1 && s.column - 1 < c.end ? (l = c.start + 1, u = c.end + 1) : (l = s.column, u = s.column);
          const h = s.lineNumber;
          let p;
          if (i.selectionStart.containsPosition(s)) p = i.selectionStart.endColumn;else if (s.isBeforeOrEqual(i.selectionStart.getStartPosition())) {
            p = l;
            const g = new Yn(h, p);
            i.selectionStart.containsPosition(g) && (p = i.selectionStart.endColumn);
          } else {
            p = u;
            const g = new Yn(h, p);
            i.selectionStart.containsPosition(g) && (p = i.selectionStart.startColumn);
          }
          return i.move(!0, h, p, 0);
        }
      }, abn = class extends T6 {
        static deleteWordPartLeft(e) {
          const t = _ki([T6.deleteWordLeft(e, 0), T6.deleteWordLeft(e, 2), T6._deleteWordPartLeft(e.model, e.selection)]);
          return t.sort(_t.compareRangesUsingEnds), t[2];
        }
        static deleteWordPartRight(e) {
          const t = _ki([T6.deleteWordRight(e, 0), T6.deleteWordRight(e, 2), T6._deleteWordPartRight(e.model, e.selection)]);
          return t.sort(_t.compareRangesUsingStarts), t[0];
        }
        static moveWordPartLeft(e, t, n, i) {
          const r = _ki([T6.moveWordLeft(e, t, n, 0, i), T6.moveWordLeft(e, t, n, 2, i), T6._moveWordPartLeft(t, n)]);
          return r.sort(Yn.compare), r[2];
        }
        static moveWordPartRight(e, t, n) {
          const i = _ki([T6.moveWordRight(e, t, n, 0), T6.moveWordRight(e, t, n, 2), T6._moveWordPartRight(t, n)]);
          return i.sort(Yn.compare), i[0];
        }
      };
    }
  }),
  I5,
  _f,
  nss = W({
    "cursorMoveCommands.js"() {
      "use strict";

      I(), Ir(), nse(), Zrs(), bki(), ya(), rr(), I5 = class {
        static addCursorDown(e, t, n) {
          const i = [];
          let r = 0;
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            i[r++] = new Ib(a.modelState, a.viewState), n ? i[r++] = Ib.fromModelState(SD.translateDown(e.cursorConfig, e.model, a.modelState)) : i[r++] = Ib.fromViewState(SD.translateDown(e.cursorConfig, e, a.viewState));
          }
          return i;
        }
        static addCursorUp(e, t, n) {
          const i = [];
          let r = 0;
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            i[r++] = new Ib(a.modelState, a.viewState), n ? i[r++] = Ib.fromModelState(SD.translateUp(e.cursorConfig, e.model, a.modelState)) : i[r++] = Ib.fromViewState(SD.translateUp(e.cursorConfig, e, a.viewState));
          }
          return i;
        }
        static moveToBeginningOfLine(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r];
            i[r] = this._moveToLineStart(e, o, n);
          }
          return i;
        }
        static _moveToLineStart(e, t, n) {
          const i = t.viewState.position.column,
            r = t.modelState.position.column,
            s = i === r,
            o = t.viewState.position.lineNumber,
            a = e.getLineFirstNonWhitespaceColumn(o);
          return !s && !(i === a) ? this._moveToLineStartByView(e, t, n) : this._moveToLineStartByModel(e, t, n);
        }
        static _moveToLineStartByView(e, t, n) {
          return Ib.fromViewState(SD.moveToBeginningOfLine(e.cursorConfig, e, t.viewState, n));
        }
        static _moveToLineStartByModel(e, t, n) {
          return Ib.fromModelState(SD.moveToBeginningOfLine(e.cursorConfig, e.model, t.modelState, n));
        }
        static moveToEndOfLine(e, t, n, i) {
          const r = [];
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            r[s] = this._moveToLineEnd(e, a, n, i);
          }
          return r;
        }
        static _moveToLineEnd(e, t, n, i) {
          const r = t.viewState.position,
            s = e.getLineMaxColumn(r.lineNumber),
            o = r.column === s,
            a = t.modelState.position,
            c = e.model.getLineMaxColumn(a.lineNumber),
            l = s - r.column === c - a.column;
          return o || l ? this._moveToLineEndByModel(e, t, n, i) : this._moveToLineEndByView(e, t, n, i);
        }
        static _moveToLineEndByView(e, t, n, i) {
          return Ib.fromViewState(SD.moveToEndOfLine(e.cursorConfig, e, t.viewState, n, i));
        }
        static _moveToLineEndByModel(e, t, n, i) {
          return Ib.fromModelState(SD.moveToEndOfLine(e.cursorConfig, e.model, t.modelState, n, i));
        }
        static expandLineSelection(e, t) {
          const n = [];
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t[i],
              o = s.modelState.selection.startLineNumber,
              a = e.model.getLineCount();
            let c = s.modelState.selection.endLineNumber,
              l;
            c === a ? l = e.model.getLineMaxColumn(a) : (c++, l = 1), n[i] = Ib.fromModelState(new UW(new _t(o, 1, o, 1), 0, 0, new Yn(c, l), 0));
          }
          return n;
        }
        static moveToBeginningOfBuffer(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r];
            i[r] = Ib.fromModelState(SD.moveToBeginningOfBuffer(e.cursorConfig, e.model, o.modelState, n));
          }
          return i;
        }
        static moveToEndOfBuffer(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r];
            i[r] = Ib.fromModelState(SD.moveToEndOfBuffer(e.cursorConfig, e.model, o.modelState, n));
          }
          return i;
        }
        static selectAll(e, t) {
          const n = e.model.getLineCount(),
            i = e.model.getLineMaxColumn(n);
          return Ib.fromModelState(new UW(new _t(1, 1, 1, 1), 0, 0, new Yn(n, i), 0));
        }
        static line(e, t, n, i, r) {
          const s = e.model.validatePosition(i),
            o = r ? e.coordinatesConverter.validateViewPosition(new Yn(r.lineNumber, r.column), s) : e.coordinatesConverter.convertModelPositionToViewPosition(s);
          if (!n) {
            const c = e.model.getLineCount();
            let l = s.lineNumber + 1,
              u = 1;
            return l > c && (l = c, u = e.model.getLineMaxColumn(l)), Ib.fromModelState(new UW(new _t(s.lineNumber, 1, l, u), 2, 0, new Yn(l, u), 0));
          }
          const a = t.modelState.selectionStart.getStartPosition().lineNumber;
          if (s.lineNumber < a) return Ib.fromViewState(t.viewState.move(!0, o.lineNumber, 1, 0));
          if (s.lineNumber > a) {
            const c = e.getLineCount();
            let l = o.lineNumber + 1,
              u = 1;
            return l > c && (l = c, u = e.getLineMaxColumn(l)), Ib.fromViewState(t.viewState.move(!0, l, u, 0));
          } else {
            const c = t.modelState.selectionStart.getEndPosition();
            return Ib.fromModelState(t.modelState.move(!0, c.lineNumber, c.column, 0));
          }
        }
        static word(e, t, n, i) {
          const r = e.model.validatePosition(i);
          return Ib.fromModelState(T6.word(e.cursorConfig, e.model, t.modelState, n, r));
        }
        static cancelSelection(e, t) {
          if (!t.modelState.hasSelection()) return new Ib(t.modelState, t.viewState);
          const n = t.viewState.position.lineNumber,
            i = t.viewState.position.column;
          return Ib.fromViewState(new UW(new _t(n, i, n, i), 0, 0, new Yn(n, i), 0));
        }
        static moveTo(e, t, n, i, r) {
          if (n) {
            if (t.modelState.selectionStartKind === 1) return this.word(e, t, n, i);
            if (t.modelState.selectionStartKind === 2) return this.line(e, t, n, i, r);
          }
          const s = e.model.validatePosition(i),
            o = r ? e.coordinatesConverter.validateViewPosition(new Yn(r.lineNumber, r.column), s) : e.coordinatesConverter.convertModelPositionToViewPosition(s);
          return Ib.fromViewState(t.viewState.move(n, o.lineNumber, o.column, 0));
        }
        static simpleMove(e, t, n, i, r, s) {
          switch (n) {
            case _f.Direction.Left:
              return s === _f.Unit.HalfLine ? this._moveHalfLineLeft(e, t, i) : this._moveLeft(e, t, i, r);
            case _f.Direction.Right:
              return s === _f.Unit.HalfLine ? this._moveHalfLineRight(e, t, i) : this._moveRight(e, t, i, r);
            case _f.Direction.Up:
              return s === _f.Unit.WrappedLine ? this._moveUpByViewLines(e, t, i, r) : this._moveUpByModelLines(e, t, i, r);
            case _f.Direction.Down:
              return s === _f.Unit.WrappedLine ? this._moveDownByViewLines(e, t, i, r) : this._moveDownByModelLines(e, t, i, r);
            case _f.Direction.PrevBlankLine:
              return s === _f.Unit.WrappedLine ? t.map(o => Ib.fromViewState(SD.moveToPrevBlankLine(e.cursorConfig, e, o.viewState, i))) : t.map(o => Ib.fromModelState(SD.moveToPrevBlankLine(e.cursorConfig, e.model, o.modelState, i)));
            case _f.Direction.NextBlankLine:
              return s === _f.Unit.WrappedLine ? t.map(o => Ib.fromViewState(SD.moveToNextBlankLine(e.cursorConfig, e, o.viewState, i))) : t.map(o => Ib.fromModelState(SD.moveToNextBlankLine(e.cursorConfig, e.model, o.modelState, i)));
            case _f.Direction.WrappedLineStart:
              return this._moveToViewMinColumn(e, t, i);
            case _f.Direction.WrappedLineFirstNonWhitespaceCharacter:
              return this._moveToViewFirstNonWhitespaceColumn(e, t, i);
            case _f.Direction.WrappedLineColumnCenter:
              return this._moveToViewCenterColumn(e, t, i);
            case _f.Direction.WrappedLineEnd:
              return this._moveToViewMaxColumn(e, t, i);
            case _f.Direction.WrappedLineLastNonWhitespaceCharacter:
              return this._moveToViewLastNonWhitespaceColumn(e, t, i);
            default:
              return null;
          }
        }
        static viewportMove(e, t, n, i, r) {
          const s = e.getCompletelyVisibleViewRange(),
            o = e.coordinatesConverter.convertViewRangeToModelRange(s);
          switch (n) {
            case _f.Direction.ViewPortTop:
              {
                const a = this._firstLineNumberInRange(e.model, o, r),
                  c = e.model.getLineFirstNonWhitespaceColumn(a);
                return [this._moveToModelPosition(e, t[0], i, a, c)];
              }
            case _f.Direction.ViewPortBottom:
              {
                const a = this._lastLineNumberInRange(e.model, o, r),
                  c = e.model.getLineFirstNonWhitespaceColumn(a);
                return [this._moveToModelPosition(e, t[0], i, a, c)];
              }
            case _f.Direction.ViewPortCenter:
              {
                const a = Math.round((o.startLineNumber + o.endLineNumber) / 2),
                  c = e.model.getLineFirstNonWhitespaceColumn(a);
                return [this._moveToModelPosition(e, t[0], i, a, c)];
              }
            case _f.Direction.ViewPortIfOutside:
              {
                const a = [];
                for (let c = 0, l = t.length; c < l; c++) {
                  const u = t[c];
                  a[c] = this.findPositionInViewportIfOutside(e, u, s, i);
                }
                return a;
              }
            default:
              return null;
          }
        }
        static findPositionInViewportIfOutside(e, t, n, i) {
          const r = t.viewState.position.lineNumber;
          if (n.startLineNumber <= r && r <= n.endLineNumber - 1) return new Ib(t.modelState, t.viewState);
          {
            let s;
            r > n.endLineNumber - 1 ? s = n.endLineNumber - 1 : r < n.startLineNumber ? s = n.startLineNumber : s = r;
            const o = SD.vertical(e.cursorConfig, e, r, t.viewState.position.column, t.viewState.leftoverVisibleColumns, s, !1);
            return Ib.fromViewState(t.viewState.move(i, o.lineNumber, o.column, o.leftoverVisibleColumns));
          }
        }
        static _firstLineNumberInRange(e, t, n) {
          let i = t.startLineNumber;
          return t.startColumn !== e.getLineMinColumn(i) && i++, Math.min(t.endLineNumber, i + n - 1);
        }
        static _lastLineNumberInRange(e, t, n) {
          let i = t.startLineNumber;
          return t.startColumn !== e.getLineMinColumn(i) && i++, Math.max(i, t.endLineNumber - n + 1);
        }
        static _moveLeft(e, t, n, i) {
          return t.map(r => Ib.fromViewState(SD.moveLeft(e.cursorConfig, e, r.viewState, n, i)));
        }
        static _moveHalfLineLeft(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.viewState.position.lineNumber,
              c = Math.round(e.getLineLength(a) / 2);
            i[r] = Ib.fromViewState(SD.moveLeft(e.cursorConfig, e, o.viewState, n, c));
          }
          return i;
        }
        static _moveRight(e, t, n, i) {
          return t.map(r => Ib.fromViewState(SD.moveRight(e.cursorConfig, e, r.viewState, n, i)));
        }
        static _moveHalfLineRight(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.viewState.position.lineNumber,
              c = Math.round(e.getLineLength(a) / 2);
            i[r] = Ib.fromViewState(SD.moveRight(e.cursorConfig, e, o.viewState, n, c));
          }
          return i;
        }
        static _moveDownByViewLines(e, t, n, i) {
          const r = [];
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            r[s] = Ib.fromViewState(SD.moveDown(e.cursorConfig, e, a.viewState, n, i));
          }
          return r;
        }
        static _moveDownByModelLines(e, t, n, i) {
          const r = [];
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            r[s] = Ib.fromModelState(SD.moveDown(e.cursorConfig, e.model, a.modelState, n, i));
          }
          return r;
        }
        static _moveUpByViewLines(e, t, n, i) {
          const r = [];
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            r[s] = Ib.fromViewState(SD.moveUp(e.cursorConfig, e, a.viewState, n, i));
          }
          return r;
        }
        static _moveUpByModelLines(e, t, n, i) {
          const r = [];
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            r[s] = Ib.fromModelState(SD.moveUp(e.cursorConfig, e.model, a.modelState, n, i));
          }
          return r;
        }
        static _moveToViewPosition(e, t, n, i, r) {
          return Ib.fromViewState(t.viewState.move(n, i, r, 0));
        }
        static _moveToModelPosition(e, t, n, i, r) {
          return Ib.fromModelState(t.modelState.move(n, i, r, 0));
        }
        static _moveToViewMinColumn(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.viewState.position.lineNumber,
              c = e.getLineMinColumn(a);
            i[r] = this._moveToViewPosition(e, o, n, a, c);
          }
          return i;
        }
        static _moveToViewFirstNonWhitespaceColumn(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.viewState.position.lineNumber,
              c = e.getLineFirstNonWhitespaceColumn(a);
            i[r] = this._moveToViewPosition(e, o, n, a, c);
          }
          return i;
        }
        static _moveToViewCenterColumn(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.viewState.position.lineNumber,
              c = Math.round((e.getLineMaxColumn(a) + e.getLineMinColumn(a)) / 2);
            i[r] = this._moveToViewPosition(e, o, n, a, c);
          }
          return i;
        }
        static _moveToViewMaxColumn(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.viewState.position.lineNumber,
              c = e.getLineMaxColumn(a);
            i[r] = this._moveToViewPosition(e, o, n, a, c);
          }
          return i;
        }
        static _moveToViewLastNonWhitespaceColumn(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = o.viewState.position.lineNumber,
              c = e.getLineLastNonWhitespaceColumn(a);
            i[r] = this._moveToViewPosition(e, o, n, a, c);
          }
          return i;
        }
      }, (e => {
        const t = function (s) {
          if (!up(s)) return !1;
          const o = s;
          return !(!ns(o.to) || !dm(o.select) && !kI(o.select) || !dm(o.by) && !ns(o.by) || !dm(o.value) && !R0(o.value));
        };
        e.metadata = {
          description: "Move cursor to a logical position in the view",
          args: [{
            name: "Cursor move argument object",
            description: `Property-value pairs that can be passed through this argument:
					* 'to': A mandatory logical position value providing where to move the cursor.
						\`\`\`
						'left', 'right', 'up', 'down', 'prevBlankLine', 'nextBlankLine',
						'wrappedLineStart', 'wrappedLineEnd', 'wrappedLineColumnCenter'
						'wrappedLineFirstNonWhitespaceCharacter', 'wrappedLineLastNonWhitespaceCharacter'
						'viewPortTop', 'viewPortCenter', 'viewPortBottom', 'viewPortIfOutside'
						\`\`\`
					* 'by': Unit to move. Default is computed based on 'to' value.
						\`\`\`
						'line', 'wrappedLine', 'character', 'halfLine'
						\`\`\`
					* 'value': Number of units to move. Default is '1'.
					* 'select': If 'true' makes the selection. Default is 'false'.
				`,
            constraint: t,
            schema: {
              type: "object",
              required: ["to"],
              properties: {
                to: {
                  type: "string",
                  enum: ["left", "right", "up", "down", "prevBlankLine", "nextBlankLine", "wrappedLineStart", "wrappedLineEnd", "wrappedLineColumnCenter", "wrappedLineFirstNonWhitespaceCharacter", "wrappedLineLastNonWhitespaceCharacter", "viewPortTop", "viewPortCenter", "viewPortBottom", "viewPortIfOutside"]
                },
                by: {
                  type: "string",
                  enum: ["line", "wrappedLine", "character", "halfLine"]
                },
                value: {
                  type: "number",
                  default: 1
                },
                select: {
                  type: "boolean",
                  default: !1
                }
              }
            }
          }]
        }, e.RawDirection = {
          Left: "left",
          Right: "right",
          Up: "up",
          Down: "down",
          PrevBlankLine: "prevBlankLine",
          NextBlankLine: "nextBlankLine",
          WrappedLineStart: "wrappedLineStart",
          WrappedLineFirstNonWhitespaceCharacter: "wrappedLineFirstNonWhitespaceCharacter",
          WrappedLineColumnCenter: "wrappedLineColumnCenter",
          WrappedLineEnd: "wrappedLineEnd",
          WrappedLineLastNonWhitespaceCharacter: "wrappedLineLastNonWhitespaceCharacter",
          ViewPortTop: "viewPortTop",
          ViewPortCenter: "viewPortCenter",
          ViewPortBottom: "viewPortBottom",
          ViewPortIfOutside: "viewPortIfOutside"
        }, e.RawUnit = {
          Line: "line",
          WrappedLine: "wrappedLine",
          Character: "character",
          HalfLine: "halfLine"
        };
        function n(s) {
          if (!s.to) return null;
          let o;
          switch (s.to) {
            case e.RawDirection.Left:
              o = 0;
              break;
            case e.RawDirection.Right:
              o = 1;
              break;
            case e.RawDirection.Up:
              o = 2;
              break;
            case e.RawDirection.Down:
              o = 3;
              break;
            case e.RawDirection.PrevBlankLine:
              o = 4;
              break;
            case e.RawDirection.NextBlankLine:
              o = 5;
              break;
            case e.RawDirection.WrappedLineStart:
              o = 6;
              break;
            case e.RawDirection.WrappedLineFirstNonWhitespaceCharacter:
              o = 7;
              break;
            case e.RawDirection.WrappedLineColumnCenter:
              o = 8;
              break;
            case e.RawDirection.WrappedLineEnd:
              o = 9;
              break;
            case e.RawDirection.WrappedLineLastNonWhitespaceCharacter:
              o = 10;
              break;
            case e.RawDirection.ViewPortTop:
              o = 11;
              break;
            case e.RawDirection.ViewPortBottom:
              o = 13;
              break;
            case e.RawDirection.ViewPortCenter:
              o = 12;
              break;
            case e.RawDirection.ViewPortIfOutside:
              o = 14;
              break;
            default:
              return null;
          }
          let a = 0;
          switch (s.by) {
            case e.RawUnit.Line:
              a = 1;
              break;
            case e.RawUnit.WrappedLine:
              a = 2;
              break;
            case e.RawUnit.Character:
              a = 3;
              break;
            case e.RawUnit.HalfLine:
              a = 4;
              break;
          }
          return {
            direction: o,
            unit: a,
            select: !!s.select,
            value: s.value || 1
          };
        }
        e.parse = n;
        let i;
        (s => {
          s[s.Left = 0] = "Left", s[s.Right = 1] = "Right", s[s.Up = 2] = "Up", s[s.Down = 3] = "Down", s[s.PrevBlankLine = 4] = "PrevBlankLine", s[s.NextBlankLine = 5] = "NextBlankLine", s[s.WrappedLineStart = 6] = "WrappedLineStart", s[s.WrappedLineFirstNonWhitespaceCharacter = 7] = "WrappedLineFirstNonWhitespaceCharacter", s[s.WrappedLineColumnCenter = 8] = "WrappedLineColumnCenter", s[s.WrappedLineEnd = 9] = "WrappedLineEnd", s[s.WrappedLineLastNonWhitespaceCharacter = 10] = "WrappedLineLastNonWhitespaceCharacter", s[s.ViewPortTop = 11] = "ViewPortTop", s[s.ViewPortCenter = 12] = "ViewPortCenter", s[s.ViewPortBottom = 13] = "ViewPortBottom", s[s.ViewPortIfOutside = 14] = "ViewPortIfOutside";
        })(i = e.Direction || (e.Direction = {}));
        let r;
        (s => {
          s[s.None = 0] = "None", s[s.Line = 1] = "Line", s[s.WrappedLine = 2] = "WrappedLine", s[s.Character = 3] = "Character", s[s.HalfLine = 4] = "HalfLine";
        })(r = e.Unit || (e.Unit = {}));
      })(_f || (_f = {}));
    }
  });