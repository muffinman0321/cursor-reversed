var CNr,
  Xaa,
  TNr,
  b1n,
  ENr,
  Qaa,
  Zaa,
  Jaa,
  mT1 = L({
    "markOthers.js"() {
      E(), tC(), H8(), CNr = {
        inert: new WeakMap(),
        "aria-hidden": new WeakMap()
      }, Xaa = "data-base-ui-inert", TNr = {
        inert: new WeakSet(),
        "aria-hidden": new WeakSet()
      }, b1n = new WeakMap(), ENr = 0, Qaa = (t, e) => e.map(n => {
        if (t.contains(n)) return n;
        const i = sCh(n);
        return t.contains(i) ? i : null;
      }).filter(n => n != null), Zaa = t => {
        const e = new Set();
        return t.forEach(n => {
          let i = n;
          for (; i && !e.has(i);) e.add(i), i = i.parentNode;
        }), e;
      }, Jaa = (t, e, n) => {
        const i = [],
          r = s => {
            !s || n.has(s) || Array.from(s.children).forEach(o => {
              HY(o) !== "script" && (e.has(o) ? r(o) : i.push(o));
            });
          };
        return r(t), i;
      };
    }
  }),
  aCh,
  ela,
  lCh,
  INr,
  cCh,
  uCh,
  fT1,
  gT1,
  xNr,
  shi,
  dCh,
  l_e = L({
    "constants.js"() {
      E(), aCh = 500, ela = 500, lCh = {
        style: {
          transition: "none"
        }
      }, INr = "data-base-ui-click-trigger", cCh = "data-base-ui-swipe-ignore", uCh = "data-swipe-ignore", fT1 = `[${cCh}]`, gT1 = `[${uCh}]`, xNr = {
        fallbackAxisSide: "none"
      }, shi = {
        fallbackAxisSide: "end"
      }, dCh = {
        clipPath: "inset(50%)",
        position: "fixed",
        top: 0,
        left: 0
      };
    }
  });
import * as Foe from "./react-runtime/react/esm-index-production.js";
import * as hCh from "./react-runtime/react-dom/esm-index-production.js";
import { jsxs as pCh, jsx as tla } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mCh(t = {}) {
  const {
      ref: e,
      container: n,
      componentProps: i = SA,
      elementProps: r
    } = t,
    s = OSt(),
    a = nla()?.portalNode,
    [l, c] = Foe.useState(null),
    [u, d] = Foe.useState(null),
    h = Uc(_ => {
      _ !== null && d(_);
    }),
    p = Foe.useRef(null);
  Ru(() => {
    if (n === null) {
      p.current && (p.current = null, d(null), c(null));
      return;
    }
    const _ = (n && (DMr(n) ? n : n.current)) ?? a ?? document.body;
    if (_ == null) {
      p.current && (p.current = null, d(null), c(null));
      return;
    }
    p.current !== _ && (p.current = _, d(null), c(_));
  }, [n, a]);
  const f = Dm("div", i, {
      ref: [e, h],
      props: [{
        id: s,
        [fCh]: ""
      }, r]
    }),
    g = l && f ? hCh.createPortal(f, l) : null;
  return {
    node: u,
    nodeId: Foe.isValidElement(f) ? f.props.id : void 0,
    subtree: g
  };
}
var ANr,
  nla,
  fCh,
  VUt,
  KUt = L({
    "FloatingPortal.js"() {
      E(), tC(), s_e(), m1n(), OUt(), Kv(), L1(), kE(), SNr(), Oaa(), WS(), kNr(), Nm(), l_e(), Kb(), ANr = Foe.createContext(null), process.env.NODE_ENV !== "production" && (ANr.displayName = "PortalContext"), nla = () => Foe.useContext(ANr), fCh = ihi("portal"), VUt = Foe.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            container: a,
            portalOwnerRole: l,
            ...c
          } = e,
          {
            node: u,
            nodeId: d,
            subtree: h
          } = mCh({
            container: a,
            ref: n,
            componentProps: e,
            elementProps: c
          }),
          p = Foe.useRef(null),
          f = Foe.useRef(null),
          g = Foe.useRef(null),
          _ = Foe.useRef(null),
          [b, y] = Foe.useState(null),
          S = Foe.useRef(!1),
          k = b?.modal,
          w = b?.open,
          T = !!b && !b.modal && b.open && !!u;
        Foe.useEffect(() => {
          if (!u || k) return;
          function A(P) {
            u && P.relatedTarget && d1n(P) && (P.type === "focusin" ? S.current && (Iwh(u), S.current = !1) : (jC1(u), S.current = !0));
          }
          return JHe(Z0(u, "focusin", A, !0), Z0(u, "focusout", A, !0));
        }, [u, k]), Ru(() => {
          !u || w !== !0 || !S.current || (Iwh(u), S.current = !1);
        }, [w, u]);
        const I = Foe.useMemo(() => ({
          beforeOutsideRef: p,
          afterOutsideRef: f,
          beforeInsideRef: g,
          afterInsideRef: _,
          portalNode: u,
          setFocusManagerState: y
        }), [u]);
        return pCh(Foe.Fragment, {
          children: [h, pCh(ANr.Provider, {
            value: I,
            children: [T && u && tla(sWe, {
              "data-type": "outside",
              ref: p,
              onFocus: A => {
                if (d1n(A, u)) g.current?.focus();else {
                  const P = b ? b.domReference : null;
                  Twh(P)?.focus();
                }
              }
            }), T && u && tla("span", {
              role: l,
              "aria-owns": d,
              style: dCh
            }), u && hCh.createPortal(o, u), T && u && tla(sWe, {
              "data-type": "outside",
              ref: f,
              onFocus: A => {
                if (d1n(A, u)) _.current?.focus();else {
                  const P = b ? b.domReference : null;
                  Laa(P)?.focus(), b?.closeOnFocusOut && b?.onOpenChange(!1, fp(iWe, A.nativeEvent));
                }
              }
            })]
          })]
        });
      }), process.env.NODE_ENV !== "production" && (VUt.displayName = "FloatingPortal");
    }
  });
function gCh() {
  const t = new Map();
  return {
    emit(e, n) {
      t.get(e)?.forEach(i => i(n));
    },
    on(e, n) {
      t.has(e) || t.set(e, new Set()), t.get(e).add(n);
    },
    off(e, n) {
      t.get(e)?.delete(n);
    }
  };
}
var vCh = L({
    "createEventEmitter.js"() {
      E();
    }
  }),
  _Ch,
  bCh,
  ila,
  RNr,
  rla = L({
    "FloatingTreeStore.js"() {
      E(), vCh(), _Ch = Object.defineProperty, bCh = (t, e, n) => e in t ? _Ch(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, ila = (t, e, n) => bCh(t, typeof e != "symbol" ? e + "" : e, n), RNr = class {
        constructor() {
          ila(this, "nodesRef", {
            current: []
          }), ila(this, "events", gCh());
        }
        addNode(t) {
          this.nodesRef.current.push(t);
        }
        removeNode(t) {
          const e = this.nodesRef.current.findIndex(n => n === t);
          e !== -1 && this.nodesRef.current.splice(e, 1);
        }
      };
    }
  });
import * as ohi from "./react-runtime/react/esm-index-production.js";
import { jsx as yCh } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PNr(t) {
  const e = OSt(),
    n = Dit(t),
    i = Mit();
  return Ru(() => {
    if (!e) return;
    const r = {
      id: e,
      parentId: i
    };
    return n?.addNode(r), () => {
      n?.removeNode(r);
    };
  }, [n, e, i]), e;
}
function sla(t) {
  const {
      children: e,
      id: n
    } = t,
    i = Mit();
  return yCh(MNr.Provider, {
    value: ohi.useMemo(() => ({
      id: n,
      parentId: i
    }), [n, i]),
    children: e
  });
}
function ola(t) {
  const {
      children: e,
      externalTree: n
    } = t,
    i = pB(() => n ?? new RNr()).current;
  return yCh(DNr.Provider, {
    value: i,
    children: e
  });
}
var MNr,
  DNr,
  Mit,
  Dit,
  whe = L({
    "FloatingTree.js"() {
      E(), OUt(), Kv(), $Y(), rla(), MNr = ohi.createContext(null), process.env.NODE_ENV !== "production" && (MNr.displayName = "FloatingNodeContext"), DNr = ohi.createContext(null), process.env.NODE_ENV !== "production" && (DNr.displayName = "FloatingTreeContext"), Mit = () => ohi.useContext(MNr)?.id || null, Dit = t => {
        const e = ohi.useContext(DNr);
        return t ?? e;
      };
    }
  });
function Nit(t) {
  return t == null ? t : "current" in t ? t.current : t;
}
var SCh = L({
  "resolveRef.js"() {
    E();
  }
});
import * as H0e from "./react-runtime/react/esm-index-production.js";
import { jsxs as vT1, jsx as kCh } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _T1(t, e) {
  const n = _P(U6(t));
  return t instanceof n.KeyboardEvent ? "keyboard" : t instanceof n.FocusEvent ? e || "keyboard" : "pointerType" in t ? t.pointerType || "keyboard" : "touches" in t ? "touch" : t instanceof n.MouseEvent ? e || (t.detail === 0 ? "keyboard" : "mouse") : "";
}
function ala() {
  Lit = Lit.filter(t => t.deref()?.isConnected);
}
function wCh(t) {
  ala(), t && HY(t) !== "body" && (Lit.push(new WeakRef(t)), Lit.length > lla && (Lit = Lit.slice(-lla)));
}
function CCh() {
  return ala(), Lit[Lit.length - 1]?.deref();
}
function bT1(t) {
  return t ? Naa(t) ? t : Qdi(t)[0] || t : null;
}
function TCh(t) {
  if (t.hasAttribute("tabindex") && !t.hasAttribute("data-tabindex") || !t.getAttribute("role")?.includes("dialog")) return;
  const n = wwh(t).filter(r => {
      const s = r.getAttribute("data-tabindex") || "";
      return Naa(r) || r.hasAttribute("data-tabindex") && !s.startsWith("-");
    }),
    i = t.getAttribute("tabindex");
  n.length === 0 ? i !== "0" && (t.setAttribute("tabindex", "0"), t.setAttribute("data-tabindex", "0")) : (i !== "-1" || t.hasAttribute("data-tabindex") && t.getAttribute("data-tabindex") !== "-1") && (t.setAttribute("tabindex", "-1"), t.setAttribute("data-tabindex", "-1"));
}
function ahi(t) {
  const {
      context: e,
      children: n,
      disabled: i = !1,
      initialFocus: r = !0,
      returnFocus: s = !0,
      restoreFocus: o = !1,
      modal: a = !0,
      closeOnFocusOut: l = !0,
      openInteractionType: c = "",
      nextFocusableElement: u,
      previousFocusableElement: d,
      beforeContentFocusGuardRef: h,
      externalTree: p,
      getInsideElements: f
    } = t,
    g = "rootStore" in e ? e.rootStore : e,
    _ = g.useState("open"),
    b = g.useState("domReferenceElement"),
    y = g.useState("floatingElement"),
    {
      events: S,
      dataRef: k
    } = g.context,
    w = Uc(() => k.current.floatingContext?.nodeId),
    T = r === !1,
    I = kaa(b) && T,
    A = j6(r),
    P = j6(s),
    M = j6(c),
    N = j6(_),
    O = Dit(p),
    U = nla(),
    j = H0e.useRef(!1),
    $ = H0e.useRef(!1),
    H = H0e.useRef(!1),
    W = H0e.useRef(null),
    z = H0e.useRef(""),
    K = H0e.useRef(""),
    G = H0e.useRef(null),
    Y = H0e.useRef(null),
    Q = Ioe(G, h, U?.beforeInsideRef),
    X = Ioe(Y, U?.afterInsideRef),
    ee = $6(),
    te = $6(),
    ie = WUt(),
    re = U != null,
    se = iNr(y),
    oe = Uc((ae = se) => ae ? Qdi(ae) : []),
    le = Uc(() => f?.().filter(ae => ae != null) ?? []);
  H0e.useEffect(() => {
    if (i || !a) return;
    function ae(ue) {
      ue.key === "Tab" && lg(se, qY(e0(se))) && oe().length === 0 && !I && Uz(ue);
    }
    const de = e0(se);
    return Z0(de, "keydown", ae);
  }, [i, se, a, I, oe]), H0e.useEffect(() => {
    if (i || !_) return;
    const ae = e0(se);
    function de() {
      H.current = !1;
    }
    function ue(me) {
      const fe = U6(me),
        be = le(),
        ge = lg(y, fe) || lg(b, fe) || lg(U?.portalNode, fe) || be.some(_e => _e === fe || lg(_e, fe));
      H.current = !ge, K.current = me.pointerType || "keyboard", fe?.closest(`[${INr}]`) && ($.current = !0, te.start(0, () => {
        $.current = !1;
      }));
    }
    function pe() {
      K.current = "keyboard";
    }
    return JHe(Z0(ae, "pointerdown", ue, !0), Z0(ae, "pointerup", de, !0), Z0(ae, "pointercancel", de, !0), Z0(ae, "keydown", pe, !0), de);
  }, [i, y, b, se, _, U, te, le]), H0e.useEffect(() => {
    if (i || !l) return;
    const ae = e0(se);
    function de() {
      $.current = !0, te.start(0, () => {
        $.current = !1;
      });
    }
    function ue(be) {
      const ge = U6(be);
      Naa(ge) && (W.current = ge);
    }
    function pe(be) {
      const ge = be.relatedTarget,
        _e = be.currentTarget,
        Ee = U6(be);
      a && ge == null && Ee != null && lg(y, Ee) && wCh(Ee), queueMicrotask(() => {
        const ye = w(),
          Te = g.context.triggerElements,
          Ce = le(),
          De = ge?.hasAttribute(ihi("focus-guard")) && [G.current, Y.current, U?.beforeInsideRef.current, U?.afterInsideRef.current, U?.beforeOutsideRef.current, U?.afterOutsideRef.current, Nit(d), Nit(u)].includes(ge),
          Re = !(lg(b, ge) || lg(y, ge) || lg(ge, y) || lg(U?.portalNode, ge) || Ce.some(Me => Me === ge || lg(Me, ge)) || Te.hasMatchingElement(Me => lg(Me, ge)) || De || O && ($St(O.nodesRef.current, ye).find(Me => lg(Me.context?.elements.floating, ge) || lg(Me.context?.elements.domReference, ge)) || hwh(O.nodesRef.current, ye).find(Me => [Me.context?.elements.floating, iNr(Me.context?.elements.floating)].includes(ge) || Me.context?.elements.domReference === ge)));
        if (_e === b && se && TCh(se), o && _e !== b && !pNr(Ee) && qY(ae) === ae.body) {
          if (MC(se) && (se.focus(), o === "popup")) {
            ie.request(() => {
              se.focus();
            });
            return;
          }
          const Me = oe(),
            Fe = W.current,
            we = (Fe && Me.includes(Fe) ? Fe : null) || Me[Me.length - 1] || se;
          MC(we) && we.focus();
        }
        if (k.current.insideReactTree) {
          k.current.insideReactTree = !1;
          return;
        }
        (I || !a) && ge && Re && !$.current && (I || ge !== CCh()) && (j.current = !0, g.setOpen(!1, fp(iWe, be)));
      });
    }
    function me() {
      H.current || (k.current.insideReactTree = !0, ee.start(0, () => {
        k.current.insideReactTree = !1;
      }));
    }
    const fe = MC(b) ? b : null;
    if (!(!y && !fe)) return JHe(fe && Z0(fe, "focusout", pe), fe && Z0(fe, "pointerdown", de), y && Z0(y, "focusin", ue), y && Z0(y, "focusout", pe), y && U && Z0(y, "focusout", me, !0));
  }, [i, b, y, se, a, O, U, g, l, o, oe, I, w, k, ee, te, ie, u, d, le]), H0e.useEffect(() => {
    if (i || !y || !_) return;
    const ae = Array.from(U?.portalNode?.querySelectorAll(`[${ihi("portal")}]`) || []),
      ue = (O ? hwh(O.nodesRef.current, w()) : []).find(_e => kaa(_e.context?.elements.domReference || null))?.context?.elements.domReference,
      me = [...[y, ...ae, G.current, Y.current, U?.beforeOutsideRef.current, U?.afterOutsideRef.current, ...le()], ue, Nit(d), Nit(u), I ? b : null].filter(_e => _e != null),
      fe = oCh(me, {
        ariaHidden: a || I,
        mark: !1
      }),
      be = [y, ...ae].filter(_e => _e != null),
      ge = oCh(be);
    return () => {
      ge(), fe();
    };
  }, [_, i, b, y, a, U, I, O, w, u, d, le]), Ru(() => {
    if (!_ || i || !MC(se)) return;
    z.current = "", K.current = "";
    const ae = e0(se),
      de = qY(ae);
    queueMicrotask(() => {
      const ue = A.current,
        pe = typeof ue == "function" ? ue(M.current || "") : ue;
      if (pe === void 0 || pe === !1 || lg(se, de)) return;
      let fe = null;
      const be = () => (fe == null && (fe = oe(se)), fe[0] || se);
      let ge;
      pe === !0 || pe === null ? ge = be() : ge = Nit(pe), ge = ge || be();
      const _e = lg(se, qY(ae));
      wNr(ge, {
        preventScroll: ge === se,
        shouldFocus() {
          if (!N.current) return !1;
          if (_e) return !0;
          const Ee = qY(ae);
          return !(Ee !== ge && lg(se, Ee));
        }
      });
    });
  }, [i, _, se, oe, A, M, N]), Ru(() => {
    if (i || !se) return;
    const ae = e0(se),
      de = qY(ae),
      ue = M.current == null;
    wCh(de);
    function pe(fe) {
      if (fe.open || (z.current = _T1(fe.nativeEvent, K.current)), fe.reason === C4 && fe.nativeEvent.type === "mouseleave" && (j.current = !0), fe.reason === g1n) if (fe.nested) j.current = !1;else if (sNr(fe.nativeEvent) || waa(fe.nativeEvent)) j.current = !1;else {
        let be = !1;
        e0(se).createElement("div").focus({
          get preventScroll() {
            return be = !0, !1;
          }
        }), be ? j.current = !1 : j.current = !0;
      }
    }
    S.on("openchange", pe);
    function me(fe) {
      const be = P.current;
      let ge = typeof be == "function" ? be(fe) : be;
      if (ge === void 0 || ge === !1) return null;
      ge === null && (ge = !0);
      const _e = b?.isConnected ? b : null,
        Ee = de?.isConnected && HY(de) !== "body" ? de : null;
      let ye = ue ? Ee || _e : _e || Ee;
      return ye || (ye = CCh() || null), typeof ge == "boolean" ? ye : Nit(ge) || ye || null;
    }
    return () => {
      S.off("openchange", pe);
      const fe = qY(ae),
        be = le(),
        ge = lg(y, fe) || be.some(Te => Te === fe || lg(Te, fe)) || O && $St(O.nodesRef.current, w(), !1).some(Te => lg(Te.context?.elements.floating, fe)),
        _e = P.current,
        Ee = z.current,
        ye = me(Ee);
      queueMicrotask(() => {
        const Te = bT1(ye),
          Ce = typeof _e != "boolean";
        if (_e && !j.current && MC(Te) && (!(!Ce && Te !== fe && fe !== ae.body) || ge)) {
          const De = {
            preventScroll: !0
          };
          Ee === "keyboard" && (De.focusVisible = !0), Te.focus(De);
        }
        j.current = !1;
      });
    };
  }, [i, y, se, P, M, S, O, b, w, le]), Ru(() => {
    if (!VHe || _ || !y) return;
    const ae = qY(e0(y));
    !MC(ae) || !nNr(ae) || lg(y, ae) && ae.blur();
  }, [_, y]), Ru(() => {
    if (!(i || !U)) return U.setFocusManagerState({
      modal: a,
      closeOnFocusOut: l,
      open: _,
      onOpenChange: g.setOpen,
      domReference: b
    }), () => {
      U.setFocusManagerState(null);
    };
  }, [i, U, a, _, g, l, b]), Ru(() => {
    if (!(i || !se)) return TCh(se), () => {
      queueMicrotask(ala);
    };
  }, [i, se]);
  const ce = !i && (a ? !I : !0) && (re || a);
  return vT1(H0e.Fragment, {
    children: [ce && kCh(sWe, {
      "data-type": "inside",
      ref: Q,
      onFocus: ae => {
        if (a) {
          const de = oe();
          wNr(de[de.length - 1]);
        } else U?.portalNode && (j.current = !1, d1n(ae, U.portalNode) ? Laa(b)?.focus() : Nit(d ?? U.beforeOutsideRef)?.focus());
      }
    }), n, ce && kCh(sWe, {
      "data-type": "inside",
      ref: X,
      onFocus: ae => {
        a ? wNr(oe()[0]) : U?.portalNode && (l && (j.current = !0), d1n(ae, U.portalNode) ? Twh(b)?.focus() : Nit(u ?? U.afterOutsideRef)?.focus());
      }
    })]
  });
}
var lla,
  Lit,
  lhi = L({
    "FloatingFocusManager.js"() {
      E(), tC(), s_e(), m1n(), e_e(), e5e(), L1(), Kv(), fB(), tWe(), H8(), SNr(), KHe(), Loe(), Oaa(), rNr(), u1n(), WS(), kNr(), rCh(), mT1(), KUt(), whe(), l_e(), SCh(), fM(), Kb(), FSt(), lla = 20, Lit = [];
    }
  });
import * as cla from "./react-runtime/react/esm-index-production.js";
function YUt(t, e = {}) {
  const {
      enabled: n = !0,
      event: i = "click",
      toggle: r = !0,
      ignoreMouse: s = !1,
      stickIfOpen: o = !0,
      touchOpenDelay: a = 0,
      reason: l = qRe
    } = e,
    c = "rootStore" in t ? t.rootStore : t,
    u = c.context.dataRef,
    d = cla.useRef(void 0),
    h = WUt(),
    p = $6(),
    f = cla.useMemo(() => {
      function g(b, y, S, k) {
        const w = fp(l, y, S);
        b && k === "touch" && a > 0 ? p.start(a, () => {
          c.setOpen(!0, w);
        }) : c.setOpen(b, w);
      }
      function _(b, y, S) {
        const k = u.current.openEvent,
          w = c.select("domReferenceElement") !== y;
        return b && w || !b || !r ? !0 : k && o ? !S(k.type) : !1;
      }
      return {
        onPointerDown(b) {
          d.current = HSt(b.pointerType, !0) && waa(b.nativeEvent) ? "virtual" : b.pointerType;
        },
        onMouseDown(b) {
          const y = d.current,
            S = b.nativeEvent,
            k = c.select("open");
          if (b.button !== 0 || i === "click" || HSt(y, !0) && s) return;
          const w = _(k, b.currentTarget, A => A === "click" || A === "mousedown"),
            T = U6(S);
          if (nNr(T)) {
            g(w, S, T, y);
            return;
          }
          const I = b.currentTarget;
          h.request(() => {
            g(w, S, I, y);
          });
        },
        onClick(b) {
          if (i === "mousedown-only") return;
          const y = d.current;
          if (i === "mousedown" && y) {
            d.current = void 0;
            return;
          }
          if (HSt(y, !0) && s) return;
          const S = c.select("open"),
            k = _(S, b.currentTarget, w => w === "click" || w === "mousedown" || w === "keydown" || w === "keyup");
          g(k, b.nativeEvent, b.currentTarget, y);
        },
        onKeyDown() {
          d.current = void 0;
        }
      };
    }, [u, i, s, l, c, o, r, h, p, a]);
  return cla.useMemo(() => n ? {
    reference: f
  } : SA, [n, f]);
}
var XUt = L({
  "useClick.js"() {
    E(), tWe(), fB(), kE(), KHe(), Loe(), WS(), Kb(), fM();
  }
});
import * as oWe from "./react-runtime/react/esm-index-production.js";
function yT1(t, e) {
  let n = null,
    i = null,
    r = !1;
  return {
    contextElement: t || void 0,
    getBoundingClientRect() {
      const s = t?.getBoundingClientRect() || {
          width: 0,
          height: 0,
          x: 0,
          y: 0
        },
        o = e.axis === "x" || e.axis === "both",
        a = e.axis === "y" || e.axis === "both",
        l = ["mouseenter", "mousemove"].includes(e.dataRef.current.openEvent?.type || "") && e.pointerType !== "touch";
      let c = s.width,
        u = s.height,
        d = s.x,
        h = s.y;
      return n == null && e.x && o && (n = s.x - e.x), i == null && e.y && a && (i = s.y - e.y), d -= n || 0, h -= i || 0, c = 0, u = 0, !r || l ? (c = e.axis === "y" ? s.width : 0, u = e.axis === "x" ? s.height : 0, d = o && e.x != null ? e.x : d, h = a && e.y != null ? e.y : h) : r && !l && (u = e.axis === "x" ? s.height : u, c = e.axis === "y" ? s.width : c), r = !0, {
        width: c,
        height: u,
        x: d,
        y: h,
        top: h,
        right: d + c,
        bottom: h + u,
        left: d
      };
    }
  };
}
function ECh(t) {
  return t != null && t.clientX != null;
}
function ST1(t, e = {}) {
  const {
      enabled: n = !0,
      axis: i = "both"
    } = e,
    r = "rootStore" in t ? t.rootStore : t,
    s = r.useState("open"),
    o = r.useState("floatingElement"),
    a = r.useState("domReferenceElement"),
    l = r.context.dataRef,
    c = oWe.useRef(!1),
    u = oWe.useRef(null),
    [d, h] = oWe.useState(),
    [p, f] = oWe.useState([]),
    g = Uc(k => {
      r.set("positionReference", k);
    }),
    _ = Uc((k, w, T) => {
      c.current || l.current.openEvent && !ECh(l.current.openEvent) || r.set("positionReference", yT1(T ?? a, {
        x: k,
        y: w,
        axis: i,
        dataRef: l,
        pointerType: d
      }));
    }),
    b = Uc(k => {
      s ? u.current || (_(k.clientX, k.clientY, k.currentTarget), f([])) : _(k.clientX, k.clientY, k.currentTarget);
    }),
    y = HSt(d) ? o : s;
  oWe.useEffect(() => {
    if (!n) {
      g(a);
      return;
    }
    if (!y) return;
    function k() {
      u.current?.(), u.current = null;
    }
    const w = _P(o);
    function T(I) {
      const A = U6(I);
      lg(o, A) ? k() : _(I.clientX, I.clientY);
    }
    return !l.current.openEvent || ECh(l.current.openEvent) ? u.current = Z0(w, "mousemove", T) : g(a), k;
  }, [y, n, o, l, a, r, _, g, p]), oWe.useEffect(() => () => {
    r.set("positionReference", null);
  }, [r]), oWe.useEffect(() => {
    n && !o && (c.current = !1);
  }, [n, o]), oWe.useEffect(() => {
    !n && s && (c.current = !0);
  }, [n, s]);
  const S = oWe.useMemo(() => {
    function k(w) {
      h(w.pointerType);
    }
    return {
      onPointerDown: k,
      onPointerEnter: k,
      onMouseMove: b,
      onMouseEnter: b
    };
  }, [b]);
  return oWe.useMemo(() => n ? {
    reference: S,
    trigger: S
  } : {}, [n, S]);
}
var kT1 = L({
  "useClientPoint.js"() {
    E(), s_e(), L1(), tC(), Loe(), fM();
  }
});
import * as zRe from "./react-runtime/react/esm-index-production.js";
function wT1() {
  return !1;
}
function CT1(t) {
  return {
    escapeKey: typeof t == "boolean" ? t : t?.escapeKey ?? !1,
    outsidePress: typeof t == "boolean" ? t : t?.outsidePress ?? !0
  };
}
function QUt(t, e = {}) {
  const {
      enabled: n = !0,
      escapeKey: i = !0,
      outsidePress: r = !0,
      outsidePressEvent: s = "sloppy",
      referencePress: o = wT1,
      bubbles: a,
      externalTree: l
    } = e,
    c = "rootStore" in t ? t.rootStore : t,
    u = c.useState("open"),
    d = c.useState("floatingElement"),
    {
      dataRef: h,
      events: p
    } = c.context,
    f = Dit(l),
    g = Uc(typeof r == "function" ? r : () => !1),
    _ = typeof r == "function" ? g : r,
    b = _ !== !1,
    y = Uc(() => s),
    {
      escapeKey: S,
      outsidePress: k
    } = CT1(a),
    w = zRe.useRef(!1),
    T = zRe.useRef(!1),
    I = zRe.useRef(!1),
    A = zRe.useRef(!1),
    P = zRe.useRef(!1),
    M = zRe.useRef(""),
    N = zRe.useRef(null),
    O = $6(),
    U = $6(),
    j = Uc(() => {
      U.clear(), h.current.insideReactTree = !1;
    }),
    $ = Uc(ee => {
      const te = h.current.floatingContext?.nodeId;
      return (f ? $St(f.nodesRef.current, te) : []).some(re => re.context?.open && !re.context.dataRef.current[ee]);
    }),
    H = Uc(ee => Saa(ee, c.select("floatingElement")) || Saa(ee, c.select("domReferenceElement"))),
    W = Uc(ee => {
      o() && c.setOpen(!1, fp(qRe, ee.nativeEvent));
    }),
    z = Uc(ee => {
      if (!u || !n || !i || ee.key !== "Escape" || P.current || !S && $("__escapeKeyBubbles")) return;
      const te = EC1(ee) ? ee.nativeEvent : ee,
        ie = fp(KSt, te);
      c.setOpen(!1, ie), ie.isCanceled || ee.preventDefault(), !S && !ie.isPropagationAllowed && ee.stopPropagation();
    }),
    K = Uc(() => {
      h.current.insideReactTree = !0, U.start(0, j);
    }),
    G = Uc(ee => {
      if (!u || !n || ee.button !== 0) return;
      const te = U6(ee.nativeEvent);
      lg(c.select("floatingElement"), te) && (w.current || (w.current = !0, T.current = !1));
    }),
    Y = Uc(ee => {
      !u || !n || (ee.defaultPrevented || ee.nativeEvent.defaultPrevented) && w.current && (T.current = !0);
    });
  zRe.useEffect(() => {
    function ee(te) {
      te.open || (A.current = !1);
    }
    return p.on("openchange", ee), () => {
      p.off("openchange", ee);
    };
  }, [p]), zRe.useEffect(() => {
    if (!u || !n) return u || (A.current = !1), j;
    h.current.__escapeKeyBubbles = S, h.current.__outsidePressBubbles = k;
    const ee = new GRe(),
      te = new GRe(),
      ie = e0(d);
    function re() {
      ee.clear(), P.current = !0;
    }
    function se() {
      ee.start(VHe ? 5 : 0, () => {
        P.current = !1;
      });
    }
    function oe() {
      I.current = !0, te.start(0, () => {
        I.current = !1;
      });
    }
    function le() {
      w.current = !1, T.current = !1;
    }
    function ce() {
      const Re = M.current,
        Me = Re === "pen" || !Re ? "mouse" : Re,
        Fe = y(),
        we = typeof Fe == "function" ? Fe() : Fe;
      return typeof we == "string" ? we : we[Me];
    }
    function ae(Re) {
      const Me = ce();
      return Me === "intentional" && Re.type !== "click" || Me === "sloppy" && Re.type === "click";
    }
    function de(Re) {
      const Me = h.current.floatingContext?.nodeId,
        Fe = f && $St(f.nodesRef.current, Me).some(we => Saa(Re, we.context?.elements.floating));
      return H(Re) || Fe;
    }
    function ue(Re) {
      if (ae(Re)) {
        Re.type !== "click" && !H(Re) && (te.clear(), I.current = !1), j();
        return;
      }
      if (h.current.insideReactTree) {
        j();
        return;
      }
      const Me = U6(Re),
        Fe = `[${ihi("inert")}]`,
        we = Vb(Me) ? Me.getRootNode() : null,
        $e = Array.from((mSt(we) ? we : e0(c.select("floatingElement"))).querySelectorAll(Fe)),
        Le = c.context.triggerElements;
      if (Me && (Le.hasElement(Me) || Le.hasMatchingElement(Ue => lg(Ue, Me)))) return;
      let qe = Vb(Me) ? Me : null;
      for (; qe && !D0e(qe);) {
        const Ue = PRe(qe);
        if (D0e(Ue) || !Vb(Ue)) break;
        qe = Ue;
      }
      if (!($e.length && Vb(Me) && !TC1(Me) && !lg(Me, c.select("floatingElement")) && $e.every(Ue => !lg(qe, Ue)))) {
        if (MC(Me) && !("touches" in Re)) {
          const Ue = D0e(Me),
            Pe = Roe(Me),
            Oe = /auto|scroll/,
            Je = Ue || Oe.test(Pe.overflowX),
            it = Ue || Oe.test(Pe.overflowY),
            rt = Je && Me.clientWidth > 0 && Me.scrollWidth > Me.clientWidth,
            Ke = it && Me.clientHeight > 0 && Me.scrollHeight > Me.clientHeight,
            nt = Pe.direction === "rtl",
            ze = Ke && (nt ? Re.offsetX <= Me.offsetWidth - Me.clientWidth : Re.offsetX > Me.clientWidth),
            ct = rt && Re.offsetY > Me.clientHeight;
          if (ze || ct) return;
        }
        if (!de(Re)) {
          if (ce() === "intentional") {
            if (Re.detail !== 0 && !sNr(Re) && !A.current) return;
            if (I.current) {
              te.clear(), I.current = !1;
              return;
            }
          }
          typeof _ == "function" && !_(Re) || $("__outsidePressBubbles") || (c.setOpen(!1, fp(g1n, Re)), j());
        }
      }
    }
    function pe(Re) {
      ce() !== "sloppy" || Re.pointerType === "touch" || !c.select("open") || !n || H(Re) || ue(Re);
    }
    function me(Re) {
      if (ce() !== "sloppy" || !c.select("open") || !n || H(Re)) return;
      const Me = Re.touches[0];
      Me && (N.current = {
        startTime: Date.now(),
        startX: Me.clientX,
        startY: Me.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, O.start(1e3, () => {
        N.current && (N.current.dismissOnTouchEnd = !1, N.current.dismissOnMouseDown = !1);
      }));
    }
    function fe(Re, Me) {
      const Fe = U6(Re);
      if (!Fe) return;
      const we = Z0(Fe, Re.type, () => {
        Me(Re), we();
      });
    }
    function be(Re) {
      M.current = "touch", fe(Re, me);
    }
    function ge(Re) {
      O.clear(), Re.type === "pointerdown" && (Re.button === 0 && (A.current = !0), M.current = Re.pointerType), !(Re.type === "mousedown" && N.current && !N.current.dismissOnMouseDown) && fe(Re, Me => {
        Me.type === "pointerdown" ? pe(Me) : ue(Me);
      });
    }
    function _e(Re) {
      if (Re.type === "pointercancel" && (A.current = !1), !w.current) return;
      const Me = T.current;
      if (le(), ce() === "intentional") {
        if (Re.type === "pointercancel") {
          Me && oe();
          return;
        }
        if (!de(Re)) {
          if (Me) {
            oe();
            return;
          }
          typeof _ == "function" && !_(Re) || (te.clear(), I.current = !0, j());
        }
      }
    }
    function Ee(Re) {
      if (ce() !== "sloppy" || !N.current || H(Re)) return;
      const Me = Re.touches[0];
      if (!Me) return;
      const Fe = Math.abs(Me.clientX - N.current.startX),
        we = Math.abs(Me.clientY - N.current.startY),
        $e = Math.sqrt(Fe * Fe + we * we);
      $e > 5 && (N.current.dismissOnTouchEnd = !0), $e > 10 && (ue(Re), O.clear(), N.current = null);
    }
    function ye(Re) {
      fe(Re, Ee);
    }
    function Te(Re) {
      ce() !== "sloppy" || !N.current || H(Re) || (N.current.dismissOnTouchEnd && ue(Re), O.clear(), N.current = null);
    }
    function Ce(Re) {
      fe(Re, Te);
    }
    const De = JHe(i && JHe(Z0(ie, "keydown", z), Z0(ie, "compositionstart", re), Z0(ie, "compositionend", se)), b && JHe(Z0(ie, "click", ge, !0), Z0(ie, "pointerdown", ge, !0), Z0(ie, "pointerup", _e, !0), Z0(ie, "pointercancel", _e, !0), Z0(ie, "mousedown", ge, !0), Z0(ie, "mouseup", _e, !0), Z0(ie, "touchstart", be, {
      capture: !0,
      passive: !0
    }), Z0(ie, "touchmove", ye, {
      capture: !0,
      passive: !0
    }), Z0(ie, "touchend", Ce, {
      capture: !0,
      passive: !0
    })));
    return () => {
      De(), ee.clear(), te.clear(), le(), I.current = !1, j();
    };
  }, [h, d, i, b, _, u, n, S, k, z, j, y, $, H, f, c, O]);
  const Q = zRe.useMemo(() => ({
      onKeyDown: z,
      onPointerDown: W,
      onClick: W
    }), [z, W]),
    X = zRe.useMemo(() => ({
      onKeyDown: z,
      onPointerDown: Y,
      onMouseDown: Y,
      onClickCapture: K,
      onMouseDownCapture(ee) {
        K(), G(ee);
      },
      onPointerDownCapture(ee) {
        K(), G(ee);
      },
      onMouseUpCapture: K,
      onTouchEndCapture: K,
      onTouchMoveCapture: K
    }), [z, K, G, Y]);
  return zRe.useMemo(() => n ? {
    reference: Q,
    floating: X,
    trigger: Q
  } : {}, [n, Q, X]);
}
var ZUt = L({
  "useDismiss.js"() {
    E(), s_e(), m1n(), H8(), L1(), fB(), tC(), whe(), WS(), kNr(), KHe(), Loe(), rNr(), Kb(), fM(), FSt();
  }
});
function ICh(t, e, n) {
  let {
    reference: i,
    floating: r
  } = t;
  const s = j0e(e),
    o = aNr(e),
    a = oNr(o),
    l = Ooe(e),
    c = s === "y",
    u = i.x + i.width / 2 - r.width / 2,
    d = i.y + i.height / 2 - r.height / 2,
    h = i[a] / 2 - r[a] / 2;
  let p;
  switch (l) {
    case "top":
      p = {
        x: u,
        y: i.y - r.height
      };
      break;
    case "bottom":
      p = {
        x: u,
        y: i.y + i.height
      };
      break;
    case "right":
      p = {
        x: i.x + i.width,
        y: d
      };
      break;
    case "left":
      p = {
        x: i.x - r.width,
        y: d
      };
      break;
    default:
      p = {
        x: i.x,
        y: i.y
      };
  }
  const f = khe(e);
  return f && (p[o] += h * (f === "end" ? 1 : -1) * (n && c ? -1 : 1)), p;
}
async function TT1(t, e) {
  var n;
  e === void 0 && (e = {});
  const {
      x: i,
      y: r,
      platform: s,
      rects: o,
      elements: a,
      strategy: l
    } = t,
    {
      boundary: c = "clippingAncestors",
      rootBoundary: u = "viewport",
      elementContext: d = "floating",
      altBoundary: h = !1,
      padding: p = 0
    } = HRe(e, t),
    f = uNr(p),
    _ = a[h ? d === "floating" ? "reference" : "floating" : d],
    b = xit(await s.getClippingRect({
      element: (n = await (s.isElement == null ? void 0 : s.isElement(_))) == null || n ? _ : _.contextElement || (await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating))),
      boundary: c,
      rootBoundary: u,
      strategy: l
    })),
    y = d === "floating" ? {
      x: i,
      y: r,
      width: o.floating.width,
      height: o.floating.height
    } : o.reference,
    S = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)),
    k = (await (s.isElement == null ? void 0 : s.isElement(S))) && (await (s.getScale == null ? void 0 : s.getScale(S))) || {
      x: 1,
      y: 1
    },
    w = xit(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: a,
      rect: y,
      offsetParent: S,
      strategy: l
    }) : y);
  return {
    top: (b.top - w.top + f.top) / k.y,
    bottom: (w.bottom - b.bottom + f.bottom) / k.y,
    left: (b.left - w.left + f.left) / k.x,
    right: (w.right - b.right + f.right) / k.x
  };
}
function ET1(t, e, n) {
  return (t ? [...n.filter(r => khe(r) === t), ...n.filter(r => khe(r) !== t)] : n.filter(r => Ooe(r) === r)).filter(r => t ? khe(r) === t || (e ? lNr(r) !== r : !1) : !0);
}
function xCh(t, e) {
  return {
    top: t.top - e.height,
    right: t.right - e.width,
    bottom: t.bottom - e.height,
    left: t.left - e.width
  };
}
function ACh(t) {
  return Eaa.some(e => t[e] >= 0);
}
function RCh(t) {
  const e = WRe(...t.map(s => s.left)),
    n = WRe(...t.map(s => s.top)),
    i = $0e(...t.map(s => s.right)),
    r = $0e(...t.map(s => s.bottom));
  return {
    x: e,
    y: n,
    width: i - e,
    height: r - n
  };
}
function IT1(t) {
  const e = t.slice().sort((r, s) => r.y - s.y),
    n = [];
  let i = null;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    !i || s.y - i.y > i.height / 2 ? n.push([s]) : n[n.length - 1].push(s), i = s;
  }
  return n.map(r => xit(RCh(r)));
}