function J0n(e, t = {}) {
  const {
      enabled: n = !0,
      delay: i = 0,
      handleClose: r = null,
      mouseOnly: s = !1,
      restMs: o = 0,
      move: a = !0,
      triggerElementRef: c = qkl,
      externalTree: l,
      isActiveTrigger: u = !0,
      getHandleCloseContext: h,
      isClosing: p,
      shouldOpen: g,
      guardStaleOpen: f = !1
    } = t,
    v = "rootStore" in e ? e.rootStore : e,
    {
      dataRef: b,
      events: y
    } = v.context,
    w = n4e(l),
    E = pSs(v),
    x = Q0n.useRef(!1),
    A = vN(r),
    M = vN(i),
    D = vN(o),
    L = vN(n),
    O = vN(g),
    F = vN(p),
    H = Dl(() => lSl(b.current.openEvent?.type, E.interactedInside)),
    B = Dl(() => O.current?.() !== !1),
    G = Dl((z, Y, Z) => {
      const X = v.context.triggerElements;
      if (X.hasElement(Y)) return !z || !Gm(z, Y);
      if (!R_(Z)) return !1;
      const K = Z;
      return X.hasMatchingElement(Q => Gm(Q, K)) && (!z || !Gm(z, K));
    }),
    j = Dl(() => {
      if (!E.handler) return;
      $k(v.select("domReferenceElement")).removeEventListener("mousemove", E.handler), E.handler = void 0;
    }),
    q = Dl(() => {
      fRi(E);
    });
  return u && (E.handleCloseOptions = r?.__options), Q0n.useEffect(() => j, [j]), Q0n.useEffect(() => {
    if (!n) return;
    function z(Y) {
      Y.open ? x.current = !1 : (x.current = Y.reason === w2, j(), E.openChangeTimeout.clear(), E.restTimeout.clear(), E.blockMouseMove = !0, E.restTimeoutPending = !1);
    }
    return y.on("openchange", z), () => {
      y.off("openchange", z);
    };
  }, [n, y, E, j]), Q0n.useEffect(() => {
    if (!n) return;
    function z(te, ee = !0) {
      const ne = I_t(M.current, "close", E.pointerType);
      ne ? E.openChangeTimeout.start(ne, () => {
        v.setOpen(!1, ih(w2, te)), w?.events.emit("floating.closed", te);
      }) : ee && (E.openChangeTimeout.clear(), v.setOpen(!1, ih(w2, te)), w?.events.emit("floating.closed", te));
    }
    const Y = c.current ?? (u ? v.select("domReferenceElement") : null);
    if (!R_(Y)) return;
    function Z(te) {
      if (E.openChangeTimeout.clear(), E.blockMouseMove = !1, s && !CZe(E.pointerType)) return;
      const ee = cSl(D.current),
        ne = I_t(M.current, "open", E.pointerType),
        oe = cF(te),
        ce = te.currentTarget ?? null,
        le = v.select("domReferenceElement");
      let ue = ce;
      if (R_(oe) && !v.context.triggerElements.hasElement(oe)) {
        for (const Ne of v.context.triggerElements.elements()) if (Gm(Ne, oe)) {
          ue = Ne;
          break;
        }
      }
      R_(ce) && R_(le) && !v.context.triggerElements.hasElement(ce) && Gm(ce, le) && (ue = le);
      const de = ue == null ? !1 : G(le, ue, oe),
        pe = v.select("open"),
        fe = F.current?.() ?? v.select("transitionStatus") === "ending",
        me = !pe && fe && x.current,
        Ce = !de && R_(ue) && R_(le) && Gm(le, ue) && me,
        ye = ee > 0 && !ne,
        ke = de && (pe || me) || Ce,
        Re = !pe || de;
      if (ke) {
        B() && v.setOpen(!0, ih(w2, te, ue));
        return;
      }
      ye || (ne ? E.openChangeTimeout.start(ne, () => {
        Re && B() && v.setOpen(!0, ih(w2, te, ue));
      }) : Re && B() && v.setOpen(!0, ih(w2, te, ue)));
    }
    function X(te) {
      if (H()) {
        q();
        return;
      }
      j();
      const ee = v.select("domReferenceElement"),
        ne = $k(ee);
      E.restTimeout.clear(), E.restTimeoutPending = !1;
      const oe = b.current.floatingContext ?? h?.();
      if (vAi(te.relatedTarget, v.context.triggerElements)) return;
      if (A.current && oe) {
        v.select("open") || E.openChangeTimeout.clear();
        const le = c.current;
        E.handler = A.current({
          ...oe,
          tree: w,
          x: te.clientX,
          y: te.clientY,
          onClose() {
            q(), j(), L.current && !H() && le === v.select("domReferenceElement") && z(te, !0);
          }
        }), ne.addEventListener("mousemove", E.handler), E.handler(te);
        return;
      }
      (E.pointerType === "touch" ? !Gm(v.select("floatingElement"), te.relatedTarget) : !0) && z(te);
    }
    function K(te) {
      Gm(Y, te.relatedTarget) || (E.openChangeTimeout.clear(), E.restTimeout.clear(), E.restTimeoutPending = !1);
    }
    const Q = f ? VS(Y, "mouseout", K) : void 0;
    return a ? wDe(VS(Y, "mousemove", Z, {
      once: !0
    }), VS(Y, "mouseenter", Z), VS(Y, "mouseleave", X), Q) : wDe(VS(Y, "mouseenter", Z), VS(Y, "mouseleave", X), Q);
  }, [j, q, b, M, v, n, A, E, u, G, H, s, a, D, c, w, L, h, F, B, f]), Q0n.useMemo(() => {
    if (!n) return;
    function z(Y) {
      E.pointerType = Y.pointerType;
    }
    return {
      onPointerDown: z,
      onPointerEnter: z,
      onMouseMove(Y) {
        const {
            nativeEvent: Z
          } = Y,
          X = Y.currentTarget,
          K = v.select("domReferenceElement"),
          Q = v.select("open"),
          te = G(K, X, Y.target);
        if (s && !CZe(E.pointerType)) return;
        if (Q && te && E.handleCloseOptions?.blockPointerEvents) {
          const oe = v.select("floatingElement");
          if (oe) {
            const ce = E.handleCloseOptions?.getScope?.() ?? X.ownerDocument.body;
            Hkl(E, {
              scopeElement: ce,
              referenceElement: X,
              floatingElement: oe
            });
          }
        }
        const ee = cSl(D.current);
        if (Q && !te || ee === 0 || !te && E.restTimeoutPending && Y.movementX ** 2 + Y.movementY ** 2 < 2) return;
        E.restTimeout.clear();
        function ne() {
          if (E.restTimeoutPending = !1, H()) return;
          const oe = v.select("open");
          !E.blockMouseMove && (!oe || te) && B() && v.setOpen(!0, ih(w2, Z, X));
        }
        E.pointerType === "touch" ? Pcf.flushSync(() => {
          ne();
        }) : te && Q ? ne() : (E.restTimeoutPending = !0, E.restTimeout.start(ee, ne));
      }
    };
  }, [n, E, H, G, s, v, D, B]);
}
var qkl,
  e1n = W({
    "useHoverReferenceInteraction.js"() {
      I(), ede(), n4t(), O6(), ay(), SDe(), Uw(), Zy(), Oee(), kZe(), eX(), gSs(), NAi(), fN(), i_(), qkl = {
        current: null
      };
    }
  });
import * as Fee from "./react-runtime/react/esm-index-production.js";
function zkl(e) {
  return _De && e.movementX === 0 && e.movementY === 0;
}
function bRi(e, t, n) {
  switch (e) {
    case "vertical":
      return t;
    case "horizontal":
      return n;
    default:
      return t || n;
  }
}
function yRi(e, t) {
  return bRi(t, e === pAi || e === S0n, e === bZe || e === yZe);
}
function fSs(e, t, n) {
  return bRi(t, e === S0n, n ? e === bZe : e === yZe) || e === "Enter" || e === " " || e === "";
}
function Lcf(e, t, n) {
  return bRi(t, n ? e === bZe : e === yZe, e === S0n);
}
function Ncf(e, t, n, i) {
  const r = n ? e === yZe : e === bZe,
    s = e === pAi;
  return t === "both" || t === "horizontal" && i ? e === Kkl : bRi(t, r, s);
}
function vSs(e, t) {
  const {
      listRef: n,
      activeIndex: i,
      onNavigate: r = () => {},
      enabled: s = !0,
      selectedIndex: o = null,
      allowEscape: a = !1,
      loopFocus: c = !1,
      nested: l = !1,
      rtl: u = !1,
      virtual: h = !1,
      focusItemOnOpen: p = "auto",
      focusItemOnHover: g = !0,
      openOnArrowKeyDown: f = !0,
      disabledIndices: v = void 0,
      orientation: b = "vertical",
      parentOrientation: y,
      id: w,
      resetOnPointerLeave: E = !0,
      externalTree: x,
      grid: A
    } = t,
    M = A != null;
  process.env.NODE_ENV !== "production" && (a && (c || console.warn("`useListNavigation` looping must be enabled to allow escaping."), h || console.warn("`useListNavigation` must be virtual to allow escaping.")), b === "vertical" && M && console.warn("In grid list navigation mode, the `orientation` should", 'be either "horizontal" or "both".'));
  const D = "rootStore" in e ? e.rootStore : e,
    L = D.useState("open"),
    O = D.useState("floatingElement"),
    F = D.useState("domReferenceElement"),
    H = D.context.dataRef,
    B = bAi(O),
    G = hys(F),
    j = vN(B),
    q = t4e(),
    z = n4e(x),
    Y = Fee.useRef(p),
    Z = Fee.useRef(o ?? -1),
    X = Fee.useRef(null),
    K = Fee.useRef(!0),
    Q = Dl(Be => {
      r(Z.current === -1 ? null : Z.current, Be);
    }),
    te = Fee.useRef(!!O),
    ee = Fee.useRef(L),
    ne = Fee.useRef(!1),
    oe = Fee.useRef(!1),
    ce = Fee.useRef(null),
    le = vN(v),
    ue = vN(L),
    de = vN(o),
    pe = vN(E),
    fe = i4t(),
    me = i4t(),
    Ce = Dl(() => {
      function Be(lt) {
        h ? z?.events.emit("virtualfocus", lt) : ce.current = UAi(lt, {
          sync: ne.current,
          preventScroll: !0
        });
      }
      const dt = n.current[Z.current],
        et = oe.current;
      dt && Be(dt), (ne.current ? lt => lt() : lt => fe.request(lt))(() => {
        const lt = n.current[Z.current] || dt;
        if (!lt) return;
        dt || Be(lt), qe && (et || !K.current) && lt.scrollIntoView?.({
          block: "nearest",
          inline: "nearest"
        });
      });
    });
  Bl(() => {
    H.current.orientation = b;
  }, [H, b]), Bl(() => {
    s && (L && O ? (Z.current = o ?? -1, Y.current && o != null && (oe.current = !0, Q())) : te.current && (Z.current = -1, Q()));
  }, [s, L, O, o, Q]), Bl(() => {
    if (s) {
      if (!L) {
        ne.current = !1;
        return;
      }
      if (O) if (i == null) {
        if (ne.current = !1, de.current != null) return;
        if (te.current && (Z.current = -1, Ce()), (!ee.current || !te.current) && Y.current && (X.current != null || Y.current === !0 && X.current == null)) {
          let Be = 0;
          const dt = () => {
            n.current[0] == null ? (Be < 2 && (Be ? Qe => me.request(Qe) : queueMicrotask)(dt), Be += 1) : (Z.current = X.current == null || fSs(X.current, b, u) || l ? xAi(n) : Sys(n), X.current = null, Q());
          };
          dt();
        }
      } else EZe(n.current, i) || (Z.current = i, Ce(), oe.current = !1);
    }
  }, [s, L, O, i, de, l, n, b, u, Q, Ce, me]), Bl(() => {
    if (!s || O || !z || h || !te.current) return;
    const Be = z.nodesRef.current,
      dt = Be.find(lt => lt.id === q)?.context?.elements.floating,
      et = eq($k(F ?? dt ?? null)),
      Qe = Be.some(lt => lt.context && Gm(lt.context.elements.floating, et));
    dt && !Qe && K.current && dt.focus({
      preventScroll: !0
    });
  }, [s, O, F, z, q, h]), Bl(() => {
    ee.current = L, te.current = !!O;
  }), Bl(() => {
    L || (X.current = null, Y.current = p);
  }, [L, p]);
  const ye = i != null,
    ke = Dl(Be => {
      if (!ue.current) return;
      const dt = n.current.indexOf(Be.currentTarget);
      dt !== -1 && (Z.current !== dt || i !== dt) && (Z.current = dt, Q(Be));
    }),
    Re = Dl(() => y ?? z?.nodesRef.current.find(Be => Be.id === q)?.context?.dataRef?.current.orientation),
    Ne = Dl(() => xAi(n, le.current)),
    Ke = Dl(Be => {
      if (K.current = !1, ne.current = !0, Be.which === 229 || !ue.current && Be.currentTarget === j.current) return;
      if (l && Ncf(Be.key, b, u, M)) {
        yRi(Be.key, Re()) || t8(Be), D.setOpen(!1, ih(o4t, Be.nativeEvent)), Uk(F) && (h ? z?.events.emit("virtualfocus", F) : F.focus());
        return;
      }
      const dt = Z.current,
        et = xAi(n, v),
        Qe = Sys(n, v);
      if (G || (Be.key === "Home" && (t8(Be), Z.current = et, Q(Be)), Be.key === "End" && (t8(Be), Z.current = Qe, Q(Be))), A != null) {
        const lt = A(Be, Z.current, n, b, c, u, v, et, Qe);
        if (lt != null && (Z.current = lt, Q(Be)), b === "both") return;
      }
      if (yRi(Be.key, b)) {
        if (t8(Be), L && !h && eq(Be.currentTarget.ownerDocument) === Be.currentTarget) {
          Z.current = fSs(Be.key, b, u) ? et : Qe, Q(Be);
          return;
        }
        fSs(Be.key, b, u) ? c ? dt >= Qe ? a && dt !== n.current.length ? Z.current = -1 : (ne.current = !1, Z.current = et) : Z.current = dG(n.current, {
          startingIndex: dt,
          disabledIndices: v
        }) : Z.current = Math.min(Qe, dG(n.current, {
          startingIndex: dt,
          disabledIndices: v
        })) : c ? dt <= et ? a && dt !== -1 ? Z.current = n.current.length : (ne.current = !1, Z.current = Qe) : Z.current = dG(n.current, {
          startingIndex: dt,
          decrement: !0,
          disabledIndices: v
        }) : Z.current = Math.max(et, dG(n.current, {
          startingIndex: dt,
          decrement: !0,
          disabledIndices: v
        })), EZe(n.current, Z.current) && (Z.current = -1), Q(Be);
      }
    }),
    qe = Fee.useMemo(() => ({
      onFocus(dt) {
        ne.current = !0, ke(dt);
      },
      onClick: ({
        currentTarget: dt
      }) => dt.focus({
        preventScroll: !0
      }),
      onMouseMove(dt) {
        zkl(dt) || (ne.current = !0, oe.current = !1, g && ke(dt));
      },
      onPointerLeave(dt) {
        if (!ue.current || !K.current || dt.pointerType === "touch") return;
        ne.current = !0;
        const et = dt.relatedTarget;
        if (!(!g || n.current.includes(et)) && pe.current && (ce.current?.(), ce.current = null, Z.current = -1, Q(dt), !h)) {
          const Qe = j.current,
            lt = eq($k(Qe));
          Qe && Gm(Qe, lt) && Qe.focus({
            preventScroll: !0
          });
        }
      }
    }), [ke, ue, j, g, n, Q, pe, h]),
    je = Fee.useMemo(() => h && L && ye && {
      "aria-activedescendant": `${w}-${i}`
    }, [h, L, ye, w, i]),
    it = Fee.useMemo(() => ({
      ...(G ? {} : je),
      onKeyDown(Be) {
        if (Be.key === "Tab" && Be.shiftKey && L && !h) {
          const dt = cF(Be.nativeEvent);
          if (dt && !Gm(j.current, dt)) return;
          t8(Be), D.setOpen(!1, ih(EDe, Be.nativeEvent)), Uk(F) && F.focus();
          return;
        }
        Ke(Be);
      },
      onPointerMove(Be) {
        zkl(Be) || (K.current = !0);
      }
    }), [je, Ke, j, G, D, L, h, F]),
    Ge = Fee.useMemo(() => {
      function Be(Qe) {
        D.setOpen(!0, ih(o4t, Qe.nativeEvent, Qe.currentTarget));
      }
      function dt(Qe) {
        p === "auto" && SAi(Qe.nativeEvent) && (Y.current = !h);
      }
      function et(Qe) {
        Y.current = p, p === "auto" && pys(Qe.nativeEvent) && (Y.current = !0);
      }
      return {
        onKeyDown(Qe) {
          const lt = D.select("open");
          K.current = !1;
          const xe = Qe.key.startsWith("Arrow"),
            rt = Lcf(Qe.key, Re(), u),
            Ue = yRi(Qe.key, b),
            mt = (l ? rt : Ue) || Qe.key === "Enter" || Qe.key.trim() === "";
          if (h && lt) return Ke(Qe);
          if (!(!lt && !f && xe)) {
            if (mt) {
              const at = yRi(Qe.key, Re());
              X.current = l && at ? null : Qe.key;
            }
            if (l) {
              rt && (t8(Qe), lt ? (Z.current = Ne(), Q(Qe)) : Be(Qe));
              return;
            }
            Ue && (de.current != null && (Z.current = de.current), t8(Qe), !lt && f ? Be(Qe) : Ke(Qe), lt && Q(Qe));
          }
        },
        onFocus(Qe) {
          D.select("open") && !h && (Z.current = -1, Q(Qe));
        },
        onPointerDown: et,
        onPointerEnter: et,
        onMouseDown: dt,
        onClick: dt
      };
    }, [Ke, p, Ne, l, Q, D, f, b, Re, u, de, h]),
    Xe = Fee.useMemo(() => ({
      ...je,
      ...Ge
    }), [je, Ge]);
  return Fee.useMemo(() => s ? {
    reference: Xe,
    floating: it,
    item: qe,
    trigger: Ge
  } : {}, [s, Xe, it, Ge, qe]);
}
var Kkl,
  _Ss = W({
    "useListNavigation.js"() {
      I(), J6e(), of(), O6(), ay(), SDe(), Uw(), Zy(), Oee(), Q6t(), mAi(), kZe(), vSl(), eX(), _Ze(), fN(), i_(), Kkl = "Escape";
    }
  });
import * as t1n from "./react-runtime/react/esm-index-production.js";
function bSs(e, t) {
  const {
      listRef: n,
      elementsRef: i,
      activeIndex: r,
      onMatch: s,
      disabledIndices: o,
      onTyping: a,
      enabled: c = !0,
      resetMs: l = 750,
      selectedIndex: u = null
    } = t,
    h = "rootStore" in e ? e.rootStore : e,
    p = h.useState("open"),
    g = tL(),
    f = t1n.useRef(""),
    v = t1n.useRef(u ?? r ?? -1),
    b = t1n.useRef(null),
    y = Dl(x => {
      function A(j) {
        return i?.current[j];
      }
      function M(j) {
        const q = A(j);
        return q && !AAi(q) || q?.matches(":disabled") ? !1 : o == null || !IZe(ZU, j, o);
      }
      function D(j, q, z = 0) {
        if (j.length === 0) return -1;
        const Y = (z % j.length + j.length) % j.length,
          Z = q.toLowerCase();
        for (let X = 0; X < j.length; X += 1) {
          const K = (Y + X) % j.length;
          if (!(!j[K]?.toLowerCase().startsWith(Z) || !M(K))) return K;
        }
        return -1;
      }
      const L = n.current;
      if (f.current.length > 0 && x.key === " " && (t8(x), a?.(!0)), f.current.length > 0 && f.current[0] !== " " && D(L, f.current) === -1 && x.key !== " " && a?.(!1), L == null || x.key.length !== 1 || x.ctrlKey || x.metaKey || x.altKey) return;
      p && x.key !== " " && (t8(x), a?.(!0));
      const O = f.current === "";
      O && (v.current = u ?? r ?? -1), L.every((j, q) => j && M(q) ? j[0]?.toLowerCase() !== j[1]?.toLowerCase() : !0) && f.current === x.key && (f.current = "", v.current = b.current), f.current += x.key, g.start(l, () => {
        f.current = "", v.current = b.current, a?.(!1);
      });
      const B = ((O ? u ?? r ?? -1 : v.current) ?? 0) + 1,
        G = D(L, f.current, B);
      G !== -1 ? (s?.(G), b.current = G) : x.key !== " " && (f.current = "", a?.(!1));
    }),
    w = Dl(x => {
      const A = x.relatedTarget,
        M = h.select("domReferenceElement"),
        D = h.select("floatingElement");
      Gm(M, A) || Gm(D, A) || (g.clear(), f.current = "", v.current = b.current, a?.(!1));
    });
  Bl(() => {
    !p && u !== null || (g.clear(), b.current = null, f.current !== "" && (f.current = ""));
  }, [p, u, g]);
  const E = t1n.useMemo(() => ({
    onKeyDown: y,
    onBlur: w
  }), [y, w]);
  return t1n.useMemo(() => c ? {
    reference: E,
    floating: E
  } : {}, [c, E]);
}
var ySs = W({
  "useTypeahead.js"() {
    I(), of(), ay(), lF(), e0(), Q6t(), eX(), fN();
  }
});
function SRi(e, t, n, i, r, s) {
  return i >= t != s >= t && e <= (r - n) * (t - i) / (s - i) + n;
}
function kRi(e, t, n, i, r, s, o, a, c, l) {
  let u = !1;
  return SRi(e, t, n, i, r, s) && (u = !u), SRi(e, t, r, s, o, a) && (u = !u), SRi(e, t, o, a, c, l) && (u = !u), SRi(e, t, c, l, n, i) && (u = !u), u;
}
function Ocf(e, t, n) {
  return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
}
function wRi(e, t, n, i, r, s) {
  const o = Math.min(n, r),
    a = Math.max(n, r),
    c = Math.min(i, s),
    l = Math.max(i, s);
  return e >= o && e <= a && t >= c && t <= l;
}
function n1n(e = {}) {
  const {
      blockPointerEvents: t = !1
    } = e,
    n = new i_e(),
    i = ({
      x: r,
      y: s,
      placement: o,
      elements: a,
      onClose: c,
      nodeId: l,
      tree: u
    }) => {
      const h = o?.split("-")[0];
      let p = !1,
        g = null,
        f = null,
        v = typeof performance < "u" ? performance.now() : 0;
      function b(w, E) {
        const x = performance.now(),
          A = x - v;
        if (g === null || f === null || A === 0) return g = w, f = E, v = x, !1;
        const M = w - g,
          D = E - f,
          L = M * M + D * D,
          O = A * A * Ykl;
        return g = w, f = E, v = x, L < O;
      }
      function y() {
        n.clear(), c();
      }
      return function (E) {
        n.clear();
        const x = a.domReference,
          A = a.floating;
        if (!x || !A || h == null || r == null || s == null) return;
        const {
            clientX: M,
            clientY: D
          } = E,
          L = cF(E),
          O = E.type === "mouseleave",
          F = Gm(A, L),
          H = Gm(x, L);
        if (F && (p = !0, !O)) return;
        if (H && (p = !1, !O)) {
          p = !0;
          return;
        }
        if (O && R_(E.relatedTarget) && Gm(A, E.relatedTarget)) return;
        function B() {
          return !!(u && wZe(u.nodesRef.current, l).length > 0);
        }
        function G() {
          B() || y();
        }
        if (B()) return;
        const j = x.getBoundingClientRect(),
          q = A.getBoundingClientRect(),
          z = r > q.right - q.width / 2,
          Y = s > q.bottom - q.height / 2,
          Z = q.width > j.width,
          X = q.height > j.height,
          K = (Z ? j : q).left,
          Q = (Z ? j : q).right,
          te = (X ? j : q).top,
          ee = (X ? j : q).bottom;
        if (h === "top" && s >= j.bottom - 1 || h === "bottom" && s <= j.top + 1 || h === "left" && r >= j.right - 1 || h === "right" && r <= j.left + 1) {
          G();
          return;
        }
        let ne = !1;
        switch (h) {
          case "top":
            ne = wRi(M, D, K, j.top + 1, Q, q.bottom - 1);
            break;
          case "bottom":
            ne = wRi(M, D, K, q.top + 1, Q, j.bottom - 1);
            break;
          case "left":
            ne = wRi(M, D, q.right - 1, ee, j.left + 1, te);
            break;
          case "right":
            ne = wRi(M, D, j.right - 1, ee, q.left + 1, te);
            break;
          default:
        }
        if (ne) return;
        if (p && !Ocf(M, D, j)) {
          G();
          return;
        }
        if (!O && b(M, D)) {
          G();
          return;
        }
        let oe = !1;
        switch (h) {
          case "top":
            {
              const ce = Z ? AM / 2 : AM * 4,
                le = Z || z ? r + ce : r - ce,
                ue = Z ? r - ce : z ? r + ce : r - ce,
                de = s + AM + 1,
                pe = z || Z ? q.bottom - AM : q.top,
                fe = z ? Z ? q.bottom - AM : q.top : q.bottom - AM;
              oe = kRi(M, D, le, de, ue, de, q.left, pe, q.right, fe);
              break;
            }
          case "bottom":
            {
              const ce = Z ? AM / 2 : AM * 4,
                le = Z || z ? r + ce : r - ce,
                ue = Z ? r - ce : z ? r + ce : r - ce,
                de = s - AM,
                pe = z || Z ? q.top + AM : q.bottom,
                fe = z ? Z ? q.top + AM : q.bottom : q.top + AM;
              oe = kRi(M, D, le, de, ue, de, q.left, pe, q.right, fe);
              break;
            }
          case "left":
            {
              const ce = X ? AM / 2 : AM * 4,
                le = X || Y ? s + ce : s - ce,
                ue = X ? s - ce : Y ? s + ce : s - ce,
                de = r + AM + 1,
                pe = Y || X ? q.right - AM : q.left,
                fe = Y ? X ? q.right - AM : q.left : q.right - AM;
              oe = kRi(M, D, pe, q.top, fe, q.bottom, de, le, de, ue);
              break;
            }
          case "right":
            {
              const ce = X ? AM / 2 : AM * 4,
                le = X || Y ? s + ce : s - ce,
                ue = X ? s - ce : Y ? s + ce : s - ce,
                de = r - AM,
                pe = Y || X ? q.left + AM : q.right,
                fe = Y ? X ? q.left + AM : q.right : q.left + AM;
              oe = kRi(M, D, de, le, de, ue, pe, q.top, fe, q.bottom);
              break;
            }
          default:
        }
        oe ? p || n.start(40, G) : G();
      };
    };
  return i.__options = {
    ...e,
    blockPointerEvents: t
  }, i;
}
var SSs,
  Ykl,
  AM,
  i1n = W({
    "safePolygon.js"() {
      I(), Uw(), lF(), yAi(), fN(), SSs = .1, Ykl = SSs * SSs, AM = .5;
    }
  });
import * as m4t from "./react-runtime/react/esm-index-production.js";
function s4e() {
  const e = m4t.useContext(TRi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectRootContext is missing. Select parts must be placed within <Select.Root>." : G_(60));
  return e;
}
function CRi() {
  const e = m4t.useContext(ERi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectRootPropsContext is missing. Select parts must be placed within <Select.Root>." : G_(101));
  return e;
}
function Xkl() {
  const e = m4t.useContext(IRi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectFloatingContext is missing. Select parts must be placed within <Select.Root>." : G_(61));
  return e;
}
var TRi,
  ERi,
  IRi,
  RDe = W({
    "SelectRootContext.js"() {
      I(), Ey(), TRi = m4t.createContext(void 0), process.env.NODE_ENV !== "production" && (TRi.displayName = "SelectRootContext"), ERi = m4t.createContext(void 0), process.env.NODE_ENV !== "production" && (ERi.displayName = "SelectRootPropsContext"), IRi = m4t.createContext(void 0), process.env.NODE_ENV !== "production" && (IRi.displayName = "SelectFloatingContext");
    }
  }),
  Zkl,
  Qkl,
  Fcf = W({
    "FieldControlDataAttributes.js"() {
      I(), Zkl = "data-valid", Qkl = "data-invalid";
    }
  }),
  r1n,
  kSs,
  Jkl,
  Nse,
  rX = W({
    "constants.js"() {
      I(), Fcf(), r1n = {
        badInput: !1,
        customError: !1,
        patternMismatch: !1,
        rangeOverflow: !1,
        rangeUnderflow: !1,
        stepMismatch: !1,
        tooLong: !1,
        tooShort: !1,
        typeMismatch: !1,
        valid: null,
        valueMissing: !1
      }, kSs = {
        valid: null,
        touched: !1,
        dirty: !1,
        filled: !1,
        focused: !1
      }, Jkl = {
        disabled: !1,
        ...kSs
      }, Nse = {
        valid(e) {
          return e === null ? null : e ? {
            [Zkl]: ""
          } : {
            [Qkl]: ""
          };
        }
      };
    }
  });
import * as ewl from "./react-runtime/react/esm-index-production.js";
function nq(e = !0) {
  const t = ewl.useContext(s1n);
  if (t.setValidityData === Bw && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: FieldRootContext is missing. Field parts must be placed within <Field.Root>." : G_(28));
  return t;
}
var wSs,
  s1n,
  mG = W({
    "FieldRootContext.js"() {
      I(), Ey(), e0(), rX(), wSs = {
        invalid: void 0,
        name: void 0,
        validityData: {
          state: r1n,
          errors: [],
          error: "",
          value: "",
          initialValue: null
        },
        setValidityData: Bw,
        disabled: void 0,
        setTouched: Bw,
        setDirty: Bw,
        setFilled: Bw,
        setFocused: Bw,
        validationMode: "onSubmit",
        shouldValidateOnChange: () => !1,
        state: Jkl,
        registerFieldControl: Bw,
        validation: {
          getValidationProps: (e, t = BE) => t,
          inputRef: {
            current: null
          },
          registeredInputs: new Map(),
          registerInput: Bw,
          getInputControl: () => null,
          commit: async () => {},
          change: Bw
        }
      }, s1n = ewl.createContext(wSs), process.env.NODE_ENV !== "production" && (s1n.displayName = "FieldRootContext");
    }
  });
function U_t(e, t, n, i, r = !0, s) {
  const {
      registerFieldControl: o
    } = nq(),
    a = oF(() => Symbol());
  Bl(() => {
    const c = a.current;
    if (!r) {
      o(c, void 0);
      return;
    }
    o(c, {
      controlRef: e,
      getValue: i,
      id: t,
      name: s,
      value: n
    });
  }, [e, r, i, t, s, o, a, n]), Bl(() => {
    const c = a.current;
    return () => {
      o(c, void 0);
    };
  }, [o, a]);
}
var $_t = W({
  "useRegisterFieldControl.js"() {
    I(), of(), R$(), mG();
  }
});
function twl(e, t, n = Object.is) {
  const {
    length: i
  } = e;
  if (i !== t.length) return !1;
  for (let r = 0; r < i; r += 1) if (!n(e[r], t[r])) return !1;
  return !0;
}
var nwl = W({
  "areArraysEqual.js"() {
    I();
  }
});
function l_e(e, t, n) {
  return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function iwl(e, t, n) {
  return Array.isArray(e) && Array.isArray(t) ? !twl(e, t, (i, r) => l_e(i, r, n)) : e !== t;
}
function xRi(e, t, n) {
  return e ? e.some(i => i === void 0 ? !1 : l_e(t, i, n)) : !1;
}
function g4t(e, t, n) {
  return e ? e.findIndex(i => i === void 0 ? !1 : l_e(i, t, n)) : -1;
}
function Bcf(e, t) {
  if (t !== a1n) return i => xRi(e, i, t);
  const n = new Set(e);
  return n.delete(void 0), i => n.has(i) && (i !== 0 || e.some(r => Object.is(i, r)));
}
function o1n(e, t, n, i) {
  const r = i && Array.isArray(t) ? e.findIndex(Bcf(t, n)) : g4t(e, t, n);
  return r === -1 ? null : r;
}
function rwl(e, t, n, i, r, s) {
  return xRi(i, t, r) ? s != null && e > s && xRi(i, n[s], r) ? s : e : e === s ? o1n(n, i, r, !0) : s;
}
function swl(e, t, n) {
  return e.filter(i => !l_e(t, i, n));
}
var a1n,
  PZe = W({
    "itemEquality.js"() {
      I(), nwl(), a1n = (e, t) => Object.is(e, t);
    }
  });
function CSs(e) {
  if (e == null) return "";
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
var Ucf = W({
  "serializeValue.js"() {
    I();
  }
});
import * as $cf from "./react-runtime/react/esm-index-production.js";
import { jsx as Hcf } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Wcf(e) {
  return typeof e == "object" && e != null && Array.isArray(e.items);
}
function TSs(e) {
  return Wcf(e?.[0]);
}
function ARi(e) {
  return TSs(e) ? e.flatMap(t => t.items) : e;
}
function owl(e) {
  if (!Array.isArray(e)) return e != null && "null" in e;
  const t = e;
  if (TSs(t)) {
    for (const n of t) for (const i of n.items) if (i && i.value == null && i.label != null) return !0;
    return !1;
  }
  for (const n of t) if (n && n.value == null && n.label != null) return !0;
  return !1;
}
function LZe(e, t) {
  if (t && e != null) return t(e) ?? "";
  if (e && typeof e == "object") {
    if ("label" in e && e.label != null) return String(e.label);
    if ("value" in e) return String(e.value);
  }
  return CSs(e);
}
function N0e(e, t) {
  return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? CSs(e.value) : CSs(e);
}
function awl(e, t, n) {
  function i() {
    return LZe(e, n);
  }
  if (n && e != null) return n(e);
  if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
  if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? i();
  if (Array.isArray(t)) {
    const s = ARi(t);
    if (e == null || typeof e != "object") {
      const o = s.find(a => a.value === e);
      return o && o.label != null ? o.label : i();
    }
    if ("value" in e) {
      const o = s.find(a => a && a.value === e.value);
      if (o && o.label != null) return o.label;
    }
  }
  return i();
}
function Gcf(e, t, n) {
  return e.reduce((i, r, s) => (s > 0 && i.push(", "), i.push(Hcf($cf.Fragment, {
    children: awl(r, t, n)
  }, s)), i), []);
}
var f4t = W({
    "resolveValueLabel.js"() {
      I(), Ucf();
    }
  }),
  cwl,
  jcf = W({
    "store.js"() {
      I(), PZe(), f4t(), cwl = {
        id: e => e.id,
        labelId: e => e.labelId,
        modal: e => e.modal,
        items: e => e.items,
        itemToStringLabel: e => e.itemToStringLabel,
        isItemEqualToValue: e => e.isItemEqualToValue,
        value: e => e.value,
        hasSelectedValue: e => {
          const {
            value: t,
            multiple: n,
            itemToStringValue: i
          } = e;
          return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : N0e(t, i) !== "";
        },
        hasNullItemLabel: (e, t) => t ? owl(e.items) : !1,
        open: e => e.open,
        mounted: e => e.mounted,
        forceMount: e => e.forceMount,
        transitionStatus: e => e.transitionStatus,
        openMethod: e => e.openMethod,
        activeIndex: e => e.activeIndex,
        selectedIndex: e => e.selectedIndex,
        isActive: (e, t) => e.activeIndex === t,
        isSelected: (e, t) => {
          const n = e.isItemEqualToValue,
            i = e.value;
          return e.multiple ? Array.isArray(i) && i.some(r => l_e(t, r, n)) : l_e(t, i, n);
        },
        isSelectedByFocus: (e, t) => e.selectedIndex === t,
        popupProps: e => e.popupProps,
        triggerProps: e => e.triggerProps,
        triggerElement: e => e.triggerElement,
        positionerElement: e => e.positionerElement,
        listElement: e => e.listElement,
        popupSide: e => e.popupSide,
        scrollUpArrowVisible: e => e.scrollUpArrowVisible,
        scrollDownArrowVisible: e => e.scrollDownArrowVisible,
        hasScrollArrows: e => e.hasScrollArrows
      };
    }
  });
import * as lwl from "./react-runtime/react/esm-index-production.js";
function u_e() {
  return lwl.useContext(ESs);
}
var ESs,
  d_e = W({
    "FormContext.js"() {
      I(), e0(), ESs = lwl.createContext({
        elementRef: {
          current: null
        },
        formRef: {
          current: {
            fields: new Map()
          }
        },
        errors: {},
        clearErrors: Bw,
        validationMode: "onSubmit",
        submitCountRef: {
          current: 0
        }
      }), process.env.NODE_ENV !== "production" && (ESs.displayName = "FormContext");
    }
  });
import * as Vcf from "./react-runtime/react/esm-index-production.js";
function nde(e, t) {
  const n = Vcf.useRef(e),
    i = Dl(t);
  Bl(() => {
    n.current !== e && i(n.current), n.current = e;
  }, [e, i]);
}
var NZe = W({
  "useValueChanged.js"() {
    I(), of(), ay();
  }
});
import * as ISs from "./react-runtime/react/esm-index-production.js";
function qcf(e) {
  const t = ISs.useRef(""),
    n = ISs.useCallback(r => {
      r.defaultPrevented || (t.current = r.pointerType, e(r, r.pointerType));
    }, [e]);
  return {
    onClick: ISs.useCallback(r => {
      if (r.detail === 0) {
        e(r, "keyboard");
        return;
      }
      "pointerType" in r ? e(r, r.pointerType) : e(r, t.current), t.current = "";
    }, [e]),
    onPointerDown: n
  };
}
var zcf = W({
  "useEnhancedClickHandler.js"() {
    I();
  }
});
import * as xSs from "./react-runtime/react/esm-index-production.js";
function ASs(e, t) {
  const n = Dl((s, o) => {
      (typeof e == "function" ? e() : e) || t(o || (S_t ? "touch" : ""));
    }),
    {
      onClick: i,
      onPointerDown: r
    } = qcf(n);
  return xSs.useMemo(() => ({
    onClick: i,
    onPointerDown: r
  }), [i, r]);
}
function RSs(e) {
  const [t, n] = xSs.useState(null),
    i = ASs(e, n);
  return nde(e, r => {
    r && !e && n(null);
  }), xSs.useMemo(() => ({
    openMethod: t,
    triggerProps: i
  }), [t, i]);
}
var c1n = W({
  "useOpenInteractionType.js"() {
    I(), ay(), zcf(), NZe(), X6e();
  }
});
function o4e(e, t = Number.MIN_SAFE_INTEGER, n = Number.MAX_SAFE_INTEGER) {
  return Math.max(t, Math.min(e, n));
}
var RRi = W({
  "clamp.js"() {
    I();
  }
});
function uwl(e, t) {
  return Math.max(0, e - t);
}
function Kcf(e, t) {
  if (t <= 0) return 0;
  const n = o4e(e, 0, t),
    i = n,
    r = t - n,
    s = i <= MDe,
    o = r <= MDe;
  return s && o ? i <= r ? 0 : t : s ? 0 : o ? t : n;
}
var MDe,
  dwl = W({
    "scrollEdges.js"() {
      I(), RRi(), MDe = 1;
    }
  });
import * as n8 from "./react-runtime/react/esm-index-production.js";
import { jsx as MRi, jsxs as Ycf } from "./react-runtime/react/esm-jsx-runtime-production.js";