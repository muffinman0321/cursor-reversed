var r0e = W({
    "trustedTypes.js"() {
      "use strict";

      I(), ii();
    }
  }),
  wls,
  Cls,
  qCi,
  GXc,
  Tls = W({
    "viewLayer.js"() {
      "use strict";

      I(), II(), r0e(), ii(), HCe(), wls = class {
        constructor(e) {
          this._lineFactory = e, this._set(1, []);
        }
        flush() {
          this._set(1, []);
        }
        _set(e, t) {
          this._lines = t, this._rendLineNumberStart = e;
        }
        _get() {
          return {
            rendLineNumberStart: this._rendLineNumberStart,
            lines: this._lines
          };
        }
        getStartLineNumber() {
          return this._rendLineNumberStart;
        }
        getEndLineNumber() {
          return this._rendLineNumberStart + this._lines.length - 1;
        }
        getCount() {
          return this._lines.length;
        }
        getLine(e) {
          const t = e - this._rendLineNumberStart;
          if (t < 0 || t >= this._lines.length) throw new ld("Illegal value for lineNumber");
          return this._lines[t];
        }
        onLinesDeleted(e, t) {
          if (this.getCount() === 0) return null;
          const n = this.getStartLineNumber(),
            i = this.getEndLineNumber();
          if (t < n) {
            const a = t - e + 1;
            return this._rendLineNumberStart -= a, null;
          }
          if (e > i) return null;
          let r = 0,
            s = 0;
          for (let a = n; a <= i; a++) {
            const c = a - this._rendLineNumberStart;
            e <= a && a <= t && (s === 0 ? (r = c, s = 1) : s++);
          }
          if (e < n) {
            let a = 0;
            t < n ? a = t - e + 1 : a = n - e, this._rendLineNumberStart -= a;
          }
          return this._lines.splice(r, s);
        }
        onLinesChanged(e, t) {
          const n = e + t - 1;
          if (this.getCount() === 0) return !1;
          const i = this.getStartLineNumber(),
            r = this.getEndLineNumber();
          let s = !1;
          for (let o = e; o <= n; o++) o >= i && o <= r && (this._lines[o - this._rendLineNumberStart].onContentChanged(), s = !0);
          return s;
        }
        onLinesInserted(e, t) {
          if (this.getCount() === 0) return null;
          const n = t - e + 1,
            i = this.getStartLineNumber(),
            r = this.getEndLineNumber();
          if (e <= i) return this._rendLineNumberStart += n, null;
          if (e > r) return null;
          if (n + e > r) return this._lines.splice(e - this._rendLineNumberStart, r - e + 1);
          const s = [];
          for (let u = 0; u < n; u++) s[u] = this._lineFactory.createLine();
          const o = e - this._rendLineNumberStart,
            a = this._lines.slice(0, o),
            c = this._lines.slice(o, this._lines.length - n),
            l = this._lines.slice(this._lines.length - n, this._lines.length);
          return this._lines = a.concat(s).concat(c), l;
        }
        onTokensChanged(e) {
          if (this.getCount() === 0) return !1;
          const t = this.getStartLineNumber(),
            n = this.getEndLineNumber();
          let i = !1;
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r];
            if (o.toLineNumber < t || o.fromLineNumber > n) continue;
            const a = Math.max(t, o.fromLineNumber),
              c = Math.min(n, o.toLineNumber);
            for (let l = a; l <= c; l++) {
              const u = l - this._rendLineNumberStart;
              this._lines[u].onTokensChanged(), i = !0;
            }
          }
          return i;
        }
      }, Cls = class {
        constructor(e) {
          this._lineFactory = e, this.domNode = this._createDomNode(), this._linesCollection = new wls(this._lineFactory);
        }
        _createDomNode() {
          const e = x_(document.createElement("div"));
          return e.setClassName("view-layer"), e.setPosition("absolute"), e.domNode.setAttribute("role", "presentation"), e.domNode.setAttribute("aria-hidden", "true"), e;
        }
        onConfigurationChanged(e) {
          return !!e.hasChanged(151);
        }
        onFlushed(e, t) {
          if (t) {
            const n = this._linesCollection.getStartLineNumber(),
              i = this._linesCollection.getEndLineNumber();
            for (let r = n; r <= i; r++) this._linesCollection.getLine(r).getDomNode()?.remove();
          }
          return this._linesCollection.flush(), !0;
        }
        onLinesChanged(e) {
          return this._linesCollection.onLinesChanged(e.fromLineNumber, e.count);
        }
        onLinesDeleted(e) {
          const t = this._linesCollection.onLinesDeleted(e.fromLineNumber, e.toLineNumber);
          if (t) for (let n = 0, i = t.length; n < i; n++) t[n].getDomNode()?.remove();
          return !0;
        }
        onLinesInserted(e) {
          const t = this._linesCollection.onLinesInserted(e.fromLineNumber, e.toLineNumber);
          if (t) for (let n = 0, i = t.length; n < i; n++) t[n].getDomNode()?.remove();
          return !0;
        }
        onScrollChanged(e) {
          return e.scrollTopChanged;
        }
        onTokensChanged(e) {
          return this._linesCollection.onTokensChanged(e.ranges);
        }
        onZonesChanged(e) {
          return !0;
        }
        getStartLineNumber() {
          return this._linesCollection.getStartLineNumber();
        }
        getEndLineNumber() {
          return this._linesCollection.getEndLineNumber();
        }
        getVisibleLine(e) {
          return this._linesCollection.getLine(e);
        }
        renderLines(e) {
          const t = this._linesCollection._get(),
            n = new GXc(this.domNode.domNode, this._lineFactory, e),
            i = {
              rendLineNumberStart: t.rendLineNumberStart,
              lines: t.lines,
              linesLength: t.lines.length
            },
            r = n.render(i, e.startLineNumber, e.endLineNumber, e.relativeVerticalOffset);
          this._linesCollection._set(r.rendLineNumberStart, r.lines);
        }
      }, qCi = class Lan {
        constructor(t, n, i) {
          this._domNode = t, this._lineFactory = n, this._viewportData = i;
        }
        render(t, n, i, r) {
          const s = {
            rendLineNumberStart: t.rendLineNumberStart,
            lines: t.lines.slice(0),
            linesLength: t.linesLength
          };
          if (s.rendLineNumberStart + s.linesLength - 1 < n || i < s.rendLineNumberStart) {
            s.rendLineNumberStart = n, s.linesLength = i - n + 1, s.lines = [];
            for (let o = n; o <= i; o++) s.lines[o - n] = this._lineFactory.createLine();
            return this._finishRendering(s, !0, r), s;
          }
          if (this._renderUntouchedLines(s, Math.max(n - s.rendLineNumberStart, 0), Math.min(i - s.rendLineNumberStart, s.linesLength - 1), r, n), s.rendLineNumberStart > n) {
            const o = n,
              a = Math.min(i, s.rendLineNumberStart - 1);
            o <= a && (this._insertLinesBefore(s, o, a, r, n), s.linesLength += a - o + 1);
          } else if (s.rendLineNumberStart < n) {
            const o = Math.min(s.linesLength, n - s.rendLineNumberStart);
            o > 0 && (this._removeLinesBefore(s, o), s.linesLength -= o);
          }
          if (s.rendLineNumberStart = n, s.rendLineNumberStart + s.linesLength - 1 < i) {
            const o = s.rendLineNumberStart + s.linesLength,
              a = i;
            o <= a && (this._insertLinesAfter(s, o, a, r, n), s.linesLength += a - o + 1);
          } else if (s.rendLineNumberStart + s.linesLength - 1 > i) {
            const o = Math.max(0, i - s.rendLineNumberStart + 1),
              c = s.linesLength - 1 - o + 1;
            c > 0 && (this._removeLinesAfter(s, c), s.linesLength -= c);
          }
          return this._finishRendering(s, !1, r), s;
        }
        _renderUntouchedLines(t, n, i, r, s) {
          const o = t.rendLineNumberStart,
            a = t.lines;
          for (let c = n; c <= i; c++) {
            const l = o + c;
            a[c].layoutLine(l, r[l - s], this._viewportData.lineHeight);
          }
        }
        _insertLinesBefore(t, n, i, r, s) {
          const o = [];
          let a = 0;
          for (let c = n; c <= i; c++) o[a++] = this._lineFactory.createLine();
          t.lines = o.concat(t.lines);
        }
        _removeLinesBefore(t, n) {
          for (let i = 0; i < n; i++) t.lines[i].getDomNode()?.remove();
          t.lines.splice(0, n);
        }
        _insertLinesAfter(t, n, i, r, s) {
          const o = [];
          let a = 0;
          for (let c = n; c <= i; c++) o[a++] = this._lineFactory.createLine();
          t.lines = t.lines.concat(o);
        }
        _removeLinesAfter(t, n) {
          const i = t.linesLength - n;
          for (let r = 0; r < n; r++) t.lines[i + r].getDomNode()?.remove();
          t.lines.splice(i, n);
        }
        _finishRenderingNewLines(t, n, i, r) {
          Lan._ttPolicy && (i = Lan._ttPolicy.createHTML(i));
          const s = this._domNode.lastChild;
          n || !s ? this._domNode.innerHTML = i : s.insertAdjacentHTML("afterend", i);
          let o = this._domNode.lastChild;
          for (let a = t.linesLength - 1; a >= 0; a--) {
            const c = t.lines[a];
            r[a] && (c.setDomNode(o), o = o.previousSibling);
          }
        }
        _finishRenderingInvalidLines(t, n, i) {
          const r = document.createElement("div");
          Lan._ttPolicy && (n = Lan._ttPolicy.createHTML(n)), r.innerHTML = n;
          for (let s = 0; s < t.linesLength; s++) {
            const o = t.lines[s];
            if (i[s]) {
              const a = r.firstChild,
                c = o.getDomNode();
              c.parentNode.replaceChild(a, c), o.setDomNode(a);
            }
          }
        }
        _finishRendering(t, n, i) {
          const r = Lan._sb,
            s = t.linesLength,
            o = t.lines,
            a = t.rendLineNumberStart,
            c = [];
          {
            r.reset();
            let l = !1;
            for (let u = 0; u < s; u++) {
              const h = o[u];
              c[u] = !1, !(h.getDomNode() || !h.renderLine(u + a, i[u], this._viewportData.lineHeight, this._viewportData, r)) && (c[u] = !0, l = !0);
            }
            l && this._finishRenderingNewLines(t, n, r.build(), c);
          }
          {
            r.reset();
            let l = !1;
            const u = [];
            for (let h = 0; h < s; h++) {
              const p = o[h];
              u[h] = !1, !(c[h] || !p.renderLine(h + a, i[h], this._viewportData.lineHeight, this._viewportData, r)) && (u[h] = !0, l = !0);
            }
            l && this._finishRenderingInvalidLines(t, r.build(), u);
          }
        }
      }, qCi._ttPolicy = i0e("editorViewLayer", {
        createHTML: e => e
      }), qCi._sb = new Jfe(1e5), GXc = qCi;
    }
  }),
  Els,
  jXc,
  VXc,
  qXc,
  vjg = W({
    "viewOverlays.js"() {
      "use strict";

      I(), II(), NY(), Tls(), OU(), Els = class extends YW {
        constructor(e) {
          super(e), this._dynamicOverlays = [], this._isFocused = !1, this._visibleLines = new Cls({
            createLine: () => new jXc(this._dynamicOverlays)
          }), this.domNode = this._visibleLines.domNode;
          const n = this._context.configuration.options.get(52);
          v2(this.domNode, n), this.domNode.setClassName("view-overlays");
        }
        shouldRender() {
          if (super.shouldRender()) return !0;
          for (let e = 0, t = this._dynamicOverlays.length; e < t; e++) if (this._dynamicOverlays[e].shouldRender()) return !0;
          return !1;
        }
        dispose() {
          super.dispose();
          for (let e = 0, t = this._dynamicOverlays.length; e < t; e++) this._dynamicOverlays[e].dispose();
          this._dynamicOverlays = [];
        }
        getDomNode() {
          return this.domNode;
        }
        addDynamicOverlay(e) {
          this._dynamicOverlays.push(e);
        }
        onConfigurationChanged(e) {
          this._visibleLines.onConfigurationChanged(e);
          const n = this._context.configuration.options.get(52);
          return v2(this.domNode, n), !0;
        }
        onFlushed(e) {
          return this._visibleLines.onFlushed(e);
        }
        onFocusChanged(e) {
          return this._isFocused = e.isFocused, !0;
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
        onScrollChanged(e) {
          return this._visibleLines.onScrollChanged(e) || !0;
        }
        onTokensChanged(e) {
          return this._visibleLines.onTokensChanged(e);
        }
        onZonesChanged(e) {
          return this._visibleLines.onZonesChanged(e);
        }
        prepareRender(e) {
          const t = this._dynamicOverlays.filter(n => n.shouldRender());
          for (let n = 0, i = t.length; n < i; n++) {
            const r = t[n];
            r.prepareRender(e), r.onDidRender();
          }
        }
        render(e) {
          this._viewOverlaysRender(e), this.domNode.toggleClassName("focused", this._isFocused);
        }
        _viewOverlaysRender(e) {
          this._visibleLines.renderLines(e.viewportData);
        }
      }, jXc = class {
        constructor(e) {
          this._dynamicOverlays = e, this._domNode = null, this._renderedContent = null;
        }
        getDomNode() {
          return this._domNode ? this._domNode.domNode : null;
        }
        setDomNode(e) {
          this._domNode = x_(e);
        }
        onContentChanged() {}
        onTokensChanged() {}
        renderLine(e, t, n, i, r) {
          let s = "";
          for (let o = 0, a = this._dynamicOverlays.length; o < a; o++) {
            const l = this._dynamicOverlays[o].render(i.startLineNumber, e);
            s += l ?? "";
          }
          return this._renderedContent === s ? !1 : (this._renderedContent = s, r.appendString('<div style="top:'), r.appendString(String(t)), r.appendString("px;height:"), r.appendString(String(n)), r.appendString('px;">'), r.appendString(s), r.appendString("</div>"), !0);
        }
        layoutLine(e, t, n) {
          this._domNode && (this._domNode.setTop(t), this._domNode.setHeight(n));
        }
      }, VXc = class extends Els {
        constructor(e) {
          super(e);
          const n = this._context.configuration.options.get(151);
          this._contentWidth = n.contentWidth, this.domNode.setHeight(0);
        }
        onConfigurationChanged(e) {
          const n = this._context.configuration.options.get(151);
          return this._contentWidth = n.contentWidth, super.onConfigurationChanged(e) || !0;
        }
        onScrollChanged(e) {
          return super.onScrollChanged(e) || e.scrollWidthChanged;
        }
        _viewOverlaysRender(e) {
          super._viewOverlaysRender(e), this.domNode.setWidth(Math.max(e.scrollWidth, this._contentWidth));
        }
      }, qXc = class extends Els {
        constructor(e) {
          super(e);
          const t = this._context.configuration.options,
            n = t.get(151);
          this._contentLeft = n.contentLeft, this.domNode.setClassName("margin-view-overlays"), this.domNode.setWidth(1), v2(this.domNode, t.get(52));
        }
        onConfigurationChanged(e) {
          const t = this._context.configuration.options;
          v2(this.domNode, t.get(52));
          const n = t.get(151);
          return this._contentLeft = n.contentLeft, super.onConfigurationChanged(e) || !0;
        }
        onScrollChanged(e) {
          return super.onScrollChanged(e) || e.scrollHeightChanged;
        }
        _viewOverlaysRender(e) {
          super._viewOverlaysRender(e);
          const t = Math.min(e.scrollHeight, 1e6);
          this.domNode.setHeight(t), this.domNode.setWidth(this._contentLeft);
        }
      };
    }
  }),
  Ils,
  zXc = W({
    "viewUserInputEvents.js"() {
      "use strict";

      I(), ya(), Ils = class pYm {
        constructor(t) {
          this.onKeyDown = null, this.onKeyUp = null, this.onContextMenu = null, this.onMouseMove = null, this.onMouseLeave = null, this.onMouseDown = null, this.onMouseUp = null, this.onMouseDrag = null, this.onMouseDrop = null, this.onMouseDropCanceled = null, this.onMouseWheel = null, this._coordinatesConverter = t;
        }
        emitKeyDown(t) {
          this.onKeyDown?.(t);
        }
        emitKeyUp(t) {
          this.onKeyUp?.(t);
        }
        emitContextMenu(t) {
          this.onContextMenu?.(this._convertViewToModelMouseEvent(t));
        }
        emitMouseMove(t) {
          this.onMouseMove?.(this._convertViewToModelMouseEvent(t));
        }
        emitMouseLeave(t) {
          this.onMouseLeave?.(this._convertViewToModelMouseEvent(t));
        }
        emitMouseDown(t) {
          this.onMouseDown?.(this._convertViewToModelMouseEvent(t));
        }
        emitMouseUp(t) {
          this.onMouseUp?.(this._convertViewToModelMouseEvent(t));
        }
        emitMouseDrag(t) {
          this.onMouseDrag?.(this._convertViewToModelMouseEvent(t));
        }
        emitMouseDrop(t) {
          this.onMouseDrop?.(this._convertViewToModelMouseEvent(t));
        }
        emitMouseDropCanceled() {
          this.onMouseDropCanceled?.();
        }
        emitMouseWheel(t) {
          this.onMouseWheel?.(t);
        }
        _convertViewToModelMouseEvent(t) {
          return t.target ? {
            event: t.event,
            target: this._convertViewToModelMouseTarget(t.target)
          } : t;
        }
        _convertViewToModelMouseTarget(t) {
          return pYm.convertViewToModelMouseTarget(t, this._coordinatesConverter);
        }
        static convertViewToModelMouseTarget(t, n) {
          const i = {
            ...t
          };
          return i.position && (i.position = n.convertViewPositionToModelPosition(i.position)), i.range && (i.range = n.convertViewRangeToModelRange(i.range)), (i.type === 5 || i.type === 8) && (i.detail = this.convertViewToModelViewZoneData(i.detail, n)), i;
        }
        static convertViewToModelViewZoneData(t, n) {
          return {
            viewZoneId: t.viewZoneId,
            positionBefore: t.positionBefore ? n.convertViewPositionToModelPosition(t.positionBefore) : t.positionBefore,
            positionAfter: t.positionAfter ? n.convertViewPositionToModelPosition(t.positionAfter) : t.positionAfter,
            position: n.convertViewPositionToModelPosition(t.position),
            afterLineNumber: n.convertViewPositionToModelPosition(new Yn(t.afterLineNumber, 1)).lineNumber
          };
        }
      };
    }
  }),
  _jg = W({
    "blockDecorations.css"() {}
  }),
  KXc,
  bjg = W({
    "blockDecorations.js"() {
      "use strict";

      I(), II(), _jg(), OU(), KXc = class extends YW {
        constructor(e) {
          super(e), this.blocks = [], this.contentWidth = -1, this.contentLeft = 0, this.domNode = x_(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setClassName("blockDecorations-container"), this.update();
        }
        update() {
          let e = !1;
          const n = this._context.configuration.options.get(151),
            i = n.contentWidth - n.verticalScrollbarWidth;
          this.contentWidth !== i && (this.contentWidth = i, e = !0);
          const r = n.contentLeft;
          return this.contentLeft !== r && (this.contentLeft = r, e = !0), e;
        }
        dispose() {
          super.dispose();
        }
        onConfigurationChanged(e) {
          return this.update();
        }
        onScrollChanged(e) {
          return e.scrollTopChanged || e.scrollLeftChanged;
        }
        onDecorationsChanged(e) {
          return !0;
        }
        onZonesChanged(e) {
          return !0;
        }
        prepareRender(e) {}
        render(e) {
          let t = 0;
          const n = e.getDecorationsInViewport();
          for (const i of n) {
            if (!i.options.blockClassName) continue;
            let r = this.blocks[t];
            r || (r = this.blocks[t] = x_(document.createElement("div")), this.domNode.appendChild(r));
            let s, o;
            i.options.blockIsAfterEnd ? (s = e.getVerticalOffsetAfterLineNumber(i.range.endLineNumber, !1), o = e.getVerticalOffsetAfterLineNumber(i.range.endLineNumber, !0)) : (s = e.getVerticalOffsetForLineNumber(i.range.startLineNumber, !0), o = i.range.isEmpty() && !i.options.blockDoesNotCollapse ? e.getVerticalOffsetForLineNumber(i.range.startLineNumber, !1) : e.getVerticalOffsetAfterLineNumber(i.range.endLineNumber, !0));
            const [a, c, l, u] = i.options.blockPadding ?? [0, 0, 0, 0];
            r.setClassName("blockDecorations-block " + i.options.blockClassName), r.setLeft(this.contentLeft - u), r.setWidth(this.contentWidth + u + c), r.setTop(s - e.scrollTop - a), r.setHeight(o - s + a + l), t++;
          }
          for (let i = t; i < this.blocks.length; i++) this.blocks[i].domNode.remove();
          this.blocks.length = t;
        }
      };
    }
  });
function xls(e, t, ...n) {
  try {
    return e.call(t, ...n);
  } catch {
    return null;
  }
}