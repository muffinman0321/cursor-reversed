function Ctw(t) {
  const {
      bubble: e,
      subagentPreviewName: n
    } = t,
    i = e.text ?? "",
    r = xes(i),
    s = i.length > Bki;
  if (!(r.trim() !== "" && !s || n !== void 0 && !s)) return {
    body: {
      kind: "placeholder",
      text: s ? "Message is too long to display" : t.imageCount > 0 ? `${t.imageCount} ${t.imageCount === 1 ? "Image" : "Images"}` : t.videoCount > 0 ? `${t.videoCount} ${t.videoCount === 1 ? "Video" : "Videos"}` : t.terminalSelectionCount > 0 ? "Using terminal selections" : "Empty message..."
    }
  };
  const l = WZg(e, r),
    c = n === void 0 ? l : ctw(l, r, n);
  if (lG(c) !== void 0) return {
    body: {
      kind: "tiptap",
      content: c
    }
  };
  if (c.trim() === "" || rIs(c)) return {
    body: {
      kind: "placeholder",
      text: "Empty message..."
    }
  };
  const u = pZg(c, t.slack);
  return {
    body: {
      kind: "plain",
      text: mZg(u),
      parts: u
    }
  };
}
function Ttw(t) {
  const {
      runtime: e,
      bubbleId: n
    } = t,
    i = e.messageContext,
    r = e.composerDataHandle(),
    s = i.currentComposer(),
    o = e.getBubble(n),
    a = e.getBubbleIndex(n),
    l = v2f(s, i.projectHumanBubbleLane?.()),
    c = i.enableStickyHumanMessages?.() === !0,
    u = {
      bubbleId: n,
      serverBubbleId: o?.serverBubbleId,
      messageIndex: a,
      location: i.location(),
      hideHumanMessages: i.hideHumanMessages() === !0,
      stickyEnabled: c,
      isStandalone: e.isStandalone(),
      inProjectBubbleLane: l,
      filledBubble: l && !c && e.projectFilledBubbleEnabled(),
      isSubagent: i.isSubagent?.() ?? (s.subagentInfo !== void 0 && s.isBestOfNSubcomposer !== !0)
    };
  if (o === void 0 || o.isPlaceholder === !0) return {
    ...u,
    ...sIs,
    state: o?.failedToLoad === !0 ? "failed" : "placeholder"
  };
  if (o.failedToLoad === !0) return {
    ...u,
    ...sIs,
    state: "failed"
  };
  const d = i.isEditingBubbleId?.(n) ?? s.editingBubbleId === n,
    h = s.subagentInfo?.subagentTypeName,
    p = h === "bugbot" || h === "security-review",
    f = e.agentReference(),
    g = f?.header?.source,
    _ = g === "cloud",
    b = _ && e.cloudAgentResubmitGateEnabled() && mrl(o) !== void 0,
    y = _ ? !b : g === "claude-code",
    S = ftw(o),
    k = S === void 0 ? gtw(o) : void 0;
  if (p && k === void 0) return {
    ...u,
    ...sIs,
    state: "suppressed",
    isBeingEdited: d
  };
  const w = jJ0(() => s, n, i.isSelectedBubbleId),
    T = pew({
      overrideIsGeneratingAndLast: void 0,
      bubbleId: n,
      isActiveGeneratingHumanBubbleId: i.isActiveGeneratingHumanBubbleId,
      fallback: () => s.status === "generating" && (i.isLastHumanBubbleId?.(n) ?? e.isLastHumanBubble(n))
    }),
    I = !d && e.isExecutionBlockedByReview(n),
    A = i.afterMinCurrentEditBubbleIdx() !== -1 && i.afterMinCurrentEditBubbleIdx() <= a,
    P = o.isOptimistic === !0 && (Dts(o) || o.isPendingInterrupt === !0),
    M = o.context?.selectedImages ?? [],
    N = (o.context?.selectedVideos ?? []).map(me => ({
      id: me.uuid,
      name: me.filename,
      path: me.path,
      loadedAt: me.loadedAt
    })),
    O = o.context?.terminalSelections?.length ?? 0,
    U = Zjl(o.context?.extraContext),
    j = [];
  let $ = 0;
  for (const me of o.capabilityContexts ?? []) if (me.data.case === "slackIntegration") {
    const fe = (me.data.value?.thread ?? "").split(`
`);
    j.push({
      key: `slack-thread-${$}`,
      lines: fe.map((be, ge) => ({
        key: `slack-line-${$}-${ge}`,
        text: be
      }))
    }), $ += 1;
  }
  e.checkpointRevision();
  const H = ws(() => Kew(e.checkpointReadServices, r, n)),
    W = Xew(e.checkpointReadServices, r, n, H),
    z = s.createdFromBackgroundAgent?.bcId !== void 0 || e.resolvedBcId() !== void 0,
    K = T && !l,
    G = i.isCurrentBubbleId?.(n) ?? s.currentBubbleId === n,
    Y = DKt(o),
    Q = Y ? o.checkpointId !== void 0 && !G && !T : W && !T,
    X = k === void 0 && !u.isSubagent && (K || Q) && !z,
    ee = s.currentBubbleId ? e.getBubbleIndex(s.currentBubbleId) : -1,
    te = ee !== -1 && a > ee,
    ie = k !== void 0 || d ? "none" : y ? "select" : u.isSubagent ? "expand" : te ? "revert-after-checkout" : "edit",
    re = y && u.isStandalone,
    se = ptw({
      isSubagent: u.isSubagent,
      isSelected: w,
      disableResubmits: y,
      isFindReveal: i.isFindRevealBubbleId?.(n) === !0
    }),
    oe = s.todos ?? [],
    le = oe.some(me => me.status !== "cancelled") && oe.every(me => me.status === "completed" || me.status === "cancelled");
  s.fullConversationHeadersOnly.length, s.subagentInfo?.conversationLengthAtSpawn;
  const ce = le && ws(() => ytw(NKt({
      fullConversationHeadersOnly: Jc(s.fullConversationHeadersOnly),
      subagentInfo: s.subagentInfo
    })) === n),
    ae = ktw({
      before: le ? [] : Stw(s, a, e.getBubble),
      current: oe,
      isGeneratingAndLast: T,
      ownsFinishedTodoList: ce
    }),
    de = e.isGlass && Ggl({
      composer: s
    }) === "enabled",
    ue = ae !== void 0,
    pe = de ? void 0 : ae;
  return {
    ...u,
    state: "visible",
    hiddenSimulated: S === void 0 && k === void 0 && jZg(o),
    slackDisplay: S,
    simulatedAction: k,
    dimmed: k === void 0 && (P || I || A),
    pointerEventsNone: k === void 0 && I,
    humanMessageStyle: k === void 0 ? i.humanMessageStyle() : void 0,
    isSticky: i.isStickyHumanBubbleId?.(n) ?? !1,
    stickyExempt: qe0(o),
    isBeingEdited: k === void 0 && d,
    isSelected: w,
    disableResubmits: y,
    cloudReadonlyStandalone: re,
    clickAction: ie,
    isPlanMode: o.unifiedMode === qtt.PLAN,
    ...Ctw({
      bubble: o,
      subagentPreviewName: U,
      imageCount: M.length,
      videoCount: N.length,
      terminalSelectionCount: O,
      slack: f?.backgroundComposerData?.externalSourceMetadata?.slack
    }),
    bodyExpanded: se,
    images: M,
    videos: N,
    slackThreads: j,
    senderAttribution: _tw(o, e, s.subagentInfo?.parentComposerId?.trim() || e.parentAgentId()),
    showStopButton: X && K,
    showRestoreButton: X && Q,
    stopKeybinding: e.cancelStepKeybindingLabel(),
    showCheckedOutChip: !Y && !u.isSubagent && !W && G,
    showGlassPromptContextMenu: u.isStandalone && e.isGlass,
    todoAdjacentLayout: ue,
    todoSummary: pe,
    planExecution: Y ? {
      executionLabel: Sgf({
        inParallel: o.simulatedMsgReason === Ou.BUILD_IN_PARALLEL
      }),
      explicitPlanTitle: o.planTitle,
      planUri: o.planUri,
      todos: s.todos ?? [],
      isCheckedOutToThisBubble: G
    } : void 0
  };
}
var sIs,
  qZg = L({
    "composerHumanRowModel.js"() {
      "use strict";

      E(), _i(), D1(), lp(), zo(), Su(), ju(), uAn(), G6i(), Lu(), og(), Qew(), Vg(), m2f(), Bg(), $jl(), _Zg(), e7(), ltw(), KI(), utw(), $Zg(), hlt(), mtw(), tIs(), sIs = {
        dimmed: !1,
        pointerEventsNone: !1,
        hiddenSimulated: !1,
        humanMessageStyle: void 0,
        isSticky: !1,
        stickyExempt: !1,
        isBeingEdited: !1,
        isSelected: !1,
        disableResubmits: !0,
        cloudReadonlyStandalone: !1,
        clickAction: "none",
        isPlanMode: !1,
        slackDisplay: void 0,
        simulatedAction: void 0,
        body: {
          kind: "placeholder",
          text: ""
        },
        bodyExpanded: !1,
        images: [],
        videos: [],
        slackThreads: [],
        senderAttribution: void 0,
        showStopButton: !1,
        showRestoreButton: !1,
        stopKeybinding: void 0,
        showCheckedOutChip: !1,
        showGlassPromptContextMenu: !1,
        todoAdjacentLayout: !1,
        todoSummary: void 0,
        planExecution: void 0
      };
    }
  });
function Etw(t, e) {
  return t.shiftKey || e?.isCollapsed === !1;
}
var Itw = L({
  "composerHumanMessageSelection.js"() {
    "use strict";

    E();
  }
});
import { jsx as xtw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Atw(t, e) {
  const n = pGe(t.payload);
  return n?.case !== "pastChatSelection" || uX(n.agentId) === void 0 ? e : {
    ...e,
    action: {
      kind: "openChat",
      agentId: n.agentId
    }
  };
}
function Rtw(t, e) {
  return t.action.kind === "openChat" ? xtw(i8l, {
    agentId: t.action.agentId,
    children: e
  }) : e;
}
var zZg = L({
  "composerHumanRowChatMention.react.js"() {
    "use strict";

    E(), Rt(), JOi(), R2();
  }
});
import { jsx as Ptw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Mtw({
  label: t,
  link: e,
  openSlackUserMention: n
}) {
  const i = r => {
    r.preventDefault(), r.stopPropagation(), n(e);
  };
  return Ptw("a", {
    className: "glass-l1v4ol glass-1hl2dhg glass-1ypdohk",
    "data-slack-mention": "",
    href: e.webUrl,
    title: "Open in Slack",
    onClick: i,
    children: t
  });
}
var Dtw = L({
    "ComposerHumanRowSlackMention.react.js"() {
      "use strict";

      E();
    }
  }),
  VZg,
  Ntw,
  r$l,
  KZg,
  s$l,
  Ltw,
  Otw = L({
    "glass-menubar-command-ids.js"() {
      "use strict";

      E(), zx(), VZg = "openIde", Ntw = `glass.${VZg}`, r$l = "newAgentFromKeyboard", KZg = `glass.${r$l}`, s$l = "openWorkspace", Ltw = `glass.${s$l}`;
    }
  }),
  YZg,
  o$l,
  YZt,
  a$l,
  oIs,
  l$l,
  XZg,
  QZg,
  c$l,
  u$l,
  d$l,
  h$l,
  p$l,
  Ftw,
  m$l,
  Btw,
  ZZg,
  f$l,
  g$l,
  v$l,
  JZg,
  eJg,
  tJg,
  _$l,
  q6i,
  b$l,
  nJg,
  y$l,
  S$l,
  k$l,
  w$l,
  iJg,
  rJg,
  C$l,
  sJg,
  oJg,
  aJg,
  lJg,
  T$l,
  Utw,
  cJg,
  uJg,
  dJg,
  E$l,
  jtw,
  I$l,
  hJg,
  x$l,
  pJg,
  mJg,
  A$l,
  R$l,
  P$l,
  M$l,
  D$l,
  fJg,
  gJg,
  vJg,
  N$l,
  $tw,
  _Jg,
  bJg,
  yJg,
  L$l,
  SJg,
  O$l,
  kJg,
  F$l,
  wJg,
  CJg,
  TJg,
  EJg,
  IJg,
  xJg,
  AJg,
  RJg,
  PJg,
  MJg,
  DJg,
  NJg,
  LJg,
  B$l,
  OJg,
  U$l,
  FJg,
  j$l,
  BJg,
  $$l,
  UJg,
  jJg,
  H$l,
  $Jg,
  W$l,
  HJg,
  G$l,
  WJg,
  q$l,
  GJg,
  z$l,
  V$l,
  qJg,
  K$l,
  zJg,
  Y$l,
  VJg,
  X$l,
  KJg,
  YJg,
  XJg,
  QJg,
  ZJg,
  JJg,
  eev,
  tev,
  nev,
  iev,
  Q$l,
  rev,
  Z$l,
  sev,
  J$l,
  eHl,
  oev,
  aev,
  tHl,
  lev,
  nHl,
  z6i,
  cev,
  iHl,
  uev,
  dev,
  hev,
  rHl,
  pev,
  sHl,
  Htw,
  oHl,
  Wtw,
  aHl,
  Gtw,
  lHl,
  qtw,
  cHl,
  mev,
  fev,
  gev,
  vev,
  _ev,
  bev,
  yev,
  Sev,
  kev,
  wev,
  Cev,
  Tev,
  Eev,
  Iev,
  xev,
  Aev,
  uHl,
  ztw,
  Rev,
  Pev,
  Mev,
  V6i,
  Dev,
  Nev,
  Lev,
  K6i,
  Oev,
  dHl,
  Fev,
  hHl,
  Bev,
  Y6i,
  Uev,
  pHl,
  jev,
  mHl,
  $ev,
  X6i,
  Hev,
  fHl,
  Wev,
  Gev,
  Q6i,
  qev,
  zev,
  Z6i,
  Vev,
  Kev,
  gHl,
  Yev,
  vHl,
  Xev,
  Qev,
  Zev,
  _Hl,
  Jev,
  J6i,
  etv,
  bHl,
  ttv,
  ntv,
  itv,
  rtv,
  aIs,
  stv,
  yHl,
  SHl,
  otv,
  kHl,
  wHl,
  atv,
  CHl,
  THl,
  EHl,
  ltv,
  IHl,
  lIs,
  ctv,
  xHl,
  cIs,
  utv,
  AHl,
  uIs,
  dtv,
  RHl,
  PHl,
  htv,
  ptv,
  mtv,
  ftv,
  gtv,
  vtv,
  _tv,
  btv,
  ytv,
  Stv,
  ktv,
  wtv,
  Ctv,
  Ttv,
  Etv,
  Itv,
  MHl,
  DHl,
  xtv,
  Atv,
  Rtv,
  Ptv,
  Mtv,
  NHl,
  LHl,
  OHl,
  Dtv,
  FHl,
  BHl,
  UHl,
  Ntv,
  jHl,
  Ltv,
  $Hl,
  Otv,
  HHl,
  Ftv,
  WHl,
  GHl,
  Btv,
  Utv,
  qHl,
  jtv,
  $tv,
  Htv,
  zHl,
  VHl,
  KHl,
  XZt,
  YHl,
  XHl,
  QHl,
  ZHl,
  JHl,
  dIs,
  Wtv,
  Gtv,
  qtv,
  ztv,
  Vtv,
  Ktv,
  Ytv,
  Xtv,
  Qtv,
  Ztv,
  eWl,
  Vtw,
  tWl,
  Ktw,
  Jtv,
  hIs,
  e5i,
  pIs,
  t5i,
  nWl,
  iWl,
  env,
  tnv,
  rWl,
  nnv,
  inv,
  Bm = L({
    "command-ids.js"() {
      "use strict";

      E(), AJ(), Otw(), YZg = "applyIdeWorkspaceHandoff", o$l = "togglePanel", YZt = `glass.${o$l}`, a$l = "enterEditorPanelFullscreen", oIs = `glass.${a$l}`, l$l = "exitEditorPanelFullscreen", XZg = `glass.${l$l}`, QZg = "toggleSidebar", c$l = "toggleSidebarFromKeyboard", u$l = `glass.${c$l}`, d$l = "openPalette", h$l = `glass.${d$l}`, p$l = "openFilePrioritizedPalette", Ftw = `glass.${p$l}`, m$l = "openAgentPrioritizedPalette", Btw = `glass.${m$l}`, ZZg = "reopenLastClosedTab", f$l = "openBrowserTab", g$l = `glass.${f$l}`, v$l = "toggleTerminal", JZg = `glass.${v$l}`, eJg = "runWorkspaceTask", tJg = "toggleChatStatusBar", _$l = "openFilesTab", q6i = `glass.${_$l}`, b$l = "toggleFileTreeSidebar", nJg = `glass.${b$l}`, y$l = "filesNavigateBack", S$l = `glass.${y$l}`, k$l = "filesNavigateForward", w$l = `glass.${k$l}`, iJg = "openGallery", rJg = "openColorReference", C$l = "toggleTileFullscreen", sJg = `glass.${C$l}`, oJg = "openPlanTab", aJg = "openMarketplace", lJg = "focusCustomizeSearch", T$l = "closeGlassCustomize", Utw = `glass.${T$l}`, cJg = "openAutomations", uJg = "saveAutomation", dJg = "backFromAutomation", E$l = "closeGlassAutomations", jtw = `glass.${E$l}`, I$l = "openProjectSelector", hJg = `glass.${I$l}`, x$l = "openInstanceSelector", pJg = `glass.${x$l}`, mJg = "cycleInstanceSelector", A$l = "openBranchSelector", R$l = `glass.${A$l}`, P$l = "newTab", M$l = `glass.${P$l}`, D$l = "newProjectSubagent", fJg = `glass.${D$l}`, gJg = "ignoreSaveAsChordInProject", vJg = "newOutputView", N$l = "showOutputChannelTab", $tw = `glass.${N$l}`, _Jg = "openEditorPanelNewTabMenu", bJg = "showTerminalFind", yJg = "showChatFind", L$l = "hideChatFind", SJg = `glass.${L$l}`, O$l = "nextChatFindMatch", kJg = `glass.${O$l}`, F$l = "previousChatFindMatch", wJg = `glass.${F$l}`, CJg = "showFileEditorFind", TJg = "fileEditorSelectAll", EJg = "diffSelectAll", IJg = "fileEditorFold", xJg = "fileEditorUnfold", AJg = "fileEditorFoldRecursively", RJg = "fileEditorUnfoldRecursively", PJg = "fileEditorFoldAll", MJg = "fileEditorUnfoldAll", DJg = "fileEditorFoldLevel", NJg = "fileEditorFormatDocument", LJg = "showFileGoToLine", B$l = "hideFileGoToLine", OJg = `glass.${B$l}`, U$l = "hideMarkdownPreviewFind", FJg = `glass.${U$l}`, j$l = "nextMarkdownPreviewFindMatch", BJg = `glass.${j$l}`, $$l = "previousMarkdownPreviewFindMatch", UJg = `glass.${$$l}`, jJg = "showOutputFind", H$l = "showPlanFind", $Jg = `glass.${H$l}`, W$l = "hidePlanFind", HJg = `glass.${W$l}`, G$l = "nextPlanFindMatch", WJg = `glass.${G$l}`, q$l = "previousPlanFindMatch", GJg = `glass.${q$l}`, z$l = "showProjectNotesFind", V$l = `glass.${z$l}`, qJg = "showDiffTabFind", K$l = "hideBrowserFind", zJg = `glass.${K$l}`, Y$l = "nextBrowserFindMatch", VJg = `glass.${Y$l}`, X$l = "previousBrowserFindMatch", KJg = `glass.${X$l}`, YJg = "hardReloadBrowserTab", XJg = "reloadBrowserTab", QJg = "focusInPlanEditor", ZJg = "focusInCodeEditor", JJg = "focusInTerminal", eev = "openSidebarFilterMenu", tev = "stageSelectedChanges", nev = "commitAndPushSelectedChanges", iev = "pushSelectedChanges", Q$l = "buildPlan", rev = `glass.${Q$l}`, Z$l = "openPlanBuildMenu", sev = `glass.${Z$l}`, J$l = "openActionMenu", eHl = `glass.${J$l}`, oev = "editorPanelToggleItem", aev = "diffTabToggleFileCard", tHl = "changeToPlan", lev = `glass.${tHl}`, nHl = "changeToAgent", z6i = `glass.${nHl}`, cev = "changeToAsk", iHl = "changeToDebug", uev = `glass.${iHl}`, dev = "changeToMultitask", hev = "cycleMode", rHl = "settings", pev = `glass.${rHl}`, sHl = "closeGlassSettings", Htw = `glass.${sHl}`, oHl = "openActionsPalette", Wtw = `glass.${oHl}`, aHl = "cyclePaletteFilterNext", Gtw = `glass.${aHl}`, lHl = "cyclePaletteFilterPrev", qtw = `glass.${lHl}`, cHl = "keybindingHelp", mev = `glass.${cHl}`, fev = "connectSsh", gev = "connectWsl", vev = "cloneRepository", _ev = "sshConnectDialogBack", bev = "wslConnectDialogBack", yev = "remoteSshOpenConfigFile", Sev = `glass.${yev}`, kev = "diagnostics", wev = "workspaceMetadata", Cev = "explorerOrchestratorCache", Tev = "selectBackend", Eev = "simulateLimitHitStage", Iev = "forceHeavyLoadToast", xev = "manageDynamicConfigs", Aev = "manageFeatureFlags", uHl = "resetAllOverrides", ztw = `glass.${uHl}`, Rev = "manageExperimentOverrides", Pev = "openSettingsSearchPalette", Mev = "openThemeSelectionPalette", V6i = "focusInput", Dev = `glass.${V6i}`, Nev = "goToTab", Lev = "goToChat", K6i = "debugTrayProceed", Oev = `glass.${K6i}`, dHl = "debugTrayMarkFixed", Fev = `glass.${dHl}`, hHl = "branchMismatchTrayUseCurrent", Bev = `glass.${hHl}`, Y6i = "branchMismatchTrayCheckout", Uev = `glass.${Y6i}`, pHl = "branchMismatchTrayCancel", jev = `glass.${pHl}`, mHl = "branchMismatchTrayViewChanges", $ev = `glass.${mHl}`, X6i = "planTrayBuild", Hev = `glass.${X6i}`, fHl = "planTrayView", Wev = `glass.${fHl}`, Gev = "planTrayOpenBuildMenu", Q6i = "switchModeTrayAccept", qev = `glass.${Q6i}`, zev = "switchModeTrayReject", Z6i = "questionnaireTrayContinueOrSubmit", Vev = `glass.${Z6i}`, Kev = "questionnaireTraySkip", gHl = "pluginTrayPrimaryAction", Yev = `glass.${gHl}`, vHl = "pluginTrayPrimaryActionEmptyWorkspace", Xev = `glass.${vHl}`, Qev = "pluginTrayCancel", Zev = "pluginTrayCancelEmptyWorkspace", _Hl = "queueRowEdit", Jev = `glass.${_Hl}`, J6i = "queueRowSend", etv = `glass.${J6i}`, bHl = "queueRowRemove", ttv = `glass.${bHl}`, ntv = "queueRowFocusPrevious", itv = "queueRowFocusNext", rtv = "queueRowFocusExit", aIs = "errorTrayPrimaryAction", stv = "errorTraySecondaryAction", yHl = "archiveActiveAgent", SHl = `glass.${yHl}`, otv = "unarchiveActiveAgent", kHl = "abortChat", wHl = `glass.${kHl}`, atv = "copyAgentDeeplink", CHl = "openModelPicker", THl = `glass.${CHl}`, EHl = "cycleModelParameter", ltv = `glass.${EHl}`, IHl = "toggleAgentPin", lIs = `glass.${IHl}`, ctv = "splitTileHorizontal", xHl = "splitTileHorizontalFromKeyboard", cIs = `glass.${xHl}`, utv = "splitTileVertical", AHl = "splitTileVerticalFromKeyboard", uIs = `glass.${AHl}`, dtv = "removeTileFromTileset", RHl = "removeTileFromTilesetFromKeyboard", PHl = `glass.${RHl}`, htv = "nextAgent", ptv = "focusAdjacentTile", mtv = "focusNextTile", ftv = "focusPreviousTile", gtv = "previousAgent", vtv = "nextAgentDirect", _tv = "previousAgentDirect", btv = "openRecentAgents", ytv = "openLeastRecentAgents", Stv = "scrollAgentPanelDown", ktv = "scrollAgentPanelUp", wtv = "scrollAgentPanelToTop", Ctv = "scrollAgentPanelToBottom", Ttv = "jumpToNextUserMessage", Etv = "jumpToPrevUserMessage", Itv = "editNearestUserMessage", MHl = "openActiveAgentInNewWindow", DHl = `glass.${MHl}`, xtv = "diffTabNextFile", Atv = "diffTabPrevFile", Rtv = "diffTabScrollDown", Ptv = "diffTabScrollUp", Mtv = "diffTabToggleView", NHl = "refreshDiffTab", LHl = `glass.${NHl}`, OHl = "editPullRequestTitle", Dtv = `glass.${OHl}`, FHl = "collapseOrExpandAllDiffFiles", BHl = `glass.${FHl}`, UHl = "toggleDesignMode", Ntv = `glass.${UHl}`, jHl = "canvas.zoomIn", Ltv = `glass.${jHl}`, $Hl = "canvas.zoomOut", Otv = `glass.${$Hl}`, HHl = "canvas.resetZoom", Ftv = `glass.${HHl}`, WHl = "openWorkspaceSearch", GHl = `glass.${WHl}`, Btv = "nextWorkspaceSearchResult", Utv = "previousWorkspaceSearchResult", qHl = "getActiveFileTabUri", jtv = `glass.${qHl}`, $tv = "copyActiveFilePath", Htv = "copyActiveFileRelativePath", zHl = "addProjectItemToGlassComposer", VHl = `glass.${zHl}`, KHl = "askSelectionInGlassSideChat", XZt = `glass.${KHl}`, YHl = "createSideChat", XHl = `glass.${YHl}`, QHl = "openExistingSideChat", ZHl = `glass.${QHl}`, JHl = "newAgentWithContext", dIs = `glass.${JHl}`, Wtv = "importChat", Gtv = "exportChat", qtv = "osEditUndo", ztv = "osEditRedo", Vtv = "osEditCut", Ktv = "osEditCopy", Ytv = "osEditPaste", Xtv = "osEditSelectAll", Qtv = "openLicenseUrl", Ztv = "installShellCommand", eWl = "approvePendingShellTool", Vtw = `glass.${eWl}`, tWl = "approvePendingShellToolAllowlist", Ktw = `glass.${tWl}`, Jtv = "skipPendingShellTool", hIs = "agentNavigateBack", e5i = `glass.${hIs}`, pIs = "agentNavigateForward", t5i = `glass.${pIs}`, nWl = "holdToTalk", iWl = `glass.${nWl}`, env = "dictate", tnv = "toggleDevPerformanceBar", rWl = `glass.${tnv}`, nnv = "showStorageBreakdown", inv = `glass.${nnv}`;
    }
  }),
  Pye,
  mIs,
  SDe = L({
    "glass-keybinding-service.js"() {
      "use strict";

      E(), Un(), kt(), nu(), Pye = Qn("glassKeybindingService"), mIs = class {
        constructor(t) {
          this._keybindingService = t;
        }
        get vscodeService() {
          return this._keybindingService;
        }
        get inChordMode() {
          return this._keybindingService.inChordMode;
        }
        get inKeybindingHoldMode() {
          return this._keybindingService.inKeybindingHoldMode;
        }
        get onDidUpdateKeybindings() {
          return this._keybindingService.onDidUpdateKeybindings;
        }
        get onDidDispatchKeybinding() {
          return this._keybindingService.onDidDispatchKeybinding;
        }
        resolveKeybinding(t) {
          return this._keybindingService.resolveKeybinding(t);
        }
        resolveKeyboardEvent(t) {
          return this._keybindingService.resolveKeyboardEvent(t);
        }
        dispatchEventWithContext(t, e) {
          return this._keybindingService.dispatchEventWithContext(t, e);
        }
        mightDispatch(t) {
          return this._keybindingService.mightDispatch(t);
        }
        softDispatch(t, e, n, i) {
          return this._keybindingService.softDispatch(t, e, n, i);
        }
        enableKeybindingHoldMode(t) {
          return this._keybindingService.enableKeybindingHoldMode(t);
        }
        resetKeybindingHoldMode() {
          this._keybindingService.resetKeybindingHoldMode();
        }
        lookupDefaultKeybindingItems(t) {
          return this._keybindingService.lookupDefaultKeybindingItems(t);
        }
        lookupKeybinding(t, e, n) {
          return this._keybindingService.lookupKeybinding(t, e, n);
        }
      }, mIs = Ae([F(0, Nl)], mIs), Cn(Pye, mIs, 1);
    }
  }),
  sWl,
  rnv,
  snv = L({
    "promptInputFocusSource.js"() {
      "use strict";

      E(), kt(), sWl = gl("promptInputFocusRegistry"), rnv = {
        setFocused(t) {},
        setCursorInList(t) {},
        dispose() {}
      };
    }
  });
function onv(t) {
  return [t.getLabel(), t.getUserSettingsLabel(), t.getAriaLabel(), t.getElectronAccelerator()].some(n => typeof n == "string" && /num\s*pad/i.test(n));
}
function anv(t, e) {
  return t.lookupDefaultKeybindingItems(e).slice().reverse().filter(n => {
    const i = n.resolvedKeybinding;
    return i === void 0 ? !1 : !onv(i);
  }).map(n => n.resolvedKeybinding).filter(n => n !== void 0);
}
function Ytw(t, e) {
  return anv(t, e)[0];
}
function Xtw(t, e) {
  return t.map(n => {
    if (n.hidden) return;
    const i = e.getAvailableKeybindingLabels(n.commandId),
      r = Array.from(new Set(i));
    if (r.length !== 0) return {
      commandId: n.commandId,
      title: n.title,
      icon: n.icon,
      keybindingCategory: n.keybindingCategory,
      keybindingDescription: n.keybindingDescription,
      shortcutLabels: r
    };
  }).filter(n => n !== void 0).sort((n, i) => n.title.localeCompare(i.title));
}
var oWl = L({
  "keybinding-help-step-utils.js"() {
    "use strict";

    E();
  }
});
function Qtw(t) {
  return t.localName === "input" || t.localName === "textarea" || !!t.editContext;
}
function fIs(t) {
  if (!Vc(t)) return;
  if (Qtw(t)) return t;
  let e = t.closest("[contenteditable]");
  for (; e;) {
    if (Vc(e) && e.contentEditable !== "false") return e;
    e = e.parentElement?.closest("[contenteditable]") ?? null;
  }
}
function Ztw({
  undo: t,
  redo: e
}) {
  return t ? e ? "undo redo" : "undo" : e ? "redo" : void 0;
}
function lnv(t, e) {
  const n = fIs(t),
    i = n ?? (Vc(t) ? t : void 0);
  if (!i) return !1;
  const r = `[data-editor-owns-history~="${e}"]`,
    s = n ? r : `${r}, [data-chrome-owns-history~="${e}"]`;
  return i.closest(s) !== null;
}
var aWl = L({
  "history-owner.js"() {
    "use strict";

    E(), qn();
  }
});
function cnv(t) {
  for (const [e, n] of unv) t.isFocused ? t.setContext(e, n) : t.deleteContext(e);
}
var unv,
  Jtw = L({
    "glass-keybinding-router-utils.js"() {
      "use strict";

      E(), hf(), A_(), Av(), unv = Object.freeze([[dye.key, !0], [ui.focus.key, !1], [ui.editorTextFocus.key, !1], [ui.textInputFocus.key, !0], [uW.key, !0]]);
    }
  });
function enw(t, e, n = vr) {
  const i = t.key === "Home" ? "backward" : t.key === "End" ? "forward" : void 0;
  if (!n || i === void 0 || t.isComposing || t.metaKey || t.ctrlKey || t.altKey || !g7t(e) && !ant(e) || e.ownerDocument.activeElement !== e) return !1;
  const {
    selectionStart: r,
    selectionEnd: s,
    selectionDirection: o
  } = e;
  return r === null ? !1 : (e.ownerDocument.getSelection()?.modify(t.shiftKey ? "extend" : "move", i, "lineboundary"), e.selectionStart !== r || e.selectionEnd !== s || e.selectionDirection !== o);
}
var tnw = L({
  "glass-text-field-line-boundary.js"() {
    "use strict";

    E(), qn(), Ri();
  }
});
function nnw(t, e, {
  macintosh: n = vr,
  auxiliaryWindow: i = !1
} = {}) {
  const r = _Zd(t, e, n);
  if (r !== void 0) return r;
  if (t.shiftKey) return;
  const s = n && !i;
  switch (e) {
    case "c":
      return s ? void 0 : "copy";
    case "v":
      return s ? void 0 : "paste";
    case "x":
      return s ? void 0 : "cut";
    default:
      return;
  }
}
function inw(t, e) {
  const n = Sxr(e);
  return n !== void 0 && (fIs(t)?.closest('[data-editor-owns-history="true"]') != null || lnv(t, n));
}
function rnw(t, e) {
  return t.querySelector("[data-block-global-shortcuts]") !== null && t.querySelector(`[data-block-global-shortcuts=""], [data-block-global-shortcuts~="${CSS.escape(e)}"]`) !== null;
}
function snw(t, e) {
  let n = onw(t.target);
  for (; n !== null;) {
    if (Vc(n) && n.classList.contains(e)) return !0;
    n = anw(n);
  }
  return !1;
}
function onw(t) {
  if (!Vc(t)) return Oyt(t) ? t : null;
  let e = t;
  for (; e.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
  return e;
}
function anw(t) {
  if (Vc(t) && t.assignedSlot !== null) return t.assignedSlot;
  const e = t.parentNode;
  return e !== null && qVo(e) ? e.host : e;
}
function lnw(t) {
  return t.key === "Escape" && !t.isComposing && !t.ctrlKey && !t.metaKey && !t.altKey && !t.shiftKey;
}
function cnw(t) {
  for (const e of t.querySelectorAll(hnv)) if (e.checkVisibility()) return !0;
  return !1;
}
function unw(t) {
  return t.ctrlKey && !t.metaKey && !t.altKey && !t.shiftKey && t.key.toLowerCase() === "c";
}
function dnw(t) {
  if (!t) return !1;
  const e = t.tagName;
  if (e === "INPUT" || e === "TEXTAREA") {
    const a = t;
    return a.selectionStart !== null && a.selectionEnd !== null && a.selectionStart !== a.selectionEnd;
  }
  const n = t.ownerDocument.defaultView?.getSelection();
  if (!n || n.isCollapsed) return !1;
  const i = n.anchorNode,
    r = n.focusNode,
    s = t.ownerDocument.activeElement,
    o = Vc(s) && s.contains(t) ? s : t;
  return i !== null && r !== null && o.contains(i) && o.contains(r);
}
function dnv(t, e) {
  const i = (Vc(t) ? t.ownerDocument : Ut.document).defaultView?.getSelection();
  if (!i || i.isCollapsed) return !1;
  const r = i.anchorNode,
    s = i.focusNode;
  return r === null || s === null ? !1 : e === void 0 || !e.contains(r) || !e.contains(s);
}
function hnw(t) {
  return t.workspaceFactory.workspace.value?.workspaceIdentifier.id;
}