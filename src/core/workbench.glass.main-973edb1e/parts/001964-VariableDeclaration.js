var $1,
  tFf,
  xS = L({
    "cloudEnvironmentTemplateService.js"() {
      "use strict";

      E(), kt(), Ug(), $1 = gl("cloudEnvironmentTemplateService"), tFf = class {
        constructor() {
          this.data = new aa(Wl0());
        }
        async refresh() {}
        async refreshIfStale(t) {}
        async refreshGitRepoEnvironmentTemplates() {}
        markGithubRepoAccessible(t) {}
        async refreshLogicalEnvironments(t) {}
        async listLogicalEnvironmentsBySearch(t, e) {
          return [];
        }
        async listGitRepoEnvironmentTemplatesBySearch(t, e) {
          return [];
        }
        lookUpGitReposMissingFromCatalog(t) {
          return !1;
        }
        isGitRepoLookupPending(t) {
          return !1;
        }
        async whenGitRepoLookupsSettled() {}
        clearForSignOut() {}
      };
    }
  }),
  w2i,
  _1l = L({
    "agent_service_connectweb.js"() {
      "use strict";

      E(), XFe(), hr(), lRn(), w2i = {
        typeName: "agent.v1.AgentService",
        methods: {
          run: {
            name: "Run",
            I: $qe,
            O: mJ,
            kind: Se.BiDiStreaming
          },
          runSSE: {
            name: "RunSSE",
            I: $Pe,
            O: mJ,
            kind: Se.ServerStreaming
          },
          runPoll: {
            name: "RunPoll",
            I: kze,
            O: wze,
            kind: Se.ServerStreaming
          },
          nameAgent: {
            name: "NameAgent",
            I: Vel,
            O: Kel,
            kind: Se.Unary
          },
          updateConversationMetadata: {
            name: "UpdateConversationMetadata",
            I: Yel,
            O: Ctf,
            kind: Se.Unary
          },
          createTranscriptOverview: {
            name: "CreateTranscriptOverview",
            I: Qel,
            O: Etf,
            kind: Se.Unary
          },
          getUsableModels: {
            name: "GetUsableModels",
            I: Zel,
            O: Jel,
            kind: Se.Unary
          },
          getDefaultModelForCli: {
            name: "GetDefaultModelForCli",
            I: etl,
            O: ttl,
            kind: Se.Unary
          },
          getAllowedModelIntents: {
            name: "GetAllowedModelIntents",
            I: Itf,
            O: xtf,
            kind: Se.Unary
          },
          uploadConversationBlobs: {
            name: "UploadConversationBlobs",
            I: stl,
            O: Atf,
            kind: Se.Unary
          },
          uploadLocalAgentRunToPromptQuality: {
            name: "UploadLocalAgentRunToPromptQuality",
            I: atl,
            O: Rtf,
            kind: Se.Unary
          },
          getSignedUrlForAttachedMedia: {
            name: "GetSignedUrlForAttachedMedia",
            I: ltl,
            O: Ptf,
            kind: Se.Unary
          },
          notifyConversationClone: {
            name: "NotifyConversationClone",
            I: ctl,
            O: Mtf,
            kind: Se.Unary
          },
          getNewChatNudgeLegacyModelPicker: {
            name: "GetNewChatNudgeLegacyModelPicker",
            I: Dtf,
            O: Ntf,
            kind: Se.Unary
          },
          getNewChatNudgeParameterizedModelPicker: {
            name: "GetNewChatNudgeParameterizedModelPicker",
            I: vtl,
            O: Vtf,
            kind: Se.Unary
          },
          getPromptContextUsage: {
            name: "GetPromptContextUsage",
            I: Xel,
            O: Ttf,
            kind: Se.Unary
          },
          listLocalSubscriptionTools: {
            name: "ListLocalSubscriptionTools",
            I: ptl,
            O: Ftf,
            kind: Se.Unary
          },
          callLocalSubscriptionTool: {
            name: "CallLocalSubscriptionTool",
            I: mtl,
            O: Btf,
            kind: Se.Unary
          },
          streamLocalAgentMailbox: {
            name: "StreamLocalAgentMailbox",
            I: ftl,
            O: ztf,
            kind: Se.ServerStreaming
          }
        }
      };
    }
  }),
  lIt,
  Lps = L({
    "subagentComposerConstants.js"() {
      "use strict";

      E(), lIt = "task-";
    }
  });
function Gl0(t) {
  try {
    t.adapter.dispose();
  } finally {
    wns(t.composerData);
  }
}
function ql0(t) {
  const {
      instantiationService: e,
      composerDataService: n,
      parentHandle: i,
      bubbleId: r,
      toolCallId: s,
      conversationActionManager: o,
      toolFormer: a
    } = t,
    l = `${lIt}${s}`,
    c = xas(n, i, r, l),
    u = mbe(e, l, {
      forceCapabilities: [lo.TOOL_FORMER, lo.THINKING, lo.QUEUING],
      providedHandle: c
    }),
    d = zIn(i.data.gitWorktree, {
      ...wF({
        modelName: sxi,
        maxMode: !1
      }, l),
      workspaceIdentifier: i.data.workspaceIdentifier,
      capabilities: u
    });
  a.setBubbleData(r, {
    additionalData: {
      composerData: d,
      status: "running"
    }
  });
  const h = new _It(e, c, o, void 0);
  return {
    handle: c,
    adapter: h,
    composerData: d
  };
}
var C2i = L({
  "nestedTaskUtils.js"() {
    "use strict";

    E(), og(), qAn(), FB(), Vg(), mTt(), pPn(), Lps();
  }
});
function T2i(t) {
  t[g4];
}
function nFf(t) {
  const e = new Map();
  for (const n of t) e.has(n.composerId) || e.set(n.composerId, n);
  return {
    length: t.length,
    byId: e
  };
}
function iFf(t, e) {
  let n = Fps.get(t),
    i = !1;
  (!n || n.length !== t.length) && (n = nFf(t), Fps.set(t, n), i = !0);
  const r = n.byId.get(e);
  if (r?.composerId === e) return r;
  if (i) return;
  const s = Jc(t);
  let o = -1;
  for (let l = 0; l < s.length; l++) if (s[l].composerId === e) {
    o = l;
    break;
  }
  const a = o === -1 ? void 0 : t[o];
  return (a || r) && Fps.set(t, nFf(t)), a;
}
function J2n(t, e) {
  const n = t.allComposersData.allComposers;
  return T2i(n), ws(() => iFf(n, e));
}
function zl0(t, e) {
  if (!e) return !1;
  T2i(e);
  let n;
  for (const i of Jc(e)) {
    const r = t.getComposerDataIfLoadedReactive(i);
    if (r) {
      if (r.hasBlockingPendingActions) return !0;
      continue;
    }
    n === void 0 && (n = t.allComposersData.allComposers, T2i(n));
    const s = n;
    if (ws(() => iFf(s, i))?.hasBlockingPendingActions) return !0;
  }
  return !1;
}
function b1l(t) {
  return t.backgroundComposerStatus === Io.RUNNING || t.backgroundComposerStatus === Io.CREATING || t.loadedComposerStatus === "generating";
}
function Ops(t, e) {
  const n = e?.trim();
  if (!n) return;
  const i = t.data.backgroundComposers;
  return T2i(i), ws(() => i.find(r => r.bcId === n))?.status;
}
function rFf(t, e, n) {
  const i = t.getComposerDataIfLoaded(e),
    r = J2n(t, e);
  let s = r?.hasBlockingPendingActions ?? !1;
  if (!s) try {
    const h = t.getHandleIfLoaded(e);
    h && t.getIsBlockingUserDecision(h) && (s = !0);
  } catch {}
  const o = r?.createdFromBackgroundAgent?.bcId,
    a = b1l({
      backgroundComposerStatus: n(o),
      loadedComposerStatus: i?.status
    }),
    l = r?.isDraft ?? !1,
    c = r?.isArchived ?? !1,
    u = e.startsWith(lIt) || !!i?.subagentInfo?.parentComposerId;
  return {
    isBlocked: s,
    isGenerating: a,
    isDraft: l,
    isArchived: c,
    isSubagent: u,
    isCloudAgent: !!o
  };
}
function y1l(t, e, n) {
  return n ? rFf(t, n, i => Ops(e, i)) : {
    isBlocked: !1,
    isGenerating: !1,
    isDraft: !1,
    isArchived: !1
  };
}
function Vl0(t, e, n) {
  const i = e.data.backgroundComposers;
  T2i(i);
  const r = ws(() => {
      const a = new Map();
      for (const l of i) l.bcId && !a.has(l.bcId) && a.set(l.bcId, l);
      return a;
    }),
    s = a => {
      const l = a?.trim();
      return l ? r.get(l)?.status : void 0;
    },
    o = new Map();
  for (const a of n) !a || o.has(a) || o.set(a, rFf(t, a, s));
  return o;
}
var Fps,
  cIt = L({
    "composerStateUtils.js"() {
      "use strict";

      E(), _i(), D1(), Hu(), C2i(), Fps = new WeakMap();
    }
  });
function Kl0(t) {
  return t.replace(/[-_]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\b\w/g, e => e.toUpperCase());
}
function Yl0(t) {
  return t.params?.tools?.[0]?.serverId || t.params?.tools?.[0]?.serverName || t.params?.server?.name;
}
function Xl0(t) {
  return t.params?.tools?.[0]?.name;
}
function sFf(t) {
  const e = t.toolName?.trim();
  if (!e) return;
  const n = t.serverName?.trim(),
    i = Kl0(e);
  return n ? `Run ${i} in ${n}` : `Run ${i}`;
}
function Bps(t, e) {
  const n = t.trim();
  return n ? e?.find(r => r.identifier === n || r.name === n)?.name.trim() || n : "";
}
function Ql0(t) {
  const e = t.serverIdentifier?.trim();
  return e ? `Authenticate ${Bps(e, t.servers)}` : "Authenticate MCP server";
}
var oFf = L({
  "mcpToolDisplay.js"() {
    "use strict";

    E();
  }
});
function CYt(t) {
  return t.trim().toLowerCase();
}
function Zl0(t) {
  const e = t.trim();
  if (!e) return null;
  const n = e.indexOf(uIt);
  if (n === -1) return CYt(e);
  const i = e.substring(0, n),
    r = e.substring(n + 1);
  if (!i || !r) return null;
  const s = i === UM ? UM : CYt(i),
    o = r === UM ? UM : CYt(r);
  return `${s}${uIt}${o}`;
}
function oTe(t, e) {
  if (t.length === 0) return {
    valid: !1,
    error: "Name cannot be empty"
  };
  if (t.length > 256) return e?.warn(`[MCP] Name too long (${t.length} chars): ${t.substring(0, 50)}...`), {
    valid: !1,
    error: `Name too long (${t.length} characters, maximum 256)`
  };
  if (t.trim().length === 0) return {
    valid: !1,
    error: "Name cannot be empty or only whitespace"
  };
  for (const n of uFf) if (t.includes(n)) return {
    valid: !1,
    error: `Name cannot contain ${n} character`
  };
  return {
    valid: !0
  };
}
function aFf(t, e) {
  const n = t === UM ? UM : CYt(t),
    i = e === UM ? UM : CYt(e);
  if (n !== UM) {
    const r = oTe(n);
    if (!r.valid) throw new Error(`Invalid server ID: ${r.error}`);
  }
  if (i !== UM) {
    const r = oTe(i);
    if (!r.valid) throw new Error(`Invalid tool name: ${r.error}`);
  }
  return `${n}${uIt}${i}`;
}
function S1l(t, e) {
  const n = t === UM ? UM : CYt(t),
    i = e === UM ? UM : CYt(e);
  return n !== UM && !oTe(n).valid || i !== UM && !oTe(i).valid ? null : `${n}${uIt}${i}`;
}
function lFf(t) {
  const e = t.indexOf(uIt);
  if (e === -1) return null;
  const n = t.substring(0, e),
    i = t.substring(e + 1);
  return !n || !i ? null : n === UM ? i === UM ? {
    serverId: UM,
    toolName: UM
  } : oTe(i).valid ? {
    serverId: UM,
    toolName: i
  } : null : oTe(n).valid ? i === UM ? {
    serverId: n,
    toolName: UM
  } : oTe(i).valid ? {
    serverId: n,
    toolName: i
  } : null : null;
}
function Jl0(t, e, n, i) {
  const r = lFf(n);
  if (!r) return i?.warn(`Invalid MCP allowlist entry: ${n}`), !1;
  const s = e.toLowerCase(),
    o = r.toolName.toLowerCase();
  return r.serverId === UM ? r.toolName === UM ? !0 : o === s : t.toLowerCase() !== r.serverId.toLowerCase() ? !1 : r.toolName === UM ? !0 : o === s;
}
function k1l(t) {
  const {
      serverId: e,
      toolName: n,
      allowlist: i
    } = t,
    r = oTe(n),
    s = oTe(e);
  return !r.valid || !s.valid ? !1 : i.some(o => Jl0(e, n, o));
}
function w1l(t, e, n, i) {
  const r = oTe(t),
    s = oTe(e);
  if (!r.valid || !s.valid) return i?.error(`Cannot add MCP names with reserved characters to allowlist - serverId: '${e}', toolName: '${t}'`), n;
  const o = aFf(e, t);
  if (n.some(l => l.toLowerCase() === o)) return n;
  const a = aFf(e, UM);
  return n.some(l => l.toLowerCase() === a) ? n : [...n, o];
}
function cFf(t, e) {
  const n = [];
  for (const i of t) e.includes(i.name) && i.args.length > 0 && i.args[0].type === "word" ? n.push(i.name + " " + i.args[0].value) : n.push(i.name);
  return [...new Set(n)];
}
var uIt,
  UM,
  uFf,
  ePn = L({
    "toolUtils.js"() {
      "use strict";

      E(), uIt = ":", UM = "*", uFf = [uIt, UM];
    }
  });
function CX(t, e) {
  return e.getComposerData(t)?.capabilities.find(i => {
    const r = i;
    return r.type === lo.TOOL_FORMER && typeof r.pendingDecisions == "function" && typeof r.getBubbleData == "function" && typeof r.getBubbleIdByToolCallId == "function" && typeof r.getPendingUserDecisionGroup == "function";
  });
}
function dFf(t, e) {
  return t?.trim().toLowerCase() === e;
}
function ec0(t, e) {
  const n = t?.params,
    i = n?.parsingResult;
  if (i !== void 0 && !i.parsingFailed) {
    const s = e.cachedServerConfig?.runTerminalServerConfig?.compositeShellCommands ?? [],
      o = cFf(i.executableCommands, s);
    if (o.length > 0) return `Run ${o.join(", ")}`;
  }
  const r = n?.command?.trim();
  return r && r.length > 0 ? `Run ${r}` : "Run terminal command";
}
function hFf(t, e, n, i) {
  if (t === St.RUN_TERMINAL_COMMAND_V2 && e?.tool === St.RUN_TERMINAL_COMMAND_V2) return ec0(e, n);
  if (t === St.MCP || t === St.CALL_MCP_TOOL) {
    if (e?.tool === St.MCP) {
      const r = Yl0(e);
      return sFf({
        toolName: Xl0(e),
        serverName: r ? Bps(r, i) : void 0
      }) ?? "Run MCP tool";
    }
    if (e?.tool === St.CALL_MCP_TOOL) {
      const r = e.params?.server;
      return sFf({
        toolName: e.params?.toolName,
        serverName: r ? Bps(r, i) : void 0
      }) ?? "Run MCP tool";
    }
    return "Run MCP tool";
  }
  return t === St.MCP_AUTH && e?.tool === St.MCP_AUTH ? Ql0({
    serverIdentifier: e.params?.serverIdentifier,
    servers: i
  }) : t === St.EDIT_FILE || t === St.EDIT_FILE_V2 ? "Edit file" : t === St.DELETE_FILE ? "Delete file" : t === St.ASK_QUESTION ? "Answer question" : "Waiting for approval";
}
function C1l(t) {
  return t === St.RUN_TERMINAL_COMMAND_V2 ? "terminal" : t === St.MCP || t === St.CALL_MCP_TOOL ? "mcp" : t === St.MCP_AUTH ? "mcp-auth" : t === St.EDIT_FILE || t === St.EDIT_FILE_V2 || t === St.DELETE_FILE ? "edit" : t === St.ASK_QUESTION ? "question" : "other";
}
function pFf(t) {
  return t === St.MCP_AUTH ? "Authenticate" : t === St.ASK_QUESTION ? "Answer" : "Allow";
}
function tc0(t) {
  const e = t.toolFormer.getBubbleIdByToolCallId(t.decision.toolCallId);
  if (!e) return;
  const n = t.toolFormer.getBubbleData(e);
  return {
    kind: C1l(t.decision.clientSideTool),
    summary: hFf(t.decision.clientSideTool, n, t.services.aiServerConfigService, t.services.mcpServers),
    bubbleId: e,
    canApprove: t.decision.clientSideTool !== St.ASK_QUESTION,
    actionLabel: pFf(t.decision.clientSideTool)
  };
}
function nc0(t) {
  const e = t.additionalData;
  return dFf(e?.reviewData?.status, "requested") ? t.tool === St.RUN_TERMINAL_COMMAND_V2 || t.tool === St.MCP || t.tool === St.CALL_MCP_TOOL ? dFf(e?.status, "pending") : t.tool === St.EDIT_FILE || t.tool === St.EDIT_FILE_V2 || t.tool === St.DELETE_FILE : !1;
}
function T1l(t) {
  for (const e of t.services.composerDataService.getLoadedConversation(t.handle)) {
    const n = e.toolFormerData;
    if (!(!n || !nc0(n))) return {
      kind: C1l(n.tool),
      summary: hFf(n.tool, n, t.services.aiServerConfigService, t.services.mcpServers),
      bubbleId: e.bubbleId,
      canApprove: n.tool !== St.ASK_QUESTION,
      actionLabel: pFf(n.tool)
    };
  }
}
function dIt(t, e) {
  if (!t) return;
  const n = CX(t, e.composerDataService);
  if (!n) return T1l({
    handle: t,
    services: e
  });
  const i = n.getPendingUserDecisionGroup()()[0];
  return i !== void 0 ? tc0({
    toolFormer: n,
    decision: i,
    services: e
  }) ?? T1l({
    handle: t,
    services: e
  }) : T1l({
    handle: t,
    services: e
  });
}
function* ic0(t, e) {
  const n = dze(t, e);
  n !== void 0 && (yield n);
  const i = e.additionalData?.composerData?.composerId?.trim();
  i && (yield GAn(t, i));
  const r = e.toolCallId.trim();
  r && (yield GAn(t, `${lIt}${r}`));
}
function rc0(t) {
  const e = ws(() => t.parentHandle.data.conversationState),
    n = t.task.toolCallId.trim() || void 0,
    i = new Set();
  let r;
  for (const s of ic0(e, t.task)) {
    if (i.has(s)) continue;
    i.add(s);
    const o = t.composerDataService.getHandleIfLoadedReactive(s);
    if (o === void 0) {
      r ??= J2n(t.composerDataService, s);
      continue;
    }
    if (txi(o, n)) return {
      handle: o,
      isBlocking: o.data.hasBlockingPendingActions === !0
    };
  }
  return {
    handle: void 0,
    isBlocking: r?.hasBlockingPendingActions === !0 && t.parentHandle.data.status === "generating"
  };
}
function sc0(t) {
  const {
      composerDataService: e
    } = t.services,
    i = ws(() => CX(t.parentHandle, e))?.pendingDecisions().pendingDecisions[t.taskBubbleId],
    r = rc0({
      parentHandle: t.parentHandle,
      task: t.task,
      composerDataService: e
    }),
    s = i?.blocking === !0;
  if (!s && !r.isBlocking) return;
  const o = dIt(r.handle, t.services);
  return o === void 0 ? {
    kind: s && C1l(i.clientSideTool) === "question" ? "question" : "approval"
  } : {
    kind: o.kind === "question" ? "question" : "approval",
    summary: o.summary
  };
}
function oc0(t) {
  const e = t.composerDataService.getPendingUserDecisionGroup(t.handle);
  if (t.approval === void 0) return e[0];
  const n = t.composerDataService.getToolFormer(t.handle);
  return e.find(i => n?.getBubbleIdByToolCallId(i.toolCallId) === t.approval?.bubbleId);
}
function ac0(t) {
  if (t.decision.clientSideTool === St.ASK_QUESTION) return !1;
  const n = t.services.composerDataService.getToolFormer(t.handle)?.getBubbleIdByToolCallId(t.decision.toolCallId);
  if (n && t.decision.clientSideTool === St.RUN_TERMINAL_COMMAND_V2) {
    const i = t.services.toolCallHumanReviewService.getTerminalReviewModelForBubble(t.handle, n);
    if (i) return i.setSelectedOption(EA.RUN), !0;
  }
  if (n && (t.decision.clientSideTool === St.MCP || t.decision.clientSideTool === St.CALL_MCP_TOOL)) {
    const i = t.services.toolCallHumanReviewService.getMCPReviewModelForBubble(t.handle, n);
    if (i) return i.setSelectedOption(xO.RUN), !0;
  }
  return t.decision.accept(), !0;
}
function E1l(t) {
  const e = oc0({
    handle: t.handle,
    approval: t.approval,
    composerDataService: t.services.composerDataService
  });
  if (e !== void 0) return ac0({
    handle: t.handle,
    decision: e,
    services: t.services
  });
  if (t.approval?.kind === "terminal") {
    const n = t.services.toolCallHumanReviewService.getTerminalReviewModelForBubble(t.handle, t.approval.bubbleId);
    return n ? (n.setSelectedOption(EA.RUN), !0) : !1;
  }
  if (t.approval?.kind === "edit") {
    const n = t.services.toolCallHumanReviewService.getEditReviewModelForBubble(t.handle, t.approval.bubbleId);
    return n ? (n.setSelectedOption(OB.ACCEPT), !0) : !1;
  }
  if (t.approval?.kind === "mcp") {
    const n = t.services.toolCallHumanReviewService.getMCPReviewModelForBubble(t.handle, t.approval.bubbleId);
    return n ? (n.setSelectedOption(xO.RUN), !0) : !1;
  }
  return !1;
}
var TYt = L({
    "pendingSubagentApproval.js"() {
      "use strict";

      E(), _i(), Lu(), og(), uze(), Lps(), pEt(), cIt(), Dqe(), oFf(), Fbe(), ePn();
    }
  }),
  mFf = {};
fa(mFf, {
  EditFileReviewModel: () => tPn,
  EditToolHumanReviewOption: () => OB,
  EditToolReviewResultType: () => Tle,
  IToolCallHumanReviewService: () => TX,
  MCPApprovalType: () => vZa,
  MCPToolHumanReviewOption: () => xO,
  MCPToolReviewModel: () => nPn,
  MCPToolReviewResultType: () => DJ,
  PlanReviewModel: () => IYt,
  PlanToolHumanReviewOption: () => aie,
  ReviewModel: () => EYt,
  TerminalApprovalType: () => _zt,
  TerminalToolHumanReviewOption: () => EA,
  TerminalToolReviewModel: () => I2i,
  TerminalToolReviewResultType: () => Rie,
  ToolCallHumanReviewKind: () => hPe,
  ToolCallHumanReviewService: () => E2i,
  ToolCallHumanReviewStatus: () => fv,
  WebFetchToolHumanReviewOption: () => dJ,
  WebFetchToolReviewModel: () => iPn
});