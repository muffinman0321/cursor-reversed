function tVt(r) {
  const e = jz(28),
    {
      children: a,
      placement: s,
      offset: l,
      openDelay: u,
      closeDelay: p,
      disabled: m,
      defaultOpen: b,
      open: g,
      sameAxisOnly: _,
      onOpenChange: k,
      onOpenChangeComplete: x
    } = r,
    C = s === void 0 ? yDe : s,
    E = l === void 0 ? 8 : l,
    A = u === void 0 ? nEi : u,
    $ = p === void 0 ? zbe : p,
    I = m === void 0 ? !1 : m,
    R = _ === void 0 ? !1 : _,
    M = H8t(rEi),
    P = H8t(wDe),
    j = I || P,
    L = M?.open ?? A,
    z = M?.close ?? $,
    [B] = jX(g !== void 0 || b === !0),
    F = DMr(B, g),
    q = F !== null && !F.rootCommitted && g === !0 ? !1 : g,
    H = ETe(null);
  let Z;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (Z = {
    close: i(() => {
      H.current?.close();
    }, "close")
  }, e[0] = Z) : Z = e[0];
  const V = Z,
    [K, X] = jX(),
    [J] = jX(jMr);
  let te;
  e[1] !== k ? (te = i((Q, ce) => {
    k?.(Q, ce), ce.isCanceled || X(Q ? ce.trigger?.id : void 0);
  }, "t8"), e[1] = k, e[2] = te) : te = e[2];
  const ne = te;
  let ie;
  e[3] !== J || e[4] !== j || e[5] !== ne || e[6] !== P || e[7] !== F || e[8] !== E || e[9] !== x || e[10] !== K || e[11] !== C || e[12] !== q || e[13] !== R || e[14] !== z || e[15] !== L ? (ie = {
    actionsRef: H,
    descriptionId: J,
    disabled: j,
    instantDismiss: P,
    lazyRoot: F,
    offset: E,
    onOpenChange: ne,
    onOpenChangeComplete: x,
    open: q,
    openTriggerId: K,
    placement: C,
    sameAxisOnly: R,
    scrollDismissHandle: V,
    triggerCloseDelay: z,
    triggerDelay: L
  }, e[3] = J, e[4] = j, e[5] = ne, e[6] = P, e[7] = F, e[8] = E, e[9] = x, e[10] = K, e[11] = C, e[12] = q, e[13] = R, e[14] = z, e[15] = L, e[16] = ie) : ie = e[16];
  const W = ie;
  let oe;
  e[17] !== a || e[18] !== b || e[19] !== j || e[20] !== ne || e[21] !== F || e[22] !== x || e[23] !== g ? (oe = F === null ? oC(GP.Root, {
    actionsRef: H,
    defaultOpen: b,
    disabled: j,
    disableHoverablePopup: !0,
    onOpenChange: ne,
    onOpenChangeComplete: x,
    open: g,
    children: a
  }) : a, e[17] = a, e[18] = b, e[19] = j, e[20] = ne, e[21] = F, e[22] = x, e[23] = g, e[24] = oe) : oe = e[24];
  let le;
  return e[25] !== W || e[26] !== oe ? (le = oC(LMr.Provider, {
    value: W,
    children: oe
  }), e[25] = W, e[26] = oe, e[27] = le) : le = e[27], le;
}
i(tVt, "TooltipRoot");
function nVt(r) {
  const e = jz(28);
  let a, s, l, u, p;
  e[0] !== r ? ({
    children: a,
    ref: u,
    onFocus: s,
    onFocusCapture: l,
    ...p
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const {
      descriptionId: m,
      disabled: b,
      lazyRoot: g,
      triggerCloseDelay: _,
      triggerDelay: k
    } = Bbe("Tooltip.Trigger"),
    x = g?.mountRoot,
    C = g?.mountRootOnFocus;
  let E;
  e[6] !== C || e[7] !== l ? (E = i(B => {
    if (C !== void 0) {
      const F = B.target.closest("[data-base-ui-tooltip-trigger]");
      !(F !== null && F !== B.currentTarget && B.currentTarget.contains(F)) && B.target.matches(":focus") && C({
        relatedTarget: B.relatedTarget,
        target: B.target,
        trigger: B.currentTarget
      });
    }
    l?.(B);
  }, "t1"), e[6] = C, e[7] = l, e[8] = E) : E = e[8];
  const A = E;
  let $;
  e[9] !== s ? ($ = i(B => {
    const F = MMr.get(B.nativeEvent);
    if (F === void 0) {
      s?.(B);
      return;
    }
    F === B.currentTarget && B.stopPropagation();
  }, "t2"), e[9] = s, e[10] = $) : $ = e[10];
  const I = $,
    R = a.props.ref;
  let M;
  e[11] !== R || e[12] !== x || e[13] !== u ? (M = i(B => {
    if (B === null) return;
    const F = rVt(u, B),
      q = rVt(R, B);
    return x !== void 0 && B.addEventListener("mouseenter", x, {
      capture: !0,
      once: !0
    }), () => {
      x !== void 0 && B.removeEventListener("mouseenter", x, {
        capture: !0
      }), F(), q();
    };
  }, "t3"), e[11] = R, e[12] = x, e[13] = u, e[14] = M) : M = e[14];
  const P = M,
    j = g?.handle;
  let L;
  e[15] !== a || e[16] !== m ? (L = i((B, F) => {
    const q = Xh(B, a.props);
    return q.ref = B.ref, F.open && (q["aria-describedby"] = [q["aria-describedby"], m].filter(Boolean).join(" ")), Whi(a, q);
  }, "t5"), e[15] = a, e[16] = m, e[17] = L) : L = e[17];
  let z;
  return e[18] !== b || e[19] !== I || e[20] !== A || e[21] !== j || e[22] !== L || e[23] !== _ || e[24] !== k || e[25] !== p || e[26] !== P ? (z = oC(GP.Trigger, {
    ...p,
    closeDelay: _,
    delay: k,
    disabled: b,
    handle: j,
    onFocus: I,
    onFocusCapture: A,
    ref: P,
    render: L
  }), e[18] = b, e[19] = I, e[20] = A, e[21] = j, e[22] = L, e[23] = _, e[24] = k, e[25] = p, e[26] = P, e[27] = z) : z = e[27], z;
}
i(nVt, "TooltipTrigger");
function rVt(r, e) {
  if (typeof r == "function") {
    const a = r(e);
    return typeof a == "function" ? a : () => r(null);
  }
  return r != null ? (r.current = e, () => {
    r.current = null;
  }) : () => {};
}
i(rVt, "attachRef");
function iVt(r) {
  const e = jz(5),
    {
      lazyRoot: a
    } = Bbe("Tooltip.Popup");
  if (a === null) {
    let l;
    return e[0] !== r ? (l = oC(aVt, {
      ...r
    }), e[0] = r, e[1] = l) : l = e[1], l;
  }
  let s;
  return e[2] !== a || e[3] !== r ? (s = a.rootMounted ? oC(FMr, {
    ...r,
    lazyRoot: a
  }) : null, e[2] = a, e[3] = r, e[4] = s) : s = e[4], s;
}
i(iVt, "TooltipFloatingSurface");
function FMr(r) {
  const e = jz(16);
  let a, s;
  e[0] !== r ? ({
    lazyRoot: a,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s) : (a = e[1], s = e[2]);
  const {
      actionsRef: l,
      disabled: u,
      onOpenChange: p,
      onOpenChangeComplete: m,
      open: b
    } = Bbe("Tooltip.Popup"),
    {
      handle: g,
      onRootCommit: _
    } = a;
  let k, x;
  e[3] !== _ ? (k = i(() => {
    _();
  }, "t1"), x = [_], e[3] = _, e[4] = k, e[5] = x) : (k = e[4], x = e[5]), rZn(k, x);
  let C;
  e[6] !== s ? (C = oC(aVt, {
    ...s
  }), e[6] = s, e[7] = C) : C = e[7];
  let E;
  return e[8] !== l || e[9] !== u || e[10] !== g || e[11] !== p || e[12] !== m || e[13] !== b || e[14] !== C ? (E = oC(GP.Root, {
    actionsRef: l,
    disabled: u,
    disableHoverablePopup: !0,
    handle: g,
    onOpenChange: p,
    onOpenChangeComplete: m,
    open: b,
    children: C
  }), e[8] = l, e[9] = u, e[10] = g, e[11] = p, e[12] = m, e[13] = b, e[14] = C, e[15] = E) : E = e[15], E;
}
i(FMr, "TooltipLazyBaseRoot");
function aVt(r) {
  const e = jz(26),
    {
      content: a,
      anchor: s,
      ariaLabel: l,
      width: u,
      minWidth: p,
      maxWidth: m
    } = r,
    {
      descriptionId: b,
      instantDismiss: g,
      offset: _,
      openTriggerId: k,
      placement: x,
      sameAxisOnly: C,
      scrollDismissHandle: E
    } = Bbe("Tooltip.Popup"),
    A = a3(),
    $ = eVt(E, k),
    {
      side: I,
      align: R,
      sideOffset: M,
      alignOffset: P,
      collisionAvoidance: j,
      positionMethod: L
    } = KP(x, _, C);
  let z;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (z = $q(K8i), e[0] = z) : z = e[0];
  const B = z;
  let F;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (F = _n(gDe, $Mr, X8i, iEi.base, GQ), e[1] = F) : F = e[1];
  const q = F;
  if (g) return null;
  const H = A ?? void 0;
  let Z;
  e[2] !== m || e[3] !== p || e[4] !== u ? (Z = u === void 0 && p === void 0 && m === void 0 ? q.style : {
    ...q.style,
    width: u,
    minWidth: p,
    maxWidth: m
  }, e[2] = m, e[3] = p, e[4] = u, e[5] = Z) : Z = e[5];
  let V;
  e[6] !== a ? (V = typeof a == "function" ? a() : a, e[6] = a, e[7] = V) : V = e[7];
  let K;
  e[8] !== l || e[9] !== b || e[10] !== $ || e[11] !== Z || e[12] !== V ? (K = oC(GP.Popup, {
    "aria-label": l,
    className: q.className,
    "data-component": "tooltip-popup",
    id: b,
    ref: $,
    role: "tooltip",
    style: Z,
    children: V
  }), e[8] = l, e[9] = b, e[10] = $, e[11] = Z, e[12] = V, e[13] = K) : K = e[13];
  let X;
  e[14] !== R || e[15] !== P || e[16] !== s || e[17] !== j || e[18] !== L || e[19] !== I || e[20] !== M || e[21] !== K ? (X = oC(GP.Positioner, {
    align: R,
    alignOffset: P,
    anchor: s,
    className: B.className,
    collisionAvoidance: j,
    collisionPadding: 8,
    positionMethod: L,
    side: I,
    sideOffset: M,
    style: B.style,
    children: K
  }), e[14] = R, e[15] = P, e[16] = s, e[17] = j, e[18] = L, e[19] = I, e[20] = M, e[21] = K, e[22] = X) : X = e[22];
  let J;
  return e[23] !== H || e[24] !== X ? (J = oC(GP.Portal, {
    container: H,
    children: X
  }), e[23] = H, e[24] = X, e[25] = J) : J = e[25], J;
}
i(aVt, "TooltipPortalSurface");
function OMr(r) {
  const e = jz(7),
    {
      children: a,
      anchor: s,
      "aria-label": l,
      width: u,
      minWidth: p,
      maxWidth: m
    } = r;
  let b;
  return e[0] !== s || e[1] !== l || e[2] !== a || e[3] !== m || e[4] !== p || e[5] !== u ? (b = oC(iVt, {
    anchor: s,
    ariaLabel: l,
    content: a,
    maxWidth: m,
    minWidth: p,
    width: u
  }), e[0] = s, e[1] = l, e[2] = a, e[3] = m, e[4] = p, e[5] = u, e[6] = b) : b = e[6], b;
}
i(OMr, "TooltipPopup");
function hm(r) {
  const e = LVn(47);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M;
  e[0] !== r ? ({
    children: s,
    content: u,
    placement: $,
    offset: k,
    openDelay: A,
    closeDelay: l,
    disabled: m,
    defaultOpen: p,
    open: E,
    "aria-label": a,
    width: M,
    minWidth: _,
    maxWidth: g,
    sameAxisOnly: I,
    onOpenChange: x,
    onOpenChangeComplete: C,
    ref: b,
    ...R
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18]);
  let P, j;
  if (e[19] !== s ? (P = mhi.only(s), j = fhi(P), e[19] = s, e[20] = P, e[21] = j) : (P = e[20], j = e[21]), !j) {
    let F;
    return e[22] !== s ? (F = sC(tgi, {
      children: s
    }), e[22] = s, e[23] = F) : F = e[23], F;
  }
  let L;
  e[24] !== P || e[25] !== b || e[26] !== R ? (L = sC(nVt, {
    ...R,
    ref: b,
    children: P
  }), e[24] = P, e[25] = b, e[26] = R, e[27] = L) : L = e[27];
  let z;
  e[28] !== a || e[29] !== u || e[30] !== g || e[31] !== _ || e[32] !== M ? (z = sC(iVt, {
    ariaLabel: a,
    content: u,
    maxWidth: g,
    minWidth: _,
    width: M
  }), e[28] = a, e[29] = u, e[30] = g, e[31] = _, e[32] = M, e[33] = z) : z = e[33];
  let B;
  return e[34] !== l || e[35] !== p || e[36] !== m || e[37] !== k || e[38] !== x || e[39] !== C || e[40] !== E || e[41] !== A || e[42] !== $ || e[43] !== I || e[44] !== L || e[45] !== z ? (B = ATe(tVt, {
    closeDelay: l,
    defaultOpen: p,
    disabled: m,
    offset: k,
    onOpenChange: x,
    onOpenChangeComplete: C,
    open: E,
    openDelay: A,
    placement: $,
    sameAxisOnly: I,
    children: [L, z]
  }), e[34] = l, e[35] = p, e[36] = m, e[37] = k, e[38] = x, e[39] = C, e[40] = E, e[41] = A, e[42] = $, e[43] = I, e[44] = L, e[45] = z, e[46] = B) : B = e[46], B;
}
i(hm, "Tooltip"), (function (r) {
  r.Root = tVt, r.Trigger = nVt, r.Popup = OMr;
})(hm || (hm = {}));
function Iq(r) {
  const e = LVn(26),
    {
      title: a,
      subtitle: s,
      shortcut: l,
      shortcutRows: u,
      layout: p,
      children: m
    } = r,
    b = (u?.length ?? 0) > 0,
    _ = (p ?? (a && l && !b ? "inline" : "stacked")) === "inline";
  let k;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-193iq5w ui-dj266r ui-1j8vncd"
  }, e[0] = k) : k = e[0];
  const x = k;
  let C;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (C = {
    className: "ui-78zum5 ui-dt5ytf ui-137clkk"
  }, e[1] = C) : C = e[1];
  const E = C;
  let A;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    0: {
      className: "ui-78zum5 ui-1pha0wt ui-euugli ui-j0a0fe"
    },
    1: {
      className: "ui-78zum5 ui-euugli ui-j0a0fe ui-6s0dn4 ui-1qughib ui-1oot3zn"
    }
  }, e[2] = A) : A = e[2];
  const $ = A[!!_ << 0];
  let I;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    className: "ui-78zum5 ui-euugli ui-j0a0fe ui-6s0dn4 ui-1qughib ui-1oot3zn"
  }, e[3] = I) : I = e[3];
  const R = I;
  let M, P, j;
  if (e[4] !== b || e[5] !== l || e[6] !== u) {
    const H = {
      className: "ui-1wm8ruf ui-4b2ntj ui-ss6m8b ui-jlip5 ui-kyw5k8 ui-2lah0s"
    };
    let Z;
    e[10] === Symbol.for("react.memo_cache_sentinel") ? (Z = {
      className: "ui-euugli ui-j0a0fe"
    }, e[10] = Z) : Z = e[10], j = Z;
    let V;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (V = {
      className: "ui-78zum5 ui-dt5ytf ui-11twubx"
    }, e[11] = V) : V = e[11];
    const K = V;
    M = oVt(l, H.className, H.style), P = b ? sC("div", {
      className: K.className,
      style: K.style,
      children: u?.map(X => ATe("div", {
        "data-component": "tooltip-title-row",
        className: R.className,
        "data-inline": !0,
        style: R.style,
        children: [sC(xo, {
          size: "md",
          weight: "regular",
          color: "primary",
          children: X.label
        }), oVt(X.shortcut, H.className, H.style)]
      }, X.id))
    }) : null, e[4] = b, e[5] = l, e[6] = u, e[7] = M, e[8] = P, e[9] = j;
  } else M = e[7], P = e[8], j = e[9];
  const L = P;
  let z;
  e[12] !== _ || e[13] !== M || e[14] !== a || e[15] !== $ || e[16] !== j ? (z = a && ATe("div", {
    "data-component": "tooltip-title-row",
    className: $.className,
    "data-inline": _ || void 0,
    style: $.style,
    children: [sC(xo, {
      className: j.className,
      color: "primary",
      size: "md",
      style: j.style,
      weight: "regular",
      children: a
    }), _ && M]
  }), e[12] = _, e[13] = M, e[14] = a, e[15] = $, e[16] = j, e[17] = z) : z = e[17];
  let B;
  e[18] !== s ? (B = s && sC(xo, {
    size: "sm",
    color: "secondary",
    children: s
  }), e[18] = s, e[19] = B) : B = e[19];
  const F = !_ && !b && M;
  let q;
  return e[20] !== m || e[21] !== L || e[22] !== z || e[23] !== B || e[24] !== F ? (q = sC("div", {
    "data-component": "tooltip-content",
    className: x.className,
    style: x.style,
    children: ATe("div", {
      "data-component": "tooltip-body",
      className: E.className,
      style: E.style,
      children: [z, B, L, F, m]
    })
  }), e[20] = m, e[21] = L, e[22] = z, e[23] = B, e[24] = F, e[25] = q) : q = e[25], q;
}
i(Iq, "TooltipContent");
function oVt(r, e, a) {
  return r ? typeof r == "string" ? zMr(r) ? sC(wNr, {
    className: e,
    shortcut: r,
    size: "sm"
  }) : sC(xo, {
    className: e,
    size: "sm",
    color: "tertiary",
    style: a,
    children: r
  }) : e ? sC(xo, {
    className: e,
    size: "sm",
    color: "tertiary",
    style: a,
    children: r
  }) : r : null;
}
i(oVt, "renderShortcut");
function zMr(r) {
  const e = r.trim();
  return e.length === 0 || /\sor\s/i.test(e) ? !1 : /[+\u2303\u21E7\u2325\u2318\u2190\u2192\u2191\u2193\u21E5\u232B\u23CE\u2423]/.test(e) || /^[a-z0-9]$/i.test(e) || /^[^\w\s]$/.test(e) ? !0 : /\b(ctrl|cmd|alt|option|shift|esc|escape|enter|return|tab|delete|del|insert|ins|pgup|pagedown|pgdn|up|down|left|right|space|win|windows|f\d{1,2})\b/i.test(e);
}
i(zMr, "isKeyboardShortcutLike");
var f8 = {
  root: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kGNEyG: "ui-1cy8zhl",
    kOIVth: "ui-11twubx",
    kzqmXN: "ui-h8yej3",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    $$css: !0
  },
  titleRow: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-1oot3zn",
    kzqmXN: "ui-h8yej3",
    $$css: !0
  },
  titleGroup: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-ehausa",
    k7Eaqz: "ui-euugli",
    $$css: !0
  },
  title: {
    keoZOQ: "ui-dj266r",
    km5ZXQ: "ui-1yf7rl7",
    k1K539: "ui-at24cr",
    koQZXg: "ui-j3b58b",
    kMwMTN: "ui-1wd3ewq",
    k63SB2: "ui-20ajya",
    kTgw9: "ui-13faqbe",
    kHjlTd: "ui-1mzt3pk",
    $$css: !0
  },
  helpLink: {
    k1xSpc: "ui-3nfvp2",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-l56j7k",
    kmuXW: "ui-2lah0s",
    kMwMTN: "ui-4b2ntj ui-xs50az",
    kMnn75: "ui-krqix3",
    $$css: !0
  },
  helpIcon: {
    k1xSpc: "ui-1lliihq",
    $$css: !0
  },
  trailing: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-ehausa",
    kmuXW: "ui-2lah0s",
    koQZXg: "ui-8x9d4c",
    $$css: !0
  },
  contentRow: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-1cy8zhl",
    kOIVth: "ui-1oot3zn",
    kzqmXN: "ui-h8yej3",
    $$css: !0
  },
  description: {
    keoZOQ: "ui-dj266r",
    km5ZXQ: "ui-1yf7rl7",
    k1K539: "ui-at24cr",
    koQZXg: "ui-j3b58b",
    kMwMTN: "ui-19aaqeu",
    kTgw9: "ui-13faqbe",
    kHjlTd: "ui-1mzt3pk",
    $$css: !0
  },
  descriptionTrailing: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-ehausa",
    kmuXW: "ui-2lah0s",
    koQZXg: "ui-8x9d4c",
    $$css: !0
  }
};
function BMr() {
  return f8.root;
}
i(BMr, "pageHeaderRootStyleForProps");
function qMr() {
  return f8.titleRow;
}
i(qMr, "pageHeaderTitleRowStyleForProps");
function UMr() {
  return f8.titleGroup;
}
i(UMr, "pageHeaderTitleGroupStyleForProps");
function GMr() {
  return [f8.title, zTt.root];
}
i(GMr, "pageHeaderTitleStyleForProps");
function WMr() {
  return f8.helpLink;
}
i(WMr, "pageHeaderHelpLinkStyleForProps");
function HMr() {
  return f8.helpIcon;
}
i(HMr, "pageHeaderHelpIconStyleForProps");
function VMr() {
  return f8.trailing;
}
i(VMr, "pageHeaderTrailingStyleForProps");
function ZMr() {
  return f8.contentRow;
}
i(ZMr, "pageHeaderContentRowStyleForProps");
function KMr() {
  return [f8.description, hw.root];
}
i(KMr, "pageHeaderDescriptionStyleForProps");
function XMr() {
  return f8.descriptionTrailing;
}
i(XMr, "pageHeaderDescriptionTrailingStyleForProps");
function YMr(r) {
  const e = jVn(10),
    {
      href: a,
      tooltipLabel: s
    } = r;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = _n(WMr()), e[0] = l) : l = e[0];
  const u = l;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = _n(HMr()), e[1] = p) : p = e[1];
  const m = p;
  let b;
  e[2] !== s ? (b = OM(Mn, {
    "aria-label": s,
    className: m.className,
    name: "question",
    size: "base",
    style: m.style
  }), e[2] = s, e[3] = b) : b = e[3];
  let g;
  e[4] !== a || e[5] !== b ? (g = OM("a", {
    className: u.className,
    href: a,
    rel: "noopener noreferrer",
    style: u.style,
    target: "_blank",
    children: b
  }), e[4] = a, e[5] = b, e[6] = g) : g = e[6];
  let _;
  return e[7] !== g || e[8] !== s ? (_ = OM(hm, {
    content: s,
    placement: "top",
    children: g
  }), e[7] = g, e[8] = s, e[9] = _) : _ = e[9], _;
}
i(YMr, "PageHeaderHelpLink");
function sVt(r) {
  const e = jVn(24),
    {
      title: a,
      description: s,
      trailing: l,
      descriptionTrailing: u,
      helpLink: p,
      helpTooltipLabel: m,
      className: b
    } = r,
    g = m === void 0 ? "Learn more" : m,
    _ = a != null || p != null || l != null,
    k = s != null || u != null;
  let x;
  e[0] !== b ? (x = Ne({
    rootClass: "ui-page-header",
    stylexStyles: BMr(),
    className: b
  }), e[0] = b, e[1] = x) : x = e[1];
  const C = x;
  let E;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (E = _n(qMr()), e[2] = E) : E = e[2];
  const A = E;
  let $;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? ($ = _n(UMr()), e[3] = $) : $ = e[3];
  const I = $;
  let R;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (R = _n(GMr()), e[4] = R) : R = e[4];
  const M = R;
  let P;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (P = _n(VMr()), e[5] = P) : P = e[5];
  const j = P;
  let L;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (L = _n(ZMr()), e[6] = L) : L = e[6];
  const z = L;
  let B;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (B = _n(KMr()), e[7] = B) : B = e[7];
  const F = B;
  let q;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (q = _n(XMr()), e[8] = q) : q = e[8];
  const H = q;
  if (!_ && !k) return null;
  let Z;
  e[9] !== _ || e[10] !== p || e[11] !== g || e[12] !== a || e[13] !== l ? (Z = _ && TTe("div", {
    className: A.className,
    style: A.style,
    children: [TTe("div", {
      className: I.className,
      style: I.style,
      children: [a != null && OM("h1", {
        className: M.className,
        style: M.style,
        children: a
      }), p != null && OM(YMr, {
        href: p,
        tooltipLabel: g
      })]
    }), l != null && OM("div", {
      className: j.className,
      style: j.style,
      children: l
    })]
  }), e[9] = _, e[10] = p, e[11] = g, e[12] = a, e[13] = l, e[14] = Z) : Z = e[14];
  let V;
  e[15] !== s || e[16] !== u || e[17] !== k ? (V = k && TTe("div", {
    className: z.className,
    style: z.style,
    children: [s != null && OM("p", {
      className: F.className,
      style: F.style,
      children: s
    }), u != null && OM("div", {
      className: H.className,
      style: H.style,
      children: u
    })]
  }), e[15] = s, e[16] = u, e[17] = k, e[18] = V) : V = e[18];
  let K;
  return e[19] !== C.className || e[20] !== C.style || e[21] !== Z || e[22] !== V ? (K = TTe("header", {
    className: C.className,
    style: C.style,
    children: [Z, V]
  }), e[19] = C.className, e[20] = C.style, e[21] = Z, e[22] = V, e[23] = K) : K = e[23], K;
}
i(sVt, "PageHeader");
var h8 = {};
Qr(h8, {
  Indicator: () => fPr,
  List: () => xPr,
  Panel: () => bPr,
  Root: () => rPr,
  Tab: () => iPr
}), OT(), Co(), yc(), Gi(), b1(), yc(), Co(), gnr();
function Nq(r) {
  const {
      children: e,
      elementsRef: a,
      labelsRef: s,
      onMapChange: l
    } = r,
    u = Hr(l),
    [, p] = LX.useState(!1),
    m = Km(QMr).current,
    b = Km(JMr).current,
    g = LX.useRef(0),
    _ = LX.useRef(!0),
    k = LX.useRef(null),
    x = LX.useRef(null),
    C = Hr(() => {
      _.current || (_.current = !0, p(j => !j));
    }),
    E = Hr((j, L) => {
      b.set(j, L), C();
    }),
    A = Hr(j => {
      b.delete(j), C();
    }),
    $ = Hr(j => {
      const L = new Map();
      return a.current.length = 0, s && (s.current.length = 0), j.forEach(z => {
        L.set(z.element, {
          ...(z.registration.metadata ?? {}),
          index: z.index
        }), a.current[z.index] = z.element, s && (s.current[z.index] = z.registration.label !== void 0 ? z.registration.label : z.registration.textRef?.current?.textContent ?? z.element.textContent);
      }), g.current = a.current.length, L;
    });
  function I(j) {
    if (x.current?.disconnect(), x.current = null, typeof MutationObserver != "function" || j.length < 2) return;
    const L = new MutationObserver(B => {
      if (!nPr(B)) return;
      let F = null;
      for (const q of j) if (q.isConnected) {
        if (F && cVt(F, q) > 0) {
          L.disconnect(), C();
          return;
        }
        F = q;
      }
    });
    x.current = L;
    const z = new Set();
    for (let B = 1; B < j.length; B += 1) {
      const F = tPr(j[B - 1], j[B]);
      F && z.add(F);
    }
    z.forEach(B => L.observe(B, {
      childList: !0
    }));
  }
  i(I, "observe");
  const R = Hr(() => {
    const [j, L] = ePr(b),
      z = $(j),
      B = k.current,
      F = !B || B.length !== j.length || j.some((q, H) => {
        const Z = B[H];
        return q.index !== Z.index || q.element !== Z.element || q.registration.index !== Z.registration.index || q.registration.metadata !== Z.registration.metadata;
      });
    I(L), k.current = j, _.current = !1, F && (m.forEach(q => q(z)), u(z));
  });
  Lr(() => (!_.current && k.current && $(k.current), () => {
    a.current = [], s && (s.current = []);
  }), [a, s, $]), Lr(() => {
    _.current && R();
  }), Lr(() => () => {
    x.current?.disconnect(), _.current = !0;
  }, []);
  const M = Hr(j => (m.add(j), () => {
      m.delete(j);
    })),
    P = LX.useMemo(() => ({
      register: E,
      unregister: A,
      subscribeMapChange: M,
      nextIndexRef: g
    }), [E, A, M, g]);
  return ngi(MIe.Provider, {
    value: P,
    children: e
  });
}
i(Nq, "CompositeList");
function JMr() {
  return new Map();
}
i(JMr, "createMap");
function QMr() {
  return new Set();
}
i(QMr, "createListeners");
function ePr(r) {
  const e = new Set(),
    a = [],
    s = [];
  r.forEach((u, p) => {
    if (!p.isConnected) return;
    const m = u.index,
      b = {
        index: m ?? -1,
        element: p,
        registration: u
      };
    m === null ? s.push(b) : m >= 0 && (e.add(m), a.push(b));
  });
  let l = 0;
  return s.sort((u, p) => cVt(u.element, p.element)), s.forEach(u => {
    for (; e.has(l);) l += 1;
    u.index = l, a.push(u), l += 1;
  }), e.size > 0 && a.sort((u, p) => u.index - p.index), [a, s.map(u => u.element)];
}
i(ePr, "getCompositeListSnapshot");
function tPr(r, e) {
  let a = r.parentElement;
  for (; a && !a.contains(e);) a = a.parentElement;
  return a;
}
i(tPr, "getCommonAncestor");
function nPr(r) {
  for (const e of r) for (let a = 0; a < e.removedNodes.length; a += 1) if (e.removedNodes[a].isConnected) return !0;
  return !1;
}
i(nPr, "hasMovedNode");
function cVt(r, e) {
  return r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
i(cVt, "sortByDocumentPosition");
var lVt = iZn.createContext(void 0);
lVt.displayName = "TabsRootContext";
function qbe() {
  const r = iZn.useContext(lVt);
  if (r === void 0) throw new Error("Base UI: TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>.");
  return r;
}
i(qbe, "useTabsRootContext");
var aEi = "data-activation-direction",
  Ube = {
    tabActivationDirection: i(r => ({
      [aEi]: r
    }), "tabActivationDirection")
  };
Hc(), tc();
var rPr = Iy.forwardRef(i(function (e, a) {
  const {
      className: s,
      defaultValue: l = 0,
      onValueChange: u,
      orientation: p = "horizontal",
      render: m,
      value: b,
      style: g,
      ..._
    } = e,
    k = e.defaultValue !== void 0,
    x = Iy.useRef([]),
    [C, E] = Iy.useState(() => new Map()),
    [A, $] = c3({
      controlled: b,
      default: l,
      name: "Tabs",
      state: "value"
    }),
    I = b !== void 0,
    [R, M] = Iy.useState(() => new Map()),
    P = Iy.useRef(void 0),
    j = Iy.useCallback(ue => _De(R, ue), [R]),
    [L, z] = Iy.useState(() => ({
      previousValue: A,
      tabActivationDirection: "none"
    })),
    {
      previousValue: B,
      tabActivationDirection: F
    } = L;
  let q = F,
    H = !1;
  B !== A && (q = uVt(B, A, p, R), H = B != null && A != null && j(A) == null);
  const Z = H ? B : A,
    V = B !== Z || F !== q;
  Lr(() => {
    V && z({
      previousValue: Z,
      tabActivationDirection: q
    });
  }, [Z, V, q]);
  const K = Hr((ue, ge) => {
      const we = uVt(A, ue, p, R);
      ge.activationDirection = we, u?.(ue, ge), !ge.isCanceled && $(ue);
    }),
    X = Hr((ue, ge) => {
      u?.(ue, Yi(ge, void 0, void 0, {
        activationDirection: "none"
      }));
    }),
    J = Hr((ue, ge) => (E(we => {
      const Ce = new Map(we);
      return Ce.set(ue, ge), Ce;
    }), () => {
      E(we => {
        if (we.get(ue) !== ge) return we;
        const Ce = new Map(we);
        return Ce.delete(ue), Ce;
      });
    })),
    te = Iy.useCallback(ue => C.get(ue), [C]),
    ne = Iy.useCallback(ue => {
      for (const ge of R.values()) if (ue === ge.value) return ge.id;
    }, [R]),
    ie = Iy.useMemo(() => ({
      getTabElementBySelectedValue: j,
      getTabIdByPanelValue: ne,
      getTabPanelIdByValue: te,
      onValueChange: K,
      orientation: p,
      registerMountedTabPanel: J,
      setTabMap: M,
      tabActivationDirection: q,
      value: A
    }), [j, ne, te, K, p, J, M, q, A]),
    W = Iy.useMemo(() => {
      for (const ue of R.values()) if (ue.value === A) return ue;
    }, [R, A]),
    oe = Iy.useMemo(() => {
      for (const ue of R.values()) if (!ue.disabled) return ue.value;
    }, [R]),
    le = Iy.useRef(!k),
    Q = Iy.useRef(l),
    ce = Iy.useRef(k),
    de = Iy.useRef(!1);
  Lr(() => {
    if (I) return;
    function ue(Ae, Se) {
      $(Ae), z({
        previousValue: Ae,
        tabActivationDirection: "none"
      }), X(Ae, Se), le.current = !1;
    }
    if (i(ue, "commitAutomaticValueChange"), R.size === 0) {
      de.current && A !== null && !P.current?.isConnected && ue(null, fr.missing);
      return;
    }
    de.current = !0, P.current = R.keys().next().value;
    const ge = W?.disabled,
      we = W == null && A !== null;
    if (!ge && A === Q.current && (ce.current = !1), ce.current && ge && A === Q.current) return;
    const Ce = le.current;
    if (ge || we) {
      const Ae = oe ?? null;
      if (A === Ae) {
        le.current = !1;
        return;
      }
      let Se = fr.missing;
      Ce ? Se = fr.initial : ge && (Se = fr.disabled), ue(Ae, Se);
      return;
    }
    Ce && W != null && (X(A, fr.initial), le.current = !1);
  }, [oe, I, X, W, $, R, A]);
  const ye = Ui("div", e, {
    state: {
      orientation: p,
      tabActivationDirection: q
    },
    ref: a,
    props: _,
    stateAttributesMapping: Ube
  });
  return aZn(lVt.Provider, {
    value: ie,
    children: aZn(Nq, {
      elementsRef: x,
      children: ye
    })
  });
}, "TabsRoot"));
rPr.displayName = "TabsRoot";
function _De(r, e) {
  for (const [a, s] of r.entries()) if (e === s.value) return a;
  return null;
}
i(_De, "findTabElement");
function uVt(r, e, a, s) {
  if (r == null || e == null) return "none";
  const [l, u, p] = a === "horizontal" ? ["left", "left", "right"] : ["top", "up", "down"],
    m = _De(s, r),
    b = _De(s, e);
  if (m == null || b == null) return m !== b && (typeof r == "number" || typeof r == "string") && typeof r == typeof e ? e > r ? p : u : "none";
  const g = m.getBoundingClientRect()[l],
    _ = b.getBoundingClientRect()[l];
  return _ < g ? u : _ > g ? p : "none";
}
i(uVt, "computeActivationDirection"), Gp(), Co(), yc(), Xm(), Gi(), Zme();
var vDe = "data-composite-item-active";
wnr(), Wme();
var dVt = oZn.createContext(void 0);
dVt.displayName = "TabsListContext";
function pVt() {
  const r = oZn.useContext(dVt);
  if (r === void 0) throw new Error("Base UI: TabsListContext is missing. TabsList parts must be placed within <Tabs.List>.");
  return r;
}
i(pVt, "useTabsListContext"), Hc(), tc();
var iPr = DX.forwardRef(i(function (e, a) {
  const {
      className: s,
      disabled: l = !1,
      render: u,
      value: p,
      id: m,
      nativeButton: b = !0,
      style: g,
      ..._
    } = e,
    {
      value: k,
      getTabPanelIdByValue: x,
      onValueChange: C,
      orientation: E,
      tabActivationDirection: A
    } = qbe(),
    {
      activateOnFocus: $,
      registerTabResizeObserverElement: I,
      tabsListElement: R
    } = pVt(),
    {
      highlightedIndex: M,
      onHighlightedIndexChange: P
    } = Gme(),
    j = um(m),
    L = DX.useMemo(() => ({
      disabled: l,
      id: j,
      value: p
    }), [l, j, p]),
    {
      compositeProps: z,
      compositeRef: B,
      index: F
    } = x$t({
      metadata: L
    }),
    q = p === k,
    H = DX.useRef(!1),
    Z = DX.useRef(null),
    V = Hr(de => {
      Z.current?.(), Z.current = de ? I(de) : null;
    });
  Lr(() => {
    if (H.current) {
      H.current = !1;
      return;
    }
    if (!(q && F > -1 && M !== F)) return;
    const de = R;
    if (de != null) {
      const pe = P0(wc(de));
      if (pe && Fa(de, pe)) return;
    }
    l || P(F);
  }, [q, F, M, P, l, R]);
  const {
      getButtonProps: K,
      buttonRef: X
    } = v0({
      disabled: l,
      native: b,
      focusableWhenDisabled: !0
    }),
    J = x(p),
    te = DX.useRef(!1),
    ne = DX.useRef(!1);
  function ie(de) {
    C(p, Yi(fr.none, de.nativeEvent, void 0, {
      activationDirection: "none"
    }));
  }
  i(ie, "activate");
  function W(de) {
    q || l || ie(de);
  }
  i(W, "onClick");
  function oe(de) {
    q || l || $ && (!te.current || ne.current) && ie(de);
  }
  i(oe, "onFocus");
  function le(de) {
    if (q || l) return;
    te.current = !0, ne.current = de.button === 0;
    const pe = wc(de.currentTarget);
    function ye() {
      te.current = !1, ne.current = !1, pe.removeEventListener("pointerup", ye), pe.removeEventListener("pointercancel", ye);
    }
    i(ye, "handlePointerEnd"), pe.addEventListener("pointerup", ye), pe.addEventListener("pointercancel", ye);
  }
  return i(le, "onPointerDown"), Ui("button", e, {
    state: {
      disabled: l,
      active: q,
      orientation: E,
      tabActivationDirection: A
    },
    ref: [a, X, B, V],
    props: [z, {
      role: "tab",
      "aria-controls": J,
      "aria-selected": q,
      id: j,
      onClick: W,
      onFocus: oe,
      onPointerDown: le,
      [vDe]: q ? "" : void 0,
      onKeyDownCapture() {
        H.current = !0;
      }
    }, _, K],
    stateAttributesMapping: Ube
  });
}, "TabsTab"));
iPr.displayName = "TabsTab", ou(), Gp();
var oEi = "";
Ol();
function aPr() {
  return ec;
}
i(aPr, "subscribe");
function oPr() {
  return !1;
}
i(oPr, "getSnapshot");
function sPr() {
  return !0;
}
i(sPr, "getServerSnapshot");
function cPr() {
  return CTe(aPr, oPr, sPr);
}
i(cPr, "useIsHydrating");
var lPr = sZn.createContext(void 0);
lPr.displayName = "CSPContext";
var sEi = {
  disableStyleElements: !1
};
function mVt() {
  return sZn.useContext(lPr) ?? sEi;
}
i(mVt, "useCSPContext");
function uPr(r) {
  const {
      script: e
    } = r,
    {
      nonce: a
    } = mVt();
  return cPr() ? rgi("script", {
    nonce: a,
    dangerouslySetInnerHTML: {
      __html: e
    },
    suppressHydrationWarning: !0
  }) : null;
}
i(uPr, "PrehydrationScript"), Gi(), Gp();
function dPr(r, e) {
  const a = (e ?? nd(r).getComputedStyle(r)).transform;
  let s = 0,
    l = 0,
    u = 1;
  if (a && a !== "none") {
    const p = a.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (p) {
      const m = p[1].split(", ").map(parseFloat);
      m.length === 6 ? (s = m[4], l = m[5], u = Math.sqrt(m[0] * m[0] + m[1] * m[1])) : m.length === 16 && (s = m[12], l = m[13], u = m[0]);
    }
  }
  return {
    x: s,
    y: l,
    scale: u
  };
}
i(dPr, "getElementTransform");