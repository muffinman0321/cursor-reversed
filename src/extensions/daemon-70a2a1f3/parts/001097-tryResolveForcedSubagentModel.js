async function tryResolveForcedSubagentModel(args) {
  const {
    subagentModelForcePolicy,
    forceModelId,
    userRequestedModelId,
    isModelBlocked,
    isModelValid,
    isMaxModeCompatible,
    logForcedModel
  } = args;
  switch (subagentModelForcePolicy) {
    case SubagentModelForcePolicy.RequestBasedComposer:
      {
        if (forceModelId === void 0) {
          return void 0;
        }
        const userSelectedForcedComposerModelId = userRequestedModelId !== void 0 && isBuiltInComposerSubagentSlug(userRequestedModelId) && !isModelBlocked(userRequestedModelId) && isModelValid(userRequestedModelId) && (await isMaxModeCompatible(userRequestedModelId)) ? userRequestedModelId : void 0;
        if (userSelectedForcedComposerModelId !== void 0) {
          return logForcedModel({
            candidateModelId: userSelectedForcedComposerModelId,
            modelResolutionReason: "force_model_user_composer_selection",
            reasonDetails: {
              forceModelId,
              userSelectedForcedComposerModelId,
              subagentModelForcePolicy
            }
          });
        }
        return resolvePinnedForceModelId({
          forceModelId,
          subagentModelForcePolicy,
          isModelBlocked,
          isMaxModeCompatible,
          logForcedModel
        });
      }
    case SubagentModelForcePolicy.ParentPin:
      return resolvePinnedForceModelId({
        forceModelId,
        subagentModelForcePolicy,
        isModelBlocked,
        isMaxModeCompatible,
        logForcedModel
      });
    case SubagentModelForcePolicy.None:
      return void 0;
    default:
      {
        const _exhaustive = subagentModelForcePolicy;
        throw new Error(`Unhandled subagent model force policy: ${String(_exhaustive)}`);
      }
  }
}
var init_subagent_forced_model_resolution = __esm({
  "../agent/dist/tools/subagent-forced-model-resolution.js"() {
    "use strict";

    init_composer_subagent_resolution();
    init_subagent_model_force_policy();
  }
});
var SubagentRegistry, subagentRegistryResource;
var init_subagent_registry = __esm({
  "../agent/dist/tools/subagent-registry.js"() {
    "use strict";

    init_dist8();
    SubagentRegistry = class {
      constructor() {
        this.subagents = new Map();
        this.toolCallIdToSubagentId = new Map();
      }
      get lastAbortOptions() {
        return this._lastAbortOptions;
      }
      register(id, handle, toolCallId) {
        if (this.subagents.has(id)) {
          const prev = this.subagents.get(id);
          this.subagents.delete(id);
          for (const [tcId, subId] of this.toolCallIdToSubagentId) {
            if (subId === id) {
              this.toolCallIdToSubagentId.delete(tcId);
              break;
            }
          }
          prev.cancel();
        }
        this.subagents.set(id, handle);
        if (toolCallId !== void 0) {
          this.toolCallIdToSubagentId.set(toolCallId, id);
        }
      }
      cancel(id, options2) {
        this._lastAbortOptions = options2;
        let handle = this.subagents.get(id);
        let subagentIdToDelete = id;
        if (handle === void 0) {
          const subagentId = this.toolCallIdToSubagentId.get(id);
          if (subagentId !== void 0) {
            handle = this.subagents.get(subagentId);
            subagentIdToDelete = subagentId;
            this.toolCallIdToSubagentId.delete(id);
          }
        }
        if (handle !== void 0) {
          try {
            handle.cancel(options2);
          } finally {
            this.subagents.delete(subagentIdToDelete);
            for (const [tcId, subId] of this.toolCallIdToSubagentId) {
              if (subId === subagentIdToDelete) {
                this.toolCallIdToSubagentId.delete(tcId);
                break;
              }
            }
          }
        }
      }
      cleanup(id) {
        this.subagents.delete(id);
        for (const [tcId, subId] of this.toolCallIdToSubagentId) {
          if (subId === id) {
            this.toolCallIdToSubagentId.delete(tcId);
            break;
          }
        }
      }
      get(id) {
        return this.subagents.get(id);
      }
      has(id) {
        return this.subagents.has(id);
      }
      get size() {
        return this.subagents.size;
      }
      cancelAll(options2) {
        this._lastAbortOptions = options2;
        const excludeToolCallIds = new Set(options2?.excludeToolCallIds ?? []);
        const excludedSubagentIds = new Set();
        for (const toolCallId of excludeToolCallIds) {
          const subagentId = this.toolCallIdToSubagentId.get(toolCallId);
          if (subagentId !== void 0) {
            excludedSubagentIds.add(subagentId);
          }
        }
        const entries = Array.from(this.subagents.entries()).filter(([subagentId]) => !excludedSubagentIds.has(subagentId));
        for (const [subagentId] of entries) {
          this.subagents.delete(subagentId);
          for (const [tcId, mappedSubagentId] of this.toolCallIdToSubagentId) {
            if (mappedSubagentId === subagentId) {
              this.toolCallIdToSubagentId.delete(tcId);
              break;
            }
          }
        }
        for (const [, handle] of entries) {
          try {
            handle.cancel(options2);
          } catch {}
        }
      }
    };
    subagentRegistryResource = createResource("agent/subagent-registry", _remoteExecManager => {
      return new SubagentRegistry();
    }, (_implementation, _controlledExecManager) => {});
  }
});
async function resolveRequestedSubagentModel(args) {
  const {
    modelArg,
    subagentModels,
    inheritableParentModelId,
    composerHintRunsComposer,
    isModelValid,
    isModelBlocked,
    isMaxModeCompatible
  } = args;
  const usableModelId = async resolution2 => {
    if (!("modelId" in resolution2)) return void 0;
    const {
      modelId: modelId2
    } = resolution2;
    return (resolution2.kind === "parent" || isModelValid(modelId2)) && !isModelBlocked(modelId2) && (await isMaxModeCompatible(modelId2)) ? modelId2 : void 0;
  };
  const resolution = resolveTaskModelArg(modelArg, subagentModels, inheritableParentModelId);
  if (resolution.kind === "composer_hint" && resolution.withoutFastSuffix !== void 0) {
    const retry2 = resolveTaskModelArg(resolution.withoutFastSuffix, subagentModels, inheritableParentModelId);
    const retryModelId = retry2.kind === "composer_hint" ? void 0 : await usableModelId(retry2);
    if (retryModelId !== void 0) {
      return {
        kind: "run",
        modelId: retryModelId,
        route: "fast_suffix_dropped"
      };
    }
    if (composerHintRunsComposer) {
      return {
        kind: "invalid"
      };
    }
  }
  const modelId = await usableModelId(resolution);
  if (modelId !== void 0) {
    const route = "spelling" in resolution ? resolution.spelling : modelId === modelArg ? "exact" : "composer_hint";
    return {
      kind: "run",
      modelId,
      route
    };
  }
  if (modelArg.toLowerCase() === "fast") {
    return {
      kind: "ignore_fast",
      unusableModelId: "modelId" in resolution ? resolution.modelId : void 0
    };
  }
  return {
    kind: "invalid"
  };
}
var init_subagent_requested_model_resolution = __esm({
  "../agent/dist/tools/subagent-requested-model-resolution.js"() {
    "use strict";

    init_composer_subagent_resolution();
  }
});
async function processSubagentIterationSuccess(currentState, turnsAtStartOfIteration, iterState, completionCtx, deps, persistState, subagentType) {
  const {
    ctx,
    blobStore,
    registry: registry2
  } = deps;
  const {
    subagentId,
    subagentRequestId,
    toolCallId,
    typeName,
    overriddenModelId,
    executionStartTime
  } = completionCtx;
  const runStreamDurationMs = Date.now() - executionStartTime;
  logger81.info(ctx, "Subagent runStream completed", {
    toolCallId,
    subagentType: typeName,
    durationMs: runStreamDurationMs,
    finalTurnsCount: currentState.turns.length,
    loopCount: iterState.loopCount,
    subagentId,
    subagentRequestId
  });
  persistState(ctx, subagentId, subagentType, new SubagentPersistedState({
    conversationState: currentState,
    modelId: overriddenModelId
  }));
  logger81.info(ctx, "Persisted subagent state", {
    toolCallId,
    subagentType: typeName,
    subagentId,
    subagentRequestId
  });
  const newTurns = currentState.turns.slice(turnsAtStartOfIteration);
  const lastAssistant = await extractLastAssistantMessage(ctx, newTurns, blobStore, {
    toolCallId,
    subagentType: typeName,
    turnsOffset: turnsAtStartOfIteration
  });
  const toolCallCount3 = await countToolCallsFromTurns(ctx, newTurns, blobStore);
  const totalDurationMs = Date.now() - executionStartTime;
  if (lastAssistant === void 0) {
    logger81.warn(ctx, "Subagent completed without an assistant message", {
      toolCallId,
      subagentType: typeName,
      durationMs: totalDurationMs,
      newTurnsCount: newTurns.length,
      totalTurnsCount: currentState.turns.length,
      toolCallCount: toolCallCount3,
      subagentId,
      subagentRequestId
    });
  }
  logger81.info(ctx, "Subagent runStream iteration completed", {
    toolCallId,
    subagentType: typeName,
    durationMs: totalDurationMs,
    newTurnsCount: newTurns.length,
    totalTurnsCount: currentState.turns.length,
    lastAssistantLength: lastAssistant?.length ?? 0,
    loopCount: iterState.loopCount,
    subagentId,
    subagentRequestId
  });
  let followupMessage;
  try {
    followupMessage = await executeSubagentStopHook({
      ...deps.hookContext,
      status: "completed",
      durationMs: totalDurationMs,
      messageCount: currentState.turns.length,
      toolCallCount: toolCallCount3,
      summary: lastAssistant,
      loopCount: iterState.loopCount,
      task: completionCtx.rawArgsPrompt,
      description: completionCtx.rawArgsDescription
    });
    iterState.subagentStopCalled = true;
  } catch (hookError) {
    iterState.subagentStopCalled = true;
    logger81.error(ctx, "Error executing subagentStop hook (success case)", hookError, {
      toolCallId,
      subagentType: typeName,
      subagentId,
      subagentRequestId
    });
  }
  if (followupMessage !== void 0 && followupMessage.length > 0) {
    logger81.info(ctx, "SubagentStop hook returned followup message, continuing subagent", {
      toolCallId,
      subagentType: typeName,
      loopCount: iterState.loopCount + 1,
      followupMessageLength: followupMessage.length,
      subagentId,
      subagentRequestId
    });
    iterState.loopCount++;
    const nextAction = buildFollowupAction({
      followupMessage,
      toolCallId,
      loopCount: iterState.loopCount,
      useAskMode: completionCtx.useAskModeForSubagent,
      selectedContext: completionCtx.selectedContext
    });
    return {
      shouldContinue: true,
      nextAction
    };
  }
  return buildFinalResult(currentState, iterState, completionCtx, deps);
}
function buildFollowupAction({
  followupMessage,
  toolCallId,
  loopCount,
  useAskMode,
  selectedContext
}) {
  return new ConversationAction({
    action: {
      case: "userMessageAction",
      value: new UserMessageAction({
        userMessage: new UserMessage({
          text: followupMessage,
          messageId: generateSeededUuid(`${toolCallId}-followup-${loopCount}`),
          mode: useAskMode ? AgentMode.ASK : AgentMode.AGENT,
          selectedContext
        })
      })
    }
  });
}
async function buildFinalResult(currentState, _iterState, completionCtx, deps) {
  const {
    ctx,
    blobStore,
    registry: registry2
  } = deps;
  const {
    subagentId,
    analyticsSubagentType,
    overriddenModelId,
    effectiveReadonly,
    isParallel,
    initialTurnsCount,
    executionStartTime,
    toolCallId,
    parentModelName,
    resultSuffix,
    plugin,
    marketplace,
    pluginId,
    marketplaceId
  } = completionCtx;
  const allNewTurns = currentState.turns.slice(initialTurnsCount);
  const {
    conversationSteps: allConversationSteps,
    toolCallCount: finalToolCallCount
  } = await collectConversationStepsWithToolCallCount(ctx, allNewTurns, blobStore);
  const finalDurationMs = Date.now() - executionStartTime;
  const eventTracker = getAgentEventTracker(ctx);
  eventTracker.trackSubagentCompleted(ctx, {
    subagentType: analyticsSubagentType,
    subagentModel: overriddenModelId,
    parentModel: parentModelName,
    status: "success",
    durationMs: finalDurationMs,
    messageCount: allNewTurns.length,
    toolCallCount: finalToolCallCount,
    isReadonly: effectiveReadonly,
    isParallel,
    toolCallId,
    plugin,
    marketplace,
    pluginId,
    marketplaceId
  });
  registry2.cleanup(subagentId);
  const successResult3 = new TaskResult({
    result: {
      case: "success",
      value: new TaskSuccess({
        conversationSteps: allConversationSteps,
        agentId: subagentId,
        durationMs: BigInt(finalDurationMs),
        resultSuffix
      })
    }
  });
  if (deps.enableTaskToolHooksExec) {
    try {
      await executeRemotePostToolUseHook({
        ctx,
        toolName: deps.toolName,
        toolInput: deps.postToolUseHookInput,
        toolOutput: JSON.stringify({
          status: "success",
          agentId: subagentId,
          durationMs: finalDurationMs,
          messageCount: allNewTurns.length,
          toolCallCount: finalToolCallCount
        }),
        durationMs: finalDurationMs,
        requestContext: {
          toolCallId,
          model: overriddenModelId
        },
        options: {
          resourceAccessor: deps.resourceAccessor,
          enableExecuteHookExec: deps.enableTaskToolHooksExec,
          configuredSteps: deps.configuredSteps
        }
      });
    } catch (hookError) {
      logger81.error(ctx, "Error executing postToolUse hook", hookError, {
        toolCallId,
        subagentType: completionCtx.typeName,
        subagentId
      });
    }
  }
  return {
    shouldContinue: false,
    finalResult: successResult3
  };
}
async function handleSubagentRunStreamError(runStreamError, currentState, iterState, completionCtx, deps, subagentCtxCanceled, abortOptions) {
  const {
    ctx
  } = deps;
  const {
    subagentId,
    subagentRequestId,
    toolCallId,
    typeName,
    overriddenModelId,
    executionStartTime
  } = completionCtx;
  const durationMs2 = Date.now() - executionStartTime;
  const isIntentionalAbort = subagentCtxCanceled && abortOptions?.intentional === true;
  const logData = {
    toolCallId,
    subagentType: typeName,
    modelId: overriddenModelId,
    durationMs: durationMs2,
    subagentId,
    subagentRequestId,
    intentionalAbort: isIntentionalAbort,
    abortReason: abortOptions?.reason,
    errorName: runStreamError instanceof Error ? runStreamError.name : "unknown",
    errorMessage: runStreamError instanceof Error ? runStreamError.message : String(runStreamError),
    errorStack: runStreamError instanceof Error ? runStreamError.stack : void 0
  };
  if (isIntentionalAbort) {
    logger81.info(ctx, "Subagent runStream aborted (intentional cancellation)", logData);
  } else {
    logger81.error(ctx, "Subagent runStream failed with exception", runStreamError, logData);
  }
  try {
    await executeSubagentStopHook({
      ...deps.hookContext,
      status: "error",
      durationMs: durationMs2,
      messageCount: currentState.turns.length,
      toolCallCount: 0,
      errorMessage: runStreamError instanceof Error ? runStreamError.message : String(runStreamError),
      loopCount: iterState.loopCount,
      task: completionCtx.rawArgsPrompt,
      description: completionCtx.rawArgsDescription
    });
    iterState.subagentStopCalled = true;
  } catch (hookError) {
    iterState.subagentStopCalled = true;
    logger81.error(ctx, "Error executing subagentStop hook (error case)", hookError, {
      toolCallId,
      subagentType: typeName,
      subagentId,
      subagentRequestId
    });
  }
  throw runStreamError;
}
async function handleSubagentExecutionError(error3, state, iterState, completionCtx, deps, subagentCtxCanceled, abortOptions) {
  const {
    ctx,
    registry: registry2
  } = deps;
  const {
    subagentId,
    subagentRequestId,
    toolCallId,
    typeName,
    analyticsSubagentType,
    overriddenModelId,
    effectiveReadonly,
    isParallel,
    executionStartTime,
    parentModelName,
    plugin,
    marketplace,
    pluginId,
    marketplaceId
  } = completionCtx;
  const durationMs2 = Date.now() - executionStartTime;
  const isIntentionalTaskAbort = subagentCtxCanceled && abortOptions?.intentional === true;
  const taskErrorLogData = {
    toolCallId,
    subagentType: typeName,
    durationMs: durationMs2,
    subagentId,
    subagentRequestId,
    intentionalAbort: isIntentionalTaskAbort,
    abortReason: abortOptions?.reason,
    errorName: error3 instanceof Error ? error3.name : "unknown",
    errorMessage: error3 instanceof Error ? error3.message : String(error3),
    errorStack: error3 instanceof Error ? error3.stack : void 0,
    taskErrorShape: buildTaskErrorShapeSnapshot(error3)
  };
  if (isIntentionalTaskAbort) {
    logger81.info(ctx, "Task tool execution aborted (intentional cancellation)", taskErrorLogData);
  } else {
    logger81.error(ctx, "Task tool execution failed with exception", error3, taskErrorLogData);
  }
  if (iterState.runStreamCompleted && !iterState.subagentStopCalled && subagentId !== void 0 && overriddenModelId !== void 0) {
    try {
      await executeSubagentStopHook({
        ...deps.hookContext,
        status: "error",
        durationMs: durationMs2,
        messageCount: state?.turns.length ?? 0,
        toolCallCount: 0,
        errorMessage: error3 instanceof Error ? error3.message : String(error3),
        loopCount: iterState.loopCount,
        task: completionCtx.rawArgsPrompt,
        description: completionCtx.rawArgsDescription
      });
    } catch (hookError) {
      logger81.error(ctx, "Error executing subagentStop hook (post-execution error case)", hookError, {
        toolCallId,
        subagentType: typeName,
        subagentId,
        subagentRequestId
      });
    }
  }
  const eventTracker = getAgentEventTracker(ctx);
  eventTracker.trackSubagentCompleted(ctx, {
    subagentType: analyticsSubagentType,
    subagentModel: overriddenModelId,
    parentModel: parentModelName,
    status: "error",
    durationMs: durationMs2,
    messageCount: state?.turns.length ?? 0,
    toolCallCount: 0,
    isReadonly: effectiveReadonly,
    isParallel,
    toolCallId,
    plugin,
    marketplace,
    pluginId,
    marketplaceId
  });
  registry2.cleanup(subagentId);
  if (deps.enableTaskToolHooksExec) {
    try {
      await executeRemotePostToolUseFailureHook({
        ctx,
        toolName: deps.toolName,
        toolInput: deps.postToolUseHookInput,
        errorMessage: error3 instanceof Error ? error3.message : String(error3),
        failureType: "error",
        durationMs: durationMs2,
        isInterrupt: false,
        requestContext: {
          toolCallId,
          model: overriddenModelId
        },
        options: {
          resourceAccessor: deps.resourceAccessor,
          enableExecuteHookExec: deps.enableTaskToolHooksExec,
          configuredSteps: deps.configuredSteps
        }
      });
    } catch (hookError) {
      logger81.error(ctx, "Error executing postToolUseFailure hook", hookError, {
        toolCallId,
        subagentType: typeName,
        subagentId
      });
    }
  }
  if (shouldBubbleTaskErrorToOuterRetryLayer(ctx, error3, iterState.runStreamCompleted)) {
    const err = error3 instanceof Error ? error3 : new Error(String(error3));
    throw new RetryableToolOrchestrationError(err.message, {
      cause: err
    });
  }
  const classifiedTaskError = classifyTaskProviderError(error3);
  if (classifiedTaskError !== void 0) {
    throw classifiedTaskError;
  }
  throw error3;
}
var logger81;
var init_task_subagent_completion = __esm({
  "../agent/dist/tools/task-subagent-completion.js"() {
    "use strict";

    init_dist();
    init_agent_pb();
    init_event_tracking();
    init_common4();
    init_remote_hooks();
    init_task();
    logger81 = createLogger("task-subagent-completion");
  }
});
function appendSystemRemindersToResultSuffix(resultSuffix, reminders) {
  const parts = [resultSuffix, ...renderToolSystemReminderBlocks(reminders)].filter(part => part !== void 0 && part.length > 0);
  return parts.length > 0 ? parts.join("\n\n") : void 0;
}
function isExecutedChildState(state) {
  return (state.cloudSubagent?.bcId?.trim() ?? "") !== "" || (state.firstClassBcId?.trim() ?? "") !== "" || (state.modelId?.trim() ?? "") !== "";
}
function protoEnvironmentToTaskEnvironment(environment) {
  switch (environment) {
    case SubagentExecutionEnvironment.CLOUD:
      return "cloud";
    case SubagentExecutionEnvironment.LOCAL:
      return "local";
    default:
      return void 0;
  }
}
function getEffectiveSubagentEnvironment(rawArgs, restoredState) {
  if (rawArgs.machine !== void 0) {
    return targetMachineToEnvironment(rawArgs.machine);
  }
  const requestedEnvironment = taskEnvironmentToProto(rawArgs.environment);
  if (requestedEnvironment !== SubagentExecutionEnvironment.UNSPECIFIED) {
    return requestedEnvironment;
  }
  const restoredMachine = targetMachineFromProto(restoredState?.machine);
  if (restoredMachine !== void 0) {
    return targetMachineToEnvironment(restoredMachine);
  }
  if (restoredState?.environment === SubagentExecutionEnvironment.CLOUD) {
    return SubagentExecutionEnvironment.CLOUD;
  }
  if (restoredState?.environment === SubagentExecutionEnvironment.LOCAL) {
    return SubagentExecutionEnvironment.LOCAL;
  }
  if (restoredState?.cloudSubagent !== void 0) {
    return SubagentExecutionEnvironment.CLOUD;
  }
  return SubagentExecutionEnvironment.UNSPECIFIED;
}
function resolveCanonicalSubagentId(parentState, subagentIdOrBcId) {
  return parentState.resolveSubagentId?.(subagentIdOrBcId) ?? subagentIdOrBcId;
}
function getVideoMimeTypeFromPath(filePath) {
  const ext2 = filePath.split(".").pop()?.toLowerCase();
  return ext2 ? VIDEO_MIME_MAP[ext2] : void 0;
}
function getPotentialVideoMimeTypeFromPath(filePath) {
  const mappedMime = getVideoMimeTypeFromPath(filePath);
  if (mappedMime !== void 0) {
    return mappedMime;
  }
  const lookupMime = (0, import_mime_types2.lookup)(filePath);
  return typeof lookupMime === "string" && lookupMime.startsWith("video/") ? lookupMime : void 0;
}
async function buildClientSubagentAttachmentsContext(ctx, attachmentPaths, resourceAccessor, toolCallId, options2) {
  if (attachmentPaths.length === 0) {
    return void 0;
  }
  const videoPaths = [];
  const nonVideoPaths = [];
  for (const attachmentPath of attachmentPaths) {
    if (getPotentialVideoMimeTypeFromPath(attachmentPath) !== void 0) {
      videoPaths.push(attachmentPath);
      continue;
    }
    nonVideoPaths.push(attachmentPath);
  }
  const selectedContext = (nonVideoPaths.length > 0 ? await processAttachments(ctx, nonVideoPaths, resourceAccessor, toolCallId, options2) : void 0) ?? new SelectedContext();
  if (videoPaths.length === 0) {
    return selectedContext;
  }
  const requestContext = await getRequestContextForAttachmentValidation({
    ctx,
    resourceAccessor
  });
  const resolvedModelId = options2?.resolvedModelId?.trim();
  if (resolvedModelId !== void 0 && resolvedModelId.length > 0 && !isGeminiModelId(resolvedModelId)) {
    throw new Error("Video attachments are only supported for Gemini models");
  }
  const selectedVideos = [...(selectedContext.selectedVideos ?? [])];
  for (const rawFilePath of videoPaths) {
    const filePath = resolveTrustedAttachmentPath({
      attachmentPath: rawFilePath,
      requestContext,
      userAttachedVideoPaths: options2?.userAttachedVideoPaths,
      trustedVideoAttachmentRoots: options2?.trustedVideoAttachmentRoots
    });
    if (filePath === void 0) {
      throw untrustedAttachmentPathError(rawFilePath);
    }
    const mimeType = getPotentialVideoMimeTypeFromPath(filePath);
    if (mimeType === void 0) {
      throw new Error(`Could not detect mime type for attachment: ${filePath}`);
    }
    selectedVideos.push(new SelectedVideo({
      uuid: generateSeededUuid(`video-${toolCallId}-${filePath}`),
      path: filePath,
      mimeType,
      filename: import_node_path81.default.basename(filePath),
      fps: 4
    }));
  }
  return new SelectedContext({
    ...selectedContext,
    selectedVideos
  });
}
function isPathWithinPrefix2(args) {
  const resolvedTarget = import_node_path81.default.resolve(args.targetPath);
  const resolvedPrefix = import_node_path81.default.resolve(args.prefix);
  return resolvedTarget === resolvedPrefix || resolvedTarget.startsWith(resolvedPrefix + import_node_path81.default.sep);
}
function untrustedAttachmentPathError(attachmentPath) {
  return new Error(`Attachment path is not trusted: ${attachmentPath}. Only videos the user attached to this conversation, or files under this agent's own uploads/artifacts roots, can be passed in file_attachments \u2014 copying the file somewhere else, onto the user's computer especially, cannot make it trusted.`);
}
function resolveTrustedAttachmentPath(args) {
  const posixPath = import_node_path81.default.posix.normalize(args.attachmentPath);
  if ((args.trustedVideoAttachmentRoots ?? []).some(root => root.startsWith("/") && root.length > 1 && posixPath.startsWith(`${root}/`))) {
    return posixPath;
  }
  const canonicalPath = import_node_path81.default.resolve(args.attachmentPath);
  const env = args.requestContext.env;
  const allowedPrefixes = [...(env?.projectFolder ? [import_node_path81.default.join(env.projectFolder, "uploads"), import_node_path81.default.join(env.projectFolder, "attachments")] : []), ...(env?.workspacePaths.flatMap(workspacePath => [import_node_path81.default.join(workspacePath, "uploads"), import_node_path81.default.join(workspacePath, "attachments")]) ?? []), env?.artifactsFolder].filter(prefix => prefix !== void 0);
  if (allowedPrefixes.some(prefix => isPathWithinPrefix2({
    targetPath: canonicalPath,
    prefix
  }))) {
    return canonicalPath;
  }
  const userAttachedPaths = (args.userAttachedVideoPaths ?? []).map(attachedPath => import_node_path81.default.resolve(attachedPath));
  if (userAttachedPaths.includes(canonicalPath)) {
    return canonicalPath;
  }
  return void 0;
}
async function getRequestContextForAttachmentValidation(args) {
  const requestContextExecutor = args.resourceAccessor.get(requestContextExecutorResource);
  const requestContextResult = await requestContextExecutor.execute(args.ctx, new RequestContextArgs());
  if (requestContextResult.result.case !== "success" || requestContextResult.result.value.requestContext === void 0) {
    throw new Error("Failed to validate attachment paths");
  }
  return requestContextResult.result.value.requestContext;
}
function isFreshGeminiVideoSubagentLaunch(args) {
  return !args.isResume && !args.isSelfForkRequested && isGeminiVideoSubagentType(args.subagentType);
}
function requireFileAttachmentsForFreshGeminiVideoSubagent(args) {
  if (!isFreshGeminiVideoSubagentLaunch(args)) {
    return;
  }
  if ((args.fileAttachments?.length ?? 0) > 0) {
    return;
  }
  throw new ToolCallArgParseError("A videoReview or watchVideo launch requires at least one path in file_attachments. A path written in the prompt is not an attachment; call again with the file in file_attachments.");
}
function requireSelectedVideoForFreshGeminiVideoSubagent(args) {
  if (!isFreshGeminiVideoSubagentLaunch(args)) {
    return;
  }
  if ((args.selectedVideos?.length ?? 0) > 0) {
    return;
  }
  throw new ToolCallArgParseError("A videoReview or watchVideo launch requires a video/* attachment. Image-only or undetected attachments are not enough.");
}
async function processAttachments(ctx, attachmentPaths, resourceAccessor, toolCallId, options2) {
  if (attachmentPaths.length === 0) return void 0;
  const hasVideoAttachment = attachmentPaths.some(attachmentPath => getPotentialVideoMimeTypeFromPath(attachmentPath) !== void 0);
  const requestContext = options2?.skipTrustedPathValidation === true || !hasVideoAttachment ? void 0 : await getRequestContextForAttachmentValidation({
    ctx,
    resourceAccessor
  });
  const readExecutor = resourceAccessor.get(readExecutorResource);
  const selectedImages = [];
  const selectedVideos = [];
  for (const rawFilePath of attachmentPaths) {
    const filePath = requestContext !== void 0 && getPotentialVideoMimeTypeFromPath(rawFilePath) !== void 0 ? resolveTrustedAttachmentPath({
      attachmentPath: rawFilePath,
      requestContext
    }) : rawFilePath;
    if (filePath === void 0) {
      throw untrustedAttachmentPathError(rawFilePath);
    }
    const execArgs = new ReadArgs({
      path: filePath,
      toolCallId
    });
    const execResult = await readExecutor.execute(ctx, execArgs, {
      execId: generateSeededUuid(`${toolCallId}:${filePath}`)
    });
    if (execResult.result.case !== "success") {
      throw new Error(`Failed to read attachment: ${filePath}`);
    }
    const output = execResult.result.value.output;
    if (output.case !== "data") {
      throw new Error(`Attachment is not binary data: ${filePath}`);
    }
    const binaryData = output.value;
    const detectedImageMime = detectImageMimeType(binaryData, filePath);
    const videoMime = getPotentialVideoMimeTypeFromPath(filePath);
    const lookupMime = (0, import_mime_types2.lookup)(filePath);
    const mimeType = detectedImageMime ?? videoMime ?? (typeof lookupMime === "string" ? lookupMime : void 0);
    if (!mimeType) {
      throw new Error(`Could not detect mime type for attachment: ${filePath}`);
    }
    const outputBlobId = execResult.result.value.outputBlobId;
    const dataOrBlobId = outputBlobId && outputBlobId.length > 0 ? {
      case: "blobIdWithData",
      value: {
        blobId: new Uint8Array(outputBlobId),
        data: new Uint8Array(binaryData)
      }
    } : {
      case: "data",
      value: new Uint8Array(binaryData)
    };
    if (mimeType.startsWith("video/")) {
      const resolvedModelId = options2?.resolvedModelId?.trim();
      if (resolvedModelId !== void 0 && resolvedModelId.length > 0 && !isGeminiModelId(resolvedModelId)) {
        throw new Error("Video attachments are only supported for Gemini models");
      }
      const useSignedUrl = isSignedUrlStorageAllowed(options2?.privacyMode) && options2?.attachedMediaUrlProvider !== void 0;
      const maxVideoBytes = useSignedUrl ? options2?.useGeminiDeveloperVideoUpload === true && isGeminiVideoSubagentType(options2.subagentType) ? GEMINI_VIDEO_SUBAGENT_MAX_BYTES : options2?.signedUrlVideoMaxBytes ?? getSignedUrlVideoMaxBytes({}) : options2?.inlineVideoMaxBytes ?? getInlineVideoMaxBytes({});
      if (binaryData.length > maxVideoBytes) {
        throw new Error(`Video exceeds maximum size of ${maxVideoBytes} bytes (${Math.round(maxVideoBytes / 1024 / 1024)}MB)`);
      }
      if (useSignedUrl) {
        const conversationId = options2.conversationId ?? "";
        const signedUrls = await options2.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(ctx, {
          conversationId,
          mimeType,
          contentLengthBytes: binaryData.length
        });
        await uploadAttachedMediaToSignedUrl({
          putUrl: signedUrls.putUrl,
          data: new Uint8Array(binaryData),
          mimeType,
          signal: ctx.signal
        });
        selectedVideos.push(new SelectedVideo({
          dataOrBlobId: {
            case: "signedUrl",
            value: new SelectedVideo_SignedUrl({
              url: signedUrls.getUrl,
              key: signedUrls.key,
              expiresAtUnixMs: signedUrls.expiresAtUnixMs,
              refreshAfterUnixMs: signedUrls.refreshAfterUnixMs,
              conversationId
            })
          },
          uuid: generateSeededUuid(`video-${filePath}`),
          path: filePath,
          mimeType,
          fps: 4
        }));
        continue;
      }
      selectedVideos.push(new SelectedVideo({
        dataOrBlobId,
        uuid: generateSeededUuid(`video-${filePath}`),
        path: filePath,
        mimeType,
        fps: 4
      }));
    } else if (mimeType.startsWith("image/")) {
      selectedImages.push(new SelectedImage({
        dataOrBlobId,
        uuid: generateSeededUuid(`image-${filePath}`),
        path: filePath,
        mimeType
      }));
    } else {
      throw new Error(`Attachment must be image/* or video/*; got ${mimeType} for ${filePath}`);
    }
  }
  if (selectedImages.length === 0 && selectedVideos.length === 0) {
    return void 0;
  }
  return new SelectedContext({
    selectedImages,
    selectedVideos
  });
}
async function resolveSubagentConversationState(ctx, subagentConfig, parentState, subagentIdToResume, isSelfForkRequested, toolCallId, typeName, selfForkTurns) {
  if (isSelfForkRequested) {
    const parentConversationState = await parentState.getConversationState(ctx);
    if (selfForkTurns === "all") {
      return parentConversationState;
    }
    const truncated = truncateForkedConversationState(parentConversationState, parentState.getRootPromptMessages?.() ?? [], selfForkTurns);
    if (truncated === void 0) {
      logger82.warn(ctx, "Self-fork root prompt misaligned; forking the whole conversation", {
        toolCallId,
        selfForkTurns
      });
      return parentConversationState;
    }
    return truncated;
  }
  if (subagentIdToResume) {
    const restoredState = parentState.restoreSubagentState(ctx, subagentIdToResume);
    if (restoredState?.conversationState) {
      logger82.info(ctx, "Restored subagent conversation state", {
        toolCallId,
        subagentType: typeName,
        subagentIdToResume,
        turnsCount: restoredState.conversationState.turns.length
      });
      return restoredState.conversationState;
    }
    if (restoredState?.cloudSubagent !== void 0) {
      return new ConversationStateStructure();
    }
    logger82.info(ctx, "Created new conversation state (restore failed)", {
      toolCallId,
      subagentType: typeName
    });
  }
  return applyConversationStateMapping(subagentConfig, await parentState.getConversationState(ctx));
}
async function isPriorSubagentModelUsable(modelId, options2) {
  if (options2.isModelBlocked(modelId)) {
    return false;
  }
  if (options2.requiresMaxMode === void 0) {
    return true;
  }
  const modelRequiresMaxMode = await options2.requiresMaxMode(modelId);
  return options2.parentMaxMode || !modelRequiresMaxMode;
}