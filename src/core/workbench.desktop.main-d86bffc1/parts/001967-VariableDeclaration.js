var IOo,
  YWh,
  XWh,
  YB_ = W({
    "agentHostSendActionEncoder.js"() {
      "use strict";

      I(), iH(), Mq(), yi(), IOo = ["rules", "agentSkills", "customSubagents"], YWh = IOo.map(e => {
        const t = DG.fields.list().find(n => n.localName === e);
        if (t === void 0) throw new Error(`RequestContext has no field ${e}`);
        return t.no;
      }), XWh = class {
        constructor(e) {
          this._cache = new Map(), this._warn = e ?? (() => {});
        }
        encode(e) {
          const t = e.action,
            n = t === void 0 ? void 0 : xlh(t),
            i = n?.requestContext;
          if (t === void 0 || n === void 0 || i === void 0) {
            const b = e.toBinary();
            return this._lastByteSnapshot = {
              bytes: b.byteLength,
              bytesSource: "send_action_request"
            }, b;
          }
          const r = new Map(),
            s = yor(i),
            o = s.getType().runtime;
          let a = 0,
            c = 0,
            l = 0;
          IOo.forEach((b, y) => {
            const w = YWh[y],
              E = s[b];
            s[b] = [];
            for (const x of E) {
              const A = KB_(this._cache, r, `${w}:${x.fullPath}`, x);
              o.bin.onUnknownField(s, w, jY.LengthDelimited, A), b === "rules" ? a += A.byteLength : b === "agentSkills" ? c += A.byteLength : l += A.byteLength;
            }
          }), this._cache.clear();
          for (const [b, y] of r) this._cache.set(b, y);
          const u = yor(n);
          u.requestContext = s;
          const h = yor(t);
          h.action = {
            case: t.action.case,
            value: u
          };
          const p = yor(e);
          p.action = h;
          const g = p.toBinary(),
            f = a + c + l;
          let v = g;
          return f > g.byteLength && (this._warn(`[AgentHostSendActionEncoder] encoded sendAction (${g.byteLength} bytes) is smaller than cached request-context frames (${f} bytes); falling back to toBinary()`), v = e.toBinary()), this._lastByteSnapshot = {
            bytes: v.byteLength,
            bytesSource: "send_action_request",
            rulesBytes: a,
            skillsBytes: c,
            subagentsBytes: l
          }, v;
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
  ZWh,
  XB_ = W({
    "agentHostSessionState.js"() {
      "use strict";

      I(), Ct(), we(), ZWh = class extends Ee {
        constructor(e, t) {
          super(), this.sessionId = e, this.options = t, this.watchEmitter = this._register(new be()), this.attachEmitter = this._register(new be()), this.closeEmitter = this._register(new be()), this.eventLog = [], this.backgroundWork = new Map(), this.lastEventId = 0n;
        }
        dispose() {
          this._store.isDisposed || this.closeEmitter.fire(), super.dispose();
        }
      };
    }
  }),
  QWh = {};
rc(QWh, {
  AGENT_HOST_BRIDGE_REGISTRATION_TIMEOUT_MESSAGE: () => yOo,
  AGENT_HOST_SESSION_PREWARM_TIMEOUT_MS: () => MOo,
  AGENT_HOST_TEARDOWN_TIMEOUT_MS: () => ROo,
  AgentHostService: () => q4n,
  ExtensionHostAgentHostService: () => V4n,
  IAgentHostService: () => Sor,
  LegacyAgentHostService: () => j4n,
  ProviderBackedAgentCompatExecutionStrategy: () => DOo,
  agentHostTurnOptionsFromCompatRunOptions: () => AOo,
  resolveAgentHostBridgeWaitSchedule: () => _Oo,
  waitForAgentHostBridgeBounded: () => bOo
});
function t2e(e) {
  return e.toBinary();
}
function xOo(e) {
  return e ? SEe.RUNNING : SEe.IDLE;
}
function aYt() {
  return (async function* () {})();
}
function JWh(e, t, n, i) {
  return (async function* () {
    const r = new We(),
      s = [...e];
    let o, a, c;
    const l = new Promise(h => {
        c = () => h(!0);
      }),
      u = () => {
        o?.(), o = void 0, a = void 0;
      };
    if (r.add(t(h => {
      s.push(h), u();
    })), n && r.add(n(() => {
      c?.(), c = void 0;
    })), i) {
      if (i.isCancellationRequested) return;
      r.add(i.onCancellationRequested(() => {
        c?.(), c = void 0;
      }));
    }
    try {
      for (;;) {
        for (; s.length > 0;) yield s.shift();
        if (await Promise.race([l, (a ??= new Promise(h => {
          o = h;
        })).then(() => !1)])) break;
      }
    } finally {
      r.dispose();
    }
  })();
}
function AOo(e, t) {
  return new Grr({
    generationUuid: e.generationUUID,
    agentSessionId: e.agentSessionId,
    customSystemPrompt: e.customSystemPrompt,
    excludeWorkspaceContext: e.excludeWorkspaceContext,
    enableAgentRetries: e.enableAgentRetries,
    fixedRetryDelayMs: e.fixedRetryDelayMs,
    endlessRetries: e.endlessRetries?.() === !0,
    isRunningInTest: e.isRunningInTest,
    stallAdvisoryTimeoutMs: tuh(e.stallDetectorConfig?.advisoryTimeoutMs),
    stallFailTimeoutMs: tuh(e.stallDetectorConfig?.failTimeoutMs),
    selectedSubagentModels: e.selectedSubagentModels,
    subagentModelOverrides: e.subagentModelOverrides,
    privateInferenceTurnedOffModelIds: [...(e.privateInferenceTurnedOffModelIds ?? [])],
    requestContextBlobTransportMode: e.requestContextBlobTransportMode,
    requestContextBlobMaxBytes: e.requestContextBlobMaxBytes,
    requestContextDynamicInlineMaxBytes: e.requestContextDynamicInlineMaxBytes,
    blobEncryptionKey: e.headers?.[N4n],
    requestHeaders: ZB_(e.headers),
    clientSupportsInlineImages: e.clientSupportsInlineImages,
    clientSupportsPreviewCard: e.clientSupportsPreviewCard,
    clientSupportsSendToUser: e.clientSupportsSendToUser,
    clientSupportsRoutedModelUpdate: e.clientSupportsRoutedModelUpdate,
    canCreateCloudSubagents: e.canCreateCloudSubagents,
    localLoopGateEnabled: e.localLoopGateEnabled,
    startedAsNewProject: e.startedAsNewProject,
    firstProjectOnboarding: e.firstProjectOnboarding,
    harness: e.harness,
    ...(t?.subagentSmartModeAutoRun === void 0 ? {} : {
      subagentSmartModeAutoRun: t.subagentSmartModeAutoRun
    })
  });
}
function ZB_(e) {
  if (e === void 0) return;
  const {
    [N4n]: t,
    ...n
  } = e;
  return Object.keys(n).length === 0 ? void 0 : n;
}
function QB_(e) {
  const t = e.detail || "[AgentHostService] host-backed turn failed",
    n = e.error;
  if (n === void 0) return new Error(t);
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
  if (n.kind === "RetriableError") return new HM(t, r);
  if (n.kind === "ActionRequiredError") {
    const s = n.action ?? n.errorDetails?.details?.analyticsMetadata?.actionRequired ?? "unknown";
    return new xbe(t, s, r);
  }
  return new nH(t, r);
}
function eGh(e) {
  if (e.aborted) return typeof e.reason == "string" ? e.reason : e.reason instanceof Error ? e.reason.message : void 0;
}
function JB_(e) {
  switch (eGh(e)) {
    case "user_stopped_generation":
    case "remote_control_stopped":
    case "migration":
      return pae.USER_STOP;
    case "new_message_submitted":
      return pae.FOLLOW_UP;
    default:
      return pae.CLIENT_ERROR;
  }
}
function e5_(e, t) {
  return e.catch(() => {}), new Promise((n, i) => {
    const r = () => i(new vb("Cancelled while waiting for the agent host before the send."));
    if (t.aborted) {
      r();
      return;
    }
    t.addEventListener("abort", r, {
      once: !0
    }), e.then(s => {
      t.removeEventListener("abort", r), n(s);
    }, s => {
      t.removeEventListener("abort", r), i(s);
    });
  });
}
function tGh(e, t) {
  return e.isDisposed ? (t.dispose(), t) : e.add(t);
}
function t5_(e, t, n) {
  let i;
  const r = async () => (i ??= (async () => {
    const {
      AgentCompatService: s
    } = await Promise.resolve().then(() => (cor(), sOo));
    return tGh(n, e.createInstance(s, {
      executionStrategy: t
    }));
  })(), i);
  return {
    runAgentLoop: async (s, o) => (await r()).runAgentLoop(s, o),
    resume: async (s, o) => (await r()).resume(s, o),
    summarize: async (s, o) => (await r()).summarize(s, o),
    flushTranscriptForConversation: async s => (await r()).flushTranscriptForConversation(s)
  };
}