var Pzm,
  Mzm,
  Dzm,
  kQa,
  Nzm,
  Lzm,
  KI = L({
    "tiptapRichText.js"() {
      "use strict";

      E(), Rt(), Ng(), KCi(), Pzm = Ge.object({
        label: Ge.string().optional(),
        rawText: Ge.string().optional(),
        uuid: Ge.string().optional()
      }), Mzm = Ge.object({
        name: Ge.string().optional()
      }), Dzm = Ge.object({
        commandName: Ge.string().optional(),
        commandContent: Ge.string().optional(),
        agentId: Ge.string().optional(),
        name: Ge.string().optional(),
        subagentName: Ge.string().optional(),
        label: Ge.string().optional(),
        relativeWorkspacePath: Ge.string().optional(),
        startLineNumber: Ge.number().optional(),
        lines: Ge.array(Ge.string()).optional()
      }).passthrough(), kQa = Ge.lazy(() => Ge.object({
        type: Ge.string().optional(),
        text: Ge.string().optional(),
        children: Ge.array(kQa).optional(),
        data: Dzm.optional()
      }).passthrough()), Nzm = Ge.object({
        root: Ge.object({
          children: Ge.array(kQa)
        }).passthrough()
      }).passthrough(), Lzm = new Set(["slash-command", "past-chat", "subagent-pill", "code-chunk"]);
    }
  });
function bwk(t) {
  let e = 0;
  for (; e < t.length;) {
    const n = t.indexOf(Cts, e);
    if (n === -1) return -1;
    const i = t.lastIndexOf(`
`, n - 1) + 1;
    if (t.slice(i, n).trim().length === 0) return n;
    e = n + Cts.length;
  }
  return -1;
}
function wts(t) {
  const e = bwk(t);
  if (e === -1) return t;
  const n = t.lastIndexOf(wQa);
  if (n < e + Cts.length) return t.slice(0, e).trimEnd();
  const i = n + wQa.length;
  return t.slice(0, e).trimEnd() + t.slice(i);
}
var Cts,
  wQa,
  Tts = L({
    "stripReproductionSteps.js"() {
      "use strict";

      E(), Cts = "<reproduction_steps>", wQa = "</reproduction_steps>";
    }
  });
function Ets(t) {
  const e = t.result?.result;
  return e?.case === "success" && e.value.workerBcId.trim() === $zm;
}
function Ozm(t) {
  const e = t.result?.result;
  return Ets(t) && e?.case === "success" && e.value.deliveredAs !== Hzm;
}
function ywk(t) {
  switch (t) {
    case _Tr.REQUIRED:
      return "required";
    case _Tr.DENIED:
      return "denied";
    default:
      return;
  }
}
function Swk(t, e) {
  const n = e?.trim();
  if (n) return n;
  const i = t.trim().split(/\r?\n/, 1)[0]?.trim() ?? "";
  return i.length <= CQa ? i : `${i.slice(0, CQa - 1)}\u2026`;
}
function Fzm(t, e, n, i, r = {}) {
  const s = t.clone();
  return s.tool = {
    case: "taskToolCall",
    value: new dyt({
      args: e,
      result: n,
      cloudAgentBcId: i
    })
  }, {
    ...r,
    toolCall: s,
    coordinatorWorker: !0
  };
}
function kwk(t) {
  if (t.tool.case !== "createAgentToolCall") return {
    toolCall: t,
    coordinatorWorker: !1
  };
  const e = t.tool.value,
    n = e.args?.prompt ?? "",
    i = e.result?.result,
    r = i?.case === "success" ? i.value.agentId : void 0,
    s = r?.trim() || e.args?.toolCallId?.trim() || t.toolCallId?.trim() || void 0;
  let o, a;
  return i?.case === "success" ? o = new Kke({
    result: {
      case: "success",
      value: new uyt({
        agentId: r,
        isBackground: !0
      })
    }
  }) : i?.case === "error" && (o = new Kke({
    result: {
      case: "error",
      value: new Zsi({
        error: i.value.error
      })
    }
  }), a = ywk(i.value.placementApprovalState)), Fzm(t, new WBt({
    description: Swk(n, e.args?.name),
    prompt: n,
    model: e.args?.model,
    agentId: s,
    environment: bve.CLOUD
  }), o, r, {
    placementApproval: a
  });
}
function wwk(t, e) {
  if (t.tool.case !== "sendToAgentToolCall") return {
    toolCall: t,
    coordinatorWorker: !1
  };
  const n = t.tool.value,
    i = n.args?.message ?? "",
    r = n.result?.result,
    s = n.args?.agentId.trim() ?? "";
  if (Ets(n)) return {
    toolCall: t,
    coordinatorWorker: !1
  };
  const o = e.parentAgentId?.trim() || void 0,
    a = s === jzm || o !== void 0 && s === o,
    l = a ? void 0 : s || (r?.case === "success" ? r.value.workerBcId.trim() : "") || void 0;
  let c;
  return r?.case === "success" ? c = new Kke({
    result: {
      case: "success",
      value: new uyt({
        agentId: l,
        isBackground: !0,
        backgroundReason: FAe.QUEUED_FOLLOW_UP
      })
    }
  }) : r?.case === "error" && (c = new Kke({
    result: {
      case: "error",
      value: new Zsi({
        error: r.value.error
      })
    }
  })), Fzm(t, new WBt({
    description: n.args?.title.trim() || Uzm,
    prompt: i,
    agentId: l,
    environment: bve.CLOUD
  }), c, l, a ? {
    targetsParent: a
  } : {});
}
function Bzm(t, e = {}) {
  return t.tool.case === "createAgentToolCall" ? kwk(t) : t.tool.case === "sendToAgentToolCall" ? wwk(t, e) : {
    toolCall: t,
    coordinatorWorker: !1
  };
}
var CQa,
  Uzm,
  jzm,
  $zm,
  Hzm,
  YCi = L({
    "coordinatorAgentTaskProjection.js"() {
      "use strict";

      E(), _a(), Su(), KLd(), Dte(), CQa = 80, Uzm = "Agent follow-up", jzm = "parent", $zm = "mainBot", Hzm = "progress";
    }
  });
function aTt(t, e) {
  switch (t) {
    case "fileSelections":
    case "terminalFiles":
      return st.revive(e.uri).toString();
    case "selections":
    case "terminalSelections":
      return zzm(e);
    case "selectedDocs":
      return e.docId;
    case "composers":
      return e.composerId;
    case "cursorRules":
      return e.filename;
    case "cursorCommands":
      return e.filename;
    case "selectedImages":
      return e.path;
    case "selectedDocuments":
      return e.uuid;
    case "selectedVideos":
      return e.uuid;
    case "externalLinks":
      return e.url;
    case "gitPRDiffSelections":
      return e.uuid || JSON.stringify({
        prUrl: e.prUrl,
        filePath: e.filePath,
        startLine: e.startLine,
        endLine: e.endLine
      });
    case "selectedPullRequests":
      {
        const n = e;
        return n.url || `pr-${n.number ?? n.id}`;
      }
    case "uiElementSelections":
      return e.xpath;
    case "consoleLogs":
      return e.uuid || JSON.stringify({
        message: e.message,
        timestamp: e.timestamp
      });
    case "subagentSelections":
      return e.name;
    case "browserSelections":
      return e.browserId;
    default:
      {
        const {
          uuid: n,
          ...i
        } = e;
        return JSON.stringify(i);
      }
  }
}
function fzt(t, e, n) {
  return !e && !n ? !0 : !e || !n ? !1 : aTt(t, e) === aTt(t, n);
}
function Ly() {
  const t = {};
  return lTt.forEach(e => {
    rie(e) ? t[e] = [] : t[e] = void 0;
  }), {
    ...t,
    extraContext: [],
    mentions: Wzm()
  };
}
function Wzm() {
  const t = {};
  return lTt.forEach(e => {
    rie(e) ? t[e] = {} : t[e] = [];
  }), t;
}
function Gzm(t) {
  return {
    ...Ly(),
    ...t
  };
}
function XCi(t) {
  if (!t) return !1;
  const e = Vzm.some(i => (t[i]?.length ?? 0) > 0),
    n = Kzm.some(i => t[i] === !0);
  return e || n;
}
var qzm,
  lTt,
  rie,
  zzm,
  Vzm,
  Kzm,
  IM = L({
    "selectedContextData.js"() {
      "use strict";

      E(), Sn(), qzm = ["composers", "selectedCommits", "selectedPullRequests", "gitDiff", "gitDiffFromBranchToMain", "selectedImages", "selectedDocuments", "selectedVideos", "folderSelections", "fileSelections", "terminalFiles", "selections", "terminalSelections", "selectedDocs", "externalLinks", "diffHistory", "cursorRules", "cursorCommands", "uiElementSelections", "consoleLogs", "ideEditorsState", "gitPRDiffSelections", "subagentSelections", "browserSelections"], lTt = qzm, rie = t => ["selections", "fileSelections", "folderSelections", "selectedDocs", "selectedCommits", "selectedPullRequests", "terminalSelections", "terminalFiles", "externalLinks", "selectedImages", "selectedDocuments", "selectedVideos", "composers", "cursorRules", "cursorCommands", "gitPRDiffSelections", "subagentSelections", "browserSelections"].includes(t), zzm = t => JSON.stringify({
        uri: st.revive(t.uri).toString(),
        range: t.range,
        text: t.text
      }), Vzm = ["selections", "fileSelections", "folderSelections", "terminalSelections", "terminalFiles", "cursorRules", "cursorCommands", "selectedCommits", "selectedPullRequests", "selectedDocs", "externalLinks", "selectedImages", "selectedDocuments", "selectedVideos", "composers", "symbols", "gitPRDiffSelections", "uiElementSelections", "consoleLogs", "workflows", "subagentSelections", "browserSelections", "extraContext"], Kzm = ["gitDiff", "gitDiffFromBranchToMain", "ideEditorsState"];
    }
  });
function Cwk(t) {
  return TQa(t, "agent_id") ?? TQa(t, "task_id");
}
function Twk(t) {
  return TQa(t, "title");
}
function TQa(t, e) {
  if (!t) return;
  const n = Ewk(t);
  for (const i of n.split(`
`)) {
    const r = i.trim();
    if (!r.startsWith(`${e}:`)) continue;
    const s = r.slice(e.length + 1).trim();
    if (s.length > 0) return s;
  }
}
function Ewk(t) {
  const e = [Yzm, Xzm];
  for (const n of e) {
    const i = new RegExp(`<${n}>\\s*([\\s\\S]*?)\\s*</${n}>`, "m"),
      r = t.match(i);
    if (r?.[1] !== void 0) return r[1].trim();
  }
  return t.trim();
}
var Yzm,
  Xzm,
  Iwk = L({
    "metaParentCompletionProtocol.js"() {
      "use strict";

      E(), Yzm = "agent_notification", Xzm = "task_notification";
    }
  });
function dPe(t) {
  return !t || t.type !== qr.HUMAN || t.isSimulatedMsg !== !0 ? !1 : t.simulatedMsgReason === Ou.BACKGROUND_TASK_COMPLETION;
}
function xwk(t, e) {
  if (!t) return;
  if (e?.allowTurnDurationFallback !== !1 && t.turnDurationMs !== void 0 && t.turnDurationMs > 0) return t.turnDurationMs;
  if (t.thinkingDurationMs !== void 0 && t.thinkingDurationMs > 0) return t.thinkingDurationMs;
  const n = t.timingInfo;
  if (n) {
    const i = [[n.clientStartTime, n.clientEndTime], [n.serverStartTime, n.serverEndTime], [n.clientStartTime, n.clientSettleTime], [n.serverStartTime, n.serverRequestSentTime]];
    for (const [r, s] of i) if (r !== void 0 && s !== void 0 && s > r) return s - r;
  }
  if (t.stepDurationMs !== void 0 && t.stepDurationMs > 0) return t.stepDurationMs;
}
function Awk(t, e) {
  let n = 0,
    i = 0,
    r = 0;
  for (const s of t) n += s?.stepDurationMs ?? 0, i += s?.thinkingDurationMs ?? 0, e?.allowTurnDurationFallback !== !1 && (r = Math.max(r, s?.turnDurationMs ?? 0));
  if (n > 0 || i > 0) return Math.max(r, n, i);
  for (let s = t.length - 1; s >= 0; s--) {
    const o = xwk(t[s], e);
    if (o !== void 0) return o;
  }
}
var QCi = L({
  "turnCollapsing.js"() {
    "use strict";

    E(), ju(), Su();
  }
});
function Rwk(t) {
  if (!t) return;
  const e = t.indexOf(RQa);
  if (e === -1) return;
  const n = e + RQa.length,
    i = t.indexOf(eVm, n);
  if (i === -1 || i < n) return;
  const r = t.slice(n, i).trim();
  return r.length > 0 ? r : void 0;
}
function Pwk(t) {
  const e = Rwk(t);
  return {
    detail: e ?? t,
    hasUserVisibleHighLevelSummary: e !== void 0
  };
}
function EQa(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function Mwk(t) {
  const e = {},
    n = [];
  let i = !1;
  const r = () => {
    if (!i) return;
    const s = n.join(`
`).trim();
    s.length > 0 && (e.detail = s), n.length = 0, i = !1;
  };
  for (const s of t.replace(/\r\n/g, `
`).split(`
`)) {
    const o = s.trimEnd(),
      a = o.match(/^detail:(?:\s*(.*))?$/);
    if (a) {
      r(), i = !0;
      const c = EQa(a[1]);
      c && n.push(c);
      continue;
    }
    const l = o.match(Jzm);
    if (l) {
      r();
      const [, c, u] = l,
        d = EQa(u);
      switch (c) {
        case "kind":
          (d === "shell" || d === "subagent") && (e.kind = d);
          break;
        case "status":
          (d === "success" || d === "error" || d === "aborted" || d === "unknown") && (e.status = d);
          break;
        case "reason":
          e.reason = d;
          break;
        case "task_id":
          e.taskId = d;
          break;
        case "tool_call_id":
          e.toolCallId = d;
          break;
        case "agent_id":
          e.agentId = d;
          break;
        case "title":
          e.title = d;
          break;
        case "output_path":
          e.outputPath = d;
          break;
      }
      continue;
    }
    i && n.push(s);
  }
  return r(), e.kind || e.status || e.taskId || e.title || e.detail ? e : void 0;
}
function Its(t) {
  if (!t || !dPe(t)) return;
  const e = t.text;
  if (!e) return;
  const n = e.match(Zzm);
  return n ? Mwk((n[1] ?? "").trim()) : void 0;
}
function IQa(t) {
  const e = Its(t);
  if (e?.kind !== "subagent" || e.taskId === void 0) return;
  const n = Pwk(e.detail);
  return {
    kind: "subagent",
    status: e.status ?? "unknown",
    taskId: e.taskId,
    title: e.title,
    detail: n.detail,
    outputPath: e.outputPath,
    ...(n.hasUserVisibleHighLevelSummary ? {
      hasUserVisibleHighLevelSummary: !0
    } : {})
  };
}
function xQa(t) {
  if (t?.simulatedMessageMetadata?.suppressUIDisplay === !0) return;
  const e = IQa(t);
  if (!e?.detail || e.status === "aborted") return;
  const n = EQa(t?.simulatedMessageMetadata?.title);
  return n !== void 0 ? {
    ...e,
    metadataTitle: n
  } : e;
}
function Qzm(t) {
  if (!dPe(t)) return;
  const e = t?.simulatedMessageMetadata?.title,
    n = e?.trim() ? void 0 : IQa(t)?.title ?? Twk(t?.text);
  return rvp({
    metadataTitle: e,
    parsedTitle: n
  });
}
function AQa(t) {
  const e = Its(t),
    n = e?.agentId ?? e?.taskId;
  if (!(e?.kind !== "subagent" || e.reason !== "worker_message" || n === void 0)) return {
    agentId: n,
    title: e.title,
    message: e.detail
  };
}
function xts(t) {
  if (!dPe(t)) return;
  const e = t?.simulatedMessageMetadata?.taskId?.trim();
  if (e !== void 0 && e.length > 0) return e;
  const n = IQa(t)?.taskId ?? Cwk(t?.text);
  return n && n.length > 0 ? n : void 0;
}
function Dwk(t) {
  const e = t?.match(/^\s*kind:\s*(shell|subagent)\s*$/im)?.[1]?.toLowerCase();
  switch (e) {
    case "shell":
    case "subagent":
      return e;
    default:
      return;
  }
}
function Nwk(t) {
  const e = t?.match(/^\s*status:\s*(success|error|aborted|unknown)\s*$/im)?.[1]?.toLowerCase();
  switch (e) {
    case "success":
    case "error":
    case "aborted":
    case "unknown":
      return e;
    default:
      return;
  }
}
function Lwk(t, e) {
  return dPe(t) ? ivp({
    status: e?.status ?? Nwk(t?.text),
    taskId: e?.taskId
  }) : "Finished";
}
function Ats(t) {
  if (dPe(t)) return Its(t)?.kind ?? Dwk(t?.text);
}
function Owk(t) {
  return GAa(Kjr(Ats(t)));
}
function Fwk(t) {
  const e = Its(t);
  return Lwk(t, e);
}
function Bwk(t) {
  const e = t.additionalData?.subagentComposerId?.trim();
  if (e && e.length > 0) return e;
  const n = t.additionalData?.composerData?.composerId?.trim();
  return n && n.length > 0 ? n : void 0;
}
function Rts(t) {
  switch (t?.environment) {
    case bve.CLOUD:
      return "cloud";
    case bve.LOCAL:
      return "local";
    case bve.UNSPECIFIED:
    case void 0:
      return;
    default:
      return;
  }
}
function Uwk(t, e, n) {
  if (e) {
    const i = t.getComposerDataIfLoaded(e)?.name?.trim();
    if (i && i.length > 0) return i;
    const r = t.allComposersData.allComposers.find(s => s.composerId === e)?.name?.trim();
    if (r && r.length > 0) return r;
  }
  return n;
}
function jwk(t, e) {
  if (!dPe(e) || e?.simulatedMessageMetadata?.suppressUIDisplay === !0) return;
  const n = Qzm(e);
  if (n) return n;
  const i = xts(e);
  return Uwk(t, i, i);
}
var Zzm,
  Jzm,
  RQa,
  eVm,
  hbe = L({
    "composerTaskFollowupMessageUtils.js"() {
      "use strict";

      E(), ju(), Dte(), og(), Lu(), Rt(), Iwk(), QCi(), Zzm = /<task>([\s\S]*?)<\/task>/im, Jzm = /^(kind|status|reason|task_id|tool_call_id|agent_id|title|output_path):(?:\s*(.*))?$/, RQa = "<user_visible_high_level_summary>", eVm = "</user_visible_high_level_summary>";
    }
  }),
  Pts = {};
fa(Pts, {
  COMPOSER_CHECKPOINT_NON_EXISTENT_FILES_VERSION: () => $ts,
  COMPOSER_CODE_BLOCK_DATA_VERSION: () => jQa,
  COMPOSER_INSTANCE_DATA_VERSION: () => jts,
  COMPOSER_MESSAGE_DATA_VERSION: () => UQa,
  HARDCODED_CAPABILITIES: () => qts,
  PERSISTED_HEADER_KEEP_COMPOSER_KEYS: () => $Qa,
  TOOLBAR_INLINE_APPROVAL_TOOLS: () => HQa,
  TOOL_FORMER_TOOL_CALL_DECISION_PHRASES: () => VIn,
  ToolCallError: () => Uts,
  buildRepoScopedBranchTrackingUpdate: () => Hae,
  createComposerMessageHeaderData: () => _R,
  createComposerMessageHeaderGroupingData: () => Nts,
  createDefaultConversationMessage: () => Q_,
  createEmptyCheckpoint: () => Gts,
  createEmptyComposer: () => wF,
  deepCloneModelConfig: () => $ae,
  detachComposerFromBackgroundAgent: () => FQa,
  estimateComposerMessageHeightHint: () => DQa,
  estimateTextBubbleHeight: () => Mts,
  extractPlanTitle: () => Zot,
  extractSentMessageDraftFromToolFormerData: () => JCi,
  extractSentMessageFromToolFormerData: () => cTt,
  firstHumanBubbleId: () => NQa,
  getActiveTrackedBranch: () => OQa,
  getComposerHeaderData: () => _Ce,
  getDraftSubtitle: () => Bts,
  getQueuedAnswerItems: () => BQa,
  getRepoPathForBranchTracking: () => Ots,
  getUnfinishedRunAt: () => Lts,
  groupingHasDisplayText: () => PQa,
  groupingHasPreviewStrings: () => MQa,
  groupingsShallowEqual: () => ZCi,
  hasTrustedNonExistentFiles: () => Hts,
  inheritGitWorktreeFromParent: () => zIn,
  isComposerEmpty: () => iTi,
  isComposerHeaderSlotUpdater: () => sVm,
  isDisplayOnlyComposerMessage: () => gzt,
  isEphemeralUserBubble: () => eTi,
  isPersistedBestOfNSideRun: () => LQa,
  persistedHeaderKeepReads: () => rVm,
  rendersAsSteer: () => Dts,
  replaceComposerHeaderSlot: () => uJ,
  resolveRootParentHandleForBranchTracking: () => nTi,
  reviveCheckpoint: () => Wts,
  shouldComposerBeDraft: () => Fts,
  shouldShowToolbarDecisionButtons: () => oVm,
  toComposerModelConfigReplacement: () => tTi,
  withoutGroupingPreviewStrings: () => tVm,
  withoutStoredGroupingPreviewStrings: () => nVm
});
function ZCi(t, e) {
  if (t === void 0) return !1;
  for (const n of aVm) if (t[n] !== e[n]) return !1;
  return !0;
}
function PQa(t) {
  return t?.hasText === !0 || (t?.textPreview?.length ?? 0) > 0;
}
function MQa(t) {
  return t?.textPreview !== void 0;
}
function tVm(t) {
  if (!MQa(t)) return t;
  const e = {
    ...t
  };
  return delete e.textPreview, e;
}
function nVm(t) {
  const e = t.textPreview !== void 0 && t.hasContextualGitActionRichText !== !0,
    n = "incomingNotificationPreview" in t;
  if (!e && !n) return t;
  const i = {
    ...t
  };
  return e && delete i.textPreview, delete i.incomingNotificationPreview, i;
}
function $wk(t) {
  return Ats(t);
}
function Mts(t) {
  const e = t.trim();
  if (e.length === 0) return 0;
  const n = 102,
    i = ZQr(),
    r = 16,
    s = 19,
    o = 32,
    a = 18,
    l = 12,
    c = 20,
    u = 12e3,
    d = /^\s*([-*+]|\d+[.)])\s/,
    h = /^\s*\|/,
    p = /^[\s|:-]+$/,
    f = /^\s*(```|~~~)/;
  let g = c,
    _ = !1;
  for (let b = 0; b < e.length && g < u;) {
    const y = e.indexOf(`
`, b),
      S = y === -1 ? e.length : y,
      k = e.slice(b, S).trim();
    if (b = S + 1, f.test(k)) {
      g += l / 2, _ = !_;
      continue;
    }
    if (_) {
      g += a;
      continue;
    }
    if (k.length === 0) {
      g += r;
      continue;
    }
    const w = Math.max(1, Math.ceil(k.length / n));
    h.test(k) ? g += p.test(k) ? 2 : o : d.test(k) ? g += w * i + s : g += w * i;
  }
  return Math.min(u, Math.round(g));
}
function Hwk(t) {
  const e = t.toolFormerData;
  if (e?.tool !== St.TODO_WRITE || e.result === void 0) return 0;
  const n = e.result.initialTodos,
    i = e.result.finalTodos,
    r = new Map(n.map(h => [h.id, h]));
  if (!i.some(h => !r.has(h.id))) return 0;
  const o = new Set();
  let a,
    l = !1,
    c = i.length > 0;
  for (const h of i) {
    const p = r.get(h.id);
    (p === void 0 || p.status !== h.status || p.content !== h.content) && o.add(h.id), h.status === "in_progress" && (l = !0, o.add(h.id)), a === void 0 && h.status === "pending" && (a = h.id), h.status !== "completed" && (c = !1);
  }
  !l && a !== void 0 && o.add(a);
  const u = c ? i : i.filter(h => o.has(h.id));
  if (u.length === 0) return 0;
  let d = cVm;
  for (const h of u) {
    const p = Math.max(1, Math.ceil(h.content.trim().length / pVm));
    d += p * uVm;
  }
  return d += (u.length - 1) * dVm, lVm + Math.min(hVm, d);
}
function DQa(t) {
  if (t.eventNotification !== void 0) return ZQr();
  const e = cTt(t.toolFormerData) ?? JCi(t.toolFormerData);
  if (e !== void 0) return Mts(e.message);
  const n = Hwk(t);
  return n > 0 ? n : Mts(t.text ?? "");
}
function Dts(t) {
  return t.isSteer === !0 && t.isProjectKickoffSteer !== !0;
}
function Nts(t) {
  const e = ("text" in t ? t.text : "") ?? "",
    i = (t.type === qr.AI ? wts(e) : e).trim(),
    r = t.type === qr.HUMAN && t.isSimulatedMsg === !0 && fzm(t.simulatedMsgReason) && lG(t.richText ?? "") !== void 0 ? !0 : void 0,
    s = r ? dX(t.richText) : void 0,
    o = t.thinking?.text ?? "",
    a = i.length > 0 ? !0 : void 0,
    l = s ? VCi(s, gQa) : void 0,
    c = o.length > 0 ? !0 : void 0,
    u = t.serviceStatusUpdate ? !0 : void 0,
    d = t.simulatedMessageMetadata?.title?.trim() || void 0,
    h = t.simulatedMessageMetadata?.taskId?.trim() || void 0,
    p = t.simulatedMessageMetadata?.suppressUIDisplay === !0 ? !0 : void 0,
    f = $wk(t),
    g = t.eventNotification !== void 0 ? !0 : void 0,
    _ = t.capabilityType,
    b = t.toolFormerData?.tool,
    y = t.toolFormerData?.status,
    S = t.toolFormerData?.tool === St.RUN_TERMINAL_COMMAND_V2 ? t.toolFormerData.additionalData?.status : void 0,
    k = _ !== void 0 || b !== void 0 || a === !0 || c === !0 || u === !0 || g === !0 || r === !0 || t.isPlaceholder === !0,
    w = t.type === qr.AI && (b === St.TASK_V2 || _ === void 0 && a === !0) ? !0 : void 0,
    T = cTt(t.toolFormerData) ?? JCi(t.toolFormerData),
    I = Wwk(t.toolFormerData),
    P = t.isPlaceholder === !0 && t.toolFormerData === void 0 && _ === void 0 && a !== !0 && c !== !0 && u !== !0 && g !== !0 ? void 0 : !0;
  return {
    isRenderable: k,
    capabilityType: _,
    summarizationAborted: t.summarizationAborted === !0 ? !0 : void 0,
    toolFormerTool: b,
    toolFormerStatus: y,
    taskStatus: b === St.TASK_V2 ? t.toolFormerData?.additionalData?.status : void 0,
    shellStatus: S,
    toolCallId: t.toolFormerData?.toolCallId,
    isSimulatedMsg: t.isSimulatedMsg === !0 ? !0 : void 0,
    simulatedMsgReason: t.simulatedMsgReason,
    ...(r !== void 0 ? {
      hasContextualGitActionRichText: r
    } : {}),
    ...(d !== void 0 ? {
      simulatedMessageMetadataTitle: d
    } : {}),
    ...(h !== void 0 ? {
      simulatedMessageMetadataTaskId: h
    } : {}),
    ...(p !== void 0 ? {
      simulatedMessageMetadataSuppressUIDisplay: p
    } : {}),
    ...(f !== void 0 ? {
      backgroundTaskCompletionKind: f
    } : {}),
    ...(g !== void 0 ? {
      hasEventNotification: g
    } : {}),
    ...(t.eventNotification !== void 0 ? {
      eventNotificationSource: t.eventNotification.source,
      eventNotificationHeadline: t.eventNotification.headline,
      eventNotificationDetail: t.eventNotification.detail,
      eventNotificationUrl: t.eventNotification.url
    } : {}),
    isPlanExecution: t.isPlanExecution === !0 ? !0 : void 0,
    hasText: a,
    hasThinking: c,
    hasServiceStatus: u,
    isShortPlainText: a && OCa(i) ? !0 : void 0,
    textPreview: l,
    ...(T !== void 0 ? {
      hasSentMessage: !0,
      ...(T.replyTo !== void 0 ? {
        sentMessageReplyTo: T.replyTo
      } : {})
    } : {}),
    isToolGroupable: kgk(b ?? St.UNSPECIFIED, t.toolFormerData?.params) ? !0 : void 0,
    isBrowserMcpTool: b === St.MCP && t.toolFormerData?.toolCall?.tool.case === "mcpToolCall" && t.toolFormerData.toolCall.tool.value?.args && dHt(t.toolFormerData.toolCall.tool.value.args) ? !0 : void 0,
    turnDurationMs: t.turnDurationMs,
    thinkingDurationMs: t.thinkingDurationMs,
    ...(t.routedModelLabel !== void 0 ? {
      routedModelLabel: t.routedModelLabel
    } : {}),
    isKeptFinalAiVisibleOutsideWorkedForGroup: w,
    ...I,
    ...(P === !0 ? {
      toolDisplayComputed: !0
    } : {}),
    ...(Dts(t) ? {
      isSteer: !0
    } : {})
  };
}
function cTt(t) {
  const e = t?.toolCall?.tool;
  if (t?.status !== "completed" || e?.case !== "sendMessageToolCall") return;
  const n = e.value.result?.result;
  if (!(n !== void 0 && n.case !== "success")) return iVm(e.value.args);
}
function JCi(t) {
  const e = t?.toolCall?.tool;
  if (!(t?.status !== "loading" || e?.case !== "sendMessageToolCall")) return iVm(e.value.args);
}
function iVm(t) {
  if (t?.message.case !== "text") return;
  const e = t.message.value.content.trim();
  if (e.length !== 0) return {
    message: e
  };
}
function Wwk(t) {
  const e = t?.toolCall?.tool;
  if (!e || typeof e.case != "string") return {};
  const n = e.value,
    i = n?.args,
    r = {
      toolCallCase: e.case
    };
  if (typeof i?.path == "string" && i.path.length > 0 && (r.toolDisplayPath = i.path), e.case === "mcpToolCall" && (typeof i?.providerIdentifier == "string" && (r.mcpProviderIdentifier = i.providerIdentifier), typeof i?.toolName == "string" && (r.mcpToolName = i.toolName), typeof i?.name == "string" && (r.mcpName = i.name)), e.case === "editToolCall") {
    const s = n?.result?.result;
    s?.case === "success" && (typeof s.value?.linesAdded == "number" && (r.editLinesAdded = s.value.linesAdded), typeof s.value?.linesRemoved == "number" && (r.editLinesRemoved = s.value.linesRemoved), typeof s.value?.beforeFullFileContent == "string" && s.value.beforeFullFileContent.trim().length === 0 && (r.editIsNewFile = !0));
  }
  if (e.case === "communicateUpdateToolCall") {
    const s = n?.result?.result,
      o = (i?.currentStep ?? (s?.case === "success" ? s.value?.currentStep : void 0))?.trim();
    o && (r.progressStep = o);
  }
  return e.case === "sendToAgentToolCall" && Ozm(e.value) && (r.repliesToMainBot = !0), r;
}
function eTi(t) {
  return t.type === qr.HUMAN && (t.serverBubbleId === void 0 || t.serverBubbleId.length === 0);
}
function gzt(t) {
  return t.isDisplayOnly === !0;
}
function _R(t) {
  const e = DQa(t);
  return {
    bubbleId: t.bubbleId,
    type: t.type,
    serverBubbleId: t.serverBubbleId,
    isDisplayOnly: t.isDisplayOnly,
    grouping: Nts(t),
    ...(e > 0 ? {
      contentHeightHint: e
    } : {}),
    ...(t.createdAt !== void 0 ? {
      createdAt: t.createdAt
    } : {}),
    ...(t.timingInfo !== void 0 ? {
      timingInfo: t.timingInfo
    } : {}),
    ...(t.startedAtMs !== void 0 ? {
      startedAtMs: t.startedAtMs
    } : {}),
    ...(t.completedAtMs !== void 0 ? {
      completedAtMs: t.completedAtMs
    } : {})
  };
}
function rVm(t) {
  return t.createdFromBackgroundAgent?.shouldStreamMessages ? $Qa : ["createdFromBackgroundAgent"];
}
function sVm(t) {
  return typeof t == "function" && typeof t.headerIndex == "number";
}
function uJ(t, e) {
  return Object.assign(N_n(n => {
    Reflect.deleteProperty(n, t), n[t] = e;
  }), {
    headerIndex: t
  });
}
function NQa(t) {
  return t.find(n => n.type === qr.HUMAN)?.bubbleId;
}
function Zot(t, e) {
  const i = t.split(`
`)[0]?.trim() || "";
  return (i.startsWith("#") ? i.slice(1).trim() : i) || e || "Untitled Plan";
}
function Lts(t) {
  if (t.status === "generating" && t.createdFromBackgroundAgent?.shouldStreamMessages !== !0) return t.lastUpdatedAt ?? t.createdAt;
}
function _Ce(t) {
  let e;
  if (t.plan) {
    const s = t.plan.content || "",
      o = Zot(s, t.plan.name),
      a = t.plan.overview ? t.plan.overview.replace(/\s+/g, " ").trim().slice(0, 120) : "";
    e = {
      title: o,
      overview: a,
      composerId: t.composerId
    };
  }
  const n = [],
    i = new Set(),
    r = s => {
      const o = st.from(s);
      if (o.scheme === Mt.cursorPlan) {
        const a = o.authority;
        if (a) {
          const l = `composer:${a}`;
          i.has(l) || (i.add(l), n.push({
            type: "composer",
            composerId: a
          }));
        }
      } else if (o.scheme === Mt.file && o.path.includes(".cursor/plans/")) {
        const a = `file:${o.toString()}`;
        i.has(a) || (i.add(a), n.push({
          type: "file",
          uri: o.toString()
        }));
      }
    };
  if (t.context?.fileSelections) for (const s of t.context.fileSelections) {
    const o = s.uri;
    o && r(o);
  }
  if (t.conversationMap) {
    for (const s of Object.values(t.conversationMap)) if (s.context?.fileSelections) for (const o of s.context.fileSelections) {
      const a = o.uri;
      a && r(a);
    }
  }
  return {
    type: "head",
    composerId: t.composerId,
    name: t.name,
    lastUpdatedAt: t.lastUpdatedAt,
    unfinishedRunAt: Lts(t),
    conversationCheckpointLastUpdatedAt: t.conversationCheckpointLastUpdatedAt,
    createdAt: t.createdAt,
    unifiedMode: t.unifiedMode,
    forceMode: t.forceMode,
    hasUnreadMessages: t.hasUnreadMessages,
    lastReadAtMs: t.lastReadAtMs,
    contextUsagePercent: t.contextUsagePercent,
    totalLinesAdded: t.totalLinesAdded,
    totalLinesRemoved: t.totalLinesRemoved,
    filesChangedCount: t.filesChangedCount,
    subtitle: t.subtitle,
    hasBlockingPendingActions: t.hasBlockingPendingActions,
    hasPendingPlan: t.hasPendingPlan,
    isArchived: void 0,
    isDraft: t.isDraft,
    draftTarget: t.draftTarget,
    cloudProjectWorkerDraft: t.cloudProjectWorkerDraft,
    isWorktree: t.gitWorktree !== void 0 || t.worktreeStartedReadOnly === !0,
    worktreeStartedReadOnly: t.worktreeStartedReadOnly,
    isSpec: t.isSpec,
    isProject: t.isProject,
    projectIcon: t.projectIcon,
    projectAppearance: t.projectAppearance,
    subagentInfo: t.subagentInfo,
    isBestOfNSubcomposer: t.isBestOfNSubcomposer,
    isEphemeral: t.isEphemeral,
    numSubComposers: t.subComposerIds?.length,
    createdFromBackgroundAgent: t.createdFromBackgroundAgent,
    createdFromLocalScheduledTask: t.createdFromLocalScheduledTask,
    cloudAgentStartPhase: t.cloudAgentStartPhase,
    authoredPlan: e,
    referencedPlans: n,
    prUrl: t.prUrl,
    trackedGitRepos: t.trackedGitRepos,
    workspaceIdentifier: t.workspaceIdentifier,
    agentLocation: t.agentLocation,
    agentLocationHistory: t.agentLocationHistory
  };
}
function $ae(t) {
  return {
    modelName: t.modelName,
    maxMode: t.maxMode,
    ...(t.useExperimentalModelOptOut === !0 ? {
      useExperimentalModelOptOut: !0
    } : {}),
    selectedModels: t.selectedModels?.map(e => ({
      modelId: e.modelId,
      parameters: e.parameters.map(n => ({
        ...n
      }))
    }))
  };
}
function tTi(t) {
  return {
    modelName: t.modelName,
    maxMode: t.maxMode,
    selectedModels: t.selectedModels ?? null
  };
}
function LQa(t) {
  const e = t.selectedSubComposerId;
  return t.isBestOfNParent === !0 && typeof e == "string" && e.length > 0 && (t.subComposerIds ?? []).includes(e);
}
function wF(t, e, n = "agent") {
  return {
    _v: jts,
    composerId: e ?? xi(),
    richText: "",
    hasLoaded: !0,
    text: "",
    fullConversationHeadersOnly: [],
    conversationMap: {},
    status: "none",
    context: Ly(),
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
    modelConfig: $ae(t),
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
    conversationState: new mg(),
    queueItems: [],
    blobEncryptionKey: crypto.getRandomValues(new Uint8Array(32))
  };
}
function Gwk(t, e) {
  if (e) return t?.find(n => n.repoPath === e)?.branches;
}
function Ots(t) {
  if (t) {
    if (Kl(t)) return t.uri.fsPath;
    Eh(t);
  }
}
function OQa(t) {
  if (!t) return;
  const e = Gwk(t.trackedGitRepos, t.repoPath);
  return e && e.length > 0 ? e[0] : t.trackedGitRepos?.[0]?.branches?.[0];
}
function nTi(t, e) {
  let n,
    i = t.data.subagentInfo?.parentComposerId;
  const r = new Set();
  for (; i && !r.has(i);) {
    r.add(i);
    const s = e(i);
    if (!s) break;
    n = s, i = s.data.subagentInfo?.parentComposerId;
  }
  return n ?? t;
}
function Hae(t, e, n, i) {
  const r = e.trim();
  if (r.length === 0) return i ?? [];
  const s = Number.isFinite(n) ? n : Date.now(),
    o = {
      branchName: r,
      lastInteractionAt: s
    },
    a = i ?? [],
    c = (a.find(p => p.repoPath === t)?.branches ?? []).filter(p => p && typeof p.branchName == "string" && p.branchName.trim().length > 0 && p.branchName !== r),
    u = [o, ...c].sort((p, f) => f.lastInteractionAt - p.lastInteractionAt),
    d = {
      repoPath: t,
      branches: u
    },
    h = a.filter(p => p.repoPath !== t);
  return [d, ...h];
}
function zIn(t, e) {
  return !t || e.gitWorktree ? e : {
    ...e,
    gitWorktree: {
      ...t
    }
  };
}
function FQa(t, e) {
  const n = t.createdFromBackgroundAgent?.bcId,
    i = t.continuedLocallyFromBackgroundAgentBcIds ?? [];
  n && !i.includes(n) && e("continuedLocallyFromBackgroundAgentBcIds", [...i, n]), e("createdFromBackgroundAgent", void 0);
}
function iTi(t) {
  if (t.createdFromBackgroundAgent?.bcId) return !1;
  const e = (t.context?.selectedImages?.length ?? 0) > 0,
    n = vhe(t.activeCanvas) !== void 0;
  return t.fullConversationHeadersOnly.length === 0 && t.text.trim() === "" && !e && !n;
}
function Fts(t) {
  const e = !!t.text && t.text.trim().length > 0,
    n = (t.context?.selectedImages?.length ?? 0) > 0;
  return t.name === void 0 && (e || n) && t.fullConversationHeadersOnly.length === 0;
}
function Bts(t) {
  const e = t.text?.trim() || "";
  if (e.length > 0) return e.split(`
`)[0] || e;
  const n = t.context?.selectedImages?.length ?? 0;
  return n === 1 ? "Image" : n > 1 ? `${n} images` : "";
}
function oVm(t) {
  return !HQa.has(t);
}
function BQa(t) {
  const {
    composerDataService: e,
    handle: n,
    conversation: i
  } = t;
  if (i.length === 0) return [];
  const r = [];
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    if (!o) continue;
    const a = e.getComposerBubble(n, o.bubbleId);
    if (!a || !a.toolFormerData || !(a.capabilityType === lo.TOOL_FORMER && a.toolFormerData.tool === St.ASK_QUESTION)) continue;
    const c = a.toolFormerData,
      u = c.params,
      d = c.additionalData,
      h = u?.runAsync === !0,
      p = d?.status === "submitted",
      f = !!d?.answerBubbleId,
      g = !!c.result;
    h && p && !f && !g && r.push({
      bubbleId: o.bubbleId,
      questionCount: u?.questions?.length ?? 0,
      title: u?.title
    });
  }
  return r;
}