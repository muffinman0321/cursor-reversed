function Tgi(t) {
  const e = sae(132),
    {
      renderItems: n,
      diffLines: i,
      visibleLineTokens: r,
      asyncLineTokens: s,
      precomputedLineTokens: o,
      showLineNumbers: a,
      showPlusMinus: l,
      coloredLineNumbers: c,
      showAccentStrip: u,
      tabSize: d,
      className: h,
      style: p,
      showScrollbar: f,
      wordWrap: g,
      viewMode: _,
      minSplitViewWidth: b,
      unloadedUnchangedFetchState: y
    } = nBr(t);
  let S;
  e[0] !== y ? (S = Te => qS($Qh, {
    state: y,
    children: Te
  }), e[0] = y, e[1] = S) : S = e[1];
  const k = S,
    [w, T] = BSa(_, b),
    {
      expandedRenderItems: I,
      handleExpandUp: A,
      handleExpandDown: P,
      handleExpandAll: M
    } = qSa(n, i, t.expandableUnchanged ?? !1, void 0, t.onRequestExpandUnchanged);
  let N;
  e[2] !== I ? (N = Ikn(I), e[2] = I, e[3] = N) : N = e[3];
  const O = N,
    U = XQh(O, t, w);
  let j;
  e[4] !== U.enabled || e[5] !== u || e[6] !== a || e[7] !== l || e[8] !== d || e[9] !== w || e[10] !== g ? (j = {
    enabled: g,
    tabSize: d,
    viewMode: w,
    showLineNumbers: a,
    showPlusMinus: l,
    showAccentStrip: u,
    interactionEnabled: U.enabled
  }, e[4] = U.enabled, e[5] = u, e[6] = a, e[7] = l, e[8] = d, e[9] = w, e[10] = g, e[11] = j) : j = e[11];
  const {
    wrapLayout: $,
    measureRow: H
  } = CSa(j);
  let W;
  e[12] !== O || e[13] !== w ? (W = w === "split" ? Cgi(ygi(O)) : [], e[12] = O, e[13] = w, e[14] = W) : W = e[14];
  const z = W,
    K = w === "split" ? z : O,
    G = !t.sync;
  let Y;
  e[15] !== t.language || e[16] !== t.lineTokenizer || e[17] !== t.modified || e[18] !== t.original || e[19] !== t.precomputedLineTokens || e[20] !== K || e[21] !== G ? (Y = {
    lineTokenizer: t.lineTokenizer,
    entries: K,
    original: t.original,
    modified: t.modified,
    language: t.language,
    existingLineTokens: t.precomputedLineTokens,
    enabled: G
  }, e[15] = t.language, e[16] = t.lineTokenizer, e[17] = t.modified, e[18] = t.original, e[19] = t.precomputedLineTokens, e[20] = K, e[21] = G, e[22] = Y) : Y = e[22];
  const X = tBr(Y) ?? s,
    ee = U.selectionBounds != null ? `${U.selectionBounds.a}-${U.selectionBounds.b}` : null;
  let te;
  e[23] !== U.overlaySelectionActionsVisible || e[24] !== U.rowCount || e[25] !== U.selectionOverlaySplitPane || e[26] !== ee || e[27] !== w ? (te = {
    overlaySelectionActionsVisible: U.overlaySelectionActionsVisible,
    selectionRangeKey: ee,
    rowCount: U.rowCount,
    viewMode: w,
    selectionOverlaySplitPane: U.selectionOverlaySplitPane
  }, e[23] = U.overlaySelectionActionsVisible, e[24] = U.rowCount, e[25] = U.selectionOverlaySplitPane, e[26] = ee, e[27] = w, e[28] = te) : te = e[28];
  const {
      scrollRootRef: ie,
      overlayDockContentClass: re,
      renderOverlayDock: se
    } = eZh(te),
    oe = jo(t.scrollableRef);
  let le;
  e[29] !== T || e[30] !== ie || e[31] !== oe ? (le = Te => {
    ie.current = Te, T(Te), oe.current?.(Te);
  }, e[29] = T, e[30] = ie, e[31] = oe, e[32] = le) : le = e[32];
  const ce = le,
    ae = w === "split" && U.overlaySelectionActionsVisible ? U.selectionOverlaySplitPane ?? "right" : null;
  if (w === "split") {
    let Te;
    e[33] !== c || e[34] !== M || e[35] !== P || e[36] !== A || e[37] !== U.enabled || e[38] !== U.splitPaneInteraction || e[39] !== o || e[40] !== X || e[41] !== u || e[42] !== a || e[43] !== z || e[44] !== r || e[45] !== $ ? (Te = it => z.map(rt => qS(xgi, {
      entry: rt,
      side: it,
      visibleLineTokens: r,
      asyncLineTokens: X,
      precomputedLineTokens: o,
      showLineNumbers: a,
      coloredLineNumbers: c,
      showAccentStrip: u,
      onExpandUp: A,
      onExpandDown: P,
      onExpandAll: M,
      splitPaneInteraction: U.enabled ? U.splitPaneInteraction : void 0,
      wrapLayout: $
    }, rt.key)), e[33] = c, e[34] = M, e[35] = P, e[36] = A, e[37] = U.enabled, e[38] = U.splitPaneInteraction, e[39] = o, e[40] = X, e[41] = u, e[42] = a, e[43] = z, e[44] = r, e[45] = $, e[46] = Te) : Te = e[46];
    const Ce = Te,
      De = U.enabled && "ui-default-diff--interaction";
    let Re;
    e[47] !== h || e[48] !== De ? (Re = pi(h, De), e[47] = h, e[48] = De, e[49] = Re) : Re = e[49];
    const Me = t.fontSizePx,
      Fe = t.gutterFontSizePx,
      we = t.lineHeightPx,
      $e = t.stylexStyles;
    let Le;
    e[50] !== Ce ? (Le = Ce("left"), e[50] = Ce, e[51] = Le) : Le = e[51];
    let qe;
    e[52] !== H || e[53] !== Le ? (qe = X8(FSa, {
      children: [H, Le]
    }), e[52] = H, e[53] = Le, e[54] = qe) : qe = e[54];
    let Ue;
    e[55] !== Ce ? (Ue = Ce("right"), e[55] = Ce, e[56] = Ue) : Ue = e[56];
    let Pe;
    e[57] !== U.overlaySelectionActions || e[58] !== se ? (Pe = se(U.overlaySelectionActions), e[57] = U.overlaySelectionActions, e[58] = se, e[59] = Pe) : Pe = e[59];
    let Oe;
    e[60] !== re || e[61] !== t.fontSizePx || e[62] !== t.gutterFontSizePx || e[63] !== t.lineHeightPx || e[64] !== t.stylexStyles || e[65] !== ce || e[66] !== f || e[67] !== ae || e[68] !== p || e[69] !== Re || e[70] !== qe || e[71] !== Ue || e[72] !== Pe || e[73] !== d || e[74] !== g ? (Oe = qS(USa, {
      className: Re,
      style: p,
      fontSizePx: Me,
      gutterFontSizePx: Fe,
      lineHeightPx: we,
      showScrollbar: f,
      tabSize: d,
      wordWrap: g,
      stylexStyles: $e,
      scrollableRef: ce,
      leftChildren: qe,
      rightChildren: Ue,
      splitOverlayPane: ae,
      splitOverlayContentClassName: re,
      splitOverlayChildren: Pe
    }), e[60] = re, e[61] = t.fontSizePx, e[62] = t.gutterFontSizePx, e[63] = t.lineHeightPx, e[64] = t.stylexStyles, e[65] = ce, e[66] = f, e[67] = ae, e[68] = p, e[69] = Re, e[70] = qe, e[71] = Ue, e[72] = Pe, e[73] = d, e[74] = g, e[75] = Oe) : Oe = e[75];
    let Je;
    return e[76] !== Oe || e[77] !== k ? (Je = k(Oe), e[76] = Oe, e[77] = k, e[78] = Je) : Je = e[78], Je;
  }
  const de = U.enabled && "ui-default-diff--interaction";
  let ue;
  e[79] !== h || e[80] !== de ? (ue = pi(h, de), e[79] = h, e[80] = de, e[81] = ue) : ue = e[81];
  const pe = t.fontSizePx,
    me = t.gutterFontSizePx,
    fe = t.lineHeightPx,
    be = t.stylexStyles;
  let ge;
  if (e[82] !== c || e[83] !== M || e[84] !== P || e[85] !== A || e[86] !== O || e[87] !== U.enabled || e[88] !== U.lineInteractionForEntry || e[89] !== o || e[90] !== X || e[91] !== u || e[92] !== a || e[93] !== l || e[94] !== r || e[95] !== $) {
    let Te;
    e[97] !== c || e[98] !== M || e[99] !== P || e[100] !== A || e[101] !== U.enabled || e[102] !== U.lineInteractionForEntry || e[103] !== o || e[104] !== X || e[105] !== u || e[106] !== a || e[107] !== l || e[108] !== r || e[109] !== $ ? (Te = Ce => qS(Agi, {
      entry: Ce,
      visibleLineTokens: r,
      asyncLineTokens: X,
      precomputedLineTokens: o,
      showLineNumbers: a,
      showPlusMinus: l,
      coloredLineNumbers: c,
      showAccentStrip: u,
      onExpandUp: A,
      onExpandDown: P,
      onExpandAll: M,
      lineInteraction: U.enabled ? U.lineInteractionForEntry : void 0,
      wrapLayout: $
    }, Ce.key), e[97] = c, e[98] = M, e[99] = P, e[100] = A, e[101] = U.enabled, e[102] = U.lineInteractionForEntry, e[103] = o, e[104] = X, e[105] = u, e[106] = a, e[107] = l, e[108] = r, e[109] = $, e[110] = Te) : Te = e[110], ge = O.map(Te), e[82] = c, e[83] = M, e[84] = P, e[85] = A, e[86] = O, e[87] = U.enabled, e[88] = U.lineInteractionForEntry, e[89] = o, e[90] = X, e[91] = u, e[92] = a, e[93] = l, e[94] = r, e[95] = $, e[96] = ge;
  } else ge = e[96];
  let _e;
  e[111] !== U.overlaySelectionActions || e[112] !== se ? (_e = se(U.overlaySelectionActions), e[111] = U.overlaySelectionActions, e[112] = se, e[113] = _e) : _e = e[113];
  let Ee;
  e[114] !== H || e[115] !== re || e[116] !== t.fontSizePx || e[117] !== t.gutterFontSizePx || e[118] !== t.lineHeightPx || e[119] !== t.stylexStyles || e[120] !== ce || e[121] !== f || e[122] !== p || e[123] !== ue || e[124] !== ge || e[125] !== _e || e[126] !== d || e[127] !== g ? (Ee = X8(eBr, {
    className: ue,
    style: p,
    fontSizePx: pe,
    gutterFontSizePx: me,
    lineHeightPx: fe,
    showScrollbar: f,
    tabSize: d,
    wordWrap: g,
    stylexStyles: be,
    scrollableRef: ce,
    contentClassName: re,
    children: [H, ge, _e]
  }), e[114] = H, e[115] = re, e[116] = t.fontSizePx, e[117] = t.gutterFontSizePx, e[118] = t.lineHeightPx, e[119] = t.stylexStyles, e[120] = ce, e[121] = f, e[122] = p, e[123] = ue, e[124] = ge, e[125] = _e, e[126] = d, e[127] = g, e[128] = Ee) : Ee = e[128];
  let ye;
  return e[129] !== Ee || e[130] !== k ? (ye = k(Ee), e[129] = Ee, e[130] = k, e[131] = ye) : ye = e[131], ye;
}
function tZ1(t) {
  return {
    ...t,
    highlighted: !1
  };
}
function nZ1(t) {
  return {
    ...t,
    highlighted: !1
  };
}