function qIe(r, e, a) {
  const s = r.style,
    l = [];
  if (e.top || e.bottom || e.start || e.end) {
    if (a.block) {
      const p = e.top ? "var(--scroll-fade-top-size)" : "0px",
        m = e.bottom ? "var(--scroll-fade-bottom-size)" : "0px";
      l.push(`linear-gradient(to bottom, rgba(0, 0, 0, var(--scroll-fade-top-start-opacity)) 0px, black ${p}, black calc(100% - ${m}), rgba(0, 0, 0, var(--scroll-fade-bottom-start-opacity)) 100%)`);
    }
    if (a.inline) {
      const p = e.start ? "var(--scroll-fade-start-size)" : "0px",
        m = e.end ? "var(--scroll-fade-end-size)" : "0px";
      l.push(`linear-gradient(to right, transparent 0px, black ${p}, black calc(100% - ${m}), transparent 100%)`);
    }
  }
  if (l.length === 0) {
    for (const p of Unr) s.removeProperty(p);
    return;
  }
  const u = l.join(", ");
  s.setProperty("mask-image", u), s.setProperty("-webkit-mask-image", u), s.setProperty("mask-size", l.map(() => "100% 100%").join(", ")), s.setProperty("mask-repeat", "no-repeat"), l.length > 1 && (s.setProperty("mask-composite", "intersect"), s.setProperty("-webkit-mask-composite", "source-in"));
}
function qnr({
  block: r,
  inline: e
}) {
  return {
    ...(r && {
      "--scroll-fade-top-size": `${r.topPx}px`,
      "--scroll-fade-bottom-size": `${r.bottomPx}px`,
      "--scroll-fade-top-start-opacity": String(r.topStartOpacity),
      "--scroll-fade-bottom-start-opacity": String(r.bottomStartOpacity)
    }),
    ...(e && {
      "--scroll-fade-start-size": `${e.startPx}px`,
      "--scroll-fade-end-size": `${e.endPx}px`
    })
  };
}
var Qme,
  O$t,
  Unr,
  Gnr = Te({
    "scroll-fade-mask.ts"() {
      "use strict";

      Qme = 24, O$t = 5, i(F$t, "computeScrollFadeState"), i(Bnr, "computeInlineScrollFadeState"), Unr = ["mask-image", "-webkit-mask-image", "mask-size", "mask-repeat", "mask-composite", "-webkit-mask-composite"], i(qIe, "paintScrollFadeMask"), i(qnr, "scrollFadeVars");
    }
  }),
  Wnr,
  z$t,
  Hnr,
  Txi = Te({
    "scrollbar-state.ts"() {
      "use strict";

      Wnr = 20, z$t = class {
        constructor() {
          this._trackSize = 0, this._viewportSize = 0, this._scrollSize = 0, this._scrollPosition = 0, this._isScrollable = !1, this._thumbSize = 0, this._thumbPosition = 0, this._thumbRatio = 0;
        }
        setDimensions(e, a, s, l) {
          const u = Math.round(e),
            p = Math.round(a),
            m = Math.round(s),
            b = Math.round(l);
          return this._trackSize === u && this._viewportSize === p && this._scrollSize === m && this._scrollPosition === b ? !1 : (this._trackSize = u, this._viewportSize = p, this._scrollSize = m, this._scrollPosition = b, this._recompute(), !0);
        }
        setScrollPosition(e) {
          const a = Math.round(e);
          return this._scrollPosition === a ? !1 : (this._scrollPosition = a, this._thumbPosition = this._computeThumbPosition(), !0);
        }
        _recompute() {
          if (this._isScrollable = this._scrollSize > 0 && this._viewportSize > 0 && this._scrollSize > this._viewportSize, !this._isScrollable || this._trackSize <= 0) {
            this._thumbSize = 0, this._thumbPosition = 0, this._thumbRatio = 0;
            return;
          }
          const e = Math.floor(this._trackSize * this._viewportSize / this._scrollSize);
          this._thumbSize = Math.min(this._trackSize, Math.max(Wnr, e));
          const a = this._trackSize - this._thumbSize,
            s = this._scrollSize - this._viewportSize;
          this._thumbRatio = s > 0 ? a / s : 0, this._thumbPosition = this._computeThumbPosition();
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
        getScrollPositionFromThumbDelta(e, a) {
          return !this._isScrollable || this._thumbRatio === 0 ? 0 : Math.round(a + e / this._thumbRatio);
        }
        getScrollPositionFromTrackOffset(e) {
          if (!this._isScrollable || this._thumbRatio === 0) return 0;
          const a = Math.max(0, Math.min(this._trackSize - this._thumbSize, e - this._thumbSize / 2));
          return Math.round(a / this._thumbRatio);
        }
      }, i(z$t, "ScrollbarState"), Hnr = z$t;
    }
  }),
  xB,
  B$t,
  $xi = Te({
    "scrollbar-controller.ts"() {
      "use strict";

      Dnr(), Fnr(), Gnr(), Txi(), xB = class hv {
        constructor(e) {
          this.fadeEdges = [!1, !1], this.thumbInsetStart = 0, this.horizontalWheelAxisLock = null, this.horizontalWheelResetTimer = null, this.resizeObserver = null, this.boundOnScroll = null, this.boundOnThumbDown = null, this.boundOnTrackDown = null, this.boundOnWheel = null, this.dragCleanup = null, this.viewport = e.viewport, this.content = e.content, this.scrollbar = e.scrollbar, this.thumb = e.thumb, this.state = new Hnr(), this.direction = e.direction, this.mapVerticalWheelToHorizontal = e.mapVerticalWheelToHorizontal ?? !1, this.onFadeEdgesChange = e.onFadeEdgesChange;
        }
        static flushThumbSyncs() {
          hv.thumbSyncFrame = null;
          const e = [...hv.pendingThumbSyncs];
          hv.pendingThumbSyncs.clear();
          const a = e.filter(s => s.measureThumb());
          for (const s of a) s.applyThumbStyle(), s.applyFadeEdges();
        }
        get horizontal() {
          return this.direction === "horizontal";
        }
        attach() {
          this.attachScrollListener(), this.attachResizeObserver(), this.attachPointerEvents(), this.attachWheelForwarding(), this.scheduleSyncThumb();
        }
        detach() {
          this.detachScrollListener(), this.detachResizeObserver(), this.detachPointerEvents(), this.detachWheelForwarding();
          const e = hv.pendingThumbSyncs;
          e.delete(this), e.size === 0 && hv.thumbSyncFrame !== null && (cancelAnimationFrame(hv.thumbSyncFrame), hv.thumbSyncFrame = null), this.horizontalWheelResetTimer && (clearTimeout(this.horizontalWheelResetTimer), this.horizontalWheelResetTimer = null), this.horizontalWheelAxisLock = null;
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
            const a = this.state.getThumbPosition();
            this.thumb.style.transform = this.getThumbTransform(a), this.applyFadeEdges();
          }
        }
        attachResizeObserver() {
          this.resizeObserver = D$t(() => this.scheduleSyncThumb()), this.resizeObserver !== null && (this.resizeObserver.observe(this.viewport), this.content !== void 0 && this.resizeObserver.observe(this.content), this.resizeObserver.observe(this.scrollbar));
        }
        detachResizeObserver() {
          this.resizeObserver?.disconnect(), this.resizeObserver = null;
        }
        scheduleSyncThumb() {
          hv.pendingThumbSyncs.add(this), hv.thumbSyncFrame === null && (hv.thumbSyncFrame = requestAnimationFrame(hv.flushThumbSyncs));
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
            scrollSize: a,
            scrollPosition: s
          } = this.state.getScrollMetrics();
          let l, u;
          if (this.horizontal) {
            const {
              isAtStart: p,
              isAtEnd: m
            } = Bnr({
              scrollLeft: s,
              scrollWidth: a,
              clientWidth: e,
              threshold: O$t
            });
            l = !p, u = !m;
          } else {
            const {
              isAtTop: p,
              isAtBottom: m
            } = F$t({
              scrollTop: s,
              scrollHeight: a,
              clientHeight: e,
              threshold: O$t
            });
            l = !p, u = !m;
          }
          l === this.fadeEdges[0] && u === this.fadeEdges[1] || (this.fadeEdges = [l, u], this.onFadeEdgesChange(l, u));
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
            a = this.state.getThumbPosition();
          this.horizontal ? (this.thumb.style.width = `${e}px`, this.thumb.style.height = "", this.thumb.style.transform = this.getThumbTransform(a)) : (this.thumb.style.height = `${e}px`, this.thumb.style.width = "", this.thumb.style.transform = this.getThumbTransform(a)), this.scrollbar.dataset.scrollable = this.state.isScrollable() ? "true" : "false";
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
          const a = this.horizontal ? e.clientX : e.clientY,
            s = this.horizontal ? this.viewport.scrollLeft : this.viewport.scrollTop,
            l = e.pointerId;
          this.thumb.setPointerCapture(l), this.thumb.classList.add("ui-scroll-area__thumb--active");
          const u = i(m => {
              const b = (this.horizontal ? m.clientX : m.clientY) - a,
                g = this.state.getScrollPositionFromThumbDelta(b, s);
              this.horizontal ? this.viewport.scrollLeft = g : this.viewport.scrollTop = g;
            }, "onMove"),
            p = i(() => {
              this.thumb.classList.remove("ui-scroll-area__thumb--active");
              try {
                this.thumb.releasePointerCapture(l);
              } catch {}
              this.thumb.removeEventListener("pointermove", u), this.thumb.removeEventListener("pointerup", p), this.thumb.removeEventListener("pointercancel", p), this.dragCleanup = null;
            }, "onUp");
          this.thumb.addEventListener("pointermove", u), this.thumb.addEventListener("pointerup", p), this.thumb.addEventListener("pointercancel", p), this.dragCleanup = p;
        }
        handleTrackDown(e) {
          if (e.button !== 0 || e.target === this.thumb) return;
          const a = this.scrollbar.getBoundingClientRect();
          if (!this.horizontal) {
            this.viewport.scrollTop = this.state.getScrollPositionFromTrackOffset(e.clientY - a.top - this.thumbInsetStart);
            return;
          }
          const s = getComputedStyle(this.viewport).direction === "rtl",
            l = s ? a.right - e.clientX : e.clientX - a.left,
            u = this.state.getScrollPositionFromTrackOffset(l);
          this.viewport.scrollLeft = s ? -u : u;
        }
        attachWheelForwarding() {
          this.boundOnWheel = e => {
            if (this.horizontal) {
              const a = this.viewport.scrollWidth - this.viewport.clientWidth;
              if (a <= 0) return;
              let s = null;
              if (this.mapVerticalWheelToHorizontal) s = BIe({
                deltaX: e.deltaX,
                deltaY: e.deltaY,
                mapVerticalWheelToHorizontal: !0,
                mappedBehavior: "prefer-horizontal"
              });else {
                if (this.horizontalWheelAxisLock || (this.horizontalWheelAxisLock = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? "x" : "y"), this.horizontalWheelResetTimer && clearTimeout(this.horizontalWheelResetTimer), this.horizontalWheelResetTimer = setTimeout(() => {
                  this.horizontalWheelAxisLock = null, this.horizontalWheelResetTimer = null;
                }, hv.WHEEL_GESTURE_RESET_MS), this.horizontalWheelAxisLock !== "x") return;
                if (s = BIe({
                  deltaX: e.deltaX,
                  deltaY: e.deltaY,
                  mapVerticalWheelToHorizontal: !1,
                  axisBehavior: "raw"
                }), s === null) {
                  e.preventDefault(), e.stopPropagation();
                  return;
                }
              }
              if (s === null) return;
              const l = Math.max(0, Math.min(a, this.viewport.scrollLeft + s));
              this.viewport.scrollLeft = l, e.preventDefault(), e.stopPropagation();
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
          const e = getComputedStyle(this.scrollbar).getPropertyValue(hv.VERTICAL_THUMB_OFFSET_CSS_VAR),
            a = Number.parseFloat(e);
          return Number.isFinite(a) ? Math.max(0, a) : 0;
        }
      }, i(xB, "ScrollbarController"), xB.VERTICAL_THUMB_OFFSET_CSS_VAR = "--scrollbar-thumb-top-offset", xB.WHEEL_GESTURE_RESET_MS = 150, xB.pendingThumbSyncs = new Set(), xB.thumbSyncFrame = null, B$t = xB;
    }
  });
function Vnr() {
  return Xnr.base;
}
function Znr({
  direction: r
}) {
  return [UIe.base, r === "horizontal" ? UIe.horizontal : null, r === "both" ? UIe.both : null];
}
function Knr(r) {
  return [GIe.base, r === "horizontal" ? GIe.horizontal : null, r === "both" ? GIe.both : null];
}
function q$t({
  direction: r,
  orientation: e,
  visibility: a
}) {
  return [GY.base, e === "horizontal" ? GY.horizontal : null, r === "both" && e === "vertical" ? GY.bothVertical : null, r === "both" && e === "horizontal" ? GY.bothHorizontal : null, a === "never" ? GY.visibilityNever : null];
}
function U$t(r, e) {
  return [WIe.base, r === "horizontal" ? WIe.horizontal : null, e ? WIe.hoverHidden : null];
}