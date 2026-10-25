var BSl,
  CBf,
  TBf,
  Jd0 = L({
    "agentHostSendActionEncoder.js"() {
      "use strict";

      E(), dV(), Ote(), hr(), BSl = ["rules", "agentSkills", "customSubagents"], CBf = BSl.map(t => {
        const e = hZ.fields.list().find(n => n.localName === t);
        if (e === void 0) throw new Error(`RequestContext has no field ${t}`);
        return e.no;
      }), TBf = class {
        constructor(t) {
          this._cache = new Map(), this._warn = t ?? (() => {});
        }
        encode(t) {
          const e = t.action,
            n = e === void 0 ? void 0 : Snf(e),
            i = n?.requestContext;
          if (e === void 0 || n === void 0 || i === void 0) {
            const _ = t.toBinary();
            return this._lastByteSnapshot = {
              bytes: _.byteLength,
              bytesSource: "send_action_request"
            }, _;
          }
          const r = new Map(),
            s = Sms(i),
            o = s.getType().runtime;
          let a = 0,
            l = 0,
            c = 0;
          BSl.forEach((_, b) => {
            const y = CBf[b],
              S = s[_];
            s[_] = [];
            for (const k of S) {
              const w = Zd0(this._cache, r, `${y}:${k.fullPath}`, k);
              o.bin.onUnknownField(s, y, zse.LengthDelimited, w), _ === "rules" ? a += w.byteLength : _ === "agentSkills" ? l += w.byteLength : c += w.byteLength;
            }
          }), this._cache.clear();
          for (const [_, b] of r) this._cache.set(_, b);
          const u = Sms(n);
          u.requestContext = s;
          const d = Sms(e);
          d.action = {
            case: e.action.case,
            value: u
          };
          const h = Sms(t);
          h.action = d;
          const p = h.toBinary(),
            f = a + l + c;
          let g = p;
          return f > p.byteLength && (this._warn(`[AgentHostSendActionEncoder] encoded sendAction (${p.byteLength} bytes) is smaller than cached request-context frames (${f} bytes); falling back to toBinary()`), g = t.toBinary()), this._lastByteSnapshot = {
            bytes: g.byteLength,
            bytesSource: "send_action_request",
            rulesBytes: a,
            skillsBytes: l,
            subagentsBytes: c
          }, g;
        }
        lastByteSnapshot() {
          return this._lastByteSnapshot;
        }
        clear() {
          this._cache.clear(), this._lastByteSnapshot = void 0;
        }
      };
    }
  }),
  EBf,
  eh0 = L({
    "agentHostSessionState.js"() {
      "use strict";

      E(), qt(), Ve(), EBf = class extends at {
        constructor(t, e) {
          super(), this.sessionId = t, this.options = e, this.watchEmitter = this._register(new Ze()), this.attachEmitter = this._register(new Ze()), this.closeEmitter = this._register(new Ze()), this.eventLog = [], this.backgroundWork = new Map(), this.lastEventId = 0n;
        }
        dispose() {
          this._store.isDisposed || this.closeEmitter.fire(), super.dispose();
        }
      };
    }
  }),
  USl = {};
fa(USl, {
  AGENT_HOST_BRIDGE_REGISTRATION_TIMEOUT_MESSAGE: () => ASl,
  AGENT_HOST_SESSION_PREWARM_TIMEOUT_MS: () => WSl,
  AGENT_HOST_TEARDOWN_TIMEOUT_MS: () => HSl,
  AgentHostService: () => K2i,
  ExtensionHostAgentHostService: () => V2i,
  IAgentHostService: () => PYt,
  LegacyAgentHostService: () => z2i,
  ProviderBackedAgentCompatExecutionStrategy: () => GSl,
  agentHostTurnOptionsFromCompatRunOptions: () => $Sl,
  resolveAgentHostBridgeWaitSchedule: () => ISl,
  waitForAgentHostBridgeBounded: () => xSl
});
function oVe(t) {
  return t.toBinary();
}
function jSl(t) {
  return t ? iTe.RUNNING : iTe.IDLE;
}
function uPn() {
  return (async function* () {})();
}
function IBf(t, e, n, i) {
  return (async function* () {
    const r = new Pt(),
      s = [...t];
    let o, a, l;
    const c = new Promise(d => {
        l = () => d(!0);
      }),
      u = () => {
        o?.(), o = void 0, a = void 0;
      };
    if (r.add(e(d => {
      s.push(d), u();
    })), n && r.add(n(() => {
      l?.(), l = void 0;
    })), i) {
      if (i.isCancellationRequested) return;
      r.add(i.onCancellationRequested(() => {
        l?.(), l = void 0;
      }));
    }
    try {
      for (;;) {
        for (; s.length > 0;) yield s.shift();
        if (await Promise.race([c, (a ??= new Promise(d => {
          o = d;
        })).then(() => !1)])) break;
      }
    } finally {
      r.dispose();
    }
  })();
}
function $Sl(t, e) {
  return new r2i({
    generationUuid: t.generationUUID,
    agentSessionId: t.agentSessionId,
    customSystemPrompt: t.customSystemPrompt,
    excludeWorkspaceContext: t.excludeWorkspaceContext,
    enableAgentRetries: t.enableAgentRetries,
    fixedRetryDelayMs: t.fixedRetryDelayMs,
    endlessRetries: t.endlessRetries?.() === !0,
    isRunningInTest: t.isRunningInTest,
    stallAdvisoryTimeoutMs: Knf(t.stallDetectorConfig?.advisoryTimeoutMs),
    stallFailTimeoutMs: Knf(t.stallDetectorConfig?.failTimeoutMs),
    selectedSubagentModels: t.selectedSubagentModels,
    subagentModelOverrides: t.subagentModelOverrides,
    privateInferenceTurnedOffModelIds: [...(t.privateInferenceTurnedOffModelIds ?? [])],
    requestContextBlobTransportMode: t.requestContextBlobTransportMode,
    requestContextBlobMaxBytes: t.requestContextBlobMaxBytes,
    requestContextDynamicInlineMaxBytes: t.requestContextDynamicInlineMaxBytes,
    blobEncryptionKey: t.headers?.[D2i],
    requestHeaders: th0(t.headers),
    clientSupportsInlineImages: t.clientSupportsInlineImages,
    clientSupportsPreviewCard: t.clientSupportsPreviewCard,
    clientSupportsSendToUser: t.clientSupportsSendToUser,
    clientSupportsRoutedModelUpdate: t.clientSupportsRoutedModelUpdate,
    canCreateCloudSubagents: t.canCreateCloudSubagents,
    localLoopGateEnabled: t.localLoopGateEnabled,
    startedAsNewProject: t.startedAsNewProject,
    firstProjectOnboarding: t.firstProjectOnboarding,
    harness: t.harness,
    ...(e?.subagentSmartModeAutoRun === void 0 ? {} : {
      subagentSmartModeAutoRun: e.subagentSmartModeAutoRun
    })
  });
}
function th0(t) {
  if (t === void 0) return;
  const {
    [D2i]: e,
    ...n
  } = t;
  return Object.keys(n).length === 0 ? void 0 : n;
}
function nh0(t) {
  const e = t.detail || "[AgentHostService] host-backed turn failed",
    n = t.error;
  if (n === void 0) return new Error(e);
  const i = {
      title: n.title,
      detail: n.detail,
      isRetryable: n.isRetryable,
      connectCode: n.connectCode,
      errorCode: n.errorDetails?.error,
      inferenceRequestErrorType: n.inferenceRequestErrorType,
      errorDetails: n.errorDetails
    },
    r = {
      requestId: n.requestId,
      displayInfo: i
    };
  if (n.kind === "RetriableError") return new uL(e, r);
  if (n.kind === "ActionRequiredError") {
    const s = n.action ?? n.errorDetails?.details?.analyticsMetadata?.actionRequired ?? "unknown";
    return new vPe(e, s, r);
  }
  return new mX(e, r);
}
function xBf(t) {
  if (t.aborted) return typeof t.reason == "string" ? t.reason : t.reason instanceof Error ? t.reason.message : void 0;
}
function ih0(t) {
  switch (xBf(t)) {
    case "user_stopped_generation":
    case "remote_control_stopped":
    case "migration":
      return MJ.USER_STOP;
    case "new_message_submitted":
      return MJ.FOLLOW_UP;
    default:
      return MJ.CLIENT_ERROR;
  }
}
function rh0(t, e) {
  return t.catch(() => {}), new Promise((n, i) => {
    const r = () => i(new IS("Cancelled while waiting for the agent host before the send."));
    if (e.aborted) {
      r();
      return;
    }
    e.addEventListener("abort", r, {
      once: !0
    }), t.then(s => {
      e.removeEventListener("abort", r), n(s);
    }, s => {
      e.removeEventListener("abort", r), i(s);
    });
  });
}
function ABf(t, e) {
  return t.isDisposed ? (e.dispose(), e) : t.add(e);
}
function sh0(t, e, n) {
  let i;
  const r = async () => (i ??= (async () => {
    const {
      AgentCompatService: s
    } = await Promise.resolve().then(() => (U2i(), mSl));
    return ABf(n, t.createInstance(s, {
      executionStrategy: e
    }));
  })(), i);
  return {
    runAgentLoop: async (s, o) => (await r()).runAgentLoop(s, o),
    resume: async (s, o) => (await r()).resume(s, o),
    summarize: async (s, o) => (await r()).summarize(s, o),
    flushTranscriptForConversation: async s => (await r()).flushTranscriptForConversation(s)
  };
}