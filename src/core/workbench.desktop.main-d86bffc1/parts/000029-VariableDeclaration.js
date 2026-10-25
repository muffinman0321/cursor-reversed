var iHc,
  rHc,
  sHc,
  pYe,
  Ib,
  oHc,
  aHc,
  UW,
  $W,
  nse = W({
    "cursorCommon.js"() {
      "use strict";

      I(), ya(), rr(), vf(), tbn(), tse(), Xrs(), dki(), iHc = () => !0, rHc = () => !1, sHc = e => e === " " || e === "	", pYe = class {
        constructor(e, t, n, i) {
          this.languageConfigurationService = i, this._cursorMoveConfigurationBrand = void 0, this._languageId = e;
          const r = n.options,
            s = r.get(151),
            o = r.get(52);
          this.readOnly = r.get(96), this.tabSize = t.tabSize, this.indentSize = t.indentSize, this.insertSpaces = t.insertSpaces, this.stickyTabStops = r.get(121), this.lineHeight = o.lineHeight, this.typicalHalfwidthCharacterWidth = o.typicalHalfwidthCharacterWidth, this.pageSize = Math.max(1, Math.floor(s.height / this.lineHeight) - 2), this.useTabStops = r.get(133), this.wordSeparators = r.get(136), this.emptySelectionClipboard = r.get(38), this.copyWithSyntaxHighlighting = r.get(25), this.multiCursorMergeOverlapping = r.get(78), this.multiCursorPaste = r.get(80), this.multiCursorLimit = r.get(81), this.autoClosingBrackets = r.get(6), this.autoClosingComments = r.get(7), this.autoClosingQuotes = r.get(11), this.autoClosingDelete = r.get(9), this.autoClosingOvertype = r.get(10), this.autoSurround = r.get(14), this.autoIndent = r.get(12), this.wordSegmenterLocales = r.get(135), this.overtypeOnPaste = r.get(85), this.surroundingPairs = {}, this._electricChars = null, this.shouldAutoCloseBefore = {
            quote: this._getShouldAutoClose(e, this.autoClosingQuotes, !0),
            comment: this._getShouldAutoClose(e, this.autoClosingComments, !1),
            bracket: this._getShouldAutoClose(e, this.autoClosingBrackets, !1)
          }, this.autoClosingPairs = this.languageConfigurationService.getLanguageConfiguration(e).getAutoClosingPairs();
          const a = this.languageConfigurationService.getLanguageConfiguration(e).getSurroundingPairs();
          if (a) for (const l of a) this.surroundingPairs[l.open] = l.close;
          const c = this.languageConfigurationService.getLanguageConfiguration(e).comments;
          this.blockCommentStartToken = c?.blockCommentStartToken ?? null;
        }
        static shouldRecreate(e) {
          return e.hasChanged(151) || e.hasChanged(136) || e.hasChanged(38) || e.hasChanged(78) || e.hasChanged(80) || e.hasChanged(81) || e.hasChanged(6) || e.hasChanged(7) || e.hasChanged(11) || e.hasChanged(9) || e.hasChanged(10) || e.hasChanged(14) || e.hasChanged(133) || e.hasChanged(52) || e.hasChanged(96) || e.hasChanged(135) || e.hasChanged(85);
        }
        get electricChars() {
          if (!this._electricChars) {
            this._electricChars = {};
            const e = this.languageConfigurationService.getLanguageConfiguration(this._languageId).electricCharacter?.getElectricCharacters();
            if (e) for (const t of e) this._electricChars[t] = !0;
          }
          return this._electricChars;
        }
        get inputMode() {
          return dYe.getInputMode();
        }
        onElectricCharacter(e, t, n) {
          const i = Ugt(t, n - 1),
            r = this.languageConfigurationService.getLanguageConfiguration(i.languageId).electricCharacter;
          return r ? r.onElectricCharacter(e, i, n - i.firstCharOffset) : null;
        }
        normalizeIndentation(e) {
          return Yrs(e, this.indentSize, this.insertSpaces);
        }
        _getShouldAutoClose(e, t, n) {
          switch (t) {
            case "beforeWhitespace":
              return sHc;
            case "languageDefined":
              return this._getLanguageDefinedShouldAutoClose(e, n);
            case "always":
              return iHc;
            case "never":
              return rHc;
          }
        }
        _getLanguageDefinedShouldAutoClose(e, t) {
          const n = this.languageConfigurationService.getLanguageConfiguration(e).getAutoCloseBeforeSet(t);
          return i => n.indexOf(i) !== -1;
        }
        visibleColumnFromColumn(e, t) {
          return kM.visibleColumnFromColumn(e.getLineContent(t.lineNumber), t.column, this.tabSize);
        }
        columnFromVisibleColumn(e, t, n) {
          const i = kM.columnFromVisibleColumn(e.getLineContent(t), n, this.tabSize),
            r = e.getLineMinColumn(t);
          if (i < r) return r;
          const s = e.getLineMaxColumn(t);
          return i > s ? s : i;
        }
      }, Ib = class CKm {
        constructor(t, n) {
          this._cursorStateBrand = void 0, this.modelState = t, this.viewState = n;
        }
        static fromModelState(t) {
          return new oHc(t);
        }
        static fromViewState(t) {
          return new aHc(t);
        }
        static fromModelSelection(t) {
          const n = Ja.liftSelection(t),
            i = new UW(_t.fromPositions(n.getSelectionStart()), 0, 0, n.getPosition(), 0);
          return CKm.fromModelState(i);
        }
        static fromModelSelections(t) {
          const n = [];
          for (let i = 0, r = t.length; i < r; i++) n[i] = this.fromModelSelection(t[i]);
          return n;
        }
        equals(t) {
          return this.viewState.equals(t.viewState) && this.modelState.equals(t.modelState);
        }
      }, oHc = class {
        constructor(e) {
          this.modelState = e, this.viewState = null;
        }
      }, aHc = class {
        constructor(e) {
          this.modelState = null, this.viewState = e;
        }
      }, UW = class QDr {
        constructor(t, n, i, r, s) {
          this.selectionStart = t, this.selectionStartKind = n, this.selectionStartLeftoverVisibleColumns = i, this.position = r, this.leftoverVisibleColumns = s, this._singleCursorStateBrand = void 0, this.selection = QDr._computeSelection(this.selectionStart, this.position);
        }
        equals(t) {
          return this.selectionStartLeftoverVisibleColumns === t.selectionStartLeftoverVisibleColumns && this.leftoverVisibleColumns === t.leftoverVisibleColumns && this.selectionStartKind === t.selectionStartKind && this.position.equals(t.position) && this.selectionStart.equalsRange(t.selectionStart);
        }
        hasSelection() {
          return !this.selection.isEmpty() || !this.selectionStart.isEmpty();
        }
        move(t, n, i, r) {
          return t ? new QDr(this.selectionStart, this.selectionStartKind, this.selectionStartLeftoverVisibleColumns, new Yn(n, i), r) : new QDr(new _t(n, i, n, i), 0, r, new Yn(n, i), r);
        }
        static _computeSelection(t, n) {
          return t.isEmpty() || !n.isBeforeOrEqual(t.getStartPosition()) ? Ja.fromPositions(t.getStartPosition(), n) : Ja.fromPositions(t.getEndPosition(), n);
        }
      }, $W = class {
        constructor(e, t, n) {
          this._editOperationResultBrand = void 0, this.type = e, this.commands = t, this.shouldPushStackElementBefore = n.shouldPushStackElementBefore, this.shouldPushStackElementAfter = n.shouldPushStackElementAfter;
        }
      };
    }
  }),
  R3t,
  $7g = W({
    "cursorColumnSelection.js"() {
      "use strict";

      I(), nse(), ya(), rr(), R3t = class TKm {
        static columnSelect(t, n, i, r, s, o) {
          const a = Math.abs(s - i) + 1,
            c = i > s,
            l = r > o,
            u = r < o,
            h = [];
          for (let p = 0; p < a; p++) {
            const g = i + (c ? -p : p),
              f = t.columnFromVisibleColumn(n, g, r),
              v = t.columnFromVisibleColumn(n, g, o),
              b = t.visibleColumnFromColumn(n, new Yn(g, f)),
              y = t.visibleColumnFromColumn(n, new Yn(g, v));
            u && (b > o || y < r) || l && (y > r || b < o) || h.push(new UW(new _t(g, f, g, f), 0, 0, new Yn(g, v), 0));
          }
          if (h.length === 0) for (let p = 0; p < a; p++) {
            const g = i + (c ? -p : p),
              f = n.getLineMaxColumn(g);
            h.push(new UW(new _t(g, f, g, f), 0, 0, new Yn(g, f), 0));
          }
          return {
            viewStates: h,
            reversed: c,
            fromLineNumber: i,
            fromVisualColumn: r,
            toLineNumber: s,
            toVisualColumn: o
          };
        }
        static columnSelectLeft(t, n, i) {
          let r = i.toViewVisualColumn;
          return r > 0 && r--, TKm.columnSelect(t, n, i.fromViewLineNumber, i.fromViewVisualColumn, i.toViewLineNumber, r);
        }
        static columnSelectRight(t, n, i) {
          let r = 0;
          const s = Math.min(i.fromViewLineNumber, i.toViewLineNumber),
            o = Math.max(i.fromViewLineNumber, i.toViewLineNumber);
          for (let c = s; c <= o; c++) {
            const l = n.getLineMaxColumn(c),
              u = t.visibleColumnFromColumn(n, new Yn(c, l));
            r = Math.max(r, u);
          }
          let a = i.toViewVisualColumn;
          return a < r && a++, this.columnSelect(t, n, i.fromViewLineNumber, i.fromViewVisualColumn, i.toViewLineNumber, a);
        }
        static columnSelectUp(t, n, i, r) {
          const s = r ? t.pageSize : 1,
            o = Math.max(1, i.toViewLineNumber - s);
          return this.columnSelect(t, n, i.fromViewLineNumber, i.fromViewVisualColumn, o, i.toViewVisualColumn);
        }
        static columnSelectDown(t, n, i, r) {
          const s = r ? t.pageSize : 1,
            o = Math.min(n.getLineCount(), i.toViewLineNumber + s);
          return this.columnSelect(t, n, i.fromViewLineNumber, i.fromViewVisualColumn, o, i.toViewVisualColumn);
        }
      };
    }
  });
function cHc(e, t, n) {
  if (n < 0) throw new Error("Unexpected negative delta");
  const i = e.getLineCount();
  let r = new Yn(i, e.getLineMaxColumn(i));
  for (let s = t.lineNumber; s <= i; s++) if (s === t.lineNumber) {
    const o = n - e.getLineMaxColumn(t.lineNumber) + t.column;
    if (o <= 0) {
      r = new Yn(t.lineNumber, t.column + n);
      break;
    }
    n = o;
  } else {
    const o = n - e.getLineMaxColumn(s);
    if (o <= 0) {
      r = new Yn(s, n);
      break;
    }
    n = o;
  }
  return r;
}
var w6,
  hki,
  lHc,
  nbn,
  ibn,
  uHc,
  pki,
  M3t = W({
    "replaceCommand.js"() {
      "use strict";

      I(), ya(), rr(), vf(), w6 = class {
        constructor(e, t, n = !1) {
          this._range = e, this._text = t, this.insertsAutoWhitespace = n;
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return Ja.fromPositions(i.getEndPosition());
        }
      }, hki = class {
        constructor(e, t, n = !1) {
          this._range = e, this._text = t, this.insertsAutoWhitespace = n;
        }
        getEditOperations(e, t) {
          const n = this._range.getStartPosition(),
            i = this._range.getEndPosition(),
            r = i.lineNumber,
            s = this._text.length + (this._range.isEmpty() ? 0 : -1);
          let o = cHc(e, i, s);
          o.lineNumber > r && (o = new Yn(r, e.getLineMaxColumn(r)));
          const a = _t.fromPositions(n, o);
          t.addTrackedEditOperation(a, this._text);
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return Ja.fromPositions(i.getEndPosition());
        }
      }, lHc = class {
        constructor(e, t) {
          this._range = e, this._text = t;
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return Ja.fromRange(i, 0);
        }
      }, nbn = class {
        constructor(e, t, n = !1) {
          this._range = e, this._text = t, this.insertsAutoWhitespace = n;
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return Ja.fromPositions(i.getStartPosition());
        }
      }, ibn = class {
        constructor(e, t, n, i, r = !1) {
          this._range = e, this._text = t, this._columnDeltaOffset = i, this._lineNumberDeltaOffset = n, this.insertsAutoWhitespace = r;
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return Ja.fromPositions(i.getEndPosition().delta(this._lineNumberDeltaOffset, this._columnDeltaOffset));
        }
      }, uHc = class {
        constructor(e) {
          this._range = e;
        }
        getEditOperations(e, t) {
          const n = e.getValueInRange(this._range),
            i = this._range.getEndPosition(),
            r = i.lineNumber;
          let s = cHc(e, i, n.length);
          s.lineNumber > r && (s = new Yn(r, e.getLineMaxColumn(r)));
          const o = _t.fromPositions(i, s);
          t.addTrackedEditOperation(o, "");
        }
        computeCursorState(e, t) {
          const i = t.getInverseEditOperations()[0].range;
          return Ja.fromPositions(i.getEndPosition());
        }
      }, pki = class {
        constructor(e, t, n, i = !1) {
          this._range = e, this._text = t, this._initialSelection = n, this._forceMoveMarkers = i, this._selectionId = null;
        }
        getEditOperations(e, t) {
          t.addTrackedEditOperation(this._range, this._text, this._forceMoveMarkers), this._selectionId = t.trackSelection(this._initialSelection);
        }
        computeCursorState(e, t) {
          return t.getTrackedSelection(this._selectionId);
        }
      };
    }
  });
function mki(e) {
  return e < 0 ? 0 : e > 255 ? 255 : e | 0;
}
function D3t(e) {
  return e < 0 ? 0 : e > 4294967295 ? 4294967295 : e | 0;
}
var Sy,
  aN = W({
    "uint.js"() {
      "use strict";

      I(), Sy = (e => (e[e.MAX_SAFE_SMALL_INTEGER = 1073741824] = "MAX_SAFE_SMALL_INTEGER", e[e.MIN_SAFE_SMALL_INTEGER = -1073741824] = "MIN_SAFE_SMALL_INTEGER", e[e.MAX_UINT_8 = 255] = "MAX_UINT_8", e[e.MAX_UINT_16 = 65535] = "MAX_UINT_16", e[e.MAX_UINT_32 = 4294967295] = "MAX_UINT_32", e[e.UNICODE_SUPPLEMENTARY_PLANE_BEGIN = 65536] = "UNICODE_SUPPLEMENTARY_PLANE_BEGIN", e))(Sy || {});
    }
  }),
  gki,
  dHc = W({
    "cursorAtomicMoveOperations.js"() {
      "use strict";

      I(), jy(), tse(), gki = class EKm {
        static whitespaceVisibleColumn(t, n, i) {
          const r = t.length;
          let s = 0,
            o = -1,
            a = -1;
          for (let c = 0; c < r; c++) {
            if (c === n) return [o, a, s];
            switch (s % i === 0 && (o = c, a = s), t.charCodeAt(c)) {
              case Cn.Space:
                s += 1;
                break;
              case Cn.Tab:
                s = kM.nextRenderTabStop(s, i);
                break;
              default:
                return [-1, -1, -1];
            }
          }
          return n === r ? [o, a, s] : [-1, -1, -1];
        }
        static atomicPosition(t, n, i, r) {
          const s = t.length,
            [o, a, c] = EKm.whitespaceVisibleColumn(t, n, i);
          if (c === -1) return -1;
          let l;
          switch (r) {
            case 0:
              l = !0;
              break;
            case 1:
              l = !1;
              break;
            case 2:
              if (c % i === 0) return n;
              l = c % i <= i / 2;
              break;
          }
          if (l) {
            if (o === -1) return -1;
            let p = a;
            for (let g = o; g < s; ++g) {
              if (p === a + i) return o;
              switch (t.charCodeAt(g)) {
                case Cn.Space:
                  p += 1;
                  break;
                case Cn.Tab:
                  p = kM.nextRenderTabStop(p, i);
                  break;
                default:
                  return -1;
              }
            }
            return p === a + i ? o : -1;
          }
          const u = kM.nextRenderTabStop(c, i);
          let h = c;
          for (let p = n; p < s; p++) {
            if (h === u) return p;
            switch (t.charCodeAt(p)) {
              case Cn.Space:
                h += 1;
                break;
              case Cn.Tab:
                h = kM.nextRenderTabStop(h, i);
                break;
              default:
                return -1;
            }
          }
          return h === u ? s : -1;
        }
      };
    }
  }),
  fki,
  SD,
  Zrs = W({
    "cursorMoveOperations.js"() {
      "use strict";

      I(), Ls(), aN(), tse(), ya(), rr(), dHc(), nse(), fki = class {
        constructor(e, t, n) {
          this._cursorPositionBrand = void 0, this.lineNumber = e, this.column = t, this.leftoverVisibleColumns = n;
        }
      }, SD = class eJ {
        static leftPosition(t, n) {
          if (n.column > t.getLineMinColumn(n.lineNumber)) return n.delta(void 0, -d4c(t.getLineContent(n.lineNumber), n.column - 1));
          if (n.lineNumber > 1) {
            const i = n.lineNumber - 1;
            return new Yn(i, t.getLineMaxColumn(i));
          } else return n;
        }
        static leftPositionAtomicSoftTabs(t, n, i) {
          if (n.column <= t.getLineIndentColumn(n.lineNumber)) {
            const r = t.getLineMinColumn(n.lineNumber),
              s = t.getLineContent(n.lineNumber),
              o = gki.atomicPosition(s, n.column - 1, i, 0);
            if (o !== -1 && o + 1 >= r) return new Yn(n.lineNumber, o + 1);
          }
          return this.leftPosition(t, n);
        }
        static left(t, n, i) {
          const r = t.stickyTabStops ? eJ.leftPositionAtomicSoftTabs(n, i, t.tabSize) : eJ.leftPosition(n, i);
          return new fki(r.lineNumber, r.column, 0);
        }
        static moveLeft(t, n, i, r, s) {
          let o, a;
          if (i.hasSelection() && !r) o = i.selection.startLineNumber, a = i.selection.startColumn;else {
            const c = i.position.delta(void 0, -(s - 1)),
              l = n.normalizePosition(eJ.clipPositionColumn(c, n), 0),
              u = eJ.left(t, n, l);
            o = u.lineNumber, a = u.column;
          }
          return i.move(r, o, a, 0);
        }
        static clipPositionColumn(t, n) {
          return new Yn(t.lineNumber, eJ.clipRange(t.column, n.getLineMinColumn(t.lineNumber), n.getLineMaxColumn(t.lineNumber)));
        }
        static clipRange(t, n, i) {
          return t < n ? n : t > i ? i : t;
        }
        static rightPosition(t, n, i) {
          return i < t.getLineMaxColumn(n) ? i = i + Pts(t.getLineContent(n), i - 1) : n < t.getLineCount() && (n = n + 1, i = t.getLineMinColumn(n)), new Yn(n, i);
        }
        static rightPositionAtomicSoftTabs(t, n, i, r, s) {
          if (i < t.getLineIndentColumn(n)) {
            const o = t.getLineContent(n),
              a = gki.atomicPosition(o, i - 1, r, 1);
            if (a !== -1) return new Yn(n, a + 1);
          }
          return this.rightPosition(t, n, i);
        }
        static right(t, n, i) {
          const r = t.stickyTabStops ? eJ.rightPositionAtomicSoftTabs(n, i.lineNumber, i.column, t.tabSize, t.indentSize) : eJ.rightPosition(n, i.lineNumber, i.column);
          return new fki(r.lineNumber, r.column, 0);
        }
        static moveRight(t, n, i, r, s) {
          let o, a;
          if (i.hasSelection() && !r) o = i.selection.endLineNumber, a = i.selection.endColumn;else {
            const c = i.position.delta(void 0, s - 1),
              l = n.normalizePosition(eJ.clipPositionColumn(c, n), 1),
              u = eJ.right(t, n, l);
            o = u.lineNumber, a = u.column;
          }
          return i.move(r, o, a, 0);
        }
        static vertical(t, n, i, r, s, o, a, c) {
          const l = kM.visibleColumnFromColumn(n.getLineContent(i), r, t.tabSize) + s,
            u = n.getLineCount(),
            h = i === 1 && r === 1,
            p = i === u && r === n.getLineMaxColumn(i),
            g = o < i ? h : p;
          if (i = o, i < 1 ? (i = 1, a ? r = n.getLineMinColumn(i) : r = Math.min(n.getLineMaxColumn(i), r)) : i > u ? (i = u, a ? r = n.getLineMaxColumn(i) : r = Math.min(n.getLineMaxColumn(i), r)) : r = t.columnFromVisibleColumn(n, i, l), g ? s = 0 : s = l - kM.visibleColumnFromColumn(n.getLineContent(i), r, t.tabSize), c !== void 0) {
            const f = new Yn(i, r),
              v = n.normalizePosition(f, c);
            s = s + (r - v.column), i = v.lineNumber, r = v.column;
          }
          return new fki(i, r, s);
        }
        static down(t, n, i, r, s, o, a) {
          return this.vertical(t, n, i, r, s, i + o, a, 4);
        }
        static moveDown(t, n, i, r, s) {
          let o, a;
          i.hasSelection() && !r ? (o = i.selection.endLineNumber, a = i.selection.endColumn) : (o = i.position.lineNumber, a = i.position.column);
          let c = 0,
            l;
          do if (l = eJ.down(t, n, o + c, a, i.leftoverVisibleColumns, s, !0), n.normalizePosition(new Yn(l.lineNumber, l.column), 2).lineNumber > o) break; while (c++ < 10 && o + c < n.getLineCount());
          return i.move(r, l.lineNumber, l.column, l.leftoverVisibleColumns);
        }
        static translateDown(t, n, i) {
          const r = i.selection,
            s = eJ.down(t, n, r.selectionStartLineNumber, r.selectionStartColumn, i.selectionStartLeftoverVisibleColumns, 1, !1),
            o = eJ.down(t, n, r.positionLineNumber, r.positionColumn, i.leftoverVisibleColumns, 1, !1);
          return new UW(new _t(s.lineNumber, s.column, s.lineNumber, s.column), 0, s.leftoverVisibleColumns, new Yn(o.lineNumber, o.column), o.leftoverVisibleColumns);
        }
        static up(t, n, i, r, s, o, a) {
          return this.vertical(t, n, i, r, s, i - o, a, 3);
        }
        static moveUp(t, n, i, r, s) {
          let o, a;
          i.hasSelection() && !r ? (o = i.selection.startLineNumber, a = i.selection.startColumn) : (o = i.position.lineNumber, a = i.position.column);
          const c = eJ.up(t, n, o, a, i.leftoverVisibleColumns, s, !0);
          return i.move(r, c.lineNumber, c.column, c.leftoverVisibleColumns);
        }
        static translateUp(t, n, i) {
          const r = i.selection,
            s = eJ.up(t, n, r.selectionStartLineNumber, r.selectionStartColumn, i.selectionStartLeftoverVisibleColumns, 1, !1),
            o = eJ.up(t, n, r.positionLineNumber, r.positionColumn, i.leftoverVisibleColumns, 1, !1);
          return new UW(new _t(s.lineNumber, s.column, s.lineNumber, s.column), 0, s.leftoverVisibleColumns, new Yn(o.lineNumber, o.column), o.leftoverVisibleColumns);
        }
        static _isBlankLine(t, n) {
          return t.getLineFirstNonWhitespaceColumn(n) === 0;
        }
        static moveToPrevBlankLine(t, n, i, r) {
          let s = i.position.lineNumber;
          for (; s > 1 && this._isBlankLine(n, s);) s--;
          for (; s > 1 && !this._isBlankLine(n, s);) s--;
          return i.move(r, s, n.getLineMinColumn(s), 0);
        }
        static moveToNextBlankLine(t, n, i, r) {
          const s = n.getLineCount();
          let o = i.position.lineNumber;
          for (; o < s && this._isBlankLine(n, o);) o++;
          for (; o < s && !this._isBlankLine(n, o);) o++;
          return i.move(r, o, n.getLineMinColumn(o), 0);
        }
        static moveToBeginningOfLine(t, n, i, r) {
          const s = i.position.lineNumber,
            o = n.getLineMinColumn(s),
            a = n.getLineFirstNonWhitespaceColumn(s) || o;
          let c;
          return i.position.column === a ? c = o : c = a, i.move(r, s, c, 0);
        }
        static moveToEndOfLine(t, n, i, r, s) {
          const o = i.position.lineNumber,
            a = n.getLineMaxColumn(o);
          return i.move(r, o, a, s ? Sy.MAX_SAFE_SMALL_INTEGER - a : 0);
        }
        static moveToBeginningOfBuffer(t, n, i, r) {
          return i.move(r, 1, 1, 0);
        }
        static moveToEndOfBuffer(t, n, i, r) {
          const s = n.getLineCount(),
            o = n.getLineMaxColumn(s);
          return i.move(r, s, o, 0);
        }
      };
    }
  }),
  $gt,
  vki = W({
    "cursorDeleteOperations.js"() {
      "use strict";

      I(), Ls(), M3t(), nse(), tse(), Zrs(), rr(), ya(), $gt = class O4a {
        static deleteRight(t, n, i, r) {
          const s = [];
          let o = t !== 3;
          for (let a = 0, c = r.length; a < c; a++) {
            const l = r[a];
            let u = l;
            if (u.isEmpty()) {
              const h = l.getPosition(),
                p = SD.right(n, i, h);
              u = new _t(p.lineNumber, p.column, h.lineNumber, h.column);
            }
            if (u.isEmpty()) {
              s[a] = null;
              continue;
            }
            u.startLineNumber !== u.endLineNumber && (o = !0), s[a] = new w6(u, "");
          }
          return [o, s];
        }
        static isAutoClosingPairDelete(t, n, i, r, s, o, a) {
          if (n === "never" && i === "never" || t === "never") return !1;
          for (let c = 0, l = o.length; c < l; c++) {
            const u = o[c],
              h = u.getPosition();
            if (!u.isEmpty()) return !1;
            const p = s.getLineContent(h.lineNumber);
            if (h.column < 2 || h.column >= p.length + 1) return !1;
            const g = p.charAt(h.column - 2),
              f = r.get(g);
            if (!f) return !1;
            if (hYe(g)) {
              if (i === "never") return !1;
            } else if (n === "never") return !1;
            const v = p.charAt(h.column - 1);
            let b = !1;
            for (const y of f) y.open === g && y.close === v && (b = !0);
            if (!b) return !1;
            if (t === "auto") {
              let y = !1;
              for (let w = 0, E = a.length; w < E; w++) {
                const x = a[w];
                if (h.lineNumber === x.startLineNumber && h.column === x.startColumn) {
                  y = !0;
                  break;
                }
              }
              if (!y) return !1;
            }
          }
          return !0;
        }
        static _runAutoClosingPairDelete(t, n, i) {
          const r = [];
          for (let s = 0, o = i.length; s < o; s++) {
            const a = i[s].getPosition(),
              c = new _t(a.lineNumber, a.column - 1, a.lineNumber, a.column + 1);
            r[s] = new w6(c, "");
          }
          return [!0, r];
        }
        static deleteLeft(t, n, i, r, s) {
          if (this.isAutoClosingPairDelete(n.autoClosingDelete, n.autoClosingBrackets, n.autoClosingQuotes, n.autoClosingPairs.autoClosingPairsOpenByEnd, i, r, s)) return this._runAutoClosingPairDelete(n, i, r);
          const o = [];
          let a = t !== 2;
          for (let c = 0, l = r.length; c < l; c++) {
            const u = O4a.getDeleteRange(r[c], i, n);
            if (u.isEmpty()) {
              o[c] = null;
              continue;
            }
            u.startLineNumber !== u.endLineNumber && (a = !0), o[c] = new w6(u, "");
          }
          return [a, o];
        }
        static getDeleteRange(t, n, i) {
          if (!t.isEmpty()) return t;
          const r = t.getPosition();
          if (i.useTabStops && r.column > 1) {
            const s = n.getLineContent(r.lineNumber),
              o = c$(s),
              a = o === -1 ? s.length + 1 : o + 1;
            if (r.column <= a) {
              const c = i.visibleColumnFromColumn(n, r),
                l = kM.prevIndentTabStop(c, i.indentSize),
                u = i.columnFromVisibleColumn(n, r.lineNumber, l);
              return new _t(r.lineNumber, u, r.lineNumber, r.column);
            }
          }
          return _t.fromPositions(O4a.getPositionAfterDeleteLeft(r, n), r);
        }
        static getPositionAfterDeleteLeft(t, n) {
          if (t.column > 1) {
            const i = Q4g(t.column - 1, n.getLineContent(t.lineNumber));
            return t.with(void 0, i + 1);
          } else if (t.lineNumber > 1) {
            const i = t.lineNumber - 1;
            return new Yn(i, n.getLineMaxColumn(i));
          } else return t;
        }
        static cut(t, n, i) {
          const r = [];
          let s = null;
          i.sort((o, a) => Yn.compare(o.getStartPosition(), a.getEndPosition()));
          for (let o = 0, a = i.length; o < a; o++) {
            const c = i[o];
            if (c.isEmpty()) {
              if (t.emptySelectionClipboard) {
                const l = c.getPosition();
                let u, h, p, g;
                l.lineNumber < n.getLineCount() ? (u = l.lineNumber, h = 1, p = l.lineNumber + 1, g = 1) : l.lineNumber > 1 && s?.endLineNumber !== l.lineNumber ? (u = l.lineNumber - 1, h = n.getLineMaxColumn(l.lineNumber - 1), p = l.lineNumber, g = n.getLineMaxColumn(l.lineNumber)) : (u = l.lineNumber, h = 1, p = l.lineNumber, g = n.getLineMaxColumn(l.lineNumber));
                const f = new _t(u, h, p, g);
                s = f, f.isEmpty() ? r[o] = null : r[o] = new w6(f, "");
              } else r[o] = null;
            } else r[o] = new w6(c, "");
          }
          return new $W(0, r, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
      };
    }
  });
function E5(e, t, n, i) {
  typeof e != "number" && (e = e.getTime());
  const r = Math.round((new Date().getTime() - e) / 1e3);
  if (r < -30) return k(45, null, E5(new Date().getTime() + r * 1e3, !1));
  if (!i && r < 30) return k(46, null);
  let s;
  return r < Hgt ? (s = r, k(t ? s === 1 ? n ? 47 : 48 : n ? 49 : 50 : s === 1 ? n ? 51 : 52 : n ? 53 : 54, null, s)) : r < Wgt ? (s = Math.floor(r / Hgt), k(t ? s === 1 ? n ? 55 : 56 : n ? 57 : 58 : s === 1 ? n ? 59 : 60 : n ? 61 : 62, null, s)) : r < mYe ? (s = Math.floor(r / Wgt), k(t ? s === 1 ? n ? 63 : 64 : n ? 65 : 66 : s === 1 ? n ? 67 : 68 : n ? 69 : 70, null, s)) : r < Qrs ? (s = Math.floor(r / mYe), k(t ? s === 1 ? 71 : 72 : s === 1 ? 73 : 74, null, s)) : r < Jrs ? (s = Math.floor(r / Qrs), k(t ? s === 1 ? n ? 75 : 76 : n ? 77 : 78 : s === 1 ? n ? 79 : 80 : n ? 81 : 82, null, s)) : r < ess ? (s = Math.floor(r / Jrs), k(t ? s === 1 ? n ? 83 : 84 : n ? 85 : 86 : s === 1 ? n ? 87 : 88 : n ? 89 : 90, null, s)) : (s = Math.floor(r / ess), k(t ? s === 1 ? n ? 91 : 92 : n ? 93 : 94 : s === 1 ? n ? 95 : 96 : n ? 97 : 98, null, s));
}
function H7g(e, t) {
  const n = Math.abs(e / 1e3);
  return n < 1 ? k(t ? 99 : 100, null, e) : n < Hgt ? k(t ? 101 : 102, null, Math.round(e) / 1e3) : n < Wgt ? k(t ? 103 : 104, null, Math.round(e / (1e3 * Hgt))) : n < mYe ? k(t ? 105 : 106, null, Math.round(e / (1e3 * Wgt))) : k(107, null, Math.round(e / (1e3 * mYe)));
}
function hHc(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var Hgt,
  Wgt,
  mYe,
  Qrs,
  Jrs,
  ess,
  gYe,
  C6 = W({
    "date.js"() {
      "use strict";

      I(), ut(), qn(), Hgt = 60, Wgt = Hgt * 60, mYe = Wgt * 24, Qrs = mYe * 7, Jrs = mYe * 30, ess = mYe * 365, gYe = {
        DateTimeFormat(e, t) {
          try {
            return new Intl.DateTimeFormat(e, t);
          } catch {
            return new Intl.DateTimeFormat(void 0, t);
          }
        },
        Collator(e, t) {
          try {
            return new Intl.Collator(e, t);
          } catch {
            return new Intl.Collator(void 0, t);
          }
        },
        Segmenter(e, t) {
          try {
            return new Intl.Segmenter(e, t);
          } catch {
            return new Intl.Segmenter(void 0, t);
          }
        },
        Locale(e, t) {
          try {
            return new Intl.Locale(e, t);
          } catch {
            return new Intl.Locale(Y5e, t);
          }
        }
      };
    }
  }),
  rbn,
  sbn,
  P3t = W({
    "characterClassifier.js"() {
      "use strict";

      I(), aN(), rbn = class IKm {
        constructor(t) {
          const n = mki(t);
          this._defaultValue = n, this._asciiMap = IKm._createAsciiMap(n), this._map = new Map();
        }
        static _createAsciiMap(t) {
          const n = new Uint8Array(256);
          return n.fill(t), n;
        }
        set(t, n) {
          const i = mki(n);
          t >= 0 && t < 256 ? this._asciiMap[t] = i : this._map.set(t, i);
        }
        get(t) {
          return t >= 0 && t < 256 ? this._asciiMap[t] : this._map.get(t) || this._defaultValue;
        }
        clear() {
          this._asciiMap.fill(this._defaultValue), this._map.clear();
        }
      }, sbn = class {
        constructor() {
          this._actual = new rbn(0);
        }
        add(e) {
          this._actual.set(e, 1);
        }
        has(e) {
          return this._actual.get(e) === 1;
        }
        clear() {
          return this._actual.clear();
        }
      };
    }
  });
function hue(e, t) {
  const n = `${e}/${t.join(",")}`;
  let i = tss.get(n);
  return i || (i = new pHc(e, t), tss.set(n, i)), i;
}
var pHc,
  tss,
  obn = W({
    "wordCharacterClassifier.js"() {
      "use strict";

      I(), jy(), C6(), lc(), P3t(), pHc = class extends rbn {
        constructor(e, t) {
          super(0), this._segmenter = null, this._cachedLine = null, this._cachedSegments = [], this.intlSegmenterLocales = t, this.intlSegmenterLocales.length > 0 ? this._segmenter = gYe.Segmenter(this.intlSegmenterLocales, {
            granularity: "word"
          }) : this._segmenter = null;
          for (let n = 0, i = e.length; n < i; n++) this.set(e.charCodeAt(n), 2);
          this.set(Cn.Space, 1), this.set(Cn.Tab, 1);
        }
        findPrevIntlWordBeforeOrAtOffset(e, t) {
          let n = null;
          for (const i of this._getIntlSegmenterWordsOnLine(e)) {
            if (i.index > t) break;
            n = i;
          }
          return n;
        }
        findNextIntlWordAtOrAfterOffset(e, t) {
          for (const n of this._getIntlSegmenterWordsOnLine(e)) if (!(n.index < t)) return n;
          return null;
        }
        _getIntlSegmenterWordsOnLine(e) {
          return this._segmenter ? this._cachedLine === e ? this._cachedSegments : (this._cachedLine = e, this._cachedSegments = this._filterWordSegments(this._segmenter.segment(e)), this._cachedSegments) : [];
        }
        _filterWordSegments(e) {
          const t = [];
          for (const n of e) this._isWordLike(n) && t.push(n);
          return t;
        }
        _isWordLike(e) {
          return !!e.isWordLike;
        }
      }, tss = new ug(10);
    }
  });
function _ki(e) {
  return e.filter(t => !!t);
}