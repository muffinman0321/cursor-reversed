function ZpS(e, t) {
  const {
      nodeId: n,
      externalTree: i
    } = e,
    r = t.useState("referenceElement"),
    s = t.useState("floatingElement"),
    o = t.useState("domReferenceElement"),
    a = t.useState("open"),
    c = t.useState("floatingId"),
    [l, u] = OSe.useState(null),
    [h, p] = OSe.useState(void 0),
    [g, f] = OSe.useState(void 0),
    v = OSe.useRef(null),
    b = mtn(i),
    y = OSe.useMemo(() => ({
      reference: r,
      floating: s,
      domReference: o
    }), [r, s, o]),
    w = rpS({
      ...e,
      elements: {
        ...y,
        ...(l && {
          reference: l
        })
      }
    }),
    E = jA(h) ? h : null,
    x = g === void 0 ? t.state.floatingElement : g;
  t.useSyncedValue("referenceElement", h ?? null), t.useSyncedValue("domReferenceElement", h === void 0 ? o : E), t.useSyncedValue("floatingElement", x);
  const A = OSe.useCallback(H => {
      const B = jA(H) ? {
        getBoundingClientRect: () => H.getBoundingClientRect(),
        getClientRects: () => H.getClientRects(),
        contextElement: H
      } : H;
      u(B), w.refs.setReference(B);
    }, [w.refs]),
    M = OSe.useCallback(H => {
      (jA(H) || H === null) && (v.current = H, p(H)), (jA(w.refs.reference.current) || w.refs.reference.current === null || H !== null && !jA(H)) && w.refs.setReference(H);
    }, [w.refs, p]),
    D = OSe.useCallback(H => {
      f(H), w.refs.setFloating(H);
    }, [w.refs]),
    L = OSe.useMemo(() => ({
      ...w.refs,
      setReference: M,
      setFloating: D,
      setPositionReference: A,
      domReference: v
    }), [w.refs, M, D, A]),
    O = OSe.useMemo(() => ({
      ...w.elements,
      domReference: o
    }), [w.elements, o]),
    F = OSe.useMemo(() => ({
      ...w,
      dataRef: t.context.dataRef,
      open: a,
      onOpenChange: t.setOpen,
      events: t.context.events,
      floatingId: c,
      refs: L,
      elements: O,
      nodeId: n,
      rootStore: t
    }), [w, L, O, n, t, a, c]);
  return nk(() => {
    o && (v.current = o);
  }, [o]), nk(() => {
    t.context.dataRef.current.floatingContext = F;
    const H = b?.nodesRef.current.find(B => B.id === n);
    H && (H.context = F);
  }), OSe.useMemo(() => ({
    ...w,
    context: F,
    refs: L,
    elements: O,
    rootStore: t
  }), [w, L, O, F, t]);
}
I();
import * as kam from "./react-runtime/react/esm-index-production.js";
I();
var QpS = class veg {
    constructor() {
      this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new YWe(), this.restTimeout = new YWe(), this.handleCloseOptions = void 0;
    }
    static create() {
      return new veg();
    }
    dispose = () => {
      this.openChangeTimeout.clear(), this.restTimeout.clear();
    };
    disposeEffect = () => this.dispose;
  },
  Ywr = new WeakMap();
function Xwr(e) {
  if (!e.performedPointerEventsMutation) return;
  const t = e.pointerEventsScopeElement;
  t && Ywr.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), Ywr.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function wam(e, t) {
  const {
      scopeElement: n,
      referenceElement: i,
      floatingElement: r
    } = t,
    s = Ywr.get(n);
  s && s !== e && Xwr(s), Xwr(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = i, e.pointerEventsFloatingElement = r, Ywr.set(n, e), n.style.pointerEvents = "none", i.style.pointerEvents = "auto", r.style.pointerEvents = "auto";
}
function Cam(e) {
  const t = e.context.dataRef.current,
    n = BOe(() => t.hoverInteractionState ?? QpS.create()).current;
  return t.hoverInteractionState || (t.hoverInteractionState = n), ula(t.hoverInteractionState.disposeEffect), t.hoverInteractionState;
}
function JpS(e, t = {}) {
  const {
      enabled: n = !0,
      closeDelay: i = 0,
      nodeId: r
    } = t,
    s = "rootStore" in e ? e.rootStore : e,
    o = s.useState("open"),
    a = s.useState("floatingElement"),
    c = s.useState("domReferenceElement"),
    {
      dataRef: l
    } = s.context,
    u = mtn(),
    h = Wwr(),
    p = Cam(s),
    g = atn(),
    f = j0(() => tom(l.current.openEvent?.type, p.interactedInside)),
    v = j0(() => kuS(l.current.openEvent?.type)),
    b = j0(() => {
      Xwr(p);
    });
  nk(() => {
    o || (p.pointerType = void 0, p.restTimeoutPending = !1, p.interactedInside = !1, b());
  }, [o, p, b]), kam.useEffect(() => b, [b]), nk(() => {
    if (n && o && p.handleCloseOptions?.blockPointerEvents && v() && jA(c) && a) {
      const y = c,
        w = a,
        E = xL(a),
        x = u?.nodesRef.current.find(L => L.id === h)?.context?.elements.floating;
      x && (x.style.pointerEvents = "");
      const A = p.pointerEventsScopeElement !== w ? p.pointerEventsScopeElement : null,
        M = x !== w ? x : null,
        D = p.handleCloseOptions?.getScope?.() ?? A ?? M ?? y.closest("[data-rootownerid]") ?? E.body;
      return wam(p, {
        scopeElement: D,
        referenceElement: y,
        floatingElement: w
      }), () => {
        b();
      };
    }
  }, [n, o, c, a, p, v, u, h, b]), kam.useEffect(() => {
    if (!n) return;
    function y() {
      return !!(u && h && Tat(u.nodesRef.current, h).length > 0);
    }
    function w(L) {
      const O = wla(i, "close", p.pointerType),
        F = () => {
          s.setOpen(!1, q4(gE.triggerHover, L)), u?.events.emit("floating.closed", L);
        };
      O ? p.openChangeTimeout.start(O, F) : (p.openChangeTimeout.clear(), F());
    }
    function E(L) {
      const O = JIe(L);
      if (!yuS(O)) {
        p.interactedInside = !1;
        return;
      }
      p.interactedInside = O?.closest("[aria-haspopup]") != null;
    }
    function x() {
      p.openChangeTimeout.clear(), g.clear(), u?.events.off("floating.closed", M), b();
    }
    function A(L) {
      if (y() && u) {
        u.events.on("floating.closed", M);
        return;
      }
      if (Zsm(L.relatedTarget, s.context.triggerElements)) return;
      const O = l.current.floatingContext?.nodeId ?? r,
        F = L.relatedTarget;
      if (!(u && O && jA(F) && Tat(u.nodesRef.current, O, !1).some(B => tC(B.context?.elements.floating, F)))) {
        if (p.handler) {
          p.handler(L);
          return;
        }
        b(), v() && !f() && w(L);
      }
    }
    function M(L) {
      !u || !h || y() || g.start(0, () => {
        u.events.off("floating.closed", M), s.setOpen(!1, q4(gE.triggerHover, L)), u.events.emit("floating.closed", L);
      });
    }
    const D = a;
    return QWe(D && fE(D, "mouseenter", x), D && fE(D, "mouseleave", A), D && fE(D, "pointerdown", E, !0), () => {
      u?.events.off("floating.closed", M);
    });
  }, [n, a, s, l, i, r, v, f, b, p, u, h, g]);
}
I();
import * as oqn from "./react-runtime/react/esm-index-production.js";
import * as emS from "./react-runtime/react-dom/esm-index-production.js";
var tmS = {
  current: null
};
function nmS(e, t = {}) {
  const {
      enabled: n = !0,
      delay: i = 0,
      handleClose: r = null,
      mouseOnly: s = !1,
      restMs: o = 0,
      move: a = !0,
      triggerElementRef: c = tmS,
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
    w = mtn(l),
    E = Cam(v),
    x = oqn.useRef(!1),
    A = oce(r),
    M = oce(i),
    D = oce(o),
    L = oce(n),
    O = oce(g),
    F = oce(p),
    H = j0(() => tom(b.current.openEvent?.type, E.interactedInside)),
    B = j0(() => O.current?.() !== !1),
    G = j0((z, Y, Z) => {
      const X = v.context.triggerElements;
      if (X.hasElement(Y)) return !z || !tC(z, Y);
      if (!jA(Z)) return !1;
      const K = Z;
      return X.hasMatchingElement(Q => tC(Q, K)) && (!z || !tC(z, K));
    }),
    j = j0(() => {
      if (!E.handler) return;
      xL(v.select("domReferenceElement")).removeEventListener("mousemove", E.handler), E.handler = void 0;
    }),
    q = j0(() => {
      Xwr(E);
    });
  return u && (E.handleCloseOptions = r?.__options), oqn.useEffect(() => j, [j]), oqn.useEffect(() => {
    if (!n) return;
    function z(Y) {
      Y.open ? x.current = !1 : (x.current = Y.reason === gE.triggerHover, j(), E.openChangeTimeout.clear(), E.restTimeout.clear(), E.blockMouseMove = !0, E.restTimeoutPending = !1);
    }
    return y.on("openchange", z), () => {
      y.off("openchange", z);
    };
  }, [n, y, E, j]), oqn.useEffect(() => {
    if (!n) return;
    function z(te, ee = !0) {
      const ne = wla(M.current, "close", E.pointerType);
      ne ? E.openChangeTimeout.start(ne, () => {
        v.setOpen(!1, q4(gE.triggerHover, te)), w?.events.emit("floating.closed", te);
      }) : ee && (E.openChangeTimeout.clear(), v.setOpen(!1, q4(gE.triggerHover, te)), w?.events.emit("floating.closed", te));
    }
    const Y = c.current ?? (u ? v.select("domReferenceElement") : null);
    if (!jA(Y)) return;
    function Z(te) {
      if (E.openChangeTimeout.clear(), E.blockMouseMove = !1, s && !ltn(E.pointerType)) return;
      const ee = eom(D.current),
        ne = wla(M.current, "open", E.pointerType),
        oe = JIe(te),
        ce = te.currentTarget ?? null,
        le = v.select("domReferenceElement");
      let ue = ce;
      if (jA(oe) && !v.context.triggerElements.hasElement(oe)) {
        for (const Ne of v.context.triggerElements.elements()) if (tC(Ne, oe)) {
          ue = Ne;
          break;
        }
      }
      jA(ce) && jA(le) && !v.context.triggerElements.hasElement(ce) && tC(ce, le) && (ue = le);
      const de = ue == null ? !1 : G(le, ue, oe),
        pe = v.select("open"),
        fe = F.current?.() ?? v.select("transitionStatus") === "ending",
        me = !pe && fe && x.current,
        Ce = !de && jA(ue) && jA(le) && tC(le, ue) && me,
        ye = ee > 0 && !ne,
        ke = de && (pe || me) || Ce,
        Re = !pe || de;
      if (ke) {
        B() && v.setOpen(!0, q4(gE.triggerHover, te, ue));
        return;
      }
      ye || (ne ? E.openChangeTimeout.start(ne, () => {
        Re && B() && v.setOpen(!0, q4(gE.triggerHover, te, ue));
      }) : Re && B() && v.setOpen(!0, q4(gE.triggerHover, te, ue)));
    }
    function X(te) {
      if (H()) {
        q();
        return;
      }
      j();
      const ee = v.select("domReferenceElement"),
        ne = xL(ee);
      E.restTimeout.clear(), E.restTimeoutPending = !1;
      const oe = b.current.floatingContext ?? h?.();
      if (Zsm(te.relatedTarget, v.context.triggerElements)) return;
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
      (E.pointerType === "touch" ? !tC(v.select("floatingElement"), te.relatedTarget) : !0) && z(te);
    }
    function K(te) {
      tC(Y, te.relatedTarget) || (E.openChangeTimeout.clear(), E.restTimeout.clear(), E.restTimeoutPending = !1);
    }
    const Q = f ? fE(Y, "mouseout", K) : void 0;
    return a ? QWe(fE(Y, "mousemove", Z, {
      once: !0
    }), fE(Y, "mouseenter", Z), fE(Y, "mouseleave", X), Q) : QWe(fE(Y, "mouseenter", Z), fE(Y, "mouseleave", X), Q);
  }, [j, q, b, M, v, n, A, E, u, G, H, s, a, D, c, w, L, h, F, B, f]), oqn.useMemo(() => {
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
        if (s && !ltn(E.pointerType)) return;
        if (Q && te && E.handleCloseOptions?.blockPointerEvents) {
          const oe = v.select("floatingElement");
          if (oe) {
            const ce = E.handleCloseOptions?.getScope?.() ?? X.ownerDocument.body;
            wam(E, {
              scopeElement: ce,
              referenceElement: X,
              floatingElement: oe
            });
          }
        }
        const ee = eom(D.current);
        if (Q && !te || ee === 0 || !te && E.restTimeoutPending && Y.movementX ** 2 + Y.movementY ** 2 < 2) return;
        E.restTimeout.clear();
        function ne() {
          if (E.restTimeoutPending = !1, H()) return;
          const oe = v.select("open");
          !E.blockMouseMove && (!oe || te) && B() && v.setOpen(!0, q4(gE.triggerHover, Z, X));
        }
        E.pointerType === "touch" ? emS.flushSync(() => {
          ne();
        }) : te && Q ? ne() : (E.restTimeoutPending = !0, E.restTimeout.start(ee, ne));
      }
    };
  }, [n, E, H, G, s, v, D, B]);
}
I();
var Tam = .1,
  imS = Tam * Tam,
  fP = .5;
function Zwr(e, t, n, i, r, s) {
  return i >= t != s >= t && e <= (r - n) * (t - i) / (s - i) + n;
}
function Qwr(e, t, n, i, r, s, o, a, c, l) {
  let u = !1;
  return Zwr(e, t, n, i, r, s) && (u = !u), Zwr(e, t, r, s, o, a) && (u = !u), Zwr(e, t, o, a, c, l) && (u = !u), Zwr(e, t, c, l, n, i) && (u = !u), u;
}
function rmS(e, t, n) {
  return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
}
function Jwr(e, t, n, i, r, s) {
  const o = Math.min(n, r),
    a = Math.max(n, r),
    c = Math.min(i, s),
    l = Math.max(i, s);
  return e >= o && e <= a && t >= c && t <= l;
}
function smS(e = {}) {
  const {
      blockPointerEvents: t = !1
    } = e,
    n = new YWe(),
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
          O = A * A * imS;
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
          L = JIe(E),
          O = E.type === "mouseleave",
          F = tC(A, L),
          H = tC(x, L);
        if (F && (p = !0, !O)) return;
        if (H && (p = !1, !O)) {
          p = !0;
          return;
        }
        if (O && jA(E.relatedTarget) && tC(A, E.relatedTarget)) return;
        function B() {
          return !!(u && Tat(u.nodesRef.current, l).length > 0);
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
            ne = Jwr(M, D, K, j.top + 1, Q, q.bottom - 1);
            break;
          case "bottom":
            ne = Jwr(M, D, K, q.top + 1, Q, j.bottom - 1);
            break;
          case "left":
            ne = Jwr(M, D, q.right - 1, ee, j.left + 1, te);
            break;
          case "right":
            ne = Jwr(M, D, j.right - 1, ee, q.left + 1, te);
            break;
          default:
        }
        if (ne) return;
        if (p && !rmS(M, D, j)) {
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
              const ce = Z ? fP / 2 : fP * 4,
                le = Z || z ? r + ce : r - ce,
                ue = Z ? r - ce : z ? r + ce : r - ce,
                de = s + fP + 1,
                pe = z || Z ? q.bottom - fP : q.top,
                fe = z ? Z ? q.bottom - fP : q.top : q.bottom - fP;
              oe = Qwr(M, D, le, de, ue, de, q.left, pe, q.right, fe);
              break;
            }
          case "bottom":
            {
              const ce = Z ? fP / 2 : fP * 4,
                le = Z || z ? r + ce : r - ce,
                ue = Z ? r - ce : z ? r + ce : r - ce,
                de = s - fP,
                pe = z || Z ? q.top + fP : q.bottom,
                fe = z ? Z ? q.top + fP : q.bottom : q.top + fP;
              oe = Qwr(M, D, le, de, ue, de, q.left, pe, q.right, fe);
              break;
            }
          case "left":
            {
              const ce = X ? fP / 2 : fP * 4,
                le = X || Y ? s + ce : s - ce,
                ue = X ? s - ce : Y ? s + ce : s - ce,
                de = r + fP + 1,
                pe = Y || X ? q.right - fP : q.left,
                fe = Y ? X ? q.right - fP : q.left : q.right - fP;
              oe = Qwr(M, D, pe, q.top, fe, q.bottom, de, le, de, ue);
              break;
            }
          case "right":
            {
              const ce = X ? fP / 2 : fP * 4,
                le = X || Y ? s + ce : s - ce,
                ue = X ? s - ce : Y ? s + ce : s - ce,
                de = r - fP,
                pe = Y || X ? q.left + fP : q.right,
                fe = Y ? X ? q.left + fP : q.right : q.left + fP;
              oe = Qwr(M, D, de, le, de, ue, pe, q.top, fe, q.bottom);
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
I();
import * as Eam from "./react-runtime/react/esm-index-production.js";
var tua = Eam.createContext(void 0);
process.env.NODE_ENV !== "production" && (tua.displayName = "PopoverRootContext");
function exe(e) {
  const t = Eam.useContext(tua);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>." : Eat(47));
  return t;
}
I();
import * as nua from "./react-runtime/react/esm-index-production.js";
import * as omS from "./react-runtime/react-dom/esm-index-production.js";
I();
var amS = class extends Jla {
    setState(e) {}
    update(e) {}
    set(e, t) {}
    notifyAll() {}
  },
  Iam = {
    ...KpS,
    disabled: e => e.disabled,
    instantType: e => e.instantType,
    openMethod: e => e.openMethod,
    openChangeReason: e => e.openChangeReason,
    modal: e => e.modal,
    focusManagerModal: e => e.focusManagerModal,
    stickIfOpen: e => e.stickIfOpen,
    titleElementId: e => e.titleElementId,
    descriptionElementId: e => e.descriptionElementId,
    openOnHover: e => e.openOnHover,
    closeDelay: e => e.closeDelay,
    adaptiveOrigin: e => e.adaptiveOrigin
  },
  cmS = class extends Jla {
    constructor(e, t, n) {
      const i = new _am();
      super(xam(e, i, t, n), Aam(i), Iam);
    }
    setOpen = (e, t) => {
      const n = t.reason === gE.triggerHover,
        i = t.reason === gE.triggerPress && t.event.detail === 0,
        r = !e && (t.reason === gE.escapeKey || t.reason == null),
        s = UpS(t),
        o = this.select("activeTriggerId");
      if (!e && t.reason === gE.closePress && t.trigger == null && o != null && (t.trigger = this.context.triggerElements.getById(o) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled) return;
      this.state.floatingRootContext.dispatchOpenChange(e, t);
      const a = () => {
        const l = BpS(this.state, e, t.trigger, s());
        l.openChangeReason = t.reason, this.update(l);
      };
      n ? (this.set("stickIfOpen", !0), this.context.stickIfOpenTimeout.start(ihS, () => {
        this.set("stickIfOpen", !1);
      }), omS.flushSync(a)) : a();
      let c;
      i ? c = "click" : r ? c = "dismiss" : t.reason === gE.focusOut && (c = "focus"), this.set("instantType", c);
    };
  };
function lmS() {
  const e = new _am(),
    t = new amS(Object.freeze(xam(void 0, e)), Object.freeze(Aam(e)), Iam);
  return Object.assign(t, {
    setOpen: KWe
  });
}
function xam(e, t, n, i = !1) {
  const r = {
    ...qpS(t, n, i),
    disabled: !1,
    modal: !1,
    focusManagerModal: !1,
    instantType: void 0,
    openMethod: null,
    openChangeReason: null,
    titleElementId: void 0,
    descriptionElementId: void 0,
    stickIfOpen: !0,
    openOnHover: !1,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...e
  };
  return r.open && e?.mounted === void 0 && (r.mounted = !0), r;
}
function Aam(e) {
  return {
    popupRef: nua.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerFocusTargetRef: nua.createRef(),
    beforeContentFocusGuardRef: nua.createRef(),
    stickIfOpenTimeout: new YWe(),
    triggerElements: e
  };
}
import { jsx as aqn, jsxs as umS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iua = Dsm(function ({
  props: t
}) {
  const {
      children: n,
      open: i,
      defaultOpen: r = !1,
      onOpenChange: s,
      onOpenChangeComplete: o,
      modal: a = !1,
      handle: c,
      triggerId: l,
      defaultTriggerId: u = null
    } = t,
    h = hmS(c, {
      modal: a,
      open: r,
      openProp: i,
      activeTriggerId: u,
      triggerIdProp: l
    });
  h.useControlledProp("openProp", i), h.useControlledProp("triggerIdProp", l);
  const p = h.useState("open"),
    g = h.useState("mounted"),
    f = h.useState("payload");
  h.useContextCallback("onOpenChange", s), h.useContextCallback("onOpenChangeComplete", o), jpS(h, p), HpS(h);
  const {
    forceUnmount: v
  } = WpS(p, h, () => {
    h.update({
      stickIfOpen: !0,
      openChangeReason: null
    });
  });
  h.useSyncedValues({
    modal: a
  }), ala.useEffect(() => {
    p || h.context.stickIfOpenTimeout.clear();
  }, [h, p]), ala.useImperativeHandle(t.actionsRef, () => ({
    unmount: v,
    close: () => h.setOpen(!1, q4(gE.imperativeAction))
  }), [v, h]);
  const b = p || g;
  return umS(tua.Provider, {
    value: h,
    children: [c && aqn(OpS, {
      handle: c,
      store: h
    }), b && aqn(pmS, {
      store: h,
      modal: a
    }), typeof n == "function" ? n({
      payload: f
    }) : n]
  });
});
process.env.NODE_ENV !== "production" && (iua.displayName = "PopoverRootComponent");
function dmS(e) {
  return exe(!0) ? aqn(iua, {
    props: e
  }) : aqn(mhS, {
    children: aqn(iua, {
      props: e
    })
  });
}
function hmS(e, t) {
  const n = NpS((i, r) => new cmS(t, i, r));
  return ala.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
}
function pmS({
  store: e,
  modal: t
}) {
  const n = e.useState("floatingRootContext"),
    i = khS(n, {
      outsidePressEvent: {
        mouse: t === "trap-focus" ? "sloppy" : "intentional",
        touch: "sloppy"
      }
    }),
    r = i.reference,
    s = i.floating;
  return GpS(e, {
    activeTriggerProps: r,
    inactiveTriggerProps: r,
    popupProps: s
  }), null;
}
I();
import * as rua from "./react-runtime/react/esm-index-production.js";
I();
import * as eCr from "./react-runtime/react/esm-index-production.js";
I();
var Ram = Nom("error", "Base UI");
I();
import * as Mam from "./react-runtime/react/esm-index-production.js";
var Dam = Mam.createContext(void 0);
process.env.NODE_ENV !== "production" && (Dam.displayName = "CompositeRootContext");
function mmS(e = !1) {
  const t = Mam.useContext(Dam);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>." : Eat(16));
  return t;
}
I();
import * as gmS from "./react-runtime/react/esm-index-production.js";
function fmS(e) {
  const {
      focusableWhenDisabled: t,
      disabled: n,
      composite: i = !1,
      tabIndex: r = 0,
      isNativeButton: s
    } = e,
    o = i && t !== !1,
    a = i && t === !1;
  return {
    props: gmS.useMemo(() => {
      const l = {
        onKeyDown(u) {
          n && t && u.key !== "Tab" && u.preventDefault();
        }
      };
      return i || (l.tabIndex = r, !s && n && (l.tabIndex = t ? r : -1)), (s && (t || o) || !s && n) && (l["aria-disabled"] = n), s && (!t || a) && (l.disabled = n), l;
    }, [i, n, t, o, a, s, r])
  };
}
I();
function sua(e, t, {
  detail: n = 0
} = {}) {
  e.dispatchEvent(new (V4(e).PointerEvent)("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: n,
    shiftKey: t.shiftKey,
    ctrlKey: t.ctrlKey,
    altKey: t.altKey,
    metaKey: t.metaKey
  }));
}
function Pam(e = {}) {
  const {
      disabled: t = !1,
      focusableWhenDisabled: n,
      tabIndex: i = 0,
      native: r = !0,
      composite: s
    } = e,
    o = eCr.useRef(null),
    a = mmS(!0),
    c = s ?? a !== void 0,
    {
      props: l
    } = fmS({
      focusableWhenDisabled: n,
      disabled: t,
      composite: c,
      tabIndex: i,
      isNativeButton: r
    });
  process.env.NODE_ENV !== "production" && eCr.useEffect(() => {
    if (!o.current) return;
    const g = tCr(o.current);
    if (r) {
      if (!g) {
        const f = ZVn.captureOwnerStack?.() || "";
        Ram(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${f}`);
      }
    } else if (g) {
      const f = ZVn.captureOwnerStack?.() || "";
      Ram(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${f}`);
    }
  }, [r]);
  const u = eCr.useCallback(() => {
    const g = o.current;
    tCr(g) && c && t && l.disabled === void 0 && g.disabled && (g.disabled = !1);
  }, [t, l.disabled, c]);
  nk(u, [u]);
  const h = eCr.useCallback((g = {}) => {
      const {
        onClick: f,
        onMouseDown: v,
        onKeyUp: b,
        onKeyDown: y,
        onPointerDown: w,
        ...E
      } = g;
      return Hla({
        onClick(x) {
          if (t) {
            x.preventDefault();
            return;
          }
          f?.(x);
        },
        onMouseDown(x) {
          t || v?.(x);
        },
        onKeyDown(x) {
          if (t || (Hwr(x), y?.(x), x.baseUIHandlerPrevented)) return;
          const A = x.target === x.currentTarget,
            M = x.currentTarget,
            D = tCr(M),
            L = !r && vmS(M),
            O = A && (r ? D : !L),
            F = x.key === "Enter",
            H = x.key === " ",
            B = M.getAttribute("role"),
            G = B?.startsWith("menuitem") || B === "option" || B === "gridcell";
          if (A && c && H) {
            if (x.defaultPrevented && G) return;
            x.preventDefault(), (!r || D) && (x.preventBaseUIHandler(), sua(M, x));
            return;
          }
          if (!O || r || !H && !F) {
            A && L && H && x.preventDefault();
            return;
          }
          x.defaultPrevented || (x.preventDefault(), F && (x.preventBaseUIHandler(), sua(M, x)));
        },
        onKeyUp(x) {
          if (!t) {
            if (Hwr(x), b?.(x), x.target === x.currentTarget && r && c && tCr(x.currentTarget) && x.key === " ") {
              x.preventDefault();
              return;
            }
            x.baseUIHandlerPrevented || x.target === x.currentTarget && !r && !c && !x.defaultPrevented && x.key === " " && (x.preventBaseUIHandler(), sua(x.currentTarget, x));
          }
        },
        onPointerDown(x) {
          if (t) {
            x.preventDefault();
            return;
          }
          w?.(x);
        }
      }, r ? {
        type: "button"
      } : {
        role: "button"
      }, l, E);
    }, [t, l, c, r]),
    p = j0(g => {
      o.current = g, u();
    });
  return {
    getButtonProps: h,
    buttonRef: p
  };
}
function tCr(e) {
  return QF(e) && e.tagName === "BUTTON";
}
function vmS(e) {
  return QF(e) && e.tagName === "A" && !!e.href;
}
I();
var _mS = 300;
I();
function oua(e) {
  return Uwr(e, "base-ui");
}
I();
import * as bmS from "./react-runtime/react/esm-index-production.js";
import * as Lam from "./react-runtime/react-dom/esm-index-production.js";
function ymS(e, t) {
  const n = bmS.useRef(null);
  function i(s) {
    Lam.flushSync(() => {
      e.setOpen(!1, q4(gE.focusOut, s.nativeEvent, s.currentTarget));
    }), RdS(n.current)?.focus();
  }
  function r(s) {
    const o = e.select("positionerElement");
    if (o && ptn(s, o)) e.context.beforeContentFocusGuardRef.current?.focus();else {
      Lam.flushSync(() => {
        e.setOpen(!1, q4(gE.focusOut, s.nativeEvent, s.currentTarget));
      });
      let a = AdS(e.context.triggerFocusTargetRef.current || t.current);
      for (; a !== null && tC(o, a);) {
        const c = a;
        if (a = Dla(a), a === c) break;
      }
      a?.focus();
    }
  }
  return {
    preFocusGuardRef: n,
    handlePreFocusGuardFocus: i,
    handleFocusTargetFocus: r
  };
}
I();
import * as SmS from "./react-runtime/react/esm-index-production.js";
I();
import * as aua from "./react-runtime/react/esm-index-production.js";
function kmS(e) {
  const t = aua.useRef(""),
    n = aua.useCallback(r => {
      r.defaultPrevented || (t.current = r.pointerType, e(r, r.pointerType));
    }, [e]);
  return {
    onClick: aua.useCallback(r => {
      if (r.detail === 0) {
        e(r, "keyboard");
        return;
      }
      "pointerType" in r ? e(r, r.pointerType) : e(r, t.current), t.current = "";
    }, [e]),
    onPointerDown: n
  };
}
function wmS(e, t) {
  const n = j0((s, o) => {
      (typeof e == "function" ? e() : e) || t(o || (PSe.os.ios ? "touch" : ""));
    }),
    {
      onClick: i,
      onPointerDown: r
    } = kmS(n);
  return SmS.useMemo(() => ({
    onClick: i,
    onPointerDown: r
  }), [i, r]);
}
import { jsx as cua, jsxs as CmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Nam = NlS(function (t, n) {
  const {
      render: i,
      className: r,
      style: s,
      disabled: o = !1,
      nativeButton: a = !0,
      handle: c,
      payload: l,
      openOnHover: u = !1,
      delay: h = _mS,
      closeDelay: p = 0,
      id: g,
      ...f
    } = t,
    v = exe(!0),
    y = YpS(c) ?? v;
  if (!y) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Trigger> must be either used within a <Popover.Root> component or provided with a handle." : Eat(74));
  const w = oua(g),
    E = y.useState("isTriggerActive", w),
    x = y.useState("floatingRootContext"),
    A = y.useState("isOpenedByTrigger", w),
    M = y.useState("triggerPopupId", w),
    D = rua.useRef(null),
    {
      registerTrigger: L,
      isMountedByThisTrigger: O
    } = $pS(w, D, y, {
      payload: l,
      disabled: o,
      openOnHover: u,
      closeDelay: p
    }),
    F = y.useState("openChangeReason"),
    H = y.useState("stickIfOpen"),
    B = y.useState("openMethod"),
    G = y.useState("focusManagerModal"),
    j = nmS(x, {
      enabled: !o && u && (B !== "touch" || F !== gE.triggerPress),
      mouseOnly: !0,
      move: !1,
      handleClose: smS(),
      restMs: h,
      delay: {
        close: p
      },
      triggerElementRef: D,
      isActiveTrigger: E,
      isClosing: () => y.select("transitionStatus") === "ending"
    }),
    q = bhS(x, {
      stickIfOpen: H
    }),
    z = wmS(() => y.select("open"), le => {
      y.set("openMethod", le);
    }),
    Y = y.useState("triggerProps", O),
    {
      getButtonProps: Z,
      buttonRef: X
    } = Pam({
      disabled: o,
      native: a
    }),
    K = {
      open(le) {
        return le && F === gE.triggerPress ? _uS.open(le) : vuS.open(le);
      }
    },
    {
      preFocusGuardRef: Q,
      handlePreFocusGuardFocus: te,
      handleFocusTargetFocus: ee
    } = ymS(y, D),
    oe = UOe("button", t, {
      state: {
        disabled: o,
        open: A
      },
      ref: [X, n, L, D],
      props: [q.reference, j, Y, z, {
        [Wom]: "",
        id: w,
        "aria-haspopup": "dialog",
        "aria-expanded": A,
        "aria-controls": M
      }, f, Z],
      stateAttributesMapping: K
    }),
    ce = cua(rua.Fragment, {
      children: oe
    }, w);
  return O && !G ? CmS(rua.Fragment, {
    children: [cua(UAt, {
      ref: Q,
      onFocus: te
    }), ce, cua(UAt, {
      ref: y.context.triggerFocusTargetRef,
      onFocus: ee
    })]
  }) : ce;
});
process.env.NODE_ENV !== "production" && (Nam.displayName = "PopoverTrigger"), I();
import * as TmS from "./react-runtime/react/esm-index-production.js";
I();
import * as Oam from "./react-runtime/react/esm-index-production.js";
var lua = Oam.createContext(void 0);
process.env.NODE_ENV !== "production" && (lua.displayName = "PopoverPortalContext");
function EmS() {
  const e = Oam.useContext(lua);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Portal> is missing." : Eat(45));
  return e;
}
import { jsx as Fam } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Bam = TmS.forwardRef(function (t, n) {
  const {
    keepMounted: i = !1,
    ...r
  } = t;
  return exe().useState("mounted") || i ? Fam(lua.Provider, {
    value: i,
    children: Fam(Vom, {
      ref: n,
      ...r
    })
  }) : null;
});
process.env.NODE_ENV !== "production" && (Bam.displayName = "PopoverPortal"), I();
import * as Uam from "./react-runtime/react/esm-index-production.js";
I();
function $am(e) {
  return Fla(19) ? e : e ? "true" : void 0;
}
I();
import * as Ham from "./react-runtime/react/esm-index-production.js";
var uua = Ham.createContext(void 0);
process.env.NODE_ENV !== "production" && (uua.displayName = "PopoverPositionerContext");
function dua() {
  const e = Ham.useContext(uua);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>." : Eat(46));
  return e;
}
I();
import * as rGe from "./react-runtime/react/esm-index-production.js";
I();
import * as Wam from "./react-runtime/react/esm-index-production.js";
var Gam = Wam.createContext(void 0);
process.env.NODE_ENV !== "production" && (Gam.displayName = "DirectionContext");
function jam() {
  return Wam.useContext(Gam)?.direction ?? "ltr";
}
I();