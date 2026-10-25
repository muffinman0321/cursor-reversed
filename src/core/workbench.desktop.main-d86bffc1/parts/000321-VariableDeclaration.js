var $Ai,
  Bys,
  HAi,
  l4t,
  WAi,
  Uys,
  $ys,
  Hys,
  Waf = W({
    "markOthers.js"() {
      I(), Uw(), O6(), $Ai = {
        inert: new WeakMap(),
        "aria-hidden": new WeakMap()
      }, Bys = "data-base-ui-inert", HAi = {
        inert: new WeakSet(),
        "aria-hidden": new WeakSet()
      }, l4t = new WeakMap(), WAi = 0, Uys = (e, t) => t.map(n => {
        if (e.contains(n)) return n;
        const i = _Sl(n);
        return e.contains(i) ? i : null;
      }).filter(n => n != null), $ys = e => {
        const t = new Set();
        return e.forEach(n => {
          let i = n;
          for (; i && !t.has(i);) t.add(i), i = i.parentNode;
        }), t;
      }, Hys = (e, t, n) => {
        const i = [],
          r = s => {
            !s || n.has(s) || Array.from(s.children).forEach(o => {
              M$(o) !== "script" && (t.has(o) ? r(o) : i.push(o));
            });
          };
        return r(e), i;
      };
    }
  }),
  ySl,
  Wys,
  SSl,
  GAi,
  kSl,
  wSl,
  Gaf,
  jaf,
  jAi,
  R0n,
  CSl,
  Lse = W({
    "constants.js"() {
      I(), ySl = 500, Wys = 500, SSl = {
        style: {
          transition: "none"
        }
      }, GAi = "data-base-ui-click-trigger", kSl = "data-base-ui-swipe-ignore", wSl = "data-swipe-ignore", Gaf = `[${kSl}]`, jaf = `[${wSl}]`, jAi = {
        fallbackAxisSide: "none"
      }, R0n = {
        fallbackAxisSide: "end"
      }, CSl = {
        clipPath: "inset(50%)",
        position: "fixed",
        top: 0,
        left: 0
      };
    }
  });
import * as nX from "./react-runtime/react/esm-index-production.js";
import * as TSl from "./react-runtime/react-dom/esm-index-production.js";
import { jsxs as ESl, jsx as Gys } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ISl(e = {}) {
  const {
      ref: t,
      container: n,
      componentProps: i = BE,
      elementProps: r
    } = e,
    s = vZe(),
    a = jys()?.portalNode,
    [c, l] = nX.useState(null),
    [u, h] = nX.useState(null),
    p = Dl(b => {
      b !== null && h(b);
    }),
    g = nX.useRef(null);
  Bl(() => {
    if (n === null) {
      g.current && (g.current = null, h(null), l(null));
      return;
    }
    const b = (n && (JEi(n) ? n : n.current)) ?? a ?? document.body;
    if (b == null) {
      g.current && (g.current = null, h(null), l(null));
      return;
    }
    g.current !== b && (g.current = b, h(null), l(b));
  }, [n, a]);
  const f = pp("div", i, {
      ref: [t, p],
      props: [{
        id: s,
        [xSl]: ""
      }, r]
    }),
    v = c && f ? TSl.createPortal(f, c) : null;
  return {
    node: u,
    nodeId: nX.isValidElement(f) ? f.props.id : void 0,
    subtree: v
  };
}
var VAi,
  jys,
  xSl,
  M_t,
  D_t = W({
    "FloatingPortal.js"() {
      I(), Uw(), ede(), n4t(), b_t(), of(), ay(), e0(), FAi(), Eys(), Zy(), BAi(), mp(), Lse(), i_(), VAi = nX.createContext(null), process.env.NODE_ENV !== "production" && (VAi.displayName = "PortalContext"), jys = () => nX.useContext(VAi), xSl = x0n("portal"), M_t = nX.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            container: a,
            portalOwnerRole: c,
            ...l
          } = t,
          {
            node: u,
            nodeId: h,
            subtree: p
          } = ISl({
            container: a,
            ref: n,
            componentProps: t,
            elementProps: l
          }),
          g = nX.useRef(null),
          f = nX.useRef(null),
          v = nX.useRef(null),
          b = nX.useRef(null),
          [y, w] = nX.useState(null),
          E = nX.useRef(!1),
          x = y?.modal,
          A = y?.open,
          M = !!y && !y.modal && y.open && !!u;
        nX.useEffect(() => {
          if (!u || x) return;
          function L(O) {
            u && O.relatedTarget && J6t(O) && (O.type === "focusin" ? E.current && ($yl(u), E.current = !1) : (maf(u), E.current = !0));
          }
          return wDe(VS(u, "focusin", L, !0), VS(u, "focusout", L, !0));
        }, [u, x]), Bl(() => {
          !u || A !== !0 || !E.current || ($yl(u), E.current = !1);
        }, [A, u]);
        const D = nX.useMemo(() => ({
          beforeOutsideRef: g,
          afterOutsideRef: f,
          beforeInsideRef: v,
          afterInsideRef: b,
          portalNode: u,
          setFocusManagerState: w
        }), [u]);
        return ESl(nX.Fragment, {
          children: [p, ESl(VAi.Provider, {
            value: D,
            children: [M && u && Gys(xDe, {
              "data-type": "outside",
              ref: g,
              onFocus: L => {
                if (J6t(L, u)) v.current?.focus();else {
                  const O = y ? y.domReference : null;
                  Byl(O)?.focus();
                }
              }
            }), M && u && Gys("span", {
              role: c,
              "aria-owns": h,
              style: CSl
            }), u && TSl.createPortal(o, u), M && u && Gys(xDe, {
              "data-type": "outside",
              ref: f,
              onFocus: L => {
                if (J6t(L, u)) b.current?.focus();else {
                  const O = y ? y.domReference : null;
                  Tys(O)?.focus(), y?.closeOnFocusOut && y?.onOpenChange(!1, ih(EDe, L.nativeEvent));
                }
              }
            })]
          })]
        });
      }), process.env.NODE_ENV !== "production" && (M_t.displayName = "FloatingPortal");
    }
  });
function ASl() {
  const e = new Map();
  return {
    emit(t, n) {
      e.get(t)?.forEach(i => i(n));
    },
    on(t, n) {
      e.has(t) || e.set(t, new Set()), e.get(t).add(n);
    },
    off(t, n) {
      e.get(t)?.delete(n);
    }
  };
}
var RSl = W({
    "createEventEmitter.js"() {
      I();
    }
  }),
  MSl,
  DSl,
  Vys,
  qAi,
  qys = W({
    "FloatingTreeStore.js"() {
      I(), RSl(), MSl = Object.defineProperty, DSl = (e, t, n) => t in e ? MSl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, Vys = (e, t, n) => DSl(e, typeof t != "symbol" ? t + "" : t, n), qAi = class {
        constructor() {
          Vys(this, "nodesRef", {
            current: []
          }), Vys(this, "events", ASl());
        }
        addNode(e) {
          this.nodesRef.current.push(e);
        }
        removeNode(e) {
          const t = this.nodesRef.current.findIndex(n => n === e);
          t !== -1 && this.nodesRef.current.splice(t, 1);
        }
      };
    }
  });
import * as M0n from "./react-runtime/react/esm-index-production.js";
import { jsx as PSl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zAi(e) {
  const t = vZe(),
    n = n4e(e),
    i = t4e();
  return Bl(() => {
    if (!t) return;
    const r = {
      id: t,
      parentId: i
    };
    return n?.addNode(r), () => {
      n?.removeNode(r);
    };
  }, [n, t, i]), t;
}
function zys(e) {
  const {
      children: t,
      id: n
    } = e,
    i = t4e();
  return PSl(KAi.Provider, {
    value: M0n.useMemo(() => ({
      id: n,
      parentId: i
    }), [n, i]),
    children: t
  });
}
function Kys(e) {
  const {
      children: t,
      externalTree: n
    } = e,
    i = oF(() => n ?? new qAi()).current;
  return PSl(YAi.Provider, {
    value: i,
    children: t
  });
}
var KAi,
  YAi,
  t4e,
  n4e,
  Oee = W({
    "FloatingTree.js"() {
      I(), b_t(), of(), R$(), qys(), KAi = M0n.createContext(null), process.env.NODE_ENV !== "production" && (KAi.displayName = "FloatingNodeContext"), YAi = M0n.createContext(null), process.env.NODE_ENV !== "production" && (YAi.displayName = "FloatingTreeContext"), t4e = () => M0n.useContext(KAi)?.id || null, n4e = e => {
        const t = M0n.useContext(YAi);
        return e ?? t;
      };
    }
  });
function i4e(e) {
  return e == null ? e : "current" in e ? e.current : e;
}
var LSl = W({
  "resolveRef.js"() {
    I();
  }
});
import * as tde from "./react-runtime/react/esm-index-production.js";
import { jsxs as Vaf, jsx as NSl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qaf(e, t) {
  const n = kA(cF(e));
  return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
function Yys() {
  r4e = r4e.filter(e => e.deref()?.isConnected);
}
function OSl(e) {
  Yys(), e && M$(e) !== "body" && (r4e.push(new WeakRef(e)), r4e.length > Xys && (r4e = r4e.slice(-Xys)));
}
function FSl() {
  return Yys(), r4e[r4e.length - 1]?.deref();
}
function zaf(e) {
  return e ? Cys(e) ? e : k0n(e)[0] || e : null;
}
function BSl(e) {
  if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
  const n = Oyl(e).filter(r => {
      const s = r.getAttribute("data-tabindex") || "";
      return Cys(r) || r.hasAttribute("data-tabindex") && !s.startsWith("-");
    }),
    i = e.getAttribute("tabindex");
  n.length === 0 ? i !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (i !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function D0n(e) {
  const {
      context: t,
      children: n,
      disabled: i = !1,
      initialFocus: r = !0,
      returnFocus: s = !0,
      restoreFocus: o = !1,
      modal: a = !0,
      closeOnFocusOut: c = !0,
      openInteractionType: l = "",
      nextFocusableElement: u,
      previousFocusableElement: h,
      beforeContentFocusGuardRef: p,
      externalTree: g,
      getInsideElements: f
    } = e,
    v = "rootStore" in t ? t.rootStore : t,
    b = v.useState("open"),
    y = v.useState("domReferenceElement"),
    w = v.useState("floatingElement"),
    {
      events: E,
      dataRef: x
    } = v.context,
    A = Dl(() => x.current.floatingContext?.nodeId),
    M = r === !1,
    D = hys(y) && M,
    L = vN(r),
    O = vN(s),
    F = vN(l),
    H = vN(b),
    B = n4e(g),
    G = jys(),
    j = tde.useRef(!1),
    q = tde.useRef(!1),
    z = tde.useRef(!1),
    Y = tde.useRef(null),
    Z = tde.useRef(""),
    X = tde.useRef(""),
    K = tde.useRef(null),
    Q = tde.useRef(null),
    te = xse(K, p, G?.beforeInsideRef),
    ee = xse(Q, G?.afterInsideRef),
    ne = tL(),
    oe = tL(),
    ce = i4t(),
    le = G != null,
    ue = bAi(w),
    de = Dl((me = ue) => me ? k0n(me) : []),
    pe = Dl(() => f?.().filter(me => me != null) ?? []);
  tde.useEffect(() => {
    if (i || !a) return;
    function me(ye) {
      ye.key === "Tab" && Gm(ue, eq($k(ue))) && de().length === 0 && !D && t8(ye);
    }
    const Ce = $k(ue);
    return VS(Ce, "keydown", me);
  }, [i, ue, a, D, de]), tde.useEffect(() => {
    if (i || !b) return;
    const me = $k(ue);
    function Ce() {
      z.current = !1;
    }
    function ye(Re) {
      const Ne = cF(Re),
        Ke = pe(),
        qe = Gm(w, Ne) || Gm(y, Ne) || Gm(G?.portalNode, Ne) || Ke.some(je => je === Ne || Gm(je, Ne));
      z.current = !qe, X.current = Re.pointerType || "keyboard", Ne?.closest(`[${GAi}]`) && (q.current = !0, oe.start(0, () => {
        q.current = !1;
      }));
    }
    function ke() {
      X.current = "keyboard";
    }
    return wDe(VS(me, "pointerdown", ye, !0), VS(me, "pointerup", Ce, !0), VS(me, "pointercancel", Ce, !0), VS(me, "keydown", ke, !0), Ce);
  }, [i, w, y, ue, b, G, oe, pe]), tde.useEffect(() => {
    if (i || !c) return;
    const me = $k(ue);
    function Ce() {
      q.current = !0, oe.start(0, () => {
        q.current = !1;
      });
    }
    function ye(Ke) {
      const qe = cF(Ke);
      Cys(qe) && (Y.current = qe);
    }
    function ke(Ke) {
      const qe = Ke.relatedTarget,
        je = Ke.currentTarget,
        it = cF(Ke);
      a && qe == null && it != null && Gm(w, it) && OSl(it), queueMicrotask(() => {
        const Ge = A(),
          Xe = v.context.triggerElements,
          Be = pe(),
          dt = qe?.hasAttribute(x0n("focus-guard")) && [K.current, Q.current, G?.beforeInsideRef.current, G?.afterInsideRef.current, G?.beforeOutsideRef.current, G?.afterOutsideRef.current, i4e(h), i4e(u)].includes(qe),
          et = !(Gm(y, qe) || Gm(w, qe) || Gm(qe, w) || Gm(G?.portalNode, qe) || Be.some(Qe => Qe === qe || Gm(Qe, qe)) || Xe.hasMatchingElement(Qe => Gm(Qe, qe)) || dt || B && (wZe(B.nodesRef.current, Ge).find(Qe => Gm(Qe.context?.elements.floating, qe) || Gm(Qe.context?.elements.domReference, qe)) || Tyl(B.nodesRef.current, Ge).find(Qe => [Qe.context?.elements.floating, bAi(Qe.context?.elements.floating)].includes(qe) || Qe.context?.elements.domReference === qe)));
        if (je === y && ue && BSl(ue), o && je !== y && !AAi(it) && eq(me) === me.body) {
          if (Uk(ue) && (ue.focus(), o === "popup")) {
            ce.request(() => {
              ue.focus();
            });
            return;
          }
          const Qe = de(),
            lt = Y.current,
            xe = (lt && Qe.includes(lt) ? lt : null) || Qe[Qe.length - 1] || ue;
          Uk(xe) && xe.focus();
        }
        if (x.current.insideReactTree) {
          x.current.insideReactTree = !1;
          return;
        }
        (D || !a) && qe && et && !q.current && (D || qe !== FSl()) && (j.current = !0, v.setOpen(!1, ih(EDe, Ke)));
      });
    }
    function Re() {
      z.current || (x.current.insideReactTree = !0, ne.start(0, () => {
        x.current.insideReactTree = !1;
      }));
    }
    const Ne = Uk(y) ? y : null;
    if (!(!w && !Ne)) return wDe(Ne && VS(Ne, "focusout", ke), Ne && VS(Ne, "pointerdown", Ce), w && VS(w, "focusin", ye), w && VS(w, "focusout", ke), w && G && VS(w, "focusout", Re, !0));
  }, [i, y, w, ue, a, B, G, v, c, o, de, D, A, x, ne, oe, ce, u, h, pe]), tde.useEffect(() => {
    if (i || !w || !b) return;
    const me = Array.from(G?.portalNode?.querySelectorAll(`[${x0n("portal")}]`) || []),
      ye = (B ? Tyl(B.nodesRef.current, A()) : []).find(je => hys(je.context?.elements.domReference || null))?.context?.elements.domReference,
      Re = [...[w, ...me, K.current, Q.current, G?.beforeOutsideRef.current, G?.afterOutsideRef.current, ...pe()], ye, i4e(h), i4e(u), D ? y : null].filter(je => je != null),
      Ne = bSl(Re, {
        ariaHidden: a || D,
        mark: !1
      }),
      Ke = [w, ...me].filter(je => je != null),
      qe = bSl(Ke);
    return () => {
      qe(), Ne();
    };
  }, [b, i, y, w, a, G, D, B, A, u, h, pe]), Bl(() => {
    if (!b || i || !Uk(ue)) return;
    Z.current = "", X.current = "";
    const me = $k(ue),
      Ce = eq(me);
    queueMicrotask(() => {
      const ye = L.current,
        ke = typeof ye == "function" ? ye(F.current || "") : ye;
      if (ke === void 0 || ke === !1 || Gm(ue, Ce)) return;
      let Ne = null;
      const Ke = () => (Ne == null && (Ne = de(ue)), Ne[0] || ue);
      let qe;
      ke === !0 || ke === null ? qe = Ke() : qe = i4e(ke), qe = qe || Ke();
      const je = Gm(ue, eq(me));
      UAi(qe, {
        preventScroll: qe === ue,
        shouldFocus() {
          if (!H.current) return !1;
          if (je) return !0;
          const it = eq(me);
          return !(it !== qe && Gm(ue, it));
        }
      });
    });
  }, [i, b, ue, de, L, F, H]), Bl(() => {
    if (i || !ue) return;
    const me = $k(ue),
      Ce = eq(me),
      ye = F.current == null;
    OSl(Ce);
    function ke(Ne) {
      if (Ne.open || (Z.current = qaf(Ne.nativeEvent, X.current)), Ne.reason === w2 && Ne.nativeEvent.type === "mouseleave" && (j.current = !0), Ne.reason === s4t) if (Ne.nested) j.current = !1;else if (SAi(Ne.nativeEvent) || pys(Ne.nativeEvent)) j.current = !1;else {
        let Ke = !1;
        $k(ue).createElement("div").focus({
          get preventScroll() {
            return Ke = !0, !1;
          }
        }), Ke ? j.current = !1 : j.current = !0;
      }
    }
    E.on("openchange", ke);
    function Re(Ne) {
      const Ke = O.current;
      let qe = typeof Ke == "function" ? Ke(Ne) : Ke;
      if (qe === void 0 || qe === !1) return null;
      qe === null && (qe = !0);
      const je = y?.isConnected ? y : null,
        it = Ce?.isConnected && M$(Ce) !== "body" ? Ce : null;
      let Ge = ye ? it || je : je || it;
      return Ge || (Ge = FSl() || null), typeof qe == "boolean" ? Ge : i4e(qe) || Ge || null;
    }
    return () => {
      E.off("openchange", ke);
      const Ne = eq(me),
        Ke = pe(),
        qe = Gm(w, Ne) || Ke.some(Xe => Xe === Ne || Gm(Xe, Ne)) || B && wZe(B.nodesRef.current, A(), !1).some(Xe => Gm(Xe.context?.elements.floating, Ne)),
        je = O.current,
        it = Z.current,
        Ge = Re(it);
      queueMicrotask(() => {
        const Xe = zaf(Ge),
          Be = typeof je != "boolean";
        if (je && !j.current && Uk(Xe) && (!(!Be && Xe !== Ne && Ne !== me.body) || qe)) {
          const dt = {
            preventScroll: !0
          };
          it === "keyboard" && (dt.focusVisible = !0), Xe.focus(dt);
        }
        j.current = !1;
      });
    };
  }, [i, w, ue, O, F, E, B, y, A, pe]), Bl(() => {
    if (!_De || b || !w) return;
    const me = eq($k(w));
    !Uk(me) || !_Ai(me) || Gm(w, me) && me.blur();
  }, [b, w]), Bl(() => {
    if (!(i || !G)) return G.setFocusManagerState({
      modal: a,
      closeOnFocusOut: c,
      open: b,
      onOpenChange: v.setOpen,
      domReference: y
    }), () => {
      G.setFocusManagerState(null);
    };
  }, [i, G, a, b, v, c, y]), Bl(() => {
    if (!(i || !ue)) return BSl(ue), () => {
      queueMicrotask(Yys);
    };
  }, [i, ue]);
  const fe = !i && (a ? !D : !0) && (le || a);
  return Vaf(tde.Fragment, {
    children: [fe && NSl(xDe, {
      "data-type": "inside",
      ref: te,
      onFocus: me => {
        if (a) {
          const Ce = de();
          UAi(Ce[Ce.length - 1]);
        } else G?.portalNode && (j.current = !1, J6t(me, G.portalNode) ? Tys(y)?.focus() : i4e(h ?? G.beforeOutsideRef)?.focus());
      }
    }), n, fe && NSl(xDe, {
      "data-type": "inside",
      ref: ee,
      onFocus: me => {
        a ? UAi(de()[0]) : G?.portalNode && (c && (j.current = !0), J6t(me, G.portalNode) ? Byl(y)?.focus() : i4e(u ?? G.afterOutsideRef)?.focus());
      }
    })]
  });
}
var Xys,
  r4e,
  P0n = W({
    "FloatingFocusManager.js"() {
      I(), Uw(), ede(), n4t(), Hve(), SDe(), ay(), of(), lF(), J6e(), O6(), FAi(), kZe(), eX(), Eys(), yAi(), Q6t(), Zy(), BAi(), vSl(), Waf(), D_t(), Oee(), Lse(), LSl(), fN(), i_(), _Ze(), Xys = 20, r4e = [];
    }
  });
import * as Zys from "./react-runtime/react/esm-index-production.js";
function P_t(e, t = {}) {
  const {
      enabled: n = !0,
      event: i = "click",
      toggle: r = !0,
      ignoreMouse: s = !1,
      stickIfOpen: o = !0,
      touchOpenDelay: a = 0,
      reason: c = r_e
    } = t,
    l = "rootStore" in e ? e.rootStore : e,
    u = l.context.dataRef,
    h = Zys.useRef(void 0),
    p = i4t(),
    g = tL(),
    f = Zys.useMemo(() => {
      function v(y, w, E, x) {
        const A = ih(c, w, E);
        y && x === "touch" && a > 0 ? g.start(a, () => {
          l.setOpen(!0, A);
        }) : l.setOpen(y, A);
      }
      function b(y, w, E) {
        const x = u.current.openEvent,
          A = l.select("domReferenceElement") !== w;
        return y && A || !y || !r ? !0 : x && o ? !E(x.type) : !1;
      }
      return {
        onPointerDown(y) {
          h.current = CZe(y.pointerType, !0) && pys(y.nativeEvent) ? "virtual" : y.pointerType;
        },
        onMouseDown(y) {
          const w = h.current,
            E = y.nativeEvent,
            x = l.select("open");
          if (y.button !== 0 || i === "click" || CZe(w, !0) && s) return;
          const A = b(x, y.currentTarget, L => L === "click" || L === "mousedown"),
            M = cF(E);
          if (_Ai(M)) {
            v(A, E, M, w);
            return;
          }
          const D = y.currentTarget;
          p.request(() => {
            v(A, E, D, w);
          });
        },
        onClick(y) {
          if (i === "mousedown-only") return;
          const w = h.current;
          if (i === "mousedown" && w) {
            h.current = void 0;
            return;
          }
          if (CZe(w, !0) && s) return;
          const E = l.select("open"),
            x = b(E, y.currentTarget, A => A === "click" || A === "mousedown" || A === "keydown" || A === "keyup");
          v(x, y.nativeEvent, y.currentTarget, w);
        },
        onKeyDown() {
          h.current = void 0;
        }
      };
    }, [u, i, s, c, l, o, r, p, g, a]);
  return Zys.useMemo(() => n ? {
    reference: f
  } : BE, [n, f]);
}
var L_t = W({
  "useClick.js"() {
    I(), J6e(), lF(), e0(), kZe(), eX(), Zy(), i_(), fN();
  }
});
import * as ADe from "./react-runtime/react/esm-index-production.js";
function Kaf(e, t) {
  let n = null,
    i = null,
    r = !1;
  return {
    contextElement: e || void 0,
    getBoundingClientRect() {
      const s = e?.getBoundingClientRect() || {
          width: 0,
          height: 0,
          x: 0,
          y: 0
        },
        o = t.axis === "x" || t.axis === "both",
        a = t.axis === "y" || t.axis === "both",
        c = ["mouseenter", "mousemove"].includes(t.dataRef.current.openEvent?.type || "") && t.pointerType !== "touch";
      let l = s.width,
        u = s.height,
        h = s.x,
        p = s.y;
      return n == null && t.x && o && (n = s.x - t.x), i == null && t.y && a && (i = s.y - t.y), h -= n || 0, p -= i || 0, l = 0, u = 0, !r || c ? (l = t.axis === "y" ? s.width : 0, u = t.axis === "x" ? s.height : 0, h = o && t.x != null ? t.x : h, p = a && t.y != null ? t.y : p) : r && !c && (u = t.axis === "x" ? s.height : u, l = t.axis === "y" ? s.width : l), r = !0, {
        width: l,
        height: u,
        x: h,
        y: p,
        top: p,
        right: h + l,
        bottom: p + u,
        left: h
      };
    }
  };
}
function USl(e) {
  return e != null && e.clientX != null;
}
function Yaf(e, t = {}) {
  const {
      enabled: n = !0,
      axis: i = "both"
    } = t,
    r = "rootStore" in e ? e.rootStore : e,
    s = r.useState("open"),
    o = r.useState("floatingElement"),
    a = r.useState("domReferenceElement"),
    c = r.context.dataRef,
    l = ADe.useRef(!1),
    u = ADe.useRef(null),
    [h, p] = ADe.useState(),
    [g, f] = ADe.useState([]),
    v = Dl(x => {
      r.set("positionReference", x);
    }),
    b = Dl((x, A, M) => {
      l.current || c.current.openEvent && !USl(c.current.openEvent) || r.set("positionReference", Kaf(M ?? a, {
        x,
        y: A,
        axis: i,
        dataRef: c,
        pointerType: h
      }));
    }),
    y = Dl(x => {
      s ? u.current || (b(x.clientX, x.clientY, x.currentTarget), f([])) : b(x.clientX, x.clientY, x.currentTarget);
    }),
    w = CZe(h) ? o : s;
  ADe.useEffect(() => {
    if (!n) {
      v(a);
      return;
    }
    if (!w) return;
    function x() {
      u.current?.(), u.current = null;
    }
    const A = kA(o);
    function M(D) {
      const L = cF(D);
      Gm(o, L) ? x() : b(D.clientX, D.clientY);
    }
    return !c.current.openEvent || USl(c.current.openEvent) ? u.current = VS(A, "mousemove", M) : v(a), x;
  }, [w, n, o, c, a, r, b, v, g]), ADe.useEffect(() => () => {
    r.set("positionReference", null);
  }, [r]), ADe.useEffect(() => {
    n && !o && (l.current = !1);
  }, [n, o]), ADe.useEffect(() => {
    !n && s && (l.current = !0);
  }, [n, s]);
  const E = ADe.useMemo(() => {
    function x(A) {
      p(A.pointerType);
    }
    return {
      onPointerDown: x,
      onPointerEnter: x,
      onMouseMove: y,
      onMouseEnter: y
    };
  }, [y]);
  return ADe.useMemo(() => n ? {
    reference: E,
    trigger: E
  } : {}, [n, E]);
}
var Xaf = W({
  "useClientPoint.js"() {
    I(), ede(), ay(), Uw(), eX(), fN();
  }
});
import * as s_e from "./react-runtime/react/esm-index-production.js";
function Zaf() {
  return !1;
}
function Qaf(e) {
  return {
    escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
    outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
  };
}
function N_t(e, t = {}) {
  const {
      enabled: n = !0,
      escapeKey: i = !0,
      outsidePress: r = !0,
      outsidePressEvent: s = "sloppy",
      referencePress: o = Zaf,
      bubbles: a,
      externalTree: c
    } = t,
    l = "rootStore" in e ? e.rootStore : e,
    u = l.useState("open"),
    h = l.useState("floatingElement"),
    {
      dataRef: p,
      events: g
    } = l.context,
    f = n4e(c),
    v = Dl(typeof r == "function" ? r : () => !1),
    b = typeof r == "function" ? v : r,
    y = b !== !1,
    w = Dl(() => s),
    {
      escapeKey: E,
      outsidePress: x
    } = Qaf(a),
    A = s_e.useRef(!1),
    M = s_e.useRef(!1),
    D = s_e.useRef(!1),
    L = s_e.useRef(!1),
    O = s_e.useRef(!1),
    F = s_e.useRef(""),
    H = s_e.useRef(null),
    B = tL(),
    G = tL(),
    j = Dl(() => {
      G.clear(), p.current.insideReactTree = !1;
    }),
    q = Dl(ne => {
      const oe = p.current.floatingContext?.nodeId;
      return (f ? wZe(f.nodesRef.current, oe) : []).some(le => le.context?.open && !le.context.dataRef.current[ne]);
    }),
    z = Dl(ne => dys(ne, l.select("floatingElement")) || dys(ne, l.select("domReferenceElement"))),
    Y = Dl(ne => {
      o() && l.setOpen(!1, ih(r_e, ne.nativeEvent));
    }),
    Z = Dl(ne => {
      if (!u || !n || !i || ne.key !== "Escape" || O.current || !E && q("__escapeKeyBubbles")) return;
      const oe = eaf(ne) ? ne.nativeEvent : ne,
        ce = ih(RZe, oe);
      l.setOpen(!1, ce), ce.isCanceled || ne.preventDefault(), !E && !ce.isPropagationAllowed && ne.stopPropagation();
    }),
    X = Dl(() => {
      p.current.insideReactTree = !0, G.start(0, j);
    }),
    K = Dl(ne => {
      if (!u || !n || ne.button !== 0) return;
      const oe = cF(ne.nativeEvent);
      Gm(l.select("floatingElement"), oe) && (A.current || (A.current = !0, M.current = !1));
    }),
    Q = Dl(ne => {
      !u || !n || (ne.defaultPrevented || ne.nativeEvent.defaultPrevented) && A.current && (M.current = !0);
    });
  s_e.useEffect(() => {
    function ne(oe) {
      oe.open || (L.current = !1);
    }
    return g.on("openchange", ne), () => {
      g.off("openchange", ne);
    };
  }, [g]), s_e.useEffect(() => {
    if (!u || !n) return u || (L.current = !1), j;
    p.current.__escapeKeyBubbles = E, p.current.__outsidePressBubbles = x;
    const ne = new i_e(),
      oe = new i_e(),
      ce = $k(h);
    function le() {
      ne.clear(), O.current = !0;
    }
    function ue() {
      ne.start(_De ? 5 : 0, () => {
        O.current = !1;
      });
    }
    function de() {
      D.current = !0, oe.start(0, () => {
        D.current = !1;
      });
    }
    function pe() {
      A.current = !1, M.current = !1;
    }
    function fe() {
      const et = F.current,
        Qe = et === "pen" || !et ? "mouse" : et,
        lt = w(),
        xe = typeof lt == "function" ? lt() : lt;
      return typeof xe == "string" ? xe : xe[Qe];
    }
    function me(et) {
      const Qe = fe();
      return Qe === "intentional" && et.type !== "click" || Qe === "sloppy" && et.type === "click";
    }
    function Ce(et) {
      const Qe = p.current.floatingContext?.nodeId,
        lt = f && wZe(f.nodesRef.current, Qe).some(xe => dys(et, xe.context?.elements.floating));
      return z(et) || lt;
    }
    function ye(et) {
      if (me(et)) {
        et.type !== "click" && !z(et) && (oe.clear(), D.current = !1), j();
        return;
      }
      if (p.current.insideReactTree) {
        j();
        return;
      }
      const Qe = cF(et),
        lt = `[${x0n("inert")}]`,
        xe = R_(Qe) ? Qe.getRootNode() : null,
        rt = Array.from((JXe(xe) ? xe : $k(l.select("floatingElement"))).querySelectorAll(lt)),
        Ue = l.context.triggerElements;
      if (Qe && (Ue.hasElement(Qe) || Ue.hasMatchingElement(at => Gm(at, Qe)))) return;
      let mt = R_(Qe) ? Qe : null;
      for (; mt && !que(mt);) {
        const at = Gve(mt);
        if (que(at) || !R_(at)) break;
        mt = at;
      }
      if (!(rt.length && R_(Qe) && !Zof(Qe) && !Gm(Qe, l.select("floatingElement")) && rt.every(at => !Gm(mt, at)))) {
        if (Uk(Qe) && !("touches" in et)) {
          const at = que(Qe),
            Je = zY(Qe),
            ht = /auto|scroll/,
            Ot = at || ht.test(Je.overflowX),
            Tt = at || ht.test(Je.overflowY),
            Wt = Ot && Qe.clientWidth > 0 && Qe.scrollWidth > Qe.clientWidth,
            Ht = Tt && Qe.clientHeight > 0 && Qe.scrollHeight > Qe.clientHeight,
            Pt = Je.direction === "rtl",
            Kt = Ht && (Pt ? et.offsetX <= Qe.offsetWidth - Qe.clientWidth : et.offsetX > Qe.clientWidth),
            gt = Wt && et.offsetY > Qe.clientHeight;
          if (Kt || gt) return;
        }
        if (!Ce(et)) {
          if (fe() === "intentional") {
            if (et.detail !== 0 && !SAi(et) && !L.current) return;
            if (D.current) {
              oe.clear(), D.current = !1;
              return;
            }
          }
          typeof b == "function" && !b(et) || q("__outsidePressBubbles") || (l.setOpen(!1, ih(s4t, et)), j());
        }
      }
    }
    function ke(et) {
      fe() !== "sloppy" || et.pointerType === "touch" || !l.select("open") || !n || z(et) || ye(et);
    }
    function Re(et) {
      if (fe() !== "sloppy" || !l.select("open") || !n || z(et)) return;
      const Qe = et.touches[0];
      Qe && (H.current = {
        startTime: Date.now(),
        startX: Qe.clientX,
        startY: Qe.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, B.start(1e3, () => {
        H.current && (H.current.dismissOnTouchEnd = !1, H.current.dismissOnMouseDown = !1);
      }));
    }
    function Ne(et, Qe) {
      const lt = cF(et);
      if (!lt) return;
      const xe = VS(lt, et.type, () => {
        Qe(et), xe();
      });
    }
    function Ke(et) {
      F.current = "touch", Ne(et, Re);
    }
    function qe(et) {
      B.clear(), et.type === "pointerdown" && (et.button === 0 && (L.current = !0), F.current = et.pointerType), !(et.type === "mousedown" && H.current && !H.current.dismissOnMouseDown) && Ne(et, Qe => {
        Qe.type === "pointerdown" ? ke(Qe) : ye(Qe);
      });
    }
    function je(et) {
      if (et.type === "pointercancel" && (L.current = !1), !A.current) return;
      const Qe = M.current;
      if (pe(), fe() === "intentional") {
        if (et.type === "pointercancel") {
          Qe && de();
          return;
        }
        if (!Ce(et)) {
          if (Qe) {
            de();
            return;
          }
          typeof b == "function" && !b(et) || (oe.clear(), D.current = !0, j());
        }
      }
    }
    function it(et) {
      if (fe() !== "sloppy" || !H.current || z(et)) return;
      const Qe = et.touches[0];
      if (!Qe) return;
      const lt = Math.abs(Qe.clientX - H.current.startX),
        xe = Math.abs(Qe.clientY - H.current.startY),
        rt = Math.sqrt(lt * lt + xe * xe);
      rt > 5 && (H.current.dismissOnTouchEnd = !0), rt > 10 && (ye(et), B.clear(), H.current = null);
    }
    function Ge(et) {
      Ne(et, it);
    }
    function Xe(et) {
      fe() !== "sloppy" || !H.current || z(et) || (H.current.dismissOnTouchEnd && ye(et), B.clear(), H.current = null);
    }
    function Be(et) {
      Ne(et, Xe);
    }
    const dt = wDe(i && wDe(VS(ce, "keydown", Z), VS(ce, "compositionstart", le), VS(ce, "compositionend", ue)), y && wDe(VS(ce, "click", qe, !0), VS(ce, "pointerdown", qe, !0), VS(ce, "pointerup", je, !0), VS(ce, "pointercancel", je, !0), VS(ce, "mousedown", qe, !0), VS(ce, "mouseup", je, !0), VS(ce, "touchstart", Ke, {
      capture: !0,
      passive: !0
    }), VS(ce, "touchmove", Ge, {
      capture: !0,
      passive: !0
    }), VS(ce, "touchend", Be, {
      capture: !0,
      passive: !0
    })));
    return () => {
      dt(), ne.clear(), oe.clear(), pe(), D.current = !1, j();
    };
  }, [p, h, i, y, b, u, n, E, x, Z, j, w, q, z, f, l, B]);
  const te = s_e.useMemo(() => ({
      onKeyDown: Z,
      onPointerDown: Y,
      onClick: Y
    }), [Z, Y]),
    ee = s_e.useMemo(() => ({
      onKeyDown: Z,
      onPointerDown: Q,
      onMouseDown: Q,
      onClickCapture: X,
      onMouseDownCapture(ne) {
        X(), K(ne);
      },
      onPointerDownCapture(ne) {
        X(), K(ne);
      },
      onMouseUpCapture: X,
      onTouchEndCapture: X,
      onTouchMoveCapture: X
    }), [Z, X, K, Q]);
  return s_e.useMemo(() => n ? {
    reference: te,
    floating: ee,
    trigger: te
  } : {}, [n, te, ee]);
}
var O_t = W({
  "useDismiss.js"() {
    I(), ede(), n4t(), O6(), ay(), lF(), Uw(), Oee(), Zy(), BAi(), kZe(), eX(), yAi(), i_(), fN(), _Ze();
  }
});
function $Sl(e, t, n) {
  let {
    reference: i,
    floating: r
  } = e;
  const s = Que(t),
    o = wAi(t),
    a = kAi(o),
    c = tX(t),
    l = s === "y",
    u = i.x + i.width / 2 - r.width / 2,
    h = i.y + i.height / 2 - r.height / 2,
    p = i[a] / 2 - r[a] / 2;
  let g;
  switch (c) {
    case "top":
      g = {
        x: u,
        y: i.y - r.height
      };
      break;
    case "bottom":
      g = {
        x: u,
        y: i.y + i.height
      };
      break;
    case "right":
      g = {
        x: i.x + i.width,
        y: h
      };
      break;
    case "left":
      g = {
        x: i.x - r.width,
        y: h
      };
      break;
    default:
      g = {
        x: i.x,
        y: i.y
      };
  }
  const f = Lee(t);
  return f && (g[o] += p * (f === "end" ? 1 : -1) * (n && l ? -1 : 1)), g;
}
async function Jaf(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
      x: i,
      y: r,
      platform: s,
      rects: o,
      elements: a,
      strategy: c
    } = e,
    {
      boundary: l = "clippingAncestors",
      rootBoundary: u = "viewport",
      elementContext: h = "floating",
      altBoundary: p = !1,
      padding: g = 0
    } = e_e(t, e),
    f = EAi(g),
    b = a[p ? h === "floating" ? "reference" : "floating" : h],
    y = Z6e(await s.getClippingRect({
      element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || (await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating))),
      boundary: l,
      rootBoundary: u,
      strategy: c
    })),
    w = h === "floating" ? {
      x: i,
      y: r,
      width: o.floating.width,
      height: o.floating.height
    } : o.reference,
    E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)),
    x = (await (s.isElement == null ? void 0 : s.isElement(E))) && (await (s.getScale == null ? void 0 : s.getScale(E))) || {
      x: 1,
      y: 1
    },
    A = Z6e(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: a,
      rect: w,
      offsetParent: E,
      strategy: c
    }) : w);
  return {
    top: (y.top - A.top + f.top) / x.y,
    bottom: (A.bottom - y.bottom + f.bottom) / x.y,
    left: (y.left - A.left + f.left) / x.x,
    right: (A.right - y.right + f.right) / x.x
  };
}
function ecf(e, t, n) {
  return (e ? [...n.filter(r => Lee(r) === e), ...n.filter(r => Lee(r) !== e)] : n.filter(r => tX(r) === r)).filter(r => e ? Lee(r) === e || (t ? CAi(r) !== r : !1) : !0);
}
function HSl(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function WSl(e) {
  return fys.some(t => e[t] >= 0);
}
function GSl(e) {
  const t = t_e(...e.map(s => s.left)),
    n = t_e(...e.map(s => s.top)),
    i = Jue(...e.map(s => s.right)),
    r = Jue(...e.map(s => s.bottom));
  return {
    x: t,
    y: n,
    width: i - t,
    height: r - n
  };
}
function tcf(e) {
  const t = e.slice().sort((r, s) => r.y - s.y),
    n = [];
  let i = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !i || s.y - i.y > i.height / 2 ? n.push([s]) : n[n.length - 1].push(s), i = s;
  }
  return n.map(r => Z6e(GSl(r)));
}