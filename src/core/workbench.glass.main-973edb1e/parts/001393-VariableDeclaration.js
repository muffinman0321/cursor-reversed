var wSp,
  CSp,
  $AS = L({
    "waapi.mjs"() {
      E(), CA(), SSp(), UAS(), wSp = new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]), CSp = Vyp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
    }
  }),
  TSp,
  ESp,
  HAS = L({
    "AsyncMotionValueAnimation.mjs"() {
      E(), CA(), bwn(), dPa(), mHr(), _Pa(), DAS(), FAS(), ySp(), uPa(), $AS(), TSp = 40, ESp = class extends fHr {
        constructor({
          autoplay: t = !0,
          delay: e = 0,
          type: n = "keyframes",
          repeat: i = 0,
          repeatDelay: r = 0,
          repeatType: s = "loop",
          keyframes: o,
          name: a,
          motionValue: l,
          element: c,
          ...u
        }) {
          super(), this.stop = () => {
            this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
          }, this.createdAt = N_e.now();
          const d = {
              autoplay: t,
              delay: e,
              type: n,
              repeat: i,
              repeatDelay: r,
              repeatType: s,
              name: a,
              motionValue: l,
              element: c,
              ...u
            },
            h = c?.KeyframeResolver || SHr;
          this.keyframeResolver = new h(o, (p, f, g) => this.onKeyframesResolved(p, f, d, !g), a, l, c), this.keyframeResolver?.scheduleResolve();
        }
        onKeyframesResolved(t, e, n, i) {
          this.keyframeResolver = void 0;
          const {
            name: r,
            type: s,
            velocity: o,
            delay: a,
            isHandoff: l,
            onUpdate: c
          } = n;
          this.resolvedAt = N_e.now();
          let u = !0;
          OAS(t, r, s, o) || (u = !1, (hst.instantAnimations || !a) && c?.(pHr(t, n, e)), t[0] = t[t.length - 1], CPa(n), n.repeat = 0);
          const h = {
              startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > TSp ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
              finalKeyframe: e,
              ...n,
              keyframes: t
            },
            p = u && !l && jAS(h),
            f = h.motionValue?.owner?.current;
          let g;
          if (p) try {
            g = new bSp({
              ...h,
              element: f
            });
          } catch {
            g = new _bi(h);
          } else g = new _bi(h);
          g.finished.then(() => {
            this.notifyFinished();
          }).catch(cWt), this.pendingTimeline && (this.stopTimeline = g.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = g;
        }
        get finished() {
          return this._animation ? this.animation.finished : this._finished;
        }
        then(t, e) {
          return this.finished.finally(t).then(() => {});
        }
        get animation() {
          return this._animation || (this.keyframeResolver?.resume(), yAS()), this._animation;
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
        set time(t) {
          this.animation.time = t;
        }
        get speed() {
          return this.animation.speed;
        }
        get state() {
          return this.animation.state;
        }
        set speed(t) {
          this.animation.speed = t;
        }
        get startTime() {
          return this.animation.startTime;
        }
        attachTimeline(t) {
          return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop();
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
      };
    }
  });
function ISp(t, e, n, i = 0, r = 1) {
  const s = Array.from(t).sort((c, u) => c.sortNodePosition(u)).indexOf(e),
    o = t.size,
    a = (o - 1) * i;
  return typeof n == "function" ? n(s, o) : r === 1 ? s * i : a - s * i;
}
var xSp = L({
  "calc-child-stagger.mjs"() {
    E();
  }
});
function wHr(t, e) {
  return new RSp(t, e);
}
var EPa,
  ASp,
  IPa,
  RSp,
  xPa = L({
    "index.mjs"() {
      E(), CA(), bwn(), Q0t(), EPa = 30, ASp = t => !isNaN(parseFloat(t)), IPa = {
        current: void 0
      }, RSp = class {
        constructor(t, e = {}) {
          this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = n => {
            const i = N_e.now();
            if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(n), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) for (const r of this.dependents) r.dirty();
          }, this.hasAnimated = !1, this.setCurrent(t), this.owner = e.owner;
        }
        setCurrent(t) {
          this.current = t, this.updatedAt = N_e.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = ASp(this.current));
        }
        setPrevFrameValue(t = this.current) {
          this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
        }
        onChange(t) {
          return process.env.NODE_ENV !== "production" && Q$r(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", t);
        }
        on(t, e) {
          this.events[t] || (this.events[t] = new A2a());
          const n = this.events[t].add(e);
          return t === "change" ? () => {
            n(), Rwe.read(() => {
              this.events.change.getSize() || this.stop();
            });
          } : n;
        }
        clearListeners() {
          for (const t in this.events) this.events[t].clear();
        }
        attach(t, e) {
          this.passiveEffect = t, this.stopPassiveEffect = e;
        }
        set(t) {
          this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
        }
        setWithVelocity(t, e, n) {
          this.set(e), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - n;
        }
        jump(t, e = !0) {
          this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, e && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
        }
        dirty() {
          this.events.change?.notify(this.current);
        }
        addDependent(t) {
          this.dependents || (this.dependents = new Set()), this.dependents.add(t);
        }
        removeDependent(t) {
          this.dependents && this.dependents.delete(t);
        }
        get() {
          return IPa.current && IPa.current.push(this), this.current;
        }
        getPrevious() {
          return this.prev;
        }
        getVelocity() {
          const t = N_e.now();
          if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > EPa) return 0;
          const e = Math.min(this.updatedAt - this.prevUpdatedAt, EPa);
          return R2a(parseFloat(this.current) - parseFloat(this.prevFrameValue), e);
        }
        start(t) {
          return this.stop(), new Promise(e => {
            this.hasAnimated = !0, this.animation = t(e), this.events.animationStart && this.events.animationStart.notify();
          }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
          });
        }
        stop() {
          this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
        }
        isAnimating() {
          return !!this.animation;
        }
        clearAnimation() {
          delete this.animation;
        }
        destroy() {
          this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
        }
      };
    }
  });
function APa(t, e) {
  if (t?.inherit && e) {
    const {
      inherit: n,
      ...i
    } = t;
    return {
      ...e,
      ...i
    };
  }
  return t;
}
var RPa = L({
  "resolve-transition.mjs"() {
    E();
  }
});
function PSp(t, e) {
  const n = t?.[e] ?? t?.default ?? t;
  return n !== t ? APa(n, t) : n;
}
var MSp = L({
    "get-value-transition.mjs"() {
      E(), RPa();
    }
  }),
  DSp,
  NSp,
  LSp,
  OSp,
  FSp,
  WAS = L({
    "default-transitions.mjs"() {
      E(), TGe(), DSp = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
      }, NSp = t => ({
        type: "spring",
        stiffness: 550,
        damping: t === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
      }), LSp = {
        type: "keyframes",
        duration: .8
      }, OSp = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
      }, FSp = (t, {
        keyframes: e
      }) => e.length > 2 ? LSp : fWt.has(t) ? t.startsWith("scale") ? NSp(e[1]) : DSp : OSp;
    }
  });
function GAS(t) {
  for (const e in t) if (!BSp.has(e)) return !0;
  return !1;
}
var BSp,
  qAS = L({
    "is-transition-defined.mjs"() {
      E(), BSp = new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]);
    }
  }),
  USp,
  zAS = L({
    "motion-value.mjs"() {
      E(), CA(), HAS(), dPa(), MSp(), ySp(), WAS(), mHr(), qAS(), Q0t(), USp = (t, e, n, i = {}, r, s) => o => {
        const a = PSp(i, t) || {},
          l = a.delay || i.delay || 0;
        let {
          elapsed: c = 0
        } = i;
        c = c - Awe(l);
        const u = {
          keyframes: Array.isArray(n) ? n : [null, n],
          ease: "easeOut",
          velocity: e.getVelocity(),
          ...a,
          delay: -c,
          onUpdate: h => {
            e.set(h), a.onUpdate && a.onUpdate(h);
          },
          onComplete: () => {
            o(), a.onComplete && a.onComplete();
          },
          name: t,
          motionValue: e,
          element: s ? void 0 : r
        };
        GAS(a) || Object.assign(u, FSp(t, u)), u.duration && (u.duration = Awe(u.duration)), u.repeatDelay && (u.repeatDelay = Awe(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
        let d = !1;
        if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (CPa(u), u.delay === 0 && (d = !0)), (hst.instantAnimations || hst.skipAnimations || r?.shouldSkipAnimations || a.skipAnimations) && (d = !0, CPa(u), u.delay = 0), u.allowFlatten = !a.type && !a.ease, d && !s && e.get() !== void 0) {
          const h = pHr(u.keyframes, a);
          if (h !== void 0) {
            Rwe.update(() => {
              u.onUpdate(h), u.onComplete();
            });
            return;
          }
        }
        return a.isSync ? new _bi(u) : new ESp(u);
      };
    }
  });
function VAS(t) {
  const e = $Sp.exec(t);
  if (!e) return [,];
  const [, n, i, r] = e;
  return [`--${n ?? i}`, r];
}
function jSp(t, e, n = 1) {
  wGe(n <= HSp, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [i, r] = VAS(t);
  if (!i) return;
  const s = window.getComputedStyle(e).getPropertyValue(i);
  if (s) {
    const o = s.trim();
    return T2a(o) ? parseFloat(o) : o;
  }
  return nHr(r) ? jSp(r, e, n + 1) : r;
}
var $Sp,
  HSp,
  KAS = L({
    "css-variables-conversion.mjs"() {
      E(), CA(), mbi(), $Sp = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u, HSp = 4;
    }
  });
function WSp(t) {
  const e = [{}, {}];
  return t?.values.forEach((n, i) => {
    e[0][i] = n.get(), e[1][i] = n.getVelocity();
  }), e;
}
function PPa(t, e, n, i) {
  if (typeof e == "function") {
    const [r, s] = WSp(i);
    e = e(n !== void 0 ? n : t.custom, r, s);
  }
  if (typeof e == "string" && (e = t.variants && t.variants[e]), typeof e == "function") {
    const [r, s] = WSp(i);
    e = e(n !== void 0 ? n : t.custom, r, s);
  }
  return e;
}
var MPa = L({
  "resolve-variants.mjs"() {
    E();
  }
});
function gWt(t, e, n) {
  const i = t.getProps();
  return PPa(i, e, n !== void 0 ? n : i.custom, t);
}
var bbi = L({
    "resolve-dynamic-variants.mjs"() {
      E(), MPa();
    }
  }),
  DPa,
  GSp = L({
    "keys-position.mjs"() {
      E(), TGe(), DPa = new Set(["width", "height", "top", "left", "right", "bottom", ...mWt]);
    }
  }),
  CHr,
  qSp = L({
    "is-keyframes-target.mjs"() {
      E(), CHr = t => Array.isArray(t);
    }
  });
function YAS(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, wHr(n));
}
function XAS(t) {
  return CHr(t) ? t[t.length - 1] || 0 : t;
}
function QAS(t, e) {
  const n = gWt(t, e);
  let {
    transitionEnd: i = {},
    transition: r = {},
    ...s
  } = n || {};
  s = {
    ...s,
    ...i
  };
  for (const o in s) {
    const a = XAS(s[o]);
    YAS(t, o, a);
  }
}
var ZAS = L({
    "setters.mjs"() {
      E(), xPa(), bbi(), qSp();
    }
  }),
  Bne,
  twt = L({
    "is-motion-value.mjs"() {
      E(), Bne = t => !!(t && t.getVelocity);
    }
  });
function JAS(t) {
  return !!(Bne(t) && t.add);
}
var eRS = L({
  "is.mjs"() {
    E(), twt();
  }
});
function tRS(t, e) {
  const n = t.getValue("willChange");
  if (JAS(n)) return n.add(e);
  if (!n && hst.WillChange) {
    const i = new hst.WillChange("auto");
    t.addValue("willChange", i), i.add(e);
  }
}
var nRS = L({
  "add-will-change.mjs"() {
    E(), CA(), eRS();
  }
});
function NPa(t) {
  return t.replace(/([A-Z])/g, e => `-${e.toLowerCase()}`);
}
var LPa = L({
    "camel-to-dash.mjs"() {
      E();
    }
  }),
  zSp,
  OPa,
  VSp = L({
    "data-id.mjs"() {
      E(), LPa(), zSp = "framerAppearId", OPa = "data-" + NPa(zSp);
    }
  });
function iRS(t) {
  return t.props[OPa];
}
var rRS = L({
  "get-appear-id.mjs"() {
    E(), VSp();
  }
});
function sRS({
  protectedKeys: t,
  needsAnimating: e
}, n) {
  const i = t.hasOwnProperty(n) && e[n] !== !0;
  return e[n] = !1, i;
}
function KSp(t, e, {
  delay: n = 0,
  transitionOverride: i,
  type: r
} = {}) {
  let {
    transition: s,
    transitionEnd: o,
    ...a
  } = e;
  const l = t.getDefaultTransition();
  s = s ? APa(s, l) : l;
  const c = s?.reduceMotion,
    u = s?.skipAnimations;
  i && (s = i);
  const d = [],
    h = r && t.animationState && t.animationState.getState()[r],
    p = s?.path;
  p && p.animateVisualElement(t, a, s, n, d);
  for (const f in a) {
    const g = t.getValue(f, t.latestValues[f] ?? null),
      _ = a[f];
    if (_ === void 0 || h && sRS(h, f)) continue;
    const b = {
      delay: n,
      ...PSp(s || {}, f)
    };
    u && (b.skipAnimations = !0);
    const y = g.get();
    if (y !== void 0 && !g.isAnimating() && !Array.isArray(_) && _ === y && !b.velocity) {
      Rwe.update(() => g.set(_));
      continue;
    }
    let S = !1;
    if (window.MotionHandoffAnimation) {
      const T = iRS(t);
      if (T) {
        const I = window.MotionHandoffAnimation(T, f, Rwe);
        I !== null && (b.startTime = I, S = !0);
      }
    }
    tRS(t, f);
    const k = c ?? t.shouldReduceMotion;
    g.start(USp(f, g, _, k && DPa.has(f) ? {
      type: !1
    } : b, t, S));
    const w = g.animation;
    w && d.push(w);
  }
  if (o) {
    const f = () => Rwe.update(() => {
      o && QAS(t, o);
    });
    d.length ? Promise.all(d).then(f) : f();
  }
  return d;
}
var YSp = L({
  "visual-element-target.mjs"() {
    E(), MSp(), RPa(), GSp(), ZAS(), nRS(), rRS(), zAS(), Q0t();
  }
});
function FPa(t, e, n = {}) {
  const i = gWt(t, e, n.type === "exit" ? t.presenceContext?.custom : void 0);
  let {
    transition: r = t.getDefaultTransition() || {}
  } = i || {};
  n.transitionOverride && (r = n.transitionOverride);
  const s = i ? () => Promise.all(KSp(t, i, n)) : () => Promise.resolve(),
    o = t.variantChildren && t.variantChildren.size ? (l = 0) => {
      const {
        delayChildren: c = 0,
        staggerChildren: u,
        staggerDirection: d
      } = r;
      return oRS(t, e, l, c, u, d, n);
    } : () => Promise.resolve(),
    {
      when: a
    } = r;
  if (a) {
    const [l, c] = a === "beforeChildren" ? [s, o] : [o, s];
    return l().then(() => c());
  } else return Promise.all([s(), o(n.delay)]);
}
function oRS(t, e, n = 0, i = 0, r = 0, s = 1, o) {
  const a = [];
  for (const l of t.variantChildren) l.notify("AnimationStart", e), a.push(FPa(l, e, {
    ...o,
    delay: n + (typeof i == "function" ? 0 : i) + ISp(t.variantChildren, l, i, r, s)
  }).then(() => l.notify("AnimationComplete", e)));
  return Promise.all(a);
}
var aRS = L({
  "visual-element-variant.mjs"() {
    E(), bbi(), xSp(), YSp();
  }
});
function lRS(t, e, n = {}) {
  t.notify("AnimationStart", e);
  let i;
  if (Array.isArray(e)) {
    const r = e.map(s => FPa(t, s, n));
    i = Promise.all(r);
  } else if (typeof e == "string") i = FPa(t, e, n);else {
    const r = typeof e == "function" ? gWt(t, e, n.custom) : e;
    i = Promise.all(KSp(t, r, n));
  }
  return i.then(() => {
    t.notify("AnimationComplete", e);
  });
}
var cRS = L({
    "visual-element.mjs"() {
      E(), bbi(), YSp(), aRS();
    }
  }),
  XSp,
  uRS = L({
    "auto.mjs"() {
      E(), XSp = {
        test: t => t === "auto",
        parse: t => t
      };
    }
  }),
  BPa,
  QSp = L({
    "test.mjs"() {
      E(), BPa = t => e => e.test(t);
    }
  }),
  UPa,
  jPa,
  ZSp = L({
    "dimensions.mjs"() {
      E(), uRS(), dWt(), wwn(), QSp(), UPa = [uWt, X_, hWt, CGe, v1p, g1p, XSp], jPa = t => UPa.find(BPa(t));
    }
  });
function dRS(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || E2a(t) : !0;
}
var hRS = L({
  "is-none.mjs"() {
    E(), CA();
  }
});
function pRS(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow") return t;
  const [i] = n.match(iHr) || [];
  if (!i) return t;
  const r = n.replace(i, "");
  let s = JSp.has(e) ? 1 : 0;
  return i !== n && (s *= 100), e + "(" + s + r + ")";
}
var JSp,
  ekp,
  THr,
  tkp = L({
    "filter.mjs"() {
      E(), pst(), K2a(), JSp = new Set(["brightness", "contrast", "saturate", "opacity"]), ekp = /\b([a-z-]*)\(.*?\)/gu, THr = {
        ...N2e,
        getAnimatableNone: t => {
          const e = t.match(ekp);
          return e ? e.map(pRS).join(" ") : t;
        }
      };
    }
  }),
  EHr,
  nkp = L({
    "mask.mjs"() {
      E(), pst(), EHr = {
        ...N2e,
        getAnimatableNone: t => {
          const e = N2e.parse(t);
          return N2e.createTransformer(t)(e.map(i => typeof i == "number" ? 0 : typeof i == "object" ? {
            ...i,
            alpha: 1
          } : i));
        }
      };
    }
  }),
  $Pa,
  mRS = L({
    "int.mjs"() {
      E(), dWt(), $Pa = {
        ...uWt,
        transform: Math.round
      };
    }
  }),
  ikp,
  fRS = L({
    "transform.mjs"() {
      E(), dWt(), wwn(), ikp = {
        rotate: CGe,
        pathRotation: CGe,
        rotateX: CGe,
        rotateY: CGe,
        rotateZ: CGe,
        scale: fbi,
        scaleX: fbi,
        scaleY: fbi,
        scaleZ: fbi,
        skew: CGe,
        skewX: CGe,
        skewY: CGe,
        distance: X_,
        translateX: X_,
        translateY: X_,
        translateZ: X_,
        x: X_,
        y: X_,
        z: X_,
        perspective: X_,
        transformPerspective: X_,
        opacity: ywn,
        originX: Z2a,
        originY: Z2a,
        originZ: X_
      };
    }
  }),
  ybi,
  HPa = L({
    "number.mjs"() {
      E(), mRS(), dWt(), wwn(), fRS(), ybi = {
        borderWidth: X_,
        borderTopWidth: X_,
        borderRightWidth: X_,
        borderBottomWidth: X_,
        borderLeftWidth: X_,
        borderRadius: X_,
        borderTopLeftRadius: X_,
        borderTopRightRadius: X_,
        borderBottomRightRadius: X_,
        borderBottomLeftRadius: X_,
        width: X_,
        maxWidth: X_,
        height: X_,
        maxHeight: X_,
        top: X_,
        right: X_,
        bottom: X_,
        left: X_,
        inset: X_,
        insetBlock: X_,
        insetBlockStart: X_,
        insetBlockEnd: X_,
        insetInline: X_,
        insetInlineStart: X_,
        insetInlineEnd: X_,
        padding: X_,
        paddingTop: X_,
        paddingRight: X_,
        paddingBottom: X_,
        paddingLeft: X_,
        paddingBlock: X_,
        paddingBlockStart: X_,
        paddingBlockEnd: X_,
        paddingInline: X_,
        paddingInlineStart: X_,
        paddingInlineEnd: X_,
        margin: X_,
        marginTop: X_,
        marginRight: X_,
        marginBottom: X_,
        marginLeft: X_,
        marginBlock: X_,
        marginBlockStart: X_,
        marginBlockEnd: X_,
        marginInline: X_,
        marginInlineStart: X_,
        marginInlineEnd: X_,
        fontSize: X_,
        backgroundPositionX: X_,
        backgroundPositionY: X_,
        ...ikp,
        zIndex: $Pa,
        fillOpacity: ywn,
        strokeOpacity: ywn,
        numOctaves: $Pa
      };
    }
  }),
  rkp,
  WPa,
  skp = L({
    "defaults.mjs"() {
      E(), aHr(), tkp(), nkp(), HPa(), rkp = {
        ...ybi,
        color: JW,
        backgroundColor: JW,
        outlineColor: JW,
        fill: JW,
        stroke: JW,
        borderColor: JW,
        borderTopColor: JW,
        borderRightColor: JW,
        borderBottomColor: JW,
        borderLeftColor: JW,
        filter: THr,
        WebkitFilter: THr,
        mask: EHr,
        WebkitMask: EHr
      }, WPa = t => rkp[t];
    }
  });
function okp(t, e) {
  let n = WPa(t);
  return akp.has(n) || (n = N2e), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
var akp,
  lkp = L({
    "animatable-none.mjs"() {
      E(), pst(), tkp(), nkp(), skp(), akp = new Set([THr, EHr]);
    }
  });
function gRS(t, e, n) {
  let i = 0,
    r;
  for (; i < t.length && !r;) {
    const s = t[i];
    typeof s == "string" && !ckp.has(s) && Cwn(s).values.length && (r = t[i]), i++;
  }
  if (r && n) for (const s of e) t[s] = okp(n, r);
}
var ckp,
  vRS = L({
    "make-none-animatable.mjs"() {
      E(), pst(), lkp(), ckp = new Set(["auto", "none", "0"]);
    }
  }),
  ukp,
  _RS = L({
    "DOMKeyframesResolver.mjs"() {
      E(), GSp(), ZSp(), KAS(), mbi(), _Pa(), hRS(), vRS(), iSp(), ukp = class extends SHr {
        constructor(t, e, n, i, r) {
          super(t, e, n, i, r, !0);
        }
        readKeyframes() {
          const {
            unresolvedKeyframes: t,
            element: e,
            name: n
          } = this;
          if (!e || !e.current) return;
          super.readKeyframes();
          for (let c = 0; c < t.length; c++) {
            let u = t[c];
            if (typeof u == "string" && (u = u.trim(), nHr(u))) {
              const d = jSp(u, e.current);
              d !== void 0 && (t[c] = d), c === t.length - 1 && (this.finalKeyframe = u);
            }
          }
          if (this.resolveNoneKeyframes(), !DPa.has(n) || t.length !== 2) return;
          const [i, r] = t,
            s = jPa(i),
            o = jPa(r),
            a = u1p(i),
            l = u1p(r);
          if (a !== l && mst[n]) {
            this.needsMeasurement = !0;
            return;
          }
          if (s !== o) if (vPa(s) && vPa(o)) for (let c = 0; c < t.length; c++) {
            const u = t[c];
            typeof u == "string" && (t[c] = parseFloat(u));
          } else mst[n] && (this.needsMeasurement = !0);
        }
        resolveNoneKeyframes() {
          const {
              unresolvedKeyframes: t,
              name: e
            } = this,
            n = [];
          for (let i = 0; i < t.length; i++) (t[i] === null || dRS(t[i])) && n.push(i);
          n.length && gRS(t, n, e);
        }
        measureInitialState() {
          const {
            element: t,
            unresolvedKeyframes: e,
            name: n
          } = this;
          if (!t || !t.current) return;
          n === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = mst[n](t.measureViewportBox(), window.getComputedStyle(t.current)), e[0] = this.measuredOrigin;
          const i = e[e.length - 1];
          i !== void 0 && t.getValue(n, i).jump(i, !1);
        }
        measureEndState() {
          const {
            element: t,
            name: e,
            unresolvedKeyframes: n
          } = this;
          if (!t || !t.current) return;
          const i = t.getValue(e);
          i && i.jump(this.measuredOrigin, !1);
          const r = n.length - 1,
            s = n[r];
          n[r] = mst[e](t.measureViewportBox(), window.getComputedStyle(t.current)), s !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = s), this.removedTransforms?.length && this.removedTransforms.forEach(([o, a]) => {
            t.getValue(o).set(a);
          }), this.resolveNoneKeyframes();
        }
      };
    }
  }),
  dkp,
  bRS = L({
    "border-radius.mjs"() {
      E(), dkp = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"];
    }
  });
function yRS(t, e, n) {
  if (t == null) return [];
  if (t instanceof EventTarget) return [t];
  if (typeof t == "string") {
    let i = document;
    e && (i = e.current);
    const r = n?.[t] ?? i.querySelectorAll(t);
    return r ? Array.from(r) : [];
  }
  return Array.from(t).filter(i => i != null);
}
var SRS = L({
    "resolve-elements.mjs"() {
      E();
    }
  }),
  IHr,
  hkp = L({
    "get-as-type.mjs"() {
      E(), IHr = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
    }
  });
function xHr(t) {
  return zyp(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
var pkp = L({
    "is-html-element.mjs"() {
      E(), CA();
    }
  }),
  mkp,
  kRS,
  wRS = L({
    "microtask.mjs"() {
      E(), c1p(), {
        schedule: mkp,
        cancel: kRS
      } = a1p(queueMicrotask, !1);
    }
  });
function fkp() {
  return GPa.x || GPa.y;
}
var GPa,
  gkp = L({
    "is-active.mjs"() {
      E(), GPa = {
        x: !1,
        y: !1
      };
    }
  });
function vkp(t, e) {
  const n = yRS(t),
    i = new AbortController(),
    r = {
      passive: !0,
      ...e,
      signal: i.signal
    };
  return [n, r, () => i.abort()];
}
var _kp = L({
  "setup.mjs"() {
    E(), SRS();
  }
});
function CRS(t) {
  return !(t.pointerType === "touch" || fkp());
}
function TRS(t, e, n = {}) {
  const [i, r, s] = vkp(t, n);
  return i.forEach(o => {
    let a = !1,
      l = !1,
      c;
    const u = () => {
        o.removeEventListener("pointerleave", f);
      },
      d = _ => {
        c && (c(_), c = void 0), u();
      },
      h = _ => {
        a = !1, window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", h), l && (l = !1, d(_));
      },
      p = () => {
        a = !0, window.addEventListener("pointerup", h, r), window.addEventListener("pointercancel", h, r);
      },
      f = _ => {
        if (_.pointerType !== "touch") {
          if (a) {
            l = !0;
            return;
          }
          d(_);
        }
      },
      g = _ => {
        if (!CRS(_)) return;
        l = !1;
        const b = e(o, _);
        typeof b == "function" && (c = b, o.addEventListener("pointerleave", f, r));
      };
    o.addEventListener("pointerenter", g, r), o.addEventListener("pointerdown", p, r);
  }), s;
}
var ERS = L({
    "hover.mjs"() {
      E(), gkp(), _kp();
    }
  }),
  qPa,
  IRS = L({
    "is-node-or-child.mjs"() {
      E(), qPa = (t, e) => e ? t === e ? !0 : qPa(t, e.parentElement) : !1;
    }
  }),
  bkp,
  xRS = L({
    "is-primary-pointer.mjs"() {
      E(), bkp = t => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1;
    }
  });
function ARS(t) {
  return ykp.has(t.tagName) || t.isContentEditable === !0;
}
var ykp,
  RRS = L({
    "is-keyboard-accessible.mjs"() {
      E(), ykp = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
    }
  }),
  Sbi,
  Skp = L({
    "state.mjs"() {
      E(), Sbi = new WeakSet();
    }
  });
function kkp(t) {
  return e => {
    e.key === "Enter" && t(e);
  };
}
function zPa(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, {
    isPrimary: !0,
    bubbles: !0
  }));
}
var wkp,
  PRS = L({
    "keyboard.mjs"() {
      E(), Skp(), wkp = (t, e) => {
        const n = t.currentTarget;
        if (!n) return;
        const i = kkp(() => {
          if (Sbi.has(n)) return;
          zPa(n, "down");
          const r = kkp(() => {
              zPa(n, "up");
            }),
            s = () => zPa(n, "cancel");
          n.addEventListener("keyup", r, e), n.addEventListener("blur", s, e);
        });
        n.addEventListener("keydown", i, e), n.addEventListener("blur", () => n.removeEventListener("keydown", i), e);
      };
    }
  });
function Ckp(t) {
  return bkp(t) && !fkp();
}
function MRS(t, e, n = {}) {
  const [i, r, s] = vkp(t, n),
    o = a => {
      const l = a.currentTarget;
      if (!Ckp(a) || VPa.has(a)) return;
      Sbi.add(l), n.stopPropagation && VPa.add(a);
      const c = e(l, a),
        u = {
          ...r,
          capture: !0
        },
        d = (f, g) => {
          window.removeEventListener("pointerup", h, u), window.removeEventListener("pointercancel", p, u), Sbi.has(l) && Sbi.delete(l), Ckp(f) && typeof c == "function" && c(f, {
            success: g
          });
        },
        h = f => {
          d(f, l === window || l === document || n.useGlobalTarget || qPa(l, f.target));
        },
        p = f => {
          d(f, !1);
        };
      window.addEventListener("pointerup", h, u), window.addEventListener("pointercancel", p, u);
    };
  return i.forEach(a => {
    (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, r), xHr(a) && (a.addEventListener("focus", c => wkp(c, r)), !ARS(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
  }), s;
}
var VPa,
  DRS = L({
    "index.mjs"() {
      E(), pkp(), gkp(), IRS(), xRS(), _kp(), RRS(), PRS(), Skp(), VPa = new WeakSet();
    }
  }),
  Tkp,
  Ekp,
  NRS = L({
    "find.mjs"() {
      E(), aHr(), pst(), ZSp(), QSp(), Tkp = [...UPa, JW, N2e], Ekp = t => Tkp.find(BPa(t));
    }
  }),
  KPa,
  YPa,
  Ikp = L({
    "models.mjs"() {
      E(), KPa = () => ({
        min: 0,
        max: 0
      }), YPa = () => ({
        x: KPa(),
        y: KPa()
      });
    }
  }),
  xkp,
  LRS = L({
    "store.mjs"() {
      E(), xkp = new WeakMap();
    }
  });
function AHr(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
var XPa = L({
  "is-animation-controls.mjs"() {
    E();
  }
});
function kbi(t) {
  return typeof t == "string" || Array.isArray(t);
}
var RHr = L({
    "is-variant-label.mjs"() {
      E();
    }
  }),
  PHr,
  MHr,
  QPa = L({
    "variant-props.mjs"() {
      E(), PHr = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], MHr = ["initial", ...PHr];
    }
  });
function DHr(t) {
  return AHr(t.animate) || MHr.some(e => kbi(t[e]));
}
function Akp(t) {
  return !!(DHr(t) || t.variants);
}
var Rkp = L({
  "is-controlling-variants.mjs"() {
    E(), XPa(), RHr(), QPa();
  }
});
function ORS(t, e, n) {
  for (const i in e) {
    const r = e[i],
      s = n[i];
    if (Bne(r)) t.addValue(i, r);else if (Bne(s)) t.addValue(i, wHr(r, {
      owner: t
    }));else if (s !== r) if (t.hasValue(i)) {
      const o = t.getValue(i);
      o.liveStyle === !0 ? o.jump(r) : o.hasAnimated || o.set(r);
    } else {
      const o = t.getStaticValue(i);
      t.addValue(i, wHr(o !== void 0 ? o : r, {
        owner: t
      }));
    }
  }
  for (const i in n) e[i] === void 0 && t.removeValue(i);
  return e;
}
var FRS = L({
    "motion-values.mjs"() {
      E(), xPa(), twt();
    }
  }),
  wbi,
  NHr,
  ZPa = L({
    "state.mjs"() {
      E(), wbi = {
        current: null
      }, NHr = {
        current: !1
      };
    }
  });
function Pkp() {
  if (NHr.current = !0, !!Mkp) if (window.matchMedia) {
    const t = window.matchMedia("(prefers-reduced-motion)"),
      e = () => wbi.current = t.matches;
    t.addEventListener("change", e), e();
  } else wbi.current = !1;
}
var Mkp,
  Dkp = L({
    "index.mjs"() {
      E(), ZPa(), Mkp = typeof window < "u";
    }
  });
function Nkp(t) {
  Cbi = t;
}
function BRS() {
  return Cbi;
}