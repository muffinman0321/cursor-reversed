function subagentModelConfigFromWire(metadata, resolvedModelId, ctx = createContext()) {
  const wire = metadata.subagentModelConfig;
  if (wire === void 0) {
    return void 0;
  }
  if (wire.taskToolOmitted) {
    return {
      kind: "omit-task-tool"
    };
  }
  const forcePolicy = KNOWN_FORCE_POLICIES.find(known => known === wire.forcePolicy);
  if (forcePolicy === void 0) {
    logger143.warn(ctx, "run_ready subagent_model_config carries a force policy this build does not know; the Task props keep the parent-model pin", {
      forcePolicy: wire.forcePolicy,
      resolvedModelId
    });
    return void 0;
  }
  const forceModelId = wire.forceModelId === "" ? void 0 : wire.forceModelId;
  if (forcePolicy !== SubagentModelForcePolicy.None && forceModelId === void 0) {
    logger143.warn(ctx, "run_ready subagent_model_config forces a policy without its forced slug; the Task props keep the parent-model pin", {
      forcePolicy,
      resolvedModelId
    });
    return void 0;
  }
  return {
    kind: "config",
    config: {
      forcePolicy,
      forceModelId,
      parentMaxMode: wire.parentMaxMode,
      parentRequestedModelName: wire.parentRequestedModelName === "" ? void 0 : wire.parentRequestedModelName,
      models: modelsFromWire(wire),
      aliasToSlug: aliasesFromWire(wire),
      overrides: overridesFromWire(wire, resolvedModelId, ctx)
    }
  };
}
function modelsFromWire(wire) {
  const models = new Map();
  for (const entry of wire.models) {
    models.set(entry.slug, {
      slug: entry.slug,
      advertised: entry.advertised,
      valid: entry.valid,
      blocked: entry.blocked,
      requiresMaxMode: entry.requiresMaxMode,
      representativeCostDollars: entry.representativeCostDollars
    });
  }
  return models;
}
function aliasesFromWire(wire) {
  const aliasToSlug = new Map();
  for (const entry of wire.models) {
    for (const alias of entry.legacyAliases) {
      aliasToSlug.set(alias, entry.slug);
    }
  }
  return aliasToSlug;
}
function overridesFromWire(wire, resolvedModelId, ctx) {
  const overrides = {};
  for (const entry of wire.overrides) {
    const kind = KNOWN_OVERRIDE_KINDS.find(known => known === entry.kind);
    if (kind === void 0) {
      logger143.warn(ctx, "run_ready subagent_model_config carries an override kind this build does not know; ignoring that override", {
        subagentType: entry.subagentType,
        kind: entry.kind,
        resolvedModelId
      });
      continue;
    }
    if (kind === "model") {
      if (entry.modelId === void 0 || entry.modelId === "") {
        continue;
      }
      overrides[entry.subagentType] = {
        type: "model",
        modelId: entry.modelId
      };
    } else {
      overrides[entry.subagentType] = {
        type: kind
      };
    }
  }
  return overrides;
}
function subagentModelsFromConfig(config2) {
  const modelsBySlug = new Map();
  for (const entry of config2.models.values()) {
    if (entry.advertised) {
      modelsBySlug.set(entry.slug, {
        slug: entry.slug
      });
    }
  }
  return {
    modelsBySlug,
    normalizeSlugAlias: slug => config2.aliasToSlug.get(slug) ?? slug
  };
}
var logger143, KNOWN_FORCE_POLICIES, KNOWN_OVERRIDE_KINDS;
var init_managed_local_subagent_model_config = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-subagent-model-config.js"() {
    "use strict";

    init_dist33();
    init_dist();
    logger143 = createLogger("@anysphere/agent-host:managed-local-subagent-model-config");
    KNOWN_FORCE_POLICIES = Object.values(SubagentModelForcePolicy);
    KNOWN_OVERRIDE_KINDS = ["disabled", "inherit", "model"];
  }
});
function selfIdentityName(metadata) {
  return metadata.nameWeTellTheModelToCallItself ?? "Cursor";
}
function postToolReminders(metadata) {
  return metadata.promptConfig === void 0 ? void 0 : createPostToolReminders(metadata.promptConfig.postToolReminders);
}
function resolvedModelMetadataFromWire(metadata, resolvedModelId, ctx = createContext()) {
  if (metadata === void 0) {
    return void 0;
  }
  const hasEvaluatedFlags = Object.keys(metadata.featureFlags).length > 0;
  if (!hasEvaluatedFlags) {
    logger144.warn(ctx, "run_ready carried no evaluated feature flags; the config paths keep their pinned fallback flags and the all-static tool layout", {
      resolvedModelId
    });
  }
  return {
    promptModelInfo: promptModelInfoFromWire(metadata, resolvedModelId),
    nameWeTellTheModelToCallItself: metadata.selfIdentityName === "" ? void 0 : metadata.selfIdentityName,
    useDsv3Harness: metadata.useDsv3Harness,
    dsv3IsThinking: metadata.dsv3IsThinking,
    agentTokenLimit: metadata.agentTokenLimit,
    estimatedCacheTtlMs: metadata.estimatedCacheTtlMs,
    persona: KNOWN_PERSONAS.find(known => known === metadata.persona),
    featureFlags: hasEvaluatedFlags ? featureFlagsFromWire(metadata, resolvedModelId, ctx) : void 0,
    promptConfig: hasEvaluatedFlags ? promptConfigFromWire(metadata, resolvedModelId, ctx) : void 0,
    modeConfig: modeConfigFromWire(metadata),
    askQuestionConfig: askQuestionConfigFromWire(metadata),
    subagentModelConfig: subagentModelConfigFromWire(metadata, resolvedModelId, ctx),
    enableSemanticSearch: metadata.enableSemanticSearch,
    smartModeClassifier: smartModeClassifierFromWire(metadata)
  };
}
function smartModeClassifierFromWire(metadata) {
  if (metadata.smartModeClassifierMode === void 0) {
    return void 0;
  }
  return {
    mode: metadata.smartModeClassifierMode,
    shadowMode: metadata.smartModeClassifierShadowMode ?? false
  };
}
function promptConfigFromWire(metadata, resolvedModelId, ctx) {
  const longReasoningReminder = metadata.longReasoningReminder;
  const longReasoningReminderArm = parseLongReasoningReminderArm(longReasoningReminder?.arm);
  return {
    loopNudge: metadata.loopNudge === void 0 ? void 0 : {
      minRepetitions: metadata.loopNudge.minRepetitions,
      minMessageLength: metadata.loopNudge.minMessageLength,
      injectReminder: metadata.loopNudge.injectReminder
    },
    progressReminderThreshold: metadata.progressReminderThreshold,
    longReasoningReminder: longReasoningReminder === void 0 || longReasoningReminderArm === void 0 || longReasoningReminder.thresholdTokens <= 0 || longReasoningReminder.reminderText.length === 0 ? void 0 : {
      arm: longReasoningReminderArm,
      enabled: longReasoningReminder.enabled,
      thresholdTokens: longReasoningReminder.thresholdTokens,
      delayCalls: longReasoningReminder.delayCalls,
      reminderText: longReasoningReminder.reminderText
    },
    effortLevel: metadata.effortLevel,
    supportsAssistantMessagePrefill: metadata.supportsAssistantMessagePrefill,
    enableLineNumbers: metadata.enableLineNumbers,
    useSparseReadLineNumbers: metadata.useSparseReadLineNumbers,
    postToolReminders: postToolRemindersFromWire(metadata, resolvedModelId, ctx)
  };
}
function parseLongReasoningReminderArm(value) {
  switch (value) {
    case "control":
    case "reminder_1000":
    case "reminder_2000":
      return value;
    default:
      return void 0;
  }
}
function postToolRemindersFromWire(metadata, resolvedModelId, ctx) {
  const rows = [];
  for (const wire of metadata.postToolReminders) {
    const result = postToolReminderRowFromWire({
      id: wire.id,
      intervalToolCalls: wire.intervalToolCalls
    });
    if (result.ok) {
      rows.push(result.row);
      continue;
    }
    logger144.warn(ctx, result.rejection.kind === "unknown-id" ? "run_ready post-tool reminder names a reminder this build does not know; leaving it uninstalled" : "run_ready post-tool reminder carries no usable interval; leaving it uninstalled", {
      reminderId: wire.id,
      intervalToolCalls: wire.intervalToolCalls,
      resolvedModelId
    });
  }
  return rows;
}
function featureFlagsFromWire(metadata, resolvedModelId, ctx) {
  const wire = new Map();
  for (const [key, flagValue] of Object.entries(metadata.featureFlags)) {
    switch (flagValue.value.case) {
      case "boolValue":
      case "numberValue":
      case "stringValue":
        wire.set(key, flagValue.value.value);
        break;
      default:
        break;
    }
  }
  const flags = featureFlagConfigFromWire(wire, {
    onUnrecognizedValue: entry => {
      logger144.warn(ctx, "run_ready feature flag value is not one this build knows; leaving the flag unset", {
        flag: entry.key,
        value: entry.value,
        knownValues: entry.knownValues,
        resolvedModelId
      });
    }
  });
  if (!wire.has("dynamicToolProfile")) {
    logger144.warn(ctx, "run_ready feature flags carry no dynamicToolProfile; the tool layout stays all-static", {
      resolvedModelId
    });
  }
  return flags;
}
function promptModelInfoFromWire(metadata, modelName) {
  const vendor = metadata.vendor === "gemini" ? "google" : KNOWN_VENDORS.find(known => known === metadata.vendor);
  const promptVersion = KNOWN_PROMPT_VERSIONS.find(known => known === metadata.promptVersion);
  if (vendor === void 0 || promptVersion === void 0) {
    return void 0;
  }
  const reasoningEffort = KNOWN_REASONING_EFFORTS.find(known => known === metadata.reasoningEffort);
  return {
    vendor,
    modelName,
    promptVersion,
    isSonnet45: metadata.isSonnet45,
    isGemini3: metadata.isGemini3,
    isGpt51: metadata.isGpt51,
    isGpt52: metadata.isGpt52,
    isGpt5: metadata.isGpt5,
    isGpt55: metadata.isGpt55,
    isGpt56: metadata.isGpt56,
    isSonnet4: metadata.isSonnet4,
    isCodexFamily: metadata.isCodexFamily,
    isGpt54: metadata.isGpt54,
    isGpt52Codex: metadata.isGpt52Codex,
    isGpt53Codex: metadata.isGpt53Codex,
    isGpt53CodexSpark: metadata.isGpt53CodexSpark,
    isClaude4X: metadata.isClaude4x,
    isOpus45: metadata.isOpus45,
    isOpus46: metadata.isOpus46,
    isOpus48: metadata.isOpus48,
    isOpus5: metadata.isOpus5,
    isOpus55: metadata.isOpus55,
    isFable5: metadata.isFable5,
    isFable51: metadata.isFable51,
    isFruitcake: metadata.isFruitcake,
    isGpt5Family: metadata.isGpt5Family,
    isComposer1: metadata.isComposer1,
    isComposer15: metadata.isComposer15,
    isComposer2: metadata.isComposer2,
    isComposerMatterhorn: metadata.isComposerMatterhorn,
    isGrok45ProductPrompt: metadata.isGrok45ProductPrompt,
    isGrok46ProductPrompt: metadata.isGrok46ProductPrompt,
    isRawTrainingSlug: metadata.isRawTrainingSlug,
    ...(reasoningEffort === void 0 ? {} : {
      reasoningEffort
    })
  };
}
var logger144, KNOWN_VENDORS, KNOWN_PROMPT_VERSIONS, KNOWN_REASONING_EFFORTS, KNOWN_PERSONAS;
var init_managed_local_model = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-model.js"() {
    "use strict";

    init_dist33();
    init_dist();
    init_managed_local_mode_config();
    init_managed_local_subagent_model_config();
    logger144 = createLogger("@anysphere/agent-host:managed-local-model");
    KNOWN_VENDORS = ["anthropic", "openai", "google", "xai", "zai", "cursor", "unknown"];
    KNOWN_PROMPT_VERSIONS = ["dsv3-1018", "dsv3-1205", "cursor-0226", "latest", "gpt5-codex", "codex-cloud", "haiku"];
    KNOWN_REASONING_EFFORTS = ["low", "medium", "high", "extra-high", "xhigh", "max"];
    KNOWN_PERSONAS = ["anonymous", "composer", "auto", "grok", "grok-4.5", "grok-4.6", "grok-4.7"];
  }
});
function resolveManagedLocalServingModel(input) {
  return {
    modelId: input.resolvedModel?.modelId ?? input.modelId,
    maxMode: input.resolvedModel?.maxMode ?? input.requestedModel.maxMode
  };
}
function admittedNonFileRules(input) {
  return [...(input.nonFileRules ?? [])];
}
var init_managed_local_serving_model = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-serving-model.js"() {
    "use strict";
  }
});
function createManagedLocalTaskToolProps(args) {
  const {
    parentModelId,
    modelInfo,
    featureFlags,
    subagentModelConfig,
    customSubagentModels
  } = args;
  const common2 = {
    getTaskToolConfig: async () => {
      throw new Error("managed local loop does not build in-process child AgentConfig");
    },
    modelInfo,
    enableExecuteHookExec: true,
    enableExploreSubagent: featureFlags.enableExploreSubagent ?? false,
    enableShellSubagent: featureFlags.enableShellSubagent ?? false,
    enableDebugSubagent: featureFlags.enableDebugSubagent ?? false,
    enableBrowserSubagent: featureFlags.enableBrowserSubagent ?? false,
    enableGrindSwarmSubagent: featureFlags.enableGrindSwarmSubagent ?? false,
    requireServerSideSubagent: false,
    normalizeCustomSubagents: subagents => customSubagentModels.normalize(subagents)
  };
  if (subagentModelConfig === void 0) {
    return {
      ...common2,
      ...parentPinnedTaskProps(parentModelId)
    };
  }
  if (subagentModelConfig.kind === "omit-task-tool") {
    return void 0;
  }
  return {
    ...common2,
    ...taskPropsFromSubagentModelConfig(subagentModelConfig.config, customSubagentModels)
  };
}
function parentPinnedTaskProps(parentModelId) {
  return {
    parentRequestedModelName: parentModelId,
    parentMaxMode: void 0,
    isModelBlocked: modelId => modelId !== parentModelId,
    isModelValid: modelId => modelId === parentModelId,
    requiresMaxMode: void 0,
    forceModelId: parentModelId,
    subagentModelForcePolicy: "parent_pin",
    compareModelCosts: () => 0,
    subagentModels: {
      modelsBySlug: new Map([[parentModelId, {
        slug: parentModelId
      }]])
    },
    subagentModelOverrides: {}
  };
}
function taskPropsFromSubagentModelConfig(config2, customSubagentModels) {
  const entry = modelId => config2.models.get(modelId);
  const pinned = modelId => customSubagentModels.isPinned(modelId);
  return {
    parentRequestedModelName: config2.parentRequestedModelName,
    parentMaxMode: config2.parentMaxMode,
    isModelBlocked: modelId => !pinned(modelId) && (entry(modelId)?.blocked ?? false),
    isModelValid: modelId => pinned(modelId) || (entry(modelId)?.valid ?? false),
    requiresMaxMode: modelId => !pinned(modelId) && (entry(modelId)?.requiresMaxMode ?? false),
    forceModelId: config2.forceModelId,
    subagentModelForcePolicy: config2.forcePolicy,
    compareModelCosts: (leftModelId, rightModelId) => (entry(leftModelId)?.representativeCostDollars ?? 0) - (entry(rightModelId)?.representativeCostDollars ?? 0),
    subagentModels: subagentModelsFromConfig(config2),
    subagentModelOverrides: {
      ...config2.overrides
    }
  };
}
var init_managed_local_task_tool_props = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-task-tool-props.js"() {
    "use strict";

    init_managed_local_subagent_model_config();
  }
});
function createManagedLocalSearchImplementation(client) {
  return async (ctx, query, repositoryInfos, options2) => {
    const repositoryInfo = repositoryInfos[0];
    const targetDirectories = options2?.targetDirectories ?? [];
    return client.searchRepositoryV2(new SearchRepositoryRequest({
      query,
      topK: options2?.topK ?? MANAGED_LOCAL_SEMANTIC_SEARCH_DEFAULT_TOP_K,
      repository: repositoryInfo,
      ...(targetDirectories.length > 0 ? {
        globFilter: convertTargetDirsToGlob(targetDirectories, false)
      } : {})
    }), {
      signal: ctx.signal
    });
  };
}
function resolveManagedLocalSemanticSearch(client, serverDecision) {
  const codebaseSearch = client.codebaseSearch;
  if (codebaseSearch === void 0) {
    return {
      enabled: false,
      searchImplementation: () => {
        throw new Error("semantic search invoked on a session without a codebase search client");
      }
    };
  }
  return {
    enabled: serverDecision ?? MANAGED_LOCAL_LAUNCHED_DEFAULTS.enableSemanticSearch,
    searchImplementation: createManagedLocalSearchImplementation(codebaseSearch)
  };
}
function callSignatureFor(ledger, call) {
  if (ledger === void 0 || call === void 0) {
    return void 0;
  }
  return ledger.lookup(call.toolCallId);
}
function isToolRpcFailure(error3) {
  return error3 instanceof ConnectError && error3.code !== Code.Canceled && error3.code !== Code.Aborted;
}
function createWebToolRefusalError(rpc, error3) {
  return new CustomToolCallError(classifyWebToolRefusal(error3.code), {
    clientVisibleErrorMessage: error3.rawMessage,
    modelVisibleErrorMessage: error3.rawMessage,
    error: `${rpc} failed (${Code[error3.code]}): ${error3.rawMessage}`
  });
}
function classifyWebToolRefusal(code) {
  if (code === Code.InvalidArgument) {
    return ToolErrorClassification.INVALID_ARGS;
  }
  if (code === Code.ResourceExhausted) {
    return ToolErrorClassification.PROVIDER_ERROR;
  }
  return ToolErrorClassification.OTHER_ERROR;
}
function createManagedLocalWebSearchService(client, options2) {
  return async (ctx, args, call) => {
    try {
      const response = await client.runWebSearch(new RunWebSearchRequest({
        searchTerm: args.searchTerm,
        explanation: args.explanation,
        modelId: options2.modelId,
        callSignature: callSignatureFor(options2.callSignatures, call)
      }), {
        signal: ctx.signal
      });
      return {
        answer: response.answer,
        documents: response.documents.map(document2 => ({
          url: document2.url,
          title: document2.title,
          text: document2.text
        }))
      };
    } catch (error3) {
      if (isToolRpcFailure(error3)) {
        if (USER_FACING_TOOL_RPC_CODES.has(error3.code)) {
          throw createWebToolRefusalError("RunWebSearch", error3);
        }
        throw new Error(error3.rawMessage);
      }
      throw error3;
    }
  };
}
function createManagedLocalWebFetchService(client, options2 = {}) {
  return async (ctx, url2, call) => {
    try {
      const response = await client.runWebFetch(new RunWebFetchRequest({
        url: url2,
        callSignature: callSignatureFor(options2.callSignatures, call)
      }), {
        signal: ctx.signal
      });
      switch (response.result.case) {
        case "success":
          return {
            content: response.result.value.content
          };
        case "error":
          return {
            error: response.result.value.error,
            isTimeout: response.result.value.isTimeout
          };
        case void 0:
          return {
            error: "Web fetch returned no result."
          };
        default:
          {
            const _exhaustive = response.result;
            return _exhaustive;
          }
      }
    } catch (error3) {
      if (isToolRpcFailure(error3)) {
        if (USER_FACING_TOOL_RPC_CODES.has(error3.code)) {
          throw createWebToolRefusalError("RunWebFetch", error3);
        }
        return {
          error: error3.rawMessage
        };
      }
      throw error3;
    }
  };
}
function createManagedLocalGenerateImageService(client, options2) {
  return async (ctx, description3, filePath, referenceImages, aspectRatio) => {
    try {
      const response = await client.runGenerateImage(new RunGenerateImageRequest({
        description: description3,
        referenceImages: (referenceImages ?? []).map(image2 => new GenerateImageReferenceImage({
          data: image2.data,
          mimeType: image2.mimeType
        })),
        modelId: options2.modelId,
        maxMode: options2.maxMode,
        aspectRatio
      }), {
        signal: ctx.signal
      });
      switch (response.result.case) {
        case "success":
          {
            const {
              imageData,
              mimeType
            } = response.result.value;
            return {
              filePath: generatedImageFilePath(filePath, mimeType),
              imageData,
              mimeType
            };
          }
        case "error":
          if (response.result.value.modelRestricted) {
            throw new ManagedLocalGenerateImageModelRestrictedError(response.result.value.error);
          }
          throw new ManagedLocalGenerateImageError(response.result.value.error);
        case void 0:
          throw new ManagedLocalGenerateImageError("Image generation returned no result.");
        default:
          {
            const _exhaustive = response.result;
            return _exhaustive;
          }
      }
    } catch (error3) {
      if (isToolRpcFailure(error3)) {
        throw new ManagedLocalGenerateImageError(error3.rawMessage);
      }
      throw error3;
    }
  };
}
function createManagedLocalGenerateVideoService(client, options2) {
  return async (ctx, request3) => {
    let response;
    try {
      response = await client.runGenerateVideo(new RunGenerateVideoRequest({
        prompt: request3.prompt,
        image: request3.image === void 0 ? void 0 : new GenerateImageReferenceImage(request3.image),
        lastFrame: request3.lastFrame === void 0 ? void 0 : new GenerateImageReferenceImage(request3.lastFrame),
        referenceImages: request3.referenceImages.map(image2 => new GenerateImageReferenceImage(image2)),
        modelId: options2.modelId,
        maxMode: options2.maxMode,
        durationSeconds: request3.durationSeconds,
        aspectRatio: request3.aspectRatio,
        resolution: request3.resolution
      }), {
        signal: ctx.signal
      });
    } catch (error3) {
      if (!isToolRpcFailure(error3)) {
        throw error3;
      }
      if (error3.code === Code.DeadlineExceeded) {
        throw createGenerateVideoProviderError({
          message: `${error3.rawMessage}. ${VIDEO_TIMEOUT_ADVICE}`,
          providerStatusCode: 504,
          contentSafetyBlocked: false
        });
      }
      throw new ManagedLocalGenerateVideoError(error3.rawMessage);
    }
    switch (response.result.case) {
      case "success":
        return {
          videoData: response.result.value.videoData,
          durationSeconds: response.result.value.durationSeconds
        };
      case "error":
        throw createGenerateVideoProviderError({
          message: response.result.value.error,
          providerStatusCode: response.result.value.providerStatusCode,
          contentSafetyBlocked: response.result.value.contentSafetyBlocked
        });
      case void 0:
        throw new ManagedLocalGenerateVideoError("Video generation returned no result.");
      default:
        {
          const _exhaustive = response.result;
          return _exhaustive;
        }
    }
  };
}
function resolveManagedLocalGenerateVideo(client, options2) {
  if (options2.featureFlags.enableGenerateVideo !== true) {
    return void 0;
  }
  return {
    service: createManagedLocalGenerateVideoService(client, options2),
    concurrencyLimiter: createImageGenerationConcurrencyLimiter(1)
  };
}
function createManagedLocalXSearchService(client, options2) {
  return async (ctx, args) => {
    let response;
    try {
      response = await client.runXSearch(new RunXSearchRequest({
        query: args.query,
        fromDate: args.fromDate,
        toDate: args.toDate,
        allowedXHandles: args.allowedXHandles,
        excludedXHandles: args.excludedXHandles,
        modelId: options2.modelId,
        maxMode: options2.maxMode
      }), {
        signal: ctx.signal
      });
    } catch (error3) {
      if (isToolRpcFailure(error3)) {
        if (USER_FACING_TOOL_RPC_CODES.has(error3.code)) {
          throw new XSearchServiceError(error3.rawMessage);
        }
        throw new Error(`RunXSearch failed (${Code[error3.code]}): ${error3.rawMessage}`);
      }
      throw error3;
    }
    switch (response.result.case) {
      case "success":
        return {
          answer: response.result.value.answer,
          citations: response.result.value.citations.map(citation => ({
            url: citation.url,
            title: citation.title
          }))
        };
      case "error":
        throw new XSearchServiceError(response.result.value.error, response.result.value.providerStatusCode);
      case void 0:
        throw new XSearchServiceError("X search returned no result.");
      default:
        {
          const _exhaustive = response.result;
          return _exhaustive;
        }
    }
  };
}
function generatedImageFilePath(filePath, mimeType) {
  return filePath ?? `${crypto.randomUUID()}.${imageFileExtension(mimeType)}`;
}
function imageFileExtension(mimeType) {
  switch (mimeType) {
    case "image/gif":
      return "gif";
    case "image/jpeg":
      return "jpg";
    case "image/webp":
      return "webp";
    default:
      return "png";
  }
}
var MANAGED_LOCAL_SEMANTIC_SEARCH_DEFAULT_TOP_K, ManagedLocalGenerateImageError, ManagedLocalGenerateImageModelRestrictedError, VIDEO_TIMEOUT_ADVICE, ManagedLocalGenerateVideoError, USER_FACING_TOOL_RPC_CODES;
var init_managed_local_tool_services = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-tool-services.js"() {
    "use strict";

    init_dist33();
    init_aiserver_pb();
    init_repository_pb();
    init_esm3();
    init_managed_local_launched_defaults();
    MANAGED_LOCAL_SEMANTIC_SEARCH_DEFAULT_TOP_K = 25;
    ManagedLocalGenerateImageError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "ManagedLocalGenerateImageError";
      }
    };
    ManagedLocalGenerateImageModelRestrictedError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "ManagedLocalGenerateImageModelRestrictedError";
      }
    };
    VIDEO_TIMEOUT_ADVICE = "xAI may still bill this job; do not retry unless the user asks.";
    ManagedLocalGenerateVideoError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "ManagedLocalGenerateVideoError";
      }
    };
    USER_FACING_TOOL_RPC_CODES = new Set([Code.InvalidArgument, Code.FailedPrecondition, Code.PermissionDenied, Code.ResourceExhausted, Code.Unauthenticated, Code.Unimplemented]);
  }
});
function createManagedLocalDsv3AgentConfig(input, metadata, modelInfo, agentToolsClient, toolServices, toolAvailability, featureFlags, modeConfig, askQuestionConfig, smartModeClassifier, customSubagentModels) {
  const resolvedModelId = modelInfo.modelName;
  const switchModeToolConfigFor = mode => resolveManagedLocalSwitchModeToolConfig(modeConfig, mode ?? AgentMode.AGENT);
  const {
    modelId: servingModelId,
    maxMode: servingMaxMode
  } = resolveManagedLocalServingModel(input);
  const persona = metadata.persona;
  if (persona === void 0) {
    throw new UnsupportedResolvedModelError("dsv3-persona-unavailable", resolvedModelId);
  }
  const generateVideo = resolveManagedLocalGenerateVideo(agentToolsClient, {
    modelId: servingModelId,
    maxMode: servingMaxMode,
    featureFlags
  });
  const semanticSearch = resolveManagedLocalSemanticSearch(agentToolsClient, metadata.enableSemanticSearch);
  const dsv3Options = buildDsv30226SessionOptions(modelInfo, {
    enableSemanticSearch: semanticSearch.enabled,
    longRunningJobs: featureFlags.longRunningJobs === true,
    enableWebSearch: toolAvailability.webSearch ?? true,
    enableGrepTool: true,
    enableReadLints: true,
    mcpConfigEnabled: true,
    isComposerMatterhornModel: isComposerMatterhornProductSlug(resolvedModelId),
    isThinking: metadata.dsv3IsThinking ?? (modelInfo.isGrok45ProductPrompt !== true && modelInfo.isGrok46ProductPrompt !== true),
    isMultihornModel: false,
    isRewriteModel: false,
    persona,
    useRlHarness: false,
    useEvalSubagentExecutor: false,
    agentType: AgentType.IDE,
    enableCloudTesting: false
  });
  const formattingOptions = {
    ...buildFormattingOptions(modelInfo, {
      enableLineNumbers: metadata.promptConfig?.enableLineNumbers ?? true,
      useSparseReadLineNumbers: metadata.promptConfig?.useSparseReadLineNumbers ?? false
    }),
    enableLineNumbers: dsv3Options.enableLineNumbers,
    sparseLineNumbers: dsv3Options.sparseLineNumbers
  };
  const commonOptions = {
    agentType: AgentType.IDE,
    enableGrepTool: true,
    enableMcp: true,
    maxDirectMcpTools: MANAGED_LOCAL_LAUNCHED_DEFAULTS.maxDirectMcpTools,
    maxAdvertisedTools: MANAGED_LOCAL_LAUNCHED_DEFAULTS.maxAdvertisedTools,
    enableReadLints: true,
    enableSemanticSearch: semanticSearch.enabled,
    enableTerminalFiles: true,
    enableWebSearch: toolAvailability.webSearch ?? true,
    featureFlags,
    fileOutputThresholdBytes: BigInt(4e4),
    formattingOptions,
    isDev: false,
    modelInfo,
    nameWeTellTheModelToCallItself: selfIdentityName(metadata),
    strictArgParsing: false,
    webFetchAvailable: toolAvailability.webFetch ?? true,
    webFetchService: createManagedLocalWebFetchService(agentToolsClient, {
      callSignatures: toolServices.webToolCallSignatures
    }),
    ...(metadata.estimatedCacheTtlMs === void 0 ? {} : {
      estimatedCacheTTLMs: metadata.estimatedCacheTtlMs
    })
  };
  const commandClassifierService = new NoopCommandClassifierService();
  const taskToolProps = createManagedLocalTaskToolProps({
    parentModelId: input.resolvedModel?.modelId ?? modelInfo.modelName,
    modelInfo,
    featureFlags,
    subagentModelConfig: metadata.subagentModelConfig,
    customSubagentModels
  });
  return {
    modelId: resolvedModelId,
    isEagerEditingModel: false,
    agentType: AgentType.IDE,
    featureFlags,
    longReasoningReminder: metadata.promptConfig?.longReasoningReminder,
    askQuestionToolName: askQuestionConfig.toolName,
    strictArgParsing: false,
    enableToolArgPreservation: MANAGED_LOCAL_LAUNCHED_DEFAULTS.enableToolArgPreservation,
    systemPromptGenerator: (props, toolSetHandle) => dsv31018SystemPromptGenerator({
      ...props,
      ...commonOptions,
      ...dsv3Options,
      modelInfo,
      originalModelDisplayName: input.modelId,
      switchModeToolConfig: switchModeToolConfigFor(props.mode)
    }, toolSetHandle),
    toolsGenerator: props => dsv31018ToolsGenerator({
      ...props,
      ...commonOptions,
      featureFlags: {
        ...featureFlags,
        ...props.featureFlags,
        ...(props.mode === AgentMode.PLAN ? {
          useNewPlanModePrompts: modeConfig.useNewPlanModePrompts
        } : {}),
        ...(toolAvailability.connectScm === false ? {
          enableConnectScm: false
        } : {})
      },
      ...dsv3Options,
      enableAskQuestionTool: shouldEnableManagedLocalAskQuestionTool(modeConfig, props.mode),
      askQuestionToolName: askQuestionConfig.toolName,
      autoRejectFirstAskQuestion: askQuestionConfig.autoRejectFirst,
      switchModeToolConfig: switchModeToolConfigFor(props.mode),
      searchImplementation: semanticSearch.searchImplementation,
      webSearch: toolServices.webSearch ?? createManagedLocalWebSearchService(agentToolsClient, {
        modelId: servingModelId,
        callSignatures: toolServices.webToolCallSignatures
      }),
      generateImage: createManagedLocalGenerateImageService(agentToolsClient, {
        modelId: servingModelId,
        maxMode: servingMaxMode
      }),
      generateImageSuspiciousKeywords: [],
      imageGenerationConcurrencyLimiter: createImageGenerationConcurrencyLimiter(MANAGED_LOCAL_DSV3_MAX_PARALLEL_IMAGE_GENERATIONS),
      enableGenerateImage: toolAvailability.generateImage ?? true,
      isGenerateImageModelRestricted: false,
      generateVideo,
      xSearch: toolAvailability.xSearch === false ? void 0 : createManagedLocalXSearchService(agentToolsClient, {
        modelId: servingModelId,
        maxMode: servingMaxMode
      }),
      taskToolProps
    }),
    planSystemReminderGenerator: prevTurnMode => PlanModeSystemReminder({
      isGpt5Family: modelInfo.isGpt5Family,
      isComposer2: featureFlags.enableComposer2CustomPlanModeFollowup === true,
      prevTurnMode,
      isDsv3Family: true,
      usePascalCaseToolNames: true,
      askQuestionToolName: askQuestionConfig.toolName,
      subagentsForPlan: taskToolProps !== void 0,
      useNewPlanModePrompts: modeConfig.useNewPlanModePrompts,
      askQuestionsInline: isManagedLocalAskQuestionDisabled(modeConfig),
      enableTahomaPlanCommitment: featureFlags.enableTahomaPlanCommitment === true,
      enableAffirmativePlanLanguage: featureFlags.enableAffirmativePlanLanguage === true
    }),
    askSystemReminderGenerator: reminderOptions => dsv3Options.enableFilterEditToolsInAskMode === true ? "" : AskModeSystemReminder({
      prevTurnMode: reminderOptions.prevTurnMode,
      enableReadonlyShell: featureFlags.enableReadonlyShell === true && reminderOptions.requestContext.env?.sandboxEnabled === true
    }),
    formattingOptions,
    enableFilterEditToolsInAskMode: dsv3Options.enableFilterEditToolsInAskMode,
    debugSystemReminderGenerator: (debugModeConfig, isFirstDebugModeMessage) => DebugModeSystemReminder({
      debugModeConfig,
      isFirstDebugModeMessage,
      isCloudAgent: false
    }),
    triageSystemReminderGenerator: prevTurnMode => TriageModeSystemReminder(prevTurnMode),
    userInfoDisplayOptions: {
      displayGitStatus: true,
      displayCursorRules: true,
      displaySkills: true,
      includeOnlyUserInfoAndGitStatus: false,
      agentType: AgentType.IDE
    },
    actorIdentity: void 0,
    webScraperService: new NoopWebScraperService(),
    documentationHydrationService: new NoopDocumentationHydrationService(),
    attachedMediaUrlProvider: void 0,
    commandClassifierService,
    reminders: postToolReminders(metadata),
    enableAgentNotes: false,
    enableImageFiles: MANAGED_LOCAL_LAUNCHED_DEFAULTS.enableImageFiles,
    enableLongCodeSelectionSpillToFile: true,
    enableExecuteHookExec: true,
    enableTranscriptInSummary: true,
    thinkingStyle: buildThinkingStyle(modelInfo),
    enablePrependedUserActions: true,
    conversationId: input.runOptions.conversationId,
    conversationGroupId: input.runOptions.conversationGroupId ?? input.runOptions.conversationId,
    fireAndForgetCheckpoints: true,
    smartModeClassifierMode: smartModeClassifier.mode,
    smartModeClassifierShadowMode: smartModeClassifier.shadowMode,
    modelInfo,
    nonFileRules: admittedNonFileRules(input),
    enableTerminalFiles: true,
    ...(metadata.agentTokenLimit === void 0 ? {} : {
      agentTokenLimit: metadata.agentTokenLimit
    }),
    ...(metadata.estimatedCacheTtlMs === void 0 ? {} : {
      estimatedCacheTTLMs: metadata.estimatedCacheTtlMs
    })
  };
}
var MANAGED_LOCAL_DSV3_MAX_PARALLEL_IMAGE_GENERATIONS;
var init_managed_local_dsv3_config = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-dsv3-config.js"() {
    "use strict";

    init_dist33();
    init_agent_pb();
    init_unsupported_resolved_model_error();
    init_managed_local_launched_defaults();
    init_managed_local_mode_config();
    init_managed_local_model();
    init_managed_local_serving_model();
    init_managed_local_task_tool_props();
    init_managed_local_tool_services();
    MANAGED_LOCAL_DSV3_MAX_PARALLEL_IMAGE_GENERATIONS = 3;
  }
});
var MANAGED_LOCAL_FEATURE_FLAGS;
var init_managed_local_feature_flags = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-feature-flags.js"() {
    "use strict";

    MANAGED_LOCAL_FEATURE_FLAGS = {
      closeStdin: true,
      disableBackgroundTaskFollowUp: false,
      enableAwaitForSubagents: true,
      enableBackgroundTaskProgress: true,
      enableBoundedSubagentAwait: true,
      enableDebugSubagent: true,
      enableEmptyResponseRetry: true,
      enableExploreSubagent: true,
      enableGrepBroadGlobGuard: true,
      enableReadToolNegativeOffset: true,
      enableSandboxSharedBuildCache: true,
      longRunningJobs: true,
      nalLoopDetection: true,
      outputNotificationLimit: 1e3,
      subagentSupportInterrupt: true,
      useClientSideSubagent: true
    };
  }
});