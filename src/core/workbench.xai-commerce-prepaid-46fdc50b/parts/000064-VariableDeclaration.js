var I6 = a(({
    children: e,
    custom: t,
    initial: r = !0,
    onExitComplete: o,
    presenceAffectsLayout: n = !0,
    mode: i = "sync",
    propagate: c = !1,
    anchorX: s = "left",
    anchorY: m = "top",
    root: l
  }) => {
    const [u, d] = oS(c),
      p = VW(() => nS(e), [e]),
      h = c && !u ? [] : p.map(th),
      f = kx(!0),
      g = kx(p),
      x = ci(() => new Map()),
      v = kx(new Set()),
      [w, y] = sI(p),
      [b, C] = sI(p);
    ks(() => {
      c && !u && !b.length && d?.();
    }, [u, c, b.length, d]), ks(() => {
      f.current = !1, g.current = p;
      for (let S = 0; S < b.length; S++) {
        const T = th(b[S]);
        h.includes(T) ? (x.delete(T), v.current.delete(T)) : x.get(T) !== !0 && x.set(T, !1);
      }
    }, [b, h.length, h.join("-")]);
    const I = [];
    if (p !== w) {
      let S = [...p],
        T = 0;
      for (const k of b) {
        const A = h.indexOf(th(k));
        A === -1 ? (S.splice(T++, 0, k), I.push(k)) : T = A + I.length + 1;
      }
      return i === "wait" && I.length && (S = I), C(nS(S)), y(p), null;
    }
    const {
      forceRender: E
    } = BW(By);
    return cI(FW, {
      children: b.map(S => {
        const T = th(S),
          k = c && !u ? !1 : p === b || h.includes(T),
          A = a(() => {
            if (v.current.has(T)) return;
            if (x.has(T)) v.current.add(T), x.set(T, !0);else return;
            let M = !0;
            x.forEach(R => {
              R || (M = !1);
            }), M && (E?.(), C(g.current), c && d?.(), o && o());
          }, "onExit");
        return cI(Ate, {
          isPresent: k,
          initial: !f.current || r ? void 0 : !1,
          custom: t,
          presenceAffectsLayout: n,
          mode: i,
          root: l,
          onExitComplete: k ? void 0 : A,
          anchorX: s,
          anchorY: m,
          children: S
        }, T);
      })
    });
  }, "AnimatePresence"),
  T6 = a$({
    strict: !1
  }),
  R6 = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
  },
  A6 = !1;
function P6() {
  if (A6) return;
  const e = {};
  for (const t in R6) e[t] = {
    isEnabled: a(r => R6[t].some(o => !!r[o]), "isEnabled")
  };
  b2(e), A6 = !0;
}
a(P6, "initFeatureDefinitions");
function aS() {
  return P6(), LB();
}
a(aS, "getInitializedFeatureDefinitions");
function N6(e) {
  const t = aS();
  for (const r in e) t[r] = {
    ...t[r],
    ...e[r]
  };
  b2(t);
}
a(N6, "loadFeatures");
var rh = m$({});
function M6(e, t) {
  if (zl(e)) {
    const {
      initial: r,
      animate: o
    } = e;
    return {
      initial: r === !1 || Vs(r) ? r : void 0,
      animate: Vs(o) ? o : void 0
    };
  }
  return e.inherit !== !1 ? t : {};
}
a(M6, "getCurrentTreeVariants");
function _6(e) {
  const {
    initial: t,
    animate: r
  } = M6(e, l$(rh));
  return u$(() => ({
    initial: t,
    animate: r
  }), [iS(t), iS(r)]);
}
a(_6, "useCreateMotionContext");
function iS(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
a(iS, "variantLabelsAsDependency");
var cS = a(() => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
}), "createHtmlRenderState");
function sS(e, t, r) {
  for (const o in t) !Er(t[o]) && !C2(o, r) && (e[o] = t[o]);
}
a(sS, "copyRawValuesOnly");
function O6({
  transformTemplate: e
}, t) {
  return h$(() => {
    const r = cS();
    return Ff(r, t, e), Object.assign({}, r.vars, r.style);
  }, [t]);
}
a(O6, "useInitialMotionValues");
function D6(e, t) {
  const r = e.style || {},
    o = {};
  return sS(o, r, e), Object.assign(o, O6(e, t)), o;
}
a(D6, "useStyle");
function L6(e, t) {
  const r = {},
    o = D6(e, t);
  return e.drag && e.dragListener !== !1 && (r.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (r.tabIndex = 0), r.style = o, r;
}
a(L6, "useHTMLProps");
var F6 = a(() => ({
  ...cS(),
  attrs: {}
}), "createSvgRenderState");
function V6(e, t, r, o) {
  const n = x$(() => {
    const i = F6();
    return J1(i, t, UB(o), e.transformTemplate, e.style), {
      ...i.attrs,
      style: {
        ...i.style
      }
    };
  }, [t]);
  if (e.style) {
    const i = {};
    sS(i, e.style, e), n.style = {
      ...i,
      ...n.style
    };
  }
  return n;
}
a(V6, "useSVGProps");
var Pte = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function $l(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || Pte.has(e);
}
a($l, "isValidMotionProp");
function B6(e, t) {
  return e.startsWith("on") ? !$l(e) : t?.(e) ?? !$l(e);
}
a(B6, "shouldForward");
function U6(e, t, r, o) {
  const n = {};
  for (const i in e) i === "values" && typeof e.values == "object" || Er(e[i]) || (B6(i, o) || r === !0 && $l(i) || !t && !$l(i) || e.draggable && i.startsWith("onDrag")) && (n[i] = e[i]);
  return n;
}
a(U6, "filterProps");
var Nte = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function oh(e) {
  return typeof e != "string" || e.includes("-") ? !1 : !!(Nte.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
a(oh, "isSVGComponent");
function j6(e, t, r, {
  latestValues: o
}, n, i = !1, c, s) {
  const l = (c ?? oh(e) ? V6 : L6)(t, o, n, e),
    u = U6(t, typeof e == "string", i, s),
    d = e !== d$ ? {
      ...u,
      ...l,
      ref: r
    } : {},
    {
      children: p
    } = t,
    h = p$(() => Er(p) ? p.get() : p, [p]);
  return f$(e, {
    ...d,
    children: h
  });
}
a(j6, "useRender");
function H6({
  scrapeMotionValuesFromProps: e,
  createRenderState: t
}, r, o, n) {
  return {
    latestValues: z6(r, o, n, e),
    renderState: t()
  };
}
a(H6, "makeState");
function z6(e, t, r, o) {
  const n = {},
    i = o(e, {});
  for (const p in i) n[p] = Wl(i[p]);
  let {
    initial: c,
    animate: s
  } = e;
  const m = zl(e),
    l = x2(e);
  t && l && !m && e.inherit !== !1 && (c === void 0 && (c = t.initial), s === void 0 && (s = t.animate));
  let u = r ? r.initial === !1 : !1;
  u = u || c === !1;
  const d = u ? s : c;
  if (d && typeof d != "boolean" && !Hl(d)) {
    const p = Array.isArray(d) ? d : [d];
    for (let h = 0; h < p.length; h++) {
      const f = Mf(e, p[h]);
      if (f) {
        const {
          transitionEnd: g,
          transition: x,
          ...v
        } = f;
        for (const w in v) {
          let y = v[w];
          if (Array.isArray(y)) {
            const b = u ? y.length - 1 : 0;
            y = y[b];
          }
          y !== null && (n[w] = y);
        }
        for (const w in g) n[w] = g[w];
      }
    }
  }
  return n;
}
a(z6, "makeLatestValues");
var G6 = a(e => (t, r) => {
    const o = fI(rh),
      n = fI(uf),
      i = a(() => H6(e, t, o, n), "make");
    return r ? i() : ci(i);
  }, "makeUseVisualState"),
  Mte = G6({
    scrapeMotionValuesFromProps: qf,
    createRenderState: cS
  }),
  _te = G6({
    scrapeMotionValuesFromProps: E2,
    createRenderState: F6
  }),
  Ote = Symbol.for("motionComponentSymbol");
function K6(e, t, r) {
  const o = hI(r);
  g$(() => {
    o.current = r;
  });
  const n = hI(null);
  return v$(i => {
    i && e.onMount?.(i), t && (i ? t.mount(i) : t.unmount());
    const c = o.current;
    if (typeof c == "function") {
      if (i) {
        const s = c(i);
        typeof s == "function" && (n.current = s);
      } else n.current ? (n.current(), n.current = null) : c(i);
    } else c && (c.current = i);
  }, [t]);
}
a(K6, "useMotionRef");
var W6 = y$({});
function ic(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
a(ic, "isRefObject");
function $6(e, t, r, o, n, i) {
  const {
      visualElement: c
    } = pm(rh),
    s = pm(T6),
    m = pm(uf),
    l = pm(eh),
    u = l.reducedMotion,
    d = l.skipAnimations,
    p = Bu(null),
    h = Bu(!1);
  o = o || s.renderer, !p.current && o && (p.current = o(e, {
    visualState: t,
    parent: c,
    props: r,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: u,
    skipAnimations: d,
    isSVG: i
  }), h.current && p.current && (p.current.manuallyAnimateOnMount = !0));
  const f = p.current,
    g = pm(W6);
  f && !f.projection && n && (f.type === "html" || f.type === "svg") && Y6(p.current, r, n, g);
  const x = Bu(!1);
  b$(() => {
    f && x.current && f.update(r, m);
  });
  const v = r[HV],
    w = Bu(!!v && typeof window < "u" && !window.MotionHandoffIsComplete?.(v) && window.MotionHasOptimisedAnimation?.(v));
  return ks(() => {
    !h.current || !f || (f.animationState?.animateChanges(), f.enteringChildren = void 0);
  }, []), ks(() => {
    h.current = !0, f && (x.current = !0, window.MotionIsMounted = !0, f.updateFeatures(), f.scheduleRenderMicrotask(), w.current && f.animationState && f.animationState.animateChanges());
  }), w$(() => {
    f && (!w.current && f.animationState && f.animationState.animateChanges(), w.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(v);
    }), w.current = !1), f.enteringChildren = void 0);
  }), f;
}
a($6, "useVisualElement");
function Y6(e, t, r, o) {
  const {
    layoutId: n,
    layout: i,
    drag: c,
    dragConstraints: s,
    layoutScroll: m,
    layoutRoot: l,
    layoutAnchor: u,
    layoutCrossfade: d
  } = t;
  e.projection = new r(e.latestValues, t["data-framer-portal-id"] ? void 0 : mS(e.parent)), e.projection.setOptions({
    layoutId: n,
    layout: i,
    alwaysMeasureLayout: !!c || s && ic(s),
    visualElement: e,
    animationType: typeof i == "string" ? i : "both",
    initialPromotionConfig: o,
    crossfade: d,
    layoutScroll: m,
    layoutRoot: l,
    layoutAnchor: u
  });
}
a(Y6, "createProjectionNode");
function mS(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : mS(e.parent);
}
a(mS, "getClosestProjectingNode");
function nh(e, {
  forwardMotionProps: t = !1,
  type: r
} = {}, o, n) {
  o && N6(o);
  const i = r ? r === "svg" : oh(e),
    c = i ? _te : Mte;
  function s(l, u) {
    let d;
    const p = {
        ...Ix(eh),
        ...l,
        layoutId: X6(l)
      },
      {
        isStatic: h,
        isValidProp: f
      } = p,
      g = _6(l),
      x = c(l, h);
    if (!h && typeof window < "u") {
      q6(p, o);
      const v = Z6(p);
      d = v.MeasureLayout, g.visualElement = $6(e, x, p, n, v.ProjectionNode, i);
    }
    return i$(rh.Provider, {
      value: g,
      children: [d && g.visualElement ? c$(d, {
        visualElement: g.visualElement,
        ...p
      }) : null, j6(e, l, K6(x, g.visualElement, u), x, h, t, i, f)]
    });
  }
  a(s, "MotionDOMComponent"), s.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const m = s$(s);
  return m[Ote] = e, m;
}
a(nh, "createMotionComponent");
function X6({
  layoutId: e
}) {
  const t = Ix(By).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
a(X6, "useLayoutId");
function q6(e, t) {
  const r = Ix(T6).strict;
}
a(q6, "useStrictMode");
function Z6(e) {
  const t = aS(),
    {
      drag: r,
      layout: o
    } = t;
  if (!r && !o) return {};
  const n = {
    ...r,
    ...o
  };
  return {
    MeasureLayout: r?.isEnabled(e) || o?.isEnabled(e) ? n.MeasureLayout : void 0,
    ProjectionNode: n.ProjectionNode
  };
}
a(Z6, "getProjectionFunctionality");
function Q6(e, t) {
  if (typeof Proxy > "u") return nh;
  const r = new Map(),
    o = a((i, c) => nh(i, c, e, t), "factory"),
    n = a((i, c) => o(i, c), "deprecatedFactoryFunction");
  return new Proxy(n, {
    get: a((i, c) => c === "create" ? o : (r.has(c) || r.set(c, nh(c, void 0, e, t)), r.get(c)), "get")
  });
}
a(Q6, "createMotionProxy");
var Dte = a((e, t) => t.isSVG ?? oh(e) ? new ste(t) : new cte(t, {
    allowProjection: e !== S$
  }), "createDomVisualElement"),
  Lte = class extends di {
    static {
      a(this, "AnimationFeature");
    }
    constructor(e) {
      super(e), e.animationState || (e.animationState = zB(e));
    }
    updateAnimationControlsSubscription() {
      const {
        animate: e
      } = this.node.getProps();
      Hl(e) && (this.unmountControls = e.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      const {
          animate: e
        } = this.node.getProps(),
        {
          animate: t
        } = this.node.prevProps || {};
      e !== t && this.updateAnimationControlsSubscription();
    }
    unmount() {
      this.node.animationState.reset(), this.unmountControls?.();
    }
  },
  Fte = 0,
  Vte = class extends di {
    static {
      a(this, "ExitAnimationFeature");
    }
    constructor() {
      super(...arguments), this.id = Fte++, this.isExitComplete = !1;
    }
    update() {
      if (!this.node.presenceContext) return;
      const {
          isPresent: e,
          onExitComplete: t
        } = this.node.presenceContext,
        {
          isPresent: r
        } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || e === r) return;
      if (e && r === !1) {
        if (this.isExitComplete) {
          const {
            initial: n,
            custom: i
          } = this.node.getProps();
          if (typeof n == "string" || typeof n == "object" && n !== null && !Array.isArray(n)) {
            const c = li(this.node, n, i);
            if (c) {
              const {
                transition: s,
                transitionEnd: m,
                ...l
              } = c;
              for (const u in l) this.node.getValue(u)?.jump(l[u]);
            }
          }
          this.node.blockInitialAnimation = !1, this.node.animationState.reset(), this.node.animationState.animateChanges();
        } else this.node.animationState.setActive("exit", !1);
        this.isExitComplete = !1, this.exitAnimation = void 0;
        return;
      }
      const o = this.exitAnimation = this.node.animationState.setActive("exit", !e);
      t && !e && o.then(() => {
        this.exitAnimation === o && (this.isExitComplete = !0, t(this.id));
      });
    }
    mount() {
      const {
        register: e,
        onExitComplete: t
      } = this.node.presenceContext || {};
      t && t(this.id), e && (this.unmount = e(this.id));
    }
    unmount() {}
  },
  Bte = {
    animation: {
      Feature: Lte
    },
    exit: {
      Feature: Vte
    }
  };
function Yl(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
a(Yl, "extractEventInfo");
var Ute = a(e => t => u2(t) && e(t, Yl(t)), "addPointerInfo");
function js(e, t, r, o) {
  return Us(e, t, Ute(r), o);
}
a(js, "addPointerEvent");
var J6 = a(({
    current: e
  }) => e ? e.ownerDocument.defaultView : null, "getContextWindow"),
  eU = a((e, t) => Math.abs(e - t), "distance");
function tU(e, t) {
  const r = eU(e.x, t.x),
    o = eU(e.y, t.y);
  return Math.sqrt(r ** 2 + o ** 2);
}
a(tU, "distance2D");
var rU = new Set(["auto", "scroll"]),
  oU = class {
    static {
      a(this, "PanSession");
    }
    constructor(e, t, {
      transformPagePoint: r,
      contextWindow: o = window,
      dragSnapToOrigin: n = !1,
      distanceThreshold: i = 3,
      element: c
    } = {}) {
      if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = new Map(), this.removeScrollListeners = null, this.onElementScroll = h => {
        this.handleScroll(h.target);
      }, this.onWindowScroll = () => {
        this.handleScroll(window);
      }, this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Xl(this.lastRawMoveEventInfo, this.transformPagePoint));
        const h = ah(this.lastMoveEventInfo, this.history),
          f = this.startEvent !== null,
          g = tU(h.offset, {
            x: 0,
            y: 0
          }) >= this.distanceThreshold;
        if (!f && !g) return;
        const {
          point: x
        } = h;
        this.history.push({
          ...x,
          timestamp: Br.now()
        });
        const {
          onStart: v,
          onMove: w
        } = this.handlers;
        f || (v && v(this.lastMoveEvent, h), this.startEvent = this.lastMoveEvent), w && w(this.lastMoveEvent, h);
      }, this.handlePointerMove = (h, f) => {
        this.lastMoveEvent = h, this.lastRawMoveEventInfo = f, this.lastMoveEventInfo = Xl(f, this.transformPagePoint), this.hasPendingMove = !0, Pt.update(this.updatePoint, !0);
      }, this.handlePointerUp = (h, f) => {
        this.hasPendingMove && this.updatePoint(), this.end();
        const {
          onEnd: g,
          onSessionEnd: x,
          resumeAnimation: v
        } = this.handlers;
        if ((this.dragSnapToOrigin || !this.startEvent) && v && v(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const w = ah(h.type === "pointercancel" ? this.lastMoveEventInfo : Xl(f, this.transformPagePoint), this.history);
        this.startEvent && g && g(h, w), x && x(h, w);
      }, !u2(e)) return;
      this.dragSnapToOrigin = n, this.handlers = t, this.transformPagePoint = r, this.distanceThreshold = i, this.contextWindow = o || window;
      const s = Yl(e),
        m = Xl(s, this.transformPagePoint),
        {
          point: l
        } = m,
        {
          timestamp: u
        } = Pr;
      this.history = [{
        ...l,
        timestamp: u
      }];
      const {
        onSessionStart: d
      } = t;
      d && d(e, ah(m, this.history));
      const p = {
        passive: !0,
        capture: !0
      };
      this.removeListeners = Nl(js(this.contextWindow, "pointermove", this.handlePointerMove, p), js(this.contextWindow, "pointerup", this.handlePointerUp, p), js(this.contextWindow, "pointercancel", this.handlePointerUp, p)), c && this.startScrollTracking(c);
    }
    startScrollTracking(e) {
      let t = e.parentElement;
      for (; t;) {
        const r = getComputedStyle(t);
        (rU.has(r.overflowX) || rU.has(r.overflowY)) && this.scrollPositions.set(t, {
          x: t.scrollLeft,
          y: t.scrollTop
        }), t = t.parentElement;
      }
      this.scrollPositions.set(window, {
        x: window.scrollX,
        y: window.scrollY
      }), window.addEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0
        }), window.removeEventListener("scroll", this.onWindowScroll);
      };
    }
    handleScroll(e) {
      const t = this.scrollPositions.get(e);
      if (!t) return;
      const r = e === window,
        o = r ? {
          x: window.scrollX,
          y: window.scrollY
        } : {
          x: e.scrollLeft,
          y: e.scrollTop
        },
        n = {
          x: o.x - t.x,
          y: o.y - t.y
        };
      n.x === 0 && n.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += n.x, this.lastMoveEventInfo.point.y += n.y) : this.history.length > 0 && (this.history[0].x -= n.x, this.history[0].y -= n.y), this.scrollPositions.set(e, o), Pt.update(this.updatePoint, !0));
    }
    updateHandlers(e) {
      this.handlers = e;
    }
    end() {
      this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Aa(this.updatePoint);
    }
  };
function Xl(e, t) {
  return t ? {
    point: t(e.point)
  } : e;
}
a(Xl, "transformPoint");
function lS(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
a(lS, "subtractPoint");
function ah({
  point: e
}, t) {
  return {
    point: e,
    delta: lS(e, uS(t)),
    offset: lS(e, nU(t)),
    velocity: aU(t, .1)
  };
}
a(ah, "getPanInfo");
function nU(e) {
  return e[0];
}
a(nU, "startDevicePoint");
function uS(e) {
  return e[e.length - 1];
}
a(uS, "lastDevicePoint");
function aU(e, t) {
  if (e.length < 2) return {
    x: 0,
    y: 0
  };
  let r = e.length - 1,
    o = null;
  const n = uS(e);
  for (; r >= 0 && (o = e[r], !(n.timestamp - o.timestamp > ho(t)));) r--;
  if (!o) return {
    x: 0,
    y: 0
  };
  o === e[0] && e.length > 2 && n.timestamp - o.timestamp > ho(t) * 2 && (o = e[1]);
  const i = Yo(n.timestamp - o.timestamp);
  if (i === 0) return {
    x: 0,
    y: 0
  };
  const c = {
    x: (n.x - o.x) / i,
    y: (n.y - o.y) / i
  };
  return c.x === 1 / 0 && (c.x = 0), c.y === 1 / 0 && (c.y = 0), c;
}
a(aU, "getVelocity");
function iU(e, {
  min: t,
  max: r
}, o) {
  return t !== void 0 && e < t ? e = o ? Ft(t, e, o.min) : Math.max(e, t) : r !== void 0 && e > r && (e = o ? Ft(r, e, o.max) : Math.min(e, r)), e;
}
a(iU, "applyConstraints");
function dS(e, t, r) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: r !== void 0 ? e.max + r - (e.max - e.min) : void 0
  };
}
a(dS, "calcRelativeAxisConstraints");
function cU(e, {
  top: t,
  left: r,
  bottom: o,
  right: n
}) {
  return {
    x: dS(e.x, r, n),
    y: dS(e.y, t, o)
  };
}
a(cU, "calcRelativeConstraints");
function pS(e, t) {
  let r = t.min - e.min,
    o = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([r, o] = [o, r]), {
    min: r,
    max: o
  };
}
a(pS, "calcViewportAxisConstraints");
function sU(e, t) {
  return {
    x: pS(e.x, t.x),
    y: pS(e.y, t.y)
  };
}
a(sU, "calcViewportConstraints");
function mU(e, t) {
  let r = .5;
  const o = Qr(e),
    n = Qr(t);
  return n > o ? r = Is(t.min, t.max - o, e.min) : o > n && (r = Is(e.min, e.max - n, t.min)), wn(0, 1, r);
}
a(mU, "calcOrigin");
function lU(e, t) {
  const r = {};
  return t.min !== void 0 && (r.min = t.min - e.min), t.max !== void 0 && (r.max = t.max - e.min), r;
}
a(lU, "rebaseAxisConstraints");
var fS = .35;
function uU(e = fS) {
  return e === !1 ? e = 0 : e === !0 && (e = fS), {
    x: hS(e, "left", "right"),
    y: hS(e, "top", "bottom")
  };
}
a(uU, "resolveDragElastic");
function hS(e, t, r) {
  return {
    min: xS(e, t),
    max: xS(e, r)
  };
}
a(hS, "resolveAxisElastic");
function xS(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
a(xS, "resolvePointElastic");
var jte = new WeakMap(),
  Hte = class {
    static {
      a(this, "VisualElementDragControls");
    }
    constructor(e) {
      this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
        x: 0,
        y: 0
      }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = kr(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
    }
    start(e, {
      snapToCursor: t = !1,
      distanceThreshold: r
    } = {}) {
      const {
        presenceContext: o
      } = this.visualElement;
      if (o && o.isPresent === !1) return;
      const n = a(u => {
          t && this.snapToCursor(u), this.stopAnimation();
        }, "onSessionStart"),
        i = a((u, d) => {
          const {
            drag: p,
            dragPropagation: h,
            onDragStart: f
          } = this.getProps();
          if (p && !h && (this.openDragLock && this.openDragLock(), this.openDragLock = fB(p), !this.openDragLock)) return;
          this.latestPointerEvent = u, this.latestPanInfo = d, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), En(x => {
            let v = this.getAxisMotionValue(x).get() || 0;
            if (ra.test(v)) {
              const {
                projection: w
              } = this.visualElement;
              if (w && w.layout) {
                const y = w.layout.layoutBox[x];
                y && (v = Qr(y) * (parseFloat(v) / 100));
              }
            }
            this.originPoint[x] = v;
          }), f && Pt.update(() => f(u, d), !1, !0), _f(this.visualElement, "transform");
          const {
            animationState: g
          } = this.visualElement;
          g && g.setActive("whileDrag", !0);
        }, "onStart"),
        c = a((u, d) => {
          this.latestPointerEvent = u, this.latestPanInfo = d;
          const {
            dragPropagation: p,
            dragDirectionLock: h,
            onDirectionLock: f,
            onDrag: g
          } = this.getProps();
          if (!p && !this.openDragLock) return;
          const {
            offset: x
          } = d;
          if (h && this.currentDirection === null) {
            this.currentDirection = pU(x), this.currentDirection !== null && f && f(this.currentDirection);
            return;
          }
          this.updateAxis("x", d.point, x), this.updateAxis("y", d.point, x), this.visualElement.render(), g && Pt.update(() => g(u, d), !1, !0);
        }, "onMove"),
        s = a((u, d) => {
          this.latestPointerEvent = u, this.latestPanInfo = d, this.stop(u, d), this.latestPointerEvent = null, this.latestPanInfo = null;
        }, "onSessionEnd"),
        m = a(() => {
          const {
            dragSnapToOrigin: u
          } = this.getProps();
          (u || this.constraints) && this.startAnimation({
            x: 0,
            y: 0
          });
        }, "resumeAnimation"),
        {
          dragSnapToOrigin: l
        } = this.getProps();
      this.panSession = new oU(e, {
        onSessionStart: n,
        onStart: i,
        onMove: c,
        onSessionEnd: s,
        resumeAnimation: m
      }, {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: l,
        distanceThreshold: r,
        contextWindow: J6(this.visualElement),
        element: this.visualElement.current
      });
    }
    stop(e, t) {
      const r = e || this.latestPointerEvent,
        o = t || this.latestPanInfo,
        n = this.isDragging;
      if (this.cancel(), !n || !o || !r) return;
      const {
        velocity: i
      } = o;
      this.startAnimation(i);
      const {
        onDragEnd: c
      } = this.getProps();
      c && Pt.postRender(() => c(r, o));
    }
    cancel() {
      this.isDragging = !1;
      const {
        projection: e,
        animationState: t
      } = this.visualElement;
      e && (e.isAnimationBlocked = !1), this.endPanSession();
      const {
        dragPropagation: r
      } = this.getProps();
      !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t && t.setActive("whileDrag", !1);
    }
    endPanSession() {
      this.panSession && this.panSession.end(), this.panSession = void 0;
    }
    updateAxis(e, t, r) {
      const {
        drag: o
      } = this.getProps();
      if (!r || !ql(e, o, this.currentDirection)) return;
      const n = this.getAxisMotionValue(e);
      let i = this.originPoint[e] + r[e];
      this.constraints && this.constraints[e] && (i = iU(i, this.constraints[e], this.elastic[e])), n.set(i);
    }
    resolveConstraints() {
      const {
          dragConstraints: e,
          dragElastic: t
        } = this.getProps(),
        r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout,
        o = this.constraints;
      e && ic(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && r ? this.constraints = cU(r.layoutBox, e) : this.constraints = !1, this.elastic = uU(t), o !== this.constraints && !ic(e) && r && this.constraints && !this.hasMutatedConstraints && En(n => {
        this.constraints !== !1 && this.getAxisMotionValue(n) && (this.constraints[n] = lU(r.layoutBox[n], this.constraints[n]));
      });
    }
    resolveRefConstraints() {
      const {
        dragConstraints: e,
        onMeasureDragConstraints: t
      } = this.getProps();
      if (!e || !ic(e)) return !1;
      const r = e.current;
      ta(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
      const {
        projection: o
      } = this.visualElement;
      if (!o || !o.layout) return !1;
      o.root && (o.root.scroll = void 0, o.root.updateScroll());
      const n = dB(r, o.root, this.visualElement.getTransformPagePoint());
      let i = sU(o.layout.layoutBox, n);
      if (t) {
        const c = t(cB(i));
        this.hasMutatedConstraints = !!c, c && (i = t2(c));
      }
      return i;
    }
    startAnimation(e) {
      const {
          drag: t,
          dragMomentum: r,
          dragElastic: o,
          dragTransition: n,
          dragSnapToOrigin: i,
          onDragTransitionEnd: c
        } = this.getProps(),
        s = this.constraints || {},
        m = En(l => {
          if (!ql(l, t, this.currentDirection)) return;
          let u = s && s[l] || {};
          (i === !0 || i === l) && (u = {
            min: 0,
            max: 0
          });
          const d = o ? 200 : 1e6,
            p = o ? 40 : 1e7,
            h = {
              type: "inertia",
              velocity: r ? e[l] : 0,
              bounceStiffness: d,
              bounceDamping: p,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...n,
              ...u
            };
          return this.startAxisValueAnimation(l, h);
        });
      return Promise.all(m).then(c);
    }
    startAxisValueAnimation(e, t) {
      const r = this.getAxisMotionValue(e);
      return _f(this.visualElement, e), r.start(Nf(e, r, 0, t, this.visualElement, !1));
    }
    stopAnimation() {
      En(e => this.getAxisMotionValue(e).stop());
    }
    getAxisMotionValue(e) {
      const t = `_drag${e.toUpperCase()}`,
        o = this.visualElement.getProps()[t];
      return o || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
    }
    snapToCursor({
      clientX: e,
      clientY: t
    }) {
      const {
          drag: r
        } = this.getProps(),
        o = {
          x: e,
          y: t
        },
        n = this.visualElement.getTransformPagePoint()?.(o) || o,
        i = this.visualElement.measureViewportBox();
      En(c => {
        if (!ql(c, r, this.currentDirection)) return;
        const s = this.getAxisMotionValue(c),
          {
            min: m,
            max: l
          } = i[c];
        s.set((s.get() || 0) + n[c] - Ft(m, l, .5));
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      const {
          drag: e,
          dragConstraints: t
        } = this.getProps(),
        {
          projection: r
        } = this.visualElement;
      if (!ic(t) || !r || !this.constraints) return;
      this.stopAnimation();
      const o = this.constraints,
        n = {
          x: 0,
          y: 0
        };
      En(c => {
        const s = this.getAxisMotionValue(c).get();
        n[c] = mU({
          min: s,
          max: s
        }, o[c]);
      });
      const {
        transformTemplate: i
      } = this.visualElement.getProps();
      this.visualElement.current.style.transform = i ? i({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.constraints = !1, this.resolveConstraints(), En(c => {
        const s = this.getAxisMotionValue(c);
        if (!ql(c, e, null) || !s.get()) return;
        const {
          min: m,
          max: l
        } = this.constraints[c];
        s.set(Ft(m, l, n[c]));
      }), this.visualElement.render();
    }
    addListeners() {
      if (!this.visualElement.current) return;
      jte.set(this.visualElement, this);
      const e = this.visualElement.current,
        t = js(e, "pointerdown", m => {
          const {
              drag: l,
              dragListener: u = !0
            } = this.getProps(),
            d = m.target,
            p = d !== e && bB(d);
          l && u && !p && this.start(m);
        });
      let r;
      const o = a(() => {
          const {
            dragConstraints: m
          } = this.getProps();
          ic(m) && m.current && (this.constraints = this.resolveRefConstraints(), r || (r = dU(e, m.current, () => this.scalePositionWithinConstraints())));
        }, "measureDragConstraints"),
        {
          projection: n
        } = this.visualElement,
        i = n.addEventListener("measure", o);
      n && !n.layout && (n.root && n.root.updateScroll(), n.updateLayout()), Pt.read(o);
      const c = Us(window, "resize", () => this.scalePositionWithinConstraints()),
        s = n.addEventListener("didUpdate", ({
          delta: m,
          hasLayoutChanged: l
        }) => {
          this.isDragging && l && (En(u => {
            const d = this.getAxisMotionValue(u);
            d && (this.originPoint[u] += m[u].translate, d.set(d.get() + m[u].translate));
          }), this.visualElement.render());
        });
      return () => {
        c(), t(), i(), s && s(), r && r();
      };
    }
    getProps() {
      const e = this.visualElement.getProps(),
        {
          drag: t = !1,
          dragDirectionLock: r = !1,
          dragPropagation: o = !1,
          dragConstraints: n = !1,
          dragElastic: i = fS,
          dragMomentum: c = !0
        } = e;
      return {
        ...e,
        drag: t,
        dragDirectionLock: r,
        dragPropagation: o,
        dragConstraints: n,
        dragElastic: i,
        dragMomentum: c
      };
    }
  };
function gS(e) {
  let t = !0;
  return () => {
    if (t) {
      t = !1;
      return;
    }
    e();
  };
}
a(gS, "skipFirstCall");
function dU(e, t, r) {
  const o = f2(e, gS(r)),
    n = f2(t, gS(r));
  return () => {
    o(), n();
  };
}
a(dU, "startResizeObservers");
function ql(e, t, r) {
  return (t === !0 || t === e) && (r === null || r === e);
}
a(ql, "shouldDrag");
function pU(e, t = 10) {
  let r = null;
  return Math.abs(e.y) > t ? r = "y" : Math.abs(e.x) > t && (r = "x"), r;
}
a(pU, "getCurrentDirection");