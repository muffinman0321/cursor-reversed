var Vsh,
  Ksh,
  Q_n,
  Z_n,
  JQo,
  Ip1 = L({
    "contentWidgets.js"() {
      "use strict";

      E(), qn(), uF(), Ez(), Vsh = class extends SZ {
        constructor(t, e) {
          super(t), this._viewDomNode = e, this._widgets = {}, this.domNode = I0(document.createElement("div")), aRe.write(this.domNode, 1), this.domNode.setClassName("contentWidgets"), this.domNode.setPosition("absolute"), this.domNode.setTop(0), this.overflowingContentWidgetsDomNode = I0(document.createElement("div")), aRe.write(this.overflowingContentWidgetsDomNode, 2), this.overflowingContentWidgetsDomNode.setClassName("overflowingContentWidgets");
        }
        dispose() {
          super.dispose();
          for (const t of Object.values(this._widgets)) {
            const e = t.domNode.domNode;
            (e.parentElement === this.domNode.domNode || e.parentElement === this.overflowingContentWidgetsDomNode.domNode) && (e.remove(), e.removeAttribute("monaco-visible-content-widget"));
          }
          this._widgets = {};
        }
        onConfigurationChanged(t) {
          const e = Object.keys(this._widgets);
          for (const n of e) this._widgets[n].onConfigurationChanged(t);
          return !0;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onFlushed(t) {
          return !0;
        }
        onLineMappingChanged(t) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onLinesChanged(t) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onLinesDeleted(t) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onLinesInserted(t) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onScrollChanged(t) {
          return !0;
        }
        onZonesChanged(t) {
          return !0;
        }
        _updateAnchorsViewPositions() {
          const t = Object.keys(this._widgets);
          for (const e of t) this._widgets[e].updateAnchorViewPosition();
        }
        addWidget(t) {
          const e = new Ksh(this._context, this._viewDomNode, t);
          this._widgets[e.id] = e, e.allowEditorOverflow ? this.overflowingContentWidgetsDomNode.appendChild(e.domNode) : this.domNode.appendChild(e.domNode), this.setShouldRender();
        }
        setWidgetPosition(t, e, n, i, r) {
          this._widgets[t.getId()].setPosition(e, n, i, r), this.setShouldRender();
        }
        removeWidget(t) {
          const e = t.getId();
          if (this._widgets.hasOwnProperty(e)) {
            const n = this._widgets[e];
            delete this._widgets[e];
            const i = n.domNode.domNode;
            i.remove(), i.removeAttribute("monaco-visible-content-widget"), this.setShouldRender();
          }
        }
        shouldSuppressMouseDownOnWidget(t) {
          return this._widgets.hasOwnProperty(t) ? this._widgets[t].suppressMouseDown : !1;
        }
        onBeforeRender(t) {
          const e = Object.keys(this._widgets);
          for (const n of e) this._widgets[n].onBeforeRender(t);
        }
        prepareRender(t) {
          const e = Object.keys(this._widgets);
          for (const n of e) this._widgets[n].prepareRender(t);
        }
        render(t) {
          const e = Object.keys(this._widgets);
          for (const n of e) this._widgets[n].render(t);
        }
      }, Ksh = class {
        constructor(t, e, n) {
          this._primaryAnchor = new Q_n(null, null), this._secondaryAnchor = new Q_n(null, null), this._context = t, this._viewDomNode = e, this._actual = n, this.domNode = I0(this._actual.getDomNode()), this.id = this._actual.getId(), this.allowEditorOverflow = this._actual.allowEditorOverflow || !1, this.suppressMouseDown = this._actual.suppressMouseDown || !1;
          const i = this._context.configuration.options,
            r = i.get(151);
          this._fixedOverflowWidgets = i.get(44), this._contentWidth = r.contentWidth, this._contentLeft = r.contentLeft, this._lineHeight = i.get(68), this._affinity = null, this._preference = [], this._cachedDomNodeOffsetWidth = -1, this._cachedDomNodeOffsetHeight = -1, this._maxWidth = this._getMaxWidth(), this._isVisible = !1, this._renderData = null, this.domNode.setPosition(this._fixedOverflowWidgets && this.allowEditorOverflow ? "fixed" : "absolute"), this.domNode.setDisplay("none"), this.domNode.setVisibility("hidden"), this.domNode.setAttribute("widgetId", this.id), this.domNode.setMaxWidth(this._maxWidth);
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options;
          if (this._lineHeight = e.get(68), t.hasChanged(151)) {
            const n = e.get(151);
            this._contentLeft = n.contentLeft, this._contentWidth = n.contentWidth, this._maxWidth = this._getMaxWidth();
          }
        }
        updateAnchorViewPosition() {
          this._setPosition(this._affinity, this._primaryAnchor.modelPosition, this._secondaryAnchor.modelPosition);
        }
        _setPosition(t, e, n) {
          this._affinity = t, this._primaryAnchor = i(e, this._context.viewModel, this._affinity), this._secondaryAnchor = i(n, this._context.viewModel, this._affinity);
          function i(r, s, o) {
            if (!r) return new Q_n(null, null);
            const a = s.model.validatePosition(r);
            if (s.coordinatesConverter.modelPositionIsVisible(a)) {
              const l = s.coordinatesConverter.convertModelPositionToViewPosition(a, o ?? void 0);
              return new Q_n(r, l);
            }
            return new Q_n(r, null);
          }
        }
        _getMaxWidth() {
          const t = this.domNode.domNode.ownerDocument,
            e = t.defaultView;
          return this.allowEditorOverflow ? e?.innerWidth || t.documentElement.offsetWidth || t.body.offsetWidth : this._contentWidth;
        }
        setPosition(t, e, n, i) {
          this._setPosition(i, t, e), this._preference = n, this._primaryAnchor.viewPosition && this._preference && this._preference.length > 0 ? this.domNode.setDisplay("block") : this.domNode.setDisplay("none"), this._cachedDomNodeOffsetWidth = -1, this._cachedDomNodeOffsetHeight = -1;
        }
        _layoutBoxInViewport(t, e, n, i) {
          const r = t.top,
            s = r,
            o = t.top + t.height,
            a = i.viewportHeight - o,
            l = r - n,
            c = s >= n,
            u = o,
            d = a >= n;
          let h = t.left;
          return h + e > i.scrollLeft + i.viewportWidth && (h = i.scrollLeft + i.viewportWidth - e), h < i.scrollLeft && (h = i.scrollLeft), {
            fitsAbove: c,
            aboveTop: l,
            fitsBelow: d,
            belowTop: u,
            left: h
          };
        }
        _layoutHorizontalSegmentInPage(t, e, n, i) {
          const o = Math.max(15, e.left - i),
            a = Math.min(e.left + e.width + i, t.width - 15),
            c = this._viewDomNode.domNode.ownerDocument.defaultView;
          let u = e.left + n - (c?.scrollX ?? 0);
          if (u + i > a) {
            const d = u - (a - i);
            u -= d, n -= d;
          }
          if (u < o) {
            const d = u - o;
            u -= d, n -= d;
          }
          return [n, u];
        }
        _layoutBoxInPage(t, e, n, i) {
          const r = t.top - n,
            s = t.top + t.height,
            o = Ox(this._viewDomNode.domNode),
            a = this._viewDomNode.domNode.ownerDocument,
            l = a.defaultView,
            c = o.top + r - (l?.scrollY ?? 0),
            u = o.top + s - (l?.scrollY ?? 0),
            d = ehe(a.body),
            [h, p] = this._layoutHorizontalSegmentInPage(d, o, t.left - i.scrollLeft + this._contentLeft, e),
            f = 22,
            g = 22,
            _ = c >= f,
            b = u + n <= d.height - g;
          return this._fixedOverflowWidgets ? {
            fitsAbove: _,
            aboveTop: Math.max(c, f),
            fitsBelow: b,
            belowTop: u,
            left: p
          } : {
            fitsAbove: _,
            aboveTop: r,
            fitsBelow: b,
            belowTop: s,
            left: h
          };
        }
        _prepareRenderWidgetAtExactPositionOverflowing(t) {
          return new Z_n(t.top, t.left + this._contentLeft);
        }
        _getAnchorsCoordinates(t) {
          const e = r(this._primaryAnchor.viewPosition, this._affinity, this._lineHeight),
            n = this._secondaryAnchor.viewPosition?.lineNumber === this._primaryAnchor.viewPosition?.lineNumber ? this._secondaryAnchor.viewPosition : null,
            i = r(n, this._affinity, this._lineHeight);
          return {
            primary: e,
            secondary: i
          };
          function r(s, o, a) {
            if (!s) return null;
            const l = t.visibleRangeForPosition(s);
            if (!l) return null;
            const c = s.column === 1 && o === 3 ? 0 : l.left,
              u = t.getVerticalOffsetForLineNumber(s.lineNumber) - t.scrollTop;
            return new JQo(u, c, a);
          }
        }
        _reduceAnchorCoordinates(t, e, n) {
          if (!e) return t;
          const i = this._context.configuration.options.get(52);
          let r = e.left;
          return r < t.left ? r = Math.max(r, t.left - n + i.typicalFullwidthCharacterWidth) : r = Math.min(r, t.left + n - i.typicalFullwidthCharacterWidth), new JQo(t.top, r, t.height);
        }
        _prepareRenderWidget(t) {
          if (!this._preference || this._preference.length === 0) return null;
          const {
            primary: e,
            secondary: n
          } = this._getAnchorsCoordinates(t);
          if (!e) return {
            kind: "offViewport",
            preserveFocus: this.domNode.domNode.contains(this.domNode.domNode.ownerDocument.activeElement)
          };
          if (this._cachedDomNodeOffsetWidth === -1 || this._cachedDomNodeOffsetHeight === -1) {
            let s = null;
            if (typeof this._actual.beforeRender == "function" && (s = ZQo(this._actual.beforeRender, this._actual)), s) this._cachedDomNodeOffsetWidth = s.width, this._cachedDomNodeOffsetHeight = s.height;else {
              const a = this.domNode.domNode.getBoundingClientRect();
              this._cachedDomNodeOffsetWidth = Math.round(a.width), this._cachedDomNodeOffsetHeight = Math.round(a.height);
            }
          }
          const i = this._reduceAnchorCoordinates(e, n, this._cachedDomNodeOffsetWidth);
          let r;
          this.allowEditorOverflow ? r = this._layoutBoxInPage(i, this._cachedDomNodeOffsetWidth, this._cachedDomNodeOffsetHeight, t) : r = this._layoutBoxInViewport(i, this._cachedDomNodeOffsetWidth, this._cachedDomNodeOffsetHeight, t);
          for (let s = 1; s <= 2; s++) for (const o of this._preference) if (o === 1) {
            if (!r) return null;
            if (s === 2 || r.fitsAbove) return {
              kind: "inViewport",
              coordinate: new Z_n(r.aboveTop, r.left),
              position: 1
            };
          } else if (o === 2) {
            if (!r) return null;
            if (s === 2 || r.fitsBelow) return {
              kind: "inViewport",
              coordinate: new Z_n(r.belowTop, r.left),
              position: 2
            };
          } else return this.allowEditorOverflow ? {
            kind: "inViewport",
            coordinate: this._prepareRenderWidgetAtExactPositionOverflowing(new Z_n(i.top, i.left)),
            position: 0
          } : {
            kind: "inViewport",
            coordinate: new Z_n(i.top, i.left),
            position: 0
          };
          return null;
        }
        onBeforeRender(t) {
          !this._primaryAnchor.viewPosition || !this._preference || this._primaryAnchor.viewPosition.lineNumber < t.startLineNumber || this._primaryAnchor.viewPosition.lineNumber > t.endLineNumber || this.domNode.setMaxWidth(this._maxWidth);
        }
        prepareRender(t) {
          this._renderData = this._prepareRenderWidget(t);
        }
        render(t) {
          if (!this._renderData || this._renderData.kind === "offViewport") {
            this._isVisible && (this.domNode.removeAttribute("monaco-visible-content-widget"), this._isVisible = !1, this._renderData?.kind === "offViewport" && this._renderData.preserveFocus ? this.domNode.setTop(-1e3) : this.domNode.setVisibility("hidden")), typeof this._actual.afterRender == "function" && ZQo(this._actual.afterRender, this._actual, null, null);
            return;
          }
          this.allowEditorOverflow ? (this.domNode.setTop(this._renderData.coordinate.top), this.domNode.setLeft(this._renderData.coordinate.left)) : (this.domNode.setTop(this._renderData.coordinate.top + t.scrollTop - t.bigNumbersDelta), this.domNode.setLeft(this._renderData.coordinate.left)), this._isVisible || (this.domNode.setVisibility("inherit"), this.domNode.setAttribute("monaco-visible-content-widget", "true"), this._isVisible = !0), typeof this._actual.afterRender == "function" && ZQo(this._actual.afterRender, this._actual, this._renderData.position, this._renderData.coordinate);
        }
      }, Q_n = class {
        constructor(t, e) {
          this.modelPosition = t, this.viewPosition = e;
        }
      }, Z_n = class {
        constructor(t, e) {
          this.top = t, this.left = e, this._coordinateBrand = void 0;
        }
      }, JQo = class {
        constructor(t, e, n) {
          this.top = t, this.left = e, this.height = n, this._anchorCoordinateBrand = void 0;
        }
      };
    }
  }),
  xp1 = L({
    "currentLineHighlight.css"() {}
  }),
  Lnt,
  A1t = L({
    "dynamicViewOverlay.js"() {
      "use strict";

      E(), i8t(), Lnt = class extends T1t {};
    }
  }),
  eZo,
  Ysh,
  Xsh,
  Ap1 = L({
    "currentLineHighlight.js"() {
      "use strict";

      E(), xp1(), A1t(), doe(), ho(), jl(), wy(), SE(), qc(), eZo = class extends Lnt {
        constructor(t) {
          super(), this._context = t;
          const e = this._context.configuration.options,
            n = e.get(151);
          this._renderLineHighlight = e.get(101), this._renderLineHighlightOnlyWhenFocus = e.get(102), this._wordWrap = n.isViewportWrapping, this._contentLeft = n.contentLeft, this._contentWidth = n.contentWidth, this._selectionIsEmpty = !0, this._focused = !1, this._cursorLineNumbers = [1], this._selections = [new _u(1, 1, 1, 1)], this._renderData = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), super.dispose();
        }
        _readFromSelections() {
          let t = !1;
          const e = new Set();
          for (const r of this._selections) e.add(r.positionLineNumber);
          const n = Array.from(e);
          n.sort((r, s) => r - s), dm(this._cursorLineNumbers, n) || (this._cursorLineNumbers = n, t = !0);
          const i = this._selections.every(r => r.isEmpty());
          return this._selectionIsEmpty !== i && (this._selectionIsEmpty = i, t = !0), t;
        }
        onThemeChanged(t) {
          return this._readFromSelections();
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options,
            n = e.get(151);
          return this._renderLineHighlight = e.get(101), this._renderLineHighlightOnlyWhenFocus = e.get(102), this._wordWrap = n.isViewportWrapping, this._contentLeft = n.contentLeft, this._contentWidth = n.contentWidth, !0;
        }
        onCursorStateChanged(t) {
          return this._selections = t.selections, this._readFromSelections();
        }
        onFlushed(t) {
          return !0;
        }
        onLinesDeleted(t) {
          return !0;
        }
        onLinesInserted(t) {
          return !0;
        }
        onScrollChanged(t) {
          return t.scrollWidthChanged || t.scrollTopChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        onFocusChanged(t) {
          return this._renderLineHighlightOnlyWhenFocus ? (this._focused = t.isFocused, !0) : !1;
        }
        prepareRender(t) {
          if (!this._shouldRenderThis()) {
            this._renderData = null;
            return;
          }
          const e = t.visibleRange.startLineNumber,
            n = t.visibleRange.endLineNumber,
            i = [];
          for (let s = e; s <= n; s++) {
            const o = s - e;
            i[o] = "";
          }
          if (this._wordWrap) {
            const s = this._renderOne(t, !1);
            for (const o of this._cursorLineNumbers) {
              const a = this._context.viewModel.coordinatesConverter,
                l = a.convertViewPositionToModelPosition(new rr(o, 1)).lineNumber,
                c = a.convertModelPositionToViewPosition(new rr(l, 1)).lineNumber,
                u = a.convertModelPositionToViewPosition(new rr(l, this._context.viewModel.model.getLineMaxColumn(l))).lineNumber,
                d = Math.max(c, e),
                h = Math.min(u, n);
              for (let p = d; p <= h; p++) {
                const f = p - e;
                i[f] = s;
              }
            }
          }
          const r = this._renderOne(t, !0);
          for (const s of this._cursorLineNumbers) {
            if (s < e || s > n) continue;
            const o = s - e;
            i[o] = r;
          }
          this._renderData = i;
        }
        render(t, e) {
          if (!this._renderData) return "";
          const n = e - t;
          return n >= this._renderData.length ? "" : this._renderData[n];
        }
        _shouldRenderInMargin() {
          return (this._renderLineHighlight === "gutter" || this._renderLineHighlight === "all") && (!this._renderLineHighlightOnlyWhenFocus || this._focused);
        }
        _shouldRenderInContent() {
          return (this._renderLineHighlight === "line" || this._renderLineHighlight === "all") && this._selectionIsEmpty && (!this._renderLineHighlightOnlyWhenFocus || this._focused);
        }
      }, Ysh = class extends eZo {
        _renderOne(t, e) {
          return `<div class="${"current-line" + (this._shouldRenderInMargin() ? " current-line-both" : "") + (e ? " current-line-exact" : "")}" style="width:${Math.max(t.scrollWidth, this._contentWidth)}px;"></div>`;
        }
        _shouldRenderThis() {
          return this._shouldRenderInContent();
        }
        _shouldRenderOther() {
          return this._shouldRenderInMargin();
        }
      }, Xsh = class extends eZo {
        _renderOne(t, e) {
          return `<div class="${"current-line" + (this._shouldRenderInMargin() ? " current-line-margin" : "") + (this._shouldRenderOther() ? " current-line-margin-both" : "") + (this._shouldRenderInMargin() && e ? " current-line-exact-margin" : "")}" style="width:${this._contentLeft}px"></div>`;
        }
        _shouldRenderThis() {
          return !0;
        }
        _shouldRenderOther() {
          return this._shouldRenderInContent();
        }
      }, Yte((t, e) => {
        const n = t.getColor(Xxr);
        if (n && (e.addRule(`.monaco-editor .view-overlays .current-line { background-color: ${n}; }`), e.addRule(`.monaco-editor .margin-view-overlays .current-line-margin { background-color: ${n}; border: none; }`)), !n || n.isTransparent() || t.defines(wYo)) {
          const i = t.getColor(wYo);
          i && (e.addRule(`.monaco-editor .view-overlays .current-line-exact { border: 2px solid ${i}; }`), e.addRule(`.monaco-editor .margin-view-overlays .current-line-exact-margin { border: 2px solid ${i}; }`), JAe(t.type) && (e.addRule(".monaco-editor .view-overlays .current-line-exact { border-width: 1px; }"), e.addRule(".monaco-editor .margin-view-overlays .current-line-exact-margin { border-width: 1px; }")));
        }
      });
    }
  }),
  Rp1 = L({
    "decorations.css"() {}
  }),
  Qsh,
  Pp1 = L({
    "decorations.js"() {
      "use strict";

      E(), Rp1(), A1t(), z_n(), Js(), Qsh = class extends Lnt {
        constructor(t) {
          super(), this._context = t;
          const e = this._context.configuration.options;
          this._typicalHalfwidthCharacterWidth = e.get(52).typicalHalfwidthCharacterWidth, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options;
          return this._typicalHalfwidthCharacterWidth = e.get(52).typicalHalfwidthCharacterWidth, !0;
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
          return t.scrollTopChanged || t.scrollWidthChanged;
        }
        onZonesChanged(t) {
          return !0;
        }
        prepareRender(t) {
          const e = t.getDecorationsInViewport();
          let n = [],
            i = 0;
          for (let a = 0, l = e.length; a < l; a++) {
            const c = e[a];
            c.options.className && (n[i++] = c);
          }
          n = n.sort((a, l) => {
            if (a.options.zIndex < l.options.zIndex) return -1;
            if (a.options.zIndex > l.options.zIndex) return 1;
            const c = a.options.className,
              u = l.options.className;
            return c < u ? -1 : c > u ? 1 : zt.compareRangesUsingStarts(a.range, l.range);
          });
          const r = t.visibleRange.startLineNumber,
            s = t.visibleRange.endLineNumber,
            o = [];
          for (let a = r; a <= s; a++) {
            const l = a - r;
            o[l] = "";
          }
          this._renderWholeLineDecorations(t, n, o), this._renderNormalDecorations(t, n, o), this._renderResult = o;
        }
        _renderWholeLineDecorations(t, e, n) {
          const i = t.visibleRange.startLineNumber,
            r = t.visibleRange.endLineNumber;
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            if (!a.options.isWholeLine) continue;
            const l = '<div class="cdr ' + a.options.className + '" style="left:0;width:100%;"></div>',
              c = Math.max(a.range.startLineNumber, i),
              u = Math.min(a.range.endLineNumber, r);
            for (let d = c; d <= u; d++) {
              const h = d - i;
              n[h] += l;
            }
          }
        }
        _renderNormalDecorations(t, e, n) {
          const i = t.visibleRange.startLineNumber;
          let r = null,
            s = !1,
            o = null,
            a = !1;
          for (let l = 0, c = e.length; l < c; l++) {
            const u = e[l];
            if (u.options.isWholeLine) continue;
            const d = u.options.className,
              h = !!u.options.showIfCollapsed;
            let p = u.range;
            if (h && p.endColumn === 1 && p.endLineNumber !== p.startLineNumber && (p = new zt(p.startLineNumber, p.startColumn, p.endLineNumber - 1, this._context.viewModel.getLineMaxColumn(p.endLineNumber - 1))), r === d && s === h && zt.areIntersectingOrTouching(o, p)) {
              o = zt.plusRange(o, p);
              continue;
            }
            r !== null && this._renderNormalDecoration(t, o, r, a, s, i, n), r = d, s = h, o = p, a = u.options.shouldFillLineOnLineBreak ?? !1;
          }
          r !== null && this._renderNormalDecoration(t, o, r, a, s, i, n);
        }
        _renderNormalDecoration(t, e, n, i, r, s, o) {
          const a = t.linesVisibleRangesForRange(e, n === "findMatch");
          if (a) for (let l = 0, c = a.length; l < c; l++) {
            const u = a[l];
            if (u.outsideRenderedLine) continue;
            const d = u.lineNumber - s;
            if (r && u.ranges.length === 1) {
              const h = u.ranges[0];
              if (h.width < this._typicalHalfwidthCharacterWidth) {
                const p = Math.round(h.left + h.width / 2),
                  f = Math.max(0, Math.round(p - this._typicalHalfwidthCharacterWidth / 2));
                u.ranges[0] = new KAr(f, this._typicalHalfwidthCharacterWidth);
              }
            }
            for (let h = 0, p = u.ranges.length; h < p; h++) {
              const f = i && u.continuesOnNextLine && p === 1,
                g = u.ranges[h],
                _ = '<div class="cdr ' + n + '" style="left:' + String(g.left) + "px;width:" + (f ? "100%;" : String(g.width) + "px;") + '"></div>';
              o[d] += _;
            }
          }
        }
        render(t, e) {
          if (!this._renderResult) return "";
          const n = e - t;
          return n < 0 || n >= this._renderResult.length ? "" : this._renderResult[n];
        }
      };
    }
  }),
  Zsh,
  Mp1 = L({
    "editorScrollbar.js"() {
      "use strict";

      E(), qn(), uF(), aB(), Ez(), jl(), Zsh = class extends SZ {
        constructor(t, e, n, i) {
          super(t);
          const r = this._context.configuration.options,
            s = r.get(108),
            o = r.get(76),
            a = r.get(42),
            l = r.get(111),
            c = {
              listenOnDomNode: n.domNode,
              className: "editor-scrollable " + qai(t.theme.type),
              useShadows: !1,
              lazyRender: !0,
              vertical: s.vertical,
              horizontal: s.horizontal,
              verticalHasArrows: s.verticalHasArrows,
              horizontalHasArrows: s.horizontalHasArrows,
              verticalScrollbarSize: s.verticalScrollbarSize,
              verticalSliderSize: s.verticalSliderSize,
              horizontalScrollbarSize: s.horizontalScrollbarSize,
              horizontalSliderSize: s.horizontalSliderSize,
              handleMouseWheel: s.handleMouseWheel,
              ignoreVerticalScrolling: s.ignoreVerticalScrolling,
              alwaysConsumeMouseWheel: s.alwaysConsumeMouseWheel,
              arrowSize: s.arrowSize,
              mouseWheelScrollSensitivity: o,
              fastScrollSensitivity: a,
              scrollPredominantAxis: l,
              scrollByPage: s.scrollByPage
            };
          this.scrollbar = this._register(new Vli(e.domNode, c, this._context.viewLayout.getScrollable())), aRe.write(this.scrollbar.getDomNode(), 6), this.scrollbarDomNode = I0(this.scrollbar.getDomNode()), this.scrollbarDomNode.setPosition("absolute"), this._setLayout();
          const u = (d, h, p) => {
            const f = {};
            if (h) {
              const g = d.scrollTop;
              g && (f.scrollTop = this._context.viewLayout.getCurrentScrollTop() + g, d.scrollTop = 0);
            }
            if (p) {
              const g = d.scrollLeft;
              g && (f.scrollLeft = this._context.viewLayout.getCurrentScrollLeft() + g, d.scrollLeft = 0);
            }
            this._context.viewModel.viewLayout.setScrollPosition(f, 1);
          };
          this._register(si(n.domNode, "scroll", d => u(n.domNode, !0, !0))), this._register(si(e.domNode, "scroll", d => u(e.domNode, !0, !1))), this._register(si(i.domNode, "scroll", d => u(i.domNode, !0, !1))), this._register(si(this.scrollbarDomNode.domNode, "scroll", d => u(this.scrollbarDomNode.domNode, !0, !1)));
        }
        dispose() {
          super.dispose();
        }
        _setLayout() {
          const t = this._context.configuration.options,
            e = t.get(151);
          this.scrollbarDomNode.setLeft(e.contentLeft), t.get(74).side === "right" ? this.scrollbarDomNode.setWidth(e.contentWidth + e.minimap.minimapWidth) : this.scrollbarDomNode.setWidth(e.contentWidth), this.scrollbarDomNode.setHeight(e.height);
        }
        getOverviewRulerLayoutInfo() {
          return this.scrollbar.getOverviewRulerLayoutInfo();
        }
        getDomNode() {
          return this.scrollbarDomNode;
        }
        delegateVerticalScrollbarPointerDown(t) {
          this.scrollbar.delegateVerticalScrollbarPointerDown(t);
        }
        delegateScrollFromMouseWheelEvent(t) {
          this.scrollbar.delegateScrollFromMouseWheelEvent(t);
        }
        onConfigurationChanged(t) {
          if (t.hasChanged(108) || t.hasChanged(76) || t.hasChanged(42)) {
            const e = this._context.configuration.options,
              n = e.get(108),
              i = e.get(76),
              r = e.get(42),
              s = e.get(111),
              o = {
                vertical: n.vertical,
                horizontal: n.horizontal,
                verticalScrollbarSize: n.verticalScrollbarSize,
                horizontalScrollbarSize: n.horizontalScrollbarSize,
                scrollByPage: n.scrollByPage,
                handleMouseWheel: n.handleMouseWheel,
                mouseWheelScrollSensitivity: i,
                fastScrollSensitivity: r,
                scrollPredominantAxis: s
              };
            this.scrollbar.updateOptions(o);
          }
          return t.hasChanged(151) && this._setLayout(), !0;
        }
        onScrollChanged(t) {
          return !0;
        }
        onThemeChanged(t) {
          return this.scrollbar.updateClassName("editor-scrollable " + qai(this._context.theme.type)), !0;
        }
        prepareRender(t) {}
        render(t) {
          this.scrollbar.renderNow();
        }
      };
    }
  }),
  Dp1 = L({
    "glyphMargin.css"() {}
  }),
  uRr,
  Jsh,
  eoh,
  tZo,
  toh,
  noh,
  ioh,
  roh,
  nZo = L({
    "glyphMargin.js"() {
      "use strict";

      E(), uF(), ho(), Dp1(), A1t(), Ez(), qc(), Js(), Jw(), uRr = class {
        constructor(t, e, n, i, r) {
          this.startLineNumber = t, this.endLineNumber = e, this.className = n, this.tooltip = i, this._decorationToRenderBrand = void 0, this.zIndex = r ?? 0;
        }
      }, Jsh = class {
        constructor(t, e, n) {
          this.className = t, this.zIndex = e, this.tooltip = n;
        }
      }, eoh = class {
        constructor() {
          this.decorations = [];
        }
        add(t) {
          this.decorations.push(t);
        }
        getDecorations() {
          return this.decorations;
        }
      }, tZo = class extends Lnt {
        _render(t, e, n) {
          const i = [];
          for (let o = t; o <= e; o++) {
            const a = o - t;
            i[a] = new eoh();
          }
          if (n.length === 0) return i;
          n.sort((o, a) => o.className === a.className ? o.startLineNumber === a.startLineNumber ? o.endLineNumber - a.endLineNumber : o.startLineNumber - a.startLineNumber : o.className < a.className ? -1 : 1);
          let r = null,
            s = 0;
          for (let o = 0, a = n.length; o < a; o++) {
            const l = n[o],
              c = l.className,
              u = l.zIndex;
            let d = Math.max(l.startLineNumber, t) - t;
            const h = Math.min(l.endLineNumber, e) - t;
            r === c ? (d = Math.max(s + 1, d), s = Math.max(s, h)) : (r = c, s = h);
            for (let p = d; p <= s; p++) i[p].add(new Jsh(c, u, l.tooltip));
          }
          return i;
        }
      }, toh = class extends SZ {
        constructor(t) {
          super(t), this._widgets = {}, this._context = t;
          const e = this._context.configuration.options,
            n = e.get(151);
          this.domNode = I0(document.createElement("div")), this.domNode.setClassName("glyph-margin-widgets"), this.domNode.setPosition("absolute"), this.domNode.setTop(0), this._lineHeight = e.get(68), this._glyphMargin = e.get(59), this._glyphMarginLeft = n.glyphMarginLeft, this._glyphMarginWidth = n.glyphMarginWidth, this._glyphMarginDecorationLaneCount = n.glyphMarginDecorationLaneCount, this._managedDomNodes = [], this._decorationGlyphsToRender = [];
        }
        dispose() {
          this._managedDomNodes = [], this._decorationGlyphsToRender = [];
          for (const t of Object.values(this._widgets)) {
            const e = t.domNode.domNode;
            e.parentElement === this.domNode.domNode && e.remove();
          }
          this._widgets = {}, super.dispose();
        }
        getWidgets() {
          return Object.values(this._widgets);
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options,
            n = e.get(151);
          return this._lineHeight = e.get(68), this._glyphMargin = e.get(59), this._glyphMarginLeft = n.glyphMarginLeft, this._glyphMarginWidth = n.glyphMarginWidth, this._glyphMarginDecorationLaneCount = n.glyphMarginDecorationLaneCount, !0;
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
        addWidget(t) {
          const e = I0(t.getDomNode());
          this._widgets[t.getId()] = {
            widget: t,
            preference: t.getPosition(),
            domNode: e,
            renderInfo: null
          }, e.setPosition("absolute"), e.setDisplay("none"), e.setAttribute("widgetId", t.getId()), this.domNode.appendChild(e), this.setShouldRender();
        }
        setWidgetPosition(t, e) {
          const n = this._widgets[t.getId()];
          return n.preference.lane === e.lane && n.preference.zIndex === e.zIndex && zt.equalsRange(n.preference.range, e.range) ? !1 : (n.preference = e, this.setShouldRender(), !0);
        }
        removeWidget(t) {
          const e = t.getId();
          if (this._widgets[e]) {
            const i = this._widgets[e].domNode.domNode;
            delete this._widgets[e], i.remove(), this.setShouldRender();
          }
        }
        _collectDecorationBasedGlyphRenderRequest(t, e) {
          const n = t.visibleRange.startLineNumber,
            i = t.visibleRange.endLineNumber,
            r = t.getDecorationsInViewport();
          for (const s of r) {
            const o = s.options.glyphMarginClassName;
            if (!o) continue;
            const a = Math.max(s.range.startLineNumber, n),
              l = Math.min(s.range.endLineNumber, i),
              c = s.options.glyphMargin?.position ?? che.Center,
              u = s.options.zIndex ?? 0;
            for (let d = a; d <= l; d++) {
              const h = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new rr(d, 0)),
                p = this._context.viewModel.glyphLanes.getLanesAtLine(h.lineNumber).indexOf(c);
              e.push(new noh(d, p, u, o));
            }
          }
        }
        _collectWidgetBasedGlyphRenderRequest(t, e) {
          const n = t.visibleRange.startLineNumber,
            i = t.visibleRange.endLineNumber;
          for (const r of Object.values(this._widgets)) {
            const s = r.preference.range,
              {
                startLineNumber: o,
                endLineNumber: a
              } = this._context.viewModel.coordinatesConverter.convertModelRangeToViewRange(zt.lift(s));
            if (!o || !a || a < n || o > i) continue;
            const l = Math.max(o, n),
              c = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new rr(l, 0)),
              u = this._context.viewModel.glyphLanes.getLanesAtLine(c.lineNumber).indexOf(r.preference.lane);
            e.push(new ioh(l, u, r.preference.zIndex, r));
          }
        }
        _collectSortedGlyphRenderRequests(t) {
          const e = [];
          return this._collectDecorationBasedGlyphRenderRequest(t, e), this._collectWidgetBasedGlyphRenderRequest(t, e), e.sort((n, i) => n.lineNumber === i.lineNumber ? n.laneIndex === i.laneIndex ? n.zIndex === i.zIndex ? i.type === n.type ? n.type === 0 && i.type === 0 ? n.className < i.className ? -1 : 1 : 0 : i.type - n.type : i.zIndex - n.zIndex : n.laneIndex - i.laneIndex : n.lineNumber - i.lineNumber), e;
        }
        prepareRender(t) {
          if (!this._glyphMargin) {
            this._decorationGlyphsToRender = [];
            return;
          }
          for (const i of Object.values(this._widgets)) i.renderInfo = null;
          const e = new sAe(this._collectSortedGlyphRenderRequests(t)),
            n = [];
          for (; e.length > 0;) {
            const i = e.peek();
            if (!i) break;
            const r = e.takeWhile(o => o.lineNumber === i.lineNumber && o.laneIndex === i.laneIndex);
            if (!r || r.length === 0) break;
            const s = r[0];
            if (s.type === 0) {
              const o = [];
              for (const a of r) {
                if (a.zIndex !== s.zIndex || a.type !== s.type) break;
                (o.length === 0 || o[o.length - 1] !== a.className) && o.push(a.className);
              }
              n.push(s.accept(o.join(" ")));
            } else s.widget.renderInfo = {
              lineNumber: s.lineNumber,
              laneIndex: s.laneIndex
            };
          }
          this._decorationGlyphsToRender = n;
        }
        render(t) {
          if (!this._glyphMargin) {
            for (const n of Object.values(this._widgets)) n.domNode.setDisplay("none");
            for (; this._managedDomNodes.length > 0;) this._managedDomNodes.pop()?.domNode.remove();
            return;
          }
          const e = Math.round(this._glyphMarginWidth / this._glyphMarginDecorationLaneCount);
          for (const n of Object.values(this._widgets)) if (!n.renderInfo) n.domNode.setDisplay("none");else {
            const i = t.viewportData.relativeVerticalOffset[n.renderInfo.lineNumber - t.viewportData.startLineNumber],
              r = this._glyphMarginLeft + n.renderInfo.laneIndex * this._lineHeight;
            n.domNode.setDisplay("block"), n.domNode.setTop(i), n.domNode.setLeft(r), n.domNode.setWidth(e), n.domNode.setHeight(this._lineHeight);
          }
          for (let n = 0; n < this._decorationGlyphsToRender.length; n++) {
            const i = this._decorationGlyphsToRender[n],
              r = t.viewportData.relativeVerticalOffset[i.lineNumber - t.viewportData.startLineNumber],
              s = this._glyphMarginLeft + i.laneIndex * this._lineHeight;
            let o;
            n < this._managedDomNodes.length ? o = this._managedDomNodes[n] : (o = I0(document.createElement("div")), this._managedDomNodes.push(o), this.domNode.appendChild(o)), o.setClassName("cgmr codicon " + i.combinedClassName), o.setPosition("absolute"), o.setTop(r), o.setLeft(s), o.setWidth(e), o.setHeight(this._lineHeight);
          }
          for (; this._managedDomNodes.length > this._decorationGlyphsToRender.length;) this._managedDomNodes.pop()?.domNode.remove();
        }
      }, noh = class {
        constructor(t, e, n, i) {
          this.lineNumber = t, this.laneIndex = e, this.zIndex = n, this.className = i, this.type = 0;
        }
        accept(t) {
          return new roh(this.lineNumber, this.laneIndex, t);
        }
      }, ioh = class {
        constructor(t, e, n, i) {
          this.lineNumber = t, this.laneIndex = e, this.zIndex = n, this.widget = i, this.type = 1;
        }
      }, roh = class {
        constructor(t, e, n) {
          this.lineNumber = t, this.laneIndex = e, this.combinedClassName = n;
        }
      };
    }
  }),
  Np1 = L({
    "indentGuides.css"() {}
  });