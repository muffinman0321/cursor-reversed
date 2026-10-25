function q2S({
  children: t,
  features: e,
  strict: n = !1
}) {
  const [, i] = H2S(!hMa(e)),
    r = W2S(void 0);
  if (!hMa(e)) {
    const {
      renderer: s,
      ...o
    } = e;
    r.current = s, dMa(o);
  }
  return G2S(() => {
    hMa(e) && e().then(({
      renderer: s,
      ...o
    }) => {
      dMa(o), r.current = s, i(!0);
    });
  }, []), $2S(OHr.Provider, {
    value: {
      renderer: r.current,
      strict: n
    },
    children: t
  });
}
function hMa(t) {
  return typeof t == "function";
}
var z2S = L({
  "index.mjs"() {
    "use client";

    E(), lMa(), E0p();
  }
});
function FHr(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || I0p.has(t);
}
var I0p,
  V2S = L({
    "valid-prop.mjs"() {
      E(), I0p = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
    }
  });
function x0p(t) {
  typeof t == "function" && (pMa = e => e.startsWith("on") ? !FHr(e) : t(e));
}
function K2S(t, e, n) {
  const i = {};
  for (const r in t) r === "values" && typeof t.values == "object" || Bne(t[r]) || (pMa(r) || n === !0 && FHr(r) || !e && !FHr(r) || t.draggable && r.startsWith("onDrag")) && (i[r] = t[r]);
  return i;
}
var pMa,
  A0p = L({
    "filter-props.mjs"() {
      E(), xB(), V2S(), pMa = t => !FHr(t);
      try {
        x0p(X$y("@emotion/is-prop-valid").default);
      } catch {}
    }
  });
import { jsx as Y2S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useContext as X2S, useMemo as Q2S } from "./react-runtime/react/esm-index-production.js";
function Z2S({
  children: t,
  isValidProp: e,
  ...n
}) {
  e && x0p(e);
  const i = X2S(bWt);
  n = {
    ...i,
    ...n
  }, n.transition = APa(n.transition, i.transition), n.isStatic = V$r(() => n.isStatic);
  const r = Q2S(() => n, [JSON.stringify(n.transition), n.transformPagePoint, n.reducedMotion, n.skipAnimations]);
  return Y2S(bWt.Provider, {
    value: r,
    children: t
  });
}
var J2S = L({
  "index.mjs"() {
    "use client";

    E(), xB(), Tbi(), A0p(), K$r();
  }
});
import { createContext as ePS } from "./react-runtime/react/esm-index-production.js";
var Ibi,
  BHr = L({
    "index.mjs"() {
      "use client";

      E(), Ibi = ePS({});
    }
  });
function tPS(t, e) {
  if (DHr(t)) {
    const {
      initial: n,
      animate: i
    } = t;
    return {
      initial: n === !1 || kbi(n) ? n : void 0,
      animate: kbi(i) ? i : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
var nPS = L({
  "utils.mjs"() {
    E(), xB();
  }
});
import { useContext as iPS, useMemo as rPS } from "./react-runtime/react/esm-index-production.js";
function sPS(t) {
  const {
    initial: e,
    animate: n
  } = tPS(t, iPS(Ibi));
  return rPS(() => ({
    initial: e,
    animate: n
  }), [R0p(e), R0p(n)]);
}
function R0p(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
var oPS = L({
    "create.mjs"() {
      "use client";

      E(), BHr(), nPS();
    }
  }),
  UHr,
  mMa = L({
    "create-render-state.mjs"() {
      E(), UHr = () => ({
        style: {},
        transform: {},
        transformOrigin: {},
        vars: {}
      });
    }
  });
import { useMemo as aPS } from "./react-runtime/react/esm-index-production.js";
function P0p(t, e, n) {
  for (const i in e) !Bne(e[i]) && !qkp(i, n) && (t[i] = e[i]);
}
function lPS({
  transformTemplate: t
}, e) {
  return aPS(() => {
    const n = UHr();
    return tMa(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function cPS(t, e) {
  const n = t.style || {},
    i = {};
  return P0p(i, n, t), Object.assign(i, lPS(t, e)), i;
}
function uPS(t, e) {
  const n = {},
    i = cPS(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = i, n;
}
var M0p = L({
    "use-props.mjs"() {
      "use client";

      E(), xB(), mMa();
    }
  }),
  fMa,
  D0p = L({
    "create-render-state.mjs"() {
      E(), mMa(), fMa = () => ({
        ...UHr(),
        attrs: {}
      });
    }
  });
import { useMemo as dPS } from "./react-runtime/react/esm-index-production.js";
function hPS(t, e, n, i) {
  const r = dPS(() => {
    const s = fMa();
    return Xkp(s, e, oMa(i), t.transformTemplate, t.style), {
      ...s.attrs,
      style: {
        ...s.style
      }
    };
  }, [e]);
  if (t.style) {
    const s = {};
    P0p(s, t.style, t), r.style = {
      ...s,
      ...r.style
    };
  }
  return r;
}
var pPS = L({
    "use-props.mjs"() {
      "use client";

      E(), xB(), M0p(), D0p();
    }
  }),
  N0p,
  mPS = L({
    "lowercase-elements.mjs"() {
      E(), N0p = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
    }
  });
function gMa(t) {
  return typeof t != "string" || t.includes("-") ? !1 : !!(N0p.indexOf(t) > -1 || /[A-Z]/u.test(t));
}
var vMa = L({
  "is-svg-component.mjs"() {
    E(), mPS();
  }
});
import { Fragment as fPS, useMemo as gPS, createElement as vPS } from "./react-runtime/react/esm-index-production.js";
function _PS(t, e, n, {
  latestValues: i
}, r, s = !1, o) {
  const l = (o ?? gMa(t) ? hPS : uPS)(e, i, r, t),
    c = K2S(e, typeof t == "string", s),
    u = t !== fPS ? {
      ...c,
      ...l,
      ref: n
    } : {},
    {
      children: d
    } = e,
    h = gPS(() => Bne(d) ? d.get() : d, [d]);
  return vPS(t, {
    ...u,
    children: h
  });
}
var bPS = L({
  "use-render.mjs"() {
    "use client";

    E(), xB(), M0p(), pPS(), A0p(), vMa();
  }
});
import { useContext as L0p } from "./react-runtime/react/esm-index-production.js";
function yPS({
  scrapeMotionValuesFromProps: t,
  createRenderState: e
}, n, i, r) {
  return {
    latestValues: SPS(n, i, r, t),
    renderState: e()
  };
}
function SPS(t, e, n, i) {
  const r = {},
    s = i(t, {});
  for (const h in s) r[h] = u2S(s[h]);
  let {
    initial: o,
    animate: a
  } = t;
  const l = DHr(t),
    c = Akp(t);
  e && c && !l && t.inherit !== !1 && (o === void 0 && (o = e.initial), a === void 0 && (a = e.animate));
  let u = n ? n.initial === !1 : !1;
  u = u || o === !1;
  const d = u ? a : o;
  if (d && typeof d != "boolean" && !AHr(d)) {
    const h = Array.isArray(d) ? d : [d];
    for (let p = 0; p < h.length; p++) {
      const f = PPa(t, h[p]);
      if (f) {
        const {
          transitionEnd: g,
          transition: _,
          ...b
        } = f;
        for (const y in b) {
          let S = b[y];
          if (Array.isArray(S)) {
            const k = u ? S.length - 1 : 0;
            S = S[k];
          }
          S !== null && (r[y] = S);
        }
        for (const y in g) r[y] = g[y];
      }
    }
  }
  return r;
}
var _Ma,
  O0p = L({
    "use-visual-state.mjs"() {
      "use client";

      E(), xB(), BHr(), X$r(), K$r(), _Ma = t => (e, n) => {
        const i = L0p(Ibi),
          r = L0p(_wn),
          s = () => yPS(t, e, i, r);
        return n ? s() : V$r(s);
      };
    }
  }),
  F0p,
  kPS = L({
    "use-html-visual-state.mjs"() {
      "use client";

      E(), xB(), O0p(), mMa(), F0p = _Ma({
        scrapeMotionValuesFromProps: iMa,
        createRenderState: UHr
      });
    }
  }),
  B0p,
  wPS = L({
    "use-svg-visual-state.mjs"() {
      "use client";

      E(), xB(), O0p(), D0p(), B0p = _Ma({
        scrapeMotionValuesFromProps: t0p,
        createRenderState: fMa
      });
    }
  }),
  U0p,
  CPS = L({
    "symbol.mjs"() {
      E(), U0p = Symbol.for("motionComponentSymbol");
    }
  });
import { useRef as j0p, useInsertionEffect as TPS, useCallback as EPS } from "./react-runtime/react/esm-index-production.js";
function IPS(t, e, n) {
  const i = j0p(n);
  TPS(() => {
    i.current = n;
  });
  const r = j0p(null);
  return EPS(s => {
    s && t.onMount?.(s), e && (s ? e.mount(s) : e.unmount());
    const o = i.current;
    if (typeof o == "function") {
      if (s) {
        const a = o(s);
        typeof a == "function" && (r.current = a);
      } else r.current ? (r.current(), r.current = null) : o(s);
    } else o && (o.current = s);
  }, [e]);
}
var xPS = L({
  "use-motion-ref.mjs"() {
    "use client";

    E();
  }
});
import { createContext as APS } from "./react-runtime/react/esm-index-production.js";
var $0p,
  RPS = L({
    "SwitchLayoutGroupContext.mjs"() {
      "use client";

      E(), $0p = APS({});
    }
  });
function PPS(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
var MPS = L({
  "is-ref-object.mjs"() {
    E();
  }
});
import { useContext as xbi, useRef as jHr, useInsertionEffect as DPS, useEffect as NPS } from "./react-runtime/react/esm-index-production.js";
function LPS(t, e, n, i, r, s) {
  const {
      visualElement: o
    } = xbi(Ibi),
    a = xbi(OHr),
    l = xbi(_wn),
    c = xbi(bWt),
    u = c.reducedMotion,
    d = c.skipAnimations,
    h = jHr(null),
    p = jHr(!1);
  i = i || a.renderer, !h.current && i && (h.current = i(t, {
    visualState: e,
    parent: o,
    props: n,
    presenceContext: l,
    blockInitialAnimation: l ? l.initial === !1 : !1,
    reducedMotionConfig: u,
    skipAnimations: d,
    isSVG: s
  }), p.current && h.current && (h.current.manuallyAnimateOnMount = !0));
  const f = h.current,
    g = xbi($0p);
  f && !f.projection && r && (f.type === "html" || f.type === "svg") && OPS(h.current, n, r, g);
  const _ = jHr(!1);
  DPS(() => {
    f && _.current && f.update(n, l);
  });
  const b = n[OPa],
    y = jHr(!!b && typeof window < "u" && !window.MotionHandoffIsComplete?.(b) && window.MotionHasOptimisedAnimation?.(b));
  return Y$r(() => {
    p.current = !0, f && (_.current = !0, window.MotionIsMounted = !0, f.updateFeatures(), f.scheduleRenderMicrotask(), y.current && f.animationState && f.animationState.animateChanges());
  }), NPS(() => {
    f && (!y.current && f.animationState && f.animationState.animateChanges(), y.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(b);
    }), y.current = !1), f.enteringChildren = void 0);
  }), f;
}
function OPS(t, e, n, i) {
  const {
    layoutId: r,
    layout: s,
    drag: o,
    dragConstraints: a,
    layoutScroll: l,
    layoutRoot: c,
    layoutAnchor: u,
    layoutCrossfade: d
  } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : H0p(t.parent)), t.projection.setOptions({
    layoutId: r,
    layout: s,
    alwaysMeasureLayout: !!o || a && PPS(a),
    visualElement: t,
    animationType: typeof s == "string" ? s : "both",
    initialPromotionConfig: i,
    crossfade: d,
    layoutScroll: l,
    layoutRoot: c,
    layoutAnchor: u
  });
}
function H0p(t) {
  if (t) return t.options.allowProjection !== !1 ? t.projection : H0p(t.parent);
}
var FPS = L({
  "use-visual-element.mjs"() {
    "use client";

    E(), xB(), lMa(), Tbi(), BHr(), X$r(), RPS(), MPS(), w2a();
  }
});
import { jsxs as BPS, jsx as UPS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { forwardRef as jPS, useContext as bMa } from "./react-runtime/react/esm-index-production.js";
function yMa(t, {
  forwardMotionProps: e = !1,
  type: n
} = {}, i, r) {
  i && dMa(i);
  const s = n ? n === "svg" : gMa(t),
    o = s ? B0p : F0p;
  function a(c, u) {
    let d;
    const h = {
        ...bMa(bWt),
        ...c,
        layoutId: $PS(c)
      },
      {
        isStatic: p
      } = h,
      f = sPS(c),
      g = o(c, p);
    if (!p && typeof window < "u") {
      HPS(h, i);
      const _ = WPS(h);
      d = _.MeasureLayout, f.visualElement = LPS(t, g, h, r, _.ProjectionNode, s);
    }
    return BPS(Ibi.Provider, {
      value: f,
      children: [d && f.visualElement ? UPS(d, {
        visualElement: f.visualElement,
        ...h
      }) : null, _PS(t, c, IPS(g, f.visualElement, u), g, p, e, s)]
    });
  }
  a.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const l = jPS(a);
  return l[U0p] = t, l;
}
function $PS({
  layoutId: t
}) {
  const e = bMa(k2a).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function HPS(t, e) {
  const n = bMa(OHr).strict;
  if (process.env.NODE_ENV !== "production" && e && n) {
    const i = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    t.ignoreStrict ? lWt(!1, i, "lazy-strict-mode") : wGe(!1, i, "lazy-strict-mode");
  }
}
function WPS(t) {
  const e = C0p(),
    {
      drag: n,
      layout: i
    } = e;
  if (!n && !i) return {};
  const r = {
    ...n,
    ...i
  };
  return {
    MeasureLayout: n?.isEnabled(t) || i?.isEnabled(t) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode
  };
}
var GPS = L({
  "index.mjs"() {
    "use client";

    E(), CA(), Hyp(), lMa(), Tbi(), BHr(), oPS(), bPS(), vMa(), kPS(), wPS(), T0p(), E0p(), CPS(), xPS(), FPS();
  }
});
function qPS(t, e) {
  if (typeof Proxy > "u") return yMa;
  const n = new Map(),
    i = (s, o) => yMa(s, o, t, e),
    r = (s, o) => (process.env.NODE_ENV !== "production" && Q$r(!1, "motion() is deprecated. Use motion.create() instead."), i(s, o));
  return new Proxy(r, {
    get: (s, o) => o === "create" ? i : (n.has(o) || n.set(o, yMa(o, void 0, t, e)), n.get(o))
  });
}
var zPS = L({
    "create-proxy.mjs"() {
      E(), CA(), GPS();
    }
  }),
  iwt,
  VPS = L({
    "proxy.mjs"() {
      E(), zPS(), iwt = qPS();
    }
  });
import { Fragment as KPS } from "./react-runtime/react/esm-index-production.js";
var W0p,
  YPS = L({
    "create-visual-element.mjs"() {
      E(), xB(), vMa(), W0p = (t, e) => e.isSVG ?? gMa(t) ? new i0p(e) : new Vkp(e, {
        allowProjection: t !== KPS
      });
    }
  }),
  G0p,
  XPS = L({
    "index.mjs"() {
      E(), xB(), G0p = class extends vWt {
        constructor(t) {
          super(t), t.animationState || (t.animationState = o2S(t));
        }
        updateAnimationControlsSubscription() {
          const {
            animate: t
          } = this.node.getProps();
          AHr(t) && (this.unmountControls = t.subscribe(this.node));
        }
        mount() {
          this.updateAnimationControlsSubscription();
        }
        update() {
          const {
              animate: t
            } = this.node.getProps(),
            {
              animate: e
            } = this.node.prevProps || {};
          t !== e && this.updateAnimationControlsSubscription();
        }
        unmount() {
          this.node.animationState.reset(), this.unmountControls?.();
        }
      };
    }
  }),
  q0p,
  z0p,
  QPS = L({
    "exit.mjs"() {
      E(), xB(), q0p = 0, z0p = class extends vWt {
        constructor() {
          super(...arguments), this.id = q0p++, this.isExitComplete = !1;
        }
        update() {
          if (!this.node.presenceContext) return;
          const {
              isPresent: t,
              onExitComplete: e
            } = this.node.presenceContext,
            {
              isPresent: n
            } = this.node.prevPresenceContext || {};
          if (!this.node.animationState || t === n) return;
          if (t && n === !1) {
            if (this.isExitComplete) {
              const {
                initial: r,
                custom: s
              } = this.node.getProps();
              if (typeof r == "string" || typeof r == "object" && r !== null && !Array.isArray(r)) {
                const o = gWt(this.node, r, s);
                if (o) {
                  const {
                    transition: a,
                    transitionEnd: l,
                    ...c
                  } = o;
                  for (const u in c) this.node.getValue(u)?.jump(c[u]);
                }
              }
              this.node.animationState.reset(), this.node.animationState.animateChanges();
            } else this.node.animationState.setActive("exit", !1);
            this.isExitComplete = !1;
            return;
          }
          const i = this.node.animationState.setActive("exit", !t);
          e && !t && i.then(() => {
            this.isExitComplete = !0, e(this.id);
          });
        }
        mount() {
          const {
            register: t,
            onExitComplete: e
          } = this.node.presenceContext || {};
          e && e(this.id), t && (this.unmount = t(this.id));
        }
        unmount() {}
      };
    }
  }),
  V0p,
  ZPS = L({
    "animations.mjs"() {
      E(), XPS(), QPS(), V0p = {
        animation: {
          Feature: G0p
        },
        exit: {
          Feature: z0p
        }
      };
    }
  });
function K0p(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
var Y0p = L({
  "event-info.mjs"() {
    E(), xB();
  }
});
function X0p(t, e, n) {
  const {
    props: i
  } = t;
  t.animationState && i.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const r = "onHover" + n,
    s = i[r];
  s && Rwe.postRender(() => s(e, K0p(e)));
}
var Q0p,
  JPS = L({
    "hover.mjs"() {
      E(), xB(), Y0p(), Q0p = class extends vWt {
        mount() {
          const {
            current: t
          } = this.node;
          t && (this.unmount = TRS(t, (e, n) => (X0p(this.node, n, "Start"), i => X0p(this.node, i, "End"))));
        }
        unmount() {}
      };
    }
  }),
  Z0p,
  eMS = L({
    "focus.mjs"() {
      E(), xB(), CA(), Z0p = class extends vWt {
        constructor() {
          super(...arguments), this.isActive = !1;
        }
        onFocus() {
          let t = !1;
          try {
            t = this.node.current.matches(":focus-visible");
          } catch {
            t = !0;
          }
          !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
        }
        onBlur() {
          !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
        }
        mount() {
          this.unmount = ubi(u0p(this.node.current, "focus", () => this.onFocus()), u0p(this.node.current, "blur", () => this.onBlur()));
        }
        unmount() {}
      };
    }
  });
function J0p(t, e, n) {
  const {
    props: i
  } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
  t.animationState && i.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const r = "onTap" + (n === "End" ? "" : n),
    s = i[r];
  s && Rwe.postRender(() => s(e, K0p(e)));
}
var ewp,
  tMS = L({
    "press.mjs"() {
      E(), xB(), Y0p(), ewp = class extends vWt {
        mount() {
          const {
            current: t
          } = this.node;
          if (!t) return;
          const {
            globalTapTarget: e,
            propagate: n
          } = this.node.props;
          this.unmount = MRS(t, (i, r) => (J0p(this.node, r, "Start"), (s, {
            success: o
          }) => J0p(this.node, s, o ? "End" : "Cancel")), {
            useGlobalTarget: e,
            stopPropagation: n?.tap === !1
          });
        }
        unmount() {}
      };
    }
  });
function nMS({
  root: t,
  ...e
}) {
  const n = t || document;
  HHr.has(n) || HHr.set(n, {});
  const i = HHr.get(n),
    r = JSON.stringify(e);
  return i[r] || (i[r] = new IntersectionObserver(nwp, {
    root: t,
    ...e
  })), i[r];
}
function iMS(t, e, n) {
  const i = nMS(e);
  return $Hr.set(t, n), i.observe(t), () => {
    $Hr.delete(t), i.unobserve(t);
  };
}
var $Hr,
  HHr,
  twp,
  nwp,
  rMS = L({
    "observers.mjs"() {
      E(), $Hr = new WeakMap(), HHr = new WeakMap(), twp = t => {
        const e = $Hr.get(t.target);
        e && e(t);
      }, nwp = t => {
        t.forEach(twp);
      };
    }
  });
function sMS({
  viewport: t = {}
}, {
  viewport: e = {}
} = {}) {
  return n => t[n] !== e[n];
}
var iwp,
  rwp,
  oMS = L({
    "index.mjs"() {
      E(), xB(), rMS(), iwp = {
        some: 0,
        all: 1
      }, rwp = class extends vWt {
        constructor() {
          super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
        }
        startObserver() {
          this.stopObserver?.();
          const {
              viewport: t = {}
            } = this.node.getProps(),
            {
              root: e,
              margin: n,
              amount: i = "some",
              once: r
            } = t,
            s = {
              root: e ? e.current : void 0,
              rootMargin: n,
              threshold: typeof i == "number" ? i : iwp[i]
            },
            o = a => {
              const {
                isIntersecting: l
              } = a;
              if (this.isInView === l || (this.isInView = l, r && !l && this.hasEnteredView)) return;
              l && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", l);
              const {
                  onViewportEnter: c,
                  onViewportLeave: u
                } = this.node.getProps(),
                d = l ? c : u;
              d && d(a);
            };
          this.stopObserver = iMS(this.node.current, s, o);
        }
        mount() {
          this.startObserver();
        }
        update() {
          if (typeof IntersectionObserver > "u") return;
          const {
            props: t,
            prevProps: e
          } = this.node;
          ["amount", "margin", "root"].some(sMS(t, e)) && this.startObserver();
        }
        unmount() {
          this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
        }
      };
    }
  }),
  swp,
  aMS = L({
    "gestures.mjs"() {
      E(), JPS(), eMS(), tMS(), oMS(), swp = {
        inView: {
          Feature: rwp
        },
        tap: {
          Feature: ewp
        },
        focus: {
          Feature: Z0p
        },
        hover: {
          Feature: Q0p
        }
      };
    }
  }),
  owp,
  lMS = L({
    "features-animation.mjs"() {
      "use client";

      E(), ZPS(), aMS(), YPS(), owp = {
        renderer: W0p,
        ...V0p,
        ...swp
      };
    }
  });
import { useState as cMS } from "./react-runtime/react/esm-index-production.js";
function awp() {
  !NHr.current && Pkp();
  const [t] = cMS(wbi.current);
  return process.env.NODE_ENV !== "production" && Q$r(t !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), t;
}
var lwp = L({
  "use-reduced-motion.mjs"() {
    "use client";

    E(), xB(), CA();
  }
});
import { useContext as uMS } from "./react-runtime/react/esm-index-production.js";
function SMa() {
  const t = awp(),
    {
      reducedMotion: e
    } = uMS(bWt);
  return e === "never" ? !1 : e === "always" ? !0 : t;
}
var dMS = L({
    "use-reduced-motion-config.mjs"() {
      "use client";

      E(), Tbi(), lwp();
    }
  }),
  cwp = L({
    "index.mjs"() {
      E(), B2S(), z2S(), J2S(), VPS(), xB(), xB(), lMS(), lwp(), dMS(), CA(), CA(), y0p();
    }
  }),
  Awn = L({
    "react.mjs"() {
      E(), cwp(), cwp();
    }
  });
import { jsx as kMa, jsxs as hMS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pMS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as mMS, useId as fMS, useEffectEvent as gMS, useEffect as vMS } from "./react-runtime/react/esm-index-production.js";
function uwp(t) {
  const e = pMS(56);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    id: r,
    stepIndex: o,
    title: c,
    children: n,
    scrollBlock: l,
    className: i,
    style: a,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = l === void 0 ? "nearest" : l;
  gwn("Tray.Step");
  const {
      currentStepIndex: d,
      scrollViewportRef: h
    } = vwn("Tray.Step"),
    p = mMS(null),
    f = d === o,
    g = `${fMS()}-title`,
    _ = SMa();
  let b;
  e[9] !== _ ? (b = () => _ ? "auto" : "smooth", e[9] = _, e[10] = b) : b = e[10];
  const y = gMS(b);
  let S;
  e[11] !== y || e[12] !== f || e[13] !== u || e[14] !== h ? (S = () => {
    if (f && p.current && h.current) {
      const K = h.current,
        G = p.current,
        Y = G.offsetTop,
        Q = G.offsetHeight,
        X = K.clientHeight;
      let ee;
      e: switch (u) {
        case "start":
          {
            ee = Y;
            break e;
          }
        case "center":
          {
            ee = Y - X / 2 + Q / 2;
            break e;
          }
        case "end":
          {
            ee = Y - X + Q;
            break e;
          }
        default:
          {
            const te = K.scrollTop,
              ie = te + X;
            if (Y >= te && Y + Q <= ie) return;
            Y < te ? ee = Y : ee = Y - X + Q;
          }
      }
      K.scrollTo({
        top: ee,
        behavior: y()
      });
    }
  }, e[11] = y, e[12] = f, e[13] = u, e[14] = h, e[15] = S) : S = e[15];
  let k;
  e[16] !== f || e[17] !== u || e[18] !== h ? (k = [f, u, h], e[16] = f, e[17] = u, e[18] = h, e[19] = k) : k = e[19], vMS(S, k);
  let w, T, I, A, P, M, N, O, U, j, $, H;
  if (e[20] !== i || e[21] !== r || e[22] !== f || e[23] !== s || e[24] !== a || e[25] !== c || e[26] !== g) {
    const K = BTS(),
      G = yr({
        rootClass: "ui-tray-step",
        stylexStyles: K.root,
        className: i,
        style: a
      }),
      Y = yn(K.header),
      Q = yn(K.title);
    w = yn(K.options), U = p, j = r, $ = "group", H = g, T = G.className, e[39] === Symbol.for("react.memo_cache_sentinel") ? (I = Ayp(), e[39] = I) : I = e[39], A = f || void 0, P = G.style, M = s, N = kMa("div", {
      className: pi("ui-tray-step__header", Y.className),
      style: Y.style,
      children: kMa("div", {
        id: g,
        className: pi("ui-tray-step__title", Q.className),
        style: Q.style,
        children: c
      })
    }), O = pi("ui-tray-step__options", w.className), e[20] = i, e[21] = r, e[22] = f, e[23] = s, e[24] = a, e[25] = c, e[26] = g, e[27] = w, e[28] = T, e[29] = I, e[30] = A, e[31] = P, e[32] = M, e[33] = N, e[34] = O, e[35] = U, e[36] = j, e[37] = $, e[38] = H;
  } else w = e[27], T = e[28], I = e[29], A = e[30], P = e[31], M = e[32], N = e[33], O = e[34], U = e[35], j = e[36], $ = e[37], H = e[38];
  let W;
  e[40] !== n || e[41] !== w.style || e[42] !== O ? (W = kMa("div", {
    className: O,
    style: w.style,
    children: n
  }), e[40] = n, e[41] = w.style, e[42] = O, e[43] = W) : W = e[43];
  let z;
  return e[44] !== T || e[45] !== I || e[46] !== A || e[47] !== P || e[48] !== M || e[49] !== N || e[50] !== W || e[51] !== U || e[52] !== j || e[53] !== $ || e[54] !== H ? (z = hMS("div", {
    ref: U,
    id: j,
    role: $,
    "aria-labelledby": H,
    className: T,
    ...I,
    "data-active": A,
    style: P,
    ...M,
    children: [N, W]
  }), e[44] = T, e[45] = I, e[46] = A, e[47] = P, e[48] = M, e[49] = N, e[50] = W, e[51] = U, e[52] = j, e[53] = $, e[54] = H, e[55] = z) : z = e[55], z;
}
var dwp = L({
  "TrayStep.js"() {
    "use strict";

    E(), Za(), Awn(), rv(), iWt(), lbi(), sWt(), cbi(), Zu();
  }
});
import { jsx as _MS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as hwp, useState as bMS, useLayoutEffect as yMS, Children as SMS, isValidElement as kMS } from "./react-runtime/react/esm-index-production.js";
function wMS({
  children: t
}) {
  gwn("Tray.Steps");
  const {
      currentStepIndex: e
    } = vwn("Tray.Steps"),
    n = hwp(null),
    i = hwp(!1),
    [r, s] = bMS({
      index: e,
      direction: "idle"
    });
  if (r.index !== e) {
    const c = n.current;
    i.current = c?.contains(c.ownerDocument.activeElement) ?? !1, s({
      index: e,
      direction: e > r.index ? "forward" : "back"
    });
  }
  yMS(() => {
    i.current && (i.current = !1, u2a(n.current)?.focus());
  });
  const a = SMS.toArray(t).filter(c => kMS(c) && c.type === uwp).find(c => c.props.stepIndex === r.index);
  if (a === void 0) return null;
  const l = yn(WHr.slide, r.direction === "forward" ? WHr.forward : r.direction === "back" ? WHr.back : null);
  return _MS("div", {
    ref: n,
    className: l.className,
    "data-component": "tray-steps-slide",
    style: l.style,
    children: a
  }, r.index);
}
var WHr,
  CMS = L({
    "TraySteps.js"() {
      "use strict";

      E(), Za(), lbi(), sWt(), dwp(), cbi(), WHr = {
        slide: {
          kzqmXN: "ui-h8yej3",
          k44tkh: "ui-gyzkii",
          kyAemX: "ui-2564zg",
          kWV6AL: "ui-skzprw",
          $$css: !0
        },
        forward: {
          kKVMdj: "ui-12ja3x5 ui-1aquc0h",
          $$css: !0
        },
        back: {
          kKVMdj: "ui-1czni7b ui-1aquc0h",
          $$css: !0
        }
      };
    }
  });
import { jsx as GHr, jsxs as TMS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pwp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as EMS, useContext as mwp, useRef as fwp, useEffect as IMS, Children as xMS, isValidElement as wMa } from "./react-runtime/react/esm-index-production.js";
function AMS(t) {
  const e = pwp(3),
    {
      children: n,
      motion: i
    } = t,
    r = i === void 0 ? "suppressed" : i,
    s = mwp(zHr),
    o = s === "suppressed" ? s : r;
  let a;
  return e[0] !== n || e[1] !== o ? (a = GHr(zHr.Provider, {
    value: o,
    children: n
  }), e[0] = n, e[1] = o, e[2] = a) : a = e[2], a;
}