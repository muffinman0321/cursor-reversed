var Nnt = L({
    "trustedTypes.js"() {
      "use strict";

      E(), bi();
    }
  }),
  VQo,
  KQo,
  cRr,
  $sh,
  YQo = L({
    "viewLayer.js"() {
      "use strict";

      E(), uF(), Nnt(), bi(), iHe(), VQo = class {
        constructor(t) {
          this._lineFactory = t, this._set(1, []);
        }
        flush() {
          this._set(1, []);
        }
        _set(t, e) {
          this._lines = e, this._rendLineNumberStart = t;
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
        getLine(t) {
          const e = t - this._rendLineNumberStart;
          if (e < 0 || e >= this._lines.length) throw new Ph("Illegal value for lineNumber");
          return this._lines[e];
        }
        onLinesDeleted(t, e) {
          if (this.getCount() === 0) return null;
          const n = this.getStartLineNumber(),
            i = this.getEndLineNumber();
          if (e < n) {
            const a = e - t + 1;
            return this._rendLineNumberStart -= a, null;
          }
          if (t > i) return null;
          let r = 0,
            s = 0;
          for (let a = n; a <= i; a++) {
            const l = a - this._rendLineNumberStart;
            t <= a && a <= e && (s === 0 ? (r = l, s = 1) : s++);
          }
          if (t < n) {
            let a = 0;
            e < n ? a = e - t + 1 : a = n - t, this._rendLineNumberStart -= a;
          }
          return this._lines.splice(r, s);
        }
        onLinesChanged(t, e) {
          const n = t + e - 1;
          if (this.getCount() === 0) return !1;
          const i = this.getStartLineNumber(),
            r = this.getEndLineNumber();
          let s = !1;
          for (let o = t; o <= n; o++) o >= i && o <= r && (this._lines[o - this._rendLineNumberStart].onContentChanged(), s = !0);
          return s;
        }
        onLinesInserted(t, e) {
          if (this.getCount() === 0) return null;
          const n = e - t + 1,
            i = this.getStartLineNumber(),
            r = this.getEndLineNumber();
          if (t <= i) return this._rendLineNumberStart += n, null;
          if (t > r) return null;
          if (n + t > r) return this._lines.splice(t - this._rendLineNumberStart, r - t + 1);
          const s = [];
          for (let u = 0; u < n; u++) s[u] = this._lineFactory.createLine();
          const o = t - this._rendLineNumberStart,
            a = this._lines.slice(0, o),
            l = this._lines.slice(o, this._lines.length - n),
            c = this._lines.slice(this._lines.length - n, this._lines.length);
          return this._lines = a.concat(s).concat(l), c;
        }
        onTokensChanged(t) {
          if (this.getCount() === 0) return !1;
          const e = this.getStartLineNumber(),
            n = this.getEndLineNumber();
          let i = !1;
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r];
            if (o.toLineNumber < e || o.fromLineNumber > n) continue;
            const a = Math.max(e, o.fromLineNumber),
              l = Math.min(n, o.toLineNumber);
            for (let c = a; c <= l; c++) {
              const u = c - this._rendLineNumberStart;
              this._lines[u].onTokensChanged(), i = !0;
            }
          }
          return i;
        }
      }, KQo = class {
        constructor(t) {
          this._lineFactory = t, this.domNode = this._createDomNode(), this._linesCollection = new VQo(this._lineFactory);
        }
        _createDomNode() {
          const t = I0(document.createElement("div"));
          return t.setClassName("view-layer"), t.setPosition("absolute"), t.domNode.setAttribute("role", "presentation"), t.domNode.setAttribute("aria-hidden", "true"), t;
        }
        onConfigurationChanged(t) {
          return !!t.hasChanged(151);
        }
        onFlushed(t, e) {
          if (e) {
            const n = this._linesCollection.getStartLineNumber(),
              i = this._linesCollection.getEndLineNumber();
            for (let r = n; r <= i; r++) this._linesCollection.getLine(r).getDomNode()?.remove();
          }
          return this._linesCollection.flush(), !0;
        }
        onLinesChanged(t) {
          return this._linesCollection.onLinesChanged(t.fromLineNumber, t.count);
        }
        onLinesDeleted(t) {
          const e = this._linesCollection.onLinesDeleted(t.fromLineNumber, t.toLineNumber);
          if (e) for (let n = 0, i = e.length; n < i; n++) e[n].getDomNode()?.remove();
          return !0;
        }
        onLinesInserted(t) {
          const e = this._linesCollection.onLinesInserted(t.fromLineNumber, t.toLineNumber);
          if (e) for (let n = 0, i = e.length; n < i; n++) e[n].getDomNode()?.remove();
          return !0;
        }
        onScrollChanged(t) {
          return t.scrollTopChanged;
        }
        onTokensChanged(t) {
          return this._linesCollection.onTokensChanged(t.ranges);
        }
        onZonesChanged(t) {
          return !0;
        }
        getStartLineNumber() {
          return this._linesCollection.getStartLineNumber();
        }
        getEndLineNumber() {
          return this._linesCollection.getEndLineNumber();
        }
        getVisibleLine(t) {
          return this._linesCollection.getLine(t);
        }
        renderLines(t) {
          const e = this._linesCollection._get(),
            n = new $sh(this.domNode.domNode, this._lineFactory, t),
            i = {
              rendLineNumberStart: e.rendLineNumberStart,
              lines: e.lines,
              linesLength: e.lines.length
            },
            r = n.render(i, t.startLineNumber, t.endLineNumber, t.relativeVerticalOffset);
          this._linesCollection._set(r.rendLineNumberStart, r.lines);
        }
      }, cRr = class fGn {
        constructor(e, n, i) {
          this._domNode = e, this._lineFactory = n, this._viewportData = i;
        }
        render(e, n, i, r) {
          const s = {
            rendLineNumberStart: e.rendLineNumberStart,
            lines: e.lines.slice(0),
            linesLength: e.linesLength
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
              l = s.linesLength - 1 - o + 1;
            l > 0 && (this._removeLinesAfter(s, l), s.linesLength -= l);
          }
          return this._finishRendering(s, !1, r), s;
        }
        _renderUntouchedLines(e, n, i, r, s) {
          const o = e.rendLineNumberStart,
            a = e.lines;
          for (let l = n; l <= i; l++) {
            const c = o + l;
            a[l].layoutLine(c, r[c - s], this._viewportData.lineHeight);
          }
        }
        _insertLinesBefore(e, n, i, r, s) {
          const o = [];
          let a = 0;
          for (let l = n; l <= i; l++) o[a++] = this._lineFactory.createLine();
          e.lines = o.concat(e.lines);
        }
        _removeLinesBefore(e, n) {
          for (let i = 0; i < n; i++) e.lines[i].getDomNode()?.remove();
          e.lines.splice(0, n);
        }
        _insertLinesAfter(e, n, i, r, s) {
          const o = [];
          let a = 0;
          for (let l = n; l <= i; l++) o[a++] = this._lineFactory.createLine();
          e.lines = e.lines.concat(o);
        }
        _removeLinesAfter(e, n) {
          const i = e.linesLength - n;
          for (let r = 0; r < n; r++) e.lines[i + r].getDomNode()?.remove();
          e.lines.splice(i, n);
        }
        _finishRenderingNewLines(e, n, i, r) {
          fGn._ttPolicy && (i = fGn._ttPolicy.createHTML(i));
          const s = this._domNode.lastChild;
          n || !s ? this._domNode.innerHTML = i : s.insertAdjacentHTML("afterend", i);
          let o = this._domNode.lastChild;
          for (let a = e.linesLength - 1; a >= 0; a--) {
            const l = e.lines[a];
            r[a] && (l.setDomNode(o), o = o.previousSibling);
          }
        }
        _finishRenderingInvalidLines(e, n, i) {
          const r = document.createElement("div");
          fGn._ttPolicy && (n = fGn._ttPolicy.createHTML(n)), r.innerHTML = n;
          for (let s = 0; s < e.linesLength; s++) {
            const o = e.lines[s];
            if (i[s]) {
              const a = r.firstChild,
                l = o.getDomNode();
              l.parentNode.replaceChild(a, l), o.setDomNode(a);
            }
          }
        }
        _finishRendering(e, n, i) {
          const r = fGn._sb,
            s = e.linesLength,
            o = e.lines,
            a = e.rendLineNumberStart,
            l = [];
          {
            r.reset();
            let c = !1;
            for (let u = 0; u < s; u++) {
              const d = o[u];
              l[u] = !1, !(d.getDomNode() || !d.renderLine(u + a, i[u], this._viewportData.lineHeight, this._viewportData, r)) && (l[u] = !0, c = !0);
            }
            c && this._finishRenderingNewLines(e, n, r.build(), l);
          }
          {
            r.reset();
            let c = !1;
            const u = [];
            for (let d = 0; d < s; d++) {
              const h = o[d];
              u[d] = !1, !(l[d] || !h.renderLine(d + a, i[d], this._viewportData.lineHeight, this._viewportData, r)) && (u[d] = !0, c = !0);
            }
            c && this._finishRenderingInvalidLines(e, r.build(), u);
          }
        }
      }, cRr._ttPolicy = Dnt("editorViewLayer", {
        createHTML: t => t
      }), cRr._sb = new nHe(1e5), $sh = cRr;
    }
  }),
  XQo,
  Hsh,
  Wsh,
  Gsh,
  Cp1 = L({
    "viewOverlays.js"() {
      "use strict";

      E(), uF(), dhe(), YQo(), Ez(), XQo = class extends SZ {
        constructor(t) {
          super(t), this._dynamicOverlays = [], this._isFocused = !1, this._visibleLines = new KQo({
            createLine: () => new Hsh(this._dynamicOverlays)
          }), this.domNode = this._visibleLines.domNode;
          const n = this._context.configuration.options.get(52);
          oB(this.domNode, n), this.domNode.setClassName("view-overlays");
        }
        shouldRender() {
          if (super.shouldRender()) return !0;
          for (let t = 0, e = this._dynamicOverlays.length; t < e; t++) if (this._dynamicOverlays[t].shouldRender()) return !0;
          return !1;
        }
        dispose() {
          super.dispose();
          for (let t = 0, e = this._dynamicOverlays.length; t < e; t++) this._dynamicOverlays[t].dispose();
          this._dynamicOverlays = [];
        }
        getDomNode() {
          return this.domNode;
        }
        addDynamicOverlay(t) {
          this._dynamicOverlays.push(t);
        }
        onConfigurationChanged(t) {
          this._visibleLines.onConfigurationChanged(t);
          const n = this._context.configuration.options.get(52);
          return oB(this.domNode, n), !0;
        }
        onFlushed(t) {
          return this._visibleLines.onFlushed(t);
        }
        onFocusChanged(t) {
          return this._isFocused = t.isFocused, !0;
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
        onScrollChanged(t) {
          return this._visibleLines.onScrollChanged(t) || !0;
        }
        onTokensChanged(t) {
          return this._visibleLines.onTokensChanged(t);
        }
        onZonesChanged(t) {
          return this._visibleLines.onZonesChanged(t);
        }
        prepareRender(t) {
          const e = this._dynamicOverlays.filter(n => n.shouldRender());
          for (let n = 0, i = e.length; n < i; n++) {
            const r = e[n];
            r.prepareRender(t), r.onDidRender();
          }
        }
        render(t) {
          this._viewOverlaysRender(t), this.domNode.toggleClassName("focused", this._isFocused);
        }
        _viewOverlaysRender(t) {
          this._visibleLines.renderLines(t.viewportData);
        }
      }, Hsh = class {
        constructor(t) {
          this._dynamicOverlays = t, this._domNode = null, this._renderedContent = null;
        }
        getDomNode() {
          return this._domNode ? this._domNode.domNode : null;
        }
        setDomNode(t) {
          this._domNode = I0(t);
        }
        onContentChanged() {}
        onTokensChanged() {}
        renderLine(t, e, n, i, r) {
          let s = "";
          for (let o = 0, a = this._dynamicOverlays.length; o < a; o++) {
            const c = this._dynamicOverlays[o].render(i.startLineNumber, t);
            s += c ?? "";
          }
          return this._renderedContent === s ? !1 : (this._renderedContent = s, r.appendString('<div style="top:'), r.appendString(String(e)), r.appendString("px;height:"), r.appendString(String(n)), r.appendString('px;">'), r.appendString(s), r.appendString("</div>"), !0);
        }
        layoutLine(t, e, n) {
          this._domNode && (this._domNode.setTop(e), this._domNode.setHeight(n));
        }
      }, Wsh = class extends XQo {
        constructor(t) {
          super(t);
          const n = this._context.configuration.options.get(151);
          this._contentWidth = n.contentWidth, this.domNode.setHeight(0);
        }
        onConfigurationChanged(t) {
          const n = this._context.configuration.options.get(151);
          return this._contentWidth = n.contentWidth, super.onConfigurationChanged(t) || !0;
        }
        onScrollChanged(t) {
          return super.onScrollChanged(t) || t.scrollWidthChanged;
        }
        _viewOverlaysRender(t) {
          super._viewOverlaysRender(t), this.domNode.setWidth(Math.max(t.scrollWidth, this._contentWidth));
        }
      }, Gsh = class extends XQo {
        constructor(t) {
          super(t);
          const e = this._context.configuration.options,
            n = e.get(151);
          this._contentLeft = n.contentLeft, this.domNode.setClassName("margin-view-overlays"), this.domNode.setWidth(1), oB(this.domNode, e.get(52));
        }
        onConfigurationChanged(t) {
          const e = this._context.configuration.options;
          oB(this.domNode, e.get(52));
          const n = e.get(151);
          return this._contentLeft = n.contentLeft, super.onConfigurationChanged(t) || !0;
        }
        onScrollChanged(t) {
          return super.onScrollChanged(t) || t.scrollHeightChanged;
        }
        _viewOverlaysRender(t) {
          super._viewOverlaysRender(t);
          const e = Math.min(t.scrollHeight, 1e6);
          this.domNode.setHeight(e), this.domNode.setWidth(this._contentLeft);
        }
      };
    }
  }),
  QQo,
  qsh = L({
    "viewUserInputEvents.js"() {
      "use strict";

      E(), qc(), QQo = class xcy {
        constructor(e) {
          this.onKeyDown = null, this.onKeyUp = null, this.onContextMenu = null, this.onMouseMove = null, this.onMouseLeave = null, this.onMouseDown = null, this.onMouseUp = null, this.onMouseDrag = null, this.onMouseDrop = null, this.onMouseDropCanceled = null, this.onMouseWheel = null, this._coordinatesConverter = e;
        }
        emitKeyDown(e) {
          this.onKeyDown?.(e);
        }
        emitKeyUp(e) {
          this.onKeyUp?.(e);
        }
        emitContextMenu(e) {
          this.onContextMenu?.(this._convertViewToModelMouseEvent(e));
        }
        emitMouseMove(e) {
          this.onMouseMove?.(this._convertViewToModelMouseEvent(e));
        }
        emitMouseLeave(e) {
          this.onMouseLeave?.(this._convertViewToModelMouseEvent(e));
        }
        emitMouseDown(e) {
          this.onMouseDown?.(this._convertViewToModelMouseEvent(e));
        }
        emitMouseUp(e) {
          this.onMouseUp?.(this._convertViewToModelMouseEvent(e));
        }
        emitMouseDrag(e) {
          this.onMouseDrag?.(this._convertViewToModelMouseEvent(e));
        }
        emitMouseDrop(e) {
          this.onMouseDrop?.(this._convertViewToModelMouseEvent(e));
        }
        emitMouseDropCanceled() {
          this.onMouseDropCanceled?.();
        }
        emitMouseWheel(e) {
          this.onMouseWheel?.(e);
        }
        _convertViewToModelMouseEvent(e) {
          return e.target ? {
            event: e.event,
            target: this._convertViewToModelMouseTarget(e.target)
          } : e;
        }
        _convertViewToModelMouseTarget(e) {
          return xcy.convertViewToModelMouseTarget(e, this._coordinatesConverter);
        }
        static convertViewToModelMouseTarget(e, n) {
          const i = {
            ...e
          };
          return i.position && (i.position = n.convertViewPositionToModelPosition(i.position)), i.range && (i.range = n.convertViewRangeToModelRange(i.range)), (i.type === 5 || i.type === 8) && (i.detail = this.convertViewToModelViewZoneData(i.detail, n)), i;
        }
        static convertViewToModelViewZoneData(e, n) {
          return {
            viewZoneId: e.viewZoneId,
            positionBefore: e.positionBefore ? n.convertViewPositionToModelPosition(e.positionBefore) : e.positionBefore,
            positionAfter: e.positionAfter ? n.convertViewPositionToModelPosition(e.positionAfter) : e.positionAfter,
            position: n.convertViewPositionToModelPosition(e.position),
            afterLineNumber: n.convertViewPositionToModelPosition(new rr(e.afterLineNumber, 1)).lineNumber
          };
        }
      };
    }
  }),
  Tp1 = L({
    "blockDecorations.css"() {}
  }),
  zsh,
  Ep1 = L({
    "blockDecorations.js"() {
      "use strict";

      E(), uF(), Tp1(), Ez(), zsh = class extends SZ {
        constructor(t) {
          super(t), this.blocks = [], this.contentWidth = -1, this.contentLeft = 0, this.domNode = I0(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this.domNode.setClassName("blockDecorations-container"), this.update();
        }
        update() {
          let t = !1;
          const n = this._context.configuration.options.get(151),
            i = n.contentWidth - n.verticalScrollbarWidth;
          this.contentWidth !== i && (this.contentWidth = i, t = !0);
          const r = n.contentLeft;
          return this.contentLeft !== r && (this.contentLeft = r, t = !0), t;
        }
        dispose() {
          super.dispose();
        }
        onConfigurationChanged(t) {
          return this.update();
        }
        onScrollChanged(t) {
          return t.scrollTopChanged || t.scrollLeftChanged;
        }
        onDecorationsChanged(t) {
          return !0;
        }
        onZonesChanged(t) {
          return !0;
        }
        prepareRender(t) {}
        render(t) {
          let e = 0;
          const n = t.getDecorationsInViewport();
          for (const i of n) {
            if (!i.options.blockClassName) continue;
            let r = this.blocks[e];
            r || (r = this.blocks[e] = I0(document.createElement("div")), this.domNode.appendChild(r));
            let s, o;
            i.options.blockIsAfterEnd ? (s = t.getVerticalOffsetAfterLineNumber(i.range.endLineNumber, !1), o = t.getVerticalOffsetAfterLineNumber(i.range.endLineNumber, !0)) : (s = t.getVerticalOffsetForLineNumber(i.range.startLineNumber, !0), o = i.range.isEmpty() && !i.options.blockDoesNotCollapse ? t.getVerticalOffsetForLineNumber(i.range.startLineNumber, !1) : t.getVerticalOffsetAfterLineNumber(i.range.endLineNumber, !0));
            const [a, l, c, u] = i.options.blockPadding ?? [0, 0, 0, 0];
            r.setClassName("blockDecorations-block " + i.options.blockClassName), r.setLeft(this.contentLeft - u), r.setWidth(this.contentWidth + u + l), r.setTop(s - t.scrollTop - a), r.setHeight(o - s + a + c), e++;
          }
          for (let i = e; i < this.blocks.length; i++) this.blocks[i].domNode.remove();
          this.blocks.length = e;
        }
      };
    }
  });
function ZQo(t, e, ...n) {
  try {
    return t.call(e, ...n);
  } catch {
    return null;
  }
}