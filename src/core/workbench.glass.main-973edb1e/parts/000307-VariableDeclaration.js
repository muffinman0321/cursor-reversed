var uM = L({
    "decorators.js"() {
      "use strict";

      E(), fp1();
    }
  }),
  m1,
  V_n,
  dM,
  lO = L({
    "touch.js"() {
      "use strict";

      E(), qn(), Ns(), uM(), qt(), Ve(), v8(), (t => {
        t.Tap = "-monaco-gesturetap", t.Change = "-monaco-gesturechange", t.Start = "-monaco-gesturestart", t.End = "-monaco-gesturesend", t.Contextmenu = "-monaco-gesturecontextmenu";
      })(m1 || (m1 = {})), V_n = class kue extends at {
        constructor() {
          super(), this.dispatched = !1, this.targets = new WN(), this.ignoreTargets = new WN(), this.handle = this._register(new ei()), this.activeTouches = {}, this._lastSetTapCountTime = 0, this._register(sn.runAndSubscribe(kW, ({
            window: e,
            disposables: n
          }) => {
            n.add(si(e.document, "touchstart", i => this.onTouchStart(i), {
              passive: !1
            })), n.add(si(e.document, "touchend", i => this.onTouchEnd(e, i))), n.add(si(e.document, "touchmove", i => this.onTouchMove(i), {
              passive: !1
            }));
          }, {
            window: Ut,
            disposables: this._store
          }));
        }
        static addTarget(e) {
          if (!kue.isTouchDevice()) return at.None;
          kue.INSTANCE || (kue.INSTANCE = nF(new kue()));
          const n = kue.INSTANCE.targets.push(e);
          return On(n);
        }
        static ignoreTarget(e) {
          if (!kue.isTouchDevice()) return at.None;
          kue.INSTANCE || (kue.INSTANCE = nF(new kue()));
          const n = kue.INSTANCE.ignoreTargets.push(e);
          return On(n);
        }
        static isTouchDevice() {
          return "ontouchstart" in Ut || navigator.maxTouchPoints > 0;
        }
        dispose() {
          this.handle.clear(), super.dispose();
        }
        onTouchStart(e) {
          const n = Date.now();
          this.handle.clear();
          for (let i = 0, r = e.targetTouches.length; i < r; i++) {
            const s = e.targetTouches.item(i);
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
            const o = this.newGestureEvent(m1.Start, s.target);
            o.pageX = s.pageX, o.pageY = s.pageY, this.dispatchEvent(o);
          }
          this.dispatched && (e.preventDefault(), e.stopPropagation(), this.dispatched = !1);
        }
        onTouchEnd(e, n) {
          const i = Date.now(),
            r = Object.keys(this.activeTouches).length;
          for (let s = 0, o = n.changedTouches.length; s < o; s++) {
            const a = n.changedTouches.item(s);
            if (!this.activeTouches.hasOwnProperty(String(a.identifier))) {
              console.warn("move of an UNKNOWN touch", a);
              continue;
            }
            const l = this.activeTouches[a.identifier],
              c = Date.now() - l.initialTimeStamp;
            if (c < kue.HOLD_DELAY && Math.abs(l.initialPageX - l.rollingPageX.at(-1)) < 30 && Math.abs(l.initialPageY - l.rollingPageY.at(-1)) < 30) {
              const u = this.newGestureEvent(m1.Tap, l.initialTarget);
              u.pageX = l.rollingPageX.at(-1), u.pageY = l.rollingPageY.at(-1), this.dispatchEvent(u);
            } else if (c >= kue.HOLD_DELAY && Math.abs(l.initialPageX - l.rollingPageX.at(-1)) < 30 && Math.abs(l.initialPageY - l.rollingPageY.at(-1)) < 30) {
              const u = this.newGestureEvent(m1.Contextmenu, l.initialTarget);
              u.pageX = l.rollingPageX.at(-1), u.pageY = l.rollingPageY.at(-1), this.dispatchEvent(u);
            } else if (r === 1) {
              const u = l.rollingPageX.at(-1),
                d = l.rollingPageY.at(-1),
                h = l.rollingTimestamps.at(-1) - l.rollingTimestamps[0],
                p = u - l.rollingPageX[0],
                f = d - l.rollingPageY[0],
                g = [...this.targets].filter(_ => l.initialTarget instanceof Node && _.contains(l.initialTarget));
              this.inertia(e, g, i, Math.abs(p) / h, p > 0 ? 1 : -1, u, Math.abs(f) / h, f > 0 ? 1 : -1, d);
            }
            this.dispatchEvent(this.newGestureEvent(m1.End, l.initialTarget)), delete this.activeTouches[a.identifier];
          }
          this.dispatched && (n.preventDefault(), n.stopPropagation(), this.dispatched = !1);
        }
        newGestureEvent(e, n) {
          const i = document.createEvent("CustomEvent");
          return i.initEvent(e, !1, !0), i.initialTarget = n, i.tapCount = 0, i;
        }
        dispatchEvent(e) {
          if (e.type === m1.Tap) {
            const n = new Date().getTime();
            let i = 0;
            n - this._lastSetTapCountTime > kue.CLEAR_TAP_COUNT_TIME ? i = 1 : i = 2, this._lastSetTapCountTime = n, e.tapCount = i;
          } else (e.type === m1.Change || e.type === m1.Contextmenu) && (this._lastSetTapCountTime = 0);
          if (e.initialTarget instanceof Node) {
            for (const i of this.ignoreTargets) if (i.contains(e.initialTarget)) return;
            const n = [];
            for (const i of this.targets) if (i.contains(e.initialTarget)) {
              let r = 0,
                s = e.initialTarget;
              for (; s && s !== i;) r++, s = s.parentElement;
              n.push([r, i]);
            }
            n.sort((i, r) => i[0] - r[0]);
            for (const [i, r] of n) r.dispatchEvent(e), this.dispatched = !0;
          }
        }
        inertia(e, n, i, r, s, o, a, l, c) {
          this.handle.value = sT(e, () => {
            const u = Date.now(),
              d = u - i;
            let h = 0,
              p = 0,
              f = !0;
            r += kue.SCROLL_FRICTION * d, a += kue.SCROLL_FRICTION * d, r > 0 && (f = !1, h = s * r * d), a > 0 && (f = !1, p = l * a * d);
            const g = this.newGestureEvent(m1.Change);
            g.translationX = h, g.translationY = p, n.forEach(_ => _.dispatchEvent(g)), f || this.inertia(e, n, u, r, s, o + h, a, l, c + p);
          });
        }
        onTouchMove(e) {
          const n = Date.now();
          for (let i = 0, r = e.changedTouches.length; i < r; i++) {
            const s = e.changedTouches.item(i);
            if (!this.activeTouches.hasOwnProperty(String(s.identifier))) {
              console.warn("end of an UNKNOWN touch", s);
              continue;
            }
            const o = this.activeTouches[s.identifier],
              a = this.newGestureEvent(m1.Change, o.initialTarget);
            a.translationX = s.pageX - o.rollingPageX.at(-1), a.translationY = s.pageY - o.rollingPageY.at(-1), a.pageX = s.pageX, a.pageY = s.pageY, this.dispatchEvent(a), o.rollingPageX.length > 3 && (o.rollingPageX.shift(), o.rollingPageY.shift(), o.rollingTimestamps.shift()), o.rollingPageX.push(s.pageX), o.rollingPageY.push(s.pageY), o.rollingTimestamps.push(n);
          }
          this.dispatched && (e.preventDefault(), e.stopPropagation(), this.dispatched = !1);
        }
      }, V_n.SCROLL_FRICTION = -.005, V_n.HOLD_DELAY = 700, V_n.CLEAR_TAP_COUNT_TIME = 400, Ae([cl], V_n, "isTouchDevice", null), dM = V_n;
    }
  }),
  S4,
  MY = L({
    "widget.js"() {
      "use strict";

      E(), qn(), iT(), l2(), lO(), Ve(), S4 = class extends at {
        onclick(t, e) {
          this._register(si(t, Mr.CLICK, n => e(new rT(Qr(t), n))));
        }
        onmousedown(t, e) {
          this._register(si(t, Mr.MOUSE_DOWN, n => e(new rT(Qr(t), n))));
        }
        onmouseover(t, e) {
          this._register(si(t, Mr.MOUSE_OVER, n => e(new rT(Qr(t), n))));
        }
        onmouseleave(t, e) {
          this._register(si(t, Mr.MOUSE_LEAVE, n => e(new rT(Qr(t), n))));
        }
        onkeydown(t, e) {
          this._register(si(t, Mr.KEY_DOWN, n => e(new tv(n))));
        }
        onkeyup(t, e) {
          this._register(si(t, Mr.KEY_UP, n => e(new tv(n))));
        }
        oninput(t, e) {
          this._register(si(t, Mr.INPUT, e));
        }
        onblur(t, e) {
          this._register(si(t, Mr.BLUR, e));
        }
        onfocus(t, e) {
          this._register(si(t, Mr.FOCUS, e));
        }
        onchange(t, e) {
          this._register(si(t, Mr.CHANGE, e));
        }
        ignoreGesture(t) {
          return dM.ignoreTarget(t);
        }
      };
    }
  }),
  l8t,
  bsh,
  jQo = L({
    "scrollbarArrow.js"() {
      "use strict";

      E(), G_n(), MY(), Xn(), na(), qn(), l8t = 11, bsh = class extends S4 {
        constructor(t) {
          super(), this._onActivate = t.onActivate, this.bgDomNode = document.createElement("div"), this.bgDomNode.className = "arrow-background", this.bgDomNode.style.position = "absolute", this.bgDomNode.style.width = t.bgWidth + "px", this.bgDomNode.style.height = t.bgHeight + "px", typeof t.top < "u" && (this.bgDomNode.style.top = "0px"), typeof t.left < "u" && (this.bgDomNode.style.left = "0px"), typeof t.bottom < "u" && (this.bgDomNode.style.bottom = "0px"), typeof t.right < "u" && (this.bgDomNode.style.right = "0px"), this.domNode = document.createElement("div"), this.domNode.className = t.className, this.domNode.classList.add(...ni.asClassNameArray(t.icon)), this.domNode.style.position = "absolute", this.domNode.style.width = l8t + "px", this.domNode.style.height = l8t + "px", typeof t.top < "u" && (this.domNode.style.top = t.top + "px"), typeof t.left < "u" && (this.domNode.style.left = t.left + "px"), typeof t.bottom < "u" && (this.domNode.style.bottom = t.bottom + "px"), typeof t.right < "u" && (this.domNode.style.right = t.right + "px"), this._pointerMoveMonitor = this._register(new n8t()), this._register(X0(this.bgDomNode, Mr.POINTER_DOWN, e => this._arrowPointerDown(e))), this._register(X0(this.domNode, Mr.POINTER_DOWN, e => this._arrowPointerDown(e))), this._pointerdownRepeatTimer = this._register(new jvn()), this._pointerdownScheduleRepeatTimer = this._register(new ZE());
        }
        _arrowPointerDown(t) {
          if (!t.target || !(t.target instanceof Element)) return;
          const e = () => {
            this._pointerdownRepeatTimer.cancelAndSet(() => this._onActivate(), 1e3 / 24, Qr(t));
          };
          this._onActivate(), this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancelAndSet(e, 200), this._pointerMoveMonitor.startMonitoring(t.target, t.pointerId, t.buttons, n => {}, () => {
            this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancel();
          }), t.preventDefault();
        }
      };
    }
  }),
  ysh,
  gp1 = L({
    "scrollbarVisibilityController.js"() {
      "use strict";

      E(), Xn(), Ve(), ysh = class extends at {
        constructor(t, e, n) {
          super(), this._visibility = t, this._visibleClassName = e, this._invisibleClassName = n, this._domNode = null, this._isVisible = !1, this._isNeeded = !1, this._rawShouldBeVisible = !1, this._shouldBeVisible = !1, this._revealTimer = this._register(new ZE());
        }
        setVisibility(t) {
          this._visibility !== t && (this._visibility = t, this._updateShouldBeVisible());
        }
        setShouldBeVisible(t) {
          this._rawShouldBeVisible = t, this._updateShouldBeVisible();
        }
        _applyVisibilitySetting() {
          return this._visibility === 2 ? !1 : this._visibility === 3 ? !0 : this._rawShouldBeVisible;
        }
        _updateShouldBeVisible() {
          const t = this._applyVisibilitySetting();
          this._shouldBeVisible !== t && (this._shouldBeVisible = t, this.ensureVisibility());
        }
        setIsNeeded(t) {
          this._isNeeded !== t && (this._isNeeded = t, this.ensureVisibility());
        }
        setDomNode(t) {
          this._domNode = t, this._domNode.setClassName(this._invisibleClassName), this.setShouldBeVisible(!1);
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
        _hide(t) {
          this._revealTimer.cancel(), this._isVisible && (this._isVisible = !1, this._domNode?.setClassName(this._invisibleClassName + (t ? " fade" : "")));
        }
      };
    }
  }),
  Ssh,
  $Qo,
  ksh = L({
    "abstractScrollbar.js"() {
      "use strict";

      E(), qn(), uF(), G_n(), jQo(), gp1(), MY(), Ri(), Ssh = 140, $Qo = class extends S4 {
        constructor(t) {
          super(), this._lazyRender = t.lazyRender, this._host = t.host, this._scrollable = t.scrollable, this._scrollByPage = t.scrollByPage, this._scrollbarState = t.scrollbarState, this._visibilityController = this._register(new ysh(t.visibility, "visible scrollbar " + t.extraScrollbarClassName, "invisible scrollbar " + t.extraScrollbarClassName)), this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._pointerMoveMonitor = this._register(new n8t()), this._shouldRender = !0, this.domNode = I0(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this._visibilityController.setDomNode(this.domNode), this.domNode.setPosition("absolute"), this._register(si(this.domNode.domNode, Mr.POINTER_DOWN, e => this._domNodePointerDown(e)));
        }
        _createArrow(t) {
          const e = this._register(new bsh(t));
          this.domNode.domNode.appendChild(e.bgDomNode), this.domNode.domNode.appendChild(e.domNode);
        }
        _createSlider(t, e, n, i) {
          this.slider = I0(document.createElement("div")), this.slider.setClassName("slider"), this.slider.setPosition("absolute"), this.slider.setTop(t), this.slider.setLeft(e), typeof n == "number" && this.slider.setWidth(n), typeof i == "number" && this.slider.setHeight(i), this.slider.setLayerHinting(!0), this.slider.setContain("strict"), this.domNode.domNode.appendChild(this.slider.domNode), this._register(si(this.slider.domNode, Mr.POINTER_DOWN, r => {
            r.button === 0 && (r.preventDefault(), this._sliderPointerDown(r));
          })), this.onclick(this.slider.domNode, r => {
            r.leftButton && r.stopPropagation();
          });
        }
        _onElementSize(t) {
          return this._scrollbarState.setVisibleSize(t) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
        }
        _onElementScrollSize(t) {
          return this._scrollbarState.setScrollSize(t) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
        }
        _onElementScrollPosition(t) {
          return this._scrollbarState.setScrollPosition(t) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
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
        _domNodePointerDown(t) {
          t.target === this.domNode.domNode && this._onPointerDown(t);
        }
        delegatePointerDown(t) {
          const e = this.domNode.domNode.getClientRects()[0].top,
            n = e + this._scrollbarState.getSliderPosition(),
            i = e + this._scrollbarState.getSliderPosition() + this._scrollbarState.getSliderSize(),
            r = this._sliderPointerPosition(t);
          n <= r && r <= i ? t.button === 0 && (t.preventDefault(), this._sliderPointerDown(t)) : this._onPointerDown(t);
        }
        _onPointerDown(t) {
          let e, n;
          if (t.target === this.domNode.domNode && typeof t.offsetX == "number" && typeof t.offsetY == "number") e = t.offsetX, n = t.offsetY;else {
            const r = Ox(this.domNode.domNode);
            e = t.pageX - r.left, n = t.pageY - r.top;
          }
          const i = this._pointerDownRelativePosition(e, n);
          this._setDesiredScrollPositionNow(this._scrollByPage ? this._scrollbarState.getDesiredScrollPositionFromOffsetPaged(i) : this._scrollbarState.getDesiredScrollPositionFromOffset(i)), t.button === 0 && (t.preventDefault(), this._sliderPointerDown(t));
        }
        _sliderPointerDown(t) {
          if (!t.target || !(t.target instanceof Element)) return;
          const e = this._sliderPointerPosition(t),
            n = this._sliderOrthogonalPointerPosition(t),
            i = this._scrollbarState.clone();
          this.slider.toggleClassName("active", !0), this._pointerMoveMonitor.startMonitoring(t.target, t.pointerId, t.buttons, r => {
            const s = this._sliderOrthogonalPointerPosition(r),
              o = Math.abs(s - n);
            if (La && o > Ssh) {
              this._setDesiredScrollPositionNow(i.getScrollPosition());
              return;
            }
            const l = this._sliderPointerPosition(r) - e;
            this._setDesiredScrollPositionNow(i.getDesiredScrollPositionFromDelta(l));
          }, () => {
            this.slider.toggleClassName("active", !1), this._host.onDragEnd();
          }), this._host.onDragStart();
        }
        _setDesiredScrollPositionNow(t) {
          const e = {};
          this.writeScrollPosition(e, t), this._scrollable.setScrollPositionNow(e), this._lazyRender && this.render();
        }
        updateScrollbarSize(t) {
          this._updateScrollbarSize(t), this._scrollbarState.setScrollbarSize(t), this._shouldRender = !0, this._lazyRender || this.render();
        }
        isNeeded() {
          return this._scrollbarState.isNeeded();
        }
      };
    }
  }),
  wsh,
  eRr,
  HQo = L({
    "scrollbarState.js"() {
      "use strict";

      E(), wsh = 20, eRr = class $gu {
        constructor(e, n, i, r, s, o) {
          this._scrollbarSize = Math.round(n), this._oppositeScrollbarSize = Math.round(i), this._arrowSize = Math.round(e), this._visibleSize = r, this._scrollSize = s, this._scrollPosition = o, this._computedAvailableSize = 0, this._computedIsNeeded = !1, this._computedSliderSize = 0, this._computedSliderRatio = 0, this._computedSliderPosition = 0, this._refreshComputedValues();
        }
        clone() {
          return new $gu(this._arrowSize, this._scrollbarSize, this._oppositeScrollbarSize, this._visibleSize, this._scrollSize, this._scrollPosition);
        }
        setVisibleSize(e) {
          const n = Math.round(e);
          return this._visibleSize !== n ? (this._visibleSize = n, this._refreshComputedValues(), !0) : !1;
        }
        setScrollSize(e) {
          const n = Math.round(e);
          return this._scrollSize !== n ? (this._scrollSize = n, this._refreshComputedValues(), !0) : !1;
        }
        setScrollPosition(e) {
          const n = Math.round(e);
          return this._scrollPosition !== n ? (this._scrollPosition = n, this._refreshComputedValues(), !0) : !1;
        }
        setScrollbarSize(e) {
          this._scrollbarSize = Math.round(e);
        }
        setOppositeScrollbarSize(e) {
          this._oppositeScrollbarSize = Math.round(e);
        }
        static _computeValues(e, n, i, r, s) {
          const o = Math.max(0, i - e),
            a = Math.max(0, o - 2 * n),
            l = r > 0 && r > i;
          if (!l) return {
            computedAvailableSize: Math.round(o),
            computedIsNeeded: l,
            computedSliderSize: Math.round(a),
            computedSliderRatio: 0,
            computedSliderPosition: 0
          };
          const c = Math.round(Math.max(wsh, Math.floor(i * a / r))),
            u = (a - c) / (r - i),
            d = s * u;
          return {
            computedAvailableSize: Math.round(o),
            computedIsNeeded: l,
            computedSliderSize: Math.round(c),
            computedSliderRatio: u,
            computedSliderPosition: Math.round(d)
          };
        }
        _refreshComputedValues() {
          const e = $gu._computeValues(this._oppositeScrollbarSize, this._arrowSize, this._visibleSize, this._scrollSize, this._scrollPosition);
          this._computedAvailableSize = e.computedAvailableSize, this._computedIsNeeded = e.computedIsNeeded, this._computedSliderSize = e.computedSliderSize, this._computedSliderRatio = e.computedSliderRatio, this._computedSliderPosition = e.computedSliderPosition;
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
        getDesiredScrollPositionFromOffset(e) {
          if (!this._computedIsNeeded) return 0;
          const n = e - this._arrowSize - this._computedSliderSize / 2;
          return Math.round(n / this._computedSliderRatio);
        }
        getDesiredScrollPositionFromOffsetPaged(e) {
          if (!this._computedIsNeeded) return 0;
          const n = e - this._arrowSize;
          let i = this._scrollPosition;
          return n < this._computedSliderPosition ? i -= this._visibleSize : i += this._visibleSize, i;
        }
        getDesiredScrollPositionFromDelta(e) {
          if (!this._computedIsNeeded) return 0;
          const n = this._computedSliderPosition + e;
          return Math.round(n / this._computedSliderRatio);
        }
      };
    }
  }),
  Csh,
  vp1 = L({
    "horizontalScrollbar.js"() {
      "use strict";

      E(), l2(), ksh(), jQo(), HQo(), vs(), Csh = class extends $Qo {
        constructor(t, e, n) {
          const i = t.getScrollDimensions(),
            r = t.getCurrentScrollPosition();
          if (super({
            lazyRender: e.lazyRender,
            host: n,
            scrollbarState: new eRr(e.horizontalHasArrows ? e.arrowSize : 0, e.horizontal === 2 ? 0 : e.horizontalScrollbarSize, e.vertical === 2 ? 0 : e.verticalScrollbarSize, i.width, i.scrollWidth, r.scrollLeft),
            visibility: e.horizontal,
            extraScrollbarClassName: "horizontal",
            scrollable: t,
            scrollByPage: e.scrollByPage
          }), e.horizontalHasArrows) {
            const s = (e.arrowSize - l8t) / 2,
              o = (e.horizontalScrollbarSize - l8t) / 2;
            this._createArrow({
              className: "scra",
              icon: yt.scrollbarButtonLeft,
              top: o,
              left: s,
              bottom: void 0,
              right: void 0,
              bgWidth: e.arrowSize,
              bgHeight: e.horizontalScrollbarSize,
              onActivate: () => this._host.onMouseWheel(new ent(null, 1, 0))
            }), this._createArrow({
              className: "scra",
              icon: yt.scrollbarButtonRight,
              top: o,
              left: void 0,
              bottom: void 0,
              right: s,
              bgWidth: e.arrowSize,
              bgHeight: e.horizontalScrollbarSize,
              onActivate: () => this._host.onMouseWheel(new ent(null, -1, 0))
            });
          }
          this._createSlider(Math.floor((e.horizontalScrollbarSize - e.horizontalSliderSize) / 2), 0, void 0, e.horizontalSliderSize);
        }
        _updateSlider(t, e) {
          this.slider.setWidth(t), this.slider.setLeft(e);
        }
        _renderDomNode(t, e) {
          this.domNode.setWidth(t), this.domNode.setHeight(e), this.domNode.setLeft(0), this.domNode.setBottom(0);
        }
        onDidScroll(t) {
          return this._shouldRender = this._onElementScrollSize(t.scrollWidth) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(t.scrollLeft) || this._shouldRender, this._shouldRender = this._onElementSize(t.width) || this._shouldRender, this._shouldRender;
        }
        _pointerDownRelativePosition(t, e) {
          return t;
        }
        _sliderPointerPosition(t) {
          return t.pageX;
        }
        _sliderOrthogonalPointerPosition(t) {
          return t.pageY;
        }
        _updateScrollbarSize(t) {
          this.slider.setHeight(t);
        }
        writeScrollPosition(t, e) {
          t.scrollLeft = e;
        }
        updateOptions(t) {
          this.updateScrollbarSize(t.horizontal === 2 ? 0 : t.horizontalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(t.vertical === 2 ? 0 : t.verticalScrollbarSize), this._visibilityController.setVisibility(t.horizontal), this._scrollByPage = t.scrollByPage;
        }
      };
    }
  }),
  Tsh,
  _p1 = L({
    "verticalScrollbar.js"() {
      "use strict";

      E(), l2(), ksh(), jQo(), HQo(), vs(), Tsh = class extends $Qo {
        constructor(t, e, n) {
          const i = t.getScrollDimensions(),
            r = t.getCurrentScrollPosition();
          if (super({
            lazyRender: e.lazyRender,
            host: n,
            scrollbarState: new eRr(e.verticalHasArrows ? e.arrowSize : 0, e.vertical === 2 ? 0 : e.verticalScrollbarSize, 0, i.height, i.scrollHeight, r.scrollTop),
            visibility: e.vertical,
            extraScrollbarClassName: "vertical",
            scrollable: t,
            scrollByPage: e.scrollByPage
          }), e.verticalHasArrows) {
            const s = (e.arrowSize - l8t) / 2,
              o = (e.verticalScrollbarSize - l8t) / 2;
            this._createArrow({
              className: "scra",
              icon: yt.scrollbarButtonUp,
              top: s,
              left: o,
              bottom: void 0,
              right: void 0,
              bgWidth: e.verticalScrollbarSize,
              bgHeight: e.arrowSize,
              onActivate: () => this._host.onMouseWheel(new ent(null, 0, 1))
            }), this._createArrow({
              className: "scra",
              icon: yt.scrollbarButtonDown,
              top: void 0,
              left: o,
              bottom: s,
              right: void 0,
              bgWidth: e.verticalScrollbarSize,
              bgHeight: e.arrowSize,
              onActivate: () => this._host.onMouseWheel(new ent(null, 0, -1))
            });
          }
          this._createSlider(0, Math.floor((e.verticalScrollbarSize - e.verticalSliderSize) / 2), e.verticalSliderSize, void 0);
        }
        _updateSlider(t, e) {
          this.slider.setHeight(t), this.slider.setTop(e);
        }
        _renderDomNode(t, e) {
          this.domNode.setWidth(e), this.domNode.setHeight(t), this.domNode.setRight(0), this.domNode.setTop(0);
        }
        onDidScroll(t) {
          return this._shouldRender = this._onElementScrollSize(t.scrollHeight) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(t.scrollTop) || this._shouldRender, this._shouldRender = this._onElementSize(t.height) || this._shouldRender, this._shouldRender;
        }
        _pointerDownRelativePosition(t, e) {
          return e;
        }
        _sliderPointerPosition(t) {
          return t.pageY;
        }
        _sliderOrthogonalPointerPosition(t) {
          return t.pageX;
        }
        _updateScrollbarSize(t) {
          this.slider.setWidth(t);
        }
        writeScrollPosition(t, e) {
          t.scrollTop = e;
        }
        updateOptions(t) {
          this.updateScrollbarSize(t.vertical === 2 ? 0 : t.verticalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(0), this._visibilityController.setVisibility(t.vertical), this._scrollByPage = t.scrollByPage;
        }
      };
    }
  }),
  bp1 = L({
    "scrollbars.css"() {}
  });
function yp1(t) {
  const e = {
    lazyRender: typeof t.lazyRender < "u" ? t.lazyRender : !1,
    className: typeof t.className < "u" ? t.className : "",
    useShadows: typeof t.useShadows < "u" ? t.useShadows : !0,
    handleMouseWheel: typeof t.handleMouseWheel < "u" ? t.handleMouseWheel : !0,
    ignoreVerticalScrolling: typeof t.ignoreVerticalScrolling < "u" ? t.ignoreVerticalScrolling : !1,
    flipAxes: typeof t.flipAxes < "u" ? t.flipAxes : !1,
    consumeMouseWheelIfScrollbarIsNeeded: typeof t.consumeMouseWheelIfScrollbarIsNeeded < "u" ? t.consumeMouseWheelIfScrollbarIsNeeded : !1,
    alwaysConsumeMouseWheel: typeof t.alwaysConsumeMouseWheel < "u" ? t.alwaysConsumeMouseWheel : !1,
    scrollYToX: typeof t.scrollYToX < "u" ? t.scrollYToX : !1,
    mouseWheelScrollSensitivity: typeof t.mouseWheelScrollSensitivity < "u" ? t.mouseWheelScrollSensitivity : 1,
    fastScrollSensitivity: typeof t.fastScrollSensitivity < "u" ? t.fastScrollSensitivity : 5,
    scrollPredominantAxis: typeof t.scrollPredominantAxis < "u" ? t.scrollPredominantAxis : !0,
    mouseWheelSmoothScroll: typeof t.mouseWheelSmoothScroll < "u" ? t.mouseWheelSmoothScroll : !0,
    arrowSize: typeof t.arrowSize < "u" ? t.arrowSize : 11,
    listenOnDomNode: typeof t.listenOnDomNode < "u" ? t.listenOnDomNode : null,
    horizontal: typeof t.horizontal < "u" ? t.horizontal : 1,
    horizontalScrollbarSize: typeof t.horizontalScrollbarSize < "u" ? t.horizontalScrollbarSize : 10,
    horizontalSliderSize: typeof t.horizontalSliderSize < "u" ? t.horizontalSliderSize : 0,
    horizontalHasArrows: typeof t.horizontalHasArrows < "u" ? t.horizontalHasArrows : !1,
    vertical: typeof t.vertical < "u" ? t.vertical : 1,
    verticalScrollbarSize: typeof t.verticalScrollbarSize < "u" ? t.verticalScrollbarSize : 10,
    verticalHasArrows: typeof t.verticalHasArrows < "u" ? t.verticalHasArrows : !1,
    verticalSliderSize: typeof t.verticalSliderSize < "u" ? t.verticalSliderSize : 0,
    scrollByPage: typeof t.scrollByPage < "u" ? t.scrollByPage : !1
  };
  return e.horizontalSliderSize = typeof t.horizontalSliderSize < "u" ? t.horizontalSliderSize : e.horizontalScrollbarSize, e.verticalSliderSize = typeof t.verticalSliderSize < "u" ? t.verticalSliderSize : e.verticalScrollbarSize, vr && (e.className += " mac"), e;
}