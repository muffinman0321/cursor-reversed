var QCi,
  UZc,
  oVg = W({
    "viewZones.js"() {
      "use strict";

      I(), II(), ii(), OU(), ya(), QCi = () => {
        throw new Error("Invalid change accessor");
      }, UZc = class extends YW {
        constructor(e) {
          super(e);
          const t = this._context.configuration.options,
            n = t.get(151);
          this._lineHeight = t.get(68), this._contentWidth = n.contentWidth, this._contentLeft = n.contentLeft, this.domNode = x_(document.createElement("div")), this.domNode.setClassName("view-zones"), this.domNode.setPosition("absolute"), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.marginDomNode = x_(document.createElement("div")), this.marginDomNode.setClassName("margin-view-zones"), this.marginDomNode.setPosition("absolute"), this.marginDomNode.setAttribute("role", "presentation"), this.marginDomNode.setAttribute("aria-hidden", "true"), this._zones = {};
        }
        dispose() {
          super.dispose(), this._zones = {};
        }
        _recomputeWhitespacesProps() {
          const e = this._context.viewLayout.getWhitespaces(),
            t = new Map();
          for (const i of e) t.set(i.id, i);
          let n = !1;
          return this._context.viewModel.changeWhitespace(i => {
            const r = Object.keys(this._zones);
            for (let s = 0, o = r.length; s < o; s++) {
              const a = r[s],
                c = this._zones[a],
                l = this._computeWhitespaceProps(c.delegate);
              c.isInHiddenArea = l.isInHiddenArea;
              const u = t.get(a);
              u && (u.afterLineNumber !== l.afterViewLineNumber || u.height !== l.heightInPx) && (i.changeOneWhitespace(a, l.afterViewLineNumber, l.heightInPx), this._safeCallOnComputedHeight(c.delegate, l.heightInPx), n = !0);
            }
          }), n;
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options,
            n = t.get(151);
          return this._lineHeight = t.get(68), this._contentWidth = n.contentWidth, this._contentLeft = n.contentLeft, e.hasChanged(68) && this._recomputeWhitespacesProps(), !0;
        }
        onLineMappingChanged(e) {
          return this._recomputeWhitespacesProps();
        }
        onLinesDeleted(e) {
          return !0;
        }
        onScrollChanged(e) {
          return e.scrollTopChanged || e.scrollWidthChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        _getZoneOrdinal(e) {
          return e.ordinal ?? e.afterColumn ?? 1e4;
        }
        _computeWhitespaceProps(e) {
          if (e.afterLineNumber === 0) return {
            isInHiddenArea: !1,
            afterViewLineNumber: 0,
            heightInPx: this._heightInPixels(e),
            minWidthInPx: this._minWidthInPixels(e)
          };
          let t;
          if (typeof e.afterColumn < "u") t = this._context.viewModel.model.validatePosition({
            lineNumber: e.afterLineNumber,
            column: e.afterColumn
          });else {
            const s = this._context.viewModel.model.validatePosition({
              lineNumber: e.afterLineNumber,
              column: 1
            }).lineNumber;
            t = new Yn(s, this._context.viewModel.model.getLineMaxColumn(s));
          }
          let n;
          t.column === this._context.viewModel.model.getLineMaxColumn(t.lineNumber) ? n = this._context.viewModel.model.validatePosition({
            lineNumber: t.lineNumber + 1,
            column: 1
          }) : n = this._context.viewModel.model.validatePosition({
            lineNumber: t.lineNumber,
            column: t.column + 1
          });
          const i = this._context.viewModel.coordinatesConverter.convertModelPositionToViewPosition(t, e.afterColumnAffinity, !0),
            r = e.showInHiddenAreas || this._context.viewModel.coordinatesConverter.modelPositionIsVisible(n);
          return {
            isInHiddenArea: !r,
            showEvenWhenNotInViewport: e.showEvenWhenNotInViewport,
            afterViewLineNumber: i.lineNumber,
            heightInPx: r ? this._heightInPixels(e) : 0,
            minWidthInPx: this._minWidthInPixels(e)
          };
        }
        changeViewZones(e) {
          let t = !1;
          return this._context.viewModel.changeWhitespace(n => {
            const i = {
              addZone: r => (t = !0, this._addZone(n, r)),
              removeZone: r => {
                r && (t = this._removeZone(n, r) || t);
              },
              layoutZone: r => {
                r && (t = this._layoutZone(n, r) || t);
              }
            };
            sVg(e, i), i.addZone = QCi, i.removeZone = QCi, i.layoutZone = QCi;
          }), t;
        }
        _addZone(e, t) {
          const n = this._computeWhitespaceProps(t),
            r = {
              whitespaceId: e.insertWhitespace(n.afterViewLineNumber, this._getZoneOrdinal(t), n.heightInPx, n.minWidthInPx),
              delegate: t,
              isInHiddenArea: n.isInHiddenArea,
              isVisible: !1,
              domNode: x_(t.domNode),
              marginDomNode: t.marginDomNode ? x_(t.marginDomNode) : null,
              showEvenWhenNotInViewport: t.showEvenWhenNotInViewport
            };
          return this._safeCallOnComputedHeight(r.delegate, n.heightInPx), r.domNode.setPosition("absolute"), r.domNode.domNode.style.width = "100%", r.domNode.setDisplay("none"), r.domNode.setAttribute("monaco-view-zone", r.whitespaceId), this.domNode.appendChild(r.domNode), r.marginDomNode && (r.marginDomNode.setPosition("absolute"), r.marginDomNode.domNode.style.width = "100%", r.marginDomNode.setDisplay("none"), r.marginDomNode.setAttribute("monaco-view-zone", r.whitespaceId), this.marginDomNode.appendChild(r.marginDomNode)), this._zones[r.whitespaceId] = r, this.setShouldRender(), r.whitespaceId;
        }
        _removeZone(e, t) {
          if (this._zones.hasOwnProperty(t)) {
            const n = this._zones[t];
            return delete this._zones[t], e.removeWhitespace(n.whitespaceId), n.domNode.removeAttribute("monaco-visible-view-zone"), n.domNode.removeAttribute("monaco-view-zone"), n.domNode.domNode.remove(), n.marginDomNode && (n.marginDomNode.removeAttribute("monaco-visible-view-zone"), n.marginDomNode.removeAttribute("monaco-view-zone"), n.marginDomNode.domNode.remove()), this.setShouldRender(), !0;
          }
          return !1;
        }
        _layoutZone(e, t) {
          if (this._zones.hasOwnProperty(t)) {
            const n = this._zones[t],
              i = this._computeWhitespaceProps(n.delegate);
            return n.isInHiddenArea = i.isInHiddenArea, e.changeOneWhitespace(n.whitespaceId, i.afterViewLineNumber, i.heightInPx), this._safeCallOnComputedHeight(n.delegate, i.heightInPx), this.setShouldRender(), !0;
          }
          return !1;
        }
        shouldSuppressMouseDownOnViewZone(e) {
          return this._zones.hasOwnProperty(e) ? !!this._zones[e].delegate.suppressMouseDown : !1;
        }
        _heightInPixels(e) {
          return typeof e.heightInPx == "number" ? e.heightInPx : typeof e.heightInLines == "number" ? this._lineHeight * e.heightInLines : this._lineHeight;
        }
        _minWidthInPixels(e) {
          return typeof e.minWidthInPx == "number" ? e.minWidthInPx : 0;
        }
        _safeCallOnComputedHeight(e, t) {
          if (typeof e.onComputedHeight == "function") try {
            e.onComputedHeight(t);
          } catch (n) {
            Vr(n);
          }
        }
        _safeCallOnDomNodeTop(e, t) {
          if (typeof e.onDomNodeTop == "function") try {
            e.onDomNodeTop(t);
          } catch (n) {
            Vr(n);
          }
        }
        prepareRender(e) {}
        render(e) {
          const t = e.viewportData.whitespaceViewportData,
            n = {};
          let i = !1;
          for (const s of t) {
            const o = this._zones[s.id];
            o && (o.isInHiddenArea && !o.showEvenWhenNotInViewport || (n[s.id] = s, i = !0));
          }
          const r = Object.keys(this._zones);
          for (let s = 0, o = r.length; s < o; s++) {
            const a = r[s],
              c = this._zones[a];
            if (!c || !n.hasOwnProperty(a) && c.showEvenWhenNotInViewport) continue;
            let l = 0,
              u = 0,
              h = "none";
            n.hasOwnProperty(a) ? (l = n[a].verticalOffset - e.bigNumbersDelta, u = n[a].height, h = "block", c.isVisible || (c.domNode.setAttribute("monaco-visible-view-zone", "true"), c.isVisible = !0), this._safeCallOnDomNodeTop(c.delegate, e.getScrolledTopFromAbsoluteTop(n[a].verticalOffset))) : (c.isVisible && (c.domNode.removeAttribute("monaco-visible-view-zone"), c.isVisible = !1), this._safeCallOnDomNodeTop(c.delegate, e.getScrolledTopFromAbsoluteTop(-1e6))), c.domNode.setTop(l), c.domNode.setHeight(u), c.domNode.setDisplay(h), c.marginDomNode && (c.marginDomNode.setTop(l), c.marginDomNode.setHeight(u), c.marginDomNode.setDisplay(h));
          }
          i && (this.domNode.setWidth(Math.max(e.scrollWidth, this._contentWidth)), this.marginDomNode.setWidth(this._contentLeft));
        }
      };
    }
  }),
  aVg = W({
    "whitespace.css"() {}
  }),
  $Zc,
  Jls,
  cVg = W({
    "whitespace.js"() {
      "use strict";

      I(), aVg(), rXe(), Ls(), jy(), Nft(), ya(), RV(), $Zc = class extends r6e {
        constructor(e) {
          super(), this._context = e, this._options = new Jls(this._context.configuration), this._selection = [], this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          const t = new Jls(this._context.configuration);
          return this._options.equals(t) ? e.hasChanged(151) : (this._options = t, !0);
        }
        onCursorStateChanged(e) {
          return this._selection = e.selections, this._options.renderWhitespace === "selection";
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
        prepareRender(e) {
          if (this._options.renderWhitespace === "none") {
            this._renderResult = null;
            return;
          }
          const t = e.visibleRange.startLineNumber,
            i = e.visibleRange.endLineNumber - t + 1,
            r = new Array(i);
          for (let o = 0; o < i; o++) r[o] = !0;
          const s = this._context.viewModel.getMinimapLinesRenderingData(e.viewportData.startLineNumber, e.viewportData.endLineNumber, r);
          this._renderResult = [];
          for (let o = e.viewportData.startLineNumber; o <= e.viewportData.endLineNumber; o++) {
            const a = o - e.viewportData.startLineNumber,
              c = s.data[a];
            let l = null;
            if (this._options.renderWhitespace === "selection") {
              const u = this._selection;
              for (const h of u) {
                if (h.endLineNumber < o || h.startLineNumber > o) continue;
                const p = h.startLineNumber === o ? h.startColumn : c.minColumn,
                  g = h.endLineNumber === o ? h.endColumn : c.maxColumn;
                p < g && (l || (l = []), l.push(new ols(p - 1, g - 1)));
              }
            }
            this._renderResult[a] = this._applyRenderWhitespace(e, o, l, c);
          }
        }
        _applyRenderWhitespace(e, t, n, i) {
          if (this._options.renderWhitespace === "selection" && !n || this._options.renderWhitespace === "trailing" && i.continuesWithWrappedLine) return "";
          const r = this._context.theme.getColor(iyn),
            s = this._options.renderWithSVG,
            o = i.content,
            a = this._options.stopRenderingLineAfter === -1 ? o.length : Math.min(this._options.stopRenderingLineAfter, o.length),
            c = i.continuesWithWrappedLine,
            l = i.minColumn - 1,
            u = this._options.renderWhitespace === "boundary",
            h = this._options.renderWhitespace === "trailing",
            p = this._options.lineHeight,
            g = this._options.middotWidth,
            f = this._options.wsmiddotWidth,
            v = this._options.spaceWidth,
            b = Math.abs(f - v),
            y = Math.abs(g - v),
            w = b < y ? 11825 : 183,
            E = this._options.canUseHalfwidthRightwardsArrow;
          let x = "",
            A = !1,
            M = c$(o),
            D;
          M === -1 ? (A = !0, M = a, D = a) : D = eue(o);
          let L = 0,
            O = n && n[L],
            F = 0;
          for (let H = l; H < a; H++) {
            const B = o.charCodeAt(H);
            if (O && H >= O.endOffset && (L++, O = n && n[L]), B !== Cn.Tab && B !== Cn.Space || h && !A && H <= D) continue;
            if (u && H >= M && H <= D && B === Cn.Space) {
              const j = H - 1 >= 0 ? o.charCodeAt(H - 1) : Cn.Null,
                q = H + 1 < a ? o.charCodeAt(H + 1) : Cn.Null;
              if (j !== Cn.Space && q !== Cn.Space) continue;
            }
            if (u && c && H === a - 1) {
              const j = H - 1 >= 0 ? o.charCodeAt(H - 1) : Cn.Null;
              if (B === Cn.Space && j !== Cn.Space && j !== Cn.Tab) continue;
            }
            if (n && (!O || O.startOffset > H || O.endOffset <= H)) continue;
            const G = e.visibleRangeForPosition(new Yn(t, H + 1));
            G && (s ? (F = Math.max(F, G.left), B === Cn.Tab ? x += this._renderArrow(p, v, G.left) : x += `<circle cx="${(G.left + v / 2).toFixed(2)}" cy="${(p / 2).toFixed(2)}" r="${(v / 7).toFixed(2)}" />`) : B === Cn.Tab ? x += `<div class="mwh" style="left:${G.left}px;height:${p}px;">${E ? "\uFFEB" : "\u2192"}</div>` : x += `<div class="mwh" style="left:${G.left}px;height:${p}px;">${String.fromCharCode(w)}</div>`);
          }
          return s ? (F = Math.round(F + v), `<svg style="bottom:0;position:absolute;width:${F}px;height:${p}px" viewBox="0 0 ${F} ${p}" xmlns="http://www.w3.org/2000/svg" fill="${r}">` + x + "</svg>") : x;
        }
        _renderArrow(e, t, n) {
          const i = t / 7,
            r = t,
            s = e / 2,
            o = n,
            a = {
              x: 0,
              y: i / 2
            },
            c = {
              x: 100 / 125 * r,
              y: a.y
            },
            l = {
              x: c.x - .2 * c.x,
              y: c.y + .2 * c.x
            },
            u = {
              x: l.x + .1 * c.x,
              y: l.y + .1 * c.x
            },
            h = {
              x: u.x + .35 * c.x,
              y: u.y - .35 * c.x
            },
            p = {
              x: h.x,
              y: -h.y
            },
            g = {
              x: u.x,
              y: -u.y
            },
            f = {
              x: l.x,
              y: -l.y
            },
            v = {
              x: c.x,
              y: -c.y
            },
            b = {
              x: a.x,
              y: -a.y
            };
          return `<path d="M ${[a, c, l, u, h, p, g, f, v, b].map(E => `${(o + E.x).toFixed(2)} ${(s + E.y).toFixed(2)}`).join(" L ")}" />`;
        }
        render(e, t) {
          if (!this._renderResult) return "";
          const n = t - e;
          return n < 0 || n >= this._renderResult.length ? "" : this._renderResult[n];
        }
      }, Jls = class {
        constructor(e) {
          const t = e.options,
            n = t.get(52),
            i = t.get(40);
          i === "off" ? (this.renderWhitespace = "none", this.renderWithSVG = !1) : i === "svg" ? (this.renderWhitespace = t.get(104), this.renderWithSVG = !0) : (this.renderWhitespace = t.get(104), this.renderWithSVG = !1), this.spaceWidth = n.spaceWidth, this.middotWidth = n.middotWidth, this.wsmiddotWidth = n.wsmiddotWidth, this.canUseHalfwidthRightwardsArrow = n.canUseHalfwidthRightwardsArrow, this.lineHeight = t.get(68), this.stopRenderingLineAfter = t.get(122);
        }
        equals(e) {
          return this.renderWhitespace === e.renderWhitespace && this.renderWithSVG === e.renderWithSVG && this.spaceWidth === e.spaceWidth && this.middotWidth === e.middotWidth && this.wsmiddotWidth === e.wsmiddotWidth && this.canUseHalfwidthRightwardsArrow === e.canUseHalfwidthRightwardsArrow && this.lineHeight === e.lineHeight && this.stopRenderingLineAfter === e.stopRenderingLineAfter;
        }
      };
    }
  }),
  HZc,
  lVg = W({
    "viewLinesViewportData.js"() {
      "use strict";

      I(), rr(), HZc = class {
        constructor(e, t, n, i) {
          this.selections = e, this.startLineNumber = t.startLineNumber | 0, this.endLineNumber = t.endLineNumber | 0, this.relativeVerticalOffset = t.relativeVerticalOffset, this.bigNumbersDelta = t.bigNumbersDelta | 0, this.lineHeight = t.lineHeight | 0, this.whitespaceViewportData = n, this._model = i, this.visibleRange = new _t(t.startLineNumber, this._model.getLineMinColumn(t.startLineNumber), t.endLineNumber, this._model.getLineMaxColumn(t.endLineNumber));
        }
        getViewLineRenderingData(e) {
          return this._model.getViewportViewLineRenderingData(this.visibleRange, e);
        }
        getDecorationsInViewport() {
          return this._model.getDecorationsInViewport(this.visibleRange);
        }
      };
    }
  }),
  WZc,
  uVg = W({
    "editorTheme.js"() {
      "use strict";

      I(), WZc = class {
        get type() {
          return this._theme.type;
        }
        get value() {
          return this._theme;
        }
        constructor(e) {
          this._theme = e;
        }
        update(e) {
          this._theme = e;
        }
        getColor(e) {
          return this._theme.getColor(e);
        }
      };
    }
  }),
  GZc,
  dVg = W({
    "viewContext.js"() {
      "use strict";

      I(), uVg(), GZc = class {
        constructor(e, t, n) {
          this.configuration = e, this.theme = new WZc(t), this.viewModel = n, this.viewLayout = n.viewLayout;
        }
        addEventHandler(e) {
          this.viewModel.addViewEventHandler(e);
        }
        removeEventHandler(e) {
          this.viewModel.removeViewEventHandler(e);
        }
      };
    }
  });
function Hft(e) {
  if (!e) throw new Error(`Value "${e}" cannot be null`);
  return e;
}
function jZc(e, t, n) {
  let i = new t.ResizeObserver(r => {
    const s = r.find(c => c.target === e);
    if (!s) return;
    if (!("devicePixelContentBoxSize" in s)) {
      i?.disconnect(), i = void 0;
      return;
    }
    const o = s.devicePixelContentBoxSize[0].inlineSize,
      a = s.devicePixelContentBoxSize[0].blockSize;
    o > 0 && a > 0 && n(o, a);
  });
  try {
    i.observe(e, {
      box: ["device-pixel-content-box"]
    });
  } catch {
    throw i.disconnect(), i = void 0, new ld("Could not observe device pixel dimensions");
  }
  return en(() => i?.disconnect());
}
var sXe,
  o6e = W({
    "gpuUtils.js"() {
      "use strict";

      I(), ii(), we(), sXe = new Float32Array([1, 0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 0]);
    }
  }),
  VZc,
  f5t,
  eus = W({
    "glyphRasterizer.js"() {
      "use strict";

      I(), dw(), we(), qn(), HCe(), x9e(), o6e(), VZc = 0, f5t = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.fontSize = e, this.fontFamily = t, this.devicePixelRatio = n, this._decorationStyleCache = i, this.id = VZc++, this._workGlyph = {
            source: null,
            boundingBox: {
              left: 0,
              bottom: 0,
              right: 0,
              top: 0
            },
            originOffset: {
              x: 0,
              y: 0
            },
            fontBoundingBoxAscent: 0,
            fontBoundingBoxDescent: 0
          }, this._workGlyphConfig = {
            chars: void 0,
            tokenMetadata: 0,
            decorationStyleSetId: 0
          }, this._antiAliasing = Di ? "greyscale" : "subpixel";
          const r = Math.ceil(this.fontSize * n);
          this._canvas = new OffscreenCanvas(r * 3, r * 3), this._ctx = Hft(this._canvas.getContext("2d", {
            willReadFrequently: !0,
            alpha: this._antiAliasing === "greyscale"
          })), this._ctx.textBaseline = "top", this._ctx.fillStyle = "#FFFFFF", this._ctx.font = `${r}px ${this.fontFamily}`, this._textMetrics = this._ctx.measureText("A");
        }
        get cacheKey() {
          return `${this.fontFamily}_${this.fontSize}px`;
        }
        rasterizeGlyph(e, t, n, i) {
          return e === "" ? {
            source: this._canvas,
            boundingBox: {
              top: 0,
              left: 0,
              bottom: -1,
              right: -1
            },
            originOffset: {
              x: 0,
              y: 0
            },
            fontBoundingBoxAscent: 0,
            fontBoundingBoxDescent: 0
          } : this._workGlyphConfig.chars === e && this._workGlyphConfig.tokenMetadata === t && this._workGlyphConfig.decorationStyleSetId === n ? this._workGlyph : (this._workGlyphConfig.chars = e, this._workGlyphConfig.tokenMetadata = t, this._workGlyphConfig.decorationStyleSetId = n, this._rasterizeGlyph(e, t, n, i));
        }
        _rasterizeGlyph(e, t, n, i) {
          const r = Math.ceil(this.fontSize * this.devicePixelRatio),
            s = r * 3;
          this._canvas.width !== s && (this._canvas.width = s, this._canvas.height = s), this._ctx.save();
          const o = (t & 15) / 10,
            a = m2.getBackground(t),
            c = i[a],
            l = this._decorationStyleCache.getStyleSet(n);
          this._antiAliasing === "subpixel" ? (this._ctx.fillStyle = c, this._ctx.fillRect(0, 0, this._canvas.width, this._canvas.height)) : this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height);
          const u = new Jfe(200),
            h = m2.getFontStyle(t);
          h & 1 && u.appendString("italic "), l?.bold !== void 0 ? l.bold && u.appendString("bold ") : h & 2 && u.appendString("bold "), u.appendString(`${r}px ${this.fontFamily}`), this._ctx.font = u.build();
          const p = r,
            g = r;
          l?.color !== void 0 ? this._ctx.fillStyle = `#${l.color.toString(16).padStart(8, "0")}` : this._ctx.fillStyle = i[m2.getForeground(t)], this._ctx.textBaseline = "top", l?.opacity !== void 0 && (this._ctx.globalAlpha = l.opacity), this._ctx.fillText(e, p + o, g), this._ctx.restore();
          const f = this._ctx.getImageData(0, 0, this._canvas.width, this._canvas.height);
          if (this._antiAliasing === "subpixel") {
            const v = parseInt(c.substring(1, 3), 16),
              b = parseInt(c.substring(3, 5), 16),
              y = parseInt(c.substring(5, 7), 16);
            this._clearColor(f, v, b, y), this._ctx.putImageData(f, 0, 0);
          }
          return this._findGlyphBoundingBox(f, this._workGlyph.boundingBox), this._workGlyph.source = this._canvas, this._workGlyph.originOffset.x = this._workGlyph.boundingBox.left - p, this._workGlyph.originOffset.y = this._workGlyph.boundingBox.top - g, this._workGlyph.fontBoundingBoxAscent = this._textMetrics.fontBoundingBoxAscent, this._workGlyph.fontBoundingBoxDescent = this._textMetrics.fontBoundingBoxDescent, this._workGlyph;
        }
        _clearColor(e, t, n, i) {
          for (let r = 0; r < e.data.length; r += 4) e.data[r] === t && e.data[r + 1] === n && e.data[r + 2] === i && (e.data[r + 3] = 0);
        }
        _findGlyphBoundingBox(e, t) {
          const n = this._canvas.height,
            i = this._canvas.width;
          let r = !1;
          for (let s = 0; s < n; s++) {
            for (let o = 0; o < i; o++) {
              const a = s * i * 4 + o * 4 + 3;
              if (e.data[a] !== 0) {
                t.top = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
          t.left = 0, r = !1;
          for (let s = 0; s < i; s++) {
            for (let o = 0; o < n; o++) {
              const a = o * i * 4 + s * 4 + 3;
              if (e.data[a] !== 0) {
                t.left = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
          t.right = i, r = !1;
          for (let s = i - 1; s >= t.left; s--) {
            for (let o = 0; o < n; o++) {
              const a = o * i * 4 + s * 4 + 3;
              if (e.data[a] !== 0) {
                t.right = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
          t.bottom = t.top, r = !1;
          for (let s = n - 1; s >= 0; s--) {
            for (let o = 0; o < i; o++) {
              const a = s * i * 4 + o * 4 + 3;
              if (e.data[a] !== 0) {
                t.bottom = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
        }
        getTextMetrics(e) {
          return this._ctx.measureText(e);
        }
      }, re([Po], f5t.prototype, "cacheKey", null);
    }
  }),
  tus,
  qZc,
  zZc,
  KZc,
  hVg = W({
    "taskQueue.js"() {
      "use strict";

      I(), Jt(), we(), tus = class extends Ee {
        constructor() {
          super(), this._tasks = [], this._i = 0, this._register(en(() => this.clear()));
        }
        enqueue(e) {
          this._tasks.push(e), this._start();
        }
        flush() {
          for (; this._i < this._tasks.length;) this._tasks[this._i]() || this._i++;
          this.clear();
        }
        clear() {
          this._idleCallback && (this._cancelCallback(this._idleCallback), this._idleCallback = void 0), this._i = 0, this._tasks.length = 0;
        }
        _start() {
          this._idleCallback || (this._idleCallback = this._requestCallback(this._process.bind(this)));
        }
        _process(e) {
          this._idleCallback = void 0;
          let t = 0,
            n = 0,
            i = e.timeRemaining(),
            r = 0;
          for (; this._i < this._tasks.length;) {
            if (t = Date.now(), this._tasks[this._i]() || this._i++, t = Math.max(1, Date.now() - t), n = Math.max(t, n), r = e.timeRemaining(), n * 1.5 > r) {
              i - t < -20 && console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(i - t))}ms`), this._start();
              return;
            }
            i = r;
          }
          this.clear();
        }
      }, qZc = class extends tus {
        constructor(e) {
          super();
        }
        _requestCallback(e) {
          return ua().setTimeout(() => e(this._createDeadline(16)));
        }
        _cancelCallback(e) {
          ua().clearTimeout(e);
        }
        _createDeadline(e) {
          const t = Date.now() + e;
          return {
            timeRemaining: () => Math.max(0, t - Date.now())
          };
        }
      }, zZc = class extends tus {
        constructor(e) {
          super(), e?.timeout !== void 0 && (this._requestIdleCallbackOptions = {
            timeout: e.timeout
          });
        }
        _requestCallback(e) {
          return ua().requestIdleCallback(e, this._requestIdleCallbackOptions);
        }
        _cancelCallback(e) {
          ua().cancelIdleCallback(e);
        }
      }, KZc = "requestIdleCallback" in ua() ? zZc : qZc;
    }
  }),
  YZc,
  pVg = W({
    "textureAtlasShelfAllocator.js"() {
      "use strict";

      I(), ii(), o6e(), YZc = class {
        constructor(e, t) {
          this._canvas = e, this._textureIndex = t, this._currentRow = {
            x: 0,
            y: 0,
            h: 0
          }, this._allocatedGlyphs = new Set(), this._nextIndex = 0, this._ctx = Hft(this._canvas.getContext("2d", {
            willReadFrequently: !0
          }));
        }
        allocate(e) {
          const t = e.boundingBox.right - e.boundingBox.left + 1,
            n = e.boundingBox.bottom - e.boundingBox.top + 1;
          if (t > this._canvas.width || n > this._canvas.height) throw new ld("Glyph is too large for the atlas page");
          if (e.boundingBox.right - e.boundingBox.left + 1 > this._canvas.width - this._currentRow.x && (this._currentRow.x = 0, this._currentRow.y += this._currentRow.h, this._currentRow.h = 1), this._currentRow.y + e.boundingBox.bottom - e.boundingBox.top + 1 > this._canvas.height) return;
          this._ctx.drawImage(e.source, e.boundingBox.left, e.boundingBox.top, t, n, this._currentRow.x, this._currentRow.y, t, n);
          const i = {
            pageIndex: this._textureIndex,
            glyphIndex: this._nextIndex++,
            x: this._currentRow.x,
            y: this._currentRow.y,
            w: t,
            h: n,
            originOffsetX: e.originOffset.x,
            originOffsetY: e.originOffset.y,
            fontBoundingBoxAscent: e.fontBoundingBoxAscent,
            fontBoundingBoxDescent: e.fontBoundingBoxDescent
          };
          return this._currentRow.x += t, this._currentRow.h = Math.max(this._currentRow.h, n), this._allocatedGlyphs.add(i), i;
        }
        getUsagePreview() {
          const e = this._canvas.width,
            t = this._canvas.height,
            n = new OffscreenCanvas(e, t),
            i = Hft(n.getContext("2d"));
          i.fillStyle = "#808080", i.fillRect(0, 0, e, t);
          const r = new Map(),
            s = new Map();
          for (const o of this._allocatedGlyphs) r.set(o.y, Math.max(r.get(o.y) ?? 0, o.h)), s.set(o.y, Math.max(s.get(o.y) ?? 0, o.x + o.w));
          for (const o of this._allocatedGlyphs) i.fillStyle = "#4040FF", i.fillRect(o.x, o.y, o.w, o.h), i.fillStyle = "#FF0000", i.fillRect(o.x, o.y + o.h, o.w, r.get(o.y) - o.h);
          for (const [o, a] of s.entries()) o !== this._currentRow.y && (i.fillStyle = "#FF0000", i.fillRect(a, o, e - a, r.get(o)));
          return n.convertToBlob();
        }
        getStats() {
          const e = this._canvas.width,
            t = this._canvas.height;
          let n = 0,
            i = 0;
          const r = e * t,
            s = new Map(),
            o = new Map();
          for (const a of this._allocatedGlyphs) s.set(a.y, Math.max(s.get(a.y) ?? 0, a.h)), o.set(a.y, Math.max(o.get(a.y) ?? 0, a.x + a.w));
          for (const a of this._allocatedGlyphs) n += a.w * a.h, i += a.w * (s.get(a.y) - a.h);
          for (const [a, c] of o.entries()) a !== this._currentRow.y && (i += (e - c) * s.get(a));
          return [`page${this._textureIndex}:`, `     Total: ${r} (${e}x${t})`, `      Used: ${n} (${(n / r * 100).toPrecision(2)}%)`, `    Wasted: ${i} (${(i / r * 100).toPrecision(2)}%)`, `Efficiency: ${(n / (n + i) * 100).toPrecision(2)}%`].join(`
`);
        }
      };
    }
  });
function XZc(e, t, n) {
  let i = e.get(t);
  i || (i = [], e.set(t, i)), i.push(n);
}