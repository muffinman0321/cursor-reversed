var fRr,
  Ooh,
  pm1 = L({
    "viewZones.js"() {
      "use strict";

      E(), uF(), bi(), Ez(), qc(), fRr = () => {
        throw new Error("Invalid change accessor");
      }, Ooh = class extends SZ {
        constructor(t) {
          super(t);
          const e = this._context.configuration.options,
            n = e.get(151);
          this._lineHeight = e.get(68), this._contentWidth = n.contentWidth, this._contentLeft = n.contentLeft, this.domNode = I0(document.createElement("div")), this.domNode.setClassName("view-zones"), this.domNode.setPosition("absolute"), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.marginDomNode = I0(document.createElement("div")), this.marginDomNode.setClassName("margin-view-zones"), this.marginDomNode.setPosition("absolute"), this.marginDomNode.setAttribute("role", "presentation"), this.marginDomNode.setAttribute("aria-hidden", "true"), this._zones = {};
        }
        dispose() {
          super.dispose(), this._zones = {};
        }
        _recomputeWhitespacesProps() {
          const t = this._context.viewLayout.getWhitespaces(),
            e = new Map();
          for (const i of t) e.set(i.id, i);
          let n = !1;
          return this._context.viewModel.changeWhitespace(i => {
            const r = Object.keys(this._zones);
            for (let s = 0, o = r.length; s < o; s++) {
              const a = r[s],
                l = this._zones[a],
                c = this._computeWhitespaceProps(l.delegate);
              l.isInHiddenArea = c.isInHiddenArea;
              const u = e.get(a);
              u && (u.afterLineNumber !== c.afterViewLineNumber || u.height !== c.heightInPx) && (i.changeOneWhitespace(a, c.afterViewLineNumber, c.heightInPx), this._safeCallOnComputedHeight(l.delegate, c.heightInPx), n = !0);
            }
          }), n;
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options,
            n = e.get(151);
          return this._lineHeight = e.get(68), this._contentWidth = n.contentWidth, this._contentLeft = n.contentLeft, t.hasChanged(68) && this._recomputeWhitespacesProps(), !0;
        }
        onLineMappingChanged(t) {
          return this._recomputeWhitespacesProps();
        }
        onLinesDeleted(t) {
          return !0;
        }
        onScrollChanged(t) {
          return t.scrollTopChanged || t.scrollWidthChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        _getZoneOrdinal(t) {
          return t.ordinal ?? t.afterColumn ?? 1e4;
        }
        _computeWhitespaceProps(t) {
          if (t.afterLineNumber === 0) return {
            isInHiddenArea: !1,
            afterViewLineNumber: 0,
            heightInPx: this._heightInPixels(t),
            minWidthInPx: this._minWidthInPixels(t)
          };
          let e;
          if (typeof t.afterColumn < "u") e = this._context.viewModel.model.validatePosition({
            lineNumber: t.afterLineNumber,
            column: t.afterColumn
          });else {
            const s = this._context.viewModel.model.validatePosition({
              lineNumber: t.afterLineNumber,
              column: 1
            }).lineNumber;
            e = new rr(s, this._context.viewModel.model.getLineMaxColumn(s));
          }
          let n;
          e.column === this._context.viewModel.model.getLineMaxColumn(e.lineNumber) ? n = this._context.viewModel.model.validatePosition({
            lineNumber: e.lineNumber + 1,
            column: 1
          }) : n = this._context.viewModel.model.validatePosition({
            lineNumber: e.lineNumber,
            column: e.column + 1
          });
          const i = this._context.viewModel.coordinatesConverter.convertModelPositionToViewPosition(e, t.afterColumnAffinity, !0),
            r = t.showInHiddenAreas || this._context.viewModel.coordinatesConverter.modelPositionIsVisible(n);
          return {
            isInHiddenArea: !r,
            showEvenWhenNotInViewport: t.showEvenWhenNotInViewport,
            afterViewLineNumber: i.lineNumber,
            heightInPx: r ? this._heightInPixels(t) : 0,
            minWidthInPx: this._minWidthInPixels(t)
          };
        }
        changeViewZones(t) {
          let e = !1;
          return this._context.viewModel.changeWhitespace(n => {
            const i = {
              addZone: r => (e = !0, this._addZone(n, r)),
              removeZone: r => {
                r && (e = this._removeZone(n, r) || e);
              },
              layoutZone: r => {
                r && (e = this._layoutZone(n, r) || e);
              }
            };
            hm1(t, i), i.addZone = fRr, i.removeZone = fRr, i.layoutZone = fRr;
          }), e;
        }
        _addZone(t, e) {
          const n = this._computeWhitespaceProps(e),
            r = {
              whitespaceId: t.insertWhitespace(n.afterViewLineNumber, this._getZoneOrdinal(e), n.heightInPx, n.minWidthInPx),
              delegate: e,
              isInHiddenArea: n.isInHiddenArea,
              isVisible: !1,
              domNode: I0(e.domNode),
              marginDomNode: e.marginDomNode ? I0(e.marginDomNode) : null,
              showEvenWhenNotInViewport: e.showEvenWhenNotInViewport
            };
          return this._safeCallOnComputedHeight(r.delegate, n.heightInPx), r.domNode.setPosition("absolute"), r.domNode.domNode.style.width = "100%", r.domNode.setDisplay("none"), r.domNode.setAttribute("monaco-view-zone", r.whitespaceId), this.domNode.appendChild(r.domNode), r.marginDomNode && (r.marginDomNode.setPosition("absolute"), r.marginDomNode.domNode.style.width = "100%", r.marginDomNode.setDisplay("none"), r.marginDomNode.setAttribute("monaco-view-zone", r.whitespaceId), this.marginDomNode.appendChild(r.marginDomNode)), this._zones[r.whitespaceId] = r, this.setShouldRender(), r.whitespaceId;
        }
        _removeZone(t, e) {
          if (this._zones.hasOwnProperty(e)) {
            const n = this._zones[e];
            return delete this._zones[e], t.removeWhitespace(n.whitespaceId), n.domNode.removeAttribute("monaco-visible-view-zone"), n.domNode.removeAttribute("monaco-view-zone"), n.domNode.domNode.remove(), n.marginDomNode && (n.marginDomNode.removeAttribute("monaco-visible-view-zone"), n.marginDomNode.removeAttribute("monaco-view-zone"), n.marginDomNode.domNode.remove()), this.setShouldRender(), !0;
          }
          return !1;
        }
        _layoutZone(t, e) {
          if (this._zones.hasOwnProperty(e)) {
            const n = this._zones[e],
              i = this._computeWhitespaceProps(n.delegate);
            return n.isInHiddenArea = i.isInHiddenArea, t.changeOneWhitespace(n.whitespaceId, i.afterViewLineNumber, i.heightInPx), this._safeCallOnComputedHeight(n.delegate, i.heightInPx), this.setShouldRender(), !0;
          }
          return !1;
        }
        shouldSuppressMouseDownOnViewZone(t) {
          return this._zones.hasOwnProperty(t) ? !!this._zones[t].delegate.suppressMouseDown : !1;
        }
        _heightInPixels(t) {
          return typeof t.heightInPx == "number" ? t.heightInPx : typeof t.heightInLines == "number" ? this._lineHeight * t.heightInLines : this._lineHeight;
        }
        _minWidthInPixels(t) {
          return typeof t.minWidthInPx == "number" ? t.minWidthInPx : 0;
        }
        _safeCallOnComputedHeight(t, e) {
          if (typeof t.onComputedHeight == "function") try {
            t.onComputedHeight(e);
          } catch (n) {
            Sr(n);
          }
        }
        _safeCallOnDomNodeTop(t, e) {
          if (typeof t.onDomNodeTop == "function") try {
            t.onDomNodeTop(e);
          } catch (n) {
            Sr(n);
          }
        }
        prepareRender(t) {}
        render(t) {
          const e = t.viewportData.whitespaceViewportData,
            n = {};
          let i = !1;
          for (const s of e) {
            const o = this._zones[s.id];
            o && (o.isInHiddenArea && !o.showEvenWhenNotInViewport || (n[s.id] = s, i = !0));
          }
          const r = Object.keys(this._zones);
          for (let s = 0, o = r.length; s < o; s++) {
            const a = r[s],
              l = this._zones[a];
            if (!l || !n.hasOwnProperty(a) && l.showEvenWhenNotInViewport) continue;
            let c = 0,
              u = 0,
              d = "none";
            n.hasOwnProperty(a) ? (c = n[a].verticalOffset - t.bigNumbersDelta, u = n[a].height, d = "block", l.isVisible || (l.domNode.setAttribute("monaco-visible-view-zone", "true"), l.isVisible = !0), this._safeCallOnDomNodeTop(l.delegate, t.getScrolledTopFromAbsoluteTop(n[a].verticalOffset))) : (l.isVisible && (l.domNode.removeAttribute("monaco-visible-view-zone"), l.isVisible = !1), this._safeCallOnDomNodeTop(l.delegate, t.getScrolledTopFromAbsoluteTop(-1e6))), l.domNode.setTop(c), l.domNode.setHeight(u), l.domNode.setDisplay(d), l.marginDomNode && (l.marginDomNode.setTop(c), l.marginDomNode.setHeight(u), l.marginDomNode.setDisplay(d));
          }
          i && (this.domNode.setWidth(Math.max(t.scrollWidth, this._contentWidth)), this.marginDomNode.setWidth(this._contentLeft));
        }
      };
    }
  }),
  mm1 = L({
    "whitespace.css"() {}
  }),
  Foh,
  TZo,
  fm1 = L({
    "whitespace.js"() {
      "use strict";

      E(), mm1(), A1t(), Da(), T0(), s8t(), qc(), doe(), Foh = class extends Lnt {
        constructor(t) {
          super(), this._context = t, this._options = new TZo(this._context.configuration), this._selection = [], this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          const e = new TZo(this._context.configuration);
          return this._options.equals(e) ? t.hasChanged(151) : (this._options = e, !0);
        }
        onCursorStateChanged(t) {
          return this._selection = t.selections, this._options.renderWhitespace === "selection";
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
        prepareRender(t) {
          if (this._options.renderWhitespace === "none") {
            this._renderResult = null;
            return;
          }
          const e = t.visibleRange.startLineNumber,
            i = t.visibleRange.endLineNumber - e + 1,
            r = new Array(i);
          for (let o = 0; o < i; o++) r[o] = !0;
          const s = this._context.viewModel.getMinimapLinesRenderingData(t.viewportData.startLineNumber, t.viewportData.endLineNumber, r);
          this._renderResult = [];
          for (let o = t.viewportData.startLineNumber; o <= t.viewportData.endLineNumber; o++) {
            const a = o - t.viewportData.startLineNumber,
              l = s.data[a];
            let c = null;
            if (this._options.renderWhitespace === "selection") {
              const u = this._selection;
              for (const d of u) {
                if (d.endLineNumber < o || d.startLineNumber > o) continue;
                const h = d.startLineNumber === o ? d.startColumn : l.minColumn,
                  p = d.endLineNumber === o ? d.endColumn : l.maxColumn;
                h < p && (c || (c = []), c.push(new RQo(h - 1, p - 1)));
              }
            }
            this._renderResult[a] = this._applyRenderWhitespace(t, o, c, l);
          }
        }
        _applyRenderWhitespace(t, e, n, i) {
          if (this._options.renderWhitespace === "selection" && !n || this._options.renderWhitespace === "trailing" && i.continuesWithWrappedLine) return "";
          const r = this._context.theme.getColor(Qai),
            s = this._options.renderWithSVG,
            o = i.content,
            a = this._options.stopRenderingLineAfter === -1 ? o.length : Math.min(this._options.stopRenderingLineAfter, o.length),
            l = i.continuesWithWrappedLine,
            c = i.minColumn - 1,
            u = this._options.renderWhitespace === "boundary",
            d = this._options.renderWhitespace === "trailing",
            h = this._options.lineHeight,
            p = this._options.middotWidth,
            f = this._options.wsmiddotWidth,
            g = this._options.spaceWidth,
            _ = Math.abs(f - g),
            b = Math.abs(p - g),
            y = _ < b ? 11825 : 183,
            S = this._options.canUseHalfwidthRightwardsArrow;
          let k = "",
            w = !1,
            T = vY(o),
            I;
          T === -1 ? (w = !0, T = a, I = a) : I = cAe(o);
          let A = 0,
            P = n && n[A],
            M = 0;
          for (let N = c; N < a; N++) {
            const O = o.charCodeAt(N);
            if (P && N >= P.endOffset && (A++, P = n && n[A]), O !== li.Tab && O !== li.Space || d && !w && N <= I) continue;
            if (u && N >= T && N <= I && O === li.Space) {
              const j = N - 1 >= 0 ? o.charCodeAt(N - 1) : li.Null,
                $ = N + 1 < a ? o.charCodeAt(N + 1) : li.Null;
              if (j !== li.Space && $ !== li.Space) continue;
            }
            if (u && l && N === a - 1) {
              const j = N - 1 >= 0 ? o.charCodeAt(N - 1) : li.Null;
              if (O === li.Space && j !== li.Space && j !== li.Tab) continue;
            }
            if (n && (!P || P.startOffset > N || P.endOffset <= N)) continue;
            const U = t.visibleRangeForPosition(new rr(e, N + 1));
            U && (s ? (M = Math.max(M, U.left), O === li.Tab ? k += this._renderArrow(h, g, U.left) : k += `<circle cx="${(U.left + g / 2).toFixed(2)}" cy="${(h / 2).toFixed(2)}" r="${(g / 7).toFixed(2)}" />`) : O === li.Tab ? k += `<div class="mwh" style="left:${U.left}px;height:${h}px;">${S ? "\uFFEB" : "\u2192"}</div>` : k += `<div class="mwh" style="left:${U.left}px;height:${h}px;">${String.fromCharCode(y)}</div>`);
          }
          return s ? (M = Math.round(M + g), `<svg style="bottom:0;position:absolute;width:${M}px;height:${h}px" viewBox="0 0 ${M} ${h}" xmlns="http://www.w3.org/2000/svg" fill="${r}">` + k + "</svg>") : k;
        }
        _renderArrow(t, e, n) {
          const i = e / 7,
            r = e,
            s = t / 2,
            o = n,
            a = {
              x: 0,
              y: i / 2
            },
            l = {
              x: 100 / 125 * r,
              y: a.y
            },
            c = {
              x: l.x - .2 * l.x,
              y: l.y + .2 * l.x
            },
            u = {
              x: c.x + .1 * l.x,
              y: c.y + .1 * l.x
            },
            d = {
              x: u.x + .35 * l.x,
              y: u.y - .35 * l.x
            },
            h = {
              x: d.x,
              y: -d.y
            },
            p = {
              x: u.x,
              y: -u.y
            },
            f = {
              x: c.x,
              y: -c.y
            },
            g = {
              x: l.x,
              y: -l.y
            },
            _ = {
              x: a.x,
              y: -a.y
            };
          return `<path d="M ${[a, l, c, u, d, h, p, f, g, _].map(S => `${(o + S.x).toFixed(2)} ${(s + S.y).toFixed(2)}`).join(" L ")}" />`;
        }
        render(t, e) {
          if (!this._renderResult) return "";
          const n = e - t;
          return n < 0 || n >= this._renderResult.length ? "" : this._renderResult[n];
        }
      }, TZo = class {
        constructor(t) {
          const e = t.options,
            n = e.get(52),
            i = e.get(40);
          i === "off" ? (this.renderWhitespace = "none", this.renderWithSVG = !1) : i === "svg" ? (this.renderWhitespace = e.get(104), this.renderWithSVG = !0) : (this.renderWhitespace = e.get(104), this.renderWithSVG = !1), this.spaceWidth = n.spaceWidth, this.middotWidth = n.middotWidth, this.wsmiddotWidth = n.wsmiddotWidth, this.canUseHalfwidthRightwardsArrow = n.canUseHalfwidthRightwardsArrow, this.lineHeight = e.get(68), this.stopRenderingLineAfter = e.get(122);
        }
        equals(t) {
          return this.renderWhitespace === t.renderWhitespace && this.renderWithSVG === t.renderWithSVG && this.spaceWidth === t.spaceWidth && this.middotWidth === t.middotWidth && this.wsmiddotWidth === t.wsmiddotWidth && this.canUseHalfwidthRightwardsArrow === t.canUseHalfwidthRightwardsArrow && this.lineHeight === t.lineHeight && this.stopRenderingLineAfter === t.stopRenderingLineAfter;
        }
      };
    }
  }),
  Boh,
  gm1 = L({
    "viewLinesViewportData.js"() {
      "use strict";

      E(), Js(), Boh = class {
        constructor(t, e, n, i) {
          this.selections = t, this.startLineNumber = e.startLineNumber | 0, this.endLineNumber = e.endLineNumber | 0, this.relativeVerticalOffset = e.relativeVerticalOffset, this.bigNumbersDelta = e.bigNumbersDelta | 0, this.lineHeight = e.lineHeight | 0, this.whitespaceViewportData = n, this._model = i, this.visibleRange = new zt(e.startLineNumber, this._model.getLineMinColumn(e.startLineNumber), e.endLineNumber, this._model.getLineMaxColumn(e.endLineNumber));
        }
        getViewLineRenderingData(t) {
          return this._model.getViewportViewLineRenderingData(this.visibleRange, t);
        }
        getDecorationsInViewport() {
          return this._model.getDecorationsInViewport(this.visibleRange);
        }
      };
    }
  }),
  Uoh,
  vm1 = L({
    "editorTheme.js"() {
      "use strict";

      E(), Uoh = class {
        get type() {
          return this._theme.type;
        }
        get value() {
          return this._theme;
        }
        constructor(t) {
          this._theme = t;
        }
        update(t) {
          this._theme = t;
        }
        getColor(t) {
          return this._theme.getColor(t);
        }
      };
    }
  }),
  joh,
  _m1 = L({
    "viewContext.js"() {
      "use strict";

      E(), vm1(), joh = class {
        constructor(t, e, n) {
          this.configuration = t, this.theme = new Uoh(e), this.viewModel = n, this.viewLayout = n.viewLayout;
        }
        addEventHandler(t) {
          this.viewModel.addViewEventHandler(t);
        }
        removeEventHandler(t) {
          this.viewModel.removeViewEventHandler(t);
        }
      };
    }
  });
function tbn(t) {
  if (!t) throw new Error(`Value "${t}" cannot be null`);
  return t;
}
function $oh(t, e, n) {
  let i = new e.ResizeObserver(r => {
    const s = r.find(l => l.target === t);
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
    i.observe(t, {
      box: ["device-pixel-content-box"]
    });
  } catch {
    throw i.disconnect(), i = void 0, new Ph("Could not observe device pixel dimensions");
  }
  return On(() => i?.disconnect());
}
var R1t,
  P1t = L({
    "gpuUtils.js"() {
      "use strict";

      E(), bi(), Ve(), R1t = new Float32Array([1, 0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 0]);
    }
  }),
  Hoh,
  Qli,
  Woh = L({
    "glyphRasterizer.js"() {
      "use strict";

      E(), uM(), Ve(), Ri(), iHe(), Wyt(), P1t(), Hoh = 0, Qli = class extends at {
        constructor(t, e, n, i) {
          super(), this.fontSize = t, this.fontFamily = e, this.devicePixelRatio = n, this._decorationStyleCache = i, this.id = Hoh++, this._workGlyph = {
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
          }, this._antiAliasing = vr ? "greyscale" : "subpixel";
          const r = Math.ceil(this.fontSize * n);
          this._canvas = new OffscreenCanvas(r * 3, r * 3), this._ctx = tbn(this._canvas.getContext("2d", {
            willReadFrequently: !0,
            alpha: this._antiAliasing === "greyscale"
          })), this._ctx.textBaseline = "top", this._ctx.fillStyle = "#FFFFFF", this._ctx.font = `${r}px ${this.fontFamily}`, this._textMetrics = this._ctx.measureText("A");
        }
        get cacheKey() {
          return `${this.fontFamily}_${this.fontSize}px`;
        }
        rasterizeGlyph(t, e, n, i) {
          return t === "" ? {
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
          } : this._workGlyphConfig.chars === t && this._workGlyphConfig.tokenMetadata === e && this._workGlyphConfig.decorationStyleSetId === n ? this._workGlyph : (this._workGlyphConfig.chars = t, this._workGlyphConfig.tokenMetadata = e, this._workGlyphConfig.decorationStyleSetId = n, this._rasterizeGlyph(t, e, n, i));
        }
        _rasterizeGlyph(t, e, n, i) {
          const r = Math.ceil(this.fontSize * this.devicePixelRatio),
            s = r * 3;
          this._canvas.width !== s && (this._canvas.width = s, this._canvas.height = s), this._ctx.save();
          const o = (e & 15) / 10,
            a = P8.getBackground(e),
            l = i[a],
            c = this._decorationStyleCache.getStyleSet(n);
          this._antiAliasing === "subpixel" ? (this._ctx.fillStyle = l, this._ctx.fillRect(0, 0, this._canvas.width, this._canvas.height)) : this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height);
          const u = new nHe(200),
            d = P8.getFontStyle(e);
          d & 1 && u.appendString("italic "), c?.bold !== void 0 ? c.bold && u.appendString("bold ") : d & 2 && u.appendString("bold "), u.appendString(`${r}px ${this.fontFamily}`), this._ctx.font = u.build();
          const h = r,
            p = r;
          c?.color !== void 0 ? this._ctx.fillStyle = `#${c.color.toString(16).padStart(8, "0")}` : this._ctx.fillStyle = i[P8.getForeground(e)], this._ctx.textBaseline = "top", c?.opacity !== void 0 && (this._ctx.globalAlpha = c.opacity), this._ctx.fillText(t, h + o, p), this._ctx.restore();
          const f = this._ctx.getImageData(0, 0, this._canvas.width, this._canvas.height);
          if (this._antiAliasing === "subpixel") {
            const g = parseInt(l.substring(1, 3), 16),
              _ = parseInt(l.substring(3, 5), 16),
              b = parseInt(l.substring(5, 7), 16);
            this._clearColor(f, g, _, b), this._ctx.putImageData(f, 0, 0);
          }
          return this._findGlyphBoundingBox(f, this._workGlyph.boundingBox), this._workGlyph.source = this._canvas, this._workGlyph.originOffset.x = this._workGlyph.boundingBox.left - h, this._workGlyph.originOffset.y = this._workGlyph.boundingBox.top - p, this._workGlyph.fontBoundingBoxAscent = this._textMetrics.fontBoundingBoxAscent, this._workGlyph.fontBoundingBoxDescent = this._textMetrics.fontBoundingBoxDescent, this._workGlyph;
        }
        _clearColor(t, e, n, i) {
          for (let r = 0; r < t.data.length; r += 4) t.data[r] === e && t.data[r + 1] === n && t.data[r + 2] === i && (t.data[r + 3] = 0);
        }
        _findGlyphBoundingBox(t, e) {
          const n = this._canvas.height,
            i = this._canvas.width;
          let r = !1;
          for (let s = 0; s < n; s++) {
            for (let o = 0; o < i; o++) {
              const a = s * i * 4 + o * 4 + 3;
              if (t.data[a] !== 0) {
                e.top = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
          e.left = 0, r = !1;
          for (let s = 0; s < i; s++) {
            for (let o = 0; o < n; o++) {
              const a = o * i * 4 + s * 4 + 3;
              if (t.data[a] !== 0) {
                e.left = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
          e.right = i, r = !1;
          for (let s = i - 1; s >= e.left; s--) {
            for (let o = 0; o < n; o++) {
              const a = o * i * 4 + s * 4 + 3;
              if (t.data[a] !== 0) {
                e.right = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
          e.bottom = e.top, r = !1;
          for (let s = n - 1; s >= 0; s--) {
            for (let o = 0; o < i; o++) {
              const a = s * i * 4 + o * 4 + 3;
              if (t.data[a] !== 0) {
                e.bottom = s, r = !0;
                break;
              }
            }
            if (r) break;
          }
        }
        getTextMetrics(t) {
          return this._ctx.measureText(t);
        }
      }, Ae([cl], Qli.prototype, "cacheKey", null);
    }
  }),
  EZo,
  Goh,
  qoh,
  zoh,
  bm1 = L({
    "taskQueue.js"() {
      "use strict";

      E(), qn(), Ve(), EZo = class extends at {
        constructor() {
          super(), this._tasks = [], this._i = 0, this._register(On(() => this.clear()));
        }
        enqueue(t) {
          this._tasks.push(t), this._start();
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
        _process(t) {
          this._idleCallback = void 0;
          let e = 0,
            n = 0,
            i = t.timeRemaining(),
            r = 0;
          for (; this._i < this._tasks.length;) {
            if (e = Date.now(), this._tasks[this._i]() || this._i++, e = Math.max(1, Date.now() - e), n = Math.max(e, n), r = t.timeRemaining(), n * 1.5 > r) {
              i - e < -20 && console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(i - e))}ms`), this._start();
              return;
            }
            i = r;
          }
          this.clear();
        }
      }, Goh = class extends EZo {
        constructor(t) {
          super();
        }
        _requestCallback(t) {
          return al().setTimeout(() => t(this._createDeadline(16)));
        }
        _cancelCallback(t) {
          al().clearTimeout(t);
        }
        _createDeadline(t) {
          const e = Date.now() + t;
          return {
            timeRemaining: () => Math.max(0, e - Date.now())
          };
        }
      }, qoh = class extends EZo {
        constructor(t) {
          super(), t?.timeout !== void 0 && (this._requestIdleCallbackOptions = {
            timeout: t.timeout
          });
        }
        _requestCallback(t) {
          return al().requestIdleCallback(t, this._requestIdleCallbackOptions);
        }
        _cancelCallback(t) {
          al().cancelIdleCallback(t);
        }
      }, zoh = "requestIdleCallback" in al() ? qoh : Goh;
    }
  }),
  Voh,
  ym1 = L({
    "textureAtlasShelfAllocator.js"() {
      "use strict";

      E(), bi(), P1t(), Voh = class {
        constructor(t, e) {
          this._canvas = t, this._textureIndex = e, this._currentRow = {
            x: 0,
            y: 0,
            h: 0
          }, this._allocatedGlyphs = new Set(), this._nextIndex = 0, this._ctx = tbn(this._canvas.getContext("2d", {
            willReadFrequently: !0
          }));
        }
        allocate(t) {
          const e = t.boundingBox.right - t.boundingBox.left + 1,
            n = t.boundingBox.bottom - t.boundingBox.top + 1;
          if (e > this._canvas.width || n > this._canvas.height) throw new Ph("Glyph is too large for the atlas page");
          if (t.boundingBox.right - t.boundingBox.left + 1 > this._canvas.width - this._currentRow.x && (this._currentRow.x = 0, this._currentRow.y += this._currentRow.h, this._currentRow.h = 1), this._currentRow.y + t.boundingBox.bottom - t.boundingBox.top + 1 > this._canvas.height) return;
          this._ctx.drawImage(t.source, t.boundingBox.left, t.boundingBox.top, e, n, this._currentRow.x, this._currentRow.y, e, n);
          const i = {
            pageIndex: this._textureIndex,
            glyphIndex: this._nextIndex++,
            x: this._currentRow.x,
            y: this._currentRow.y,
            w: e,
            h: n,
            originOffsetX: t.originOffset.x,
            originOffsetY: t.originOffset.y,
            fontBoundingBoxAscent: t.fontBoundingBoxAscent,
            fontBoundingBoxDescent: t.fontBoundingBoxDescent
          };
          return this._currentRow.x += e, this._currentRow.h = Math.max(this._currentRow.h, n), this._allocatedGlyphs.add(i), i;
        }
        getUsagePreview() {
          const t = this._canvas.width,
            e = this._canvas.height,
            n = new OffscreenCanvas(t, e),
            i = tbn(n.getContext("2d"));
          i.fillStyle = "#808080", i.fillRect(0, 0, t, e);
          const r = new Map(),
            s = new Map();
          for (const o of this._allocatedGlyphs) r.set(o.y, Math.max(r.get(o.y) ?? 0, o.h)), s.set(o.y, Math.max(s.get(o.y) ?? 0, o.x + o.w));
          for (const o of this._allocatedGlyphs) i.fillStyle = "#4040FF", i.fillRect(o.x, o.y, o.w, o.h), i.fillStyle = "#FF0000", i.fillRect(o.x, o.y + o.h, o.w, r.get(o.y) - o.h);
          for (const [o, a] of s.entries()) o !== this._currentRow.y && (i.fillStyle = "#FF0000", i.fillRect(a, o, t - a, r.get(o)));
          return n.convertToBlob();
        }
        getStats() {
          const t = this._canvas.width,
            e = this._canvas.height;
          let n = 0,
            i = 0;
          const r = t * e,
            s = new Map(),
            o = new Map();
          for (const a of this._allocatedGlyphs) s.set(a.y, Math.max(s.get(a.y) ?? 0, a.h)), o.set(a.y, Math.max(o.get(a.y) ?? 0, a.x + a.w));
          for (const a of this._allocatedGlyphs) n += a.w * a.h, i += a.w * (s.get(a.y) - a.h);
          for (const [a, l] of o.entries()) a !== this._currentRow.y && (i += (t - l) * s.get(a));
          return [`page${this._textureIndex}:`, `     Total: ${r} (${t}x${e})`, `      Used: ${n} (${(n / r * 100).toPrecision(2)}%)`, `    Wasted: ${i} (${(i / r * 100).toPrecision(2)}%)`, `Efficiency: ${(n / (n + i) * 100).toPrecision(2)}%`].join(`
`);
        }
      };
    }
  });
function Koh(t, e, n) {
  let i = t.get(e);
  i || (i = [], t.set(e, i)), i.push(n);
}