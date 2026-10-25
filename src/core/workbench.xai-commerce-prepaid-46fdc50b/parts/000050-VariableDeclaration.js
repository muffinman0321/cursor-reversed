var is,
  vp,
  zv,
  A_,
  SZ = N({
    "store.mjs"() {
      yr(), Uv(), a(T_, "createInitialPopupStoreState"), is = a(e => e.triggerIdProp ?? e.activeTriggerId, "activeTriggerIdSelector"), vp = a(e => e.openProp ?? e.open, "openSelector"), zv = a(e => (e.popupElement?.id ?? e.floatingId) || void 0, "popupIdSelector"), a(Hv, "triggerOwnsOpenPopup"), a(R_, "triggerOwnsOpenPopupOrIsOnlyTrigger"), A_ = {
        open: vp,
        mounted: a(e => e.mounted, "mounted"),
        transitionStatus: a(e => e.transitionStatus, "transitionStatus"),
        floatingRootContext: a(e => e.floatingRootContext, "floatingRootContext"),
        triggerCount: a(e => e.triggerCount, "triggerCount"),
        preventUnmountingOnClose: a(e => e.preventUnmountingOnClose, "preventUnmountingOnClose"),
        payload: a(e => e.payload, "payload"),
        activeTriggerId: is,
        activeTriggerElement: a(e => e.mounted ? e.activeTriggerElement : null, "activeTriggerElement"),
        popupId: zv,
        isTriggerActive: a((e, t) => t !== void 0 && is(e) === t, "isTriggerActive"),
        isOpenedByTrigger: a((e, t) => Hv(e, t), "isOpenedByTrigger"),
        isMountedByTrigger: a((e, t) => t !== void 0 && is(e) === t && e.mounted, "isMountedByTrigger"),
        triggerProps: a((e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps, "triggerProps"),
        triggerPopupId: a((e, t) => R_(e, t) ? zv(e) : void 0, "triggerPopupId"),
        popupProps: a(e => e.popupProps, "popupProps"),
        popupElement: a(e => e.popupElement, "popupElement"),
        positionerElement: a(e => e.positionerElement, "positionerElement")
      };
    }
  });
function P_(e) {
  const t = xk.useCallback(o => e === void 0 ? At : e.subscribeStore(o), [e]),
    r = xk.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
  return Ru(t, r, () => e?.serverStore);
}
var CZ = N({
    "usePopupHandleStore.mjs"() {
      "use client";

      gd(), yr(), a(P_, "usePopupHandleStore");
    }
  }),
  oi = N({
    "index.mjs"() {
      lZ(), FM(), wZ(), yZ(), SZ(), CZ();
    }
  });
function Gv(e) {
  const {
      open: t = !1,
      onOpenChange: r,
      elements: o = {}
    } = e,
    n = Bm(),
    i = ip() != null,
    c = Dr(() => new hp({
      open: t,
      transitionStatus: void 0,
      onOpenChange: r,
      referenceElement: o.reference ?? null,
      floatingElement: o.floating ?? null,
      triggerElements: new gp(),
      floatingId: n,
      syncOnly: !1,
      nested: i
    })).current;
  return Oe(() => {
    const s = {
      open: t,
      floatingId: n
    };
    o.reference !== void 0 && (s.referenceElement = o.reference, s.domReferenceElement = tr(o.reference) ? o.reference : null), o.floating !== void 0 && (s.floatingElement = o.floating), c.update(s);
  }, [t, n, o.reference, o.floating, c]), c.context.onOpenChange = r, c.context.nested = i, c;
}
var EZ = N({
  "useFloatingRootContext.mjs"() {
    "use client";

    dr(), Fd(), bt(), Co(), oi(), ns(), Uv(), a(Gv, "useFloatingRootContext");
  }
});
function N_(e) {
  return M_(e, e.rootContext);
}
function M_(e, t) {
  const {
      nodeId: r,
      externalTree: o
    } = e,
    n = t.useState("referenceElement"),
    i = t.useState("floatingElement"),
    c = t.useState("domReferenceElement"),
    s = t.useState("open"),
    m = t.useState("floatingId"),
    [l, u] = Fo.useState(null),
    [d, p] = Fo.useState(void 0),
    [h, f] = Fo.useState(void 0),
    g = Fo.useRef(null),
    x = il(o),
    v = Fo.useMemo(() => ({
      reference: n,
      floating: i,
      domReference: c
    }), [n, i, c]),
    w = TM({
      ...e,
      elements: {
        ...v,
        ...(l && {
          reference: l
        })
      }
    }),
    y = tr(d) ? d : null,
    b = h === void 0 ? t.state.floatingElement : h;
  t.useSyncedValue("referenceElement", d ?? null), t.useSyncedValue("domReferenceElement", d === void 0 ? c : y), t.useSyncedValue("floatingElement", b);
  const C = Fo.useCallback(A => {
      const M = tr(A) ? {
        getBoundingClientRect: a(() => A.getBoundingClientRect(), "getBoundingClientRect"),
        getClientRects: a(() => A.getClientRects(), "getClientRects"),
        contextElement: A
      } : A;
      u(M), w.refs.setReference(M);
    }, [w.refs]),
    I = Fo.useCallback(A => {
      (tr(A) || A === null) && (g.current = A, p(A)), (tr(w.refs.reference.current) || w.refs.reference.current === null || A !== null && !tr(A)) && w.refs.setReference(A);
    }, [w.refs, p]),
    E = Fo.useCallback(A => {
      f(A), w.refs.setFloating(A);
    }, [w.refs]),
    S = Fo.useMemo(() => ({
      ...w.refs,
      setReference: I,
      setFloating: E,
      setPositionReference: C,
      domReference: g
    }), [w.refs, I, E, C]),
    T = Fo.useMemo(() => ({
      ...w.elements,
      domReference: c
    }), [w.elements, c]),
    k = Fo.useMemo(() => ({
      ...w,
      dataRef: t.context.dataRef,
      open: s,
      onOpenChange: t.setOpen,
      events: t.context.events,
      floatingId: m,
      refs: S,
      elements: T,
      nodeId: r,
      rootStore: t
    }), [w, S, T, r, t, s, m]);
  return Oe(() => {
    c && (g.current = c);
  }, [c]), Oe(() => {
    t.context.dataRef.current.floatingContext = k;
    const A = x?.nodesRef.current.find(M => M.id === r);
    A && (A.context = k);
  }), Fo.useMemo(() => ({
    ...w,
    context: k,
    refs: S,
    elements: T,
    rootStore: t
  }), [w, S, T, k, t]);
}
var kZ = N({
  "useFloating.mjs"() {
    "use client";

    bt(), DM(), dr(), ns(), a(N_, "useBaseUIFloating"), a(M_, "useFloatingWithStore");
  }
});
function Kv(e) {
  return Sr.engine.webkit && e.movementX === 0 && e.movementY === 0;
}
function hl(e, t, r) {
  switch (e) {
    case "vertical":
      return t;
    case "horizontal":
      return r;
    default:
      return t || r;
  }
}
function xl(e, t) {
  return hl(t, e === zd || e === Hm, e === Qa || e === Ja);
}
function bp(e, t, r) {
  return hl(t, e === Hm, r ? e === Qa : e === Ja) || e === "Enter" || e === " " || e === "";
}
function __(e, t, r) {
  return hl(t, r ? e === Qa : e === Ja, e === Hm);
}
function O_(e, t, r, o) {
  const n = r ? e === Ja : e === Qa,
    i = e === zd;
  return t === "both" || t === "horizontal" && o ? e === D_ : hl(t, n, i);
}
function Wv(e, t) {
  const {
      listRef: r,
      activeIndex: o,
      onNavigate: n = a(() => {}, "onNavigateProp"),
      enabled: i = !0,
      selectedIndex: c = null,
      allowEscape: s = !1,
      loopFocus: m = !1,
      nested: l = !1,
      rtl: u = !1,
      virtual: d = !1,
      focusItemOnOpen: p = "auto",
      focusItemOnHover: h = !0,
      openOnArrowKeyDown: f = !0,
      disabledIndices: g = void 0,
      orientation: x = "vertical",
      parentOrientation: v,
      id: w,
      resetOnPointerLeave: y = !0,
      externalTree: b,
      grid: C
    } = t,
    I = C != null,
    E = "rootStore" in e ? e.rootStore : e,
    S = E.useState("open"),
    T = E.useState("floatingElement"),
    k = E.useState("domReferenceElement"),
    A = E.context.dataRef,
    M = zm(T),
    R = $d(k),
    _ = Vr(M),
    B = ip(),
    G = il(b),
    j = ao.useRef(p),
    L = ao.useRef(c ?? -1),
    K = ao.useRef(null),
    V = ao.useRef(!0),
    W = Fe(Y => {
      n(L.current === -1 ? null : L.current, Y);
    }),
    ee = ao.useRef(!!T),
    Z = ao.useRef(S),
    z = ao.useRef(!1),
    ne = ao.useRef(!1),
    pe = ao.useRef(null),
    me = Vr(g),
    X = Vr(S),
    Le = Vr(c),
    we = Vr(y),
    Pe = Li(),
    Q = Li(),
    he = Fe(() => {
      function Y(fe) {
        d ? G?.events.emit("virtualfocus", fe) : pe.current = nl(fe, {
          sync: z.current,
          preventScroll: !0
        });
      }
      a(Y, "runFocus");
      const ce = r.current[L.current],
        J = ne.current;
      ce && Y(ce), (z.current ? fe => fe() : fe => Pe.request(fe))(() => {
        const fe = r.current[L.current] || ce;
        if (!fe) return;
        ce || Y(fe), oe && (J || !V.current) && fe.scrollIntoView?.({
          block: "nearest",
          inline: "nearest"
        });
      });
    });
  Oe(() => {
    A.current.orientation = x;
  }, [A, x]), Oe(() => {
    i && (S && T ? (L.current = c ?? -1, j.current && c != null && (ne.current = !0, W())) : ee.current && (L.current = -1, W()));
  }, [i, S, T, c, W]), Oe(() => {
    if (i) {
      if (!S) {
        z.current = !1;
        return;
      }
      if (T) if (o == null) {
        if (z.current = !1, Le.current != null) return;
        if (ee.current && (L.current = -1, he()), (!Z.current || !ee.current) && j.current && (K.current != null || j.current === !0 && K.current == null)) {
          let Y = 0;
          const ce = a(() => {
            r.current[0] == null ? (Y < 2 && (Y ? $ => Q.request($) : queueMicrotask)(ce), Y += 1) : (L.current = K.current == null || bp(K.current, x, u) || l ? Qd(r) : z0(r), K.current = null, W());
          }, "waitForListPopulated");
          ce();
        }
      } else Qc(r.current, o) || (L.current = o, he(), ne.current = !1);
    }
  }, [i, S, T, o, Le, l, r, x, u, W, he, Q]), Oe(() => {
    if (!i || T || !G || d || !ee.current) return;
    const Y = G.nodesRef.current,
      ce = Y.find(fe => fe.id === B)?.context?.elements.floating,
      J = ko(Dt(k ?? ce ?? null)),
      $ = Y.some(fe => fe.context && tt(fe.context.elements.floating, J));
    ce && !$ && V.current && ce.focus({
      preventScroll: !0
    });
  }, [i, T, k, G, B, d]), Oe(() => {
    Z.current = S, ee.current = !!T;
  }), Oe(() => {
    S || (K.current = null, j.current = p);
  }, [S, p]);
  const Te = o != null,
    Ce = Fe(Y => {
      if (!X.current) return;
      const ce = r.current.indexOf(Y.currentTarget);
      ce !== -1 && (L.current !== ce || o !== ce) && (L.current = ce, W(Y));
    }),
    ge = Fe(() => v ?? G?.nodesRef.current.find(Y => Y.id === B)?.context?.dataRef?.current.orientation),
    le = Fe(() => Qd(r, me.current)),
    re = Fe(Y => {
      if (V.current = !1, z.current = !0, Y.which === 229 || !X.current && Y.currentTarget === _.current) return;
      if (l && O_(Y.key, x, u, I)) {
        xl(Y.key, ge()) || Jt(Y), E.setOpen(!1, We(Ee.listNavigation, Y.nativeEvent)), Ht(k) && (d ? G?.events.emit("virtualfocus", k) : k.focus());
        return;
      }
      const ce = L.current,
        J = Qd(r, g),
        $ = z0(r, g);
      if (R || (Y.key === "Home" && (Jt(Y), L.current = J, W(Y)), Y.key === "End" && (Jt(Y), L.current = $, W(Y))), C != null) {
        const fe = C(Y, L.current, r, x, m, u, g, J, $);
        if (fe != null && (L.current = fe, W(Y)), x === "both") return;
      }
      if (xl(Y.key, x)) {
        if (Jt(Y), S && !d && ko(Y.currentTarget.ownerDocument) === Y.currentTarget) {
          L.current = bp(Y.key, x, u) ? J : $, W(Y);
          return;
        }
        bp(Y.key, x, u) ? m ? ce >= $ ? s && ce !== r.current.length ? L.current = -1 : (z.current = !1, L.current = J) : L.current = qr(r.current, {
          startingIndex: ce,
          disabledIndices: g
        }) : L.current = Math.min($, qr(r.current, {
          startingIndex: ce,
          disabledIndices: g
        })) : m ? ce <= J ? s && ce !== -1 ? L.current = r.current.length : (z.current = !1, L.current = $) : L.current = qr(r.current, {
          startingIndex: ce,
          decrement: !0,
          disabledIndices: g
        }) : L.current = Math.max(J, qr(r.current, {
          startingIndex: ce,
          decrement: !0,
          disabledIndices: g
        })), Qc(r.current, L.current) && (L.current = -1), W(Y);
      }
    }),
    oe = ao.useMemo(() => ({
      onFocus(ce) {
        z.current = !0, Ce(ce);
      },
      onClick: a(({
        currentTarget: ce
      }) => ce.focus({
        preventScroll: !0
      }), "onClick"),
      onMouseMove(ce) {
        Kv(ce) || (z.current = !0, ne.current = !1, h && Ce(ce));
      },
      onPointerLeave(ce) {
        if (!X.current || !V.current || ce.pointerType === "touch") return;
        z.current = !0;
        const J = ce.relatedTarget;
        if (!(!h || r.current.includes(J)) && we.current && (pe.current?.(), pe.current = null, L.current = -1, W(ce), !d)) {
          const $ = _.current,
            fe = ko(Dt($));
          $ && tt($, fe) && $.focus({
            preventScroll: !0
          });
        }
      }
    }), [Ce, X, _, h, r, W, we, d]),
    be = ao.useMemo(() => d && S && Te && {
      "aria-activedescendant": `${w}-${o}`
    }, [d, S, Te, w, o]),
    Re = ao.useMemo(() => ({
      ...(R ? {} : be),
      onKeyDown(Y) {
        if (Y.key === "Tab" && Y.shiftKey && S && !d) {
          const ce = Fr(Y.nativeEvent);
          if (ce && !tt(_.current, ce)) return;
          Jt(Y), E.setOpen(!1, We(Ee.focusOut, Y.nativeEvent)), Ht(k) && k.focus();
          return;
        }
        re(Y);
      },
      onPointerMove(Y) {
        Kv(Y) || (V.current = !0);
      }
    }), [be, re, _, R, E, S, d, k]),
    Se = ao.useMemo(() => {
      function Y($) {
        E.setOpen(!0, We(Ee.listNavigation, $.nativeEvent, $.currentTarget));
      }
      a(Y, "openOnNavigationKeyDown");
      function ce($) {
        p === "auto" && jm($.nativeEvent) && (j.current = !d);
      }
      a(ce, "checkVirtualMouse");
      function J($) {
        j.current = p, p === "auto" && Ud($.nativeEvent) && (j.current = !0);
      }
      return a(J, "checkVirtualPointer"), {
        onKeyDown($) {
          const fe = E.select("open");
          V.current = !1;
          const P = $.key.startsWith("Arrow"),
            O = __($.key, ge(), u),
            H = xl($.key, x),
            te = (l ? O : H) || $.key === "Enter" || $.key.trim() === "";
          if (d && fe) return re($);
          if (!(!fe && !f && P)) {
            if (te) {
              const F = xl($.key, ge());
              K.current = l && F ? null : $.key;
            }
            if (l) {
              O && (Jt($), fe ? (L.current = le(), W($)) : Y($));
              return;
            }
            H && (Le.current != null && (L.current = Le.current), Jt($), !fe && f ? Y($) : re($), fe && W($));
          }
        },
        onFocus($) {
          E.select("open") && !d && (L.current = -1, W($));
        },
        onPointerDown: J,
        onPointerEnter: J,
        onMouseDown: ce,
        onClick: ce
      };
    }, [re, p, le, l, W, E, f, x, ge, u, Le, d]),
    ue = ao.useMemo(() => ({
      ...be,
      ...Se
    }), [be, Se]);
  return ao.useMemo(() => i ? {
    reference: ue,
    floating: Re,
    item: oe,
    trigger: Se
  } : {}, [i, ue, Re, Se, oe]);
}
var D_,
  IZ = N({
    "useListNavigation.mjs"() {
      "use client";

      Fi(), bt(), so(), $t(), qc(), hn(), dr(), Xt(), Yt(), ns(), Jc(), Gd(), ya(), M5(), Za(), D_ = "Escape", a(Kv, "isStationaryWebKitPointer"), a(hl, "doSwitch"), a(xl, "isMainOrientationKey"), a(bp, "isMainOrientationToEndKey"), a(__, "isCrossOrientationOpenKey"), a(O_, "isCrossOrientationCloseKey"), a(Wv, "useListNavigation");
    }
  });
function $v(e, t) {
  const {
      listRef: r,
      elementsRef: o,
      activeIndex: n,
      onMatch: i,
      disabledIndices: c,
      onTyping: s,
      enabled: m = !0,
      resetMs: l = 750,
      selectedIndex: u = null
    } = t,
    d = "rootStore" in e ? e.rootStore : e,
    p = d.useState("open"),
    h = Eo(),
    f = mm.useRef(""),
    g = mm.useRef(u ?? n ?? -1),
    x = mm.useRef(null),
    v = Fe(b => {
      function C(_) {
        return o?.current[_];
      }
      a(C, "getElement");
      function I(_) {
        const B = C(_);
        return B && !tl(B) || B?.matches(":disabled") ? !1 : c == null || !el(zn, _, c);
      }
      a(I, "isItemAvailable");
      function E(_, B, G = 0) {
        if (_.length === 0) return -1;
        const j = (G % _.length + _.length) % _.length,
          L = B.toLowerCase();
        for (let K = 0; K < _.length; K += 1) {
          const V = (j + K) % _.length;
          if (!(!_[V]?.toLowerCase().startsWith(L) || !I(V))) return V;
        }
        return -1;
      }
      a(E, "getMatchingIndex");
      const S = r.current;
      if (f.current.length > 0 && b.key === " " && (Jt(b), s?.(!0)), f.current.length > 0 && f.current[0] !== " " && E(S, f.current) === -1 && b.key !== " " && s?.(!1), S == null || b.key.length !== 1 || b.ctrlKey || b.metaKey || b.altKey) return;
      p && b.key !== " " && (Jt(b), s?.(!0));
      const T = f.current === "";
      T && (g.current = u ?? n ?? -1), S.every((_, B) => _ && I(B) ? _[0]?.toLowerCase() !== _[1]?.toLowerCase() : !0) && f.current === b.key && (f.current = "", g.current = x.current), f.current += b.key, h.start(l, () => {
        f.current = "", g.current = x.current, s?.(!1);
      });
      const M = ((T ? u ?? n ?? -1 : g.current) ?? 0) + 1,
        R = E(S, f.current, M);
      R !== -1 ? (i?.(R), x.current = R) : b.key !== " " && (f.current = "", s?.(!1));
    }),
    w = Fe(b => {
      const C = b.relatedTarget,
        I = d.select("domReferenceElement"),
        E = d.select("floatingElement");
      tt(I, C) || tt(E, C) || (h.clear(), f.current = "", g.current = x.current, s?.(!1));
    });
  Oe(() => {
    !p && u !== null || (h.clear(), x.current = null, f.current !== "" && (f.current = ""));
  }, [p, u, h]);
  const y = mm.useMemo(() => ({
    onKeyDown: v,
    onBlur: w
  }), [v, w]);
  return mm.useMemo(() => m ? {
    reference: y,
    floating: y
  } : {}, [m, y]);
}
var TZ = N({
    "useTypeahead.mjs"() {
      "use client";

      bt(), $t(), wa(), yr(), Jc(), ya(), Za(), a($v, "useTypeahead");
    }
  }),
  zo = N({
    "index.mjs"() {
      iZ(), j5(), cZ(), sZ(), EZ(), IZ(), TZ(), DM();
    }
  });
function wp(e) {
  return Cd(19) ? e : e ? "true" : void 0;
}
var Yv = N({
    "inertValue.mjs"() {
      l0(), a(wp, "inertValue");
    }
  }),
  yp,
  Xv = N({
    "InternalBackdrop.mjs"() {
      yp = FK.forwardRef(a(function (t, r) {
        const {
          cutout: o,
          ...n
        } = t;
        let i;
        if (o) {
          const c = o.getBoundingClientRect();
          i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${c.left}px ${c.top}px,${c.left}px ${c.bottom}px,${c.right}px ${c.bottom}px,${c.right}px ${c.top}px,${c.left}px ${c.top}px)`;
        }
        return VK("div", {
          ref: r,
          role: "presentation",
          "data-base-ui-inert": "",
          ...n,
          style: {
            position: "fixed",
            inset: 0,
            userSelect: "none",
            WebkitUserSelect: "none",
            clipPath: i
          }
        });
      }, "InternalBackdrop"));
    }
  });
function gl(e, t) {
  return $c(e) ? e : t;
}
function qv(e, t, r) {
  return /hidden|clip/.test(e.getComputedStyle(gl(t, r)).overflowY);
}
function L_(e) {
  if (typeof document > "u") return !1;
  const t = Dt(e);
  return Gt(t).innerWidth - t.documentElement.clientWidth > 0;
}
function F_(e) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
  const r = Dt(e),
    o = r.documentElement,
    n = r.body,
    i = gl(o, n),
    c = i.style.overflowY,
    s = o.style.scrollbarGutter;
  o.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
  const m = i.offsetWidth;
  i.style.overflowY = "hidden";
  const l = i.offsetWidth;
  return i.style.overflowY = c, o.style.scrollbarGutter = s, m === l;
}
function V_(e) {
  const t = Dt(e),
    r = t.documentElement,
    o = t.body,
    n = gl(r, o),
    i = {
      overflowY: n.style.overflowY,
      overflowX: n.style.overflowX
    };
  return Object.assign(n.style, {
    overflowY: "hidden",
    overflowX: "hidden"
  }), () => {
    Object.assign(n.style, i);
  };
}
function B_(e) {
  const t = Dt(e),
    r = t.documentElement,
    o = t.body,
    n = Gt(r);
  let i = 0,
    c = 0,
    s = !1;
  const m = Sa.create();
  if (Sr.engine.webkit && (n.visualViewport?.scale ?? 1) !== 1) return () => {};
  function l() {
    const h = n.getComputedStyle(r),
      f = n.getComputedStyle(o),
      v = (h.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    i = r.scrollTop, c = r.scrollLeft, Qv = {
      scrollbarGutter: r.style.scrollbarGutter,
      overflowY: r.style.overflowY,
      overflowX: r.style.overflowX
    }, eb = r.style.scrollBehavior, Jv = {
      position: o.style.position,
      height: o.style.height,
      width: o.style.width,
      boxSizing: o.style.boxSizing,
      overflowY: o.style.overflowY,
      overflowX: o.style.overflowX,
      scrollBehavior: o.style.scrollBehavior
    };
    const w = r.scrollHeight > r.clientHeight,
      y = r.scrollWidth > r.clientWidth,
      b = h.overflowY === "scroll" || f.overflowY === "scroll",
      C = h.overflowX === "scroll" || f.overflowX === "scroll",
      I = Math.max(0, n.innerWidth - o.clientWidth),
      E = Math.max(0, n.innerHeight - o.clientHeight),
      S = parseFloat(f.marginTop) + parseFloat(f.marginBottom),
      T = parseFloat(f.marginLeft) + parseFloat(f.marginRight),
      k = gl(r, o);
    if (s = F_(e), s) {
      r.style.scrollbarGutter = v, k.style.overflowY = "hidden", k.style.overflowX = "hidden";
      return;
    }
    Object.assign(r.style, {
      scrollbarGutter: v,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (w || b) && (r.style.overflowY = "scroll"), (y || C) && (r.style.overflowX = "scroll"), Object.assign(o.style, {
      position: "relative",
      height: S || E ? `calc(100dvh - ${S + E}px)` : "100dvh",
      width: T || I ? `calc(100vw - ${T + I}px)` : "100vw",
      boxSizing: "border-box",
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), o.scrollTop = i, o.scrollLeft = c, r.setAttribute("data-base-ui-scroll-locked", ""), r.style.scrollBehavior = "unset";
  }
  a(l, "lockScroll");
  function u() {
    Object.assign(r.style, Qv), Object.assign(o.style, Jv), s || (r.scrollTop = i, r.scrollLeft = c, r.removeAttribute("data-base-ui-scroll-locked"), r.style.scrollBehavior = eb);
  }
  a(u, "cleanup");
  function d() {
    u(), m.request(l);
  }
  a(d, "handleResize"), l();
  const p = Vt(n, "resize", d);
  return () => {
    m.cancel(), u(), typeof n.removeEventListener == "function" && p();
  };
}
function Zv(e = !0, t = null) {
  Oe(() => {
    if (e) return j_.acquire(t);
  }, [e, t]);
}
var Qv,
  Jv,
  eb,
  U_,
  j_,
  H_ = N({
    "useScrollLock.mjs"() {
      "use client";

      dr(), Gm(), hn(), so(), bt(), wa(), Fi(), Qv = {}, Jv = {}, eb = "", a(gl, "getViewportScroller"), a(qv, "isPageScrollLocked"), a(L_, "hasInsetScrollbars"), a(F_, "supportsStableScrollbarGutter"), a(V_, "preventScrollOverlayScrollbars"), a(B_, "preventScrollInsetScrollbars"), U_ = class {
        static {
          a(this, "ScrollLocker");
        }
        lockCount = 0;
        restore = null;
        timeoutLock = Xc.create();
        timeoutUnlock = Xc.create();
        acquire(e) {
          return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
        }
        release = a(() => {
          this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
        }, "release");
        unlock = a(() => {
          this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
        }, "unlock");
        lock(e) {
          if (this.lockCount === 0 || this.restore !== null) return;
          const t = Dt(e),
            r = t.documentElement,
            o = t.body,
            n = Gt(r);
          if (qv(n, r, o)) {
            const c = new n.MutationObserver(() => {
                qv(n, r, o) || (c.disconnect(), this.restore = null, this.lock(e));
              }),
              s = {
                attributes: !0
              };
            c.observe(r, s), c.observe(o, s), this.restore = () => c.disconnect();
            return;
          }
          const i = Sr.os.ios || !L_(e);
          this.restore = i ? V_(e) : B_(e);
        }
      }, j_ = new U_(), a(Zv, "useScrollLock");
    }
  });
function z_(e) {
  const t = hx.useRef(""),
    r = hx.useCallback(n => {
      n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
    }, [e]);
  return {
    onClick: hx.useCallback(n => {
      if (n.detail === 0) {
        e(n, "keyboard");
        return;
      }
      "pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "";
    }, [e]),
    onPointerDown: r
  };
}
var RZ = N({
  "useEnhancedClickHandler.mjs"() {
    "use client";

    a(z_, "useEnhancedClickHandler");
  }
});
function qn(e, t) {
  const r = BK.useRef(e),
    o = Fe(t);
  Oe(() => {
    r.current !== e && o(r.current), r.current = e;
  }, [e, o]);
}
var Sp = N({
  "useValueChanged.mjs"() {
    "use client";

    bt(), $t(), a(qn, "useValueChanged");
  }
});
function tb(e, t) {
  const r = Fe((i, c) => {
      (typeof e == "function" ? e() : e) || t(c || (Sr.os.ios ? "touch" : ""));
    }),
    {
      onClick: o,
      onPointerDown: n
    } = z_(r);
  return xx.useMemo(() => ({
    onClick: o,
    onPointerDown: n
  }), [o, n]);
}
function rb(e) {
  const [t, r] = xx.useState(null),
    o = tb(e, r);
  return qn(e, n => {
    n && !e && r(null);
  }), xx.useMemo(() => ({
    openMethod: t,
    triggerProps: o
  }), [t, o]);
}
var ob = N({
  "useOpenInteractionType.mjs"() {
    "use client";

    $t(), RZ(), hn(), Sp(), a(tb, "useOpenMethodTriggerProps"), a(rb, "useOpenInteractionType");
  }
});
function G_(e, t) {
  return a(function (o) {
    const n = [];
    for (const i of [e, t]) if (i != null) if (typeof i == "function") {
      const c = i(o);
      typeof c == "function" ? n.push(c) : o != null && n.push(a(function () {
        i(null);
      }, "releaseCallbackRef"));
    } else i.current = o, o != null && n.push(a(function () {
      i.current = null;
    }, "releaseObjectRef"));
    if (n.length !== 0) return a(function () {
      for (const c of n) c();
    }, "releaseMergedRefs");
  }, "mergedRef");
}
function cs(e, t) {
  return UK(a(function () {
    return G_(e, t);
  }, "createMergedRef"), [e, t]);
}
var nb = N({
    "use-merged-ref.js"() {
      "use client";

      a(G_, "mergeRefs"), a(cs, "useMergedRef");
    }
  }),
  fo = N({
    "use-translation.js"() {
      "use client";

      Wg();
    }
  });
function ab({
  direction: e = "both"
} = {}) {
  const t = HK(null);
  return jK(r => {
    if (t.current?.(), t.current = null, !r) return;
    K_(), r.style.setProperty("mask-image", sb), r.style.setProperty("-webkit-mask-image", sb), r.style.setProperty("--x-fade-top", "0px"), r.style.setProperty("--x-fade-bottom", "0px");
    const o = W_(r, e) ?? $_(r, e);
    t.current = () => {
      o();
      for (const n of ["mask-image", "-webkit-mask-image", "--x-fade-top", "--x-fade-bottom"]) r.style.removeProperty(n);
    };
  }, [e]);
}
function K_() {
  try {
    for (const e of ["--x-fade-top", "--x-fade-bottom"]) CSS.registerProperty({
      name: e,
      syntax: "<length>",
      inherits: !1,
      initialValue: "0px"
    });
  } catch {}
}
function Cp(e, {
  onResize: t,
  onMutate: r
}) {
  const o = new ResizeObserver(t);
  o.observe(e);
  for (const i of e.children) o.observe(i);
  const n = new MutationObserver(i => {
    for (const c of i) {
      for (const s of c.addedNodes) s instanceof Element && o.observe(s);
      for (const s of c.removedNodes) s instanceof Element && o.unobserve(s);
    }
    r();
  });
  return n.observe(e, {
    childList: !0
  }), () => {
    o.disconnect(), n.disconnect();
  };
}
function W_(e, t) {
  if (globalThis.ScrollTimeline === void 0 || !("animate" in e)) return null;
  const r = new ScrollTimeline({
    source: e,
    axis: "block"
  });
  let o = [];
  function n() {
    for (const c of o) c.cancel();
    o = [], t !== "bottom" && o.push(e.animate({
      "--x-fade-top": ["0px", ss]
    }, {
      timeline: r,
      fill: "both",
      rangeStart: "0px",
      rangeEnd: ss
    })), t !== "top" && o.push(e.animate({
      "--x-fade-bottom": [ss, "0px"]
    }, {
      timeline: r,
      fill: "both",
      rangeStart: `calc(100% - ${ss})`,
      rangeEnd: "100%"
    }));
  }
  a(n, "start"), n();
  const i = Cp(e, {
    onResize: n,
    onMutate: n
  });
  return () => {
    i();
    for (const c of o) c.cancel();
  };
}
function $_(e, t) {
  const r = new Map(),
    o = {
      content: 0,
      sizesStale: !0,
      viewport: 0
    };
  let n = 0;
  function i() {
    o.sizesStale && ib(e, o), X_(e, r, Y_(e.scrollTop, o.viewport, o.content, t));
  }
  a(i, "tick");
  function c() {
    cancelAnimationFrame(n), n = requestAnimationFrame(i);
  }
  a(c, "schedule"), i(), e.addEventListener("scroll", c, {
    passive: !0
  });
  const s = Cp(e, {
    onResize() {
      ib(e, o), c();
    },
    onMutate() {
      o.sizesStale = !0, c();
    }
  });
  return () => {
    cancelAnimationFrame(n), e.removeEventListener("scroll", c), s();
    for (const m of r.values()) m.cancel();
  };
}
function Y_(e, t, r, o) {
  const n = Z_[o];
  return {
    bottom: n.bottom && e + t < r - 1,
    top: n.top && e > 0
  };
}
function X_(e, t, r) {
  cb(e, t, "--x-fade-top", r.top), cb(e, t, "--x-fade-bottom", r.bottom);
}
function ib(e, t) {
  t.viewport = e.clientHeight, t.content = e.scrollHeight, t.sizesStale = !1;
}
function cb(e, t, r, o) {
  const n = o ? ss : "0px",
    i = e.style.getPropertyValue(r);
  if (i === n) return;
  e.style.setProperty(r, n);
  const c = t.get(r),
    s = c?.playState === "running" && getComputedStyle(e).getPropertyValue(r) || i;
  c?.cancel(), "animate" in e && t.set(r, e.animate({
    [r]: [s, n]
  }, {
    duration: q_,
    easing: "ease-out"
  }));
}
var ss,
  q_,
  sb,
  Z_,
  mb = N({
    "fade.js"() {
      "use client";

      ss = "32px", q_ = 150, sb = "linear-gradient(to bottom, transparent 0, black var(--x-fade-top), black calc(100% - var(--x-fade-bottom)), transparent 100%)", Z_ = {
        both: {
          bottom: !0,
          top: !0
        },
        bottom: {
          bottom: !0,
          top: !1
        },
        top: {
          bottom: !1,
          top: !0
        }
      }, a(ab, "useFade"), a(K_, "registerFadeProperties"), a(Cp, "observeContent"), a(W_, "driveByScroll"), a($_, "driveByMeasuring"), a(Y_, "fadeState"), a(X_, "paint"), a(ib, "readSizes"), a(cb, "paintEdge");
    }
  });
function Q_(e) {
  return () => {};
}
function lb() {
  return eO;
}
function J_() {
  return Promise.resolve();
}
function Ep(e) {
  const {
      client: t
    } = jt(),
    r = t.capabilities.authed,
    o = e?.provider,
    n = e?.teamId,
    i = GK(() => !r || o === void 0 ? null : t.observePaymentMethods(n === void 0 ? {
      provider: o
    } : {
      provider: o,
      teamId: n
    }), [r, t, o, n]);
  zK(() => () => i?.dispose(), [i]);
  const c = KK(i === null ? Q_ : i.subscribe, i === null ? lb : i.getSnapshot, i === null ? lb : i.getSnapshot);
  return {
    status: c.status,
    paymentMethods: c.data?.paymentMethods ?? ub,
    isRevalidating: c.isRevalidating,
    error: c.error,
    refresh: i?.refresh ?? J_
  };
}
var ub,
  eO,
  db = N({
    "use-payment-methods.js"() {
      "use client";

      xr(), ub = [], eO = {
        status: "success",
        data: {
          paymentMethods: ub
        },
        isRevalidating: !1
      }, a(Q_, "subscribeIdle"), a(lb, "getIdleSnapshot"), a(J_, "refreshIdle"), a(Ep, "usePaymentMethods");
    }
  });
function tO() {
  const {
      client: e
    } = jt(),
    t = $K(() => e.servesStripePublishableKey ? e.observeStripePublishableKey() : null, [e]);
  WK(() => () => t?.dispose(), [t]);
  const r = t ?? oO,
    o = YK(r.subscribe, r.getSnapshot, r.getSnapshot);
  return {
    status: o.status,
    publishableKey: o.data,
    error: o.error,
    refresh: r.refresh
  };
}
var rO,
  oO,
  AZ = N({
    "use-stripe-publishable-key.js"() {
      "use client";

      xr(), rO = {
        status: "error",
        isRevalidating: !1
      }, oO = {
        subscribe() {
          return a(function () {}, "unsubscribe");
        },
        getSnapshot() {
          return rO;
        },
        refresh() {
          return Promise.resolve();
        }
      }, a(tO, "useStripePublishableKey");
    }
  });
function nO(e, t) {
  return e === void 0 ? void 0 : aO[e]?.(t);
}
var aO,
  PZ = N({
    "checkout-error-message.js"() {
      aO = {
        AUTHENTICATION_EXPIRED: a(e => e("The verification wasn't finished in time. Try again or use a different card."), "AUTHENTICATION_EXPIRED"),
        AUTHENTICATION_FAILED: a(e => e("Your bank couldn't verify this payment. Try again or use a different card."), "AUTHENTICATION_FAILED"),
        AUTHORIZATION_REVOKED: a(e => e("The authorization for this payment method was withdrawn. Try again to authorize it, or use a different payment method."), "AUTHORIZATION_REVOKED"),
        CARD_NOT_SUPPORTED: a(e => e("This card can't be used for this purchase. Try a different card."), "CARD_NOT_SUPPORTED"),
        EXPIRED_CARD: a(e => e("This card has expired. Try a different card."), "EXPIRED_CARD"),
        INCORRECT_CVC: a(e => e("The security code is incorrect. Enter your card again."), "INCORRECT_CVC"),
        INCORRECT_NUMBER: a(e => e("The card number is incorrect. Enter your card again."), "INCORRECT_NUMBER"),
        INCORRECT_POSTAL_CODE: a(e => e("The postal code doesn't match your card. Check your billing address and try again."), "INCORRECT_POSTAL_CODE"),
        INSUFFICIENT_FUNDS: a(e => e("Your card has insufficient funds. Try a different card."), "INSUFFICIENT_FUNDS"),
        LIMIT_EXCEEDED: a(e => e("This charge is over your card's limit. Try a different card."), "LIMIT_EXCEEDED"),
        TRY_AGAIN_LATER: a(e => e("Your bank couldn't process this payment right now. Try again or use a different card."), "TRY_AGAIN_LATER")
      }, a(nO, "declineReasonMessage");
    }
  });
function iO(e) {
  return Object.hasOwn(gb, e);
}
function pb(e, t) {
  const r = nO(e.declineReason, t);
  return r !== void 0 ? r : iO(e.code) ? gb[e.code](t) : e.retriable ? t("Something went wrong. Try again.") : t("This change couldn\u2019t be completed.");
}
function kp(e, t) {
  if (e.paymentType === "sepa_debit" && e.last4 !== void 0) return `${t("SEPA Direct Debit")} \u2022\u2022\u2022\u2022 ${e.last4}`;
  if (e.displayBrand !== void 0 && e.last4 !== void 0) return `${e.displayBrand.charAt(0).toUpperCase() + e.displayBrand.slice(1)} \u2022\u2022\u2022\u2022 ${e.last4}`;
  const r = kO[e.paymentType];
  return r !== void 0 ? r(t) : e.paymentType;
}
function fb(e, t = Date.now()) {
  return e.expMonth === void 0 || e.expYear === void 0 ? !1 : t >= Date.UTC(e.expYear, e.expMonth, 1);
}
function cO(e, t) {
  if (e.expMonth === void 0 || e.expYear === void 0) return;
  const r = `${String(e.expMonth).padStart(2, "0")}/${e.expYear}`;
  return fb(e) ? t("Expired {expiry}", {
    expiry: r
  }) : t("Expires {expiry}", {
    expiry: r
  });
}
function sO() {
  let e = null;
  const t = new Set();
  return {
    handle: a(() => e, "handle"),
    whenRegistered(r) {
      if (e !== null) return Promise.resolve(e);
      const {
          promise: o,
          resolve: n
        } = Promise.withResolvers(),
        i = setTimeout(() => {
          t.delete(c), n(null);
        }, r);
      function c(s) {
        clearTimeout(i), n(s);
      }
      return a(c, "settle"), t.add(c), o;
    },
    register(r) {
      if (e !== null && e !== r) throw new Error("a PaymentMethodsProvider supports one registered setup handler at a time");
      e = r;
      for (const o of t) o(r);
      return t.clear(), a(function () {
        e === r && (e = null);
      }, "unregister");
    }
  };
}
function hb() {
  const e = qK(vb);
  if (!e) throw new Error("payment method parts require a <PaymentMethodsProvider> ancestor");
  return e;
}
function gr() {
  return hb().management;
}
function mO(e) {
  const {
    setupHandler: t
  } = hb();
  QK(() => e === null ? void 0 : t.register(e), [t, e]);
}
function lO() {
  let e = {
    add: {
      status: "idle"
    },
    attempts: {},
    mounted: !1,
    onFixed: void 0,
    onRosterChange: void 0
  };
  return {
    pending: new Set(),
    read: a(() => e, "read"),
    write(t) {
      e = {
        ...e,
        ...t
      };
    }
  };
}