function sDe(r, e = {}) {
  const {
      enabled: a = !0,
      closeDelay: s = 0,
      nodeId: l
    } = e,
    u = "rootStore" in r ? r.rootStore : r,
    p = u.useState("open"),
    m = u.useState("floatingElement"),
    b = u.useState("domReferenceElement"),
    {
      dataRef: g
    } = u.context,
    _ = VP(),
    k = HP(),
    x = oDe(u),
    C = ef(),
    E = Hr(() => DWt(g.current.openEvent?.type, x.interactedInside)),
    A = Hr(() => qNr(g.current.openEvent?.type)),
    $ = Hr(() => {
      Tbe(x);
    });
  Lr(() => {
    p || (x.pointerType = void 0, x.restTimeoutPending = !1, x.interactedInside = !1, $());
  }, [p, x, $]), ZVn.useEffect(() => $, [$]), Lr(() => {
    if (a && p && x.handleCloseOptions?.blockPointerEvents && A() && Bo(b) && m) {
      const I = b,
        R = m,
        M = wc(m),
        P = _?.nodesRef.current.find(B => B.id === k)?.context?.elements.floating;
      P && (P.style.pointerEvents = "");
      const j = x.pointerEventsScopeElement !== R ? x.pointerEventsScopeElement : null,
        L = P !== R ? P : null,
        z = x.handleCloseOptions?.getScope?.() ?? j ?? L ?? I.closest("[data-rootownerid]") ?? M.body;
      return jHt(x, {
        scopeElement: z,
        referenceElement: I,
        floatingElement: R
      }), () => {
        $();
      };
    }
  }, [a, p, b, m, x, A, _, k, $]), ZVn.useEffect(() => {
    if (!a) return;
    function I() {
      return !!(_ && k && P$(_.nodesRef.current, k).length > 0);
    }
    i(I, "hasParentChildren");
    function R(B) {
      const F = WP(s, "close", x.pointerType),
        q = i(() => {
          u.setOpen(!1, Yi(fr.triggerHover, B)), _?.events.emit("floating.closed", B);
        }, "close");
      F ? x.openChangeTimeout.start(F, q) : (x.openChangeTimeout.clear(), q());
    }
    i(R, "closeWithDelay");
    function M(B) {
      const F = Mf(B);
      if (!jWt(F)) {
        x.interactedInside = !1;
        return;
      }
      x.interactedInside = F?.closest("[aria-haspopup]") != null;
    }
    i(M, "handleInteractInside");
    function P() {
      x.openChangeTimeout.clear(), C.clear(), _?.events.off("floating.closed", L), $();
    }
    i(P, "onFloatingMouseEnter");
    function j(B) {
      if (I() && _) {
        _.events.on("floating.closed", L);
        return;
      }
      if (gbe(B.relatedTarget, u.context.triggerElements)) return;
      const F = g.current.floatingContext?.nodeId ?? l,
        q = B.relatedTarget;
      if (!(_ && F && Bo(q) && P$(_.nodesRef.current, F, !1).some(Z => Fa(Z.context?.elements.floating, q)))) {
        if (x.handler) {
          x.handler(B);
          return;
        }
        $(), A() && !E() && R(B);
      }
    }
    i(j, "onFloatingMouseLeave");
    function L(B) {
      !_ || !k || I() || C.start(0, () => {
        _.events.off("floating.closed", L), u.setOpen(!1, Yi(fr.triggerHover, B)), _.events.emit("floating.closed", B);
      });
    }
    i(L, "onNodeClosed");
    const z = m;
    return UC(z && Vc(z, "mouseenter", P), z && Vc(z, "mouseleave", j), z && Vc(z, "pointerdown", M, !0), () => {
      _?.events.off("floating.closed", L);
    });
  }, [a, m, u, g, s, l, A, E, $, x, _, k, C]);
}
i(sDe, "useHoverFloatingInteraction"), Gp(), yc(), ou(), Hc(), tc();
var R8i = {
  current: null
};
function $be(r, e = {}) {
  const {
      enabled: a = !0,
      delay: s = 0,
      handleClose: l = null,
      mouseOnly: u = !1,
      restMs: p = 0,
      move: m = !0,
      triggerElementRef: b = R8i,
      externalTree: g,
      isActiveTrigger: _ = !0,
      getHandleCloseContext: k,
      isClosing: x,
      shouldOpen: C,
      guardStaleOpen: E = !1
    } = e,
    A = "rootStore" in r ? r.rootStore : r,
    {
      dataRef: $,
      events: I
    } = A.context,
    R = VP(g),
    M = oDe(A),
    P = Ape.useRef(!1),
    j = rf(l),
    L = rf(s),
    z = rf(p),
    B = rf(a),
    F = rf(C),
    q = rf(x),
    H = Hr(() => DWt($.current.openEvent?.type, M.interactedInside)),
    Z = Hr(() => F.current?.() !== !1),
    V = Hr((J, te, ne) => {
      const ie = A.context.triggerElements;
      if (ie.hasElement(te)) return !J || !Fa(J, te);
      if (!Bo(ne)) return !1;
      const W = ne;
      return ie.hasMatchingElement(oe => Fa(oe, W)) && (!J || !Fa(J, W));
    }),
    K = Hr(() => {
      if (!M.handler) return;
      wc(A.select("domReferenceElement")).removeEventListener("mousemove", M.handler), M.handler = void 0;
    }),
    X = Hr(() => {
      Tbe(M);
    });
  return _ && (M.handleCloseOptions = l?.__options), Ape.useEffect(() => K, [K]), Ape.useEffect(() => {
    if (!a) return;
    function J(te) {
      te.open ? P.current = !1 : (P.current = te.reason === fr.triggerHover, K(), M.openChangeTimeout.clear(), M.restTimeout.clear(), M.blockMouseMove = !0, M.restTimeoutPending = !1);
    }
    return i(J, "onOpenChangeLocal"), I.on("openchange", J), () => {
      I.off("openchange", J);
    };
  }, [a, I, M, K]), Ape.useEffect(() => {
    if (!a) return;
    function J(le, Q = !0) {
      const ce = WP(L.current, "close", M.pointerType);
      ce ? M.openChangeTimeout.start(ce, () => {
        A.setOpen(!1, Yi(fr.triggerHover, le)), R?.events.emit("floating.closed", le);
      }) : Q && (M.openChangeTimeout.clear(), A.setOpen(!1, Yi(fr.triggerHover, le)), R?.events.emit("floating.closed", le));
    }
    i(J, "closeWithDelay");
    const te = b.current ?? (_ ? A.select("domReferenceElement") : null);
    if (!Bo(te)) return;
    function ne(le) {
      if (M.openChangeTimeout.clear(), M.blockMouseMove = !1, u && !$$(M.pointerType)) return;
      const Q = LWt(z.current),
        ce = WP(L.current, "open", M.pointerType),
        de = Mf(le),
        pe = le.currentTarget ?? null,
        ye = A.select("domReferenceElement");
      let ue = pe;
      if (Bo(de) && !A.context.triggerElements.hasElement(de)) {
        for (const et of A.context.triggerElements.elements()) if (Fa(et, de)) {
          ue = et;
          break;
        }
      }
      Bo(pe) && Bo(ye) && !A.context.triggerElements.hasElement(pe) && Fa(pe, ye) && (ue = ye);
      const ge = ue == null ? !1 : V(ye, ue, de),
        we = A.select("open"),
        Ce = q.current?.() ?? A.select("transitionStatus") === "ending",
        Ae = !we && Ce && P.current,
        Se = !ge && Bo(ue) && Bo(ye) && Fa(ye, ue) && Ae,
        je = Q > 0 && !ce,
        He = ge && (we || Ae) || Se,
        Ue = !we || ge;
      if (He) {
        Z() && A.setOpen(!0, Yi(fr.triggerHover, le, ue));
        return;
      }
      je || (ce ? M.openChangeTimeout.start(ce, () => {
        Ue && Z() && A.setOpen(!0, Yi(fr.triggerHover, le, ue));
      }) : Ue && Z() && A.setOpen(!0, Yi(fr.triggerHover, le, ue)));
    }
    i(ne, "onMouseEnter");
    function ie(le) {
      if (H()) {
        X();
        return;
      }
      K();
      const Q = A.select("domReferenceElement"),
        ce = wc(Q);
      M.restTimeout.clear(), M.restTimeoutPending = !1;
      const de = $.current.floatingContext ?? k?.();
      if (gbe(le.relatedTarget, A.context.triggerElements)) return;
      if (j.current && de) {
        A.select("open") || M.openChangeTimeout.clear();
        const ye = b.current;
        M.handler = j.current({
          ...de,
          tree: R,
          x: le.clientX,
          y: le.clientY,
          onClose() {
            X(), K(), B.current && !H() && ye === A.select("domReferenceElement") && J(le, !0);
          }
        }), ce.addEventListener("mousemove", M.handler), M.handler(le);
        return;
      }
      (M.pointerType === "touch" ? !Fa(A.select("floatingElement"), le.relatedTarget) : !0) && J(le);
    }
    i(ie, "onMouseLeave");
    function W(le) {
      Fa(te, le.relatedTarget) || (M.openChangeTimeout.clear(), M.restTimeout.clear(), M.restTimeoutPending = !1);
    }
    i(W, "onMouseOut");
    const oe = E ? Vc(te, "mouseout", W) : void 0;
    return m ? UC(Vc(te, "mousemove", ne, {
      once: !0
    }), Vc(te, "mouseenter", ne), Vc(te, "mouseleave", ie), oe) : UC(Vc(te, "mouseenter", ne), Vc(te, "mouseleave", ie), oe);
  }, [K, X, $, L, A, a, j, M, _, V, H, u, m, z, b, R, B, k, q, Z, E]), Ape.useMemo(() => {
    if (!a) return;
    function J(te) {
      M.pointerType = te.pointerType;
    }
    return i(J, "setPointerRef"), {
      onPointerDown: J,
      onPointerEnter: J,
      onMouseMove(te) {
        const {
            nativeEvent: ne
          } = te,
          ie = te.currentTarget,
          W = A.select("domReferenceElement"),
          oe = A.select("open"),
          le = V(W, ie, te.target);
        if (u && !$$(M.pointerType)) return;
        if (oe && le && M.handleCloseOptions?.blockPointerEvents) {
          const de = A.select("floatingElement");
          if (de) {
            const pe = M.handleCloseOptions?.getScope?.() ?? ie.ownerDocument.body;
            jHt(M, {
              scopeElement: pe,
              referenceElement: ie,
              floatingElement: de
            });
          }
        }
        const Q = LWt(z.current);
        if (oe && !le || Q === 0 || !le && M.restTimeoutPending && te.movementX ** 2 + te.movementY ** 2 < 2) return;
        M.restTimeout.clear();
        function ce() {
          if (M.restTimeoutPending = !1, H()) return;
          const de = A.select("open");
          !M.blockMouseMove && (!de || le) && Z() && A.setOpen(!0, Yi(fr.triggerHover, ne, ie));
        }
        i(ce, "handleMouseMove"), M.pointerType === "touch" ? Nhi.flushSync(() => {
          ce();
        }) : le && oe ? ce() : (M.restTimeoutPending = !0, M.restTimeout.start(Q, ce));
      }
    };
  }, [a, M, H, V, u, A, z, Z]);
}
i($be, "useHoverReferenceInteraction"), Co(), Gp(), yc(), ou(), Hc(), tc();
var M8i = "Escape";
function LHt(r) {
  return tf.engine.webkit && r.movementX === 0 && r.movementY === 0;
}
i(LHt, "isStationaryWebKitPointer");
function Ibe(r, e, a) {
  switch (r) {
    case "vertical":
      return e;
    case "horizontal":
      return a;
    default:
      return e || a;
  }
}
i(Ibe, "doSwitch");
function Nbe(r, e) {
  return Ibe(e, r === IWt || r === PLe, r === vq || r === kq);
}
i(Nbe, "isMainOrientationKey");
function cDe(r, e, a) {
  return Ibe(e, r === PLe, a ? r === vq : r === kq) || r === "Enter" || r === " " || r === "";
}
i(cDe, "isMainOrientationToEndKey");
function WRr(r, e, a) {
  return Ibe(e, a ? r === vq : r === kq, r === PLe);
}
i(WRr, "isCrossOrientationOpenKey");
function HRr(r, e, a, s) {
  const l = a ? r === kq : r === vq,
    u = r === IWt;
  return e === "both" || e === "horizontal" && s ? r === M8i : Ibe(e, l, u);
}
i(HRr, "isCrossOrientationCloseKey");
function lDe(r, e) {
  const {
      listRef: a,
      activeIndex: s,
      onNavigate: l = i(() => {}, "onNavigateProp"),
      enabled: u = !0,
      selectedIndex: p = null,
      allowEscape: m = !1,
      loopFocus: b = !1,
      nested: g = !1,
      rtl: _ = !1,
      virtual: k = !1,
      focusItemOnOpen: x = "auto",
      focusItemOnHover: C = !0,
      openOnArrowKeyDown: E = !0,
      disabledIndices: A = void 0,
      orientation: $ = "vertical",
      parentOrientation: I,
      id: R,
      resetOnPointerLeave: M = !0,
      externalTree: P,
      grid: j
    } = e,
    L = j != null;
  m && (b || console.warn("`useListNavigation` looping must be enabled to allow escaping."), k || console.warn("`useListNavigation` must be virtual to allow escaping.")), $ === "vertical" && L && console.warn("In grid list navigation mode, the `orientation` should", 'be either "horizontal" or "both".');
  const z = "rootStore" in r ? r.rootStore : r,
    B = z.useState("open"),
    F = z.useState("floatingElement"),
    q = z.useState("domReferenceElement"),
    H = z.context.dataRef,
    Z = ybe(F),
    V = DLe(q),
    K = rf(Z),
    X = HP(),
    J = VP(P),
    te = lw.useRef(x),
    ne = lw.useRef(p ?? -1),
    ie = lw.useRef(null),
    W = lw.useRef(!0),
    oe = Hr(Ge => {
      l(ne.current === -1 ? null : ne.current, Ge);
    }),
    le = lw.useRef(!!F),
    Q = lw.useRef(B),
    ce = lw.useRef(!1),
    de = lw.useRef(!1),
    pe = lw.useRef(null),
    ye = rf(A),
    ue = rf(B),
    ge = rf(p),
    we = rf(M),
    Ce = N$(),
    Ae = N$(),
    Se = Hr(() => {
      function Ge(re) {
        k ? J?.events.emit("virtualfocus", re) : pe.current = kbe(re, {
          sync: ce.current,
          preventScroll: !0
        });
      }
      i(Ge, "runFocus");
      const at = a.current[ne.current],
        Me = de.current;
      at && Ge(at), (ce.current ? re => re() : re => Ce.request(re))(() => {
        const re = a.current[ne.current] || at;
        if (!re) return;
        at || Ge(re), nt && (Me || !W.current) && re.scrollIntoView?.({
          block: "nearest",
          inline: "nearest"
        });
      });
    });
  Lr(() => {
    H.current.orientation = $;
  }, [H, $]), Lr(() => {
    u && (B && F ? (ne.current = p ?? -1, te.current && p != null && (de.current = !0, oe())) : le.current && (ne.current = -1, oe()));
  }, [u, B, F, p, oe]), Lr(() => {
    if (u) {
      if (!B) {
        ce.current = !1;
        return;
      }
      if (F) if (s == null) {
        if (ce.current = !1, ge.current != null) return;
        if (le.current && (ne.current = -1, Se()), (!Q.current || !le.current) && te.current && (ie.current != null || te.current === !0 && ie.current == null)) {
          let Ge = 0;
          const at = i(() => {
            a.current[0] == null ? (Ge < 2 && (Ge ? We => Ae.request(We) : queueMicrotask)(at), Ge += 1) : (ne.current = ie.current == null || cDe(ie.current, $, _) || g ? _be(a) : zLe(a), ie.current = null, oe());
          }, "waitForListPopulated");
          at();
        }
      } else R$(a.current, s) || (ne.current = s, Se(), de.current = !1);
    }
  }, [u, B, F, s, ge, g, a, $, _, oe, Se, Ae]), Lr(() => {
    if (!u || F || !J || k || !le.current) return;
    const Ge = J.nodesRef.current,
      at = Ge.find(re => re.id === X)?.context?.elements.floating,
      Me = P0(wc(q ?? at ?? null)),
      We = Ge.some(re => re.context && Fa(re.context.elements.floating, Me));
    at && !We && W.current && at.focus({
      preventScroll: !0
    });
  }, [u, F, q, J, X, k]), Lr(() => {
    Q.current = B, le.current = !!F;
  }), Lr(() => {
    B || (ie.current = null, te.current = x);
  }, [B, x]);
  const je = s != null,
    He = Hr(Ge => {
      if (!ue.current) return;
      const at = a.current.indexOf(Ge.currentTarget);
      at !== -1 && (ne.current !== at || s !== at) && (ne.current = at, oe(Ge));
    }),
    Ue = Hr(() => I ?? J?.nodesRef.current.find(Ge => Ge.id === X)?.context?.dataRef?.current.orientation),
    et = Hr(() => _be(a, ye.current)),
    ut = Hr(Ge => {
      if (W.current = !1, ce.current = !0, Ge.which === 229 || !ue.current && Ge.currentTarget === K.current) return;
      if (g && HRr(Ge.key, $, _, L)) {
        Nbe(Ge.key, Ue()) || nf(Ge), z.setOpen(!1, Yi(fr.listNavigation, Ge.nativeEvent)), bc(q) && (k ? J?.events.emit("virtualfocus", q) : q.focus());
        return;
      }
      const at = ne.current,
        Me = _be(a, A),
        We = zLe(a, A);
      if (V || (Ge.key === "Home" && (nf(Ge), ne.current = Me, oe(Ge)), Ge.key === "End" && (nf(Ge), ne.current = We, oe(Ge))), j != null) {
        const re = j(Ge, ne.current, a, $, b, _, A, Me, We);
        if (re != null && (ne.current = re, oe(Ge)), $ === "both") return;
      }
      if (Nbe(Ge.key, $)) {
        if (nf(Ge), B && !k && P0(Ge.currentTarget.ownerDocument) === Ge.currentTarget) {
          ne.current = cDe(Ge.key, $, _) ? Me : We, oe(Ge);
          return;
        }
        cDe(Ge.key, $, _) ? b ? at >= We ? m && at !== a.current.length ? ne.current = -1 : (ce.current = !1, ne.current = Me) : ne.current = Pb(a.current, {
          startingIndex: at,
          disabledIndices: A
        }) : ne.current = Math.min(We, Pb(a.current, {
          startingIndex: at,
          disabledIndices: A
        })) : b ? at <= Me ? m && at !== -1 ? ne.current = a.current.length : (ce.current = !1, ne.current = We) : ne.current = Pb(a.current, {
          startingIndex: at,
          decrement: !0,
          disabledIndices: A
        }) : ne.current = Math.max(Me, Pb(a.current, {
          startingIndex: at,
          decrement: !0,
          disabledIndices: A
        })), R$(a.current, ne.current) && (ne.current = -1), oe(Ge);
      }
    }),
    nt = lw.useMemo(() => ({
      onFocus(at) {
        ce.current = !0, He(at);
      },
      onClick: i(({
        currentTarget: at
      }) => at.focus({
        preventScroll: !0
      }), "onClick"),
      onMouseMove(at) {
        LHt(at) || (ce.current = !0, de.current = !1, C && He(at));
      },
      onPointerLeave(at) {
        if (!ue.current || !W.current || at.pointerType === "touch") return;
        ce.current = !0;
        const Me = at.relatedTarget;
        if (!(!C || a.current.includes(Me)) && we.current && (pe.current?.(), pe.current = null, ne.current = -1, oe(at), !k)) {
          const We = K.current,
            re = P0(wc(We));
          We && Fa(We, re) && We.focus({
            preventScroll: !0
          });
        }
      }
    }), [He, ue, K, C, a, oe, we, k]),
    Ve = lw.useMemo(() => k && B && je && {
      "aria-activedescendant": `${R}-${s}`
    }, [k, B, je, R, s]),
    Ie = lw.useMemo(() => ({
      ...(V ? {} : Ve),
      onKeyDown(Ge) {
        if (Ge.key === "Tab" && Ge.shiftKey && B && !k) {
          const at = Mf(Ge.nativeEvent);
          if (at && !Fa(K.current, at)) return;
          nf(Ge), z.setOpen(!1, Yi(fr.focusOut, Ge.nativeEvent)), bc(q) && q.focus();
          return;
        }
        ut(Ge);
      },
      onPointerMove(Ge) {
        LHt(Ge) || (W.current = !0);
      }
    }), [Ve, ut, K, V, z, B, k, q]),
    De = lw.useMemo(() => {
      function Ge(We) {
        z.setOpen(!0, Yi(fr.listNavigation, We.nativeEvent, We.currentTarget));
      }
      i(Ge, "openOnNavigationKeyDown");
      function at(We) {
        x === "auto" && fbe(We.nativeEvent) && (te.current = !k);
      }
      i(at, "checkVirtualMouse");
      function Me(We) {
        te.current = x, x === "auto" && MLe(We.nativeEvent) && (te.current = !0);
      }
      return i(Me, "checkVirtualPointer"), {
        onKeyDown(We) {
          const re = z.select("open");
          W.current = !1;
          const Je = We.key.startsWith("Arrow"),
            rt = WRr(We.key, Ue(), _),
            lt = Nbe(We.key, $),
            Fe = (g ? rt : lt) || We.key === "Enter" || We.key.trim() === "";
          if (k && re) return ut(We);
          if (!(!re && !E && Je)) {
            if (Fe) {
              const ze = Nbe(We.key, Ue());
              ie.current = g && ze ? null : We.key;
            }
            if (g) {
              rt && (nf(We), re ? (ne.current = et(), oe(We)) : Ge(We));
              return;
            }
            lt && (ge.current != null && (ne.current = ge.current), nf(We), !re && E ? Ge(We) : ut(We), re && oe(We));
          }
        },
        onFocus(We) {
          z.select("open") && !k && (ne.current = -1, oe(We));
        },
        onPointerDown: Me,
        onPointerEnter: Me,
        onMouseDown: at,
        onClick: at
      };
    }, [ut, x, et, g, oe, z, E, $, Ue, _, ge, k]),
    Ze = lw.useMemo(() => ({
      ...Ve,
      ...De
    }), [Ve, De]);
  return lw.useMemo(() => u ? {
    reference: Ze,
    floating: Ie,
    item: nt,
    trigger: De
  } : {}, [u, Ze, Ie, De, nt]);
}
i(lDe, "useListNavigation"), Co(), yc(), Ol();
function uDe(r, e) {
  const {
      listRef: a,
      elementsRef: s,
      activeIndex: l,
      onMatch: u,
      disabledIndices: p,
      onTyping: m,
      enabled: b = !0,
      resetMs: g = 750,
      selectedIndex: _ = null
    } = e,
    k = "rootStore" in r ? r.rootStore : r,
    x = k.useState("open"),
    C = ef(),
    E = Tpe.useRef(""),
    A = Tpe.useRef(_ ?? l ?? -1),
    $ = Tpe.useRef(null),
    I = Hr(P => {
      function j(K) {
        return s?.current[K];
      }
      i(j, "getElement");
      function L(K) {
        const X = j(K);
        return X && !vbe(X) || X?.matches(":disabled") ? !1 : p == null || !M$(w0, K, p);
      }
      i(L, "isItemAvailable");
      function z(K, X, J = 0) {
        if (K.length === 0) return -1;
        const te = (J % K.length + K.length) % K.length,
          ne = X.toLowerCase();
        for (let ie = 0; ie < K.length; ie += 1) {
          const W = (te + ie) % K.length;
          if (!(!K[W]?.toLowerCase().startsWith(ne) || !L(W))) return W;
        }
        return -1;
      }
      i(z, "getMatchingIndex");
      const B = a.current;
      if (E.current.length > 0 && P.key === " " && (nf(P), m?.(!0)), E.current.length > 0 && E.current[0] !== " " && z(B, E.current) === -1 && P.key !== " " && m?.(!1), B == null || P.key.length !== 1 || P.ctrlKey || P.metaKey || P.altKey) return;
      x && P.key !== " " && (nf(P), m?.(!0));
      const F = E.current === "";
      F && (A.current = _ ?? l ?? -1), B.every((K, X) => K && L(X) ? K[0]?.toLowerCase() !== K[1]?.toLowerCase() : !0) && E.current === P.key && (E.current = "", A.current = $.current), E.current += P.key, C.start(g, () => {
        E.current = "", A.current = $.current, m?.(!1);
      });
      const Z = ((F ? _ ?? l ?? -1 : A.current) ?? 0) + 1,
        V = z(B, E.current, Z);
      V !== -1 ? (u?.(V), $.current = V) : P.key !== " " && (E.current = "", m?.(!1));
    }),
    R = Hr(P => {
      const j = P.relatedTarget,
        L = k.select("domReferenceElement"),
        z = k.select("floatingElement");
      Fa(L, j) || Fa(z, j) || (C.clear(), E.current = "", A.current = $.current, m?.(!1));
    });
  Lr(() => {
    !x && _ !== null || (C.clear(), $.current = null, E.current !== "" && (E.current = ""));
  }, [x, _, C]);
  const M = Tpe.useMemo(() => ({
    onKeyDown: I,
    onBlur: R
  }), [I, R]);
  return Tpe.useMemo(() => b ? {
    reference: M,
    floating: M
  } : {}, [b, M]);
}
i(uDe, "useTypeahead"), ou();
var VRr = .1,
  P8i = VRr * VRr,
  op = .5;
function Rbe(r, e, a, s, l, u) {
  return s >= e != u >= e && r <= (l - a) * (e - s) / (u - s) + a;
}
i(Rbe, "hasIntersectingEdge");
function Mbe(r, e, a, s, l, u, p, m, b, g) {
  let _ = !1;
  return Rbe(r, e, a, s, l, u) && (_ = !_), Rbe(r, e, l, u, p, m) && (_ = !_), Rbe(r, e, p, m, b, g) && (_ = !_), Rbe(r, e, b, g, a, s) && (_ = !_), _;
}
i(Mbe, "isPointInQuadrilateral");
function ZRr(r, e, a) {
  return r >= a.x && r <= a.x + a.width && e >= a.y && e <= a.y + a.height;
}
i(ZRr, "isInsideRect");
function Pbe(r, e, a, s, l, u) {
  const p = Math.min(a, l),
    m = Math.max(a, l),
    b = Math.min(s, u),
    g = Math.max(s, u);
  return r >= p && r <= m && e >= b && e <= g;
}
i(Pbe, "isInsideAxisAlignedRect");
function jbe(r = {}) {
  const {
      blockPointerEvents: e = !1
    } = r,
    a = new T$(),
    s = i(({
      x: l,
      y: u,
      placement: p,
      elements: m,
      onClose: b,
      nodeId: g,
      tree: _
    }) => {
      const k = p?.split("-")[0];
      let x = !1,
        C = null,
        E = null,
        A = typeof performance < "u" ? performance.now() : 0;
      function $(R, M) {
        const P = performance.now(),
          j = P - A;
        if (C === null || E === null || j === 0) return C = R, E = M, A = P, !1;
        const L = R - C,
          z = M - E,
          B = L * L + z * z,
          F = j * j * P8i;
        return C = R, E = M, A = P, B < F;
      }
      i($, "isCursorMovingSlowly");
      function I() {
        a.clear(), b();
      }
      return i(I, "close"), i(function (M) {
        a.clear();
        const P = m.domReference,
          j = m.floating;
        if (!P || !j || k == null || l == null || u == null) return;
        const {
            clientX: L,
            clientY: z
          } = M,
          B = Mf(M),
          F = M.type === "mouseleave",
          q = Fa(j, B),
          H = Fa(P, B);
        if (q && (x = !0, !F)) return;
        if (H && (x = !1, !F)) {
          x = !0;
          return;
        }
        if (F && Bo(M.relatedTarget) && Fa(j, M.relatedTarget)) return;
        function Z() {
          return !!(_ && P$(_.nodesRef.current, g).length > 0);
        }
        i(Z, "hasOpenChildNode");
        function V() {
          Z() || I();
        }
        if (i(V, "closeIfNoOpenChild"), Z()) return;
        const K = P.getBoundingClientRect(),
          X = j.getBoundingClientRect(),
          J = l > X.right - X.width / 2,
          te = u > X.bottom - X.height / 2,
          ne = X.width > K.width,
          ie = X.height > K.height,
          W = (ne ? K : X).left,
          oe = (ne ? K : X).right,
          le = (ie ? K : X).top,
          Q = (ie ? K : X).bottom;
        if (k === "top" && u >= K.bottom - 1 || k === "bottom" && u <= K.top + 1 || k === "left" && l >= K.right - 1 || k === "right" && l <= K.left + 1) {
          V();
          return;
        }
        let ce = !1;
        switch (k) {
          case "top":
            ce = Pbe(L, z, W, K.top + 1, oe, X.bottom - 1);
            break;
          case "bottom":
            ce = Pbe(L, z, W, X.top + 1, oe, K.bottom - 1);
            break;
          case "left":
            ce = Pbe(L, z, X.right - 1, Q, K.left + 1, le);
            break;
          case "right":
            ce = Pbe(L, z, K.right - 1, Q, X.left + 1, le);
            break;
          default:
        }
        if (ce) return;
        if (x && !ZRr(L, z, K)) {
          V();
          return;
        }
        if (!F && $(L, z)) {
          V();
          return;
        }
        let de = !1;
        switch (k) {
          case "top":
            {
              const pe = ne ? op / 2 : op * 4,
                ye = ne || J ? l + pe : l - pe,
                ue = ne ? l - pe : J ? l + pe : l - pe,
                ge = u + op + 1,
                we = J || ne ? X.bottom - op : X.top,
                Ce = J ? ne ? X.bottom - op : X.top : X.bottom - op;
              de = Mbe(L, z, ye, ge, ue, ge, X.left, we, X.right, Ce);
              break;
            }
          case "bottom":
            {
              const pe = ne ? op / 2 : op * 4,
                ye = ne || J ? l + pe : l - pe,
                ue = ne ? l - pe : J ? l + pe : l - pe,
                ge = u - op,
                we = J || ne ? X.top + op : X.bottom,
                Ce = J ? ne ? X.top + op : X.bottom : X.top + op;
              de = Mbe(L, z, ye, ge, ue, ge, X.left, we, X.right, Ce);
              break;
            }
          case "left":
            {
              const pe = ie ? op / 2 : op * 4,
                ye = ie || te ? u + pe : u - pe,
                ue = ie ? u - pe : te ? u + pe : u - pe,
                ge = l + op + 1,
                we = te || ie ? X.right - op : X.left,
                Ce = te ? ie ? X.right - op : X.left : X.right - op;
              de = Mbe(L, z, we, X.top, Ce, X.bottom, ge, ye, ge, ue);
              break;
            }
          case "right":
            {
              const pe = ie ? op / 2 : op * 4,
                ye = ie || te ? u + pe : u - pe,
                ue = ie ? u - pe : te ? u + pe : u - pe,
                ge = l - op,
                we = te || ie ? X.left + op : X.right,
                Ce = te ? ie ? X.left + op : X.right : X.left + op;
              de = Mbe(L, z, ge, ye, ge, ue, we, X.top, Ce, X.bottom);
              break;
            }
          default:
        }
        de ? x || a.start(40, V) : V();
      }, "onMouseMove");
    }, "fn");
  return s.__options = {
    ...r,
    blockPointerEvents: e
  }, s;
}
i(jbe, "safePolygon"), RIe(), Hc(), X_(), Ol(), Hc(), tc();
var KRr = class extends Eq {
  setState(e) {}
  update(e) {}
  set(e, a) {}
  notifyAll() {}
};
i(KRr, "NullStore");
var DHt = KRr,
  XRr = {
    ...RHt,
    disabled: i(r => r.disabled, "disabled"),
    instantType: i(r => r.instantType, "instantType"),
    isInstantPhase: i(r => r.isInstantPhase, "isInstantPhase"),
    trackCursorAxis: i(r => r.trackCursorAxis, "trackCursorAxis"),
    disableHoverablePopup: i(r => r.disableHoverablePopup, "disableHoverablePopup"),
    lastOpenChangeReason: i(r => r.openChangeReason, "lastOpenChangeReason"),
    closeOnClick: i(r => r.closeOnClick, "closeOnClick"),
    closeDelay: i(r => r.closeDelay, "closeDelay"),
    adaptiveOrigin: i(r => r.adaptiveOrigin, "adaptiveOrigin")
  },
  YRr = class extends Eq {
    constructor(e, a, s) {
      const l = new Aq();
      super(FHt(e, l, a, s), OHt(l), XRr), Ye(this, "setOpen", i((u, p) => {
        $Ht(this, u, p, {
          extraState: {
            openChangeReason: p.reason
          }
        });
      }, "setOpen"));
    }
    cancelPendingOpen(e) {
      this.state.floatingRootContext.dispatchOpenChange(!1, Yi(fr.triggerPress, e));
    }
  };
i(YRr, "TooltipStore");
var j8i = YRr;
function JRr() {
  const r = new Aq(),
    e = new DHt(Object.freeze(FHt(void 0, r)), Object.freeze(OHt(r)), XRr);
  return Object.assign(e, {
    setOpen: ec,
    cancelPendingOpen: ec
  });
}
i(JRr, "createNullTooltipStore");
function FHt(r, e, a, s = !1) {
  return {
    ...nDe(e, a, s),
    disabled: !1,
    instantType: void 0,
    isInstantPhase: !1,
    trackCursorAxis: "none",
    disableHoverablePopup: !1,
    openChangeReason: null,
    closeOnClick: !0,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...r
  };
}
i(FHt, "createInitialState");
function OHt(r) {
  return {
    popupRef: Rhi.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerElements: r
  };
}
i(OHt, "createInitialContext"), tc();
var QRr = pbe(i(function (e) {
  const {
      disabled: a = !1,
      defaultOpen: s = !1,
      open: l,
      disableHoverablePopup: u = !1,
      trackCursorAxis: p = "none",
      actionsRef: m,
      onOpenChange: b,
      onOpenChangeComplete: g,
      handle: _,
      triggerId: k,
      defaultTriggerId: x = null,
      children: C
    } = e,
    E = CHt((H, Z) => new j8i({
      open: s,
      openProp: l,
      activeTriggerId: x,
      triggerIdProp: k
    }, H, Z));
  E.useControlledProp("openProp", l), E.useControlledProp("triggerIdProp", k), E.useContextCallback("onOpenChange", b), E.useContextCallback("onOpenChangeComplete", g);
  const A = E.useState("open"),
    $ = !a && A,
    I = E.useState("activeTriggerId"),
    R = E.useState("mounted"),
    M = E.useState("payload");
  E.useSyncedValues({
    trackCursorAxis: p,
    disableHoverablePopup: u,
    disabled: a
  }), QLe(E, {
    closeOnActiveTriggerUnmount: !0
  });
  const {
      forceUnmount: P,
      transitionStatus: j
    } = eDe($, E),
    L = E.useState("isInstantPhase"),
    z = E.useState("instantType"),
    B = E.useState("lastOpenChangeReason"),
    F = B8t.useRef(null);
  Lr(() => {
    A && a && E.setOpen(!1, Yi(fr.disabled));
  }, [A, a, E]), Lr(() => {
    j === "ending" && B === fr.none || j !== "ending" && L ? (z !== "delay" && (F.current = z), E.set("instantType", "delay")) : F.current !== null && (E.set("instantType", F.current), F.current = null);
  }, [j, L, B, z, E]), Lr(() => {
    $ && I == null && E.set("payload", void 0);
  }, [E, I, $]), B8t.useImperativeHandle(m, () => ({
    unmount: P,
    close: i(() => E.setOpen(!1, Yi(fr.imperativeAction)), "close")
  }), [P, E]);
  const q = $ || R || !a && p !== "none";
  return Mhi(EWt.Provider, {
    value: E,
    children: [_ && KVn(YLe, {
      handle: _,
      store: E
    }), q && KVn(eMr, {
      store: E,
      disabled: a,
      trackCursorAxis: p
    }), typeof C == "function" ? C({
      payload: M
    }) : C]
  });
}, "TooltipRoot"));
QRr.displayName = "TooltipRoot";
function eMr({
  store: r,
  disabled: e,
  trackCursorAxis: a
}) {
  const s = r.useState("floatingRootContext"),
    l = OQ(s, {
      enabled: !e,
      referencePress: i(() => r.select("closeOnClick"), "referencePress")
    }),
    u = yRr(s, {
      enabled: !e && a !== "none",
      axis: a === "none" ? void 0 : a
    }),
    p = B8t.useMemo(() => Xh(u.reference, l.reference), [u.reference, l.reference]);
  return tDe(r, {
    activeTriggerProps: p,
    inactiveTriggerProps: p,
    popupProps: l.floating ?? yl
  }), null;
}
i(eMr, "TooltipInteractions"), ou(), Gi(), Xm();
var zHt = XVn.createContext(void 0);
zHt.displayName = "TooltipProviderContext";
function tMr() {
  return XVn.useContext(zHt);
}
i(tMr, "useTooltipProviderContext"), Hc(), tc();
var L8i = 600,
  nMr = "data-base-ui-tooltip-trigger";
function BHt(r) {
  if ("composedPath" in r) {
    const a = r.composedPath();
    for (let s = 0; s < a.length; s += 1) {
      const l = a[s];
      if (Bo(l)) return l;
    }
  }
  const e = r.target;
  return Bo(e) ? e : null;
}
i(BHt, "getTargetElement");
function rMr(r) {
  let e = r;
  for (; e;) {
    const a = e.closest(`[${nMr}]`);
    if (a) return a;
    const s = e.getRootNode();
    e = "host" in s && Bo(s.host) ? s.host : null;
  }
  return null;
}
i(rMr, "closestEnabledTooltipTrigger");
var iMr = ILe(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      handle: p,
      payload: m,
      disabled: b,
      delay: g,
      closeOnClick: _ = !0,
      closeDelay: k,
      id: x,
      ...C
    } = e,
    E = _q(!0),
    $ = rDe(p) ?? E;
  if (!$) throw new Error("Base UI: <Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle.");
  const I = um(x),
    R = $.useState("isTriggerActive", I),
    M = $.useState("isOpenedByTrigger", I),
    P = $.useState("floatingRootContext"),
    j = G8t.useRef(null),
    L = k ?? 0,
    {
      registerTrigger: z,
      isMountedByThisTrigger: B
    } = JLe(I, j, $, {
      payload: m,
      closeOnClick: _,
      closeDelay: L
    }),
    F = tMr(),
    {
      activeIdRef: q,
      delayRef: H,
      isInstantPhase: Z,
      hasProvider: V
    } = WNr(P, {
      open: M
    }),
    K = oDe(P);
  $.useSyncedValue("isInstantPhase", Z);
  const X = $.useState("disabled"),
    J = b ?? X,
    te = rf(J),
    ne = $.useState("trackCursorAxis"),
    ie = $.useState("disableHoverablePopup"),
    W = G8t.useRef(!1),
    oe = ef(),
    le = G8t.useRef(void 0);
  function Q() {
    return V && q.current != null ? 0 : g ?? F ?? L8i;
  }
  i(Q, "getOpenDelay");
  function ce(Se) {
    const je = j.current;
    if (!je || !Se) return !1;
    const He = rMr(Se);
    return He !== null && He !== je && Fa(je, He);
  }
  i(ce, "isEnabledNestedTriggerTarget");
  function de(Se) {
    const je = ce(Se);
    return W.current = je, je && (K.openChangeTimeout.clear(), K.restTimeout.clear(), K.restTimeoutPending = !1, oe.clear()), je;
  }
  i(de, "detectNestedTriggerHover");
  const pe = $be(P, {
      enabled: !J,
      mouseOnly: !0,
      move: !1,
      handleClose: !ie && ne !== "both" ? jbe() : null,
      restMs: Q,
      delay() {
        return k == null && V ? {
          close: WP(H.current, "close")
        } : {
          close: L
        };
      },
      triggerElementRef: j,
      isActiveTrigger: R,
      isClosing: i(() => $.select("transitionStatus") === "ending", "isClosing"),
      shouldOpen() {
        return !W.current;
      }
    }),
    ye = iDe(P, {
      enabled: !J
    }).reference,
    ue = i(Se => {
      const je = W.current,
        He = BHt(Se),
        Ue = de(He),
        et = j.current,
        ut = et && He && Fa(et, He);
      if (Ue && $.select("open") && $.select("lastOpenChangeReason") === fr.triggerHover) {
        $.setOpen(!1, Yi(fr.triggerHover, Se));
        return;
      }
      if (je && !Ue && ut && !te.current && !$.select("open") && et && $$(le.current)) {
        const nt = i(() => {
            !W.current && !te.current && !$.select("open") && $.setOpen(!0, Yi(fr.triggerHover, Se, et));
          }, "open"),
          Ve = Q();
        Ve === 0 ? (oe.clear(), nt()) : oe.start(Ve, nt);
      }
    }, "handleNestedTriggerHover"),
    ge = $.useState("triggerProps", B);
  return Ui("button", e, {
    state: {
      open: M
    },
    ref: [a, z, j],
    props: [pe, ye, B || ne !== "none" ? ge : void 0, {
      onMouseOver(Se) {
        ue(Se.nativeEvent);
      },
      onFocus(Se) {
        ce(BHt(Se.nativeEvent)) && Se.preventBaseUIHandler();
      },
      onMouseLeave() {
        W.current = !1, oe.clear(), le.current = void 0;
      },
      onPointerEnter(Se) {
        le.current = Se.pointerType;
      },
      onPointerDown(Se) {
        le.current = Se.pointerType, $.set("closeOnClick", _), _ && !$.select("open") && $.cancelPendingOpen(Se.nativeEvent);
      },
      onClick(Se) {
        _ && !$.select("open") && $.cancelPendingOpen(Se.nativeEvent);
      },
      id: I,
      [PWt]: J ? "" : void 0,
      [nMr]: J ? void 0 : ""
    }, C],
    stateAttributesMapping: hbe
  });
}, "TooltipTrigger"));