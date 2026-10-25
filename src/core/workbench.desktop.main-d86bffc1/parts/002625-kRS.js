function kRS(e) {
  return {
    text: e.grouping?.hasContextualGitActionRichText === !0 ? e.grouping.textPreview ?? "" : "",
    ...(e.grouping?.hasEventNotification === !0 || e.grouping?.simulatedMsgReason === Jp.SUBSCRIPTION ? {
      eventNotification: !0
    } : {})
  };
}
function wRS(e) {
  if (e.isSimulatedMsg !== !0 || (e.text ?? "").trim().length > 0 || (e.richText ?? "").trim().length > 0) return !1;
  const t = e.context;
  return !((t?.selectedImages?.length ?? 0) > 0 || (t?.selectedVideos?.length ?? 0) > 0 || (t?.terminalSelections?.length ?? 0) > 0);
}
function CRS(e) {
  const t = e.text ?? "",
    n = e.richText?.trim() ? e.richText : void 0,
    i = TRS(e);
  return {
    text: t,
    ...(n ? {
      richText: n
    } : {}),
    ...(i ? {
      fallback: i
    } : {}),
    ...(e.eventNotification !== void 0 || e.simulatedMsgReason === Jp.SUBSCRIPTION ? {
      eventNotification: !0
    } : {})
  };
}
function TRS(e) {
  if ((e.text ?? "").length > tLn) return {
    kind: "tooLong"
  };
  if ((e.text ?? "").trim() || e.richText?.trim()) return;
  const t = e.context?.selectedImages?.length ?? 0;
  if (t > 0) return {
    kind: "images",
    count: t
  };
  const n = e.context?.selectedVideos?.length ?? 0;
  if (n > 0) return {
    kind: "videos",
    count: n
  };
  const i = e.context?.terminalSelections?.length ?? 0;
  return i > 0 ? {
    kind: "terminalSelections",
    count: i
  } : {
    kind: "empty"
  };
}
function ERS({
  bubbleId: e,
  bubble: t,
  editToolCallDisplay: n,
  isStreaming: i,
  startedAtMs: r,
  getApprovalLiveness: s,
  getSubagentPendingApproval: o,
  projectAgentToolRows: a
}) {
  if (t.capabilityType !== fs.TOOL_FORMER || !t.toolFormerData) return;
  const c = t.toolFormerData,
    l = ndm(c),
    u = mRS(c.tool, l !== null);
  if (c.tool === ct.UNSPECIFIED && u.kind !== "rendered" && (c.name === void 0 || c.name.length === 0)) return;
  const h = c.tool === ct.ASK_QUESTION ? c.additionalData?.status : void 0,
    p = c.tool === ct.RUN_TERMINAL_COMMAND_V2 && (c.additionalData?.backgrounded === !0 || c.result?.backgroundShellId !== void 0 && c.result.isRunningInBackground !== !1),
    g = !(c.tool === ct.TASK_V2 && K0o(c) || p) && (i || c.status === "loading");
  if (!l) return Eqn({
    bubbleId: e,
    tool: c.tool,
    toolName: c.name,
    reason: u.kind === "rendered" ? "not-converted" : u.reason,
    isStreaming: g,
    toolCallId: c.toolCallId,
    hasError: c.status === "error"
  });
  if (u.kind !== "rendered") return Eqn({
    bubbleId: e,
    tool: c.tool,
    toolName: c.name,
    reason: u.reason,
    isStreaming: g,
    toolCallId: c.toolCallId,
    hasError: c.status === "error"
  });
  const f = c.additionalData,
    v = s ? NAS(DAS({
      tool: c.tool,
      additionalData: f,
      userDecision: c.userDecision,
      toolCallId: c.toolCallId ?? e,
      getLiveness: s
    })) : void 0,
    b = s ? lRS(c.tool, f) : void 0,
    y = s ? uRS(c.tool, f) : void 0,
    w = IRS(c),
    E = c.tool === ct.COMPUTER_USE ? c : void 0,
    x = E === void 0 ? void 0 : E.result?.result ?? (l.tool.case === "computerUseToolCall" ? l.tool.value.result?.result : void 0),
    A = x?.case === "error",
    M = c.toolCallId ?? e,
    D = h === "submitted" || h === "cancelled" ? h : void 0,
    L = c.status === "error" || A,
    O = a ? c.name === "create_agent" ? "createAgentToolCall" : c.name === "send_to_agent" ? "sendToAgentToolCall" : void 0 : void 0,
    F = c.tool === ct.TASK_V2 && g ? o?.(c) : void 0,
    H = _dm(l, {
      callId: M,
      legacyError: L,
      ...(x?.case !== void 0 ? {
        authoritativeResultCase: x.case
      } : {}),
      ...(r !== void 0 ? {
        startedAtMs: r
      } : {}),
      ...(D !== void 0 ? {
        askQuestionUiStatus: D
      } : {}),
      ...(O !== void 0 ? {
        agentTool: O
      } : {}),
      ...(F !== void 0 ? {
        subagentPendingApproval: F
      } : {})
    }),
    B = l.tool.case === "sendToAgentToolCall" && nXd(l.tool.value);
  return {
    kind: "activity",
    id: `${e}:tool:${c.toolCallId ?? c.tool}`,
    sourceIds: [e],
    ...(B ? {
      standaloneInTurn: !0
    } : {}),
    lane: hpm(c.tool),
    isStreaming: g,
    ...(y !== void 0 ? {
      composerApprovalGuardSetting: y
    } : {}),
    step: {
      type: "tool-call",
      callId: M,
      toolCallVm: H,
      status: g ? "generating" : "none",
      error: KQe(H) || void 0,
      ...(v !== void 0 ? {
        approval: v
      } : {}),
      ...(b !== void 0 ? {
        approvalReason: b
      } : {}),
      ...(r !== void 0 ? {
        startedAtMs: r
      } : {}),
      ...(n !== void 0 ? {
        editToolCallDisplay: n
      } : {}),
      ...(w !== void 0 ? {
        mcpToolDisplay: w
      } : {})
    }
  };
}
function IRS(e) {
  if (e.tool !== ct.MCP) return;
  const t = e.params?.tools?.[0]?.transcriptDisplay;
  if (t) return {
    loading: t.loading,
    success: t.success,
    error: t.error
  };
}
function Eqn({
  bubbleId: e,
  tool: t,
  toolName: n,
  reason: i,
  isStreaming: r,
  toolCallId: s,
  hasError: o,
  summary: a,
  standaloneInTurn: c
}) {
  const l = gRS(t),
    u = pRS(t);
  return {
    kind: "toolPlaceholder",
    id: `${e}:tool:${s ?? t}`,
    sourceIds: [e],
    ...(c === !0 ? {
      standaloneInTurn: !0
    } : {}),
    lane: hpm(t),
    label: l,
    ...(fRS(t) ? {
      labelNamesTool: !0
    } : {}),
    ...(n ? {
      toolName: n
    } : {}),
    ...(s ? {
      toolCallId: s
    } : {}),
    ...(o !== void 0 ? {
      hasError: o
    } : {}),
    reason: i,
    isStreaming: r,
    shouldRenderStandalone: u,
    ...(a?.toolCallCase !== void 0 ? {
      summaryToolCase: a.toolCallCase
    } : {}),
    ...(a?.path !== void 0 ? {
      summaryPath: a.path
    } : {}),
    ...(a?.mcpProviderIdentifier !== void 0 ? {
      summaryMcpProviderIdentifier: a.mcpProviderIdentifier
    } : {}),
    ...(a?.mcpToolName !== void 0 ? {
      summaryMcpToolName: a.mcpToolName
    } : {}),
    ...(a?.mcpName !== void 0 ? {
      summaryMcpName: a.mcpName
    } : {}),
    ...(a?.editLinesAdded !== void 0 ? {
      summaryEditLinesAdded: a.editLinesAdded
    } : {}),
    ...(a?.editLinesRemoved !== void 0 ? {
      summaryEditLinesRemoved: a.editLinesRemoved
    } : {}),
    ...(a?.editIsNewFile !== void 0 ? {
      summaryEditIsNewFile: a.editIsNewFile
    } : {}),
    ...(a?.progressStep !== void 0 ? {
      summaryProgressStep: a.progressStep
    } : {})
  };
}
Dit();
var mpm = 100,
  xRS = class extends Ee {
    constructor(e, t, n, i = () => "off", r = () => !1, s) {
      super(), this.composerHandle = e, this.composerDataService = t, this.storageService = n, this.getSendMessageNormalizationMode = i, this.getProjectAgentToolRows = r, this.aiServerConfigService = s, this.headersRevision = 0, this.lastProjectedByBubbleId = new Map(), this.headerListeners = new Set(), this.bubbleListeners = new Map(), this.waveBubbleEntriesCache = new Map(), this.waveBubbleEntriesCacheClearScheduled = !1, this.editDisplayCache = new Map(), this.editDisplayCacheKeysByBubble = new Map(), this.pendingEditDisplayHydration = new Set(), this.conversationStateListeners = new Set(), this.conversationStateSubscription = this._register(new on()), this.composerId = e.composerId, this.sourceId = `solid:${e.composerId}`, this._register(en(() => {
        this.conversationStateSubscription.clear(), this.conversationStateListeners.clear();
      })), this._register(Iqn(() => {
        ARS(this.getComposerDataForReactiveTracking());
      }, () => {
        this.invalidateHeadersSnapshot(), this.notifyHeaderListeners();
      }, "computed"));
    }
    dispose() {
      this.editDisplayCache.clear(), this.editDisplayCacheKeysByBubble.clear(), this.cachedHeadersSnapshot = void 0, this.cachedHeaderBubbleIds = void 0, this.cachedConversationMapRef = void 0, this.disposeBubbleGeneratingSelector?.(), this.disposeBubbleGeneratingSelector = void 0, this.isBubbleGeneratingSelector = void 0, this.disposeActiveToolBubbleIdsMemo?.(), this.disposeActiveToolBubbleIdsMemo = void 0, this.activeToolBubbleIdsMemo = void 0, this.composerDataService.releaseHeaderGroupingPreviewStrings?.(this.composerHandle), super.dispose();
    }
    getComposerDataForReactiveTracking() {
      return this.composerDataService.getComposerDataIfLoadedReactive?.(this.composerId) ?? this.composerDataService.getComposerData(this.composerHandle);
    }
    readTrackedConversation() {
      const e = this.getComposerDataForReactiveTracking();
      return {
        composer: e,
        conversationMap: e?.conversationMap
      };
    }
    isBubbleGenerating(e) {
      return this.isBubbleGeneratingSelector === void 0 && (this.isBubbleGeneratingSelector = kD(t => (this.disposeBubbleGeneratingSelector = t, PY(() => Tha(this.getComposerDataForReactiveTracking()?.generatingBubbleIds), (n, i) => i.includes(n))))), this.isBubbleGeneratingSelector(e);
    }
    subscribeHeaders(e) {
      if (this._store.isDisposed) return Ee.None;
      this.headerListeners.add(e);
      const t = Iqn(() => {
        this.getPendingToolCallIds();
      }, () => {
        this.invalidateHeadersSnapshot(), e();
      }, "computed");
      return en(() => {
        this.headerListeners.delete(e), t.dispose();
      });
    }
    subscribeBubble(e, t) {
      return this.subscribeBubbles([e], t);
    }
    subscribeBubbleInvalidations(e, t) {
      if (this._store.isDisposed) return Ee.None;
      const n = this.subscribeConversationState(() => {});
      for (const i of e) {
        let r = this.bubbleListeners.get(i);
        r || (r = new Set(), this.bubbleListeners.set(i, r)), r.add(t);
      }
      return en(() => {
        for (const i of e) {
          const r = this.bubbleListeners.get(i);
          r && (r.delete(t), r.size === 0 && this.bubbleListeners.delete(i));
        }
        n.dispose();
      });
    }
    subscribeBubbles(e, t) {
      if (this._store.isDisposed) return Ee.None;
      const n = MRS(t),
        i = this.subscribeBubbleInvalidations(e, n.notify),
        r = () => {
          for (const c of e) {
            const l = this.composerDataService.getComposerBubble(this.composerHandle, c);
            l !== void 0 && this.buildAndCacheBubbleEntries(c, l, this.isBubbleGenerating(c), this.readAssistantVoice());
          }
        };
      let s = Iqn(r, n.notify),
        o = yr(() => this.readTrackedConversation());
      const a = this.subscribeConversationState(() => {
        const c = yr(() => this.readTrackedConversation());
        (c.composer !== o.composer || c.conversationMap !== o.conversationMap) && (o = c, s.dispose(), s = Iqn(r, n.notify)), n.notify();
      });
      return en(() => {
        Mk(s, a, n, i);
      });
    }
    subscribeConversationState(e) {
      return this._store.isDisposed ? Ee.None : (this.conversationStateListeners.add(e), this.conversationStateSubscription.value === void 0 && (this.conversationStateSubscription.value = Iqn(() => {
        this.observedNormalizationMode = this.getSendMessageNormalizationMode();
        const t = this.getComposerDataForReactiveTracking();
        t !== void 0 && (t.fullConversationHeadersOnly, t.conversationMap);
      }, () => {
        const t = this.observedNormalizationMode;
        if (t !== this.deliveredNormalizationMode) {
          this.deliveredNormalizationMode = t;
          for (const n of [...this.bubbleListeners.keys()]) this.notifyBubbleListeners(n);
        }
        for (const n of [...this.conversationStateListeners]) n();
      }), this.deliveredNormalizationMode = this.observedNormalizationMode), en(() => {
        this.conversationStateListeners.delete(e) && this.conversationStateListeners.size === 0 && this.conversationStateSubscription.clear();
      }));
    }
    getHeadersSnapshot() {
      if (this.cachedHeadersSnapshot?.revision === this.headersRevision) return this.cachedHeadersSnapshot;
      const e = this.composerDataService.getComposerData(this.composerHandle);
      if (!e) return this.lastProjectedByBubbleId = new Map(), this.cachedHeadersSnapshot = {
        status: "loading",
        composerId: this.composerId,
        headers: [],
        generatingBubbleIds: [],
        isGenerating: !1,
        revision: this.headersRevision
      }, this.cachedHeadersSnapshot;
      const t = this.lastProjectedByBubbleId,
        n = new Map();
      VWe.headerSnapshotBuilds += 1;
      const i = Y1t(e).map(o => {
          const a = oRS(xl(o), t.get(o.bubbleId));
          return n.set(o.bubbleId, a), a;
        }),
        r = Tha(z2h(e)),
        s = this.composerDataService.isComposerGeneratingForDisplay(this.composerHandle, e.status === "generating");
      return this.lastProjectedByBubbleId = n, this.cachedHeadersSnapshot = {
        status: "ready",
        composerId: this.composerId,
        headers: i,
        generatingBubbleIds: r,
        isGenerating: s,
        revision: this.headersRevision
      }, this.cachedHeadersSnapshot;
    }
    classifyBubble(e) {
      const t = this.composerDataService.getComposerData(this.composerHandle);
      if (!t) return {
        status: "loading",
        bubbleId: e
      };
      let n = this.cachedConversationMapRef;
      if (n === void 0 || n.composer !== t || n.rawComposer.conversationMap !== n.rawMap) {
        const r = xl(t);
        n = {
          composer: t,
          rawComposer: r,
          rawMap: r.conversationMap,
          map: yr(() => t.conversationMap)
        }, this.cachedConversationMapRef = n;
      }
      const i = n.map[e];
      return i ? {
        status: "loaded",
        bubbleId: e,
        bubble: i,
        composer: t
      } : {
        status: yr(() => this.getHeaderBubbleIdSet(t.fullConversationHeadersOnly).has(e)) ? "unloaded" : "missing",
        bubbleId: e
      };
    }
    getBubbleLoadState(e) {
      const t = this.classifyBubble(e);
      return t.status !== "loaded" ? {
        status: t.status,
        bubbleId: e
      } : {
        status: "loaded",
        bubbleId: e,
        composerMessage: t.bubble
      };
    }
    getBubbleSnapshot(e) {
      const t = this.classifyBubble(e);
      return t.status !== "loaded" ? {
        status: t.status,
        bubbleId: e
      } : {
        status: "loaded",
        bubbleId: e,
        composerMessage: t.bubble,
        entries: this.getBubbleEntriesForSnapshot(e, t.bubble, this.isBubbleGenerating(e))
      };
    }
    getBubbleEntriesForSnapshot(e, t, n) {
      const i = this.readAssistantVoice(),
        r = this.waveBubbleEntriesCache.get(e);
      return r !== void 0 && r.bubble === t && r.isStreaming === n && r.assistantVoice === i ? r.entries : this.buildAndCacheBubbleEntries(e, t, n, i);
    }
    readAssistantVoice() {
      return POh(yr(() => this.getSendMessageNormalizationMode()));
    }
    buildAndCacheBubbleEntries(e, t, n, i) {
      const r = this.createBubbleEntries(e, t, n, i);
      return this.waveBubbleEntriesCache.set(e, {
        bubble: t,
        isStreaming: n,
        assistantVoice: i,
        entries: r
      }), this.waveBubbleEntriesCacheClearScheduled || (this.waveBubbleEntriesCacheClearScheduled = !0, queueMicrotask(() => {
        this.waveBubbleEntriesCacheClearScheduled = !1, this.waveBubbleEntriesCache.clear();
      })), r;
    }
    createBubbleEntries(e, t, n, i) {
      return SRS({
        bubbleId: e,
        bubble: t,
        editToolCallDisplay: this.getCachedEditToolCallDisplay(e, t),
        isStreaming: n,
        assistantVoice: i,
        projectAgentToolRows: yr(() => this.getProjectAgentToolRows()),
        getApprovalLiveness: () => MAS(this.composerHandle, this.composerDataService),
        getSubagentPendingApproval: r => this.getSubagentPendingApproval(e, r)
      });
    }
    getSubagentPendingApproval(e, t) {
      if (this.aiServerConfigService !== void 0) return ZO_({
        parentHandle: this.composerHandle,
        taskBubbleId: e,
        task: t,
        services: {
          composerDataService: this.composerDataService,
          aiServerConfigService: this.aiServerConfigService
        }
      });
    }
    getHeaderBubbleIdSet(e) {
      const t = this.cachedHeaderBubbleIds;
      if (t && t.headers === e && t.length === e.length) return t.ids;
      const n = new Set();
      for (const i of e) n.add(i.bubbleId);
      return this.cachedHeaderBubbleIds = {
        headers: e,
        length: e.length,
        ids: n
      }, n;
    }
    getHeaderEntries(e, t, n = !1) {
      return vRS({
        headers: e,
        generatingBubbleIds: t,
        isConversationGenerating: n,
        sendMessageNormalizationMode: this.getSendMessageNormalizationMode()
      });
    }
    getActiveToolBubbleIds() {
      return this.activeToolBubbleIdsMemo === void 0 && (this.activeToolBubbleIdsMemo = kD(e => (this.disposeActiveToolBubbleIdsMemo = e, He(() => this.collectActiveToolBubbleIds())))), this.activeToolBubbleIdsMemo();
    }
    collectActiveToolBubbleIds() {
      const e = this.getComposerDataForReactiveTracking();
      if (!e) return [];
      const t = yr(() => xl(e.conversationMap));
      return sRS({
        headers: e.fullConversationHeadersOnly,
        pendingToolCallIds: this.getPendingToolCallIds(),
        getToolData: n => e.conversationMap[n]?.toolFormerData,
        getToolDataUntracked: n => t[n]?.toolFormerData
      });
    }
    getPendingToolCallIds() {
      return new Set(this.composerDataService.getPendingUserDecisionGroup(this.composerHandle).map(e => e.toolCallId));
    }
    async loadBubbles(e) {
      await this.composerDataService.ensureBubbleBodies(this.composerHandle, e);
    }
    async backfillHeaderMetadata(e) {
      if (e.length === 0) return;
      await this.composerDataService.backfillHeaderMetadataFromStorage(this.composerHandle, e), this.invalidateHeadersSnapshot();
      const t = e.filter(s => {
        const o = this.getHeadersSnapshot().headers.find(a => a.bubbleId === s)?.grouping;
        return ftm(o);
      });
      if (t.length === 0) {
        this.notifyHeaderListeners();
        return;
      }
      const n = new Set(),
        i = this.composerDataService.getComposerData(this.composerHandle);
      if (i) for (const s of t) {
        const o = i.conversationMap[s];
        o !== void 0 && o.isPlaceholder !== !0 && n.add(s);
      }
      await this.composerDataService.ensureBubbleBodies(this.composerHandle, t);
      const r = t.filter(s => !n.has(s));
      r.length > 0 && this.evictBubbles(r), this.invalidateHeadersSnapshot(), this.notifyHeaderListeners();
    }
    evictBubbles(e) {
      const t = e.filter(i => this.bubbleHasFullBody(i));
      this.composerDataService.unloadBubblesByIds(this.composerHandle, [...e]);
      const n = t.filter(i => !this.bubbleHasFullBody(i));
      n.length > 0 && this.releaseEditDisplayCacheForBubbles(n);
    }
    bubbleHasFullBody(e) {
      const t = this.composerDataService.getComposerBubble(this.composerHandle, e);
      return t !== void 0 && t.isPlaceholder !== !0;
    }
    getCachedEditToolCallDisplay(e, t) {
      if (!t.toolFormerData) return;
      const n = t.toolFormerData,
        i = idm(n);
      if (!i) return;
      const r = [n.toolCallId ?? e, i.beforeContentId ?? "", i.afterContentId ?? "", i.precomputedDiff === void 0 ? "" : "diff", i.isNewFile === void 0 ? "" : `new-${i.isNewFile}`].join(":"),
        s = this.editDisplayCache.get(r);
      if (s) return s;
      if (!i.beforeContentId && !i.afterContentId) {
        if (i.precomputedDiff === void 0 && i.isNewFile === void 0) return;
        const o = {
          precomputedDiff: i.precomputedDiff,
          isNewFile: i.isNewFile
        };
        return this.editDisplayCache.set(r, o), this.retainEditDisplayCacheKey(e, r), o;
      }
      return !this.storageService || this.pendingEditDisplayHydration.has(r) ? i.precomputedDiff !== void 0 || i.isNewFile !== void 0 ? {
        precomputedDiff: i.precomputedDiff,
        isNewFile: i.isNewFile
      } : void 0 : (this.pendingEditDisplayHydration.add(r), this.retainEditDisplayCacheKey(e, r), y0S(i, this.storageService).then(o => {
        this.pendingEditDisplayHydration.delete(r), this.editDisplayCacheKeysByBubble.get(e)?.has(r) === !0 && (this.editDisplayCache.set(r, o), this.notifyBubbleListeners(e));
      }, () => {
        this.pendingEditDisplayHydration.delete(r);
      }), i.precomputedDiff !== void 0 || i.isNewFile !== void 0 ? {
        precomputedDiff: i.precomputedDiff,
        isNewFile: i.isNewFile
      } : void 0);
    }
    retainEditDisplayCacheKey(e, t) {
      let n = this.editDisplayCacheKeysByBubble.get(e);
      n === void 0 && (n = new Set(), this.editDisplayCacheKeysByBubble.set(e, n)), n.add(t);
    }
    releaseEditDisplayCacheForBubbles(e) {
      for (const t of e) {
        const n = this.editDisplayCacheKeysByBubble.get(t);
        if (n !== void 0) {
          this.editDisplayCacheKeysByBubble.delete(t);
          for (const i of n) this.editDisplayCache.delete(i);
        }
      }
    }
    notifyBubbleListeners(e) {
      const t = this.bubbleListeners.get(e);
      if (t) for (const n of t) n();
    }
    invalidateHeadersSnapshot() {
      this.headersRevision += 1, this.cachedHeadersSnapshot = void 0;
    }
    notifyHeaderListeners() {
      for (const e of [...this.headerListeners]) e();
    }
  };
function ARS(e) {
  e !== void 0 && (Zzt(e.fullConversationHeadersOnly), Tha(e.generatingBubbleIds), e.status, e.cloudAwaitingTurnStart, e.subagentInfo);
}
function Iqn(e, t, n = "effect") {
  return kD(i => {
    let r = !1;
    return (n === "computed" ? rcs : sn)(() => {
      if (e(), r) {
        yr(t);
        return;
      }
      r = !0;
    }), en(i);
  });
}
var RRS = {
  now: () => Date.now(),
  schedule: (e, t) => {
    const n = new sc(e, t);
    return n.schedule(), n;
  }
};
function MRS(e, t = RRS) {
  let n = !1,
    i = Number.NEGATIVE_INFINITY,
    r;
  const s = () => {
    r = void 0, !n && (i = t.now(), e());
  };
  return {
    notify: () => {
      if (n) return;
      const o = t.now(),
        a = o - i;
      if (a >= mpm && r === void 0) {
        i = o, e();
        return;
      }
      r === void 0 && (r = t.schedule(s, Math.max(mpm - a, 0)));
    },
    dispose: () => {
      n = !0, r?.dispose(), r = void 0;
    }
  };
}
function Tha(e) {
  return [...(e ?? [])];
}
gn(), Lr(), I(), ti(), ho();
function DRS(e) {
  const t = xr(),
    n = t.workbenchEnvironmentService.isGlass === !0;
  return He(() => ({
    commandService: t.commandService,
    instantiationService: t.instantiationService,
    artifactAgentId: e.artifactAgentId(),
    artifactCacheService: t.artifactCacheService,
    clipboardService: t.clipboardService,
    fileDialogService: t.fileDialogService,
    fileService: t.fileService,
    openerService: t.openerService,
    analyticsService: t.analyticsService,
    keybindingService: t.keybindingService,
    notificationService: t.notificationService,
    storageService: t.storageService,
    targetWindow: t.window,
    websiteUrl: t.cursorCredsService.getWebsiteUrl(),
    isGlass: n,
    agentReference: e.agentReference(),
    resolveClickedFile: e.toolRuntime().resolveClickedFile
  }));
}
function PRS() {
  var e = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    t = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (c) {
          return Promise.reject(c);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e: t,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var l = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(l).then(a, c);
          } else o |= 1;
        } catch (u) {
          return c(u);
        }
        if (o === 1) return s !== t ? Promise.reject(s) : Promise.resolve();
        if (s !== t) throw s;
      }
      function c(l) {
        return s = s !== t ? new e(l, s) : l, a();
      }
      return a();
    }
  };
}
var NCr = "glass",
  LRS = Y__(),
  NRS = "glass.feedback-submitted",
  gpm = 5e3;
function ORS(e) {
  if (e.kind === "turnActions") return {
    humanBubbleId: e.humanBubbleId,
    finalBubbleId: e.finalBubbleId,
    turnBubbleIds: e.turnBubbleIds,
    isLastTurn: e.isLastTurn
  };
  if (e.kind === "assistantMarkdown" && e.messageActions !== void 0) {
    const t = e.messageActions;
    return {
      humanBubbleId: t.humanBubbleId,
      finalBubbleId: t.finalBubbleId,
      turnBubbleIds: t.turnBubbleIds,
      isLastTurn: t.isLastTurn && t.isLatestMessage === !0
    };
  }
}