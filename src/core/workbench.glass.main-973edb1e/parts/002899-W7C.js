function W7C(t) {
  const e = J4n(325),
    {
      workspaceCollectionService: n,
      workspaceMetadataService: i,
      explorerOrchestratorCacheService: r,
      paletteConfig: s,
      onPaletteAnimationStateChange: o
    } = t,
    {
      closeModal: a,
      updateModalProps: l
    } = wee(),
    {
      workspace: c
    } = ox(),
    u = _l("import_cc_conversation"),
    d = Qe(XS),
    h = Qe(eb),
    p = Qe(Fv),
    f = Qe(ts);
  let g;
  e[0] !== f ? (g = zn => (f.addSubscriptionChangedListener(zn), f.addSubscriptionStatusChangedListener(zn), f.addLoginChangedListener(zn), () => {
    f.removeSubscriptionChangedListener(zn), f.removeSubscriptionStatusChangedListener(zn), f.removeLoginChangedListener(zn);
  }), e[0] = f, e[1] = g) : g = e[1];
  let _;
  e[2] !== f ? (_ = () => f.isAuthenticated() && !xns(f.membershipType()), e[2] = f, e[3] = _) : _ = e[3];
  const b = Dm_(g, _),
    y = Fyc();
  let S;
  e[4] !== y ? (S = zn => y.get(zn)?.open ?? !1, e[4] = y, e[5] = S) : S = e[5];
  const k = S;
  let w;
  e[6] !== k ? (w = k("palette"), e[6] = k, e[7] = w) : w = e[7];
  const T = w;
  let I;
  e[8] !== a ? (I = () => {
    a("palette");
  }, e[8] = a, e[9] = I) : I = e[9];
  const A = I;
  let P;
  e[10] !== a ? (P = () => {
    a("recent-agent-switcher");
  }, e[10] = a, e[11] = P) : P = e[11];
  const M = P;
  let N;
  e[12] !== a ? (N = () => {
    a("configure-ssh-workspace");
  }, e[12] = a, e[13] = N) : N = e[13];
  const O = N;
  let U;
  e[14] !== a ? (U = () => {
    a("configure-wsl-workspace");
  }, e[14] = a, e[15] = U) : U = e[15];
  const j = U;
  let $;
  e[16] !== a ? ($ = () => {
    a("github-connect");
  }, e[16] = a, e[17] = $) : $ = e[17];
  const H = $;
  let W;
  e[18] !== a ? (W = () => {
    a("env-setup");
  }, e[18] = a, e[19] = W) : W = e[19];
  const z = W;
  let K;
  e[20] !== a ? (K = () => {
    a("clone-repository");
  }, e[20] = a, e[21] = K) : K = e[21];
  const G = K;
  let Y;
  e[22] !== a ? (Y = () => {
    a("create-project");
  }, e[22] = a, e[23] = Y) : Y = e[23];
  const Q = Y;
  let X;
  e[24] !== a ? (X = () => {
    a("edit-workspace");
  }, e[24] = a, e[25] = X) : X = e[25];
  const ee = X;
  let te;
  e[26] !== a ? (te = () => {
    a("diagnostics");
  }, e[26] = a, e[27] = te) : te = e[27];
  const ie = te;
  let re;
  e[28] !== a ? (re = () => {
    a("indexed-agent-search-dev-tools");
  }, e[28] = a, e[29] = re) : re = e[29];
  const se = re;
  let oe;
  e[30] !== a ? (oe = () => {
    a("startup-performance");
  }, e[30] = a, e[31] = oe) : oe = e[31];
  const le = oe;
  let ce;
  e[32] !== a ? (ce = () => {
    a("storage");
  }, e[32] = a, e[33] = ce) : ce = e[33];
  const ae = ce;
  let de;
  e[34] !== a ? (de = () => {
    a("preview-staged-projects");
  }, e[34] = a, e[35] = de) : de = e[35];
  const ue = de;
  let pe;
  e[36] !== a ? (pe = () => {
    a("workspace-metadata");
  }, e[36] = a, e[37] = pe) : pe = e[37];
  const me = pe;
  let fe;
  e[38] !== a ? (fe = () => {
    a("explorer-orchestrator-cache");
  }, e[38] = a, e[39] = fe) : fe = e[39];
  const be = fe;
  let ge;
  e[40] !== a ? (ge = () => {
    a("create-file-tree-item");
  }, e[40] = a, e[41] = ge) : ge = e[41];
  const _e = ge;
  let Ee;
  e[42] !== a ? (Ee = () => {
    a("claude-code-import");
  }, e[42] = a, e[43] = Ee) : Ee = e[43];
  const ye = Ee;
  let Te;
  e[44] !== a ? (Te = () => {
    a("heavy-load");
  }, e[44] = a, e[45] = Te) : Te = e[45];
  const Ce = Te;
  let De, Re;
  e[46] !== u || e[47] !== a || e[48] !== k ? (De = () => {
    !u && k("claude-code-import") && a("claude-code-import");
  }, Re = [u, a, k], e[46] = u, e[47] = a, e[48] = k, e[49] = De, e[50] = Re) : (De = e[49], Re = e[50]), Mm_(De, Re);
  let Me;
  e[51] !== a ? (Me = zn => {
    zn || a("theme-builder");
  }, e[51] = a, e[52] = Me) : Me = e[52];
  const Fe = Me;
  let we;
  e[53] !== A || e[54] !== o ? (we = zn => {
    if (!zn) {
      o?.(!0), A();
      return;
    }
  }, e[53] = A, e[54] = o, e[55] = we) : we = e[55];
  const $e = we;
  let Le;
  e[56] !== o ? (Le = zn => {
    zn || o?.(!1);
  }, e[56] = o, e[57] = Le) : Le = e[57];
  const qe = Le;
  let Ue;
  e[58] !== y ? (Ue = _re(y, "palette"), e[58] = y, e[59] = Ue) : Ue = e[59];
  const Pe = Ue;
  let Oe;
  e[60] !== y ? (Oe = _re(y, "configure-ssh-workspace"), e[60] = y, e[61] = Oe) : Oe = e[61];
  const Je = Oe;
  let it;
  e[62] !== y ? (it = _re(y, "configure-wsl-workspace"), e[62] = y, e[63] = it) : it = e[63];
  const rt = it;
  let Ke;
  e[64] !== y ? (Ke = _re(y, "github-connect"), e[64] = y, e[65] = Ke) : Ke = e[65];
  const nt = Ke;
  let ze;
  e[66] !== y ? (ze = _re(y, "recent-agent-switcher"), e[66] = y, e[67] = ze) : ze = e[67];
  const ct = ze;
  let ht;
  e[68] !== y ? (ht = _re(y, "workspace-trust"), e[68] = y, e[69] = ht) : ht = e[69];
  const xe = ht;
  let lt;
  e[70] !== y ? (lt = _re(y, "clone-repository"), e[70] = y, e[71] = lt) : lt = e[71];
  const He = lt;
  let Ne;
  e[72] !== y ? (Ne = _re(y, "create-project"), e[72] = y, e[73] = Ne) : Ne = e[73];
  const tt = Ne;
  let ot;
  e[74] !== y ? (ot = _re(y, "edit-workspace"), e[74] = y, e[75] = ot) : ot = e[75];
  const gt = ot;
  let pt, mt, bt, It, Et, Tt, Gt, jt, Ft, Wt, nn, tn, gn, Tn, In, en, wn, fn, xn, di, Vn, Ti, hi, Ai;
  if (e[76] !== Je?.initialRemoteAuthority || e[77] !== Je?.onWorkspaceSelected || e[78] !== rt?.onWorkspaceSelected || e[79] !== d || e[80] !== He || e[81] !== a || e[82] !== tt?.createAttemptId || e[83] !== tt?.createAttemptStartedAtMs || e[84] !== tt?.onCreateFailedAfterClose || e[85] !== tt?.onCreated || e[86] !== tt?.projectCount || e[87] !== tt?.sourceAgentId || e[88] !== tt?.stagedProject || e[89] !== p || e[90] !== r || e[91] !== nt || e[92] !== O || e[93] !== j || e[94] !== G || e[95] !== Q || e[96] !== ie || e[97] !== z || e[98] !== be || e[99] !== H || e[100] !== se || e[101] !== ue || e[102] !== M || e[103] !== le || e[104] !== ae || e[105] !== me || e[106] !== $e || e[107] !== qe || e[108] !== Fe || e[109] !== k || e[110] !== T || e[111] !== y || e[112] !== h || e[113] !== s || e[114] !== Pe?.fromSettings || e[115] !== Pe?.request || e[116] !== ct?.initialDirection || e[117] !== ct?.requestKey || e[118] !== b || e[119] !== l || e[120] !== c || e[121] !== n || e[122] !== i || e[123] !== xe) {
    const zn = _re(y, "env-setup");
    let kn;
    e[148] !== y ? (kn = _re(y, "preview-staged-projects"), e[148] = y, e[149] = kn) : kn = e[149];
    const Di = kn;
    let on;
    e[150] !== He ? (on = Jo => He?.onClone(Jo), e[150] = He, e[151] = on) : on = e[151];
    const Xt = on;
    let vn;
    e[152] !== xe ? (vn = Jo => xe?.onResolve(Jo), e[152] = xe, e[153] = vn) : vn = e[153], It = vn;
    let Hn;
    e[154] !== y ? (Hn = _re(y, "quit-background-terminals"), e[154] = y, e[155] = Hn) : Hn = e[155], Tt = Hn;
    let Rn;
    e[156] !== Tt ? (Rn = Jo => Tt?.onResolve(Jo), e[156] = Tt, e[157] = Rn) : Rn = e[157], mt = Rn;
    let Bn;
    e[158] !== y ? (Bn = _re(y, "quit-streaming-agents"), e[158] = y, e[159] = Bn) : Bn = e[159], Gt = Bn;
    let Hi;
    e[160] !== Gt ? (Hi = Jo => Gt?.onResolve(Jo), e[160] = Gt, e[161] = Hi) : Hi = e[161], bt = Hi;
    const vi = s.onSelectChat;
    let nr;
    e[162] !== y ? (nr = _re(y, "theme-builder"), e[162] = y, e[163] = nr) : nr = e[163];
    const $i = nr;
    let mi;
    e[164] !== y ? (mi = _re(y, "create-file-tree-item"), e[164] = y, e[165] = mi) : mi = e[165], pt = mi;
    let _r;
    e[166] !== y ? (_r = _re(y, "heavy-load"), e[166] = y, e[167] = _r) : _r = e[167], Et = _r;
    let rs;
    e[168] !== l ? (rs = () => l("palette", {
      request: void 0
    }), e[168] = l, e[169] = rs) : rs = e[169];
    const As = rs;
    let Wr;
    e[170] !== l ? (Wr = Jo => {
      l("palette", {
        filterMode: Jo
      });
    }, e[170] = l, e[171] = Wr) : Wr = e[171];
    const Ji = Wr;
    let gs;
    e[172] !== d || e[173] !== p || e[174] !== nt || e[175] !== H || e[176] !== h || e[177] !== b ? (gs = async () => {
      if (b) {
        const Ol = p.upgradeToPlanOrGetUrl("pro");
        await h.open(Ol, {
          openExternal: !0
        }), nt?.onClose?.(), H();
        return;
      }
      await (nt?.onConnectGithub ?? (() => d.openGithubConnectUrl()))();
    }, e[172] = d, e[173] = p, e[174] = nt, e[175] = H, e[176] = h, e[177] = b, e[178] = gs) : gs = e[178];
    const zs = gs;
    let Jr;
    e[179] !== nt?.learnMoreUrl || e[180] !== h ? (Jr = () => {
      const Jo = nt?.learnMoreUrl;
      Jo && h.open(Jo, {
        openExternal: !0
      });
    }, e[179] = nt?.learnMoreUrl, e[180] = h, e[181] = Jr) : Jr = e[181];
    const mo = Jr,
      ml = Pe?.request,
      Pa = Pe?.fromSettings;
    e[182] !== Ji || e[183] !== $e || e[184] !== qe || e[185] !== As || e[186] !== T || e[187] !== s || e[188] !== ml || e[189] !== Pa ? (jt = OR(iMC, {
      ...s,
      onFilterModeChange: Ji,
      onOpenChange: $e,
      onOpenChangeComplete: qe,
      onRequestApplied: As,
      open: T,
      request: ml,
      fromSettings: Pa
    }), e[182] = Ji, e[183] = $e, e[184] = qe, e[185] = As, e[186] = T, e[187] = s, e[188] = ml, e[189] = Pa, e[190] = jt) : jt = e[190];
    let Or;
    e[191] !== s.chatItems ? (Or = s.chatItems ?? [], e[191] = s.chatItems, e[192] = Or) : Or = e[192];
    const go = ct?.initialDirection;
    let $s;
    e[193] !== k ? ($s = k("recent-agent-switcher"), e[193] = k, e[194] = $s) : $s = e[194];
    const ha = ct?.requestKey;
    e[195] !== M || e[196] !== vi || e[197] !== s.selectedChatId || e[198] !== Or || e[199] !== go || e[200] !== $s || e[201] !== ha ? (Ft = OR(pMC, {
      chatItems: Or,
      initialDirection: go,
      onClose: M,
      onSelectChat: vi,
      open: $s,
      requestKey: ha,
      selectedChatId: s.selectedChatId
    }), e[195] = M, e[196] = vi, e[197] = s.selectedChatId, e[198] = Or, e[199] = go, e[200] = $s, e[201] = ha, e[202] = Ft) : Ft = e[202], e[203] !== Je?.initialRemoteAuthority || e[204] !== Je?.onWorkspaceSelected || e[205] !== O || e[206] !== k ? (Wt = k("configure-ssh-workspace") ? OR(eSC, {
      initialRemoteAuthority: Je?.initialRemoteAuthority,
      onClose: O,
      onWorkspaceSelected: Je?.onWorkspaceSelected
    }) : null, e[203] = Je?.initialRemoteAuthority, e[204] = Je?.onWorkspaceSelected, e[205] = O, e[206] = k, e[207] = Wt) : Wt = e[207], e[208] !== rt?.onWorkspaceSelected || e[209] !== j || e[210] !== k ? (nn = k("configure-wsl-workspace") ? OR(lSC, {
      onClose: j,
      onWorkspaceSelected: rt?.onWorkspaceSelected
    }) : null, e[208] = rt?.onWorkspaceSelected, e[209] = j, e[210] = k, e[211] = nn) : nn = e[211], e[212] !== nt || e[213] !== H || e[214] !== zs || e[215] !== mo || e[216] !== k || e[217] !== b ? (tn = k("github-connect") ? OR(OSC, {
      connectLabel: b ? "Upgrade Plan" : nt?.connectLabel,
      description: b ? "Upgrade your plan to run agents in the cloud." : nt?.description,
      kind: b ? "upgrade" : nt?.kind,
      onConnectGithub: zs,
      onLearnMore: !b && nt?.learnMoreUrl ? mo : void 0,
      onOpenChange: Jo => {
        Jo || (nt?.onClose?.(), H());
      },
      open: !0,
      repoAccessByline: b ? void 0 : nt?.repoAccessByline,
      repoUrl: b ? void 0 : nt?.repoUrl,
      title: b ? "Cloud agents require Pro" : nt?.title
    }) : null, e[212] = nt, e[213] = H, e[214] = zs, e[215] = mo, e[216] = k, e[217] = b, e[218] = tn) : tn = e[218], e[219] !== ie || e[220] !== k || e[221] !== n ? (gn = k("diagnostics") && OR(XMC, {
      onClose: ie,
      workspaceCollectionService: n
    }), e[219] = ie, e[220] = k, e[221] = n, e[222] = gn) : gn = e[222], e[223] !== se || e[224] !== k ? (Tn = k("indexed-agent-search-dev-tools") ? OR(iMt, {
      fallback: null,
      children: OR(Hm_, {
        onClose: se
      })
    }) : null, e[223] = se, e[224] = k, e[225] = Tn) : Tn = e[225], e[226] !== a || e[227] !== k ? (In = k("chat-switch-trace-dev-tools") ? OR(iMt, {
      fallback: null,
      children: OR(Wm_, {
        onClose: () => a("chat-switch-trace-dev-tools")
      })
    }) : null, e[226] = a, e[227] = k, e[228] = In) : In = e[228], e[229] !== le || e[230] !== k ? (en = k("startup-performance") ? OR(iMt, {
      fallback: null,
      children: OR(Um_, {
        onClose: le,
        open: !0
      })
    }) : null, e[229] = le, e[230] = k, e[231] = en) : en = e[231], e[232] !== ae || e[233] !== k ? (wn = k("storage") ? OR(iMt, {
      fallback: null,
      children: OR(jm_, {
        onClose: ae,
        open: !0
      })
    }) : null, e[232] = ae, e[233] = k, e[234] = wn) : wn = e[234], e[235] !== ue || e[236] !== k || e[237] !== Di ? (fn = k("preview-staged-projects") && Di ? OR(iMt, {
      fallback: null,
      children: OR($m_, {
        onClose: ue,
        preview: Di.preview,
        seedStagedProjects: Di.seedStagedProjects,
        deleteStagedProjects: Di.deleteStagedProjects,
        copyText: Di.copyText,
        toast: Di.toast
      })
    }) : null, e[235] = ue, e[236] = k, e[237] = Di, e[238] = fn) : fn = e[238], e[239] !== me || e[240] !== k || e[241] !== i ? (xn = k("workspace-metadata") && OR(FDC, {
      metadataService: i,
      onClose: me
    }), e[239] = me, e[240] = k, e[241] = i, e[242] = xn) : xn = e[242], e[243] !== r || e[244] !== be || e[245] !== k ? (di = k("explorer-orchestrator-cache") && OR(EDC, {
      explorerOrchestratorCacheService: r,
      onClose: be
    }), e[243] = r, e[244] = be, e[245] = k, e[246] = di) : di = e[246], e[247] !== Fe || e[248] !== k || e[249] !== $i?.mode || e[250] !== $i?.themeId || e[251] !== c ? (Vn = k("theme-builder") ? OR(SMC, {
      mode: $i?.mode,
      onOpenChange: Fe,
      themeId: $i?.themeId,
      workspace: c
    }, `${$i?.mode ?? "create"}:${$i?.themeId ?? ""}`) : null, e[247] = Fe, e[248] = k, e[249] = $i?.mode, e[250] = $i?.themeId, e[251] = c, e[252] = Vn) : Vn = e[252], e[253] !== He || e[254] !== Xt || e[255] !== G || e[256] !== k ? (Ti = k("clone-repository") && He ? OR(kSC, {
      onClone: Xt,
      onClose: G
    }) : null, e[253] = He, e[254] = Xt, e[255] = G, e[256] = k, e[257] = Ti) : Ti = e[257], e[258] !== tt?.createAttemptId || e[259] !== tt?.createAttemptStartedAtMs || e[260] !== tt?.onCreateFailedAfterClose || e[261] !== tt?.onCreated || e[262] !== tt?.projectCount || e[263] !== tt?.sourceAgentId || e[264] !== tt?.stagedProject || e[265] !== Q || e[266] !== k ? (hi = k("create-project") ? OR(iMt, {
      fallback: null,
      children: OR(Om_, {
        createAttemptId: tt?.createAttemptId,
        createAttemptStartedAtMs: tt?.createAttemptStartedAtMs,
        projectCount: tt?.projectCount,
        sourceAgentId: tt?.sourceAgentId,
        stagedProject: tt?.stagedProject,
        onClose: Q,
        onCreated: tt?.onCreated,
        onCreateFailedAfterClose: tt?.onCreateFailedAfterClose
      }, tt?.stagedProject?.bcId)
    }) : null, e[258] = tt?.createAttemptId, e[259] = tt?.createAttemptStartedAtMs, e[260] = tt?.onCreateFailedAfterClose, e[261] = tt?.onCreated, e[262] = tt?.projectCount, e[263] = tt?.sourceAgentId, e[264] = tt?.stagedProject, e[265] = Q, e[266] = k, e[267] = hi) : hi = e[267], Ai = k("env-setup") && zn ? OR(iMt, {
      fallback: null,
      children: OR(Fm_, {
        initialRepos: zn.initialRepos,
        onClose: z,
        onStartSetup: zn.onStartSetup,
        onEnvironmentSaved: zn.onEnvironmentSaved
      }, zn.initialRepos.map(G7C).join(`
`))
    }) : null, e[76] = Je?.initialRemoteAuthority, e[77] = Je?.onWorkspaceSelected, e[78] = rt?.onWorkspaceSelected, e[79] = d, e[80] = He, e[81] = a, e[82] = tt?.createAttemptId, e[83] = tt?.createAttemptStartedAtMs, e[84] = tt?.onCreateFailedAfterClose, e[85] = tt?.onCreated, e[86] = tt?.projectCount, e[87] = tt?.sourceAgentId, e[88] = tt?.stagedProject, e[89] = p, e[90] = r, e[91] = nt, e[92] = O, e[93] = j, e[94] = G, e[95] = Q, e[96] = ie, e[97] = z, e[98] = be, e[99] = H, e[100] = se, e[101] = ue, e[102] = M, e[103] = le, e[104] = ae, e[105] = me, e[106] = $e, e[107] = qe, e[108] = Fe, e[109] = k, e[110] = T, e[111] = y, e[112] = h, e[113] = s, e[114] = Pe?.fromSettings, e[115] = Pe?.request, e[116] = ct?.initialDirection, e[117] = ct?.requestKey, e[118] = b, e[119] = l, e[120] = c, e[121] = n, e[122] = i, e[123] = xe, e[124] = pt, e[125] = mt, e[126] = bt, e[127] = It, e[128] = Et, e[129] = Tt, e[130] = Gt, e[131] = jt, e[132] = Ft, e[133] = Wt, e[134] = nn, e[135] = tn, e[136] = gn, e[137] = Tn, e[138] = In, e[139] = en, e[140] = wn, e[141] = fn, e[142] = xn, e[143] = di, e[144] = Vn, e[145] = Ti, e[146] = hi, e[147] = Ai;
  } else pt = e[124], mt = e[125], bt = e[126], It = e[127], Et = e[128], Tt = e[129], Gt = e[130], jt = e[131], Ft = e[132], Wt = e[133], nn = e[134], tn = e[135], gn = e[136], Tn = e[137], In = e[138], en = e[139], wn = e[140], fn = e[141], xn = e[142], di = e[143], Vn = e[144], Ti = e[145], hi = e[146], Ai = e[147];
  let Ci;
  e[268] !== gt || e[269] !== ee || e[270] !== k ? (Ci = k("edit-workspace") && gt?.workspace ? OR(iMt, {
    fallback: null,
    children: OR(Bm_, {
      onClose: ee,
      onSaved: gt.onSaved,
      workspace: gt.workspace
    })
  }) : null, e[268] = gt, e[269] = ee, e[270] = k, e[271] = Ci) : Ci = e[271];
  let un;
  e[272] !== It || e[273] !== k || e[274] !== xe ? (un = k("workspace-trust") && xe ? OR(EMC, {
    onResolve: It,
    open: !0,
    workspacePaths: xe.workspacePaths
  }, xe.promptId) : null, e[272] = It, e[273] = k, e[274] = xe, e[275] = un) : un = e[275];
  let Ln;
  e[276] !== mt || e[277] !== k || e[278] !== Tt ? (Ln = k("quit-background-terminals") && Tt ? OR(MMC, {
    onResolve: mt,
    open: !0,
    primaryLabel: Tt.primaryLabel
  }) : null, e[276] = mt, e[277] = k, e[278] = Tt, e[279] = Ln) : Ln = e[279];
  let Jn;
  e[280] !== bt || e[281] !== k || e[282] !== Gt ? (Jn = k("quit-streaming-agents") && Gt ? OR(jMC, {
    onResolve: bt,
    open: !0,
    shutdownKind: Gt.shutdownKind
  }) : null, e[280] = bt, e[281] = k, e[282] = Gt, e[283] = Jn) : Jn = e[283];
  const Pi = pt?.context,
    Mi = pt?.folder ?? !1;
  let $n;
  e[284] !== k ? ($n = k("create-file-tree-item"), e[284] = k, e[285] = $n) : $n = e[285];
  let Nn;
  e[286] !== _e || e[287] !== Pi || e[288] !== Mi || e[289] !== $n ? (Nn = OR(RSC, {
    context: Pi,
    folder: Mi,
    onClose: _e,
    open: $n
  }), e[286] = _e, e[287] = Pi, e[288] = Mi, e[289] = $n, e[290] = Nn) : Nn = e[290];
  let Gn;
  e[291] !== u || e[292] !== ye || e[293] !== k ? (Gn = u ? OR(M0C, {
    onClose: ye,
    open: k("claude-code-import")
  }) : null, e[291] = u, e[292] = ye, e[293] = k, e[294] = Gn) : Gn = e[294];
  let Ei;
  e[295] !== Ce || e[296] !== Et || e[297] !== k ? (Ei = k("heavy-load") && Et ? OR(W0C, {
    onClose: Ce,
    onKill: Et.onKill,
    open: !0,
    processes: Et.processes
  }) : null, e[295] = Ce, e[296] = Et, e[297] = k, e[298] = Ei) : Ei = e[298];
  let Pn;
  e[299] === Symbol.for("react.memo_cache_sentinel") ? (Pn = OR(fDC, {}), e[299] = Pn) : Pn = e[299];
  let An;
  return e[300] !== jt || e[301] !== Ft || e[302] !== Wt || e[303] !== nn || e[304] !== tn || e[305] !== gn || e[306] !== Tn || e[307] !== In || e[308] !== en || e[309] !== wn || e[310] !== fn || e[311] !== xn || e[312] !== di || e[313] !== Vn || e[314] !== Ti || e[315] !== hi || e[316] !== Ai || e[317] !== Ci || e[318] !== un || e[319] !== Ln || e[320] !== Jn || e[321] !== Nn || e[322] !== Gn || e[323] !== Ei ? (An = $7C(j7C, {
    children: [jt, Ft, Wt, nn, tn, gn, Tn, In, en, wn, fn, xn, di, Vn, Ti, hi, Ai, Ci, un, Ln, Jn, Nn, Gn, Ei, Pn]
  }), e[300] = jt, e[301] = Ft, e[302] = Wt, e[303] = nn, e[304] = tn, e[305] = gn, e[306] = Tn, e[307] = In, e[308] = en, e[309] = wn, e[310] = fn, e[311] = xn, e[312] = di, e[313] = Vn, e[314] = Ti, e[315] = hi, e[316] = Ai, e[317] = Ci, e[318] = un, e[319] = Ln, e[320] = Jn, e[321] = Nn, e[322] = Gn, e[323] = Ei, e[324] = An) : An = e[324], An;
}
function G7C(t) {
  return t.url;
}
var Om_,
  Fm_,
  Bm_,
  Um_,
  jm_,
  $m_,
  Hm_,
  Wm_,
  GUi,
  fK = L({
    "glass-modal-provider.react.js"() {
      "use strict";

      E(), Hm(), mI(), s_(), Rs(), pu(), Yn(), r6(), kce(), Bb(), dSC(), wSC(), DSC(), USC(), F0C(), z0C(), rMC(), fMC(), kMC(), IMC(), DMC(), $MC(), QMC(), lc_(), xDC(), BDC(), Om_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (X4C(), vp_))).CreateProjectDialog
      })), Fm_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (A9C(), Np_))).EnvSetupDialog
      })), Bm_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (nBC(), Hp_))).EditWorkspaceModal
      })), Um_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (yBC(), Wp_))).GlassStartupPerformanceDialog
      })), jm_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (PBC(), Yp_))).GlassStorageDialog
      })), $m_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (YBC(), im_))).PreviewStagedProjectsDialog
      })), Hm_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (S7C(), wm_))).IndexedAgentSearchDevTools
      })), Wm_ = nMt(async () => ({
        default: (await Promise.resolve().then(() => (F7C(), xm_))).ChatSwitchTraceDevTools
      })), GUi = B7C(null);
    }
  });
import { c as q7C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as z7C, useRef as V7C } from "./react-runtime/react/esm-index-production.js";
function K7C(t) {
  const e = q7C(21),
    {
      source: n
    } = t,
    i = Qe(XS),
    r = Qe($1),
    s = Qe(hEe),
    o = Qe($C),
    {
      closeModal: a,
      getProps: l,
      openModal: c
    } = wee(),
    u = _l(T2t);
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = Symbol("github-connect-modal-owner"), e[0] = d) : d = e[0];
  const h = V7C(d);
  let p;
  e[1] !== l ? (p = T => l("github-connect")?.continuationId === T.continuationId, e[1] = l, e[2] = p) : p = e[2];
  const f = p;
  let g, _;
  e[3] !== a || e[4] !== f ? (g = () => () => {
    if (aht?.owner === h.current) {
      const T = f(aht);
      aht.cancel(), T && a("github-connect");
    }
  }, _ = [a, f], e[3] = a, e[4] = f, e[5] = g, e[6] = _) : (g = e[5], _ = e[6]), z7C(g, _);
  let b;
  e[7] !== a || e[8] !== r || e[9] !== o || e[10] !== f ? (b = T => {
    aht?.cancel();
    const I = crypto.randomUUID();
    let A, P;
    return P = voc({
      cloudEnvironmentTemplateService: r,
      hostService: o,
      onRefresh: () => {
        if (aht !== A || !f(A)) return A.cancel(), !0;
        const M = r.data.value;
        return (T.selectedTargetRepoUrl.trim().length === 0 ? C3s(M) : Mps(T.selectedTargetRepoUrl, pMe(M)) !== void 0) ? (T.onAccessConfirmed?.(), a("github-connect"), A.cancel(), !0) : (T.selectedTargetRepoUrl.trim().length > 0 && r.lookUpGitReposMissingFromCatalog([T.selectedTargetRepoUrl]), !1);
      },
      onTimeout: () => {
        if (aht !== A || !f(A)) {
          A.cancel();
          return;
        }
        a("github-connect"), A.cancel();
      },
      selectedTargetRepoUrl: T.selectedTargetRepoUrl
    }), A = {
      cancel: () => {
        P.dispose(), aht === A && (aht = void 0);
      },
      continuationId: I,
      controller: P,
      owner: h.current
    }, aht = A, A;
  }, e[7] = a, e[8] = r, e[9] = o, e[10] = f, e[11] = b) : b = e[11];
  const y = b;
  let S;
  e[12] !== i || e[13] !== u || e[14] !== s || e[15] !== n ? (S = async (T, I, A) => {
    if (A.begin(), u) {
      await s.startGithubConnectFlow(p4v(T, n));
      return;
    }
    await i.openGithubConnectUrl(moc(i, I.selectedTargetRepoUrl));
  }, e[12] = i, e[13] = u, e[14] = s, e[15] = n, e[16] = S) : S = e[16];
  const k = S;
  let w;
  return e[17] !== k || e[18] !== y || e[19] !== c ? (w = (T, I) => {
    const A = y(I),
      P = T3s(T);
    c("github-connect", {
      ...P,
      continuationId: A.continuationId,
      onClose: A.cancel,
      onConnectGithub: () => k(T, I, A.controller)
    });
  }, e[17] = k, e[18] = y, e[19] = c, e[20] = w) : w = e[20], w;
}
var aht,
  Y7C = L({
    "use-cloud-github-connect-modal.react.js"() {
      "use strict";

      E(), ux(), mI(), xS(), n7(), fK(), aYe(), k2t(), w2t(), boc(), pu(), Yn();
    }
  });
import { c as X7C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Q7C(t) {
  const {
    onAccessConfirmed: e
  } = t;
  if (e !== void 0) return () => e(t.availability);
}
function Z7C(t) {
  return t.recomputedFromSelectedTarget !== void 0 ? t.recomputedFromSelectedTarget : t.hasAccessibleCloudProject ? {
    status: "available"
  } : t.previousAvailability;
}
function nnn(t) {
  const e = X7C(14),
    {
      cloudAvailability: n,
      onAccessConfirmed: i,
      openConnectModalForNoRepo: r,
      selectedTarget: s,
      source: o,
      reasonWhy: a
    } = t,
    l = r === void 0 ? !1 : r,
    c = Qe($1),
    u = Qe(XS),
    d = Qe(Qbe);
  let h;
  e[0] !== o ? (h = {
    source: o
  }, e[0] = o, e[1] = h) : h = e[1];
  const p = K7C(h);
  let f;
  e[2] !== u || e[3] !== n || e[4] !== c || e[5] !== i || e[6] !== l || e[7] !== p || e[8] !== d || e[9] !== a || e[10] !== s ? (f = async b => {
    const y = b ?? (n === void 0 ? void 0 : {
      cloudAvailability: n,
      onAccessConfirmed: i,
      selectedTarget: s
    });
    if (y === void 0) throw new Error("Cloud GitHub access request is required");
    const {
      onAccessConfirmed: S,
      selectedTarget: k
    } = y;
    let w = y.cloudAvailability;
    if (w.status === "checking_github_access") {
      await c.refreshGitRepoEnvironmentTemplates();
      const A = () => d.getProjectSiblingSections({
        selectedTarget: pDe(k)
      }).cloudAvailability;
      w = await c4v({
        cloudAvailability: A(),
        cloudEnvironmentTemplateService: c,
        readCloudAvailability: A
      });
    }
    w = await goc({
      backgroundComposerService: u,
      cloudAvailability: w,
      onAccessGranted: A => c.markGithubRepoAccessible(A)
    });
    const T = Ten(w, a === void 0 ? void 0 : {
        why: a
      }),
      I = Q7C({
        availability: w,
        onAccessConfirmed: S
      });
    if (T) return p(T, {
      onAccessConfirmed: I,
      selectedTargetRepoUrl: lBi(T)
    }), {
      cloudAvailability: w,
      isAvailable: !1,
      didOpenConnectModal: !0
    };
    if (l && w.status === "no_repo") {
      if ((c.data.value.githubConnected === void 0 || !c.data.value.hasFetchedGitRepoEnvironmentTemplates || c.data.value.githubConnected === !0 && !C3s(c.data.value)) && (await c.refreshGitRepoEnvironmentTemplates()), Eqw(c.data.value)) {
        const A = {
          kind: "connect_account",
          ...(a === void 0 ? {} : {
            why: a
          })
        };
        return p(A, {
          onAccessConfirmed: I,
          selectedTargetRepoUrl: ""
        }), {
          cloudAvailability: w,
          isAvailable: !1,
          didOpenConnectModal: !0
        };
      }
      w = Z7C({
        previousAvailability: w,
        recomputedFromSelectedTarget: k === void 0 ? void 0 : d.getProjectSiblingSections({
          selectedTarget: pDe(k)
        }).cloudAvailability,
        hasAccessibleCloudProject: C3s(c.data.value)
      });
    }
    return {
      cloudAvailability: w,
      isAvailable: w.status === "available",
      didOpenConnectModal: !1
    };
  }, e[2] = u, e[3] = n, e[4] = c, e[5] = i, e[6] = l, e[7] = p, e[8] = d, e[9] = a, e[10] = s, e[11] = f) : f = e[11];
  const g = f;
  let _;
  return e[12] !== g ? (_ = {
    ensureCloudGithubAccess: g
  }, e[12] = g, e[13] = _) : _ = e[13], _;
}
var inn = L({
  "use-cloud-github-access-gate.react.js"() {
    "use strict";

    E(), mI(), xS(), O_(), k2t(), w2t(), mm(), Y7C(), Yn();
  }
});
import { useCallback as Gm_, useState as J7C } from "./react-runtime/react/esm-index-production.js";
function Byc({
  agentReference: t,
  cloudAvailability: e,
  exposedCloudEntrypointTarget: n,
  selectedTarget: i,
  recentProjects: r,
  startExternalMigration: s,
  entrypoint: o
}) {
  const a = Qe(Lc),
    l = Qe($1),
    {
      ensureCloudGithubAccess: c
    } = nnn({
      cloudAvailability: e,
      selectedTarget: i,
      source: "cloud-agent"
    }),
    [u, d] = J7C(!1),
    h = Gm_(f => {
      const g = [...pMe(l.data.value)],
        _ = bdc(i, g, r);
      return a4v({
        cloudAvailability: f,
        runInCloudTarget: _
      }) ?? n;
    }, [l, n, r, i]),
    p = Gm_(async () => {
      if (!t || u) return "noop";
      d(!0);
      try {
        const f = await c();
        if (!f.isAvailable) return "blocked_github_connect";
        const g = h(f.cloudAvailability);
        if (!g) return "no_target";
        const _ = jAt(g, t.header),
          b = s({
            sourceAgentId: t.header.id,
            target: _,
            skipSourceUncommittedChangesPrompt: !0,
            entrypoint: o
          });
        return (await Soc(b)) ? "migrated" : "error";
      } catch (f) {
        return a.error("[useMoveAgentToCloud] Failed to move agent to cloud:", f), "error";
      } finally {
        d(!1);
      }
    }, [t, c, o, u, a, h, s]);
  return {
    isMoving: u,
    moveToCloud: p
  };
}
var Uyc = L({
  "use-move-agent-to-cloud.react.js"() {
    "use strict";

    E(), xS(), n7(), cBi(), Cu(), k2t(), mm(), inn(), v7i(), Yn();
  }
});
function e8C(t) {
  switch (t) {
    case "available":
    case "needs_github_connect":
    case "repo_not_accessible":
      return !0;
    case "checking_github_access":
    case "github_access_check_failed":
    case "no_repo":
      return !1;
    default:
      return t;
  }
}
function t8C({
  isActiveSurface: t,
  isTopLevelLocalAgent: e,
  singleFolderWorkspaceComparisonKey: n,
  cloudAgentsEligibleForExperiment: i,
  cloudAvailabilityStatus: r,
  hasCloudEntrypointTarget: s,
  isAgentMigrationInflight: o
}) {
  return t && e && n !== void 0 && i && e8C(r) && s && !o;
}
function n8C(t) {
  return t8C(t) ? {
    kind: "eligible",
    offered: !0
  } : {
    kind: "ineligible"
  };
}
function i8C({
  hasMismatch: t,
  isAgentGenerating: e,
  isCheckoutInProgress: n,
  isTrayVisible: i,
  suppressQuickActions: r,
  suppressCheckoutPill: s
}) {
  const o = !i && !e && !r;
  return {
    available: t && !n && o,
    checkoutPillVisible: (t || n) && o && !s
  };
}
function r8C({
  agentId: t,
  isProjectRoot: e,
  projectRootAgentId: n,
  isViewingSubagent: i
}) {
  return t === void 0 ? !1 : n !== void 0 && n !== t ? !0 : e && i;
}
function s8C({
  agentHeader: t
}) {
  return t !== void 0 && y1(t);
}
function o8C(t) {
  return t.header.trackedGitRepos.value.some(e => e.activeBranchName.value?.trim() === "main") || y1(t.header) ? !0 : t.composerDataHandle.data.subagentInfo?.subagentTypeName === tI;
}
function a8C(t, e) {
  const n = qm_(t);
  return n !== void 0 && n === qm_(e);
}
function qm_(t) {
  const e = t?.trim();
  if (!(!e || e === "HEAD")) return e;
}
function l8C(t) {
  return t !== void 0 && t > 0;
}
function c8C({
  hasAgent: t,
  projectPillsEnabled: e,
  projectStripPillsEnabled: n,
  regularAgentPillEnabled: i
}) {
  return t ? e ? n : i : !1;
}
function u8C({
  open: t,
  previousCount: e,
  nextCount: n
}) {
  return n > 0 && (e === 0 || t);
}
function d8C(t) {
  const e = t === "queue";
  return {
    up: e,
    down: e
  };
}
function h8C(t) {
  return t !== null && zm_.has(t);
}
function p8C(t, e = new Set()) {
  return t.filter(n => e.has(n.id) || Vm_.has(n.id));
}
function m8C({
  hostPills: t = [],
  pills: e,
  projectPillsEnabled: n
}) {
  if (!n) return e;
  const i = new Set(p8C(e, new Set(t.map(r => r.id))));
  return e.flatMap(r => i.has(r) ? [r] : r.trayAnchorId === void 0 ? [] : [{
    ...r,
    visible: !1
  }]);
}
var zm_,
  Vm_,
  e9n = L({
    "followup-chrome-policy.js"() {
      "use strict";

      E(), _a(), RR(), zm_ = new Set(["agent-prs", "background-work-platter", "subagent-tray", "subscriptions"]), Vm_ = new Set(["project-tasks", "create-repo", "connect-vercel", "apps-publish", "continue-working", "design-mode"]);
    }
  });
import { c as f8C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function g8C(t) {
  const e = f8C(31),
    {
      agentReference: n,
      cloudAvailability: i,
      exposedCloudEntrypointTarget: r,
      isActiveSurface: s,
      onMigrated: o,
      recentProjects: a,
      selectedTarget: l,
      startExternalMigration: c
    } = t,
    u = e5s(),
    d = LyC(),
    h = jo(d),
    p = Qe(el),
    f = n?.header.id,
    g = n?.header.source === "local" && n.header.subagentParentId === void 0,
    _ = n?.workspaceIdentifier;
  let b;
  e[0] !== _ ? (b = _ !== void 0 && Kl(_) ? P$(_) : void 0, e[0] = _, e[1] = b) : b = e[1];
  const y = b;
  let S;
  e[2] !== f || e[3] !== d ? (S = f !== void 0 && d.has(f), e[2] = f, e[3] = d, e[4] = S) : S = e[4];
  const k = S,
    w = r !== void 0;
  let T;
  e[5] !== u || e[6] !== i.status || e[7] !== w || e[8] !== s || e[9] !== k || e[10] !== g || e[11] !== y ? (T = n8C({
    isActiveSurface: s,
    isTopLevelLocalAgent: g,
    singleFolderWorkspaceComparisonKey: y,
    cloudAgentsEligibleForExperiment: u,
    cloudAvailabilityStatus: i.status,
    hasCloudEntrypointTarget: w,
    isAgentMigrationInflight: k
  }), e[5] = u, e[6] = i.status, e[7] = w, e[8] = s, e[9] = k, e[10] = g, e[11] = y, e[12] = T) : T = e[12];
  const I = T;
  let A;
  e[13] !== n || e[14] !== i || e[15] !== r || e[16] !== a || e[17] !== l || e[18] !== c ? (A = {
    agentReference: n,
    cloudAvailability: i,
    exposedCloudEntrypointTarget: r,
    selectedTarget: l,
    recentProjects: a,
    startExternalMigration: c,
    entrypoint: "branch_mismatch_tray"
  }, e[13] = n, e[14] = i, e[15] = r, e[16] = a, e[17] = l, e[18] = c, e[19] = A) : A = e[19];
  const {
      isMoving: P,
      moveToCloud: M
    } = Byc(A),
    N = jo(f),
    O = jo(M),
    U = jo(I),
    j = jo(o);
  let $;
  e[20] !== N || e[21] !== h || e[22] !== O || e[23] !== U || e[24] !== j || e[25] !== p ? ($ = async () => {
    const K = N.current;
    if (K === void 0 || h.current.has(K)) return "noop";
    const G = U.current;
    if (G.kind !== "eligible" || !G.offered) return p.notify({
      severity: ii.Error,
      message: "Couldn't continue in cloud. Try again."
    }), "noop";
    const Y = await O.current();
    e: switch (Y) {
      case "migrated":
        {
          j.current();
          break e;
        }
      case "error":
      case "no_target":
        {
          p.notify({
            severity: ii.Error,
            message: "Couldn't continue in cloud. Try again."
          });
          break e;
        }
      case "blocked_github_connect":
      case "noop":
        break e;
      default:
        return Y;
    }
    return Y;
  }, e[20] = N, e[21] = h, e[22] = O, e[23] = U, e[24] = j, e[25] = p, e[26] = $) : $ = e[26];
  const H = $,
    W = P || k;
  let z;
  return e[27] !== H || e[28] !== I || e[29] !== W ? (z = {
    offer: I,
    isMoving: W,
    moveToCloud: H
  }, e[27] = H, e[28] = I, e[29] = W, e[30] = z) : z = e[30], z;
}
var v8C = L({
  "use-branch-mismatch-move-to-cloud-controller.react.js"() {
    "use strict";

    E(), Rt(), Sd(), Ale(), t5s(), n5s(), Uyc(), Yn(), xc(), e9n();
  }
});
import { c as _8C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Km_, useState as qUi } from "./react-runtime/react/esm-index-production.js";
function Q4s(t) {
  const e = t?.trim();
  if (!(!e || e === "HEAD")) return e;
}
function b8C(t, e, n, i) {
  if (!(!t || !e || !n || !i)) return `${t}
${e}
${n}
${i}`;
}
function y8C(t, e, n) {
  if (!(!t || !e)) return n ? `${t}
${e}
${n}` : `${t}
${e}`;
}