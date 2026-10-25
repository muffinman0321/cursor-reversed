var uQd,
  dQd,
  hQd,
  S7t,
  jS,
  pQd,
  mQd,
  fZ,
  gZ,
  o0e = L({
    "cursorCommon.js"() {
      "use strict";

      E(), qc(), Js(), wy(), iai(), Mve(), lKo(), GIr(), uQd = () => !0, dQd = () => !1, hQd = t => t === " " || t === "	", S7t = class {
        constructor(t, e, n, i) {
          this.languageConfigurationService = i, this._cursorMoveConfigurationBrand = void 0, this._languageId = t;
          const r = n.options,
            s = r.get(151),
            o = r.get(52);
          this.readOnly = r.get(96), this.tabSize = e.tabSize, this.indentSize = e.indentSize, this.insertSpaces = e.insertSpaces, this.stickyTabStops = r.get(121), this.lineHeight = o.lineHeight, this.typicalHalfwidthCharacterWidth = o.typicalHalfwidthCharacterWidth, this.pageSize = Math.max(1, Math.floor(s.height / this.lineHeight) - 2), this.useTabStops = r.get(133), this.wordSeparators = r.get(136), this.emptySelectionClipboard = r.get(38), this.copyWithSyntaxHighlighting = r.get(25), this.multiCursorMergeOverlapping = r.get(78), this.multiCursorPaste = r.get(80), this.multiCursorLimit = r.get(81), this.autoClosingBrackets = r.get(6), this.autoClosingComments = r.get(7), this.autoClosingQuotes = r.get(11), this.autoClosingDelete = r.get(9), this.autoClosingOvertype = r.get(10), this.autoSurround = r.get(14), this.autoIndent = r.get(12), this.wordSegmenterLocales = r.get(135), this.overtypeOnPaste = r.get(85), this.surroundingPairs = {}, this._electricChars = null, this.shouldAutoCloseBefore = {
            quote: this._getShouldAutoClose(t, this.autoClosingQuotes, !0),
            comment: this._getShouldAutoClose(t, this.autoClosingComments, !1),
            bracket: this._getShouldAutoClose(t, this.autoClosingBrackets, !1)
          }, this.autoClosingPairs = this.languageConfigurationService.getLanguageConfiguration(t).getAutoClosingPairs();
          const a = this.languageConfigurationService.getLanguageConfiguration(t).getSurroundingPairs();
          if (a) for (const c of a) this.surroundingPairs[c.open] = c.close;
          const l = this.languageConfigurationService.getLanguageConfiguration(t).comments;
          this.blockCommentStartToken = l?.blockCommentStartToken ?? null;
        }
        static shouldRecreate(t) {
          return t.hasChanged(151) || t.hasChanged(136) || t.hasChanged(38) || t.hasChanged(78) || t.hasChanged(80) || t.hasChanged(81) || t.hasChanged(6) || t.hasChanged(7) || t.hasChanged(11) || t.hasChanged(9) || t.hasChanged(10) || t.hasChanged(14) || t.hasChanged(133) || t.hasChanged(52) || t.hasChanged(96) || t.hasChanged(135) || t.hasChanged(85);
        }
        get electricChars() {
          if (!this._electricChars) {
            this._electricChars = {};
            const t = this.languageConfigurationService.getLanguageConfiguration(this._languageId).electricCharacter?.getElectricCharacters();
            if (t) for (const e of t) this._electricChars[e] = !0;
          }
          return this._electricChars;
        }
        get inputMode() {
          return Uyt.getInputMode();
        }
        onElectricCharacter(t, e, n) {
          const i = y7t(e, n - 1),
            r = this.languageConfigurationService.getLanguageConfiguration(i.languageId).electricCharacter;
          return r ? r.onElectricCharacter(t, i, n - i.firstCharOffset) : null;
        }
        normalizeIndentation(t) {
          return aKo(t, this.indentSize, this.insertSpaces);
        }
        _getShouldAutoClose(t, e, n) {
          switch (e) {
            case "beforeWhitespace":
              return hQd;
            case "languageDefined":
              return this._getLanguageDefinedShouldAutoClose(t, n);
            case "always":
              return uQd;
            case "never":
              return dQd;
          }
        }
        _getLanguageDefinedShouldAutoClose(t, e) {
          const n = this.languageConfigurationService.getLanguageConfiguration(t).getAutoCloseBeforeSet(e);
          return i => n.indexOf(i) !== -1;
        }
        visibleColumnFromColumn(t, e) {
          return KN.visibleColumnFromColumn(t.getLineContent(e.lineNumber), e.column, this.tabSize);
        }
        columnFromVisibleColumn(t, e, n) {
          const i = KN.columnFromVisibleColumn(t.getLineContent(e), n, this.tabSize),
            r = t.getLineMinColumn(e);
          if (i < r) return r;
          const s = t.getLineMaxColumn(e);
          return i > s ? s : i;
        }
      }, jS = class Hly {
        constructor(e, n) {
          this._cursorStateBrand = void 0, this.modelState = e, this.viewState = n;
        }
        static fromModelState(e) {
          return new pQd(e);
        }
        static fromViewState(e) {
          return new mQd(e);
        }
        static fromModelSelection(e) {
          const n = _u.liftSelection(e),
            i = new fZ(zt.fromPositions(n.getSelectionStart()), 0, 0, n.getPosition(), 0);
          return Hly.fromModelState(i);
        }
        static fromModelSelections(e) {
          const n = [];
          for (let i = 0, r = e.length; i < r; i++) n[i] = this.fromModelSelection(e[i]);
          return n;
        }
        equals(e) {
          return this.viewState.equals(e.viewState) && this.modelState.equals(e.modelState);
        }
      }, pQd = class {
        constructor(t) {
          this.modelState = t, this.viewState = null;
        }
      }, mQd = class {
        constructor(t) {
          this.modelState = null, this.viewState = t;
        }
      }, fZ = class Gro {
        constructor(e, n, i, r, s) {
          this.selectionStart = e, this.selectionStartKind = n, this.selectionStartLeftoverVisibleColumns = i, this.position = r, this.leftoverVisibleColumns = s, this._singleCursorStateBrand = void 0, this.selection = Gro._computeSelection(this.selectionStart, this.position);
        }
        equals(e) {
          return this.selectionStartLeftoverVisibleColumns === e.selectionStartLeftoverVisibleColumns && this.leftoverVisibleColumns === e.leftoverVisibleColumns && this.selectionStartKind === e.selectionStartKind && this.position.equals(e.position) && this.selectionStart.equalsRange(e.selectionStart);
        }
        hasSelection() {
          return !this.selection.isEmpty() || !this.selectionStart.isEmpty();
        }
        move(e, n, i, r) {
          return e ? new Gro(this.selectionStart, this.selectionStartKind, this.selectionStartLeftoverVisibleColumns, new rr(n, i), r) : new Gro(new zt(n, i, n, i), 0, r, new rr(n, i), r);
        }
        static _computeSelection(e, n) {
          return e.isEmpty() || !n.isBeforeOrEqual(e.getStartPosition()) ? _u.fromPositions(e.getStartPosition(), n) : _u.fromPositions(e.getEndPosition(), n);
        }
      }, gZ = class {
        constructor(t, e, n) {
          this._editOperationResultBrand = void 0, this.type = t, this.commands = e, this.shouldPushStackElementBefore = n.shouldPushStackElementBefore, this.shouldPushStackElementAfter = n.shouldPushStackElementAfter;
        }
      };
    }
  }),
  Wvn,
  cc1 = L({
    "cursorColumnSelection.js"() {
      "use strict";

      E(), o0e(), qc(), Js(), Wvn = class Wly {
        static columnSelect(e, n, i, r, s, o) {
          const a = Math.abs(s - i) + 1,
            l = i > s,
            c = r > o,
            u = r < o,
            d = [];
          for (let h = 0; h < a; h++) {
            const p = i + (l ? -h : h),
              f = e.columnFromVisibleColumn(n, p, r),
              g = e.columnFromVisibleColumn(n, p, o),
              _ = e.visibleColumnFromColumn(n, new rr(p, f)),
              b = e.visibleColumnFromColumn(n, new rr(p, g));
            u && (_ > o || b < r) || c && (b > r || _ < o) || d.push(new fZ(new zt(p, f, p, f), 0, 0, new rr(p, g), 0));
          }
          if (d.length === 0) for (let h = 0; h < a; h++) {
            const p = i + (l ? -h : h),
              f = n.getLineMaxColumn(p);
            d.push(new fZ(new zt(p, f, p, f), 0, 0, new rr(p, f), 0));
          }
          return {
            viewStates: d,
            reversed: l,
            fromLineNumber: i,
            fromVisualColumn: r,
            toLineNumber: s,
            toVisualColumn: o
          };
        }
        static columnSelectLeft(e, n, i) {
          let r = i.toViewVisualColumn;
          return r > 0 && r--, Wly.columnSelect(e, n, i.fromViewLineNumber, i.fromViewVisualColumn, i.toViewLineNumber, r);
        }
        static columnSelectRight(e, n, i) {
          let r = 0;
          const s = Math.min(i.fromViewLineNumber, i.toViewLineNumber),
            o = Math.max(i.fromViewLineNumber, i.toViewLineNumber);
          for (let l = s; l <= o; l++) {
            const c = n.getLineMaxColumn(l),
              u = e.visibleColumnFromColumn(n, new rr(l, c));
            r = Math.max(r, u);
          }
          let a = i.toViewVisualColumn;
          return a < r && a++, this.columnSelect(e, n, i.fromViewLineNumber, i.fromViewVisualColumn, i.toViewLineNumber, a);
        }
        static columnSelectUp(e, n, i, r) {
          const s = r ? e.pageSize : 1,
            o = Math.max(1, i.toViewLineNumber - s);
          return this.columnSelect(e, n, i.fromViewLineNumber, i.fromViewVisualColumn, o, i.toViewVisualColumn);
        }
        static columnSelectDown(e, n, i, r) {
          const s = r ? e.pageSize : 1,
            o = Math.min(n.getLineCount(), i.toViewLineNumber + s);
          return this.columnSelect(e, n, i.fromViewLineNumber, i.fromViewVisualColumn, o, i.toViewVisualColumn);
        }
      };
    }
  });
function fQd(t, e, n) {
  if (n < 0) throw new Error("Unexpected negative delta");
  const i = t.getLineCount();
  let r = new rr(i, t.getLineMaxColumn(i));
  for (let s = e.lineNumber; s <= i; s++) if (s === e.lineNumber) {
    const o = n - t.getLineMaxColumn(e.lineNumber) + e.column;
    if (o <= 0) {
      r = new rr(e.lineNumber, e.column + n);
      break;
    }
    n = o;
  } else {
    const o = n - t.getLineMaxColumn(s);
    if (o <= 0) {
      r = new rr(s, n);
      break;
    }
    n = o;
  }
  return r;
}
var CW,
  qIr,
  gQd,
  rai,
  sai,
  vQd,
  zIr,
  Gvn = L({
    "replaceCommand.js"() {
      "use strict";

      E(), qc(), Js(), wy(), CW = class {
        constructor(t, e, n = !1) {
          this._range = t, this._text = e, this.insertsAutoWhitespace = n;
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return _u.fromPositions(i.getEndPosition());
        }
      }, qIr = class {
        constructor(t, e, n = !1) {
          this._range = t, this._text = e, this.insertsAutoWhitespace = n;
        }
        getEditOperations(t, e) {
          const n = this._range.getStartPosition(),
            i = this._range.getEndPosition(),
            r = i.lineNumber,
            s = this._text.length + (this._range.isEmpty() ? 0 : -1);
          let o = fQd(t, i, s);
          o.lineNumber > r && (o = new rr(r, t.getLineMaxColumn(r)));
          const a = zt.fromPositions(n, o);
          e.addTrackedEditOperation(a, this._text);
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return _u.fromPositions(i.getEndPosition());
        }
      }, gQd = class {
        constructor(t, e) {
          this._range = t, this._text = e;
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return _u.fromRange(i, 0);
        }
      }, rai = class {
        constructor(t, e, n = !1) {
          this._range = t, this._text = e, this.insertsAutoWhitespace = n;
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return _u.fromPositions(i.getStartPosition());
        }
      }, sai = class {
        constructor(t, e, n, i, r = !1) {
          this._range = t, this._text = e, this._columnDeltaOffset = i, this._lineNumberDeltaOffset = n, this.insertsAutoWhitespace = r;
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(this._range, this._text);
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return _u.fromPositions(i.getEndPosition().delta(this._lineNumberDeltaOffset, this._columnDeltaOffset));
        }
      }, vQd = class {
        constructor(t) {
          this._range = t;
        }
        getEditOperations(t, e) {
          const n = t.getValueInRange(this._range),
            i = this._range.getEndPosition(),
            r = i.lineNumber;
          let s = fQd(t, i, n.length);
          s.lineNumber > r && (s = new rr(r, t.getLineMaxColumn(r)));
          const o = zt.fromPositions(i, s);
          e.addTrackedEditOperation(o, "");
        }
        computeCursorState(t, e) {
          const i = e.getInverseEditOperations()[0].range;
          return _u.fromPositions(i.getEndPosition());
        }
      }, zIr = class {
        constructor(t, e, n, i = !1) {
          this._range = t, this._text = e, this._initialSelection = n, this._forceMoveMarkers = i, this._selectionId = null;
        }
        getEditOperations(t, e) {
          e.addTrackedEditOperation(this._range, this._text, this._forceMoveMarkers), this._selectionId = e.trackSelection(this._initialSelection);
        }
        computeCursorState(t, e) {
          return e.getTrackedSelection(this._selectionId);
        }
      };
    }
  });
function VIr(t) {
  return t < 0 ? 0 : t > 255 ? 255 : t | 0;
}
function qvn(t) {
  return t < 0 ? 0 : t > 4294967295 ? 4294967295 : t | 0;
}
var rI,
  Sz = L({
    "uint.js"() {
      "use strict";

      E(), rI = (t => (t[t.MAX_SAFE_SMALL_INTEGER = 1073741824] = "MAX_SAFE_SMALL_INTEGER", t[t.MIN_SAFE_SMALL_INTEGER = -1073741824] = "MIN_SAFE_SMALL_INTEGER", t[t.MAX_UINT_8 = 255] = "MAX_UINT_8", t[t.MAX_UINT_16 = 65535] = "MAX_UINT_16", t[t.MAX_UINT_32 = 4294967295] = "MAX_UINT_32", t[t.UNICODE_SUPPLEMENTARY_PLANE_BEGIN = 65536] = "UNICODE_SUPPLEMENTARY_PLANE_BEGIN", t))(rI || {});
    }
  }),
  KIr,
  _Qd = L({
    "cursorAtomicMoveOperations.js"() {
      "use strict";

      E(), T0(), Mve(), KIr = class Gly {
        static whitespaceVisibleColumn(e, n, i) {
          const r = e.length;
          let s = 0,
            o = -1,
            a = -1;
          for (let l = 0; l < r; l++) {
            if (l === n) return [o, a, s];
            switch (s % i === 0 && (o = l, a = s), e.charCodeAt(l)) {
              case li.Space:
                s += 1;
                break;
              case li.Tab:
                s = KN.nextRenderTabStop(s, i);
                break;
              default:
                return [-1, -1, -1];
            }
          }
          return n === r ? [o, a, s] : [-1, -1, -1];
        }
        static atomicPosition(e, n, i, r) {
          const s = e.length,
            [o, a, l] = Gly.whitespaceVisibleColumn(e, n, i);
          if (l === -1) return -1;
          let c;
          switch (r) {
            case 0:
              c = !0;
              break;
            case 1:
              c = !1;
              break;
            case 2:
              if (l % i === 0) return n;
              c = l % i <= i / 2;
              break;
          }
          if (c) {
            if (o === -1) return -1;
            let h = a;
            for (let p = o; p < s; ++p) {
              if (h === a + i) return o;
              switch (e.charCodeAt(p)) {
                case li.Space:
                  h += 1;
                  break;
                case li.Tab:
                  h = KN.nextRenderTabStop(h, i);
                  break;
                default:
                  return -1;
              }
            }
            return h === a + i ? o : -1;
          }
          const u = KN.nextRenderTabStop(l, i);
          let d = l;
          for (let h = n; h < s; h++) {
            if (d === u) return h;
            switch (e.charCodeAt(h)) {
              case li.Space:
                d += 1;
                break;
              case li.Tab:
                d = KN.nextRenderTabStop(d, i);
                break;
              default:
                return -1;
            }
          }
          return d === u ? s : -1;
        }
      };
    }
  }),
  YIr,
  sO,
  cKo = L({
    "cursorMoveOperations.js"() {
      "use strict";

      E(), Da(), Sz(), Mve(), qc(), Js(), _Qd(), o0e(), YIr = class {
        constructor(t, e, n) {
          this._cursorPositionBrand = void 0, this.lineNumber = t, this.column = e, this.leftoverVisibleColumns = n;
        }
      }, sO = class Sue {
        static leftPosition(e, n) {
          if (n.column > e.getLineMinColumn(n.lineNumber)) return n.delta(void 0, -dmd(e.getLineContent(n.lineNumber), n.column - 1));
          if (n.lineNumber > 1) {
            const i = n.lineNumber - 1;
            return new rr(i, e.getLineMaxColumn(i));
          } else return n;
        }
        static leftPositionAtomicSoftTabs(e, n, i) {
          if (n.column <= e.getLineIndentColumn(n.lineNumber)) {
            const r = e.getLineMinColumn(n.lineNumber),
              s = e.getLineContent(n.lineNumber),
              o = KIr.atomicPosition(s, n.column - 1, i, 0);
            if (o !== -1 && o + 1 >= r) return new rr(n.lineNumber, o + 1);
          }
          return this.leftPosition(e, n);
        }
        static left(e, n, i) {
          const r = e.stickyTabStops ? Sue.leftPositionAtomicSoftTabs(n, i, e.tabSize) : Sue.leftPosition(n, i);
          return new YIr(r.lineNumber, r.column, 0);
        }
        static moveLeft(e, n, i, r, s) {
          let o, a;
          if (i.hasSelection() && !r) o = i.selection.startLineNumber, a = i.selection.startColumn;else {
            const l = i.position.delta(void 0, -(s - 1)),
              c = n.normalizePosition(Sue.clipPositionColumn(l, n), 0),
              u = Sue.left(e, n, c);
            o = u.lineNumber, a = u.column;
          }
          return i.move(r, o, a, 0);
        }
        static clipPositionColumn(e, n) {
          return new rr(e.lineNumber, Sue.clipRange(e.column, n.getLineMinColumn(e.lineNumber), n.getLineMaxColumn(e.lineNumber)));
        }
        static clipRange(e, n, i) {
          return e < n ? n : e > i ? i : e;
        }
        static rightPosition(e, n, i) {
          return i < e.getLineMaxColumn(n) ? i = i + TMo(e.getLineContent(n), i - 1) : n < e.getLineCount() && (n = n + 1, i = e.getLineMinColumn(n)), new rr(n, i);
        }
        static rightPositionAtomicSoftTabs(e, n, i, r, s) {
          if (i < e.getLineIndentColumn(n)) {
            const o = e.getLineContent(n),
              a = KIr.atomicPosition(o, i - 1, r, 1);
            if (a !== -1) return new rr(n, a + 1);
          }
          return this.rightPosition(e, n, i);
        }
        static right(e, n, i) {
          const r = e.stickyTabStops ? Sue.rightPositionAtomicSoftTabs(n, i.lineNumber, i.column, e.tabSize, e.indentSize) : Sue.rightPosition(n, i.lineNumber, i.column);
          return new YIr(r.lineNumber, r.column, 0);
        }
        static moveRight(e, n, i, r, s) {
          let o, a;
          if (i.hasSelection() && !r) o = i.selection.endLineNumber, a = i.selection.endColumn;else {
            const l = i.position.delta(void 0, s - 1),
              c = n.normalizePosition(Sue.clipPositionColumn(l, n), 1),
              u = Sue.right(e, n, c);
            o = u.lineNumber, a = u.column;
          }
          return i.move(r, o, a, 0);
        }
        static vertical(e, n, i, r, s, o, a, l) {
          const c = KN.visibleColumnFromColumn(n.getLineContent(i), r, e.tabSize) + s,
            u = n.getLineCount(),
            d = i === 1 && r === 1,
            h = i === u && r === n.getLineMaxColumn(i),
            p = o < i ? d : h;
          if (i = o, i < 1 ? (i = 1, a ? r = n.getLineMinColumn(i) : r = Math.min(n.getLineMaxColumn(i), r)) : i > u ? (i = u, a ? r = n.getLineMaxColumn(i) : r = Math.min(n.getLineMaxColumn(i), r)) : r = e.columnFromVisibleColumn(n, i, c), p ? s = 0 : s = c - KN.visibleColumnFromColumn(n.getLineContent(i), r, e.tabSize), l !== void 0) {
            const f = new rr(i, r),
              g = n.normalizePosition(f, l);
            s = s + (r - g.column), i = g.lineNumber, r = g.column;
          }
          return new YIr(i, r, s);
        }
        static down(e, n, i, r, s, o, a) {
          return this.vertical(e, n, i, r, s, i + o, a, 4);
        }
        static moveDown(e, n, i, r, s) {
          let o, a;
          i.hasSelection() && !r ? (o = i.selection.endLineNumber, a = i.selection.endColumn) : (o = i.position.lineNumber, a = i.position.column);
          let l = 0,
            c;
          do if (c = Sue.down(e, n, o + l, a, i.leftoverVisibleColumns, s, !0), n.normalizePosition(new rr(c.lineNumber, c.column), 2).lineNumber > o) break; while (l++ < 10 && o + l < n.getLineCount());
          return i.move(r, c.lineNumber, c.column, c.leftoverVisibleColumns);
        }
        static translateDown(e, n, i) {
          const r = i.selection,
            s = Sue.down(e, n, r.selectionStartLineNumber, r.selectionStartColumn, i.selectionStartLeftoverVisibleColumns, 1, !1),
            o = Sue.down(e, n, r.positionLineNumber, r.positionColumn, i.leftoverVisibleColumns, 1, !1);
          return new fZ(new zt(s.lineNumber, s.column, s.lineNumber, s.column), 0, s.leftoverVisibleColumns, new rr(o.lineNumber, o.column), o.leftoverVisibleColumns);
        }
        static up(e, n, i, r, s, o, a) {
          return this.vertical(e, n, i, r, s, i - o, a, 3);
        }
        static moveUp(e, n, i, r, s) {
          let o, a;
          i.hasSelection() && !r ? (o = i.selection.startLineNumber, a = i.selection.startColumn) : (o = i.position.lineNumber, a = i.position.column);
          const l = Sue.up(e, n, o, a, i.leftoverVisibleColumns, s, !0);
          return i.move(r, l.lineNumber, l.column, l.leftoverVisibleColumns);
        }
        static translateUp(e, n, i) {
          const r = i.selection,
            s = Sue.up(e, n, r.selectionStartLineNumber, r.selectionStartColumn, i.selectionStartLeftoverVisibleColumns, 1, !1),
            o = Sue.up(e, n, r.positionLineNumber, r.positionColumn, i.leftoverVisibleColumns, 1, !1);
          return new fZ(new zt(s.lineNumber, s.column, s.lineNumber, s.column), 0, s.leftoverVisibleColumns, new rr(o.lineNumber, o.column), o.leftoverVisibleColumns);
        }
        static _isBlankLine(e, n) {
          return e.getLineFirstNonWhitespaceColumn(n) === 0;
        }
        static moveToPrevBlankLine(e, n, i, r) {
          let s = i.position.lineNumber;
          for (; s > 1 && this._isBlankLine(n, s);) s--;
          for (; s > 1 && !this._isBlankLine(n, s);) s--;
          return i.move(r, s, n.getLineMinColumn(s), 0);
        }
        static moveToNextBlankLine(e, n, i, r) {
          const s = n.getLineCount();
          let o = i.position.lineNumber;
          for (; o < s && this._isBlankLine(n, o);) o++;
          for (; o < s && !this._isBlankLine(n, o);) o++;
          return i.move(r, o, n.getLineMinColumn(o), 0);
        }
        static moveToBeginningOfLine(e, n, i, r) {
          const s = i.position.lineNumber,
            o = n.getLineMinColumn(s),
            a = n.getLineFirstNonWhitespaceColumn(s) || o;
          let l;
          return i.position.column === a ? l = o : l = a, i.move(r, s, l, 0);
        }
        static moveToEndOfLine(e, n, i, r, s) {
          const o = i.position.lineNumber,
            a = n.getLineMaxColumn(o);
          return i.move(r, o, a, s ? rI.MAX_SAFE_SMALL_INTEGER - a : 0);
        }
        static moveToBeginningOfBuffer(e, n, i, r) {
          return i.move(r, 1, 1, 0);
        }
        static moveToEndOfBuffer(e, n, i, r) {
          const s = n.getLineCount(),
            o = n.getLineMaxColumn(s);
          return i.move(r, s, o, 0);
        }
      };
    }
  }),
  oai,
  uKo = L({
    "cursorDeleteOperations.js"() {
      "use strict";

      E(), Da(), Gvn(), o0e(), Mve(), cKo(), Js(), qc(), oai = class Tgu {
        static deleteRight(e, n, i, r) {
          const s = [];
          let o = e !== 3;
          for (let a = 0, l = r.length; a < l; a++) {
            const c = r[a];
            let u = c;
            if (u.isEmpty()) {
              const d = c.getPosition(),
                h = sO.right(n, i, d);
              u = new zt(h.lineNumber, h.column, d.lineNumber, d.column);
            }
            if (u.isEmpty()) {
              s[a] = null;
              continue;
            }
            u.startLineNumber !== u.endLineNumber && (o = !0), s[a] = new CW(u, "");
          }
          return [o, s];
        }
        static isAutoClosingPairDelete(e, n, i, r, s, o, a) {
          if (n === "never" && i === "never" || e === "never") return !1;
          for (let l = 0, c = o.length; l < c; l++) {
            const u = o[l],
              d = u.getPosition();
            if (!u.isEmpty()) return !1;
            const h = s.getLineContent(d.lineNumber);
            if (d.column < 2 || d.column >= h.length + 1) return !1;
            const p = h.charAt(d.column - 2),
              f = r.get(p);
            if (!f) return !1;
            if (jyt(p)) {
              if (i === "never") return !1;
            } else if (n === "never") return !1;
            const g = h.charAt(d.column - 1);
            let _ = !1;
            for (const b of f) b.open === p && b.close === g && (_ = !0);
            if (!_) return !1;
            if (e === "auto") {
              let b = !1;
              for (let y = 0, S = a.length; y < S; y++) {
                const k = a[y];
                if (d.lineNumber === k.startLineNumber && d.column === k.startColumn) {
                  b = !0;
                  break;
                }
              }
              if (!b) return !1;
            }
          }
          return !0;
        }
        static _runAutoClosingPairDelete(e, n, i) {
          const r = [];
          for (let s = 0, o = i.length; s < o; s++) {
            const a = i[s].getPosition(),
              l = new zt(a.lineNumber, a.column - 1, a.lineNumber, a.column + 1);
            r[s] = new CW(l, "");
          }
          return [!0, r];
        }
        static deleteLeft(e, n, i, r, s) {
          if (this.isAutoClosingPairDelete(n.autoClosingDelete, n.autoClosingBrackets, n.autoClosingQuotes, n.autoClosingPairs.autoClosingPairsOpenByEnd, i, r, s)) return this._runAutoClosingPairDelete(n, i, r);
          const o = [];
          let a = e !== 2;
          for (let l = 0, c = r.length; l < c; l++) {
            const u = Tgu.getDeleteRange(r[l], i, n);
            if (u.isEmpty()) {
              o[l] = null;
              continue;
            }
            u.startLineNumber !== u.endLineNumber && (a = !0), o[l] = new CW(u, "");
          }
          return [a, o];
        }
        static getDeleteRange(e, n, i) {
          if (!e.isEmpty()) return e;
          const r = e.getPosition();
          if (i.useTabStops && r.column > 1) {
            const s = n.getLineContent(r.lineNumber),
              o = vY(s),
              a = o === -1 ? s.length + 1 : o + 1;
            if (r.column <= a) {
              const l = i.visibleColumnFromColumn(n, r),
                c = KN.prevIndentTabStop(l, i.indentSize),
                u = i.columnFromVisibleColumn(n, r.lineNumber, c);
              return new zt(r.lineNumber, u, r.lineNumber, r.column);
            }
          }
          return zt.fromPositions(Tgu.getPositionAfterDeleteLeft(r, n), r);
        }
        static getPositionAfterDeleteLeft(e, n) {
          if (e.column > 1) {
            const i = kXy(e.column - 1, n.getLineContent(e.lineNumber));
            return e.with(void 0, i + 1);
          } else if (e.lineNumber > 1) {
            const i = e.lineNumber - 1;
            return new rr(i, n.getLineMaxColumn(i));
          } else return e;
        }
        static cut(e, n, i) {
          const r = [];
          let s = null;
          i.sort((o, a) => rr.compare(o.getStartPosition(), a.getEndPosition()));
          for (let o = 0, a = i.length; o < a; o++) {
            const l = i[o];
            if (l.isEmpty()) {
              if (e.emptySelectionClipboard) {
                const c = l.getPosition();
                let u, d, h, p;
                c.lineNumber < n.getLineCount() ? (u = c.lineNumber, d = 1, h = c.lineNumber + 1, p = 1) : c.lineNumber > 1 && s?.endLineNumber !== c.lineNumber ? (u = c.lineNumber - 1, d = n.getLineMaxColumn(c.lineNumber - 1), h = c.lineNumber, p = n.getLineMaxColumn(c.lineNumber)) : (u = c.lineNumber, d = 1, h = c.lineNumber, p = n.getLineMaxColumn(c.lineNumber));
                const f = new zt(u, d, h, p);
                s = f, f.isEmpty() ? r[o] = null : r[o] = new CW(f, "");
              } else r[o] = null;
            } else r[o] = new CW(l, "");
          }
          return new gZ(0, r, {
            shouldPushStackElementBefore: !0,
            shouldPushStackElementAfter: !0
          });
        }
      };
    }
  });
function IY(t, e, n, i) {
  typeof t != "number" && (t = t.getTime());
  const r = Math.round((new Date().getTime() - t) / 1e3);
  if (r < -30) return D(45, null, IY(new Date().getTime() + r * 1e3, !1));
  if (!i && r < 30) return D(46, null);
  let s;
  return r < k7t ? (s = r, D(e ? s === 1 ? n ? 47 : 48 : n ? 49 : 50 : s === 1 ? n ? 51 : 52 : n ? 53 : 54, null, s)) : r < w7t ? (s = Math.floor(r / k7t), D(e ? s === 1 ? n ? 55 : 56 : n ? 57 : 58 : s === 1 ? n ? 59 : 60 : n ? 61 : 62, null, s)) : r < $yt ? (s = Math.floor(r / w7t), D(e ? s === 1 ? n ? 63 : 64 : n ? 65 : 66 : s === 1 ? n ? 67 : 68 : n ? 69 : 70, null, s)) : r < dKo ? (s = Math.floor(r / $yt), D(e ? s === 1 ? 71 : 72 : s === 1 ? 73 : 74, null, s)) : r < hKo ? (s = Math.floor(r / dKo), D(e ? s === 1 ? n ? 75 : 76 : n ? 77 : 78 : s === 1 ? n ? 79 : 80 : n ? 81 : 82, null, s)) : r < pKo ? (s = Math.floor(r / hKo), D(e ? s === 1 ? n ? 83 : 84 : n ? 85 : 86 : s === 1 ? n ? 87 : 88 : n ? 89 : 90, null, s)) : (s = Math.floor(r / pKo), D(e ? s === 1 ? n ? 91 : 92 : n ? 93 : 94 : s === 1 ? n ? 95 : 96 : n ? 97 : 98, null, s));
}
function uc1(t, e) {
  const n = Math.abs(t / 1e3);
  return n < 1 ? D(e ? 99 : 100, null, t) : n < k7t ? D(e ? 101 : 102, null, Math.round(t) / 1e3) : n < w7t ? D(e ? 103 : 104, null, Math.round(t / (1e3 * k7t))) : n < $yt ? D(e ? 105 : 106, null, Math.round(t / (1e3 * w7t))) : D(107, null, Math.round(t / (1e3 * $yt)));
}
function bQd(t) {
  return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0") + "T" + String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0") + ":" + String(t.getSeconds()).padStart(2, "0") + "." + (t.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var k7t,
  w7t,
  $yt,
  dKo,
  hKo,
  pKo,
  C7t,
  xY = L({
    "date.js"() {
      "use strict";

      E(), Lt(), Ri(), k7t = 60, w7t = k7t * 60, $yt = w7t * 24, dKo = $yt * 7, hKo = $yt * 30, pKo = $yt * 365, C7t = {
        DateTimeFormat(t, e) {
          try {
            return new Intl.DateTimeFormat(t, e);
          } catch {
            return new Intl.DateTimeFormat(void 0, e);
          }
        },
        Collator(t, e) {
          try {
            return new Intl.Collator(t, e);
          } catch {
            return new Intl.Collator(void 0, e);
          }
        },
        Segmenter(t, e) {
          try {
            return new Intl.Segmenter(t, e);
          } catch {
            return new Intl.Segmenter(void 0, e);
          }
        },
        Locale(t, e) {
          try {
            return new Intl.Locale(t, e);
          } catch {
            return new Intl.Locale(Vet, e);
          }
        }
      };
    }
  }),
  aai,
  lai,
  zvn = L({
    "characterClassifier.js"() {
      "use strict";

      E(), Sz(), aai = class qly {
        constructor(e) {
          const n = VIr(e);
          this._defaultValue = n, this._asciiMap = qly._createAsciiMap(n), this._map = new Map();
        }
        static _createAsciiMap(e) {
          const n = new Uint8Array(256);
          return n.fill(e), n;
        }
        set(e, n) {
          const i = VIr(n);
          e >= 0 && e < 256 ? this._asciiMap[e] = i : this._map.set(e, i);
        }
        get(e) {
          return e >= 0 && e < 256 ? this._asciiMap[e] : this._map.get(e) || this._defaultValue;
        }
        clear() {
          this._asciiMap.fill(this._defaultValue), this._map.clear();
        }
      }, lai = class {
        constructor() {
          this._actual = new aai(0);
        }
        add(t) {
          this._actual.set(t, 1);
        }
        has(t) {
          return this._actual.get(t) === 1;
        }
        clear() {
          return this._actual.clear();
        }
      };
    }
  });
function a0e(t, e) {
  const n = `${t}/${e.join(",")}`;
  let i = mKo.get(n);
  return i || (i = new yQd(t, e), mKo.set(n, i)), i;
}
var yQd,
  mKo,
  cai = L({
    "wordCharacterClassifier.js"() {
      "use strict";

      E(), T0(), xY(), hu(), zvn(), yQd = class extends aai {
        constructor(t, e) {
          super(0), this._segmenter = null, this._cachedLine = null, this._cachedSegments = [], this.intlSegmenterLocales = e, this.intlSegmenterLocales.length > 0 ? this._segmenter = C7t.Segmenter(this.intlSegmenterLocales, {
            granularity: "word"
          }) : this._segmenter = null;
          for (let n = 0, i = t.length; n < i; n++) this.set(t.charCodeAt(n), 2);
          this.set(li.Space, 1), this.set(li.Tab, 1);
        }
        findPrevIntlWordBeforeOrAtOffset(t, e) {
          let n = null;
          for (const i of this._getIntlSegmenterWordsOnLine(t)) {
            if (i.index > e) break;
            n = i;
          }
          return n;
        }
        findNextIntlWordAtOrAfterOffset(t, e) {
          for (const n of this._getIntlSegmenterWordsOnLine(t)) if (!(n.index < e)) return n;
          return null;
        }
        _getIntlSegmenterWordsOnLine(t) {
          return this._segmenter ? this._cachedLine === t ? this._cachedSegments : (this._cachedLine = t, this._cachedSegments = this._filterWordSegments(this._segmenter.segment(t)), this._cachedSegments) : [];
        }
        _filterWordSegments(t) {
          const e = [];
          for (const n of t) this._isWordLike(n) && e.push(n);
          return e;
        }
        _isWordLike(t) {
          return !!t.isWordLike;
        }
      }, mKo = new Mv(10);
    }
  });
function XIr(t) {
  return t.filter(e => !!e);
}