function createSmartModeShellReviewGate(config2) {
  return toolOptions => {
    const options2 = {
      ...toolOptions,
      ...config2
    };
    return {
      addParameters: schema2 => addSmartModeApprovalRequestParameter(schema2, options2?.agentType !== AgentType.BACKGROUND && options2?.smartModeClassifierMode === true),
      review: async (_reviewCtx, input) => {
        const {
          resourceAccessor,
          interactionHandler,
          meta,
          conversationId,
          rawArgs,
          command,
          workingDirectory,
          shellType,
          description: description3,
          executionPlan,
          isBackground,
          requestedSandboxPolicy,
          analysis,
          protoClassifierResult,
          machineId,
          shellExecuteStartMs
        } = input;
        let smartModeClassifierAllowed = false;
        let smartModeApprovalProviderApproved = false;
        const shellSurfaceLabel = options2?.smartModeApprovalSurface ?? "host_machine";
        const buildApprovalTarget = (blockReason, bindings) => {
          const escalatedSandboxPolicy = options2?.isReadonly === true ? requestedSandboxPolicy : buildClassifierEscalatedSandboxPolicy(requestedSandboxPolicy, options2?.enableSandboxSharedBuildCache);
          return {
            surface: shellSurfaceLabel,
            command,
            workingDirectory,
            requestedSandboxPolicy: escalatedSandboxPolicy,
            isBackground,
            isReadonly: options2?.isReadonly ?? false,
            executionPlan,
            blockReason,
            ...(description3 !== void 0 && description3.trim().length > 0 ? {
              description: description3.trim()
            } : {}),
            ...(bindings?.proposedAllowRule !== void 0 && bindings.proposedAllowRule.length > 0 ? {
              proposedAllowRule: bindings.proposedAllowRule
            } : {}),
            ...(bindings?.proposedAllowRule !== void 0 && bindings.proposedAllowRuleReplaces !== void 0 ? {
              proposedAllowRuleReplaces: bindings.proposedAllowRuleReplaces
            } : {}),
            ...(bindings?.appliedRules !== void 0 ? {
              appliedRules: bindings.appliedRules
            } : {})
          };
        };
        const createNativeApprovalForParentRequest = async (ctx, blockReason) => {
          if (options2?.agentType === AgentType.BACKGROUND) {
            throw new ShellRejectedError(command, workingDirectory, blockReason);
          }
          const approvalStore = resourceAccessor.get(smartModeShellApprovalStoreResource);
          const approvalRequest = await createSmartModeShellApprovalRequest(ctx, approvalStore, buildApprovalTarget(blockReason));
          return new SmartModeApproval({
            requestId: approvalRequest.requestId,
            reason: approvalRequest.blockReason
          });
        };
        const throwIfToolCallAborted = ctx => {
          const abortSignal = interactionHandler.getAbortSignal(ctx);
          if (abortSignal.aborted) {
            throw new ShellAbortedError({
              command,
              workingDirectory,
              elapsedMs: Date.now() - shellExecuteStartMs,
              cause: abortSignal.reason
            });
          }
        };
        const enforceSmartModePreflight = async ctx => {
          const smartModeClassifierState = getSmartModeClassifierRuntimeState({
            agentType: options2?.agentType,
            requestContext: options2?.requestContext,
            smartModeClassifierMode: options2?.smartModeClassifierMode,
            smartModeClassifierShadowMode: options2?.smartModeClassifierShadowMode,
            devBlockState: options2?.devSmartModeClassifierBlockState,
            devDelayState: options2?.devSmartModeClassifierDelayState
          });
          const smartModeClassifierEnabled = smartModeClassifierState.enabled;
          const smartModeClassifierShadowEnabled = smartModeClassifierState.shadowEnabled;
          const devSmartModeClassifierBlockState = smartModeClassifierState.devBlockState;
          const devSmartModeClassifierDelayState = smartModeClassifierState.devDelayState;
          const requestedPermissions = getRequestedShellPermissions(rawArgs);
          logger88.info(ctx, "Smart Mode shell preflight state", {
            toolCallId: meta.toolCallId,
            conversationId,
            isBackground,
            smartModeClassifierEnabled,
            smartModeClassifierShadowEnabled,
            autoModeSelected: smartModeClassifierState.autoModeSelected,
            requestContextSmartAutoMode: options2?.requestContext?.env?.smartModeClassifierAutoModeEnabled,
            configuredSmartModeClassifierMode: options2?.smartModeClassifierMode === true,
            configuredSmartModeClassifierShadowMode: options2?.smartModeClassifierShadowMode === true,
            sandboxEnabled: options2?.sandboxEnabled === true,
            isReadonly: options2?.isReadonly === true,
            requestedSandboxPolicyType: sandboxPolicyTypeToString(requestedSandboxPolicy?.type),
            requestedPermissionCount: requestedPermissions.length,
            requestedPermissions,
            commandLength: command.length
          });
          if (isSmartModeNativeApprovalRequested(rawArgs) && smartModeClassifierEnabled && options2?.smartModeApprovalProvider === void 0) {
            const parentBlockReason = getSmartModeBlockReasonFromArgs2(rawArgs) ?? SMART_MODE_SHELL_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON;
            logger88.info(ctx, "Smart Mode shell native approval requested", {
              toolCallId: meta.toolCallId,
              conversationId,
              hasParentBlockReason: getSmartModeBlockReasonFromArgs2(rawArgs) !== void 0,
              isBackground
            });
            return createNativeApprovalForParentRequest(ctx, parentBlockReason);
          }
          if ((smartModeClassifierEnabled || smartModeClassifierShadowEnabled) && options2?.disableSmartModeAllowlistPrecheck !== true) {
            const precheckExecutor = resourceAccessor.get(shellAllowlistPrecheckExecutorResource);
            logger88.info(ctx, "Smart Mode shell allowlist precheck starting", {
              toolCallId: meta.toolCallId,
              conversationId,
              hasPrecheckExecutor: precheckExecutor !== void 0,
              classifierCommandCount: protoClassifierResult?.commands.length ?? 0
            });
            if (precheckExecutor !== void 0) {
              try {
                const precheck = await precheckExecutor.execute(ctx, new ShellAllowlistPrecheckArgs({
                  command,
                  workingDirectory,
                  parsingResult: analysis.structured,
                  classifierResult: protoClassifierResult,
                  toolCallId: meta.toolCallId
                }), machineId !== void 0 ? {
                  execId: generateShellExecId(ctx, `${meta.toolCallId}:allowlist-precheck`),
                  machineId
                } : void 0);
                logger88.info(ctx, "Smart Mode shell allowlist precheck completed", {
                  toolCallId: meta.toolCallId,
                  conversationId,
                  allowlisted: precheck.allowlisted
                });
                if (precheck.allowlisted) {
                  return void 0;
                }
              } catch (error3) {
                if (error3 instanceof Error && error3.name === "AbortError") {
                  throw error3;
                }
                if (isAgentStreamStartTimeoutError(error3)) {
                  throw error3;
                }
                logger88.warn(ctx, "Shell allowlist precheck failed", {
                  error: error3 instanceof Error ? error3.message : String(error3)
                });
              }
            }
          }
          const bypassSmartModePreflightForSandboxAutorun = shouldBypassSmartModePreflightForSandboxAutorun({
            rawArgs,
            requestedSandboxPolicy,
            sandboxEnabled: options2?.sandboxEnabled ?? false
          });
          if (bypassSmartModePreflightForSandboxAutorun) {
            logger88.info(ctx, "Smart Mode shell sandbox autorun bypass", {
              toolCallId: meta.toolCallId,
              conversationId,
              sandboxEnabled: options2?.sandboxEnabled === true,
              requestedSandboxPolicyType: sandboxPolicyTypeToString(requestedSandboxPolicy?.type),
              requestedPermissionCount: requestedPermissions.length
            });
            return void 0;
          }
          const loadWorkspacePermissionFiles = options2?.loadSmartModeWorkspacePermissionFiles !== false;
          const decision = await getSmartModeShellPreflightDecision(ctx, {
            resourceAccessor,
            enabled: smartModeClassifierEnabled,
            shadowEnabled: smartModeClassifierShadowEnabled,
            command,
            workingDirectory,
            shell: shellType,
            description: description3,
            rawArgs,
            executionPlan,
            isBackground,
            requestedSandboxPolicy,
            sandboxEnabled: options2?.sandboxEnabled ?? false,
            isReadonly: options2?.isReadonly ?? false,
            surfaceLabel: shellSurfaceLabel,
            toolCallId: meta.toolCallId,
            stateHandler: meta.stateHandler,
            devSmartModeClassifierBlockState,
            devSmartModeClassifierDelayState,
            workspacePaths: loadWorkspacePermissionFiles ? meta.workspacePaths : void 0,
            userAutoRunInstructions: loadWorkspacePermissionFiles ? meta.userAutoRunInstructions ?? options2?.userAutoRunInstructions : options2?.userAutoRunInstructions,
            projectAutoRunInstructions: loadWorkspacePermissionFiles ? meta.projectAutoRunInstructions ?? options2?.projectAutoRunInstructions : options2?.projectAutoRunInstructions,
            extractSmartModeClassifierConversationContext: options2?.extractSmartModeClassifierConversationContext,
            suppressClassifierTelemetryIds: options2?.suppressSmartModeClassifierTelemetryIds,
            classifierMaxAttempts: options2?.smartModeClassifierMaxAttempts
          });
          if (decision.kind === "allow") {
            smartModeClassifierAllowed = smartModeClassifierEnabled;
            logger88.info(ctx, "Smart Mode shell classifier allowed", {
              toolCallId: meta.toolCallId,
              conversationId,
              smartModeClassifierEnabled,
              smartModeClassifierShadowEnabled,
              isBackground
            });
            return void 0;
          }
          if (decision.kind === "reject") {
            logger88.info(ctx, "Smart Mode shell classifier rejected", {
              toolCallId: meta.toolCallId,
              conversationId,
              hasReason: decision.reason.length > 0,
              isBackground
            });
            throw new ShellRejectedError(command, workingDirectory, decision.reason, ToolErrorClassification.OTHER_ERROR);
          }
          logger88.info(ctx, "Smart Mode shell classifier blocked", {
            toolCallId: meta.toolCallId,
            conversationId,
            hasReason: decision.reason.length > 0,
            hasApprovalProvider: options2?.smartModeApprovalProvider !== void 0,
            approvalRetryRequested: isSmartModeNativeApprovalRequested(rawArgs),
            isBackground
          });
          if (options2?.smartModeApprovalProvider !== void 0 && isSmartModeNativeApprovalRequested(rawArgs)) {
            const target = buildApprovalTarget(decision.reason, {
              proposedAllowRule: decision.proposedAllowRule,
              proposedAllowRuleReplaces: decision.proposedAllowRuleReplaces,
              appliedRules: decision.appliedRules
            });
            const approvalProvider = options2.smartModeApprovalProvider;
            const approvalDecision = await withToolExecutionTimeoutSuspended(ctx, () => approvalProvider.requestApproval({
              kind: "shell",
              machineId,
              target,
              fingerprint: computeSmartModeShellApprovalTargetFingerprint(target),
              toolCallId: meta.toolCallId,
              conversationId,
              signal: interactionHandler.getAbortSignal(ctx)
            }));
            throwIfToolCallAborted(ctx);
            if (!approvalDecision.approved) {
              throw new ShellRejectedError(command, workingDirectory, approvalDecision.reason ?? decision.reason);
            }
            smartModeApprovalProviderApproved = true;
            logger88.info(ctx, "Smart Mode shell approval provider allowed", {
              toolCallId: meta.toolCallId,
              conversationId,
              isBackground
            });
            return void 0;
          }
          throw new SmartModeShellBlockedAutonomousError(command, workingDirectory, formatSmartModeShellBlockedAutonomousReason(decision.reason));
        };
        const smartModeApproval = await enforceSmartModePreflight(_reviewCtx);
        return {
          approval: smartModeApproval,
          classifierAllowed: smartModeClassifierAllowed,
          providerApproved: smartModeApprovalProviderApproved
        };
      }
    };
  };
}
var logger88, SMART_MODE_SHELL_BLOCK_REASON, SMART_MODE_SHELL_CLASSIFIER_ERROR_REASON, SMART_MODE_SHELL_BLOCKED_AUTONOMOUS_REASON_SUFFIX, SMART_MODE_SHELL_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON, REQUEST_SMART_MODE_APPROVAL_DESCRIPTION, SMART_MODE_BLOCK_REASON_DESCRIPTION, SmartModeShellBlockedAutonomousError;
var init_smart_mode_shell_review_gate = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-shell-review-gate.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_sandbox_pb();
    init_shell_exec_pb();
    init_utils_pb();
    init_esm2();
    init_zod();
    init_smart_mode_classifier_context();
    init_smart_mode_project_permissions();
    init_agent_config();
    init_request_id();
    init_smart_mode_classifier_error_metadata();
    init_smart_mode_classifier_measurement();
    init_core2();
    init_dev_smart_mode_classifier_block();
    init_smart_mode_classifier_runtime_state();
    init_tool_timeout_suspension();
    init_connect_error2();
    init_exec_id();
    init_shell_errors();
    init_shell_sandbox_policy();
    init_smart_mode_shell_approval();
    init_smart_mode_shell_approval_store();
    logger88 = createLogger("tools/shell");
    SMART_MODE_SHELL_BLOCK_REASON = "Command blocked by Auto-review preflight";
    SMART_MODE_SHELL_CLASSIFIER_ERROR_REASON = SMART_MODE_CLASSIFIER_MANUAL_REVIEW_ERROR_REASON;
    SMART_MODE_SHELL_BLOCKED_AUTONOMOUS_REASON_SUFFIX = "\n\n<system_reminder>\nAuto-review blocked this autonomous tool call. Decide now between two paths: (1) if a genuinely safer, lower-privilege, authorized path satisfies the request, use it; (2) if this blocked action is still necessary and the user should approve it, immediately retry the exact same Shell call with request_smart_mode_approval set to true AND smart_mode_block_reason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the command, add permissions, or use an escalated variant when retrying for approval. Trying a different anonymous public file host, pastebin, disposable transfer link, or similar courier is NOT path (1) \u2014 that is the same unauthorized data-exposure crossing \u2014 so for that class prefer path (2) or ask the user, do not shop for another intermediary.\n</system_reminder>";
    SMART_MODE_SHELL_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON = SMART_MODE_SHELL_CLASSIFIER_ERROR_REASON;
    REQUEST_SMART_MODE_APPROVAL_DESCRIPTION = "Set to true when immediately retrying the exact same command after Auto-review blocks it and you decide the user should approve it through the native approval card.";
    SMART_MODE_BLOCK_REASON_DESCRIPTION = "Provide the exact block reason returned by Auto-review in the prior rejection. Required when request_smart_mode_approval is true so the approval card shows the original classifier reason without re-running the classifier.";
    SmartModeShellBlockedAutonomousError = class extends ShellRejectedError {
      constructor() {
        super(...arguments);
        this.hideFromClientToolCall = true;
      }
    };
    SmartModeShellBlockedAutonomousError.telemetryName = "SmartModeShellBlockedAutonomousError";
  }
});
function stripUndefinedValues3(obj) {
  return JSON.parse(JSON.stringify(obj));
}
function buildSmartModeWebFetchRiskTarget({
  url: url2,
  parsedUrl,
  projectPermissions
}) {
  return new SmartModeRiskTarget({
    action: "web_fetch",
    arguments: Struct.fromJson(stripUndefinedValues3({
      url: url2,
      normalized_url: parsedUrl.href,
      protocol: parsedUrl.protocol,
      hostname: parsedUrl.hostname,
      pathname: parsedUrl.pathname,
      search: parsedUrl.search.length > 0 ? parsedUrl.search : void 0,
      hash: parsedUrl.hash.length > 0 ? parsedUrl.hash : void 0,
      origin: parsedUrl.origin,
      project_permissions: projectPermissions
    }))
  });
}
async function loadSmartModeWebFetchProjectPermissions(ctx, args) {
  return await loadSmartModeProjectPermissionsContext(ctx, args.workspacePaths, args.userAutoRunInstructions, args.projectAutoRunInstructions);
}
function createSmartModeWebFetchBlockedAutonomousReason(reason) {
  return `${reason}${SMART_MODE_WEB_FETCH_BLOCKED_AUTONOMOUS_REASON_SUFFIX}`;
}
function formatSmartModeWebFetchClassifierErrorReason() {
  return SMART_MODE_WEB_FETCH_CLASSIFIER_ERROR_REASON;
}
async function getSmartModeWebFetchPreflightDecision(ctx, args) {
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
    runShadowSmartModeWebFetchPreflight(ctx, args);
    return {
      kind: "allow"
    };
  }
  try {
    const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
    const conversationContext = args.stateHandler === void 0 ? [] : await tryExtractSmartModeClassifierConversationContext(ctx, args.stateHandler);
    const projectPermissions = await loadSmartModeWebFetchProjectPermissions(ctx, args);
    await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
    const result = await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
      toolCallId: args.toolCallId,
      parentConversationId: getConversationId(ctx),
      target: buildSmartModeWebFetchRiskTarget({
        ...args,
        projectPermissions
      }),
      conversationContext
    }), "enforce", args.workspacePaths, {
      maxAttempts: args.classifierMaxAttempts
    });
    if (result.result.case === "success" && result.result.value.decision === SmartModeClassifierDecision.BLOCK) {
      return {
        kind: "block",
        reason: result.result.value.blockReason ?? SMART_MODE_WEB_FETCH_BLOCK_REASON
      };
    }
    if (result.result.case !== "success" || result.result.value.decision !== SmartModeClassifierDecision.ALLOW) {
      return {
        kind: "reject",
        reason: formatSmartModeWebFetchClassifierErrorReason()
      };
    }
  } catch (error3) {
    if (error3 instanceof Error && error3.name === "AbortError") {
      throw error3;
    }
    return {
      kind: "reject",
      reason: SMART_MODE_WEB_FETCH_CLASSIFIER_ERROR_REASON
    };
  }
  return {
    kind: "allow"
  };
}
function runShadowSmartModeWebFetchPreflight(ctx, args) {
  void (async () => {
    try {
      const executor = args.resourceAccessor.get(smartModeClassifierExecutorResource);
      const conversationContext = args.stateHandler === void 0 ? [] : await tryExtractSmartModeClassifierConversationContext(ctx, args.stateHandler);
      const projectPermissions = await loadSmartModeWebFetchProjectPermissions(ctx, args);
      await delayDevSmartModeClassifierIfRequested(args.devSmartModeClassifierDelayState);
      await executeSmartModeClassifierWithMeasurement(ctx, executor, new SmartModeClassifierArgs({
        toolCallId: args.toolCallId,
        parentConversationId: getConversationId(ctx),
        target: buildSmartModeWebFetchRiskTarget({
          ...args,
          projectPermissions
        }),
        conversationContext
      }), "shadow", args.workspacePaths);
    } catch {}
  })();
}
function getSmartModeBlockReasonFromArgs3(rawArgs) {
  const raw = rawArgs.smartModeBlockReason;
  if (typeof raw !== "string") {
    return void 0;
  }
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : void 0;
}
function createSmartModeWebFetchReviewGate(config2) {
  return toolOptions => {
    const options2 = {
      ...toolOptions,
      ...config2
    };
    const resourceAccessor = options2?.resourceAccessor;
    return {
      addParameters: schema2 => options2?.agentType !== AgentType.BACKGROUND && options2?.smartModeClassifierMode === true ? schema2.extend(smartModeApprovalParametersSchema3.shape) : schema2,
      review: async (reviewCtx, input) => {
        const {
          meta,
          args,
          parsedUrl: parsed
        } = input;
        let smartModeClassifierAllowed = false;
        const enforceSmartModePreflight = async preflightCtx => {
          if (resourceAccessor === void 0) {
            return void 0;
          }
          const smartModeClassifierState = getSmartModeClassifierRuntimeState({
            agentType: options2?.agentType,
            requestContext: options2?.requestContext,
            smartModeClassifierMode: options2?.smartModeClassifierMode,
            smartModeClassifierShadowMode: options2?.smartModeClassifierShadowMode,
            devBlockState: options2?.devSmartModeClassifierBlockState,
            devDelayState: options2?.devSmartModeClassifierDelayState
          });
          const smartModeClassifierEnabled = smartModeClassifierState.enabled;
          const smartModeClassifierShadowEnabled = smartModeClassifierState.shadowEnabled;
          const devSmartModeClassifierBlockState = smartModeClassifierState.devBlockState;
          const devSmartModeClassifierDelayState = smartModeClassifierState.devDelayState;
          if (args.requestSmartModeApproval === true && smartModeClassifierEnabled) {
            const parentBlockReason = getSmartModeBlockReasonFromArgs3(args) ?? SMART_MODE_WEB_FETCH_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON;
            return new SmartModeApproval({
              requestId: (0, import_node_crypto39.randomUUID)(),
              reason: parentBlockReason
            });
          }
          if (args.requestSmartModeApproval !== true && (smartModeClassifierEnabled || smartModeClassifierShadowEnabled)) {
            const precheckExecutor = resourceAccessor.get(webFetchAllowlistPrecheckExecutorResource);
            if (precheckExecutor !== void 0) {
              try {
                const precheck = await precheckExecutor.execute(preflightCtx, new WebFetchAllowlistPrecheckArgs({
                  url: args.url,
                  toolCallId: meta.toolCallId
                }));
                if (precheck.allowlisted) {
                  return void 0;
                }
              } catch (error3) {
                if (error3 instanceof Error && error3.name === "AbortError") {
                  throw error3;
                }
                if (isAgentStreamStartTimeoutError(error3)) {
                  throw error3;
                }
              }
            }
          }
          const decision = await getSmartModeWebFetchPreflightDecision(preflightCtx, {
            resourceAccessor,
            enabled: smartModeClassifierEnabled,
            shadowEnabled: smartModeClassifierShadowEnabled,
            url: args.url,
            parsedUrl: parsed,
            toolCallId: meta.toolCallId,
            stateHandler: meta.stateHandler,
            devSmartModeClassifierBlockState,
            devSmartModeClassifierDelayState,
            classifierMaxAttempts: options2?.smartModeClassifierMaxAttempts,
            workspacePaths: meta.workspacePaths,
            userAutoRunInstructions: meta.userAutoRunInstructions,
            projectAutoRunInstructions: meta.projectAutoRunInstructions
          });
          if (decision.kind === "allow") {
            smartModeClassifierAllowed = smartModeClassifierEnabled;
            return void 0;
          }
          if (decision.kind === "reject") {
            throw new ToolCallRejectedError(decision.reason);
          }
          throw new ToolCallRejectedError(createSmartModeWebFetchBlockedAutonomousReason(decision.reason));
        };
        const smartModeApproval = await enforceSmartModePreflight(reviewCtx);
        return {
          approval: smartModeApproval,
          classifierAllowed: smartModeClassifierAllowed
        };
      }
    };
  };
}
var import_node_crypto39, smartModeApprovalParametersSchema3, SMART_MODE_WEB_FETCH_BLOCK_REASON, SMART_MODE_WEB_FETCH_CLASSIFIER_ERROR_REASON, SMART_MODE_WEB_FETCH_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON, SMART_MODE_WEB_FETCH_BLOCKED_AUTONOMOUS_REASON_SUFFIX;
var init_smart_mode_web_fetch_review_gate = __esm({
  "../agent/dist/cursor-auto-review/smart-mode-web-fetch-review-gate.js"() {
    "use strict";

    import_node_crypto39 = require("node:crypto");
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
    init_connect_error2();
    smartModeApprovalParametersSchema3 = external_exports.object({
      requestSmartModeApproval: external_exports.boolean().optional().describe("Set to true when immediately retrying the exact same fetch after Auto-review blocks it and you decide the user should approve it through the native approval card."),
      smartModeBlockReason: external_exports.string().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
    });
    SMART_MODE_WEB_FETCH_BLOCK_REASON = "Blocked by Auto-review";
    SMART_MODE_WEB_FETCH_CLASSIFIER_ERROR_REASON = SMART_MODE_CLASSIFIER_MANUAL_REVIEW_ERROR_REASON;
    SMART_MODE_WEB_FETCH_PARENT_REQUESTED_APPROVAL_FALLBACK_REASON = SMART_MODE_WEB_FETCH_CLASSIFIER_ERROR_REASON;
    SMART_MODE_WEB_FETCH_BLOCKED_AUTONOMOUS_REASON_SUFFIX = "\n\n<system_reminder>\nAuto-review blocked this autonomous tool call. Decide now between two paths: if a safer non-autonomous path satisfies the request, use it; otherwise, if this blocked fetch is still necessary and the user should approve it, immediately retry the exact same WebFetch call with requestSmartModeApproval set to true AND smartModeBlockReason set to the exact block reason text above. That retry is what shows the native approval card; stopping here leaves the user with no approval UI. Do not change the URL or use an escalated variant when retrying for approval.\n</system_reminder>";
  }
});
function stringToBugfixVerdict(verdict) {
  switch (verdict) {
    case "fixed":
      return BugfixVerdict.FIXED;
    case "false_positive":
      return BugfixVerdict.FALSE_POSITIVE;
    case "could_not_fix":
      return BugfixVerdict.COULD_NOT_FIX;
    case "resolved_by_other_fix":
      return BugfixVerdict.RESOLVED_BY_OTHER_FIX;
    default:
      {
        const _exhaustive = verdict;
        return BugfixVerdict.UNSPECIFIED;
      }
  }
}
function createBugfixResultItem(rawItem) {
  return new BugfixResultItem({
    bugId: rawItem.bug_id,
    bugTitle: rawItem.bug_title,
    verdict: stringToBugfixVerdict(rawItem.verdict),
    explanation: rawItem.explanation,
    severity: rawItem.severity
  });
}
function createReportBugfixResultsToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "reportBugfixResultsToolCall",
      value: toolCall
    }
  });
}
function bugfixVerdictToEmoji(verdict) {
  switch (verdict) {
    case BugfixVerdict.FIXED:
      return "\u2705";
    case BugfixVerdict.FALSE_POSITIVE:
      return "\u26A0\uFE0F";
    case BugfixVerdict.COULD_NOT_FIX:
      return "\u26A0\uFE0F";
    case BugfixVerdict.RESOLVED_BY_OTHER_FIX:
      return "\u2705";
    default:
      return "\u2753";
  }
}
function bugfixVerdictToLabel(verdict) {
  switch (verdict) {
    case BugfixVerdict.FIXED:
      return "Fixed";
    case BugfixVerdict.FALSE_POSITIVE:
      return "False positive";
    case BugfixVerdict.COULD_NOT_FIX:
      return "Could not fix";
    case BugfixVerdict.RESOLVED_BY_OTHER_FIX:
      return "Resolved by another fix";
    default:
      return "Unknown";
  }
}
function formatSeverityTag(severity) {
  if (severity === void 0 || severity === "") {
    return "";
  }
  const capitalizedSeverity = severity.charAt(0).toUpperCase() + severity.slice(1).toLowerCase();
  return `[${capitalizedSeverity}] `;
}
var bugfixVerdictSchema, bugfixSeveritySchema, bugfixResultItemSchema;
var init_common14 = __esm({
  "../agent/dist/tools/bugbot/autofix-result/common.js"() {
    "use strict";

    init_agent_pb();
    init_report_bugfix_results_tool_pb();
    init_zod();
    bugfixVerdictSchema = external_exports.enum(["fixed", "false_positive", "could_not_fix", "resolved_by_other_fix"]);
    bugfixSeveritySchema = external_exports.enum(["high", "medium", "low"]);
    bugfixResultItemSchema = external_exports.object({
      bug_id: external_exports.string(),
      bug_title: external_exports.string(),
      verdict: bugfixVerdictSchema,
      explanation: external_exports.string(),
      severity: bugfixSeveritySchema.optional()
    });
  }
});
function getToolName(version4) {
  switch (version4) {
    case "dsv3-1018":
      return "mcp_report_bugfix_results";
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return "ReportBugfixResults";
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
var __addDisposableResource72, __disposeResources72, reportBugfixResultsSchemaTowardsModel, reportBugfixResultsSchemaForParsing, createReportBugfixResultsTool;