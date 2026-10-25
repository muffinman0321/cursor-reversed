var aee = /\b([a-z-]*)\(.*?\)/gu,
  b1 = {
    ...Mo,
    getAnimatableNone: a(e => {
      const t = e.match(aee);
      return t ? t.map(sV).join(" ") : e;
    }, "getAnimatableNone")
  },
  w1 = {
    ...Mo,
    getAnimatableNone: a(e => {
      const t = Mo.parse(e);
      return Mo.createTransformer(e)(t.map(o => typeof o == "number" ? 0 : typeof o == "object" ? {
        ...o,
        alpha: 1
      } : o));
    }, "getAnimatableNone")
  },
  mV = {
    ...As,
    transform: Math.round
  },
  y1 = {
    rotate: Pa,
    pathRotation: Pa,
    rotateX: Pa,
    rotateY: Pa,
    rotateZ: Pa,
    scale: xf,
    scaleX: xf,
    scaleY: xf,
    scaleZ: xf,
    skew: Pa,
    skewX: Pa,
    skewY: Pa,
    distance: Be,
    translateX: Be,
    translateY: Be,
    translateZ: Be,
    x: Be,
    y: Be,
    z: Be,
    perspective: Be,
    transformPerspective: Be,
    opacity: Ml,
    originX: _F,
    originY: _F,
    originZ: Be
  },
  oa = {
    borderWidth: Be,
    borderTopWidth: Be,
    borderRightWidth: Be,
    borderBottomWidth: Be,
    borderLeftWidth: Be,
    borderRadius: Be,
    borderTopLeftRadius: Be,
    borderTopRightRadius: Be,
    borderBottomRightRadius: Be,
    borderBottomLeftRadius: Be,
    width: Be,
    maxWidth: Be,
    height: Be,
    maxHeight: Be,
    top: Be,
    right: Be,
    bottom: Be,
    left: Be,
    inset: Be,
    insetBlock: Be,
    insetBlockStart: Be,
    insetBlockEnd: Be,
    insetInline: Be,
    insetInlineStart: Be,
    insetInlineEnd: Be,
    padding: Be,
    paddingTop: Be,
    paddingRight: Be,
    paddingBottom: Be,
    paddingLeft: Be,
    paddingBlock: Be,
    paddingBlockStart: Be,
    paddingBlockEnd: Be,
    paddingInline: Be,
    paddingInlineStart: Be,
    paddingInlineEnd: Be,
    margin: Be,
    marginTop: Be,
    marginRight: Be,
    marginBottom: Be,
    marginLeft: Be,
    marginBlock: Be,
    marginBlockStart: Be,
    marginBlockEnd: Be,
    marginInline: Be,
    marginInlineStart: Be,
    marginInlineEnd: Be,
    fontSize: Be,
    backgroundPositionX: Be,
    backgroundPositionY: Be,
    ...y1,
    zIndex: mV,
    fillOpacity: Ml,
    strokeOpacity: Ml,
    numOctaves: mV
  },
  iee = {
    ...oa,
    color: Cr,
    backgroundColor: Cr,
    outlineColor: Cr,
    fill: Cr,
    stroke: Cr,
    borderColor: Cr,
    borderTopColor: Cr,
    borderRightColor: Cr,
    borderBottomColor: Cr,
    borderLeftColor: Cr,
    filter: b1,
    WebkitFilter: b1,
    mask: w1,
    WebkitMask: w1
  },
  lV = a(e => iee[e], "getDefaultValueType"),
  cee = new Set([b1, w1]);
function kf(e, t) {
  let r = lV(e);
  return cee.has(r) || (r = Mo), r.getAnimatableNone ? r.getAnimatableNone(t) : void 0;
}
a(kf, "getAnimatableNone");
function uV(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
a(uV, "fillWildcards");
var ec = a(e => e * 180 / Math.PI, "radToDeg"),
  S1 = a(e => {
    const t = ec(Math.atan2(e[1], e[0]));
    return C1(t);
  }, "rotate"),
  see = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: a(e => (Math.abs(e[0]) + Math.abs(e[3])) / 2, "scale"),
    rotate: S1,
    rotateZ: S1,
    skewX: a(e => ec(Math.atan(e[1])), "skewX"),
    skewY: a(e => ec(Math.atan(e[2])), "skewY"),
    skew: a(e => (Math.abs(e[1]) + Math.abs(e[2])) / 2, "skew")
  },
  C1 = a(e => (e = e % 360, e < 0 && (e += 360), e), "rebaseAngle"),
  dV = S1,
  pV = a(e => Math.sqrt(e[0] * e[0] + e[1] * e[1]), "scaleX"),
  fV = a(e => Math.sqrt(e[4] * e[4] + e[5] * e[5]), "scaleY"),
  mee = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: pV,
    scaleY: fV,
    scale: a(e => (pV(e) + fV(e)) / 2, "scale"),
    rotateX: a(e => C1(ec(Math.atan2(e[6], e[5]))), "rotateX"),
    rotateY: a(e => C1(ec(Math.atan2(-e[2], e[0]))), "rotateY"),
    rotateZ: dV,
    rotate: dV,
    skewX: a(e => ec(Math.atan(e[4])), "skewX"),
    skewY: a(e => ec(Math.atan(e[1])), "skewY"),
    skew: a(e => (Math.abs(e[1]) + Math.abs(e[4])) / 2, "skew")
  };
function If(e) {
  return e.includes("scale") ? 1 : 0;
}
a(If, "defaultTransformValue");
function Tf(e, t) {
  if (!e || e === "none") return If(t);
  const r = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, n;
  if (r) o = mee, n = r;else {
    const s = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    o = see, n = s;
  }
  if (!n) return If(t);
  const i = o[t],
    c = n[1].split(",").map(xV);
  return typeof i == "function" ? i(c) : c[i];
}
a(Tf, "parseValueFromTransform");
var hV = a((e, t) => {
  const {
    transform: r = "none"
  } = getComputedStyle(e);
  return Tf(r, t);
}, "readTransformValue");
function xV(e) {
  return parseFloat(e.trim());
}
a(xV, "convertTransformToNumber");
var mi = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
  Na = new Set([...mi, "pathRotation"]),
  gV = a(e => e === As || e === Be, "isNumOrPxType"),
  lee = new Set(["x", "y", "z"]),
  uee = mi.filter(e => !lee.has(e));
function vV(e) {
  const t = [];
  return uee.forEach(r => {
    const o = e.getValue(r);
    if (o !== void 0) {
      const n = o.get(),
        i = r.startsWith("scale") ? 1 : 0;
      if (n === i) return;
      t.push([r, n]), o.set(i);
    }
  }), t;
}
a(vV, "removeNonTranslationalTransform");
var dee = new Set(["bottom", "right"]);
function E1(e, t, r, o, n, i) {
  const c = parseFloat(e);
  if (!isNaN(c)) return c;
  const {
      min: s,
      max: m
    } = t()[r],
    l = m - s;
  return i === "border-box" ? l : l - parseFloat(o) - parseFloat(n);
}
a(E1, "measureDimension");
var tc = {
  width: a(({
    width: e,
    paddingLeft: t = "0",
    paddingRight: r = "0",
    boxSizing: o
  }, n) => E1(e, n, "x", t, r, o), "width"),
  height: a(({
    height: e,
    paddingTop: t = "0",
    paddingBottom: r = "0",
    boxSizing: o
  }, n) => E1(e, n, "y", t, r, o), "height"),
  top: a(({
    top: e
  }) => parseFloat(e), "top"),
  left: a(({
    left: e
  }) => parseFloat(e), "left"),
  bottom: a(({
    top: e
  }, t) => {
    const {
      y: r
    } = t();
    return parseFloat(e) + (r.max - r.min);
  }, "bottom"),
  right: a(({
    left: e
  }, t) => {
    const {
      x: r
    } = t();
    return parseFloat(e) + (r.max - r.min);
  }, "right"),
  x: a(({
    transform: e
  }) => Tf(e, "x"), "x"),
  y: a(({
    transform: e
  }) => Tf(e, "y"), "y")
};
tc.translateX = tc.x, tc.translateY = tc.y;
var rc = new Set(),
  k1 = !1,
  I1 = !1,
  T1 = !1;
function R1() {
  if (I1) {
    const e = [],
      t = new Set(),
      r = new Set();
    rc.forEach(n => {
      n.needsMeasurement && (e.push(n), t.add(n.element), dee.has(n.name) && r.add(n.element));
    });
    const o = new Map();
    r.forEach(n => {
      const i = vV(n);
      i.length && (o.set(n, i), n.render());
    }), e.forEach(n => n.measureInitialState()), t.forEach(n => {
      n.render();
      const i = o.get(n);
      i && i.forEach(([c, s]) => {
        n.getValue(c)?.set(s);
      });
    }), e.forEach(n => n.measureEndState()), e.forEach(n => {
      n.suspendedScrollY !== void 0 && window.scrollTo(0, n.suspendedScrollY);
    });
  }
  I1 = !1, k1 = !1, rc.forEach(e => e.complete(T1)), rc.clear();
}
a(R1, "measureAllKeyframes");
function A1() {
  rc.forEach(e => {
    e.readKeyframes(), e.needsMeasurement && (I1 = !0);
  });
}
a(A1, "readAllKeyframes");
function bV() {
  T1 = !0, A1(), R1(), T1 = !1;
}
a(bV, "flushKeyframeResolvers");
function wV(e, t, r) {
  if (typeof e == "string") {
    if (Uy(e) || Hy(e)) return parseFloat(e);
    if (!Mo.test(e) && Mo.test(r)) return kf(t, r);
  }
  return e ?? void 0;
}
a(wV, "readOrigin");
var P1 = class {
    static {
      a(this, "KeyframeResolver");
    }
    constructor(e, t, r, o, n, i = !1) {
      this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = r, this.motionValue = o, this.element = n, this.isAsync = i;
    }
    scheduleResolve() {
      this.state = "scheduled", this.isAsync ? (rc.add(this), k1 || (k1 = !0, Pt.read(A1), Pt.resolveKeyframes(R1))) : (this.readKeyframes(), this.complete());
    }
    readKeyframes() {
      const {
        unresolvedKeyframes: e,
        name: t,
        element: r,
        motionValue: o
      } = this;
      if (e[0] === null) {
        const n = o?.get(),
          i = e[e.length - 1];
        if (n !== void 0) e[0] = n;else if (r && t) {
          const c = wV(r.readValue(t, i), t, i);
          c !== void 0 && (e[0] = c);
        }
        e[0] === void 0 && (e[0] = i), o && n === void 0 && o.set(e[0]);
      }
      uV(e);
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(e = !1) {
      this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), rc.delete(this);
    }
    cancel() {
      this.state === "scheduled" && (rc.delete(this), this.state = "pending");
    }
    resume() {
      this.state === "pending" && this.scheduleResolve();
    }
  },
  Ll = a(e => e.startsWith("--"), "isCSSVar");
function N1(e, t, r) {
  Ll(t) ? e.style.setProperty(t, r) : e.style[t] = r;
}
a(N1, "setStyle");
var pee = {};
function M1(e, t) {
  const r = zy(e);
  return () => pee[t] ?? r();
}
a(M1, "memoSupports");
var fee = M1(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  yV = M1(() => {
    try {
      document.createElement("div").animate({
        opacity: 0
      }, {
        easing: "linear(0, 1)"
      });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Fl = a(([e, t, r, o]) => `cubic-bezier(${e}, ${t}, ${r}, ${o})`, "cubicBezierAsString"),
  SV = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Fl([0, .65, .55, 1]),
    circOut: Fl([.55, 0, 1, .45]),
    backIn: Fl([.31, .01, .66, -.59]),
    backOut: Fl([.33, 1.53, .69, .99])
  };
function _1(e, t) {
  if (e) return typeof e == "function" ? yV() ? QF(e, t) : "ease-out" : CF(e) ? Fl(e) : Array.isArray(e) ? e.map(r => _1(r, t) || SV.easeOut) : SV[e];
}
a(_1, "mapEasingToNativeEasing");
function CV(e, t, r, {
  delay: o = 0,
  duration: n = 300,
  repeat: i = 0,
  repeatType: c = "loop",
  ease: s = "easeOut",
  times: m
} = {}, l = void 0) {
  const u = {
    [t]: r
  };
  m && (u.offset = m);
  const d = _1(s, n);
  Array.isArray(d) && (u.easing = d);
  const p = {
    delay: o,
    duration: n,
    easing: Array.isArray(d) ? "linear" : d,
    fill: "both",
    iterations: i + 1,
    direction: c === "reverse" ? "alternate" : "normal"
  };
  return l && (p.pseudoElement = l), e.animate(u, p);
}
a(CV, "startWaapiAnimation");
function Rf(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
a(Rf, "isGenerator");
function EV({
  type: e,
  ...t
}) {
  return Rf(e) && yV() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
a(EV, "applyGeneratorOptions");
var kV = class extends v1 {
    static {
      a(this, "NativeAnimation");
    }
    constructor(e) {
      if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
      const {
        element: t,
        name: r,
        keyframes: o,
        pseudoElement: n,
        allowFlatten: i = !1,
        finalKeyframe: c,
        onComplete: s
      } = e;
      this.isPseudoElement = !!n, this.allowFlatten = i, this.options = e, ta(typeof e.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
      const m = EV(e);
      this.animation = CV(t, r, o, m, n), m.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
        if (this.finishedTime = this.time, !n) {
          const l = Dl(o, this.options, c, this.speed);
          this.updateMotionValue && this.updateMotionValue(l), N1(t, r, l), this.animation.cancel();
        }
        s?.(), this.notifyFinished();
      }, g1(this, e, m);
    }
    play() {
      this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch {}
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      const {
        state: e
      } = this;
      e === "idle" || e === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      const e = this.options?.element;
      !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
    }
    get duration() {
      const e = this.animation.effect?.getComputedTiming?.().duration || 0;
      return Yo(Number(e));
    }
    get iterationDuration() {
      const {
        delay: e = 0
      } = this.options || {};
      return this.duration + Yo(e);
    }
    get time() {
      return Yo(Number(this.animation.currentTime) || 0);
    }
    set time(e) {
      const t = this.finishedTime !== null;
      this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = ho(e), t && this.animation.pause();
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(e) {
      e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
    }
    get state() {
      return this.finishedTime !== null ? "finished" : this.animation.playState;
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(e) {
      this.manualStartTime = this.animation.startTime = e;
    }
    attachTimeline({
      timeline: e,
      rangeStart: t,
      rangeEnd: r,
      observe: o
    }) {
      return this.allowFlatten && this.animation.effect?.updateTiming({
        easing: "linear"
      }), this.animation.onfinish = null, e && fee() ? (this.animation.timeline = e, t && (this.animation.rangeStart = t), r && (this.animation.rangeEnd = r), yn) : o(this);
    }
  },
  IV = {
    anticipate: bF,
    backInOut: vF,
    circInOut: yF
  };
function TV(e) {
  return e in IV;
}
a(TV, "isUnsupportedEase");
function RV(e) {
  typeof e.ease == "string" && TV(e.ease) && (e.ease = IV[e.ease]);
}
a(RV, "replaceStringEasing");
var O1 = 10,
  hee = class extends kV {
    static {
      a(this, "NativeAnimationExtended");
    }
    constructor(e) {
      RV(e), h1(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
    }
    updateMotionValue(e) {
      const {
        motionValue: t,
        onUpdate: r,
        onComplete: o,
        element: n,
        ...i
      } = this.options;
      if (!t) return;
      if (e !== void 0) {
        t.set(e);
        return;
      }
      const c = new Ef({
          ...i,
          autoplay: !1
        }),
        s = Math.max(O1, Br.now() - this.startTime),
        m = wn(0, O1, s - O1),
        l = c.sample(s).value,
        {
          name: u
        } = this.options;
      n && u && N1(n, u, l), t.setWithVelocity(c.sample(Math.max(0, s - m)).value, l, m), c.stop();
    }
  },
  AV = a((e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Mo.test(e) || e === "0") && !e.startsWith("url(")), "isAnimatable");
function PV(e) {
  const t = e[0];
  if (e.length === 1) return !0;
  for (let r = 0; r < e.length; r++) if (e[r] !== t) return !0;
}
a(PV, "hasKeyframesChanged");
function NV(e, t, r, o) {
  const n = e[0];
  if (n === null) return !1;
  if (t === "display" || t === "visibility") return !0;
  const i = e[e.length - 1],
    c = AV(n, t),
    s = AV(i, t);
  return !c || !s ? (c !== s && Pl(!1, `You are trying to animate ${t} from "${n}" to "${i}". "${c ? i : n}" is not an animatable value.`, "value-not-animatable"), !1) : PV(e) || (r === "spring" || Rf(r)) && o;
}
a(NV, "canAnimate");
function Af(e) {
  e.duration = 0, e.type = "keyframes";
}
a(Af, "makeAnimationInstant");
var D1 = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]),
  xee = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function MV(e) {
  for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && xee.test(e[t])) return !0;
  return !1;
}
a(MV, "hasBrowserOnlyColors");
var _V = new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]),
  gee = zy(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function OV(e) {
  const {
    motionValue: t,
    name: r,
    repeatDelay: o,
    repeatType: n,
    damping: i,
    type: c,
    keyframes: s
  } = e;
  if (!r || !(D1.has(r) || _V.has(r))) return !1;
  const m = t?.owner?.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement)) return !1;
  const {
    onUpdate: l,
    transformTemplate: u
  } = t.owner.getProps();
  return gee() && (D1.has(r) || _V.has(r) && MV(s)) && (r !== "transform" || !u) && !l && !o && n !== "mirror" && i !== 0 && c !== "inertia";
}
a(OV, "supportsBrowserAnimation");
var vee = 40,
  bee = class extends v1 {
    static {
      a(this, "AsyncMotionValueAnimation");
    }
    constructor(e) {
      super(), this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
      }, this.createdAt = Br.now();
      const {
          keyframes: t,
          name: r,
          motionValue: o,
          element: n
        } = e,
        i = e;
      i.autoplay ?? (i.autoplay = !0), i.delay ?? (i.delay = 0), i.type ?? (i.type = "keyframes"), i.repeat ?? (i.repeat = 0), i.repeatDelay ?? (i.repeatDelay = 0), i.repeatType ?? (i.repeatType = "loop");
      const c = n?.KeyframeResolver || P1;
      this.keyframeResolver = new c(t, (s, m, l) => this.onKeyframesResolved(s, m, i, !l), r, o, n), this.keyframeResolver?.scheduleResolve();
    }
    onKeyframesResolved(e, t, r, o) {
      this.keyframeResolver = void 0;
      const {
        name: n,
        type: i,
        velocity: c,
        delay: s,
        isHandoff: m,
        onUpdate: l
      } = r;
      this.resolvedAt = Br.now();
      let u = !0;
      NV(e, n, i, c) || (u = !1, (Ra.instantAnimations || !s) && l?.(Dl(e, r, t)), e[0] = e[e.length - 1], Af(r), r.repeat = 0);
      const d = o ? this.resolvedAt ? this.resolvedAt - this.createdAt > vee ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
        {
          onComplete: p
        } = r;
      r.startTime ?? (r.startTime = d), r.finalKeyframe = t, r.keyframes = e, r.onComplete = () => {
        p?.(), this.notifyFinished();
      };
      const h = u && !m && OV(r);
      let f;
      if (h) {
        r.element = r.motionValue?.owner?.current;
        try {
          f = new hee(r);
        } catch {
          f = new Ef(r);
        }
      } else f = new Ef(r);
      this.pendingTimeline && (this.stopTimeline = f.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = f;
    }
    get finished() {
      return this._animation ? this._animation.finished : super.finished;
    }
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
    get animation() {
      return this._animation || (this.keyframeResolver?.resume(), bV()), this._animation;
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(e) {
      this.animation.time = e;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(e) {
      this.animation.speed = e;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(e) {
      return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
    }
  },
  wee = class {
    static {
      a(this, "GroupAnimation");
    }
    constructor(e) {
      this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean);
    }
    get finished() {
      return Promise.all(this.animations.map(e => e.finished));
    }
    getAll(e) {
      return this.animations[0][e];
    }
    setAll(e, t) {
      for (let r = 0; r < this.animations.length; r++) this.animations[r][e] = t;
    }
    attachTimeline(e) {
      const t = this.animations.map(r => r.attachTimeline(e));
      return () => {
        t.forEach((r, o) => {
          r && r(), this.animations[o].stop();
        });
      };
    }
    get time() {
      return this.getAll("time");
    }
    set time(e) {
      this.setAll("time", e);
    }
    get speed() {
      return this.getAll("speed");
    }
    set speed(e) {
      this.setAll("speed", e);
    }
    get state() {
      return this.getAll("state");
    }
    get startTime() {
      return this.getAll("startTime");
    }
    get duration() {
      return L1(this.animations, "duration");
    }
    get iterationDuration() {
      return L1(this.animations, "iterationDuration");
    }
    runAll(e) {
      this.animations.forEach(t => t[e]());
    }
    play() {
      this.runAll("play");
    }
    pause() {
      this.runAll("pause");
    }
    cancel() {
      this.runAll("cancel");
    }
    complete() {
      this.runAll("complete");
    }
  };
function L1(e, t) {
  let r = 0;
  for (let o = 0; o < e.length; o++) {
    const n = e[o][t];
    n !== null && n > r && (r = n);
  }
  return r;
}
a(L1, "getMax");
var yee = class extends wee {
  static {
    a(this, "GroupAnimationWithThen");
  }
  then(e, t) {
    return this.finished.finally(e).then(() => {});
  }
};
function F1(e, t, r, o = 0, n = 1) {
  const i = Array.from(e).sort((l, u) => l.sortNodePosition(u)).indexOf(t),
    c = e.size,
    s = (c - 1) * o;
  return typeof r == "function" ? r(i, c) : n === 1 ? i * o : s - i * o;
}
a(F1, "calcChildStagger");
var DV = 30,
  See = a(e => !isNaN(parseFloat(e)), "isFloat"),
  Vl = {
    current: void 0
  },
  Bl = class {
    static {
      a(this, "MotionValue");
    }
    constructor(e, t = {}) {
      this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = r => {
        const o = Br.now();
        if (this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && (this.notifyChange(), this.dependents)) for (const n of this.dependents) n.dirty();
      }, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
    }
    setCurrent(e) {
      this.current = e, this.updatedAt = Br.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = See(this.current));
    }
    setPrevFrameValue(e = this.current) {
      this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
    }
    onChange(e) {
      return this.on("change", e);
    }
    on(e, t) {
      var r;
      return e === "change" ? this.onChangeSubscribe(t) : ((r = this.events)[e] || (r[e] = new pf())).add(t);
    }
    onChangeSubscribe(e) {
      const {
        events: t
      } = this;
      return !t.change && !this.changeSubscriber ? this.changeSubscriber = e : (t.change || (t.change = new pf(), t.change.add(this.changeSubscriber), this.changeSubscriber = void 0), t.change.add(e)), () => {
        this.changeSubscriber === e ? this.changeSubscriber = void 0 : t.change?.remove(e), this.stopIfUnobserved();
      };
    }
    stopIfUnobserved() {
      Pt.read(() => {
        !this.changeSubscriber && !this.events.change?.getSize() && this.stop();
      });
    }
    clearListeners() {
      this.changeSubscriber = void 0;
      for (const e in this.events) this.events[e].clear();
    }
    attach(e, t) {
      this.passiveEffect = e, this.stopPassiveEffect = t;
    }
    set(e) {
      this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
    }
    setWithVelocity(e, t, r) {
      this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - r;
    }
    jump(e, t = !0) {
      this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, t && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
    dirty() {
      this.notifyChange();
    }
    notifyChange() {
      const {
        current: e,
        changeSubscriber: t
      } = this;
      t ? t(e) : this.events.change?.notify(e);
    }
    addDependent(e) {
      this.dependents || (this.dependents = new Set()), this.dependents.add(e);
    }
    removeDependent(e) {
      this.dependents && this.dependents.delete(e);
    }
    get() {
      return Vl.current && Vl.current.push(this), this.current;
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      const e = Br.now();
      if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > DV) return 0;
      const t = Math.min(this.updatedAt - this.prevUpdatedAt, DV);
      return pF(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
    }
    start(e) {
      return this.stop(), new Promise(t => {
        this.hasAnimated = !0;
        let r = !1,
          o;
        o = e(() => {
          r = !0, this.events.animationComplete?.notify(), this.animation === o && this.clearAnimation(), t();
        }), r || (this.animation = o), this.events.animationStart?.notify();
      });
    }
    stop() {
      this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      this.animation = void 0;
    }
    destroy() {
      this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
  };
function na(e, t) {
  return new Bl(e, t);
}
a(na, "motionValue");
function V1(e, t) {
  if (e?.inherit && t) {
    const {
      inherit: r,
      ...o
    } = e;
    return {
      ...t,
      ...o
    };
  }
  return e;
}
a(V1, "resolveTransition");
function Pf(e, t) {
  const r = e?.[t] ?? e?.default ?? e;
  return r !== e ? V1(r, e) : r;
}
a(Pf, "getValueTransition");
var Cee = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
  },
  Eee = a(e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
  }), "criticallyDampedSpring"),
  kee = {
    type: "keyframes",
    duration: .8
  },
  Iee = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
  },
  Tee = a((e, {
    keyframes: t
  }) => t.length > 2 ? kee : Na.has(e) ? e.startsWith("scale") ? Eee(t[1]) : Cee : Iee, "getDefaultTransition"),
  Ree = new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]);
function LV(e) {
  for (const t in e) if (!Ree.has(t)) return !0;
  return !1;
}
a(LV, "isTransitionDefined");
var Nf = a((e, t, r, o = {}, n, i) => c => {
    const s = Pf(o, e) || {},
      m = s.delay || o.delay || 0;
    let {
      elapsed: l = 0
    } = o;
    l = l - ho(m);
    const u = {
      keyframes: Array.isArray(r) ? r : [null, r],
      ease: "easeOut",
      velocity: t.getVelocity(),
      ...s,
      delay: -l,
      onUpdate: a(p => {
        t.set(p), s.onUpdate && s.onUpdate(p);
      }, "onUpdate"),
      onComplete: a(() => {
        c(), s.onComplete && s.onComplete();
      }, "onComplete"),
      name: e,
      motionValue: t,
      element: i ? void 0 : n
    };
    LV(s) || Object.assign(u, Tee(e, u)), u.duration && (u.duration = ho(u.duration)), u.repeatDelay && (u.repeatDelay = ho(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
    let d = !1;
    if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Af(u), u.delay === 0 && (d = !0)), (Ra.instantAnimations || Ra.skipAnimations || n?.shouldSkipAnimations || s.skipAnimations) && (d = !0, Af(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !i && t.get() !== void 0) {
      const p = Dl(u.keyframes, s);
      if (p !== void 0) {
        Pt.update(() => {
          u.onUpdate(p), u.onComplete();
        });
        return;
      }
    }
    return s.isSync ? new Ef(u) : new bee(u);
  }, "animateMotionValue"),
  Aee = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function FV(e) {
  const t = Aee.exec(e);
  if (!t) return [,];
  const [, r, o, n] = t;
  return [`--${r ?? o}`, n];
}
a(FV, "parseCSSVariable");
var Pee = 4;
function B1(e, t, r = 1) {
  ta(r <= Pee, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [o, n] = FV(e);
  if (!o) return;
  const i = window.getComputedStyle(t).getPropertyValue(o);
  if (i) {
    const c = i.trim();
    return Uy(c) ? parseFloat(c) : c;
  }
  return Zy(n) ? B1(n, t, r + 1) : n;
}
a(B1, "getVariableValue");
function U1(e) {
  const t = [{}, {}];
  return e?.values.forEach((r, o) => {
    t[0][o] = r.get(), t[1][o] = r.getVelocity();
  }), t;
}
a(U1, "getValueState");
function Mf(e, t, r, o) {
  if (typeof t == "function") {
    const [n, i] = U1(o);
    t = t(r !== void 0 ? r : e.custom, n, i);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [n, i] = U1(o);
    t = t(r !== void 0 ? r : e.custom, n, i);
  }
  return t;
}
a(Mf, "resolveVariantFromProps");
function li(e, t, r) {
  const o = e.getProps();
  return Mf(o, t, r !== void 0 ? r : o.custom, e);
}
a(li, "resolveVariant");
var j1 = new Set(["width", "height", "top", "left", "right", "bottom", ...mi]),
  H1 = a(e => Array.isArray(e), "isKeyframesTarget");
function VV(e, t, r) {
  e.hasValue(t) ? e.getValue(t).set(r) : e.addValue(t, na(r));
}
a(VV, "setMotionValue");
function BV(e) {
  return H1(e) ? e[e.length - 1] || 0 : e;
}
a(BV, "resolveFinalValueInKeyframes");
function UV(e, t) {
  const r = li(e, t);
  let {
    transitionEnd: o = {},
    transition: n = {},
    ...i
  } = r || {};
  i = {
    ...i,
    ...o
  };
  for (const c in i) {
    const s = BV(i[c]);
    VV(e, c, s);
  }
}
a(UV, "setTarget");
var Er = a(e => !!(e && e.getVelocity), "isMotionValue");
function jV(e) {
  return !!(Er(e) && e.add);
}
a(jV, "isWillChangeMotionValue");
function _f(e, t) {
  const r = e.getValue("willChange");
  if (jV(r)) return r.add(t);
  if (!r && Ra.WillChange) {
    const o = new Ra.WillChange("auto");
    e.addValue("willChange", o), o.add(t);
  }
}
a(_f, "addValueToWillChange");
function Os(e) {
  return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`);
}
a(Os, "camelToDash");
var Nee = "framerAppearId",
  HV = "data-" + Os(Nee);
function z1(e) {
  return e.props[HV];
}
a(z1, "getOptimisedAppearId");
var Mee = typeof window < "u";
function zV({
  protectedKeys: e,
  needsAnimating: t
}, r) {
  const o = e.hasOwnProperty(r) && t[r] !== !0;
  return t[r] = !1, o;
}
a(zV, "shouldBlockAnimation");
function G1(e, t, {
  delay: r = 0,
  transitionOverride: o,
  type: n
} = {}) {
  let {
    transition: i,
    transitionEnd: c,
    ...s
  } = t;
  const m = e.getDefaultTransition();
  i = i ? V1(i, m) : m;
  const l = i?.reduceMotion,
    u = i?.skipAnimations;
  o && (i = o);
  const d = [],
    p = n && e.animationState && e.animationState.getState()[n],
    h = i?.path;
  h && h.animateVisualElement(e, s, i, r, d);
  for (const f in s) {
    const g = e.getValue(f, e.latestValues[f] ?? null),
      x = s[f];
    if (x === void 0 || p && zV(p, f)) continue;
    const v = {
      delay: r,
      ...Pf(i || {}, f)
    };
    u && (v.skipAnimations = !0);
    const w = g.get();
    if (w !== void 0 && !g.isAnimating() && !Array.isArray(x) && x === w && !v.velocity) {
      Pt.update(() => g.set(x));
      continue;
    }
    let y = !1;
    if (Mee && window.MotionHandoffAnimation) {
      const I = z1(e);
      if (I) {
        const E = window.MotionHandoffAnimation(I, f, Pt);
        E !== null && (v.startTime = E, y = !0);
      }
    }
    _f(e, f);
    const b = l ?? e.shouldReduceMotion;
    g.start(Nf(f, g, x, b && j1.has(f) ? {
      type: !1
    } : v, e, y));
    const C = g.animation;
    C && d.push(C);
  }
  if (c) {
    const f = a(() => Pt.update(() => {
      c && UV(e, c);
    }), "applyTransitionEnd");
    d.length ? Promise.all(d).then(f) : f();
  }
  return d;
}
a(G1, "animateTarget");
function Of(e, t, r = {}) {
  const o = li(e, t, r.type === "exit" ? e.presenceContext?.custom : void 0);
  let {
    transition: n = e.getDefaultTransition() || {}
  } = o || {};
  r.transitionOverride && (n = r.transitionOverride);
  const i = o ? () => Promise.all(G1(e, o, r)) : () => Promise.resolve(),
    c = e.variantChildren && e.variantChildren.size ? (m = 0) => {
      const {
        delayChildren: l = 0,
        staggerChildren: u,
        staggerDirection: d
      } = n;
      return GV(e, t, m, l, u, d, r);
    } : () => Promise.resolve(),
    {
      when: s
    } = n;
  if (s) {
    const [m, l] = s === "beforeChildren" ? [i, c] : [c, i];
    return m().then(() => l());
  } else return Promise.all([i(), c(r.delay)]);
}
a(Of, "animateVariant");
function GV(e, t, r = 0, o = 0, n = 0, i = 1, c) {
  const s = [];
  for (const m of e.variantChildren) m.notify("AnimationStart", t), s.push(Of(m, t, {
    ...c,
    delay: r + (typeof o == "function" ? 0 : o) + F1(e.variantChildren, m, o, n, i)
  }).then(() => m.notify("AnimationComplete", t)));
  return Promise.all(s);
}
a(GV, "animateChildren");
function KV(e, t, r = {}) {
  e.notify("AnimationStart", t);
  let o;
  if (Array.isArray(t)) {
    const n = t.map(i => Of(e, i, r));
    o = Promise.all(n);
  } else if (typeof t == "string") o = Of(e, t, r);else {
    const n = typeof t == "function" ? li(e, t, r.custom) : t;
    o = Promise.all(G1(e, n, r));
  }
  return o.then(() => {
    e.notify("AnimationComplete", t);
  });
}
a(KV, "animateVisualElement");
var _ee = {
    test: a(e => e === "auto", "test"),
    parse: a(e => e, "parse")
  },
  Oee = a(e => t => t.test(e), "testValueType"),
  Dee = [As, Be, ra, Pa, HJ, jJ, _ee],
  WV = a(e => Dee.find(Oee(e)), "findDimensionValueType");
function $V(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Hy(e) : !0;
}
a($V, "isNone");
var Lee = new Set(["auto", "none", "0"]);
function YV(e, t, r) {
  let o = 0,
    n;
  for (; o < e.length && !n;) {
    const i = e[o];
    typeof i == "string" && !Lee.has(i) && UF(i) && (n = e[o]), o++;
  }
  if (n && r) for (const i of t) e[i] !== n && (e[i] = kf(r, n));
}
a(YV, "makeNoneKeyframesAnimatable");