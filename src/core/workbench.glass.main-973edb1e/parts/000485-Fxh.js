function Fxh() {
  const t = new Map();
  return {
    emit(e, n) {
      var i;
      (i = t.get(e)) == null || i.forEach(r => r(n));
    },
    on(e, n) {
      t.has(e) || t.set(e, new Set()), t.get(e).add(n);
    },
    off(e, n) {
      var i;
      (i = t.get(e)) == null || i.delete(n);
    }
  };
}
function Nua(t) {
  const e = wpi(),
    n = qit(),
    i = _We(),
    r = t || i;
  return K3(() => {
    if (!e) return;
    const s = {
      id: e,
      parentId: r
    };
    return n?.addNode(s), () => {
      n?.removeNode(s);
    };
  }, [n, e, r]), e;
}
function Lua(t) {
  const {
      children: e,
      id: n
    } = t,
    i = _We();
  return ZRe(Qua.Provider, {
    value: cu.useMemo(() => ({
      id: n,
      parentId: i
    }), [n, i]),
    children: e
  });
}
function Bxh(t) {
  const {
      children: e
    } = t,
    n = cu.useRef([]),
    i = cu.useCallback(o => {
      n.current = [...n.current, o];
    }, []),
    r = cu.useCallback(o => {
      n.current = n.current.filter(a => a !== o);
    }, []),
    [s] = cu.useState(() => Fxh());
  return ZRe(Zua.Provider, {
    value: cu.useMemo(() => ({
      nodesRef: n,
      addNode: i,
      removeNode: r,
      events: s
    }), [i, r, s]),
    children: e
  });
}
function G1n(t) {
  return "data-floating-ui-" + t;
}
function Woe(t) {
  t.current !== -1 && (clearTimeout(t.current), t.current = -1);
}
function Oua(t, e, n) {
  if (n && !_pi(n)) return 0;
  if (typeof t == "number") return t;
  if (typeof t == "function") {
    const i = t();
    return typeof i == "number" ? i : i?.[e];
  }
  return t?.[e];
}
function Fua(t) {
  return typeof t == "function" ? t() : t;
}
function Uxh(t, e) {
  e === void 0 && (e = {});
  const {
      open: n,
      onOpenChange: i,
      dataRef: r,
      events: s,
      elements: o
    } = t,
    {
      enabled: a = !0,
      delay: l = 0,
      handleClose: c = null,
      mouseOnly: u = !1,
      restMs: d = 0,
      move: h = !0
    } = e,
    p = qit(),
    f = _We(),
    g = UZ(c),
    _ = UZ(l),
    b = UZ(n),
    y = UZ(d),
    S = cu.useRef(),
    k = cu.useRef(-1),
    w = cu.useRef(),
    T = cu.useRef(-1),
    I = cu.useRef(!0),
    A = cu.useRef(!1),
    P = cu.useRef(() => {}),
    M = cu.useRef(!1),
    N = jW(() => {
      var W;
      const z = (W = r.current.openEvent) == null ? void 0 : W.type;
      return z?.includes("mouse") && z !== "mousedown";
    });
  cu.useEffect(() => {
    if (!a) return;
    function W(z) {
      let {
        open: K
      } = z;
      K || (Woe(k), Woe(T), I.current = !0, M.current = !1);
    }
    return s.on("openchange", W), () => {
      s.off("openchange", W);
    };
  }, [a, s]), cu.useEffect(() => {
    if (!a || !g.current || !n) return;
    function W(K) {
      N() && i(!1, K, "hover");
    }
    const z = $oe(o.floating).documentElement;
    return z.addEventListener("mouseleave", W), () => {
      z.removeEventListener("mouseleave", W);
    };
  }, [o.floating, n, i, a, g, N]);
  const O = cu.useCallback(function (W, z, K) {
      z === void 0 && (z = !0), K === void 0 && (K = "hover");
      const G = Oua(_.current, "close", S.current);
      G && !w.current ? (Woe(k), k.current = window.setTimeout(() => i(!1, W, K), G)) : z && (Woe(k), i(!1, W, K));
    }, [_, i]),
    U = jW(() => {
      P.current(), w.current = void 0;
    }),
    j = jW(() => {
      if (A.current) {
        const W = $oe(o.floating).body;
        W.style.pointerEvents = "", W.removeAttribute(Jua), A.current = !1;
      }
    }),
    $ = jW(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  cu.useEffect(() => {
    if (!a) return;
    function W(Q) {
      if (Woe(k), I.current = !1, u && !_pi(S.current) || Fua(y.current) > 0 && !Oua(_.current, "open")) return;
      const X = Oua(_.current, "open", S.current);
      X ? k.current = window.setTimeout(() => {
        b.current || i(!0, Q, "hover");
      }, X) : n || i(!0, Q, "hover");
    }
    function z(Q) {
      if ($()) {
        j();
        return;
      }
      P.current();
      const X = $oe(o.floating);
      if (Woe(T), M.current = !1, g.current && r.current.floatingContext) {
        n || Woe(k), w.current = g.current({
          ...r.current.floatingContext,
          tree: p,
          x: Q.clientX,
          y: Q.clientY,
          onClose() {
            j(), U(), $() || O(Q, !0, "safe-polygon");
          }
        });
        const te = w.current;
        X.addEventListener("mousemove", te), P.current = () => {
          X.removeEventListener("mousemove", te);
        };
        return;
      }
      (S.current === "touch" ? !Ahe(o.floating, Q.relatedTarget) : !0) && O(Q);
    }
    function K(Q) {
      $() || r.current.floatingContext && (g.current == null || g.current({
        ...r.current.floatingContext,
        tree: p,
        x: Q.clientX,
        y: Q.clientY,
        onClose() {
          j(), U(), $() || O(Q);
        }
      })(Q));
    }
    function G() {
      Woe(k);
    }
    function Y(Q) {
      $() || O(Q, !1);
    }
    if (Vb(o.domReference)) {
      const Q = o.domReference,
        X = o.floating;
      return n && Q.addEventListener("mouseleave", K), h && Q.addEventListener("mousemove", W, {
        once: !0
      }), Q.addEventListener("mouseenter", W), Q.addEventListener("mouseleave", z), X && (X.addEventListener("mouseleave", K), X.addEventListener("mouseenter", G), X.addEventListener("mouseleave", Y)), () => {
        n && Q.removeEventListener("mouseleave", K), h && Q.removeEventListener("mousemove", W), Q.removeEventListener("mouseenter", W), Q.removeEventListener("mouseleave", z), X && (X.removeEventListener("mouseleave", K), X.removeEventListener("mouseenter", G), X.removeEventListener("mouseleave", Y));
      };
    }
  }, [o, a, t, u, h, O, U, j, i, n, b, p, _, g, r, $, y]), K3(() => {
    var W;
    if (a && n && (W = g.current) != null && (W = W.__options) != null && W.blockPointerEvents && N()) {
      A.current = !0;
      const K = o.floating;
      if (Vb(o.domReference) && K) {
        var z;
        const G = $oe(o.floating).body;
        G.setAttribute(Jua, "");
        const Y = o.domReference,
          Q = p == null || (z = p.nodesRef.current.find(X => X.id === f)) == null || (z = z.context) == null ? void 0 : z.elements.floating;
        return Q && (Q.style.pointerEvents = ""), G.style.pointerEvents = "none", Y.style.pointerEvents = "auto", K.style.pointerEvents = "auto", () => {
          G.style.pointerEvents = "", Y.style.pointerEvents = "", K.style.pointerEvents = "";
        };
      }
    }
  }, [a, n, f, o, p, g, N]), K3(() => {
    n || (S.current = void 0, M.current = !1, U(), j());
  }, [n, U, j]), cu.useEffect(() => () => {
    U(), Woe(k), Woe(T), j();
  }, [a, o.domReference, U, j]);
  const H = cu.useMemo(() => {
    function W(z) {
      S.current = z.pointerType;
    }
    return {
      onPointerDown: W,
      onPointerEnter: W,
      onMouseMove(z) {
        const {
          nativeEvent: K
        } = z;
        function G() {
          !I.current && !b.current && i(!0, K, "hover");
        }
        u && !_pi(S.current) || n || Fua(y.current) === 0 || M.current && z.movementX ** 2 + z.movementY ** 2 < 2 || (Woe(T), S.current === "touch" ? G() : (M.current = !0, T.current = window.setTimeout(G, Fua(y.current))));
      }
    };
  }, [u, i, n, b, y]);
  return cu.useMemo(() => a ? {
    reference: H
  } : {}, [a, H]);
}
function _jt(t, e) {
  e === void 0 && (e = {});
  const {
    preventScroll: n = !1,
    cancelPrevious: i = !0,
    sync: r = !1
  } = e;
  i && cancelAnimationFrame(eda);
  const s = () => t?.focus({
    preventScroll: n
  });
  r ? s() : eda = requestAnimationFrame(s);
}
function Bua(t, e) {
  if (!t || !e) return !1;
  const n = e.getRootNode == null ? void 0 : e.getRootNode();
  if (t.contains(e)) return !0;
  if (n && mSt(n)) {
    let i = e;
    for (; i;) {
      if (t === i) return !0;
      i = i.parentNode || i.host;
    }
  }
  return !1;
}
function Vx1(t) {
  return "composedPath" in t ? t.composedPath()[0] : t.target;
}
function Kx1(t) {
  return t?.ownerDocument || document;
}
function jxh(t) {
  return t === "inert" ? Sjt.inert : t === "aria-hidden" ? Sjt["aria-hidden"] : Sjt.none;
}
function Yx1(t, e, n, i) {
  const r = "data-floating-ui-inert",
    s = i ? "inert" : n ? "aria-hidden" : null,
    o = cAh(e, t),
    a = new Set(),
    l = new Set(o),
    c = [];
  Epi[r] || (Epi[r] = new WeakMap());
  const u = Epi[r];
  o.forEach(d), h(e), a.clear();
  function d(p) {
    !p || a.has(p) || (a.add(p), p.parentNode && d(p.parentNode));
  }
  function h(p) {
    !p || l.has(p) || [].forEach.call(p.children, f => {
      if (HY(f) !== "script") if (a.has(f)) h(f);else {
        const g = s ? f.getAttribute(s) : null,
          _ = g !== null && g !== "false",
          b = jxh(s),
          y = (b.get(f) || 0) + 1,
          S = (u.get(f) || 0) + 1;
        b.set(f, y), u.set(f, S), c.push(f), y === 1 && _ && Tpi.add(f), S === 1 && f.setAttribute(r, ""), !_ && s && f.setAttribute(s, s === "inert" ? "" : "true");
      }
    });
  }
  return iOr++, () => {
    c.forEach(p => {
      const f = jxh(s),
        _ = (f.get(p) || 0) - 1,
        b = (u.get(p) || 0) - 1;
      f.set(p, _), u.set(p, b), _ || (!Tpi.has(p) && s && p.removeAttribute(s), Tpi.delete(p)), b || p.removeAttribute(r);
    }), iOr--, iOr || (Sjt.inert = new WeakMap(), Sjt["aria-hidden"] = new WeakMap(), Sjt.none = new WeakMap(), Tpi = new WeakSet(), Epi = {});
  };
}
function $xh(t, e, n) {
  e === void 0 && (e = !1), n === void 0 && (n = !1);
  const i = Kx1(t[0]).body;
  return Yx1(t.concat(Array.from(i.querySelectorAll('[aria-live],[role="status"],output'))), i, e, n);
}
function Xx1(t) {
  t === void 0 && (t = {});
  const {
      id: e,
      root: n
    } = t,
    i = wpi(),
    r = rda(),
    [s, o] = cu.useState(null),
    a = cu.useRef(null);
  return K3(() => () => {
    s?.remove(), queueMicrotask(() => {
      a.current = null;
    });
  }, [s]), K3(() => {
    if (!i || a.current) return;
    const l = e ? document.getElementById(e) : null;
    if (!l) return;
    const c = document.createElement("div");
    c.id = i, c.setAttribute(ida, ""), l.appendChild(c), a.current = c, o(c);
  }, [e, i]), K3(() => {
    if (n === null || !i || a.current) return;
    let l = n || r?.portalNode;
    l && !DMr(l) && (l = l.current), l = l || document.body;
    let c = null;
    e && (c = document.createElement("div"), c.id = e, l.appendChild(c));
    const u = document.createElement("div");
    u.id = i, u.setAttribute(ida, ""), l = c || l, l.appendChild(u), a.current = u, o(u);
  }, [e, n, i, r]), s;
}
function Spi(t) {
  const {
      children: e,
      id: n,
      root: i,
      preserveTabOrder: r = !0
    } = t,
    s = Xx1({
      id: n,
      root: i
    }),
    [o, a] = cu.useState(null),
    l = cu.useRef(null),
    c = cu.useRef(null),
    u = cu.useRef(null),
    d = cu.useRef(null),
    h = o?.modal,
    p = o?.open,
    f = !!o && !o.modal && o.open && r && !!(i || s);
  return cu.useEffect(() => {
    if (!s || !r || h) return;
    function g(_) {
      s && ypi(_) && (_.type === "focusin" ? Cxh : Hx1)(s);
    }
    return s.addEventListener("focusin", g, !0), s.addEventListener("focusout", g, !0), () => {
      s.removeEventListener("focusin", g, !0), s.removeEventListener("focusout", g, !0);
    };
  }, [s, r, h]), cu.useEffect(() => {
    s && (p || Cxh(s));
  }, [p, s]), Nxh(nda.Provider, {
    value: cu.useMemo(() => ({
      preserveTabOrder: r,
      beforeOutsideRef: l,
      afterOutsideRef: c,
      beforeInsideRef: u,
      afterInsideRef: d,
      portalNode: s,
      setFocusManagerState: a
    }), [r, s]),
    children: [f && s && ZRe(xpi, {
      "data-type": "outside",
      ref: l,
      onFocus: g => {
        if (ypi(g, s)) {
          var _;
          (_ = u.current) == null || _.focus();
        } else {
          const b = o ? o.domReference : null,
            y = Pua(b);
          y?.focus();
        }
      }
    }), f && s && ZRe("span", {
      "aria-owns": s.id,
      style: Ipi
    }), s && Lxh.createPortal(e, s), f && s && ZRe(xpi, {
      "data-type": "outside",
      ref: c,
      onFocus: g => {
        if (ypi(g, s)) {
          var _;
          (_ = d.current) == null || _.focus();
        } else {
          const b = o ? o.domReference : null,
            y = YLr(b);
          y?.focus(), o?.closeOnFocusOut && o?.onOpenChange(!1, g.nativeEvent, "focus-out");
        }
      }
    })]
  });
}
function Hxh(t) {
  return cu.useMemo(() => e => {
    t.forEach(n => {
      n && (n.current = e);
    });
  }, t);
}
function Uua() {
  zit = zit.filter(t => t.isConnected);
}
function Qx1(t) {
  Uua(), t && HY(t) !== "body" && (zit.push(t), zit.length > uAh && (zit = zit.slice(-20)));
}
function Wxh() {
  return Uua(), zit[zit.length - 1];
}
function Zx1(t) {
  const e = W1n();
  return Eua(t, e) ? t : vpi(t, e)[0] || t;
}
function Gxh(t, e) {
  var n;
  if (!e.current.includes("floating") && !((n = t.getAttribute("role")) != null && n.includes("dialog"))) return;
  const i = W1n(),
    s = mxh(t, i).filter(a => {
      const l = a.getAttribute("data-tabindex") || "";
      return Eua(a, i) || a.hasAttribute("data-tabindex") && !l.startsWith("-");
    }),
    o = t.getAttribute("tabindex");
  e.current.includes("floating") || s.length === 0 ? o !== "0" && t.setAttribute("tabindex", "0") : (o !== "-1" || t.hasAttribute("data-tabindex") && t.getAttribute("data-tabindex") !== "-1") && (t.setAttribute("tabindex", "-1"), t.setAttribute("data-tabindex", "-1"));
}
function JLr(t) {
  const {
      context: e,
      children: n,
      disabled: i = !1,
      order: r = ["content"],
      guards: s = !0,
      initialFocus: o = 0,
      returnFocus: a = !0,
      restoreFocus: l = !1,
      modal: c = !0,
      visuallyHiddenDismiss: u = !1,
      closeOnFocusOut: d = !0,
      outsideElementsInert: h = !1,
      getInsideElements: p = () => []
    } = t,
    {
      open: f,
      onOpenChange: g,
      events: _,
      dataRef: b,
      elements: {
        domReference: y,
        floating: S
      }
    } = e,
    k = jW(() => {
      var ae;
      return (ae = b.current.floatingContext) == null ? void 0 : ae.nodeId;
    }),
    w = jW(p),
    T = typeof o == "number" && o < 0,
    I = Aua(y) && T,
    A = lAh(),
    P = A ? s : !0,
    M = !P || A && h,
    N = UZ(r),
    O = UZ(o),
    U = UZ(a),
    j = qit(),
    $ = rda(),
    H = cu.useRef(null),
    W = cu.useRef(null),
    z = cu.useRef(!1),
    K = cu.useRef(!1),
    G = cu.useRef(-1),
    Y = cu.useRef(-1),
    Q = $ != null,
    X = zLr(S),
    ee = jW(function (ae) {
      return ae === void 0 && (ae = X), ae ? vpi(ae, W1n()) : [];
    }),
    te = jW(ae => {
      const de = ee(ae);
      return N.current.map(ue => y && ue === "reference" ? y : X && ue === "floating" ? X : de).filter(Boolean).flat();
    });
  cu.useEffect(() => {
    if (i || !c) return;
    function ae(ue) {
      if (ue.key === "Tab") {
        Ahe(X, tkt($oe(X))) && ee().length === 0 && !I && vne(ue);
        const pe = te(),
          me = nkt(ue);
        N.current[0] === "reference" && me === y && (vne(ue), ue.shiftKey ? _jt(pe[pe.length - 1]) : _jt(pe[1])), N.current[1] === "floating" && me === X && ue.shiftKey && (vne(ue), _jt(pe[0]));
      }
    }
    const de = $oe(X);
    return de.addEventListener("keydown", ae), () => {
      de.removeEventListener("keydown", ae);
    };
  }, [i, y, X, c, N, I, ee, te]), cu.useEffect(() => {
    if (i || !S) return;
    function ae(de) {
      const ue = nkt(de),
        me = ee().indexOf(ue);
      me !== -1 && (G.current = me);
    }
    return S.addEventListener("focusin", ae), () => {
      S.removeEventListener("focusin", ae);
    };
  }, [i, S, ee]), cu.useEffect(() => {
    if (i || !d) return;
    function ae() {
      K.current = !0, setTimeout(() => {
        K.current = !1;
      });
    }
    function de(me) {
      const fe = me.relatedTarget,
        be = me.currentTarget,
        ge = nkt(me);
      queueMicrotask(() => {
        const _e = k(),
          Ee = !(Ahe(y, fe) || Ahe(S, fe) || Ahe(fe, S) || Ahe($?.portalNode, fe) || fe != null && fe.hasAttribute(G1n("focus-guard")) || j && (vjt(j.nodesRef.current, _e).find(ye => {
            var Te, Ce;
            return Ahe((Te = ye.context) == null ? void 0 : Te.elements.floating, fe) || Ahe((Ce = ye.context) == null ? void 0 : Ce.elements.domReference, fe);
          }) || bxh(j.nodesRef.current, _e).find(ye => {
            var Te, Ce, De;
            return [(Te = ye.context) == null ? void 0 : Te.elements.floating, zLr((Ce = ye.context) == null ? void 0 : Ce.elements.floating)].includes(fe) || ((De = ye.context) == null ? void 0 : De.elements.domReference) === fe;
          })));
        if (be === y && X && Gxh(X, N), l && be !== y && !(ge != null && ge.isConnected) && tkt($oe(X)) === $oe(X).body) {
          MC(X) && X.focus();
          const ye = G.current,
            Te = ee(),
            Ce = Te[ye] || Te[Te.length - 1] || X;
          MC(Ce) && Ce.focus();
        }
        if (b.current.insideReactTree) {
          b.current.insideReactTree = !1;
          return;
        }
        (I || !c) && fe && Ee && !K.current && fe !== Wxh() && (z.current = !0, g(!1, me, "focus-out"));
      });
    }
    const ue = !!(!j && $);
    function pe() {
      Woe(Y), b.current.insideReactTree = !0, Y.current = window.setTimeout(() => {
        b.current.insideReactTree = !1;
      });
    }
    if (S && MC(y)) return y.addEventListener("focusout", de), y.addEventListener("pointerdown", ae), S.addEventListener("focusout", de), ue && S.addEventListener("focusout", pe, !0), () => {
      y.removeEventListener("focusout", de), y.removeEventListener("pointerdown", ae), S.removeEventListener("focusout", de), ue && S.removeEventListener("focusout", pe, !0);
    };
  }, [i, y, S, X, c, j, $, g, d, l, ee, I, k, N, b]);
  const ie = cu.useRef(null),
    re = cu.useRef(null),
    se = Hxh([ie, $?.beforeInsideRef]),
    oe = Hxh([re, $?.afterInsideRef]);
  cu.useEffect(() => {
    var ae, de;
    if (i || !S) return;
    const ue = Array.from(($ == null || (ae = $.portalNode) == null ? void 0 : ae.querySelectorAll("[" + G1n("portal") + "]")) || []),
      me = (de = (j ? bxh(j.nodesRef.current, k()) : []).find(ge => {
        var _e;
        return Aua(((_e = ge.context) == null ? void 0 : _e.elements.domReference) || null);
      })) == null || (de = de.context) == null ? void 0 : de.elements.domReference,
      fe = [S, me, ...ue, ...w(), H.current, W.current, ie.current, re.current, $?.beforeOutsideRef.current, $?.afterOutsideRef.current, N.current.includes("reference") || I ? y : null].filter(ge => ge != null),
      be = c || I ? $xh(fe, !M, M) : $xh(fe);
    return () => {
      be();
    };
  }, [i, y, S, c, N, $, I, P, M, j, k, w]), K3(() => {
    if (i || !MC(X)) return;
    const ae = $oe(X),
      de = tkt(ae);
    queueMicrotask(() => {
      const ue = te(X),
        pe = O.current,
        me = (typeof pe == "number" ? ue[pe] : pe.current) || X,
        fe = Ahe(X, de);
      !T && !fe && f && _jt(me, {
        preventScroll: me === X
      });
    });
  }, [i, f, X, T, te, O]), K3(() => {
    if (i || !X) return;
    const ae = $oe(X),
      de = tkt(ae);
    Qx1(de);
    function ue(fe) {
      let {
        reason: be,
        event: ge,
        nested: _e
      } = fe;
      if (["hover", "safe-polygon"].includes(be) && ge.type === "mouseleave" && (z.current = !0), be === "outside-press") if (_e) z.current = !1;else if (yxh(ge) || Sxh(ge)) z.current = !1;else {
        let Ee = !1;
        document.createElement("div").focus({
          get preventScroll() {
            return Ee = !0, !1;
          }
        }), Ee ? z.current = !1 : z.current = !0;
      }
    }
    _.on("openchange", ue);
    const pe = ae.createElement("span");
    pe.setAttribute("tabindex", "-1"), pe.setAttribute("aria-hidden", "true"), Object.assign(pe.style, Ipi), Q && y && y.insertAdjacentElement("afterend", pe);
    function me() {
      if (typeof U.current == "boolean") {
        const fe = y || Wxh();
        return fe && fe.isConnected ? fe : pe;
      }
      return U.current.current || pe;
    }
    return () => {
      _.off("openchange", ue);
      const fe = tkt(ae),
        be = Ahe(S, fe) || j && vjt(j.nodesRef.current, k(), !1).some(_e => {
          var Ee;
          return Ahe((Ee = _e.context) == null ? void 0 : Ee.elements.floating, fe);
        }),
        ge = me();
      queueMicrotask(() => {
        const _e = Zx1(ge);
        U.current && !z.current && MC(_e) && (!(_e !== fe && fe !== ae.body) || be) && _e.focus({
          preventScroll: !0
        }), pe.remove();
      });
    };
  }, [i, S, X, U, b, _, j, Q, y, k]), cu.useEffect(() => (queueMicrotask(() => {
    z.current = !1;
  }), () => {
    queueMicrotask(Uua);
  }), [i]), K3(() => {
    if (!i && $) return $.setFocusManagerState({
      modal: c,
      closeOnFocusOut: d,
      open: f,
      onOpenChange: g,
      domReference: y
    }), () => {
      $.setFocusManagerState(null);
    };
  }, [i, $, c, f, g, d, y]), K3(() => {
    i || X && Gxh(X, N);
  }, [i, X, N]);
  function le(ae) {
    return i || !u || !c ? null : ZRe(dAh, {
      ref: ae === "start" ? H : W,
      onClick: de => g(!1, de.nativeEvent),
      children: typeof u == "string" ? u : "Dismiss"
    });
  }
  const ce = !i && P && (c ? !I : !0) && (Q || c);
  return Nxh(Wx1, {
    children: [ce && ZRe(xpi, {
      "data-type": "inside",
      ref: se,
      onFocus: ae => {
        if (c) {
          const ue = te();
          _jt(r[0] === "reference" ? ue[0] : ue[ue.length - 1]);
        } else if ($ != null && $.preserveTabOrder && $.portalNode) if (z.current = !1, ypi(ae, $.portalNode)) {
          const ue = YLr(y);
          ue?.focus();
        } else {
          var de;
          (de = $.beforeOutsideRef.current) == null || de.focus();
        }
      }
    }), !I && le("start"), n, le("end"), ce && ZRe(xpi, {
      "data-type": "inside",
      ref: oe,
      onFocus: ae => {
        if (c) _jt(te()[0]);else if ($ != null && $.preserveTabOrder && $.portalNode) if (d && (z.current = !0), ypi(ae, $.portalNode)) {
          const ue = Pua(y);
          ue?.focus();
        } else {
          var de;
          (de = $.afterOutsideRef.current) == null || de.focus();
        }
      }
    })]
  });
}
function Jx1() {
  const t = gxh(),
    e = /iP(hone|ad|od)|iOS/.test(t) || t === "MacIntel" && navigator.maxTouchPoints > 1,
    n = document.body.style,
    r = Math.round(document.documentElement.getBoundingClientRect().left) + document.documentElement.scrollLeft ? "paddingLeft" : "paddingRight",
    s = window.innerWidth - document.documentElement.clientWidth,
    o = n.left ? parseFloat(n.left) : window.scrollX,
    a = n.top ? parseFloat(n.top) : window.scrollY;
  if (n.overflow = "hidden", n.setProperty(sda, s + "px"), s && (n[r] = s + "px"), e) {
    var l, c;
    const u = ((l = window.visualViewport) == null ? void 0 : l.offsetLeft) || 0,
      d = ((c = window.visualViewport) == null ? void 0 : c.offsetTop) || 0;
    Object.assign(n, {
      position: "fixed",
      top: -(a - Math.floor(d)) + "px",
      left: -(o - Math.floor(u)) + "px",
      right: "0"
    });
  }
  return () => {
    Object.assign(n, {
      overflow: "",
      [r]: ""
    }), n.removeProperty(sda), e && (Object.assign(n, {
      position: "",
      top: "",
      left: "",
      right: ""
    }), window.scrollTo(o, a));
  };
}
function qxh(t) {
  return MC(t.target) && t.target.tagName === "BUTTON";
}
function eA1(t) {
  return MC(t.target) && t.target.tagName === "A";
}
function zxh(t) {
  return _xh(t);
}
function jua(t, e) {
  e === void 0 && (e = {});
  const {
      open: n,
      onOpenChange: i,
      dataRef: r,
      elements: {
        domReference: s
      }
    } = t,
    {
      enabled: o = !0,
      event: a = "click",
      toggle: l = !0,
      ignoreMouse: c = !1,
      keyboardHandlers: u = !0,
      stickIfOpen: d = !0
    } = e,
    h = cu.useRef(),
    p = cu.useRef(!1),
    f = cu.useMemo(() => ({
      onPointerDown(g) {
        h.current = g.pointerType;
      },
      onMouseDown(g) {
        const _ = h.current;
        g.button === 0 && a !== "click" && (_pi(_, !0) && c || (n && l && (!(r.current.openEvent && d) || r.current.openEvent.type === "mousedown") ? i(!1, g.nativeEvent, "click") : (g.preventDefault(), i(!0, g.nativeEvent, "click"))));
      },
      onClick(g) {
        const _ = h.current;
        if (a === "mousedown" && h.current) {
          h.current = void 0;
          return;
        }
        _pi(_, !0) && c || (n && l && (!(r.current.openEvent && d) || r.current.openEvent.type === "click") ? i(!1, g.nativeEvent, "click") : i(!0, g.nativeEvent, "click"));
      },
      onKeyDown(g) {
        h.current = void 0, !(g.defaultPrevented || !u || qxh(g)) && (g.key === " " && !zxh(s) && (g.preventDefault(), p.current = !0), !eA1(g) && g.key === "Enter" && i(!(n && l), g.nativeEvent, "click"));
      },
      onKeyUp(g) {
        g.defaultPrevented || !u || qxh(g) || zxh(s) || g.key === " " && p.current && (p.current = !1, i(!(n && l), g.nativeEvent, "click"));
      }
    }), [r, s, a, c, u, i, n, d, l]);
  return cu.useMemo(() => o ? {
    reference: f
  } : {}, [o, f]);
}
function $ua(t, e) {
  e === void 0 && (e = {});
  const {
      open: n,
      onOpenChange: i,
      elements: r,
      dataRef: s
    } = t,
    {
      enabled: o = !0,
      escapeKey: a = !0,
      outsidePress: l = !0,
      outsidePressEvent: c = "pointerdown",
      referencePress: u = !1,
      referencePressEvent: d = "pointerdown",
      ancestorScroll: h = !1,
      bubbles: p,
      capture: f
    } = e,
    g = qit(),
    _ = jW(typeof l == "function" ? l : () => !1),
    b = typeof l == "function" ? _ : l,
    y = cu.useRef(!1),
    {
      escapeKey: S,
      outsidePress: k
    } = ada(p),
    {
      escapeKey: w,
      outsidePress: T
    } = ada(f),
    I = cu.useRef(!1),
    A = jW(j => {
      var $;
      if (!n || !o || !a || j.key !== "Escape" || I.current) return;
      const H = ($ = s.current.floatingContext) == null ? void 0 : $.nodeId,
        W = g ? vjt(g.nodesRef.current, H) : [];
      if (!S && (j.stopPropagation(), W.length > 0)) {
        let z = !0;
        if (W.forEach(K => {
          var G;
          if ((G = K.context) != null && G.open && !K.context.dataRef.current.__escapeKeyBubbles) {
            z = !1;
            return;
          }
        }), !z) return;
      }
      i(!1, Fx1(j) ? j.nativeEvent : j, "escape-key");
    }),
    P = jW(j => {
      var $;
      const H = () => {
        var W;
        A(j), (W = nkt(j)) == null || W.removeEventListener("keydown", H);
      };
      ($ = nkt(j)) == null || $.addEventListener("keydown", H);
    }),
    M = jW(j => {
      var $;
      const H = s.current.insideReactTree;
      s.current.insideReactTree = !1;
      const W = y.current;
      if (y.current = !1, c === "click" && W || H || typeof b == "function" && !b(j)) return;
      const z = nkt(j),
        K = "[" + G1n("inert") + "]",
        G = $oe(r.floating).querySelectorAll(K);
      let Y = Vb(z) ? z : null;
      for (; Y && !D0e(Y);) {
        const te = PRe(Y);
        if (D0e(te) || !Vb(te)) break;
        Y = te;
      }
      if (G.length && Vb(z) && !Lx1(z) && !Ahe(z, r.floating) && Array.from(G).every(te => !Ahe(Y, te))) return;
      if (MC(z) && U) {
        const te = D0e(z),
          ie = Roe(z),
          re = /auto|scroll/,
          se = te || re.test(ie.overflowX),
          oe = te || re.test(ie.overflowY),
          le = se && z.clientWidth > 0 && z.scrollWidth > z.clientWidth,
          ce = oe && z.clientHeight > 0 && z.scrollHeight > z.clientHeight,
          ae = ie.direction === "rtl",
          de = ce && (ae ? j.offsetX <= z.offsetWidth - z.clientWidth : j.offsetX > z.clientWidth),
          ue = le && j.offsetY > z.clientHeight;
        if (de || ue) return;
      }
      const Q = ($ = s.current.floatingContext) == null ? void 0 : $.nodeId,
        X = g && vjt(g.nodesRef.current, Q).some(te => {
          var ie;
          return xua(j, (ie = te.context) == null ? void 0 : ie.elements.floating);
        });
      if (xua(j, r.floating) || xua(j, r.domReference) || X) return;
      const ee = g ? vjt(g.nodesRef.current, Q) : [];
      if (ee.length > 0) {
        let te = !0;
        if (ee.forEach(ie => {
          var re;
          if ((re = ie.context) != null && re.open && !ie.context.dataRef.current.__outsidePressBubbles) {
            te = !1;
            return;
          }
        }), !te) return;
      }
      i(!1, j, "outside-press");
    }),
    N = jW(j => {
      var $;
      const H = () => {
        var W;
        M(j), (W = nkt(j)) == null || W.removeEventListener(c, H);
      };
      ($ = nkt(j)) == null || $.addEventListener(c, H);
    });
  cu.useEffect(() => {
    if (!n || !o) return;
    s.current.__escapeKeyBubbles = S, s.current.__outsidePressBubbles = k;
    let j = -1;
    function $(G) {
      i(!1, G, "ancestor-scroll");
    }
    function H() {
      window.clearTimeout(j), I.current = !0;
    }
    function W() {
      j = window.setTimeout(() => {
        I.current = !1;
      }, LMr() ? 5 : 0);
    }
    const z = $oe(r.floating);
    a && (z.addEventListener("keydown", w ? P : A, w), z.addEventListener("compositionstart", H), z.addEventListener("compositionend", W)), b && z.addEventListener(c, T ? N : M, T);
    let K = [];
    return h && (Vb(r.domReference) && (K = $He(r.domReference)), Vb(r.floating) && (K = K.concat($He(r.floating))), !Vb(r.reference) && r.reference && r.reference.contextElement && (K = K.concat($He(r.reference.contextElement)))), K = K.filter(G => {
      var Y;
      return G !== ((Y = z.defaultView) == null ? void 0 : Y.visualViewport);
    }), K.forEach(G => {
      G.addEventListener("scroll", $, {
        passive: !0
      });
    }), () => {
      a && (z.removeEventListener("keydown", w ? P : A, w), z.removeEventListener("compositionstart", H), z.removeEventListener("compositionend", W)), b && z.removeEventListener(c, T ? N : M, T), K.forEach(G => {
        G.removeEventListener("scroll", $);
      }), window.clearTimeout(j);
    };
  }, [s, r, a, b, c, n, i, h, o, S, k, A, w, P, M, T, N]), cu.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, b, c]);
  const O = cu.useMemo(() => ({
      onKeyDown: A,
      ...(u && {
        [pAh[d]]: j => {
          i(!1, j.nativeEvent, "reference-press");
        },
        ...(d !== "click" && {
          onClick(j) {
            i(!1, j.nativeEvent, "reference-press");
          }
        })
      })
    }), [A, i, u, d]),
    U = cu.useMemo(() => ({
      onKeyDown: A,
      onMouseDown() {
        y.current = !0;
      },
      onMouseUp() {
        y.current = !0;
      },
      [mAh[c]]: () => {
        s.current.insideReactTree = !0;
      }
    }), [A, c, s]);
  return cu.useMemo(() => o ? {
    reference: O,
    floating: U
  } : {}, [o, O, U]);
}
function tA1(t) {
  const {
      open: e = !1,
      onOpenChange: n,
      elements: i
    } = t,
    r = wpi(),
    s = cu.useRef({}),
    [o] = cu.useState(() => Fxh()),
    a = _We() != null;
  if (process.env.NODE_ENV !== "production") {
    const p = i.reference;
    p && !Vb(p) && zx1("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `refs.setPositionReference()`", "instead.");
  }
  const [l, c] = cu.useState(i.reference),
    u = jW((p, f, g) => {
      s.current.openEvent = p ? f : void 0, o.emit("openchange", {
        open: p,
        event: f,
        reason: g,
        nested: a
      }), n?.(p, f, g);
    }),
    d = cu.useMemo(() => ({
      setPositionReference: c
    }), []),
    h = cu.useMemo(() => ({
      reference: l || i.reference || null,
      floating: i.floating || null,
      domReference: i.reference
    }), [l, i.reference, i.floating]);
  return cu.useMemo(() => ({
    dataRef: s,
    open: e,
    onOpenChange: u,
    elements: h,
    events: o,
    floatingId: r,
    refs: d
  }), [e, u, h, o, r, d]);
}
function kpi(t) {
  t === void 0 && (t = {});
  const {
      nodeId: e
    } = t,
    n = tA1({
      ...t,
      elements: {
        reference: null,
        floating: null,
        ...t.elements
      }
    }),
    i = t.rootContext || n,
    r = i.elements,
    [s, o] = cu.useState(null),
    [a, l] = cu.useState(null),
    u = r?.domReference || s,
    d = cu.useRef(null),
    h = qit();
  K3(() => {
    u && (d.current = u);
  }, [u]);
  const p = tTh({
      ...t,
      elements: {
        ...r,
        ...(a && {
          reference: a
        })
      }
    }),
    f = cu.useCallback(S => {
      const k = Vb(S) ? {
        getBoundingClientRect: () => S.getBoundingClientRect(),
        getClientRects: () => S.getClientRects(),
        contextElement: S
      } : S;
      l(k), p.refs.setReference(k);
    }, [p.refs]),
    g = cu.useCallback(S => {
      (Vb(S) || S === null) && (d.current = S, o(S)), (Vb(p.refs.reference.current) || p.refs.reference.current === null || S !== null && !Vb(S)) && p.refs.setReference(S);
    }, [p.refs]),
    _ = cu.useMemo(() => ({
      ...p.refs,
      setReference: g,
      setPositionReference: f,
      domReference: d
    }), [p.refs, g, f]),
    b = cu.useMemo(() => ({
      ...p.elements,
      domReference: u
    }), [p.elements, u]),
    y = cu.useMemo(() => ({
      ...p,
      ...i,
      refs: _,
      elements: b,
      nodeId: e
    }), [p, _, b, e, i]);
  return K3(() => {
    i.dataRef.current.floatingContext = y;
    const S = h?.nodesRef.current.find(k => k.id === e);
    S && (S.context = y);
  }), cu.useMemo(() => ({
    ...p,
    context: y,
    refs: _,
    elements: b
  }), [p, _, b, y]);
}
function Hua(t, e, n) {
  const i = new Map(),
    r = n === "item";
  let s = t;
  if (r && t) {
    const {
      [Vua]: o,
      [Kua]: a,
      ...l
    } = t;
    s = l;
  }
  return {
    ...(n === "floating" && {
      tabIndex: -1,
      [nAh]: ""
    }),
    ...s,
    ...e.map(o => {
      const a = o ? o[n] : null;
      return typeof a == "function" ? t ? a(t) : null : a;
    }).concat(t).reduce((o, a) => (a && Object.entries(a).forEach(l => {
      let [c, u] = l;
      if (!(r && [Vua, Kua].includes(c))) if (c.indexOf("on") === 0) {
        if (i.has(c) || i.set(c, []), typeof u == "function") {
          var d;
          (d = i.get(c)) == null || d.push(u), o[c] = function () {
            for (var h, p = arguments.length, f = new Array(p), g = 0; g < p; g++) f[g] = arguments[g];
            return (h = i.get(c)) == null ? void 0 : h.map(_ => _(...f)).find(_ => _ !== void 0);
          };
        }
      } else o[c] = u;
    }), o), {})
  };
}
function Wua(t) {
  t === void 0 && (t = []);
  const e = t.map(a => a?.reference),
    n = t.map(a => a?.floating),
    i = t.map(a => a?.item),
    r = cu.useCallback(a => Hua(a, t, "reference"), e),
    s = cu.useCallback(a => Hua(a, t, "floating"), n),
    o = cu.useCallback(a => Hua(a, t, "item"), i);
  return cu.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: o
  }), [r, s, o]);
}
function eOr(t, e, n) {
  switch (t) {
    case "vertical":
      return e;
    case "horizontal":
      return n;
    default:
      return e || n;
  }
}
function tOr(t, e) {
  return eOr(e, t === nOr || t === z1n, t === bjt || t === yjt);
}
function Gua(t, e, n) {
  return eOr(e, t === z1n, n ? t === bjt : t === yjt) || t === "Enter" || t === " " || t === "";
}
function Vxh(t, e, n) {
  return eOr(e, n ? t === bjt : t === yjt, t === z1n);
}
function Kxh(t, e, n, i) {
  const r = n ? t === yjt : t === bjt,
    s = t === nOr;
  return e === "both" || e === "horizontal" && i && i > 1 ? t === fAh : eOr(e, r, s);
}