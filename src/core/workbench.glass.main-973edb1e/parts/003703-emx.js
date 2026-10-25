function emx(t) {
  const e = Xpx(16),
    {
      agentReference: n,
      composerMaxWidthPx: i,
      displaced: r,
      getPaneDropForwardTarget: s,
      remountKeyWorkspace: o,
      visible: a
    } = t,
    [l] = Zpx(tmx),
    c = zu(l),
    u = Qpx(null);
  let d;
  e[0] !== r || e[1] !== a ? (d = {
    displaced: r,
    enabled: a
  }, e[0] = r, e[1] = a, e[2] = d) : d = e[2], T8_(l, u, d);
  const h = _l(c7l);
  let p;
  e[3] !== c ? (p = c ? OVb(FNs, {
    findController: c.findController
  }) : null, e[3] = c, e[4] = p) : p = e[4];
  const f = !h;
  let g;
  e[5] !== n || e[6] !== l || e[7] !== i || e[8] !== s || e[9] !== h || e[10] !== o || e[11] !== f ? (g = OVb(Y2c, {
    agentReference: n,
    chatSwitchTraceAgentId: n.header.id,
    composerHandleReactive: l,
    composerMaxWidthPx: i,
    contentPaddingPx: dsc,
    enableStickyHumanMessages: f,
    getPaneDropForwardTarget: s,
    projectHumanBubbleLane: h,
    remountKeyWorkspace: o
  }), e[5] = n, e[6] = l, e[7] = i, e[8] = s, e[9] = h, e[10] = o, e[11] = f, e[12] = g) : g = e[12];
  let _;
  return e[13] !== p || e[14] !== g ? (_ = Jpx("div", {
    ref: u,
    className: "glass-78zum5 glass-1r8uery glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-5yr21d glass-2lwn1j glass-6ikm8r glass-10wlt62 glass-1n2onr6",
    children: [p, g]
  }), e[13] = p, e[14] = g, e[15] = _) : _ = e[15], _;
}
function tmx() {
  return new aa(void 0);
}
E(), $hc();
import { c as nmx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as FVb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var imx = {
  anchoredTrays: {},
  mentionSuggestions: {},
  slashCommands: []
};
function rmx(t) {
  const e = nmx(5),
    {
      promptlessHeader: n,
      ref: i
    } = t;
  let r;
  e[0] !== n ? (r = n === null ? null : FVb(TXv, {
    value: imx,
    children: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = FVb("div", {
    ref: i,
    className: "glass-jp7ctv",
    children: r
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
E(), Rt(), mI(), Bie(), ul(), zd(), qOs(), o6(), pu(), tjs(), lK(), IL(), N6s(), a2c(), kd(), Yn(), zf(), r6(), xc(), oMt(), cWi(), QBn(), RR(), Q7i(), wW_(), K7e(), E5n(), M6s(), q7i(), r8i(), y9s();
import { c as gJi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as smx, useLayoutEffect as Hou, useRef as omx } from "./react-runtime/react/esm-index-production.js";
E();
var Cto = "editor-panel-fullscreen-overlay",
  HHn = "editor-panel-fullscreen-overlay__header-content",
  amx = `
/* Fullscreen-overlay agent switches must not animate the overlay or its
 * header. 'data-suppress-motion' is written by
 * EditorPanelFullscreenOverlayChrome and EditorPanelFullscreenHeaderReveal.
 * '!important' names what it beats: the unlayered @anysphere/ui
 * transition/animation atoms above. */
.agent-panel.${Cto}[data-suppress-motion],
.agent-panel.${Cto}[data-suppress-motion] *,
.${HHn}[data-suppress-motion],
.${HHn}[data-suppress-motion] * {
  animation: none !important;
  transition: none !important;
}

/* While the fullscreen overlay's header is hidden (dynamic island inactive \u2014
 * no 'data-visible', written from the overlay's lifted island state \u2014 and no
 * focus inside), nothing in its subtree may capture pointer events or text
 * selection: invisible pills and tray controls would otherwise swallow
 * clicks meant for the surface underneath. The revealed state is colocated
 * StyleX on EditorPanelFullscreenHeaderReveal; its '[data-visible]' /
 * ':focus-within' arms are mutually exclusive with this selector, so the two
 * never fight.
 * Keyboard focus still reaches the hidden header (no 'inert'): tabbing into
 * it is the deliberate reveal affordance. */
.${HHn}:not([data-visible]):not(:focus-within),
.${HHn}:not([data-visible]):not(:focus-within) * {
  pointer-events: none;
  user-select: none;
}
`,
  BVb = new WeakMap();
function lmx(t) {
  let e = BVb.get(t);
  if (!e) {
    const i = t.defaultView?.CSSStyleSheet;
    if (!i) return;
    const r = new i();
    r.replaceSync(amx), e = {
      sheet: r,
      refCount: 0
    }, BVb.set(t, e);
  }
  const n = e;
  return n.refCount === 0 && !t.adoptedStyleSheets.includes(n.sheet) && (t.adoptedStyleSheets = [...t.adoptedStyleSheets, n.sheet]), n.refCount += 1, () => {
    n.refCount -= 1, n.refCount === 0 && (t.adoptedStyleSheets = t.adoptedStyleSheets.filter(i => i !== n.sheet));
  };
}
import { jsx as iZe, Fragment as UVb, jsxs as cmx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var umx = {
    promptInputRoot: {
      kfzvcC: "glass-67bb7w",
      $$css: !0
    }
  },
  dmx = {
    root: [c7n.root, umx.promptInputRoot]
  };
function jVb(t) {
  const e = gJi(101),
    {
      resolvedAgentReference: n,
      agentWorkspace: i,
      onDidSendFollowupUserMessage: r,
      paneRetargetSuspended: s
    } = t,
    o = s === void 0 ? !1 : s,
    {
      workspace: a
    } = ox(),
    l = Qe(oa);
  let c;
  e[0] !== l || e[1] !== n ? (c = {
    activeEmptyStateDraft: n,
    agentReference: n,
    agentRepositoryService: l,
    exposeSubagentFollowupGate: !0
  }, e[0] = l, e[1] = n, e[2] = c) : c = e[2];
  const {
      followupTargetAgentReference: u,
      isFollowupInputDisabled: d
    } = i8i(c),
    h = iPt(n.header),
    p = _l("cloud_team_projects"),
    f = $y(i, XS);
  let g;
  e[3] !== f || e[4] !== h || e[5] !== n.header.id || e[6] !== n.header.isOwnedByDifferentTeamMember || e[7] !== p ? (g = {
    backgroundComposerService: f,
    projectBcId: n.header.id,
    teamProjectsEnabled: p,
    isProjectRoot: h,
    isOwnedByDifferentTeamMember: n.header.isOwnedByDifferentTeamMember,
    isViewingSubagent: !1
  }, e[3] = f, e[4] = h, e[5] = n.header.id, e[6] = n.header.isOwnedByDifferentTeamMember, e[7] = p, e[8] = g) : g = e[8];
  const _ = xUv(g) !== "composer",
    b = Gm(n.header.readOnlyForViewer) === !0;
  let y;
  e[9] !== d || e[10] !== o || e[11] !== _ || e[12] !== b || e[13] !== n.header ? (y = _ || b || (o ? !dZv(n.header) : d), e[9] = d, e[10] = o, e[11] = _, e[12] = b, e[13] = n.header, e[14] = y) : y = e[14];
  const S = y;
  let k;
  e[15] !== n || e[16] !== u ? (k = {
    followupTargetAgentReference: u,
    resolvedAgentReference: n
  }, e[15] = n, e[16] = u, e[17] = k) : k = e[17];
  const w = vZv(k),
    T = o ? n : w,
    A = s6(T === n ? void 0 : T, Oc.Composer) ?? i,
    P = h ? n.header.id : void 0;
  let M;
  e[18] !== A || e[19] !== T || e[20] !== r || e[21] !== P || e[22] !== a || e[23] !== S ? (M = {
    agentReference: T,
    projectRootAgentId: P,
    disableComputeTargetMigration: !0,
    workspace: a,
    agentWorkspace: A,
    gitActionWorkspace: A,
    followupSource: "prompt_bar",
    hydrationFocusMode: "instant",
    onDidSendFollowupUserMessage: r,
    submissionDisabled: S
  }, e[18] = A, e[19] = T, e[20] = r, e[21] = P, e[22] = a, e[23] = S, e[24] = M) : M = e[24];
  const {
      promptInputRef: N,
      handleEditorReady: O,
      slashCommands: U,
      mentionItems: j,
      resolvePastChatFirstPrompt: $,
      isMentionItemsLoading: H,
      handleMentionQueryChange: W,
      voiceState: z,
      skillsItems: K,
      mcpServers: G,
      createSideChat: Y,
      applySelectionSideEffects: Q,
      applySkillSelectionSideEffects: X,
      connectMCPServer: ee,
      runMCPServerAttentionAction: te,
      toggleMCPServer: ie,
      images: re,
      includeDocumentAttachments: se,
      includeVideoAttachments: oe,
      handleImageDrop: le,
      handleImageSelect: ce,
      handleImageRemove: ae,
      handleSaveImageDrawing: de,
      plusMenuFilePickerMode: ue,
      isCloudAgent: pe,
      registerCloudDocumentFile: me,
      getCloudDocumentFiles: fe,
      getLocalDocumentFileSelections: be,
      clearCloudDocumentFiles: ge,
      restoreCloudDocumentFiles: _e,
      handleSubmit: Ee,
      handleStop: ye,
      handleSkillSelected: Te,
      handleQueueItemEdit: Ce,
      handleQueueItemSubmit: De,
      inputEditSession: Re,
      editingQueueItemId: Me,
      handleCancelInputEdit: Fe,
      handleCancelQueueItemEdit: we,
      clearAttachmentsWithContext: $e,
      waitForPendingImagePersists: Le,
      stopVoice: qe,
      flushDraft: Ue,
      discardPendingDraft: Pe,
      primarySubmitAction: Oe,
      triggerSubmit: Je,
      designAnnotationsSendable: it,
      clearImages: rt,
      handleGoalEdit: Ke,
      isPendingComputeTargetCloud: nt,
      submitFollowupWithoutClearingPrompt: ze,
      videos: ct
    } = GOs(M),
    ht = Qe(el);
  let xe;
  e[25] !== Y || e[26] !== T || e[27] !== Ce ? (xe = {
    agentReference: T,
    onQueueItemEditRequested: Ce,
    createSideChat: Y
  }, e[25] = Y, e[26] = T, e[27] = Ce, e[28] = xe) : xe = e[28];
  const lt = o2c(xe);
  let He;
  e[29] !== ht ? (He = It => {
    XBn(ht, It);
  }, e[29] = ht, e[30] = He) : He = e[30];
  const Ne = He,
    tt = ue === "attachments";
  let ot;
  e[31] !== ht ? (ot = It => JUs(ht, It), e[31] = ht, e[32] = ot) : ot = e[32];
  let gt;
  e[33] !== i || e[34] !== T.header.id || e[35] !== le || e[36] !== Ne || e[37] !== se || e[38] !== oe || e[39] !== pe || e[40] !== me || e[41] !== ot || e[42] !== tt ? (gt = {
    includeConversionImageAttachments: tt,
    includeDocumentAttachments: se,
    includeVideoAttachments: oe,
    cloudAgentMode: pe,
    onNonImageAttachmentRejected: Ne,
    onCloudFolderTruncated: ot,
    fileTreeWorkspace: i,
    agentId: T.header.id,
    registerCloudDocumentFile: me,
    onCloudImageFilesSelected: le
  }, e[33] = i, e[34] = T.header.id, e[35] = le, e[36] = Ne, e[37] = se, e[38] = oe, e[39] = pe, e[40] = me, e[41] = ot, e[42] = tt, e[43] = gt) : gt = e[43];
  const {
    handleFileDrop: pt,
    handleCloudFileSelect: mt
  } = ejs(N, gt);
  let bt;
  return e[44] !== Q || e[45] !== X || e[46] !== $e || e[47] !== ge || e[48] !== rt || e[49] !== ee || e[50] !== Y || e[51] !== it || e[52] !== Pe || e[53] !== Me || e[54] !== Ue || e[55] !== A || e[56] !== T || e[57] !== fe || e[58] !== be || e[59] !== Fe || e[60] !== we || e[61] !== mt || e[62] !== O || e[63] !== pt || e[64] !== Ke || e[65] !== le || e[66] !== ae || e[67] !== ce || e[68] !== W || e[69] !== De || e[70] !== de || e[71] !== Te || e[72] !== ye || e[73] !== Ee || e[74] !== re || e[75] !== se || e[76] !== oe || e[77] !== Re || e[78] !== H || e[79] !== nt || e[80] !== G || e[81] !== j || e[82] !== ue || e[83] !== Oe || e[84] !== P || e[85] !== N || e[86] !== lt || e[87] !== $ || e[88] !== _e || e[89] !== te || e[90] !== K || e[91] !== U || e[92] !== qe || e[93] !== S || e[94] !== ze || e[95] !== ie || e[96] !== Je || e[97] !== ct || e[98] !== z || e[99] !== Le ? (bt = {
    followupTargetAgentReference: T,
    projectRootAgentId: P,
    followupAgentWorkspace: A,
    applySelectionSideEffects: Q,
    applySkillSelectionSideEffects: X,
    clearAttachmentsWithContext: $e,
    waitForPendingImagePersists: Le,
    clearImages: rt,
    createSideChat: Y,
    discardPendingDraft: Pe,
    inputEditSession: Re,
    editingQueueItemId: Me,
    flushDraft: Ue,
    handleCancelQueueItemEdit: we,
    handleCancelInputEdit: Fe,
    handleEditorReady: O,
    handleGoalEdit: Ke,
    handleFileDrop: pt,
    handleCloudFileSelect: mt,
    plusMenuFilePickerMode: ue,
    includeDocumentAttachments: se,
    includeVideoAttachments: oe,
    handleImageDrop: le,
    handleImageRemove: ae,
    handleImageSelect: ce,
    handleSaveImageDrawing: de,
    getCloudDocumentFiles: fe,
    getLocalDocumentFileSelections: be,
    clearCloudDocumentFiles: ge,
    restoreCloudDocumentFiles: _e,
    handleQueueItemSubmit: De,
    handleSkillSelected: Te,
    handleStop: ye,
    handleSubmit: Ee,
    handleMentionQueryChange: W,
    handleConnectMCPServer: ee,
    handleRunMCPServerAttentionAction: te,
    handleToggleMCPServer: ie,
    images: re,
    isMentionItemsLoading: H,
    isPendingComputeTargetCloud: nt,
    mcpServers: G,
    mentionItems: j,
    primarySubmitAction: Oe,
    promptInputRef: N,
    resolvePastChatFirstPrompt: $,
    queueState: lt,
    submissionDisabled: S,
    submitWithoutClearingPrompt: ze,
    triggerSubmit: Je,
    designAnnotationsSendable: it,
    skillsItems: K,
    slashCommands: U,
    stopVoice: qe,
    videos: ct,
    voiceState: z
  }, e[44] = Q, e[45] = X, e[46] = $e, e[47] = ge, e[48] = rt, e[49] = ee, e[50] = Y, e[51] = it, e[52] = Pe, e[53] = Me, e[54] = Ue, e[55] = A, e[56] = T, e[57] = fe, e[58] = be, e[59] = Fe, e[60] = we, e[61] = mt, e[62] = O, e[63] = pt, e[64] = Ke, e[65] = le, e[66] = ae, e[67] = ce, e[68] = W, e[69] = De, e[70] = de, e[71] = Te, e[72] = ye, e[73] = Ee, e[74] = re, e[75] = se, e[76] = oe, e[77] = Re, e[78] = H, e[79] = nt, e[80] = G, e[81] = j, e[82] = ue, e[83] = Oe, e[84] = P, e[85] = N, e[86] = lt, e[87] = $, e[88] = _e, e[89] = te, e[90] = K, e[91] = U, e[92] = qe, e[93] = S, e[94] = ze, e[95] = ie, e[96] = Je, e[97] = ct, e[98] = z, e[99] = Le, e[100] = bt) : bt = e[100], bt;
}
function $Vb(t) {
  const e = gJi(5),
    {
      children: n,
      onScrimDismiss: i,
      overlayRef: r,
      suppressAnimations: s
    } = t,
    o = {
      className: "glass-1auphh8 glass-10l6tqk glass-wukr4l glass-1j94fpl glass-1nrll8i glass-80663w glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-ehausa glass-nlkymn glass-r9a6dy glass-uuh30 glass-47corl glass-4yvwfc glass-c8icb0"
    };
  let a, l;
  e[0] !== r ? (a = () => {
    const u = r.current?.ownerDocument ?? document;
    return lmx(u);
  }, l = [r], e[0] = r, e[1] = a, e[2] = l) : (a = e[1], l = e[2]), Hou(a, l);
  let c;
  return e[3] !== i ? (c = i ? iZe("div", {
    "aria-hidden": !0,
    "data-editor-panel-fullscreen-scrim": !0,
    onClick: i,
    className: "glass-10l6tqk glass-10a8y8t glass-1vjfegm glass-jbqb8w glass-c342km glass-ng3xce glass-1ghz6dp glass-1717udv glass-t0e3qv"
  }) : null, e[3] = i, e[4] = c) : c = e[4], cmx(UVb, {
    children: [c, iZe("div", {
      ...o,
      "aria-label": "Fullscreen agent prompt",
      className: pi(`agent-panel ${Cto}`, o.className),
      "data-component": "agent-panel",
      "data-suppress-motion": s || void 0,
      ref: r,
      role: "region",
      children: n
    })]
  });
}
function HVb(t) {
  const e = gJi(11),
    {
      children: n,
      focusHandlers: i,
      suppressAnimations: r,
      visible: s
    } = t,
    o = aK(),
    a = r || o;
  let l, c, u;
  if (e[0] !== i) {
    const f = {
      className: "glass-1n2onr6 glass-1vjfegm glass-g01cxk glass-eo5qz glass-1euntei glass-47corl glass-y79gax glass-bt4iw glass-87ps6o glass-1dnnbnk glass-10a0pmq glass-gpnx1q glass-h5an0k glass-1y9yasm glass-1kvog2f glass-1mypcdz glass-k826d8"
    };
    l = f, c = i, u = pi(HHn, f.className), e[0] = i, e[1] = l, e[2] = c, e[3] = u;
  } else l = e[1], c = e[2], u = e[3];
  const d = a || void 0,
    h = s || void 0;
  let p;
  return e[4] !== n || e[5] !== l || e[6] !== c || e[7] !== u || e[8] !== d || e[9] !== h ? (p = iZe("div", {
    ...l,
    ...c,
    className: u,
    "data-suppress-motion": d,
    "data-visible": h,
    children: n
  }), e[4] = n, e[5] = l, e[6] = c, e[7] = u, e[8] = d, e[9] = h, e[10] = p) : p = e[10], p;
}
function hmx(t) {
  const e = gJi(6),
    {
      children: n,
      suppressAnimations: i,
      visible: r
    } = t;
  let s;
  e[0] !== n ? (s = iZe(bne, {
    children: iZe(kW_, {
      children: n
    })
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  return e[2] !== i || e[3] !== s || e[4] !== r ? (o = iZe(HVb, {
    suppressAnimations: i,
    visible: r,
    children: s
  }), e[2] = i, e[3] = s, e[4] = r, e[5] = o) : o = e[5], o;
}
function WVb(t) {
  const e = gJi(86),
    {
      agentReference: n,
      chrome: i,
      dynamicIslandActive: r,
      dynamicIslandLabel: s,
      dynamicIslandLabelVisibility: o,
      dynamicIslandKeepActive: a,
      dynamicIslandDeactivateOnSubmit: l,
      defaultPlaceholder: c,
      editorPanelFocusedRef: u,
      followup: d,
      notice: h,
      onDynamicIslandActiveChange: p,
      onSubmit: f,
      header: g,
      overlayRef: _,
      promptDismissRef: b,
      requiresCloudCustomModesGate: y,
      submitOverride: S
    } = t,
    {
      flushDraft: k
    } = d,
    w = jo(p);
  let T;
  e[0] !== f ? (T = qe => {
    f(qe);
  }, e[0] = f, e[1] = T) : T = e[1];
  const I = T,
    A = vWe();
  let P;
  e[2] !== k ? (P = qe => {
    qe || k();
  }, e[2] = k, e[3] = P) : P = e[3];
  const M = P,
    N = {
      className: "glass-1n2onr6 glass-1vjfegm glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-h8yej3 glass-47corl"
    },
    O = omx(null),
    U = Qe(oa),
    j = _l("cloud_agent_side_chats"),
    {
      followupTargetAgentReference: $
    } = d;
  let H;
  e[4] !== U || e[5] !== j || e[6] !== d.projectRootAgentId || e[7] !== $.header ? (H = qe => DNn({
    header: $.header,
    conversationData: qe.data,
    cloudSideChatsEnabled: j,
    getAgentHeader: Ue => U.getAgentHeader(Ue),
    projectRootAgentId: d.projectRootAgentId
  }), e[4] = U, e[5] = j, e[6] = d.projectRootAgentId, e[7] = $.header, e[8] = H) : H = e[8];
  const W = zl($.composerDataHandle, H);
  let z, K;
  e[9] !== w ? (z = () => () => {
    w.current(!1);
  }, K = [w], e[9] = w, e[10] = z, e[11] = K) : (z = e[10], K = e[11]), Hou(z, K);
  let G;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (G = () => {
    const qe = O.current,
      Ue = qe?.closest(`.${n9n}`),
      Pe = qe?.closest(`.${Cto}`);
    if (!qe || !Ue || !Pe) return;
    const Oe = () => {
      const it = Pe.querySelector(`.${HHn}[data-visible]`),
        rt = Ue.getBoundingClientRect().bottom,
        Ke = Math.min(qe.getBoundingClientRect().top, it?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY);
      Ue.style.setProperty(aSc, `${Math.round(rt - Ke)}px`);
    };
    Oe();
    const Je = new ResizeObserver(Oe);
    return Je.observe(Pe), () => {
      Je.disconnect(), Ue.style.removeProperty(aSc);
    };
  }, e[12] = G) : G = e[12];
  let Y;
  e[13] !== r ? (Y = [r], e[13] = r, e[14] = Y) : Y = e[14], Hou(G, Y);
  let Q, X;
  e[15] !== A || e[16] !== d.promptInputRef || e[17] !== _ || e[18] !== b ? (Q = () => {
    const qe = Ue => {
      A.request(() => {
        const Pe = _?.current,
          Oe = Pe?.ownerDocument.activeElement;
        Ue?.respectFocusScope !== !1 && Oe instanceof Element && ((Pe?.contains(Oe) ?? !1) || Oe.closest(w$_)) || d.promptInputRef.current?.deactivateDynamicIsland();
      });
    };
    return b.current = qe, () => {
      A.dispose(), b.current === qe && (b.current = null);
    };
  }, X = [A, d.promptInputRef, _, b], e[15] = A, e[16] = d.promptInputRef, e[17] = _, e[18] = b, e[19] = Q, e[20] = X) : (Q = e[19], X = e[20]), smx(Q, X);
  let ee;
  e[21] !== d.inputEditSession ? (ee = d.inputEditSession && g3n(d.inputEditSession), e[21] = d.inputEditSession, e[22] = ee) : ee = e[22];
  const te = ee,
    ie = d.inputEditSession ? d.handleCancelInputEdit : void 0,
    re = pi("agent-panel-followup-input", B8_, N.className),
    se = d.applySelectionSideEffects;
  let oe;
  e[23] !== d || e[24] !== W ? (oe = W ? (qe, Ue) => {
    d.createSideChat(qe, {
      creationMethod: Ue
    });
  } : void 0, e[23] = d, e[24] = W, e[25] = oe) : oe = e[25];
  const le = i?.blockingTrayActive === !0,
    ce = i?.hasNestedComposerInput,
    ae = d.images,
    de = d.inputEditSession !== void 0,
    ue = te?.pillLabel,
    pe = te?.pillTitle,
    me = d.isMentionItemsLoading,
    fe = d.mcpServers,
    be = d.mentionItems,
    ge = d.handleFileDrop,
    _e = d.handleCancelInputEdit,
    Ee = d.handleEditorReady,
    ye = i?.handleManagedTrayEscape ?? h?.dismiss;
  let Te;
  e[26] !== ie || e[27] !== ye ? (Te = qhc({
    promptEscape: ie,
    trayEscape: ye
  }), e[26] = ie, e[27] = ye, e[28] = Te) : Te = e[28];
  const Ce = i?.handlePromptArrowDown,
    De = i?.handlePromptArrowUp,
    Re = i?.handleFollowupEditorTextChange,
    Me = d.plusMenuFilePickerMode === "cloud-files" ? d.handleCloudFileSelect : void 0,
    Fe = d.plusMenuFilePickerMode === "attachments" ? d.handleImageSelect : void 0,
    we = d.plusMenuFilePickerMode === "image" ? d.handleImageSelect : void 0;
  let $e;
  e[29] !== g?.container || e[30] !== g?.content || e[31] !== h?.tray ? ($e = g?.content ?? h?.tray ? iZe(uk.Header, {
    container: g?.container,
    children: g?.content ?? h?.tray
  }) : null, e[29] = g?.container, e[30] = g?.content, e[31] = h?.tray, e[32] = $e) : $e = e[32];
  let Le;
  return e[33] !== n || e[34] !== c || e[35] !== l || e[36] !== a || e[37] !== s || e[38] !== o || e[39] !== u || e[40] !== d.applySelectionSideEffects || e[41] !== d.handleCancelInputEdit || e[42] !== d.handleConnectMCPServer || e[43] !== d.handleEditorReady || e[44] !== d.handleFileDrop || e[45] !== d.handleImageDrop || e[46] !== d.handleImageRemove || e[47] !== d.handleMentionQueryChange || e[48] !== d.handleRunMCPServerAttentionAction || e[49] !== d.handleSaveImageDrawing || e[50] !== d.handleSkillSelected || e[51] !== d.handleStop || e[52] !== d.handleToggleMCPServer || e[53] !== d.images || e[54] !== d.includeDocumentAttachments || e[55] !== d.includeVideoAttachments || e[56] !== d.isMentionItemsLoading || e[57] !== d.mcpServers || e[58] !== d.mentionItems || e[59] !== d.plusMenuFilePickerMode || e[60] !== d.primarySubmitAction || e[61] !== d.promptInputRef || e[62] !== d.resolvePastChatFirstPrompt || e[63] !== d.skillsItems || e[64] !== d.slashCommands || e[65] !== d.voiceState || e[66] !== M || e[67] !== I || e[68] !== p || e[69] !== y || e[70] !== S || e[71] !== oe || e[72] !== le || e[73] !== ce || e[74] !== de || e[75] !== ue || e[76] !== pe || e[77] !== Te || e[78] !== Ce || e[79] !== De || e[80] !== Re || e[81] !== Me || e[82] !== Fe || e[83] !== we || e[84] !== $e ? (Le = iZe(X7i, {
    agentReference: n,
    applySelectionSideEffects: se,
    autoFocus: !1,
    onCreateSideChat: oe,
    dynamicIslandContentActivation: "instant",
    dynamicIslandDeactivateOnSubmit: l,
    dynamicIslandKeepActive: a,
    dynamicIslandLabel: s,
    dynamicIslandLabelVisibility: o,
    dynamicIslandLabelWidth: "full",
    editorPanelFocusedRef: u,
    focusTreatment: "highlight",
    blockingFollowupTrayActive: le,
    hasNestedComposerInput: ce,
    images: ae,
    isEditing: de,
    editPillLabel: ue,
    editPillTitle: pe,
    isMentionItemsLoading: me,
    mcpServers: fe,
    mentionItems: be,
    onDrop: ge,
    onDynamicIslandActiveChange: p,
    onEditCancel: _e,
    onEditorReady: Ee,
    onEscape: Te,
    onFocusChange: M,
    onFurtherArrowDown: Ce,
    onFurtherArrowUp: De,
    onTextChange: Re,
    onCloudFileSelect: Me,
    onAttachmentSelect: Fe,
    onImageDrop: d.handleImageDrop,
    onImageRemove: d.handleImageRemove,
    onSaveImageDrawing: d.handleSaveImageDrawing,
    onImageSelect: we,
    onMentionQueryChange: d.handleMentionQueryChange,
    onConnectMCPServer: d.handleConnectMCPServer,
    onRunMCPServerAttentionAction: d.handleRunMCPServerAttentionAction,
    plusMenuFilePickerMode: d.plusMenuFilePickerMode,
    includeDocumentAttachments: d.includeDocumentAttachments,
    includeVideoAttachments: d.includeVideoAttachments,
    onSkillSelected: d.handleSkillSelected,
    onStop: d.handleStop,
    onSubmit: I,
    onToggleMCPServer: d.handleToggleMCPServer,
    placeholder: c,
    primarySubmitAction: d.primarySubmitAction,
    promptInputRef: d.promptInputRef,
    promptInputStylexStyles: dmx,
    ariaLabelKind: "fullscreen",
    requiresCloudCustomModesGate: y,
    resolvePastChatFirstPrompt: d.resolvePastChatFirstPrompt,
    skillsItems: d.skillsItems,
    slashCommands: d.slashCommands,
    slashMenuPlacement: "top-start",
    statusReactive: n.header.status,
    submitOverride: S,
    variant: "dynamic-island",
    voiceState: d.voiceState,
    children: $e
  }), e[33] = n, e[34] = c, e[35] = l, e[36] = a, e[37] = s, e[38] = o, e[39] = u, e[40] = d.applySelectionSideEffects, e[41] = d.handleCancelInputEdit, e[42] = d.handleConnectMCPServer, e[43] = d.handleEditorReady, e[44] = d.handleFileDrop, e[45] = d.handleImageDrop, e[46] = d.handleImageRemove, e[47] = d.handleMentionQueryChange, e[48] = d.handleRunMCPServerAttentionAction, e[49] = d.handleSaveImageDrawing, e[50] = d.handleSkillSelected, e[51] = d.handleStop, e[52] = d.handleToggleMCPServer, e[53] = d.images, e[54] = d.includeDocumentAttachments, e[55] = d.includeVideoAttachments, e[56] = d.isMentionItemsLoading, e[57] = d.mcpServers, e[58] = d.mentionItems, e[59] = d.plusMenuFilePickerMode, e[60] = d.primarySubmitAction, e[61] = d.promptInputRef, e[62] = d.resolvePastChatFirstPrompt, e[63] = d.skillsItems, e[64] = d.slashCommands, e[65] = d.voiceState, e[66] = M, e[67] = I, e[68] = p, e[69] = y, e[70] = S, e[71] = oe, e[72] = le, e[73] = ce, e[74] = de, e[75] = ue, e[76] = pe, e[77] = Te, e[78] = Ce, e[79] = De, e[80] = Re, e[81] = Me, e[82] = Fe, e[83] = we, e[84] = $e, e[85] = Le) : Le = e[85], iZe(UVb, {
    children: iZe("div", {
      ...N,
      className: re,
      "data-fullscreen-overlay": !0,
      ref: O,
      children: Le
    })
  });
}
Ace();
import { jsx as m6, jsxs as WHn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pmx = {
  agentPillLabel: {
    kzQI83: "glass-1iyjqo2",
    kmuXW: "glass-s83m0k",
    kCS8Yb: "glass-dl72j9",
    k7Eaqz: "glass-euugli",
    $$css: !0
  }
};
function Wou(t) {
  const e = $ou(26),
    {
      liveLabel: n,
      queuedCount: i,
      showDoneStatusDot: r,
      statusSize: s,
      turnDurationMs: o,
      workingLabelVariant: a
    } = t,
    l = r === void 0 ? !0 : r,
    c = s === void 0 ? "lg" : s,
    u = a === void 0 ? "tray" : a,
    d = n !== null;
  let h;
  e[0] !== o ? (h = o === void 0 ? "Done" : `Worked for ${t40(o)}`, e[0] = o, e[1] = h) : h = e[1];
  const p = h,
    f = d ? "running" : "done";
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    0: {
      className: "glass-1rg5ohu glass-9f619 glass-euugli glass-1jkqq1h glass-1ksdkmg glass-b3r6kr glass-1yxiud8 glass-uxw1ft glass-ebhuq6 glass-1h4wwuj glass-1lldw8n glass-brixnn"
    },
    2: {
      className: "glass-1rg5ohu glass-9f619 glass-euugli glass-1jkqq1h glass-1ksdkmg glass-b3r6kr glass-1yxiud8 glass-uxw1ft glass-ebhuq6 glass-1h4wwuj glass-1lldw8n glass-brixnn glass-1d0rsxr"
    },
    1: {
      className: "glass-9f619 glass-euugli glass-b3r6kr glass-uxw1ft glass-ebhuq6 glass-1h4wwuj glass-1lldw8n glass-brixnn glass-3nfvp2 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-h8yej3 glass-193iq5w glass-1yf7rl7 glass-1xpa7k"
    },
    3: {
      className: "glass-9f619 glass-euugli glass-b3r6kr glass-uxw1ft glass-ebhuq6 glass-1h4wwuj glass-1lldw8n glass-brixnn glass-1d0rsxr glass-3nfvp2 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-h8yej3 glass-193iq5w glass-1yf7rl7 glass-1xpa7k"
    }
  }, e[2] = g) : g = e[2];
  const _ = g[(u === "tray") << 1 | (u === "bar") << 0];
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    0: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa glass-euugli glass-193iq5w"
    },
    1: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa glass-euugli glass-193iq5w glass-h8yej3 glass-1iyjqo2 glass-s83m0k glass-dl72j9"
    }
  }, e[3] = b) : b = e[3];
  const y = b[(u === "bar") << 0];
  let S;
  e[4] !== d || e[5] !== l ? (S = d ? m6(swe, {
    color: "tertiary",
    shape: "sine_3x3",
    size: "xs",
    syncAnimationInstanceKey: "editor-panel-fullscreen-agent-status",
    variant: "default"
  }) : l ? m6("span", {
    "aria-hidden": !0,
    className: "glass-19j8p08 glass-1feg4er glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-1i4c3av glass-cwsv2z"
  }) : null, e[4] = d, e[5] = l, e[6] = S) : S = e[6];
  let k;
  e[7] !== p || e[8] !== d || e[9] !== n || e[10] !== c || e[11] !== u ? (k = d ? m6(W5e, {
    clipping: u === "bar" ? "fade" : "none",
    color: "secondary",
    shimmer: !0,
    size: c,
    text: n,
    textKey: `working:${n}`
  }) : m6(Jt, {
    className: "glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-euugli glass-uxw1ft glass-ebhuq6 glass-1h4wwuj glass-1lldw8n",
    size: c,
    children: p
  }), e[7] = p, e[8] = d, e[9] = n, e[10] = c, e[11] = u, e[12] = k) : k = e[12];
  let w;
  e[13] !== d || e[14] !== i ? (w = d && i > 0 ? WHn("span", {
    className: "glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-4b2ntj glass-uxw1ft",
    children: ["+", i]
  }) : null, e[13] = d, e[14] = i, e[15] = w) : w = e[15];
  let T;
  e[16] !== S || e[17] !== k || e[18] !== w || e[19] !== y ? (T = WHn("span", {
    ...y,
    children: [S, k, w]
  }), e[16] = S, e[17] = k, e[18] = w, e[19] = y, e[20] = T) : T = e[20];
  let I;
  return e[21] !== T || e[22] !== f || e[23] !== _ || e[24] !== u ? (I = m6("span", {
    "data-status": f,
    "data-variant": u,
    ..._,
    children: T
  }), e[21] = T, e[22] = f, e[23] = _, e[24] = u, e[25] = I) : I = e[25], I;
}
var GVb = Epx(t => {
  const e = $ou(3),
    n = s6(t.resolvedAgentReference, Oc.Composer);
  if (n === void 0) return null;
  let i;
  return e[0] !== n || e[1] !== t ? (i = m6(mmx, {
    ...t,
    agentWorkspace: n
  }), e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
});
GVb.displayName = "EditorPanelFullscreenAgentOverlay";