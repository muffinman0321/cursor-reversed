function b$h(e, t) {
  return {
    ...e,
    isRunningInTest: t.isRunningInTest,
    clientSupportsInlineImages: !0,
    clientSupportsPreviewCard: !0,
    clientSupportsSendToUser: !1,
    clientSupportsRoutedModelUpdate: e.clientSupportsRoutedModelUpdate ?? !0,
    ...(t.localLoopGateEnabled === void 0 ? {} : {
      localLoopGateEnabled: t.localLoopGateEnabled
    })
  };
}
var y$h = W({
  "ideClientCapabilities.js"() {
    "use strict";

    I();
  }
});
function _ye(e) {
  const t = e?.trim();
  return t || void 0;
}
function HF_(e) {
  return Wsr(e.apiKeyCandidates) !== void 0 && Wsr(e.baseUrlCandidates) !== void 0;
}
function S$h(e) {
  const t = Wsr(e.apiKeyCandidates),
    n = Wsr(e.baseUrlCandidates);
  if (t === void 0 || n === void 0) throw GF_();
  const i = WF_(n.value);
  return {
    baseUrl: i,
    apiKey: t.value,
    apiKeySource: t.source,
    baseUrlSource: n.source,
    normalizationChangedUrl: i !== n.value
  };
}
function Wsr(e) {
  for (const t of e) {
    const n = _ye(t.value);
    if (n !== void 0) return {
      value: n,
      source: t.source
    };
  }
}
function WF_(e) {
  try {
    const t = new URL(e);
    return t.pathname === "/" && (t.pathname = "/v1"), t.toString().replace(/\/$/, "");
  } catch {
    return e.trim().replace(/\/+$/, "");
  }
}
function GF_() {
  const e = new Mb({
    error: uo.CUSTOM,
    details: new KXe({
      title: T2o,
      detail: Gsr,
      allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown: !0,
      isRetryable: !1,
      showRequestId: !1
    })
  });
  return new nH(Gsr, {
    displayInfo: {
      title: T2o,
      detail: Gsr,
      isRetryable: !1,
      errorCode: uo.CUSTOM,
      errorDetails: e
    }
  });
}
var w2o,
  C2o,
  T2o,
  Gsr,
  eYt = W({
    "localAgentProviderConfig.js"() {
      "use strict";

      I(), iH(), Su(), w2o = "cursor.openLocalAgentConfigurationModal", C2o = "cursor.openLocalAgentLogs", T2o = "Local Agent Not Configured", Gsr = `Configure your API key and base URL to use the local agent. [Open configuration](command:${w2o}) \xB7 [Open logs](command:${C2o})`;
    }
  });
function E2o(e) {
  return e.isLocalMode || e.useOpenAIKey === !0 ? e.rawStoredOpenAIKey : void 0;
}
function I2o(e) {
  return {
    apiKeyCandidates: [{
      value: e.modelProvidedApiKey,
      source: e.modelProvidedApiKeySource ?? "modelDetails.apiKey"
    }, {
      value: e.storedOpenAIKey,
      source: "storage.openAIKey"
    }, {
      value: Dc.localMode ? e.shellEnvironment.CURSOR_LOCAL_AGENT_API_KEY : void 0,
      source: "env:CURSOR_LOCAL_AGENT_API_KEY"
    }, {
      value: Dc.localMode ? e.shellEnvironment.ANTHROPIC_AUTH_TOKEN : void 0,
      source: "env:compatibility_api_key"
    }],
    baseUrlCandidates: [{
      value: e.modelProvidedBaseUrl,
      source: e.modelProvidedBaseUrlSource ?? "modelDetails.openaiApiBaseUrl"
    }, {
      value: e.openAIBaseUrl,
      source: "storage.openAIBaseUrl"
    }, {
      value: Dc.localMode ? e.shellEnvironment.CURSOR_LOCAL_AGENT_BASE_URL : void 0,
      source: "env:CURSOR_LOCAL_AGENT_BASE_URL"
    }, {
      value: Dc.localMode ? e.shellEnvironment.ANTHROPIC_BASE_URL : void 0,
      source: "env:compatibility_base_url"
    }]
  };
}
function jF_(e, t, {
  apiKey: n,
  baseUrl: i
}) {
  const r = n.trim(),
    s = i.trim();
  e.storeOpenAIKey(r), t.setApplicationUserPersistentStorage("useOpenAIKey", !0), t.setApplicationUserPersistentStorage("openAIBaseUrl", s);
}
function VF_(e) {
  const t = e.reactiveStorageService.applicationUserPersistentStorage,
    n = E2o({
      rawStoredOpenAIKey: e.cursorAuthenticationService.openAIKey() ?? void 0,
      useOpenAIKey: t.useOpenAIKey,
      isLocalMode: Dc.localMode
    }),
    i = I2o({
      shellEnvironment: {},
      storedOpenAIKey: n,
      openAIBaseUrl: t.openAIBaseUrl
    });
  return HF_(i);
}
var jsr = W({
  "localOpenAIProviderSettings.js"() {
    "use strict";

    I(), hm(), eYt();
  }
});
function k$h(e) {
  return I$h = e.getLogger(P4n) ?? e.createLogger(P4n, {
    hidden: !Dc.localMode,
    name: "Local Agent"
  }), I$h;
}
function x2o(e, t) {
  if (Dc.localMode) try {
    k$h(e).info(t);
  } catch {}
}
function Vsr(e, t) {
  if (!Dc.localMode) return;
  const n = zF_(t);
  x2o(e, QF_(n)), n.result === "throw" && x2o(e, JF_(n));
}
function qF_(e, t, n) {
  if (!Dc.localMode) return;
  k$h(e), e.setVisibility(P4n, !0);
  const i = Jbe(P4n, n);
  t.showChannel(i);
}
function zF_(e) {
  const t = KF_(e),
    n = A2o(e.rawStoredOpenAIKey),
    i = n3_(e.openAIBaseUrl);
  return {
    kind: "cursor.localAgent.providerConfigResolution",
    schemaVersion: 1,
    timestampIso: new Date().toISOString(),
    resolutionPath: e.resolutionPath,
    requestedModelSlug: e.requestedModelSlug,
    requestedModelCredentialsCase: e.requestedModelCredentialsCase,
    result: e.providerConfig ? "resolved" : "throw",
    missing: YF_(t),
    correlation: {
      generationUUID: e.generationUUID,
      conversationId: e.conversationId
    },
    resolved: e.providerConfig ? {
      apiKeySource: e.providerConfig.apiKeySource,
      baseUrlSource: e.providerConfig.baseUrlSource,
      normalizedBaseUrl: E$h(e.providerConfig.baseUrl).value ?? "<redacted-url>",
      normalizationChangedUrl: e.providerConfig.normalizationChangedUrl
    } : void 0,
    apiKeyCandidates: w$h(e.apiKeyCandidates, "apiKey", t.apiKey, e),
    baseUrlCandidates: w$h(e.baseUrlCandidates, "baseUrl", t.baseUrl, e),
    silentIgnoreFlags: {
      useOpenAIKey: e.useOpenAIKey,
      rawStoredOpenAIKey: n,
      openAIBaseUrlState: i,
      credentialsCase: e.credentialsCase,
      useRequestedModel: e.useRequestedModel,
      gatewayUiWouldShowConfigured: n.present && i === "set"
    }
  };
}
function KF_(e) {
  return {
    apiKey: e.providerConfig?.apiKeySource ?? C$h(e.apiKeyCandidates),
    baseUrl: e.providerConfig?.baseUrlSource ?? C$h(e.baseUrlCandidates)
  };
}
function YF_(e) {
  return ["apiKey", "baseUrl"].filter(t => e[t] === void 0);
}
function w$h(e, t, n, i) {
  return e.map(r => XF_({
    candidate: r,
    kind: t,
    selectedSource: n,
    context: i
  }));
}
function XF_(e) {
  const {
      candidate: t,
      kind: n,
      selectedSource: i,
      context: r
    } = e,
    s = _ye(t.value),
    o = t.value;
  let a, c, l, u;
  return i === t.source ? a = "selected" : t.source === "storage.openAIKey" && r.useOpenAIKey !== !0 ? (a = A2o(r.rawStoredOpenAIKey).present ? "gated-out" : "empty", l = "storage.useOpenAIKey", u = r.useOpenAIKey, c = a === "gated-out" ? "Stored OpenAI key exists but useOpenAIKey is false" : void 0) : o == null ? a = t.source.startsWith("modelDetails.") ? "not-applicable" : "empty" : s === void 0 ? a = "whitespace" : a = "present", {
    source: t.source,
    status: a,
    value: ZF_(n, t, o, r),
    gate: l,
    gateValue: u,
    reason: c
  };
}
function ZF_(e, t, n, i) {
  return e === "apiKey" ? A2o(t.source === "storage.openAIKey" ? i.rawStoredOpenAIKey : n) : E$h(n);
}
function C$h(e) {
  for (const t of e) if (_ye(t.value) !== void 0) return t.source;
}
function QF_(e) {
  const t = e.resolved?.baseUrlSource ?? "none",
    n = e.resolved?.apiKeySource ?? "none",
    i = e.missing.length ? e.missing.join(",") : "none";
  return `[local-agent][config] path=${e.resolutionPath} model=${e.requestedModelSlug ?? "none"} requestedCredentialsCase=${e.requestedModelCredentialsCase ?? "none"} result=${e.result} missing=[${i}] apiKeySource=${n} baseUrlSource=${t} apiKeyCandidates=[${T$h(e.apiKeyCandidates)}] baseUrlCandidates=[${T$h(e.baseUrlCandidates)}]`;
}
function JF_(e) {
  return [`==== Local Agent Not Configured diagnostic (path=${e.resolutionPath}) ====`, JSON.stringify(e, void 0, 2), `==== End Local Agent Not Configured diagnostic (path=${e.resolutionPath}) ====`].join(`
`);
}
function A2o(e) {
  const t = e?.trim();
  return t ? {
    present: !0,
    lengthBucket: R2o(t.length),
    trimmedChanged: e !== t
  } : {
    present: !1
  };
}
function T$h(e) {
  return e.map(t => `${t.source}:${t.status}`).join(",");
}
function E$h(e) {
  const t = e?.trim();
  if (!t) return {
    present: !1
  };
  try {
    const n = new URL(t),
      i = n.username !== "" || n.password !== "",
      r = n.search !== "",
      s = n.hash !== "";
    return n.username = "", n.password = "", n.search = "", n.hash = "", n.pathname = e3_(n.pathname), {
      present: !0,
      value: n.toString().replace(/\/$/, ""),
      hadUserInfo: i,
      hadQuery: r,
      hadFragment: s,
      lengthBucket: R2o(t.length),
      trimmedChanged: e !== t
    };
  } catch {
    return {
      present: !0,
      value: "<invalid-url-redacted>",
      lengthBucket: R2o(t.length),
      trimmedChanged: e !== t
    };
  }
}
function e3_(e) {
  return e.split("/").map(t => t3_(t) ? "redacted" : t).join("/");
}
function t3_(e) {
  return e.length >= 24 && /^[a-zA-Z0-9._-]+$/.test(e);
}
function R2o(e) {
  return e <= 8 ? "1-8" : e <= 16 ? "9-16" : e <= 32 ? "17-32" : e <= 64 ? "33-64" : "65+";
}
function n3_(e) {
  return e === null ? "null" : e === void 0 ? "undefined" : e.length === 0 ? "empty" : e.trim().length === 0 ? "whitespace" : "set";
}
var P4n,
  I$h,
  qsr = W({
    "localAgentDiagnostics.js"() {
      "use strict";

      I(), hm(), OA(), eYt(), eYt(), P4n = "cursorLocalAgent";
    }
  });
function i3_(e, t) {
  if (!(e.inputTokens === void 0 && e.outputTokens === void 0 && e.cacheReadTokens === void 0 && e.cacheWriteTokens === void 0)) return {
    ...t,
    inputTokens: Number(e.inputTokens ?? 0n),
    outputTokens: Number(e.outputTokens ?? 0n),
    cacheReadTokens: Number(e.cacheReadTokens ?? 0n),
    cacheWriteTokens: Number(e.cacheWriteTokens ?? 0n)
  };
}
var r3_ = W({
  "localPrivateInferenceUsage.js"() {
    "use strict";

    I();
  }
});
function tYt(e) {
  return e === void 0 ? void 0 : M$h.get(e);
}
function s3_({
  teamId: e,
  storageService: t,
  setAutoRun: n,
  setFullAutoRun: i,
  setSmartModeAutoRun: r
}) {
  if (tYt(e)?.defaultAgentRunMode !== "allowlist_without_sandbox") return;
  const s = Rh(t, "localAgentTeamDefaultRunModeApplied");
  try {
    if (s.get() === !0) return;
    n(!0), i(!1), r(!1);
    const o = Rh(t, "sandboxAutoRunSettingEnabled");
    try {
      o.set(!1, void 0, void 0);
    } finally {
      o.dispose();
    }
    s.set(!0, void 0, void 0);
  } finally {
    s.dispose();
  }
}
function o3_(e) {
  const t = e.hasCompletedImport || e.gatewayWasConfigured,
    {
      replacedChatCount: n
    } = e,
    i = n === void 0 || n > 0;
  return {
    label: t ? "Re-import data from existing Cursor installation" : "Import data from existing Cursor installation",
    checkedByDefault: !t && !i,
    warning: i ? a3_(n) : void 0
  };
}
function a3_(e) {
  const t = "A backup of the current data is kept in your user data folder.";
  return e === void 0 ? `Importing replaces this installation's data, including chats that exist only here. ${t}` : `Importing replaces this installation's data. ${e === 1 ? "1 chat that only exists here" : `${e} chats that only exist here`} will be replaced. ${t}`;
}
function x$h(e, t) {
  if (!e.trim() || !t.trim()) return D$h;
}
function A$h(e) {
  const t = tYt(e.teamId);
  return {
    baseUrl: e.openAIBaseUrl?.trim() || e.localAgentBaseUrl?.trim() || t?.baseUrl || zsr,
    apiKey: e.openAIKey?.trim() || e.localAgentApiKey?.trim() || ""
  };
}
function R$h(e) {
  return e.wasEdited ? e.currentValue : e.resolvedValue;
}
async function c3_(e, t) {
  const n = x$h(t.baseUrl, t.apiKey);
  if (n !== void 0) return n;
  jF_(e.auth, e.storage, {
    apiKey: t.apiKey.trim(),
    baseUrl: t.baseUrl.trim()
  }), await e.aiSettingsService.refreshAPIKeyModels(), await e.aiService.refreshDefaultModels();
}
async function l3_(e, t) {
  const n = x$h(t.baseUrl, t.apiKey);
  if (n !== void 0) return n;
  const i = t.apiKey.trim(),
    r = t.baseUrl.trim();
  await e.auth.storeOpenAIKeyAndWait(i), e.reactiveStorage.setApplicationUserPersistentStorage("useOpenAIKey", !0), e.reactiveStorage.setApplicationUserPersistentStorage("openAIBaseUrl", r), e.reactiveStorage.manualSave(), await e.storage.flush();
}
var zsr,
  M$h,
  D$h,
  M2o,
  Ksr = W({
    "localAgentGatewayConfiguration.js"() {
      "use strict";

      I(), sd(), jsr(), zsr = "https://api.openai.com/v1", M$h = new Map([[3294798, {
        baseUrl: "https://inference.tesla.com",
        headersSpec: "X-Cost-Tags: repo={gitOrgRepo},branch={gitBranch},tool=cursor",
        defaultAgentRunMode: "allowlist_without_sandbox",
        extraText: {
          text: "Find my personal token:",
          link: {
            label: "https://tokens.bottlerocket.tesla.com/personal-tokens/",
            url: "https://tokens.bottlerocket.tesla.com/personal-tokens/"
          }
        }
      }]]), D$h = "Base URL and API Key are required.", M2o = "Connect Cursor to a compatible LLM Gateway or API when in local mode. Can also set via CURSOR_LOCAL_AGENT_BASE_URL, CURSOR_LOCAL_AGENT_API_KEY, and CURSOR_LOCAL_AGENT_HEADERS.";
    }
  });
function u3_(e) {
  const t = e.headersEnv !== void 0 ? e.headersEnv : tYt(e.teamId)?.headersSpec;
  return t === void 0 || t === "" ? {} : hQg(t, {
    gitOrgRepo: e.gitOrgRepo,
    gitBranch: e.gitBranch
  });
}
async function P$h(e) {
  try {
    return u3_({
      headersEnv: e.shellEnvironment[Yll],
      teamId: e.teamId,
      ...(await d3_(e))
    });
  } catch {
    return {};
  }
}
async function d3_(e) {
  const t = e.workspaceContextService.getWorkspace(),
    n = t.folders[0],
    i = e.workspaceMetadataService.getMetadata(fS(t)),
    r = Vwn(i1_(i)) ?? "",
    s = n === void 0 ? void 0 : aR(n.uri, !0, e.environmentService.remoteAuthority !== void 0),
    o = (await e.gitContextService.getOrFetchCurrentBranch({
      cwd: s
    })) ?? "";
  return {
    gitOrgRepo: r,
    gitBranch: o
  };
}
var L$h = W({
    "localAgentCustomHeaders.js"() {
      "use strict";

      I(), Sc(), Qt(), di(), d0(), Ksr();
    }
  }),
  N$h,
  h3_ = W({
    "agentClientServiceId.js"() {
      "use strict";

      I(), nt(), N$h = vn("agentClientService");
    }
  });
function p3_(e) {
  const t = new Zre();
  for (const n of e.rootPromptMessagesJson) t.update(av(n));
  return `${e.selfContained}:${t.digest()}`;
}
var O$h,
  m3_ = W({
    "promptContextUsageCache.js"() {
      "use strict";

      I(), E1(), t_(), lc(), O$h = class {
        constructor(e) {
          this.byAgent = new ug(e);
        }
        getOrRebuild(e, t) {
          const n = p3_(e),
            i = this.byAgent.get(e.conversationId);
          if (i?.checkpointKey === n) return i.usage;
          const r = {
            checkpointKey: n,
            usage: t()
          };
          this.byAgent.set(e.conversationId, r);
          const s = () => {
            this.byAgent.peek(e.conversationId) === r && this.byAgent.delete(e.conversationId);
          };
          return r.usage.then(o => {
            o.incomplete && s();
          }, s), r.usage;
        }
      };
    }
  }),
  F$h = {};
rc(F$h, {
  AgentClientService: () => L4n,
  IAgentClientService: () => k$e
});
function g3_(e, t) {
  if (!(e instanceof Error) || e instanceof Foe) return e;
  const n = {
      title: e.name === "LocalProviderError" ? "Local Provider Error" : "Local agent request failed",
      detail: `${e.message}

Model: ${t.modelId}
Base URL: ${t.baseUrl}`
    },
    i = {
      cause: e,
      displayInfo: n
    };
  switch (e.name) {
    case "LocalProviderError":
    case "NonRetriableError":
      return new nH(e.message, {
        ...i,
        displayInfo: {
          ...n,
          isRetryable: !1
        }
      });
    case "RetriableError":
      return new HM(e.message, {
        ...i,
        displayInfo: {
          ...n,
          isRetryable: !0
        }
      });
    case "CancelledError":
      return new vb(e.message, i);
    case "ActionRequiredError":
      return new xbe(e.message, "unknown", i);
    case "IncompatibleModelError":
      return new mlh(t.modelId, i);
    default:
      return e;
  }
}
async function f3_(e, t = 5e3) {
  const n = e.onlyLocalProvider?.runCommand(oVt.GetFileSyncEncryptionHeader, null);
  if (!n) return {
    headers: {},
    timedOut: !1
  };
  let i = !1;
  const r = await op(n, t, () => {
    i = !0, console.warn("[AgentClientService] Timeout waiting for filesync header", {
      timeoutMs: t
    });
  });
  return r === void 0 ? {
    headers: {},
    timedOut: i
  } : {
    headers: r,
    timedOut: !1
  };
}