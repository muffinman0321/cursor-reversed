aZc,
  xjg = W({
    "indentGuides.js"() {
      "use strict";

      I(), Ijg(), rXe(), RV(), us(), ya(), br(), Ir(), ozc(), Eas(), aZc = class extends r6e {
        constructor(e) {
          super(), this._context = e, this._primaryPosition = null;
          const t = this._context.configuration.options,
            n = t.get(152),
            i = t.get(52);
          this._spaceWidth = i.spaceWidth, this._maxIndentLeft = n.wrappingColumn === -1 ? -1 : n.wrappingColumn * i.typicalHalfwidthCharacterWidth, this._bracketPairGuideOptions = t.get(16), this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options,
            n = t.get(152),
            i = t.get(52);
          return this._spaceWidth = i.spaceWidth, this._maxIndentLeft = n.wrappingColumn === -1 ? -1 : n.wrappingColumn * i.typicalHalfwidthCharacterWidth, this._bracketPairGuideOptions = t.get(16), !0;
        }
        onCursorStateChanged(e) {
          const n = e.selections[0].getPosition();
          return this._primaryPosition?.equals(n) ? !1 : (this._primaryPosition = n, !0);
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
        onLanguageConfigurationChanged(e) {
          return !0;
        }
        prepareRender(e) {
          if (!this._bracketPairGuideOptions.indentation && this._bracketPairGuideOptions.bracketPairs === !1) {
            this._renderResult = null;
            return;
          }
          const t = e.visibleRange.startLineNumber,
            n = e.visibleRange.endLineNumber,
            i = e.scrollWidth,
            r = this._primaryPosition,
            s = this.getGuidesByLine(t, Math.min(n + 1, this._context.viewModel.getLineCount()), r),
            o = [];
          for (let a = t; a <= n; a++) {
            const c = a - t,
              l = s[c];
            let u = "";
            const h = e.visibleRangeForPosition(new Yn(a, 1))?.left ?? 0;
            for (const p of l) {
              const g = p.column === -1 ? h + (p.visibleColumn - 1) * this._spaceWidth : e.visibleRangeForPosition(new Yn(a, p.column)).left;
              if (g > i || this._maxIndentLeft > 0 && g > this._maxIndentLeft) break;
              const f = p.horizontalLine ? p.horizontalLine.top ? "horizontal-top" : "horizontal-bottom" : "vertical",
                v = p.horizontalLine ? (e.visibleRangeForPosition(new Yn(a, p.horizontalLine.endColumn))?.left ?? g + this._spaceWidth) - g : this._spaceWidth;
              u += `<div class="core-guide ${p.className} ${f}" style="left:${g}px;width:${v}px"></div>`;
            }
            o[c] = u;
          }
          this._renderResult = o;
        }
        getGuidesByLine(e, t, n) {
          const i = this._bracketPairGuideOptions.bracketPairs !== !1 ? this._context.viewModel.getBracketGuidesInRangeByLine(e, t, n, {
              highlightActive: this._bracketPairGuideOptions.highlightActiveBracketPair,
              horizontalGuides: this._bracketPairGuideOptions.bracketPairsHorizontal === !0 ? gft.Enabled : this._bracketPairGuideOptions.bracketPairsHorizontal === "active" ? gft.EnabledForActive : gft.Disabled,
              includeInactive: this._bracketPairGuideOptions.bracketPairs === !0
            }) : null,
            r = this._bracketPairGuideOptions.indentation ? this._context.viewModel.getLinesIndentGuides(e, t) : null;
          let s = 0,
            o = 0,
            a = 0;
          if (this._bracketPairGuideOptions.highlightActiveIndentation !== !1 && n) {
            const u = this._context.viewModel.getActiveIndentGuide(n.lineNumber, e, t);
            s = u.startLineNumber, o = u.endLineNumber, a = u.indent;
          }
          const {
              indentSize: c
            } = this._context.viewModel.model.getOptions(),
            l = [];
          for (let u = e; u <= t; u++) {
            const h = new Array();
            l.push(h);
            const p = i ? i[u - e] : [],
              g = new Nfe(p),
              f = r ? r[u - e] : 0;
            for (let v = 1; v <= f; v++) {
              const b = (v - 1) * c + 1,
                y = (this._bracketPairGuideOptions.highlightActiveIndentation === "always" || p.length === 0) && s <= u && u <= o && v === a;
              h.push(...(g.takeWhile(E => E.visibleColumn < b) || []));
              const w = g.peek();
              (!w || w.visibleColumn !== b || w.horizontalLine) && h.push(new $Ye(b, -1, `core-guide-indent lvl-${(v - 1) % 30}` + (y ? " indent-active" : ""), null, -1, -1));
            }
            h.push(...(g.takeWhile(v => !0) || []));
          }
          return l;
        }
        render(e, t) {
          if (!this._renderResult) return "";
          const n = t - e;
          return n < 0 || n >= this._renderResult.length ? "" : this._renderResult[n];
        }
      }, yx((e, t) => {
        const n = [{
            bracketColor: Jos,
            guideColor: mqc,
            guideColorActive: yqc
          }, {
            bracketColor: eas,
            guideColor: gqc,
            guideColorActive: Sqc
          }, {
            bracketColor: tas,
            guideColor: fqc,
            guideColorActive: kqc
          }, {
            bracketColor: nas,
            guideColor: vqc,
            guideColorActive: wqc
          }, {
            bracketColor: ias,
            guideColor: _qc,
            guideColorActive: Cqc
          }, {
            bracketColor: ras,
            guideColor: bqc,
            guideColorActive: Tqc
          }],
          i = new Ias(),
          r = [{
            indentColor: Yos,
            indentColorActive: Xos
          }, {
            indentColor: YVc,
            indentColorActive: eqc
          }, {
            indentColor: XVc,
            indentColorActive: tqc
          }, {
            indentColor: ZVc,
            indentColorActive: nqc
          }, {
            indentColor: QVc,
            indentColorActive: iqc
          }, {
            indentColor: JVc,
            indentColorActive: rqc
          }],
          s = n.map(a => {
            const c = e.getColor(a.bracketColor),
              l = e.getColor(a.guideColor),
              u = e.getColor(a.guideColorActive),
              h = h5t(h5t(l) ?? c?.transparent(.3)),
              p = h5t(h5t(u) ?? c);
            if (!(!h || !p)) return {
              guideColor: h,
              guideColorActive: p
            };
          }).filter(Pl),
          o = r.map(a => {
            const c = e.getColor(a.indentColor),
              l = e.getColor(a.indentColorActive),
              u = h5t(c),
              h = h5t(l);
            if (!(!u || !h)) return {
              indentColor: u,
              indentColorActive: h
            };
          }).filter(Pl);
        if (s.length > 0) {
          for (let a = 0; a < 30; a++) {
            const c = s[a % s.length];
            t.addRule(`.monaco-editor .${i.getInlineClassNameOfLevel(a).replace(/ /g, ".")} { --guide-color: ${c.guideColor}; --guide-color-active: ${c.guideColorActive}; }`);
          }
          t.addRule(".monaco-editor .vertical { box-shadow: 1px 0 0 0 var(--guide-color) inset; }"), t.addRule(".monaco-editor .horizontal-top { border-top: 1px solid var(--guide-color); }"), t.addRule(".monaco-editor .horizontal-bottom { border-bottom: 1px solid var(--guide-color); }"), t.addRule(`.monaco-editor .vertical.${i.activeClassName} { box-shadow: 1px 0 0 0 var(--guide-color-active) inset; }`), t.addRule(`.monaco-editor .horizontal-top.${i.activeClassName} { border-top: 1px solid var(--guide-color-active); }`), t.addRule(`.monaco-editor .horizontal-bottom.${i.activeClassName} { border-bottom: 1px solid var(--guide-color-active); }`);
        }
        if (o.length > 0) {
          for (let a = 0; a < 30; a++) {
            const c = o[a % o.length];
            t.addRule(`.monaco-editor .lines-content .core-guide-indent.lvl-${a} { --indent-color: ${c.indentColor}; --indent-color-active: ${c.indentColorActive}; }`);
          }
          t.addRule(".monaco-editor .lines-content .core-guide-indent { box-shadow: 1px 0 0 0 var(--indent-color) inset; }"), t.addRule(".monaco-editor .lines-content .core-guide-indent.indent-active { box-shadow: 1px 0 0 0 var(--indent-color-active) inset; }");
        }
      });
    }
  }),
  Ajg = W({
    "lineNumbers.css"() {}
  }),
  Pls,
  Lls,
  cZc = W({
    "lineNumbers.js"() {
      "use strict";

      I(), Ajg(), qn(), rXe(), ya(), rr(), us(), RV(), Pls = class eUa extends r6e {
        constructor(t) {
          super(), this._context = t, this._readConfig(), this._lastCursorModelPosition = new Yn(1, 1), this._renderResult = null, this._activeLineNumber = 1, this._context.addEventHandler(this);
        }
        _readConfig() {
          const t = this._context.configuration.options;
          this._lineHeight = t.get(68);
          const n = t.get(69);
          this._renderLineNumbers = n.renderType, this._renderCustomLineNumbers = n.renderFn, this._renderFinalNewline = t.get(100);
          const i = t.get(151);
          this._lineNumbersLeft = i.lineNumbersLeft, this._lineNumbersWidth = i.lineNumbersWidth;
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          return this._readConfig(), !0;
        }
        onCursorStateChanged(t) {
          const n = t.selections[0].getPosition();
          this._lastCursorModelPosition = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(n);
          let i = !1;
          return this._activeLineNumber !== n.lineNumber && (this._activeLineNumber = n.lineNumber, i = !0), (this._renderLineNumbers === 2 || this._renderLineNumbers === 3) && (i = !0), i;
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
          return t.scrollTopChanged || t.scrollHeightChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        onDecorationsChanged(t) {
          return t.affectsLineNumber;
        }
        _getLineRenderLineNumber(t) {
          const n = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new Yn(t, 1));
          if (n.column !== 1) return "";
          const i = n.lineNumber;
          if (isNaN(i)) return "";
          if (this._renderCustomLineNumbers) return this._renderCustomLineNumbers(i) ?? "";
          if (this._renderLineNumbers === 2) {
            const r = Math.abs(this._lastCursorModelPosition.lineNumber - i);
            return r === 0 ? '<span class="relative-current-line-number">' + i + "</span>" : String(r);
          }
          if (this._renderLineNumbers === 3) {
            if (this._lastCursorModelPosition.lineNumber === i || i % 10 === 0) return String(i);
            const r = this._context.viewModel.getLineCount();
            return i === r ? String(i) : "";
          }
          return isNaN(i) ? "" : String(i);
        }
        prepareRender(t) {
          if (this._renderLineNumbers === 0) {
            this._renderResult = null;
            return;
          }
          const n = ff ? this._lineHeight % 2 === 0 ? " lh-even" : " lh-odd" : "",
            i = t.visibleRange.startLineNumber,
            r = t.visibleRange.endLineNumber,
            s = this._context.viewModel.getDecorationsInViewport(t.visibleRange).filter(l => !!l.options.lineNumberClassName);
          s.sort((l, u) => _t.compareRangesUsingEnds(l.range, u.range));
          let o = 0;
          const a = this._context.viewModel.getLineCount(),
            c = [];
          for (let l = i; l <= r; l++) {
            const u = l - i;
            let h = this._getLineRenderLineNumber(l),
              p = "";
            for (; o < s.length && s[o].range.endLineNumber < l;) o++;
            for (let g = o; g < s.length; g++) {
              const {
                range: f,
                options: v
              } = s[g];
              f.startLineNumber <= l && (p += " " + v.lineNumberClassName);
            }
            if (!h && !p) {
              c[u] = "";
              continue;
            }
            l === a && this._context.viewModel.getLineLength(l) === 0 && (this._renderFinalNewline === "off" && (h = ""), this._renderFinalNewline === "dimmed" && (p += " dimmed-line-number")), l === this._activeLineNumber && (p += " active-line-number"), c[u] = `<div class="${eUa.CLASS_NAME}${n}${p}" style="left:${this._lineNumbersLeft}px;width:${this._lineNumbersWidth}px;">${h ?? ""}</div>`;
          }
          this._renderResult = c;
        }
        _renderLineNumberFallback(t) {
          if (this._renderLineNumbers === 0) return "";
          let n = this._getLineRenderLineNumber(t);
          if (!n) return "";
          const i = ff ? this._lineHeight % 2 === 0 ? " lh-even" : " lh-odd" : "";
          let r = t === this._activeLineNumber ? " active-line-number" : "";
          const s = this._context.viewModel.getLineCount();
          if (t === s && this._context.viewModel.getLineLength(t) === 0) {
            if (this._renderFinalNewline === "off") return "";
            this._renderFinalNewline === "dimmed" && (r += " dimmed-line-number");
          }
          return `<div class="${eUa.CLASS_NAME}${i}${r}" style="left:${this._lineNumbersLeft}px;width:${this._lineNumbersWidth}px;">${n}</div>`;
        }
        render(t, n) {
          if (!this._renderResult) return this._renderLineNumberFallback(n);
          const i = n - t;
          return i < 0 || i >= this._renderResult.length ? this._renderLineNumberFallback(n) : this._renderResult[i];
        }
      }, Pls.CLASS_NAME = "line-numbers", Lls = Pls, yx((e, t) => {
        const n = e.getColor(qVc),
          i = e.getColor(oqc);
        i ? t.addRule(`.monaco-editor .line-numbers.dimmed-line-number { color: ${i}; }`) : n && t.addRule(`.monaco-editor .line-numbers.dimmed-line-number { color: ${n.transparent(.4)}; }`);
      });
    }
  }),
  Rjg = W({
    "mouseCursor.css"() {}
  }),
  s0e,
  p5t = W({
    "mouseCursor.js"() {
      "use strict";

      I(), Rjg(), s0e = "monaco-mouse-cursor-text";
    }
  }),
  Mjg = W({
    "viewLines.css"() {}
  }),
  KCi,
  Djg = W({
    "domReadingContext.js"() {
      "use strict";

      I(), KCi = class {
        constructor(e, t) {
          this._domNode = e, this.endNode = t, this._didDomLayout = !1, this._clientRectDeltaLeft = 0, this._clientRectScale = 1, this._clientRectRead = !1;
        }
        get didDomLayout() {
          return this._didDomLayout;
        }
        readClientRect() {
          if (!this._clientRectRead) {
            this._clientRectRead = !0;
            const e = this._domNode.getBoundingClientRect();
            this.markDidDomLayout(), this._clientRectDeltaLeft = e.left, this._clientRectScale = e.width / this._domNode.offsetWidth;
          }
        }
        get clientRectDeltaLeft() {
          return this._clientRectRead || this.readClientRect(), this._clientRectDeltaLeft;
        }
        get clientRectScale() {
          return this._clientRectRead || this.readClientRect(), this._clientRectScale;
        }
        markDidDomLayout() {
          this._didDomLayout = !0;
        }
      };
    }
  }),
  aSn,
  Nls = W({
    "viewLineOptions.js"() {
      "use strict";

      I(), aSn = class {
        constructor(e, t) {
          this.themeType = t;
          const n = e.options,
            i = n.get(52);
          n.get(40) === "off" ? this.renderWhitespace = n.get(104) : this.renderWhitespace = "none", this.renderControlCharacters = n.get(99), this.spaceWidth = i.spaceWidth, this.middotWidth = i.middotWidth, this.wsmiddotWidth = i.wsmiddotWidth, this.useMonospaceOptimizations = i.isMonospace && !n.get(33), this.canUseHalfwidthRightwardsArrow = i.canUseHalfwidthRightwardsArrow, this.lineHeight = n.get(68), this.stopRenderingLineAfter = n.get(122), this.fontLigatures = n.get(53), this.useGpu = n.get(39) === "on";
        }
        equals(e) {
          return this.themeType === e.themeType && this.renderWhitespace === e.renderWhitespace && this.renderControlCharacters === e.renderControlCharacters && this.spaceWidth === e.spaceWidth && this.middotWidth === e.middotWidth && this.wsmiddotWidth === e.wsmiddotWidth && this.useMonospaceOptimizations === e.useMonospaceOptimizations && this.canUseHalfwidthRightwardsArrow === e.canUseHalfwidthRightwardsArrow && this.lineHeight === e.lineHeight && this.stopRenderingLineAfter === e.stopRenderingLineAfter && this.fontLigatures === e.fontLigatures && this.useGpu === e.useGpu;
        }
      };
    }
  }),
  lZc,
  uZc,
  dZc,
  Ols,
  hZc,
  Pjg = W({
    "viewLines.js"() {
      "use strict";

      I(), p5t(), gn(), qn(), aN(), Mjg(), NY(), r5t(), Tls(), OU(), Djg(), hls(), ya(), rr(), xft(), Nls(), lZc = class {
        constructor() {
          this._currentVisibleRange = new _t(1, 1, 1, 1);
        }
        getCurrentVisibleRange() {
          return this._currentVisibleRange;
        }
        setCurrentVisibleRange(e) {
          this._currentVisibleRange = e;
        }
      }, uZc = class {
        constructor(e, t, n, i, r, s, o) {
          this.minimalReveal = e, this.lineNumber = t, this.startColumn = n, this.endColumn = i, this.startScrollTop = r, this.stopScrollTop = s, this.scrollType = o, this.type = "range", this.minLineNumber = t, this.maxLineNumber = t;
        }
      }, dZc = class {
        constructor(e, t, n, i, r) {
          this.minimalReveal = e, this.selections = t, this.startScrollTop = n, this.stopScrollTop = i, this.scrollType = r, this.type = "selections";
          let s = t[0].startLineNumber,
            o = t[0].endLineNumber;
          for (let a = 1, c = t.length; a < c; a++) {
            const l = t[a];
            s = Math.min(s, l.startLineNumber), o = Math.max(o, l.endLineNumber);
          }
          this.minLineNumber = s, this.maxLineNumber = o;
        }
      }, Ols = class mYm extends YW {
        constructor(t, n, i) {
          super(t);
          const r = this._context.configuration,
            s = this._context.configuration.options,
            o = s.get(52),
            a = s.get(152);
          this._lineHeight = s.get(68), this._typicalHalfwidthCharacterWidth = o.typicalHalfwidthCharacterWidth, this._isViewportWrapping = a.isViewportWrapping, this._revealHorizontalRightPadding = s.get(105), this._cursorSurroundingLines = s.get(29), this._cursorSurroundingLinesStyle = s.get(30), this._canUseLayerHinting = !s.get(32), this._viewLineOptions = new aSn(r, this._context.theme.type), this._linesContent = i, this._textRangeRestingSpot = document.createElement("div"), this._visibleLines = new Cls({
            createLine: () => new iXe(n, this._viewLineOptions)
          }), this.domNode = this._visibleLines.domNode, mve.write(this.domNode, 8), this.domNode.setClassName(`view-lines ${s0e}`), v2(this.domNode, o), this._maxLineWidth = 0, this._asyncUpdateLineWidths = new sc(() => {
            this._updateLineWidthsSlow();
          }, 200), this._asyncCheckMonospaceFontAssumptions = new sc(() => {
            this._checkMonospaceFontAssumptions();
          }, 2e3), this._lastRenderedData = new lZc(), this._horizontalRevealRequest = null, this._stickyScrollEnabled = s.get(120).enabled, this._maxNumberStickyLines = s.get(120).maxLineCount;
        }
        dispose() {
          this._asyncUpdateLineWidths.dispose(), this._asyncCheckMonospaceFontAssumptions.dispose(), super.dispose();
        }
        getDomNode() {
          return this.domNode;
        }
        onConfigurationChanged(t) {
          this._visibleLines.onConfigurationChanged(t), t.hasChanged(152) && (this._maxLineWidth = 0);
          const n = this._context.configuration.options,
            i = n.get(52),
            r = n.get(152);
          return this._lineHeight = n.get(68), this._typicalHalfwidthCharacterWidth = i.typicalHalfwidthCharacterWidth, this._isViewportWrapping = r.isViewportWrapping, this._revealHorizontalRightPadding = n.get(105), this._cursorSurroundingLines = n.get(29), this._cursorSurroundingLinesStyle = n.get(30), this._canUseLayerHinting = !n.get(32), this._stickyScrollEnabled = n.get(120).enabled, this._maxNumberStickyLines = n.get(120).maxLineCount, v2(this.domNode, i), this._onOptionsMaybeChanged(), t.hasChanged(151) && (this._maxLineWidth = 0), !0;
        }
        _onOptionsMaybeChanged() {
          const t = this._context.configuration,
            n = new aSn(t, this._context.theme.type);
          if (!this._viewLineOptions.equals(n)) {
            this._viewLineOptions = n;
            const i = this._visibleLines.getStartLineNumber(),
              r = this._visibleLines.getEndLineNumber();
            for (let s = i; s <= r; s++) this._visibleLines.getVisibleLine(s).onOptionsChanged(this._viewLineOptions);
            return !0;
          }
          return !1;
        }
        onCursorStateChanged(t) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          let r = !1;
          for (let s = n; s <= i; s++) r = this._visibleLines.getVisibleLine(s).onSelectionChanged() || r;
          return r;
        }
        onDecorationsChanged(t) {
          {
            const n = this._visibleLines.getStartLineNumber(),
              i = this._visibleLines.getEndLineNumber();
            for (let r = n; r <= i; r++) this._visibleLines.getVisibleLine(r).onDecorationsChanged();
          }
          return !0;
        }
        onFlushed(t) {
          const n = this._visibleLines.onFlushed(t, this._viewLineOptions.useGpu);
          return this._maxLineWidth = 0, n;
        }
        onLinesChanged(t) {
          return this._visibleLines.onLinesChanged(t);
        }
        onLinesDeleted(t) {
          return this._visibleLines.onLinesDeleted(t);
        }
        onLinesInserted(t) {
          return this._visibleLines.onLinesInserted(t);
        }
        onRevealRangeRequest(t) {
          const n = this._computeScrollTopToRevealRange(this._context.viewLayout.getFutureViewport(), t.source, t.minimalReveal, t.range, t.selections, t.verticalType);
          if (n === -1) return !1;
          let i = this._context.viewLayout.validateScrollPosition({
            scrollTop: n
          });
          t.revealHorizontal ? t.range && t.range.startLineNumber !== t.range.endLineNumber ? i = {
            scrollTop: i.scrollTop,
            scrollLeft: 0
          } : t.range ? this._horizontalRevealRequest = new uZc(t.minimalReveal, t.range.startLineNumber, t.range.startColumn, t.range.endColumn, this._context.viewLayout.getCurrentScrollTop(), i.scrollTop, t.scrollType) : t.selections && t.selections.length > 0 && (this._horizontalRevealRequest = new dZc(t.minimalReveal, t.selections, this._context.viewLayout.getCurrentScrollTop(), i.scrollTop, t.scrollType)) : this._horizontalRevealRequest = null;
          const s = Math.abs(this._context.viewLayout.getCurrentScrollTop() - i.scrollTop) <= this._lineHeight ? 1 : t.scrollType;
          return this._context.viewModel.viewLayout.setScrollPosition(i, s), !0;
        }
        onScrollChanged(t) {
          if (this._horizontalRevealRequest && t.scrollLeftChanged && (this._horizontalRevealRequest = null), this._horizontalRevealRequest && t.scrollTopChanged) {
            const n = Math.min(this._horizontalRevealRequest.startScrollTop, this._horizontalRevealRequest.stopScrollTop),
              i = Math.max(this._horizontalRevealRequest.startScrollTop, this._horizontalRevealRequest.stopScrollTop);
            (t.scrollTop < n || t.scrollTop > i) && (this._horizontalRevealRequest = null);
          }
          return this.domNode.setWidth(t.scrollWidth), this._visibleLines.onScrollChanged(t) || !0;
        }
        onTokensChanged(t) {
          return this._visibleLines.onTokensChanged(t);
        }
        onZonesChanged(t) {
          return this._context.viewModel.viewLayout.setMaxLineWidth(this._maxLineWidth), this._visibleLines.onZonesChanged(t);
        }
        onThemeChanged(t) {
          return this._onOptionsMaybeChanged();
        }
        getPositionFromDOMInfo(t, n) {
          const i = this._getViewLineDomNode(t);
          if (i === null) return null;
          const r = this._getLineNumberFor(i);
          if (r === -1 || r < 1 || r > this._context.viewModel.getLineCount()) return null;
          if (this._context.viewModel.getLineMaxColumn(r) === 1) return new Yn(r, 1);
          const s = this._visibleLines.getStartLineNumber(),
            o = this._visibleLines.getEndLineNumber();
          if (r < s || r > o) return null;
          let a = this._visibleLines.getVisibleLine(r).getColumnOfNodeOffset(t, n);
          const c = this._context.viewModel.getLineMinColumn(r);
          return a < c && (a = c), new Yn(r, a);
        }
        _getViewLineDomNode(t) {
          for (; t && t.nodeType === 1;) {
            if (t.className === iXe.CLASS_NAME) return t;
            t = t.parentElement;
          }
          return null;
        }
        _getLineNumberFor(t) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          for (let r = n; r <= i; r++) {
            const s = this._visibleLines.getVisibleLine(r);
            if (t === s.getDomNode()) return r;
          }
          return -1;
        }
        getLineWidth(t) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          if (t < n || t > i) return -1;
          const r = new KCi(this.domNode.domNode, this._textRangeRestingSpot),
            s = this._visibleLines.getVisibleLine(t).getWidth(r);
          return this._updateLineWidthsSlowIfDomDidLayout(r), s;
        }
        linesVisibleRangesForRange(t, n) {
          if (this.shouldRender()) return null;
          const i = t.endLineNumber,
            r = _t.intersectRanges(t, this._lastRenderedData.getCurrentVisibleRange());
          if (!r) return null;
          const s = [];
          let o = 0;
          const a = new KCi(this.domNode.domNode, this._textRangeRestingSpot);
          let c = 0;
          n && (c = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new Yn(r.startLineNumber, 1)).lineNumber);
          const l = this._visibleLines.getStartLineNumber(),
            u = this._visibleLines.getEndLineNumber();
          for (let h = r.startLineNumber; h <= r.endLineNumber; h++) {
            if (h < l || h > u) continue;
            const p = h === r.startLineNumber ? r.startColumn : 1,
              g = h !== r.endLineNumber,
              f = g ? this._context.viewModel.getLineMaxColumn(h) : r.endColumn,
              v = this._visibleLines.getVisibleLine(h).getVisibleRangesForRange(h, p, f, a);
            if (v) {
              if (n && h < i) {
                const b = c;
                c = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new Yn(h + 1, 1)).lineNumber, b !== c && (v.ranges[v.ranges.length - 1].width += this._typicalHalfwidthCharacterWidth);
              }
              s[o++] = new ils(v.outsideRenderedLine, h, MCi.from(v.ranges), g);
            }
          }
          return this._updateLineWidthsSlowIfDomDidLayout(a), o === 0 ? null : s;
        }
        _visibleRangesForLineRange(t, n, i) {
          if (this.shouldRender() || t < this._visibleLines.getStartLineNumber() || t > this._visibleLines.getEndLineNumber()) return null;
          const r = new KCi(this.domNode.domNode, this._textRangeRestingSpot),
            s = this._visibleLines.getVisibleLine(t).getVisibleRangesForRange(t, n, i, r);
          return this._updateLineWidthsSlowIfDomDidLayout(r), s;
        }
        visibleRangeForPosition(t) {
          const n = this._visibleRangesForLineRange(t.lineNumber, t.column, t.column);
          return n ? new rls(n.outsideRenderedLine, n.ranges[0].left) : null;
        }
        updateLineWidths() {
          this._updateLineWidths(!1);
        }
        _updateLineWidthsFast() {
          return this._updateLineWidths(!0);
        }
        _updateLineWidthsSlow() {
          this._updateLineWidths(!1);
        }
        _updateLineWidthsSlowIfDomDidLayout(t) {
          t.didDomLayout && (this._asyncUpdateLineWidths.isScheduled() || (this._asyncUpdateLineWidths.cancel(), this._updateLineWidthsSlow()));
        }
        _updateLineWidths(t) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          let r = 1,
            s = !0;
          for (let o = n; o <= i; o++) {
            const a = this._visibleLines.getVisibleLine(o);
            if (t && !a.getWidthIsFast()) {
              s = !1;
              continue;
            }
            r = Math.max(r, a.getWidth(null));
          }
          return s && n === 1 && i === this._context.viewModel.getLineCount() && (this._maxLineWidth = 0), this._ensureMaxLineWidth(r), s;
        }
        _checkMonospaceFontAssumptions() {
          let t = -1,
            n = -1;
          const i = this._visibleLines.getStartLineNumber(),
            r = this._visibleLines.getEndLineNumber();
          for (let s = i; s <= r; s++) {
            const o = this._visibleLines.getVisibleLine(s);
            if (o.needsMonospaceFontCheck()) {
              const a = o.getWidth(null);
              a > n && (n = a, t = s);
            }
          }
          if (t !== -1 && !this._visibleLines.getVisibleLine(t).monospaceAssumptionsAreValid()) for (let s = i; s <= r; s++) this._visibleLines.getVisibleLine(s).onMonospaceAssumptionsInvalidated();
        }
        prepareRender() {
          throw new Error("Not supported");
        }
        render() {
          throw new Error("Not supported");
        }
        renderText(t) {
          if (this._visibleLines.renderLines(t), this._lastRenderedData.setCurrentVisibleRange(t.visibleRange), this.domNode.setWidth(this._context.viewLayout.getScrollWidth()), this.domNode.setHeight(Math.min(this._context.viewLayout.getScrollHeight(), 1e6)), this._horizontalRevealRequest) {
            const i = this._horizontalRevealRequest;
            if (t.startLineNumber <= i.minLineNumber && i.maxLineNumber <= t.endLineNumber) {
              this._horizontalRevealRequest = null, this.onDidRender();
              const r = this._computeScrollLeftToReveal(i);
              r && (this._isViewportWrapping || this._ensureMaxLineWidth(r.maxHorizontalOffset), this._context.viewModel.viewLayout.setScrollPosition({
                scrollLeft: r.scrollLeft
              }, i.scrollType));
            }
          }
          if (this._updateLineWidthsFast() ? this._asyncUpdateLineWidths.cancel() : this._asyncUpdateLineWidths.schedule(), ff && !this._asyncCheckMonospaceFontAssumptions.isScheduled()) {
            const i = this._visibleLines.getStartLineNumber(),
              r = this._visibleLines.getEndLineNumber();
            for (let s = i; s <= r; s++) if (this._visibleLines.getVisibleLine(s).needsMonospaceFontCheck()) {
              this._asyncCheckMonospaceFontAssumptions.schedule();
              break;
            }
          }
          this._linesContent.setLayerHinting(this._canUseLayerHinting), this._linesContent.setContain("strict");
          const n = this._context.viewLayout.getCurrentScrollTop() - t.bigNumbersDelta;
          this._linesContent.setTop(-n), this._linesContent.setLeft(-this._context.viewLayout.getCurrentScrollLeft());
        }
        _ensureMaxLineWidth(t) {
          const n = Math.ceil(t);
          this._maxLineWidth < n && (this._maxLineWidth = n, this._context.viewModel.viewLayout.setMaxLineWidth(this._maxLineWidth));
        }
        _computeScrollTopToRevealRange(t, n, i, r, s, o) {
          const a = t.top,
            c = t.height,
            l = a + c;
          let u, h, p;
          if (s && s.length > 0) {
            let y = s[0].startLineNumber,
              w = s[0].endLineNumber;
            for (let E = 1, x = s.length; E < x; E++) {
              const A = s[E];
              y = Math.min(y, A.startLineNumber), w = Math.max(w, A.endLineNumber);
            }
            u = !1, h = this._context.viewLayout.getVerticalOffsetForLineNumber(y), p = this._context.viewLayout.getVerticalOffsetForLineNumber(w) + this._lineHeight;
          } else if (r) u = !0, h = this._context.viewLayout.getVerticalOffsetForLineNumber(r.startLineNumber), p = this._context.viewLayout.getVerticalOffsetForLineNumber(r.endLineNumber) + this._lineHeight;else return -1;
          const g = (n === "mouse" || i) && this._cursorSurroundingLinesStyle === "default";
          let f = 0,
            v = 0;
          if (g) i || (f = this._lineHeight);else {
            const y = c / this._lineHeight,
              w = Math.max(this._cursorSurroundingLines, this._stickyScrollEnabled ? this._maxNumberStickyLines : 0),
              E = Math.min(y / 2, w);
            f = E * this._lineHeight, v = Math.max(0, E - 1) * this._lineHeight;
          }
          i || (o === zW.Simple || o === zW.Bottom) && (v += this._lineHeight), h -= f, p += v;
          let b;
          if (p - h > c) {
            if (!u) return -1;
            b = h;
          } else if (o === zW.NearTop || o === zW.NearTopIfOutsideViewport) {
            if (o === zW.NearTopIfOutsideViewport && a <= h && p <= l) b = a;else {
              const y = Math.max(5 * this._lineHeight, c * .2),
                w = h - y,
                E = p - c;
              b = Math.max(E, w);
            }
          } else if (o === zW.Center || o === zW.CenterIfOutsideViewport) {
            if (o === zW.CenterIfOutsideViewport && a <= h && p <= l) b = a;else {
              const y = (h + p) / 2;
              b = Math.max(0, y - c / 2);
            }
          } else b = this._computeMinimumScrolling(a, l, h, p, o === zW.Top, o === zW.Bottom);
          return b;
        }
        _computeScrollLeftToReveal(t) {
          const n = this._context.viewLayout.getCurrentViewport(),
            i = this._context.configuration.options.get(151),
            r = n.left,
            s = r + n.width - i.verticalScrollbarWidth;
          let o = Sy.MAX_SAFE_SMALL_INTEGER,
            a = 0;
          if (t.type === "range") {
            const l = this._visibleRangesForLineRange(t.lineNumber, t.startColumn, t.endColumn);
            if (!l) return null;
            for (const u of l.ranges) o = Math.min(o, Math.round(u.left)), a = Math.max(a, Math.round(u.left + u.width));
          } else for (const l of t.selections) {
            if (l.startLineNumber !== l.endLineNumber) return null;
            const u = this._visibleRangesForLineRange(l.startLineNumber, l.startColumn, l.endColumn);
            if (!u) return null;
            for (const h of u.ranges) o = Math.min(o, Math.round(h.left)), a = Math.max(a, Math.round(h.left + h.width));
          }
          return t.minimalReveal || (o = Math.max(0, o - mYm.HORIZONTAL_EXTRA_PX), a += this._revealHorizontalRightPadding), t.type === "selections" && a - o > n.width ? null : {
            scrollLeft: this._computeMinimumScrolling(r, s, o, a),
            maxHorizontalOffset: a
          };
        }
        _computeMinimumScrolling(t, n, i, r, s, o) {
          t = t | 0, n = n | 0, i = i | 0, r = r | 0, s = !!s, o = !!o;
          const a = n - t;
          if (r - i < a) {
            if (s) return i;
            if (o) return Math.max(0, r - a);
            if (i < t) return i;
            if (r > n) return Math.max(0, r - a);
          } else return i;
          return t;
        }
      }, Ols.HORIZONTAL_EXTRA_PX = 30, hZc = Ols;
    }
  }),
  Ljg = W({
    "linesDecorations.css"() {}
  }),
  pZc