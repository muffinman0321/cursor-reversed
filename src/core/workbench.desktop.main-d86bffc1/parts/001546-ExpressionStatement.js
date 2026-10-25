rc(Xzi, {
  COMPOSER_CHECKPOINT_NON_EXISTENT_FILES_VERSION: () => sKi,
  COMPOSER_CODE_BLOCK_DATA_VERSION: () => Dmo,
  COMPOSER_INSTANCE_DATA_VERSION: () => rKi,
  COMPOSER_MESSAGE_DATA_VERSION: () => Mmo,
  HARDCODED_CAPABILITIES: () => lKi,
  PERSISTED_HEADER_KEEP_COMPOSER_KEYS: () => Pmo,
  TOOLBAR_INLINE_APPROVAL_TOOLS: () => Lmo,
  TOOL_FORMER_TOOL_CALL_DECISION_PHRASES: () => Vjt,
  ToolCallError: () => iKi,
  buildRepoScopedBranchTrackingUpdate: () => Ytt,
  createComposerMessageHeaderData: () => jE,
  createComposerMessageHeaderGroupingData: () => Jzi,
  createDefaultConversationMessage: () => Ef,
  createEmptyCheckpoint: () => cKi,
  createEmptyComposer: () => Q5,
  deepCloneModelConfig: () => LCt,
  detachComposerFromBackgroundAgent: () => Amo,
  estimateComposerMessageHeightHint: () => Tmo,
  estimateTextBubbleHeight: () => Zzi,
  extractPlanTitle: () => J8e,
  extractSentMessageDraftFromToolFormerData: () => CFn,
  extractSentMessageFromToolFormerData: () => Ktt,
  firstHumanBubbleId: () => Emo,
  getActiveTrackedBranch: () => xmo,
  getComposerHeaderData: () => xhe,
  getDraftSubtitle: () => nKi,
  getQueuedAnswerItems: () => Rmo,
  getRepoPathForBranchTracking: () => IXd,
  getUnfinishedRunAt: () => eKi,
  groupingHasDisplayText: () => Bqv,
  groupingHasPreviewStrings: () => Cmo,
  groupingsShallowEqual: () => wFn,
  hasTrustedNonExistentFiles: () => oKi,
  inheritGitWorktreeFromParent: () => jjt,
  isComposerEmpty: () => IFn,
  isComposerHeaderSlotUpdater: () => EXd,
  isDisplayOnlyComposerMessage: () => PCt,
  isEphemeralUserBubble: () => TFn,
  isPersistedBestOfNSideRun: () => Imo,
  persistedHeaderKeepReads: () => TXd,
  rendersAsSteer: () => Qzi,
  replaceComposerHeaderSlot: () => OG,
  resolveRootParentHandleForBranchTracking: () => EFn,
  reviveCheckpoint: () => aKi,
  shouldComposerBeDraft: () => tKi,
  shouldShowToolbarDecisionButtons: () => xXd,
  toComposerModelConfigReplacement: () => Wqv,
  withoutGroupingPreviewStrings: () => kXd,
  withoutStoredGroupingPreviewStrings: () => wXd
});
function wFn(e, t) {
  if (e === void 0) return !1;
  for (const n of AXd) if (e[n] !== t[n]) return !1;
  return !0;
}
function Bqv(e) {
  return e?.hasText === !0 || (e?.textPreview?.length ?? 0) > 0;
}
function Cmo(e) {
  return e?.textPreview !== void 0;
}
function kXd(e) {
  if (!Cmo(e)) return e;
  const t = {
    ...e
  };
  return delete t.textPreview, t;
}
function wXd(e) {
  const t = e.textPreview !== void 0 && e.hasContextualGitActionRichText !== !0,
    n = "incomingNotificationPreview" in e;
  if (!t && !n) return e;
  const i = {
    ...e
  };
  return t && delete i.textPreview, delete i.incomingNotificationPreview, i;
}
function Uqv(e) {
  return Yzi(e);
}
function Zzi(e) {
  const t = e.trim();
  if (t.length === 0) return 0;
  const n = 102,
    i = mji(),
    r = 16,
    s = 19,
    o = 32,
    a = 18,
    c = 12,
    l = 20,
    u = 12e3,
    h = /^\s*([-*+]|\d+[.)])\s/,
    p = /^\s*\|/,
    g = /^[\s|:-]+$/,
    f = /^\s*(```|~~~)/;
  let v = l,
    b = !1;
  for (let y = 0; y < t.length && v < u;) {
    const w = t.indexOf(`
`, y),
      E = w === -1 ? t.length : w,
      x = t.slice(y, E).trim();
    if (y = E + 1, f.test(x)) {
      v += c / 2, b = !b;
      continue;
    }
    if (b) {
      v += a;
      continue;
    }
    if (x.length === 0) {
      v += r;
      continue;
    }
    const A = Math.max(1, Math.ceil(x.length / n));
    p.test(x) ? v += g.test(x) ? 2 : o : h.test(x) ? v += A * i + s : v += A * i;
  }
  return Math.min(u, Math.round(v));
}
function $qv(e) {
  const t = e.toolFormerData;
  if (t?.tool !== ct.TODO_WRITE || t.result === void 0) return 0;
  const n = t.result.initialTodos,
    i = t.result.finalTodos,
    r = new Map(n.map(p => [p.id, p]));
  if (!i.some(p => !r.has(p.id))) return 0;
  const o = new Set();
  let a,
    c = !1,
    l = i.length > 0;
  for (const p of i) {
    const g = r.get(p.id);
    (g === void 0 || g.status !== p.status || g.content !== p.content) && o.add(p.id), p.status === "in_progress" && (c = !0, o.add(p.id)), a === void 0 && p.status === "pending" && (a = p.id), p.status !== "completed" && (l = !1);
  }
  !c && a !== void 0 && o.add(a);
  const u = l ? i : i.filter(p => o.has(p.id));
  if (u.length === 0) return 0;
  let h = MXd;
  for (const p of u) {
    const g = Math.max(1, Math.ceil(p.content.trim().length / NXd));
    h += g * DXd;
  }
  return h += (u.length - 1) * PXd, RXd + Math.min(LXd, h);
}
function Tmo(e) {
  if (e.eventNotification !== void 0) return mji();
  const t = Ktt(e.toolFormerData) ?? CFn(e.toolFormerData);
  if (t !== void 0) return Zzi(t.message);
  const n = $qv(e);
  return n > 0 ? n : Zzi(e.text ?? "");
}
function Qzi(e) {
  return e.isSteer === !0 && e.isProjectKickoffSteer !== !0;
}
function Jzi(e) {
  const t = ("text" in e ? e.text : "") ?? "",
    i = (e.type === kr.AI ? fmo(t) : t).trim(),
    r = e.type === kr.HUMAN && e.isSimulatedMsg === !0 && NYd(e.simulatedMsgReason) && Tte(e.richText ?? "") !== void 0 ? !0 : void 0,
    s = r ? vTe(e.richText) : void 0,
    o = e.thinking?.text ?? "",
    a = i.length > 0 ? !0 : void 0,
    c = s ? Uzi(s, UYd) : void 0,
    l = o.length > 0 ? !0 : void 0,
    u = e.serviceStatusUpdate ? !0 : void 0,
    h = e.simulatedMessageMetadata?.title?.trim() || void 0,
    p = e.simulatedMessageMetadata?.taskId?.trim() || void 0,
    g = e.simulatedMessageMetadata?.suppressUIDisplay === !0 ? !0 : void 0,
    f = Uqv(e),
    v = e.eventNotification !== void 0 ? !0 : void 0,
    b = e.capabilityType,
    y = e.toolFormerData?.tool,
    w = e.toolFormerData?.status,
    E = e.toolFormerData?.tool === ct.RUN_TERMINAL_COMMAND_V2 ? e.toolFormerData.additionalData?.status : void 0,
    x = b !== void 0 || y !== void 0 || a === !0 || l === !0 || u === !0 || v === !0 || r === !0 || e.isPlaceholder === !0,
    A = e.type === kr.AI && (y === ct.TASK_V2 || b === void 0 && a === !0) ? !0 : void 0,
    M = Ktt(e.toolFormerData) ?? CFn(e.toolFormerData),
    D = Hqv(e.toolFormerData),
    O = e.isPlaceholder === !0 && e.toolFormerData === void 0 && b === void 0 && a !== !0 && l !== !0 && u !== !0 && v !== !0 ? void 0 : !0;
  return {
    isRenderable: x,
    capabilityType: b,
    summarizationAborted: e.summarizationAborted === !0 ? !0 : void 0,
    toolFormerTool: y,
    toolFormerStatus: w,
    taskStatus: y === ct.TASK_V2 ? e.toolFormerData?.additionalData?.status : void 0,
    shellStatus: E,
    toolCallId: e.toolFormerData?.toolCallId,
    isSimulatedMsg: e.isSimulatedMsg === !0 ? !0 : void 0,
    simulatedMsgReason: e.simulatedMsgReason,
    ...(r !== void 0 ? {
      hasContextualGitActionRichText: r
    } : {}),
    ...(h !== void 0 ? {
      simulatedMessageMetadataTitle: h
    } : {}),
    ...(p !== void 0 ? {
      simulatedMessageMetadataTaskId: p
    } : {}),
    ...(g !== void 0 ? {
      simulatedMessageMetadataSuppressUIDisplay: g
    } : {}),
    ...(f !== void 0 ? {
      backgroundTaskCompletionKind: f
    } : {}),
    ...(v !== void 0 ? {
      hasEventNotification: v
    } : {}),
    ...(e.eventNotification !== void 0 ? {
      eventNotificationSource: e.eventNotification.source,
      eventNotificationHeadline: e.eventNotification.headline,
      eventNotificationDetail: e.eventNotification.detail,
      eventNotificationUrl: e.eventNotification.url
    } : {}),
    isPlanExecution: e.isPlanExecution === !0 ? !0 : void 0,
    hasText: a,
    hasThinking: l,
    hasServiceStatus: u,
    isShortPlainText: a && Leu(i) ? !0 : void 0,
    textPreview: c,
    ...(M !== void 0 ? {
      hasSentMessage: !0,
      ...(M.replyTo !== void 0 ? {
        sentMessageReplyTo: M.replyTo
      } : {})
    } : {}),
    isToolGroupable: V8v(y ?? ct.UNSPECIFIED, e.toolFormerData?.params) ? !0 : void 0,
    isBrowserMcpTool: y === ct.MCP && e.toolFormerData?.toolCall?.tool.case === "mcpToolCall" && e.toolFormerData.toolCall.tool.value?.args && G8t(e.toolFormerData.toolCall.tool.value.args) ? !0 : void 0,
    turnDurationMs: e.turnDurationMs,
    thinkingDurationMs: e.thinkingDurationMs,
    ...(e.routedModelLabel !== void 0 ? {
      routedModelLabel: e.routedModelLabel
    } : {}),
    isKeptFinalAiVisibleOutsideWorkedForGroup: A,
    ...D,
    ...(O === !0 ? {
      toolDisplayComputed: !0
    } : {}),
    ...(Qzi(e) ? {
      isSteer: !0
    } : {})
  };
}
function Ktt(e) {
  const t = e?.toolCall?.tool;
  if (e?.status !== "completed" || t?.case !== "sendMessageToolCall") return;
  const n = t.value.result?.result;
  if (!(n !== void 0 && n.case !== "success")) return CXd(t.value.args);
}
function CFn(e) {
  const t = e?.toolCall?.tool;
  if (!(e?.status !== "loading" || t?.case !== "sendMessageToolCall")) return CXd(t.value.args);
}
function CXd(e) {
  if (e?.message.case !== "text") return;
  const t = e.message.value.content.trim();
  if (t.length !== 0) return {
    message: t
  };
}
function Hqv(e) {
  const t = e?.toolCall?.tool;
  if (!t || typeof t.case != "string") return {};
  const n = t.value,
    i = n?.args,
    r = {
      toolCallCase: t.case
    };
  if (typeof i?.path == "string" && i.path.length > 0 && (r.toolDisplayPath = i.path), t.case === "mcpToolCall" && (typeof i?.providerIdentifier == "string" && (r.mcpProviderIdentifier = i.providerIdentifier), typeof i?.toolName == "string" && (r.mcpToolName = i.toolName), typeof i?.name == "string" && (r.mcpName = i.name)), t.case === "editToolCall") {
    const s = n?.result?.result;
    s?.case === "success" && (typeof s.value?.linesAdded == "number" && (r.editLinesAdded = s.value.linesAdded), typeof s.value?.linesRemoved == "number" && (r.editLinesRemoved = s.value.linesRemoved), typeof s.value?.beforeFullFileContent == "string" && s.value.beforeFullFileContent.trim().length === 0 && (r.editIsNewFile = !0));
  }
  if (t.case === "communicateUpdateToolCall") {
    const s = n?.result?.result,
      o = (i?.currentStep ?? (s?.case === "success" ? s.value?.currentStep : void 0))?.trim();
    o && (r.progressStep = o);
  }
  return t.case === "sendToAgentToolCall" && nXd(t.value) && (r.repliesToMainBot = !0), r;
}
function TFn(e) {
  return e.type === kr.HUMAN && (e.serverBubbleId === void 0 || e.serverBubbleId.length === 0);
}
function PCt(e) {
  return e.isDisplayOnly === !0;
}
function jE(e) {
  const t = Tmo(e);
  return {
    bubbleId: e.bubbleId,
    type: e.type,
    serverBubbleId: e.serverBubbleId,
    isDisplayOnly: e.isDisplayOnly,
    grouping: Jzi(e),
    ...(t > 0 ? {
      contentHeightHint: t
    } : {}),
    ...(e.createdAt !== void 0 ? {
      createdAt: e.createdAt
    } : {}),
    ...(e.timingInfo !== void 0 ? {
      timingInfo: e.timingInfo
    } : {}),
    ...(e.startedAtMs !== void 0 ? {
      startedAtMs: e.startedAtMs
    } : {}),
    ...(e.completedAtMs !== void 0 ? {
      completedAtMs: e.completedAtMs
    } : {})
  };
}
function TXd(e) {
  return e.createdFromBackgroundAgent?.shouldStreamMessages ? Pmo : ["createdFromBackgroundAgent"];
}
function EXd(e) {
  return typeof e == "function" && typeof e.headerIndex == "number";
}
function OG(e, t) {
  return Object.assign(VBt(n => {
    Reflect.deleteProperty(n, e), n[e] = t;
  }), {
    headerIndex: e
  });
}
function Emo(e) {
  return e.find(n => n.type === kr.HUMAN)?.bubbleId;
}
function J8e(e, t) {
  const i = e.split(`
`)[0]?.trim() || "";
  return (i.startsWith("#") ? i.slice(1).trim() : i) || t || "Untitled Plan";
}
function eKi(e) {
  if (e.status === "generating" && e.createdFromBackgroundAgent?.shouldStreamMessages !== !0) return e.lastUpdatedAt ?? e.createdAt;
}
function xhe(e) {
  let t;
  if (e.plan) {
    const s = e.plan.content || "",
      o = J8e(s, e.plan.name),
      a = e.plan.overview ? e.plan.overview.replace(/\s+/g, " ").trim().slice(0, 120) : "";
    t = {
      title: o,
      overview: a,
      composerId: e.composerId
    };
  }
  const n = [],
    i = new Set(),
    r = s => {
      const o = Ae.from(s);
      if (o.scheme === ft.cursorPlan) {
        const a = o.authority;
        if (a) {
          const c = `composer:${a}`;
          i.has(c) || (i.add(c), n.push({
            type: "composer",
            composerId: a
          }));
        }
      } else if (o.scheme === ft.file && o.path.includes(".cursor/plans/")) {
        const a = `file:${o.toString()}`;
        i.has(a) || (i.add(a), n.push({
          type: "file",
          uri: o.toString()
        }));
      }
    };
  if (e.context?.fileSelections) for (const s of e.context.fileSelections) {
    const o = s.uri;
    o && r(o);
  }
  if (e.conversationMap) {
    for (const s of Object.values(e.conversationMap)) if (s.context?.fileSelections) for (const o of s.context.fileSelections) {
      const a = o.uri;
      a && r(a);
    }
  }
  return {
    type: "head",
    composerId: e.composerId,
    name: e.name,
    lastUpdatedAt: e.lastUpdatedAt,
    unfinishedRunAt: eKi(e),
    conversationCheckpointLastUpdatedAt: e.conversationCheckpointLastUpdatedAt,
    createdAt: e.createdAt,
    unifiedMode: e.unifiedMode,
    forceMode: e.forceMode,
    hasUnreadMessages: e.hasUnreadMessages,
    lastReadAtMs: e.lastReadAtMs,
    contextUsagePercent: e.contextUsagePercent,
    totalLinesAdded: e.totalLinesAdded,
    totalLinesRemoved: e.totalLinesRemoved,
    filesChangedCount: e.filesChangedCount,
    subtitle: e.subtitle,
    hasBlockingPendingActions: e.hasBlockingPendingActions,
    hasPendingPlan: e.hasPendingPlan,
    isArchived: void 0,
    isDraft: e.isDraft,
    draftTarget: e.draftTarget,
    cloudProjectWorkerDraft: e.cloudProjectWorkerDraft,
    isWorktree: e.gitWorktree !== void 0 || e.worktreeStartedReadOnly === !0,
    worktreeStartedReadOnly: e.worktreeStartedReadOnly,
    isSpec: e.isSpec,
    isProject: e.isProject,
    projectIcon: e.projectIcon,
    projectAppearance: e.projectAppearance,
    subagentInfo: e.subagentInfo,
    isBestOfNSubcomposer: e.isBestOfNSubcomposer,
    isEphemeral: e.isEphemeral,
    numSubComposers: e.subComposerIds?.length,
    createdFromBackgroundAgent: e.createdFromBackgroundAgent,
    createdFromLocalScheduledTask: e.createdFromLocalScheduledTask,
    cloudAgentStartPhase: e.cloudAgentStartPhase,
    authoredPlan: t,
    referencedPlans: n,
    prUrl: e.prUrl,
    trackedGitRepos: e.trackedGitRepos,
    workspaceIdentifier: e.workspaceIdentifier,
    agentLocation: e.agentLocation,
    agentLocationHistory: e.agentLocationHistory
  };
}
function LCt(e) {
  return {
    modelName: e.modelName,
    maxMode: e.maxMode,
    ...(e.useExperimentalModelOptOut === !0 ? {
      useExperimentalModelOptOut: !0
    } : {}),
    selectedModels: e.selectedModels?.map(t => ({
      modelId: t.modelId,
      parameters: t.parameters.map(n => ({
        ...n
      }))
    }))
  };
}
function Wqv(e) {
  return {
    modelName: e.modelName,
    maxMode: e.maxMode,
    selectedModels: e.selectedModels ?? null
  };
}
function Imo(e) {
  const t = e.selectedSubComposerId;
  return e.isBestOfNParent === !0 && typeof t == "string" && t.length > 0 && (e.subComposerIds ?? []).includes(t);
}
function Q5(e, t, n = "agent") {
  return {
    _v: rKi,
    composerId: t ?? zn(),
    richText: "",
    hasLoaded: !0,
    text: "",
    fullConversationHeadersOnly: [],
    conversationMap: {},
    status: "none",
    context: zS(),
    generatingBubbleIds: [],
    manualSummarization: void 0,
    chatGenerationUUID: void 0,
    codeBlockData: {},
    originalFileStates: {},
    newlyCreatedFiles: [],
    newlyCreatedFolders: [],
    lastUpdatedAt: void 0,
    conversationCheckpointLastUpdatedAt: void 0,
    createdAt: Date.now(),
    hasChangedContext: !1,
    latestCheckpointId: void 0,
    currentBubbleId: void 0,
    editingBubbleId: void 0,
    inputEditSession: void 0,
    editingQueueItemId: void 0,
    editingQueueItemGeneration: void 0,
    editingQueueItemSnapshot: void 0,
    lastFocusedBubbleId: void 0,
    capabilities: [],
    name: void 0,
    isFileListExpanded: !1,
    activeCanvas: void 0,
    canvasPillCollapsed: !1,
    browserChipManuallyDisabled: !1,
    browserChipManuallyEnabled: !1,
    unifiedMode: n,
    activeCustomMode: null,
    committedCustomMode: null,
    pendingExitedCustomMode: null,
    forceMode: "edit",
    usageData: {},
    contextUsagePercent: void 0,
    contextTokensUsed: void 0,
    contextTokenLimit: void 0,
    promptTokenBreakdown: void 0,
    promptContextUsageTree: void 0,
    allAttachedFileCodeChunksUris: new Set(),
    modelConfig: LCt(e),
    subComposerIds: [],
    subagentComposerIds: [],
    capabilityContexts: [],
    todos: [],
    isQueueExpanded: !0,
    hasUnreadMessages: !1,
    lastReadAtMs: void 0,
    gitHubPromptDismissed: !1,
    createdFromBackgroundAgent: void 0,
    createdFromLocalScheduledTask: void 0,
    totalLinesAdded: 0,
    totalLinesRemoved: 0,
    addedFiles: 0,
    removedFiles: 0,
    isDraft: !1,
    analyticsMetadata: void 0,
    bugIds: void 0,
    plan: void 0,
    isCreatingWorktree: !1,
    isApplyingWorktree: !1,
    isUndoingWorktree: !1,
    applied: !1,
    pendingCreateWorktree: !1,
    worktreeStartedReadOnly: !1,
    isBestOfNSubcomposer: !1,
    isBestOfNParent: !1,
    isSpec: !1,
    isProject: !1,
    isSpecSubagentDone: !1,
    isContinuationInProgress: !1,
    stopHookLoopCount: 0,
    trackedGitRepos: [],
    speculativeSummarizationEncryptionKey: crypto.getRandomValues(new Uint8Array(32)),
    isNAL: !0,
    browserConnection: void 0,
    planModeSuggestionUsed: !1,
    debugModeSuggestionUsed: !1,
    conversationState: new ig(),
    queueItems: [],
    blobEncryptionKey: crypto.getRandomValues(new Uint8Array(32))
  };
}
function Gqv(e, t) {
  if (t) return e?.find(n => n.repoPath === t)?.branches;
}
function IXd(e) {
  if (e) {
    if (hp(e)) return e.uri.fsPath;
    mk(e);
  }
}
function xmo(e) {
  if (!e) return;
  const t = Gqv(e.trackedGitRepos, e.repoPath);
  return t && t.length > 0 ? t[0] : e.trackedGitRepos?.[0]?.branches?.[0];
}
function EFn(e, t) {
  let n,
    i = e.data.subagentInfo?.parentComposerId;
  const r = new Set();
  for (; i && !r.has(i);) {
    r.add(i);
    const s = t(i);
    if (!s) break;
    n = s, i = s.data.subagentInfo?.parentComposerId;
  }
  return n ?? e;
}
function Ytt(e, t, n, i) {
  const r = t.trim();
  if (r.length === 0) return i ?? [];
  const s = Number.isFinite(n) ? n : Date.now(),
    o = {
      branchName: r,
      lastInteractionAt: s
    },
    a = i ?? [],
    l = (a.find(g => g.repoPath === e)?.branches ?? []).filter(g => g && typeof g.branchName == "string" && g.branchName.trim().length > 0 && g.branchName !== r),
    u = [o, ...l].sort((g, f) => f.lastInteractionAt - g.lastInteractionAt),
    h = {
      repoPath: e,
      branches: u
    },
    p = a.filter(g => g.repoPath !== e);
  return [h, ...p];
}
function jjt(e, t) {
  return !e || t.gitWorktree ? t : {
    ...t,
    gitWorktree: {
      ...e
    }
  };
}
function Amo(e, t) {
  const n = e.createdFromBackgroundAgent?.bcId,
    i = e.continuedLocallyFromBackgroundAgentBcIds ?? [];
  n && !i.includes(n) && t("continuedLocallyFromBackgroundAgentBcIds", [...i, n]), t("createdFromBackgroundAgent", void 0);
}
function IFn(e) {
  if (e.createdFromBackgroundAgent?.bcId) return !1;
  const t = (e.context?.selectedImages?.length ?? 0) > 0,
    n = jue(e.activeCanvas) !== void 0;
  return e.fullConversationHeadersOnly.length === 0 && e.text.trim() === "" && !t && !n;
}
function tKi(e) {
  const t = !!e.text && e.text.trim().length > 0,
    n = (e.context?.selectedImages?.length ?? 0) > 0;
  return e.name === void 0 && (t || n) && e.fullConversationHeadersOnly.length === 0;
}
function nKi(e) {
  const t = e.text?.trim() || "";
  if (t.length > 0) return t.split(`
`)[0] || t;
  const n = e.context?.selectedImages?.length ?? 0;
  return n === 1 ? "Image" : n > 1 ? `${n} images` : "";
}
function xXd(e) {
  return !Lmo.has(e);
}
function Rmo(e) {
  const {
    composerDataService: t,
    handle: n,
    conversation: i
  } = e;
  if (i.length === 0) return [];
  const r = [];
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    if (!o) continue;
    const a = t.getComposerBubble(n, o.bubbleId);
    if (!a || !a.toolFormerData || !(a.capabilityType === fs.TOOL_FORMER && a.toolFormerData.tool === ct.ASK_QUESTION)) continue;
    const l = a.toolFormerData,
      u = l.params,
      h = l.additionalData,
      p = u?.runAsync === !0,
      g = h?.status === "submitted",
      f = !!h?.answerBubbleId,
      v = !!l.result;
    p && g && !f && !v && r.push({
      bubbleId: o.bubbleId,
      questionCount: u?.questions?.length ?? 0,
      title: u?.title
    });
  }
  return r;
}
var iKi,
  Mmo,
  rKi,
  Dmo,
  sKi,
  oKi,
  aKi,
  cKi,
  Ef,
  AXd,
  RXd,
  MXd,
  DXd,
  PXd,
  LXd,
  NXd,
  Pmo,
  lKi,
  Lmo,
  Vjt,
  If = W({
    "composerData.js"() {
      "use strict";

      I(), mi(), zy(), Md(), Nu(), qm(), uu(), hi(), Qt(), eo(), gji(), Bzi(), Tg(), umo(), SF(), jzi(), di(), SFn(), lL(), ybe(), QXe(), iKi = class extends Error {
        constructor(e) {
          super(e.actualErrorMessage), this.clientVisibleErrorMessage = e.clientVisibleErrorMessage, this.modelVisibleErrorMessage = e.modelVisibleErrorMessage, this.actualErrorMessage = e.actualErrorMessage, this.errorDetails = e.errorDetails;
        }
      }, Mmo = 3, rKi = 18, Dmo = 3, sKi = 1, oKi = e => e.nonExistentFilesVersion === sKi, aKi = e => ({
        ...e,
        files: e.files.map(t => ({
          ...t,
          uri: Ae.revive(t.uri)
        })),
        nonExistentFiles: e.nonExistentFiles.map(t => ({
          ...t,
          uri: Ae.revive(t.uri)
        })),
        newlyCreatedFolders: e.newlyCreatedFolders.map(t => ({
          ...t,
          uri: Ae.revive(t.uri)
        })),
        activeInlineDiffs: e.activeInlineDiffs.map(t => ({
          ...t,
          uri: Ae.revive(t.uri),
          codeBlockId: t.codeBlockId ?? ""
        })),
        inlineDiffNewlyCreatedResources: {
          ...e.inlineDiffNewlyCreatedResources,
          files: e.inlineDiffNewlyCreatedResources.files.map(t => ({
            ...t,
            uri: Ae.revive(t.uri)
          })),
          folders: e.inlineDiffNewlyCreatedResources.folders.map(t => ({
            ...t,
            uri: Ae.revive(t.uri)
          }))
        }
      }), cKi = () => ({
        nonExistentFilesVersion: sKi,
        files: [],
        nonExistentFiles: [],
        newlyCreatedFolders: [],
        activeInlineDiffs: [],
        inlineDiffNewlyCreatedResources: {
          files: [],
          folders: []
        }
      }), Ef = () => ({
        _v: Mmo,
        type: kr.HUMAN,
        approximateLintErrors: [],
        lints: [],
        codebaseContextChunks: [],
        commits: [],
        pullRequests: [],
        attachedCodeChunks: [],
        assistantSuggestedDiffs: [],
        gitDiffs: [],
        interpreterResults: [],
        images: [],
        attachedFolders: [],
        attachedFoldersNew: [],
        bubbleId: zn(),
        userResponsesToSuggestedCodeBlocks: [],
        suggestedCodeBlocks: [],
        diffsForCompressingFiles: [],
        relevantFiles: [],
        toolResults: [],
        notepads: [],
        capabilities: [],
        multiFileLinterErrors: [],
        diffHistories: [],
        recentLocationsHistory: [],
        recentlyViewedFiles: [],
        isAgentic: !1,
        fileDiffTrajectories: [],
        existedSubsequentTerminalCommand: !1,
        existedPreviousTerminalCommand: !1,
        docsReferences: [],
        webReferences: [],
        aiWebSearchResults: [],
        requestId: "",
        attachedFoldersListDirResults: [],
        humanChanges: [],
        attachedHumanChanges: !1,
        summarizedComposers: [],
        cursorRules: [],
        cursorCommands: [],
        cursorCommandsExplicitlySet: !1,
        pastChats: [],
        pastChatsExplicitlySet: !1,
        contextPieces: [],
        editTrailContexts: [],
        allThinkingBlocks: [],
        diffsSinceLastApply: [],
        deletedFiles: [],
        supportedTools: [],
        tokenCount: {
          inputTokens: 0,
          outputTokens: 0
        },
        attachedFileCodeChunksMetadataOnly: [],
        consoleLogs: [],
        uiElementPicked: [],
        isRefunded: !1,
        knowledgeItems: [],
        documentationSelections: [],
        externalLinks: [],
        projectLayouts: [],
        unifiedMode: P8e.AGENT,
        capabilityContexts: [],
        todos: [],
        createdAt: new Date().toISOString(),
        mcpDescriptors: [],
        workspaceUris: [],
        conversationState: new ig()
      }), AXd = ["isRenderable", "capabilityType", "summarizationAborted", "toolFormerTool", "toolFormerStatus", "taskStatus", "shellStatus", "toolCallId", "toolCallCase", "toolDisplayPath", "mcpProviderIdentifier", "mcpToolName", "mcpName", "editLinesAdded", "editLinesRemoved", "editIsNewFile", "progressStep", "repliesToMainBot", "toolDisplayComputed", "isSimulatedMsg", "simulatedMsgReason", "hasContextualGitActionRichText", "simulatedMessageMetadataTitle", "simulatedMessageMetadataTaskId", "simulatedMessageMetadataSuppressUIDisplay", "backgroundTaskCompletionKind", "hasEventNotification", "eventNotificationSource", "eventNotificationHeadline", "eventNotificationDetail", "eventNotificationUrl", "isPlanExecution", "hasText", "hasThinking", "hasServiceStatus", "isShortPlainText", "textPreview", "hasSentMessage", "sentMessageReplyTo", "isToolGroupable", "isBrowserMcpTool", "turnDurationMs", "thinkingDurationMs", "routedModelLabel", "isKeptFinalAiVisibleOutsideWorkedForGroup", "isSteer"], RXd = 42, MXd = 16, DXd = 20, PXd = 10, LXd = 400, NXd = 102, Pmo = ["createdFromBackgroundAgent", "agentSessionId"], lKi = [fs.TOOL_FORMER, fs.CURSOR_RULES, fs.CHIMES, fs.NOTIFICATIONS, fs.QUEUING, fs.ONLINE_METRICS, fs.AI_CODE_TRACKING, fs.BACKGROUND_COMPOSER], Lmo = new Set([ct.RUN_TERMINAL_COMMAND_V2, ct.MCP, ct.EDIT_FILE_V2, ct.ASK_QUESTION, ct.WEB_FETCH, ct.WEB_SEARCH, ct.MCP_AUTH, ct.CONNECT_SCM, ct.GENERATE_IMAGE]), Vjt = {
        [ct.RUN_TERMINAL_COMMAND_V2]: {
          accept: "Run",
          reject: "Stop",
          waitText: "Waiting for approval"
        },
        [ct.EDIT_FILE]: {
          accept: "Keep",
          reject: "Undo",
          waitText: ""
        },
        [ct.BACKGROUND_COMPOSER_FOLLOWUP]: {
          accept: "Send to background composer",
          reject: "Skip",
          waitText: "Waiting for approval"
        },
        [ct.WEB_SEARCH]: {
          accept: "Continue",
          reject: "Cancel",
          waitText: "Waiting for approval"
        },
        [ct.SWITCH_MODE]: {
          accept: "Switch",
          reject: "Skip",
          waitText: "Waiting for approval"
        },
        [ct.CONNECT_SCM]: {
          accept: "Connect GitHub",
          reject: "Skip",
          waitText: "Waiting for approval"
        },
        [ct.MCP_AUTH]: {
          accept: "Authenticate",
          reject: "Skip",
          waitText: "Waiting for approval"
        }
      };
    }
  });
function Nmo(e) {
  return Omo[e]?.active ?? "Setting up environment";
}
function jqv(e) {
  return Omo[e]?.completed ?? e;
}
var Omo,
  Vqv = W({
    "backgroundComposerTypes.js"() {
      "use strict";

      I(), Omo = {
        repoStateLock: {
          active: "Waiting for snapshot from another agent building this environment",
          completed: "Started from previous snapshot"
        },
        repositorySetup: {
          active: "Preparing repository",
          completed: "Prepared repository"
        },
        clone: {
          active: "Cloning repository",
          completed: "Cloned repository"
        },
        checkout: {
          active: "Checking out branch",
          completed: "Checked out branch"
        },
        hydration: {
          active: "Hydrating environment",
          completed: "Hydrated environment"
        },
        imagePull: {
          active: "Pulling Docker images",
          completed: "Pulled Docker images"
        },
        build: {
          active: "Building Docker image",
          completed: "Built Docker image"
        },
        prepare: {
          active: "Running prepare script",
          completed: "Ran prepare script"
        },
        install: {
          active: "Installing",
          completed: "Installed"
        },
        verify: {
          active: "Running verify script",
          completed: "Ran verify script"
        },
        start: {
          active: "Running start script",
          completed: "Ran start script"
        },
        extensionInstall: {
          active: "Installing extensions",
          completed: "Installed extensions"
        },
        snapshot: {
          active: "Creating snapshot",
          completed: "Created snapshot"
        },
        postStart: {
          active: "Completing startup",
          completed: "Completed startup"
        },
        extensionStart: {
          active: "Starting extensions",
          completed: "Started extensions"
        },
        waitingForWorker: {
          active: "Waiting for private worker",
          completed: "Private worker ready"
        },
        completion: {
          active: "Completing setup",
          completed: "Completed setup"
        }
      };
    }
  });
function OXd(e) {
  const {
    cachedMode: t,
    currentBranch: n,
    defaultBranch: i
  } = e;
  return t === "default" || n === "HEAD" ? i || "main" : n || i || "main";
}
function FXd() {
  return {
    dataVersion: WXd
  };
}
function BXd() {
  return {
    isSideBarExpanded: !1
  };
}
function UXd() {
  return -1;
}
function $Xd(e, t) {
  const n = UXd();
  let i = e.get(t, n),
    r = FXd();
  if (i) try {
    const s = JSON.parse(i);
    if (s) {
      const {
        lastOpenedBcIds: o,
        ...a
      } = s;
      r = {
        ...FXd(),
        ...a
      };
    }
  } catch (s) {
    console.error("[backgroundComposer] Error parsing stored data:", s);
  }
  return r;
}
function HXd(e, t, n) {
  let r = e.get(n, 1),
    s = BXd();
  if (r) try {
    const o = JSON.parse(r);
    o && (s = {
      ...BXd(),
      ...o,
      isSideBarExpanded: !1
    });
  } catch (o) {
    console.error("[backgroundComposer] Error parsing stored data:", o);
  }
  return s;
}
function qqv(e) {
  const [t, n] = DV({
    backgroundComposers: [],
    backgroundComposerFollowUpInputData: Q5(e.getModelConfig("background-composer")),
    backgroundComposerFollowUpInputBoxDelegate: new hbe(),
    inWindowBackgroundComposer: {},
    viewedBcIds: new Set()
  });
  return [t, n];
}
var Ahe,
  WXd,
  GXd,
  qjt = W({
    "backgroundComposerData.js"() {
      "use strict";

      I(), zy(), aZ(), If(), Vqv(), Ahe = (e => (e.DEFAULT = "default", e.CURRENT = "current", e.CURRENT_WITH_CHANGES = "current-with-changes", e))(Ahe || {}), WXd = 1, GXd = new Set(["pyc", "pyo", "pyd", "exe", "dll", "so", "dylib", "a", "lib", "o", "obj", "png", "jpg", "jpeg", "gif", "bmp", "ico", "tiff", "webp", "svg", "mp4", "avi", "mov", "wmv", "flv", "webm", "mkv", "mp3", "wav", "flac", "aac", "ogg", "wma", "zip", "tar", "gz", "bz2", "xz", "rar", "7z", "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "ttf", "otf", "woff", "woff2", "eot", "db", "sqlite", "sqlite3", "bin", "dat", "dmg", "iso", "img"]);
    }
  });
function xFn(e) {
  return `${Vbn}${e}:`;
}
function Fmo(e, t) {
  return `${xFn(e)}${String(t).padStart(Wmo, "0")}`;
}
function zqv(e, t) {
  return Array.from({
    length: t.chunkCount
  }, (n, i) => Fmo(e, i));
}
function Bmo(e, t) {
  return typeof e == "number" && Number.isInteger(e) && e >= t;
}
function Kqv(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return Bmo(t.chunkSize, 1) && Bmo(t.chunkCount, 0) && t.chunkCount <= VXd && Bmo(t.count, 0) && (t.generation === void 0 || typeof t.generation == "string");
}
function uKi(e) {
  return typeof e == "object" && e !== null && Kqv(e.headerLog);
}
function Umo({
  rootKey: e,
  generation: t
}) {
  return {
    key: e,
    jsonPath: "$.headerLog.generation",
    equals: t
  };
}
function AFn(e) {
  if (!e.startsWith(Vbn)) return;
  const t = e.lastIndexOf(":"),
    n = e.slice(Vbn.length, t),
    i = e.slice(t + 1);
  if (!(n.length === 0 || i.length < Wmo || !/^\d+$/.test(i))) return {
    composerId: n,
    chunkIndex: Number(i)
  };
}
function Yqv({
  headers: e,
  chunkIndex: t,
  chunkSize: n,
  keep: i
}) {
  const r = t * n,
    s = Math.min(e.length, r + n),
    o = [];
  for (let a = r; a < s; a++) i(e[a], a) && o.push(e[a]);
  return JSON.stringify(o);
}
function Xqv({
  headers: e,
  chunkSize: t,
  keep: n
}) {
  let i = 0;
  for (let r = 0; r < e.length; r++) n(e[r], r) && i++;
  return {
    chunkSize: t,
    chunkCount: Math.ceil(e.length / t),
    count: i
  };
}
function Zqv(e) {
  return Array.isArray(e) && e.every(t => typeof t == "object" && t !== null && typeof t.bubbleId == "string");
}
function Qqv(e) {
  try {
    const t = JSON.parse(e);
    return Zqv(t) ? t : void 0;
  } catch {
    return;
  }
}
function $mo(e, t, n) {
  const i = n?.firstChunk ?? 0,
    r = new Array(e.chunkCount).fill(void 0),
    s = new Array(e.chunkCount).fill(void 0);
  for (const [p, g] of t) {
    const f = AFn(p)?.chunkIndex;
    if (f === void 0 || f < i || f >= e.chunkCount) continue;
    const v = Qqv(g);
    v && (r[f] = v, s[f] = g.length);
  }
  const o = [],
    a = new Set(),
    c = [];
  let l = 0,
    u = !0;
  for (let p = i; p < e.chunkCount; p++) {
    const g = r[p],
      f = c.length;
    if (!g) o.push(p);else for (const v of g) a.has(v.bubbleId) ? l++ : (a.add(v.bubbleId), c.push(v));
    p < e.chunkCount - 1 && c.length - f !== e.chunkSize && (u = !1);
  }
  const h = [];
  return (o.length > 0 || i === 0 && c.length < e.count) && h.push("missing_chunks"), l > 0 && h.push("duplicate_ids"), c.length > e.count && (c.length = e.count, h.push("count_mismatch")), {
    headers: c,
    damage: h,
    bytesByChunk: s,
    missingChunkIndexes: o,
    aligned: u
  };
}
async function jXd(e, t, n, i) {
  const r = zqv(t, n),
    s = i?.tail;
  if (s === void 0) return $mo(n, r.length === 0 ? [] : await e.cursorDiskKVGetBatch(r), {
    firstChunk: 0
  });
  const o = [];
  let a = n.chunkCount,
    c = Math.max(0, a - Math.ceil(s / n.chunkSize) - 1);
  for (;;) {
    if (c < a) for (const u of await e.cursorDiskKVGetBatch(r.slice(c, a))) o.push(u);
    const l = $mo(n, o, {
      firstChunk: c
    });
    if (c === 0 || l.headers.length >= s) return l;
    a = c, c = Math.max(0, c - (n.chunkCount - c));
  }
}
function Jqv(e) {
  let t = 0;
  for (const [n] of e) {
    const i = AFn(n);
    i && (t = Math.max(t, i.chunkIndex + 1));
  }
  return $mo({
    chunkSize: Hmo,
    chunkCount: t,
    count: Number.MAX_SAFE_INTEGER
  }, e).headers;
}
function ezv({
  chunked: e,
  inline: t
}) {
  const n = new Set(e.map(r => r.bubbleId)),
    i = e.slice();
  for (const r of t) n.has(r.bubbleId) || (n.add(r.bubbleId), i.push(r));
  return i;
}
function tzv(e, t) {
  return e.filter(n => {
    const i = AFn(n);
    if (!i) return !0;
    const r = t.get(i.composerId);
    return r ? r.kind === "chunked" && i.chunkIndex >= r.log.chunkCount : !0;
  });
}
var Hmo,
  Wmo,
  VXd,
  Gmo = W({
    "composerHeaderLog.js"() {
      "use strict";

      I(), rwi(), Hmo = 256, Wmo = 6, VXd = 65536;
    }
  });
function dKi(e) {
  return e instanceof Error ? {
    abortReasonType: "error",
    abortReasonName: e.name,
    abortReasonMessage: e.message
  } : typeof e == "string" ? {
    abortReasonType: "string",
    abortReasonMessage: e
  } : e === void 0 ? {
    abortReasonType: "undefined"
  } : {
    abortReasonType: typeof e
  };
}