var dCn,
  q3a,
  yxp = L({
    "ComboboxItemIndicator.js"() {
      E(), gxp(), KRe(), FZ(), Nm(), Noe(), dCn = fGr.forwardRef(function (e, n) {
        const {
          selected: i
        } = fxp();
        return e.keepMounted || i ? W5S(q3a, {
          ...e,
          ref: n
        }) : null;
      }), process.env.NODE_ENV !== "production" && (dCn.displayName = "ComboboxItemIndicator"), q3a = fGr.memo(fGr.forwardRef((t, e) => {
        const {
            render: n,
            className: i,
            style: r,
            keepMounted: s,
            ...o
          } = t,
          {
            selected: a
          } = fxp(),
          l = fGr.useRef(null),
          {
            transitionStatus: c,
            setMounted: u
          } = VRe(a),
          h = Dm("span", t, {
            ref: [e, l],
            state: {
              selected: a,
              transitionStatus: c
            },
            props: [{
              "aria-hidden": !0,
              children: "\u2714\uFE0F"
            }, o],
            stateAttributesMapping: mne
          });
        return OZ({
          batch: !0,
          enabled: !a,
          open: a,
          ref: l,
          onComplete() {
            a || u(!1);
          }
        }), h;
      })), process.env.NODE_ENV !== "production" && (q3a.displayName = "Inner");
    }
  });
import * as G5S from "./react-runtime/react/esm-index-production.js";
var gGr,
  Sxp = L({
    "ComboboxEmpty.js"() {
      E(), Nm(), Cae(), exp(), gGr = G5S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            ...a
          } = e,
          {
            filteredItems: l
          } = aCn(),
          c = F_e(),
          u = QIp(),
          d = l.length === 0 ? o : null;
        return Dm("div", e, {
          ref: [n, c.context.emptyRef, u],
          props: [{
            children: d,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": !0
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (gGr.displayName = "ComboboxEmpty");
    }
  });
function jWt() {
  return aCn().filteredItems;
}
var kxp = L({
  "useFilteredItems.js"() {
    E(), Cae();
  }
});
function hCn(t, e, n) {
  let i = n.initialDeps ?? [],
    r,
    s = !0;
  function o() {
    var a, l, c;
    let u;
    n.key && (a = n.debug) != null && a.call(n) && (u = Date.now());
    const d = t();
    if (!(d.length !== i.length || d.some((f, g) => i[g] !== f))) return r;
    i = d;
    let p;
    if (n.key && (l = n.debug) != null && l.call(n) && (p = Date.now()), r = e(...d), n.key && (c = n.debug) != null && c.call(n)) {
      const f = Math.round((Date.now() - u) * 100) / 100,
        g = Math.round((Date.now() - p) * 100) / 100,
        _ = g / 16,
        b = (y, S) => {
          for (y = String(y); y.length < S;) y = " " + y;
          return y;
        };
      console.info(`%c\u23F1 ${b(g, 5)} /${b(f, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * _, 120))}deg 100% 31%);`, n?.key);
    }
    return n?.onChange && !(s && n.skipInitialOnChange) && n.onChange(r), s = !1, r;
  }
  return o.updateDeps = a => {
    i = a;
  }, o;
}
function wxp(t, e) {
  if (t === void 0) throw new Error(`Unexpected undefined${e ? `: ${e}` : ""}`);
  return t;
}
var Cxp,
  Txp,
  q5S = L({
    "utils.js"() {
      E(), Cxp = (t, e) => Math.abs(t - e) < 1.01, Txp = (t, e, n) => {
        let i;
        return function (...r) {
          t.clearTimeout(i), i = t.setTimeout(() => e.apply(this, r), n);
        };
      };
    }
  });
function z5S({
  measurements: t,
  outerSize: e,
  scrollOffset: n,
  lanes: i
}) {
  const r = t.length - 1,
    s = l => t[l].start;
  if (t.length <= i) return {
    startIndex: 0,
    endIndex: r
  };
  let o = Y3a(0, r, s, n),
    a = o;
  if (i === 1) for (; a < r && t[a].end < n + e;) a++;else if (i > 1) {
    const l = Array(i).fill(0);
    for (; a < r && l.some(u => u < n + e);) {
      const u = t[a];
      l[u.lane] = u.end, a++;
    }
    const c = Array(i).fill(n + e);
    for (; o >= 0 && c.some(u => u >= n);) {
      const u = t[o];
      c[u.lane] = u.start, o--;
    }
    o = Math.max(0, o - o % i), a = Math.min(r, a + (i - 1 - a % i));
  }
  return {
    startIndex: o,
    endIndex: a
  };
}
var z3a,
  Exp,
  Ixp,
  xxp,
  V3a,
  K3a,
  Axp,
  Rxp,
  Pxp,
  Mxp,
  Y3a,
  V5S = L({
    "index.js"() {
      E(), q5S(), z3a = t => {
        const {
          offsetWidth: e,
          offsetHeight: n
        } = t;
        return {
          width: e,
          height: n
        };
      }, Exp = t => t, Ixp = t => {
        const e = Math.max(t.startIndex - t.overscan, 0),
          n = Math.min(t.endIndex + t.overscan, t.count - 1),
          i = [];
        for (let r = e; r <= n; r++) i.push(r);
        return i;
      }, xxp = (t, e) => {
        const n = t.scrollElement;
        if (!n) return;
        const i = t.targetWindow;
        if (!i) return;
        const r = o => {
          const {
            width: a,
            height: l
          } = o;
          e({
            width: Math.round(a),
            height: Math.round(l)
          });
        };
        if (r(z3a(n)), !i.ResizeObserver) return () => {};
        const s = new i.ResizeObserver(o => {
          const a = () => {
            const l = o[0];
            if (l?.borderBoxSize) {
              const c = l.borderBoxSize[0];
              if (c) {
                r({
                  width: c.inlineSize,
                  height: c.blockSize
                });
                return;
              }
            }
            r(z3a(n));
          };
          t.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(a) : a();
        });
        return s.observe(n, {
          box: "border-box"
        }), () => {
          s.unobserve(n);
        };
      }, V3a = {
        passive: !0
      }, K3a = typeof window > "u" ? !0 : "onscrollend" in window, Axp = (t, e) => {
        const n = t.scrollElement;
        if (!n) return;
        const i = t.targetWindow;
        if (!i) return;
        let r = 0;
        const s = t.options.useScrollendEvent && K3a ? () => {} : Txp(i, () => {
            e(r, !1);
          }, t.options.isScrollingResetDelay),
          o = u => () => {
            const {
              horizontal: d,
              isRtl: h
            } = t.options;
            r = d ? n.scrollLeft * (h && -1 || 1) : n.scrollTop, s(), e(r, u);
          },
          a = o(!0),
          l = o(!1);
        n.addEventListener("scroll", a, V3a);
        const c = t.options.useScrollendEvent && K3a;
        return c && n.addEventListener("scrollend", l, V3a), () => {
          n.removeEventListener("scroll", a), c && n.removeEventListener("scrollend", l);
        };
      }, Rxp = (t, e, n) => {
        if (e?.borderBoxSize) {
          const i = e.borderBoxSize[0];
          if (i) return Math.round(i[n.options.horizontal ? "inlineSize" : "blockSize"]);
        }
        return t[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
      }, Pxp = (t, {
        adjustments: e = 0,
        behavior: n
      }, i) => {
        var r, s;
        const o = t + e;
        (s = (r = i.scrollElement) == null ? void 0 : r.scrollTo) == null || s.call(r, {
          [i.options.horizontal ? "left" : "top"]: o,
          behavior: n
        });
      }, Mxp = class {
        constructor(t) {
          this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this.itemSizeCache = new Map(), this.laneAssignments = new Map(), this.pendingMeasuredCacheIndexes = [], this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = new Map(), this.now = () => {
            var e, n, i;
            return ((i = (n = (e = this.targetWindow) == null ? void 0 : e.performance) == null ? void 0 : n.now) == null ? void 0 : i.call(n)) ?? Date.now();
          }, this.observer = (() => {
            let e = null;
            const n = () => e || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : e = new this.targetWindow.ResizeObserver(i => {
              i.forEach(r => {
                const s = () => {
                  const o = r.target,
                    a = this.indexFromElement(o);
                  if (!o.isConnected) {
                    this.observer.unobserve(o);
                    return;
                  }
                  this.shouldMeasureDuringScroll(a) && this.resizeItem(a, this.options.measureElement(o, r, this));
                };
                this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
              });
            }));
            return {
              disconnect: () => {
                var i;
                (i = n()) == null || i.disconnect(), e = null;
              },
              observe: i => {
                var r;
                return (r = n()) == null ? void 0 : r.observe(i, {
                  box: "border-box"
                });
              },
              unobserve: i => {
                var r;
                return (r = n()) == null ? void 0 : r.unobserve(i);
              }
            };
          })(), this.range = null, this.setOptions = e => {
            Object.entries(e).forEach(([n, i]) => {
              typeof i > "u" && delete e[n];
            }), this.options = {
              debug: !1,
              initialOffset: 0,
              overscan: 1,
              paddingStart: 0,
              paddingEnd: 0,
              scrollPaddingStart: 0,
              scrollPaddingEnd: 0,
              horizontal: !1,
              getItemKey: Exp,
              rangeExtractor: Ixp,
              onChange: () => {},
              measureElement: Rxp,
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
              ...e
            };
          }, this.notify = e => {
            var n, i;
            (i = (n = this.options).onChange) == null || i.call(n, this, e);
          }, this.maybeNotify = hCn(() => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]), e => {
            this.notify(e);
          }, {
            key: !1,
            debug: () => this.options.debug,
            initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]
          }), this.cleanup = () => {
            this.unsubs.filter(Boolean).forEach(e => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.scrollElement = null, this.targetWindow = null;
          }, this._didMount = () => () => {
            this.cleanup();
          }, this._willUpdate = () => {
            var e;
            const n = this.options.enabled ? this.options.getScrollElement() : null;
            if (this.scrollElement !== n) {
              if (this.cleanup(), !n) {
                this.maybeNotify();
                return;
              }
              this.scrollElement = n, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = ((e = this.scrollElement) == null ? void 0 : e.window) ?? null, this.elementsCache.forEach(i => {
                this.observer.observe(i);
              }), this.unsubs.push(this.options.observeElementRect(this, i => {
                this.scrollRect = i, this.maybeNotify();
              })), this.unsubs.push(this.options.observeElementOffset(this, (i, r) => {
                this.scrollAdjustments = 0, this.scrollDirection = r ? this.getScrollOffset() < i ? "forward" : "backward" : null, this.scrollOffset = i, this.isScrolling = r, this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
              })), this._scrollToOffset(this.getScrollOffset(), {
                adjustments: void 0,
                behavior: void 0
              });
            }
          }, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (e, n) => {
            const i = new Map(),
              r = new Map();
            for (let s = n - 1; s >= 0; s--) {
              const o = e[s];
              if (i.has(o.lane)) continue;
              const a = r.get(o.lane);
              if (a == null || o.end > a.end ? r.set(o.lane, o) : o.end < a.end && i.set(o.lane, !0), i.size === this.options.lanes) break;
            }
            return r.size === this.options.lanes ? Array.from(r.values()).sort((s, o) => s.end === o.end ? s.index - o.index : s.end - o.end)[0] : void 0;
          }, this.getMeasurementOptions = hCn(() => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled, this.options.lanes], (e, n, i, r, s, o) => (this.prevLanes !== void 0 && this.prevLanes !== o && (this.lanesChangedFlag = !0), this.prevLanes = o, this.pendingMeasuredCacheIndexes = [], {
            count: e,
            paddingStart: n,
            scrollMargin: i,
            getItemKey: r,
            enabled: s,
            lanes: o
          }), {
            key: !1
          }), this.getMeasurements = hCn(() => [this.getMeasurementOptions(), this.itemSizeCache], ({
            count: e,
            paddingStart: n,
            scrollMargin: i,
            getItemKey: r,
            enabled: s,
            lanes: o
          }, a) => {
            if (!s) return this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
            if (this.laneAssignments.size > e) for (const d of this.laneAssignments.keys()) d >= e && this.laneAssignments.delete(d);
            this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMeasuredCacheIndexes = []), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach(d => {
              this.itemSizeCache.set(d.key, d.size);
            }));
            const l = this.lanesSettling ? 0 : this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
            this.pendingMeasuredCacheIndexes = [], this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1);
            const c = this.measurementsCache.slice(0, l),
              u = new Array(o).fill(void 0);
            for (let d = 0; d < l; d++) {
              const h = c[d];
              h && (u[h.lane] = d);
            }
            for (let d = l; d < e; d++) {
              const h = r(d),
                p = this.laneAssignments.get(d);
              let f, g;
              if (p !== void 0 && this.options.lanes > 1) {
                f = p;
                const S = u[f],
                  k = S !== void 0 ? c[S] : void 0;
                g = k ? k.end + this.options.gap : n + i;
              } else {
                const S = this.options.lanes === 1 ? c[d - 1] : this.getFurthestMeasurement(c, d);
                g = S ? S.end + this.options.gap : n + i, f = S ? S.lane : d % this.options.lanes, this.options.lanes > 1 && this.laneAssignments.set(d, f);
              }
              const _ = a.get(h),
                b = typeof _ == "number" ? _ : this.options.estimateSize(d),
                y = g + b;
              c[d] = {
                index: d,
                start: g,
                size: b,
                end: y,
                key: h,
                lane: f
              }, u[f] = d;
            }
            return this.measurementsCache = c, c;
          }, {
            key: !1,
            debug: () => this.options.debug
          }), this.calculateRange = hCn(() => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes], (e, n, i, r) => this.range = e.length > 0 && n > 0 ? z5S({
            measurements: e,
            outerSize: n,
            scrollOffset: i,
            lanes: r
          }) : null, {
            key: !1,
            debug: () => this.options.debug
          }), this.getVirtualIndexes = hCn(() => {
            let e = null,
              n = null;
            const i = this.calculateRange();
            return i && (e = i.startIndex, n = i.endIndex), this.maybeNotify.updateDeps([this.isScrolling, e, n]), [this.options.rangeExtractor, this.options.overscan, this.options.count, e, n];
          }, (e, n, i, r, s) => r === null || s === null ? [] : e({
            startIndex: r,
            endIndex: s,
            overscan: n,
            count: i
          }), {
            key: !1,
            debug: () => this.options.debug
          }), this.indexFromElement = e => {
            const n = this.options.indexAttribute,
              i = e.getAttribute(n);
            return i ? parseInt(i, 10) : (console.warn(`Missing attribute name '${n}={index}' on measured element.`), -1);
          }, this.shouldMeasureDuringScroll = e => {
            var n;
            if (!this.scrollState || this.scrollState.behavior !== "smooth") return !0;
            const i = this.scrollState.index ?? ((n = this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)) == null ? void 0 : n.index);
            if (i !== void 0 && this.range) {
              const r = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)),
                s = Math.max(0, i - r),
                o = Math.min(this.options.count - 1, i + r);
              return e >= s && e <= o;
            }
            return !0;
          }, this.measureElement = e => {
            if (!e) {
              this.elementsCache.forEach((s, o) => {
                s.isConnected || (this.observer.unobserve(s), this.elementsCache.delete(o));
              });
              return;
            }
            const n = this.indexFromElement(e),
              i = this.options.getItemKey(n),
              r = this.elementsCache.get(i);
            r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(i, e)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(e, void 0, this));
          }, this.resizeItem = (e, n) => {
            var i;
            const r = this.measurementsCache[e];
            if (!r) return;
            const s = this.itemSizeCache.get(r.key) ?? r.size,
              o = n - s;
            o !== 0 && (((i = this.scrollState) == null ? void 0 : i.behavior) !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(r, o, this) : r.start < this.getScrollOffset() + this.scrollAdjustments) && (this.options.debug && console.info("correction", o), this._scrollToOffset(this.getScrollOffset(), {
              adjustments: this.scrollAdjustments += o,
              behavior: void 0
            })), this.pendingMeasuredCacheIndexes.push(r.index), this.itemSizeCache = new Map(this.itemSizeCache.set(r.key, n)), this.notify(!1));
          }, this.getVirtualItems = hCn(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, n) => {
            const i = [];
            for (let r = 0, s = e.length; r < s; r++) {
              const o = e[r],
                a = n[o];
              i.push(a);
            }
            return i;
          }, {
            key: !1,
            debug: () => this.options.debug
          }), this.getVirtualItemForOffset = e => {
            const n = this.getMeasurements();
            if (n.length !== 0) return wxp(n[Y3a(0, n.length - 1, i => wxp(n[i]).start, e)]);
          }, this.getMaxScrollOffset = () => {
            if (!this.scrollElement) return 0;
            if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
            {
              const e = this.scrollElement.document.documentElement;
              return this.options.horizontal ? e.scrollWidth - this.scrollElement.innerWidth : e.scrollHeight - this.scrollElement.innerHeight;
            }
          }, this.getOffsetForAlignment = (e, n, i = 0) => {
            if (!this.scrollElement) return 0;
            const r = this.getSize(),
              s = this.getScrollOffset();
            n === "auto" && (n = e >= s + r ? "end" : "start"), n === "center" ? e += (i - r) / 2 : n === "end" && (e -= r);
            const o = this.getMaxScrollOffset();
            return Math.max(Math.min(o, e), 0);
          }, this.getOffsetForIndex = (e, n = "auto") => {
            e = Math.max(0, Math.min(e, this.options.count - 1));
            const i = this.getSize(),
              r = this.getScrollOffset(),
              s = this.measurementsCache[e];
            if (!s) return;
            if (n === "auto") if (s.end >= r + i - this.options.scrollPaddingEnd) n = "end";else if (s.start <= r + this.options.scrollPaddingStart) n = "start";else return [r, n];
            if (n === "end" && e === this.options.count - 1) return [this.getMaxScrollOffset(), n];
            const o = n === "end" ? s.end + this.options.scrollPaddingEnd : s.start - this.options.scrollPaddingStart;
            return [this.getOffsetForAlignment(o, n, s.size), n];
          }, this.scrollToOffset = (e, {
            align: n = "start",
            behavior: i = "auto"
          } = {}) => {
            const r = this.getOffsetForAlignment(e, n),
              s = this.now();
            this.scrollState = {
              index: null,
              align: n,
              behavior: i,
              startedAt: s,
              lastTargetOffset: r,
              stableFrames: 0
            }, this._scrollToOffset(r, {
              adjustments: void 0,
              behavior: i
            }), this.scheduleScrollReconcile();
          }, this.scrollToIndex = (e, {
            align: n = "auto",
            behavior: i = "auto"
          } = {}) => {
            e = Math.max(0, Math.min(e, this.options.count - 1));
            const r = this.getOffsetForIndex(e, n);
            if (!r) return;
            const [s, o] = r,
              a = this.now();
            this.scrollState = {
              index: e,
              align: o,
              behavior: i,
              startedAt: a,
              lastTargetOffset: s,
              stableFrames: 0
            }, this._scrollToOffset(s, {
              adjustments: void 0,
              behavior: i
            }), this.scheduleScrollReconcile();
          }, this.scrollBy = (e, {
            behavior: n = "auto"
          } = {}) => {
            const i = this.getScrollOffset() + e,
              r = this.now();
            this.scrollState = {
              index: null,
              align: "start",
              behavior: n,
              startedAt: r,
              lastTargetOffset: i,
              stableFrames: 0
            }, this._scrollToOffset(i, {
              adjustments: void 0,
              behavior: n
            }), this.scheduleScrollReconcile();
          }, this.getTotalSize = () => {
            var e;
            const n = this.getMeasurements();
            let i;
            if (n.length === 0) i = this.options.paddingStart;else if (this.options.lanes === 1) i = ((e = n[n.length - 1]) == null ? void 0 : e.end) ?? 0;else {
              const r = Array(this.options.lanes).fill(null);
              let s = n.length - 1;
              for (; s >= 0 && r.some(o => o === null);) {
                const o = n[s];
                r[o.lane] === null && (r[o.lane] = o.end), s--;
              }
              i = Math.max(...r.filter(o => o !== null));
            }
            return Math.max(i - this.options.scrollMargin + this.options.paddingEnd, 0);
          }, this._scrollToOffset = (e, {
            adjustments: n,
            behavior: i
          }) => {
            this.options.scrollToFn(e, {
              behavior: i,
              adjustments: n
            }, this);
          }, this.measure = () => {
            this.itemSizeCache = new Map(), this.laneAssignments = new Map(), this.notify(!1);
          }, this.invalidateMeasurements = () => {
            this.itemSizeCache = new Map(this.itemSizeCache), this.notify(!1);
          }, this.setOptions(t);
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
          const n = this.scrollState.index != null ? this.getOffsetForIndex(this.scrollState.index, this.scrollState.align) : void 0,
            i = n ? n[0] : this.scrollState.lastTargetOffset,
            r = 1,
            s = i !== this.scrollState.lastTargetOffset;
          if (!s && Cxp(i, this.getScrollOffset())) {
            if (this.scrollState.stableFrames++, this.scrollState.stableFrames >= r) {
              this.scrollState = null;
              return;
            }
          } else this.scrollState.stableFrames = 0, s && (this.scrollState.lastTargetOffset = i, this.scrollState.behavior = "auto", this._scrollToOffset(i, {
            adjustments: void 0,
            behavior: "auto"
          }));
          this.scheduleScrollReconcile();
        }
      }, Y3a = (t, e, n, i) => {
        for (; t <= e;) {
          const r = (t + e) / 2 | 0,
            s = n(r);
          if (s < i) t = r + 1;else if (s > i) e = r - 1;else return r;
        }
        return t > 0 ? t - 1 : 0;
      };
    }
  });
import * as vGr from "./react-runtime/react/esm-index-production.js";
import { flushSync as K5S } from "./react-runtime/react-dom/esm-index-production.js";
function Y5S({
  useFlushSync: t = !0,
  ...e
}) {
  const n = vGr.useReducer(() => ({}), {})[1],
    i = {
      ...e,
      onChange: (s, o) => {
        var a;
        t && o ? K5S(n) : n(), (a = e.onChange) == null || a.call(e, s, o);
      }
    },
    [r] = vGr.useState(() => new Mxp(i));
  return r.setOptions(i), X3a(() => r._didMount(), []), X3a(() => r._willUpdate()), r;
}
function X5S(t) {
  return Y5S({
    observeElementRect: xxp,
    observeElementOffset: Axp,
    scrollToFn: Pxp,
    ...t
  });
}
var X3a,
  Q5S = L({
    "index.js"() {
      E(), V5S(), X3a = typeof document < "u" ? vGr.useLayoutEffect : vGr.useEffect;
    }
  });
import { jsxs as Dxp, jsx as pCn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Nxp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Z5S, useContext as J5S, useState as eFS, useCallback as _Gr, useLayoutEffect as Q3a, useImperativeHandle as tFS, useRef as nFS } from "./react-runtime/react/esm-index-production.js";
function Lxp(t) {
  const e = Nxp(6),
    {
      ref: n,
      style: i
    } = t,
    r = J5S(Z3a),
    s = r === null ? void 0 : r.index + 1,
    o = r?.setSize,
    a = r?.index,
    l = n ?? null;
  let c;
  return e[0] !== i || e[1] !== s || e[2] !== o || e[3] !== a || e[4] !== l ? (c = {
    "aria-posinset": s,
    "aria-setsize": o,
    index: a,
    ref: l,
    style: i
  }, e[0] = i, e[1] = s, e[2] = o, e[3] = a, e[4] = l, e[5] = c) : c = e[5], c;
}
function Oxp({
  children: t,
  contentClassName: e,
  contentStyle: n,
  estimateSize: i = mCn,
  rows: r,
  virtualizerRef: s
}) {
  const [o, a] = eFS(null),
    l = r.map((w, T) => sFS(w, T)),
    c = r.map((w, T) => (typeof i == "number" ? i : i(w.item, T)) + (w.beforeEstimateSize ?? 0)),
    {
      committedSnapshotRef: u,
      previousCommittedSnapshot: d,
      snapshot: h
    } = iFS(l, c),
    p = _Gr(w => h.estimateSequence[w] ?? mCn, [h.estimateSequence]),
    f = _Gr(w => {
      const T = h.keySequence[w];
      return w < h.estimateSequence.length && T !== void 0 ? T : `virtualized-missing:${w}`;
    }, [h.estimateSequence, h.keySequence]),
    g = _Gr(() => o, [o]),
    _ = X5S({
      count: h.count,
      estimateSize: p,
      getItemKey: f,
      getScrollElement: g,
      overscan: jxp
    }),
    b = _Gr(w => {
      a(w?.viewportElement ?? null);
    }, []);
  Q3a(() => {
    d === null || d.keySequence === h.keySequence || rFS(d.keySequence, h.keySequence) || _.scrollToOffset(0);
  }, [d, _, h.keySequence]), tFS(s, () => {
    const w = {
      count: h.count,
      estimateSize: p,
      getItemKey: f,
      token: h.token,
      virtualizer: _
    };
    return {
      scrollToHighlightedIndex(T, I) {
        I !== "pointer" && queueMicrotask(() => {
          const A = w.virtualizer.options;
          u.current?.token !== w.token || A.count !== w.count || A.getItemKey !== w.getItemKey || A.estimateSize !== w.estimateSize || T < 0 || T >= w.count || w.virtualizer.scrollToIndex(T, {
            align: "auto"
          });
        });
      }
    };
  }, [u, p, f, _, h.count, h.token]);
  const y = _.getVirtualItems(),
    S = [];
  for (const w of y) {
    const T = r[w.index]?.group,
      I = S.at(-1);
    I !== void 0 && I.group?.key === T?.key ? I.items.push(w) : S.push({
      group: T,
      items: [w]
    });
  }
  function k(w) {
    const T = r[w.index];
    if (T === void 0) return null;
    const I = {
        left: 0,
        position: "absolute",
        top: 0,
        transform: `translateY(${w.start}px)`,
        width: "100%"
      },
      A = {
        index: w.index,
        setSize: r.length
      };
    return Dxp("div", {
      "data-component": "combobox-virtualized-row",
      "data-index": w.index,
      ref: _.measureElement,
      role: "presentation",
      style: I,
      children: [T.before, pCn(Z3a.Provider, {
        value: A,
        children: t(T.item, w.index)
      })]
    }, w.key);
  }
  return pCn(lpi, {
    ref: b,
    hidden: r.length === 0,
    children: pCn("div", {
      className: e,
      "data-component": "combobox-virtualized-content",
      style: n,
      children: pCn("div", {
        "data-component": "combobox-virtualized-window",
        role: "presentation",
        style: {
          height: _.getTotalSize(),
          position: "relative",
          width: "100%"
        },
        children: S.map(w => {
          const T = w.group;
          if (T === void 0) return w.items.map(k);
          const I = T.label !== void 0;
          return Dxp(UWt, {
            role: I ? "group" : "presentation",
            children: [I ? pCn(lyi, {
              className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1y332i5 ui-1y7amh ui-1jyxor1 ui-h9i6ac ui-b3r6kr ui-zpqnlu ui-uxw1ft ui-c342km",
              children: T.label
            }) : null, w.items.map(k)]
          }, `virtualized-group:${T.key}`);
        })
      })
    })
  });
}
function Fxp(t) {
  const e = Nxp(12),
    {
      children: n,
      contentClassName: i,
      contentStyle: r,
      estimateSize: s,
      getItemKey: o,
      items: a,
      virtualizerRef: l
    } = t,
    c = s === void 0 ? mCn : s;
  let u;
  if (e[0] !== o || e[1] !== a) {
    let p;
    e[3] !== o ? (p = f => ({
      item: f,
      key: o(f)
    }), e[3] = o, e[4] = p) : p = e[4], u = a.map(p), e[0] = o, e[1] = a, e[2] = u;
  } else u = e[2];
  const d = u;
  let h;
  return e[5] !== n || e[6] !== i || e[7] !== r || e[8] !== c || e[9] !== d || e[10] !== l ? (h = pCn(Oxp, {
    contentClassName: i,
    contentStyle: r,
    estimateSize: c,
    rows: d,
    virtualizerRef: l,
    children: n
  }), e[5] = n, e[6] = i, e[7] = r, e[8] = c, e[9] = d, e[10] = l, e[11] = h) : h = e[11], h;
}
function iFS(t, e) {
  const n = nFS(null),
    i = n.current,
    r = i !== null && Bxp(i.keySequence, t) ? i.keySequence : t,
    s = i !== null && Bxp(i.estimateSequence, e) ? i.estimateSequence : e,
    o = t.length,
    a = i !== null && i.count === o && i.keySequence === r && i.estimateSequence === s ? i : {
      count: o,
      estimateSequence: s,
      keySequence: r,
      token: {}
    };
  return Q3a(() => {
    n.current = a;
  }, [a]), Q3a(() => () => {
    n.current = null;
  }, []), {
    committedSnapshotRef: n,
    previousCommittedSnapshot: i,
    snapshot: a
  };
}
function Bxp(t, e) {
  return t.length === e.length && t.every((n, i) => Object.is(n, e[i]));
}
function rFS(t, e) {
  return t.length <= e.length && t.every((n, i) => Object.is(n, e[i]));
}
function sFS(t, e) {
  if (t === void 0) return `virtualized-missing:${e}`;
  const n = typeof t.key == "number" ? `number:${t.key}` : `string:${t.key}`;
  return t.group === void 0 ? `virtualized-option:${n}` : `virtualized-option:group:${t.group.key.length}:${t.group.key}:${n}`;
}
function Uxp(t, e) {
  t.current?.scrollToHighlightedIndex(e.index, e.reason);
}
var mCn,
  jxp,
  Z3a,
  uyi = L({
    "combobox-virtualization.js"() {
      "use strict";

      E(), Q5S(), cpi(), H3a(), W3a(), mCn = 30, jxp = 5, Z3a = Z5S(null);
    }
  }),
  J3a,
  $xp = L({
    "menu-hover-block-scope.js"() {
      "use strict";

      E(), J3a = {
        "data-rootownerid": ""
      };
    }
  });
import { jsx as oFS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as aFS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as bGr, useContext as eNa } from "./react-runtime/react/esm-index-production.js";
function lFS(t) {
  const e = eNa(yGr);
  if (e === null) throw new Error(`SearchMenu.${t} must be used within SearchMenu.Content or SearchMenu.SubMenuSearchContent`);
  return e;
}
function cFS() {
  return eNa(kGr);
}
function tNa(t) {
  return Wxp("none", t);
}
function Hxp(t) {
  return Wxp("escape-key", t);
}
function Wxp(t, e) {
  let n = !1,
    i = !1;
  return {
    allowPropagation: () => {
      i = !0;
    },
    cancel: () => {
      n = !0;
    },
    event: e,
    get isCanceled() {
      return n;
    },
    get isPropagationAllowed() {
      return i;
    },
    preventUnmountOnClose: () => {},
    reason: t,
    trigger: void 0
  };
}
function Gxp() {
  return eNa(nNa);
}
function uFS(t) {
  const e = aFS(3),
    {
      children: n,
      value: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = oFS(nNa.Provider, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function Hne(t) {
  const e = Gxp();
  if (e === null) throw new Error(`SearchMenu.${t} must be used within SearchMenu.Root`);
  return e;
}
var yGr,
  SGr,
  kGr,
  nNa,
  $Wt = L({
    "search-menu-context.js"() {
      "use strict";

      E(), yGr = bGr(null), SGr = bGr(null), kGr = bGr(null), nNa = bGr(null);
    }
  });
function qxp(t) {
  return typeof Element < "u" && t instanceof Element ? t : typeof Node < "u" && t instanceof Node ? t.parentElement : null;
}
function zxp(t) {
  return qxp(t)?.closest(Yxp) != null;
}
function Vxp(t) {
  return qxp(t)?.closest(Xxp) != null;
}
function wGr(t) {
  zxp(t.target) && (Vxp(t.target) || t.type === "keydown" && t.key !== void 0 && Qxp.has(t.key) || t.preventBaseUIHandler());
}
function Kxp() {
  return {
    onFocus: wGr,
    onKeyDown: wGr
  };
}