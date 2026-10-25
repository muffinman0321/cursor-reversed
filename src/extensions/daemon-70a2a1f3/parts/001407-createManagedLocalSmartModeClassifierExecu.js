function createManagedLocalSmartModeClassifierExecutor(client, attempt = {}) {
  return {
    async execute(ctx, args) {
      const attemptIndex = ctx.get(cursor_auto_review_exports.smartModeClassifierAttemptIndexKey);
      const mode = ctx.get(cursor_auto_review_exports.smartModeClassifierModeKey) ?? "enforce";
      const workspacePaths = ctx.get(cursor_auto_review_exports.smartModeClassifierWorkspacePathsKey) ?? [];
      const requestId = nonEmpty3(attempt.attemptRequestId) ?? nonEmpty3(ctx.get(requestIdKey));
      const originalRequestId = nonEmpty3(attempt.originalRequestId);
      const headers = {
        ...(requestId === void 0 ? {} : {
          "x-request-id": requestId
        }),
        ...(originalRequestId === void 0 ? {} : {
          "x-original-request-id": originalRequestId
        })
      };
      const response = await client.classifyAgentAutoReview(new ClassifyAgentAutoReviewRequest({
        args,
        attemptIndex,
        mode,
        workspacePaths,
        ...(attempt.agentEventsRecorded === true ? {
          callerRecordsClassifierCall: true
        } : {})
      }), {
        signal: ctx.signal,
        ...(Object.keys(headers).length === 0 ? {} : {
          headers
        })
      });
      if (response.result === void 0) {
        throw new ManagedLocalSmartModeClassifierError("ClassifyAgentAutoReview returned no result");
      }
      return response.result;
    }
  };
}
function nonEmpty3(value) {
  return value === void 0 || value === "" ? void 0 : value;
}
function resolveManagedLocalSmartModeClassifier(client, serverDecision, attempt) {
  const classifierClient = client.smartModeClassifier;
  if (classifierClient === void 0 || serverDecision === void 0) {
    return MANAGED_LOCAL_SMART_MODE_CLASSIFIER_OFF;
  }
  if (!serverDecision.mode) {
    return MANAGED_LOCAL_SMART_MODE_CLASSIFIER_OFF;
  }
  return {
    mode: true,
    shadowMode: serverDecision.shadowMode,
    executor: createManagedLocalSmartModeClassifierExecutor(classifierClient, attempt)
  };
}
var ManagedLocalSmartModeClassifierError, MANAGED_LOCAL_SMART_MODE_CLASSIFIER_OFF;
var init_managed_local_smart_mode_classifier = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-smart-mode-classifier.js"() {
    "use strict";

    init_dist33();
    init_aiserver_pb();
    ManagedLocalSmartModeClassifierError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "ManagedLocalSmartModeClassifierError";
      }
    };
    MANAGED_LOCAL_SMART_MODE_CLASSIFIER_OFF = {
      mode: false,
      shadowMode: false,
      executor: void 0
    };
  }
});
function confinedWritePrefixes(subagentTypeName, subagentConfig, allowedWritePrefixes) {
  if (subagentConfig.computeAllowedWritePaths === void 0) {
    return allowedWritePrefixes;
  }
  if (allowedWritePrefixes === void 0 || allowedWritePrefixes.length === 0) {
    throw new UnconfinedManagedLocalSubagentError(subagentTypeName);
  }
  return allowedWritePrefixes;
}
function resolveManagedLocalSubagentConfig(subagentTypeName, featureFlags, customSubagents, subagentModelOverrides = {}) {
  const subagentConfigs = buildSubagentConfigs({
    customSubagents: [...customSubagents],
    enableNestedSubagents: featureFlags?.enableNestedSubagents ?? false,
    includeComputerUseSubagent: false,
    includeVideoReviewSubagent: false,
    includeWatchVideoSubagent: shouldIncludeWatchVideoSubagent({
      agentType: AgentType.IDE,
      backgroundAgentSource: void 0,
      featureFlags
    }),
    includeExploreSubagent: featureFlags?.enableExploreSubagent ?? false,
    includeShellSubagent: featureFlags?.enableShellSubagent ?? false,
    includeDebugSubagent: featureFlags?.enableDebugSubagent ?? false,
    includeBrowserUseSubagent: featureFlags?.enableBrowserSubagent ?? false,
    includeGrindSwarmSubagent: featureFlags?.enableGrindSwarmSubagent ?? false,
    includeCursorGuideSubagent: true,
    includeCiInvestigatorSubagent: featureFlags?.enableCiInvestigatorSubagent ?? false,
    includeBugbotSubagent: featureFlags?.enableBugbotSubagent ?? false,
    bugbotSupportsNaturalLanguage: featureFlags?.enableReviewAgentNaturalLanguageDescription ?? false,
    bugbotEnableProactiveReview: featureFlags?.enableProactiveBugbotReviewSubagent ?? false,
    includeSecurityReviewSubagent: featureFlags?.enableSecurityReviewSubagent ?? false,
    includeFsdSubagent: featureFlags?.enableFsdSubagent ?? false,
    subagentModelOverrides: {
      ...subagentModelOverrides
    }
  });
  return findSubagentConfigByName(subagentConfigs, subagentTypeName);
}
function applyManagedLocalSubagentProfile(args) {
  const subagentConfig = resolveManagedLocalSubagentConfig(args.subagentTypeName, args.featureFlags, args.customSubagents, args.subagentModelOverrides);
  if (subagentConfig === void 0) {
    throw new UnsupportedManagedLocalSubagentTypeError(args.subagentTypeName);
  }
  const profile = buildClientSubagentSessionProfile(args.baseConfig, {
    subagentConfig,
    isMetaTaskWorkerSubagent: false,
    isBugbotSubagent: normalizeSubagentTypeName(args.subagentTypeName) === normalizeSubagentTypeName(BUGBOT_SUBAGENT_TYPE),
    subagentInstanceId: args.subagentInstanceId,
    featureFlags: args.featureFlags,
    suppressSubagentProgressUpdateTool: args.suppressSubagentProgressUpdateTool === true,
    metaAgentNotesReminder: void 0,
    projectFolder: args.projectFolder
  });
  return {
    config: {
      ...args.baseConfig,
      toolsGenerator: profile.toolsGenerator,
      systemPromptGenerator: profile.systemPromptGenerator
    },
    resolvedSubagentSystemReminder: profile.resolvedSubagentSystemReminder,
    allowedWritePrefixes: confinedWritePrefixes(args.subagentTypeName, subagentConfig, profile.allowedWritePrefixes)
  };
}
var UnsupportedManagedLocalSubagentTypeError, UnconfinedManagedLocalSubagentError;
var init_managed_local_subagent_profile = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-subagent-profile.js"() {
    "use strict";

    init_dist33();
    init_dist9();
    UnsupportedManagedLocalSubagentTypeError = class extends NonRetriableError {
      constructor(subagentTypeName) {
        super(`Local loop cannot resolve subagent type "${subagentTypeName}"`, {
          displayInfo: {
            title: "Local loop can't run this subagent type",
            detail: `This build cannot resolve the "${subagentTypeName}" subagent type client-side (it is not a builtin or a workspace/plugin subagent this conversation knows; meta and computer-use subagents are not supported on the local loop yet \u2014 see GAPS.md). Disable agent_host_local_loop to run it through the backend loop.`,
            isRetryable: false
          }
        });
        this.subagentTypeName = subagentTypeName;
      }
    };
    UnconfinedManagedLocalSubagentError = class extends NonRetriableError {
      constructor(subagentTypeName) {
        super(`Local loop cannot confine subagent type "${subagentTypeName}": the turn has no write allowlist`, {
          displayInfo: {
            title: "Local loop can't confine this subagent type",
            detail: `The "${subagentTypeName}" subagent type restricts where it writes, and this turn has no write allowlist to enforce (usually because no project folder is open), so the local loop refused to run it unconfined. Open a project folder and retry; if one is open, update Cursor, or disable agent_host_local_loop to run it through the backend loop.`,
            isRetryable: false
          }
        });
        this.subagentTypeName = subagentTypeName;
      }
    };
  }
});
function withClientReplaceRe2js(config2, replaceRe2js, ctx = createContext()) {
  const enabled = replaceRe2js === true;
  replaceRe2jsLogger.info(ctx, UX_STATS_CLIENT_GATE_LOG_MESSAGE, {
    enabled,
    impls: UX_STATS_TIMED_PATTERNS.map(pattern => `${pattern}=${uxStatsPatternImpl(pattern, enabled)}`).join(",")
  });
  return {
    ...config2,
    featureFlags: {
      ...config2.featureFlags,
      replaceRe2js: enabled
    }
  };
}
function createManagedLocalAgentConfig(input, agentToolsClient, toolServices = {}, toolAvailability = {}) {
  const resolvedMetadata = input.resolvedModelMetadata;
  const resolvedModelId = input.resolvedModel?.modelId;
  if (resolvedMetadata === void 0) {
    throw new UnsupportedResolvedModelError("metadata-unavailable", resolvedModelId);
  }
  const toolRestriction = input.runOptions.toolRestriction;
  const metadata = toolRestriction === void 0 ? resolvedMetadata : {
    ...resolvedMetadata,
    featureFlags: {
      ...(resolvedMetadata.featureFlags ?? MANAGED_LOCAL_FEATURE_FLAGS),
      allowedTools: toolRestriction.allowed,
      excludedTools: toolRestriction.excluded
    }
  };
  const modelInfo = metadata.promptModelInfo;
  if (modelInfo === void 0) {
    throw new UnsupportedResolvedModelError("unrecognized-model-family", resolvedModelId);
  }
  const turnMode = resolveLocalLoopTurnMode(input.action, input.conversationState);
  const modeConfig = modeConfigForTurn(metadata.modeConfig, turnMode, resolvedModelId, input.ctx);
  const askQuestionConfig = askQuestionConfigForTurn(metadata.askQuestionConfig, input.ctx);
  const featureFlags = {
    ...(metadata.featureFlags ?? MANAGED_LOCAL_FEATURE_FLAGS),
    ...(toolAvailability.connectScm === false ? {
      enableConnectScm: false
    } : {}),
    ...(toolAvailability.goalTools === true ? {
      enableGoalTools: true
    } : {}),
    replaceRe2js: input.runOptions.replaceRe2js === true
  };
  const smartModeClassifier = resolveManagedLocalSmartModeClassifier(agentToolsClient, metadata.smartModeClassifier, {
    attemptRequestId: getRequestId(input.ctx),
    originalRequestId: input.originalRequestId,
    agentEventsRecorded: input.agentEventsRecorded === true
  });
  const customSubagentModels = input.resolveCustomSubagentModels === void 0 ? createUnresolvedManagedLocalCustomSubagentModels(input.ctx) : createManagedLocalCustomSubagentModels(input.resolveCustomSubagentModels, input.ctx);
  const constructedConfig = metadata.useDsv3Harness ? createManagedLocalDsv3AgentConfig(input, metadata, modelInfo, agentToolsClient, toolServices, toolAvailability, featureFlags, modeConfig, askQuestionConfig, smartModeClassifier, customSubagentModels) : createManagedLocalUnifiedAgentConfig(input, metadata, modelInfo, agentToolsClient, toolServices, toolAvailability, featureFlags, modeConfig, askQuestionConfig, smartModeClassifier, customSubagentModels);
  const clientMaxSteps = input.runOptions.maxSteps;
  const agentStepLimit = constructedConfig.maxSteps ?? MAX_AGENT_STEPS;
  const baseConfig = {
    ...constructedConfig,
    systemPromptGenerator: systemPromptGeneratorForRun(constructedConfig.systemPromptGenerator, input.runOptions),
    persistedStateHygiene: {
      omitSubagentRunDetail: true,
      stripUnsupportedPromptContextUsageTrees: true
    },
    ...(clientMaxSteps === void 0 ? {} : {
      clientMaxSteps
    }),
    ...(clientMaxSteps !== void 0 && clientMaxSteps > agentStepLimit ? {
      maxSteps: clientMaxSteps
    } : {})
  };
  const built = isSubagentRun(input.runOptions) ? applyManagedLocalSubagentProfile({
    baseConfig,
    subagentTypeName: input.runOptions.subagentTypeName,
    subagentInstanceId: input.runOptions.conversationId,
    featureFlags,
    customSubagents: input.runOptions.customSubagents ?? [],
    suppressSubagentProgressUpdateTool: input.runOptions.suppressSubagentProgressUpdateTool,
    projectFolder: input.projectFolder,
    subagentModelOverrides: metadata.subagentModelConfig?.kind === "config" ? metadata.subagentModelConfig.config.overrides : void 0
  }) : {
    config: baseConfig,
    resolvedSubagentSystemReminder: void 0
  };
  return {
    ...built,
    config: withLocalLoopSkillFrontmatterCache(withManagedLocalModeDiagnostics(built.config, modeConfig, askQuestionConfig)),
    ...(smartModeClassifier.executor === void 0 ? {} : {
      smartModeClassifier: {
        executor: smartModeClassifier.executor,
        enforceReadOnlyCap: turnMode === AgentMode.ASK
      }
    }),
    prepareRequestContext: (ctx, requestContext) => customSubagentModels.prepare(ctx, requestContext)
  };
}
function withLocalLoopSkillFrontmatterCache(config2) {
  if (config2.userInfoDisplayOptions?.cacheDisableModelInvocation === true) {
    return config2;
  }
  return {
    ...config2,
    userInfoDisplayOptions: {
      ...config2.userInfoDisplayOptions,
      cacheDisableModelInvocation: true
    }
  };
}
function systemPromptGeneratorForRun(base, runOptions) {
  const spec = runOptions.systemPromptSpec?.spec;
  switch (spec?.case) {
    case void 0:
      {
        const replacement = runOptions.customSystemPrompt;
        return replacement === void 0 || replacement === "" ? base : () => replacement;
      }
    case "replace":
      {
        const replacement = spec.value;
        return replacement === "" ? base : () => replacement;
      }
    case "append":
      {
        const appended = spec.value;
        return appended === "" || isSubagentRun(runOptions) ? base : (props, toolSetHandle) => `${base(props, toolSetHandle)}

${appended}`;
      }
    default:
      {
        const _exhaustive = spec;
        return _exhaustive;
      }
  }
}
function createManagedLocalUnifiedAgentConfig(input, metadata, modelInfo, agentToolsClient, toolServices, toolAvailability, featureFlags, modeConfig, askQuestionConfig, smartModeClassifier, customSubagentModels) {
  const resolvedModelId = input.resolvedModel?.modelId;
  const {
    modelId: servingModelId,
    maxMode: servingMaxMode
  } = resolveManagedLocalServingModel(input);
  const sessionSwitchModeToolConfig = resolveManagedLocalSwitchModeToolConfig(modeConfig, AgentMode.AGENT);
  const semanticSearch = resolveManagedLocalSemanticSearch(agentToolsClient, metadata.enableSemanticSearch);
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
    formattingOptions: buildFormattingOptions(modelInfo, {
      enableLineNumbers: metadata.promptConfig?.enableLineNumbers ?? true,
      useSparseReadLineNumbers: metadata.promptConfig?.useSparseReadLineNumbers ?? false
    }),
    isDev: false,
    modelInfo,
    nameWeTellTheModelToCallItself: selfIdentityName(metadata),
    strictArgParsing: false,
    enableExecuteHookExec: true,
    webFetchAvailable: toolAvailability.webFetch ?? true,
    webFetchService: createManagedLocalWebFetchService(agentToolsClient, {
      callSignatures: toolServices.webToolCallSignatures
    }),
    switchModeToolConfig: sessionSwitchModeToolConfig,
    ...(metadata.estimatedCacheTtlMs === void 0 ? {} : {
      estimatedCacheTTLMs: metadata.estimatedCacheTtlMs
    })
  };
  const systemPromptProps = {
    agentType: AgentType.IDE,
    featureFlags,
    isDev: false,
    modelInfo,
    originalModelDisplayName: input.modelId
  };
  const commandClassifierService = new NoopCommandClassifierService();
  return {
    ...createUnifiedAgentConfig({
      modelId: modelInfo.modelName,
      systemPromptProps,
      commonOptions,
      values: {
        isEagerEditingModel: false,
        actorIdentity: void 0,
        webScraperService: new NoopWebScraperService(),
        documentationHydrationService: new NoopDocumentationHydrationService(),
        attachedMediaUrlProvider: void 0,
        commandClassifierService,
        reminders: postToolReminders(metadata),
        enableImageFiles: MANAGED_LOCAL_LAUNCHED_DEFAULTS.enableImageFiles,
        enableLongCodeSelectionSpillToFile: true,
        enableExecuteHookExec: true,
        thinkingStyle: buildThinkingStyle(modelInfo),
        enablePrependedUserActions: true,
        enableToolArgPreservation: MANAGED_LOCAL_LAUNCHED_DEFAULTS.enableToolArgPreservation,
        isDsv3Family: false
      },
      tools: {
        aiAttribution: void 0,
        enableComputerUseSubagent: false,
        enableGenerateImage: toolAvailability.generateImage ?? true,
        generateImage: createManagedLocalGenerateImageService(agentToolsClient, {
          modelId: servingModelId,
          maxMode: servingMaxMode
        }),
        generateImageSuspiciousKeywords: [],
        imageGenerationConcurrencyLimiter: createImageGenerationConcurrencyLimiter(MANAGED_LOCAL_MAX_PARALLEL_IMAGE_GENERATIONS),
        isGenerateImageModelRestricted: false,
        generateVideo: resolveManagedLocalGenerateVideo(agentToolsClient, {
          modelId: servingModelId,
          maxMode: servingMaxMode,
          featureFlags
        }),
        xSearch: toolAvailability.xSearch === false ? void 0 : createManagedLocalXSearchService(agentToolsClient, {
          modelId: servingModelId,
          maxMode: servingMaxMode
        }),
        taskToolProps: createManagedLocalTaskToolProps({
          parentModelId: resolvedModelId ?? modelInfo.modelName,
          modelInfo,
          featureFlags,
          subagentModelConfig: metadata.subagentModelConfig,
          customSubagentModels
        })
      },
      resolvers: {
        createSearchImplementation: () => semanticSearch.searchImplementation,
        resolveWebSearchBinding: enabled => enabled ? {
          webSearch: toolServices.webSearch ?? createManagedLocalWebSearchService(agentToolsClient, {
            modelId: servingModelId,
            callSignatures: toolServices.webToolCallSignatures
          })
        } : {
          webSearch: () => {
            throw new Error("web search invoked on a session where it is disabled");
          }
        },
        supportsAiAttribution: () => false,
        supportsRecordScreen: () => false,
        supportsReplaceEnv: () => false,
        supportsSetupVmEnvironment: () => false,
        shouldEnableAskQuestionTool: mode => shouldEnableManagedLocalAskQuestionTool(modeConfig, mode),
        resolveAskQuestionToolName: () => askQuestionConfig.toolName,
        shouldAutoRejectFirstAskQuestion: () => askQuestionConfig.autoRejectFirst,
        resolveSwitchModeToolConfig: mode => resolveManagedLocalSwitchModeToolConfig(modeConfig, mode),
        resolveUseNewPlanModePrompts: () => modeConfig.useNewPlanModePrompts,
        isAskQuestionDisabled: () => isManagedLocalAskQuestionDisabled(modeConfig)
      }
    }),
    longReasoningReminder: metadata.promptConfig?.longReasoningReminder,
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
var MANAGED_LOCAL_MAX_PARALLEL_IMAGE_GENERATIONS, UX_STATS_CLIENT_GATE_LOG_MESSAGE, replaceRe2jsLogger;
var init_managed_local_agent_config = __esm({
  "../agent-host/dist/agentAdapter/local/managed-local-agent-config.js"() {
    "use strict";

    init_dist33();
    init_constants5();
    init_dist9();
    init_dist();
    init_agent_pb();
    init_unsupported_resolved_model_error();
    init_local_loop_turn_router();
    init_managed_local_custom_subagent_models();
    init_managed_local_dsv3_config();
    init_managed_local_feature_flags();
    init_managed_local_launched_defaults();
    init_managed_local_mode_config();
    init_managed_local_model();
    init_managed_local_serving_model();
    init_managed_local_smart_mode_classifier();
    init_managed_local_subagent_profile();
    init_managed_local_task_tool_props();
    init_managed_local_tool_services();
    MANAGED_LOCAL_MAX_PARALLEL_IMAGE_GENERATIONS = 3;
    UX_STATS_CLIENT_GATE_LOG_MESSAGE = "UX stats client gate agent_host_replace_re2js";
    replaceRe2jsLogger = createLogger("agent-host:replace-re2js");
  }
});
var requestIdKey2, conversationIdKey2, conversationGroupIdKey2, automationIdKey, originatingFlowKey, requestModelNameKey2, parentRequestIdKey2, rootParentRequestIdKey2, parentAgentToolCallIdKey2, subagentTypeKey2, requestedModelKey;
var init_context_keys = __esm({
  "../chat-inference-proto/dist/context-keys.js"() {
    "use strict";

    init_dist();
    requestIdKey2 = createKey(Symbol("requestId"), void 0);
    conversationIdKey2 = createKey(Symbol("conversationId"), void 0);
    conversationGroupIdKey2 = createKey(Symbol("conversationGroupId"), void 0);
    automationIdKey = createKey(Symbol("automationId"), void 0);
    originatingFlowKey = createKey(Symbol("originatingFlow"), void 0);
    requestModelNameKey2 = createKey(Symbol("requestModelName"), void 0);
    parentRequestIdKey2 = createKey(Symbol("parentRequestId"), void 0);
    rootParentRequestIdKey2 = createKey(Symbol("rootParentRequestId"), void 0);
    parentAgentToolCallIdKey2 = createKey(Symbol("parentAgentToolCallId"), void 0);
    subagentTypeKey2 = createKey(Symbol("subagentType"), void 0);
    requestedModelKey = createKey(Symbol("requestedModel"), void 0);
  }
});
var callerRoutingReasonKey;
var init_routing_reason = __esm({
  "../chat-inference-proto/dist/routing-reason.js"() {
    "use strict";

    init_dist();
    callerRoutingReasonKey = createKey(Symbol("callerRoutingReason"), void 0);
  }
});
var turnUnitIdKey, turnUnitTypeKey;
var init_turn_unit_keys = __esm({
  "../chat-inference-proto/dist/turn-unit-keys.js"() {
    "use strict";

    init_dist();
    turnUnitIdKey = createKey(Symbol("turnUnitId"), void 0);
    turnUnitTypeKey = createKey(Symbol("turnUnitType"), void 0);
  }
});
function getCursorModelName(part) {
  const modelName = part.providerOptions?.cursor?.modelName;
  return typeof modelName === "string" ? modelName : void 0;
}
function getCursorLineageTag(part) {
  const lineageTag = part.providerOptions?.cursor?.lineageTag;
  return typeof lineageTag === "string" && lineageTag.length > 0 ? lineageTag : void 0;
}
function providerOptionsFromReasoningPart(part) {
  const lineageTag = part.lineageTag !== void 0 && part.lineageTag.length > 0 ? part.lineageTag : void 0;
  if (part.modelName === void 0 && lineageTag === void 0) {
    return {};
  }
  return {
    providerOptions: {
      cursor: {
        ...(part.modelName !== void 0 ? {
          modelName: part.modelName
        } : {}),
        ...(lineageTag !== void 0 ? {
          lineageTag
        } : {})
      }
    }
  };
}
var init_cursorModelProviderOptions = __esm({
  "../chat-inference-proto/dist/cursorModelProviderOptions.js"() {
    "use strict";
  }
});
function applyToolCallArgs(tc, args, explicitRawToolCallArgs) {
  const isJsonObject = typeof args === "object" && args !== null && !Array.isArray(args);
  if (isJsonObject) {
    tc.args = wellFormedStruct(Struct.fromJson(args));
    if (explicitRawToolCallArgs !== void 0) {
      tc.rawToolCallArgs = wellFormed(explicitRawToolCallArgs);
    }
    return;
  }
  const rawText = typeof args === "string" ? args : wellFormedJsonText(args);
  if (rawText === void 0) {
    throw new Error(`cannot represent tool call arguments of type ${typeof args} as a JSON object or raw text`);
  }
  tc.rawToolCallArgs = wellFormed(explicitRawToolCallArgs ?? rawText);
}
function toolCallArgsFromProto(tc) {
  return tc.args?.toJson() ?? tc.rawToolCallArgs ?? {};
}
function cursorBillingFromProviderOptions(providerOptions) {
  const cursor = providerOptions?.cursor;
  const inferenceReason = typeof cursor?.inferenceReason === "string" && cursor.inferenceReason.length > 0 ? cursor.inferenceReason : void 0;
  const featureType = typeof cursor?.featureType === "string" && cursor.featureType.length > 0 ? cursor.featureType : void 0;
  const isSummary = cursor?.isSummary === true ? true : void 0;
  return {
    inferenceReason,
    featureType,
    isSummary
  };
}
function applyCursorBillingToProto(protoMsg, providerOptions) {
  const {
    inferenceReason,
    featureType,
    isSummary
  } = cursorBillingFromProviderOptions(providerOptions);
  if (inferenceReason !== void 0) {
    protoMsg.cursorInferenceReason = wellFormed(inferenceReason);
  }
  if (featureType !== void 0) {
    protoMsg.cursorFeatureType = wellFormed(featureType);
  }
  if (isSummary) {
    protoMsg.cursorIsSummary = true;
  }
}
function cursorToolCallIsErrorFromProviderOptions(msg) {
  const isError = msg.providerOptions?.cursor?.highLevelToolCallResult?.isError;
  return typeof isError === "boolean" ? isError : void 0;
}
function wellFormed(text4) {
  return typeof text4 === "string" ? text4.toWellFormed() : text4;
}
function wellFormedReviver(_key, value) {
  if (typeof value === "string") {
    return wellFormed(value);
  }
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return value;
  }
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [wellFormed(key), child]));
}
function wellFormedJsonText(value) {
  const json2 = JSON.stringify(value);
  return UNPAIRED_SURROGATE_ESCAPE.test(json2) ? JSON.stringify(JSON.parse(json2, wellFormedReviver)) : json2;
}
function wellFormedStruct(struct) {
  const {
    fields
  } = struct;
  let keysWellFormed = true;
  for (const key of Object.keys(fields)) {
    wellFormedValue(fields[key]);
    keysWellFormed &&= wellFormed(key) === key;
  }
  if (!keysWellFormed) {
    struct.fields = Object.fromEntries(Object.entries(fields).map(([key, value]) => [wellFormed(key), value]));
  }
  return struct;
}
function wellFormedValue(value) {
  const {
    kind
  } = value;
  if (kind.case === "stringValue") {
    kind.value = wellFormed(kind.value);
  } else if (kind.case === "structValue") {
    wellFormedStruct(kind.value);
  } else if (kind.case === "listValue") {
    for (const item of kind.value.values) {
      wellFormedValue(item);
    }
  }
}
function toolResultToProtoValue(result) {
  if (typeof result === "string") {
    return Value.fromJson(wellFormed(result));
  }
  const json2 = JSON.stringify(result);
  return Value.fromJson(JSON.parse(json2, UNPAIRED_SURROGATE_ESCAPE.test(json2) ? wellFormedReviver : void 0));
}
function coreMessageToProto(msg) {
  const protoMsg = new InferenceCoreMessage();
  protoMsg.role = roleToProto(msg.role);
  applyCursorBillingToProto(protoMsg, msg.providerOptions);
  const lineageTag = msg.providerOptions?.cursor?.lineageTag;
  if (msg.role !== "system" && typeof lineageTag === "string" && lineageTag.length > 0) {
    protoMsg.lineageTag = lineageTag;
  }
  const requestId = msg.providerOptions?.cursor?.requestId;
  if (msg.role === "user" && typeof requestId === "string" && requestId.length > 0) {
    protoMsg.cursorRequestId = wellFormed(requestId);
  }
  if (msg.role === "user") {
    if (typeof msg.content === "string") {
      protoMsg.content = {
        case: "text",
        value: wellFormed(msg.content)
      };
    } else if (Array.isArray(msg.content)) {
      const parts = new InferenceContentParts();
      parts.parts = msg.content.map(p2 => userContentPartToProto(p2));
      protoMsg.content = {
        case: "parts",
        value: parts
      };
    }
  } else if (msg.role === "assistant") {
    applyAssistantProviderOptionsToProto(protoMsg, msg);
    if (typeof msg.content === "string") {
      protoMsg.content = {
        case: "text",
        value: wellFormed(msg.content)
      };
    } else if (Array.isArray(msg.content)) {
      const text4 = assistantContentToProto(msg.content, protoMsg, {
        keepRawToolCallArgs: true
      });
      if (text4 !== void 0) {
        protoMsg.content = {
          case: "text",
          value: text4
        };
      }
    }
  } else if (msg.role === "tool") {
    if (Array.isArray(msg.content)) {
      const cursorToolCallIsError = cursorToolCallIsErrorFromProviderOptions(msg);
      const toolResultContent = new InferenceToolResultContent();
      toolResultContent.parts = msg.content.filter(part => part.type === "tool-result").map(part => {
        const protoPart = new InferenceToolResultPart();
        protoPart.toolCallId = wellFormed(part.toolCallId);
        protoPart.toolName = wellFormed(part.toolName);
        if (part.result !== void 0) {
          protoPart.result = toolResultToProtoValue(part.result);
        }
        if (part.isError) {
          protoPart.isError = true;
        }
        if (cursorToolCallIsError !== void 0) {
          protoPart.cursorToolCallIsError = cursorToolCallIsError;
        }
        if (part.experimental_content !== void 0 && part.experimental_content.length > 0) {
          protoPart.experimentalContent = toolResultExperimentalContentToProto(part.experimental_content);
        }
        protoPart.providerOptions = providerOptionsToProto(part.providerOptions);
        return protoPart;
      });
      protoMsg.content = {
        case: "toolContent",
        value: toolResultContent
      };
    }
  } else if (msg.role === "system") {
    protoMsg.content = {
      case: "text",
      value: wellFormed(msg.content)
    };
    const clearAt = msg.providerOptions?.cursor?.clearAt;
    if (typeof clearAt === "string" && clearAt.length > 0) {
      protoMsg.cursorClearAt = wellFormed(clearAt);
      const insertBefore = msg.providerOptions?.cursor?.fallbackInsertBefore;
      if (typeof insertBefore === "string" && insertBefore.length > 0) {
        protoMsg.cursorFallbackInsertBefore = wellFormed(insertBefore);
      }
    }
  }
  return protoMsg;
}
function getResponsesMetadataFromProviderOptions(msg) {
  const cursorOptions = msg.providerOptions?.cursor;
  const modelProviderMessageId = cursorOptions?.modelProviderMessageId;
  const openaiPhase = cursorOptions?.openaiPhase;
  return {
    modelProviderMessageId: typeof modelProviderMessageId === "string" ? modelProviderMessageId : void 0,
    openaiPhase: typeof openaiPhase === "string" || openaiPhase === null ? openaiPhase : void 0
  };
}
function providerOptionsFromResponsesMetadata(modelProviderMessageId, openaiPhase, openaiPhaseIsNull) {
  if (modelProviderMessageId === void 0 && openaiPhase === void 0 && !openaiPhaseIsNull) {
    return void 0;
  }
  return {
    cursor: {
      ...(modelProviderMessageId !== void 0 ? {
        modelProviderMessageId
      } : {}),
      ...(openaiPhase !== void 0 ? {
        openaiPhase
      } : openaiPhaseIsNull ? {
        openaiPhase: null
      } : {})
    }
  };
}
function applyAssistantProviderOptionsToProto(protoMsg, msg) {
  const responsesMetadata = getResponsesMetadataFromProviderOptions(msg);
  if (responsesMetadata.modelProviderMessageId !== void 0) {
    protoMsg.modelProviderMessageId = wellFormed(responsesMetadata.modelProviderMessageId);
  }
  if (typeof responsesMetadata.openaiPhase === "string") {
    protoMsg.openaiPhase = wellFormed(responsesMetadata.openaiPhase);
  } else if (responsesMetadata.openaiPhase === null) {
    protoMsg.openaiPhaseNull = true;
  }
  const anthropicNativeContent = msg.providerOptions?.cursor?.anthropicNativeContent;
  if (typeof anthropicNativeContent === "string" && anthropicNativeContent.length > 0) {
    protoMsg.anthropicNativeContent = wellFormed(anthropicNativeContent);
  }
}
function assistantProviderOptionsFromProto(msg) {
  const responses = providerOptionsFromResponsesMetadata(msg.modelProviderMessageId, msg.openaiPhase, msg.openaiPhaseNull === true);
  const anthropicNativeContent = msg.anthropicNativeContent;
  if (anthropicNativeContent === void 0 || anthropicNativeContent.length === 0) {
    return responses;
  }
  return {
    cursor: {
      ...responses?.cursor,
      anthropicNativeContent
    }
  };
}
function assistantContentToProto(content, protoMsg, {
  keepRawToolCallArgs
}) {
  const textParts = [];
  const orderedTextParts = [];
  const order = [];
  for (const part of content) {
    if (part.type === "text") {
      const text4 = wellFormed(part.text);
      textParts.push(text4);
      if (text4.length > 0) {
        orderedTextParts.push(text4);
        order.push(InferenceAssistantPartKind.TEXT);
      }
    } else if (part.type === "tool-call") {
      const tc = new InferenceToolCall();
      tc.toolCallId = wellFormed(part.toolCallId);
      tc.toolName = wellFormed(part.toolName);
      const rawToolCallArgs = keepRawToolCallArgs ? part.providerOptions?.cursor?.rawToolCallArgs : void 0;
      applyToolCallArgs(tc, part.args, typeof rawToolCallArgs === "string" ? rawToolCallArgs : void 0);
      protoMsg.toolCalls.push(tc);
      order.push(InferenceAssistantPartKind.TOOL_CALL);
    } else if (part.type === "reasoning") {
      const reasoningPart = part;
      protoMsg.reasoningParts.push(new InferenceReasoningPart({
        isRedacted: false,
        text: wellFormed(reasoningPart.text),
        signature: wellFormed(reasoningPart.signature),
        modelName: wellFormed(getCursorModelName(reasoningPart)),
        lineageTag: getCursorLineageTag(reasoningPart)
      }));
      order.push(InferenceAssistantPartKind.REASONING);
    } else if (part.type === "redacted-reasoning") {
      const reasoningPart = part;
      protoMsg.reasoningParts.push(new InferenceReasoningPart({
        isRedacted: true,
        redactedData: wellFormed(reasoningPart.data),
        modelName: wellFormed(getCursorModelName(reasoningPart)),
        lineageTag: getCursorLineageTag(reasoningPart)
      }));
      order.push(InferenceAssistantPartKind.REASONING);
    }
  }
  if (!isBucketedAssistantPartOrder(order)) {
    protoMsg.assistantPartOrder = order;
    if (orderedTextParts.length > 1) {
      protoMsg.assistantTextParts = orderedTextParts;
    }
  }
  return textParts.length > 0 ? textParts.join("") : void 0;
}
function isBucketedAssistantPartOrder(order) {
  let previousRank = 0;
  let textCount = 0;
  for (const kind of order) {
    const rank = ASSISTANT_PART_KIND_RANK.get(kind) ?? 0;
    if (rank < previousRank) {
      return false;
    }
    if (kind === InferenceAssistantPartKind.TEXT && ++textCount > 1) {
      return false;
    }
    previousRank = rank;
  }
  return true;
}
function textPartsForAssistantPartOrder(msg, text4, onSchemaSkew) {
  const {
    assistantPartOrder,
    assistantTextParts
  } = assistantPartFieldsOf(msg, onSchemaSkew);
  if (assistantPartOrder.length === 0) {
    return void 0;
  }
  let reasoningCount = 0;
  let textCount = 0;
  let toolCallCount3 = 0;
  for (const kind of assistantPartOrder) {
    switch (kind) {
      case InferenceAssistantPartKind.REASONING:
        reasoningCount++;
        break;
      case InferenceAssistantPartKind.TEXT:
        textCount++;
        break;
      case InferenceAssistantPartKind.TOOL_CALL:
        toolCallCount3++;
        break;
      default:
        return void 0;
    }
  }
  if (reasoningCount !== msg.reasoningParts.length || toolCallCount3 !== msg.toolCalls.length) {
    return void 0;
  }
  const fullText = text4 ?? "";
  const textParts = assistantTextParts.length > 0 ? assistantTextParts : fullText.length > 0 ? [fullText] : [];
  if (textParts.length !== textCount || textParts.join("") !== fullText) {
    return void 0;
  }
  return textParts;
}
function assistantPartFieldsOf(msg, onSchemaSkew) {
  const assistantPartOrder = msg.assistantPartOrder;
  const assistantTextParts = msg.assistantTextParts;
  const missingFields = [...(assistantPartOrder === void 0 ? ["assistant_part_order"] : []), ...(assistantTextParts === void 0 ? ["assistant_text_parts"] : [])];
  if (missingFields.length > 0) {
    onSchemaSkew?.({
      missingFields
    });
  }
  return {
    assistantPartOrder: assistantPartOrder ?? [],
    assistantTextParts: assistantTextParts ?? []
  };
}
function reasoningPartFromProto(rp) {
  if (rp.isRedacted) {
    return {
      type: "redacted-reasoning",
      data: rp.redactedData ?? "",
      ...providerOptionsFromReasoningPart(rp)
    };
  }
  return {
    type: "reasoning",
    text: rp.text,
    ...(rp.signature !== void 0 ? {
      signature: rp.signature
    } : {}),
    ...providerOptionsFromReasoningPart(rp)
  };
}