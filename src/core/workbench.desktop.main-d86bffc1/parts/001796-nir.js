function nir({
  isGlass: e,
  currentWorkspaceId: t,
  composerWorkspaceIdentifier: n
}) {
  return !e || n?.id === t;
}
var S4,
  iir,
  EMo,
  hz = W({
    "composerAgent.js"() {
      "use strict";

      I(), nt(), S4 = vn("composerAgentService"), iir = class extends Error {
        constructor(e) {
          super(`Duplicate step-started event detected at offset ${e}`), this.name = "DuplicateStepStartedError", this.offsetKey = e;
        }
      }, EMo = class extends Error {
        constructor(e) {
          super(`Restarting from beginning: ${e}`), this.name = "RestartFromBeginningError";
        }
      };
    }
  });
function iA_(e) {
  switch (e) {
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
      return e;
    default:
      return "other";
  }
}
function cpe(e) {
  if (e === void 0) return GE.AGENT;
  switch (e) {
    case "agent":
      return GE.AGENT;
    case "chat":
      return GE.ASK;
    case "plan":
      return GE.PLAN;
    case "debug":
      return GE.DEBUG;
    case "triage":
      return GE.TRIAGE;
    case "multitask":
      return GE.MULTITASK;
    default:
      return GE.AGENT;
  }
}
function g6n(e) {
  if (e === void 0) return "agent";
  switch (e) {
    case GE.ASK:
      return "chat";
    case GE.PLAN:
      return "plan";
    case GE.DEBUG:
      return "debug";
    case GE.TRIAGE:
      return "triage";
    case GE.MULTITASK:
      return "multitask";
    case GE.AGENT:
    case GE.UNSPECIFIED:
    default:
      return "agent";
  }
}
function L2h(e) {
  return e !== "chat";
}
var fEe = W({
  "composerModeUtils.js"() {
    "use strict";

    I(), Md();
  }
});
function rA_(e) {
  return Gzt(e.id) !== void 0;
}
function rir(e, t) {
  const n = t.trim();
  if (!n) return;
  const i = Gzt(n);
  if (i !== void 0) {
    const a = e.find(c => Gzt(c.id) === i);
    if (a) return a;
  }
  const r = e.filter(rA_),
    s = n.toLowerCase(),
    o = r.find(a => a.id.toLowerCase() === s);
  return o || ull(r, n);
}
function IMo(e) {
  return e?.status === "connected" || e?.status === "degraded" || e?.isConnected === !0;
}
function sA_(e) {
  return e.startsWith(AMo) && fQg(e.slice(AMo.length));
}
function oA_(e) {
  return e.hasPendingQuery && e.userDecision !== "rejected";
}
function aA_(e, t) {
  if (!(!e || !t)) try {
    const n = JSON.parse(e);
    if (typeof n != "object" || n === null) return;
    const i = n;
    return i.version !== 1 || i.authId !== t || typeof i.agentId != "string" || i.agentId.length === 0 || typeof i.toolCallId != "string" || i.toolCallId.length === 0 || typeof i.queryId != "number" || !Number.isSafeInteger(i.queryId) || i.queryId <= 0 || i.userDecision !== "accepted" && i.userDecision !== "rejected" || i.skipReason !== void 0 && i.skipReason !== "user" || typeof i.nonce != "string" || i.nonce.length === 0 ? void 0 : {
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
function N2h(e) {
  return e.resolution.agentId === e.agentId && e.resolution.toolCallId === e.toolCallId && e.resolution.queryId === e.queryId;
}
async function cA_(e) {
  const t = e.timeoutMs ?? O2h;
  if (e.abortSignal?.aborted) return "aborted";
  const n = e.mcpServers.value,
    i = rir(n, e.plusMenuServerId);
  return IMo(i) ? "connected" : await new Promise(r => {
    let s;
    const o = e.mcpServers.onChange(l => {
        const u = rir(l, e.plusMenuServerId);
        IMo(u) && (c(), r("connected"));
      }),
      a = () => {
        c(), r("aborted");
      },
      c = () => {
        s !== void 0 && (clearTimeout(s), s = void 0), o.dispose(), e.abortSignal?.removeEventListener("abort", a);
      };
    e.abortSignal?.addEventListener("abort", a, {
      once: !0
    }), s = setTimeout(() => {
      c(), r("timeout");
    }, t);
  });
}
var xMo,
  O2h,
  AMo,
  F2h,
  RMo = W({
    "cloudMcpAuthInteraction.js"() {
      "use strict";

      I(), Sc(), Y9n(), xMo = "cloud_agent_interactive_mcp_auth", O2h = 120 * 1e3, AMo = "Rejected: ", F2h = 3e4;
    }
  });
function lA_(e) {
  return `Waiting for ${e?.trim() || "the self-hosted worker"} to reconnect`;
}
function sir(e) {
  const {
    scrollTop: t,
    totalHeight: n,
    viewportHeight: i
  } = e;
  return n <= i ? !0 : t >= n - i - V2h;
}
var B2h,
  MMo,
  U2h,
  DMo,
  $2h,
  f6n,
  H2h,
  W2h,
  G2h,
  j2h,
  V2h,
  Rit = W({
    "composerMessagesTypes.js"() {
      "use strict";

      I(), mi(), B2h = 6, MMo = bFs, U2h = 200, DMo = "Warming up\u2026", $2h = "Preparing\u2026", f6n = "Reconnecting...", H2h = "Updating canvas\u2026", W2h = "Updating visualization\u2026", G2h = 50, j2h = .875, V2h = 50;
    }
  });
function uA_(e) {
  Lv(e.storageService, "sandboxNetworkDefault", "allow_all"), e.analyticsService.trackEvent("network_access.enabled"), e.composerNotificationService.dismissNotification();
}
function oir(e) {
  return WG(e);
}
function dA_(e, t) {
  return oir(e) && t.checkFeatureGate(xMo, {
    disableExposureLog: !0
  });
}
function hA_(e) {
  const t = e.hideBottomPaddingBlock ? tXs : tXs + (e.isPlan ? 72 : 50),
    n = e.viewportHeight === void 0 || e.viewportHeight <= 0 ? 0 : Math.min(240, Math.max(80, Math.round(e.viewportHeight * .2)));
  return Math.max(t, e.overlayHeight) + e.inputAreaGap + n;
}
function pA_(e) {
  return !e || e.type !== kr.HUMAN || e.isSimulatedMsg !== !0 ? !1 : e.simulatedMsgReason === Jp.COMMIT_REMINDER;
}
function PMo(e) {
  return _Te(e) ? e?.simulatedMessageMetadata?.suppressUIDisplay !== !0 : !1;
}
function mA_(e) {
  return e?.grouping?.backgroundTaskCompletionKind === "subagent" ? !0 : Yzi(e) === "subagent";
}
function LMo(e) {
  return !e || e.type !== kr.HUMAN || e.isSimulatedMsg !== !0 || !NYd(e.simulatedMsgReason) ? !1 : e.hasContextualGitActionRichText === !0 || Tte(e.richText ?? "") !== void 0;
}
function Xzt(e) {
  if (!(!e || e.type !== kr.HUMAN) && !LMo(e) && e.isSimulatedMsg === !0) return Rb_(e.simulatedMsgReason, e.simulatedMessageMetadata);
}
function air(e) {
  return !e || e.type !== kr.HUMAN ? !1 : PMo(e) || Xzt(e) !== void 0 || e.eventNotification !== void 0;
}
function K1t(e) {
  return e.isPlanExecution === !0 || e.simulatedMsgReason === Jp.PLAN_EXECUTION || e.simulatedMsgReason === Jp.BUILD_IN_PARALLEL;
}
function q2h(e) {
  if (e.turnSteer === !0 || e.simulatedMsgReason === Jp.SUBSCRIPTION || e.simulatedMsgReason === Jp.BACKGROUND_TASK_COMPLETION) return !1;
  if (e.isSimulatedMsg !== !0) return !0;
  const t = {
    type: kr.HUMAN,
    isSimulatedMsg: !0,
    simulatedMsgReason: e.simulatedMsgReason,
    text: e.text,
    richText: e.richText,
    isPlanExecution: e.executePlanInfo !== void 0
  };
  return (e.text.trim() !== "" || (e.richText ?? "").trim() !== "") && !v6n(t);
}
function v6n(e) {
  return !e || e.type !== kr.HUMAN ? !1 : Dlv({
    isSimulated: e.isSimulatedMsg === !0,
    isPlanExecution: K1t(e),
    hasUserAuthoredContent: LMo(e),
    isVisibleBackgroundTaskCompletion: PMo(e),
    hasActionChipDisplay: Xzt(e) !== void 0,
    hasEventNotification: e.eventNotification !== void 0
  });
}
function gA_(e) {
  return _Te(e) || e?.eventNotification !== void 0;
}
function BNe(e) {
  const t = e.grouping?.simulatedMessageMetadataTitle,
    n = e.grouping?.simulatedMessageMetadataTaskId,
    i = e.grouping?.simulatedMessageMetadataSuppressUIDisplay,
    r = t !== void 0 || n !== void 0 || i !== void 0 ? {
      ...(t !== void 0 ? {
        title: t
      } : {}),
      ...(n !== void 0 ? {
        taskId: n
      } : {}),
      ...(i !== void 0 ? {
        suppressUIDisplay: i
      } : {})
    } : void 0;
  return {
    type: e.type,
    isSimulatedMsg: e.grouping?.isSimulatedMsg,
    simulatedMsgReason: e.grouping?.simulatedMsgReason,
    hasContextualGitActionRichText: e.grouping?.hasContextualGitActionRichText,
    ...(r !== void 0 ? {
      simulatedMessageMetadata: r
    } : {}),
    isPlanExecution: e.grouping?.isPlanExecution,
    ...(e.grouping?.hasEventNotification === !0 ? {
      eventNotification: !0
    } : {}),
    ...(e.grouping !== void 0 ? {
      grouping: e.grouping
    } : {})
  };
}
function Y1t(e) {
  const t = e.fullConversationHeadersOnly,
    n = e.subagentInfo;
  return n?.subagentTypeName === gN && (n.conversationLengthAtSpawn ?? 0) > 0 ? t.slice(n.conversationLengthAtSpawn) : t;
}
function fA_(e, t) {
  if (e === void 0 || e.length === 0) return [];
  const n = new Set(t.map(i => i.bubbleId));
  return e.filter(i => n.has(i));
}
function z2h(e) {
  return fA_(e.generatingBubbleIds, Y1t(e));
}
function vA_(e, t) {
  return e.generatingBubbleIds?.includes(t) ? Y1t(e).some(n => n.bubbleId === t) : !1;
}
function _A_(e, t) {
  return !(!t || e.cloudAwaitingTurnStart === !0 || Y1t(e).length === 0);
}
function _6n(e) {
  return e?.subagentInfo?.subagentTypeName === gN;
}
function bA_(e, t) {
  return e.filter(n => {
    if (t.hiddenCommitReminderBubbleIds.has(n.bubbleId)) return !1;
    if (n.type !== kr.HUMAN) return !0;
    const i = t.getUntrackedBubble(n.bubbleId),
      r = i !== void 0 && i.isPlaceholder !== !0 ? i : n.grouping !== void 0 ? BNe(n) : n;
    return !mA_(r);
  });
}
function K2h(e) {
  const {
    header: t,
    getBubble: n,
    classify: i,
    cache: r
  } = e;
  if (t.grouping !== void 0) return i(BNe(t));
  const s = n(t.bubbleId);
  if (s !== void 0 && s.isPlaceholder !== !0) {
    const o = i(s);
    return r.set(t.bubbleId, o), o;
  }
  return r.get(t.bubbleId) ?? i(s);
}
function yA_(e, t, n) {
  const i = new Set();
  let r = !1;
  for (const s of e) s.type === kr.HUMAN && (r = K2h({
    header: s,
    getBubble: t,
    classify: pA_,
    cache: n
  })), r && i.add(s.bubbleId);
  return i;
}
function Zzt(e) {
  e[kue];
}
function NMo(e) {
  return Zzt(e), yr(() => e.slice()).find(n => {
    if (n.type !== kr.AI) return !1;
    const i = n.grouping;
    return i !== void 0 && i.isSimulatedMsg !== !0 && (i.hasText === !0 || i.hasThinking === !0 || i.capabilityType === fs.TOOL_FORMER && i.toolCallId !== void 0);
  });
}
function Y2h(e, t) {
  Zzt(e);
  const n = yr(() => e.map(i => i.bubbleId));
  for (const i of n) {
    const r = t(i);
    if (r?.type === kr.AI && (r.text !== void 0 && r.text.trim().length > 0 || r.thinking?.text !== void 0 && r.thinking.text.trim().length > 0)) return !0;
  }
  return !1;
}
function SA_(e, t) {
  return e === void 0 ? !1 : e.toolFormerTool !== void 0 ? e.toolFormerTool !== t : e.toolDisplayComputed === !0;
}
function kA_(e) {
  let t, n;
  for (let i = e.length - 1; i >= 0 && (!n || !t); i--) {
    const r = e[i];
    !n && r.type === kr.HUMAN && (n = r.bubbleId), !t && r.type === kr.AI && (t = r.bubbleId);
  }
  return {
    lastAiBubbleId: t,
    lastHumanBubbleId: n
  };
}
function X2h(e) {
  if (e?.startedAtMs !== void 0) return e.startedAtMs;
  const t = e?.createdAt;
  if (!t) return;
  const n = Date.parse(t);
  return Number.isFinite(n) ? n : void 0;
}
var h9 = W({
  "composerMessagesHelpers.js"() {
    "use strict";

    I(), Sc(), mi(), ti(), Md(), Nu(), qm(), Kw(), sd(), RMo(), Bzi(), Tg(), ybe(), pNe(), SF(), kFn(), Rit();
  }
});
function Z2h(e, t) {
  const n = Object.keys(e),
    i = Object.keys(t),
    r = e,
    s = t;
  return n.length === i.length && n.every(o => Object.prototype.hasOwnProperty.call(t, o) && Object.is(r[o], s[o]));
}
function Q2h(e) {
  if (typeof e != "object" || e === null) return;
  const t = e.constructor?.typeName;
  return typeof t == "string" ? t : void 0;
}
function J2h(e, t) {
  if (e === void 0 || t === void 0) return !1;
  const n = Q2h(e),
    i = Q2h(t);
  return n !== void 0 && i !== void 0 && n !== i;
}
function cir(e, t) {
  const n = {
      ...e?.additionalData,
      ...t.additionalData
    },
    i = e?.additionalData,
    r = i !== void 0 && Z2h(i, n) ? i : n,
    s = {
      ...e,
      ...t,
      additionalData: r
    };
  if (e !== void 0) {
    const o = s;
    t.tool !== void 0 && t.tool !== e.tool ? (t.params === void 0 && o.params !== void 0 && (o.params = void 0), t.result === void 0 && o.result !== void 0 && (o.result = void 0)) : (J2h(e.params, t.params) && (o.params = e.params), J2h(e.result, t.result) && (o.result = e.result));
  }
  return e !== void 0 && Z2h(e, s) ? e : s;
}
var OMo = W({
  "toolFormerDataMergeUtils.js"() {
    "use strict";

    I();
  }
});
function eOh() {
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
function wA_(e) {
  return e.additionalData?.backgrounded === !0 ? !1 : e.toolCallId !== void 0 && e.status === "loading" && e.additionalData?.status === "running" && e.params?.isBackground !== !0 && e.result?.backgroundShellId === void 0;
}
function CA_(e) {
  const t = e.result?.backgroundShellId !== void 0 && e.result.isRunningInBackground !== !1;
  return e.toolCallId !== void 0 && (t || e.status === "loading" && !tOh(e.additionalData?.status) && (e.additionalData?.backgrounded === !0 || e.params?.isBackground === !0));
}
function tOh(e) {
  return e === "success" || e === "error" || e === "cancelled" || e === "submitted";
}
function TA_(e, t) {
  if (!e.toolCallId || e.result !== void 0 || e.additionalData?.backgrounded === !0) return !1;
  const n = e.additionalData?.status;
  if (tOh(n)) return !1;
  const i = e.additionalData?.subagentComposerId,
    r = i ? t.getHandleIfLoaded(i) : void 0,
    s = r ? t.getComposerData(r) : void 0;
  return s?.status === "generating" || s?.isContinuationInProgress === !0 ? !0 : e.status === "loading" && (n === void 0 || n === "pending" || n === "loading" || n === "running");
}
function nOh(e) {
  if (e.toolCallIds.length === 0) return;
  const t = new Set(e.toolCallIds),
    n = e.composerDataService.getComposerData(e.composerDataHandle);
  if (n) for (const i of rOh(n.fullConversationHeadersOnly, e.beforeBubbleId)) {
    const s = n.conversationMap[i.bubbleId]?.toolFormerData,
      o = s?.toolCallId;
    s?.tool !== e.tool || !o || !t.has(o) || e.composerDataService.updateComposerBubbleSetStore(e.composerDataHandle, i.bubbleId, a => e.applyUpdate(a, o));
  }
}
function iOh(e) {
  nOh({
    ...e,
    tool: ct.TASK_V2,
    applyUpdate: t => {
      t("toolFormerData", "status", "loading"), t("toolFormerData", "additionalData", n => ({
        ...(n ?? {}),
        status: "running",
        backgrounded: !0
      }));
    }
  });
}
function rOh(e, t) {
  const n = t === void 0 ? -1 : e.findIndex(s => s.bubbleId === t),
    i = n === -1 ? e : e.slice(0, n);
  let r = -1;
  for (let s = i.length - 1; s >= 0; s--) if (i[s]?.type === kr.HUMAN) {
    r = s;
    break;
  }
  return r === -1 ? i : i.slice(r + 1);
}
function EA_(e, t) {
  const n = `/${t}.txt`;
  return e?.endsWith(n) ? e.slice(0, -n.length) : void 0;
}
function FMo(e, t) {
  return new AGi({
    toolCallId: e,
    resolution: {
      case: "shellResult",
      value: t
    }
  });
}
function IA_(e, t) {
  const n = t.result?.backgroundShellId;
  if (n === void 0) return;
  const i = t.additionalData?.backgrounded === !0 ? aDn.USER_REQUEST : aDn.TIMEOUT;
  return FMo(e, new z$({
    terminalsFolder: EA_(t.result?.terminalInstancePath, n),
    result: {
      case: "success",
      value: new vkt({
        shellId: n,
        command: t.result?.updatedCommand ?? t.params?.command ?? "",
        workingDirectory: t.result?.resultingWorkingDirectory ?? "",
        backgroundReason: i,
        interleavedOutput: t.result?.outputRaw || t.result?.output || ""
      })
    }
  }));
}
function xA_(e, t) {
  const n = t.result;
  if (!n || n.backgroundShellId !== void 0 || n.notInterrupted === !1) return;
  const i = n.exitCodeV2 ?? n.exitCode,
    r = n.rejected === !0 || i !== void 0 && i !== 0,
    s = n.updatedCommand ?? t.params?.command ?? "",
    o = n.resultingWorkingDirectory ?? "",
    a = n.outputRaw || n.output || "",
    c = n.outputLocation;
  return FMo(e, new z$({
    result: r ? {
      case: "failure",
      value: new lDn({
        command: s,
        workingDirectory: o,
        interleavedOutput: a,
        exitCode: i ?? 1,
        outputLocation: c
      })
    } : {
      case: "success",
      value: new vkt({
        command: s,
        workingDirectory: o,
        interleavedOutput: a,
        exitCode: i ?? 0,
        outputLocation: c
      })
    }
  }));
}
function AA_(e, t) {
  return FMo(e, t);
}
function RA_(e) {
  return new AGi({
    toolCallId: e,
    resolution: {
      case: "taskResult",
      value: new fhe({
        result: {
          case: "success",
          value: new ptt({
            isBackground: !0,
            backgroundReason: ebe.USER_REQUEST
          })
        }
      })
    }
  });
}
function sOh(e) {
  nOh({
    ...e,
    tool: ct.RUN_TERMINAL_COMMAND_V2,
    applyUpdate: (t, n) => {
      const i = e.shellResultsByToolCallId.get(n),
        r = i?.result.case === "success" ? i.result.value : void 0;
      t("toolFormerData", "additionalData", s => ({
        ...(s ?? {}),
        backgrounded: !0
      })), r !== void 0 && t("toolFormerData", "result", new Iq({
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
function MA_(e) {
  iOh({
    composerDataHandle: e.composerDataHandle,
    composerDataService: e.composerDataService,
    toolCallIds: e.subagentToolCallIds,
    beforeBubbleId: e.beforeBubbleId
  }), sOh({
    composerDataHandle: e.composerDataHandle,
    composerDataService: e.composerDataService,
    toolCallIds: e.shellToolCallIds,
    shellResultsByToolCallId: new Map(),
    beforeBubbleId: e.beforeBubbleId
  });
}
function oOh(e) {
  const t = BMo({
    composerDataHandle: e.composerDataHandle,
    composerDataService: e.composerDataService,
    beforeBubbleId: e.steerBubbleId
  });
  return MA_({
    composerDataHandle: e.composerDataHandle,
    composerDataService: e.composerDataService,
    shellToolCallIds: t.shellToolCallIds,
    subagentToolCallIds: t.subagentToolCallIds,
    beforeBubbleId: e.steerBubbleId
  }), t;
}
function aOh(e) {
  const {
    shellToolCallIds: t,
    subagentToolCallIds: n
  } = BMo(e);
  return t.length > 0 || n.length > 0;
}
function BMo(e) {
  const t = e.composerDataService.getComposerData(e.composerDataHandle),
    n = new Set(),
    i = new Set(),
    r = new Set(),
    s = [];
  if (!t) return {
    shellToolCallIds: [],
    alreadyBackgroundedShellToolCallIds: [],
    subagentToolCallIds: [],
    resolutions: []
  };
  for (const o of rOh(t.fullConversationHeadersOnly, e.beforeBubbleId)) {
    const c = t.conversationMap[o.bubbleId]?.toolFormerData;
    if (c) {
      if (c.tool === ct.RUN_TERMINAL_COMMAND_V2) {
        const l = wA_(c),
          u = CA_(c);
        if (c.toolCallId && l) n.add(c.toolCallId);else if (c.toolCallId && u) {
          i.add(c.toolCallId);
          const h = IA_(c.toolCallId, c);
          h && s.push(h);
        } else if (c.toolCallId) {
          const h = xA_(c.toolCallId, c);
          h && s.push(h);
        }
        continue;
      }
      if (c.tool === ct.TASK_V2) {
        const l = TA_(c, e.composerDataService);
        c.toolCallId && l && r.add(c.toolCallId);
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
async function DA_(e) {
  if (!e.experimentService.checkFeatureGate("long_running_jobs", {
    disableExposureLog: !1
  })) return eOh();
  const t = e.composerDataHandle.data.conversationActionManager;
  if (!t) return eOh();
  const n = BMo(e),
    i = e.composerAgentService.getResourceAccessor(e.composerDataHandle.composerId),
    r = i?.get(M_o),
    s = i?.get(ubo),
    [o, a] = await Promise.all([Promise.all(n.shellToolCallIds.map(async F => {
      if (!r) return {
        toolCallId: F,
        outcome: "errored"
      };
      try {
        const H = await r.execute(Vh(), new fHs({
          toolCallId: F
        }));
        return H.status !== dHs.ACCEPTED ? {
          toolCallId: F,
          outcome: "notFound"
        } : H.shellResult ? {
          toolCallId: F,
          outcome: "accepted",
          shellResult: H.shellResult
        } : {
          toolCallId: F,
          outcome: "errored"
        };
      } catch {
        return {
          toolCallId: F,
          outcome: "errored"
        };
      }
    })), Promise.all(n.subagentToolCallIds.map(async F => {
      if (!s) return {
        toolCallId: F,
        outcome: "errored"
      };
      try {
        const H = await s.execute(Vh(), new yji({
          toolCallId: F
        }));
        return {
          toolCallId: F,
          outcome: H.status === Vwt.ACCEPTED ? "accepted" : "notFound"
        };
      } catch {
        return {
          toolCallId: F,
          outcome: "errored"
        };
      }
    }))]),
    c = (F, H) => F.filter(B => B.outcome === H).map(B => B.toolCallId),
    l = c(o, "accepted"),
    u = c(o, "notFound"),
    h = c(o, "errored"),
    p = c(a, "accepted"),
    g = c(a, "notFound"),
    f = c(a, "errored"),
    v = async (F, H) => {
      try {
        return await t.submitConversationAction(new T1({
          action: H === "backgroundSubagentAction" ? {
            case: "backgroundSubagentAction",
            value: new heo({
              toolCallId: F
            })
          } : {
            case: "backgroundShellAction",
            value: new deo({
              toolCallId: F
            })
          }
        })), {
          toolCallId: F,
          submitted: !0
        };
      } catch {
        return {
          toolCallId: F,
          submitted: !1
        };
      }
    },
    [b, y] = await Promise.all([Promise.all(p.map(F => v(F, "backgroundSubagentAction"))), Promise.all(l.map(F => v(F, "backgroundShellAction")))]),
    w = b.filter(F => F.submitted).map(F => F.toolCallId),
    E = y.filter(F => F.submitted).map(F => F.toolCallId),
    x = new Map(o.filter(F => F.outcome === "accepted").map(F => [F.toolCallId, F.shellResult])),
    A = [...x.keys()],
    M = [...n.resolutions, ...A.flatMap(F => {
      const H = x.get(F);
      return H ? [AA_(F, H)] : [];
    }), ...w.map(RA_)],
    D = [...new Set([...A, ...n.alreadyBackgroundedShellToolCallIds])],
    L = b.filter(F => !F.submitted).map(F => F.toolCallId),
    O = y.filter(F => !F.submitted).map(F => F.toolCallId);
  return iOh({
    composerDataHandle: e.composerDataHandle,
    composerDataService: e.composerDataService,
    toolCallIds: w
  }), sOh({
    composerDataHandle: e.composerDataHandle,
    composerDataService: e.composerDataService,
    toolCallIds: A,
    shellResultsByToolCallId: x
  }), {
    ...n,
    resolutions: M,
    shellAcceptedToolCallIds: D,
    shellNotFoundToolCallIds: u,
    shellErroredToolCallIds: [...h, ...O],
    subagentAcceptedToolCallIds: w,
    subagentNotFoundToolCallIds: g,
    subagentErroredToolCallIds: [...f, ...L]
  };
}
var lir = W({
  "composerForegroundToolBackgrounding.js"() {
    "use strict";

    I(), _Z(), Np(), Md(), Eq(), Nu(), lte(), Stt(), uu();
  }
});
function cOh(e) {
  const t = e?.breakdown;
  if (t !== void 0) return {
    totalUsedTokens: t.totalUsedTokens,
    maxTokens: t.maxTokens,
    categories: t.categories.map(n => ({
      id: n.id,
      label: n.label,
      estimatedTokens: n.estimatedTokens,
      ...(n.characterCount !== void 0 ? {
        characterCount: n.characterCount
      } : {})
    }))
  };
}
function lOh(e, t) {
  if (!e || e.maxTokens <= 0) return;
  const n = e.maxTokens,
    i = Math.min(e.usedTokens, n);
  return {
    contextUsagePercent: i / n * 100,
    contextTokensUsed: t ? i : void 0,
    contextTokenLimit: t ? n : void 0
  };
}
function uOh(e) {
  const t = e?.promptContextUsageTree;
  if (t !== void 0) return {
    schemaVersion: t.schemaVersion,
    nodes: t.nodes
  };
}
function UMo(e, t) {
  if (e === void 0) return {};
  const n = {
      promptTokenBreakdown: cOh(e),
      promptContextUsageTree: uOh(e)
    },
    i = lOh(e, t);
  return i && (n.contextUsagePercent = i.contextUsagePercent, n.contextTokensUsed = i.contextTokensUsed, n.contextTokenLimit = i.contextTokenLimit), n;
}
function dOh(e) {
  const t = e?.contextTokensUsed,
    n = e?.contextTokenLimit;
  return t !== void 0 && n !== void 0 && n > 0 ? t / n * 100 : e?.contextUsagePercent;
}
var Qzt = W({
  "promptTokenBreakdown.js"() {
    "use strict";

    I();
  }
});
function $Mo(e) {
  return e.isProject === !0;
}
function hOh(e) {
  if (!$Mo(e)) return !1;
  const t = e.subagentInfo?.parentComposerId?.trim();
  return t === void 0 || t.length === 0;
}
var uir = W({
  "isComposerProjectAgent.js"() {
    "use strict";

    I();
  }
});
function HMo(e, t) {
  return e?.isProject === !0 && !e.subagentParentId?.trim() && !e.cloudSubagentParent?.parentAgentId?.trim() && t !== void 0 && hOh(t);
}
function pOh({
  cloudAgent: e,
  composer: t
}) {
  return t !== void 0 && HMo(e, t) && !t.fullConversationHeadersOnly.some(PA_);
}
function PA_(e) {
  const t = e.grouping;
  return e.type === kr.HUMAN && t?.isSimulatedMsg !== !0 && !ait(t?.simulatedMsgReason) && t?.hasEventNotification !== !0;
}
function mOh({
  cloudAgent: e,
  composer: t,
  isUserFollowup: n,
  isTransportEligible: i,
  isProjectSteeringEnabled: r,
  preferSteerForUserFollowup: s = !1
}) {
  const o = HMo(e, t);
  return !n || !o && !s || !i() ? !1 : o && r() || s;
}
var LA_ = W({
  "projectFollowupSteeringPolicy.js"() {
    "use strict";

    I(), Nu(), uir(), pNe();
  }
});
function WMo({
  newMessageBehavior: e,
  manualSendBehavior: t,
  isAlternate: n
}) {
  switch (e) {
    case "stop-and-send":
    case "steer":
      return {
        behavior: n ? "queue" : e,
        isAlternate: n
      };
    case "send":
    case "queue":
      return {
        behavior: n ? t === "steer" ? "steer" : "stop-and-send" : "queue",
        isAlternate: n
      };
    default:
      return {
        behavior: n ? "stop-and-send" : "queue",
        isAlternate: n
      };
  }
}
function gOh({
  newMessageBehavior: e,
  manualSendBehavior: t,
  isAlternate: n,
  isSimulatedSubmission: i,
  isSteeringAvailable: r,
  preferSteerForPrimary: s,
  mustPreserveQueue: o
}) {
  let {
    behavior: a
  } = WMo({
    newMessageBehavior: e,
    manualSendBehavior: t,
    isAlternate: n
  });
  return !n && s && (a = "steer"), i && (a = "queue"), a === "steer" && !r && (a = n ? "stop-and-send" : "queue"), o && (a = "queue"), a;
}
function NA_(e) {
  const t = e.promptInputForceSubmit === !0;
  switch (e.queueDefaultBehavior) {
    case "stop-and-send":
      return !t;
    case "queue":
    case "send":
    case "steer":
      return !1;
  }
  return t;
}
function OA_(e) {
  const t = e === !0;
  return {
    altKey: !1,
    ctrlKey: t && !Di,
    metaKey: t && Di,
    shiftKey: !1
  };
}
var GMo = W({
    "queueMessageSubmitPolicy.js"() {
      "use strict";

      I(), qn();
    }
  }),
  fOh = {};
rc(fOh, {
  IComposerChatService: () => $R,
  isPrimaryModifierKey: () => Jzt,
  unattendedSubmitFlags: () => vOh
});
function Jzt(e) {
  return Di ? e.metaKey : e.ctrlKey;
}
function vOh(e) {
  return {
    skipClearInput: e?.skipClearInput,
    skipFocusAfterSubmission: e?.skipFocusAfterSubmission,
    _internalPreserveDraft: e?._internalPreserveDraft
  };
}
var $R,
  sae = W({
    "composerChatServiceInterface.js"() {
      "use strict";

      I(), qn(), nt(), $R = vn("composerChatService");
    }
  }),
  aye = W({
    "types.js"() {
      "use strict";

      I(), _nt();
    }
  });
function FA_(e, t, n) {
  e.debug(b6n, t, n);
}
function cye(e, t, n) {
  e.info(b6n, t, n);
}
function FA(e, t, n) {
  e.warn(b6n, t, n);
}
function BA_(e, t) {
  e.warn(b6n, "Canvas open failed", t);
}
var b6n,
  eKt,
  dir = W({
    "canvasLogger.js"() {
      "use strict";

      I(), b6n = "canvas", eKt = (e => (e.BrowserCanvasDisabled = "browser_canvas_disabled", e.InvalidCanvasPath = "invalid_canvas_path", e.LocationUnresolved = "location_unresolved", e.RegistrationFailed = "registration_failed", e.BrowserOpenFailed = "browser_open_failed", e))(eKt || {});
    }
  });
async function UNe(e, t, n, i, r) {
  e.enter(t, n, r);
  try {
    return await i();
  } finally {
    e.exit(t, n);
  }
}
var l$e,
  _Oh,
  Mit = W({
    "asyncOperationRegistry.js"() {
      "use strict";

      I(), we(), Mn(), nt(), l$e = vn("asyncOperationRegistry"), _Oh = class extends Ee {
        constructor() {
          super(), this._activeOperations = new Map();
        }
        enter(e, t, n) {
          let i = this._activeOperations.get(e);
          i || (i = new Map(), this._activeOperations.set(e, i));
          const r = i.get(t);
          r ? (r.count += 1, n && (r.metadata = {
            ...n,
            enteredAt: n.enteredAt ?? Date.now()
          })) : i.set(t, {
            count: 1,
            metadata: n ? {
              ...n,
              enteredAt: n.enteredAt ?? Date.now()
            } : void 0
          });
        }
        exit(e, t) {
          const n = this._activeOperations.get(e);
          if (n) {
            const i = n.get(t);
            !i || i.count <= 1 ? n.delete(t) : i.count -= 1, n.size === 0 && this._activeOperations.delete(e);
          }
        }
        getActiveOperations(e) {
          const t = this._activeOperations.get(e);
          return t ? Array.from(t.keys()) : [];
        }
        getOperationMetadata(e, t) {
          return this._activeOperations.get(e)?.get(t)?.metadata;
        }
        updateMetadata(e, t, n) {
          const i = this._activeOperations.get(e),
            r = i?.get(t);
          !i || !r || i.set(t, {
            count: r.count,
            metadata: {
              ...r.metadata,
              ...n,
              enteredAt: n.enteredAt ?? Date.now()
            }
          });
        }
        getActiveOperationsWithMetadata(e) {
          const t = this._activeOperations.get(e);
          return t ? Array.from(t.entries()).map(([n, i]) => ({
            location: n,
            metadata: i.metadata
          })) : [];
        }
        clear(e) {
          this._activeOperations.delete(e);
        }
      }, un(l$e, _Oh, 1);
    }
  }),
  UA_ = W({
    "collect.ts"() {
      "use strict";

      I();
    }
  }),
  X1t,
  bOh,
  y6n = W({
    "limits.ts"() {
      "use strict";

      I(), X1t = 1e4, bOh = 1e6;
    }
  }),
  yOh,
  SOh = W({
    "errors.ts"() {
      "use strict";

      I(), y6n(), yOh = class extends Error {
        constructor(e) {
          super(`Hook additional_context for ${e.hookEventName} is ${e.actualLength} chars (max ${e.maxLength}).`), this.name = "HookAdditionalContextTooLargeError", this.hookEventName = e.hookEventName, this.actualLength = e.actualLength, this.maxLength = e.maxLength;
        }
      };
    }
  });
function $A_(e) {
  return e === Au.sessionStart || e === Au.beforeSubmitPrompt || e === Au.preToolUse || e === Au.postToolUse || e === Au.postToolUseFailure;
}
var kOh,
  wOh = W({
    "spec.ts"() {
      "use strict";

      I(), _nt(), kOh = Object.fromEntries(Array.from(uXi).map(e => {
        if (!$A_(e)) throw new Error(`HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT lists ${e} but HookStepAdditionalContextEventName does not include it. Extend the Extract<> union in spec.ts.`);
        return [e, {
          hookEventName: e
        }];
      }));
    }
  });
function HA_(e) {
  const t = e?.trim();
  return t !== void 0 && t.length > 0 ? t : void 0;
}
function WA_(e, t) {
  const n = kOh[e];
  return n === void 0 ? [] : GA_({
    hookEventName: n.hookEventName,
    additionalContext: t
  });
}
function GA_({
  hookEventName: e,
  additionalContext: t
}) {
  const n = HA_(t);
  if (n === void 0) return [];
  if (n.length > X1t) throw new yOh({
    hookEventName: e,
    actualLength: n.length,
    maxLength: X1t
  });
  return [new gkt({
    hookEventName: e,
    content: n
  })];
}
var jA_ = W({
  "factories.ts"() {
    "use strict";

    I(), oDn(), SOh(), y6n(), wOh();
  }
});
function VA_(e, t) {
  const n = e?.trim();
  if (!n) return;
  if (n.length > X1t) {
    t?.(n.length, X1t);
    return;
  }
  return `<system_reminder>
${We_(n)}
</system_reminder>`;
}
var COh = W({
  "hook-additional-context-render.ts"() {
    "use strict";

    I(), _nt(), y6n();
  }
});
async function qA_(e, t = {}) {
  const n = e?.trim();
  if (!n) return {
    kind: "empty"
  };
  if (n.length <= X1t) return {
    kind: "inline",
    reminder: VA_(n)
  };
  if (n.length > bOh) return {
    kind: "dropped",
    reason: "exceeded_hard_max",
    actualLength: n.length
  };
  if (!t.spillWriter) return {
    kind: "dropped",
    reason: "no_spill_writer_configured",
    actualLength: n.length
  };
  let i;
  try {
    i = await t.spillWriter(n);
  } catch (r) {
    return {
      kind: "dropped",
      reason: `spill_write_failed: ${r instanceof Error ? r.message : String(r)}`,
      actualLength: n.length
    };
  }
  return {
    kind: "spilled",
    reminder: zA_(i, n.length),
    absPath: i
  };
}
function zA_(e, t) {
  return `<system_reminder>
${[`The beforeSubmitPrompt hook produced ${t} characters of additional context, which exceeds the ${X1t}-character inline cap.`, `The full content has been written to \`${e}\`.`, "Read that file now before responding so you can incorporate the context."].join(" ")}
</system_reminder>`;
}
var KA_ = W({
    "hook-additional-context-spill.ts"() {
      "use strict";

      I(), COh(), y6n();
    }
  }),
  YA_ = W({
    "render.ts"() {
      "use strict";

      I(), _nt();
    }
  }),
  XA_ = W({
    "index.ts"() {
      I(), UA_(), SOh(), jA_(), COh(), KA_(), y6n(), YA_(), wOh();
    }
  });
function hir(e) {
  return e.timeStamp + Ii(e).performance.timeOrigin - rn.performance.timeOrigin;
}
function ZA_(e) {
  const t = Math.max(0, e.anchorAt - e.submitCalledAt);
  if (e.queuedAtMs !== void 0) {
    const i = e.submitCalledAtEpochMs - e.queuedAtMs;
    return {
      source: "queue",
      preSubmitMs: t,
      queueWaitMs: i >= 0 ? i : void 0
    };
  }
  const n = e.submitRequestedAt === void 0 ? void 0 : e.submitCalledAt - e.submitRequestedAt;
  return n !== void 0 && n >= 0 && n <= EOh ? {
    source: "input_event",
    preSubmitMs: n + t,
    preSubmitInputMs: n
  } : {
    source: "submit_call",
    preSubmitMs: t
  };
}
function TOh(e, t) {
  const n = e.firstTransportRunStartedAt,
    i = e.transportRunStartedAt,
    r = e.firstRequestSentAt;
  return {
    postPhaseStartClientMs: n !== void 0 && t !== void 0 ? n - t : void 0,
    transportPreSendMs: r !== void 0 && i !== void 0 ? r - i : void 0,
    authReadyWaitMs: e.authReadyWaitMs,
    headerInjectionMs: e.headerInjectionMs
  };
}
function QA_(e) {
  const t = e.ttftMs - e.firstOutputReceivedMs;
  if (!(t < 0)) return {
    transit: Math.max(0, e.firstOutputReceivedMs - e.preNetworkMs - e.serverFirstTokenMs),
    post_arrival_client: t,
    server_wait_for_first_event: e.serverWaitForFirstEventMs
  };
}
function pir(e, t, n) {
  for (const i of Object.keys(jMo)) {
    const r = t[i];
    r !== void 0 && Number.isFinite(r) && r >= 0 && e.distribution({
      stat: jMo[i],
      value: r,
      tags: n
    });
  }
}
function JA_(e, t, n) {
  const i = new We(),
    r = new $p();
  i.add(en(() => r.complete()));
  const s = () => {
      i.add(nl(() => {
        try {
          t();
        } finally {
          i.dispose();
        }
      }, 0));
    },
    o = n?.commitWindow ?? e;
  return i.add(E_(o, () => {
    o === e ? s() : i.add(E_(e, s, VMo));
  }, VMo)), i.add(nl(() => i.dispose(), n?.maxWaitMs ?? IOh)), {
    settled: r.p,
    dispose: () => i.dispose()
  };
}