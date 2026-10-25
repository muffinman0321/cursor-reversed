soh,
  Lp1 = L({
    "indentGuides.js"() {
      "use strict";

      E(), Np1(), A1t(), doe(), jl(), qc(), ho(), Eo(), bnh(), rXo(), soh = class extends Lnt {
        constructor(t) {
          super(), this._context = t, this._primaryPosition = null;
          const e = this._context.configuration.options,
            n = e.get(152),
            i = e.get(52);
          this._spaceWidth = i.spaceWidth, this._maxIndentLeft = n.wrappingColumn === -1 ? -1 : n.wrappingColumn * i.typicalHalfwidthCharacterWidth, this._bracketPairGuideOptions = e.get(16), this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options,
            n = e.get(152),
            i = e.get(52);
          return this._spaceWidth = i.spaceWidth, this._maxIndentLeft = n.wrappingColumn === -1 ? -1 : n.wrappingColumn * i.typicalHalfwidthCharacterWidth, this._bracketPairGuideOptions = e.get(16), !0;
        }
        onCursorStateChanged(t) {
          const n = t.selections[0].getPosition();
          return this._primaryPosition?.equals(n) ? !1 : (this._primaryPosition = n, !0);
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
        onLanguageConfigurationChanged(t) {
          return !0;
        }
        prepareRender(t) {
          if (!this._bracketPairGuideOptions.indentation && this._bracketPairGuideOptions.bracketPairs === !1) {
            this._renderResult = null;
            return;
          }
          const e = t.visibleRange.startLineNumber,
            n = t.visibleRange.endLineNumber,
            i = t.scrollWidth,
            r = this._primaryPosition,
            s = this.getGuidesByLine(e, Math.min(n + 1, this._context.viewModel.getLineCount()), r),
            o = [];
          for (let a = e; a <= n; a++) {
            const l = a - e,
              c = s[l];
            let u = "";
            const d = t.visibleRangeForPosition(new rr(a, 1))?.left ?? 0;
            for (const h of c) {
              const p = h.column === -1 ? d + (h.visibleColumn - 1) * this._spaceWidth : t.visibleRangeForPosition(new rr(a, h.column)).left;
              if (p > i || this._maxIndentLeft > 0 && p > this._maxIndentLeft) break;
              const f = h.horizontalLine ? h.horizontalLine.top ? "horizontal-top" : "horizontal-bottom" : "vertical",
                g = h.horizontalLine ? (t.visibleRangeForPosition(new rr(a, h.horizontalLine.endColumn))?.left ?? p + this._spaceWidth) - p : this._spaceWidth;
              u += `<div class="core-guide ${h.className} ${f}" style="left:${p}px;width:${g}px"></div>`;
            }
            o[l] = u;
          }
          this._renderResult = o;
        }
        getGuidesByLine(t, e, n) {
          const i = this._bracketPairGuideOptions.bracketPairs !== !1 ? this._context.viewModel.getBracketGuidesInRangeByLine(t, e, n, {
              highlightActive: this._bracketPairGuideOptions.highlightActiveBracketPair,
              horizontalGuides: this._bracketPairGuideOptions.bracketPairsHorizontal === !0 ? V7t.Enabled : this._bracketPairGuideOptions.bracketPairsHorizontal === "active" ? V7t.EnabledForActive : V7t.Disabled,
              includeInactive: this._bracketPairGuideOptions.bracketPairs === !0
            }) : null,
            r = this._bracketPairGuideOptions.indentation ? this._context.viewModel.getLinesIndentGuides(t, e) : null;
          let s = 0,
            o = 0,
            a = 0;
          if (this._bracketPairGuideOptions.highlightActiveIndentation !== !1 && n) {
            const u = this._context.viewModel.getActiveIndentGuide(n.lineNumber, t, e);
            s = u.startLineNumber, o = u.endLineNumber, a = u.indent;
          }
          const {
              indentSize: l
            } = this._context.viewModel.model.getOptions(),
            c = [];
          for (let u = t; u <= e; u++) {
            const d = new Array();
            c.push(d);
            const h = i ? i[u - t] : [],
              p = new sAe(h),
              f = r ? r[u - t] : 0;
            for (let g = 1; g <= f; g++) {
              const _ = (g - 1) * l + 1,
                b = (this._bracketPairGuideOptions.highlightActiveIndentation === "always" || h.length === 0) && s <= u && u <= o && g === a;
              d.push(...(p.takeWhile(S => S.visibleColumn < _) || []));
              const y = p.peek();
              (!y || y.visibleColumn !== _ || y.horizontalLine) && d.push(new d1t(_, -1, `core-guide-indent lvl-${(g - 1) % 30}` + (b ? " indent-active" : ""), null, -1, -1));
            }
            d.push(...(p.takeWhile(g => !0) || []));
          }
          return c;
        }
        render(t, e) {
          if (!this._renderResult) return "";
          const n = e - t;
          return n < 0 || n >= this._renderResult.length ? "" : this._renderResult[n];
        }
      }, Yte((t, e) => {
        const n = [{
            bracketColor: MYo,
            guideColor: Ith,
            guideColorActive: Dth
          }, {
            bracketColor: DYo,
            guideColor: xth,
            guideColorActive: Nth
          }, {
            bracketColor: NYo,
            guideColor: Ath,
            guideColorActive: Lth
          }, {
            bracketColor: LYo,
            guideColor: Rth,
            guideColorActive: Oth
          }, {
            bracketColor: OYo,
            guideColor: Pth,
            guideColorActive: Fth
          }, {
            bracketColor: FYo,
            guideColor: Mth,
            guideColorActive: Bth
          }],
          i = new sXo(),
          r = [{
            indentColor: EYo,
            indentColorActive: IYo
          }, {
            indentColor: lth,
            indentColorActive: pth
          }, {
            indentColor: cth,
            indentColorActive: mth
          }, {
            indentColor: uth,
            indentColorActive: fth
          }, {
            indentColor: dth,
            indentColorActive: gth
          }, {
            indentColor: hth,
            indentColorActive: vth
          }],
          s = n.map(a => {
            const l = t.getColor(a.bracketColor),
              c = t.getColor(a.guideColor),
              u = t.getColor(a.guideColorActive),
              d = J_n(J_n(c) ?? l?.transparent(.3)),
              h = J_n(J_n(u) ?? l);
            if (!(!d || !h)) return {
              guideColor: d,
              guideColorActive: h
            };
          }).filter(Ym),
          o = r.map(a => {
            const l = t.getColor(a.indentColor),
              c = t.getColor(a.indentColorActive),
              u = J_n(l),
              d = J_n(c);
            if (!(!u || !d)) return {
              indentColor: u,
              indentColorActive: d
            };
          }).filter(Ym);
        if (s.length > 0) {
          for (let a = 0; a < 30; a++) {
            const l = s[a % s.length];
            e.addRule(`.monaco-editor .${i.getInlineClassNameOfLevel(a).replace(/ /g, ".")} { --guide-color: ${l.guideColor}; --guide-color-active: ${l.guideColorActive}; }`);
          }
          e.addRule(".monaco-editor .vertical { box-shadow: 1px 0 0 0 var(--guide-color) inset; }"), e.addRule(".monaco-editor .horizontal-top { border-top: 1px solid var(--guide-color); }"), e.addRule(".monaco-editor .horizontal-bottom { border-bottom: 1px solid var(--guide-color); }"), e.addRule(`.monaco-editor .vertical.${i.activeClassName} { box-shadow: 1px 0 0 0 var(--guide-color-active) inset; }`), e.addRule(`.monaco-editor .horizontal-top.${i.activeClassName} { border-top: 1px solid var(--guide-color-active); }`), e.addRule(`.monaco-editor .horizontal-bottom.${i.activeClassName} { border-bottom: 1px solid var(--guide-color-active); }`);
        }
        if (o.length > 0) {
          for (let a = 0; a < 30; a++) {
            const l = o[a % o.length];
            e.addRule(`.monaco-editor .lines-content .core-guide-indent.lvl-${a} { --indent-color: ${l.indentColor}; --indent-color-active: ${l.indentColorActive}; }`);
          }
          e.addRule(".monaco-editor .lines-content .core-guide-indent { box-shadow: 1px 0 0 0 var(--indent-color) inset; }"), e.addRule(".monaco-editor .lines-content .core-guide-indent.indent-active { box-shadow: 1px 0 0 0 var(--indent-color-active) inset; }");
        }
      });
    }
  }),
  Op1 = L({
    "lineNumbers.css"() {}
  }),
  iZo,
  rZo,
  ooh = L({
    "lineNumbers.js"() {
      "use strict";

      E(), Op1(), Ri(), A1t(), qc(), Js(), jl(), doe(), iZo = class Hgu extends Lnt {
        constructor(e) {
          super(), this._context = e, this._readConfig(), this._lastCursorModelPosition = new rr(1, 1), this._renderResult = null, this._activeLineNumber = 1, this._context.addEventHandler(this);
        }
        _readConfig() {
          const e = this._context.configuration.options;
          this._lineHeight = e.get(68);
          const n = e.get(69);
          this._renderLineNumbers = n.renderType, this._renderCustomLineNumbers = n.renderFn, this._renderFinalNewline = e.get(100);
          const i = e.get(151);
          this._lineNumbersLeft = i.lineNumbersLeft, this._lineNumbersWidth = i.lineNumbersWidth;
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          return this._readConfig(), !0;
        }
        onCursorStateChanged(e) {
          const n = e.selections[0].getPosition();
          this._lastCursorModelPosition = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(n);
          let i = !1;
          return this._activeLineNumber !== n.lineNumber && (this._activeLineNumber = n.lineNumber, i = !0), (this._renderLineNumbers === 2 || this._renderLineNumbers === 3) && (i = !0), i;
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
          return e.scrollTopChanged || e.scrollHeightChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        onDecorationsChanged(e) {
          return e.affectsLineNumber;
        }
        _getLineRenderLineNumber(e) {
          const n = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new rr(e, 1));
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
        prepareRender(e) {
          if (this._renderLineNumbers === 0) {
            this._renderResult = null;
            return;
          }
          const n = n_ ? this._lineHeight % 2 === 0 ? " lh-even" : " lh-odd" : "",
            i = e.visibleRange.startLineNumber,
            r = e.visibleRange.endLineNumber,
            s = this._context.viewModel.getDecorationsInViewport(e.visibleRange).filter(c => !!c.options.lineNumberClassName);
          s.sort((c, u) => zt.compareRangesUsingEnds(c.range, u.range));
          let o = 0;
          const a = this._context.viewModel.getLineCount(),
            l = [];
          for (let c = i; c <= r; c++) {
            const u = c - i;
            let d = this._getLineRenderLineNumber(c),
              h = "";
            for (; o < s.length && s[o].range.endLineNumber < c;) o++;
            for (let p = o; p < s.length; p++) {
              const {
                range: f,
                options: g
              } = s[p];
              f.startLineNumber <= c && (h += " " + g.lineNumberClassName);
            }
            if (!d && !h) {
              l[u] = "";
              continue;
            }
            c === a && this._context.viewModel.getLineLength(c) === 0 && (this._renderFinalNewline === "off" && (d = ""), this._renderFinalNewline === "dimmed" && (h += " dimmed-line-number")), c === this._activeLineNumber && (h += " active-line-number"), l[u] = `<div class="${Hgu.CLASS_NAME}${n}${h}" style="left:${this._lineNumbersLeft}px;width:${this._lineNumbersWidth}px;">${d ?? ""}</div>`;
          }
          this._renderResult = l;
        }
        _renderLineNumberFallback(e) {
          if (this._renderLineNumbers === 0) return "";
          let n = this._getLineRenderLineNumber(e);
          if (!n) return "";
          const i = n_ ? this._lineHeight % 2 === 0 ? " lh-even" : " lh-odd" : "";
          let r = e === this._activeLineNumber ? " active-line-number" : "";
          const s = this._context.viewModel.getLineCount();
          if (e === s && this._context.viewModel.getLineLength(e) === 0) {
            if (this._renderFinalNewline === "off") return "";
            this._renderFinalNewline === "dimmed" && (r += " dimmed-line-number");
          }
          return `<div class="${Hgu.CLASS_NAME}${i}${r}" style="left:${this._lineNumbersLeft}px;width:${this._lineNumbersWidth}px;">${n}</div>`;
        }
        render(e, n) {
          if (!this._renderResult) return this._renderLineNumberFallback(n);
          const i = n - e;
          return i < 0 || i >= this._renderResult.length ? this._renderLineNumberFallback(n) : this._renderResult[i];
        }
      }, iZo.CLASS_NAME = "line-numbers", rZo = iZo, Yte((t, e) => {
        const n = t.getColor(sth),
          i = t.getColor(bth);
        i ? e.addRule(`.monaco-editor .line-numbers.dimmed-line-number { color: ${i}; }`) : n && e.addRule(`.monaco-editor .line-numbers.dimmed-line-number { color: ${n.transparent(.4)}; }`);
      });
    }
  }),
  Fp1 = L({
    "mouseCursor.css"() {}
  }),
  c8t,
  sZo = L({
    "mouseCursor.js"() {
      "use strict";

      E(), Fp1(), c8t = "monaco-mouse-cursor-text";
    }
  }),
  Bp1 = L({
    "viewLines.css"() {}
  }),
  dRr,
  Up1 = L({
    "domReadingContext.js"() {
      "use strict";

      E(), dRr = class {
        constructor(t, e) {
          this._domNode = t, this.endNode = e, this._didDomLayout = !1, this._clientRectDeltaLeft = 0, this._clientRectScale = 1, this._clientRectRead = !1;
        }
        get didDomLayout() {
          return this._didDomLayout;
        }
        readClientRect() {
          if (!this._clientRectRead) {
            this._clientRectRead = !0;
            const t = this._domNode.getBoundingClientRect();
            this.markDidDomLayout(), this._clientRectDeltaLeft = t.left, this._clientRectScale = t.width / this._domNode.offsetWidth;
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
  Yli,
  oZo = L({
    "viewLineOptions.js"() {
      "use strict";

      E(), Yli = class {
        constructor(t, e) {
          this.themeType = e;
          const n = t.options,
            i = n.get(52);
          n.get(40) === "off" ? this.renderWhitespace = n.get(104) : this.renderWhitespace = "none", this.renderControlCharacters = n.get(99), this.spaceWidth = i.spaceWidth, this.middotWidth = i.middotWidth, this.wsmiddotWidth = i.wsmiddotWidth, this.useMonospaceOptimizations = i.isMonospace && !n.get(33), this.canUseHalfwidthRightwardsArrow = i.canUseHalfwidthRightwardsArrow, this.lineHeight = n.get(68), this.stopRenderingLineAfter = n.get(122), this.fontLigatures = n.get(53), this.useGpu = n.get(39) === "on";
        }
        equals(t) {
          return this.themeType === t.themeType && this.renderWhitespace === t.renderWhitespace && this.renderControlCharacters === t.renderControlCharacters && this.spaceWidth === t.spaceWidth && this.middotWidth === t.middotWidth && this.wsmiddotWidth === t.wsmiddotWidth && this.useMonospaceOptimizations === t.useMonospaceOptimizations && this.canUseHalfwidthRightwardsArrow === t.canUseHalfwidthRightwardsArrow && this.lineHeight === t.lineHeight && this.stopRenderingLineAfter === t.stopRenderingLineAfter && this.fontLigatures === t.fontLigatures && this.useGpu === t.useGpu;
        }
      };
    }
  }),
  aoh,
  loh,
  coh,
  aZo,
  uoh,
  jp1 = L({
    "viewLines.js"() {
      "use strict";

      E(), sZo(), Xn(), Ri(), Sz(), Bp1(), dhe(), z_n(), YQo(), Ez(), Up1(), OQo(), qc(), Js(), J7t(), oZo(), aoh = class {
        constructor() {
          this._currentVisibleRange = new zt(1, 1, 1, 1);
        }
        getCurrentVisibleRange() {
          return this._currentVisibleRange;
        }
        setCurrentVisibleRange(t) {
          this._currentVisibleRange = t;
        }
      }, loh = class {
        constructor(t, e, n, i, r, s, o) {
          this.minimalReveal = t, this.lineNumber = e, this.startColumn = n, this.endColumn = i, this.startScrollTop = r, this.stopScrollTop = s, this.scrollType = o, this.type = "range", this.minLineNumber = e, this.maxLineNumber = e;
        }
      }, coh = class {
        constructor(t, e, n, i, r) {
          this.minimalReveal = t, this.selections = e, this.startScrollTop = n, this.stopScrollTop = i, this.scrollType = r, this.type = "selections";
          let s = e[0].startLineNumber,
            o = e[0].endLineNumber;
          for (let a = 1, l = e.length; a < l; a++) {
            const c = e[a];
            s = Math.min(s, c.startLineNumber), o = Math.max(o, c.endLineNumber);
          }
          this.minLineNumber = s, this.maxLineNumber = o;
        }
      }, aZo = class Acy extends SZ {
        constructor(e, n, i) {
          super(e);
          const r = this._context.configuration,
            s = this._context.configuration.options,
            o = s.get(52),
            a = s.get(152);
          this._lineHeight = s.get(68), this._typicalHalfwidthCharacterWidth = o.typicalHalfwidthCharacterWidth, this._isViewportWrapping = a.isViewportWrapping, this._revealHorizontalRightPadding = s.get(105), this._cursorSurroundingLines = s.get(29), this._cursorSurroundingLinesStyle = s.get(30), this._canUseLayerHinting = !s.get(32), this._viewLineOptions = new Yli(r, this._context.theme.type), this._linesContent = i, this._textRangeRestingSpot = document.createElement("div"), this._visibleLines = new KQo({
            createLine: () => new x1t(n, this._viewLineOptions)
          }), this.domNode = this._visibleLines.domNode, aRe.write(this.domNode, 8), this.domNode.setClassName(`view-lines ${c8t}`), oB(this.domNode, o), this._maxLineWidth = 0, this._asyncUpdateLineWidths = new Wu(() => {
            this._updateLineWidthsSlow();
          }, 200), this._asyncCheckMonospaceFontAssumptions = new Wu(() => {
            this._checkMonospaceFontAssumptions();
          }, 2e3), this._lastRenderedData = new aoh(), this._horizontalRevealRequest = null, this._stickyScrollEnabled = s.get(120).enabled, this._maxNumberStickyLines = s.get(120).maxLineCount;
        }
        dispose() {
          this._asyncUpdateLineWidths.dispose(), this._asyncCheckMonospaceFontAssumptions.dispose(), super.dispose();
        }
        getDomNode() {
          return this.domNode;
        }
        onConfigurationChanged(e) {
          this._visibleLines.onConfigurationChanged(e), e.hasChanged(152) && (this._maxLineWidth = 0);
          const n = this._context.configuration.options,
            i = n.get(52),
            r = n.get(152);
          return this._lineHeight = n.get(68), this._typicalHalfwidthCharacterWidth = i.typicalHalfwidthCharacterWidth, this._isViewportWrapping = r.isViewportWrapping, this._revealHorizontalRightPadding = n.get(105), this._cursorSurroundingLines = n.get(29), this._cursorSurroundingLinesStyle = n.get(30), this._canUseLayerHinting = !n.get(32), this._stickyScrollEnabled = n.get(120).enabled, this._maxNumberStickyLines = n.get(120).maxLineCount, oB(this.domNode, i), this._onOptionsMaybeChanged(), e.hasChanged(151) && (this._maxLineWidth = 0), !0;
        }
        _onOptionsMaybeChanged() {
          const e = this._context.configuration,
            n = new Yli(e, this._context.theme.type);
          if (!this._viewLineOptions.equals(n)) {
            this._viewLineOptions = n;
            const i = this._visibleLines.getStartLineNumber(),
              r = this._visibleLines.getEndLineNumber();
            for (let s = i; s <= r; s++) this._visibleLines.getVisibleLine(s).onOptionsChanged(this._viewLineOptions);
            return !0;
          }
          return !1;
        }
        onCursorStateChanged(e) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          let r = !1;
          for (let s = n; s <= i; s++) r = this._visibleLines.getVisibleLine(s).onSelectionChanged() || r;
          return r;
        }
        onDecorationsChanged(e) {
          {
            const n = this._visibleLines.getStartLineNumber(),
              i = this._visibleLines.getEndLineNumber();
            for (let r = n; r <= i; r++) this._visibleLines.getVisibleLine(r).onDecorationsChanged();
          }
          return !0;
        }
        onFlushed(e) {
          const n = this._visibleLines.onFlushed(e, this._viewLineOptions.useGpu);
          return this._maxLineWidth = 0, n;
        }
        onLinesChanged(e) {
          return this._visibleLines.onLinesChanged(e);
        }
        onLinesDeleted(e) {
          return this._visibleLines.onLinesDeleted(e);
        }
        onLinesInserted(e) {
          return this._visibleLines.onLinesInserted(e);
        }
        onRevealRangeRequest(e) {
          const n = this._computeScrollTopToRevealRange(this._context.viewLayout.getFutureViewport(), e.source, e.minimalReveal, e.range, e.selections, e.verticalType);
          if (n === -1) return !1;
          let i = this._context.viewLayout.validateScrollPosition({
            scrollTop: n
          });
          e.revealHorizontal ? e.range && e.range.startLineNumber !== e.range.endLineNumber ? i = {
            scrollTop: i.scrollTop,
            scrollLeft: 0
          } : e.range ? this._horizontalRevealRequest = new loh(e.minimalReveal, e.range.startLineNumber, e.range.startColumn, e.range.endColumn, this._context.viewLayout.getCurrentScrollTop(), i.scrollTop, e.scrollType) : e.selections && e.selections.length > 0 && (this._horizontalRevealRequest = new coh(e.minimalReveal, e.selections, this._context.viewLayout.getCurrentScrollTop(), i.scrollTop, e.scrollType)) : this._horizontalRevealRequest = null;
          const s = Math.abs(this._context.viewLayout.getCurrentScrollTop() - i.scrollTop) <= this._lineHeight ? 1 : e.scrollType;
          return this._context.viewModel.viewLayout.setScrollPosition(i, s), !0;
        }
        onScrollChanged(e) {
          if (this._horizontalRevealRequest && e.scrollLeftChanged && (this._horizontalRevealRequest = null), this._horizontalRevealRequest && e.scrollTopChanged) {
            const n = Math.min(this._horizontalRevealRequest.startScrollTop, this._horizontalRevealRequest.stopScrollTop),
              i = Math.max(this._horizontalRevealRequest.startScrollTop, this._horizontalRevealRequest.stopScrollTop);
            (e.scrollTop < n || e.scrollTop > i) && (this._horizontalRevealRequest = null);
          }
          return this.domNode.setWidth(e.scrollWidth), this._visibleLines.onScrollChanged(e) || !0;
        }
        onTokensChanged(e) {
          return this._visibleLines.onTokensChanged(e);
        }
        onZonesChanged(e) {
          return this._context.viewModel.viewLayout.setMaxLineWidth(this._maxLineWidth), this._visibleLines.onZonesChanged(e);
        }
        onThemeChanged(e) {
          return this._onOptionsMaybeChanged();
        }
        getPositionFromDOMInfo(e, n) {
          const i = this._getViewLineDomNode(e);
          if (i === null) return null;
          const r = this._getLineNumberFor(i);
          if (r === -1 || r < 1 || r > this._context.viewModel.getLineCount()) return null;
          if (this._context.viewModel.getLineMaxColumn(r) === 1) return new rr(r, 1);
          const s = this._visibleLines.getStartLineNumber(),
            o = this._visibleLines.getEndLineNumber();
          if (r < s || r > o) return null;
          let a = this._visibleLines.getVisibleLine(r).getColumnOfNodeOffset(e, n);
          const l = this._context.viewModel.getLineMinColumn(r);
          return a < l && (a = l), new rr(r, a);
        }
        _getViewLineDomNode(e) {
          for (; e && e.nodeType === 1;) {
            if (e.className === x1t.CLASS_NAME) return e;
            e = e.parentElement;
          }
          return null;
        }
        _getLineNumberFor(e) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          for (let r = n; r <= i; r++) {
            const s = this._visibleLines.getVisibleLine(r);
            if (e === s.getDomNode()) return r;
          }
          return -1;
        }
        getLineWidth(e) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          if (e < n || e > i) return -1;
          const r = new dRr(this.domNode.domNode, this._textRangeRestingSpot),
            s = this._visibleLines.getVisibleLine(e).getWidth(r);
          return this._updateLineWidthsSlowIfDomDidLayout(r), s;
        }
        linesVisibleRangesForRange(e, n) {
          if (this.shouldRender()) return null;
          const i = e.endLineNumber,
            r = zt.intersectRanges(e, this._lastRenderedData.getCurrentVisibleRange());
          if (!r) return null;
          const s = [];
          let o = 0;
          const a = new dRr(this.domNode.domNode, this._textRangeRestingSpot);
          let l = 0;
          n && (l = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new rr(r.startLineNumber, 1)).lineNumber);
          const c = this._visibleLines.getStartLineNumber(),
            u = this._visibleLines.getEndLineNumber();
          for (let d = r.startLineNumber; d <= r.endLineNumber; d++) {
            if (d < c || d > u) continue;
            const h = d === r.startLineNumber ? r.startColumn : 1,
              p = d !== r.endLineNumber,
              f = p ? this._context.viewModel.getLineMaxColumn(d) : r.endColumn,
              g = this._visibleLines.getVisibleLine(d).getVisibleRangesForRange(d, h, f, a);
            if (g) {
              if (n && d < i) {
                const _ = l;
                l = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new rr(d + 1, 1)).lineNumber, _ !== l && (g.ranges[g.ranges.length - 1].width += this._typicalHalfwidthCharacterWidth);
              }
              s[o++] = new IQo(g.outsideRenderedLine, d, KAr.from(g.ranges), p);
            }
          }
          return this._updateLineWidthsSlowIfDomDidLayout(a), o === 0 ? null : s;
        }
        _visibleRangesForLineRange(e, n, i) {
          if (this.shouldRender() || e < this._visibleLines.getStartLineNumber() || e > this._visibleLines.getEndLineNumber()) return null;
          const r = new dRr(this.domNode.domNode, this._textRangeRestingSpot),
            s = this._visibleLines.getVisibleLine(e).getVisibleRangesForRange(e, n, i, r);
          return this._updateLineWidthsSlowIfDomDidLayout(r), s;
        }
        visibleRangeForPosition(e) {
          const n = this._visibleRangesForLineRange(e.lineNumber, e.column, e.column);
          return n ? new xQo(n.outsideRenderedLine, n.ranges[0].left) : null;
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
        _updateLineWidthsSlowIfDomDidLayout(e) {
          e.didDomLayout && (this._asyncUpdateLineWidths.isScheduled() || (this._asyncUpdateLineWidths.cancel(), this._updateLineWidthsSlow()));
        }
        _updateLineWidths(e) {
          const n = this._visibleLines.getStartLineNumber(),
            i = this._visibleLines.getEndLineNumber();
          let r = 1,
            s = !0;
          for (let o = n; o <= i; o++) {
            const a = this._visibleLines.getVisibleLine(o);
            if (e && !a.getWidthIsFast()) {
              s = !1;
              continue;
            }
            r = Math.max(r, a.getWidth(null));
          }
          return s && n === 1 && i === this._context.viewModel.getLineCount() && (this._maxLineWidth = 0), this._ensureMaxLineWidth(r), s;
        }
        _checkMonospaceFontAssumptions() {
          let e = -1,
            n = -1;
          const i = this._visibleLines.getStartLineNumber(),
            r = this._visibleLines.getEndLineNumber();
          for (let s = i; s <= r; s++) {
            const o = this._visibleLines.getVisibleLine(s);
            if (o.needsMonospaceFontCheck()) {
              const a = o.getWidth(null);
              a > n && (n = a, e = s);
            }
          }
          if (e !== -1 && !this._visibleLines.getVisibleLine(e).monospaceAssumptionsAreValid()) for (let s = i; s <= r; s++) this._visibleLines.getVisibleLine(s).onMonospaceAssumptionsInvalidated();
        }
        prepareRender() {
          throw new Error("Not supported");
        }
        render() {
          throw new Error("Not supported");
        }
        renderText(e) {
          if (this._visibleLines.renderLines(e), this._lastRenderedData.setCurrentVisibleRange(e.visibleRange), this.domNode.setWidth(this._context.viewLayout.getScrollWidth()), this.domNode.setHeight(Math.min(this._context.viewLayout.getScrollHeight(), 1e6)), this._horizontalRevealRequest) {
            const i = this._horizontalRevealRequest;
            if (e.startLineNumber <= i.minLineNumber && i.maxLineNumber <= e.endLineNumber) {
              this._horizontalRevealRequest = null, this.onDidRender();
              const r = this._computeScrollLeftToReveal(i);
              r && (this._isViewportWrapping || this._ensureMaxLineWidth(r.maxHorizontalOffset), this._context.viewModel.viewLayout.setScrollPosition({
                scrollLeft: r.scrollLeft
              }, i.scrollType));
            }
          }
          if (this._updateLineWidthsFast() ? this._asyncUpdateLineWidths.cancel() : this._asyncUpdateLineWidths.schedule(), n_ && !this._asyncCheckMonospaceFontAssumptions.isScheduled()) {
            const i = this._visibleLines.getStartLineNumber(),
              r = this._visibleLines.getEndLineNumber();
            for (let s = i; s <= r; s++) if (this._visibleLines.getVisibleLine(s).needsMonospaceFontCheck()) {
              this._asyncCheckMonospaceFontAssumptions.schedule();
              break;
            }
          }
          this._linesContent.setLayerHinting(this._canUseLayerHinting), this._linesContent.setContain("strict");
          const n = this._context.viewLayout.getCurrentScrollTop() - e.bigNumbersDelta;
          this._linesContent.setTop(-n), this._linesContent.setLeft(-this._context.viewLayout.getCurrentScrollLeft());
        }
        _ensureMaxLineWidth(e) {
          const n = Math.ceil(e);
          this._maxLineWidth < n && (this._maxLineWidth = n, this._context.viewModel.viewLayout.setMaxLineWidth(this._maxLineWidth));
        }
        _computeScrollTopToRevealRange(e, n, i, r, s, o) {
          const a = e.top,
            l = e.height,
            c = a + l;
          let u, d, h;
          if (s && s.length > 0) {
            let b = s[0].startLineNumber,
              y = s[0].endLineNumber;
            for (let S = 1, k = s.length; S < k; S++) {
              const w = s[S];
              b = Math.min(b, w.startLineNumber), y = Math.max(y, w.endLineNumber);
            }
            u = !1, d = this._context.viewLayout.getVerticalOffsetForLineNumber(b), h = this._context.viewLayout.getVerticalOffsetForLineNumber(y) + this._lineHeight;
          } else if (r) u = !0, d = this._context.viewLayout.getVerticalOffsetForLineNumber(r.startLineNumber), h = this._context.viewLayout.getVerticalOffsetForLineNumber(r.endLineNumber) + this._lineHeight;else return -1;
          const p = (n === "mouse" || i) && this._cursorSurroundingLinesStyle === "default";
          let f = 0,
            g = 0;
          if (p) i || (f = this._lineHeight);else {
            const b = l / this._lineHeight,
              y = Math.max(this._cursorSurroundingLines, this._stickyScrollEnabled ? this._maxNumberStickyLines : 0),
              S = Math.min(b / 2, y);
            f = S * this._lineHeight, g = Math.max(0, S - 1) * this._lineHeight;
          }
          i || (o === yZ.Simple || o === yZ.Bottom) && (g += this._lineHeight), d -= f, h += g;
          let _;
          if (h - d > l) {
            if (!u) return -1;
            _ = d;
          } else if (o === yZ.NearTop || o === yZ.NearTopIfOutsideViewport) {
            if (o === yZ.NearTopIfOutsideViewport && a <= d && h <= c) _ = a;else {
              const b = Math.max(5 * this._lineHeight, l * .2),
                y = d - b,
                S = h - l;
              _ = Math.max(S, y);
            }
          } else if (o === yZ.Center || o === yZ.CenterIfOutsideViewport) {
            if (o === yZ.CenterIfOutsideViewport && a <= d && h <= c) _ = a;else {
              const b = (d + h) / 2;
              _ = Math.max(0, b - l / 2);
            }
          } else _ = this._computeMinimumScrolling(a, c, d, h, o === yZ.Top, o === yZ.Bottom);
          return _;
        }
        _computeScrollLeftToReveal(e) {
          const n = this._context.viewLayout.getCurrentViewport(),
            i = this._context.configuration.options.get(151),
            r = n.left,
            s = r + n.width - i.verticalScrollbarWidth;
          let o = rI.MAX_SAFE_SMALL_INTEGER,
            a = 0;
          if (e.type === "range") {
            const c = this._visibleRangesForLineRange(e.lineNumber, e.startColumn, e.endColumn);
            if (!c) return null;
            for (const u of c.ranges) o = Math.min(o, Math.round(u.left)), a = Math.max(a, Math.round(u.left + u.width));
          } else for (const c of e.selections) {
            if (c.startLineNumber !== c.endLineNumber) return null;
            const u = this._visibleRangesForLineRange(c.startLineNumber, c.startColumn, c.endColumn);
            if (!u) return null;
            for (const d of u.ranges) o = Math.min(o, Math.round(d.left)), a = Math.max(a, Math.round(d.left + d.width));
          }
          return e.minimalReveal || (o = Math.max(0, o - Acy.HORIZONTAL_EXTRA_PX), a += this._revealHorizontalRightPadding), e.type === "selections" && a - o > n.width ? null : {
            scrollLeft: this._computeMinimumScrolling(r, s, o, a),
            maxHorizontalOffset: a
          };
        }
        _computeMinimumScrolling(e, n, i, r, s, o) {
          e = e | 0, n = n | 0, i = i | 0, r = r | 0, s = !!s, o = !!o;
          const a = n - e;
          if (r - i < a) {
            if (s) return i;
            if (o) return Math.max(0, r - a);
            if (i < e) return i;
            if (r > n) return Math.max(0, r - a);
          } else return i;
          return e;
        }
      }, aZo.HORIZONTAL_EXTRA_PX = 30, uoh = aZo;
    }
  }),
  $p1 = L({
    "linesDecorations.css"() {}
  }),
  doh