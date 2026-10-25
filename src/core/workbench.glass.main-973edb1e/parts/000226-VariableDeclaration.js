var TW,
  uai,
  QIr = L({
    "cursorWordOperations.js"() {
      "use strict";

      E(), T0(), Da(), o0e(), uKo(), cai(), qc(), Js(), TW = class S9 {
        static _createWord(e, n, i, r, s) {
          return {
            start: r,
            end: s,
            wordType: n,
            nextCharClass: i
          };
        }
        static _createIntlWord(e, n) {
          return {
            start: e.index,
            end: e.index + e.segment.length,
            wordType: 1,
            nextCharClass: n
          };
        }
        static _findPreviousWordOnLine(e, n, i) {
          const r = n.getLineContent(i.lineNumber);
          return this._doFindPreviousWordOnLine(r, e, i);
        }
        static _doFindPreviousWordOnLine(e, n, i) {
          let r = 0;
          const s = n.findPrevIntlWordBeforeOrAtOffset(e, i.column - 2);
          for (let o = i.column - 2; o >= 0; o--) {
            const a = e.charCodeAt(o),
              l = n.get(a);
            if (s && o === s.index) return this._createIntlWord(s, l);
            if (l === 0) {
              if (r === 2) return this._createWord(e, r, l, o + 1, this._findEndOfWord(e, n, r, o + 1));
              r = 1;
            } else if (l === 2) {
              if (r === 1) return this._createWord(e, r, l, o + 1, this._findEndOfWord(e, n, r, o + 1));
              r = 2;
            } else if (l === 1 && r !== 0) return this._createWord(e, r, l, o + 1, this._findEndOfWord(e, n, r, o + 1));
          }
          return r !== 0 ? this._createWord(e, r, 1, 0, this._findEndOfWord(e, n, r, 0)) : null;
        }
        static _findEndOfWord(e, n, i, r) {
          const s = n.findNextIntlWordAtOrAfterOffset(e, r),
            o = e.length;
          for (let a = r; a < o; a++) {
            const l = e.charCodeAt(a),
              c = n.get(l);
            if (s && a === s.index + s.segment.length || c === 1 || i === 1 && c === 2 || i === 2 && c === 0) return a;
          }
          return o;
        }
        static _findNextWordOnLine(e, n, i) {
          const r = n.getLineContent(i.lineNumber);
          return this._doFindNextWordOnLine(r, e, i);
        }
        static _doFindNextWordOnLine(e, n, i) {
          let r = 0;
          const s = e.length,
            o = n.findNextIntlWordAtOrAfterOffset(e, i.column - 1);
          for (let a = i.column - 1; a < s; a++) {
            const l = e.charCodeAt(a),
              c = n.get(l);
            if (o && a === o.index) return this._createIntlWord(o, c);
            if (c === 0) {
              if (r === 2) return this._createWord(e, r, c, this._findStartOfWord(e, n, r, a - 1), a);
              r = 1;
            } else if (c === 2) {
              if (r === 1) return this._createWord(e, r, c, this._findStartOfWord(e, n, r, a - 1), a);
              r = 2;
            } else if (c === 1 && r !== 0) return this._createWord(e, r, c, this._findStartOfWord(e, n, r, a - 1), a);
          }
          return r !== 0 ? this._createWord(e, r, 1, this._findStartOfWord(e, n, r, s - 1), s) : null;
        }
        static _findStartOfWord(e, n, i, r) {
          const s = n.findPrevIntlWordBeforeOrAtOffset(e, r);
          for (let o = r; o >= 0; o--) {
            const a = e.charCodeAt(o),
              l = n.get(a);
            if (s && o === s.index) return o;
            if (l === 1 || i === 1 && l === 2 || i === 2 && l === 0) return o + 1;
          }
          return 0;
        }
        static moveWordLeft(e, n, i, r, s) {
          let o = i.lineNumber,
            a = i.column;
          a === 1 && o > 1 && (o = o - 1, a = n.getLineMaxColumn(o));
          let l = S9._findPreviousWordOnLine(e, n, new rr(o, a));
          if (r === 0) return new rr(o, l ? l.start + 1 : 1);
          if (r === 1) return !s && l && l.wordType === 2 && l.end - l.start === 1 && l.nextCharClass === 0 && (l = S9._findPreviousWordOnLine(e, n, new rr(o, l.start + 1))), new rr(o, l ? l.start + 1 : 1);
          if (r === 3) {
            for (; l && l.wordType === 2;) l = S9._findPreviousWordOnLine(e, n, new rr(o, l.start + 1));
            return new rr(o, l ? l.start + 1 : 1);
          }
          return l && a <= l.end + 1 && (l = S9._findPreviousWordOnLine(e, n, new rr(o, l.start + 1))), new rr(o, l ? l.end + 1 : 1);
        }
        static _moveWordPartLeft(e, n) {
          const i = n.lineNumber,
            r = e.getLineMaxColumn(i);
          if (n.column === 1) return i > 1 ? new rr(i - 1, e.getLineMaxColumn(i - 1)) : n;
          const s = e.getLineContent(i);
          for (let o = n.column - 1; o > 1; o--) {
            const a = s.charCodeAt(o - 2),
              l = s.charCodeAt(o - 1);
            if (a === li.Underline && l !== li.Underline) return new rr(i, o);
            if (a === li.Dash && l !== li.Dash) return new rr(i, o);
            if ((Y_t(a) || syr(a)) && dAe(l)) return new rr(i, o);
            if (dAe(a) && dAe(l) && o + 1 < r) {
              const c = s.charCodeAt(o);
              if (Y_t(c) || syr(c)) return new rr(i, o);
            }
          }
          return new rr(i, 1);
        }
        static moveWordRight(e, n, i, r) {
          let s = i.lineNumber,
            o = i.column,
            a = !1;
          o === n.getLineMaxColumn(s) && s < n.getLineCount() && (a = !0, s = s + 1, o = 1);
          let l = S9._findNextWordOnLine(e, n, new rr(s, o));
          if (r === 2) l && l.wordType === 2 && l.end - l.start === 1 && l.nextCharClass === 0 && (l = S9._findNextWordOnLine(e, n, new rr(s, l.end + 1))), l ? o = l.end + 1 : o = n.getLineMaxColumn(s);else if (r === 3) {
            for (a && (o = 0); l && (l.wordType === 2 || l.start + 1 <= o);) l = S9._findNextWordOnLine(e, n, new rr(s, l.end + 1));
            l ? o = l.start + 1 : o = n.getLineMaxColumn(s);
          } else l && !a && o >= l.start + 1 && (l = S9._findNextWordOnLine(e, n, new rr(s, l.end + 1))), l ? o = l.start + 1 : o = n.getLineMaxColumn(s);
          return new rr(s, o);
        }
        static _moveWordPartRight(e, n) {
          const i = n.lineNumber,
            r = e.getLineMaxColumn(i);
          if (n.column === r) return i < e.getLineCount() ? new rr(i + 1, 1) : n;
          const s = e.getLineContent(i);
          for (let o = n.column + 1; o < r; o++) {
            const a = s.charCodeAt(o - 2),
              l = s.charCodeAt(o - 1);
            if (a !== li.Underline && l === li.Underline) return new rr(i, o);
            if (a !== li.Dash && l === li.Dash) return new rr(i, o);
            if ((Y_t(a) || syr(a)) && dAe(l)) return new rr(i, o);
            if (dAe(a) && dAe(l) && o + 1 < r) {
              const c = s.charCodeAt(o);
              if (Y_t(c) || syr(c)) return new rr(i, o);
            }
          }
          return new rr(i, r);
        }
        static _deleteWordLeftWhitespace(e, n) {
          const i = e.getLineContent(n.lineNumber),
            r = n.column - 2,
            s = cAe(i, r);
          return s + 1 < r ? new zt(n.lineNumber, s + 2, n.lineNumber, n.column) : null;
        }
        static deleteWordLeft(e, n) {
          const i = e.wordSeparators,
            r = e.model,
            s = e.selection,
            o = e.whitespaceHeuristics;
          if (!s.isEmpty()) return s;
          if (oai.isAutoClosingPairDelete(e.autoClosingDelete, e.autoClosingBrackets, e.autoClosingQuotes, e.autoClosingPairs.autoClosingPairsOpenByEnd, e.model, [e.selection], e.autoClosedCharacters)) {
            const d = e.selection.getPosition();
            return new zt(d.lineNumber, d.column - 1, d.lineNumber, d.column + 1);
          }
          const a = new rr(s.positionLineNumber, s.positionColumn);
          let l = a.lineNumber,
            c = a.column;
          if (l === 1 && c === 1) return null;
          if (o) {
            const d = this._deleteWordLeftWhitespace(r, a);
            if (d) return d;
          }
          let u = S9._findPreviousWordOnLine(i, r, a);
          return n === 0 ? u ? c = u.start + 1 : c > 1 ? c = 1 : (l--, c = r.getLineMaxColumn(l)) : (u && c <= u.end + 1 && (u = S9._findPreviousWordOnLine(i, r, new rr(l, u.start + 1))), u ? c = u.end + 1 : c > 1 ? c = 1 : (l--, c = r.getLineMaxColumn(l))), new zt(l, c, a.lineNumber, a.column);
        }
        static deleteInsideWord(e, n, i) {
          if (!i.isEmpty()) return i;
          const r = new rr(i.positionLineNumber, i.positionColumn),
            s = this._deleteInsideWordWhitespace(n, r);
          return s || this._deleteInsideWordDetermineDeleteRange(e, n, r);
        }
        static _charAtIsWhitespace(e, n) {
          const i = e.charCodeAt(n);
          return i === li.Space || i === li.Tab;
        }
        static _deleteInsideWordWhitespace(e, n) {
          const i = e.getLineContent(n.lineNumber),
            r = i.length;
          if (r === 0) return null;
          let s = Math.max(n.column - 2, 0);
          if (!this._charAtIsWhitespace(i, s)) return null;
          let o = Math.min(n.column - 1, r - 1);
          if (!this._charAtIsWhitespace(i, o)) return null;
          for (; s > 0 && this._charAtIsWhitespace(i, s - 1);) s--;
          for (; o + 1 < r && this._charAtIsWhitespace(i, o + 1);) o++;
          return new zt(n.lineNumber, s + 1, n.lineNumber, o + 2);
        }
        static _deleteInsideWordDetermineDeleteRange(e, n, i) {
          const r = n.getLineContent(i.lineNumber),
            s = r.length;
          if (s === 0) return i.lineNumber > 1 ? new zt(i.lineNumber - 1, n.getLineMaxColumn(i.lineNumber - 1), i.lineNumber, 1) : i.lineNumber < n.getLineCount() ? new zt(i.lineNumber, 1, i.lineNumber + 1, 1) : new zt(i.lineNumber, 1, i.lineNumber, 1);
          const o = d => d.start + 1 <= i.column && i.column <= d.end + 1,
            a = (d, h) => (d = Math.min(d, i.column), h = Math.max(h, i.column), new zt(i.lineNumber, d, i.lineNumber, h)),
            l = d => {
              let h = d.start + 1,
                p = d.end + 1,
                f = !1;
              for (; p - 1 < s && this._charAtIsWhitespace(r, p - 1);) f = !0, p++;
              if (!f) for (; h > 1 && this._charAtIsWhitespace(r, h - 2);) h--;
              return a(h, p);
            },
            c = S9._findPreviousWordOnLine(e, n, i);
          if (c && o(c)) return l(c);
          const u = S9._findNextWordOnLine(e, n, i);
          return u && o(u) ? l(u) : c && u ? a(c.end + 1, u.start + 1) : c ? a(c.start + 1, c.end + 1) : u ? a(u.start + 1, u.end + 1) : a(1, s + 1);
        }
        static _deleteWordPartLeft(e, n) {
          if (!n.isEmpty()) return n;
          const i = n.getPosition(),
            r = S9._moveWordPartLeft(e, i);
          return new zt(i.lineNumber, i.column, r.lineNumber, r.column);
        }
        static _findFirstNonWhitespaceChar(e, n) {
          const i = e.length;
          for (let r = n; r < i; r++) {
            const s = e.charAt(r);
            if (s !== " " && s !== "	") return r;
          }
          return i;
        }
        static _deleteWordRightWhitespace(e, n) {
          const i = e.getLineContent(n.lineNumber),
            r = n.column - 1,
            s = this._findFirstNonWhitespaceChar(i, r);
          return r + 1 < s ? new zt(n.lineNumber, n.column, n.lineNumber, s + 1) : null;
        }
        static deleteWordRight(e, n) {
          const i = e.wordSeparators,
            r = e.model,
            s = e.selection,
            o = e.whitespaceHeuristics;
          if (!s.isEmpty()) return s;
          const a = new rr(s.positionLineNumber, s.positionColumn);
          let l = a.lineNumber,
            c = a.column;
          const u = r.getLineCount(),
            d = r.getLineMaxColumn(l);
          if (l === u && c === d) return null;
          if (o) {
            const p = this._deleteWordRightWhitespace(r, a);
            if (p) return p;
          }
          let h = S9._findNextWordOnLine(i, r, a);
          return n === 2 ? h ? c = h.end + 1 : c < d || l === u ? c = d : (l++, h = S9._findNextWordOnLine(i, r, new rr(l, 1)), h ? c = h.start + 1 : c = r.getLineMaxColumn(l)) : (h && c >= h.start + 1 && (h = S9._findNextWordOnLine(i, r, new rr(l, h.end + 1))), h ? c = h.start + 1 : c < d || l === u ? c = d : (l++, h = S9._findNextWordOnLine(i, r, new rr(l, 1)), h ? c = h.start + 1 : c = r.getLineMaxColumn(l))), new zt(l, c, a.lineNumber, a.column);
        }
        static _deleteWordPartRight(e, n) {
          if (!n.isEmpty()) return n;
          const i = n.getPosition(),
            r = S9._moveWordPartRight(e, i);
          return new zt(i.lineNumber, i.column, r.lineNumber, r.column);
        }
        static _createWordAtPosition(e, n, i) {
          const r = new zt(n, i.start + 1, n, i.end + 1);
          return {
            word: e.getValueInRange(r),
            startColumn: r.startColumn,
            endColumn: r.endColumn
          };
        }
        static getWordAtPosition(e, n, i, r) {
          const s = a0e(n, i),
            o = S9._findPreviousWordOnLine(s, e, r);
          if (o && o.wordType === 1 && o.start <= r.column - 1 && r.column - 1 <= o.end) return S9._createWordAtPosition(e, r.lineNumber, o);
          const a = S9._findNextWordOnLine(s, e, r);
          return a && a.wordType === 1 && a.start <= r.column - 1 && r.column - 1 <= a.end ? S9._createWordAtPosition(e, r.lineNumber, a) : null;
        }
        static word(e, n, i, r, s) {
          const o = a0e(e.wordSeparators, e.wordSegmenterLocales),
            a = S9._findPreviousWordOnLine(o, n, s),
            l = S9._findNextWordOnLine(o, n, s);
          if (!r) {
            let p, f;
            return a && a.wordType === 1 && a.start <= s.column - 1 && s.column - 1 <= a.end ? (p = a.start + 1, f = a.end + 1) : l && l.wordType === 1 && l.start <= s.column - 1 && s.column - 1 <= l.end ? (p = l.start + 1, f = l.end + 1) : (a ? p = a.end + 1 : p = 1, l ? f = l.start + 1 : f = n.getLineMaxColumn(s.lineNumber)), new fZ(new zt(s.lineNumber, p, s.lineNumber, f), 1, 0, new rr(s.lineNumber, f), 0);
          }
          let c, u;
          a && a.wordType === 1 && a.start < s.column - 1 && s.column - 1 < a.end ? (c = a.start + 1, u = a.end + 1) : l && l.wordType === 1 && l.start < s.column - 1 && s.column - 1 < l.end ? (c = l.start + 1, u = l.end + 1) : (c = s.column, u = s.column);
          const d = s.lineNumber;
          let h;
          if (i.selectionStart.containsPosition(s)) h = i.selectionStart.endColumn;else if (s.isBeforeOrEqual(i.selectionStart.getStartPosition())) {
            h = c;
            const p = new rr(d, h);
            i.selectionStart.containsPosition(p) && (h = i.selectionStart.endColumn);
          } else {
            h = u;
            const p = new rr(d, h);
            i.selectionStart.containsPosition(p) && (h = i.selectionStart.startColumn);
          }
          return i.move(!0, d, h, 0);
        }
      }, uai = class extends TW {
        static deleteWordPartLeft(t) {
          const e = XIr([TW.deleteWordLeft(t, 0), TW.deleteWordLeft(t, 2), TW._deleteWordPartLeft(t.model, t.selection)]);
          return e.sort(zt.compareRangesUsingEnds), e[2];
        }
        static deleteWordPartRight(t) {
          const e = XIr([TW.deleteWordRight(t, 0), TW.deleteWordRight(t, 2), TW._deleteWordPartRight(t.model, t.selection)]);
          return e.sort(zt.compareRangesUsingStarts), e[0];
        }
        static moveWordPartLeft(t, e, n, i) {
          const r = XIr([TW.moveWordLeft(t, e, n, 0, i), TW.moveWordLeft(t, e, n, 2, i), TW._moveWordPartLeft(e, n)]);
          return r.sort(rr.compare), r[2];
        }
        static moveWordPartRight(t, e, n) {
          const i = XIr([TW.moveWordRight(t, e, n, 0), TW.moveWordRight(t, e, n, 2), TW._moveWordPartRight(e, n)]);
          return i.sort(rr.compare), i[0];
        }
      };
    }
  }),
  jj,
  z_,
  fKo = L({
    "cursorMoveCommands.js"() {
      "use strict";

      E(), Eo(), o0e(), cKo(), QIr(), qc(), Js(), jj = class {
        static addCursorDown(t, e, n) {
          const i = [];
          let r = 0;
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            i[r++] = new jS(a.modelState, a.viewState), n ? i[r++] = jS.fromModelState(sO.translateDown(t.cursorConfig, t.model, a.modelState)) : i[r++] = jS.fromViewState(sO.translateDown(t.cursorConfig, t, a.viewState));
          }
          return i;
        }
        static addCursorUp(t, e, n) {
          const i = [];
          let r = 0;
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            i[r++] = new jS(a.modelState, a.viewState), n ? i[r++] = jS.fromModelState(sO.translateUp(t.cursorConfig, t.model, a.modelState)) : i[r++] = jS.fromViewState(sO.translateUp(t.cursorConfig, t, a.viewState));
          }
          return i;
        }
        static moveToBeginningOfLine(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r];
            i[r] = this._moveToLineStart(t, o, n);
          }
          return i;
        }
        static _moveToLineStart(t, e, n) {
          const i = e.viewState.position.column,
            r = e.modelState.position.column,
            s = i === r,
            o = e.viewState.position.lineNumber,
            a = t.getLineFirstNonWhitespaceColumn(o);
          return !s && !(i === a) ? this._moveToLineStartByView(t, e, n) : this._moveToLineStartByModel(t, e, n);
        }
        static _moveToLineStartByView(t, e, n) {
          return jS.fromViewState(sO.moveToBeginningOfLine(t.cursorConfig, t, e.viewState, n));
        }
        static _moveToLineStartByModel(t, e, n) {
          return jS.fromModelState(sO.moveToBeginningOfLine(t.cursorConfig, t.model, e.modelState, n));
        }
        static moveToEndOfLine(t, e, n, i) {
          const r = [];
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            r[s] = this._moveToLineEnd(t, a, n, i);
          }
          return r;
        }
        static _moveToLineEnd(t, e, n, i) {
          const r = e.viewState.position,
            s = t.getLineMaxColumn(r.lineNumber),
            o = r.column === s,
            a = e.modelState.position,
            l = t.model.getLineMaxColumn(a.lineNumber),
            c = s - r.column === l - a.column;
          return o || c ? this._moveToLineEndByModel(t, e, n, i) : this._moveToLineEndByView(t, e, n, i);
        }
        static _moveToLineEndByView(t, e, n, i) {
          return jS.fromViewState(sO.moveToEndOfLine(t.cursorConfig, t, e.viewState, n, i));
        }
        static _moveToLineEndByModel(t, e, n, i) {
          return jS.fromModelState(sO.moveToEndOfLine(t.cursorConfig, t.model, e.modelState, n, i));
        }
        static expandLineSelection(t, e) {
          const n = [];
          for (let i = 0, r = e.length; i < r; i++) {
            const s = e[i],
              o = s.modelState.selection.startLineNumber,
              a = t.model.getLineCount();
            let l = s.modelState.selection.endLineNumber,
              c;
            l === a ? c = t.model.getLineMaxColumn(a) : (l++, c = 1), n[i] = jS.fromModelState(new fZ(new zt(o, 1, o, 1), 0, 0, new rr(l, c), 0));
          }
          return n;
        }
        static moveToBeginningOfBuffer(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r];
            i[r] = jS.fromModelState(sO.moveToBeginningOfBuffer(t.cursorConfig, t.model, o.modelState, n));
          }
          return i;
        }
        static moveToEndOfBuffer(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r];
            i[r] = jS.fromModelState(sO.moveToEndOfBuffer(t.cursorConfig, t.model, o.modelState, n));
          }
          return i;
        }
        static selectAll(t, e) {
          const n = t.model.getLineCount(),
            i = t.model.getLineMaxColumn(n);
          return jS.fromModelState(new fZ(new zt(1, 1, 1, 1), 0, 0, new rr(n, i), 0));
        }
        static line(t, e, n, i, r) {
          const s = t.model.validatePosition(i),
            o = r ? t.coordinatesConverter.validateViewPosition(new rr(r.lineNumber, r.column), s) : t.coordinatesConverter.convertModelPositionToViewPosition(s);
          if (!n) {
            const l = t.model.getLineCount();
            let c = s.lineNumber + 1,
              u = 1;
            return c > l && (c = l, u = t.model.getLineMaxColumn(c)), jS.fromModelState(new fZ(new zt(s.lineNumber, 1, c, u), 2, 0, new rr(c, u), 0));
          }
          const a = e.modelState.selectionStart.getStartPosition().lineNumber;
          if (s.lineNumber < a) return jS.fromViewState(e.viewState.move(!0, o.lineNumber, 1, 0));
          if (s.lineNumber > a) {
            const l = t.getLineCount();
            let c = o.lineNumber + 1,
              u = 1;
            return c > l && (c = l, u = t.getLineMaxColumn(c)), jS.fromViewState(e.viewState.move(!0, c, u, 0));
          } else {
            const l = e.modelState.selectionStart.getEndPosition();
            return jS.fromModelState(e.modelState.move(!0, l.lineNumber, l.column, 0));
          }
        }
        static word(t, e, n, i) {
          const r = t.model.validatePosition(i);
          return jS.fromModelState(TW.word(t.cursorConfig, t.model, e.modelState, n, r));
        }
        static cancelSelection(t, e) {
          if (!e.modelState.hasSelection()) return new jS(e.modelState, e.viewState);
          const n = e.viewState.position.lineNumber,
            i = e.viewState.position.column;
          return jS.fromViewState(new fZ(new zt(n, i, n, i), 0, 0, new rr(n, i), 0));
        }
        static moveTo(t, e, n, i, r) {
          if (n) {
            if (e.modelState.selectionStartKind === 1) return this.word(t, e, n, i);
            if (e.modelState.selectionStartKind === 2) return this.line(t, e, n, i, r);
          }
          const s = t.model.validatePosition(i),
            o = r ? t.coordinatesConverter.validateViewPosition(new rr(r.lineNumber, r.column), s) : t.coordinatesConverter.convertModelPositionToViewPosition(s);
          return jS.fromViewState(e.viewState.move(n, o.lineNumber, o.column, 0));
        }
        static simpleMove(t, e, n, i, r, s) {
          switch (n) {
            case z_.Direction.Left:
              return s === z_.Unit.HalfLine ? this._moveHalfLineLeft(t, e, i) : this._moveLeft(t, e, i, r);
            case z_.Direction.Right:
              return s === z_.Unit.HalfLine ? this._moveHalfLineRight(t, e, i) : this._moveRight(t, e, i, r);
            case z_.Direction.Up:
              return s === z_.Unit.WrappedLine ? this._moveUpByViewLines(t, e, i, r) : this._moveUpByModelLines(t, e, i, r);
            case z_.Direction.Down:
              return s === z_.Unit.WrappedLine ? this._moveDownByViewLines(t, e, i, r) : this._moveDownByModelLines(t, e, i, r);
            case z_.Direction.PrevBlankLine:
              return s === z_.Unit.WrappedLine ? e.map(o => jS.fromViewState(sO.moveToPrevBlankLine(t.cursorConfig, t, o.viewState, i))) : e.map(o => jS.fromModelState(sO.moveToPrevBlankLine(t.cursorConfig, t.model, o.modelState, i)));
            case z_.Direction.NextBlankLine:
              return s === z_.Unit.WrappedLine ? e.map(o => jS.fromViewState(sO.moveToNextBlankLine(t.cursorConfig, t, o.viewState, i))) : e.map(o => jS.fromModelState(sO.moveToNextBlankLine(t.cursorConfig, t.model, o.modelState, i)));
            case z_.Direction.WrappedLineStart:
              return this._moveToViewMinColumn(t, e, i);
            case z_.Direction.WrappedLineFirstNonWhitespaceCharacter:
              return this._moveToViewFirstNonWhitespaceColumn(t, e, i);
            case z_.Direction.WrappedLineColumnCenter:
              return this._moveToViewCenterColumn(t, e, i);
            case z_.Direction.WrappedLineEnd:
              return this._moveToViewMaxColumn(t, e, i);
            case z_.Direction.WrappedLineLastNonWhitespaceCharacter:
              return this._moveToViewLastNonWhitespaceColumn(t, e, i);
            default:
              return null;
          }
        }
        static viewportMove(t, e, n, i, r) {
          const s = t.getCompletelyVisibleViewRange(),
            o = t.coordinatesConverter.convertViewRangeToModelRange(s);
          switch (n) {
            case z_.Direction.ViewPortTop:
              {
                const a = this._firstLineNumberInRange(t.model, o, r),
                  l = t.model.getLineFirstNonWhitespaceColumn(a);
                return [this._moveToModelPosition(t, e[0], i, a, l)];
              }
            case z_.Direction.ViewPortBottom:
              {
                const a = this._lastLineNumberInRange(t.model, o, r),
                  l = t.model.getLineFirstNonWhitespaceColumn(a);
                return [this._moveToModelPosition(t, e[0], i, a, l)];
              }
            case z_.Direction.ViewPortCenter:
              {
                const a = Math.round((o.startLineNumber + o.endLineNumber) / 2),
                  l = t.model.getLineFirstNonWhitespaceColumn(a);
                return [this._moveToModelPosition(t, e[0], i, a, l)];
              }
            case z_.Direction.ViewPortIfOutside:
              {
                const a = [];
                for (let l = 0, c = e.length; l < c; l++) {
                  const u = e[l];
                  a[l] = this.findPositionInViewportIfOutside(t, u, s, i);
                }
                return a;
              }
            default:
              return null;
          }
        }
        static findPositionInViewportIfOutside(t, e, n, i) {
          const r = e.viewState.position.lineNumber;
          if (n.startLineNumber <= r && r <= n.endLineNumber - 1) return new jS(e.modelState, e.viewState);
          {
            let s;
            r > n.endLineNumber - 1 ? s = n.endLineNumber - 1 : r < n.startLineNumber ? s = n.startLineNumber : s = r;
            const o = sO.vertical(t.cursorConfig, t, r, e.viewState.position.column, e.viewState.leftoverVisibleColumns, s, !1);
            return jS.fromViewState(e.viewState.move(i, o.lineNumber, o.column, o.leftoverVisibleColumns));
          }
        }
        static _firstLineNumberInRange(t, e, n) {
          let i = e.startLineNumber;
          return e.startColumn !== t.getLineMinColumn(i) && i++, Math.min(e.endLineNumber, i + n - 1);
        }
        static _lastLineNumberInRange(t, e, n) {
          let i = e.startLineNumber;
          return e.startColumn !== t.getLineMinColumn(i) && i++, Math.max(i, e.endLineNumber - n + 1);
        }
        static _moveLeft(t, e, n, i) {
          return e.map(r => jS.fromViewState(sO.moveLeft(t.cursorConfig, t, r.viewState, n, i)));
        }
        static _moveHalfLineLeft(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.viewState.position.lineNumber,
              l = Math.round(t.getLineLength(a) / 2);
            i[r] = jS.fromViewState(sO.moveLeft(t.cursorConfig, t, o.viewState, n, l));
          }
          return i;
        }
        static _moveRight(t, e, n, i) {
          return e.map(r => jS.fromViewState(sO.moveRight(t.cursorConfig, t, r.viewState, n, i)));
        }
        static _moveHalfLineRight(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.viewState.position.lineNumber,
              l = Math.round(t.getLineLength(a) / 2);
            i[r] = jS.fromViewState(sO.moveRight(t.cursorConfig, t, o.viewState, n, l));
          }
          return i;
        }
        static _moveDownByViewLines(t, e, n, i) {
          const r = [];
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            r[s] = jS.fromViewState(sO.moveDown(t.cursorConfig, t, a.viewState, n, i));
          }
          return r;
        }
        static _moveDownByModelLines(t, e, n, i) {
          const r = [];
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            r[s] = jS.fromModelState(sO.moveDown(t.cursorConfig, t.model, a.modelState, n, i));
          }
          return r;
        }
        static _moveUpByViewLines(t, e, n, i) {
          const r = [];
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            r[s] = jS.fromViewState(sO.moveUp(t.cursorConfig, t, a.viewState, n, i));
          }
          return r;
        }
        static _moveUpByModelLines(t, e, n, i) {
          const r = [];
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            r[s] = jS.fromModelState(sO.moveUp(t.cursorConfig, t.model, a.modelState, n, i));
          }
          return r;
        }
        static _moveToViewPosition(t, e, n, i, r) {
          return jS.fromViewState(e.viewState.move(n, i, r, 0));
        }
        static _moveToModelPosition(t, e, n, i, r) {
          return jS.fromModelState(e.modelState.move(n, i, r, 0));
        }
        static _moveToViewMinColumn(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.viewState.position.lineNumber,
              l = t.getLineMinColumn(a);
            i[r] = this._moveToViewPosition(t, o, n, a, l);
          }
          return i;
        }
        static _moveToViewFirstNonWhitespaceColumn(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.viewState.position.lineNumber,
              l = t.getLineFirstNonWhitespaceColumn(a);
            i[r] = this._moveToViewPosition(t, o, n, a, l);
          }
          return i;
        }
        static _moveToViewCenterColumn(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.viewState.position.lineNumber,
              l = Math.round((t.getLineMaxColumn(a) + t.getLineMinColumn(a)) / 2);
            i[r] = this._moveToViewPosition(t, o, n, a, l);
          }
          return i;
        }
        static _moveToViewMaxColumn(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.viewState.position.lineNumber,
              l = t.getLineMaxColumn(a);
            i[r] = this._moveToViewPosition(t, o, n, a, l);
          }
          return i;
        }
        static _moveToViewLastNonWhitespaceColumn(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = o.viewState.position.lineNumber,
              l = t.getLineLastNonWhitespaceColumn(a);
            i[r] = this._moveToViewPosition(t, o, n, a, l);
          }
          return i;
        }
      }, (t => {
        const e = function (s) {
          if (!Sg(s)) return !1;
          const o = s;
          return !(!Zo(o.to) || !Dv(o.select) && !lP(o.select) || !Dv(o.by) && !Zo(o.by) || !Dv(o.value) && !ZR(o.value));
        };
        t.metadata = {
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
            constraint: e,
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
        }, t.RawDirection = {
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
        }, t.RawUnit = {
          Line: "line",
          WrappedLine: "wrappedLine",
          Character: "character",
          HalfLine: "halfLine"
        };
        function n(s) {
          if (!s.to) return null;
          let o;
          switch (s.to) {
            case t.RawDirection.Left:
              o = 0;
              break;
            case t.RawDirection.Right:
              o = 1;
              break;
            case t.RawDirection.Up:
              o = 2;
              break;
            case t.RawDirection.Down:
              o = 3;
              break;
            case t.RawDirection.PrevBlankLine:
              o = 4;
              break;
            case t.RawDirection.NextBlankLine:
              o = 5;
              break;
            case t.RawDirection.WrappedLineStart:
              o = 6;
              break;
            case t.RawDirection.WrappedLineFirstNonWhitespaceCharacter:
              o = 7;
              break;
            case t.RawDirection.WrappedLineColumnCenter:
              o = 8;
              break;
            case t.RawDirection.WrappedLineEnd:
              o = 9;
              break;
            case t.RawDirection.WrappedLineLastNonWhitespaceCharacter:
              o = 10;
              break;
            case t.RawDirection.ViewPortTop:
              o = 11;
              break;
            case t.RawDirection.ViewPortBottom:
              o = 13;
              break;
            case t.RawDirection.ViewPortCenter:
              o = 12;
              break;
            case t.RawDirection.ViewPortIfOutside:
              o = 14;
              break;
            default:
              return null;
          }
          let a = 0;
          switch (s.by) {
            case t.RawUnit.Line:
              a = 1;
              break;
            case t.RawUnit.WrappedLine:
              a = 2;
              break;
            case t.RawUnit.Character:
              a = 3;
              break;
            case t.RawUnit.HalfLine:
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
        t.parse = n;
        let i;
        (s => {
          s[s.Left = 0] = "Left", s[s.Right = 1] = "Right", s[s.Up = 2] = "Up", s[s.Down = 3] = "Down", s[s.PrevBlankLine = 4] = "PrevBlankLine", s[s.NextBlankLine = 5] = "NextBlankLine", s[s.WrappedLineStart = 6] = "WrappedLineStart", s[s.WrappedLineFirstNonWhitespaceCharacter = 7] = "WrappedLineFirstNonWhitespaceCharacter", s[s.WrappedLineColumnCenter = 8] = "WrappedLineColumnCenter", s[s.WrappedLineEnd = 9] = "WrappedLineEnd", s[s.WrappedLineLastNonWhitespaceCharacter = 10] = "WrappedLineLastNonWhitespaceCharacter", s[s.ViewPortTop = 11] = "ViewPortTop", s[s.ViewPortCenter = 12] = "ViewPortCenter", s[s.ViewPortBottom = 13] = "ViewPortBottom", s[s.ViewPortIfOutside = 14] = "ViewPortIfOutside";
        })(i = t.Direction || (t.Direction = {}));
        let r;
        (s => {
          s[s.None = 0] = "None", s[s.Line = 1] = "Line", s[s.WrappedLine = 2] = "WrappedLine", s[s.Character = 3] = "Character", s[s.HalfLine = 4] = "HalfLine";
        })(r = t.Unit || (t.Unit = {}));
      })(z_ || (z_ = {}));
    }
  });