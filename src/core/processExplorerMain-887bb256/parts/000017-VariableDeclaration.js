var m2 = ga,
  zd = class extends _i {
    constructor(e, t, i) {
      super(), this._mouseWheelListener = this._register(new De()), this._onScroll = this._register(new L()), this.onScroll = this._onScroll.event, this._onWillScroll = this._register(new L()), this.onWillScroll = this._onWillScroll.event, e.style.overflow = "hidden", this._options = y2(t), this._scrollable = i, this._register(this._scrollable.onScroll(r => {
        this._onWillScroll.fire(r), this._onDidScroll(r), this._onScroll.fire(r);
      }));
      const s = {
        onMouseWheel: r => this._onMouseWheel(r),
        onDragStart: () => this._onDragStart(),
        onDragEnd: () => this._onDragEnd()
      };
      this._verticalScrollbar = this._register(new c2(this._scrollable, this._options, s)), this._horizontalScrollbar = this._register(new l2(this._scrollable, this._options, s)), this._domNode = document.createElement("div"), this._domNode.className = "monaco-scrollable-element " + this._options.className, this._domNode.setAttribute("role", "presentation"), this._domNode.style.position = "relative";
      const n = t.horizontal && t.vertical ? "both" : t.horizontal ? "horizontal" : "vertical";
      n === "both" ? this._domNode.style.overflow = "hidden" : n === "horizontal" ? this._domNode.style.overflowX = "hidden" : this._domNode.style.overflowY = "hidden", this._domNode.appendChild(e), this._domNode.appendChild(this._horizontalScrollbar.domNode.domNode), this._domNode.appendChild(this._verticalScrollbar.domNode.domNode), this._options.useShadows ? (this._leftShadowDomNode = Vs(document.createElement("div")), this._leftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._leftShadowDomNode.domNode), this._topShadowDomNode = Vs(document.createElement("div")), this._topShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topShadowDomNode.domNode), this._topLeftShadowDomNode = Vs(document.createElement("div")), this._topLeftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topLeftShadowDomNode.domNode)) : (this._leftShadowDomNode = null, this._topShadowDomNode = null, this._topLeftShadowDomNode = null), this._listenOnDomNode = this._options.listenOnDomNode || this._domNode, this._setListeningToMouseWheel(this._options.handleMouseWheel), this.onmouseover(this._listenOnDomNode, r => this._onMouseOver(r)), this.onmouseleave(this._listenOnDomNode, r => this._onMouseLeave(r)), this._hideTimeout = this._register(new ho()), this._isDragging = !1, this._mouseIsOver = !1, this._shouldRender = !0, this._revealOnScroll = !0;
    }
    get options() {
      return this._options;
    }
    getDomNode() {
      return this._domNode;
    }
    getOverviewRulerLayoutInfo() {
      return {
        parent: this._domNode,
        insertBefore: this._verticalScrollbar.domNode.domNode
      };
    }
    delegateVerticalScrollbarPointerDown(e) {
      this._verticalScrollbar.delegatePointerDown(e);
    }
    getScrollDimensions() {
      return this._scrollable.getScrollDimensions();
    }
    setScrollDimensions(e) {
      this._scrollable.setScrollDimensions(e, !1);
    }
    updateClassName(e) {
      this._options.className = e, Pe && (this._options.className += " mac"), this._domNode.className = "monaco-scrollable-element " + this._options.className;
    }
    updateOptions(e) {
      typeof e.handleMouseWheel < "u" && (this._options.handleMouseWheel = e.handleMouseWheel, this._setListeningToMouseWheel(this._options.handleMouseWheel)), typeof e.ignoreVerticalScrolling < "u" && (this._options.ignoreVerticalScrolling = e.ignoreVerticalScrolling), typeof e.mouseWheelScrollSensitivity < "u" && (this._options.mouseWheelScrollSensitivity = e.mouseWheelScrollSensitivity), typeof e.fastScrollSensitivity < "u" && (this._options.fastScrollSensitivity = e.fastScrollSensitivity), typeof e.scrollPredominantAxis < "u" && (this._options.scrollPredominantAxis = e.scrollPredominantAxis), typeof e.horizontal < "u" && (this._options.horizontal = e.horizontal), typeof e.vertical < "u" && (this._options.vertical = e.vertical), typeof e.horizontalScrollbarSize < "u" && (this._options.horizontalScrollbarSize = e.horizontalScrollbarSize), typeof e.verticalScrollbarSize < "u" && (this._options.verticalScrollbarSize = e.verticalScrollbarSize), typeof e.scrollByPage < "u" && (this._options.scrollByPage = e.scrollByPage), this._horizontalScrollbar.updateOptions(this._options), this._verticalScrollbar.updateOptions(this._options), this._options.lazyRender || this._render();
    }
    setRevealOnScroll(e) {
      this._revealOnScroll = e;
    }
    delegateScrollFromMouseWheelEvent(e) {
      this._onMouseWheel(new zi(e));
    }
    _setListeningToMouseWheel(e) {
      if (this._mouseWheelListener.value !== void 0 !== e) if (e) {
        const i = s => {
          this._onMouseWheel(new zi(s));
        };
        this._mouseWheelListener.value = O(this._listenOnDomNode, Y.MOUSE_WHEEL, i, {
          passive: !1
        });
      } else this._mouseWheelListener.clear();
    }
    _onMouseWheel(e) {
      if (e.browserEvent?.defaultPrevented) return;
      const t = m2.INSTANCE;
      $d && t.acceptStandardWheelEvent(e);
      let i = !1;
      if (e.deltaY || e.deltaX) {
        let n = e.deltaY * this._options.mouseWheelScrollSensitivity,
          r = e.deltaX * this._options.mouseWheelScrollSensitivity;
        this._options.scrollPredominantAxis && (this._options.scrollYToX && r + n === 0 ? r = n = 0 : Math.abs(n) >= Math.abs(r) ? r = 0 : n = 0), this._options.ignoreVerticalScrolling === !0 && (n = 0), this._options.flipAxes && ([n, r] = [r, n]);
        const o = !Pe && e.browserEvent && e.browserEvent.shiftKey;
        (this._options.scrollYToX || o) && !r && (r = n, n = 0), e.browserEvent && e.browserEvent.altKey && (r = r * this._options.fastScrollSensitivity, n = n * this._options.fastScrollSensitivity);
        const a = this._scrollable.getFutureScrollPosition();
        let c = {};
        if (n) {
          const h = Ud * n,
            d = a.scrollTop - (h < 0 ? Math.floor(h) : Math.ceil(h));
          this._verticalScrollbar.writeScrollPosition(c, d);
        }
        if (r) {
          const h = Ud * r,
            d = a.scrollLeft - (h < 0 ? Math.floor(h) : Math.ceil(h));
          this._horizontalScrollbar.writeScrollPosition(c, d);
        }
        c = this._scrollable.validateScrollPosition(c), (a.scrollLeft !== c.scrollLeft || a.scrollTop !== c.scrollTop) && ($d && this._options.mouseWheelSmoothScroll && t.isPhysicalMouseWheel() ? this._scrollable.setScrollPositionSmooth(c) : this._scrollable.setScrollPositionNow(c), i = !0);
      }
      let s = i;
      !s && this._options.alwaysConsumeMouseWheel && (s = !0), !s && this._options.consumeMouseWheelIfScrollbarIsNeeded && (this._verticalScrollbar.isNeeded() || this._horizontalScrollbar.isNeeded()) && (s = !0), s && (e.preventDefault(), e.stopPropagation());
    }
    _onDidScroll(e) {
      this._shouldRender = this._horizontalScrollbar.onDidScroll(e) || this._shouldRender, this._shouldRender = this._verticalScrollbar.onDidScroll(e) || this._shouldRender, this._options.useShadows && (this._shouldRender = !0), this._revealOnScroll && this._reveal(), this._options.lazyRender || this._render();
    }
    renderNow() {
      if (!this._options.lazyRender) throw new Error("Please use `lazyRender` together with `renderNow`!");
      this._render();
    }
    _render() {
      if (this._shouldRender && (this._shouldRender = !1, this._horizontalScrollbar.render(), this._verticalScrollbar.render(), this._options.useShadows)) {
        const e = this._scrollable.getCurrentScrollPosition(),
          t = e.scrollTop > 0,
          i = e.scrollLeft > 0,
          s = i ? " left" : "",
          n = t ? " top" : "",
          r = i || t ? " top-left-corner" : "";
        this._leftShadowDomNode.setClassName(`shadow${s}`), this._topShadowDomNode.setClassName(`shadow${n}`), this._topLeftShadowDomNode.setClassName(`shadow${r}${n}${s}`);
      }
    }
    _onDragStart() {
      this._isDragging = !0, this._reveal();
    }
    _onDragEnd() {
      this._isDragging = !1, this._hide();
    }
    _onMouseLeave(e) {
      this._mouseIsOver = !1, this._hide();
    }
    _onMouseOver(e) {
      this._mouseIsOver = !0, this._reveal();
    }
    _reveal() {
      this._verticalScrollbar.beginReveal(), this._horizontalScrollbar.beginReveal(), this._scheduleHide();
    }
    _hide() {
      !this._mouseIsOver && !this._isDragging && (this._verticalScrollbar.beginHide(), this._horizontalScrollbar.beginHide());
    }
    _scheduleHide() {
      !this._mouseIsOver && !this._isDragging && this._hideTimeout.cancelAndSet(() => this._hide(), p2);
    }
  },
  v2 = class extends zd {
    constructor(e, t) {
      t = t || {}, t.mouseWheelSmoothScroll = !1;
      const i = new Fd({
        forceIntegerValues: !0,
        smoothScrollDuration: 0,
        scheduleAtNextAnimationFrame: s => Vt(oe(e), s)
      });
      super(e, t, i), this._register(i);
    }
    setScrollPosition(e) {
      this._scrollable.setScrollPositionNow(e);
    }
    getScrollPosition() {
      return this._scrollable.getCurrentScrollPosition();
    }
  },
  b2 = class extends zd {
    constructor(e, t, i) {
      super(e, t, i);
    }
    setScrollPosition(e) {
      e.reuseAnimation ? this._scrollable.setScrollPositionSmooth(e, e.reuseAnimation) : this._scrollable.setScrollPositionNow(e);
    }
    getScrollPosition() {
      return this._scrollable.getCurrentScrollPosition();
    }
  };
function y2(e) {
  const t = {
    lazyRender: typeof e.lazyRender < "u" ? e.lazyRender : !1,
    className: typeof e.className < "u" ? e.className : "",
    useShadows: typeof e.useShadows < "u" ? e.useShadows : !0,
    handleMouseWheel: typeof e.handleMouseWheel < "u" ? e.handleMouseWheel : !0,
    ignoreVerticalScrolling: typeof e.ignoreVerticalScrolling < "u" ? e.ignoreVerticalScrolling : !1,
    flipAxes: typeof e.flipAxes < "u" ? e.flipAxes : !1,
    consumeMouseWheelIfScrollbarIsNeeded: typeof e.consumeMouseWheelIfScrollbarIsNeeded < "u" ? e.consumeMouseWheelIfScrollbarIsNeeded : !1,
    alwaysConsumeMouseWheel: typeof e.alwaysConsumeMouseWheel < "u" ? e.alwaysConsumeMouseWheel : !1,
    scrollYToX: typeof e.scrollYToX < "u" ? e.scrollYToX : !1,
    mouseWheelScrollSensitivity: typeof e.mouseWheelScrollSensitivity < "u" ? e.mouseWheelScrollSensitivity : 1,
    fastScrollSensitivity: typeof e.fastScrollSensitivity < "u" ? e.fastScrollSensitivity : 5,
    scrollPredominantAxis: typeof e.scrollPredominantAxis < "u" ? e.scrollPredominantAxis : !0,
    mouseWheelSmoothScroll: typeof e.mouseWheelSmoothScroll < "u" ? e.mouseWheelSmoothScroll : !0,
    arrowSize: typeof e.arrowSize < "u" ? e.arrowSize : 11,
    listenOnDomNode: typeof e.listenOnDomNode < "u" ? e.listenOnDomNode : null,
    horizontal: typeof e.horizontal < "u" ? e.horizontal : 1,
    horizontalScrollbarSize: typeof e.horizontalScrollbarSize < "u" ? e.horizontalScrollbarSize : 10,
    horizontalSliderSize: typeof e.horizontalSliderSize < "u" ? e.horizontalSliderSize : 0,
    horizontalHasArrows: typeof e.horizontalHasArrows < "u" ? e.horizontalHasArrows : !1,
    vertical: typeof e.vertical < "u" ? e.vertical : 1,
    verticalScrollbarSize: typeof e.verticalScrollbarSize < "u" ? e.verticalScrollbarSize : 10,
    verticalHasArrows: typeof e.verticalHasArrows < "u" ? e.verticalHasArrows : !1,
    verticalSliderSize: typeof e.verticalSliderSize < "u" ? e.verticalSliderSize : 0,
    scrollByPage: typeof e.scrollByPage < "u" ? e.scrollByPage : !1
  };
  return t.horizontalSliderSize = typeof e.horizontalSliderSize < "u" ? e.horizontalSliderSize : t.horizontalScrollbarSize, t.verticalSliderSize = typeof e.verticalSliderSize < "u" ? e.verticalSliderSize : t.verticalScrollbarSize, Pe && (t.className += " mac"), t;
}
var Ge;
(e => {
  function t(r, o) {
    if (r.start >= o.end || o.start >= r.end) return {
      start: 0,
      end: 0
    };
    const a = Math.max(r.start, o.start),
      c = Math.min(r.end, o.end);
    return c - a <= 0 ? {
      start: 0,
      end: 0
    } : {
      start: a,
      end: c
    };
  }
  e.intersect = t;
  function i(r) {
    return r.end - r.start <= 0;
  }
  e.isEmpty = i;
  function s(r, o) {
    return !i(t(r, o));
  }
  e.intersects = s;
  function n(r, o) {
    const a = [],
      c = {
        start: r.start,
        end: Math.min(o.start, r.end)
      },
      h = {
        start: Math.max(o.end, r.start),
        end: r.end
      };
    return i(c) || a.push(c), i(h) || a.push(h), a;
  }
  e.relativeComplement = n;
})(Ge || (Ge = {}));
function Wd(e, t) {
  const i = [];
  for (const s of t) {
    if (e.start >= s.range.end) continue;
    if (e.end < s.range.start) break;
    const n = Ge.intersect(e, s.range);
    Ge.isEmpty(n) || i.push({
      range: n,
      size: s.size
    });
  }
  return i;
}
function ma({
  start: e,
  end: t
}, i) {
  return {
    start: e + i,
    end: t + i
  };
}
function w2(e) {
  const t = [];
  let i = null;
  for (const s of e) {
    const n = s.range.start,
      r = s.range.end,
      o = s.size;
    if (i && o === i.size) {
      i.range.end = r;
      continue;
    }
    i = {
      range: {
        start: n,
        end: r
      },
      size: o
    }, t.push(i);
  }
  return t;
}
function _2(...e) {
  return w2(e.reduce((t, i) => t.concat(i), []));
}
var S2 = class {
    constructor(e) {
      this.groups = [], this._size = 0, this._paddingTop = 0, this._paddingTop = e ?? 0, this._size = this._paddingTop;
    }
    get paddingTop() {
      return this._paddingTop;
    }
    set paddingTop(e) {
      this._size = this._size + e - this._paddingTop, this._paddingTop = e;
    }
    splice(e, t, i = []) {
      const s = i.length - t,
        n = Wd({
          start: 0,
          end: e
        }, this.groups),
        r = Wd({
          start: e + t,
          end: Number.POSITIVE_INFINITY
        }, this.groups).map(a => ({
          range: ma(a.range, s),
          size: a.size
        })),
        o = i.map((a, c) => ({
          range: {
            start: e + c,
            end: e + c + 1
          },
          size: a.size
        }));
      this.groups = _2(n, o, r), this._size = this._paddingTop + this.groups.reduce((a, c) => a + c.size * (c.range.end - c.range.start), 0);
    }
    get count() {
      const e = this.groups.length;
      return e ? this.groups[e - 1].range.end : 0;
    }
    get size() {
      return this._size;
    }
    indexAt(e) {
      if (e < 0) return -1;
      if (e < this._paddingTop) return 0;
      let t = 0,
        i = this._paddingTop;
      for (const s of this.groups) {
        const n = s.range.end - s.range.start,
          r = i + n * s.size;
        if (e < r) return t + Math.floor((e - i) / s.size);
        t += n, i = r;
      }
      return t;
    }
    indexAfter(e) {
      return Math.min(this.indexAt(e) + 1, this.count);
    }
    positionAt(e) {
      if (e < 0) return -1;
      let t = 0,
        i = 0;
      for (const s of this.groups) {
        const n = s.range.end - s.range.start,
          r = i + n;
        if (e < r) return this._paddingTop + t + (e - i) * s.size;
        t += n * s.size, i = r;
      }
      return -1;
    }
  },
  C2 = class {
    constructor(e) {
      this.renderers = e, this.cache = new Map(), this.transactionNodesPendingRemoval = new Set(), this.inTransaction = !1;
    }
    alloc(e) {
      let t = this.getTemplateCache(e).pop(),
        i = !1;
      if (t) i = this.transactionNodesPendingRemoval.has(t.domNode), i && this.transactionNodesPendingRemoval.delete(t.domNode);else {
        const s = ie(".monaco-list-row"),
          r = this.getRenderer(e).renderTemplate(s);
        t = {
          domNode: s,
          templateId: e,
          templateData: r
        };
      }
      return {
        row: t,
        isReusingConnectedDomNode: i
      };
    }
    release(e) {
      e && this.releaseRow(e);
    }
    transact(e) {
      if (this.inTransaction) throw new Error("Already in transaction");
      this.inTransaction = !0;
      try {
        e();
      } finally {
        for (const t of this.transactionNodesPendingRemoval) this.doRemoveNode(t);
        this.transactionNodesPendingRemoval.clear(), this.inTransaction = !1;
      }
    }
    releaseRow(e) {
      const {
        domNode: t,
        templateId: i
      } = e;
      t && (this.inTransaction ? this.transactionNodesPendingRemoval.add(t) : this.doRemoveNode(t)), this.getTemplateCache(i).push(e);
    }
    doRemoveNode(e) {
      e.classList.remove("scrolling"), e.remove();
    }
    getTemplateCache(e) {
      let t = this.cache.get(e);
      return t || (t = [], this.cache.set(e, t)), t;
    }
    dispose() {
      this.cache.forEach((e, t) => {
        for (const i of e) this.getRenderer(t).disposeTemplate(i.templateData), i.templateData = null;
      }), this.cache.clear(), this.transactionNodesPendingRemoval.clear();
    }
    getRenderer(e) {
      const t = this.renderers.get(e);
      if (!t) throw new Error(`No renderer found for ${e}`);
      return t;
    }
  };
function D2(e, t, i, s = []) {
  if (!e.dataTransfer) return;
  const n = ie(".monaco-drag-image");
  n.textContent = i, n.classList.add(...s), (a => {
    for (; a && !a.classList.contains("monaco-workbench");) a = a.parentElement;
    return a || t.ownerDocument.body;
  })(t).appendChild(n), e.dataTransfer.setDragImage(n, -10, -10), setTimeout(() => n.remove(), 0);
}
var Si = {
    CurrentDragAndDropData: void 0
  },
  wt = {
    useShadows: !0,
    verticalScrollMode: 1,
    setRowLineHeight: !0,
    setRowHeight: !0,
    supportDynamicHeights: !1,
    dnd: {
      getDragElements(e) {
        return [e];
      },
      getDragURI() {
        return null;
      },
      onDragStart() {},
      onDragOver() {
        return !1;
      },
      drop() {},
      dispose() {}
    },
    horizontalScrolling: !1,
    transformOptimization: !0,
    alwaysConsumeMouseWheel: !0
  },
  va = class {
    get context() {
      return this._context;
    }
    set context(e) {
      this._context = e;
    }
    constructor(e) {
      this.elements = e;
    }
    update() {}
    getData() {
      return this.elements;
    }
  },
  E2 = class {
    constructor(e) {
      this.elements = e;
    }
    update() {}
    getData() {
      return this.elements;
    }
  },
  k2 = class {
    constructor() {
      this.types = [], this.files = [];
    }
    update(e) {
      if (e.types && this.types.splice(0, this.types.length, ...e.types), e.files) {
        this.files.splice(0, this.files.length);
        for (let t = 0; t < e.files.length; t++) {
          const i = e.files.item(t);
          i && (i.size || i.type) && this.files.push(i);
        }
      }
    }
    getData() {
      return {
        types: this.types,
        files: this.files
      };
    }
  };
function T2(e, t) {
  return Array.isArray(e) && Array.isArray(t) ? vs(e, t) : e === t;
}