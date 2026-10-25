var G9s,
  Zfu,
  Qfu,
  Jfu,
  j9s,
  V9s,
  evu,
  tvu,
  nvu,
  ivu,
  q9s,
  Xyv = W({
    "index.js"() {
      I(), Kyv(), G9s = e => {
        const {
          offsetWidth: t,
          offsetHeight: n
        } = e;
        return {
          width: t,
          height: n
        };
      }, Zfu = e => e, Qfu = e => {
        const t = Math.max(e.startIndex - e.overscan, 0),
          n = Math.min(e.endIndex + e.overscan, e.count - 1),
          i = [];
        for (let r = t; r <= n; r++) i.push(r);
        return i;
      }, Jfu = (e, t) => {
        const n = e.scrollElement;
        if (!n) return;
        const i = e.targetWindow;
        if (!i) return;
        const r = o => {
          const {
            width: a,
            height: c
          } = o;
          t({
            width: Math.round(a),
            height: Math.round(c)
          });
        };
        if (r(G9s(n)), !i.ResizeObserver) return () => {};
        const s = new i.ResizeObserver(o => {
          const a = () => {
            const c = o[0];
            if (c?.borderBoxSize) {
              const l = c.borderBoxSize[0];
              if (l) {
                r({
                  width: l.inlineSize,
                  height: l.blockSize
                });
                return;
              }
            }
            r(G9s(n));
          };
          e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(a) : a();
        });
        return s.observe(n, {
          box: "border-box"
        }), () => {
          s.unobserve(n);
        };
      }, j9s = {
        passive: !0
      }, V9s = typeof window > "u" ? !0 : "onscrollend" in window, evu = (e, t) => {
        const n = e.scrollElement;
        if (!n) return;
        const i = e.targetWindow;
        if (!i) return;
        let r = 0;
        const s = e.options.useScrollendEvent && V9s ? () => {} : Xfu(i, () => {
            t(r, !1);
          }, e.options.isScrollingResetDelay),
          o = u => () => {
            const {
              horizontal: h,
              isRtl: p
            } = e.options;
            r = h ? n.scrollLeft * (p && -1 || 1) : n.scrollTop, s(), t(r, u);
          },
          a = o(!0),
          c = o(!1);
        n.addEventListener("scroll", a, j9s);
        const l = e.options.useScrollendEvent && V9s;
        return l && n.addEventListener("scrollend", c, j9s), () => {
          n.removeEventListener("scroll", a), l && n.removeEventListener("scrollend", c);
        };
      }, tvu = (e, t, n) => {
        if (t?.borderBoxSize) {
          const i = t.borderBoxSize[0];
          if (i) return Math.round(i[n.options.horizontal ? "inlineSize" : "blockSize"]);
        }
        return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
      }, nvu = (e, {
        adjustments: t = 0,
        behavior: n
      }, i) => {
        var r, s;
        const o = e + t;
        (s = (r = i.scrollElement) == null ? void 0 : r.scrollTo) == null || s.call(r, {
          [i.options.horizontal ? "left" : "top"]: o,
          behavior: n
        });
      }, ivu = class {
        constructor(e) {
          this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this.itemSizeCache = new Map(), this.laneAssignments = new Map(), this.pendingMeasuredCacheIndexes = [], this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = new Map(), this.now = () => {
            var t, n, i;
            return ((i = (n = (t = this.targetWindow) == null ? void 0 : t.performance) == null ? void 0 : n.now) == null ? void 0 : i.call(n)) ?? Date.now();
          }, this.observer = (() => {
            let t = null;
            const n = () => t || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : t = new this.targetWindow.ResizeObserver(i => {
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
                (i = n()) == null || i.disconnect(), t = null;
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
          })(), this.range = null, this.setOptions = t => {
            Object.entries(t).forEach(([n, i]) => {
              typeof i > "u" && delete t[n];
            }), this.options = {
              debug: !1,
              initialOffset: 0,
              overscan: 1,
              paddingStart: 0,
              paddingEnd: 0,
              scrollPaddingStart: 0,
              scrollPaddingEnd: 0,
              horizontal: !1,
              getItemKey: Zfu,
              rangeExtractor: Qfu,
              onChange: () => {},
              measureElement: tvu,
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
              ...t
            };
          }, this.notify = t => {
            var n, i;
            (i = (n = this.options).onChange) == null || i.call(n, this, t);
          }, this.maybeNotify = l$t(() => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]), t => {
            this.notify(t);
          }, {
            key: !1,
            debug: () => this.options.debug,
            initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]
          }), this.cleanup = () => {
            this.unsubs.filter(Boolean).forEach(t => t()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.scrollElement = null, this.targetWindow = null;
          }, this._didMount = () => () => {
            this.cleanup();
          }, this._willUpdate = () => {
            var t;
            const n = this.options.enabled ? this.options.getScrollElement() : null;
            if (this.scrollElement !== n) {
              if (this.cleanup(), !n) {
                this.maybeNotify();
                return;
              }
              this.scrollElement = n, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = ((t = this.scrollElement) == null ? void 0 : t.window) ?? null, this.elementsCache.forEach(i => {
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
          }, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (t, n) => {
            const i = new Map(),
              r = new Map();
            for (let s = n - 1; s >= 0; s--) {
              const o = t[s];
              if (i.has(o.lane)) continue;
              const a = r.get(o.lane);
              if (a == null || o.end > a.end ? r.set(o.lane, o) : o.end < a.end && i.set(o.lane, !0), i.size === this.options.lanes) break;
            }
            return r.size === this.options.lanes ? Array.from(r.values()).sort((s, o) => s.end === o.end ? s.index - o.index : s.end - o.end)[0] : void 0;
          }, this.getMeasurementOptions = l$t(() => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled, this.options.lanes], (t, n, i, r, s, o) => (this.prevLanes !== void 0 && this.prevLanes !== o && (this.lanesChangedFlag = !0), this.prevLanes = o, this.pendingMeasuredCacheIndexes = [], {
            count: t,
            paddingStart: n,
            scrollMargin: i,
            getItemKey: r,
            enabled: s,
            lanes: o
          }), {
            key: !1
          }), this.getMeasurements = l$t(() => [this.getMeasurementOptions(), this.itemSizeCache], ({
            count: t,
            paddingStart: n,
            scrollMargin: i,
            getItemKey: r,
            enabled: s,
            lanes: o
          }, a) => {
            if (!s) return this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
            if (this.laneAssignments.size > t) for (const h of this.laneAssignments.keys()) h >= t && this.laneAssignments.delete(h);
            this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMeasuredCacheIndexes = []), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach(h => {
              this.itemSizeCache.set(h.key, h.size);
            }));
            const c = this.lanesSettling ? 0 : this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
            this.pendingMeasuredCacheIndexes = [], this.lanesSettling && this.measurementsCache.length === t && (this.lanesSettling = !1);
            const l = this.measurementsCache.slice(0, c),
              u = new Array(o).fill(void 0);
            for (let h = 0; h < c; h++) {
              const p = l[h];
              p && (u[p.lane] = h);
            }
            for (let h = c; h < t; h++) {
              const p = r(h),
                g = this.laneAssignments.get(h);
              let f, v;
              if (g !== void 0 && this.options.lanes > 1) {
                f = g;
                const E = u[f],
                  x = E !== void 0 ? l[E] : void 0;
                v = x ? x.end + this.options.gap : n + i;
              } else {
                const E = this.options.lanes === 1 ? l[h - 1] : this.getFurthestMeasurement(l, h);
                v = E ? E.end + this.options.gap : n + i, f = E ? E.lane : h % this.options.lanes, this.options.lanes > 1 && this.laneAssignments.set(h, f);
              }
              const b = a.get(p),
                y = typeof b == "number" ? b : this.options.estimateSize(h),
                w = v + y;
              l[h] = {
                index: h,
                start: v,
                size: y,
                end: w,
                key: p,
                lane: f
              }, u[f] = h;
            }
            return this.measurementsCache = l, l;
          }, {
            key: !1,
            debug: () => this.options.debug
          }), this.calculateRange = l$t(() => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes], (t, n, i, r) => this.range = t.length > 0 && n > 0 ? Yyv({
            measurements: t,
            outerSize: n,
            scrollOffset: i,
            lanes: r
          }) : null, {
            key: !1,
            debug: () => this.options.debug
          }), this.getVirtualIndexes = l$t(() => {
            let t = null,
              n = null;
            const i = this.calculateRange();
            return i && (t = i.startIndex, n = i.endIndex), this.maybeNotify.updateDeps([this.isScrolling, t, n]), [this.options.rangeExtractor, this.options.overscan, this.options.count, t, n];
          }, (t, n, i, r, s) => r === null || s === null ? [] : t({
            startIndex: r,
            endIndex: s,
            overscan: n,
            count: i
          }), {
            key: !1,
            debug: () => this.options.debug
          }), this.indexFromElement = t => {
            const n = this.options.indexAttribute,
              i = t.getAttribute(n);
            return i ? parseInt(i, 10) : (console.warn(`Missing attribute name '${n}={index}' on measured element.`), -1);
          }, this.shouldMeasureDuringScroll = t => {
            var n;
            if (!this.scrollState || this.scrollState.behavior !== "smooth") return !0;
            const i = this.scrollState.index ?? ((n = this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)) == null ? void 0 : n.index);
            if (i !== void 0 && this.range) {
              const r = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)),
                s = Math.max(0, i - r),
                o = Math.min(this.options.count - 1, i + r);
              return t >= s && t <= o;
            }
            return !0;
          }, this.measureElement = t => {
            if (!t) {
              this.elementsCache.forEach((s, o) => {
                s.isConnected || (this.observer.unobserve(s), this.elementsCache.delete(o));
              });
              return;
            }
            const n = this.indexFromElement(t),
              i = this.options.getItemKey(n),
              r = this.elementsCache.get(i);
            r !== t && (r && this.observer.unobserve(r), this.observer.observe(t), this.elementsCache.set(i, t)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, void 0, this));
          }, this.resizeItem = (t, n) => {
            var i;
            const r = this.measurementsCache[t];
            if (!r) return;
            const s = this.itemSizeCache.get(r.key) ?? r.size,
              o = n - s;
            o !== 0 && (((i = this.scrollState) == null ? void 0 : i.behavior) !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(r, o, this) : r.start < this.getScrollOffset() + this.scrollAdjustments) && (this.options.debug && console.info("correction", o), this._scrollToOffset(this.getScrollOffset(), {
              adjustments: this.scrollAdjustments += o,
              behavior: void 0
            })), this.pendingMeasuredCacheIndexes.push(r.index), this.itemSizeCache = new Map(this.itemSizeCache.set(r.key, n)), this.notify(!1));
          }, this.getVirtualItems = l$t(() => [this.getVirtualIndexes(), this.getMeasurements()], (t, n) => {
            const i = [];
            for (let r = 0, s = t.length; r < s; r++) {
              const o = t[r],
                a = n[o];
              i.push(a);
            }
            return i;
          }, {
            key: !1,
            debug: () => this.options.debug
          }), this.getVirtualItemForOffset = t => {
            const n = this.getMeasurements();
            if (n.length !== 0) return Kfu(n[q9s(0, n.length - 1, i => Kfu(n[i]).start, t)]);
          }, this.getMaxScrollOffset = () => {
            if (!this.scrollElement) return 0;
            if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
            {
              const t = this.scrollElement.document.documentElement;
              return this.options.horizontal ? t.scrollWidth - this.scrollElement.innerWidth : t.scrollHeight - this.scrollElement.innerHeight;
            }
          }, this.getOffsetForAlignment = (t, n, i = 0) => {
            if (!this.scrollElement) return 0;
            const r = this.getSize(),
              s = this.getScrollOffset();
            n === "auto" && (n = t >= s + r ? "end" : "start"), n === "center" ? t += (i - r) / 2 : n === "end" && (t -= r);
            const o = this.getMaxScrollOffset();
            return Math.max(Math.min(o, t), 0);
          }, this.getOffsetForIndex = (t, n = "auto") => {
            t = Math.max(0, Math.min(t, this.options.count - 1));
            const i = this.getSize(),
              r = this.getScrollOffset(),
              s = this.measurementsCache[t];
            if (!s) return;
            if (n === "auto") if (s.end >= r + i - this.options.scrollPaddingEnd) n = "end";else if (s.start <= r + this.options.scrollPaddingStart) n = "start";else return [r, n];
            if (n === "end" && t === this.options.count - 1) return [this.getMaxScrollOffset(), n];
            const o = n === "end" ? s.end + this.options.scrollPaddingEnd : s.start - this.options.scrollPaddingStart;
            return [this.getOffsetForAlignment(o, n, s.size), n];
          }, this.scrollToOffset = (t, {
            align: n = "start",
            behavior: i = "auto"
          } = {}) => {
            const r = this.getOffsetForAlignment(t, n),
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
          }, this.scrollToIndex = (t, {
            align: n = "auto",
            behavior: i = "auto"
          } = {}) => {
            t = Math.max(0, Math.min(t, this.options.count - 1));
            const r = this.getOffsetForIndex(t, n);
            if (!r) return;
            const [s, o] = r,
              a = this.now();
            this.scrollState = {
              index: t,
              align: o,
              behavior: i,
              startedAt: a,
              lastTargetOffset: s,
              stableFrames: 0
            }, this._scrollToOffset(s, {
              adjustments: void 0,
              behavior: i
            }), this.scheduleScrollReconcile();
          }, this.scrollBy = (t, {
            behavior: n = "auto"
          } = {}) => {
            const i = this.getScrollOffset() + t,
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
            var t;
            const n = this.getMeasurements();
            let i;
            if (n.length === 0) i = this.options.paddingStart;else if (this.options.lanes === 1) i = ((t = n[n.length - 1]) == null ? void 0 : t.end) ?? 0;else {
              const r = Array(this.options.lanes).fill(null);
              let s = n.length - 1;
              for (; s >= 0 && r.some(o => o === null);) {
                const o = n[s];
                r[o.lane] === null && (r[o.lane] = o.end), s--;
              }
              i = Math.max(...r.filter(o => o !== null));
            }
            return Math.max(i - this.options.scrollMargin + this.options.paddingEnd, 0);
          }, this._scrollToOffset = (t, {
            adjustments: n,
            behavior: i
          }) => {
            this.options.scrollToFn(t, {
              behavior: i,
              adjustments: n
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
          const n = this.scrollState.index != null ? this.getOffsetForIndex(this.scrollState.index, this.scrollState.align) : void 0,
            i = n ? n[0] : this.scrollState.lastTargetOffset,
            r = 1,
            s = i !== this.scrollState.lastTargetOffset;
          if (!s && Yfu(i, this.getScrollOffset())) {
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
      }, q9s = (e, t, n, i) => {
        for (; e <= t;) {
          const r = (e + t) / 2 | 0,
            s = n(r);
          if (s < i) e = r + 1;else if (s > i) t = r - 1;else return r;
        }
        return e > 0 ? e - 1 : 0;
      };
    }
  });
import * as F9i from "./react-runtime/react/esm-index-production.js";
import { flushSync as Zyv } from "./react-runtime/react-dom/esm-index-production.js";
function Qyv({
  useFlushSync: e = !0,
  ...t
}) {
  const n = F9i.useReducer(() => ({}), {})[1],
    i = {
      ...t,
      onChange: (s, o) => {
        var a;
        e && o ? Zyv(n) : n(), (a = t.onChange) == null || a.call(t, s, o);
      }
    },
    [r] = F9i.useState(() => new ivu(i));
  return r.setOptions(i), z9s(() => r._didMount(), []), z9s(() => r._willUpdate()), r;
}
function Jyv(e) {
  return Qyv({
    observeElementRect: Jfu,
    observeElementOffset: evu,
    scrollToFn: nvu,
    ...e
  });
}
var z9s,
  eSv = W({
    "index.js"() {
      I(), Xyv(), z9s = typeof document < "u" ? F9i.useLayoutEffect : F9i.useEffect;
    }
  });
import { jsxs as rvu, jsx as u$t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as svu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as tSv, useContext as nSv, useState as iSv, useCallback as B9i, useLayoutEffect as K9s, useImperativeHandle as rSv, useRef as sSv } from "./react-runtime/react/esm-index-production.js";
function oSv(e) {
  const t = svu(6),
    {
      ref: n,
      style: i
    } = e,
    r = nSv(Y9s),
    s = r === null ? void 0 : r.index + 1,
    o = r?.setSize,
    a = r?.index,
    c = n ?? null;
  let l;
  return t[0] !== i || t[1] !== s || t[2] !== o || t[3] !== a || t[4] !== c ? (l = {
    "aria-posinset": s,
    "aria-setsize": o,
    index: a,
    ref: c,
    style: i
  }, t[0] = i, t[1] = s, t[2] = o, t[3] = a, t[4] = c, t[5] = l) : l = t[5], l;
}
function ovu({
  children: e,
  contentClassName: t,
  contentStyle: n,
  estimateSize: i = U9i,
  rows: r,
  virtualizerRef: s
}) {
  const [o, a] = iSv(null),
    c = r.map((A, M) => uSv(A, M)),
    l = r.map((A, M) => (typeof i == "number" ? i : i(A.item, M)) + (A.beforeEstimateSize ?? 0)),
    {
      committedSnapshotRef: u,
      previousCommittedSnapshot: h,
      snapshot: p
    } = cSv(c, l),
    g = B9i(A => p.estimateSequence[A] ?? U9i, [p.estimateSequence]),
    f = B9i(A => {
      const M = p.keySequence[A];
      return A < p.estimateSequence.length && M !== void 0 ? M : `virtualized-missing:${A}`;
    }, [p.estimateSequence, p.keySequence]),
    v = B9i(() => o, [o]),
    b = Jyv({
      count: p.count,
      estimateSize: g,
      getItemKey: f,
      getScrollElement: v,
      overscan: cvu
    }),
    y = B9i(A => {
      a(A?.viewportElement ?? null);
    }, []);
  K9s(() => {
    h === null || h.keySequence === p.keySequence || lSv(h.keySequence, p.keySequence) || b.scrollToOffset(0);
  }, [h, b, p.keySequence]), rSv(s, () => {
    const A = {
      count: p.count,
      estimateSize: g,
      getItemKey: f,
      token: p.token,
      virtualizer: b
    };
    return {
      scrollToHighlightedIndex(M, D) {
        D !== "pointer" && queueMicrotask(() => {
          const L = A.virtualizer.options;
          u.current?.token !== A.token || L.count !== A.count || L.getItemKey !== A.getItemKey || L.estimateSize !== A.estimateSize || M < 0 || M >= A.count || A.virtualizer.scrollToIndex(M, {
            align: "auto"
          });
        });
      }
    };
  }, [u, g, f, b, p.count, p.token]);
  const w = b.getVirtualItems(),
    E = [];
  for (const A of w) {
    const M = r[A.index]?.group,
      D = E.at(-1);
    D !== void 0 && D.group?.key === M?.key ? D.items.push(A) : E.push({
      group: M,
      items: [A]
    });
  }
  function x(A) {
    const M = r[A.index];
    if (M === void 0) return null;
    const D = {
        left: 0,
        position: "absolute",
        top: 0,
        transform: `translateY(${A.start}px)`,
        width: "100%"
      },
      L = {
        index: A.index,
        setSize: r.length
      };
    return rvu("div", {
      "data-component": "combobox-virtualized-row",
      "data-index": A.index,
      ref: b.measureElement,
      role: "presentation",
      style: D,
      children: [M.before, u$t(Y9s.Provider, {
        value: L,
        children: e(M.item, A.index)
      })]
    }, A.key);
  }
  return u$t(hMi, {
    ref: y,
    hidden: r.length === 0,
    children: u$t("div", {
      className: t,
      "data-component": "combobox-virtualized-content",
      style: n,
      children: u$t("div", {
        "data-component": "combobox-virtualized-window",
        role: "presentation",
        style: {
          height: b.getTotalSize(),
          position: "relative",
          width: "100%"
        },
        children: E.map(A => {
          const M = A.group;
          if (M === void 0) return A.items.map(x);
          const D = M.label !== void 0;
          return rvu(c$t, {
            role: D ? "group" : "presentation",
            children: [D ? u$t(M9i, {
              className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1y332i5 ui-1y7amh ui-1jyxor1 ui-h9i6ac ui-b3r6kr ui-zpqnlu ui-uxw1ft ui-c342km",
              children: M.label
            }) : null, A.items.map(x)]
          }, `virtualized-group:${M.key}`);
        })
      })
    })
  });
}
function aSv(e) {
  const t = svu(12),
    {
      children: n,
      contentClassName: i,
      contentStyle: r,
      estimateSize: s,
      getItemKey: o,
      items: a,
      virtualizerRef: c
    } = e,
    l = s === void 0 ? U9i : s;
  let u;
  if (t[0] !== o || t[1] !== a) {
    let g;
    t[3] !== o ? (g = f => ({
      item: f,
      key: o(f)
    }), t[3] = o, t[4] = g) : g = t[4], u = a.map(g), t[0] = o, t[1] = a, t[2] = u;
  } else u = t[2];
  const h = u;
  let p;
  return t[5] !== n || t[6] !== i || t[7] !== r || t[8] !== l || t[9] !== h || t[10] !== c ? (p = u$t(ovu, {
    contentClassName: i,
    contentStyle: r,
    estimateSize: l,
    rows: h,
    virtualizerRef: c,
    children: n
  }), t[5] = n, t[6] = i, t[7] = r, t[8] = l, t[9] = h, t[10] = c, t[11] = p) : p = t[11], p;
}
function cSv(e, t) {
  const n = sSv(null),
    i = n.current,
    r = i !== null && avu(i.keySequence, e) ? i.keySequence : e,
    s = i !== null && avu(i.estimateSequence, t) ? i.estimateSequence : t,
    o = e.length,
    a = i !== null && i.count === o && i.keySequence === r && i.estimateSequence === s ? i : {
      count: o,
      estimateSequence: s,
      keySequence: r,
      token: {}
    };
  return K9s(() => {
    n.current = a;
  }, [a]), K9s(() => () => {
    n.current = null;
  }, []), {
    committedSnapshotRef: n,
    previousCommittedSnapshot: i,
    snapshot: a
  };
}
function avu(e, t) {
  return e.length === t.length && e.every((n, i) => Object.is(n, t[i]));
}
function lSv(e, t) {
  return e.length <= t.length && e.every((n, i) => Object.is(n, t[i]));
}
function uSv(e, t) {
  if (e === void 0) return `virtualized-missing:${t}`;
  const n = typeof e.key == "number" ? `number:${e.key}` : `string:${e.key}`;
  return e.group === void 0 ? `virtualized-option:${n}` : `virtualized-option:group:${e.group.key.length}:${e.group.key}:${n}`;
}
function dSv(e, t) {
  e.current?.scrollToHighlightedIndex(t.index, t.reason);
}
var U9i,
  cvu,
  Y9s,
  X9s = W({
    "combobox-virtualization.js"() {
      "use strict";

      I(), eSv(), mMi(), Hfu(), Wfu(), U9i = 30, cvu = 5, Y9s = tSv(null);
    }
  }),
  lvu,
  hSv = W({
    "menu-hover-block-scope.js"() {
      "use strict";

      I(), lvu = {
        "data-rootownerid": ""
      };
    }
  });
import { jsx as pSv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mSv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as $9i, useContext as Z9s } from "./react-runtime/react/esm-index-production.js";
function gSv(e) {
  const t = Z9s(H9i);
  if (t === null) throw new Error(`SearchMenu.${e} must be used within SearchMenu.Content or SearchMenu.SubMenuSearchContent`);
  return t;
}
function fSv() {
  return Z9s(G9i);
}
function Q9s(e) {
  return dvu("none", e);
}
function uvu(e) {
  return dvu("escape-key", e);
}
function dvu(e, t) {
  let n = !1,
    i = !1;
  return {
    allowPropagation: () => {
      i = !0;
    },
    cancel: () => {
      n = !0;
    },
    event: t,
    get isCanceled() {
      return n;
    },
    get isPropagationAllowed() {
      return i;
    },
    preventUnmountOnClose: () => {},
    reason: e,
    trigger: void 0
  };
}
function hvu() {
  return Z9s(J9s);
}
function vSv(e) {
  const t = mSv(3),
    {
      children: n,
      value: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = pSv(J9s.Provider, {
    value: i,
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function Sq(e) {
  const t = hvu();
  if (t === null) throw new Error(`SearchMenu.${e} must be used within SearchMenu.Root`);
  return t;
}
var H9i,
  W9i,
  G9i,
  J9s,
  BSt = W({
    "search-menu-context.js"() {
      "use strict";

      I(), H9i = $9i(null), W9i = $9i(null), G9i = $9i(null), J9s = $9i(null);
    }
  });
function pvu(e) {
  return typeof Element < "u" && e instanceof Element ? e : typeof Node < "u" && e instanceof Node ? e.parentElement : null;
}
function mvu(e) {
  return pvu(e)?.closest(vvu) != null;
}
function gvu(e) {
  return pvu(e)?.closest(_vu) != null;
}
function j9i(e) {
  mvu(e.target) && (gvu(e.target) || e.type === "keydown" && e.key !== void 0 && bvu.has(e.key) || e.preventBaseUIHandler());
}
function fvu() {
  return {
    onFocus: j9i,
    onKeyDown: j9i
  };
}
var vvu,
  _vu,
  bvu,
  V9i = W({
    "search-menu-editable-field.js"() {
      "use strict";

      I(), vvu = "input, textarea, select, [contenteditable=''], [contenteditable='true']", _vu = '[data-component="search-menu-input"]', bvu = new Set(["Escape", "Tab"]);
    }
  });
import { jsx as yvu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Svu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as _Sv, useId as bSv, useEffect as ySv } from "./react-runtime/react/esm-index-production.js";
function SSv() {
  const e = new Map(),
    t = new Set();
  let n;
  const i = () => t.forEach(r => r());
  return {
    getTargetId: () => n == null ? n : e.get(n.value) ?? null,
    highlight: (r, s) => {
      n = s === "keyboard" ? {
        value: r
      } : s === "pointer" ? void 0 : null, i();
    },
    register: (r, s) => (e.set(r, s), i(), () => {
      e.get(r) === s && (e.delete(r), i());
    }),
    subscribe: r => (t.add(r), () => t.delete(r))
  };
}
function kSv(e) {
  const t = Svu(7),
    {
      children: n
    } = e,
    {
      isOpen: i,
      tooltipTargets: r
    } = Sq("List"),
    s = IM(),
    o = _Sv(r.subscribe, r.getTargetId, r.getTargetId),
    a = !i,
    c = s === "rtl" ? "left-start" : "right-start";
  let l;
  t[0] !== n || t[1] !== o || t[2] !== c ? (l = yvu(DPs, {
    controlledTargetId: o,
    placement: c,
    children: n
  }), t[0] = n, t[1] = o, t[2] = c, t[3] = l) : l = t[3];
  let u;
  return t[4] !== a || t[5] !== l ? (u = yvu(X1n, {
    dismiss: a,
    children: l
  }), t[4] = a, t[5] = l, t[6] = u) : u = t[6], u;
}
function wSv(e, t) {
  const n = Svu(6),
    {
      tooltipTargets: i
    } = Sq("Item"),
    r = bSv();
  let s, o;
  return n[0] !== t || n[1] !== r || n[2] !== i || n[3] !== e ? (s = () => t ? i.register(e, r) : void 0, o = [t, r, i, e], n[0] = t, n[1] = r, n[2] = i, n[3] = e, n[4] = s, n[5] = o) : (s = n[4], o = n[5]), ySv(s, o), r;
}
var e6s = W({
  "search-menu-item-tooltip.js"() {
    "use strict";

    I(), PQe(), obt(), BSt(), JU();
  }
});
import { jsx as jde } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as d$t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isValidElement as CSv, useRef as TSv, useId as ESv, useEffect as kvu } from "./react-runtime/react/esm-index-production.js";
function ISv(e, t) {
  const n = d$t(6),
    {
      allowActivation: i
    } = Sq(e),
    r = I4f(i);
  let s;
  n[0] !== i || n[1] !== t ? (s = c => {
    if (!i(c.currentTarget.ownerDocument)) {
      c.preventBaseUIHandler();
      return;
    }
    const l = RYl(c.nativeEvent);
    t?.(l), l.defaultPrevented && c.preventBaseUIHandler();
  }, n[0] = i, n[1] = t, n[2] = s) : s = n[2];
  const o = s;
  let a;
  return n[3] !== o || n[4] !== r ? (a = {
    handleClick: o,
    handleMouseDown: r
  }, n[3] = o, n[4] = r, n[5] = a) : a = n[5], a;
}
function xSv(e) {
  const t = {
    ...e
  };
  for (const n of Tvu) Reflect.deleteProperty(t, n);
  return t;
}
function wvu(e) {
  return CSv(e) && e.type === Cvu;
}