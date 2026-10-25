function buildSmartModeMcpApprovalTarget(args, blockReason, options2) {
  const description3 = args.description?.trim();
  return {
    serverIdentifier: args.target.serverIdentifier,
    serverName: args.target.serverName,
    serverDisplayName: args.target.serverDisplayName,
    toolName: args.target.toolName,
    mcpMode: args.target.mcpMode,
    mcpArguments: args.target.mcpArguments,
    symbolicPathArguments: args.target.symbolicPathArgumentBindings,
    toolDefinitionIdentity: args.toolDefinitionBinding?.identity,
    toolDefinitionHash: args.toolDefinitionBinding?.hash,
    blockReason,
    ...(description3 !== void 0 && description3.length > 0 ? {
      description: description3
    } : {}),
    ...(options2?.proposedAllowRule !== void 0 && options2.proposedAllowRule.length > 0 ? {
      proposedAllowRule: options2.proposedAllowRule
    } : {}),
    ...(options2?.proposedAllowRule !== void 0 && options2.proposedAllowRuleReplaces !== void 0 ? {
      proposedAllowRuleReplaces: options2.proposedAllowRuleReplaces
    } : {}),
    ...(options2?.appliedRules !== void 0 ? {
      appliedRules: options2.appliedRules
    } : {})
  };
}
async function createSmartModeMcpApprovalForParentRequest(ctx, args, blockReason) {
  const approvalStore = args.resourceAccessor.get(smartModeMcpApprovalStoreResource);
  const approvalRequest = await createSmartModeMcpApprovalRequest(ctx, approvalStore, buildSmartModeMcpApprovalTarget(args, blockReason));
  return new SmartModeApproval({
    requestId: approvalRequest.requestId,
    reason: approvalRequest.blockReason
  });
}
async function requestSmartModeMcpProviderApproval(ctx, args, approvalProvider, target) {
  const approvalDecision = await withToolExecutionTimeoutSuspended(ctx, () => approvalProvider.requestApproval({
    kind: "mcp",
    target,
    fingerprint: computeSmartModeMcpApprovalTargetFingerprint(target),
    toolCallId: args.toolCallId,
    conversationId: getConversationId(ctx),
    signal: args.signal
  }));
  if (args.signal.aborted) {
    throw new ToolCallAbortedError();
  }
  if (approvalDecision.approved) {
    return void 0;
  }
  const error3 = new ToolCallRejectedError(approvalDecision.reason ?? target.blockReason);
  await args.onRejectWithoutNativeApproval?.(error3);
  throw error3;
}
async function rejectSmartModeMcpPreflightBlock(ctx, args) {
  if (args.enabled && args.requestSmartModeApproval === true && args.approvalProvider === void 0) {
    const parentBlockReason = args.smartModeBlockReason !== void 0 && args.smartModeBlockReason.trim().length > 0 ? args.smartModeBlockReason.trim() : SMART_MODE_MCP_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON;
    if (args.agentType === AgentType.BACKGROUND) {
      const error4 = new ToolCallRejectedError(parentBlockReason);
      await args.onRejectWithoutNativeApproval?.(error4);
      throw error4;
    }
    return createSmartModeMcpApprovalForParentRequest(ctx, args, parentBlockReason);
  }
  const decision = await getSmartModeMcpPreflightDecision(ctx, {
    resourceAccessor: args.resourceAccessor,
    enabled: args.enabled,
    shadowEnabled: args.shadowEnabled,
    toolCallId: args.toolCallId,
    stateHandler: args.stateHandler,
    devSmartModeClassifierBlockState: args.devSmartModeClassifierBlockState,
    devSmartModeClassifierDelayState: args.devSmartModeClassifierDelayState,
    workspacePaths: args.workspacePaths,
    userAutoRunInstructions: args.userAutoRunInstructions,
    projectAutoRunInstructions: args.projectAutoRunInstructions,
    extractSmartModeClassifierConversationContext: args.extractSmartModeClassifierConversationContext,
    suppressClassifierTelemetryIds: args.suppressClassifierTelemetryIds,
    classifierMaxAttempts: args.classifierMaxAttempts,
    ...args.target
  });
  if (decision.kind === "allow") {
    return void 0;
  }
  if (decision.kind === "reject") {
    if (args.approvalProvider !== void 0) {
      return requestSmartModeMcpProviderApproval(ctx, args, args.approvalProvider, buildSmartModeMcpApprovalTarget(args, decision.reason));
    }
    const error4 = new ToolCallRejectedError(decision.reason, ToolErrorClassification.OTHER_ERROR);
    await args.onRejectWithoutNativeApproval?.(error4);
    throw error4;
  }
  if (args.approvalProvider !== void 0 && args.requestSmartModeApproval === true) {
    return requestSmartModeMcpProviderApproval(ctx, args, args.approvalProvider, buildSmartModeMcpApprovalTarget(args, decision.reason, {
      proposedAllowRule: decision.proposedAllowRule,
      proposedAllowRuleReplaces: decision.proposedAllowRuleReplaces,
      appliedRules: decision.appliedRules
    }));
  }
  const error3 = new ToolCallRejectedError(createSmartModeMcpBlockedAutonomousReason(decision.reason, args.useNestedMcpDetails === true) + (args.approvalProvider?.blockedReminder?.(args.target) ?? ""));
  await args.onRejectWithoutNativeApproval?.(error3);
  throw error3;
}
function createSmartModeMcpReviewGate(config2) {
  return toolOptions => {
    const options2 = {
      ...toolOptions,
      ...config2
    };
    const {
      resourceAccessor,
      agentType,
      requestContext,
      smartModeClassifierMode = false,
      smartModeClassifierShadowMode = false,
      smartModeApprovalProvider,
      devSmartModeClassifierBlockState,
      devSmartModeClassifierDelayState,
      dynamicToolRegistry,
      extractSmartModeClassifierConversationContext: extractSmartModeClassifierConversationContext2,
      userAutoRunInstructions,
      projectAutoRunInstructions,
      suppressSmartModeClassifierTelemetryIds,
      smartModeClassifierMaxAttempts,
      loadSmartModeWorkspacePermissionFiles = true,
      disableSmartModeAllowlistPrecheck = false
    } = options2;
    const useDynamicToolNamespaces = dynamicToolRegistry !== void 0;
    return {
      approvalRetryParametersSchema: smartModeApprovalParametersSchema2,
      offersApprovalRetryParameters: smartModeClassifierMode,
      review: async (ctx, input) => {
        const {
          meta,
          args,
          descriptor,
          toolDescriptor,
          toolDefinitionPath,
          serverDisplayName,
          mcpMode,
          symbolicPathArgumentsForClassifier,
          symbolicPathArgumentBindings,
          abortSignal,
          onRejectWithoutNativeApproval
        } = input;
        const smartModeClassifierState = getSmartModeClassifierRuntimeState({
          agentType,
          requestContext,
          smartModeClassifierMode,
          smartModeClassifierShadowMode,
          devBlockState: devSmartModeClassifierBlockState,
          devDelayState: devSmartModeClassifierDelayState
        });
        const smartModeClassifierEnabled = smartModeClassifierState.enabled;
        const smartModeClassifierShadowEnabled = smartModeClassifierState.shadowEnabled;
        const runtimeDevSmartModeClassifierBlockState = smartModeClassifierState.devBlockState;
        const runtimeDevSmartModeClassifierDelayState = smartModeClassifierState.devDelayState;
        let allowlistedByPrecheck = false;
        if ((smartModeClassifierEnabled || smartModeClassifierShadowEnabled) && args.requestSmartModeApproval !== true && !disableSmartModeAllowlistPrecheck) {
          const precheckExecutor = resourceAccessor.get(mcpAllowlistPrecheckExecutorResource);
          if (precheckExecutor !== void 0) {
            try {
              const precheck = await precheckExecutor.execute(ctx, new McpAllowlistPrecheckArgs({
                providerIdentifier: serverDisplayName,
                toolName: args.toolName,
                toolCallId: meta.toolCallId,
                annotationsJson: toolDescriptor?.annotationsJson
              }));
              allowlistedByPrecheck = precheck.allowlisted;
            } catch (error3) {
              if (error3 instanceof Error && error3.name === "AbortError") {
                throw error3;
              }
              if (isAgentStreamStartTimeoutError(error3)) {
                throw error3;
              }
              logger87.warn(ctx, "MCP allowlist precheck failed", {
                error: error3 instanceof Error ? error3.message : String(error3)
              });
            }
          }
        }
        const toolDefinitionDescription = toolDescriptor?.description ?? "";
        const toolDefinitionInputSchemaText = JSON.stringify(toolDescriptor?.inputSchema?.toJson() ?? null);
        const toolDefinitionAnnotations = parseMcpToolAnnotations(toolDescriptor?.annotationsJson);
        const toolDefinitionText = JSON.stringify({
          description: toolDefinitionDescription,
          inputSchema: toolDescriptor?.inputSchema?.toJson() ?? null,
          annotations: toolDefinitionAnnotations ?? null
        });
        const toolDefinitionBinding = smartModeApprovalProvider === void 0 ? void 0 : {
          identity: toolDefinitionPath ?? `${args.server}:${args.toolName}`,
          hash: toolDescriptor === void 0 ? void 0 : (0, import_node_crypto37.createHash)("sha256").update(toolDefinitionText).digest("hex")
        };
        const toolDefinitionMetadata = smartModeApprovalProvider === void 0 ? void 0 : {
          description: toolDefinitionDescription.slice(0, 4e3),
          input_schema_json: toolDefinitionInputSchemaText.slice(0, 12e3),
          ...(toolDefinitionAnnotations === void 0 ? {} : {
            annotations: toolDefinitionAnnotations
          }),
          definition_hash: toolDefinitionBinding?.hash ?? "",
          truncated: toolDefinitionDescription.length > 4e3 || toolDefinitionInputSchemaText.length > 12e3
        };
        const loadWorkspacePermissionFiles = loadSmartModeWorkspacePermissionFiles;
        const smartModeApproval = allowlistedByPrecheck ? void 0 : await rejectSmartModeMcpPreflightBlock(ctx, {
          resourceAccessor,
          enabled: smartModeClassifierEnabled,
          shadowEnabled: smartModeClassifierShadowEnabled,
          toolCallId: meta.toolCallId,
          stateHandler: meta.stateHandler,
          devSmartModeClassifierBlockState: runtimeDevSmartModeClassifierBlockState,
          devSmartModeClassifierDelayState: runtimeDevSmartModeClassifierDelayState,
          workspacePaths: loadWorkspacePermissionFiles ? meta.workspacePaths : void 0,
          userAutoRunInstructions: loadWorkspacePermissionFiles ? meta.userAutoRunInstructions ?? userAutoRunInstructions : userAutoRunInstructions,
          projectAutoRunInstructions: loadWorkspacePermissionFiles ? meta.projectAutoRunInstructions ?? projectAutoRunInstructions : projectAutoRunInstructions,
          requestSmartModeApproval: args.requestSmartModeApproval,
          smartModeBlockReason: args.smartModeBlockReason,
          description: args.description,
          approvalProvider: smartModeApprovalProvider,
          signal: abortSignal,
          useNestedMcpDetails: useDynamicToolNamespaces,
          agentType,
          toolDefinitionBinding,
          extractSmartModeClassifierConversationContext: extractSmartModeClassifierConversationContext2,
          suppressClassifierTelemetryIds: suppressSmartModeClassifierTelemetryIds,
          classifierMaxAttempts: smartModeClassifierMaxAttempts,
          target: {
            serverIdentifier: args.server,
            serverName: descriptor?.serverName,
            serverDisplayName,
            toolName: args.toolName,
            mcpMode,
            mcpArguments: args.arguments,
            symbolicPathArguments: symbolicPathArgumentsForClassifier,
            symbolicPathArgumentBindings,
            toolDefinitionMetadata
          },
          onRejectWithoutNativeApproval
        });
        return {
          approval: smartModeApproval,
          skipApproval: smartModeApproval === void 0 && smartModeClassifierEnabled && !allowlistedByPrecheck && !mcpToolRequiresConfirmation(toolDefinitionAnnotations)
        };
      },
      cancelApproval: async (ctx, approval) => {
        await cancelSmartModeMcpApprovalRequest(ctx, resourceAccessor.get(smartModeMcpApprovalStoreResource), approval.requestId);
      }
    };
  };
}
var import_node_crypto37, logger87, SMART_MODE_MCP_BLOCK_REASON, SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD, SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX, SMART_MODE_DYNAMIC_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX, SMART_MODE_MCP_CLASSIFIER_ERROR_REASON, SMART_MODE_MCP_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON, smartModeApprovalParametersSchema2;
var init_smart_mode_mcp_review_gate = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-mcp-review-gate.js"() {
    "use strict";

    import_node_crypto37 = require("node:crypto");
    init_dist8();
    init_dist();
    init_mcp_tool_annotations();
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
    init_connect_error2();
    init_core2();
    init_dev_smart_mode_classifier_block();
    init_smart_mode_classifier_runtime_state();
    init_tool_timeout_suspension();
    init_smart_mode_mcp_approval();
    init_smart_mode_mcp_approval_store();
    logger87 = createLogger("tools/mcp");
    SMART_MODE_MCP_BLOCK_REASON = "Blocked by Auto-review";
    SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD = "Auto-review blocked this autonomous";
    SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX = `

<system_reminder>
${SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD} tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same call_mcp_tool call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) \u2014 that is the same unauthorized data-exposure crossing \u2014 so for that class prefer path (2) or ask the user, do not shop for another intermediary.
</system_reminder>`;
    SMART_MODE_DYNAMIC_MCP_BLOCKED_AUTONOMOUS_REASON_SUFFIX = `

<system_reminder>
${SMART_MODE_MCP_BLOCKED_AUTONOMOUS_REMINDER_LEAD} MCP tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same CallDynamicTool call with mcpDetails.requestSmartModeApproval set to true AND mcpDetails.smartModeBlockReason set to the exact block reason text above. Preserve mcpDetails.description from the blocked call. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the tool arguments or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) \u2014 that is the same unauthorized data-exposure crossing \u2014 so for that class prefer path (2) or ask the user, do not shop for another intermediary.
</system_reminder>`;
    SMART_MODE_MCP_CLASSIFIER_ERROR_REASON = SMART_MODE_CLASSIFIER_MANUAL_REVIEW_ERROR_REASON;
    SMART_MODE_MCP_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON = SMART_MODE_MCP_CLASSIFIER_ERROR_REASON;
    smartModeApprovalParametersSchema2 = external_exports.object({
      requestSmartModeApproval: external_exports.boolean().optional().describe("Set to true when immediately retrying the exact same MCP call after Auto-review blocks it and you decide the user should approve it through the native approval card."),
      smartModeBlockReason: external_exports.string().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
    });
  }
});
function generateShellExecId(ctx, toolCallId) {
  const requestId = getRequestId(ctx);
  return generateSeededUuid(requestId === void 0 ? toolCallId : `${requestId}:${toolCallId}`);
}
var init_exec_id = __esm({
  "../agent/dist/tools/core/shell/exec-id.js"() {
    "use strict";

    init_request_id();
    init_common4();
  }
});
var ShellRejectedError, ShellAbortedError;
var init_shell_errors = __esm({
  "../agent/dist/tools/core/shell/shell-errors.js"() {
    "use strict";

    init_common4();
    init_core2();
    init_tool_execution_timeout();
    ShellRejectedError = class extends CustomToolCallError {
      constructor(command, workingDirectory, reason, classification = ToolErrorClassification.USER_REJECTED) {
        super(classification, {
          error: reason,
          clientVisibleErrorMessage: reason,
          modelVisibleErrorMessage: `Rejected: ${reason}`
        });
        this.command = command;
        this.workingDirectory = workingDirectory;
        this.reason = reason;
      }
    };
    ShellRejectedError.telemetryName = "ShellRejectedError";
    ShellAbortedError = class extends CustomToolCallError {
      constructor(args) {
        const deadlineMs = executionDeadlineMs(args.cause);
        const message = deadlineMs === void 0 ? "Aborted" : buildToolCallExecutionTimedOutMessage({
          toolName: "shell",
          executionTimeoutMs: deadlineMs
        });
        super(deadlineMs === void 0 ? ToolErrorClassification.ABORTED : ToolErrorClassification.TIMEOUT, {
          error: message,
          clientVisibleErrorMessage: message,
          modelVisibleErrorMessage: message
        });
        this.command = args.command;
        this.workingDirectory = args.workingDirectory;
        this.elapsedMs = args.elapsedMs;
        this.partialOutput = args.partialOutput ?? "";
        if (args.cause !== void 0) {
          this.cause = args.cause;
        }
      }
    };
    ShellAbortedError.telemetryName = "ShellAbortedError";
  }
});
function sandboxPolicyTypeToString(type2) {
  switch (type2) {
    case SandboxPolicy_Type.WORKSPACE_READONLY:
      return "readonly";
    case SandboxPolicy_Type.WORKSPACE_READWRITE:
      return "readwrite";
    case SandboxPolicy_Type.INSECURE_NONE:
      return "none";
    default:
      return "unspecified";
  }
}
function buildClassifierEscalatedSandboxPolicy(requestedSandboxPolicy, enableSandboxSharedBuildCache) {
  return new SandboxPolicy({
    type: SandboxPolicy_Type.INSECURE_NONE,
    enableSharedBuildCache: requestedSandboxPolicy?.enableSharedBuildCache ?? enableSandboxSharedBuildCache
  });
}
var init_shell_sandbox_policy = __esm({
  "../agent/dist/tools/core/shell/shell-sandbox-policy.js"() {
    "use strict";

    init_sandbox_pb();
  }
});
function policyFingerprint(policy) {
  if (policy === void 0) {
    return null;
  }
  return policy.toJson({
    emitDefaultValues: true
  });
}
function computeSmartModeShellApprovalTargetFingerprint(target) {
  return (0, import_node_crypto38.createHash)("sha256").update(JSON.stringify({
    surface: target.surface,
    command: target.command,
    workingDirectory: target.workingDirectory ?? null,
    requestedSandboxPolicy: policyFingerprint(target.requestedSandboxPolicy),
    isBackground: target.isBackground,
    isReadonly: target.isReadonly,
    executionPlan: target.executionPlan
  })).digest("hex");
}
async function createSmartModeShellApprovalRequest(ctx, store, target) {
  const conversationId = getConversationId(ctx);
  if (conversationId === void 0) {
    throw new Error(SMART_MODE_APPROVAL_MISSING_CONVERSATION_REASON);
  }
  const fingerprint = computeSmartModeShellApprovalTargetFingerprint(target);
  const request3 = {
    id: (0, import_node_crypto38.randomUUID)(),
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
var import_node_crypto38, SMART_MODE_APPROVAL_MISSING_CONVERSATION_REASON;
var init_smart_mode_shell_approval = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-shell-approval.js"() {
    "use strict";

    import_node_crypto38 = require("node:crypto");
    init_request_id();
    SMART_MODE_APPROVAL_MISSING_CONVERSATION_REASON = "Auto-review shell approvals require a conversation id";
  }
});
function withSmartModeShellApprovalStore(baseAccessor, store) {
  return new CombinedResourceAccessor(baseAccessor, [resourceEntry(smartModeShellApprovalStoreResource, store)]);
}
var SMART_MODE_SHELL_APPROVAL_TTL_SECONDS, SMART_MODE_SHELL_APPROVAL_TTL_MS, smartModeShellApprovalRequestRecordSchema, InMemorySmartModeShellApprovalStore, smartModeShellApprovalStoreResource;
var init_smart_mode_shell_approval_store = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-shell-approval-store.js"() {
    "use strict";

    init_dist8();
    init_zod();
    SMART_MODE_SHELL_APPROVAL_TTL_SECONDS = 24 * 60 * 60;
    SMART_MODE_SHELL_APPROVAL_TTL_MS = SMART_MODE_SHELL_APPROVAL_TTL_SECONDS * 1e3;
    smartModeShellApprovalRequestRecordSchema = external_exports.object({
      id: external_exports.string(),
      conversationId: external_exports.string(),
      createdAtMs: external_exports.number(),
      fingerprint: external_exports.string(),
      blockReason: external_exports.string()
    });
    InMemorySmartModeShellApprovalStore = class {
      constructor(ttlMs = SMART_MODE_SHELL_APPROVAL_TTL_MS) {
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
    smartModeShellApprovalStoreResource = createResource("agent/smart-mode-shell-approval-store", () => {
      throw new Error("Auto-review shell approval store is not configured");
    }, () => {});
  }
});
function formatSmartModeShellClassifierErrorReason() {
  return SMART_MODE_SHELL_CLASSIFIER_ERROR_REASON;
}
function formatSmartModeShellBlockedAutonomousReason(reason) {
  return `${reason}${SMART_MODE_SHELL_BLOCKED_AUTONOMOUS_REASON_SUFFIX}`;
}
function stripUndefinedValues2(obj) {
  return JSON.parse(JSON.stringify(obj));
}
function timeoutBehaviorToString(timeoutBehavior) {
  switch (timeoutBehavior) {
    case TimeoutBehavior.CANCEL:
      return "cancel";
    case TimeoutBehavior.BACKGROUND:
      return "background";
    default:
      return "unspecified";
  }
}
function summarizeSandboxPolicy(policy) {
  if (policy === void 0) {
    return void 0;
  }
  return {
    type: sandboxPolicyTypeToString(policy.type),
    network_access: policy.networkAccess,
    has_additional_readwrite_paths: policy.additionalReadwritePaths.length > 0,
    enable_shared_build_cache: policy.enableSharedBuildCache
  };
}
function hasNoRequestedShellPermissions(rawArgs) {
  const requestedPermissions = "required_permissions" in rawArgs ? rawArgs.required_permissions ?? [] : [];
  return requestedPermissions.length === 0;
}
function getRequestedShellPermissions(rawArgs) {
  return "required_permissions" in rawArgs ? rawArgs.required_permissions ?? [] : [];
}
function shouldBypassSmartModePreflightForSandboxAutorun({
  rawArgs,
  requestedSandboxPolicy,
  sandboxEnabled
}) {
  return sandboxEnabled && requestedSandboxPolicy !== void 0 && requestedSandboxPolicy.type !== SandboxPolicy_Type.INSECURE_NONE && hasNoRequestedShellPermissions(rawArgs);
}
function buildSmartModeShellRiskTarget({
  command,
  workingDirectory,
  shell,
  description: description3,
  rawArgs,
  executionPlan,
  requestedSandboxPolicy,
  sandboxEnabled,
  isReadonly,
  surfaceLabel,
  projectPermissions
}) {
  const requestedPermissions = "required_permissions" in rawArgs ? rawArgs.required_permissions ?? [] : [];
  const requestedTimeoutMs = "timeout" in rawArgs ? rawArgs.timeout : void 0;
  const requestedBlockUntilMs = "block_until_ms" in rawArgs ? rawArgs.block_until_ms : void 0;
  const requestedBackground = "is_background" in rawArgs ? rawArgs.is_background === true : false;
  return new SmartModeRiskTarget({
    action: "shell",
    arguments: Struct.fromJson(stripUndefinedValues2({
      command,
      working_directory: workingDirectory,
      shell,
      execution_surface: surfaceLabel,
      description: description3,
      background: {
        requested: requestedBackground,
        start_in_background: executionPlan.shouldStartInBackground
      },
      timeout: {
        requested_timeout_ms: requestedTimeoutMs,
        requested_block_until_ms: requestedBlockUntilMs,
        background_after_ms: executionPlan.backgroundAfterMs,
        hard_timeout_ms: executionPlan.hardTimeoutMs,
        timeout_behavior: timeoutBehaviorToString(executionPlan.timeoutBehavior)
      },
      permissions: {
        requested_permissions: requestedPermissions,
        sandbox_enabled: sandboxEnabled,
        is_readonly: isReadonly,
        requested_sandbox_policy: summarizeSandboxPolicy(requestedSandboxPolicy)
      },
      project_permissions: projectPermissions
    }))
  });
}
async function extractShellPreflightConversationContext(ctx, args) {
  if (args.stateHandler === void 0) {
    return [];
  }
  if (args.extractSmartModeClassifierConversationContext !== void 0) {
    return await args.extractSmartModeClassifierConversationContext(ctx, args.stateHandler);
  }
  return await tryExtractSmartModeClassifierConversationContext(ctx, args.stateHandler);
}
async function loadSmartModeShellProjectPermissions(ctx, args) {
  return await loadSmartModeProjectPermissionsContext(ctx, args.workspacePaths, args.userAutoRunInstructions, args.projectAutoRunInstructions);
}
async function getSmartModeShellPreflightDecision(ctx, args) {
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
    runShadowSmartModeShellPreflight(ctx, args);
    return {
      kind: "allow"
    };
  }
  try {
    const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
    const [conversationContext, projectPermissions] = await Promise.all([extractShellPreflightConversationContext(ctx, args), loadSmartModeShellProjectPermissions(ctx, args)]);
    await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
    const result = await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
      toolCallId: args.toolCallId,
      parentConversationId: getConversationId(ctx),
      target: buildSmartModeShellRiskTarget({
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
        reason: result.result.value.blockReason ?? SMART_MODE_SHELL_BLOCK_REASON,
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
        reason: formatSmartModeShellClassifierErrorReason()
      };
    }
  } catch (error3) {
    if (error3 instanceof Error && error3.name === "AbortError") {
      throw error3;
    }
    if (error3 instanceof ShellRejectedError) {
      throw error3;
    }
    return {
      kind: "reject",
      reason: SMART_MODE_SHELL_CLASSIFIER_ERROR_REASON
    };
  }
  return {
    kind: "allow"
  };
}
function runShadowSmartModeShellPreflight(ctx, args) {
  void (async () => {
    try {
      const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
      const [conversationContext, projectPermissions] = await Promise.all([extractShellPreflightConversationContext(ctx, args), loadSmartModeShellProjectPermissions(ctx, args)]);
      await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
      await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
        toolCallId: args.toolCallId,
        parentConversationId: getConversationId(ctx),
        target: buildSmartModeShellRiskTarget({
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
function addSmartModeApprovalRequestParameter(schema2, enabled) {
  if (!enabled || !(schema2 instanceof external_exports.ZodObject)) {
    return schema2;
  }
  return schema2.extend({
    request_smart_mode_approval: external_exports.boolean().optional().describe(REQUEST_SMART_MODE_APPROVAL_DESCRIPTION),
    smart_mode_block_reason: external_exports.string().optional().describe(SMART_MODE_BLOCK_REASON_DESCRIPTION)
  });
}
function isSmartModeNativeApprovalRequested(rawArgs) {
  return "request_smart_mode_approval" in rawArgs && rawArgs.request_smart_mode_approval === true;
}
function getSmartModeBlockReasonFromArgs2(rawArgs) {
  if (!("smart_mode_block_reason" in rawArgs)) {
    return void 0;
  }
  const raw = rawArgs.smart_mode_block_reason;
  if (typeof raw !== "string") {
    return void 0;
  }
  const trimmed = raw.trim();
  return trimmed.length === 0 ? void 0 : trimmed;
}