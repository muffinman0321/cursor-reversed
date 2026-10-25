var u1,
  Zjc,
  cve,
  Hos,
  Wos,
  A5 = W({
    "scrollable.js"() {
      "use strict";

      I(), Ct(), we(), u1 = (e => (e[e.Auto = 1] = "Auto", e[e.Hidden = 2] = "Hidden", e[e.Visible = 3] = "Visible", e))(u1 || {}), Zjc = class $4a {
        constructor(t, n, i, r, s, o, a) {
          this._forceIntegerValues = t, this._scrollStateBrand = void 0, this._forceIntegerValues && (n = n | 0, i = i | 0, r = r | 0, s = s | 0, o = o | 0, a = a | 0), this.rawScrollLeft = r, this.rawScrollTop = a, n < 0 && (n = 0), r + n > i && (r = i - n), r < 0 && (r = 0), s < 0 && (s = 0), a + s > o && (a = o - s), a < 0 && (a = 0), this.width = n, this.scrollWidth = i, this.scrollLeft = r, this.height = s, this.scrollHeight = o, this.scrollTop = a;
        }
        equals(t) {
          return this.rawScrollLeft === t.rawScrollLeft && this.rawScrollTop === t.rawScrollTop && this.width === t.width && this.scrollWidth === t.scrollWidth && this.scrollLeft === t.scrollLeft && this.height === t.height && this.scrollHeight === t.scrollHeight && this.scrollTop === t.scrollTop;
        }
        withScrollDimensions(t, n) {
          return new $4a(this._forceIntegerValues, typeof t.width < "u" ? t.width : this.width, typeof t.scrollWidth < "u" ? t.scrollWidth : this.scrollWidth, n ? this.rawScrollLeft : this.scrollLeft, typeof t.height < "u" ? t.height : this.height, typeof t.scrollHeight < "u" ? t.scrollHeight : this.scrollHeight, n ? this.rawScrollTop : this.scrollTop);
        }
        withScrollPosition(t) {
          return new $4a(this._forceIntegerValues, this.width, this.scrollWidth, typeof t.scrollLeft < "u" ? t.scrollLeft : this.rawScrollLeft, this.height, this.scrollHeight, typeof t.scrollTop < "u" ? t.scrollTop : this.rawScrollTop);
        }
        createScrollEvent(t, n) {
          const i = this.width !== t.width,
            r = this.scrollWidth !== t.scrollWidth,
            s = this.scrollLeft !== t.scrollLeft,
            o = this.height !== t.height,
            a = this.scrollHeight !== t.scrollHeight,
            c = this.scrollTop !== t.scrollTop;
          return {
            inSmoothScrolling: n,
            oldWidth: t.width,
            oldScrollWidth: t.scrollWidth,
            oldScrollLeft: t.scrollLeft,
            width: this.width,
            scrollWidth: this.scrollWidth,
            scrollLeft: this.scrollLeft,
            oldHeight: t.height,
            oldScrollHeight: t.scrollHeight,
            oldScrollTop: t.scrollTop,
            height: this.height,
            scrollHeight: this.scrollHeight,
            scrollTop: this.scrollTop,
            widthChanged: i,
            scrollWidthChanged: r,
            scrollLeftChanged: s,
            heightChanged: o,
            scrollHeightChanged: a,
            scrollTopChanged: c
          };
        }
      }, cve = class extends Ee {
        constructor(e) {
          super(), this._options = e, this._scrollableBrand = void 0, this._onScroll = this._register(new be()), this.onScroll = this._onScroll.event, this._smoothScrollDuration = this._options.smoothScrollDuration, this._scheduleAtNextAnimationFrame = this._options.scheduleAtNextAnimationFrame, this._state = new Zjc(this._options.forceIntegerValues, 0, 0, 0, 0, 0, 0), this._smoothScrolling = null;
        }
        dispose() {
          this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), super.dispose();
        }
        setSmoothScrollDuration(e) {
          this._smoothScrollDuration = e;
        }
        validateScrollPosition(e) {
          return this._state.withScrollPosition(e);
        }
        getScrollDimensions() {
          return this._state;
        }
        setScrollDimensions(e, t) {
          const n = this._state.withScrollDimensions(e, t);
          this._setState(n, !!this._smoothScrolling), this._smoothScrolling?.acceptScrollDimensions(this._state);
        }
        getFutureScrollPosition() {
          return this._smoothScrolling ? this._smoothScrolling.to : this._state;
        }
        getCurrentScrollPosition() {
          return this._state;
        }
        setScrollPositionNow(e) {
          const t = this._state.withScrollPosition(e);
          this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), this._setState(t, !1);
        }
        setScrollPositionSmooth(e, t) {
          if (this._smoothScrollDuration === 0) return this.setScrollPositionNow(e);
          if (this._smoothScrolling) {
            e = {
              scrollLeft: typeof e.scrollLeft > "u" ? this._smoothScrolling.to.scrollLeft : e.scrollLeft,
              scrollTop: typeof e.scrollTop > "u" ? this._smoothScrolling.to.scrollTop : e.scrollTop
            };
            const n = this._state.withScrollPosition(e);
            if (this._smoothScrolling.to.scrollLeft === n.scrollLeft && this._smoothScrolling.to.scrollTop === n.scrollTop) return;
            let i;
            t ? i = new Wos(this._smoothScrolling.from, n, this._smoothScrolling.startTime, this._smoothScrolling.duration) : i = this._smoothScrolling.combine(this._state, n, this._smoothScrollDuration), this._smoothScrolling.dispose(), this._smoothScrolling = i;
          } else {
            const n = this._state.withScrollPosition(e);
            this._smoothScrolling = Wos.start(this._state, n, this._smoothScrollDuration);
          }
          this._smoothScrolling.animationFrameDisposable.value = this._scheduleAtNextAnimationFrame(() => {
            this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable.clear(), this._performSmoothScrolling());
          });
        }
        hasPendingScrollAnimation() {
          return !!this._smoothScrolling;
        }
        _performSmoothScrolling() {
          if (!this._smoothScrolling) return;
          const e = this._smoothScrolling.tick(),
            t = this._state.withScrollPosition(e);
          if (this._setState(t, !0), !!this._smoothScrolling) {
            if (e.isDone) {
              this._smoothScrolling.dispose(), this._smoothScrolling = null;
              return;
            }
            this._smoothScrolling.animationFrameDisposable.value = this._scheduleAtNextAnimationFrame(() => {
              this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable.clear(), this._performSmoothScrolling());
            });
          }
        }
        _setState(e, t) {
          const n = this._state;
          n.equals(e) || (this._options.stickyScrollHorizontal && ((this._options.stickyScrollHorizontal === "right" || typeof this._options.stickyScrollHorizontal == "function" && this._options.stickyScrollHorizontal() === "right") && e.scrollLeft + e.width >= e.scrollWidth && (e = e.withScrollPosition({
            scrollLeft: 1 / 0
          })), (this._options.stickyScrollHorizontal === "left" || typeof this._options.stickyScrollHorizontal == "function" && this._options.stickyScrollHorizontal() === "left") && e.scrollLeft <= 0 && (e = e.withScrollPosition({
            scrollLeft: -1 / 0
          }))), this._options.stickyScrollVertical && ((this._options.stickyScrollVertical === "down" || typeof this._options.stickyScrollVertical == "function" && this._options.stickyScrollVertical() === "down") && e.scrollTop + e.height >= e.scrollHeight && (e = e.withScrollPosition({
            scrollTop: 1 / 0
          })), (this._options.stickyScrollVertical === "up" || typeof this._options.stickyScrollVertical == "function" && this._options.stickyScrollVertical() === "up") && e.scrollTop <= 0 && (e = e.withScrollPosition({
            scrollTop: -1 / 0
          }))), this._state = e, this._onScroll.fire(this._state.createScrollEvent(n, t)));
        }
        getScrollHeight() {
          return this._state.scrollHeight;
        }
      }, Hos = class {
        constructor(e, t, n) {
          this.scrollLeft = e, this.scrollTop = t, this.isDone = n;
        }
      }, Wos = class H4a extends Ee {
        constructor(t, n, i, r) {
          super(), this.animationFrameDisposable = this._register(new on()), this.from = t, this.to = n, this.duration = r, this.startTime = i, this._initAnimations();
        }
        _initAnimations() {
          this.scrollLeft = this._initAnimation(this.from.scrollLeft, this.to.scrollLeft, this.to.width), this.scrollTop = this._initAnimation(this.from.scrollTop, this.to.scrollTop, this.to.height);
        }
        _initAnimation(t, n, i) {
          if (Math.abs(t - n) > 2.5 * i) {
            let s, o;
            return t < n ? (s = t + .75 * i, o = n - .75 * i) : (s = t - .75 * i, o = n + .75 * i), zHg($os(t, s), $os(o, n), .33);
          }
          return $os(t, n);
        }
        acceptScrollDimensions(t) {
          this.to = t.withScrollPosition(this.to), this._initAnimations();
        }
        tick() {
          return this._tick(Date.now());
        }
        _tick(t) {
          const n = (t - this.startTime) / this.duration;
          if (n < 1) {
            const i = this.scrollLeft(n),
              r = this.scrollTop(n);
            return new Hos(i, r, !1);
          }
          return new Hos(this.to.scrollLeft, this.to.scrollTop, !0);
        }
        combine(t, n, i) {
          return H4a.start(t, n, i);
        }
        static start(t, n, i) {
          i = i + 10;
          const r = Date.now() - 10;
          return new H4a(t, n, r, i);
        }
      };
    }
  }),
  RU,
  gwi = W({
    "textModelDefaults.js"() {
      "use strict";

      I(), RU = {
        tabSize: 4,
        indentSize: 4,
        insertSpaces: !0,
        detectIndentation: !0,
        trimAutoWhitespace: !0,
        largeFileOptimizations: !0,
        bracketPairColorizationOptions: {
          enabled: !0,
          independentColorPoolPerBracketType: !1
        }
      };
    }
  });
function fwi(e, t) {
  if (typeof e != "object" || typeof t != "object" || !e || !t) return new tyn(t, e !== t);
  if (Array.isArray(e) || Array.isArray(t)) {
    const i = Array.isArray(e) && Array.isArray(t) && nh(e, t);
    return new tyn(t, !i);
  }
  let n = !1;
  for (const i in t) if (t.hasOwnProperty(i)) {
    const r = fwi(e[i], t[i]);
    r.didChange && (e[i] = r.newValue, n = !0);
  }
  return new tyn(e, n);
}
function Ld(e, t) {
  return typeof e > "u" ? t : e === "false" ? !1 : !!e;
}
function uft(e, t, n, i) {
  if (typeof e > "u") return t;
  let r = parseInt(e, 10);
  return isNaN(r) ? t : (r = Math.max(n, r), r = Math.min(i, r), r | 0);
}
function XHg(e, t, n, i) {
  if (typeof e > "u") return t;
  const r = bue.float(e, t);
  return bue.clamp(r, n, i);
}
function TI(e, t, n, i) {
  return typeof e != "string" ? t : i && e in i ? i[e] : n.indexOf(e) === -1 ? t : e;
}
function ZHg(e) {
  switch (e) {
    case "none":
      return 0;
    case "keep":
      return 1;
    case "brackets":
      return 2;
    case "advanced":
      return 3;
    case "full":
      return 4;
  }
}
function Qjc(e) {
  switch (e) {
    case "blink":
      return 1;
    case "smooth":
      return 2;
    case "phase":
      return 3;
    case "expand":
      return 4;
    case "solid":
      return 5;
    case "hidden":
      return 0;
  }
}
function QHg(e) {
  switch (e) {
    case 1:
      return "line";
    case 2:
      return "block";
    case 3:
      return "underline";
    case 4:
      return "line-thin";
    case 5:
      return "block-outline";
    case 6:
      return "underline-thin";
  }
}
function Gos(e) {
  switch (e) {
    case "line":
      return 1;
    case "block":
      return 2;
    case "underline":
      return 3;
    case "line-thin":
      return 4;
    case "block-outline":
      return 5;
    case "underline-thin":
      return 6;
  }
}
function JHg(e) {
  return e === "ctrlCmd" ? Di ? "metaKey" : "ctrlKey" : "altKey";
}
function vwi(e) {
  const t = e.get(103);
  return t === "editable" ? e.get(96) : t !== "on";
}
function Jjc(e, t) {
  if (typeof e != "string") return t;
  switch (e) {
    case "hidden":
      return u1.Hidden;
    case "visible":
      return u1.Visible;
    default:
      return u1.Auto;
  }
}
function _Bt(e, t, n) {
  const i = n.indexOf(e);
  return i === -1 ? t : n[i];
}
function Aa(e) {
  return MYe[e.id] = e, e;
}