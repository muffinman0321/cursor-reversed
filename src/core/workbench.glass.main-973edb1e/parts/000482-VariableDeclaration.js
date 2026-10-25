var yIh,
  W0e,
  NLr,
  aua,
  SIh,
  spi = L({
    "scroll-fade-mask.js"() {
      "use strict";

      E(), MLr(), iua(), yIh = {
        kn1fP1: "ui-xqa2ke",
        kJcbqH: "ui-16fucec",
        $$css: !0
      }, W0e = 24, NLr = 5, aua = {
        maskGeometry: t => [yIh, {
          kQB4zb: (t > 1 ? "intersect" : null) != null ? "ui-1xrn8sl" : t > 1 ? "intersect" : null,
          kRVSR3: (t > 1 ? "source-in" : null) != null ? "ui-60m5pi" : t > 1 ? "source-in" : null,
          $$css: !0
        }, {
          "--x-maskSize": (t > 1 ? "100% 100%, 100% 100%" : "100% 100%") != null ? t > 1 ? "100% 100%, 100% 100%" : "100% 100%" : void 0,
          "--x-maskComposite": (t > 1 ? "intersect" : null) != null ? t > 1 ? "intersect" : null : void 0,
          "--x-WebkitMaskComposite": (t > 1 ? "source-in" : null) != null ? t > 1 ? "source-in" : null : void 0
        }],
        mask: t => [{
          kX1K2I: t != null ? "ui-wjwp01" : t,
          kAExgp: t != null ? "ui-11jd449" : t,
          $$css: !0
        }, {
          "--x-maskImage": t ?? void 0,
          "--x-WebkitMaskImage": t ?? void 0
        }]
      }, SIh = ["mask-image", "-webkit-mask-image", "mask-size", "mask-repeat", "mask-composite", "-webkit-mask-composite"];
    }
  }),
  kIh,
  wIh,
  Git,
  CIh,
  TIh,
  DI1 = L({
    "scrollbar-state.js"() {
      "use strict";

      E(), kIh = Object.defineProperty, wIh = (t, e, n) => e in t ? kIh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, Git = (t, e, n) => wIh(t, typeof e != "symbol" ? e + "" : e, n), CIh = 20, TIh = class {
        constructor() {
          Git(this, "_trackSize", 0), Git(this, "_viewportSize", 0), Git(this, "_scrollSize", 0), Git(this, "_scrollPosition", 0), Git(this, "_isScrollable", !1), Git(this, "_thumbSize", 0), Git(this, "_thumbPosition", 0), Git(this, "_thumbRatio", 0);
        }
        setDimensions(t, e, n, i) {
          const r = Math.round(t),
            s = Math.round(e),
            o = Math.round(n),
            a = Math.round(i);
          return this._trackSize === r && this._viewportSize === s && this._scrollSize === o && this._scrollPosition === a ? !1 : (this._trackSize = r, this._viewportSize = s, this._scrollSize = o, this._scrollPosition = a, this._recompute(), !0);
        }
        setScrollPosition(t) {
          const e = Math.round(t);
          return this._scrollPosition === e ? !1 : (this._scrollPosition = e, this._thumbPosition = this._computeThumbPosition(), !0);
        }
        _recompute() {
          if (this._isScrollable = this._scrollSize > 0 && this._viewportSize > 0 && this._scrollSize > this._viewportSize, !this._isScrollable || this._trackSize <= 0) {
            this._thumbSize = 0, this._thumbPosition = 0, this._thumbRatio = 0;
            return;
          }
          const t = Math.floor(this._trackSize * this._viewportSize / this._scrollSize);
          this._thumbSize = Math.min(this._trackSize, Math.max(CIh, t));
          const e = this._trackSize - this._thumbSize,
            n = this._scrollSize - this._viewportSize;
          this._thumbRatio = n > 0 ? e / n : 0, this._thumbPosition = this._computeThumbPosition();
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
        getScrollPositionFromThumbDelta(t, e) {
          return !this._isScrollable || this._thumbRatio === 0 ? 0 : Math.round(e + t / this._thumbRatio);
        }
        getScrollPositionFromTrackOffset(t) {
          if (!this._isScrollable || this._thumbRatio === 0) return 0;
          const e = Math.max(0, Math.min(this._trackSize - this._thumbSize, t - this._thumbSize / 2));
          return Math.round(e / this._thumbRatio);
        }
      };
    }
  }),
  EIh,
  IIh,
  G8,
  U1n,
  LLr,
  xIh = L({
    "scrollbar-controller.js"() {
      "use strict";

      E(), iua(), fIh(), spi(), DI1(), EIh = Object.defineProperty, IIh = (t, e, n) => e in t ? EIh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, G8 = (t, e, n) => IIh(t, typeof e != "symbol" ? e + "" : e, n), U1n = class nSe {
        constructor(e) {
          G8(this, "viewport"), G8(this, "content"), G8(this, "scrollbar"), G8(this, "thumb"), G8(this, "state"), G8(this, "direction"), G8(this, "mapVerticalWheelToHorizontal"), G8(this, "onFadeEdgesChange"), G8(this, "fadeEdges", [!1, !1]), G8(this, "thumbInsetStart", 0), G8(this, "horizontalWheelAxisLock", null), G8(this, "horizontalWheelResetTimer", null), G8(this, "resizeObserver", null), G8(this, "boundOnScroll", null), G8(this, "boundOnThumbDown", null), G8(this, "boundOnTrackDown", null), G8(this, "boundOnWheel", null), G8(this, "dragCleanup", null), this.viewport = e.viewport, this.content = e.content, this.scrollbar = e.scrollbar, this.thumb = e.thumb, this.state = new TIh(), this.direction = e.direction, this.mapVerticalWheelToHorizontal = e.mapVerticalWheelToHorizontal ?? !1, this.onFadeEdgesChange = e.onFadeEdgesChange;
        }
        static flushThumbSyncs() {
          nSe.thumbSyncFrame = null;
          const e = [...nSe.pendingThumbSyncs];
          nSe.pendingThumbSyncs.clear();
          const n = e.filter(i => i.measureThumb());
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
          const e = nSe.pendingThumbSyncs;
          e.delete(this), e.size === 0 && nSe.thumbSyncFrame !== null && (cancelAnimationFrame(nSe.thumbSyncFrame), nSe.thumbSyncFrame = null), this.horizontalWheelResetTimer && (clearTimeout(this.horizontalWheelResetTimer), this.horizontalWheelResetTimer = null), this.horizontalWheelAxisLock = null;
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
          const e = this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop;
          if (this.state.setScrollPosition(e)) {
            const n = this.state.getThumbPosition();
            this.thumb.style.transform = this.getThumbTransform(n), this.applyFadeEdges();
          }
        }
        attachResizeObserver() {
          this.resizeObserver = nua(() => this.scheduleSyncThumb()), this.resizeObserver !== null && (this.resizeObserver.observe(this.viewport), this.content !== void 0 && this.resizeObserver.observe(this.content), this.resizeObserver.observe(this.scrollbar));
        }
        detachResizeObserver() {
          this.resizeObserver?.disconnect(), this.resizeObserver = null;
        }
        scheduleSyncThumb() {
          nSe.pendingThumbSyncs.add(this), nSe.thumbSyncFrame === null && (nSe.thumbSyncFrame = requestAnimationFrame(nSe.flushThumbSyncs));
        }
        measureThumb() {
          this.thumbInsetStart = this.getThumbInsetStart();
          const e = this.readDimensions();
          return this.state.setDimensions(e.trackSize, e.viewportSize, e.scrollSize, e.scrollPos);
        }
        applyFadeEdges() {
          if (!this.onFadeEdgesChange) return;
          const {
            viewportSize: e,
            scrollSize: n,
            scrollPosition: i
          } = this.state.getScrollMetrics();
          let r, s;
          if (this.horizontal) {
            const {
              isAtStart: o,
              isAtEnd: a
            } = RI1({
              scrollLeft: i,
              scrollWidth: n,
              clientWidth: e,
              threshold: NLr
            });
            r = !o, s = !a;
          } else {
            const {
              isAtTop: o,
              isAtBottom: a
            } = sua({
              scrollTop: i,
              scrollHeight: n,
              clientHeight: e,
              threshold: NLr
            });
            r = !o, s = !a;
          }
          r === this.fadeEdges[0] && s === this.fadeEdges[1] || (this.fadeEdges = [r, s], this.onFadeEdgesChange(r, s));
        }
        readDimensions() {
          const e = Math.max(0, this.scrollbar.clientHeight - this.thumbInsetStart);
          return {
            trackSize: this.horizontal ? this.scrollbar.clientWidth : e,
            viewportSize: this.horizontal ? this.viewport.clientWidth : this.viewport.clientHeight,
            scrollSize: this.horizontal ? this.viewport.scrollWidth : this.viewport.scrollHeight,
            scrollPos: this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop
          };
        }
        applyThumbStyle() {
          const e = this.state.getThumbSize(),
            n = this.state.getThumbPosition();
          this.horizontal ? (this.thumb.style.width = `${e}px`, this.thumb.style.height = "", this.thumb.style.transform = this.getThumbTransform(n)) : (this.thumb.style.height = `${e}px`, this.thumb.style.width = "", this.thumb.style.transform = this.getThumbTransform(n)), this.scrollbar.dataset.scrollable = this.state.isScrollable() ? "true" : "false";
        }
        attachPointerEvents() {
          this.boundOnThumbDown = this.handleThumbDown.bind(this), this.boundOnTrackDown = this.handleTrackDown.bind(this), this.thumb.addEventListener("pointerdown", this.boundOnThumbDown), this.scrollbar.addEventListener("pointerdown", this.boundOnTrackDown);
        }
        detachPointerEvents() {
          this.boundOnThumbDown && (this.thumb.removeEventListener("pointerdown", this.boundOnThumbDown), this.boundOnThumbDown = null), this.boundOnTrackDown && (this.scrollbar.removeEventListener("pointerdown", this.boundOnTrackDown), this.boundOnTrackDown = null), this.dragCleanup?.(), this.dragCleanup = null;
        }
        handleThumbDown(e) {
          if (e.button !== 0) return;
          e.preventDefault();
          const n = this.horizontal ? e.clientX : e.clientY,
            i = this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop,
            r = e.pointerId;
          this.thumb.setPointerCapture(r), this.thumb.classList.add("ui-scroll-area__thumb--active");
          const s = a => {
              const l = (this.horizontal ? a.clientX : a.clientY) - n,
                c = this.state.getScrollPositionFromThumbDelta(l, i);
              this.horizontal ? this.viewport.scrollLeft = c : this.viewport.scrollTop = c;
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
        handleTrackDown(e) {
          if (e.button !== 0 || e.target === this.thumb) return;
          const n = this.scrollbar.getBoundingClientRect();
          if (!this.horizontal) {
            this.viewport.scrollTop = this.state.getScrollPositionFromTrackOffset(e.clientY - n.top - this.thumbInsetStart);
            return;
          }
          const i = getComputedStyle(this.viewport).direction === "rtl",
            r = i ? n.right - e.clientX : e.clientX - n.left,
            s = this.state.getScrollPositionFromTrackOffset(r);
          this.viewport.scrollLeft = i ? -s : s;
        }
        attachWheelForwarding() {
          this.boundOnWheel = e => {
            if (this.horizontal) {
              const n = this.viewport.scrollWidth - this.viewport.clientWidth;
              if (n <= 0) return;
              let i = null;
              if (this.mapVerticalWheelToHorizontal) i = rua({
                deltaX: e.deltaX,
                deltaY: e.deltaY,
                mapVerticalWheelToHorizontal: !0,
                mappedBehavior: "prefer-horizontal"
              });else {
                if (this.horizontalWheelAxisLock || (this.horizontalWheelAxisLock = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? "x" : "y"), this.horizontalWheelResetTimer && clearTimeout(this.horizontalWheelResetTimer), this.horizontalWheelResetTimer = setTimeout(() => {
                  this.horizontalWheelAxisLock = null, this.horizontalWheelResetTimer = null;
                }, nSe.WHEEL_GESTURE_RESET_MS), this.horizontalWheelAxisLock !== "x") return;
                if (i = rua({
                  deltaX: e.deltaX,
                  deltaY: e.deltaY,
                  mapVerticalWheelToHorizontal: !1,
                  axisBehavior: "raw"
                }), i === null) {
                  e.preventDefault(), e.stopPropagation();
                  return;
                }
              }
              if (i === null) return;
              const r = Math.max(0, Math.min(n, this.viewport.scrollLeft + i));
              this.viewport.scrollLeft = r, e.preventDefault(), e.stopPropagation();
            } else this.viewport.scrollTop += e.deltaY;
          }, this.scrollbar.addEventListener("wheel", this.boundOnWheel, {
            passive: !1
          });
        }
        detachWheelForwarding() {
          this.boundOnWheel && (this.scrollbar.removeEventListener("wheel", this.boundOnWheel), this.boundOnWheel = null);
        }
        getThumbTransform(e) {
          return this.horizontal ? `translateX(${e}px)` : `translateY(${e + this.thumbInsetStart}px)`;
        }
        getThumbInsetStart() {
          if (this.horizontal) return 0;
          const e = getComputedStyle(this.scrollbar).getPropertyValue(nSe.VERTICAL_THUMB_OFFSET_CSS_VAR),
            n = Number.parseFloat(e);
          return Number.isFinite(n) ? Math.max(0, n) : 0;
        }
      }, G8(U1n, "VERTICAL_THUMB_OFFSET_CSS_VAR", "--scrollbar-thumb-top-offset"), G8(U1n, "WHEEL_GESTURE_RESET_MS", 150), G8(U1n, "pendingThumbSyncs", new Set()), G8(U1n, "thumbSyncFrame", null), LLr = U1n;
    }
  });
import { jsxs as NI1, jsx as j1n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { forwardRef as LI1, useRef as QRe, useLayoutEffect as AIh, useCallback as mjt, useImperativeHandle as OI1, useEffectEvent as FI1, useEffect as opi, useState as BI1 } from "./react-runtime/react/esm-index-production.js";
function UI1() {
  return RIh.base;
}
function jI1({
  direction: t
}) {
  return [OLr.base, t === "horizontal" ? OLr.horizontal : null, t === "both" ? OLr.both : null];
}
function $I1(t) {
  return [FLr.base, t === "horizontal" ? FLr.horizontal : null, t === "both" ? FLr.both : null];
}
function lua({
  direction: t,
  orientation: e,
  visibility: n
}) {
  return [$1n.base, e === "horizontal" ? $1n.horizontal : null, t === "both" && e === "vertical" ? $1n.bothVertical : null, t === "both" && e === "horizontal" ? $1n.bothHorizontal : null, n === "never" ? $1n.visibilityNever : null];
}
function cua(t, e) {
  return [BLr.base, t === "horizontal" ? BLr.horizontal : null, e ? BLr.hoverHidden : null];
}
var RIh,
  OLr,
  FLr,
  $1n,
  BLr,
  PIh,
  api,
  Uf,
  y2 = L({
    "scroll-area.js"() {
      "use strict";

      E(), Za(), MLr(), rv(), iua(), fIh(), xI1(), spi(), xIh(), Zu(), RIh = {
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
      }, OLr = {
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
      }, FLr = {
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
      }, $1n = {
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
      }, BLr = {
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
      }, PIh = 1e4, api = 5, Uf = LI1(function ({
        children: e,
        height: n,
        maxHeight: i,
        width: r,
        className: s,
        viewportClassName: o,
        viewportTabIndex: a,
        viewportId: l,
        viewportRole: c,
        viewportAriaLabel: u,
        rootStyle: d,
        viewportStyle: h,
        allowScrollChaining: p = !1,
        contentStyle: f,
        scrollbarStyle: g,
        overlay: _,
        style: b,
        scrollbarVisibility: y = gIh,
        isScrollbarRevealed: S = !1,
        direction: k = "vertical",
        topFadeSize: w,
        bottomFadeSize: T,
        topFadeStartOpacity: I = 0,
        bottomFadeStartOpacity: A = 0,
        startFadeSize: P,
        endFadeSize: M,
        autoScrollToBottom: N = !1,
        scrollTrigger: O,
        autoScrollPauseTimeout: U = PIh,
        onScrollStateChange: j,
        mapVerticalWheelToHorizontal: $ = !1,
        scrollPadding: H = vIh,
        scrollbarInset: W,
        onPointerEnter: z,
        onPointerLeave: K,
        ...G
      }, Y) {
        const Q = QRe(null),
          X = QRe(null),
          ee = QRe(null),
          te = QRe(null),
          ie = QRe(null),
          re = QRe(null),
          se = QRe(null),
          oe = k !== "horizontal",
          le = k !== "vertical",
          ce = $ && !oe,
          ae = w !== void 0 || T !== void 0,
          de = P !== void 0 || M !== void 0,
          ue = ae || de,
          pe = QRe(!1),
          me = QRe(0),
          fe = QRe(0),
          be = QRe(null),
          ge = QRe(null);
        AIh(() => {
          const ct = X.current,
            ht = ee.current;
          if (!ct || !ht) return;
          const xe = [],
            lt = {
              top: !1,
              bottom: !1,
              start: !1,
              end: !1
            },
            He = {
              block: ae,
              inline: de
            };
          if (oe) {
            const Ne = te.current,
              tt = ie.current;
            Ne && tt && xe.push(new LLr({
              viewport: ct,
              content: ht,
              scrollbar: Ne,
              thumb: tt,
              direction: "vertical",
              mapVerticalWheelToHorizontal: ce,
              onFadeEdgesChange: ae ? (ot, gt) => {
                lt.top = ot, lt.bottom = gt, oua(ct, lt, He);
              } : void 0
            }));
          }
          if (le) {
            const Ne = re.current,
              tt = se.current;
            Ne && tt && xe.push(new LLr({
              viewport: ct,
              content: ht,
              scrollbar: Ne,
              thumb: tt,
              direction: "horizontal",
              mapVerticalWheelToHorizontal: ce,
              onFadeEdgesChange: de ? (ot, gt) => {
                lt.start = ot, lt.end = gt, oua(ct, lt, He);
              } : void 0
            }));
          }
          if (xe.length !== 0) {
            for (const Ne of xe) Ne.attach();
            return () => {
              for (const Ne of xe) Ne.detach();
              oua(ct, {
                top: !1,
                bottom: !1,
                start: !1,
                end: !1
              }, He);
            };
          }
        }, [oe, le, ce, ae, de]);
        const _e = mjt(() => {
            const ct = X.current;
            return ct ? {
              scrollTop: ct.scrollTop,
              scrollHeight: ct.scrollHeight,
              clientHeight: ct.clientHeight
            } : {
              scrollTop: 0,
              scrollHeight: 0,
              clientHeight: 0
            };
          }, []),
          Ee = mjt((ct = !1) => {
            const ht = X.current;
            ht && ht.scrollTo({
              top: ht.scrollHeight,
              behavior: ct ? "smooth" : "instant"
            });
          }, []),
          ye = mjt((ct = !1) => {
            const ht = X.current;
            ht && ht.scrollTo({
              top: 0,
              behavior: ct ? "smooth" : "instant"
            });
          }, []),
          Te = mjt(() => {
            ge.current === null && (ge.current = requestAnimationFrame(() => {
              ge.current = null, !pe.current && Ee(!1);
            }));
          }, [Ee]),
          Ce = mjt(() => {
            N && (pe.current || Te());
          }, [N, Te]);
        OI1(Y, () => ({
          scrollToBottom: Ee,
          scrollToTop: ye,
          requestAutoScroll: Ce,
          getScrollPosition: _e,
          get rootElement() {
            return Q.current;
          },
          get viewportElement() {
            return X.current;
          }
        }), [Ee, ye, Ce, _e]);
        const De = N || j !== void 0,
          Re = FI1(() => {
            const ct = X.current;
            if (!ct) return;
            const {
                scrollTop: ht,
                scrollHeight: xe,
                clientHeight: lt
              } = ct,
              {
                isAtTop: He,
                isAtBottom: Ne
              } = sua({
                scrollTop: ht,
                scrollHeight: xe,
                clientHeight: lt,
                threshold: api
              });
            j?.({
              isAtBottom: Ne,
              isAtTop: He
            }), Ne && pe.current && (pe.current = !1, be.current && (clearTimeout(be.current), be.current = null));
            const tt = xe < fe.current - api,
              ot = xe > fe.current + api,
              gt = ht < me.current - api;
            gt && !tt && !Ne && N && !pe.current && (pe.current = !0, be.current && clearTimeout(be.current), be.current = setTimeout(() => {
              pe.current = !1, be.current = null;
            }, U)), ot && N && !pe.current && !Ne && !gt && Te(), tt && N && !pe.current && !Ne && Te(), me.current = ht, fe.current = xe;
          }),
          Me = vWe();
        opi(() => {
          if (!De) return;
          const ct = X.current,
            ht = ee.current;
          if (!ct) return;
          const xe = () => {
            Me.request(() => Re());
          };
          ct.addEventListener("scroll", xe, {
            passive: !0
          });
          const lt = nua(() => Re());
          return lt !== null && (lt.observe(ct), ht && lt.observe(ht)), () => {
            ct.removeEventListener("scroll", xe), lt?.disconnect(), Me.dispose();
          };
        }, [De, Me]), opi(() => {
          O !== void 0 && N && (pe.current || Te());
        }, [O, N, Te]), opi(() => {
          if (!oe) return;
          const ct = X.current;
          if (!ct) return;
          const ht = xe => {
            const lt = xe.deltaY;
            if (lt === 0) return;
            const He = ct.scrollHeight - ct.clientHeight;
            if (He <= 0) return;
            const Ne = ct.scrollTop,
              tt = Ne <= 0 && lt < 0,
              ot = Ne >= He - .5 && lt > 0;
            tt || ot || xe.stopPropagation();
          };
          return ct.addEventListener("wheel", ht, {
            passive: !0
          }), () => ct.removeEventListener("wheel", ht);
        }, [oe]), opi(() => {
          if (!le) return;
          const ct = X.current;
          if (!ct) return;
          const ht = lt => {
              const He = rua({
                deltaX: lt.deltaX,
                deltaY: lt.deltaY,
                mapVerticalWheelToHorizontal: ce
              });
              if (He === null) return;
              const Ne = ct.scrollWidth - ct.clientWidth;
              if (Ne <= 0) return;
              const tt = ct.scrollLeft;
              if (!(He < 0 && tt <= 0) && !(He > 0 && tt >= Ne - .5)) {
                if (!ce) {
                  lt.stopPropagation();
                  return;
                }
                lt.preventDefault(), ct.scrollLeft = tt + He;
              }
            },
            xe = ce ? {
              passive: !1,
              capture: !0
            } : {
              passive: !0,
              capture: !0
            };
          return ct.addEventListener("wheel", ht, xe), () => ct.removeEventListener("wheel", ht, xe);
        }, [le, ce]);
        const Fe = y === "hover",
          [we, $e] = BI1(!1);
        AIh(() => {
          Fe && $e(Q.current?.matches(":hover") ?? !1);
        }, [Fe]);
        const Le = mjt(ct => {
            $e(!0), z?.(ct);
          }, [z]),
          qe = mjt(ct => {
            $e(!1), K?.(ct);
          }, [K]),
          Ue = Fe && !we && !S;
        opi(() => () => {
          be.current && clearTimeout(be.current), ge.current !== null && (cancelAnimationFrame(ge.current), ge.current = null);
        }, []);
        const Pe = {
            "--scroll-area-scroll-padding": `${H}px`,
            ...(W !== void 0 ? {
              "--scrollbar-inset": `${W}px`
            } : void 0)
          },
          Oe = yr({
            rootClass: "ui-scroll-area",
            stylexStyles: [UI1(), d],
            className: pi(ue && "ui-scroll-area--masked", s),
            style: {
              height: n,
              maxHeight: i,
              width: r,
              ...Pe,
              ...b
            }
          }),
          Je = yr({
            rootClass: "ui-scroll-area__viewport",
            stylexStyles: [jI1({
              direction: k
            }), h],
            className: o,
            style: {
              ...MI1({
                block: ae ? {
                  topPx: w ?? W0e,
                  bottomPx: T ?? W0e,
                  topStartOpacity: I,
                  bottomStartOpacity: A
                } : void 0,
                inline: de ? {
                  startPx: P ?? W0e,
                  endPx: M ?? W0e
                } : void 0
              }),
              ...(p ? {
                overscrollBehavior: "auto"
              } : void 0)
            }
          }),
          it = yr({
            rootClass: "ui-scroll-area__content",
            stylexStyles: [$I1(k), f]
          }),
          rt = yr({
            rootClass: "ui-scroll-area__scrollbar",
            stylexStyles: [lua({
              direction: k,
              orientation: "vertical",
              visibility: y
            }), g]
          }),
          Ke = yn(cua("vertical", Ue)),
          nt = yr({
            rootClass: "ui-scroll-area__scrollbar",
            stylexStyles: [lua({
              direction: k,
              orientation: "horizontal",
              visibility: y
            }), g]
          }),
          ze = yn(cua("horizontal", Ue));
        return NI1("div", {
          ref: Q,
          className: Oe.className,
          style: Oe.style,
          "data-scroll-padding": H,
          "data-visibility": y,
          "data-direction": k,
          ...G,
          onPointerEnter: Fe ? Le : z,
          onPointerLeave: Fe ? qe : K,
          children: [j1n("div", {
            ref: X,
            className: Je.className,
            style: Je.style,
            "data-native-scrollbar": "none",
            id: l,
            role: c,
            "aria-label": u,
            tabIndex: a,
            children: j1n("div", {
              ref: ee,
              className: it.className,
              style: it.style,
              children: e
            })
          }), _, oe && j1n("div", {
            ref: te,
            className: rt.className,
            style: rt.style,
            "data-orientation": "vertical",
            "data-scrollable": "false",
            role: "presentation",
            "aria-hidden": "true",
            children: j1n("div", {
              ref: ie,
              className: Ke.className,
              style: Ke.style,
              "data-orientation": "vertical"
            })
          }), le && j1n("div", {
            ref: re,
            className: nt.className,
            style: nt.style,
            "data-orientation": "horizontal",
            "data-scrollable": "false",
            role: "presentation",
            "aria-hidden": "true",
            children: j1n("div", {
              ref: se,
              className: ze.className,
              style: ze.style,
              "data-orientation": "horizontal"
            })
          })]
        });
      });
    }
  });
import { jsx as HI1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WI1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lpi(t) {
  const e = WI1(6),
    {
      children: n,
      hidden: i,
      ref: r
    } = t,
    o = (i === void 0 ? !1 : i) && ULr.rootHidden;
  let a;
  e[0] !== o ? (a = [oIh, ULr.root, o], e[0] = o, e[1] = a) : a = e[1];
  let l;
  return e[2] !== n || e[3] !== r || e[4] !== a ? (l = HI1(Uf, {
    ref: r,
    "data-component": "list-popup-scroll",
    maxHeight: "none",
    rootStyle: a,
    viewportStyle: ULr.viewport,
    children: n
  }), e[2] = n, e[3] = r, e[4] = a, e[5] = l) : l = e[5], l;
}
var ULr,
  cpi = L({
    "list-popup-scroll-area.js"() {
      "use strict";

      E(), h_e(), y2(), ULr = {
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
  uua,
  dua,
  MIh = L({
    "Select.types.js"() {
      "use strict";

      E(), uua = "lg", dua = "outline";
    }
  });
import { jsx as jLr, jsxs as GI1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qI1 } from "./react-runtime/react/esm-compiler-runtime-production.js";