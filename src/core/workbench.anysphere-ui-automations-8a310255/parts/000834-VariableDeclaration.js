var cRr = i((r, e) => e.map(a => {
    if (r.contains(a)) return a;
    const s = eHt(a);
    return r.contains(s) ? s : null;
  }).filter(a => a != null), "correctElements"),
  lRr = i(r => {
    const e = new Set();
    return r.forEach(a => {
      let s = a;
      for (; s && !e.has(s);) e.add(s), s = s.parentNode;
    }), e;
  }, "buildKeepSet"),
  uRr = i((r, e, a) => {
    const s = [],
      l = i(u => {
        !u || a.has(u) || Array.from(u.children).forEach(p => {
          Mg(p) !== "script" && (e.has(p) ? l(p) : s.push(p));
        });
      }, "walk");
    return l(r), s;
  }, "collectOutsideElements");
function dRr(r, e, a, s, {
  mark: l = !0
}) {
  let u = null;
  s ? u = "inert" : a && (u = "aria-hidden");
  let p = null,
    m = null;
  const b = cRr(e, r),
    g = l ? uRr(e, lRr(b), new Set(b)) : [],
    _ = [],
    k = [];
  if (u) {
    const x = YWt[u],
      C = sRr(u);
    m = C, p = x;
    const E = cRr(e, Array.from(e.querySelectorAll("[aria-live]"))),
      A = b.concat(E);
    uRr(e, lRr(A), new Set(A)).forEach(I => {
      const R = I.getAttribute(u),
        M = R !== null && R !== "false",
        P = (x.get(I) || 0) + 1;
      x.set(I, P), _.push(I), P === 1 && M && C.add(I), M || I.setAttribute(u, u === "inert" ? "" : "true");
    });
  }
  return l && g.forEach(x => {
    const C = (xbe.get(x) || 0) + 1;
    xbe.set(x, C), k.push(x), C === 1 && x.setAttribute(oRr, "");
  }), QWt += 1, () => {
    p && _.forEach(x => {
      const E = (p.get(x) || 0) - 1;
      p.set(x, E), E || (!m?.has(x) && u && x.removeAttribute(u), m?.delete(x));
    }), l && k.forEach(x => {
      const C = (xbe.get(x) || 0) - 1;
      xbe.set(x, C), C || x.removeAttribute(oRr);
    }), QWt -= 1, QWt || (YWt.inert = new WeakMap(), YWt["aria-hidden"] = new WeakMap(), JWt.inert = new WeakSet(), JWt["aria-hidden"] = new WeakSet(), xbe = new WeakMap());
  };
}
i(dRr, "applyAttributeToOthers");
function tHt(r, e = {}) {
  const {
      ariaHidden: a = !1,
      inert: s = !1,
      mark: l = !0
    } = e,
    u = wc(r[0]).body;
  return dRr(r, u, a, s, {
    mark: l
  });
}
i(tHt, "markOthers"), ou(), qY(), Co(), yc(), Ol(), Hc(), tc(), Gi();
var y8i = 500,
  w8i = 500,
  _8i = {
    style: {
      transition: "none"
    }
  },
  v8i = "data-base-ui-click-trigger",
  k8i = "data-base-ui-swipe-ignore",
  x8i = "data-swipe-ignore",
  NEa = `[${k8i}]`,
  REa = `[${x8i}]`,
  nHt = {
    fallbackAxisSide: "none"
  },
  rHt = {
    fallbackAxisSide: "end"
  },
  C8i = {
    clipPath: "inset(50%)",
    position: "fixed",
    top: 0,
    left: 0
  },
  iHt = $y.createContext(null);
iHt.displayName = "PortalContext";
var pRr = i(() => $y.useContext(iHt), "usePortalContext"),
  S8i = DQ("portal");
function aHt(r = {}) {
  const {
      ref: e,
      container: a,
      componentProps: s = yl,
      elementProps: l
    } = r,
    u = aP(),
    m = pRr()?.portalNode,
    [b, g] = $y.useState(null),
    [_, k] = $y.useState(null),
    x = Hr($ => {
      $ !== null && k($);
    }),
    C = $y.useRef(null);
  Lr(() => {
    if (a === null) {
      C.current && (C.current = null, k(null), g(null));
      return;
    }
    const $ = (a && (Pme(a) ? a : a.current)) ?? m ?? document.body;
    if ($ == null) {
      C.current && (C.current = null, k(null), g(null));
      return;
    }
    C.current !== $ && (C.current = $, k(null), g($));
  }, [a, m]);
  const E = Ui("div", s, {
      ref: [e, x],
      props: [{
        id: u,
        [S8i]: ""
      }, l]
    }),
    A = b && E ? OVn.createPortal(E, b) : null;
  return {
    node: _,
    nodeId: $y.isValidElement(E) ? E.props.id : void 0,
    subtree: A
  };
}
i(aHt, "useFloatingPortalNode");
var HLe = $y.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      children: p,
      container: m,
      portalOwnerRole: b,
      ...g
    } = e,
    {
      node: _,
      nodeId: k,
      subtree: x
    } = aHt({
      container: m,
      ref: a,
      componentProps: e,
      elementProps: g
    }),
    C = $y.useRef(null),
    E = $y.useRef(null),
    A = $y.useRef(null),
    $ = $y.useRef(null),
    [I, R] = $y.useState(null),
    M = $y.useRef(!1),
    P = I?.modal,
    j = I?.open,
    L = !!I && !I.modal && I.open && !!_;
  $y.useEffect(() => {
    if (!_ || P) return;
    function B(F) {
      _ && F.relatedTarget && Sq(F) && (F.type === "focusin" ? M.current && (KWt(_), M.current = !1) : (aRr(_), M.current = !0));
    }
    return i(B, "onFocus"), UC(Vc(_, "focusin", B, !0), Vc(_, "focusout", B, !0));
  }, [_, P]), Lr(() => {
    !_ || j !== !0 || !M.current || (KWt(_), M.current = !1);
  }, [j, _]);
  const z = $y.useMemo(() => ({
    beforeOutsideRef: C,
    afterOutsideRef: E,
    beforeInsideRef: A,
    afterInsideRef: $,
    portalNode: _,
    setFocusManagerState: R
  }), [_]);
  return zVn($y.Fragment, {
    children: [x, zVn(iHt.Provider, {
      value: z,
      children: [L && _ && q8t(Cq, {
        "data-type": "outside",
        ref: C,
        onFocus: i(B => {
          if (Sq(B, _)) A.current?.focus();else {
            const F = I ? I.domReference : null;
            VWt(F)?.focus();
          }
        }, "onFocus")
      }), L && _ && q8t("span", {
        role: b,
        "aria-owns": k,
        style: C8i
      }), _ && OVn.createPortal(p, _), L && _ && q8t(Cq, {
        "data-type": "outside",
        ref: E,
        onFocus: i(B => {
          if (Sq(B, _)) $.current?.focus();else {
            const F = I ? I.domReference : null;
            GLe(F)?.focus(), I?.closeOnFocusOut && I?.onOpenChange(!1, Yi(fr.focusOut, B.nativeEvent));
          }
        }, "onFocus")
      })]
    })]
  });
}, "FloatingPortal"));
HLe.displayName = "FloatingPortal", qY(), Co(), b1();
function oHt() {
  const r = new Map();
  return {
    emit(e, a) {
      r.get(e)?.forEach(s => s(a));
    },
    on(e, a) {
      r.has(e) || r.set(e, new Set()), r.get(e).add(a);
    },
    off(e, a) {
      r.get(e)?.delete(a);
    }
  };
}
i(oHt, "createEventEmitter");
var mRr = class {
  constructor() {
    Ye(this, "nodesRef", {
      current: []
    }), Ye(this, "events", oHt());
  }
  addNode(e) {
    this.nodesRef.current.push(e);
  }
  removeNode(e) {
    const a = this.nodesRef.current.findIndex(s => s === e);
    a !== -1 && this.nodesRef.current.splice(a, 1);
  }
};
i(mRr, "FloatingTreeStore");
var sHt = mRr,
  cHt = Epe.createContext(null);
cHt.displayName = "FloatingNodeContext";
var lHt = Epe.createContext(null);
lHt.displayName = "FloatingTreeContext";
var HP = i(() => Epe.useContext(cHt)?.id || null, "useFloatingParentNodeId"),
  VP = i(r => {
    const e = Epe.useContext(lHt);
    return r ?? e;
  }, "useFloatingTree");
function VLe(r) {
  const e = aP(),
    a = VP(r),
    s = HP();
  return Lr(() => {
    if (!e) return;
    const l = {
      id: e,
      parentId: s
    };
    return a?.addNode(l), () => {
      a?.removeNode(l);
    };
  }, [a, e, s]), e;
}
i(VLe, "useFloatingNodeId");
function uHt(r) {
  const {
      children: e,
      id: a
    } = r,
    s = HP();
  return BVn(cHt.Provider, {
    value: Epe.useMemo(() => ({
      id: a,
      parentId: s
    }), [a, s]),
    children: e
  });
}
i(uHt, "FloatingNode");
function dHt(r) {
  const {
      children: e,
      externalTree: a
    } = r,
    s = Km(() => a ?? new sHt()).current;
  return BVn(lHt.Provider, {
    value: s,
    children: e
  });
}
i(dHt, "FloatingTree");
function m8(r) {
  return r == null ? r : "current" in r ? r.current : r;
}
i(m8, "resolveRef");
function fRr(r, e) {
  const a = nd(Mf(r));
  return r instanceof a.KeyboardEvent ? "keyboard" : r instanceof a.FocusEvent ? e || "keyboard" : "pointerType" in r ? r.pointerType || "keyboard" : "touches" in r ? "touch" : r instanceof a.MouseEvent ? e || (r.detail === 0 ? "keyboard" : "mouse") : "";
}
i(fRr, "getEventType");
var hRr = 20,
  ZP = [];
function ZLe() {
  ZP = ZP.filter(r => r.deref()?.isConnected);
}
i(ZLe, "clearDisconnectedPreviouslyFocusedElements");
function pHt(r) {
  ZLe(), r && Mg(r) !== "body" && (ZP.push(new WeakRef(r)), ZP.length > hRr && (ZP = ZP.slice(-hRr)));
}
i(pHt, "addPreviouslyFocusedElement");
function mHt() {
  return ZLe(), ZP[ZP.length - 1]?.deref();
}
i(mHt, "getPreviouslyFocusedElement");
function gRr(r) {
  return r ? ULe(r) ? r : LQ(r)[0] || r : null;
}
i(gRr, "getFirstTabbableElement");
function fHt(r) {
  if (r.hasAttribute("tabindex") && !r.hasAttribute("data-tabindex") || !r.getAttribute("role")?.includes("dialog")) return;
  const a = WWt(r).filter(l => {
      const u = l.getAttribute("data-tabindex") || "";
      return ULe(l) || l.hasAttribute("data-tabindex") && !u.startsWith("-");
    }),
    s = r.getAttribute("tabindex");
  a.length === 0 ? s !== "0" && (r.setAttribute("tabindex", "0"), r.setAttribute("data-tabindex", "0")) : (s !== "-1" || r.hasAttribute("data-tabindex") && r.getAttribute("data-tabindex") !== "-1") && (r.setAttribute("tabindex", "-1"), r.setAttribute("data-tabindex", "-1"));
}
i(fHt, "handleTabIndex");
function KLe(r) {
  const {
      context: e,
      children: a,
      disabled: s = !1,
      initialFocus: l = !0,
      returnFocus: u = !0,
      restoreFocus: p = !1,
      modal: m = !0,
      closeOnFocusOut: b = !0,
      openInteractionType: g = "",
      nextFocusableElement: _,
      previousFocusableElement: k,
      beforeContentFocusGuardRef: x,
      externalTree: C,
      getInsideElements: E
    } = r,
    A = "rootStore" in e ? e.rootStore : e,
    $ = A.useState("open"),
    I = A.useState("domReferenceElement"),
    R = A.useState("floatingElement"),
    {
      events: M,
      dataRef: P
    } = A.context,
    j = Hr(() => P.current.floatingContext?.nodeId),
    L = l === !1,
    z = DLe(I) && L,
    B = rf(l),
    F = rf(u),
    q = rf(g),
    H = rf($),
    Z = VP(C),
    V = pRr(),
    K = Fk.useRef(!1),
    X = Fk.useRef(!1),
    J = Fk.useRef(!1),
    te = Fk.useRef(null),
    ne = Fk.useRef(""),
    ie = Fk.useRef(""),
    W = Fk.useRef(null),
    oe = Fk.useRef(null),
    le = J_(W, x, V?.beforeInsideRef),
    Q = J_(oe, V?.afterInsideRef),
    ce = ef(),
    de = ef(),
    pe = N$(),
    ye = V != null,
    ue = ybe(R),
    ge = Hr((Ae = ue) => Ae ? LQ(Ae) : []),
    we = Hr(() => E?.().filter(Ae => Ae != null) ?? []);
  Fk.useEffect(() => {
    if (s || !m) return;
    function Ae(je) {
      je.key === "Tab" && Fa(ue, P0(wc(ue))) && ge().length === 0 && !z && nf(je);
    }
    i(Ae, "onKeyDown");
    const Se = wc(ue);
    return Vc(Se, "keydown", Ae);
  }, [s, ue, m, z, ge]), Fk.useEffect(() => {
    if (s || !$) return;
    const Ae = wc(ue);
    function Se() {
      J.current = !1;
    }
    i(Se, "clearPointerDownOutside");
    function je(Ue) {
      const et = Mf(Ue),
        ut = we(),
        nt = Fa(R, et) || Fa(I, et) || Fa(V?.portalNode, et) || ut.some(Ve => Ve === et || Fa(Ve, et));
      J.current = !nt, ie.current = Ue.pointerType || "keyboard", et?.closest(`[${v8i}]`) && (X.current = !0, de.start(0, () => {
        X.current = !1;
      }));
    }
    i(je, "onPointerDown");
    function He() {
      ie.current = "keyboard";
    }
    return i(He, "onKeyDown"), UC(Vc(Ae, "pointerdown", je, !0), Vc(Ae, "pointerup", Se, !0), Vc(Ae, "pointercancel", Se, !0), Vc(Ae, "keydown", He, !0), Se);
  }, [s, R, I, ue, $, V, de, we]), Fk.useEffect(() => {
    if (s || !b) return;
    const Ae = wc(ue);
    function Se() {
      X.current = !0, de.start(0, () => {
        X.current = !1;
      });
    }
    i(Se, "handlePointerDown");
    function je(ut) {
      const nt = Mf(ut);
      ULe(nt) && (te.current = nt);
    }
    i(je, "handleFocusIn");
    function He(ut) {
      const nt = ut.relatedTarget,
        Ve = ut.currentTarget,
        Ie = Mf(ut);
      m && nt == null && Ie != null && Fa(R, Ie) && pHt(Ie), queueMicrotask(() => {
        const De = j(),
          Ze = A.context.triggerElements,
          Ge = we(),
          at = nt?.hasAttribute(DQ("focus-guard")) && [W.current, oe.current, V?.beforeInsideRef.current, V?.afterInsideRef.current, V?.beforeOutsideRef.current, V?.afterOutsideRef.current, m8(k), m8(_)].includes(nt),
          Me = !(Fa(I, nt) || Fa(R, nt) || Fa(nt, R) || Fa(V?.portalNode, nt) || Ge.some(We => We === nt || Fa(We, nt)) || Ze.hasMatchingElement(We => Fa(We, nt)) || at || Z && (P$(Z.nodesRef.current, De).find(We => Fa(We.context?.elements.floating, nt) || Fa(We.context?.elements.domReference, nt)) || XWt(Z.nodesRef.current, De).find(We => [We.context?.elements.floating, ybe(We.context?.elements.floating)].includes(nt) || We.context?.elements.domReference === nt)));
        if (Ve === I && ue && fHt(ue), p && Ve !== I && !vbe(Ie) && P0(Ae) === Ae.body) {
          if (bc(ue) && (ue.focus(), p === "popup")) {
            pe.request(() => {
              ue.focus();
            });
            return;
          }
          const We = ge(),
            re = te.current,
            Je = (re && We.includes(re) ? re : null) || We[We.length - 1] || ue;
          bc(Je) && Je.focus();
        }
        if (P.current.insideReactTree) {
          P.current.insideReactTree = !1;
          return;
        }
        (z || !m) && nt && Me && !X.current && (z || nt !== mHt()) && (K.current = !0, A.setOpen(!1, Yi(fr.focusOut, ut)));
      });
    }
    i(He, "handleFocusOutside");
    function Ue() {
      J.current || (P.current.insideReactTree = !0, ce.start(0, () => {
        P.current.insideReactTree = !1;
      }));
    }
    i(Ue, "markInsideReactTree");
    const et = bc(I) ? I : null;
    if (!(!R && !et)) return UC(et && Vc(et, "focusout", He), et && Vc(et, "pointerdown", Se), R && Vc(R, "focusin", je), R && Vc(R, "focusout", He), R && V && Vc(R, "focusout", Ue, !0));
  }, [s, I, R, ue, m, Z, V, A, b, p, ge, z, j, P, ce, de, pe, _, k, we]), Fk.useEffect(() => {
    if (s || !R || !$) return;
    const Ae = Array.from(V?.portalNode?.querySelectorAll(`[${DQ("portal")}]`) || []),
      je = (Z ? XWt(Z.nodesRef.current, j()) : []).find(Ve => DLe(Ve.context?.elements.domReference || null))?.context?.elements.domReference,
      Ue = [...[R, ...Ae, W.current, oe.current, V?.beforeOutsideRef.current, V?.afterOutsideRef.current, ...we()], je, m8(k), m8(_), z ? I : null].filter(Ve => Ve != null),
      et = tHt(Ue, {
        ariaHidden: m || z,
        mark: !1
      }),
      ut = [R, ...Ae].filter(Ve => Ve != null),
      nt = tHt(ut);
    return () => {
      nt(), et();
    };
  }, [$, s, I, R, m, V, z, Z, j, _, k, we]), Lr(() => {
    if (!$ || s || !bc(ue)) return;
    ne.current = "", ie.current = "";
    const Ae = wc(ue),
      Se = P0(Ae);
    queueMicrotask(() => {
      const je = B.current,
        He = typeof je == "function" ? je(q.current || "") : je;
      if (He === void 0 || He === !1 || Fa(ue, Se)) return;
      let et = null;
      const ut = i(() => (et == null && (et = ge(ue)), et[0] || ue), "getDefaultFocusElement");
      let nt;
      He === !0 || He === null ? nt = ut() : nt = m8(He), nt = nt || ut();
      const Ve = Fa(ue, P0(Ae));
      kbe(nt, {
        preventScroll: nt === ue,
        shouldFocus() {
          if (!H.current) return !1;
          if (Ve) return !0;
          const Ie = P0(Ae);
          return !(Ie !== nt && Fa(ue, Ie));
        }
      });
    });
  }, [s, $, ue, ge, B, q, H]), Lr(() => {
    if (s || !ue) return;
    const Ae = wc(ue),
      Se = P0(Ae),
      je = q.current == null;
    pHt(Se);
    function He(et) {
      if (et.open || (ne.current = fRr(et.nativeEvent, ie.current)), et.reason === fr.triggerHover && et.nativeEvent.type === "mouseleave" && (K.current = !0), et.reason === fr.outsidePress) if (et.nested) K.current = !1;else if (fbe(et.nativeEvent) || MLe(et.nativeEvent)) K.current = !1;else {
        let ut = !1;
        wc(ue).createElement("div").focus({
          get preventScroll() {
            return ut = !0, !1;
          }
        }), ut ? K.current = !1 : K.current = !0;
      }
    }
    i(He, "onOpenChangeLocal"), M.on("openchange", He);
    function Ue(et) {
      const ut = F.current;
      let nt = typeof ut == "function" ? ut(et) : ut;
      if (nt === void 0 || nt === !1) return null;
      nt === null && (nt = !0);
      const Ve = I?.isConnected ? I : null,
        Ie = Se?.isConnected && Mg(Se) !== "body" ? Se : null;
      let De = je ? Ie || Ve : Ve || Ie;
      return De || (De = mHt() || null), typeof nt == "boolean" ? De : m8(nt) || De || null;
    }
    return i(Ue, "getReturnElement"), () => {
      M.off("openchange", He);
      const et = P0(Ae),
        ut = we(),
        nt = Fa(R, et) || ut.some(Ze => Ze === et || Fa(Ze, et)) || Z && P$(Z.nodesRef.current, j(), !1).some(Ze => Fa(Ze.context?.elements.floating, et)),
        Ve = F.current,
        Ie = ne.current,
        De = Ue(Ie);
      queueMicrotask(() => {
        const Ze = gRr(De),
          Ge = typeof Ve != "boolean";
        if (Ve && !K.current && bc(Ze) && (!(!Ge && Ze !== et && et !== Ae.body) || nt)) {
          const at = {
            preventScroll: !0
          };
          Ie === "keyboard" && (at.focusVisible = !0), Ze.focus(at);
        }
        K.current = !1;
      });
    };
  }, [s, R, ue, F, q, M, Z, I, j, we]), Lr(() => {
    if (!tf.engine.webkit || $ || !R) return;
    const Ae = P0(wc(R));
    !bc(Ae) || !bbe(Ae) || Fa(R, Ae) && Ae.blur();
  }, [$, R]), Lr(() => {
    if (!(s || !V)) return V.setFocusManagerState({
      modal: m,
      closeOnFocusOut: b,
      open: $,
      onOpenChange: A.setOpen,
      domReference: I
    }), () => {
      V.setFocusManagerState(null);
    };
  }, [s, V, m, $, A, b, I]), Lr(() => {
    if (!(s || !ue)) return fHt(ue), () => {
      queueMicrotask(ZLe);
    };
  }, [s, ue]);
  const Ce = !s && (m ? !z : !0) && (ye || m);
  return khi(Fk.Fragment, {
    children: [Ce && qVn(Cq, {
      "data-type": "inside",
      ref: le,
      onFocus: i(Ae => {
        if (m) {
          const Se = ge();
          kbe(Se[Se.length - 1]);
        } else V?.portalNode && (K.current = !1, Sq(Ae, V.portalNode) ? GLe(I)?.focus() : m8(k ?? V.beforeOutsideRef)?.focus());
      }, "onFocus")
    }), a, Ce && qVn(Cq, {
      "data-type": "inside",
      ref: Q,
      onFocus: i(Ae => {
        m ? kbe(ge()[0]) : V?.portalNode && (b && (K.current = !0), Sq(Ae, V.portalNode) ? VWt(I)?.focus() : m8(_ ?? V.afterOutsideRef)?.focus());
      }, "onFocus")
    })]
  });
}
i(KLe, "FloatingFocusManager"), Ol(), Hc(), tc();
function FQ(r, e = {}) {
  const {
      enabled: a = !0,
      event: s = "click",
      toggle: l = !0,
      ignoreMouse: u = !1,
      stickIfOpen: p = !0,
      touchOpenDelay: m = 0,
      reason: b = fr.triggerPress
    } = e,
    g = "rootStore" in r ? r.rootStore : r,
    _ = g.context.dataRef,
    k = U8t.useRef(void 0),
    x = N$(),
    C = ef(),
    E = U8t.useMemo(() => {
      function A(I, R, M, P) {
        const j = Yi(b, R, M);
        I && P === "touch" && m > 0 ? C.start(m, () => {
          g.setOpen(!0, j);
        }) : g.setOpen(I, j);
      }
      i(A, "setOpenWithTouchDelay");
      function $(I, R, M) {
        const P = _.current.openEvent,
          j = g.select("domReferenceElement") !== R;
        return I && j || !I || !l ? !0 : P && p ? !M(P.type) : !1;
      }
      return i($, "getNextOpen"), {
        onPointerDown(I) {
          k.current = $$(I.pointerType, !0) && MLe(I.nativeEvent) ? "virtual" : I.pointerType;
        },
        onMouseDown(I) {
          const R = k.current,
            M = I.nativeEvent,
            P = g.select("open");
          if (I.button !== 0 || s === "click" || $$(R, !0) && u) return;
          const j = $(P, I.currentTarget, B => B === "click" || B === "mousedown"),
            L = Mf(M);
          if (bbe(L)) {
            A(j, M, L, R);
            return;
          }
          const z = I.currentTarget;
          x.request(() => {
            A(j, M, z, R);
          });
        },
        onClick(I) {
          if (s === "mousedown-only") return;
          const R = k.current;
          if (s === "mousedown" && R) {
            k.current = void 0;
            return;
          }
          if ($$(R, !0) && u) return;
          const M = g.select("open"),
            P = $(M, I.currentTarget, j => j === "click" || j === "mousedown" || j === "keydown" || j === "keyup");
          A(P, I.nativeEvent, I.currentTarget, R);
        },
        onKeyDown() {
          k.current = void 0;
        }
      };
    }, [_, s, u, b, g, p, l, x, C, m]);
  return U8t.useMemo(() => a ? {
    reference: E
  } : yl, [a, E]);
}
i(FQ, "useClick"), yc(), ou();
function bRr(r, e) {
  let a = null,
    s = null,
    l = !1;
  return {
    contextElement: r || void 0,
    getBoundingClientRect() {
      const u = r?.getBoundingClientRect() || {
          width: 0,
          height: 0,
          x: 0,
          y: 0
        },
        p = e.axis === "x" || e.axis === "both",
        m = e.axis === "y" || e.axis === "both",
        b = ["mouseenter", "mousemove"].includes(e.dataRef.current.openEvent?.type || "") && e.pointerType !== "touch";
      let g = u.width,
        _ = u.height,
        k = u.x,
        x = u.y;
      return a == null && e.x && p && (a = u.x - e.x), s == null && e.y && m && (s = u.y - e.y), k -= a || 0, x -= s || 0, g = 0, _ = 0, !l || b ? (g = e.axis === "y" ? u.width : 0, _ = e.axis === "x" ? u.height : 0, k = p && e.x != null ? e.x : k, x = m && e.y != null ? e.y : x) : l && !b && (_ = e.axis === "x" ? u.height : _, g = e.axis === "y" ? u.width : g), l = !0, {
        width: g,
        height: _,
        x: k,
        y: x,
        top: x,
        right: k + g,
        bottom: x + _,
        left: k
      };
    }
  };
}
i(bRr, "createVirtualElement");
function hHt(r) {
  return r != null && r.clientX != null;
}
i(hHt, "isMouseBasedEvent");
function yRr(r, e = {}) {
  const {
      enabled: a = !0,
      axis: s = "both"
    } = e,
    l = "rootStore" in r ? r.rootStore : r,
    u = l.useState("open"),
    p = l.useState("floatingElement"),
    m = l.useState("domReferenceElement"),
    b = l.context.dataRef,
    g = gS.useRef(!1),
    _ = gS.useRef(null),
    [k, x] = gS.useState(),
    [C, E] = gS.useState([]),
    A = Hr(P => {
      l.set("positionReference", P);
    }),
    $ = Hr((P, j, L) => {
      g.current || b.current.openEvent && !hHt(b.current.openEvent) || l.set("positionReference", bRr(L ?? m, {
        x: P,
        y: j,
        axis: s,
        dataRef: b,
        pointerType: k
      }));
    }),
    I = Hr(P => {
      u ? _.current || ($(P.clientX, P.clientY, P.currentTarget), E([])) : $(P.clientX, P.clientY, P.currentTarget);
    }),
    R = $$(k) ? p : u;
  gS.useEffect(() => {
    if (!a) {
      A(m);
      return;
    }
    if (!R) return;
    function P() {
      _.current?.(), _.current = null;
    }
    i(P, "cleanupListener");
    const j = nd(p);
    function L(z) {
      const B = Mf(z);
      Fa(p, B) ? P() : $(z.clientX, z.clientY);
    }
    return i(L, "handleMouseMove"), !b.current.openEvent || hHt(b.current.openEvent) ? _.current = Vc(j, "mousemove", L) : A(m), P;
  }, [R, a, p, b, m, l, $, A, C]), gS.useEffect(() => () => {
    l.set("positionReference", null);
  }, [l]), gS.useEffect(() => {
    a && !p && (g.current = !1);
  }, [a, p]), gS.useEffect(() => {
    !a && u && (g.current = !0);
  }, [a, u]);
  const M = gS.useMemo(() => {
    function P(j) {
      x(j.pointerType);
    }
    return i(P, "setPointerTypeRef"), {
      onPointerDown: P,
      onPointerEnter: P,
      onMouseMove: I,
      onMouseEnter: I
    };
  }, [I]);
  return gS.useMemo(() => a ? {
    reference: M,
    trigger: M
  } : {}, [a, M]);
}
i(yRr, "useClientPoint"), Gp(), yc(), ou(), Hc(), tc();
function wRr() {
  return !1;
}
i(wRr, "alwaysFalse");
function _Rr(r) {
  return {
    escapeKey: typeof r == "boolean" ? r : r?.escapeKey ?? !1,
    outsidePress: typeof r == "boolean" ? r : r?.outsidePress ?? !0
  };
}
i(_Rr, "normalizeProp");
function OQ(r, e = {}) {
  const {
      enabled: a = !0,
      escapeKey: s = !0,
      outsidePress: l = !0,
      outsidePressEvent: u = "sloppy",
      referencePress: p = wRr,
      bubbles: m,
      externalTree: b
    } = e,
    g = "rootStore" in r ? r.rootStore : r,
    _ = g.useState("open"),
    k = g.useState("floatingElement"),
    {
      dataRef: x,
      events: C
    } = g.context,
    E = VP(b),
    A = Hr(typeof l == "function" ? l : () => !1),
    $ = typeof l == "function" ? A : l,
    I = $ !== !1,
    R = Hr(() => u),
    {
      escapeKey: M,
      outsidePress: P
    } = _Rr(m),
    j = S4.useRef(!1),
    L = S4.useRef(!1),
    z = S4.useRef(!1),
    B = S4.useRef(!1),
    F = S4.useRef(!1),
    q = S4.useRef(""),
    H = S4.useRef(null),
    Z = ef(),
    V = ef(),
    K = Hr(() => {
      V.clear(), x.current.insideReactTree = !1;
    }),
    X = Hr(ce => {
      const de = x.current.floatingContext?.nodeId;
      return (E ? P$(E.nodesRef.current, de) : []).some(ye => ye.context?.open && !ye.context.dataRef.current[ce]);
    }),
    J = Hr(ce => LLe(ce, g.select("floatingElement")) || LLe(ce, g.select("domReferenceElement"))),
    te = Hr(ce => {
      p() && g.setOpen(!1, Yi(fr.triggerPress, ce.nativeEvent));
    }),
    ne = Hr(ce => {
      if (!_ || !a || !s || ce.key !== "Escape" || F.current || !M && X("__escapeKeyBubbles")) return;
      const de = PNr(ce) ? ce.nativeEvent : ce,
        pe = Yi(fr.escapeKey, de);
      g.setOpen(!1, pe), pe.isCanceled || ce.preventDefault(), !M && !pe.isPropagationAllowed && ce.stopPropagation();
    }),
    ie = Hr(() => {
      x.current.insideReactTree = !0, V.start(0, K);
    }),
    W = Hr(ce => {
      if (!_ || !a || ce.button !== 0) return;
      const de = Mf(ce.nativeEvent);
      Fa(g.select("floatingElement"), de) && (j.current || (j.current = !0, L.current = !1));
    }),
    oe = Hr(ce => {
      !_ || !a || (ce.defaultPrevented || ce.nativeEvent.defaultPrevented) && j.current && (L.current = !0);
    });
  S4.useEffect(() => {
    function ce(de) {
      de.open || (B.current = !1);
    }
    return i(ce, "handleOpenChange"), C.on("openchange", ce), () => {
      C.off("openchange", ce);
    };
  }, [C]), S4.useEffect(() => {
    if (!_ || !a) return _ || (B.current = !1), K;
    x.current.__escapeKeyBubbles = M, x.current.__outsidePressBubbles = P;
    const ce = new T$(),
      de = new T$(),
      pe = wc(k);
    function ye() {
      ce.clear(), F.current = !0;
    }
    i(ye, "handleCompositionStart");
    function ue() {
      ce.start(tf.engine.webkit ? 5 : 0, () => {
        F.current = !1;
      });
    }
    i(ue, "handleCompositionEnd");
    function ge() {
      z.current = !0, de.start(0, () => {
        z.current = !1;
      });
    }
    i(ge, "suppressImmediateOutsideClickAfterPreventedStart");
    function we() {
      j.current = !1, L.current = !1;
    }
    i(we, "resetPressStartState");
    function Ce() {
      const Me = q.current,
        We = Me === "pen" || !Me ? "mouse" : Me,
        re = R(),
        Je = typeof re == "function" ? re() : re;
      return typeof Je == "string" ? Je : Je[We];
    }
    i(Ce, "getOutsidePressEvent");
    function Ae(Me) {
      const We = Ce();
      return We === "intentional" && Me.type !== "click" || We === "sloppy" && Me.type === "click";
    }
    i(Ae, "shouldIgnoreEvent");
    function Se(Me) {
      const We = x.current.floatingContext?.nodeId,
        re = E && P$(E.nodesRef.current, We).some(Je => LLe(Me, Je.context?.elements.floating));
      return J(Me) || re;
    }
    i(Se, "isEventWithinFloatingTree");
    function je(Me) {
      if (Ae(Me)) {
        Me.type !== "click" && !J(Me) && (de.clear(), z.current = !1), K();
        return;
      }
      if (x.current.insideReactTree) {
        K();
        return;
      }
      const We = Mf(Me),
        re = `[${DQ("inert")}]`,
        Je = Bo(We) ? We.getRootNode() : null,
        rt = Array.from((DT(Je) ? Je : wc(g.select("floatingElement"))).querySelectorAll(re)),
        lt = g.context.triggerElements;
      if (We && (lt.hasElement(We) || lt.hasMatchingElement(ze => Fa(ze, We)))) return;
      let Fe = Bo(We) ? We : null;
      for (; Fe && !Y_(Fe);) {
        const ze = n3(Fe);
        if (Y_(ze) || !Bo(ze)) break;
        Fe = ze;
      }
      if (!(rt.length && Bo(We) && !ONr(We) && !Fa(We, g.select("floatingElement")) && rt.every(ze => !Fa(Fe, ze)))) {
        if (bc(We) && !("touches" in Me)) {
          const ze = Y_(We),
            Re = _0(We),
            vt = /auto|scroll/,
            Rt = ze || vt.test(Re.overflowX),
            ht = ze || vt.test(Re.overflowY),
            wt = Rt && We.clientWidth > 0 && We.scrollWidth > We.clientWidth,
            dn = ht && We.clientHeight > 0 && We.scrollHeight > We.clientHeight,
            Vt = Re.direction === "rtl",
            bn = dn && (Vt ? Me.offsetX <= We.offsetWidth - We.clientWidth : Me.offsetX > We.clientWidth),
            St = wt && Me.offsetY > We.clientHeight;
          if (bn || St) return;
        }
        if (!Se(Me)) {
          if (Ce() === "intentional") {
            if (Me.detail !== 0 && !fbe(Me) && !B.current) return;
            if (z.current) {
              de.clear(), z.current = !1;
              return;
            }
          }
          typeof $ == "function" && !$(Me) || X("__outsidePressBubbles") || (g.setOpen(!1, Yi(fr.outsidePress, Me)), K());
        }
      }
    }
    i(je, "closeOnPressOutside");
    function He(Me) {
      Ce() !== "sloppy" || Me.pointerType === "touch" || !g.select("open") || !a || J(Me) || je(Me);
    }
    i(He, "handlePointerDown");
    function Ue(Me) {
      if (Ce() !== "sloppy" || !g.select("open") || !a || J(Me)) return;
      const We = Me.touches[0];
      We && (H.current = {
        startTime: Date.now(),
        startX: We.clientX,
        startY: We.clientY,
        dismissOnTouchEnd: !1,
        dismissOnMouseDown: !0
      }, Z.start(1e3, () => {
        H.current && (H.current.dismissOnTouchEnd = !1, H.current.dismissOnMouseDown = !1);
      }));
    }
    i(Ue, "handleTouchStart");
    function et(Me, We) {
      const re = Mf(Me);
      if (!re) return;
      const Je = Vc(re, Me.type, () => {
        We(Me), Je();
      });
    }
    i(et, "addTargetEventListenerOnce");
    function ut(Me) {
      q.current = "touch", et(Me, Ue);
    }
    i(ut, "handleTouchStartCapture");
    function nt(Me) {
      Z.clear(), Me.type === "pointerdown" && (Me.button === 0 && (B.current = !0), q.current = Me.pointerType), !(Me.type === "mousedown" && H.current && !H.current.dismissOnMouseDown) && et(Me, We => {
        We.type === "pointerdown" ? He(We) : je(We);
      });
    }
    i(nt, "closeOnPressOutsideCapture");
    function Ve(Me) {
      if (Me.type === "pointercancel" && (B.current = !1), !j.current) return;
      const We = L.current;
      if (we(), Ce() === "intentional") {
        if (Me.type === "pointercancel") {
          We && ge();
          return;
        }
        if (!Se(Me)) {
          if (We) {
            ge();
            return;
          }
          typeof $ == "function" && !$(Me) || (de.clear(), z.current = !0, K());
        }
      }
    }
    i(Ve, "handlePressEndCapture");
    function Ie(Me) {
      if (Ce() !== "sloppy" || !H.current || J(Me)) return;
      const We = Me.touches[0];
      if (!We) return;
      const re = Math.abs(We.clientX - H.current.startX),
        Je = Math.abs(We.clientY - H.current.startY),
        rt = Math.sqrt(re * re + Je * Je);
      rt > 5 && (H.current.dismissOnTouchEnd = !0), rt > 10 && (je(Me), Z.clear(), H.current = null);
    }
    i(Ie, "handleTouchMove");
    function De(Me) {
      et(Me, Ie);
    }
    i(De, "handleTouchMoveCapture");
    function Ze(Me) {
      Ce() !== "sloppy" || !H.current || J(Me) || (H.current.dismissOnTouchEnd && je(Me), Z.clear(), H.current = null);
    }
    i(Ze, "handleTouchEnd");
    function Ge(Me) {
      et(Me, Ze);
    }
    i(Ge, "handleTouchEndCapture");
    const at = UC(s && UC(Vc(pe, "keydown", ne), Vc(pe, "compositionstart", ye), Vc(pe, "compositionend", ue)), I && UC(Vc(pe, "click", nt, !0), Vc(pe, "pointerdown", nt, !0), Vc(pe, "pointerup", Ve, !0), Vc(pe, "pointercancel", Ve, !0), Vc(pe, "mousedown", nt, !0), Vc(pe, "mouseup", Ve, !0), Vc(pe, "touchstart", ut, {
      capture: !0,
      passive: !0
    }), Vc(pe, "touchmove", De, {
      capture: !0,
      passive: !0
    }), Vc(pe, "touchend", Ge, {
      capture: !0,
      passive: !0
    })));
    return () => {
      at(), ce.clear(), de.clear(), we(), z.current = !1, K();
    };
  }, [x, k, s, I, $, _, a, M, P, ne, K, R, X, J, E, g, Z]);
  const le = S4.useMemo(() => ({
      onKeyDown: ne,
      onPointerDown: te,
      onClick: te
    }), [ne, te]),
    Q = S4.useMemo(() => ({
      onKeyDown: ne,
      onPointerDown: oe,
      onMouseDown: oe,
      onClickCapture: ie,
      onMouseDownCapture(ce) {
        ie(), W(ce);
      },
      onPointerDownCapture(ce) {
        ie(), W(ce);
      },
      onMouseUpCapture: ie,
      onTouchEndCapture: ie,
      onTouchMoveCapture: ie
    }), [ne, ie, W, oe]);
  return S4.useMemo(() => a ? {
    reference: le,
    floating: Q,
    trigger: le
  } : {}, [a, le, Q]);
}
i(OQ, "useDismiss"), Co(), RIe(), ou(), ou(), qY(), Co(), b1(), ou();
function Cbe(r, e, a, s) {
  return {
    left: r,
    top: e,
    right: a,
    bottom: s,
    x: r,
    y: e,
    width: a - r,
    height: s - e
  };
}
i(Cbe, "createRect");
function vRr(r) {
  return {
    left: r.left,
    top: r.top,
    right: r.right,
    bottom: r.bottom,
    width: r.width,
    height: r.height
  };
}
i(vRr, "copyRect");
function gHt(r) {
  const e = [];
  let a,
    s = Number.POSITIVE_INFINITY,
    l = Number.POSITIVE_INFINITY,
    u = Number.NEGATIVE_INFINITY,
    p = Number.NEGATIVE_INFINITY;
  for (const m of Array.from(r).sort((b, g) => b.top - g.top)) {
    if (s = Math.min(s, m.left), l = Math.min(l, m.top), u = Math.max(u, m.right), p = Math.max(p, m.bottom), !a || m.top - a.top > a.height / 2) e.push(vRr(m));else {
      const b = e[e.length - 1];
      b.left = Math.min(b.left, m.left), b.right = Math.max(b.right, m.right), b.bottom = Math.max(b.bottom, m.bottom), b.width = b.right - b.left, b.height = b.bottom - b.top;
    }
    a = m;
  }
  return {
    lines: e,
    fallback: Cbe(s, l, u, p)
  };
}
i(gHt, "getLineRects");
function bHt(r, e, a) {
  return r.findIndex(s => e > s.left - 2 && e < s.right + 2 && a > s.top - 2 && a < s.bottom + 2);
}
i(bHt, "findLineIndex");
function yHt(r) {
  return Cbe(r.left, r.top, r.right, r.bottom);
}
i(yHt, "createClientRect");
function kRr(r, e, a) {
  const {
    lines: s
  } = gHt(r.getClientRects());
  if (s.length < 2) return;
  const l = bHt(s, e, a);
  return {
    x: e,
    y: a,
    lineIndex: l === -1 ? void 0 : l,
    element: r
  };
}
i(kRr, "getInlineRectCoords");
function xRr(r, e, a) {
  const {
    lines: s,
    fallback: l
  } = gHt(r.getClientRects());
  if (s.length < 2) return null;
  const u = a?.x,
    p = a?.y,
    m = e[0];
  if (a?.lineIndex != null && s[a.lineIndex]) return yHt(s[a.lineIndex]);
  if (u != null && p != null) {
    const E = bHt(s, u, p);
    if (E !== -1) return yHt(s[E]);
  }
  if (s.length === 2 && s[0].left > s[1].right && u != null && p != null) return l;
  if (m === "t" || m === "b") {
    const E = s[0],
      A = s[s.length - 1],
      $ = m === "t" ? E : A;
    return Cbe($.left, E.top, $.right, A.bottom);
  }
  const b = m === "l";
  let g = s[0].left,
    _ = s[0].right,
    k = b ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY,
    x = s[0],
    C = s[0];
  for (const E of s) {
    g = Math.min(g, E.left), _ = Math.max(_, E.right);
    const A = b ? E.left : E.right;
    b && A < k || !b && A > k ? (k = A, x = E, C = E) : A === k && (C = E);
  }
  return Cbe(g, x.top, _, C.bottom);
}
i(xRr, "getInlineReferenceRect");
function CRr(r) {
  return "contextElement" in r && r.contextElement ? r.contextElement : Bo(r) ? r : void 0;
}
i(CRr, "getContextElement");
function SRr(r, e) {
  function a(l) {
    wHt(r, l.currentTarget, l.clientX, l.clientY);
  }
  i(a, "updateCoords");
  function s(l) {
    e || a(l);
  }
  return i(s, "updateCoordsIfClosed"), {
    onFocus() {
      r.current = void 0;
    },
    onMouseEnter: s,
    onMouseMove: s
  };
}
i(SRr, "getInlineRectTriggerProps");
function wHt(r, e, a, s) {
  const l = kRr(e, a, s);
  return r.current = l, l;
}
i(wHt, "updateInlineRectCoords");