var XV = class extends P1 {
    static {
      a(this, "DOMKeyframesResolver");
    }
    constructor(e, t, r, o, n) {
      super(e, t, r, o, n, !0);
    }
    readKeyframes() {
      const {
        unresolvedKeyframes: e,
        element: t,
        name: r
      } = this;
      if (!t || !t.current) return;
      super.readKeyframes();
      for (let l = 0; l < e.length; l++) {
        let u = e[l];
        if (typeof u == "string" && (u = u.trim(), Zy(u))) {
          const d = B1(u, t.current);
          d !== void 0 && (e[l] = d), l === e.length - 1 && (this.finalKeyframe = u);
        }
      }
      if (this.resolveNoneKeyframes(), !j1.has(r) || e.length !== 2) return;
      const [o, n] = e;
      if (typeof o == "number" && typeof n == "number") return;
      const i = WV(o),
        c = WV(n),
        s = Qy(o),
        m = Qy(n);
      if (s !== m && tc[r]) {
        this.needsMeasurement = !0;
        return;
      }
      if (i !== c) if (gV(i) && gV(c)) for (let l = 0; l < e.length; l++) {
        const u = e[l];
        typeof u == "string" && (e[l] = parseFloat(u));
      } else tc[r] && (this.needsMeasurement = !0);
    }
    resolveNoneKeyframes() {
      const {
          unresolvedKeyframes: e,
          name: t
        } = this,
        r = [];
      for (let o = 0; o < e.length; o++) (e[o] === null || $V(e[o])) && r.push(o);
      r.length && YV(e, r, t);
    }
    measure() {
      const {
        element: e,
        name: t
      } = this;
      return tc[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
    }
    measureInitialState() {
      const {
        element: e,
        unresolvedKeyframes: t,
        name: r
      } = this;
      if (!e || !e.current) return;
      r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), t[0] = this.measuredOrigin;
      const o = t[t.length - 1];
      o !== void 0 && this.motionValue?.jump(o, !1);
    }
    measureEndState() {
      const {
        element: e,
        unresolvedKeyframes: t
      } = this;
      if (!e || !e.current) return;
      this.motionValue?.jump(this.measuredOrigin, !1);
      const r = t.length - 1,
        o = t[r];
      t[r] = this.measure(), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), this.removedTransforms?.length && this.removedTransforms.forEach(([n, i]) => {
        e.getValue(n).set(i);
      }), this.resolveNoneKeyframes();
    }
  },
  K1 = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"],
  W1 = [];
function qV(e) {
  ta(typeof e.test == "function" && typeof e.read == "function", "Effects passed to animate.addEffect() need test() and read().", "effect-missing-test"), $1(e), W1.unshift(e);
}
a(qV, "addEffect");
function $1(e) {
  si(W1, e);
}
a($1, "removeEffect");
function ZV(e) {
  return W1.find(t => t.test(e));
}
a(ZV, "findEffect");
function Y1(e, t, r = {}, o) {
  const n = [],
    {
      velocity: i
    } = r,
    c = r.reduceMotion ?? o?.shouldReduceMotion;
  for (const m in t) {
    if (m === "transition" || m === "transitionEnd") continue;
    const l = t[m];
    if (l === void 0) continue;
    const u = e(m),
      d = u.get();
    if (d !== void 0 && !u.isAnimating() && !Array.isArray(l) && l === d && !i) {
      Pt.update(() => u.set(l));
      continue;
    }
    u.start(Nf(m, u, l, c && j1.has(m) ? {
      type: !1
    } : r, o)), u.animation && n.push(u.animation);
  }
  const {
    transitionEnd: s
  } = t;
  if (s) {
    const m = a(() => Pt.update(() => {
      for (const l in s) e(l).set(s[l]);
    }), "applyTransitionEnd");
    n.length ? Promise.all(n).then(m) : m();
  }
  return n;
}
a(Y1, "animateValues");
function X1(e, t, r, o, n) {
  return Y1(i => {
    let c = e.get(t, i);
    if (!c) {
      let s;
      if (!n) {
        const m = r[i];
        s = QV(m) ?? e.read(t, i, m), ta(s !== void 0, `"${i}" can't be read from the animated subject. Provide [from, to] keyframes.`, "effect-unreadable-value");
      }
      c = na(s, {
        owner: n
      }), e(t, {
        [i]: c
      });
    }
    return c;
  }, r, o, n);
}
a(X1, "animateEffectSubject");
function QV(e) {
  const t = Array.isArray(e) ? e[0] : void 0;
  return t === null ? void 0 : t;
}
a(QV, "firstKeyframe");
function oc(e) {
  return jy(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
a(oc, "isHTMLElement");
function nc(e) {
  return jy(e) && "ownerSVGElement" in e;
}
a(nc, "isSVGElement");
var Ma = a((e, t) => t && typeof e == "number" ? t.transform(e) : e, "getValueAsType");
function Df(e, t, r) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    let o = document;
    t && (o = t.current);
    const n = r?.[e] ?? o.querySelectorAll(e);
    return n ? Array.from(n) : [];
  }
  return Array.from(e).filter(o => o != null);
}
a(Df, "resolveElements");
var Fee = class {
  static {
    a(this, "MotionValueState");
  }
  constructor(e = Pt.render) {
    this.step = e, this.values = new Map(), this.pending = [], this.numPending = 0, this.flush = () => {
      const {
        pending: t,
        numPending: r
      } = this;
      this.numPending = 0;
      for (let o = 0; o < r; o++) t[o]();
    };
  }
  set(e, t, r, o) {
    if (this.values.get(e)?.onRemove(), o) for (const s of this.values.values()) s.value === o && (r = s.render);
    const n = a(() => r && this.schedule(r), "onChange");
    t.get() !== void 0 && n();
    const i = t.on("change", n),
      c = a(() => {
        i(), r && !o && this.cancel(r), this.values.delete(e);
      }, "onRemove");
    return this.values.set(e, {
      value: t,
      render: o ? void 0 : r,
      onRemove: c
    }), c;
  }
  get(e) {
    return this.values.get(e)?.value;
  }
  release() {
    const e = new Map();
    return this.values.forEach((t, r) => {
      e.set(r, t.value), t.onRemove();
    }), this.transformKeys = this.transformValues = void 0, e;
  }
  schedule(e) {
    const {
      pending: t,
      numPending: r
    } = this;
    for (let o = 0; o < r; o++) if (t[o] === e) return;
    r || this.step(this.flush), t[this.numPending++] = e;
  }
  cancel(e) {
    const {
      pending: t
    } = this;
    for (let r = 0; r < this.numPending; r++) if (t[r] === e) {
      t[r] = t[--this.numPending];
      return;
    }
  }
};
function Lf(e, {
  step: t,
  ...r
} = {}) {
  const o = new WeakMap();
  return Object.assign(a((i, c) => {
    const s = o.get(i) ?? new Fee(t);
    o.set(i, s);
    const m = [];
    for (const l in c) {
      const u = c[l],
        d = e(i, s, l, u);
      m.push(d);
    }
    return () => {
      for (const l of m) l();
    };
  }, "effect"), r, {
    get: a((i, c) => o.get(i)?.get(c), "get"),
    flush: a(i => o.get(i)?.flush(), "flush"),
    state: a(i => o.get(i), "state")
  });
}
a(Lf, "createEffect");
var Vee = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
  },
  JV = {};
function eB(e) {
  let t = "";
  const {
    transformKeys: r = [],
    transformValues: o = {}
  } = e;
  for (let i = 0; i < r.length; i++) {
    const c = r[i],
      s = o[c].get();
    if (s === void 0) continue;
    (typeof s == "number" ? s : parseFloat(s)) !== (c.startsWith("scale") ? 1 : 0) && (t += (t && " ") + (JV[c] || (JV[c] = (Vee[c] || c) + "(")) + Ma(s, y1[c]) + ")");
  }
  const n = e.get("pathRotation")?.get();
  return n && (t += (t && " ") + "rotate(" + Ma(n, y1.pathRotation) + ")"), t || "none";
}
a(eB, "buildTransform");
var Bee = new Set(["originX", "originY", "originZ"]),
  q1 = a((e, t) => Ma(e.get(t)?.get(), oa[t]), "styleValue"),
  Z1 = a((e, t, r, o) => {
    let n, i;
    if (Na.has(r)) {
      if (r !== "pathRotation") {
        const c = t.transformKeys ?? (t.transformKeys = []);
        (t.transformValues ?? (t.transformValues = {}))[r] = o, c.includes(r) || (c.push(r), c.sort((s, m) => mi.indexOf(s) - mi.indexOf(m)));
      }
      t.get("transform") || (!oc(e) && !t.get("transformBox") && Z1(e, t, "transformBox", new Bl("fill-box")), t.set("transform", new Bl("none"), () => {
        e.style.transform = eB(t);
      })), i = t.get("transform");
    } else Bee.has(r) ? (t.get("transformOrigin") || t.set("transformOrigin", new Bl(""), () => {
      const c = q1(t, "originX") ?? "50%",
        s = q1(t, "originY") ?? "50%",
        m = q1(t, "originZ") ?? 0;
      e.style.transformOrigin = `${c} ${s} ${m}`;
    }), i = t.get("transformOrigin")) : Ll(r) ? n = a(() => {
      e.style.setProperty(r, o.get());
    }, "render") : n = a(() => {
      e.style[r] = Ma(o.get(), oa[r]);
    }, "render");
    return t.set(r, o, n, i);
  }, "addStyleValue"),
  Uee = a(e => oc(e) || nc(e), "isStyleSubject"),
  tB = a((e, t) => {
    if (Na.has(t)) return hV(e, t);
    const r = getComputedStyle(e),
      o = Ll(t) ? r.getPropertyValue(t) : r[t];
    return typeof o == "string" && o.trim() || 0;
  }, "readStyleValue"),
  jee = Lf(Z1, {
    test: Uee,
    read: tB
  }),
  Hee = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
  },
  zee = mi.length;
function rB(e, t, r) {
  let o = "",
    n = !0;
  for (let c = 0; c < zee; c++) {
    const s = mi[c],
      m = e[s];
    if (m === void 0) continue;
    let l = !0;
    if (typeof m == "number") l = m === (s.startsWith("scale") ? 1 : 0);else {
      const u = parseFloat(m);
      l = s.startsWith("scale") ? u === 1 : u === 0;
    }
    if (!l || r) {
      const u = Ma(m, oa[s]);
      if (!l) {
        n = !1;
        const d = Hee[s] || s;
        o += `${d}(${u}) `;
      }
      r && (t[s] = u);
    }
  }
  const i = e.pathRotation;
  return i && (n = !1, o += `rotate(${Ma(i, oa.pathRotation)}) `), o = o.trim(), r ? o = r(t, n ? "" : o) : n && (o = "none"), o;
}
a(rB, "buildTransform");
function Ff(e, t, r) {
  const {
    style: o,
    vars: n,
    transformOrigin: i
  } = e;
  let c = !1,
    s = !1;
  for (const m in t) {
    const l = t[m];
    if (Na.has(m)) {
      c = !0;
      continue;
    } else if (AF(m)) {
      n[m] = l;
      continue;
    } else {
      const u = Ma(l, oa[m]);
      m.startsWith("origin") ? (s = !0, i[m] = u) : o[m] = u;
    }
  }
  if (t.transform || (c || r ? o.transform = rB(t, e.transform, r) : o.transform && (o.transform = "none")), s) {
    const {
      originX: m = "50%",
      originY: l = "50%",
      originZ: u = 0
    } = i;
    o.transformOrigin = `${m} ${l} ${u}`;
  }
}
a(Ff, "buildHTMLStyles");
var Gee = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
  },
  Kee = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
  };
function oB(e, t, r = 1, o = 0, n = !0) {
  e.pathLength = 1;
  const i = n ? Gee : Kee;
  e[i.offset] = `${-o}`, e[i.array] = `${t} ${r}`;
}
a(oB, "buildSVGPath");
var Q1 = ["transform", "opacity", "offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function J1(e, {
  attrX: t,
  attrY: r,
  attrScale: o,
  pathLength: n,
  pathSpacing: i = 1,
  pathOffset: c = 0,
  ...s
}, m, l, u) {
  if (Ff(e, s, l), m) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const {
    attrs: d,
    style: p
  } = e;
  for (const h of Q1) d[h] !== void 0 && (p[h] = d[h], delete d[h]);
  (p.transform || d.transformOrigin) && (p.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), p.transform && (p.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox), t !== void 0 && (d.x = t), r !== void 0 && (d.y = r), o !== void 0 && (d.scale = o), n !== void 0 && oB(d, n, i, c, !1);
}
a(J1, "buildSVGAttrs");
function nB(e, t) {
  if (!(t in e)) return !1;
  const r = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
  return r && typeof r.set == "function";
}
a(nB, "canSetAsProperty");
var aB = a((e, t, r, o, n = r) => {
  const i = nB(e, n);
  !i && (n.startsWith("data") || n.startsWith("aria")) && (n = Os(n));
  const c = oa[r] || oa[n],
    s = i ? () => {
      e[n] = Ma(o.get(), oa[r]);
    } : () => {
      const m = Ma(o.get(), c);
      m == null ? e.removeAttribute(n) : e.setAttribute(n, String(m));
    };
  return t.set(r, o, s);
}, "addAttrValue");
function iB(e, t, r, o) {
  return Pt.render(() => e.setAttribute("pathLength", "1")), r === "pathOffset" ? t.set(r, o, () => {
    const n = o.get();
    e.setAttribute("stroke-dashoffset", `${-n}`);
  }) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new Bl("1 1"), () => {
    const n = t.get("pathLength")?.get() ?? 1,
      i = t.get("pathSpacing")?.get();
    e.setAttribute("stroke-dasharray", `${n} ${i ?? 1 - Number(n)}`);
  }), t.set(r, o, void 0, t.get("stroke-dasharray")));
}
a(iB, "addSVGPathValue");
var Wee = a((e, t, r, o) => r.startsWith("path") ? iB(e, t, r, o) : r.startsWith("attr") ? aB(e, t, r, o, e2(r)) : (Ll(r) || r in e.style ? Z1 : aB)(e, t, r, o), "addSVGValue"),
  $ee = a((e, t) => Na.has(t) ? oa[t]?.default || 0 : Ll(t) || Q1.includes(t) ? tB(e, t) : (t = e2(t), e.getAttribute(Os(t)) ?? e.getAttribute(t) ?? void 0), "readSVGValue"),
  Yee = Lf(Wee, {
    test: nc,
    read: $ee
  });
function e2(e) {
  return e.replace(/^attr([A-Z])/, (t, r) => r.toLowerCase());
}
a(e2, "convertAttrKey");
function t2({
  top: e,
  left: t,
  right: r,
  bottom: o
}) {
  return {
    x: {
      min: t,
      max: r
    },
    y: {
      min: e,
      max: o
    }
  };
}
a(t2, "convertBoundingBoxToBox");
function cB({
  x: e,
  y: t
}) {
  return {
    top: t.min,
    right: e.max,
    bottom: t.max,
    left: e.min
  };
}
a(cB, "convertBoxToBoundingBox");
function sB(e, t) {
  if (!t) return e;
  const r = t({
      x: e.left,
      y: e.top
    }),
    o = t({
      x: e.right,
      y: e.bottom
    });
  return {
    top: r.y,
    left: r.x,
    bottom: o.y,
    right: o.x
  };
}
a(sB, "transformBoxPoints");
function Vf(e) {
  return e === void 0 || e === 1;
}
a(Vf, "isIdentityScale");
function Bf({
  scale: e,
  scaleX: t,
  scaleY: r
}) {
  return !Vf(e) || !Vf(t) || !Vf(r);
}
a(Bf, "hasScale");
function ui(e) {
  return Bf(e) || r2(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
a(ui, "hasTransform");
function r2(e) {
  return o2(e.x) || o2(e.y);
}
a(r2, "has2DTranslate");
function o2(e) {
  return e && e !== "0%";
}
a(o2, "is2DTranslate");
function Ul(e, t, r) {
  const o = e - r,
    n = t * o;
  return r + n;
}
a(Ul, "scalePoint");
function n2(e, t, r, o, n) {
  return n !== void 0 && (e = Ul(e, n, o)), Ul(e, r, o) + t;
}
a(n2, "applyPointDelta");
function Uf(e, t = 0, r = 1, o, n) {
  e.min = n2(e.min, t, r, o, n), e.max = n2(e.max, t, r, o, n);
}
a(Uf, "applyAxisDelta");
function a2(e, {
  x: t,
  y: r
}) {
  Uf(e.x, t.translate, t.scale, t.originPoint), Uf(e.y, r.translate, r.scale, r.originPoint);
}
a(a2, "applyBoxDelta");
var mB = .999999999999,
  lB = 1.0000000000001;
function uB(e, t, r, o = !1) {
  const n = r.length;
  if (!n) return;
  t.x = t.y = 1;
  let i, c;
  for (let s = 0; s < n; s++) {
    i = r[s], c = i.projectionDelta;
    const {
      visualElement: m
    } = i.options;
    m && m.props.style && m.props.style.display === "contents" || (o && i.options.layoutScroll && i.scroll && i !== i.root && (Sn(e.x, -i.scroll.offset.x), Sn(e.y, -i.scroll.offset.y)), c && (t.x *= c.x.scale, t.y *= c.y.scale, a2(e, c)), o && ui(i.latestValues) && jl(e, i.latestValues, i.layout?.layoutBox));
  }
  t.x < lB && t.x > mB && (t.x = 1), t.y < lB && t.y > mB && (t.y = 1);
}
a(uB, "applyTreeDeltas");
function Sn(e, t) {
  e.min += t, e.max += t;
}
a(Sn, "translateAxis");
function i2(e, t, r, o, n = .5) {
  const i = Ft(e.min, e.max, n);
  Uf(e, t, r, i, o);
}
a(i2, "transformAxis");
function c2(e, t) {
  return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
a(c2, "resolveAxisTranslate");
function jl(e, t, r) {
  const o = r ?? e;
  i2(e.x, c2(t.x, o.x), t.scaleX, t.scale, t.originX), i2(e.y, c2(t.y, o.y), t.scaleY, t.scale, t.originY);
}
a(jl, "transformBox");
function jf(e, t) {
  return t2(sB(e.getBoundingClientRect(), t));
}
a(jf, "measureViewportBox");
function dB(e, t, r) {
  const o = jf(e, r),
    {
      scroll: n
    } = t;
  return n && (Sn(o.x, n.offset.x), Sn(o.y, n.offset.y)), o;
}
a(dB, "measurePageBox");
var Xee = {},
  qee = a(e => nc(e) ? Yee : jee, "getElementEffect"),
  Zee = class {
    static {
      a(this, "EffectSubject");
    }
    constructor(e, t) {
      this.effect = e, this.current = t, this.KeyframeResolver = XV;
    }
    getValue(e) {
      return this.effect.get(this.current, e);
    }
    readValue(e, t) {
      return this.effect.read(this.current, e, t);
    }
    render() {
      this.effect.flush(this.current);
    }
    measureViewportBox() {
      return jf(this.current);
    }
    getProps() {
      return Xee;
    }
  };
function pB(e, t, r, o) {
  if (o) return Y1(i => o.getValue(i, null), t, r, o);
  const n = qee(e);
  return X1(n, e, t, r, new Zee(n, e));
}
a(pB, "animateElement");
var Qee = Lf((e, t, r, o) => t.set(r, o, () => {
    e[r] = o.get();
  }), {
    test: a(e => jy(e), "test"),
    read: a((e, t) => {
      const r = e[t];
      return typeof r == "string" || typeof r == "number" ? r : void 0;
    }, "read")
  }),
  {
    schedule: s2,
    cancel: Zse
  } = Xy(queueMicrotask, !1),
  Cn = {
    x: !1,
    y: !1
  };
function m2() {
  return Cn.x || Cn.y;
}
a(m2, "isDragActive");
function fB(e) {
  return e === "x" || e === "y" ? Cn[e] ? null : (Cn[e] = !0, () => {
    Cn[e] = !1;
  }) : Cn.x || Cn.y ? null : (Cn.x = Cn.y = !0, () => {
    Cn.x = Cn.y = !1;
  });
}
a(fB, "setDragLock");
function l2(e, t) {
  const r = Df(e),
    o = new AbortController(),
    n = {
      passive: !0,
      ...t,
      signal: o.signal
    };
  return [r, n, a(() => o.abort(), "cancel")];
}
a(l2, "setupGesture");
function hB(e) {
  return !(e.pointerType === "touch" || m2());
}
a(hB, "isValidHover");
function xB(e, t, r = {}) {
  const [o, n, i] = l2(e, r);
  return o.forEach(c => {
    let s = !1,
      m = !1,
      l;
    const u = a(() => {
        c.removeEventListener("pointerleave", f);
      }, "removePointerLeave"),
      d = a(x => {
        l && (l(x), l = void 0), u();
      }, "endHover"),
      p = a(x => {
        s = !1, window.removeEventListener("pointerup", p), window.removeEventListener("pointercancel", p), m && (m = !1, d(x));
      }, "onPointerUp"),
      h = a(() => {
        s = !0, window.addEventListener("pointerup", p, n), window.addEventListener("pointercancel", p, n);
      }, "onPointerDown"),
      f = a(x => {
        if (x.pointerType !== "touch") {
          if (s) {
            m = !0;
            return;
          }
          d(x);
        }
      }, "onPointerLeave"),
      g = a(x => {
        if (!hB(x)) return;
        m = !1;
        const v = t(c, x);
        typeof v == "function" && (l = v, c.addEventListener("pointerleave", f, n));
      }, "onPointerEnter");
    c.addEventListener("pointerenter", g, n), c.addEventListener("pointerdown", h, n);
  }), i;
}
a(xB, "hover");
var gB = a((e, t) => t ? e === t ? !0 : gB(e, t.parentElement) : !1, "isNodeOrChild"),
  u2 = a(e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, "isPrimaryPointer"),
  Jee = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function vB(e) {
  return Jee.has(e.tagName) || e.isContentEditable === !0;
}
a(vB, "isElementKeyboardAccessible");
var ete = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function bB(e) {
  return ete.has(e.tagName) || e.isContentEditable === !0;
}
a(bB, "isElementTextInput");
var Hf = new WeakSet();
function d2(e) {
  return t => {
    t.key === "Enter" && e(t);
  };
}
a(d2, "filterEvents");
function zf(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, {
    isPrimary: !0,
    bubbles: !0
  }));
}
a(zf, "firePointerEvent");
var tte = a((e, t) => {
  const r = e.currentTarget;
  if (!r) return;
  const o = d2(() => {
    if (Hf.has(r)) return;
    zf(r, "down");
    const n = d2(() => {
        zf(r, "up");
      }),
      i = a(() => zf(r, "cancel"), "handleBlur");
    r.addEventListener("keyup", n, t), r.addEventListener("blur", i, t);
  });
  r.addEventListener("keydown", o, t), r.addEventListener("blur", () => r.removeEventListener("keydown", o), t);
}, "enableKeyboardPress");
function p2(e) {
  return u2(e) && !m2();
}
a(p2, "isValidPressEvent");
var wB = new WeakSet();
function yB(e, t, r = {}) {
  const [o, n, i] = l2(e, r),
    c = a(s => {
      const m = s.currentTarget;
      if (!p2(s) || wB.has(s)) return;
      Hf.add(m), r.stopPropagation && wB.add(s);
      const l = t(m, s),
        u = {
          ...n,
          capture: !0
        },
        d = a((f, g) => {
          window.removeEventListener("pointerup", p, u), window.removeEventListener("pointercancel", h, u), Hf.has(m) && Hf.delete(m), p2(f) && typeof l == "function" && l(f, {
            success: g
          });
        }, "onPointerEnd"),
        p = a(f => {
          d(f, m === window || m === document || r.useGlobalTarget || gB(m, f.target));
        }, "onPointerUp"),
        h = a(f => {
          d(f, !1);
        }, "onPointerCancel");
      window.addEventListener("pointerup", p, u), window.addEventListener("pointercancel", h, u);
    }, "startPress");
  return o.forEach(s => {
    (r.useGlobalTarget ? window : s).addEventListener("pointerdown", c, n), oc(s) && (s.addEventListener("focus", l => tte(l, n)), !vB(s) && !s.hasAttribute("tabindex") && (s.tabIndex = 0));
  }), i;
}
a(yB, "press");
var Gf = new WeakMap(),
  Kf,
  SB = a((e, t, r) => (o, n) => n && n[0] ? n[0][e + "Size"] : nc(o) && "getBBox" in o ? o.getBBox()[t] : o[r], "getSize"),
  rte = SB("inline", "width", "offsetWidth"),
  ote = SB("block", "height", "offsetHeight");
function CB({
  target: e,
  borderBoxSize: t
}) {
  Gf.get(e)?.forEach(r => {
    r(e, {
      get width() {
        return rte(e, t);
      },
      get height() {
        return ote(e, t);
      }
    });
  });
}
a(CB, "notifyTarget");
function EB(e) {
  e.forEach(CB);
}
a(EB, "notifyAll");
function kB() {
  typeof ResizeObserver > "u" || (Kf = new ResizeObserver(EB));
}
a(kB, "createResizeObserver");
function IB(e, t) {
  Kf || kB();
  const r = Df(e);
  return r.forEach(o => {
    let n = Gf.get(o);
    n || (n = new Set(), Gf.set(o, n)), n.add(t), Kf?.observe(o);
  }), () => {
    r.forEach(o => {
      const n = Gf.get(o);
      n?.delete(t), n?.size || Kf?.unobserve(o);
    });
  };
}
a(IB, "resizeElement");
var Wf = new Set(),
  Ds;
function TB() {
  Ds = a(() => {
    const e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Wf.forEach(t => t(e));
  }, "windowResizeHandler"), window.addEventListener("resize", Ds);
}
a(TB, "createWindowResizeHandler");
function RB(e) {
  return Wf.add(e), Ds || TB(), () => {
    Wf.delete(e), !Wf.size && typeof Ds == "function" && (window.removeEventListener("resize", Ds), Ds = void 0);
  };
}
a(RB, "resizeWindow");
function f2(e, t) {
  return typeof e == "function" ? RB(e) : IB(e, t);
}
a(f2, "resize");
var Ls = {
  value: null,
  addProjectionMetrics: null
};
function AB(e) {
  return nc(e) && e.tagName === "svg";
}
a(AB, "isSVGSVGElement");
function PB(...e) {
  const t = !Array.isArray(e[0]),
    r = t ? 0 : -1,
    o = e[0 + r],
    n = e[1 + r],
    i = e[2 + r],
    c = e[3 + r],
    s = d1(n, i, c);
  return t ? s(o) : s;
}
a(PB, "transform");
var NB = a(() => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
  }), "createAxisDelta"),
  Fs = a(() => ({
    x: NB(),
    y: NB()
  }), "createDelta"),
  MB = a(() => ({
    min: 0,
    max: 0
  }), "createAxis"),
  kr = a(() => ({
    x: MB(),
    y: MB()
  }), "createBox"),
  _B = new WeakMap();
function Hl(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
a(Hl, "isAnimationControls");
function Vs(e) {
  return typeof e == "string" || Array.isArray(e);
}
a(Vs, "isVariantLabel");
var h2 = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
  $f = ["initial", ...h2];
function zl(e) {
  if (Hl(e.animate)) return !0;
  for (let t = 0; t < $f.length; t++) if (Vs(e[$f[t]])) return !0;
  return !1;
}
a(zl, "isControllingVariants");
function x2(e) {
  return !!(zl(e) || e.variants);
}
a(x2, "isVariantNode");
function OB(e, t, r) {
  for (const o in t) {
    const n = t[o],
      i = r[o];
    if (Er(n)) e.addValue(o, n);else if (Er(i)) e.addValue(o, na(n, {
      owner: e
    }));else if (i !== n) if (e.hasValue(o)) {
      const c = e.getValue(o);
      c.liveStyle === !0 ? c.jump(n) : c.hasAnimated || c.set(n);
    } else {
      const c = e.getStaticValue(o);
      e.addValue(o, na(c !== void 0 ? c : n, {
        owner: e
      }));
    }
  }
  for (const o in r) t[o] === void 0 && e.removeValue(o);
  return t;
}
a(OB, "updateMotionValuesFromProps");
var Yf = {
    current: null
  },
  g2 = {
    current: !1
  },
  nte = typeof window < "u";
function v2() {
  if (g2.current = !0, !!nte) if (window.matchMedia) {
    const e = window.matchMedia("(prefers-reduced-motion)"),
      t = a(() => Yf.current = e.matches, "setReducedMotionPreferences");
    e.addEventListener("change", t), t();
  } else Yf.current = !1;
}
a(v2, "initPrefersReducedMotion");
var DB = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"],
  Xf = {};
function b2(e) {
  Xf = e;
}
a(b2, "setFeatureDefinitions");
function LB() {
  return Xf;
}
a(LB, "getFeatureDefinitions");
var ate = class {
    static {
      a(this, "VisualElement");
    }
    scrapeMotionValuesFromProps(e, t, r) {
      return {};
    }
    constructor({
      parent: e,
      props: t,
      presenceContext: r,
      reducedMotionConfig: o,
      skipAnimations: n,
      blockInitialAnimation: i,
      visualState: c
    }, s = {}) {
      this.current = null, this.children = new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = new Map(), this.KeyframeResolver = P1, this.features = {}, this.valueSubscriptions = new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
      }, this.renderScheduledAt = 0, this.scheduleRender = () => {
        const p = Br.now();
        this.renderScheduledAt < p && (this.renderScheduledAt = p, Pt.render(this.render, !1, !0));
      };
      const {
        latestValues: m,
        renderState: l
      } = c;
      this.latestValues = m, this.baseTarget = {
        ...m
      }, this.initialValues = t.initial ? {
        ...m
      } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = r, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = n, this.options = s, this.blockInitialAnimation = !!i, this.isControllingVariants = zl(t), this.isVariantNode = x2(t), this.isVariantNode && (this.variantChildren = new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
      const {
        willChange: u,
        ...d
      } = this.scrapeMotionValuesFromProps(t, {}, this);
      for (const p in d) {
        const h = d[p];
        m[p] !== void 0 && Er(h) && h.set(m[p]);
      }
    }
    mount(e) {
      if (this.hasBeenMounted) for (const t in this.initialValues) this.values.get(t)?.jump(this.initialValues[t]), this.latestValues[t] = this.initialValues[t];
      this.current = e, _B.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, r) => this.bindToMotionValue(r, t)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (g2.current || v2(), this.shouldReduceMotion = Yf.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
    }
    unmount() {
      this.projection && this.projection.unmount(), Aa(this.notifyUpdate), Aa(this.render), this.valueSubscriptions.forEach(e => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
      for (const e in this.events) this.events[e].clear();
      for (const e in this.features) {
        const t = this.features[e];
        t && (t.unmount(), t.isMounted = !1);
      }
      this.current = null;
    }
    addChild(e) {
      this.children.add(e), this.enteringChildren ?? (this.enteringChildren = new Set()), this.enteringChildren.add(e);
    }
    removeChild(e) {
      this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
    }
    bindToMotionValue(e, t) {
      if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), t.accelerate && D1.has(e) && this.current instanceof HTMLElement) {
        const {
            factory: i,
            keyframes: c,
            times: s,
            ease: m,
            duration: l
          } = t.accelerate,
          u = new kV({
            element: this.current,
            name: e,
            keyframes: c,
            times: s,
            ease: m,
            duration: ho(l)
          }),
          d = i(u);
        this.valueSubscriptions.set(e, () => {
          d(), u.cancel();
        });
        return;
      }
      const r = Na.has(e);
      r && this.onBindTransform && this.onBindTransform();
      const o = t.on("change", i => {
        this.latestValues[e] = i, this.props.onUpdate && Pt.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
      });
      let n;
      typeof window < "u" && window.MotionCheckAppearSync && (n = window.MotionCheckAppearSync(this, e, t)), this.valueSubscriptions.set(e, () => {
        o(), n && n();
      });
    }
    sortNodePosition(e) {
      return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
    }
    updateFeatures() {
      let e = "animation";
      for (e in Xf) {
        const t = Xf[e];
        if (!t) continue;
        const {
          isEnabled: r,
          Feature: o
        } = t;
        if (!this.features[e] && o && r(this.props) && (this.features[e] = new o(this)), this.features[e]) {
          const n = this.features[e];
          n.isMounted ? n.update() : (n.mount(), n.isMounted = !0);
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current ? this.measureInstanceViewportBox(this.current, this.props) : kr();
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t) {
      this.latestValues[e] = t;
    }
    update(e, t) {
      (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
      for (let r = 0; r < DB.length; r++) {
        const o = DB[r];
        this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](), delete this.propEventSubscriptions[o]);
        const n = "on" + o,
          i = e[n];
        i && (this.propEventSubscriptions[o] = this.on(o, i));
      }
      this.prevMotionValues = OB(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      return this.props.variants ? this.props.variants[e] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
    }
    addVariantChild(e) {
      const t = this.getClosestVariantNode();
      if (t) return t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e);
    }
    addValue(e, t) {
      const r = this.values.get(e);
      t !== r && (r && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t), this.latestValues[e] = t.get());
    }
    removeValue(e) {
      this.values.delete(e);
      const t = this.valueSubscriptions.get(e);
      t && (t(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t) {
      if (this.props.values && this.props.values[e]) return this.props.values[e];
      let r = this.values.get(e);
      return r === void 0 && t !== void 0 && (r = na(t === null ? void 0 : t, {
        owner: this
      }), this.addValue(e, r)), r;
    }
    readValue(e, t) {
      let r = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
      return r != null && (typeof r == "string" && (Uy(r) || Hy(r)) ? r = parseFloat(r) : typeof r != "number" && !Mo.test(r) && Mo.test(t) && (r = kf(e, t)), this.setBaseTarget(e, Er(r) ? r.get() : r)), Er(r) ? r.get() : r;
    }
    setBaseTarget(e, t) {
      this.baseTarget[e] = t;
    }
    getBaseTarget(e) {
      const {
        initial: t
      } = this.props;
      let r;
      if (typeof t == "string" || typeof t == "object") {
        const n = Mf(this.props, t, this.presenceContext?.custom);
        n && (r = n[e]);
      }
      if (t && r !== void 0) return r;
      const o = this.getBaseTargetFromProps(this.props, e);
      return o !== void 0 && !Er(o) ? o : this.initialValues[e] !== void 0 && r === void 0 ? void 0 : this.baseTarget[e];
    }
    on(e, t) {
      return this.events[e] || (this.events[e] = new pf()), this.events[e].add(t);
    }
    notify(e, ...t) {
      this.events[e] && this.events[e].notify(...t);
    }
    scheduleRenderMicrotask() {
      s2.render(this.render);
    }
  },
  FB = class extends ate {
    static {
      a(this, "DOMVisualElement");
    }
    constructor() {
      super(...arguments), this.KeyframeResolver = XV;
    }
    sortInstanceNodePosition(e, t) {
      return e.compareDocumentPosition(t) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(e, t) {
      const r = e.style;
      return r ? r[t] : void 0;
    }
    removeValueFromRenderState(e, {
      vars: t,
      style: r
    }) {
      delete t[e], delete r[e];
    }
    handleChildMotionValue() {
      this.childSubscription && (this.childSubscription(), delete this.childSubscription);
      const {
        children: e
      } = this.props;
      Er(e) && (this.childSubscription = e.on("change", t => {
        this.current && (this.current.textContent = `${t}`);
      }));
    }
  },
  di = class {
    static {
      a(this, "Feature");
    }
    constructor(e) {
      this.isMounted = !1, this.node = e;
    }
    update() {}
  };
function w2(e, {
  style: t,
  vars: r
}, o, n) {
  const i = e.style;
  let c;
  for (c in t) i[c] = t[c];
  n?.applyProjectionStyles(i, o);
  for (c in r) i.setProperty(c, r[c]);
}
a(w2, "renderHTML");
function y2(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
a(y2, "pixelsToPercent");