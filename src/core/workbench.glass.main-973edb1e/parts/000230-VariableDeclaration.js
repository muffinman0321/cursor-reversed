var rZd,
  sZd,
  oZd,
  vxr,
  RKo,
  aZd,
  lZd,
  cZd,
  kai,
  uZd,
  dZd,
  hZd,
  pZd,
  _xr,
  mZd,
  fZd,
  bxr = L({
    "cursorTypeEditOperations.js"() {
      "use strict";

      E(), T0(), bi(), Da(), Gvn(), _ai(), ZQd(), o0e(), cai(), Js(), qc(), Hyt(), vD(), iai(), xKo(), IKo(), rZd = class {
        static getEdits(t, e, n, i, r) {
          if (!r && this._isAutoIndentType(t, e, n)) {
            const s = [];
            for (const a of n) {
              const l = this._findActualIndentationForSelection(t, e, a, i);
              if (l === null) return;
              s.push({
                selection: a,
                indentation: l
              });
            }
            const o = vxr.getAutoClosingPairClose(t, e, n, i, !1);
            return this._getIndentationAndAutoClosingPairEdits(t, e, s, i, o);
          }
        }
        static _isAutoIndentType(t, e, n) {
          if (t.autoIndent < 4) return !1;
          for (let i = 0, r = n.length; i < r; i++) if (!e.tokenization.isCheapToTokenize(n[i].getEndPosition().lineNumber)) return !1;
          return !0;
        }
        static _findActualIndentationForSelection(t, e, n, i) {
          const r = Dc1(t, e, n, i, {
            shiftIndent: o => gxr(t, o),
            unshiftIndent: o => Sai(t, o)
          }, t.languageConfigurationService);
          if (r === null) return null;
          const s = WQd(e, n.startLineNumber, n.startColumn);
          return r === t.normalizeIndentation(s) ? null : r;
        }
        static _getIndentationAndAutoClosingPairEdits(t, e, n, i, r) {
          const s = n.map(({
              selection: a,
              indentation: l
            }) => {
              if (r !== null) {
                const c = this._getEditFromIndentationAndSelection(t, e, l, a, i, !1);
                return new fZd(c, a, i, r);
              } else {
                const c = this._getEditFromIndentationAndSelection(t, e, l, a, i, !0);
                return I7t(c.range, c.text, !1);
              }
            }),
            o = {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            };
          return new gZ(4, s, o);
        }
        static _getEditFromIndentationAndSelection(t, e, n, i, r, s = !0) {
          const o = i.startLineNumber,
            a = e.getLineFirstNonWhitespaceColumn(o);
          let l = t.normalizeIndentation(n);
          if (a !== 0) {
            const u = e.getLineContent(o);
            l += u.substring(a - 1, i.startColumn - 1);
          }
          return l += s ? r : "", {
            range: new zt(o, 1, i.endLineNumber, i.endColumn),
            text: l
          };
        }
      }, sZd = class {
        static getEdits(t, e, n, i, r, s) {
          if (nZd(e, n, i, r, s)) return this._runAutoClosingOvertype(t, i, s);
        }
        static _runAutoClosingOvertype(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const a = e[r].getPosition(),
              l = new zt(a.lineNumber, a.column, a.lineNumber, a.column + 1);
            i[r] = new CW(l, n);
          }
          return new gZ(4, i, {
            shouldPushStackElementBefore: fxr(t, 4),
            shouldPushStackElementAfter: !1
          });
        }
      }, oZd = class {
        static getEdits(t, e, n, i, r) {
          if (nZd(t, e, n, i, r)) {
            const s = n.map(o => new CW(new zt(o.positionLineNumber, o.positionColumn, o.positionLineNumber, o.positionColumn + 1), "", !1));
            return new gZ(4, s, {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            });
          }
        }
      }, vxr = class {
        static getEdits(t, e, n, i, r, s) {
          if (!s) {
            const o = this.getAutoClosingPairClose(t, e, n, i, r);
            if (o !== null) return this._runAutoClosingOpenCharType(n, i, r, o);
          }
        }
        static _runAutoClosingOpenCharType(t, e, n, i) {
          const r = [];
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            r[s] = new mZd(a, e, !n, i);
          }
          return new gZ(4, r, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !1
          });
        }
        static getAutoClosingPairClose(t, e, n, i, r) {
          for (const p of n) if (!p.isEmpty()) return null;
          const s = n.map(p => {
              const f = p.getPosition();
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
            o = this._findAutoClosingPairOpen(t, e, s.map(p => new rr(p.lineNumber, p.beforeColumn)), i);
          if (!o) return null;
          let a, l;
          if (jyt(i) ? (a = t.autoClosingQuotes, l = t.shouldAutoCloseBefore.quote) : (t.blockCommentStartToken ? o.open.includes(t.blockCommentStartToken) : !1) ? (a = t.autoClosingComments, l = t.shouldAutoCloseBefore.comment) : (a = t.autoClosingBrackets, l = t.shouldAutoCloseBefore.bracket), a === "never") return null;
          const u = this._findContainedAutoClosingPair(t, o),
            d = u ? u.close : "";
          let h = !0;
          for (const p of s) {
            const {
                lineNumber: f,
                beforeColumn: g,
                afterColumn: _
              } = p,
              b = e.getLineContent(f),
              y = b.substring(0, g - 1),
              S = b.substring(_ - 1);
            if (S.startsWith(d) || (h = !1), S.length > 0) {
              const I = S.charAt(0);
              if (!this._isBeforeClosingBrace(t, S) && !l(I)) return null;
            }
            if (o.open.length === 1 && (i === "'" || i === '"') && a !== "always") {
              const I = a0e(t.wordSeparators, []);
              if (y.length > 0) {
                const A = y.charCodeAt(y.length - 1);
                if (I.get(A) === 0) return null;
              }
            }
            if (!e.tokenization.isCheapToTokenize(f)) return null;
            e.tokenization.forceTokenization(f);
            const k = e.tokenization.getLineTokens(f),
              w = y7t(k, g - 1);
            if (!o.shouldAutoClose(w, g - w.firstCharOffset)) return null;
            const T = o.findNeutralCharacter();
            if (T) {
              const I = e.tokenization.getTokenTypeIfInsertingCharacter(f, g, T);
              if (!o.isOK(I)) return null;
            }
          }
          return h ? o.close.substring(0, o.close.length - d.length) : o.close;
        }
        static _findContainedAutoClosingPair(t, e) {
          if (e.open.length <= 1) return null;
          const n = e.close.charAt(e.close.length - 1),
            i = t.autoClosingPairs.autoClosingPairsCloseByEnd.get(n) || [];
          let r = null;
          for (const s of i) s.open !== e.open && e.open.includes(s.open) && e.close.endsWith(s.close) && (!r || s.open.length > r.open.length) && (r = s);
          return r;
        }
        static _findAutoClosingPairOpen(t, e, n, i) {
          const r = t.autoClosingPairs.autoClosingPairsOpenByEnd.get(i);
          if (!r) return null;
          let s = null;
          for (const o of r) if (s === null || o.open.length > s.open.length) {
            let a = !0;
            for (const l of n) if (e.getValueInRange(new zt(l.lineNumber, l.column - o.open.length + 1, l.lineNumber, l.column)) + i !== o.open) {
              a = !1;
              break;
            }
            a && (s = o);
          }
          return s;
        }
        static _isBeforeClosingBrace(t, e) {
          const n = e.charAt(0),
            i = t.autoClosingPairs.autoClosingPairsOpenByStart.get(n) || [],
            r = t.autoClosingPairs.autoClosingPairsCloseByStart.get(n) || [],
            s = i.some(a => e.startsWith(a.open)),
            o = r.some(a => e.startsWith(a.close));
          return !s && o;
        }
      }, RKo = class {
        static getEdits(t, e) {
          if (!(t.inputMode === "overtype")) return null;
          const i = e.map(r => new vQd(r.insertedTextRange));
          return new gZ(4, i, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !1
          });
        }
      }, aZd = class {
        static getEdits(t, e, n, i, r) {
          if (!r && this._isSurroundSelectionType(t, e, n, i)) return this._runSurroundSelectionType(t, n, i);
        }
        static _runSurroundSelectionType(t, e, n) {
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = t.surroundingPairs[n];
            i[r] = new XQd(o, n, a);
          }
          return new gZ(0, i, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
        static _isSurroundSelectionType(t, e, n, i) {
          if (!iZd(t, i) || !t.surroundingPairs.hasOwnProperty(i)) return !1;
          const r = jyt(i);
          for (const s of n) {
            if (s.isEmpty()) return !1;
            let o = !0;
            for (let a = s.startLineNumber; a <= s.endLineNumber; a++) {
              const l = e.getLineContent(a),
                c = a === s.startLineNumber ? s.startColumn - 1 : 0,
                u = a === s.endLineNumber ? s.endColumn - 1 : l.length,
                d = l.substring(c, u);
              if (/[^ \t]/.test(d)) {
                o = !1;
                break;
              }
            }
            if (o) return !1;
            if (r && s.startLineNumber === s.endLineNumber && s.startColumn + 1 === s.endColumn) {
              const a = e.getValueInRange(s);
              if (jyt(a)) return !1;
            }
          }
          return !0;
        }
      }, lZd = class {
        static getEdits(t, e, n, i, r, s) {
          if (!s && this._isTypeInterceptorElectricChar(e, n, i)) {
            const o = this._typeInterceptorElectricChar(t, e, n, i[0], r);
            if (o) return o;
          }
        }
        static _isTypeInterceptorElectricChar(t, e, n) {
          return !!(n.length === 1 && e.tokenization.isCheapToTokenize(n[0].getEndPosition().lineNumber));
        }
        static _typeInterceptorElectricChar(t, e, n, i, r) {
          if (!e.electricChars.hasOwnProperty(r) || !i.isEmpty()) return null;
          const s = i.getPosition();
          n.tokenization.forceTokenization(s.lineNumber);
          const o = n.tokenization.getLineTokens(s.lineNumber);
          let a;
          try {
            a = e.onElectricCharacter(r, o, s.column);
          } catch (l) {
            return Sr(l), null;
          }
          if (!a) return null;
          if (a.matchOpenBracket) {
            const l = (o.getLineContent() + r).lastIndexOf(a.matchOpenBracket) + 1,
              c = n.bracketPairs.findMatchingBracketUp(a.matchOpenBracket, {
                lineNumber: s.lineNumber,
                column: l
              }, 500);
            if (c) {
              if (c.startLineNumber === s.lineNumber) return null;
              const u = n.getLineContent(c.startLineNumber),
                d = LI(u),
                h = e.normalizeIndentation(d),
                p = n.getLineContent(s.lineNumber),
                f = n.getLineFirstNonWhitespaceColumn(s.lineNumber) || s.column,
                g = p.substring(f - 1, s.column - 1),
                _ = h + g + r,
                b = new zt(s.lineNumber, 1, s.lineNumber, s.column),
                y = new CW(b, _);
              return new gZ(AKo(_, t), [y], {
                shouldPushStackElementBefore: !1,
                shouldPushStackElementAfter: !0
              });
            }
          }
          return null;
        }
      }, cZd = class {
        static getEdits(t, e, n, i, r) {
          const s = [];
          for (let a = 0, l = n.length; a < l; a++) {
            const c = t.inputMode === "overtype" && !r ? qIr : CW;
            s[a] = new c(n[a], i);
          }
          const o = AKo(i, e);
          return new gZ(o, s, {
            shouldPushStackElementBefore: fxr(e, o),
            shouldPushStackElementAfter: !1
          });
        }
      }, kai = class {
        static getEdits(t, e, n, i, r) {
          if (!r && i === `
`) {
            const s = [];
            for (let o = 0, a = n.length; o < a; o++) s[o] = this._enter(t, e, !1, n[o]);
            return new gZ(4, s, {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            });
          }
        }
        static _enter(t, e, n, i) {
          if (t.autoIndent === 0) return I7t(i, `
`, n);
          if (!e.tokenization.isCheapToTokenize(i.getStartPosition().lineNumber) || t.autoIndent === 1) {
            const a = e.getLineContent(i.startLineNumber),
              l = LI(a).substring(0, i.startColumn - 1);
            return I7t(i, `
` + t.normalizeIndentation(l), n);
          }
          const r = Kvn(t.autoIndent, e, i, t.languageConfigurationService);
          if (r) {
            if (r.indentAction === j3.None) return I7t(i, `
` + t.normalizeIndentation(r.indentation + r.appendText), n);
            if (r.indentAction === j3.Indent) return I7t(i, `
` + t.normalizeIndentation(r.indentation + r.appendText), n);
            if (r.indentAction === j3.IndentOutdent) {
              const a = t.normalizeIndentation(r.indentation),
                l = t.normalizeIndentation(r.indentation + r.appendText),
                c = `
` + l + `
` + a;
              return n ? new rai(i, c, !0) : new sai(i, c, -1, l.length - a.length, !0);
            } else if (r.indentAction === j3.Outdent) {
              const a = Sai(t, r.indentation);
              return I7t(i, `
` + t.normalizeIndentation(a + r.appendText), n);
            }
          }
          const s = e.getLineContent(i.startLineNumber),
            o = LI(s).substring(0, i.startColumn - 1);
          if (t.autoIndent >= 4) {
            const a = Mc1(t.autoIndent, e, i, {
              unshiftIndent: l => Sai(t, l),
              shiftIndent: l => gxr(t, l),
              normalizeIndentation: l => t.normalizeIndentation(l)
            }, t.languageConfigurationService);
            if (a) {
              let l = t.visibleColumnFromColumn(e, i.getEndPosition());
              const c = i.endColumn,
                u = e.getLineContent(i.endLineNumber),
                d = vY(u);
              if (d >= 0 ? i = i.setEndPosition(i.endLineNumber, Math.max(i.endColumn, d + 1)) : i = i.setEndPosition(i.endLineNumber, e.getLineMaxColumn(i.endLineNumber)), n) return new rai(i, `
` + t.normalizeIndentation(a.afterEnter), !0);
              {
                let h = 0;
                return c <= d + 1 && (t.insertSpaces || (l = Math.ceil(l / t.indentSize)), h = Math.min(l + 1 - t.normalizeIndentation(a.afterEnter).length - 1, 0)), new sai(i, `
` + t.normalizeIndentation(a.afterEnter), 0, h, !0);
              }
            }
          }
          return I7t(i, `
` + t.normalizeIndentation(o), n);
        }
        static lineInsertBefore(t, e, n) {
          if (e === null || n === null) return [];
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) {
            let o = n[r].positionLineNumber;
            if (o === 1) i[r] = new rai(new zt(1, 1, 1, 1), `
`);else {
              o--;
              const a = e.getLineMaxColumn(o);
              i[r] = this._enter(t, e, !1, new zt(o, a, o, a));
            }
          }
          return i;
        }
        static lineInsertAfter(t, e, n) {
          if (e === null || n === null) return [];
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) {
            const o = n[r].positionLineNumber,
              a = e.getLineMaxColumn(o);
            i[r] = this._enter(t, e, !1, new zt(o, a, o, a));
          }
          return i;
        }
        static lineBreakInsert(t, e, n) {
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) i[r] = this._enter(t, e, !0, n[r]);
          return i;
        }
      }, uZd = class {
        static getEdits(t, e, n, i, r, s) {
          const o = this._distributePasteToCursors(t, n, i, r, s);
          return o ? (n = n.sort(zt.compareRangesUsingStarts), this._distributedPaste(t, e, n, o)) : this._simplePaste(t, e, n, i, r);
        }
        static _distributePasteToCursors(t, e, n, i, r) {
          if (i || e.length === 1) return null;
          if (r && r.length === e.length) return r;
          if (t.multiCursorPaste === "spread") {
            n.charCodeAt(n.length - 1) === li.LineFeed && (n = n.substring(0, n.length - 1)), n.charCodeAt(n.length - 1) === li.CarriageReturn && (n = n.substring(0, n.length - 1));
            const s = C0(n);
            if (s.length === e.length) return s;
          }
          return null;
        }
        static _distributedPaste(t, e, n, i) {
          const r = [];
          for (let s = 0, o = n.length; s < o; s++) {
            const l = t.overtypeOnPaste && t.inputMode === "overtype" ? qIr : CW;
            r[s] = new l(n[s], i[s]);
          }
          return new gZ(0, r, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
        static _simplePaste(t, e, n, i, r) {
          const s = [];
          for (let o = 0, a = n.length; o < a; o++) {
            const l = n[o],
              c = l.getPosition();
            if (r && !l.isEmpty() && (r = !1), r && i.indexOf(`
`) !== i.length - 1 && (r = !1), r) {
              const u = new zt(c.lineNumber, 1, c.lineNumber, 1);
              s[o] = new zIr(u, i, l, !0);
            } else {
              const d = t.overtypeOnPaste && t.inputMode === "overtype" ? qIr : CW;
              s[o] = new d(l, i);
            }
          }
          return new gZ(0, s, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
      }, dZd = class {
        static getEdits(t, e, n, i, r, s, o, a) {
          const l = i.map(c => this._compositionType(n, c, r, s, o, a));
          return new gZ(4, l, {
            shouldPushStackElementBefore: fxr(t, 4),
            shouldPushStackElementAfter: !1
          });
        }
        static _compositionType(t, e, n, i, r, s) {
          if (!e.isEmpty()) return null;
          const o = e.getPosition(),
            a = Math.max(1, o.column - i),
            l = Math.min(t.getLineMaxColumn(o.lineNumber), o.column + r),
            c = new zt(o.lineNumber, a, o.lineNumber, l);
          return new sai(c, n, 0, s);
        }
      }, hZd = class {
        static getEdits(t, e, n) {
          const i = [];
          for (let s = 0, o = e.length; s < o; s++) i[s] = new CW(e[s], n);
          const r = AKo(n, t);
          return new gZ(r, i, {
            shouldPushStackElementBefore: fxr(t, r),
            shouldPushStackElementAfter: !1
          });
        }
      }, pZd = class {
        static getCommands(t, e, n) {
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) {
            const o = n[r];
            if (o.isEmpty()) {
              const a = e.getLineContent(o.startLineNumber);
              if (/^\s*$/.test(a) && e.tokenization.isCheapToTokenize(o.startLineNumber)) {
                let l = this._goodIndentForLine(t, e, o.startLineNumber);
                l = l || "	";
                const c = t.normalizeIndentation(l);
                if (!a.startsWith(c)) {
                  i[r] = new CW(new zt(o.startLineNumber, 1, o.startLineNumber, a.length + 1), c, !0);
                  continue;
                }
              }
              i[r] = this._replaceJumpToNextIndent(t, e, o, !0);
            } else {
              if (o.startLineNumber === o.endLineNumber) {
                const a = e.getLineMaxColumn(o.startLineNumber);
                if (o.startColumn !== 1 || o.endColumn !== a) {
                  i[r] = this._replaceJumpToNextIndent(t, e, o, !1);
                  continue;
                }
              }
              i[r] = new coe(o, {
                isUnshift: !1,
                tabSize: t.tabSize,
                indentSize: t.indentSize,
                insertSpaces: t.insertSpaces,
                useTabStops: t.useTabStops,
                autoIndent: t.autoIndent
              }, t.languageConfigurationService);
            }
          }
          return i;
        }
        static _goodIndentForLine(t, e, n) {
          let i = null,
            r = "";
          const s = bai(t.autoIndent, e, n, !1, t.languageConfigurationService);
          if (s) i = s.action, r = s.indentation;else if (n > 1) {
            let o;
            for (o = n - 1; o >= 1; o--) {
              const c = e.getLineContent(o);
              if (cAe(c) >= 0) break;
            }
            if (o < 1) return null;
            const a = e.getLineMaxColumn(o),
              l = Kvn(t.autoIndent, e, new zt(o, a, o, a), t.languageConfigurationService);
            l && (r = l.indentation + l.appendText);
          }
          return i && (i === j3.Indent && (r = gxr(t, r)), i === j3.Outdent && (r = Sai(t, r)), r = t.normalizeIndentation(r)), r || null;
        }
        static _replaceJumpToNextIndent(t, e, n, i) {
          let r = "";
          const s = n.getStartPosition();
          if (t.insertSpaces) {
            const o = t.visibleColumnFromColumn(e, s),
              a = t.indentSize,
              l = a - o % a;
            for (let c = 0; c < l; c++) r += " ";
          } else r = "	";
          return new CW(n, r, i);
        }
      }, _xr = class extends sai {
        constructor(t, e, n, i, r, s) {
          super(t, e, n, i), this._openCharacter = r, this._closeCharacter = s, this.closeCharacterRange = null, this.enclosingRange = null;
        }
        _computeCursorStateWithRange(t, e, n) {
          return this.closeCharacterRange = new zt(e.startLineNumber, e.endColumn - this._closeCharacter.length, e.endLineNumber, e.endColumn), this.enclosingRange = new zt(e.startLineNumber, e.endColumn - this._openCharacter.length - this._closeCharacter.length, e.endLineNumber, e.endColumn), super.computeCursorState(t, n);
        }
      }, mZd = class extends _xr {
        constructor(t, e, n, i) {
          const r = (n ? e : "") + i,
            s = 0,
            o = -i.length;
          super(t, r, s, o, e, i);
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return this._computeCursorStateWithRange(t, i, e);
        }
      }, fZd = class extends _xr {
        constructor(t, e, n, i) {
          const r = n + i,
            s = 0,
            o = n.length;
          super(e, r, s, o, n, i), this._autoIndentationEdit = t, this._autoClosingEdit = {
            range: e,
            text: r
          };
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(this._autoIndentationEdit.range, this._autoIndentationEdit.text), e.addTrackedEditOperation(this._autoClosingEdit.range, this._autoClosingEdit.text);
        }
        computeCursorState(t, e) {
          const n = e.getInverseEditOperations();
          if (n.length !== 2) throw new Error("There should be two inverse edit operations!");
          const i = n[0].range,
            r = n[1].range,
            s = i.plusRange(r);
          return this._computeCursorStateWithRange(t, s, e);
        }
      };
    }
  }),
  sHe,
  gZd,
  yxr = L({
    "cursorTypeOperations.js"() {
      "use strict";

      E(), _ai(), ZQd(), o0e(), bxr(), sHe = class {
        static indent(t, e, n) {
          if (e === null || n === null) return [];
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) i[r] = new coe(n[r], {
            isUnshift: !1,
            tabSize: t.tabSize,
            indentSize: t.indentSize,
            insertSpaces: t.insertSpaces,
            useTabStops: t.useTabStops,
            autoIndent: t.autoIndent
          }, t.languageConfigurationService);
          return i;
        }
        static outdent(t, e, n) {
          const i = [];
          for (let r = 0, s = n.length; r < s; r++) i[r] = new coe(n[r], {
            isUnshift: !0,
            tabSize: t.tabSize,
            indentSize: t.indentSize,
            insertSpaces: t.insertSpaces,
            useTabStops: t.useTabStops,
            autoIndent: t.autoIndent
          }, t.languageConfigurationService);
          return i;
        }
        static shiftIndent(t, e, n) {
          return gxr(t, e, n);
        }
        static unshiftIndent(t, e, n) {
          return Sai(t, e, n);
        }
        static paste(t, e, n, i, r, s) {
          return uZd.getEdits(t, e, n, i, r, s);
        }
        static tab(t, e, n) {
          return pZd.getCommands(t, e, n);
        }
        static compositionType(t, e, n, i, r, s, o, a) {
          return dZd.getEdits(t, e, n, i, r, s, o, a);
        }
        static compositionEndWithInterceptors(t, e, n, i, r, s) {
          if (!i) return null;
          let o = null;
          for (const d of i) if (o === null) o = d.insertedText;else if (o !== d.insertedText) return null;
          if (!o || o.length !== 1) return RKo.getEdits(e, i);
          const a = o;
          let l = !1;
          for (const d of i) if (d.deletedText.length !== 0) {
            l = !0;
            break;
          }
          if (l) {
            if (!iZd(e, a) || !e.surroundingPairs.hasOwnProperty(a)) return null;
            const d = jyt(a);
            for (const f of i) if (f.deletedSelectionStart !== 0 || f.deletedSelectionEnd !== f.deletedText.length || /^[ \t]+$/.test(f.deletedText) || d && jyt(f.deletedText)) return null;
            const h = [];
            for (const f of r) {
              if (!f.isEmpty()) return null;
              h.push(f.getPosition());
            }
            if (h.length !== i.length) return null;
            const p = [];
            for (let f = 0, g = h.length; f < g; f++) p.push(new QQd(h[f], i[f].deletedText, e.surroundingPairs[a]));
            return new gZ(4, p, {
              shouldPushStackElementBefore: !0,
              shouldPushStackElementAfter: !1
            });
          }
          const c = oZd.getEdits(e, n, r, s, a);
          if (c !== void 0) return c;
          const u = vxr.getEdits(e, n, r, a, !0, !1);
          return u !== void 0 ? u : RKo.getEdits(e, i);
        }
        static typeWithInterceptors(t, e, n, i, r, s, o) {
          const a = kai.getEdits(n, i, r, o, t);
          if (a !== void 0) return a;
          const l = rZd.getEdits(n, i, r, o, t);
          if (l !== void 0) return l;
          const c = sZd.getEdits(e, n, i, r, s, o);
          if (c !== void 0) return c;
          const u = vxr.getEdits(n, i, r, o, !1, t);
          if (u !== void 0) return u;
          const d = aZd.getEdits(n, i, r, o, t);
          if (d !== void 0) return d;
          const h = lZd.getEdits(e, n, i, r, o, t);
          return h !== void 0 ? h : cZd.getEdits(n, e, r, o, t);
        }
        static typeWithoutInterceptors(t, e, n, i, r) {
          return hZd.getEdits(t, i, r);
        }
      }, gZd = class {
        constructor(t, e, n, i, r, s, o) {
          this.deletedText = t, this.deletedSelectionStart = e, this.deletedSelectionEnd = n, this.insertedText = i, this.insertedSelectionStart = r, this.insertedSelectionEnd = s, this.insertedTextRange = o;
        }
      };
    }
  }),
  ui,
  hf = L({
    "editorContextKeys.js"() {
      "use strict";

      E(), Lt(), Vi(), (t => {
        t.editorSimpleInput = new pn("editorSimpleInput", !1, !0), t.editorTextFocus = new pn("editorTextFocus", !1, D(780, null)), t.editorHasPromptBar = new pn("editorHasPromptBar", !1, D(781, null)), t.editorPromptBarFocused = new pn("editorPromptBarFocused", !1, D(782, null)), t.focus = new pn("editorFocus", !1, D(783, null)), t.textInputFocus = new pn("textInputFocus", !1, D(784, null)), t.readOnly = new pn("editorReadonly", !1, D(785, null)), t.inDiffEditor = new pn("inDiffEditor", !1, D(786, null)), t.isEmbeddedDiffEditor = new pn("isEmbeddedDiffEditor", !1, D(787, null)), t.multiDiffEditorAllCollapsed = new pn("multiDiffEditorAllCollapsed", void 0, D(788, null)), t.hasChanges = new pn("diffEditorHasChanges", !1, D(789, null)), t.comparingMovedCode = new pn("comparingMovedCode", !1, D(790, null)), t.accessibleDiffViewerVisible = new pn("accessibleDiffViewerVisible", !1, D(791, null)), t.diffEditorRenderSideBySideInlineBreakpointReached = new pn("diffEditorRenderSideBySideInlineBreakpointReached", !1, D(792, null)), t.diffEditorInlineMode = new pn("diffEditorInlineMode", !1, D(793, null)), t.diffEditorOriginalWritable = new pn("diffEditorOriginalWritable", !1, D(794, null)), t.diffEditorModifiedWritable = new pn("diffEditorModifiedWritable", !1, D(795, null)), t.diffEditorOriginalUri = new pn("diffEditorOriginalUri", "", D(796, null)), t.diffEditorModifiedUri = new pn("diffEditorModifiedUri", "", D(797, null)), t.columnSelection = new pn("editorColumnSelection", !1, D(798, null)), t.writable = t.readOnly.toNegated(), t.hasNonEmptySelection = new pn("editorHasSelection", !1, D(799, null)), t.hasOnlyEmptySelection = t.hasNonEmptySelection.toNegated(), t.hasMultipleSelections = new pn("editorHasMultipleSelections", !1, D(800, null)), t.hasSingleSelection = t.hasMultipleSelections.toNegated(), t.tabMovesFocus = new pn("editorTabMovesFocus", !1, D(801, null)), t.tabDoesNotMoveFocus = t.tabMovesFocus.toNegated(), t.isInEmbeddedEditor = new pn("isInEmbeddedEditor", !1, !0), t.canUndo = new pn("canUndo", !1, !0), t.canRedo = new pn("canRedo", !1, !0), t.hoverVisible = new pn("editorHoverVisible", !1, D(802, null)), t.hoverFocused = new pn("editorHoverFocused", !1, D(803, null)), t.stickyScrollFocused = new pn("stickyScrollFocused", !1, D(804, null)), t.stickyScrollVisible = new pn("stickyScrollVisible", !1, D(805, null)), t.standaloneColorPickerVisible = new pn("standaloneColorPickerVisible", !1, D(806, null)), t.standaloneColorPickerFocused = new pn("standaloneColorPickerFocused", !1, D(807, null)), t.inCompositeEditor = new pn("inCompositeEditor", void 0, D(808, null)), t.notInCompositeEditor = t.inCompositeEditor.toNegated(), t.languageId = new pn("editorLangId", "", D(809, null)), t.hasCompletionItemProvider = new pn("editorHasCompletionItemProvider", !1, D(810, null)), t.hasCodeActionsProvider = new pn("editorHasCodeActionsProvider", !1, D(811, null)), t.hasCodeLensProvider = new pn("editorHasCodeLensProvider", !1, D(812, null)), t.hasDefinitionProvider = new pn("editorHasDefinitionProvider", !1, D(813, null)), t.hasDeclarationProvider = new pn("editorHasDeclarationProvider", !1, D(814, null)), t.hasImplementationProvider = new pn("editorHasImplementationProvider", !1, D(815, null)), t.hasTypeDefinitionProvider = new pn("editorHasTypeDefinitionProvider", !1, D(816, null)), t.hasHoverProvider = new pn("editorHasHoverProvider", !1, D(817, null)), t.hasDocumentHighlightProvider = new pn("editorHasDocumentHighlightProvider", !1, D(818, null)), t.hasDocumentSymbolProvider = new pn("editorHasDocumentSymbolProvider", !1, D(819, null)), t.hasReferenceProvider = new pn("editorHasReferenceProvider", !1, D(820, null)), t.hasRenameProvider = new pn("editorHasRenameProvider", !1, D(821, null)), t.hasSignatureHelpProvider = new pn("editorHasSignatureHelpProvider", !1, D(822, null)), t.hasInlayHintsProvider = new pn("editorHasInlayHintsProvider", !1, D(823, null)), t.hasDocumentFormattingProvider = new pn("editorHasDocumentFormattingProvider", !1, D(824, null)), t.hasDocumentSelectionFormattingProvider = new pn("editorHasDocumentSelectionFormattingProvider", !1, D(825, null)), t.hasMultipleDocumentFormattingProvider = new pn("editorHasMultipleDocumentFormattingProvider", !1, D(826, null)), t.hasMultipleDocumentSelectionFormattingProvider = new pn("editorHasMultipleDocumentSelectionFormattingProvider", !1, D(827, null)), t.hasDisplayedDiff = new pn("hasDisplayedDiff", !1, "Whether the editor has pending edits."), t.hasActivelyGeneratingDiff = new pn("hasActivelyGeneratingDiff", !1, "Whether the editor is currently generating an edit."), t.hasGPT4InlineCompletion = new pn("hasGPT4Diff", !1, "Whether the editor is showing a gpt-4 supercompletion"), t.hasGPT4ActivelyGenerating = new pn("hadGPT4InlineCompletionRunning", !1, "Whether the editor had a gpt-4 supercompletion running");
      })(ui || (ui = {}));
    }
  }),
  x7t,
  vZd,
  A7t = L({
    "editorHostPolicy.js"() {
      "use strict";

      E(), Un(), kt(), x7t = Qn("editorHostPolicy"), vZd = class {
        constructor() {
          this.treatsContentEditableAsNativeTextInput = !1, this.alwaysHidesInlineDiffDecorations = !1, this.positionsCppPreviewBoxFromLineLayout = !1;
        }
      }, Cn(x7t, vZd, 1);
    }
  });
function _Zd(t, e, n = vr) {
  return e === "z" || t.keyCode === 90 ? t.shiftKey ? "redo" : "undo" : !n && !t.shiftKey && (e === "y" || t.keyCode === 89) ? "redo" : void 0;
}
function Sxr(t) {
  return (vr ? t.metaKey : t.ctrlKey) && !t.altKey ? _Zd(t, t.key.toLowerCase()) : void 0;
}
function PKo(t) {
  if (Vc(t)) return t.closest(SZd) ?? void 0;
}
function MKo(t) {
  if (!Vc(t)) return;
  const e = PKo(t);
  if (e) {
    wai.set(e.ownerDocument, e), Yvn = e;
    return;
  }
  const n = t.closest("[contenteditable]");
  (Gte(t) || n !== null && n.contentEditable !== "false" || t.tagName === "IFRAME" || t.closest(".monaco-editor") !== null) && (wai.delete(t.ownerDocument), Yvn?.ownerDocument === t.ownerDocument && (Yvn = void 0));
}
function bZd(t) {
  const e = t ? wai.get(t) : Yvn;
  if (!e?.isConnected) {
    t && wai.delete(t), Yvn === e && (Yvn = void 0);
    return;
  }
  return e;
}
function yZd(t, e) {
  const n = t.ownerDocument.defaultView?.CustomEvent;
  if (!n) return !1;
  const i = new n(kxr, {
    cancelable: !0,
    detail: {
      command: e
    }
  });
  return t.dispatchEvent(i), i.defaultPrevented;
}
var SZd,
  kxr,
  wai,
  Yvn,
  Cai = L({
    "editorHistoryOwner.js"() {
      "use strict";

      E(), qn(), Ri(), SZd = '[data-editor-owns-history="true"]', kxr = "cursor-editor-history-command", wai = new WeakMap();
    }
  });
function kZd(t, e) {
  const n = PKo(t);
  return n ? yZd(n, e) : !1;
}
function Xvn(t, e) {
  Ga.registerKeybindingRule({
    id: t,
    primary: e,
    when: CZd,
    weight: E0 + 1
  });
}
function wZd(t) {
  return t.register(), t;
}
function R7t(t, e) {
  wZd(new DKo("default:" + t, t)), wZd(new DKo(t, t, e));
}