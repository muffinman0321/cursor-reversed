var xXc,
  bls,
  yls,
  AXc,
  BCi,
  o5t,
  sSn,
  UCi,
  a5t,
  Sls,
  JO,
  kx = W({
    "scrollableElement.js"() {
      "use strict";

      I(), e_(), Jt(), II(), ow(), ujg(), djg(), QO(), gn(), Ct(), we(), qn(), A5(), hjg(), xXc = 500, bls = 50, yls = !0, AXc = class {
        constructor(e, t, n) {
          this.timestamp = e, this.deltaX = t, this.deltaY = n, this.score = 0;
        }
      }, BCi = class {
        constructor() {
          this._capacity = 5, this._memory = [], this._front = -1, this._rear = -1;
        }
        isPhysicalMouseWheel() {
          if (this._front === -1 && this._rear === -1) return !1;
          let t = 1,
            n = 0,
            i = 1,
            r = this._rear;
          do {
            const s = r === this._front ? t : Math.pow(2, -i);
            if (t -= s, n += this._memory[r].score * s, r === this._front) break;
            r = (this._capacity + r - 1) % this._capacity, i++;
          } while (!0);
          return n <= .5;
        }
        acceptStandardWheelEvent(t) {
          if (dgt) {
            const n = Ii(t.browserEvent),
              i = aee(n);
            this.accept(Date.now(), t.deltaX * i, t.deltaY * i);
          } else this.accept(Date.now(), t.deltaX, t.deltaY);
        }
        accept(t, n, i) {
          let r = null;
          const s = new AXc(t, n, i);
          this._front === -1 && this._rear === -1 ? (this._memory[0] = s, this._front = 0, this._rear = 0) : (r = this._memory[this._rear], this._rear = (this._rear + 1) % this._capacity, this._rear === this._front && (this._front = (this._front + 1) % this._capacity), this._memory[this._rear] = s), s.score = this._computeScore(s, r);
        }
        _computeScore(t, n) {
          if (Math.abs(t.deltaX) > 0 && Math.abs(t.deltaY) > 0) return 1;
          let i = .5;
          if ((!this._isAlmostInt(t.deltaX) || !this._isAlmostInt(t.deltaY)) && (i += .25), n) {
            const r = Math.abs(t.deltaX),
              s = Math.abs(t.deltaY),
              o = Math.abs(n.deltaX),
              a = Math.abs(n.deltaY),
              c = Math.max(Math.min(r, o), 1),
              l = Math.max(Math.min(s, a), 1),
              u = Math.max(r, o),
              h = Math.max(s, a);
            u % c === 0 && h % l === 0 && (i -= .5);
          }
          return Math.min(Math.max(i, 0), 1);
        }
        _isAlmostInt(t) {
          return Math.abs(Math.round(t) - t) < .01;
        }
      }, BCi.INSTANCE = new BCi(), o5t = BCi, sSn = class extends mR {
        constructor(e, t, n) {
          super(), this._mouseWheelListener = this._register(new on()), this._onScroll = this._register(new be()), this.onScroll = this._onScroll.event, this._onWillScroll = this._register(new be()), this.onWillScroll = this._onWillScroll.event, e.style.overflow = "hidden", this._options = pjg(t), this._scrollable = n, this._register(this._scrollable.onScroll(s => {
            this._onWillScroll.fire(s), this._onDidScroll(s), this._onScroll.fire(s);
          }));
          const i = {
            onMouseWheel: s => this._onMouseWheel(s),
            onDragStart: () => this._onDragStart(),
            onDragEnd: () => this._onDragEnd()
          };
          this._verticalScrollbar = this._register(new IXc(this._scrollable, this._options, i)), this._horizontalScrollbar = this._register(new EXc(this._scrollable, this._options, i)), this._domNode = document.createElement("div"), this._domNode.className = "monaco-scrollable-element " + this._options.className, this._domNode.setAttribute("role", "presentation"), this._domNode.style.position = "relative";
          const r = t.horizontal && t.vertical ? "both" : t.horizontal ? "horizontal" : "vertical";
          r === "both" ? this._domNode.style.overflow = "hidden" : r === "horizontal" ? this._domNode.style.overflowX = "hidden" : this._domNode.style.overflowY = "hidden", this._domNode.appendChild(e), this._domNode.appendChild(this._horizontalScrollbar.domNode.domNode), this._domNode.appendChild(this._verticalScrollbar.domNode.domNode), this._options.useShadows ? (this._leftShadowDomNode = x_(document.createElement("div")), this._leftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._leftShadowDomNode.domNode), this._topShadowDomNode = x_(document.createElement("div")), this._topShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topShadowDomNode.domNode), this._topLeftShadowDomNode = x_(document.createElement("div")), this._topLeftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topLeftShadowDomNode.domNode)) : (this._leftShadowDomNode = null, this._topShadowDomNode = null, this._topLeftShadowDomNode = null), this._listenOnDomNode = this._options.listenOnDomNode || this._domNode, this._setListeningToMouseWheel(this._options.handleMouseWheel), this.onmouseover(this._listenOnDomNode, s => this._onMouseOver(s)), this.onmouseleave(this._listenOnDomNode, s => this._onMouseLeave(s)), this._hideTimeout = this._register(new IE()), this._isDragging = !1, this._mouseIsOver = !1, this._shouldRender = !0, this._revealOnScroll = !0;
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
        delegateVerticalScrollbarPointerDown(e) {
          this._verticalScrollbar.delegatePointerDown(e);
        }
        getScrollDimensions() {
          return this._scrollable.getScrollDimensions();
        }
        setScrollDimensions(e) {
          this._scrollable.setScrollDimensions(e, !1);
        }
        updateClassName(e) {
          this._options.className = e, Di && (this._options.className += " mac"), this._domNode.className = "monaco-scrollable-element " + this._options.className;
        }
        updateOptions(e) {
          typeof e.handleMouseWheel < "u" && (this._options.handleMouseWheel = e.handleMouseWheel, this._setListeningToMouseWheel(this._options.handleMouseWheel)), typeof e.ignoreVerticalScrolling < "u" && (this._options.ignoreVerticalScrolling = e.ignoreVerticalScrolling), typeof e.mouseWheelScrollSensitivity < "u" && (this._options.mouseWheelScrollSensitivity = e.mouseWheelScrollSensitivity), typeof e.fastScrollSensitivity < "u" && (this._options.fastScrollSensitivity = e.fastScrollSensitivity), typeof e.scrollPredominantAxis < "u" && (this._options.scrollPredominantAxis = e.scrollPredominantAxis), typeof e.horizontal < "u" && (this._options.horizontal = e.horizontal), typeof e.vertical < "u" && (this._options.vertical = e.vertical), typeof e.horizontalScrollbarSize < "u" && (this._options.horizontalScrollbarSize = e.horizontalScrollbarSize), typeof e.verticalScrollbarSize < "u" && (this._options.verticalScrollbarSize = e.verticalScrollbarSize), typeof e.scrollByPage < "u" && (this._options.scrollByPage = e.scrollByPage), this._horizontalScrollbar.updateOptions(this._options), this._verticalScrollbar.updateOptions(this._options), this._options.lazyRender || this._render();
        }
        setRevealOnScroll(e) {
          this._revealOnScroll = e;
        }
        delegateScrollFromMouseWheelEvent(e) {
          this._onMouseWheel(new o9e(e));
        }
        _setListeningToMouseWheel(e) {
          if (this._mouseWheelListener.value !== void 0 !== e) if (e) {
            const n = i => {
              this._onMouseWheel(new o9e(i));
            };
            this._mouseWheelListener.value = Yt(this._listenOnDomNode, On.MOUSE_WHEEL, n, {
              passive: !1
            });
          } else this._mouseWheelListener.clear();
        }
        _onMouseWheel(e) {
          if (e.browserEvent?.defaultPrevented) return;
          const t = o5t.INSTANCE;
          yls && t.acceptStandardWheelEvent(e);
          let n = !1;
          if (e.deltaY || e.deltaX) {
            let r = e.deltaY * this._options.mouseWheelScrollSensitivity,
              s = e.deltaX * this._options.mouseWheelScrollSensitivity;
            this._options.scrollPredominantAxis && (this._options.scrollYToX && s + r === 0 ? s = r = 0 : Math.abs(r) >= Math.abs(s) ? s = 0 : r = 0), this._options.ignoreVerticalScrolling === !0 && (r = 0), this._options.flipAxes && ([r, s] = [s, r]);
            const o = !Di && e.browserEvent && e.browserEvent.shiftKey;
            (this._options.scrollYToX || o) && !s && (s = r, r = 0), e.browserEvent && e.browserEvent.altKey && (s = s * this._options.fastScrollSensitivity, r = r * this._options.fastScrollSensitivity);
            const a = this._scrollable.getFutureScrollPosition();
            let c = {};
            if (r) {
              const l = bls * r,
                u = a.scrollTop - (l < 0 ? Math.floor(l) : Math.ceil(l));
              this._verticalScrollbar.writeScrollPosition(c, u);
            }
            if (s) {
              const l = bls * s,
                u = a.scrollLeft - (l < 0 ? Math.floor(l) : Math.ceil(l));
              this._horizontalScrollbar.writeScrollPosition(c, u);
            }
            c = this._scrollable.validateScrollPosition(c), (a.scrollLeft !== c.scrollLeft || a.scrollTop !== c.scrollTop) && (yls && this._options.mouseWheelSmoothScroll && t.isPhysicalMouseWheel() ? this._scrollable.setScrollPositionSmooth(c) : this._scrollable.setScrollPositionNow(c), n = !0);
          }
          let i = n;
          !i && this._options.alwaysConsumeMouseWheel && (i = !0), !i && this._options.consumeMouseWheelIfScrollbarIsNeeded && (this._verticalScrollbar.isNeeded() || this._horizontalScrollbar.isNeeded()) && (i = !0), i && (e.preventDefault(), e.stopPropagation());
        }
        _onDidScroll(e) {
          this._shouldRender = this._horizontalScrollbar.onDidScroll(e) || this._shouldRender, this._shouldRender = this._verticalScrollbar.onDidScroll(e) || this._shouldRender, this._options.useShadows && (this._shouldRender = !0), this._revealOnScroll && this._reveal(), this._options.lazyRender || this._render();
        }
        renderNow() {
          if (!this._options.lazyRender) throw new Error("Please use `lazyRender` together with `renderNow`!");
          this._render();
        }
        _render() {
          if (this._shouldRender && (this._shouldRender = !1, this._horizontalScrollbar.render(), this._verticalScrollbar.render(), this._options.useShadows)) {
            const e = this._scrollable.getCurrentScrollPosition(),
              t = e.scrollTop > 0,
              n = e.scrollLeft > 0,
              i = n ? " left" : "",
              r = t ? " top" : "",
              s = n || t ? " top-left-corner" : "";
            this._leftShadowDomNode.setClassName(`shadow${i}`), this._topShadowDomNode.setClassName(`shadow${r}`), this._topLeftShadowDomNode.setClassName(`shadow${s}${r}${i}`);
          }
        }
        _onDragStart() {
          this._isDragging = !0, this._reveal();
        }
        _onDragEnd() {
          this._isDragging = !1, this._hide();
        }
        _onMouseLeave(e) {
          this._mouseIsOver = !1, this._hide();
        }
        _onMouseOver(e) {
          this._mouseIsOver = !0, this._reveal();
        }
        _reveal() {
          this._verticalScrollbar.beginReveal(), this._horizontalScrollbar.beginReveal(), this._scheduleHide();
        }
        _hide() {
          !this._mouseIsOver && !this._isDragging && (this._verticalScrollbar.beginHide(), this._horizontalScrollbar.beginHide());
        }
        _scheduleHide() {
          !this._mouseIsOver && !this._isDragging && this._hideTimeout.cancelAndSet(() => this._hide(), xXc);
        }
      }, UCi = class extends sSn {
        constructor(e, t) {
          t = t || {}, t.mouseWheelSmoothScroll = !1;
          const n = new cve({
            forceIntegerValues: !0,
            smoothScrollDuration: 0,
            scheduleAtNextAnimationFrame: i => E_(Ii(e), i)
          });
          super(e, t, n), this._register(n);
        }
        setScrollPosition(e) {
          this._scrollable.setScrollPositionNow(e);
        }
        getScrollPosition() {
          return this._scrollable.getCurrentScrollPosition();
        }
      }, a5t = class extends sSn {
        constructor(e, t, n) {
          super(e, t, n);
        }
        setScrollPosition(e) {
          e.reuseAnimation ? this._scrollable.setScrollPositionSmooth(e, e.reuseAnimation) : this._scrollable.setScrollPositionNow(e);
        }
        getScrollPosition() {
          return this._scrollable.getCurrentScrollPosition();
        }
      }, Sls = class extends sSn {
        constructor(e, t, n) {
          super(e, t, n);
        }
      }, JO = class extends sSn {
        constructor(e, t) {
          t = t || {}, t.mouseWheelSmoothScroll = !1;
          const n = new cve({
            forceIntegerValues: !1,
            smoothScrollDuration: 0,
            scheduleAtNextAnimationFrame: i => E_(Ii(e), i)
          });
          super(e, t, n), this._register(n), this._element = e, this._register(this.onScroll(i => {
            i.scrollTopChanged && (this._element.scrollTop = i.scrollTop), i.scrollLeftChanged && (this._element.scrollLeft = i.scrollLeft);
          })), this.scanDomNode();
        }
        setScrollPosition(e) {
          this._scrollable.setScrollPositionNow(e);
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
  $Ci,
  RXc,
  MXc,
  DXc,
  kls,
  PXc,
  mjg = W({
    "mouseHandler.js"() {
      "use strict";

      I(), Jt(), ow(), we(), qn(), bXc(), i5t(), ACi(), ya(), vf(), Pft(), kx(), $Ci = class extends eXe {
        constructor(e, t, n) {
          super(), this._mouseLeaveMonitor = this._register(new on()), this._context = e, this.viewController = t, this.viewHelper = n, this.mouseTargetFactory = new OCi(this._context, n), this._mouseDownOperation = this._register(new RXc(this._context, this.viewController, this.viewHelper, this.mouseTargetFactory, (s, o) => this._createMouseTarget(s, o), s => this._getMouseColumn(s))), this.lastMouseLeaveTime = -1, this._height = this._context.configuration.options.get(151).height;
          const i = new nXc(this.viewHelper.viewDomNode);
          this._register(i.onContextMenu(this.viewHelper.viewDomNode, s => this._onContextMenu(s, !0))), this._register(i.onMouseMove(this.viewHelper.viewDomNode, s => {
            this._onMouseMove(s), this._mouseLeaveMonitor.value || (this._mouseLeaveMonitor.value = Yt(this.viewHelper.viewDomNode.ownerDocument, "mousemove", o => {
              m7g(o, this.viewHelper.viewDomNode) || this._onMouseLeave(new FMe(o, !1, this.viewHelper.viewDomNode));
            }));
          })), this._register(i.onMouseUp(this.viewHelper.viewDomNode, s => this._onMouseUp(s))), this._register(i.onMouseLeave(this.viewHelper.viewDomNode, s => this._onMouseLeave(s)));
          let r = 0;
          this._register(i.onPointerDown(this.viewHelper.viewDomNode, (s, o) => {
            r = o;
          })), this._register(Yt(this.viewHelper.viewDomNode, On.POINTER_UP, s => {
            this._mouseDownOperation.onPointerUp();
          })), this._register(i.onMouseDown(this.viewHelper.viewDomNode, s => this._onMouseDown(s, r))), this._setupMouseWheelZoomListener(), this._context.addEventHandler(this);
        }
        _setupMouseWheelZoomListener() {
          const e = o5t.INSTANCE;
          let t = 0,
            n = Cue.getZoomLevel(),
            i = !1,
            r = 0;
          const s = a => {
            if (this.viewController.emitMouseWheel(a), !this._context.configuration.options.get(77)) return;
            const c = new o9e(a);
            if (e.acceptStandardWheelEvent(c), e.isPhysicalMouseWheel()) {
              if (o(a)) {
                const l = Cue.getZoomLevel(),
                  u = c.deltaY > 0 ? 1 : -1;
                Cue.setZoomLevel(l + u), c.preventDefault(), c.stopPropagation();
              }
            } else Date.now() - t > 50 && (n = Cue.getZoomLevel(), i = o(a), r = 0), t = Date.now(), r += c.deltaY, i && (Cue.setZoomLevel(n + r / 5), c.preventDefault(), c.stopPropagation());
          };
          this._register(Yt(this.viewHelper.viewDomNode, On.MOUSE_WHEEL, s, {
            capture: !0,
            passive: !1
          }));
          function o(a) {
            return Di ? (a.metaKey || a.ctrlKey) && !a.shiftKey && !a.altKey : a.ctrlKey && !a.metaKey && !a.shiftKey && !a.altKey;
          }
        }
        dispose() {
          this._context.removeEventHandler(this), this._mouseLeaveMonitor.clear(), super.dispose();
        }
        onConfigurationChanged(e) {
          if (e.hasChanged(151)) {
            const t = this._context.configuration.options.get(151).height;
            this._height !== t && (this._height = t, this._mouseDownOperation.onHeightChanged());
          }
          return !1;
        }
        onCursorStateChanged(e) {
          return this._mouseDownOperation.onCursorStateChanged(e), !1;
        }
        onFocusChanged(e) {
          return !1;
        }
        getTargetAtClientPoint(e, t) {
          const i = new els(e, t).toPageCoordinates(Ii(this.viewHelper.viewDomNode)),
            r = Qcs(this.viewHelper.viewDomNode);
          if (i.y < r.y || i.y > r.y + r.height || i.x < r.x || i.x > r.x + r.width) return null;
          const s = Jcs(this.viewHelper.viewDomNode, r, i);
          return this.mouseTargetFactory.createMouseTarget(this.viewHelper.getLastRenderData(), r, i, s, null);
        }
        _createMouseTarget(e, t) {
          let n = e.target;
          if (!this.viewHelper.viewDomNode.contains(n)) {
            const i = lYe(this.viewHelper.viewDomNode);
            i && (n = i.elementsFromPoint(e.posx, e.posy).find(r => this.viewHelper.viewDomNode.contains(r)));
          }
          return this.mouseTargetFactory.createMouseTarget(this.viewHelper.getLastRenderData(), e.editorPos, e.pos, e.relativePos, t ? n : null);
        }
        _getMouseColumn(e) {
          return this.mouseTargetFactory.getMouseColumn(e.relativePos);
        }
        _onContextMenu(e, t) {
          this.viewController.emitContextMenu({
            event: e,
            target: this._createMouseTarget(e, t)
          });
        }
        _onMouseMove(e) {
          this.mouseTargetFactory.mouseTargetIsWidget(e) || e.preventDefault(), !(this._mouseDownOperation.isActive() || e.timestamp < this.lastMouseLeaveTime) && this.viewController.emitMouseMove({
            event: e,
            target: this._createMouseTarget(e, !0)
          });
        }
        _onMouseLeave(e) {
          this._mouseLeaveMonitor.clear(), this.lastMouseLeaveTime = new Date().getTime(), this.viewController.emitMouseLeave({
            event: e,
            target: null
          });
        }
        _onMouseUp(e) {
          this.viewController.emitMouseUp({
            event: e,
            target: this._createMouseTarget(e, !0)
          });
        }
        _onMouseDown(e, t) {
          const n = this._createMouseTarget(e, !0),
            i = n.type === 6 || n.type === 7,
            r = n.type === 2 || n.type === 3 || n.type === 4,
            s = n.type === 3,
            o = this._context.configuration.options.get(114),
            a = this._context.configuration.options.get(158),
            c = n.type === 8 || n.type === 5,
            l = n.type === 9;
          let u = e.leftButton || e.middleButton;
          Di && e.leftButton && e.ctrlKey && (u = !1);
          const h = () => {
            e.preventDefault(), this.viewHelper.focusTextArea();
          };
          if (u && (i || s && o && !a)) h(), this._mouseDownOperation.start(n.type, e, t);else if (r) e.preventDefault();else if (c) {
            const p = n.detail;
            u && this.viewHelper.shouldSuppressMouseDownOnViewZone(p.viewZoneId) && (h(), this._mouseDownOperation.start(n.type, e, t), e.preventDefault());
          } else l && this.viewHelper.shouldSuppressMouseDownOnWidget(n.detail) && (h(), e.preventDefault());
          this.viewController.emitMouseDown({
            event: e,
            target: n
          });
        }
        _onMouseWheel(e) {
          this.viewController.emitMouseWheel(e);
        }
      }, RXc = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._context = e, this._viewController = t, this._viewHelper = n, this._mouseTargetFactory = i, this._createMouseTarget = r, this._getMouseColumn = s, this._mouseMoveMonitor = this._register(new rXc(this._viewHelper.viewDomNode)), this._topBottomDragScrolling = this._register(new MXc(this._context, this._viewHelper, this._mouseTargetFactory, (o, a, c) => this._dispatchMouse(o, a, c))), this._mouseState = new PXc(), this._currentSelection = new Ja(1, 1, 1, 1), this._isActive = !1, this._lastMouseEvent = null;
        }
        dispose() {
          super.dispose();
        }
        isActive() {
          return this._isActive;
        }
        _onMouseDownThenMove(e) {
          this._lastMouseEvent = e, this._mouseState.setModifiers(e);
          const t = this._findMousePosition(e, !1);
          t && (this._mouseState.isDragAndDrop ? this._viewController.emitMouseDrag({
            event: e,
            target: t
          }) : t.type === 13 && (t.outsidePosition === "above" || t.outsidePosition === "below") ? this._topBottomDragScrolling.start(t, e) : (this._topBottomDragScrolling.stop(), this._dispatchMouse(t, !0, 1)));
        }
        start(e, t, n) {
          this._lastMouseEvent = t, this._mouseState.setStartedOnLineNumbers(e === 3), this._mouseState.setStartButtons(t), this._mouseState.setModifiers(t);
          const i = this._findMousePosition(t, !0);
          if (!i || !i.position) return;
          this._mouseState.trySetCount(t.detail, i.position), t.detail = this._mouseState.count;
          const r = this._context.configuration.options;
          if (!r.get(96) && r.get(35) && !r.get(22) && !this._mouseState.altKey && t.detail < 2 && !this._isActive && !this._currentSelection.isEmpty() && i.type === 6 && i.position && this._currentSelection.containsPosition(i.position)) {
            this._mouseState.isDragAndDrop = !0, this._isActive = !0, this._mouseMoveMonitor.startMonitoring(this._viewHelper.viewLinesDomNode, n, t.buttons, s => this._onMouseDownThenMove(s), s => {
              const o = this._findMousePosition(this._lastMouseEvent, !1);
              CV(s) ? this._viewController.emitMouseDropCanceled() : this._viewController.emitMouseDrop({
                event: this._lastMouseEvent,
                target: o ? this._createMouseTarget(this._lastMouseEvent, !0) : null
              }), this._stop();
            });
            return;
          }
          this._mouseState.isDragAndDrop = !1, this._dispatchMouse(i, t.shiftKey, 1), this._isActive || (this._isActive = !0, this._mouseMoveMonitor.startMonitoring(this._viewHelper.viewLinesDomNode, n, t.buttons, s => this._onMouseDownThenMove(s), () => this._stop()));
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
        onCursorStateChanged(e) {
          this._currentSelection = e.selections[0];
        }
        _getPositionOutsideEditor(e) {
          const t = e.editorPos,
            n = this._context.viewModel,
            i = this._context.viewLayout,
            r = this._getMouseColumn(e);
          if (e.posy < t.y) {
            const o = t.y - e.posy,
              a = Math.max(i.getCurrentScrollTop() - o, 0),
              c = NCi.getZoneAtCoord(this._context, a);
            if (c) {
              const u = this._helpPositionJumpOverViewZone(c);
              if (u) return g$.createOutsideEditor(r, u, "above", o);
            }
            const l = i.getLineNumberAtVerticalOffset(a);
            return g$.createOutsideEditor(r, new Yn(l, 1), "above", o);
          }
          if (e.posy > t.y + t.height) {
            const o = e.posy - t.y - t.height,
              a = i.getCurrentScrollTop() + e.relativePos.y,
              c = NCi.getZoneAtCoord(this._context, a);
            if (c) {
              const u = this._helpPositionJumpOverViewZone(c);
              if (u) return g$.createOutsideEditor(r, u, "below", o);
            }
            const l = i.getLineNumberAtVerticalOffset(a);
            return g$.createOutsideEditor(r, new Yn(l, n.getLineMaxColumn(l)), "below", o);
          }
          const s = i.getLineNumberAtVerticalOffset(i.getCurrentScrollTop() + e.relativePos.y);
          if (e.posx < t.x) {
            const o = t.x - e.posx;
            return g$.createOutsideEditor(r, new Yn(s, 1), "left", o);
          }
          if (e.posx > t.x + t.width) {
            const o = e.posx - t.x - t.width;
            return g$.createOutsideEditor(r, new Yn(s, n.getLineMaxColumn(s)), "right", o);
          }
          return null;
        }
        _findMousePosition(e, t) {
          const n = this._getPositionOutsideEditor(e);
          if (n) return n;
          const i = this._createMouseTarget(e, t);
          if (!i.position) return null;
          if (i.type === 8 || i.type === 5) {
            const s = this._helpPositionJumpOverViewZone(i.detail);
            if (s) return g$.createViewZone(i.type, i.element, i.mouseColumn, s, i.detail);
          }
          return i;
        }
        _helpPositionJumpOverViewZone(e) {
          const t = new Yn(this._currentSelection.selectionStartLineNumber, this._currentSelection.selectionStartColumn),
            n = e.positionBefore,
            i = e.positionAfter;
          return n && i ? n.isBefore(t) ? n : i : null;
        }
        _dispatchMouse(e, t, n) {
          e.position && this._viewController.dispatchMouse({
            position: e.position,
            mouseColumn: e.mouseColumn,
            startedOnLineNumbers: this._mouseState.startedOnLineNumbers,
            revealType: n,
            inSelectionMode: t,
            mouseDownCount: this._mouseState.count,
            altKey: this._mouseState.altKey,
            ctrlKey: this._mouseState.ctrlKey,
            metaKey: this._mouseState.metaKey,
            shiftKey: this._mouseState.shiftKey,
            leftButton: this._mouseState.leftButton,
            middleButton: this._mouseState.middleButton,
            onInjectedText: e.type === 6 && e.detail.injectedText !== null
          });
        }
      }, MXc = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._context = e, this._viewHelper = t, this._mouseTargetFactory = n, this._dispatchMouse = i, this._operation = null;
        }
        dispose() {
          super.dispose(), this.stop();
        }
        start(e, t) {
          this._operation ? this._operation.setPosition(e, t) : this._operation = new DXc(this._context, this._viewHelper, this._mouseTargetFactory, this._dispatchMouse, e, t);
        }
        stop() {
          this._operation && (this._operation.dispose(), this._operation = null);
        }
      }, DXc = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._context = e, this._viewHelper = t, this._mouseTargetFactory = n, this._dispatchMouse = i, this._animationFrameDisposable = this._register(new on()), this._position = r, this._mouseEvent = s, this._lastTime = Date.now(), this._animationFrameDisposable.value = E_(Ii(s.browserEvent), () => this._execute());
        }
        dispose() {
          this._animationFrameDisposable.clear(), super.dispose();
        }
        setPosition(e, t) {
          this._position = e, this._mouseEvent = t;
        }
        _tick() {
          const e = Date.now(),
            t = e - this._lastTime;
          return this._lastTime = e, t;
        }
        _getScrollSpeed() {
          const e = this._context.configuration.options.get(68),
            t = this._context.configuration.options.get(151).height / e,
            n = this._position.outsideDistance / e;
          return n <= 1.5 ? Math.max(30, t * (1 + n)) : n <= 3 ? Math.max(60, t * (2 + n)) : Math.max(200, t * (7 + n));
        }
        _execute() {
          const e = this._context.configuration.options.get(68),
            t = this._getScrollSpeed(),
            n = this._tick(),
            i = t * (n / 1e3) * e,
            r = this._position.outsidePosition === "above" ? -i : i;
          this._context.viewModel.viewLayout.deltaScrollNow(0, r), this._viewHelper.renderNow();
          const s = this._context.viewLayout.getLinesViewportData(),
            o = this._position.outsidePosition === "above" ? s.startLineNumber : s.endLineNumber;
          let a;
          {
            const c = Qcs(this._viewHelper.viewDomNode),
              l = this._context.configuration.options.get(151).horizontalScrollbarHeight,
              u = new tSn(this._mouseEvent.pos.x, c.y + c.height - l - .1),
              h = Jcs(this._viewHelper.viewDomNode, c, u);
            a = this._mouseTargetFactory.createMouseTarget(this._viewHelper.getLastRenderData(), c, u, h, null);
          }
          (!a.position || a.position.lineNumber !== o) && (this._position.outsidePosition === "above" ? a = g$.createOutsideEditor(this._position.mouseColumn, new Yn(o, 1), "above", this._position.outsideDistance) : a = g$.createOutsideEditor(this._position.mouseColumn, new Yn(o, this._context.viewModel.getLineMaxColumn(o)), "below", this._position.outsideDistance)), this._dispatchMouse(a, !0, 2), this._animationFrameDisposable.value = E_(Ii(a.element), () => this._execute());
        }
      }, kls = class hYm {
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
        setModifiers(t) {
          this._altKey = t.altKey, this._ctrlKey = t.ctrlKey, this._metaKey = t.metaKey, this._shiftKey = t.shiftKey;
        }
        setStartButtons(t) {
          this._leftButton = t.leftButton, this._middleButton = t.middleButton;
        }
        setStartedOnLineNumbers(t) {
          this._startedOnLineNumbers = t;
        }
        trySetCount(t, n) {
          const i = new Date().getTime();
          i - this._lastSetMouseDownCountTime > hYm.CLEAR_MOUSE_DOWN_COUNT_TIME && (t = 1), this._lastSetMouseDownCountTime = i, t > this._lastMouseDownCount + 1 && (t = this._lastMouseDownCount + 1), this._lastMouseDownPosition && this._lastMouseDownPosition.equals(n) ? this._lastMouseDownPositionEqualCount++ : this._lastMouseDownPositionEqualCount = 1, this._lastMouseDownPosition = n, this._lastMouseDownCount = Math.min(t, this._lastMouseDownPositionEqualCount);
        }
      }, kls.CLEAR_MOUSE_DOWN_COUNT_TIME = 400, PXc = kls;
    }
  }),
  _p,
  f$ = W({
    "event.js"() {
      "use strict";

      I(), Ct(), _p = class {
        get event() {
          return this.emitter.event;
        }
        constructor(e, t, n) {
          const i = r => this.emitter.fire(r);
          this.emitter = new be({
            onWillAddFirstListener: () => e.addEventListener(t, i, n),
            onDidRemoveLastListener: () => e.removeEventListener(t, i, n)
          });
        }
        dispose() {
          this.emitter.dispose();
        }
      };
    }
  });
function LXc(e, t, n, i) {
  const r = e.getPlainTextToCopy(t, n, Ho),
    s = e.model.getEOL(),
    o = n && t.length === 1 && t[0].isEmpty(),
    a = Array.isArray(r) ? r : null,
    c = Array.isArray(r) ? r.join(s) : r;
  let l,
    u = null;
  if (WCi.forceCopyWithSyntaxHighlighting || i && c.length < 65536) {
    const p = e.getRichTextToCopy(t, n);
    p && (l = p.html, u = p.mode);
  }
  return {
    isFromEmptySelection: o,
    multicursorText: a,
    text: c,
    html: l,
    mode: u
  };
}