function hostedChildTurnOptions(args) {
  const {
    retrySettings,
    subagentModelSettings,
    requestContextBlobTransport,
    blobEncryptionKey,
    clientTurnSettings,
    toolRestriction,
    subagentSmartModeAutoRun
  } = args;
  const stallDetectorConfig = retrySettings?.stallDetectorConfig;
  return {
    ...(retrySettings?.enableAgentRetries === void 0 ? {} : {
      enableAgentRetries: retrySettings.enableAgentRetries
    }),
    ...(retrySettings?.fixedRetryDelayMs === void 0 ? {} : {
      fixedRetryDelayMs: retrySettings.fixedRetryDelayMs
    }),
    ...(retrySettings?.endlessRetries === void 0 ? {} : {
      endlessRetries: retrySettings.endlessRetries?.() === true
    }),
    ...(stallDetectorConfig?.advisoryTimeoutMs === void 0 ? {} : {
      stallAdvisoryTimeoutMs: stallDetectorConfig.advisoryTimeoutMs
    }),
    ...(stallDetectorConfig?.failTimeoutMs === void 0 ? {} : {
      stallFailTimeoutMs: stallDetectorConfig.failTimeoutMs
    }),
    ...(retrySettings?.isRunningInTest === void 0 ? {} : {
      isRunningInTest: retrySettings.isRunningInTest
    }),
    ...(requestContextBlobTransport?.requestContextBlobTransportMode === void 0 ? {} : {
      requestContextBlobTransportMode: requestContextBlobTransport.requestContextBlobTransportMode
    }),
    ...(requestContextBlobTransport?.requestContextBlobMaxBytes === void 0 ? {} : {
      requestContextBlobMaxBytes: requestContextBlobTransport.requestContextBlobMaxBytes
    }),
    ...(requestContextBlobTransport?.requestContextDynamicInlineMaxBytes === void 0 ? {} : {
      requestContextDynamicInlineMaxBytes: requestContextBlobTransport.requestContextDynamicInlineMaxBytes
    }),
    ...(blobEncryptionKey === void 0 ? {} : {
      blobEncryptionKey
    }),
    ...(clientTurnSettings?.headers === void 0 ? {} : {
      requestHeaders: clientTurnSettings.headers
    }),
    ...(clientTurnSettings?.maxSteps === void 0 ? {} : {
      maxSteps: clientTurnSettings.maxSteps
    }),
    ...(clientTurnSettings?.canCreateCloudSubagents === void 0 ? {} : {
      canCreateCloudSubagents: clientTurnSettings.canCreateCloudSubagents
    }),
    ...(clientTurnSettings?.localLoopGateEnabled === void 0 ? {} : {
      localLoopGateEnabled: clientTurnSettings.localLoopGateEnabled
    }),
    ...(clientTurnSettings?.startedAsNewProject === void 0 ? {} : {
      startedAsNewProject: clientTurnSettings.startedAsNewProject
    }),
    ...(clientTurnSettings?.firstProjectOnboarding === void 0 ? {} : {
      firstProjectOnboarding: clientTurnSettings.firstProjectOnboarding
    }),
    ...(clientTurnSettings?.harness === void 0 || clientTurnSettings.harness === "" ? {} : {
      harness: clientTurnSettings.harness
    }),
    ...(clientTurnSettings?.clientSupportsInlineImages === void 0 ? {} : {
      clientSupportsInlineImages: clientTurnSettings.clientSupportsInlineImages
    }),
    ...(clientTurnSettings?.clientSupportsPreviewCard === void 0 ? {} : {
      clientSupportsPreviewCard: clientTurnSettings.clientSupportsPreviewCard
    }),
    ...(clientTurnSettings?.clientSupportsSendToUser === void 0 ? {} : {
      clientSupportsSendToUser: clientTurnSettings.clientSupportsSendToUser
    }),
    ...(clientTurnSettings?.clientSupportsRoutedModelUpdate === void 0 ? {} : {
      clientSupportsRoutedModelUpdate: clientTurnSettings.clientSupportsRoutedModelUpdate
    }),
    ...(subagentModelSettings === void 0 ? {} : {
      selectedSubagentModels: [...subagentModelSettings.selectedSubagentModels],
      subagentModelOverrides: [...subagentModelSettings.subagentModelOverrides],
      privateInferenceTurnedOffModelIds: [...subagentModelSettings.privateInferenceTurnedOffModelIds]
    }),
    ...(toolRestriction === void 0 ? {} : {
      allowedTools: toolRestriction.allowed ?? [],
      excludedTools: toolRestriction.excluded
    }),
    ...(subagentSmartModeAutoRun === void 0 ? {} : {
      subagentSmartModeAutoRun
    })
  };
}
function subagentModelSettingsFromTurnOptions(turnOptions) {
  const runOptions = toRunOptions(turnOptions);
  if (runOptions === void 0 || runOptions.selectedSubagentModels === void 0 && runOptions.subagentModelOverrides === void 0 && runOptions.privateInferenceTurnedOffModelIds === void 0) {
    return void 0;
  }
  return {
    selectedSubagentModels: runOptions.selectedSubagentModels ?? [],
    subagentModelOverrides: runOptions.subagentModelOverrides ?? [],
    privateInferenceTurnedOffModelIds: runOptions.privateInferenceTurnedOffModelIds ?? []
  };
}
function retryStallSettingsFromTurnOptions(turnOptions) {
  const runOptions = toRunOptions(turnOptions);
  if (runOptions === void 0) {
    return void 0;
  }
  return {
    enableAgentRetries: runOptions.enableAgentRetries,
    fixedRetryDelayMs: runOptions.fixedRetryDelayMs,
    endlessRetries: runOptions.endlessRetries,
    stallDetectorConfig: runOptions.stallDetectorConfig,
    isRunningInTest: runOptions.isRunningInTest
  };
}
function requestContextBlobTransportSettingsFromRunOptions(runOptions) {
  if (runOptions === void 0) {
    return void 0;
  }
  return {
    requestContextBlobTransportMode: runOptions.requestContextBlobTransportMode,
    requestContextBlobMaxBytes: runOptions.requestContextBlobMaxBytes,
    requestContextDynamicInlineMaxBytes: runOptions.requestContextDynamicInlineMaxBytes
  };
}
function requestContextBlobTransportSettingsFromTurnOptions(turnOptions) {
  return requestContextBlobTransportSettingsFromRunOptions(toRunOptions(turnOptions));
}
function clientTurnSettingsFromRunOptions(runOptions) {
  if (runOptions === void 0) {
    return void 0;
  }
  const {
    [BLOB_ENCRYPTION_KEY_HEADER_NAME]: _blobEncryptionKey,
    ...headers
  } = runOptions.headers ?? {};
  return {
    headers: Object.keys(headers).length === 0 ? void 0 : headers,
    maxSteps: runOptions.maxSteps,
    canCreateCloudSubagents: runOptions.canCreateCloudSubagents,
    localLoopGateEnabled: runOptions.localLoopGateEnabled,
    replaceRe2js: runOptions.replaceRe2js,
    startedAsNewProject: runOptions.startedAsNewProject,
    firstProjectOnboarding: runOptions.firstProjectOnboarding,
    harness: runOptions.harness,
    clientSupportsInlineImages: runOptions.clientSupportsInlineImages,
    clientSupportsPreviewCard: runOptions.clientSupportsPreviewCard,
    clientSupportsSendToUser: runOptions.clientSupportsSendToUser,
    clientSupportsRoutedModelUpdate: runOptions.clientSupportsRoutedModelUpdate
  };
}
function parentTurnLineageFromLastTurnModel(lastTurnModel) {
  if (lastTurnModel?.requestId === void 0 && lastTurnModel?.rootParentRequestId === void 0) {
    return void 0;
  }
  return {
    requestId: lastTurnModel.requestId,
    rootParentRequestId: lastTurnModel.rootParentRequestId ?? lastTurnModel.requestId
  };
}
function clientTurnSettingsFromTurnOptions(turnOptions) {
  return clientTurnSettingsFromRunOptions(toRunOptions(turnOptions));
}
function clientTurnSettingsWithReplaceRe2js(settings, replaceRe2js) {
  if (replaceRe2js === void 0 || settings?.replaceRe2js !== void 0) {
    return settings;
  }
  return {
    ...settings,
    replaceRe2js
  };
}
async function resolveHostedChildTurnModel(args) {
  const modelParameters = args.subagentArgs.modelParameters.length > 0 ? args.subagentArgs.modelParameters : await resolveLocalSavedModelParameters({
    ctx: args.ctx,
    args: args.subagentArgs,
    maxMode: args.parentMaxMode,
    resolveSavedModelParameters: args.resolveSavedModelParameters,
    parentConversationId: args.parentConversationId ?? "",
    rootSessionId: args.rootSessionId
  });
  const requestedModel = modelParameters.length > 0 || args.parentMaxMode !== void 0 ? new RequestedModel({
    modelId: args.subagentArgs.modelId || DEFAULT_MODEL_ID,
    ...(args.parentMaxMode === void 0 ? {} : {
      maxMode: args.parentMaxMode
    }),
    parameters: modelParameters.map(parameter => new RequestedModel_ModelParameterValue({
      id: parameter.id,
      value: parameter.value
    }))
  }) : void 0;
  let modelDetails;
  if (requestedModel === void 0) {
    modelDetails = args.subagentArgs.modelId ? new ModelDetails2({
      modelId: args.subagentArgs.modelId,
      displayModelId: args.subagentArgs.modelId,
      displayName: args.subagentArgs.modelId
    }) : createDefaultModelDetails();
  }
  if (args.subagentArgs.credentials.case !== void 0) {
    if (requestedModel !== void 0) {
      requestedModel.credentials = args.subagentArgs.credentials;
    } else if (modelDetails !== void 0) {
      modelDetails.credentials = args.subagentArgs.credentials;
    }
  }
  return {
    requestedModel,
    modelDetails,
    lastTurnModel: {
      ...(args.subagentArgs.modelId ? {
        modelId: args.subagentArgs.modelId
      } : {}),
      ...(modelDetails === void 0 ? {} : {
        modelDetails
      }),
      ...(requestedModel === void 0 ? {} : {
        requestedModel
      }),
      turnOptions: hostedChildTurnOptions({
        retrySettings: args.retrySettings,
        subagentModelSettings: args.subagentModelSettings,
        requestContextBlobTransport: args.requestContextBlobTransport,
        blobEncryptionKey: args.blobEncryptionKey,
        clientTurnSettings: args.clientTurnSettings,
        toolRestriction: args.toolRestriction,
        subagentSmartModeAutoRun: args.subagentSmartModeAutoRun
      }),
      ...(args.customSubagents === void 0 ? {} : {
        customSubagents: args.customSubagents
      }),
      ...(args.projectFolder === void 0 ? {} : {
        projectFolder: args.projectFolder
      }),
      ...(args.requestContext === void 0 ? {} : {
        requestContext: args.requestContext
      }),
      ...(args.clientTurnSettings?.replaceRe2js === void 0 ? {} : {
        replaceRe2js: args.clientTurnSettings.replaceRe2js
      })
    }
  };
}
function withHostedChildRequestContextDecoration(lastTurnModel, decoration) {
  return decoration === void 0 ? lastTurnModel : {
    ...lastTurnModel,
    requestContextDecoration: decoration
  };
}
function nextLastTurnModel(args) {
  const {
    previous,
    request: request3
  } = args;
  const requestContextDecoration = request3.requestContextDecoration ?? previous?.requestContextDecoration;
  return {
    ...(request3.modelId === void 0 ? {} : {
      modelId: request3.modelId
    }),
    ...(request3.modelDetails === void 0 ? {} : {
      modelDetails: request3.modelDetails
    }),
    ...(request3.requestedModel === void 0 ? {} : {
      requestedModel: request3.requestedModel
    }),
    ...(request3.turnOptions === void 0 ? {} : {
      turnOptions: request3.turnOptions
    }),
    ...(requestContextDecoration === void 0 ? {} : {
      requestContextDecoration
    }),
    ...(previous?.customSubagents === void 0 ? {} : {
      customSubagents: previous.customSubagents
    }),
    ...(previous?.projectFolder === void 0 ? {} : {
      projectFolder: previous.projectFolder
    }),
    ...(previous?.requestContext === void 0 ? {} : {
      requestContext: previous.requestContext
    }),
    ...(previous?.requestId === void 0 ? {} : {
      requestId: previous.requestId
    }),
    ...(previous?.parentRequestId === void 0 ? {} : {
      parentRequestId: previous.parentRequestId
    }),
    ...(previous?.rootParentRequestId === void 0 ? {} : {
      rootParentRequestId: previous.rootParentRequestId
    }),
    ...(previous?.replaceRe2js === void 0 ? {} : {
      replaceRe2js: previous.replaceRe2js
    })
  };
}
var init_hosted_child_last_turn_model = __esm({
  "../agent-host/dist/engine/hosted-child-last-turn-model.js"() {
    "use strict";

    init_agent_pb();
    init_requested_model_pb();
    init_action_adapters();
    init_default_model();
    init_subagent_run_contract();
  }
});
var WATCH_SESSIONS_LAST_EVENT_ID_DEBOUNCE_MS, AppendSessionUpdateCoalescer;
var init_append_session_update_coalescer = __esm({
  "../agent-host/dist/kernel/append-session-update-coalescer.js"() {
    "use strict";

    WATCH_SESSIONS_LAST_EVENT_ID_DEBOUNCE_MS = 1e3;
    AppendSessionUpdateCoalescer = class {
      constructor(options2) {
        this.options = options2;
        this.pending = new Set();
        this.delayMs = options2.delayMs ?? WATCH_SESSIONS_LAST_EVENT_ID_DEBOUNCE_MS;
      }
      schedule(session) {
        if (!this.options.isLive(session)) {
          return;
        }
        this.pending.add(session);
        if (this.flushTimer !== void 0) {
          return;
        }
        this.flushTimer = setTimeout(() => {
          this.flushTimer = void 0;
          this.flush();
        }, this.delayMs);
      }
      cancel(session) {
        this.pending.delete(session);
        this.clearTimerIfIdle();
      }
      cancelAll() {
        this.pending.clear();
        this.clearTimerIfIdle();
      }
      flush() {
        const pending = [...this.pending];
        this.pending.clear();
        for (const session of pending) {
          if (this.options.isLive(session)) {
            this.options.emitUpdated(session);
          }
        }
      }
      clearTimerIfIdle() {
        if (this.pending.size === 0 && this.flushTimer !== void 0) {
          clearTimeout(this.flushTimer);
          this.flushTimer = void 0;
        }
      }
    };
  }
});
function buildBackgroundTaskCompletionAction(completions) {
  return new ConversationAction({
    action: {
      case: "backgroundTaskCompletionAction",
      value: new BackgroundTaskCompletionAction({
        completions: [...completions]
      })
    }
  });
}
function backgroundCompletionTaskIds(action) {
  if (action.action.case !== "backgroundTaskCompletionAction") {
    return void 0;
  }
  return action.action.value.completions.map(completion => completion.taskId).filter(taskId => taskId.length > 0);
}
function turnOptionsForHostOwnedWakeup(turnOptions) {
  if (turnOptions === void 0) {
    return void 0;
  }
  const {
    generationUuid: _generationUuid,
    ...rest
  } = turnOptions;
  return rest;
}
function buildHostOwnedWakeupRequest(session, action) {
  const lastTurnModel = session.lastTurnModel;
  const wakeupTurnOptions = turnOptionsForHostOwnedWakeup(lastTurnModel?.turnOptions);
  return {
    sessionId: session.sessionId,
    action,
    ...(lastTurnModel?.modelId === void 0 ? {} : {
      modelId: lastTurnModel.modelId
    }),
    ...(lastTurnModel?.modelDetails === void 0 ? {} : {
      modelDetails: lastTurnModel.modelDetails
    }),
    ...(lastTurnModel?.requestedModel === void 0 ? {} : {
      requestedModel: lastTurnModel.requestedModel
    }),
    ...(wakeupTurnOptions === void 0 ? {} : {
      turnOptions: wakeupTurnOptions
    }),
    ...(lastTurnModel?.requestContextDecoration === void 0 ? {} : {
      requestContextDecoration: lastTurnModel.requestContextDecoration
    })
  };
}
function findExistingBackgroundWakeupTurn(session, action) {
  if (action === void 0) {
    return void 0;
  }
  const taskIds = backgroundCompletionTaskIds(action);
  if (taskIds === void 0 || taskIds.length === 0) {
    return void 0;
  }
  const turnId = session.backgroundWorkRegistry.findExactWakeupTurn(taskIds);
  if (turnId === void 0) {
    return void 0;
  }
  const entry = session.turns.get(turnId);
  if (entry === void 0 || entry.state === "finished" || entry.cancelled) {
    session.backgroundWorkRegistry.forgetWakeupTurnsForTurn(turnId);
    return void 0;
  }
  return turnId;
}
function rememberBackgroundWakeupTurn(session, action, turnId) {
  if (action === void 0) {
    return;
  }
  const taskIds = backgroundCompletionTaskIds(action);
  if (taskIds === void 0) {
    return;
  }
  for (const taskId of taskIds) {
    session.backgroundWorkRegistry.rememberWakeupTurn({
      taskId,
      turnId
    });
  }
}
var init_background_wakeup = __esm({
  "../agent-host/dist/kernel/background-wakeup.js"() {
    "use strict";

    init_agent_pb();
  }
});
function toRegistryKindFilter(kind) {
  switch (kind) {
    case AgentHostBackgroundWorkKind.SHELL:
      return "shell";
    case AgentHostBackgroundWorkKind.SUBAGENT:
      return "subagent";
    case AgentHostBackgroundWorkKind.UNSPECIFIED:
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = kind;
        return _exhaustive;
      }
  }
}
function toRegistryStateFilter(state) {
  switch (state) {
    case AgentHostBackgroundWorkState.RUNNING:
      return "running";
    case AgentHostBackgroundWorkState.QUEUED:
      return "queued";
    case AgentHostBackgroundWorkState.UNSPECIFIED:
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = state;
        return _exhaustive;
      }
  }
}
function toProtoBackgroundWorkKind(kind) {
  return PROTO_WORK_KIND[kind];
}
function toProtoBackgroundWorkState(state) {
  return PROTO_WORK_STATE[state];
}
function toAgentHostBackgroundWork(snapshot) {
  return {
    id: snapshot.id,
    kind: toProtoBackgroundWorkKind(snapshot.kind),
    state: toProtoBackgroundWorkState(snapshot.state),
    ownerId: snapshot.ownerId,
    hasAbort: snapshot.hasAbort,
    metadata: snapshot.metadata
  };
}
var PROTO_WORK_KIND, PROTO_WORK_STATE;
var init_background_work_proto = __esm({
  "../agent-host/dist/kernel/background-work-proto.js"() {
    "use strict";

    init_client4();
    PROTO_WORK_KIND = {
      shell: AgentHostBackgroundWorkKind.SHELL,
      subagent: AgentHostBackgroundWorkKind.SUBAGENT
    };
    PROTO_WORK_STATE = {
      running: AgentHostBackgroundWorkState.RUNNING,
      queued: AgentHostBackgroundWorkState.QUEUED
    };
  }
});
function resolveCatalogSessionTitle(sessionId, titles, fallback3) {
  if (titles.has(sessionId)) {
    return titles.get(sessionId);
  }
  return fallback3;
}
function resolveCatalogSessionUpdatedAt(sessionId, catalogUpdatedAt, liveUpdatedAt) {
  const catalog = catalogUpdatedAt.get(sessionId);
  if (catalog === void 0 || liveUpdatedAt === void 0) {
    return liveUpdatedAt ?? catalog;
  }
  return Math.max(catalog, liveUpdatedAt);
}
function toCatalogSessionSummary(entry, mirrors) {
  const title = resolveCatalogSessionTitle(entry.sessionId, mirrors.titles, entry.title);
  const updatedAt = resolveCatalogSessionUpdatedAt(entry.sessionId, mirrors.updatedAt);
  const modelId = mirrors.modelIds.get(entry.sessionId);
  const requestedModel = mirrors.requestedModels.get(entry.sessionId);
  return {
    sessionId: entry.sessionId,
    status: AgentHostSessionStatus.IDLE,
    lastEventId: BigInt(0),
    queuedTurnIds: [],
    ...(title === void 0 ? {} : {
      title
    }),
    ...(modelId === void 0 ? {} : {
      modelId
    }),
    ...(requestedModel === void 0 ? {} : {
      requestedModel
    }),
    ...toWorkspaceRowFields(mirrors.workspaces.get(entry.sessionId)),
    ...(entry.forkedFromSessionId === void 0 ? {} : {
      forkedFromSessionId: entry.forkedFromSessionId
    }),
    ...(entry.parent === void 0 ? {} : {
      parent: cloneSessionParent(entry.parent)
    }),
    ...(updatedAt === void 0 ? {} : {
      updatedAt: Timestamp.fromDate(new Date(updatedAt))
    })
  };
}
function computeSessionStatus(session) {
  if (session.awaitingInputCount > 0) {
    return AgentHostSessionStatus.AWAITING_INPUT;
  }
  if (session.pendingTurns > 0) {
    return AgentHostSessionStatus.RUNNING;
  }
  if (session.backgroundWorkRegistry.hasRunningWork({
    kind: "subagent"
  })) {
    return AgentHostSessionStatus.RUNNING;
  }
  return AgentHostSessionStatus.IDLE;
}
function resolveLiveSessionWorkspace(session, catalogWorkspaces, userHomeDirectory) {
  const optionRoots = session.sessionOptions?.workspacePaths;
  if (optionRoots === void 0) {
    return catalogWorkspaces.get(session.sessionId);
  }
  const roots = optionRoots.filter(path57 => path57.length > 0);
  return {
    workspacePaths: roots,
    worktreeMainPath: session.sessionOptions?.worktreeMainPath,
    displayPath: toWorkspaceDisplayPath(roots, userHomeDirectory)
  };
}
function toLiveSessionSummary(session, mirrors, userHomeDirectory) {
  const title = resolveCatalogSessionTitle(session.sessionId, mirrors.titles, session.title);
  const updatedAt = resolveCatalogSessionUpdatedAt(session.sessionId, mirrors.updatedAt, session.updatedAt);
  const modelId = mirrors.modelIds.get(session.sessionId);
  const requestedModel = mirrors.requestedModels.get(session.sessionId);
  const {
    runningTurnId,
    queuedTurnIds
  } = summarizeTurnQueue(session);
  const workspace = resolveLiveSessionWorkspace(session, mirrors.workspaces, userHomeDirectory);
  return {
    sessionId: session.sessionId,
    status: computeSessionStatus(session),
    lastEventId: session.events.getLastEventId(),
    queuedTurnIds,
    ...(runningTurnId === void 0 ? {} : {
      runningTurnId
    }),
    ...(title === void 0 ? {} : {
      title
    }),
    ...(modelId === void 0 ? {} : {
      modelId
    }),
    ...(requestedModel === void 0 ? {} : {
      requestedModel
    }),
    ...toWorkspaceRowFields(workspace),
    ...(session.forkedFromSessionId === void 0 ? {} : {
      forkedFromSessionId: session.forkedFromSessionId
    }),
    ...(session.parent === void 0 ? {} : {
      parent: cloneSessionParent(session.parent)
    }),
    ...(updatedAt === void 0 ? {} : {
      updatedAt: Timestamp.fromDate(new Date(updatedAt))
    })
  };
}
var init_catalog_session_summary = __esm({
  "../agent-host/dist/kernel/catalog-session-summary.js"() {
    "use strict";

    init_esm2();
    init_client4();
    init_proto_clone();
    init_workspace_list();
    init_turn_queue();
  }
});
function isServerMintedCloudAgentId(id) {
  return id.startsWith("bc-");
}
function collectConversationChildIds(state) {
  const ids = new Set();
  collectConversationChildIdsInto(state, ids, new Set());
  return [...ids];
}
async function remapConversationStateChildIds(ctx, state, idRemap, blobStore) {
  if (idRemap.size === 0) {
    return;
  }
  remapInlineSubagentStates(state, idRemap, new Set());
  await remapSubagentStateRefs(ctx, state, idRemap, blobStore);
  remapThreadAndRunIds(state, idRemap);
}
function collectConversationChildIdsInto(state, ids, seenStates) {
  if (seenStates.has(state)) {
    return;
  }
  seenStates.add(state);
  for (const childId of Object.keys(state.subagentStates ?? {})) {
    addChildId(ids, childId);
  }
  for (const childId of Object.keys(state.subagentStateRefs ?? {})) {
    addChildId(ids, childId);
  }
  for (const childId of Object.keys(state.subagentThreads ?? {})) {
    addChildId(ids, childId);
  }
  for (const run of Object.values(state.subagentRunsByParentToolCallId ?? {})) {
    addChildId(ids, run.subagentId);
  }
  for (const persisted of Object.values(state.subagentStates ?? {})) {
    if (persisted.conversationState !== void 0) {
      collectConversationChildIdsInto(persisted.conversationState, ids, seenStates);
    }
  }
}
function addChildId(ids, childId) {
  const trimmed = childId?.trim();
  if (trimmed !== void 0 && trimmed.length > 0 && !isServerMintedCloudAgentId(trimmed)) {
    ids.add(trimmed);
  }
}
function remapInlineSubagentStates(state, idRemap, seenStates) {
  if (seenStates.has(state)) {
    return;
  }
  seenStates.add(state);
  const next = {};
  for (const [childId, persisted] of Object.entries(state.subagentStates ?? {})) {
    const remintedId = idRemap.get(childId) ?? childId;
    if (persisted.conversationState !== void 0) {
      remapNestedInline(persisted.conversationState, idRemap, seenStates);
    }
    next[remintedId] = persisted;
  }
  state.subagentStates = next;
}
function remapNestedInline(state, idRemap, seenStates) {
  remapInlineSubagentStates(state, idRemap, seenStates);
  remapThreadAndRunIds(state, idRemap);
  state.subagentStateRefs = remapRecordKeys(state.subagentStateRefs, idRemap);
}
function remapThreadAndRunIds(state, idRemap) {
  state.subagentThreads = remapRecordKeys(state.subagentThreads, idRemap);
  for (const run of Object.values(state.subagentRunsByParentToolCallId ?? {})) {
    if (run.subagentId !== void 0) {
      run.subagentId = idRemap.get(run.subagentId) ?? run.subagentId;
    }
  }
}
async function remapSubagentStateRefs(ctx, state, idRemap, blobStore) {
  const next = {};
  for (const [childId, blobId] of Object.entries(state.subagentStateRefs ?? {})) {
    const remintedId = idRemap.get(childId) ?? childId;
    const rewritten = await rewriteSubagentStateBlob(ctx, blobStore, blobId, idRemap);
    if (rewritten !== void 0) {
      next[remintedId] = rewritten;
      continue;
    }
    const inline = state.subagentStates[remintedId] ?? state.subagentStates[childId];
    if (inline === void 0) {
      throw new Error(`Agent host fork could not load subagent state for child: ${childId}`);
    }
  }
  state.subagentStateRefs = next;
}
async function rewriteSubagentStateBlob(ctx, blobStore, blobId, idRemap) {
  if (blobStore === void 0) {
    return blobId;
  }
  const bytes = await blobStore.getBlob(ctx, blobId);
  if (bytes === void 0) {
    return void 0;
  }
  const persisted = SubagentPersistedState.fromBinary(bytes);
  if (persisted.conversationState !== void 0) {
    remapNestedInline(persisted.conversationState, idRemap, new Set());
  }
  const rewritten = persisted.toBinary();
  const rewrittenBlobId = await getBlobId(rewritten);
  await blobStore.setBlob(ctx, rewrittenBlobId, rewritten);
  return rewrittenBlobId;
}
function remapRecordKeys(record3, idRemap) {
  const next = {};
  for (const [key, value] of Object.entries(record3 ?? {})) {
    next[idRemap.get(key) ?? key] = value;
  }
  return next;
}
var init_fork_child_ids = __esm({
  "../agent-host/dist/kernel/fork-child-ids.js"() {
    "use strict";

    init_dist5();
    init_agent_pb();
  }
});
async function planChildForks(ctx, planner, args) {
  if (args.visiting.has(args.source.sessionId)) {
    return [];
  }
  args.visiting.add(args.source.sessionId);
  const childIds = new Set(collectConversationChildIds(args.copiedHistory));
  if (args.includeCurrentChildren) {
    for (const childId of await listDirectChildSessionIds(ctx, planner, args.source.sessionId)) {
      childIds.add(childId);
    }
  }
  const planned = [];
  try {
    for (const childId of childIds) {
      if (childId === args.source.sessionId || childId === args.destinationParentSessionId || args.idRemap.has(childId) || isServerMintedCloudAgentId(childId)) {
        continue;
      }
      const loaded = await loadDirectChildForFork(ctx, planner, args.source.sessionId, childId);
      const destinationSessionId = crypto.randomUUID();
      args.idRemap.set(childId, destinationSessionId);
      if (loaded === void 0) {
        continue;
      }
      planner.reserveSessionId(destinationSessionId);
      args.reservedChildIds.push(destinationSessionId);
      const childHistory = await childHistoryForFork(ctx, {
        copiedHistory: args.copiedHistory,
        childId,
        live: loaded.session,
        includeCurrentChildren: args.includeCurrentChildren,
        blobStore: args.source.store.getBlobStore()
      });
      const nested = await planChildForks(ctx, planner, {
        source: loaded.session,
        copiedHistory: childHistory,
        destinationParentSessionId: destinationSessionId,
        destinationRootSessionId: args.destinationRootSessionId,
        includeCurrentChildren: args.includeCurrentChildren,
        idRemap: args.idRemap,
        visiting: args.visiting,
        reservedChildIds: args.reservedChildIds
      });
      let forkStore;
      try {
        forkStore = await loaded.session.store.createFork(ctx, {
          sessionId: destinationSessionId,
          initialHistory: childHistory
        });
      } catch (error3) {
        await disposeUncreatedForkStores(nested, new Set());
        throw error3;
      }
      planned.push({
        sourceSessionId: loaded.session.sessionId,
        destinationSessionId,
        destinationParentSessionId: args.destinationParentSessionId,
        destinationRootSessionId: args.destinationRootSessionId,
        parentToolCallId: loaded.parentToolCallId,
        history: childHistory,
        sessionOptions: loaded.session.sessionOptions,
        owningClientInstanceId: loaded.session.owningClientInstanceId,
        store: forkStore,
        children: nested
      });
    }
    await remapConversationStateChildIds(ctx, args.copiedHistory, args.idRemap, args.source.store.getBlobStore());
    args.visiting.delete(args.source.sessionId);
    return planned;
  } catch (error3) {
    await disposeUncreatedForkStores(planned, new Set());
    throw error3;
  }
}
async function createPlannedChildForks(ctx, planned, createdSessionIds, createChild) {
  for (const child of planned) {
    await createChild(ctx, child);
    createdSessionIds.push(child.destinationSessionId);
    await createPlannedChildForks(ctx, child.children, createdSessionIds, createChild);
  }
}
async function rollbackForkCreates(ctx, createdSessionIds, planned, deleteCreated, hasSession) {
  for (const sessionId of [...createdSessionIds].reverse()) {
    if (hasSession(sessionId)) {
      await deleteCreated(ctx, sessionId);
    }
  }
  await disposeUncreatedForkStores(planned, new Set(createdSessionIds));
}
async function childHistoryForFork(ctx, args) {
  if (args.includeCurrentChildren) {
    return cloneConversationState(args.live.store.getConversationState());
  }
  const fromSnapshot = await childHistoryFromCopiedSnapshot(ctx, args.copiedHistory, args.childId, args.blobStore);
  return fromSnapshot ?? new ConversationStateStructure();
}
async function childHistoryFromCopiedSnapshot(ctx, copiedHistory, childId, blobStore) {
  const inline = copiedHistory.subagentStates?.[childId]?.conversationState;
  if (inline !== void 0) {
    return cloneConversationState(inline);
  }
  const blobId = copiedHistory.subagentStateRefs?.[childId];
  if (blobId === void 0) {
    return void 0;
  }
  const bytes = await blobStore.getBlob(ctx, blobId);
  if (bytes === void 0) {
    return void 0;
  }
  const persisted = SubagentPersistedState.fromBinary(bytes);
  if (persisted.conversationState === void 0) {
    return void 0;
  }
  return cloneConversationState(persisted.conversationState);
}
async function listDirectChildSessionIds(ctx, planner, parentSessionId) {
  const ids = new Set();
  for (const session of planner.listLiveSessions()) {
    if (session.deleted !== true && session.parent?.parentSessionId === parentSessionId) {
      ids.add(session.sessionId);
    }
  }
  const catalog = planner.sessionCatalog;
  if (catalog === void 0) {
    return [...ids];
  }
  const entries = await catalog.listSessions(ctx, {
    parentSessionId,
    limit: AGENT_HOST_SESSION_LIST_MAX_LIMIT
  });
  for (const entry of entries) {
    if (entry.parent?.parentSessionId === parentSessionId) {
      ids.add(entry.sessionId);
    }
  }
  return [...ids];
}
async function loadDirectChildForFork(ctx, planner, parentSessionId, childId) {
  let session = planner.getSession(childId);
  let catalogParentToolCallId;
  if (session === void 0 || session.deleted === true) {
    const catalog = planner.sessionCatalog;
    if (catalog === void 0) {
      return void 0;
    }
    const entries = await catalog.listSessions(ctx, {
      parentSessionId,
      limit: AGENT_HOST_SESSION_LIST_MAX_LIMIT
    });
    const catalogEntry = entries.find(candidate => candidate.sessionId === childId);
    let catalogParent;
    if (catalogEntry === void 0) {
      catalogParent = void 0;
    } else if (catalogEntry.parent?.parentSessionId !== parentSessionId) {
      catalogParent = "other";
    } else {
      catalogParent = catalogEntry.parent.parentToolCallId;
    }
    if (catalogParent === "other") {
      return void 0;
    }
    if (catalogParent !== void 0) {
      catalogParentToolCallId = catalogParent;
    }
    if (catalog.ensureLoaded === void 0 || !(await catalog.ensureLoaded(ctx, childId))) {
      if (catalogParent !== void 0) {
        throw new Error(`Agent host fork could not load child session: ${childId}`);
      }
      return void 0;
    }
    session = planner.getSession(childId);
    if (session === void 0 || session.deleted === true) {
      throw new Error(`Agent host fork could not load child session: ${childId}`);
    }
  }
  if (session.parent?.parentSessionId === parentSessionId) {
    return {
      session,
      parentToolCallId: session.parent.parentToolCallId
    };
  }
  if (session.parent === void 0 && catalogParentToolCallId !== void 0) {
    return {
      session,
      parentToolCallId: catalogParentToolCallId
    };
  }
  return void 0;
}
async function disposeUncreatedForkStores(planned, createdSessionIds) {
  for (const child of planned) {
    await disposeUncreatedForkStores(child.children, createdSessionIds);
    if (!createdSessionIds.has(child.destinationSessionId)) {
      await child.store.dispose?.();
    }
  }
}
var init_fork_children = __esm({
  "../agent-host/dist/kernel/fork-children.js"() {
    "use strict";

    init_agent_pb();
    init_catalog_session_view();
    init_fork_child_ids();
    init_proto_clone();
  }
});
function cloneSessionOptions(options2) {
  return {
    ...options2,
    ...(options2.workspacePaths === void 0 ? {} : {
      workspacePaths: [...options2.workspacePaths]
    }),
    ...(options2.owningProject === void 0 ? {} : {
      owningProject: {
        ...options2.owningProject
      }
    }),
    ...(options2.localSubagentLimits === void 0 ? {} : {
      localSubagentLimits: {
        ...options2.localSubagentLimits
      }
    })
  };
}
function mergeSessionOptions(inherited, overrides) {
  if (inherited === void 0 && overrides === void 0) {
    return void 0;
  }
  return cloneSessionOptions({
    ...inherited,
    ...overrides
  });
}
function requestHasWorkspaceOrOwnerFilter(request3) {
  if (request3 === void 0) {
    return false;
  }
  if ((request3.workspacePathsFilter?.length ?? 0) > 0) {
    return true;
  }
  return request3.includeOwnerUnrootedSessions === true;
}
function touchSessionActivity(session) {
  session.updatedAt = Math.max(Date.now(), session.updatedAt ?? 0);
}
var init_session_list_helpers = __esm({
  "../agent-host/dist/kernel/session-list-helpers.js"() {
    "use strict";
  }
});
function resolveForkWorkspace(request3) {
  return request3.workspace === void 0 ? void 0 : normalizeWorkspace(request3.workspace, {
    field: "workspace"
  });
}
function forkSessionOptions(source, workspace) {
  if (workspace === void 0) {
    return source;
  }
  const {
    worktreeMainPath: _worktreeMainPath,
    isGlassRoot: _isGlassRoot,
    ...rest
  } = source ?? {};
  return mergeSessionOptions(rest, {
    workspacePaths: [...workspace.workspacePaths],
    ...(workspace.worktreeMainPath === void 0 ? {} : {
      worktreeMainPath: workspace.worktreeMainPath
    })
  });
}
var init_fork_workspace = __esm({
  "../agent-host/dist/kernel/fork-workspace.js"() {
    "use strict";

    init_workspace_paths2();
    init_session_list_helpers();
  }
});
function goalContinuationAgentSessionId(session) {
  if (session.lastTurnModel !== void 0 && session.catalogRestoredRequestedModel !== true) {
    const agentSessionId = session.lastTurnModel.turnOptions?.agentSessionId;
    return agentSessionId === "" ? void 0 : agentSessionId;
  }
  const storedGoal = session.store.getConversationState().goalState;
  return storedGoal?.conversationId === session.sessionId ? storedGoal.agentSessionId : void 0;
}
function buildGoalContinuationSnapshot(session) {
  const conversationState = session.store.getConversationState();
  const agentSessionId = goalContinuationAgentSessionId(session);
  return {
    conversationId: session.sessionId,
    ...(agentSessionId === void 0 ? {} : {
      agentSessionId
    }),
    goalState: conversationState.goalState,
    featureEnabled: true,
    pendingToolCallMessages: conversationState.pendingToolCalls
  };
}
function buildGoalContinuationAction() {
  return new ConversationAction({
    action: {
      case: "goalContinuationAction",
      value: new GoalContinuationAction()
    }
  });
}
function buildGoalContinuationRequest(session) {
  const request3 = buildHostOwnedWakeupRequest(session, buildGoalContinuationAction());
  const agentSessionId = goalContinuationAgentSessionId(session);
  if (session.lastTurnModel !== void 0 && session.catalogRestoredRequestedModel !== true || agentSessionId === void 0) {
    return request3;
  }
  return {
    ...request3,
    turnOptions: {
      ...request3.turnOptions,
      agentSessionId
    }
  };
}
function isSameGoalState(storedGoal, checkpointGoal) {
  if (storedGoal === void 0 || checkpointGoal === void 0) {
    return storedGoal === checkpointGoal;
  }
  return new GoalState({
    ...storedGoal,
    contextTokensAdded: void 0
  }).equals(new GoalState({
    ...checkpointGoal,
    contextTokensAdded: void 0
  }));
}