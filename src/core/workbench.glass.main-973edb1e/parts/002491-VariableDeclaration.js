var $7l,
  tqg,
  nqg,
  GX,
  fDe,
  JAt,
  iqg,
  IZt,
  rqg,
  sqg,
  tee,
  oqg,
  aqg,
  MTs,
  iLn,
  gDe,
  ZD,
  H7l,
  lqg,
  W7l,
  DTs,
  cqg,
  rLn,
  uqg,
  G7l,
  dqg,
  NTs,
  hqg,
  VOi,
  LTs,
  pqg,
  KOi,
  q7l,
  z7l,
  V7l,
  K7l,
  mqg,
  fqg,
  YOi,
  sLn,
  gqg,
  Y7l,
  oLn,
  X7l,
  XOi,
  eRt,
  OTs,
  vqg,
  Q7l,
  _qg,
  bqg,
  yqg,
  Sqg,
  kqg,
  wqg,
  Cqg,
  Tqg,
  Eqg,
  Iqg,
  Z7l,
  FTs,
  nee = L({
    "core.esm.js"() {
      E(), GOi(), PW0(), $7l = qOi(null), tqg = {
        draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `
      }, nqg = {
        onDragStart(t) {
          let {
            active: e
          } = t;
          return "Picked up draggable item " + e.id + ".";
        },
        onDragOver(t) {
          let {
            active: e,
            over: n
          } = t;
          return n ? "Draggable item " + e.id + " was moved over droppable area " + n.id + "." : "Draggable item " + e.id + " is no longer over a droppable area.";
        },
        onDragEnd(t) {
          let {
            active: e,
            over: n
          } = t;
          return n ? "Draggable item " + e.id + " was dropped over droppable area " + n.id : "Draggable item " + e.id + " was dropped.";
        },
        onDragCancel(t) {
          let {
            active: e
          } = t;
          return "Dragging was cancelled. Draggable item " + e.id + " was dropped.";
        }
      }, (function (t) {
        t.DragStart = "dragStart", t.DragMove = "dragMove", t.DragEnd = "dragEnd", t.DragCancel = "dragCancel", t.DragOver = "dragOver", t.RegisterDroppable = "registerDroppable", t.SetDroppableDisabled = "setDroppableDisabled", t.UnregisterDroppable = "unregisterDroppable";
      })(GX || (GX = {})), fDe = Object.freeze({
        x: 0,
        y: 0
      }), JAt = t => {
        let {
          collisionRect: e,
          droppableRects: n,
          droppableContainers: i
        } = t;
        const r = LGg(e, e.left, e.top),
          s = [];
        for (const o of i) {
          const {
              id: a
            } = o,
            l = n.get(a);
          if (l) {
            const c = DGg(LGg(l), r);
            s.push({
              id: a,
              data: {
                droppableContainer: o,
                value: c
              }
            });
          }
        }
        return s.sort(NGg);
      }, iqg = t => {
        let {
          collisionRect: e,
          droppableRects: n,
          droppableContainers: i
        } = t;
        const r = [];
        for (const s of i) {
          const {
              id: o
            } = s,
            a = n.get(o);
          if (a) {
            const l = WW0(a, e);
            l > 0 && r.push({
              id: o,
              data: {
                droppableContainer: s,
                value: l
              }
            });
          }
        }
        return r.sort(jW0);
      }, IZt = t => {
        let {
          droppableContainers: e,
          droppableRects: n,
          pointerCoordinates: i
        } = t;
        if (!i) return [];
        const r = [];
        for (const s of e) {
          const {
              id: o
            } = s,
            a = n.get(o);
          if (a && GW0(i, a)) {
            const c = $W0(a).reduce((d, h) => d + DGg(i, h), 0),
              u = Number((c / 4).toFixed(4));
            r.push({
              id: o,
              data: {
                droppableContainer: s,
                value: u
              }
            });
          }
        }
        return r.sort(NGg);
      }, rqg = zW0(1), sqg = {
        ignoreTransform: !1
      }, (function (t) {
        t[t.Forward = 1] = "Forward", t[t.Backward = -1] = "Backward";
      })(tee || (tee = {})), oqg = {
        x: .2,
        y: .2
      }, aqg = [["x", ["left", "right"], JW0], ["y", ["top", "bottom"], eG0]], MTs = class {
        constructor(t, e) {
          this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
          const n = O7l(e),
            i = GGg(n);
          this.rect = {
            ...t
          }, this.width = t.width, this.height = t.height;
          for (const [r, s, o] of aqg) for (const a of s) Object.defineProperty(this, a, {
            get: () => {
              const l = o(n),
                c = i[r] - l;
              return this.rect[a] + c;
            },
            enumerable: !0
          });
          Object.defineProperty(this, "rect", {
            enumerable: !1
          });
        }
      }, iLn = class {
        constructor(t) {
          this.target = void 0, this.listeners = [], this.removeAll = () => {
            this.listeners.forEach(e => {
              var n;
              return (n = this.target) == null ? void 0 : n.removeEventListener(...e);
            });
          }, this.target = t;
        }
        add(t, e, n) {
          var i;
          (i = this.target) == null || i.addEventListener(t, e, n), this.listeners.push([t, e, n]);
        }
      }, (function (t) {
        t.Click = "click", t.DragStart = "dragstart", t.Keydown = "keydown", t.ContextMenu = "contextmenu", t.Resize = "resize", t.SelectionChange = "selectionchange", t.VisibilityChange = "visibilitychange";
      })(gDe || (gDe = {})), (function (t) {
        t.Space = "Space", t.Down = "ArrowDown", t.Right = "ArrowRight", t.Left = "ArrowLeft", t.Up = "ArrowUp", t.Esc = "Escape", t.Enter = "Enter", t.Tab = "Tab";
      })(ZD || (ZD = {})), H7l = {
        start: [ZD.Space, ZD.Enter],
        cancel: [ZD.Esc],
        end: [ZD.Space, ZD.Enter, ZD.Tab]
      }, lqg = (t, e) => {
        let {
          currentCoordinates: n
        } = e;
        switch (t.code) {
          case ZD.Right:
            return {
              ...n,
              x: n.x + 25
            };
          case ZD.Left:
            return {
              ...n,
              x: n.x - 25
            };
          case ZD.Down:
            return {
              ...n,
              y: n.y + 25
            };
          case ZD.Up:
            return {
              ...n,
              y: n.y - 25
            };
        }
      }, W7l = class {
        constructor(t) {
          this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = t;
          const {
            event: {
              target: e
            }
          } = t;
          this.props = t, this.listeners = new iLn(eLn(e)), this.windowListeners = new iLn(wme(e)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
        }
        attach() {
          this.handleStart(), this.windowListeners.add(gDe.Resize, this.handleCancel), this.windowListeners.add(gDe.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(gDe.Keydown, this.handleKeyDown));
        }
        handleStart() {
          const {
              activeNode: t,
              onStart: e
            } = this.props,
            n = t.node.current;
          n && qGg(n), e(fDe);
        }
        handleKeyDown(t) {
          if (ITs(t)) {
            const {
                active: e,
                context: n,
                options: i
              } = this.props,
              {
                keyboardCodes: r = H7l,
                coordinateGetter: s = lqg,
                scrollBehavior: o = "smooth"
              } = i,
              {
                code: a
              } = t;
            if (r.end.includes(a)) {
              this.handleEnd(t);
              return;
            }
            if (r.cancel.includes(a)) {
              this.handleCancel(t);
              return;
            }
            const {
                collisionRect: l
              } = n.current,
              c = l ? {
                x: l.left,
                y: l.top
              } : fDe;
            this.referenceCoordinates || (this.referenceCoordinates = c);
            const u = s(t, {
              active: e,
              context: n.current,
              currentCoordinates: c
            });
            if (u) {
              const d = WOi(u, c),
                h = {
                  x: 0,
                  y: 0
                },
                {
                  scrollableAncestors: p
                } = n.current;
              for (const f of p) {
                const g = t.code,
                  {
                    isTop: _,
                    isRight: b,
                    isLeft: y,
                    isBottom: S,
                    maxScroll: k,
                    minScroll: w
                  } = WGg(f),
                  T = ZW0(f),
                  I = {
                    x: Math.min(g === ZD.Right ? T.right - T.width / 2 : T.right, Math.max(g === ZD.Right ? T.left : T.left + T.width / 2, u.x)),
                    y: Math.min(g === ZD.Down ? T.bottom - T.height / 2 : T.bottom, Math.max(g === ZD.Down ? T.top : T.top + T.height / 2, u.y))
                  },
                  A = g === ZD.Right && !b || g === ZD.Left && !y,
                  P = g === ZD.Down && !S || g === ZD.Up && !_;
                if (A && I.x !== u.x) {
                  const M = f.scrollLeft + d.x,
                    N = g === ZD.Right && M <= k.x || g === ZD.Left && M >= w.x;
                  if (N && !d.y) {
                    f.scrollTo({
                      left: M,
                      behavior: o
                    });
                    return;
                  }
                  N ? h.x = f.scrollLeft - M : h.x = g === ZD.Right ? f.scrollLeft - k.x : f.scrollLeft - w.x, h.x && f.scrollBy({
                    left: -h.x,
                    behavior: o
                  });
                  break;
                } else if (P && I.y !== u.y) {
                  const M = f.scrollTop + d.y,
                    N = g === ZD.Down && M <= k.y || g === ZD.Up && M >= w.y;
                  if (N && !d.x) {
                    f.scrollTo({
                      top: M,
                      behavior: o
                    });
                    return;
                  }
                  N ? h.y = f.scrollTop - M : h.y = g === ZD.Down ? f.scrollTop - k.y : f.scrollTop - w.y, h.y && f.scrollBy({
                    top: -h.y,
                    behavior: o
                  });
                  break;
                }
              }
              this.handleMove(t, wZt(WOi(u, this.referenceCoordinates), h));
            }
          }
        }
        handleMove(t, e) {
          const {
            onMove: n
          } = this.props;
          t.preventDefault(), n(e);
        }
        handleEnd(t) {
          const {
            onEnd: e
          } = this.props;
          t.preventDefault(), this.detach(), e();
        }
        handleCancel(t) {
          const {
            onCancel: e
          } = this.props;
          t.preventDefault(), this.detach(), e();
        }
        detach() {
          this.listeners.removeAll(), this.windowListeners.removeAll();
        }
      }, W7l.activators = [{
        eventName: "onKeyDown",
        handler: (t, e, n) => {
          let {
              keyboardCodes: i = H7l,
              onActivation: r
            } = e,
            {
              active: s
            } = n;
          const {
            code: o
          } = t.nativeEvent;
          if (i.start.includes(o)) {
            const a = s.activatorNode.current;
            return a && t.target !== a ? !1 : (t.preventDefault(), r?.({
              event: t.nativeEvent
            }), !0);
          }
          return !1;
        }
      }], DTs = class {
        constructor(t, e, n) {
          var i;
          n === void 0 && (n = tG0(t.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = t, this.events = e;
          const {
              event: r
            } = t,
            {
              target: s
            } = r;
          this.props = t, this.events = e, this.document = eLn(s), this.documentListeners = new iLn(this.document), this.listeners = new iLn(n), this.windowListeners = new iLn(wme(s)), this.initialCoordinates = (i = tLn(r)) != null ? i : fDe, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
        }
        attach() {
          const {
            events: t,
            props: {
              options: {
                activationConstraint: e,
                bypassActivationConstraint: n
              }
            }
          } = this;
          if (this.listeners.add(t.move.name, this.handleMove, {
            passive: !1
          }), this.listeners.add(t.end.name, this.handleEnd), t.cancel && this.listeners.add(t.cancel.name, this.handleCancel), this.windowListeners.add(gDe.Resize, this.handleCancel), this.windowListeners.add(gDe.DragStart, zGg), this.windowListeners.add(gDe.VisibilityChange, this.handleCancel), this.windowListeners.add(gDe.ContextMenu, zGg), this.documentListeners.add(gDe.Keydown, this.handleKeydown), e) {
            if (n != null && n({
              event: this.props.event,
              activeNode: this.props.activeNode,
              options: this.props.options
            })) return this.handleStart();
            if (KGg(e)) {
              this.timeoutId = setTimeout(this.handleStart, e.delay), this.handlePending(e);
              return;
            }
            if (VGg(e)) {
              this.handlePending(e);
              return;
            }
          }
          this.handleStart();
        }
        detach() {
          this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
        }
        handlePending(t, e) {
          const {
            active: n,
            onPending: i
          } = this.props;
          i(n, t, this.initialCoordinates, e);
        }
        handleStart() {
          const {
              initialCoordinates: t
            } = this,
            {
              onStart: e
            } = this.props;
          t && (this.activated = !0, this.documentListeners.add(gDe.Click, nG0, {
            capture: !0
          }), this.removeTextSelection(), this.documentListeners.add(gDe.SelectionChange, this.removeTextSelection), e(t));
        }
        handleMove(t) {
          var e;
          const {
              activated: n,
              initialCoordinates: i,
              props: r
            } = this,
            {
              onMove: s,
              options: {
                activationConstraint: o
              }
            } = r;
          if (!i) return;
          const a = (e = tLn(t)) != null ? e : fDe,
            l = WOi(i, a);
          if (!n && o) {
            if (VGg(o)) {
              if (o.tolerance != null && U7l(l, o.tolerance)) return this.handleCancel();
              if (U7l(l, o.distance)) return this.handleStart();
            }
            if (KGg(o) && U7l(l, o.tolerance)) return this.handleCancel();
            this.handlePending(o, l);
            return;
          }
          t.cancelable && t.preventDefault(), s(a);
        }
        handleEnd() {
          const {
            onAbort: t,
            onEnd: e
          } = this.props;
          this.detach(), this.activated || t(this.props.active), e();
        }
        handleCancel() {
          const {
            onAbort: t,
            onCancel: e
          } = this.props;
          this.detach(), this.activated || t(this.props.active), e();
        }
        handleKeydown(t) {
          t.code === ZD.Esc && this.handleCancel();
        }
        removeTextSelection() {
          var t;
          (t = this.document.getSelection()) == null || t.removeAllRanges();
        }
      }, cqg = {
        cancel: {
          name: "pointercancel"
        },
        move: {
          name: "pointermove"
        },
        end: {
          name: "pointerup"
        }
      }, rLn = class extends DTs {
        constructor(t) {
          const {
              event: e
            } = t,
            n = eLn(e.target);
          super(t, cqg, n);
        }
      }, rLn.activators = [{
        eventName: "onPointerDown",
        handler: (t, e) => {
          let {
              nativeEvent: n
            } = t,
            {
              onActivation: i
            } = e;
          return !n.isPrimary || n.button !== 0 ? !1 : (i?.({
            event: n
          }), !0);
        }
      }], uqg = {
        move: {
          name: "mousemove"
        },
        end: {
          name: "mouseup"
        }
      }, (function (t) {
        t[t.RightClick = 2] = "RightClick";
      })(G7l || (G7l = {})), dqg = class extends DTs {
        constructor(t) {
          super(t, uqg, eLn(t.event.target));
        }
      }, dqg.activators = [{
        eventName: "onMouseDown",
        handler: (t, e) => {
          let {
              nativeEvent: n
            } = t,
            {
              onActivation: i
            } = e;
          return n.button === G7l.RightClick ? !1 : (i?.({
            event: n
          }), !0);
        }
      }], NTs = {
        cancel: {
          name: "touchcancel"
        },
        move: {
          name: "touchmove"
        },
        end: {
          name: "touchend"
        }
      }, hqg = class extends DTs {
        constructor(t) {
          super(t, NTs);
        }
        static setup() {
          return window.addEventListener(NTs.move.name, t, {
            capture: !1,
            passive: !1
          }), function () {
            window.removeEventListener(NTs.move.name, t);
          };
          function t() {}
        }
      }, hqg.activators = [{
        eventName: "onTouchStart",
        handler: (t, e) => {
          let {
              nativeEvent: n
            } = t,
            {
              onActivation: i
            } = e;
          const {
            touches: r
          } = n;
          return r.length > 1 ? !1 : (i?.({
            event: n
          }), !0);
        }
      }], (function (t) {
        t[t.Pointer = 0] = "Pointer", t[t.DraggableRect = 1] = "DraggableRect";
      })(VOi || (VOi = {})), (function (t) {
        t[t.TreeOrder = 0] = "TreeOrder", t[t.ReversedTreeOrder = 1] = "ReversedTreeOrder";
      })(LTs || (LTs = {})), pqg = {
        x: {
          [tee.Backward]: !1,
          [tee.Forward]: !1
        },
        y: {
          [tee.Backward]: !1,
          [tee.Forward]: !1
        }
      }, (function (t) {
        t[t.Always = 0] = "Always", t[t.BeforeDragging = 1] = "BeforeDragging", t[t.WhileDragging = 2] = "WhileDragging";
      })(KOi || (KOi = {})), (function (t) {
        t.Optimized = "optimized";
      })(q7l || (q7l = {})), z7l = new Map(), V7l = [], K7l = [], mqg = [{
        sensor: rLn,
        options: {}
      }, {
        sensor: W7l,
        options: {}
      }], fqg = {
        current: {}
      }, YOi = {
        draggable: {
          measure: BGg
        },
        droppable: {
          measure: BGg,
          strategy: KOi.WhileDragging,
          frequency: q7l.Optimized
        },
        dragOverlay: {
          measure: nLn
        }
      }, sLn = class extends Map {
        get(t) {
          var e;
          return t != null && (e = super.get(t)) != null ? e : void 0;
        }
        toArray() {
          return Array.from(this.values());
        }
        getEnabled() {
          return this.toArray().filter(t => {
            let {
              disabled: e
            } = t;
            return !e;
          });
        }
        getNodeFor(t) {
          var e, n;
          return (e = (n = this.get(t)) == null ? void 0 : n.node.current) != null ? e : void 0;
        }
      }, gqg = {
        activatorEvent: null,
        active: null,
        activeNode: null,
        activeNodeRect: null,
        collisions: null,
        containerNodeRect: null,
        draggableNodes: new Map(),
        droppableRects: new Map(),
        droppableContainers: new sLn(),
        over: null,
        dragOverlay: {
          nodeRef: {
            current: null
          },
          rect: null,
          setRef: RTs
        },
        scrollableAncestors: [],
        scrollableAncestorRects: [],
        measuringConfiguration: YOi,
        measureDroppableContainers: RTs,
        windowRect: null,
        measuringScheduled: !1
      }, Y7l = {
        activatorEvent: null,
        activators: [],
        active: null,
        activeNodeRect: null,
        ariaDescribedById: {
          draggable: ""
        },
        dispatch: RTs,
        draggableNodes: new Map(),
        over: null,
        measureDroppableContainers: RTs
      }, oLn = qOi(Y7l), X7l = qOi(gqg), XOi = qOi({
        ...fDe,
        scaleX: 1,
        scaleY: 1
      }), (function (t) {
        t[t.Uninitialized = 0] = "Uninitialized", t[t.Initializing = 1] = "Initializing", t[t.Initialized = 2] = "Initialized";
      })(eRt || (eRt = {})), OTs = MW0(function (e) {
        var n, i, r, s;
        let {
          id: o,
          accessibility: a,
          autoScroll: l = !0,
          children: c,
          sensors: u = mqg,
          collisionDetection: d = iqg,
          measuring: h,
          modifiers: p,
          ...f
        } = e;
        const g = DW0(bG0, void 0, _G0),
          [_, b] = g,
          [y, S] = FW0(),
          [k, w] = qTe(eRt.Uninitialized),
          T = k === eRt.Initialized,
          {
            draggable: {
              active: I,
              nodes: A,
              translate: P
            },
            droppable: {
              containers: M
            }
          } = _,
          N = I != null ? A.get(I) : null,
          O = Xie({
            initial: null,
            translated: null
          }),
          U = XV(() => {
            var ct;
            return I != null ? {
              id: I,
              data: (ct = N?.data) != null ? ct : fqg,
              rect: O
            } : null;
          }, [I, N]),
          j = Xie(null),
          [$, H] = qTe(null),
          [W, z] = qTe(null),
          K = UOi(f, Object.values(f)),
          G = $Oi("DndDescribedBy", o),
          Y = XV(() => M.getEnabled(), [M]),
          Q = SG0(h),
          {
            droppableRects: X,
            measureDroppableContainers: ee,
            measuringScheduled: te
          } = aG0(Y, {
            dragging: T,
            dependencies: [P.x, P.y],
            config: Q.droppable
          }),
          ie = sG0(A, I),
          re = XV(() => W ? tLn(W) : null, [W]),
          se = ze(),
          oe = lG0(ie, Q.draggable.measure);
        kG0({
          activeNode: I != null ? A.get(I) : null,
          config: se.layoutShiftCompensation,
          initialRect: oe,
          measure: Q.draggable.measure
        });
        const le = YGg(ie, Q.draggable.measure, oe),
          ce = YGg(ie ? ie.parentElement : null),
          ae = Xie({
            activatorEvent: null,
            active: null,
            activeNode: ie,
            collisionRect: null,
            collisions: null,
            droppableRects: X,
            draggableNodes: A,
            draggingNode: null,
            draggingNodeRect: null,
            droppableContainers: M,
            over: null,
            scrollableAncestors: [],
            scrollAdjustedTranslate: null
          }),
          de = M.getNodeFor((n = ae.current.over) == null ? void 0 : n.id),
          ue = vG0({
            measure: Q.dragOverlay.measure
          }),
          pe = (i = ue.nodeRef.current) != null ? i : ie,
          me = T ? (r = ue.rect) != null ? r : le : null,
          fe = !!(ue.nodeRef.current && ue.rect),
          be = dG0(fe ? null : le),
          ge = QGg(pe ? wme(pe) : null),
          _e = hG0(T ? de ?? ie : null),
          Ee = gG0(_e),
          ye = JGg(p, {
            transform: {
              x: P.x - be.x,
              y: P.y - be.y,
              scaleX: 1,
              scaleY: 1
            },
            activatorEvent: W,
            active: U,
            activeNodeRect: le,
            containerNodeRect: ce,
            draggingNodeRect: me,
            over: ae.current.over,
            overlayNodeRect: ue.rect,
            scrollableAncestors: _e,
            scrollableAncestorRects: Ee,
            windowRect: ge
          }),
          Te = re ? wZt(re, P) : null,
          Ce = pG0(_e),
          De = XGg(Ce),
          Re = XGg(Ce, [le]),
          Me = wZt(ye, De),
          Fe = me ? rqg(me, ye) : null,
          we = U && Fe ? d({
            active: U,
            collisionRect: Fe,
            droppableRects: X,
            droppableContainers: Y,
            pointerCoordinates: Te
          }) : null,
          $e = HW0(we, "id"),
          [Le, qe] = qTe(null),
          Ue = fe ? ye : wZt(ye, Re),
          Pe = qW0(Ue, (s = Le?.rect) != null ? s : null, le),
          Oe = Xie(null),
          Je = bBe((ct, ht) => {
            let {
              sensor: xe,
              options: lt
            } = ht;
            if (j.current == null) return;
            const He = A.get(j.current);
            if (!He) return;
            const Ne = ct.nativeEvent,
              tt = new xe({
                active: j.current,
                activeNode: He,
                event: Ne,
                options: lt,
                context: ae,
                onAbort(gt) {
                  if (!A.get(gt)) return;
                  const {
                      onDragAbort: mt
                    } = K.current,
                    bt = {
                      id: gt
                    };
                  mt?.(bt), y({
                    type: "onDragAbort",
                    event: bt
                  });
                },
                onPending(gt, pt, mt, bt) {
                  if (!A.get(gt)) return;
                  const {
                      onDragPending: Et
                    } = K.current,
                    Tt = {
                      id: gt,
                      constraint: pt,
                      initialCoordinates: mt,
                      offset: bt
                    };
                  Et?.(Tt), y({
                    type: "onDragPending",
                    event: Tt
                  });
                },
                onStart(gt) {
                  const pt = j.current;
                  if (pt == null) return;
                  const mt = A.get(pt);
                  if (!mt) return;
                  const {
                      onDragStart: bt
                    } = K.current,
                    It = {
                      activatorEvent: Ne,
                      active: {
                        id: pt,
                        data: mt.data,
                        rect: O
                      }
                    };
                  ATs(() => {
                    bt?.(It), w(eRt.Initializing), b({
                      type: GX.DragStart,
                      initialCoordinates: gt,
                      active: pt
                    }), y({
                      type: "onDragStart",
                      event: It
                    }), H(Oe.current), z(Ne);
                  });
                },
                onMove(gt) {
                  b({
                    type: GX.DragMove,
                    coordinates: gt
                  });
                },
                onEnd: ot(GX.DragEnd),
                onCancel: ot(GX.DragCancel)
              });
            Oe.current = tt;
            function ot(gt) {
              return async function () {
                const {
                  active: mt,
                  collisions: bt,
                  over: It,
                  scrollAdjustedTranslate: Et
                } = ae.current;
                let Tt = null;
                if (mt && Et) {
                  const {
                    cancelDrop: Gt
                  } = K.current;
                  Tt = {
                    activatorEvent: Ne,
                    active: mt,
                    collisions: bt,
                    delta: Et,
                    over: It
                  }, gt === GX.DragEnd && typeof Gt == "function" && (await Promise.resolve(Gt(Tt))) && (gt = GX.DragCancel);
                }
                j.current = null, ATs(() => {
                  b({
                    type: gt
                  }), w(eRt.Uninitialized), qe(null), H(null), z(null), Oe.current = null;
                  const Gt = gt === GX.DragEnd ? "onDragEnd" : "onDragCancel";
                  if (Tt) {
                    const jt = K.current[Gt];
                    jt?.(Tt), y({
                      type: Gt,
                      event: Tt
                    });
                  }
                });
              };
            }
          }, [A]),
          it = bBe((ct, ht) => (xe, lt) => {
            const He = xe.nativeEvent,
              Ne = A.get(lt);
            if (j.current !== null || !Ne || He.dndKit || He.defaultPrevented) return;
            const tt = {
              active: Ne
            };
            ct(xe, ht.options, tt) === !0 && (He.dndKit = {
              capturedBy: ht.sensor
            }, j.current = lt, Je(xe, ht));
          }, [A, Je]),
          rt = oG0(u, it);
        mG0(u), mDe(() => {
          le && k === eRt.Initializing && w(eRt.Initialized);
        }, [le, k]), YV(() => {
          const {
              onDragMove: ct
            } = K.current,
            {
              active: ht,
              activatorEvent: xe,
              collisions: lt,
              over: He
            } = ae.current;
          if (!ht || !xe) return;
          const Ne = {
            active: ht,
            activatorEvent: xe,
            collisions: lt,
            delta: {
              x: Me.x,
              y: Me.y
            },
            over: He
          };
          ATs(() => {
            ct?.(Ne), y({
              type: "onDragMove",
              event: Ne
            });
          });
        }, [Me.x, Me.y]), YV(() => {
          const {
            active: ct,
            activatorEvent: ht,
            collisions: xe,
            droppableContainers: lt,
            scrollAdjustedTranslate: He
          } = ae.current;
          if (!ct || j.current == null || !ht || !He) return;
          const {
              onDragOver: Ne
            } = K.current,
            tt = lt.get($e),
            ot = tt && tt.rect.current ? {
              id: tt.id,
              rect: tt.rect.current,
              data: tt.data,
              disabled: tt.disabled
            } : null,
            gt = {
              active: ct,
              activatorEvent: ht,
              collisions: xe,
              delta: {
                x: He.x,
                y: He.y
              },
              over: ot
            };
          ATs(() => {
            qe(ot), Ne?.(gt), y({
              type: "onDragOver",
              event: gt
            });
          });
        }, [$e]), mDe(() => {
          ae.current = {
            activatorEvent: W,
            active: U,
            activeNode: ie,
            collisionRect: Fe,
            collisions: we,
            droppableRects: X,
            draggableNodes: A,
            draggingNode: pe,
            draggingNodeRect: me,
            droppableContainers: M,
            over: Le,
            scrollableAncestors: _e,
            scrollAdjustedTranslate: Me
          }, O.current = {
            initial: me,
            translated: Fe
          };
        }, [U, ie, we, Fe, A, pe, me, X, M, Le, _e, Me]), iG0({
          ...se,
          delta: P,
          draggingRect: Fe,
          pointerCoordinates: Te,
          scrollableAncestors: _e,
          scrollableAncestorRects: Ee
        });
        const Ke = XV(() => ({
            active: U,
            activeNode: ie,
            activeNodeRect: le,
            activatorEvent: W,
            collisions: we,
            containerNodeRect: ce,
            dragOverlay: ue,
            draggableNodes: A,
            droppableContainers: M,
            droppableRects: X,
            over: Le,
            measureDroppableContainers: ee,
            scrollableAncestors: _e,
            scrollableAncestorRects: Ee,
            measuringConfiguration: Q,
            measuringScheduled: te,
            windowRect: ge
          }), [U, ie, le, W, we, ce, ue, A, M, X, Le, ee, _e, Ee, Q, te, ge]),
          nt = XV(() => ({
            activatorEvent: W,
            activators: rt,
            active: U,
            activeNodeRect: le,
            ariaDescribedById: {
              draggable: G
            },
            dispatch: b,
            draggableNodes: A,
            over: Le,
            measureDroppableContainers: ee
          }), [W, rt, U, le, b, G, A, Le, ee]);
        return WX.createElement($7l.Provider, {
          value: S
        }, WX.createElement(oLn.Provider, {
          value: nt
        }, WX.createElement(X7l.Provider, {
          value: Ke
        }, WX.createElement(XOi.Provider, {
          value: Pe
        }, c)), WX.createElement(yG0, {
          disabled: a?.restoreFocus === !1
        })), WX.createElement(BW0, {
          ...a,
          hiddenTextDescribedById: G
        }));
        function ze() {
          const ct = $?.autoScrollEnabled === !1,
            ht = typeof l == "object" ? l.enabled === !1 : l === !1,
            xe = T && !ct && !ht;
          return typeof l == "object" ? {
            ...l,
            enabled: xe
          } : {
            enabled: xe
          };
        }
      }), vqg = qOi(null), Q7l = "button", _qg = "Draggable", bqg = "Droppable", yqg = {
        timeout: 25
      }, Sqg = {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1
      }, kqg = {
        position: "fixed",
        touchAction: "none"
      }, wqg = t => ITs(t) ? "transform 250ms ease" : void 0, Cqg = LW0((t, e) => {
        let {
          as: n,
          activatorEvent: i,
          adjustScale: r,
          children: s,
          className: o,
          rect: a,
          style: l,
          transform: c,
          transition: u = wqg
        } = t;
        if (!a) return null;
        const d = r ? c : {
            ...c,
            scaleX: 1,
            scaleY: 1
          },
          h = {
            ...kqg,
            width: a.width,
            height: a.height,
            top: a.top,
            left: a.left,
            transform: gut.Transform.toString(d),
            transformOrigin: r && i ? UW0(i, a) : void 0,
            transition: typeof u == "function" ? u(i) : u,
            ...l
          };
        return WX.createElement(n, {
          className: o,
          style: h,
          ref: e
        }, s);
      }), Tqg = t => e => {
        let {
          active: n,
          dragOverlay: i
        } = e;
        const r = {},
          {
            styles: s,
            className: o
          } = t;
        if (s != null && s.active) for (const [a, l] of Object.entries(s.active)) l !== void 0 && (r[a] = n.node.style.getPropertyValue(a), n.node.style.setProperty(a, l));
        if (s != null && s.dragOverlay) for (const [a, l] of Object.entries(s.dragOverlay)) l !== void 0 && i.node.style.setProperty(a, l);
        return o != null && o.active && n.node.classList.add(o.active), o != null && o.dragOverlay && i.node.classList.add(o.dragOverlay), function () {
          for (const [l, c] of Object.entries(r)) n.node.style.setProperty(l, c);
          o != null && o.active && n.node.classList.remove(o.active);
        };
      }, Eqg = t => {
        let {
          transform: {
            initial: e,
            final: n
          }
        } = t;
        return [{
          transform: gut.Transform.toString(e)
        }, {
          transform: gut.Transform.toString(n)
        }];
      }, Iqg = {
        duration: 250,
        easing: "ease",
        keyframes: Eqg,
        sideEffects: Tqg({
          styles: {
            active: {
              opacity: "0"
            }
          }
        })
      }, Z7l = 0, FTs = WX.memo(t => {
        let {
          adjustScale: e = !1,
          children: n,
          dropAnimation: i,
          style: r,
          transition: s,
          modifiers: o,
          wrapperElement: a = "div",
          className: l,
          zIndex: c = 999
        } = t;
        const {
            activatorEvent: u,
            active: d,
            activeNodeRect: h,
            containerNodeRect: p,
            draggableNodes: f,
            droppableContainers: g,
            dragOverlay: _,
            over: b,
            measuringConfiguration: y,
            scrollableAncestors: S,
            scrollableAncestorRects: k,
            windowRect: w
          } = eqg(),
          T = CZt(XOi),
          I = IG0(d?.id),
          A = JGg(o, {
            activatorEvent: u,
            active: d,
            activeNodeRect: h,
            containerNodeRect: p,
            draggingNodeRect: _.rect,
            over: b,
            overlayNodeRect: _.rect,
            scrollableAncestors: S,
            scrollableAncestorRects: k,
            transform: T,
            windowRect: w
          }),
          P = j7l(h),
          M = TG0({
            config: i,
            draggableNodes: f,
            droppableContainers: g,
            measuringConfiguration: y
          }),
          N = P ? _.setRef : void 0;
        return WX.createElement(CG0, null, WX.createElement(wG0, {
          animation: M
        }, d && I ? WX.createElement(Cqg, {
          key: I,
          id: d.id,
          ref: N,
          as: a,
          activatorEvent: u,
          adjustScale: e,
          className: l,
          transition: s,
          rect: P,
          style: {
            zIndex: c,
            ...r
          },
          transform: A
        }, n) : null));
      });
    }
  });