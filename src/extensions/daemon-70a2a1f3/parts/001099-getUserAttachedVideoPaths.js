async function getUserAttachedVideoPaths(ctx, stateHandler) {
  const videoPaths = new Set();
  for (const turnHandle of stateHandler.turns) {
    const turn = await turnHandle.get(ctx);
    if (turn.userMessage === void 0) {
      continue;
    }
    const userMessage = await turn.userMessage.get(ctx);
    if (userMessage.isSimulatedMsg === true) {
      continue;
    }
    const redactedContext = userMessage.selectedContext;
    if (!redactedContext) {
      continue;
    }
    const selectedContext = fromRedactedSelectedContext(redactedContext, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    for (const selectedVideo of selectedContext.selectedVideos) {
      const videoPath = selectedVideo.path.trim();
      if (videoPath.length > 0) {
        videoPaths.add(videoPath);
      }
    }
  }
  return [...videoPaths];
}
function getEffectiveReadonlyForSubagent(subagentConfig) {
  return subagentConfig.permissionMode === CustomSubagentPermissionMode.READONLY;
}
function shouldUseAskModeForSubagent(effectiveReadonly, subagentConfig) {
  return effectiveReadonly && !subagentConfig.computeAllowedWritePaths;
}
function createTaskToolCall(taskTool) {
  return new ToolCall({
    tool: {
      case: "taskToolCall",
      value: taskTool
    }
  });
}
function buildTaskErrorShapeSnapshot(error3) {
  const seen = new WeakSet();
  const stringifyReplacer = (_key, value) => {
    if (value instanceof Error) {
      const maybeCode = "code" in value && (typeof value.code === "string" || typeof value.code === "number") ? value.code : void 0;
      const maybeCause = "cause" in value && value.cause !== void 0 ? value.cause : void 0;
      return {
        __error: true,
        name: value.name,
        message: value.message,
        ...(value.stack !== void 0 ? {
          stack: value.stack
        } : {}),
        ...(maybeCode !== void 0 ? {
          code: maybeCode
        } : {}),
        ...(maybeCause !== void 0 ? {
          cause: maybeCause
        } : {})
      };
    }
    if (typeof value === "object" && value !== null) {
      if (seen.has(value)) {
        return "[Circular]";
      }
      seen.add(value);
    }
    return value;
  };
  const base = {
    typeof: typeof error3,
    isErrorInstance: error3 instanceof Error
  };
  if (error3 instanceof Error) {
    const maybeCode = "code" in error3 && (typeof error3.code === "string" || typeof error3.code === "number") ? error3.code : void 0;
    const maybeCause = "cause" in error3 && error3.cause !== void 0 ? error3.cause : void 0;
    return {
      ...base,
      errorClass: errorClassName(error3),
      name: error3.name,
      message: error3.message,
      ...(maybeCode !== void 0 ? {
        code: maybeCode
      } : {}),
      ...(maybeCause !== void 0 ? {
        causeTypeof: typeof maybeCause
      } : {}),
      ...(error3.stack !== void 0 ? {
        hasStack: true
      } : {})
    };
  }
  if (typeof error3 === "object" && error3 !== null) {
    const objectError = error3;
    const ownKeys = Object.keys(objectError);
    let jsonPreview;
    try {
      const serialized = JSON.stringify(objectError, stringifyReplacer);
      if (serialized !== void 0) {
        jsonPreview = serialized.length > TASK_ERROR_SHAPE_MAX_JSON_CHARS ? `${serialized.slice(0, TASK_ERROR_SHAPE_MAX_JSON_CHARS)}...<truncated>` : serialized;
      }
    } catch (serializationError) {
      jsonPreview = `serialization_failed:${String(serializationError)}`;
    }
    const prototype = Object.getPrototypeOf(objectError);
    return {
      ...base,
      prototype: prototype === Object.prototype ? "Object" : prototype === null ? "null" : "class",
      ownKeys: ownKeys.slice(0, TASK_ERROR_SHAPE_MAX_KEYS),
      ownKeyCount: ownKeys.length,
      ...(typeof objectError.message === "string" ? {
        message: objectError.message
      } : {}),
      ...(jsonPreview !== void 0 ? {
        jsonPreview
      } : {})
    };
  }
  return {
    ...base,
    stringValue: String(error3)
  };
}
function readNumericStatus(value) {
  if (typeof value === "number") {
    return value;
  }
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : void 0;
  }
  return void 0;
}
function parseProviderErrorFromMessage(errorMessage4) {
  const payloadCandidates = [];
  const knownPrefixes = [PROVIDER_ERROR_PREFIX, NOT_FOUND_ERROR_PREFIX];
  for (const prefix of knownPrefixes) {
    const prefixIndex = errorMessage4.indexOf(prefix);
    if (prefixIndex >= 0) {
      const rawPayload = errorMessage4.slice(prefixIndex + prefix.length).trim();
      if (rawPayload.length > 0) {
        payloadCandidates.push(rawPayload);
      }
    }
  }
  const apiErrorIndex = errorMessage4.indexOf(API_ERROR_PREFIX);
  if (apiErrorIndex >= 0) {
    const apiErrorSection = errorMessage4.slice(apiErrorIndex + API_ERROR_PREFIX.length).trim();
    const fencedJsonMatch = /```(?:json)?\s*([\s\S]*?)\s*```/i.exec(apiErrorSection);
    if (fencedJsonMatch !== null && fencedJsonMatch[1].trim().length > 0) {
      payloadCandidates.push(fencedJsonMatch[1].trim());
    }
  }
  for (const rawPayload of payloadCandidates) {
    try {
      const parsed = JSON.parse(rawPayload);
      if (typeof parsed !== "object" || parsed === null) {
        continue;
      }
      const envelope = parsed;
      const status = readNumericStatus(envelope.error?.provider?.status) ?? readNumericStatus(envelope.error?.code);
      return {
        reason: typeof envelope.error?.reason === "string" ? envelope.error.reason : void 0,
        type: typeof envelope.error?.type === "string" ? envelope.error.type : void 0,
        status
      };
    } catch {}
  }
  return void 0;
}
function getObjectMessage(value) {
  if (typeof value === "object" && value !== null && "message" in value && typeof value.message === "string") {
    return value.message;
  }
  return void 0;
}
function getNestedErrorObject(value) {
  if (typeof value === "object" && value !== null && "error" in value) {
    return value.error;
  }
  return void 0;
}
function collectTaskProviderErrorCandidateMessages(error3) {
  const candidateMessages = [];
  const pushMessage = message => {
    if (message !== void 0 && !candidateMessages.includes(message)) {
      candidateMessages.push(message);
    }
  };
  pushMessage(getObjectMessage(error3));
  const cause = typeof error3 === "object" && error3 !== null && "cause" in error3 ? error3.cause : void 0;
  pushMessage(getObjectMessage(cause));
  pushMessage(getObjectMessage(getNestedErrorObject(cause)));
  pushMessage(getObjectMessage(getNestedErrorObject(error3)));
  return candidateMessages;
}
function classifyTaskProviderError(error3) {
  const candidateMessages = collectTaskProviderErrorCandidateMessages(error3);
  if (candidateMessages.length === 0) {
    return void 0;
  }
  for (const message of candidateMessages) {
    const parsedProviderError = parseProviderErrorFromMessage(message);
    if (parsedProviderError === void 0 || !(parsedProviderError.reason === "provider_error" || parsedProviderError.type === "provider" || parsedProviderError.status !== void 0)) {
      continue;
    }
    const statusCode = parsedProviderError.status;
    const classification = statusCode === 429 || statusCode !== void 0 && statusCode >= 500 ? ToolErrorClassification.PROVIDER_ERROR : ToolErrorClassification.OTHER_ERROR;
    const details = statusCode === void 0 ? message : `${message}. provider_status=${statusCode}`;
    return new CustomToolCallError(classification, {
      clientVisibleErrorMessage: message,
      modelVisibleErrorMessage: message,
      error: details
    });
  }
  return void 0;
}
function shouldBubbleTaskErrorToOuterRetryLayer(ctx, error3, runStreamCompleted) {
  if (!getShouldBubbleRetryableTaskErrorsFromContext(ctx) || runStreamCompleted) {
    return false;
  }
  const providerError = classifyTaskProviderError(error3);
  if (providerError !== void 0 && providerError.classification === ToolErrorClassification.PROVIDER_ERROR) {
    return true;
  }
  const connectErrorCode = getConnectErrorCode(error3);
  return connectErrorCode === Code.Unavailable || connectErrorCode === Code.DeadlineExceeded || connectErrorCode === Code.ResourceExhausted;
}
function maybeAppendInterruptRetryHint(error3, enableSubagentInterrupt, interruptAlreadyRequested) {
  if (!enableSubagentInterrupt || interruptAlreadyRequested || error3 !== RUNNING_SUBAGENT_FOLLOWUP_ERROR) {
    return error3;
  }
  return `${error3}
${RUNNING_SUBAGENT_INTERRUPT_RETRY_HINT}`;
}
function taskEnvironmentToProto(environment) {
  switch (environment) {
    case "cloud":
      return SubagentExecutionEnvironment.CLOUD;
    case "local":
      return SubagentExecutionEnvironment.LOCAL;
    default:
      return SubagentExecutionEnvironment.UNSPECIFIED;
  }
}
function targetMachineToEnvironment(target) {
  return target.type === "same_machine" ? SubagentExecutionEnvironment.LOCAL : SubagentExecutionEnvironment.CLOUD;
}
function toClientSubagentPlacement(target) {
  switch (target.type) {
    case "same_machine":
      return {
        environment: SubagentExecutionEnvironment.LOCAL,
        cloudBaseBranch: void 0
      };
    case "new_cloud_vm":
      return {
        environment: SubagentExecutionEnvironment.CLOUD,
        cloudBaseBranch: target.base_branch
      };
    case "self_hosted_worker":
    case "self_hosted_pool":
      throw new ToolCallArgParseError("Invalid arguments:\nSelf-hosted machine placement requires server-side first-class subagent execution and is not supported by a fresh client-executed Task.");
    default:
      {
        const exhaustiveTarget = target;
        throw new ToolCallArgParseError(`Invalid arguments:
Unsupported machine placement for a fresh client-executed Task: ${JSON.stringify(exhaustiveTarget)}.`);
      }
  }
}
function targetMachineFromLegacyArgs(args) {
  if (args.environment !== "cloud") {
    return {
      type: "same_machine"
    };
  }
  const baseBranch = args.cloud_base_branch?.trim();
  const buildId = args.cloud_requested_environment_build_id?.trim();
  return {
    type: "new_cloud_vm",
    ...(baseBranch !== void 0 && baseBranch.length > 0 ? {
      base_branch: baseBranch
    } : {}),
    ...(buildId !== void 0 && buildId.length > 0 ? {
      environment_build_id: buildId
    } : {})
  };
}
function targetMachineToProto(target) {
  switch (target.type) {
    case "same_machine":
      return new TargetMachine({
        machine: {
          case: "sameMachine",
          value: new SameMachineTarget()
        }
      });
    case "new_cloud_vm":
      return new TargetMachine({
        machine: {
          case: "newCloudVm",
          value: new NewCloudVmTarget({
            environmentBuildId: target.environment_build_id,
            baseBranch: target.base_branch
          })
        }
      });
    case "self_hosted_worker":
      return new TargetMachine({
        machine: {
          case: "selfHostedWorker",
          value: new SelfHostedWorkerTarget({
            workerId: target.worker_id
          })
        }
      });
    case "self_hosted_pool":
      return new TargetMachine({
        machine: {
          case: "selfHostedPool",
          value: new SelfHostedPoolTarget({
            pool: target.pool,
            labels: Object.entries(target.labels ?? {}).map(([key, value]) => new SelfHostedWorkerLabel({
              key,
              value
            }))
          })
        }
      });
  }
}
function targetMachineFromProto(proto) {
  switch (proto?.machine.case) {
    case "sameMachine":
      return {
        type: "same_machine"
      };
    case "newCloudVm":
      return {
        type: "new_cloud_vm",
        ...(proto.machine.value.environmentBuildId !== void 0 ? {
          environment_build_id: proto.machine.value.environmentBuildId
        } : {}),
        ...(proto.machine.value.baseBranch !== void 0 ? {
          base_branch: proto.machine.value.baseBranch
        } : {})
      };
    case "selfHostedWorker":
      return {
        type: "self_hosted_worker",
        worker_id: proto.machine.value.workerId
      };
    case "selfHostedPool":
      return {
        type: "self_hosted_pool",
        ...(proto.machine.value.pool !== void 0 ? {
          pool: proto.machine.value.pool
        } : {}),
        ...(proto.machine.value.labels.length > 0 ? {
          labels: Object.fromEntries(proto.machine.value.labels.map(label => [label.key, label.value]))
        } : {})
      };
    default:
      return void 0;
  }
}
function buildCloudSubagentPersistedState(args) {
  return new SubagentPersistedState({
    environment: SubagentExecutionEnvironment.CLOUD,
    cloudSubagent: new CloudSubagentReference({
      bcId: args.bcId,
      transcriptPath: args.transcriptPath
    }),
    modelId: args.modelId,
    machine: targetMachineToProto(args.machine)
  });
}
function isResumeSelfForkRequest(resume) {
  return resume?.trim().toLowerCase() === TASK_RESUME_SELF_SENTINEL;
}
function assertResumeSelfForkAllowed(args, allowResumeSelfFork) {
  if (allowResumeSelfFork || !isResumeSelfForkRequest(args.resume)) {
    return;
  }
  throw new ToolCallArgParseError(`Invalid arguments:
resume: "${TASK_RESUME_SELF_SENTINEL}" is not supported. Use a valid requestId or do not specify the resume parameter.`);
}
function assertMachineAndLegacyArgsNotBothSet(args) {
  if (args.machine === void 0) {
    return;
  }
  const conflicting = ["environment", "cloud_base_branch", "cloud_requested_environment_build_id"].filter(key => args[key] !== void 0);
  if (conflicting.length > 0) {
    throw new ToolCallArgParseError(`Invalid arguments:
machine replaces ${conflicting.join(", ")}; specify machine alone.`);
  }
}
function assertCloudOnlyTaskArgsAllowed(args) {
  const hasCloudBaseBranch = args.cloud_base_branch !== void 0 && args.cloud_base_branch.trim().length > 0;
  if (hasCloudBaseBranch && args.environment !== "cloud") {
    throw new ToolCallArgParseError("Invalid arguments:\ncloud_base_branch may only be specified when environment equals cloud.");
  }
  const hasRequestedBuild = args.cloud_requested_environment_build_id !== void 0 && args.cloud_requested_environment_build_id.trim().length > 0;
  if (hasRequestedBuild && args.environment !== "cloud") {
    throw new ToolCallArgParseError("Invalid arguments:\ncloud_requested_environment_build_id may only be specified when environment equals cloud.");
  }
}
async function resolveSubagentModel(args) {
  const {
    subagentConfig,
    requestedModel,
    parentModelId,
    enableExploreParentModelInheritance = false,
    forceModelId,
    subagentModelForcePolicy,
    parentMaxMode,
    subagentModels,
    isModelBlocked,
    isModelValid = () => true,
    compareModelCosts,
    requiresMaxMode: requiresMaxMode2,
    compactSubagentModelCatalog = false,
    logContext
  } = args;
  const shims = args.shims ?? new ShimCall();
  const reportModelShim = outcome => {
    shims.report(outcome);
    if (logContext !== void 0) shims.flush(logContext.ctx);
  };
  const userRequestedModelId = subagentConfig.userRequestedModelId;
  const forceDefaultModel = subagentConfig.forceDefaultModel === true;
  const isExploreSubagent = getSubagentTypeName(subagentConfig.subagent_type) === EXPLORE_SUBAGENT_TYPE;
  const allowedModelSlugs = [...subagentModels.modelsBySlug.keys()].sort();
  const allowedModelSlugList = allowedModelSlugs.length > 0 ? allowedModelSlugs.map(slug => `- ${slug}`).join("\n") : "- (none)";
  const buildInvalidRequestedModelError = (requestedModelValue, reason) => {
    const reasonText = reason === void 0 ? "Model could not be resolved to a valid subagent model." : reason;
    return `Invalid model selection "${requestedModelValue}". ${reasonText}
Allowed model slugs:
${allowedModelSlugList}

The \`model\` parameter is optional. If omitted, the subagent uses the same model as the parent agent.`;
  };
  const buildNoUsableSubagentModelError = () => `No usable model is available for this subagent. The parent model "${parentModelId}" is blocked or unavailable, and no configured subagent default can be used.
Allowed model slugs:
${allowedModelSlugList}

Choose a supported model with the \`model\` parameter or omit this subagent call.`;
  const logResolvedModel = ({
    resolvedModelId,
    modelResolutionReason,
    reasonDetails
  }) => {
    if (!logContext) {
      return resolvedModelId;
    }
    const parentRequestId = getRequestId(logContext.ctx);
    if (!parentRequestId) {
      return resolvedModelId;
    }
    logger83.info(logContext.ctx, "Subagent model resolved", {
      parentRequestId,
      rootParentRequestId: getRootParentRequestId(logContext.ctx) ?? parentRequestId,
      subagentRequestId: logContext.subagentRequestId,
      parentAgentToolCallId: logContext.parentAgentToolCallId,
      modelId: resolvedModelId,
      modelResolutionReason,
      ...reasonDetails
    });
    return resolvedModelId;
  };
  const p2 = parentModelId.toLowerCase();
  const parentIsGenericbaseModel = p2.startsWith("genericbase-");
  const parentIsAutoSmartModel = p2 === "auto-smart";
  const parentIsAutoModel = parentIsAutoSmartModel || p2 === "default" || p2 === "premium" || p2 === "auto-low" || p2 === "auto-medium" || p2 === "auto-high";
  const subagentHasExplicitDefaultModels = subagentConfig.defaultModelIds !== void 0 && subagentConfig.defaultModelIds.length > 0;
  const configuredDefaultModelIds = new Set((subagentConfig.defaultModelIds ?? []).map(modelId => canonicalSubagentComposerSlug(modelId)));
  const isMaxModeCompatible = async modelId => {
    if (requiresMaxMode2 === void 0) {
      return true;
    }
    const modelRequiresMaxMode = await requiresMaxMode2(modelId);
    return parentMaxMode || !modelRequiresMaxMode;
  };
  let parentModelUsablePromise;
  const isParentModelUsable = () => {
    parentModelUsablePromise ??= (async () => !isModelBlocked(parentModelId) && (await isMaxModeCompatible(parentModelId)))();
    return parentModelUsablePromise;
  };
  if (parentIsAutoModel && userRequestedModelId === void 0 && requestedModel === void 0 && !subagentHasExplicitDefaultModels && (await isParentModelUsable())) {
    return logResolvedModel({
      resolvedModelId: parentModelId,
      modelResolutionReason: "parent_auto_model",
      reasonDetails: {
        parentModelId
      }
    });
  }
  const logResolvedCandidateModel = ({
    candidateModelId,
    modelResolutionReason,
    reasonDetails
  }) => {
    const canonicalCandidateModelId = canonicalSubagentComposerSlug(candidateModelId);
    const shouldPreserveGenericbaseParentModel = parentIsGenericbaseModel && (isComposerSubagentDefaultId(canonicalCandidateModelId) || configuredDefaultModelIds.has(canonicalCandidateModelId));
    if (!shouldPreserveGenericbaseParentModel) {
      return logResolvedModel({
        resolvedModelId: candidateModelId,
        modelResolutionReason,
        reasonDetails
      });
    }
    return logResolvedModel({
      resolvedModelId: parentModelId,
      modelResolutionReason,
      reasonDetails: {
        ...(reasonDetails ?? {}),
        preserveGenericbaseParentModel: true,
        genericbaseParentModelId: parentModelId,
        originalCandidateModelId: candidateModelId,
        canonicalCandidateModelId
      }
    });
  };
  const forcedModelId = await tryResolveForcedSubagentModel({
    subagentModelForcePolicy,
    forceModelId,
    userRequestedModelId,
    isModelBlocked,
    isModelValid,
    isMaxModeCompatible,
    logForcedModel: logResolvedCandidateModel
  });
  if (forcedModelId !== void 0) {
    return forcedModelId;
  }
  if (subagentModelForcePolicy === SubagentModelForcePolicy.ParentPin && forceModelId !== void 0) {
    throw new ToolCallArgParseError(buildNoUsableSubagentModelError());
  }
  let requestedRun;
  const requestedModelIsInherit = requestedModel?.trim().toLowerCase() === "inherit";
  if (requestedModel !== void 0 && !requestedModelIsInherit) {
    const trimmedRequestedModel = requestedModel.trim();
    if (trimmedRequestedModel.length === 0) {
      throw new ToolCallArgParseError(buildInvalidRequestedModelError(requestedModel, "Model must be a non-empty string when provided."));
    }
    const requested = await resolveRequestedSubagentModel({
      modelArg: trimmedRequestedModel,
      subagentModels,
      inheritableParentModelId: !parentIsAutoModel || parentIsAutoSmartModel ? parentModelId : void 0,
      composerHintRunsComposer: !forceDefaultModel && !parentIsGenericbaseModel,
      isModelValid,
      isModelBlocked,
      isMaxModeCompatible
    });
    if (logContext !== void 0) {
      requestedSubagentModelOutcome.increment(logContext.ctx, 1, {
        outcome: requested.kind === "run" ? requestedModelRoutes[requested.route].outcome : requested.kind === "ignore_fast" ? "ignored_fast_alias" : "invalid",
        catalog_format: compactSubagentModelCatalog ? "compact" : "full"
      });
    }
    switch (requested.kind) {
      case "run":
        requestedRun = {
          ...requested,
          modelArg: trimmedRequestedModel
        };
        break;
      case "ignore_fast":
        reportModelShim(fastModelIgnored.applied(void 0));
        if (logContext) {
          const parentRequestId = getRequestId(logContext.ctx);
          logger83.info(logContext.ctx, "Ignoring unresolvable 'fast' model alias from task tool args", {
            parentRequestId,
            parentAgentToolCallId: logContext.parentAgentToolCallId,
            subagentRequestId: logContext.subagentRequestId,
            requestedModelAlias: trimmedRequestedModel,
            resolvedRequestedModelId: requested.unusableModelId
          });
        }
        break;
      case "invalid":
        throw new ToolCallArgParseError(buildInvalidRequestedModelError(trimmedRequestedModel));
    }
  }
  if (requestedRun !== void 0 && !forceDefaultModel) {
    const {
      shim,
      notifies
    } = requestedModelRoutes[requestedRun.route];
    const modelId = logResolvedCandidateModel({
      candidateModelId: requestedRun.modelId,
      modelResolutionReason: "tool_arg_model_alias",
      reasonDetails: {
        requestedModelAlias: requestedModel,
        resolvedAliasModelId: requestedRun.modelId
      }
    });
    if (shim !== void 0) {
      const notice = `Task model "${requestedRun.modelArg}" was read as "${modelId}". Pass model slugs exactly as listed.`;
      reportModelShim(shim.applied(modelId, notifies ? {
        notice
      } : void 0));
    }
    return modelId;
  }
  if (subagentConfig.inheritParentModel === true && (await isParentModelUsable())) {
    return logResolvedModel({
      resolvedModelId: parentModelId,
      modelResolutionReason: "subagent_config_inherit_parent_model",
      reasonDetails: {
        parentModelId
      }
    });
  }
  if (userRequestedModelId && !isModelBlocked(userRequestedModelId) && (await isMaxModeCompatible(userRequestedModelId))) {
    if (!isModelValid(userRequestedModelId)) {
      if (await isParentModelUsable()) {
        return logResolvedModel({
          resolvedModelId: parentModelId,
          modelResolutionReason: "user_requested_model_invalid_fallback_parent",
          reasonDetails: {
            userRequestedModelId,
            parentModelId
          }
        });
      }
    } else {
      return logResolvedCandidateModel({
        candidateModelId: userRequestedModelId,
        modelResolutionReason: "user_requested_model_from_subagent_config",
        reasonDetails: {
          userRequestedModelId
        }
      });
    }
  }
  if (enableExploreParentModelInheritance && isExploreSubagent && !isComposerSubagentDefaultId(parentModelId) && subagentModels.modelsBySlug.has(parentModelId) && !isModelBlocked(parentModelId) && isModelValid(parentModelId) && (await isMaxModeCompatible(parentModelId))) {
    return logResolvedModel({
      resolvedModelId: parentModelId,
      modelResolutionReason: "explore_parent_model",
      reasonDetails: {
        parentModelId
      }
    });
  }
  if (subagentConfig.defaultModelIds && subagentConfig.defaultModelIds.length > 0) {
    const useOrderedExploreComposerCandidates = isExploreSubagent && subagentConfig.defaultModelIds.length > 1;
    const defaultModelCandidates = useOrderedExploreComposerCandidates ? orderedExploreSubagentComposerIds(subagentConfig.defaultModelIds, parentModelId, compareModelCosts) : subagentConfig.defaultModelIds;
    for (const modelId of defaultModelCandidates) {
      if (isExploreSubagent && compareModelCosts(modelId, parentModelId) > 0) {
        continue;
      }
      if (isModelValid(modelId) && !isModelBlocked(modelId) && (await isMaxModeCompatible(modelId))) {
        return logResolvedCandidateModel({
          candidateModelId: modelId,
          modelResolutionReason: "subagent_default_model",
          reasonDetails: {
            selectedDefaultModelId: modelId
          }
        });
      }
    }
  }
  if (await isParentModelUsable()) {
    return logResolvedModel({
      resolvedModelId: parentModelId,
      modelResolutionReason: "fallback_parent_model",
      reasonDetails: {
        parentModelId,
        requestedModelAlias: requestedModel,
        userRequestedModelId,
        forceModelId
      }
    });
  }
  throw new ToolCallArgParseError(buildNoUsableSubagentModelError());
}
function buildTargetMachineField(options2) {
  const newCloudVmSchema = external_exports.object({
    type: external_exports.literal("new_cloud_vm"),
    base_branch: external_exports.preprocess(blankToUndefined, external_exports.string().optional().describe("Branch the subagent's own generated branch starts from. Defaults to the current branch. Uses the remote version, so uncommitted or unpushed work is not visible.")),
    ...(options2.includeEnvironmentBuildId ? {
      environment_build_id: external_exports.preprocess(blankToUndefined, external_exports.string().optional().describe("Exact environment build id (e.g. bld-YYYYMMDD-<uuid>) for the subagent's VM to boot from, instead of the environment's latest successful build. Must belong to the same team and environment; an invalid or inaccessible build fails the subagent."))
    } : {})
  }).strict().describe("Run on a dedicated cloud VM with its own clone and generated branch. After the subagent finishes, follow user instructions on whether to merge that branch, check it out, or neither.");
  const arms = [sameMachineSchema, newCloudVmSchema, ...(options2.includeSelfHostedTargets ? [selfHostedWorkerSchema, selfHostedPoolSchema] : [])];
  return external_exports.discriminatedUnion("type", arms).optional().describe("Optional placement: where the subagent runs. Omit to run on this machine, which is almost always right. ONLY set this if the user explicitly asks for a cloud subagent or a specific machine.");
}