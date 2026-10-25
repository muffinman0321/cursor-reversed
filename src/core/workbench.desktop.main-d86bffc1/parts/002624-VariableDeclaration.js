var xAS = "web-search",
  AAS = {
    [ct.RUN_TERMINAL_COMMAND_V2]: {
      kind: "shell",
      usesAdditionalStatus: !0,
      usesReviewModel: !0
    },
    [ct.MCP]: {
      kind: "mcp",
      usesAdditionalStatus: !0,
      usesReviewModel: !0
    },
    [ct.WEB_FETCH]: {
      kind: "webFetch",
      usesAdditionalStatus: !1,
      usesReviewModel: !0
    },
    [ct.WEB_SEARCH]: {
      kind: "webSearch",
      usesAdditionalStatus: !1,
      usesReviewModel: !1
    },
    [ct.EDIT_FILE_V2]: {
      kind: "edit",
      usesAdditionalStatus: !1,
      usesReviewModel: !0
    },
    [ct.READ_FILE]: {
      kind: "read",
      usesAdditionalStatus: !1,
      usesReviewModel: !1
    },
    [ct.READ_FILE_V2]: {
      kind: "read",
      usesAdditionalStatus: !1,
      usesReviewModel: !1
    },
    [ct.DELETE_FILE]: {
      kind: "delete",
      usesAdditionalStatus: !1,
      usesReviewModel: !1
    }
  };
function yha(e) {
  return AAS[e];
}
var RAS = {
  isRunningCapabilities: !1,
  pendingDecisionToolCallIds: new Set(),
  isSubagentProxy: !1
};
function MAS(e, t) {
  return e ? {
    isRunningCapabilities: t.isRunningCapabilities(e),
    pendingDecisionToolCallIds: new Set(t.getPendingUserDecisionGroup(e).map(n => n.toolCallId)),
    isSubagentProxy: e.data.subagentInfo !== void 0
  } : RAS;
}
var wtn = {
  state: "none"
};
function DAS(e) {
  const t = yha(e.tool);
  if (t === void 0) return wtn;
  const n = Sha(e.additionalData?.status);
  if (t.usesAdditionalStatus) {
    if (n === "skipped" || n === "rejected" || n === "cancelled") return {
      state: "display",
      approval: {
        status: n
      }
    };
    if (n === "success" || n === "error") return wtn;
  }
  if (!t.usesReviewModel) return PAS(t, e);
  const i = e.additionalData?.reviewData;
  return Sha(i?.status) !== Sha(pg.REQUESTED) ? wtn : e.userDecision !== void 0 ? e.userDecision === "rejected" ? {
    state: "display",
    approval: {
      status: "rejected"
    }
  } : wtn : LAS(t, n, e) ? {
    state: "display",
    approval: {
      status: "pending",
      ...tpm(t.kind, i)
    }
  } : {
    state: "display",
    approval: {
      status: "skipped"
    }
  };
}
function PAS(e, t) {
  if (t.userDecision === "rejected") return {
    state: "display",
    approval: {
      status: "rejected"
    }
  };
  if (t.userDecision === "accepted") return wtn;
  if (t.getLiveness().pendingDecisionToolCallIds.has(t.toolCallId)) {
    const n = tpm(e.kind, void 0);
    return {
      state: "display",
      approval: n.allowlistCandidates ? {
        status: "pending",
        ...n
      } : {
        status: "pending"
      }
    };
  }
  return wtn;
}
function LAS(e, t, n) {
  const i = n.getLiveness();
  return i.isRunningCapabilities || i.pendingDecisionToolCallIds.has(n.toolCallId) ? !0 : i.isSubagentProxy ? e.usesAdditionalStatus ? n.additionalData?.status === "pending" : !0 : !1;
}
function tpm(e, t) {
  switch (e) {
    case "shell":
      return {
        allowlistCandidates: t?.candidatesForAllowlist?.filter(i => typeof i == "string")?.map(i => ({
          id: i,
          label: i
        })),
        suggestedAllowlistEntryIds: t?.hasClassifierSuggestions ? [...(t.defaultAllowlistOptionIds ?? [])] : void 0
      };
    case "mcp":
      return {
        allowlistCandidates: t?.candidatesForAllowlist?.filter(i => typeof i == "object" && i !== null)?.flatMap(i => {
          const r = d2o(i.server ?? "*", i.tool);
          if (r === null) return [];
          const s = i.server ? `${i.tool} (${i.server})` : i.tool;
          return [{
            id: r,
            label: s
          }];
        }),
        suggestedAllowlistEntryIds: void 0
      };
    case "webSearch":
      return {
        allowlistCandidates: [{
          id: xAS,
          label: "web searches"
        }],
        suggestedAllowlistEntryIds: void 0
      };
    case "webFetch":
    case "edit":
    case "read":
    case "delete":
      return {
        allowlistCandidates: void 0,
        suggestedAllowlistEntryIds: void 0
      };
    default:
      {
        const n = e;
        throw new Error(`Unhandled approval tool kind: ${n}`);
      }
  }
}
function NAS(e) {
  switch (e.state) {
    case "display":
      return e.approval;
    case "none":
      return;
    case "invalid":
      throw new Error(`Invalid persisted approval state: ${e.message}`);
    default:
      {
        const t = e;
        throw new Error(`Unhandled approval projection: ${t}`);
      }
  }
}
function Sha(e) {
  return e?.trim().toLowerCase();
}
function npm(e) {
  return {
    onApprovalDecision: (t, n) => {
      const i = ipm(t, e);
      i && OAS(i, n, e);
    },
    onAddToAllowlist: (t, n) => {
      const i = ipm(t, e);
      i && FAS(i, n, e);
    }
  };
}
function ipm(e, t) {
  const n = t.composerDataService.getToolFormer(t.composerDataHandle);
  if (!n) return;
  const i = n.getBubbleIdByToolCallId(e) ?? e,
    r = n.getBubbleData(i);
  if (!r) return;
  const s = yha(r.tool);
  if (s) return {
    bubbleId: i,
    kind: s.kind,
    toolCallId: r.toolCallId ?? e,
    toolFormer: n
  };
}
function OAS(e, t, n) {
  const {
    composerDataHandle: i,
    toolCallHumanReviewService: r
  } = n;
  switch (e.kind) {
    case "shell":
      {
        const s = r.getTerminalReviewModelForBubble(i, e.bubbleId);
        if (!s) {
          MCr(e, t);
          return;
        }
        s.setSelectedOption(DCr(t, {
          run: cT.RUN,
          allowlist: cT.ALLOWLIST_COMMANDS,
          skip: cT.SKIP,
          reject: cT.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY
        }));
        return;
      }
    case "mcp":
      {
        const s = r.getMCPReviewModelForBubble(i, e.bubbleId);
        if (!s) {
          MCr(e, t);
          return;
        }
        s.setSelectedOption(DCr(t, {
          run: KD.RUN,
          allowlist: KD.ALLOWLIST_TOOL,
          skip: KD.SKIP,
          reject: KD.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY
        }));
        return;
      }
    case "edit":
      {
        const s = r.getEditReviewModelForBubble(i, e.bubbleId);
        if (!s) {
          MCr(e, t);
          return;
        }
        s.setSelectedOption(DCr(t, {
          run: kF.ACCEPT,
          allowlist: kF.ACCEPT_AND_ALLOW_FOLDER,
          skip: kF.SKIP,
          reject: kF.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY
        }));
        return;
      }
    case "webFetch":
      {
        r.getWebFetchReviewModelForBubble(i, e.bubbleId)?.setSelectedOption(DCr(t, {
          run: FG.RUN,
          allowlist: FG.ALLOWLIST_DOMAIN,
          skip: FG.SKIP,
          reject: FG.SKIP
        })), t === "run" || t === "allowlist" ? (t === "allowlist" && BAS(e, n), e.toolFormer.acceptToolCall(e.toolCallId)) : e.toolFormer.rejectToolCall(e.toolCallId);
        return;
      }
    case "webSearch":
      {
        t === "run" || t === "allowlist" ? (t === "allowlist" && !e.toolFormer.isAutoRunDisabledByAdmin() && n.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "autoAcceptWebSearchTool", !0), e.toolFormer.acceptToolCall(e.toolCallId)) : e.toolFormer.rejectToolCall(e.toolCallId);
        return;
      }
    case "read":
    case "delete":
      {
        MCr(e, t);
        return;
      }
    default:
      {
        const s = e.kind;
        throw new Error(`Unhandled approval tool kind: ${s}`);
      }
  }
}
function MCr(e, t) {
  switch (t) {
    case "run":
    case "allowlist":
      e.toolFormer.acceptToolCall(e.toolCallId);
      return;
    case "skip":
    case "reject":
      e.toolFormer.rejectToolCall(e.toolCallId);
      return;
    default:
      {
        const n = t;
        throw new Error(`Unhandled approval decision: ${n}`);
      }
  }
}
function FAS(e, t, n) {
  switch (e.kind) {
    case "shell":
      {
        const i = n.toolCallHumanReviewService.getTerminalReviewModelForBubble(n.composerDataHandle, e.bubbleId);
        i?.setSelectedAllowlistOptionIds(t), i?.setAppliedAllowlistOptionIds(t);
        return;
      }
    case "mcp":
    case "webFetch":
    case "webSearch":
    case "edit":
    case "read":
    case "delete":
      return;
    default:
      {
        const i = e.kind;
        throw new Error(`Unhandled approval tool kind: ${i}`);
      }
  }
}
function BAS(e, t) {
  const n = e.toolFormer.getBubbleData(e.bubbleId);
  if (n?.tool !== ct.WEB_FETCH) return;
  const i = n.params?.url ?? "";
  try {
    const r = new URL(i.startsWith("http") ? i : `https://${i}`).hostname,
      s = t.reactiveStorageService.applicationUserPersistentStorage.composerState.webFetchDomainAllowlist ?? [];
    s.includes(r) || t.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "webFetchDomainAllowlist", [...s, r]);
  } catch {}
}
function DCr(e, t) {
  switch (e) {
    case "run":
    case "skip":
    case "allowlist":
    case "reject":
      return t[e];
    default:
      {
        const n = e;
        throw new Error(`Unhandled approval decision: ${n}`);
      }
  }
}
G7n(), Typ(), I(), mi(), ti(), Rp(), Nu(), Lp(), wi(), dn(), sf(), tf(), tr(), lo(), em(), Sc(), ea(), H2(), Ks(), I(), Sc(), ii(), tr(), VNe(), N_(), wz(), bgh(), Jhe();
function rpm(e) {
  return e.subagentParentId !== void 0 && e.subagentTypeName === gN;
}
function spm(e) {
  return e.agentSource === "local" && e.isSideChat !== !0;
}
function UAS(e) {
  return e ? rpm(e) : !1;
}
function $AS(e) {
  return e !== void 0 && (Kte(e) || vgh(e));
}
async function HAS(e) {
  const t = e.agentReference;
  if (!(!t || !spm({
    agentSource: t.header.source,
    isSideChat: rpm(t.header)
  }) || !e.bubbleId)) try {
    const {
        agentRepositoryService: n,
        commandBridgeService: i
      } = e.instantiationService.invokeFunction(s => ({
        agentRepositoryService: s.get($f),
        commandBridgeService: s.get(dae)
      })),
      r = await n.duplicateAgent(t.header.id, {
        forkAfterBubbleId: e.bubbleId
      });
    try {
      i.emit({
        type: "selectAgentRequested",
        payload: {
          agentId: r.header.id
        }
      });
    } finally {
      r.dispose();
    }
  } catch (n) {
    e.structuredLogService.error("composer", `${e.logSource}: failed to fork agent after turn`, n instanceof Error ? n : void 0, {
      sourceAgentId: t.header.id,
      bubbleId: e.bubbleId
    });
  }
}
async function WAS(e) {
  const {
    cloudAgentRepositoryService: t,
    commandBridgeService: n,
    notificationService: i
  } = e.instantiationService.invokeFunction(r => ({
    cloudAgentRepositoryService: r.get(kz),
    commandBridgeService: r.get(dae),
    notificationService: r.get(pi)
  }));
  try {
    const r = await t.forkCloudAgent({
      agentId: e.agentReference.header.id,
      turnCount: e.turnCount
    });
    n.emit({
      type: "selectAgentRequested",
      payload: {
        agentId: r
      }
    });
  } catch (r) {
    if (Ia(r)) return;
    e.structuredLogService.error("composer", `${e.logSource}: failed to fork cloud agent after turn`, r instanceof Error ? r : void 0, {
      sourceAgentId: e.agentReference.header.id,
      turnCount: e.turnCount
    }), i.error("Failed to fork agent. Please try again.");
  }
}
CC(), If(), rl(), EC(), oHo(), Tg();
var GAS = "glass_cloud_agent_fork_from_turn",
  jAS = "glass_turn_actions_reply";
function VAS(e) {
  const t = e.invokeFunction(r => ({
      analyticsService: r.get(Yo),
      clipboardService: r.get(Fu),
      commandService: r.get(Wn),
      composerDataService: r.get(Qs),
      contextKeyService: r.get(Tn),
      environmentService: r.get(rv),
      experimentService: r.get(zr),
      notificationService: r.get(pi),
      openerService: r.get(zs),
      structuredLogService: r.get(Yh)
    })),
    n = () => {
      const r = t.contextKeyService.getContextKeyValue(sy.key) ?? !1;
      return !t.environmentService.isBuilt || r;
    };
  return {
    getTurnActions: (r, s) => {
      const o = {
          services: t,
          instantiationService: e,
          callContext: s,
          composer: t.composerDataService.getComposerData(s.composerDataHandle),
          turn: r
        },
        a = [];
      if (n()) {
        const h = [ZAS(o), ...QAS(o)];
        h.length > 0 && a.push({
          id: "debug",
          title: "Internal",
          items: h
        });
      }
      const c = qAS(o),
        l = YAS(o),
        u = t.experimentService.checkFeatureGate(jAS, {
          disableExposureLog: !0
        });
      return {
        copyMessage: () => XAS(o),
        replyToMessage: l,
        replyToTurn: u ? l : void 0,
        forkChat: zAS(o),
        ...(c !== void 0 ? {
          timestampMs: c
        } : {}),
        moreSections: a
      };
    }
  };
}
function qAS(e) {
  const t = e.turn.turnBubbleIds.at(-1);
  if (e.turn.finalBubbleId === void 0 || t === void 0) return;
  const n = e.callContext.lookupHeader(t);
  return (n ? NKi(n) : void 0) ?? yr(() => {
    const i = e.composer?.conversationMap[t];
    return i ? NKi(i) : void 0;
  });
}
function zAS(e) {
  const {
      callContext: t,
      composer: n,
      turn: i
    } = e,
    r = i.finalBubbleId;
  if (!r) return;
  const s = t.agentReference?.header,
    o = i.turnBubbleIds.at(-1),
    a = o !== void 0 && spm({
      agentSource: s?.source,
      isSideChat: UAS(s)
    }),
    c = t.agentReference === void 0 && n !== void 0 && n.isProject !== !0 && !n.createdFromBackgroundAgent && !n.gitWorktree && !o7(n) && n.subagentInfo?.subagentTypeName !== gN;
  if (a || c) return () => {
    if (a) {
      HAS({
        agentReference: t.agentReference,
        bubbleId: o,
        instantiationService: e.instantiationService,
        logSource: "ReactComposerTranscriptTurnActions",
        structuredLogService: e.services.structuredLogService
      });
      return;
    }
    const u = n?.composerId;
    u && e.services.commandService.executeCommand(kWt, {
      bubbleId: r,
      composerId: u
    });
  };
  const l = KAS(e);
  if (l !== void 0 && t.agentReference !== void 0) {
    const u = t.agentReference;
    return () => WAS({
      agentReference: u,
      turnCount: l,
      instantiationService: e.instantiationService,
      logSource: "ReactComposerTranscriptTurnActions",
      structuredLogService: e.services.structuredLogService
    });
  }
}
function KAS(e) {
  const {
      callContext: t,
      composer: n,
      turn: i
    } = e,
    r = t.agentReference?.header;
  if (r?.source !== "cloud" || $AS(r) || n === void 0 || n.composerId !== r.id || r.cloudSource === Rc.AS_SIDE_CHAT_FROM_CLOUD || !e.services.experimentService.checkFeatureGate(GAS, {
    disableExposureLog: !0
  })) return;
  const s = i.humanBubbleId;
  if (!s) return;
  const o = a => e.services.composerDataService.getComposerBubble(t.composerDataHandle, a)?.conversationTurnIndex;
  return Quv({
    conversationTurnIndex: o(s),
    continuationTurnIndices: (i.continuationHumanBubbleIds ?? []).map(o)
  });
}
function YAS(e) {
  const {
      callContext: t,
      composer: n,
      instantiationService: i
    } = e,
    r = t.agentReference?.header.id ?? n?.composerId;
  if (r !== void 0) return () => {
    const s = opm(e);
    if (s.trim().length === 0) return;
    const o = btb({
      agentId: r,
      labelName: t.agentReference?.header.name?.value ?? void 0,
      selectedText: s
    });
    i.invokeFunction(a => {
      FZt({
        composerEventService: a.get(Qy),
        cursorIgnoreService: a.get(iP),
        composerHandle: t.composerDataHandle
      }, [o], {
        focusOptions: {
          focusMode: "instant"
        }
      });
    }), e.services.analyticsService.trackEvent("composer.reply_to_message");
  };
}
function XAS(e) {
  e.services.clipboardService.writeText(opm(e)), e.services.analyticsService.trackEvent("composer.copy_message"), e.services.notificationService.notify({
    message: "Message copied to clipboard",
    severity: _i.Info
  });
}
function ZAS(e) {
  return {
    id: "copy-request-id",
    icon: "copy",
    label: "Copy Request ID",
    onSelect: () => {
      const t = JAS(e.services.composerDataService, e.callContext.composerDataHandle, e.composer, e.turn);
      if (!t) {
        e.services.notificationService.notify({
          message: "No request ID found for this message",
          severity: _i.Info
        });
        return;
      }
      e.services.clipboardService.writeText(t), e.services.notificationService.notify({
        message: "Request ID copied to clipboard",
        severity: _i.Info
      });
    }
  };
}
function QAS(e) {
  const {
      composer: t,
      turn: n
    } = e,
    i = [],
    r = eRS(t, n);
  return r && i.push({
    id: "download-request-content",
    icon: "desktop-download",
    label: "Download request content",
    onSelect: () => {
      tRS(r, kha(e.services.composerDataService, e.callContext.composerDataHandle, t, n) ?? "content");
    }
  }), n.finalBubbleId && i.push({
    id: "open-in-prompt-quality",
    icon: "arrow-right-up",
    label: "Open in Prompt Quality",
    onSelect: () => {
      const s = kha(e.services.composerDataService, e.callContext.composerDataHandle, t, n);
      if (!s) return;
      const o = s.startsWith("bc-") ? `http://go/prompts/?conversationId=${s}` : `http://go/prompts/?requestId=${s}`;
      e.services.openerService.open(o, {
        openExternal: !0
      });
    }
  }), i;
}
function opm(e) {
  const {
      composerDataService: t
    } = e.services,
    n = e.callContext.composerDataHandle,
    i = s => Ktt(s?.toolFormerData)?.message ?? s?.text ?? "",
    r = e.turn.finalBubbleId ? t.getComposerBubble(n, e.turn.finalBubbleId) : void 0;
  return Zuv({
    finalText: i(r),
    turnBubbleIds: e.turn.turnBubbleIds,
    getFallbackText: s => {
      const o = t.getComposerBubble(n, s);
      return o?.capabilityType === void 0 ? i(o) : void 0;
    }
  });
}
function kha(e, t, n, i) {
  if (n) return apm(e, t, n, i) ?? yr(() => n.createdFromBackgroundAgent?.bcId);
}
function JAS(e, t, n, i) {
  if (!n) return;
  const r = apm(e, t, n, i);
  if (r) return r;
  if (i.isLastTurn) return yr(() => n.latestCloudAgentTurnRequestId);
}
function apm(e, t, n, i) {
  const r = i.finalBubbleId,
    s = r ? e.getComposerBubble(t, r) : void 0;
  if (s?.requestId) return s.requestId;
  if (i.isLastTurn && n.latestChatGenerationUUID) return n.latestChatGenerationUUID;
  if (i.humanBubbleId) {
    const o = e.getComposerBubbleUntracked(t, i.humanBubbleId);
    if (o?.requestId) return o.requestId;
  }
  if (!i.humanBubbleId && r) {
    const o = yr(() => {
      VWe.turnRequestIdScans += 1;
      const a = n.fullConversationHeadersOnly,
        c = n.createdFromBackgroundAgent?.shouldStreamMessages === !0,
        l = e.getComposerBubbleIndex(t, r);
      if (l !== -1) for (let u = l - 1; u >= 0; u -= 1) {
        const h = a[u];
        if (!h) continue;
        const p = e.getComposerBubble(t, h.bubbleId);
        if (p?.requestId) {
          if (!c && p.type !== kr.HUMAN) continue;
          return p.requestId;
        }
      }
    });
    if (o) return o;
  }
}
function eRS(e, t) {
  if (!e) return;
  const n = r => {
      const s = r?.modelProviderRequestJson;
      return s && s.length > 0 ? s : void 0;
    },
    i = t.finalBubbleId ? n(e.conversationMap[t.finalBubbleId]) : void 0;
  if (i) return i;
  for (const r of [...t.turnBubbleIds].reverse()) {
    const s = n(e.conversationMap[r]);
    if (s) return s;
  }
}
function tRS(e, t) {
  const n = new Blob([e], {
      type: "application/json"
    }),
    i = URL.createObjectURL(n);
  try {
    const r = document.createElement("a");
    r.href = i, r.download = `request-${t}.json`, r.click();
  } finally {
    URL.revokeObjectURL(i);
  }
}
I(), p8h(), fUh(), I();
var cpm = "transcriptDisplay";
function wha(e) {
  return typeof e == "string" && e.length > 0;
}
function nRS(e) {
  const t = e?.[cpm];
  if (!t || typeof t != "object") return;
  const {
    loading: n,
    success: i,
    error: r
  } = t;
  if (!(!wha(n) || !wha(i) || !wha(r))) return {
    loading: n,
    success: i,
    error: r
  };
}
function iRS(e, t) {
  const n = new Map();
  return (async () => {
    for (const i of e.getAllProviders()) try {
      const s = (await i.listOfferings())?.tools;
      if (!s?.length) continue;
      const o = new Map();
      for (const a of s) {
        const c = nRS(a._meta);
        c && o.set(a.name, c);
      }
      o.size > 0 && n.set(i.id, o);
    } catch {}
  })(), {
    resolveMcpToolDisplay: (i, r) => n.get(i)?.get(r) ?? J_h(Q_h(mUh(t)), i, r),
    isInternalMcpServer: i => Gwo(i) || e.getAllProviders().some(r => r.id === i)
  };
}
I(), ti();
function rRS(e, t) {
  const n = c => {
      const l = c.toLowerCase(),
        u = e.allServers(),
        h = u.filter(g => g.name.toLowerCase() === l);
      return h.length > 1 ? {
        server: void 0,
        ambiguous: !0
      } : {
        server: h[0] ?? u.find(g => g.identifier.toLowerCase() === l),
        ambiguous: !1
      };
    },
    i = new Set(),
    r = () => {
      for (const c of i) c();
    };
  sn(() => {
    e.allServers(), r();
  });
  const s = t.onDidResolveIcons(r);
  return Rn(() => s.dispose()), {
    mcpServerIconStore: {
      getIcon: c => t.getServerIcon(c),
      subscribe: (c, l) => (i.add(l), () => {
        i.delete(l);
      })
    },
    resolveMcpToolTitle: (c, l) => {
      const {
        server: u
      } = n(c);
      return u ? e.toolsCache()[u.identifier]?.find(p => p.name === l || p.originalName === l)?.title : void 0;
    }
  };
}
Dit(), uir(), I(), ti(), zy(), we(), gn(), x4n(), h9(), I(), Nu(), uu(), ti(), zy(), W7e();
function sRS(e) {
  e.headers[kue];
  const t = yr(() => [...xl(e.headers)]),
    n = [];
  for (const i of t) {
    if (i.type === kr.HUMAN) continue;
    const r = i.grouping;
    if (r?.toolFormerTool !== void 0 && r.toolFormerStatus !== void 0) {
      if (!upm(r, e.pendingToolCallIds)) {
        lpm(i.bubbleId, e.getToolDataUntracked, e.pendingToolCallIds) && n.push(i.bubbleId);
        continue;
      }
      if (r.toolFormerTool === ct.TASK_V2 && mNe(r.taskStatus)) {
        n.push(i.bubbleId);
        continue;
      }
      const o = e.getToolData(i.bubbleId);
      o !== void 0 && Cha(o, e.pendingToolCallIds) && n.push(i.bubbleId);
      continue;
    }
    if (r?.toolDisplayComputed === !0 && r.toolFormerTool === void 0 || !lpm(i.bubbleId, e.getToolDataUntracked, e.pendingToolCallIds)) continue;
    const s = e.getToolData(i.bubbleId);
    s !== void 0 && Cha(s, e.pendingToolCallIds) && n.push(i.bubbleId);
  }
  return n;
}
function lpm(e, t, n) {
  return yr(() => {
    const i = t(e);
    return i !== void 0 && Cha(i, n);
  });
}
function Cha(e, t) {
  return upm({
    toolCallId: e.toolCallId,
    toolFormerTool: e.tool,
    toolFormerStatus: e.status,
    taskStatus: e.tool === ct.TASK_V2 ? e.additionalData?.status : void 0,
    shellStatus: e.tool === ct.RUN_TERMINAL_COMMAND_V2 ? e.additionalData?.status : void 0
  }, t);
}
function upm(e, t) {
  return e.toolCallId !== void 0 && t.has(e.toolCallId) || e.toolFormerStatus === "loading" ? !0 : e.toolFormerTool !== ct.RUN_TERMINAL_COMMAND_V2 ? !1 : e.shellStatus === "pending" || e.shellStatus === "loading" || e.shellStatus === "running";
}
I(), If();
function oRS(e, t) {
  return t !== void 0 && aRS(e, t) ? t : e.grouping === void 0 ? {
    ...e
  } : {
    ...e,
    grouping: {
      ...e.grouping
    }
  };
}
function aRS(e, t) {
  const n = new Set([...Object.keys(e), ...Object.keys(t)]);
  for (const i of n) {
    if (i === "grouping") {
      const r = e.grouping,
        s = t.grouping;
      if (r === void 0 || s === void 0) {
        if (r !== s) return !1;
        continue;
      }
      if (!wFn(s, r)) return !1;
      continue;
    }
    if (!Object.is(e[i], t[i])) return !1;
  }
  return !0;
}
I(), mi(), Nu(), Md(), qm(), uu(), jzi(), If(), Tg(), h9(), kFn(), ybe(), SFn(), Fgo(), lit(), I(), uu(), I();
function Ctn(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  return t.length > 0 ? t : void 0;
}
function cRS(e) {
  return Ctn(e?.smartModeApprovalReason) ?? Ctn(e?.blockReason);
}
function lRS(e, t) {
  if (t) switch (e) {
    case ct.RUN_TERMINAL_COMMAND_V2:
      return cRS(t);
    case ct.MCP:
    case ct.WEB_FETCH:
    case ct.WEB_SEARCH:
      return Ctn(t.smartModeApprovalReason);
    case ct.READ_FILE:
    case ct.READ_FILE_V2:
      return Ctn(t.blockReason);
    case ct.EDIT_FILE_V2:
      return Ctn(t.smartModeApprovalReason) ?? dRS(t);
    default:
      return;
  }
}
function uRS(e, t) {
  if (!(e !== ct.EDIT_FILE_V2 || !t || Ctn(t.smartModeApprovalReason) !== void 0)) return t.blockReason === "outOfWorkspace" ? "externalFileProtection" : void 0;
}
function dRS(e) {
  const t = e.isNewFile === !0 ? "creates" : "edits";
  switch (e.blockReason) {
    case "outOfWorkspace":
      return `This ${t} a file outside your workspace.`;
    case "protectedConfig":
      return `This ${t} a protected config file.`;
    default:
      return;
  }
}
I(), uu();
var hRS = {
    label: "Tool call",
    support: "placeholder"
  },
  dpm = {
    [ct.UNSPECIFIED]: {
      label: "UNSPECIFIED",
      support: "placeholder"
    },
    [ct.AWAIT]: {
      label: "Await",
      support: "rendered",
      lane: "waiting"
    },
    [ct.AWAIT_TASK]: {
      label: "Await task",
      support: "rendered",
      lane: "waiting"
    },
    [ct.DELETE_FILE]: {
      label: "Delete file",
      support: "rendered",
      lane: "fileChange"
    },
    [ct.EDIT_FILE_V2]: {
      label: "Edit file",
      support: "rendered",
      lane: "fileChange"
    },
    [ct.GET_MCP_TOOLS]: {
      label: "Get MCP tools",
      support: "rendered"
    },
    [ct.GLOB_FILE_SEARCH]: {
      label: "Find files",
      support: "rendered"
    },
    [ct.LIST_DIR_V2]: {
      label: "List directory",
      support: "rendered"
    },
    [ct.MCP]: {
      label: "MCP",
      support: "rendered"
    },
    [ct.READ_FILE_V2]: {
      label: "Read file",
      support: "rendered"
    },
    [ct.READ_LINTS]: {
      label: "Read lints",
      support: "rendered"
    },
    [ct.RIPGREP_RAW_SEARCH]: {
      label: "Search",
      support: "rendered"
    },
    [ct.RUN_TERMINAL_COMMAND_V2]: {
      label: "Run command",
      support: "rendered",
      lane: "shell"
    },
    [ct.SEMANTIC_SEARCH_FULL]: {
      label: "Semantic search",
      support: "rendered"
    },
    [ct.TASK_V2]: {
      label: "Task",
      support: "rendered",
      standalone: !0
    },
    [ct.TODO_WRITE]: {
      label: "Update todos",
      support: "rendered"
    },
    [ct.WEB_FETCH]: {
      label: "Fetch webpage",
      support: "rendered"
    },
    [ct.WEB_SEARCH]: {
      label: "Search web",
      support: "rendered"
    },
    [ct.ASK_QUESTION]: {
      label: "Ask question",
      support: "rendered",
      standalone: !0
    },
    [ct.COMPUTER_USE]: {
      label: "Computer use",
      support: "rendered",
      standalone: !0
    },
    [ct.CREATE_PLAN]: {
      label: "Create plan",
      support: "rendered",
      standalone: !0
    },
    [ct.GENERATE_IMAGE]: {
      label: "Generate image",
      support: "rendered"
    },
    [ct.MCP_AUTH]: {
      label: "Authenticate MCP",
      support: "rendered",
      standalone: !0
    },
    [ct.CONNECT_SCM]: {
      label: "Connect GitHub",
      support: "rendered",
      standalone: !0
    },
    [ct.READ_MCP_RESOURCE]: {
      label: "Read MCP resource",
      support: "rendered"
    },
    [ct.RECORD_SCREEN]: {
      label: "Screen recording",
      support: "rendered"
    },
    [ct.SWITCH_MODE]: {
      label: "Switch mode",
      support: "rendered",
      standalone: !0
    }
  };
function pRS(e) {
  return PCr(e).standalone === !0;
}
function mRS(e, t) {
  if (e === ct.UNSPECIFIED && t) return {
    kind: "rendered"
  };
  const n = PCr(e);
  switch (n.support) {
    case "rendered":
      return t ? {
        kind: "rendered"
      } : {
        kind: "placeholder",
        reason: "not-converted"
      };
    case "placeholder":
      return {
        kind: "placeholder",
        reason: "converted-placeholder"
      };
    default:
      return n.support;
  }
}
function hpm(e) {
  return e === ct.MCP ? "default" : PCr(e).lane ?? "default";
}
function gRS(e) {
  return PCr(e).label;
}
function fRS(e) {
  return e !== ct.UNSPECIFIED && dpm[e] !== void 0;
}
function PCr(e) {
  return dpm[e] ?? hRS;
}
Dit();
var ppm = new WeakMap();
function vRS({
  headers: e,
  generatingBubbleIds: t,
  isConversationGenerating: n = !1,
  sendMessageNormalizationMode: i
}) {
  const r = new Set(t),
    s = POh(i),
    o = s === "sentMessage" ? pR_(e, n) : void 0;
  return e.flatMap(a => {
    const c = r.has(a.bubbleId) || a.bubbleId === o,
      l = ppm.get(a);
    if (l !== void 0 && l.isStreaming === c && l.assistantVoice === s && l.contentHeightHint === a.contentHeightHint) return l.entries;
    const u = yRS({
      header: a,
      isStreaming: c,
      assistantVoice: s
    });
    return ppm.set(a, {
      isStreaming: c,
      assistantVoice: s,
      contentHeightHint: a.contentHeightHint,
      entries: u
    }), u;
  });
}
function _RS(e) {
  const t = e.grouping;
  if (t?.eventNotificationHeadline !== void 0) return {
    ...(t.eventNotificationSource !== void 0 ? {
      source: t.eventNotificationSource
    } : {}),
    headline: t.eventNotificationHeadline,
    ...(t.eventNotificationDetail !== void 0 ? {
      detail: t.eventNotificationDetail
    } : {}),
    ...(t.eventNotificationUrl !== void 0 ? {
      url: t.eventNotificationUrl
    } : {})
  };
}
function bRS(e) {
  if (e.kind === "toolPlaceholder") return (e.summaryToolCase === "editToolCall" || e.summaryToolCase === "deleteToolCall") && e.summaryPath !== void 0 && Ngo(e.summaryPath);
  if (e.kind === "activity" && e.step.type === "tool-call") {
    const t = e.step.toolCallVm;
    return (t.case === "editToolCall" || t.case === "deleteToolCall") && Ngo(t.path);
  }
  return !1;
}
function LCr(e) {
  const t = bRS(e) || void 0;
  if (e.kind === "toolPlaceholder") {
    const {
      sourceIds: n,
      ...i
    } = e;
    return {
      ...i,
      isStreaming: e.isStreaming === !0,
      suppress: t
    };
  }
  if (e.kind === "activity" && e.step.type === "tool-call") {
    const {
      sourceIds: n,
      ...i
    } = e;
    return {
      ...i,
      isStreaming: e.isStreaming === !0,
      step: e.step,
      suppress: t
    };
  }
  throw new Error(`Unexpected normalized tool entry: ${e.kind}`);
}
function yRS({
  header: e,
  isStreaming: t,
  assistantVoice: n = "markdown"
}) {
  if (e.type === kr.HUMAN) {
    const p = BNe(e);
    if (_Te(p)) {
      if (e.grouping?.simulatedMessageMetadataSuppressUIDisplay === !0) return [];
      const f = Q3s(e.grouping?.backgroundTaskCompletionKind),
        v = e.grouping?.simulatedMessageMetadataTitle;
      return APe([{
        kind: "notification",
        sourceId: e.bubbleId,
        action: "Finished",
        ...(v !== void 0 ? {
          title: v
        } : {}),
        taskKind: f,
        navigable: Puu(f)
      }]);
    }
    if (e.grouping?.isSimulatedMsg === !0 && e.grouping?.isRenderable === !1 || v6n(p)) return APe([{
      kind: "human",
      sourceId: e.bubbleId,
      message: {
        text: ""
      },
      hidden: !0
    }]);
    const g = _RS(e);
    return APe([{
      kind: "human",
      sourceId: e.bubbleId,
      message: kRS(e),
      ...(e.grouping?.isSteer === !0 ? {
        steer: !0
      } : {}),
      ...(g === void 0 ? {} : {
        subscriptionEvent: g
      })
    }]);
  }
  const i = e.grouping;
  if (!i?.isRenderable) return [];
  if (i.capabilityType === fs.SUMMARIZATION) return APe([{
    kind: "assistant",
    sourceId: e.bubbleId,
    isStreaming: t,
    summarization: i.summarizationAborted === !0 ? "aborted" : "completed"
  }]);
  const r = i.toolFormerTool ?? (i.capabilityType === fs.TOOL_FORMER || i.isToolGroupable === !0 || i.toolCallId !== void 0 ? ct.UNSPECIFIED : void 0),
    s = i.hasSentMessage === !0 ? {
      markdown: "",
      ...(e.contentHeightHint === void 0 ? {} : {
        reservedMinHeight: e.contentHeightHint
      })
    } : void 0,
    o = r !== void 0 ? LCr(Eqn({
      bubbleId: e.bubbleId,
      tool: r,
      reason: "converted-placeholder",
      isStreaming: t,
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
    a = i.hasThinking || i.capabilityType === fs.THINKING,
    c = i.thinkingDurationMs,
    l = a ? {
      text: "",
      ...(c === void 0 ? {} : {
        durationMs: c
      })
    } : void 0,
    u = i.hasText ? {
      text: "",
      ...(e.contentHeightHint === void 0 ? {} : {
        reservedMinHeight: e.contentHeightHint
      })
    } : void 0,
    h = LCr(Eqn({
      bubbleId: e.bubbleId,
      tool: ct.UNSPECIFIED,
      reason: "converted-placeholder",
      isStreaming: t
    }));
  return APe([{
    kind: "assistant",
    sourceId: e.bubbleId,
    isStreaming: t,
    ...(s === void 0 ? {} : {
      sentMessage: s
    }),
    ...(o === void 0 ? {} : {
      tool: o
    }),
    ...(l === void 0 ? {} : {
      thinking: l
    }),
    ...(u === void 0 ? {} : {
      markdown: u
    }),
    ...(i.hasServiceStatus ? {
      serviceStatus: !0
    } : {}),
    placeholder: h
  }], {
    assistantVoice: n
  });
}
function SRS({
  bubbleId: e,
  bubble: t,
  editToolCallDisplay: n,
  isStreaming: i,
  getApprovalLiveness: r,
  getSubagentPendingApproval: s,
  assistantVoice: o = "markdown",
  projectAgentToolRows: a = !1
}) {
  if (t.type === kr.HUMAN) {
    if (_Te(t)) {
      if (t.simulatedMessageMetadata?.suppressUIDisplay === !0) return [];
      const x = Q3s(Yzi(t)),
        A = vXd(t);
      return APe([{
        kind: "notification",
        sourceId: e,
        action: Lqv(t),
        ...(A !== void 0 ? {
          title: A
        } : {}),
        taskKind: x,
        navigable: Pqv(t)
      }]);
    }
    return wRS(t) || v6n(t) ? APe([{
      kind: "human",
      sourceId: e,
      message: {
        text: ""
      },
      hidden: !0
    }]) : APe([{
      kind: "human",
      sourceId: e,
      message: CRS(t),
      ...(Qzi(t) ? {
        steer: !0
      } : {})
    }]);
  }
  if (t.capabilityType === fs.SUMMARIZATION) return APe([{
    kind: "assistant",
    sourceId: e,
    isStreaming: i,
    summarization: t.summarizationAborted === !0 ? "aborted" : "completed"
  }]);
  const c = Ktt(t.toolFormerData) ?? CFn(t.toolFormerData),
    l = ERS({
      bubbleId: e,
      bubble: t,
      editToolCallDisplay: n,
      isStreaming: i,
      startedAtMs: X2h(t),
      getApprovalLiveness: r,
      getSubagentPendingApproval: s,
      projectAgentToolRows: a
    }),
    u = l === void 0 ? void 0 : LCr(l),
    h = t.thinking?.text ?? "",
    p = h.length > 0 || t.capabilityType === fs.THINKING ? {
      text: h,
      ...(t.thinkingDurationMs === void 0 ? {} : {
        durationMs: t.thinkingDurationMs
      })
    } : void 0,
    g = fmo(t.text ?? t.richText ?? ""),
    v = g.trim() ? {
      text: g
    } : void 0,
    b = u !== void 0 || p !== void 0 || v !== void 0 || !!t.serviceStatusUpdate,
    y = !b && t.isPlaceholder ? LCr(Eqn({
      bubbleId: e,
      tool: ct.UNSPECIFIED,
      reason: "converted-placeholder",
      isStreaming: i
    })) : void 0,
    w = !b && y === void 0 && t.isPlaceholder !== !0 && t.failedToLoad === !0 ? {
      text: "",
      loadFailed: !0
    } : void 0,
    E = Vlv(t.thinkingStyle === void 0 ? void 0 : L8e[t.thinkingStyle]);
  return APe([{
    kind: "assistant",
    sourceId: e,
    isStreaming: i,
    ...(c === void 0 ? {} : {
      sentMessage: {
        markdown: c.message
      }
    }),
    ...(u === void 0 ? {} : {
      tool: u
    }),
    ...(E === void 0 ? {} : {
      thinkingStyle: E
    }),
    ...(p === void 0 ? {} : {
      thinking: p
    }),
    ...(v === void 0 ? w === void 0 ? {} : {
      markdown: w
    } : {
      markdown: v
    }),
    ...(t.serviceStatusUpdate ? {
      serviceStatus: !0
    } : {}),
    ...(y === void 0 ? {} : {
      placeholder: y
    })
  }], {
    assistantVoice: o
  });
}