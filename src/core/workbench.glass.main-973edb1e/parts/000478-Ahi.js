function Ahi(t, e = {}) {
  const {
      enabled: n = !0,
      delay: i = 0,
      handleClose: r = null,
      mouseOnly: s = !1,
      restMs: o = 0,
      move: a = !0,
      triggerElementRef: l = DTh,
      externalTree: c,
      isActiveTrigger: u = !0,
      getHandleCloseContext: d,
      isClosing: h,
      shouldOpen: p,
      guardStaleOpen: f = !1
    } = e,
    g = "rootStore" in t ? t.rootStore : t,
    {
      dataRef: _,
      events: b
    } = g.context,
    y = Dit(c),
    S = Tla(g),
    k = xhi.useRef(!1),
    w = j6(r),
    T = j6(i),
    I = j6(o),
    A = j6(n),
    P = j6(p),
    M = j6(h),
    N = Uc(() => Xwh(_.current.openEvent?.type, S.interactedInside)),
    O = Uc(() => P.current?.() !== !1),
    U = Uc((H, W, z) => {
      const K = g.context.triggerElements;
      if (K.hasElement(W)) return !H || !lg(H, W);
      if (!Vb(z)) return !1;
      const G = z;
      return K.hasMatchingElement(Y => lg(Y, G)) && (!H || !lg(H, G));
    }),
    j = Uc(() => {
      if (!S.handler) return;
      e0(g.select("domReferenceElement")).removeEventListener("mousemove", S.handler), S.handler = void 0;
    }),
    $ = Uc(() => {
      QNr(S);
    });
  return u && (S.handleCloseOptions = r?.__options), xhi.useEffect(() => j, [j]), xhi.useEffect(() => {
    if (!n) return;
    function H(W) {
      W.open ? k.current = !1 : (k.current = W.reason === C4, j(), S.openChangeTimeout.clear(), S.restTimeout.clear(), S.blockMouseMove = !0, S.restTimeoutPending = !1);
    }
    return b.on("openchange", H), () => {
      b.off("openchange", H);
    };
  }, [n, b, S, j]), xhi.useEffect(() => {
    if (!n) return;
    function H(Q, X = !0) {
      const ee = GUt(T.current, "close", S.pointerType);
      ee ? S.openChangeTimeout.start(ee, () => {
        g.setOpen(!1, fp(C4, Q)), y?.events.emit("floating.closed", Q);
      }) : X && (S.openChangeTimeout.clear(), g.setOpen(!1, fp(C4, Q)), y?.events.emit("floating.closed", Q));
    }
    const W = l.current ?? (u ? g.select("domReferenceElement") : null);
    if (!Vb(W)) return;
    function z(Q) {
      if (S.openChangeTimeout.clear(), S.blockMouseMove = !1, s && !HSt(S.pointerType)) return;
      const X = Ywh(I.current),
        ee = GUt(T.current, "open", S.pointerType),
        te = U6(Q),
        ie = Q.currentTarget ?? null,
        re = g.select("domReferenceElement");
      let se = ie;
      if (Vb(te) && !g.context.triggerElements.hasElement(te)) {
        for (const fe of g.context.triggerElements.elements()) if (lg(fe, te)) {
          se = fe;
          break;
        }
      }
      Vb(ie) && Vb(re) && !g.context.triggerElements.hasElement(ie) && lg(ie, re) && (se = re);
      const oe = se == null ? !1 : U(re, se, te),
        le = g.select("open"),
        ce = M.current?.() ?? g.select("transitionStatus") === "ending",
        ae = !le && ce && k.current,
        de = !oe && Vb(se) && Vb(re) && lg(re, se) && ae,
        ue = X > 0 && !ee,
        pe = oe && (le || ae) || de,
        me = !le || oe;
      if (pe) {
        O() && g.setOpen(!0, fp(C4, Q, se));
        return;
      }
      ue || (ee ? S.openChangeTimeout.start(ee, () => {
        me && O() && g.setOpen(!0, fp(C4, Q, se));
      }) : me && O() && g.setOpen(!0, fp(C4, Q, se)));
    }
    function K(Q) {
      if (N()) {
        $();
        return;
      }
      j();
      const X = g.select("domReferenceElement"),
        ee = e0(X);
      S.restTimeout.clear(), S.restTimeoutPending = !1;
      const te = _.current.floatingContext ?? d?.();
      if (tNr(Q.relatedTarget, g.context.triggerElements)) return;
      if (w.current && te) {
        g.select("open") || S.openChangeTimeout.clear();
        const re = l.current;
        S.handler = w.current({
          ...te,
          tree: y,
          x: Q.clientX,
          y: Q.clientY,
          onClose() {
            $(), j(), A.current && !N() && re === g.select("domReferenceElement") && H(Q, !0);
          }
        }), ee.addEventListener("mousemove", S.handler), S.handler(Q);
        return;
      }
      (S.pointerType === "touch" ? !lg(g.select("floatingElement"), Q.relatedTarget) : !0) && H(Q);
    }
    function G(Q) {
      lg(W, Q.relatedTarget) || (S.openChangeTimeout.clear(), S.restTimeout.clear(), S.restTimeoutPending = !1);
    }
    const Y = f ? Z0(W, "mouseout", G) : void 0;
    return a ? JHe(Z0(W, "mousemove", z, {
      once: !0
    }), Z0(W, "mouseenter", z), Z0(W, "mouseleave", K), Y) : JHe(Z0(W, "mouseenter", z), Z0(W, "mouseleave", K), Y);
  }, [j, $, _, T, g, n, w, S, u, U, N, s, a, I, l, y, A, d, M, O, f]), xhi.useMemo(() => {
    if (!n) return;
    function H(W) {
      S.pointerType = W.pointerType;
    }
    return {
      onPointerDown: H,
      onPointerEnter: H,
      onMouseMove(W) {
        const {
            nativeEvent: z
          } = W,
          K = W.currentTarget,
          G = g.select("domReferenceElement"),
          Y = g.select("open"),
          Q = U(G, K, W.target);
        if (s && !HSt(S.pointerType)) return;
        if (Y && Q && S.handleCloseOptions?.blockPointerEvents) {
          const te = g.select("floatingElement");
          if (te) {
            const ie = S.handleCloseOptions?.getScope?.() ?? K.ownerDocument.body;
            xTh(S, {
              scopeElement: ie,
              referenceElement: K,
              floatingElement: te
            });
          }
        }
        const X = Ywh(I.current);
        if (Y && !Q || X === 0 || !Q && S.restTimeoutPending && W.movementX ** 2 + W.movementY ** 2 < 2) return;
        S.restTimeout.clear();
        function ee() {
          if (S.restTimeoutPending = !1, N()) return;
          const te = g.select("open");
          !S.blockMouseMove && (!te || Q) && O() && g.setOpen(!0, fp(C4, z, K));
        }
        S.pointerType === "touch" ? sE1.flushSync(() => {
          ee();
        }) : Q && Y ? ee() : (S.restTimeoutPending = !0, S.restTimeout.start(X, ee));
      }
    };
  }, [n, S, N, U, s, g, I, O]);
}
var DTh,
  Rhi = L({
    "useHoverReferenceInteraction.js"() {
      E(), s_e(), m1n(), H8(), L1(), e5e(), tC(), WS(), whe(), KHe(), Loe(), Ila(), bNr(), fM(), Kb(), DTh = {
        current: null
      };
    }
  });
import * as Che from "./react-runtime/react/esm-index-production.js";
function NTh(t) {
  return VHe && t.movementX === 0 && t.movementY === 0;
}
function eLr(t, e, n) {
  switch (t) {
    case "vertical":
      return e;
    case "horizontal":
      return n;
    default:
      return e || n;
  }
}
function tLr(t, e) {
  return eLr(e, t === Q3r || t === Xdi, t === BSt || t === USt);
}
function xla(t, e, n) {
  return eLr(e, t === Xdi, n ? t === BSt : t === USt) || t === "Enter" || t === " " || t === "";
}
function oE1(t, e, n) {
  return eLr(e, n ? t === BSt : t === USt, t === Xdi);
}
function aE1(t, e, n, i) {
  const r = n ? t === USt : t === BSt,
    s = t === Q3r;
  return e === "both" || e === "horizontal" && i ? t === LTh : eLr(e, r, s);
}
function Ala(t, e) {
  const {
      listRef: n,
      activeIndex: i,
      onNavigate: r = () => {},
      enabled: s = !0,
      selectedIndex: o = null,
      allowEscape: a = !1,
      loopFocus: l = !1,
      nested: c = !1,
      rtl: u = !1,
      virtual: d = !1,
      focusItemOnOpen: h = "auto",
      focusItemOnHover: p = !0,
      openOnArrowKeyDown: f = !0,
      disabledIndices: g = void 0,
      orientation: _ = "vertical",
      parentOrientation: b,
      id: y,
      resetOnPointerLeave: S = !0,
      externalTree: k,
      grid: w
    } = e,
    T = w != null;
  process.env.NODE_ENV !== "production" && (a && (l || console.warn("`useListNavigation` looping must be enabled to allow escaping."), d || console.warn("`useListNavigation` must be virtual to allow escaping.")), _ === "vertical" && T && console.warn("In grid list navigation mode, the `orientation` should", 'be either "horizontal" or "both".'));
  const I = "rootStore" in t ? t.rootStore : t,
    A = I.useState("open"),
    P = I.useState("floatingElement"),
    M = I.useState("domReferenceElement"),
    N = I.context.dataRef,
    O = iNr(P),
    U = kaa(M),
    j = j6(O),
    $ = Mit(),
    H = Dit(k),
    W = Che.useRef(h),
    z = Che.useRef(o ?? -1),
    K = Che.useRef(null),
    G = Che.useRef(!0),
    Y = Uc(Ce => {
      r(z.current === -1 ? null : z.current, Ce);
    }),
    Q = Che.useRef(!!P),
    X = Che.useRef(A),
    ee = Che.useRef(!1),
    te = Che.useRef(!1),
    ie = Che.useRef(null),
    re = j6(g),
    se = j6(A),
    oe = j6(o),
    le = j6(S),
    ce = WUt(),
    ae = WUt(),
    de = Uc(() => {
      function Ce(Fe) {
        d ? H?.events.emit("virtualfocus", Fe) : ie.current = wNr(Fe, {
          sync: ee.current,
          preventScroll: !0
        });
      }
      const De = n.current[z.current],
        Re = te.current;
      De && Ce(De), (ee.current ? Fe => Fe() : Fe => ce.request(Fe))(() => {
        const Fe = n.current[z.current] || De;
        if (!Fe) return;
        De || Ce(Fe), ge && (Re || !G.current) && Fe.scrollIntoView?.({
          block: "nearest",
          inline: "nearest"
        });
      });
    });
  Ru(() => {
    N.current.orientation = _;
  }, [N, _]), Ru(() => {
    s && (A && P ? (z.current = o ?? -1, W.current && o != null && (te.current = !0, Y())) : Q.current && (z.current = -1, Y()));
  }, [s, A, P, o, Y]), Ru(() => {
    if (s) {
      if (!A) {
        ee.current = !1;
        return;
      }
      if (P) if (i == null) {
        if (ee.current = !1, oe.current != null) return;
        if (Q.current && (z.current = -1, de()), (!X.current || !Q.current) && W.current && (K.current != null || W.current === !0 && K.current == null)) {
          let Ce = 0;
          const De = () => {
            n.current[0] == null ? (Ce < 2 && (Ce ? Me => ae.request(Me) : queueMicrotask)(De), Ce += 1) : (z.current = K.current == null || xla(K.current, _, u) || c ? hNr(n) : Paa(n), K.current = null, Y());
          };
          De();
        }
      } else GSt(n.current, i) || (z.current = i, de(), te.current = !1);
    }
  }, [s, A, P, i, oe, c, n, _, u, Y, de, ae]), Ru(() => {
    if (!s || P || !H || d || !Q.current) return;
    const Ce = H.nodesRef.current,
      De = Ce.find(Fe => Fe.id === $)?.context?.elements.floating,
      Re = qY(e0(M ?? De ?? null)),
      Me = Ce.some(Fe => Fe.context && lg(Fe.context.elements.floating, Re));
    De && !Me && G.current && De.focus({
      preventScroll: !0
    });
  }, [s, P, M, H, $, d]), Ru(() => {
    X.current = A, Q.current = !!P;
  }), Ru(() => {
    A || (K.current = null, W.current = h);
  }, [A, h]);
  const ue = i != null,
    pe = Uc(Ce => {
      if (!se.current) return;
      const De = n.current.indexOf(Ce.currentTarget);
      De !== -1 && (z.current !== De || i !== De) && (z.current = De, Y(Ce));
    }),
    me = Uc(() => b ?? H?.nodesRef.current.find(Ce => Ce.id === $)?.context?.dataRef?.current.orientation),
    fe = Uc(() => hNr(n, re.current)),
    be = Uc(Ce => {
      if (G.current = !1, ee.current = !0, Ce.which === 229 || !se.current && Ce.currentTarget === j.current) return;
      if (c && aE1(Ce.key, _, u, T)) {
        tLr(Ce.key, me()) || Uz(Ce), I.setOpen(!1, fp(v1n, Ce.nativeEvent)), MC(M) && (d ? H?.events.emit("virtualfocus", M) : M.focus());
        return;
      }
      const De = z.current,
        Re = hNr(n, g),
        Me = Paa(n, g);
      if (U || (Ce.key === "Home" && (Uz(Ce), z.current = Re, Y(Ce)), Ce.key === "End" && (Uz(Ce), z.current = Me, Y(Ce))), w != null) {
        const Fe = w(Ce, z.current, n, _, l, u, g, Re, Me);
        if (Fe != null && (z.current = Fe, Y(Ce)), _ === "both") return;
      }
      if (tLr(Ce.key, _)) {
        if (Uz(Ce), A && !d && qY(Ce.currentTarget.ownerDocument) === Ce.currentTarget) {
          z.current = xla(Ce.key, _, u) ? Re : Me, Y(Ce);
          return;
        }
        xla(Ce.key, _, u) ? l ? De >= Me ? a && De !== n.current.length ? z.current = -1 : (ee.current = !1, z.current = Re) : z.current = LZ(n.current, {
          startingIndex: De,
          disabledIndices: g
        }) : z.current = Math.min(Me, LZ(n.current, {
          startingIndex: De,
          disabledIndices: g
        })) : l ? De <= Re ? a && De !== -1 ? z.current = n.current.length : (ee.current = !1, z.current = Me) : z.current = LZ(n.current, {
          startingIndex: De,
          decrement: !0,
          disabledIndices: g
        }) : z.current = Math.max(Re, LZ(n.current, {
          startingIndex: De,
          decrement: !0,
          disabledIndices: g
        })), GSt(n.current, z.current) && (z.current = -1), Y(Ce);
      }
    }),
    ge = Che.useMemo(() => ({
      onFocus(De) {
        ee.current = !0, pe(De);
      },
      onClick: ({
        currentTarget: De
      }) => De.focus({
        preventScroll: !0
      }),
      onMouseMove(De) {
        NTh(De) || (ee.current = !0, te.current = !1, p && pe(De));
      },
      onPointerLeave(De) {
        if (!se.current || !G.current || De.pointerType === "touch") return;
        ee.current = !0;
        const Re = De.relatedTarget;
        if (!(!p || n.current.includes(Re)) && le.current && (ie.current?.(), ie.current = null, z.current = -1, Y(De), !d)) {
          const Me = j.current,
            Fe = qY(e0(Me));
          Me && lg(Me, Fe) && Me.focus({
            preventScroll: !0
          });
        }
      }
    }), [pe, se, j, p, n, Y, le, d]),
    _e = Che.useMemo(() => d && A && ue && {
      "aria-activedescendant": `${y}-${i}`
    }, [d, A, ue, y, i]),
    Ee = Che.useMemo(() => ({
      ...(U ? {} : _e),
      onKeyDown(Ce) {
        if (Ce.key === "Tab" && Ce.shiftKey && A && !d) {
          const De = U6(Ce.nativeEvent);
          if (De && !lg(j.current, De)) return;
          Uz(Ce), I.setOpen(!1, fp(iWe, Ce.nativeEvent)), MC(M) && M.focus();
          return;
        }
        be(Ce);
      },
      onPointerMove(Ce) {
        NTh(Ce) || (G.current = !0);
      }
    }), [_e, be, j, U, I, A, d, M]),
    ye = Che.useMemo(() => {
      function Ce(Me) {
        I.setOpen(!0, fp(v1n, Me.nativeEvent, Me.currentTarget));
      }
      function De(Me) {
        h === "auto" && sNr(Me.nativeEvent) && (W.current = !d);
      }
      function Re(Me) {
        W.current = h, h === "auto" && waa(Me.nativeEvent) && (W.current = !0);
      }
      return {
        onKeyDown(Me) {
          const Fe = I.select("open");
          G.current = !1;
          const we = Me.key.startsWith("Arrow"),
            $e = oE1(Me.key, me(), u),
            Le = tLr(Me.key, _),
            qe = (c ? $e : Le) || Me.key === "Enter" || Me.key.trim() === "";
          if (d && Fe) return be(Me);
          if (!(!Fe && !f && we)) {
            if (qe) {
              const Ue = tLr(Me.key, me());
              K.current = c && Ue ? null : Me.key;
            }
            if (c) {
              $e && (Uz(Me), Fe ? (z.current = fe(), Y(Me)) : Ce(Me));
              return;
            }
            Le && (oe.current != null && (z.current = oe.current), Uz(Me), !Fe && f ? Ce(Me) : be(Me), Fe && Y(Me));
          }
        },
        onFocus(Me) {
          I.select("open") && !d && (z.current = -1, Y(Me));
        },
        onPointerDown: Re,
        onPointerEnter: Re,
        onMouseDown: De,
        onClick: De
      };
    }, [be, h, fe, c, Y, I, f, _, me, u, oe, d]),
    Te = Che.useMemo(() => ({
      ..._e,
      ...ye
    }), [_e, ye]);
  return Che.useMemo(() => s ? {
    reference: Te,
    floating: Ee,
    item: ge,
    trigger: ye
  } : {}, [s, Te, Ee, ye, ge]);
}
var LTh,
  Rla = L({
    "useListNavigation.js"() {
      E(), tWe(), Kv(), H8(), L1(), e5e(), tC(), WS(), whe(), u1n(), Z3r(), KHe(), rCh(), Loe(), FSt(), fM(), Kb(), LTh = "Escape";
    }
  });
import * as Phi from "./react-runtime/react/esm-index-production.js";
function Pla(t, e) {
  const {
      listRef: n,
      elementsRef: i,
      activeIndex: r,
      onMatch: s,
      disabledIndices: o,
      onTyping: a,
      enabled: l = !0,
      resetMs: c = 750,
      selectedIndex: u = null
    } = e,
    d = "rootStore" in t ? t.rootStore : t,
    h = d.useState("open"),
    p = $6(),
    f = Phi.useRef(""),
    g = Phi.useRef(u ?? r ?? -1),
    _ = Phi.useRef(null),
    b = Uc(k => {
      function w(j) {
        return i?.current[j];
      }
      function T(j) {
        const $ = w(j);
        return $ && !pNr($) || $?.matches(":disabled") ? !1 : o == null || !qSt(Dz, j, o);
      }
      function I(j, $, H = 0) {
        if (j.length === 0) return -1;
        const W = (H % j.length + j.length) % j.length,
          z = $.toLowerCase();
        for (let K = 0; K < j.length; K += 1) {
          const G = (W + K) % j.length;
          if (!(!j[G]?.toLowerCase().startsWith(z) || !T(G))) return G;
        }
        return -1;
      }
      const A = n.current;
      if (f.current.length > 0 && k.key === " " && (Uz(k), a?.(!0)), f.current.length > 0 && f.current[0] !== " " && I(A, f.current) === -1 && k.key !== " " && a?.(!1), A == null || k.key.length !== 1 || k.ctrlKey || k.metaKey || k.altKey) return;
      h && k.key !== " " && (Uz(k), a?.(!0));
      const P = f.current === "";
      P && (g.current = u ?? r ?? -1), A.every((j, $) => j && T($) ? j[0]?.toLowerCase() !== j[1]?.toLowerCase() : !0) && f.current === k.key && (f.current = "", g.current = _.current), f.current += k.key, p.start(c, () => {
        f.current = "", g.current = _.current, a?.(!1);
      });
      const O = ((P ? u ?? r ?? -1 : g.current) ?? 0) + 1,
        U = I(A, f.current, O);
      U !== -1 ? (s?.(U), _.current = U) : k.key !== " " && (f.current = "", a?.(!1));
    }),
    y = Uc(k => {
      const w = k.relatedTarget,
        T = d.select("domReferenceElement"),
        I = d.select("floatingElement");
      lg(T, w) || lg(I, w) || (p.clear(), f.current = "", g.current = _.current, a?.(!1));
    });
  Ru(() => {
    !h && u !== null || (p.clear(), _.current = null, f.current !== "" && (f.current = ""));
  }, [h, u, p]);
  const S = Phi.useMemo(() => ({
    onKeyDown: b,
    onBlur: y
  }), [b, y]);
  return Phi.useMemo(() => l ? {
    reference: S,
    floating: S
  } : {}, [l, S]);
}
var Mla = L({
  "useTypeahead.js"() {
    E(), Kv(), L1(), fB(), kE(), u1n(), Loe(), fM();
  }
});
function nLr(t, e, n, i, r, s) {
  return i >= e != s >= e && t <= (r - n) * (e - i) / (s - i) + n;
}
function iLr(t, e, n, i, r, s, o, a, l, c) {
  let u = !1;
  return nLr(t, e, n, i, r, s) && (u = !u), nLr(t, e, r, s, o, a) && (u = !u), nLr(t, e, o, a, l, c) && (u = !u), nLr(t, e, l, c, n, i) && (u = !u), u;
}
function lE1(t, e, n) {
  return t >= n.x && t <= n.x + n.width && e >= n.y && e <= n.y + n.height;
}
function rLr(t, e, n, i, r, s) {
  const o = Math.min(n, r),
    a = Math.max(n, r),
    l = Math.min(i, s),
    c = Math.max(i, s);
  return t >= o && t <= a && e >= l && e <= c;
}
function Mhi(t = {}) {
  const {
      blockPointerEvents: e = !1
    } = t,
    n = new GRe(),
    i = ({
      x: r,
      y: s,
      placement: o,
      elements: a,
      onClose: l,
      nodeId: c,
      tree: u
    }) => {
      const d = o?.split("-")[0];
      let h = !1,
        p = null,
        f = null,
        g = typeof performance < "u" ? performance.now() : 0;
      function _(y, S) {
        const k = performance.now(),
          w = k - g;
        if (p === null || f === null || w === 0) return p = y, f = S, g = k, !1;
        const T = y - p,
          I = S - f,
          A = T * T + I * I,
          P = w * w * OTh;
        return p = y, f = S, g = k, A < P;
      }
      function b() {
        n.clear(), l();
      }
      return function (S) {
        n.clear();
        const k = a.domReference,
          w = a.floating;
        if (!k || !w || d == null || r == null || s == null) return;
        const {
            clientX: T,
            clientY: I
          } = S,
          A = U6(S),
          P = S.type === "mouseleave",
          M = lg(w, A),
          N = lg(k, A);
        if (M && (h = !0, !P)) return;
        if (N && (h = !1, !P)) {
          h = !0;
          return;
        }
        if (P && Vb(S.relatedTarget) && lg(w, S.relatedTarget)) return;
        function O() {
          return !!(u && $St(u.nodesRef.current, c).length > 0);
        }
        function U() {
          O() || b();
        }
        if (O()) return;
        const j = k.getBoundingClientRect(),
          $ = w.getBoundingClientRect(),
          H = r > $.right - $.width / 2,
          W = s > $.bottom - $.height / 2,
          z = $.width > j.width,
          K = $.height > j.height,
          G = (z ? j : $).left,
          Y = (z ? j : $).right,
          Q = (K ? j : $).top,
          X = (K ? j : $).bottom;
        if (d === "top" && s >= j.bottom - 1 || d === "bottom" && s <= j.top + 1 || d === "left" && r >= j.right - 1 || d === "right" && r <= j.left + 1) {
          U();
          return;
        }
        let ee = !1;
        switch (d) {
          case "top":
            ee = rLr(T, I, G, j.top + 1, Y, $.bottom - 1);
            break;
          case "bottom":
            ee = rLr(T, I, G, $.top + 1, Y, j.bottom - 1);
            break;
          case "left":
            ee = rLr(T, I, $.right - 1, X, j.left + 1, Q);
            break;
          case "right":
            ee = rLr(T, I, j.right - 1, X, $.left + 1, Q);
            break;
          default:
        }
        if (ee) return;
        if (h && !lE1(T, I, j)) {
          U();
          return;
        }
        if (!P && _(T, I)) {
          U();
          return;
        }
        let te = !1;
        switch (d) {
          case "top":
            {
              const ie = z ? JN / 2 : JN * 4,
                re = z || H ? r + ie : r - ie,
                se = z ? r - ie : H ? r + ie : r - ie,
                oe = s + JN + 1,
                le = H || z ? $.bottom - JN : $.top,
                ce = H ? z ? $.bottom - JN : $.top : $.bottom - JN;
              te = iLr(T, I, re, oe, se, oe, $.left, le, $.right, ce);
              break;
            }
          case "bottom":
            {
              const ie = z ? JN / 2 : JN * 4,
                re = z || H ? r + ie : r - ie,
                se = z ? r - ie : H ? r + ie : r - ie,
                oe = s - JN,
                le = H || z ? $.top + JN : $.bottom,
                ce = H ? z ? $.top + JN : $.bottom : $.top + JN;
              te = iLr(T, I, re, oe, se, oe, $.left, le, $.right, ce);
              break;
            }
          case "left":
            {
              const ie = K ? JN / 2 : JN * 4,
                re = K || W ? s + ie : s - ie,
                se = K ? s - ie : W ? s + ie : s - ie,
                oe = r + JN + 1,
                le = W || K ? $.right - JN : $.left,
                ce = W ? K ? $.right - JN : $.left : $.right - JN;
              te = iLr(T, I, le, $.top, ce, $.bottom, oe, re, oe, se);
              break;
            }
          case "right":
            {
              const ie = K ? JN / 2 : JN * 4,
                re = K || W ? s + ie : s - ie,
                se = K ? s - ie : W ? s + ie : s - ie,
                oe = r - JN,
                le = W || K ? $.left + JN : $.right,
                ce = W ? K ? $.left + JN : $.right : $.left + JN;
              te = iLr(T, I, oe, re, oe, se, le, $.top, ce, $.bottom);
              break;
            }
          default:
        }
        te ? h || n.start(40, U) : U();
      };
    };
  return i.__options = {
    ...t,
    blockPointerEvents: e
  }, i;
}
var Dla,
  OTh,
  JN,
  Dhi = L({
    "safePolygon.js"() {
      E(), tC(), fB(), rNr(), fM(), Dla = .1, OTh = Dla * Dla, JN = .5;
    }
  });
import * as E1n from "./react-runtime/react/esm-index-production.js";
function Fit() {
  const t = E1n.useContext(oLr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectRootContext is missing. Select parts must be placed within <Select.Root>." : N1(60));
  return t;
}
function sLr() {
  const t = E1n.useContext(aLr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectRootPropsContext is missing. Select parts must be placed within <Select.Root>." : N1(101));
  return t;
}
function FTh() {
  const t = E1n.useContext(lLr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectFloatingContext is missing. Select parts must be placed within <Select.Root>." : N1(61));
  return t;
}
var oLr,
  aLr,
  lLr,
  aWe = L({
    "SelectRootContext.js"() {
      E(), Mk(), oLr = E1n.createContext(void 0), process.env.NODE_ENV !== "production" && (oLr.displayName = "SelectRootContext"), aLr = E1n.createContext(void 0), process.env.NODE_ENV !== "production" && (aLr.displayName = "SelectRootPropsContext"), lLr = E1n.createContext(void 0), process.env.NODE_ENV !== "production" && (lLr.displayName = "SelectFloatingContext");
    }
  }),
  BTh,
  UTh,
  cE1 = L({
    "FieldControlDataAttributes.js"() {
      E(), BTh = "data-valid", UTh = "data-invalid";
    }
  }),
  Nhi,
  Nla,
  jTh,
  Uoe,
  BZ = L({
    "constants.js"() {
      E(), cE1(), Nhi = {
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
      }, Nla = {
        valid: null,
        touched: !1,
        dirty: !1,
        filled: !1,
        focused: !1
      }, jTh = {
        disabled: !1,
        ...Nla
      }, Uoe = {
        valid(t) {
          return t === null ? null : t ? {
            [BTh]: ""
          } : {
            [UTh]: ""
          };
        }
      };
    }
  });
import * as $Th from "./react-runtime/react/esm-index-production.js";
function Qj(t = !0) {
  const e = $Th.useContext(Lhi);
  if (e.setValidityData === eC && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: FieldRootContext is missing. Field parts must be placed within <Field.Root>." : N1(28));
  return e;
}
var Lla,
  Lhi,
  W8 = L({
    "FieldRootContext.js"() {
      E(), Mk(), kE(), BZ(), Lla = {
        invalid: void 0,
        name: void 0,
        validityData: {
          state: Nhi,
          errors: [],
          error: "",
          value: "",
          initialValue: null
        },
        setValidityData: eC,
        disabled: void 0,
        setTouched: eC,
        setDirty: eC,
        setFilled: eC,
        setFocused: eC,
        validationMode: "onSubmit",
        shouldValidateOnChange: () => !1,
        state: jTh,
        registerFieldControl: eC,
        validation: {
          getValidationProps: (t, e = SA) => e,
          inputRef: {
            current: null
          },
          registeredInputs: new Map(),
          registerInput: eC,
          getInputControl: () => null,
          commit: async () => {},
          change: eC
        }
      }, Lhi = $Th.createContext(Lla), process.env.NODE_ENV !== "production" && (Lhi.displayName = "FieldRootContext");
    }
  });
function Bit(t, e, n, i, r = !0, s) {
  const {
      registerFieldControl: o
    } = Qj(),
    a = pB(() => Symbol());
  Ru(() => {
    const l = a.current;
    if (!r) {
      o(l, void 0);
      return;
    }
    o(l, {
      controlRef: t,
      getValue: i,
      id: e,
      name: s,
      value: n
    });
  }, [t, r, i, e, s, o, a, n]), Ru(() => {
    const l = a.current;
    return () => {
      o(l, void 0);
    };
  }, [o, a]);
}
var Uit = L({
  "useRegisterFieldControl.js"() {
    E(), Kv(), $Y(), W8();
  }
});
function cLr(t, e, n = Object.is) {
  const {
    length: i
  } = t;
  if (i !== e.length) return !1;
  for (let r = 0; r < i; r += 1) if (!n(t[r], e[r])) return !1;
  return !0;
}
var Ola = L({
  "areArraysEqual.js"() {
    E();
  }
});
function XRe(t, e, n) {
  return t == null || e == null ? Object.is(t, e) : n(t, e);
}
function HTh(t, e, n) {
  return Array.isArray(t) && Array.isArray(e) ? !cLr(t, e, (i, r) => XRe(i, r, n)) : t !== e;
}
function uLr(t, e, n) {
  return t ? t.some(i => i === void 0 ? !1 : XRe(e, i, n)) : !1;
}
function I1n(t, e, n) {
  return t ? t.findIndex(i => i === void 0 ? !1 : XRe(i, e, n)) : -1;
}
function uE1(t, e) {
  if (e !== Fhi) return i => uLr(t, i, e);
  const n = new Set(t);
  return n.delete(void 0), i => n.has(i) && (i !== 0 || t.some(r => Object.is(i, r)));
}
function Ohi(t, e, n, i) {
  const r = i && Array.isArray(e) ? t.findIndex(uE1(e, n)) : I1n(t, e, n);
  return r === -1 ? null : r;
}
function WTh(t, e, n, i, r, s) {
  return uLr(i, e, r) ? s != null && t > s && uLr(i, n[s], r) ? s : t : t === s ? Ohi(n, i, r, !0) : s;
}
function GTh(t, e, n) {
  return t.filter(i => !XRe(e, i, n));
}
var Fhi,
  XSt = L({
    "itemEquality.js"() {
      E(), Ola(), Fhi = (t, e) => Object.is(t, e);
    }
  });
function dLr(t) {
  if (t == null) return "";
  if (typeof t == "string") return t;
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
var qTh = L({
  "serializeValue.js"() {
    E();
  }
});
import * as dE1 from "./react-runtime/react/esm-index-production.js";
import { jsx as hE1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pE1(t) {
  return typeof t == "object" && t != null && Array.isArray(t.items);
}
function Fla(t) {
  return pE1(t?.[0]);
}
function hLr(t) {
  return Fla(t) ? t.flatMap(e => e.items) : t;
}
function zTh(t) {
  if (!Array.isArray(t)) return t != null && "null" in t;
  const e = t;
  if (Fla(e)) {
    for (const n of e) for (const i of n.items) if (i && i.value == null && i.label != null) return !0;
    return !1;
  }
  for (const n of e) if (n && n.value == null && n.label != null) return !0;
  return !1;
}
function jit(t, e) {
  if (e && t != null) return e(t) ?? "";
  if (t && typeof t == "object") {
    if ("label" in t && t.label != null) return String(t.label);
    if ("value" in t) return String(t.value);
  }
  return dLr(t);
}
function i5e(t, e) {
  return e && t != null ? e(t) ?? "" : t && typeof t == "object" && "value" in t && "label" in t ? dLr(t.value) : dLr(t);
}
function VTh(t, e, n) {
  function i() {
    return jit(t, n);
  }
  if (n && t != null) return n(t);
  if (t && typeof t == "object" && "label" in t && t.label != null) return t.label;
  if (e && !Array.isArray(e)) return (Object.hasOwn(e, t) ? e[t] : void 0) ?? i();
  if (Array.isArray(e)) {
    const s = hLr(e);
    if (t == null || typeof t != "object") {
      const o = s.find(a => a.value === t);
      return o && o.label != null ? o.label : i();
    }
    if ("value" in t) {
      const o = s.find(a => a && a.value === t.value);
      if (o && o.label != null) return o.label;
    }
  }
  return i();
}
function mE1(t, e, n) {
  return t.reduce((i, r, s) => (s > 0 && i.push(", "), i.push(hE1(dE1.Fragment, {
    children: VTh(r, e, n)
  }, s)), i), []);
}
var tjt = L({
    "resolveValueLabel.js"() {
      E(), qTh();
    }
  }),
  KTh,
  fE1 = L({
    "store.js"() {
      E(), XSt(), tjt(), KTh = {
        id: t => t.id,
        labelId: t => t.labelId,
        modal: t => t.modal,
        items: t => t.items,
        itemToStringLabel: t => t.itemToStringLabel,
        isItemEqualToValue: t => t.isItemEqualToValue,
        value: t => t.value,
        hasSelectedValue: t => {
          const {
            value: e,
            multiple: n,
            itemToStringValue: i
          } = t;
          return e == null ? !1 : n && Array.isArray(e) ? e.length > 0 : i5e(e, i) !== "";
        },
        hasNullItemLabel: (t, e) => e ? zTh(t.items) : !1,
        open: t => t.open,
        mounted: t => t.mounted,
        forceMount: t => t.forceMount,
        transitionStatus: t => t.transitionStatus,
        openMethod: t => t.openMethod,
        activeIndex: t => t.activeIndex,
        selectedIndex: t => t.selectedIndex,
        isActive: (t, e) => t.activeIndex === e,
        isSelected: (t, e) => {
          const n = t.isItemEqualToValue,
            i = t.value;
          return t.multiple ? Array.isArray(i) && i.some(r => XRe(e, r, n)) : XRe(e, i, n);
        },
        isSelectedByFocus: (t, e) => t.selectedIndex === e,
        popupProps: t => t.popupProps,
        triggerProps: t => t.triggerProps,
        triggerElement: t => t.triggerElement,
        positionerElement: t => t.positionerElement,
        listElement: t => t.listElement,
        popupSide: t => t.popupSide,
        scrollUpArrowVisible: t => t.scrollUpArrowVisible,
        scrollDownArrowVisible: t => t.scrollDownArrowVisible,
        hasScrollArrows: t => t.hasScrollArrows
      };
    }
  });
import * as YTh from "./react-runtime/react/esm-index-production.js";
function c_e() {
  return YTh.useContext(Bla);
}
var Bla,
  u_e = L({
    "FormContext.js"() {
      E(), kE(), Bla = YTh.createContext({
        elementRef: {
          current: null
        },
        formRef: {
          current: {
            fields: new Map()
          }
        },
        errors: {},
        clearErrors: eC,
        validationMode: "onSubmit",
        submitCountRef: {
          current: 0
        }
      }), process.env.NODE_ENV !== "production" && (Bla.displayName = "FormContext");
    }
  });
import * as gE1 from "./react-runtime/react/esm-index-production.js";
function The(t, e) {
  const n = gE1.useRef(t),
    i = Uc(e);
  Ru(() => {
    n.current !== t && i(n.current), n.current = t;
  }, [t, i]);
}
var lWe = L({
  "useValueChanged.js"() {
    E(), Kv(), L1();
  }
});
import * as Ula from "./react-runtime/react/esm-index-production.js";
function vE1(t) {
  const e = Ula.useRef(""),
    n = Ula.useCallback(r => {
      r.defaultPrevented || (e.current = r.pointerType, t(r, r.pointerType));
    }, [t]);
  return {
    onClick: Ula.useCallback(r => {
      if (r.detail === 0) {
        t(r, "keyboard");
        return;
      }
      "pointerType" in r ? t(r, r.pointerType) : t(r, e.current), e.current = "";
    }, [t]),
    onPointerDown: n
  };
}
var _E1 = L({
  "useEnhancedClickHandler.js"() {
    E();
  }
});
import * as jla from "./react-runtime/react/esm-index-production.js";
function $la(t, e) {
  const n = Uc((s, o) => {
      (typeof t == "function" ? t() : t) || e(o || (BUt ? "touch" : ""));
    }),
    {
      onClick: i,
      onPointerDown: r
    } = vE1(n);
  return jla.useMemo(() => ({
    onClick: i,
    onPointerDown: r
  }), [i, r]);
}
function Hla(t) {
  const [e, n] = jla.useState(null),
    i = $la(t, n);
  return The(t, r => {
    r && !t && n(null);
  }), jla.useMemo(() => ({
    openMethod: e,
    triggerProps: i
  }), [e, i]);
}
var Bhi = L({
  "useOpenInteractionType.js"() {
    E(), L1(), _E1(), lWe(), Iit();
  }
});
function FW(t, e = Number.MIN_SAFE_INTEGER, n = Number.MAX_SAFE_INTEGER) {
  return Math.max(e, Math.min(t, n));
}
var cWe = L({
  "clamp.js"() {
    E();
  }
});
function XTh(t, e) {
  return Math.max(0, t - e);
}
function bE1(t, e) {
  if (e <= 0) return 0;
  const n = FW(t, 0, e),
    i = n,
    r = e - n,
    s = i <= uWe,
    o = r <= uWe;
  return s && o ? i <= r ? 0 : e : s ? 0 : o ? e : n;
}
var uWe,
  QTh = L({
    "scrollEdges.js"() {
      E(), cWe(), uWe = 1;
    }
  });
import * as jz from "./react-runtime/react/esm-index-production.js";
import { jsx as pLr, jsxs as yE1 } from "./react-runtime/react/esm-jsx-runtime-production.js";