function turnModeStamp(action) {
  switch (action.action.case) {
    case "userMessageAction":
      return action.action.value.userMessage?.mode;
    case "executePlanAction":
      return action.action.value.executionMode === AgentMode.UNSPECIFIED ? AgentMode.AGENT : action.action.value.executionMode;
    default:
      return void 0;
  }
}
function resolveLocalLoopTurnMode(action, conversationState) {
  return resolveCurrentTurnMode(conversationState.mode, turnModeStamp(action));
}
function isHostedSubagentChildRun(runOptions) {
  return Boolean(runOptions.subagentTypeName || runOptions.parentAgentToolCallId);
}
var LOCAL_LOOP_SUPPORTED_MODES;
var init_local_loop_turn_router = __esm({
  "../agent-host/dist/agentAdapter/local/local-loop-turn-router.js"() {
    "use strict";

    init_dist33();
    init_agent_pb();
    LOCAL_LOOP_SUPPORTED_MODES = new Set([AgentMode.AGENT, AgentMode.PLAN, AgentMode.ASK, AgentMode.DEBUG, AgentMode.MULTITASK]);
  }
});
function connectDecision(reason) {
  return {
    runtime: "connect",
    reason,
    disposition: LOCAL_LOOP_CONNECT_DISPOSITIONS[reason]
  };
}
function createLocalLoopTurnRouter(options2) {
  return async runOptions => {
    if (options2.privateInference !== void 0) {
      return routePrivateInferenceTurn(options2.managedLocalAvailable, options2.privateInference, runOptions);
    }
    if (options2.readEnrollmentAfterActivation !== void 0 && readEnrollmentOrUnavailable(options2.readEnrollmentAfterActivation, runOptions) === "enabled") {
      return failDecision("private-inference-enrolled-after-activation", toLocalLoopTurnRouteInput(runOptions));
    }
    if (!options2.managedLocalAvailable) {
      return connectDecision(options2.localLoopRequested ?? options2.managedLocalAvailable ? "managed-local-client-absent" : "managed-local-unavailable");
    }
    let enrolled;
    const surfaceGate = runOptions.runOptions.localLoopGateEnabled;
    if (surfaceGate !== void 0) {
      enrolled = surfaceGate;
    } else {
      const capabilities = options2.runtimeCapabilities;
      if (capabilities === void 0 || capabilities.checkFeatureGate === void 0) {
        return connectDecision("gate-reader-unavailable");
      }
      try {
        enrolled = (await capabilities.checkFeatureGate(AGENT_HOST_LOCAL_LOOP_GATE)) === true;
      } catch (error3) {
        logger114.warn(runOptions.ctx, "Local loop gate check threw", {
          error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
        });
        return connectDecision("gate-check-failed");
      }
    }
    const latched = options2.enrollmentLatch?.observeGate(enrolled) === true;
    if (!enrolled) {
      return connectDecision("gate-off");
    }
    if (latched) {
      return connectDecision("enrollment-denied");
    }
    if (runOptions.action.action.case === "subscriptionNotificationAction") {
      return connectDecision("subscription-notification-connect-routed");
    }
    const input = toLocalLoopTurnRouteInput(runOptions);
    if (input.hasModelCredentials) {
      return connectDecision("byok-connect-routed");
    }
    const ineligibleReason = getIneligibilityReason(input);
    if (ineligibleReason !== void 0) {
      return failDecision(ineligibleReason, input);
    }
    return {
      runtime: "managed-local",
      reason: "eligible"
    };
  };
}
function readEnrollmentOrUnavailable(read, runOptions) {
  try {
    return read();
  } catch (error3) {
    logger114.warn(runOptions.ctx, "Private inference enrollment read threw", {
      error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
    });
    return "unavailable";
  }
}
async function routePrivateInferenceTurn(managedLocalAvailable, routing, runOptions) {
  const input = toLocalLoopTurnRouteInput(runOptions);
  if (!managedLocalAvailable) {
    return failDecision("private-inference-unavailable", input);
  }
  let team;
  try {
    team = await routing.readTeamEnablement();
  } catch (error3) {
    logger114.warn(runOptions.ctx, "Private inference team enablement read threw", {
      error: error3 instanceof Error ? error3.stack ?? error3.message : String(error3)
    });
    team = "unavailable";
  }
  switch (team) {
    case "enabled":
      break;
    case "disabled":
      return routing.enrollmentUndecided ? connectDecision("private-inference-not-enrolled") : failDecision("private-inference-disabled-for-team", input);
    case "unavailable":
      return failDecision("private-inference-enablement-unavailable", input);
  }
  if (input.hasModelCredentials) {
    return failDecision("private-inference-byok-not-supported", input);
  }
  const ineligibleReason = getIneligibilityReason(input);
  if (ineligibleReason !== void 0) {
    return failDecision(ineligibleReason, input);
  }
  return {
    runtime: "managed-local",
    reason: "private-inference-eligible"
  };
}
function failDecision(reason, input) {
  return {
    runtime: "fail",
    reason,
    error: new LocalLoopIneligibleTurnError(reason, {
      actionCase: input.actionCase,
      turnModeName: AgentMode[input.turnMode],
      modelId: input.modelId
    })
  };
}
function toLocalLoopTurnRouteInput(options2) {
  const requestedModelId = options2.runOptions.requestedModel?.modelId;
  const modelDetailsId = options2.modelDetails?.modelId;
  return {
    conversationId: options2.runOptions.conversationId,
    generationUUID: options2.runOptions.generationUUID,
    actionCase: options2.action.action.case,
    modelId: requestedModelId || modelDetailsId || void 0,
    requestedMode: turnModeStamp(options2.action),
    turnMode: resolveLocalLoopTurnMode(options2.action, options2.conversationState),
    hasModelCredentials: options2.runOptions.requestedModel?.credentials.case !== void 0 || options2.modelDetails?.credentials.case !== void 0,
    hasCustomSystemPrompt: (options2.runOptions.customSystemPrompt ?? "").length > 0,
    unsupportedRunOptionReason: getUnsupportedRunOptionReason(options2.runOptions),
    isHostedSubagentChild: isHostedSubagentChildRun(options2.runOptions)
  };
}
function getUnsupportedRunOptionReason(runOptions) {
  if (runOptions.harness !== void 0) {
    return "harness-not-supported";
  }
  if (runOptions.excludeWorkspaceContext === true) {
    return "exclude-workspace-context-not-supported";
  }
  if (runOptions.directMetaParentChildSubagent === true) {
    return "direct-meta-subagent-not-supported";
  }
  return void 0;
}
function getIneligibilityReason(input) {
  if (!isConversationContinuation(input.actionCase) && input.actionCase !== "userMessageAction" && input.actionCase !== "executePlanAction") {
    return "action-not-supported";
  }
  if (!isEligibleTurnMode(input)) {
    return "mode-not-supported";
  }
  return getSharedTurnIneligibilityReason(input);
}
function isConversationContinuation(actionCase) {
  return actionCase === "backgroundTaskCompletionAction" || actionCase === "resumeAction" || actionCase === "summarizeAction" || actionCase === "goalContinuationAction" || actionCase === "asyncAskQuestionCompletionAction" || actionCase === "shellCommandAction";
}
function getSharedTurnIneligibilityReason(input) {
  if (input.modelId === void 0) {
    return "model-not-supported";
  }
  if (input.hasCustomSystemPrompt && input.isHostedSubagentChild) {
    return "custom-system-prompt-not-supported";
  }
  return input.unsupportedRunOptionReason;
}
function isEligibleTurnMode(input) {
  if (LOCAL_LOOP_SUPPORTED_MODES.has(input.turnMode)) {
    return true;
  }
  return input.isHostedSubagentChild && input.requestedMode === AgentMode.UNSPECIFIED;
}
var AGENT_HOST_LOCAL_LOOP_GATE, LOCAL_LOOP_CONNECT_DISPOSITIONS, logger114;
var init_local_loop_turn_router2 = __esm({
  "../agent-host/dist/agentAdapter/routing/local-loop-turn-router.js"() {
    "use strict";

    init_dist();
    init_agent_pb();
    init_local_loop_ineligible_turn_error();
    init_local_loop_turn_router();
    AGENT_HOST_LOCAL_LOOP_GATE = "agent_host_local_loop";
    LOCAL_LOOP_CONNECT_DISPOSITIONS = {
      "managed-local-unavailable": "expected",
      "managed-local-client-absent": "fallback",
      "gate-reader-unavailable": "fallback",
      "gate-check-failed": "fallback",
      "gate-off": "expected",
      "enrollment-denied": "expected",
      "subscription-notification-connect-routed": "fallback",
      "byok-connect-routed": "fallback",
      "private-inference-not-enrolled": "fallback"
    };
    logger114 = createLogger("@anysphere/agent-host:local-loop-turn-router");
  }
});
function markPrivateInferenceCreateAgentHost(create) {
  Object.defineProperty(create, PRIVATE_INFERENCE_CREATE_AGENT_HOST, {
    value: true
  });
  return create;
}
function isPrivateInferenceCreateAgentHost(create) {
  return Object.getOwnPropertyDescriptor(create, PRIVATE_INFERENCE_CREATE_AGENT_HOST)?.value === true;
}
var PRIVATE_INFERENCE_CREATE_AGENT_HOST;
var init_private_inference_host_mark = __esm({
  "../agent-host/dist/factory/private-inference-host-mark.js"() {
    "use strict";

    PRIVATE_INFERENCE_CREATE_AGENT_HOST = Symbol("privateInferenceCreateAgentHost");
  }
});
function getAgentHostTurnRuntime(ctx) {
  return ctx.get(agentHostTurnRuntimeKey);
}
var agentHostTurnRuntimeKey;
var init_turn_runtime_context = __esm({
  "../agent-host/dist/agentAdapter/shared/turn-runtime-context.js"() {
    "use strict";

    init_dist();
    agentHostTurnRuntimeKey = createKey(Symbol.for("cursor.agentHostTurnRuntime"), void 0);
  }
});
function getRequestContextOverlayPull(resources) {
  return pulls.get(resources);
}
var pulls;
var init_request_context_overlay_pull = __esm({
  "../agent-host/dist/engine/request-context-overlay-pull.js"() {
    "use strict";

    pulls = new WeakMap();
  }
});
function collectPrefetchPaths(...groups) {
  const seen = new Set();
  const paths = [];
  for (const group of groups) {
    for (const path57 of group ?? []) {
      if (path57.length === 0 || seen.has(path57)) {
        continue;
      }
      seen.add(path57);
      paths.push(path57);
    }
  }
  return paths;
}
async function prefetchFileContents(paths, access7, now2 = () => performance.now()) {
  const started = now2();
  const unique = collectPrefetchPaths(paths);
  if (unique.length === 0) {
    return emptyPrefetch(now2() - started);
  }
  let prefetchedCount = 0;
  let skippedLargeCount = 0;
  let failedCount = 0;
  let totalBytes = 0;
  const fileContents = {};
  const resolved = await Promise.all(unique.map(async path57 => {
    try {
      const stat25 = await access7.stat(path57);
      if (stat25.size > MAX_PREFETCH_FILE_SIZE_BYTES) {
        skippedLargeCount++;
        return void 0;
      }
      const read = await access7.read(path57);
      prefetchedCount++;
      totalBytes += read.byteLength;
      return [path57, read.contents];
    } catch {
      failedCount++;
      return void 0;
    }
  }));
  for (const entry of resolved) {
    if (entry === void 0) {
      continue;
    }
    fileContents[entry[0]] = entry[1];
  }
  return {
    fileContents,
    fileCount: unique.length,
    prefetchedCount,
    skippedLargeCount,
    failedCount,
    totalBytes,
    prefetchMs: now2() - started
  };
}
var MAX_PREFETCH_FILE_SIZE_BYTES, emptyPrefetch;
var init_prefetch_request_context_files = __esm({
  "../agent-host/dist/engine/prefetch-request-context-files.js"() {
    "use strict";

    MAX_PREFETCH_FILE_SIZE_BYTES = 10 * 1024 * 1024;
    emptyPrefetch = prefetchMs => ({
      fileContents: {},
      fileCount: 0,
      prefetchedCount: 0,
      skippedLargeCount: 0,
      failedCount: 0,
      totalBytes: 0,
      prefetchMs
    });
  }
});
function overlayFromRequestContext(requestContext) {
  const ancestryRepo = requestContext.gitRepos.find(repo => repo.previousBranchIsAncestor !== void 0 && repo.branchName.length > 0);
  return new RequestContextDecoration({
    ...(requestContext.env?.smartModeClassifierAutoModeEnabled !== void 0 ? {
      smartModeClassifierAutoModeEnabled: requestContext.env.smartModeClassifierAutoModeEnabled
    } : {}),
    disabledTeamRules: [...requestContext.disabledTeamRules],
    adminCommandDenylist: new StringListOverlay({
      values: [...requestContext.adminCommandDenylist]
    }),
    ...(requestContext.commitAttributionMessage !== void 0 ? {
      commitAttributionMessage: requestContext.commitAttributionMessage
    } : {}),
    ...(requestContext.prAttributionMessage !== void 0 ? {
      prAttributionMessage: requestContext.prAttributionMessage
    } : {}),
    ...(requestContext.env !== void 0 ? {
      mountedAgentStores: new MountedAgentStoreListOverlay({
        values: [...requestContext.env.mountedAgentStores]
      })
    } : {}),
    ...(requestContext.env?.sandboxEnabled === false ? {
      sandboxEnabled: false
    } : {}),
    ...(requestContext.webSearchEnabled !== void 0 ? {
      webSearchEnabled: requestContext.webSearchEnabled
    } : {}),
    ...(requestContext.webFetchEnabled !== void 0 ? {
      webFetchEnabled: requestContext.webFetchEnabled
    } : {}),
    ...(requestContext.readLintsEnabled !== void 0 ? {
      readLintsEnabled: requestContext.readLintsEnabled
    } : {}),
    ...(requestContext.searchConversationsEnabled !== void 0 ? {
      searchConversationsEnabled: requestContext.searchConversationsEnabled
    } : {}),
    appendedRules: [...requestContext.rules],
    ...(ancestryRepo !== void 0 ? {
      gitRepoBranchAncestry: new GitRepoBranchAncestry({
        repoPath: ancestryRepo.path,
        currentBranch: ancestryRepo.branchName,
        isAncestor: ancestryRepo.previousBranchIsAncestor === true
      })
    } : {}),
    ...(requestContext.adminPermissionsAutoRun !== void 0 ? {
      adminPermissionsAutoRun: requestContext.adminPermissionsAutoRun
    } : {}),
    ...(requestContext.userPermissionsAutoRun !== void 0 ? {
      userPermissionsAutoRun: requestContext.userPermissionsAutoRun
    } : {}),
    ...(requestContext.projectPermissionsAutoRun !== void 0 ? {
      projectPermissionsAutoRun: requestContext.projectPermissionsAutoRun
    } : {}),
    ...(requestContext.hooksConfig !== void 0 ? {
      hooksConfig: requestContext.hooksConfig
    } : {}),
    ...(requestContext.hooksAdditionalContext !== void 0 ? {
      hooksAdditionalContext: requestContext.hooksAdditionalContext
    } : {}),
    ...(requestContext.debugModeConfig !== void 0 ? {
      debugModeConfig: requestContext.debugModeConfig
    } : {}),
    ...(requestContext.recentlyAddedPlugin !== void 0 ? {
      recentlyAddedPlugin: requestContext.recentlyAddedPlugin
    } : {}),
    filteredBrowserMcpProviderIds: inferFilteredBrowserMcpProviderIds(BROWSER_MCP_PROVIDER_IDS2, requestContext.tools.map(tool => tool.providerIdentifier)),
    prefetchFileUris: Object.keys(requestContext.fileContents)
  });
}
function inferFilteredBrowserMcpProviderIds(baseProviderIds, overlaySourceProviderIds) {
  if (overlaySourceProviderIds === void 0) {
    return [];
  }
  const overlayProviders = new Set(overlaySourceProviderIds);
  return BROWSER_MCP_PROVIDER_IDS2.filter(id => baseProviderIds.includes(id) && !overlayProviders.has(id));
}
var BROWSER_MCP_PROVIDER_IDS2;
var init_overlay_from_request_context = __esm({
  "../agent-host/dist/engine/overlay-from-request-context.js"() {
    "use strict";

    init_agent_host_pb();
    BROWSER_MCP_PROVIDER_IDS2 = ["cursor-ide-browser", "cursor-browser-extension"];
  }
});
function hasRequestContextDecoration(decoration) {
  if (decoration === void 0) {
    return false;
  }
  return decoration.smartModeClassifierAutoModeEnabled !== void 0 || decoration.disabledTeamRules.length > 0 || decoration.adminCommandDenylist !== void 0 || decoration.commitAttributionMessage !== void 0 || decoration.prAttributionMessage !== void 0 || decoration.mountedAgentStores !== void 0 || decoration.webSearchEnabled !== void 0 || decoration.webFetchEnabled !== void 0 || decoration.readLintsEnabled !== void 0 || decoration.searchConversationsEnabled !== void 0 || decoration.appendedRules.length > 0 || decoration.filteredBrowserMcpProviderIds.length > 0 || decoration.gitRepoBranchAncestry !== void 0 || decoration.adminPermissionsAutoRun !== void 0 || decoration.userPermissionsAutoRun !== void 0 || decoration.projectPermissionsAutoRun !== void 0 || decoration.hooksConfig !== void 0 || decoration.hooksAdditionalContext !== void 0 || decoration.debugModeConfig !== void 0 || decoration.recentlyAddedPlugin !== void 0 || (decoration.prefetchFileUris ?? []).length > 0 || decoration.sandboxEnabled !== void 0;
}
function teamRuleName(rule) {
  return rule.fullPath.split("/").pop() ?? rule.fullPath;
}
function isDisabledOptionalTeamRule(rule, disabled) {
  return rule.source === CursorRuleSource.TEAM && rule.isRequired !== true && disabled.has(teamRuleName(rule));
}
function applyBranchAncestryToGitRepos(baseGitRepos, ancestry) {
  if (ancestry === void 0) {
    return [...baseGitRepos];
  }
  return baseGitRepos.map(repo => repo.path !== ancestry.repoPath ? repo : new GitRepoInfo({
    ...repo,
    branchName: ancestry.currentBranch,
    previousBranchIsAncestor: ancestry.isAncestor
  }));
}
function appendRules(base, appended) {
  if (appended.length === 0) {
    return [...base];
  }
  const seen = new Set(base.map(rule => rule.fullPath));
  const next = [...base];
  for (const rule of appended) {
    if (seen.has(rule.fullPath)) {
      continue;
    }
    seen.add(rule.fullPath);
    next.push(rule);
  }
  return next;
}
function mergeRequestContextOverlay(requestContext, decoration) {
  if (!hasRequestContextDecoration(decoration)) {
    return requestContext;
  }
  if (decoration.disabledTeamRules.length > 0) {
    const disabled = new Set([...requestContext.disabledTeamRules, ...decoration.disabledTeamRules]);
    requestContext.disabledTeamRules = [...disabled];
    requestContext.rules = requestContext.rules.filter(rule => !isDisabledOptionalTeamRule(rule, disabled));
    requestContext.nonFileRules = requestContext.nonFileRules.filter(rule => !isDisabledOptionalTeamRule(rule, disabled));
  }
  if (decoration.filteredBrowserMcpProviderIds.length > 0) {
    const drop = new Set(decoration.filteredBrowserMcpProviderIds);
    requestContext.tools = requestContext.tools.filter(tool => !drop.has(tool.providerIdentifier));
  }
  if (decoration.appendedRules.length > 0) {
    requestContext.rules = appendRules(requestContext.rules, decoration.appendedRules);
  }
  if (decoration.gitRepoBranchAncestry !== void 0) {
    requestContext.gitRepos = applyBranchAncestryToGitRepos(requestContext.gitRepos, decoration.gitRepoBranchAncestry);
  }
  if (decoration.adminCommandDenylist !== void 0) {
    requestContext.adminCommandDenylist = [...decoration.adminCommandDenylist.values];
  }
  if (decoration.commitAttributionMessage !== void 0) {
    requestContext.commitAttributionMessage = decoration.commitAttributionMessage;
  }
  if (decoration.prAttributionMessage !== void 0) {
    requestContext.prAttributionMessage = decoration.prAttributionMessage;
  }
  if (decoration.webSearchEnabled !== void 0) {
    requestContext.webSearchEnabled = decoration.webSearchEnabled;
  }
  if (decoration.webFetchEnabled !== void 0) {
    requestContext.webFetchEnabled = decoration.webFetchEnabled;
  }
  if (decoration.readLintsEnabled !== void 0) {
    requestContext.readLintsEnabled = decoration.readLintsEnabled;
  }
  if (decoration.searchConversationsEnabled !== void 0) {
    requestContext.searchConversationsEnabled = decoration.searchConversationsEnabled;
  }
  if (decoration.adminPermissionsAutoRun !== void 0) {
    requestContext.adminPermissionsAutoRun = decoration.adminPermissionsAutoRun;
  }
  if (decoration.userPermissionsAutoRun !== void 0) {
    requestContext.userPermissionsAutoRun = decoration.userPermissionsAutoRun;
  }
  if (decoration.projectPermissionsAutoRun !== void 0) {
    requestContext.projectPermissionsAutoRun = decoration.projectPermissionsAutoRun;
  }
  if (decoration.hooksConfig !== void 0) {
    requestContext.hooksConfig = decoration.hooksConfig;
  }
  if (decoration.hooksAdditionalContext !== void 0) {
    requestContext.hooksAdditionalContext = decoration.hooksAdditionalContext;
  }
  if (decoration.debugModeConfig !== void 0) {
    requestContext.debugModeConfig = decoration.debugModeConfig;
  }
  if (decoration.recentlyAddedPlugin !== void 0) {
    requestContext.recentlyAddedPlugin = decoration.recentlyAddedPlugin;
  }
  const needsEnv = decoration.smartModeClassifierAutoModeEnabled !== void 0 || decoration.mountedAgentStores !== void 0 || decoration.sandboxEnabled !== void 0;
  if (needsEnv) {
    requestContext.env ??= new RequestContextEnv();
    if (decoration.smartModeClassifierAutoModeEnabled !== void 0) {
      requestContext.env.smartModeClassifierAutoModeEnabled = decoration.smartModeClassifierAutoModeEnabled;
    }
    if (decoration.mountedAgentStores !== void 0) {
      requestContext.env.mountedAgentStores = [...decoration.mountedAgentStores.values];
    }
    if (decoration.sandboxEnabled !== void 0) {
      requestContext.env.sandboxEnabled = decoration.sandboxEnabled;
    }
  }
  return requestContext;
}
function stripPerTurnRequestContextFields(requestContext) {
  const snapshot = requestContext.clone();
  snapshot.fileContents = {};
  snapshot.precomputedHumanChanges = [];
  snapshot.recentlyAddedPlugin = void 0;
  snapshot.matchedInstalledPlugin = void 0;
  snapshot.debugModeConfig = void 0;
  snapshot.hooksAdditionalContext = void 0;
  if (snapshot.env !== void 0) {
    snapshot.env.devForceNextSmartModeClassifierBlockToken = void 0;
    snapshot.env.devDelayNextSmartModeClassifierToken = void 0;
  }
  return snapshot;
}
var init_merge_request_context_overlay = __esm({
  "../agent-host/dist/engine/merge-request-context-overlay.js"() {
    "use strict";

    init_cursor_rules_pb();
    init_request_context_exec_pb();
  }
});
function requestContextCarrier(action) {
  switch (action.action.case) {
    case "userMessageAction":
    case "subscriptionNotificationAction":
    case "resumeAction":
    case "executePlanAction":
    case "backgroundTaskCompletionAction":
    case "asyncAskQuestionCompletionAction":
      return action.action.value;
    default:
      return void 0;
  }
}
function requestContextFromAction(action) {
  return requestContextCarrier(action)?.requestContext;
}
var init_request_context_from_action = __esm({
  "../agent-host/dist/agentAdapter/shared/request-context-from-action.js"() {
    "use strict";
  }
});
function clearRequestContextOnAction(action) {
  const carrier = requestContextCarrier(action);
  if (carrier !== void 0) {
    carrier.requestContext = void 0;
  }
}
function applyRequestContextDecorationToAction(action, decoration) {
  if (!hasRequestContextDecoration(decoration)) {
    return;
  }
  const requestContext = requestContextFromAction(action);
  if (requestContext === void 0) {
    return;
  }
  mergeRequestContextOverlay(requestContext, decoration);
}
function decorateRequestContextExecutor(inner, decoration, onRequestContext) {
  return {
    async execute(ctx, args, options2) {
      const result = await inner.execute(ctx, args, options2);
      if (result.result.case === "success" && result.result.value.requestContext !== void 0) {
        mergeRequestContextOverlay(result.result.value.requestContext, decoration);
        onRequestContext?.(result.result.value.requestContext);
      }
      return result;
    }
  };
}
function findRequestContextExecutor(resources) {
  for (const [resource] of resources.entries()) {
    if (resource.symbol === requestContextExecutorResource.symbol) {
      const executor = resources.get(requestContextExecutorResource);
      return typeof executor?.execute === "function" ? executor : void 0;
    }
  }
  return void 0;
}
function withRequestContextDecoration(resources, decoration, onRequestContext) {
  if (!hasRequestContextDecoration(decoration) && onRequestContext === void 0) {
    return resources;
  }
  const inner = findRequestContextExecutor(resources);
  if (inner === void 0) {
    return resources;
  }
  return new ListableCombinedResourceAccessor(resources, [resourceEntry(requestContextExecutorResource, decorateRequestContextExecutor(inner, decoration, onRequestContext))]);
}
var init_request_context_decoration = __esm({
  "../agent-host/dist/engine/request-context-decoration.js"() {
    "use strict";

    init_dist8();
    init_request_context_from_action();
    init_merge_request_context_overlay();
    init_merge_request_context_overlay();
  }
});
function successResult(requestContext) {
  return new RequestContextResult({
    result: {
      case: "success",
      value: new RequestContextSuccess({
        requestContext
      })
    }
  });
}
function overlayMissingError() {
  return new RequestContextResult({
    result: {
      case: "error",
      value: new RequestContextError({
        error: FIRST_TURN_OVERLAY_MISSING_ERROR
      })
    }
  });
}
function startOverlayWait(input, noteSource) {
  if (input.mailbox.isExpected(input.requestId)) {
    return input.mailbox.awaitOverlay(input.requestId);
  }
  if (input.pullOverlay === void 0) {
    return Promise.resolve(input.mailbox.peek(input.requestId));
  }
  return input.pullOverlay().then(pulled => {
    if (pulled !== void 0) {
      noteSource("pull", pulled.sourceToolIds);
      return pulled.overlay;
    }
    return input.mailbox.peek(input.requestId);
  });
}
async function raceOverlayWithGrace(overlayPromise, graceAfterBaseMs) {
  const [deadline, cancelDeadline] = createContext().withTimeoutAndCancel(graceAfterBaseMs);
  try {
    return await Promise.race([overlayPromise, new Promise(resolve31 => {
      if (deadline.signal.aborted) {
        resolve31(void 0);
        return;
      }
      deadline.signal.addEventListener("abort", () => resolve31(void 0), {
        once: true
      });
    })]);
  } finally {
    cancelDeadline();
  }
}
function applyInferredBrowserFilter(overlay2, base, sourceTools) {
  if (overlay2.filteredBrowserMcpProviderIds.length > 0) {
    return overlay2;
  }
  const inferred = inferFilteredBrowserMcpProviderIds(base.tools.map(tool => tool.providerIdentifier), sourceTools);
  if (inferred.length === 0) {
    return overlay2;
  }
  overlay2.filteredBrowserMcpProviderIds = inferred;
  return overlay2;
}
async function resolveHostOwnedRequestContext(input) {
  const graceAfterBaseMs = input.graceAfterBaseMs ?? OWN_REQUEST_CONTEXT_OVERLAY_GRACE_AFTER_BASE_MS;
  const firstTurnWaitMs = input.firstTurnWaitMs ?? OWN_REQUEST_CONTEXT_FIRST_TURN_OVERLAY_WAIT_MS;
  const now2 = input.now ?? (() => performance.now());
  const baseStarted = now2();
  const basePromise = input.baseExecutor.execute(input.ctx, input.args, input.execOptions);
  let overlaySource = "none";
  let overlaySourceToolIds;
  const overlayPromise = startOverlayWait(input, (source, sourceToolIds) => {
    overlaySource = source;
    overlaySourceToolIds = sourceToolIds;
  });
  void overlayPromise.then(late2 => {
    if (late2 !== void 0) {
      input.mailbox.recordLast(input.composerId, late2);
    }
  });
  const initialPrefetchPaths = collectPrefetchPaths(input.mailbox.peek(input.requestId)?.prefetchFileUris, input.mailbox.last(input.composerId)?.prefetchFileUris);
  const prefetchPromise = input.prefetchFileAccess === void 0 ? Promise.resolve(emptyPrefetch(0)) : prefetchFileContents(initialPrefetchPaths, input.prefetchFileAccess, now2);
  const baseResult = await basePromise;
  const overlayWaitStarted = now2();
  let overlay2 = await raceOverlayWithGrace(overlayPromise, graceAfterBaseMs);
  let usedLastOverlay = false;
  let firstTurnWaited = false;
  if (overlay2 === void 0) {
    const last = input.mailbox.last(input.composerId);
    if (last !== void 0) {
      overlay2 = last;
      overlaySource = "last";
      usedLastOverlay = true;
      logger115.warn(input.ctx, "overlay timed out; reusing last overlay for this composer", {
        requestId: input.requestId,
        composerId: input.composerId
      });
    } else {
      firstTurnWaited = true;
      logger115.warn(input.ctx, "overlay missing after grace; waiting on first turn", {
        requestId: input.requestId,
        composerId: input.composerId,
        waitMs: firstTurnWaitMs
      });
      overlay2 = await raceOverlayWithGrace(overlayPromise, firstTurnWaitMs);
    }
  }
  if (overlay2 !== void 0 && overlaySource === "none") {
    overlaySource = "mailbox";
  }
  if (overlay2 !== void 0 && !usedLastOverlay) {
    input.mailbox.recordLast(input.composerId, overlay2);
  }
  const baseMs = now2() - baseStarted;
  const overlayWaitMs = now2() - overlayWaitStarted;
  const emitTiming = (prefetch2, extras) => {
    input.onTiming?.({
      baseMs,
      overlayWaitMs,
      prefetchMs: prefetch2.prefetchMs,
      prefetchFileCount: prefetch2.fileCount,
      prefetchTotalBytes: prefetch2.totalBytes,
      usedOverlay: extras.usedOverlay,
      overlaySource,
      timedOut: extras.timedOut,
      usedLastOverlay,
      firstTurnWaited
    });
  };
  if (overlay2 === void 0) {
    logger115.error(input.ctx, "overlay missing on first turn; failing closed", {
      requestId: input.requestId,
      composerId: input.composerId
    });
    emitTiming(await prefetchPromise, {
      usedOverlay: false,
      timedOut: true
    });
    input.mailbox.forget(input.requestId);
    return overlayMissingError();
  }
  if (baseResult.result.case !== "success" || baseResult.result.value.requestContext === void 0) {
    emitTiming(await prefetchPromise, {
      usedOverlay: true,
      timedOut: false
    });
    input.mailbox.forget(input.requestId);
    return baseResult;
  }
  const extraPrefetchPaths = collectPrefetchPaths(overlay2.prefetchFileUris).filter(path57 => !initialPrefetchPaths.includes(path57));
  const extraPrefetchPromise = input.prefetchFileAccess === void 0 || extraPrefetchPaths.length === 0 ? Promise.resolve(emptyPrefetch(0)) : prefetchFileContents(extraPrefetchPaths, input.prefetchFileAccess, now2);
  const [prefetch, extraPrefetch] = await Promise.all([prefetchPromise, extraPrefetchPromise]);
  const fileContents = {
    ...prefetch.fileContents,
    ...extraPrefetch.fileContents
  };
  const combinedPrefetch = {
    fileContents,
    fileCount: prefetch.fileCount + extraPrefetch.fileCount,
    prefetchedCount: prefetch.prefetchedCount + extraPrefetch.prefetchedCount,
    skippedLargeCount: prefetch.skippedLargeCount + extraPrefetch.skippedLargeCount,
    failedCount: prefetch.failedCount + extraPrefetch.failedCount,
    totalBytes: prefetch.totalBytes + extraPrefetch.totalBytes,
    prefetchMs: prefetch.prefetchMs + extraPrefetch.prefetchMs
  };
  const requestContext = baseResult.result.value.requestContext;
  applyInferredBrowserFilter(overlay2, requestContext, overlaySourceToolIds);
  mergeRequestContextOverlay(requestContext, overlay2);
  requestContext.fileContents = fileContents;
  emitTiming(combinedPrefetch, {
    usedOverlay: true,
    timedOut: usedLastOverlay
  });
  input.mailbox.forget(input.requestId);
  return successResult(requestContext);
}
function withHostOwnedRequestContext(resources, wrap2) {
  if (wrap2 === void 0) {
    return resources;
  }
  const inner = findRequestContextExecutor(resources);
  if (inner === void 0) {
    return resources;
  }
  return new ListableCombinedResourceAccessor(resources, [resourceEntry(requestContextExecutorResource, {
    execute: (ctx, args, execOptions) => resolveHostOwnedRequestContext({
      ctx,
      args,
      execOptions,
      baseExecutor: inner,
      mailbox: wrap2.mailbox,
      requestId: wrap2.requestId,
      composerId: wrap2.composerId,
      pullOverlay: wrap2.pullOverlay,
      prefetchFileAccess: wrap2.prefetchFileAccess,
      onTiming: wrap2.onTiming
    })
  })]);
}
var OWN_REQUEST_CONTEXT_OVERLAY_GRACE_AFTER_BASE_MS, OWN_REQUEST_CONTEXT_FIRST_TURN_OVERLAY_WAIT_MS, FIRST_TURN_OVERLAY_MISSING_ERROR, logger115;
var init_resolve_host_owned_request_context = __esm({
  "../agent-host/dist/engine/resolve-host-owned-request-context.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_request_context_exec_pb();
    init_prefetch_request_context_files();
    init_overlay_from_request_context();
    init_merge_request_context_overlay();
    init_request_context_decoration();
    OWN_REQUEST_CONTEXT_OVERLAY_GRACE_AFTER_BASE_MS = 25;
    OWN_REQUEST_CONTEXT_FIRST_TURN_OVERLAY_WAIT_MS = 250;
    FIRST_TURN_OVERLAY_MISSING_ERROR = "Request context overlay missing on the first turn: refusing to start without renderer policy fields.";
    logger115 = createLogger("agent-host:own-request-context");
  }
});
var init_send_action_from_proto = __esm({
  "../agent-host/dist/engine/send-action-from-proto.js"() {
    "use strict";
  }
});
var AsyncEventBuffer, AsyncEventFanout;
var init_async_event_fanout = __esm({
  "../agent-host/dist/session-core/async-event-fanout.js"() {
    "use strict";

    AsyncEventBuffer = class {
      constructor() {
        this.items = [];
        this.head = 0;
      }
      get length() {
        return this.items.length - this.head;
      }
      push(event) {
        this.items.push(event);
      }
      shift() {
        if (this.head >= this.items.length) {
          return void 0;
        }
        const event = this.items[this.head];
        this.items[this.head] = void 0;
        this.head++;
        if (this.head > 64 && this.head * 2 >= this.items.length) {
          this.items = this.items.slice(this.head);
          this.head = 0;
        }
        return event;
      }
    };
    AsyncEventFanout = class {
      constructor() {
        this.queues = new Set();
        this.closed = false;
      }
      get size() {
        return this.queues.size;
      }
      get isClosed() {
        return this.closed;
      }
      add(queue) {
        this.queues.add(queue);
      }
      delete(queue) {
        this.queues.delete(queue);
        this.wake(queue);
      }
      forEach(fn) {
        for (const queue of this.queues) {
          fn(queue);
        }
      }
      enqueue(queue, event) {
        queue.events.push(event);
        this.wake(queue);
      }
      wake(queue) {
        queue.notify?.();
        queue.notify = void 0;
      }
      wakeAll() {
        for (const queue of this.queues) {
          this.wake(queue);
        }
      }
      close() {
        if (this.closed) {
          return;
        }
        this.closed = true;
        this.wakeAll();
      }
      async *drain(ctx, start) {
        const started = start();
        const {
          queue
        } = started;
        try {
          const pending = started.initial();
          const events = pending instanceof Promise ? await pending : pending;
          for (const event of events) {
            yield event;
          }
          while (!ctx.signal.aborted && !this.closed) {
            const event = queue.events.shift();
            if (event !== void 0) {
              yield event;
              continue;
            }
            await this.waitForEvent(ctx, queue);
          }
        } finally {
          this.delete(queue);
        }
      }
      waitForEvent(ctx, queue) {
        return new Promise(resolve31 => {
          if (ctx.signal.aborted || this.closed || queue.events.length > 0) {
            resolve31();
            return;
          }
          const cleanup = () => {
            if (queue.notify === settle2) {
              queue.notify = void 0;
            }
            ctx.signal.removeEventListener("abort", settle2);
          };
          const settle2 = () => {
            cleanup();
            resolve31();
          };
          queue.notify = settle2;
          ctx.signal.addEventListener("abort", settle2, {
            once: true
          });
        });
      }
    };
  }
});
function isBubbledSubagentRequestId(requestId) {
  return requestId.startsWith(BUBBLED_SUBAGENT_REQUEST_ID_PREFIX);
}
var BUBBLED_SUBAGENT_REQUEST_ID_PREFIX;
var init_bubbled_subagent_request_id = __esm({
  "../agent-host/dist/session-core/bubbled-subagent-request-id.js"() {
    "use strict";

    BUBBLED_SUBAGENT_REQUEST_ID_PREFIX = "subagent:";
  }
});
function cloneConversationState(state) {
  return state.clone();
}
function cloneOneofArm(arm) {
  return {
    ...arm,
    value: cloneDetachingUnknownFieldBytes(arm.value)
  };
}
function cloneDetachingUnknownFieldBytes(message) {
  const cloned = message.clone();
  detachUnknownFieldBytesDeep(cloned);
  return cloned;
}