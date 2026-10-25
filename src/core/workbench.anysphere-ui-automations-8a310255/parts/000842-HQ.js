function HQ(r, e) {
  if (r === null) return null;
  const {
    activeElement: a,
    body: s,
    defaultView: l
  } = r;
  return l === null || !(a instanceof l.HTMLElement) || a === s || a === e ? null : a;
}
i(HQ, "captureFocusedElement");
function ZVt(r, e) {
  return e.some(a => a?.contains(r) === !0);
}
i(ZVt, "isInsidePopups");
function jjr(r, e) {
  const a = HQ(r);
  return a !== null && !ZVt(a, e);
}
i(jjr, "focusLeftPopups");
function Ljr(r) {
  return r.closest('[data-component="menu-popup-content"]');
}
i(Ljr, "menuPopupContentOf"), Gi();
function Kbe(r) {
  return Ui(r.defaultTagName ?? "div", r, r);
}
i(Kbe, "useRender");
var i6 = {};
Qr(i6, {
  Arrow: () => Zjr,
  Backdrop: () => Kjr,
  Handle: () => Jjr,
  Popup: () => Vjr,
  Portal: () => Gjr,
  Positioner: () => Hjr,
  Root: () => qjr,
  Trigger: () => Wjr,
  Viewport: () => Xjr,
  createHandle: () => Qjr
}), Co();
var KVt = qZn.createContext(void 0);
KVt.displayName = "PreviewCardRootContext";
function L$(r) {
  const e = qZn.useContext(KVt);
  if (e === void 0 && !r) throw new Error("Base UI: PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>.");
  return e;
}
i(L$, "usePreviewCardRootContext"), Hc(), tc(), tc();
var LEi = 600,
  Djr = 300,
  Fjr = {
    ...RHt,
    instantType: i(r => r.instantType, "instantType"),
    adaptiveOrigin: i(r => r.adaptiveOrigin, "adaptiveOrigin"),
    closeDelay: i(r => r.closeDelay, "closeDelay")
  },
  Ojr = class extends Eq {
    constructor(e, a, s) {
      const l = new Aq();
      super(XVt(e, l, a, s), YVt(l), Fjr), Ye(this, "setOpen", i((u, p) => {
        const {
          inlineRectCoordsRef: m
        } = this.context;
        $Ht(this, u, p, {
          onBeforeDispatch() {
            const b = p.event;
            u && p.reason === fr.triggerHover && p.trigger && "clientX" in b && "clientY" in b && m.current?.element !== p.trigger && wHt(m, p.trigger, b.clientX, b.clientY);
          }
        });
      }, "setOpen"));
    }
  };
i(Ojr, "PreviewCardStore");
var DEi = Ojr;
function zjr() {
  const r = new Aq();
  return new DHt(Object.freeze(XVt(void 0, r)), Object.freeze(YVt(r)), Fjr);
}
i(zjr, "createNullPreviewCardStore");
function XVt(r, e, a, s = !1) {
  return {
    ...nDe(e, a, s),
    instantType: void 0,
    adaptiveOrigin: void 0,
    closeDelay: Djr,
    ...r
  };
}
i(XVt, "createInitialState");
function YVt(r) {
  return {
    popupRef: Ggi.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerElements: r,
    inlineRectCoordsRef: {
      current: void 0
    }
  };
}
i(YVt, "createInitialContext");
function JVt(r) {
  const {
      open: e,
      defaultOpen: a = !1,
      onOpenChange: s,
      onOpenChangeComplete: l,
      actionsRef: u,
      handle: p,
      triggerId: m,
      defaultTriggerId: b = null,
      children: g
    } = r,
    _ = CHt((I, R) => new DEi({
      open: a,
      openProp: e,
      activeTriggerId: b,
      triggerIdProp: m
    }, I, R));
  _.useControlledProp("openProp", e), _.useControlledProp("triggerIdProp", m), _.useContextCallback("onOpenChange", s), _.useContextCallback("onOpenChangeComplete", l);
  const k = _.useState("open"),
    x = _.useState("activeTriggerId"),
    C = _.useState("mounted"),
    E = _.useState("payload");
  QLe(_, {
    closeOnActiveTriggerUnmount: !0
  });
  const {
    forceUnmount: A
  } = eDe(k, _, () => {
    _.context.inlineRectCoordsRef.current = void 0;
  });
  Lr(() => {
    k && x == null && _.set("payload", void 0);
  }, [_, x, k]), Ugi.useImperativeHandle(u, () => ({
    unmount: A,
    close: i(() => _.setOpen(!1, Yi(fr.imperativeAction)), "close")
  }), [A, _]);
  const $ = k || C;
  return Wgi(KVt.Provider, {
    value: _,
    children: [p && Mpe(YLe, {
      handle: p,
      store: _
    }), $ && Mpe(Bjr, {
      store: _
    }), typeof g == "function" ? g({
      payload: E
    }) : g]
  });
}
i(JVt, "PreviewCardRootComponent");
function Bjr({
  store: r
}) {
  const e = r.useState("floatingRootContext"),
    a = OQ(e);
  return tDe(r, {
    activeTriggerProps: a.reference,
    inactiveTriggerProps: a.trigger,
    popupProps: a.floating
  }), null;
}
i(Bjr, "PreviewCardInteractions");
var qjr = pbe(i(function (e) {
  return L$(!0) ? Mpe(JVt, {
    ...e
  }) : Mpe(dHt, {
    children: Mpe(JVt, {
      ...e
    })
  });
}, "PreviewCardRoot"));
qjr.displayName = "PreviewCardRoot";
var QVt = UZn.createContext(void 0);
QVt.displayName = "PreviewCardPortalContext";
function Ujr() {
  const r = UZn.useContext(QVt);
  if (r === void 0) throw new Error("Base UI: <PreviewCard.Portal> is missing.");
  return r;
}
i(Ujr, "usePreviewCardPortalContext");
var Gjr = Hgi.forwardRef(i(function (e, a) {
  const {
    keepMounted: s = !1,
    ...l
  } = e;
  return L$().useState("mounted") || s ? GZn(QVt.Provider, {
    value: s,
    children: GZn(UHt, {
      ref: a,
      ...l
    })
  }) : null;
}, "PreviewCardPortal"));
Gjr.displayName = "PreviewCardPortal", Gi(), Xm();
var Wjr = ILe(i(function (e, a) {
  const {
      render: s,
      className: l,
      delay: u,
      closeDelay: p,
      id: m,
      payload: b,
      handle: g,
      style: _,
      ...k
    } = e,
    x = L$(!0),
    E = rDe(g) ?? x;
  if (!E) throw new Error("Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle.");
  const A = um(m),
    $ = E.useState("isTriggerActive", A),
    I = E.useState("isOpenedByTrigger", A),
    R = E.useState("floatingRootContext"),
    M = E.context.inlineRectCoordsRef,
    P = Vgi.useRef(null),
    j = u ?? LEi,
    L = p ?? Djr,
    {
      registerTrigger: z,
      isMountedByThisTrigger: B
    } = JLe(A, P, E, {
      payload: b,
      closeDelay: L
    }),
    F = $be(R, {
      mouseOnly: !0,
      move: !1,
      handleClose: jbe(),
      delay: i(() => ({
        open: j,
        close: L
      }), "delay"),
      triggerElementRef: P,
      isActiveTrigger: $,
      isClosing: i(() => E.select("transitionStatus") === "ending", "isClosing")
    }),
    q = iDe(R, {
      delay: j
    }),
    H = {
      open: I
    },
    Z = E.useState("triggerProps", B),
    V = SRr(M, I);
  return Ui("a", e, {
    state: H,
    ref: [a, z, P],
    props: [F, q.reference, Z, V, {
      id: A
    }, k],
    stateAttributesMapping: hbe
  });
}, "PreviewCardTrigger"));
Wjr.displayName = "PreviewCardTrigger", Co();
var eZt = WZn.createContext(void 0);
eZt.displayName = "PreviewCardPositionerContext";
function RDe() {
  const r = WZn.useContext(eZt);
  if (r === void 0) throw new Error("Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>.");
  return r;
}
i(RDe, "usePreviewCardPositionerContext");
var Hjr = Zgi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      anchor: u,
      positionMethod: p = "absolute",
      side: m = "bottom",
      align: b = "center",
      sideOffset: g = 0,
      alignOffset: _ = 0,
      collisionBoundary: k = "clipping-ancestors",
      collisionPadding: x = 5,
      arrowPadding: C = 5,
      sticky: E = !1,
      disableAnchorTracking: A = !1,
      collisionAvoidance: $ = rHt,
      style: I,
      ...R
    } = e,
    M = L$(),
    P = Ujr(),
    j = VLe(),
    L = M.useState("open"),
    z = M.useState("mounted"),
    B = M.useState("floatingRootContext"),
    F = M.useState("instantType"),
    q = M.useState("transitionStatus"),
    H = M.useState("adaptiveOrigin"),
    Z = M.context.inlineRectCoordsRef,
    V = BQ({
      anchor: u,
      floatingRootContext: B,
      positionMethod: p,
      mounted: z,
      side: m,
      sideOffset: g,
      align: b,
      alignOffset: _,
      arrowPadding: C,
      collisionBoundary: k,
      collisionPadding: x,
      sticky: E,
      disableAnchorTracking: A,
      keepMounted: P,
      nodeId: j,
      collisionAvoidance: $,
      adaptiveOrigin: H,
      inline: ERr(Z)
    }),
    K = V.update;
  Lr(() => {
    L && z && K();
  }, [L, z, K]);
  const X = {
      open: L,
      side: V.side,
      align: V.align,
      anchorHidden: V.anchorHidden,
      instant: F
    },
    J = qQ(e, X, {
      styles: V.positionerStyles,
      transitionStatus: q,
      props: R,
      refs: [a, M.useStateSetter("positionerElement")],
      hidden: !z,
      inert: !L
    });
  return HZn(eZt.Provider, {
    value: V,
    children: HZn(uHt, {
      id: j,
      children: J
    })
  });
}, "PreviewCardPositioner"));
Hjr.displayName = "PreviewCardPositioner", Gi();
var Vjr = Kgi.forwardRef(i(function (e, a) {
  const {
      className: s,
      render: l,
      style: u,
      ...p
    } = e,
    m = L$(),
    {
      side: b,
      align: g
    } = RDe(),
    _ = m.useState("open"),
    k = m.useState("instantType"),
    x = m.useState("transitionStatus"),
    C = m.useState("popupProps"),
    E = m.useState("floatingRootContext"),
    A = m.useState("closeDelay");
  return jb({
    open: _,
    ref: m.context.popupRef,
    onComplete() {
      _ && m.context.onOpenChangeComplete?.(!0);
    }
  }), sDe(E, {
    closeDelay: A
  }), Ui("div", e, {
    state: {
      open: _,
      side: b,
      align: g,
      instant: k,
      transitionStatus: x
    },
    ref: [a, m.context.popupRef, m.useStateSetter("popupElement")],
    props: [Sbe, C, Tq(x), p],
    stateAttributesMapping: PQ
  });
}, "PreviewCardPopup"));
Vjr.displayName = "PreviewCardPopup", Gi();
var Zjr = Xgi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = L$(),
    {
      arrowRef: b,
      side: g,
      align: _,
      arrowUncentered: k,
      arrowStyles: x
    } = RDe(),
    E = {
      open: m.useState("open"),
      side: g,
      align: _,
      uncentered: k
    };
  return Ui("div", e, {
    state: E,
    ref: [b, a],
    props: [{
      style: x,
      "aria-hidden": !0
    }, p],
    stateAttributesMapping: p8
  });
}, "PreviewCardArrow"));
Zjr.displayName = "PreviewCardArrow", Gi();
var Kjr = Ygi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = L$(),
    b = m.useState("open"),
    g = m.useState("mounted"),
    _ = m.useState("transitionStatus");
  return Ui("div", e, {
    state: {
      open: b,
      transitionStatus: _
    },
    ref: [a],
    props: [{
      role: "presentation",
      hidden: !g,
      style: {
        pointerEvents: "none",
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, p],
    stateAttributesMapping: PQ
  });
}, "PreviewCardBackdrop"));
Kjr.displayName = "PreviewCardBackdrop", Gi();
var Xjr = Jgi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      children: p,
      ...m
    } = e,
    b = L$(),
    g = RDe(),
    _ = b.useState("instantType"),
    {
      children: k,
      state: x
    } = fDe({
      store: b,
      side: g.side,
      children: p
    }),
    C = {
      activationDirection: x.activationDirection,
      transitioning: x.transitioning,
      instant: _
    };
  return Ui("div", e, {
    state: C,
    ref: a,
    props: [m, {
      children: k
    }],
    stateAttributesMapping: JHt
  });
}, "PreviewCardViewport"));
Xjr.displayName = "PreviewCardViewport";
var Yjr = class extends _Ht {
  constructor() {
    super(zjr(), "PreviewCard");
  }
  open(e) {
    this.openByTrigger(e);
  }
  close() {
    this.closePopup();
  }
  get isOpen() {
    return this.attachedStore?.select("open") ?? !1;
  }
};
i(Yjr, "PreviewCardHandle");
var Jjr = Yjr;
function Qjr() {
  return new Jjr();
}
i(Qjr, "createPreviewCardHandle"), zo(), td();
function k3(r, e, a, s) {
  const l = nbi(16),
    [u, p] = ibi(e),
    m = nEt(a),
    b = nEt(u),
    g = r !== void 0,
    _ = nEt(g);
  let k, x;
  l[0] !== a ? (k = i(() => {
    m.current = a;
  }, "t0"), x = [a], l[0] = a, l[1] = k, l[2] = x) : (k = l[1], x = l[2]), rbi(k, x);
  let C, E;
  l[3] !== u ? (C = i(() => {
    b.current !== u && m.current?.(u), b.current = u;
  }, "t2"), E = [u], l[3] = u, l[4] = C, l[5] = E) : (C = l[4], E = l[5]), VZn(C, E);
  let A, $;
  l[6] !== s || l[7] !== g ? (A = i(() => {
    const j = _.current;
    j !== g && console.warn(`${s} is changing from ${j ? "controlled" : "uncontrolled"} to ${g ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), _.current = g;
  }, "t4"), $ = [s, g], l[6] = s, l[7] = g, l[8] = A, l[9] = $) : (A = l[8], $ = l[9]), VZn(A, $);
  const I = g ? r : u;
  let R;
  l[10] !== r || l[11] !== g ? (R = i(j => {
    if (!g) {
      p(j);
      return;
    }
    const L = typeof j == "function" ? j(r) : j;
    L !== r && m.current?.(L);
  }, "t6"), l[10] = r, l[11] = g, l[12] = R) : R = l[12];
  const M = R;
  let P;
  return l[13] !== M || l[14] !== I ? (P = [I, M], l[13] = M, l[14] = I, l[15] = P) : P = l[15], P;
}
i(k3, "useControllableState"), s3(), BT();
var eLr = "never",
  tLr = 250,
  tZt = {
    base: {
      kVAEAm: "ui-1n2onr6",
      kfSwDN: "ui-1hx0egp",
      kfzvcC: "ui-67bb7w",
      k3XXqK: "ui-1t137rt",
      $$css: !0
    },
    width: i(r => [{
      kzqmXN: r != null ? "ui-5lhr3w" : r,
      $$css: !0
    }, {
      "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(r)
    }], "width"),
    maxWidth: i(r => [{
      ks0D6T: r != null ? "ui-f68679" : r,
      $$css: !0
    }, {
      "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(r)
    }], "maxWidth")
  },
  FEi = {
    base: {
      kB7OPa: "ui-9f619",
      $$css: !0
    }
  },
  OEi = 'a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]';
function nZt(r) {
  return [...r.querySelectorAll(OEi)].filter(e => e.tabIndex >= 0 && !e.hasAttribute("disabled") && e.closest("[inert]") === null);
}
i(nZt, "tabbableElementsIn");
var zEi = '[role="menu"], [role="menubar"], [role="listbox"], [role="grid"], [role="tree"], [role="treegrid"], [role="toolbar"], [role="tablist"], [role="radiogroup"]';
function nLr(r, e) {
  if (e === null || !("relatedTarget" in r)) return !1;
  const a = r.relatedTarget;
  return a !== null && typeof a.nodeType == "number" ? e.contains(a) : !1;
}
i(nLr, "isFocusFrom");
function rLr(r) {
  const e = BZn(81),
    {
      ariaLabel: a,
      labelledBy: s,
      close: l,
      onKeyDown: u,
      popupRef: p,
      content: m,
      contentStyle: b,
      isOpen: g,
      maxHeight: _,
      maxWidth: k,
      offset: x,
      placement: C,
      sameAxisOnly: E,
      scrollbarVisibility: A,
      surfaceClassName: $,
      surfaceStyle: I,
      width: R
    } = r,
    {
      portalLayerStyles: M
    } = o3("tooltip", !0),
    {
      side: P,
      align: j,
      sideOffset: L,
      alignOffset: z,
      collisionAvoidance: B,
      positionMethod: F
    } = KP(C ?? yDe, x, E);
  let q;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (q = $q(AMr), e[0] = q) : q = e[0];
  const H = q;
  let Z, V, K, X, J, te, ne, ie, W, oe, le, Q, ce, de, pe, ye, ue, ge, we, Ce, Ae, Se, je, He;
  if (e[1] !== j || e[2] !== z || e[3] !== a || e[4] !== B || e[5] !== b || e[6] !== g || e[7] !== s || e[8] !== _ || e[9] !== k || e[10] !== u || e[11] !== p || e[12] !== M || e[13] !== F || e[14] !== A || e[15] !== P || e[16] !== L || e[17] !== $ || e[18] !== I || e[19] !== R) {
    const Ie = _n(gDe, tZt.base, GQ, tZt.width(R), k !== void 0 && tZt.maxWidth(k), I);
    X = _n(TMr, FEi.base, b), K = i6.Positioner, ie = j, W = z, oe = H.className, le = B, Q = 8, ce = F, de = P, ye = L, e[44] !== M ? (ue = {
      ...H.style,
      ...M
    }, e[44] = M, e[45] = ue) : ue = e[45], V = i6.Popup, Ce = a, Ae = s, Se = Wr("ui-preview-card", $, Ie.className), je = g ? "Escape" : void 0, He = u, J = p, te = "dialog", ne = Ie.style, Z = z4, ge = _, we = A, pe = Wr("ui-preview-card__content", X.className), e[1] = j, e[2] = z, e[3] = a, e[4] = B, e[5] = b, e[6] = g, e[7] = s, e[8] = _, e[9] = k, e[10] = u, e[11] = p, e[12] = M, e[13] = F, e[14] = A, e[15] = P, e[16] = L, e[17] = $, e[18] = I, e[19] = R, e[20] = Z, e[21] = V, e[22] = K, e[23] = X, e[24] = J, e[25] = te, e[26] = ne, e[27] = ie, e[28] = W, e[29] = oe, e[30] = le, e[31] = Q, e[32] = ce, e[33] = de, e[34] = pe, e[35] = ye, e[36] = ue, e[37] = ge, e[38] = we, e[39] = Ce, e[40] = Ae, e[41] = Se, e[42] = je, e[43] = He;
  } else Z = e[20], V = e[21], K = e[22], X = e[23], J = e[24], te = e[25], ne = e[26], ie = e[27], W = e[28], oe = e[29], le = e[30], Q = e[31], ce = e[32], de = e[33], pe = e[34], ye = e[35], ue = e[36], ge = e[37], we = e[38], Ce = e[39], Ae = e[40], Se = e[41], je = e[42], He = e[43];
  let Ue;
  e[46] !== l || e[47] !== m ? (Ue = typeof m == "function" ? m(l) : m, e[46] = l, e[47] = m, e[48] = Ue) : Ue = e[48];
  let et;
  e[49] !== X.style || e[50] !== pe || e[51] !== Ue ? (et = BM("div", {
    className: pe,
    style: X.style,
    children: Ue
  }), e[49] = X.style, e[50] = pe, e[51] = Ue, e[52] = et) : et = e[52];
  let ut;
  e[53] !== Z || e[54] !== et || e[55] !== ge || e[56] !== we ? (ut = BM(Z, {
    maxHeight: ge,
    scrollbarVisibility: we,
    children: et
  }), e[53] = Z, e[54] = et, e[55] = ge, e[56] = we, e[57] = ut) : ut = e[57];
  let nt;
  e[58] !== V || e[59] !== J || e[60] !== te || e[61] !== ne || e[62] !== ut || e[63] !== Ce || e[64] !== Ae || e[65] !== Se || e[66] !== je || e[67] !== He ? (nt = BM(V, {
    "aria-label": Ce,
    "aria-labelledby": Ae,
    className: Se,
    "data-block-global-shortcuts": je,
    onKeyDown: He,
    ref: J,
    role: te,
    style: ne,
    children: ut
  }), e[58] = V, e[59] = J, e[60] = te, e[61] = ne, e[62] = ut, e[63] = Ce, e[64] = Ae, e[65] = Se, e[66] = je, e[67] = He, e[68] = nt) : nt = e[68];
  let Ve;
  return e[69] !== K || e[70] !== ie || e[71] !== W || e[72] !== oe || e[73] !== le || e[74] !== Q || e[75] !== ce || e[76] !== de || e[77] !== ye || e[78] !== ue || e[79] !== nt ? (Ve = BM(K, {
    align: ie,
    alignOffset: W,
    className: oe,
    collisionAvoidance: le,
    collisionPadding: Q,
    positionMethod: ce,
    side: de,
    sideOffset: ye,
    style: ue,
    children: nt
  }), e[69] = K, e[70] = ie, e[71] = W, e[72] = oe, e[73] = le, e[74] = Q, e[75] = ce, e[76] = de, e[77] = ye, e[78] = ue, e[79] = nt, e[80] = Ve) : Ve = e[80], Ve;
}
i(rLr, "PreviewCardPopup");
function MDe(r) {
  const e = BZn(85);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P, j, L, z;
  e[0] !== r ? ({
    children: s,
    content: u,
    placement: C,
    sameAxisOnly: A,
    offset: $,
    openDelay: I,
    closeDelay: R,
    disabled: M,
    maxHeight: P,
    maxWidth: m,
    scrollbarVisibility: j,
    width: L,
    className: l,
    surfaceStyle: x,
    contentStyle: p,
    "aria-label": a,
    ref: k,
    defaultOpen: E,
    open: _,
    onOpenChange: b,
    onOpenChangeComplete: g,
    ...z
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P, e[20] = j, e[21] = L, e[22] = z) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19], j = e[20], L = e[21], z = e[22]);
  const B = C === void 0 ? yDe : C,
    F = A === void 0 ? !1 : A,
    q = $ === void 0 ? 8 : $,
    H = I === void 0 ? tLr : I,
    Z = R === void 0 ? zbe : R,
    V = M === void 0 ? !1 : M,
    K = P === void 0 ? 300 : P,
    X = j === void 0 ? eLr : j,
    J = L === void 0 ? 280 : L,
    te = E === void 0 ? !1 : E,
    ne = tEt(null),
    ie = tEt(null),
    W = tEt(!1),
    [oe, le] = k3(_, te, void 0, "PreviewCard"),
    Q = tbi();
  let ce, de;
  e[23] !== s ? (ce = Qgi.only(s), de = ebi(ce), e[23] = s, e[24] = ce, e[25] = de) : (ce = e[24], de = e[25]);
  const pe = de,
    ye = pe ? ce.props.id : void 0,
    ue = typeof ye == "string" ? ye : Q;
  let ge;
  e[26] !== _ ? (ge = i(lt => {
    lt !== null && (ne.current?.close(), _ === void 0 && ne.current?.unmount());
  }, "t12"), e[26] = _, e[27] = ge) : ge = e[27];
  const we = ge;
  let Ce;
  e[28] !== k || e[29] !== we ? (Ce = [k, we], e[28] = k, e[29] = we, e[30] = Ce) : Ce = e[30];
  const Ae = pe ? ce : void 0;
  let Se;
  e[31] !== Ce || e[32] !== Ae || e[33] !== z ? (Se = {
    defaultTagName: "span",
    props: z,
    ref: Ce,
    render: Ae
  }, e[31] = Ce, e[32] = Ae, e[33] = z, e[34] = Se) : Se = e[34];
  const je = Kbe(Se),
    He = a3();
  let Ue;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (Ue = i(lt => {
    lt !== null && (ie.current = lt);
  }, "t16"), e[35] = Ue) : Ue = e[35];
  const et = Ue;
  let ut;
  e[36] !== ue ? (ut = i(() => {
    ie.current?.ownerDocument.getElementById(ue)?.focus({
      preventScroll: !0
    });
  }, "t17"), e[36] = ue, e[37] = ut) : ut = e[37];
  const nt = ut;
  let Ve;
  e[38] !== V || e[39] !== nt || e[40] !== b || e[41] !== le ? (Ve = i((lt, Fe) => {
    if (V) {
      lt && Fe.cancel();
      return;
    }
    if (Fe.reason === "outside-press" || Fe.reason === "trigger-press") {
      Fe.cancel();
      return;
    }
    if (lt && Fe.reason === "trigger-focus" && nLr(Fe.event, ie.current)) {
      Fe.cancel();
      return;
    }
    if (b?.(lt, Fe), !Fe.isCanceled) {
      if (lt) W.current = Fe.reason === "trigger-focus" && Fe.trigger?.closest(zEi) == null;else {
        W.current = !1;
        const ze = ie.current;
        ze?.contains(ze.ownerDocument.activeElement) === !0 && nt();
      }
      le(lt);
    }
  }, "t18"), e[38] = V, e[39] = nt, e[40] = b, e[41] = le, e[42] = Ve) : Ve = e[42];
  const Ie = Ve;
  let De;
  e[43] !== g || e[44] !== ue ? (De = i(lt => {
    const Fe = ie.current;
    lt && W.current && Fe !== null && Fe.ownerDocument.activeElement === Fe.ownerDocument.getElementById(ue) && nZt(Fe).length > 0 && Fe.focus({
      preventScroll: !0
    }), g?.(lt);
  }, "t19"), e[43] = g, e[44] = ue, e[45] = De) : De = e[45];
  const Ze = De;
  let Ge;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (Ge = i(() => ne.current?.close(), "t20"), e[46] = Ge) : Ge = e[46];
  const at = Ge;
  let Me;
  e[47] !== nt ? (Me = i(lt => {
    if (lt.key !== "Tab" || lt.defaultPrevented) return;
    const Fe = lt.currentTarget,
      ze = Fe.ownerDocument.activeElement,
      Re = nZt(Fe);
    (lt.shiftKey ? ze === Fe || ze === Re[0] : Re.length === 0 || ze === Re[Re.length - 1]) && (lt.shiftKey && lt.preventDefault(), nt(), at());
  }, "t21"), e[47] = nt, e[48] = Me) : Me = e[48];
  const We = Me;
  if (!pe) {
    let lt;
    return e[49] !== s ? (lt = BM(abi, {
      children: s
    }), e[49] = s, e[50] = lt) : lt = e[50], lt;
  }
  let re;
  e[51] !== ce || e[52] !== Z || e[53] !== V || e[54] !== je || e[55] !== H || e[56] !== k || e[57] !== ue || e[58] !== z ? (re = V ? je : BM(i6.Trigger, {
    ...z,
    closeDelay: Z,
    delay: H,
    id: ue,
    ref: k,
    render: ce
  }), e[51] = ce, e[52] = Z, e[53] = V, e[54] = je, e[55] = H, e[56] = k, e[57] = ue, e[58] = z, e[59] = re) : re = e[59];
  let Je;
  e[60] !== a || e[61] !== l || e[62] !== u || e[63] !== p || e[64] !== V || e[65] !== We || e[66] !== oe || e[67] !== K || e[68] !== m || e[69] !== q || e[70] !== B || e[71] !== He || e[72] !== F || e[73] !== X || e[74] !== x || e[75] !== ue || e[76] !== J ? (Je = V ? null : BM(i6.Portal, {
    container: He ?? void 0,
    children: BM(rLr, {
      ariaLabel: a,
      labelledBy: a === void 0 ? ue : void 0,
      close: at,
      onKeyDown: We,
      popupRef: et,
      content: u,
      contentStyle: p,
      isOpen: oe,
      maxHeight: K,
      maxWidth: m,
      offset: q,
      placement: B,
      sameAxisOnly: F,
      scrollbarVisibility: X,
      surfaceClassName: l,
      surfaceStyle: x,
      width: J
    })
  }), e[60] = a, e[61] = l, e[62] = u, e[63] = p, e[64] = V, e[65] = We, e[66] = oe, e[67] = K, e[68] = m, e[69] = q, e[70] = B, e[71] = He, e[72] = F, e[73] = X, e[74] = x, e[75] = ue, e[76] = J, e[77] = Je) : Je = e[77];
  let rt;
  return e[78] !== te || e[79] !== Ie || e[80] !== Ze || e[81] !== _ || e[82] !== re || e[83] !== Je ? (rt = obi(i6.Root, {
    actionsRef: ne,
    defaultOpen: te,
    onOpenChange: Ie,
    onOpenChangeComplete: Ze,
    open: _,
    children: [re, Je]
  }), e[78] = te, e[79] = Ie, e[80] = Ze, e[81] = _, e[82] = re, e[83] = Je, e[84] = rt) : rt = e[84], rt;
}
i(MDe, "PreviewCard"), w1(), zo(), td(), s3(), BT();
var rZt = "data-preview-card-layer-trigger-pressed";
function iLr(r) {
  r.button === 0 && r.currentTarget.setAttribute(rZt, "");
}
i(iLr, "markTriggerPressed");
function aLr(r) {
  r.currentTarget.removeAttribute(rZt);
}
i(aLr, "clearTriggerPressed");
var oLr = rEt(null),
  sLr = rEt(null),
  cLr = rEt(null);
function iZt(r) {
  const e = DTe(oLr);
  if (e === null) throw new Error(`${r} must be used within PreviewCardLayer`);
  return e;
}
i(iZt, "usePreviewCardLayerContext");
function lLr() {
  const r = DTe(sLr);
  if (r === null) throw new Error("PreviewCardLayer.Popup must be inside an open PreviewCardLayer");
  return r;
}
i(lLr, "usePreviewCardLayerPopupTriggerId");
function uLr() {
  const r = DTe(cLr);
  if (r === null) throw new Error("PreviewCardLayer.Popup must be inside an open PreviewCardLayer");
  return r;
}
i(uLr, "usePreviewCardLayerPopupContentKey");
function dLr(r) {
  const e = LTe(5),
    {
      children: a
    } = r,
    s = nNe();
  let l;
  e[0] !== s ? (l = {
    nodeId: s,
    open: !0
  }, e[0] = s, e[1] = l) : l = e[1], pfe(l);
  let u;
  return e[2] !== a || e[3] !== s ? (u = bS(rNe, {
    id: s,
    children: a
  }), e[2] = a, e[3] = s, e[4] = u) : u = e[4], u;
}
i(dLr, "FloatingTreePreviewCardNode");
function D$(r) {
  const e = LTe(26),
    {
      children: a,
      placement: s,
      offset: l,
      sameAxisOnly: u,
      openDelay: p,
      closeDelay: m,
      controlledTargetId: b,
      dismissOnScroll: g
    } = r,
    _ = s === void 0 ? yDe : s,
    k = l === void 0 ? 8 : l,
    x = u === void 0 ? !1 : u,
    C = p === void 0 ? tLr : p,
    E = m === void 0 ? zbe : m,
    A = g === void 0 ? !0 : g;
  let $;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? ($ = i6.createHandle(), e[0] = $) : $ = e[0];
  const I = $,
    R = zz(null),
    M = zz(null),
    P = zz(null),
    j = zz(!1);
  let L;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (L = new Map(), e[1] = L) : L = e[1];
  const z = zz(L),
    B = zz(b),
    [F, q] = cbi(!1),
    H = zz(null),
    Z = DTe(wDe),
    V = KP(_, k, x);
  let K, X;
  e[2] !== F ? (X = i(() => {
    F || H.current?.unmount();
  }, "t9"), K = [F], e[2] = F, e[3] = K, e[4] = X) : (K = e[3], X = e[4]), iEt(X, K);
  let J;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (J = i(Ae => {
    R.current === Ae && (R.current = null, I.close());
  }, "t11"), e[5] = J) : J = e[5];
  const te = J;
  let ne;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (ne = i(() => {
    const Ae = B.current;
    if (Ae === void 0) return;
    const Se = Ae === null ? void 0 : z.current.get(Ae);
    if (Ae === null || Se === void 0 || Se.suppressed) {
      R.current = null, I.close();
      return;
    }
    R.current = Se.triggerId, I.open(Se.triggerId);
  }, "t12"), e[6] = ne) : ne = e[6];
  const ie = ne;
  let W;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (W = i(() => {
    const Ae = j.current;
    j.current = !1;
    const Se = M.current;
    if (Se === null) return;
    const je = P.current;
    je === null || je.id !== Se || !je.isConnected || je.hasAttribute("data-preview-card-layer-trigger-suppressed") || !Ae && je !== je.ownerDocument.activeElement && !je.matches(":hover") || (R.current = Se, I.open(Se));
  }, "t13"), e[7] = W) : W = e[7];
  const oe = W;
  let le;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (le = i((Ae, Se) => (z.current.set(Ae, Se), ie(), () => {
    z.current.get(Ae) === Se && (z.current.delete(Ae), ie());
  }), "t14"), e[8] = le) : le = e[8];
  const Q = le;
  let ce, de;
  e[9] !== b ? (ce = i(() => {
    const Ae = B.current;
    if (Ae === void 0 && b !== void 0 && (M.current = R.current), B.current = b, b === void 0) {
      Ae !== void 0 && oe();
      return;
    }
    Ae !== b && (j.current = !1), ie();
  }, "t15"), de = [b, ie, oe], e[9] = b, e[10] = ce, e[11] = de) : (ce = e[10], de = e[11]), iEt(ce, de);
  let pe;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (pe = i((Ae, Se) => {
    if (B.current !== void 0 && Se.reason !== "imperative-action") {
      Ae && Se.trigger !== void 0 && !Se.trigger.hasAttribute("data-preview-card-layer-trigger-suppressed") ? (M.current = Se.trigger.id, P.current = Se.trigger, j.current = !0) : !Ae && Se.trigger?.id === M.current && (M.current = null, P.current = null, j.current = !1), Se.cancel(), ie();
      return;
    }
    if (Ae && Se.trigger?.hasAttribute("data-preview-card-layer-trigger-suppressed")) {
      if (Se.cancel(), B.current !== void 0) {
        ie();
        return;
      }
      R.current = null, M.current = null, I.close();
      return;
    }
    if (!Ae && Se.reason === "trigger-focus" && Se.event instanceof FocusEvent && Se.event.relatedTarget === null && Se.event.target instanceof Element && Se.event.target.matches(":hover")) {
      Se.cancel();
      return;
    }
    if (!Ae && Se.reason === "trigger-focus" && Se.event instanceof FocusEvent && Se.event.target instanceof Element && Se.event.target.closest(`[${rZt}]`) !== null) {
      Se.cancel();
      return;
    }
    !Ae && Se.reason !== "imperative-action" && Se.trigger?.id === M.current && (M.current = null, P.current = null, j.current = !1), R.current = Ae ? Se.trigger?.id ?? R.current : null, B.current === void 0 && (M.current = R.current), q(Ae), B.current === void 0 && Se.trigger !== void 0 && (P.current = Ae ? Se.trigger : null);
  }, "t17"), e[12] = pe) : pe = e[12];
  const ye = pe;
  let ue;
  e[13] !== E || e[14] !== A || e[15] !== Z || e[16] !== C || e[17] !== V ? (ue = {
    handle: I,
    instantDismiss: Z,
    openDelay: C,
    closeDelay: E,
    dismissOnScroll: A,
    positioner: V,
    closeIfActive: te,
    registerTarget: Q
  }, e[13] = E, e[14] = A, e[15] = Z, e[16] = C, e[17] = V, e[18] = ue) : ue = e[18];
  const ge = ue;
  let we;
  e[19] !== Z || e[20] !== F ? (we = bS(i6.Root, {
    actionsRef: H,
    handle: I,
    onOpenChange: ye,
    children: Ae => {
      const {
        payload: Se
      } = Ae;
      return !Z && F && Se !== void 0 ? bS(sLr.Provider, {
        value: Se.triggerId,
        children: bS(cLr.Provider, {
          value: Se.contentKey,
          children: bS(dLr, {
            children: Se.content
          })
        })
      }) : null;
    }
  }), e[19] = Z, e[20] = F, e[21] = we) : we = e[21];
  let Ce;
  return e[22] !== a || e[23] !== ge || e[24] !== we ? (Ce = lbi(oLr.Provider, {
    value: ge,
    children: [a, we]
  }), e[22] = a, e[23] = ge, e[24] = we, e[25] = Ce) : Ce = e[25], Ce;
}
i(D$, "PreviewCardLayer");
function pLr(r) {
  const e = LTe(21),
    {
      children: a,
      content: s,
      targetId: l,
      contentKey: u,
      disabled: p,
      openDelay: m,
      closeDelay: b,
      keepOpenOnPress: g
    } = r,
    _ = p === void 0 ? !1 : p,
    k = g === void 0 ? !1 : g,
    {
      handle: x,
      instantDismiss: C,
      openDelay: E,
      closeDelay: A,
      closeIfActive: $,
      registerTarget: I
    } = iZt("PreviewCardLayer.Trigger"),
    R = sbi(),
    M = a.props.id,
    P = typeof M == "string" ? M : R,
    j = _ || C,
    L = u ?? P;
  let z;
  e[0] !== s || e[1] !== L || e[2] !== P ? (z = {
    content: s,
    contentKey: L,
    triggerId: P
  }, e[0] = s, e[1] = L, e[2] = P, e[3] = z) : z = e[3];
  const B = z;
  let F, q;
  e[4] !== $ || e[5] !== I || e[6] !== j || e[7] !== l || e[8] !== P ? (F = i(() => {
    const te = l === void 0 ? void 0 : I(l, {
      triggerId: P,
      suppressed: j
    });
    return j && $(P), () => {
      te?.(), $(P);
    };
  }, "t5"), q = [$, I, j, l, P], e[4] = $, e[5] = I, e[6] = j, e[7] = l, e[8] = P, e[9] = F, e[10] = q) : (F = e[9], q = e[10]), iEt(F, q);
  const H = b ?? A,
    Z = m ?? E,
    V = j ? "" : void 0,
    K = k ? iLr : void 0,
    X = k ? aLr : void 0;
  let J;
  return e[11] !== a || e[12] !== x || e[13] !== B || e[14] !== K || e[15] !== X || e[16] !== H || e[17] !== Z || e[18] !== V || e[19] !== P ? (J = bS(i6.Trigger, {
    closeDelay: H,
    delay: Z,
    handle: x,
    id: P,
    payload: B,
    "data-preview-card-layer-trigger-suppressed": V,
    onPointerDown: K,
    onPointerLeave: X,
    render: a
  }), e[11] = a, e[12] = x, e[13] = B, e[14] = K, e[15] = X, e[16] = H, e[17] = Z, e[18] = V, e[19] = P, e[20] = J) : J = e[20], J;
}
i(pLr, "PreviewCardLayerTrigger");
function mLr(r) {
  const e = LTe(64),
    {
      ariaLabel: a,
      children: s,
      maxHeight: l,
      surfaceClassName: u,
      surfaceStyle: p
    } = r,
    {
      dismissOnScroll: m,
      handle: b,
      positioner: g
    } = iZt("PreviewCardLayer.Popup"),
    _ = lLr(),
    k = uLr(),
    x = a3(),
    C = eVt(b, m ? _ : void 0),
    {
      portalLayerStyles: E
    } = o3("tooltip", !0);
  let A;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (A = $q(AMr), e[0] = A) : A = e[0];
  const $ = A;
  let I, R, M, P, j, L, z, B, F, q, H, Z, V, K, X, J, te, ne, ie;
  e[1] !== a || e[2] !== k || e[3] !== E || e[4] !== x || e[5] !== g.align || e[6] !== g.alignOffset || e[7] !== g.collisionAvoidance || e[8] !== g.positionMethod || e[9] !== g.side || e[10] !== g.sideOffset || e[11] !== u || e[12] !== p || e[13] !== _ ? (P = _n(gDe, $Mr, TMr, GQ, Q8i, p), M = i6.Portal, H = x ?? void 0, R = i6.Positioner, te = g.align, ne = g.alignOffset, ie = $.className, j = g.collisionAvoidance, L = 8, z = g.positionMethod, B = g.side, F = g.sideOffset, e[33] !== E ? (q = {
    ...$.style,
    ...E
  }, e[33] = E, e[34] = q) : q = e[34], I = i6.Popup, Z = a, V = a === void 0 ? _ : void 0, K = "preview-card-layer-popup", X = k, J = Wr("ui-preview-card-layer", u, P.className), e[1] = a, e[2] = k, e[3] = E, e[4] = x, e[5] = g.align, e[6] = g.alignOffset, e[7] = g.collisionAvoidance, e[8] = g.positionMethod, e[9] = g.side, e[10] = g.sideOffset, e[11] = u, e[12] = p, e[13] = _, e[14] = I, e[15] = R, e[16] = M, e[17] = P, e[18] = j, e[19] = L, e[20] = z, e[21] = B, e[22] = F, e[23] = q, e[24] = H, e[25] = Z, e[26] = V, e[27] = K, e[28] = X, e[29] = J, e[30] = te, e[31] = ne, e[32] = ie) : (I = e[14], R = e[15], M = e[16], P = e[17], j = e[18], L = e[19], z = e[20], B = e[21], F = e[22], q = e[23], H = e[24], Z = e[25], V = e[26], K = e[27], X = e[28], J = e[29], te = e[30], ne = e[31], ie = e[32]);
  let W;
  e[35] !== s || e[36] !== l ? (W = l === void 0 ? s : bS(z4, {
    maxHeight: `min(${typeof l == "number" ? `${l}px` : l}, var(--available-height, 100vh))`,
    scrollbarVisibility: eLr,
    children: s
  }), e[35] = s, e[36] = l, e[37] = W) : W = e[37];
  let oe;
  e[38] !== I || e[39] !== P.style || e[40] !== C || e[41] !== W || e[42] !== Z || e[43] !== V || e[44] !== K || e[45] !== X || e[46] !== J ? (oe = bS(I, {
    "aria-label": Z,
    "aria-labelledby": V,
    "data-component": K,
    className: J,
    ref: C,
    role: "dialog",
    style: P.style,
    children: W
  }, X), e[38] = I, e[39] = P.style, e[40] = C, e[41] = W, e[42] = Z, e[43] = V, e[44] = K, e[45] = X, e[46] = J, e[47] = oe) : oe = e[47];
  let le;
  e[48] !== R || e[49] !== j || e[50] !== L || e[51] !== z || e[52] !== B || e[53] !== F || e[54] !== q || e[55] !== oe || e[56] !== te || e[57] !== ne || e[58] !== ie ? (le = bS(R, {
    align: te,
    alignOffset: ne,
    className: ie,
    collisionAvoidance: j,
    collisionPadding: L,
    positionMethod: z,
    side: B,
    sideOffset: F,
    style: q,
    children: oe
  }), e[48] = R, e[49] = j, e[50] = L, e[51] = z, e[52] = B, e[53] = F, e[54] = q, e[55] = oe, e[56] = te, e[57] = ne, e[58] = ie, e[59] = le) : le = e[59];
  let Q;
  return e[60] !== M || e[61] !== H || e[62] !== le ? (Q = bS(M, {
    container: H,
    children: le
  }), e[60] = M, e[61] = H, e[62] = le, e[63] = Q) : Q = e[63], Q;
}
i(mLr, "PreviewCardLayerPopup"), (function (r) {
  r.Trigger = pLr, r.Popup = mLr;
})(D$ || (D$ = {}));