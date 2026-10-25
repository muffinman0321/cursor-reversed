function _Dv(e) {
  const t = vDv(53),
    {
      slots: n,
      hostRef: i,
      opensMenuUp: r,
      trayController: s,
      sessions: o
    } = e,
    a = n.anchorRef ?? i,
    c = r ? "above" : "below";
  let l;
  t[0] !== n.surfaceStyle || t[1] !== a || t[2] !== c ? (l = {
    hostRef: a,
    placement: c,
    surfaceStyle: n.surfaceStyle
  }, t[0] = n.surfaceStyle, t[1] = a, t[2] = c, t[3] = l) : l = t[3];
  const u = l,
    h = pu(n),
    p = pu(o),
    g = pu(s);
  let f;
  t[4] !== p || t[5] !== g ? (f = K => K0u(K, K === "plus" ? void 0 : p.current[K], `${p.current.slash.listboxId}-plus`, g.current, p.current), t[4] = p, t[5] = g, t[6] = f) : f = t[6];
  const v = f;
  let b;
  t[7] !== v || t[8] !== p || t[9] !== h || t[10] !== g ? (b = K => ({
    isEnabled: () => h.current[K] !== void 0,
    onStart: (Q, te) => {
      const ee = p.current[K];
      ee.setQuery(Q), ee.setPosition(te), ee.setSelectedIndexFromKeyboard(0), g.current.open(K), h.current[K]?.onSessionChange?.({
        query: Q,
        anchorPosition: te,
        queryChanged: !0
      });
    },
    onUpdate: (Q, te, ee) => {
      const ne = p.current[K];
      ne.setQuery(Q), ne.setPosition(te), ee && ne.setSelectedIndexFromKeyboard(0), g.current.open(K), h.current[K]?.onSessionChange?.({
        query: Q,
        anchorPosition: te,
        queryChanged: ee
      });
    },
    onExit: () => {
      g.current.close(K), p.current[K].reset(), h.current[K]?.onSessionChange?.(null);
    },
    onKeyDown: Q => {
      const te = h.current[K];
      return te?.onKeyDown === void 0 ? !1 : te.onKeyDown(Q, v(K));
    }
  }), t[7] = v, t[8] = p, t[9] = h, t[10] = g, t[11] = b) : b = t[11];
  const y = b;
  let w, E, x;
  t[12] !== y ? (w = y("slash"), E = y("hash"), x = y("mention"), t[12] = y, t[13] = w, t[14] = E, t[15] = x) : (w = t[13], E = t[14], x = t[15]);
  let A;
  t[16] !== h || t[17] !== g ? (A = () => {
    const K = h.current;
    return K.plus?.isOpen === !0 ? !0 : i8s.some(Q => K[Q]?.isOpen === !0 && g.current.isOpen(Q));
  }, t[16] = h, t[17] = g, t[18] = A) : A = t[18];
  let M;
  t[19] !== w || t[20] !== E || t[21] !== x || t[22] !== A ? (M = {
    slash: w,
    hash: E,
    mention: x,
    isTrayInteractionActive: A
  }, t[19] = w, t[20] = E, t[21] = x, t[22] = A, t[23] = M) : M = t[23];
  const D = M;
  let L;
  t[24] !== n || t[25] !== s ? (L = i8s.find(K => n[K]?.isOpen === !0 && s.isOpen(K)), t[24] = n, t[25] = s, t[26] = L) : L = t[26];
  const O = L,
    F = n.plus?.isOpen === !0,
    H = O !== void 0 || F;
  let B;
  e: {
    if (O === void 0) {
      let te;
      t[27] === Symbol.for("react.memo_cache_sentinel") ? (te = {
        expanded: !1
      }, t[27] = te) : te = t[27], B = te;
      break e;
    }
    const K = n[O]?.editorA11y;
    if (typeof K == "function") {
      let te;
      t[28] !== O || t[29] !== K || t[30] !== o ? (te = K(z0u(O, o[O])), t[28] = O, t[29] = K, t[30] = o, t[31] = te) : te = t[31], B = te;
      break e;
    }
    let Q;
    t[32] !== K ? (Q = K ?? {
      expanded: !1
    }, t[32] = K, t[33] = Q) : Q = t[33], B = Q;
  }
  const G = B;
  let j;
  t[34] !== u || t[35] !== o || t[36] !== n || t[37] !== s ? (j = K => {
    const Q = K === "plus" ? n.plus : n[K];
    if (Q === void 0) return null;
    const te = K0u(K, K === "plus" ? void 0 : o[K], `${o.slash.listboxId}-plus`, s, o);
    return Q.renderTray({
      anchor: u,
      ...te
    });
  }, t[34] = u, t[35] = o, t[36] = n, t[37] = s, t[38] = j) : j = t[38];
  const q = j;
  let z;
  t[39] !== O || t[40] !== q ? (z = O !== void 0 ? q(O) : null, t[39] = O, t[40] = q, t[41] = z) : z = t[41];
  let Y;
  t[42] !== F || t[43] !== q ? (Y = F ? q("plus") : null, t[42] = F, t[43] = q, t[44] = Y) : Y = t[44];
  let Z;
  t[45] !== z || t[46] !== Y ? (Z = gDv(fDv, {
    children: [z, Y]
  }), t[45] = z, t[46] = Y, t[47] = Z) : Z = t[47];
  let X;
  return t[48] !== H || t[49] !== G || t[50] !== D || t[51] !== Z ? (X = {
    anyTrayOpen: H,
    editorComboboxA11y: G,
    editorWiring: D,
    trays: Z
  }, t[48] = H, t[49] = G, t[50] = D, t[51] = Z, t[52] = X) : X = t[52], X;
}
function z0u(e, t) {
  return {
    kind: e,
    query: t.query,
    anchorPosition: t.position,
    selectedIndex: t.selectedIndex,
    isKeyboardNav: t.isKeyboardNav,
    listboxId: t.listboxId
  };
}
function K0u(e, t, n, i, r) {
  return {
    session: e === "plus" || t === void 0 ? {
      kind: e,
      query: "",
      anchorPosition: null,
      selectedIndex: null,
      isKeyboardNav: !1,
      listboxId: n
    } : z0u(e, t),
    onSelectedIndexChange: (o, a) => {
      if (e === "plus") return;
      const c = r[e];
      a === "keyboard" ? c.setSelectedIndexFromKeyboard(o) : c.setSelectedIndexFromPointer(o);
    },
    onDismiss: () => {
      e !== "plus" && (i.close(e), r[e].reset());
    }
  };
}
var i8s,
  bDv = W({
    "use-prompt-input-suggestion-slots.js"() {
      "use strict";

      I(), lX(), i8s = ["slash", "mention", "hash"];
    }
  });
import { c as yDv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as SDv, useRef as kDv } from "./react-runtime/react/esm-index-production.js";
function Y0u(e) {
  return e === "mention" || e === "hash" ? {
    activeKind: e,
    slashSession: null
  } : {
    activeKind: e,
    slashSession: {
      startedAtMs: Date.now()
    }
  };
}
function X0u(e, t) {
  return e.activeKind === t.activeKind ? e : e.slashSession === null || t.slashSession === null ? t : {
    ...t,
    slashSession: e.slashSession
  };
}
function wDv(e) {
  const t = yDv(19);
  let n;
  t[0] !== e ? (n = e === void 0 ? {} : e, t[0] = e, t[1] = n) : n = t[1];
  const {
      onDeactivate: i
    } = n,
    [r, s] = SDv(TMn),
    o = kDv(TMn),
    a = pu(i);
  let c;
  t[2] !== a ? (c = E => {
    const x = o.current;
    x !== E && (x.activeKind !== null && x.activeKind !== E.activeKind && a.current?.(x.activeKind), o.current = E, s(E));
  }, t[2] = a, t[3] = c) : c = t[3];
  const l = c;
  let u;
  t[4] !== l ? (u = E => {
    const x = o.current;
    x.activeKind !== E && l(X0u(x, Y0u(E)));
  }, t[4] = l, t[5] = u) : u = t[5];
  const h = u;
  let p;
  t[6] !== l ? (p = E => {
    o.current.activeKind === E && l(TMn);
  }, t[6] = l, t[7] = p) : p = t[7];
  const g = p;
  let f;
  t[8] !== l ? (f = E => {
    l(o.current.activeKind === E ? TMn : X0u(o.current, Y0u(E)));
  }, t[8] = l, t[9] = f) : f = t[9];
  const v = f;
  let b;
  t[10] !== r.activeKind ? (b = E => r.activeKind === E, t[10] = r.activeKind, t[11] = b) : b = t[11];
  const y = b;
  let w;
  return t[12] !== g || t[13] !== y || t[14] !== h || t[15] !== r.activeKind || t[16] !== r.slashSession || t[17] !== v ? (w = {
    activeKind: r.activeKind,
    slashSession: r.slashSession,
    open: h,
    close: g,
    toggle: v,
    isOpen: y
  }, t[12] = g, t[13] = y, t[14] = h, t[15] = r.activeKind, t[16] = r.slashSession, t[17] = v, t[18] = w) : w = t[18], w;
}
var TMn,
  CDv = W({
    "use-prompt-input-tray-controller.js"() {
      "use strict";

      I(), lX(), TMn = {
        activeKind: null,
        slashSession: null
      };
    }
  });
function Z0u(e) {
  return e.length > 0 ? {
    type: "paragraph",
    content: [...e]
  } : {
    type: "paragraph"
  };
}
function TDv(e) {
  const [t = "", ...n] = e.text.split(/\r\n|\r|\n/),
    i = [];
  for (const r of e.mentions) i.push({
    type: Tq,
    attrs: ZSu(r)
  }, {
    type: "text",
    text: " "
  });
  return t.length > 0 && i.push({
    type: "text",
    text: t
  }), {
    type: "doc",
    content: [Z0u(i), ...n.map(r => Z0u(r.length > 0 ? [{
      type: "text",
      text: r
    }] : []))]
  };
}
var EDv = W({
  "seedPromptInputContent.js"() {
    "use strict";

    I(), jJe();
  }
});
import { jsx as EMn, jsxs as I4i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as IDv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ZJe, useRef as okt, useEffect as xDv, useImperativeHandle as ADv, forwardRef as RDv } from "./react-runtime/react/esm-index-production.js";
import { createPortal as MDv } from "./react-runtime/react-dom/esm-index-production.js";
function DDv({
  variant: e,
  presentation: t,
  isDynamicIslandActive: n,
  isDynamicIslandExpanded: i,
  isDynamicIslandLabelVisibleAtRest: r,
  isDynamicIslandTransitionSuppressed: s
}) {
  const o = e === "dynamic-island";
  return [QJe.base, o && QJe.dynamicIsland, o && r && !n && QJe.dynamicIslandLabelVisible, o && n && QJe.dynamicIslandActive, o && n && i && QJe.dynamicIslandExpandedActive, o && n && s && QJe.dynamicIslandTransitionSuppressed, t === "embedded" && QJe.embedded];
}
function PDv({
  containerChrome: e,
  focusTreatment: t,
  variant: n,
  presentation: i,
  isCompactExpanded: r,
  isDragging: s,
  isDynamicIslandActive: o,
  isDynamicIslandCollapsing: a,
  isDynamicIslandExpanded: c,
  isDynamicIslandLabelVisibleAtRest: l,
  isDynamicIslandTransitioning: u,
  isDynamicIslandTransitionSuppressed: h
}) {
  const p = n !== "expanded",
    g = n === "dynamic-island",
    f = g && !o;
  return [e4.base, p && e4.compact, p && r && e4.compactExpanded, g && e4.dynamicIsland, f && e4.dynamicIslandInactive, f && !l && e4.dynamicIslandInactiveRest, f && l && e4.dynamicIslandInactiveLabelVisible, g && o && e4.dynamicIslandActive, g && o && !c && e4.dynamicIslandActiveCollapsed, g && o && c && e4.dynamicIslandActiveExpanded, g && h && e4.dynamicIslandTransitionSuppressed, g && u && e4.dynamicIslandTransitioning, f && c && e4.dynamicIslandExpandedInactive, g && a && e4.dynamicIslandCollapsing, s && e4.dragging, (e === "transparent" || i === "embedded") && e4.transparentChrome, e === "default" && i !== "embedded" && t === "highlight" && e4.focusHighlight, g && e4.dynamicIslandReducedMotion, i === "embedded" && e4.embedded];
}
function LDv({
  isActive: e,
  isVisible: t,
  hasKeybinding: n,
  width: i
}) {
  return [akt.root, t ? akt.alwaysVisible : akt.hoverReveal, e && akt.active, n && akt.hasKeybinding, i === "full" && akt.fullWidth];
}
function r8s(e) {
  return e.types.includes("Files") ? !0 : wde.getInstance().getValidatedData([F4s, Odu]) !== null;
}
function NDv(e, t) {
  const n = IDv(252);
  let i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q;
  n[0] !== e ? ({
    variant: F,
    presentation: j,
    containerChrome: q,
    containerBorderTone: z,
    focusTreatment: Y,
    stylexStyles: L,
    dynamicIslandKeybindingLabel: a,
    dynamicIslandLabel: c,
    dynamicIslandLabelVisibility: Z,
    dynamicIslandLabelWidth: X,
    dynamicIslandKeepActive: K,
    dynamicIslandContentActivation: o,
    dynamicIslandDeactivateOnSubmit: Q,
    onDynamicIslandActiveChange: b,
    footerContent: l,
    onSubmit: x,
    submitOnCmdEnter: H,
    isRunning: B,
    onStop: E,
    onEscape: y,
    isDragging: u,
    onDragOver: f,
    onDragEnter: p,
    onDragLeave: g,
    onDrop: v,
    onImageDrop: w,
    hasAttachmentMedia: G,
    compactOverride: s,
    slashMenuPlacement: M,
    suggestionSlots: O,
    mentionChipResolve: h,
    className: r,
    style: D,
    children: i,
    ...A
  } = e, n[0] = e, n[1] = i, n[2] = r, n[3] = s, n[4] = o, n[5] = a, n[6] = c, n[7] = l, n[8] = u, n[9] = h, n[10] = p, n[11] = g, n[12] = f, n[13] = v, n[14] = b, n[15] = y, n[16] = w, n[17] = E, n[18] = x, n[19] = A, n[20] = M, n[21] = D, n[22] = L, n[23] = O, n[24] = F, n[25] = H, n[26] = B, n[27] = G, n[28] = j, n[29] = q, n[30] = z, n[31] = Y, n[32] = Z, n[33] = X, n[34] = K, n[35] = Q) : (i = n[1], r = n[2], s = n[3], o = n[4], a = n[5], c = n[6], l = n[7], u = n[8], h = n[9], p = n[10], g = n[11], f = n[12], v = n[13], b = n[14], y = n[15], w = n[16], E = n[17], x = n[18], A = n[19], M = n[20], D = n[21], L = n[22], O = n[23], F = n[24], H = n[25], B = n[26], G = n[27], j = n[28], q = n[29], z = n[30], Y = n[31], Z = n[32], X = n[33], K = n[34], Q = n[35]);
  const te = F === void 0 ? "expanded" : F,
    ee = j === void 0 ? "default" : j,
    ne = q === void 0 ? "default" : q,
    oe = z === void 0 ? "default" : z,
    ce = Y === void 0 ? "none" : Y,
    le = Z === void 0 ? "on-hover" : Z,
    ue = X === void 0 ? "content" : X,
    de = K === void 0 ? !1 : K,
    pe = Q === void 0 ? !1 : Q,
    fe = H === void 0 ? !1 : H,
    me = B === void 0 ? !1 : B,
    Ce = G === void 0 ? !1 : G,
    [ye, ke] = ZJe(null),
    Re = okt(null),
    [Ne, Ke] = ZJe(!1),
    [qe, je] = ZJe(!1),
    [it, Ge] = ZJe(!1),
    [Xe, Be] = ZJe(s);
  s !== Xe && (Be(s), Xe === "toolbar" && Ge(!1));
  let dt;
  n[36] === Symbol.for("react.memo_cache_sentinel") ? (dt = (Kd, DT) => {
    Kd === null && DT !== void 0 && Re.current !== DT || (Re.current = Kd, ke(Kd), Kd === null && (Ke(!1), je(!1), Ge(!1)));
  }, n[36] = dt) : dt = n[36];
  const et = dt,
    [Qe, lt] = ZJe(!1),
    xe = okt(!1);
  let rt;
  n[37] === Symbol.for("react.memo_cache_sentinel") ? (rt = Kd => {
    xe.current = Kd, lt(Kd);
  }, n[37] = rt) : rt = n[37];
  const Ue = rt,
    mt = okt(!1),
    [at, Je] = ZJe(!1),
    [ht, Ot] = ZJe(!1),
    Tt = okt(0),
    Wt = !!u || ht,
    Ht = te !== "expanded",
    Pt = te === "dynamic-island" && le === "always";
  let Kt;
  n[38] !== a || n[39] !== c ? (Kt = c === void 0 && a !== void 0 ? EMn(rDi, {
    shortcut: a,
    size: "lg",
    variant: "quaternary"
  }) : void 0, n[38] = a, n[39] = c, n[40] = Kt) : Kt = n[40];
  const gt = Kt,
    st = te === "expanded" ? !0 : s !== void 0 ? s === "toolbar" : it || Ce,
    tt = okt(null),
    St = okt(null),
    kt = okt(null),
    bt = O !== void 0,
    Bt = G$t(),
    Xt = G$t(),
    {
      expandedSections: tn,
      position: ln,
      query: an,
      selectedIndex: pn,
      setExpandedSections: In,
      setPosition: Nn,
      setQuery: Ln,
      setSelectedIndexFromKeyboard: Ni
    } = Bt,
    Hi = G$t(),
    {
      position: Qn,
      query: Bn,
      reset: Ti,
      selectedIndex: cr,
      setPosition: _r,
      setQuery: Qr,
      setSelectedIndexFromKeyboard: Dr
    } = Hi;
  let si;
  n[41] !== Ti ? (si = Kd => {
    Kd === "hash" && Ti();
  }, n[41] = Ti, n[42] = si) : si = n[42];
  const Pr = si;
  let Tr;
  n[43] !== Pr ? (Tr = {
    onDeactivate: Pr
  }, n[43] = Pr, n[44] = Tr) : Tr = n[44];
  const wr = wDv(Tr),
    {
      activeKind: gs,
      close: Er,
      isOpen: so,
      open: ss
    } = wr;
  let ra;
  n[45] !== so ? (ra = so("slash"), n[45] = so, n[46] = ra) : ra = n[46];
  const Vo = ra;
  let li;
  n[47] !== Er || n[48] !== ss ? (li = Kd => {
    Kd ? ss("slash") : Er("slash");
  }, n[47] = Er, n[48] = ss, n[49] = li) : li = n[49];
  const gr = li;
  let es;
  n[50] !== so ? (es = so("hash"), n[50] = so, n[51] = es) : es = n[51];
  const Ra = es;
  let _c;
  n[52] !== Er || n[53] !== ss ? (_c = Kd => {
    Kd ? ss("hash") : Er("hash");
  }, n[52] = Er, n[53] = ss, n[54] = _c) : _c = n[54];
  const ji = _c,
    hr = M ?? "top-start";
  let Gi;
  n[55] === Symbol.for("react.memo_cache_sentinel") ? (Gi = () => {
    const Kd = Re.current;
    return !Kd || Kd.isDestroyed ? EIv() : vku(Kd.state.doc);
  }, n[55] = Gi) : Gi = n[55];
  const bs = Gi;
  let qo;
  n[56] === Symbol.for("react.memo_cache_sentinel") ? (qo = () => {
    const Kd = Re.current;
    return !Kd || Kd.isDestroyed ? IIv() : fku(Kd.state.doc);
  }, n[56] = qo) : qo = n[56];
  const Fa = qo;
  let ta;
  n[57] !== Ce || n[58] !== Ne ? (ta = () => {
    if (Ne || Ce) return !0;
    const Kd = Fa();
    return Kd.hasContentBesidesListScaffolding || Kd.hasCommands || Kd.hasMentions;
  }, n[57] = Ce, n[58] = Ne, n[59] = ta) : ta = n[59];
  const Ss = ta;
  let la;
  n[60] !== so || n[61] !== bt || n[62] !== O?.hash?.isOpen || n[63] !== O?.mention?.isOpen || n[64] !== O?.plus?.isOpen || n[65] !== O?.slash?.isOpen ? (la = bt && (O?.plus?.isOpen === !0 || O?.slash?.isOpen === !0 && so("slash") || O?.mention?.isOpen === !0 && so("mention") || O?.hash?.isOpen === !0 && so("hash")), n[60] = so, n[61] = bt, n[62] = O?.hash?.isOpen, n[63] = O?.mention?.isOpen, n[64] = O?.plus?.isOpen, n[65] = O?.slash?.isOpen, n[66] = la) : la = n[66];
  const An = bt ? la : gs !== null;
  let Jn;
  n[67] !== at || n[68] !== de || n[69] !== qe || n[70] !== Qe || n[71] !== An ? (Jn = {
    childMenuOpen: at,
    forceInactive: Qe,
    focused: qe,
    hostKeepActive: de,
    trayOpen: An
  }, n[67] = at, n[68] = de, n[69] = qe, n[70] = Qe, n[71] = An, n[72] = Jn) : Jn = n[72];
  const or = Jn;
  let $n;
  n[73] !== or || n[74] !== ye || n[75] !== st || n[76] !== te ? ($n = {
    activity: or,
    containerRef: kt,
    editor: ye,
    isExpanded: st,
    setIsFocused: je,
    variant: te
  }, n[73] = or, n[74] = ye, n[75] = st, n[76] = te, n[77] = $n) : $n = n[77];
  const vi = uDv($n);
  let no, oo;
  n[78] !== vi.isActive || n[79] !== b || n[80] !== te ? (no = () => {
    b?.(te === "dynamic-island" && vi.isActive);
  }, oo = [vi.isActive, b, te], n[78] = vi.isActive, n[79] = b, n[80] = te, n[81] = no, n[82] = oo) : (no = n[81], oo = n[82]), xDv(no, oo);
  let jo;
  n[83] !== In || n[84] !== gr || n[85] !== Nn || n[86] !== Ln || n[87] !== Ni || n[88] !== tn || n[89] !== Vo || n[90] !== ln || n[91] !== an || n[92] !== pn ? (jo = {
    isOpen: Vo,
    setIsOpen: gr,
    query: an,
    setQuery: Ln,
    position: ln,
    setPosition: Nn,
    selectedIndex: pn,
    setSelectedIndex: Ni,
    expandedSections: tn,
    setExpandedSections: In
  }, n[83] = In, n[84] = gr, n[85] = Nn, n[86] = Ln, n[87] = Ni, n[88] = tn, n[89] = Vo, n[90] = ln, n[91] = an, n[92] = pn, n[93] = jo) : jo = n[93];
  const qs = jo;
  let Ba;
  n[94] !== Ra || n[95] !== Qn || n[96] !== Bn || n[97] !== cr || n[98] !== ji || n[99] !== _r || n[100] !== Qr || n[101] !== Dr ? (Ba = {
    isOpen: Ra,
    setIsOpen: ji,
    query: Bn,
    setQuery: Qr,
    position: Qn,
    setPosition: _r,
    selectedIndex: cr,
    setSelectedIndex: Dr
  }, n[94] = Ra, n[95] = Qn, n[96] = Bn, n[97] = cr, n[98] = ji, n[99] = _r, n[100] = Qr, n[101] = Dr, n[102] = Ba) : Ba = n[102];
  const Fc = Ba;
  let iu;
  n[103] === Symbol.for("react.memo_cache_sentinel") ? (iu = Kd => {
    mt.current = Kd, Je(Kd);
  }, n[103] = iu) : iu = n[103];
  const gh = iu;
  let Kp;
  n[104] === Symbol.for("react.memo_cache_sentinel") ? (Kp = () => mt.current, n[104] = Kp) : Kp = n[104];
  const na = Kp,
    Zc = hr.startsWith("top"),
    pl = Ht && !st ? "bottom-end" : "bottom-start",
    ia = _Dv({
      slots: O ?? Q0u,
      hostRef: tt,
      opensMenuUp: Zc,
      trayController: wr,
      sessions: {
        slash: Bt,
        mention: Xt,
        hash: Hi
      }
    }),
    Ll = bt ? ia.editorComboboxA11y : null;
  O?.mention;
  const om = O?.mention !== void 0;
  let am;
  n[105] !== ia.editorWiring.mention ? (am = Kd => ia.editorWiring.mention.onKeyDown(Kd), n[105] = ia.editorWiring.mention, n[106] = am) : am = n[106];
  let Ro;
  n[107] !== ia.editorWiring.mention.onExit || n[108] !== ia.editorWiring.mention.onStart || n[109] !== ia.editorWiring.mention.onUpdate || n[110] !== am ? (Ro = {
    onSuggestionStart: ia.editorWiring.mention.onStart,
    onSuggestionUpdate: ia.editorWiring.mention.onUpdate,
    onSuggestionExit: ia.editorWiring.mention.onExit,
    handleSuggestionKeyDown: am,
    returnToRoot: FDv
  }, n[107] = ia.editorWiring.mention.onExit, n[108] = ia.editorWiring.mention.onStart, n[109] = ia.editorWiring.mention.onUpdate, n[110] = am, n[111] = Ro) : Ro = n[111];
  let zl;
  n[112] !== h || n[113] !== om || n[114] !== Ro ? (zl = {
    enabled: om,
    mentionChipResolve: h,
    pluginBindings: Ro
  }, n[112] = h, n[113] = om, n[114] = Ro, n[115] = zl) : zl = n[115];
  const th = zl,
    Mh = te !== "dynamic-island" || vi.isActive;
  let sh;
  n[116] !== vi || n[117] !== o || n[118] !== Qe || n[119] !== te ? (sh = Kd => {
    Ke(Kd), Kd && te === "dynamic-island" && !Qe && !vi.isActive && (Ue(!1), vi.startActivation({
      activation: o
    }));
  }, n[116] = vi, n[117] = o, n[118] = Qe, n[119] = te, n[120] = sh) : sh = n[120];
  const Xv = sh;
  let Ha;
  n[121] !== vi || n[122] !== pe || n[123] !== de || n[124] !== x || n[125] !== te ? (Ha = Kd => {
    te === "dynamic-island" && (!de || pe) && (pe && Ue(!0), vi.deactivate({
      force: pe
    })), x?.(Kd);
  }, n[121] = vi, n[122] = pe, n[123] = de, n[124] = x, n[125] = te, n[126] = Ha) : Ha = n[126];
  const ch = Ha;
  let tp;
  n[127] !== vi || n[128] !== Ss || n[129] !== y || n[130] !== te ? (tp = () => (y?.(), te !== "dynamic-island" || Ss() ? y !== void 0 : (Ue(!0), vi.deactivate({
    force: !0
  }), !0)), n[127] = vi, n[128] = Ss, n[129] = y, n[130] = te, n[131] = tp) : tp = n[131];
  const J_ = tp,
    sk = x ? ch : void 0,
    ex = bt ? ia.editorWiring : void 0;
  let Gg;
  n[132] !== vi.isActive || n[133] !== vi.setFocused || n[134] !== ye || n[135] !== Ll || n[136] !== J_ || n[137] !== Xv || n[138] !== Ne || n[139] !== Fc || n[140] !== st || n[141] !== qe || n[142] !== me || n[143] !== th || n[144] !== w || n[145] !== E || n[146] !== ee || n[147] !== pl || n[148] !== hr || n[149] !== qs || n[150] !== L || n[151] !== fe || n[152] !== sk || n[153] !== ex || n[154] !== wr || n[155] !== te ? (Gg = {
    variant: te,
    presentation: ee,
    stylexStyles: L,
    isDynamicIslandActive: vi.isActive,
    editor: ye,
    setEditor: et,
    hasContent: Ne,
    setHasContent: Xv,
    isRunning: me,
    onSubmit: sk,
    submitOnCmdEnter: fe,
    onStop: E,
    onEscape: J_,
    getSubmitData: bs,
    isFocused: qe,
    setIsFocused: vi.setFocused,
    setNeedsExpansion: Ge,
    isExpanded: st,
    slashMenu: qs,
    containerRef: kt,
    setMenuOpen: gh,
    isMenuOpen: na,
    onImageDrop: w,
    menuPlacement: hr,
    defaultModelPickerPlacement: pl,
    trayController: wr,
    mentionEditorIntegration: th,
    hashMenu: Fc,
    editorComboboxA11y: Ll,
    suggestionSlotEditorWiring: ex
  }, n[132] = vi.isActive, n[133] = vi.setFocused, n[134] = ye, n[135] = Ll, n[136] = J_, n[137] = Xv, n[138] = Ne, n[139] = Fc, n[140] = st, n[141] = qe, n[142] = me, n[143] = th, n[144] = w, n[145] = E, n[146] = ee, n[147] = pl, n[148] = hr, n[149] = qs, n[150] = L, n[151] = fe, n[152] = sk, n[153] = ex, n[154] = wr, n[155] = te, n[156] = Gg) : Gg = n[156];
  const ir = Gg;
  let Hn, Br;
  n[157] !== vi || n[158] !== de || n[159] !== ye || n[160] !== Ss || n[161] !== te ? (Hn = () => ({
    focus: Kd => {
      if (!(te === "dynamic-island" && xe.current && Kd?.dynamicIslandActivation === void 0)) {
        if (te === "dynamic-island" && Ue(!1), te === "dynamic-island" && !vi.isActive) {
          vi.startActivation({
            activation: Kd?.dynamicIslandActivation
          });
          return;
        }
        Re.current?.commands.focus();
      }
    },
    blur: () => Re.current?.commands.blur(),
    deactivateDynamicIsland: () => {
      de || Ss() || vi.deactivate();
    },
    clear: () => {
      const Kd = Re.current;
      Kd && T4s(Kd, aku), Ke(!1), Ge(!1);
    },
    getText: () => Fa().text,
    getCommands: () => iIv(Re.current),
    getMentions: () => qEv(Re.current),
    getTextWithoutMentions: () => {
      const Kd = Re.current;
      return Kd ? oDv(Kd) : "";
    },
    insertText: (Kd, DT) => {
      const XN = Re.current;
      if (!DT?.asWord) {
        Kd.length > 0 && XN?.commands.insertContent({
          type: "text",
          text: Kd
        });
        return;
      }
      if (!XN || Kd.trim() === "") return;
      const {
          $from: QH
        } = XN.state.selection,
        nx = /\S$/u.test(QH.parent.textBetween(0, QH.parentOffset));
      XN.chain().focus().insertContent({
        type: "text",
        text: `${nx ? " " : ""}${Kd} `
      }).run();
    },
    reconcileMentions: (Kd, DT) => {
      const XN = Re.current;
      XN && YEv(XN, Kd, DT);
    },
    seedContent: Kd => {
      const DT = Re.current;
      DT && T4s(DT, TDv(Kd));
    },
    getSubmitData: () => bs(),
    editor: ye,
    getDropTargetElement: () => kt.current,
    getHeaderElement: () => St.current
  }), Br = [vi, de, ye, Fa, bs, Ss, Ue, te], n[157] = vi, n[158] = de, n[159] = ye, n[160] = Ss, n[161] = te, n[162] = Hn, n[163] = Br) : (Hn = n[162], Br = n[163]), ADv(t, Hn, Br);
  let Ys;
  n[164] !== vi || n[165] !== te ? (Ys = () => te === "dynamic-island" && !vi.isActive ? (Ue(!1), vi.startActivation(), !0) : !1, n[164] = vi, n[165] = te, n[166] = Ys) : Ys = n[166];
  const Xo = Ys;
  let as;
  n[167] !== Xo ? (as = Kd => {
    const DT = Kd.target;
    DT.closest(".ProseMirror") || Ggv(Kd) || DT.closest(J0u) || Xo() || Re.current?.commands.focus();
  }, n[167] = Xo, n[168] = as) : as = n[168];
  const Kl = as;
  let Ns;
  n[169] !== f ? (Ns = Kd => {
    const DT = wde.getInstance().getValidatedData([F4s]);
    r8s(Kd.dataTransfer) && (Kd.preventDefault(), Kd.stopPropagation(), Kd.dataTransfer.dropEffect = DT !== null ? "move" : "copy", f?.(Kd));
  }, n[169] = f, n[170] = Ns) : Ns = n[170];
  const go = Ns;
  let va;
  n[171] !== p ? (va = Kd => {
    r8s(Kd.dataTransfer) && (Kd.preventDefault(), Kd.stopPropagation(), Tt.current = Tt.current + 1, Tt.current === 1 && Ot(!0), p?.(Kd));
  }, n[171] = p, n[172] = va) : va = n[172];
  const Ic = va;
  let qh;
  n[173] !== g ? (qh = Kd => {
    Tt.current > 0 && (Kd.preventDefault(), Kd.stopPropagation(), Tt.current = Math.max(0, Tt.current - 1), Tt.current === 0 && Ot(!1), g?.(Kd));
  }, n[173] = g, n[174] = qh) : qh = n[174];
  const Nl = qh;
  let ml;
  n[175] !== v || n[176] !== w ? (ml = Kd => {
    const DT = r8s(Kd.dataTransfer);
    if (Tt.current = 0, Ot(!1), !DT) return;
    Kd.preventDefault(), Kd.stopPropagation();
    const XN = Array.from(Kd.dataTransfer.files).filter(ODv);
    XN.length > 0 && w && (w(XN), Re.current?.commands.focus("end")), v?.(Kd);
  }, n[175] = v, n[176] = w, n[177] = ml) : ml = n[177];
  const au = ml;
  let Hl;
  n[178] !== r || n[179] !== vi.isActive || n[180] !== vi.isTransitionSuppressed || n[181] !== Pt || n[182] !== st || n[183] !== ee || n[184] !== D || n[185] !== L?.root || n[186] !== te ? (Hl = qr({
    rootClass: "ui-prompt-input",
    stylexStyles: [DDv({
      variant: te,
      presentation: ee,
      isDynamicIslandActive: vi.isActive,
      isDynamicIslandExpanded: st,
      isDynamicIslandLabelVisibleAtRest: Pt,
      isDynamicIslandTransitionSuppressed: vi.isTransitionSuppressed
    }), te === "dynamic-island" && {
      "ui--default-marker": "ui--default-marker",
      $$css: !0
    }, L?.root],
    className: r,
    style: D
  }), n[178] = r, n[179] = vi.isActive, n[180] = vi.isTransitionSuppressed, n[181] = Pt, n[182] = st, n[183] = ee, n[184] = D, n[185] = L?.root, n[186] = te, n[187] = Hl) : Hl = n[187];
  const Vu = Hl,
    cp = ia.anyTrayOpen && Zc;
  let Eu;
  n[188] !== oe || n[189] !== ne || n[190] !== vi.isActive || n[191] !== vi.isCollapsing || n[192] !== vi.isTransitionSuppressed || n[193] !== vi.isTransitioning || n[194] !== ce || n[195] !== Wt || n[196] !== Pt || n[197] !== st || n[198] !== ee || n[199] !== L?.container || n[200] !== te ? (Eu = qr({
    rootClass: "ui-prompt-input__container",
    stylexStyles: [PDv({
      containerChrome: ne,
      focusTreatment: ce,
      variant: te,
      presentation: ee,
      isCompactExpanded: st,
      isDragging: Wt,
      isDynamicIslandActive: vi.isActive,
      isDynamicIslandCollapsing: vi.isCollapsing,
      isDynamicIslandExpanded: st,
      isDynamicIslandLabelVisibleAtRest: Pt,
      isDynamicIslandTransitioning: vi.isTransitioning,
      isDynamicIslandTransitionSuppressed: vi.isTransitionSuppressed
    }), L?.container, oe === "orange" && e4.orangeBorder]
  }), n[188] = oe, n[189] = ne, n[190] = vi.isActive, n[191] = vi.isCollapsing, n[192] = vi.isTransitionSuppressed, n[193] = vi.isTransitioning, n[194] = ce, n[195] = Wt, n[196] = Pt, n[197] = st, n[198] = ee, n[199] = L?.container, n[200] = te, n[201] = Eu) : Eu = n[201];
  const Bp = Eu;
  let Sv;
  n[202] !== vi.isActive || n[203] !== ue || n[204] !== Pt || n[205] !== gt ? (Sv = Pn(LDv({
    isActive: vi.isActive,
    isVisible: Pt,
    hasKeybinding: !!gt,
    width: ue
  })), n[202] = vi.isActive, n[203] = ue, n[204] = Pt, n[205] = gt, n[206] = Sv) : Sv = n[206];
  const MT = Sv;
  let cm;
  n[207] === Symbol.for("react.memo_cache_sentinel") ? (cm = {
    className: "ui-78zum5 ui-6s0dn4 ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli ui-6ikm8r ui-10wlt62 ui-brixnn"
  }, n[207] = cm) : cm = n[207];
  const Aw = cm;
  let bE;
  n[208] === Symbol.for("react.memo_cache_sentinel") ? (bE = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-1c4vz4f ui-2lah0s ui-dl72j9"
  }, n[208] = bE) : bE = n[208];
  const nS = bE,
    {
      header: iS,
      rest: Xf
    } = eMv(i),
    ok = iS?.props.children,
    Zf = iS?.props.container,
    u_ = qr({
      rootClass: "ui-prompt-input__header",
      stylexStyles: [cp && e1u.obscuredHeader, L?.header]
    }),
    Wv = ok && (Mh || Zf !== void 0) ? EMn("div", {
      ref: St,
      className: u_.className,
      style: u_.style,
      "data-component": "prompt-input-header",
      "aria-hidden": cp || void 0,
      children: ok
    }) : null,
    y_ = B6i,
    tx = Zf ? MDv(Wv, Zf) : null,
    $1 = te === "dynamic-island" && st ? !0 : void 0,
    tD = vi.isActive ? !0 : void 0,
    nD = Zf === void 0 ? Wv : null,
    WB = ce !== "none" ? ce : void 0,
    OS = st || void 0,
    yE = Wt || void 0,
    O9 = vi.isActive ? !0 : void 0;
  let nM;
  n[209] !== nS || n[210] !== c || n[211] !== MT || n[212] !== Aw || n[213] !== te || n[214] !== gt ? (nM = te === "dynamic-island" && I4i("span", {
    className: MT.className,
    style: MT.style,
    "aria-hidden": !0,
    children: [EMn("span", {
      className: Aw.className,
      style: Aw.style,
      children: c ?? "Message Cursor"
    }), gt ? EMn("span", {
      className: nS.className,
      style: nS.style,
      children: gt
    }) : null]
  }), n[209] = nS, n[210] = c, n[211] = MT, n[212] = Aw, n[213] = te, n[214] = gt, n[215] = nM) : nM = n[215];
  let rS;
  n[216] !== Bp.className || n[217] !== Bp.style || n[218] !== ne || n[219] !== Kl || n[220] !== Ic || n[221] !== Nl || n[222] !== go || n[223] !== au || n[224] !== Xf || n[225] !== WB || n[226] !== OS || n[227] !== yE || n[228] !== O9 || n[229] !== nM || n[230] !== te ? (rS = I4i("div", {
    ref: kt,
    className: Bp.className,
    "data-variant": te,
    "data-container-chrome": ne,
    "data-focus-treatment": WB,
    "data-expanded": OS,
    "data-dragging": yE,
    "data-dynamic-island-active": O9,
    style: Bp.style,
    onClick: Kl,
    onDragOverCapture: go,
    onDragEnterCapture: Ic,
    onDragLeaveCapture: Nl,
    onDropCapture: au,
    children: [nM, Xf]
  }), n[216] = Bp.className, n[217] = Bp.style, n[218] = ne, n[219] = Kl, n[220] = Ic, n[221] = Nl, n[222] = go, n[223] = au, n[224] = Xf, n[225] = WB, n[226] = OS, n[227] = yE, n[228] = O9, n[229] = nM, n[230] = te, n[231] = rS) : rS = n[231];
  const H1 = bt ? ia.trays : null;
  let SE;
  n[232] !== l || n[233] !== Mh ? (SE = l && Mh && EMn("div", {
    className: "ui-prompt-input__footer",
    children: l
  }), n[232] = l, n[233] = Mh, n[234] = SE) : SE = n[234];
  let wP;
  n[235] !== A || n[236] !== Vu.className || n[237] !== Vu.style || n[238] !== tt || n[239] !== $1 || n[240] !== tD || n[241] !== nD || n[242] !== rS || n[243] !== H1 || n[244] !== SE || n[245] !== te ? (wP = I4i("div", {
    className: Vu.className,
    "data-variant": te,
    "data-expanded": $1,
    "data-dynamic-island-active": tD,
    ref: tt,
    style: Vu.style,
    ...A,
    children: [nD, rS, H1, SE]
  }), n[235] = A, n[236] = Vu.className, n[237] = Vu.style, n[238] = tt, n[239] = $1, n[240] = tD, n[241] = nD, n[242] = rS, n[243] = H1, n[244] = SE, n[245] = te, n[246] = wP) : wP = n[246];
  let GB;
  return n[247] !== ir || n[248] !== y_.Provider || n[249] !== tx || n[250] !== wP ? (GB = I4i(y_.Provider, {
    value: ir,
    children: [tx, wP]
  }), n[247] = ir, n[248] = y_.Provider, n[249] = tx, n[250] = wP, n[251] = GB) : GB = n[251], GB;
}
function ODv(e) {
  return e.type.startsWith("image/");
}
function FDv() {
  return !1;
}