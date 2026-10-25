function v3o(e) {
  return e.kind === "noRepoEnvironment" ? {
    snapshotName: e.environmentPublicId === void 0 ? "" : YR_(e.environmentPublicId),
    fullUrl: ""
  } : e.kind === "privateWorkspace" || e.kind === "repoLessPool" ? {
    snapshotName: "",
    fullUrl: ""
  } : xKh(e.primaryRepoUrl);
}
function A8_(e, t) {
  const n = e.environment;
  return t.serverResolvesNoRepoEnvironment === !0 && n.noRepoCloud === !0 && n.usePrivateWorker !== !0 && n.workspaceBinding === void 0 && !UBn(n) && !n.logicalEnvironmentId?.trim();
}
function AKh(e, t) {
  return new z8e({
    ...(e.environmentPublicId === void 0 ? {
      useHiddenNoRepoEnvironment: !0
    } : {
      environmentPublicId: e.environmentPublicId
    }),
    targetSelection: t
  });
}
function EYt(e, t, n) {
  if (e.trim().length > 0 || (n?.images?.length ?? 0) > 0) return;
  const i = t === "create" ? "start Cloud Agent" : "send Cloud Agent follow-up";
  throw new Wo(`Cannot ${i} without a message.`, ps.InvalidArgument);
}
function R8_(e) {
  if (!Dc.developmentTooling || e === void 0) return !1;
  try {
    return e.invokeFunction(t => {
      try {
        return t.get(njh).consumeShouldSimulateCloudAgentCreateError();
      } catch {
        return !1;
      }
    });
  } catch {
    return !1;
  }
}
function _3o(e) {
  return e.cloudProjectWorkerDraft === void 0 && e.isProject !== !0;
}
function sUn(e) {
  if (e === yo.EXPIRED) throw new Wo("Cannot send a follow-up because this Cloud Agent has expired.", ps.FailedPrecondition);
}
function M8_(e) {
  return x1_(e.mode);
}
function D8_(e) {
  return new LGi({
    id: e.id,
    label: e.label
  });
}
function P8_(e) {
  return e === void 0 ? !1 : v9_({
    experimentService: e,
    requiresCloudCustomModesGate: !0,
    disableExposureLog: !0
  });
}
function b3o(e, t, n) {
  const i = {
    modeOverride: void 0,
    customModeIntent: void 0,
    stateToCommit: void 0
  };
  if (!n.activeCustomMode && !n.pendingExitedCustomMode || !P8_(e)) return i;
  if (n.activeCustomMode) return {
    modeOverride: GE.CUSTOM,
    customModeIntent: new LGt({
      intent: {
        case: "enter",
        value: M8_(n.activeCustomMode)
      }
    }),
    stateToCommit: n
  };
  if (n.pendingExitedCustomMode) {
    const r = n.customModeExitNextMode ?? t;
    return {
      modeOverride: void 0,
      customModeIntent: new LGt({
        intent: {
          case: "exit",
          value: new NGi({
            nextMode: r,
            exitedMode: D8_(n.pendingExitedCustomMode)
          })
        }
      }),
      stateToCommit: n
    };
  }
  return i;
}
function RKh(e, t) {
  if (e?.activeCustomMode) return {
    kind: "custom",
    activeCustomMode: e.activeCustomMode
  };
  if (e?.pendingExitedCustomMode) return {
    kind: "none",
    exitedMode: e.pendingExitedCustomMode,
    nextMode: t
  };
}
function L8_(e) {
  const {
    rowsAddedAtMs: t
  } = e;
  if (t === void 0) return e.queueItems;
  const n = new Map(e.localQueueItems.map((r, s) => [r.id, s]));
  for (const [r, s] of [...t]) (!n.has(r) || e.listedFollowupIds.has(r) || e.confirmedTranscriptBubbleIds.has(r) || e.nowMs - s >= BYh) && t.delete(r);
  const i = [...e.queueItems];
  return e.localQueueItems.forEach((r, s) => {
    if (!t.has(r.id)) return;
    const o = i.findIndex(a => (n.get(a.id) ?? -1) > s);
    i.splice(o === -1 ? i.length : o, 0, r);
  }), i;
}
function y3o(e) {
  const t = e.options?.modelConfig ? LCt(e.options.modelConfig) : void 0,
    n = xZ(e.options?.simulatedMsgReason, e.options?.simulatedMessageMetadata, {
      includeEmptyMetadata: !0,
      defaultToEmptyMetadata: !0
    }),
    i = RKh(e.options, cpe(e.unifiedMode));
  return {
    id: e.id,
    query: e.message,
    richText: e.richText,
    contextOverride: PI(e.options?.context ?? zS()),
    ...(t !== void 0 && {
      modelConfigOverride: t,
      modelOverride: t.modelName,
      maxModeOverride: t.maxMode
    }),
    ...(e.unifiedMode !== void 0 && {
      unifiedModeOverride: e.unifiedMode
    }),
    ...(e.options?.checkoutToBranch !== void 0 && {
      checkoutToBranch: e.options.checkoutToBranch
    }),
    ...(e.options?.skipFocusAfterSubmission !== void 0 && {
      skipFocusAfterSubmission: e.options.skipFocusAfterSubmission
    }),
    ...(e.options?.isPlanExecution !== void 0 && {
      isPlanExecution: e.options.isPlanExecution
    }),
    ...(e.options?.diffTabGitAction !== void 0 && {
      diffTabGitAction: e.options.diffTabGitAction
    }),
    ...(e.options?.sentByVoiceCall === !0 && {
      sentByVoiceCall: !0
    }),
    ...(e.options?.replyTo !== void 0 && {
      replyTo: e.options.replyTo
    }),
    ...(e.options?._internalPreserveDraft === !0 && {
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
function MKh(e) {
  const t = e.modelConfigOverride !== void 0 ? LCt(e.modelConfigOverride) : e.modelOverride !== void 0 ? {
    modelName: e.modelOverride,
    maxMode: e.maxModeOverride ?? !1,
    selectedModels: [{
      modelId: e.modelOverride,
      parameters: []
    }]
  } : void 0;
  return {
    richText: e.richText,
    context: e.contextOverride,
    modelConfig: t,
    checkoutToBranch: e.checkoutToBranch,
    skipFocusAfterSubmission: e.skipFocusAfterSubmission,
    isPlanExecution: e.isPlanExecution,
    simulatedMsgReason: e.simulatedMsgReason,
    ...(e.sentByVoiceCall && {
      sentByVoiceCall: !0
    }),
    ...(e.replyTo !== void 0 && {
      replyTo: e.replyTo
    }),
    diffTabGitAction: e.diffTabGitAction,
    simulatedMessageMetadata: e.simulatedMessageMetadata,
    unifiedModeOverride: e.unifiedModeOverride,
    ...O8_(e)
  };
}
function DKh(e) {
  return e?.conversationActionOverride === void 0 && e?.simulatedMsgReason === void 0 && e?.diffTabGitAction === void 0 && e?.isPlanExecution !== !0;
}
function N8_(e) {
  if ((e?.images?.length ?? 0) > 0 || (e?.documents?.length ?? 0) > 0) throw new Error("Cannot submit attachments while the side chat is still being created. Try again in a moment.");
  if (e?.conversationActionOverride !== void 0) throw new Error("Cannot submit this action while the side chat is still being created. Try again in a moment.");
}
function O8_(e) {
  return e.customModeSubmitState?.kind === "custom" ? {
    activeCustomMode: e.customModeSubmitState.activeCustomMode
  } : e.customModeSubmitState?.kind === "none" ? {
    pendingExitedCustomMode: e.customModeSubmitState.exitedMode,
    customModeExitNextMode: e.customModeSubmitState.nextMode
  } : {};
}
function Iar(e, t) {
  if (!e || !t) return;
  const n = t.activeCustomMode,
    i = e.data.activeCustomMode,
    r = e.data.committedCustomMode ?? null,
    s = Cgo({
      committed: r,
      draft: n ?? null
    });
  s !== r && e.setData("committedCustomMode", s);
  const o = n != null && i != null && i7e(i.mode, n.mode);
  if (n != null && i != null && o && n.lifecycle === "entered" && i.lifecycle === "entered") {
    const c = DQd(i);
    c !== void 0 && e.setData("activeCustomMode", c);
  }
  o && e.data.pendingExitedCustomMode != null && e.setData("pendingExitedCustomMode", null);
  const a = t.pendingExitedCustomMode;
  if (a) {
    const c = e.data.pendingExitedCustomMode;
    c != null && i7e(c, a) && e.setData("pendingExitedCustomMode", null);
    const u = e.data.activeCustomMode;
    u != null && u.lifecycle !== "entered" && i7e(u.mode, a) && e.setData("activeCustomMode", null);
  }
}
function F8_(e) {
  try {
    return new URL(e).pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return !1;
  }
}
function PKh(e, t, n) {
  const i = e.lastAppliedInteractionUpdateOffsetKey;
  return i === void 0 ? !1 : t.data.status === "generating" || n === void 0 || n.length === 0 ? !0 : MZ(n, i) < 0;
}
function S3o(e, t) {
  const n = e.pendingClientFollowupBubbles;
  if (n === void 0) return;
  const i = {
      ...xl(t.data.conversationMap)
    },
    r = [...xl(t.data.fullConversationHeadersOnly)],
    s = new Set();
  for (const a of r) s.add(a.bubbleId);
  let o = !1;
  for (const [a, c] of [...n]) {
    if (s.has(a)) continue;
    const l = {
      ...c
    };
    i[a] = l, r.push(jE(l)), s.add(a), e.pendingClientFollowupBubbleIds ??= new Set(), e.pendingClientFollowupBubbleIds.add(a), l.isSteer === !0 && (e.optimisticSteerBubbleIds ??= new Set(), e.optimisticSteerBubbleIds.add(a)), o = !0;
  }
  o && bh(() => {
    t.setData("conversationMap", i), t.setData("fullConversationHeadersOnly", r);
  });
}
function LKh(e, t) {
  const n = e.data.conversationMap[t];
  if (n?.type !== kr.HUMAN) return !1;
  const i = n.isOptimistic === !0,
    r = n.isPendingInterrupt === !0;
  return !i && !r ? !1 : (bh(() => {
    if (i && e.setData("conversationMap", t, "isOptimistic", !1), r) {
      e.setData("conversationMap", t, "isPendingInterrupt", void 0), e.setData("conversationMap", t, "isDisplayOnly", void 0);
      const s = e.data.fullConversationHeadersOnly.findIndex(o => o.bubbleId === t);
      s >= 0 && e.setData("fullConversationHeadersOnly", OG(s, jE({
        ...n,
        isDisplayOnly: void 0
      })));
    }
  }), i);
}
function NKh(e, t) {
  return e !== void 0 && !e.isDisposed && e === t;
}
function OKh(e, t, n) {
  const i = () => {
    t.value === e && t.set(void 0), n?.(), e.dispose();
  };
  return {
    object: e.object,
    dispose: i,
    [Symbol.dispose]: i
  };
}
function B8_(e) {
  if (e.environmentRepoConfig === void 0) return e;
  const {
    environmentRepoConfig: t,
    ...n
  } = e;
  return n;
}
function oUn(e) {
  return e.poolName !== void 0 || e.selectedPrivateWorker !== void 0;
}
function FKh(e) {
  return e.usePrivateWorker === !0 && (e.poolName === void 0 || e.selectedPrivateWorker === void 0);
}
function BKh(e, t) {
  if (t === void 0 || !FKh(e)) return e;
  const n = e.poolName ?? t.poolName,
    i = e.selectedPrivateWorker ?? t.selectedPrivateWorker;
  return n === e.poolName && i === e.selectedPrivateWorker ? e : {
    ...e,
    ...(n !== void 0 ? {
      poolName: n
    } : {}),
    ...(i !== void 0 ? {
      selectedPrivateWorker: i
    } : {})
  };
}
function aUn(e, t, n) {
  if (!n.some(FKh)) return n;
  const i = WBn(e, jTt, 0, t);
  if (i === void 0) return n;
  const r = U8_(i);
  return r.size === 0 ? n : n.map(s => BKh(s, r.get(s.bcId)));
}
function U8_(e) {
  if (H3o?.raw === e) return H3o.identities;
  const t = new Map();
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    n = void 0;
  }
  if (Array.isArray(n)) for (const i of n) oUn(i) && t.set(i.bcId, {
    poolName: i.poolName,
    selectedPrivateWorker: i.selectedPrivateWorker
  });
  return H3o = {
    raw: e,
    identities: t
  }, t;
}
function k3o(e) {
  return e.lastMessageActivityAtMs ?? e.updatedAt ?? e.createdAt ?? 0;
}
function UKh(e) {
  return e.isProject === !0 && !e.subagentParentId?.trim();
}
function $8_(e, t) {
  if (e.length <= W3o) return e;
  const n = new Set(),
    i = [];
  for (const r of e) t.has(r.bcId) || oUn(r) || UKh(r) ? n.add(r.bcId) : i.push(r);
  i.sort((r, s) => k3o(s) - k3o(r));
  for (const r of i.slice(0, Math.max(0, W3o - n.size))) n.add(r.bcId);
  return e.filter(r => n.has(r.bcId));
}
function w3o(e, t) {
  const n = {
    ...xl(e.data.conversationMap)
  };
  tEo({
    conversationMap: n,
    conversationHeaders: e.data.fullConversationHeadersOnly,
    subagentRunsByParentToolCallId: t.subagentRunsByParentToolCallId
  }) && e.setData("conversationMap", n);
}
function $Kh(e) {
  const t = e?.applicationUserPersistentStorage?.backgroundComposerState?.forcedCluster;
  if (!(t === void 0 || t === "prod")) return t;
}
function H8_(e, t) {
  return e?.pendingCreationQueueState?.isCreating === !0 || (e?.freshPinNotFoundGraceExpiresAtMs ?? 0) > t;
}
function HKh(e) {
  if (e.isProject?.value !== !0) throw new Error("Target must be a Project agent");
  if (e.subagentParentId?.trim()) throw new Error("Target Project must be a top-level agent");
  if (vgh(e)) throw new Error(_gh);
}