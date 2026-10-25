function AEa(t) {
  const e = vwe(193),
    {
      command: n,
      output: i,
      loading: r,
      defaultExpanded: s,
      callId: o,
      startedAtMs: a,
      approval: l,
      description: c,
      commandSummary: u,
      approvalKeybindingRunLabel: d,
      approvalKeybindingAllowlistLabel: h,
      approvalReason: p,
      shellBubbleId: f,
      running: g,
      onStopRunning: _,
      compact: b,
      onExpand: y,
      allowlistMenu: S,
      onOpenExternalTerminal: k,
      handleRef: w,
      children: T
    } = t,
    I = r === void 0 ? !1 : r,
    A = s === void 0 ? !1 : s,
    P = b === void 0 ? !1 : b,
    M = S === void 0 ? !1 : S,
    {
      copyToClipboard: N,
      stopShellCommand: O
    } = VI(),
    U = J8r(),
    j = gEa(o ?? "", l),
    $ = M;
  j?.menuSections;
  let H;
  e[0] !== U || e[1] !== $ || e[2] !== j?.menuSections ? (H = $ ? (j?.menuSections ?? (U ? fEa(U) : [])).filter(RpS) : j?.menuSections ?? (U ? fEa(U) : []), e[0] = U, e[1] = $, e[2] = j?.menuSections, e[3] = H) : H = e[3];
  const W = H,
    z = l?.status === "pending",
    K = z,
    G = l?.status === "skipped" || l?.status === "rejected" || l?.status === "cancelled";
  let Y;
  e[4] !== i ? (Y = GhS(i).trim(), e[4] = i, e[5] = Y) : Y = e[5];
  const Q = Y,
    X = Q.length > 0;
  let ee;
  e[6] !== Q ? (ee = TpS({
    text: Q,
    maxLines: mup,
    maxChars: fup
  }), e[6] = Q, e[7] = ee) : ee = e[7];
  const te = ee,
    [ie, re] = b0n(!1);
  let se;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (se = ha => {
    if (ha === null) {
      re(!1);
      return;
    }
    const Jo = new ResizeObserver(() => {
      const Ol = ha.parentElement;
      re(Ol !== null && Ol.scrollHeight > Ol.clientHeight + 1);
    });
    return Jo.observe(ha), () => {
      Jo.disconnect();
    };
  }, e[8] = se) : se = e[8];
  const oe = se,
    le = te.hasHiddenContent || ie;
  let ce;
  e[9] !== n || e[10] !== X || e[11] !== K ? (ce = !K && (X || n.trim().length > 0), e[9] = n, e[10] = X, e[11] = K, e[12] = ce) : ce = e[12];
  const ae = ce,
    [de, ue] = $he(A),
    pe = K || de;
  l?.allowlistCandidates;
  const me = l?.allowlistCandidates;
  let fe;
  e[13] !== me ? (fe = iB1(me), e[13] = me, e[14] = fe) : fe = e[14];
  const be = fe;
  let ge;
  e[15] !== l?.allowlistCandidates || e[16] !== l?.suggestedAllowlistEntryIds ? (ge = () => {
    const ha = eB1(l?.allowlistCandidates),
      Jo = l?.suggestedAllowlistEntryIds;
    return Jo && Jo.length > 0 ? {
      options: ha.options,
      defaultSelectedOptionIds: Jo
    } : ha;
  }, e[15] = l?.allowlistCandidates, e[16] = l?.suggestedAllowlistEntryIds, e[17] = ge) : ge = e[17], l?.allowlistCandidates, l?.suggestedAllowlistEntryIds;
  let _e;
  e[18] !== ge ? (_e = ge(), e[18] = ge, e[19] = _e) : _e = e[19];
  const {
    options: Ee,
    defaultSelectedOptionIds: ye
  } = _e;
  let Te;
  e[20] !== ye ? (Te = () => ye, e[20] = ye, e[21] = Te) : Te = e[21];
  const [Ce, De] = b0n(Te);
  let Re, Me;
  e[22] !== ye ? (Re = () => {
    De(ye);
  }, Me = [ye], e[22] = ye, e[23] = Re, e[24] = Me) : (Re = e[23], Me = e[24]), ppS(Re, Me);
  const Fe = !!($ && Ee.length > 1 && (j?.addToAllowlist || z && U && (U.autorunMode === t0.USE_ALLOWLIST || U.autorunMode === t0.SMART_AUTO)));
  let we;
  e[25] !== Ce ? (we = new Set(Ce), e[25] = Ce, e[26] = we) : we = e[26];
  const $e = we;
  let Le;
  e: {
    if (Ce.length !== ye.length) {
      Le = !0;
      break e;
    }
    let ha;
    if (e[27] !== ye || e[28] !== Ce) {
      let Jo;
      e[30] !== ye ? (Jo = Ol => !ye.includes(Ol), e[30] = ye, e[31] = Jo) : Jo = e[31], ha = Ce.some(Jo), e[27] = ye, e[28] = Ce, e[29] = ha;
    } else ha = e[29];
    Le = ha;
  }
  const qe = Le;
  let Ue;
  e[32] !== Ee || e[33] !== ye ? (Ue = rB1(Ee, ye), e[32] = Ee, e[33] = ye, e[34] = Ue) : Ue = e[34];
  const Pe = Ue;
  let Oe;
  e[35] !== Ee || e[36] !== l?.allowlistCandidates || e[37] !== ye ? (Oe = () => {
    const ha = new Set(ye),
      Jo = Ee.filter(Ol => ha.has(Ol.id)).map(ApS);
    return Jo.length > 0 ? dcp(Jo) : dcp(l?.allowlistCandidates?.map(xpS));
  }, e[35] = Ee, e[36] = l?.allowlistCandidates, e[37] = ye, e[38] = Oe) : Oe = e[38], l?.allowlistCandidates;
  let Je;
  e[39] !== Oe ? (Je = Oe(), e[39] = Oe, e[40] = Je) : Je = e[40];
  const it = Je,
    rt = it?.fullLabel ?? Pe ?? be,
    Ke = Fe && qe ? "Always Run Selected" : rt;
  let nt;
  e[41] !== z ? (nt = {
    enabled: z
  }, e[41] = z, e[42] = nt) : nt = e[42];
  const {
    ref: ze,
    width: ct
  } = kHt(nt);
  let ht;
  e[43] !== z ? (ht = {
    enabled: z
  }, e[43] = z, e[44] = ht) : ht = e[44];
  const {
      ref: xe,
      width: lt
    } = kHt(ht),
    He = z && lt > 0 && lt < vup,
    Ne = z && lt > 0 && lt < _up,
    tt = lt === 0 || lt >= bup;
  let ot;
  if (e[45] !== Ee) {
    const ha = new Map();
    for (const Jo of Ee) {
      const Ol = ha.get(Jo.commandName) ?? [];
      Ol.push(Jo), ha.set(Jo.commandName, Ol);
    }
    ot = [...ha.entries()], e[45] = Ee, e[46] = ot;
  } else ot = e[46];
  const gt = ot,
    pt = !!Fe,
    mt = l?.allowlistCandidates,
    bt = Ne ? void 0 : h;
  let It;
  e[47] !== Ee || e[48] !== ye || e[49] !== $e || e[50] !== pt || e[51] !== mt || e[52] !== bt ? (It = {
    allowlistOptions: Ee,
    defaultSelectedOptionIds: ye,
    selectedAllowlistIdSet: $e,
    hasAllowlistDropdown: pt,
    allowlistCandidates: mt,
    keybindingLabel: bt
  }, e[47] = Ee, e[48] = ye, e[49] = $e, e[50] = pt, e[51] = mt, e[52] = bt, e[53] = It) : It = e[53];
  const {
    allowlistDisplayIndentById: Et,
    allowlistButtonTooltip: Tt
  } = ZhS(It);
  let Gt;
  e[54] !== U || e[55] !== o || e[56] !== z || e[57] !== j ? (Gt = () => {
    if (j) {
      j.run();
      return;
    }
    z && o && U?.onApprovalDecision(o, "run");
  }, e[54] = U, e[55] = o, e[56] = z, e[57] = j, e[58] = Gt) : Gt = e[58];
  const jt = Gt;
  let Ft;
  e[59] !== U || e[60] !== o || e[61] !== z || e[62] !== j ? (Ft = () => {
    if (j) {
      j.skip();
      return;
    }
    z && o && U?.onApprovalDecision(o, "skip");
  }, e[59] = U, e[60] = o, e[61] = z, e[62] = j, e[63] = Ft) : Ft = e[63];
  const Wt = Ft;
  let nn;
  e[64] !== U || e[65] !== o || e[66] !== z || e[67] !== j ? (nn = ha => {
    if (j?.addToAllowlist) {
      j.addToAllowlist(ha);
      return;
    }
    !z || !o || !U || U.autorunMode !== t0.USE_ALLOWLIST && U.autorunMode !== t0.SMART_AUTO || (U.onAddToAllowlist(o, ha), U.onApprovalDecision(o, "allowlist"));
  }, e[64] = U, e[65] = o, e[66] = z, e[67] = j, e[68] = nn) : nn = e[68];
  const tn = nn;
  let gn;
  e[69] !== l?.allowlistCandidates || e[70] !== ye || e[71] !== Fe || e[72] !== Ce ? (gn = () => Fe ? Ce : ye.length > 0 ? ye : l?.allowlistCandidates?.map(IpS) ?? [], e[69] = l?.allowlistCandidates, e[70] = ye, e[71] = Fe, e[72] = Ce, e[73] = gn) : gn = e[73], l?.allowlistCandidates;
  const Tn = gn;
  let In;
  e[74] !== Tn || e[75] !== tn ? (In = () => {
    tn(Tn());
  }, e[74] = Tn, e[75] = tn, e[76] = In) : In = e[76];
  const en = In;
  let wn;
  e[77] !== Ee ? (wn = ha => {
    De(Jo => nB1({
      currentIds: Jo,
      candidateId: ha,
      options: Ee
    }));
  }, e[77] = Ee, e[78] = wn) : wn = e[78];
  const fn = wn;
  let xn;
  e[79] !== n || e[80] !== N ? (xn = () => {
    N ? N(n) : typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText(n).catch(EpS);
  }, e[79] = n, e[80] = N, e[81] = xn) : xn = e[81];
  const di = xn;
  let Vn;
  e[82] !== K || e[83] !== y || e[84] !== ue || e[85] !== de ? (Vn = () => {
    if (K) return;
    const ha = !de;
    ue(ha), ha && y?.();
  }, e[82] = K, e[83] = y, e[84] = ue, e[85] = de, e[86] = Vn) : Vn = e[86];
  const Ti = Vn;
  let hi;
  e[87] !== y || e[88] !== ue ? (hi = ha => {
    ue(ha), ha && y?.();
  }, e[87] = y, e[88] = ue, e[89] = hi) : hi = e[89];
  const Ai = hi,
    Ci = !!k;
  let un;
  e[90] !== k ? (un = () => {
    k?.();
  }, e[90] = k, e[91] = un) : un = e[91];
  const Ln = un,
    Jn = I && !K,
    Pi = U?.autorunMode === t0.ASK_EVERY_TIME,
    Mi = g !== void 0 ? g || Jn && !Pi : Jn,
    $n = Pi && I && !K && g !== !0 && !X,
    Nn = Mi && !!(_ || f && O);
  let Gn;
  e[92] !== _ || e[93] !== f || e[94] !== O ? (Gn = ha => {
    if (ha.stopPropagation(), _) {
      _();
      return;
    }
    f && O && O(f);
  }, e[92] = _, e[93] = f, e[94] = O, e[95] = Gn) : Gn = e[95];
  const Ei = Gn;
  let Pn;
  e[96] !== _ || e[97] !== f || e[98] !== O ? (Pn = () => {
    if (_) {
      _();
      return;
    }
    f && O && O(f);
  }, e[96] = _, e[97] = f, e[98] = O, e[99] = Pn) : Pn = e[99];
  const An = Pn;
  let zn;
  e[100] !== K || e[101] !== W ? (zn = K ? [] : W, e[100] = K, e[101] = W, e[102] = zn) : zn = e[102];
  const kn = zn;
  let Di;
  e[103] !== U ? (Di = U?.availableAutorunModes.find(ha => M8r(ha, U.autorunMode, U.sandboxAutoRunSettingEnabled))?.label ?? "Autorun", e[103] = U, e[104] = Di) : Di = e[104];
  const on = Di,
    Xt = YhS();
  let vn;
  e[105] !== ae || e[106] !== K || e[107] !== Nn ? (vn = yr({
    rootClass: "ui-shell-tool-call",
    stylexStyles: wcp({
      pending: K,
      expandable: ae,
      withStop: Nn
    }),
    className: pi(K && "ui-shell-tool-call--pending", ae && "ui-shell-tool-call--expandable", Nn && "ui-shell-tool-call--with-stop")
  }), e[105] = ae, e[106] = K, e[107] = Nn, e[108] = vn) : vn = e[108];
  const Hn = vn.className;
  let Rn;
  e[109] === Symbol.for("react.memo_cache_sentinel") ? (Rn = yr({
    rootClass: "ui-shell-tool-call__summary",
    stylexStyles: Mcp()
  }), e[109] = Rn) : Rn = e[109];
  const Bn = Rn.className;
  let Hi;
  e[110] === Symbol.for("react.memo_cache_sentinel") ? (Hi = yr({
    rootClass: "ui-shell-tool-call__glass-stop",
    stylexStyles: sup(),
    className: "ui-icon-button"
  }), e[110] = Hi) : Hi = e[110];
  const vi = Hi.className;
  let nr;
  e[111] === Symbol.for("react.memo_cache_sentinel") ? (nr = yn(oup()), e[111] = nr) : nr = e[111];
  const $i = nr;
  let mi;
  e[112] !== u || e[113] !== c || e[114] !== Xt || e[115] !== K || e[116] !== I ? (mi = bpS({
    description: c,
    loading: I,
    isPending: K,
    commandSummary: u,
    inMutedScope: Xt
  }), e[112] = u, e[113] = c, e[114] = Xt, e[115] = K, e[116] = I, e[117] = mi) : mi = e[117];
  const {
      action: _r,
      details: rs
    } = mi,
    As = !!(j?.addToAllowlist || z && U && (U.autorunMode === t0.USE_ALLOWLIST || U.autorunMode === t0.SMART_AUTO) && (l?.allowlistCandidates?.length ?? 0) > 0);
  let Wr;
  e[118] !== pe || e[119] !== Ai ? (Wr = {
    expanded: pe,
    setExpanded: Ai
  }, e[118] = pe, e[119] = Ai, e[120] = Wr) : Wr = e[120];
  let Ji;
  e[121] !== Tn || e[122] !== tn ? (Ji = ha => tn(ha ?? Tn()), e[121] = Tn, e[122] = tn, e[123] = Ji) : Ji = e[123];
  let gs;
  e[124] !== jt || e[125] !== Wt || e[126] !== An || e[127] !== Wr || e[128] !== Ji || e[129] !== j ? (gs = {
    approval: j,
    disclosure: Wr,
    run: jt,
    skip: Wt,
    addToAllowlist: Ji,
    stop: An
  }, e[124] = jt, e[125] = Wt, e[126] = An, e[127] = Wr, e[128] = Ji, e[129] = j, e[130] = gs) : gs = e[130];
  const zs = gs;
  let Jr, mo;
  e[131] !== zs ? (Jr = () => zs, mo = [zs], e[131] = zs, e[132] = Jr, e[133] = mo) : (Jr = e[132], mo = e[133]), mpS(w, Jr, mo);
  const ml = !P || K,
    Pa = ml ? K || pe || X : pe;
  let Or;
  e[134] !== Tt || e[135] !== ze || e[136] !== ct || e[137] !== Et || e[138] !== be || e[139] !== l || e[140] !== h || e[141] !== d || e[142] !== p || e[143] !== xe || e[144] !== ae || e[145] !== As || e[146] !== ml || e[147] !== n || e[148] !== u || e[149] !== P || e[150] !== on || e[151] !== c || e[152] !== Q || e[153] !== rt || e[154] !== it || e[155] !== pe || e[156] !== gt || e[157] !== zs || e[158] !== fn || e[159] !== en || e[160] !== di || e[161] !== Ai || e[162] !== Ln || e[163] !== Ei || e[164] !== Ti || e[165] !== Fe || e[166] !== Pa || e[167] !== qe || e[168] !== X || e[169] !== kn || e[170] !== Ne || e[171] !== G || e[172] !== $n || e[173] !== K || e[174] !== _r || e[175] !== rs || e[176] !== I || e[177] !== W || e[178] !== te || e[179] !== le || e[180] !== Hn || e[181] !== $e || e[182] !== Ce || e[183] !== tt || e[184] !== Ci || e[185] !== Nn || e[186] !== Ke || e[187] !== a || e[188] !== He ? (Or = {
    command: n,
    description: c,
    commandSummary: u,
    loading: I,
    compact: P,
    cardChrome: ml,
    isPending: K,
    isDismissed: G,
    isGeneratingCommand: $n,
    approval: l,
    approvalReason: p,
    approvalKeybindingRunLabel: d,
    approvalKeybindingAllowlistLabel: h,
    startedAtMs: a,
    displayOutput: Q,
    hasOutput: X,
    outputPreview: te,
    outputPreviewMayOverflow: le,
    onOutputPreviewTextRef: oe,
    canExpandTerminalDetails: ae,
    expanded: pe,
    hasBodyContent: Pa,
    onToggle: Ti,
    onExpandChange: Ai,
    handle: zs,
    menuSections: W,
    headerMenuSections: kn,
    currentAutorunModeLabel: on,
    showOpenExternalTerminal: Ci,
    onOpenExternalTerminal: Ln,
    onCopy: di,
    showStopButton: Nn,
    onStopRunning: Ei,
    approvalRowRef: xe,
    allowlistButtonWrapperRef: ze,
    allowlistButtonWrapperWidth: ct,
    useCollapsedApprovalLayout: He,
    hideApprovalKeybindings: Ne,
    showAllowlistButton: tt,
    hasAllowlistDropdown: Fe,
    allowlistLabel: be,
    displayedAllowlistLabel: rt,
    displayedAllowlistLabelParts: it,
    hasCustomAllowlistSelection: qe,
    splitButtonLabel: Ke,
    selectedAllowlistIds: Ce,
    selectedAllowlistIdSet: $e,
    groupedAllowlistOptions: gt,
    allowlistDisplayIndentById: Et,
    allowlistButtonTooltip: Tt,
    onAddToAllowlist: en,
    onToggleAllowlistCandidate: fn,
    canRenderAllowlistAffordance: As,
    rootClassName: Hn,
    summaryClassName: Bn,
    glassStopClassName: vi,
    glassStopMarkAttrs: $i,
    lineAction: _r,
    lineDetails: rs
  }, e[134] = Tt, e[135] = ze, e[136] = ct, e[137] = Et, e[138] = be, e[139] = l, e[140] = h, e[141] = d, e[142] = p, e[143] = xe, e[144] = ae, e[145] = As, e[146] = ml, e[147] = n, e[148] = u, e[149] = P, e[150] = on, e[151] = c, e[152] = Q, e[153] = rt, e[154] = it, e[155] = pe, e[156] = gt, e[157] = zs, e[158] = fn, e[159] = en, e[160] = di, e[161] = Ai, e[162] = Ln, e[163] = Ei, e[164] = Ti, e[165] = Fe, e[166] = Pa, e[167] = qe, e[168] = X, e[169] = kn, e[170] = Ne, e[171] = G, e[172] = $n, e[173] = K, e[174] = _r, e[175] = rs, e[176] = I, e[177] = W, e[178] = te, e[179] = le, e[180] = Hn, e[181] = $e, e[182] = Ce, e[183] = tt, e[184] = Ci, e[185] = Nn, e[186] = Ke, e[187] = a, e[188] = He, e[189] = Or) : Or = e[189];
  const go = Or;
  let $s;
  return e[190] !== T || e[191] !== go ? ($s = Fg(LEa.Provider, {
    value: go,
    children: T
  }), e[190] = T, e[191] = go, e[192] = $s) : $s = e[192], $s;
}
function EpS() {}
function IpS(t) {
  return t.id;
}
function xpS(t) {
  return t.label;
}
function ApS(t) {
  return t.label;
}
function RpS(t) {
  return t.label !== "Add to allowlist" && t.label !== "Always run";
}
function lup() {
  const t = vwe(7),
    {
      glassStopClassName: e,
      glassStopMarkAttrs: n,
      onStopRunning: i
    } = Yvi("ShellToolCall.Header");
  let r;
  t[0] !== n.className || t[1] !== n.style ? (r = Fg("span", {
    className: n.className,
    style: n.style,
    "aria-hidden": !0
  }), t[0] = n.className, t[1] = n.style, t[2] = r) : r = t[2];
  let s;
  return t[3] !== e || t[4] !== i || t[5] !== r ? (s = Fg("button", {
    type: "button",
    className: e,
    "data-variant": "default",
    "data-size": "sm",
    "aria-label": "Stop command",
    onClick: i,
    children: r
  }), t[3] = e, t[4] = i, t[5] = r, t[6] = s) : s = t[6], s;
}
function REa(t) {
  const e = vwe(45),
    {
      summary: n
    } = t,
    i = Yvi("ShellToolCall.Header"),
    {
      commandSummary: r,
      description: s,
      expanded: o,
      headerMenuSections: a,
      loading: l,
      isPending: c,
      onCopy: u,
      onOpenExternalTerminal: d,
      showOpenExternalTerminal: h,
      showStopButton: p,
      summaryClassName: f
    } = i,
    g = n ?? r;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = yn(Rcp()), e[0] = _) : _ = e[0];
  const b = _.className;
  let y;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (y = yn(Icp()), e[1] = y) : y = e[1];
  const S = y.className;
  let k;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (k = Fg($t, {
    name: "terminal",
    size: "sm",
    className: yn(xcp()).className
  }), e[2] = k) : k = e[2];
  const w = o ? "chevron-down" : "chevron-right";
  let T;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (T = yn(Acp()), e[3] = T) : T = e[3];
  let I;
  e[4] !== w ? (I = Kz("span", {
    className: S,
    children: [k, Fg($t, {
      name: w,
      size: "sm",
      className: T.className
    })]
  }), e[4] = w, e[5] = I) : I = e[5];
  let A;
  e[6] !== c || e[7] !== l ? (A = yr({
    rootClass: "ui-shell-tool-call__description",
    stylexStyles: Pcp(),
    className: l && !c ? "ui-shell-tool-call__description--loading" : void 0
  }), e[6] = c, e[7] = l, e[8] = A) : A = e[8];
  let P;
  e[9] !== s || e[10] !== c || e[11] !== l ? (P = l && !c ? Fg(tGe, {
    color: "secondary",
    children: s ?? "Running command"
  }) : s ?? "Ran command", e[9] = s, e[10] = c, e[11] = l, e[12] = P) : P = e[12];
  let M;
  e[13] !== P || e[14] !== A.className ? (M = Fg("span", {
    className: A.className,
    children: P
  }), e[13] = P, e[14] = A.className, e[15] = M) : M = e[15];
  let N;
  e[16] !== g || e[17] !== f ? (N = g && Fg("span", {
    className: f,
    children: g
  }), e[16] = g, e[17] = f, e[18] = N) : N = e[18];
  let O;
  e[19] !== M || e[20] !== N || e[21] !== I ? (O = Kz("div", {
    className: b,
    children: [I, M, N]
  }), e[19] = M, e[20] = N, e[21] = I, e[22] = O) : O = e[22];
  let U;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (U = yn(Gcp()), e[23] = U) : U = e[23];
  const j = U.className;
  let $;
  e[24] !== p ? ($ = yn(qcp({
    withStop: p
  })), e[24] = p, e[25] = $) : $ = e[25];
  let H;
  e[26] !== $.className ? (H = Fg("span", {
    className: $.className
  }), e[26] = $.className, e[27] = H) : H = e[27];
  let W;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (W = yn(zcp()), e[28] = W) : W = e[28];
  let z;
  e[29] !== a || e[30] !== u || e[31] !== d || e[32] !== h ? (z = Fg(xEa, {
    menuSections: a,
    showOpenExternalTerminal: h,
    onOpenExternalTerminal: d,
    onCopy: u
  }), e[29] = a, e[30] = u, e[31] = d, e[32] = h, e[33] = z) : z = e[33];
  let K;
  e[34] !== p ? (K = p ? Fg(lup, {}) : null, e[34] = p, e[35] = K) : K = e[35];
  let G;
  e[36] !== z || e[37] !== K ? (G = Kz("div", {
    className: W.className,
    onClick: PpS,
    children: [z, K]
  }), e[36] = z, e[37] = K, e[38] = G) : G = e[38];
  let Y;
  e[39] !== H || e[40] !== G ? (Y = Kz("div", {
    className: j,
    "data-shell-tool-call-marker": "header-actions-anchor",
    children: [H, G]
  }), e[39] = H, e[40] = G, e[41] = Y) : Y = e[41];
  let Q;
  return e[42] !== O || e[43] !== Y ? (Q = Kz(cpS, {
    children: [O, Y]
  }), e[42] = O, e[43] = Y, e[44] = Q) : Q = e[44], Q;
}
function PpS(t) {
  return t.stopPropagation();
}
function cup() {
  const t = vwe(65),
    {
      cardChrome: e,
      command: n,
      displayOutput: i,
      expanded: r,
      hasOutput: s,
      isPending: o,
      loading: a,
      menuSections: l,
      onCopy: c,
      onExpandChange: u,
      onOpenExternalTerminal: d,
      onOutputPreviewTextRef: h,
      outputPreview: p,
      outputPreviewMayOverflow: f,
      canExpandTerminalDetails: g,
      showOpenExternalTerminal: _,
      showStopButton: b
    } = Yvi("ShellToolCall.Output");
  if (!e) {
    if (!r) return null;
    let A;
    t[0] !== o ? (A = yn(Tcp({
      pending: o
    })), t[0] = o, t[1] = A) : A = t[1];
    const P = A.className;
    let M;
    t[2] === Symbol.for("react.memo_cache_sentinel") ? (M = yn(Ucp()), t[2] = M) : M = t[2];
    let N;
    t[3] !== l || t[4] !== c || t[5] !== d || t[6] !== _ ? (N = Fg(xEa, {
      menuSections: l,
      showOpenExternalTerminal: _,
      onOpenExternalTerminal: d,
      onCopy: c
    }), t[3] = l, t[4] = c, t[5] = d, t[6] = _, t[7] = N) : N = t[7];
    let O;
    t[8] !== b ? (O = b ? Fg(lup, {}) : null, t[8] = b, t[9] = O) : O = t[9];
    let U;
    t[10] !== M.className || t[11] !== N || t[12] !== O ? (U = Kz("div", {
      className: M.className,
      children: [N, O]
    }), t[10] = M.className, t[11] = N, t[12] = O, t[13] = U) : U = t[13];
    const j = a ? i.length : void 0;
    let $;
    t[14] === Symbol.for("react.memo_cache_sentinel") ? ($ = yn(Fcp()), t[14] = $) : $ = t[14];
    const H = $.className;
    let W;
    t[15] === Symbol.for("react.memo_cache_sentinel") ? (W = yn(Bcp()), t[15] = W) : W = t[15];
    const z = b ? "with-stop" : "with-menu";
    let K;
    t[16] !== n || t[17] !== z ? (K = Fg(IEa, {
      command: n,
      padding: z
    }), t[16] = n, t[17] = z, t[18] = K) : K = t[18];
    let G;
    t[19] !== K || t[20] !== W.className ? (G = Fg("div", {
      className: W.className,
      children: K
    }), t[19] = K, t[20] = W.className, t[21] = G) : G = t[21];
    let Y;
    t[22] !== G || t[23] !== $.className ? (Y = Fg("div", {
      className: H,
      children: G
    }), t[22] = G, t[23] = $.className, t[24] = Y) : Y = t[24];
    let Q;
    t[25] !== i || t[26] !== s ? (Q = s && Fg("pre", {
      className: yr({
        rootClass: "ui-shell-tool-call__output",
        stylexStyles: wEa()
      }).className,
      children: i
    }), t[25] = i, t[26] = s, t[27] = Q) : Q = t[27];
    let X;
    t[28] !== a || t[29] !== Y || t[30] !== Q || t[31] !== j ? (X = Kz(Uf, {
      direction: "vertical",
      scrollbarVisibility: "hover",
      allowScrollChaining: !0,
      autoScrollToBottom: a,
      scrollTrigger: j,
      maxHeight: gup,
      children: [Y, Q]
    }), t[28] = a, t[29] = Y, t[30] = Q, t[31] = j, t[32] = X) : X = t[32];
    let ee;
    return t[33] !== A.className || t[34] !== X || t[35] !== U ? (ee = Kz("div", {
      className: P,
      children: [U, X]
    }), t[33] = A.className, t[34] = X, t[35] = U, t[36] = ee) : ee = t[36], ee;
  }
  if (o) {
    let A;
    return t[37] !== n ? (A = Fg(IEa, {
      command: n,
      padding: "none"
    }), t[37] = n, t[38] = A) : A = t[38], A;
  }
  if (r) {
    const A = a ? i.length : void 0;
    let P;
    t[39] === Symbol.for("react.memo_cache_sentinel") ? (P = yn(Wcp()), t[39] = P) : P = t[39];
    let M;
    t[40] !== n ? (M = Fg(IEa, {
      command: n
    }), t[40] = n, t[41] = M) : M = t[41];
    let N;
    t[42] !== i || t[43] !== s ? (N = s && Fg("pre", {
      className: yr({
        rootClass: "ui-shell-tool-call__output",
        stylexStyles: wEa()
      }).className,
      children: i
    }), t[42] = i, t[43] = s, t[44] = N) : N = t[44];
    let O;
    return t[45] !== a || t[46] !== A || t[47] !== P.className || t[48] !== M || t[49] !== N ? (O = Kz(Uf, {
      direction: "vertical",
      scrollbarVisibility: "hover",
      allowScrollChaining: !0,
      autoScrollToBottom: a,
      scrollTrigger: A,
      className: P.className,
      children: [M, N]
    }), t[45] = a, t[46] = A, t[47] = P.className, t[48] = M, t[49] = N, t[50] = O) : O = t[50], O;
  }
  if (!s) return null;
  let y;
  t[51] !== g || t[52] !== f ? (y = yr({
    rootClass: "ui-shell-tool-call__output-preview",
    stylexStyles: $cp({
      clickable: g,
      topFade: f
    }),
    className: pi(g && "ui-shell-tool-call__output-preview--clickable", f && "ui-shell-tool-call__output-preview--top-fade")
  }), t[51] = g, t[52] = f, t[53] = y) : y = t[53];
  const S = y.className;
  let k;
  t[54] !== u ? (k = () => {
    u(!0);
  }, t[54] = u, t[55] = k) : k = t[55];
  let w;
  t[56] === Symbol.for("react.memo_cache_sentinel") ? (w = yr({
    rootClass: "ui-shell-tool-call__output",
    stylexStyles: Hcp(),
    className: "ui-shell-tool-call__output-preview-text"
  }), t[56] = w) : w = t[56];
  let T;
  t[57] !== h || t[58] !== p.text || t[59] !== w.className ? (T = Fg("span", {
    ref: h,
    className: w.className,
    children: p.text
  }), t[57] = h, t[58] = p.text, t[59] = w.className, t[60] = T) : T = t[60];
  let I;
  return t[61] !== y.className || t[62] !== k || t[63] !== T ? (I = Fg("button", {
    type: "button",
    className: S,
    "aria-label": "Show full command output",
    onClick: k,
    children: T
  }), t[61] = y.className, t[62] = k, t[63] = T, t[64] = I) : I = t[64], I;
}
function PEa(t) {
  const e = vwe(55),
    {
      runKeybinding: n,
      allowlistKeybinding: i
    } = t,
    [r, s] = b0n(!1),
    o = Yvi("ShellToolCall.ApprovalRow"),
    {
      allowlistButtonTooltip: a,
      allowlistButtonWrapperRef: l,
      allowlistButtonWrapperWidth: c,
      allowlistDisplayIndentById: u,
      allowlistLabel: d,
      approvalRowRef: h,
      canRenderAllowlistAffordance: p,
      currentAutorunModeLabel: f,
      displayedAllowlistLabel: g,
      displayedAllowlistLabelParts: _,
      groupedAllowlistOptions: b,
      handle: y,
      hasAllowlistDropdown: S,
      hasCustomAllowlistSelection: k,
      hideApprovalKeybindings: w,
      isPending: T,
      menuSections: I,
      onAddToAllowlist: A,
      onCopy: P,
      onOpenExternalTerminal: M,
      onToggleAllowlistCandidate: N,
      selectedAllowlistIdSet: O,
      selectedAllowlistIds: U,
      showAllowlistButton: j,
      showOpenExternalTerminal: $,
      splitButtonLabel: H,
      useCollapsedApprovalLayout: W
    } = o;
  if (!T) return null;
  const z = n ?? o.approvalKeybindingRunLabel,
    K = i ?? o.approvalKeybindingAllowlistLabel,
    G = p && j && !!d;
  let Y;
  e[0] !== W ? (Y = yn(Vcp({
    collapsed: W
  })), e[0] = W, e[1] = Y) : Y = e[1];
  const Q = Y.className,
    X = W ? "collapsed" : "default";
  let ee;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (ee = yn(Kcp()), e[2] = ee) : ee = e[2];
  let te;
  e[3] !== f || e[4] !== I || e[5] !== P || e[6] !== M || e[7] !== $ ? (te = Fg(xEa, {
    triggerLabel: f,
    menuSections: I,
    includeCommandActions: !1,
    showOpenExternalTerminal: $,
    onOpenExternalTerminal: M,
    onCopy: P
  }), e[3] = f, e[4] = I, e[5] = P, e[6] = M, e[7] = $, e[8] = te) : te = e[8];
  let ie;
  e[9] !== ee.className || e[10] !== te ? (ie = Fg("div", {
    className: ee.className,
    onClick: MpS,
    children: te
  }), e[9] = ee.className, e[10] = te, e[11] = ie) : ie = e[11];
  let re;
  e[12] !== G || e[13] !== W ? (re = yn(Zcp({
    collapsed: W,
    squeezable: G
  })), e[12] = G, e[13] = W, e[14] = re) : re = e[14];
  const se = re.className;
  let oe;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (oe = yr({
    rootClass: "ui-shell-tool-call__skip-btn",
    stylexStyles: Qcp()
  }), e[15] = oe) : oe = e[15];
  let le;
  e[16] !== y.skip || e[17] !== oe.className ? (le = Fg(Fn, {
    variant: "text",
    size: "sm",
    className: oe.className,
    onClick: y.skip,
    children: "Skip"
  }), e[16] = y.skip, e[17] = oe.className, e[18] = le) : le = e[18];
  let ce;
  e[19] !== G || e[20] !== a || e[21] !== l || e[22] !== c || e[23] !== u || e[24] !== K || e[25] !== r || e[26] !== g || e[27] !== _ || e[28] !== b || e[29] !== S || e[30] !== k || e[31] !== w || e[32] !== A || e[33] !== N || e[34] !== O || e[35] !== U || e[36] !== H || e[37] !== W ? (ce = G && (S ? Kz(mn, {
    open: r,
    onOpenChange: s,
    children: [Kz(rUr, {
      "aria-label": "Allowlist actions",
      variant: "secondary",
      size: "sm",
      rootStyle: Ev.allowlistButtonGroup,
      children: [Fg(vB, {
        "aria-label": "Allowlist details",
        content: Fg("div", {
          className: yn(EEa()).className,
          children: a
        }),
        maxHeight: "calc(100vh - 24px)",
        openDelay: 0,
        sameAxisOnly: !0,
        scrollbarVisibility: "hover",
        surfaceStyle: Ev.allowlistPreviewSurface,
        width: "max-content",
        children: Fg("span", {
          ref: l,
          className: yr({
            rootClass: "ui-shell-tool-call__allowlist-button-wrapper",
            stylexStyles: CEa()
          }).className,
          children: Fg(Fn, {
            onClick: A,
            disabled: U.length === 0,
            kbs: w ? void 0 : K ?? "\u21E7\u23CE",
            className: yr({
              rootClass: "ui-shell-tool-call__allowlist-button",
              stylexStyles: TEa()
            }).className,
            children: W ? "Always Run" : k || _ === null ? H : Fg(aup, {
              labelParts: _,
              maxWidth: c > 0 ? c : void 0
            })
          })
        })
      }), Fg(mn.Trigger, {
        children: Fg(Fn, {
          "aria-label": "Choose allowlist entries",
          children: Fg($t, {
            name: "chevron-down",
            size: "xs"
          })
        })
      })]
    }), Fg(mn.Content, {
      "aria-label": "Choose allowlist entries",
      maxHeight: 320,
      tooltipPlacement: "left-start",
      footer: Fg(wpS, {
        disabled: U.length === 0,
        onAction: () => {
          A(), s(!1);
        }
      }),
      children: b.map(be => {
        const [ge, _e] = be;
        return Fg(mn.Section, {
          children: _e.map(Ee => Fg(mn.CheckboxItem, {
            checked: O.has(Ee.id),
            onChange: () => N(Ee.id),
            label: Ee.label,
            tooltip: Ee.label,
            tooltipOpenDelay: 300,
            tooltipSurface: "wide",
            children: Kz("span", {
              className: yr({
                rootClass: "ui-shell-tool-call__allowlist-menu-row",
                stylexStyles: tup()
              }).className,
              children: [(u.get(Ee.id) ?? 0) > 0 ? Fg("span", {
                "aria-hidden": !0,
                className: yr({
                  rootClass: "ui-shell-tool-call__allowlist-menu-indent",
                  stylexStyles: nup()
                }).className,
                style: {
                  width: `${(u.get(Ee.id) ?? 0) * 16}px`
                }
              }) : null, Fg("span", {
                className: yr({
                  rootClass: "ui-shell-tool-call__allowlist-menu-label",
                  stylexStyles: iup()
                }).className,
                children: sB1(Ee.label)
              })]
            })
          }, Ee.id))
        }, ge);
      })
    })]
  }) : Fg(vB, {
    "aria-label": "Allowlist details",
    content: Fg("div", {
      className: yn(EEa()).className,
      children: a
    }),
    maxHeight: "calc(100vh - 24px)",
    openDelay: 0,
    sameAxisOnly: !0,
    scrollbarVisibility: "hover",
    surfaceStyle: Ev.allowlistPreviewSurface,
    width: "max-content",
    children: Fg("span", {
      ref: l,
      className: yr({
        rootClass: "ui-shell-tool-call__allowlist-button-wrapper",
        stylexStyles: CEa()
      }).className,
      children: Fg(Fn, {
        variant: "secondary",
        size: "sm",
        onClick: A,
        kbs: w ? void 0 : K ?? "\u21E7\u23CE",
        className: yn(TEa()).className,
        children: W ? "Always Run" : _ === null ? g : Fg(aup, {
          labelParts: _,
          maxWidth: c > 0 ? c : void 0
        })
      })
    })
  })), e[19] = G, e[20] = a, e[21] = l, e[22] = c, e[23] = u, e[24] = K, e[25] = r, e[26] = g, e[27] = _, e[28] = b, e[29] = S, e[30] = k, e[31] = w, e[32] = A, e[33] = N, e[34] = O, e[35] = U, e[36] = H, e[37] = W, e[38] = ce) : ce = e[38];
  const ae = y.run,
    de = w ? void 0 : z ?? "\u23CE";
  let ue;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (ue = yr({
    rootClass: "ui-shell-tool-call__run-btn",
    stylexStyles: eup({
      primary: !0
    })
  }), e[39] = ue) : ue = e[39];
  let pe;
  e[40] !== y.run || e[41] !== de || e[42] !== ue.className ? (pe = Fg(Fn, {
    variant: "primary",
    size: "sm",
    onClick: ae,
    kbs: de,
    className: ue.className,
    rootStyle: Ev.ctaActionLabel,
    children: "Run"
  }), e[40] = y.run, e[41] = de, e[42] = ue.className, e[43] = pe) : pe = e[43];
  let me;
  e[44] !== le || e[45] !== ce || e[46] !== pe || e[47] !== re.className ? (me = Kz("div", {
    className: se,
    children: [le, ce, pe]
  }), e[44] = le, e[45] = ce, e[46] = pe, e[47] = re.className, e[48] = me) : me = e[48];
  let fe;
  return e[49] !== h || e[50] !== Y.className || e[51] !== me || e[52] !== X || e[53] !== ie ? (fe = Kz("div", {
    ref: h,
    className: Q,
    "data-layout": X,
    children: [ie, me]
  }), e[49] = h, e[50] = Y.className, e[51] = me, e[52] = X, e[53] = ie, e[54] = fe) : fe = e[54], fe;
}
function MpS(t) {
  return t.stopPropagation();
}
function MEa() {
  return null;
}
function DEa(t) {
  return null;
}
function NEa(t) {
  return null;
}
function DpS(t) {
  const e = {
      header: null,
      body: [],
      allowlistMenu: !1,
      backgroundNudge: null,
      openInTerminal: null
    },
    n = (i, r) => {
      for (const s of fpS.toArray(i)) {
        if (!gpS(s)) {
          r || e.body.push(s);
          continue;
        }
        if (s.type === REa) {
          e.header = s;
          continue;
        }
        if (s.type === MEa) {
          e.allowlistMenu = !0;
          continue;
        }
        if (s.type === DEa) {
          e.backgroundNudge = s.props;
          continue;
        }
        if (s.type === NEa) {
          e.openInTerminal = s.props;
          continue;
        }
        s.type === PEa && n(s.props.children, !0), r || e.body.push(s);
      }
    };
  return n(t, !1), e;
}