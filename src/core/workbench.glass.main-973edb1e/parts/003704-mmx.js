function mmx(t) {
  const e = $ou(205),
    {
      agentWorkspace: n,
      dynamicIslandActive: i,
      resolvedAgentReference: r,
      editorPanelFocusedRef: s,
      onDynamicIslandActiveChange: o,
      promptDismissRef: a
    } = t,
    {
      workspace: l
    } = ox();
  let c;
  e[0] !== r.header ? (c = jf(r.header), e[0] = r.header, e[1] = c) : c = e[1];
  const u = c,
    d = ZDe(),
    h = d && u,
    p = !u || d,
    f = d4n(!0),
    g = JS(),
    {
      editorPanelVisible: _
    } = WM(g, gmx),
    b = Qe(ll),
    y = Qe(oa),
    S = Qe(vee),
    k = $y(n, dh),
    w = $y(n, s5),
    [T, I] = kto(!1),
    A = r.header.id,
    [P, M] = kto(null),
    N = P?.agentId === A ? P.origin : null;
  let O;
  e[2] !== b || e[3] !== g ? (O = (Ji, gs) => {
    Ji && (g.setEditorPanelFullscreen(!1, {
      entrypoint: "agent_conversation_overlay"
    }), g.clearPersistedEditorPanelFullscreenForAgent(Ji), b.emit({
      type: "selectAgentRequested",
      payload: {
        agentId: Ji,
        preserveEditorPanelVisibility: !0,
        resetSelectedSubagent: gs?.resetSelectedSubagent
      }
    }), M(null), I(!1));
  }, e[2] = b, e[3] = g, e[4] = O) : O = e[4];
  const U = O;
  let j;
  e[5] !== r.header ? (j = y1(r.header), e[5] = r.header, e[6] = j) : j = e[6];
  const $ = j,
    H = k !== void 0;
  let W;
  e[7] !== $ || e[8] !== r.header.source || e[9] !== H ? (W = {
    parentIsSideChat: $,
    parentSource: r.header.source,
    hasTabPersistenceService: H
  }, e[7] = $, e[8] = r.header.source, e[9] = H, e[10] = W) : W = e[10];
  const z = W;
  let K;
  e[11] !== z ? (K = EB_(z), e[11] = z, e[12] = K) : K = e[12];
  const G = K;
  let Y;
  e[13] !== y || e[14] !== d || e[15] !== U || e[16] !== u || e[17] !== S || e[18] !== r.header.id || e[19] !== z || e[20] !== k ? (Y = Ji => {
    if (IB_(z) === "open-as-agent" || k === void 0) {
      U(Ji, {
        resetSelectedSubagent: !0
      });
      return;
    }
    n6s({
      glassProjectsEnabled: d,
      isProjectAgent: u,
      openStateService: S,
      parentAgentId: r.header.id,
      subagentId: Ji
    });
    const zs = y.getAgentHeader(Ji);
    if (!k.openSubagentTab({
      agentId: Ji,
      ownerAgentId: r.header.id,
      label: zs?.name.value
    })) {
      U(Ji, {
        resetSelectedSubagent: !0
      });
      return;
    }
    M(null), I(!1);
  }, e[13] = y, e[14] = d, e[15] = U, e[16] = u, e[17] = S, e[18] = r.header.id, e[19] = z, e[20] = k, e[21] = Y) : Y = e[21];
  const Q = Y;
  let X;
  e[22] !== T || e[23] !== A ? (X = Ji => {
    M(gs => {
      if (gs?.agentId === A && gs.origin !== null) return gs;
      const zs = Ji === "tray" ? "subagent-tray" : T ? "conversation" : null;
      return Ji === "tray" ? {
        agentId: A,
        origin: zs
      } : zs ? {
        agentId: A,
        origin: zs
      } : null;
    }), I(!1);
  }, e[22] = T, e[23] = A, e[24] = X) : X = e[24];
  const ee = X;
  let te;
  e[25] !== N ? (te = () => {
    const Ji = N;
    if (M(null), Ji === "conversation") {
      I(!0);
      return;
    }
  }, e[25] = N, e[26] = te) : te = e[26];
  const ie = te;
  let re;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (re = () => {
    M(null), I(!1);
  }, e[27] = re) : re = e[27];
  const se = re;
  let oe;
  e[28] !== n || e[29] !== _ || e[30] !== A || e[31] !== ee || e[32] !== Q || e[33] !== U || e[34] !== ie || e[35] !== h || e[36] !== G || e[37] !== r || e[38] !== l || e[39] !== p ? (oe = {
    agentReference: r,
    allowExpandWithoutRows: h,
    commandBridgeEnabled: _,
    dismissalStorageWorkspace: n,
    doneSectionEnabled: p,
    followupAgentId: A,
    projectRecentsEnabled: h,
    isViewingSubagent: !1,
    onDidClosePreview: se,
    onDidOpenPreview: ee,
    onExpandPreviewToChat: Q,
    onPreviewBackFromRoot: ie,
    onSelectAgent: U,
    openSubagentsInChatDirectly: G,
    parentAgentId: r.header.id,
    questionnaireTrayMounted: !0,
    trayWorkspace: l
  }, e[28] = n, e[29] = _, e[30] = A, e[31] = ee, e[32] = Q, e[33] = U, e[34] = ie, e[35] = h, e[36] = G, e[37] = r, e[38] = l, e[39] = p, e[40] = oe) : oe = e[40];
  const le = F2c(oe),
    ce = le.previewOpen,
    ae = z9_(k, _);
  let de;
  e[41] !== n || e[42] !== ae || e[43] !== r ? (de = {
    agentReference: r,
    chatWorkspace: n,
    editorSurfaces: ae
  }, e[41] = n, e[42] = ae, e[43] = r, e[44] = de) : de = e[44];
  const ue = t2c(de),
    {
      billingStatus: pe
    } = ue;
  let me;
  e[45] !== pe ? (me = () => {
    h6l(pe);
  }, e[45] = pe, e[46] = me) : me = e[46];
  const fe = me,
    be = T || ce;
  let ge;
  e[47] !== n || e[48] !== fe || e[49] !== r || e[50] !== be ? (ge = {
    resolvedAgentReference: r,
    agentWorkspace: n,
    onDidSendFollowupUserMessage: fe,
    paneRetargetSuspended: be
  }, e[47] = n, e[48] = fe, e[49] = r, e[50] = be, e[51] = ge) : ge = e[51];
  const _e = jVb(ge),
    Ee = _e.followupTargetAgentReference !== r;
  let ye;
  e[52] !== h || e[53] !== Ee ? (ye = qpx({
    isProjectRoot: h,
    followupTargetsPaneWorker: Ee
  }), e[52] = h, e[53] = Ee, e[54] = ye) : ye = e[54];
  const Te = ye;
  let Ce;
  e[55] !== _e.designAnnotationsSendable ? (Ce = {
    ready: _e.designAnnotationsSendable
  }, e[55] = _e.designAnnotationsSendable, e[56] = Ce) : Ce = e[56], ujs(_e.followupTargetAgentReference.header.id, _e.triggerSubmit, Ce);
  let De;
  e[57] !== _e.promptInputRef ? (De = () => AB_(_e.promptInputRef), e[57] = _e.promptInputRef, e[58] = De) : De = e[58];
  const Re = De,
    Me = ZHi(r.header.id),
    Fe = Ipx(null),
    [we, $e] = kto(null),
    Le = zu(r.header.name);
  let qe;
  e[59] !== y || e[60] !== w || e[61] !== T || e[62] !== r ? (qe = {
    agentRepositoryService: y,
    composerAgentService: w,
    conversationOpen: T,
    resolvedAgentReference: r
  }, e[59] = y, e[60] = w, e[61] = T, e[62] = r, e[63] = qe) : qe = e[63];
  const {
      hasUnreadMessages: Ue,
      isAgentGenerating: Pe,
      lastAiTurnDurationMs: Oe,
      liveAgentPeekLabel: Je,
      markAgentRead: it,
      showUnreadDoneStatusLabel: rt
    } = jpx(qe),
    Ke = dFn(_e.followupTargetAgentReference.header) && d,
    nt = _e.inputEditSession !== void 0;
  let ze;
  e[64] !== _e.handleCancelInputEdit || e[65] !== _e.handleSkillSelected || e[66] !== _e.promptInputRef || e[67] !== nt ? (ze = {
    promptInputRef: _e.promptInputRef,
    handleSkillSelected: _e.handleSkillSelected,
    isEditingInput: nt,
    cancelInputEdit: _e.handleCancelInputEdit
  }, e[64] = _e.handleCancelInputEdit, e[65] = _e.handleSkillSelected, e[66] = _e.promptInputRef, e[67] = nt, e[68] = ze) : ze = e[68];
  const {
      promptSelection: ct,
      handleQueueEditCancel: ht
    } = tPc(ze),
    [xe, lt] = kto(null);
  let He;
  e[69] === Symbol.for("react.memo_cache_sentinel") ? (He = () => {
    I(fmx);
  }, e[69] = He) : He = e[69];
  const Ne = He;
  let tt;
  e[70] !== g ? (tt = () => {
    g.setEditorPanelVisibleByUserNavigation({
      source: "local-user-intent",
      visible: !1
    });
  }, e[70] = g, e[71] = tt) : tt = e[71];
  const ot = tt,
    gt = le.hasRows,
    pt = le.statusLabel,
    mt = le.summaryLabel,
    bt = le.closePreview,
    It = le.collapseExpanded,
    Et = le.setExpanded;
  let Tt;
  e[72] !== bt || e[73] !== It ? (Tt = () => {
    M(null), I(!1), bt(), It();
  }, e[72] = bt, e[73] = It, e[74] = Tt) : Tt = e[74];
  const Gt = Tt;
  let jt;
  e[75] !== Et ? (jt = () => {
    M(null), I(!1), Et(!0);
  }, e[75] = Et, e[76] = jt) : jt = e[76];
  const Ft = jt;
  let Wt;
  e[77] !== Et ? (Wt = () => {
    Et(!1);
  }, e[77] = Et, e[78] = Wt) : Wt = e[78];
  const nn = Wt;
  let tn;
  e[79] !== T || e[80] !== i || e[81] !== ce ? (tn = {
    conversationOpen: T,
    dynamicIslandActive: i,
    subagentPreviewVisible: ce
  }, e[79] = T, e[80] = i, e[81] = ce, e[82] = tn) : tn = e[82];
  const {
      conversationTrayRequested: gn,
      conversationTraySlotVisible: Tn
    } = Gpx(tn),
    {
      focusWithin: In,
      handlers: en
    } = Ypx(),
    wn = pt !== null || Pe || rt;
  let fn;
  e[83] !== Je || e[84] !== pt ? (fn = Fpx({
    liveAgentPeekLabel: Je,
    subagentTrayStatusLabel: pt
  }), e[83] = Je, e[84] = pt, e[85] = fn) : fn = e[85];
  const {
    agentPillLiveLabel: xn,
    dynamicIslandLiveLabel: di
  } = fn;
  let Vn;
  e[86] !== xn || e[87] !== Oe ? (Vn = m6(Wou, {
    liveLabel: xn,
    queuedCount: 0,
    statusSize: "md",
    turnDurationMs: Oe
  }), e[86] = xn, e[87] = Oe, e[88] = Vn) : Vn = e[88];
  const Ti = Vn;
  let hi;
  e[89] !== di || e[90] !== _e.queueState.items.length || e[91] !== Oe ? (hi = m6(Wou, {
    liveLabel: di,
    queuedCount: _e.queueState.items.length,
    statusSize: "lg",
    turnDurationMs: Oe,
    workingLabelVariant: "bar"
  }), e[89] = di, e[90] = _e.queueState.items.length, e[91] = Oe, e[92] = hi) : hi = e[92];
  const Ci = wn ? hi : void 0;
  let un;
  e[93] !== Ue || e[94] !== it || e[95] !== o ? (un = Ji => {
    o(Ji), Ji && Ue && it();
  }, e[93] = Ue, e[94] = it, e[95] = o, e[96] = un) : un = e[96];
  const Ln = un;
  let Jn;
  e[97] !== nn || e[98] !== Ue || e[99] !== it ? (Jn = () => {
    nn(), Ue && it(), Ne();
  }, e[97] = nn, e[98] = Ue, e[99] = it, e[100] = Jn) : Jn = e[100];
  const Pi = Jn;
  let Mi;
  e[101] !== xn || e[102] !== Ti || e[103] !== T || e[104] !== Pi || e[105] !== Oe || e[106] !== rt ? (Mi = Ji => {
    const {
      expanded: gs
    } = Ji;
    return m6(Cs, {
      content: m6(to, {
        title: T ? "Hide conversation" : "Show conversation"
      }),
      placement: "top",
      children: m6(eXe, {
        "aria-expanded": gs,
        className: "glass-1c4vz4f glass-2lah0s glass-dl72j9",
        color: "primary",
        labelStyle: pmx.agentPillLabel,
        onClick: Pi,
        variant: "ghost",
        children: xn !== null || rt ? Ti : m6(Wou, {
          liveLabel: null,
          queuedCount: 0,
          showDoneStatusDot: !1,
          statusSize: "md",
          turnDurationMs: Oe
        })
      })
    });
  }, e[101] = xn, e[102] = Ti, e[103] = T, e[104] = Pi, e[105] = Oe, e[106] = rt, e[107] = Mi) : Mi = e[107];
  let $n;
  e[108] !== f || e[109] !== Le || e[110] !== Tn || e[111] !== gt || e[112] !== Re || e[113] !== ot || e[114] !== Ft || e[115] !== r || e[116] !== l || e[117] !== mt ? ($n = Ji => {
    const {
      active: gs
    } = Ji;
    return m6(N8_, {
      children: WHn(gi.Root, {
        children: [WHn(gi.Header, {
          children: [m6(gi.HeaderContent, {
            children: m6(gi.HeaderTitle, {
              tone: "muted",
              truncate: !0,
              children: Le?.trim() || "Agent"
            })
          }), WHn(gi.HeaderTrailing, {
            children: [gt && mt !== null ? m6(Fn, {
              onClick: Ft,
              size: "sm",
              variant: "text",
              children: mt
            }) : null, m6(gi.HeaderExpandButton, {
              "aria-label": "Expand",
              onClick: ot,
              tooltip: "Expand"
            }), m6(yEe, {})]
          })]
        }), m6(gi.Fill, {
          children: m6(emx, {
            agentReference: r,
            composerMaxWidthPx: f,
            displaced: !gs,
            getPaneDropForwardTarget: Re,
            remountKeyWorkspace: l,
            visible: Tn
          })
        })]
      })
    });
  }, e[108] = f, e[109] = Le, e[110] = Tn, e[111] = gt, e[112] = Re, e[113] = ot, e[114] = Ft, e[115] = r, e[116] = l, e[117] = mt, e[118] = $n) : $n = e[118];
  let Nn;
  e[119] !== T || e[120] !== A || e[121] !== Mi || e[122] !== $n ? (Nn = Npx({
    agentId: A,
    anchor: Mi,
    content: $n,
    onOpenChange: I,
    open: T
  }), e[119] = T, e[120] = A, e[121] = Mi, e[122] = $n, e[123] = Nn) : Nn = e[123];
  const Gn = Nn;
  let Ei;
  e[124] !== Gn.id ? (Ei = [{
    id: "agent-status",
    content: null,
    trayAnchorId: Gn.id,
    visible: !0
  }], e[124] = Gn.id, e[125] = Ei) : Ei = e[125];
  let Pn;
  e[126] !== i || e[127] !== In ? (Pn = Kpx({
    dynamicIslandActive: i,
    headerFocusWithin: In
  }), e[126] = i, e[127] = In, e[128] = Pn) : Pn = e[128];
  let An;
  e[129] !== Gn ? (An = [Gn], e[129] = Gn, e[130] = An) : An = e[130];
  let zn;
  e[131] !== Ei || e[132] !== Pn || e[133] !== An ? (zn = {
    leadingPills: Ei,
    coversEditorPanel: !0,
    headerOnScreen: Pn,
    hostTrays: An
  }, e[131] = Ei, e[132] = Pn, e[133] = An, e[134] = zn) : zn = e[134];
  const kn = zn,
    Di = _e.followupAgentWorkspace ?? n,
    on = _e.followupAgentWorkspace;
  let Xt;
  e[135] !== r ? (Xt = g2c(r), e[135] = r, e[136] = Xt) : Xt = e[136];
  let vn;
  e[137] !== _e.followupAgentWorkspace || e[138] !== _e.followupTargetAgentReference || e[139] !== r || e[140] !== Di || e[141] !== Xt ? (vn = {
    contextUsageCanvasWorkspace: Di,
    agentWorkspace: on,
    agentReference: r,
    selectedAgent: Xt,
    selectedAgentId: r.header.id,
    followupAgentId: _e.followupTargetAgentReference.composerDataHandle.composerId,
    followupTargetAgentReference: _e.followupTargetAgentReference,
    isViewingSubagent: !1
  }, e[137] = _e.followupAgentWorkspace, e[138] = _e.followupTargetAgentReference, e[139] = r, e[140] = Di, e[141] = Xt, e[142] = vn) : vn = e[142];
  let Hn;
  e[143] !== _e.applySkillSelectionSideEffects || e[144] !== _e.clearImages || e[145] !== _e.editingQueueItemId || e[146] !== _e.handleMentionQueryChange || e[147] !== _e.handleQueueItemSubmit || e[148] !== _e.handleSubmit || e[149] !== _e.images || e[150] !== _e.isMentionItemsLoading || e[151] !== _e.isPendingComputeTargetCloud || e[152] !== _e.mentionItems || e[153] !== _e.promptInputRef || e[154] !== _e.skillsItems || e[155] !== _e.stopVoice || e[156] !== _e.submitWithoutClearingPrompt || e[157] !== _e.triggerSubmit || e[158] !== _e.videos ? (Hn = {
    promptInputRef: _e.promptInputRef,
    mentionItems: _e.mentionItems,
    isMentionItemsLoading: _e.isMentionItemsLoading,
    handleMentionQueryChange: _e.handleMentionQueryChange,
    skillsItems: _e.skillsItems,
    isPendingComputeTargetCloud: _e.isPendingComputeTargetCloud,
    applySkillSelectionSideEffects: _e.applySkillSelectionSideEffects,
    images: _e.images,
    handleSubmit: _e.handleSubmit,
    handleQueueItemSubmit: _e.handleQueueItemSubmit,
    editingQueueItemId: _e.editingQueueItemId,
    triggerSubmit: _e.triggerSubmit,
    submitWithoutClearingPrompt: _e.submitWithoutClearingPrompt,
    clearImages: _e.clearImages,
    stopVoice: _e.stopVoice,
    videos: _e.videos
  }, e[143] = _e.applySkillSelectionSideEffects, e[144] = _e.clearImages, e[145] = _e.editingQueueItemId, e[146] = _e.handleMentionQueryChange, e[147] = _e.handleQueueItemSubmit, e[148] = _e.handleSubmit, e[149] = _e.images, e[150] = _e.isMentionItemsLoading, e[151] = _e.isPendingComputeTargetCloud, e[152] = _e.mentionItems, e[153] = _e.promptInputRef, e[154] = _e.skillsItems, e[155] = _e.stopVoice, e[156] = _e.submitWithoutClearingPrompt, e[157] = _e.triggerSubmit, e[158] = _e.videos, e[159] = Hn) : Hn = e[159];
  let Rn;
  e[160] !== _e.queueState || e[161] !== xe || e[162] !== ht || e[163] !== ct || e[164] !== vn || e[165] !== Hn ? (Rn = {
    target: vn,
    followup: Hn,
    queueState: _e.queueState,
    promptSelection: ct,
    followupPostInstallPlugin: xe,
    setFollowupPostInstallPlugin: lt,
    scrollToBottom: void 0,
    handleQueueEditCancel: ht
  }, e[160] = _e.queueState, e[161] = xe, e[162] = ht, e[163] = ct, e[164] = vn, e[165] = Hn, e[166] = Rn) : Rn = e[166];
  const Bn = Rn;
  let Hi;
  e[167] !== i || e[168] !== en || e[169] !== Me ? (Hi = Ji => m6(HVb, {
    focusHandlers: en,
    suppressAnimations: Me,
    visible: Vpx({
      blockingTrayActive: Ji.blockingTrayActive,
      dynamicIslandActive: i,
      voiceCallBarActive: Ji.voiceCallBarActive
    }),
    children: Ji.followupHeaderContent
  }), e[167] = i, e[168] = en, e[169] = Me, e[170] = Hi) : Hi = e[170];
  const vi = Hi,
    nr = N !== null,
    $i = u ? r.header.id : void 0;
  let mi;
  e[171] !== gn || e[172] !== Tn || e[173] !== i || e[174] !== Ci || e[175] !== s || e[176] !== _e || e[177] !== Gt || e[178] !== Ln || e[179] !== we || e[180] !== a || e[181] !== vi || e[182] !== ce || e[183] !== Me ? (mi = Ji => WHn($Vb, {
    onScrimDismiss: zpx({
      activeTrayId: Ji.activeTrayId,
      conversationTraySlotVisible: Tn,
      subagentPreviewVisible: ce
    }) ? Gt : void 0,
    overlayRef: Fe,
    suppressAnimations: Me,
    children: [m6(oPc, {
      state: Ji.panelKeyboardBridgeState
    }), m6(rmx, {
      promptlessHeader: _e.submissionDisabled ? vi(Ji) : null,
      ref: $e
    }), _e.submissionDisabled ? null : m6(WVb, {
      agentReference: _e.followupTargetAgentReference,
      chrome: Ji,
      defaultPlaceholder: "Send follow-up",
      dynamicIslandActive: i,
      dynamicIslandDeactivateOnSubmit: !Tn,
      dynamicIslandKeepActive: gn,
      dynamicIslandLabel: Ci,
      dynamicIslandLabelVisibility: Ci !== void 0 ? "always" : void 0,
      editorPanelFocusedRef: s,
      followup: _e,
      onDynamicIslandActiveChange: Ln,
      onSubmit: Ji.handleFollowupPromptSubmit,
      overlayRef: Fe,
      header: {
        container: we,
        content: vi(Ji)
      },
      promptDismissRef: a
    })]
  }), e[171] = gn, e[172] = Tn, e[173] = i, e[174] = Ci, e[175] = s, e[176] = _e, e[177] = Gt, e[178] = Ln, e[179] = we, e[180] = a, e[181] = vi, e[182] = ce, e[183] = Me, e[184] = mi) : mi = e[184];
  let _r;
  e[185] !== n || e[186] !== _e.handleGoalEdit || e[187] !== kn || e[188] !== Ke || e[189] !== Te || e[190] !== $i || e[191] !== mi ? (_r = m6(d3c, {
    editorPanelWorkspace: n,
    isActiveSurface: !0,
    isProjectChat: Ke,
    onGoalEditRequested: _e.handleGoalEdit,
    projectPillsEnabled: Te,
    projectRootAgentId: $i,
    surface: kn,
    children: mi
  }), e[185] = n, e[186] = _e.handleGoalEdit, e[187] = kn, e[188] = Ke, e[189] = Te, e[190] = $i, e[191] = mi, e[192] = _r) : _r = e[192];
  let rs;
  e[193] !== Bn || e[194] !== _r ? (rs = m6(p2c, {
    value: Bn,
    children: _r
  }), e[193] = Bn, e[194] = _r, e[195] = rs) : rs = e[195];
  let As;
  e[196] !== f || e[197] !== l || e[198] !== le || e[199] !== nr || e[200] !== rs ? (As = m6(y2c, {
    controller: le,
    hasPreviewBackTarget: nr,
    previewComposerMaxWidthPx: f,
    trayWorkspace: l,
    children: rs
  }), e[196] = f, e[197] = l, e[198] = le, e[199] = nr, e[200] = rs, e[201] = As) : As = e[201];
  let Wr;
  return e[202] !== ue || e[203] !== As ? (Wr = m6(DHi, {
    value: ue,
    children: As
  }), e[202] = ue, e[203] = As, e[204] = Wr) : Wr = e[204], Wr;
}
function fmx(t) {
  return !t;
}
function gmx(t) {
  return {
    editorPanelVisible: t.editorPanelVisible
  };
}
E(), xS(), t1e(), k1();
import { memo as vmx, useCallback as vJi, useMemo as _mx, useRef as bmx, useState as ymx } from "./react-runtime/react/esm-index-production.js";
E(), EL(), JG(), vv(), O_(), Ss(), fK(), F7n(), Gme(), Cu(), mm(), Yn();
import { c as Smx } from "./react-runtime/react/esm-compiler-runtime-production.js";
function qVb(t) {
  const e = Smx(36),
    {
      onProjectSelected: n,
      errorLogTag: i
    } = t,
    r = Qe(S7),
    s = Qe(a_),
    o = Qe(SU),
    a = Qe(LP),
    l = Qe(Lc),
    c = Qe(Zr),
    u = Qe(qin),
    {
      openModal: d
    } = wee(),
    h = Vnu();
  let p;
  e[0] !== c || e[1] !== a || e[2] !== n ? (p = (M, N) => {
    Tye(c, M.workspaceIdentifier, N), a.addProject(M), n(M, N);
  }, e[0] = c, e[1] = a, e[2] = n, e[3] = p) : p = e[3];
  const f = p;
  let g;
  e[4] !== i || e[5] !== r || e[6] !== s || e[7] !== f || e[8] !== l || e[9] !== o ? (g = () => {
    (async () => {
      const M = await mKe(r, o, {
        allowWorkspaceFiles: !0,
        fileService: s
      });
      M && f(hC(M), "glass_project_selector");
    })().catch(M => {
      l.error(`[${i}] Failed to open folder picker:`, M);
    });
  }, e[4] = i, e[5] = r, e[6] = s, e[7] = f, e[8] = l, e[9] = o, e[10] = g) : g = e[10];
  const _ = g;
  let b;
  e[11] !== i || e[12] !== r || e[13] !== s || e[14] !== f || e[15] !== l || e[16] !== o ? (b = () => {
    (async () => {
      const M = await mKe(r, o, {
        allowWorkspaceFiles: !0,
        fileService: s,
        title: "Add Workspace",
        workspaceFilePicker: !0
      });
      M && f(hC(M), "glass_project_selector");
    })().catch(M => {
      l.error(`[${i}] Failed to open workspace picker:`, M);
    });
  }, e[11] = i, e[12] = r, e[13] = s, e[14] = f, e[15] = l, e[16] = o, e[17] = b) : b = e[17];
  const y = b;
  let S;
  e[18] !== u || e[19] !== i || e[20] !== f || e[21] !== l ? (S = M => {
    (async () => {
      const N = await u.cloneRepository(M);
      N && f(hC(N), "glass_project_selector_clone_repo");
    })().catch(N => {
      l.error(`[${i}] Failed to clone repository:`, N);
    });
  }, e[18] = u, e[19] = i, e[20] = f, e[21] = l, e[22] = S) : S = e[22];
  const k = S;
  let w;
  e[23] !== f || e[24] !== d ? (w = M => {
    d("configure-ssh-workspace", {
      initialRemoteAuthority: M,
      onWorkspaceSelected: N => f(N, "glass_project_selector_ssh")
    });
  }, e[23] = f, e[24] = d, e[25] = w) : w = e[25];
  const T = w;
  let I;
  e[26] !== f || e[27] !== d ? (I = () => {
    d("configure-wsl-workspace", {
      onWorkspaceSelected: M => f(M, "glass_project_selector_wsl")
    });
  }, e[26] = f, e[27] = d, e[28] = I) : I = e[28];
  const A = I;
  let P;
  return e[29] !== k || e[30] !== T || e[31] !== A || e[32] !== _ || e[33] !== y || e[34] !== h ? (P = {
    handleOpenFolder: _,
    handleOpenWorkspace: y,
    handleCloneRepo: k,
    handleConnectSsh: T,
    handleConnectWsl: A,
    isWslConnectAvailable: h
  }, e[29] = k, e[30] = T, e[31] = A, e[32] = _, e[33] = y, e[34] = h, e[35] = P) : P = e[35], P;
}
Yn(), zf(), Dw(), UE(), Ytn(), bT(), QPt(), fFn(), V3c(), djs();
import { jsx as Tto, jsxs as kmx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var wmx = () => {},
  zVb = vmx(({
    dynamicIslandActive: t,
    resolvedAgentReference: e,
    editorPanelFocusedRef: n,
    onDynamicIslandActiveChange: i,
    promptDismissRef: r
  }) => {
    const s = jVb({
        resolvedAgentReference: e
      }),
      o = bmx(null),
      a = Qe(ll),
      l = Qe($1),
      [c, u] = ymx(!1),
      {
        cloudProjects: d
      } = e1e({
        cloudEnvService: l,
        includeGitRepoProjects: c
      }),
      {
        selectedTarget: h,
        combinedRecentProjects: p,
        handleSelectTarget: f,
        menuOpen: g,
        handleMenuOpenChange: _
      } = z3c({
        cloudProjects: d,
        promptInputRef: s.promptInputRef,
        draftAgent: e,
        projectSelectorOpen: c,
        onProjectSelectorOpenChange: u
      }),
      b = vJi(() => {
        _(!0);
      }, [_]);
    du("openProjectSelectorRequested", b);
    const y = zl(e.composerDataHandle, K => K?.data.unifiedMode),
      S = vJi((K, G) => {
        a.emit({
          type: "selectAgentRequested",
          payload: {
            agentId: K,
            ...G
          }
        });
      }, [a]),
      k = h !== void 0 && !ru(h),
      w = XPt(),
      {
        handleSubmit: T,
        isCreatingAgent: I
      } = $$b({
        selectedTarget: h,
        selfHostedAvailable: w.selfHostedAvailable,
        remoteControlAvailable: w.remoteControlAvailable,
        selectedTargetBranchName: void 0,
        defaultBranchesByRepo: [],
        resolvedDefaultBranchesByRepo: [],
        reposNeedingMismatchGate: [],
        emptyStateSupportsPromptAttachments: !1,
        draftAgent: e,
        selectedDraftId: e.header.id,
        selectedMode: y,
        onSelectAgent: S,
        images: s.images,
        waitForPendingImagePersists: s.waitForPendingImagePersists,
        getCloudDocumentFiles: s.getCloudDocumentFiles,
        getLocalDocumentFileSelections: s.getLocalDocumentFileSelections,
        clearCloudDocumentFiles: s.clearCloudDocumentFiles,
        restoreCloudDocumentFiles: s.restoreCloudDocumentFiles,
        promptInputRef: s.promptInputRef,
        clearPromptAttachments: s.clearAttachmentsWithContext,
        discardPendingDraft: s.discardPendingDraft,
        stopVoice: s.stopVoice,
        setEmptyStatePostInstallPlugin: wmx
      }),
      A = _mx(() => {
        if (I) return {
          type: "loading",
          tooltip: h?.glassWorktreeMode ? "Creating worktree..." : "Creating agent..."
        };
      }, [I, h?.glassWorktreeMode]),
      P = vJi(K => {
        f(mN(K)), u(!1);
      }, [f]),
      {
        handleOpenFolder: M,
        handleOpenWorkspace: N,
        handleCloneRepo: O,
        handleConnectSsh: U,
        handleConnectWsl: j,
        isWslConnectAvailable: $
      } = qVb({
        onProjectSelected: P,
        errorLogTag: "EditorPanelFullscreenOverlay"
      }),
      H = vJi(K => {
        T(K);
      }, [T]),
      W = vJi(() => {
        const K = s.promptInputRef.current?.getSubmitData?.();
        return K ? T(K) : void 0;
      }, [s.promptInputRef, T]);
    ujs(e.header.id, W, {
      ready: !I
    });
    const z = rQv({
      agentId: e.header.id,
      isDraft: !0,
      surface: "fullscreen-new-chat"
    });
    return kmx($Vb, {
      overlayRef: o,
      children: [Tto(hmx, {
        visible: t,
        children: Tto("div", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-euugli glass-193iq5w",
          children: Tto(P4s, {
            capabilities: O_c,
            cloudProjects: d,
            menuOpen: g,
            menuPlacement: "top-start",
            onCloneRepo: O,
            onConnectSsh: U,
            onConnectWsl: $ ? j : void 0,
            onMenuOpenChange: _,
            onOpenFolder: M,
            onOpenWorkspace: N,
            onSelectTarget: f,
            recentProjects: p,
            selectedTarget: h,
            triggerAppearance: "pill"
          })
        })
      }), Tto(WVb, {
        agentReference: e,
        defaultPlaceholder: "Let's kick something off",
        dynamicIslandActive: t,
        dynamicIslandKeepActive: g,
        editorPanelFocusedRef: n,
        followup: s,
        notice: z,
        onDynamicIslandActiveChange: i,
        onSubmit: H,
        overlayRef: o,
        promptDismissRef: r,
        requiresCloudCustomModesGate: k,
        submitOverride: A
      })]
    });
  });
zVb.displayName = "EditorPanelFullscreenDraftOverlay";
import { jsx as VVb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var KVb = Tpx(t => {
  const e = Cpx(6),
    n = `${t.resolvedAgentReference.stableId}::${t.resolvedAgentReference.composerDataHandle.composerId}`;
  if (t.resolvedAgentReference.header.source === "draft") {
    let r;
    return e[0] !== n || e[1] !== t ? (r = VVb(zVb, {
      ...t
    }, n), e[0] = n, e[1] = t, e[2] = r) : r = e[2], r;
  }
  let i;
  return e[3] !== n || e[4] !== t ? (i = VVb(GVb, {
    ...t
  }, n), e[3] = n, e[4] = t, e[5] = i) : i = e[5], i;
});
KVb.displayName = "EditorPanelFullscreenOverlay";
import { jsx as _Ji } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Cmx() {
  const t = PVb(6),
    e = JS();
  let n;
  t[0] !== e ? (n = () => e.setFullscreenPromptHidden(!1), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = _Ji(to, {
    title: "Show Chat"
  }), t[2] = r) : r = t[2];
  let s;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = _Ji($t, {
    name: "chevron-up",
    size: "sm"
  }), t[3] = s) : s = t[3];
  let o;
  return t[4] !== i ? (o = _Ji(Cs, {
    content: r,
    placement: "top",
    sameAxisOnly: !0,
    children: _Ji("button", {
      "aria-label": "Show Chat",
      onClick: i,
      type: "button",
      className: "glass-10l6tqk glass-1ey2m1c glass-1nrll8i glass-uuh30 glass-htitgo glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-jmh96e glass-exx8yu glass-1rkehhm glass-18d9i69 glass-14x1fni glass-1ghz6dp glass-f1vpex glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1sy0etr glass-1dcy8l4 glass-1upd4za glass-frllxf glass-jppbhk glass-19aaqeu glass-7gh5u8 glass-1wm8ruf glass-o5v014 glass-1ypdohk glass-t3l3uh glass-gdialr glass-wji4o3",
      children: s
    })
  }), t[4] = i, t[5] = o) : o = t[5], o;
}
function Tmx(t) {
  const e = PVb(6),
    {
      dynamicIslandActive: n,
      resolvedAgentReference: i,
      editorPanelFocusedRef: r,
      onDynamicIslandActiveChange: s,
      promptDismissRef: o
    } = t,
    a = pre();
  if (!wpx(!0, !a)) return null;
  let c;
  return e[0] !== n || e[1] !== r || e[2] !== s || e[3] !== o || e[4] !== i ? (c = _Ji(KVb, {
    dynamicIslandActive: n,
    editorPanelFocusedRef: r,
    onDynamicIslandActiveChange: s,
    promptDismissRef: o,
    resolvedAgentReference: i
  }), e[0] = n, e[1] = r, e[2] = s, e[3] = o, e[4] = i, e[5] = c) : c = e[5], c;
}
E(), Bm(), Uk(), F0();
import { c as Emx } from "./react-runtime/react/esm-compiler-runtime-production.js";
gce();
import { jsx as Eto, jsxs as Imx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YVb(t) {
  const e = Emx(10),
    {
      message: n
    } = t,
    i = JS();
  let r;
  e[0] !== i ? (r = () => i.toggleEditorPanelByUserIntent(), e[0] = i, e[1] = r) : r = e[1];
  const s = r,
    o = Op(YZt);
  let a;
  e[2] !== s || e[3] !== o ? (a = Eto("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-f2gx5w glass-78zum5 glass-6s0dn4 glass-16b7oty glass-lvsv26 glass-67bb7w",
    "data-component": "editor-panel-loading-view-toggle",
    children: Eto(fHn, {
      onToggle: s,
      panelShortcut: o,
      tooltipPlacement: "bottom",
      variant: "hide"
    })
  }), e[2] = s, e[3] = o, e[4] = a) : a = e[4];
  let l;
  e[5] !== n ? (l = Eto("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-byyjgo glass-19aaqeu",
    "data-component": "editor-panel-loading-view-content",
    children: Eto(e6, {
      label: n
    })
  }), e[5] = n, e[6] = l) : l = e[6];
  let c;
  return e[7] !== a || e[8] !== l ? (c = Imx("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-78zum5 glass-6s0dn4 glass-l56j7k",
    "data-component": "editor-panel-loading-view",
    children: [a, l]
  }), e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
E(), Uk(), xen();
import { c as xmx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Amx, useState as Rmx } from "./react-runtime/react/esm-index-production.js";
E(), Rt();
import { c as Pmx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt();
import { c as XVb } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), JHi(), Zjs();
import { c as Gou } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Mmx } from "./react-runtime/react/esm-index-production.js";
import { jsx as SQ, jsxs as QVb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZVb(t) {
  const e = Gou(55),
    {
      triggerValue: n,
      items: i,
      rank: r,
      searchThreshold: s,
      icon: o,
      labels: a,
      getKey: l,
      getLabel: c,
      onSelect: u,
      footer: d
    } = t,
    [h, p] = Mmx(""),
    f = i.length > s;
  let g;
  if (e[0] !== i || e[1] !== h || e[2] !== r) {
    const X = h.trim();
    g = X ? r(X, i, i.length) : i, e[0] = i, e[1] = h, e[2] = r, e[3] = g;
  } else g = e[3];
  const _ = g;
  let b;
  if (e[4] !== l || e[5] !== i) {
    let X;
    e[7] !== l ? (X = ee => ({
      item: ee,
      key: l(ee),
      kind: "result"
    }), e[7] = l, e[8] = X) : X = e[8], b = i.map(X), e[4] = l, e[5] = i, e[6] = b;
  } else b = e[6];
  const y = b;
  let S;
  e[9] !== d ? (S = d ? {
    footer: d,
    kind: "footer"
  } : void 0, e[9] = d, e[10] = S) : S = e[10];
  const k = S;
  let w;
  e[11] !== y ? (w = {
    id: "results",
    items: y
  }, e[11] = y, e[12] = w) : w = e[12];
  const T = w;
  let I;
  e[13] !== k ? (I = k ? {
    id: "footer",
    items: [k]
  } : void 0, e[13] = k, e[14] = I) : I = e[14];
  const A = I;
  let P;
  e[15] !== A || e[16] !== T ? (P = A ? [T, A] : [T], e[15] = A, e[16] = T, e[17] = P) : P = e[17];
  const M = P;
  let N;
  if (e[18] !== l || e[19] !== y || e[20] !== _) {
    const X = new Map(y.flatMap(Nmx));
    N = _.flatMap(ee => {
      const te = X.get(l(ee));
      return te ? [te] : [];
    }), e[18] = l, e[19] = y, e[20] = _, e[21] = N;
  } else N = e[21];
  const O = N;
  let U;
  e[22] !== O ? (U = {
    id: "results",
    items: O
  }, e[22] = O, e[23] = U) : U = e[23];
  let j;
  e[24] !== k ? (j = k ? [{
    id: "footer",
    items: [k]
  }] : [], e[24] = k, e[25] = j) : j = e[25];
  let $;
  e[26] !== U || e[27] !== j ? ($ = [U, ...j], e[26] = U, e[27] = j, e[28] = $) : $ = e[28];
  const H = $,
    W = f ? "search" : "menu";
  let z;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (z = X => {
    X || p("");
  }, e[29] = z) : z = e[29];
  let K;
  e[30] !== o ? (K = SQ($t, {
    name: o
  }), e[30] = o, e[31] = K) : K = e[31];
  let G;
  e[32] !== a.trigger || e[33] !== K || e[34] !== n ? (G = SQ(Ua.SubMenuTrigger, {
    leading: K,
    value: n,
    children: a.trigger
  }), e[32] = a.trigger, e[33] = K, e[34] = n, e[35] = G) : G = e[35];
  let Y;
  e[36] !== H || e[37] !== d || e[38] !== A || e[39] !== l || e[40] !== c || e[41] !== M || e[42] !== o || e[43] !== f || e[44] !== i.length || e[45] !== a || e[46] !== u || e[47] !== h || e[48] !== T || e[49] !== _ ? (Y = f ? SQ(Ua.Root, {
    filteredItems: H,
    groups: M,
    inputValue: h,
    itemToStringLabel: X => X.kind === "result" ? c(X.item) : X.footer.label,
    mode: "action",
    onInputValueChange: p,
    children: QVb(Ua.SubMenuSearchContent, {
      "aria-label": a.content,
      maxHeight: Jjs,
      width: xPc,
      children: [SQ(Ua.Input, {
        "aria-label": a.search,
        placeholder: a.placeholder(i.length)
      }), SQ(Ua.GroupEmptyState, {
        group: T,
        children: a.empty
      }), SQ(Ua.List, {
        footer: A ? SQ(Ua.Footer, {
          group: A,
          children: Dmx
        }) : void 0,
        children: SQ(Ua.ScrollArea, {
          group: T,
          children: X => X.kind === "result" ? SQ(Ua.Item, {
            leading: SQ($t, {
              name: o
            }),
            onSelect: () => u(X.item),
            value: X,
            children: c(X.item)
          }, X.key) : null
        })
      })]
    })
  }) : SQ(Ua.SubMenuContent, {
    "aria-label": a.content,
    footer: d ? SQ(mn.Item, {
      leading: SQ($t, {
        name: d.icon
      }),
      onSelect: d.onSelect,
      trailing: d.trailing,
      children: d.label
    }) : void 0,
    maxHeight: Jjs,
    width: xPc,
    children: _.map(X => SQ(mn.Item, {
      label: c(X),
      leading: SQ($t, {
        name: o
      }),
      onSelect: () => u(X),
      children: c(X)
    }, l(X)))
  }), e[36] = H, e[37] = d, e[38] = A, e[39] = l, e[40] = c, e[41] = M, e[42] = o, e[43] = f, e[44] = i.length, e[45] = a, e[46] = u, e[47] = h, e[48] = T, e[49] = _, e[50] = Y) : Y = e[50];
  let Q;
  return e[51] !== W || e[52] !== G || e[53] !== Y ? (Q = QVb(Ua.SubMenu, {
    contentType: W,
    onOpenChange: z,
    children: [G, Y]
  }), e[51] = W, e[52] = G, e[53] = Y, e[54] = Q) : Q = e[54], Q;
}
function Dmx(t) {
  return t.kind === "footer" ? SQ(Ua.Item, {
    leading: SQ($t, {
      name: t.footer.icon
    }),
    onSelect: t.footer.onSelect,
    trailing: t.footer.trailing,
    value: t,
    children: t.footer.label
  }) : null;
}
function Nmx(t) {
  return t.kind === "result" ? [[t.key, t]] : [];
}
function Lmx(t) {
  const e = Gou(4),
    {
      item: n,
      onOpenPlan: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    trigger: "Plans",
    content: "Plans",
    search: "Search plans",
    empty: "No matching plans",
    placeholder: Omx
  }, e[0] = r) : r = e[0];
  let s;
  return e[1] !== n || e[2] !== i ? (s = SQ(ZVb, {
    getKey: Bmx,
    getLabel: Fmx,
    icon: "list-todo",
    items: n.plans,
    labels: r,
    searchThreshold: LU_,
    onSelect: i,
    rank: Qjs,
    triggerValue: n
  }), e[1] = n, e[2] = i, e[3] = s) : s = e[3], s;
}
function Omx(t) {
  return `Search ${t} plans\u2026`;
}
function Fmx(t) {
  return t.title;
}
function Bmx(t) {
  return t.planId;
}