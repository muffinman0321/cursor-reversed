function Wus({
  isGlass: t,
  currentWorkspaceId: e,
  composerWorkspaceIdentifier: n
}) {
  return !t || n?.id === e;
}
var s5,
  Gus,
  Cgl,
  C$ = L({
    "composerAgent.js"() {
      "use strict";

      E(), kt(), s5 = Qn("composerAgentService"), Gus = class extends Error {
        constructor(t) {
          super(`Duplicate step-started event detected at offset ${t}`), this.name = "DuplicateStepStartedError", this.offsetKey = t;
        }
      }, Cgl = class extends Error {
        constructor(t) {
          super(`Restarting from beginning: ${t}`), this.name = "RestartFromBeginningError";
        }
      };
    }
  });
function De0(t) {
  switch (t) {
    case void 0:
    case "agent":
      return "agent";
    case "chat":
      return "ask";
    case "plan":
    case "debug":
    case "triage":
    case "project":
    case "multitask":
      return t;
    default:
      return "other";
  }
}
function ZCe(t) {
  if (t === void 0) return a2.AGENT;
  switch (t) {
    case "agent":
      return a2.AGENT;
    case "chat":
      return a2.ASK;
    case "plan":
      return a2.PLAN;
    case "debug":
      return a2.DEBUG;
    case "triage":
      return a2.TRIAGE;
    case "multitask":
      return a2.MULTITASK;
    default:
      return a2.AGENT;
  }
}
function MKt(t) {
  if (t === void 0) return "agent";
  switch (t) {
    case a2.ASK:
      return "chat";
    case a2.PLAN:
      return "plan";
    case a2.DEBUG:
      return "debug";
    case a2.TRIAGE:
      return "triage";
    case a2.MULTITASK:
      return "multitask";
    case a2.AGENT:
    case a2.UNSPECIFIED:
    default:
      return "agent";
  }
}
function _Rf(t) {
  return t !== "chat";
}
var ZPe = L({
  "composerModeUtils.js"() {
    "use strict";

    E(), Su();
  }
});
function Ne0(t) {
  return Mze(t.id) !== void 0;
}
function qus(t, e) {
  const n = e.trim();
  if (!n) return;
  const i = Mze(n);
  if (i !== void 0) {
    const a = t.find(l => Mze(l.id) === i);
    if (a) return a;
  }
  const r = t.filter(Ne0),
    s = n.toLowerCase(),
    o = r.find(a => a.id.toLowerCase() === s);
  return o || Myd(r, n);
}
function Tgl(t) {
  return t?.status === "connected" || t?.status === "degraded" || t?.isConnected === !0;
}
function Le0(t) {
  return t.startsWith(Igl) && wt1(t.slice(Igl.length));
}
function Oe0(t) {
  return t.hasPendingQuery && t.userDecision !== "rejected";
}
function Fe0(t, e) {
  if (!(!t || !e)) try {
    const n = JSON.parse(t);
    if (typeof n != "object" || n === null) return;
    const i = n;
    return i.version !== 1 || i.authId !== e || typeof i.agentId != "string" || i.agentId.length === 0 || typeof i.toolCallId != "string" || i.toolCallId.length === 0 || typeof i.queryId != "number" || !Number.isSafeInteger(i.queryId) || i.queryId <= 0 || i.userDecision !== "accepted" && i.userDecision !== "rejected" || i.skipReason !== void 0 && i.skipReason !== "user" || typeof i.nonce != "string" || i.nonce.length === 0 ? void 0 : {
      version: 1,
      authId: i.authId,
      agentId: i.agentId,
      toolCallId: i.toolCallId,
      queryId: i.queryId,
      userDecision: i.userDecision,
      ...(i.skipReason === "user" ? {
        skipReason: i.skipReason
      } : {}),
      nonce: i.nonce
    };
  } catch {
    return;
  }
}
function bRf(t) {
  return t.resolution.agentId === t.agentId && t.resolution.toolCallId === t.toolCallId && t.resolution.queryId === t.queryId;
}
async function Be0(t) {
  const e = t.timeoutMs ?? yRf;
  if (t.abortSignal?.aborted) return "aborted";
  const n = t.mcpServers.value,
    i = qus(n, t.plusMenuServerId);
  return Tgl(i) ? "connected" : await new Promise(r => {
    let s;
    const o = t.mcpServers.onChange(c => {
        const u = qus(c, t.plusMenuServerId);
        Tgl(u) && (l(), r("connected"));
      }),
      a = () => {
        l(), r("aborted");
      },
      l = () => {
        s !== void 0 && (clearTimeout(s), s = void 0), o.dispose(), t.abortSignal?.removeEventListener("abort", a);
      };
    t.abortSignal?.addEventListener("abort", a, {
      once: !0
    }), s = setTimeout(() => {
      l(), r("timeout");
    }, e);
  });
}
var Egl,
  yRf,
  Igl,
  SRf,
  zus = L({
    "cloudMcpAuthInteraction.js"() {
      "use strict";

      E(), _a(), AEt(), Egl = "cloud_agent_interactive_mcp_auth", yRf = 120 * 1e3, Igl = "Rejected: ", SRf = 3e4;
    }
  });
function Ue0(t) {
  return `Waiting for ${t?.trim() || "the self-hosted worker"} to reconnect`;
}
function Vus(t) {
  const {
    scrollTop: e,
    totalHeight: n,
    viewportHeight: i
  } = t;
  return n <= i ? !0 : e >= n - i - ARf;
}
var kRf,
  xgl,
  wRf,
  Agl,
  CRf,
  iRi,
  TRf,
  ERf,
  IRf,
  xRf,
  ARf,
  UEt = L({
    "composerMessagesTypes.js"() {
      "use strict";

      E(), Rt(), kRf = 6, xgl = zUr, wRf = 200, Agl = "Warming up\u2026", CRf = "Preparing\u2026", iRi = "Reconnecting...", TRf = "Updating canvas\u2026", ERf = "Updating visualization\u2026", IRf = 50, xRf = .875, ARf = 50;
    }
  });
function je0(t) {
  gg(t.storageService, "sandboxNetworkDefault", "allow_all"), t.analyticsService.trackEvent("network_access.enabled"), t.composerNotificationService.dismissNotification();
}
function Kus(t) {
  return mG(t);
}
function $e0(t, e) {
  return Kus(t) && e.checkFeatureGate(Egl, {
    disableExposureLog: !0
  });
}
function He0(t) {
  const e = t.hideBottomPaddingBlock ? R8a : R8a + (t.isPlan ? 72 : 50),
    n = t.viewportHeight === void 0 || t.viewportHeight <= 0 ? 0 : Math.min(240, Math.max(80, Math.round(t.viewportHeight * .2)));
  return Math.max(e, t.overlayHeight) + t.inputAreaGap + n;
}
function We0(t) {
  return !t || t.type !== qr.HUMAN || t.isSimulatedMsg !== !0 ? !1 : t.simulatedMsgReason === Ou.COMMIT_REMINDER;
}
function Rgl(t) {
  return dPe(t) ? t?.simulatedMessageMetadata?.suppressUIDisplay !== !0 : !1;
}
function Ge0(t) {
  return t?.grouping?.backgroundTaskCompletionKind === "subagent" ? !0 : Ats(t) === "subagent";
}
function Yus(t) {
  return !t || t.type !== qr.HUMAN || t.isSimulatedMsg !== !0 || !fzm(t.simulatedMsgReason) ? !1 : t.hasContextualGitActionRichText === !0 || lG(t.richText ?? "") !== void 0;
}
function XRn(t) {
  if (!(!t || t.type !== qr.HUMAN) && !Yus(t) && t.isSimulatedMsg === !0) return xvf(t.simulatedMsgReason, t.simulatedMessageMetadata);
}
function Xus(t) {
  return !t || t.type !== qr.HUMAN ? !1 : Rgl(t) || XRn(t) !== void 0 || t.eventNotification !== void 0;
}
function DKt(t) {
  return t.isPlanExecution === !0 || t.simulatedMsgReason === Ou.PLAN_EXECUTION || t.simulatedMsgReason === Ou.BUILD_IN_PARALLEL;
}
function RRf(t) {
  if (t.turnSteer === !0 || t.simulatedMsgReason === Ou.SUBSCRIPTION || t.simulatedMsgReason === Ou.BACKGROUND_TASK_COMPLETION) return !1;
  if (t.isSimulatedMsg !== !0) return !0;
  const e = {
    type: qr.HUMAN,
    isSimulatedMsg: !0,
    simulatedMsgReason: t.simulatedMsgReason,
    text: t.text,
    richText: t.richText,
    isPlanExecution: t.executePlanInfo !== void 0
  };
  return (t.text.trim() !== "" || (t.richText ?? "").trim() !== "") && !QRn(e);
}
function QRn(t) {
  return !t || t.type !== qr.HUMAN ? !1 : avp({
    isSimulated: t.isSimulatedMsg === !0,
    isPlanExecution: DKt(t),
    hasUserAuthoredContent: Yus(t),
    isVisibleBackgroundTaskCompletion: Rgl(t),
    hasActionChipDisplay: XRn(t) !== void 0,
    hasEventNotification: t.eventNotification !== void 0
  });
}
function qe0(t) {
  return dPe(t) || t?.eventNotification !== void 0;
}
function JPe(t) {
  const e = t.grouping?.simulatedMessageMetadataTitle,
    n = t.grouping?.simulatedMessageMetadataTaskId,
    i = t.grouping?.simulatedMessageMetadataSuppressUIDisplay,
    r = e !== void 0 || n !== void 0 || i !== void 0 ? {
      ...(e !== void 0 ? {
        title: e
      } : {}),
      ...(n !== void 0 ? {
        taskId: n
      } : {}),
      ...(i !== void 0 ? {
        suppressUIDisplay: i
      } : {})
    } : void 0;
  return {
    type: t.type,
    isSimulatedMsg: t.grouping?.isSimulatedMsg,
    simulatedMsgReason: t.grouping?.simulatedMsgReason,
    hasContextualGitActionRichText: t.grouping?.hasContextualGitActionRichText,
    ...(r !== void 0 ? {
      simulatedMessageMetadata: r
    } : {}),
    isPlanExecution: t.grouping?.isPlanExecution,
    ...(t.grouping?.hasEventNotification === !0 ? {
      eventNotification: !0
    } : {}),
    ...(t.grouping !== void 0 ? {
      grouping: t.grouping
    } : {})
  };
}
function NKt(t) {
  const e = t.fullConversationHeadersOnly,
    n = t.subagentInfo;
  return n?.subagentTypeName === tI && (n.conversationLengthAtSpawn ?? 0) > 0 ? e.slice(n.conversationLengthAtSpawn) : e;
}
function ze0(t, e) {
  if (t === void 0 || t.length === 0) return [];
  const n = new Set(e.map(i => i.bubbleId));
  return t.filter(i => n.has(i));
}
function PRf(t) {
  return ze0(t.generatingBubbleIds, NKt(t));
}
function Ve0(t, e) {
  return t.generatingBubbleIds?.includes(e) ? NKt(t).some(n => n.bubbleId === e) : !1;
}
function Ke0(t, e) {
  return !(!e || t.cloudAwaitingTurnStart === !0 || NKt(t).length === 0);
}
function rRi(t) {
  return t?.subagentInfo?.subagentTypeName === tI;
}
function Ye0(t, e) {
  return t.filter(n => {
    if (e.hiddenCommitReminderBubbleIds.has(n.bubbleId)) return !1;
    if (n.type !== qr.HUMAN) return !0;
    const i = e.getUntrackedBubble(n.bubbleId),
      r = i !== void 0 && i.isPlaceholder !== !0 ? i : n.grouping !== void 0 ? JPe(n) : n;
    return !Ge0(r);
  });
}
function MRf(t) {
  const {
    header: e,
    getBubble: n,
    classify: i,
    cache: r
  } = t;
  if (e.grouping !== void 0) return i(JPe(e));
  const s = n(e.bubbleId);
  if (s !== void 0 && s.isPlaceholder !== !0) {
    const o = i(s);
    return r.set(e.bubbleId, o), o;
  }
  return r.get(e.bubbleId) ?? i(s);
}
function Xe0(t, e, n) {
  const i = new Set();
  let r = !1;
  for (const s of t) s.type === qr.HUMAN && (r = MRf({
    header: s,
    getBubble: e,
    classify: We0,
    cache: n
  })), r && i.add(s.bubbleId);
  return i;
}
function ZRn(t) {
  t[g4];
}
function Pgl(t) {
  return ZRn(t), ws(() => t.slice()).find(n => {
    if (n.type !== qr.AI) return !1;
    const i = n.grouping;
    return i !== void 0 && i.isSimulatedMsg !== !0 && (i.hasText === !0 || i.hasThinking === !0 || i.capabilityType === lo.TOOL_FORMER && i.toolCallId !== void 0);
  });
}
function DRf(t, e) {
  ZRn(t);
  const n = ws(() => t.map(i => i.bubbleId));
  for (const i of n) {
    const r = e(i);
    if (r?.type === qr.AI && (r.text !== void 0 && r.text.trim().length > 0 || r.thinking?.text !== void 0 && r.thinking.text.trim().length > 0)) return !0;
  }
  return !1;
}
function Qe0(t, e) {
  return t === void 0 ? !1 : t.toolFormerTool !== void 0 ? t.toolFormerTool !== e : t.toolDisplayComputed === !0;
}
function Ze0(t) {
  let e, n;
  for (let i = t.length - 1; i >= 0 && (!n || !e); i--) {
    const r = t[i];
    !n && r.type === qr.HUMAN && (n = r.bubbleId), !e && r.type === qr.AI && (e = r.bubbleId);
  }
  return {
    lastAiBubbleId: e,
    lastHumanBubbleId: n
  };
}
function NRf(t) {
  if (t?.startedAtMs !== void 0) return t.startedAtMs;
  const e = t?.createdAt;
  if (!e) return;
  const n = Date.parse(e);
  return Number.isFinite(n) ? n : void 0;
}
var e7 = L({
  "composerMessagesHelpers.js"() {
    "use strict";

    E(), _a(), Rt(), _i(), Su(), ju(), og(), S_(), wu(), zus(), WIn(), Bg(), hbe(), v4e(), KI(), QCi(), UEt();
  }
});
function LRf(t, e) {
  const n = Object.keys(t),
    i = Object.keys(e),
    r = t,
    s = e;
  return n.length === i.length && n.every(o => Object.prototype.hasOwnProperty.call(e, o) && Object.is(r[o], s[o]));
}
function ORf(t) {
  if (typeof t != "object" || t === null) return;
  const e = t.constructor?.typeName;
  return typeof e == "string" ? e : void 0;
}
function FRf(t, e) {
  if (t === void 0 || e === void 0) return !1;
  const n = ORf(t),
    i = ORf(e);
  return n !== void 0 && i !== void 0 && n !== i;
}
function Qus(t, e) {
  const n = {
      ...t?.additionalData,
      ...e.additionalData
    },
    i = t?.additionalData,
    r = i !== void 0 && LRf(i, n) ? i : n,
    s = {
      ...t,
      ...e,
      additionalData: r
    };
  if (t !== void 0) {
    const o = s;
    e.tool !== void 0 && e.tool !== t.tool ? (e.params === void 0 && o.params !== void 0 && (o.params = void 0), e.result === void 0 && o.result !== void 0 && (o.result = void 0)) : (FRf(t.params, e.params) && (o.params = t.params), FRf(t.result, e.result) && (o.result = t.result));
  }
  return t !== void 0 && LRf(t, s) ? t : s;
}
var Mgl = L({
  "toolFormerDataMergeUtils.js"() {
    "use strict";

    E();
  }
});
function BRf() {
  return {
    shellToolCallIds: [],
    alreadyBackgroundedShellToolCallIds: [],
    subagentToolCallIds: [],
    resolutions: [],
    shellAcceptedToolCallIds: [],
    shellNotFoundToolCallIds: [],
    shellErroredToolCallIds: [],
    subagentAcceptedToolCallIds: [],
    subagentNotFoundToolCallIds: [],
    subagentErroredToolCallIds: []
  };
}
function Je0(t) {
  return t.additionalData?.backgrounded === !0 ? !1 : t.toolCallId !== void 0 && t.status === "loading" && t.additionalData?.status === "running" && t.params?.isBackground !== !0 && t.result?.backgroundShellId === void 0;
}
function et0(t) {
  const e = t.result?.backgroundShellId !== void 0 && t.result.isRunningInBackground !== !1;
  return t.toolCallId !== void 0 && (e || t.status === "loading" && !URf(t.additionalData?.status) && (t.additionalData?.backgrounded === !0 || t.params?.isBackground === !0));
}
function URf(t) {
  return t === "success" || t === "error" || t === "cancelled" || t === "submitted";
}
function tt0(t, e) {
  if (!t.toolCallId || t.result !== void 0 || t.additionalData?.backgrounded === !0) return !1;
  const n = t.additionalData?.status;
  if (URf(n)) return !1;
  const i = t.additionalData?.subagentComposerId,
    r = i ? e.getHandleIfLoaded(i) : void 0,
    s = r ? e.getComposerData(r) : void 0;
  return s?.status === "generating" || s?.isContinuationInProgress === !0 ? !0 : t.status === "loading" && (n === void 0 || n === "pending" || n === "loading" || n === "running");
}
function jRf(t) {
  if (t.toolCallIds.length === 0) return;
  const e = new Set(t.toolCallIds),
    n = t.composerDataService.getComposerData(t.composerDataHandle);
  if (n) for (const i of HRf(n.fullConversationHeadersOnly, t.beforeBubbleId)) {
    const s = n.conversationMap[i.bubbleId]?.toolFormerData,
      o = s?.toolCallId;
    s?.tool !== t.tool || !o || !e.has(o) || t.composerDataService.updateComposerBubbleSetStore(t.composerDataHandle, i.bubbleId, a => t.applyUpdate(a, o));
  }
}
function $Rf(t) {
  jRf({
    ...t,
    tool: St.TASK_V2,
    applyUpdate: e => {
      e("toolFormerData", "status", "loading"), e("toolFormerData", "additionalData", n => ({
        ...(n ?? {}),
        status: "running",
        backgrounded: !0
      }));
    }
  });
}
function HRf(t, e) {
  const n = e === void 0 ? -1 : t.findIndex(s => s.bubbleId === e),
    i = n === -1 ? t : t.slice(0, n);
  let r = -1;
  for (let s = i.length - 1; s >= 0; s--) if (i[s]?.type === qr.HUMAN) {
    r = s;
    break;
  }
  return r === -1 ? i : i.slice(r + 1);
}
function nt0(t, e) {
  const n = `/${e}.txt`;
  return t?.endsWith(n) ? t.slice(0, -n.length) : void 0;
}
function Dgl(t, e) {
  return new PTr({
    toolCallId: t,
    resolution: {
      case: "shellResult",
      value: e
    }
  });
}
function it0(t, e) {
  const n = e.result?.backgroundShellId;
  if (n === void 0) return;
  const i = e.additionalData?.backgrounded === !0 ? rri.USER_REQUEST : rri.TIMEOUT;
  return Dgl(t, new Fj({
    terminalsFolder: nt0(e.result?.terminalInstancePath, n),
    result: {
      case: "success",
      value: new Ttt({
        shellId: n,
        command: e.result?.updatedCommand ?? e.params?.command ?? "",
        workingDirectory: e.result?.resultingWorkingDirectory ?? "",
        backgroundReason: i,
        interleavedOutput: e.result?.outputRaw || e.result?.output || ""
      })
    }
  }));
}
function rt0(t, e) {
  const n = e.result;
  if (!n || n.backgroundShellId !== void 0 || n.notInterrupted === !1) return;
  const i = n.exitCodeV2 ?? n.exitCode,
    r = n.rejected === !0 || i !== void 0 && i !== 0,
    s = n.updatedCommand ?? e.params?.command ?? "",
    o = n.resultingWorkingDirectory ?? "",
    a = n.outputRaw || n.output || "",
    l = n.outputLocation;
  return Dgl(t, new Fj({
    result: r ? {
      case: "failure",
      value: new Jfn({
        command: s,
        workingDirectory: o,
        interleavedOutput: a,
        exitCode: i ?? 1,
        outputLocation: l
      })
    } : {
      case: "success",
      value: new Ttt({
        command: s,
        workingDirectory: o,
        interleavedOutput: a,
        exitCode: i ?? 0,
        outputLocation: l
      })
    }
  }));
}
function st0(t, e) {
  return Dgl(t, e);
}
function ot0(t) {
  return new PTr({
    toolCallId: t,
    resolution: {
      case: "taskResult",
      value: new Kke({
        result: {
          case: "success",
          value: new uyt({
            isBackground: !0,
            backgroundReason: FAe.USER_REQUEST
          })
        }
      })
    }
  });
}
function WRf(t) {
  jRf({
    ...t,
    tool: St.RUN_TERMINAL_COMMAND_V2,
    applyUpdate: (e, n) => {
      const i = t.shellResultsByToolCallId.get(n),
        r = i?.result.case === "success" ? i.result.value : void 0;
      e("toolFormerData", "additionalData", s => ({
        ...(s ?? {}),
        backgrounded: !0
      })), r !== void 0 && e("toolFormerData", "result", new Nte({
        output: r.interleavedOutput,
        outputRaw: r.interleavedOutput,
        poppedOutIntoBackground: !0,
        isRunningInBackground: !0,
        notInterrupted: !0,
        resultingWorkingDirectory: r.workingDirectory,
        updatedCommand: r.command,
        backgroundShellId: r.shellId
      }));
    }
  });
}
function at0(t) {
  $Rf({
    composerDataHandle: t.composerDataHandle,
    composerDataService: t.composerDataService,
    toolCallIds: t.subagentToolCallIds,
    beforeBubbleId: t.beforeBubbleId
  }), WRf({
    composerDataHandle: t.composerDataHandle,
    composerDataService: t.composerDataService,
    toolCallIds: t.shellToolCallIds,
    shellResultsByToolCallId: new Map(),
    beforeBubbleId: t.beforeBubbleId
  });
}
function GRf(t) {
  const e = Ngl({
    composerDataHandle: t.composerDataHandle,
    composerDataService: t.composerDataService,
    beforeBubbleId: t.steerBubbleId
  });
  return at0({
    composerDataHandle: t.composerDataHandle,
    composerDataService: t.composerDataService,
    shellToolCallIds: e.shellToolCallIds,
    subagentToolCallIds: e.subagentToolCallIds,
    beforeBubbleId: t.steerBubbleId
  }), e;
}
function qRf(t) {
  const {
    shellToolCallIds: e,
    subagentToolCallIds: n
  } = Ngl(t);
  return e.length > 0 || n.length > 0;
}
function Ngl(t) {
  const e = t.composerDataService.getComposerData(t.composerDataHandle),
    n = new Set(),
    i = new Set(),
    r = new Set(),
    s = [];
  if (!e) return {
    shellToolCallIds: [],
    alreadyBackgroundedShellToolCallIds: [],
    subagentToolCallIds: [],
    resolutions: []
  };
  for (const o of HRf(e.fullConversationHeadersOnly, t.beforeBubbleId)) {
    const l = e.conversationMap[o.bubbleId]?.toolFormerData;
    if (l) {
      if (l.tool === St.RUN_TERMINAL_COMMAND_V2) {
        const c = Je0(l),
          u = et0(l);
        if (l.toolCallId && c) n.add(l.toolCallId);else if (l.toolCallId && u) {
          i.add(l.toolCallId);
          const d = it0(l.toolCallId, l);
          d && s.push(d);
        } else if (l.toolCallId) {
          const d = rt0(l.toolCallId, l);
          d && s.push(d);
        }
        continue;
      }
      if (l.tool === St.TASK_V2) {
        const c = tt0(l, t.composerDataService);
        l.toolCallId && c && r.add(l.toolCallId);
      }
    }
  }
  return {
    shellToolCallIds: [...n],
    alreadyBackgroundedShellToolCallIds: [...i],
    subagentToolCallIds: [...r],
    resolutions: s
  };
}
async function lt0(t) {
  if (!t.experimentService.checkFeatureGate("long_running_jobs", {
    disableExposureLog: !1
  })) return BRf();
  const e = t.composerDataHandle.data.conversationActionManager;
  if (!e) return BRf();
  const n = Ngl(t),
    i = t.composerAgentService.getResourceAccessor(t.composerDataHandle.composerId),
    r = i?.get(del),
    s = i?.get(qel),
    [o, a] = await Promise.all([Promise.all(n.shellToolCallIds.map(async M => {
      if (!r) return {
        toolCallId: M,
        outcome: "errored"
      };
      try {
        const N = await r.execute(Yp(), new N9o({
          toolCallId: M
        }));
        return N.status !== A9o.ACCEPTED ? {
          toolCallId: M,
          outcome: "notFound"
        } : N.shellResult ? {
          toolCallId: M,
          outcome: "accepted",
          shellResult: N.shellResult
        } : {
          toolCallId: M,
          outcome: "errored"
        };
      } catch {
        return {
          toolCallId: M,
          outcome: "errored"
        };
      }
    })), Promise.all(n.subagentToolCallIds.map(async M => {
      if (!s) return {
        toolCallId: M,
        outcome: "errored"
      };
      try {
        const N = await s.execute(Yp(), new vEr({
          toolCallId: M
        }));
        return {
          toolCallId: M,
          outcome: N.status === t7t.ACCEPTED ? "accepted" : "notFound"
        };
      } catch {
        return {
          toolCallId: M,
          outcome: "errored"
        };
      }
    }))]),
    l = (M, N) => M.filter(O => O.outcome === N).map(O => O.toolCallId),
    c = l(o, "accepted"),
    u = l(o, "notFound"),
    d = l(o, "errored"),
    h = l(a, "accepted"),
    p = l(a, "notFound"),
    f = l(a, "errored"),
    g = async (M, N) => {
      try {
        return await e.submitConversationAction(new FI({
          action: N === "backgroundSubagentAction" ? {
            case: "backgroundSubagentAction",
            value: new O$o({
              toolCallId: M
            })
          } : {
            case: "backgroundShellAction",
            value: new L$o({
              toolCallId: M
            })
          }
        })), {
          toolCallId: M,
          submitted: !0
        };
      } catch {
        return {
          toolCallId: M,
          submitted: !1
        };
      }
    },
    [_, b] = await Promise.all([Promise.all(h.map(M => g(M, "backgroundSubagentAction"))), Promise.all(c.map(M => g(M, "backgroundShellAction")))]),
    y = _.filter(M => M.submitted).map(M => M.toolCallId),
    S = b.filter(M => M.submitted).map(M => M.toolCallId),
    k = new Map(o.filter(M => M.outcome === "accepted").map(M => [M.toolCallId, M.shellResult])),
    w = [...k.keys()],
    T = [...n.resolutions, ...w.flatMap(M => {
      const N = k.get(M);
      return N ? [st0(M, N)] : [];
    }), ...y.map(ot0)],
    I = [...new Set([...w, ...n.alreadyBackgroundedShellToolCallIds])],
    A = _.filter(M => !M.submitted).map(M => M.toolCallId),
    P = b.filter(M => !M.submitted).map(M => M.toolCallId);
  return $Rf({
    composerDataHandle: t.composerDataHandle,
    composerDataService: t.composerDataService,
    toolCallIds: y
  }), WRf({
    composerDataHandle: t.composerDataHandle,
    composerDataService: t.composerDataService,
    toolCallIds: w,
    shellResultsByToolCallId: k
  }), {
    ...n,
    resolutions: T,
    shellAcceptedToolCallIds: I,
    shellNotFoundToolCallIds: u,
    shellErroredToolCallIds: [...d, ...P],
    subagentAcceptedToolCallIds: y,
    subagentNotFoundToolCallIds: p,
    subagentErroredToolCallIds: [...f, ...A]
  };
}
var Zus = L({
  "composerForegroundToolBackgrounding.js"() {
    "use strict";

    E(), uie(), Ef(), Su(), Dte(), ju(), Mte(), byt(), Lu();
  }
});
function zRf(t) {
  const e = t?.breakdown;
  if (e !== void 0) return {
    totalUsedTokens: e.totalUsedTokens,
    maxTokens: e.maxTokens,
    categories: e.categories.map(n => ({
      id: n.id,
      label: n.label,
      estimatedTokens: n.estimatedTokens,
      ...(n.characterCount !== void 0 ? {
        characterCount: n.characterCount
      } : {})
    }))
  };
}
function VRf(t, e) {
  if (!t || t.maxTokens <= 0) return;
  const n = t.maxTokens,
    i = Math.min(t.usedTokens, n);
  return {
    contextUsagePercent: i / n * 100,
    contextTokensUsed: e ? i : void 0,
    contextTokenLimit: e ? n : void 0
  };
}
function KRf(t) {
  const e = t?.promptContextUsageTree;
  if (e !== void 0) return {
    schemaVersion: e.schemaVersion,
    nodes: e.nodes
  };
}
function Jus(t, e) {
  if (t === void 0) return {};
  const n = {
      promptTokenBreakdown: zRf(t),
      promptContextUsageTree: KRf(t)
    },
    i = VRf(t, e);
  return i && (n.contextUsagePercent = i.contextUsagePercent, n.contextTokensUsed = i.contextTokensUsed, n.contextTokenLimit = i.contextTokenLimit), n;
}
function YRf(t) {
  const e = t?.contextTokensUsed,
    n = t?.contextTokenLimit;
  return e !== void 0 && n !== void 0 && n > 0 ? e / n * 100 : t?.contextUsagePercent;
}
var LKt = L({
  "promptTokenBreakdown.js"() {
    "use strict";

    E();
  }
});
function Lgl(t) {
  return t.isProject === !0;
}
function Ogl(t) {
  if (!Lgl(t)) return !1;
  const e = t.subagentInfo?.parentComposerId?.trim();
  return e === void 0 || e.length === 0;
}
var sRi = L({
  "isComposerProjectAgent.js"() {
    "use strict";

    E();
  }
});
function Fgl(t, e) {
  return t?.isProject === !0 && !t.subagentParentId?.trim() && !t.cloudSubagentParent?.parentAgentId?.trim() && e !== void 0 && Ogl(e);
}
function XRf({
  cloudAgent: t,
  composer: e
}) {
  return e !== void 0 && Fgl(t, e) && !e.fullConversationHeadersOnly.some(ct0);
}
function ct0(t) {
  const e = t.grouping;
  return t.type === qr.HUMAN && e?.isSimulatedMsg !== !0 && !dEt(e?.simulatedMsgReason) && e?.hasEventNotification !== !0;
}
function QRf({
  cloudAgent: t,
  composer: e,
  isUserFollowup: n,
  isTransportEligible: i,
  isProjectSteeringEnabled: r,
  preferSteerForUserFollowup: s = !1
}) {
  const o = Fgl(t, e);
  return !n || !o && !s || !i() ? !1 : o && r() || s;
}
var ut0 = L({
  "projectFollowupSteeringPolicy.js"() {
    "use strict";

    E(), ju(), sRi(), v4e();
  }
});
function Bgl({
  newMessageBehavior: t,
  manualSendBehavior: e,
  isAlternate: n
}) {
  switch (t) {
    case "stop-and-send":
    case "steer":
      return {
        behavior: n ? "queue" : t,
        isAlternate: n
      };
    case "send":
    case "queue":
      return {
        behavior: n ? e === "steer" ? "steer" : "stop-and-send" : "queue",
        isAlternate: n
      };
    default:
      return {
        behavior: n ? "stop-and-send" : "queue",
        isAlternate: n
      };
  }
}
function ZRf({
  newMessageBehavior: t,
  manualSendBehavior: e,
  isAlternate: n,
  isSimulatedSubmission: i,
  isSteeringAvailable: r,
  preferSteerForPrimary: s,
  mustPreserveQueue: o
}) {
  let {
    behavior: a
  } = Bgl({
    newMessageBehavior: t,
    manualSendBehavior: e,
    isAlternate: n
  });
  return !n && s && (a = "steer"), i && (a = "queue"), a === "steer" && !r && (a = n ? "stop-and-send" : "queue"), o && (a = "queue"), a;
}
function Ugl(t) {
  const e = t.promptInputForceSubmit === !0;
  switch (t.queueDefaultBehavior) {
    case "stop-and-send":
      return !e;
    case "queue":
    case "send":
    case "steer":
      return !1;
  }
  return e;
}
function oRi(t) {
  const e = t === !0;
  return {
    altKey: !1,
    ctrlKey: e && !vr,
    metaKey: e && vr,
    shiftKey: !1
  };
}
var aRi = L({
    "queueMessageSubmitPolicy.js"() {
      "use strict";

      E(), Ri();
    }
  }),
  JRf = {};
fa(JRf, {
  IComposerChatService: () => L0,
  isPrimaryModifierKey: () => JRn,
  unattendedSubmitFlags: () => lRi
});
function JRn(t) {
  return vr ? t.metaKey : t.ctrlKey;
}
function lRi(t) {
  return {
    skipClearInput: t?.skipClearInput,
    skipFocusAfterSubmission: t?.skipFocusAfterSubmission,
    _internalPreserveDraft: t?._internalPreserveDraft
  };
}
var L0,
  xV = L({
    "composerChatServiceInterface.js"() {
      "use strict";

      E(), Ri(), kt(), L0 = Qn("composerChatService");
    }
  }),
  eMe = L({
    "types.js"() {
      "use strict";

      E(), TTt();
    }
  });
function dt0(t, e, n) {
  t.debug(cRi, e, n);
}
function tMe(t, e, n) {
  t.info(cRi, e, n);
}
function VD(t, e, n) {
  t.warn(cRi, e, n);
}
function ht0(t, e) {
  t.warn(cRi, "Canvas open failed", e);
}
var cRi,
  e2n,
  eds = L({
    "canvasLogger.js"() {
      "use strict";

      E(), cRi = "canvas", e2n = (t => (t.BrowserCanvasDisabled = "browser_canvas_disabled", t.InvalidCanvasPath = "invalid_canvas_path", t.LocationUnresolved = "location_unresolved", t.RegistrationFailed = "registration_failed", t.BrowserOpenFailed = "browser_open_failed", t))(e2n || {});
    }
  });
async function Lze(t, e, n, i, r) {
  t.enter(e, n, r);
  try {
    return await i();
  } finally {
    t.exit(e, n);
  }
}
var clt,
  e2f,
  jEt = L({
    "asyncOperationRegistry.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), clt = Qn("asyncOperationRegistry"), e2f = class extends at {
        constructor() {
          super(), this._activeOperations = new Map();
        }
        enter(t, e, n) {
          let i = this._activeOperations.get(t);
          i || (i = new Map(), this._activeOperations.set(t, i));
          const r = i.get(e);
          r ? (r.count += 1, n && (r.metadata = {
            ...n,
            enteredAt: n.enteredAt ?? Date.now()
          })) : i.set(e, {
            count: 1,
            metadata: n ? {
              ...n,
              enteredAt: n.enteredAt ?? Date.now()
            } : void 0
          });
        }
        exit(t, e) {
          const n = this._activeOperations.get(t);
          if (n) {
            const i = n.get(e);
            !i || i.count <= 1 ? n.delete(e) : i.count -= 1, n.size === 0 && this._activeOperations.delete(t);
          }
        }
        getActiveOperations(t) {
          const e = this._activeOperations.get(t);
          return e ? Array.from(e.keys()) : [];
        }
        getOperationMetadata(t, e) {
          return this._activeOperations.get(t)?.get(e)?.metadata;
        }
        updateMetadata(t, e, n) {
          const i = this._activeOperations.get(t),
            r = i?.get(e);
          !i || !r || i.set(e, {
            count: r.count,
            metadata: {
              ...r.metadata,
              ...n,
              enteredAt: n.enteredAt ?? Date.now()
            }
          });
        }
        getActiveOperationsWithMetadata(t) {
          const e = this._activeOperations.get(t);
          return e ? Array.from(e.entries()).map(([n, i]) => ({
            location: n,
            metadata: i.metadata
          })) : [];
        }
        clear(t) {
          this._activeOperations.delete(t);
        }
      }, Cn(clt, e2f, 1);
    }
  }),
  pt0 = L({
    "collect.ts"() {
      "use strict";

      E();
    }
  }),
  OKt,
  t2f,
  uRi = L({
    "limits.ts"() {
      "use strict";

      E(), OKt = 1e4, t2f = 1e6;
    }
  }),
  n2f,
  i2f = L({
    "errors.ts"() {
      "use strict";

      E(), uRi(), n2f = class extends Error {
        constructor(t) {
          super(`Hook additional_context for ${t.hookEventName} is ${t.actualLength} chars (max ${t.maxLength}).`), this.name = "HookAdditionalContextTooLargeError", this.hookEventName = t.hookEventName, this.actualLength = t.actualLength, this.maxLength = t.maxLength;
        }
      };
    }
  });
function mt0(t) {
  return t === qd.sessionStart || t === qd.beforeSubmitPrompt || t === qd.preToolUse || t === qd.postToolUse || t === qd.postToolUseFailure;
}
var r2f,
  s2f = L({
    "spec.ts"() {
      "use strict";

      E(), TTt(), r2f = Object.fromEntries(Array.from(_is).map(t => {
        if (!mt0(t)) throw new Error(`HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT lists ${t} but HookStepAdditionalContextEventName does not include it. Extend the Extract<> union in spec.ts.`);
        return [t, {
          hookEventName: t
        }];
      }));
    }
  });
function ft0(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 ? e : void 0;
}
function gt0(t, e) {
  const n = r2f[t];
  return n === void 0 ? [] : vt0({
    hookEventName: n.hookEventName,
    additionalContext: e
  });
}
function vt0({
  hookEventName: t,
  additionalContext: e
}) {
  const n = ft0(e);
  if (n === void 0) return [];
  if (n.length > OKt) throw new n2f({
    hookEventName: t,
    actualLength: n.length,
    maxLength: OKt
  });
  return [new cBt({
    hookEventName: t,
    content: n
  })];
}
var _t0 = L({
  "factories.ts"() {
    "use strict";

    E(), iri(), i2f(), uRi(), s2f();
  }
});
function bt0(t, e) {
  const n = t?.trim();
  if (!n) return;
  if (n.length > OKt) {
    e?.(n.length, OKt);
    return;
  }
  return `<system_reminder>
${RRk(n)}
</system_reminder>`;
}
var o2f = L({
  "hook-additional-context-render.ts"() {
    "use strict";

    E(), TTt(), uRi();
  }
});
async function yt0(t, e = {}) {
  const n = t?.trim();
  if (!n) return {
    kind: "empty"
  };
  if (n.length <= OKt) return {
    kind: "inline",
    reminder: bt0(n)
  };
  if (n.length > t2f) return {
    kind: "dropped",
    reason: "exceeded_hard_max",
    actualLength: n.length
  };
  if (!e.spillWriter) return {
    kind: "dropped",
    reason: "no_spill_writer_configured",
    actualLength: n.length
  };
  let i;
  try {
    i = await e.spillWriter(n);
  } catch (r) {
    return {
      kind: "dropped",
      reason: `spill_write_failed: ${r instanceof Error ? r.message : String(r)}`,
      actualLength: n.length
    };
  }
  return {
    kind: "spilled",
    reminder: St0(i, n.length),
    absPath: i
  };
}
function St0(t, e) {
  return `<system_reminder>
${[`The beforeSubmitPrompt hook produced ${e} characters of additional context, which exceeds the ${OKt}-character inline cap.`, `The full content has been written to \`${t}\`.`, "Read that file now before responding so you can incorporate the context."].join(" ")}
</system_reminder>`;
}
var kt0 = L({
    "hook-additional-context-spill.ts"() {
      "use strict";

      E(), o2f(), uRi();
    }
  }),
  wt0 = L({
    "render.ts"() {
      "use strict";

      E(), TTt();
    }
  }),
  Ct0 = L({
    "index.ts"() {
      E(), pt0(), i2f(), _t0(), o2f(), kt0(), uRi(), wt0(), s2f();
    }
  });
function tds(t) {
  return t.timeStamp + Qr(t).performance.timeOrigin - Ut.performance.timeOrigin;
}
function Tt0(t) {
  const e = Math.max(0, t.anchorAt - t.submitCalledAt);
  if (t.queuedAtMs !== void 0) {
    const i = t.submitCalledAtEpochMs - t.queuedAtMs;
    return {
      source: "queue",
      preSubmitMs: e,
      queueWaitMs: i >= 0 ? i : void 0
    };
  }
  const n = t.submitRequestedAt === void 0 ? void 0 : t.submitCalledAt - t.submitRequestedAt;
  return n !== void 0 && n >= 0 && n <= l2f ? {
    source: "input_event",
    preSubmitMs: n + e,
    preSubmitInputMs: n
  } : {
    source: "submit_call",
    preSubmitMs: e
  };
}
function a2f(t, e) {
  const n = t.firstTransportRunStartedAt,
    i = t.transportRunStartedAt,
    r = t.firstRequestSentAt;
  return {
    postPhaseStartClientMs: n !== void 0 && e !== void 0 ? n - e : void 0,
    transportPreSendMs: r !== void 0 && i !== void 0 ? r - i : void 0,
    authReadyWaitMs: t.authReadyWaitMs,
    headerInjectionMs: t.headerInjectionMs
  };
}
function Et0(t) {
  const e = t.ttftMs - t.firstOutputReceivedMs;
  if (!(e < 0)) return {
    transit: Math.max(0, t.firstOutputReceivedMs - t.preNetworkMs - t.serverFirstTokenMs),
    post_arrival_client: e,
    server_wait_for_first_event: t.serverWaitForFirstEventMs
  };
}
function nds(t, e, n) {
  for (const i of Object.keys(jgl)) {
    const r = e[i];
    r !== void 0 && Number.isFinite(r) && r >= 0 && t.distribution({
      stat: jgl[i],
      value: r,
      tags: n
    });
  }
}
function It0(t, e, n) {
  const i = new Pt(),
    r = new df();
  i.add(On(() => r.complete()));
  const s = () => {
      i.add($l(() => {
        try {
          e();
        } finally {
          i.dispose();
        }
      }, 0));
    },
    o = n?.commitWindow ?? t;
  return i.add(sT(o, () => {
    o === t ? s() : i.add(sT(t, s, $gl));
  }, $gl)), i.add($l(() => i.dispose(), n?.maxWaitMs ?? c2f)), {
    settled: r.p,
    dispose: () => i.dispose()
  };
}