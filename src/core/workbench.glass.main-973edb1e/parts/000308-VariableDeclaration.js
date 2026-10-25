var Esh,
  WQo,
  GQo,
  Ish,
  tRr,
  K_n,
  zli,
  nRr,
  Vli,
  qQo,
  f0e,
  aB = L({
    "scrollableElement.js"() {
      "use strict";

      E(), R_(), qn(), uF(), l2(), vp1(), _p1(), MY(), Xn(), qt(), Ve(), Ri(), Xte(), bp1(), Esh = 500, WQo = 50, GQo = !0, Ish = class {
        constructor(t, e, n) {
          this.timestamp = t, this.deltaX = e, this.deltaY = n, this.score = 0;
        }
      }, tRr = class {
        constructor() {
          this._capacity = 5, this._memory = [], this._front = -1, this._rear = -1;
        }
        isPhysicalMouseWheel() {
          if (this._front === -1 && this._rear === -1) return !1;
          let e = 1,
            n = 0,
            i = 1,
            r = this._rear;
          do {
            const s = r === this._front ? e : Math.pow(2, -i);
            if (e -= s, n += this._memory[r].score * s, r === this._front) break;
            r = (this._capacity + r - 1) % this._capacity, i++;
          } while (!0);
          return n <= .5;
        }
        acceptStandardWheelEvent(e) {
          if (Tyt) {
            const n = Qr(e.browserEvent),
              i = E8(n);
            this.accept(Date.now(), e.deltaX * i, e.deltaY * i);
          } else this.accept(Date.now(), e.deltaX, e.deltaY);
        }
        accept(e, n, i) {
          let r = null;
          const s = new Ish(e, n, i);
          this._front === -1 && this._rear === -1 ? (this._memory[0] = s, this._front = 0, this._rear = 0) : (r = this._memory[this._rear], this._rear = (this._rear + 1) % this._capacity, this._rear === this._front && (this._front = (this._front + 1) % this._capacity), this._memory[this._rear] = s), s.score = this._computeScore(s, r);
        }
        _computeScore(e, n) {
          if (Math.abs(e.deltaX) > 0 && Math.abs(e.deltaY) > 0) return 1;
          let i = .5;
          if ((!this._isAlmostInt(e.deltaX) || !this._isAlmostInt(e.deltaY)) && (i += .25), n) {
            const r = Math.abs(e.deltaX),
              s = Math.abs(e.deltaY),
              o = Math.abs(n.deltaX),
              a = Math.abs(n.deltaY),
              l = Math.max(Math.min(r, o), 1),
              c = Math.max(Math.min(s, a), 1),
              u = Math.max(r, o),
              d = Math.max(s, a);
            u % l === 0 && d % c === 0 && (i -= .5);
          }
          return Math.min(Math.max(i, 0), 1);
        }
        _isAlmostInt(e) {
          return Math.abs(Math.round(e) - e) < .01;
        }
      }, tRr.INSTANCE = new tRr(), K_n = tRr, zli = class extends S4 {
        constructor(t, e, n) {
          super(), this._mouseWheelListener = this._register(new ei()), this._onScroll = this._register(new Ze()), this.onScroll = this._onScroll.event, this._onWillScroll = this._register(new Ze()), this.onWillScroll = this._onWillScroll.event, t.style.overflow = "hidden", this._options = yp1(e), this._scrollable = n, this._register(this._scrollable.onScroll(s => {
            this._onWillScroll.fire(s), this._onDidScroll(s), this._onScroll.fire(s);
          }));
          const i = {
            onMouseWheel: s => this._onMouseWheel(s),
            onDragStart: () => this._onDragStart(),
            onDragEnd: () => this._onDragEnd()
          };
          this._verticalScrollbar = this._register(new Tsh(this._scrollable, this._options, i)), this._horizontalScrollbar = this._register(new Csh(this._scrollable, this._options, i)), this._domNode = document.createElement("div"), this._domNode.className = "monaco-scrollable-element " + this._options.className, this._domNode.setAttribute("role", "presentation"), this._domNode.style.position = "relative";
          const r = e.horizontal && e.vertical ? "both" : e.horizontal ? "horizontal" : "vertical";
          r === "both" ? this._domNode.style.overflow = "hidden" : r === "horizontal" ? this._domNode.style.overflowX = "hidden" : this._domNode.style.overflowY = "hidden", this._domNode.appendChild(t), this._domNode.appendChild(this._horizontalScrollbar.domNode.domNode), this._domNode.appendChild(this._verticalScrollbar.domNode.domNode), this._options.useShadows ? (this._leftShadowDomNode = I0(document.createElement("div")), this._leftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._leftShadowDomNode.domNode), this._topShadowDomNode = I0(document.createElement("div")), this._topShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topShadowDomNode.domNode), this._topLeftShadowDomNode = I0(document.createElement("div")), this._topLeftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topLeftShadowDomNode.domNode)) : (this._leftShadowDomNode = null, this._topShadowDomNode = null, this._topLeftShadowDomNode = null), this._listenOnDomNode = this._options.listenOnDomNode || this._domNode, this._setListeningToMouseWheel(this._options.handleMouseWheel), this.onmouseover(this._listenOnDomNode, s => this._onMouseOver(s)), this.onmouseleave(this._listenOnDomNode, s => this._onMouseLeave(s)), this._hideTimeout = this._register(new ZE()), this._isDragging = !1, this._mouseIsOver = !1, this._shouldRender = !0, this._revealOnScroll = !0;
        }
        get options() {
          return this._options;
        }
        getDomNode() {
          return this._domNode;
        }
        getOverviewRulerLayoutInfo() {
          return {
            parent: this._domNode,
            insertBefore: this._verticalScrollbar.domNode.domNode
          };
        }
        delegateVerticalScrollbarPointerDown(t) {
          this._verticalScrollbar.delegatePointerDown(t);
        }
        getScrollDimensions() {
          return this._scrollable.getScrollDimensions();
        }
        setScrollDimensions(t) {
          this._scrollable.setScrollDimensions(t, !1);
        }
        updateClassName(t) {
          this._options.className = t, vr && (this._options.className += " mac"), this._domNode.className = "monaco-scrollable-element " + this._options.className;
        }
        updateOptions(t) {
          typeof t.handleMouseWheel < "u" && (this._options.handleMouseWheel = t.handleMouseWheel, this._setListeningToMouseWheel(this._options.handleMouseWheel)), typeof t.ignoreVerticalScrolling < "u" && (this._options.ignoreVerticalScrolling = t.ignoreVerticalScrolling), typeof t.mouseWheelScrollSensitivity < "u" && (this._options.mouseWheelScrollSensitivity = t.mouseWheelScrollSensitivity), typeof t.fastScrollSensitivity < "u" && (this._options.fastScrollSensitivity = t.fastScrollSensitivity), typeof t.scrollPredominantAxis < "u" && (this._options.scrollPredominantAxis = t.scrollPredominantAxis), typeof t.horizontal < "u" && (this._options.horizontal = t.horizontal), typeof t.vertical < "u" && (this._options.vertical = t.vertical), typeof t.horizontalScrollbarSize < "u" && (this._options.horizontalScrollbarSize = t.horizontalScrollbarSize), typeof t.verticalScrollbarSize < "u" && (this._options.verticalScrollbarSize = t.verticalScrollbarSize), typeof t.scrollByPage < "u" && (this._options.scrollByPage = t.scrollByPage), this._horizontalScrollbar.updateOptions(this._options), this._verticalScrollbar.updateOptions(this._options), this._options.lazyRender || this._render();
        }
        setRevealOnScroll(t) {
          this._revealOnScroll = t;
        }
        delegateScrollFromMouseWheelEvent(t) {
          this._onMouseWheel(new ent(t));
        }
        _setListeningToMouseWheel(t) {
          if (this._mouseWheelListener.value !== void 0 !== t) if (t) {
            const n = i => {
              this._onMouseWheel(new ent(i));
            };
            this._mouseWheelListener.value = si(this._listenOnDomNode, Mr.MOUSE_WHEEL, n, {
              passive: !1
            });
          } else this._mouseWheelListener.clear();
        }
        _onMouseWheel(t) {
          if (t.browserEvent?.defaultPrevented) return;
          const e = K_n.INSTANCE;
          GQo && e.acceptStandardWheelEvent(t);
          let n = !1;
          if (t.deltaY || t.deltaX) {
            let r = t.deltaY * this._options.mouseWheelScrollSensitivity,
              s = t.deltaX * this._options.mouseWheelScrollSensitivity;
            this._options.scrollPredominantAxis && (this._options.scrollYToX && s + r === 0 ? s = r = 0 : Math.abs(r) >= Math.abs(s) ? s = 0 : r = 0), this._options.ignoreVerticalScrolling === !0 && (r = 0), this._options.flipAxes && ([r, s] = [s, r]);
            const o = !vr && t.browserEvent && t.browserEvent.shiftKey;
            (this._options.scrollYToX || o) && !s && (s = r, r = 0), t.browserEvent && t.browserEvent.altKey && (s = s * this._options.fastScrollSensitivity, r = r * this._options.fastScrollSensitivity);
            const a = this._scrollable.getFutureScrollPosition();
            let l = {};
            if (r) {
              const c = WQo * r,
                u = a.scrollTop - (c < 0 ? Math.floor(c) : Math.ceil(c));
              this._verticalScrollbar.writeScrollPosition(l, u);
            }
            if (s) {
              const c = WQo * s,
                u = a.scrollLeft - (c < 0 ? Math.floor(c) : Math.ceil(c));
              this._horizontalScrollbar.writeScrollPosition(l, u);
            }
            l = this._scrollable.validateScrollPosition(l), (a.scrollLeft !== l.scrollLeft || a.scrollTop !== l.scrollTop) && (GQo && this._options.mouseWheelSmoothScroll && e.isPhysicalMouseWheel() ? this._scrollable.setScrollPositionSmooth(l) : this._scrollable.setScrollPositionNow(l), n = !0);
          }
          let i = n;
          !i && this._options.alwaysConsumeMouseWheel && (i = !0), !i && this._options.consumeMouseWheelIfScrollbarIsNeeded && (this._verticalScrollbar.isNeeded() || this._horizontalScrollbar.isNeeded()) && (i = !0), i && (t.preventDefault(), t.stopPropagation());
        }
        _onDidScroll(t) {
          this._shouldRender = this._horizontalScrollbar.onDidScroll(t) || this._shouldRender, this._shouldRender = this._verticalScrollbar.onDidScroll(t) || this._shouldRender, this._options.useShadows && (this._shouldRender = !0), this._revealOnScroll && this._reveal(), this._options.lazyRender || this._render();
        }
        renderNow() {
          if (!this._options.lazyRender) throw new Error("Please use `lazyRender` together with `renderNow`!");
          this._render();
        }
        _render() {
          if (this._shouldRender && (this._shouldRender = !1, this._horizontalScrollbar.render(), this._verticalScrollbar.render(), this._options.useShadows)) {
            const t = this._scrollable.getCurrentScrollPosition(),
              e = t.scrollTop > 0,
              n = t.scrollLeft > 0,
              i = n ? " left" : "",
              r = e ? " top" : "",
              s = n || e ? " top-left-corner" : "";
            this._leftShadowDomNode.setClassName(`shadow${i}`), this._topShadowDomNode.setClassName(`shadow${r}`), this._topLeftShadowDomNode.setClassName(`shadow${s}${r}${i}`);
          }
        }
        _onDragStart() {
          this._isDragging = !0, this._reveal();
        }
        _onDragEnd() {
          this._isDragging = !1, this._hide();
        }
        _onMouseLeave(t) {
          this._mouseIsOver = !1, this._hide();
        }
        _onMouseOver(t) {
          this._mouseIsOver = !0, this._reveal();
        }
        _reveal() {
          this._verticalScrollbar.beginReveal(), this._horizontalScrollbar.beginReveal(), this._scheduleHide();
        }
        _hide() {
          !this._mouseIsOver && !this._isDragging && (this._verticalScrollbar.beginHide(), this._horizontalScrollbar.beginHide());
        }
        _scheduleHide() {
          !this._mouseIsOver && !this._isDragging && this._hideTimeout.cancelAndSet(() => this._hide(), Esh);
        }
      }, nRr = class extends zli {
        constructor(t, e) {
          e = e || {}, e.mouseWheelSmoothScroll = !1;
          const n = new S6e({
            forceIntegerValues: !0,
            smoothScrollDuration: 0,
            scheduleAtNextAnimationFrame: i => sT(Qr(t), i)
          });
          super(t, e, n), this._register(n);
        }
        setScrollPosition(t) {
          this._scrollable.setScrollPositionNow(t);
        }
        getScrollPosition() {
          return this._scrollable.getCurrentScrollPosition();
        }
      }, Vli = class extends zli {
        constructor(t, e, n) {
          super(t, e, n);
        }
        setScrollPosition(t) {
          t.reuseAnimation ? this._scrollable.setScrollPositionSmooth(t, t.reuseAnimation) : this._scrollable.setScrollPositionNow(t);
        }
        getScrollPosition() {
          return this._scrollable.getCurrentScrollPosition();
        }
      }, qQo = class extends zli {
        constructor(t, e, n) {
          super(t, e, n);
        }
      }, f0e = class extends zli {
        constructor(t, e) {
          e = e || {}, e.mouseWheelSmoothScroll = !1;
          const n = new S6e({
            forceIntegerValues: !1,
            smoothScrollDuration: 0,
            scheduleAtNextAnimationFrame: i => sT(Qr(t), i)
          });
          super(t, e, n), this._register(n), this._element = t, this._register(this.onScroll(i => {
            i.scrollTopChanged && (this._element.scrollTop = i.scrollTop), i.scrollLeftChanged && (this._element.scrollLeft = i.scrollLeft);
          })), this.scanDomNode();
        }
        setScrollPosition(t) {
          this._scrollable.setScrollPositionNow(t);
        }
        getScrollPosition() {
          return this._scrollable.getCurrentScrollPosition();
        }
        scanDomNode() {
          this.setScrollDimensions({
            width: this._element.clientWidth,
            scrollWidth: this._element.scrollWidth,
            height: this._element.clientHeight,
            scrollHeight: this._element.scrollHeight
          }), this.setScrollPosition({
            scrollLeft: this._element.scrollLeft,
            scrollTop: this._element.scrollTop
          });
        }
      };
    }
  }),
  iRr,
  xsh,
  Ash,
  Rsh,
  zQo,
  Psh,
  Sp1 = L({
    "mouseHandler.js"() {
      "use strict";

      E(), qn(), l2(), Ve(), Ri(), vsh(), q_n(), gQo(), qc(), wy(), i8t(), aB(), iRr = class extends T1t {
        constructor(t, e, n) {
          super(), this._mouseLeaveMonitor = this._register(new ei()), this._context = t, this.viewController = e, this.viewHelper = n, this.mouseTargetFactory = new JAr(this._context, n), this._mouseDownOperation = this._register(new xsh(this._context, this.viewController, this.viewHelper, this.mouseTargetFactory, (s, o) => this._createMouseTarget(s, o), s => this._getMouseColumn(s))), this.lastMouseLeaveTime = -1, this._height = this._context.configuration.options.get(151).height;
          const i = new esh(this.viewHelper.viewDomNode);
          this._register(i.onContextMenu(this.viewHelper.viewDomNode, s => this._onContextMenu(s, !0))), this._register(i.onMouseMove(this.viewHelper.viewDomNode, s => {
            this._onMouseMove(s), this._mouseLeaveMonitor.value || (this._mouseLeaveMonitor.value = si(this.viewHelper.viewDomNode.ownerDocument, "mousemove", o => {
              Wl1(o, this.viewHelper.viewDomNode) || this._onMouseLeave(new _He(o, !1, this.viewHelper.viewDomNode));
            }));
          })), this._register(i.onMouseUp(this.viewHelper.viewDomNode, s => this._onMouseUp(s))), this._register(i.onMouseLeave(this.viewHelper.viewDomNode, s => this._onMouseLeave(s)));
          let r = 0;
          this._register(i.onPointerDown(this.viewHelper.viewDomNode, (s, o) => {
            r = o;
          })), this._register(si(this.viewHelper.viewDomNode, Mr.POINTER_UP, s => {
            this._mouseDownOperation.onPointerUp();
          })), this._register(i.onMouseDown(this.viewHelper.viewDomNode, s => this._onMouseDown(s, r))), this._setupMouseWheelZoomListener(), this._context.addEventHandler(this);
        }
        _setupMouseWheelZoomListener() {
          const t = K_n.INSTANCE;
          let e = 0,
            n = w1t.getZoomLevel(),
            i = !1,
            r = 0;
          const s = a => {
            if (this.viewController.emitMouseWheel(a), !this._context.configuration.options.get(77)) return;
            const l = new ent(a);
            if (t.acceptStandardWheelEvent(l), t.isPhysicalMouseWheel()) {
              if (o(a)) {
                const c = w1t.getZoomLevel(),
                  u = l.deltaY > 0 ? 1 : -1;
                w1t.setZoomLevel(c + u), l.preventDefault(), l.stopPropagation();
              }
            } else Date.now() - e > 50 && (n = w1t.getZoomLevel(), i = o(a), r = 0), e = Date.now(), r += l.deltaY, i && (w1t.setZoomLevel(n + r / 5), l.preventDefault(), l.stopPropagation());
          };
          this._register(si(this.viewHelper.viewDomNode, Mr.MOUSE_WHEEL, s, {
            capture: !0,
            passive: !1
          }));
          function o(a) {
            return vr ? (a.metaKey || a.ctrlKey) && !a.shiftKey && !a.altKey : a.ctrlKey && !a.metaKey && !a.shiftKey && !a.altKey;
          }
        }
        dispose() {
          this._context.removeEventHandler(this), this._mouseLeaveMonitor.clear(), super.dispose();
        }
        onConfigurationChanged(t) {
          if (t.hasChanged(151)) {
            const e = this._context.configuration.options.get(151).height;
            this._height !== e && (this._height = e, this._mouseDownOperation.onHeightChanged());
          }
          return !1;
        }
        onCursorStateChanged(t) {
          return this._mouseDownOperation.onCursorStateChanged(t), !1;
        }
        onFocusChanged(t) {
          return !1;
        }
        getTargetAtClientPoint(t, e) {
          const i = new CQo(t, e).toPageCoordinates(Qr(this.viewHelper.viewDomNode)),
            r = kQo(this.viewHelper.viewDomNode);
          if (i.y < r.y || i.y > r.y + r.height || i.x < r.x || i.x > r.x + r.width) return null;
          const s = wQo(this.viewHelper.viewDomNode, r, i);
          return this.mouseTargetFactory.createMouseTarget(this.viewHelper.getLastRenderData(), r, i, s, null);
        }
        _createMouseTarget(t, e) {
          let n = t.target;
          if (!this.viewHelper.viewDomNode.contains(n)) {
            const i = Lyt(this.viewHelper.viewDomNode);
            i && (n = i.elementsFromPoint(t.posx, t.posy).find(r => this.viewHelper.viewDomNode.contains(r)));
          }
          return this.mouseTargetFactory.createMouseTarget(this.viewHelper.getLastRenderData(), t.editorPos, t.pos, t.relativePos, e ? n : null);
        }
        _getMouseColumn(t) {
          return this.mouseTargetFactory.getMouseColumn(t.relativePos);
        }
        _onContextMenu(t, e) {
          this.viewController.emitContextMenu({
            event: t,
            target: this._createMouseTarget(t, e)
          });
        }
        _onMouseMove(t) {
          this.mouseTargetFactory.mouseTargetIsWidget(t) || t.preventDefault(), !(this._mouseDownOperation.isActive() || t.timestamp < this.lastMouseLeaveTime) && this.viewController.emitMouseMove({
            event: t,
            target: this._createMouseTarget(t, !0)
          });
        }
        _onMouseLeave(t) {
          this._mouseLeaveMonitor.clear(), this.lastMouseLeaveTime = new Date().getTime(), this.viewController.emitMouseLeave({
            event: t,
            target: null
          });
        }
        _onMouseUp(t) {
          this.viewController.emitMouseUp({
            event: t,
            target: this._createMouseTarget(t, !0)
          });
        }
        _onMouseDown(t, e) {
          const n = this._createMouseTarget(t, !0),
            i = n.type === 6 || n.type === 7,
            r = n.type === 2 || n.type === 3 || n.type === 4,
            s = n.type === 3,
            o = this._context.configuration.options.get(114),
            a = this._context.configuration.options.get(158),
            l = n.type === 8 || n.type === 5,
            c = n.type === 9;
          let u = t.leftButton || t.middleButton;
          vr && t.leftButton && t.ctrlKey && (u = !1);
          const d = () => {
            t.preventDefault(), this.viewHelper.focusTextArea();
          };
          if (u && (i || s && o && !a)) d(), this._mouseDownOperation.start(n.type, t, e);else if (r) t.preventDefault();else if (l) {
            const h = n.detail;
            u && this.viewHelper.shouldSuppressMouseDownOnViewZone(h.viewZoneId) && (d(), this._mouseDownOperation.start(n.type, t, e), t.preventDefault());
          } else c && this.viewHelper.shouldSuppressMouseDownOnWidget(n.detail) && (d(), t.preventDefault());
          this.viewController.emitMouseDown({
            event: t,
            target: n
          });
        }
        _onMouseWheel(t) {
          this.viewController.emitMouseWheel(t);
        }
      }, xsh = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._context = t, this._viewController = e, this._viewHelper = n, this._mouseTargetFactory = i, this._createMouseTarget = r, this._getMouseColumn = s, this._mouseMoveMonitor = this._register(new nsh(this._viewHelper.viewDomNode)), this._topBottomDragScrolling = this._register(new Ash(this._context, this._viewHelper, this._mouseTargetFactory, (o, a, l) => this._dispatchMouse(o, a, l))), this._mouseState = new Psh(), this._currentSelection = new _u(1, 1, 1, 1), this._isActive = !1, this._lastMouseEvent = null;
        }
        dispose() {
          super.dispose();
        }
        isActive() {
          return this._isActive;
        }
        _onMouseDownThenMove(t) {
          this._lastMouseEvent = t, this._mouseState.setModifiers(t);
          const e = this._findMousePosition(t, !1);
          e && (this._mouseState.isDragAndDrop ? this._viewController.emitMouseDrag({
            event: t,
            target: e
          }) : e.type === 13 && (e.outsidePosition === "above" || e.outsidePosition === "below") ? this._topBottomDragScrolling.start(e, t) : (this._topBottomDragScrolling.stop(), this._dispatchMouse(e, !0, 1)));
        }
        start(t, e, n) {
          this._lastMouseEvent = e, this._mouseState.setStartedOnLineNumbers(t === 3), this._mouseState.setStartButtons(e), this._mouseState.setModifiers(e);
          const i = this._findMousePosition(e, !0);
          if (!i || !i.position) return;
          this._mouseState.trySetCount(e.detail, i.position), e.detail = this._mouseState.count;
          const r = this._context.configuration.options;
          if (!r.get(96) && r.get(35) && !r.get(22) && !this._mouseState.altKey && e.detail < 2 && !this._isActive && !this._currentSelection.isEmpty() && i.type === 6 && i.position && this._currentSelection.containsPosition(i.position)) {
            this._mouseState.isDragAndDrop = !0, this._isActive = !0, this._mouseMoveMonitor.startMonitoring(this._viewHelper.viewLinesDomNode, n, e.buttons, s => this._onMouseDownThenMove(s), s => {
              const o = this._findMousePosition(this._lastMouseEvent, !1);
              r0e(s) ? this._viewController.emitMouseDropCanceled() : this._viewController.emitMouseDrop({
                event: this._lastMouseEvent,
                target: o ? this._createMouseTarget(this._lastMouseEvent, !0) : null
              }), this._stop();
            });
            return;
          }
          this._mouseState.isDragAndDrop = !1, this._dispatchMouse(i, e.shiftKey, 1), this._isActive || (this._isActive = !0, this._mouseMoveMonitor.startMonitoring(this._viewHelper.viewLinesDomNode, n, e.buttons, s => this._onMouseDownThenMove(s), () => this._stop()));
        }
        _stop() {
          this._isActive = !1, this._topBottomDragScrolling.stop();
        }
        onHeightChanged() {
          this._mouseMoveMonitor.stopMonitoring();
        }
        onPointerUp() {
          this._mouseMoveMonitor.stopMonitoring();
        }
        onCursorStateChanged(t) {
          this._currentSelection = t.selections[0];
        }
        _getPositionOutsideEditor(t) {
          const e = t.editorPos,
            n = this._context.viewModel,
            i = this._context.viewLayout,
            r = this._getMouseColumn(t);
          if (t.posy < e.y) {
            const o = e.y - t.posy,
              a = Math.max(i.getCurrentScrollTop() - o, 0),
              l = ZAr.getZoneAtCoord(this._context, a);
            if (l) {
              const u = this._helpPositionJumpOverViewZone(l);
              if (u) return PY.createOutsideEditor(r, u, "above", o);
            }
            const c = i.getLineNumberAtVerticalOffset(a);
            return PY.createOutsideEditor(r, new rr(c, 1), "above", o);
          }
          if (t.posy > e.y + e.height) {
            const o = t.posy - e.y - e.height,
              a = i.getCurrentScrollTop() + t.relativePos.y,
              l = ZAr.getZoneAtCoord(this._context, a);
            if (l) {
              const u = this._helpPositionJumpOverViewZone(l);
              if (u) return PY.createOutsideEditor(r, u, "below", o);
            }
            const c = i.getLineNumberAtVerticalOffset(a);
            return PY.createOutsideEditor(r, new rr(c, n.getLineMaxColumn(c)), "below", o);
          }
          const s = i.getLineNumberAtVerticalOffset(i.getCurrentScrollTop() + t.relativePos.y);
          if (t.posx < e.x) {
            const o = e.x - t.posx;
            return PY.createOutsideEditor(r, new rr(s, 1), "left", o);
          }
          if (t.posx > e.x + e.width) {
            const o = t.posx - e.x - e.width;
            return PY.createOutsideEditor(r, new rr(s, n.getLineMaxColumn(s)), "right", o);
          }
          return null;
        }
        _findMousePosition(t, e) {
          const n = this._getPositionOutsideEditor(t);
          if (n) return n;
          const i = this._createMouseTarget(t, e);
          if (!i.position) return null;
          if (i.type === 8 || i.type === 5) {
            const s = this._helpPositionJumpOverViewZone(i.detail);
            if (s) return PY.createViewZone(i.type, i.element, i.mouseColumn, s, i.detail);
          }
          return i;
        }
        _helpPositionJumpOverViewZone(t) {
          const e = new rr(this._currentSelection.selectionStartLineNumber, this._currentSelection.selectionStartColumn),
            n = t.positionBefore,
            i = t.positionAfter;
          return n && i ? n.isBefore(e) ? n : i : null;
        }
        _dispatchMouse(t, e, n) {
          t.position && this._viewController.dispatchMouse({
            position: t.position,
            mouseColumn: t.mouseColumn,
            startedOnLineNumbers: this._mouseState.startedOnLineNumbers,
            revealType: n,
            inSelectionMode: e,
            mouseDownCount: this._mouseState.count,
            altKey: this._mouseState.altKey,
            ctrlKey: this._mouseState.ctrlKey,
            metaKey: this._mouseState.metaKey,
            shiftKey: this._mouseState.shiftKey,
            leftButton: this._mouseState.leftButton,
            middleButton: this._mouseState.middleButton,
            onInjectedText: t.type === 6 && t.detail.injectedText !== null
          });
        }
      }, Ash = class extends at {
        constructor(t, e, n, i) {
          super(), this._context = t, this._viewHelper = e, this._mouseTargetFactory = n, this._dispatchMouse = i, this._operation = null;
        }
        dispose() {
          super.dispose(), this.stop();
        }
        start(t, e) {
          this._operation ? this._operation.setPosition(t, e) : this._operation = new Rsh(this._context, this._viewHelper, this._mouseTargetFactory, this._dispatchMouse, t, e);
        }
        stop() {
          this._operation && (this._operation.dispose(), this._operation = null);
        }
      }, Rsh = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._context = t, this._viewHelper = e, this._mouseTargetFactory = n, this._dispatchMouse = i, this._animationFrameDisposable = this._register(new ei()), this._position = r, this._mouseEvent = s, this._lastTime = Date.now(), this._animationFrameDisposable.value = sT(Qr(s.browserEvent), () => this._execute());
        }
        dispose() {
          this._animationFrameDisposable.clear(), super.dispose();
        }
        setPosition(t, e) {
          this._position = t, this._mouseEvent = e;
        }
        _tick() {
          const t = Date.now(),
            e = t - this._lastTime;
          return this._lastTime = t, e;
        }
        _getScrollSpeed() {
          const t = this._context.configuration.options.get(68),
            e = this._context.configuration.options.get(151).height / t,
            n = this._position.outsideDistance / t;
          return n <= 1.5 ? Math.max(30, e * (1 + n)) : n <= 3 ? Math.max(60, e * (2 + n)) : Math.max(200, e * (7 + n));
        }
        _execute() {
          const t = this._context.configuration.options.get(68),
            e = this._getScrollSpeed(),
            n = this._tick(),
            i = e * (n / 1e3) * t,
            r = this._position.outsidePosition === "above" ? -i : i;
          this._context.viewModel.viewLayout.deltaScrollNow(0, r), this._viewHelper.renderNow();
          const s = this._context.viewLayout.getLinesViewportData(),
            o = this._position.outsidePosition === "above" ? s.startLineNumber : s.endLineNumber;
          let a;
          {
            const l = kQo(this._viewHelper.viewDomNode),
              c = this._context.configuration.options.get(151).horizontalScrollbarHeight,
              u = new $li(this._mouseEvent.pos.x, l.y + l.height - c - .1),
              d = wQo(this._viewHelper.viewDomNode, l, u);
            a = this._mouseTargetFactory.createMouseTarget(this._viewHelper.getLastRenderData(), l, u, d, null);
          }
          (!a.position || a.position.lineNumber !== o) && (this._position.outsidePosition === "above" ? a = PY.createOutsideEditor(this._position.mouseColumn, new rr(o, 1), "above", this._position.outsideDistance) : a = PY.createOutsideEditor(this._position.mouseColumn, new rr(o, this._context.viewModel.getLineMaxColumn(o)), "below", this._position.outsideDistance)), this._dispatchMouse(a, !0, 2), this._animationFrameDisposable.value = sT(Qr(a.element), () => this._execute());
        }
      }, zQo = class Icy {
        get altKey() {
          return this._altKey;
        }
        get ctrlKey() {
          return this._ctrlKey;
        }
        get metaKey() {
          return this._metaKey;
        }
        get shiftKey() {
          return this._shiftKey;
        }
        get leftButton() {
          return this._leftButton;
        }
        get middleButton() {
          return this._middleButton;
        }
        get startedOnLineNumbers() {
          return this._startedOnLineNumbers;
        }
        constructor() {
          this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._leftButton = !1, this._middleButton = !1, this._startedOnLineNumbers = !1, this._lastMouseDownPosition = null, this._lastMouseDownPositionEqualCount = 0, this._lastMouseDownCount = 0, this._lastSetMouseDownCountTime = 0, this.isDragAndDrop = !1;
        }
        get count() {
          return this._lastMouseDownCount;
        }
        setModifiers(e) {
          this._altKey = e.altKey, this._ctrlKey = e.ctrlKey, this._metaKey = e.metaKey, this._shiftKey = e.shiftKey;
        }
        setStartButtons(e) {
          this._leftButton = e.leftButton, this._middleButton = e.middleButton;
        }
        setStartedOnLineNumbers(e) {
          this._startedOnLineNumbers = e;
        }
        trySetCount(e, n) {
          const i = new Date().getTime();
          i - this._lastSetMouseDownCountTime > Icy.CLEAR_MOUSE_DOWN_COUNT_TIME && (e = 1), this._lastSetMouseDownCountTime = i, e > this._lastMouseDownCount + 1 && (e = this._lastMouseDownCount + 1), this._lastMouseDownPosition && this._lastMouseDownPosition.equals(n) ? this._lastMouseDownPositionEqualCount++ : this._lastMouseDownPositionEqualCount = 1, this._lastMouseDownPosition = n, this._lastMouseDownCount = Math.min(e, this._lastMouseDownPositionEqualCount);
        }
      }, zQo.CLEAR_MOUSE_DOWN_COUNT_TIME = 400, Psh = zQo;
    }
  }),
  Yf,
  voe = L({
    "event.js"() {
      "use strict";

      E(), qt(), Yf = class {
        get event() {
          return this.emitter.event;
        }
        constructor(t, e, n) {
          const i = r => this.emitter.fire(r);
          this.emitter = new Ze({
            onWillAddFirstListener: () => t.addEventListener(e, i, n),
            onDidRemoveLastListener: () => t.removeEventListener(e, i, n)
          });
        }
        dispose() {
          this.emitter.dispose();
        }
      };
    }
  });
function Msh(t, e, n, i) {
  const r = t.getPlainTextToCopy(e, n, La),
    s = t.model.getEOL(),
    o = n && e.length === 1 && e[0].isEmpty(),
    a = Array.isArray(r) ? r : null,
    l = Array.isArray(r) ? r.join(s) : r;
  let c,
    u = null;
  if (sRr.forceCopyWithSyntaxHighlighting || i && l.length < 65536) {
    const h = t.getRichTextToCopy(e, n);
    h && (c = h.html, u = h.mode);
  }
  return {
    isFromEmptySelection: o,
    multicursorText: a,
    text: l,
    html: c,
    mode: u
  };
}