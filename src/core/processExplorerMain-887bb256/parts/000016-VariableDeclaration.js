var Md = class {
    constructor() {
      this._hooks = new q(), this._pointerMoveCallback = null, this._onStopCallback = null;
    }
    dispose() {
      this.stopMonitoring(!1), this._hooks.dispose();
    }
    stopMonitoring(e, t) {
      if (!this.isMonitoring()) return;
      this._hooks.clear(), this._pointerMoveCallback = null;
      const i = this._onStopCallback;
      this._onStopCallback = null, e && i && i(t);
    }
    isMonitoring() {
      return !!this._pointerMoveCallback;
    }
    startMonitoring(e, t, i, s, n) {
      this.isMonitoring() && this.stopMonitoring(!1), this._pointerMoveCallback = s, this._onStopCallback = n;
      let r = e;
      try {
        e.setPointerCapture(t), this._hooks.add(re(() => {
          try {
            e.releasePointerCapture(t);
          } catch {}
        }));
      } catch {
        r = oe(e);
      }
      this._hooks.add(O(r, Y.POINTER_MOVE, o => {
        if (o.buttons !== i) {
          this.stopMonitoring(!0);
          return;
        }
        o.preventDefault(), this._pointerMoveCallback(o);
      })), this._hooks.add(O(r, Y.POINTER_UP, o => this.stopMonitoring(!0)));
    }
  },
  _i = class extends ee {
    onclick(e, t) {
      this._register(O(e, Y.CLICK, i => t(new ri(oe(e), i))));
    }
    onmousedown(e, t) {
      this._register(O(e, Y.MOUSE_DOWN, i => t(new ri(oe(e), i))));
    }
    onmouseover(e, t) {
      this._register(O(e, Y.MOUSE_OVER, i => t(new ri(oe(e), i))));
    }
    onmouseleave(e, t) {
      this._register(O(e, Y.MOUSE_LEAVE, i => t(new ri(oe(e), i))));
    }
    onkeydown(e, t) {
      this._register(O(e, Y.KEY_DOWN, i => t(new Oe(i))));
    }
    onkeyup(e, t) {
      this._register(O(e, Y.KEY_UP, i => t(new Oe(i))));
    }
    oninput(e, t) {
      this._register(O(e, Y.INPUT, t));
    }
    onblur(e, t) {
      this._register(O(e, Y.BLUR, t));
    }
    onfocus(e, t) {
      this._register(O(e, Y.FOCUS, t));
    }
    onchange(e, t) {
      this._register(O(e, Y.CHANGE, t));
    }
    ignoreGesture(e) {
      return qn.ignoreTarget(e);
    }
  },
  is = 11,
  n2 = class extends _i {
    constructor(e) {
      super(), this._onActivate = e.onActivate, this.bgDomNode = document.createElement("div"), this.bgDomNode.className = "arrow-background", this.bgDomNode.style.position = "absolute", this.bgDomNode.style.width = e.bgWidth + "px", this.bgDomNode.style.height = e.bgHeight + "px", typeof e.top < "u" && (this.bgDomNode.style.top = "0px"), typeof e.left < "u" && (this.bgDomNode.style.left = "0px"), typeof e.bottom < "u" && (this.bgDomNode.style.bottom = "0px"), typeof e.right < "u" && (this.bgDomNode.style.right = "0px"), this.domNode = document.createElement("div"), this.domNode.className = e.className, this.domNode.classList.add(...we.asClassNameArray(e.icon)), this.domNode.style.position = "absolute", this.domNode.style.width = is + "px", this.domNode.style.height = is + "px", typeof e.top < "u" && (this.domNode.style.top = e.top + "px"), typeof e.left < "u" && (this.domNode.style.left = e.left + "px"), typeof e.bottom < "u" && (this.domNode.style.bottom = e.bottom + "px"), typeof e.right < "u" && (this.domNode.style.right = e.right + "px"), this._pointerMoveMonitor = this._register(new Md()), this._register(Vn(this.bgDomNode, Y.POINTER_DOWN, t => this._arrowPointerDown(t))), this._register(Vn(this.domNode, Y.POINTER_DOWN, t => this._arrowPointerDown(t))), this._pointerdownRepeatTimer = this._register(new Z0()), this._pointerdownScheduleRepeatTimer = this._register(new ho());
    }
    _arrowPointerDown(e) {
      if (!e.target || !(e.target instanceof Element)) return;
      const t = () => {
        this._pointerdownRepeatTimer.cancelAndSet(() => this._onActivate(), 1e3 / 24, oe(e));
      };
      this._onActivate(), this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancelAndSet(t, 200), this._pointerMoveMonitor.startMonitoring(e.target, e.pointerId, e.buttons, i => {}, () => {
        this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancel();
      }), e.preventDefault();
    }
  },
  r2 = class extends ee {
    constructor(e, t, i) {
      super(), this._visibility = e, this._visibleClassName = t, this._invisibleClassName = i, this._domNode = null, this._isVisible = !1, this._isNeeded = !1, this._rawShouldBeVisible = !1, this._shouldBeVisible = !1, this._revealTimer = this._register(new ho());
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
  },
  o2 = 140,
  Pd = class extends _i {
    constructor(e) {
      super(), this._lazyRender = e.lazyRender, this._host = e.host, this._scrollable = e.scrollable, this._scrollByPage = e.scrollByPage, this._scrollbarState = e.scrollbarState, this._visibilityController = this._register(new r2(e.visibility, "visible scrollbar " + e.extraScrollbarClassName, "invisible scrollbar " + e.extraScrollbarClassName)), this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._pointerMoveMonitor = this._register(new Md()), this._shouldRender = !0, this.domNode = Vs(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this._visibilityController.setDomNode(this.domNode), this.domNode.setPosition("absolute"), this._register(O(this.domNode.domNode, Y.POINTER_DOWN, t => this._domNodePointerDown(t)));
    }
    _createArrow(e) {
      const t = this._register(new n2(e));
      this.domNode.domNode.appendChild(t.bgDomNode), this.domNode.domNode.appendChild(t.domNode);
    }
    _createSlider(e, t, i, s) {
      this.slider = Vs(document.createElement("div")), this.slider.setClassName("slider"), this.slider.setPosition("absolute"), this.slider.setTop(e), this.slider.setLeft(t), typeof i == "number" && this.slider.setWidth(i), typeof s == "number" && this.slider.setHeight(s), this.slider.setLayerHinting(!0), this.slider.setContain("strict"), this.domNode.domNode.appendChild(this.slider.domNode), this._register(O(this.slider.domNode, Y.POINTER_DOWN, n => {
        n.button === 0 && (n.preventDefault(), this._sliderPointerDown(n));
      })), this.onclick(this.slider.domNode, n => {
        n.leftButton && n.stopPropagation();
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
        i = t + this._scrollbarState.getSliderPosition(),
        s = t + this._scrollbarState.getSliderPosition() + this._scrollbarState.getSliderSize(),
        n = this._sliderPointerPosition(e);
      i <= n && n <= s ? e.button === 0 && (e.preventDefault(), this._sliderPointerDown(e)) : this._onPointerDown(e);
    }
    _onPointerDown(e) {
      let t, i;
      if (e.target === this.domNode.domNode && typeof e.offsetX == "number" && typeof e.offsetY == "number") t = e.offsetX, i = e.offsetY;else {
        const n = Oh(this.domNode.domNode);
        t = e.pageX - n.left, i = e.pageY - n.top;
      }
      const s = this._pointerDownRelativePosition(t, i);
      this._setDesiredScrollPositionNow(this._scrollByPage ? this._scrollbarState.getDesiredScrollPositionFromOffsetPaged(s) : this._scrollbarState.getDesiredScrollPositionFromOffset(s)), e.button === 0 && (e.preventDefault(), this._sliderPointerDown(e));
    }
    _sliderPointerDown(e) {
      if (!e.target || !(e.target instanceof Element)) return;
      const t = this._sliderPointerPosition(e),
        i = this._sliderOrthogonalPointerPosition(e),
        s = this._scrollbarState.clone();
      this.slider.toggleClassName("active", !0), this._pointerMoveMonitor.startMonitoring(e.target, e.pointerId, e.buttons, n => {
        const r = this._sliderOrthogonalPointerPosition(n),
          o = Math.abs(r - i);
        if (At && o > o2) {
          this._setDesiredScrollPositionNow(s.getScrollPosition());
          return;
        }
        const c = this._sliderPointerPosition(n) - t;
        this._setDesiredScrollPositionNow(s.getDesiredScrollPositionFromDelta(c));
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
  },
  a2 = 20,
  Od = class Xa {
    constructor(t, i, s, n, r, o) {
      this._scrollbarSize = Math.round(i), this._oppositeScrollbarSize = Math.round(s), this._arrowSize = Math.round(t), this._visibleSize = n, this._scrollSize = r, this._scrollPosition = o, this._computedAvailableSize = 0, this._computedIsNeeded = !1, this._computedSliderSize = 0, this._computedSliderRatio = 0, this._computedSliderPosition = 0, this._refreshComputedValues();
    }
    clone() {
      return new Xa(this._arrowSize, this._scrollbarSize, this._oppositeScrollbarSize, this._visibleSize, this._scrollSize, this._scrollPosition);
    }
    setVisibleSize(t) {
      const i = Math.round(t);
      return this._visibleSize !== i ? (this._visibleSize = i, this._refreshComputedValues(), !0) : !1;
    }
    setScrollSize(t) {
      const i = Math.round(t);
      return this._scrollSize !== i ? (this._scrollSize = i, this._refreshComputedValues(), !0) : !1;
    }
    setScrollPosition(t) {
      const i = Math.round(t);
      return this._scrollPosition !== i ? (this._scrollPosition = i, this._refreshComputedValues(), !0) : !1;
    }
    setScrollbarSize(t) {
      this._scrollbarSize = Math.round(t);
    }
    setOppositeScrollbarSize(t) {
      this._oppositeScrollbarSize = Math.round(t);
    }
    static _computeValues(t, i, s, n, r) {
      const o = Math.max(0, s - t),
        a = Math.max(0, o - 2 * i),
        c = n > 0 && n > s;
      if (!c) return {
        computedAvailableSize: Math.round(o),
        computedIsNeeded: c,
        computedSliderSize: Math.round(a),
        computedSliderRatio: 0,
        computedSliderPosition: 0
      };
      const h = Math.round(Math.max(a2, Math.floor(s * a / n))),
        d = (a - h) / (n - s),
        u = r * d;
      return {
        computedAvailableSize: Math.round(o),
        computedIsNeeded: c,
        computedSliderSize: Math.round(h),
        computedSliderRatio: d,
        computedSliderPosition: Math.round(u)
      };
    }
    _refreshComputedValues() {
      const t = Xa._computeValues(this._oppositeScrollbarSize, this._arrowSize, this._visibleSize, this._scrollSize, this._scrollPosition);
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
      const i = t - this._arrowSize - this._computedSliderSize / 2;
      return Math.round(i / this._computedSliderRatio);
    }
    getDesiredScrollPositionFromOffsetPaged(t) {
      if (!this._computedIsNeeded) return 0;
      const i = t - this._arrowSize;
      let s = this._scrollPosition;
      return i < this._computedSliderPosition ? s -= this._visibleSize : s += this._visibleSize, s;
    }
    getDesiredScrollPositionFromDelta(t) {
      if (!this._computedIsNeeded) return 0;
      const i = this._computedSliderPosition + t;
      return Math.round(i / this._computedSliderRatio);
    }
  },
  l2 = class extends Pd {
    constructor(e, t, i) {
      const s = e.getScrollDimensions(),
        n = e.getCurrentScrollPosition();
      if (super({
        lazyRender: t.lazyRender,
        host: i,
        scrollbarState: new Od(t.horizontalHasArrows ? t.arrowSize : 0, t.horizontal === 2 ? 0 : t.horizontalScrollbarSize, t.vertical === 2 ? 0 : t.verticalScrollbarSize, s.width, s.scrollWidth, n.scrollLeft),
        visibility: t.horizontal,
        extraScrollbarClassName: "horizontal",
        scrollable: e,
        scrollByPage: t.scrollByPage
      }), t.horizontalHasArrows) {
        const r = (t.arrowSize - is) / 2,
          o = (t.horizontalScrollbarSize - is) / 2;
        this._createArrow({
          className: "scra",
          icon: be.scrollbarButtonLeft,
          top: o,
          left: r,
          bottom: void 0,
          right: void 0,
          bgWidth: t.arrowSize,
          bgHeight: t.horizontalScrollbarSize,
          onActivate: () => this._host.onMouseWheel(new zi(null, 1, 0))
        }), this._createArrow({
          className: "scra",
          icon: be.scrollbarButtonRight,
          top: o,
          left: void 0,
          bottom: void 0,
          right: r,
          bgWidth: t.arrowSize,
          bgHeight: t.horizontalScrollbarSize,
          onActivate: () => this._host.onMouseWheel(new zi(null, -1, 0))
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
  },
  c2 = class extends Pd {
    constructor(e, t, i) {
      const s = e.getScrollDimensions(),
        n = e.getCurrentScrollPosition();
      if (super({
        lazyRender: t.lazyRender,
        host: i,
        scrollbarState: new Od(t.verticalHasArrows ? t.arrowSize : 0, t.vertical === 2 ? 0 : t.verticalScrollbarSize, 0, s.height, s.scrollHeight, n.scrollTop),
        visibility: t.vertical,
        extraScrollbarClassName: "vertical",
        scrollable: e,
        scrollByPage: t.scrollByPage
      }), t.verticalHasArrows) {
        const r = (t.arrowSize - is) / 2,
          o = (t.verticalScrollbarSize - is) / 2;
        this._createArrow({
          className: "scra",
          icon: be.scrollbarButtonUp,
          top: r,
          left: o,
          bottom: void 0,
          right: void 0,
          bgWidth: t.verticalScrollbarSize,
          bgHeight: t.arrowSize,
          onActivate: () => this._host.onMouseWheel(new zi(null, 0, 1))
        }), this._createArrow({
          className: "scra",
          icon: be.scrollbarButtonDown,
          top: void 0,
          left: o,
          bottom: r,
          right: void 0,
          bgWidth: t.verticalScrollbarSize,
          bgHeight: t.arrowSize,
          onActivate: () => this._host.onMouseWheel(new zi(null, 0, -1))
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
  },
  h2 = class Za {
    constructor(t, i, s, n, r, o, a) {
      this._forceIntegerValues = t, this._scrollStateBrand = void 0, this._forceIntegerValues && (i = i | 0, s = s | 0, n = n | 0, r = r | 0, o = o | 0, a = a | 0), this.rawScrollLeft = n, this.rawScrollTop = a, i < 0 && (i = 0), n + i > s && (n = s - i), n < 0 && (n = 0), r < 0 && (r = 0), a + r > o && (a = o - r), a < 0 && (a = 0), this.width = i, this.scrollWidth = s, this.scrollLeft = n, this.height = r, this.scrollHeight = o, this.scrollTop = a;
    }
    equals(t) {
      return this.rawScrollLeft === t.rawScrollLeft && this.rawScrollTop === t.rawScrollTop && this.width === t.width && this.scrollWidth === t.scrollWidth && this.scrollLeft === t.scrollLeft && this.height === t.height && this.scrollHeight === t.scrollHeight && this.scrollTop === t.scrollTop;
    }
    withScrollDimensions(t, i) {
      return new Za(this._forceIntegerValues, typeof t.width < "u" ? t.width : this.width, typeof t.scrollWidth < "u" ? t.scrollWidth : this.scrollWidth, i ? this.rawScrollLeft : this.scrollLeft, typeof t.height < "u" ? t.height : this.height, typeof t.scrollHeight < "u" ? t.scrollHeight : this.scrollHeight, i ? this.rawScrollTop : this.scrollTop);
    }
    withScrollPosition(t) {
      return new Za(this._forceIntegerValues, this.width, this.scrollWidth, typeof t.scrollLeft < "u" ? t.scrollLeft : this.rawScrollLeft, this.height, this.scrollHeight, typeof t.scrollTop < "u" ? t.scrollTop : this.rawScrollTop);
    }
    createScrollEvent(t, i) {
      const s = this.width !== t.width,
        n = this.scrollWidth !== t.scrollWidth,
        r = this.scrollLeft !== t.scrollLeft,
        o = this.height !== t.height,
        a = this.scrollHeight !== t.scrollHeight,
        c = this.scrollTop !== t.scrollTop;
      return {
        inSmoothScrolling: i,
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
        widthChanged: s,
        scrollWidthChanged: n,
        scrollLeftChanged: r,
        heightChanged: o,
        scrollHeightChanged: a,
        scrollTopChanged: c
      };
    }
  },
  Fd = class extends ee {
    constructor(e) {
      super(), this._options = e, this._scrollableBrand = void 0, this._onScroll = this._register(new L()), this.onScroll = this._onScroll.event, this._smoothScrollDuration = this._options.smoothScrollDuration, this._scheduleAtNextAnimationFrame = this._options.scheduleAtNextAnimationFrame, this._state = new h2(this._options.forceIntegerValues, 0, 0, 0, 0, 0, 0), this._smoothScrolling = null;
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
      const i = this._state.withScrollDimensions(e, t);
      this._setState(i, !!this._smoothScrolling), this._smoothScrolling?.acceptScrollDimensions(this._state);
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
        const i = this._state.withScrollPosition(e);
        if (this._smoothScrolling.to.scrollLeft === i.scrollLeft && this._smoothScrolling.to.scrollTop === i.scrollTop) return;
        let s;
        t ? s = new Hd(this._smoothScrolling.from, i, this._smoothScrolling.startTime, this._smoothScrolling.duration) : s = this._smoothScrolling.combine(this._state, i, this._smoothScrollDuration), this._smoothScrolling.dispose(), this._smoothScrolling = s;
      } else {
        const i = this._state.withScrollPosition(e);
        this._smoothScrolling = Hd.start(this._state, i, this._smoothScrollDuration);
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
      const i = this._state;
      i.equals(e) || (this._options.stickyScrollHorizontal && ((this._options.stickyScrollHorizontal === "right" || typeof this._options.stickyScrollHorizontal == "function" && this._options.stickyScrollHorizontal() === "right") && e.scrollLeft + e.width >= e.scrollWidth && (e = e.withScrollPosition({
        scrollLeft: 1 / 0
      })), (this._options.stickyScrollHorizontal === "left" || typeof this._options.stickyScrollHorizontal == "function" && this._options.stickyScrollHorizontal() === "left") && e.scrollLeft <= 0 && (e = e.withScrollPosition({
        scrollLeft: -1 / 0
      }))), this._options.stickyScrollVertical && ((this._options.stickyScrollVertical === "down" || typeof this._options.stickyScrollVertical == "function" && this._options.stickyScrollVertical() === "down") && e.scrollTop + e.height >= e.scrollHeight && (e = e.withScrollPosition({
        scrollTop: 1 / 0
      })), (this._options.stickyScrollVertical === "up" || typeof this._options.stickyScrollVertical == "function" && this._options.stickyScrollVertical() === "up") && e.scrollTop <= 0 && (e = e.withScrollPosition({
        scrollTop: -1 / 0
      }))), this._state = e, this._onScroll.fire(this._state.createScrollEvent(i, t)));
    }
    getScrollHeight() {
      return this._state.scrollHeight;
    }
  },
  Bd = class {
    constructor(e, t, i) {
      this.scrollLeft = e, this.scrollTop = t, this.isDone = i;
    }
  };
function pa(e, t) {
  const i = t - e;
  return function (s) {
    return e + i * f2(s);
  };
}
function d2(e, t, i) {
  return function (s) {
    return s < i ? e(s / i) : t((s - i) / (1 - i));
  };
}
var Hd = class Qa extends ee {
  constructor(t, i, s, n) {
    super(), this.animationFrameDisposable = this._register(new De()), this.from = t, this.to = i, this.duration = n, this.startTime = s, this._initAnimations();
  }
  _initAnimations() {
    this.scrollLeft = this._initAnimation(this.from.scrollLeft, this.to.scrollLeft, this.to.width), this.scrollTop = this._initAnimation(this.from.scrollTop, this.to.scrollTop, this.to.height);
  }
  _initAnimation(t, i, s) {
    if (Math.abs(t - i) > 2.5 * s) {
      let r, o;
      return t < i ? (r = t + .75 * s, o = i - .75 * s) : (r = t - .75 * s, o = i + .75 * s), d2(pa(t, r), pa(o, i), .33);
    }
    return pa(t, i);
  }
  acceptScrollDimensions(t) {
    this.to = t.withScrollPosition(this.to), this._initAnimations();
  }
  tick() {
    return this._tick(Date.now());
  }
  _tick(t) {
    const i = (t - this.startTime) / this.duration;
    if (i < 1) {
      const s = this.scrollLeft(i),
        n = this.scrollTop(i);
      return new Bd(s, n, !1);
    }
    return new Bd(this.to.scrollLeft, this.to.scrollTop, !0);
  }
  combine(t, i, s) {
    return Qa.start(t, i, s);
  }
  static start(t, i, s) {
    s = s + 10;
    const n = Date.now() - 10;
    return new Qa(t, i, n, s);
  }
};
function u2(e) {
  return Math.pow(e, 3);
}
function f2(e) {
  return 1 - u2(1 - e);
}
var p2 = 500,
  Ud = 50,
  $d = !0,
  g2 = class {
    constructor(e, t, i) {
      this.timestamp = e, this.deltaX = t, this.deltaY = i, this.score = 0;
    }
  },
  ga = class {
    constructor() {
      this._capacity = 5, this._memory = [], this._front = -1, this._rear = -1;
    }
    isPhysicalMouseWheel() {
      if (this._front === -1 && this._rear === -1) return !1;
      let t = 1,
        i = 0,
        s = 1,
        n = this._rear;
      do {
        const r = n === this._front ? t : Math.pow(2, -s);
        if (t -= r, i += this._memory[n].score * r, n === this._front) break;
        n = (this._capacity + n - 1) % this._capacity, s++;
      } while (!0);
      return i <= .5;
    }
    acceptStandardWheelEvent(t) {
      if (Gr) {
        const i = oe(t.browserEvent),
          s = V1(i);
        this.accept(Date.now(), t.deltaX * s, t.deltaY * s);
      } else this.accept(Date.now(), t.deltaX, t.deltaY);
    }
    accept(t, i, s) {
      let n = null;
      const r = new g2(t, i, s);
      this._front === -1 && this._rear === -1 ? (this._memory[0] = r, this._front = 0, this._rear = 0) : (n = this._memory[this._rear], this._rear = (this._rear + 1) % this._capacity, this._rear === this._front && (this._front = (this._front + 1) % this._capacity), this._memory[this._rear] = r), r.score = this._computeScore(r, n);
    }
    _computeScore(t, i) {
      if (Math.abs(t.deltaX) > 0 && Math.abs(t.deltaY) > 0) return 1;
      let s = .5;
      if ((!this._isAlmostInt(t.deltaX) || !this._isAlmostInt(t.deltaY)) && (s += .25), i) {
        const n = Math.abs(t.deltaX),
          r = Math.abs(t.deltaY),
          o = Math.abs(i.deltaX),
          a = Math.abs(i.deltaY),
          c = Math.max(Math.min(n, o), 1),
          h = Math.max(Math.min(r, a), 1),
          d = Math.max(n, o),
          u = Math.max(r, a);
        d % c === 0 && u % h === 0 && (s -= .5);
      }
      return Math.min(Math.max(s, 0), 1);
    }
    _isAlmostInt(t) {
      return Math.abs(Math.round(t) - t) < .01;
    }
  };
ga.INSTANCE = new ga();