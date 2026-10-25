var j9s = L({
  "use-active-file-tree-workspace.react.js"() {
    "use strict";

    E(), Sd(), Yn(), dEe(), r6(), mm(), db_(), zd();
  }
});
import { c as hb_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as KGC, useRef as YGC, useState as XGC } from "./react-runtime/react/esm-index-production.js";
import { jsx as aXe, jsxs as $Sc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QGC(t) {
  const e = hb_(11),
    {
      trimmedQuery: n,
      rowsPending: i,
      rows: r,
      onOpen: s
    } = t,
    o = YGC(void 0);
  let a, l;
  e[0] !== s || e[1] !== r || e[2] !== i || e[3] !== n ? (a = () => {
    const u = o.current;
    if (u === void 0) return;
    if (u !== n) {
      o.current = void 0;
      return;
    }
    if (i) return;
    o.current = void 0;
    const d = r[0];
    d !== void 0 && s(d.uriString);
  }, l = [n, i, r, s], e[0] = s, e[1] = r, e[2] = i, e[3] = n, e[4] = a, e[5] = l) : (a = e[4], l = e[5]), KGC(a, l);
  let c;
  return e[6] !== s || e[7] !== r || e[8] !== i || e[9] !== n ? (c = () => {
    if (i) {
      o.current = n;
      return;
    }
    const u = r[0];
    u !== void 0 && s(u.uriString);
  }, e[6] = s, e[7] = r, e[8] = i, e[9] = n, e[10] = c) : c = e[10], c;
}
function ZGC(t) {
  const e = hb_(50),
    {
      onBrowseFiles: n,
      onNewFile: i,
      onOpenFile: r
    } = t,
    [s, o] = XGC("");
  let a;
  e[0] !== s ? (a = s.trim(), e[0] = s, e[1] = a) : a = e[1];
  const l = a.length > 0,
    {
      workspace: c,
      resolvedAgentReference: u
    } = _f(),
    {
      workspace: d
    } = ox();
  let h;
  e[2] !== c || e[3] !== u.header.id ? (h = {
    editorPanelAgentId: u.header.id,
    agentWorkspace: c
  }, e[2] = c, e[3] = u.header.id, e[4] = h) : h = e[4];
  const {
      activeWorkspace: p,
      isFallbackWorkspaceLoading: f
    } = U9s(h),
    g = u.header.source === "cloud" ? u.header.id : void 0,
    {
      repoUrls: _
    } = G$(u.header);
  let b;
  e[5] !== _ || e[6] !== g ? (b = g === void 0 ? void 0 : {
    bcId: g,
    repoUrls: _
  }, e[5] = _, e[6] = g, e[7] = b) : b = e[7];
  const y = b,
    S = g !== void 0 ? c : p;
  let k;
  e[8] !== y || e[9] !== s || e[10] !== d ? (k = {
    open: !0,
    query: s,
    maxResults: $9s,
    cloudAgent: y,
    serviceWorkspace: d
  }, e[8] = y, e[9] = s, e[10] = d, e[11] = k) : k = e[11];
  const {
    recentFiles: w,
    searchedFiles: T,
    isSearching: I,
    isLoadingRecentFiles: A
  } = pfc(S, k);
  let P;
  e: {
    if (s.trim().length === 0) {
      let re;
      e[12] !== w ? (re = w.slice(0, $9s), e[12] = w, e[13] = re) : re = e[13], P = re;
      break e;
    }
    let ie;
    e[14] !== w || e[15] !== T ? (ie = [...T, ...w].slice(0, $9s), e[14] = w, e[15] = T, e[16] = ie) : ie = e[16], P = ie;
  }
  const M = P,
    N = !l && M.length === 0 && (A || g === void 0 && f);
  let O;
  e[17] !== r ? (O = ie => {
    r(st.parse(ie));
  }, e[17] = r, e[18] = O) : O = e[18];
  const U = O;
  let j;
  e[19] !== s ? (j = s.trim(), e[19] = s, e[20] = j) : j = e[20];
  let $;
  e[21] !== U || e[22] !== M || e[23] !== I || e[24] !== j ? ($ = {
    trimmedQuery: j,
    rowsPending: I,
    rows: M,
    onOpen: U
  }, e[21] = U, e[22] = M, e[23] = I, e[24] = j, e[25] = $) : $ = e[25];
  const H = QGC($);
  let W;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (W = D("glass.fileTab.startPage.searchAriaLabel", "Search files and folders"), e[26] = W) : W = e[26];
  let z;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (z = D("glass.fileTab.startPage.searchPlaceholder", "Files, Folders..."), e[27] = z) : z = e[27];
  let K;
  e[28] !== H || e[29] !== s ? (K = aXe(z_e.Search, {
    "aria-label": W,
    onValueChange: o,
    onSubmit: H,
    placeholder: z,
    value: s
  }), e[28] = H, e[29] = s, e[30] = K) : K = e[30];
  let G;
  e[31] !== l || e[32] !== n || e[33] !== i ? (G = l ? null : $Sc(jne, {
    children: [n ? aXe(jne.Row, {
      leading: aXe($t, {
        color: "secondary",
        name: "file",
        size: "base"
      }),
      onSelect: n,
      title: D("glass.fileTab.startPage.browseFiles", "Browse Files")
    }) : null, aXe(jne.Row, {
      leading: aXe($t, {
        color: "secondary",
        name: "file-plus",
        size: "base"
      }),
      onSelect: i,
      title: D("glass.fileTab.startPage.newFile", "New File")
    })]
  }), e[31] = l, e[32] = n, e[33] = i, e[34] = G) : G = e[34];
  let Y;
  e[35] !== l ? (Y = l ? D("glass.fileTab.startPage.results", "Results") : D("glass.fileTab.startPage.recents", "Recents"), e[35] = l, e[36] = Y) : Y = e[36];
  let Q;
  e[37] !== U || e[38] !== N || e[39] !== M ? (Q = N ? aXe("div", {
    className: "glass-ugt2tg",
    role: "status",
    children: aXe(Jt, {
      color: "quaternary",
      size: "md",
      children: D("glass.fileTab.startPage.loadingRecents", "Loading...")
    })
  }) : M.map(ie => aXe(jne.Row, {
    leading: aXe(I4, {
      name: ie.label,
      size: 14
    }),
    onSelect: () => U(ie.uriString),
    secondaryLabel: ie.description,
    title: ie.label
  }, ie.uriString)), e[37] = U, e[38] = N, e[39] = M, e[40] = Q) : Q = e[40];
  let X;
  e[41] !== Y || e[42] !== Q ? (X = aXe(jne, {
    title: Y,
    children: Q
  }), e[41] = Y, e[42] = Q, e[43] = X) : X = e[43];
  let ee;
  e[44] !== G || e[45] !== X ? (ee = $Sc(z_e.Sections, {
    children: [G, X]
  }), e[44] = G, e[45] = X, e[46] = ee) : ee = e[46];
  let te;
  return e[47] !== K || e[48] !== ee ? (te = $Sc(z_e.Inline, {
    children: [K, ee]
  }), e[47] = K, e[48] = ee, e[49] = te) : te = e[49], te;
}
var $9s,
  JGC = L({
    "file-tab-start-page.react.js"() {
      "use strict";

      E(), Rt(), Sn(), Lt(), GG(), E5s(), r6(), Xg(), j9s(), $9s = 6;
    }
  });
import { c as pb_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as eqC, useRef as tqC, useState as nqC } from "./react-runtime/react/esm-index-production.js";
import { jsx as H9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function iqC(t) {
  const e = pb_(3),
    {
      audioSrc: n,
      isActive: i
    } = t,
    r = i === void 0 ? !0 : i;
  let s;
  return e[0] !== n || e[1] !== r ? (s = H9s(rqC, {
    audioSrc: n,
    isActive: r
  }, n), e[0] = n, e[1] = r, e[2] = s) : s = e[2], s;
}
function rqC(t) {
  const e = pb_(7),
    {
      audioSrc: n,
      isActive: i
    } = t,
    r = tqC(null),
    [s, o] = nqC(!1);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = h => {
    const p = h.currentTarget.error;
    !p || p.code === p.MEDIA_ERR_ABORTED || o(!0);
  }, e[0] = a) : a = e[0];
  const l = a;
  let c, u;
  if (e[1] !== i ? (c = () => {
    i || r.current?.pause();
  }, u = [i], e[1] = i, e[2] = c, e[3] = u) : (c = e[2], u = e[3]), eqC(c, u), s) {
    let h;
    return e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = H9s("div", {
      "data-component": "glass-audio-preview",
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-euugli glass-2lwn1j glass-dx8idz glass-9f619 glass-1dordt6 glass-1wm8ruf",
      children: "Binary file not shown"
    }), e[4] = h) : h = e[4], h;
  }
  let d;
  return e[5] !== n ? (d = H9s("div", {
    "data-component": "glass-audio-preview",
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-euugli glass-2lwn1j glass-dx8idz glass-9f619",
    children: H9s("audio", {
      controls: !0,
      onError: l,
      preload: "metadata",
      ref: r,
      src: n,
      className: "glass-h8yej3 glass-17fpy1y"
    })
  }), e[5] = n, e[6] = d) : d = e[6], d;
}
var sqC = L({
  "glass-audio-preview.react.js"() {
    "use strict";

    E();
  }
});
function h9n(t, e, n) {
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
function mb_(t, e) {
  if (t === void 0) throw new Error(`Unexpected undefined${e ? `: ${e}` : ""}`);
  return t;
}
var fb_,
  gb_,
  oqC = L({
    "utils.js"() {
      E(), fb_ = (t, e) => Math.abs(t - e) < 1.01, gb_ = (t, e, n) => {
        let i;
        return function (...r) {
          t.clearTimeout(i), i = t.setTimeout(() => e.apply(this, r), n);
        };
      };
    }
  });
function aqC({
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
  let o = KSc(0, r, s, n),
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
var HSc,
  vb_,
  WSc,
  GSc,
  qSc,
  zSc,
  _b_,
  bb_,
  VSc,
  yb_,
  KSc,
  Sb_ = L({
    "index.js"() {
      E(), oqC(), HSc = t => {
        const {
          offsetWidth: e,
          offsetHeight: n
        } = t;
        return {
          width: e,
          height: n
        };
      }, vb_ = t => t, WSc = t => {
        const e = Math.max(t.startIndex - t.overscan, 0),
          n = Math.min(t.endIndex + t.overscan, t.count - 1),
          i = [];
        for (let r = e; r <= n; r++) i.push(r);
        return i;
      }, GSc = (t, e) => {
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
        if (r(HSc(n)), !i.ResizeObserver) return () => {};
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
            r(HSc(n));
          };
          t.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(a) : a();
        });
        return s.observe(n, {
          box: "border-box"
        }), () => {
          s.unobserve(n);
        };
      }, qSc = {
        passive: !0
      }, zSc = typeof window > "u" ? !0 : "onscrollend" in window, _b_ = (t, e) => {
        const n = t.scrollElement;
        if (!n) return;
        const i = t.targetWindow;
        if (!i) return;
        let r = 0;
        const s = t.options.useScrollendEvent && zSc ? () => {} : gb_(i, () => {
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
        n.addEventListener("scroll", a, qSc);
        const c = t.options.useScrollendEvent && zSc;
        return c && n.addEventListener("scrollend", l, qSc), () => {
          n.removeEventListener("scroll", a), c && n.removeEventListener("scrollend", l);
        };
      }, bb_ = (t, e, n) => {
        if (e?.borderBoxSize) {
          const i = e.borderBoxSize[0];
          if (i) return Math.round(i[n.options.horizontal ? "inlineSize" : "blockSize"]);
        }
        return t[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
      }, VSc = (t, {
        adjustments: e = 0,
        behavior: n
      }, i) => {
        var r, s;
        const o = t + e;
        (s = (r = i.scrollElement) == null ? void 0 : r.scrollTo) == null || s.call(r, {
          [i.options.horizontal ? "left" : "top"]: o,
          behavior: n
        });
      }, yb_ = class {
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
              getItemKey: vb_,
              rangeExtractor: WSc,
              onChange: () => {},
              measureElement: bb_,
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
          }, this.maybeNotify = h9n(() => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]), e => {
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
          }, this.getMeasurementOptions = h9n(() => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled, this.options.lanes], (e, n, i, r, s, o) => (this.prevLanes !== void 0 && this.prevLanes !== o && (this.lanesChangedFlag = !0), this.prevLanes = o, this.pendingMeasuredCacheIndexes = [], {
            count: e,
            paddingStart: n,
            scrollMargin: i,
            getItemKey: r,
            enabled: s,
            lanes: o
          }), {
            key: !1
          }), this.getMeasurements = h9n(() => [this.getMeasurementOptions(), this.itemSizeCache], ({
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
          }), this.calculateRange = h9n(() => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes], (e, n, i, r) => this.range = e.length > 0 && n > 0 ? aqC({
            measurements: e,
            outerSize: n,
            scrollOffset: i,
            lanes: r
          }) : null, {
            key: !1,
            debug: () => this.options.debug
          }), this.getVirtualIndexes = h9n(() => {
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
          }, this.getVirtualItems = h9n(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, n) => {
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
            if (n.length !== 0) return mb_(n[KSc(0, n.length - 1, i => mb_(n[i]).start, e)]);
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
          if (!s && fb_(i, this.getScrollOffset())) {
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
      }, KSc = (t, e, n, i) => {
        for (; t <= e;) {
          const r = (t + e) / 2 | 0,
            s = n(r);
          if (s < i) t = r + 1;else if (s > i) e = r - 1;else return r;
        }
        return t > 0 ? t - 1 : 0;
      };
    }
  });
import * as W9s from "./react-runtime/react/esm-index-production.js";
import { flushSync as lqC } from "./react-runtime/react-dom/esm-index-production.js";
function cqC({
  useFlushSync: t = !0,
  ...e
}) {
  const n = W9s.useReducer(() => ({}), {})[1],
    i = {
      ...e,
      onChange: (s, o) => {
        var a;
        t && o ? lqC(n) : n(), (a = e.onChange) == null || a.call(e, s, o);
      }
    },
    [r] = W9s.useState(() => new yb_(i));
  return r.setOptions(i), YSc(() => r._didMount(), []), YSc(() => r._willUpdate()), r;
}
function kb_(t) {
  return cqC({
    observeElementRect: GSc,
    observeElementOffset: _b_,
    scrollToFn: VSc,
    ...t
  });
}
var YSc,
  XSc = L({
    "index.js"() {
      E(), Sb_(), Sb_(), YSc = typeof document < "u" ? W9s.useLayoutEffect : W9s.useEffect;
    }
  });
function uqC() {
  return {
    inQuotes: !1,
    fieldStarted: !1
  };
}
function dqC(t) {
  t.inQuotes = !1, t.fieldStarted = !1;
}
function hqC(t, e, n, i) {
  if (t.inQuotes) {
    if (e === '"') {
      if (n === '"') return;
      t.inQuotes = !1;
    }
    return;
  }
  if (e === '"' && !t.fieldStarted) {
    t.inQuotes = !0, t.fieldStarted = !0;
    return;
  }
  if (e === i) {
    t.fieldStarted = !1;
    return;
  }
  t.fieldStarted = !0;
}
function wb_(t) {
  return !t.inQuotes;
}
function Cb_(t, e) {
  const n = e + 1;
  return n === t.getLineCount() && t.getLineLength(n) === 0;
}
function pqC(t, e, n, i) {
  const r = t.getLineContent(e);
  for (let s = 0; s < r.length; s++) {
    const o = r[s];
    if (n.inQuotes && o === '"' && r[s + 1] === '"') {
      s += 1;
      continue;
    }
    hqC(n, o, r[s + 1], i);
  }
}
function Tb_(t, e, n) {
  if (e >= n) return "";
  const i = zt.fromPositions(t.getPositionAt(e), t.getPositionAt(n));
  let r = t.getValueInRange(i, void 0);
  return r.endsWith(`\r
`) ? r = r.slice(0, -2) : (r.endsWith(`
`) || r.endsWith("\r")) && (r = r.slice(0, -1)), r;
}
function mqC(t, e) {
  if (t.getValueLength() === 0) return {
    rows: [],
    columnCount: 0,
    truncatedColumns: !1
  };
  const n = [];
  let i = !1,
    r = 0;
  const s = uqC(),
    o = t.getLineCount();
  let a = 0;
  for (let l = 1; l <= o; l++) {
    if (pqC(t, l, s, e), !wb_(s)) continue;
    const c = Cb_(t, l) ? t.getValueLength() : l < o ? t.getOffsetAt({
        lineNumber: l + 1,
        column: 1
      }) : t.getValueLength(),
      u = ___(Tb_(t, a, c), e);
    if (u.truncatedColumns && (i = !0), n.push([...u.cells]), u.cells.length > r && (r = u.cells.length), Cb_(t, l)) break;
    l < o && (a = c, dqC(s));
  }
  if (!wb_(s)) {
    const l = ___(Tb_(t, a, t.getValueLength()), e);
    l.truncatedColumns && (i = !0), n.push([...l.cells]), l.cells.length > r && (r = l.cells.length);
  }
  return r = Math.min(r, w9s), {
    rows: n,
    columnCount: r,
    truncatedColumns: i
  };
}
var fqC = L({
  "glass-csv-table-model.js"() {
    "use strict";

    E(), juc(), vSc();
  }
});
import { c as QSc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as ZSc, useLayoutEffect as JSc, useRef as hnn, useState as gqC, useSyncExternalStore as vqC } from "./react-runtime/react/esm-index-production.js";
import { jsx as nH, jsxs as p9n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Eb_(t) {
  const e = QSc(5),
    {
      columnWidthsPx: n,
      columnCount: i
    } = t,
    r = i + 1;
  let s;
  if (e[0] !== n || e[1] !== r) {
    let o;
    e[3] !== n ? (o = (a, l) => nH("col", {
      style: n?.[l] !== void 0 ? {
        width: `${n[l]}px`
      } : void 0
    }, l), e[3] = n, e[4] = o) : o = e[4], s = nH("colgroup", {
      children: Array.from({
        length: r
      }, o)
    }), e[0] = n, e[1] = r, e[2] = s;
  } else s = e[2];
  return s;
}
function Ib_(t) {
  return t.getTextModel();
}
function _qC(t, e) {
  const n = mqC(t, e);
  return {
    grid: n,
    columnCount: n.columnCount,
    truncatedColumns: n.truncatedColumns
  };
}