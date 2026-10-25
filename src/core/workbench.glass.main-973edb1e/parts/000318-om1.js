function om1(t) {
  return new Moh(t);
}
function am1(t) {
  return new Doh(t.lineNumber, t.ranges.map(om1));
}
function mRr(t) {
  return t < 0 ? -t : t;
}
var Moh,
  Doh,
  Ont,
  Noh,
  lm1 = L({
    "selections.js"() {
      "use strict";

      E(), sm1(), A1t(), Ip(), jl(), Moh = class {
        constructor(t) {
          this.left = t.left, this.width = t.width, this.startStyle = null, this.endStyle = null;
        }
      }, Doh = class {
        constructor(t, e) {
          this.lineNumber = t, this.ranges = e;
        }
      }, Ont = class RK extends Lnt {
        constructor(e) {
          super(), this._previousFrameVisibleRangesWithStyle = [], this._context = e;
          const n = this._context.configuration.options;
          this._roundedSelection = n.get(106), this._typicalHalfwidthCharacterWidth = n.get(52).typicalHalfwidthCharacterWidth, this._selections = [], this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          const n = this._context.configuration.options;
          return this._roundedSelection = n.get(106), this._typicalHalfwidthCharacterWidth = n.get(52).typicalHalfwidthCharacterWidth, !0;
        }
        onCursorStateChanged(e) {
          return this._selections = e.selections.slice(0), !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onFlushed(e) {
          return !0;
        }
        onLinesChanged(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onScrollChanged(e) {
          return e.scrollTopChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        _visibleRangesHaveGaps(e) {
          for (let n = 0, i = e.length; n < i; n++) if (e[n].ranges.length > 1) return !0;
          return !1;
        }
        _enrichVisibleRangesWithStyle(e, n, i) {
          const r = this._typicalHalfwidthCharacterWidth / 4;
          let s = null,
            o = null;
          if (i && i.length > 0 && n.length > 0) {
            const a = n[0].lineNumber;
            if (a === e.startLineNumber) for (let c = 0; !s && c < i.length; c++) i[c].lineNumber === a && (s = i[c].ranges[0]);
            const l = n[n.length - 1].lineNumber;
            if (l === e.endLineNumber) for (let c = i.length - 1; !o && c >= 0; c--) i[c].lineNumber === l && (o = i[c].ranges[0]);
            s && !s.startStyle && (s = null), o && !o.startStyle && (o = null);
          }
          for (let a = 0, l = n.length; a < l; a++) {
            const c = n[a].ranges[0],
              u = c.left,
              d = c.left + c.width,
              h = {
                top: 0,
                bottom: 0
              },
              p = {
                top: 0,
                bottom: 0
              };
            if (a > 0) {
              const f = n[a - 1].ranges[0].left,
                g = n[a - 1].ranges[0].left + n[a - 1].ranges[0].width;
              mRr(u - f) < r ? h.top = 2 : u > f && (h.top = 1), mRr(d - g) < r ? p.top = 2 : f < d && d < g && (p.top = 1);
            } else s && (h.top = s.startStyle.top, p.top = s.endStyle.top);
            if (a + 1 < l) {
              const f = n[a + 1].ranges[0].left,
                g = n[a + 1].ranges[0].left + n[a + 1].ranges[0].width;
              mRr(u - f) < r ? h.bottom = 2 : f < u && u < g && (h.bottom = 1), mRr(d - g) < r ? p.bottom = 2 : d < g && (p.bottom = 1);
            } else o && (h.bottom = o.startStyle.bottom, p.bottom = o.endStyle.bottom);
            c.startStyle = h, c.endStyle = p;
          }
        }
        _getVisibleRangesWithStyle(e, n, i) {
          const s = (n.linesVisibleRangesForRange(e, !0) || []).map(am1);
          return !this._visibleRangesHaveGaps(s) && this._roundedSelection && this._enrichVisibleRangesWithStyle(n.visibleRange, s, i), s;
        }
        _createSelectionPiece(e, n, i, r, s) {
          return '<div class="cslr ' + i + '" style="top:' + e.toString() + "px;bottom:" + n.toString() + "px;left:" + r.toString() + "px;width:" + s.toString() + 'px;"></div>';
        }
        _actualRenderOneSelection(e, n, i, r) {
          if (r.length === 0) return;
          const s = !!r[0].ranges[0].startStyle,
            o = r[0].lineNumber,
            a = r[r.length - 1].lineNumber;
          for (let l = 0, c = r.length; l < c; l++) {
            const u = r[l],
              d = u.lineNumber,
              h = d - n,
              p = i && d === o ? 1 : 0,
              f = i && d !== o && d === a ? 1 : 0;
            let g = "",
              _ = "";
            for (let b = 0, y = u.ranges.length; b < y; b++) {
              const S = u.ranges[b];
              if (s) {
                const w = S.startStyle,
                  T = S.endStyle;
                if (w.top === 1 || w.bottom === 1) {
                  g += this._createSelectionPiece(p, f, RK.SELECTION_CLASS_NAME, S.left - RK.ROUNDED_PIECE_WIDTH, RK.ROUNDED_PIECE_WIDTH);
                  let I = RK.EDITOR_BACKGROUND_CLASS_NAME;
                  w.top === 1 && (I += " " + RK.SELECTION_TOP_RIGHT), w.bottom === 1 && (I += " " + RK.SELECTION_BOTTOM_RIGHT), g += this._createSelectionPiece(p, f, I, S.left - RK.ROUNDED_PIECE_WIDTH, RK.ROUNDED_PIECE_WIDTH);
                }
                if (T.top === 1 || T.bottom === 1) {
                  g += this._createSelectionPiece(p, f, RK.SELECTION_CLASS_NAME, S.left + S.width, RK.ROUNDED_PIECE_WIDTH);
                  let I = RK.EDITOR_BACKGROUND_CLASS_NAME;
                  T.top === 1 && (I += " " + RK.SELECTION_TOP_LEFT), T.bottom === 1 && (I += " " + RK.SELECTION_BOTTOM_LEFT), g += this._createSelectionPiece(p, f, I, S.left + S.width, RK.ROUNDED_PIECE_WIDTH);
                }
              }
              let k = RK.SELECTION_CLASS_NAME;
              if (s) {
                const w = S.startStyle,
                  T = S.endStyle;
                w.top === 0 && (k += " " + RK.SELECTION_TOP_LEFT), w.bottom === 0 && (k += " " + RK.SELECTION_BOTTOM_LEFT), T.top === 0 && (k += " " + RK.SELECTION_TOP_RIGHT), T.bottom === 0 && (k += " " + RK.SELECTION_BOTTOM_RIGHT);
              }
              _ += this._createSelectionPiece(p, f, k, S.left, S.width);
            }
            e[h][0] += g, e[h][1] += _;
          }
        }
        prepareRender(e) {
          const n = [],
            i = e.visibleRange.startLineNumber,
            r = e.visibleRange.endLineNumber;
          for (let o = i; o <= r; o++) {
            const a = o - i;
            n[a] = ["", ""];
          }
          const s = [];
          for (let o = 0, a = this._selections.length; o < a; o++) {
            const l = this._selections[o];
            if (l.isEmpty()) {
              s[o] = null;
              continue;
            }
            const c = this._getVisibleRangesWithStyle(l, e, this._previousFrameVisibleRangesWithStyle[o]);
            s[o] = c, this._actualRenderOneSelection(n, i, this._selections.length > 1, c);
          }
          this._previousFrameVisibleRangesWithStyle = s, this._renderResult = n.map(([o, a]) => o + a);
        }
        render(e, n) {
          if (!this._renderResult) return "";
          const i = n - e;
          return i < 0 || i >= this._renderResult.length ? "" : this._renderResult[i];
        }
      }, Ont.SELECTION_CLASS_NAME = "selected-text", Ont.SELECTION_TOP_LEFT = "top-left-radius", Ont.SELECTION_BOTTOM_LEFT = "bottom-left-radius", Ont.SELECTION_TOP_RIGHT = "top-right-radius", Ont.SELECTION_BOTTOM_RIGHT = "bottom-right-radius", Ont.EDITOR_BACKGROUND_CLASS_NAME = "monaco-editor-background", Ont.ROUNDED_PIECE_WIDTH = 10, Noh = Ont, Yte((t, e) => {
        const n = t.getColor(BZd);
        n && !n.isTransparent() && e.addRule(`.monaco-editor .view-line span.inline-selected-text { color: ${n}; }`);
      });
    }
  }),
  cm1 = L({
    "viewCursors.css"() {}
  }),
  kZo,
  ebn,
  wZo,
  um1 = L({
    "viewCursor.js"() {
      "use strict";

      E(), qn(), uF(), sZo(), Da(), u2(), qc(), Js(), dhe(), kZo = class {
        constructor(t, e, n, i, r, s, o) {
          this.top = t, this.left = e, this.paddingLeft = n, this.width = i, this.height = r, this.textContent = s, this.textContentClassName = o;
        }
      }, ebn = (t => (t[t.Single = 0] = "Single", t[t.MultiPrimary = 1] = "MultiPrimary", t[t.MultiSecondary = 2] = "MultiSecondary", t))(ebn || {}), wZo = class {
        constructor(t, e) {
          this._context = t;
          const n = this._context.configuration.options,
            i = n.get(52);
          this._cursorStyle = n.get(147), this._lineHeight = n.get(68), this._typicalHalfwidthCharacterWidth = i.typicalHalfwidthCharacterWidth, this._lineCursorWidth = Math.min(n.get(31), this._typicalHalfwidthCharacterWidth), this._isVisible = !0, this._domNode = I0(document.createElement("div")), this._domNode.setClassName(`cursor ${c8t}`), this._domNode.setHeight(this._lineHeight), this._domNode.setTop(0), this._domNode.setLeft(0), oB(this._domNode, i), this._domNode.setDisplay("none"), this._position = new rr(1, 1), this._pluralityClass = "", this.setPlurality(e), this._lastRenderedContent = "", this._renderData = null;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return this._position;
        }
        setPlurality(t) {
          switch (t) {
            default:
            case 0:
              this._pluralityClass = "";
              break;
            case 1:
              this._pluralityClass = "cursor-primary";
              break;
            case 2:
              this._pluralityClass = "cursor-secondary";
              break;
          }
        }
        show() {
          this._isVisible || (this._domNode.setVisibility("inherit"), this._isVisible = !0);
        }
        hide() {
          this._isVisible && (this._domNode.setVisibility("hidden"), this._isVisible = !1);
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options,
            n = e.get(52);
          return this._cursorStyle = e.get(147), this._lineHeight = e.get(68), this._typicalHalfwidthCharacterWidth = n.typicalHalfwidthCharacterWidth, this._lineCursorWidth = Math.min(e.get(31), this._typicalHalfwidthCharacterWidth), oB(this._domNode, n), !0;
        }
        onCursorPositionChanged(t, e) {
          return e ? this._domNode.domNode.style.transitionProperty = "none" : this._domNode.domNode.style.transitionProperty = "", this._position = t, !0;
        }
        _getGraphemeAwarePosition() {
          const {
              lineNumber: t,
              column: e
            } = this._position,
            n = this._context.viewModel.getLineContent(t),
            [i, r] = hmd(n, e - 1);
          return [new rr(t, i + 1), n.substring(i, r)];
        }
        _prepareRender(t) {
          let e = "",
            n = "";
          const [i, r] = this._getGraphemeAwarePosition();
          if (this._cursorStyle === ahe.Line || this._cursorStyle === ahe.LineThin) {
            const d = t.visibleRangeForPosition(i);
            if (!d || d.outsideRenderedLine) return null;
            const h = Qr(this._domNode.domNode);
            let p;
            this._cursorStyle === ahe.Line ? (p = PIr(h, this._lineCursorWidth > 0 ? this._lineCursorWidth : 2), p > 2 && (e = r, n = this._getTokenClassName(i))) : p = PIr(h, 1);
            let f = d.left,
              g = 0;
            p >= 2 && f >= 1 && (g = 1, f -= g);
            const _ = t.getVerticalOffsetForLineNumber(i.lineNumber) - t.bigNumbersDelta;
            return new kZo(_, f, g, p, this._lineHeight, e, n);
          }
          const s = t.linesVisibleRangesForRange(new zt(i.lineNumber, i.column, i.lineNumber, i.column + r.length), !1);
          if (!s || s.length === 0) return null;
          const o = s[0];
          if (o.outsideRenderedLine || o.ranges.length === 0) return null;
          const a = o.ranges[0],
            l = r === "	" ? this._typicalHalfwidthCharacterWidth : a.width < 1 ? this._typicalHalfwidthCharacterWidth : a.width;
          this._cursorStyle === ahe.Block && (e = r, n = this._getTokenClassName(i));
          let c = t.getVerticalOffsetForLineNumber(i.lineNumber) - t.bigNumbersDelta,
            u = this._lineHeight;
          return (this._cursorStyle === ahe.Underline || this._cursorStyle === ahe.UnderlineThin) && (c += this._lineHeight - 2, u = 2), new kZo(c, a.left, 0, l, u, e, n);
        }
        _getTokenClassName(t) {
          const e = this._context.viewModel.getViewLineData(t.lineNumber),
            n = e.tokens.findTokenIndexAtOffset(t.column - 1);
          return e.tokens.getClassName(n);
        }
        prepareRender(t) {
          this._renderData = this._prepareRender(t);
        }
        render(t) {
          return this._renderData ? (this._lastRenderedContent !== this._renderData.textContent && (this._lastRenderedContent = this._renderData.textContent, this._domNode.domNode.textContent = this._lastRenderedContent), this._domNode.setClassName(`cursor ${this._pluralityClass} ${c8t} ${this._renderData.textContentClassName}`), this._domNode.setDisplay("block"), this._domNode.setTop(this._renderData.top), this._domNode.setLeft(this._renderData.left), this._domNode.setPaddingLeft(this._renderData.paddingLeft), this._domNode.setWidth(this._renderData.width), this._domNode.setLineHeight(this._renderData.height), this._domNode.setHeight(this._renderData.height), {
            domNode: this._domNode.domNode,
            position: this._position,
            contentLeft: this._renderData.left,
            height: this._renderData.height,
            width: 2
          }) : (this._domNode.setDisplay("none"), null);
        }
      };
    }
  }),
  CZo,
  Loh,
  dm1 = L({
    "viewCursors.js"() {
      "use strict";

      E(), cm1(), uF(), Xn(), Ez(), um1(), u2(), doe(), jl(), SE(), qn(), CZo = class zgu extends SZ {
        constructor(e) {
          super(e);
          const n = this._context.configuration.options;
          this._readOnly = n.get(96), this._cursorBlinking = n.get(26), this._cursorStyle = n.get(147), this._cursorSmoothCaretAnimation = n.get(27), this._experimentalEditContextEnabled = n.get(157), this._selectionIsEmpty = !0, this._isComposingInput = !1, this._isVisible = !1, this._primaryCursor = new wZo(this._context, ebn.Single), this._secondaryCursors = [], this._renderData = [], this._domNode = I0(document.createElement("div")), this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true"), this._updateDomClassName(), this._domNode.appendChild(this._primaryCursor.getDomNode()), this._startCursorBlinkAnimation = new ZE(), this._cursorFlatBlinkInterval = new jvn(), this._blinkingEnabled = !1, this._editorHasFocus = !1, this._updateBlinking();
        }
        dispose() {
          super.dispose(), this._startCursorBlinkAnimation.dispose(), this._cursorFlatBlinkInterval.dispose();
        }
        getDomNode() {
          return this._domNode;
        }
        onCompositionStart(e) {
          return this._isComposingInput = !0, this._updateBlinking(), !0;
        }
        onCompositionEnd(e) {
          return this._isComposingInput = !1, this._updateBlinking(), !0;
        }
        onConfigurationChanged(e) {
          const n = this._context.configuration.options;
          this._readOnly = n.get(96), this._cursorBlinking = n.get(26), this._cursorStyle = n.get(147), this._cursorSmoothCaretAnimation = n.get(27), this._experimentalEditContextEnabled = n.get(157), this._updateBlinking(), this._updateDomClassName(), this._primaryCursor.onConfigurationChanged(e);
          for (let i = 0, r = this._secondaryCursors.length; i < r; i++) this._secondaryCursors[i].onConfigurationChanged(e);
          return !0;
        }
        _onCursorPositionChanged(e, n, i) {
          const r = this._secondaryCursors.length !== n.length || this._cursorSmoothCaretAnimation === "explicit" && i !== 3;
          if (this._primaryCursor.setPlurality(n.length ? ebn.MultiPrimary : ebn.Single), this._primaryCursor.onCursorPositionChanged(e, r), this._updateBlinking(), this._secondaryCursors.length < n.length) {
            const s = n.length - this._secondaryCursors.length;
            for (let o = 0; o < s; o++) {
              const a = new wZo(this._context, ebn.MultiSecondary);
              this._domNode.domNode.insertBefore(a.getDomNode().domNode, this._primaryCursor.getDomNode().domNode.nextSibling), this._secondaryCursors.push(a);
            }
          } else if (this._secondaryCursors.length > n.length) {
            const s = this._secondaryCursors.length - n.length;
            for (let o = 0; o < s; o++) this._domNode.removeChild(this._secondaryCursors[0].getDomNode()), this._secondaryCursors.splice(0, 1);
          }
          for (let s = 0; s < n.length; s++) this._secondaryCursors[s].onCursorPositionChanged(n[s], r);
        }
        onCursorStateChanged(e) {
          const n = [];
          for (let r = 0, s = e.selections.length; r < s; r++) n[r] = e.selections[r].getPosition();
          this._onCursorPositionChanged(n[0], n.slice(1), e.reason);
          const i = e.selections[0].isEmpty();
          return this._selectionIsEmpty !== i && (this._selectionIsEmpty = i, this._updateDomClassName()), !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onFlushed(e) {
          return !0;
        }
        onFocusChanged(e) {
          return this._editorHasFocus = e.isFocused, this._updateBlinking(), !1;
        }
        onLinesChanged(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onScrollChanged(e) {
          return !0;
        }
        onTokensChanged(e) {
          const n = i => {
            for (let r = 0, s = e.ranges.length; r < s; r++) if (e.ranges[r].fromLineNumber <= i.lineNumber && i.lineNumber <= e.ranges[r].toLineNumber) return !0;
            return !1;
          };
          if (n(this._primaryCursor.getPosition())) return !0;
          for (const i of this._secondaryCursors) if (n(i.getPosition())) return !0;
          return !1;
        }
        onZonesChanged(e) {
          return !0;
        }
        _getCursorBlinking() {
          return this._isComposingInput && !this._experimentalEditContextEnabled || !this._editorHasFocus || this._cursorBlinking === 0 ? 0 : this._readOnly ? 5 : this._cursorBlinking;
        }
        _updateBlinking() {
          this._startCursorBlinkAnimation.cancel(), this._cursorFlatBlinkInterval.cancel();
          const e = this._getCursorBlinking(),
            n = e === 0,
            i = e === 5;
          n ? this._hide() : this._show(), this._blinkingEnabled = !1, this._updateDomClassName(), !n && !i && (e === 1 ? this._cursorFlatBlinkInterval.cancelAndSet(() => {
            this._isVisible ? this._hide() : this._show();
          }, zgu.BLINK_INTERVAL, Qr(this._domNode.domNode)) : this._startCursorBlinkAnimation.setIfNotSet(() => {
            this._blinkingEnabled = !0, this._updateDomClassName();
          }, zgu.BLINK_INTERVAL));
        }
        _updateDomClassName() {
          this._domNode.setClassName(this._getClassName());
        }
        _getClassName() {
          let e = "cursors-layer";
          switch (this._selectionIsEmpty || (e += " has-selection"), this._cursorStyle) {
            case ahe.Line:
              e += " cursor-line-style";
              break;
            case ahe.Block:
              e += " cursor-block-style";
              break;
            case ahe.Underline:
              e += " cursor-underline-style";
              break;
            case ahe.LineThin:
              e += " cursor-line-thin-style";
              break;
            case ahe.BlockOutline:
              e += " cursor-block-outline-style";
              break;
            case ahe.UnderlineThin:
              e += " cursor-underline-thin-style";
              break;
            default:
              e += " cursor-line-style";
          }
          if (this._blinkingEnabled) switch (this._getCursorBlinking()) {
            case 1:
              e += " cursor-blink";
              break;
            case 2:
              e += " cursor-smooth";
              break;
            case 3:
              e += " cursor-phase";
              break;
            case 4:
              e += " cursor-expand";
              break;
            case 5:
              e += " cursor-solid";
              break;
            default:
              e += " cursor-solid";
          } else e += " cursor-solid";
          return (this._cursorSmoothCaretAnimation === "on" || this._cursorSmoothCaretAnimation === "explicit") && (e += " cursor-smooth-caret-animation"), e;
        }
        _show() {
          this._primaryCursor.show();
          for (let e = 0, n = this._secondaryCursors.length; e < n; e++) this._secondaryCursors[e].show();
          this._isVisible = !0;
        }
        _hide() {
          this._primaryCursor.hide();
          for (let e = 0, n = this._secondaryCursors.length; e < n; e++) this._secondaryCursors[e].hide();
          this._isVisible = !1;
        }
        prepareRender(e) {
          this._primaryCursor.prepareRender(e);
          for (let n = 0, i = this._secondaryCursors.length; n < i; n++) this._secondaryCursors[n].prepareRender(e);
        }
        render(e) {
          const n = [];
          let i = 0;
          const r = this._primaryCursor.render(e);
          r && (n[i++] = r);
          for (let s = 0, o = this._secondaryCursors.length; s < o; s++) {
            const a = this._secondaryCursors[s].render(e);
            a && (n[i++] = a);
          }
          this._renderData = n;
        }
        getLastRenderData() {
          return this._renderData;
        }
      }, CZo.BLINK_INTERVAL = 500, Loh = CZo, Yte((t, e) => {
        const n = [{
          class: ".cursor",
          foreground: __n,
          background: Qxr
        }, {
          class: ".cursor-primary",
          foreground: CYo,
          background: ith
        }, {
          class: ".cursor-secondary",
          foreground: TYo,
          background: rth
        }];
        for (const i of n) {
          const r = t.getColor(i.foreground);
          if (r) {
            let s = t.getColor(i.background);
            s || (s = r.opposite()), e.addRule(`.monaco-editor .cursors-layer ${i.class} { background-color: ${r}; border-color: ${r}; color: ${s}; }`), JAe(t.type) && e.addRule(`.monaco-editor .cursors-layer.has-selection ${i.class} { border-left: 1px solid ${s}; border-right: 1px solid ${s}; }`);
          }
        }
      });
    }
  });
function hm1(t, e) {
  try {
    return t(e);
  } catch (n) {
    Sr(n);
  }
}