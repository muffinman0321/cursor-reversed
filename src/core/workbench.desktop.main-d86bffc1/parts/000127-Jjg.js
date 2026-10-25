function Jjg(e) {
  return new NZc(e);
}
function eVg(e) {
  return new OZc(e.lineNumber, e.ranges.map(Jjg));
}
function ZCi(e) {
  return e < 0 ? -e : e;
}
var NZc,
  OZc,
  s6e,
  FZc,
  tVg = W({
    "selections.js"() {
      "use strict";

      I(), Qjg(), rXe(), oc(), us(), NZc = class {
        constructor(e) {
          this.left = e.left, this.width = e.width, this.startStyle = null, this.endStyle = null;
        }
      }, OZc = class {
        constructor(e, t) {
          this.lineNumber = e, this.ranges = t;
        }
      }, s6e = class E7 extends r6e {
        constructor(t) {
          super(), this._previousFrameVisibleRangesWithStyle = [], this._context = t;
          const n = this._context.configuration.options;
          this._roundedSelection = n.get(106), this._typicalHalfwidthCharacterWidth = n.get(52).typicalHalfwidthCharacterWidth, this._selections = [], this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          const n = this._context.configuration.options;
          return this._roundedSelection = n.get(106), this._typicalHalfwidthCharacterWidth = n.get(52).typicalHalfwidthCharacterWidth, !0;
        }
        onCursorStateChanged(t) {
          return this._selections = t.selections.slice(0), !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onFlushed(t) {
          return !0;
        }
        onLinesChanged(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onScrollChanged(t) {
          return t.scrollTopChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        _visibleRangesHaveGaps(t) {
          for (let n = 0, i = t.length; n < i; n++) if (t[n].ranges.length > 1) return !0;
          return !1;
        }
        _enrichVisibleRangesWithStyle(t, n, i) {
          const r = this._typicalHalfwidthCharacterWidth / 4;
          let s = null,
            o = null;
          if (i && i.length > 0 && n.length > 0) {
            const a = n[0].lineNumber;
            if (a === t.startLineNumber) for (let l = 0; !s && l < i.length; l++) i[l].lineNumber === a && (s = i[l].ranges[0]);
            const c = n[n.length - 1].lineNumber;
            if (c === t.endLineNumber) for (let l = i.length - 1; !o && l >= 0; l--) i[l].lineNumber === c && (o = i[l].ranges[0]);
            s && !s.startStyle && (s = null), o && !o.startStyle && (o = null);
          }
          for (let a = 0, c = n.length; a < c; a++) {
            const l = n[a].ranges[0],
              u = l.left,
              h = l.left + l.width,
              p = {
                top: 0,
                bottom: 0
              },
              g = {
                top: 0,
                bottom: 0
              };
            if (a > 0) {
              const f = n[a - 1].ranges[0].left,
                v = n[a - 1].ranges[0].left + n[a - 1].ranges[0].width;
              ZCi(u - f) < r ? p.top = 2 : u > f && (p.top = 1), ZCi(h - v) < r ? g.top = 2 : f < h && h < v && (g.top = 1);
            } else s && (p.top = s.startStyle.top, g.top = s.endStyle.top);
            if (a + 1 < c) {
              const f = n[a + 1].ranges[0].left,
                v = n[a + 1].ranges[0].left + n[a + 1].ranges[0].width;
              ZCi(u - f) < r ? p.bottom = 2 : f < u && u < v && (p.bottom = 1), ZCi(h - v) < r ? g.bottom = 2 : h < v && (g.bottom = 1);
            } else o && (p.bottom = o.startStyle.bottom, g.bottom = o.endStyle.bottom);
            l.startStyle = p, l.endStyle = g;
          }
        }
        _getVisibleRangesWithStyle(t, n, i) {
          const s = (n.linesVisibleRangesForRange(t, !0) || []).map(eVg);
          return !this._visibleRangesHaveGaps(s) && this._roundedSelection && this._enrichVisibleRangesWithStyle(n.visibleRange, s, i), s;
        }
        _createSelectionPiece(t, n, i, r, s) {
          return '<div class="cslr ' + i + '" style="top:' + t.toString() + "px;bottom:" + n.toString() + "px;left:" + r.toString() + "px;width:" + s.toString() + 'px;"></div>';
        }
        _actualRenderOneSelection(t, n, i, r) {
          if (r.length === 0) return;
          const s = !!r[0].ranges[0].startStyle,
            o = r[0].lineNumber,
            a = r[r.length - 1].lineNumber;
          for (let c = 0, l = r.length; c < l; c++) {
            const u = r[c],
              h = u.lineNumber,
              p = h - n,
              g = i && h === o ? 1 : 0,
              f = i && h !== o && h === a ? 1 : 0;
            let v = "",
              b = "";
            for (let y = 0, w = u.ranges.length; y < w; y++) {
              const E = u.ranges[y];
              if (s) {
                const A = E.startStyle,
                  M = E.endStyle;
                if (A.top === 1 || A.bottom === 1) {
                  v += this._createSelectionPiece(g, f, E7.SELECTION_CLASS_NAME, E.left - E7.ROUNDED_PIECE_WIDTH, E7.ROUNDED_PIECE_WIDTH);
                  let D = E7.EDITOR_BACKGROUND_CLASS_NAME;
                  A.top === 1 && (D += " " + E7.SELECTION_TOP_RIGHT), A.bottom === 1 && (D += " " + E7.SELECTION_BOTTOM_RIGHT), v += this._createSelectionPiece(g, f, D, E.left - E7.ROUNDED_PIECE_WIDTH, E7.ROUNDED_PIECE_WIDTH);
                }
                if (M.top === 1 || M.bottom === 1) {
                  v += this._createSelectionPiece(g, f, E7.SELECTION_CLASS_NAME, E.left + E.width, E7.ROUNDED_PIECE_WIDTH);
                  let D = E7.EDITOR_BACKGROUND_CLASS_NAME;
                  M.top === 1 && (D += " " + E7.SELECTION_TOP_LEFT), M.bottom === 1 && (D += " " + E7.SELECTION_BOTTOM_LEFT), v += this._createSelectionPiece(g, f, D, E.left + E.width, E7.ROUNDED_PIECE_WIDTH);
                }
              }
              let x = E7.SELECTION_CLASS_NAME;
              if (s) {
                const A = E.startStyle,
                  M = E.endStyle;
                A.top === 0 && (x += " " + E7.SELECTION_TOP_LEFT), A.bottom === 0 && (x += " " + E7.SELECTION_BOTTOM_LEFT), M.top === 0 && (x += " " + E7.SELECTION_TOP_RIGHT), M.bottom === 0 && (x += " " + E7.SELECTION_BOTTOM_RIGHT);
              }
              b += this._createSelectionPiece(g, f, x, E.left, E.width);
            }
            t[p][0] += v, t[p][1] += b;
          }
        }
        prepareRender(t) {
          const n = [],
            i = t.visibleRange.startLineNumber,
            r = t.visibleRange.endLineNumber;
          for (let o = i; o <= r; o++) {
            const a = o - i;
            n[a] = ["", ""];
          }
          const s = [];
          for (let o = 0, a = this._selections.length; o < a; o++) {
            const c = this._selections[o];
            if (c.isEmpty()) {
              s[o] = null;
              continue;
            }
            const l = this._getVisibleRangesWithStyle(c, t, this._previousFrameVisibleRangesWithStyle[o]);
            s[o] = l, this._actualRenderOneSelection(n, i, this._selections.length > 1, l);
          }
          this._previousFrameVisibleRangesWithStyle = s, this._renderResult = n.map(([o, a]) => o + a);
        }
        render(t, n) {
          if (!this._renderResult) return "";
          const i = n - t;
          return i < 0 || i >= this._renderResult.length ? "" : this._renderResult[i];
        }
      }, s6e.SELECTION_CLASS_NAME = "selected-text", s6e.SELECTION_TOP_LEFT = "top-left-radius", s6e.SELECTION_BOTTOM_LEFT = "bottom-left-radius", s6e.SELECTION_TOP_RIGHT = "top-right-radius", s6e.SELECTION_BOTTOM_RIGHT = "bottom-right-radius", s6e.EDITOR_BACKGROUND_CLASS_NAME = "monaco-editor-background", s6e.ROUNDED_PIECE_WIDTH = 10, FZc = s6e, yx((e, t) => {
        const n = e.getColor(XWc);
        n && !n.isTransparent() && t.addRule(`.monaco-editor .view-line span.inline-selected-text { color: ${n}; }`);
      });
    }
  }),
  nVg = W({
    "viewCursors.css"() {}
  }),
  Xls,
  g5t,
  Zls,
  iVg = W({
    "viewCursor.js"() {
      "use strict";

      I(), Jt(), II(), p5t(), Ls(), d1(), ya(), rr(), NY(), Xls = class {
        constructor(e, t, n, i, r, s, o) {
          this.top = e, this.left = t, this.paddingLeft = n, this.width = i, this.height = r, this.textContent = s, this.textContentClassName = o;
        }
      }, g5t = (e => (e[e.Single = 0] = "Single", e[e.MultiPrimary = 1] = "MultiPrimary", e[e.MultiSecondary = 2] = "MultiSecondary", e))(g5t || {}), Zls = class {
        constructor(e, t) {
          this._context = e;
          const n = this._context.configuration.options,
            i = n.get(52);
          this._cursorStyle = n.get(147), this._lineHeight = n.get(68), this._typicalHalfwidthCharacterWidth = i.typicalHalfwidthCharacterWidth, this._lineCursorWidth = Math.min(n.get(31), this._typicalHalfwidthCharacterWidth), this._isVisible = !0, this._domNode = x_(document.createElement("div")), this._domNode.setClassName(`cursor ${s0e}`), this._domNode.setHeight(this._lineHeight), this._domNode.setTop(0), this._domNode.setLeft(0), v2(this._domNode, i), this._domNode.setDisplay("none"), this._position = new Yn(1, 1), this._pluralityClass = "", this.setPlurality(t), this._lastRenderedContent = "", this._renderData = null;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return this._position;
        }
        setPlurality(e) {
          switch (e) {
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
        onConfigurationChanged(e) {
          const t = this._context.configuration.options,
            n = t.get(52);
          return this._cursorStyle = t.get(147), this._lineHeight = t.get(68), this._typicalHalfwidthCharacterWidth = n.typicalHalfwidthCharacterWidth, this._lineCursorWidth = Math.min(t.get(31), this._typicalHalfwidthCharacterWidth), v2(this._domNode, n), !0;
        }
        onCursorPositionChanged(e, t) {
          return t ? this._domNode.domNode.style.transitionProperty = "none" : this._domNode.domNode.style.transitionProperty = "", this._position = e, !0;
        }
        _getGraphemeAwarePosition() {
          const {
              lineNumber: e,
              column: t
            } = this._position,
            n = this._context.viewModel.getLineContent(e),
            [i, r] = h4c(n, t - 1);
          return [new Yn(e, i + 1), n.substring(i, r)];
        }
        _prepareRender(e) {
          let t = "",
            n = "";
          const [i, r] = this._getGraphemeAwarePosition();
          if (this._cursorStyle === x6.Line || this._cursorStyle === x6.LineThin) {
            const h = e.visibleRangeForPosition(i);
            if (!h || h.outsideRenderedLine) return null;
            const p = Ii(this._domNode.domNode);
            let g;
            this._cursorStyle === x6.Line ? (g = BSi(p, this._lineCursorWidth > 0 ? this._lineCursorWidth : 2), g > 2 && (t = r, n = this._getTokenClassName(i))) : g = BSi(p, 1);
            let f = h.left,
              v = 0;
            g >= 2 && f >= 1 && (v = 1, f -= v);
            const b = e.getVerticalOffsetForLineNumber(i.lineNumber) - e.bigNumbersDelta;
            return new Xls(b, f, v, g, this._lineHeight, t, n);
          }
          const s = e.linesVisibleRangesForRange(new _t(i.lineNumber, i.column, i.lineNumber, i.column + r.length), !1);
          if (!s || s.length === 0) return null;
          const o = s[0];
          if (o.outsideRenderedLine || o.ranges.length === 0) return null;
          const a = o.ranges[0],
            c = r === "	" ? this._typicalHalfwidthCharacterWidth : a.width < 1 ? this._typicalHalfwidthCharacterWidth : a.width;
          this._cursorStyle === x6.Block && (t = r, n = this._getTokenClassName(i));
          let l = e.getVerticalOffsetForLineNumber(i.lineNumber) - e.bigNumbersDelta,
            u = this._lineHeight;
          return (this._cursorStyle === x6.Underline || this._cursorStyle === x6.UnderlineThin) && (l += this._lineHeight - 2, u = 2), new Xls(l, a.left, 0, c, u, t, n);
        }
        _getTokenClassName(e) {
          const t = this._context.viewModel.getViewLineData(e.lineNumber),
            n = t.tokens.findTokenIndexAtOffset(e.column - 1);
          return t.tokens.getClassName(n);
        }
        prepareRender(e) {
          this._renderData = this._prepareRender(e);
        }
        render(e) {
          return this._renderData ? (this._lastRenderedContent !== this._renderData.textContent && (this._lastRenderedContent = this._renderData.textContent, this._domNode.domNode.textContent = this._lastRenderedContent), this._domNode.setClassName(`cursor ${this._pluralityClass} ${s0e} ${this._renderData.textContentClassName}`), this._domNode.setDisplay("block"), this._domNode.setTop(this._renderData.top), this._domNode.setLeft(this._renderData.left), this._domNode.setPaddingLeft(this._renderData.paddingLeft), this._domNode.setWidth(this._renderData.width), this._domNode.setLineHeight(this._renderData.height), this._domNode.setHeight(this._renderData.height), {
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
  Qls,
  BZc,
  rVg = W({
    "viewCursors.js"() {
      "use strict";

      I(), nVg(), II(), gn(), OU(), iVg(), d1(), RV(), us(), yC(), Jt(), Qls = class rUa extends YW {
        constructor(t) {
          super(t);
          const n = this._context.configuration.options;
          this._readOnly = n.get(96), this._cursorBlinking = n.get(26), this._cursorStyle = n.get(147), this._cursorSmoothCaretAnimation = n.get(27), this._experimentalEditContextEnabled = n.get(157), this._selectionIsEmpty = !0, this._isComposingInput = !1, this._isVisible = !1, this._primaryCursor = new Zls(this._context, g5t.Single), this._secondaryCursors = [], this._renderData = [], this._domNode = x_(document.createElement("div")), this._domNode.setAttribute("role", "presentation"), this._domNode.setAttribute("aria-hidden", "true"), this._updateDomClassName(), this._domNode.appendChild(this._primaryCursor.getDomNode()), this._startCursorBlinkAnimation = new IE(), this._cursorFlatBlinkInterval = new S3t(), this._blinkingEnabled = !1, this._editorHasFocus = !1, this._updateBlinking();
        }
        dispose() {
          super.dispose(), this._startCursorBlinkAnimation.dispose(), this._cursorFlatBlinkInterval.dispose();
        }
        getDomNode() {
          return this._domNode;
        }
        onCompositionStart(t) {
          return this._isComposingInput = !0, this._updateBlinking(), !0;
        }
        onCompositionEnd(t) {
          return this._isComposingInput = !1, this._updateBlinking(), !0;
        }
        onConfigurationChanged(t) {
          const n = this._context.configuration.options;
          this._readOnly = n.get(96), this._cursorBlinking = n.get(26), this._cursorStyle = n.get(147), this._cursorSmoothCaretAnimation = n.get(27), this._experimentalEditContextEnabled = n.get(157), this._updateBlinking(), this._updateDomClassName(), this._primaryCursor.onConfigurationChanged(t);
          for (let i = 0, r = this._secondaryCursors.length; i < r; i++) this._secondaryCursors[i].onConfigurationChanged(t);
          return !0;
        }
        _onCursorPositionChanged(t, n, i) {
          const r = this._secondaryCursors.length !== n.length || this._cursorSmoothCaretAnimation === "explicit" && i !== 3;
          if (this._primaryCursor.setPlurality(n.length ? g5t.MultiPrimary : g5t.Single), this._primaryCursor.onCursorPositionChanged(t, r), this._updateBlinking(), this._secondaryCursors.length < n.length) {
            const s = n.length - this._secondaryCursors.length;
            for (let o = 0; o < s; o++) {
              const a = new Zls(this._context, g5t.MultiSecondary);
              this._domNode.domNode.insertBefore(a.getDomNode().domNode, this._primaryCursor.getDomNode().domNode.nextSibling), this._secondaryCursors.push(a);
            }
          } else if (this._secondaryCursors.length > n.length) {
            const s = this._secondaryCursors.length - n.length;
            for (let o = 0; o < s; o++) this._domNode.removeChild(this._secondaryCursors[0].getDomNode()), this._secondaryCursors.splice(0, 1);
          }
          for (let s = 0; s < n.length; s++) this._secondaryCursors[s].onCursorPositionChanged(n[s], r);
        }
        onCursorStateChanged(t) {
          const n = [];
          for (let r = 0, s = t.selections.length; r < s; r++) n[r] = t.selections[r].getPosition();
          this._onCursorPositionChanged(n[0], n.slice(1), t.reason);
          const i = t.selections[0].isEmpty();
          return this._selectionIsEmpty !== i && (this._selectionIsEmpty = i, this._updateDomClassName()), !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onFlushed(t) {
          return !0;
        }
        onFocusChanged(t) {
          return this._editorHasFocus = t.isFocused, this._updateBlinking(), !1;
        }
        onLinesChanged(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onScrollChanged(t) {
          return !0;
        }
        onTokensChanged(t) {
          const n = i => {
            for (let r = 0, s = t.ranges.length; r < s; r++) if (t.ranges[r].fromLineNumber <= i.lineNumber && i.lineNumber <= t.ranges[r].toLineNumber) return !0;
            return !1;
          };
          if (n(this._primaryCursor.getPosition())) return !0;
          for (const i of this._secondaryCursors) if (n(i.getPosition())) return !0;
          return !1;
        }
        onZonesChanged(t) {
          return !0;
        }
        _getCursorBlinking() {
          return this._isComposingInput && !this._experimentalEditContextEnabled || !this._editorHasFocus || this._cursorBlinking === 0 ? 0 : this._readOnly ? 5 : this._cursorBlinking;
        }
        _updateBlinking() {
          this._startCursorBlinkAnimation.cancel(), this._cursorFlatBlinkInterval.cancel();
          const t = this._getCursorBlinking(),
            n = t === 0,
            i = t === 5;
          n ? this._hide() : this._show(), this._blinkingEnabled = !1, this._updateDomClassName(), !n && !i && (t === 1 ? this._cursorFlatBlinkInterval.cancelAndSet(() => {
            this._isVisible ? this._hide() : this._show();
          }, rUa.BLINK_INTERVAL, Ii(this._domNode.domNode)) : this._startCursorBlinkAnimation.setIfNotSet(() => {
            this._blinkingEnabled = !0, this._updateDomClassName();
          }, rUa.BLINK_INTERVAL));
        }
        _updateDomClassName() {
          this._domNode.setClassName(this._getClassName());
        }
        _getClassName() {
          let t = "cursors-layer";
          switch (this._selectionIsEmpty || (t += " has-selection"), this._cursorStyle) {
            case x6.Line:
              t += " cursor-line-style";
              break;
            case x6.Block:
              t += " cursor-block-style";
              break;
            case x6.Underline:
              t += " cursor-underline-style";
              break;
            case x6.LineThin:
              t += " cursor-line-thin-style";
              break;
            case x6.BlockOutline:
              t += " cursor-block-outline-style";
              break;
            case x6.UnderlineThin:
              t += " cursor-underline-thin-style";
              break;
            default:
              t += " cursor-line-style";
          }
          if (this._blinkingEnabled) switch (this._getCursorBlinking()) {
            case 1:
              t += " cursor-blink";
              break;
            case 2:
              t += " cursor-smooth";
              break;
            case 3:
              t += " cursor-phase";
              break;
            case 4:
              t += " cursor-expand";
              break;
            case 5:
              t += " cursor-solid";
              break;
            default:
              t += " cursor-solid";
          } else t += " cursor-solid";
          return (this._cursorSmoothCaretAnimation === "on" || this._cursorSmoothCaretAnimation === "explicit") && (t += " cursor-smooth-caret-animation"), t;
        }
        _show() {
          this._primaryCursor.show();
          for (let t = 0, n = this._secondaryCursors.length; t < n; t++) this._secondaryCursors[t].show();
          this._isVisible = !0;
        }
        _hide() {
          this._primaryCursor.hide();
          for (let t = 0, n = this._secondaryCursors.length; t < n; t++) this._secondaryCursors[t].hide();
          this._isVisible = !1;
        }
        prepareRender(t) {
          this._primaryCursor.prepareRender(t);
          for (let n = 0, i = this._secondaryCursors.length; n < i; n++) this._secondaryCursors[n].prepareRender(t);
        }
        render(t) {
          const n = [];
          let i = 0;
          const r = this._primaryCursor.render(t);
          r && (n[i++] = r);
          for (let s = 0, o = this._secondaryCursors.length; s < o; s++) {
            const a = this._secondaryCursors[s].render(t);
            a && (n[i++] = a);
          }
          this._renderData = n;
        }
        getLastRenderData() {
          return this._renderData;
        }
      }, Qls.BLINK_INTERVAL = 500, BZc = Qls, yx((e, t) => {
        const n = [{
          class: ".cursor",
          foreground: SBt,
          background: kwi
        }, {
          class: ".cursor-primary",
          foreground: zos,
          background: jVc
        }, {
          class: ".cursor-secondary",
          foreground: Kos,
          background: VVc
        }];
        for (const i of n) {
          const r = e.getColor(i.foreground);
          if (r) {
            let s = e.getColor(i.background);
            s || (s = r.opposite()), t.addRule(`.monaco-editor .cursors-layer ${i.class} { background-color: ${r}; border-color: ${r}; color: ${s}; }`), ase(e.type) && t.addRule(`.monaco-editor .cursors-layer.has-selection ${i.class} { border-left: 1px solid ${s}; border-right: 1px solid ${s}; }`);
          }
        }
      });
    }
  });
function sVg(e, t) {
  try {
    return e(t);
  } catch (n) {
    Vr(n);
  }
}