var eD,
  Bb = N({
    "FormContext.mjs"() {
      "use client";

      ls(), eD = Ck.createContext({
        elementRef: {
          current: null
        },
        formRef: {
          current: {
            fields: new Map()
          }
        },
        errors: {},
        clearErrors: At,
        validationMode: "onSubmit",
        submitCountRef: {
          current: 0
        }
      }), a(Pp, "useFormContext");
    }
  });
function tD(e, t) {
  const r = fn(e);
  return Oe(() => (t(r), () => {
    t(o => o === r ? void 0 : o);
  }), [r, t]), r;
}
var BZ = N({
  "useRegisteredLabelId.mjs"() {
    "use client";

    bt(), Kn(), a(tD, "useRegisteredLabelId");
  }
});
function Ub(e = {}) {
  const {
      id: t,
      fallbackControlId: r,
      native: o = !1,
      setLabelId: n,
      focusControl: i
    } = e,
    {
      controlId: c,
      setLabelId: s
    } = zi(),
    m = Fe(h => {
      s(h), n?.(h);
    }),
    l = tD(t, m),
    u = c ?? r;
  function d(h) {
    if (i) {
      i(h, u);
      return;
    }
    if (!u) return;
    const f = Dt(h.currentTarget).getElementById(u);
    Ht(f) && rD(f);
  }
  a(d, "focusControl");
  function p(h) {
    Fr(h.nativeEvent)?.closest("button,input,select,textarea") || (!h.defaultPrevented && h.detail > 1 && h.preventDefault(), !o && d(h));
  }
  return a(p, "handleInteraction"), o ? {
    id: l,
    htmlFor: u,
    onMouseDown: p
  } : {
    id: l,
    onClick: p,
    onPointerDown(h) {
      h.preventDefault();
    }
  };
}
function rD(e) {
  e.focus({
    focusVisible: !0
  });
}
var oD = N({
  "useLabel.mjs"() {
    "use client";

    dr(), so(), $t(), xn(), BZ(), ds(), a(Ub, "useLabel"), a(rD, "focusElementWithVisible");
  }
});
function jb(e) {
  return e == null ? void 0 : `${e}-label`;
}
function Hb(e, t) {
  return e ?? t;
}
var Np = N({
  "resolveAriaLabelledBy.mjs"() {
    "use client";

    a(jb, "getDefaultLabelId"), a(Hb, "resolveAriaLabelledBy");
  }
});
function zb(e, t) {
  const r = nD(t);
  return e.clientX >= r.left - yl && e.clientX <= r.right + yl && e.clientY >= r.top - yl && e.clientY <= r.bottom + yl;
}
function nD(e) {
  const t = e.getBoundingClientRect(),
    r = Gt(e);
  if (Sr.env.jsdom) return t;
  const o = r.getComputedStyle(e, "::before"),
    n = r.getComputedStyle(e, "::after");
  if (!(o.content !== "none" || n.content !== "none")) return t;
  const c = parseFloat(o.width) || 0,
    s = parseFloat(o.height) || 0,
    m = parseFloat(n.width) || 0,
    l = parseFloat(n.height) || 0,
    u = Math.max(t.width, c, m),
    d = Math.max(t.height, s, l),
    p = u - t.width,
    h = d - t.height;
  return {
    left: t.left - p / 2,
    right: t.right + p / 2,
    top: t.top - h / 2,
    bottom: t.bottom + h / 2
  };
}
var yl,
  aD = N({
    "getPseudoElementBounds.mjs"() {
      so(), hn(), yl = 5, a(zb, "isMouseWithinBounds"), a(nD, "getPseudoElementBounds");
    }
  });
function iD() {
  return Ek.useContext(Gb);
}
var Gb,
  cD = N({
    "CompositeListContext.mjs"() {
      "use client";

      Gb = Ek.createContext({
        register: a(() => {}, "register"),
        unregister: a(() => {}, "unregister"),
        subscribeMapChange: a(() => () => {}, "subscribeMapChange"),
        nextIndexRef: {
          current: 0
        }
      }), a(iD, "useCompositeListContext");
    }
  });
function Mp(e) {
  const {
      children: t,
      elementsRef: r,
      labelsRef: o,
      onMapChange: n
    } = e,
    i = Fe(n),
    [, c] = Rc.useState(!1),
    s = Dr(mD).current,
    m = Dr(sD).current,
    l = Rc.useRef(0),
    u = Rc.useRef(!0),
    d = Rc.useRef(null),
    p = Rc.useRef(null),
    h = Fe(() => {
      u.current || (u.current = !0, c(C => !C));
    }),
    f = Fe((C, I) => {
      m.set(C, I), h();
    }),
    g = Fe(C => {
      m.delete(C), h();
    }),
    x = Fe(C => {
      const I = new Map();
      return r.current.length = 0, o && (o.current.length = 0), C.forEach(E => {
        I.set(E.element, {
          ...(E.registration.metadata ?? {}),
          index: E.index
        }), r.current[E.index] = E.element, o && (o.current[E.index] = E.registration.label !== void 0 ? E.registration.label : E.registration.textRef?.current?.textContent ?? E.element.textContent);
      }), l.current = r.current.length, I;
    });
  function v(C) {
    if (p.current?.disconnect(), p.current = null, typeof MutationObserver != "function" || C.length < 2) return;
    const I = new MutationObserver(S => {
      if (!dD(S)) return;
      let T = null;
      for (const k of C) if (k.isConnected) {
        if (T && Kb(T, k) > 0) {
          I.disconnect(), h();
          return;
        }
        T = k;
      }
    });
    p.current = I;
    const E = new Set();
    for (let S = 1; S < C.length; S += 1) {
      const T = uD(C[S - 1], C[S]);
      T && E.add(T);
    }
    E.forEach(S => I.observe(S, {
      childList: !0
    }));
  }
  a(v, "observe");
  const w = Fe(() => {
    const [C, I] = lD(m),
      E = x(C),
      S = d.current,
      T = !S || S.length !== C.length || C.some((k, A) => {
        const M = S[A];
        return k.index !== M.index || k.element !== M.element || k.registration.index !== M.registration.index || k.registration.metadata !== M.registration.metadata;
      });
    v(I), d.current = C, u.current = !1, T && (s.forEach(k => k(E)), i(E));
  });
  Oe(() => (!u.current && d.current && x(d.current), () => {
    r.current = [], o && (o.current = []);
  }), [r, o, x]), Oe(() => {
    u.current && w();
  }), Oe(() => () => {
    p.current?.disconnect(), u.current = !0;
  }, []);
  const y = Fe(C => (s.add(C), () => {
      s.delete(C);
    })),
    b = Rc.useMemo(() => ({
      register: f,
      unregister: g,
      subscribeMapChange: y,
      nextIndexRef: l
    }), [f, g, y, l]);
  return p7(Gb.Provider, {
    value: b,
    children: t
  });
}
function sD() {
  return new Map();
}
function mD() {
  return new Set();
}
function lD(e) {
  const t = new Set(),
    r = [],
    o = [];
  e.forEach((i, c) => {
    if (!c.isConnected) return;
    const s = i.index,
      m = {
        index: s ?? -1,
        element: c,
        registration: i
      };
    s === null ? o.push(m) : s >= 0 && (t.add(s), r.push(m));
  });
  let n = 0;
  return o.sort((i, c) => Kb(i.element, c.element)), o.forEach(i => {
    for (; t.has(n);) n += 1;
    i.index = n, r.push(i), n += 1;
  }), t.size > 0 && r.sort((i, c) => i.index - c.index), [r, o.map(i => i.element)];
}
function uD(e, t) {
  let r = e.parentElement;
  for (; r && !r.contains(t);) r = r.parentElement;
  return r;
}
function dD(e) {
  for (const t of e) for (let r = 0; r < t.removedNodes.length; r += 1) if (t.removedNodes[r].isConnected) return !0;
  return !1;
}
function Kb(e, t) {
  return e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
var Wb = N({
  "CompositeList.mjs"() {
    "use client";

    Co(), $t(), bt(), cD(), a(Mp, "CompositeList"), a(sD, "createMap"), a(mD, "createListeners"), a(lD, "getCompositeListSnapshot"), a(uD, "getCommonAncestor"), a(dD, "hasMovedNode"), a(Kb, "sortByDocumentPosition");
  }
});
function xs() {
  return kk.useContext(pD)?.direction ?? "ltr";
}
var pD,
  Sl = N({
    "DirectionContext.mjs"() {
      "use client";

      pD = kk.createContext(void 0), a(xs, "useDirection");
    }
  }),
  fD,
  hD,
  UZ = N({
    "arrow.mjs"() {
      Bi(), fD = a(e => ({
        name: "arrow",
        options: e,
        async fn(t) {
          const {
              x: r,
              y: o,
              placement: n,
              rects: i,
              platform: c,
              elements: s,
              middlewareData: m
            } = t,
            {
              element: l,
              padding: u = 0,
              offsetParent: d = "real"
            } = Ca(e, t) || {};
          if (l == null) return {};
          const p = U0(u),
            h = {
              x: r,
              y: o
            },
            f = qd(n),
            g = Xd(f),
            x = await c.getDimensions(l),
            v = f === "y",
            w = v ? "top" : "left",
            y = v ? "bottom" : "right",
            b = v ? "clientHeight" : "clientWidth",
            C = i.reference[g] + i.reference[f] - h[f] - i.floating[g],
            I = h[f] - i.reference[f],
            E = d === "real" ? await c.getOffsetParent?.(l) : s.floating;
          let S = s.floating[b] || i.floating[g];
          (!S || !(await c.isElement?.(E))) && (S = s.floating[b] || i.floating[g]);
          const T = C / 2 - I / 2,
            k = S / 2 - x[g] / 2 - 1,
            A = Math.min(p[w], k),
            M = Math.min(p[y], k),
            R = A,
            _ = S - x[g] - M,
            B = S / 2 - x[g] / 2 + T,
            G = B0(R, B, _),
            j = !m.arrow && Wn(n) != null && B !== G && i.reference[g] / 2 - (B < R ? A : M) - x[g] / 2 < 0,
            L = j ? B < R ? B - R : B - _ : 0;
          return {
            [f]: h[f] + L,
            data: {
              [f]: G,
              centerOffset: B - G - L,
              ...(j && {
                alignmentOffset: L
              })
            },
            reset: j
          };
        }
      }), "baseArrow"), hD = a((e, t) => {
        const {
          name: r,
          fn: o
        } = fD(e);
        return {
          name: r,
          fn: o,
          options: [e, t]
        };
      }, "arrow");
    }
  }),
  xD,
  jZ = N({
    "hideMiddleware.mjs"() {
      xD = {
        name: "hide",
        async fn(e) {
          const {
              width: t,
              height: r,
              x: o,
              y: n
            } = e.rects.reference,
            i = t === 0 && r === 0 && o === 0 && n === 0,
            c = await e.platform.detectOverflow(e, {
              elementContext: "reference"
            });
          return {
            data: {
              referenceHidden: c.top - r >= 0 || c.right - t >= 0 || c.bottom - r >= 0 || c.left - t >= 0 || i
            }
          };
        }
      };
    }
  }),
  gD,
  HZ = N({
    "adaptiveOriginConstants.mjs"() {
      gD = {
        sideX: "left",
        sideY: "top"
      };
    }
  }),
  vD,
  bD,
  wD,
  yD,
  SD,
  zZ = N({
    "CommonPositionerCssVars.mjs"() {
      vD = "--available-width", bD = "--available-height", wD = "--anchor-width", yD = "--anchor-height", SD = "--transform-origin";
    }
  });
function $b(e, t, r) {
  const o = e === "inline-start" || e === "inline-end";
  return {
    top: "top",
    right: o ? r ? "inline-start" : "inline-end" : "right",
    bottom: "bottom",
    left: o ? r ? "inline-end" : "inline-start" : "left"
  }[t];
}
function Yb(e, t, r) {
  const {
    rects: o,
    placement: n
  } = e;
  return {
    side: $b(t, Io(n), r),
    align: Wn(n) || "center",
    anchor: {
      width: o.reference.width,
      height: o.reference.height
    },
    positioner: {
      width: o.floating.width,
      height: o.floating.height
    }
  };
}
function Xb(e) {
  return CD(e, N_);
}
function CD(e, t) {
  const {
      anchor: r,
      positionMethod: o = "absolute",
      side: n = "bottom",
      sideOffset: i = 0,
      align: c = "center",
      alignOffset: s = 0,
      collisionBoundary: m,
      collisionPadding: l = 5,
      sticky: u = !1,
      arrowPadding: d = 5,
      disableAnchorTracking: p = !1,
      inline: h,
      keepMounted: f = !1,
      floatingRootContext: g,
      mounted: x,
      collisionAvoidance: v,
      shift: w,
      nodeId: y,
      adaptiveOrigin: b,
      lazyFlip: C = !1,
      externalTree: I
    } = e,
    [E, S] = la.useState(null);
  !x && E !== null && S(null);
  const T = v.side || "flip",
    k = v.align || "flip",
    A = v.fallbackAxisSide || "end",
    M = w?.crossAxis ?? !1,
    R = w?.rootBoundary,
    _ = typeof r == "function" ? r : void 0,
    B = Fe(_),
    G = _ ? B : r,
    j = Vr(r),
    L = Vr(x),
    V = xs() === "rtl",
    W = E || {
      top: "top",
      right: "right",
      bottom: "bottom",
      left: "left",
      "inline-end": V ? "left" : "right",
      "inline-start": V ? "right" : "left"
    }[n],
    ee = c === "center" ? W : `${W}-${c}`;
  let Z = l;
  typeof Z == "number" ? Z = {
    top: Z,
    right: Z,
    bottom: Z,
    left: Z
  } : Z && (Z = {
    top: Z.top || 0,
    right: Z.right || 0,
    bottom: Z.bottom || 0,
    left: Z.left || 0
  });
  const z = 1,
    ne = n === "bottom" ? z : 0,
    pe = n === "top" ? z : 0,
    me = n === "right" ? z : 0,
    X = n === "left" ? z : 0,
    Le = {
      boundary: m === "clipping-ancestors" ? "clippingAncestors" : m,
      padding: Z
    },
    we = la.useRef(null),
    Pe = Vr(i),
    Q = Vr(s),
    he = typeof i != "function" ? i : 0,
    Te = typeof s != "function" ? s : 0,
    Ce = [];
  h && Ce.push(h), Ce.push(PM(De => {
    const ze = Yb(De, n, V),
      U = typeof Pe.current == "function" ? Pe.current(ze) : Pe.current,
      se = typeof Q.current == "function" ? Q.current(ze) : Q.current;
    return {
      mainAxis: U,
      crossAxis: se,
      alignmentAxis: se
    };
  }, [he, Te, V, n]));
  const ge = k === "none" && T !== "shift",
    le = !ge && (u || M || T === "shift"),
    re = T === "none" ? null : _M({
      ...Le,
      padding: {
        top: Z.top + z + ne,
        right: Z.right + z + X,
        bottom: Z.bottom + z + pe,
        left: Z.left + z + me
      },
      mainAxis: !M && T === "flip",
      crossAxis: k === "flip" ? "alignment" : !1,
      fallbackAxisSideDirection: A
    }),
    oe = ge ? null : NM({
      ...Le,
      rootBoundary: R,
      mainAxis: k !== "none",
      crossAxis: le,
      limiter: u || M ? void 0 : MM(De => {
        if (!we.current) return {};
        const {
            width: ze,
            height: U
          } = we.current.getBoundingClientRect(),
          se = To(Io(De.placement)),
          ie = se === "y" ? ze : U,
          xe = se === "y" ? Z.left + Z.right : Z.top + Z.bottom;
        return {
          offset: ie / 2 + xe / 2
        };
      })
    }, [Le, u, M, R, Z, k]);
  T === "shift" || k === "shift" || c === "center" ? Ce.push(oe, re) : Ce.push(re, oe), Ce.push(OM({
    ...Le,
    apply({
      elements: {
        floating: De
      },
      availableWidth: ze,
      availableHeight: U,
      rects: se
    }) {
      if (!L.current) return;
      const ie = De.style;
      ie.setProperty(Zb, `${ze}px`), ie.setProperty(Qb, `${U}px`);
      const xe = Gt(De).devicePixelRatio || 1,
        {
          x: Ie,
          y: Me,
          width: Tt,
          height: yt
        } = se.reference,
        Ye = (Math.round((Ie + Tt) * xe) - Math.round(Ie * xe)) / xe,
        Ze = (Math.round((Me + yt) * xe) - Math.round(Me * xe)) / xe;
      ie.setProperty(wD, `${Ye}px`), ie.setProperty(yD, `${Ze}px`);
    }
  }), hD(De => ({
    element: we.current || Dt(De.elements.floating).createElement("div"),
    padding: we.current ? d : 0,
    offsetParent: "floating"
  }), [d]), {
    name: "transformOrigin",
    fn(De) {
      const {
          elements: {
            floating: ze
          },
          middlewareData: U,
          placement: se,
          platform: ie,
          rects: xe,
          y: Ie
        } = De,
        Me = Io(se),
        Tt = Wn(se),
        yt = To(Me) === "y",
        Ye = we.current,
        Ze = typeof i == "function" ? i(Yb(De, n, V)) : i;
      let nt;
      if (!Ye && Tt && Math.abs(yt ? U.shift?.x || 0 : U.shift?.y || 0) <= 1) nt = Tt === "start" === (yt && ie.isRTL?.(ze) === !0) ? "100%" : "0%";else {
        const Mr = yt ? U.arrow?.x || 0 : U.arrow?.y || 0,
          eo = yt ? Ye?.clientWidth || 0 : Ye?.clientHeight || 0;
        nt = `${Mr + eo / 2}px`;
      }
      let Jr = Me === "top" || Me === "left" ? `calc(100% + ${Ze}px)` : `${-Ze}px`;
      return le && yt && Math.abs(U.shift?.y || 0) > Ze && (Jr = `${xe.reference.y + xe.reference.height / 2 - Ie}px`), ze.style.setProperty(SD, yt ? `${nt} ${Jr}` : `${Jr} ${nt}`), {};
    }
  }, xD, b), Oe(() => {
    !x && g && g.update({
      referenceElement: null,
      floatingElement: null,
      domReferenceElement: null,
      positionReference: null
    });
  }, [x, g]);
  const be = la.useMemo(() => ({
      ancestorScroll: !p,
      elementResize: !p && typeof ResizeObserver < "u",
      layoutShift: !p && typeof IntersectionObserver < "u"
    }), [p]),
    {
      refs: Re,
      elements: Se,
      x: ue,
      y: Y,
      middlewareData: ce,
      update: J,
      placement: $,
      context: fe,
      isPositioned: P,
      floatingStyles: O
    } = t({
      rootContext: g,
      open: f ? x : void 0,
      placement: ee,
      middleware: Ce,
      strategy: o,
      whileElementsMounted: f ? void 0 : (...De) => Rv(...De, be),
      nodeId: y,
      externalTree: I
    }),
    {
      sideX: H,
      sideY: te
    } = ce.adaptiveOrigin || gD,
    F = P ? o : "fixed",
    ae = la.useMemo(() => {
      let De;
      return P ? b ? De = {
        position: F,
        [H]: ue,
        [te]: Y
      } : De = {
        ...O,
        position: F
      } : De = {
        position: F,
        top: 0,
        left: 0
      }, De[Zb] = "100vw", De[Qb] = "100vh", P || (De.opacity = 0), De;
    }, [b, F, H, ue, te, Y, O, P]),
    ke = la.useRef(null);
  Oe(() => {
    if (!x) return;
    const De = j.current,
      ze = typeof De == "function" ? De() : De,
      se = (qb(ze) ? ze.current : ze) || null || null;
    se !== ke.current && (Re.setPositionReference(se), ke.current = se);
  }, [x, Re, G, j]), la.useEffect(() => {
    if (!x) return;
    const De = j.current;
    typeof De != "function" && qb(De) && De.current !== ke.current && (Re.setPositionReference(De.current), ke.current = De.current);
  }, [x, Re, G, j]), la.useEffect(() => {
    if (f && x && Se.reference && Se.floating) return Rv(Se.reference, Se.floating, J, be);
  }, [f, x, Se, J, be]);
  const Ge = Io($),
    Ue = $b(n, Ge, V),
    Ne = Wn($) || "center",
    wt = !!ce.hide?.referenceHidden;
  Oe(() => {
    C && x && P && Ge !== W && S(Ge);
  }, [C, x, P, Ge, W]);
  const Je = la.useMemo(() => ({
      position: "absolute",
      top: ce.arrow?.y,
      left: ce.arrow?.x
    }), [ce.arrow]),
    $e = ce.arrow?.centerOffset !== 0;
  return la.useMemo(() => ({
    positionerStyles: ae,
    arrowStyles: Je,
    arrowRef: we,
    arrowUncentered: $e,
    side: Ue,
    align: Ne,
    physicalSide: Ge,
    anchorHidden: wt,
    refs: Re,
    context: fe,
    isPositioned: P,
    update: J
  }), [ae, Je, we, $e, Ue, Ne, Ge, wt, Re, fe, P, J]);
}
function qb(e) {
  return e != null && "current" in e;
}
var Zb,
  Qb,
  ED = N({
    "useAnchorPositioning.mjs"() {
      "use client";

      Bi(), so(), bt(), qc(), $t(), zo(), kZ(), Sl(), UZ(), jZ(), HZ(), zZ(), Zb = vD, Qb = bD, a($b, "getLogicalSide"), a(Yb, "getOffsetData"), a(Xb, "useAnchorPositioning"), a(CD, "useAnchorPositioningWithHook"), a(qb, "isRef");
    }
  });
function _p(e) {
  return e === "starting" ? D5 : Wt;
}
var Jb = N({
  "getDisabledMountTransitionStyles.mjs"() {
    yr(), os(), a(_p, "getDisabledMountTransitionStyles");
  }
});
function ew(e, t, {
  styles: r,
  transitionStatus: o,
  props: n,
  refs: i,
  hidden: c,
  inert: s = !1
}) {
  const m = {
    ...r
  };
  return s && (m.pointerEvents = "none"), et("div", e, {
    state: t,
    ref: i,
    props: [{
      role: "presentation",
      hidden: c,
      style: m
    }, _p(o), n],
    stateAttributesMapping: ga
  });
}
var kD = N({
  "usePositioner.mjs"() {
    "use client";

    Lr(), ot(), Jb(), a(ew, "usePositioner");
  }
});
function tw(e, t, r, o) {
  const [n, i] = f7.useState(!1);
  Oe(() => {
    if (!e || !t || r == null) {
      i(!1);
      return;
    }
    const c = Dt(r).documentElement.clientWidth,
      s = r.offsetWidth;
    i(c > 0 && s > 0 && s >= c - ID);
  }, [e, t, r]), Zv(e && (!t || n), o);
}
var ID,
  TD = N({
    "useAnchoredPopupScrollLock.mjs"() {
      "use client";

      so(), H_(), bt(), ID = 20, a(tw, "useAnchoredPopupScrollLock");
    }
  });
function Op(e = {}) {
  const {
      guess: t,
      label: r,
      metadata: o,
      textRef: n,
      index: i
    } = e,
    {
      register: c,
      unregister: s,
      subscribeMapChange: m,
      nextIndexRef: l
    } = iD(),
    u = Mu.useRef(-1),
    [d, p] = Mu.useState(i == null && t ? () => {
      if (u.current === -1) {
        const x = l.current;
        l.current += 1, u.current = x;
      }
      return u.current;
    } : -1),
    h = i ?? d,
    f = Mu.useRef(null),
    g = Mu.useCallback(x => {
      const v = f.current;
      v && s(v), f.current = x, x && c(x, {
        metadata: o ?? null,
        index: i ?? null,
        label: r,
        textRef: n
      });
    }, [i, c, s, o, r, n]);
  return Oe(() => {
    if (i == null) return m(x => {
      const v = f.current ? x.get(f.current)?.index : null;
      v != null && p(v);
    });
  }, [i, m]), {
    ref: g,
    index: h
  };
}
var rw = N({
    "useCompositeListItem.mjs"() {
      "use client";

      bt(), cD(), a(Op, "useCompositeListItem");
    }
  }),
  ow,
  RD = N({
    "ListboxSeparator.mjs"() {
      "use client";

      ot(), ow = h7.forwardRef(a(function (t, r) {
        const {
          className: o,
          render: n,
          orientation: i = "horizontal",
          style: c,
          ...s
        } = t;
        return et("div", t, {
          state: {
            orientation: i
          },
          ref: r,
          props: [{
            role: "presentation"
          }, s]
        });
      }, "ListboxSeparator"));
    }
  });
function nw(e) {
  return Ik("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-checkmark",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: Ik("path", {
      d: "M19.4 6.32 9.64 18.95 4.1 14.1l1.32-1.5 3.95 3.46L17.82 5.1z"
    })
  });
}
var AD = N({
  "icon-checkmark.js"() {
    a(nw, "IconCheckmark");
  }
});
function Dp(e) {
  return Tk("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-chevron-down-sm",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: Tk("path", {
      d: "M17.91 11 12 16.91 6.09 11 7.5 9.59l4.5 4.5 4.5-4.5z"
    })
  });
}
var PD = N({
  "icon-chevron-down-sm.js"() {
    a(Dp, "IconChevronDownSm");
  }
});
function ND(e, t, r, o, n, i, c, s, m, l = 2) {
  const u = E5(r.current, {
    event: e,
    orientation: o,
    loopFocus: n,
    rtl: i,
    cols: l,
    disabledIndices: c,
    minIndex: s,
    maxIndex: m,
    prevIndex: t > m ? s : t,
    stopEvent: !0
  });
  return Qc(r.current, u) ? void 0 : u;
}
var GZ = N({
  "gridNavigation.mjs"() {
    Jc(), a(ND, "gridNavigation");
  }
});
function nr() {
  const e = On.useContext(aw);
  if (!e) throw new Error(zt(22));
  return e;
}
function Cl() {
  const e = On.useContext(iw);
  if (!e) throw new Error(zt(23));
  return e;
}
function Gi() {
  const e = On.useContext(cw);
  if (!e) throw new Error(zt(24));
  return e;
}
function Lp() {
  return On.useContext(mw);
}
function MD() {
  return On.useContext(sw);
}
var aw,
  iw,
  cw,
  sw,
  mw,
  rr = N({
    "ComboboxRootContext.mjs"() {
      "use client";

      ur(), aw = On.createContext(void 0), iw = On.createContext(void 0), cw = On.createContext(void 0), sw = On.createContext(!1), mw = On.createContext(""), a(nr, "useComboboxRootContext"), a(Cl, "useComboboxFloatingContext"), a(Gi, "useComboboxDerivedItemsContext"), a(Lp, "useComboboxInputValueContext"), a(MD, "useComboboxHasItemsContext");
    }
  }),
  _D,
  KZ = N({
    "store.mjs"() {
      Ia(), Ta(), _D = {
        id: a(e => e.id, "id"),
        labelId: a(e => e.labelId, "labelId"),
        items: a(e => e.items, "items"),
        selectedValue: a(e => e.selectedValue, "selectedValue"),
        hasSelectionChips: a(e => {
          const t = e.selectedValue;
          return Array.isArray(t) && t.length > 0;
        }, "hasSelectionChips"),
        hasSelectedValue: a(e => {
          const {
            selectedValue: t,
            selectionMode: r
          } = e;
          return t == null ? !1 : r === "multiple" && Array.isArray(t) ? t.length > 0 : !0;
        }, "hasSelectedValue"),
        hasNullItemLabel: a((e, t) => t ? Fb(e.items) : !1, "hasNullItemLabel"),
        open: a(e => e.open, "open"),
        mounted: a(e => e.mounted, "mounted"),
        forceMounted: a(e => e.forceMounted, "forceMounted"),
        inline: a(e => e.inline, "inline"),
        activeIndex: a(e => e.activeIndex, "activeIndex"),
        selectedIndex: a(e => e.selectedIndex, "selectedIndex"),
        isActive: a((e, t) => e.activeIndex === t, "isActive"),
        isSelected: a((e, t) => {
          const r = e.isItemEqualToValue,
            o = e.selectedValue;
          return Array.isArray(o) ? o.some(n => Ro(t, n, r)) : Ro(t, o, r);
        }, "isSelected"),
        transitionStatus: a(e => e.transitionStatus, "transitionStatus"),
        popupProps: a(e => e.popupProps, "popupProps"),
        listProps: a(e => e.listProps, "listProps"),
        inputProps: a(e => e.inputProps, "inputProps"),
        triggerProps: a(e => e.triggerProps, "triggerProps"),
        itemProps: a(e => e.itemProps, "itemProps"),
        positionerElement: a(e => e.positionerElement, "positionerElement"),
        listElement: a(e => e.listElement, "listElement"),
        popupId: a(e => e.popupId, "popupId"),
        triggerElement: a(e => e.triggerElement, "triggerElement"),
        inputElement: a(e => e.inputElement, "inputElement"),
        inputGroupElement: a(e => e.inputGroupElement, "inputGroupElement"),
        popupSide: a(e => e.popupSide, "popupSide"),
        openMethod: a(e => e.openMethod, "openMethod"),
        inputInsidePopup: a(e => e.inputInsidePopup, "inputInsidePopup"),
        inputOwnsFormValue: a(e => e.inputOwnsFormValue, "inputOwnsFormValue"),
        selectionMode: a(e => e.selectionMode, "selectionMode"),
        name: a(e => e.name, "name"),
        form: a(e => e.form, "form"),
        disabled: a(e => e.disabled, "disabled"),
        readOnly: a(e => e.readOnly, "readOnly"),
        required: a(e => e.required, "required"),
        grid: a(e => e.grid, "grid"),
        virtualized: a(e => e.virtualized, "virtualized"),
        itemToStringLabel: a(e => e.itemToStringLabel, "itemToStringLabel"),
        isItemEqualToValue: a(e => e.isItemEqualToValue, "isItemEqualToValue"),
        modal: a(e => e.modal, "modal"),
        autoHighlight: a(e => e.autoHighlight, "autoHighlight")
      };
    }
  });
function lw(e) {
  return e == null ? void 0 : `${e}-popup`;
}
function uw(e, t) {
  return (r, o) => r == null ? !1 : e.contains(r, o, t);
}
function OD(e, t, r) {
  return (o, n) => {
    if (o == null) return !1;
    if (!n) return !0;
    const i = t?.selected ?? t,
      c = r != null ? bn(r, i) : "";
    return c && e.contains(c, n) && c.length === n.length ? !0 : e.contains(o, n, t);
  };
}
var Fp = N({
  "index.mjs"() {
    Ta(), a(lw, "getComboboxPopupId"), a(uw, "createCollatorItemFilter"), a(OD, "createSingleSelectionCollatorFilter");
  }
});
function dw(e) {
  return Array.isArray(e) ? e.map(t => dw(t)).join(",") : e == null ? "" : String(e);
}
var WZ = N({
  "stringifyLocale.mjs"() {
    a(dw, "stringifyLocale");
  }
});
function pw(e = {}) {
  const t = {
      usage: "search",
      sensitivity: "base",
      ignorePunctuation: !0,
      ...e
    },
    r = `${dw(e.locale)}|${JSON.stringify(t)}`,
    o = fw.get(r);
  if (o) return o;
  const n = new Intl.Collator(e.locale, t),
    i = {
      contains(c, s, m) {
        if (!s) return !0;
        const l = bn(c, m);
        for (let u = 0; u <= l.length - s.length; u += 1) if (n.compare(l.slice(u, u + s.length), s) === 0) return !0;
        return !1;
      },
      startsWith(c, s, m) {
        if (!s) return !0;
        const l = bn(c, m);
        return n.compare(l.slice(0, s.length), s) === 0;
      },
      endsWith(c, s, m) {
        if (!s) return !0;
        const l = bn(c, m),
          u = s.length;
        return l.length >= u && n.compare(l.slice(l.length - u), s) === 0;
      }
    };
  return fw.set(r, i), i;
}
var fw,
  $Z = N({
    "filter.mjs"() {
      WZ(), Ta(), fw = new Map(), a(pw, "getFilter");
    }
  });
function DD(e = {}) {
  const {
      multiple: t = !1,
      value: r,
      ...o
    } = e,
    n = pw(o),
    i = Rk.useCallback((c, s, m) => t ? uw(n, m)(c, s) : OD(n, m, r)(c, s), [n, r, t]);
  return Rk.useMemo(() => ({
    ...n,
    contains: i
  }), [i, n]);
}
var LD,
  FD = N({
    "useFilter.mjs"() {
      "use client";

      Fp(), $Z(), LD = pw, a(DD, "useComboboxFilter");
    }
  });
function VD(e, t = !1) {
  const {
    overflowY: r
  } = co(e);
  return r !== "auto" && r !== "scroll" ? !1 : t ? e.clientHeight > 0 : e.scrollHeight > e.clientHeight;
}
var YZ = N({
    "scrollable.mjs"() {
      dr(), a(VD, "isScrollableY");
    }
  }),
  hw,
  Vp,
  XZ = N({
    "constants.mjs"() {
      hw = Symbol("none"), Vp = {
        value: hw,
        index: -1
      };
    }
  });
function Bp(e, t, r) {
  const o = e.get(t);
  if (o !== void 0 || r === wl) return o;
  for (const [n, i] of e) if (Ro(n, t, r)) return i;
}
var BD = N({
  "itemCollection.mjs"() {
    Ia(), a(Bp, "findCollectionItem");
  }
});