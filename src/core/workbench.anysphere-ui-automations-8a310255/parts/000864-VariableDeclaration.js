var BRi = i((r, e) => Math.abs(r - e) < 1.01, "approxEqual"),
  qRi = i((r, e, a) => {
    let s;
    return function (...l) {
      r.clearTimeout(s), s = r.setTimeout(() => e.apply(this, l), a);
    };
  }, "debounce"),
  VHr = i(r => {
    const {
      offsetWidth: e,
      offsetHeight: a
    } = r;
    return {
      width: e,
      height: a
    };
  }, "getRect"),
  URi = i(r => r, "defaultKeyExtractor"),
  GRi = i(r => {
    const e = Math.max(r.startIndex - r.overscan, 0),
      a = Math.min(r.endIndex + r.overscan, r.count - 1),
      s = [];
    for (let l = e; l <= a; l++) s.push(l);
    return s;
  }, "defaultRangeExtractor"),
  WRi = i((r, e) => {
    const a = r.scrollElement;
    if (!a) return;
    const s = r.targetWindow;
    if (!s) return;
    const l = i(p => {
      const {
        width: m,
        height: b
      } = p;
      e({
        width: Math.round(m),
        height: Math.round(b)
      });
    }, "handler");
    if (l(VHr(a)), !s.ResizeObserver) return () => {};
    const u = new s.ResizeObserver(p => {
      const m = i(() => {
        const b = p[0];
        if (b?.borderBoxSize) {
          const g = b.borderBoxSize[0];
          if (g) {
            l({
              width: g.inlineSize,
              height: g.blockSize
            });
            return;
          }
        }
        l(VHr(a));
      }, "run");
      r.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(m) : m();
    });
    return u.observe(a, {
      box: "border-box"
    }), () => {
      u.unobserve(a);
    };
  }, "observeElementRect"),
  ZHr = {
    passive: !0
  },
  KHr = typeof window > "u" ? !0 : "onscrollend" in window,
  HRi = i((r, e) => {
    const a = r.scrollElement;
    if (!a) return;
    const s = r.targetWindow;
    if (!s) return;
    let l = 0;
    const u = r.options.useScrollendEvent && KHr ? () => {} : qRi(s, () => {
        e(l, !1);
      }, r.options.isScrollingResetDelay),
      p = i(_ => () => {
        const {
          horizontal: k,
          isRtl: x
        } = r.options;
        l = k ? a.scrollLeft * (x && -1 || 1) : a.scrollTop, u(), e(l, _);
      }, "createHandler"),
      m = p(!0),
      b = p(!1);
    a.addEventListener("scroll", m, ZHr);
    const g = r.options.useScrollendEvent && KHr;
    return g && a.addEventListener("scrollend", b, ZHr), () => {
      a.removeEventListener("scroll", m), g && a.removeEventListener("scrollend", b);
    };
  }, "observeElementOffset"),
  VRi = i((r, e, a) => {
    if (e?.borderBoxSize) {
      const s = e.borderBoxSize[0];
      if (s) return Math.round(s[a.options.horizontal ? "inlineSize" : "blockSize"]);
    }
    return r[a.options.horizontal ? "offsetWidth" : "offsetHeight"];
  }, "measureElement"),
  ZRi = i((r, {
    adjustments: e = 0,
    behavior: a
  }, s) => {
    var l, u;
    const p = r + e;
    (u = (l = s.scrollElement) == null ? void 0 : l.scrollTo) == null || u.call(l, {
      [s.options.horizontal ? "left" : "top"]: p,
      behavior: a
    });
  }, "elementScroll"),
  XHr = class {
    constructor(e) {
      this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this.itemSizeCache = new Map(), this.laneAssignments = new Map(), this.pendingMeasuredCacheIndexes = [], this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = new Map(), this.now = () => {
        var a, s, l;
        return ((l = (s = (a = this.targetWindow) == null ? void 0 : a.performance) == null ? void 0 : s.now) == null ? void 0 : l.call(s)) ?? Date.now();
      }, this.observer = (() => {
        let a = null;
        const s = i(() => a || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : a = new this.targetWindow.ResizeObserver(l => {
          l.forEach(u => {
            const p = i(() => {
              const m = u.target,
                b = this.indexFromElement(m);
              if (!m.isConnected) {
                this.observer.unobserve(m);
                return;
              }
              this.shouldMeasureDuringScroll(b) && this.resizeItem(b, this.options.measureElement(m, u, this));
            }, "run");
            this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(p) : p();
          });
        })), "get");
        return {
          disconnect: i(() => {
            var l;
            (l = s()) == null || l.disconnect(), a = null;
          }, "disconnect"),
          observe: i(l => {
            var u;
            return (u = s()) == null ? void 0 : u.observe(l, {
              box: "border-box"
            });
          }, "observe"),
          unobserve: i(l => {
            var u;
            return (u = s()) == null ? void 0 : u.unobserve(l);
          }, "unobserve")
        };
      })(), this.range = null, this.setOptions = a => {
        Object.entries(a).forEach(([s, l]) => {
          typeof l > "u" && delete a[s];
        }), this.options = {
          debug: !1,
          initialOffset: 0,
          overscan: 1,
          paddingStart: 0,
          paddingEnd: 0,
          scrollPaddingStart: 0,
          scrollPaddingEnd: 0,
          horizontal: !1,
          getItemKey: URi,
          rangeExtractor: GRi,
          onChange: i(() => {}, "onChange"),
          measureElement: VRi,
          initialRect: {
            width: 0,
            height: 0
          },
          scrollMargin: 0,
          gap: 0,
          indexAttribute: "data-index",
          initialMeasurementsCache: [],
          lanes: 1,
          isScrollingResetDelay: 150,
          enabled: !0,
          isRtl: !1,
          useScrollendEvent: !1,
          useAnimationFrameWithResizeObserver: !1,
          ...a
        };
      }, this.notify = a => {
        var s, l;
        (l = (s = this.options).onChange) == null || l.call(s, this, a);
      }, this.maybeNotify = Gq(() => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]), a => {
        this.notify(a);
      }, {
        key: !1,
        debug: i(() => this.options.debug, "debug"),
        initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]
      }), this.cleanup = () => {
        this.unsubs.filter(Boolean).forEach(a => a()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.scrollElement = null, this.targetWindow = null;
      }, this._didMount = () => () => {
        this.cleanup();
      }, this._willUpdate = () => {
        var a;
        const s = this.options.enabled ? this.options.getScrollElement() : null;
        if (this.scrollElement !== s) {
          if (this.cleanup(), !s) {
            this.maybeNotify();
            return;
          }
          this.scrollElement = s, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = ((a = this.scrollElement) == null ? void 0 : a.window) ?? null, this.elementsCache.forEach(l => {
            this.observer.observe(l);
          }), this.unsubs.push(this.options.observeElementRect(this, l => {
            this.scrollRect = l, this.maybeNotify();
          })), this.unsubs.push(this.options.observeElementOffset(this, (l, u) => {
            this.scrollAdjustments = 0, this.scrollDirection = u ? this.getScrollOffset() < l ? "forward" : "backward" : null, this.scrollOffset = l, this.isScrolling = u, this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
          })), this._scrollToOffset(this.getScrollOffset(), {
            adjustments: void 0,
            behavior: void 0
          });
        }
      }, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (a, s) => {
        const l = new Map(),
          u = new Map();
        for (let p = s - 1; p >= 0; p--) {
          const m = a[p];
          if (l.has(m.lane)) continue;
          const b = u.get(m.lane);
          if (b == null || m.end > b.end ? u.set(m.lane, m) : m.end < b.end && l.set(m.lane, !0), l.size === this.options.lanes) break;
        }
        return u.size === this.options.lanes ? Array.from(u.values()).sort((p, m) => p.end === m.end ? p.index - m.index : p.end - m.end)[0] : void 0;
      }, this.getMeasurementOptions = Gq(() => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled, this.options.lanes], (a, s, l, u, p, m) => (this.prevLanes !== void 0 && this.prevLanes !== m && (this.lanesChangedFlag = !0), this.prevLanes = m, this.pendingMeasuredCacheIndexes = [], {
        count: a,
        paddingStart: s,
        scrollMargin: l,
        getItemKey: u,
        enabled: p,
        lanes: m
      }), {
        key: !1
      }), this.getMeasurements = Gq(() => [this.getMeasurementOptions(), this.itemSizeCache], ({
        count: a,
        paddingStart: s,
        scrollMargin: l,
        getItemKey: u,
        enabled: p,
        lanes: m
      }, b) => {
        if (!p) return this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
        if (this.laneAssignments.size > a) for (const x of this.laneAssignments.keys()) x >= a && this.laneAssignments.delete(x);
        this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMeasuredCacheIndexes = []), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach(x => {
          this.itemSizeCache.set(x.key, x.size);
        }));
        const g = this.lanesSettling ? 0 : this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
        this.pendingMeasuredCacheIndexes = [], this.lanesSettling && this.measurementsCache.length === a && (this.lanesSettling = !1);
        const _ = this.measurementsCache.slice(0, g),
          k = new Array(m).fill(void 0);
        for (let x = 0; x < g; x++) {
          const C = _[x];
          C && (k[C.lane] = x);
        }
        for (let x = g; x < a; x++) {
          const C = u(x),
            E = this.laneAssignments.get(x);
          let A, $;
          if (E !== void 0 && this.options.lanes > 1) {
            A = E;
            const P = k[A],
              j = P !== void 0 ? _[P] : void 0;
            $ = j ? j.end + this.options.gap : s + l;
          } else {
            const P = this.options.lanes === 1 ? _[x - 1] : this.getFurthestMeasurement(_, x);
            $ = P ? P.end + this.options.gap : s + l, A = P ? P.lane : x % this.options.lanes, this.options.lanes > 1 && this.laneAssignments.set(x, A);
          }
          const I = b.get(C),
            R = typeof I == "number" ? I : this.options.estimateSize(x),
            M = $ + R;
          _[x] = {
            index: x,
            start: $,
            size: R,
            end: M,
            key: C,
            lane: A
          }, k[A] = x;
        }
        return this.measurementsCache = _, _;
      }, {
        key: !1,
        debug: i(() => this.options.debug, "debug")
      }), this.calculateRange = Gq(() => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes], (a, s, l, u) => this.range = a.length > 0 && s > 0 ? JHr({
        measurements: a,
        outerSize: s,
        scrollOffset: l,
        lanes: u
      }) : null, {
        key: !1,
        debug: i(() => this.options.debug, "debug")
      }), this.getVirtualIndexes = Gq(() => {
        let a = null,
          s = null;
        const l = this.calculateRange();
        return l && (a = l.startIndex, s = l.endIndex), this.maybeNotify.updateDeps([this.isScrolling, a, s]), [this.options.rangeExtractor, this.options.overscan, this.options.count, a, s];
      }, (a, s, l, u, p) => u === null || p === null ? [] : a({
        startIndex: u,
        endIndex: p,
        overscan: s,
        count: l
      }), {
        key: !1,
        debug: i(() => this.options.debug, "debug")
      }), this.indexFromElement = a => {
        const s = this.options.indexAttribute,
          l = a.getAttribute(s);
        return l ? parseInt(l, 10) : (console.warn(`Missing attribute name '${s}={index}' on measured element.`), -1);
      }, this.shouldMeasureDuringScroll = a => {
        var s;
        if (!this.scrollState || this.scrollState.behavior !== "smooth") return !0;
        const l = this.scrollState.index ?? ((s = this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)) == null ? void 0 : s.index);
        if (l !== void 0 && this.range) {
          const u = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)),
            p = Math.max(0, l - u),
            m = Math.min(this.options.count - 1, l + u);
          return a >= p && a <= m;
        }
        return !0;
      }, this.measureElement = a => {
        if (!a) {
          this.elementsCache.forEach((p, m) => {
            p.isConnected || (this.observer.unobserve(p), this.elementsCache.delete(m));
          });
          return;
        }
        const s = this.indexFromElement(a),
          l = this.options.getItemKey(s),
          u = this.elementsCache.get(l);
        u !== a && (u && this.observer.unobserve(u), this.observer.observe(a), this.elementsCache.set(l, a)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(s) && this.resizeItem(s, this.options.measureElement(a, void 0, this));
      }, this.resizeItem = (a, s) => {
        var l;
        const u = this.measurementsCache[a];
        if (!u) return;
        const p = this.itemSizeCache.get(u.key) ?? u.size,
          m = s - p;
        m !== 0 && (((l = this.scrollState) == null ? void 0 : l.behavior) !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(u, m, this) : u.start < this.getScrollOffset() + this.scrollAdjustments) && (this.options.debug && console.info("correction", m), this._scrollToOffset(this.getScrollOffset(), {
          adjustments: this.scrollAdjustments += m,
          behavior: void 0
        })), this.pendingMeasuredCacheIndexes.push(u.index), this.itemSizeCache = new Map(this.itemSizeCache.set(u.key, s)), this.notify(!1));
      }, this.getVirtualItems = Gq(() => [this.getVirtualIndexes(), this.getMeasurements()], (a, s) => {
        const l = [];
        for (let u = 0, p = a.length; u < p; u++) {
          const m = a[u],
            b = s[m];
          l.push(b);
        }
        return l;
      }, {
        key: !1,
        debug: i(() => this.options.debug, "debug")
      }), this.getVirtualItemForOffset = a => {
        const s = this.getMeasurements();
        if (s.length !== 0) return aQt(s[YHr(0, s.length - 1, l => aQt(s[l]).start, a)]);
      }, this.getMaxScrollOffset = () => {
        if (!this.scrollElement) return 0;
        if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
        {
          const a = this.scrollElement.document.documentElement;
          return this.options.horizontal ? a.scrollWidth - this.scrollElement.innerWidth : a.scrollHeight - this.scrollElement.innerHeight;
        }
      }, this.getOffsetForAlignment = (a, s, l = 0) => {
        if (!this.scrollElement) return 0;
        const u = this.getSize(),
          p = this.getScrollOffset();
        s === "auto" && (s = a >= p + u ? "end" : "start"), s === "center" ? a += (l - u) / 2 : s === "end" && (a -= u);
        const m = this.getMaxScrollOffset();
        return Math.max(Math.min(m, a), 0);
      }, this.getOffsetForIndex = (a, s = "auto") => {
        a = Math.max(0, Math.min(a, this.options.count - 1));
        const l = this.getSize(),
          u = this.getScrollOffset(),
          p = this.measurementsCache[a];
        if (!p) return;
        if (s === "auto") if (p.end >= u + l - this.options.scrollPaddingEnd) s = "end";else if (p.start <= u + this.options.scrollPaddingStart) s = "start";else return [u, s];
        if (s === "end" && a === this.options.count - 1) return [this.getMaxScrollOffset(), s];
        const m = s === "end" ? p.end + this.options.scrollPaddingEnd : p.start - this.options.scrollPaddingStart;
        return [this.getOffsetForAlignment(m, s, p.size), s];
      }, this.scrollToOffset = (a, {
        align: s = "start",
        behavior: l = "auto"
      } = {}) => {
        const u = this.getOffsetForAlignment(a, s),
          p = this.now();
        this.scrollState = {
          index: null,
          align: s,
          behavior: l,
          startedAt: p,
          lastTargetOffset: u,
          stableFrames: 0
        }, this._scrollToOffset(u, {
          adjustments: void 0,
          behavior: l
        }), this.scheduleScrollReconcile();
      }, this.scrollToIndex = (a, {
        align: s = "auto",
        behavior: l = "auto"
      } = {}) => {
        a = Math.max(0, Math.min(a, this.options.count - 1));
        const u = this.getOffsetForIndex(a, s);
        if (!u) return;
        const [p, m] = u,
          b = this.now();
        this.scrollState = {
          index: a,
          align: m,
          behavior: l,
          startedAt: b,
          lastTargetOffset: p,
          stableFrames: 0
        }, this._scrollToOffset(p, {
          adjustments: void 0,
          behavior: l
        }), this.scheduleScrollReconcile();
      }, this.scrollBy = (a, {
        behavior: s = "auto"
      } = {}) => {
        const l = this.getScrollOffset() + a,
          u = this.now();
        this.scrollState = {
          index: null,
          align: "start",
          behavior: s,
          startedAt: u,
          lastTargetOffset: l,
          stableFrames: 0
        }, this._scrollToOffset(l, {
          adjustments: void 0,
          behavior: s
        }), this.scheduleScrollReconcile();
      }, this.getTotalSize = () => {
        var a;
        const s = this.getMeasurements();
        let l;
        if (s.length === 0) l = this.options.paddingStart;else if (this.options.lanes === 1) l = ((a = s[s.length - 1]) == null ? void 0 : a.end) ?? 0;else {
          const u = Array(this.options.lanes).fill(null);
          let p = s.length - 1;
          for (; p >= 0 && u.some(m => m === null);) {
            const m = s[p];
            u[m.lane] === null && (u[m.lane] = m.end), p--;
          }
          l = Math.max(...u.filter(m => m !== null));
        }
        return Math.max(l - this.options.scrollMargin + this.options.paddingEnd, 0);
      }, this._scrollToOffset = (a, {
        adjustments: s,
        behavior: l
      }) => {
        this.options.scrollToFn(a, {
          behavior: l,
          adjustments: s
        }, this);
      }, this.measure = () => {
        this.itemSizeCache = new Map(), this.laneAssignments = new Map(), this.notify(!1);
      }, this.invalidateMeasurements = () => {
        this.itemSizeCache = new Map(this.itemSizeCache), this.notify(!1);
      }, this.setOptions(e);
    }
    scheduleScrollReconcile() {
      if (!this.targetWindow) {
        this.scrollState = null;
        return;
      }
      this.rafId == null && (this.rafId = this.targetWindow.requestAnimationFrame(() => {
        this.rafId = null, this.reconcileScroll();
      }));
    }
    reconcileScroll() {
      if (!this.scrollState || !this.scrollElement) return;
      if (this.now() - this.scrollState.startedAt > 5e3) {
        this.scrollState = null;
        return;
      }
      const s = this.scrollState.index != null ? this.getOffsetForIndex(this.scrollState.index, this.scrollState.align) : void 0,
        l = s ? s[0] : this.scrollState.lastTargetOffset,
        u = 1,
        p = l !== this.scrollState.lastTargetOffset;
      if (!p && BRi(l, this.getScrollOffset())) {
        if (this.scrollState.stableFrames++, this.scrollState.stableFrames >= u) {
          this.scrollState = null;
          return;
        }
      } else this.scrollState.stableFrames = 0, p && (this.scrollState.lastTargetOffset = l, this.scrollState.behavior = "auto", this._scrollToOffset(l, {
        adjustments: void 0,
        behavior: "auto"
      }));
      this.scheduleScrollReconcile();
    }
  };
i(XHr, "Virtualizer");
var KRi = XHr,
  YHr = i((r, e, a, s) => {
    for (; r <= e;) {
      const l = (r + e) / 2 | 0,
        u = a(l);
      if (u < s) r = l + 1;else if (u > s) e = l - 1;else return l;
    }
    return r > 0 ? r - 1 : 0;
  }, "findNearestBinarySearch");
function JHr({
  measurements: r,
  outerSize: e,
  scrollOffset: a,
  lanes: s
}) {
  const l = r.length - 1,
    u = i(b => r[b].start, "getOffset");
  if (r.length <= s) return {
    startIndex: 0,
    endIndex: l
  };
  let p = YHr(0, l, u, a),
    m = p;
  if (s === 1) for (; m < l && r[m].end < a + e;) m++;else if (s > 1) {
    const b = Array(s).fill(0);
    for (; m < l && b.some(_ => _ < a + e);) {
      const _ = r[m];
      b[_.lane] = _.end, m++;
    }
    const g = Array(s).fill(a + e);
    for (; p >= 0 && g.some(_ => _ >= a);) {
      const _ = r[p];
      g[_.lane] = _.start, p--;
    }
    p = Math.max(0, p - p % s), m = Math.min(l, m + (s - 1 - m % s));
  }
  return {
    startIndex: p,
    endIndex: m
  };
}
i(JHr, "calculateRange");
var QHr = typeof document < "u" ? n$e.useLayoutEffect : n$e.useEffect;
function eVr({
  useFlushSync: r = !0,
  ...e
}) {
  const a = n$e.useReducer(() => ({}), {})[1],
    s = {
      ...e,
      onChange: i((u, p) => {
        var m;
        r && p ? hyi(a) : a(), (m = e.onChange) == null || m.call(e, u, p);
      }, "onChange")
    },
    [l] = n$e.useState(() => new KRi(s));
  return l.setOptions(s), QHr(() => l._didMount(), []), QHr(() => l._willUpdate()), l;
}
i(eVr, "useVirtualizerBase");
function tVr(r) {
  return eVr({
    observeElementRect: WRi,
    observeElementOffset: HRi,
    scrollToFn: ZRi,
    ...r
  });
}
i(tVr, "useVirtualizer");
var oQt = 30,
  XRi = 5,
  nVr = gyi(null);
function rVr(r) {
  const e = xXn(6),
    {
      ref: a,
      style: s
    } = r,
    l = byi(nVr),
    u = l === null ? void 0 : l.index + 1,
    p = l?.setSize,
    m = l?.index,
    b = a ?? null;
  let g;
  return e[0] !== s || e[1] !== u || e[2] !== p || e[3] !== m || e[4] !== b ? (g = {
    "aria-posinset": u,
    "aria-setsize": p,
    index: m,
    ref: b,
    style: s
  }, e[0] = s, e[1] = u, e[2] = p, e[3] = m, e[4] = b, e[5] = g) : g = e[5], g;
}
i(rVr, "useVirtualizedComboboxItemProps");
function sQt({
  children: r,
  contentClassName: e,
  contentStyle: a,
  estimateSize: s = oQt,
  rows: l,
  virtualizerRef: u
}) {
  const [p, m] = _yi(null),
    b = l.map((j, L) => sVr(j, L)),
    g = l.map((j, L) => (typeof s == "number" ? s : s(j.item, L)) + (j.beforeEstimateSize ?? 0)),
    {
      committedSnapshotRef: _,
      previousCommittedSnapshot: k,
      snapshot: x
    } = aVr(b, g),
    C = r$e(j => x.estimateSequence[j] ?? oQt, [x.estimateSequence]),
    E = r$e(j => {
      const L = x.keySequence[j];
      return j < x.estimateSequence.length && L !== void 0 ? L : `virtualized-missing:${j}`;
    }, [x.estimateSequence, x.keySequence]),
    A = r$e(() => p, [p]),
    $ = tVr({
      count: x.count,
      estimateSize: C,
      getItemKey: E,
      getScrollElement: A,
      overscan: XRi
    }),
    I = r$e(j => {
      m(j?.viewportElement ?? null);
    }, []);
  BEt(() => {
    k === null || k.keySequence === x.keySequence || oVr(k.keySequence, x.keySequence) || $.scrollToOffset(0);
  }, [k, $, x.keySequence]), yyi(u, () => {
    const j = {
      count: x.count,
      estimateSize: C,
      getItemKey: E,
      token: x.token,
      virtualizer: $
    };
    return {
      scrollToHighlightedIndex(L, z) {
        z !== "pointer" && queueMicrotask(() => {
          const B = j.virtualizer.options;
          _.current?.token !== j.token || B.count !== j.count || B.getItemKey !== j.getItemKey || B.estimateSize !== j.estimateSize || L < 0 || L >= j.count || j.virtualizer.scrollToIndex(L, {
            align: "auto"
          });
        });
      }
    };
  }, [_, C, E, $, x.count, x.token]);
  const R = $.getVirtualItems(),
    M = [];
  for (const j of R) {
    const L = l[j.index]?.group,
      z = M.at(-1);
    z !== void 0 && z.group?.key === L?.key ? z.items.push(j) : M.push({
      group: L,
      items: [j]
    });
  }
  function P(j) {
    const L = l[j.index];
    if (L === void 0) return null;
    const z = {
        left: 0,
        position: "absolute",
        top: 0,
        transform: `translateY(${j.start}px)`,
        width: "100%"
      },
      B = {
        index: j.index,
        setSize: l.length
      };
    return CXn("div", {
      "data-component": "combobox-virtualized-row",
      "data-index": j.index,
      ref: $.measureElement,
      role: "presentation",
      style: z,
      children: [L.before, JX(nVr.Provider, {
        value: B,
        children: r(L.item, j.index)
      })]
    }, j.key);
  }
  return i(P, "renderVirtualItem"), JX(Qbe, {
    ref: I,
    hidden: l.length === 0,
    children: JX("div", {
      className: e,
      "data-component": "combobox-virtualized-content",
      style: a,
      children: JX("div", {
        "data-component": "combobox-virtualized-window",
        role: "presentation",
        style: {
          height: $.getTotalSize(),
          position: "relative",
          width: "100%"
        },
        children: M.map(j => {
          const L = j.group;
          if (L === void 0) return j.items.map(P);
          const z = L.label !== void 0;
          return CXn(xd.Group, {
            role: z ? "group" : "presentation",
            children: [z ? JX(xd.GroupLabel, {
              className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1y332i5 ui-1y7amh ui-1jyxor1 ui-h9i6ac ui-b3r6kr ui-zpqnlu ui-uxw1ft ui-c342km",
              children: L.label
            }) : null, j.items.map(P)]
          }, `virtualized-group:${L.key}`);
        })
      })
    })
  });
}
i(sQt, "VirtualizedComboboxRowsWindow");
function iVr(r) {
  const e = xXn(12),
    {
      children: a,
      contentClassName: s,
      contentStyle: l,
      estimateSize: u,
      getItemKey: p,
      items: m,
      virtualizerRef: b
    } = r,
    g = u === void 0 ? oQt : u;
  let _;
  if (e[0] !== p || e[1] !== m) {
    let C;
    e[3] !== p ? (C = i(E => ({
      item: E,
      key: p(E)
    }), "t3"), e[3] = p, e[4] = C) : C = e[4], _ = m.map(C), e[0] = p, e[1] = m, e[2] = _;
  } else _ = e[2];
  const k = _;
  let x;
  return e[5] !== a || e[6] !== s || e[7] !== l || e[8] !== g || e[9] !== k || e[10] !== b ? (x = JX(sQt, {
    contentClassName: s,
    contentStyle: l,
    estimateSize: g,
    rows: k,
    virtualizerRef: b,
    children: a
  }), e[5] = a, e[6] = s, e[7] = l, e[8] = g, e[9] = k, e[10] = b, e[11] = x) : x = e[11], x;
}
i(iVr, "VirtualizedComboboxWindow");
function aVr(r, e) {
  const a = wyi(null),
    s = a.current,
    l = s !== null && cQt(s.keySequence, r) ? s.keySequence : r,
    u = s !== null && cQt(s.estimateSequence, e) ? s.estimateSequence : e,
    p = r.length,
    m = s !== null && s.count === p && s.keySequence === l && s.estimateSequence === u ? s : {
      count: p,
      estimateSequence: u,
      keySequence: l,
      token: {}
    };
  return BEt(() => {
    a.current = m;
  }, [m]), BEt(() => () => {
    a.current = null;
  }, []), {
    committedSnapshotRef: a,
    previousCommittedSnapshot: s,
    snapshot: m
  };
}
i(aVr, "useCommittedVirtualRowsSnapshot");
function cQt(r, e) {
  return r.length === e.length && r.every((a, s) => Object.is(a, e[s]));
}
i(cQt, "haveSameSequence");
function oVr(r, e) {
  return r.length <= e.length && r.every((a, s) => Object.is(a, e[s]));
}
i(oVr, "isSequencePrefix");
function sVr(r, e) {
  if (r === void 0) return `virtualized-missing:${e}`;
  const a = typeof r.key == "number" ? `number:${r.key}` : `string:${r.key}`;
  return r.group === void 0 ? `virtualized-option:${a}` : `virtualized-option:group:${r.group.key.length}:${r.group.key}:${a}`;
}
i(sVr, "getVirtualizedComboboxRowKey");
function cVr(r, e) {
  r.current?.scrollToHighlightedIndex(e.index, e.reason);
}
i(cVr, "handleVirtualizedComboboxHighlight"), Aa(), s3(), K_();
var lQt = i$e(null),
  uQt = i$e(null);
function lVr(r) {
  const e = qEt(lQt);
  if (e === null) throw new Error(`SearchMenu.${r} must be used within SearchMenu.Content or SearchMenu.SubMenuSearchContent`);
  return e;
}
i(lVr, "useSearchMenuContentContext");
var dQt = i$e(null);
function uVr() {
  return qEt(dQt);
}
i(uVr, "useSearchMenuVisibleItems");
function uOe(r) {
  return mQt("none", r);
}
i(uOe, "createProgrammaticChangeDetails");
function pQt(r) {
  return mQt("escape-key", r);
}
i(pQt, "createEscapeKeyChangeDetails");
function mQt(r, e) {
  let a = !1,
    s = !1;
  return {
    allowPropagation: i(() => {
      s = !0;
    }, "allowPropagation"),
    cancel: i(() => {
      a = !0;
    }, "cancel"),
    event: e,
    get isCanceled() {
      return a;
    },
    get isPropagationAllowed() {
      return s;
    },
    preventUnmountOnClose: i(() => {}, "preventUnmountOnClose"),
    reason: r,
    trigger: void 0
  };
}
i(mQt, "createChangeDetails");
var dVr = i$e(null);
function fQt() {
  return qEt(dVr);
}
i(fQt, "useOptionalSearchMenuRootInternalContext");
function pVr(r) {
  const e = vyi(3),
    {
      children: a,
      value: s
    } = r;
  let l;
  return e[0] !== a || e[1] !== s ? (l = kyi(dVr.Provider, {
    value: s,
    children: a
  }), e[0] = a, e[1] = s, e[2] = l) : l = e[2], l;
}
i(pVr, "SearchMenuRootInternalProvider");
function T1(r) {
  const e = fQt();
  if (e === null) throw new Error(`SearchMenu.${r} must be used within SearchMenu.Root`);
  return e;
}
i(T1, "useSearchMenuRootInternalContext");
var YRi = "input, textarea, select, [contenteditable=''], [contenteditable='true']",
  JRi = '[data-component="search-menu-input"]',
  QRi = new Set(["Escape", "Tab"]);
function hQt(r) {
  return typeof Element < "u" && r instanceof Element ? r : typeof Node < "u" && r instanceof Node ? r.parentElement : null;
}
i(hQt, "searchMenuEventTargetElement");
function gQt(r) {
  return hQt(r)?.closest(YRi) != null;
}
i(gQt, "searchMenuEventTargetIsEditableField");
function bQt(r) {
  return hQt(r)?.closest(JRi) != null;
}
i(bQt, "searchMenuEventTargetIsFilterInput");
function K1e(r) {
  gQt(r.target) && (bQt(r.target) || r.type === "keydown" && r.key !== void 0 && QRi.has(r.key) || r.preventBaseUIHandler());
}
i(K1e, "preventSearchMenuForwardingFromEditableField");
function yQt() {
  return {
    onFocus: K1e,
    onKeyDown: K1e
  };
}
i(yQt, "searchMenuPopupEditableFieldProps"), X_(), w1(), zo(), Aa(), e3();
function mVr() {
  const r = new Map(),
    e = new Set();
  let a;
  const s = i(() => e.forEach(l => l()), "notify");
  return {
    getTargetId: i(() => a == null ? a : r.get(a.value) ?? null, "getTargetId"),
    highlight: i((l, u) => {
      a = u === "keyboard" ? {
        value: l
      } : u === "pointer" ? void 0 : null, s();
    }, "highlight"),
    register: i((l, u) => (r.set(l, u), s(), () => {
      r.get(l) === u && (r.delete(l), s());
    }), "register"),
    subscribe: i(l => (e.add(l), () => e.delete(l)), "subscribe")
  };
}
i(mVr, "createSearchMenuTooltipTargets");
function fVr(r) {
  const e = EXn(7),
    {
      children: a
    } = r,
    {
      isOpen: s,
      tooltipTargets: l
    } = T1("List"),
    u = Bd(),
    p = Tyi(l.subscribe, l.getTargetId, l.getTargetId),
    m = !s,
    b = u === "rtl" ? "left-start" : "right-start";
  let g;
  e[0] !== a || e[1] !== p || e[2] !== b ? (g = AXn(PDe, {
    controlledTargetId: p,
    placement: b,
    children: a
  }), e[0] = a, e[1] = p, e[2] = b, e[3] = g) : g = e[3];
  let _;
  return e[4] !== m || e[5] !== g ? (_ = AXn(WQ, {
    dismiss: m,
    children: g
  }), e[4] = m, e[5] = g, e[6] = _) : _ = e[6], _;
}
i(fVr, "SearchMenuItemTooltipLayer");
function hVr(r, e) {
  const a = EXn(6),
    {
      tooltipTargets: s
    } = T1("Item"),
    l = Ayi();
  let u, p;
  return a[0] !== e || a[1] !== l || a[2] !== s || a[3] !== r ? (u = i(() => e ? s.register(r, l) : void 0, "t0"), p = [e, l, s, r], a[0] = e, a[1] = l, a[2] = s, a[3] = r, a[4] = u, a[5] = p) : (u = a[4], p = a[5]), Eyi(u, p), l;
}
i(hVr, "useSearchMenuTooltipTargetId");
var gVr = {
  itemIndicator: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-l56j7k",
    kmuXW: "ui-2lah0s",
    $$css: !0
  }
};
function bVr(r, e) {
  const a = QX(6),
    {
      allowActivation: s
    } = T1(r),
    l = yLr(s);
  let u;
  a[0] !== s || a[1] !== e ? (u = i(b => {
    if (!s(b.currentTarget.ownerDocument)) {
      b.preventBaseUIHandler();
      return;
    }
    const g = fZt(b.nativeEvent);
    e?.(g), g.defaultPrevented && b.preventBaseUIHandler();
  }, "t0"), a[0] = s, a[1] = e, a[2] = u) : u = a[2];
  const p = u;
  let m;
  return a[3] !== p || a[4] !== l ? (m = {
    handleClick: p,
    handleMouseDown: l
  }, a[3] = p, a[4] = l, a[5] = m) : m = a[5], m;
}
i(bVr, "useSearchMenuItemActivation");
var eMi = ["aria-expanded", "className", "disabled", "id", "role", "style", "tabIndex", "type"];
function yVr(r) {
  const e = {
    ...r
  };
  for (const a of eMi) Reflect.deleteProperty(e, a);
  return e;
}
i(yVr, "stripSearchMenuDetachedTriggerProps");
function wQt(r) {
  return xyi(r) && r.type === _Qt;
}
i(wQt, "isItemIndicator");