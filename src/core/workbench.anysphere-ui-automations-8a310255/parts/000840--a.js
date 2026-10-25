function $a(r) {
  const e = dgi(130);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P, j, L, z;
  e[0] !== r ? ({
    variant: z,
    tone: j,
    size: R,
    rounded: I,
    frame: P,
    align: a,
    fullWidth: _,
    disabled: g,
    children: m,
    leadingIcon: x,
    trailingIcon: L,
    kbs: k,
    pressed: A,
    className: b,
    style: M,
    rootStyle: $,
    "aria-expanded": l,
    "aria-pressed": u,
    "aria-busy": s,
    onKeyDown: C,
    onKeyUp: E,
    ...p
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P, e[20] = j, e[21] = L, e[22] = z) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19], j = e[20], L = e[21], z = e[22]);
  const B = P === void 0 ? "container" : P,
    F = rP(),
    q = z ?? F?.buttonVariant ?? AEi,
    H = R ?? F?.buttonSize ?? EEi;
  let Z, V, K, X, J, te, ne, ie, W, oe, le, Q, ce, de, pe, ye;
  if (e[23] !== a || e[24] !== s || e[25] !== l || e[26] !== u || e[27] !== p || e[28] !== m || e[29] !== b || e[30] !== g || e[31] !== F?.buttonFullWidth || e[32] !== F?.buttonIconSize || e[33] !== F?.buttonPrimaryTone || e[34] !== F?.buttonRootStyle || e[35] !== F?.buttonRounded || e[36] !== F?.buttonTone || e[37] !== F?.disabled || e[38] !== B || e[39] !== _ || e[40] !== k || e[41] !== x || e[42] !== C || e[43] !== E || e[44] !== A || e[45] !== $ || e[46] !== I || e[47] !== H || e[48] !== j || e[49] !== L || e[50] !== q) {
    W = jPr({
      enforcedRounded: F?.buttonRounded,
      rounded: I,
      variant: q
    }), J = _ ?? F?.buttonFullWidth ?? !1, K = g ?? F?.disabled;
    const ut = j ?? (q === "primary" ? F?.buttonPrimaryTone ?? F?.buttonTone : q === "ghost" ? F?.buttonTone : void 0);
    X = $Tt(ut ?? (q === "primary" ? RTt : void 0)), te = F?.buttonIconSize ?? A$t[H], ne = p["data-pressed"];
    const nt = dIe(q, X);
    ie = _n(WC.root, WC.fontSmoothing, O4.appearance, nt.applyControlTone && jIe.foreground, nt.applyControlTone && X !== void 0 && S$t[X], nt.applyFilledColors && O4.colors, nt.applyNonFilledBackground && wB.background, (q === "outline" || q === "ghost") && Ime(X) && jTt[X], q === "outline" && wB.outline, q === "outline" && Ime(X) && LTt[X], q === "media" && O4.media, A === !0 && O4.engaged, WC.size[H], WC.typography[H], WC.align[a ?? "center"], J && WC.fullWidth, W && WC.shape.pill, W && WC.pillSize[H], WC.frame[B], F?.buttonRootStyle, $, TEi);
    let Ve;
    e[67] !== te || e[68] !== x ? (Ve = TVt(x, te), e[67] = te, e[68] = x, e[69] = Ve) : Ve = e[69];
    const Ie = Ve;
    let De;
    e[70] !== te || e[71] !== L ? (De = TVt(L, te), e[70] = te, e[71] = L, e[72] = De) : De = e[72];
    const Ze = De;
    if (V = m, k != null) {
      let Ge, at, Me, We, re, Je, rt;
      if (e[73] !== m || e[74] !== Ie || e[75] !== Ze) {
        const ze = _n(WC.labelGroup);
        Ge = _n(WC.kbs), Me = Wr("ui-button__label-group", ze.className), We = ze.style, re = Ie, Je = m, rt = Ze, at = Wr("ui-button__kbs", Ge.className), e[73] = m, e[74] = Ie, e[75] = Ze, e[76] = Ge, e[77] = at, e[78] = Me, e[79] = We, e[80] = re, e[81] = Je, e[82] = rt;
      } else Ge = e[76], at = e[77], Me = e[78], We = e[79], re = e[80], Je = e[81], rt = e[82];
      let lt;
      e[83] !== k || e[84] !== Ge.style || e[85] !== at ? (lt = RTe("span", {
        className: at,
        style: Ge.style,
        children: k
      }), e[83] = k, e[84] = Ge.style, e[85] = at, e[86] = lt) : lt = e[86];
      let Fe;
      e[87] !== Me || e[88] !== We || e[89] !== re || e[90] !== Je || e[91] !== rt || e[92] !== lt ? (Fe = mZn("span", {
        className: Me,
        style: We,
        children: [re, Je, rt, lt]
      }), e[87] = Me, e[88] = We, e[89] = re, e[90] = Je, e[91] = rt, e[92] = lt, e[93] = Fe) : Fe = e[93], V = Fe;
    } else if (Ie != null || Ze != null) {
      let Ge;
      e[94] !== m || e[95] !== Ie || e[96] !== Ze ? (Ge = mZn(pgi, {
        children: [Ie, m, Ze]
      }), e[94] = m, e[95] = Ie, e[96] = Ze, e[97] = Ge) : Ge = e[97], V = Ge;
    }
    Z = Kme, oe = p, e[98] !== C ? (le = Xme(C), e[98] = C, e[99] = le) : le = e[99], e[100] !== E ? (Q = Xme(E), e[100] = E, e[101] = Q) : Q = e[101], ce = s, de = l, pe = l === void 0 && A !== void 0 ? A : u, ye = Wr("ui-button", ie.className, b), e[23] = a, e[24] = s, e[25] = l, e[26] = u, e[27] = p, e[28] = m, e[29] = b, e[30] = g, e[31] = F?.buttonFullWidth, e[32] = F?.buttonIconSize, e[33] = F?.buttonPrimaryTone, e[34] = F?.buttonRootStyle, e[35] = F?.buttonRounded, e[36] = F?.buttonTone, e[37] = F?.disabled, e[38] = B, e[39] = _, e[40] = k, e[41] = x, e[42] = C, e[43] = E, e[44] = A, e[45] = $, e[46] = I, e[47] = H, e[48] = j, e[49] = L, e[50] = q, e[51] = Z, e[52] = V, e[53] = K, e[54] = X, e[55] = J, e[56] = te, e[57] = ne, e[58] = ie, e[59] = W, e[60] = oe, e[61] = le, e[62] = Q, e[63] = ce, e[64] = de, e[65] = pe, e[66] = ye;
  } else Z = e[51], V = e[52], K = e[53], X = e[54], J = e[55], te = e[56], ne = e[57], ie = e[58], W = e[59], oe = e[60], le = e[61], Q = e[62], ce = e[63], de = e[64], pe = e[65], ye = e[66];
  let ue;
  e[102] !== ie.style || e[103] !== M ? (ue = {
    ...ie.style,
    ...M
  }, e[102] = ie.style, e[103] = M, e[104] = ue) : ue = e[104];
  const ge = W || void 0,
    we = B !== "container" ? B : void 0,
    Ce = a === "left" ? a : void 0,
    Ae = J || void 0,
    Se = A !== void 0 ? String(A) : ne,
    je = s === !0 || s === "true" ? "" : void 0,
    He = B === "container" ? "" : void 0;
  let Ue;
  e[105] !== V || e[106] !== te ? (Ue = RTe(t3, {
    iconSize: te,
    children: V
  }), e[105] = V, e[106] = te, e[107] = Ue) : Ue = e[107];
  let et;
  return e[108] !== Z || e[109] !== K || e[110] !== X || e[111] !== H || e[112] !== ge || e[113] !== we || e[114] !== Ce || e[115] !== Ae || e[116] !== Se || e[117] !== je || e[118] !== He || e[119] !== Ue || e[120] !== oe || e[121] !== le || e[122] !== Q || e[123] !== ce || e[124] !== de || e[125] !== pe || e[126] !== ye || e[127] !== ue || e[128] !== q ? (et = RTe(Z, {
    ...oe,
    onKeyDown: le,
    onKeyUp: Q,
    "aria-busy": ce,
    "aria-expanded": de,
    "aria-pressed": pe,
    className: ye,
    style: ue,
    "data-variant": q,
    "data-size": H,
    "data-rounded": ge,
    "data-frame": we,
    "data-tone": X,
    "data-align": Ce,
    "data-full-width": Ae,
    "data-pressed": Se,
    "data-busy": je,
    "data-padded-label": He,
    disabled: K,
    children: Ue
  }), e[108] = Z, e[109] = K, e[110] = X, e[111] = H, e[112] = ge, e[113] = we, e[114] = Ce, e[115] = Ae, e[116] = Se, e[117] = je, e[118] = He, e[119] = Ue, e[120] = oe, e[121] = le, e[122] = Q, e[123] = ce, e[124] = de, e[125] = pe, e[126] = ye, e[127] = ue, e[128] = q, e[129] = et) : et = e[129], et;
}
i($a, "Button"), Aa(), Li(), OIe();
var $Vt = {
  root: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-h8yej3",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-1qughib",
    kOIVth: "ui-ehausa",
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-1wm8ruf",
    kLWn49: "ui-spwq11",
    kcqcaj: "ui-ss6m8b",
    $$css: !0
  },
  controls: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-ehausa",
    $$css: !0
  },
  status: {
    kMwMTN: "ui-4b2ntj",
    kcqcaj: "ui-ss6m8b",
    $$css: !0
  }
};
function LPr() {
  return $Vt.root;
}
i(LPr, "paginationFooterRootStyleForProps");
function DPr() {
  return $Vt.controls;
}
i(DPr, "paginationFooterControlsStyleForProps");
function FPr() {
  return $Vt.status;
}
i(FPr, "paginationFooterStatusStyleForProps");
function IVt(r) {
  const e = mgi(53),
    {
      currentPage: a,
      totalPages: s,
      totalItems: l,
      pageSize: u,
      onPageChange: p,
      isLoading: m,
      leading: b,
      rootStyle: g,
      className: _
    } = r,
    k = m === void 0 ? !1 : m,
    x = Math.min(Math.max(1, a), s),
    C = l === 0 ? 0 : Math.min(l, (x - 1) * u + 1),
    E = Math.min(l, x * u);
  let A;
  e[0] !== k || e[1] !== p || e[2] !== x || e[3] !== s ? (A = i(Ce => {
    Ce < 1 || Ce > s || Ce === x || k || p(Ce);
  }, "t2"), e[0] = k, e[1] = p, e[2] = x, e[3] = s, e[4] = A) : A = e[4];
  const $ = A;
  let I;
  if (e[5] !== _ || e[6] !== g) {
    let Ce;
    e[8] !== _ ? (Ce = ["pagination-footer", _].filter(Boolean), e[8] = _, e[9] = Ce) : Ce = e[9], I = Ne({
      rootClass: "ui-pagination-footer",
      stylexStyles: [LPr(), g],
      className: Ce.join(" ")
    }), e[5] = _, e[6] = g, e[7] = I;
  } else I = e[7];
  const R = I;
  let M;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (M = Ne({
    rootClass: "ui-pagination-footer__controls",
    stylexStyles: DPr(),
    className: "pagination-footer__controls"
  }), e[10] = M) : M = e[10];
  const P = M;
  let j;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (j = Ne({
    rootClass: "ui-pagination-footer__status",
    stylexStyles: FPr(),
    className: "pagination-footer__status"
  }), e[11] = j) : j = e[11];
  const L = j,
    z = R.className,
    B = R.style,
    F = L.className,
    q = L.style;
  let H;
  e[12] !== C ? (H = C.toLocaleString(), e[12] = C, e[13] = H) : H = e[13];
  let Z;
  e[14] !== E ? (Z = E.toLocaleString(), e[14] = E, e[15] = Z) : Z = e[15];
  let V;
  e[16] !== l ? (V = l.toLocaleString(), e[16] = l, e[17] = V) : V = e[17];
  let K;
  e[18] !== H || e[19] !== Z || e[20] !== V ? (K = Ipe("span", {
    className: F,
    style: q,
    children: [H, "\u2013", Z, " of ", V]
  }), e[18] = H, e[19] = Z, e[20] = V, e[21] = K) : K = e[21];
  let X;
  e[22] !== b || e[23] !== K ? (X = Ipe("div", {
    className: "pagination-footer__summary",
    children: [b, K]
  }), e[22] = b, e[23] = K, e[24] = X) : X = e[24];
  const J = P.className,
    te = P.style,
    ne = x <= 1 || k;
  let ie;
  e[25] !== $ || e[26] !== x ? (ie = i(() => $(x - 1), "t18"), e[25] = $, e[26] = x, e[27] = ie) : ie = e[27];
  let W;
  e[28] !== ne || e[29] !== ie ? (W = fZn($b, {
    "aria-label": "Previous page",
    disabled: ne,
    icon: "chevron-left",
    onClick: ie,
    size: "sm",
    variant: "ghost"
  }), e[28] = ne, e[29] = ie, e[30] = W) : W = e[30];
  const oe = L.className,
    le = L.style;
  let Q;
  e[31] !== x ? (Q = x.toLocaleString(), e[31] = x, e[32] = Q) : Q = e[32];
  let ce;
  e[33] !== s ? (ce = s.toLocaleString(), e[33] = s, e[34] = ce) : ce = e[34];
  let de;
  e[35] !== Q || e[36] !== ce ? (de = Ipe("span", {
    className: oe,
    style: le,
    children: [Q, " / ", ce]
  }), e[35] = Q, e[36] = ce, e[37] = de) : de = e[37];
  const pe = x >= s || k;
  let ye;
  e[38] !== $ || e[39] !== x ? (ye = i(() => $(x + 1), "t26"), e[38] = $, e[39] = x, e[40] = ye) : ye = e[40];
  let ue;
  e[41] !== pe || e[42] !== ye ? (ue = fZn($b, {
    "aria-label": "Next page",
    disabled: pe,
    icon: "chevron-right",
    onClick: ye,
    size: "sm",
    variant: "ghost"
  }), e[41] = pe, e[42] = ye, e[43] = ue) : ue = e[43];
  let ge;
  e[44] !== W || e[45] !== de || e[46] !== ue ? (ge = Ipe("div", {
    className: J,
    style: te,
    children: [W, de, ue]
  }), e[44] = W, e[45] = de, e[46] = ue, e[47] = ge) : ge = e[47];
  let we;
  return e[48] !== R.className || e[49] !== R.style || e[50] !== X || e[51] !== ge ? (we = Ipe("div", {
    className: z,
    style: B,
    children: [X, ge]
  }), e[48] = R.className, e[49] = R.style, e[50] = X, e[51] = ge, e[52] = we) : we = e[52], we;
}
i(IVt, "PaginationFooter"), Li(), td();
var gh = {};
Qr(gh, {
  Arrow: () => OPr,
  Backdrop: () => BPr,
  CheckboxItem: () => UPr,
  CheckboxItemIndicator: () => GPr,
  Group: () => HPr,
  GroupLabel: () => VPr,
  Handle: () => Mjr,
  Item: () => ZPr,
  LinkItem: () => KPr,
  Popup: () => YPr,
  Portal: () => QPr,
  Positioner: () => ljr,
  RadioGroup: () => djr,
  RadioItem: () => mjr,
  RadioItemIndicator: () => fjr,
  Root: () => WVt,
  Separator: () => Ijr,
  SubmenuRoot: () => kjr,
  SubmenuTrigger: () => Njr,
  Trigger: () => Ejr,
  Viewport: () => $jr,
  createHandle: () => Pjr
});
var NVt = gZn.createContext(void 0);
NVt.displayName = "MenuPositionerContext";
function j$(r) {
  const e = gZn.useContext(NVt);
  if (e === void 0 && !r) throw new Error("Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>.");
  return e;
}
i(j$, "useMenuPositionerContext");
var RVt = bZn.createContext(void 0);
RVt.displayName = "MenuRootContext";
function Cw(r) {
  const e = bZn.useContext(RVt);
  if (e === void 0 && !r) throw new Error("Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>.");
  return e;
}
i(Cw, "useMenuRootContext"), Gi();
var OPr = fgi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    {
      store: m
    } = Cw(),
    {
      arrowRef: b,
      side: g,
      align: _,
      arrowUncentered: k,
      arrowStyles: x
    } = j$(),
    E = {
      open: m.useState("open"),
      side: g,
      align: _,
      uncentered: k
    };
  return Ui("div", e, {
    ref: [b, a],
    stateAttributesMapping: p8,
    state: E,
    props: {
      style: x,
      "aria-hidden": !0,
      ...p
    }
  });
}, "MenuArrow"));
OPr.displayName = "MenuArrow", Gi();
var zPr = yZn.createContext(void 0);
zPr.displayName = "ContextMenuRootContext";
function Hbe(r = !0) {
  const e = yZn.useContext(zPr);
  if (e === void 0 && !r) throw new Error("Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.");
  return e;
}
i(Hbe, "useContextMenuRootContext"), tc();
var BPr = hgi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    {
      store: m
    } = Cw(),
    b = m.useState("open"),
    g = m.useState("mounted"),
    _ = m.useState("transitionStatus"),
    k = m.useState("lastOpenChangeReason"),
    x = Hbe(),
    C = {
      open: b,
      transitionStatus: _
    };
  return Ui("div", e, {
    ref: x?.backdropRef ? [a, x.backdropRef] : a,
    state: C,
    stateAttributesMapping: PQ,
    props: [{
      role: "presentation",
      hidden: !g,
      style: {
        pointerEvents: k === fr.triggerHover ? "none" : void 0,
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, p]
  });
}, "MenuBackdrop"));
BPr.displayName = "MenuBackdrop", OT(), Ol();
var MVt = _Zn.createContext(void 0);
MVt.displayName = "MenuCheckboxItemContext";
function qPr() {
  const r = _Zn.useContext(MVt);
  if (r === void 0) throw new Error("Base UI: MenuCheckboxItemContext is missing. MenuCheckboxItem parts must be placed within <Menu.CheckboxItem>.");
  return r;
}
i(qPr, "useMenuCheckboxItemContext"), _C(), X_(), tc(), Hme();
function PVt(r) {
  const {
      closeOnClick: e,
      highlighted: a,
      id: s,
      nodeId: l,
      store: u,
      typingRef: p,
      itemRef: m,
      itemMetadata: b
    } = r,
    {
      events: g
    } = u.useState("floatingTreeRoot"),
    _ = u.useState("open"),
    k = Hbe(!0),
    x = k !== void 0;
  return ggi.useMemo(() => ({
    id: s,
    role: "menuitem",
    tabIndex: _ && a ? 0 : -1,
    onKeyDown(C) {
      C.key === " " && p?.current && C.preventDefault();
    },
    onMouseMove(C) {
      l && g.emit("itemhover", {
        nodeId: l,
        target: C.currentTarget
      });
    },
    onClick(C) {
      e && g.emit("close", {
        domEvent: C,
        reason: fr.itemPress
      });
    },
    onMouseUp(C) {
      if (k) {
        const E = k.initialCursorPointRef.current;
        if (k.initialCursorPointRef.current = null, x && E && Math.abs(C.clientX - E.x) <= 1 && Math.abs(C.clientY - E.y) <= 1 || x && !tf.os.mac && C.button === 2) return;
      }
      m.current && u.context.allowMouseUpTriggerRef.current && (!x || C.button === 2) && b.type === "regular-item" && sP(m.current, C, {
        detail: 1
      });
    }
  }), [e, a, s, g, l, _, u, p, m, k, x, b]);
}
i(PVt, "useMenuItemCommonProps");
var CDe = {
  type: "regular-item"
};
function Vbe(r) {
  const {
      closeOnClick: e,
      disabled: a,
      highlighted: s,
      id: l,
      store: u,
      typingRef: p = u.context.typingRef,
      nativeButton: m,
      itemMetadata: b,
      nodeId: g
    } = r,
    _ = X8t.useRef(null),
    {
      getButtonProps: k,
      buttonRef: x
    } = v0({
      disabled: a,
      focusableWhenDisabled: !0,
      native: m,
      composite: !0
    }),
    C = PVt({
      closeOnClick: e,
      highlighted: s,
      id: l,
      nodeId: g,
      store: u,
      typingRef: p,
      itemRef: _,
      itemMetadata: b
    }),
    E = X8t.useCallback($ => Xh(C, {
      onMouseEnter() {
        b.type === "submenu-trigger" && b.setActive();
      }
    }, $, k), [C, k, b]),
    A = J_(_, x);
  return X8t.useMemo(() => ({
    getItemProps: E,
    itemRef: A
  }), [E, A]);
}
i(Vbe, "useMenuItem"), zS(), Gi(), Xm();
var $Ei = "data-checked",
  IEi = "data-unchecked",
  SDe = {
    checked(r) {
      return r ? {
        [$Ei]: ""
      } : {
        [IEi]: ""
      };
    },
    ...lv
  };
Hc(), tc();
var UPr = wZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      id: u,
      label: p,
      nativeButton: m = !1,
      disabled: b = !1,
      closeOnClick: g = !1,
      checked: _,
      defaultChecked: k,
      onCheckedChange: x,
      style: C,
      ...E
    } = e,
    A = vC({
      guess: !0,
      label: p
    }),
    $ = j$(!0),
    I = um(u),
    {
      store: R
    } = Cw(),
    M = R.useState("disabled"),
    P = b || M,
    j = R.useState("isActive", A.index),
    L = R.useState("itemProps"),
    [z, B] = c3({
      controlled: _,
      default: k ?? !1,
      name: "MenuCheckboxItem",
      state: "checked"
    }),
    {
      getItemProps: F,
      itemRef: q
    } = Vbe({
      closeOnClick: g,
      disabled: P,
      highlighted: j,
      id: I,
      store: R,
      nativeButton: m,
      nodeId: $?.context.nodeId,
      itemMetadata: CDe
    }),
    H = wZn.useMemo(() => ({
      disabled: P,
      highlighted: j,
      checked: z
    }), [P, j, z]);
  function Z(K) {
    const X = Yi(fr.itemPress, K.nativeEvent, void 0, {
      preventUnmountOnClose: ec
    });
    x?.(!z, X), !X.isCanceled && B(J => !J);
  }
  i(Z, "handleClick");
  const V = Ui("div", e, {
    state: H,
    stateAttributesMapping: SDe,
    props: [L, {
      role: "menuitemcheckbox",
      "aria-checked": z,
      onClick: Z
    }, E, F],
    ref: [q, a, A.ref]
  });
  return bgi(MVt.Provider, {
    value: H,
    children: V
  });
}, "MenuCheckboxItem"));
UPr.displayName = "MenuCheckboxItem", Gi();
var GPr = vZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      keepMounted: p = !1,
      ...m
    } = e,
    b = qPr(),
    g = vZn.useRef(null),
    {
      transitionStatus: _,
      mounted: k,
      setMounted: x
    } = xw(b.checked);
  jb({
    batch: !0,
    enabled: !b.checked,
    open: b.checked,
    ref: g,
    onComplete() {
      b.checked || x(!1);
    }
  });
  const C = {
    checked: b.checked,
    disabled: b.disabled,
    highlighted: b.highlighted,
    transitionStatus: _
  };
  return Ui("span", e, {
    state: C,
    ref: [a, g],
    stateAttributesMapping: SDe,
    props: {
      "aria-hidden": !0,
      ...m
    },
    enabled: p || k
  });
}, "MenuCheckboxItemIndicator"));
GPr.displayName = "MenuCheckboxItemIndicator", Gi();
var EDe = xZn.createContext(void 0);
EDe.displayName = "MenuGroupContext";
function WPr() {
  const r = xZn.useContext(EDe);
  if (r === void 0) throw new Error("Base UI: MenuGroupContext is missing. Menu group parts must be used within <Menu.Group> or <Menu.RadioGroup>.");
  return r;
}
i(WPr, "useMenuGroupRootContext");
var HPr = kZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    [m, b] = kZn.useState(void 0),
    g = Ui("div", e, {
      ref: a,
      props: {
        role: "group",
        "aria-labelledby": m,
        ...p
      }
    });
  return ygi(EDe.Provider, {
    value: b,
    children: g
  });
}, "MenuGroup"));
HPr.displayName = "MenuGroup", Co(), Gi(), Xm();
var VPr = wgi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      id: p,
      ...m
    } = e,
    b = um(p),
    g = WPr();
  return Lr(() => (g(b), () => {
    g(_ => _ === b ? void 0 : _);
  }), [g, b]), Ui("div", e, {
    ref: a,
    props: {
      id: b,
      "aria-hidden": !0,
      ...m
    }
  });
}, "MenuGroupLabel"));
VPr.displayName = "MenuGroupLabel", Gi(), Xm(), zS();
var ZPr = _gi.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      id: u,
      label: p,
      nativeButton: m = !1,
      disabled: b = !1,
      closeOnClick: g = !0,
      style: _,
      ...k
    } = e,
    x = vC({
      guess: !0,
      label: p
    }),
    C = j$(!0),
    E = um(u),
    {
      store: A
    } = Cw(),
    $ = A.useState("disabled"),
    I = b || $,
    R = A.useState("isActive", x.index),
    M = A.useState("itemProps"),
    {
      getItemProps: P,
      itemRef: j
    } = Vbe({
      closeOnClick: g,
      disabled: I,
      highlighted: R,
      id: E,
      store: A,
      nativeButton: m,
      nodeId: C?.context.nodeId,
      itemMetadata: CDe
    });
  return Ui("div", e, {
    state: {
      disabled: I,
      highlighted: R
    },
    props: [M, k, P],
    ref: [j, a, x.ref]
  });
}, "MenuItem"));
ZPr.displayName = "MenuItem", Gi(), Xm(), zS(), X_();
var KPr = CZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      id: u,
      label: p,
      closeOnClick: m = !1,
      style: b,
      ...g
    } = e,
    _ = CZn.useRef(null),
    k = vC({
      guess: !0,
      label: p
    }),
    C = j$(!0)?.context.nodeId,
    E = um(u),
    {
      store: A
    } = Cw(),
    $ = A.useState("isActive", k.index),
    I = A.useState("itemProps"),
    R = A.context.typingRef,
    {
      getButtonProps: M,
      buttonRef: P
    } = v0({
      native: !1,
      composite: !0
    }),
    j = PVt({
      closeOnClick: m,
      highlighted: $,
      id: E,
      nodeId: C,
      store: A,
      typingRef: R,
      itemRef: _,
      itemMetadata: CDe
    });
  function L(B) {
    return Xh(j, B, M);
  }
  return i(L, "getItemProps"), Ui("a", e, {
    state: {
      highlighted: $
    },
    props: [I, g, L],
    ref: [_, P, a, k.ref]
  });
}, "MenuLinkItem"));
KPr.displayName = "MenuLinkItem", Gi(), Hc(), tc();
var XPr = EZn.createContext(void 0);
XPr.displayName = "ToolbarRootContext";
function jVt(r) {
  const e = EZn.useContext(XPr);
  if (e === void 0 && !r) throw new Error("Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.");
  return e;
}
i(jVt, "useToolbarRootContext");
var YPr = SZn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      finalFocus: p,
      ...m
    } = e,
    {
      store: b
    } = Cw(),
    {
      side: g,
      align: _
    } = j$(),
    k = jVt(!0) != null,
    x = b.useState("open"),
    C = b.useState("transitionStatus"),
    E = b.useState("popupProps"),
    A = b.useState("mounted"),
    $ = b.useState("instantType"),
    I = b.useState("activeTriggerElement"),
    R = b.useState("parent"),
    M = b.useState("lastOpenChangeReason"),
    P = b.useState("rootId"),
    j = b.useState("floatingRootContext"),
    L = b.useState("floatingTreeRoot"),
    z = b.useState("closeDelay"),
    B = b.useState("hoverEnabled"),
    F = b.useState("disabled"),
    q = b.useState("openMethod"),
    H = R.type === "context-menu";
  jb({
    open: x,
    ref: b.context.popupRef,
    onComplete() {
      x && b.context.onOpenChangeComplete?.(!0);
    }
  }), SZn.useEffect(() => {
    function J(te) {
      b.setOpen(!1, Yi(te.reason, te.domEvent));
    }
    return i(J, "handleClose"), L.events.on("close", J), () => {
      L.events.off("close", J);
    };
  }, [L.events, b]), sDe(j, {
    enabled: B && !F && !H && R.type !== "menubar",
    closeDelay: z
  });
  const Z = b.useStateSetter("popupElement"),
    V = {
      transitionStatus: C,
      side: g,
      align: _,
      open: x,
      nested: R.type === "menu",
      instant: $
    },
    K = Ui("div", e, {
      state: V,
      ref: [a, b.context.popupRef, Z],
      stateAttributesMapping: PQ,
      props: [E, {
        onKeyDown(J) {
          k && kVt.has(J.key) && J.stopPropagation();
        }
      }, Tq(C), m, {
        "data-rootownerid": P
      }]
    });
  let X = R.type === void 0 || H;
  return (I || R.type === "menubar" && M !== fr.outsidePress) && (X = !0), vgi(KLe, {
    context: j,
    openInteractionType: q,
    modal: H,
    disabled: !A,
    returnFocus: p === void 0 ? X : p,
    initialFocus: R.type !== "menu",
    restoreFocus: !0,
    externalTree: R.type !== "menubar" ? L : void 0,
    previousFocusableElement: I,
    nextFocusableElement: R.type === void 0 ? b.context.triggerFocusTargetRef : void 0,
    beforeContentFocusGuardRef: R.type === void 0 ? b.context.beforeContentFocusGuardRef : void 0,
    children: K
  });
}, "MenuPopup"));
YPr.displayName = "MenuPopup";
var LVt = AZn.createContext(void 0);
LVt.displayName = "MenuPortalContext";
function JPr() {
  const r = AZn.useContext(LVt);
  if (r === void 0) throw new Error("Base UI: <Menu.Portal> is missing.");
  return r;
}
i(JPr, "useMenuPortalContext");
var QPr = kgi.forwardRef(i(function (e, a) {
  const {
      keepMounted: s = !1,
      ...l
    } = e,
    {
      store: u,
      parent: p
    } = Cw();
  if (!(u.useState("mounted") || s)) return null;
  const g = p.type === "menu" || p.type === "menubar" ? "group" : void 0;
  return TZn(LVt.Provider, {
    value: s,
    children: TZn(HLe, {
      ref: a,
      ...l,
      portalOwnerRole: g
    })
  });
}, "MenuPortal"));
QPr.displayName = "MenuPortal", Co();
var ADe = xgi.forwardRef(i(function (e, a) {
  const {
    cutout: s,
    ...l
  } = e;
  let u;
  if (s) {
    const p = s.getBoundingClientRect();
    u = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${p.left}px ${p.top}px,${p.left}px ${p.bottom}px,${p.right}px ${p.bottom}px,${p.right}px ${p.top}px,${p.left}px ${p.top}px)`;
  }
  return Cgi("div", {
    ref: a,
    role: "presentation",
    "data-base-ui-inert": "",
    ...l,
    style: {
      position: "fixed",
      inset: 0,
      userSelect: "none",
      WebkitUserSelect: "none",
      clipPath: u
    }
  });
}, "InternalBackdrop"));
ADe.displayName = "InternalBackdrop", Hc(), tc(), Gp(), ou(), Gp(), Co();
var ejr = {},
  tjr = {},
  njr = "";
function Zbe(r, e) {
  return OY(r) ? r : e;
}
i(Zbe, "getViewportScroller");
function DVt(r, e, a) {
  return /hidden|clip/.test(r.getComputedStyle(Zbe(e, a)).overflowY);
}
i(DVt, "isPageScrollLocked");
function rjr(r) {
  if (typeof document > "u") return !1;
  const e = wc(r);
  return nd(e).innerWidth - e.documentElement.clientWidth > 0;
}
i(rjr, "hasInsetScrollbars");
function ijr(r) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
  const a = wc(r),
    s = a.documentElement,
    l = a.body,
    u = Zbe(s, l),
    p = u.style.overflowY,
    m = s.style.scrollbarGutter;
  s.style.scrollbarGutter = "stable", u.style.overflowY = "scroll";
  const b = u.offsetWidth;
  u.style.overflowY = "hidden";
  const g = u.offsetWidth;
  return u.style.overflowY = p, s.style.scrollbarGutter = m, b === g;
}
i(ijr, "supportsStableScrollbarGutter");
function ajr(r) {
  const e = wc(r),
    a = e.documentElement,
    s = e.body,
    l = Zbe(a, s),
    u = {
      overflowY: l.style.overflowY,
      overflowX: l.style.overflowX
    };
  return Object.assign(l.style, {
    overflowY: "hidden",
    overflowX: "hidden"
  }), () => {
    Object.assign(l.style, u);
  };
}
i(ajr, "preventScrollOverlayScrollbars");
function ojr(r) {
  const e = wc(r),
    a = e.documentElement,
    s = e.body,
    l = nd(a);
  let u = 0,
    p = 0,
    m = !1;
  const b = I$.create();
  if (tf.engine.webkit && (l.visualViewport?.scale ?? 1) !== 1) return () => {};
  function g() {
    const C = l.getComputedStyle(a),
      E = l.getComputedStyle(s),
      I = (C.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    u = a.scrollTop, p = a.scrollLeft, ejr = {
      scrollbarGutter: a.style.scrollbarGutter,
      overflowY: a.style.overflowY,
      overflowX: a.style.overflowX
    }, njr = a.style.scrollBehavior, tjr = {
      position: s.style.position,
      height: s.style.height,
      width: s.style.width,
      boxSizing: s.style.boxSizing,
      overflowY: s.style.overflowY,
      overflowX: s.style.overflowX,
      scrollBehavior: s.style.scrollBehavior
    };
    const R = a.scrollHeight > a.clientHeight,
      M = a.scrollWidth > a.clientWidth,
      P = C.overflowY === "scroll" || E.overflowY === "scroll",
      j = C.overflowX === "scroll" || E.overflowX === "scroll",
      L = Math.max(0, l.innerWidth - s.clientWidth),
      z = Math.max(0, l.innerHeight - s.clientHeight),
      B = parseFloat(E.marginTop) + parseFloat(E.marginBottom),
      F = parseFloat(E.marginLeft) + parseFloat(E.marginRight),
      q = Zbe(a, s);
    if (m = ijr(r), m) {
      a.style.scrollbarGutter = I, q.style.overflowY = "hidden", q.style.overflowX = "hidden";
      return;
    }
    Object.assign(a.style, {
      scrollbarGutter: I,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (R || P) && (a.style.overflowY = "scroll"), (M || j) && (a.style.overflowX = "scroll"), Object.assign(s.style, {
      position: "relative",
      height: B || z ? `calc(100dvh - ${B + z}px)` : "100dvh",
      width: F || L ? `calc(100vw - ${F + L}px)` : "100vw",
      boxSizing: "border-box",
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), s.scrollTop = u, s.scrollLeft = p, a.setAttribute("data-base-ui-scroll-locked", ""), a.style.scrollBehavior = "unset";
  }
  i(g, "lockScroll");
  function _() {
    Object.assign(a.style, ejr), Object.assign(s.style, tjr), m || (a.scrollTop = u, a.scrollLeft = p, a.removeAttribute("data-base-ui-scroll-locked"), a.style.scrollBehavior = njr);
  }
  i(_, "cleanup");
  function k() {
    _(), b.request(g);
  }
  i(k, "handleResize"), g();
  const x = Vc(l, "resize", k);
  return () => {
    b.cancel(), _(), typeof l.removeEventListener == "function" && x();
  };
}
i(ojr, "preventScrollInsetScrollbars");
var sjr = class {
  constructor() {
    Ye(this, "lockCount", 0), Ye(this, "restore", null), Ye(this, "timeoutLock", T$.create()), Ye(this, "timeoutUnlock", T$.create()), Ye(this, "release", i(() => {
      this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
    }, "release")), Ye(this, "unlock", i(() => {
      this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
    }, "unlock"));
  }
  acquire(e) {
    return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
  }
  lock(e) {
    if (this.lockCount === 0 || this.restore !== null) return;
    const a = wc(e),
      s = a.documentElement,
      l = a.body,
      u = nd(s);
    if (DVt(u, s, l)) {
      const m = new u.MutationObserver(() => {
          DVt(u, s, l) || (m.disconnect(), this.restore = null, this.lock(e));
        }),
        b = {
          attributes: !0
        };
      m.observe(s, b), m.observe(l, b), this.restore = () => m.disconnect();
      return;
    }
    const p = tf.os.ios || !rjr(e);
    this.restore = p ? ajr(e) : ojr(e);
  }
};
i(sjr, "ScrollLocker");
var NEi = sjr,
  REi = new NEi();
function cjr(r = !0, e = null) {
  Lr(() => {
    if (r) return REi.acquire(e);
  }, [r, e]);
}
i(cjr, "useScrollLock"), Co();
var MEi = 20;
function TDe(r, e, a, s) {
  const [l, u] = Sgi.useState(!1);
  Lr(() => {
    if (!r || !e || a == null) {
      u(!1);
      return;
    }
    const p = wc(a).documentElement.clientWidth,
      m = a.offsetWidth;
    u(p > 0 && m > 0 && m >= p - MEi);
  }, [r, e, a]), cjr(r && (!e || l), s);
}
i(TDe, "useAnchoredPopupScrollLock");