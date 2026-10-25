async function createResponsesPromptSession(options2) {
  const entry = (await probeGatewayModel({
    modelId: options2.modelId,
    baseUrl: options2.baseUrl,
    ...(options2.apiKey !== void 0 ? {
      apiKey: options2.apiKey
    } : {}),
    ...(options2.apiKeyHelper !== void 0 ? {
      apiKeyHelper: options2.apiKeyHelper
    } : {}),
    ...(options2.userAgent !== void 0 ? {
      userAgent: options2.userAgent
    } : {}),
    ...(options2.customHeaders !== void 0 ? {
      customHeaders: options2.customHeaders
    } : {})
  }))?.entry;
  const modelId = entry?.modelId ?? options2.modelId;
  const contextLength = entry?.contextLength;
  const model = withOutputLimitRecovery(withCompletenessGuard(createResponsesLanguageModel(modelId, options2)), {
    model: options2.outputLimitModel ?? {
      id: options2.modelId,
      displayName: options2.modelId
    },
    maxOutputTokens: options2.maxOutputTokens,
    requestId: options2.gatewayRequestId
  });
  const promptSession = new OpenAISessionProvider(model, void 0, {
    openai: {
      strictSchemas: false,
      store: false
    }
  }).getSession(options2.promptMiddleware);
  const sanitizedPromptSession = withSanitizedUsage(options2.promptMiddleware === void 0 ? withAssistantPrefillRepair(promptSession, modelId) : promptSession, options2.contextWindow ?? contextLength);
  return {
    promptSession: sanitizedPromptSession,
    promptToolSession: {
      getExecutor: () => new SimplePromptToolExecutor(sanitizedPromptSession.getExecutor())
    },
    ...(contextLength === void 0 ? {} : {
      contextLength
    })
  };
}
function createResponsesLanguageModel(modelId, options2) {
  const providerFetch = createProviderFetch(modelId, options2);
  const providerSettings = {
    baseURL: options2.baseUrl,
    apiKey: options2.apiKey ?? "local-agent",
    fetch: providerFetch
  };
  const model = createOpenAI(providerSettings).responses(modelId);
  const onUsage = options2.onUsage;
  if (onUsage === void 0) {
    return model;
  }
  return delegateLanguageModelV1(model, {
    async doStream(callOptions) {
      const observer = createResponsesUsageObserver(modelId, onUsage, callOptions.abortSignal);
      try {
        const callModel = createOpenAI({
          ...providerSettings,
          onResponseEvent: observer.onResponseEvent,
          fetch: async (input, init) => {
            const response = await providerFetch(input, init);
            observer.observeHeaders(response.headers);
            return response;
          }
        }).responses(modelId);
        const result = await callModel.doStream(callOptions);
        return {
          ...result,
          stream: observer.observeStream(result.stream)
        };
      } catch (error3) {
        try {
          await observer.finishOnError(error3);
        } catch (recordingError) {
          return {
            stream: new ReadableStream({
              start(controller) {
                controller.error(recordingError);
              }
            }),
            rawCall: {
              rawPrompt: void 0,
              rawSettings: {}
            }
          };
        }
        throw error3;
      }
    }
  });
}
function createProviderFetch(modelId, options2) {
  const wireFetch = options2.gatewayTiming === void 0 ? fetch : instrumentGatewayFetch(fetch, {
    ...options2.gatewayTiming,
    modelId: options2.modelId
  });
  const baseFetch = createLocalAgentUserAgentFetch(options2.userAgent, wireFetch, options2.gatewayRequestId === void 0 ? options2.customHeaders : withGatewayRequestIdHeader(options2.customHeaders, options2.gatewayRequestId));
  const authorizedFetch = options2.apiKeyHelper !== void 0 ? createHelperAuthorizedFetch(baseFetch, getLocalApiKeyHelper(options2.apiKeyHelper)) : baseFetch;
  const toolOutputFetch = createToolOutputFallbackFetch(authorizedFetch, {
    baseUrl: options2.baseUrl,
    modelId,
    vision: options2.vision ?? true
  }, options2.toolOutputLatch ?? createStrictToolOutputLatch());
  const reasoningReplay = options2.includeEncryptedReasoningContent === true ? new EncryptedReasoningReplay() : void 0;
  return async (input, init) => {
    const rewrittenInit = rewriteRequestBody(init, options2.modelParameters, options2.configuredEffortValues, options2.includeEncryptedReasoningContent, options2.maxOutputTokens);
    const replayedInit = reasoningReplay !== void 0 && typeof rewrittenInit?.body === "string" ? {
      ...rewrittenInit,
      body: reasoningReplay.rewriteRequestBody(rewrittenInit.body)
    } : rewrittenInit;
    const response = await toolOutputFetch(input, replayedInit);
    return reasoningReplay !== void 0 ? reasoningReplay.observeResponse(response) : response;
  };
}
var init_responses_session = __esm({
  "../agent-host/dist/agentAdapter/provider-responses/responses-session.js"() {
    "use strict";

    init_dist37();
    init_dist33();
    init_dist9();
    init_dist17();
    init_api_key_helper();
    init_assistant_prefill();
    init_delegate_model();
    init_encrypted_reasoning_replay();
    init_helper_authorized_fetch();
    init_incomplete_stream();
    init_model_catalog_probe();
    init_output_limit();
    init_request_body();
    init_responses_usage_observer();
    init_sanitized_usage();
    init_tool_output_fallback();
    init_user_agent();
  }
});
async function loadPrivateInferenceCatalog(input) {
  const configFilePath = input.configFile?.path;
  let configFileContent;
  if (configFilePath !== void 0) {
    try {
      configFileContent = (0, import_node_fs40.readFileSync)(configFilePath, "utf8");
    } catch {
      configFileContent = void 0;
    }
  }
  const catalog = parsePrivateInferenceCatalog({
    configFileContent,
    configFilePath,
    env: input.env
  });
  if (catalog === void 0) {
    throw new PrivateInferenceConfigError("Private inference config: no configuration present");
  }
  input.onCatalogParsed?.(catalog);
  const probes = new Map();
  const unanswered = new Set();
  const probed = await asyncMapValues([...catalog.models], async model => ({
    id: model.id,
    probe: await readModelProbe(model.endpoint, model.providerModelId, input.probeTimeoutMs)
  }), {
    max: 8
  });
  for (const {
    id,
    probe
  } of probed) {
    if (probe === "no-answer") {
      unanswered.add(id);
    } else if (probe !== "unusable-answer") {
      probes.set(id, probe);
    }
  }
  try {
    return resolvePrivateInferenceCatalog(catalog, probes);
  } catch (error3) {
    const waitingOnGateway = catalog.models.find(model => unanswered.has(model.id) && !resolvesWithoutProbe(model));
    if (waitingOnGateway !== void 0) {
      throw new PrivateInferenceGatewayUnreachableError(waitingOnGateway.endpoint.baseUrl);
    }
    throw error3;
  }
}
function resolvesWithoutProbe(model) {
  try {
    resolvePrivateInferenceModel(model, void 0);
    return true;
  } catch {
    return false;
  }
}
async function readModelProbe(endpoint, modelId, timeoutMs) {
  const probe = await readGatewayModelProbe({
    modelId,
    baseUrl: endpoint.baseUrl,
    ...endpointCredentialOptions(endpoint),
    ...(timeoutMs === void 0 ? {} : {
      timeoutMs
    })
  });
  if (typeof probe === "string") {
    return probe;
  }
  const entry = probe.entry;
  return {
    extendedCapabilities: probe.extendedCapabilitiesDetected,
    ...(entry === void 0 ? {} : {
      contextLength: entry.contextLength,
      longContextThresholdTokens: entry.longContextThresholdTokens,
      maxOutputTokens: entry.maxOutputTokens,
      supportsVision: entry.supportsVision,
      reasoningEffortValues: entry.reasoningEffortValues,
      advertisedDialect: openAICompatibleModelEndpointForApiTypes(entry.apiTypes)
    })
  };
}
function endpointCredentialOptions(endpoint) {
  return {
    ...(endpoint.apiKey === void 0 ? {} : {
      apiKey: endpoint.apiKey
    }),
    ...apiKeyHelperOptions(endpoint.apiKeyHelper),
    ...(endpoint.headers === void 0 ? {} : {
      customHeaders: {
        ...endpoint.headers
      }
    })
  };
}
function apiKeyHelperOptions(helper) {
  if (helper === void 0) {
    return {};
  }
  return {
    apiKeyHelper: {
      command: helper.command,
      ...(helper.args === void 0 ? {} : {
        args: helper.args
      }),
      ...(helper.tokenTtlSecs === void 0 ? {} : {
        tokenTtlMs: helper.tokenTtlSecs * 1e3
      }),
      ...(helper.timeoutSecs === void 0 ? {} : {
        timeoutMs: helper.timeoutSecs * 1e3
      })
    }
  };
}
function createPrivateInferenceSessionProvider(_catalog, options2 = {}) {
  const toolOutputLatch = createStrictToolOutputLatch();
  return async request3 => {
    const sinks = [options2.onGatewayRequest, request3.onGatewayRequest].filter(sink => sink !== void 0);
    const session = await createResponsesPromptSession({
      modelId: request3.model.providerModelId,
      baseUrl: request3.model.endpoint.baseUrl,
      ...endpointCredentialOptions(request3.model.endpoint),
      toolOutputLatch,
      vision: request3.model.vision,
      gatewayRequestId: request3.originalRequestId,
      modelParameters: [...request3.modelParameters],
      contextWindow: request3.model.contextWindowTokens,
      ...(request3.model.maxOutputTokens === void 0 ? {} : {
        maxOutputTokens: request3.model.maxOutputTokens
      }),
      outputLimitModel: {
        id: request3.model.id,
        displayName: request3.model.displayName
      },
      ...(request3.onUsage === void 0 ? {} : {
        onUsage: request3.onUsage
      }),
      ...(request3.promptMiddleware === void 0 ? {} : {
        promptMiddleware: request3.promptMiddleware
      }),
      ...(request3.model.effort === void 0 ? {} : {
        configuredEffortValues: request3.model.effort.tiers.map(tier => tier.value)
      }),
      includeEncryptedReasoningContent: request3.model.supportsPersistedReasoning,
      ...(sinks.length === 0 ? {} : {
        gatewayTiming: {
          requestId: request3.originalRequestId,
          attempt: request3.attempt ?? 0,
          onTiming: timing => {
            for (const sink of sinks) {
              sink(timing);
            }
          }
        }
      })
    });
    return {
      promptSession: session.promptSession,
      promptToolSession: session.promptToolSession,
      ...(session.contextLength === void 0 ? {} : {
        contextLength: session.contextLength
      })
    };
  };
}
var import_node_fs40, PrivateInferenceGatewayUnreachableError;
var init_private_inference_session_provider = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-session-provider.js"() {
    "use strict";

    import_node_fs40 = require("node:fs");
    init_dist3();
    init_private_inference_catalog();
    init_private_inference_config();
    init_model_catalog_probe();
    init_responses_session();
    init_tool_output_fallback();
    PrivateInferenceGatewayUnreachableError = class extends Error {
      constructor(baseUrl) {
        super(`Could not reach your private inference gateway at ${baseUrl}.`);
        this.baseUrl = baseUrl;
        this.name = "PrivateInferenceGatewayUnreachableError";
      }
    };
  }
});
function createGatewayRetryPrivateInferenceSessionFactory(gatewayRetry, admitUsage, promptQualityCaptures) {
  let active;
  return async input => {
    const state = await gatewayRetry.retryNow();
    switch (state.kind) {
      case "active":
        active ??= createPrivateInferencePromptSessionFactory(state.sessionProvider, state.catalog, admitUsage, promptQualityCaptures);
        return active(input);
      case "waiting":
        throw gatewayUnreachableError(input.attemptRequestId, `Could not reach your private inference gateway at ${state.baseUrl}. Check your network or VPN, then try again.`, true);
      case "gave-up":
        throw gatewayUnreachableError(input.attemptRequestId, state.detail, false);
      case "failed":
        return createUnconfiguredPrivateInferenceSessionFactory(state.detail)(input);
    }
  };
}
function gatewayUnreachableError(requestId, detail, isRetryable) {
  return new NonRetriableError("Private inference gateway unreachable", {
    requestId,
    displayInfo: {
      title: "Private inference gateway unreachable",
      detail,
      isRetryable
    }
  });
}
var __classPrivateFieldSet7, __classPrivateFieldGet10, _PrivateInferenceGatewayRetry_instances, _PrivateInferenceGatewayRetry_deadline, _PrivateInferenceGatewayRetry_stop, _PrivateInferenceGatewayRetry_listeners, _PrivateInferenceGatewayRetry_state, _PrivateInferenceGatewayRetry_inflight, _PrivateInferenceGatewayRetry_retryInBackground, _PrivateInferenceGatewayRetry_attempt, _PrivateInferenceGatewayRetry_settle, PRIVATE_INFERENCE_GATEWAY_RETRY_WINDOW_MS, PRIVATE_INFERENCE_GATEWAY_RETRY_PROBE_TIMEOUT_MS, BACKGROUND_RETRY_FIRST_DELAY_MS, BACKGROUND_RETRY_MAX_DELAY_MS;
var init_private_inference_gateway_retry = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-gateway-retry.js"() {
    "use strict";

    init_dist9();
    init_dist3();
    init_error_message();
    init_private_inference_session();
    init_private_inference_session_provider();
    __classPrivateFieldSet7 = function (receiver, state, value, kind, f2) {
      if (kind === "m") throw new TypeError("Private method is not writable");
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a setter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return kind === "a" ? f2.call(receiver, value) : f2 ? f2.value = value : state.set(receiver, value), value;
    };
    __classPrivateFieldGet10 = function (receiver, state, kind, f2) {
      if (kind === "a" && !f2) throw new TypeError("Private accessor was defined without a getter");
      if (typeof state === "function" ? receiver !== state || !f2 : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return kind === "m" ? f2 : kind === "a" ? f2.call(receiver) : f2 ? f2.value : state.get(receiver);
    };
    PRIVATE_INFERENCE_GATEWAY_RETRY_WINDOW_MS = 5 * 6e4;
    PRIVATE_INFERENCE_GATEWAY_RETRY_PROBE_TIMEOUT_MS = 1e4;
    BACKGROUND_RETRY_FIRST_DELAY_MS = 5e3;
    BACKGROUND_RETRY_MAX_DELAY_MS = 6e4;
    _PrivateInferenceGatewayRetry_deadline = new WeakMap(), _PrivateInferenceGatewayRetry_stop = new WeakMap(), _PrivateInferenceGatewayRetry_listeners = new WeakMap(), _PrivateInferenceGatewayRetry_state = new WeakMap(), _PrivateInferenceGatewayRetry_inflight = new WeakMap(), _PrivateInferenceGatewayRetry_instances = new WeakSet(), _PrivateInferenceGatewayRetry_retryInBackground = async function _PrivateInferenceGatewayRetry_retryInBackground2() {
      let delayMs = BACKGROUND_RETRY_FIRST_DELAY_MS;
      while (__classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_state, "f").kind === "waiting" && !__classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_stop, "f").signal.aborted) {
        const waitMs = Math.min(delayMs, Math.max(0, __classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_deadline, "f") - Date.now()));
        await abortableDelay(waitMs, __classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_stop, "f").signal);
        await this.retryNow();
        delayMs = Math.min(delayMs * 2, BACKGROUND_RETRY_MAX_DELAY_MS);
      }
    }, _PrivateInferenceGatewayRetry_attempt = async function _PrivateInferenceGatewayRetry_attempt2() {
      try {
        const hydration = await this.hydrate(PRIVATE_INFERENCE_GATEWAY_RETRY_PROBE_TIMEOUT_MS);
        if (!__classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_stop, "f").signal.aborted) {
          __classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_instances, "m", _PrivateInferenceGatewayRetry_settle).call(this, {
            kind: "active",
            ...hydration
          });
        }
      } catch (error3) {
        if (__classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_stop, "f").signal.aborted) {
          return;
        }
        if (!(error3 instanceof PrivateInferenceGatewayUnreachableError)) {
          __classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_instances, "m", _PrivateInferenceGatewayRetry_settle).call(this, {
            kind: "failed",
            detail: errorMessage(error3)
          });
        } else if (Date.now() >= __classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_deadline, "f")) {
          const detail = `${error3.message} Reload the window to try again.`;
          __classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_instances, "m", _PrivateInferenceGatewayRetry_settle).call(this, {
            kind: "gave-up",
            detail
          });
        } else {
          __classPrivateFieldSet7(this, _PrivateInferenceGatewayRetry_state, {
            kind: "waiting",
            baseUrl: error3.baseUrl
          }, "f");
        }
      }
    }, _PrivateInferenceGatewayRetry_settle = function _PrivateInferenceGatewayRetry_settle2(next) {
      __classPrivateFieldSet7(this, _PrivateInferenceGatewayRetry_state, next, "f");
      for (const listener of [...__classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_listeners, "f")]) {
        listener();
      }
      __classPrivateFieldGet10(this, _PrivateInferenceGatewayRetry_listeners, "f").clear();
    };
  }
});
function createProviderWebSearchService(options2) {
  return async (ctx, args) => {
    const init = {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...localAgentRequestHeaders(options2),
        ...(options2.apiKey !== void 0 ? {
          authorization: `Bearer ${options2.apiKey}`
        } : {})
      },
      body: JSON.stringify({
        model: options2.modelId,
        input: `Search the web for the following query and return a concise answer with sources:
${args.searchTerm}`,
        tools: [{
          type: options2.toolType
        }]
      }),
      signal: ctx.signal
    };
    const doFetch = options2.apiKey === void 0 && options2.apiKeyHelper !== void 0 ? createHelperAuthorizedFetch(fetch, getLocalApiKeyHelper(options2.apiKeyHelper)) : fetch;
    const response = await doFetch(providerEndpoint(options2.baseUrl, "/responses"), init);
    const responseText = await response.text();
    if (!response.ok) {
      throw new Error(`Provider request failed: ${response.status} ${response.statusText}
${responseText}`);
    }
    const result = responsesResultSchema.parse(JSON.parse(responseText));
    const contents = (result.output ?? []).flatMap(item => item.content ?? []);
    const answer = result.output_text ?? contents.map(content => content.text ?? "").filter(Boolean).join("\n");
    const documents = new Map();
    for (const content of contents) {
      for (const {
        url: url2,
        title
      } of content.annotations ?? []) {
        if (url2) {
          documents.set(url2, {
            url: url2,
            title: title ?? url2,
            text: content.text ?? ""
          });
        }
      }
    }
    return {
      answer: answer || void 0,
      documents: [...documents.values()]
    };
  };
}
var contentSchema, responsesResultSchema;
var init_web_search2 = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/web-search.js"() {
    "use strict";

    init_zod();
    init_api_key_helper();
    init_helper_authorized_fetch();
    init_model_catalog_probe();
    init_user_agent();
    contentSchema = external_exports.object({
      text: external_exports.string().optional(),
      annotations: external_exports.object({
        title: external_exports.string().optional(),
        url: external_exports.string().optional()
      }).array().optional()
    });
    responsesResultSchema = external_exports.object({
      output_text: external_exports.string().optional(),
      output: external_exports.object({
        content: contentSchema.array().optional()
      }).array().optional()
    });
  }
});
function createPrivateInferenceAgentClient(options2) {
  const {
    sessionProvider,
    catalog,
    gatewayRetry,
    usageAdmission,
    promptQualityCaptures
  } = options2;
  const unconfigured = detail => createClient2(createUnconfiguredPrivateInferenceSessionFactory(detail), () => void 0, options2.getPrivacyModeEnum, options2.attachAttemptContext);
  if (gatewayRetry !== void 0) {
    if (usageAdmission === void 0) {
      return unconfigured(USAGE_ADMISSION_MISSING_DETAIL);
    }
    return createClient2(createGatewayRetryPrivateInferenceSessionFactory(gatewayRetry, usageAdmission, promptQualityCaptures), () => {
      const state = gatewayRetry.state();
      return state.kind === "active" ? state.catalog : void 0;
    }, options2.getPrivacyModeEnum, options2.attachAttemptContext, promptQualityCaptures, options2.hostContinuesGoals);
  }
  if (sessionProvider === void 0 || catalog === void 0) {
    return unconfigured(options2.configErrorDetail ?? UNCONFIGURED_DETAIL);
  }
  if (usageAdmission === void 0) {
    return unconfigured(USAGE_ADMISSION_MISSING_DETAIL);
  }
  return createClient2(createPrivateInferencePromptSessionFactory(sessionProvider, catalog, usageAdmission, promptQualityCaptures), () => catalog, options2.getPrivacyModeEnum, options2.attachAttemptContext, promptQualityCaptures, options2.hostContinuesGoals);
}
function createClient2(createPromptSession, getCatalog, getPrivacyModeEnum, attachAttemptContext, promptQualityCaptures, hostContinuesGoals) {
  const disabledToolClient = createDisabledPrivateInferenceToolClient();
  return new LocalLoopAgentClient({
    createAgentConfig: async input => {
      const catalog = getCatalog();
      const model = catalog === void 0 ? void 0 : selectPrivateInferenceModel(catalog, input.resolvedModel ?? input.requestedModel);
      const built = createManagedLocalAgentConfig(input, disabledToolClient, model === void 0 ? {} : createPrivateInferenceToolServices(model, input.originalRequestId), {
        webSearch: model?.webSearchTool !== void 0,
        webFetch: false,
        generateImage: false,
        connectScm: false,
        xSearch: false,
        ...(hostContinuesGoals === true ? {
          goalTools: true
        } : {})
      });
      return {
        ...built,
        config: withClientReplaceRe2js(built.config, input.runOptions.replaceRe2js, input.ctx)
      };
    },
    createPromptSession,
    getPrivacyMode: () => parseAgentHostPrivacyMode(getPrivacyModeEnum()),
    agentEvents: {
      unbound: {
        reason: "private inference: AdmitRun has no server stream for agent events; only usage is reported"
      }
    },
    retryLogging: {
      tag: "private_inference_agent_retries"
    },
    reconnectEndpoint: "private-inference-provider",
    prepareAttemptContext: composeManagedLocalPrepareAttemptContext(attachAttemptContext),
    ...(promptQualityCaptures === void 0 ? {} : {
      onRunFinished: (ctx, info2) => promptQualityCaptures.finishRun(ctx, info2.requestId, info2.status)
    })
  });
}
function createPrivateInferenceToolServices(model, requestId) {
  if (model.webSearchTool === void 0) {
    return {};
  }
  const credentials = endpointCredentialOptions(model.endpoint);
  return {
    webSearch: createProviderWebSearchService({
      baseUrl: model.endpoint.baseUrl,
      modelId: model.providerModelId,
      toolType: model.webSearchTool,
      ...credentials,
      customHeaders: withGatewayRequestIdHeader(credentials.customHeaders, requestId)
    })
  };
}
function createDisabledPrivateInferenceToolClient() {
  const disabled = tool => new ConnectError(`${tool} is disabled in private inference: it would send content to Cursor's backend.`, Code.Unimplemented);
  return {
    runWebSearch: async () => {
      throw disabled("Web search");
    },
    runWebFetch: async () => {
      throw disabled("Web fetch");
    },
    runGenerateImage: async () => {
      throw disabled("Image generation");
    },
    runGenerateVideo: async () => {
      throw disabled("Video generation");
    },
    runXSearch: async () => {
      throw disabled("X search");
    }
  };
}
var UNCONFIGURED_DETAIL, USAGE_ADMISSION_MISSING_DETAIL;
var init_private_inference_agent_client = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-agent-client.js"() {
    "use strict";

    init_dist9();
    init_esm3();
    init_local_loop_agent_client();
    init_managed_local_agent_config();
    init_managed_local_prepare_attempt_context();
    init_privacy_mode2();
    init_private_inference_gateway_retry();
    init_private_inference_session();
    init_private_inference_session_provider();
    init_web_search2();
    UNCONFIGURED_DETAIL = 'Private inference is enabled but has no endpoint configuration. Put private-inference.toml in the enterprise Cursor directory (a Grok Build config.toml: [model_providers.<name>] with base_url, api_backend = "responses" and env_key or [auth] auth_provider_command \u2014 an executable path that prints the bare token \u2014 one [model.<key>] per model, [models] default), or for development set CURSOR_PRIVATE_INFERENCE_CONFIG=<config.toml> or the CURSOR_PRIVATE_INFERENCE_BASE_URL / _MODEL shorthand, then restart, or ask your admin to disable private inference for your team.';
    USAGE_ADMISSION_MISSING_DETAIL = "Private inference requires durable usage storage and an authenticated usage-reporting transport.";
  }
});
function createPrivateInferenceUsageAdmission(backend, outbox, now2 = () => new Date()) {
  return async request3 => {
    request3.signal.throwIfAborted();
    const identity = await backend.getIdentity();
    request3.signal.throwIfAborted();
    if (identity === void 0) {
      throw new NonRetriableError("Private inference usage admission needs authentication", {
        requestId: request3.attemptRequestId,
        displayInfo: {
          title: "Private inference authentication required",
          detail: "Sign in to Cursor before starting a private inference turn.",
          isRetryable: false
        }
      });
    }
    const admission = await backend.admitRun(identity, new AdmitRunRequest({
      modelName: request3.modelId,
      conversationId: request3.conversationId,
      clientTurnId: request3.attemptRequestId,
      ...(request3.promptModel === void 0 ? {} : {
        promptModelName: request3.promptModel.modelId,
        promptModel: new InferenceRequestedModel({
          modelId: request3.promptModel.modelId,
          parameters: request3.promptModel.parameters.map(parameter => new InferenceModelParameterValue({
            id: parameter.id,
            value: parameter.value
          }))
        })
      })
    }), request3.signal, {
      headers: {
        "x-request-id": request3.attemptRequestId,
        "x-original-request-id": request3.originalRequestId
      }
    });
    if (admission.usageUuid === "") {
      throw new NonRetriableError("Private inference admission returned no usage identifier", {
        requestId: request3.attemptRequestId
      });
    }
    let invocationCount = 0;
    let modelOutputDelivered = false;
    let finished2 = false;
    const onUsage = call => {
      invocationCount++;
      if ((call.usage.outputTokens ?? 0) > 0) {
        modelOutputDelivered = true;
      }
      outbox.enqueue(identity, new PrivateInferenceInvocationUsage({
        usageUuid: admission.usageUuid,
        invocationId: call.invocationId,
        modelId: call.modelId,
        observedAt: Timestamp.fromDate(call.observedAt),
        status: call.status,
        usage: {
          case: "openaiResponses",
          value: call.usage
        },
        ...(call.headerUsage === void 0 ? {} : {
          headerUsage: call.headerUsage
        })
      }));
    };
    const finish = () => {
      if (finished2) {
        return;
      }
      finished2 = true;
      outbox.enqueueTurn(identity, new PrivateInferenceTurnOutcome({
        usageUuid: admission.usageUuid,
        finishedAt: Timestamp.fromDate(now2()),
        invocationCount,
        modelOutputDelivered
      }));
    };
    if (request3.signal.aborted) {
      finish();
      request3.signal.throwIfAborted();
    }
    if (!samePrivateInferenceIdentity(await backend.getIdentity(), identity)) {
      finish();
      throw privateInferenceIdentityChangedError();
    }
    return {
      onUsage,
      finish,
      resolvedModelMetadata: resolvedModelMetadataFromWire(admission.promptModelMetadata, request3.promptModel?.modelId ?? request3.modelId)
    };
  };
}
var init_private_inference_usage_admission = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-usage-admission.js"() {
    "use strict";

    init_dist9();
    init_inference_pb();
    init_private_inference_pb();
    init_esm2();
    init_private_inference_backend();
    init_managed_local_model();
  }
});
var private_inference_loop_exports = {};
__export(private_inference_loop_exports, {
  createPrivateInferenceLoopClient: () => createPrivateInferenceLoopClient
});
async function createPrivateInferenceLoopClient(input) {
  const decision = input.piOptions.decision;
  if (decision.kind === "fail-closed" || decision.kind === "enrollment-pending") {
    return unusablePrivateInferenceClient(input, decision.configErrorDetail);
  }
  try {
    const catalog = await loadPrivateInferenceCatalog({
      configFile: decision.configFile,
      env: input.piOptions.env,
      onCatalogParsed: input.piOptions.onCatalogParsed
    });
    logger148.info(createContext(), "Private inference construction active");
    return createPrivateInferenceAgentClient({
      sessionProvider: createPrivateInferenceSessionProvider(catalog),
      catalog,
      ...clientHooks(input),
      ...(input.backendClients.privateInferenceBackend === void 0 || input.host.privateInferenceUsage === void 0 ? {} : {
        usageAdmission: createPrivateInferenceUsageAdmission(input.backendClients.privateInferenceBackend, input.host.privateInferenceUsage)
      })
    });
  } catch (error3) {
    const detail = errorMessage(error3);
    return unusablePrivateInferenceClient(input, detail);
  }
}
function unusablePrivateInferenceClient(input, configErrorDetail) {
  logger148.info(createContext(), `Private inference unusable. Turns will fail: ${configErrorDetail}`);
  return createPrivateInferenceAgentClient({
    sessionProvider: void 0,
    catalog: void 0,
    configErrorDetail,
    ...clientHooks(input)
  });
}
function clientHooks(input) {
  return {
    getPrivacyModeEnum: () => input.backendClients.runtimeCapabilities?.getPrivacyModeEnum?.(),
    attachAttemptContext: input.attachAttemptContext
  };
}
var logger148;
var init_private_inference_loop = __esm({
  "../agent-host/dist/factory/private-inference-loop.js"() {
    "use strict";

    init_dist();
    init_private_inference_agent_client();
    init_private_inference_session_provider();
    init_private_inference_usage_admission();
    init_error_message();
    logger148 = createLogger("agent-host:private-inference");
  }
});
async function createAgentHost2(options2, deps) {
  return createAgentHostWithManagedLocalFactory(options2, void 0, deps);
}