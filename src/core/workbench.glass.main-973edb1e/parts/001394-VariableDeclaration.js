var JPa,
  Cbi,
  Lkp,
  Okp = L({
    "VisualElement.mjs"() {
      E(), CA(), _Pa(), _Sp(), SSp(), wRS(), bwn(), Ikp(), xPa(), pst(), lkp(), NRS(), twt(), LRS(), Rkp(), TGe(), FRS(), Dkp(), MPa(), ZPa(), Q0t(), JPa = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"], Cbi = {}, Lkp = class {
        scrapeMotionValuesFromProps(t, e, n) {
          return {};
        }
        constructor({
          parent: t,
          props: e,
          presenceContext: n,
          reducedMotionConfig: i,
          skipAnimations: r,
          blockInitialAnimation: s,
          visualState: o
        }, a = {}) {
          this.current = null, this.children = new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = new Map(), this.KeyframeResolver = SHr, this.features = {}, this.valueSubscriptions = new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
          }, this.renderScheduledAt = 0, this.scheduleRender = () => {
            const h = N_e.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h, Rwe.render(this.render, !1, !0));
          };
          const {
            latestValues: l,
            renderState: c
          } = o;
          this.latestValues = l, this.baseTarget = {
            ...l
          }, this.initialValues = e.initial ? {
            ...l
          } : {}, this.renderState = c, this.parent = t, this.props = e, this.presenceContext = n, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.skipAnimationsConfig = r, this.options = a, this.blockInitialAnimation = !!s, this.isControllingVariants = DHr(e), this.isVariantNode = Akp(e), this.isVariantNode && (this.variantChildren = new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
          const {
            willChange: u,
            ...d
          } = this.scrapeMotionValuesFromProps(e, {}, this);
          for (const h in d) {
            const p = d[h];
            l[h] !== void 0 && Bne(p) && p.set(l[h]);
          }
        }
        mount(t) {
          if (this.hasBeenMounted) for (const e in this.initialValues) this.values.get(e)?.jump(this.initialValues[e]), this.latestValues[e] = this.initialValues[e];
          this.current = t, xkp.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((e, n) => this.bindToMotionValue(n, e)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (NHr.current || Pkp(), this.shouldReduceMotion = wbi.current), process.env.NODE_ENV !== "production" && Q$r(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
        }
        unmount() {
          this.projection && this.projection.unmount(), eHr(this.notifyUpdate), eHr(this.render), this.valueSubscriptions.forEach(t => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
          for (const t in this.events) this.events[t].clear();
          for (const t in this.features) {
            const e = this.features[t];
            e && (e.unmount(), e.isMounted = !1);
          }
          this.current = null;
        }
        addChild(t) {
          this.children.add(t), this.enteringChildren ?? (this.enteringChildren = new Set()), this.enteringChildren.add(t);
        }
        removeChild(t) {
          this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t);
        }
        bindToMotionValue(t, e) {
          if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), e.accelerate && TPa.has(t) && this.current instanceof HTMLElement) {
            const {
                factory: s,
                keyframes: o,
                times: a,
                ease: l,
                duration: c
              } = e.accelerate,
              u = new SPa({
                element: this.current,
                name: t,
                keyframes: o,
                times: a,
                ease: l,
                duration: Awe(c)
              }),
              d = s(u);
            this.valueSubscriptions.set(t, () => {
              d(), u.cancel();
            });
            return;
          }
          const n = fWt.has(t);
          n && this.onBindTransform && this.onBindTransform();
          const i = e.on("change", s => {
            this.latestValues[t] = s, this.props.onUpdate && Rwe.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
          });
          let r;
          typeof window < "u" && window.MotionCheckAppearSync && (r = window.MotionCheckAppearSync(this, t, e)), this.valueSubscriptions.set(t, () => {
            i(), r && r();
          });
        }
        sortNodePosition(t) {
          return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
        }
        updateFeatures() {
          let t = "animation";
          for (t in Cbi) {
            const e = Cbi[t];
            if (!e) continue;
            const {
              isEnabled: n,
              Feature: i
            } = e;
            if (!this.features[t] && i && n(this.props) && (this.features[t] = new i(this)), this.features[t]) {
              const r = this.features[t];
              r.isMounted ? r.update() : (r.mount(), r.isMounted = !0);
            }
          }
        }
        triggerBuild() {
          this.build(this.renderState, this.latestValues, this.props);
        }
        measureViewportBox() {
          return this.current ? this.measureInstanceViewportBox(this.current, this.props) : YPa();
        }
        getStaticValue(t) {
          return this.latestValues[t];
        }
        setStaticValue(t, e) {
          this.latestValues[t] = e;
        }
        update(t, e) {
          (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
          for (let n = 0; n < JPa.length; n++) {
            const i = JPa[n];
            this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
            const r = "on" + i,
              s = t[r];
            s && (this.propEventSubscriptions[i] = this.on(i, s));
          }
          this.prevMotionValues = ORS(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
        }
        getProps() {
          return this.props;
        }
        getVariant(t) {
          return this.props.variants ? this.props.variants[t] : void 0;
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
        addVariantChild(t) {
          const e = this.getClosestVariantNode();
          if (e) return e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t);
        }
        addValue(t, e) {
          const n = this.values.get(t);
          e !== n && (n && this.removeValue(t), this.bindToMotionValue(t, e), this.values.set(t, e), this.latestValues[t] = e.get());
        }
        removeValue(t) {
          this.values.delete(t);
          const e = this.valueSubscriptions.get(t);
          e && (e(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
        }
        hasValue(t) {
          return this.values.has(t);
        }
        getValue(t, e) {
          if (this.props.values && this.props.values[t]) return this.props.values[t];
          let n = this.values.get(t);
          return n === void 0 && e !== void 0 && (n = wHr(e === null ? void 0 : e, {
            owner: this
          }), this.addValue(t, n)), n;
        }
        readValue(t, e) {
          let n = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
          return n != null && (typeof n == "string" && (T2a(n) || E2a(n)) ? n = parseFloat(n) : !Ekp(n) && N2e.test(e) && (n = okp(t, e)), this.setBaseTarget(t, Bne(n) ? n.get() : n)), Bne(n) ? n.get() : n;
        }
        setBaseTarget(t, e) {
          this.baseTarget[t] = e;
        }
        getBaseTarget(t) {
          const {
            initial: e
          } = this.props;
          let n;
          if (typeof e == "string" || typeof e == "object") {
            const r = PPa(this.props, e, this.presenceContext?.custom);
            r && (n = r[t]);
          }
          if (e && n !== void 0) return n;
          const i = this.getBaseTargetFromProps(this.props, t);
          return i !== void 0 && !Bne(i) ? i : this.initialValues[t] !== void 0 && n === void 0 ? void 0 : this.baseTarget[t];
        }
        on(t, e) {
          return this.events[t] || (this.events[t] = new A2a()), this.events[t].add(e);
        }
        notify(t, ...e) {
          this.events[t] && this.events[t].notify(...e);
        }
        scheduleRenderMicrotask() {
          mkp.render(this.render);
        }
      };
    }
  }),
  eMa,
  Fkp = L({
    "DOMVisualElement.mjs"() {
      E(), twt(), _RS(), Okp(), eMa = class extends Lkp {
        constructor() {
          super(...arguments), this.KeyframeResolver = ukp;
        }
        sortInstanceNodePosition(t, e) {
          return t.compareDocumentPosition(e) & 2 ? 1 : -1;
        }
        getBaseTargetFromProps(t, e) {
          const n = t.style;
          return n ? n[e] : void 0;
        }
        removeValueFromRenderState(t, {
          vars: e,
          style: n
        }) {
          delete e[t], delete n[t];
        }
        handleChildMotionValue() {
          this.childSubscription && (this.childSubscription(), delete this.childSubscription);
          const {
            children: t
          } = this.props;
          Bne(t) && (this.childSubscription = t.on("change", e => {
            this.current && (this.current.textContent = `${e}`);
          }));
        }
      };
    }
  }),
  vWt,
  URS = L({
    "Feature.mjs"() {
      E(), vWt = class {
        constructor(t) {
          this.isMounted = !1, this.node = t;
        }
        update() {}
      };
    }
  });
function jRS({
  top: t,
  left: e,
  right: n,
  bottom: i
}) {
  return {
    x: {
      min: e,
      max: n
    },
    y: {
      min: t,
      max: i
    }
  };
}
function $RS(t, e) {
  if (!e) return t;
  const n = e({
      x: t.left,
      y: t.top
    }),
    i = e({
      x: t.right,
      y: t.bottom
    });
  return {
    top: n.y,
    left: n.x,
    bottom: i.y,
    right: i.x
  };
}
var HRS = L({
  "conversion.mjs"() {
    E();
  }
});
function WRS(t, e) {
  return jRS($RS(t.getBoundingClientRect(), e));
}
var GRS = L({
  "measure.mjs"() {
    E(), HRS();
  }
});
function qRS(t, e, n) {
  let i = "",
    r = !0;
  for (let o = 0; o < Ukp; o++) {
    const a = mWt[o],
      l = t[a];
    if (l === void 0) continue;
    let c = !0;
    if (typeof l == "number") c = l === (a.startsWith("scale") ? 1 : 0);else {
      const u = parseFloat(l);
      c = a.startsWith("scale") ? u === 1 : u === 0;
    }
    if (!c || n) {
      const u = IHr(l, ybi[a]);
      if (!c) {
        r = !1;
        const d = Bkp[a] || a;
        i += `${d}(${u}) `;
      }
      n && (e[a] = u);
    }
  }
  const s = t.pathRotation;
  return s && (r = !1, i += `rotate(${IHr(s, ybi.pathRotation)}) `), i = i.trim(), n ? i = n(e, r ? "" : i) : r && (i = "none"), i;
}
var Bkp,
  Ukp,
  zRS = L({
    "build-transform.mjs"() {
      E(), hkp(), HPa(), TGe(), Bkp = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
      }, Ukp = mWt.length;
    }
  });
function tMa(t, e, n) {
  const {
    style: i,
    vars: r,
    transformOrigin: s
  } = t;
  let o = !1,
    a = !1;
  for (const l in e) {
    const c = e[l];
    if (fWt.has(l)) {
      o = !0;
      continue;
    } else if (z2a(l)) {
      r[l] = c;
      continue;
    } else {
      const u = IHr(c, ybi[l]);
      l.startsWith("origin") ? (a = !0, s[l] = u) : i[l] = u;
    }
  }
  if (e.transform || (o || n ? i.transform = qRS(e, t.transform, n) : i.transform && (i.transform = "none")), a) {
    const {
      originX: l = "50%",
      originY: c = "50%",
      originZ: u = 0
    } = s;
    i.transformOrigin = `${l} ${c} ${u}`;
  }
}
var nMa = L({
  "build-styles.mjs"() {
    E(), hkp(), HPa(), TGe(), mbi(), zRS();
  }
});
function jkp(t, {
  style: e,
  vars: n
}, i, r) {
  const s = t.style;
  let o;
  for (o in e) s[o] = e[o];
  r?.applyProjectionStyles(s, i);
  for (o in n) s.setProperty(o, n[o]);
}
var $kp = L({
  "render.mjs"() {
    E();
  }
});
function Hkp(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
var xwn,
  VRS = L({
    "scale-border-radius.mjs"() {
      E(), wwn(), xwn = {
        correct: (t, e) => {
          if (!e.target) return t;
          if (typeof t == "string") if (X_.test(t)) t = parseFloat(t);else return t;
          const n = Hkp(t, e.target.x),
            i = Hkp(t, e.target.y);
          return `${n}% ${i}%`;
        }
      };
    }
  }),
  Wkp,
  KRS = L({
    "scale-box-shadow.mjs"() {
      E(), pst(), gbi(), Wkp = {
        correct: (t, {
          treeScale: e,
          projectionDelta: n
        }) => {
          const i = t,
            r = N2e.parse(t);
          if (r.length > 5) return i;
          const s = N2e.createTransformer(t),
            o = typeof r[0] != "number" ? 1 : 0,
            a = n.x.scale * e.x,
            l = n.y.scale * e.y;
          r[0 + o] /= a, r[1 + o] /= l;
          const c = Twn(a, l, .5);
          return typeof r[2 + o] == "number" && (r[2 + o] /= c), typeof r[3 + o] == "number" && (r[3 + o] /= c), s(r);
        }
      };
    }
  }),
  Gkp,
  YRS = L({
    "scale-correction.mjs"() {
      E(), bRS(), VRS(), KRS(), Gkp = {
        borderRadius: {
          ...xwn,
          applyTo: [...dkp]
        },
        borderTopLeftRadius: xwn,
        borderTopRightRadius: xwn,
        borderBottomLeftRadius: xwn,
        borderBottomRightRadius: xwn,
        boxShadow: Wkp
      };
    }
  });
function qkp(t, {
  layout: e,
  layoutId: n
}) {
  return fWt.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!Gkp[t] || t === "opacity");
}
var zkp = L({
  "is-forced-motion-value.mjs"() {
    E(), TGe(), YRS();
  }
});
function iMa(t, e, n) {
  const i = t.style,
    r = e?.style,
    s = {};
  if (!i) return s;
  for (const o in i) (Bne(i[o]) || r && Bne(r[o]) || qkp(o, t) || n?.getValue(o)?.liveStyle !== void 0) && (s[o] = i[o]);
  return s;
}
var rMa = L({
  "scrape-motion-values.mjs"() {
    E(), twt(), zkp();
  }
});
function XRS(t) {
  return window.getComputedStyle(t);
}
var Vkp,
  QRS = L({
    "HTMLVisualElement.mjs"() {
      E(), CA(), mbi(), TGe(), eSp(), GRS(), Fkp(), nMa(), $kp(), rMa(), Vkp = class extends eMa {
        constructor() {
          super(...arguments), this.type = "html", this.renderInstance = jkp;
        }
        mount(t) {
          wGe(!!t.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(t);
        }
        readValueFromInstance(t, e) {
          if (fWt.has(e)) return this.projection?.isProjecting ? hPa(e) : J1p(t, e);
          {
            const n = XRS(t),
              i = (z2a(e) ? n.getPropertyValue(e) : n[e]) || 0;
            return typeof i == "string" ? i.trim() : i;
          }
        }
        measureInstanceViewportBox(t, {
          transformPagePoint: e
        }) {
          return WRS(t, e);
        }
        build(t, e, n) {
          tMa(t, e, n.transformTemplate);
        }
        scrapeMotionValuesFromProps(t, e, n) {
          return iMa(t, e, n);
        }
      };
    }
  });
function ZRS(t, e, n = 1, i = 0, r = !0) {
  t.pathLength = 1;
  const s = r ? Kkp : Ykp;
  t[s.offset] = `${-i}`, t[s.array] = `${e} ${n}`;
}
var Kkp,
  Ykp,
  JRS = L({
    "path.mjs"() {
      E(), Kkp = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
      }, Ykp = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
      };
    }
  });
function Xkp(t, {
  attrX: e,
  attrY: n,
  attrScale: i,
  pathLength: r,
  pathSpacing: s = 1,
  pathOffset: o = 0,
  ...a
}, l, c, u) {
  if (tMa(t, a, c), l) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const {
    attrs: d,
    style: h
  } = t;
  d.transform && (h.transform = d.transform, delete d.transform), (h.transform || d.transformOrigin) && (h.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), h.transform && (h.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox);
  for (const p of Qkp) d[p] !== void 0 && (h[p] = d[p], delete d[p]);
  e !== void 0 && (d.x = e), n !== void 0 && (d.y = n), i !== void 0 && (d.scale = i), r !== void 0 && ZRS(d, r, s, o, !1);
}
var Qkp,
  Zkp = L({
    "build-attrs.mjs"() {
      E(), nMa(), JRS(), Qkp = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
    }
  }),
  sMa,
  Jkp = L({
    "camel-case-attrs.mjs"() {
      E(), sMa = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
    }
  }),
  oMa,
  e0p = L({
    "is-svg-tag.mjs"() {
      E(), oMa = t => typeof t == "string" && t.toLowerCase() === "svg";
    }
  });
function e2S(t, e, n, i) {
  jkp(t, e, void 0, i);
  for (const r in e.attrs) t.setAttribute(sMa.has(r) ? r : NPa(r), e.attrs[r]);
}
var t2S = L({
  "render.mjs"() {
    E(), LPa(), $kp(), Jkp();
  }
});
function t0p(t, e, n) {
  const i = iMa(t, e, n);
  for (const r in t) if (Bne(t[r]) || Bne(e[r])) {
    const s = mWt.indexOf(r) !== -1 ? "attr" + r.charAt(0).toUpperCase() + r.substring(1) : r;
    i[s] = t[r];
  }
  return i;
}
var n0p = L({
    "scrape-motion-values.mjs"() {
      E(), twt(), TGe(), rMa();
    }
  }),
  i0p,
  n2S = L({
    "SVGVisualElement.mjs"() {
      E(), TGe(), skp(), Ikp(), Fkp(), LPa(), Zkp(), Jkp(), e0p(), t2S(), n0p(), i0p = class extends eMa {
        constructor() {
          super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = YPa;
        }
        getBaseTargetFromProps(t, e) {
          return t[e];
        }
        readValueFromInstance(t, e) {
          if (fWt.has(e)) {
            const n = WPa(e);
            return n && n.default || 0;
          }
          return e = sMa.has(e) ? e : NPa(e), t.getAttribute(e);
        }
        scrapeMotionValuesFromProps(t, e, n) {
          return t0p(t, e, n);
        }
        build(t, e, n) {
          Xkp(t, e, this.isSVGTag, n.transformTemplate, n.style);
        }
        renderInstance(t, e, n, i) {
          e2S(t, e, n, i);
        }
        mount(t) {
          this.isSVGTag = oMa(t.tagName), super.mount(t);
        }
      };
    }
  });
function r0p(t) {
  if (!t) return;
  if (!t.isControllingVariants) {
    const n = t.parent ? r0p(t.parent) || {} : {};
    return t.props.initial !== void 0 && (n.initial = t.props.initial), n;
  }
  const e = {};
  for (let n = 0; n < s0p; n++) {
    const i = MHr[n],
      r = t.props[i];
    (kbi(r) || r === !1) && (e[i] = r);
  }
  return e;
}
var s0p,
  i2S = L({
    "get-variant-context.mjs"() {
      E(), RHr(), QPa(), s0p = MHr.length;
    }
  });
function o0p(t, e) {
  if (!Array.isArray(e)) return !1;
  const n = e.length;
  if (n !== t.length) return !1;
  for (let i = 0; i < n; i++) if (e[i] !== t[i]) return !1;
  return !0;
}
var r2S = L({
  "shallow-compare.mjs"() {
    E();
  }
});
function s2S(t) {
  return e => Promise.all(e.map(({
    animation: n,
    options: i
  }) => lRS(t, n, i)));
}
function o2S(t) {
  let e = s2S(t),
    n = a0p(),
    i = !0,
    r = !1;
  const s = c => (u, d) => {
    const h = gWt(t, d, c === "exit" ? t.presenceContext?.custom : void 0);
    if (h) {
      const {
        transition: p,
        transitionEnd: f,
        ...g
      } = h;
      u = {
        ...u,
        ...g,
        ...f
      };
    }
    return u;
  };
  function o(c) {
    e = c(t);
  }
  function a(c) {
    const {
        props: u
      } = t,
      d = r0p(t.parent) || {},
      h = [],
      p = new Set();
    let f = {},
      g = 1 / 0;
    for (let b = 0; b < c0p; b++) {
      const y = l0p[b],
        S = n[y],
        k = u[y] !== void 0 ? u[y] : d[y],
        w = kbi(k),
        T = y === c ? S.isActive : null;
      T === !1 && (g = b);
      let I = k === d[y] && k !== u[y] && w;
      if (I && (i || r) && t.manuallyAnimateOnMount && (I = !1), S.protectedKeys = {
        ...f
      }, !S.isActive && T === null || !k && !S.prevProp || AHr(k) || typeof k == "boolean") continue;
      if (y === "exit" && S.isActive && T !== !0) {
        S.prevResolvedValues && (f = {
          ...f,
          ...S.prevResolvedValues
        });
        continue;
      }
      const A = a2S(S.prevProp, k);
      let P = A || y === c && S.isActive && !I && w || b > g && w,
        M = !1;
      const N = Array.isArray(k) ? k : [k];
      let O = N.reduce(s(y), {});
      T === !1 && (O = {});
      const {
          prevResolvedValues: U = {}
        } = S,
        j = {
          ...U,
          ...O
        },
        $ = z => {
          P = !0, p.has(z) && (M = !0, p.delete(z)), S.needsAnimating[z] = !0;
          const K = t.getValue(z);
          K && (K.liveStyle = !1);
        };
      for (const z in j) {
        const K = O[z],
          G = U[z];
        if (f.hasOwnProperty(z)) continue;
        let Y = !1;
        CHr(K) && CHr(G) ? Y = !o0p(K, G) || A : Y = K !== G, Y ? K != null ? $(z) : p.add(z) : K !== void 0 && p.has(z) ? $(z) : S.protectedKeys[z] = !0;
      }
      S.prevProp = k, S.prevResolvedValues = O, S.isActive && (f = {
        ...f,
        ...O
      }), (i || r) && t.blockInitialAnimation && (P = !1);
      const H = I && A;
      P && (!H || M) && h.push(...N.map(z => {
        const K = {
          type: y
        };
        if (typeof z == "string" && (i || r) && !H && t.manuallyAnimateOnMount && t.parent) {
          const {
              parent: G
            } = t,
            Y = gWt(G, z);
          if (G.enteringChildren && Y) {
            const {
              delayChildren: Q
            } = Y.transition || {};
            K.delay = ISp(G.enteringChildren, t, Q);
          }
        }
        return {
          animation: z,
          options: K
        };
      }));
    }
    if (p.size) {
      const b = {};
      if (typeof u.initial != "boolean") {
        const y = gWt(t, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        y && y.transition && (b.transition = y.transition);
      }
      p.forEach(y => {
        const S = t.getBaseTarget(y),
          k = t.getValue(y);
        k && (k.liveStyle = !0), b[y] = S ?? null;
      }), h.push({
        animation: b
      });
    }
    let _ = !!h.length;
    return i && (u.initial === !1 || u.initial === u.animate) && !t.manuallyAnimateOnMount && (_ = !1), i = !1, r = !1, _ ? e(h) : Promise.resolve();
  }
  function l(c, u) {
    if (n[c].isActive === u) return Promise.resolve();
    t.variantChildren?.forEach(h => h.animationState?.setActive(c, u)), n[c].isActive = u;
    const d = a(c);
    for (const h in n) n[h].protectedKeys = {};
    return d;
  }
  return {
    animateChanges: a,
    setActive: l,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      n = a0p(), r = !0;
    }
  };
}
function a2S(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !o0p(e, t) : !1;
}
function _Wt(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function a0p() {
  return {
    animate: _Wt(!0),
    whileInView: _Wt(),
    whileHover: _Wt(),
    whileTap: _Wt(),
    whileDrag: _Wt(),
    whileFocus: _Wt(),
    exit: _Wt()
  };
}
var l0p,
  c0p,
  l2S = L({
    "animation-state.mjs"() {
      E(), cRS(), xSp(), i2S(), XPa(), qSp(), RHr(), bbi(), r2S(), QPa(), l0p = [...PHr].reverse(), c0p = PHr.length;
    }
  });
function u0p(t, e, n, i = {
  passive: !0
}) {
  return t.addEventListener(e, n, i), () => t.removeEventListener(e, n, i);
}
var c2S = L({
  "add-dom-event.mjs"() {
    E();
  }
});
function u2S(t) {
  return Bne(t) ? t.get() : t;
}
var d2S = L({
    "resolve-motion-value.mjs"() {
      E(), twt();
    }
  }),
  xB = L({
    "index.mjs"() {
      E(), RPa(), VSp(), ERS(), DRS(), pkp(), twt(), URS(), QRS(), n2S(), Okp(), l2S(), XPa(), Rkp(), zkp(), RHr(), bbi(), MPa(), Dkp(), c2S(), d2S(), nMa(), rMa(), Zkp(), e0p(), n0p(), Q0t(), ZPa();
    }
  });
import { createContext as h2S } from "./react-runtime/react/esm-index-production.js";
var bWt,
  Tbi = L({
    "MotionConfigContext.mjs"() {
      "use client";

      E(), bWt = h2S({
        transformPagePoint: t => t,
        isStatic: !1,
        reducedMotion: "never"
      });
    }
  });
import * as p2S from "./react-runtime/react/esm-index-production.js";
function d0p(t, e) {
  if (typeof t == "function") return t(e);
  t != null && (t.current = e);
}
function m2S(...t) {
  return e => {
    let n = !1;
    const i = t.map(r => {
      const s = d0p(r, e);
      return !n && typeof s == "function" && (n = !0), s;
    });
    if (n) return () => {
      for (let r = 0; r < i.length; r++) {
        const s = i[r];
        typeof s == "function" ? s() : d0p(t[r], null);
      }
    };
  };
}
function f2S(...t) {
  return p2S.useCallback(m2S(...t), t);
}
var g2S = L({
  "use-composed-ref.mjs"() {
    E();
  }
});
import { jsx as v2S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import * as h0p from "./react-runtime/react/esm-index-production.js";
import { useId as _2S, useRef as p0p, useContext as b2S, useInsertionEffect as y2S } from "./react-runtime/react/esm-index-production.js";
function S2S({
  children: t,
  isPresent: e,
  anchorX: n,
  anchorY: i,
  root: r,
  pop: s
}) {
  const o = _2S(),
    a = p0p(null),
    l = p0p({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      direction: "ltr"
    }),
    {
      nonce: c
    } = b2S(bWt),
    u = s !== !1 ? t.props?.ref ?? t?.ref : void 0,
    d = f2S(a, u);
  return y2S(() => {
    const {
      width: h,
      height: p,
      top: f,
      left: g,
      right: _,
      bottom: b,
      direction: y
    } = l.current;
    if (e || s === !1 || !a.current || !h || !p) return;
    const S = y === "rtl",
      k = n === "left" ? S ? `right: ${_}` : `left: ${g}` : S ? `left: ${g}` : `right: ${_}`,
      w = i === "bottom" ? `bottom: ${b}` : `top: ${f}`;
    a.current.dataset.motionPopId = o;
    const T = document.createElement("style");
    c && (T.nonce = c);
    const I = r ?? document.head;
    return I.appendChild(T), T.sheet && T.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${h}px !important;
            height: ${p}px !important;
            ${k}px !important;
            ${w}px !important;
          }
        `), () => {
      a.current?.removeAttribute("data-motion-pop-id"), I.contains(T) && I.removeChild(T);
    };
  }, [e]), v2S(m0p, {
    isPresent: e,
    childRef: a,
    sizeRef: l,
    pop: s,
    children: s === !1 ? t : h0p.cloneElement(t, {
      ref: d
    })
  });
}
var m0p,
  k2S = L({
    "PopChild.mjs"() {
      "use client";

      E(), xB(), Tbi(), g2S(), m0p = class extends h0p.Component {
        getSnapshotBeforeUpdate(t) {
          const e = this.props.childRef.current;
          if (xHr(e) && t.isPresent && !this.props.isPresent && this.props.pop !== !1) {
            const n = e.offsetParent,
              i = xHr(n) && n.offsetWidth || 0,
              r = xHr(n) && n.offsetHeight || 0,
              s = getComputedStyle(e),
              o = this.props.sizeRef.current;
            o.height = parseFloat(s.height), o.width = parseFloat(s.width), o.top = e.offsetTop, o.left = e.offsetLeft, o.right = i - o.width - o.left, o.bottom = r - o.height - o.top, o.direction = s.direction;
          }
          return null;
        }
        componentDidUpdate() {}
        render() {
          return this.props.children;
        }
      };
    }
  });
import { jsx as f0p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import * as w2S from "./react-runtime/react/esm-index-production.js";
import { useId as C2S, useRef as g0p, useMemo as v0p } from "./react-runtime/react/esm-index-production.js";
function T2S() {
  return new Map();
}
var _0p,
  E2S = L({
    "PresenceChild.mjs"() {
      "use client";

      E(), X$r(), K$r(), w2a(), k2S(), _0p = ({
        children: t,
        initial: e,
        isPresent: n,
        onExitComplete: i,
        custom: r,
        presenceAffectsLayout: s,
        mode: o,
        anchorX: a,
        anchorY: l,
        root: c
      }) => {
        const u = V$r(T2S),
          d = C2S(),
          h = g0p(n),
          p = g0p(i);
        Y$r(() => {
          h.current = n, p.current = i;
        });
        let f = !0,
          g = v0p(() => (f = !1, {
            id: d,
            initial: e,
            isPresent: n,
            custom: r,
            onExitComplete: _ => {
              u.set(_, !0);
              for (const b of u.values()) if (!b) return;
              i && i();
            },
            register: _ => (u.set(_, !1), () => {
              u.delete(_), !h.current && !u.size && p.current?.();
            })
          }), [n, u, i]);
        return s && f && (g = {
          ...g
        }), v0p(() => {
          u.forEach((_, b) => u.set(b, !1));
        }, [n]), w2S.useEffect(() => {
          !n && !u.size && i && i();
        }, [n]), t = f0p(S2S, {
          pop: o === "popLayout",
          isPresent: n,
          anchorX: a,
          anchorY: l,
          root: c,
          children: t
        }), f0p(_wn.Provider, {
          value: g,
          children: t
        });
      };
    }
  });
import { useContext as b0p, useId as I2S, useEffect as x2S, useCallback as A2S } from "./react-runtime/react/esm-index-production.js";
function R2S(t = !0) {
  const e = b0p(_wn);
  if (e === null) return [!0, null];
  const {
      isPresent: n,
      onExitComplete: i,
      register: r
    } = e,
    s = I2S();
  x2S(() => {
    if (t) return r(s);
  }, [t]);
  const o = A2S(() => t && i && i(s), [s, i, t]);
  return !n && i ? [!1, o] : [!0];
}
function LHr() {
  return P2S(b0p(_wn));
}
function P2S(t) {
  return t === null ? !0 : t.isPresent;
}
var y0p = L({
  "use-presence.mjs"() {
    "use client";

    E(), X$r();
  }
});
import { Children as M2S, isValidElement as D2S } from "./react-runtime/react/esm-index-production.js";
function S0p(t) {
  const e = [];
  return M2S.forEach(t, n => {
    D2S(n) && e.push(n);
  }), e;
}
var Ebi,
  N2S = L({
    "utils.mjs"() {
      E(), Ebi = t => t.key || "";
    }
  });
import { jsx as k0p, Fragment as L2S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useMemo as O2S, useRef as aMa, useState as w0p, useContext as F2S } from "./react-runtime/react/esm-index-production.js";
var nwt,
  B2S = L({
    "index.mjs"() {
      "use client";

      E(), Hyp(), K$r(), w2a(), E2S(), y0p(), N2S(), nwt = ({
        children: t,
        custom: e,
        initial: n = !0,
        onExitComplete: i,
        presenceAffectsLayout: r = !0,
        mode: s = "sync",
        propagate: o = !1,
        anchorX: a = "left",
        anchorY: l = "top",
        root: c
      }) => {
        const [u, d] = R2S(o),
          h = O2S(() => S0p(t), [t]),
          p = o && !u ? [] : h.map(Ebi),
          f = aMa(!0),
          g = aMa(h),
          _ = V$r(() => new Map()),
          b = aMa(new Set()),
          [y, S] = w0p(h),
          [k, w] = w0p(h);
        Y$r(() => {
          f.current = !1, g.current = h;
          for (let A = 0; A < k.length; A++) {
            const P = Ebi(k[A]);
            p.includes(P) ? (_.delete(P), b.current.delete(P)) : _.get(P) !== !0 && _.set(P, !1);
          }
        }, [k, p.length, p.join("-")]);
        const T = [];
        if (h !== y) {
          let A = [...h];
          for (let P = 0; P < k.length; P++) {
            const M = k[P],
              N = Ebi(M);
            p.includes(N) || (A.splice(P, 0, M), T.push(M));
          }
          return s === "wait" && T.length && (A = T), w(S0p(A)), S(h), null;
        }
        process.env.NODE_ENV !== "production" && s === "wait" && k.length > 1 && console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
        const {
          forceRender: I
        } = F2S(k2a);
        return k0p(L2S, {
          children: k.map(A => {
            const P = Ebi(A),
              M = o && !u ? !1 : h === k || p.includes(P),
              N = () => {
                if (b.current.has(P)) return;
                if (_.has(P)) b.current.add(P), _.set(P, !0);else return;
                let O = !0;
                _.forEach(U => {
                  U || (O = !1);
                }), O && (I?.(), w(g.current), o && d?.(), i && i());
              };
            return k0p(_0p, {
              isPresent: M,
              initial: !f.current || n ? void 0 : !1,
              custom: e,
              presenceAffectsLayout: r,
              mode: s,
              root: c,
              onExitComplete: M ? void 0 : N,
              anchorX: a,
              anchorY: l,
              children: A
            }, P);
          })
        });
      };
    }
  });
import { createContext as U2S } from "./react-runtime/react/esm-index-production.js";
var OHr,
  lMa = L({
    "LazyContext.mjs"() {
      "use client";

      E(), OHr = U2S({
        strict: !1
      });
    }
  });
function j2S() {
  if (uMa) return;
  const t = {};
  for (const e in cMa) t[e] = {
    isEnabled: n => cMa[e].some(i => !!n[i])
  };
  Nkp(t), uMa = !0;
}
function C0p() {
  return j2S(), BRS();
}
var cMa,
  uMa,
  T0p = L({
    "definitions.mjs"() {
      E(), xB(), cMa = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
      }, uMa = !1;
    }
  });
function dMa(t) {
  const e = C0p();
  for (const n in t) e[n] = {
    ...e[n],
    ...t[n]
  };
  Nkp(e);
}
var E0p = L({
  "load-features.mjs"() {
    E(), xB(), T0p();
  }
});
import { jsx as $2S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as H2S, useRef as W2S, useEffect as G2S } from "./react-runtime/react/esm-index-production.js";