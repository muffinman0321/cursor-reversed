async function loadSmartModeProjectPermissionsContext(_ctx, workspacePaths, userAutoRunInstructions, projectAutoRunInstructions) {
  const candidatePathSet = new Set();
  if (workspacePaths !== void 0) {
    for (const workspacePath of workspacePaths) {
      if (typeof workspacePath !== "string") {
        continue;
      }
      const trimmed = workspacePath.trim();
      if (trimmed.length === 0) {
        continue;
      }
      candidatePathSet.add((0, import_node_path83.join)(trimmed, PROJECT_PERMISSIONS_FILE_NAME));
    }
  }
  const projectAllowInstructionsAggregate = [];
  const projectBlockInstructionsAggregate = [];
  let foundAnyPermissionsFile = hasAnyAutoRunInstructions(projectAutoRunInstructions);
  if (hasAnyAutoRunInstructions(projectAutoRunInstructions)) {
    appendUniqueInstructions(projectAllowInstructionsAggregate, projectAutoRunInstructions.allowInstructions);
    appendUniqueInstructions(projectBlockInstructionsAggregate, projectAutoRunInstructions.blockInstructions);
  } else {
    for (const filePath of candidatePathSet) {
      if (!(0, import_node_fs36.existsSync)(filePath)) {
        continue;
      }
      try {
        const raw = await (0, import_promises50.readFile)(filePath, "utf8");
        const config2 = parseProjectPermissionsFileConfig(raw);
        if (config2 === void 0) {
          continue;
        }
        foundAnyPermissionsFile = true;
        if (config2.autoRun?.allowInstructions !== void 0) {
          appendUniqueInstructions(projectAllowInstructionsAggregate, config2.autoRun.allowInstructions);
        }
        if (config2.autoRun?.blockInstructions !== void 0) {
          appendUniqueInstructions(projectBlockInstructionsAggregate, config2.autoRun.blockInstructions);
        }
      } catch {}
    }
  }
  const userAllowInstructionsAggregate = [];
  const userBlockInstructionsAggregate = [];
  if (hasAnyAutoRunInstructions(userAutoRunInstructions)) {
    appendUniqueInstructionsExcluding(userAllowInstructionsAggregate, userAutoRunInstructions.allowInstructions, projectAllowInstructionsAggregate);
    appendUniqueInstructionsExcluding(userBlockInstructionsAggregate, userAutoRunInstructions.blockInstructions, projectBlockInstructionsAggregate);
  }
  if (!foundAnyPermissionsFile && !hasAnyAutoRunInstructions(userAutoRunInstructions)) {
    return void 0;
  }
  const workspaceCount = Math.max(workspacePaths?.length ?? 1, 1);
  const maxProjectInstructions = MAX_PROJECT_PERMISSION_INSTRUCTIONS_PER_WORKSPACE * workspaceCount;
  const projectAllowInstructions = truncateInstructions(projectAllowInstructionsAggregate, maxProjectInstructions);
  const projectBlockInstructions = truncateInstructions(projectBlockInstructionsAggregate, maxProjectInstructions);
  const userAllowInstructions = truncateInstructions(userAllowInstructionsAggregate, MAX_USER_AUTO_RUN_INSTRUCTIONS);
  const userBlockInstructions = truncateInstructions(userBlockInstructionsAggregate, MAX_USER_AUTO_RUN_INSTRUCTIONS);
  return {
    auto_run: {
      allow_instructions: [...projectAllowInstructions.values, ...userAllowInstructions.values],
      block_instructions: [...projectBlockInstructions.values, ...userBlockInstructions.values]
    },
    truncated: projectAllowInstructions.truncated || projectBlockInstructions.truncated || userAllowInstructions.truncated || userBlockInstructions.truncated
  };
}
var import_node_fs36, import_promises50, import_node_path83, MAX_PROJECT_PERMISSION_INSTRUCTIONS_PER_WORKSPACE, MAX_USER_AUTO_RUN_INSTRUCTIONS, MAX_PROJECT_PERMISSION_INSTRUCTION_CHARS, PROJECT_PERMISSIONS_FILE_NAME;
var init_smart_mode_project_permissions = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-project-permissions.js"() {
    "use strict";

    import_node_fs36 = require("node:fs");
    import_promises50 = require("node:fs/promises");
    import_node_path83 = require("node:path");
    init_dist31();
    MAX_PROJECT_PERMISSION_INSTRUCTIONS_PER_WORKSPACE = 20;
    MAX_USER_AUTO_RUN_INSTRUCTIONS = 20;
    MAX_PROJECT_PERMISSION_INSTRUCTION_CHARS = 1e3;
    PROJECT_PERMISSIONS_FILE_NAME = ".cursor/permissions.json";
  }
});
function parseSmartModeClassifierFailureMetadata(error3) {
  if (error3 === void 0) {
    return void 0;
  }
  const markerIndex = error3.indexOf(METADATA_MARKER);
  if (markerIndex < 0) {
    return void 0;
  }
  const rawMetadata = error3.slice(markerIndex + METADATA_MARKER.length);
  try {
    const parsed = JSON.parse(rawMetadata);
    if (parsed === null || typeof parsed !== "object") {
      return void 0;
    }
    const record3 = parsed;
    return {
      failureReason: typeof record3.failureReason === "string" ? record3.failureReason : void 0,
      retryable: typeof record3.retryable === "boolean" ? record3.retryable : void 0
    };
  } catch {
    return void 0;
  }
}
var SMART_MODE_CLASSIFIER_MANUAL_REVIEW_ERROR_REASON, METADATA_MARKER;
var init_smart_mode_classifier_error_metadata = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-classifier-error-metadata.js"() {
    "use strict";

    SMART_MODE_CLASSIFIER_MANUAL_REVIEW_ERROR_REASON = "An error occured while classifying this action. Please review manually.";
    METADATA_MARKER = "\n\nSmartModeClassifierFailureMetadata:";
  }
});
function getSmartModeClassifierTimeoutMs(timeoutMs = SMART_MODE_CLASSIFIER_TIMEOUT_MS) {
  if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
    return timeoutMs * SMART_MODE_CLASSIFIER_LOCAL_DEV_TIMEOUT_MULTIPLIER;
  }
  return timeoutMs;
}
async function executeSmartModeClassifierWithMeasurement(ctx, executor, args, mode = "enforce", workspacePaths, options2) {
  const overallStartTime = performance.now();
  const actionKind = normalizeSmartModeClassifierActionKind(args.target?.action);
  const surfaceLabel = getSmartModeClassifierSurfaceLabel(args);
  const maxAttempts = Math.max(1, options2?.maxAttempts ?? SMART_MODE_CLASSIFIER_MAX_TOTAL_ATTEMPTS);
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const timeoutMs = getSmartModeClassifierTimeoutMs(options2?.timeoutMs);
    const timeoutMessage = `Smart Mode classifier timed out after ${timeoutMs}ms`;
    const attemptIndex = attempt - 1;
    const [cancelableAttemptCtx, cancelAttempt] = ctx.withCancel();
    const attemptCtx = cancelableAttemptCtx.with(smartModeClassifierAttemptIndexKey, attemptIndex).with(smartModeClassifierModeKey, mode).with(smartModeClassifierWorkspacePathsKey, workspacePaths);
    recordSmartModeClassifierStart(ctx, {
      mode,
      actionKind,
      surfaceLabel,
      timeoutMs,
      hasTarget: args.target !== void 0,
      hasTargetArguments: args.target?.arguments !== void 0
    }, options2?.suppressToolCallIdLogging === true ? void 0 : args.toolCallId);
    try {
      const result = await withTimeout(Promise.resolve().then(() => executor.execute(attemptCtx, args)), timeoutMs, timeoutMessage);
      const classified = classifySmartModeClassifierResult(result);
      if (classified.retryable && attempt < maxAttempts) {
        continue;
      }
      recordSmartModeClassifierCall(ctx, {
        mode,
        actionKind,
        surfaceLabel,
        ...classified.callOptions,
        latencyMs: elapsedMs(overallStartTime),
        retryCount: attempt - 1
      }, options2?.suppressToolCallIdLogging === true ? void 0 : args.toolCallId);
      return result;
    } catch (error3) {
      if (error3 instanceof Error && error3.name === "AbortError") {
        recordSmartModeClassifierException(ctx, {
          mode,
          actionKind,
          surfaceLabel,
          latencyMs: elapsedMs(overallStartTime),
          retryCount: attempt - 1
        }, options2?.suppressToolCallIdLogging === true ? void 0 : args.toolCallId);
        throw error3;
      }
      const failureReason = classifySmartModeClassifierException(error3);
      if (failureReason === "timeout_exception") {
        cancelAttempt(new Error(timeoutMessage));
      }
      if (attempt < maxAttempts) {
        continue;
      }
      recordSmartModeClassifierException(ctx, {
        mode,
        actionKind,
        surfaceLabel,
        latencyMs: elapsedMs(overallStartTime),
        retryCount: attempt - 1,
        failureReason
      }, options2?.suppressToolCallIdLogging === true ? void 0 : args.toolCallId);
      throw error3;
    }
  }
  throw new Error("Smart Mode classifier retry loop exited unexpectedly");
}
function normalizeSmartModeClassifierActionKind(action) {
  const normalizedAction = action?.trim().toLowerCase();
  if (normalizedAction === void 0 || normalizedAction.length === 0) {
    return "unknown";
  }
  if (normalizedAction === "shell" || normalizedAction === "mcp" || normalizedAction === "sand_computer" || normalizedAction === "web_fetch" || normalizedAction === "fetch_mcp_resource") {
    return normalizedAction;
  }
  return "other";
}
function getSmartModeClassifierSurfaceLabel(args) {
  const json2 = args.target?.arguments?.toJson();
  if (json2 === null || Array.isArray(json2) || typeof json2 !== "object") {
    return void 0;
  }
  const surface = json2.execution_surface;
  return surface === "host_machine" || surface === "isolated_box" ? surface : void 0;
}
function classifySmartModeClassifierResult(result) {
  switch (result.result.case) {
    case "success":
      {
        const decision = smartModeDecisionToLabel(result.result.value.decision);
        const failureReason = getSmartModeClassifierDecisionFailureReason(decision);
        return {
          callOptions: {
            outcome: smartModeDecisionToOutcome(result.result.value.decision),
            decision,
            hasReason: result.result.value.blockReason !== void 0,
            ...(failureReason === void 0 ? {} : {
              failureReason
            })
          },
          retryable: failureReason !== void 0
        };
      }
    case "error":
      {
        const metadata = parseSmartModeClassifierFailureMetadata(result.result.value.error);
        return {
          callOptions: {
            outcome: "error",
            decision: "unknown",
            hasReason: false,
            failureReason: metadata?.failureReason ?? "classifier_result_error"
          },
          retryable: metadata?.retryable ?? true
        };
      }
    default:
      return {
        callOptions: {
          outcome: "missing",
          decision: "unknown",
          hasReason: false,
          failureReason: "missing_result"
        },
        retryable: true
      };
  }
}
function smartModeDecisionToOutcome(decision) {
  switch (decision) {
    case SmartModeClassifierDecision.ALLOW:
      return "allow";
    case SmartModeClassifierDecision.BLOCK:
      return "block";
    case SmartModeClassifierDecision.UNSPECIFIED:
      return "missing";
    default:
      return "missing";
  }
}
function smartModeDecisionToLabel(decision) {
  switch (decision) {
    case SmartModeClassifierDecision.ALLOW:
      return "allow";
    case SmartModeClassifierDecision.BLOCK:
      return "block";
    case SmartModeClassifierDecision.UNSPECIFIED:
      return "unspecified";
    default:
      return "unknown";
  }
}
function getSmartModeClassifierDecisionFailureReason(decision) {
  switch (decision) {
    case "allow":
    case "block":
      return void 0;
    case "unspecified":
      return "unspecified_decision";
    case "unknown":
      return "unknown_decision";
  }
}
function classifySmartModeClassifierException(error3) {
  if (error3 instanceof Error && (error3.name === "TimeoutError" || error3.message.includes("Smart Mode classifier timed out"))) {
    return "timeout_exception";
  }
  return "unknown_exception";
}
function elapsedMs(startTime) {
  return Math.max(0, Math.round(performance.now() - startTime));
}
function recordSmartModeClassifierCall(ctx, options2, toolCallId) {
  try {
    logger86.info(ctx, "smart_mode.classifier_call", {
      mode: options2.mode,
      actionKind: options2.actionKind,
      surfaceLabel: options2.surfaceLabel,
      outcome: options2.outcome,
      decision: options2.decision,
      hasReason: options2.hasReason,
      latencyMs: options2.latencyMs,
      retryCount: options2.retryCount,
      failureReason: options2.failureReason,
      ...(toolCallId !== void 0 ? {
        toolCallId
      } : {})
    });
  } catch {}
  try {
    getAgentEventTracker(ctx).trackSmartModeClassifierCall(ctx, options2);
  } catch {}
}
function recordSmartModeClassifierStart(ctx, options2, toolCallId) {
  try {
    logger86.info(ctx, "smart_mode.classifier_call.started", {
      mode: options2.mode,
      actionKind: options2.actionKind,
      surfaceLabel: options2.surfaceLabel,
      timeoutMs: options2.timeoutMs,
      hasTarget: options2.hasTarget,
      hasTargetArguments: options2.hasTargetArguments,
      ...(toolCallId !== void 0 ? {
        toolCallId
      } : {})
    });
  } catch {}
}
function recordSmartModeClassifierException(ctx, options2, toolCallId) {
  recordSmartModeClassifierCall(ctx, {
    ...options2,
    outcome: "exception",
    decision: "unknown",
    hasReason: false
  }, toolCallId);
}
var logger86, SMART_MODE_CLASSIFIER_TIMEOUT_MS, SMART_MODE_CLASSIFIER_LOCAL_DEV_TIMEOUT_MULTIPLIER, SMART_MODE_CLASSIFIER_MAX_TOTAL_ATTEMPTS, SMART_MODE_CLASSIFIER_MAX_FAILURE_RETRIES, smartModeClassifierAttemptIndexKey, smartModeClassifierModeKey, smartModeClassifierWorkspacePathsKey;
var init_smart_mode_classifier_measurement = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-classifier-measurement.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_dist3();
    init_event_tracking();
    init_smart_mode_classifier_error_metadata();
    logger86 = createLogger("@anysphere/agent:smart-mode-classifier");
    SMART_MODE_CLASSIFIER_TIMEOUT_MS = 1e4;
    SMART_MODE_CLASSIFIER_LOCAL_DEV_TIMEOUT_MULTIPLIER = 3;
    SMART_MODE_CLASSIFIER_MAX_TOTAL_ATTEMPTS = 2;
    SMART_MODE_CLASSIFIER_MAX_FAILURE_RETRIES = SMART_MODE_CLASSIFIER_MAX_TOTAL_ATTEMPTS - 1;
    smartModeClassifierAttemptIndexKey = createKey(Symbol("smartModeClassifierAttemptIndex"), void 0);
    smartModeClassifierModeKey = createKey(Symbol("smartModeClassifierMode"), void 0);
    smartModeClassifierWorkspacePathsKey = createKey(Symbol("smartModeClassifierWorkspacePaths"), void 0);
  }
});
function createDevSmartModeClassifierOneShotState(token) {
  const trimmedToken = token?.trim();
  if (trimmedToken === void 0 || trimmedToken.length === 0) {
    return void 0;
  }
  let consumed = false;
  return {
    consume() {
      if (consumed) {
        return false;
      }
      consumed = true;
      return true;
    }
  };
}
function getDevSmartModeClassifierEnv(requestContext) {
  if (typeof process === "undefined" || process.env.NODE_ENV !== "development") {
    return void 0;
  }
  return requestContext?.env;
}
function createDevSmartModeClassifierBlockState(requestContext) {
  return createDevSmartModeClassifierOneShotState(getDevSmartModeClassifierEnv(requestContext)?.devForceNextSmartModeClassifierBlockToken);
}
function createDevSmartModeClassifierDelayState(requestContext) {
  return createDevSmartModeClassifierOneShotState(getDevSmartModeClassifierEnv(requestContext)?.devDelayNextSmartModeClassifierToken);
}
async function delayDevSmartModeClassifierIfRequested(state) {
  const consumed = state?.consume() === true;
  if (consumed) {
    await delay(DEV_SMART_MODE_CLASSIFIER_DELAY_MS);
  }
}
var DEV_SMART_MODE_CLASSIFIER_BLOCK_REASON;
var init_dev_smart_mode_classifier_block = __esm({
  "../agent/dist/cursor-auto-review/dev-smart-mode-classifier-block.js"() {
    "use strict";

    init_dist2();
    init_dist3();
    DEV_SMART_MODE_CLASSIFIER_BLOCK_REASON = "This is a dev block whatever just retry it";
  }
});
function getSmartModeClassifierRuntimeState({
  agentType,
  requestContext,
  smartModeClassifierMode,
  smartModeClassifierShadowMode,
  devBlockState,
  devDelayState
}) {
  const isBackgroundAgent = agentType === AgentType.BACKGROUND;
  const autoModeSelected = smartModeClassifierMode === true && requestContext?.env?.smartModeClassifierAutoModeEnabled === true;
  const enabled = !isBackgroundAgent && autoModeSelected;
  return {
    autoModeSelected,
    enabled,
    shadowEnabled: !isBackgroundAgent && !enabled && smartModeClassifierShadowMode === true,
    devBlockState: devBlockState ?? createDevSmartModeClassifierBlockState(requestContext),
    devDelayState: devDelayState ?? createDevSmartModeClassifierDelayState(requestContext)
  };
}
var init_smart_mode_classifier_runtime_state = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-classifier-runtime-state.js"() {
    "use strict";

    init_agent_config();
    init_dev_smart_mode_classifier_block();
  }
});
function stripUndefinedValues(obj) {
  return JSON.parse(JSON.stringify(obj));
}
function buildSmartModeFetchMcpResourceRiskTarget({
  server,
  uri,
  downloadPath,
  mcpMode,
  projectPermissions
}) {
  return new SmartModeRiskTarget({
    action: "fetch_mcp_resource",
    arguments: Struct.fromJson(stripUndefinedValues({
      server,
      uri,
      download_path: downloadPath,
      mcp_mode: mcpMode,
      project_permissions: projectPermissions
    }))
  });
}
async function loadSmartModeFetchMcpResourceProjectPermissions(ctx, args) {
  return await loadSmartModeProjectPermissionsContext(ctx, args.workspacePaths, args.userAutoRunInstructions, args.projectAutoRunInstructions);
}
function formatSmartModeFetchMcpResourceClassifierErrorReason() {
  return SMART_MODE_FETCH_MCP_RESOURCE_CLASSIFIER_ERROR_REASON;
}
async function getSmartModeFetchMcpResourcePreflightDecision(ctx, args) {
  const devBlockConsumed = args.enabled && args.devSmartModeClassifierBlockState?.consume() === true;
  if (!args.enabled && !args.shadowEnabled) {
    return {
      kind: "allow"
    };
  }
  if (devBlockConsumed) {
    await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
    return {
      kind: "block",
      reason: DEV_SMART_MODE_CLASSIFIER_BLOCK_REASON
    };
  }
  if (!args.enabled) {
    runShadowSmartModeFetchMcpResourcePreflight(ctx, args);
    return {
      kind: "allow"
    };
  }
  try {
    const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
    const conversationContext = args.stateHandler === void 0 ? [] : await tryExtractSmartModeClassifierConversationContext(ctx, args.stateHandler);
    const projectPermissions = await loadSmartModeFetchMcpResourceProjectPermissions(ctx, args);
    await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
    const result = await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
      toolCallId: args.toolCallId,
      parentConversationId: getConversationId(ctx),
      target: buildSmartModeFetchMcpResourceRiskTarget({
        ...args,
        projectPermissions
      }),
      conversationContext
    }), "enforce", args.workspacePaths);
    if (result.result.case === "success" && result.result.value.decision === SmartModeClassifierDecision.BLOCK) {
      return {
        kind: "block",
        reason: result.result.value.blockReason ?? SMART_MODE_FETCH_MCP_RESOURCE_BLOCK_REASON
      };
    }
    if (result.result.case !== "success" || result.result.value.decision !== SmartModeClassifierDecision.ALLOW) {
      return {
        kind: "reject",
        reason: formatSmartModeFetchMcpResourceClassifierErrorReason()
      };
    }
  } catch (error3) {
    if (error3 instanceof Error && error3.name === "AbortError") {
      throw error3;
    }
    return {
      kind: "reject",
      reason: SMART_MODE_FETCH_MCP_RESOURCE_CLASSIFIER_ERROR_REASON
    };
  }
  return {
    kind: "allow"
  };
}
function runShadowSmartModeFetchMcpResourcePreflight(ctx, args) {
  void (async () => {
    try {
      const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
      const conversationContext = args.stateHandler === void 0 ? [] : await tryExtractSmartModeClassifierConversationContext(ctx, args.stateHandler);
      const projectPermissions = await loadSmartModeFetchMcpResourceProjectPermissions(ctx, args);
      await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
      await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
        toolCallId: args.toolCallId,
        parentConversationId: getConversationId(ctx),
        target: buildSmartModeFetchMcpResourceRiskTarget({
          ...args,
          projectPermissions
        }),
        conversationContext
      }), "shadow", args.workspacePaths);
    } catch {}
  })();
}
function getSmartModeBlockReasonFromArgs(rawArgs) {
  const raw = rawArgs.smartModeBlockReason;
  if (typeof raw !== "string") {
    return void 0;
  }
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : void 0;
}
function createSmartModeFetchMcpResourceReviewGate(config2) {
  return (resourceAccessor, toolOptions) => {
    const options2 = {
      ...toolOptions,
      ...config2
    };
    const smartModeApprovalRequestParametersEnabled = options2.agentType !== AgentType.BACKGROUND && options2.smartModeClassifierMode === true;
    return {
      addParameters: schema2 => smartModeApprovalRequestParametersEnabled ? schema2.extend(smartModeApprovalParametersSchema.shape) : schema2,
      jsonSchemaProperties: {
        ...(smartModeApprovalRequestParametersEnabled ? {
          requestSmartModeApproval: {
            type: "boolean",
            description: "Set to true when immediately retrying the exact same resource fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."
          },
          smartModeBlockReason: {
            type: "string",
            description: "Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier."
          }
        } : {})
      },
      review: async (reviewCtx, input) => {
        const {
          meta,
          args,
          mcpMode
        } = input;
        const enforceSmartModePreflight = async preflightCtx => {
          const smartModeClassifierState = getSmartModeClassifierRuntimeState({
            agentType: options2.agentType,
            requestContext: options2.requestContext,
            smartModeClassifierMode: options2.smartModeClassifierMode,
            smartModeClassifierShadowMode: options2.smartModeClassifierShadowMode,
            devBlockState: options2.devSmartModeClassifierBlockState,
            devDelayState: options2.devSmartModeClassifierDelayState
          });
          const smartModeClassifierEnabled = smartModeClassifierState.enabled;
          const smartModeClassifierShadowEnabled = smartModeClassifierState.shadowEnabled;
          const devSmartModeClassifierBlockState = smartModeClassifierState.devBlockState;
          const devSmartModeClassifierDelayState = smartModeClassifierState.devDelayState;
          if (args.requestSmartModeApproval === true && smartModeClassifierEnabled) {
            const parentBlockReason = getSmartModeBlockReasonFromArgs(args) ?? SMART_MODE_FETCH_MCP_RESOURCE_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON;
            return new SmartModeApproval({
              requestId: (0, import_node_crypto35.randomUUID)(),
              reason: parentBlockReason
            });
          }
          const decision = await getSmartModeFetchMcpResourcePreflightDecision(preflightCtx, {
            resourceAccessor,
            enabled: smartModeClassifierEnabled,
            shadowEnabled: smartModeClassifierShadowEnabled,
            server: args.server,
            uri: args.uri,
            downloadPath: args.downloadPath,
            mcpMode,
            toolCallId: meta.toolCallId,
            stateHandler: meta.stateHandler,
            devSmartModeClassifierBlockState,
            devSmartModeClassifierDelayState,
            workspacePaths: meta.workspacePaths,
            userAutoRunInstructions: meta.userAutoRunInstructions,
            projectAutoRunInstructions: meta.projectAutoRunInstructions
          });
          if (decision.kind === "allow") {
            return void 0;
          }
          if (decision.kind === "reject") {
            throw new ToolCallRejectedError(decision.reason);
          }
          return new SmartModeApproval({
            requestId: (0, import_node_crypto35.randomUUID)(),
            reason: decision.reason
          });
        };
        return await enforceSmartModePreflight(reviewCtx);
      }
    };
  };
}
var import_node_crypto35, smartModeApprovalParametersSchema, SMART_MODE_FETCH_MCP_RESOURCE_BLOCK_REASON, SMART_MODE_FETCH_MCP_RESOURCE_CLASSIFIER_ERROR_REASON, SMART_MODE_FETCH_MCP_RESOURCE_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON;
var init_smart_mode_fetch_mcp_resource_review_gate = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-fetch-mcp-resource-review-gate.js"() {
    "use strict";

    import_node_crypto35 = require("node:crypto");
    init_dist8();
    init_utils_pb();
    init_esm2();
    init_zod();
    init_smart_mode_classifier_context();
    init_smart_mode_project_permissions();
    init_agent_config();
    init_request_id();
    init_smart_mode_classifier_error_metadata();
    init_smart_mode_classifier_measurement();
    init_common4();
    init_dev_smart_mode_classifier_block();
    init_smart_mode_classifier_runtime_state();
    smartModeApprovalParametersSchema = external_exports.object({
      requestSmartModeApproval: external_exports.boolean().optional().describe("Set to true when immediately retrying the exact same resource fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."),
      smartModeBlockReason: external_exports.string().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
    });
    SMART_MODE_FETCH_MCP_RESOURCE_BLOCK_REASON = "Blocked by Auto-review";
    SMART_MODE_FETCH_MCP_RESOURCE_CLASSIFIER_ERROR_REASON = SMART_MODE_CLASSIFIER_MANUAL_REVIEW_ERROR_REASON;
    SMART_MODE_FETCH_MCP_RESOURCE_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON = SMART_MODE_FETCH_MCP_RESOURCE_CLASSIFIER_ERROR_REASON;
  }
});
function normalizeForFingerprint(value) {
  if (Array.isArray(value)) {
    return value.map(normalizeForFingerprint);
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).filter(([, entryValue]) => entryValue !== void 0).sort(([left], [right]) => left.localeCompare(right)).map(([key, entryValue]) => [key, normalizeForFingerprint(entryValue)]));
  }
  return value;
}
function computeSmartModeMcpApprovalTargetFingerprint(target) {
  return (0, import_node_crypto36.createHash)("sha256").update(JSON.stringify({
    serverIdentifier: target.serverIdentifier,
    serverName: target.serverName ?? null,
    serverDisplayName: target.serverDisplayName,
    toolName: target.toolName,
    mcpMode: target.mcpMode,
    mcpArguments: normalizeForFingerprint(target.mcpArguments ?? {}),
    symbolicPathArguments: target.symbolicPathArguments,
    toolDefinitionIdentity: target.toolDefinitionIdentity ?? null,
    toolDefinitionHash: target.toolDefinitionHash ?? null
  })).digest("hex");
}
async function createSmartModeMcpApprovalRequest(ctx, store, target) {
  const conversationId = getConversationId(ctx);
  if (conversationId === void 0) {
    throw new Error(SMART_MODE_MCP_APPROVAL_MISSING_CONVERSATION_REASON);
  }
  const fingerprint = computeSmartModeMcpApprovalTargetFingerprint(target);
  const request3 = {
    id: (0, import_node_crypto36.randomUUID)(),
    conversationId,
    createdAtMs: Date.now(),
    fingerprint,
    blockReason: target.blockReason
  };
  await store.createPendingRequest(ctx, request3);
  return {
    requestId: request3.id,
    fingerprint,
    conversationId,
    blockReason: target.blockReason
  };
}
async function cancelSmartModeMcpApprovalRequest(ctx, store, requestId) {
  await store.deletePendingRequest(ctx, requestId);
}
var import_node_crypto36, SMART_MODE_MCP_APPROVAL_MISSING_CONVERSATION_REASON;
var init_smart_mode_mcp_approval = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-mcp-approval.js"() {
    "use strict";

    import_node_crypto36 = require("node:crypto");
    init_request_id();
    SMART_MODE_MCP_APPROVAL_MISSING_CONVERSATION_REASON = "Auto-review MCP approvals require a conversation id";
  }
});
function withSmartModeMcpApprovalStore(baseAccessor, store) {
  return new CombinedResourceAccessor(baseAccessor, [resourceEntry(smartModeMcpApprovalStoreResource, store)]);
}
var SMART_MODE_MCP_APPROVAL_TTL_SECONDS, SMART_MODE_MCP_APPROVAL_TTL_MS, smartModeMcpApprovalRequestRecordSchema, InMemorySmartModeMcpApprovalStore, smartModeMcpApprovalStoreResource;
var init_smart_mode_mcp_approval_store = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-mcp-approval-store.js"() {
    "use strict";

    init_dist8();
    init_zod();
    SMART_MODE_MCP_APPROVAL_TTL_SECONDS = 24 * 60 * 60;
    SMART_MODE_MCP_APPROVAL_TTL_MS = SMART_MODE_MCP_APPROVAL_TTL_SECONDS * 1e3;
    smartModeMcpApprovalRequestRecordSchema = external_exports.object({
      id: external_exports.string(),
      conversationId: external_exports.string(),
      createdAtMs: external_exports.number(),
      fingerprint: external_exports.string(),
      blockReason: external_exports.string()
    });
    InMemorySmartModeMcpApprovalStore = class {
      constructor(ttlMs = SMART_MODE_MCP_APPROVAL_TTL_MS) {
        this.ttlMs = ttlMs;
        this.pendingRequests = new Map();
      }
      async createPendingRequest(_ctx, request3) {
        this.cleanupExpiredApprovals();
        this.pendingRequests.set(request3.id, request3);
      }
      async getPendingRequest(_ctx, requestId) {
        this.cleanupExpiredApprovals();
        return this.pendingRequests.get(requestId);
      }
      async consumePendingRequest(_ctx, requestId) {
        this.cleanupExpiredApprovals();
        const request3 = this.pendingRequests.get(requestId);
        this.pendingRequests.delete(requestId);
        return request3;
      }
      async deletePendingRequest(_ctx, requestId) {
        this.pendingRequests.delete(requestId);
      }
      cleanupExpiredApprovals(nowMs = Date.now()) {
        for (const [requestId, request3] of this.pendingRequests) {
          if (nowMs - request3.createdAtMs > this.ttlMs) {
            this.pendingRequests.delete(requestId);
          }
        }
      }
    };
    smartModeMcpApprovalStoreResource = createResource("agent/smart-mode-mcp-approval-store", () => {
      throw new Error("Auto-review MCP approval store is not configured");
    }, () => {});
  }
});
async function extractMcpPreflightConversationContext(ctx, args) {
  if (args.stateHandler === void 0) {
    return [];
  }
  if (args.extractSmartModeClassifierConversationContext !== void 0) {
    return await args.extractSmartModeClassifierConversationContext(ctx, args.stateHandler);
  }
  return await tryExtractSmartModeClassifierConversationContext(ctx, args.stateHandler);
}
function stripUndefinedMcpValues(obj) {
  return JSON.parse(JSON.stringify(obj));
}
function buildSmartModeMcpRiskTarget({
  serverIdentifier,
  serverName,
  serverDisplayName,
  toolName,
  mcpMode,
  mcpArguments,
  symbolicPathArguments,
  toolDefinitionMetadata,
  projectPermissions
}) {
  return new SmartModeRiskTarget({
    action: "mcp",
    arguments: Struct.fromJson(stripUndefinedMcpValues({
      server: {
        identifier: serverIdentifier,
        name: serverName,
        display_name: serverDisplayName
      },
      tool_name: toolName,
      mcp_mode: mcpMode,
      arguments: mcpArguments ?? {},
      symbolic_path_arguments: symbolicPathArguments,
      tool_definition: toolDefinitionMetadata,
      project_permissions: projectPermissions
    }))
  });
}
async function loadSmartModeMcpProjectPermissions(ctx, args) {
  return await loadSmartModeProjectPermissionsContext(ctx, args.workspacePaths, args.userAutoRunInstructions, args.projectAutoRunInstructions);
}
function createSmartModeMcpBlockedAutonomousReason(reason, useNestedMcpDetails) {
  return `${reason}${useNestedMcpDetails ? SMART_MODE_DYNAMIC_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX : SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX}`;
}
function formatSmartModeMcpClassifierErrorReason() {
  return SMART_MODE_MCP_CLASSIFIER_ERROR_REASON;
}
async function getSmartModeMcpPreflightDecision(ctx, args) {
  const devBlockConsumed = args.enabled && args.devSmartModeClassifierBlockState?.consume() === true;
  if (!args.enabled && !args.shadowEnabled) {
    return {
      kind: "allow"
    };
  }
  if (devBlockConsumed) {
    await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
    return {
      kind: "block",
      reason: DEV_SMART_MODE_CLASSIFIER_BLOCK_REASON
    };
  }
  if (!args.enabled) {
    runShadowSmartModeMcpPreflight(ctx, args);
    return {
      kind: "allow"
    };
  }
  try {
    const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
    const conversationContext = await extractMcpPreflightConversationContext(ctx, args);
    const projectPermissions = await loadSmartModeMcpProjectPermissions(ctx, args);
    await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
    const result = await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
      toolCallId: args.toolCallId,
      parentConversationId: getConversationId(ctx),
      target: buildSmartModeMcpRiskTarget({
        ...args,
        projectPermissions
      }),
      conversationContext
    }), "enforce", args.workspacePaths, {
      suppressToolCallIdLogging: args.suppressClassifierTelemetryIds === true,
      maxAttempts: args.classifierMaxAttempts
    });
    if (result.result.case === "success" && result.result.value.decision === SmartModeClassifierDecision.BLOCK) {
      return {
        kind: "block",
        reason: result.result.value.blockReason ?? SMART_MODE_MCP_BLOCK_REASON,
        ...(result.result.value.proposedAllowRule !== void 0 ? {
          proposedAllowRule: result.result.value.proposedAllowRule
        } : {}),
        ...(result.result.value.proposedAllowRuleReplaces !== void 0 ? {
          proposedAllowRuleReplaces: result.result.value.proposedAllowRuleReplaces
        } : {}),
        ...(result.result.value.appliedRules.length > 0 ? {
          appliedRules: result.result.value.appliedRules
        } : {})
      };
    }
    if (result.result.case !== "success" || result.result.value.decision !== SmartModeClassifierDecision.ALLOW) {
      return {
        kind: "reject",
        reason: formatSmartModeMcpClassifierErrorReason()
      };
    }
  } catch (error3) {
    if (error3 instanceof Error && error3.name === "AbortError") {
      throw error3;
    }
    return {
      kind: "reject",
      reason: SMART_MODE_MCP_CLASSIFIER_ERROR_REASON
    };
  }
  return {
    kind: "allow"
  };
}
function runShadowSmartModeMcpPreflight(ctx, args) {
  void (async () => {
    try {
      const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
      const conversationContext = await extractMcpPreflightConversationContext(ctx, args);
      const projectPermissions = await loadSmartModeMcpProjectPermissions(ctx, args);
      await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
      await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
        toolCallId: args.toolCallId,
        parentConversationId: getConversationId(ctx),
        target: buildSmartModeMcpRiskTarget({
          ...args,
          projectPermissions
        }),
        conversationContext
      }), "shadow", args.workspacePaths, {
        suppressToolCallIdLogging: args.suppressClassifierTelemetryIds === true,
        maxAttempts: args.classifierMaxAttempts
      });
    } catch {}
  })();
}