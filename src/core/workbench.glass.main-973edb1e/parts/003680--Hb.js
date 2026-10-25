function $Hb(t) {
  const e = hJI(103),
    {
      agentHeader: n,
      cloudAgentId: i,
      composerDataHandle: r,
      copyRequestIdOverride: s,
      onClose: o,
      closeDisabled: a,
      closeShortcut: l,
      isPinned: c,
      onPin: u,
      onUnpin: d,
      pinShortcut: h,
      onRename: p,
      onMarkRead: f,
      onMarkUnread: g,
      migrationTargets: _,
      onMigrate: b,
      onConvertToProject: y,
      onDuplicate: S,
      onExportChat: k,
      onCopyMessages: w,
      onShareChat: T,
      onOpenInNewWindow: I,
      openInNewWindowEnabled: A,
      openInNewWindowShortcut: P,
      onSplitRight: M,
      splitRightShortcut: N,
      onSplitDown: O,
      splitDownShortcut: U,
      onArchive: j,
      archiveShortcut: $
    } = t,
    H = c === void 0 ? !1 : c,
    W = A === void 0 ? !1 : A,
    z = DOi(),
    K = k7l(),
    G = YAt(),
    Y = Qe(Fv),
    Q = Qe(tg);
  let X;
  e[0] !== Y ? (X = Y.getWebsiteUrl(), e[0] = Y, e[1] = X) : X = e[1];
  const ee = X,
    te = _l("shared_chats"),
    ie = _l("cloud_team_projects");
  let re;
  e[2] !== te ? (re = QFe() && te, e[2] = te, e[3] = re) : re = e[3];
  const se = re,
    oe = IpC(),
    le = zl(r, yJI),
    {
      activeBranchLabels: ce
    } = G$(n),
    ae = zu(n?.isArchived ?? jHb),
    de = zu(n?.hasUnreadMessages ?? jHb),
    ue = GHs(n),
    pe = Gm(n?.sharedProjectRootId),
    me = vJI(n),
    fe = Qe(tsu);
  let be;
  e[4] !== le || e[5] !== s ? (be = bJI({
    defaultRequestId: QK_(le),
    override: s
  }), e[4] = le, e[5] = s, e[6] = be) : be = e[6];
  const ge = be,
    _e = z && n?.id ? n.id : void 0;
  let Ee;
  e[7] !== i || e[8] !== le.createdFromBackgroundAgentBcId || e[9] !== le.latestChatGenerationUUID ? (Ee = () => le.latestChatGenerationUUID ?? le.createdFromBackgroundAgentBcId ?? i, e[7] = i, e[8] = le.createdFromBackgroundAgentBcId, e[9] = le.latestChatGenerationUUID, e[10] = Ee) : Ee = e[10];
  const ye = Ee;
  let Te;
  e[11] !== G || e[12] !== ge ? (Te = () => {
    ge && G(ge);
  }, e[11] = G, e[12] = ge, e[13] = Te) : Te = e[13];
  const Ce = Te;
  let De;
  e[14] !== _e || e[15] !== G ? (De = () => {
    _e && G(_e);
  }, e[14] = _e, e[15] = G, e[16] = De) : De = e[16];
  const Re = De;
  let Me;
  e[17] !== ce || e[18] !== G ? (Me = () => {
    ce && G(ce);
  }, e[17] = ce, e[18] = G, e[19] = Me) : Me = e[19];
  const Fe = Me;
  let we;
  e[20] !== me || e[21] !== fe ? (we = () => {
    me && fe.copyPreferredLink(me);
  }, e[20] = me, e[21] = fe, e[22] = we) : we = e[22];
  const $e = we;
  let Le;
  e[23] !== i || e[24] !== K || e[25] !== ee ? (Le = () => {
    i && K(OEt(i, ee));
  }, e[23] = i, e[24] = K, e[25] = ee, e[26] = Le) : Le = e[26];
  const qe = Le;
  let Ue;
  e[27] !== i || e[28] !== G ? (Ue = () => {
    i && G(pgl(i));
  }, e[27] = i, e[28] = G, e[29] = Ue) : Ue = e[29];
  const Pe = Ue;
  let Oe;
  e[30] !== i || e[31] !== G || e[32] !== ee ? (Oe = () => {
    i && G(OEt(i, ee));
  }, e[30] = i, e[31] = G, e[32] = ee, e[33] = Oe) : Oe = e[33];
  const Je = Oe;
  let it;
  e[34] !== ye || e[35] !== K ? (it = () => {
    const ct = ye();
    if (!ct) return;
    const ht = ct.startsWith("bc-");
    K(ht ? `http://go/prompts/?conversationId=${ct}` : `http://go/prompts/?requestId=${ct}`);
  }, e[34] = ye, e[35] = K, e[36] = it) : it = e[36];
  const rt = it;
  let Ke;
  e[37] !== ye || e[38] !== K ? (Ke = () => {
    const ct = ye();
    ct && K(`http://go/logs/${ct}`);
  }, e[37] = ye, e[38] = K, e[39] = Ke) : Ke = e[39];
  const nt = Ke;
  let ze;
  e: {
    if (!n) {
      let ht;
      e[40] !== a || e[41] !== l || e[42] !== i || e[43] !== qe || e[44] !== o || e[45] !== O || e[46] !== M || e[47] !== U || e[48] !== N ? (ht = BHs("panel", {
        splitDown: O ? {
          onSelect: O,
          shortcut: U
        } : void 0,
        splitRight: M ? {
          onSelect: M,
          shortcut: N
        } : void 0,
        openInWeb: i ? {
          onSelect: qe
        } : void 0,
        closePanel: o ? {
          onSelect: o,
          disabled: a,
          shortcut: l
        } : void 0
      }), e[40] = a, e[41] = l, e[42] = i, e[43] = qe, e[44] = o, e[45] = O, e[46] = M, e[47] = U, e[48] = N, e[49] = ht) : ht = e[49], ze = ht;
      break e;
    }
    let ct;
    if (e[50] !== n || e[51] !== _e || e[52] !== $ || e[53] !== ce || e[54] !== a || e[55] !== l || e[56] !== i || e[57] !== le.subagentParentComposerId || e[58] !== ye || e[59] !== Re || e[60] !== Fe || e[61] !== Pe || e[62] !== Je || e[63] !== $e || e[64] !== Ce || e[65] !== qe || e[66] !== nt || e[67] !== rt || e[68] !== de || e[69] !== ae || e[70] !== ue || e[71] !== H || e[72] !== _ || e[73] !== j || e[74] !== o || e[75] !== y || e[76] !== w || e[77] !== S || e[78] !== k || e[79] !== f || e[80] !== g || e[81] !== b || e[82] !== I || e[83] !== u || e[84] !== p || e[85] !== T || e[86] !== O || e[87] !== M || e[88] !== d || e[89] !== W || e[90] !== P || e[91] !== h || e[92] !== me || e[93] !== oe || e[94] !== ge || e[95] !== se || e[96] !== pe || e[97] !== z || e[98] !== U || e[99] !== N || e[100] !== ie || e[101] !== Q) {
      const ht = LHi(n, {
          projectPinningEnabled: oe,
          subagentInfoParentComposerId: le.subagentParentComposerId
        }),
        xe = ue ? {
          ...ht,
          rename: !1
        } : ht,
        lt = ye(),
        He = xe.copyChat ? FHs({
          copyAgentId: _e ? Re : void 0,
          copyRequestId: ge ? Ce : void 0,
          copyBranch: ce ? Fe : void 0,
          copyPullRequestLink: me ? $e : void 0,
          copyTranscript: w,
          copyWebLink: i ? Je : void 0,
          copyDeeplink: i ? Pe : void 0
        }) : [],
        Ne = H ? d : u,
        tt = de ? f : g,
        ot = u2c({
          id: n.id,
          source: n.source,
          sharedProjectRootId: pe,
          isOwnedByDifferentTeamMember: n.isOwnedByDifferentTeamMember
        }, ie),
        gt = b && _ ? x3c({
          targets: _,
          noTargetsReason: p7l({
            header: n,
            workspaceMetadataService: Q,
            targets: _
          }),
          onSelectTarget: b
        }) : void 0;
      ct = BHs("panel", {
        capabilities: xe,
        isPinned: H,
        isArchived: ae,
        hasUnreadMessages: de,
        splitDown: O ? {
          onSelect: O,
          shortcut: U
        } : void 0,
        splitRight: M ? {
          onSelect: M,
          shortcut: N
        } : void 0,
        pin: Ne ? {
          onSelect: Ne,
          shortcut: h
        } : void 0,
        rename: p ? {
          onSelect: p
        } : void 0,
        markReadUnread: tt ? {
          onSelect: tt
        } : void 0,
        moveItems: gt,
        convertToProject: y ? {
          onSelect: y
        } : void 0,
        openInNewWindow: I && W ? {
          onSelect: I,
          shortcut: P
        } : void 0,
        fork: S ? {
          onSelect: S
        } : void 0,
        copyItems: He,
        share: se && T ? {
          onSelect: T
        } : void 0,
        exportAgent: k ? {
          onSelect: k
        } : void 0,
        openInWeb: i ? {
          onSelect: qe
        } : void 0,
        archive: j ? {
          label: ot.label,
          icon: ot.icon,
          onSelect: j,
          shortcut: $
        } : void 0,
        closePanel: o ? {
          onSelect: o,
          disabled: a,
          shortcut: l
        } : void 0,
        openPromptQuality: z && lt ? {
          onSelect: rt
        } : void 0,
        openDatadog: z && lt ? {
          onSelect: nt
        } : void 0
      }), e[50] = n, e[51] = _e, e[52] = $, e[53] = ce, e[54] = a, e[55] = l, e[56] = i, e[57] = le.subagentParentComposerId, e[58] = ye, e[59] = Re, e[60] = Fe, e[61] = Pe, e[62] = Je, e[63] = $e, e[64] = Ce, e[65] = qe, e[66] = nt, e[67] = rt, e[68] = de, e[69] = ae, e[70] = ue, e[71] = H, e[72] = _, e[73] = j, e[74] = o, e[75] = y, e[76] = w, e[77] = S, e[78] = k, e[79] = f, e[80] = g, e[81] = b, e[82] = I, e[83] = u, e[84] = p, e[85] = T, e[86] = O, e[87] = M, e[88] = d, e[89] = W, e[90] = P, e[91] = h, e[92] = me, e[93] = oe, e[94] = ge, e[95] = se, e[96] = pe, e[97] = z, e[98] = U, e[99] = N, e[100] = ie, e[101] = Q, e[102] = ct;
    } else ct = e[102];
    ze = ct;
  }
  return ze;
}
function yJI(t) {
  const e = t?.data;
  return {
    createdFromBackgroundAgentBcId: e?.createdFromBackgroundAgent?.bcId,
    chatGenerationUUID: e?.chatGenerationUUID,
    latestCloudAgentTurnRequestId: e?.latestCloudAgentTurnRequestId,
    latestChatGenerationUUID: e?.latestChatGenerationUUID,
    subagentParentComposerId: e?.subagentInfo?.parentComposerId
  };
}
import { jsx as HP, jsxs as HZi } from "./react-runtime/react/esm-jsx-runtime-production.js";
var SJI = {
    WebkitAppRegion: "no-drag"
  },
  isu = {
    panel: {
      kaIpWk: "glass-2u8bby",
      kjBf7l: "glass-1uczgqu glass-1r2w6ik",
      kSiTet: "glass-iicj5s glass-6yfh4y glass-6na7tv glass-17pzsyr",
      "--glass-agent-conversation-tiling-panel-actions-opacity": "glass-nkma9n glass-casa8a",
      "--glass-agent-conversation-tiling-panel-actions-pointer-events": "glass-5m3299 glass-1c4wxm8",
      $$css: !0
    },
    menuTrigger: {
      kWkggS: "glass-jbqb8w glass-1eethpc glass-1r7g0xe glass-1536nay",
      kMwMTN: "glass-1mh7f6w glass-v1b3dp glass-53eerz glass-6968ae",
      $$css: !0
    },
    showPanelButton: {
      km5ZXQ: "glass-16gtfvg",
      $$css: !0
    }
  };
function HHb(t) {
  const e = jon(4),
    {
      isMenuOpen: n,
      stripHovered: i,
      children: r
    } = t,
    s = zu(i),
    o = n || void 0,
    a = s || void 0;
  let l;
  return e[0] !== r || e[1] !== o || e[2] !== a ? (l = HP("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-5yr21d glass-1k6c0qy glass-1m32lvu glass-1secxxd glass-enthtx glass-5ezgyq glass-qx21hm glass-1ixezxn glass-fs9d6b",
    "data-menu-open": o,
    "data-strip-hovered": a,
    children: r
  }), e[0] = r, e[1] = o, e[2] = a, e[3] = l) : l = e[3], l;
}
function WHb(t) {
  const e = jon(24),
    {
      agentId: n,
      menuItems: i,
      isMenuOpen: r,
      onMenuOpenChange: s,
      onToggleTileFullscreen: o,
      onOpenFilesPanel: a,
      onEnterEditorPanelFullscreen: l,
      onShowPanel: c,
      showFilesButton: u,
      showPanelButton: d
    } = t,
    h = Op(sJg),
    p = Op(YZt),
    f = Op(oIs),
    g = Op(q6i);
  let _;
  e[0] !== n || e[1] !== o || e[2] !== h ? (_ = n !== void 0 ? HP(Cs, {
    content: HP(to, {
      shortcut: h,
      title: "Toggle Fullscreen"
    }),
    placement: "bottom",
    sameAxisOnly: !0,
    children: HP(co, {
      "aria-label": "Toggle Fullscreen",
      icon: "arrows-expand-simple",
      iconSize: "base",
      onClick: T => {
        T.stopPropagation(), o(n);
      },
      onMouseDown: CJI,
      size: "md"
    })
  }) : null, e[0] = n, e[1] = o, e[2] = h, e[3] = _) : _ = e[3];
  let b;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = ohC(), e[4] = b) : b = e[4];
  let y;
  e[5] !== r || e[6] !== i || e[7] !== s ? (y = HP(DHb, {
    ariaLabel: b,
    items: i,
    onOpenChange: s,
    onTriggerMouseDown: wJI,
    open: r,
    triggerStyle: isu.menuTrigger,
    triggerSize: "md"
  }), e[5] = r, e[6] = i, e[7] = s, e[8] = y) : y = e[8];
  let S;
  e[9] !== _ || e[10] !== y ? (S = HZi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-ed5q8v glass-7ac4me glass-19991ni glass-gdialr glass-6tor67",
    children: [_, y]
  }), e[9] = _, e[10] = y, e[11] = S) : S = e[11];
  let k;
  e[12] !== f || e[13] !== l || e[14] !== a || e[15] !== c || e[16] !== g || e[17] !== u || e[18] !== d || e[19] !== p ? (k = u || d ? HZi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-67bb7w",
    children: [u ? HP(Cs, {
      content: HP(to, {
        shortcut: g,
        title: "Browse Files"
      }),
      placement: "bottom",
      sameAxisOnly: !0,
      children: HP(co, {
        "aria-label": "Browse Files",
        icon: "file",
        iconSize: "base",
        onClick: T => {
          T.stopPropagation(), a?.();
        },
        onMouseDown: kJI,
        size: "md"
      })
    }) : null, d ? HP(fHn, {
      buttonStyle: isu.showPanelButton,
      enterFullscreenShortcut: f,
      onEnterEditorPanelFullscreen: l,
      onToggle: c,
      panelShortcut: p,
      stopPropagation: !0,
      variant: "show"
    }) : null]
  }) : null, e[12] = f, e[13] = l, e[14] = a, e[15] = c, e[16] = g, e[17] = u, e[18] = d, e[19] = p, e[20] = k) : k = e[20];
  let w;
  return e[21] !== S || e[22] !== k ? (w = HZi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1c4vz4f glass-2lah0s glass-dl72j9",
    "data-component": "tile-header-actions",
    style: SJI,
    children: [S, k]
  }), e[21] = S, e[22] = k, e[23] = w) : w = e[23], w;
}
function kJI(t) {
  t.stopPropagation();
}
function wJI(t) {
  t.stopPropagation();
}
function CJI(t) {
  t.stopPropagation();
}
function GHb(t) {
  const e = jon(22),
    {
      agentHeader: n,
      agentReference: i,
      menuBindings: r
    } = t,
    {
      duplicate: s,
      exportChat: o,
      shareChat: a,
      copyMessages: l,
      openInNewWindow: c,
      openInNewWindowEnabled: u
    } = Wjb(i),
    d = Op(cIs),
    h = Op(uIs),
    p = Op(lIs),
    f = Op(DHl),
    g = Op(PHl);
  let _;
  return e[0] !== n || e[1] !== i?.composerDataHandle || e[2] !== g || e[3] !== l || e[4] !== s || e[5] !== o || e[6] !== r.closeDisabled || e[7] !== r.isPinned || e[8] !== r.onClose || e[9] !== r.onPin || e[10] !== r.onRename || e[11] !== r.onSplitDown || e[12] !== r.onSplitRight || e[13] !== r.onUnpin || e[14] !== c || e[15] !== u || e[16] !== f || e[17] !== p || e[18] !== a || e[19] !== h || e[20] !== d ? (_ = n ? {
    agentHeader: n,
    cloudAgentId: n.source === "cloud" ? n.id : void 0,
    composerDataHandle: i?.composerDataHandle,
    onClose: r.onClose,
    closeDisabled: r.closeDisabled,
    closeShortcut: g,
    isPinned: r.isPinned,
    onPin: r.onPin,
    onUnpin: r.onUnpin,
    pinShortcut: p,
    onRename: r.onRename,
    onCopyMessages: l,
    onDuplicate: s,
    onExportChat: o,
    onShareChat: a,
    onOpenInNewWindow: c,
    openInNewWindowEnabled: u,
    openInNewWindowShortcut: f,
    onSplitRight: r.onSplitRight,
    splitRightShortcut: d,
    onSplitDown: r.onSplitDown,
    splitDownShortcut: h
  } : {
    onClose: r.onClose,
    closeDisabled: r.closeDisabled,
    closeShortcut: g,
    onSplitRight: r.onSplitRight,
    splitRightShortcut: d,
    onSplitDown: r.onSplitDown,
    splitDownShortcut: h
  }, e[0] = n, e[1] = i?.composerDataHandle, e[2] = g, e[3] = l, e[4] = s, e[5] = o, e[6] = r.closeDisabled, e[7] = r.isPinned, e[8] = r.onClose, e[9] = r.onPin, e[10] = r.onRename, e[11] = r.onSplitDown, e[12] = r.onSplitRight, e[13] = r.onUnpin, e[14] = c, e[15] = u, e[16] = f, e[17] = p, e[18] = a, e[19] = h, e[20] = d, e[21] = _) : _ = e[21], $Hb(_);
}
function TJI(t) {
  const e = jon(38),
    {
      agentTitleTab: n,
      data: i,
      dragHandleRef: r,
      leadingControls: s,
      menuBindings: o,
      onActivateAgent: a,
      onToggleTileFullscreen: l,
      onOpenFilesPanel: c,
      onEnterEditorPanelFullscreen: u,
      onShowPanel: d,
      showFilesButton: h,
      showPanelButton: p
    } = t,
    f = i.kind === "agent" ? i.agentId : void 0,
    g = tq(f),
    _ = g.kind === "ready" ? g.agentReference : void 0,
    b = n?.header ?? _?.header,
    [y, S] = W8e(!1),
    [k] = W8e(EJI);
  let w;
  e[0] !== k ? (w = W => k.set(W), e[0] = k, e[1] = w) : w = e[1];
  const T = w;
  let I;
  e[2] !== o || e[3] !== _ || e[4] !== b ? (I = {
    agentHeader: b,
    agentReference: _,
    menuBindings: o
  }, e[2] = o, e[3] = _, e[4] = b, e[5] = I) : I = e[5];
  const A = GHb(I);
  let P;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (P = HP(sru, {}), e[6] = P) : P = e[6];
  let M;
  e[7] !== f || e[8] !== y || e[9] !== A || e[10] !== u || e[11] !== c || e[12] !== d || e[13] !== l || e[14] !== h || e[15] !== p ? (M = HP(WHb, {
    agentId: f,
    isMenuOpen: y,
    menuItems: A,
    onEnterEditorPanelFullscreen: u,
    onMenuOpenChange: S,
    onOpenFilesPanel: c,
    onShowPanel: d,
    onToggleTileFullscreen: l,
    showFilesButton: h,
    showPanelButton: p
  }), e[7] = f, e[8] = y, e[9] = A, e[10] = u, e[11] = c, e[12] = d, e[13] = l, e[14] = h, e[15] = p, e[16] = M) : M = e[16];
  let N;
  e[17] !== y || e[18] !== k || e[19] !== M ? (N = HP(HHb, {
    isMenuOpen: y,
    stripHovered: k,
    children: M
  }), e[17] = y, e[18] = k, e[19] = M, e[20] = N) : N = e[20];
  let O;
  e[21] !== r || e[22] !== T || e[23] !== s || e[24] !== N ? (O = {
    afterTab: P,
    leadingControls: s,
    onHoverChange: T,
    tabClusterRef: r,
    trailingSection: N
  }, e[21] = r, e[22] = T, e[23] = s, e[24] = N, e[25] = O) : O = e[25];
  const U = O;
  let j;
  e[26] !== f || e[27] !== a ? (j = f === void 0 ? void 0 : () => a(f), e[26] = f, e[27] = a, e[28] = j) : j = e[28];
  let $;
  e[29] !== n || e[30] !== U || e[31] !== a || e[32] !== _ || e[33] !== b ? ($ = n === void 0 || b === void 0 ? HP(oeo, {
    ...U,
    title: wG
  }) : HP(fru, {
    activeAgentReference: _,
    chrome: U,
    header: b,
    isActive: n.isSelected,
    onRename: W => n.onRenameAgent(b, W),
    onRenameRequestHandled: n.onRenameRequestHandled,
    onSelectAgent: a,
    renameRequested: n.renameRequested
  }), e[29] = n, e[30] = U, e[31] = a, e[32] = _, e[33] = b, e[34] = $) : $ = e[34];
  let H;
  return e[35] !== j || e[36] !== $ ? (H = HP("div", {
    "data-component": "agent-conversation-tile-header",
    onMouseDown: j,
    children: $
  }), e[35] = j, e[36] = $, e[37] = H) : H = e[37], H;
}
function EJI() {
  return new aa(!1);
}
var IJI = 'button, a[href], input, textarea, select, [contenteditable="true"], [role="button"], [role="menuitem"], [role="menuitemcheckbox"], [role="tab"], [role="combobox"], [role="switch"], [role="checkbox"], [role="radio"]';
function xJI(t, e) {
  return !(t instanceof Element) || t === e ? !1 : t.closest(IJI) !== null;
}
function AJI(t) {
  const e = jon(81),
    {
      editorPanelFocusedRef: n,
      manager: i,
      onActivateAgent: r,
      panelId: s,
      draftId: o,
      isModalOpen: a,
      isWslConnectAvailable: l,
      onCloneRepo: c,
      onConnectSsh: u,
      onConnectWsl: d,
      onOpenFolder: h,
      onOpenWorkspace: p
    } = t,
    f = Qe(gru),
    g = Qe(Jp),
    _ = Qe(oa);
  Qe(Mw);
  const b = Qe(tg);
  let y;
  e[0] !== o || e[1] !== f ? (y = () => f.getCachedDraft(o) ?? null, e[0] = o, e[1] = f, e[2] = y) : y = e[2];
  const [S, k] = W8e(y);
  let w, T;
  e[3] !== S || e[4] !== o || e[5] !== f ? (w = () => {
    if (S) return;
    let Le = !1;
    return f.loadOrCreateDraft(o).then(qe => {
      !Le && qe && k(qe);
    }).catch(RJI), () => {
      Le = !0;
    };
  }, T = [S, o, f], e[3] = S, e[4] = o, e[5] = f, e[6] = w, e[7] = T) : (w = e[6], T = e[7]), geo(w, T);
  const {
      promptHandle: I,
      promptInputRef: A
    } = EXI(),
    [P, M] = W8e(!1),
    [N, O] = W8e(),
    [U, j] = W8e(!1);
  let $;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? ($ = Le => {
    O(Le), j(!0);
  }, e[8] = $) : $ = e[8];
  const H = $;
  let W;
  e[9] !== i ? (W = Le => i.subscribeAll(Le), e[9] = i, e[10] = W) : W = e[10];
  const z = W;
  let K, G;
  e[11] !== i.focusedPanelId || e[12] !== s ? (K = () => i.focusedPanelId === s, G = () => i.focusedPanelId === s, e[11] = i.focusedPanelId, e[12] = s, e[13] = K, e[14] = G) : (K = e[13], G = e[14]);
  const Y = JQe(z, K, G);
  let Q, X;
  e[15] !== s || e[16] !== I ? (Q = () => ezI(s, I), X = [s, I], e[15] = s, e[16] = I, e[17] = Q, e[18] = X) : (Q = e[17], X = e[18]), geo(Q, X);
  let ee;
  e[19] !== _ || e[20] !== g || e[21] !== i || e[22] !== s ? (ee = () => {
    g.getActiveAgentId() !== void 0 && g.setActiveAgentId(void 0), _ru(s, i, _);
  }, e[19] = _, e[20] = g, e[21] = i, e[22] = s, e[23] = ee) : ee = e[23];
  const te = ee;
  let ie;
  e[24] !== i.focusedPanelId || e[25] !== s ? (ie = () => i.focusedPanelId === s, e[24] = i.focusedPanelId, e[25] = s, e[26] = ie) : ie = e[26];
  const re = ie;
  let se;
  e[27] !== te ? (se = Le => {
    xJI(Le.target, Le.currentTarget) || te();
  }, e[27] = te, e[28] = se) : se = e[28];
  const oe = se;
  let le;
  e[29] !== o || e[30] !== i || e[31] !== r || e[32] !== s || e[33] !== f ? (le = (Le, qe) => {
    if (!Le) {
      i.setPanelData(s, {
        kind: "empty",
        draftId: o
      });
      return;
    }
    const Ue = qe?.preserveActiveAgent === !0;
    if (!i.setPanelData(s, {
      kind: "agent",
      agentId: Le
    })) {
      Ue || r(Le);
      return;
    }
    f.releaseDraft(o), !Ue && (i.setFocusedPanel(s), r(Le));
  }, e[29] = o, e[30] = i, e[31] = r, e[32] = s, e[33] = f, e[34] = le) : le = e[34];
  const ce = le,
    ae = QqI(void 0);
  let de;
  e[35] !== _ || e[36] !== b ? (de = (Le, qe) => {
    const Ue = jX({
      type: "existing",
      environment: Le
    }, _Zt, b, void 0);
    XFs({
      agentRepositoryService: _,
      draftId: qe.id,
      target: Ue
    });
  }, e[35] = _, e[36] = b, e[37] = de) : de = e[37];
  const ue = de;
  let pe, me;
  e[38] !== ue || e[39] !== S ? (pe = () => {
    if (!S) return;
    const Le = ae.current;
    Le && (ae.current = void 0, ue(Le, S.header));
  }, me = [ue, S], e[38] = ue, e[39] = S, e[40] = pe, e[41] = me) : (pe = e[40], me = e[41]), geo(pe, me);
  let fe;
  e[42] !== ue || e[43] !== S ? (fe = Le => {
    S ? ue(Le, S.header) : ae.current = Le, M(!1);
  }, e[42] = ue, e[43] = S, e[44] = fe) : fe = e[44];
  const be = fe;
  let ge;
  e[45] !== be || e[46] !== h ? (ge = () => {
    h(be);
  }, e[45] = be, e[46] = h, e[47] = ge) : ge = e[47];
  const _e = ge;
  let Ee;
  e[48] !== be || e[49] !== p ? (Ee = () => {
    p(be);
  }, e[48] = be, e[49] = p, e[50] = Ee) : Ee = e[50];
  const ye = Ee;
  let Te;
  e[51] !== be || e[52] !== u ? (Te = Le => {
    u(be, Le);
  }, e[51] = be, e[52] = u, e[53] = Te) : Te = e[53];
  const Ce = Te;
  let De;
  e[54] !== be || e[55] !== d ? (De = () => {
    d(be);
  }, e[54] = be, e[55] = d, e[56] = De) : De = e[56];
  const Re = De;
  let Me;
  e[57] !== be || e[58] !== c ? (Me = Le => {
    c?.(be, Le);
  }, e[57] = be, e[58] = c, e[59] = Me) : Me = e[59];
  const Fe = Me;
  let we;
  e[60] !== S || e[61] !== n || e[62] !== Fe || e[63] !== Ce || e[64] !== Re || e[65] !== _e || e[66] !== ye || e[67] !== ce || e[68] !== U || e[69] !== Y || e[70] !== a || e[71] !== re || e[72] !== l || e[73] !== N || e[74] !== P || e[75] !== A || e[76] !== te ? (we = S ? HP(Uru, {
    autoFocusPrompt: Y,
    draftAgent: S,
    editorPanelFocusedRef: n,
    hasExplicitModeOverride: U,
    isModalOpen: a,
    isTiledEmptyStateFocused: re,
    modeOverride: N,
    onCloneRepo: Fe,
    onConnectSsh: Ce,
    onConnectWsl: l ? Re : void 0,
    onFocusPromptRequested: Y ? te : void 0,
    onModeOverrideChange: H,
    onOpenFolder: _e,
    onOpenWorkspace: ye,
    onProjectSelectorOpenChange: M,
    onSelectAgent: ce,
    promptInputRef: A,
    projectSelectorOpen: P,
    tiledPanelFocused: Y
  }) : HP("div", {}), e[60] = S, e[61] = n, e[62] = Fe, e[63] = Ce, e[64] = Re, e[65] = _e, e[66] = ye, e[67] = ce, e[68] = U, e[69] = Y, e[70] = a, e[71] = re, e[72] = l, e[73] = N, e[74] = P, e[75] = A, e[76] = te, e[77] = we) : we = e[77];
  let $e;
  return e[78] !== oe || e[79] !== we ? ($e = HP("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
    onMouseDownCapture: oe,
    children: we
  }), e[78] = oe, e[79] = we, e[80] = $e) : $e = e[80], $e;
}
function RJI() {}
function PJI() {
  let t;
  const e = new Set();
  return {
    get: () => t,
    set: n => {
      if (n !== t) {
        t = n;
        for (const i of Array.from(e)) i();
      }
    },
    subscribe: n => (e.add(n), () => {
      e.delete(n);
    })
  };
}
var qHb = new Set(),
  zHb = {
    conversationSidecar: void 0,
    enableSurfaceContextMenu: !0,
    measureSidecarLayout: !1,
    onRailMinimizedChange: () => {},
    railMinimized: !1,
    scrollRestoreStore: void 0,
    showUsageStatusBar: !1,
    forceTileSelected: !1,
    chatTabAgentIds: qHb,
    stripChrome: {
      topLeftPanelId: void 0,
      topRightPanelId: void 0,
      topLeftLeadingControls: void 0,
      showFilesButtonOnTopRightTile: !1,
      showPanelButtonOnTopRightTile: !1,
      renameRequestedAgentId: void 0,
      onRenameRequestHandled: () => {},
      onToggleTileFullscreen: () => {}
    }
  },
  VHb = YqI(zHb);
function MJI(t) {
  const e = jon(122),
    {
      agentId: n,
      composerMaxWidthPx: i,
      editorPanelFocusedRef: r,
      manager: s,
      onClosePanel: o,
      onHandleChange: a,
      onSelectAgent: l,
      onNewAgentWithContent: c,
      onDidSendFollowupUserMessage: u,
      onRenameRequest: d,
      onSplitPanel: h,
      panelId: p,
      selectedAgentRefStore: f
    } = t;
  t8l(n);
  let g;
  e[0] !== s ? (g = it => s.subscribeAll(it), e[0] = s, e[1] = g) : g = e[1];
  const _ = g,
    b = XqI(VHb);
  let y;
  e[2] !== n || e[3] !== s ? (y = () => LLI(s, n), e[2] = n, e[3] = s, e[4] = y) : y = e[4];
  const S = JQe(_, y),
    k = b.forceTileSelected || S;
  let w;
  e[5] !== s ? (w = () => s.getPanelIds().length <= 1, e[5] = s, e[6] = w) : w = e[6];
  const T = JQe(_, w);
  let I;
  e[7] !== n || e[8] !== f ? (I = () => {
    const it = f.get();
    return it?.header.id === n ? it : void 0;
  }, e[7] = n, e[8] = f, e[9] = I) : I = e[9];
  const A = JQe(f.subscribe, I),
    P = tq(n),
    M = P.kind === "ready" ? P.agentReference : void 0;
  let N;
  e[10] !== n || e[11] !== k || e[12] !== M || e[13] !== A ? (N = PLI({
    agentId: n,
    isSelected: k,
    selectedAgentReference: A,
    loadedAgentReference: M
  }), e[10] = n, e[11] = k, e[12] = M, e[13] = A, e[14] = N) : N = e[14];
  const O = N,
    U = O.agentReference,
    j = s6(U, Oc.Composer),
    [$] = W8e(xJt),
    H = b.scrollRestoreStore ?? $,
    {
      pinnedAgentIds: W,
      handlePinAgent: z,
      handleUnpinAgent: K
    } = Vin(),
    G = U?.header;
  let Y;
  e[15] !== o || e[16] !== p ? (Y = () => {
    o(p);
  }, e[15] = o, e[16] = p, e[17] = Y) : Y = e[17];
  let Q, X;
  e[18] !== h || e[19] !== p ? (Q = () => {
    h(p, "horizontal");
  }, X = () => {
    h(p, "vertical");
  }, e[18] = h, e[19] = p, e[20] = Q, e[21] = X) : (Q = e[20], X = e[21]);
  let ee;
  e[22] !== W || e[23] !== G ? (ee = G ? W.has(G.id) : !1, e[22] = W, e[23] = G, e[24] = ee) : ee = e[24];
  let te;
  e[25] !== z || e[26] !== G ? (te = G ? () => {
    z(G);
  } : void 0, e[25] = z, e[26] = G, e[27] = te) : te = e[27];
  let ie;
  e[28] !== K || e[29] !== G ? (ie = G ? () => {
    K(G);
  } : void 0, e[28] = K, e[29] = G, e[30] = ie) : ie = e[30];
  let re;
  e[31] !== d || e[32] !== G ? (re = G ? () => {
    d(G.id);
  } : void 0, e[31] = d, e[32] = G, e[33] = re) : re = e[33];
  let se;
  e[34] !== T || e[35] !== te || e[36] !== ie || e[37] !== re || e[38] !== Y || e[39] !== Q || e[40] !== X || e[41] !== ee ? (se = {
    onClose: Y,
    closeDisabled: T,
    onSplitRight: Q,
    onSplitDown: X,
    isPinned: ee,
    onPin: te,
    onUnpin: ie,
    onRename: re
  }, e[34] = T, e[35] = te, e[36] = ie, e[37] = re, e[38] = Y, e[39] = Q, e[40] = X, e[41] = ee, e[42] = se) : se = e[42];
  let oe;
  e[43] !== U || e[44] !== se || e[45] !== G ? (oe = {
    agentHeader: G,
    agentReference: U,
    menuBindings: se
  }, e[43] = U, e[44] = se, e[45] = G, e[46] = oe) : oe = e[46];
  const le = GHb(oe),
    ce = Qe(oa);
  let ae;
  e[47] !== n || e[48] !== ce || e[49] !== b.chatTabAgentIds || e[50] !== G ? (ae = b.chatTabAgentIds.has(n) ? G ?? ce.getAgentHeader(n) : void 0, e[47] = n, e[48] = ce, e[49] = b.chatTabAgentIds, e[50] = G, e[51] = ae) : ae = e[51];
  const de = ae;
  let ue;
  e[52] !== de || e[53] !== le || e[54] !== b.enableSurfaceContextMenu ? (ue = b.enableSurfaceContextMenu && de === void 0 ? le : [], e[52] = de, e[53] = le, e[54] = b.enableSurfaceContextMenu, e[55] = ue) : ue = e[55];
  let pe;
  e[56] !== ue ? (pe = {
    items: ue
  }, e[56] = ue, e[57] = pe) : pe = e[57];
  const {
      surfaceRef: me,
      contextMenu: fe
    } = OHb(pe),
    be = b.stripChrome,
    [ge, _e] = W8e(!1),
    [Ee] = W8e(DJI);
  let ye;
  e[58] !== Ee ? (ye = it => Ee.set(it), e[58] = Ee, e[59] = ye) : ye = e[59];
  const Te = ye,
    Ce = be.showFilesButtonOnTopRightTile && p === be.topRightPanelId,
    De = be.showPanelButtonOnTopRightTile && p === be.topRightPanelId;
  let Re;
  e[60] !== n || e[61] !== ge || e[62] !== be.onEnterEditorPanelFullscreen || e[63] !== be.onOpenFilesPanel || e[64] !== be.onShowPanel || e[65] !== be.onToggleTileFullscreen || e[66] !== le || e[67] !== Ce || e[68] !== De ? (Re = HP(WHb, {
    agentId: n,
    isMenuOpen: ge,
    menuItems: le,
    onEnterEditorPanelFullscreen: be.onEnterEditorPanelFullscreen,
    onMenuOpenChange: _e,
    onOpenFilesPanel: be.onOpenFilesPanel,
    onShowPanel: be.onShowPanel,
    onToggleTileFullscreen: be.onToggleTileFullscreen,
    showFilesButton: Ce,
    showPanelButton: De
  }), e[60] = n, e[61] = ge, e[62] = be.onEnterEditorPanelFullscreen, e[63] = be.onOpenFilesPanel, e[64] = be.onShowPanel, e[65] = be.onToggleTileFullscreen, e[66] = le, e[67] = Ce, e[68] = De, e[69] = Re) : Re = e[69];
  let Me;
  e[70] !== ge || e[71] !== Ee || e[72] !== Re ? (Me = HP(HHb, {
    isMenuOpen: ge,
    stripHovered: Ee,
    children: Re
  }), e[70] = ge, e[71] = Ee, e[72] = Re, e[73] = Me) : Me = e[73];
  const Fe = Me;
  let we;
  e[74] !== be.renameRequestedAgentId ? (we = it => it === be.renameRequestedAgentId, e[74] = be.renameRequestedAgentId, e[75] = we) : we = e[75];
  const $e = we;
  if (de !== void 0) {
    const it = p === be.topLeftPanelId ? be.topLeftLeadingControls : void 0,
      rt = P.kind === "error";
    let Ke;
    return e[76] !== de || e[77] !== r || e[78] !== Te || e[79] !== $e || e[80] !== k || e[81] !== u || e[82] !== a || e[83] !== c || e[84] !== l || e[85] !== U || e[86] !== H || e[87] !== be.onRenameRequestHandled || e[88] !== Fe || e[89] !== it || e[90] !== rt || e[91] !== b.showUsageStatusBar ? (Ke = HP("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
      children: HP(zZI, {
        agentReference: U,
        editorPanelFocusedRef: r,
        header: de,
        isFocused: k,
        isRenameRequested: $e,
        leadingControls: it,
        loadFailed: rt,
        onComposerHandleChange: a,
        onDidSendFollowupUserMessage: u,
        onNewAgentWithContent: c,
        onRenameRequestHandled: be.onRenameRequestHandled,
        onSelectAgent: l,
        onTabStripHoverChange: Te,
        scrollRestoreStore: H,
        showUsageStatusBar: b.showUsageStatusBar,
        trailingSection: Fe
      })
    }), e[76] = de, e[77] = r, e[78] = Te, e[79] = $e, e[80] = k, e[81] = u, e[82] = a, e[83] = c, e[84] = l, e[85] = U, e[86] = H, e[87] = be.onRenameRequestHandled, e[88] = Fe, e[89] = it, e[90] = rt, e[91] = b.showUsageStatusBar, e[92] = Ke) : Ke = e[92], Ke;
  }
  if (!U && P.kind === "loading") {
    let it;
    return e[93] === Symbol.for("react.memo_cache_sentinel") ? (it = HP(iJ, {
      label: "Loading chat"
    }), e[93] = it) : it = e[93], it;
  }
  if (!U && P.kind === "error") {
    let it;
    return e[94] === Symbol.for("react.memo_cache_sentinel") ? (it = HP(yp, {
      body: "This chat could not be loaded"
    }), e[94] = it) : it = e[94], it;
  }
  if (!U) return null;
  const Le = b.enableSurfaceContextMenu ? me : void 0;
  let qe;
  e[95] !== U ? (qe = {
    status: "loaded",
    agentId: U.header.id,
    reference: U
  }, e[95] = U, e[96] = qe) : qe = e[96];
  let Ue;
  e[97] !== j || e[98] !== i || e[99] !== r || e[100] !== u || e[101] !== a || e[102] !== c || e[103] !== l || e[104] !== U || e[105] !== H || e[106] !== qe || e[107] !== b.conversationSidecar || e[108] !== b.showUsageStatusBar || e[109] !== O.focusPromptOnActivate || e[110] !== O.isActiveSurface ? (Ue = HP(Q3c, {
    agentReference: U,
    agentWorkspace: j,
    composerMaxWidthPx: i,
    conversationSidecar: b.conversationSidecar,
    editorPanelFocusedRef: r,
    focusPromptOnActivate: O.focusPromptOnActivate,
    isActiveSurface: O.isActiveSurface,
    onDidSendFollowupUserMessage: u,
    onNewAgentWithContent: c,
    onSelectAgent: l,
    scrollRestoreStore: H,
    selectedAgent: qe,
    selectedAgentId: U.header.id,
    onHandleChange: a,
    showUsageStatusBar: b.showUsageStatusBar
  }), e[97] = j, e[98] = i, e[99] = r, e[100] = u, e[101] = a, e[102] = c, e[103] = l, e[104] = U, e[105] = H, e[106] = qe, e[107] = b.conversationSidecar, e[108] = b.showUsageStatusBar, e[109] = O.focusPromptOnActivate, e[110] = O.isActiveSurface, e[111] = Ue) : Ue = e[111];
  let Pe;
  e[112] !== n || e[113] !== Ue || e[114] !== b.measureSidecarLayout || e[115] !== b.onRailMinimizedChange || e[116] !== b.railMinimized ? (Pe = HP(BPc, {
    agentId: n,
    measureSidecarLayout: b.measureSidecarLayout,
    minimized: b.railMinimized,
    onMinimizedChange: b.onRailMinimizedChange,
    children: Ue
  }), e[112] = n, e[113] = Ue, e[114] = b.measureSidecarLayout, e[115] = b.onRailMinimizedChange, e[116] = b.railMinimized, e[117] = Pe) : Pe = e[117];
  const Oe = b.enableSurfaceContextMenu ? fe : null;
  let Je;
  return e[118] !== Le || e[119] !== Pe || e[120] !== Oe ? (Je = HZi("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
    ref: Le,
    children: [Pe, Oe]
  }), e[118] = Le, e[119] = Pe, e[120] = Oe, e[121] = Je) : Je = e[121], Je;
}
function DJI() {
  return new aa(!1);
}