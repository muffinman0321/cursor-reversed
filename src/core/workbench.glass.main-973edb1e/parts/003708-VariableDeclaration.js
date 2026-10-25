var Sgx = hto(function (e) {
    const n = dJi(41),
      {
        resolvedAgentReference: i,
        focusedRef: r,
        sidebarEditorPanelType: s,
        windowWorkspace: o,
        scopeHeld: a
      } = e,
      l = JS(),
      c = pre(),
      [u, d, h, p] = WM(l, Cgx),
      f = Qe(Sb),
      g = Qe(fC);
    let _;
    n[0] !== r || n[1] !== g ? (_ = ie => {
      r.current = ie, g.setContext(HMe.key, ie);
    }, n[0] = r, n[1] = g, n[2] = _) : _ = n[2];
    const b = _;
    let y;
    n[3] !== f ? (y = ie => {
      f.writeText(ie).catch(Tgx);
    }, n[3] = f, n[4] = y) : y = n[4];
    const S = y;
    let k;
    n[5] !== S ? (k = ie => d3(ceo, {
      boundaryName: "EditorPanel",
      componentStack: ie.componentStack,
      error: ie.error,
      onCopyErrorText: S,
      reset: ie.reset
    }), n[5] = S, n[6] = k) : k = n[6];
    const w = k,
      T = mto(null),
      [I, A] = Rou(!1),
      P = ZHi(p);
    let M;
    n[7] === Symbol.for("react.memo_cache_sentinel") ? (M = ie => {
      T.current?.(ie);
    }, n[7] = M) : M = n[7];
    const N = M;
    let O;
    n[8] !== l ? (O = ie => l.onEditorPanelResize(ie), n[8] = l, n[9] = O) : O = n[9];
    const U = O;
    let j;
    n[10] !== l ? (j = ie => l.onEditorPanelResizeEnd(ie), n[10] = l, n[11] = j) : j = n[11];
    const $ = j;
    let H;
    n[12] !== l ? (H = () => l.resetEditorPanelWidth(), n[12] = l, n[13] = H) : H = n[13];
    const W = H;
    let z;
    n[14] !== u || n[15] !== W || n[16] !== U || n[17] !== $ || n[18] !== h ? (z = {
      defaultWidth: 500,
      minWidth: Rme.minPx,
      maxWidth: h,
      direction: "left",
      controlledWidth: u,
      onResize: U,
      onResizeEnd: $,
      onReset: W
    }, n[14] = u, n[15] = W, n[16] = U, n[17] = $, n[18] = h, n[19] = z) : z = n[19];
    const {
      width: K,
      isResizing: G,
      panelRef: Y,
      handleProps: Q
    } = j2t(z);
    if (d && !c) return null;
    const X = c ? npx : ygx;
    let ee;
    n[20] !== w || n[21] !== r || n[22] !== I || n[23] !== G || n[24] !== i || n[25] !== a || n[26] !== s || n[27] !== o ? (ee = i ? d3(oSc.Provider, {
      value: N,
      children: d3(UJ, {
        boundaryName: "EditorPanel",
        fallback: w,
        children: d3(dKb, {
          dynamicIslandActive: I,
          focusedRef: r,
          fullscreenPromptDismissRef: T,
          isResizing: G,
          onDynamicIslandActiveChange: A,
          resolvedAgentReference: i,
          scopeHeld: a,
          sidebarEditorPanelType: s,
          windowWorkspace: o
        })
      })
    }) : d3(YVb, {}), n[20] = w, n[21] = r, n[22] = I, n[23] = G, n[24] = i, n[25] = a, n[26] = s, n[27] = o, n[28] = ee) : ee = n[28];
    let te;
    return n[29] !== X || n[30] !== p || n[31] !== I || n[32] !== b || n[33] !== Q.onMouseDown || n[34] !== W || n[35] !== G || n[36] !== K || n[37] !== Y || n[38] !== P || n[39] !== ee ? (te = d3(X, {
      dynamicIslandActive: I,
      isFullscreen: p,
      isResizing: G,
      onFocusChange: b,
      onResizeHandleDoubleClick: W,
      onResizeHandleMouseDown: Q.onMouseDown,
      panelRef: Y,
      suppressAnimations: P,
      width: K,
      children: ee
    }), n[29] = X, n[30] = p, n[31] = I, n[32] = b, n[33] = Q.onMouseDown, n[34] = W, n[35] = G, n[36] = K, n[37] = Y, n[38] = P, n[39] = ee, n[40] = te) : te = n[40], te;
  }),
  kgx = hto(function (e) {
    const n = dJi(410),
      {
        dynamicIslandActive: i,
        resolvedAgentReference: r,
        focusedRef: s,
        fullscreenPromptDismissRef: o,
        workspace: a,
        isLocal: l,
        isResizing: c,
        onDynamicIslandActiveChange: u,
        scopeHeld: d,
        sidebarEditorPanelType: h
      } = e;
    yhx(a.workspaceIdentifier), KbC(a, r.header.id);
    const p = JS(),
      f = Qe(Xb),
      g = pre(),
      _ = Ldt(),
      {
        automaticReconnectInBackground: b,
        canCancelConnecting: y,
        isWorkspaceConnecting: S,
        isWorkspaceDisconnected: k,
        failureMessage: w,
        cancelConnectingWorkspace: T,
        reconnectWorkspace: I,
        beginAutomaticReconnect: A,
        workspaceConnectionState: P
      } = OBi(a, r),
      M = lpx(a),
      N = r.header.source === "cloud",
      O = N && k;
    let U;
    n[0] !== O ? (U = {
      enabled: O
    }, n[0] = O, n[1] = U) : U = n[1];
    const j = gYe(a, N ? r.header.id : void 0, U),
      $ = vHv(wc(r.header.id) ? r.header.id : void 0);
    let H;
    n[2] !== $ || n[3] !== r.header ? (H = wc(r.header.id) && (LNn(r.header) || rrl($)), n[2] = $, n[3] = r.header, n[4] = H) : H = n[4];
    let W;
    n[5] !== H ? (W = {
      enabled: H,
      watchWorkerDesktop: !0
    }, n[5] = H, n[6] = W) : W = n[6];
    const z = gYe(a, wc(r.header.id) ? r.header.id : void 0, W);
    let K, G, Y, Q, X, ee, te, ie, re;
    n[7] !== b || n[8] !== A || n[9] !== j.status || n[10] !== N || n[11] !== M.message || n[12] !== r || n[13] !== a.workspaceIdentifier || n[14] !== P ? (re = QN_({
      isCloudAgent: N,
      connectionState: P,
      machineReachabilityStatus: j.status
    }), ie = RpT({
      presentationKind: re,
      connectionState: P,
      resolverProgressMessage: M.message
    }), Q = Chx, X = a.workspaceIdentifier, ee = P, te = r, K = b, G = A, Y = PpT(re), n[7] = b, n[8] = A, n[9] = j.status, n[10] = N, n[11] = M.message, n[12] = r, n[13] = a.workspaceIdentifier, n[14] = P, n[15] = K, n[16] = G, n[17] = Y, n[18] = Q, n[19] = X, n[20] = ee, n[21] = te, n[22] = ie, n[23] = re) : (K = n[15], G = n[16], Y = n[17], Q = n[18], X = n[19], ee = n[20], te = n[21], ie = n[22], re = n[23]);
    const se = !Y;
    let oe;
    n[24] !== se ? (oe = {
      suppressed: se
    }, n[24] = se, n[25] = oe) : oe = n[25], Q(X, ee, te, K, G, oe);
    let le;
    n[26] !== p ? (le = () => p.toggleEditorPanelByUserIntent(), n[26] = p, n[27] = le) : le = n[27];
    const ce = le,
      [ae, de, ue, pe, me] = WM(p, Egx),
      fe = ae && r.header.source === "draft";
    let be;
    n[28] !== r.header.id || n[29] !== fe ? (be = {
      agentId: r.header.id,
      isDraft: fe
    }, n[28] = r.header.id, n[29] = fe, n[30] = be) : be = n[30], rpc(be);
    const ge = ae && (!pe || me),
      _e = YGi(),
      {
        openPalette: Ee
      } = wee();
    let ye;
    n[31] !== Ee ? (ye = () => Ee(), n[31] = Ee, n[32] = ye) : ye = n[32];
    const Te = ye;
    let Ce;
    n[33] !== de || n[34] !== p ? (Ce = () => {
      de && p.setEditorPanelFullscreen(!0, {
        entrypoint: "editor_panel_header"
      });
    }, n[33] = de, n[34] = p, n[35] = Ce) : Ce = n[35];
    const De = Ce;
    let Re;
    n[36] !== p ? (Re = () => p.setEditorPanelFullscreen(!1, {
      entrypoint: "editor_panel_header"
    }), n[36] = p, n[37] = Re) : Re = n[37];
    const Me = Re,
      Fe = Qe(iu);
    let we;
    n[38] !== r.header.id || n[39] !== Fe ? (we = () => void Fe.executeCommand(D_l, r.header.id).catch(Sr), n[38] = r.header.id, n[39] = Fe, n[40] = we) : we = n[40];
    const $e = we,
      Le = Qe(Zr),
      qe = Qe(Jp),
      Ue = Op(YZt),
      Pe = Op(M$l),
      Oe = Op(Ntv),
      Je = Op(oIs),
      it = Op(XZg),
      rt = ae ? it : Je,
      Ke = ji(a, dh);
    let nt;
    n[41] !== ae || n[42] !== r || n[43] !== Ke ? (nt = {
      editorPanelFullscreen: ae,
      panelAgentReference: r,
      tabPersistenceService: Ke
    }, n[41] = ae, n[42] = r, n[43] = Ke, n[44] = nt) : nt = n[44];
    const ze = EmT(nt);
    let ct;
    n[45] !== r || n[46] !== a ? (ct = {
      agentReference: r,
      agentWorkspace: a
    }, n[45] = r, n[46] = a, n[47] = ct) : ct = n[47];
    const {
        createSideChat: ht
      } = IKv(ct),
      xe = _l("cloud_agent_side_chats"),
      lt = cre(),
      He = r.header.subagentParentId?.trim() || void 0,
      Ne = He !== void 0 ? lt.getAgentHeader(He) : void 0;
    let tt;
    n[48] !== lt || n[49] !== xe || n[50] !== r.header ? (tt = nm => DNn({
      header: r.header,
      conversationData: nm.data,
      cloudSideChatsEnabled: xe,
      getAgentHeader: f0 => lt.getAgentHeader(f0)
    }), n[48] = lt, n[49] = xe, n[50] = r.header, n[51] = tt) : tt = n[51];
    const gt = zl(r.composerDataHandle, tt),
      pt = gt,
      mt = gt;
    let bt;
    n[52] !== ht ? (bt = () => {
      ht("", {
        creationMethod: "plus_menu_sidebar"
      });
    }, n[52] = ht, n[53] = bt) : bt = n[53];
    const It = bt;
    let Et;
    n[54] !== ht || n[55] !== pt ? (Et = nm => {
      !pt || nm.length === 0 || ht("", {
        creationMethod: "selection_menu_side_chat",
        initialMentions: nm
      });
    }, n[54] = ht, n[55] = pt, n[56] = Et) : Et = n[56];
    const Tt = Et,
      Gt = sSc(),
      jt = jh(z4e),
      Ft = ji(a, oji),
      Wt = ji(a, jC),
      nn = h === "configuration",
      tn = h === "main-bot",
      gn = GX_({
        header: r.header,
        parentHeader: Ne
      }) && !nn,
      Tn = _l(BIn),
      In = gn && Tn;
    let en;
    n[57] !== $ || n[58] !== Wt.remoteAuthority || n[59] !== r.header ? (en = pfx({
      remoteAuthority: Wt.remoteAuthority,
      header: r.header,
      machineKind: $
    }), n[57] = $, n[58] = Wt.remoteAuthority, n[59] = r.header, n[60] = en) : en = n[60];
    const wn = en,
      fn = r.header.id;
    let xn;
    n[61] !== Ke.manager || n[62] !== Ke.panes.tilingManager ? (xn = nm => {
      const f0 = Ke.manager.subscribeAll(nm),
        zR = Ke.panes.tilingManager.subscribeAll(nm);
      return () => {
        f0(), zR();
      };
    }, n[61] = Ke.manager, n[62] = Ke.panes.tilingManager, n[63] = xn) : xn = n[63];
    const di = xn;
    let Vn;
    n[64] !== Ke ? (Vn = () => Ke.getActiveTabId(), n[64] = Ke, n[65] = Vn) : Vn = n[65];
    const hi = rLt(di, Vn),
      [Ai, Ci] = Rou(null);
    let un;
    n[66] !== Ke ? (un = () => {
      const nm = Ke.getActiveTabId();
      return nm ? Ke.manager.getTab({
        groupId: Ds,
        tabId: nm
      })?.kind ?? null : null;
    }, n[66] = Ke, n[67] = un) : un = n[67];
    const Jn = rLt(di, un);
    let Pi;
    n[68] !== ae || n[69] !== Ke.manager || n[70] !== Ke.panes.tilingManager ? (Pi = () => {
      const nm = Ke.panes.tilingManager.getPanelIds().map(f0 => {
        const zR = Ke.manager.getGroup(f0)?.activeTabId;
        return zR ? Ke.manager.getTab({
          groupId: f0,
          tabId: zR
        })?.kind ?? null : null;
      });
      return agx({
        editorPanelFullscreen: ae,
        activePaneTabKinds: nm
      });
    }, n[68] = ae, n[69] = Ke.manager, n[70] = Ke.panes.tilingManager, n[71] = Pi) : Pi = n[71];
    const Mi = Pi,
      $n = rLt(di, Mi, Mi);
    let Nn;
    n[72] !== Jn ? (Nn = _gx(Jn), n[72] = Jn, n[73] = Nn) : Nn = n[73];
    const Gn = Nn;
    let Ei;
    n[74] !== Gn || n[75] !== Le || n[76] !== fn || n[77] !== r.composerDataHandle.composerId || n[78] !== r.header.source ? (Ei = {
      activeReviewSurface: Gn,
      analyticsService: Le,
      agentId: fn,
      agentSource: r.header.source,
      conversationId: r.composerDataHandle.composerId
    }, n[74] = Gn, n[75] = Le, n[76] = fn, n[77] = r.composerDataHandle.composerId, n[78] = r.header.source, n[79] = Ei) : Ei = n[79], bgx(Ei);
    let Pn;
    n[80] !== fn || n[81] !== ae || n[82] !== qe || n[83] !== nn || n[84] !== tn || n[85] !== d || n[86] !== Ke ? (Pn = nm => sgx(nm, {
      currentAgentId: fn,
      getLiveAgentId: d ? void 0 : () => qe.getActiveAgentId(),
      editorPanelFullscreen: ae,
      restrictEditorPanelToConfiguration: nn,
      restrictEditorPanelToMainBot: tn,
      isTabVisibleForAgent: (f0, zR) => Ke.isTabVisibleForAgent(f0, zR)
    }), n[80] = fn, n[81] = ae, n[82] = qe, n[83] = nn, n[84] = tn, n[85] = d, n[86] = Ke, n[87] = Pn) : Pn = n[87];
    const An = Pn;
    let zn, kn;
    n[88] !== d || n[89] !== Ke ? (zn = () => {
      d || Ke.applyAgentSwitchHeldForClosingCard();
    }, kn = [d, Ke], n[88] = d, n[89] = Ke, n[90] = zn, n[91] = kn) : (zn = n[90], kn = n[91]), pto(zn, kn);
    let Di, on;
    n[92] !== Ke ? (Di = () => () => Ke.applyAgentSwitchHeldForClosingCard(), on = [Ke], n[92] = Ke, n[93] = Di, n[94] = on) : (Di = n[93], on = n[94]), pto(Di, on);
    let Xt, vn;
    n[95] !== fn || n[96] !== ae || n[97] !== Ke ? (Xt = () => {
      if (!ae) {
        Ke.releaseAgentChatTab(fn);
        return;
      }
      Ke.ensureAgentChatTab(fn);
    }, vn = [fn, ae, Ke], n[95] = fn, n[96] = ae, n[97] = Ke, n[98] = Xt, n[99] = vn) : (Xt = n[98], vn = n[99]), Vmt(Xt, vn);
    let Hn;
    n[100] !== Ke.manager ? (Hn = () => ogx(Ke.manager.getAllTabs()), n[100] = Ke.manager, n[101] = Hn) : Hn = n[101];
    const Rn = Hn,
      Bn = rLt(di, Rn, Rn),
      Hi = ae && !Bn,
      vi = Qe(fC);
    let nr, $i;
    n[102] !== hi || n[103] !== Jn || n[104] !== vi ? (nr = () => (vi.setContext(SRl.key, hi), vi.setContext(cf.key, Jn), () => {
      vi.deleteContext(SRl.key), vi.deleteContext(cf.key);
    }), $i = [hi, Jn, vi], n[102] = hi, n[103] = Jn, n[104] = vi, n[105] = nr, n[106] = $i) : (nr = n[105], $i = n[106]), Vmt(nr, $i);
    const mi = Ien(r),
      _r = !mi;
    let rs;
    n[107] !== r || n[108] !== _r ? (rs = {
      enabled: _r,
      resolvedAgentReference: r
    }, n[107] = r, n[108] = _r, n[109] = rs) : rs = n[109];
    const As = B$s(rs),
      Wr = mi || As;
    let Ji;
    n[110] !== r.workspaceIdentifier || n[111] !== z.workerDesktopAvailable || n[112] !== a.workspaceIdentifier ? (Ji = CHg(r.workspaceIdentifier, a.workspaceIdentifier, z.workerDesktopAvailable), n[110] = r.workspaceIdentifier, n[111] = z.workerDesktopAvailable, n[112] = a.workspaceIdentifier, n[113] = Ji) : Ji = n[113];
    const gs = Ji,
      zs = yb("cloud_canvas_skill", r.header.source === "cloud");
    let Jr;
    n[114] !== j.status || n[115] !== r.header.id ? (Jr = {
      agentId: r.header.id,
      status: j.status
    }, n[114] = j.status, n[115] = r.header.id, n[116] = Jr) : Jr = n[116];
    const mo = Jr,
      ml = mto(mo);
    let Pa, Or;
    n[117] !== k || n[118] !== mo || n[119] !== I || n[120] !== P ? (Pa = () => {
      const nm = ml.current;
      ml.current = DpT({
        previous: nm,
        current: mo,
        workspaceConnected: P === "connected"
      }), MpT(nm, mo) && k && I();
    }, Or = [mo, k, P, I], n[117] = k, n[118] = mo, n[119] = I, n[120] = P, n[121] = Pa, n[122] = Or) : (Pa = n[121], Or = n[122]), Vmt(Pa, Or);
    const go = zu(r.header.environment);
    let $s;
    if (n[123] !== $ || n[124] !== go) {
      const nm = hKt(go);
      $s = nm !== void 0 && (pF(nm) === void 0 || $ !== "worker-without-cursor-server"), n[123] = $, n[124] = go, n[125] = $s;
    } else $s = n[125];
    const ha = $s;
    let Jo;
    n[126] !== go || n[127] !== re ? (Jo = YCs(go) && re !== "preparing", n[126] = go, n[127] = re, n[128] = Jo) : Jo = n[128];
    const Ol = Jo,
      Zs = ha && S,
      io = ha && k;
    let Yo;
    n[129] !== go ? (Yo = bA(go), n[129] = go, n[130] = Yo) : Yo = n[130];
    const nc = Yo,
      wo = IXT({
        header: r.header,
        parentHeader: Ne,
        isEnvironmentSetupAgent: mi
      }),
      bl = Wr && !nn && !tn,
      hl = !nc && !nn && !tn,
      Fi = gs && !nn && !tn;
    let Kn;
    n[131] !== r || n[132] !== tn ? (Kn = p9v(r) && !tn, n[131] = r, n[132] = tn, n[133] = Kn) : Kn = n[133];
    let dr;
    n[134] !== wo || n[135] !== In || n[136] !== nn || n[137] !== tn || n[138] !== gn || n[139] !== bl || n[140] !== hl || n[141] !== Fi || n[142] !== Kn ? (dr = {
      context: gn,
      projectAppPinned: In,
      environmentSetup: bl,
      changes: hl,
      desktop: Fi,
      browser: Kn,
      restrictEditorPanelToConfiguration: nn,
      restrictEditorPanelToMainBot: tn,
      panelReplacementAutoSeedPolicy: wo
    }, n[134] = wo, n[135] = In, n[136] = nn, n[137] = tn, n[138] = gn, n[139] = bl, n[140] = hl, n[141] = Fi, n[142] = Kn, n[143] = dr) : dr = n[143];
    const Gr = dr;
    let es;
    n[144] !== Ke ? (es = () => Ke.activateEnvironmentSetupTab({
      reviveDismissed: !1
    }), n[144] = Ke, n[145] = es) : es = n[145];
    const Si = es,
      Bs = r.header.id;
    let Cr, Hr;
    n[146] !== Gr || n[147] !== Si || n[148] !== As || n[149] !== mi || n[150] !== Bs || n[151] !== Ke ? (Cr = () => {
      Ke.reconcileEditorPanelAppTabs(Gr), rW_({
        agentId: Bs,
        hasGeneralizedEnvironmentSetupWorkspace: As,
        isDedicatedEnvironmentSetupAgent: mi,
        onReveal: Si
      });
    }, Hr = [Gr, Si, As, mi, Bs, Ke], n[146] = Gr, n[147] = Si, n[148] = As, n[149] = mi, n[150] = Bs, n[151] = Ke, n[152] = Cr, n[153] = Hr) : (Cr = n[152], Hr = n[153]), Vmt(Cr, Hr);
    let Us, _o;
    n[154] !== Jn || n[155] !== tn || n[156] !== Ke ? (Us = () => {
      !tn || Jn === Ot.MainBotTasks || Ke.activateApp("mainBotTasks", {
        activation: "default"
      });
    }, _o = [Jn, tn, Ke], n[154] = Jn, n[155] = tn, n[156] = Ke, n[157] = Us, n[158] = _o) : (Us = n[157], _o = n[158]), Vmt(Us, _o);
    let Li, cr;
    n[159] !== ae || n[160] !== p || n[161] !== tn ? (Li = () => {
      tn && ae && p.setEditorPanelFullscreen(!1);
    }, cr = [ae, p, tn], n[159] = ae, n[160] = p, n[161] = tn, n[162] = Li, n[163] = cr) : (Li = n[162], cr = n[163]), Vmt(Li, cr);
    let ar, Ki;
    n[164] !== Ke ? (ar = () => () => {
      Ke.clearEditorPanelAppTabAvailability();
    }, Ki = [Ke], n[164] = Ke, n[165] = ar, n[166] = Ki) : (ar = n[165], Ki = n[166]), Vmt(ar, Ki);
    let _s;
    n[167] !== Ke ? (_s = nm => {
      const f0 = Ke.onDidChangePtyConnecting(nm);
      return () => f0.dispose();
    }, n[167] = Ke, n[168] = _s) : _s = n[168];
    const Hs = _s;
    let Is;
    n[169] !== Ke.isPtyConnecting ? (Is = () => Ke.isPtyConnecting, n[169] = Ke.isPtyConnecting, n[170] = Is) : Is = n[170];
    const Ls = Is,
      xa = rLt(Hs, Ls, Ls);
    let pa;
    n[171] !== Ke ? (pa = () => {
      Ke.createTerminal();
    }, n[171] = Ke, n[172] = pa) : pa = n[172];
    const yl = pa;
    let fr;
    n[173] !== Ke ? (fr = () => {
      Ke.createBrowserTab();
    }, n[173] = Ke, n[174] = fr) : fr = n[174];
    const Qa = fr;
    let mc;
    n[175] !== Ke ? (mc = () => {
      Ke.createCanvasTab();
    }, n[175] = Ke, n[176] = mc) : mc = n[176];
    const Fc = mc;
    let ac;
    n[177] !== fn || n[178] !== Ke ? (ac = () => {
      Ke.activateApp("file", {
        agentId: fn
      });
    }, n[177] = fn, n[178] = Ke, n[179] = ac) : ac = n[179];
    const Bu = ac,
      Qd = jDc(a);
    let dd;
    n[180] !== Ke || n[181] !== Qd ? (dd = nm => {
      Ke.activateApp("project");
      const f0 = Ke.manager.getTab({
        groupId: Ds,
        tabId: GMe
      });
      Qd({
        source: nm,
        target: {
          kind: "section",
          requested: f0?.kind === Ot.Context ? f0.props.section : void 0
        }
      });
    }, n[180] = Ke, n[181] = Qd, n[182] = dd) : dd = n[182];
    const wd = dd;
    let Zd;
    n[183] !== wd ? (Zd = () => {
      wd("editor_new_tab_menu");
    }, n[183] = wd, n[184] = Zd) : Zd = n[184];
    const $h = Zd;
    let eo;
    n[185] !== wd ? (eo = () => {
      wd("editor_panel_empty_state");
    }, n[185] = wd, n[186] = eo) : eo = n[186];
    const Vl = eo;
    let Ms;
    n[187] !== Ke ? (Ms = () => {
      Ke.activateDiffTab();
    }, n[187] = Ke, n[188] = Ms) : Ms = n[188];
    const da = Ms;
    let fl;
    n[189] !== Ke ? (fl = () => {
      Ke.activateApp("mainBotTasks");
    }, n[189] = Ke, n[190] = fl) : fl = n[190];
    const ya = fl;
    let yc;
    n[191] !== Ke ? (yc = () => {
      Ke.activateEnvironmentSetupTab({
        reviveDismissed: !0
      });
    }, n[191] = Ke, n[192] = yc) : yc = n[192];
    const jd = yc;
    let Tm;
    n[193] !== Gr.changes || n[194] !== da || n[195] !== ya || n[196] !== Vl || n[197] !== Qa || n[198] !== Bu || n[199] !== yl || n[200] !== tn || n[201] !== gn ? (Tm = tn ? [{
      id: "tasks",
      label: pEe.label,
      icon: pEe.icon,
      onClick: ya
    }] : [...(gn ? [{
      id: "project",
      label: pee.label,
      icon: pee.icon,
      onClick: Vl
    }] : Gr.changes ? [{
      id: "changes",
      label: "Changes",
      icon: "git-pull-request",
      onClick: da
    }] : []), {
      id: "browser",
      label: "Browser",
      icon: "globe",
      onClick: Qa
    }, {
      id: "terminal",
      label: "Terminal",
      icon: U2t,
      onClick: yl
    }, {
      id: "file",
      label: "File",
      icon: "file",
      onClick: Bu
    }], n[193] = Gr.changes, n[194] = da, n[195] = ya, n[196] = Vl, n[197] = Qa, n[198] = Bu, n[199] = yl, n[200] = tn, n[201] = gn, n[202] = Tm) : Tm = n[202];
    const Jd = Tm;
    let Hd;
    n[203] !== Ke ? (Hd = nm => {
      Ke.createBrowserTab({
        focusOmnibar: !1,
        url: nm
      });
    }, n[203] = Ke, n[204] = Hd) : Hd = n[204];
    const fm = Hd;
    let xf;
    n[205] !== Ke ? (xf = nm => {
      Ke.showPullRequestTab(nm);
    }, n[205] = Ke, n[206] = xf) : xf = n[206];
    const C_ = xf;
    let bo;
    n[207] !== Ke ? (bo = nm => {
      Ke.activateFileTab({
        uriString: nm
      });
    }, n[207] = Ke, n[208] = bo) : bo = n[208];
    const cp = bo;
    let Ag;
    n[209] !== fn || n[210] !== Ke ? (Ag = nm => {
      Ke.openPlanTab({
        planId: nm.planId,
        title: nm.title,
        ownerAgentId: fn
      });
    }, n[209] = fn, n[210] = Ke, n[211] = Ag) : Ag = n[211];
    const jv = Ag;
    let _g;
    n[212] !== fn || n[213] !== Ke ? (_g = nm => {
      Ke.openSideChatTab({
        agentId: nm.agentId,
        ...(fn ? {
          ownerAgentId: fn
        } : {}),
        label: nm.label
      });
    }, n[212] = fn, n[213] = Ke, n[214] = _g) : _g = n[214];
    const Zg = _g;
    let ga;
    n[215] !== Ke ? (ga = nm => {
      Ke.pinTab(nm);
    }, n[215] = Ke, n[216] = ga) : ga = n[216];
    const th = ga;
    let Hh;
    n[217] !== hi || n[218] !== fn || n[219] !== Ft || n[220] !== th || n[221] !== Ai || n[222] !== r || n[223] !== Ci || n[224] !== Ke || n[225] !== a ? (Hh = {
      workspace: a,
      tabPersistenceService: Ke,
      fileDecorationService: Ft,
      activeEditorTabId: hi,
      currentAgentId: fn,
      resolvedAgentReference: r,
      handlePinPreviewTab: th,
      renamingTabId: Ai,
      setRenamingTabId: Ci
    }, n[217] = hi, n[218] = fn, n[219] = Ft, n[220] = th, n[221] = Ai, n[222] = r, n[223] = Ci, n[224] = Ke, n[225] = a, n[226] = Hh) : Hh = n[226];
    const {
      getTabPresentation: lb,
      editorPanelExternalDrop: s1
    } = ugx(Hh);
    Hfx(Ke.manager, Ds, fn);
    let yv;
    n[227] !== Ke ? (yv = () => {
      Ke.activateDesktopTab();
    }, n[227] = Ke, n[228] = yv) : yv = n[228];
    const $v = yv,
      qy = _l(U1r),
      V1 = N && qy && !nn;
    let fy;
    n[229] !== fn || n[230] !== Ke ? (fy = () => {
      Ke.openMachineTab({
        bcId: fn,
        ownerAgentId: fn
      });
    }, n[229] = fn, n[230] = Ke, n[231] = fy) : fy = n[231];
    const pS = fy;
    let o1, Af;
    n[232] !== hi || n[233] !== mi || n[234] !== Ke ? (o1 = () => {
      if (hi !== null) return;
      const nm = Ke.manager.getGroup(Ds);
      if (mi && (nm?.tabs.some(Igx) ?? !1)) {
        Ke.manager.setActive({
          groupId: Ds,
          force: !0,
          tabId: WMe
        });
        return;
      }
      Ke.ensureActiveEditorTab();
    }, Af = [hi, mi, Ke], n[232] = hi, n[233] = mi, n[234] = Ke, n[235] = o1, n[236] = Af) : (o1 = n[235], Af = n[236]), pto(o1, Af);
    let Cb, C1;
    n[237] !== Jn || n[238] !== fn || n[239] !== nn || n[240] !== Ke ? (Cb = () => {
      if (!nn) return;
      const nm = Jn;
      nm !== null && MRl(nm) || Ke.activateAgentScopedTabKind(Ot.File, fn);
    }, C1 = [nn, Jn, fn, Ke], n[237] = Jn, n[238] = fn, n[239] = nn, n[240] = Ke, n[241] = Cb, n[242] = C1) : (Cb = n[241], C1 = n[242]), pto(Cb, C1);
    let m_, Qm;
    n[243] !== fn || n[244] !== Ke ? (m_ = () => {
      Ke.ensureAgentTabStatesLoaded([fn]);
    }, Qm = [fn, Ke], n[243] = fn, n[244] = Ke, n[245] = m_, n[246] = Qm) : (m_ = n[245], Qm = n[246]), Vmt(m_, Qm);
    const Qf = xgx;
    let bf;
    n[247] !== Gt || n[248] !== g ? (bf = nm => {
      g && nm?.target instanceof Element && nm.target.closest(`[${Mou}]`) || Gt({
        respectFocusScope: !1
      });
    }, n[247] = Gt, n[248] = g, n[249] = bf) : bf = n[249];
    const pg = bf,
      [rf] = Rou(Agx),
      Ed = !l && xa;
    let zm;
    n[250] !== Ke.manager ? (zm = nm => Ke.manager.subscribeAll(nm), n[250] = Ke.manager, n[251] = zm) : zm = n[251];
    const Rg = zm;
    let Tb;
    n[252] !== Ke.manager ? (Tb = () => Ke.manager.findGroupIdForTab($O) !== void 0, n[252] = Ke.manager, n[253] = Tb) : Tb = n[253];
    const B_ = Tb,
      f_ = rLt(Rg, B_, B_);
    let $c;
    n[254] !== Ke.manager ? ($c = () => Ke.manager.findGroupIdForTab(WMe) !== void 0, n[254] = Ke.manager, n[255] = $c) : $c = n[255];
    const tm = $c,
      Ld = rLt(Rg, tm, tm);
    let Df;
    n[256] !== Ke.manager ? (Df = () => Ke.manager.findGroupIdForTab(HVe) !== void 0, n[256] = Ke.manager, n[257] = Df) : Df = n[257];
    const gm = Df,
      Nf = rLt(Rg, gm, gm);
    let a1;
    n[258] !== f_ || n[259] !== Nf || n[260] !== Ld ? (a1 = [], f_ && a1.push("changes"), Ld && a1.push("environment"), Nf && a1.push("desktop"), n[258] = f_, n[259] = Nf, n[260] = Ld, n[261] = a1) : a1 = n[261];
    const Er = a1;
    let Go;
    n[262] === Symbol.for("react.memo_cache_sentinel") ? (Go = {
      fallback: !1
    }, n[262] = Go) : Go = n[262];
    const Wi = Bcc(hye, Go);
    let Dn;
    n[263] !== Gr.browser || n[264] !== Gr.changes || n[265] !== Gr.environmentSetup || n[266] !== jt || n[267] !== gs || n[268] !== zs || n[269] !== fn || n[270] !== da || n[271] !== jd || n[272] !== pS || n[273] !== ya || n[274] !== $h || n[275] !== $v || n[276] !== Qa || n[277] !== Fc || n[278] !== Bu || n[279] !== It || n[280] !== yl || n[281] !== fm || n[282] !== cp || n[283] !== jv || n[284] !== C_ || n[285] !== Zg || n[286] !== Wi || n[287] !== Er || n[288] !== Pe || n[289] !== r || n[290] !== nn || n[291] !== tn || n[292] !== gn || n[293] !== V1 || n[294] !== mt || n[295] !== a ? (Dn = nm => d3(hfx, {
      agentWorkspace: a,
      agentId: fn,
      automationService: jt,
      defaultListHiddenAppIds: Er,
      hiddenAppIds: Wi ? Kmx : void 0,
      showSearch: !Wi,
      mainBotTasks: tn ? {
        label: pEe.label,
        icon: pEe.icon,
        onSelect: ya
      } : void 0,
      onActivateProject: gn ? $h : void 0,
      onActivateChanges: da,
      onActivateDesktop: $v,
      onActivateEnvironment: jd,
      onActivateMachine: pS,
      onCreateBrowserTab: Qa,
      onCreateCanvasTab: Fc,
      onCreateFileTab: Bu,
      onCreateSideChat: It,
      onCreateTerminalTab: yl,
      showBrowserAction: Gr.browser,
      showCanvasAction: h9v(r, zs),
      onNavigateToUrl: fm,
      onOpenChange: nm.onOpenChange,
      onOpenFile: cp,
      onOpenPlan: jv,
      onOpenSideChat: Zg,
      onOpenPullRequest: C_,
      open: nm.open,
      pinned: nm.pinned,
      shortcutLabel: Pe,
      showChangesAction: Gr.changes,
      showDesktopAction: gs && !nn,
      showEnvironmentAction: Gr.environmentSetup,
      showMachineAction: V1,
      showSideChatAction: mt
    }), n[263] = Gr.browser, n[264] = Gr.changes, n[265] = Gr.environmentSetup, n[266] = jt, n[267] = gs, n[268] = zs, n[269] = fn, n[270] = da, n[271] = jd, n[272] = pS, n[273] = ya, n[274] = $h, n[275] = $v, n[276] = Qa, n[277] = Fc, n[278] = Bu, n[279] = It, n[280] = yl, n[281] = fm, n[282] = cp, n[283] = jv, n[284] = C_, n[285] = Zg, n[286] = Wi, n[287] = Er, n[288] = Pe, n[289] = r, n[290] = nn, n[291] = tn, n[292] = gn, n[293] = V1, n[294] = mt, n[295] = a, n[296] = Dn) : Dn = n[296];
    const Oi = Dn,
      or = mto(null);
    let ns;
    n[297] !== Ke ? (ns = nm => {
      if (!nm) return;
      or.current = nm;
      const f0 = Ke.onDidRequestEditorPanelFocus(() => nm.focus());
      return () => {
        or.current = null, f0.dispose();
      };
    }, n[297] = Ke, n[298] = ns) : ns = n[298];
    const Ea = ns;
    Bfx(or, hi, Ke.panes.tilingManager);
    let xo;
    n[299] !== Ke ? (xo = nm => Ke.showPullRequestTab(nm, {
      preview: !0
    }), n[299] = Ke, n[300] = xo) : xo = n[300];
    const va = xo;
    let Ml;
    n[301] !== f || n[302] !== ze.composerDataHandle ? (Ml = {
      composerEventService: f,
      composerHandle: ze.composerDataHandle
    }, n[301] = f, n[302] = ze.composerDataHandle, n[303] = Ml) : Ml = n[303];
    let sd;
    n[304] !== Tt || n[305] !== Oe || n[306] !== da || n[307] !== ze || n[308] !== Ed || n[309] !== c || n[310] !== r || n[311] !== va || n[312] !== pt || n[313] !== Ml || n[314] !== a ? (sd = {
      workspace: a,
      resolvedAgentReference: r,
      messageTargetAgentReference: ze,
      inputComposer: Ml,
      isResizing: c,
      isPtyConnecting: Ed,
      designModeShortcut: Oe,
      showPrTabForPrUrl: va,
      activateDiffTab: da,
      selectionMenuSideChatAvailable: pt,
      createSideChatFromSelectionMentions: Tt
    }, n[304] = Tt, n[305] = Oe, n[306] = da, n[307] = ze, n[308] = Ed, n[309] = c, n[310] = r, n[311] = va, n[312] = pt, n[313] = Ml, n[314] = a, n[315] = sd) : sd = n[315];
    const hh = sd;
    let Qp;
    n[316] !== An || n[317] !== Ke ? (Qp = cpx(Ke, An), n[316] = An, n[317] = Ke, n[318] = Qp) : Qp = n[318];
    const $f = Qp;
    let $b;
    n[319] !== Te || n[320] !== ge || n[321] !== _e ? ($b = ge ? TJi(Vou, {
      children: [d3(Srn, {
        fillHeight: !0
      }), d3("div", {
        ...{
          0: {
            className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-5yr21d"
          },
          1: {
            className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-5yr21d glass-1eyz0e"
          }
        }[!_e << 0],
        children: d3(lWb, {
          onSearchClick: Te,
          toggle: d3(pWb, {
            tooltipPlacement: "bottom"
          }),
          tooltipPlacement: "bottom"
        })
      })]
    }) : null, n[319] = Te, n[320] = ge, n[321] = _e, n[322] = $b) : $b = n[322];
    const Sl = $b;
    let sl;
    n[323] !== y || n[324] !== T || n[325] !== $e || n[326] !== M.detail || n[327] !== Ol || n[328] !== Zs || n[329] !== ie ? (sl = Zs && TJi(Vou, {
      children: [d3(ggx, {
        detail: M.detail,
        label: ie,
        onViewDetails: Ol ? $e : void 0
      }), y && d3(Fn, {
        onClick: T,
        size: "md",
        variant: "outline",
        children: "Cancel"
      })]
    }), n[323] = y, n[324] = T, n[325] = $e, n[326] = M.detail, n[327] = Ol, n[328] = Zs, n[329] = ie, n[330] = sl) : sl = n[330];
    let yf;
    n[331] !== w || n[332] !== I || n[333] !== io || n[334] !== re ? (yf = io && d3(vgx, {
      kind: re,
      failureMessage: w,
      onReconnect: () => {
        I({
          userInitiated: !0
        });
      }
    }), n[331] = w, n[332] = I, n[333] = io, n[334] = re, n[335] = yf) : yf = n[335];
    let sf;
    n[336] !== wn || n[337] !== a ? (sf = wn && d3(kpx, {
      agentWorkspace: a
    }), n[336] = wn, n[337] = a, n[338] = sf) : sf = n[338];
    let Rf;
    n[339] !== ae || n[340] !== de || n[341] !== rt || n[342] !== De || n[343] !== Me || n[344] !== tn ? (Rf = !tn && (ae || de) && d3(Cs, {
      content: d3(to, {
        shortcut: rt,
        title: ae ? "Exit Full Screen" : "Enter Full Screen"
      }),
      placement: "bottom",
      sameAxisOnly: !0,
      children: d3(co, {
        "aria-label": ae ? "Exit Full Screen" : "Enter Full Screen",
        "data-panel-toggle": "fullscreen",
        icon: ae ? "arrows-contract-simple" : "arrows-expand-simple",
        onClick: ae ? Me : De,
        size: FNt,
        iconSize: BNt
      })
    }), n[339] = ae, n[340] = de, n[341] = rt, n[342] = De, n[343] = Me, n[344] = tn, n[345] = Rf) : Rf = n[345];
    let l1;
    n[346] !== ae || n[347] !== ce || n[348] !== _ || n[349] !== Ue ? (l1 = !ae || _ ? d3(fHn, {
      onToggle: ce,
      panelShortcut: Ue,
      tooltipPlacement: "bottom",
      tooltipSameAxisOnly: !0,
      variant: "hide"
    }) : null, n[346] = ae, n[347] = ce, n[348] = _, n[349] = Ue, n[350] = l1) : l1 = n[350];
    let Gk;
    n[351] !== sl || n[352] !== yf || n[353] !== sf || n[354] !== Rf || n[355] !== l1 ? (Gk = TJi(Vou, {
      children: [sl, yf, sf, Rf, l1]
    }), n[351] = sl, n[352] = yf, n[353] = sf, n[354] = Rf, n[355] = l1, n[356] = Gk) : Gk = n[356];
    const wI = Gk;
    let Eb;
    n[357] !== pg || n[358] !== rf || n[359] !== Rg ? (Eb = d3(EVw, {
      onContentClickCapture: pg,
      store: rf,
      subscribeTabChanges: Rg
    }), n[357] = pg, n[358] = rf, n[359] = Rg, n[360] = Eb) : Eb = n[360];
    let Gw;
    n[361] === Symbol.for("react.memo_cache_sentinel") ? (Gw = {
      0: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d"
      },
      2: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-1masoif glass-xw89j2 glass-4joot7 glass-1qsw9wy glass-16fucec glass-1ahifba glass-me8ptd glass-12w9bfk glass-aqsmq7 glass-4wkmsb glass-1ys8gui glass-7v8fk2"
      },
      1: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-j97gi7"
      },
      3: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-xw89j2 glass-4joot7 glass-1qsw9wy glass-16fucec glass-1ahifba glass-me8ptd glass-12w9bfk glass-aqsmq7 glass-4wkmsb glass-1ys8gui glass-7v8fk2 glass-j97gi7"
      }
    }, n[361] = Gw) : Gw = n[361];
    const GC = Gw[!!Hi << 1 | !!(Hi && i) << 0];
    let TT;
    n[362] !== l || n[363] !== r.header.id || n[364] !== a.workspaceIdentifier.id ? (TT = wfx({
      isLocal: l,
      agentId: r.header.id,
      workspaceId: a.workspaceIdentifier.id
    }), n[362] = l, n[363] = r.header.id, n[364] = a.workspaceIdentifier.id, n[365] = TT) : TT = n[365];
    let p0;
    n[366] !== fn || n[367] !== s1 || n[368] !== Jd || n[369] !== An || n[370] !== lb || n[371] !== pg || n[372] !== Sl || n[373] !== Oi || n[374] !== nn || n[375] !== Ke || n[376] !== wI ? (p0 = d3(yfx, {
      currentAgentId: fn,
      emptyStateActions: Jd,
      editorPanelExternalDrop: s1,
      getTabPresentation: lb,
      leadingSection: Sl,
      onTabContentClickCapture: pg,
      onTabsEmptySpaceContextMenu: Qf,
      renderNewTabMenu: Oi,
      restrictEditorPanelToConfiguration: nn,
      tabFilter: An,
      tabPersistenceService: Ke,
      trailingSection: wI
    }), n[366] = fn, n[367] = s1, n[368] = Jd, n[369] = An, n[370] = lb, n[371] = pg, n[372] = Sl, n[373] = Oi, n[374] = nn, n[375] = Ke, n[376] = wI, n[377] = p0) : p0 = n[377];
    let CI;
    n[378] !== pg || n[379] !== TT || n[380] !== p0 || n[381] !== Ke.manager ? (CI = d3(RDt.Root, {
      className: "editor-panel-tab-root",
      manager: Ke.manager,
      stylexStyles: Kou.tabSystemRoot,
      variant: "editor-panel",
      onClickCapture: pg,
      children: p0
    }, TT), n[378] = pg, n[379] = TT, n[380] = p0, n[381] = Ke.manager, n[382] = CI) : CI = n[382];
    let fx;
    n[383] !== rf || n[384] !== CI ? (fx = d3(sBv, {
      value: rf,
      children: CI
    }), n[383] = rf, n[384] = CI, n[385] = fx) : fx = n[385];
    let m0;
    n[386] !== Ea || n[387] !== GC || n[388] !== fx ? (m0 = d3("div", {
      ...GC,
      "data-perf-surface": "editor-panel",
      ref: Ea,
      tabIndex: -1,
      children: fx
    }), n[386] = Ea, n[387] = GC, n[388] = fx, n[389] = m0) : m0 = n[389];
    let TI;
    n[390] !== i || n[391] !== s || n[392] !== $n || n[393] !== o || n[394] !== ue || n[395] !== u || n[396] !== r ? (TI = $n && !ue ? d3(Tmx, {
      dynamicIslandActive: i,
      editorPanelFocusedRef: s,
      onDynamicIslandActiveChange: u,
      promptDismissRef: o,
      resolvedAgentReference: r
    }) : null, n[390] = i, n[391] = s, n[392] = $n, n[393] = o, n[394] = ue, n[395] = u, n[396] = r, n[397] = TI) : TI = n[397];
    let sE;
    n[398] !== $n || n[399] !== ue ? (sE = $n && ue ? d3(Cmx, {}) : null, n[398] = $n, n[399] = ue, n[400] = sE) : sE = n[400];
    let EI;
    n[401] !== hh || n[402] !== Eb || n[403] !== m0 || n[404] !== TI || n[405] !== sE ? (EI = TJi(Aen.Provider, {
      value: hh,
      children: [Eb, m0, TI, sE]
    }), n[401] = hh, n[402] = Eb, n[403] = m0, n[404] = TI, n[405] = sE, n[406] = EI) : EI = n[406];
    const qR = EI;
    let iA;
    return n[407] !== $f || n[408] !== qR ? (iA = d3(uhc, {
      value: $f,
      children: qR
    }), n[407] = $f, n[408] = qR, n[409] = iA) : iA = n[409], iA;
  });
function wgx() {}
function Cgx(t) {
  return [t.editorPanelWidth, t.editorPanelPendingResize, t.maxEditorPanelWidth, t.editorPanelFullscreen];
}