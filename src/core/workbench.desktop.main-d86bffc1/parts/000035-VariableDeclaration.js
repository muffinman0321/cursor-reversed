var uWc,
  dWc,
  hWc,
  Bki,
  Iss,
  pWc,
  mWc,
  gWc,
  Sbn,
  fWc,
  vWc,
  _Wc,
  bWc,
  Uki,
  yWc,
  SWc,
  $ki = W({
    "cursorTypeEditOperations.js"() {
      "use strict";

      I(), jy(), ii(), Ls(), M3t(), vbn(), rWc(), nse(), obn(), rr(), ya(), fYe(), VT(), tbn(), Tss(), Css(), uWc = class {
        static getEdits(e, t, n, i, r) {
          if (!r && this._isAutoIndentType(e, t, n)) {
            const s = [];
            for (const a of n) {
              const c = this._findActualIndentationForSelection(e, t, a, i);
              if (c === null) return;
              s.push({
                selection: a,
                indentation: c
              });
            }
            const o = Bki.getAutoClosingPairClose(e, t, n, i, !1);
            return this._getIndentationAndAutoClosingPairEdits(e, t, s, i, o);
          }
        }
        static _isAutoIndentType(e, t, n) {
          if (e.autoIndent < 4) return !1;
          for (let i = 0, r = n.length; i < r; i++) if (!t.tokenization.isCheapToTokenize(n[i].getEndPosition().lineNumber)) return !1;
          return !0;
        }
        static _findActualIndentationForSelection(e, t, n, i) {
          const r = b$g(e, t, n, i, {
            shiftIndent: o => Fki(e, o),
            unshiftIndent: o => ybn(e, o)
          }, e.languageConfigurationService);
          if (r === null) return null;
          const s = YHc(t, n.startLineNumber, n.startColumn);
          return r === e.normalizeIndentation(s) ? null : r;
        }
        static _getIndentationAndAutoClosingPairEdits(e, t, n, i, r) {
          const s = n.map(({
              selection: a,
              indentation: c
            }) => {
              if (r !== null) {
                const l = this._getEditFromIndentationAndSelection(e, t, c, a, i, !1);
                return new SWc(l, a, i, r);
              } else {
                const l = this._getEditFromIndentationAndSelection(e, t, c, a, i, !0);
                return Vgt(l.range, l.text, !1);
              }
            }),
            o = {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            };
          return new $W(4, s, o);
        }
        static _getEditFromIndentationAndSelection(e, t, n, i, r, s = !0) {
          const o = i.startLineNumber,
            a = t.getLineFirstNonWhitespaceColumn(o);
          let c = e.normalizeIndentation(n);
          if (a !== 0) {
            const u = t.getLineContent(o);
            c += u.substring(a - 1, i.startColumn - 1);
          }
          return c += s ? r : "", {
            range: new _t(o, 1, i.endLineNumber, i.endColumn),
            text: c
          };
        }
      }, dWc = class {
        static getEdits(e, t, n, i, r, s) {
          if (cWc(t, n, i, r, s)) return this._runAutoClosingOvertype(e, i, s);
        }
        static _runAutoClosingOvertype(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const a = t[r].getPosition(),
              c = new _t(a.lineNumber, a.column, a.lineNumber, a.column + 1);
            i[r] = new w6(c, n);
          }
          return new $W(4, i, {
            shouldPushStackElementBefore: Oki(e, 4),
            shouldPushStackElementAfter: !1
          });
        }
      }, hWc = class {
        static getEdits(e, t, n, i, r) {
          if (cWc(e, t, n, i, r)) {
            const s = n.map(o => new w6(new _t(o.positionLineNumber, o.positionColumn, o.positionLineNumber, o.positionColumn + 1), "", !1));
            return new $W(4, s, {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            });
          }
        }
      }, Bki = class {
        static getEdits(e, t, n, i, r, s) {
          if (!s) {
            const o = this.getAutoClosingPairClose(e, t, n, i, r);
            if (o !== null) return this._runAutoClosingOpenCharType(n, i, r, o);
          }
        }
        static _runAutoClosingOpenCharType(e, t, n, i) {
          const r = [];
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            r[s] = new yWc(a, t, !n, i);
          }
          return new $W(4, r, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !1
          });
        }
        static getAutoClosingPairClose(e, t, n, i, r) {
          for (const g of n) if (!g.isEmpty()) return null;
          const s = n.map(g => {
              const f = g.getPosition();
              return r ? {
                lineNumber: f.lineNumber,
                beforeColumn: f.column - i.length,
                afterColumn: f.column
              } : {
                lineNumber: f.lineNumber,
                beforeColumn: f.column,
                afterColumn: f.column
              };
            }),
            o = this._findAutoClosingPairOpen(e, t, s.map(g => new Yn(g.lineNumber, g.beforeColumn)), i);
          if (!o) return null;
          let a, c;
          if (hYe(i) ? (a = e.autoClosingQuotes, c = e.shouldAutoCloseBefore.quote) : (e.blockCommentStartToken ? o.open.includes(e.blockCommentStartToken) : !1) ? (a = e.autoClosingComments, c = e.shouldAutoCloseBefore.comment) : (a = e.autoClosingBrackets, c = e.shouldAutoCloseBefore.bracket), a === "never") return null;
          const u = this._findContainedAutoClosingPair(e, o),
            h = u ? u.close : "";
          let p = !0;
          for (const g of s) {
            const {
                lineNumber: f,
                beforeColumn: v,
                afterColumn: b
              } = g,
              y = t.getLineContent(f),
              w = y.substring(0, v - 1),
              E = y.substring(b - 1);
            if (E.startsWith(h) || (p = !1), E.length > 0) {
              const D = E.charAt(0);
              if (!this._isBeforeClosingBrace(e, E) && !c(D)) return null;
            }
            if (o.open.length === 1 && (i === "'" || i === '"') && a !== "always") {
              const D = hue(e.wordSeparators, []);
              if (w.length > 0) {
                const L = w.charCodeAt(w.length - 1);
                if (D.get(L) === 0) return null;
              }
            }
            if (!t.tokenization.isCheapToTokenize(f)) return null;
            t.tokenization.forceTokenization(f);
            const x = t.tokenization.getLineTokens(f),
              A = Ugt(x, v - 1);
            if (!o.shouldAutoClose(A, v - A.firstCharOffset)) return null;
            const M = o.findNeutralCharacter();
            if (M) {
              const D = t.tokenization.getTokenTypeIfInsertingCharacter(f, v, M);
              if (!o.isOK(D)) return null;
            }
          }
          return p ? o.close.substring(0, o.close.length - h.length) : o.close;
        }
        static _findContainedAutoClosingPair(e, t) {
          if (t.open.length <= 1) return null;
          const n = t.close.charAt(t.close.length - 1),
            i = e.autoClosingPairs.autoClosingPairsCloseByEnd.get(n) || [];
          let r = null;
          for (const s of i) s.open !== t.open && t.open.includes(s.open) && t.close.endsWith(s.close) && (!r || s.open.length > r.open.length) && (r = s);
          return r;
        }
        static _findAutoClosingPairOpen(e, t, n, i) {
          const r = e.autoClosingPairs.autoClosingPairsOpenByEnd.get(i);
          if (!r) return null;
          let s = null;
          for (const o of r) if (s === null || o.open.length > s.open.length) {
            let a = !0;
            for (const c of n) if (t.getValueInRange(new _t(c.lineNumber, c.column - o.open.length + 1, c.lineNumber, c.column)) + i !== o.open) {
              a = !1;
              break;
            }
            a && (s = o);
          }
          return s;
        }
        static _isBeforeClosingBrace(e, t) {
          const n = t.charAt(0),
            i = e.autoClosingPairs.autoClosingPairsOpenByStart.get(n) || [],
            r = e.autoClosingPairs.autoClosingPairsCloseByStart.get(n) || [],
            s = i.some(a => t.startsWith(a.open)),
            o = r.some(a => t.startsWith(a.close));
          return !s && o;
        }
      }, Iss = class {
        static getEdits(e, t) {
          if (!(e.inputMode === "overtype")) return null;
          const i = t.map(r => new uHc(r.insertedTextRange));
          return new $W(4, i, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !1
          });
        }
      }, pWc = class {
        static getEdits(e, t, n, i, r) {
          if (!r && this._isSurroundSelectionType(e, t, n, i)) return this._runSurroundSelectionType(e, n, i);
        }
        static _runSurroundSelectionType(e, t, n) {
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = e.surroundingPairs[n];
            i[r] = new nWc(o, n, a);
          }
          return new $W(0, i, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
        static _isSurroundSelectionType(e, t, n, i) {
          if (!lWc(e, i) || !e.surroundingPairs.hasOwnProperty(i)) return !1;
          const r = hYe(i);
          for (const s of n) {
            if (s.isEmpty()) return !1;
            let o = !0;
            for (let a = s.startLineNumber; a <= s.endLineNumber; a++) {
              const c = t.getLineContent(a),
                l = a === s.startLineNumber ? s.startColumn - 1 : 0,
                u = a === s.endLineNumber ? s.endColumn - 1 : c.length,
                h = c.substring(l, u);
              if (/[^ \t]/.test(h)) {
                o = !1;
                break;
              }
            }
            if (o) return !1;
            if (r && s.startLineNumber === s.endLineNumber && s.startColumn + 1 === s.endColumn) {
              const a = t.getValueInRange(s);
              if (hYe(a)) return !1;
            }
          }
          return !0;
        }
      }, mWc = class {
        static getEdits(e, t, n, i, r, s) {
          if (!s && this._isTypeInterceptorElectricChar(t, n, i)) {
            const o = this._typeInterceptorElectricChar(e, t, n, i[0], r);
            if (o) return o;
          }
        }
        static _isTypeInterceptorElectricChar(e, t, n) {
          return !!(n.length === 1 && t.tokenization.isCheapToTokenize(n[0].getEndPosition().lineNumber));
        }
        static _typeInterceptorElectricChar(e, t, n, i, r) {
          if (!t.electricChars.hasOwnProperty(r) || !i.isEmpty()) return null;
          const s = i.getPosition();
          n.tokenization.forceTokenization(s.lineNumber);
          const o = n.tokenization.getLineTokens(s.lineNumber);
          let a;
          try {
            a = t.onElectricCharacter(r, o, s.column);
          } catch (c) {
            return Vr(c), null;
          }
          if (!a) return null;
          if (a.matchOpenBracket) {
            const c = (o.getLineContent() + r).lastIndexOf(a.matchOpenBracket) + 1,
              l = n.bracketPairs.findMatchingBracketUp(a.matchOpenBracket, {
                lineNumber: s.lineNumber,
                column: c
              }, 500);
            if (l) {
              if (l.startLineNumber === s.lineNumber) return null;
              const u = n.getLineContent(l.startLineNumber),
                h = M0(u),
                p = t.normalizeIndentation(h),
                g = n.getLineContent(s.lineNumber),
                f = n.getLineFirstNonWhitespaceColumn(s.lineNumber) || s.column,
                v = g.substring(f - 1, s.column - 1),
                b = p + v + r,
                y = new _t(s.lineNumber, 1, s.lineNumber, s.column),
                w = new w6(y, b);
              return new $W(Ess(b, e), [w], {
                shouldPushStackElementBefore: !1,
                shouldPushStackElementAfter: !0
              });
            }
          }
          return null;
        }
      }, gWc = class {
        static getEdits(e, t, n, i, r) {
          const s = [];
          for (let a = 0, c = n.length; a < c; a++) {
            const l = e.inputMode === "overtype" && !r ? hki : w6;
            s[a] = new l(n[a], i);
          }
          const o = Ess(i, t);
          return new $W(o, s, {
            shouldPushStackElementBefore: Oki(t, o),
            shouldPushStackElementAfter: !1
          });
        }
      }, Sbn = class {
        static getEdits(e, t, n, i, r) {
          if (!r && i === `
`) {
            const s = [];
            for (let o = 0, a = n.length; o < a; o++) s[o] = this._enter(e, t, !1, n[o]);
            return new $W(4, s, {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            });
          }
        }
        static _enter(e, t, n, i) {
          if (e.autoIndent === 0) return Vgt(i, `
`, n);
          if (!t.tokenization.isCheapToTokenize(i.getStartPosition().lineNumber) || e.autoIndent === 1) {
            const a = t.getLineContent(i.startLineNumber),
              c = M0(a).substring(0, i.startColumn - 1);
            return Vgt(i, `
` + e.normalizeIndentation(c), n);
          }
          const r = W3t(e.autoIndent, t, i, e.languageConfigurationService);
          if (r) {
            if (r.indentAction === lR.None) return Vgt(i, `
` + e.normalizeIndentation(r.indentation + r.appendText), n);
            if (r.indentAction === lR.Indent) return Vgt(i, `
` + e.normalizeIndentation(r.indentation + r.appendText), n);
            if (r.indentAction === lR.IndentOutdent) {
              const a = e.normalizeIndentation(r.indentation),
                c = e.normalizeIndentation(r.indentation + r.appendText),
                l = `
` + c + `
` + a;
              return n ? new nbn(i, l, !0) : new ibn(i, l, -1, c.length - a.length, !0);
            } else if (r.indentAction === lR.Outdent) {
              const a = ybn(e, r.indentation);
              return Vgt(i, `
` + e.normalizeIndentation(a + r.appendText), n);
            }
          }
          const s = t.getLineContent(i.startLineNumber),
            o = M0(s).substring(0, i.startColumn - 1);
          if (e.autoIndent >= 4) {
            const a = _$g(e.autoIndent, t, i, {
              unshiftIndent: c => ybn(e, c),
              shiftIndent: c => Fki(e, c),
              normalizeIndentation: c => e.normalizeIndentation(c)
            }, e.languageConfigurationService);
            if (a) {
              let c = e.visibleColumnFromColumn(t, i.getEndPosition());
              const l = i.endColumn,
                u = t.getLineContent(i.endLineNumber),
                h = c$(u);
              if (h >= 0 ? i = i.setEndPosition(i.endLineNumber, Math.max(i.endColumn, h + 1)) : i = i.setEndPosition(i.endLineNumber, t.getLineMaxColumn(i.endLineNumber)), n) return new nbn(i, `
` + e.normalizeIndentation(a.afterEnter), !0);
              {
                let p = 0;
                return l <= h + 1 && (e.insertSpaces || (c = Math.ceil(c / e.indentSize)), p = Math.min(c + 1 - e.normalizeIndentation(a.afterEnter).length - 1, 0)), new ibn(i, `
` + e.normalizeIndentation(a.afterEnter), 0, p, !0);
              }
            }
          }
          return Vgt(i, `
` + e.normalizeIndentation(o), n);
        }
        static lineInsertBefore(e, t, n) {
          if (t === null || n === null) return [];
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) {
            let o = n[r].positionLineNumber;
            if (o === 1) i[r] = new nbn(new _t(1, 1, 1, 1), `
`);else {
              o--;
              const a = t.getLineMaxColumn(o);
              i[r] = this._enter(e, t, !1, new _t(o, a, o, a));
            }
          }
          return i;
        }
        static lineInsertAfter(e, t, n) {
          if (t === null || n === null) return [];
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) {
            const o = n[r].positionLineNumber,
              a = t.getLineMaxColumn(o);
            i[r] = this._enter(e, t, !1, new _t(o, a, o, a));
          }
          return i;
        }
        static lineBreakInsert(e, t, n) {
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) i[r] = this._enter(e, t, !0, n[r]);
          return i;
        }
      }, fWc = class {
        static getEdits(e, t, n, i, r, s) {
          const o = this._distributePasteToCursors(e, n, i, r, s);
          return o ? (n = n.sort(_t.compareRangesUsingStarts), this._distributedPaste(e, t, n, o)) : this._simplePaste(e, t, n, i, r);
        }
        static _distributePasteToCursors(e, t, n, i, r) {
          if (i || t.length === 1) return null;
          if (r && r.length === t.length) return r;
          if (e.multiCursorPaste === "spread") {
            n.charCodeAt(n.length - 1) === Cn.LineFeed && (n = n.substring(0, n.length - 1)), n.charCodeAt(n.length - 1) === Cn.CarriageReturn && (n = n.substring(0, n.length - 1));
            const s = ry(n);
            if (s.length === t.length) return s;
          }
          return null;
        }
        static _distributedPaste(e, t, n, i) {
          const r = [];
          for (let s = 0, o = n.length; s < o; s++) {
            const c = e.overtypeOnPaste && e.inputMode === "overtype" ? hki : w6;
            r[s] = new c(n[s], i[s]);
          }
          return new $W(0, r, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
        static _simplePaste(e, t, n, i, r) {
          const s = [];
          for (let o = 0, a = n.length; o < a; o++) {
            const c = n[o],
              l = c.getPosition();
            if (r && !c.isEmpty() && (r = !1), r && i.indexOf(`
`) !== i.length - 1 && (r = !1), r) {
              const u = new _t(l.lineNumber, 1, l.lineNumber, 1);
              s[o] = new pki(u, i, c, !0);
            } else {
              const h = e.overtypeOnPaste && e.inputMode === "overtype" ? hki : w6;
              s[o] = new h(c, i);
            }
          }
          return new $W(0, s, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
      }, vWc = class {
        static getEdits(e, t, n, i, r, s, o, a) {
          const c = i.map(l => this._compositionType(n, l, r, s, o, a));
          return new $W(4, c, {
            shouldPushStackElementBefore: Oki(e, 4),
            shouldPushStackElementAfter: !1
          });
        }
        static _compositionType(e, t, n, i, r, s) {
          if (!t.isEmpty()) return null;
          const o = t.getPosition(),
            a = Math.max(1, o.column - i),
            c = Math.min(e.getLineMaxColumn(o.lineNumber), o.column + r),
            l = new _t(o.lineNumber, a, o.lineNumber, c);
          return new ibn(l, n, 0, s);
        }
      }, _Wc = class {
        static getEdits(e, t, n) {
          const i = [];
          for (let s = 0, o = t.length; s < o; s++) i[s] = new w6(t[s], n);
          const r = Ess(n, e);
          return new $W(r, i, {
            shouldPushStackElementBefore: Oki(e, r),
            shouldPushStackElementAfter: !1
          });
        }
      }, bWc = class {
        static getCommands(e, t, n) {
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) {
            const o = n[r];
            if (o.isEmpty()) {
              const a = t.getLineContent(o.startLineNumber);
              if (/^\s*$/.test(a) && t.tokenization.isCheapToTokenize(o.startLineNumber)) {
                let c = this._goodIndentForLine(e, t, o.startLineNumber);
                c = c || "	";
                const l = e.normalizeIndentation(c);
                if (!a.startsWith(l)) {
                  i[r] = new w6(new _t(o.startLineNumber, 1, o.startLineNumber, a.length + 1), l, !0);
                  continue;
                }
              }
              i[r] = this._replaceJumpToNextIndent(e, t, o, !0);
            } else {
              if (o.startLineNumber === o.endLineNumber) {
                const a = t.getLineMaxColumn(o.startLineNumber);
                if (o.startColumn !== 1 || o.endColumn !== a) {
                  i[r] = this._replaceJumpToNextIndent(e, t, o, !1);
                  continue;
                }
              }
              i[r] = new SY(o, {
                isUnshift: !1,
                tabSize: e.tabSize,
                indentSize: e.indentSize,
                insertSpaces: e.insertSpaces,
                useTabStops: e.useTabStops,
                autoIndent: e.autoIndent
              }, e.languageConfigurationService);
            }
          }
          return i;
        }
        static _goodIndentForLine(e, t, n) {
          let i = null,
            r = "";
          const s = _bn(e.autoIndent, t, n, !1, e.languageConfigurationService);
          if (s) i = s.action, r = s.indentation;else if (n > 1) {
            let o;
            for (o = n - 1; o >= 1; o--) {
              const l = t.getLineContent(o);
              if (eue(l) >= 0) break;
            }
            if (o < 1) return null;
            const a = t.getLineMaxColumn(o),
              c = W3t(e.autoIndent, t, new _t(o, a, o, a), e.languageConfigurationService);
            c && (r = c.indentation + c.appendText);
          }
          return i && (i === lR.Indent && (r = Fki(e, r)), i === lR.Outdent && (r = ybn(e, r)), r = e.normalizeIndentation(r)), r || null;
        }
        static _replaceJumpToNextIndent(e, t, n, i) {
          let r = "";
          const s = n.getStartPosition();
          if (e.insertSpaces) {
            const o = e.visibleColumnFromColumn(t, s),
              a = e.indentSize,
              c = a - o % a;
            for (let l = 0; l < c; l++) r += " ";
          } else r = "	";
          return new w6(n, r, i);
        }
      }, Uki = class extends ibn {
        constructor(e, t, n, i, r, s) {
          super(e, t, n, i), this._openCharacter = r, this._closeCharacter = s, this.closeCharacterRange = null, this.enclosingRange = null;
        }
        _computeCursorStateWithRange(e, t, n) {
          return this.closeCharacterRange = new _t(t.startLineNumber, t.endColumn - this._closeCharacter.length, t.endLineNumber, t.endColumn), this.enclosingRange = new _t(t.startLineNumber, t.endColumn - this._openCharacter.length - this._closeCharacter.length, t.endLineNumber, t.endColumn), super.computeCursorState(e, n);
        }
      }, yWc = class extends Uki {
        constructor(e, t, n, i) {
          const r = (n ? t : "") + i,
            s = 0,
            o = -i.length;
          super(e, r, s, o, t, i);
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return this._computeCursorStateWithRange(e, i, t);
        }
      }, SWc = class extends Uki {
        constructor(e, t, n, i) {
          const r = n + i,
            s = 0,
            o = n.length;
          super(t, r, s, o, n, i), this._autoIndentationEdit = e, this._autoClosingEdit = {
            range: t,
            text: r
          };
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(this._autoIndentationEdit.range, this._autoIndentationEdit.text), t.addTrackedEditOperation(this._autoClosingEdit.range, this._autoClosingEdit.text);
        }
        computeCursorState(e, t) {
          const n = t.getInverseEditOperations();
          if (n.length !== 2) throw new Error("There should be two inverse edit operations!");
          const i = n[0].range,
            r = n[1].range,
            s = i.plusRange(r);
          return this._computeCursorStateWithRange(e, s, t);
        }
      };
    }
  }),
  yMe,
  kWc,
  Hki = W({
    "cursorTypeOperations.js"() {
      "use strict";

      I(), vbn(), rWc(), nse(), $ki(), yMe = class {
        static indent(e, t, n) {
          if (t === null || n === null) return [];
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) i[r] = new SY(n[r], {
            isUnshift: !1,
            tabSize: e.tabSize,
            indentSize: e.indentSize,
            insertSpaces: e.insertSpaces,
            useTabStops: e.useTabStops,
            autoIndent: e.autoIndent
          }, e.languageConfigurationService);
          return i;
        }
        static outdent(e, t, n) {
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) i[r] = new SY(n[r], {
            isUnshift: !0,
            tabSize: e.tabSize,
            indentSize: e.indentSize,
            insertSpaces: e.insertSpaces,
            useTabStops: e.useTabStops,
            autoIndent: e.autoIndent
          }, e.languageConfigurationService);
          return i;
        }
        static shiftIndent(e, t, n) {
          return Fki(e, t, n);
        }
        static unshiftIndent(e, t, n) {
          return ybn(e, t, n);
        }
        static paste(e, t, n, i, r, s) {
          return fWc.getEdits(e, t, n, i, r, s);
        }
        static tab(e, t, n) {
          return bWc.getCommands(e, t, n);
        }
        static compositionType(e, t, n, i, r, s, o, a) {
          return vWc.getEdits(e, t, n, i, r, s, o, a);
        }
        static compositionEndWithInterceptors(e, t, n, i, r, s) {
          if (!i) return null;
          let o = null;
          for (const h of i) if (o === null) o = h.insertedText;else if (o !== h.insertedText) return null;
          if (!o || o.length !== 1) return Iss.getEdits(t, i);
          const a = o;
          let c = !1;
          for (const h of i) if (h.deletedText.length !== 0) {
            c = !0;
            break;
          }
          if (c) {
            if (!lWc(t, a) || !t.surroundingPairs.hasOwnProperty(a)) return null;
            const h = hYe(a);
            for (const f of i) if (f.deletedSelectionStart !== 0 || f.deletedSelectionEnd !== f.deletedText.length || /^[ \t]+$/.test(f.deletedText) || h && hYe(f.deletedText)) return null;
            const p = [];
            for (const f of r) {
              if (!f.isEmpty()) return null;
              p.push(f.getPosition());
            }
            if (p.length !== i.length) return null;
            const g = [];
            for (let f = 0, v = p.length; f < v; f++) g.push(new iWc(p[f], i[f].deletedText, t.surroundingPairs[a]));
            return new $W(4, g, {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            });
          }
          const l = hWc.getEdits(t, n, r, s, a);
          if (l !== void 0) return l;
          const u = Bki.getEdits(t, n, r, a, !0, !1);
          return u !== void 0 ? u : Iss.getEdits(t, i);
        }
        static typeWithInterceptors(e, t, n, i, r, s, o) {
          const a = Sbn.getEdits(n, i, r, o, e);
          if (a !== void 0) return a;
          const c = uWc.getEdits(n, i, r, o, e);
          if (c !== void 0) return c;
          const l = dWc.getEdits(t, n, i, r, s, o);
          if (l !== void 0) return l;
          const u = Bki.getEdits(n, i, r, o, !1, e);
          if (u !== void 0) return u;
          const h = pWc.getEdits(n, i, r, o, e);
          if (h !== void 0) return h;
          const p = mWc.getEdits(t, n, i, r, o, e);
          return p !== void 0 ? p : gWc.getEdits(n, t, r, o, e);
        }
        static typeWithoutInterceptors(e, t, n, i, r) {
          return _Wc.getEdits(e, i, r);
        }
      }, kWc = class {
        constructor(e, t, n, i, r, s, o) {
          this.deletedText = e, this.deletedSelectionStart = t, this.deletedSelectionEnd = n, this.insertedText = i, this.insertedSelectionStart = r, this.insertedSelectionEnd = s, this.insertedTextRange = o;
        }
      };
    }
  }),
  mn,
  wd = W({
    "editorContextKeys.js"() {
      "use strict";

      I(), ut(), dn(), (e => {
        e.editorSimpleInput = new Mt("editorSimpleInput", !1, !0), e.editorTextFocus = new Mt("editorTextFocus", !1, k(780, null)), e.editorHasPromptBar = new Mt("editorHasPromptBar", !1, k(781, null)), e.editorPromptBarFocused = new Mt("editorPromptBarFocused", !1, k(782, null)), e.focus = new Mt("editorFocus", !1, k(783, null)), e.textInputFocus = new Mt("textInputFocus", !1, k(784, null)), e.readOnly = new Mt("editorReadonly", !1, k(785, null)), e.inDiffEditor = new Mt("inDiffEditor", !1, k(786, null)), e.isEmbeddedDiffEditor = new Mt("isEmbeddedDiffEditor", !1, k(787, null)), e.multiDiffEditorAllCollapsed = new Mt("multiDiffEditorAllCollapsed", void 0, k(788, null)), e.hasChanges = new Mt("diffEditorHasChanges", !1, k(789, null)), e.comparingMovedCode = new Mt("comparingMovedCode", !1, k(790, null)), e.accessibleDiffViewerVisible = new Mt("accessibleDiffViewerVisible", !1, k(791, null)), e.diffEditorRenderSideBySideInlineBreakpointReached = new Mt("diffEditorRenderSideBySideInlineBreakpointReached", !1, k(792, null)), e.diffEditorInlineMode = new Mt("diffEditorInlineMode", !1, k(793, null)), e.diffEditorOriginalWritable = new Mt("diffEditorOriginalWritable", !1, k(794, null)), e.diffEditorModifiedWritable = new Mt("diffEditorModifiedWritable", !1, k(795, null)), e.diffEditorOriginalUri = new Mt("diffEditorOriginalUri", "", k(796, null)), e.diffEditorModifiedUri = new Mt("diffEditorModifiedUri", "", k(797, null)), e.columnSelection = new Mt("editorColumnSelection", !1, k(798, null)), e.writable = e.readOnly.toNegated(), e.hasNonEmptySelection = new Mt("editorHasSelection", !1, k(799, null)), e.hasOnlyEmptySelection = e.hasNonEmptySelection.toNegated(), e.hasMultipleSelections = new Mt("editorHasMultipleSelections", !1, k(800, null)), e.hasSingleSelection = e.hasMultipleSelections.toNegated(), e.tabMovesFocus = new Mt("editorTabMovesFocus", !1, k(801, null)), e.tabDoesNotMoveFocus = e.tabMovesFocus.toNegated(), e.isInEmbeddedEditor = new Mt("isInEmbeddedEditor", !1, !0), e.canUndo = new Mt("canUndo", !1, !0), e.canRedo = new Mt("canRedo", !1, !0), e.hoverVisible = new Mt("editorHoverVisible", !1, k(802, null)), e.hoverFocused = new Mt("editorHoverFocused", !1, k(803, null)), e.stickyScrollFocused = new Mt("stickyScrollFocused", !1, k(804, null)), e.stickyScrollVisible = new Mt("stickyScrollVisible", !1, k(805, null)), e.standaloneColorPickerVisible = new Mt("standaloneColorPickerVisible", !1, k(806, null)), e.standaloneColorPickerFocused = new Mt("standaloneColorPickerFocused", !1, k(807, null)), e.inCompositeEditor = new Mt("inCompositeEditor", void 0, k(808, null)), e.notInCompositeEditor = e.inCompositeEditor.toNegated(), e.languageId = new Mt("editorLangId", "", k(809, null)), e.hasCompletionItemProvider = new Mt("editorHasCompletionItemProvider", !1, k(810, null)), e.hasCodeActionsProvider = new Mt("editorHasCodeActionsProvider", !1, k(811, null)), e.hasCodeLensProvider = new Mt("editorHasCodeLensProvider", !1, k(812, null)), e.hasDefinitionProvider = new Mt("editorHasDefinitionProvider", !1, k(813, null)), e.hasDeclarationProvider = new Mt("editorHasDeclarationProvider", !1, k(814, null)), e.hasImplementationProvider = new Mt("editorHasImplementationProvider", !1, k(815, null)), e.hasTypeDefinitionProvider = new Mt("editorHasTypeDefinitionProvider", !1, k(816, null)), e.hasHoverProvider = new Mt("editorHasHoverProvider", !1, k(817, null)), e.hasDocumentHighlightProvider = new Mt("editorHasDocumentHighlightProvider", !1, k(818, null)), e.hasDocumentSymbolProvider = new Mt("editorHasDocumentSymbolProvider", !1, k(819, null)), e.hasReferenceProvider = new Mt("editorHasReferenceProvider", !1, k(820, null)), e.hasRenameProvider = new Mt("editorHasRenameProvider", !1, k(821, null)), e.hasSignatureHelpProvider = new Mt("editorHasSignatureHelpProvider", !1, k(822, null)), e.hasInlayHintsProvider = new Mt("editorHasInlayHintsProvider", !1, k(823, null)), e.hasDocumentFormattingProvider = new Mt("editorHasDocumentFormattingProvider", !1, k(824, null)), e.hasDocumentSelectionFormattingProvider = new Mt("editorHasDocumentSelectionFormattingProvider", !1, k(825, null)), e.hasMultipleDocumentFormattingProvider = new Mt("editorHasMultipleDocumentFormattingProvider", !1, k(826, null)), e.hasMultipleDocumentSelectionFormattingProvider = new Mt("editorHasMultipleDocumentSelectionFormattingProvider", !1, k(827, null)), e.hasDisplayedDiff = new Mt("hasDisplayedDiff", !1, "Whether the editor has pending edits."), e.hasActivelyGeneratingDiff = new Mt("hasActivelyGeneratingDiff", !1, "Whether the editor is currently generating an edit."), e.hasGPT4InlineCompletion = new Mt("hasGPT4Diff", !1, "Whether the editor is showing a gpt-4 supercompletion"), e.hasGPT4ActivelyGenerating = new Mt("hadGPT4InlineCompletionRunning", !1, "Whether the editor had a gpt-4 supercompletion running");
      })(mn || (mn = {}));
    }
  }),
  G3t,
  wWc,
  kbn = W({
    "editorHostPolicy.js"() {
      "use strict";

      I(), Mn(), nt(), G3t = vn("editorHostPolicy"), wWc = class {
        constructor() {
          this.treatsContentEditableAsNativeTextInput = !1, this.alwaysHidesInlineDiffDecorations = !1, this.positionsCppPreviewBoxFromLineLayout = !1;
        }
      }, un(G3t, wWc, 1);
    }
  });
function CWc(e, t, n = Di) {
  return t === "z" || e.keyCode === 90 ? e.shiftKey ? "redo" : "undo" : !n && !e.shiftKey && (t === "y" || e.keyCode === 89) ? "redo" : void 0;
}
function TWc(e) {
  return (Di ? e.metaKey : e.ctrlKey) && !e.altKey ? CWc(e, e.key.toLowerCase()) : void 0;
}
function xss(e) {
  if (cu(e)) return e.closest(xWc) ?? void 0;
}
function Ass(e) {
  if (!cu(e)) return;
  const t = xss(e);
  if (t) {
    wbn.set(t.ownerDocument, t), j3t = t;
    return;
  }
  const n = e.closest("[contenteditable]");
  (C5(e) || n !== null && n.contentEditable !== "false" || e.tagName === "IFRAME" || e.closest(".monaco-editor") !== null) && (wbn.delete(e.ownerDocument), j3t?.ownerDocument === e.ownerDocument && (j3t = void 0));
}
function EWc(e) {
  const t = e ? wbn.get(e) : j3t;
  if (!t?.isConnected) {
    e && wbn.delete(e), j3t === t && (j3t = void 0);
    return;
  }
  return t;
}
function IWc(e, t) {
  const n = e.ownerDocument.defaultView?.CustomEvent;
  if (!n) return !1;
  const i = new n(AWc, {
    cancelable: !0,
    detail: {
      command: t
    }
  });
  return e.dispatchEvent(i), i.defaultPrevented;
}
var xWc,
  AWc,
  wbn,
  j3t,
  Rss = W({
    "editorHistoryOwner.js"() {
      "use strict";

      I(), Jt(), qn(), xWc = '[data-editor-owns-history="true"]', AWc = "cursor-editor-history-command", wbn = new WeakMap();
    }
  });
function RWc(e, t) {
  const n = xss(e);
  return n ? IWc(n, t) : !1;
}
function V3t(e, t) {
  rs.registerKeybindingRule({
    id: e,
    primary: t,
    when: DWc,
    weight: Vy + 1
  });
}
function MWc(e) {
  return e.register(), e;
}
function qgt(e, t) {
  MWc(new Mss("default:" + e, e)), MWc(new Mss(e, e, t));
}