function ev(r) {
  const e = wr.useRef(void 0),
    a = wr.useCallback(s => {
      const l = r.map(u => {
        if (u != null) {
          if (typeof u == "function") {
            const p = u,
              m = p(s);
            return typeof m == "function" ? m : () => {
              p(null);
            };
          }
          return u.current = s, () => {
            u.current = null;
          };
        }
      });
      return () => {
        l.forEach(u => u?.());
      };
    }, r);
  return wr.useMemo(() => r.every(s => s == null) ? null : s => {
    e.current && (e.current(), e.current = void 0), s != null && (e.current = a(s));
  }, r);
}
function Mrr(r, e) {
  const a = r.compareDocumentPosition(e);
  return a & Node.DOCUMENT_POSITION_FOLLOWING || a & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING || a & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
}
function cIt(r) {
  const {
      children: e,
      elementsRef: a,
      labelsRef: s
    } = r,
    [l, u] = wr.useState(() => new Set()),
    p = wr.useCallback(g => {
      u(_ => new Set(_).add(g));
    }, []),
    m = wr.useCallback(g => {
      u(_ => {
        const k = new Set(_);
        return k.delete(g), k;
      });
    }, []),
    b = wr.useMemo(() => {
      const g = new Map();
      return Array.from(l.keys()).sort(Mrr).forEach((k, x) => {
        g.set(k, x);
      }), g;
    }, [l]);
  return C4(AIt.Provider, {
    value: wr.useMemo(() => ({
      register: p,
      unregister: m,
      map: b,
      elementsRef: a,
      labelsRef: s
    }), [p, m, b, a, s]),
    children: e
  });
}
function ufe(r) {
  r === void 0 && (r = {});
  const {
      label: e
    } = r,
    {
      register: a,
      unregister: s,
      map: l,
      elementsRef: u,
      labelsRef: p
    } = wr.useContext(AIt),
    [m, b] = wr.useState(null),
    g = wr.useRef(null),
    _ = wr.useCallback(k => {
      if (g.current = k, m !== null && (u.current[m] = k, p)) {
        var x;
        const C = e !== void 0;
        p.current[m] = C ? e : (x = k?.textContent) != null ? x : null;
      }
    }, [m, u, p, e]);
  return vd(() => {
    const k = g.current;
    if (k) return a(k), () => {
      s(k);
    };
  }, [a, s]), vd(() => {
    const k = g.current ? l.get(g.current) : null;
    k != null && b(k);
  }, [l]), wr.useMemo(() => ({
    ref: _,
    index: m ?? -1
  }), [m, _]);
}
function Prr() {
  const [r, e] = wr.useState(() => IIt ? NIt() : void 0);
  return vd(() => {
    r == null && e(NIt());
  }, []), wr.useEffect(() => {
    IIt = !0;
  }, []), r;
}
function tNe() {
  for (var r, e = arguments.length, a = new Array(e), s = 0; s < e; s++) a[s] = arguments[s];
  const l = "Floating UI: " + a.join(" ");
  if (!((r = gfe) != null && r.has(l))) {
    var u;
    (u = gfe) == null || u.add(l), console.warn(l);
  }
}
function jrr() {
  for (var r, e = arguments.length, a = new Array(e), s = 0; s < e; s++) a[s] = arguments[s];
  const l = "Floating UI: " + a.join(" ");
  if (!((r = gfe) != null && r.has(l))) {
    var u;
    (u = gfe) == null || u.add(l), console.error(l);
  }
}
function lIt() {
  const r = new Map();
  return {
    emit(e, a) {
      var s;
      (s = r.get(e)) == null || s.forEach(l => l(a));
    },
    on(e, a) {
      r.has(e) || r.set(e, new Set()), r.get(e).add(a);
    },
    off(e, a) {
      var s;
      (s = r.get(e)) == null || s.delete(a);
    }
  };
}
function nNe(r) {
  const e = hfe(),
    a = WT(),
    s = GT(),
    l = r || s;
  return vd(() => {
    if (!e) return;
    const u = {
      id: e,
      parentId: l
    };
    return a?.addNode(u), () => {
      a?.removeNode(u);
    };
  }, [a, e, l]), e;
}
function rNe(r) {
  const {
      children: e,
      id: a
    } = r,
    s = GT();
  return C4(RIt.Provider, {
    value: wr.useMemo(() => ({
      id: a,
      parentId: s
    }), [a, s]),
    children: e
  });
}
function Lrr(r) {
  const {
      children: e
    } = r,
    a = wr.useRef([]),
    s = wr.useCallback(p => {
      a.current = [...a.current, p];
    }, []),
    l = wr.useCallback(p => {
      a.current = a.current.filter(m => m !== p);
    }, []),
    [u] = wr.useState(() => lIt());
  return C4(MIt.Provider, {
    value: wr.useMemo(() => ({
      nodesRef: a,
      addNode: s,
      removeNode: l,
      events: u
    }), [s, l, u]),
    children: e
  });
}
function SB(r) {
  return "data-floating-ui-" + r;
}
function C0(r) {
  r.current !== -1 && (clearTimeout(r.current), r.current = -1);
}
function iNe(r, e, a) {
  if (a && !WY(a)) return 0;
  if (typeof r == "number") return r;
  if (typeof r == "function") {
    const s = r();
    return typeof s == "number" ? s : s?.[e];
  }
  return r?.[e];
}
function aNe(r) {
  return typeof r == "function" ? r() : r;
}
function uIt(r, e) {
  e === void 0 && (e = {});
  const {
      open: a,
      onOpenChange: s,
      dataRef: l,
      events: u,
      elements: p
    } = r,
    {
      enabled: m = !0,
      delay: b = 0,
      handleClose: g = null,
      mouseOnly: _ = !1,
      restMs: k = 0,
      move: x = !0
    } = e,
    C = WT(),
    E = GT(),
    A = Ib(g),
    $ = Ib(b),
    I = Ib(a),
    R = Ib(k),
    M = wr.useRef(),
    P = wr.useRef(-1),
    j = wr.useRef(),
    L = wr.useRef(-1),
    z = wr.useRef(!0),
    B = wr.useRef(!1),
    F = wr.useRef(() => {}),
    q = wr.useRef(!1),
    H = mh(() => {
      var te;
      const ne = (te = l.current.openEvent) == null ? void 0 : te.type;
      return ne?.includes("mouse") && ne !== "mousedown";
    });
  wr.useEffect(() => {
    if (!m) return;
    function te(ne) {
      let {
        open: ie
      } = ne;
      ie || (C0(P), C0(L), z.current = !0, q.current = !1);
    }
    return i(te, "onOpenChange"), u.on("openchange", te), () => {
      u.off("openchange", te);
    };
  }, [m, u]), wr.useEffect(() => {
    if (!m || !A.current || !a) return;
    function te(ie) {
      H() && s(!1, ie, "hover");
    }
    i(te, "onLeave");
    const ne = k0(p.floating).documentElement;
    return ne.addEventListener("mouseleave", te), () => {
      ne.removeEventListener("mouseleave", te);
    };
  }, [p.floating, a, s, m, A, H]);
  const Z = wr.useCallback(function (te, ne, ie) {
      ne === void 0 && (ne = !0), ie === void 0 && (ie = "hover");
      const W = iNe($.current, "close", M.current);
      W && !j.current ? (C0(P), P.current = window.setTimeout(() => s(!1, te, ie), W)) : ne && (C0(P), s(!1, te, ie));
    }, [$, s]),
    V = mh(() => {
      F.current(), j.current = void 0;
    }),
    K = mh(() => {
      if (B.current) {
        const te = k0(p.floating).body;
        te.style.pointerEvents = "", te.removeAttribute(PIt), B.current = !1;
      }
    }),
    X = mh(() => l.current.openEvent ? ["click", "mousedown"].includes(l.current.openEvent.type) : !1);
  wr.useEffect(() => {
    if (!m) return;
    function te(le) {
      if (C0(P), z.current = !1, _ && !WY(M.current) || aNe(R.current) > 0 && !iNe($.current, "open")) return;
      const Q = iNe($.current, "open", M.current);
      Q ? P.current = window.setTimeout(() => {
        I.current || s(!0, le, "hover");
      }, Q) : a || s(!0, le, "hover");
    }
    i(te, "onReferenceMouseEnter");
    function ne(le) {
      if (X()) {
        K();
        return;
      }
      F.current();
      const Q = k0(p.floating);
      if (C0(L), q.current = !1, A.current && l.current.floatingContext) {
        a || C0(P), j.current = A.current({
          ...l.current.floatingContext,
          tree: C,
          x: le.clientX,
          y: le.clientY,
          onClose() {
            K(), V(), X() || Z(le, !0, "safe-polygon");
          }
        });
        const de = j.current;
        Q.addEventListener("mousemove", de), F.current = () => {
          Q.removeEventListener("mousemove", de);
        };
        return;
      }
      (M.current === "touch" ? !Oy(p.floating, le.relatedTarget) : !0) && Z(le);
    }
    i(ne, "onReferenceMouseLeave");
    function ie(le) {
      X() || l.current.floatingContext && (A.current == null || A.current({
        ...l.current.floatingContext,
        tree: C,
        x: le.clientX,
        y: le.clientY,
        onClose() {
          K(), V(), X() || Z(le);
        }
      })(le));
    }
    i(ie, "onScrollMouseLeave");
    function W() {
      C0(P);
    }
    i(W, "onFloatingMouseEnter");
    function oe(le) {
      X() || Z(le, !1);
    }
    if (i(oe, "onFloatingMouseLeave"), Bo(p.domReference)) {
      const le = p.domReference,
        Q = p.floating;
      return a && le.addEventListener("mouseleave", ie), x && le.addEventListener("mousemove", te, {
        once: !0
      }), le.addEventListener("mouseenter", te), le.addEventListener("mouseleave", ne), Q && (Q.addEventListener("mouseleave", ie), Q.addEventListener("mouseenter", W), Q.addEventListener("mouseleave", oe)), () => {
        a && le.removeEventListener("mouseleave", ie), x && le.removeEventListener("mousemove", te), le.removeEventListener("mouseenter", te), le.removeEventListener("mouseleave", ne), Q && (Q.removeEventListener("mouseleave", ie), Q.removeEventListener("mouseenter", W), Q.removeEventListener("mouseleave", oe));
      };
    }
  }, [p, m, r, _, x, Z, V, K, s, a, I, C, $, A, l, X, R]), vd(() => {
    var te;
    if (m && a && (te = A.current) != null && (te = te.__options) != null && te.blockPointerEvents && H()) {
      B.current = !0;
      const ie = p.floating;
      if (Bo(p.domReference) && ie) {
        var ne;
        const W = k0(p.floating).body;
        W.setAttribute(PIt, "");
        const oe = p.domReference,
          le = C == null || (ne = C.nodesRef.current.find(Q => Q.id === E)) == null || (ne = ne.context) == null ? void 0 : ne.elements.floating;
        return le && (le.style.pointerEvents = ""), W.style.pointerEvents = "none", oe.style.pointerEvents = "auto", ie.style.pointerEvents = "auto", () => {
          W.style.pointerEvents = "", oe.style.pointerEvents = "", ie.style.pointerEvents = "";
        };
      }
    }
  }, [m, a, E, p, C, A, H]), vd(() => {
    a || (M.current = void 0, q.current = !1, V(), K());
  }, [a, V, K]), wr.useEffect(() => () => {
    V(), C0(P), C0(L), K();
  }, [m, p.domReference, V, K]);
  const J = wr.useMemo(() => {
    function te(ne) {
      M.current = ne.pointerType;
    }
    return i(te, "setPointerRef"), {
      onPointerDown: te,
      onPointerEnter: te,
      onMouseMove(ne) {
        const {
          nativeEvent: ie
        } = ne;
        function W() {
          !z.current && !I.current && s(!0, ie, "hover");
        }
        i(W, "handleMouseMove"), !(_ && !WY(M.current)) && (a || aNe(R.current) === 0 || q.current && ne.movementX ** 2 + ne.movementY ** 2 < 2 || (C0(L), M.current === "touch" ? W() : (q.current = !0, L.current = window.setTimeout(W, aNe(R.current)))));
      }
    };
  }, [_, s, a, I, R]);
  return wr.useMemo(() => m ? {
    reference: J
  } : {}, [m, J]);
}
function lP(r, e) {
  e === void 0 && (e = {});
  const {
    preventScroll: a = !1,
    cancelPrevious: s = !0,
    sync: l = !1
  } = e;
  s && cancelAnimationFrame(jIt);
  const u = i(() => r?.focus({
    preventScroll: a
  }), "exec");
  l ? u() : jIt = requestAnimationFrame(u);
}
function oNe(r, e) {
  if (!r || !e) return !1;
  const a = e.getRootNode == null ? void 0 : e.getRootNode();
  if (r.contains(e)) return !0;
  if (a && DT(a)) {
    let s = e;
    for (; s;) {
      if (r === s) return !0;
      s = s.parentNode || s.host;
    }
  }
  return !1;
}
function Drr(r) {
  return "composedPath" in r ? r.composedPath()[0] : r.target;
}
function Frr(r) {
  return r?.ownerDocument || document;
}
function dIt(r) {
  return r === "inert" ? $B.inert : r === "aria-hidden" ? $B["aria-hidden"] : $B.none;
}
function Orr(r, e, a, s) {
  const l = "data-floating-ui-inert",
    u = s ? "inert" : a ? "aria-hidden" : null,
    p = tir(e, r),
    m = new Set(),
    b = new Set(p),
    g = [];
  yfe[l] || (yfe[l] = new WeakMap());
  const _ = yfe[l];
  p.forEach(k), x(e), m.clear();
  function k(C) {
    !C || m.has(C) || (m.add(C), C.parentNode && k(C.parentNode));
  }
  i(k, "keep");
  function x(C) {
    !C || b.has(C) || [].forEach.call(C.children, E => {
      if (Mg(E) !== "script") if (m.has(E)) x(E);else {
        const A = u ? E.getAttribute(u) : null,
          $ = A !== null && A !== "false",
          I = dIt(u),
          R = (I.get(E) || 0) + 1,
          M = (_.get(E) || 0) + 1;
        I.set(E, R), _.set(E, M), g.push(E), R === 1 && $ && bfe.add(E), M === 1 && E.setAttribute(l, ""), !$ && u && E.setAttribute(u, u === "inert" ? "" : "true");
      }
    });
  }
  return i(x, "deep"), hNe++, () => {
    g.forEach(C => {
      const E = dIt(u),
        $ = (E.get(C) || 0) - 1,
        I = (_.get(C) || 0) - 1;
      E.set(C, $), _.set(C, I), $ || (!bfe.has(C) && u && C.removeAttribute(u), bfe.delete(C)), I || C.removeAttribute(l);
    }), hNe--, hNe || ($B.inert = new WeakMap(), $B["aria-hidden"] = new WeakMap(), $B.none = new WeakMap(), bfe = new WeakSet(), yfe = {});
  };
}
function pIt(r, e, a) {
  e === void 0 && (e = !1), a === void 0 && (a = !1);
  const s = Frr(r[0]).body;
  return Orr(r.concat(Array.from(s.querySelectorAll('[aria-live],[role="status"],output'))), s, e, a);
}
function zrr(r) {
  r === void 0 && (r = {});
  const {
      id: e,
      root: a
    } = r,
    s = hfe(),
    l = OIt(),
    [u, p] = wr.useState(null),
    m = wr.useRef(null);
  return vd(() => () => {
    u?.remove(), queueMicrotask(() => {
      m.current = null;
    });
  }, [u]), vd(() => {
    if (!s || m.current) return;
    const b = e ? document.getElementById(e) : null;
    if (!b) return;
    const g = document.createElement("div");
    g.id = s, g.setAttribute(FIt, ""), b.appendChild(g), m.current = g, p(g);
  }, [e, s]), vd(() => {
    if (a === null || !s || m.current) return;
    let b = a || l?.portalNode;
    b && !Pme(b) && (b = b.current), b = b || document.body;
    let g = null;
    e && (g = document.createElement("div"), g.id = e, b.appendChild(g));
    const _ = document.createElement("div");
    _.id = s, _.setAttribute(FIt, ""), b = g || b, b.appendChild(_), m.current = _, p(_);
  }, [e, a, s, l]), u;
}
function KY(r) {
  const {
      children: e,
      id: a,
      root: s,
      preserveTabOrder: l = !0
    } = r,
    u = zrr({
      id: a,
      root: s
    }),
    [p, m] = wr.useState(null),
    b = wr.useRef(null),
    g = wr.useRef(null),
    _ = wr.useRef(null),
    k = wr.useRef(null),
    x = p?.modal,
    C = p?.open,
    E = !!p && !p.modal && p.open && l && !!(s || u);
  return wr.useEffect(() => {
    if (!u || !l || x) return;
    function A($) {
      u && VY($) && ($.type === "focusin" ? oIt : xrr)(u);
    }
    return i(A, "onFocus"), u.addEventListener("focusin", A, !0), u.addEventListener("focusout", A, !0), () => {
      u.removeEventListener("focusin", A, !0), u.removeEventListener("focusout", A, !0);
    };
  }, [u, l, x]), wr.useEffect(() => {
    u && (C || oIt(u));
  }, [C, u]), gVn(DIt.Provider, {
    value: wr.useMemo(() => ({
      preserveTabOrder: l,
      beforeOutsideRef: b,
      afterOutsideRef: g,
      beforeInsideRef: _,
      afterInsideRef: k,
      portalNode: u,
      setFocusManagerState: m
    }), [l, u]),
    children: [E && u && C4(_fe, {
      "data-type": "outside",
      ref: b,
      onFocus: i(A => {
        if (VY(A, u)) {
          var $;
          ($ = _.current) == null || $.focus();
        } else {
          const I = p ? p.domReference : null,
            R = JIe(I);
          R?.focus();
        }
      }, "onFocus")
    }), E && u && C4("span", {
      "aria-owns": u.id,
      style: wfe
    }), u && bVn.createPortal(e, u), E && u && C4(_fe, {
      "data-type": "outside",
      ref: g,
      onFocus: i(A => {
        if (VY(A, u)) {
          var $;
          ($ = k.current) == null || $.focus();
        } else {
          const I = p ? p.domReference : null,
            R = lfe(I);
          R?.focus(), p?.closeOnFocusOut && p?.onOpenChange(!1, A.nativeEvent, "focus-out");
        }
      }, "onFocus")
    })]
  });
}
function mIt(r) {
  return wr.useMemo(() => e => {
    r.forEach(a => {
      a && (a.current = e);
    });
  }, r);
}
function sNe() {
  HT = HT.filter(r => r.isConnected);
}
function Brr(r) {
  sNe(), r && Mg(r) !== "body" && (HT.push(r), HT.length > nir && (HT = HT.slice(-20)));
}
function fIt() {
  return sNe(), HT[HT.length - 1];
}
function qrr(r) {
  const e = ZY();
  return Y$t(r, e) ? r : afe(r, e)[0] || r;
}
function hIt(r, e) {
  var a;
  if (!e.current.includes("floating") && !((a = r.getAttribute("role")) != null && a.includes("dialog"))) return;
  const s = ZY(),
    u = prr(r, s).filter(m => {
      const b = m.getAttribute("data-tabindex") || "";
      return Y$t(m, s) || m.hasAttribute("data-tabindex") && !b.startsWith("-");
    }),
    p = r.getAttribute("tabindex");
  e.current.includes("floating") || u.length === 0 ? p !== "0" && r.setAttribute("tabindex", "0") : (p !== "-1" || r.hasAttribute("data-tabindex") && r.getAttribute("data-tabindex") !== "-1") && (r.setAttribute("tabindex", "-1"), r.setAttribute("data-tabindex", "-1"));
}
function dfe(r) {
  const {
      context: e,
      children: a,
      disabled: s = !1,
      order: l = ["content"],
      guards: u = !0,
      initialFocus: p = 0,
      returnFocus: m = !0,
      restoreFocus: b = !1,
      modal: g = !0,
      visuallyHiddenDismiss: _ = !1,
      closeOnFocusOut: k = !0,
      outsideElementsInert: x = !1,
      getInsideElements: C = i(() => [], "_getInsideElements")
    } = r,
    {
      open: E,
      onOpenChange: A,
      events: $,
      dataRef: I,
      elements: {
        domReference: R,
        floating: M
      }
    } = e,
    P = mh(() => {
      var Ae;
      return (Ae = I.current.floatingContext) == null ? void 0 : Ae.nodeId;
    }),
    j = mh(C),
    L = typeof p == "number" && p < 0,
    z = XIe(R) && L,
    B = eir(),
    F = B ? u : !0,
    q = !F || B && x,
    H = Ib(l),
    Z = Ib(p),
    V = Ib(m),
    K = WT(),
    X = OIt(),
    J = wr.useRef(null),
    te = wr.useRef(null),
    ne = wr.useRef(!1),
    ie = wr.useRef(!1),
    W = wr.useRef(-1),
    oe = wr.useRef(-1),
    le = X != null,
    Q = ofe(M),
    ce = mh(function (Ae) {
      return Ae === void 0 && (Ae = Q), Ae ? afe(Ae, ZY()) : [];
    }),
    de = mh(Ae => {
      const Se = ce(Ae);
      return H.current.map(je => R && je === "reference" ? R : Q && je === "floating" ? Q : Se).filter(Boolean).flat();
    });
  wr.useEffect(() => {
    if (s || !g) return;
    function Ae(je) {
      if (je.key === "Tab") {
        Oy(Q, qT(k0(Q))) && ce().length === 0 && !z && y1(je);
        const He = de(),
          Ue = UT(je);
        H.current[0] === "reference" && Ue === R && (y1(je), je.shiftKey ? lP(He[He.length - 1]) : lP(He[1])), H.current[1] === "floating" && Ue === Q && je.shiftKey && (y1(je), lP(He[0]));
      }
    }
    i(Ae, "onKeyDown");
    const Se = k0(Q);
    return Se.addEventListener("keydown", Ae), () => {
      Se.removeEventListener("keydown", Ae);
    };
  }, [s, R, Q, g, H, z, ce, de]), wr.useEffect(() => {
    if (s || !M) return;
    function Ae(Se) {
      const je = UT(Se),
        Ue = ce().indexOf(je);
      Ue !== -1 && (W.current = Ue);
    }
    return i(Ae, "handleFocusIn"), M.addEventListener("focusin", Ae), () => {
      M.removeEventListener("focusin", Ae);
    };
  }, [s, M, ce]), wr.useEffect(() => {
    if (s || !k) return;
    function Ae() {
      ie.current = !0, setTimeout(() => {
        ie.current = !1;
      });
    }
    i(Ae, "handlePointerDown");
    function Se(Ue) {
      const et = Ue.relatedTarget,
        ut = Ue.currentTarget,
        nt = UT(Ue);
      queueMicrotask(() => {
        const Ve = P(),
          Ie = !(Oy(R, et) || Oy(M, et) || Oy(et, M) || Oy(X?.portalNode, et) || et != null && et.hasAttribute(SB("focus-guard")) || K && (cP(K.nodesRef.current, Ve).find(De => {
            var Ze, Ge;
            return Oy((Ze = De.context) == null ? void 0 : Ze.elements.floating, et) || Oy((Ge = De.context) == null ? void 0 : Ge.elements.domReference, et);
          }) || tIt(K.nodesRef.current, Ve).find(De => {
            var Ze, Ge, at;
            return [(Ze = De.context) == null ? void 0 : Ze.elements.floating, ofe((Ge = De.context) == null ? void 0 : Ge.elements.floating)].includes(et) || ((at = De.context) == null ? void 0 : at.elements.domReference) === et;
          })));
        if (ut === R && Q && hIt(Q, H), b && ut !== R && !(nt != null && nt.isConnected) && qT(k0(Q)) === k0(Q).body) {
          bc(Q) && Q.focus();
          const De = W.current,
            Ze = ce(),
            Ge = Ze[De] || Ze[Ze.length - 1] || Q;
          bc(Ge) && Ge.focus();
        }
        if (I.current.insideReactTree) {
          I.current.insideReactTree = !1;
          return;
        }
        (z || !g) && et && Ie && !ie.current && et !== fIt() && (ne.current = !0, A(!1, Ue, "focus-out"));
      });
    }
    i(Se, "handleFocusOutside");
    const je = !!(!K && X);
    function He() {
      C0(oe), I.current.insideReactTree = !0, oe.current = window.setTimeout(() => {
        I.current.insideReactTree = !1;
      });
    }
    if (i(He, "markInsideReactTree"), M && bc(R)) return R.addEventListener("focusout", Se), R.addEventListener("pointerdown", Ae), M.addEventListener("focusout", Se), je && M.addEventListener("focusout", He, !0), () => {
      R.removeEventListener("focusout", Se), R.removeEventListener("pointerdown", Ae), M.removeEventListener("focusout", Se), je && M.removeEventListener("focusout", He, !0);
    };
  }, [s, R, M, Q, g, K, X, A, k, b, ce, z, P, H, I]);
  const pe = wr.useRef(null),
    ye = wr.useRef(null),
    ue = mIt([pe, X?.beforeInsideRef]),
    ge = mIt([ye, X?.afterInsideRef]);
  wr.useEffect(() => {
    var Ae, Se;
    if (s || !M) return;
    const je = Array.from((X == null || (Ae = X.portalNode) == null ? void 0 : Ae.querySelectorAll("[" + SB("portal") + "]")) || []),
      Ue = (Se = (K ? tIt(K.nodesRef.current, P()) : []).find(nt => {
        var Ve;
        return XIe(((Ve = nt.context) == null ? void 0 : Ve.elements.domReference) || null);
      })) == null || (Se = Se.context) == null ? void 0 : Se.elements.domReference,
      et = [M, Ue, ...je, ...j(), J.current, te.current, pe.current, ye.current, X?.beforeOutsideRef.current, X?.afterOutsideRef.current, H.current.includes("reference") || z ? R : null].filter(nt => nt != null),
      ut = g || z ? pIt(et, !q, q) : pIt(et);
    return () => {
      ut();
    };
  }, [s, R, M, g, H, X, z, F, q, K, P, j]), vd(() => {
    if (s || !bc(Q)) return;
    const Ae = k0(Q),
      Se = qT(Ae);
    queueMicrotask(() => {
      const je = de(Q),
        He = Z.current,
        Ue = (typeof He == "number" ? je[He] : He.current) || Q,
        et = Oy(Q, Se);
      !L && !et && E && lP(Ue, {
        preventScroll: Ue === Q
      });
    });
  }, [s, E, Q, L, de, Z]), vd(() => {
    if (s || !Q) return;
    const Ae = k0(Q),
      Se = qT(Ae);
    Brr(Se);
    function je(et) {
      let {
        reason: ut,
        event: nt,
        nested: Ve
      } = et;
      if (["hover", "safe-polygon"].includes(ut) && nt.type === "mouseleave" && (ne.current = !0), ut === "outside-press") if (Ve) ne.current = !1;else if (nIt(nt) || rIt(nt)) ne.current = !1;else {
        let Ie = !1;
        document.createElement("div").focus({
          get preventScroll() {
            return Ie = !0, !1;
          }
        }), Ie ? ne.current = !1 : ne.current = !0;
      }
    }
    i(je, "onOpenChange"), $.on("openchange", je);
    const He = Ae.createElement("span");
    He.setAttribute("tabindex", "-1"), He.setAttribute("aria-hidden", "true"), Object.assign(He.style, wfe), le && R && R.insertAdjacentElement("afterend", He);
    function Ue() {
      if (typeof V.current == "boolean") {
        const et = R || fIt();
        return et && et.isConnected ? et : He;
      }
      return V.current.current || He;
    }
    return i(Ue, "getReturnElement"), () => {
      $.off("openchange", je);
      const et = qT(Ae),
        ut = Oy(M, et) || K && cP(K.nodesRef.current, P(), !1).some(Ve => {
          var Ie;
          return Oy((Ie = Ve.context) == null ? void 0 : Ie.elements.floating, et);
        }),
        nt = Ue();
      queueMicrotask(() => {
        const Ve = qrr(nt);
        V.current && !ne.current && bc(Ve) && (!(Ve !== et && et !== Ae.body) || ut) && Ve.focus({
          preventScroll: !0
        }), He.remove();
      });
    };
  }, [s, M, Q, V, I, $, K, le, R, P]), wr.useEffect(() => (queueMicrotask(() => {
    ne.current = !1;
  }), () => {
    queueMicrotask(sNe);
  }), [s]), vd(() => {
    if (!s && X) return X.setFocusManagerState({
      modal: g,
      closeOnFocusOut: k,
      open: E,
      onOpenChange: A,
      domReference: R
    }), () => {
      X.setFocusManagerState(null);
    };
  }, [s, X, g, E, A, k, R]), vd(() => {
    s || Q && hIt(Q, H);
  }, [s, Q, H]);
  function we(Ae) {
    return s || !_ || !g ? null : C4(rir, {
      ref: Ae === "start" ? J : te,
      onClick: i(Se => A(!1, Se.nativeEvent), "onClick"),
      children: typeof _ == "string" ? _ : "Dismiss"
    });
  }
  i(we, "renderDismissButton");
  const Ce = !s && F && (g ? !z : !0) && (le || g);
  return gVn(Lmi, {
    children: [Ce && C4(_fe, {
      "data-type": "inside",
      ref: ue,
      onFocus: i(Ae => {
        if (g) {
          const je = de();
          lP(l[0] === "reference" ? je[0] : je[je.length - 1]);
        } else if (X != null && X.preserveTabOrder && X.portalNode) if (ne.current = !1, VY(Ae, X.portalNode)) {
          const je = lfe(R);
          je?.focus();
        } else {
          var Se;
          (Se = X.beforeOutsideRef.current) == null || Se.focus();
        }
      }, "onFocus")
    }), !z && we("start"), a, we("end"), Ce && C4(_fe, {
      "data-type": "inside",
      ref: ge,
      onFocus: i(Ae => {
        if (g) lP(de()[0]);else if (X != null && X.preserveTabOrder && X.portalNode) if (k && (ne.current = !0), VY(Ae, X.portalNode)) {
          const je = JIe(R);
          je?.focus();
        } else {
          var Se;
          (Se = X.afterOutsideRef.current) == null || Se.focus();
        }
      }, "onFocus")
    })]
  });
}
function Urr() {
  const r = J$t(),
    e = /iP(hone|ad|od)|iOS/.test(r) || r === "MacIntel" && navigator.maxTouchPoints > 1,
    a = document.body.style,
    l = Math.round(document.documentElement.getBoundingClientRect().left) + document.documentElement.scrollLeft ? "paddingLeft" : "paddingRight",
    u = window.innerWidth - document.documentElement.clientWidth,
    p = a.left ? parseFloat(a.left) : window.scrollX,
    m = a.top ? parseFloat(a.top) : window.scrollY;
  if (a.overflow = "hidden", a.setProperty(zIt, u + "px"), u && (a[l] = u + "px"), e) {
    var b, g;
    const _ = ((b = window.visualViewport) == null ? void 0 : b.offsetLeft) || 0,
      k = ((g = window.visualViewport) == null ? void 0 : g.offsetTop) || 0;
    Object.assign(a, {
      position: "fixed",
      top: -(m - Math.floor(k)) + "px",
      left: -(p - Math.floor(_)) + "px",
      right: "0"
    });
  }
  return () => {
    Object.assign(a, {
      overflow: "",
      [l]: ""
    }), a.removeProperty(zIt), e && (Object.assign(a, {
      position: "",
      top: "",
      left: "",
      right: ""
    }), window.scrollTo(p, m));
  };
}
function gIt(r) {
  return bc(r.target) && r.target.tagName === "BUTTON";
}
function Grr(r) {
  return bc(r.target) && r.target.tagName === "A";
}
function bIt(r) {
  return eIt(r);
}
function cNe(r, e) {
  e === void 0 && (e = {});
  const {
      open: a,
      onOpenChange: s,
      dataRef: l,
      elements: {
        domReference: u
      }
    } = r,
    {
      enabled: p = !0,
      event: m = "click",
      toggle: b = !0,
      ignoreMouse: g = !1,
      keyboardHandlers: _ = !0,
      stickIfOpen: k = !0
    } = e,
    x = wr.useRef(),
    C = wr.useRef(!1),
    E = wr.useMemo(() => ({
      onPointerDown(A) {
        x.current = A.pointerType;
      },
      onMouseDown(A) {
        const $ = x.current;
        A.button === 0 && m !== "click" && (WY($, !0) && g || (a && b && (!(l.current.openEvent && k) || l.current.openEvent.type === "mousedown") ? s(!1, A.nativeEvent, "click") : (A.preventDefault(), s(!0, A.nativeEvent, "click"))));
      },
      onClick(A) {
        const $ = x.current;
        if (m === "mousedown" && x.current) {
          x.current = void 0;
          return;
        }
        WY($, !0) && g || (a && b && (!(l.current.openEvent && k) || l.current.openEvent.type === "click") ? s(!1, A.nativeEvent, "click") : s(!0, A.nativeEvent, "click"));
      },
      onKeyDown(A) {
        x.current = void 0, !(A.defaultPrevented || !_ || gIt(A)) && (A.key === " " && !bIt(u) && (A.preventDefault(), C.current = !0), !Grr(A) && A.key === "Enter" && s(!(a && b), A.nativeEvent, "click"));
      },
      onKeyUp(A) {
        A.defaultPrevented || !_ || gIt(A) || bIt(u) || A.key === " " && C.current && (C.current = !1, s(!(a && b), A.nativeEvent, "click"));
      }
    }), [l, u, m, g, _, s, a, k, b]);
  return wr.useMemo(() => p ? {
    reference: E
  } : {}, [p, E]);
}
function lNe(r, e) {
  e === void 0 && (e = {});
  const {
      open: a,
      onOpenChange: s,
      elements: l,
      dataRef: u
    } = r,
    {
      enabled: p = !0,
      escapeKey: m = !0,
      outsidePress: b = !0,
      outsidePressEvent: g = "pointerdown",
      referencePress: _ = !1,
      referencePressEvent: k = "pointerdown",
      ancestorScroll: x = !1,
      bubbles: C,
      capture: E
    } = e,
    A = WT(),
    $ = mh(typeof b == "function" ? b : () => !1),
    I = typeof b == "function" ? $ : b,
    R = wr.useRef(!1),
    {
      escapeKey: M,
      outsidePress: P
    } = qIt(C),
    {
      escapeKey: j,
      outsidePress: L
    } = qIt(E),
    z = wr.useRef(!1),
    B = mh(K => {
      var X;
      if (!a || !p || !m || K.key !== "Escape" || z.current) return;
      const J = (X = u.current.floatingContext) == null ? void 0 : X.nodeId,
        te = A ? cP(A.nodesRef.current, J) : [];
      if (!M && (K.stopPropagation(), te.length > 0)) {
        let ne = !0;
        if (te.forEach(ie => {
          var W;
          if ((W = ie.context) != null && W.open && !ie.context.dataRef.current.__escapeKeyBubbles) {
            ne = !1;
            return;
          }
        }), !ne) return;
      }
      s(!1, yrr(K) ? K.nativeEvent : K, "escape-key");
    }),
    F = mh(K => {
      var X;
      const J = i(() => {
        var te;
        B(K), (te = UT(K)) == null || te.removeEventListener("keydown", J);
      }, "callback");
      (X = UT(K)) == null || X.addEventListener("keydown", J);
    }),
    q = mh(K => {
      var X;
      const J = u.current.insideReactTree;
      u.current.insideReactTree = !1;
      const te = R.current;
      if (R.current = !1, g === "click" && te || J || typeof I == "function" && !I(K)) return;
      const ne = UT(K),
        ie = "[" + SB("inert") + "]",
        W = k0(l.floating).querySelectorAll(ie);
      let oe = Bo(ne) ? ne : null;
      for (; oe && !Y_(oe);) {
        const de = n3(oe);
        if (Y_(de) || !Bo(de)) break;
        oe = de;
      }
      if (W.length && Bo(ne) && !grr(ne) && !Oy(ne, l.floating) && Array.from(W).every(de => !Oy(oe, de))) return;
      if (bc(ne) && V) {
        const de = Y_(ne),
          pe = _0(ne),
          ye = /auto|scroll/,
          ue = de || ye.test(pe.overflowX),
          ge = de || ye.test(pe.overflowY),
          we = ue && ne.clientWidth > 0 && ne.scrollWidth > ne.clientWidth,
          Ce = ge && ne.clientHeight > 0 && ne.scrollHeight > ne.clientHeight,
          Ae = pe.direction === "rtl",
          Se = Ce && (Ae ? K.offsetX <= ne.offsetWidth - ne.clientWidth : K.offsetX > ne.clientWidth),
          je = we && K.offsetY > ne.clientHeight;
        if (Se || je) return;
      }
      const le = (X = u.current.floatingContext) == null ? void 0 : X.nodeId,
        Q = A && cP(A.nodesRef.current, le).some(de => {
          var pe;
          return KIe(K, (pe = de.context) == null ? void 0 : pe.elements.floating);
        });
      if (KIe(K, l.floating) || KIe(K, l.domReference) || Q) return;
      const ce = A ? cP(A.nodesRef.current, le) : [];
      if (ce.length > 0) {
        let de = !0;
        if (ce.forEach(pe => {
          var ye;
          if ((ye = pe.context) != null && ye.open && !pe.context.dataRef.current.__outsidePressBubbles) {
            de = !1;
            return;
          }
        }), !de) return;
      }
      s(!1, K, "outside-press");
    }),
    H = mh(K => {
      var X;
      const J = i(() => {
        var te;
        q(K), (te = UT(K)) == null || te.removeEventListener(g, J);
      }, "callback");
      (X = UT(K)) == null || X.addEventListener(g, J);
    });
  wr.useEffect(() => {
    if (!a || !p) return;
    u.current.__escapeKeyBubbles = M, u.current.__outsidePressBubbles = P;
    let K = -1;
    function X(W) {
      s(!1, W, "ancestor-scroll");
    }
    i(X, "onScroll");
    function J() {
      window.clearTimeout(K), z.current = !0;
    }
    i(J, "handleCompositionStart");
    function te() {
      K = window.setTimeout(() => {
        z.current = !1;
      }, Lme() ? 5 : 0);
    }
    i(te, "handleCompositionEnd");
    const ne = k0(l.floating);
    m && (ne.addEventListener("keydown", j ? F : B, j), ne.addEventListener("compositionstart", J), ne.addEventListener("compositionend", te)), I && ne.addEventListener(g, L ? H : q, L);
    let ie = [];
    return x && (Bo(l.domReference) && (ie = RS(l.domReference)), Bo(l.floating) && (ie = ie.concat(RS(l.floating))), !Bo(l.reference) && l.reference && l.reference.contextElement && (ie = ie.concat(RS(l.reference.contextElement)))), ie = ie.filter(W => {
      var oe;
      return W !== ((oe = ne.defaultView) == null ? void 0 : oe.visualViewport);
    }), ie.forEach(W => {
      W.addEventListener("scroll", X, {
        passive: !0
      });
    }), () => {
      m && (ne.removeEventListener("keydown", j ? F : B, j), ne.removeEventListener("compositionstart", J), ne.removeEventListener("compositionend", te)), I && ne.removeEventListener(g, L ? H : q, L), ie.forEach(W => {
        W.removeEventListener("scroll", X);
      }), window.clearTimeout(K);
    };
  }, [u, l, m, I, g, a, s, x, p, M, P, B, j, F, q, L, H]), wr.useEffect(() => {
    u.current.insideReactTree = !1;
  }, [u, I, g]);
  const Z = wr.useMemo(() => ({
      onKeyDown: B,
      ...(_ && {
        [air[k]]: K => {
          s(!1, K.nativeEvent, "reference-press");
        },
        ...(k !== "click" && {
          onClick(K) {
            s(!1, K.nativeEvent, "reference-press");
          }
        })
      })
    }), [B, s, _, k]),
    V = wr.useMemo(() => ({
      onKeyDown: B,
      onMouseDown() {
        R.current = !0;
      },
      onMouseUp() {
        R.current = !0;
      },
      [oir[g]]: () => {
        u.current.insideReactTree = !0;
      }
    }), [B, g, u]);
  return wr.useMemo(() => p ? {
    reference: Z,
    floating: V
  } : {}, [p, Z, V]);
}
function Wrr(r) {
  const {
      open: e = !1,
      onOpenChange: a,
      elements: s
    } = r,
    l = hfe(),
    u = wr.useRef({}),
    [p] = wr.useState(() => lIt()),
    m = GT() != null;
  {
    const C = s.reference;
    C && !Bo(C) && jrr("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `refs.setPositionReference()`", "instead.");
  }
  const [b, g] = wr.useState(s.reference),
    _ = mh((C, E, A) => {
      u.current.openEvent = C ? E : void 0, p.emit("openchange", {
        open: C,
        event: E,
        reason: A,
        nested: m
      }), a?.(C, E, A);
    }),
    k = wr.useMemo(() => ({
      setPositionReference: g
    }), []),
    x = wr.useMemo(() => ({
      reference: b || s.reference || null,
      floating: s.floating || null,
      domReference: s.reference
    }), [b, s.reference, s.floating]);
  return wr.useMemo(() => ({
    dataRef: u,
    open: e,
    onOpenChange: _,
    elements: x,
    events: p,
    floatingId: l,
    refs: k
  }), [e, _, x, p, l, k]);
}