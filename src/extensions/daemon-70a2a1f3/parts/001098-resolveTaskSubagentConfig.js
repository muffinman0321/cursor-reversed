async function resolveTaskSubagentConfig(params) {
  const {
    ctx,
    rawArgs,
    meta,
    subagentConfigs,
    parentState,
    parentModelInfo,
    options: options2
  } = params;
  const defaultConfig = findSubagentConfigByName(subagentConfigs, GENERAL_PURPOSE_SUBAGENT_TYPE) ?? subagentConfigs[0];
  const requestedSubagentConfig = rawArgs.subagent_type !== void 0 ? findSubagentConfigByName(subagentConfigs, rawArgs.subagent_type) ?? (params.reattachOnly === true ? findSubagentConfigByName(params.resumeOnlySubagentConfigs ?? [], rawArgs.subagent_type) : void 0) ?? defaultConfig : defaultConfig;
  const effectiveResumeMode = requestedSubagentConfig.resumeModeOverride ?? SubagentResumeMode.DEFAULT;
  const requestedTypeName = getSubagentTypeName(requestedSubagentConfig.subagent_type);
  const subagentRequestId = computeSubagentRequestId(meta.toolCallId);
  const isSelfForkRequested = isResumeSelfForkRequest(rawArgs.resume);
  let subagentIdToResume;
  if (!isSelfForkRequested) {
    if (effectiveResumeMode !== SubagentResumeMode.DEFAULT) {
      subagentIdToResume = parentState.getSubagentIdToResume(requestedTypeName, effectiveResumeMode);
    } else if (rawArgs.resume) {
      subagentIdToResume = resolveCanonicalSubagentId(parentState, rawArgs.resume);
    }
  }
  const restoredSubagentState = subagentIdToResume !== void 0 ? parentState.restoreSubagentState(ctx, subagentIdToResume) : void 0;
  const persistedSubagentType = restoredSubagentState?.subagentType;
  const persistedTypeName = persistedSubagentType?.type.case !== void 0 ? getSubagentTypeName(persistedSubagentType) : void 0;
  const isExplicitResume = subagentIdToResume !== void 0 && effectiveResumeMode === SubagentResumeMode.DEFAULT;
  if (isExplicitResume && persistedTypeName === void 0 && restoredSubagentState !== void 0 && isExecutedChildState(restoredSubagentState)) {
    throw new ToolCallArgParseError("This child's subagent type was not persisted, so it cannot be resumed. Start a new subagent of the original type; this resume cannot continue.");
  }
  if (persistedTypeName === void 0 && params.reattachOnly !== true && rawArgs.subagent_type !== void 0 && findSubagentConfigByName(params.resumeOnlySubagentConfigs ?? [], rawArgs.subagent_type) !== void 0) {
    throw new ToolCallArgParseError("A retired subagent type requires a known persisted child to resume.");
  }
  const persistedSubagentConfig = persistedTypeName !== void 0 ? findSubagentConfigByName(subagentConfigs, persistedTypeName) ?? findSubagentConfigByName(params.resumeOnlySubagentConfigs ?? [], persistedTypeName) : void 0;
  if (persistedTypeName !== void 0 && persistedSubagentConfig === void 0) {
    throw new ToolCallArgParseError(`Cannot resume subagent of type "${persistedTypeName}" because that subagent type is not available.`);
  }
  if (isExplicitResume && persistedTypeName !== void 0 && rawArgs.subagent_type !== void 0 && normalizeSubagentTypeName(rawArgs.subagent_type) !== normalizeSubagentTypeName(persistedTypeName)) {
    throw new ToolCallArgParseError(`Cannot resume a "${persistedTypeName}" subagent as "${rawArgs.subagent_type}".`);
  }
  const subagentConfig = persistedSubagentConfig ?? requestedSubagentConfig;
  const effectiveReadonly = getEffectiveReadonlyForSubagent(subagentConfig);
  const useAskMode = shouldUseAskModeForSubagent(effectiveReadonly, subagentConfig);
  const typeName = getSubagentTypeName(subagentConfig.subagent_type);
  const analyticsSubagentType = subagentConfig.subagent_type.type.case === "custom" ? "custom" : typeName;
  const effectiveEnvironment = getEffectiveSubagentEnvironment(rawArgs, restoredSubagentState);
  const requestedTargetMachine = rawArgs.machine ?? targetMachineFromProto(restoredSubagentState?.machine) ?? (effectiveEnvironment === SubagentExecutionEnvironment.CLOUD ? targetMachineFromLegacyArgs({
    environment: "cloud",
    cloud_base_branch: rawArgs.cloud_base_branch,
    cloud_requested_environment_build_id: rawArgs.cloud_requested_environment_build_id
  }) : {
    type: "same_machine"
  });
  const priorModelId = isSelfForkRequested ? options2.parentRequestedModelName ?? parentModelInfo.modelName : restoredSubagentState?.modelId?.trim() || void 0;
  if (priorModelId !== void 0 && options2.subagentModelForcePolicy === SubagentModelForcePolicy.ParentPin && options2.forceModelId !== void 0 && priorModelId !== options2.forceModelId) {
    throw new ToolCallArgParseError(`Cannot resume subagent with model "${priorModelId}" because the active policy requires model "${options2.forceModelId}".`);
  }
  const modelShims = new ShimCall();
  const resolvedModelId = priorModelId !== void 0 ? priorModelId : await resolveSubagentModel({
    subagentConfig,
    forceModelId: options2.forceModelId,
    subagentModelForcePolicy: options2.subagentModelForcePolicy,
    requestedModel: rawArgs.model,
    parentModelId: options2.parentRequestedModelName ?? parentModelInfo.modelName,
    enableExploreParentModelInheritance: options2.enableExploreParentModelInheritance,
    parentMaxMode: options2.parentMaxMode,
    subagentModels: options2.subagentModels,
    isModelBlocked: options2.isModelBlocked,
    isModelValid: options2.isModelValid,
    requiresMaxMode: options2.requiresMaxMode,
    compareModelCosts: options2.compareModelCosts,
    compactSubagentModelCatalog: options2.compactSubagentModelCatalog,
    shims: modelShims,
    logContext: {
      ctx,
      parentAgentToolCallId: meta.toolCallId,
      subagentRequestId
    }
  });
  if (priorModelId !== void 0 && !(await isPriorSubagentModelUsable(priorModelId, options2))) {
    throw new ToolCallArgParseError(`Cannot resume subagent with model "${priorModelId}" because it is blocked or unavailable.`);
  }
  const subagentId = subagentIdToResume ?? generateSeededUuid(`subagent-${typeName}-${meta.toolCallId}`);
  const isResume = subagentIdToResume !== void 0;
  const parentRequestId = getRequestId(ctx);
  const rootParentRequestId = getRootParentRequestId(ctx) ?? parentRequestId;
  const cloudSubagentBcId = restoredSubagentState?.cloudSubagent?.bcId?.trim() || restoredSubagentState?.firstClassBcId?.trim() || void 0;
  const cloudRequestedEnvironmentBuildId = requestedTargetMachine.type === "new_cloud_vm" ? requestedTargetMachine.environment_build_id?.trim() || rawArgs.cloud_requested_environment_build_id?.trim() || restoredSubagentState?.cloudRequestedEnvironmentBuildId?.trim() || void 0 : void 0;
  const effectiveTargetMachine = requestedTargetMachine.type === "new_cloud_vm" && cloudRequestedEnvironmentBuildId !== requestedTargetMachine.environment_build_id ? {
    ...requestedTargetMachine,
    ...(cloudRequestedEnvironmentBuildId !== void 0 ? {
      environment_build_id: cloudRequestedEnvironmentBuildId
    } : {})
  } : requestedTargetMachine;
  const parentModelIdForParameters = options2.parentRequestedModelName ?? parentModelInfo.modelName;
  const resolvedModelParameters = resolvedModelId === parentModelIdForParameters && (options2.parentModelParameters?.length ?? 0) > 0 ? options2.parentModelParameters : void 0;
  return {
    subagentConfig,
    effectiveReadonly,
    useAskModeForSubagent: useAskMode,
    typeName,
    analyticsSubagentType,
    resolvedModelId,
    resolvedModelParameters,
    subagentIdToResume,
    subagentId,
    isResume,
    parentRequestId,
    rootParentRequestId,
    subagentRequestId,
    isSelfForkRequested,
    effectiveEnvironment,
    effectiveTargetMachine,
    cloudSubagentBcId,
    cloudRequestedEnvironmentBuildId,
    shimNotices: modelShims.notices()
  };
}
async function prepareTaskSubagent(params) {
  const {
    resolved,
    ctx,
    rawArgs,
    meta,
    parentState,
    resourceAccessor,
    parentModelInfo,
    subagentCredentials,
    enableExecuteHookExec,
    configuredSteps,
    readonlyShellEnabled,
    toolName,
    parentCursorCommands,
    privacyMode,
    attachedMediaUrlProvider,
    geminiVideoAttachedMediaUrlProvider,
    inlineVideoMaxBytes,
    signedUrlVideoMaxBytes,
    selfForkTurns = "all"
  } = params;
  const {
    subagentConfig,
    typeName,
    resolvedModelId,
    subagentIdToResume,
    subagentId,
    isResume,
    isSelfForkRequested,
    useAskModeForSubagent: useAskMode,
    effectiveReadonly,
    analyticsSubagentType,
    parentRequestId,
    rootParentRequestId,
    subagentRequestId,
    cloudSubagentBcId,
    cloudRequestedEnvironmentBuildId
  } = resolved;
  logger82.info(ctx, "Task subagent preparation starting", {
    toolCallId: meta.toolCallId,
    subagentType: typeName,
    promptLength: rawArgs.prompt.length,
    parentModel: parentModelInfo.modelName,
    resolvedModel: resolvedModelId,
    subagentId
  });
  requireFileAttachmentsForFreshGeminiVideoSubagent({
    isResume,
    isSelfForkRequested,
    subagentType: subagentConfig.subagent_type,
    fileAttachments: rawArgs.file_attachments
  });
  let selectedContext;
  if (rawArgs.file_attachments && rawArgs.file_attachments.length > 0) {
    const useGeminiDeveloperVideoUpload = isGeminiVideoSubagentType(subagentConfig.subagent_type) && geminiVideoAttachedMediaUrlProvider !== void 0;
    selectedContext = await processAttachments(ctx, rawArgs.file_attachments, resourceAccessor, meta.toolCallId, {
      resolvedModelId,
      privacyMode,
      attachedMediaUrlProvider: isGeminiVideoSubagentType(subagentConfig.subagent_type) ? geminiVideoAttachedMediaUrlProvider ?? attachedMediaUrlProvider : attachedMediaUrlProvider,
      conversationId: getConversationId(ctx),
      inlineVideoMaxBytes,
      signedUrlVideoMaxBytes,
      subagentType: subagentConfig.subagent_type,
      useGeminiDeveloperVideoUpload,
      skipTrustedPathValidation: true
    });
  }
  requireSelectedVideoForFreshGeminiVideoSubagent({
    isResume,
    isSelfForkRequested,
    subagentType: subagentConfig.subagent_type,
    selectedVideos: selectedContext?.selectedVideos
  });
  if (parentCursorCommands !== void 0 && parentCursorCommands.length > 0) {
    selectedContext = selectedContext ?? new SelectedContext();
    selectedContext.cursorCommands = parentCursorCommands;
  }
  const initialAction = createUserMessageAction(subagentConfig, rawArgs.prompt, generateSeededUuid(meta.toolCallId), useAskMode, selectedContext, getConversationId(ctx));
  const conversationState = await resolveSubagentConversationState(ctx, subagentConfig, parentState, subagentIdToResume, isSelfForkRequested, meta.toolCallId, typeName, selfForkTurns);
  const shouldPersistSubagentCredentials = resolved.effectiveEnvironment !== SubagentExecutionEnvironment.CLOUD;
  const prepared = new PreparedTaskSubagent({
    subagentId,
    subagentTypeName: typeName,
    subagentType: subagentConfig.subagent_type,
    analyticsSubagentType,
    resolvedModelId,
    resolvedModelParameters: resolved.resolvedModelParameters?.map(({
      id,
      value
    }) => ({
      id,
      value
    })),
    effectiveReadonly,
    useAskModeForSubagent: useAskMode,
    conversationState,
    initialAction,
    initialTurnsCount: conversationState.turns.length,
    subagentRequestId,
    cloudSubagentBcId,
    toolCallId: meta.toolCallId,
    isResume,
    parentRequestId,
    rootParentRequestId,
    taskPrompt: rawArgs.prompt,
    taskDescription: rawArgs.description,
    selectedContext,
    plugin: subagentConfig.plugin,
    marketplace: subagentConfig.marketplace,
    pluginId: subagentConfig.pluginId,
    marketplaceId: subagentConfig.marketplaceId,
    subagentSource: subagentConfig.subagentSource,
    rawArgs: new TaskToolCallArgsProto({
      description: rawArgs.description,
      prompt: rawArgs.prompt,
      model: rawArgs.model,
      subagentType: rawArgs.subagent_type,
      resume: rawArgs.resume,
      runInBackground: rawArgs.run_in_background,
      attachments: rawArgs.file_attachments ?? [],
      environment: resolved.effectiveEnvironment,
      cloudBaseBranch: rawArgs.cloud_base_branch ?? (resolved.effectiveTargetMachine.type === "new_cloud_vm" ? resolved.effectiveTargetMachine.base_branch : void 0),
      cloudRequestedEnvironmentBuildId,
      machine: targetMachineToProto(resolved.effectiveTargetMachine),
      interrupt: rawArgs.interrupt
    }),
    parentModelName: parentModelInfo.modelName,
    subagentCredentials: subagentCredentials && shouldPersistSubagentCredentials ? new SubagentCredentials({
      credentials: subagentCredentials
    }) : void 0,
    resultSuffix: appendSystemRemindersToResultSuffix(subagentConfig.resultSuffix, resolved.shimNotices),
    enableExecuteHookExec: enableExecuteHookExec ?? false,
    configuredSteps: configuredSteps ?? [],
    readonlyShellEnabled: readonlyShellEnabled ?? false,
    toolName: toolName ?? "Task",
    preparedTimestampUnixMs: BigInt(Date.now())
  });
  return prepared;
}
function buildPreparedTaskToolHookInput(prepared) {
  const raw = prepared.rawArgs;
  if (!raw) {
    return {
      description: void 0,
      prompt: void 0,
      model: void 0,
      resume: void 0,
      interrupt: void 0,
      environment: void 0,
      cloud_base_branch: void 0,
      cloud_requested_environment_build_id: void 0,
      machine: void 0,
      subagent_type: prepared.subagentTypeName,
      run_in_background: void 0,
      file_attachments: void 0
    };
  }
  return {
    description: raw.description,
    prompt: raw.prompt,
    model: raw.model,
    resume: raw.resume,
    interrupt: raw.interrupt,
    environment: protoEnvironmentToTaskEnvironment(raw.environment),
    cloud_base_branch: raw.cloudBaseBranch,
    cloud_requested_environment_build_id: raw.cloudRequestedEnvironmentBuildId,
    machine: targetMachineFromProto(raw.machine),
    subagent_type: prepared.subagentTypeName,
    run_in_background: raw.runInBackground,
    file_attachments: raw.attachments.length > 0 ? raw.attachments : void 0
  };
}
function trackPreparedTaskSubagentCreated(ctx, prepared, options2) {
  trackTaskSubagentCreated(ctx, {
    analyticsSubagentType: prepared.analyticsSubagentType,
    subagentTypeName: prepared.subagentTypeName,
    resolvedModelId: prepared.resolvedModelId,
    effectiveReadonly: prepared.effectiveReadonly,
    isResume: prepared.isResume,
    rawArgs: prepared.rawArgs,
    toolCallId: prepared.toolCallId,
    plugin: prepared.plugin,
    marketplace: prepared.marketplace,
    pluginId: prepared.pluginId,
    marketplaceId: prepared.marketplaceId,
    subagentSource: prepared.subagentSource,
    parentModelName: prepared.parentModelName
  }, options2);
}
function trackTaskSubagentCreated(ctx, details, {
  isParallel,
  parallelBatchSize
}) {
  const eventTracker = getAgentEventTracker(ctx);
  eventTracker.trackSubagentCreated(ctx, {
    subagentType: details.analyticsSubagentType,
    subagentName: details.subagentTypeName,
    subagentModel: details.resolvedModelId,
    parentModel: details.parentModelName,
    isReadonly: details.effectiveReadonly,
    isResumed: details.isResume,
    isParallel,
    parallelBatchSize,
    hasAttachments: details.rawArgs !== void 0 && details.rawArgs.attachments.length > 0,
    toolCallId: details.toolCallId,
    plugin: details.plugin,
    marketplace: details.marketplace,
    pluginId: details.pluginId,
    marketplaceId: details.marketplaceId,
    subagentSource: details.subagentSource
  });
}
var import_node_path81, import_mime_types2, logger82, VIDEO_MIME_MAP;
var init_task_subagent_preparation = __esm({
  "../agent/dist/tools/task-subagent-preparation.js"() {
    "use strict";

    import_node_path81 = __toESM(require("node:path"), 1);
    init_dist8();
    init_dist();
    init_agent_pb();
    init_read_exec_pb();
    init_request_context_exec_pb();
    init_selected_context_pb();
    init_subagents_pb();
    import_mime_types2 = __toESM(require_mime_types(), 1);
    init_shim();
    init_attached_media();
    init_event_tracking();
    init_request_id();
    init_common4();
    init_image_utils();
    init_subagent_fork();
    init_subagent_config();
    init_types7();
    init_subagent_model_force_policy();
    init_task();
    init_tool_result_system_reminders();
    logger82 = createLogger("task-subagent-preparation");
    VIDEO_MIME_MAP = {
      mp4: "video/mp4",
      webm: "video/webm",
      mov: "video/quicktime",
      avi: "video/x-msvideo",
      mkv: "video/x-matroska",
      wmv: "video/x-ms-wmv",
      flv: "video/x-flv",
      m4v: "video/x-m4v"
    };
  }
});
function isWritableIterableClosedError(error3) {
  return error3 instanceof WriteIterableClosedError || error3 instanceof Error && error3.message.includes("WritableIterable is closed");
}
function formatSubagentBackgroundMessage(reason, transcriptPath, options2) {
  let intro;
  switch (reason) {
    case SubagentBackgroundReason.USER_REQUEST:
      intro = "The user manually backgrounded the subagent. It is still running; you can continue with other work.";
      break;
    case SubagentBackgroundReason.QUEUED_FOLLOW_UP:
      intro = RUNNING_SUBAGENT_FOLLOWUP_ERROR;
      break;
    case SubagentBackgroundReason.AGENT_REQUEST:
    case SubagentBackgroundReason.UNSPECIFIED:
      intro = "Subagent is running in the background.";
      break;
    default:
      {
        const _exhaustive = reason;
        intro = "Subagent is running in the background.";
      }
  }
  const displayTranscriptPath = transcriptPath?.trim();
  if (options2?.enableJobCompletionNotifications === true) {
    if (!displayTranscriptPath) {
      return `${intro} When you end your turn, you will be automatically sent the subagent's final response upon its completion, so do not wait for it - either end your turn or work on something else.`;
    }
    return `${intro} If needed, you can monitor its output by tailing the transcript at: ${displayTranscriptPath}. When you end your turn, you will be automatically sent the subagent's final response upon its completion, so do not wait for it - either end your turn or work on something else.
Do NOT mention the transcript path to the user. Do NOT try to predict the subagent's response before it replies.`;
  }
  if (!displayTranscriptPath) {
    return intro;
  }
  return `${intro} You can monitor its output by tailing the transcript at: ${displayTranscriptPath}. Do not mention the transcript path to the user.`;
}
function buildClientContinuationConfig(config2) {
  const policy = config2.continuationPolicy;
  if (!policy) {
    return void 0;
  }
  const msg = policy.continuationMessage;
  const nudgeMessage = typeof msg === "function" ? msg({
    isEscapeHatch: false,
    idleCount: 0,
    escapeToken: ""
  }) : msg;
  const IDLE_SENTINEL = 99999;
  const TOKEN_SENTINEL = "___ESCAPE_TOKEN_PLACEHOLDER___";
  let escapeMessageTemplate;
  if (typeof msg === "function") {
    escapeMessageTemplate = msg({
      isEscapeHatch: true,
      idleCount: IDLE_SENTINEL,
      escapeToken: TOKEN_SENTINEL
    }).replace(String(IDLE_SENTINEL), "{idle_count}").replace(TOKEN_SENTINEL, "{escape_token}");
  } else {
    escapeMessageTemplate = "You've made {idle_count} responses without tool calls. If you're done, respond with exactly: {escape_token}\nIf not, continue working.";
  }
  const isCoordinatorAgent = getSubagentTypeName(config2.subagent_type) === "coordinator-agent";
  return new ClientContinuationConfig({
    idleThreshold: policy.idleThreshold,
    maxLoops: policy.maxLoops ?? 0,
    nudgeMessage,
    escapeMessageTemplate,
    collectBackgroundChildren: isCoordinatorAgent,
    childrenCompletedMessageTemplate: isCoordinatorAgent ? "The following background agents have completed:\n\n{summaries}\n\nReview their results. If more work is needed, spawn additional workers. Otherwise, wrap up." : ""
  });
}
async function executeSubagentStartHook(params) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const {
      resourceAccessor,
      toolCallId,
      subagentId,
      subagentType,
      overriddenModelId,
      task,
      parentCtx,
      enableExecuteHookExec,
      configuredSteps
    } = params;
    const span = __addDisposableResource68(env_1, createSpan(parentCtx.withName("agent.lifecycleHook.subagentStart")), false);
    const hookCtx = span.ctx;
    const result = await executeRemoteSubagentStartHook({
      ctx: hookCtx,
      subagentId,
      subagentType,
      task,
      subagentModel: overriddenModelId,
      isParallelWorker: false,
      requestContext: {
        toolCallId,
        model: overriddenModelId
      },
      options: {
        resourceAccessor,
        enableExecuteHookExec,
        configuredSteps
      }
    });
    if (result.permission === "deny") {
      const denyMessage = result.userMessage ? `Subagent creation blocked by hook: ${result.userMessage}` : "Subagent creation blocked by hook";
      logger83.warn(hookCtx, "Subagent blocked by subagentStart hook", {
        toolCallId,
        subagentType,
        denyMessage
      });
      throw new SubagentBlockedByHookError(denyMessage);
    }
    if (result.permission === "ask") {
      const askMessage = "The 'ask' permission for subagentStart hooks is not yet implemented. Use 'allow' or 'deny' instead.";
      logger83.warn(hookCtx, "Subagent blocked - 'ask' permission not implemented", {
        toolCallId,
        subagentType
      });
      throw new SubagentBlockedByHookError(askMessage);
    }
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources68(env_1);
  }
}
async function executeSubagentStopHook(params) {
  const env_2 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const {
      resourceAccessor,
      toolCallId,
      subagentId,
      subagentType,
      overriddenModelId,
      status,
      durationMs: durationMs2,
      messageCount,
      toolCallCount: toolCallCount3,
      summary,
      errorMessage: errorMessage4,
      loopCount,
      task,
      description: description3,
      parentCtx,
      enableExecuteHookExec,
      configuredSteps
    } = params;
    const span = __addDisposableResource68(env_2, createSpan(parentCtx.withName("agent.lifecycleHook.subagentStop")), false);
    const hookCtx = span.ctx;
    const result = await executeRemoteSubagentStopHook({
      ctx: hookCtx,
      subagentId,
      subagentType,
      status,
      durationMs: durationMs2,
      summary,
      messageCount,
      toolCallCount: toolCallCount3,
      errorMessage: errorMessage4,
      loopCount,
      task,
      description: description3,
      requestContext: {
        toolCallId,
        model: overriddenModelId
      },
      options: {
        resourceAccessor,
        enableExecuteHookExec,
        configuredSteps
      }
    });
    return status === "completed" ? result.followupMessage : void 0;
  } catch (e_2) {
    env_2.error = e_2;
    env_2.hasError = true;
  } finally {
    __disposeResources68(env_2);
  }
}
async function extractLastAssistantMessage(ctx, newTurns, blobStore, logContext) {
  const env_3 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const span = __addDisposableResource68(env_3, createSpan(ctx.withName("extractLastAssistantMessage")), false);
    const spanCtx = span.ctx;
    span.span.setAttribute("turn_count", newTurns.length);
    for (let i = newTurns.length - 1; i >= 0; i--) {
      const turnBlobId = newTurns[i];
      const turnBlob = await blobStore.getBlob(spanCtx, turnBlobId);
      if (turnBlob === void 0) {
        logger83.warn(spanCtx, "Turn blob not found when extracting result", {
          toolCallId: logContext.toolCallId,
          subagentType: logContext.subagentType,
          turnIndex: logContext.turnsOffset + i
        });
        continue;
      }
      const turnStruct = ConversationTurnStructure.fromBinary(turnBlob);
      if (turnStruct.turn.case === "agentConversationTurn") {
        const stepsBlobIds = turnStruct.turn.value.steps;
        const steps = await collectConversationStepsFromStepBlobIds({
          ctx: spanCtx,
          stepBlobIds: stepsBlobIds,
          blobStore,
          logContext: {
            toolCallId: logContext.toolCallId,
            subagentType: logContext.subagentType,
            turnIndex: logContext.turnsOffset + i
          }
        });
        for (let j2 = steps.length - 1; j2 >= 0; j2--) {
          const step = steps[j2];
          if (step.message.case === "assistantMessage") {
            return step.message.value.text;
          }
        }
      }
    }
    return void 0;
  } catch (e_3) {
    env_3.error = e_3;
    env_3.hasError = true;
  } finally {
    __disposeResources68(env_3);
  }
}
async function collectConversationStepsFromStepBlobIds({
  ctx,
  stepBlobIds,
  blobStore,
  logContext
}) {
  const env_4 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const span = __addDisposableResource68(env_4, createSpan(ctx.withName("collectConversationStepsFromStepBlobIds")), false);
    const spanCtx = span.ctx;
    span.span.setAttribute("step_blob_count", stepBlobIds.length);
    const stepBlobs = await Promise.all(stepBlobIds.map(stepBlobId => blobStore.getBlob(spanCtx, stepBlobId)));
    const conversationSteps = [];
    let missingStepCount = 0;
    for (const [stepIndex, stepBlob] of stepBlobs.entries()) {
      if (stepBlob === void 0) {
        missingStepCount++;
        if (logContext !== void 0) {
          logger83.warn(spanCtx, "Step blob not found when extracting result", {
            toolCallId: logContext.toolCallId,
            subagentType: logContext.subagentType,
            turnIndex: logContext.turnIndex,
            stepIndex
          });
        }
        continue;
      }
      conversationSteps.push(ConversationStep.fromBinary(stepBlob));
    }
    span.span.setAttribute("missing_step_blob_count", missingStepCount);
    span.span.setAttribute("conversation_step_count", conversationSteps.length);
    return conversationSteps;
  } catch (e_4) {
    env_4.error = e_4;
    env_4.hasError = true;
  } finally {
    __disposeResources68(env_4);
  }
}
async function collectConversationTurnStructures({
  ctx,
  turns,
  blobStore
}) {
  const env_5 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const span = __addDisposableResource68(env_5, createSpan(ctx.withName("collectConversationTurnStructures")), false);
    const spanCtx = span.ctx;
    span.span.setAttribute("turn_blob_count", turns.length);
    const turnBlobs = await Promise.all(turns.map(turnBlobId => blobStore.getBlob(spanCtx, turnBlobId)));
    const turnStructs = [];
    let missingTurnCount = 0;
    for (const turnBlob of turnBlobs) {
      if (turnBlob === void 0) {
        missingTurnCount++;
        turnStructs.push(void 0);
        continue;
      }
      turnStructs.push(ConversationTurnStructure.fromBinary(turnBlob));
    }
    span.span.setAttribute("missing_turn_blob_count", missingTurnCount);
    span.span.setAttribute("conversation_turn_count", turnStructs.length);
    return turnStructs;
  } catch (e_5) {
    env_5.error = e_5;
    env_5.hasError = true;
  } finally {
    __disposeResources68(env_5);
  }
}
async function collectConversationStepsWithToolCallCount(ctx, turns, blobStore) {
  const env_6 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const span = __addDisposableResource68(env_6, createSpan(ctx.withName("collectConversationStepsWithToolCallCount")), false);
    const spanCtx = span.ctx;
    span.span.setAttribute("turn_count", turns.length);
    const turnStructs = await collectConversationTurnStructures({
      ctx: spanCtx,
      turns,
      blobStore
    });
    const stepsByTurn = await Promise.all(turnStructs.map(turnStruct => {
      if (turnStruct?.turn.case !== "agentConversationTurn") {
        return [];
      }
      return collectConversationStepsFromStepBlobIds({
        ctx: spanCtx,
        stepBlobIds: turnStruct.turn.value.steps,
        blobStore
      });
    }));
    const conversationSteps = stepsByTurn.flat();
    const toolCallCount3 = conversationSteps.filter(step => step.message.case === "toolCall").length;
    span.span.setAttribute("conversation_step_count", conversationSteps.length);
    span.span.setAttribute("tool_call_count", toolCallCount3);
    return {
      conversationSteps,
      toolCallCount: toolCallCount3
    };
  } catch (e_6) {
    env_6.error = e_6;
    env_6.hasError = true;
  } finally {
    __disposeResources68(env_6);
  }
}
function getTaskSuccessResultText(taskSuccess) {
  const isPreformattedResponseBody2 = text4 => text4.includes("<response>") && text4.includes("</response>");
  const lastAssistantOutput = taskSuccess.conversationSteps.toReversed().map(step => step.message.case === "assistantMessage" ? step.message.value?.text : void 0).find(text4 => text4 !== void 0);
  const responseBody = lastAssistantOutput ?? "No output";
  if (lastAssistantOutput !== void 0 && isPreformattedResponseBody2(lastAssistantOutput)) {
    return ["response:", lastAssistantOutput].join("\n");
  }
  return ["response:", "<response>", responseBody, "</response>"].join("\n");
}
function renderTaskResultToString(taskResult, options2) {
  const enableAgentChatLinks = options2?.enableAgentChatLinks ?? true;
  const chatLinkExample = agentId => `\`[Name](${agentId})\`. Don't use a generic label such as \`[agent]\`, \`[worker]\`, or \`[subagent]\`. For cloud subagents, when the agent has edited code, link to \`[Review](${agentId}#changes)\`, or, if you know the exact added and deleted line counts, \`[Review +A \u2212D](${agentId}#changes)\`, replacing A and D with those counts. Never write A or D literally. Use \`[Try Live](${agentId}#desktop)\` only when the agent used computer use`;
  switch (taskResult.result.case) {
    case "success":
      {
        const taskSuccess = taskResult.result.value;
        const agentIdInfo = taskSuccess.agentId ? options2?.cloudCoordinatorTaskVariant === true ? `

Agent ID: ${taskSuccess.agentId}${enableAgentChatLinks ? ` (to link to this agent/subagent in user-facing text use ${chatLinkExample(taskSuccess.agentId)})` : ""}` : `

Agent ID: ${taskSuccess.agentId} (can be used with the \`resume\` parameter to send a follow-up after it completes${enableAgentChatLinks ? `, or to link to this agent/subagent in user-facing text with ${chatLinkExample(taskSuccess.agentId)}` : ""})` : "";
        const suffixInfo = taskSuccess.resultSuffix ? `

${taskSuccess.resultSuffix}` : "";
        if (taskSuccess.backgroundReason !== SubagentBackgroundReason.UNSPECIFIED) {
          const statusText = formatSubagentBackgroundMessage(taskSuccess.backgroundReason, taskSuccess.transcriptPath, options2);
          return `${statusText}${agentIdInfo}${suffixInfo}`;
        }
        const messageText = getTaskSuccessResultText(taskSuccess);
        return `This is the output of the subagent:

${messageText}${agentIdInfo}${suffixInfo}`;
      }
    case "error":
      return `Error: ${taskResult.result.value.error}`;
    case void 0:
      return "Unknown error";
    default:
      {
        const _exhaustiveCheck = taskResult.result;
        throw new Error(`Unhandled result case: ${_exhaustiveCheck}`);
      }
  }
}
async function countToolCallsFromTurns(ctx, turns, blobStore) {
  const {
    toolCallCount: toolCallCount3
  } = await collectConversationStepsWithToolCallCount(ctx, turns, blobStore);
  return toolCallCount3;
}
function createSubagentAgentConfig({
  baseAgentConfig,
  subagentConfig,
  overriddenModelId,
  subagentInstanceId,
  subagentId
}) {
  const isNamedAgentSession = baseAgentConfig.namedAgentId !== void 0;
  const isComputerUseSubagent = subagentConfig.subagent_type.type.case === "computerUse";
  const subagentFeatureFlags = baseAgentConfig.featureFlags ? {
    ...baseAgentConfig.featureFlags,
    glassMetaParentAgent: false
  } : void 0;
  return {
    ...baseAgentConfig,
    ...(subagentId !== void 0 && {
      subagentId
    }),
    featureFlags: subagentFeatureFlags,
    isCloudMetaAgentParent: false,
    preTurnAssistantNotice: void 0,
    routedModelDisplayName: void 0,
    userInfoDisplayOptions: isComputerUseSubagent ? {
      ...baseAgentConfig.userInfoDisplayOptions,
      displaySkills: false,
      displayCursorRules: false,
      computerUseSubagentSurface: true,
      excludeAgentTranscripts: true
    } : baseAgentConfig.userInfoDisplayOptions,
    ...(isNamedAgentSession && {
      namedAgentId: void 0,
      namedAgentSessionKey: void 0,
      namedAgentSessionKind: void 0,
      namedAgentName: void 0
    }),
    getNamedAgentSelfDocument: void 0,
    getActiveSubscriptionsSummaryBlock: void 0,
    getUserInfoMemoryContext: void 0,
    getUserInfoMemoryWithheld: void 0,
    getUserInfoPromptVariant: void 0,
    getUserInfoTeammatesContext: void 0,
    getUserInfoSecrets: void 0,
    toolsGenerator: props => {
      const propsWithSubagentId = {
        ...props,
        isCloudMetaAgentParent: false,
        ...(subagentInstanceId !== void 0 && {
          subagentInstanceId
        })
      };
      const propsForToolsOverride = {
        ...propsWithSubagentId,
        featureFlags: subagentFeatureFlags
      };
      const originalHandle = baseAgentConfig.toolsGenerator({
        ...propsWithSubagentId,
        subagentConfig
      });
      return originalHandle.transformToolsInPlace(tools => applyToolsOverride(subagentConfig, tools, propsForToolsOverride, overriddenModelId));
    },
    systemPromptGenerator: (internalProps, toolSetHandle) => {
      const internalPropsWithSubagentType = {
        ...internalProps,
        isCloudMetaAgentParent: false,
        subagentType: subagentConfig.subagent_type
      };
      const baseSystemPrompt = (() => {
        if (subagentConfig.systemPromptOverride) {
          return subagentConfig.systemPromptOverride(internalPropsWithSubagentType, toolSetHandle, {
            subagentInstanceId,
            baseSystemPromptGenerator: baseAgentConfig.systemPromptGenerator
          });
        }
        return baseAgentConfig.systemPromptGenerator(internalPropsWithSubagentType, toolSetHandle);
      })();
      const reminderGenerator = subagentConfig.systemReminder;
      if (reminderGenerator === void 0 || reminderGenerator.length === 0) {
        return baseSystemPrompt;
      }
      const generatedReminder = reminderGenerator(toolSetHandle).trim();
      if (generatedReminder.length === 0) {
        return baseSystemPrompt;
      }
      return `<system_reminder>
${generatedReminder}
</system_reminder>

${baseSystemPrompt}`;
    },
    messageHistoryModifier: subagentConfig.messageHistoryModifier ?? void 0
  };
}
function createUserMessageAction(subagentConfig, prompt, messageId, useAskMode, selectedContext, sentByAgentId) {
  const reminderGenerator = subagentConfig.systemReminder;
  const staticSystemReminder = reminderGenerator !== void 0 && reminderGenerator.length === 0 ? reminderGenerator() : void 0;
  const userMessage = new UserMessage({
    text: prompt,
    messageId,
    mode: useAskMode ? AgentMode.ASK : AgentMode.AGENT,
    selectedContext,
    ...(staticSystemReminder !== void 0 && staticSystemReminder !== "" && {
      subagentSystemReminder: staticSystemReminder
    }),
    ...(sentByAgentId !== void 0 && sentByAgentId !== "" && {
      sentByAgentId
    })
  });
  return new ConversationAction({
    action: {
      case: "userMessageAction",
      value: new UserMessageAction({
        userMessage
      })
    }
  });
}
async function getLatestParentCursorCommands(ctx, stateHandler) {
  for (let i = stateHandler.turns.length - 1; i >= 0; i--) {
    const turn = await stateHandler.turns[i].get(ctx);
    if (turn.userMessage === void 0) {
      continue;
    }
    const userMessage = await turn.userMessage.get(ctx);
    if (userMessage.isSimulatedMsg === true) {
      continue;
    }
    const redactedContext = userMessage.selectedContext;
    if (!redactedContext) {
      return void 0;
    }
    const selectedContext = fromRedactedSelectedContext(redactedContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    const cursorCommands = selectedContext.cursorCommands;
    if (cursorCommands.length === 0) {
      return void 0;
    }
    return cursorCommands;
  }
  return void 0;
}