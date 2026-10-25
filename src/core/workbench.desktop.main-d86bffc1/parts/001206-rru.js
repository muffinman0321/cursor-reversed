function rru(e) {
  const t = Mde(193),
    {
      command: n,
      output: i,
      loading: r,
      defaultExpanded: s,
      callId: o,
      startedAtMs: a,
      approval: c,
      description: l,
      commandSummary: u,
      approvalKeybindingRunLabel: h,
      approvalKeybindingAllowlistLabel: p,
      approvalReason: g,
      shellBubbleId: f,
      running: v,
      onStopRunning: b,
      compact: y,
      onExpand: w,
      allowlistMenu: E,
      onOpenExternalTerminal: x,
      handleRef: A,
      children: M
    } = e,
    D = r === void 0 ? !1 : r,
    L = s === void 0 ? !1 : s,
    O = y === void 0 ? !1 : y,
    F = E === void 0 ? !1 : E,
    {
      copyToClipboard: H,
      stopShellCommand: B
    } = HE(),
    G = gOs(),
    j = Viu(o ?? "", c),
    q = F;
  j?.menuSections;
  let z;
  t[0] !== G || t[1] !== q || t[2] !== j?.menuSections ? (z = q ? (j?.menuSections ?? (G ? jiu(G) : [])).filter(TZf) : j?.menuSections ?? (G ? jiu(G) : []), t[0] = G, t[1] = q, t[2] = j?.menuSections, t[3] = z) : z = t[3];
  const Y = z,
    Z = c?.status === "pending",
    X = Z,
    K = c?.status === "skipped" || c?.status === "rejected" || c?.status === "cancelled";
  let Q;
  t[4] !== i ? (Q = eXf(i).trim(), t[4] = i, t[5] = Q) : Q = t[5];
  const te = Q,
    ee = te.length > 0;
  let ne;
  t[6] !== te ? (ne = yZf({
    text: te,
    maxLines: mru,
    maxChars: gru
  }), t[6] = te, t[7] = ne) : ne = t[7];
  const oe = ne,
    [ce, le] = i7t(!1);
  let ue;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (ue = Mh => {
    if (Mh === null) {
      le(!1);
      return;
    }
    const sh = new ResizeObserver(() => {
      const Xv = Mh.parentElement;
      le(Xv !== null && Xv.scrollHeight > Xv.clientHeight + 1);
    });
    return sh.observe(Mh), () => {
      sh.disconnect();
    };
  }, t[8] = ue) : ue = t[8];
  const de = ue,
    pe = oe.hasHiddenContent || ce;
  let fe;
  t[9] !== n || t[10] !== ee || t[11] !== X ? (fe = !X && (ee || n.trim().length > 0), t[9] = n, t[10] = ee, t[11] = X, t[12] = fe) : fe = t[12];
  const me = fe,
    [Ce, ye] = Kse(L),
    ke = X || Ce;
  c?.allowlistCandidates;
  const Re = c?.allowlistCandidates;
  let Ne;
  t[13] !== Re ? (Ne = sTf(Re), t[13] = Re, t[14] = Ne) : Ne = t[14];
  const Ke = Ne;
  let qe;
  t[15] !== c?.allowlistCandidates || t[16] !== c?.suggestedAllowlistEntryIds ? (qe = () => {
    const Mh = nTf(c?.allowlistCandidates),
      sh = c?.suggestedAllowlistEntryIds;
    return sh && sh.length > 0 ? {
      options: Mh.options,
      defaultSelectedOptionIds: sh
    } : Mh;
  }, t[15] = c?.allowlistCandidates, t[16] = c?.suggestedAllowlistEntryIds, t[17] = qe) : qe = t[17], c?.allowlistCandidates, c?.suggestedAllowlistEntryIds;
  let je;
  t[18] !== qe ? (je = qe(), t[18] = qe, t[19] = je) : je = t[19];
  const {
    options: it,
    defaultSelectedOptionIds: Ge
  } = je;
  let Xe;
  t[20] !== Ge ? (Xe = () => Ge, t[20] = Ge, t[21] = Xe) : Xe = t[21];
  const [Be, dt] = i7t(Xe);
  let et, Qe;
  t[22] !== Ge ? (et = () => {
    dt(Ge);
  }, Qe = [Ge], t[22] = Ge, t[23] = et, t[24] = Qe) : (et = t[23], Qe = t[24]), CXf(et, Qe);
  const lt = !!(q && it.length > 1 && (j?.addToAllowlist || Z && G && (G.autorunMode === _w.USE_ALLOWLIST || G.autorunMode === _w.SMART_AUTO)));
  let xe;
  t[25] !== Be ? (xe = new Set(Be), t[25] = Be, t[26] = xe) : xe = t[26];
  const rt = xe;
  let Ue;
  e: {
    if (Be.length !== Ge.length) {
      Ue = !0;
      break e;
    }
    let Mh;
    if (t[27] !== Ge || t[28] !== Be) {
      let sh;
      t[30] !== Ge ? (sh = Xv => !Ge.includes(Xv), t[30] = Ge, t[31] = sh) : sh = t[31], Mh = Be.some(sh), t[27] = Ge, t[28] = Be, t[29] = Mh;
    } else Mh = t[29];
    Ue = Mh;
  }
  const mt = Ue;
  let at;
  t[32] !== it || t[33] !== Ge ? (at = oTf(it, Ge), t[32] = it, t[33] = Ge, t[34] = at) : at = t[34];
  const Je = at;
  let ht;
  t[35] !== it || t[36] !== c?.allowlistCandidates || t[37] !== Ge ? (ht = () => {
    const Mh = new Set(Ge),
      sh = it.filter(Xv => Mh.has(Xv.id)).map(CZf);
    return sh.length > 0 ? Niu(sh) : Niu(c?.allowlistCandidates?.map(wZf));
  }, t[35] = it, t[36] = c?.allowlistCandidates, t[37] = Ge, t[38] = ht) : ht = t[38], c?.allowlistCandidates;
  let Ot;
  t[39] !== ht ? (Ot = ht(), t[39] = ht, t[40] = Ot) : Ot = t[40];
  const Tt = Ot,
    Wt = Tt?.fullLabel ?? Je ?? Ke,
    Ht = lt && mt ? "Always Run Selected" : Wt;
  let Pt;
  t[41] !== Z ? (Pt = {
    enabled: Z
  }, t[41] = Z, t[42] = Pt) : Pt = t[42];
  const {
    ref: Kt,
    width: gt
  } = f3i(Pt);
  let st;
  t[43] !== Z ? (st = {
    enabled: Z
  }, t[43] = Z, t[44] = st) : st = t[44];
  const {
      ref: tt,
      width: St
    } = f3i(st),
    kt = Z && St > 0 && St < vru,
    bt = Z && St > 0 && St < _ru,
    Bt = St === 0 || St >= bru;
  let Xt;
  if (t[45] !== it) {
    const Mh = new Map();
    for (const sh of it) {
      const Xv = Mh.get(sh.commandName) ?? [];
      Xv.push(sh), Mh.set(sh.commandName, Xv);
    }
    Xt = [...Mh.entries()], t[45] = it, t[46] = Xt;
  } else Xt = t[46];
  const tn = Xt,
    ln = !!lt,
    an = c?.allowlistCandidates,
    pn = bt ? void 0 : p;
  let In;
  t[47] !== it || t[48] !== Ge || t[49] !== rt || t[50] !== ln || t[51] !== an || t[52] !== pn ? (In = {
    allowlistOptions: it,
    defaultSelectedOptionIds: Ge,
    selectedAllowlistIdSet: rt,
    hasAllowlistDropdown: ln,
    allowlistCandidates: an,
    keybindingLabel: pn
  }, t[47] = it, t[48] = Ge, t[49] = rt, t[50] = ln, t[51] = an, t[52] = pn, t[53] = In) : In = t[53];
  const {
    allowlistDisplayIndentById: Nn,
    allowlistButtonTooltip: Ln
  } = cXf(In);
  let Ni;
  t[54] !== G || t[55] !== o || t[56] !== Z || t[57] !== j ? (Ni = () => {
    if (j) {
      j.run();
      return;
    }
    Z && o && G?.onApprovalDecision(o, "run");
  }, t[54] = G, t[55] = o, t[56] = Z, t[57] = j, t[58] = Ni) : Ni = t[58];
  const Hi = Ni;
  let Qn;
  t[59] !== G || t[60] !== o || t[61] !== Z || t[62] !== j ? (Qn = () => {
    if (j) {
      j.skip();
      return;
    }
    Z && o && G?.onApprovalDecision(o, "skip");
  }, t[59] = G, t[60] = o, t[61] = Z, t[62] = j, t[63] = Qn) : Qn = t[63];
  const Bn = Qn;
  let Ti;
  t[64] !== G || t[65] !== o || t[66] !== Z || t[67] !== j ? (Ti = Mh => {
    if (j?.addToAllowlist) {
      j.addToAllowlist(Mh);
      return;
    }
    !Z || !o || !G || G.autorunMode !== _w.USE_ALLOWLIST && G.autorunMode !== _w.SMART_AUTO || (G.onAddToAllowlist(o, Mh), G.onApprovalDecision(o, "allowlist"));
  }, t[64] = G, t[65] = o, t[66] = Z, t[67] = j, t[68] = Ti) : Ti = t[68];
  const cr = Ti;
  let _r;
  t[69] !== c?.allowlistCandidates || t[70] !== Ge || t[71] !== lt || t[72] !== Be ? (_r = () => lt ? Be : Ge.length > 0 ? Ge : c?.allowlistCandidates?.map(kZf) ?? [], t[69] = c?.allowlistCandidates, t[70] = Ge, t[71] = lt, t[72] = Be, t[73] = _r) : _r = t[73], c?.allowlistCandidates;
  const Qr = _r;
  let Dr;
  t[74] !== Qr || t[75] !== cr ? (Dr = () => {
    cr(Qr());
  }, t[74] = Qr, t[75] = cr, t[76] = Dr) : Dr = t[76];
  const si = Dr;
  let Pr;
  t[77] !== it ? (Pr = Mh => {
    dt(sh => rTf({
      currentIds: sh,
      candidateId: Mh,
      options: it
    }));
  }, t[77] = it, t[78] = Pr) : Pr = t[78];
  const Tr = Pr;
  let wr;
  t[79] !== n || t[80] !== H ? (wr = () => {
    H ? H(n) : typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText(n).catch(SZf);
  }, t[79] = n, t[80] = H, t[81] = wr) : wr = t[81];
  const gs = wr;
  let Er;
  t[82] !== X || t[83] !== w || t[84] !== ye || t[85] !== Ce ? (Er = () => {
    if (X) return;
    const Mh = !Ce;
    ye(Mh), Mh && w?.();
  }, t[82] = X, t[83] = w, t[84] = ye, t[85] = Ce, t[86] = Er) : Er = t[86];
  const so = Er;
  let ss;
  t[87] !== w || t[88] !== ye ? (ss = Mh => {
    ye(Mh), Mh && w?.();
  }, t[87] = w, t[88] = ye, t[89] = ss) : ss = t[89];
  const ra = ss,
    Vo = !!x;
  let li;
  t[90] !== x ? (li = () => {
    x?.();
  }, t[90] = x, t[91] = li) : li = t[91];
  const gr = li,
    es = D && !X,
    Ra = G?.autorunMode === _w.ASK_EVERY_TIME,
    _c = v !== void 0 ? v || es && !Ra : es,
    ji = Ra && D && !X && v !== !0 && !ee,
    hr = _c && !!(b || f && B);
  let Gi;
  t[92] !== b || t[93] !== f || t[94] !== B ? (Gi = Mh => {
    if (Mh.stopPropagation(), b) {
      b();
      return;
    }
    f && B && B(f);
  }, t[92] = b, t[93] = f, t[94] = B, t[95] = Gi) : Gi = t[95];
  const bs = Gi;
  let qo;
  t[96] !== b || t[97] !== f || t[98] !== B ? (qo = () => {
    if (b) {
      b();
      return;
    }
    f && B && B(f);
  }, t[96] = b, t[97] = f, t[98] = B, t[99] = qo) : qo = t[99];
  const Fa = qo;
  let ta;
  t[100] !== X || t[101] !== Y ? (ta = X ? [] : Y, t[100] = X, t[101] = Y, t[102] = ta) : ta = t[102];
  const Ss = ta;
  let la;
  t[103] !== G ? (la = G?.availableAutorunModes.find(Mh => $2s(Mh, G.autorunMode, G.sandboxAutoRunSettingEnabled))?.label ?? "Autorun", t[103] = G, t[104] = la) : la = t[104];
  const xn = la,
    An = sXf();
  let Jn;
  t[105] !== me || t[106] !== X || t[107] !== hr ? (Jn = qr({
    rootClass: "ui-shell-tool-call",
    stylexStyles: xXf({
      pending: X,
      expandable: me,
      withStop: hr
    }),
    className: ri(X && "ui-shell-tool-call--pending", me && "ui-shell-tool-call--expandable", hr && "ui-shell-tool-call--with-stop")
  }), t[105] = me, t[106] = X, t[107] = hr, t[108] = Jn) : Jn = t[108];
  const or = Jn.className;
  let $n;
  t[109] === Symbol.for("react.memo_cache_sentinel") ? ($n = qr({
    rootClass: "ui-shell-tool-call__summary",
    stylexStyles: FXf()
  }), t[109] = $n) : $n = t[109];
  const vi = $n.className;
  let no;
  t[110] === Symbol.for("react.memo_cache_sentinel") ? (no = qr({
    rootClass: "ui-shell-tool-call__glass-stop",
    stylexStyles: uZf(),
    className: "ui-icon-button"
  }), t[110] = no) : no = t[110];
  const oo = no.className;
  let jo;
  t[111] === Symbol.for("react.memo_cache_sentinel") ? (jo = Pn(dZf()), t[111] = jo) : jo = t[111];
  const qs = jo;
  let Ba;
  t[112] !== u || t[113] !== l || t[114] !== An || t[115] !== X || t[116] !== D ? (Ba = mZf({
    description: l,
    loading: D,
    isPending: X,
    commandSummary: u,
    inMutedScope: An
  }), t[112] = u, t[113] = l, t[114] = An, t[115] = X, t[116] = D, t[117] = Ba) : Ba = t[117];
  const {
      action: Fc,
      details: iu
    } = Ba,
    gh = !!(j?.addToAllowlist || Z && G && (G.autorunMode === _w.USE_ALLOWLIST || G.autorunMode === _w.SMART_AUTO) && (c?.allowlistCandidates?.length ?? 0) > 0);
  let Kp;
  t[118] !== ke || t[119] !== ra ? (Kp = {
    expanded: ke,
    setExpanded: ra
  }, t[118] = ke, t[119] = ra, t[120] = Kp) : Kp = t[120];
  let na;
  t[121] !== Qr || t[122] !== cr ? (na = Mh => cr(Mh ?? Qr()), t[121] = Qr, t[122] = cr, t[123] = na) : na = t[123];
  let Zc;
  t[124] !== Hi || t[125] !== Bn || t[126] !== Fa || t[127] !== Kp || t[128] !== na || t[129] !== j ? (Zc = {
    approval: j,
    disclosure: Kp,
    run: Hi,
    skip: Bn,
    addToAllowlist: na,
    stop: Fa
  }, t[124] = Hi, t[125] = Bn, t[126] = Fa, t[127] = Kp, t[128] = na, t[129] = j, t[130] = Zc) : Zc = t[130];
  const pl = Zc;
  let ia, Ll;
  t[131] !== pl ? (ia = () => pl, Ll = [pl], t[131] = pl, t[132] = ia, t[133] = Ll) : (ia = t[132], Ll = t[133]), TXf(A, ia, Ll);
  const om = !O || X,
    am = om ? X || ke || ee : ke;
  let Ro;
  t[134] !== Ln || t[135] !== Kt || t[136] !== gt || t[137] !== Nn || t[138] !== Ke || t[139] !== c || t[140] !== p || t[141] !== h || t[142] !== g || t[143] !== tt || t[144] !== me || t[145] !== gh || t[146] !== om || t[147] !== n || t[148] !== u || t[149] !== O || t[150] !== xn || t[151] !== l || t[152] !== te || t[153] !== Wt || t[154] !== Tt || t[155] !== ke || t[156] !== tn || t[157] !== pl || t[158] !== Tr || t[159] !== si || t[160] !== gs || t[161] !== ra || t[162] !== gr || t[163] !== bs || t[164] !== so || t[165] !== lt || t[166] !== am || t[167] !== mt || t[168] !== ee || t[169] !== Ss || t[170] !== bt || t[171] !== K || t[172] !== ji || t[173] !== X || t[174] !== Fc || t[175] !== iu || t[176] !== D || t[177] !== Y || t[178] !== oe || t[179] !== pe || t[180] !== or || t[181] !== rt || t[182] !== Be || t[183] !== Bt || t[184] !== Vo || t[185] !== hr || t[186] !== Ht || t[187] !== a || t[188] !== kt ? (Ro = {
    command: n,
    description: l,
    commandSummary: u,
    loading: D,
    compact: O,
    cardChrome: om,
    isPending: X,
    isDismissed: K,
    isGeneratingCommand: ji,
    approval: c,
    approvalReason: g,
    approvalKeybindingRunLabel: h,
    approvalKeybindingAllowlistLabel: p,
    startedAtMs: a,
    displayOutput: te,
    hasOutput: ee,
    outputPreview: oe,
    outputPreviewMayOverflow: pe,
    onOutputPreviewTextRef: de,
    canExpandTerminalDetails: me,
    expanded: ke,
    hasBodyContent: am,
    onToggle: so,
    onExpandChange: ra,
    handle: pl,
    menuSections: Y,
    headerMenuSections: Ss,
    currentAutorunModeLabel: xn,
    showOpenExternalTerminal: Vo,
    onOpenExternalTerminal: gr,
    onCopy: gs,
    showStopButton: hr,
    onStopRunning: bs,
    approvalRowRef: tt,
    allowlistButtonWrapperRef: Kt,
    allowlistButtonWrapperWidth: gt,
    useCollapsedApprovalLayout: kt,
    hideApprovalKeybindings: bt,
    showAllowlistButton: Bt,
    hasAllowlistDropdown: lt,
    allowlistLabel: Ke,
    displayedAllowlistLabel: Wt,
    displayedAllowlistLabelParts: Tt,
    hasCustomAllowlistSelection: mt,
    splitButtonLabel: Ht,
    selectedAllowlistIds: Be,
    selectedAllowlistIdSet: rt,
    groupedAllowlistOptions: tn,
    allowlistDisplayIndentById: Nn,
    allowlistButtonTooltip: Ln,
    onAddToAllowlist: si,
    onToggleAllowlistCandidate: Tr,
    canRenderAllowlistAffordance: gh,
    rootClassName: or,
    summaryClassName: vi,
    glassStopClassName: oo,
    glassStopMarkAttrs: qs,
    lineAction: Fc,
    lineDetails: iu
  }, t[134] = Ln, t[135] = Kt, t[136] = gt, t[137] = Nn, t[138] = Ke, t[139] = c, t[140] = p, t[141] = h, t[142] = g, t[143] = tt, t[144] = me, t[145] = gh, t[146] = om, t[147] = n, t[148] = u, t[149] = O, t[150] = xn, t[151] = l, t[152] = te, t[153] = Wt, t[154] = Tt, t[155] = ke, t[156] = tn, t[157] = pl, t[158] = Tr, t[159] = si, t[160] = gs, t[161] = ra, t[162] = gr, t[163] = bs, t[164] = so, t[165] = lt, t[166] = am, t[167] = mt, t[168] = ee, t[169] = Ss, t[170] = bt, t[171] = K, t[172] = ji, t[173] = X, t[174] = Fc, t[175] = iu, t[176] = D, t[177] = Y, t[178] = oe, t[179] = pe, t[180] = or, t[181] = rt, t[182] = Be, t[183] = Bt, t[184] = Vo, t[185] = hr, t[186] = Ht, t[187] = a, t[188] = kt, t[189] = Ro) : Ro = t[189];
  const zl = Ro;
  let th;
  return t[190] !== M || t[191] !== zl ? (th = xm(AOs.Provider, {
    value: zl,
    children: M
  }), t[190] = M, t[191] = zl, t[192] = th) : th = t[192], th;
}
function SZf() {}
function kZf(e) {
  return e.id;
}
function wZf(e) {
  return e.label;
}
function CZf(e) {
  return e.label;
}
function TZf(e) {
  return e.label !== "Add to allowlist" && e.label !== "Always run";
}
function sru() {
  const e = Mde(7),
    {
      glassStopClassName: t,
      glassStopMarkAttrs: n,
      onStopRunning: i
    } = $xn("ShellToolCall.Header");
  let r;
  e[0] !== n.className || e[1] !== n.style ? (r = xm("span", {
    className: n.className,
    style: n.style,
    "aria-hidden": !0
  }), e[0] = n.className, e[1] = n.style, e[2] = r) : r = e[2];
  let s;
  return e[3] !== t || e[4] !== i || e[5] !== r ? (s = xm("button", {
    type: "button",
    className: t,
    "data-variant": "default",
    "data-size": "sm",
    "aria-label": "Stop command",
    onClick: i,
    children: r
  }), e[3] = t, e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
function oru(e) {
  const t = Mde(45),
    {
      summary: n
    } = e,
    i = $xn("ShellToolCall.Header"),
    {
      commandSummary: r,
      description: s,
      expanded: o,
      headerMenuSections: a,
      loading: c,
      isPending: l,
      onCopy: u,
      onOpenExternalTerminal: h,
      showOpenExternalTerminal: p,
      showStopButton: g,
      summaryClassName: f
    } = i,
    v = n ?? r;
  let b;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (b = Pn(NXf()), t[0] = b) : b = t[0];
  const y = b.className;
  let w;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (w = Pn(DXf()), t[1] = w) : w = t[1];
  const E = w.className;
  let x;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (x = xm(ki, {
    name: "terminal",
    size: "sm",
    className: Pn(PXf()).className
  }), t[2] = x) : x = t[2];
  const A = o ? "chevron-down" : "chevron-right";
  let M;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (M = Pn(LXf()), t[3] = M) : M = t[3];
  let D;
  t[4] !== A ? (D = l8("span", {
    className: E,
    children: [x, xm(ki, {
      name: A,
      size: "sm",
      className: M.className
    })]
  }), t[4] = A, t[5] = D) : D = t[5];
  let L;
  t[6] !== l || t[7] !== c ? (L = qr({
    rootClass: "ui-shell-tool-call__description",
    stylexStyles: OXf(),
    className: c && !l ? "ui-shell-tool-call__description--loading" : void 0
  }), t[6] = l, t[7] = c, t[8] = L) : L = t[8];
  let O;
  t[9] !== s || t[10] !== l || t[11] !== c ? (O = c && !l ? xm(Oyt, {
    color: "secondary",
    children: s ?? "Running command"
  }) : s ?? "Ran command", t[9] = s, t[10] = l, t[11] = c, t[12] = O) : O = t[12];
  let F;
  t[13] !== O || t[14] !== L.className ? (F = xm("span", {
    className: L.className,
    children: O
  }), t[13] = O, t[14] = L.className, t[15] = F) : F = t[15];
  let H;
  t[16] !== v || t[17] !== f ? (H = v && xm("span", {
    className: f,
    children: v
  }), t[16] = v, t[17] = f, t[18] = H) : H = t[18];
  let B;
  t[19] !== F || t[20] !== H || t[21] !== D ? (B = l8("div", {
    className: y,
    children: [D, F, H]
  }), t[19] = F, t[20] = H, t[21] = D, t[22] = B) : B = t[22];
  let G;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (G = Pn(YXf()), t[23] = G) : G = t[23];
  const j = G.className;
  let q;
  t[24] !== g ? (q = Pn(XXf({
    withStop: g
  })), t[24] = g, t[25] = q) : q = t[25];
  let z;
  t[26] !== q.className ? (z = xm("span", {
    className: q.className
  }), t[26] = q.className, t[27] = z) : z = t[27];
  let Y;
  t[28] === Symbol.for("react.memo_cache_sentinel") ? (Y = Pn(ZXf()), t[28] = Y) : Y = t[28];
  let Z;
  t[29] !== a || t[30] !== u || t[31] !== h || t[32] !== p ? (Z = xm(xOs, {
    menuSections: a,
    showOpenExternalTerminal: p,
    onOpenExternalTerminal: h,
    onCopy: u
  }), t[29] = a, t[30] = u, t[31] = h, t[32] = p, t[33] = Z) : Z = t[33];
  let X;
  t[34] !== g ? (X = g ? xm(sru, {}) : null, t[34] = g, t[35] = X) : X = t[35];
  let K;
  t[36] !== Z || t[37] !== X ? (K = l8("div", {
    className: Y.className,
    onClick: EZf,
    children: [Z, X]
  }), t[36] = Z, t[37] = X, t[38] = K) : K = t[38];
  let Q;
  t[39] !== z || t[40] !== K ? (Q = l8("div", {
    className: j,
    "data-shell-tool-call-marker": "header-actions-anchor",
    children: [z, K]
  }), t[39] = z, t[40] = K, t[41] = Q) : Q = t[41];
  let te;
  return t[42] !== B || t[43] !== Q ? (te = l8(yXf, {
    children: [B, Q]
  }), t[42] = B, t[43] = Q, t[44] = te) : te = t[44], te;
}
function EZf(e) {
  return e.stopPropagation();
}
function IZf() {
  const e = Mde(65),
    {
      cardChrome: t,
      command: n,
      displayOutput: i,
      expanded: r,
      hasOutput: s,
      isPending: o,
      loading: a,
      menuSections: c,
      onCopy: l,
      onExpandChange: u,
      onOpenExternalTerminal: h,
      onOutputPreviewTextRef: p,
      outputPreview: g,
      outputPreviewMayOverflow: f,
      canExpandTerminalDetails: v,
      showOpenExternalTerminal: b,
      showStopButton: y
    } = $xn("ShellToolCall.Output");
  if (!t) {
    if (!r) return null;
    let L;
    e[0] !== o ? (L = Pn(RXf({
      pending: o
    })), e[0] = o, e[1] = L) : L = e[1];
    const O = L.className;
    let F;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (F = Pn(jXf()), e[2] = F) : F = e[2];
    let H;
    e[3] !== c || e[4] !== l || e[5] !== h || e[6] !== b ? (H = xm(xOs, {
      menuSections: c,
      showOpenExternalTerminal: b,
      onOpenExternalTerminal: h,
      onCopy: l
    }), e[3] = c, e[4] = l, e[5] = h, e[6] = b, e[7] = H) : H = e[7];
    let B;
    e[8] !== y ? (B = y ? xm(sru, {}) : null, e[8] = y, e[9] = B) : B = e[9];
    let G;
    e[10] !== F.className || e[11] !== H || e[12] !== B ? (G = l8("div", {
      className: F.className,
      children: [H, B]
    }), e[10] = F.className, e[11] = H, e[12] = B, e[13] = G) : G = e[13];
    const j = a ? i.length : void 0;
    let q;
    e[14] === Symbol.for("react.memo_cache_sentinel") ? (q = Pn(WXf()), e[14] = q) : q = e[14];
    const z = q.className;
    let Y;
    e[15] === Symbol.for("react.memo_cache_sentinel") ? (Y = Pn(GXf()), e[15] = Y) : Y = e[15];
    const Z = y ? "with-stop" : "with-menu";
    let X;
    e[16] !== n || e[17] !== Z ? (X = xm(IOs, {
      command: n,
      padding: Z
    }), e[16] = n, e[17] = Z, e[18] = X) : X = e[18];
    let K;
    e[19] !== X || e[20] !== Y.className ? (K = xm("div", {
      className: Y.className,
      children: X
    }), e[19] = X, e[20] = Y.className, e[21] = K) : K = e[21];
    let Q;
    e[22] !== K || e[23] !== q.className ? (Q = xm("div", {
      className: z,
      children: K
    }), e[22] = K, e[23] = q.className, e[24] = Q) : Q = e[24];
    let te;
    e[25] !== i || e[26] !== s ? (te = s && xm("pre", {
      className: qr({
        rootClass: "ui-shell-tool-call__output",
        stylexStyles: Jiu()
      }).className,
      children: i
    }), e[25] = i, e[26] = s, e[27] = te) : te = e[27];
    let ee;
    e[28] !== a || e[29] !== Q || e[30] !== te || e[31] !== j ? (ee = l8(n0, {
      direction: "vertical",
      scrollbarVisibility: "hover",
      allowScrollChaining: !0,
      autoScrollToBottom: a,
      scrollTrigger: j,
      maxHeight: fru,
      children: [Q, te]
    }), e[28] = a, e[29] = Q, e[30] = te, e[31] = j, e[32] = ee) : ee = e[32];
    let ne;
    return e[33] !== L.className || e[34] !== ee || e[35] !== G ? (ne = l8("div", {
      className: O,
      children: [G, ee]
    }), e[33] = L.className, e[34] = ee, e[35] = G, e[36] = ne) : ne = e[36], ne;
  }
  if (o) {
    let L;
    return e[37] !== n ? (L = xm(IOs, {
      command: n,
      padding: "none"
    }), e[37] = n, e[38] = L) : L = e[38], L;
  }
  if (r) {
    const L = a ? i.length : void 0;
    let O;
    e[39] === Symbol.for("react.memo_cache_sentinel") ? (O = Pn(KXf()), e[39] = O) : O = e[39];
    let F;
    e[40] !== n ? (F = xm(IOs, {
      command: n
    }), e[40] = n, e[41] = F) : F = e[41];
    let H;
    e[42] !== i || e[43] !== s ? (H = s && xm("pre", {
      className: qr({
        rootClass: "ui-shell-tool-call__output",
        stylexStyles: Jiu()
      }).className,
      children: i
    }), e[42] = i, e[43] = s, e[44] = H) : H = e[44];
    let B;
    return e[45] !== a || e[46] !== L || e[47] !== O.className || e[48] !== F || e[49] !== H ? (B = l8(n0, {
      direction: "vertical",
      scrollbarVisibility: "hover",
      allowScrollChaining: !0,
      autoScrollToBottom: a,
      scrollTrigger: L,
      className: O.className,
      children: [F, H]
    }), e[45] = a, e[46] = L, e[47] = O.className, e[48] = F, e[49] = H, e[50] = B) : B = e[50], B;
  }
  if (!s) return null;
  let w;
  e[51] !== v || e[52] !== f ? (w = qr({
    rootClass: "ui-shell-tool-call__output-preview",
    stylexStyles: qXf({
      clickable: v,
      topFade: f
    }),
    className: ri(v && "ui-shell-tool-call__output-preview--clickable", f && "ui-shell-tool-call__output-preview--top-fade")
  }), e[51] = v, e[52] = f, e[53] = w) : w = e[53];
  const E = w.className;
  let x;
  e[54] !== u ? (x = () => {
    u(!0);
  }, e[54] = u, e[55] = x) : x = e[55];
  let A;
  e[56] === Symbol.for("react.memo_cache_sentinel") ? (A = qr({
    rootClass: "ui-shell-tool-call__output",
    stylexStyles: zXf(),
    className: "ui-shell-tool-call__output-preview-text"
  }), e[56] = A) : A = e[56];
  let M;
  e[57] !== p || e[58] !== g.text || e[59] !== A.className ? (M = xm("span", {
    ref: p,
    className: A.className,
    children: g.text
  }), e[57] = p, e[58] = g.text, e[59] = A.className, e[60] = M) : M = e[60];
  let D;
  return e[61] !== w.className || e[62] !== x || e[63] !== M ? (D = xm("button", {
    type: "button",
    className: E,
    "aria-label": "Show full command output",
    onClick: x,
    children: M
  }), e[61] = w.className, e[62] = x, e[63] = M, e[64] = D) : D = e[64], D;
}
function aru(e) {
  const t = Mde(55),
    {
      runKeybinding: n,
      allowlistKeybinding: i
    } = e,
    [r, s] = i7t(!1),
    o = $xn("ShellToolCall.ApprovalRow"),
    {
      allowlistButtonTooltip: a,
      allowlistButtonWrapperRef: c,
      allowlistButtonWrapperWidth: l,
      allowlistDisplayIndentById: u,
      allowlistLabel: h,
      approvalRowRef: p,
      canRenderAllowlistAffordance: g,
      currentAutorunModeLabel: f,
      displayedAllowlistLabel: v,
      displayedAllowlistLabelParts: b,
      groupedAllowlistOptions: y,
      handle: w,
      hasAllowlistDropdown: E,
      hasCustomAllowlistSelection: x,
      hideApprovalKeybindings: A,
      isPending: M,
      menuSections: D,
      onAddToAllowlist: L,
      onCopy: O,
      onOpenExternalTerminal: F,
      onToggleAllowlistCandidate: H,
      selectedAllowlistIdSet: B,
      selectedAllowlistIds: G,
      showAllowlistButton: j,
      showOpenExternalTerminal: q,
      splitButtonLabel: z,
      useCollapsedApprovalLayout: Y
    } = o;
  if (!M) return null;
  const Z = n ?? o.approvalKeybindingRunLabel,
    X = i ?? o.approvalKeybindingAllowlistLabel,
    K = g && j && !!h;
  let Q;
  t[0] !== Y ? (Q = Pn(QXf({
    collapsed: Y
  })), t[0] = Y, t[1] = Q) : Q = t[1];
  const te = Q.className,
    ee = Y ? "collapsed" : "default";
  let ne;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (ne = Pn(JXf()), t[2] = ne) : ne = t[2];
  let oe;
  t[3] !== f || t[4] !== D || t[5] !== O || t[6] !== F || t[7] !== q ? (oe = xm(xOs, {
    triggerLabel: f,
    menuSections: D,
    includeCommandActions: !1,
    showOpenExternalTerminal: q,
    onOpenExternalTerminal: F,
    onCopy: O
  }), t[3] = f, t[4] = D, t[5] = O, t[6] = F, t[7] = q, t[8] = oe) : oe = t[8];
  let ce;
  t[9] !== ne.className || t[10] !== oe ? (ce = xm("div", {
    className: ne.className,
    onClick: xZf,
    children: oe
  }), t[9] = ne.className, t[10] = oe, t[11] = ce) : ce = t[11];
  let le;
  t[12] !== K || t[13] !== Y ? (le = Pn(iZf({
    collapsed: Y,
    squeezable: K
  })), t[12] = K, t[13] = Y, t[14] = le) : le = t[14];
  const ue = le.className;
  let de;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (de = qr({
    rootClass: "ui-shell-tool-call__skip-btn",
    stylexStyles: nZf()
  }), t[15] = de) : de = t[15];
  let pe;
  t[16] !== w.skip || t[17] !== de.className ? (pe = xm(Sr, {
    variant: "text",
    size: "sm",
    className: de.className,
    onClick: w.skip,
    children: "Skip"
  }), t[16] = w.skip, t[17] = de.className, t[18] = pe) : pe = t[18];
  let fe;
  t[19] !== K || t[20] !== a || t[21] !== c || t[22] !== l || t[23] !== u || t[24] !== X || t[25] !== r || t[26] !== v || t[27] !== b || t[28] !== y || t[29] !== E || t[30] !== x || t[31] !== A || t[32] !== L || t[33] !== H || t[34] !== B || t[35] !== G || t[36] !== z || t[37] !== Y ? (fe = K && (E ? l8(Pi, {
    open: r,
    onOpenChange: s,
    children: [l8(Xiu, {
      "aria-label": "Allowlist actions",
      variant: "secondary",
      size: "sm",
      rootStyle: hg.allowlistButtonGroup,
      children: [xm(NDe, {
        "aria-label": "Allowlist details",
        content: xm("div", {
          className: Pn(nru()).className,
          children: a
        }),
        maxHeight: "calc(100vh - 24px)",
        openDelay: 0,
        sameAxisOnly: !0,
        scrollbarVisibility: "hover",
        surfaceStyle: hg.allowlistPreviewSurface,
        width: "max-content",
        children: xm("span", {
          ref: c,
          className: qr({
            rootClass: "ui-shell-tool-call__allowlist-button-wrapper",
            stylexStyles: eru()
          }).className,
          children: xm(Sr, {
            onClick: L,
            disabled: G.length === 0,
            kbs: A ? void 0 : X ?? "\u21E7\u23CE",
            className: qr({
              rootClass: "ui-shell-tool-call__allowlist-button",
              stylexStyles: tru()
            }).className,
            children: Y ? "Always Run" : x || b === null ? z : xm(iru, {
              labelParts: b,
              maxWidth: l > 0 ? l : void 0
            })
          })
        })
      }), xm(Pi.Trigger, {
        children: xm(Sr, {
          "aria-label": "Choose allowlist entries",
          children: xm(ki, {
            name: "chevron-down",
            size: "xs"
          })
        })
      })]
    }), xm(Pi.Content, {
      "aria-label": "Choose allowlist entries",
      maxHeight: 320,
      tooltipPlacement: "left-start",
      footer: xm(_Zf, {
        disabled: G.length === 0,
        onAction: () => {
          L(), s(!1);
        }
      }),
      children: y.map(Ke => {
        const [qe, je] = Ke;
        return xm(Pi.Section, {
          children: je.map(it => xm(Pi.CheckboxItem, {
            checked: B.has(it.id),
            onChange: () => H(it.id),
            label: it.label,
            tooltip: it.label,
            tooltipOpenDelay: 300,
            tooltipSurface: "wide",
            children: l8("span", {
              className: qr({
                rootClass: "ui-shell-tool-call__allowlist-menu-row",
                stylexStyles: oZf()
              }).className,
              children: [(u.get(it.id) ?? 0) > 0 ? xm("span", {
                "aria-hidden": !0,
                className: qr({
                  rootClass: "ui-shell-tool-call__allowlist-menu-indent",
                  stylexStyles: aZf()
                }).className,
                style: {
                  width: `${(u.get(it.id) ?? 0) * 16}px`
                }
              }) : null, xm("span", {
                className: qr({
                  rootClass: "ui-shell-tool-call__allowlist-menu-label",
                  stylexStyles: cZf()
                }).className,
                children: aTf(it.label)
              })]
            })
          }, it.id))
        }, qe);
      })
    })]
  }) : xm(NDe, {
    "aria-label": "Allowlist details",
    content: xm("div", {
      className: Pn(nru()).className,
      children: a
    }),
    maxHeight: "calc(100vh - 24px)",
    openDelay: 0,
    sameAxisOnly: !0,
    scrollbarVisibility: "hover",
    surfaceStyle: hg.allowlistPreviewSurface,
    width: "max-content",
    children: xm("span", {
      ref: c,
      className: qr({
        rootClass: "ui-shell-tool-call__allowlist-button-wrapper",
        stylexStyles: eru()
      }).className,
      children: xm(Sr, {
        variant: "secondary",
        size: "sm",
        onClick: L,
        kbs: A ? void 0 : X ?? "\u21E7\u23CE",
        className: Pn(tru()).className,
        children: Y ? "Always Run" : b === null ? v : xm(iru, {
          labelParts: b,
          maxWidth: l > 0 ? l : void 0
        })
      })
    })
  })), t[19] = K, t[20] = a, t[21] = c, t[22] = l, t[23] = u, t[24] = X, t[25] = r, t[26] = v, t[27] = b, t[28] = y, t[29] = E, t[30] = x, t[31] = A, t[32] = L, t[33] = H, t[34] = B, t[35] = G, t[36] = z, t[37] = Y, t[38] = fe) : fe = t[38];
  const me = w.run,
    Ce = A ? void 0 : Z ?? "\u23CE";
  let ye;
  t[39] === Symbol.for("react.memo_cache_sentinel") ? (ye = qr({
    rootClass: "ui-shell-tool-call__run-btn",
    stylexStyles: sZf({
      primary: !0
    })
  }), t[39] = ye) : ye = t[39];
  let ke;
  t[40] !== w.run || t[41] !== Ce || t[42] !== ye.className ? (ke = xm(Sr, {
    variant: "primary",
    size: "sm",
    onClick: me,
    kbs: Ce,
    className: ye.className,
    rootStyle: hg.ctaActionLabel,
    children: "Run"
  }), t[40] = w.run, t[41] = Ce, t[42] = ye.className, t[43] = ke) : ke = t[43];
  let Re;
  t[44] !== pe || t[45] !== fe || t[46] !== ke || t[47] !== le.className ? (Re = l8("div", {
    className: ue,
    children: [pe, fe, ke]
  }), t[44] = pe, t[45] = fe, t[46] = ke, t[47] = le.className, t[48] = Re) : Re = t[48];
  let Ne;
  return t[49] !== p || t[50] !== Q.className || t[51] !== Re || t[52] !== ee || t[53] !== ce ? (Ne = l8("div", {
    ref: p,
    className: te,
    "data-layout": ee,
    children: [ce, Re]
  }), t[49] = p, t[50] = Q.className, t[51] = Re, t[52] = ee, t[53] = ce, t[54] = Ne) : Ne = t[54], Ne;
}
function xZf(e) {
  return e.stopPropagation();
}
function cru() {
  return null;
}
function lru(e) {
  return null;
}
function uru(e) {
  return null;
}
function AZf(e) {
  const t = {
      header: null,
      body: [],
      allowlistMenu: !1,
      backgroundNudge: null,
      openInTerminal: null
    },
    n = (i, r) => {
      for (const s of EXf.toArray(i)) {
        if (!IXf(s)) {
          r || t.body.push(s);
          continue;
        }
        if (s.type === oru) {
          t.header = s;
          continue;
        }
        if (s.type === cru) {
          t.allowlistMenu = !0;
          continue;
        }
        if (s.type === lru) {
          t.backgroundNudge = s.props;
          continue;
        }
        if (s.type === uru) {
          t.openInTerminal = s.props;
          continue;
        }
        s.type === aru && n(s.props.children, !0), r || t.body.push(s);
      }
    };
  return n(e, !1), t;
}