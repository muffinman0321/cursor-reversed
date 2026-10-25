function lIS(e) {
  const t = Jda(e.composerDataService, e.handle, e.bubbleId),
    n = eha(e.composerDataService, e.handle, e.bubbleId, t),
    i = e.composerDataService.getToolFormer(e.handle),
    r = nIS({
      result: t?.result,
      outcomeResultCase: e.vm.outcome.resultCase
    }),
    s = iIS({
      userDecision: t?.userDecision,
      status: t?.status,
      hasPendingDecision: n !== void 0,
      hasCapability: i !== void 0,
      resultKind: r,
      cloudAnswer: r === "prompted" ? Odm(e.composerDataService, e.handle, t?.toolCallId) : void 0
    }),
    o = t?.params?.serverIdentifier ?? e.vm.serverIdentifier,
    a = n?.startedAt,
    c = e.reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAuthBlocking ?? !0,
    l = dA_(e.handle.data, e.experimentService);
  return {
    state: s,
    serverIdentifier: o,
    serverLabel: Lsr(o ?? "", e.mcpService.allServers()) || o || "MCP server",
    alreadyAuthenticated: t?.additionalData?.alreadyAuthenticated === !0,
    canAct: l ? oIS({
      toolCallId: t?.toolCallId,
      state: s
    }) : t?.toolCallId !== void 0 && !oir(e.handle.data) && (s === "authenticating" || n !== void 0),
    useCloudActions: l,
    showTimeout: rIS({
      blocking: c,
      state: s,
      timeoutStartedAtMs: a
    }),
    timeoutStartedAtMs: a,
    errorMessage: cIS(t),
    signInFailure: aIS({
      data: t,
      state: s
    })
  };
}
function uIS({
  bubbleId: e,
  composerDataHandle: t,
  instantiationService: n,
  vm: i
}) {
  const r = Chm(() => n.invokeFunction(l => ({
      agentRepositoryService: l.get($f),
      composerDataService: l.get(Qs),
      experimentService: l.get(zr),
      mcpService: l.get($0),
      notificationService: l.get(pi),
      openerService: l.get(zs),
      reactiveStorageService: l.get(Co)
    })), [n]),
    s = Chm(() => ({
      bubbleId: e,
      handle: t,
      vm: i,
      ...r
    }), [e, t, r, i]),
    o = FH(s, lIS),
    a = o.canAct ? () => {
      const l = Jda(r.composerDataService, t, e);
      if (l?.toolCallId) {
        if (o.useCloudActions) {
          S6n(r.agentRepositoryService, t.composerId, u => u.skipCloudMcpAuth?.(l.toolCallId));
          return;
        }
        !eha(r.composerDataService, t, e, l) && !(l.userDecision === "accepted" && l.status === "loading") || r.composerDataService.getToolFormer(t)?.rejectToolCall(l.toolCallId, {
          skipReason: "user"
        });
      }
    } : void 0,
    c = o.canAct ? () => {
      const l = Jda(r.composerDataService, t, e);
      if (l?.toolCallId) {
        if (o.useCloudActions) {
          S6n(r.agentRepositoryService, t.composerId, u => u.acceptCloudMcpAuth?.(l.toolCallId));
          return;
        }
        if (l.userDecision === "accepted" && l.status === "loading") {
          const u = l.additionalData?.hostedAuthUrl;
          if (u !== void 0) {
            r.openerService.open(u, {
              openExternal: !0,
              skipValidation: !0
            }).then(void 0, p => {
              r.notificationService.error(`Could not open the authorization page: ${p instanceof Error ? p.message : String(p)}`);
            });
            return;
          }
          const h = l.params?.serverIdentifier ?? o.serverIdentifier;
          h && QES({
            serverIdentifier: h,
            services: r
          });
          return;
        }
        eha(r.composerDataService, t, e, l) && r.composerDataService.getToolFormer(t)?.acceptToolCall(l.toolCallId);
      }
    } : void 0;
  return o.state === "failed" ? Mhm(fiv, {
    errorMessage: o.errorMessage
  }) : Mhm(biv, {
    alreadyAuthenticated: o.alreadyAuthenticated,
    onAuthenticate: c,
    onSkip: a,
    serverIdentifier: o.serverIdentifier,
    serverLabel: o.serverLabel,
    showTimeout: o.showTimeout,
    signInError: o.signInFailure,
    state: o.state,
    timeoutMs: Rhm,
    timeoutStartedAtMs: o.timeoutStartedAtMs
  });
}
I(), mi();
import { useCallback as tha, useEffect as dIS, useMemo as hIS } from "./react-runtime/react/esm-index-production.js";
import { jsx as Dhm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pIS(e) {
  const t = e.mcpService.getElicitationRequestForToolCall(e.toolCallId);
  if (t) return {
    id: t.id,
    message: t.message,
    requestedSchema: t.requestedSchema,
    toolCallId: t.toolCallId,
    serverIdentifier: t.serverIdentifier
  };
}
function mIS({
  toolCallId: e,
  mcpService: t,
  analyticsService: n
}) {
  const i = hIS(() => ({
      mcpService: t,
      toolCallId: e
    }), [t, e]),
    r = nce(i, pIS);
  return r ? Dhm(gIS, {
    analyticsService: n,
    mcpService: t,
    request: r
  }, r.id) : null;
}
function gIS({
  request: e,
  mcpService: t,
  analyticsService: n
}) {
  const i = tha(o => {
    try {
      const a = e.requestedSchema;
      n.trackEvent("mcp.elicitation.submit", {
        dataTypes: Fau(a),
        fieldCount: Object.keys(a?.properties ?? {}).length,
        action: o
      });
    } catch {
      return;
    }
  }, [n, e.requestedSchema]);
  dIS(() => {
    try {
      const o = e.requestedSchema;
      n.trackEvent("mcp.elicitation.render", {
        dataTypes: Fau(o),
        fieldCount: Object.keys(o?.properties ?? {}).length,
        hasRequired: (o?.required ?? []).length > 0
      });
    } catch {
      return;
    }
  }, [n, e.id, e.requestedSchema]);
  const r = tha(o => {
      t.resolveElicitationRequest(e.id, {
        action: "accept",
        content: o
      });
    }, [t, e.id]),
    s = tha(() => {
      t.resolveElicitationRequest(e.id, {
        action: "cancel"
      });
    }, [t, e.id]);
  return Dhm(Wiv, {
    message: e.message,
    onAccept: r,
    onCancel: s,
    onSubmitAttempt: i,
    requestId: e.id,
    requestedSchema: e.requestedSchema
  });
}
I(), Sc();
function fIS(e) {
  const {
      request: t,
      vm: n
    } = e,
    i = t.machineLabel;
  if (i === void 0) return;
  if (!n.isSettled) return {
    state: "pending",
    machineLabel: i
  };
  const r = n.answers?.find(a => a.questionId === t.questionId),
    s = r?.selectedOptionIds ?? [];
  return s.length > 0 || (r?.freeformText?.trim().length ?? 0) > 0 ? {
    state: s.includes(Gms) ? "allowed" : "denied",
    machineLabel: i
  } : {
    state: n.isSkipped ? "expired" : "pending",
    machineLabel: i
  };
}
I(), mi(), qn();
import { useEffect as vIS, useMemo as Phm } from "./react-runtime/react/esm-index-production.js";
uu(), Na(), ea(), h9(), xor(), rl(), DA();
import { jsx as _IS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bIS(e, t, n) {
  const i = e.getComposerBubble(t, n)?.toolFormerData;
  return i?.tool === ct.SWITCH_MODE ? i : void 0;
}
function yIS(e) {
  if (e.resultOutcome === "success") return "switched";
  if (e.resultOutcome === "rejected" || e.resultOutcome === "error") return "skipped";
  let t = e.userDecision;
  return t === void 0 && e.hasCapability && !e.hasPendingDecision && !e.hasResult && e.status !== "loading" && e.status !== "completed" && (t = "rejected"), t === "rejected" ? "skipped" : t === "accepted" || e.status === "completed" ? "switched" : "pending";
}
function SIS(e) {
  return {
    toModeId: e.vmTargetModeId || e.paramsToModeId || "",
    explanation: e.vmExplanation ?? e.paramsExplanation ?? void 0
  };
}
function kIS(e) {
  const {
      bubbleId: t,
      composerDataHandle: n,
      composerDataService: i,
      reactiveStorageService: r,
      vm: s,
      acceptKeybinding: o
    } = e,
    a = bIS(i, n, t),
    c = i.getToolFormer(n),
    l = c?.pendingDecisions().pendingDecisions[t],
    u = yIS({
      userDecision: a?.userDecision,
      status: a?.status,
      hasPendingDecision: l !== void 0,
      hasResult: a?.result !== void 0,
      hasCapability: c !== void 0,
      resultOutcome: s.resultOutcome
    }),
    h = oir(n.data),
    p = Ior(r.applicationUserPersistentStorage.composerState),
    g = u === "pending" && l !== void 0 ? {
      disposition: p ? "autoApprove" : h ? "displayOnly" : "actionable",
      toolCallId: l.toolCallId,
      startedAtMs: l.startedAt
    } : void 0,
    v = o === void 0 ? Di ? "\u2318\u23CE" : "^\u23CE" : o.label;
  return {
    state: u,
    skipReason: a?.additionalData?.skipReason ?? s.skipReason,
    fromModeId: a?.params?.fromModeId ?? s.fromModeId,
    ...SIS({
      vmTargetModeId: s.targetModeId,
      vmExplanation: s.explanation,
      paramsToModeId: a?.params?.toModeId,
      paramsExplanation: a?.params?.explanation
    }),
    acceptKeybindingLabel: v,
    pendingDecision: g
  };
}
function wIS(e) {
  if (e.toModeId === "plan") return {
    fromModeId: e.fromModeId ?? e.composerModesService.getComposerUnifiedMode(e.composerId),
    composerId: e.composerId
  };
}
function CIS({
  bubbleId: e,
  composerDataHandle: t,
  instantiationService: n,
  vm: i,
  acceptKeybinding: r
}) {
  const s = Phm(() => n.invokeFunction(g => ({
      composerDataService: g.get(Qs),
      reactiveStorageService: g.get(Co),
      analyticsService: g.get(Yo),
      composerModesService: g.get(PC)
    })), [n]),
    o = Phm(() => ({
      bubbleId: e,
      composerDataHandle: t,
      composerDataService: s.composerDataService,
      reactiveStorageService: s.reactiveStorageService,
      vm: i,
      acceptKeybinding: r
    }), [r, e, t, s.composerDataService, s.reactiveStorageService, i]),
    a = nce(o, kIS),
    c = a.pendingDecision?.disposition === "autoApprove" ? a.pendingDecision.toolCallId : void 0;
  vIS(() => {
    c !== void 0 && s.composerDataService.getToolFormer(t)?.acceptToolCall(c);
  }, [c, t, s.composerDataService]);
  const l = a.pendingDecision?.disposition === "actionable" ? a.pendingDecision.toolCallId : void 0,
    u = g => {
      const f = wIS({
        toModeId: a.toModeId,
        fromModeId: a.fromModeId,
        composerId: t.composerId,
        composerModesService: s.composerModesService
      });
      if (f !== void 0) {
        if (g === "accept") {
          s.analyticsService.trackEvent("composer.plan_mode.switch_to_plan.accept", f);
          return;
        }
        s.analyticsService.trackEvent("composer.plan_mode.switch_to_plan.reject", f);
      }
    },
    h = l === void 0 ? void 0 : g => {
      u("accept"), s.composerDataService.getToolFormer(t)?.acceptToolCall(l), g && s.reactiveStorageService.setApplicationUserPersistentStorage("composerState", f => ({
        ...f,
        autoApproveModeTransitions: !0,
        autoApprovedModeTransitions: [],
        autoRejectedModeTransitions: []
      }));
    },
    p = l === void 0 ? void 0 : () => {
      u("reject"), s.composerDataService.getToolFormer(t)?.rejectToolCall(l, {
        skipReason: "user"
      });
    };
  return _IS(Nou, {
    acceptKeybindingLabel: a.acceptKeybindingLabel,
    decisionStartTimeMs: a.pendingDecision?.startedAtMs,
    explanation: a.explanation,
    onSkip: p,
    onSwitch: h,
    skipReason: a.skipReason,
    state: a.state,
    toModeId: a.toModeId
  });
}
I(), mi(), I(), mi();
import { jsx as nha } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TIS({
  environment: e,
  icon: t,
  size: n = "sm"
}) {
  return t !== void 0 ? nha(ki, {
    "aria-hidden": !0,
    color: "tertiary",
    name: t,
    size: n
  }) : e === "cloud" ? nha(ki, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "cloud",
    size: n
  }) : e === "worktree" ? nha(ki, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "fork",
    size: n
  }) : null;
}
ti(), xo(), A_(), we(), ii();
import { useCallback as nxe, useEffect as EIS, useMemo as cGe, useState as IIS, useSyncExternalStore as iha } from "./react-runtime/react/esm-index-production.js";
wi(), sd(), Vn(), em(), e9(), O0(), I(), V2();
var Lhm = {
    general: "settings-gear",
    profile: "account",
    "vscode-settings": "sliders",
    appearance: "color-mode",
    fun: "sparkles",
    "plan-usage": "credit-card",
    tab: "keyboard-tab",
    chat: "agent",
    browser: "globe",
    indexing: "database",
    models: "cube",
    voice: "waveform",
    "git-prs": "git-pull-request",
    rules: "rules",
    plugins: "extensions",
    customize: "extensions",
    mcp: "logo-mcp",
    hooks: "lightning",
    beta: "beaker",
    network: "globe",
    "background-composer": "cloud",
    worktrees: "fork",
    developer: "terminal"
  },
  xIS = new Set(["profile", "appearance", "plan-usage", "plugins", "indexing", "vscode-settings", "worktrees", "developer", "customize", "voice"]),
  AIS = {
    docs: "book",
    contact: "mail"
  };
NA(), FNe(), kZ(), C4n(), N_(), wz(), Vw(), Gc(), $i(), Ks(), dEe(), d0(), Vqt(), Ty(), rl(), p9(), WI(), ner(), lit(), s1t(), ZG(), one(), I(), ii();
import { useEffect as Nhm, useMemo as Ohm, useRef as rha, useState as sha } from "./react-runtime/react/esm-index-production.js";
var Fhm = nce;
function RIS(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n].composerId !== t[n]) return !1;
  return !0;
}
function MIS(e) {
  return [...(e.subagentHandle?.data.subagentComposerIds ?? [])];
}
function DIS(e) {
  const {
      composerDataService: t,
      nodes: n,
      failedIds: i,
      upsertSnapshotRef: r
    } = e,
    s = new Set(n.map(a => a.composerId)),
    o = [];
  for (const a of n) {
    const c = t.getHandleIfLoadedReactive(a.composerId);
    if (c) {
      r.current(c.data);
      for (const l of c.data.subagentComposerIds ?? []) !s.has(l) && !i.has(l) && o.push(l);
    }
  }
  return [...new Set(o)].sort().join(",");
}
function PIS(e, t) {
  const n = rha(new Map()),
    [i, r] = sha([]),
    [s, o] = sha(() => new Set()),
    [a, c] = sha(0),
    l = b => {
      const y = n.current,
        w = b.subagentComposerIds ?? [],
        E = y.get(b.composerId);
      if (E) return E.name = b.name, E.status = b.status, E.isContinuationInProgress = b.isContinuationInProgress, E.modelConfig = b.modelConfig, E.subagentInfo = b.subagentInfo, E.subagentComposerIds = w, E;
      const x = {
        composerId: b.composerId,
        name: b.name,
        status: b.status,
        isContinuationInProgress: b.isContinuationInProgress,
        modelConfig: b.modelConfig,
        subagentInfo: b.subagentInfo,
        subagentComposerIds: w
      };
      return y.set(b.composerId, x), x;
    },
    u = rha(l);
  u.current = l;
  const h = Ohm(() => ({
      subagentHandle: t
    }), [t]),
    p = Fhm(h, MIS);
  Nhm(() => {
    if (p.length === 0) {
      n.current.clear(), o(new Set()), r(w => w.length === 0 ? w : []);
      return;
    }
    let b = !1;
    return (async () => {
      const w = [],
        E = new Set(),
        x = new Set();
      let A = [...p];
      for (; A.length > 0;) {
        const M = A.filter(O => !x.has(O));
        for (const O of M) x.add(O);
        const D = await Promise.all(M.map(async O => {
            const F = e.getComposerDataIfLoaded(O);
            if (F) return u.current(F);
            const H = n.current.get(O);
            if (H) return H;
            const B = await e.getComposerHandleById(O);
            if (!B) {
              E.add(O);
              return;
            }
            return u.current(B.data);
          })),
          L = [];
        for (const O of D) if (O) {
          w.push(O.composerId);
          for (const F of O.subagentComposerIds) x.has(F) || L.push(F);
        }
        A = L;
      }
      b || (o(E), r(M => RIS(M, w) ? M : w.map(D => n.current.get(D))));
    })().catch(Vr), () => {
      b = !0;
    };
  }, [e, p, a]);
  const g = Ohm(() => ({
      composerDataService: e,
      nodes: i,
      failedIds: s,
      upsertSnapshotRef: u
    }), [e, i, s]),
    f = Fhm(g, DIS),
    v = rha("");
  return Nhm(() => {
    f !== "" && f !== v.current && c(b => b + 1), v.current = f;
  }, [f]), i;
}
import { jsx as oha } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LIS(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) | 0;
  return (t >>> 0) / 4294967296;
}
function Bhm(e) {
  const t = e.muted && e.mode === "error";
  return {
    node: oha(Hou, {
      hasUnread: e.hasUnread,
      mode: t ? "finished" : e.mode
    }),
    dimmed: t
  };
}
function NIS(e) {
  return {
    id: e.id,
    name: e.name,
    indicator: Bhm(e.indicator),
    status: e.status,
    model: e.model,
    actions: e.actions,
    clickable: e.clickable
  };
}
function OIS(e) {
  const t = btn(e.composerDataService, e.parentHandle, e.bubbleId);
  if (!t) return;
  const n = gNe(e.parentHandle.data.conversationState, t);
  return n && Im(n) ? n : void 0;
}
function FIS(e) {
  const t = btn(e.composerDataService, e.parentHandle, e.bubbleId);
  if (!t) return !1;
  const n = gNe(e.parentHandle.data.conversationState, t);
  return !n || !Im(n) ? !1 : Jwh({
    lifecycle: Qwh({
      bubbleData: t,
      parentState: e.parentHandle.data.conversationState,
      backgroundWorkItems: [],
      isLatestInvocationForChild: !0
    }),
    hasLocalErrorPayload: t.error !== void 0
  });
}
function BIS(e, t) {
  return oGe(n => {
    const i = Uum(e, t, n);
    return () => i.dispose();
  }, () => {
    const n = t ? e.getAgentHeader(t) : void 0;
    return qwh({
      headerStatus: n?.status.value
    });
  }, [e, t]);
}
function UIS(e, t) {
  const {
    header: n
  } = Oda(e, t);
  return oGe(i => {
    const r = n?.conversationState.onChange(i);
    return () => r?.dispose();
  }, () => n?.conversationState.value, [n]);
}
function $IS(e, t, n) {
  const i = t?.isProject,
    r = nxe(u => {
      const h = i?.onChange(u);
      return () => h?.dispose();
    }, [i]),
    s = nxe(() => i?.value, [i]),
    o = iha(r, s, s),
    a = t?.source === "cloud" && o === !0 && !t.subagentParentId?.trim() && n !== void 0 ? t.id : void 0,
    c = nxe(u => {
      const h = a === void 0 ? void 0 : e.subscribeToProjectWorkerMembership(a, u);
      return () => h?.dispose();
    }, [e, a]),
    l = nxe(() => a === void 0 || n === void 0 ? void 0 : e.getProjectWorkerMembership(a).placementByWorkerId?.get(n), [e, a, n]);
  return iha(c, l, l);
}
function HIS(e) {
  const t = tda(e.getAgentReference()),
    n = e.parentHandle.data.createdFromBackgroundAgent?.bcId !== void 0,
    i = lCS(e.startupTips, () => e.startupTipRandom, {
      hideInCloudTip: n
    });
  return MCS(e.services, {
    parentHandle: e.parentHandle,
    bubbleId: e.bubbleId,
    subagentHandle: e.subagentHandle,
    hasRealSubagentHandle: e.hasRealSubagentHandle,
    latestTaskBySubagent: e.latestTaskBySubagent,
    backgroundWorkItems: e.backgroundWorkItems,
    mcpServers: e.services.mcpService.allServers(),
    modelLookupModels: e.services.modelConfigService.getAvailableDefaultModels(),
    hideModelIndicators: t,
    isGlass: e.isGlass,
    startupTipsEnabled: e.startupTipsEnabled,
    startupTipText: i,
    parentConversationStatusFallbackEnabled: e.services.parentConversationStatusFallbackEnabled,
    childConversationState: e.childConversationState,
    cloudChildRemoteStatus: e.cloudChildRemoteStatus,
    customAgentModelByName: e.customAgentModelByName,
    exploreModelOverrideMode: e.exploreModelOverrideMode
  });
}
function WIS(e) {
  const t = new Map();
  for (const n of e.peekRawSubagents() ?? []) {
    const i = n.name?.trim();
    i && t.set(i, n.model.trim());
  }
  return t;
}
function GIS(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) if (t.get(n) !== i) return !1;
  return !0;
}
function jIS(e) {
  const {
    hasModel: t,
    services: n,
    instantiationService: i,
    parentHandle: r,
    bubbleId: s,
    sourceComposerId: o,
    childComposerId: a,
    taskReachedTerminalStatus: c,
    taskParamModelName: l,
    legacyFallbackComposerId: u,
    toolCallId: h,
    actionContextRef: p,
    setSubagentHandleState: g
  } = e;
  EIS(() => {
    if (!t) return;
    let f = !1,
      v,
      b;
    const y = n.composerDataService,
      w = E => {
        b?.();
        const x = kD(M => (b = M, eer(y, r, s, E, l)));
        g({
          handle: x,
          isReal: !1
        });
        const A = btn(y, r, s)?.additionalData?.composerData;
        l && A?.modelConfig?.modelName !== l && n.modelConfigService.setModelConfigForComposer(x, {
          modelName: l
        });
      };
    return a ? (w(a), !c && !Im(a) && sdm(a, y, i, u).then(E => {
      if (f) {
        E.dispose();
        return;
      }
      E.handle ? (E.source === "agent-repository" && udm(p.current, E.handle), v = E, g({
        handle: E.handle,
        isReal: !0
      }), b?.(), b = void 0) : E.dispose();
    }).catch(E => {
      n.structuredLogService.error("composer", "Failed to get subagent task subagent handle", E instanceof Error ? E : void 0, {
        bubbleId: s,
        composerId: a,
        sourceComposerId: o ?? "undefined"
      });
    })) : w(`${MTt}${h}`), () => {
      f = !0, v?.dispose(), b?.();
    };
  }, [t, n, i, r, s, o, a, c, l, u, h, p, g]);
}
function VIS({
  bubbleId: e,
  composerDataHandle: t,
  instantiationService: n,
  isGlass: i,
  latestTaskBySubagentStore: r,
  sourceComposerId: s,
  getAgentReference: o
}) {
  const a = cGe(() => n.invokeFunction(Ge => ({
      agentRepositoryService: Ge.get($f),
      cloudAgentRepositoryService: Ge.get(kz),
      composerDataService: Ge.get(Qs),
      backgroundComposerDataService: Ge.get(iE),
      aiServerConfigService: Ge.get(KS),
      serverConfigService: Ge.get(KS),
      backgroundWorkService: Ge.get(Zq),
      commandService: Ge.get(Wn),
      composerPlanService: Ge.get(gz),
      composerService: Ge.get(Hh),
      composerUtilsService: Ge.get(HR),
      composerViewsService: Ge.get(v_),
      editorGroupService: Ge.get(ys),
      editorService: Ge.get(hn),
      experimentService: Ge.get(zr),
      mcpService: Ge.get($0),
      modelConfigService: Ge.get(Jy),
      storageService: Ge.get(_n),
      structuredLogService: Ge.get(Yh),
      subagentsService: Ge.get(sye),
      workspaceMetadataService: Ge.get(G2),
      toolCallHumanReviewService: Ge.get(yz),
      parentConversationStatusFallbackEnabled: Ge.get(rpe).isCursorAgentHostEnabled()
    })), [n]),
    c = oGe(Ge => {
      const Xe = () => {
          a.subagentsService.getRawSubagents().then(() => Ge(), () => {});
        },
        Be = a.subagentsService.onDidSubagentsChange(Xe);
      return Xe(), () => Be.dispose();
    }, () => WIS(a.subagentsService), [a], GIS),
    l = oGe(Ge => {
      const Xe = new We();
      return Xe.add(a.storageService.onDidChangeValue(-1, void 0, Xe)(Ge)), () => Xe.dispose();
    }, () => ph(a.storageService, "subagentModelOverrides").explore?.mode, [a]),
    u = cGe(() => a.experimentService.checkFeatureGate("task_card_tips_enabled", {
      disableExposureLog: !0
    }), [a]),
    h = cGe(() => a.experimentService.getDynamicConfigParam(oCS, "startup_tips", {
      disableExposureLog: !0
    }), [a]),
    p = cGe(() => LIS(e), [e]),
    [g, f] = IIS(void 0),
    v = g?.handle,
    b = g?.isReal === !0,
    y = PIS(a.composerDataService, v),
    w = iha(r.subscribe, r.getSnapshot, r.getSnapshot),
    E = oGe(Ge => {
      const Xe = a.backgroundWorkService.backgroundWorkItems.event(Ge);
      return () => Xe.dispose();
    }, () => a.backgroundWorkService.backgroundWorkItems.value, [a]),
    x = cGe(() => ({
      composerDataService: a.composerDataService,
      parentHandle: t,
      bubbleId: e
    }), [a, t, e]),
    A = nce(x, OIS),
    M = UIS(a.agentRepositoryService, A),
    D = nce(x, FIS),
    L = BIS(a.agentRepositoryService, D ? A : void 0),
    O = cGe(() => ({
      services: a,
      parentHandle: t,
      bubbleId: e,
      subagentHandle: v,
      hasRealSubagentHandle: b,
      latestTaskBySubagent: w,
      isGlass: i,
      startupTipsEnabled: u,
      startupTips: h,
      startupTipRandom: p,
      getAgentReference: o,
      backgroundWorkItems: E,
      childConversationState: M,
      cloudChildRemoteStatus: L,
      customAgentModelByName: c,
      exploreModelOverrideMode: l
    }), [a, t, e, v, b, w, i, u, h, p, o, E, M, L, c, l]),
    F = nce(O, HIS),
    H = a.composerDataService.getRootComposerId(t.composerId),
    B = o()?.header,
    G = a.agentRepositoryService.getAgentHeader(H) ?? (B?.id === H ? B : void 0),
    j = F?.wiring.childComposerId,
    q = j === void 0 ? void 0 : a.agentRepositoryService.getAgentHeader(j),
    z = $IS(a.cloudAgentRepositoryService, B, j),
    Y = fjy({
      placement: z,
      childHeader: q,
      rootHeader: G,
      workspaceMetadataService: a.workspaceMetadataService
    }),
    Z = F?.isSelfHostedPlacement === !0 && z !== "same_vm" && (Y === void 0 || Y === "cloud") ? "device-desktop" : Y,
    X = pu(F),
    K = pu(v),
    Q = pu(y),
    te = cGe(() => ({
      instantiationService: n,
      parentHandle: t,
      bubbleId: e,
      sourceComposerId: s,
      isGlass: i,
      composerDataService: a.composerDataService,
      backgroundComposerDataService: a.backgroundComposerDataService,
      aiServerConfigService: a.aiServerConfigService,
      commandService: a.commandService,
      composerService: a.composerService,
      composerUtilsService: a.composerUtilsService,
      composerViewsService: a.composerViewsService,
      editorGroupService: a.editorGroupService,
      editorService: a.editorService,
      structuredLogService: a.structuredLogService,
      toolCallHumanReviewService: a.toolCallHumanReviewService,
      getMcpServers: () => a.mcpService.allServers(),
      getSubagentHandle: () => K.current,
      getChildComposerId: () => X.current?.wiring.childComposerId,
      getNestedNodes: () => Q.current,
      getCardTitle: () => X.current?.title ?? ""
    }), [n, t, e, s, i, a, X, K, Q]),
    ee = pu(te),
    ne = F?.wiring.childComposerId,
    oe = F?.wiring.taskReachedTerminalStatus === !0,
    ce = F?.wiring.taskParamModelNameForDisplay,
    le = F?.wiring.legacyFallbackComposerId,
    ue = F?.wiring.toolCallId;
  jIS({
    hasModel: F !== void 0,
    services: a,
    instantiationService: n,
    parentHandle: t,
    bubbleId: e,
    sourceComposerId: s,
    childComposerId: ne,
    taskReachedTerminalStatus: oe,
    taskParamModelName: ce,
    legacyFallbackComposerId: le,
    toolCallId: ue,
    actionContextRef: ee,
    setSubagentHandleState: f
  });
  const pe = nxe(Ge => {
      const Xe = X.current?.wiring.shouldOpenReviewSubagentToSide === !0 || Sqn(Ge);
      Dda(te, {
        openToSide: Xe
      }).catch(Vr);
    }, [te, X]),
    {
      onLinkTargetContextMenu: fe
    } = HE(),
    me = nxe(Ge => {
      const Xe = X.current,
        Be = Xe?.wiring.childComposerId;
      fe === void 0 || Be === void 0 || fe(Ge.nativeEvent, {
        kind: "agent",
        agentId: Be,
        name: Xe?.title ?? "",
        open: () => {
          Dda(te, {
            openToSide: Xe?.wiring.shouldOpenReviewSubagentToSide === !0
          }).catch(Vr);
        }
      });
    }, [te, X, fe]),
    Ce = nxe(Ge => {
      if (Ge === "allow") {
        O0S(te).catch(Vr);
        return;
      }
      Ge === "stop" && F0S(te, {
        chatGenerationUUID: X.current?.wiring.chatGenerationUUID
      });
    }, [te, X]),
    ye = nxe(() => {
      a.commandService.executeCommand(cR, "models", ePo);
    }, [a]),
    ke = cGe(() => {
      const Ge = new Map();
      for (const Xe of y) Ge.set(Xe.composerId, {
        node: Xe
      });
      return Ge;
    }, [y]),
    Re = cGe(() => ({
      ...a,
      customAgentModelByName: c,
      exploreModelOverrideMode: l
    }), [a, c, l]),
    Ne = nxe((Ge, Xe, Be) => kCS(Ge, {
      node: Be.node,
      mcpServers: Ge.mcpService.allServers(),
      modelLookupModels: Ge.modelConfigService.getAvailableDefaultModels(),
      hideModelIndicators: tda(o()),
      isGlass: i,
      customAgentModelByName: Ge.customAgentModelByName,
      exploreModelOverrideMode: Ge.exploreModelOverrideMode
    }), [o, i]),
    Ke = zUy(Re, ke, Ne),
    qe = nxe((Ge, Xe) => {
      mdm(te, Ge, {
        openToSide: Sqn(Xe)
      }).catch(Vr);
    }, [te]),
    je = nxe((Ge, Xe) => {
      if (Xe === "allow") {
        B0S(te, Ge);
        return;
      }
      if (Xe === "answer") {
        mdm(te, Ge).catch(Vr);
        return;
      }
      Xe === "view-plan" && U0S(te, Ge).catch(Vr);
    }, [te]);
  if (!F) return null;
  const it = bCS(F);
  return oha(xru, {
    actions: it.actions,
    clickable: it.clickable,
    environmentIcon: Z === void 0 ? void 0 : oha(TIS, {
      icon: Z
    }),
    indicator: Bhm(it.indicator),
    model: F.model ? {
      ...F.model,
      onEdit: F.modelEditOpensExploreSettings ? ye : void 0
    } : void 0,
    nestedRows: yCS(y, Ke).map(NIS),
    onActionClick: Ce,
    onClick: pe,
    onContextMenu: me,
    onNestedRowActionClick: je,
    onNestedRowClick: qe,
    startupTip: it.startupTip,
    status: it.status,
    title: it.title
  });
}
function qIS(e) {
  const {
    composerDataHandle: t,
    instantiationService: n,
    isGlass: i,
    getAgentReference: r,
    getSwitchModeAcceptKeybinding: s,
    latestTaskBySubagentStore: o,
    ensureLatestTaskBySubagentSeed: a
  } = e;
  return ({
    sourceIds: c,
    vm: l,
    loading: u,
    hasError: h
  }) => {
    const p = c[0];
    if (p) switch (l.case) {
      case "createPlanToolCall":
        return vme(CES, {
          bubbleId: p,
          composerDataHandle: t,
          detail: i ? "glass" : "ide",
          instantiationService: n,
          vm: l
        });
      case "computerUseToolCall":
        return vme(bTS, {
          bubbleId: p,
          composerDataHandle: t,
          instantiationService: n,
          stepLoading: u
        });
      case "connectScmToolCall":
        return vme(TTS, {
          bubbleId: p,
          composerDataHandle: t,
          instantiationService: n,
          vm: l
        });
      case "switchModeToolCall":
        return vme(CIS, {
          acceptKeybinding: s(),
          bubbleId: p,
          composerDataHandle: t,
          instantiationService: n,
          vm: l
        });
      case "mcpAuthToolCall":
        return vme(uIS, {
          bubbleId: p,
          composerDataHandle: t,
          instantiationService: n,
          vm: l
        });
      case "askQuestionToolCall":
        {
          const g = h ? void 0 : K1S(l),
            f = g === void 0 ? void 0 : fIS({
              request: g,
              vm: l
            });
          return f === void 0 ? void 0 : vme(rrv, f);
        }
      case "unrendered":
        return (l.toolCase === "stopAgentToolCall" || l.toolCase === "sendToAgentToolCall") && Adm(n) ? vme(Mdm, {
          toolCase: l.toolCase,
          bubbleId: p,
          composerDataHandle: t,
          instantiationService: n,
          isGlass: i,
          loading: u,
          hasError: h
        }) : void 0;
      case "taskToolCall":
        return l.agentTool !== void 0 ? vme(Mdm, {
          toolCase: l.agentTool,
          bubbleId: p,
          composerDataHandle: t,
          instantiationService: n,
          isGlass: i,
          loading: u,
          hasError: h
        }) : (a(), vme(VIS, {
          bubbleId: p,
          composerDataHandle: t,
          instantiationService: n,
          isGlass: i,
          latestTaskBySubagentStore: o,
          sourceComposerId: i ? t.composerId : void 0,
          getAgentReference: r
        }));
      default:
        return;
    }
  };
}
function zIS(e) {
  const {
    composerDataHandle: t,
    instantiationService: n,
    isGlass: i
  } = e;
  return ({
    sourceIds: r
  }) => {
    const s = r[0];
    if (!s || !Adm(n)) return;
    const o = n.invokeFunction(a => a.get(Qs).getComposerBubbleUntracked(t, s));
    return _Xd(o) === void 0 ? void 0 : vme(uTS, {
      bubbleId: s,
      composerDataHandle: t,
      instantiationService: n,
      isGlass: i
    });
  };
}
function KIS(e) {
  const {
    analyticsService: t,
    composerDataHandle: n,
    instantiationService: i,
    mcpService: r
  } = e;
  return ({
    sourceIds: s,
    vm: o,
    callId: a,
    allowScriptedContent: c
  }) => {
    if (o.case !== "mcpToolCall") return;
    const l = s[0],
      u = o.providerIdentifier,
      h = o.toolName || o.rawName,
      p = c && l && u && h ? vme(YES, {
        bubbleId: l,
        composerId: n.composerId,
        instantiationService: i,
        providerIdentifier: u,
        toolName: h
      }) : void 0,
      g = a ? vme(mIS, {
        analyticsService: t,
        mcpService: r,
        toolCallId: a
      }) : void 0;
    if (!(p === void 0 && g === void 0)) return vme(z1S, null, p, g);
  };
}
I(), mi(), wi(), ea(), jr();
import { createElement as YIS, useCallback as Uhm, useEffect as XIS, useMemo as aha, useState as ZIS } from "./react-runtime/react/esm-index-production.js";
rl(), p$e(), I(), YG();
async function $hm(e, t, n) {
  const i = t.composerId,
    r = t.data.createdFromBackgroundAgent?.bcId;
  if (e.analyticsService.trackEvent("review_changes.opened", {
    entrypoint: "end_of_turn_summary",
    composer_id: i
  }), e.workbenchEnvironmentService.isGlass === !0) {
    await e.commandService.executeCommand($Nh, {
      scope: "lastTurn",
      agentId: n.agentId,
      ...(n.filePath !== void 0 ? {
        filePath: n.filePath
      } : {})
    });
    return;
  }
  await e.reviewChangesService.openOrUpdateReviewChangesEditor(i, r !== void 0 ? {
    fromBackgroundAgent: {
      bcId: r
    }
  } : void 0);
}
import { jsx as QIS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JIS({
  summary: e,
  lookupHeader: t,
  agentId: n,
  composerDataHandle: i,
  instantiationService: r
}) {
  const s = e.turnBubbleIds.map(o => t(o)).filter(o => o !== void 0);
  if (s.length !== 0) return YIS(exS, {
    agentId: n,
    aiHeaders: s,
    composerDataHandle: i,
    instantiationService: r,
    pairIndex: e.pairIndex
  });
}
function exS({
  agentId: e,
  aiHeaders: t,
  composerDataHandle: n,
  instantiationService: i,
  pairIndex: r
}) {
  const {
    files: s,
    onReview: o,
    reviewFileInLastTurn: a
  } = txS({
    agentId: e,
    aiHeaders: t,
    composerDataHandle: n,
    instantiationService: i,
    pairIndex: r
  });
  return s.length === 0 ? null : QIS(Nqf, {
    files: s,
    onFileClick: a,
    onReview: o
  });
}
function txS({
  agentId: e,
  aiHeaders: t,
  composerDataHandle: n,
  instantiationService: i,
  pairIndex: r
}) {
  const s = aha(() => i.invokeFunction(p => ({
      diffScopeService: p.get(Ada),
      vsContext: {
        analyticsService: p.get(Yo),
        commandService: p.get(Wn),
        composerDataService: p.get(Qs),
        instantiationService: i,
        reviewChangesService: p.get(uye),
        workbenchEnvironmentService: p.get(nr)
      }
    })), [i]),
    o = aha(() => `${n.composerId}|${r}|${t.map(p => p.bubbleId).join(",")}`, [t, n.composerId, r]),
    [a, c] = ZIS();
  XIS(() => {
    if (t.length === 0) return;
    let p = !1;
    return $1S({
      aiHeaders: [...t],
      composerDataHandle: n,
      diffScopeService: s.diffScopeService,
      pairIndex: r,
      vsContext: s.vsContext
    }).then(g => {
      p || c(g);
    }).catch(() => {
      p || c(void 0);
    }), () => {
      p = !0;
    };
  }, [n, r, s, o]);
  const l = aha(() => a ? Dqf(a) : [], [a]),
    u = Uhm(() => {
      $hm(s.vsContext, n, {
        agentId: e
      });
    }, [e, n, s]),
    h = Uhm(p => {
      $hm(s.vsContext, n, {
        agentId: e,
        filePath: p
      });
    }, [e, n, s]);
  return {
    files: l,
    onReview: u,
    reviewFileInLastTurn: h
  };
}
I(), mi(), Vp();
import { useCallback as nxS, useEffect as ixS, useReducer as rxS, useRef as sxS } from "./react-runtime/react/esm-index-production.js";
import { jsx as Hhm } from "./react-runtime/react/esm-jsx-runtime-production.js";