var KCl,
  u4e,
  oMi,
  Fks,
  YCl,
  aMi = W({
    "scroll-fade-mask.js"() {
      "use strict";

      I(), Mks(), Pks(), KCl = {
        kn1fP1: "ui-xqa2ke",
        kJcbqH: "ui-16fucec",
        $$css: !0
      }, u4e = 24, oMi = 5, Fks = {
        maskGeometry: e => [KCl, {
          kQB4zb: (e > 1 ? "intersect" : null) != null ? "ui-1xrn8sl" : e > 1 ? "intersect" : null,
          kRVSR3: (e > 1 ? "source-in" : null) != null ? "ui-60m5pi" : e > 1 ? "source-in" : null,
          $$css: !0
        }, {
          "--x-maskSize": (e > 1 ? "100% 100%, 100% 100%" : "100% 100%") != null ? e > 1 ? "100% 100%, 100% 100%" : "100% 100%" : void 0,
          "--x-maskComposite": (e > 1 ? "intersect" : null) != null ? e > 1 ? "intersect" : null : void 0,
          "--x-WebkitMaskComposite": (e > 1 ? "source-in" : null) != null ? e > 1 ? "source-in" : null : void 0
        }],
        mask: e => [{
          kX1K2I: e != null ? "ui-wjwp01" : e,
          kAExgp: e != null ? "ui-11jd449" : e,
          $$css: !0
        }, {
          "--x-maskImage": e ?? void 0,
          "--x-WebkitMaskImage": e ?? void 0
        }]
      }, YCl = ["mask-image", "-webkit-mask-image", "mask-size", "mask-repeat", "mask-composite", "-webkit-mask-composite"];
    }
  }),
  XCl,
  ZCl,
  d4e,
  QCl,
  JCl,
  luf = W({
    "scrollbar-state.js"() {
      "use strict";

      I(), XCl = Object.defineProperty, ZCl = (e, t, n) => t in e ? XCl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, d4e = (e, t, n) => ZCl(e, typeof t != "symbol" ? t + "" : t, n), QCl = 20, JCl = class {
        constructor() {
          d4e(this, "_trackSize", 0), d4e(this, "_viewportSize", 0), d4e(this, "_scrollSize", 0), d4e(this, "_scrollPosition", 0), d4e(this, "_isScrollable", !1), d4e(this, "_thumbSize", 0), d4e(this, "_thumbPosition", 0), d4e(this, "_thumbRatio", 0);
        }
        setDimensions(e, t, n, i) {
          const r = Math.round(e),
            s = Math.round(t),
            o = Math.round(n),
            a = Math.round(i);
          return this._trackSize === r && this._viewportSize === s && this._scrollSize === o && this._scrollPosition === a ? !1 : (this._trackSize = r, this._viewportSize = s, this._scrollSize = o, this._scrollPosition = a, this._recompute(), !0);
        }
        setScrollPosition(e) {
          const t = Math.round(e);
          return this._scrollPosition === t ? !1 : (this._scrollPosition = t, this._thumbPosition = this._computeThumbPosition(), !0);
        }
        _recompute() {
          if (this._isScrollable = this._scrollSize > 0 && this._viewportSize > 0 && this._scrollSize > this._viewportSize, !this._isScrollable || this._trackSize <= 0) {
            this._thumbSize = 0, this._thumbPosition = 0, this._thumbRatio = 0;
            return;
          }
          const e = Math.floor(this._trackSize * this._viewportSize / this._scrollSize);
          this._thumbSize = Math.min(this._trackSize, Math.max(QCl, e));
          const t = this._trackSize - this._thumbSize,
            n = this._scrollSize - this._viewportSize;
          this._thumbRatio = n > 0 ? t / n : 0, this._thumbPosition = this._computeThumbPosition();
        }
        _computeThumbPosition() {
          return !this._isScrollable || this._thumbRatio === 0 ? 0 : Math.round(this._scrollPosition * this._thumbRatio);
        }
        isScrollable() {
          return this._isScrollable;
        }
        getScrollMetrics() {
          return {
            viewportSize: this._viewportSize,
            scrollSize: this._scrollSize,
            scrollPosition: this._scrollPosition
          };
        }
        getThumbSize() {
          return this._thumbSize;
        }
        getThumbPosition() {
          return this._thumbPosition;
        }
        getScrollPositionFromThumbDelta(e, t) {
          return !this._isScrollable || this._thumbRatio === 0 ? 0 : Math.round(t + e / this._thumbRatio);
        }
        getScrollPositionFromTrackOffset(e) {
          if (!this._isScrollable || this._thumbRatio === 0) return 0;
          const t = Math.max(0, Math.min(this._trackSize - this._thumbSize, e - this._thumbSize / 2));
          return Math.round(t / this._thumbRatio);
        }
      };
    }
  }),
  e0l,
  t0l,
  Y3,
  E4t,
  cMi,
  n0l = W({
    "scrollbar-controller.js"() {
      "use strict";

      I(), Pks(), GCl(), aMi(), luf(), e0l = Object.defineProperty, t0l = (e, t, n) => t in e ? e0l(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, Y3 = (e, t, n) => t0l(e, typeof t != "symbol" ? t + "" : t, n), E4t = class Mce {
        constructor(t) {
          Y3(this, "viewport"), Y3(this, "content"), Y3(this, "scrollbar"), Y3(this, "thumb"), Y3(this, "state"), Y3(this, "direction"), Y3(this, "mapVerticalWheelToHorizontal"), Y3(this, "onFadeEdgesChange"), Y3(this, "fadeEdges", [!1, !1]), Y3(this, "thumbInsetStart", 0), Y3(this, "horizontalWheelAxisLock", null), Y3(this, "horizontalWheelResetTimer", null), Y3(this, "resizeObserver", null), Y3(this, "boundOnScroll", null), Y3(this, "boundOnThumbDown", null), Y3(this, "boundOnTrackDown", null), Y3(this, "boundOnWheel", null), Y3(this, "dragCleanup", null), this.viewport = t.viewport, this.content = t.content, this.scrollbar = t.scrollbar, this.thumb = t.thumb, this.state = new JCl(), this.direction = t.direction, this.mapVerticalWheelToHorizontal = t.mapVerticalWheelToHorizontal ?? !1, this.onFadeEdgesChange = t.onFadeEdgesChange;
        }
        static flushThumbSyncs() {
          Mce.thumbSyncFrame = null;
          const t = [...Mce.pendingThumbSyncs];
          Mce.pendingThumbSyncs.clear();
          const n = t.filter(i => i.measureThumb());
          for (const i of n) i.applyThumbStyle(), i.applyFadeEdges();
        }
        get horizontal() {
          return this.direction === "horizontal";
        }
        attach() {
          this.attachScrollListener(), this.attachResizeObserver(), this.attachPointerEvents(), this.attachWheelForwarding(), this.scheduleSyncThumb();
        }
        detach() {
          this.detachScrollListener(), this.detachResizeObserver(), this.detachPointerEvents(), this.detachWheelForwarding();
          const t = Mce.pendingThumbSyncs;
          t.delete(this), t.size === 0 && Mce.thumbSyncFrame !== null && (cancelAnimationFrame(Mce.thumbSyncFrame), Mce.thumbSyncFrame = null), this.horizontalWheelResetTimer && (clearTimeout(this.horizontalWheelResetTimer), this.horizontalWheelResetTimer = null), this.horizontalWheelAxisLock = null;
        }
        refresh() {
          this.scheduleSyncThumb();
        }
        attachScrollListener() {
          this.boundOnScroll = this.handleScroll.bind(this), this.viewport.addEventListener("scroll", this.boundOnScroll, {
            passive: !0
          });
        }
        detachScrollListener() {
          this.boundOnScroll && (this.viewport.removeEventListener("scroll", this.boundOnScroll), this.boundOnScroll = null);
        }
        handleScroll() {
          const t = this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop;
          if (this.state.setScrollPosition(t)) {
            const n = this.state.getThumbPosition();
            this.thumb.style.transform = this.getThumbTransform(n), this.applyFadeEdges();
          }
        }
        attachResizeObserver() {
          this.resizeObserver = Dks(() => this.scheduleSyncThumb()), this.resizeObserver !== null && (this.resizeObserver.observe(this.viewport), this.content !== void 0 && this.resizeObserver.observe(this.content), this.resizeObserver.observe(this.scrollbar));
        }
        detachResizeObserver() {
          this.resizeObserver?.disconnect(), this.resizeObserver = null;
        }
        scheduleSyncThumb() {
          Mce.pendingThumbSyncs.add(this), Mce.thumbSyncFrame === null && (Mce.thumbSyncFrame = requestAnimationFrame(Mce.flushThumbSyncs));
        }
        measureThumb() {
          this.thumbInsetStart = this.getThumbInsetStart();
          const t = this.readDimensions();
          return this.state.setDimensions(t.trackSize, t.viewportSize, t.scrollSize, t.scrollPos);
        }
        applyFadeEdges() {
          if (!this.onFadeEdgesChange) return;
          const {
            viewportSize: t,
            scrollSize: n,
            scrollPosition: i
          } = this.state.getScrollMetrics();
          let r, s;
          if (this.horizontal) {
            const {
              isAtStart: o,
              isAtEnd: a
            } = suf({
              scrollLeft: i,
              scrollWidth: n,
              clientWidth: t,
              threshold: oMi
            });
            r = !o, s = !a;
          } else {
            const {
              isAtTop: o,
              isAtBottom: a
            } = Nks({
              scrollTop: i,
              scrollHeight: n,
              clientHeight: t,
              threshold: oMi
            });
            r = !o, s = !a;
          }
          r === this.fadeEdges[0] && s === this.fadeEdges[1] || (this.fadeEdges = [r, s], this.onFadeEdgesChange(r, s));
        }
        readDimensions() {
          const t = Math.max(0, this.scrollbar.clientHeight - this.thumbInsetStart);
          return {
            trackSize: this.horizontal ? this.scrollbar.clientWidth : t,
            viewportSize: this.horizontal ? this.viewport.clientWidth : this.viewport.clientHeight,
            scrollSize: this.horizontal ? this.viewport.scrollWidth : this.viewport.scrollHeight,
            scrollPos: this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop
          };
        }
        applyThumbStyle() {
          const t = this.state.getThumbSize(),
            n = this.state.getThumbPosition();
          this.horizontal ? (this.thumb.style.width = `${t}px`, this.thumb.style.height = "", this.thumb.style.transform = this.getThumbTransform(n)) : (this.thumb.style.height = `${t}px`, this.thumb.style.width = "", this.thumb.style.transform = this.getThumbTransform(n)), this.scrollbar.dataset.scrollable = this.state.isScrollable() ? "true" : "false";
        }
        attachPointerEvents() {
          this.boundOnThumbDown = this.handleThumbDown.bind(this), this.boundOnTrackDown = this.handleTrackDown.bind(this), this.thumb.addEventListener("pointerdown", this.boundOnThumbDown), this.scrollbar.addEventListener("pointerdown", this.boundOnTrackDown);
        }
        detachPointerEvents() {
          this.boundOnThumbDown && (this.thumb.removeEventListener("pointerdown", this.boundOnThumbDown), this.boundOnThumbDown = null), this.boundOnTrackDown && (this.scrollbar.removeEventListener("pointerdown", this.boundOnTrackDown), this.boundOnTrackDown = null), this.dragCleanup?.(), this.dragCleanup = null;
        }
        handleThumbDown(t) {
          if (t.button !== 0) return;
          t.preventDefault();
          const n = this.horizontal ? t.clientX : t.clientY,
            i = this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop,
            r = t.pointerId;
          this.thumb.setPointerCapture(r), this.thumb.classList.add("ui-scroll-area__thumb--active");
          const s = a => {
              const c = (this.horizontal ? a.clientX : a.clientY) - n,
                l = this.state.getScrollPositionFromThumbDelta(c, i);
              this.horizontal ? this.viewport.scrollLeft = l : this.viewport.scrollTop = l;
            },
            o = () => {
              this.thumb.classList.remove("ui-scroll-area__thumb--active");
              try {
                this.thumb.releasePointerCapture(r);
              } catch {}
              this.thumb.removeEventListener("pointermove", s), this.thumb.removeEventListener("pointerup", o), this.thumb.removeEventListener("pointercancel", o), this.dragCleanup = null;
            };
          this.thumb.addEventListener("pointermove", s), this.thumb.addEventListener("pointerup", o), this.thumb.addEventListener("pointercancel", o), this.dragCleanup = o;
        }
        handleTrackDown(t) {
          if (t.button !== 0 || t.target === this.thumb) return;
          const n = this.scrollbar.getBoundingClientRect();
          if (!this.horizontal) {
            this.viewport.scrollTop = this.state.getScrollPositionFromTrackOffset(t.clientY - n.top - this.thumbInsetStart);
            return;
          }
          const i = getComputedStyle(this.viewport).direction === "rtl",
            r = i ? n.right - t.clientX : t.clientX - n.left,
            s = this.state.getScrollPositionFromTrackOffset(r);
          this.viewport.scrollLeft = i ? -s : s;
        }
        attachWheelForwarding() {
          this.boundOnWheel = t => {
            if (this.horizontal) {
              const n = this.viewport.scrollWidth - this.viewport.clientWidth;
              if (n <= 0) return;
              let i = null;
              if (this.mapVerticalWheelToHorizontal) i = Lks({
                deltaX: t.deltaX,
                deltaY: t.deltaY,
                mapVerticalWheelToHorizontal: !0,
                mappedBehavior: "prefer-horizontal"
              });else {
                if (this.horizontalWheelAxisLock || (this.horizontalWheelAxisLock = Math.abs(t.deltaX) > Math.abs(t.deltaY) ? "x" : "y"), this.horizontalWheelResetTimer && clearTimeout(this.horizontalWheelResetTimer), this.horizontalWheelResetTimer = setTimeout(() => {
                  this.horizontalWheelAxisLock = null, this.horizontalWheelResetTimer = null;
                }, Mce.WHEEL_GESTURE_RESET_MS), this.horizontalWheelAxisLock !== "x") return;
                if (i = Lks({
                  deltaX: t.deltaX,
                  deltaY: t.deltaY,
                  mapVerticalWheelToHorizontal: !1,
                  axisBehavior: "raw"
                }), i === null) {
                  t.preventDefault(), t.stopPropagation();
                  return;
                }
              }
              if (i === null) return;
              const r = Math.max(0, Math.min(n, this.viewport.scrollLeft + i));
              this.viewport.scrollLeft = r, t.preventDefault(), t.stopPropagation();
            } else this.viewport.scrollTop += t.deltaY;
          }, this.scrollbar.addEventListener("wheel", this.boundOnWheel, {
            passive: !1
          });
        }
        detachWheelForwarding() {
          this.boundOnWheel && (this.scrollbar.removeEventListener("wheel", this.boundOnWheel), this.boundOnWheel = null);
        }
        getThumbTransform(t) {
          return this.horizontal ? `translateX(${t}px)` : `translateY(${t + this.thumbInsetStart}px)`;
        }
        getThumbInsetStart() {
          if (this.horizontal) return 0;
          const t = getComputedStyle(this.scrollbar).getPropertyValue(Mce.VERTICAL_THUMB_OFFSET_CSS_VAR),
            n = Number.parseFloat(t);
          return Number.isFinite(n) ? Math.max(0, n) : 0;
        }
      }, Y3(E4t, "VERTICAL_THUMB_OFFSET_CSS_VAR", "--scrollbar-thumb-top-offset"), Y3(E4t, "WHEEL_GESTURE_RESET_MS", 150), Y3(E4t, "pendingThumbSyncs", new Set()), Y3(E4t, "thumbSyncFrame", null), cMi = E4t;
    }
  });
import { jsxs as uuf, jsx as I4t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { forwardRef as duf, useRef as p_e, useLayoutEffect as i0l, useCallback as Q_t, useImperativeHandle as huf, useEffectEvent as puf, useEffect as w1n, useState as muf } from "./react-runtime/react/esm-index-production.js";
function guf() {
  return r0l.base;
}
function fuf({
  direction: e
}) {
  return [lMi.base, e === "horizontal" ? lMi.horizontal : null, e === "both" ? lMi.both : null];
}
function vuf(e) {
  return [uMi.base, e === "horizontal" ? uMi.horizontal : null, e === "both" ? uMi.both : null];
}
function Bks({
  direction: e,
  orientation: t,
  visibility: n
}) {
  return [x4t.base, t === "horizontal" ? x4t.horizontal : null, e === "both" && t === "vertical" ? x4t.bothVertical : null, e === "both" && t === "horizontal" ? x4t.bothHorizontal : null, n === "never" ? x4t.visibilityNever : null];
}
function Uks(e, t) {
  return [dMi.base, e === "horizontal" ? dMi.horizontal : null, t ? dMi.hoverHidden : null];
}
var r0l,
  lMi,
  uMi,
  x4t,
  dMi,
  s0l,
  C1n,
  n0,
  RM = W({
    "scroll-area.js"() {
      "use strict";

      I(), Ac(), Mks(), Tf(), Pks(), GCl(), iuf(), aMi(), n0l(), yh(), r0l = {
        base: {
          "--scrollbar-size": "ui-1ekbvf6",
          "--scrollbar-inset": "ui-1logqu4",
          "--scrollbar-thumb-top-offset": "ui-1fx8caa",
          "--scroll-area-scroll-padding": "ui-8ddqcf",
          kVAEAm: "ui-1n2onr6",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          k1xSpc: "ui-rvj5dj",
          k52YG4: "ui-ypqxfk",
          $$css: !0
        }
      }, lMi = {
        base: {
          kJuA4N: "ui-175mniq",
          kAzted: "ui-2lwn1j",
          kskxy: "ui-mz0i5r",
          kaIpWk: "ui-1pjcqnp",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-1odjw0f",
          kaPefq: "ui-1fu52t7",
          kC2sXz: "ui-1ufbpdf",
          k9lH4S: "ui-3oazx1",
          kphCe6: "ui-19l4kpp",
          kvh3hx: "ui-1t1jukp",
          kacamN: "ui-1e4zzel",
          k5wCbM: "ui-1rohswg",
          kAnDOJ: "ui-6ehuon",
          kOuLrU: "ui-fk6m8",
          $$css: !0
        },
        horizontal: {
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-10wlt62",
          kaPefq: "ui-k8sdt9",
          kC2sXz: "ui-1duton",
          k9lH4S: "ui-101ixbw",
          kphCe6: "ui-exgr1p",
          kvh3hx: "ui-7p5m3t",
          kacamN: "ui-y5w88m",
          $$css: !0
        },
        both: {
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-1odjw0f",
          kaPefq: "ui-k8sdt9",
          kC2sXz: "ui-1duton",
          k9lH4S: "ui-101ixbw",
          kphCe6: "ui-exgr1p",
          kZeWKH: "ui-ish69e",
          $$css: !0
        }
      }, uMi = {
        base: {
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-eq5yr9",
          k7Eaqz: "ui-gqtt45",
          ks0D6T: "ui-193iq5w",
          kAzted: "ui-1us19tq",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        },
        horizontal: {
          kzqmXN: "ui-14atkfc",
          kZKoxP: "ui-g7h5cd",
          kXwgrk: "ui-1q0g3np",
          $$css: !0
        },
        both: {
          kzqmXN: "ui-ezivpi",
          k7Eaqz: "ui-gqtt45",
          ks0D6T: "ui-1x1rfll",
          kZKoxP: "ui-t7dq6l",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        }
      }, x4t = {
        base: {
          kVAEAm: "ui-10l6tqk",
          kY2c9j: "ui-1n327nk",
          k87sOh: "ui-16271f3",
          kt4wiu: "ui-1cdd6y0",
          krVfgx: "ui-1c87l4o",
          kLqNvP: "ui-hi6v0a",
          kzqmXN: "ui-790ffn",
          kfzvcC: "ui-67bb7w",
          k1xSpc: "ui-1lliihq ui-y36ywk",
          $$css: !0
        },
        horizontal: {
          k87sOh: "ui-80663w",
          kt4wiu: "ui-1cdd6y0",
          krVfgx: "ui-1gncbth",
          kLqNvP: "ui-pl0nw1",
          kzqmXN: "ui-14atkfc",
          kZKoxP: "ui-a38mao",
          $$css: !0
        },
        bothVertical: {
          krVfgx: "ui-1143y87",
          $$css: !0
        },
        bothHorizontal: {
          kt4wiu: "ui-13kbk1n",
          $$css: !0
        },
        visibilityNever: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        }
      }, dMi = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          kt4wiu: "ui-tijo5x",
          krVfgx: "ui-dd4er5",
          kLqNvP: "ui-1o0tod",
          kAzted: "ui-4jlmx6",
          kzqmXN: "ui-790ffn",
          kaIpWk: "ui-1i4c3av",
          kWkggS: "ui-1m4ooaa ui-1kik0b9 ui-19p5jqy ui-gk890x",
          kSiTet: "ui-1hc1fzr",
          kfzvcC: "ui-67bb7w",
          k3aq6I: "ui-oww4n8",
          k1ekBW: "ui-1e8aii2",
          kIyJzY: "ui-1vaoic9 ui-144st5w",
          kAMwcw: "ui-1aiz5cx",
          $$css: !0
        },
        horizontal: {
          k87sOh: "ui-13vifvy",
          kt4wiu: "ui-1woyocn",
          krVfgx: "ui-1ey2m1c",
          kLqNvP: "ui-1o0tod",
          kzqmXN: "ui-14atkfc",
          kZKoxP: "ui-a38mao",
          kAzted: "ui-65nank",
          k7Eaqz: "ui-cbmsab",
          $$css: !0
        },
        hoverHidden: {
          kSiTet: "ui-g01cxk ui-4gyw5p ui-gorybd",
          $$css: !0
        }
      }, s0l = 1e4, C1n = 5, n0 = duf(function ({
        children: t,
        height: n,
        maxHeight: i,
        width: r,
        className: s,
        viewportClassName: o,
        viewportTabIndex: a,
        viewportId: c,
        viewportRole: l,
        viewportAriaLabel: u,
        rootStyle: h,
        viewportStyle: p,
        allowScrollChaining: g = !1,
        contentStyle: f,
        scrollbarStyle: v,
        overlay: b,
        style: y,
        scrollbarVisibility: w = jCl,
        isScrollbarRevealed: E = !1,
        direction: x = "vertical",
        topFadeSize: A,
        bottomFadeSize: M,
        topFadeStartOpacity: D = 0,
        bottomFadeStartOpacity: L = 0,
        startFadeSize: O,
        endFadeSize: F,
        autoScrollToBottom: H = !1,
        scrollTrigger: B,
        autoScrollPauseTimeout: G = s0l,
        onScrollStateChange: j,
        mapVerticalWheelToHorizontal: q = !1,
        scrollPadding: z = VCl,
        scrollbarInset: Y,
        onPointerEnter: Z,
        onPointerLeave: X,
        ...K
      }, Q) {
        const te = p_e(null),
          ee = p_e(null),
          ne = p_e(null),
          oe = p_e(null),
          ce = p_e(null),
          le = p_e(null),
          ue = p_e(null),
          de = x !== "horizontal",
          pe = x !== "vertical",
          fe = q && !de,
          me = A !== void 0 || M !== void 0,
          Ce = O !== void 0 || F !== void 0,
          ye = me || Ce,
          ke = p_e(!1),
          Re = p_e(0),
          Ne = p_e(0),
          Ke = p_e(null),
          qe = p_e(null);
        i0l(() => {
          const gt = ee.current,
            st = ne.current;
          if (!gt || !st) return;
          const tt = [],
            St = {
              top: !1,
              bottom: !1,
              start: !1,
              end: !1
            },
            kt = {
              block: me,
              inline: Ce
            };
          if (de) {
            const bt = oe.current,
              Bt = ce.current;
            bt && Bt && tt.push(new cMi({
              viewport: gt,
              content: st,
              scrollbar: bt,
              thumb: Bt,
              direction: "vertical",
              mapVerticalWheelToHorizontal: fe,
              onFadeEdgesChange: me ? (Xt, tn) => {
                St.top = Xt, St.bottom = tn, Oks(gt, St, kt);
              } : void 0
            }));
          }
          if (pe) {
            const bt = le.current,
              Bt = ue.current;
            bt && Bt && tt.push(new cMi({
              viewport: gt,
              content: st,
              scrollbar: bt,
              thumb: Bt,
              direction: "horizontal",
              mapVerticalWheelToHorizontal: fe,
              onFadeEdgesChange: Ce ? (Xt, tn) => {
                St.start = Xt, St.end = tn, Oks(gt, St, kt);
              } : void 0
            }));
          }
          if (tt.length !== 0) {
            for (const bt of tt) bt.attach();
            return () => {
              for (const bt of tt) bt.detach();
              Oks(gt, {
                top: !1,
                bottom: !1,
                start: !1,
                end: !1
              }, kt);
            };
          }
        }, [de, pe, fe, me, Ce]);
        const je = Q_t(() => {
            const gt = ee.current;
            return gt ? {
              scrollTop: gt.scrollTop,
              scrollHeight: gt.scrollHeight,
              clientHeight: gt.clientHeight
            } : {
              scrollTop: 0,
              scrollHeight: 0,
              clientHeight: 0
            };
          }, []),
          it = Q_t((gt = !1) => {
            const st = ee.current;
            st && st.scrollTo({
              top: st.scrollHeight,
              behavior: gt ? "smooth" : "instant"
            });
          }, []),
          Ge = Q_t((gt = !1) => {
            const st = ee.current;
            st && st.scrollTo({
              top: 0,
              behavior: gt ? "smooth" : "instant"
            });
          }, []),
          Xe = Q_t(() => {
            qe.current === null && (qe.current = requestAnimationFrame(() => {
              qe.current = null, !ke.current && it(!1);
            }));
          }, [it]),
          Be = Q_t(() => {
            H && (ke.current || Xe());
          }, [H, Xe]);
        huf(Q, () => ({
          scrollToBottom: it,
          scrollToTop: Ge,
          requestAutoScroll: Be,
          getScrollPosition: je,
          get rootElement() {
            return te.current;
          },
          get viewportElement() {
            return ee.current;
          }
        }), [it, Ge, Be, je]);
        const dt = H || j !== void 0,
          et = puf(() => {
            const gt = ee.current;
            if (!gt) return;
            const {
                scrollTop: st,
                scrollHeight: tt,
                clientHeight: St
              } = gt,
              {
                isAtTop: kt,
                isAtBottom: bt
              } = Nks({
                scrollTop: st,
                scrollHeight: tt,
                clientHeight: St,
                threshold: C1n
              });
            j?.({
              isAtBottom: bt,
              isAtTop: kt
            }), bt && ke.current && (ke.current = !1, Ke.current && (clearTimeout(Ke.current), Ke.current = null));
            const Bt = tt < Ne.current - C1n,
              Xt = tt > Ne.current + C1n,
              tn = st < Re.current - C1n;
            tn && !Bt && !bt && H && !ke.current && (ke.current = !0, Ke.current && clearTimeout(Ke.current), Ke.current = setTimeout(() => {
              ke.current = !1, Ke.current = null;
            }, G)), Xt && H && !ke.current && !bt && !tn && Xe(), Bt && H && !ke.current && !bt && Xe(), Re.current = st, Ne.current = tt;
          }),
          Qe = Rks();
        w1n(() => {
          if (!dt) return;
          const gt = ee.current,
            st = ne.current;
          if (!gt) return;
          const tt = () => {
            Qe.request(() => et());
          };
          gt.addEventListener("scroll", tt, {
            passive: !0
          });
          const St = Dks(() => et());
          return St !== null && (St.observe(gt), st && St.observe(st)), () => {
            gt.removeEventListener("scroll", tt), St?.disconnect(), Qe.dispose();
          };
        }, [dt, Qe]), w1n(() => {
          B !== void 0 && H && (ke.current || Xe());
        }, [B, H, Xe]), w1n(() => {
          if (!de) return;
          const gt = ee.current;
          if (!gt) return;
          const st = tt => {
            const St = tt.deltaY;
            if (St === 0) return;
            const kt = gt.scrollHeight - gt.clientHeight;
            if (kt <= 0) return;
            const bt = gt.scrollTop,
              Bt = bt <= 0 && St < 0,
              Xt = bt >= kt - .5 && St > 0;
            Bt || Xt || tt.stopPropagation();
          };
          return gt.addEventListener("wheel", st, {
            passive: !0
          }), () => gt.removeEventListener("wheel", st);
        }, [de]), w1n(() => {
          if (!pe) return;
          const gt = ee.current;
          if (!gt) return;
          const st = St => {
              const kt = Lks({
                deltaX: St.deltaX,
                deltaY: St.deltaY,
                mapVerticalWheelToHorizontal: fe
              });
              if (kt === null) return;
              const bt = gt.scrollWidth - gt.clientWidth;
              if (bt <= 0) return;
              const Bt = gt.scrollLeft;
              if (!(kt < 0 && Bt <= 0) && !(kt > 0 && Bt >= bt - .5)) {
                if (!fe) {
                  St.stopPropagation();
                  return;
                }
                St.preventDefault(), gt.scrollLeft = Bt + kt;
              }
            },
            tt = fe ? {
              passive: !1,
              capture: !0
            } : {
              passive: !0,
              capture: !0
            };
          return gt.addEventListener("wheel", st, tt), () => gt.removeEventListener("wheel", st, tt);
        }, [pe, fe]);
        const lt = w === "hover",
          [xe, rt] = muf(!1);
        i0l(() => {
          lt && rt(te.current?.matches(":hover") ?? !1);
        }, [lt]);
        const Ue = Q_t(gt => {
            rt(!0), Z?.(gt);
          }, [Z]),
          mt = Q_t(gt => {
            rt(!1), X?.(gt);
          }, [X]),
          at = lt && !xe && !E;
        w1n(() => () => {
          Ke.current && clearTimeout(Ke.current), qe.current !== null && (cancelAnimationFrame(qe.current), qe.current = null);
        }, []);
        const Je = {
            "--scroll-area-scroll-padding": `${z}px`,
            ...(Y !== void 0 ? {
              "--scrollbar-inset": `${Y}px`
            } : void 0)
          },
          ht = qr({
            rootClass: "ui-scroll-area",
            stylexStyles: [guf(), h],
            className: ri(ye && "ui-scroll-area--masked", s),
            style: {
              height: n,
              maxHeight: i,
              width: r,
              ...Je,
              ...y
            }
          }),
          Ot = qr({
            rootClass: "ui-scroll-area__viewport",
            stylexStyles: [fuf({
              direction: x
            }), p],
            className: o,
            style: {
              ...auf({
                block: me ? {
                  topPx: A ?? u4e,
                  bottomPx: M ?? u4e,
                  topStartOpacity: D,
                  bottomStartOpacity: L
                } : void 0,
                inline: Ce ? {
                  startPx: O ?? u4e,
                  endPx: F ?? u4e
                } : void 0
              }),
              ...(g ? {
                overscrollBehavior: "auto"
              } : void 0)
            }
          }),
          Tt = qr({
            rootClass: "ui-scroll-area__content",
            stylexStyles: [vuf(x), f]
          }),
          Wt = qr({
            rootClass: "ui-scroll-area__scrollbar",
            stylexStyles: [Bks({
              direction: x,
              orientation: "vertical",
              visibility: w
            }), v]
          }),
          Ht = Pn(Uks("vertical", at)),
          Pt = qr({
            rootClass: "ui-scroll-area__scrollbar",
            stylexStyles: [Bks({
              direction: x,
              orientation: "horizontal",
              visibility: w
            }), v]
          }),
          Kt = Pn(Uks("horizontal", at));
        return uuf("div", {
          ref: te,
          className: ht.className,
          style: ht.style,
          "data-scroll-padding": z,
          "data-visibility": w,
          "data-direction": x,
          ...K,
          onPointerEnter: lt ? Ue : Z,
          onPointerLeave: lt ? mt : X,
          children: [I4t("div", {
            ref: ee,
            className: Ot.className,
            style: Ot.style,
            "data-native-scrollbar": "none",
            id: c,
            role: l,
            "aria-label": u,
            tabIndex: a,
            children: I4t("div", {
              ref: ne,
              className: Tt.className,
              style: Tt.style,
              children: t
            })
          }), b, de && I4t("div", {
            ref: oe,
            className: Wt.className,
            style: Wt.style,
            "data-orientation": "vertical",
            "data-scrollable": "false",
            role: "presentation",
            "aria-hidden": "true",
            children: I4t("div", {
              ref: ce,
              className: Ht.className,
              style: Ht.style,
              "data-orientation": "vertical"
            })
          }), pe && I4t("div", {
            ref: le,
            className: Pt.className,
            style: Pt.style,
            "data-orientation": "horizontal",
            "data-scrollable": "false",
            role: "presentation",
            "aria-hidden": "true",
            children: I4t("div", {
              ref: ue,
              className: Kt.className,
              style: Kt.style,
              "data-orientation": "horizontal"
            })
          })]
        });
      });
    }
  });
import { jsx as _uf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as buf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hMi(e) {
  const t = buf(6),
    {
      children: n,
      hidden: i,
      ref: r
    } = e,
    o = (i === void 0 ? !1 : i) && pMi.rootHidden;
  let a;
  t[0] !== o ? (a = [ECl, pMi.root, o], t[0] = o, t[1] = a) : a = t[1];
  let c;
  return t[2] !== n || t[3] !== r || t[4] !== a ? (c = _uf(n0, {
    ref: r,
    "data-component": "list-popup-scroll",
    maxHeight: "none",
    rootStyle: a,
    viewportStyle: pMi.viewport,
    children: n
  }), t[2] = n, t[3] = r, t[4] = a, t[5] = c) : c = t[5], c;
}
var pMi,
  mMi = W({
    "list-popup-scroll-area.js"() {
      "use strict";

      I(), ide(), RM(), pMi = {
        root: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kAzted: "ui-2lwn1j",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        rootHidden: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        },
        viewport: {
          kaPefq: "ui-1uzft2t",
          k9lH4S: "ui-pt7jon",
          $$css: !0
        }
      };
    }
  }),
  $ks,
  Hks,
  o0l = W({
    "Select.types.js"() {
      "use strict";

      I(), $ks = "lg", Hks = "outline";
    }
  });
import { jsx as gMi, jsxs as yuf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Suf } from "./react-runtime/react/esm-compiler-runtime-production.js";