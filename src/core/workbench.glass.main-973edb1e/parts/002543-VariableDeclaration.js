var ZAs,
  JAs,
  nvv,
  yYl = L({
    "mcpConnectUiState.js"() {
      "use strict";

      E(), ZAs = "editorWindow", JAs = {
        isConnecting: !1,
        authUrlOpened: !1,
        isExchangingToken: !1
      }, nvv = class {
        constructor() {
          this.activeFlowsByConnectStateKey = new Map(), this.listenersByConnectStateKey = new Map(), this.anyChangeListeners = new Set(), this.nextRun = 0;
        }
        getState(t) {
          return this.activeFlowsByConnectStateKey.get(t)?.state ?? JAs;
        }
        isActive(t) {
          return this.activeFlowsByConnectStateKey.has(t);
        }
        subscribeToAnyChange(t) {
          return this.anyChangeListeners.add(t), () => {
            this.anyChangeListeners.delete(t);
          };
        }
        subscribe(t, e) {
          let n = this.listenersByConnectStateKey.get(t);
          return n || (n = new Set(), this.listenersByConnectStateKey.set(t, n)), n.add(e), e(this.getState(t)), () => {
            n.delete(e), n.size === 0 && this.listenersByConnectStateKey.delete(t);
          };
        }
        start(t) {
          this.activeFlowsByConnectStateKey.get(t.connectStateKey)?.abortController.abort();
          const n = this.nextRun + 1;
          return this.nextRun = n, this.activeFlowsByConnectStateKey.set(t.connectStateKey, {
            run: n,
            abortController: t.abortController,
            state: {
              isConnecting: !0,
              authUrlOpened: !1,
              isExchangingToken: !1
            }
          }), this.notifyListeners(t.connectStateKey, this.getState(t.connectStateKey)), n;
        }
        setState(t, e, n) {
          const i = this.activeFlowsByConnectStateKey.get(t);
          !i || i.run !== e || (i.state = n, this.notifyListeners(t, n));
        }
        finish(t, e) {
          const n = this.activeFlowsByConnectStateKey.get(t);
          !n || n.run !== e || (this.activeFlowsByConnectStateKey.delete(t), this.notifyListeners(t, JAs));
        }
        cancel(t) {
          const e = this.activeFlowsByConnectStateKey.get(t);
          e?.abortController.abort(), e && this.activeFlowsByConnectStateKey.delete(t), this.notifyListeners(t, JAs);
        }
        cancelIfUnobserved(t) {
          return (this.listenersByConnectStateKey.get(t)?.size ?? 0) > 0 || !this.activeFlowsByConnectStateKey.has(t) ? !1 : (this.cancel(t), !0);
        }
        dispose() {
          for (const t of this.activeFlowsByConnectStateKey.values()) t.abortController.abort();
          this.activeFlowsByConnectStateKey.clear(), this.listenersByConnectStateKey.clear(), this.anyChangeListeners.clear();
        }
        notifyAnyChangeListeners() {
          for (const t of this.anyChangeListeners) t();
        }
        notifyListeners(t, e) {
          const n = this.listenersByConnectStateKey.get(t);
          if (n) for (const i of n) i(e);
          this.notifyAnyChangeListeners();
        }
      };
    }
  });
function ivv(t, e) {
  return t.allServers().find(i => i.identifier === e || i.name === e)?.name ?? e;
}
function rvv(t, e, n) {
  if (n.success || n.failureKind === "cancelled") return;
  const i = ivv(t.mcpService, e),
    r = n.error ? `: ${n.error}` : "";
  t.notificationService.notify({
    severity: n.failureKind === "authTimeout" ? ii.Warning : ii.Error,
    message: `Could not connect to MCP server "${i}"${r}`
  });
}
function P1w(t) {
  const {
      serverIdentifier: e,
      services: n,
      connectUiState: i,
      metricsSource: r,
      onError: s
    } = t,
    o = QAs({
      scopeId: t.scopeId ?? ZAs,
      serverIdentifier: e
    }),
    a = new AbortController(),
    l = i.start({
      connectStateKey: o,
      abortController: a
    });
  BAi({
    serverIdentifier: e,
    mcpService: n.mcpService,
    openerService: n.openerService,
    metricsService: n.metricsService,
    analyticsService: n.analyticsService,
    structuredLogService: n.structuredLogService,
    metricsSource: r,
    analyticsLocation: "settings",
    logSource: "settings_connect_button",
    abortSignal: a.signal,
    onStateUpdate: c => {
      switch (c.phase) {
        case "waitingForAuth":
          i.setState(o, l, {
            ...i.getState(o),
            authUrlOpened: !0
          });
          break;
        case "exchangingToken":
          i.setState(o, l, {
            ...i.getState(o),
            isExchangingToken: !0
          });
          break;
        case "connecting":
        case "connected":
        case "error":
        case "cancelled":
          break;
        default:
          {
            const u = c;
          }
      }
    }
  }).then(c => {
    rvv(n, e, c);
  }).catch(c => {
    if (s) {
      s(c);
      return;
    }
    rvv(n, e, {
      success: !1,
      error: c instanceof Error ? c.message : String(c),
      failureKind: "error"
    });
  }).finally(() => {
    i.finish(o, l);
  });
}
function M1w(t) {
  const e = t.services.mcpService.statusCache()[t.serverIdentifier];
  e?.type !== "needsAuth" || !e.authorizationUrl || t.services.openerService.open(e.authorizationUrl, {
    openExternal: !0,
    skipValidation: !0
  }).then(void 0, n => {
    const i = ivv(t.services.mcpService, t.serverIdentifier);
    t.services.notificationService?.notify({
      severity: ii.Error,
      message: `Could not open the authorization page for MCP server "${i}": ${n instanceof Error ? n.message : String(n)}`
    });
  });
}
function D1w(t) {
  const e = QAs({
    scopeId: t.scopeId ?? ZAs,
    serverIdentifier: t.serverIdentifier
  });
  t.connectUiState.cancel(e), t.mcpService.cancelOAuthAuthorization(t.serverIdentifier);
}
async function N1w(t, e, n) {
  try {
    await t.logoutServer(e);
  } catch (i) {
    n?.onError?.(i);
  }
}
function svv(t, e) {
  return t.isServerEnabledByUser(e) ? t.isServerBlocked(e) ? t.isServerBlockRetryable(e) : t.isServerEnabled(e) : !1;
}
function ovv(t, e) {
  return t.shouldUseMcpProcessOutput(e) && svv(t, e);
}
async function L1w(t, e, n) {
  if (!svv(t, e)) {
    n?.onDisabled?.();
    return;
  }
  try {
    await t.reloadClient(e.identifier);
  } catch (i) {
    n?.onError?.(i);
  }
}
function avv(t, e, n, i) {
  const r = t.isToolDisabled(e, n, i?.annotations);
  if (r !== "disabledByAdmin") {
    if (r === "disabledByConfig") {
      i?.openConfigFile ? i.openConfigFile(e) : t.openConfigFile(e);
      return;
    }
    t.toggleToolDisabled(e, n, i?.annotations);
  }
}
var lvv = L({
    "mcpServerActions.js"() {
      "use strict";

      E(), Gs(), UAi(), yYl();
    }
  }),
  SYl,
  cvv = L({
    "toolFormerDecisionTimeouts.js"() {
      "use strict";

      E(), SYl = 3e4;
    }
  });
function O1w(t) {
  if (t.result) return t.result.success ? "success" : Le0(t.result.message) ? "prompted" : /^(Rejected|Skipped): /.test(t.result.message) ? "rejected" : "error";
  switch (t.outcomeResultCase) {
    case void 0:
    case "success":
    case "rejected":
      return t.outcomeResultCase;
    default:
      return "error";
  }
}
function F1w(t) {
  return t.cloudAnswer !== void 0 ? t.cloudAnswer === "connected" ? "authenticated" : "skipped" : t.userDecision === "rejected" ? "skipped" : t.userDecision === "accepted" ? t.resultKind === "error" || t.status === "error" ? "failed" : t.resultKind === "rejected" || t.status === "cancelled" ? "skipped" : t.resultKind === "success" ? "authenticated" : t.status === "loading" ? "authenticating" : "authenticated" : t.resultKind === "prompted" ? "pending" : t.resultKind === "success" ? "authenticated" : t.resultKind === "error" ? "failed" : t.resultKind === "rejected" ? "skipped" : t.hasPendingDecision || t.status === "loading" ? "pending" : t.hasCapability ? "skipped" : "pending";
}
function B1w(t) {
  return !t.blocking && (t.state === "authenticating" || t.state === "pending" && t.timeoutStartedAtMs !== void 0);
}
function U1w(t) {
  return t.data?.toolCallId !== void 0 && t.decision?.clientSideTool === St.MCP_AUTH && t.decision.toolCallId === t.data.toolCallId;
}
function j1w(t) {
  return t.toolCallId !== void 0 && (t.state === "pending" || t.state === "authenticating");
}
function $1w(t) {
  if (t.state === "pending") return t.data?.additionalData?.signInFailure?.trim() || void 0;
}
function H1w(t) {
  return t?.error?.clientVisibleErrorMessage?.trim() || "An error occurred.";
}
var W1w = L({
  "composerMcpAuthCardModel.js"() {
    "use strict";

    E(), Lu(), zus();
  }
});
import { useMemo as uvv } from "./react-runtime/react/esm-index-production.js";
import { jsx as dvv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kYl(t, e, n) {
  const i = t.getComposerBubble(e, n)?.toolFormerData;
  return i?.tool === St.MCP_AUTH ? i : void 0;
}
function wYl(t, e, n, i) {
  const r = t.getToolFormer(e)?.pendingDecisions().pendingDecisions[n];
  return U1w({
    data: i,
    decision: r
  }) ? r : void 0;
}
function G1w(t) {
  const e = kYl(t.composerDataService, t.handle, t.bubbleId),
    n = wYl(t.composerDataService, t.handle, t.bubbleId, e),
    i = t.composerDataService.getToolFormer(t.handle),
    r = O1w({
      result: e?.result,
      outcomeResultCase: t.vm.outcome.resultCase
    }),
    s = F1w({
      userDecision: e?.userDecision,
      status: e?.status,
      hasPendingDecision: n !== void 0,
      hasCapability: i !== void 0,
      resultKind: r,
      cloudAnswer: r === "prompted" ? Ffv(t.composerDataService, t.handle, e?.toolCallId) : void 0
    }),
    o = e?.params?.serverIdentifier ?? t.vm.serverIdentifier,
    a = n?.startedAt,
    l = t.reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAuthBlocking ?? !0,
    c = $e0(t.handle.data, t.experimentService);
  return {
    state: s,
    serverIdentifier: o,
    serverLabel: Bps(o ?? "", t.mcpService.allServers()) || o || "MCP server",
    alreadyAuthenticated: e?.additionalData?.alreadyAuthenticated === !0,
    canAct: c ? j1w({
      toolCallId: e?.toolCallId,
      state: s
    }) : e?.toolCallId !== void 0 && !Kus(t.handle.data) && (s === "authenticating" || n !== void 0),
    useCloudActions: c,
    showTimeout: B1w({
      blocking: l,
      state: s,
      timeoutStartedAtMs: a
    }),
    timeoutStartedAtMs: a,
    errorMessage: H1w(e),
    signInFailure: $1w({
      data: e,
      state: s
    })
  };
}
function q1w({
  bubbleId: t,
  composerDataHandle: e,
  instantiationService: n,
  vm: i
}) {
  const r = uvv(() => n.invokeFunction(c => ({
      agentRepositoryService: c.get(oa),
      composerDataService: c.get(no),
      experimentService: c.get(Pr),
      mcpService: c.get(Iw),
      notificationService: c.get($r),
      openerService: c.get(oc),
      reactiveStorageService: c.get(ia)
    })), [n]),
    s = uvv(() => ({
      bubbleId: t,
      handle: e,
      vm: i,
      ...r
    }), [t, e, r, i]),
    o = zl(s, G1w),
    a = o.canAct ? () => {
      const c = kYl(r.composerDataService, e, t);
      if (c?.toolCallId) {
        if (o.useCloudActions) {
          fle(r.agentRepositoryService, e.composerId, u => u.skipCloudMcpAuth?.(c.toolCallId));
          return;
        }
        !wYl(r.composerDataService, e, t, c) && !(c.userDecision === "accepted" && c.status === "loading") || r.composerDataService.getToolFormer(e)?.rejectToolCall(c.toolCallId, {
          skipReason: "user"
        });
      }
    } : void 0,
    l = o.canAct ? () => {
      const c = kYl(r.composerDataService, e, t);
      if (c?.toolCallId) {
        if (o.useCloudActions) {
          fle(r.agentRepositoryService, e.composerId, u => u.acceptCloudMcpAuth?.(c.toolCallId));
          return;
        }
        if (c.userDecision === "accepted" && c.status === "loading") {
          const u = c.additionalData?.hostedAuthUrl;
          if (u !== void 0) {
            r.openerService.open(u, {
              openExternal: !0,
              skipValidation: !0
            }).then(void 0, h => {
              r.notificationService.error(`Could not open the authorization page: ${h instanceof Error ? h.message : String(h)}`);
            });
            return;
          }
          const d = c.params?.serverIdentifier ?? o.serverIdentifier;
          d && M1w({
            serverIdentifier: d,
            services: r
          });
          return;
        }
        wYl(r.composerDataService, e, t, c) && r.composerDataService.getToolFormer(e)?.acceptToolCall(c.toolCallId);
      }
    } : void 0;
  return o.state === "failed" ? dvv(Opp, {
    errorMessage: o.errorMessage
  }) : dvv(Fpp, {
    alreadyAuthenticated: o.alreadyAuthenticated,
    onAuthenticate: l,
    onSkip: a,
    serverIdentifier: o.serverIdentifier,
    serverLabel: o.serverLabel,
    showTimeout: o.showTimeout,
    signInError: o.signInFailure,
    state: o.state,
    timeoutMs: SYl,
    timeoutStartedAtMs: o.timeoutStartedAtMs
  });
}
var z1w = L({
  "ComposerMcpAuthTranscriptCard.react.js"() {
    "use strict";

    E(), Rt(), Lu(), Gs(), kc(), Ja(), p5(), lvv(), I2(), OM(), ul(), bs(), cvv(), e7(), Hl(), oFf(), Bfv(), W1w();
  }
});
import { useCallback as CYl, useEffect as V1w, useMemo as K1w } from "./react-runtime/react/esm-index-production.js";
import { jsx as hvv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Y1w(t) {
  const e = t.mcpService.getElicitationRequestForToolCall(t.toolCallId);
  if (e) return {
    id: e.id,
    message: e.message,
    requestedSchema: e.requestedSchema,
    toolCallId: e.toolCallId,
    serverIdentifier: e.serverIdentifier
  };
}
function X1w({
  toolCallId: t,
  mcpService: e,
  analyticsService: n
}) {
  const i = K1w(() => ({
      mcpService: e,
      toolCallId: t
    }), [e, t]),
    r = O2(i, Y1w);
  return r ? hvv(Q1w, {
    analyticsService: n,
    mcpService: e,
    request: r
  }, r.id) : null;
}
function Q1w({
  request: t,
  mcpService: e,
  analyticsService: n
}) {
  const i = CYl(o => {
    try {
      const a = t.requestedSchema;
      n.trackEvent("mcp.elicitation.submit", {
        dataTypes: uxa(a),
        fieldCount: Object.keys(a?.properties ?? {}).length,
        action: o
      });
    } catch {
      return;
    }
  }, [n, t.requestedSchema]);
  V1w(() => {
    try {
      const o = t.requestedSchema;
      n.trackEvent("mcp.elicitation.render", {
        dataTypes: uxa(o),
        fieldCount: Object.keys(o?.properties ?? {}).length,
        hasRequired: (o?.required ?? []).length > 0
      });
    } catch {
      return;
    }
  }, [n, t.id, t.requestedSchema]);
  const r = CYl(o => {
      e.resolveElicitationRequest(t.id, {
        action: "accept",
        content: o
      });
    }, [e, t.id]),
    s = CYl(() => {
      e.resolveElicitationRequest(t.id, {
        action: "cancel"
      });
    }, [e, t.id]);
  return hvv(Jpp, {
    message: t.message,
    onAccept: r,
    onCancel: s,
    onSubmitAttempt: i,
    requestId: t.id,
    requestedSchema: t.requestedSchema
  });
}
var Z1w = L({
  "ComposerMcpElicitationForm.react.js"() {
    "use strict";

    E(), Rt(), p5();
  }
});
function pvv(t) {
  const {
      request: e,
      vm: n
    } = t,
    i = e.machineLabel;
  if (i === void 0) return;
  if (!n.isSettled) return {
    state: "pending",
    machineLabel: i
  };
  const r = n.answers?.find(a => a.questionId === e.questionId),
    s = r?.selectedOptionIds ?? [];
  return s.length > 0 || (r?.freeformText?.trim().length ?? 0) > 0 ? {
    state: s.includes(B1r) ? "allowed" : "denied",
    machineLabel: i
  } : {
    state: n.isSkipped ? "expired" : "pending",
    machineLabel: i
  };
}
var mvv = L({
  "composerPlacementDecisionCardModel.js"() {
    "use strict";

    E(), _a();
  }
});
import { useEffect as J1w, useMemo as fvv } from "./react-runtime/react/esm-index-production.js";
import { jsx as eSw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tSw(t, e, n) {
  const i = t.getComposerBubble(e, n)?.toolFormerData;
  return i?.tool === St.SWITCH_MODE ? i : void 0;
}
function nSw(t) {
  if (t.resultOutcome === "success") return "switched";
  if (t.resultOutcome === "rejected" || t.resultOutcome === "error") return "skipped";
  let e = t.userDecision;
  return e === void 0 && t.hasCapability && !t.hasPendingDecision && !t.hasResult && t.status !== "loading" && t.status !== "completed" && (e = "rejected"), e === "rejected" ? "skipped" : e === "accepted" || t.status === "completed" ? "switched" : "pending";
}
function iSw(t) {
  return {
    toModeId: t.vmTargetModeId || t.paramsToModeId || "",
    explanation: t.vmExplanation ?? t.paramsExplanation ?? void 0
  };
}
function rSw(t) {
  const {
      bubbleId: e,
      composerDataHandle: n,
      composerDataService: i,
      reactiveStorageService: r,
      vm: s,
      acceptKeybinding: o
    } = t,
    a = tSw(i, n, e),
    l = i.getToolFormer(n),
    c = l?.pendingDecisions().pendingDecisions[e],
    u = nSw({
      userDecision: a?.userDecision,
      status: a?.status,
      hasPendingDecision: c !== void 0,
      hasResult: a?.result !== void 0,
      hasCapability: l !== void 0,
      resultOutcome: s.resultOutcome
    }),
    d = Kus(n.data),
    h = Ems(r.applicationUserPersistentStorage.composerState),
    p = u === "pending" && c !== void 0 ? {
      disposition: h ? "autoApprove" : d ? "displayOnly" : "actionable",
      toolCallId: c.toolCallId,
      startedAtMs: c.startedAt
    } : void 0,
    g = o === void 0 ? vr ? "\u2318\u23CE" : "^\u23CE" : o.label;
  return {
    state: u,
    skipReason: a?.additionalData?.skipReason ?? s.skipReason,
    fromModeId: a?.params?.fromModeId ?? s.fromModeId,
    ...iSw({
      vmTargetModeId: s.targetModeId,
      vmExplanation: s.explanation,
      paramsToModeId: a?.params?.toModeId,
      paramsExplanation: a?.params?.explanation
    }),
    acceptKeybindingLabel: g,
    pendingDecision: p
  };
}
function sSw(t) {
  if (t.toModeId === "plan") return {
    fromModeId: t.fromModeId ?? t.composerModesService.getComposerUnifiedMode(t.composerId),
    composerId: t.composerId
  };
}
function oSw({
  bubbleId: t,
  composerDataHandle: e,
  instantiationService: n,
  vm: i,
  acceptKeybinding: r
}) {
  const s = fvv(() => n.invokeFunction(p => ({
      composerDataService: p.get(no),
      reactiveStorageService: p.get(ia),
      analyticsService: p.get(Zr),
      composerModesService: p.get(hk)
    })), [n]),
    o = fvv(() => ({
      bubbleId: t,
      composerDataHandle: e,
      composerDataService: s.composerDataService,
      reactiveStorageService: s.reactiveStorageService,
      vm: i,
      acceptKeybinding: r
    }), [r, t, e, s.composerDataService, s.reactiveStorageService, i]),
    a = O2(o, rSw),
    l = a.pendingDecision?.disposition === "autoApprove" ? a.pendingDecision.toolCallId : void 0;
  J1w(() => {
    l !== void 0 && s.composerDataService.getToolFormer(e)?.acceptToolCall(l);
  }, [l, e, s.composerDataService]);
  const c = a.pendingDecision?.disposition === "actionable" ? a.pendingDecision.toolCallId : void 0,
    u = p => {
      const f = sSw({
        toModeId: a.toModeId,
        fromModeId: a.fromModeId,
        composerId: e.composerId,
        composerModesService: s.composerModesService
      });
      if (f !== void 0) {
        if (p === "accept") {
          s.analyticsService.trackEvent("composer.plan_mode.switch_to_plan.accept", f);
          return;
        }
        s.analyticsService.trackEvent("composer.plan_mode.switch_to_plan.reject", f);
      }
    },
    d = c === void 0 ? void 0 : p => {
      u("accept"), s.composerDataService.getToolFormer(e)?.acceptToolCall(c), p && s.reactiveStorageService.setApplicationUserPersistentStorage("composerState", f => ({
        ...f,
        autoApproveModeTransitions: !0,
        autoApprovedModeTransitions: [],
        autoRejectedModeTransitions: []
      }));
    },
    h = c === void 0 ? void 0 : () => {
      u("reject"), s.composerDataService.getToolFormer(e)?.rejectToolCall(c, {
        skipReason: "user"
      });
    };
  return eSw(FIa, {
    acceptKeybindingLabel: a.acceptKeybindingLabel,
    decisionStartTimeMs: a.pendingDecision?.startedAtMs,
    explanation: a.explanation,
    onSkip: h,
    onSwitch: d,
    skipReason: a.skipReason,
    state: a.state,
    toModeId: a.toModeId
  });
}
var aSw = L({
  "ComposerSwitchModeTranscriptCard.react.js"() {
    "use strict";

    E(), Rt(), Ri(), p5(), Lu(), Ja(), Ss(), e7(), Ims(), Hl(), ME();
  }
});
import { jsx as TYl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gvv({
  environment: t,
  icon: e,
  size: n = "sm"
}) {
  return e !== void 0 ? TYl($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: e,
    size: n
  }) : t === "cloud" ? TYl($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "cloud",
    size: n
  }) : t === "worktree" ? TYl($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "fork",
    size: n
  }) : null;
}
var vvv = L({
    "AgentEnvironmentIcon.react.js"() {
      "use strict";

      E(), Rt();
    }
  }),
  IOn,
  _vv,
  EYl,
  SJt = L({
    "constants.js"() {
      "use strict";

      E(), UO(), WTe(), IOn = {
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
      }, _vv = new Set(["profile", "appearance", "plan-usage", "plugins", "indexing", "vscode-settings", "worktrees", "developer", "customize", "voice"]), EYl = {
        docs: "book",
        contact: "mail"
      };
    }
  });
import { useEffect as bvv, useMemo as yvv, useRef as IYl, useState as xYl } from "./react-runtime/react/esm-index-production.js";
function lSw(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n].composerId !== e[n]) return !1;
  return !0;
}
function cSw(t) {
  return [...(t.subagentHandle?.data.subagentComposerIds ?? [])];
}
function uSw(t) {
  const {
      composerDataService: e,
      nodes: n,
      failedIds: i,
      upsertSnapshotRef: r
    } = t,
    s = new Set(n.map(a => a.composerId)),
    o = [];
  for (const a of n) {
    const l = e.getHandleIfLoadedReactive(a.composerId);
    if (l) {
      r.current(l.data);
      for (const c of l.data.subagentComposerIds ?? []) !s.has(c) && !i.has(c) && o.push(c);
    }
  }
  return [...new Set(o)].sort().join(",");
}
function dSw(t, e) {
  const n = IYl(new Map()),
    [i, r] = xYl([]),
    [s, o] = xYl(() => new Set()),
    [a, l] = xYl(0),
    c = _ => {
      const b = n.current,
        y = _.subagentComposerIds ?? [],
        S = b.get(_.composerId);
      if (S) return S.name = _.name, S.status = _.status, S.isContinuationInProgress = _.isContinuationInProgress, S.modelConfig = _.modelConfig, S.subagentInfo = _.subagentInfo, S.subagentComposerIds = y, S;
      const k = {
        composerId: _.composerId,
        name: _.name,
        status: _.status,
        isContinuationInProgress: _.isContinuationInProgress,
        modelConfig: _.modelConfig,
        subagentInfo: _.subagentInfo,
        subagentComposerIds: y
      };
      return b.set(_.composerId, k), k;
    },
    u = IYl(c);
  u.current = c;
  const d = yvv(() => ({
      subagentHandle: e
    }), [e]),
    h = AYl(d, cSw);
  bvv(() => {
    if (h.length === 0) {
      n.current.clear(), o(new Set()), r(y => y.length === 0 ? y : []);
      return;
    }
    let _ = !1;
    return (async () => {
      const y = [],
        S = new Set(),
        k = new Set();
      let w = [...h];
      for (; w.length > 0;) {
        const T = w.filter(P => !k.has(P));
        for (const P of T) k.add(P);
        const I = await Promise.all(T.map(async P => {
            const M = t.getComposerDataIfLoaded(P);
            if (M) return u.current(M);
            const N = n.current.get(P);
            if (N) return N;
            const O = await t.getComposerHandleById(P);
            if (!O) {
              S.add(P);
              return;
            }
            return u.current(O.data);
          })),
          A = [];
        for (const P of I) if (P) {
          y.push(P.composerId);
          for (const M of P.subagentComposerIds) k.has(M) || A.push(M);
        }
        w = A;
      }
      _ || (o(S), r(T => lSw(T, y) ? T : y.map(I => n.current.get(I))));
    })().catch(Sr), () => {
      _ = !0;
    };
  }, [t, h, a]);
  const p = yvv(() => ({
      composerDataService: t,
      nodes: i,
      failedIds: s,
      upsertSnapshotRef: u
    }), [t, i, s]),
    f = AYl(p, uSw),
    g = IYl("");
  return bvv(() => {
    f !== "" && f !== g.current && l(_ => _ + 1), g.current = f;
  }, [f]), i;
}
var AYl,
  hSw = L({
    "useComposerNestedSubagentNodes.react.js"() {
      "use strict";

      E(), bi(), p5(), AYl = O2;
    }
  });
import { useCallback as LBe, useEffect as pSw, useMemo as Yut, useState as mSw, useSyncExternalStore as RYl } from "./react-runtime/react/esm-index-production.js";
import { jsx as PYl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fSw(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) e = e * 31 + t.charCodeAt(n) | 0;
  return (e >>> 0) / 4294967296;
}
function Svv(t) {
  const e = t.muted && t.mode === "error";
  return {
    node: PYl(BIa, {
      hasUnread: t.hasUnread,
      mode: e ? "finished" : t.mode
    }),
    dimmed: e
  };
}
function gSw(t) {
  return {
    id: t.id,
    name: t.name,
    indicator: Svv(t.indicator),
    status: t.status,
    model: t.model,
    actions: t.actions,
    clickable: t.clickable
  };
}
function vSw(t) {
  const e = SOn(t.composerDataService, t.parentHandle, t.bubbleId);
  if (!e) return;
  const n = dze(t.parentHandle.data.conversationState, e);
  return n && wc(n) ? n : void 0;
}
function _Sw(t) {
  const e = SOn(t.composerDataService, t.parentHandle, t.bubbleId);
  if (!e) return !1;
  const n = dze(t.parentHandle.data.conversationState, e);
  return !n || !wc(n) ? !1 : e_f({
    lifecycle: Jvf({
      bubbleData: e,
      parentState: t.parentHandle.data.conversationState,
      backgroundWorkItems: [],
      isLatestInvocationForChild: !0
    }),
    hasLocalErrorPayload: e.error !== void 0
  });
}
function bSw(t, e) {
  return zut(n => {
    const i = Cmv(t, e, n);
    return () => i.dispose();
  }, () => {
    const n = e ? t.getAgentHeader(e) : void 0;
    return Kvf({
      headerStatus: n?.status.value
    });
  }, [t, e]);
}
function ySw(t, e) {
  const {
    header: n
  } = jAs(t, e);
  return zut(i => {
    const r = n?.conversationState.onChange(i);
    return () => r?.dispose();
  }, () => n?.conversationState.value, [n]);
}
function SSw(t, e, n) {
  const i = e?.isProject,
    r = LBe(u => {
      const d = i?.onChange(u);
      return () => d?.dispose();
    }, [i]),
    s = LBe(() => i?.value, [i]),
    o = RYl(r, s, s),
    a = e?.source === "cloud" && o === !0 && !e.subagentParentId?.trim() && n !== void 0 ? e.id : void 0,
    l = LBe(u => {
      const d = a === void 0 ? void 0 : t.subscribeToProjectWorkerMembership(a, u);
      return () => d?.dispose();
    }, [t, a]),
    c = LBe(() => a === void 0 || n === void 0 ? void 0 : t.getProjectWorkerMembership(a).placementByWorkerId?.get(n), [t, a, n]);
  return RYl(l, c, c);
}
function kSw(t) {
  const e = iAs(t.getAgentReference()),
    n = t.parentHandle.data.createdFromBackgroundAgent?.bcId !== void 0,
    i = gvw(t.startupTips, () => t.startupTipRandom, {
      hideInCloudTip: n
    });
  return Ovw(t.services, {
    parentHandle: t.parentHandle,
    bubbleId: t.bubbleId,
    subagentHandle: t.subagentHandle,
    hasRealSubagentHandle: t.hasRealSubagentHandle,
    latestTaskBySubagent: t.latestTaskBySubagent,
    backgroundWorkItems: t.backgroundWorkItems,
    mcpServers: t.services.mcpService.allServers(),
    modelLookupModels: t.services.modelConfigService.getAvailableDefaultModels(),
    hideModelIndicators: e,
    isGlass: t.isGlass,
    startupTipsEnabled: t.startupTipsEnabled,
    startupTipText: i,
    parentConversationStatusFallbackEnabled: t.services.parentConversationStatusFallbackEnabled,
    childConversationState: t.childConversationState,
    cloudChildRemoteStatus: t.cloudChildRemoteStatus,
    customAgentModelByName: t.customAgentModelByName,
    exploreModelOverrideMode: t.exploreModelOverrideMode
  });
}
function wSw(t) {
  const e = new Map();
  for (const n of t.peekRawSubagents() ?? []) {
    const i = n.name?.trim();
    i && e.set(i, n.model.trim());
  }
  return e;
}
function CSw(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (e.get(n) !== i) return !1;
  return !0;
}
function TSw(t) {
  const {
    hasModel: e,
    services: n,
    instantiationService: i,
    parentHandle: r,
    bubbleId: s,
    sourceComposerId: o,
    childComposerId: a,
    taskReachedTerminalStatus: l,
    taskParamModelName: c,
    legacyFallbackComposerId: u,
    toolCallId: d,
    actionContextRef: h,
    setSubagentHandleState: p
  } = t;
  pSw(() => {
    if (!e) return;
    let f = !1,
      g,
      _;
    const b = n.composerDataService,
      y = S => {
        _?.();
        const k = Mx(T => (_ = T, xas(b, r, s, S, c)));
        p({
          handle: k,
          isReal: !1
        });
        const w = SOn(b, r, s)?.additionalData?.composerData;
        c && w?.modelConfig?.modelName !== c && n.modelConfigService.setModelConfigForComposer(k, {
          modelName: c
        });
      };
    return a ? (y(a), !l && !wc(a) && Jmv(a, b, i, u).then(S => {
      if (f) {
        S.dispose();
        return;
      }
      S.handle ? (S.source === "agent-repository" && afv(h.current, S.handle), g = S, p({
        handle: S.handle,
        isReal: !0
      }), _?.(), _ = void 0) : S.dispose();
    }).catch(S => {
      n.structuredLogService.error("composer", "Failed to get subagent task subagent handle", S instanceof Error ? S : void 0, {
        bubbleId: s,
        composerId: a,
        sourceComposerId: o ?? "undefined"
      });
    })) : y(`${lIt}${d}`), () => {
      f = !0, g?.dispose(), _?.();
    };
  }, [e, n, i, r, s, o, a, l, c, u, d, h, p]);
}