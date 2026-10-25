function VFf(t, e) {
  return {
    ...t,
    isRunningInTest: e.isRunningInTest,
    clientSupportsInlineImages: !0,
    clientSupportsPreviewCard: !0,
    clientSupportsSendToUser: !1,
    clientSupportsRoutedModelUpdate: t.clientSupportsRoutedModelUpdate ?? !0,
    ...(e.localLoopGateEnabled === void 0 ? {} : {
      localLoopGateEnabled: e.localLoopGateEnabled
    })
  };
}
var KFf = L({
  "ideClientCapabilities.js"() {
    "use strict";

    E();
  }
});
function fMe(t) {
  const e = t?.trim();
  return e || void 0;
}
function Yc0(t) {
  return zps(t.apiKeyCandidates) !== void 0 && zps(t.baseUrlCandidates) !== void 0;
}
function YFf(t) {
  const e = zps(t.apiKeyCandidates),
    n = zps(t.baseUrlCandidates);
  if (e === void 0 || n === void 0) throw Qc0();
  const i = Xc0(n.value);
  return {
    baseUrl: i,
    apiKey: e.value,
    apiKeySource: e.source,
    baseUrlSource: n.source,
    normalizationChangedUrl: i !== n.value
  };
}
function zps(t) {
  for (const e of t) {
    const n = fMe(e.value);
    if (n !== void 0) return {
      value: n,
      source: e.source
    };
  }
}
function Xc0(t) {
  try {
    const e = new URL(t);
    return e.pathname === "/" && (e.pathname = "/v1"), e.toString().replace(/\/$/, "");
  } catch {
    return t.trim().replace(/\/+$/, "");
  }
}
function Qc0() {
  const t = new Mb({
    error: ko.CUSTOM,
    details: new O$e({
      title: O1l,
      detail: Vps,
      allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown: !0,
      isRetryable: !1,
      showRequestId: !1
    })
  });
  return new mX(Vps, {
    displayInfo: {
      title: O1l,
      detail: Vps,
      isRetryable: !1,
      errorCode: ko.CUSTOM,
      errorDetails: t
    }
  });
}
var N1l,
  L1l,
  O1l,
  Vps,
  sPn = L({
    "localAgentProviderConfig.js"() {
      "use strict";

      E(), dV(), qu(), N1l = "cursor.openLocalAgentConfigurationModal", L1l = "cursor.openLocalAgentLogs", O1l = "Local Agent Not Configured", Vps = `Configure your API key and base URL to use the local agent. [Open configuration](command:${N1l}) \xB7 [Open logs](command:${L1l})`;
    }
  });
function F1l(t) {
  return t.isLocalMode || t.useOpenAIKey === !0 ? t.rawStoredOpenAIKey : void 0;
}
function B1l(t) {
  return {
    apiKeyCandidates: [{
      value: t.modelProvidedApiKey,
      source: t.modelProvidedApiKeySource ?? "modelDetails.apiKey"
    }, {
      value: t.storedOpenAIKey,
      source: "storage.openAIKey"
    }, {
      value: Rl.localMode ? t.shellEnvironment.CURSOR_LOCAL_AGENT_API_KEY : void 0,
      source: "env:CURSOR_LOCAL_AGENT_API_KEY"
    }, {
      value: Rl.localMode ? t.shellEnvironment.ANTHROPIC_AUTH_TOKEN : void 0,
      source: "env:compatibility_api_key"
    }],
    baseUrlCandidates: [{
      value: t.modelProvidedBaseUrl,
      source: t.modelProvidedBaseUrlSource ?? "modelDetails.openaiApiBaseUrl"
    }, {
      value: t.openAIBaseUrl,
      source: "storage.openAIBaseUrl"
    }, {
      value: Rl.localMode ? t.shellEnvironment.CURSOR_LOCAL_AGENT_BASE_URL : void 0,
      source: "env:CURSOR_LOCAL_AGENT_BASE_URL"
    }, {
      value: Rl.localMode ? t.shellEnvironment.ANTHROPIC_BASE_URL : void 0,
      source: "env:compatibility_base_url"
    }]
  };
}
function Zc0(t, e, {
  apiKey: n,
  baseUrl: i
}) {
  const r = n.trim(),
    s = i.trim();
  t.storeOpenAIKey(r), e.setApplicationUserPersistentStorage("useOpenAIKey", !0), e.setApplicationUserPersistentStorage("openAIBaseUrl", s);
}
function Jc0(t) {
  const e = t.reactiveStorageService.applicationUserPersistentStorage,
    n = F1l({
      rawStoredOpenAIKey: t.cursorAuthenticationService.openAIKey() ?? void 0,
      useOpenAIKey: e.useOpenAIKey,
      isLocalMode: Rl.localMode
    }),
    i = B1l({
      shellEnvironment: {},
      storedOpenAIKey: n,
      openAIBaseUrl: e.openAIBaseUrl
    });
  return Yc0(i);
}
var Kps = L({
  "localOpenAIProviderSettings.js"() {
    "use strict";

    E(), ym(), sPn();
  }
});
function XFf(t) {
  return t4f = t.getLogger(R2i) ?? t.createLogger(R2i, {
    hidden: !Rl.localMode,
    name: "Local Agent"
  }), t4f;
}
function U1l(t, e) {
  if (Rl.localMode) try {
    XFf(t).info(e);
  } catch {}
}
function Yps(t, e) {
  if (!Rl.localMode) return;
  const n = tu0(e);
  U1l(t, ou0(n)), n.result === "throw" && U1l(t, au0(n));
}
function eu0(t, e, n) {
  if (!Rl.localMode) return;
  XFf(t), t.setVisibility(R2i, !0);
  const i = HPe(R2i, n);
  e.showChannel(i);
}
function tu0(t) {
  const e = nu0(t),
    n = j1l(t.rawStoredOpenAIKey),
    i = uu0(t.openAIBaseUrl);
  return {
    kind: "cursor.localAgent.providerConfigResolution",
    schemaVersion: 1,
    timestampIso: new Date().toISOString(),
    resolutionPath: t.resolutionPath,
    requestedModelSlug: t.requestedModelSlug,
    requestedModelCredentialsCase: t.requestedModelCredentialsCase,
    result: t.providerConfig ? "resolved" : "throw",
    missing: iu0(e),
    correlation: {
      generationUUID: t.generationUUID,
      conversationId: t.conversationId
    },
    resolved: t.providerConfig ? {
      apiKeySource: t.providerConfig.apiKeySource,
      baseUrlSource: t.providerConfig.baseUrlSource,
      normalizedBaseUrl: e4f(t.providerConfig.baseUrl).value ?? "<redacted-url>",
      normalizationChangedUrl: t.providerConfig.normalizationChangedUrl
    } : void 0,
    apiKeyCandidates: QFf(t.apiKeyCandidates, "apiKey", e.apiKey, t),
    baseUrlCandidates: QFf(t.baseUrlCandidates, "baseUrl", e.baseUrl, t),
    silentIgnoreFlags: {
      useOpenAIKey: t.useOpenAIKey,
      rawStoredOpenAIKey: n,
      openAIBaseUrlState: i,
      credentialsCase: t.credentialsCase,
      useRequestedModel: t.useRequestedModel,
      gatewayUiWouldShowConfigured: n.present && i === "set"
    }
  };
}
function nu0(t) {
  return {
    apiKey: t.providerConfig?.apiKeySource ?? ZFf(t.apiKeyCandidates),
    baseUrl: t.providerConfig?.baseUrlSource ?? ZFf(t.baseUrlCandidates)
  };
}
function iu0(t) {
  return ["apiKey", "baseUrl"].filter(e => t[e] === void 0);
}
function QFf(t, e, n, i) {
  return t.map(r => ru0({
    candidate: r,
    kind: e,
    selectedSource: n,
    context: i
  }));
}
function ru0(t) {
  const {
      candidate: e,
      kind: n,
      selectedSource: i,
      context: r
    } = t,
    s = fMe(e.value),
    o = e.value;
  let a, l, c, u;
  return i === e.source ? a = "selected" : e.source === "storage.openAIKey" && r.useOpenAIKey !== !0 ? (a = j1l(r.rawStoredOpenAIKey).present ? "gated-out" : "empty", c = "storage.useOpenAIKey", u = r.useOpenAIKey, l = a === "gated-out" ? "Stored OpenAI key exists but useOpenAIKey is false" : void 0) : o == null ? a = e.source.startsWith("modelDetails.") ? "not-applicable" : "empty" : s === void 0 ? a = "whitespace" : a = "present", {
    source: e.source,
    status: a,
    value: su0(n, e, o, r),
    gate: c,
    gateValue: u,
    reason: l
  };
}
function su0(t, e, n, i) {
  return t === "apiKey" ? j1l(e.source === "storage.openAIKey" ? i.rawStoredOpenAIKey : n) : e4f(n);
}
function ZFf(t) {
  for (const e of t) if (fMe(e.value) !== void 0) return e.source;
}
function ou0(t) {
  const e = t.resolved?.baseUrlSource ?? "none",
    n = t.resolved?.apiKeySource ?? "none",
    i = t.missing.length ? t.missing.join(",") : "none";
  return `[local-agent][config] path=${t.resolutionPath} model=${t.requestedModelSlug ?? "none"} requestedCredentialsCase=${t.requestedModelCredentialsCase ?? "none"} result=${t.result} missing=[${i}] apiKeySource=${n} baseUrlSource=${e} apiKeyCandidates=[${JFf(t.apiKeyCandidates)}] baseUrlCandidates=[${JFf(t.baseUrlCandidates)}]`;
}
function au0(t) {
  return [`==== Local Agent Not Configured diagnostic (path=${t.resolutionPath}) ====`, JSON.stringify(t, void 0, 2), `==== End Local Agent Not Configured diagnostic (path=${t.resolutionPath}) ====`].join(`
`);
}
function j1l(t) {
  const e = t?.trim();
  return e ? {
    present: !0,
    lengthBucket: $1l(e.length),
    trimmedChanged: t !== e
  } : {
    present: !1
  };
}
function JFf(t) {
  return t.map(e => `${e.source}:${e.status}`).join(",");
}
function e4f(t) {
  const e = t?.trim();
  if (!e) return {
    present: !1
  };
  try {
    const n = new URL(e),
      i = n.username !== "" || n.password !== "",
      r = n.search !== "",
      s = n.hash !== "";
    return n.username = "", n.password = "", n.search = "", n.hash = "", n.pathname = lu0(n.pathname), {
      present: !0,
      value: n.toString().replace(/\/$/, ""),
      hadUserInfo: i,
      hadQuery: r,
      hadFragment: s,
      lengthBucket: $1l(e.length),
      trimmedChanged: t !== e
    };
  } catch {
    return {
      present: !0,
      value: "<invalid-url-redacted>",
      lengthBucket: $1l(e.length),
      trimmedChanged: t !== e
    };
  }
}
function lu0(t) {
  return t.split("/").map(e => cu0(e) ? "redacted" : e).join("/");
}
function cu0(t) {
  return t.length >= 24 && /^[a-zA-Z0-9._-]+$/.test(t);
}
function $1l(t) {
  return t <= 8 ? "1-8" : t <= 16 ? "9-16" : t <= 32 ? "17-32" : t <= 64 ? "33-64" : "65+";
}
function uu0(t) {
  return t === null ? "null" : t === void 0 ? "undefined" : t.length === 0 ? "empty" : t.trim().length === 0 ? "whitespace" : "set";
}
var R2i,
  t4f,
  Xps = L({
    "localAgentDiagnostics.js"() {
      "use strict";

      E(), ym(), aN(), sPn(), sPn(), R2i = "cursorLocalAgent";
    }
  });
function du0(t, e) {
  if (!(t.inputTokens === void 0 && t.outputTokens === void 0 && t.cacheReadTokens === void 0 && t.cacheWriteTokens === void 0)) return {
    ...e,
    inputTokens: Number(t.inputTokens ?? 0n),
    outputTokens: Number(t.outputTokens ?? 0n),
    cacheReadTokens: Number(t.cacheReadTokens ?? 0n),
    cacheWriteTokens: Number(t.cacheWriteTokens ?? 0n)
  };
}
var hu0 = L({
  "localPrivateInferenceUsage.js"() {
    "use strict";

    E();
  }
});
function AYt(t) {
  return t === void 0 ? void 0 : a4f.get(t);
}
function n4f({
  teamId: t,
  storageService: e,
  setAutoRun: n,
  setFullAutoRun: i,
  setSmartModeAutoRun: r
}) {
  if (AYt(t)?.defaultAgentRunMode !== "allowlist_without_sandbox") return;
  const s = tp(e, "localAgentTeamDefaultRunModeApplied");
  try {
    if (s.get() === !0) return;
    n(!0), i(!1), r(!1);
    const o = tp(e, "sandboxAutoRunSettingEnabled");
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
function i4f(t) {
  const e = t.hasCompletedImport || t.gatewayWasConfigured,
    {
      replacedChatCount: n
    } = t,
    i = n === void 0 || n > 0;
  return {
    label: e ? "Re-import data from existing Cursor installation" : "Import data from existing Cursor installation",
    checkedByDefault: !e && !i,
    warning: i ? pu0(n) : void 0
  };
}
function pu0(t) {
  const e = "A backup of the current data is kept in your user data folder.";
  return t === void 0 ? `Importing replaces this installation's data, including chats that exist only here. ${e}` : `Importing replaces this installation's data. ${t === 1 ? "1 chat that only exists here" : `${t} chats that only exist here`} will be replaced. ${e}`;
}
function r4f(t, e) {
  if (!t.trim() || !e.trim()) return l4f;
}
function Qps(t) {
  const e = AYt(t.teamId);
  return {
    baseUrl: t.openAIBaseUrl?.trim() || t.localAgentBaseUrl?.trim() || e?.baseUrl || oPn,
    apiKey: t.openAIKey?.trim() || t.localAgentApiKey?.trim() || ""
  };
}
function Zps(t) {
  return t.wasEdited ? t.currentValue : t.resolvedValue;
}
async function s4f(t, e) {
  const n = r4f(e.baseUrl, e.apiKey);
  if (n !== void 0) return n;
  Zc0(t.auth, t.storage, {
    apiKey: e.apiKey.trim(),
    baseUrl: e.baseUrl.trim()
  }), await t.aiSettingsService.refreshAPIKeyModels(), await t.aiService.refreshDefaultModels();
}
async function o4f(t, e) {
  const n = r4f(e.baseUrl, e.apiKey);
  if (n !== void 0) return n;
  const i = e.apiKey.trim(),
    r = e.baseUrl.trim();
  await t.auth.storeOpenAIKeyAndWait(i), t.reactiveStorage.setApplicationUserPersistentStorage("useOpenAIKey", !0), t.reactiveStorage.setApplicationUserPersistentStorage("openAIBaseUrl", r), t.reactiveStorage.manualSave(), await t.storage.flush();
}
var oPn,
  a4f,
  l4f,
  Jps,
  P2i = L({
    "localAgentGatewayConfiguration.js"() {
      "use strict";

      E(), wu(), Kps(), oPn = "https://api.openai.com/v1", a4f = new Map([[3294798, {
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
      }]]), l4f = "Base URL and API Key are required.", Jps = "Connect Cursor to a compatible LLM Gateway or API when in local mode. Can also set via CURSOR_LOCAL_AGENT_BASE_URL, CURSOR_LOCAL_AGENT_API_KEY, and CURSOR_LOCAL_AGENT_HEADERS.";
    }
  });
function mu0(t) {
  const e = t.headersEnv !== void 0 ? t.headersEnv : AYt(t.teamId)?.headersSpec;
  return e === void 0 || e === "" ? {} : bt1(e, {
    gitOrgRepo: t.gitOrgRepo,
    gitBranch: t.gitBranch
  });
}
async function c4f(t) {
  try {
    return mu0({
      headersEnv: t.shellEnvironment[_1d],
      teamId: t.teamId,
      ...(await fu0(t))
    });
  } catch {
    return {};
  }
}
async function fu0(t) {
  const e = t.workspaceContextService.getWorkspace(),
    n = e.folders[0],
    i = t.workspaceMetadataService.getMetadata(_w(e)),
    r = wbt(Tpl(i)) ?? "",
    s = n === void 0 ? void 0 : iR(n.uri, !0, t.environmentService.remoteAuthority !== void 0),
    o = (await t.gitContextService.getOrFetchCurrentBranch({
      cwd: s
    })) ?? "";
  return {
    gitOrgRepo: r,
    gitBranch: o
  };
}
var u4f = L({
    "localAgentCustomHeaders.js"() {
      "use strict";

      E(), _a(), Sn(), wr(), Bh(), P2i();
    }
  }),
  H1l,
  d4f = L({
    "agentClientServiceId.js"() {
      "use strict";

      E(), kt(), H1l = Qn("agentClientService");
    }
  });
function gu0(t) {
  const e = new Bse();
  for (const n of t.rootPromptMessagesJson) e.update(av(n));
  return `${t.selfContained}:${e.digest()}`;
}
var h4f,
  vu0 = L({
    "promptContextUsageCache.js"() {
      "use strict";

      E(), TE(), yy(), hu(), h4f = class {
        constructor(t) {
          this.byAgent = new Mv(t);
        }
        getOrRebuild(t, e) {
          const n = gu0(t),
            i = this.byAgent.get(t.conversationId);
          if (i?.checkpointKey === n) return i.usage;
          const r = {
            checkpointKey: n,
            usage: e()
          };
          this.byAgent.set(t.conversationId, r);
          const s = () => {
            this.byAgent.peek(t.conversationId) === r && this.byAgent.delete(t.conversationId);
          };
          return r.usage.then(o => {
            o.incomplete && s();
          }, s), r.usage;
        }
      };
    }
  }),
  p4f = {};
fa(p4f, {
  AgentClientService: () => M2i,
  IAgentClientService: () => K4e
});
function _u0(t, e) {
  if (!(t instanceof Error) || t instanceof Tpe) return t;
  const n = {
      title: t.name === "LocalProviderError" ? "Local Provider Error" : "Local agent request failed",
      detail: `${t.message}

Model: ${e.modelId}
Base URL: ${e.baseUrl}`
    },
    i = {
      cause: t,
      displayInfo: n
    };
  switch (t.name) {
    case "LocalProviderError":
    case "NonRetriableError":
      return new mX(t.message, {
        ...i,
        displayInfo: {
          ...n,
          isRetryable: !1
        }
      });
    case "RetriableError":
      return new uL(t.message, {
        ...i,
        displayInfo: {
          ...n,
          isRetryable: !0
        }
      });
    case "CancelledError":
      return new IS(t.message, i);
    case "ActionRequiredError":
      return new vPe(t.message, "unknown", i);
    case "IncompatibleModelError":
      return new anf(e.modelId, i);
    default:
      return t;
  }
}
async function bu0(t, e = 5e3) {
  const n = t.onlyLocalProvider?.runCommand(lxn.GetFileSyncEncryptionHeader, null);
  if (!n) return {
    headers: {},
    timedOut: !1
  };
  let i = !1;
  const r = await Xd(n, e, () => {
    i = !0, console.warn("[AgentClientService] Timeout waiting for filesync header", {
      timeoutMs: e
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