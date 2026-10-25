function obv({
  header: t,
  isStreaming: e,
  assistantVoice: n = "markdown"
}) {
  if (t.type === qr.HUMAN) {
    const h = JPe(t);
    if (dPe(h)) {
      if (t.grouping?.simulatedMessageMetadataSuppressUIDisplay === !0) return [];
      const f = Kjr(t.grouping?.backgroundTaskCompletionKind),
        g = t.grouping?.simulatedMessageMetadataTitle;
      return Y5e([{
        kind: "notification",
        sourceId: t.bubbleId,
        action: "Finished",
        ...(g !== void 0 ? {
          title: g
        } : {}),
        taskKind: f,
        navigable: GAa(f)
      }]);
    }
    if (t.grouping?.isSimulatedMsg === !0 && t.grouping?.isRenderable === !1 || QRn(h)) return Y5e([{
      kind: "human",
      sourceId: t.bubbleId,
      message: {
        text: ""
      },
      hidden: !0
    }]);
    const p = Sww(t);
    return Y5e([{
      kind: "human",
      sourceId: t.bubbleId,
      message: Tww(t),
      ...(t.grouping?.isSteer === !0 ? {
        steer: !0
      } : {}),
      ...(p === void 0 ? {} : {
        subscriptionEvent: p
      })
    }]);
  }
  const i = t.grouping;
  if (!i?.isRenderable) return [];
  if (i.capabilityType === lo.SUMMARIZATION) return Y5e([{
    kind: "assistant",
    sourceId: t.bubbleId,
    isStreaming: e,
    summarization: i.summarizationAborted === !0 ? "aborted" : "completed"
  }]);
  const r = i.toolFormerTool ?? (i.capabilityType === lo.TOOL_FORMER || i.isToolGroupable === !0 || i.toolCallId !== void 0 ? St.UNSPECIFIED : void 0),
    s = i.hasSentMessage === !0 ? {
      markdown: "",
      ...(t.contentHeightHint === void 0 ? {} : {
        reservedMinHeight: t.contentHeightHint
      })
    } : void 0,
    o = r !== void 0 ? vRs(xFi({
      bubbleId: t.bubbleId,
      tool: r,
      reason: "converted-placeholder",
      isStreaming: e,
      toolCallId: i.toolCallId,
      standaloneInTurn: i.repliesToMainBot === !0,
      summary: {
        toolCallCase: i.toolCallCase,
        path: i.toolDisplayPath,
        mcpProviderIdentifier: i.mcpProviderIdentifier,
        mcpToolName: i.mcpToolName,
        mcpName: i.mcpName,
        editLinesAdded: i.editLinesAdded,
        editLinesRemoved: i.editLinesRemoved,
        editIsNewFile: i.editIsNewFile,
        progressStep: i.progressStep
      }
    })) : void 0,
    a = i.hasThinking || i.capabilityType === lo.THINKING,
    l = i.thinkingDurationMs,
    c = a ? {
      text: "",
      ...(l === void 0 ? {} : {
        durationMs: l
      })
    } : void 0,
    u = i.hasText ? {
      text: "",
      ...(t.contentHeightHint === void 0 ? {} : {
        reservedMinHeight: t.contentHeightHint
      })
    } : void 0,
    d = vRs(xFi({
      bubbleId: t.bubbleId,
      tool: St.UNSPECIFIED,
      reason: "converted-placeholder",
      isStreaming: e
    }));
  return Y5e([{
    kind: "assistant",
    sourceId: t.bubbleId,
    isStreaming: e,
    ...(s === void 0 ? {} : {
      sentMessage: s
    }),
    ...(o === void 0 ? {} : {
      tool: o
    }),
    ...(c === void 0 ? {} : {
      thinking: c
    }),
    ...(u === void 0 ? {} : {
      markdown: u
    }),
    ...(i.hasServiceStatus ? {
      serviceStatus: !0
    } : {}),
    placeholder: d
  }], {
    assistantVoice: n
  });
}
function abv({
  bubbleId: t,
  bubble: e,
  editToolCallDisplay: n,
  isStreaming: i,
  getApprovalLiveness: r,
  getSubagentPendingApproval: s,
  assistantVoice: o = "markdown",
  projectAgentToolRows: a = !1
}) {
  if (e.type === qr.HUMAN) {
    if (dPe(e)) {
      if (e.simulatedMessageMetadata?.suppressUIDisplay === !0) return [];
      const k = Kjr(Ats(e)),
        w = Qzm(e);
      return Y5e([{
        kind: "notification",
        sourceId: t,
        action: Fwk(e),
        ...(w !== void 0 ? {
          title: w
        } : {}),
        taskKind: k,
        navigable: Owk(e)
      }]);
    }
    return Eww(e) || QRn(e) ? Y5e([{
      kind: "human",
      sourceId: t,
      message: {
        text: ""
      },
      hidden: !0
    }]) : Y5e([{
      kind: "human",
      sourceId: t,
      message: Iww(e),
      ...(Dts(e) ? {
        steer: !0
      } : {})
    }]);
  }
  if (e.capabilityType === lo.SUMMARIZATION) return Y5e([{
    kind: "assistant",
    sourceId: t,
    isStreaming: i,
    summarization: e.summarizationAborted === !0 ? "aborted" : "completed"
  }]);
  const l = cTt(e.toolFormerData) ?? JCi(e.toolFormerData),
    c = Aww({
      bubbleId: t,
      bubble: e,
      editToolCallDisplay: n,
      isStreaming: i,
      startedAtMs: NRf(e),
      getApprovalLiveness: r,
      getSubagentPendingApproval: s,
      projectAgentToolRows: a
    }),
    u = c === void 0 ? void 0 : vRs(c),
    d = e.thinking?.text ?? "",
    h = d.length > 0 || e.capabilityType === lo.THINKING ? {
      text: d,
      ...(e.thinkingDurationMs === void 0 ? {} : {
        durationMs: e.thinkingDurationMs
      })
    } : void 0,
    p = wts(e.text ?? e.richText ?? ""),
    g = p.trim() ? {
      text: p
    } : void 0,
    _ = u !== void 0 || h !== void 0 || g !== void 0 || !!e.serviceStatusUpdate,
    b = !_ && e.isPlaceholder ? vRs(xFi({
      bubbleId: t,
      tool: St.UNSPECIFIED,
      reason: "converted-placeholder",
      isStreaming: i
    })) : void 0,
    y = !_ && b === void 0 && e.isPlaceholder !== !0 && e.failedToLoad === !0 ? {
      text: "",
      loadFailed: !0
    } : void 0,
    S = vvp(e.thinkingStyle === void 0 ? void 0 : ztt[e.thinkingStyle]);
  return Y5e([{
    kind: "assistant",
    sourceId: t,
    isStreaming: i,
    ...(l === void 0 ? {} : {
      sentMessage: {
        markdown: l.message
      }
    }),
    ...(u === void 0 ? {} : {
      tool: u
    }),
    ...(S === void 0 ? {} : {
      thinkingStyle: S
    }),
    ...(h === void 0 ? {} : {
      thinking: h
    }),
    ...(g === void 0 ? y === void 0 ? {} : {
      markdown: y
    } : {
      markdown: g
    }),
    ...(e.serviceStatusUpdate ? {
      serviceStatus: !0
    } : {}),
    ...(b === void 0 ? {} : {
      placeholder: b
    })
  }], {
    assistantVoice: o
  });
}
function Tww(t) {
  return {
    text: t.grouping?.hasContextualGitActionRichText === !0 ? t.grouping.textPreview ?? "" : "",
    ...(t.grouping?.hasEventNotification === !0 || t.grouping?.simulatedMsgReason === Ou.SUBSCRIPTION ? {
      eventNotification: !0
    } : {})
  };
}
function Eww(t) {
  if (t.isSimulatedMsg !== !0 || (t.text ?? "").trim().length > 0 || (t.richText ?? "").trim().length > 0) return !1;
  const e = t.context;
  return !((e?.selectedImages?.length ?? 0) > 0 || (e?.selectedVideos?.length ?? 0) > 0 || (e?.terminalSelections?.length ?? 0) > 0);
}
function Iww(t) {
  const e = t.text ?? "",
    n = t.richText?.trim() ? t.richText : void 0,
    i = xww(t);
  return {
    text: e,
    ...(n ? {
      richText: n
    } : {}),
    ...(i ? {
      fallback: i
    } : {}),
    ...(t.eventNotification !== void 0 || t.simulatedMsgReason === Ou.SUBSCRIPTION ? {
      eventNotification: !0
    } : {})
  };
}
function xww(t) {
  if ((t.text ?? "").length > Bki) return {
    kind: "tooLong"
  };
  if ((t.text ?? "").trim() || t.richText?.trim()) return;
  const e = t.context?.selectedImages?.length ?? 0;
  if (e > 0) return {
    kind: "images",
    count: e
  };
  const n = t.context?.selectedVideos?.length ?? 0;
  if (n > 0) return {
    kind: "videos",
    count: n
  };
  const i = t.context?.terminalSelections?.length ?? 0;
  return i > 0 ? {
    kind: "terminalSelections",
    count: i
  } : {
    kind: "empty"
  };
}
function Aww({
  bubbleId: t,
  bubble: e,
  editToolCallDisplay: n,
  isStreaming: i,
  startedAtMs: r,
  getApprovalLiveness: s,
  getSubagentPendingApproval: o,
  projectAgentToolRows: a
}) {
  if (e.capabilityType !== lo.TOOL_FORMER || !e.toolFormerData) return;
  const l = e.toolFormerData,
    c = Qmv(l),
    u = gww(l.tool, c !== null);
  if (l.tool === St.UNSPECIFIED && u.kind !== "rendered" && (l.name === void 0 || l.name.length === 0)) return;
  const d = l.tool === St.ASK_QUESTION ? l.additionalData?.status : void 0,
    h = l.tool === St.RUN_TERMINAL_COMMAND_V2 && (l.additionalData?.backgrounded === !0 || l.result?.backgroundShellId !== void 0 && l.result.isRunningInBackground !== !1),
    p = !(l.tool === St.TASK_V2 && axi(l) || h) && (i || l.status === "loading");
  if (!c) return xFi({
    bubbleId: t,
    tool: l.tool,
    toolName: l.name,
    reason: u.kind === "rendered" ? "not-converted" : u.reason,
    isStreaming: p,
    toolCallId: l.toolCallId,
    hasError: l.status === "error"
  });
  if (u.kind !== "rendered") return xFi({
    bubbleId: t,
    tool: l.tool,
    toolName: l.name,
    reason: u.reason,
    isStreaming: p,
    toolCallId: l.toolCallId,
    hasError: l.status === "error"
  });
  const f = l.additionalData,
    g = s ? S0w(_0w({
      tool: l.tool,
      additionalData: f,
      userDecision: l.userDecision,
      toolCallId: l.toolCallId ?? t,
      getLiveness: s
    })) : void 0,
    _ = s ? dww(l.tool, f) : void 0,
    b = s ? hww(l.tool, f) : void 0,
    y = Rww(l),
    S = l.tool === St.COMPUTER_USE ? l : void 0,
    k = S === void 0 ? void 0 : S.result?.result ?? (c.tool.case === "computerUseToolCall" ? c.tool.value.result?.result : void 0),
    w = k?.case === "error",
    T = l.toolCallId ?? t,
    I = d === "submitted" || d === "cancelled" ? d : void 0,
    A = l.status === "error" || w,
    P = a ? l.name === "create_agent" ? "createAgentToolCall" : l.name === "send_to_agent" ? "sendToAgentToolCall" : void 0 : void 0,
    M = l.tool === St.TASK_V2 && p ? o?.(l) : void 0,
    N = DAs(c, {
      callId: T,
      legacyError: A,
      ...(k?.case !== void 0 ? {
        authoritativeResultCase: k.case
      } : {}),
      ...(r !== void 0 ? {
        startedAtMs: r
      } : {}),
      ...(I !== void 0 ? {
        askQuestionUiStatus: I
      } : {}),
      ...(P !== void 0 ? {
        agentTool: P
      } : {}),
      ...(M !== void 0 ? {
        subagentPendingApproval: M
      } : {})
    }),
    O = c.tool.case === "sendToAgentToolCall" && Ozm(c.tool.value);
  return {
    kind: "activity",
    id: `${t}:tool:${l.toolCallId ?? l.tool}`,
    sourceIds: [t],
    ...(O ? {
      standaloneInTurn: !0
    } : {}),
    lane: rbv(l.tool),
    isStreaming: p,
    ...(b !== void 0 ? {
      composerApprovalGuardSetting: b
    } : {}),
    step: {
      type: "tool-call",
      callId: T,
      toolCallVm: N,
      status: p ? "generating" : "none",
      error: nGe(N) || void 0,
      ...(g !== void 0 ? {
        approval: g
      } : {}),
      ...(_ !== void 0 ? {
        approvalReason: _
      } : {}),
      ...(r !== void 0 ? {
        startedAtMs: r
      } : {}),
      ...(n !== void 0 ? {
        editToolCallDisplay: n
      } : {}),
      ...(y !== void 0 ? {
        mcpToolDisplay: y
      } : {})
    }
  };
}
function Rww(t) {
  if (t.tool !== St.MCP) return;
  const e = t.params?.tools?.[0]?.transcriptDisplay;
  if (e) return {
    loading: e.loading,
    success: e.success,
    error: e.error
  };
}
function xFi({
  bubbleId: t,
  tool: e,
  toolName: n,
  reason: i,
  isStreaming: r,
  toolCallId: s,
  hasError: o,
  summary: a,
  standaloneInTurn: l
}) {
  const c = vww(e),
    u = fww(e);
  return {
    kind: "toolPlaceholder",
    id: `${t}:tool:${s ?? e}`,
    sourceIds: [t],
    ...(l === !0 ? {
      standaloneInTurn: !0
    } : {}),
    lane: rbv(e),
    label: c,
    ...(_ww(e) ? {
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
var bXl,
  yXl = L({
    "composerTranscriptEntries.js"() {
      "use strict";

      E(), Rt(), ju(), Su(), og(), Lu(), Tts(), Vg(), Bg(), e7(), QCi(), hbe(), YCi(), HZa(), rle(), vFi(), LAs(), hRs(), mww(), bww(), hlt(), bXl = new WeakMap();
    }
  });
function Pww(t) {
  t !== void 0 && (ZRn(t.fullConversationHeadersOnly), SXl(t.generatingBubbleIds), t.status, t.cloudAwaitingTurnStart, t.subagentInfo);
}
function AFi(t, e, n = "effect") {
  return Mx(i => {
    let r = !1;
    return (n === "computed" ? xFo : jn)(() => {
      if (t(), r) {
        ws(e);
        return;
      }
      r = !0;
    }), On(i);
  });
}
function Mww(t, e = cbv) {
  let n = !1,
    i = Number.NEGATIVE_INFINITY,
    r;
  const s = () => {
    r = void 0, !n && (i = e.now(), t());
  };
  return {
    notify: () => {
      if (n) return;
      const o = e.now(),
        a = o - i;
      if (a >= kXl && r === void 0) {
        i = o, t();
        return;
      }
      r === void 0 && (r = e.schedule(s, Math.max(kXl - a, 0)));
    },
    dispose: () => {
      n = !0, r?.dispose(), r = void 0;
    }
  };
}
function SXl(t) {
  return [...(t ?? [])];
}
var kXl,
  lbv,
  cbv,
  Dww = L({
    "solidComposerTranscriptSource.js"() {
      "use strict";

      E(), _i(), D1(), Ve(), Xn(), TYt(), vFi(), e7(), sww(), hRs(), lww(), yXl(), R8l(), dLn(), hlt(), kXl = 100, lbv = class extends at {
        constructor(t, e, n, i = () => "off", r = () => !1, s) {
          super(), this.composerHandle = t, this.composerDataService = e, this.storageService = n, this.getSendMessageNormalizationMode = i, this.getProjectAgentToolRows = r, this.aiServerConfigService = s, this.headersRevision = 0, this.lastProjectedByBubbleId = new Map(), this.headerListeners = new Set(), this.bubbleListeners = new Map(), this.waveBubbleEntriesCache = new Map(), this.waveBubbleEntriesCacheClearScheduled = !1, this.editDisplayCache = new Map(), this.editDisplayCacheKeysByBubble = new Map(), this.pendingEditDisplayHydration = new Set(), this.conversationStateListeners = new Set(), this.conversationStateSubscription = this._register(new ei()), this.composerId = t.composerId, this.sourceId = `solid:${t.composerId}`, this._register(On(() => {
            this.conversationStateSubscription.clear(), this.conversationStateListeners.clear();
          })), this._register(AFi(() => {
            Pww(this.getComposerDataForReactiveTracking());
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
          const t = this.getComposerDataForReactiveTracking();
          return {
            composer: t,
            conversationMap: t?.conversationMap
          };
        }
        isBubbleGenerating(t) {
          return this.isBubbleGeneratingSelector === void 0 && (this.isBubbleGeneratingSelector = Mx(e => (this.disposeBubbleGeneratingSelector = e, Wse(() => SXl(this.getComposerDataForReactiveTracking()?.generatingBubbleIds), (n, i) => i.includes(n))))), this.isBubbleGeneratingSelector(t);
        }
        subscribeHeaders(t) {
          if (this._store.isDisposed) return at.None;
          this.headerListeners.add(t);
          const e = AFi(() => {
            this.getPendingToolCallIds();
          }, () => {
            this.invalidateHeadersSnapshot(), t();
          }, "computed");
          return On(() => {
            this.headerListeners.delete(t), e.dispose();
          });
        }
        subscribeBubble(t, e) {
          return this.subscribeBubbles([t], e);
        }
        subscribeBubbleInvalidations(t, e) {
          if (this._store.isDisposed) return at.None;
          const n = this.subscribeConversationState(() => {});
          for (const i of t) {
            let r = this.bubbleListeners.get(i);
            r || (r = new Set(), this.bubbleListeners.set(i, r)), r.add(e);
          }
          return On(() => {
            for (const i of t) {
              const r = this.bubbleListeners.get(i);
              r && (r.delete(e), r.size === 0 && this.bubbleListeners.delete(i));
            }
            n.dispose();
          });
        }
        subscribeBubbles(t, e) {
          if (this._store.isDisposed) return at.None;
          const n = Mww(e),
            i = this.subscribeBubbleInvalidations(t, n.notify),
            r = () => {
              for (const l of t) {
                const c = this.composerDataService.getComposerBubble(this.composerHandle, l);
                c !== void 0 && this.buildAndCacheBubbleEntries(l, c, this.isBubbleGenerating(l), this.readAssistantVoice());
              }
            };
          let s = AFi(r, n.notify),
            o = ws(() => this.readTrackedConversation());
          const a = this.subscribeConversationState(() => {
            const l = ws(() => this.readTrackedConversation());
            (l.composer !== o.composer || l.conversationMap !== o.conversationMap) && (o = l, s.dispose(), s = AFi(r, n.notify)), n.notify();
          });
          return On(() => {
            x1(s, a, n, i);
          });
        }
        subscribeConversationState(t) {
          return this._store.isDisposed ? at.None : (this.conversationStateListeners.add(t), this.conversationStateSubscription.value === void 0 && (this.conversationStateSubscription.value = AFi(() => {
            this.observedNormalizationMode = this.getSendMessageNormalizationMode();
            const e = this.getComposerDataForReactiveTracking();
            e !== void 0 && (e.fullConversationHeadersOnly, e.conversationMap);
          }, () => {
            const e = this.observedNormalizationMode;
            if (e !== this.deliveredNormalizationMode) {
              this.deliveredNormalizationMode = e;
              for (const n of [...this.bubbleListeners.keys()]) this.notifyBubbleListeners(n);
            }
            for (const n of [...this.conversationStateListeners]) n();
          }), this.deliveredNormalizationMode = this.observedNormalizationMode), On(() => {
            this.conversationStateListeners.delete(t) && this.conversationStateListeners.size === 0 && this.conversationStateSubscription.clear();
          }));
        }
        getHeadersSnapshot() {
          if (this.cachedHeadersSnapshot?.revision === this.headersRevision) return this.cachedHeadersSnapshot;
          const t = this.composerDataService.getComposerData(this.composerHandle);
          if (!t) return this.lastProjectedByBubbleId = new Map(), this.cachedHeadersSnapshot = {
            status: "loading",
            composerId: this.composerId,
            headers: [],
            generatingBubbleIds: [],
            isGenerating: !1,
            revision: this.headersRevision
          }, this.cachedHeadersSnapshot;
          const e = this.lastProjectedByBubbleId,
            n = new Map();
          _Ke.headerSnapshotBuilds += 1;
          const i = NKt(t).map(o => {
              const a = oww(Jc(o), e.get(o.bubbleId));
              return n.set(o.bubbleId, a), a;
            }),
            r = SXl(PRf(t)),
            s = this.composerDataService.isComposerGeneratingForDisplay(this.composerHandle, t.status === "generating");
          return this.lastProjectedByBubbleId = n, this.cachedHeadersSnapshot = {
            status: "ready",
            composerId: this.composerId,
            headers: i,
            generatingBubbleIds: r,
            isGenerating: s,
            revision: this.headersRevision
          }, this.cachedHeadersSnapshot;
        }
        classifyBubble(t) {
          const e = this.composerDataService.getComposerData(this.composerHandle);
          if (!e) return {
            status: "loading",
            bubbleId: t
          };
          let n = this.cachedConversationMapRef;
          if (n === void 0 || n.composer !== e || n.rawComposer.conversationMap !== n.rawMap) {
            const r = Jc(e);
            n = {
              composer: e,
              rawComposer: r,
              rawMap: r.conversationMap,
              map: ws(() => e.conversationMap)
            }, this.cachedConversationMapRef = n;
          }
          const i = n.map[t];
          return i ? {
            status: "loaded",
            bubbleId: t,
            bubble: i,
            composer: e
          } : {
            status: ws(() => this.getHeaderBubbleIdSet(e.fullConversationHeadersOnly).has(t)) ? "unloaded" : "missing",
            bubbleId: t
          };
        }
        getBubbleLoadState(t) {
          const e = this.classifyBubble(t);
          return e.status !== "loaded" ? {
            status: e.status,
            bubbleId: t
          } : {
            status: "loaded",
            bubbleId: t,
            composerMessage: e.bubble
          };
        }
        getBubbleSnapshot(t) {
          const e = this.classifyBubble(t);
          return e.status !== "loaded" ? {
            status: e.status,
            bubbleId: t
          } : {
            status: "loaded",
            bubbleId: t,
            composerMessage: e.bubble,
            entries: this.getBubbleEntriesForSnapshot(t, e.bubble, this.isBubbleGenerating(t))
          };
        }
        getBubbleEntriesForSnapshot(t, e, n) {
          const i = this.readAssistantVoice(),
            r = this.waveBubbleEntriesCache.get(t);
          return r !== void 0 && r.bubble === e && r.isStreaming === n && r.assistantVoice === i ? r.entries : this.buildAndCacheBubbleEntries(t, e, n, i);
        }
        readAssistantVoice() {
          return f2f(ws(() => this.getSendMessageNormalizationMode()));
        }
        buildAndCacheBubbleEntries(t, e, n, i) {
          const r = this.createBubbleEntries(t, e, n, i);
          return this.waveBubbleEntriesCache.set(t, {
            bubble: e,
            isStreaming: n,
            assistantVoice: i,
            entries: r
          }), this.waveBubbleEntriesCacheClearScheduled || (this.waveBubbleEntriesCacheClearScheduled = !0, queueMicrotask(() => {
            this.waveBubbleEntriesCacheClearScheduled = !1, this.waveBubbleEntriesCache.clear();
          })), r;
        }
        createBubbleEntries(t, e, n, i) {
          return abv({
            bubbleId: t,
            bubble: e,
            editToolCallDisplay: this.getCachedEditToolCallDisplay(t, e),
            isStreaming: n,
            assistantVoice: i,
            projectAgentToolRows: ws(() => this.getProjectAgentToolRows()),
            getApprovalLiveness: () => v0w(this.composerHandle, this.composerDataService),
            getSubagentPendingApproval: r => this.getSubagentPendingApproval(t, r)
          });
        }
        getSubagentPendingApproval(t, e) {
          if (this.aiServerConfigService !== void 0) return sc0({
            parentHandle: this.composerHandle,
            taskBubbleId: t,
            task: e,
            services: {
              composerDataService: this.composerDataService,
              aiServerConfigService: this.aiServerConfigService
            }
          });
        }
        getHeaderBubbleIdSet(t) {
          const e = this.cachedHeaderBubbleIds;
          if (e && e.headers === t && e.length === t.length) return e.ids;
          const n = new Set();
          for (const i of t) n.add(i.bubbleId);
          return this.cachedHeaderBubbleIds = {
            headers: t,
            length: t.length,
            ids: n
          }, n;
        }
        getHeaderEntries(t, e, n = !1) {
          return yww({
            headers: t,
            generatingBubbleIds: e,
            isConversationGenerating: n,
            sendMessageNormalizationMode: this.getSendMessageNormalizationMode()
          });
        }
        getActiveToolBubbleIds() {
          return this.activeToolBubbleIdsMemo === void 0 && (this.activeToolBubbleIdsMemo = Mx(t => (this.disposeActiveToolBubbleIdsMemo = t, vt(() => this.collectActiveToolBubbleIds())))), this.activeToolBubbleIdsMemo();
        }
        collectActiveToolBubbleIds() {
          const t = this.getComposerDataForReactiveTracking();
          if (!t) return [];
          const e = ws(() => Jc(t.conversationMap));
          return rww({
            headers: t.fullConversationHeadersOnly,
            pendingToolCallIds: this.getPendingToolCallIds(),
            getToolData: n => t.conversationMap[n]?.toolFormerData,
            getToolDataUntracked: n => e[n]?.toolFormerData
          });
        }
        getPendingToolCallIds() {
          return new Set(this.composerDataService.getPendingUserDecisionGroup(this.composerHandle).map(t => t.toolCallId));
        }
        async loadBubbles(t) {
          await this.composerDataService.ensureBubbleBodies(this.composerHandle, t);
        }
        async backfillHeaderMetadata(t) {
          if (t.length === 0) return;
          await this.composerDataService.backfillHeaderMetadataFromStorage(this.composerHandle, t), this.invalidateHeadersSnapshot();
          const e = t.filter(s => {
            const o = this.getHeadersSnapshot().headers.find(a => a.bubbleId === s)?.grouping;
            return Rzg(o);
          });
          if (e.length === 0) {
            this.notifyHeaderListeners();
            return;
          }
          const n = new Set(),
            i = this.composerDataService.getComposerData(this.composerHandle);
          if (i) for (const s of e) {
            const o = i.conversationMap[s];
            o !== void 0 && o.isPlaceholder !== !0 && n.add(s);
          }
          await this.composerDataService.ensureBubbleBodies(this.composerHandle, e);
          const r = e.filter(s => !n.has(s));
          r.length > 0 && this.evictBubbles(r), this.invalidateHeadersSnapshot(), this.notifyHeaderListeners();
        }
        evictBubbles(t) {
          const e = t.filter(i => this.bubbleHasFullBody(i));
          this.composerDataService.unloadBubblesByIds(this.composerHandle, [...t]);
          const n = e.filter(i => !this.bubbleHasFullBody(i));
          n.length > 0 && this.releaseEditDisplayCacheForBubbles(n);
        }
        bubbleHasFullBody(t) {
          const e = this.composerDataService.getComposerBubble(this.composerHandle, t);
          return e !== void 0 && e.isPlaceholder !== !0;
        }
        getCachedEditToolCallDisplay(t, e) {
          if (!e.toolFormerData) return;
          const n = e.toolFormerData,
            i = RKl(n);
          if (!i) return;
          const r = [n.toolCallId ?? t, i.beforeContentId ?? "", i.afterContentId ?? "", i.precomputedDiff === void 0 ? "" : "diff", i.isNewFile === void 0 ? "" : `new-${i.isNewFile}`].join(":"),
            s = this.editDisplayCache.get(r);
          if (s) return s;
          if (!i.beforeContentId && !i.afterContentId) {
            if (i.precomputedDiff === void 0 && i.isNewFile === void 0) return;
            const o = {
              precomputedDiff: i.precomputedDiff,
              isNewFile: i.isNewFile
            };
            return this.editDisplayCache.set(r, o), this.retainEditDisplayCacheKey(t, r), o;
          }
          return !this.storageService || this.pendingEditDisplayHydration.has(r) ? i.precomputedDiff !== void 0 || i.isNewFile !== void 0 ? {
            precomputedDiff: i.precomputedDiff,
            isNewFile: i.isNewFile
          } : void 0 : (this.pendingEditDisplayHydration.add(r), this.retainEditDisplayCacheKey(t, r), C_w(i, this.storageService).then(o => {
            this.pendingEditDisplayHydration.delete(r), this.editDisplayCacheKeysByBubble.get(t)?.has(r) === !0 && (this.editDisplayCache.set(r, o), this.notifyBubbleListeners(t));
          }, () => {
            this.pendingEditDisplayHydration.delete(r);
          }), i.precomputedDiff !== void 0 || i.isNewFile !== void 0 ? {
            precomputedDiff: i.precomputedDiff,
            isNewFile: i.isNewFile
          } : void 0);
        }
        retainEditDisplayCacheKey(t, e) {
          let n = this.editDisplayCacheKeysByBubble.get(t);
          n === void 0 && (n = new Set(), this.editDisplayCacheKeysByBubble.set(t, n)), n.add(e);
        }
        releaseEditDisplayCacheForBubbles(t) {
          for (const e of t) {
            const n = this.editDisplayCacheKeysByBubble.get(e);
            if (n !== void 0) {
              this.editDisplayCacheKeysByBubble.delete(e);
              for (const i of n) this.editDisplayCache.delete(i);
            }
          }
        }
        notifyBubbleListeners(t) {
          const e = this.bubbleListeners.get(t);
          if (e) for (const n of e) n();
        }
        invalidateHeadersSnapshot() {
          this.headersRevision += 1, this.cachedHeadersSnapshot = void 0;
        }
        notifyHeaderListeners() {
          for (const t of [...this.headerListeners]) t();
        }
      }, cbv = {
        now: () => Date.now(),
        schedule: (t, e) => {
          const n = new Wu(t, e);
          return n.schedule(), n;
        }
      };
    }
  });
function Nww(t) {
  const e = as(),
    n = e.workbenchEnvironmentService.isGlass === !0;
  return vt(() => ({
    commandService: e.commandService,
    instantiationService: e.instantiationService,
    artifactAgentId: t.artifactAgentId(),
    artifactCacheService: e.artifactCacheService,
    clipboardService: e.clipboardService,
    fileDialogService: e.fileDialogService,
    fileService: e.fileService,
    openerService: e.openerService,
    analyticsService: e.analyticsService,
    keybindingService: e.keybindingService,
    notificationService: e.notificationService,
    storageService: e.storageService,
    targetWindow: e.window,
    websiteUrl: e.cursorCredsService.getWebsiteUrl(),
    isGlass: n,
    agentReference: t.agentReference(),
    resolveClickedFile: t.toolRuntime().resolveClickedFile
  }));
}
var Lww = L({
  "useComposerReactTranscriptUiContextMenuDeps.js"() {
    "use strict";

    E(), _i(), Vo();
  }
});
import { createElement as ubv } from "./react-runtime/react/esm-index-production.js";
function Oww() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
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
        } catch (l) {
          return Promise.reject(l);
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
    e,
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
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function Fww(t) {
  if (t.kind === "turnActions") return {
    humanBubbleId: t.humanBubbleId,
    finalBubbleId: t.finalBubbleId,
    turnBubbleIds: t.turnBubbleIds,
    isLastTurn: t.isLastTurn
  };
  if (t.kind === "assistantMarkdown" && t.messageActions !== void 0) {
    const e = t.messageActions;
    return {
      humanBubbleId: e.humanBubbleId,
      finalBubbleId: e.finalBubbleId,
      turnBubbleIds: e.turnBubbleIds,
      isLastTurn: e.isLastTurn && e.isLatestMessage === !0
    };
  }
}