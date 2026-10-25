var Gl = {
    correct: a((e, t) => {
      if (!t.target) return e;
      if (typeof e == "string") if (Be.test(e)) e = parseFloat(e);else return e;
      const r = y2(e, t.target.x),
        o = y2(e, t.target.y);
      return `${r}% ${o}%`;
    }, "correct")
  },
  ite = {
    correct: a((e, {
      treeScale: t,
      projectionDelta: r
    }) => {
      const o = e,
        n = Mo.parse(e);
      if (n.length > 5) return o;
      const i = Mo.createTransformer(e),
        c = typeof n[0] != "number" ? 1 : 0,
        s = r.x.scale * t.x,
        m = r.y.scale * t.y;
      n[0 + c] /= s, n[1 + c] /= m;
      const l = Ft(s, m, .5);
      return typeof n[2 + c] == "number" && (n[2 + c] /= l), typeof n[3 + c] == "number" && (n[3 + c] /= l), i(n);
    }, "correct")
  },
  S2 = {
    borderRadius: {
      ...Gl,
      applyTo: [...K1]
    },
    borderTopLeftRadius: Gl,
    borderTopRightRadius: Gl,
    borderBottomLeftRadius: Gl,
    borderBottomRightRadius: Gl,
    boxShadow: ite
  };
function C2(e, {
  layout: t,
  layoutId: r
}) {
  return Na.has(e) || e.startsWith("origin") || (t || r !== void 0) && (!!S2[e] || e === "opacity");
}
a(C2, "isForcedMotionValue");
function qf(e, t, r) {
  const o = e.style,
    n = t?.style,
    i = {};
  if (!o) return i;
  for (const c in o) (Er(o[c]) || n && Er(n[c]) || C2(c, e) || r?.getValue(c)?.liveStyle !== void 0) && (i[c] = o[c]);
  return i;
}
a(qf, "scrapeMotionValuesFromProps");
function VB(e) {
  return window.getComputedStyle(e);
}
a(VB, "getComputedStyle");
var cte = class extends FB {
    static {
      a(this, "HTMLVisualElement");
    }
    constructor() {
      super(...arguments), this.type = "html", this.renderInstance = w2;
    }
    mount(e) {
      ta(!!e.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(e);
    }
    readValueFromInstance(e, t) {
      if (Na.has(t)) return this.projection?.isProjecting ? If(t) : hV(e, t);
      {
        const r = VB(e),
          o = (AF(t) ? r.getPropertyValue(t) : r[t]) || 0;
        return typeof o == "string" ? o.trim() : o;
      }
    }
    measureInstanceViewportBox(e, {
      transformPagePoint: t
    }) {
      return jf(e, t);
    }
    build(e, t, r) {
      Ff(e, t, r.transformTemplate);
    }
    scrapeMotionValuesFromProps(e, t, r) {
      return qf(e, t, r);
    }
  },
  BB = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
  UB = a(e => typeof e == "string" && e.toLowerCase() === "svg", "isSVGTag");
function jB(e, t, r, o) {
  w2(e, t, void 0, o);
  for (const n in t.attrs) e.setAttribute(BB.has(n) ? n : Os(n), t.attrs[n]);
}
a(jB, "renderSVG");
function E2(e, t, r) {
  const o = qf(e, t, r);
  for (const n in e) if (Er(e[n]) || Er(t[n])) {
    const i = mi.indexOf(n) !== -1 ? "attr" + n.charAt(0).toUpperCase() + n.substring(1) : n;
    o[i] = e[n];
  }
  return o;
}
a(E2, "scrapeMotionValuesFromProps");
var ste = class extends FB {
    static {
      a(this, "SVGVisualElement");
    }
    constructor() {
      super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = kr;
    }
    getBaseTargetFromProps(e, t) {
      return e[t];
    }
    readValueFromInstance(e, t) {
      if (Na.has(t)) {
        const r = lV(t);
        return r && r.default || 0;
      }
      if (Q1.includes(t)) {
        const o = getComputedStyle(e)[t];
        if (typeof o == "string" && o) return o.trim();
      }
      return t = BB.has(t) ? t : Os(t), e.getAttribute(t);
    }
    scrapeMotionValuesFromProps(e, t, r) {
      return E2(e, t, r);
    }
    build(e, t, r) {
      J1(e, t, this.isSVGTag, r.transformTemplate, r.style);
    }
    renderInstance(e, t, r, o) {
      jB(e, t, r, o);
    }
    mount(e) {
      this.isSVGTag = UB(e.tagName), super.mount(e);
    }
  },
  mte = $f.length;
function k2(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const r = e.parent ? k2(e.parent) || {} : {};
    return e.props.initial !== void 0 && (r.initial = e.props.initial), r;
  }
  const t = {};
  for (let r = 0; r < mte; r++) {
    const o = $f[r],
      n = e.props[o];
    (Vs(n) || n === !1) && (t[o] = n);
  }
  return t;
}
a(k2, "getVariantContext");
function I2(e, t) {
  if (!Array.isArray(t)) return !1;
  const r = t.length;
  if (r !== e.length) return !1;
  for (let o = 0; o < r; o++) if (t[o] !== e[o]) return !1;
  return !0;
}
a(I2, "shallowCompare");
var lte = [...h2].reverse(),
  ute = h2.length;
function HB(e) {
  return t => Promise.all(t.map(({
    animation: r,
    options: o
  }) => KV(e, r, o)));
}
a(HB, "createAnimateFunction");
function zB(e) {
  let t = HB(e),
    r = T2(),
    o = !0,
    n = !1;
  const i = a(l => (u, d) => {
    const p = li(e, d, l === "exit" ? e.presenceContext?.custom : void 0);
    if (p) {
      const {
        transition: h,
        transitionEnd: f,
        ...g
      } = p;
      u = {
        ...u,
        ...g,
        ...f
      };
    }
    return u;
  }, "buildResolvedTypeValues");
  function c(l) {
    t = l(e);
  }
  a(c, "setAnimateFunction");
  function s(l) {
    const {
        props: u
      } = e,
      d = k2(e.parent) || {},
      p = [],
      h = new Set();
    let f = {},
      g = 1 / 0;
    for (let v = 0; v < ute; v++) {
      const w = lte[v],
        y = r[w],
        b = u[w] !== void 0 ? u[w] : d[w],
        C = Vs(b),
        I = w === l ? y.isActive : null;
      I === !1 && (g = v);
      let E = b === d[w] && b !== u[w] && C;
      if (E && (o || n) && e.manuallyAnimateOnMount && (E = !1), y.protectedKeys = {
        ...f
      }, !y.isActive && I === null || !b && !y.prevProp || Hl(b) || typeof b == "boolean") continue;
      if (w === "exit" && y.isActive && I !== !0) {
        y.prevResolvedValues && (f = {
          ...f,
          ...y.prevResolvedValues
        });
        continue;
      }
      const S = GB(y.prevProp, b);
      let T = S || w === l && y.isActive && !E && C || v > g && C,
        k = !1;
      const A = Array.isArray(b) ? b : [b];
      let M = A.reduce(i(w), {});
      I === !1 && (M = {});
      const {
          prevResolvedValues: R = {}
        } = y,
        _ = {
          ...R,
          ...M
        },
        B = a(L => {
          T = !0, h.has(L) && (k = !0, h.delete(L)), y.needsAnimating[L] = !0;
          const K = e.getValue(L);
          K && (K.liveStyle = !1);
        }, "markToAnimate");
      for (const L in _) {
        const K = M[L],
          V = R[L];
        if (f.hasOwnProperty(L)) continue;
        let W = !1;
        H1(K) && H1(V) ? W = !I2(K, V) || S : W = K !== V, W ? K != null ? B(L) : h.add(L) : K !== void 0 && h.has(L) ? B(L) : y.protectedKeys[L] = !0;
      }
      y.prevProp = b, y.prevResolvedValues = M, y.isActive && (f = {
        ...f,
        ...M
      }), (o || n) && e.blockInitialAnimation && (T = !1);
      const G = E && S;
      T && (!G || k) && p.push(...A.map(L => {
        const K = {
          type: w
        };
        if (typeof L == "string" && (o || n) && !G && e.manuallyAnimateOnMount && e.parent) {
          const {
              parent: V
            } = e,
            W = li(V, L);
          if (V.enteringChildren && W) {
            const {
              delayChildren: ee
            } = W.transition || {};
            K.delay = F1(V.enteringChildren, e, ee);
          }
        }
        return {
          animation: L,
          options: K
        };
      }));
    }
    if (h.size) {
      const v = {};
      if (typeof u.initial != "boolean") {
        const w = li(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        w && w.transition && (v.transition = w.transition);
      }
      h.forEach(w => {
        const y = e.getBaseTarget(w),
          b = e.getValue(w);
        b && (b.liveStyle = !0), v[w] = y ?? null;
      }), p.push({
        animation: v
      });
    }
    let x = !!p.length;
    return o && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (x = !1), o = !1, n = !1, x ? t(p) : Promise.resolve();
  }
  a(s, "animateChanges");
  function m(l, u) {
    if (r[l].isActive === u) return Promise.resolve();
    e.variantChildren?.forEach(p => p.animationState?.setActive(l, u)), r[l].isActive = u;
    const d = s(l);
    for (const p in r) r[p].protectedKeys = {};
    return d;
  }
  return a(m, "setActive"), {
    animateChanges: s,
    setActive: m,
    setAnimateFunction: c,
    getState: a(() => r, "getState"),
    reset: a(() => {
      r = T2(), n = !0;
    }, "reset")
  };
}
a(zB, "createAnimationState");
function GB(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !I2(t, e) : !1;
}
a(GB, "checkVariantsDidChange");
function pi(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
a(pi, "createTypeState");
function T2() {
  return {
    animate: pi(!0),
    whileInView: pi(),
    whileHover: pi(),
    whileTap: pi(),
    whileDrag: pi(),
    whileFocus: pi(),
    exit: pi()
  };
}
a(T2, "createState");
function Zf(e, t) {
  e.min = t.min, e.max = t.max;
}
a(Zf, "copyAxisInto");
function Xo(e, t) {
  Zf(e.x, t.x), Zf(e.y, t.y);
}
a(Xo, "copyBoxInto");
function R2(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
a(R2, "copyAxisDeltaInto");
var KB = 1e-4,
  dte = 1 - KB,
  pte = 1 + KB,
  WB = .01,
  fte = 0 - WB,
  hte = 0 + WB;
function Qr(e) {
  return e.max - e.min;
}
a(Qr, "calcLength");
function $B(e, t, r) {
  return Math.abs(e - t) <= r;
}
a($B, "isNear");
function A2(e, t, r, o = .5) {
  e.origin = o, e.originPoint = Ft(t.min, t.max, e.origin), e.scale = Qr(r) / Qr(t), e.translate = Ft(r.min, r.max, e.origin) - e.originPoint, (e.scale >= dte && e.scale <= pte || isNaN(e.scale)) && (e.scale = 1), (e.translate >= fte && e.translate <= hte || isNaN(e.translate)) && (e.translate = 0);
}
a(A2, "calcAxisDelta");
function Bs(e, t, r, o) {
  A2(e.x, t.x, r.x, o ? o.originX : void 0), A2(e.y, t.y, r.y, o ? o.originY : void 0);
}
a(Bs, "calcBoxDelta");
function P2(e, t, r, o = 0) {
  const n = o ? Ft(r.min, r.max, o) : r.min;
  e.min = n + t.min, e.max = e.min + Qr(t);
}
a(P2, "calcRelativeAxis");
function YB(e, t, r, o) {
  P2(e.x, t.x, r.x, o?.x), P2(e.y, t.y, r.y, o?.y);
}
a(YB, "calcRelativeBox");
function N2(e, t, r, o = 0) {
  const n = o ? Ft(r.min, r.max, o) : r.min;
  e.min = t.min - n, e.max = e.min + Qr(t);
}
a(N2, "calcRelativeAxisPosition");
function Kl(e, t, r, o) {
  N2(e.x, t.x, r.x, o?.x), N2(e.y, t.y, r.y, o?.y);
}
a(Kl, "calcRelativePosition");
function M2(e, t, r, o, n) {
  return e -= t, e = Ul(e, 1 / r, o), n !== void 0 && (e = Ul(e, 1 / n, o)), e;
}
a(M2, "removePointDelta");
function XB(e, t = 0, r = 1, o = .5, n, i = e, c = e) {
  if (ra.test(t) && (t = parseFloat(t), t = Ft(c.min, c.max, t / 100) - c.min), typeof t != "number") return;
  let s = Ft(i.min, i.max, o);
  e === i && (s -= t), e.min = M2(e.min, t, r, s, n), e.max = M2(e.max, t, r, s, n);
}
a(XB, "removeAxisDelta");
function _2(e, t, [r, o, n], i, c) {
  XB(e, t[r], t[o], t[n], t.scale, i, c);
}
a(_2, "removeAxisTransforms");
var xte = ["x", "scaleX", "originX"],
  gte = ["y", "scaleY", "originY"];
function O2(e, t, r, o) {
  _2(e.x, t, xte, r ? r.x : void 0, o ? o.x : void 0), _2(e.y, t, gte, r ? r.y : void 0, o ? o.y : void 0);
}
a(O2, "removeBoxTransforms");
function D2(e) {
  return e.translate === 0 && e.scale === 1;
}
a(D2, "isAxisDeltaZero");
function L2(e) {
  return D2(e.x) && D2(e.y);
}
a(L2, "isDeltaZero");
function F2(e, t) {
  return e.min === t.min && e.max === t.max;
}
a(F2, "axisEquals");
function qB(e, t) {
  return F2(e.x, t.x) && F2(e.y, t.y);
}
a(qB, "boxEquals");
function V2(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
a(V2, "axisEqualsRounded");
function B2(e, t) {
  return V2(e.x, t.x) && V2(e.y, t.y);
}
a(B2, "boxEqualsRounded");
function U2(e) {
  return Qr(e.x) / Qr(e.y);
}
a(U2, "aspectRatio");
function j2(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
a(j2, "axisDeltaEquals");
function En(e) {
  return [e("x"), e("y")];
}
a(En, "eachAxis");
function ZB(e, t, r) {
  let o = "";
  const n = e.x.translate / t.x,
    i = e.y.translate / t.y,
    c = r?.z || 0;
  if ((n || i || c) && (o = `translate3d(${n}px, ${i}px, ${c}px) `), (t.x !== 1 || t.y !== 1) && (o += `scale(${1 / t.x}, ${1 / t.y}) `), r) {
    const {
      transformPerspective: l,
      rotate: u,
      pathRotation: d,
      rotateX: p,
      rotateY: h,
      skewX: f,
      skewY: g
    } = r;
    l && (o = `perspective(${l}px) ${o}`), u && (o += `rotate(${u}deg) `), d && (o += `rotate(${d}deg) `), p && (o += `rotateX(${p}deg) `), h && (o += `rotateY(${h}deg) `), f && (o += `skewX(${f}deg) `), g && (o += `skewY(${g}deg) `);
  }
  const s = e.x.scale * t.x,
    m = e.y.scale * t.y;
  return (s !== 1 || m !== 1) && (o += `scale(${s}, ${m})`), o || "none";
}
a(ZB, "buildProjectionTransform");
var vte = K1.length,
  QB = a(e => typeof e == "string" ? parseFloat(e) : e, "asNumber"),
  JB = a(e => typeof e == "number" || Be.test(e), "isPx");
function e6(e, t, r, o, n, i) {
  n ? (e.opacity = Ft(0, r.opacity ?? 1, bte(o)), e.opacityExit = Ft(t.opacity ?? 1, 0, wte(o))) : i && (e.opacity = Ft(t.opacity ?? 1, r.opacity ?? 1, o));
  for (let c = 0; c < vte; c++) {
    const s = K1[c];
    let m = H2(t, s),
      l = H2(r, s);
    if (m === void 0 && l === void 0) continue;
    m || (m = 0), l || (l = 0), m === 0 || l === 0 || JB(m) === JB(l) ? (e[s] = Math.max(Ft(QB(m), QB(l), o), 0), (ra.test(l) || ra.test(m)) && (e[s] += "%")) : e[s] = l;
  }
  (t.rotate || r.rotate) && (e.rotate = Ft(t.rotate || 0, r.rotate || 0, o));
}
a(e6, "mixValues");
function H2(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
a(H2, "getRadius");
var bte = z2(0, .5, wF),
  wte = z2(.5, .95, yn);
function z2(e, t, r) {
  return o => o < e ? 0 : o > t ? 1 : r(Is(e, t, o));
}
a(z2, "compress");
function G2(e, t, r) {
  const o = Er(e) ? e : na(e);
  return o.start(Nf("", o, t, r)), o.animation;
}
a(G2, "animateSingleValue");
function Us(e, t, r, o = {
  passive: !0
}) {
  return e.addEventListener(t, r, o), () => e.removeEventListener(t, r, o);
}
a(Us, "addDomEvent");
var yte = a((e, t) => e.depth - t.depth, "compareByDepth"),
  Ste = class {
    static {
      a(this, "FlatTree");
    }
    constructor() {
      this.children = [], this.isDirty = !1;
    }
    add(e) {
      df(this.children, e), this.isDirty = !0;
    }
    remove(e) {
      si(this.children, e), this.isDirty = !0;
    }
    forEach(e) {
      this.isDirty && this.children.sort(yte), this.isDirty = !1, this.children.forEach(e);
    }
  };
function t6(e, t) {
  const r = Br.now(),
    o = a(({
      timestamp: n
    }) => {
      const i = n - r;
      i >= t && (Aa(o), e(i - t));
    }, "checkElapsed");
  return Pt.setup(o, !0), () => Aa(o);
}
a(t6, "delay");
function Wl(e) {
  return Er(e) ? e.get() : e;
}
a(Wl, "resolveMotionValue");
var Cte = class {
    static {
      a(this, "NodeStack");
    }
    constructor() {
      this.members = [];
    }
    add(e) {
      df(this.members, e);
      for (let t = this.members.length - 1; t >= 0; t--) {
        const r = this.members[t];
        if (r === e || r === this.lead || r === this.prevLead) continue;
        const o = r.instance;
        (!o || o.isConnected === !1) && !r.snapshot && (si(this.members, r), r.unmount());
      }
      e.scheduleRender();
    }
    remove(e) {
      if (si(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
        const t = this.members[this.members.length - 1];
        t && this.promote(t);
      }
    }
    relegate(e) {
      for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
        const r = this.members[t];
        if (r.isPresent !== !1 && r.instance?.isConnected !== !1) return this.promote(r), !0;
      }
      return !1;
    }
    promote(e, t) {
      const r = this.lead;
      if (e !== r && (this.prevLead = r, this.lead = e, e.show(), r)) {
        r.updateSnapshot(), e.scheduleRender();
        const {
            layoutDependency: o
          } = r.options,
          {
            layoutDependency: n
          } = e.options;
        (o === void 0 || o !== n) && (e.resumeFrom = r, t && (r.preserveOpacity = !0), r.snapshot && (e.snapshot = r.snapshot, e.snapshot.latestValues = r.animationValues || r.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && r.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach(e => {
        e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
      });
    }
    scheduleRender() {
      this.members.forEach(e => e.instance && e.scheduleRender(!1));
    }
    removeLeadSnapshot() {
      this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
  },
  Qf = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
  },
  ac = {
    nodes: 0,
    calculatedTargetDeltas: 0,
    calculatedProjections: 0
  },
  K2 = ["", "X", "Y", "Z"],
  Ete = 1e3,
  kte = 0;
function Jf(e, t, r, o) {
  const {
    latestValues: n
  } = t;
  n[e] && (r[e] = n[e], t.setStaticValue(e, 0), o && (o[e] = 0));
}
a(Jf, "resetDistortingTransform");
function W2(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
  const {
    visualElement: t
  } = e.options;
  if (!t) return;
  const r = z1(t);
  if (window.MotionHasOptimisedAnimation(r, "transform")) {
    const {
      layout: n,
      layoutId: i
    } = e.options;
    window.MotionCancelOptimisedAnimation(r, "transform", Pt, !(n || i));
  }
  const {
    parent: o
  } = e;
  o && !o.hasCheckedOptimisedAppear && W2(o);
}
a(W2, "cancelTreeOptimisedTransformAnimations");