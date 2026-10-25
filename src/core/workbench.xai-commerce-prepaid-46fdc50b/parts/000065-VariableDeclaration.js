var zte = class extends di {
    static {
      a(this, "DragGesture");
    }
    constructor(e) {
      super(e), this.removeGroupControls = yn, this.removeListeners = yn, this.controls = new Hte(e);
    }
    mount() {
      const {
        dragControls: e
      } = this.node.getProps();
      e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || yn;
    }
    update() {
      const {
          dragControls: e
        } = this.node.getProps(),
        {
          dragControls: t
        } = this.node.prevProps || {};
      e !== t && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
    }
    unmount() {
      this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
    }
  },
  vS = a(e => (t, r) => {
    e && Pt.update(() => e(t, r), !1, !0);
  }, "asyncHandler"),
  Gte = class extends di {
    static {
      a(this, "PanGesture");
    }
    constructor() {
      super(...arguments), this.removePointerDownListener = yn;
    }
    onPointerDown(e) {
      this.session = new oU(e, this.createPanHandlers(), {
        transformPagePoint: this.node.getTransformPagePoint(),
        contextWindow: J6(this.node)
      });
    }
    createPanHandlers() {
      const {
        onPanSessionStart: e,
        onPanStart: t,
        onPan: r,
        onPanEnd: o
      } = this.node.getProps();
      return {
        onSessionStart: vS(e),
        onStart: vS(t),
        onMove: vS(r),
        onEnd: a((n, i) => {
          delete this.session, o && Pt.postRender(() => o(n, i));
        }, "onEnd")
      };
    }
    mount() {
      this.removePointerDownListener = js(this.node.current, "pointerdown", e => this.onPointerDown(e));
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      this.removePointerDownListener(), this.session && this.session.end();
    }
  },
  bS = !1,
  Kte = class extends E$ {
    static {
      a(this, "MeasureLayoutWithContext");
    }
    componentDidMount() {
      const {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: r,
          layoutId: o
        } = this.props,
        {
          projection: n
        } = e;
      n && (t.group && t.group.add(n), r && r.register && o && r.register(n), bS && n.root.didUpdate(), n.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }), n.setOptions({
        ...n.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: a(() => this.safeToRemove(), "onExitComplete")
      })), Qf.hasEverUpdated = !0;
    }
    getSnapshotBeforeUpdate(e) {
      const {
          layoutDependency: t,
          visualElement: r,
          drag: o,
          isPresent: n
        } = this.props,
        {
          projection: i
        } = r;
      return i && (i.isPresent = n, e.layoutDependency !== t && i.setOptions({
        ...i.options,
        layoutDependency: t
      }), bS = !0, o || e.layoutDependency !== t || t === void 0 || e.isPresent !== n ? i.willUpdate() : this.safeToRemove(), e.isPresent !== n && (n ? i.promote() : i.relegate() || Pt.postRender(() => {
        const c = i.getStack();
        (!c || !c.members.length) && this.safeToRemove();
      }))), null;
    }
    componentDidUpdate() {
      const {
          visualElement: e,
          layoutAnchor: t
        } = this.props,
        {
          projection: r
        } = e;
      r && (r.options.layoutAnchor = t, r.root.didUpdate(), s2.postRender(() => {
        !r.currentAnimation && r.isLead() && this.safeToRemove();
      }));
    }
    componentWillUnmount() {
      const {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: r
        } = this.props,
        {
          projection: o
        } = e;
      bS = !0, o && (o.scheduleCheckAfterUnmount(), t && t.group && t.group.remove(o), r && r.deregister && r.deregister(o));
    }
    safeToRemove() {
      const {
        safeToRemove: e
      } = this.props;
      e && e();
    }
    render() {
      return null;
    }
  };
function wS(e) {
  const [t, r] = oS(),
    o = xI(By);
  return C$(Kte, {
    ...e,
    layoutGroup: o,
    switchLayoutGroup: xI(W6),
    isPresent: t,
    safeToRemove: r
  });
}
a(wS, "MeasureLayout");
var Wte = {
  pan: {
    Feature: Gte
  },
  drag: {
    Feature: zte,
    ProjectionNode: y6,
    MeasureLayout: wS
  }
};
function yS(e, t, r) {
  const {
    props: o
  } = e;
  e.animationState && o.whileHover && e.animationState.setActive("whileHover", r === "Start");
  const n = "onHover" + r,
    i = o[n];
  i && Pt.postRender(() => i(t, Yl(t)));
}
a(yS, "handleHoverEvent");
var $te = class extends di {
    static {
      a(this, "HoverGesture");
    }
    mount() {
      const {
        current: e
      } = this.node;
      e && (this.unmount = xB(e, (t, r) => (yS(this.node, r, "Start"), o => yS(this.node, o, "End"))));
    }
    unmount() {}
  },
  Yte = class extends di {
    static {
      a(this, "FocusGesture");
    }
    constructor() {
      super(...arguments), this.isActive = !1;
    }
    onFocus() {
      let e = !1;
      try {
        e = this.node.current.matches(":focus-visible");
      } catch {
        e = !0;
      }
      !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
    }
    onBlur() {
      !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
    }
    mount() {
      this.unmount = Nl(Us(this.node.current, "focus", () => this.onFocus()), Us(this.node.current, "blur", () => this.onBlur()));
    }
    unmount() {}
  };
function SS(e, t, r) {
  const {
    props: o
  } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState && o.whileTap && e.animationState.setActive("whileTap", r === "Start");
  const n = "onTap" + (r === "End" ? "" : r),
    i = o[n];
  i && Pt.postRender(() => i(t, Yl(t)));
}
a(SS, "handlePressEvent");
var Xte = class extends di {
    static {
      a(this, "PressGesture");
    }
    mount() {
      const {
        current: e
      } = this.node;
      if (!e) return;
      const {
        globalTapTarget: t,
        propagate: r
      } = this.node.props;
      this.unmount = yB(e, (o, n) => (SS(this.node, n, "Start"), (i, {
        success: c
      }) => SS(this.node, i, c ? "End" : "Cancel")), {
        useGlobalTarget: t,
        stopPropagation: r?.tap === !1
      });
    }
    unmount() {}
  },
  CS = new WeakMap(),
  ES = new WeakMap(),
  qte = a(e => {
    const t = CS.get(e.target);
    t && t(e);
  }, "fireObserverCallback"),
  Zte = a(e => {
    e.forEach(qte);
  }, "fireAllObserverCallbacks");
function fU({
  root: e,
  ...t
}) {
  const r = e || document;
  ES.has(r) || ES.set(r, {});
  const o = ES.get(r),
    n = JSON.stringify(t);
  return o[n] || (o[n] = new IntersectionObserver(Zte, {
    root: e,
    ...t
  })), o[n];
}
a(fU, "initIntersectionObserver");
function hU(e, t, r) {
  const o = fU(t);
  return CS.set(e, r), o.observe(e), () => {
    CS.delete(e), o.unobserve(e);
  };
}
a(hU, "observeIntersection");
var Qte = {
    some: 0,
    all: 1
  },
  Jte = class extends di {
    static {
      a(this, "InViewFeature");
    }
    constructor() {
      super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
    }
    startObserver() {
      this.stopObserver?.();
      const {
          viewport: e = {}
        } = this.node.getProps(),
        {
          root: t,
          margin: r,
          amount: o = "some",
          once: n
        } = e,
        i = {
          root: t ? t.current : void 0,
          rootMargin: r,
          threshold: typeof o == "number" ? o : Qte[o]
        },
        c = a(s => {
          const {
            isIntersecting: m
          } = s;
          if (this.isInView === m || (this.isInView = m, n && !m && this.hasEnteredView)) return;
          m && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", m);
          const {
              onViewportEnter: l,
              onViewportLeave: u
            } = this.node.getProps(),
            d = m ? l : u;
          d && d(s);
        }, "onIntersectionUpdate");
      this.stopObserver = hU(this.node.current, i, c);
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > "u") return;
      const {
        props: e,
        prevProps: t
      } = this.node;
      ["amount", "margin", "root"].some(xU(e, t)) && this.startObserver();
    }
    unmount() {
      this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
    }
  };
function xU({
  viewport: e = {}
}, {
  viewport: t = {}
} = {}) {
  return r => e[r] !== t[r];
}
a(xU, "hasViewportOptionChanged");
var ere = {
    inView: {
      Feature: Jte
    },
    tap: {
      Feature: Xte
    },
    focus: {
      Feature: Yte
    },
    hover: {
      Feature: $te
    }
  },
  tre = {
    layout: {
      ProjectionNode: y6,
      MeasureLayout: wS
    }
  },
  rre = {
    ...Bte,
    ...ere,
    ...Wte,
    ...tre
  },
  Zl = Q6(rre, Dte);
function ih(e) {
  const t = ci(() => na(e)),
    {
      isStatic: r
    } = k$(eh);
  if (r) {
    const [, o] = I$(e);
    T$(() => t.on("change", o), []);
  }
  return t;
}
a(ih, "useMotionValue");
function kS(e, t) {
  const r = ih(t()),
    o = a(() => r.set(t()), "updateValue");
  return o(), ks(() => {
    const n = a(() => Pt.preRender(o, !1, !0), "scheduleUpdate"),
      i = e.map(c => c.on("change", n));
    return () => {
      i.forEach(c => c()), Aa(o);
    };
  }), r;
}
a(kS, "useCombineMotionValues");
function gU(e) {
  Vl.current = [], e();
  const t = kS(Vl.current, e);
  return Vl.current = void 0, t;
}
a(gU, "useComputed");
function IS(e, t, r, o) {
  if (typeof e == "function") return gU(e);
  if (r !== void 0 && !Array.isArray(r) && typeof t != "function") return vU(e, t, r, o);
  const c = typeof t == "function" ? t : PB(t, r, o),
    s = Array.isArray(e) ? TS(e, c) : TS([e], ([l]) => c(l)),
    m = Array.isArray(e) ? void 0 : e.accelerate;
  return m && !m.isTransformed && typeof t != "function" && Array.isArray(r) && o?.clamp !== !1 && (s.accelerate = {
    ...m,
    times: t,
    keyframes: r,
    isTransformed: !0,
    ...(o?.ease ? {
      ease: o.ease
    } : {})
  }), s;
}
a(IS, "useTransform");
function TS(e, t) {
  const r = ci(() => []);
  return kS(e, () => {
    r.length = 0;
    const o = e.length;
    for (let n = 0; n < o; n++) r[n] = e[n].get();
    return t(r);
  });
}
a(TS, "useListTransform");
function vU(e, t, r, o) {
  const n = ci(() => Object.keys(r)),
    i = ci(() => ({}));
  for (const c of n) i[c] = IS(e, t, r[c], o);
  return i;
}
a(vU, "useMapTransform");
function RS() {
  !g2.current && v2();
  const [e] = R$(Yf.current);
  return e;
}
a(RS, "useReducedMotion");
function ch(e) {
  return typeof e == "object" && !Array.isArray(e);
}
a(ch, "isDOMKeyframes");
function AS(e, t, r, o) {
  return e == null ? [] : typeof e == "string" && ch(t) ? Df(e, r, o) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter(n => n != null) : [e];
}
a(AS, "resolveSubjects");
function bU(e, t, r) {
  return e * (t + 1) + r * t;
}
a(bU, "calculateRepeatDuration");
function PS(e, t, r, o) {
  return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? r : t.startsWith("<") ? Math.max(0, r + parseFloat(t.slice(1))) : o.get(t) ?? e;
}
a(PS, "calcNextTime");
function wU(e, t, r) {
  for (let o = 0; o < e.length; o++) {
    const n = e[o];
    n.at > t && n.at < r && (si(e, n), o--);
  }
}
a(wU, "eraseKeyframes");
function yU(e, t, r, o, n, i) {
  wU(e, n, i);
  for (let c = 0; c < t.length; c++) e.push({
    value: t[c],
    at: Ft(n, i, o[c]),
    easing: Yy(r, c)
  });
}
a(yU, "addKeyframes");
function SU(e, t, r = 0) {
  const o = t + 1 + t * r;
  for (let n = 0; n < e.length; n++) e[n] = e[n] / o;
}
a(SU, "normalizeTimes");
function CU(e, t) {
  return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
a(CU, "compareByTime");
var ore = "easeInOut",
  NS = 20;
function EU(e, {
  defaultTransition: t = {},
  ...r
} = {}, o, n) {
  const i = t.duration || .3,
    c = new Map(),
    s = new Map(),
    m = {},
    l = new Map();
  let u = 0,
    d = 0,
    p = 0;
  for (let h = 0; h < e.length; h++) {
    const f = e[h];
    if (typeof f == "string") {
      l.set(f, d);
      continue;
    } else if (!Array.isArray(f)) {
      l.set(f.name, PS(d, f.at, u, l));
      continue;
    }
    let [g, x, v = {}] = f;
    v.at !== void 0 && (d = PS(d, v.at, u, l));
    let w = 0;
    const y = a((b, C, I, E = 0, S = 0) => {
      const T = kU(b),
        {
          delay: k = 0,
          times: A = f1(T),
          type: M = t.type || "keyframes",
          repeat: R,
          repeatType: _,
          repeatDelay: B = 0,
          ...G
        } = C;
      let {
        ease: j = t.ease || "easeOut",
        duration: L
      } = C;
      const K = typeof k == "function" ? k(E, S) : k,
        V = T.length,
        W = Rf(M) ? M : n?.[M || "keyframes"];
      if (V <= 2 && W) {
        let ne = 100;
        if (V === 2 && are(T)) {
          const X = T[1] - T[0];
          ne = Math.abs(X);
        }
        const pe = {
          ...t,
          ...G
        };
        L !== void 0 && (pe.duration = ho(L));
        const me = m1(pe, ne, W);
        j = me.ease, L = me.duration;
      }
      L ?? (L = i);
      const ee = d + K;
      A.length === 1 && A[0] === 0 && (A[1] = 1);
      const Z = A.length - T.length;
      if (Z > 0 && p1(A, Z), T.length === 1 && T.unshift(null), R && Pl(R < NS, `Sequence segments can't repeat ${R} times \u2014 ignoring repeat option. Use a value below ${NS} or apply repeat at the sequence level instead.`), R && R < NS) {
        const ne = L > 0 ? B / L : 0;
        L = bU(L, R, B);
        const pe = [...T],
          me = [...A];
        j = Array.isArray(j) ? [...j] : [j];
        const X = [...j],
          Le = _ === "reverse" || _ === "mirror";
        let we = pe,
          Pe = X;
        Le && (we = [...pe].reverse(), _ === "reverse" && (Pe = [...X].reverse().map(Q => typeof Q == "function" ? Gy(Q) : Q)));
        for (let Q = 0; Q < R; Q++) {
          const he = Le && Q % 2 === 0,
            Te = he ? we : pe,
            Ce = he ? Pe : X,
            ge = (Q + 1) * (1 + ne);
          ne > 0 && (T.push(T[T.length - 1]), A.push(ge), j.push("linear")), T.push(...Te);
          for (let le = 0; le < Te.length; le++) A.push(me[le] + ge), j.push(le === 0 ? "linear" : Yy(Ce, le - 1));
        }
        SU(A, R, ne);
      }
      const z = ee + L;
      yU(I, T, j, A, ee, z), w = Math.max(K + L, w), p = Math.max(z, p);
    }, "resolveValueSequence");
    if (Er(g)) {
      const b = MS(g, s);
      y(x, v, _S("default", b));
    } else {
      const b = AS(g, x, o, m),
        C = b.length;
      for (let I = 0; I < C; I++) {
        x = x, v = v;
        const E = b[I],
          S = MS(E, s);
        for (const T in x) y(x[T], IU(v, T), _S(T, S), I, C);
      }
    }
    u = d, d += w;
  }
  return s.forEach((h, f) => {
    for (const g in h) {
      const x = h[g];
      x.sort(CU);
      const v = [],
        w = [],
        y = [];
      for (let E = 0; E < x.length; E++) {
        const {
          at: S,
          value: T,
          easing: k
        } = x[E];
        v.push(T), w.push(Is(0, p, S)), y.push(k || "easeOut");
      }
      w[0] !== 0 && (w.unshift(0), v.unshift(v[0]), y.unshift(ore)), w[w.length - 1] !== 1 && (w.push(1), v.push(null)), c.has(f) || c.set(f, {
        keyframes: {},
        transition: {}
      });
      const b = c.get(f);
      b.keyframes[g] = v;
      const {
        type: C,
        ...I
      } = t;
      b.transition[g] = {
        ...I,
        duration: p,
        ease: y,
        times: w,
        ...r
      };
    }
  }), c;
}
a(EU, "createAnimationsFromSequence");
function MS(e, t) {
  return !t.has(e) && t.set(e, {}), t.get(e);
}
a(MS, "getSubjectSequence");
function _S(e, t) {
  return t[e] || (t[e] = []), t[e];
}
a(_S, "getValueSequence");
function kU(e) {
  return Array.isArray(e) ? e : [e];
}
a(kU, "keyframesAsList");
function IU(e, t) {
  return e && e[t] ? {
    ...e,
    ...e[t]
  } : {
    ...e
  };
}
a(IU, "getValueTransition");
var nre = a(e => typeof e == "number", "isNumber"),
  are = a(e => e.every(nre), "isNumberKeyframesArray");
function TU(e, t) {
  return Er(e) || typeof e == "number" || typeof e == "string" && !ch(t);
}
a(TU, "isSingleValue");
function OS(e, t, r, o) {
  const n = [];
  if (TU(e, t)) n.push(G2(e, ch(t) && t.default || t, r && (r.default || r)));else {
    if (e == null) return n;
    const i = AS(e, t, o),
      c = i.length;
    ta(!!c, "No valid elements provided.", "no-valid-elements");
    for (let s = 0; s < c; s++) {
      const m = i[s],
        l = {
          ...r
        };
      "delay" in l && typeof l.delay == "function" && (l.delay = l.delay(s, c)), m instanceof Element ? n.push(...pB(m, t, l, _B.get(m))) : n.push(...X1(ZV(m) ?? Qee, m, t, l));
    }
  }
  return n;
}
a(OS, "animateSubject");
function RU(e, t, r) {
  const o = [],
    n = e.map(c => {
      if (Array.isArray(c) && typeof c[0] == "function") {
        const s = c[0],
          m = na(0);
        return m.on("change", s), c.length === 1 ? [m, [0, 1]] : c.length === 2 ? [m, [0, 1], c[1]] : [m, c[1], c[2]];
      }
      return c;
    });
  return EU(n, t, r, {
    spring: Ms
  }).forEach(({
    keyframes: c,
    transition: s
  }, m) => {
    o.push(...OS(m, c, s));
  }), o;
}
a(RU, "animateSequence");
function AU(e) {
  return Array.isArray(e) && e.some(Array.isArray);
}
a(AU, "isSequence");
function PU(e = {}) {
  const {
    scope: t,
    reduceMotion: r,
    skipAnimations: o
  } = e;
  function n(i, c, s) {
    let m = [],
      l;
    const u = {};
    if (r !== void 0 && (u.reduceMotion = r), o !== void 0 && (u.skipAnimations = o), AU(i)) {
      const {
        onComplete: p,
        ...h
      } = c || {};
      typeof p == "function" && (l = p), m = RU(i, {
        ...u,
        ...h
      }, t);
    } else {
      const {
        onComplete: p,
        ...h
      } = s || {};
      typeof p == "function" && (l = p), m = OS(i, c, {
        ...u,
        ...h
      }, t);
    }
    const d = new yee(m);
    return l && d.finished.then(l), t && (t.animations.push(d), d.finished.then(() => {
      si(t.animations, d);
    })), d;
  }
  return a(n, "scopedAnimate"), n;
}
a(PU, "createScopedAnimate");
var NU = Object.assign(PU(), {
  addEffect: qV,
  removeEffect: $1
});
Tr(), jn(), Tr();
var ire = Or("animate-spin", {
  variants: {
    size: {
      xs: "size-3",
      sm: "size-4",
      md: "size-[18px]",
      lg: "size-5",
      xl: "size-6"
    },
    color: {
      primary: "text-brand",
      background: "text-[var(--x-bg-primary)]",
      text: "text-primary",
      white: "text-white",
      inherit: "text-[color:inherit]"
    }
  },
  defaultVariants: {
    color: "primary",
    size: "md"
  }
});
function MU({
  className: e,
  color: t,
  size: r,
  ref: o,
  ...n
}) {
  return N$("svg", {
    ref: o,
    "aria-hidden": !0,
    className: _e(ire({
      color: t,
      size: r
    }), e),
    fill: "none",
    viewBox: "0 0 24 24",
    ...n,
    children: [vI("circle", {
      className: "opacity-25",
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "currentColor",
      strokeWidth: "4"
    }), vI("path", {
      className: "opacity-75",
      d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z",
      fill: "currentColor"
    })]
  });
}
a(MU, "Loader"), jn();
var cre = "[&_svg]:transition-transform [&_svg]:duration-200 group-hover:[&_svg]:scale-110",
  sre = Or(["group x-button transition-colors focus-visible:outline-ring"], {
    variants: {
      size: {
        xs: "h-6 min-w-6 text-subtext1 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 min-w-8 text-subtext1 [&_svg:not([class*='size-'])]:size-4",
        md: "h-9 min-w-9 text-body [&_svg:not([class*='size-'])]:size-[18px]",
        lg: "h-10 min-w-10 text-body [&_svg:not([class*='size-'])]:size-5",
        xl: "h-12 min-w-12 text-headline2 [&_svg:not([class*='size-'])]:size-6"
      },
      variant: {
        accent: "bg-btn-brand text-on-brand hover:bg-btn-brand-hover aria-expanded:bg-btn-brand-hover active:bg-btn-brand-pressed",
        blurred: "bg-fg-alpha-40 text-inverted backdrop-blur-lg hover:bg-fg-alpha-50 aria-expanded:bg-fg-alpha-50 active:bg-fg-alpha-60",
        blurredDark: "bg-black-40 text-on-color backdrop-blur-lg hover:bg-black-50 aria-expanded:bg-black-50 active:bg-black-60",
        blurredLight: "bg-white-20 text-on-color backdrop-blur-lg hover:bg-white-30 aria-expanded:bg-white-30 active:bg-white-40",
        custom: "",
        destructive: "bg-btn-destructive text-on-color hover:bg-btn-destructive-hover aria-expanded:bg-btn-destructive-hover active:bg-btn-destructive-pressed",
        ghost: "text-primary hover:bg-btn-ghost-hover aria-expanded:bg-btn-ghost-hover active:bg-btn-ghost-pressed",
        inverted: "bg-btn-inverted text-primary hover:bg-btn-inverted-hover aria-expanded:bg-btn-inverted-hover active:bg-btn-inverted-pressed",
        onMedia: "bg-white text-black hover:bg-white-90 aria-expanded:bg-white-90 active:bg-white-80",
        onMediaGhost: "text-white hover:bg-white-10 aria-expanded:bg-white-10 active:bg-white-15",
        outline: "border border-solid border-normal text-primary hover:bg-btn-ghost-hover aria-expanded:bg-btn-ghost-hover active:bg-btn-ghost-pressed",
        primary: "bg-btn-primary text-inverted hover:bg-btn-primary-hover aria-expanded:bg-btn-primary-hover active:bg-btn-primary-pressed",
        secondary: "bg-btn-secondary text-primary hover:bg-btn-secondary-hover aria-expanded:bg-btn-secondary-hover active:bg-btn-secondary-pressed",
        tertiary: "bg-btn-tertiary text-primary hover:bg-btn-tertiary-hover aria-expanded:bg-btn-tertiary-hover active:bg-btn-tertiary-pressed"
      },
      fullWidth: {
        true: "w-full"
      },
      iconOnly: {
        true: "",
        false: ""
      }
    },
    compoundVariants: [{
      iconOnly: !1,
      size: "xs",
      class: "px-3"
    }, {
      iconOnly: !1,
      size: "sm",
      class: "px-4"
    }, {
      iconOnly: !1,
      size: "md",
      class: "px-4"
    }, {
      iconOnly: !1,
      size: "lg",
      class: "px-5"
    }, {
      iconOnly: !1,
      size: "xl",
      class: "px-6"
    }, {
      iconOnly: !0,
      size: "xs",
      class: "w-6 px-0"
    }, {
      iconOnly: !0,
      size: "sm",
      class: "w-8 px-0"
    }, {
      iconOnly: !0,
      size: "md",
      class: "w-9 px-0"
    }, {
      iconOnly: !0,
      size: "lg",
      class: "w-10 px-0"
    }, {
      iconOnly: !0,
      size: "xl",
      class: "w-12 px-0"
    }],
    defaultVariants: {
      size: "md",
      variant: "primary",
      iconOnly: !1
    }
  });
function _U(e) {
  return e !== null && Object(e) === e && !Array.isArray(e);
}
a(_U, "isObjectRecord");
function OU(e) {
  return ea(ws(), e) ? e : ea(qi(), e) ? e.name || "fn" : _U(e) ? "displayName" in e && ea(ws(), e.displayName) ? e.displayName : "render" in e && ea(qi(), e.render) && e.render.name || "el" : "el";
}
a(OU, "elementTypeName");
function DS(e) {
  return ea(ws(), e) || ea(fy(), e);
}
a(DS, "isReactText");
function DU(e) {
  return DS(e) ? `t:${e}` : A$(e) ? `e:${OU(e.type)}` : "n";
}
a(DU, "contentKey");
function sh(e, t, r) {
  return r ? `${e}#${DU(t)}` : null;
}
a(sh, "getSlotKey");
var mre = {
    type: "spring",
    visualDuration: .25,
    bounce: .25
  },
  LU = {
    type: "spring",
    visualDuration: .2,
    bounce: 0
  },
  FU = {
    duration: .15
  },
  lre = 3,
  VU = 60,
  ure = {
    initial: {
      opacity: 0
    },
    animate: a(({
      loading: e
    }) => ({
      opacity: e ? 0 : 1
    }), "animate"),
    exit: {
      opacity: 0
    }
  },
  dre = {
    initial: a(({
      roll: e
    }) => e ? {
      opacity: 0,
      y: `${VU}%`
    } : {
      opacity: 0
    }, "initial"),
    animate: a(({
      loading: e
    }) => ({
      opacity: e ? 0 : 1,
      y: "0%"
    }), "animate"),
    exit: a(({
      roll: e
    }) => e ? {
      opacity: 0,
      y: `-${VU}%`
    } : {
      opacity: 0
    }, "exit")
  },
  BU = {
    duration: 0
  },
  pre = {
    layout: mre
  },
  fre = {
    layout: LU,
    opacity: FU,
    y: LU
  };
function UU(e, t) {
  const r = Math.min(e.length, t.length);
  let o = 0;
  for (; o < r && e[o] === t[o];) o += 1;
  return o;
}
a(UU, "commonPrefixLength");
function jU(e) {
  const [t, r] = gI(e),
    [o, n] = gI(!1);
  return e !== t && (n(e !== "" && t !== "" && UU(t, e) < lre), r(e)), o;
}
a(jU, "useLabelRoll");
function LS(e) {
  e.preventDefault(), e.stopPropagation();
}
a(LS, "swallow");
var hre = {
  onClickCapture: LS,
  onKeyDownCapture(e) {
    (e.key === "Enter" || e.key === " ") && LS(e);
  }
};
function pt({
  className: e,
  disabled: t,
  fullWidth: r,
  leading: o,
  trailing: n,
  loading: i,
  render: c,
  size: s,
  tilt: m,
  type: l = "button",
  variant: u,
  children: d,
  ref: p,
  ...h
}) {
  const f = RS(),
    g = i || t,
    x = d != null && d !== !1 && d !== "",
    v = !x && !!o != !!n,
    w = DS(d) ? String(d) : "",
    y = jU(w),
    b = sh("leading", o, !!o),
    C = sh("main", d, x),
    I = sh("trailing", n, !!n),
    E = [];
  b && E.push({
    key: b,
    node: o,
    isLabel: !1
  }), C && E.push({
    key: C,
    node: d,
    isLabel: w !== ""
  }), I && E.push({
    key: I,
    node: n,
    isLabel: !1
  });
  const S = {
      roll: y,
      loading: !!i
    },
    [T, k] = f ? [BU, BU] : [pre, fre],
    A = _e(sre({
      className: _e(v && cre, v && m && "group-hover:[&_svg]:rotate-[7deg]"),
      fullWidth: r,
      iconOnly: v,
      size: s,
      variant: u
    }), e),
    M = P$(() => JSON.stringify([A, b, C, I]), [A, b, C, I]),
    R = LW(DW, {
      children: [Mc(I6, {
        initial: !1,
        children: i ? Mc(Zl.span, {
          animate: {
            opacity: 1
          },
          className: "pointer-events-none absolute inset-0 flex items-center justify-center",
          exit: {
            opacity: 0
          },
          initial: {
            opacity: 0
          },
          transition: f ? {
            duration: 0
          } : FU,
          children: Mc(MU, {
            color: "inherit",
            size: s ?? void 0
          })
        }, "loader") : null
      }), Mc(I6, {
        custom: S,
        initial: !1,
        mode: "popLayout",
        children: E.map(B => Mc(Zl.span, {
          layout: "position",
          layoutDependency: M,
          custom: S,
          variants: B.isLabel ? dre : ure,
          initial: "initial",
          animate: "animate",
          exit: "exit",
          transition: k,
          className: "x-button-slot",
          children: B.node
        }, B.key))
      })]
    }),
    _ = lf({
      enabled: c != null,
      render: c,
      props: {
        "data-slot": "xds-button",
        ...h,
        "aria-disabled": g || void 0,
        children: R,
        className: A,
        ...(g ? hre : null)
      },
      ref: p
    });
  return _ || Mc(Zl.button, {
    "data-slot": "xds-button",
    ...h,
    ref: p,
    type: l,
    disabled: g,
    layout: !f,
    layoutDependency: M,
    transition: T,
    initial: {
      borderRadius: 9999
    },
    className: A,
    children: R
  });
}
a(pt, "Button"), Wg();
function HU({
  container: e
}) {
  const {
      state: t,
      actions: r
    } = No(),
    {
      t: o
    } = mt(),
    {
      locale: n
    } = jt(),
    i = NW(null),
    {
      dueTopUp: c,
      submitting: s
    } = t,
    [m, l] = MW(c);
  if (c !== null && c !== m && l(c), e === null) return null;
  function u(p) {
    return mo(p, n, {
      trailingZeroDisplay: "stripIfInteger"
    });
  }
  a(u, "money");
  const d = Dn(ft, {
    as: "span",
    size: "inherit",
    color: "primary"
  });
  return Ex(_W, {
    children: [OW(Dn("div", {
      role: "presentation",
      "data-open": c === null ? void 0 : "",
      className: "x-commerce x-commerce-stacked-scrim bg-overlay-normal fixed inset-0 z-50",
      onClick: s ? void 0 : r.dismissDueTopUp
    }), e), m === null ? null : Dn(dt, {
      open: c !== null,
      onOpenChange: a(p => {
        p || r.dismissDueTopUp();
      }, "onOpenChange"),
      size: "md",
      container: e,
      disablePointerDismissal: s,
      children: Ex(dt.Content, {
        role: "alertdialog",
        initialFocus: i,
        className: "x-commerce text-body gap-3",
        backdropClassName: "x-commerce",
        children: [Dn(dt.Header, {
          hideClose: s,
          children: Dn(dt.Title, {
            weight: "regular",
            children: o("Top up your balance now?")
          })
        }), Dn(dt.Body, {
          children: Dn(dt.Description, {
            children: Dn(Hg, {
              i18nKey: "Your balance is already below <threshold>{threshold}</threshold>, so saving will immediately charge your payment method and add <amount>{amount}</amount> in credits.",
              values: {
                threshold: u(m.threshold),
                amount: u(m.amount)
              },
              components: {
                threshold: d,
                amount: d
              }
            })
          })
        }), Ex(dt.Footer, {
          className: "justify-end pt-3",
          children: [Dn(pt, {
            ref: i,
            variant: "secondary",
            disabled: s,
            onClick: r.dismissDueTopUp,
            children: o("Go back")
          }), Dn(pt, {
            loading: s,
            onClick: a(() => {
              r.confirmDueTopUp();
            }, "onClick"),
            children: o("Save and top up")
          })]
        })]
      })
    })]
  });
}
a(HU, "DueTopUpDialog"), xr(), xr(), db();
var xre = {
  status: "success",
  data: {},
  isRevalidating: !1
};
function zU(e) {
  return () => {};
}
a(zU, "subscribeNoAddress");
function FS() {
  return xre;
}
a(FS, "getNoAddressSnapshot");
function GU({
  teamId: e
} = {}) {
  const {
      client: t
    } = jt(),
    r = Ep({
      provider: "STRIPE",
      teamId: e
    }),
    o = r.paymentMethods[0]?.paymentMethodId,
    n = _$(() => o === void 0 || !t.servesPaymentMethodBillingAddress ? null : t.observePaymentMethodBillingAddress({
      provider: "STRIPE",
      paymentMethodId: o,
      teamId: e
    }), [t, o, e]);
  M$(() => () => n?.dispose(), [n]);
  const i = O$(n?.subscribe ?? zU, n?.getSnapshot ?? FS, n?.getSnapshot ?? FS),
    c = r.status === "success" ? i.status : r.status,
    s = i.data;
  return {
    status: c,
    billingInfo: c === "success" && s !== void 0 ? {
      name: "",
      email: s.billingEmail ?? "",
      address: s.billingAddress
    } : void 0,
    hasPaymentMethod: o !== void 0,
    async save({
      address: m
    }) {
      if (o === void 0 || m === void 0) throw new Error("a billing save needs a saved card and an address");
      await t.setPaymentMethodBillingAddress({
        provider: "STRIPE",
        paymentMethodId: o,
        teamId: e,
        billingAddress: m
      });
    }
  };
}
a(GU, "useBillingInfo"), bb();
function KU(e) {
  return ["checkout-session", "name" in e.paywall ? `name:${e.paywall.name}` : `product:${e.paywall.productLine}`, e.country, [...e.platforms].sort().join(","), e.teamId ?? ""];
}
a(KU, "getCheckoutSessionQueryKey");
function mh(e) {
  return e.code === "ADDRESS_INVALID" || e.code === "BILLING_COUNTRY_MISMATCH";
}
a(mh, "isAddressRefusal");