function l1l() {
  const e = new Map();
  return {
    emit(t, n) {
      var i;
      (i = e.get(t)) == null || i.forEach(r => r(n));
    },
    on(t, n) {
      e.has(t) || e.set(t, new Set()), e.get(t).add(n);
    },
    off(t, n) {
      var i;
      (i = e.get(t)) == null || i.delete(n);
    }
  };
}
function dws(e) {
  const t = U1n(),
    n = h4e(),
    i = DDe(),
    r = e || i;
  return ER(() => {
    if (!t) return;
    const s = {
      id: t,
      parentId: r
    };
    return n?.addNode(s), () => {
      n?.removeNode(s);
    };
  }, [n, t, r]), t;
}
function hws(e) {
  const {
      children: t,
      id: n
    } = e,
    i = DDe();
  return m_e(xws.Provider, {
    value: tl.useMemo(() => ({
      id: n,
      parentId: i
    }), [n, i]),
    children: t
  });
}
function u1l(e) {
  const {
      children: t
    } = e,
    n = tl.useRef([]),
    i = tl.useCallback(o => {
      n.current = [...n.current, o];
    }, []),
    r = tl.useCallback(o => {
      n.current = n.current.filter(a => a !== o);
    }, []),
    [s] = tl.useState(() => l1l());
  return m_e(Aws.Provider, {
    value: tl.useMemo(() => ({
      nodesRef: n,
      addNode: i,
      removeNode: r,
      events: s
    }), [i, r, s]),
    children: t
  });
}
function R4t(e) {
  return "data-floating-ui-" + e;
}
function aX(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
function pws(e, t, n) {
  if (n && !N1n(n)) return 0;
  if (typeof e == "number") return e;
  if (typeof e == "function") {
    const i = e();
    return typeof i == "number" ? i : i?.[t];
  }
  return e?.[t];
}
function mws(e) {
  return typeof e == "function" ? e() : e;
}
function d1l(e, t) {
  t === void 0 && (t = {});
  const {
      open: n,
      onOpenChange: i,
      dataRef: r,
      events: s,
      elements: o
    } = e,
    {
      enabled: a = !0,
      delay: c = 0,
      handleClose: l = null,
      mouseOnly: u = !1,
      restMs: h = 0,
      move: p = !0
    } = t,
    g = h4e(),
    f = DDe(),
    v = gG(l),
    b = gG(c),
    y = gG(n),
    w = gG(h),
    E = tl.useRef(),
    x = tl.useRef(-1),
    A = tl.useRef(),
    M = tl.useRef(-1),
    D = tl.useRef(!0),
    L = tl.useRef(!1),
    O = tl.useRef(() => {}),
    F = tl.useRef(!1),
    H = H6(() => {
      var Y;
      const Z = (Y = r.current.openEvent) == null ? void 0 : Y.type;
      return Z?.includes("mouse") && Z !== "mousedown";
    });
  tl.useEffect(() => {
    if (!a) return;
    function Y(Z) {
      let {
        open: X
      } = Z;
      X || (aX(x), aX(M), D.current = !0, F.current = !1);
    }
    return s.on("openchange", Y), () => {
      s.off("openchange", Y);
    };
  }, [a, s]), tl.useEffect(() => {
    if (!a || !v.current || !n) return;
    function Y(X) {
      H() && i(!1, X, "hover");
    }
    const Z = sX(o.floating).documentElement;
    return Z.addEventListener("mouseleave", Y), () => {
      Z.removeEventListener("mouseleave", Y);
    };
  }, [o.floating, n, i, a, v, H]);
  const B = tl.useCallback(function (Y, Z, X) {
      Z === void 0 && (Z = !0), X === void 0 && (X = "hover");
      const K = pws(b.current, "close", E.current);
      K && !A.current ? (aX(x), x.current = window.setTimeout(() => i(!1, Y, X), K)) : Z && (aX(x), i(!1, Y, X));
    }, [b, i]),
    G = H6(() => {
      O.current(), A.current = void 0;
    }),
    j = H6(() => {
      if (L.current) {
        const Y = sX(o.floating).body;
        Y.style.pointerEvents = "", Y.removeAttribute(Rws), L.current = !1;
      }
    }),
    q = H6(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  tl.useEffect(() => {
    if (!a) return;
    function Y(te) {
      if (aX(x), D.current = !1, u && !N1n(E.current) || mws(w.current) > 0 && !pws(b.current, "open")) return;
      const ee = pws(b.current, "open", E.current);
      ee ? x.current = window.setTimeout(() => {
        y.current || i(!0, te, "hover");
      }, ee) : n || i(!0, te, "hover");
    }
    function Z(te) {
      if (q()) {
        j();
        return;
      }
      O.current();
      const ee = sX(o.floating);
      if (aX(M), F.current = !1, v.current && r.current.floatingContext) {
        n || aX(x), A.current = v.current({
          ...r.current.floatingContext,
          tree: g,
          x: te.clientX,
          y: te.clientY,
          onClose() {
            j(), G(), q() || B(te, !0, "safe-polygon");
          }
        });
        const oe = A.current;
        ee.addEventListener("mousemove", oe), O.current = () => {
          ee.removeEventListener("mousemove", oe);
        };
        return;
      }
      (E.current === "touch" ? !Hee(o.floating, te.relatedTarget) : !0) && B(te);
    }
    function X(te) {
      q() || r.current.floatingContext && (v.current == null || v.current({
        ...r.current.floatingContext,
        tree: g,
        x: te.clientX,
        y: te.clientY,
        onClose() {
          j(), G(), q() || B(te);
        }
      })(te));
    }
    function K() {
      aX(x);
    }
    function Q(te) {
      q() || B(te, !1);
    }
    if (R_(o.domReference)) {
      const te = o.domReference,
        ee = o.floating;
      return n && te.addEventListener("mouseleave", X), p && te.addEventListener("mousemove", Y, {
        once: !0
      }), te.addEventListener("mouseenter", Y), te.addEventListener("mouseleave", Z), ee && (ee.addEventListener("mouseleave", X), ee.addEventListener("mouseenter", K), ee.addEventListener("mouseleave", Q)), () => {
        n && te.removeEventListener("mouseleave", X), p && te.removeEventListener("mousemove", Y), te.removeEventListener("mouseenter", Y), te.removeEventListener("mouseleave", Z), ee && (ee.removeEventListener("mouseleave", X), ee.removeEventListener("mouseenter", K), ee.removeEventListener("mouseleave", Q));
      };
    }
  }, [o, a, e, u, p, B, G, j, i, n, y, g, b, v, r, q, w]), ER(() => {
    var Y;
    if (a && n && (Y = v.current) != null && (Y = Y.__options) != null && Y.blockPointerEvents && H()) {
      L.current = !0;
      const X = o.floating;
      if (R_(o.domReference) && X) {
        var Z;
        const K = sX(o.floating).body;
        K.setAttribute(Rws, "");
        const Q = o.domReference,
          te = g == null || (Z = g.nodesRef.current.find(ee => ee.id === f)) == null || (Z = Z.context) == null ? void 0 : Z.elements.floating;
        return te && (te.style.pointerEvents = ""), K.style.pointerEvents = "none", Q.style.pointerEvents = "auto", X.style.pointerEvents = "auto", () => {
          K.style.pointerEvents = "", Q.style.pointerEvents = "", X.style.pointerEvents = "";
        };
      }
    }
  }, [a, n, f, o, g, v, H]), ER(() => {
    n || (E.current = void 0, F.current = !1, G(), j());
  }, [n, G, j]), tl.useEffect(() => () => {
    G(), aX(x), aX(M), j();
  }, [a, o.domReference, G, j]);
  const z = tl.useMemo(() => {
    function Y(Z) {
      E.current = Z.pointerType;
    }
    return {
      onPointerDown: Y,
      onPointerEnter: Y,
      onMouseMove(Z) {
        const {
          nativeEvent: X
        } = Z;
        function K() {
          !D.current && !y.current && i(!0, X, "hover");
        }
        u && !N1n(E.current) || n || mws(w.current) === 0 || F.current && Z.movementX ** 2 + Z.movementY ** 2 < 2 || (aX(M), E.current === "touch" ? K() : (F.current = !0, M.current = window.setTimeout(K, mws(w.current))));
      }
    };
  }, [u, i, n, y, w]);
  return tl.useMemo(() => a ? {
    reference: z
  } : {}, [a, z]);
}
function nbt(e, t) {
  t === void 0 && (t = {});
  const {
    preventScroll: n = !1,
    cancelPrevious: i = !0,
    sync: r = !1
  } = t;
  i && cancelAnimationFrame(Mws);
  const s = () => e?.focus({
    preventScroll: n
  });
  r ? s() : Mws = requestAnimationFrame(s);
}
function gws(e, t) {
  if (!e || !t) return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t)) return !0;
  if (n && JXe(n)) {
    let i = t;
    for (; i;) {
      if (e === i) return !0;
      i = i.parentNode || i.host;
    }
  }
  return !1;
}
function Cdf(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function Tdf(e) {
  return e?.ownerDocument || document;
}
function h1l(e) {
  return e === "inert" ? sbt.inert : e === "aria-hidden" ? sbt["aria-hidden"] : sbt.none;
}
function Edf(e, t, n, i) {
  const r = "data-floating-ui-inert",
    s = i ? "inert" : n ? "aria-hidden" : null,
    o = N1l(t, e),
    a = new Set(),
    c = new Set(o),
    l = [];
  W1n[r] || (W1n[r] = new WeakMap());
  const u = W1n[r];
  o.forEach(h), p(t), a.clear();
  function h(g) {
    !g || a.has(g) || (a.add(g), g.parentNode && h(g.parentNode));
  }
  function p(g) {
    !g || c.has(g) || [].forEach.call(g.children, f => {
      if (M$(f) !== "script") if (a.has(f)) p(f);else {
        const v = s ? f.getAttribute(s) : null,
          b = v !== null && v !== "false",
          y = h1l(s),
          w = (y.get(f) || 0) + 1,
          E = (u.get(f) || 0) + 1;
        y.set(f, w), u.set(f, E), l.push(f), w === 1 && b && H1n.add(f), E === 1 && f.setAttribute(r, ""), !b && s && f.setAttribute(s, s === "inert" ? "" : "true");
      }
    });
  }
  return DMi++, () => {
    l.forEach(g => {
      const f = h1l(s),
        b = (f.get(g) || 0) - 1,
        y = (u.get(g) || 0) - 1;
      f.set(g, b), u.set(g, y), b || (!H1n.has(g) && s && g.removeAttribute(s), H1n.delete(g)), y || g.removeAttribute(r);
    }), DMi--, DMi || (sbt.inert = new WeakMap(), sbt["aria-hidden"] = new WeakMap(), sbt.none = new WeakMap(), H1n = new WeakSet(), W1n = {});
  };
}
function p1l(e, t, n) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const i = Tdf(e[0]).body;
  return Edf(e.concat(Array.from(i.querySelectorAll('[aria-live],[role="status"],output'))), i, t, n);
}
function Idf(e) {
  e === void 0 && (e = {});
  const {
      id: t,
      root: n
    } = e,
    i = U1n(),
    r = Nws(),
    [s, o] = tl.useState(null),
    a = tl.useRef(null);
  return ER(() => () => {
    s?.remove(), queueMicrotask(() => {
      a.current = null;
    });
  }, [s]), ER(() => {
    if (!i || a.current) return;
    const c = t ? document.getElementById(t) : null;
    if (!c) return;
    const l = document.createElement("div");
    l.id = i, l.setAttribute(Lws, ""), c.appendChild(l), a.current = l, o(l);
  }, [t, i]), ER(() => {
    if (n === null || !i || a.current) return;
    let c = n || r?.portalNode;
    c && !JEi(c) && (c = c.current), c = c || document.body;
    let l = null;
    t && (l = document.createElement("div"), l.id = t, c.appendChild(l));
    const u = document.createElement("div");
    u.id = i, u.setAttribute(Lws, ""), c = l || c, c.appendChild(u), a.current = u, o(u);
  }, [t, n, i, r]), s;
}
function B1n(e) {
  const {
      children: t,
      id: n,
      root: i,
      preserveTabOrder: r = !0
    } = e,
    s = Idf({
      id: n,
      root: i
    }),
    [o, a] = tl.useState(null),
    c = tl.useRef(null),
    l = tl.useRef(null),
    u = tl.useRef(null),
    h = tl.useRef(null),
    p = o?.modal,
    g = o?.open,
    f = !!o && !o.modal && o.open && r && !!(i || s);
  return tl.useEffect(() => {
    if (!s || !r || p) return;
    function v(b) {
      s && F1n(b) && (b.type === "focusin" ? X0l : bdf)(s);
    }
    return s.addEventListener("focusin", v, !0), s.addEventListener("focusout", v, !0), () => {
      s.removeEventListener("focusin", v, !0), s.removeEventListener("focusout", v, !0);
    };
  }, [s, r, p]), tl.useEffect(() => {
    s && (g || X0l(s));
  }, [g, s]), o1l(Pws.Provider, {
    value: tl.useMemo(() => ({
      preserveTabOrder: r,
      beforeOutsideRef: c,
      afterOutsideRef: l,
      beforeInsideRef: u,
      afterInsideRef: h,
      portalNode: s,
      setFocusManagerState: a
    }), [r, s]),
    children: [f && s && m_e(j1n, {
      "data-type": "outside",
      ref: c,
      onFocus: v => {
        if (F1n(v, s)) {
          var b;
          (b = u.current) == null || b.focus();
        } else {
          const y = o ? o.domReference : null,
            w = cws(y);
          w?.focus();
        }
      }
    }), f && s && m_e("span", {
      "aria-owns": s.id,
      style: G1n
    }), s && a1l.createPortal(t, s), f && s && m_e(j1n, {
      "data-type": "outside",
      ref: l,
      onFocus: v => {
        if (F1n(v, s)) {
          var b;
          (b = h.current) == null || b.focus();
        } else {
          const y = o ? o.domReference : null,
            w = wMi(y);
          w?.focus(), o?.closeOnFocusOut && o?.onOpenChange(!1, v.nativeEvent, "focus-out");
        }
      }
    })]
  });
}
function m1l(e) {
  return tl.useMemo(() => t => {
    e.forEach(n => {
      n && (n.current = t);
    });
  }, e);
}
function fws() {
  p4e = p4e.filter(e => e.isConnected);
}
function xdf(e) {
  fws(), e && M$(e) !== "body" && (p4e.push(e), p4e.length > O1l && (p4e = p4e.slice(-20)));
}
function g1l() {
  return fws(), p4e[p4e.length - 1];
}
function Adf(e) {
  const t = A4t();
  return iws(e, t) ? e : L1n(e, t)[0] || e;
}
function f1l(e, t) {
  var n;
  if (!t.current.includes("floating") && !((n = e.getAttribute("role")) != null && n.includes("dialog"))) return;
  const i = A4t(),
    s = $0l(e, i).filter(a => {
      const c = a.getAttribute("data-tabindex") || "";
      return iws(a, i) || a.hasAttribute("data-tabindex") && !c.startsWith("-");
    }),
    o = e.getAttribute("tabindex");
  t.current.includes("floating") || s.length === 0 ? o !== "0" && e.setAttribute("tabindex", "0") : (o !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function IMi(e) {
  const {
      context: t,
      children: n,
      disabled: i = !1,
      order: r = ["content"],
      guards: s = !0,
      initialFocus: o = 0,
      returnFocus: a = !0,
      restoreFocus: c = !1,
      modal: l = !0,
      visuallyHiddenDismiss: u = !1,
      closeOnFocusOut: h = !0,
      outsideElementsInert: p = !1,
      getInsideElements: g = () => []
    } = e,
    {
      open: f,
      onOpenChange: v,
      events: b,
      dataRef: y,
      elements: {
        domReference: w,
        floating: E
      }
    } = t,
    x = H6(() => {
      var me;
      return (me = y.current.floatingContext) == null ? void 0 : me.nodeId;
    }),
    A = H6(g),
    M = typeof o == "number" && o < 0,
    D = ows(w) && M,
    L = L1l(),
    O = L ? s : !0,
    F = !O || L && p,
    H = gG(r),
    B = gG(o),
    G = gG(a),
    j = h4e(),
    q = Nws(),
    z = tl.useRef(null),
    Y = tl.useRef(null),
    Z = tl.useRef(!1),
    X = tl.useRef(!1),
    K = tl.useRef(-1),
    Q = tl.useRef(-1),
    te = q != null,
    ee = yMi(E),
    ne = H6(function (me) {
      return me === void 0 && (me = ee), me ? L1n(me, A4t()) : [];
    }),
    oe = H6(me => {
      const Ce = ne(me);
      return H.current.map(ye => w && ye === "reference" ? w : ee && ye === "floating" ? ee : Ce).filter(Boolean).flat();
    });
  tl.useEffect(() => {
    if (i || !l) return;
    function me(ye) {
      if (ye.key === "Tab") {
        Hee(ee, WZe(sX(ee))) && ne().length === 0 && !D && rq(ye);
        const ke = oe(),
          Re = GZe(ye);
        H.current[0] === "reference" && Re === w && (rq(ye), ye.shiftKey ? nbt(ke[ke.length - 1]) : nbt(ke[1])), H.current[1] === "floating" && Re === ee && ye.shiftKey && (rq(ye), nbt(ke[0]));
      }
    }
    const Ce = sX(ee);
    return Ce.addEventListener("keydown", me), () => {
      Ce.removeEventListener("keydown", me);
    };
  }, [i, w, ee, l, H, D, ne, oe]), tl.useEffect(() => {
    if (i || !E) return;
    function me(Ce) {
      const ye = GZe(Ce),
        Re = ne().indexOf(ye);
      Re !== -1 && (K.current = Re);
    }
    return E.addEventListener("focusin", me), () => {
      E.removeEventListener("focusin", me);
    };
  }, [i, E, ne]), tl.useEffect(() => {
    if (i || !h) return;
    function me() {
      X.current = !0, setTimeout(() => {
        X.current = !1;
      });
    }
    function Ce(Re) {
      const Ne = Re.relatedTarget,
        Ke = Re.currentTarget,
        qe = GZe(Re);
      queueMicrotask(() => {
        const je = x(),
          it = !(Hee(w, Ne) || Hee(E, Ne) || Hee(Ne, E) || Hee(q?.portalNode, Ne) || Ne != null && Ne.hasAttribute(R4t("focus-guard")) || j && (tbt(j.nodesRef.current, je).find(Ge => {
            var Xe, Be;
            return Hee((Xe = Ge.context) == null ? void 0 : Xe.elements.floating, Ne) || Hee((Be = Ge.context) == null ? void 0 : Be.elements.domReference, Ne);
          }) || V0l(j.nodesRef.current, je).find(Ge => {
            var Xe, Be, dt;
            return [(Xe = Ge.context) == null ? void 0 : Xe.elements.floating, yMi((Be = Ge.context) == null ? void 0 : Be.elements.floating)].includes(Ne) || ((dt = Ge.context) == null ? void 0 : dt.elements.domReference) === Ne;
          })));
        if (Ke === w && ee && f1l(ee, H), c && Ke !== w && !(qe != null && qe.isConnected) && WZe(sX(ee)) === sX(ee).body) {
          Uk(ee) && ee.focus();
          const Ge = K.current,
            Xe = ne(),
            Be = Xe[Ge] || Xe[Xe.length - 1] || ee;
          Uk(Be) && Be.focus();
        }
        if (y.current.insideReactTree) {
          y.current.insideReactTree = !1;
          return;
        }
        (D || !l) && Ne && it && !X.current && Ne !== g1l() && (Z.current = !0, v(!1, Re, "focus-out"));
      });
    }
    const ye = !!(!j && q);
    function ke() {
      aX(Q), y.current.insideReactTree = !0, Q.current = window.setTimeout(() => {
        y.current.insideReactTree = !1;
      });
    }
    if (E && Uk(w)) return w.addEventListener("focusout", Ce), w.addEventListener("pointerdown", me), E.addEventListener("focusout", Ce), ye && E.addEventListener("focusout", ke, !0), () => {
      w.removeEventListener("focusout", Ce), w.removeEventListener("pointerdown", me), E.removeEventListener("focusout", Ce), ye && E.removeEventListener("focusout", ke, !0);
    };
  }, [i, w, E, ee, l, j, q, v, h, c, ne, D, x, H, y]);
  const ce = tl.useRef(null),
    le = tl.useRef(null),
    ue = m1l([ce, q?.beforeInsideRef]),
    de = m1l([le, q?.afterInsideRef]);
  tl.useEffect(() => {
    var me, Ce;
    if (i || !E) return;
    const ye = Array.from((q == null || (me = q.portalNode) == null ? void 0 : me.querySelectorAll("[" + R4t("portal") + "]")) || []),
      Re = (Ce = (j ? V0l(j.nodesRef.current, x()) : []).find(qe => {
        var je;
        return ows(((je = qe.context) == null ? void 0 : je.elements.domReference) || null);
      })) == null || (Ce = Ce.context) == null ? void 0 : Ce.elements.domReference,
      Ne = [E, Re, ...ye, ...A(), z.current, Y.current, ce.current, le.current, q?.beforeOutsideRef.current, q?.afterOutsideRef.current, H.current.includes("reference") || D ? w : null].filter(qe => qe != null),
      Ke = l || D ? p1l(Ne, !F, F) : p1l(Ne);
    return () => {
      Ke();
    };
  }, [i, w, E, l, H, q, D, O, F, j, x, A]), ER(() => {
    if (i || !Uk(ee)) return;
    const me = sX(ee),
      Ce = WZe(me);
    queueMicrotask(() => {
      const ye = oe(ee),
        ke = B.current,
        Re = (typeof ke == "number" ? ye[ke] : ke.current) || ee,
        Ne = Hee(ee, Ce);
      !M && !Ne && f && nbt(Re, {
        preventScroll: Re === ee
      });
    });
  }, [i, f, ee, M, oe, B]), ER(() => {
    if (i || !ee) return;
    const me = sX(ee),
      Ce = WZe(me);
    xdf(Ce);
    function ye(Ne) {
      let {
        reason: Ke,
        event: qe,
        nested: je
      } = Ne;
      if (["hover", "safe-polygon"].includes(Ke) && qe.type === "mouseleave" && (Z.current = !0), Ke === "outside-press") if (je) Z.current = !1;else if (q0l(qe) || z0l(qe)) Z.current = !1;else {
        let it = !1;
        document.createElement("div").focus({
          get preventScroll() {
            return it = !0, !1;
          }
        }), it ? Z.current = !1 : Z.current = !0;
      }
    }
    b.on("openchange", ye);
    const ke = me.createElement("span");
    ke.setAttribute("tabindex", "-1"), ke.setAttribute("aria-hidden", "true"), Object.assign(ke.style, G1n), te && w && w.insertAdjacentElement("afterend", ke);
    function Re() {
      if (typeof G.current == "boolean") {
        const Ne = w || g1l();
        return Ne && Ne.isConnected ? Ne : ke;
      }
      return G.current.current || ke;
    }
    return () => {
      b.off("openchange", ye);
      const Ne = WZe(me),
        Ke = Hee(E, Ne) || j && tbt(j.nodesRef.current, x(), !1).some(je => {
          var it;
          return Hee((it = je.context) == null ? void 0 : it.elements.floating, Ne);
        }),
        qe = Re();
      queueMicrotask(() => {
        const je = Adf(qe);
        G.current && !Z.current && Uk(je) && (!(je !== Ne && Ne !== me.body) || Ke) && je.focus({
          preventScroll: !0
        }), ke.remove();
      });
    };
  }, [i, E, ee, G, y, b, j, te, w, x]), tl.useEffect(() => (queueMicrotask(() => {
    Z.current = !1;
  }), () => {
    queueMicrotask(fws);
  }), [i]), ER(() => {
    if (!i && q) return q.setFocusManagerState({
      modal: l,
      closeOnFocusOut: h,
      open: f,
      onOpenChange: v,
      domReference: w
    }), () => {
      q.setFocusManagerState(null);
    };
  }, [i, q, l, f, v, h, w]), ER(() => {
    i || ee && f1l(ee, H);
  }, [i, ee, H]);
  function pe(me) {
    return i || !u || !l ? null : m_e(F1l, {
      ref: me === "start" ? z : Y,
      onClick: Ce => v(!1, Ce.nativeEvent),
      children: typeof u == "string" ? u : "Dismiss"
    });
  }
  const fe = !i && O && (l ? !D : !0) && (te || l);
  return o1l(ydf, {
    children: [fe && m_e(j1n, {
      "data-type": "inside",
      ref: ue,
      onFocus: me => {
        if (l) {
          const ye = oe();
          nbt(r[0] === "reference" ? ye[0] : ye[ye.length - 1]);
        } else if (q != null && q.preserveTabOrder && q.portalNode) if (Z.current = !1, F1n(me, q.portalNode)) {
          const ye = wMi(w);
          ye?.focus();
        } else {
          var Ce;
          (Ce = q.beforeOutsideRef.current) == null || Ce.focus();
        }
      }
    }), !D && pe("start"), n, pe("end"), fe && m_e(j1n, {
      "data-type": "inside",
      ref: de,
      onFocus: me => {
        if (l) nbt(oe()[0]);else if (q != null && q.preserveTabOrder && q.portalNode) if (h && (Z.current = !0), F1n(me, q.portalNode)) {
          const ye = cws(w);
          ye?.focus();
        } else {
          var Ce;
          (Ce = q.afterOutsideRef.current) == null || Ce.focus();
        }
      }
    })]
  });
}
function Rdf() {
  const e = W0l(),
    t = /iP(hone|ad|od)|iOS/.test(e) || e === "MacIntel" && navigator.maxTouchPoints > 1,
    n = document.body.style,
    r = Math.round(document.documentElement.getBoundingClientRect().left) + document.documentElement.scrollLeft ? "paddingLeft" : "paddingRight",
    s = window.innerWidth - document.documentElement.clientWidth,
    o = n.left ? parseFloat(n.left) : window.scrollX,
    a = n.top ? parseFloat(n.top) : window.scrollY;
  if (n.overflow = "hidden", n.setProperty(Ows, s + "px"), s && (n[r] = s + "px"), t) {
    var c, l;
    const u = ((c = window.visualViewport) == null ? void 0 : c.offsetLeft) || 0,
      h = ((l = window.visualViewport) == null ? void 0 : l.offsetTop) || 0;
    Object.assign(n, {
      position: "fixed",
      top: -(a - Math.floor(h)) + "px",
      left: -(o - Math.floor(u)) + "px",
      right: "0"
    });
  }
  return () => {
    Object.assign(n, {
      overflow: "",
      [r]: ""
    }), n.removeProperty(Ows), t && (Object.assign(n, {
      position: "",
      top: "",
      left: "",
      right: ""
    }), window.scrollTo(o, a));
  };
}
function v1l(e) {
  return Uk(e.target) && e.target.tagName === "BUTTON";
}
function Mdf(e) {
  return Uk(e.target) && e.target.tagName === "A";
}
function _1l(e) {
  return j0l(e);
}
function vws(e, t) {
  t === void 0 && (t = {});
  const {
      open: n,
      onOpenChange: i,
      dataRef: r,
      elements: {
        domReference: s
      }
    } = e,
    {
      enabled: o = !0,
      event: a = "click",
      toggle: c = !0,
      ignoreMouse: l = !1,
      keyboardHandlers: u = !0,
      stickIfOpen: h = !0
    } = t,
    p = tl.useRef(),
    g = tl.useRef(!1),
    f = tl.useMemo(() => ({
      onPointerDown(v) {
        p.current = v.pointerType;
      },
      onMouseDown(v) {
        const b = p.current;
        v.button === 0 && a !== "click" && (N1n(b, !0) && l || (n && c && (!(r.current.openEvent && h) || r.current.openEvent.type === "mousedown") ? i(!1, v.nativeEvent, "click") : (v.preventDefault(), i(!0, v.nativeEvent, "click"))));
      },
      onClick(v) {
        const b = p.current;
        if (a === "mousedown" && p.current) {
          p.current = void 0;
          return;
        }
        N1n(b, !0) && l || (n && c && (!(r.current.openEvent && h) || r.current.openEvent.type === "click") ? i(!1, v.nativeEvent, "click") : i(!0, v.nativeEvent, "click"));
      },
      onKeyDown(v) {
        p.current = void 0, !(v.defaultPrevented || !u || v1l(v)) && (v.key === " " && !_1l(s) && (v.preventDefault(), g.current = !0), !Mdf(v) && v.key === "Enter" && i(!(n && c), v.nativeEvent, "click"));
      },
      onKeyUp(v) {
        v.defaultPrevented || !u || v1l(v) || _1l(s) || v.key === " " && g.current && (g.current = !1, i(!(n && c), v.nativeEvent, "click"));
      }
    }), [r, s, a, l, u, i, n, h, c]);
  return tl.useMemo(() => o ? {
    reference: f
  } : {}, [o, f]);
}
function _ws(e, t) {
  t === void 0 && (t = {});
  const {
      open: n,
      onOpenChange: i,
      elements: r,
      dataRef: s
    } = e,
    {
      enabled: o = !0,
      escapeKey: a = !0,
      outsidePress: c = !0,
      outsidePressEvent: l = "pointerdown",
      referencePress: u = !1,
      referencePressEvent: h = "pointerdown",
      ancestorScroll: p = !1,
      bubbles: g,
      capture: f
    } = t,
    v = h4e(),
    b = H6(typeof c == "function" ? c : () => !1),
    y = typeof c == "function" ? b : c,
    w = tl.useRef(!1),
    {
      escapeKey: E,
      outsidePress: x
    } = Bws(g),
    {
      escapeKey: A,
      outsidePress: M
    } = Bws(f),
    D = tl.useRef(!1),
    L = H6(j => {
      var q;
      if (!n || !o || !a || j.key !== "Escape" || D.current) return;
      const z = (q = s.current.floatingContext) == null ? void 0 : q.nodeId,
        Y = v ? tbt(v.nodesRef.current, z) : [];
      if (!E && (j.stopPropagation(), Y.length > 0)) {
        let Z = !0;
        if (Y.forEach(X => {
          var K;
          if ((K = X.context) != null && K.open && !X.context.dataRef.current.__escapeKeyBubbles) {
            Z = !1;
            return;
          }
        }), !Z) return;
      }
      i(!1, mdf(j) ? j.nativeEvent : j, "escape-key");
    }),
    O = H6(j => {
      var q;
      const z = () => {
        var Y;
        L(j), (Y = GZe(j)) == null || Y.removeEventListener("keydown", z);
      };
      (q = GZe(j)) == null || q.addEventListener("keydown", z);
    }),
    F = H6(j => {
      var q;
      const z = s.current.insideReactTree;
      s.current.insideReactTree = !1;
      const Y = w.current;
      if (w.current = !1, l === "click" && Y || z || typeof y == "function" && !y(j)) return;
      const Z = GZe(j),
        X = "[" + R4t("inert") + "]",
        K = sX(r.floating).querySelectorAll(X);
      let Q = R_(Z) ? Z : null;
      for (; Q && !que(Q);) {
        const oe = Gve(Q);
        if (que(oe) || !R_(oe)) break;
        Q = oe;
      }
      if (K.length && R_(Z) && !hdf(Z) && !Hee(Z, r.floating) && Array.from(K).every(oe => !Hee(Q, oe))) return;
      if (Uk(Z) && G) {
        const oe = que(Z),
          ce = zY(Z),
          le = /auto|scroll/,
          ue = oe || le.test(ce.overflowX),
          de = oe || le.test(ce.overflowY),
          pe = ue && Z.clientWidth > 0 && Z.scrollWidth > Z.clientWidth,
          fe = de && Z.clientHeight > 0 && Z.scrollHeight > Z.clientHeight,
          me = ce.direction === "rtl",
          Ce = fe && (me ? j.offsetX <= Z.offsetWidth - Z.clientWidth : j.offsetX > Z.clientWidth),
          ye = pe && j.offsetY > Z.clientHeight;
        if (Ce || ye) return;
      }
      const te = (q = s.current.floatingContext) == null ? void 0 : q.nodeId,
        ee = v && tbt(v.nodesRef.current, te).some(oe => {
          var ce;
          return sws(j, (ce = oe.context) == null ? void 0 : ce.elements.floating);
        });
      if (sws(j, r.floating) || sws(j, r.domReference) || ee) return;
      const ne = v ? tbt(v.nodesRef.current, te) : [];
      if (ne.length > 0) {
        let oe = !0;
        if (ne.forEach(ce => {
          var le;
          if ((le = ce.context) != null && le.open && !ce.context.dataRef.current.__outsidePressBubbles) {
            oe = !1;
            return;
          }
        }), !oe) return;
      }
      i(!1, j, "outside-press");
    }),
    H = H6(j => {
      var q;
      const z = () => {
        var Y;
        F(j), (Y = GZe(j)) == null || Y.removeEventListener(l, z);
      };
      (q = GZe(j)) == null || q.addEventListener(l, z);
    });
  tl.useEffect(() => {
    if (!n || !o) return;
    s.current.__escapeKeyBubbles = E, s.current.__outsidePressBubbles = x;
    let j = -1;
    function q(K) {
      i(!1, K, "ancestor-scroll");
    }
    function z() {
      window.clearTimeout(j), D.current = !0;
    }
    function Y() {
      j = window.setTimeout(() => {
        D.current = !1;
      }, tIi() ? 5 : 0);
    }
    const Z = sX(r.floating);
    a && (Z.addEventListener("keydown", A ? O : L, A), Z.addEventListener("compositionstart", z), Z.addEventListener("compositionend", Y)), y && Z.addEventListener(l, M ? H : F, M);
    let X = [];
    return p && (R_(r.domReference) && (X = dDe(r.domReference)), R_(r.floating) && (X = X.concat(dDe(r.floating))), !R_(r.reference) && r.reference && r.reference.contextElement && (X = X.concat(dDe(r.reference.contextElement)))), X = X.filter(K => {
      var Q;
      return K !== ((Q = Z.defaultView) == null ? void 0 : Q.visualViewport);
    }), X.forEach(K => {
      K.addEventListener("scroll", q, {
        passive: !0
      });
    }), () => {
      a && (Z.removeEventListener("keydown", A ? O : L, A), Z.removeEventListener("compositionstart", z), Z.removeEventListener("compositionend", Y)), y && Z.removeEventListener(l, M ? H : F, M), X.forEach(K => {
        K.removeEventListener("scroll", q);
      }), window.clearTimeout(j);
    };
  }, [s, r, a, y, l, n, i, p, o, E, x, L, A, O, F, M, H]), tl.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, y, l]);
  const B = tl.useMemo(() => ({
      onKeyDown: L,
      ...(u && {
        [U1l[h]]: j => {
          i(!1, j.nativeEvent, "reference-press");
        },
        ...(h !== "click" && {
          onClick(j) {
            i(!1, j.nativeEvent, "reference-press");
          }
        })
      })
    }), [L, i, u, h]),
    G = tl.useMemo(() => ({
      onKeyDown: L,
      onMouseDown() {
        w.current = !0;
      },
      onMouseUp() {
        w.current = !0;
      },
      [$1l[l]]: () => {
        s.current.insideReactTree = !0;
      }
    }), [L, l, s]);
  return tl.useMemo(() => o ? {
    reference: B,
    floating: G
  } : {}, [o, B, G]);
}
function Ddf(e) {
  const {
      open: t = !1,
      onOpenChange: n,
      elements: i
    } = e,
    r = U1n(),
    s = tl.useRef({}),
    [o] = tl.useState(() => l1l()),
    a = DDe() != null;
  if (process.env.NODE_ENV !== "production") {
    const g = i.reference;
    g && !R_(g) && wdf("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `refs.setPositionReference()`", "instead.");
  }
  const [c, l] = tl.useState(i.reference),
    u = H6((g, f, v) => {
      s.current.openEvent = g ? f : void 0, o.emit("openchange", {
        open: g,
        event: f,
        reason: v,
        nested: a
      }), n?.(g, f, v);
    }),
    h = tl.useMemo(() => ({
      setPositionReference: l
    }), []),
    p = tl.useMemo(() => ({
      reference: c || i.reference || null,
      floating: i.floating || null,
      domReference: i.reference
    }), [c, i.reference, i.floating]);
  return tl.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: u,
    elements: p,
    events: o,
    floatingId: r,
    refs: h
  }), [t, u, p, o, r, h]);
}
function xMi(e) {
  e === void 0 && (e = {});
  const {
      nodeId: t
    } = e,
    n = Ddf({
      ...e,
      elements: {
        reference: null,
        floating: null,
        ...e.elements
      }
    }),
    i = e.rootContext || n,
    r = i.elements,
    [s, o] = tl.useState(null),
    [a, c] = tl.useState(null),
    u = r?.domReference || s,
    h = tl.useRef(null),
    p = h4e();
  ER(() => {
    u && (h.current = u);
  }, [u]);
  const g = mkl({
      ...e,
      elements: {
        ...r,
        ...(a && {
          reference: a
        })
      }
    }),
    f = tl.useCallback(E => {
      const x = R_(E) ? {
        getBoundingClientRect: () => E.getBoundingClientRect(),
        getClientRects: () => E.getClientRects(),
        contextElement: E
      } : E;
      c(x), g.refs.setReference(x);
    }, [g.refs]),
    v = tl.useCallback(E => {
      (R_(E) || E === null) && (h.current = E, o(E)), (R_(g.refs.reference.current) || g.refs.reference.current === null || E !== null && !R_(E)) && g.refs.setReference(E);
    }, [g.refs]),
    b = tl.useMemo(() => ({
      ...g.refs,
      setReference: v,
      setPositionReference: f,
      domReference: h
    }), [g.refs, v, f]),
    y = tl.useMemo(() => ({
      ...g.elements,
      domReference: u
    }), [g.elements, u]),
    w = tl.useMemo(() => ({
      ...g,
      ...i,
      refs: b,
      elements: y,
      nodeId: t
    }), [g, b, y, t, i]);
  return ER(() => {
    i.dataRef.current.floatingContext = w;
    const E = p?.nodesRef.current.find(x => x.id === t);
    E && (E.context = w);
  }), tl.useMemo(() => ({
    ...g,
    context: w,
    refs: b,
    elements: y
  }), [g, b, y, w]);
}
function bws(e, t, n) {
  const i = new Map(),
    r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [Cws]: o,
      [Tws]: a,
      ...c
    } = e;
    s = c;
  }
  return {
    ...(n === "floating" && {
      tabIndex: -1,
      [x1l]: ""
    }),
    ...s,
    ...t.map(o => {
      const a = o ? o[n] : null;
      return typeof a == "function" ? e ? a(e) : null : a;
    }).concat(e).reduce((o, a) => (a && Object.entries(a).forEach(c => {
      let [l, u] = c;
      if (!(r && [Cws, Tws].includes(l))) if (l.indexOf("on") === 0) {
        if (i.has(l) || i.set(l, []), typeof u == "function") {
          var h;
          (h = i.get(l)) == null || h.push(u), o[l] = function () {
            for (var p, g = arguments.length, f = new Array(g), v = 0; v < g; v++) f[v] = arguments[v];
            return (p = i.get(l)) == null ? void 0 : p.map(b => b(...f)).find(b => b !== void 0);
          };
        }
      } else o[l] = u;
    }), o), {})
  };
}
function yws(e) {
  e === void 0 && (e = []);
  const t = e.map(a => a?.reference),
    n = e.map(a => a?.floating),
    i = e.map(a => a?.item),
    r = tl.useCallback(a => bws(a, e, "reference"), t),
    s = tl.useCallback(a => bws(a, e, "floating"), n),
    o = tl.useCallback(a => bws(a, e, "item"), i);
  return tl.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: o
  }), [r, s, o]);
}
function AMi(e, t, n) {
  switch (e) {
    case "vertical":
      return t;
    case "horizontal":
      return n;
    default:
      return t || n;
  }
}
function RMi(e, t) {
  return AMi(t, e === MMi || e === D4t, e === ibt || e === rbt);
}
function Sws(e, t, n) {
  return AMi(t, e === D4t, n ? e === ibt : e === rbt) || e === "Enter" || e === " " || e === "";
}
function b1l(e, t, n) {
  return AMi(t, n ? e === ibt : e === rbt, e === D4t);
}
function y1l(e, t, n, i) {
  const r = n ? e === rbt : e === ibt,
    s = e === MMi;
  return t === "both" || t === "horizontal" && i && i > 1 ? e === H1l : AMi(t, r, s);
}