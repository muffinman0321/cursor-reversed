function _hS(e) {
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
    A = j0(() => x.current.floatingContext?.nodeId),
    M = r === !1,
    D = Qsm(y) && M,
    L = oce(r),
    O = oce(s),
    F = oce(l),
    H = oce(b),
    B = mtn(g),
    G = jom(),
    j = gme.useRef(!1),
    q = gme.useRef(!1),
    z = gme.useRef(!1),
    Y = gme.useRef(null),
    Z = gme.useRef(""),
    X = gme.useRef(""),
    K = gme.useRef(null),
    Q = gme.useRef(null),
    te = Mwr(K, p, G?.beforeInsideRef),
    ee = Mwr(Q, G?.afterInsideRef),
    ne = atn(),
    oe = atn(),
    ce = QVn(),
    le = G != null,
    ue = Jsm(w),
    de = j0((me = ue) => me ? JVn(me) : []),
    pe = j0(() => f?.().filter(me => me != null) ?? []);
  gme.useEffect(() => {
    if (i || !a) return;
    function me(ye) {
      ye.key === "Tab" && tC(ue, ZWe(xL(ue))) && de().length === 0 && !D && QlS(ye);
    }
    const Ce = xL(ue);
    return fE(Ce, "keydown", me);
  }, [i, ue, a, D, de]), gme.useEffect(() => {
    if (i || !b) return;
    const me = xL(ue);
    function Ce() {
      z.current = !1;
    }
    function ye(Re) {
      const Ne = JIe(Re),
        Ke = pe(),
        qe = tC(w, Ne) || tC(y, Ne) || tC(G?.portalNode, Ne) || Ke.some(je => je === Ne || tC(je, Ne));
      z.current = !qe, X.current = Re.pointerType || "keyboard", Ne?.closest(`[${Wom}]`) && (q.current = !0, oe.start(0, () => {
        q.current = !1;
      }));
    }
    function ke() {
      X.current = "keyboard";
    }
    return QWe(fE(me, "pointerdown", ye, !0), fE(me, "pointerup", Ce, !0), fE(me, "pointercancel", Ce, !0), fE(me, "keydown", ke, !0), Ce);
  }, [i, w, y, ue, b, G, oe, pe]), gme.useEffect(() => {
    if (i || !c) return;
    const me = xL(ue);
    function Ce() {
      q.current = !0, oe.start(0, () => {
        q.current = !1;
      });
    }
    function ye(Ke) {
      const qe = JIe(Ke);
      Mla(qe) && (Y.current = qe);
    }
    function ke(Ke) {
      const qe = Ke.relatedTarget,
        je = Ke.currentTarget,
        it = JIe(Ke);
      a && qe == null && it != null && tC(w, it) && Xom(it), queueMicrotask(() => {
        const Ge = A(),
          Xe = v.context.triggerElements,
          Be = pe(),
          dt = qe?.hasAttribute(Fwr("focus-guard")) && [K.current, Q.current, G?.beforeInsideRef.current, G?.afterInsideRef.current, G?.beforeOutsideRef.current, G?.afterOutsideRef.current, iGe(h), iGe(u)].includes(qe),
          et = !(tC(y, qe) || tC(w, qe) || tC(qe, w) || tC(G?.portalNode, qe) || Be.some(Qe => Qe === qe || tC(Qe, qe)) || Xe.hasMatchingElement(Qe => tC(Qe, qe)) || dt || B && (Tat(B.nodesRef.current, Ge).find(Qe => tC(Qe.context?.elements.floating, qe) || tC(Qe.context?.elements.domReference, qe)) || wom(B.nodesRef.current, Ge).find(Qe => [Qe.context?.elements.floating, Jsm(Qe.context?.elements.floating)].includes(qe) || Qe.context?.elements.domReference === qe)));
        if (je === y && ue && Qom(ue), o && je !== y && !dom(it) && ZWe(me) === me.body) {
          if (QF(ue) && (ue.focus(), o === "popup")) {
            ce.request(() => {
              ue.focus();
            });
            return;
          }
          const Qe = de(),
            lt = Y.current,
            xe = (lt && Qe.includes(lt) ? lt : null) || Qe[Qe.length - 1] || ue;
          QF(xe) && xe.focus();
        }
        if (x.current.insideReactTree) {
          x.current.insideReactTree = !1;
          return;
        }
        (D || !a) && qe && et && !q.current && (D || qe !== Zom()) && (j.current = !0, v.setOpen(!1, q4(gE.focusOut, Ke)));
      });
    }
    function Re() {
      z.current || (x.current.insideReactTree = !0, ne.start(0, () => {
        x.current.insideReactTree = !1;
      }));
    }
    const Ne = QF(y) ? y : null;
    if (!(!w && !Ne)) return QWe(Ne && fE(Ne, "focusout", ke), Ne && fE(Ne, "pointerdown", Ce), w && fE(w, "focusin", ye), w && fE(w, "focusout", ke), w && G && fE(w, "focusout", Re, !0));
  }, [i, y, w, ue, a, B, G, v, c, o, de, D, A, x, ne, oe, ce, u, h, pe]), gme.useEffect(() => {
    if (i || !w || !b) return;
    const me = Array.from(G?.portalNode?.querySelectorAll(`[${Fwr("portal")}]`) || []),
      ye = (B ? wom(B.nodesRef.current, A()) : []).find(je => Qsm(je.context?.elements.domReference || null))?.context?.elements.domReference,
      Re = [...[w, ...me, K.current, Q.current, G?.beforeOutsideRef.current, G?.afterOutsideRef.current, ...pe()], ye, iGe(h), iGe(u), D ? y : null].filter(je => je != null),
      Ne = Aom(Re, {
        ariaHidden: a || D,
        mark: !1
      }),
      Ke = [w, ...me].filter(je => je != null),
      qe = Aom(Ke);
    return () => {
      qe(), Ne();
    };
  }, [b, i, y, w, a, G, D, B, A, u, h, pe]), nk(() => {
    if (!b || i || !QF(ue)) return;
    Z.current = "", X.current = "";
    const me = xL(ue),
      Ce = ZWe(me);
    queueMicrotask(() => {
      const ye = L.current,
        ke = typeof ye == "function" ? ye(F.current || "") : ye;
      if (ke === void 0 || ke === !1 || tC(ue, Ce)) return;
      let Ne = null;
      const Ke = () => (Ne == null && (Ne = de(ue)), Ne[0] || ue);
      let qe;
      ke === !0 || ke === null ? qe = Ke() : qe = iGe(ke), qe = qe || Ke();
      const je = tC(ue, ZWe(me));
      Pla(qe, {
        preventScroll: qe === ue,
        shouldFocus() {
          if (!H.current) return !1;
          if (je) return !0;
          const it = ZWe(me);
          return !(it !== qe && tC(ue, it));
        }
      });
    });
  }, [i, b, ue, de, L, F, H]), nk(() => {
    if (i || !ue) return;
    const me = xL(ue),
      Ce = ZWe(me),
      ye = F.current == null;
    Xom(Ce);
    function ke(Ne) {
      if (Ne.open || (Z.current = fhS(Ne.nativeEvent, X.current)), Ne.reason === gE.triggerHover && Ne.nativeEvent.type === "mouseleave" && (j.current = !0), Ne.reason === gE.outsidePress) if (Ne.nested) j.current = !1;else if (Wsm(Ne.nativeEvent) || Gsm(Ne.nativeEvent)) j.current = !1;else {
        let Ke = !1;
        xL(ue).createElement("div").focus({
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
        it = Ce?.isConnected && Kz(Ce) !== "body" ? Ce : null;
      let Ge = ye ? it || je : je || it;
      return Ge || (Ge = Zom() || null), typeof qe == "boolean" ? Ge : iGe(qe) || Ge || null;
    }
    return () => {
      E.off("openchange", ke);
      const Ne = ZWe(me),
        Ke = pe(),
        qe = tC(w, Ne) || Ke.some(Xe => Xe === Ne || tC(Xe, Ne)) || B && Tat(B.nodesRef.current, A(), !1).some(Xe => tC(Xe.context?.elements.floating, Ne)),
        je = O.current,
        it = Z.current,
        Ge = Re(it);
      queueMicrotask(() => {
        const Xe = vhS(Ge),
          Be = typeof je != "boolean";
        if (je && !j.current && QF(Xe) && (!(!Be && Xe !== Ne && Ne !== me.body) || qe)) {
          const dt = {
            preventScroll: !0
          };
          it === "keyboard" && (dt.focusVisible = !0), Xe.focus(dt);
        }
        j.current = !1;
      });
    };
  }, [i, w, ue, O, F, E, B, y, A, pe]), nk(() => {
    if (!PSe.engine.webkit || b || !w) return;
    const me = ZWe(xL(w));
    !QF(me) || !kla(me) || tC(w, me) && me.blur();
  }, [b, w]), nk(() => {
    if (!(i || !G)) return G.setFocusManagerState({
      modal: a,
      closeOnFocusOut: c,
      open: b,
      onOpenChange: v.setOpen,
      domReference: y
    }), () => {
      G.setFocusManagerState(null);
    };
  }, [i, G, a, b, v, c, y]), nk(() => {
    if (!(i || !ue)) return Qom(ue), () => {
      queueMicrotask(zla);
    };
  }, [i, ue]);
  const fe = !i && (a ? !D : !0) && (le || a);
  return ghS(gme.Fragment, {
    children: [fe && Kom(UAt, {
      "data-type": "inside",
      ref: te,
      onFocus: me => {
        if (a) {
          const Ce = de();
          Pla(Ce[Ce.length - 1]);
        } else G?.portalNode && (j.current = !1, ptn(me, G.portalNode) ? Dla(y)?.focus() : iGe(h ?? G.beforeOutsideRef)?.focus());
      }
    }), n, fe && Kom(UAt, {
      "data-type": "inside",
      ref: ee,
      onFocus: me => {
        a ? Pla(de()[0]) : G?.portalNode && (c && (j.current = !0), ptn(me, G.portalNode) ? yom(y)?.focus() : iGe(u ?? G.afterOutsideRef)?.focus());
      }
    })]
  });
}
I();
import * as Kla from "./react-runtime/react/esm-index-production.js";
function bhS(e, t = {}) {
  const {
      enabled: n = !0,
      event: i = "click",
      toggle: r = !0,
      ignoreMouse: s = !1,
      stickIfOpen: o = !0,
      touchOpenDelay: a = 0,
      reason: c = gE.triggerPress
    } = t,
    l = "rootStore" in e ? e.rootStore : e,
    u = l.context.dataRef,
    h = Kla.useRef(void 0),
    p = QVn(),
    g = atn(),
    f = Kla.useMemo(() => {
      function v(y, w, E, x) {
        const A = q4(c, w, E);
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
          h.current = ltn(y.pointerType, !0) && Gsm(y.nativeEvent) ? "virtual" : y.pointerType;
        },
        onMouseDown(y) {
          const w = h.current,
            E = y.nativeEvent,
            x = l.select("open");
          if (y.button !== 0 || i === "click" || ltn(w, !0) && s) return;
          const A = b(x, y.currentTarget, L => L === "click" || L === "mousedown"),
            M = JIe(E);
          if (kla(M)) {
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
          if (ltn(w, !0) && s) return;
          const E = l.select("open"),
            x = b(E, y.currentTarget, A => A === "click" || A === "mousedown" || A === "keydown" || A === "keyup");
          v(x, y.nativeEvent, y.currentTarget, w);
        },
        onKeyDown() {
          h.current = void 0;
        }
      };
    }, [u, i, s, c, l, o, r, p, g, a]);
  return Kla.useMemo(() => n ? {
    reference: f
  } : IQ, [n, f]);
}
I();
import * as NSe from "./react-runtime/react/esm-index-production.js";
function yhS() {
  return !1;
}
function ShS(e) {
  return {
    escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
    outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
  };
}
function khS(e, t = {}) {
  const {
      enabled: n = !0,
      escapeKey: i = !0,
      outsidePress: r = !0,
      outsidePressEvent: s = "sloppy",
      referencePress: o = yhS,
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
    f = mtn(c),
    v = j0(typeof r == "function" ? r : () => !1),
    b = typeof r == "function" ? v : r,
    y = b !== !1,
    w = j0(() => s),
    {
      escapeKey: E,
      outsidePress: x
    } = ShS(a),
    A = NSe.useRef(!1),
    M = NSe.useRef(!1),
    D = NSe.useRef(!1),
    L = NSe.useRef(!1),
    O = NSe.useRef(!1),
    F = NSe.useRef(""),
    H = NSe.useRef(null),
    B = atn(),
    G = atn(),
    j = j0(() => {
      G.clear(), p.current.insideReactTree = !1;
    }),
    q = j0(ne => {
      const oe = p.current.floatingContext?.nodeId;
      return (f ? Tat(f.nodesRef.current, oe) : []).some(le => le.context?.open && !le.context.dataRef.current[ne]);
    }),
    z = j0(ne => Sla(ne, l.select("floatingElement")) || Sla(ne, l.select("domReferenceElement"))),
    Y = j0(ne => {
      o() && l.setOpen(!1, q4(gE.triggerPress, ne.nativeEvent));
    }),
    Z = j0(ne => {
      if (!u || !n || !i || ne.key !== "Escape" || O.current || !E && q("__escapeKeyBubbles")) return;
      const oe = JlS(ne) ? ne.nativeEvent : ne,
        ce = q4(gE.escapeKey, oe);
      l.setOpen(!1, ce), ce.isCanceled || ne.preventDefault(), !E && !ce.isPropagationAllowed && ne.stopPropagation();
    }),
    X = j0(() => {
      p.current.insideReactTree = !0, G.start(0, j);
    }),
    K = j0(ne => {
      if (!u || !n || ne.button !== 0) return;
      const oe = JIe(ne.nativeEvent);
      tC(l.select("floatingElement"), oe) && (A.current || (A.current = !0, M.current = !1));
    }),
    Q = j0(ne => {
      !u || !n || (ne.defaultPrevented || ne.nativeEvent.defaultPrevented) && A.current && (M.current = !0);
    });
  NSe.useEffect(() => {
    function ne(oe) {
      oe.open || (L.current = !1);
    }
    return g.on("openchange", ne), () => {
      g.off("openchange", ne);
    };
  }, [g]), NSe.useEffect(() => {
    if (!u || !n) return u || (L.current = !1), j;
    p.current.__escapeKeyBubbles = E, p.current.__outsidePressBubbles = x;
    const ne = new YWe(),
      oe = new YWe(),
      ce = xL(h);
    function le() {
      ne.clear(), O.current = !0;
    }
    function ue() {
      ne.start(PSe.engine.webkit ? 5 : 0, () => {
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
        lt = f && Tat(f.nodesRef.current, Qe).some(xe => Sla(et, xe.context?.elements.floating));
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
      const Qe = JIe(et),
        lt = `[${Fwr("inert")}]`,
        xe = jA(Qe) ? Qe.getRootNode() : null,
        rt = Array.from((utn(xe) ? xe : xL(l.select("floatingElement"))).querySelectorAll(lt)),
        Ue = l.context.triggerElements;
      if (Qe && (Ue.hasElement(Qe) || Ue.hasMatchingElement(at => tC(at, Qe)))) return;
      let mt = jA(Qe) ? Qe : null;
      for (; mt && !kat(mt);) {
        const at = wat(mt);
        if (kat(at) || !jA(at)) break;
        mt = at;
      }
      if (!(rt.length && jA(Qe) && !buS(Qe) && !tC(Qe, l.select("floatingElement")) && rt.every(at => !tC(mt, at)))) {
        if (QF(Qe) && !("touches" in et)) {
          const at = kat(Qe),
            Je = sce(Qe),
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
            if (et.detail !== 0 && !Wsm(et) && !L.current) return;
            if (D.current) {
              oe.clear(), D.current = !1;
              return;
            }
          }
          typeof b == "function" && !b(et) || q("__outsidePressBubbles") || (l.setOpen(!1, q4(gE.outsidePress, et)), j());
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
      const lt = JIe(et);
      if (!lt) return;
      const xe = fE(lt, et.type, () => {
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
    const dt = QWe(i && QWe(fE(ce, "keydown", Z), fE(ce, "compositionstart", le), fE(ce, "compositionend", ue)), y && QWe(fE(ce, "click", qe, !0), fE(ce, "pointerdown", qe, !0), fE(ce, "pointerup", je, !0), fE(ce, "pointercancel", je, !0), fE(ce, "mousedown", qe, !0), fE(ce, "mouseup", je, !0), fE(ce, "touchstart", Ke, {
      capture: !0,
      passive: !0
    }), fE(ce, "touchmove", Ge, {
      capture: !0,
      passive: !0
    }), fE(ce, "touchend", Be, {
      capture: !0,
      passive: !0
    })));
    return () => {
      dt(), ne.clear(), oe.clear(), pe(), D.current = !1, j();
    };
  }, [p, h, i, y, b, u, n, E, x, Z, j, w, q, z, f, l, B]);
  const te = NSe.useMemo(() => ({
      onKeyDown: Z,
      onPointerDown: Y,
      onClick: Y
    }), [Z, Y]),
    ee = NSe.useMemo(() => ({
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
  return NSe.useMemo(() => n ? {
    reference: te,
    floating: ee,
    trigger: te
  } : {}, [n, te, ee]);
}
I();
import * as OSe from "./react-runtime/react/esm-index-production.js";
I(), I(), I();
function Jom(e, t, n) {
  let {
    reference: i,
    floating: r
  } = e;
  const s = LSe(t),
    o = Ila(t),
    a = Ela(o),
    c = fme(t),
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
  const f = nGe(t);
  return f && (g[o] += p * (f === "end" ? 1 : -1) * (n && l ? -1 : 1)), g;
}
async function whS(e, t) {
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
    } = Cat(t, e),
    f = uom(g),
    b = a[p ? h === "floating" ? "reference" : "floating" : h],
    y = Owr(await s.getClippingRect({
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
    A = Owr(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var ChS = 50,
  ThS = async (e, t, n) => {
    const {
        placement: i = "bottom",
        strategy: r = "absolute",
        middleware: s = [],
        platform: o
      } = n,
      a = o.detectOverflow ? o : {
        ...o,
        detectOverflow: whS
      },
      c = await (o.isRTL == null ? void 0 : o.isRTL(t));
    let l = await o.getElementRects({
        reference: e,
        floating: t,
        strategy: r
      }),
      {
        x: u,
        y: h
      } = Jom(l, i, c),
      p = i,
      g = 0;
    const f = {};
    for (let v = 0; v < s.length; v++) {
      const b = s[v];
      if (!b) continue;
      const {
          name: y,
          fn: w
        } = b,
        {
          x: E,
          y: x,
          data: A,
          reset: M
        } = await w({
          x: u,
          y: h,
          initialPlacement: i,
          placement: p,
          strategy: r,
          middlewareData: f,
          rects: l,
          platform: a,
          elements: {
            reference: e,
            floating: t
          }
        });
      u = E ?? u, h = x ?? h, f[y] = {
        ...f[y],
        ...A
      }, M && g < ChS && (g++, typeof M == "object" && (M.placement && (p = M.placement), M.rects && (l = M.rects === !0 ? await o.getElementRects({
        reference: e,
        floating: t,
        strategy: r
      }) : M.rects), {
        x: u,
        y: h
      } = Jom(l, p, c)), v = -1);
    }
    return {
      x: u,
      y: h,
      placement: p,
      strategy: r,
      middlewareData: f
    };
  },
  EhS = function (e) {
    return e === void 0 && (e = {}), {
      name: "flip",
      options: e,
      async fn(t) {
        var n, i;
        const {
            placement: r,
            middlewareData: s,
            rects: o,
            initialPlacement: a,
            platform: c,
            elements: l
          } = t,
          {
            mainAxis: u = !0,
            crossAxis: h = !0,
            fallbackPlacements: p,
            fallbackStrategy: g = "bestFit",
            fallbackAxisSideDirection: f = "none",
            flipAlignment: v = !0,
            ...b
          } = Cat(e, t);
        if ((n = s.arrow) != null && n.alignmentOffset) return {};
        const y = fme(r),
          w = LSe(a),
          E = fme(a) === a,
          x = await (c.isRTL == null ? void 0 : c.isRTL(l.floating)),
          A = p || (E || !v ? [Nwr(a)] : vdS(a)),
          M = f !== "none";
        !p && M && A.push(...SdS(a, v, f, x));
        const D = [a, ...A],
          L = await c.detectOverflow(t, b),
          O = [];
        let F = ((i = s.flip) == null ? void 0 : i.overflows) || [];
        if (u && O.push(L[y]), h) {
          const j = fdS(r, o, x);
          O.push(L[j[0]], L[j[1]]);
        }
        if (F = [...F, {
          placement: r,
          overflows: O
        }], !O.every(j => j <= 0)) {
          var H, B;
          const j = (((H = s.flip) == null ? void 0 : H.index) || 0) + 1,
            q = D[j];
          if (q && (!(h === "alignment" ? w !== LSe(q) : !1) || F.every(Z => LSe(Z.placement) === w ? Z.overflows[0] > 0 : !0))) return {
            data: {
              index: j,
              overflows: F
            },
            reset: {
              placement: q
            }
          };
          let z = (B = F.filter(Y => Y.overflows[0] <= 0).sort((Y, Z) => Y.overflows[1] - Z.overflows[1])[0]) == null ? void 0 : B.placement;
          if (!z) switch (g) {
            case "bestFit":
              {
                var G;
                const Y = (G = F.filter(Z => {
                  if (M) {
                    const X = LSe(Z.placement);
                    return X === w || X === "y";
                  }
                  return !0;
                }).map(Z => [Z.placement, Z.overflows.filter(X => X > 0).reduce((X, K) => X + K, 0)]).sort((Z, X) => Z[1] - X[1])[0]) == null ? void 0 : G[0];
                Y && (z = Y);
                break;
              }
            case "initialPlacement":
              z = a;
              break;
          }
          if (r !== z) return {
            reset: {
              placement: z
            }
          };
        }
        return {};
      }
    };
  },
  eam = new Set(["left", "top"]);
async function IhS(e, t) {
  const {
      placement: n,
      platform: i,
      elements: r
    } = e,
    s = await (i.isRTL == null ? void 0 : i.isRTL(r.floating)),
    o = fme(n),
    a = nGe(n),
    c = LSe(n) === "y",
    l = eam.has(o) ? -1 : 1,
    u = s && c ? -1 : 1,
    h = Cat(t, e);
  let {
    mainAxis: p,
    crossAxis: g,
    alignmentAxis: f
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return a && typeof f == "number" && (g = a === "end" ? f * -1 : f), c ? {
    x: g * u,
    y: p * l
  } : {
    x: p * l,
    y: g * u
  };
}
var xhS = function (e) {
    return e === void 0 && (e = 0), {
      name: "offset",
      options: e,
      async fn(t) {
        var n, i;
        const {
            x: r,
            y: s,
            placement: o,
            middlewareData: a
          } = t,
          c = await IhS(t, e);
        return o === ((n = a.offset) == null ? void 0 : n.placement) && (i = a.arrow) != null && i.alignmentOffset ? {} : {
          x: r + c.x,
          y: s + c.y,
          data: {
            ...c,
            placement: o
          }
        };
      }
    };
  },
  AhS = function (e) {
    return e === void 0 && (e = {}), {
      name: "shift",
      options: e,
      async fn(t) {
        const {
            x: n,
            y: i,
            placement: r,
            platform: s
          } = t,
          {
            mainAxis: o = !0,
            crossAxis: a = !1,
            limiter: c = {
              fn: w => {
                let {
                  x: E,
                  y: x
                } = w;
                return {
                  x: E,
                  y: x
                };
              }
            },
            ...l
          } = Cat(e, t),
          u = {
            x: n,
            y: i
          },
          h = await s.detectOverflow(t, l),
          p = LSe(r),
          g = Tla(p);
        let f = u[g],
          v = u[p];
        const b = (w, E) => aom(E + h[w === "y" ? "top" : "left"], E, E - h[w === "y" ? "bottom" : "right"]);
        o && (f = b(g, f)), a && (v = b(p, v));
        const y = c.fn({
          ...t,
          [g]: f,
          [p]: v
        });
        return {
          ...y,
          data: {
            x: y.x - n,
            y: y.y - i,
            enabled: {
              [g]: o,
              [p]: a
            }
          }
        };
      }
    };
  },
  RhS = function (e) {
    return e === void 0 && (e = {}), {
      options: e,
      fn(t) {
        var n, i;
        const {
            x: r,
            y: s,
            placement: o,
            rects: a,
            middlewareData: c
          } = t,
          {
            offset: l = 0,
            mainAxis: u = !0,
            crossAxis: h = !0
          } = Cat(e, t),
          p = {
            x: r,
            y: s
          },
          g = LSe(o),
          f = Tla(g);
        let v = p[f],
          b = p[g];
        const y = Cat(l, t),
          w = typeof y == "number" ? {
            mainAxis: y,
            crossAxis: 0
          } : {
            mainAxis: (n = y.mainAxis) != null ? n : 0,
            crossAxis: (i = y.crossAxis) != null ? i : 0
          };
        if (u) {
          const A = f === "y" ? "height" : "width",
            M = a.reference[f] - a.floating[A] + w.mainAxis,
            D = a.reference[f] + a.reference[A] - w.mainAxis;
          v < M ? v = M : v > D && (v = D);
        }
        if (h) {
          var E, x;
          const A = f === "y" ? "width" : "height",
            M = eam.has(fme(o)),
            D = a.reference[g] - a.floating[A] + (M && ((E = c.offset) == null ? void 0 : E[g]) || 0) + (M ? 0 : w.crossAxis),
            L = a.reference[g] + a.reference[A] + (M ? 0 : ((x = c.offset) == null ? void 0 : x[g]) || 0) - (M ? w.crossAxis : 0);
          b < D ? b = D : b > L && (b = L);
        }
        return {
          [f]: v,
          [g]: b
        };
      }
    };
  },
  MhS = function (e) {
    return e === void 0 && (e = {}), {
      name: "size",
      options: e,
      async fn(t) {
        const {
            placement: n,
            rects: i,
            platform: r,
            elements: s
          } = t,
          {
            apply: o = () => {},
            ...a
          } = Cat(e, t),
          c = await r.detectOverflow(t, a),
          l = fme(n),
          u = nGe(n),
          h = LSe(n) === "y",
          {
            width: p,
            height: g
          } = i.floating;
        let f, v;
        l === "top" || l === "bottom" ? (f = l, v = u === ((await (r.isRTL == null ? void 0 : r.isRTL(s.floating))) ? "start" : "end") ? "left" : "right") : (v = l, f = u === "end" ? "top" : "bottom");
        const b = g - c.top - c.bottom,
          y = p - c.left - c.right,
          w = dtn(g - c[f], b),
          E = dtn(p - c[v], y),
          x = t.middlewareData.shift,
          A = !x;
        let M = w,
          D = E;
        x != null && x.enabled.x && (D = y), x != null && x.enabled.y && (M = b), A && !u && (h ? D = p - 2 * eGe(c.left, c.right) : M = g - 2 * eGe(c.top, c.bottom)), await o({
          ...t,
          availableWidth: D,
          availableHeight: M
        });
        const L = await r.getDimensions(s.floating);
        return p !== L.width || g !== L.height ? {
          reset: {
            rects: !0
          }
        } : {};
      }
    };
  };
function tam(e) {
  const t = sce(e);
  let n = parseFloat(t.width) || 0,
    i = parseFloat(t.height) || 0;
  const r = QF(e),
    s = r ? e.offsetWidth : n,
    o = r ? e.offsetHeight : i,
    a = htn(n) !== s || htn(i) !== o;
  return a && (n = s, i = o), {
    width: n,
    height: i,
    $: a
  };
}
function Yla(e) {
  return jA(e) ? e : e.contextElement;
}
function gtn(e) {
  const t = Yla(e);
  if (!QF(t)) return tGe(1);
  const n = t.getBoundingClientRect(),
    {
      width: i,
      height: r,
      $: s
    } = tam(t);
  let o = (s ? htn(n.width) : n.width) / i,
    a = (s ? htn(n.height) : n.height) / r;
  return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: o,
    y: a
  };
}
var DhS = tGe(0);
function nam(e) {
  const t = V4(e);
  return !fla() || !t.visualViewport ? DhS : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function PhS(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === V4(e);
}
function $At(e, t, n, i) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(),
    s = Yla(e);
  let o = tGe(1);
  t && (i ? jA(i) && (o = gtn(i)) : o = gtn(e));
  const a = PhS(s, n, i) ? nam(s) : tGe(0);
  let c = (r.left + a.x) / o.x,
    l = (r.top + a.y) / o.y,
    u = r.width / o.x,
    h = r.height / o.y;
  if (s && i) {
    const p = V4(s),
      g = jA(i) ? V4(i) : i;
    let f = p,
      v = vla(f);
    for (; v && g !== f;) {
      const b = gtn(v),
        y = v.getBoundingClientRect(),
        w = sce(v),
        E = y.left + (v.clientLeft + parseFloat(w.paddingLeft)) * b.x,
        x = y.top + (v.clientTop + parseFloat(w.paddingTop)) * b.y;
      c *= b.x, l *= b.y, u *= b.x, h *= b.y, c += E, l += x, f = V4(v), v = vla(f);
    }
  }
  return Owr({
    width: u,
    height: h,
    x: c,
    y: l
  });
}
function Gwr(e, t) {
  const n = Rwr(e).scrollLeft;
  return t ? t.left + n : $At(XWe(e)).left + n;
}
function iam(e, t) {
  const n = e.getBoundingClientRect(),
    i = n.left + t.scrollLeft - Gwr(e, n),
    r = n.top + t.scrollTop;
  return {
    x: i,
    y: r
  };
}
function LhS(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: i,
    strategy: r
  } = e;
  const s = r === "fixed",
    o = XWe(i),
    a = t ? Awr(t.floating) : !1;
  if (i === o || a && s) return n;
  let c = {
      scrollLeft: 0,
      scrollTop: 0
    },
    l = tGe(1);
  const u = tGe(0),
    h = QF(i);
  if ((h || !s) && ((Kz(i) !== "body" || YVn(o)) && (c = Rwr(i)), h)) {
    const g = $At(i);
    l = gtn(i), u.x = g.x + i.clientLeft, u.y = g.y + i.clientTop;
  }
  const p = o && !h && !s ? iam(o, c) : tGe(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * l.x + u.x + p.x,
    y: n.y * l.y - c.scrollTop * l.y + u.y + p.y
  };
}
function NhS(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function OhS(e) {
  const t = Rwr(e),
    n = e.ownerDocument.body,
    i = eGe(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
    r = eGe(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Gwr(e);
  const o = -t.scrollTop;
  return sce(n).direction === "rtl" && (s += eGe(e.clientWidth, n.clientWidth) - i), {
    width: i,
    height: r,
    x: s,
    y: o
  };
}
var FhS = 25;
function BhS(e, t, n) {
  n === void 0 && (n = "viewport");
  const i = n === "layoutViewport",
    r = V4(e),
    s = XWe(e),
    o = r.visualViewport;
  let a = s.clientWidth,
    c = s.clientHeight,
    l = 0,
    u = 0;
  if (o) {
    const p = !fla() || t === "fixed";
    i ? p || (l = -o.offsetLeft, u = -o.offsetTop) : (a = o.width, c = o.height, p && (l = o.offsetLeft, u = o.offsetTop));
  }
  if (Gwr(s) <= 0) {
    const p = s.ownerDocument,
      g = p.body,
      f = getComputedStyle(g),
      v = p.compatMode === "CSS1Compat" && parseFloat(f.marginLeft) + parseFloat(f.marginRight) || 0,
      b = Math.abs(s.clientWidth - g.clientWidth - v),
      y = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    y <= FhS && (a -= y);
  }
  return {
    width: a,
    height: c,
    x: l,
    y: u
  };
}