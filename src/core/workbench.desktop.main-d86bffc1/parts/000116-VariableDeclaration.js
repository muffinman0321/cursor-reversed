var dw = W({
    "decorators.js"() {
      "use strict";

      I(), cjg();
    }
  }),
  sv,
  s5t,
  ZT,
  xI = W({
    "touch.js"() {
      "use strict";

      I(), Jt(), ro(), dw(), Ct(), we(), l2(), (e => {
        e.Tap = "-monaco-gesturetap", e.Change = "-monaco-gesturechange", e.Start = "-monaco-gesturestart", e.End = "-monaco-gesturesend", e.Contextmenu = "-monaco-gesturecontextmenu";
      })(sv || (sv = {})), s5t = class tJ extends Ee {
        constructor() {
          super(), this.dispatched = !1, this.targets = new hA(), this.ignoreTargets = new hA(), this.handle = this._register(new on()), this.activeTouches = {}, this._lastSetTapCountTime = 0, this._register(It.runAndSubscribe(TU, ({
            window: t,
            disposables: n
          }) => {
            n.add(Yt(t.document, "touchstart", i => this.onTouchStart(i), {
              passive: !1
            })), n.add(Yt(t.document, "touchend", i => this.onTouchEnd(t, i))), n.add(Yt(t.document, "touchmove", i => this.onTouchMove(i), {
              passive: !1
            }));
          }, {
            window: rn,
            disposables: this._store
          }));
        }
        static addTarget(t) {
          if (!tJ.isTouchDevice()) return Ee.None;
          tJ.INSTANCE || (tJ.INSTANCE = $O(new tJ()));
          const n = tJ.INSTANCE.targets.push(t);
          return en(n);
        }
        static ignoreTarget(t) {
          if (!tJ.isTouchDevice()) return Ee.None;
          tJ.INSTANCE || (tJ.INSTANCE = $O(new tJ()));
          const n = tJ.INSTANCE.ignoreTargets.push(t);
          return en(n);
        }
        static isTouchDevice() {
          return "ontouchstart" in rn || navigator.maxTouchPoints > 0;
        }
        dispose() {
          this.handle.clear(), super.dispose();
        }
        onTouchStart(t) {
          const n = Date.now();
          this.handle.clear();
          for (let i = 0, r = t.targetTouches.length; i < r; i++) {
            const s = t.targetTouches.item(i);
            this.activeTouches[s.identifier] = {
              id: s.identifier,
              initialTarget: s.target,
              initialTimeStamp: n,
              initialPageX: s.pageX,
              initialPageY: s.pageY,
              rollingTimestamps: [n],
              rollingPageX: [s.pageX],
              rollingPageY: [s.pageY]
            };
            const o = this.newGestureEvent(sv.Start, s.target);
            o.pageX = s.pageX, o.pageY = s.pageY, this.dispatchEvent(o);
          }
          this.dispatched && (t.preventDefault(), t.stopPropagation(), this.dispatched = !1);
        }
        onTouchEnd(t, n) {
          const i = Date.now(),
            r = Object.keys(this.activeTouches).length;
          for (let s = 0, o = n.changedTouches.length; s < o; s++) {
            const a = n.changedTouches.item(s);
            if (!this.activeTouches.hasOwnProperty(String(a.identifier))) {
              console.warn("move of an UNKNOWN touch", a);
              continue;
            }
            const c = this.activeTouches[a.identifier],
              l = Date.now() - c.initialTimeStamp;
            if (l < tJ.HOLD_DELAY && Math.abs(c.initialPageX - c.rollingPageX.at(-1)) < 30 && Math.abs(c.initialPageY - c.rollingPageY.at(-1)) < 30) {
              const u = this.newGestureEvent(sv.Tap, c.initialTarget);
              u.pageX = c.rollingPageX.at(-1), u.pageY = c.rollingPageY.at(-1), this.dispatchEvent(u);
            } else if (l >= tJ.HOLD_DELAY && Math.abs(c.initialPageX - c.rollingPageX.at(-1)) < 30 && Math.abs(c.initialPageY - c.rollingPageY.at(-1)) < 30) {
              const u = this.newGestureEvent(sv.Contextmenu, c.initialTarget);
              u.pageX = c.rollingPageX.at(-1), u.pageY = c.rollingPageY.at(-1), this.dispatchEvent(u);
            } else if (r === 1) {
              const u = c.rollingPageX.at(-1),
                h = c.rollingPageY.at(-1),
                p = c.rollingTimestamps.at(-1) - c.rollingTimestamps[0],
                g = u - c.rollingPageX[0],
                f = h - c.rollingPageY[0],
                v = [...this.targets].filter(b => c.initialTarget instanceof Node && b.contains(c.initialTarget));
              this.inertia(t, v, i, Math.abs(g) / p, g > 0 ? 1 : -1, u, Math.abs(f) / p, f > 0 ? 1 : -1, h);
            }
            this.dispatchEvent(this.newGestureEvent(sv.End, c.initialTarget)), delete this.activeTouches[a.identifier];
          }
          this.dispatched && (n.preventDefault(), n.stopPropagation(), this.dispatched = !1);
        }
        newGestureEvent(t, n) {
          const i = document.createEvent("CustomEvent");
          return i.initEvent(t, !1, !0), i.initialTarget = n, i.tapCount = 0, i;
        }
        dispatchEvent(t) {
          if (t.type === sv.Tap) {
            const n = new Date().getTime();
            let i = 0;
            n - this._lastSetTapCountTime > tJ.CLEAR_TAP_COUNT_TIME ? i = 1 : i = 2, this._lastSetTapCountTime = n, t.tapCount = i;
          } else (t.type === sv.Change || t.type === sv.Contextmenu) && (this._lastSetTapCountTime = 0);
          if (t.initialTarget instanceof Node) {
            for (const i of this.ignoreTargets) if (i.contains(t.initialTarget)) return;
            const n = [];
            for (const i of this.targets) if (i.contains(t.initialTarget)) {
              let r = 0,
                s = t.initialTarget;
              for (; s && s !== i;) r++, s = s.parentElement;
              n.push([r, i]);
            }
            n.sort((i, r) => i[0] - r[0]);
            for (const [i, r] of n) r.dispatchEvent(t), this.dispatched = !0;
          }
        }
        inertia(t, n, i, r, s, o, a, c, l) {
          this.handle.value = E_(t, () => {
            const u = Date.now(),
              h = u - i;
            let p = 0,
              g = 0,
              f = !0;
            r += tJ.SCROLL_FRICTION * h, a += tJ.SCROLL_FRICTION * h, r > 0 && (f = !1, p = s * r * h), a > 0 && (f = !1, g = c * a * h);
            const v = this.newGestureEvent(sv.Change);
            v.translationX = p, v.translationY = g, n.forEach(b => b.dispatchEvent(v)), f || this.inertia(t, n, u, r, s, o + p, a, c, l + g);
          });
        }
        onTouchMove(t) {
          const n = Date.now();
          for (let i = 0, r = t.changedTouches.length; i < r; i++) {
            const s = t.changedTouches.item(i);
            if (!this.activeTouches.hasOwnProperty(String(s.identifier))) {
              console.warn("end of an UNKNOWN touch", s);
              continue;
            }
            const o = this.activeTouches[s.identifier],
              a = this.newGestureEvent(sv.Change, o.initialTarget);
            a.translationX = s.pageX - o.rollingPageX.at(-1), a.translationY = s.pageY - o.rollingPageY.at(-1), a.pageX = s.pageX, a.pageY = s.pageY, this.dispatchEvent(a), o.rollingPageX.length > 3 && (o.rollingPageX.shift(), o.rollingPageY.shift(), o.rollingTimestamps.shift()), o.rollingPageX.push(s.pageX), o.rollingPageY.push(s.pageY), o.rollingTimestamps.push(n);
          }
          this.dispatched && (t.preventDefault(), t.stopPropagation(), this.dispatched = !1);
        }
      }, s5t.SCROLL_FRICTION = -.005, s5t.HOLD_DELAY = 700, s5t.CLEAR_TAP_COUNT_TIME = 400, re([Po], s5t, "isTouchDevice", null), ZT = s5t;
    }
  }),
  mR,
  QO = W({
    "widget.js"() {
      "use strict";

      I(), Jt(), jg(), ow(), xI(), we(), mR = class extends Ee {
        onclick(e, t) {
          this._register(Yt(e, On.CLICK, n => t(new sb(Ii(e), n))));
        }
        onmousedown(e, t) {
          this._register(Yt(e, On.MOUSE_DOWN, n => t(new sb(Ii(e), n))));
        }
        onmouseover(e, t) {
          this._register(Yt(e, On.MOUSE_OVER, n => t(new sb(Ii(e), n))));
        }
        onmouseleave(e, t) {
          this._register(Yt(e, On.MOUSE_LEAVE, n => t(new sb(Ii(e), n))));
        }
        onkeydown(e, t) {
          this._register(Yt(e, On.KEY_DOWN, n => t(new Cu(n))));
        }
        onkeyup(e, t) {
          this._register(Yt(e, On.KEY_UP, n => t(new Cu(n))));
        }
        oninput(e, t) {
          this._register(Yt(e, On.INPUT, t));
        }
        onblur(e, t) {
          this._register(Yt(e, On.BLUR, t));
        }
        onfocus(e, t) {
          this._register(Yt(e, On.FOCUS, t));
        }
        onchange(e, t) {
          this._register(Yt(e, On.CHANGE, t));
        }
        ignoreGesture(e) {
          return ZT.ignoreTarget(e);
        }
      };
    }
  }),
  Uft,
  SXc,
  fls = W({
    "scrollbarArrow.js"() {
      "use strict";

      I(), n5t(), QO(), gn(), Ar(), Jt(), Uft = 11, SXc = class extends mR {
        constructor(e) {
          super(), this._onActivate = e.onActivate, this.bgDomNode = document.createElement("div"), this.bgDomNode.className = "arrow-background", this.bgDomNode.style.position = "absolute", this.bgDomNode.style.width = e.bgWidth + "px", this.bgDomNode.style.height = e.bgHeight + "px", typeof e.top < "u" && (this.bgDomNode.style.top = "0px"), typeof e.left < "u" && (this.bgDomNode.style.left = "0px"), typeof e.bottom < "u" && (this.bgDomNode.style.bottom = "0px"), typeof e.right < "u" && (this.bgDomNode.style.right = "0px"), this.domNode = document.createElement("div"), this.domNode.className = e.className, this.domNode.classList.add(...Ft.asClassNameArray(e.icon)), this.domNode.style.position = "absolute", this.domNode.style.width = Uft + "px", this.domNode.style.height = Uft + "px", typeof e.top < "u" && (this.domNode.style.top = e.top + "px"), typeof e.left < "u" && (this.domNode.style.left = e.left + "px"), typeof e.bottom < "u" && (this.domNode.style.bottom = e.bottom + "px"), typeof e.right < "u" && (this.domNode.style.right = e.right + "px"), this._pointerMoveMonitor = this._register(new Dft()), this._register(Xp(this.bgDomNode, On.POINTER_DOWN, t => this._arrowPointerDown(t))), this._register(Xp(this.domNode, On.POINTER_DOWN, t => this._arrowPointerDown(t))), this._pointerdownRepeatTimer = this._register(new S3t()), this._pointerdownScheduleRepeatTimer = this._register(new IE());
        }
        _arrowPointerDown(e) {
          if (!e.target || !(e.target instanceof Element)) return;
          const t = () => {
            this._pointerdownRepeatTimer.cancelAndSet(() => this._onActivate(), 1e3 / 24, Ii(e));
          };
          this._onActivate(), this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancelAndSet(t, 200), this._pointerMoveMonitor.startMonitoring(e.target, e.pointerId, e.buttons, n => {}, () => {
            this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancel();
          }), e.preventDefault();
        }
      };
    }
  }),
  kXc,
  ljg = W({
    "scrollbarVisibilityController.js"() {
      "use strict";

      I(), gn(), we(), kXc = class extends Ee {
        constructor(e, t, n) {
          super(), this._visibility = e, this._visibleClassName = t, this._invisibleClassName = n, this._domNode = null, this._isVisible = !1, this._isNeeded = !1, this._rawShouldBeVisible = !1, this._shouldBeVisible = !1, this._revealTimer = this._register(new IE());
        }
        setVisibility(e) {
          this._visibility !== e && (this._visibility = e, this._updateShouldBeVisible());
        }
        setShouldBeVisible(e) {
          this._rawShouldBeVisible = e, this._updateShouldBeVisible();
        }
        _applyVisibilitySetting() {
          return this._visibility === 2 ? !1 : this._visibility === 3 ? !0 : this._rawShouldBeVisible;
        }
        _updateShouldBeVisible() {
          const e = this._applyVisibilitySetting();
          this._shouldBeVisible !== e && (this._shouldBeVisible = e, this.ensureVisibility());
        }
        setIsNeeded(e) {
          this._isNeeded !== e && (this._isNeeded = e, this.ensureVisibility());
        }
        setDomNode(e) {
          this._domNode = e, this._domNode.setClassName(this._invisibleClassName), this.setShouldBeVisible(!1);
        }
        ensureVisibility() {
          if (!this._isNeeded) {
            this._hide(!1);
            return;
          }
          this._shouldBeVisible ? this._reveal() : this._hide(!0);
        }
        _reveal() {
          this._isVisible || (this._isVisible = !0, this._revealTimer.setIfNotSet(() => {
            this._domNode?.setClassName(this._visibleClassName);
          }, 0));
        }
        _hide(e) {
          this._revealTimer.cancel(), this._isVisible && (this._isVisible = !1, this._domNode?.setClassName(this._invisibleClassName + (e ? " fade" : "")));
        }
      };
    }
  }),
  wXc,
  vls,
  CXc = W({
    "abstractScrollbar.js"() {
      "use strict";

      I(), Jt(), II(), n5t(), fls(), ljg(), QO(), qn(), wXc = 140, vls = class extends mR {
        constructor(e) {
          super(), this._lazyRender = e.lazyRender, this._host = e.host, this._scrollable = e.scrollable, this._scrollByPage = e.scrollByPage, this._scrollbarState = e.scrollbarState, this._visibilityController = this._register(new kXc(e.visibility, "visible scrollbar " + e.extraScrollbarClassName, "invisible scrollbar " + e.extraScrollbarClassName)), this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._pointerMoveMonitor = this._register(new Dft()), this._shouldRender = !0, this.domNode = x_(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this._visibilityController.setDomNode(this.domNode), this.domNode.setPosition("absolute"), this._register(Yt(this.domNode.domNode, On.POINTER_DOWN, t => this._domNodePointerDown(t)));
        }
        _createArrow(e) {
          const t = this._register(new SXc(e));
          this.domNode.domNode.appendChild(t.bgDomNode), this.domNode.domNode.appendChild(t.domNode);
        }
        _createSlider(e, t, n, i) {
          this.slider = x_(document.createElement("div")), this.slider.setClassName("slider"), this.slider.setPosition("absolute"), this.slider.setTop(e), this.slider.setLeft(t), typeof n == "number" && this.slider.setWidth(n), typeof i == "number" && this.slider.setHeight(i), this.slider.setLayerHinting(!0), this.slider.setContain("strict"), this.domNode.domNode.appendChild(this.slider.domNode), this._register(Yt(this.slider.domNode, On.POINTER_DOWN, r => {
            r.button === 0 && (r.preventDefault(), this._sliderPointerDown(r));
          })), this.onclick(this.slider.domNode, r => {
            r.leftButton && r.stopPropagation();
          });
        }
        _onElementSize(e) {
          return this._scrollbarState.setVisibleSize(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
        }
        _onElementScrollSize(e) {
          return this._scrollbarState.setScrollSize(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
        }
        _onElementScrollPosition(e) {
          return this._scrollbarState.setScrollPosition(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
        }
        beginReveal() {
          this._visibilityController.setShouldBeVisible(!0);
        }
        beginHide() {
          this._visibilityController.setShouldBeVisible(!1);
        }
        render() {
          this._shouldRender && (this._shouldRender = !1, this._renderDomNode(this._scrollbarState.getRectangleLargeSize(), this._scrollbarState.getRectangleSmallSize()), this._updateSlider(this._scrollbarState.getSliderSize(), this._scrollbarState.getArrowSize() + this._scrollbarState.getSliderPosition()));
        }
        _domNodePointerDown(e) {
          e.target === this.domNode.domNode && this._onPointerDown(e);
        }
        delegatePointerDown(e) {
          const t = this.domNode.domNode.getClientRects()[0].top,
            n = t + this._scrollbarState.getSliderPosition(),
            i = t + this._scrollbarState.getSliderPosition() + this._scrollbarState.getSliderSize(),
            r = this._sliderPointerPosition(e);
          n <= r && r <= i ? e.button === 0 && (e.preventDefault(), this._sliderPointerDown(e)) : this._onPointerDown(e);
        }
        _onPointerDown(e) {
          let t, n;
          if (e.target === this.domNode.domNode && typeof e.offsetX == "number" && typeof e.offsetY == "number") t = e.offsetX, n = e.offsetY;else {
            const r = Nk(this.domNode.domNode);
            t = e.pageX - r.left, n = e.pageY - r.top;
          }
          const i = this._pointerDownRelativePosition(t, n);
          this._setDesiredScrollPositionNow(this._scrollByPage ? this._scrollbarState.getDesiredScrollPositionFromOffsetPaged(i) : this._scrollbarState.getDesiredScrollPositionFromOffset(i)), e.button === 0 && (e.preventDefault(), this._sliderPointerDown(e));
        }
        _sliderPointerDown(e) {
          if (!e.target || !(e.target instanceof Element)) return;
          const t = this._sliderPointerPosition(e),
            n = this._sliderOrthogonalPointerPosition(e),
            i = this._scrollbarState.clone();
          this.slider.toggleClassName("active", !0), this._pointerMoveMonitor.startMonitoring(e.target, e.pointerId, e.buttons, r => {
            const s = this._sliderOrthogonalPointerPosition(r),
              o = Math.abs(s - n);
            if (Ho && o > wXc) {
              this._setDesiredScrollPositionNow(i.getScrollPosition());
              return;
            }
            const c = this._sliderPointerPosition(r) - t;
            this._setDesiredScrollPositionNow(i.getDesiredScrollPositionFromDelta(c));
          }, () => {
            this.slider.toggleClassName("active", !1), this._host.onDragEnd();
          }), this._host.onDragStart();
        }
        _setDesiredScrollPositionNow(e) {
          const t = {};
          this.writeScrollPosition(t, e), this._scrollable.setScrollPositionNow(t), this._lazyRender && this.render();
        }
        updateScrollbarSize(e) {
          this._updateScrollbarSize(e), this._scrollbarState.setScrollbarSize(e), this._shouldRender = !0, this._lazyRender || this.render();
        }
        isNeeded() {
          return this._scrollbarState.isNeeded();
        }
      };
    }
  }),
  TXc,
  FCi,
  _ls = W({
    "scrollbarState.js"() {
      "use strict";

      I(), TXc = 20, FCi = class J4a {
        constructor(t, n, i, r, s, o) {
          this._scrollbarSize = Math.round(n), this._oppositeScrollbarSize = Math.round(i), this._arrowSize = Math.round(t), this._visibleSize = r, this._scrollSize = s, this._scrollPosition = o, this._computedAvailableSize = 0, this._computedIsNeeded = !1, this._computedSliderSize = 0, this._computedSliderRatio = 0, this._computedSliderPosition = 0, this._refreshComputedValues();
        }
        clone() {
          return new J4a(this._arrowSize, this._scrollbarSize, this._oppositeScrollbarSize, this._visibleSize, this._scrollSize, this._scrollPosition);
        }
        setVisibleSize(t) {
          const n = Math.round(t);
          return this._visibleSize !== n ? (this._visibleSize = n, this._refreshComputedValues(), !0) : !1;
        }
        setScrollSize(t) {
          const n = Math.round(t);
          return this._scrollSize !== n ? (this._scrollSize = n, this._refreshComputedValues(), !0) : !1;
        }
        setScrollPosition(t) {
          const n = Math.round(t);
          return this._scrollPosition !== n ? (this._scrollPosition = n, this._refreshComputedValues(), !0) : !1;
        }
        setScrollbarSize(t) {
          this._scrollbarSize = Math.round(t);
        }
        setOppositeScrollbarSize(t) {
          this._oppositeScrollbarSize = Math.round(t);
        }
        static _computeValues(t, n, i, r, s) {
          const o = Math.max(0, i - t),
            a = Math.max(0, o - 2 * n),
            c = r > 0 && r > i;
          if (!c) return {
            computedAvailableSize: Math.round(o),
            computedIsNeeded: c,
            computedSliderSize: Math.round(a),
            computedSliderRatio: 0,
            computedSliderPosition: 0
          };
          const l = Math.round(Math.max(TXc, Math.floor(i * a / r))),
            u = (a - l) / (r - i),
            h = s * u;
          return {
            computedAvailableSize: Math.round(o),
            computedIsNeeded: c,
            computedSliderSize: Math.round(l),
            computedSliderRatio: u,
            computedSliderPosition: Math.round(h)
          };
        }
        _refreshComputedValues() {
          const t = J4a._computeValues(this._oppositeScrollbarSize, this._arrowSize, this._visibleSize, this._scrollSize, this._scrollPosition);
          this._computedAvailableSize = t.computedAvailableSize, this._computedIsNeeded = t.computedIsNeeded, this._computedSliderSize = t.computedSliderSize, this._computedSliderRatio = t.computedSliderRatio, this._computedSliderPosition = t.computedSliderPosition;
        }
        getArrowSize() {
          return this._arrowSize;
        }
        getScrollPosition() {
          return this._scrollPosition;
        }
        getRectangleLargeSize() {
          return this._computedAvailableSize;
        }
        getRectangleSmallSize() {
          return this._scrollbarSize;
        }
        isNeeded() {
          return this._computedIsNeeded;
        }
        getSliderSize() {
          return this._computedSliderSize;
        }
        getSliderPosition() {
          return this._computedSliderPosition;
        }
        getDesiredScrollPositionFromOffset(t) {
          if (!this._computedIsNeeded) return 0;
          const n = t - this._arrowSize - this._computedSliderSize / 2;
          return Math.round(n / this._computedSliderRatio);
        }
        getDesiredScrollPositionFromOffsetPaged(t) {
          if (!this._computedIsNeeded) return 0;
          const n = t - this._arrowSize;
          let i = this._scrollPosition;
          return n < this._computedSliderPosition ? i -= this._visibleSize : i += this._visibleSize, i;
        }
        getDesiredScrollPositionFromDelta(t) {
          if (!this._computedIsNeeded) return 0;
          const n = this._computedSliderPosition + t;
          return Math.round(n / this._computedSliderRatio);
        }
      };
    }
  }),
  EXc,
  ujg = W({
    "horizontalScrollbar.js"() {
      "use strict";

      I(), ow(), CXc(), fls(), _ls(), Si(), EXc = class extends vls {
        constructor(e, t, n) {
          const i = e.getScrollDimensions(),
            r = e.getCurrentScrollPosition();
          if (super({
            lazyRender: t.lazyRender,
            host: n,
            scrollbarState: new FCi(t.horizontalHasArrows ? t.arrowSize : 0, t.horizontal === 2 ? 0 : t.horizontalScrollbarSize, t.vertical === 2 ? 0 : t.verticalScrollbarSize, i.width, i.scrollWidth, r.scrollLeft),
            visibility: t.horizontal,
            extraScrollbarClassName: "horizontal",
            scrollable: e,
            scrollByPage: t.scrollByPage
          }), t.horizontalHasArrows) {
            const s = (t.arrowSize - Uft) / 2,
              o = (t.horizontalScrollbarSize - Uft) / 2;
            this._createArrow({
              className: "scra",
              icon: Oe.scrollbarButtonLeft,
              top: o,
              left: s,
              bottom: void 0,
              right: void 0,
              bgWidth: t.arrowSize,
              bgHeight: t.horizontalScrollbarSize,
              onActivate: () => this._host.onMouseWheel(new o9e(null, 1, 0))
            }), this._createArrow({
              className: "scra",
              icon: Oe.scrollbarButtonRight,
              top: o,
              left: void 0,
              bottom: void 0,
              right: s,
              bgWidth: t.arrowSize,
              bgHeight: t.horizontalScrollbarSize,
              onActivate: () => this._host.onMouseWheel(new o9e(null, -1, 0))
            });
          }
          this._createSlider(Math.floor((t.horizontalScrollbarSize - t.horizontalSliderSize) / 2), 0, void 0, t.horizontalSliderSize);
        }
        _updateSlider(e, t) {
          this.slider.setWidth(e), this.slider.setLeft(t);
        }
        _renderDomNode(e, t) {
          this.domNode.setWidth(e), this.domNode.setHeight(t), this.domNode.setLeft(0), this.domNode.setBottom(0);
        }
        onDidScroll(e) {
          return this._shouldRender = this._onElementScrollSize(e.scrollWidth) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(e.scrollLeft) || this._shouldRender, this._shouldRender = this._onElementSize(e.width) || this._shouldRender, this._shouldRender;
        }
        _pointerDownRelativePosition(e, t) {
          return e;
        }
        _sliderPointerPosition(e) {
          return e.pageX;
        }
        _sliderOrthogonalPointerPosition(e) {
          return e.pageY;
        }
        _updateScrollbarSize(e) {
          this.slider.setHeight(e);
        }
        writeScrollPosition(e, t) {
          e.scrollLeft = t;
        }
        updateOptions(e) {
          this.updateScrollbarSize(e.horizontal === 2 ? 0 : e.horizontalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(e.vertical === 2 ? 0 : e.verticalScrollbarSize), this._visibilityController.setVisibility(e.horizontal), this._scrollByPage = e.scrollByPage;
        }
      };
    }
  }),
  IXc,
  djg = W({
    "verticalScrollbar.js"() {
      "use strict";

      I(), ow(), CXc(), fls(), _ls(), Si(), IXc = class extends vls {
        constructor(e, t, n) {
          const i = e.getScrollDimensions(),
            r = e.getCurrentScrollPosition();
          if (super({
            lazyRender: t.lazyRender,
            host: n,
            scrollbarState: new FCi(t.verticalHasArrows ? t.arrowSize : 0, t.vertical === 2 ? 0 : t.verticalScrollbarSize, 0, i.height, i.scrollHeight, r.scrollTop),
            visibility: t.vertical,
            extraScrollbarClassName: "vertical",
            scrollable: e,
            scrollByPage: t.scrollByPage
          }), t.verticalHasArrows) {
            const s = (t.arrowSize - Uft) / 2,
              o = (t.verticalScrollbarSize - Uft) / 2;
            this._createArrow({
              className: "scra",
              icon: Oe.scrollbarButtonUp,
              top: s,
              left: o,
              bottom: void 0,
              right: void 0,
              bgWidth: t.verticalScrollbarSize,
              bgHeight: t.arrowSize,
              onActivate: () => this._host.onMouseWheel(new o9e(null, 0, 1))
            }), this._createArrow({
              className: "scra",
              icon: Oe.scrollbarButtonDown,
              top: void 0,
              left: o,
              bottom: s,
              right: void 0,
              bgWidth: t.verticalScrollbarSize,
              bgHeight: t.arrowSize,
              onActivate: () => this._host.onMouseWheel(new o9e(null, 0, -1))
            });
          }
          this._createSlider(0, Math.floor((t.verticalScrollbarSize - t.verticalSliderSize) / 2), t.verticalSliderSize, void 0);
        }
        _updateSlider(e, t) {
          this.slider.setHeight(e), this.slider.setTop(t);
        }
        _renderDomNode(e, t) {
          this.domNode.setWidth(t), this.domNode.setHeight(e), this.domNode.setRight(0), this.domNode.setTop(0);
        }
        onDidScroll(e) {
          return this._shouldRender = this._onElementScrollSize(e.scrollHeight) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(e.scrollTop) || this._shouldRender, this._shouldRender = this._onElementSize(e.height) || this._shouldRender, this._shouldRender;
        }
        _pointerDownRelativePosition(e, t) {
          return t;
        }
        _sliderPointerPosition(e) {
          return e.pageY;
        }
        _sliderOrthogonalPointerPosition(e) {
          return e.pageX;
        }
        _updateScrollbarSize(e) {
          this.slider.setWidth(e);
        }
        writeScrollPosition(e, t) {
          e.scrollTop = t;
        }
        updateOptions(e) {
          this.updateScrollbarSize(e.vertical === 2 ? 0 : e.verticalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(0), this._visibilityController.setVisibility(e.vertical), this._scrollByPage = e.scrollByPage;
        }
      };
    }
  }),
  hjg = W({
    "scrollbars.css"() {}
  });
function pjg(e) {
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
  return t.horizontalSliderSize = typeof e.horizontalSliderSize < "u" ? e.horizontalSliderSize : t.horizontalScrollbarSize, t.verticalSliderSize = typeof e.verticalSliderSize < "u" ? e.verticalSliderSize : t.verticalScrollbarSize, Di && (t.className += " mac"), t;
}