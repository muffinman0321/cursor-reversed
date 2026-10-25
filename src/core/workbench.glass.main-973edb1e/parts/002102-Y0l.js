function Y0l(t) {
  return t.kind === "noRepoEnvironment" ? {
    snapshotName: t.environmentPublicId === void 0 ? "" : bn0(t.environmentPublicId),
    fullUrl: ""
  } : t.kind === "privateWorkspace" || t.kind === "repoLessPool" ? {
    snapshotName: "",
    fullUrl: ""
  } : IHf(t.primaryRepoUrl);
}
function bv0(t, e) {
  const n = t.environment;
  return e.serverResolvesNoRepoEnvironment === !0 && n.noRepoCloud === !0 && n.usePrivateWorker !== !0 && n.workspaceBinding === void 0 && !aIi(n) && !n.logicalEnvironmentId?.trim();
}
function xHf(t, e) {
  return new Got({
    ...(t.environmentPublicId === void 0 ? {
      useHiddenNoRepoEnvironment: !0
    } : {
      environmentPublicId: t.environmentPublicId
    }),
    targetSelection: e
  });
}
function xPn(t, e, n) {
  if (t.trim().length > 0 || (n?.images?.length ?? 0) > 0) return;
  const i = e === "create" ? "start Cloud Agent" : "send Cloud Agent follow-up";
  throw new Ts(`Cannot ${i} without a message.`, tr.InvalidArgument);
}
function yv0(t) {
  if (!Rl.developmentTooling || t === void 0) return !1;
  try {
    return t.invokeFunction(e => {
      try {
        return e.get(lkl).consumeShouldSimulateCloudAgentCreateError();
      } catch {
        return !1;
      }
    });
  } catch {
    return !1;
  }
}
function X0l(t) {
  return t.cloudProjectWorkerDraft === void 0 && t.isProject !== !0;
}
function fPi(t) {
  if (t === Io.EXPIRED) throw new Ts("Cannot send a follow-up because this Cloud Agent has expired.", tr.FailedPrecondition);
}
function Sv0(t) {
  return XYk(t.mode);
}
function kv0(t) {
  return new OTr({
    id: t.id,
    label: t.label
  });
}
function wv0(t) {
  return t === void 0 ? !1 : ckl({
    experimentService: t,
    requiresCloudCustomModesGate: !0,
    disableExposureLog: !0
  });
}
function Q0l(t, e, n) {
  const i = {
    modeOverride: void 0,
    customModeIntent: void 0,
    stateToCommit: void 0
  };
  if (!n.activeCustomMode && !n.pendingExitedCustomMode || !wv0(t)) return i;
  if (n.activeCustomMode) return {
    modeOverride: a2.CUSTOM,
    customModeIntent: new tvn({
      intent: {
        case: "enter",
        value: Sv0(n.activeCustomMode)
      }
    }),
    stateToCommit: n
  };
  if (n.pendingExitedCustomMode) {
    const r = n.customModeExitNextMode ?? e;
    return {
      modeOverride: void 0,
      customModeIntent: new tvn({
        intent: {
          case: "exit",
          value: new FTr({
            nextMode: r,
            exitedMode: kv0(n.pendingExitedCustomMode)
          })
        }
      }),
      stateToCommit: n
    };
  }
  return i;
}
function AHf(t, e) {
  if (t?.activeCustomMode) return {
    kind: "custom",
    activeCustomMode: t.activeCustomMode
  };
  if (t?.pendingExitedCustomMode) return {
    kind: "none",
    exitedMode: t.pendingExitedCustomMode,
    nextMode: e
  };
}
function Cv0(t) {
  const {
    rowsAddedAtMs: e
  } = t;
  if (e === void 0) return t.queueItems;
  const n = new Map(t.localQueueItems.map((r, s) => [r.id, s]));
  for (const [r, s] of [...e]) (!n.has(r) || t.listedFollowupIds.has(r) || t.confirmedTranscriptBubbleIds.has(r) || t.nowMs - s >= FWf) && e.delete(r);
  const i = [...t.queueItems];
  return t.localQueueItems.forEach((r, s) => {
    if (!e.has(r.id)) return;
    const o = i.findIndex(a => (n.get(a.id) ?? -1) > s);
    i.splice(o === -1 ? i.length : o, 0, r);
  }), i;
}
function Z0l(t) {
  const e = t.options?.modelConfig ? $ae(t.options.modelConfig) : void 0,
    n = ile(t.options?.simulatedMsgReason, t.options?.simulatedMessageMetadata, {
      includeEmptyMetadata: !0,
      defaultToEmptyMetadata: !0
    }),
    i = AHf(t.options, ZCe(t.unifiedMode));
  return {
    id: t.id,
    query: t.message,
    richText: t.richText,
    contextOverride: SS(t.options?.context ?? Ly()),
    ...(e !== void 0 && {
      modelConfigOverride: e,
      modelOverride: e.modelName,
      maxModeOverride: e.maxMode
    }),
    ...(t.unifiedMode !== void 0 && {
      unifiedModeOverride: t.unifiedMode
    }),
    ...(t.options?.checkoutToBranch !== void 0 && {
      checkoutToBranch: t.options.checkoutToBranch
    }),
    ...(t.options?.skipFocusAfterSubmission !== void 0 && {
      skipFocusAfterSubmission: t.options.skipFocusAfterSubmission
    }),
    ...(t.options?.isPlanExecution !== void 0 && {
      isPlanExecution: t.options.isPlanExecution
    }),
    ...(t.options?.diffTabGitAction !== void 0 && {
      diffTabGitAction: t.options.diffTabGitAction
    }),
    ...(t.options?.sentByVoiceCall === !0 && {
      sentByVoiceCall: !0
    }),
    ...(t.options?.replyTo !== void 0 && {
      replyTo: t.options.replyTo
    }),
    ...(t.options?._internalPreserveDraft === !0 && {
      preservesDraft: !0
    }),
    ...(i !== void 0 && {
      customModeSubmitState: i
    }),
    ...(n !== void 0 && {
      simulatedMsgReason: n.simulatedMsgReason,
      ...(n.simulatedMessageMetadata !== void 0 && {
        simulatedMessageMetadata: n.simulatedMessageMetadata
      })
    })
  };
}
function RHf(t) {
  const e = t.modelConfigOverride !== void 0 ? $ae(t.modelConfigOverride) : t.modelOverride !== void 0 ? {
    modelName: t.modelOverride,
    maxMode: t.maxModeOverride ?? !1,
    selectedModels: [{
      modelId: t.modelOverride,
      parameters: []
    }]
  } : void 0;
  return {
    richText: t.richText,
    context: t.contextOverride,
    modelConfig: e,
    checkoutToBranch: t.checkoutToBranch,
    skipFocusAfterSubmission: t.skipFocusAfterSubmission,
    isPlanExecution: t.isPlanExecution,
    simulatedMsgReason: t.simulatedMsgReason,
    ...(t.sentByVoiceCall && {
      sentByVoiceCall: !0
    }),
    ...(t.replyTo !== void 0 && {
      replyTo: t.replyTo
    }),
    diffTabGitAction: t.diffTabGitAction,
    simulatedMessageMetadata: t.simulatedMessageMetadata,
    unifiedModeOverride: t.unifiedModeOverride,
    ...Ev0(t)
  };
}
function PHf(t) {
  return t?.conversationActionOverride === void 0 && t?.simulatedMsgReason === void 0 && t?.diffTabGitAction === void 0 && t?.isPlanExecution !== !0;
}
function Tv0(t) {
  if ((t?.images?.length ?? 0) > 0 || (t?.documents?.length ?? 0) > 0) throw new Error("Cannot submit attachments while the side chat is still being created. Try again in a moment.");
  if (t?.conversationActionOverride !== void 0) throw new Error("Cannot submit this action while the side chat is still being created. Try again in a moment.");
}
function Ev0(t) {
  return t.customModeSubmitState?.kind === "custom" ? {
    activeCustomMode: t.customModeSubmitState.activeCustomMode
  } : t.customModeSubmitState?.kind === "none" ? {
    pendingExitedCustomMode: t.customModeSubmitState.exitedMode,
    customModeExitNextMode: t.customModeSubmitState.nextMode
  } : {};
}
function jfs(t, e) {
  if (!t || !e) return;
  const n = e.activeCustomMode,
    i = t.data.activeCustomMode,
    r = t.data.committedCustomMode ?? null,
    s = PZa({
      committed: r,
      draft: n ?? null
    });
  s !== r && t.setData("committedCustomMode", s);
  const o = n != null && i != null && Nqe(i.mode, n.mode);
  if (n != null && i != null && o && n.lifecycle === "entered" && i.lifecycle === "entered") {
    const l = dYm(i);
    l !== void 0 && t.setData("activeCustomMode", l);
  }
  o && t.data.pendingExitedCustomMode != null && t.setData("pendingExitedCustomMode", null);
  const a = e.pendingExitedCustomMode;
  if (a) {
    const l = t.data.pendingExitedCustomMode;
    l != null && Nqe(l, a) && t.setData("pendingExitedCustomMode", null);
    const u = t.data.activeCustomMode;
    u != null && u.lifecycle !== "entered" && Nqe(u.mode, a) && t.setData("activeCustomMode", null);
  }
}
function Iv0(t) {
  try {
    return new URL(t).pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return !1;
  }
}
function MHf(t, e, n) {
  const i = t.lastAppliedInteractionUpdateOffsetKey;
  return i === void 0 ? !1 : e.data.status === "generating" || n === void 0 || n.length === 0 ? !0 : ole(n, i) < 0;
}
function J0l(t, e) {
  const n = t.pendingClientFollowupBubbles;
  if (n === void 0) return;
  const i = {
      ...Jc(e.data.conversationMap)
    },
    r = [...Jc(e.data.fullConversationHeadersOnly)],
    s = new Set();
  for (const a of r) s.add(a.bubbleId);
  let o = !1;
  for (const [a, l] of [...n]) {
    if (s.has(a)) continue;
    const c = {
      ...l
    };
    i[a] = c, r.push(_R(c)), s.add(a), t.pendingClientFollowupBubbleIds ??= new Set(), t.pendingClientFollowupBubbleIds.add(a), c.isSteer === !0 && (t.optimisticSteerBubbleIds ??= new Set(), t.optimisticSteerBubbleIds.add(a)), o = !0;
  }
  o && Am(() => {
    e.setData("conversationMap", i), e.setData("fullConversationHeadersOnly", r);
  });
}
function DHf(t, e) {
  const n = t.data.conversationMap[e];
  if (n?.type !== qr.HUMAN) return !1;
  const i = n.isOptimistic === !0,
    r = n.isPendingInterrupt === !0;
  return !i && !r ? !1 : (Am(() => {
    if (i && t.setData("conversationMap", e, "isOptimistic", !1), r) {
      t.setData("conversationMap", e, "isPendingInterrupt", void 0), t.setData("conversationMap", e, "isDisplayOnly", void 0);
      const s = t.data.fullConversationHeadersOnly.findIndex(o => o.bubbleId === e);
      s >= 0 && t.setData("fullConversationHeadersOnly", uJ(s, _R({
        ...n,
        isDisplayOnly: void 0
      })));
    }
  }), i);
}
function NHf(t, e) {
  return t !== void 0 && !t.isDisposed && t === e;
}
function LHf(t, e, n) {
  const i = () => {
    e.value === t && e.set(void 0), n?.(), t.dispose();
  };
  return {
    object: t.object,
    dispose: i,
    [Symbol.dispose]: i
  };
}
function xv0(t) {
  if (t.environmentRepoConfig === void 0) return t;
  const {
    environmentRepoConfig: e,
    ...n
  } = t;
  return n;
}
function gPi(t) {
  return t.poolName !== void 0 || t.selectedPrivateWorker !== void 0;
}
function OHf(t) {
  return t.usePrivateWorker === !0 && (t.poolName === void 0 || t.selectedPrivateWorker === void 0);
}
function FHf(t, e) {
  if (e === void 0 || !OHf(t)) return t;
  const n = t.poolName ?? e.poolName,
    i = t.selectedPrivateWorker ?? e.selectedPrivateWorker;
  return n === t.poolName && i === t.selectedPrivateWorker ? t : {
    ...t,
    ...(n !== void 0 ? {
      poolName: n
    } : {}),
    ...(i !== void 0 ? {
      selectedPrivateWorker: i
    } : {})
  };
}
function vPi(t, e, n) {
  if (!n.some(OHf)) return n;
  const i = dIi(t, jYt, 0, e);
  if (i === void 0) return n;
  const r = Av0(i);
  return r.size === 0 ? n : n.map(s => FHf(s, r.get(s.bcId)));
}
function Av0(t) {
  if (bwl?.raw === t) return bwl.identities;
  const e = new Map();
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    n = void 0;
  }
  if (Array.isArray(n)) for (const i of n) gPi(i) && e.set(i.bcId, {
    poolName: i.poolName,
    selectedPrivateWorker: i.selectedPrivateWorker
  });
  return bwl = {
    raw: t,
    identities: e
  }, e;
}
function ewl(t) {
  return t.lastMessageActivityAtMs ?? t.updatedAt ?? t.createdAt ?? 0;
}
function BHf(t) {
  return t.isProject === !0 && !t.subagentParentId?.trim();
}
function Rv0(t, e) {
  if (t.length <= ywl) return t;
  const n = new Set(),
    i = [];
  for (const r of t) e.has(r.bcId) || gPi(r) || BHf(r) ? n.add(r.bcId) : i.push(r);
  i.sort((r, s) => ewl(s) - ewl(r));
  for (const r of i.slice(0, Math.max(0, ywl - n.size))) n.add(r.bcId);
  return t.filter(r => n.has(r.bcId));
}
function twl(t, e) {
  const n = {
    ...Jc(t.data.conversationMap)
  };
  wul({
    conversationMap: n,
    conversationHeaders: t.data.fullConversationHeadersOnly,
    subagentRunsByParentToolCallId: e.subagentRunsByParentToolCallId
  }) && t.setData("conversationMap", n);
}
function UHf(t) {
  const e = t?.applicationUserPersistentStorage?.backgroundComposerState?.forcedCluster;
  if (!(e === void 0 || e === "prod")) return e;
}
function Pv0(t, e) {
  return t?.pendingCreationQueueState?.isCreating === !0 || (t?.freshPinNotFoundGraceExpiresAtMs ?? 0) > e;
}
function jHf(t) {
  if (t.isProject?.value !== !0) throw new Error("Target must be a Project agent");
  if (t.subagentParentId?.trim()) throw new Error("Target Project must be a top-level agent");
  if (bVt(t)) throw new Error(Mrl);
}