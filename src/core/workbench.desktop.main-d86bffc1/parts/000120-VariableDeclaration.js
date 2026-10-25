var YXc,
  XXc,
  u5t,
  d5t,
  Als,
  yjg = W({
    "contentWidgets.js"() {
      "use strict";

      I(), Jt(), II(), OU(), YXc = class extends YW {
        constructor(e, t) {
          super(e), this._viewDomNode = t, this._widgets = {}, this.domNode = x_(document.createElement("div")), mve.write(this.domNode, 1), this.domNode.setClassName("contentWidgets"), this.domNode.setPosition("absolute"), this.domNode.setTop(0), this.overflowingContentWidgetsDomNode = x_(document.createElement("div")), mve.write(this.overflowingContentWidgetsDomNode, 2), this.overflowingContentWidgetsDomNode.setClassName("overflowingContentWidgets");
        }
        dispose() {
          super.dispose();
          for (const e of Object.values(this._widgets)) {
            const t = e.domNode.domNode;
            (t.parentElement === this.domNode.domNode || t.parentElement === this.overflowingContentWidgetsDomNode.domNode) && (t.remove(), t.removeAttribute("monaco-visible-content-widget"));
          }
          this._widgets = {};
        }
        onConfigurationChanged(e) {
          const t = Object.keys(this._widgets);
          for (const n of t) this._widgets[n].onConfigurationChanged(e);
          return !0;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onFlushed(e) {
          return !0;
        }
        onLineMappingChanged(e) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onLinesChanged(e) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onLinesDeleted(e) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onLinesInserted(e) {
          return this._updateAnchorsViewPositions(), !0;
        }
        onScrollChanged(e) {
          return !0;
        }
        onZonesChanged(e) {
          return !0;
        }
        _updateAnchorsViewPositions() {
          const e = Object.keys(this._widgets);
          for (const t of e) this._widgets[t].updateAnchorViewPosition();
        }
        addWidget(e) {
          const t = new XXc(this._context, this._viewDomNode, e);
          this._widgets[t.id] = t, t.allowEditorOverflow ? this.overflowingContentWidgetsDomNode.appendChild(t.domNode) : this.domNode.appendChild(t.domNode), this.setShouldRender();
        }
        setWidgetPosition(e, t, n, i, r) {
          this._widgets[e.getId()].setPosition(t, n, i, r), this.setShouldRender();
        }
        removeWidget(e) {
          const t = e.getId();
          if (this._widgets.hasOwnProperty(t)) {
            const n = this._widgets[t];
            delete this._widgets[t];
            const i = n.domNode.domNode;
            i.remove(), i.removeAttribute("monaco-visible-content-widget"), this.setShouldRender();
          }
        }
        shouldSuppressMouseDownOnWidget(e) {
          return this._widgets.hasOwnProperty(e) ? this._widgets[e].suppressMouseDown : !1;
        }
        onBeforeRender(e) {
          const t = Object.keys(this._widgets);
          for (const n of t) this._widgets[n].onBeforeRender(e);
        }
        prepareRender(e) {
          const t = Object.keys(this._widgets);
          for (const n of t) this._widgets[n].prepareRender(e);
        }
        render(e) {
          const t = Object.keys(this._widgets);
          for (const n of t) this._widgets[n].render(e);
        }
      }, XXc = class {
        constructor(e, t, n) {
          this._primaryAnchor = new u5t(null, null), this._secondaryAnchor = new u5t(null, null), this._context = e, this._viewDomNode = t, this._actual = n, this.domNode = x_(this._actual.getDomNode()), this.id = this._actual.getId(), this.allowEditorOverflow = this._actual.allowEditorOverflow || !1, this.suppressMouseDown = this._actual.suppressMouseDown || !1;
          const i = this._context.configuration.options,
            r = i.get(151);
          this._fixedOverflowWidgets = i.get(44), this._contentWidth = r.contentWidth, this._contentLeft = r.contentLeft, this._lineHeight = i.get(68), this._affinity = null, this._preference = [], this._cachedDomNodeOffsetWidth = -1, this._cachedDomNodeOffsetHeight = -1, this._maxWidth = this._getMaxWidth(), this._isVisible = !1, this._renderData = null, this.domNode.setPosition(this._fixedOverflowWidgets && this.allowEditorOverflow ? "fixed" : "absolute"), this.domNode.setDisplay("none"), this.domNode.setVisibility("hidden"), this.domNode.setAttribute("widgetId", this.id), this.domNode.setMaxWidth(this._maxWidth);
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options;
          if (this._lineHeight = t.get(68), e.hasChanged(151)) {
            const n = t.get(151);
            this._contentLeft = n.contentLeft, this._contentWidth = n.contentWidth, this._maxWidth = this._getMaxWidth();
          }
        }
        updateAnchorViewPosition() {
          this._setPosition(this._affinity, this._primaryAnchor.modelPosition, this._secondaryAnchor.modelPosition);
        }
        _setPosition(e, t, n) {
          this._affinity = e, this._primaryAnchor = i(t, this._context.viewModel, this._affinity), this._secondaryAnchor = i(n, this._context.viewModel, this._affinity);
          function i(r, s, o) {
            if (!r) return new u5t(null, null);
            const a = s.model.validatePosition(r);
            if (s.coordinatesConverter.modelPositionIsVisible(a)) {
              const c = s.coordinatesConverter.convertModelPositionToViewPosition(a, o ?? void 0);
              return new u5t(r, c);
            }
            return new u5t(r, null);
          }
        }
        _getMaxWidth() {
          const e = this.domNode.domNode.ownerDocument,
            t = e.defaultView;
          return this.allowEditorOverflow ? t?.innerWidth || e.documentElement.offsetWidth || e.body.offsetWidth : this._contentWidth;
        }
        setPosition(e, t, n, i) {
          this._setPosition(i, e, t), this._preference = n, this._primaryAnchor.viewPosition && this._preference && this._preference.length > 0 ? this.domNode.setDisplay("block") : this.domNode.setDisplay("none"), this._cachedDomNodeOffsetWidth = -1, this._cachedDomNodeOffsetHeight = -1;
        }
        _layoutBoxInViewport(e, t, n, i) {
          const r = e.top,
            s = r,
            o = e.top + e.height,
            a = i.viewportHeight - o,
            c = r - n,
            l = s >= n,
            u = o,
            h = a >= n;
          let p = e.left;
          return p + t > i.scrollLeft + i.viewportWidth && (p = i.scrollLeft + i.viewportWidth - t), p < i.scrollLeft && (p = i.scrollLeft), {
            fitsAbove: l,
            aboveTop: c,
            fitsBelow: h,
            belowTop: u,
            left: p
          };
        }
        _layoutHorizontalSegmentInPage(e, t, n, i) {
          const o = Math.max(15, t.left - i),
            a = Math.min(t.left + t.width + i, e.width - 15),
            l = this._viewDomNode.domNode.ownerDocument.defaultView;
          let u = t.left + n - (l?.scrollX ?? 0);
          if (u + i > a) {
            const h = u - (a - i);
            u -= h, n -= h;
          }
          if (u < o) {
            const h = u - o;
            u -= h, n -= h;
          }
          return [n, u];
        }
        _layoutBoxInPage(e, t, n, i) {
          const r = e.top - n,
            s = e.top + e.height,
            o = Nk(this._viewDomNode.domNode),
            a = this._viewDomNode.domNode.ownerDocument,
            c = a.defaultView,
            l = o.top + r - (c?.scrollY ?? 0),
            u = o.top + s - (c?.scrollY ?? 0),
            h = wV(a.body),
            [p, g] = this._layoutHorizontalSegmentInPage(h, o, e.left - i.scrollLeft + this._contentLeft, t),
            f = 22,
            v = 22,
            b = l >= f,
            y = u + n <= h.height - v;
          return this._fixedOverflowWidgets ? {
            fitsAbove: b,
            aboveTop: Math.max(l, f),
            fitsBelow: y,
            belowTop: u,
            left: g
          } : {
            fitsAbove: b,
            aboveTop: r,
            fitsBelow: y,
            belowTop: s,
            left: p
          };
        }
        _prepareRenderWidgetAtExactPositionOverflowing(e) {
          return new d5t(e.top, e.left + this._contentLeft);
        }
        _getAnchorsCoordinates(e) {
          const t = r(this._primaryAnchor.viewPosition, this._affinity, this._lineHeight),
            n = this._secondaryAnchor.viewPosition?.lineNumber === this._primaryAnchor.viewPosition?.lineNumber ? this._secondaryAnchor.viewPosition : null,
            i = r(n, this._affinity, this._lineHeight);
          return {
            primary: t,
            secondary: i
          };
          function r(s, o, a) {
            if (!s) return null;
            const c = e.visibleRangeForPosition(s);
            if (!c) return null;
            const l = s.column === 1 && o === 3 ? 0 : c.left,
              u = e.getVerticalOffsetForLineNumber(s.lineNumber) - e.scrollTop;
            return new Als(u, l, a);
          }
        }
        _reduceAnchorCoordinates(e, t, n) {
          if (!t) return e;
          const i = this._context.configuration.options.get(52);
          let r = t.left;
          return r < e.left ? r = Math.max(r, e.left - n + i.typicalFullwidthCharacterWidth) : r = Math.min(r, e.left + n - i.typicalFullwidthCharacterWidth), new Als(e.top, r, e.height);
        }
        _prepareRenderWidget(e) {
          if (!this._preference || this._preference.length === 0) return null;
          const {
            primary: t,
            secondary: n
          } = this._getAnchorsCoordinates(e);
          if (!t) return {
            kind: "offViewport",
            preserveFocus: this.domNode.domNode.contains(this.domNode.domNode.ownerDocument.activeElement)
          };
          if (this._cachedDomNodeOffsetWidth === -1 || this._cachedDomNodeOffsetHeight === -1) {
            let s = null;
            if (typeof this._actual.beforeRender == "function" && (s = xls(this._actual.beforeRender, this._actual)), s) this._cachedDomNodeOffsetWidth = s.width, this._cachedDomNodeOffsetHeight = s.height;else {
              const a = this.domNode.domNode.getBoundingClientRect();
              this._cachedDomNodeOffsetWidth = Math.round(a.width), this._cachedDomNodeOffsetHeight = Math.round(a.height);
            }
          }
          const i = this._reduceAnchorCoordinates(t, n, this._cachedDomNodeOffsetWidth);
          let r;
          this.allowEditorOverflow ? r = this._layoutBoxInPage(i, this._cachedDomNodeOffsetWidth, this._cachedDomNodeOffsetHeight, e) : r = this._layoutBoxInViewport(i, this._cachedDomNodeOffsetWidth, this._cachedDomNodeOffsetHeight, e);
          for (let s = 1; s <= 2; s++) for (const o of this._preference) if (o === 1) {
            if (!r) return null;
            if (s === 2 || r.fitsAbove) return {
              kind: "inViewport",
              coordinate: new d5t(r.aboveTop, r.left),
              position: 1
            };
          } else if (o === 2) {
            if (!r) return null;
            if (s === 2 || r.fitsBelow) return {
              kind: "inViewport",
              coordinate: new d5t(r.belowTop, r.left),
              position: 2
            };
          } else return this.allowEditorOverflow ? {
            kind: "inViewport",
            coordinate: this._prepareRenderWidgetAtExactPositionOverflowing(new d5t(i.top, i.left)),
            position: 0
          } : {
            kind: "inViewport",
            coordinate: new d5t(i.top, i.left),
            position: 0
          };
          return null;
        }
        onBeforeRender(e) {
          !this._primaryAnchor.viewPosition || !this._preference || this._primaryAnchor.viewPosition.lineNumber < e.startLineNumber || this._primaryAnchor.viewPosition.lineNumber > e.endLineNumber || this.domNode.setMaxWidth(this._maxWidth);
        }
        prepareRender(e) {
          this._renderData = this._prepareRenderWidget(e);
        }
        render(e) {
          if (!this._renderData || this._renderData.kind === "offViewport") {
            this._isVisible && (this.domNode.removeAttribute("monaco-visible-content-widget"), this._isVisible = !1, this._renderData?.kind === "offViewport" && this._renderData.preserveFocus ? this.domNode.setTop(-1e3) : this.domNode.setVisibility("hidden")), typeof this._actual.afterRender == "function" && xls(this._actual.afterRender, this._actual, null, null);
            return;
          }
          this.allowEditorOverflow ? (this.domNode.setTop(this._renderData.coordinate.top), this.domNode.setLeft(this._renderData.coordinate.left)) : (this.domNode.setTop(this._renderData.coordinate.top + e.scrollTop - e.bigNumbersDelta), this.domNode.setLeft(this._renderData.coordinate.left)), this._isVisible || (this.domNode.setVisibility("inherit"), this.domNode.setAttribute("monaco-visible-content-widget", "true"), this._isVisible = !0), typeof this._actual.afterRender == "function" && xls(this._actual.afterRender, this._actual, this._renderData.position, this._renderData.coordinate);
        }
      }, u5t = class {
        constructor(e, t) {
          this.modelPosition = e, this.viewPosition = t;
        }
      }, d5t = class {
        constructor(e, t) {
          this.top = e, this.left = t, this._coordinateBrand = void 0;
        }
      }, Als = class {
        constructor(e, t, n) {
          this.top = e, this.left = t, this.height = n, this._anchorCoordinateBrand = void 0;
        }
      };
    }
  }),
  Sjg = W({
    "currentLineHighlight.css"() {}
  }),
  r6e,
  rXe = W({
    "dynamicViewOverlay.js"() {
      "use strict";

      I(), Pft(), r6e = class extends eXe {};
    }
  }),
  Rls,
  ZXc,
  QXc,
  kjg = W({
    "currentLineHighlight.js"() {
      "use strict";

      I(), Sjg(), rXe(), RV(), br(), us(), vf(), yC(), ya(), Rls = class extends r6e {
        constructor(e) {
          super(), this._context = e;
          const t = this._context.configuration.options,
            n = t.get(151);
          this._renderLineHighlight = t.get(101), this._renderLineHighlightOnlyWhenFocus = t.get(102), this._wordWrap = n.isViewportWrapping, this._contentLeft = n.contentLeft, this._contentWidth = n.contentWidth, this._selectionIsEmpty = !0, this._focused = !1, this._cursorLineNumbers = [1], this._selections = [new Ja(1, 1, 1, 1)], this._renderData = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), super.dispose();
        }
        _readFromSelections() {
          let e = !1;
          const t = new Set();
          for (const r of this._selections) t.add(r.positionLineNumber);
          const n = Array.from(t);
          n.sort((r, s) => r - s), nh(this._cursorLineNumbers, n) || (this._cursorLineNumbers = n, e = !0);
          const i = this._selections.every(r => r.isEmpty());
          return this._selectionIsEmpty !== i && (this._selectionIsEmpty = i, e = !0), e;
        }
        onThemeChanged(e) {
          return this._readFromSelections();
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options,
            n = t.get(151);
          return this._renderLineHighlight = t.get(101), this._renderLineHighlightOnlyWhenFocus = t.get(102), this._wordWrap = n.isViewportWrapping, this._contentLeft = n.contentLeft, this._contentWidth = n.contentWidth, !0;
        }
        onCursorStateChanged(e) {
          return this._selections = e.selections, this._readFromSelections();
        }
        onFlushed(e) {
          return !0;
        }
        onLinesDeleted(e) {
          return !0;
        }
        onLinesInserted(e) {
          return !0;
        }
        onScrollChanged(e) {
          return e.scrollWidthChanged || e.scrollTopChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        onFocusChanged(e) {
          return this._renderLineHighlightOnlyWhenFocus ? (this._focused = e.isFocused, !0) : !1;
        }
        prepareRender(e) {
          if (!this._shouldRenderThis()) {
            this._renderData = null;
            return;
          }
          const t = e.visibleRange.startLineNumber,
            n = e.visibleRange.endLineNumber,
            i = [];
          for (let s = t; s <= n; s++) {
            const o = s - t;
            i[o] = "";
          }
          if (this._wordWrap) {
            const s = this._renderOne(e, !1);
            for (const o of this._cursorLineNumbers) {
              const a = this._context.viewModel.coordinatesConverter,
                c = a.convertViewPositionToModelPosition(new Yn(o, 1)).lineNumber,
                l = a.convertModelPositionToViewPosition(new Yn(c, 1)).lineNumber,
                u = a.convertModelPositionToViewPosition(new Yn(c, this._context.viewModel.model.getLineMaxColumn(c))).lineNumber,
                h = Math.max(l, t),
                p = Math.min(u, n);
              for (let g = h; g <= p; g++) {
                const f = g - t;
                i[f] = s;
              }
            }
          }
          const r = this._renderOne(e, !0);
          for (const s of this._cursorLineNumbers) {
            if (s < t || s > n) continue;
            const o = s - t;
            i[o] = r;
          }
          this._renderData = i;
        }
        render(e, t) {
          if (!this._renderData) return "";
          const n = t - e;
          return n >= this._renderData.length ? "" : this._renderData[n];
        }
        _shouldRenderInMargin() {
          return (this._renderLineHighlight === "gutter" || this._renderLineHighlight === "all") && (!this._renderLineHighlightOnlyWhenFocus || this._focused);
        }
        _shouldRenderInContent() {
          return (this._renderLineHighlight === "line" || this._renderLineHighlight === "all") && this._selectionIsEmpty && (!this._renderLineHighlightOnlyWhenFocus || this._focused);
        }
      }, ZXc = class extends Rls {
        _renderOne(e, t) {
          return `<div class="${"current-line" + (this._shouldRenderInMargin() ? " current-line-both" : "") + (t ? " current-line-exact" : "")}" style="width:${Math.max(e.scrollWidth, this._contentWidth)}px;"></div>`;
        }
        _shouldRenderThis() {
          return this._shouldRenderInContent();
        }
        _shouldRenderOther() {
          return this._shouldRenderInMargin();
        }
      }, QXc = class extends Rls {
        _renderOne(e, t) {
          return `<div class="${"current-line" + (this._shouldRenderInMargin() ? " current-line-margin" : "") + (this._shouldRenderOther() ? " current-line-margin-both" : "") + (this._shouldRenderInMargin() && t ? " current-line-exact-margin" : "")}" style="width:${this._contentLeft}px"></div>`;
        }
        _shouldRenderThis() {
          return !0;
        }
        _shouldRenderOther() {
          return this._shouldRenderInContent();
        }
      }, yx((e, t) => {
        const n = e.getColor(Swi);
        if (n && (t.addRule(`.monaco-editor .view-overlays .current-line { background-color: ${n}; }`), t.addRule(`.monaco-editor .margin-view-overlays .current-line-margin { background-color: ${n}; border: none; }`)), !n || n.isTransparent() || e.defines(qos)) {
          const i = e.getColor(qos);
          i && (t.addRule(`.monaco-editor .view-overlays .current-line-exact { border: 2px solid ${i}; }`), t.addRule(`.monaco-editor .margin-view-overlays .current-line-exact-margin { border: 2px solid ${i}; }`), ase(e.type) && (t.addRule(".monaco-editor .view-overlays .current-line-exact { border-width: 1px; }"), t.addRule(".monaco-editor .margin-view-overlays .current-line-exact-margin { border-width: 1px; }")));
        }
      });
    }
  }),
  wjg = W({
    "decorations.css"() {}
  }),
  JXc,
  Cjg = W({
    "decorations.js"() {
      "use strict";

      I(), wjg(), rXe(), r5t(), rr(), JXc = class extends r6e {
        constructor(e) {
          super(), this._context = e;
          const t = this._context.configuration.options;
          this._typicalHalfwidthCharacterWidth = t.get(52).typicalHalfwidthCharacterWidth, this._renderResult = null, this._context.addEventHandler(this);
        }
        dispose() {
          this._context.removeEventHandler(this), this._renderResult = null, super.dispose();
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options;
          return this._typicalHalfwidthCharacterWidth = t.get(52).typicalHalfwidthCharacterWidth, !0;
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
          return e.scrollTopChanged || e.scrollWidthChanged;
        }
        onZonesChanged(e) {
          return !0;
        }
        prepareRender(e) {
          const t = e.getDecorationsInViewport();
          let n = [],
            i = 0;
          for (let a = 0, c = t.length; a < c; a++) {
            const l = t[a];
            l.options.className && (n[i++] = l);
          }
          n = n.sort((a, c) => {
            if (a.options.zIndex < c.options.zIndex) return -1;
            if (a.options.zIndex > c.options.zIndex) return 1;
            const l = a.options.className,
              u = c.options.className;
            return l < u ? -1 : l > u ? 1 : _t.compareRangesUsingStarts(a.range, c.range);
          });
          const r = e.visibleRange.startLineNumber,
            s = e.visibleRange.endLineNumber,
            o = [];
          for (let a = r; a <= s; a++) {
            const c = a - r;
            o[c] = "";
          }
          this._renderWholeLineDecorations(e, n, o), this._renderNormalDecorations(e, n, o), this._renderResult = o;
        }
        _renderWholeLineDecorations(e, t, n) {
          const i = e.visibleRange.startLineNumber,
            r = e.visibleRange.endLineNumber;
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            if (!a.options.isWholeLine) continue;
            const c = '<div class="cdr ' + a.options.className + '" style="left:0;width:100%;"></div>',
              l = Math.max(a.range.startLineNumber, i),
              u = Math.min(a.range.endLineNumber, r);
            for (let h = l; h <= u; h++) {
              const p = h - i;
              n[p] += c;
            }
          }
        }
        _renderNormalDecorations(e, t, n) {
          const i = e.visibleRange.startLineNumber;
          let r = null,
            s = !1,
            o = null,
            a = !1;
          for (let c = 0, l = t.length; c < l; c++) {
            const u = t[c];
            if (u.options.isWholeLine) continue;
            const h = u.options.className,
              p = !!u.options.showIfCollapsed;
            let g = u.range;
            if (p && g.endColumn === 1 && g.endLineNumber !== g.startLineNumber && (g = new _t(g.startLineNumber, g.startColumn, g.endLineNumber - 1, this._context.viewModel.getLineMaxColumn(g.endLineNumber - 1))), r === h && s === p && _t.areIntersectingOrTouching(o, g)) {
              o = _t.plusRange(o, g);
              continue;
            }
            r !== null && this._renderNormalDecoration(e, o, r, a, s, i, n), r = h, s = p, o = g, a = u.options.shouldFillLineOnLineBreak ?? !1;
          }
          r !== null && this._renderNormalDecoration(e, o, r, a, s, i, n);
        }
        _renderNormalDecoration(e, t, n, i, r, s, o) {
          const a = e.linesVisibleRangesForRange(t, n === "findMatch");
          if (a) for (let c = 0, l = a.length; c < l; c++) {
            const u = a[c];
            if (u.outsideRenderedLine) continue;
            const h = u.lineNumber - s;
            if (r && u.ranges.length === 1) {
              const p = u.ranges[0];
              if (p.width < this._typicalHalfwidthCharacterWidth) {
                const g = Math.round(p.left + p.width / 2),
                  f = Math.max(0, Math.round(g - this._typicalHalfwidthCharacterWidth / 2));
                u.ranges[0] = new MCi(f, this._typicalHalfwidthCharacterWidth);
              }
            }
            for (let p = 0, g = u.ranges.length; p < g; p++) {
              const f = i && u.continuesOnNextLine && g === 1,
                v = u.ranges[p],
                b = '<div class="cdr ' + n + '" style="left:' + String(v.left) + "px;width:" + (f ? "100%;" : String(v.width) + "px;") + '"></div>';
              o[h] += b;
            }
          }
        }
        render(e, t) {
          if (!this._renderResult) return "";
          const n = t - e;
          return n < 0 || n >= this._renderResult.length ? "" : this._renderResult[n];
        }
      };
    }
  }),
  eZc,
  Tjg = W({
    "editorScrollbar.js"() {
      "use strict";

      I(), Jt(), II(), kx(), OU(), us(), eZc = class extends YW {
        constructor(e, t, n, i) {
          super(e);
          const r = this._context.configuration.options,
            s = r.get(108),
            o = r.get(76),
            a = r.get(42),
            c = r.get(111),
            l = {
              listenOnDomNode: n.domNode,
              className: "editor-scrollable " + Gbn(e.theme.type),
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
              scrollPredominantAxis: c,
              scrollByPage: s.scrollByPage
            };
          this.scrollbar = this._register(new a5t(t.domNode, l, this._context.viewLayout.getScrollable())), mve.write(this.scrollbar.getDomNode(), 6), this.scrollbarDomNode = x_(this.scrollbar.getDomNode()), this.scrollbarDomNode.setPosition("absolute"), this._setLayout();
          const u = (h, p, g) => {
            const f = {};
            if (p) {
              const v = h.scrollTop;
              v && (f.scrollTop = this._context.viewLayout.getCurrentScrollTop() + v, h.scrollTop = 0);
            }
            if (g) {
              const v = h.scrollLeft;
              v && (f.scrollLeft = this._context.viewLayout.getCurrentScrollLeft() + v, h.scrollLeft = 0);
            }
            this._context.viewModel.viewLayout.setScrollPosition(f, 1);
          };
          this._register(Yt(n.domNode, "scroll", h => u(n.domNode, !0, !0))), this._register(Yt(t.domNode, "scroll", h => u(t.domNode, !0, !1))), this._register(Yt(i.domNode, "scroll", h => u(i.domNode, !0, !1))), this._register(Yt(this.scrollbarDomNode.domNode, "scroll", h => u(this.scrollbarDomNode.domNode, !0, !1)));
        }
        dispose() {
          super.dispose();
        }
        _setLayout() {
          const e = this._context.configuration.options,
            t = e.get(151);
          this.scrollbarDomNode.setLeft(t.contentLeft), e.get(74).side === "right" ? this.scrollbarDomNode.setWidth(t.contentWidth + t.minimap.minimapWidth) : this.scrollbarDomNode.setWidth(t.contentWidth), this.scrollbarDomNode.setHeight(t.height);
        }
        getOverviewRulerLayoutInfo() {
          return this.scrollbar.getOverviewRulerLayoutInfo();
        }
        getDomNode() {
          return this.scrollbarDomNode;
        }
        delegateVerticalScrollbarPointerDown(e) {
          this.scrollbar.delegateVerticalScrollbarPointerDown(e);
        }
        delegateScrollFromMouseWheelEvent(e) {
          this.scrollbar.delegateScrollFromMouseWheelEvent(e);
        }
        onConfigurationChanged(e) {
          if (e.hasChanged(108) || e.hasChanged(76) || e.hasChanged(42)) {
            const t = this._context.configuration.options,
              n = t.get(108),
              i = t.get(76),
              r = t.get(42),
              s = t.get(111),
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
          return e.hasChanged(151) && this._setLayout(), !0;
        }
        onScrollChanged(e) {
          return !0;
        }
        onThemeChanged(e) {
          return this.scrollbar.updateClassName("editor-scrollable " + Gbn(this._context.theme.type)), !0;
        }
        prepareRender(e) {}
        render(e) {
          this.scrollbar.renderNow();
        }
      };
    }
  }),
  Ejg = W({
    "glyphMargin.css"() {}
  }),
  zCi,
  tZc,
  nZc,
  Mls,
  iZc,
  rZc,
  sZc,
  oZc,
  Dls = W({
    "glyphMargin.js"() {
      "use strict";

      I(), II(), br(), Ejg(), rXe(), OU(), ya(), rr(), Ab(), zCi = class {
        constructor(e, t, n, i, r) {
          this.startLineNumber = e, this.endLineNumber = t, this.className = n, this.tooltip = i, this._decorationToRenderBrand = void 0, this.zIndex = r ?? 0;
        }
      }, tZc = class {
        constructor(e, t, n) {
          this.className = e, this.zIndex = t, this.tooltip = n;
        }
      }, nZc = class {
        constructor() {
          this.decorations = [];
        }
        add(e) {
          this.decorations.push(e);
        }
        getDecorations() {
          return this.decorations;
        }
      }, Mls = class extends r6e {
        _render(e, t, n) {
          const i = [];
          for (let o = e; o <= t; o++) {
            const a = o - e;
            i[a] = new nZc();
          }
          if (n.length === 0) return i;
          n.sort((o, a) => o.className === a.className ? o.startLineNumber === a.startLineNumber ? o.endLineNumber - a.endLineNumber : o.startLineNumber - a.startLineNumber : o.className < a.className ? -1 : 1);
          let r = null,
            s = 0;
          for (let o = 0, a = n.length; o < a; o++) {
            const c = n[o],
              l = c.className,
              u = c.zIndex;
            let h = Math.max(c.startLineNumber, e) - e;
            const p = Math.min(c.endLineNumber, t) - e;
            r === l ? (h = Math.max(s + 1, h), s = Math.max(s, p)) : (r = l, s = p);
            for (let g = h; g <= s; g++) i[g].add(new tZc(l, u, c.tooltip));
          }
          return i;
        }
      }, iZc = class extends YW {
        constructor(e) {
          super(e), this._widgets = {}, this._context = e;
          const t = this._context.configuration.options,
            n = t.get(151);
          this.domNode = x_(document.createElement("div")), this.domNode.setClassName("glyph-margin-widgets"), this.domNode.setPosition("absolute"), this.domNode.setTop(0), this._lineHeight = t.get(68), this._glyphMargin = t.get(59), this._glyphMarginLeft = n.glyphMarginLeft, this._glyphMarginWidth = n.glyphMarginWidth, this._glyphMarginDecorationLaneCount = n.glyphMarginDecorationLaneCount, this._managedDomNodes = [], this._decorationGlyphsToRender = [];
        }
        dispose() {
          this._managedDomNodes = [], this._decorationGlyphsToRender = [];
          for (const e of Object.values(this._widgets)) {
            const t = e.domNode.domNode;
            t.parentElement === this.domNode.domNode && t.remove();
          }
          this._widgets = {}, super.dispose();
        }
        getWidgets() {
          return Object.values(this._widgets);
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options,
            n = t.get(151);
          return this._lineHeight = t.get(68), this._glyphMargin = t.get(59), this._glyphMarginLeft = n.glyphMarginLeft, this._glyphMarginWidth = n.glyphMarginWidth, this._glyphMarginDecorationLaneCount = n.glyphMarginDecorationLaneCount, !0;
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
        addWidget(e) {
          const t = x_(e.getDomNode());
          this._widgets[e.getId()] = {
            widget: e,
            preference: e.getPosition(),
            domNode: t,
            renderInfo: null
          }, t.setPosition("absolute"), t.setDisplay("none"), t.setAttribute("widgetId", e.getId()), this.domNode.appendChild(t), this.setShouldRender();
        }
        setWidgetPosition(e, t) {
          const n = this._widgets[e.getId()];
          return n.preference.lane === t.lane && n.preference.zIndex === t.zIndex && _t.equalsRange(n.preference.range, t.range) ? !1 : (n.preference = t, this.setShouldRender(), !0);
        }
        removeWidget(e) {
          const t = e.getId();
          if (this._widgets[t]) {
            const i = this._widgets[t].domNode.domNode;
            delete this._widgets[t], i.remove(), this.setShouldRender();
          }
        }
        _collectDecorationBasedGlyphRenderRequest(e, t) {
          const n = e.visibleRange.startLineNumber,
            i = e.visibleRange.endLineNumber,
            r = e.getDecorationsInViewport();
          for (const s of r) {
            const o = s.options.glyphMarginClassName;
            if (!o) continue;
            const a = Math.max(s.range.startLineNumber, n),
              c = Math.min(s.range.endLineNumber, i),
              l = s.options.glyphMargin?.position ?? MU.Center,
              u = s.options.zIndex ?? 0;
            for (let h = a; h <= c; h++) {
              const p = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new Yn(h, 0)),
                g = this._context.viewModel.glyphLanes.getLanesAtLine(p.lineNumber).indexOf(l);
              t.push(new rZc(h, g, u, o));
            }
          }
        }
        _collectWidgetBasedGlyphRenderRequest(e, t) {
          const n = e.visibleRange.startLineNumber,
            i = e.visibleRange.endLineNumber;
          for (const r of Object.values(this._widgets)) {
            const s = r.preference.range,
              {
                startLineNumber: o,
                endLineNumber: a
              } = this._context.viewModel.coordinatesConverter.convertModelRangeToViewRange(_t.lift(s));
            if (!o || !a || a < n || o > i) continue;
            const c = Math.max(o, n),
              l = this._context.viewModel.coordinatesConverter.convertViewPositionToModelPosition(new Yn(c, 0)),
              u = this._context.viewModel.glyphLanes.getLanesAtLine(l.lineNumber).indexOf(r.preference.lane);
            t.push(new sZc(c, u, r.preference.zIndex, r));
          }
        }
        _collectSortedGlyphRenderRequests(e) {
          const t = [];
          return this._collectDecorationBasedGlyphRenderRequest(e, t), this._collectWidgetBasedGlyphRenderRequest(e, t), t.sort((n, i) => n.lineNumber === i.lineNumber ? n.laneIndex === i.laneIndex ? n.zIndex === i.zIndex ? i.type === n.type ? n.type === 0 && i.type === 0 ? n.className < i.className ? -1 : 1 : 0 : i.type - n.type : i.zIndex - n.zIndex : n.laneIndex - i.laneIndex : n.lineNumber - i.lineNumber), t;
        }
        prepareRender(e) {
          if (!this._glyphMargin) {
            this._decorationGlyphsToRender = [];
            return;
          }
          for (const i of Object.values(this._widgets)) i.renderInfo = null;
          const t = new Nfe(this._collectSortedGlyphRenderRequests(e)),
            n = [];
          for (; t.length > 0;) {
            const i = t.peek();
            if (!i) break;
            const r = t.takeWhile(o => o.lineNumber === i.lineNumber && o.laneIndex === i.laneIndex);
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
        render(e) {
          if (!this._glyphMargin) {
            for (const n of Object.values(this._widgets)) n.domNode.setDisplay("none");
            for (; this._managedDomNodes.length > 0;) this._managedDomNodes.pop()?.domNode.remove();
            return;
          }
          const t = Math.round(this._glyphMarginWidth / this._glyphMarginDecorationLaneCount);
          for (const n of Object.values(this._widgets)) if (!n.renderInfo) n.domNode.setDisplay("none");else {
            const i = e.viewportData.relativeVerticalOffset[n.renderInfo.lineNumber - e.viewportData.startLineNumber],
              r = this._glyphMarginLeft + n.renderInfo.laneIndex * this._lineHeight;
            n.domNode.setDisplay("block"), n.domNode.setTop(i), n.domNode.setLeft(r), n.domNode.setWidth(t), n.domNode.setHeight(this._lineHeight);
          }
          for (let n = 0; n < this._decorationGlyphsToRender.length; n++) {
            const i = this._decorationGlyphsToRender[n],
              r = e.viewportData.relativeVerticalOffset[i.lineNumber - e.viewportData.startLineNumber],
              s = this._glyphMarginLeft + i.laneIndex * this._lineHeight;
            let o;
            n < this._managedDomNodes.length ? o = this._managedDomNodes[n] : (o = x_(document.createElement("div")), this._managedDomNodes.push(o), this.domNode.appendChild(o)), o.setClassName("cgmr codicon " + i.combinedClassName), o.setPosition("absolute"), o.setTop(r), o.setLeft(s), o.setWidth(t), o.setHeight(this._lineHeight);
          }
          for (; this._managedDomNodes.length > this._decorationGlyphsToRender.length;) this._managedDomNodes.pop()?.domNode.remove();
        }
      }, rZc = class {
        constructor(e, t, n, i) {
          this.lineNumber = e, this.laneIndex = t, this.zIndex = n, this.className = i, this.type = 0;
        }
        accept(e) {
          return new oZc(this.lineNumber, this.laneIndex, e);
        }
      }, sZc = class {
        constructor(e, t, n, i) {
          this.lineNumber = e, this.laneIndex = t, this.zIndex = n, this.widget = i, this.type = 1;
        }
      }, oZc = class {
        constructor(e, t, n) {
          this.lineNumber = e, this.laneIndex = t, this.combinedClassName = n;
        }
      };
    }
  }),
  Ijg = W({
    "indentGuides.css"() {}
  });