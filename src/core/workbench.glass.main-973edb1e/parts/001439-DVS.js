function DVS(t) {
  const e = MVS(53),
    {
      slots: n,
      hostRef: i,
      opensMenuUp: r,
      trayController: s,
      sessions: o
    } = t,
    a = n.anchorRef ?? i,
    l = r ? "above" : "below";
  let c;
  e[0] !== n.surfaceStyle || e[1] !== a || e[2] !== l ? (c = {
    hostRef: a,
    placement: l,
    surfaceStyle: n.surfaceStyle
  }, e[0] = n.surfaceStyle, e[1] = a, e[2] = l, e[3] = c) : c = e[3];
  const u = c,
    d = jo(n),
    h = jo(o),
    p = jo(s);
  let f;
  e[4] !== h || e[5] !== p ? (f = G => D6p(G, G === "plus" ? void 0 : h.current[G], `${h.current.slash.listboxId}-plus`, p.current, h.current), e[4] = h, e[5] = p, e[6] = f) : f = e[6];
  const g = f;
  let _;
  e[7] !== g || e[8] !== h || e[9] !== d || e[10] !== p ? (_ = G => ({
    isEnabled: () => d.current[G] !== void 0,
    onStart: (Y, Q) => {
      const X = h.current[G];
      X.setQuery(Y), X.setPosition(Q), X.setSelectedIndexFromKeyboard(0), p.current.open(G), d.current[G]?.onSessionChange?.({
        query: Y,
        anchorPosition: Q,
        queryChanged: !0
      });
    },
    onUpdate: (Y, Q, X) => {
      const ee = h.current[G];
      ee.setQuery(Y), ee.setPosition(Q), X && ee.setSelectedIndexFromKeyboard(0), p.current.open(G), d.current[G]?.onSessionChange?.({
        query: Y,
        anchorPosition: Q,
        queryChanged: X
      });
    },
    onExit: () => {
      p.current.close(G), h.current[G].reset(), d.current[G]?.onSessionChange?.(null);
    },
    onKeyDown: Y => {
      const Q = d.current[G];
      return Q?.onKeyDown === void 0 ? !1 : Q.onKeyDown(Y, g(G));
    }
  }), e[7] = g, e[8] = h, e[9] = d, e[10] = p, e[11] = _) : _ = e[11];
  const b = _;
  let y, S, k;
  e[12] !== b ? (y = b("slash"), S = b("hash"), k = b("mention"), e[12] = b, e[13] = y, e[14] = S, e[15] = k) : (y = e[13], S = e[14], k = e[15]);
  let w;
  e[16] !== d || e[17] !== p ? (w = () => {
    const G = d.current;
    return G.plus?.isOpen === !0 ? !0 : H6a.some(Y => G[Y]?.isOpen === !0 && p.current.isOpen(Y));
  }, e[16] = d, e[17] = p, e[18] = w) : w = e[18];
  let T;
  e[19] !== y || e[20] !== S || e[21] !== k || e[22] !== w ? (T = {
    slash: y,
    hash: S,
    mention: k,
    isTrayInteractionActive: w
  }, e[19] = y, e[20] = S, e[21] = k, e[22] = w, e[23] = T) : T = e[23];
  const I = T;
  let A;
  e[24] !== n || e[25] !== s ? (A = H6a.find(G => n[G]?.isOpen === !0 && s.isOpen(G)), e[24] = n, e[25] = s, e[26] = A) : A = e[26];
  const P = A,
    M = n.plus?.isOpen === !0,
    N = P !== void 0 || M;
  let O;
  e: {
    if (P === void 0) {
      let Q;
      e[27] === Symbol.for("react.memo_cache_sentinel") ? (Q = {
        expanded: !1
      }, e[27] = Q) : Q = e[27], O = Q;
      break e;
    }
    const G = n[P]?.editorA11y;
    if (typeof G == "function") {
      let Q;
      e[28] !== P || e[29] !== G || e[30] !== o ? (Q = G(M6p(P, o[P])), e[28] = P, e[29] = G, e[30] = o, e[31] = Q) : Q = e[31], O = Q;
      break e;
    }
    let Y;
    e[32] !== G ? (Y = G ?? {
      expanded: !1
    }, e[32] = G, e[33] = Y) : Y = e[33], O = Y;
  }
  const U = O;
  let j;
  e[34] !== u || e[35] !== o || e[36] !== n || e[37] !== s ? (j = G => {
    const Y = G === "plus" ? n.plus : n[G];
    if (Y === void 0) return null;
    const Q = D6p(G, G === "plus" ? void 0 : o[G], `${o.slash.listboxId}-plus`, s, o);
    return Y.renderTray({
      anchor: u,
      ...Q
    });
  }, e[34] = u, e[35] = o, e[36] = n, e[37] = s, e[38] = j) : j = e[38];
  const $ = j;
  let H;
  e[39] !== P || e[40] !== $ ? (H = P !== void 0 ? $(P) : null, e[39] = P, e[40] = $, e[41] = H) : H = e[41];
  let W;
  e[42] !== M || e[43] !== $ ? (W = M ? $("plus") : null, e[42] = M, e[43] = $, e[44] = W) : W = e[44];
  let z;
  e[45] !== H || e[46] !== W ? (z = RVS(PVS, {
    children: [H, W]
  }), e[45] = H, e[46] = W, e[47] = z) : z = e[47];
  let K;
  return e[48] !== N || e[49] !== U || e[50] !== I || e[51] !== z ? (K = {
    anyTrayOpen: N,
    editorComboboxA11y: U,
    editorWiring: I,
    trays: z
  }, e[48] = N, e[49] = U, e[50] = I, e[51] = z, e[52] = K) : K = e[52], K;
}
function M6p(t, e) {
  return {
    kind: t,
    query: e.query,
    anchorPosition: e.position,
    selectedIndex: e.selectedIndex,
    isKeyboardNav: e.isKeyboardNav,
    listboxId: e.listboxId
  };
}
function D6p(t, e, n, i, r) {
  return {
    session: t === "plus" || e === void 0 ? {
      kind: t,
      query: "",
      anchorPosition: null,
      selectedIndex: null,
      isKeyboardNav: !1,
      listboxId: n
    } : M6p(t, e),
    onSelectedIndexChange: (o, a) => {
      if (t === "plus") return;
      const l = r[t];
      a === "keyboard" ? l.setSelectedIndexFromKeyboard(o) : l.setSelectedIndexFromPointer(o);
    },
    onDismiss: () => {
      t !== "plus" && (i.close(t), r[t].reset());
    }
  };
}
var H6a,
  NVS = L({
    "use-prompt-input-suggestion-slots.js"() {
      "use strict";

      E(), Goe(), H6a = ["slash", "mention", "hash"];
    }
  });
import { c as LVS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as OVS, useRef as FVS } from "./react-runtime/react/esm-index-production.js";
function N6p(t) {
  return t === "mention" || t === "hash" ? {
    activeKind: t,
    slashSession: null
  } : {
    activeKind: t,
    slashSession: {
      startedAtMs: Date.now()
    }
  };
}
function L6p(t, e) {
  return t.activeKind === e.activeKind ? t : t.slashSession === null || e.slashSession === null ? e : {
    ...e,
    slashSession: t.slashSession
  };
}
function BVS(t) {
  const e = LVS(19);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const {
      onDeactivate: i
    } = n,
    [r, s] = OVS(j1i),
    o = FVS(j1i),
    a = jo(i);
  let l;
  e[2] !== a ? (l = S => {
    const k = o.current;
    k !== S && (k.activeKind !== null && k.activeKind !== S.activeKind && a.current?.(k.activeKind), o.current = S, s(S));
  }, e[2] = a, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== c ? (u = S => {
    const k = o.current;
    k.activeKind !== S && c(L6p(k, N6p(S)));
  }, e[4] = c, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] !== c ? (h = S => {
    o.current.activeKind === S && c(j1i);
  }, e[6] = c, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== c ? (f = S => {
    c(o.current.activeKind === S ? j1i : L6p(o.current, N6p(S)));
  }, e[8] = c, e[9] = f) : f = e[9];
  const g = f;
  let _;
  e[10] !== r.activeKind ? (_ = S => r.activeKind === S, e[10] = r.activeKind, e[11] = _) : _ = e[11];
  const b = _;
  let y;
  return e[12] !== p || e[13] !== b || e[14] !== d || e[15] !== r.activeKind || e[16] !== r.slashSession || e[17] !== g ? (y = {
    activeKind: r.activeKind,
    slashSession: r.slashSession,
    open: d,
    close: p,
    toggle: g,
    isOpen: b
  }, e[12] = p, e[13] = b, e[14] = d, e[15] = r.activeKind, e[16] = r.slashSession, e[17] = g, e[18] = y) : y = e[18], y;
}
var j1i,
  UVS = L({
    "use-prompt-input-tray-controller.js"() {
      "use strict";

      E(), Goe(), j1i = {
        activeKind: null,
        slashSession: null
      };
    }
  });
function O6p(t) {
  return t.length > 0 ? {
    type: "paragraph",
    content: [...t]
  } : {
    type: "paragraph"
  };
}
function jVS(t) {
  const [e = "", ...n] = t.text.split(/\r\n|\r|\n/),
    i = [];
  for (const r of t.mentions) i.push({
    type: Kne,
    attrs: w3p(r)
  }, {
    type: "text",
    text: " "
  });
  return e.length > 0 && i.push({
    type: "text",
    text: e
  }), {
    type: "doc",
    content: [O6p(i), ...n.map(r => O6p(r.length > 0 ? [{
      type: "text",
      text: r
    }] : []))]
  };
}
var $VS = L({
  "seedPromptInputContent.js"() {
    "use strict";

    E(), Dst();
  }
});
import { jsx as $1i, jsxs as Pzr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as HVS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Nwt, useRef as gGt, useEffect as WVS, useImperativeHandle as GVS, forwardRef as qVS } from "./react-runtime/react/esm-index-production.js";
import { createPortal as zVS } from "./react-runtime/react-dom/esm-index-production.js";
function VVS({
  variant: t,
  presentation: e,
  isDynamicIslandActive: n,
  isDynamicIslandExpanded: i,
  isDynamicIslandLabelVisibleAtRest: r,
  isDynamicIslandTransitionSuppressed: s
}) {
  const o = t === "dynamic-island";
  return [Lwt.base, o && Lwt.dynamicIsland, o && r && !n && Lwt.dynamicIslandLabelVisible, o && n && Lwt.dynamicIslandActive, o && n && i && Lwt.dynamicIslandExpandedActive, o && n && s && Lwt.dynamicIslandTransitionSuppressed, e === "embedded" && Lwt.embedded];
}
function KVS({
  containerChrome: t,
  focusTreatment: e,
  variant: n,
  presentation: i,
  isCompactExpanded: r,
  isDragging: s,
  isDynamicIslandActive: o,
  isDynamicIslandCollapsing: a,
  isDynamicIslandExpanded: l,
  isDynamicIslandLabelVisibleAtRest: c,
  isDynamicIslandTransitioning: u,
  isDynamicIslandTransitionSuppressed: d
}) {
  const h = n !== "expanded",
    p = n === "dynamic-island",
    f = p && !o;
  return [iG.base, h && iG.compact, h && r && iG.compactExpanded, p && iG.dynamicIsland, f && iG.dynamicIslandInactive, f && !c && iG.dynamicIslandInactiveRest, f && c && iG.dynamicIslandInactiveLabelVisible, p && o && iG.dynamicIslandActive, p && o && !l && iG.dynamicIslandActiveCollapsed, p && o && l && iG.dynamicIslandActiveExpanded, p && d && iG.dynamicIslandTransitionSuppressed, p && u && iG.dynamicIslandTransitioning, f && l && iG.dynamicIslandExpandedInactive, p && a && iG.dynamicIslandCollapsing, s && iG.dragging, (t === "transparent" || i === "embedded") && iG.transparentChrome, t === "default" && i !== "embedded" && e === "highlight" && iG.focusHighlight, p && iG.dynamicIslandReducedMotion, i === "embedded" && iG.embedded];
}
function YVS({
  isActive: t,
  isVisible: e,
  hasKeybinding: n,
  width: i
}) {
  return [vGt.root, e ? vGt.alwaysVisible : vGt.hoverReveal, t && vGt.active, n && vGt.hasKeybinding, i === "full" && vGt.fullWidth];
}
function W6a(t) {
  return t.types.includes("Files") ? !0 : Q3.getInstance().getValidatedData([nG, Cwe]) !== null;
}
function XVS(t, e) {
  const n = HVS(252);
  let i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y;
  n[0] !== t ? ({
    variant: M,
    presentation: j,
    containerChrome: $,
    containerBorderTone: H,
    focusTreatment: W,
    stylexStyles: A,
    dynamicIslandKeybindingLabel: a,
    dynamicIslandLabel: l,
    dynamicIslandLabelVisibility: z,
    dynamicIslandLabelWidth: K,
    dynamicIslandKeepActive: G,
    dynamicIslandContentActivation: o,
    dynamicIslandDeactivateOnSubmit: Y,
    onDynamicIslandActiveChange: _,
    footerContent: c,
    onSubmit: k,
    submitOnCmdEnter: N,
    isRunning: O,
    onStop: S,
    onEscape: b,
    isDragging: u,
    onDragOver: f,
    onDragEnter: h,
    onDragLeave: p,
    onDrop: g,
    onImageDrop: y,
    hasAttachmentMedia: U,
    compactOverride: s,
    slashMenuPlacement: T,
    suggestionSlots: P,
    mentionChipResolve: d,
    className: r,
    style: I,
    children: i,
    ...w
  } = t, n[0] = t, n[1] = i, n[2] = r, n[3] = s, n[4] = o, n[5] = a, n[6] = l, n[7] = c, n[8] = u, n[9] = d, n[10] = h, n[11] = p, n[12] = f, n[13] = g, n[14] = _, n[15] = b, n[16] = y, n[17] = S, n[18] = k, n[19] = w, n[20] = T, n[21] = I, n[22] = A, n[23] = P, n[24] = M, n[25] = N, n[26] = O, n[27] = U, n[28] = j, n[29] = $, n[30] = H, n[31] = W, n[32] = z, n[33] = K, n[34] = G, n[35] = Y) : (i = n[1], r = n[2], s = n[3], o = n[4], a = n[5], l = n[6], c = n[7], u = n[8], d = n[9], h = n[10], p = n[11], f = n[12], g = n[13], _ = n[14], b = n[15], y = n[16], S = n[17], k = n[18], w = n[19], T = n[20], I = n[21], A = n[22], P = n[23], M = n[24], N = n[25], O = n[26], U = n[27], j = n[28], $ = n[29], H = n[30], W = n[31], z = n[32], K = n[33], G = n[34], Y = n[35]);
  const Q = M === void 0 ? "expanded" : M,
    X = j === void 0 ? "default" : j,
    ee = $ === void 0 ? "default" : $,
    te = H === void 0 ? "default" : H,
    ie = W === void 0 ? "none" : W,
    re = z === void 0 ? "on-hover" : z,
    se = K === void 0 ? "content" : K,
    oe = G === void 0 ? !1 : G,
    le = Y === void 0 ? !1 : Y,
    ce = N === void 0 ? !1 : N,
    ae = O === void 0 ? !1 : O,
    de = U === void 0 ? !1 : U,
    [ue, pe] = Nwt(null),
    me = gGt(null),
    [fe, be] = Nwt(!1),
    [ge, _e] = Nwt(!1),
    [Ee, ye] = Nwt(!1),
    [Te, Ce] = Nwt(s);
  s !== Te && (Ce(s), Te === "toolbar" && ye(!1));
  let De;
  n[36] === Symbol.for("react.memo_cache_sentinel") ? (De = (bo, cp) => {
    bo === null && cp !== void 0 && me.current !== cp || (me.current = bo, pe(bo), bo === null && (be(!1), _e(!1), ye(!1)));
  }, n[36] = De) : De = n[36];
  const Re = De,
    [Me, Fe] = Nwt(!1),
    we = gGt(!1);
  let $e;
  n[37] === Symbol.for("react.memo_cache_sentinel") ? ($e = bo => {
    we.current = bo, Fe(bo);
  }, n[37] = $e) : $e = n[37];
  const Le = $e,
    qe = gGt(!1),
    [Ue, Pe] = Nwt(!1),
    [Oe, Je] = Nwt(!1),
    it = gGt(0),
    rt = !!u || Oe,
    Ke = Q !== "expanded",
    nt = Q === "dynamic-island" && re === "always";
  let ze;
  n[38] !== a || n[39] !== l ? (ze = l === void 0 && a !== void 0 ? $1i(yWe, {
    shortcut: a,
    size: "lg",
    variant: "quaternary"
  }) : void 0, n[38] = a, n[39] = l, n[40] = ze) : ze = n[40];
  const ct = ze,
    ht = Q === "expanded" ? !0 : s !== void 0 ? s === "toolbar" : Ee || de,
    xe = gGt(null),
    lt = gGt(null),
    He = gGt(null),
    Ne = P !== void 0,
    tt = fGt(),
    ot = fGt(),
    {
      expandedSections: gt,
      position: pt,
      query: mt,
      selectedIndex: bt,
      setExpandedSections: It,
      setPosition: Et,
      setQuery: Tt,
      setSelectedIndexFromKeyboard: Gt
    } = tt,
    jt = fGt(),
    {
      position: Ft,
      query: Wt,
      reset: nn,
      selectedIndex: tn,
      setPosition: gn,
      setQuery: Tn,
      setSelectedIndexFromKeyboard: In
    } = jt;
  let en;
  n[41] !== nn ? (en = bo => {
    bo === "hash" && nn();
  }, n[41] = nn, n[42] = en) : en = n[42];
  const wn = en;
  let fn;
  n[43] !== wn ? (fn = {
    onDeactivate: wn
  }, n[43] = wn, n[44] = fn) : fn = n[44];
  const xn = BVS(fn),
    {
      activeKind: di,
      close: Vn,
      isOpen: Ti,
      open: hi
    } = xn;
  let Ai;
  n[45] !== Ti ? (Ai = Ti("slash"), n[45] = Ti, n[46] = Ai) : Ai = n[46];
  const Ci = Ai;
  let un;
  n[47] !== Vn || n[48] !== hi ? (un = bo => {
    bo ? hi("slash") : Vn("slash");
  }, n[47] = Vn, n[48] = hi, n[49] = un) : un = n[49];
  const Ln = un;
  let Jn;
  n[50] !== Ti ? (Jn = Ti("hash"), n[50] = Ti, n[51] = Jn) : Jn = n[51];
  const Pi = Jn;
  let Mi;
  n[52] !== Vn || n[53] !== hi ? (Mi = bo => {
    bo ? hi("hash") : Vn("hash");
  }, n[52] = Vn, n[53] = hi, n[54] = Mi) : Mi = n[54];
  const $n = Mi,
    Nn = T ?? "top-start";
  let Gn;
  n[55] === Symbol.for("react.memo_cache_sentinel") ? (Gn = () => {
    const bo = me.current;
    return !bo || bo.isDestroyed ? uWS() : W3p(bo.state.doc);
  }, n[55] = Gn) : Gn = n[55];
  const Ei = Gn;
  let Pn;
  n[56] === Symbol.for("react.memo_cache_sentinel") ? (Pn = () => {
    const bo = me.current;
    return !bo || bo.isDestroyed ? dWS() : H3p(bo.state.doc);
  }, n[56] = Pn) : Pn = n[56];
  const An = Pn;
  let zn;
  n[57] !== de || n[58] !== fe ? (zn = () => {
    if (fe || de) return !0;
    const bo = An();
    return bo.hasContentBesidesListScaffolding || bo.hasCommands || bo.hasMentions;
  }, n[57] = de, n[58] = fe, n[59] = zn) : zn = n[59];
  const kn = zn;
  let Di;
  n[60] !== Ti || n[61] !== Ne || n[62] !== P?.hash?.isOpen || n[63] !== P?.mention?.isOpen || n[64] !== P?.plus?.isOpen || n[65] !== P?.slash?.isOpen ? (Di = Ne && (P?.plus?.isOpen === !0 || P?.slash?.isOpen === !0 && Ti("slash") || P?.mention?.isOpen === !0 && Ti("mention") || P?.hash?.isOpen === !0 && Ti("hash")), n[60] = Ti, n[61] = Ne, n[62] = P?.hash?.isOpen, n[63] = P?.mention?.isOpen, n[64] = P?.plus?.isOpen, n[65] = P?.slash?.isOpen, n[66] = Di) : Di = n[66];
  const Xt = Ne ? Di : di !== null;
  let vn;
  n[67] !== Ue || n[68] !== oe || n[69] !== ge || n[70] !== Me || n[71] !== Xt ? (vn = {
    childMenuOpen: Ue,
    forceInactive: Me,
    focused: ge,
    hostKeepActive: oe,
    trayOpen: Xt
  }, n[67] = Ue, n[68] = oe, n[69] = ge, n[70] = Me, n[71] = Xt, n[72] = vn) : vn = n[72];
  const Hn = vn;
  let Rn;
  n[73] !== Hn || n[74] !== ue || n[75] !== ht || n[76] !== Q ? (Rn = {
    activity: Hn,
    containerRef: He,
    editor: ue,
    isExpanded: ht,
    setIsFocused: _e,
    variant: Q
  }, n[73] = Hn, n[74] = ue, n[75] = ht, n[76] = Q, n[77] = Rn) : Rn = n[77];
  const Bn = TVS(Rn);
  let Hi, vi;
  n[78] !== Bn.isActive || n[79] !== _ || n[80] !== Q ? (Hi = () => {
    _?.(Q === "dynamic-island" && Bn.isActive);
  }, vi = [Bn.isActive, _, Q], n[78] = Bn.isActive, n[79] = _, n[80] = Q, n[81] = Hi, n[82] = vi) : (Hi = n[81], vi = n[82]), WVS(Hi, vi);
  let nr;
  n[83] !== It || n[84] !== Ln || n[85] !== Et || n[86] !== Tt || n[87] !== Gt || n[88] !== gt || n[89] !== Ci || n[90] !== pt || n[91] !== mt || n[92] !== bt ? (nr = {
    isOpen: Ci,
    setIsOpen: Ln,
    query: mt,
    setQuery: Tt,
    position: pt,
    setPosition: Et,
    selectedIndex: bt,
    setSelectedIndex: Gt,
    expandedSections: gt,
    setExpandedSections: It
  }, n[83] = It, n[84] = Ln, n[85] = Et, n[86] = Tt, n[87] = Gt, n[88] = gt, n[89] = Ci, n[90] = pt, n[91] = mt, n[92] = bt, n[93] = nr) : nr = n[93];
  const $i = nr;
  let mi;
  n[94] !== Pi || n[95] !== Ft || n[96] !== Wt || n[97] !== tn || n[98] !== $n || n[99] !== gn || n[100] !== Tn || n[101] !== In ? (mi = {
    isOpen: Pi,
    setIsOpen: $n,
    query: Wt,
    setQuery: Tn,
    position: Ft,
    setPosition: gn,
    selectedIndex: tn,
    setSelectedIndex: In
  }, n[94] = Pi, n[95] = Ft, n[96] = Wt, n[97] = tn, n[98] = $n, n[99] = gn, n[100] = Tn, n[101] = In, n[102] = mi) : mi = n[102];
  const _r = mi;
  let rs;
  n[103] === Symbol.for("react.memo_cache_sentinel") ? (rs = bo => {
    qe.current = bo, Pe(bo);
  }, n[103] = rs) : rs = n[103];
  const As = rs;
  let Wr;
  n[104] === Symbol.for("react.memo_cache_sentinel") ? (Wr = () => qe.current, n[104] = Wr) : Wr = n[104];
  const Ji = Wr,
    gs = Nn.startsWith("top"),
    zs = Ke && !ht ? "bottom-end" : "bottom-start",
    Jr = DVS({
      slots: P ?? F6p,
      hostRef: xe,
      opensMenuUp: gs,
      trayController: xn,
      sessions: {
        slash: tt,
        mention: ot,
        hash: jt
      }
    }),
    mo = Ne ? Jr.editorComboboxA11y : null;
  P?.mention;
  const ml = P?.mention !== void 0;
  let Pa;
  n[105] !== Jr.editorWiring.mention ? (Pa = bo => Jr.editorWiring.mention.onKeyDown(bo), n[105] = Jr.editorWiring.mention, n[106] = Pa) : Pa = n[106];
  let Or;
  n[107] !== Jr.editorWiring.mention.onExit || n[108] !== Jr.editorWiring.mention.onStart || n[109] !== Jr.editorWiring.mention.onUpdate || n[110] !== Pa ? (Or = {
    onSuggestionStart: Jr.editorWiring.mention.onStart,
    onSuggestionUpdate: Jr.editorWiring.mention.onUpdate,
    onSuggestionExit: Jr.editorWiring.mention.onExit,
    handleSuggestionKeyDown: Pa,
    returnToRoot: ZVS
  }, n[107] = Jr.editorWiring.mention.onExit, n[108] = Jr.editorWiring.mention.onStart, n[109] = Jr.editorWiring.mention.onUpdate, n[110] = Pa, n[111] = Or) : Or = n[111];
  let go;
  n[112] !== d || n[113] !== ml || n[114] !== Or ? (go = {
    enabled: ml,
    mentionChipResolve: d,
    pluginBindings: Or
  }, n[112] = d, n[113] = ml, n[114] = Or, n[115] = go) : go = n[115];
  const $s = go,
    ha = Q !== "dynamic-island" || Bn.isActive;
  let Jo;
  n[116] !== Bn || n[117] !== o || n[118] !== Me || n[119] !== Q ? (Jo = bo => {
    be(bo), bo && Q === "dynamic-island" && !Me && !Bn.isActive && (Le(!1), Bn.startActivation({
      activation: o
    }));
  }, n[116] = Bn, n[117] = o, n[118] = Me, n[119] = Q, n[120] = Jo) : Jo = n[120];
  const Ol = Jo;
  let Zs;
  n[121] !== Bn || n[122] !== le || n[123] !== oe || n[124] !== k || n[125] !== Q ? (Zs = bo => {
    Q === "dynamic-island" && (!oe || le) && (le && Le(!0), Bn.deactivate({
      force: le
    })), k?.(bo);
  }, n[121] = Bn, n[122] = le, n[123] = oe, n[124] = k, n[125] = Q, n[126] = Zs) : Zs = n[126];
  const io = Zs;
  let Yo;
  n[127] !== Bn || n[128] !== kn || n[129] !== b || n[130] !== Q ? (Yo = () => (b?.(), Q !== "dynamic-island" || kn() ? b !== void 0 : (Le(!0), Bn.deactivate({
    force: !0
  }), !0)), n[127] = Bn, n[128] = kn, n[129] = b, n[130] = Q, n[131] = Yo) : Yo = n[131];
  const nc = Yo,
    wo = k ? io : void 0,
    bl = Ne ? Jr.editorWiring : void 0;
  let hl;
  n[132] !== Bn.isActive || n[133] !== Bn.setFocused || n[134] !== ue || n[135] !== mo || n[136] !== nc || n[137] !== Ol || n[138] !== fe || n[139] !== _r || n[140] !== ht || n[141] !== ge || n[142] !== ae || n[143] !== $s || n[144] !== y || n[145] !== S || n[146] !== X || n[147] !== zs || n[148] !== Nn || n[149] !== $i || n[150] !== A || n[151] !== ce || n[152] !== wo || n[153] !== bl || n[154] !== xn || n[155] !== Q ? (hl = {
    variant: Q,
    presentation: X,
    stylexStyles: A,
    isDynamicIslandActive: Bn.isActive,
    editor: ue,
    setEditor: Re,
    hasContent: fe,
    setHasContent: Ol,
    isRunning: ae,
    onSubmit: wo,
    submitOnCmdEnter: ce,
    onStop: S,
    onEscape: nc,
    getSubmitData: Ei,
    isFocused: ge,
    setIsFocused: Bn.setFocused,
    setNeedsExpansion: ye,
    isExpanded: ht,
    slashMenu: $i,
    containerRef: He,
    setMenuOpen: As,
    isMenuOpen: Ji,
    onImageDrop: y,
    menuPlacement: Nn,
    defaultModelPickerPlacement: zs,
    trayController: xn,
    mentionEditorIntegration: $s,
    hashMenu: _r,
    editorComboboxA11y: mo,
    suggestionSlotEditorWiring: bl
  }, n[132] = Bn.isActive, n[133] = Bn.setFocused, n[134] = ue, n[135] = mo, n[136] = nc, n[137] = Ol, n[138] = fe, n[139] = _r, n[140] = ht, n[141] = ge, n[142] = ae, n[143] = $s, n[144] = y, n[145] = S, n[146] = X, n[147] = zs, n[148] = Nn, n[149] = $i, n[150] = A, n[151] = ce, n[152] = wo, n[153] = bl, n[154] = xn, n[155] = Q, n[156] = hl) : hl = n[156];
  const Fi = hl;
  let Kn, dr;
  n[157] !== Bn || n[158] !== oe || n[159] !== ue || n[160] !== kn || n[161] !== Q ? (Kn = () => ({
    focus: bo => {
      if (!(Q === "dynamic-island" && we.current && bo?.dynamicIslandActivation === void 0)) {
        if (Q === "dynamic-island" && Le(!1), Q === "dynamic-island" && !Bn.isActive) {
          Bn.startActivation({
            activation: bo?.dynamicIslandActivation
          });
          return;
        }
        me.current?.commands.focus();
      }
    },
    blur: () => me.current?.commands.blur(),
    deactivateDynamicIsland: () => {
      oe || kn() || Bn.deactivate();
    },
    clear: () => {
      const bo = me.current;
      bo && Yhe(bo, Kyi), be(!1), ye(!1);
    },
    getText: () => An().text,
    getCommands: () => x3p(me.current),
    getMentions: () => k3p(me.current),
    getTextWithoutMentions: () => {
      const bo = me.current;
      return bo ? $Ge(bo) : "";
    },
    insertText: (bo, cp) => {
      const Ag = me.current;
      if (!cp?.asWord) {
        bo.length > 0 && Ag?.commands.insertContent({
          type: "text",
          text: bo
        });
        return;
      }
      if (!Ag || bo.trim() === "") return;
      const {
          $from: jv
        } = Ag.state.selection,
        _g = /\S$/u.test(jv.parent.textBetween(0, jv.parentOffset));
      Ag.chain().focus().insertContent({
        type: "text",
        text: `${_g ? " " : ""}${bo} `
      }).run();
    },
    reconcileMentions: (bo, cp) => {
      const Ag = me.current;
      Ag && OHS(Ag, bo, cp);
    },
    seedContent: bo => {
      const cp = me.current;
      cp && Yhe(cp, jVS(bo));
    },
    getSubmitData: () => Ei(),
    editor: ue,
    getDropTargetElement: () => He.current,
    getHeaderElement: () => lt.current
  }), dr = [Bn, oe, ue, An, Ei, kn, Le, Q], n[157] = Bn, n[158] = oe, n[159] = ue, n[160] = kn, n[161] = Q, n[162] = Kn, n[163] = dr) : (Kn = n[162], dr = n[163]), GVS(e, Kn, dr);
  let Gr;
  n[164] !== Bn || n[165] !== Q ? (Gr = () => Q === "dynamic-island" && !Bn.isActive ? (Le(!1), Bn.startActivation(), !0) : !1, n[164] = Bn, n[165] = Q, n[166] = Gr) : Gr = n[166];
  const es = Gr;
  let Si;
  n[167] !== es ? (Si = bo => {
    const cp = bo.target;
    cp.closest(".ProseMirror") || Z3S(bo) || cp.closest(B6p) || es() || me.current?.commands.focus();
  }, n[167] = es, n[168] = Si) : Si = n[168];
  const Bs = Si;
  let Cr;
  n[169] !== f ? (Cr = bo => {
    const cp = Q3.getInstance().getValidatedData([nG]);
    W6a(bo.dataTransfer) && (bo.preventDefault(), bo.stopPropagation(), bo.dataTransfer.dropEffect = cp !== null ? "move" : "copy", f?.(bo));
  }, n[169] = f, n[170] = Cr) : Cr = n[170];
  const Hr = Cr;
  let Us;
  n[171] !== h ? (Us = bo => {
    W6a(bo.dataTransfer) && (bo.preventDefault(), bo.stopPropagation(), it.current = it.current + 1, it.current === 1 && Je(!0), h?.(bo));
  }, n[171] = h, n[172] = Us) : Us = n[172];
  const _o = Us;
  let Li;
  n[173] !== p ? (Li = bo => {
    it.current > 0 && (bo.preventDefault(), bo.stopPropagation(), it.current = Math.max(0, it.current - 1), it.current === 0 && Je(!1), p?.(bo));
  }, n[173] = p, n[174] = Li) : Li = n[174];
  const cr = Li;
  let ar;
  n[175] !== g || n[176] !== y ? (ar = bo => {
    const cp = W6a(bo.dataTransfer);
    if (it.current = 0, Je(!1), !cp) return;
    bo.preventDefault(), bo.stopPropagation();
    const Ag = Array.from(bo.dataTransfer.files).filter(QVS);
    Ag.length > 0 && y && (y(Ag), me.current?.commands.focus("end")), g?.(bo);
  }, n[175] = g, n[176] = y, n[177] = ar) : ar = n[177];
  const Ki = ar;
  let _s;
  n[178] !== r || n[179] !== Bn.isActive || n[180] !== Bn.isTransitionSuppressed || n[181] !== nt || n[182] !== ht || n[183] !== X || n[184] !== I || n[185] !== A?.root || n[186] !== Q ? (_s = yr({
    rootClass: "ui-prompt-input",
    stylexStyles: [VVS({
      variant: Q,
      presentation: X,
      isDynamicIslandActive: Bn.isActive,
      isDynamicIslandExpanded: ht,
      isDynamicIslandLabelVisibleAtRest: nt,
      isDynamicIslandTransitionSuppressed: Bn.isTransitionSuppressed
    }), Q === "dynamic-island" && {
      "ui--default-marker": "ui--default-marker",
      $$css: !0
    }, A?.root],
    className: r,
    style: I
  }), n[178] = r, n[179] = Bn.isActive, n[180] = Bn.isTransitionSuppressed, n[181] = nt, n[182] = ht, n[183] = X, n[184] = I, n[185] = A?.root, n[186] = Q, n[187] = _s) : _s = n[187];
  const Hs = _s,
    Is = Jr.anyTrayOpen && gs;
  let Ls;
  n[188] !== te || n[189] !== ee || n[190] !== Bn.isActive || n[191] !== Bn.isCollapsing || n[192] !== Bn.isTransitionSuppressed || n[193] !== Bn.isTransitioning || n[194] !== ie || n[195] !== rt || n[196] !== nt || n[197] !== ht || n[198] !== X || n[199] !== A?.container || n[200] !== Q ? (Ls = yr({
    rootClass: "ui-prompt-input__container",
    stylexStyles: [KVS({
      containerChrome: ee,
      focusTreatment: ie,
      variant: Q,
      presentation: X,
      isCompactExpanded: ht,
      isDragging: rt,
      isDynamicIslandActive: Bn.isActive,
      isDynamicIslandCollapsing: Bn.isCollapsing,
      isDynamicIslandExpanded: ht,
      isDynamicIslandLabelVisibleAtRest: nt,
      isDynamicIslandTransitioning: Bn.isTransitioning,
      isDynamicIslandTransitionSuppressed: Bn.isTransitionSuppressed
    }), A?.container, te === "orange" && iG.orangeBorder]
  }), n[188] = te, n[189] = ee, n[190] = Bn.isActive, n[191] = Bn.isCollapsing, n[192] = Bn.isTransitionSuppressed, n[193] = Bn.isTransitioning, n[194] = ie, n[195] = rt, n[196] = nt, n[197] = ht, n[198] = X, n[199] = A?.container, n[200] = Q, n[201] = Ls) : Ls = n[201];
  const xa = Ls;
  let pa;
  n[202] !== Bn.isActive || n[203] !== se || n[204] !== nt || n[205] !== ct ? (pa = yn(YVS({
    isActive: Bn.isActive,
    isVisible: nt,
    hasKeybinding: !!ct,
    width: se
  })), n[202] = Bn.isActive, n[203] = se, n[204] = nt, n[205] = ct, n[206] = pa) : pa = n[206];
  const yl = pa;
  let fr;
  n[207] === Symbol.for("react.memo_cache_sentinel") ? (fr = {
    className: "ui-78zum5 ui-6s0dn4 ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli ui-6ikm8r ui-10wlt62 ui-brixnn"
  }, n[207] = fr) : fr = n[207];
  const Qa = fr;
  let mc;
  n[208] === Symbol.for("react.memo_cache_sentinel") ? (mc = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-1c4vz4f ui-2lah0s ui-dl72j9"
  }, n[208] = mc) : mc = n[208];
  const Fc = mc,
    {
      header: ac,
      rest: Bu
    } = AzS(i),
    Qd = ac?.props.children,
    dd = ac?.props.container,
    wd = yr({
      rootClass: "ui-prompt-input__header",
      stylexStyles: [Is && U6p.obscuredHeader, A?.header]
    }),
    Zd = Qd && (ha || dd !== void 0) ? $1i("div", {
      ref: lt,
      className: wd.className,
      style: wd.style,
      "data-component": "prompt-input-header",
      "aria-hidden": Is || void 0,
      children: Qd
    }) : null,
    $h = Xyi,
    eo = dd ? zVS(Zd, dd) : null,
    Vl = Q === "dynamic-island" && ht ? !0 : void 0,
    Ms = Bn.isActive ? !0 : void 0,
    da = dd === void 0 ? Zd : null,
    fl = ie !== "none" ? ie : void 0,
    ya = ht || void 0,
    yc = rt || void 0,
    jd = Bn.isActive ? !0 : void 0;
  let Tm;
  n[209] !== Fc || n[210] !== l || n[211] !== yl || n[212] !== Qa || n[213] !== Q || n[214] !== ct ? (Tm = Q === "dynamic-island" && Pzr("span", {
    className: yl.className,
    style: yl.style,
    "aria-hidden": !0,
    children: [$1i("span", {
      className: Qa.className,
      style: Qa.style,
      children: l ?? "Message Cursor"
    }), ct ? $1i("span", {
      className: Fc.className,
      style: Fc.style,
      children: ct
    }) : null]
  }), n[209] = Fc, n[210] = l, n[211] = yl, n[212] = Qa, n[213] = Q, n[214] = ct, n[215] = Tm) : Tm = n[215];
  let Jd;
  n[216] !== xa.className || n[217] !== xa.style || n[218] !== ee || n[219] !== Bs || n[220] !== _o || n[221] !== cr || n[222] !== Hr || n[223] !== Ki || n[224] !== Bu || n[225] !== fl || n[226] !== ya || n[227] !== yc || n[228] !== jd || n[229] !== Tm || n[230] !== Q ? (Jd = Pzr("div", {
    ref: He,
    className: xa.className,
    "data-variant": Q,
    "data-container-chrome": ee,
    "data-focus-treatment": fl,
    "data-expanded": ya,
    "data-dragging": yc,
    "data-dynamic-island-active": jd,
    style: xa.style,
    onClick: Bs,
    onDragOverCapture: Hr,
    onDragEnterCapture: _o,
    onDragLeaveCapture: cr,
    onDropCapture: Ki,
    children: [Tm, Bu]
  }), n[216] = xa.className, n[217] = xa.style, n[218] = ee, n[219] = Bs, n[220] = _o, n[221] = cr, n[222] = Hr, n[223] = Ki, n[224] = Bu, n[225] = fl, n[226] = ya, n[227] = yc, n[228] = jd, n[229] = Tm, n[230] = Q, n[231] = Jd) : Jd = n[231];
  const Hd = Ne ? Jr.trays : null;
  let fm;
  n[232] !== c || n[233] !== ha ? (fm = c && ha && $1i("div", {
    className: "ui-prompt-input__footer",
    children: c
  }), n[232] = c, n[233] = ha, n[234] = fm) : fm = n[234];
  let xf;
  n[235] !== w || n[236] !== Hs.className || n[237] !== Hs.style || n[238] !== xe || n[239] !== Vl || n[240] !== Ms || n[241] !== da || n[242] !== Jd || n[243] !== Hd || n[244] !== fm || n[245] !== Q ? (xf = Pzr("div", {
    className: Hs.className,
    "data-variant": Q,
    "data-expanded": Vl,
    "data-dynamic-island-active": Ms,
    ref: xe,
    style: Hs.style,
    ...w,
    children: [da, Jd, Hd, fm]
  }), n[235] = w, n[236] = Hs.className, n[237] = Hs.style, n[238] = xe, n[239] = Vl, n[240] = Ms, n[241] = da, n[242] = Jd, n[243] = Hd, n[244] = fm, n[245] = Q, n[246] = xf) : xf = n[246];
  let C_;
  return n[247] !== Fi || n[248] !== $h.Provider || n[249] !== eo || n[250] !== xf ? (C_ = Pzr($h.Provider, {
    value: Fi,
    children: [eo, xf]
  }), n[247] = Fi, n[248] = $h.Provider, n[249] = eo, n[250] = xf, n[251] = C_) : C_ = n[251], C_;
}
function QVS(t) {
  return t.type.startsWith("image/");
}
function ZVS() {
  return !1;
}