function I7h(e, t) {
  let n = Psr.get(e),
    i = !1;
  (!n || n.length !== e.length) && (n = E7h(e), Psr.set(e, n), i = !0);
  const r = n.byId.get(t);
  if (r?.composerId === t) return r;
  if (i) return;
  const s = xl(e);
  let o = -1;
  for (let c = 0; c < s.length; c++) if (s[c].composerId === t) {
    o = c;
    break;
  }
  const a = o === -1 ? void 0 : e[o];
  return (a || r) && Psr.set(e, E7h(e)), a;
}
function E4n(e, t) {
  const n = e.allComposersData.allComposers;
  return T4n(n), yr(() => I7h(n, t));
}
function BO_(e, t) {
  if (!t) return !1;
  T4n(t);
  let n;
  for (const i of xl(t)) {
    const r = e.getComposerDataIfLoadedReactive(i);
    if (r) {
      if (r.hasBlockingPendingActions) return !0;
      continue;
    }
    n === void 0 && (n = e.allComposersData.allComposers, T4n(n));
    const s = n;
    if (yr(() => I7h(s, i))?.hasBlockingPendingActions) return !0;
  }
  return !1;
}
function x7h(e) {
  return e.backgroundComposerStatus === yo.RUNNING || e.backgroundComposerStatus === yo.CREATING || e.loadedComposerStatus === "generating";
}
function u2o(e, t) {
  const n = t?.trim();
  if (!n) return;
  const i = e.data.backgroundComposers;
  return T4n(i), yr(() => i.find(r => r.bcId === n))?.status;
}
function A7h(e, t, n) {
  const i = e.getComposerDataIfLoaded(t),
    r = E4n(e, t);
  let s = r?.hasBlockingPendingActions ?? !1;
  if (!s) try {
    const p = e.getHandleIfLoaded(t);
    p && e.getIsBlockingUserDecision(p) && (s = !0);
  } catch {}
  const o = r?.createdFromBackgroundAgent?.bcId,
    a = x7h({
      backgroundComposerStatus: n(o),
      loadedComposerStatus: i?.status
    }),
    c = r?.isDraft ?? !1,
    l = r?.isArchived ?? !1,
    u = t.startsWith(MTt) || !!i?.subagentInfo?.parentComposerId;
  return {
    isBlocked: s,
    isGenerating: a,
    isDraft: c,
    isArchived: l,
    isSubagent: u,
    isCloudAgent: !!o
  };
}
function Dsr(e, t, n) {
  return n ? A7h(e, n, i => u2o(t, i)) : {
    isBlocked: !1,
    isGenerating: !1,
    isDraft: !1,
    isArchived: !1
  };
}
function UO_(e, t, n) {
  const i = t.data.backgroundComposers;
  T4n(i);
  const r = yr(() => {
      const a = new Map();
      for (const c of i) c.bcId && !a.has(c.bcId) && a.set(c.bcId, c);
      return a;
    }),
    s = a => {
      const c = a?.trim();
      return c ? r.get(c)?.status : void 0;
    },
    o = new Map();
  for (const a of n) !a || o.has(a) || o.set(a, A7h(e, a, s));
  return o;
}
var Psr,
  KKt = W({
    "composerStateUtils.js"() {
      "use strict";

      I(), ti(), zy(), Rp(), C4n(), Psr = new WeakMap();
    }
  });
function $O_(e) {
  return e.replace(/[-_]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\b\w/g, t => t.toUpperCase());
}
function HO_(e) {
  return e.params?.tools?.[0]?.serverId || e.params?.tools?.[0]?.serverName || e.params?.server?.name;
}
function WO_(e) {
  return e.params?.tools?.[0]?.name;
}
function R7h(e) {
  const t = e.toolName?.trim();
  if (!t) return;
  const n = e.serverName?.trim(),
    i = $O_(t);
  return n ? `Run ${i} in ${n}` : `Run ${i}`;
}
function Lsr(e, t) {
  const n = e.trim();
  return n ? t?.find(r => r.identifier === n || r.name === n)?.name.trim() || n : "";
}
function GO_(e) {
  const t = e.serverIdentifier?.trim();
  return t ? `Authenticate ${Lsr(t, e.servers)}` : "Authenticate MCP server";
}
var M7h = W({
  "mcpToolDisplay.js"() {
    "use strict";

    I();
  }
});
function DTt(e) {
  return e.trim().toLowerCase();
}
function jO_(e) {
  const t = e.trim();
  if (!t) return null;
  const n = t.indexOf(nrt);
  if (n === -1) return DTt(t);
  const i = t.substring(0, n),
    r = t.substring(n + 1);
  if (!i || !r) return null;
  const s = i === Wx ? Wx : DTt(i),
    o = r === Wx ? Wx : DTt(r);
  return `${s}${nrt}${o}`;
}
function ppe(e, t) {
  if (e.length === 0) return {
    valid: !1,
    error: "Name cannot be empty"
  };
  if (e.length > 256) return t?.warn(`[MCP] Name too long (${e.length} chars): ${e.substring(0, 50)}...`), {
    valid: !1,
    error: `Name too long (${e.length} characters, maximum 256)`
  };
  if (e.trim().length === 0) return {
    valid: !1,
    error: "Name cannot be empty or only whitespace"
  };
  for (const n of N7h) if (e.includes(n)) return {
    valid: !1,
    error: `Name cannot contain ${n} character`
  };
  return {
    valid: !0
  };
}
function D7h(e, t) {
  const n = e === Wx ? Wx : DTt(e),
    i = t === Wx ? Wx : DTt(t);
  if (n !== Wx) {
    const r = ppe(n);
    if (!r.valid) throw new Error(`Invalid server ID: ${r.error}`);
  }
  if (i !== Wx) {
    const r = ppe(i);
    if (!r.valid) throw new Error(`Invalid tool name: ${r.error}`);
  }
  return `${n}${nrt}${i}`;
}
function d2o(e, t) {
  const n = e === Wx ? Wx : DTt(e),
    i = t === Wx ? Wx : DTt(t);
  return n !== Wx && !ppe(n).valid || i !== Wx && !ppe(i).valid ? null : `${n}${nrt}${i}`;
}
function P7h(e) {
  const t = e.indexOf(nrt);
  if (t === -1) return null;
  const n = e.substring(0, t),
    i = e.substring(t + 1);
  return !n || !i ? null : n === Wx ? i === Wx ? {
    serverId: Wx,
    toolName: Wx
  } : ppe(i).valid ? {
    serverId: Wx,
    toolName: i
  } : null : ppe(n).valid ? i === Wx ? {
    serverId: n,
    toolName: Wx
  } : ppe(i).valid ? {
    serverId: n,
    toolName: i
  } : null : null;
}
function VO_(e, t, n, i) {
  const r = P7h(n);
  if (!r) return i?.warn(`Invalid MCP allowlist entry: ${n}`), !1;
  const s = t.toLowerCase(),
    o = r.toolName.toLowerCase();
  return r.serverId === Wx ? r.toolName === Wx ? !0 : o === s : e.toLowerCase() !== r.serverId.toLowerCase() ? !1 : r.toolName === Wx ? !0 : o === s;
}
function h2o(e) {
  const {
      serverId: t,
      toolName: n,
      allowlist: i
    } = e,
    r = ppe(n),
    s = ppe(t);
  return !r.valid || !s.valid ? !1 : i.some(o => VO_(t, n, o));
}
function p2o(e, t, n, i) {
  const r = ppe(e),
    s = ppe(t);
  if (!r.valid || !s.valid) return i?.error(`Cannot add MCP names with reserved characters to allowlist - serverId: '${t}', toolName: '${e}'`), n;
  const o = D7h(t, e);
  if (n.some(c => c.toLowerCase() === o)) return n;
  const a = D7h(t, Wx);
  return n.some(c => c.toLowerCase() === a) ? n : [...n, o];
}
function L7h(e, t) {
  const n = [];
  for (const i of e) t.includes(i.name) && i.args.length > 0 && i.args[0].type === "word" ? n.push(i.name + " " + i.args[0].value) : n.push(i.name);
  return [...new Set(n)];
}
var nrt,
  Wx,
  N7h,
  YKt = W({
    "toolUtils.js"() {
      "use strict";

      I(), nrt = ":", Wx = "*", N7h = [nrt, Wx];
    }
  });
function vH(e, t) {
  return t.getComposerData(e)?.capabilities.find(i => {
    const r = i;
    return r.type === fs.TOOL_FORMER && typeof r.pendingDecisions == "function" && typeof r.getBubbleData == "function" && typeof r.getBubbleIdByToolCallId == "function" && typeof r.getPendingUserDecisionGroup == "function";
  });
}
function O7h(e, t) {
  return e?.trim().toLowerCase() === t;
}
function qO_(e, t) {
  const n = e?.params,
    i = n?.parsingResult;
  if (i !== void 0 && !i.parsingFailed) {
    const s = t.cachedServerConfig?.runTerminalServerConfig?.compositeShellCommands ?? [],
      o = L7h(i.executableCommands, s);
    if (o.length > 0) return `Run ${o.join(", ")}`;
  }
  const r = n?.command?.trim();
  return r && r.length > 0 ? `Run ${r}` : "Run terminal command";
}
function F7h(e, t, n, i) {
  if (e === ct.RUN_TERMINAL_COMMAND_V2 && t?.tool === ct.RUN_TERMINAL_COMMAND_V2) return qO_(t, n);
  if (e === ct.MCP || e === ct.CALL_MCP_TOOL) {
    if (t?.tool === ct.MCP) {
      const r = HO_(t);
      return R7h({
        toolName: WO_(t),
        serverName: r ? Lsr(r, i) : void 0
      }) ?? "Run MCP tool";
    }
    if (t?.tool === ct.CALL_MCP_TOOL) {
      const r = t.params?.server;
      return R7h({
        toolName: t.params?.toolName,
        serverName: r ? Lsr(r, i) : void 0
      }) ?? "Run MCP tool";
    }
    return "Run MCP tool";
  }
  return e === ct.MCP_AUTH && t?.tool === ct.MCP_AUTH ? GO_({
    serverIdentifier: t.params?.serverIdentifier,
    servers: i
  }) : e === ct.EDIT_FILE || e === ct.EDIT_FILE_V2 ? "Edit file" : e === ct.DELETE_FILE ? "Delete file" : e === ct.ASK_QUESTION ? "Answer question" : "Waiting for approval";
}
function m2o(e) {
  return e === ct.RUN_TERMINAL_COMMAND_V2 ? "terminal" : e === ct.MCP || e === ct.CALL_MCP_TOOL ? "mcp" : e === ct.MCP_AUTH ? "mcp-auth" : e === ct.EDIT_FILE || e === ct.EDIT_FILE_V2 || e === ct.DELETE_FILE ? "edit" : e === ct.ASK_QUESTION ? "question" : "other";
}
function B7h(e) {
  return e === ct.MCP_AUTH ? "Authenticate" : e === ct.ASK_QUESTION ? "Answer" : "Allow";
}
function zO_(e) {
  const t = e.toolFormer.getBubbleIdByToolCallId(e.decision.toolCallId);
  if (!t) return;
  const n = e.toolFormer.getBubbleData(t);
  return {
    kind: m2o(e.decision.clientSideTool),
    summary: F7h(e.decision.clientSideTool, n, e.services.aiServerConfigService, e.services.mcpServers),
    bubbleId: t,
    canApprove: e.decision.clientSideTool !== ct.ASK_QUESTION,
    actionLabel: B7h(e.decision.clientSideTool)
  };
}
function KO_(e) {
  const t = e.additionalData;
  return O7h(t?.reviewData?.status, "requested") ? e.tool === ct.RUN_TERMINAL_COMMAND_V2 || e.tool === ct.MCP || e.tool === ct.CALL_MCP_TOOL ? O7h(t?.status, "pending") : e.tool === ct.EDIT_FILE || e.tool === ct.EDIT_FILE_V2 || e.tool === ct.DELETE_FILE : !1;
}
function g2o(e) {
  for (const t of e.services.composerDataService.getLoadedConversation(e.handle)) {
    const n = t.toolFormerData;
    if (!(!n || !KO_(n))) return {
      kind: m2o(n.tool),
      summary: F7h(n.tool, n, e.services.aiServerConfigService, e.services.mcpServers),
      bubbleId: t.bubbleId,
      canApprove: n.tool !== ct.ASK_QUESTION,
      actionLabel: B7h(n.tool)
    };
  }
}
function I4n(e, t) {
  if (!e) return;
  const n = vH(e, t.composerDataService);
  if (!n) return g2o({
    handle: e,
    services: t
  });
  const i = n.getPendingUserDecisionGroup()()[0];
  return i !== void 0 ? zO_({
    toolFormer: n,
    decision: i,
    services: t
  }) ?? g2o({
    handle: e,
    services: t
  }) : g2o({
    handle: e,
    services: t
  });
}
function* YO_(e, t) {
  const n = gNe(e, t);
  n !== void 0 && (yield n);
  const i = t.additionalData?.composerData?.composerId?.trim();
  i && (yield x5n(e, i));
  const r = t.toolCallId.trim();
  r && (yield x5n(e, `${MTt}${r}`));
}
function XO_(e) {
  const t = yr(() => e.parentHandle.data.conversationState),
    n = e.task.toolCallId.trim() || void 0,
    i = new Set();
  let r;
  for (const s of YO_(t, e.task)) {
    if (i.has(s)) continue;
    i.add(s);
    const o = e.composerDataService.getHandleIfLoadedReactive(s);
    if (o === void 0) {
      r ??= E4n(e.composerDataService, s);
      continue;
    }
    if (I5n(o, n)) return {
      handle: o,
      isBlocking: o.data.hasBlockingPendingActions === !0
    };
  }
  return {
    handle: void 0,
    isBlocking: r?.hasBlockingPendingActions === !0 && e.parentHandle.data.status === "generating"
  };
}
function ZO_(e) {
  const {
      composerDataService: t
    } = e.services,
    i = yr(() => vH(e.parentHandle, t))?.pendingDecisions().pendingDecisions[e.taskBubbleId],
    r = XO_({
      parentHandle: e.parentHandle,
      task: e.task,
      composerDataService: t
    }),
    s = i?.blocking === !0;
  if (!s && !r.isBlocking) return;
  const o = I4n(r.handle, e.services);
  return o === void 0 ? {
    kind: s && m2o(i.clientSideTool) === "question" ? "question" : "approval"
  } : {
    kind: o.kind === "question" ? "question" : "approval",
    summary: o.summary
  };
}
function QO_(e) {
  const t = e.composerDataService.getPendingUserDecisionGroup(e.handle);
  if (e.approval === void 0) return t[0];
  const n = e.composerDataService.getToolFormer(e.handle);
  return t.find(i => n?.getBubbleIdByToolCallId(i.toolCallId) === e.approval?.bubbleId);
}
function JO_(e) {
  if (e.decision.clientSideTool === ct.ASK_QUESTION) return !1;
  const n = e.services.composerDataService.getToolFormer(e.handle)?.getBubbleIdByToolCallId(e.decision.toolCallId);
  if (n && e.decision.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2) {
    const i = e.services.toolCallHumanReviewService.getTerminalReviewModelForBubble(e.handle, n);
    if (i) return i.setSelectedOption(cT.RUN), !0;
  }
  if (n && (e.decision.clientSideTool === ct.MCP || e.decision.clientSideTool === ct.CALL_MCP_TOOL)) {
    const i = e.services.toolCallHumanReviewService.getMCPReviewModelForBubble(e.handle, n);
    if (i) return i.setSelectedOption(KD.RUN), !0;
  }
  return e.decision.accept(), !0;
}
function U7h(e) {
  const t = QO_({
    handle: e.handle,
    approval: e.approval,
    composerDataService: e.services.composerDataService
  });
  if (t !== void 0) return JO_({
    handle: e.handle,
    decision: t,
    services: e.services
  });
  if (e.approval?.kind === "terminal") {
    const n = e.services.toolCallHumanReviewService.getTerminalReviewModelForBubble(e.handle, e.approval.bubbleId);
    return n ? (n.setSelectedOption(cT.RUN), !0) : !1;
  }
  if (e.approval?.kind === "edit") {
    const n = e.services.toolCallHumanReviewService.getEditReviewModelForBubble(e.handle, e.approval.bubbleId);
    return n ? (n.setSelectedOption(kF.ACCEPT), !0) : !1;
  }
  if (e.approval?.kind === "mcp") {
    const n = e.services.toolCallHumanReviewService.getMCPReviewModelForBubble(e.handle, e.approval.bubbleId);
    return n ? (n.setSelectedOption(KD.RUN), !0) : !1;
  }
  return !1;
}
var x4n = W({
    "pendingSubagentApproval.js"() {
      "use strict";

      I(), ti(), uu(), qm(), cit(), l2o(), s1t(), KKt(), n7e(), M7h(), W7e(), YKt();
    }
  }),
  $7h = {};
rc($7h, {
  EditFileReviewModel: () => XKt,
  EditToolHumanReviewOption: () => kF,
  EditToolReviewResultType: () => zZ,
  IToolCallHumanReviewService: () => yz,
  MCPApprovalType: () => lgo,
  MCPToolHumanReviewOption: () => KD,
  MCPToolReviewModel: () => ZKt,
  MCPToolReviewResultType: () => nj,
  PlanReviewModel: () => LTt,
  PlanToolHumanReviewOption: () => Wq,
  ReviewModel: () => PTt,
  TerminalApprovalType: () => OCt,
  TerminalToolHumanReviewOption: () => cT,
  TerminalToolReviewModel: () => R4n,
  TerminalToolReviewResultType: () => Sz,
  ToolCallHumanReviewKind: () => Sbe,
  ToolCallHumanReviewService: () => A4n,
  ToolCallHumanReviewStatus: () => pg,
  WebFetchToolHumanReviewOption: () => FG,
  WebFetchToolReviewModel: () => QKt
});