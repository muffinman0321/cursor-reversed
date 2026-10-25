function createRunInferencePromptSessionFactory(client, agentModule, hooks = {}) {
  return async input => {
    const {
      onSignedToolCall
    } = hooks;
    const attempt = await openRunInferenceAttempt(client, {
      agentModule,
      ...(onSignedToolCall === void 0 ? {} : {
        onSignedToolCall: call => onSignedToolCall({
          conversationId: input.runOptions.conversationId,
          ...call
        })
      }),
      conversationId: input.runOptions.conversationId,
      conversationGroupId: input.runOptions.conversationGroupId,
      requestedModel: input.requestedModel,
      routingConversation: buildRoutingConversation(input.action),
      agentMode: agentModeForAnalytics(input.action, input.conversationState),
      turnAgentMode: labelingAgentMode(input.conversationState),
      subagentTypeName: input.runOptions.subagentTypeName || void 0,
      lineage: {
        parentRequestId: input.runOptions.parentRequestId || void 0,
        rootParentRequestId: input.runOptions.rootParentRequestId || void 0,
        parentAgentToolCallId: input.runOptions.parentAgentToolCallId || void 0,
        directMetaParentChildSubagent: input.runOptions.directMetaParentChildSubagent === true
      },
      selectedSubagentModels: input.runOptions.selectedSubagentModels ?? [],
      subagentModelOverrides: input.runOptions.subagentModelOverrides ?? [],
      isSummarizeAction: input.action.action.case === "summarizeAction",
      previousRequestId: input.previousRequestId,
      executePlan: executePlanOptions(input.action),
      attemptRequestId: input.attemptRequestId,
      originalRequestId: input.originalRequestId,
      signal: input.signal,
      ctx: input.ctx,
      stallDetectorConfig: input.runOptions.stallDetectorConfig,
      isRunningInTest: input.runOptions.isRunningInTest,
      requestHeaders: input.runOptions.headers,
      onHeader: input.runOptions.onHeader,
      clientHeartbeatIntervalMs: input.runOptions.clientHeartbeatIntervalMs
    });
    const resolvedModelMetadata = resolvedModelMetadataFromWire(attempt.promptModelMetadata, attempt.resolvedModel.modelId, input.ctx);
    const {
      onFirstInvocationStart
    } = input;
    const sessionProvider = createProtoSessionProvider(onFirstInvocationStart === void 0 ? attempt.inferenceClient : withOnFirstStream(attempt.inferenceClient, onFirstInvocationStart), attempt.resolvedModel);
    const promptSession = sessionProvider.getSession(createLocalLoopPromptMiddleware(resolvedModelMetadata?.promptConfig));
    const withToolCallEvents = createToolCallEventMiddleware({
      onEvents: events => attempt.recordToolCallEvents(events),
      getModelId: () => attempt.resolvedModel.modelId
    });
    const promptToolSession = {
      getExecutor: state => withToolCallEvents(new SimplePromptToolExecutor(promptSession.getExecutor(state)))
    };
    const selfSummaryPromptSession = createProtoSessionProvider(attempt.inferenceClient, attempt.resolvedModel).getSession(createLocalLoopPromptMiddleware(resolvedModelMetadata?.promptConfig));
    const summarization = attempt.summarization;
    const summarizationSession = summarization === void 0 ? void 0 : {
      promptSession: createProtoSessionProvider(summarization.inferenceClient, summarization.model).getSession(createLocalLoopSummarizationPromptMiddleware()),
      isFallbackToMainModel: summarization.isFallbackToMainModel,
      maxPromptChars: summarization.maxPromptChars
    };
    const result = {
      promptSession,
      promptToolSession,
      selfSummaryPromptSession,
      summarizationPromptSession: createProtoSessionProvider(attempt.inferenceClient, attempt.resolvedModel).getSession(createLocalLoopSummarizationPromptMiddleware()),
      attempt: {
        resolvedModel: attempt.resolvedModel,
        supportsSelfSummary: attempt.supportsSelfSummary,
        routedModelDisplayName: attempt.routedModelDisplayName,
        resolvedModelMetadata,
        nonFileRules: attempt.nonFileRules,
        metricLabels: attempt.metricLabels,
        ...(summarizationSession === void 0 ? {} : {
          summarization: summarizationSession
        }),
        ...(summarization?.backgroundProps === void 0 ? {} : {
          backgroundSummarizationProps: summarization.backgroundProps
        }),
        kvBlobTelemetryEnabled: attempt.kvBlobTelemetryEnabled,
        ...(attempt.agentRunRequestLogRequested ? {
          reportAgentRunRequest: attempt.reportAgentRunRequest
        } : {}),
        agentEvents: attempt.agentEvents,
        agentEventsAccepted: attempt.acceptsAgentEvents,
        ...(attempt.resolveCustomSubagentModels === void 0 ? {} : {
          resolveCustomSubagentModels: attempt.resolveCustomSubagentModels
        }),
        finish: attempt.finish
      }
    };
    return result;
  };
}
function withOnFirstStream(client, onFirst) {
  let fired = false;
  return {
    stream: (request3, callOptions) => {
      if (!fired) {
        fired = true;
        onFirst();
      }
      return client.stream(request3, callOptions);
    }
  };
}
function createLocalLoopPromptMiddleware(promptConfig) {
  return combinePromptMiddleware(buildAgentPromptMiddleware({
    imageResizing: {
      webpWithoutCodec: "passthrough"
    },
    configureDsv3Thinking: false,
    isSlopPromptSession: false,
    usesComposerFacade: false,
    safeTokenizationEnabled: false,
    ...(promptConfig?.loopNudge === void 0 ? {} : {
      loopNudge: promptConfig.loopNudge
    }),
    ...(promptConfig?.progressReminderThreshold === void 0 ? {} : {
      progressReminderThreshold: promptConfig.progressReminderThreshold
    }),
    ...(promptConfig?.effortLevel === void 0 ? {} : {
      effortLevel: promptConfig.effortLevel
    }),
    supportsAssistantMessagePrefill: promptConfig?.supportsAssistantMessagePrefill ?? true
  }, {}));
}
function createLocalLoopSummarizationPromptMiddleware() {
  return createLocalLoopPromptMiddleware(void 0);
}
function agentModeForAnalytics(action, conversationState) {
  return agentModeToString(resolveLocalLoopTurnMode(action, conversationState));
}
function executePlanOptions(action) {
  if (action.action.case !== "executePlanAction") {
    return void 0;
  }
  return {
    planFileUri: action.action.value.planFileUri,
    planFileContent: action.action.value.planFileContent
  };
}
var init_managed_inference_session = __esm({
  "../agent-host/dist/agentAdapter/local/managed-inference-session.js"() {
    "use strict";

    init_dist33();
    init_dist18();
    init_dist36();
    init_labeling_agent_mode();
    init_local_loop_turn_router();
    init_local_routing_conversation();
    init_managed_local_model();
    init_run_inference_session();
  }
});
function resolvePrivateInferenceContextWindowChoice(model) {
  const threshold = model.longContextThresholdTokens;
  if (threshold === void 0 || threshold >= model.contextWindowTokens) {
    return {
      defaultTokens: model.contextWindowTokens
    };
  }
  return {
    defaultTokens: threshold,
    longTokens: model.contextWindowTokens
  };
}
var PRIVATE_INFERENCE_CONTEXT_PARAMETER_ID;
var init_private_inference_context = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-context.js"() {
    "use strict";

    PRIVATE_INFERENCE_CONTEXT_PARAMETER_ID = "context";
  }
});
function createPrivateInferenceModelMetadata(model, admitted) {
  return {
    ...admitted,
    agentTokenLimit: model.contextWindowTokens,
    estimatedCacheTtlMs: model.cacheTtlMs ?? admitted.estimatedCacheTtlMs,
    promptConfig: withAssistantPrefillOverride(admitted.promptConfig, model.supportsAssistantPrefill)
  };
}
function withAssistantPrefillOverride(promptConfig, supportsAssistantPrefill) {
  if (supportsAssistantPrefill === void 0) {
    return promptConfig;
  }
  return {
    ...(promptConfig ?? PINNED_PROMPT_CONFIG),
    supportsAssistantMessagePrefill: supportsAssistantPrefill
  };
}
var PINNED_PROMPT_CONFIG;
var init_private_inference_model = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-model.js"() {
    "use strict";

    PINNED_PROMPT_CONFIG = {
      loopNudge: void 0,
      progressReminderThreshold: void 0,
      longReasoningReminder: void 0,
      effortLevel: void 0,
      supportsAssistantMessagePrefill: true,
      enableLineNumbers: true,
      useSparseReadLineNumbers: false,
      postToolReminders: []
    };
  }
});
var REASONING_PARAMETER_ID;
var init_private_inference_picker_catalog = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-picker-catalog.js"() {
    "use strict";

    init_private_inference_context();
    REASONING_PARAMETER_ID = "reasoning";
  }
});
function subagentRowIds(catalog, parentRow, turnedOffModelIds) {
  const turnedOff = new Set(turnedOffModelIds);
  return new Set(catalog.models.filter(row => row.id === parentRow.id || !turnedOff.has(row.id)).map(row => row.id));
}
function privateInferenceSubagentModelDecision(catalog, parentRow, requestedOverrides, turnedOffModelIds) {
  const models = new Map();
  for (const rowId of subagentRowIds(catalog, parentRow, turnedOffModelIds)) {
    models.set(rowId, {
      slug: rowId,
      advertised: true,
      valid: true,
      blocked: false,
      requiresMaxMode: false,
      representativeCostDollars: 0
    });
  }
  return {
    kind: "config",
    config: {
      forcePolicy: SubagentModelForcePolicy.None,
      forceModelId: void 0,
      parentMaxMode: false,
      parentRequestedModelName: parentRow.id,
      models,
      aliasToSlug: new Map(),
      overrides: resolvePerTypeOverrides(requestedOverrides, models)
    }
  };
}
function privateInferenceCustomSubagentModelResolver(catalog, parentRow, turnedOffModelIds) {
  const rowIds = new Set(catalog.models.map(row => row.id));
  const childRowIds = subagentRowIds(catalog, parentRow, turnedOffModelIds);
  const resolvePin = requested => {
    if (childRowIds.has(requested)) {
      return requested;
    }
    return rowIds.has(requested) ? parentRow.id : void 0;
  };
  return async requestedModels => {
    const resolved = new Map();
    for (const requested of requestedModels) {
      resolved.set(requested, resolvePin(requested));
    }
    return resolved;
  };
}
function resolvePerTypeOverrides(requestedOverrides, models) {
  const resolved = {};
  for (const override of requestedOverrides) {
    const subagentType = getConfigurableBuiltinSubagentModelType(override.subagentType);
    if (subagentType === void 0) {
      continue;
    }
    const selection = override.selection;
    if ((selection.case === "disabled" || selection.case === "inherit") && selection.value === true) {
      resolved[subagentType] = {
        type: selection.case
      };
    } else if (selection.case === "model" && models.has(selection.value.modelId)) {
      resolved[subagentType] = {
        type: "model",
        modelId: selection.value.modelId
      };
    }
  }
  const explore = getConfigurableBuiltinSubagentModelType("explore");
  if (explore !== void 0) {
    resolved[explore] ??= {
      type: "inherit"
    };
  }
  return resolved;
}
var init_private_inference_subagent_models = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-subagent-models.js"() {
    "use strict";

    init_dist33();
  }
});
function privateInferenceTurnContext(fields) {
  return {
    actionCase: void 0,
    turnModeName: void 0,
    ...fields
  };
}
function createPrivateInferencePromptSessionFactory(provider, catalog, admitUsage, promptQualityCaptures) {
  return async input => {
    const catalogModel = selectPrivateInferenceModel(catalog, input.requestedModel);
    const model = withRequestedContextWindow(catalogModel, input.requestedModel);
    rejectImagesUnlessVision(model, input.action);
    const modelParameters = resolvePrivateInferenceModelParameters(model, input.requestedModel);
    const admission = await admitUsage({
      modelId: model.providerModelId,
      promptModel: model.cursorModelId === void 0 ? void 0 : {
        modelId: model.cursorModelId,
        parameters: modelParameters
      },
      conversationId: input.runOptions.conversationId,
      attemptRequestId: input.attemptRequestId,
      originalRequestId: input.originalRequestId,
      signal: input.signal
    });
    const turnedOffModelIds = input.runOptions.privateInferenceTurnedOffModelIds ?? [];
    try {
      const resolvedModelMetadata = admission.resolvedModelMetadata === void 0 ? void 0 : {
        ...createPrivateInferenceModelMetadata(model, admission.resolvedModelMetadata),
        subagentModelConfig: privateInferenceSubagentModelDecision(catalog, model, input.runOptions.subagentModelOverrides ?? [], turnedOffModelIds)
      };
      const session = await provider({
        model,
        modelParameters,
        attemptRequestId: input.attemptRequestId,
        originalRequestId: input.originalRequestId,
        attempt: input.attempt,
        signal: input.signal,
        onUsage: admission.onUsage,
        onGatewayRequest: input.runOptions.onGatewayRequest,
        promptMiddleware: createLocalLoopPromptMiddleware(resolvedModelMetadata?.promptConfig)
      });
      const captured = promptQualityCaptures === void 0 ? session : promptQualityCaptures.wrapAttemptSession(input, session, model.providerModelId);
      const result = {
        promptSession: captured.promptSession,
        promptToolSession: captured.promptToolSession,
        attempt: {
          resolvedModel: input.requestedModel,
          supportsSelfSummary: false,
          routedModelDisplayName: void 0,
          resolvedModelMetadata,
          resolveCustomSubagentModels: privateInferenceCustomSubagentModelResolver(catalog, model, turnedOffModelIds),
          nonFileRules: [],
          finish: admission.finish
        }
      };
      return result;
    } catch (error3) {
      admission.finish();
      throw error3;
    }
  };
}
function selectPrivateInferenceModel(catalog, requestedModel) {
  const exact = catalog.models.find(row => row.id === requestedModel.modelId);
  if (exact !== void 0) {
    return exact;
  }
  throw new LocalLoopIneligibleTurnError("private-inference-model-not-in-catalog", privateInferenceTurnContext({
    modelId: requestedModel.modelId || void 0,
    catalogModelIds: catalog.models.map(row => row.id)
  }));
}
function rejectImagesUnlessVision(model, action) {
  if (model.vision) {
    return;
  }
  const imageCount = action.action.case === "userMessageAction" ? action.action.value.userMessage?.selectedContext?.selectedImages.length ?? 0 : 0;
  if (imageCount === 0) {
    return;
  }
  throw new LocalLoopIneligibleTurnError("private-inference-vision-not-supported", privateInferenceTurnContext({
    modelId: model.id,
    imageCount
  }));
}
function resolvePrivateInferenceModelParameters(model, requestedModel) {
  const requestedReasoning = requestedModel.parameters.find(parameter => REASONING_PARAMETER_IDS.includes(parameter.id) && parameter.value !== "")?.value;
  const effort = model.effort;
  if (effort === void 0) {
    return [];
  }
  const tierId = requestedReasoning ?? effort.default;
  const tier = effort.tiers.find(candidate => candidate.id === tierId);
  if (tier === void 0) {
    throw new LocalLoopIneligibleTurnError("private-inference-reasoning-not-supported", privateInferenceTurnContext({
      modelId: model.id,
      reasoning: {
        requested: tierId,
        supported: effort.tiers.map(candidate => candidate.id)
      }
    }));
  }
  return [{
    id: REASONING_PARAMETER_ID,
    value: tier.value
  }];
}
function withRequestedContextWindow(model, requestedModel) {
  const requested = requestedModel.parameters.find(parameter => parameter.id === PRIVATE_INFERENCE_CONTEXT_PARAMETER_ID && parameter.value !== "")?.value;
  const choice = resolvePrivateInferenceContextWindowChoice(model);
  const supported2 = [choice.defaultTokens, choice.longTokens].filter(tokens => tokens !== void 0);
  const selected = requested === void 0 ? choice.defaultTokens : supported2.find(tokens => String(tokens) === requested);
  if (selected === void 0) {
    if (choice.longTokens === void 0) {
      return model;
    }
    throw new LocalLoopIneligibleTurnError("private-inference-context-not-supported", privateInferenceTurnContext({
      modelId: model.id,
      contextWindow: {
        requested: requested ?? "",
        supported: supported2
      }
    }));
  }
  return selected === model.contextWindowTokens ? model : {
    ...model,
    contextWindowTokens: selected
  };
}
function createUnconfiguredPrivateInferenceSessionFactory(detail) {
  return input => {
    throw new NonRetriableError("Private inference is not configured", {
      requestId: input.attemptRequestId,
      displayInfo: {
        title: "Private inference not configured",
        detail,
        isRetryable: false
      }
    });
  };
}
var REASONING_PARAMETER_IDS;
var init_private_inference_session = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-session.js"() {
    "use strict";

    init_dist9();
    init_local_loop_ineligible_turn_error();
    init_managed_inference_session();
    init_private_inference_context();
    init_private_inference_model();
    init_private_inference_picker_catalog();
    init_private_inference_subagent_models();
    REASONING_PARAMETER_IDS = [REASONING_PARAMETER_ID, "effort", "thought_level"];
  }
});
function resolvePrivateInferenceCatalog(catalog, probes) {
  if (catalog.models.length === 0) {
    fail("catalog lists no models; at least one model is required");
  }
  const seen = new Set();
  for (const model of catalog.models) {
    if (model.id === RESERVED_MODEL_ID) {
      fail(`model id "${RESERVED_MODEL_ID}" is reserved for Cursor's Auto router; rename the [model.${RESERVED_MODEL_ID}] table ([models] default = "<key>" names the default model)`);
    }
    if (seen.has(model.id)) {
      fail(`catalog lists model "${model.id}" more than once`);
    }
    seen.add(model.id);
  }
  if (!seen.has(catalog.defaultModelId)) {
    fail(`defaultModelId "${catalog.defaultModelId}" is not one of the catalog models (${[...seen].join(", ")})`);
  }
  return {
    models: catalog.models.map(model => resolvePrivateInferenceModel(model, probes.get(model.id))),
    defaultModelId: catalog.defaultModelId
  };
}
var RESERVED_MODEL_ID;
var init_private_inference_catalog = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-catalog.js"() {
    "use strict";

    init_private_inference_config();
    RESERVED_MODEL_ID = "default";
  }
});
function getLocalApiKeyHelper(config2) {
  const cacheKey2 = localApiKeyHelperCacheKey(config2);
  const existing = sharedHelpers.get(cacheKey2);
  if (existing !== void 0) {
    return existing;
  }
  const helper = createLocalApiKeyHelper(config2);
  sharedHelpers.set(cacheKey2, helper);
  return helper;
}
function localApiKeyHelperCacheKey(config2) {
  return JSON.stringify([config2.command, config2.args ?? null, config2.tokenTtlMs ?? null, config2.timeoutMs ?? null]);
}
function runContextFor(previous) {
  if (previous === void 0) {
    return {};
  }
  const prior = {
    token: previous.value,
    expiresAtMs: previous.expiresAtMs,
    ...(previous.refreshToken === void 0 ? {} : {
      refreshToken: previous.refreshToken
    })
  };
  return {
    previous: prior
  };
}
function createLocalApiKeyHelper(config2, options2 = {}) {
  const now2 = options2.now ?? Date.now;
  const runHelper = options2.runHelper ?? runLocalApiKeyHelper;
  let cached2;
  let inFlight;
  let generation = 0;
  const mint = previous => {
    if (inFlight !== void 0) {
      return inFlight;
    }
    const startedIn = generation;
    const context2 = runContextFor(previous);
    const run = runHelper(config2, context2).then(stdout => {
      const parsed = parseLocalApiKeyHelperOutput({
        stdout,
        command: config2.command
      });
      const mintedAtMs = now2();
      const next = {
        value: parsed.token,
        ...(parsed.refreshToken === void 0 ? {} : {
          refreshToken: parsed.refreshToken
        }),
        mintedAtMs,
        expiresAtMs: mintedAtMs + resolveTokenLifetimeMs(parsed, config2, mintedAtMs)
      };
      if (startedIn === generation) {
        cached2 = next;
      }
      return next;
    }).catch(error3 => {
      throw toLocalApiKeyHelperError(error3, config2.command);
    }).finally(() => {
      if (inFlight === run) {
        inFlight = void 0;
      }
    });
    inFlight = run;
    return run;
  };
  const isFresh = (entry, at2) => {
    const lifetime = entry.expiresAtMs - entry.mintedAtMs;
    const margin = Math.min(EARLY_REFRESH_MS, Math.floor(lifetime / 2));
    return at2 < entry.expiresAtMs - margin;
  };
  return {
    async getApiKey() {
      const current = cached2;
      if (current !== void 0 && isFresh(current, now2())) {
        return current.value;
      }
      return (await mint(current)).value;
    },
    invalidate() {
      generation += 1;
      cached2 = void 0;
      inFlight = void 0;
    },
    async refreshAfterRejection(rejectedToken) {
      const current = cached2;
      if (current === void 0) {
        return (await mint(void 0)).value;
      }
      if (current.value !== rejectedToken) {
        return current.value;
      }
      if (now2() - current.mintedAtMs < REJECTION_REMINT_MIN_AGE_MS) {
        return void 0;
      }
      return (await mint(current)).value;
    }
  };
}
function parseLocalApiKeyHelperOutput(run) {
  const {
    stdout,
    command
  } = run;
  const trimmed = stdout.trim();
  if (!trimmed) {
    throw new LocalApiKeyHelperError(`apiKeyHelper produced empty stdout: ${command}`);
  }
  if (!trimmed.startsWith("{")) {
    return {
      token: trimmed
    };
  }
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new LocalApiKeyHelperError(`apiKeyHelper printed JSON that does not parse: ${command}`);
  }
  const fields = helperJsonFieldsOf(parsed);
  const accessToken = fields.access_token;
  if (accessToken === void 0) {
    throw new LocalApiKeyHelperError(`apiKeyHelper printed JSON without a string access_token: ${command}`);
  }
  const expiresIn = fields.expires_in;
  const refreshToken = fields.refresh_token;
  return {
    token: accessToken,
    ...(expiresIn !== void 0 && expiresIn > 0 ? {
      expiresInMs: Math.floor(expiresIn * 1e3)
    } : {}),
    ...(refreshToken === void 0 ? {} : {
      refreshToken
    })
  };
}
function resolveTokenLifetimeMs(parsed, config2, nowMs) {
  if (parsed.expiresInMs !== void 0) {
    return parsed.expiresInMs;
  }
  if (config2.tokenTtlMs !== void 0) {
    return config2.tokenTtlMs;
  }
  const jwtExpiresAtMs = jwtExpiryMs(parsed.token);
  if (jwtExpiresAtMs !== void 0 && jwtExpiresAtMs > nowMs) {
    return jwtExpiresAtMs - nowMs;
  }
  return DEFAULT_LOCAL_API_KEY_HELPER_TTL_MS;
}
function jwtExpiryMs(token) {
  const parts = token.split(".");
  if (parts.length !== 3 || parts[1] === void 0) {
    return void 0;
  }
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    const exp = jwtPayloadOf(payload).exp;
    return exp === void 0 ? void 0 : exp * 1e3;
  } catch {
    return void 0;
  }
}
function authorizeRequestInit(init, apiKey) {
  const headers = new Headers(init?.headers);
  headers.set("X-Api-Key", apiKey);
  headers.set("Authorization", `Bearer ${apiKey}`);
  return {
    ...init,
    headers
  };
}
async function runLocalApiKeyHelper(config2, context2 = {}) {
  const command = config2.command.trim();
  if (!command) {
    throw new LocalApiKeyHelperError("apiKeyHelper command must not be empty");
  }
  const timeoutMs = config2.timeoutMs ?? DEFAULT_LOCAL_API_KEY_HELPER_TIMEOUT_MS;
  const spawnArgs = await resolveSpawnArgs(command, config2.args);
  const env = helperEnvironment(context2);
  return await new Promise((resolve31, reject2) => {
    const child = (0, import_node_child_process18.spawn)(spawnArgs.file, spawnArgs.args, {
      stdio: ["ignore", "pipe", "pipe"],
      env,
      timeout: timeoutMs,
      killSignal: "SIGKILL"
    });
    const stdoutChunks = [];
    const stderrChunks = [];
    let settled = false;
    const settle2 = outcome => {
      if (settled) {
        return;
      }
      settled = true;
      outcome();
    };
    child.stdout.on("data", chunk => {
      stdoutChunks.push(Buffer.from(chunk));
    });
    child.stderr.on("data", chunk => {
      stderrChunks.push(Buffer.from(chunk));
    });
    child.on("error", error3 => {
      settle2(() => reject2(new LocalApiKeyHelperError("apiKeyHelper failed to start", {
        cause: error3
      })));
    });
    child.on("exit", () => {
      if (!child.killed) {
        return;
      }
      child.stdout.destroy();
      child.stderr.destroy();
      child.unref();
      settle2(() => reject2(new LocalApiKeyHelperError(`apiKeyHelper timed out after ${Math.round(timeoutMs / 1e3)}s: ${command}`)));
    });
    child.on("close", (code, signal) => {
      settle2(() => {
        const stdout = Buffer.concat(stdoutChunks).toString("utf8");
        if (code === 0) {
          resolve31(stdout);
          return;
        }
        const stderr = Buffer.concat(stderrChunks).toString("utf8");
        reject2(new LocalApiKeyHelperError(`apiKeyHelper exited unsuccessfully: ${describeExit(code, signal)}${formatRedactedStderr(stderr)}`));
      });
    });
  });
}
async function resolveSpawnArgs(command, args) {
  if (args !== void 0) {
    return {
      file: command,
      args: [...args]
    };
  }
  if (process.platform === "win32") {
    throw new LocalApiKeyHelperError(`apiKeyHelper on Windows needs \`args\` (the helper is spawned directly, there is no /bin/sh): ${command}`);
  }
  try {
    await (0, import_promises53.access)(command, import_node_fs39.constants.R_OK);
  } catch (error3) {
    throw new LocalApiKeyHelperError(`apiKeyHelper script is not readable: ${command}`, {
      cause: error3
    });
  }
  return {
    file: "/bin/sh",
    args: [command]
  };
}
function helperEnvironment(context2) {
  const env = {
    ...process.env
  };
  delete env.GROK_AUTH_EXPIRED;
  delete env.GROK_AUTH_PROVIDER_ACCESS_TOKEN;
  delete env.GROK_AUTH_PROVIDER_EXPIRES_AT;
  delete env.GROK_AUTH_PROVIDER_REFRESH_TOKEN;
  const previous = context2.previous;
  if (previous !== void 0) {
    env.GROK_AUTH_EXPIRED = "1";
    env.GROK_AUTH_PROVIDER_ACCESS_TOKEN = previous.token;
    env.GROK_AUTH_PROVIDER_EXPIRES_AT = String(Math.floor(previous.expiresAtMs / 1e3));
    if (previous.refreshToken !== void 0) {
      env.GROK_AUTH_PROVIDER_REFRESH_TOKEN = previous.refreshToken;
    }
  }
  return env;
}
function helperJsonFieldsOf(value) {
  const result = helperJsonSchema.safeParse(value);
  return result.success ? result.data : {};
}
function jwtPayloadOf(value) {
  const result = jwtPayloadSchema.safeParse(value);
  return result.success ? result.data : {};
}
function toLocalApiKeyHelperError(error3, command) {
  if (error3 instanceof LocalApiKeyHelperError) {
    return error3;
  }
  const message = errorMessage(error3);
  return new LocalApiKeyHelperError(`apiKeyHelper failed: ${command}: ${redactPotentialSecrets(message)}`, {
    cause: error3 instanceof Error ? error3 : void 0
  });
}
var import_node_child_process18, import_node_fs39, import_promises53, DEFAULT_LOCAL_API_KEY_HELPER_TTL_MS, DEFAULT_LOCAL_API_KEY_HELPER_TIMEOUT_MS, EARLY_REFRESH_MS, REJECTION_REMINT_MIN_AGE_MS, LocalApiKeyHelperError, sharedHelpers, nonEmptyString2, finiteNumber2, helperJsonSchema, jwtPayloadSchema;
var init_api_key_helper = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/api-key-helper.js"() {
    "use strict";

    import_node_child_process18 = require("node:child_process");
    import_node_fs39 = require("node:fs");
    import_promises53 = require("node:fs/promises");
    init_zod();
    init_error_message();
    init_helper_subprocess_output();
    DEFAULT_LOCAL_API_KEY_HELPER_TTL_MS = 20 * 60 * 1e3;
    DEFAULT_LOCAL_API_KEY_HELPER_TIMEOUT_MS = 3e4;
    EARLY_REFRESH_MS = 6e4;
    REJECTION_REMINT_MIN_AGE_MS = 3e4;
    LocalApiKeyHelperError = class extends Error {
      constructor() {
        super(...arguments);
        this.name = "LocalApiKeyHelperError";
      }
    };
    sharedHelpers = new Map();
    nonEmptyString2 = external_exports.string().transform(value => value.trim()).refine(value => value.length > 0).optional().catch(void 0);
    finiteNumber2 = external_exports.number().finite().optional().catch(void 0);
    helperJsonSchema = external_exports.object({
      access_token: nonEmptyString2,
      expires_in: finiteNumber2,
      refresh_token: nonEmptyString2
    });
    jwtPayloadSchema = external_exports.object({
      exp: finiteNumber2
    });
  }
});
function isCredentialRejectionStatus(status) {
  return status === 401 || status === 403;
}
function createHelperAuthorizedFetch(baseFetch, helper) {
  return async (input, init) => {
    const token = await helper.getApiKey();
    const response = await baseFetch(input, authorizeRequestInit(init, token));
    if (!isCredentialRejectionStatus(response.status) || !isReplayableBody(init?.body)) {
      return response;
    }
    const fresh = await helper.refreshAfterRejection(token);
    if (fresh === void 0 || fresh === token) {
      return response;
    }
    void response.body?.cancel().catch(cause => {
      void cause;
    });
    return baseFetch(input, authorizeRequestInit(init, fresh));
  };
}
function isReplayableBody(body) {
  return typeof ReadableStream === "undefined" || !(body instanceof ReadableStream);
}
var init_helper_authorized_fetch = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/helper-authorized-fetch.js"() {
    "use strict";

    init_api_key_helper();
  }
});
function parseModelCatalogEntry(value) {
  if (!isRecord2(value) || typeof value.id !== "string") {
    return void 0;
  }
  const apiTypes = parseStringArray(value.api_types);
  const capabilities = normalizeCapabilities(parseCapabilities(value.capabilities), isFiniteNumber(value.context_length) ? value.context_length : void 0);
  const longContextThresholdTokens = parseLongContextThresholdTokens(value.cost) ?? parseLongContextThresholdTokens(isRecord2(value.capabilities) ? value.capabilities.cost : void 0);
  return {
    id: value.id,
    ...(apiTypes !== void 0 ? {
      api_types: apiTypes
    } : {}),
    ...(capabilities !== void 0 ? {
      capabilities
    } : {}),
    ...(longContextThresholdTokens !== void 0 ? {
      long_context_threshold_tokens: longContextThresholdTokens
    } : {})
  };
}
function extractModelCatalogEntries(body) {
  return extractRawModelCatalogData(body).flatMap(item => {
    const parsed = parseModelCatalogEntry(item);
    return parsed !== void 0 ? [parsed] : [];
  });
}
function parseModelCatalogResponse(body) {
  return isRecord2(body) && Array.isArray(body.data) ? body.data : void 0;
}
function extractRawModelCatalogData(body) {
  if (isRecord2(body) && Array.isArray(body.data)) {
    return body.data;
  }
  if (Array.isArray(body)) {
    return body;
  }
  return [];
}
function catalogAdvertisesExtendedCapabilities(body) {
  return extractRawModelCatalogData(body).some(entry => extendedCapabilityEntrySchema.safeParse(entry).success);
}
function parseStringArray(value) {
  if (!Array.isArray(value)) {
    return void 0;
  }
  return value.filter(item => typeof item === "string");
}
function parseCapabilities(value) {
  if (!isRecord2(value)) {
    return void 0;
  }
  const reasoningEffort = parseStringArray(value.reasoning_effort);
  return {
    ...(isFiniteNumber(value.context_length) ? {
      context_length: value.context_length
    } : {}),
    ...(isFiniteNumber(value.max_output_tokens) ? {
      max_output_tokens: value.max_output_tokens
    } : {}),
    ...(typeof value.supports_vision === "boolean" ? {
      supports_vision: value.supports_vision
    } : {}),
    ...(reasoningEffort !== void 0 ? {
      reasoning_effort: reasoningEffort
    } : {})
  };
}
function normalizeCapabilities(capabilities, topLevelContextLength) {
  if (capabilities?.context_length !== void 0 || topLevelContextLength === void 0) {
    return capabilities;
  }
  return {
    ...capabilities,
    context_length: topLevelContextLength
  };
}
function parseLongContextThresholdTokens(cost) {
  const tiers = Array.isArray(cost) ? cost : [cost];
  for (const tier of tiers) {
    if (!isRecord2(tier) || !isRecord2(tier.long_context)) {
      continue;
    }
    const threshold = tier.long_context.threshold_tokens;
    if (isFiniteNumber(threshold) && threshold > 0) {
      return Math.floor(threshold);
    }
  }
  return void 0;
}
function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
var ROUTABLE_API_TYPES, costShapeSchema, extendedCapabilityEntrySchema;
var init_model_catalog = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/model-catalog.js"() {
    "use strict";

    init_zod();
    init_unknown_value();
    ROUTABLE_API_TYPES = new Set(["chat_completions", "responses", "openai_chat", "openai_responses"]);
    costShapeSchema = external_exports.union([external_exports.record(external_exports.unknown()), external_exports.array(external_exports.record(external_exports.unknown()))]);
    extendedCapabilityEntrySchema = external_exports.object({
      api_types: external_exports.array(external_exports.string().min(1)).min(1).refine(types3 => types3.some(type2 => ROUTABLE_API_TYPES.has(type2))),
      capabilities: external_exports.object({
        context_length: external_exports.number().finite().positive().optional(),
        max_output_tokens: external_exports.number().finite().positive().optional(),
        output_modalities: external_exports.array(external_exports.string()).optional(),
        input_modalities: external_exports.array(external_exports.string()).optional(),
        supports_tool_use: external_exports.boolean().optional(),
        supports_streaming: external_exports.boolean().optional(),
        supports_reasoning: external_exports.boolean().optional(),
        supports_vision: external_exports.boolean().optional(),
        reasoning_effort: external_exports.array(external_exports.string()).optional(),
        cost: costShapeSchema.optional()
      }).optional(),
      cost: costShapeSchema.optional()
    });
  }
});
function findProviderModelIdForCatalogModel(catalogModelId, providerModels) {
  const trimmedCatalogModelId = catalogModelId.trim();
  if (!trimmedCatalogModelId || providerModels.length === 0) {
    return void 0;
  }
  const exactEntry = findModelEntryById(providerModels, trimmedCatalogModelId);
  if (exactEntry !== void 0) {
    return trimmedCatalogModelId;
  }
  for (const aliasModelId of explicitAliasModelIds(trimmedCatalogModelId)) {
    if (findModelEntryById(providerModels, aliasModelId) !== void 0) {
      return aliasModelId;
    }
  }
  return findSingleSafeFuzzyModelId(providerModels, trimmedCatalogModelId);
}
function findModelEntryById(items, modelId) {
  for (const item of items) {
    if (item.id === modelId) {
      return item;
    }
  }
  return void 0;
}
function explicitAliasModelIds(modelId) {
  switch (modelId) {
    case "composer-2":
      return ["grok-composer-2"];
    case "composer-2.5":
      return ["grok-composer-2.5"];
    default:
      return [];
  }
}
function findSingleSafeFuzzyModelId(items, requestedModelId) {
  const namespacedExactCandidates = collectFuzzyModelIds(items, requestedModelId, isNamespacedExactModelIdMatch);
  if (namespacedExactCandidates.length > 0) {
    return singleModelIdCandidate(namespacedExactCandidates);
  }
  const safeSuffixCandidates = collectFuzzyModelIds(items, requestedModelId, isSafeSuffixedModelIdMatch);
  return singleModelIdCandidate(safeSuffixCandidates);
}
function collectFuzzyModelIds(items, requestedModelId, isMatch) {
  const candidates = [];
  for (const item of items) {
    if (!isMatch(requestedModelId, item.id)) {
      continue;
    }
    candidates.push(item.id);
  }
  return candidates;
}
function singleModelIdCandidate(candidates) {
  if (candidates.length !== 1) {
    return void 0;
  }
  return candidates[0];
}
function isNamespacedExactModelIdMatch(requestedModelId, providerModelId) {
  if (providerModelId === requestedModelId) {
    return false;
  }
  const requestedTail = modelIdTail(requestedModelId);
  const providerTail = modelIdTail(providerModelId);
  return providerTail === requestedTail;
}
function isSafeSuffixedModelIdMatch(requestedModelId, providerModelId) {
  const requestedTail = modelIdTail(requestedModelId);
  const providerTail = modelIdTail(providerModelId);
  const suffix = providerTail.slice(requestedTail.length + 1);
  return providerTail.startsWith(`${requestedTail}-`) && isSafeFuzzyModelSuffix(suffix);
}