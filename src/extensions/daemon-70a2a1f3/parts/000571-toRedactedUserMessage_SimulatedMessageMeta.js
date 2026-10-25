function toRedactedUserMessage_SimulatedMessageMetadata(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    taskId: msg.taskId,
    fsdFindingAction: msg.fsdFindingAction,
    url: msg.url !== void 0 ? createRedactedString(msg.url, DataClassification.CODE, "url", privacyMode) : void 0,
    subscriptionSource: msg.subscriptionSource,
    subscriptionEventDisplay: msg.subscriptionEventDisplay !== void 0 ? toRedactedSubscriptionEventDisplay(msg.subscriptionEventDisplay, privacyMode) : void 0,
    interactionResponse: msg.interactionResponse !== void 0 ? toRedactedInteractionResponseMetadata(msg.interactionResponse, privacyMode) : void 0
  };
}
function fromRedactedUserMessage_SimulatedMessageMetadata(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new UserMessage_SimulatedMessageMetadata({
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    taskId: msg.taskId,
    fsdFindingAction: msg.fsdFindingAction,
    url: msg.url?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    subscriptionSource: msg.subscriptionSource,
    subscriptionEventDisplay: msg.subscriptionEventDisplay !== void 0 ? fromRedactedSubscriptionEventDisplay(msg.subscriptionEventDisplay, purpose, opts) : void 0,
    interactionResponse: msg.interactionResponse !== void 0 ? fromRedactedInteractionResponseMetadata(msg.interactionResponse, purpose, opts) : void 0
  });
}
function toRedactedMessageSender(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    kind: msg.kind,
    id: msg.id,
    displayName: createRedactedString(msg.displayName, DataClassification.CODE, "display_name", privacyMode)
  };
}
function fromRedactedMessageSender(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new MessageSender({
    kind: msg.kind,
    id: msg.id,
    displayName: msg.displayName.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedAssistantMessage2(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs
  };
}
function fromRedactedAssistantMessage2(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AssistantMessage({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs
  });
}
function toRedactedThinkingMessage(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    durationMs: msg.durationMs,
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs
  };
}
function fromRedactedThinkingMessage(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ThinkingMessage({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    durationMs: msg.durationMs,
    startedAtMs: msg.startedAtMs,
    completedAtMs: msg.completedAtMs
  });
}
function toRedactedShellCommand(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    command: createRedactedString(msg.command, DataClassification.CODE, "command", privacyMode)
  };
}
function fromRedactedShellCommand(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellCommand({
    command: msg.command.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedShellOutput(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    stdout: createRedactedString(msg.stdout, DataClassification.CODE, "stdout", privacyMode),
    stderr: createRedactedString(msg.stderr, DataClassification.CODE, "stderr", privacyMode),
    exitCode: msg.exitCode
  };
}
function fromRedactedShellOutput(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ShellOutput({
    stdout: msg.stdout.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    stderr: msg.stderr.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    exitCode: msg.exitCode
  });
}
function createRedactedShellOutput(privacyMode, partial2) {
  return {
    stdout: createRedactedString("", DataClassification.CODE, "stdout", privacyMode),
    stderr: createRedactedString("", DataClassification.CODE, "stderr", privacyMode),
    exitCode: 0,
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedConversationPlan(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    plan: createRedactedString(msg.plan, DataClassification.CODE, "plan", privacyMode)
  };
}
function fromRedactedConversationPlan(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationPlan({
    plan: msg.plan.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPlanRegistryEntry(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode)
  };
}
function fromRedactedPlanRegistryEntry(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PlanRegistryEntry({
    id: msg.id,
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedGoalState(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    conversationId: msg.conversationId,
    goalId: msg.goalId,
    objective: createRedactedString(msg.objective, DataClassification.CODE, "objective", privacyMode),
    status: msg.status,
    idleContinuationsWithoutToolCalls: msg.idleContinuationsWithoutToolCalls,
    activeDurationMs: msg.activeDurationMs,
    lastAccruedAtMs: msg.lastAccruedAtMs,
    continuationCount: msg.continuationCount,
    agentSessionId: msg.agentSessionId,
    contextTokensAdded: msg.contextTokensAdded
  };
}
function fromRedactedGoalState(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new GoalState({
    conversationId: msg.conversationId,
    goalId: msg.goalId,
    objective: msg.objective.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    status: msg.status,
    idleContinuationsWithoutToolCalls: msg.idleContinuationsWithoutToolCalls,
    activeDurationMs: msg.activeDurationMs,
    lastAccruedAtMs: msg.lastAccruedAtMs,
    continuationCount: msg.continuationCount,
    agentSessionId: msg.agentSessionId,
    contextTokensAdded: msg.contextTokensAdded
  });
}
function toRedactedConversationSummary(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    summary: createRedactedString(msg.summary, DataClassification.CODE, "summary", privacyMode)
  };
}
function fromRedactedConversationSummary(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationSummary({
    summary: msg.summary.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function createRedactedConversationSummary(privacyMode, partial2) {
  return {
    summary: createRedactedString("", DataClassification.CODE, "summary", privacyMode),
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedConversationSummaryArchive(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    summarizedMessages: msg.summarizedMessages,
    summary: createRedactedString(msg.summary, DataClassification.CODE, "summary", privacyMode),
    windowTail: msg.windowTail,
    summaryMessage: msg.summaryMessage
  };
}
function fromRedactedConversationSummaryArchive(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationSummaryArchive({
    summarizedMessages: msg.summarizedMessages.map(v2 => v2),
    summary: msg.summary.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    windowTail: msg.windowTail,
    summaryMessage: msg.summaryMessage
  });
}
function createRedactedConversationSummaryArchive(privacyMode, partial2) {
  return {
    summarizedMessages: [],
    summary: createRedactedString("", DataClassification.CODE, "summary", privacyMode),
    windowTail: 0,
    summaryMessage: new Uint8Array(),
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedPromptTokenBreakdownCategory(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    label: msg.label,
    estimatedTokens: msg.estimatedTokens,
    characterCount: msg.characterCount
  };
}
function fromRedactedPromptTokenBreakdownCategory(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PromptTokenBreakdownCategory({
    id: msg.id,
    label: msg.label,
    estimatedTokens: msg.estimatedTokens,
    characterCount: msg.characterCount
  });
}
function toRedactedPromptTokenBreakdownSnapshot(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    totalUsedTokens: msg.totalUsedTokens,
    maxTokens: msg.maxTokens,
    categories: msg.categories.map(v2 => toRedactedPromptTokenBreakdownCategory(v2, privacyMode))
  };
}
function fromRedactedPromptTokenBreakdownSnapshot(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PromptTokenBreakdownSnapshot({
    totalUsedTokens: msg.totalUsedTokens,
    maxTokens: msg.maxTokens,
    categories: msg.categories.map(v2 => fromRedactedPromptTokenBreakdownCategory(v2, purpose, opts))
  });
}
function toRedactedPromptContextSourceRef(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    sourceType: msg.sourceType,
    messageIndex: msg.messageIndex,
    contentPath: msg.contentPath,
    startOffset: msg.startOffset,
    endOffset: msg.endOffset
  };
}
function fromRedactedPromptContextSourceRef(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PromptContextSourceRef({
    sourceType: msg.sourceType,
    messageIndex: msg.messageIndex,
    contentPath: msg.contentPath,
    startOffset: msg.startOffset,
    endOffset: msg.endOffset
  });
}
function toRedactedPromptContextNode(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    id: msg.id,
    parentId: msg.parentId,
    kind: msg.kind,
    label: createRedactedString(msg.label, DataClassification.CODE, "label", privacyMode),
    categoryId: msg.categoryId,
    estimatedTokens: msg.estimatedTokens,
    characterCount: msg.characterCount,
    contentAvailable: msg.contentAvailable,
    source: msg.source !== void 0 ? toRedactedPromptContextSourceRef(msg.source, privacyMode) : void 0,
    inlineContent: msg.inlineContent !== void 0 ? createRedactedString(msg.inlineContent, DataClassification.CODE, "inline_content", privacyMode) : void 0
  };
}
function fromRedactedPromptContextNode(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PromptContextNode({
    id: msg.id,
    parentId: msg.parentId,
    kind: msg.kind,
    label: msg.label.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    categoryId: msg.categoryId,
    estimatedTokens: msg.estimatedTokens,
    characterCount: msg.characterCount,
    contentAvailable: msg.contentAvailable,
    source: msg.source !== void 0 ? fromRedactedPromptContextSourceRef(msg.source, purpose, opts) : void 0,
    inlineContent: msg.inlineContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedPromptContextUsageTree(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    schemaVersion: msg.schemaVersion,
    nodes: msg.nodes.map(v2 => toRedactedPromptContextNode(v2, privacyMode))
  };
}
function fromRedactedPromptContextUsageTree(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PromptContextUsageTree({
    schemaVersion: msg.schemaVersion,
    nodes: msg.nodes.map(v2 => fromRedactedPromptContextNode(v2, purpose, opts))
  });
}
function toRedactedConversationTokenDetails(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    usedTokens: msg.usedTokens,
    maxTokens: msg.maxTokens,
    breakdown: msg.breakdown !== void 0 ? toRedactedPromptTokenBreakdownSnapshot(msg.breakdown, privacyMode) : void 0,
    promptContextUsageTree: msg.promptContextUsageTree !== void 0 ? toRedactedPromptContextUsageTree(msg.promptContextUsageTree, privacyMode) : void 0
  };
}
function fromRedactedConversationTokenDetails(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationTokenDetails({
    usedTokens: msg.usedTokens,
    maxTokens: msg.maxTokens,
    breakdown: msg.breakdown !== void 0 ? fromRedactedPromptTokenBreakdownSnapshot(msg.breakdown, purpose, opts) : void 0,
    promptContextUsageTree: msg.promptContextUsageTree !== void 0 ? fromRedactedPromptContextUsageTree(msg.promptContextUsageTree, purpose, opts) : void 0
  });
}
function createRedactedConversationTokenDetails(privacyMode, partial2) {
  return {
    usedTokens: 0,
    maxTokens: 0,
    breakdown: void 0,
    promptContextUsageTree: void 0,
    ...partial2,
    _privacyMode: privacyMode
  };
}
function toRedactedFileStateStructure(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    content: msg.content !== void 0 ? createRedactedBytes(msg.content, DataClassification.CODE, "content", privacyMode) : void 0,
    initialContent: msg.initialContent !== void 0 ? createRedactedBytes(msg.initialContent, DataClassification.CODE, "initial_content", privacyMode) : void 0
  };
}
function fromRedactedFileStateStructure(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new FileStateStructure({
    content: msg.content?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    initialContent: msg.initialContent?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedStepTiming(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    durationMs: msg.durationMs,
    timestampMs: msg.timestampMs
  };
}
function fromRedactedStepTiming(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new StepTiming({
    durationMs: msg.durationMs,
    timestampMs: msg.timestampMs
  });
}
function toRedactedTurnTelemetryState(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    completedTurnCountCapped: msg.completedTurnCountCapped,
    lastCompletedTurnTimestampMs: msg.lastCompletedTurnTimestampMs
  };
}
function fromRedactedTurnTelemetryState(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TurnTelemetryState({
    completedTurnCountCapped: msg.completedTurnCountCapped,
    lastCompletedTurnTimestampMs: msg.lastCompletedTurnTimestampMs
  });
}
function toRedactedCommunicateUpdateHistoryEntry(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    step: createRedactedString(msg.step, DataClassification.CODE, "step", privacyMode),
    messageIndex: msg.messageIndex
  };
}
function fromRedactedCommunicateUpdateHistoryEntry(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CommunicateUpdateHistoryEntry({
    step: msg.step.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    messageIndex: msg.messageIndex
  });
}
function toRedactedCommunicateUpdateTurnState(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    history: msg.history.map(v2 => toRedactedCommunicateUpdateHistoryEntry(v2, privacyMode)),
    finalSummary: msg.finalSummary !== void 0 ? createRedactedString(msg.finalSummary, DataClassification.CODE, "final_summary", privacyMode) : void 0,
    completedSubtitle: msg.completedSubtitle !== void 0 ? createRedactedString(msg.completedSubtitle, DataClassification.CODE, "completed_subtitle", privacyMode) : void 0
  };
}
function fromRedactedCommunicateUpdateTurnState(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CommunicateUpdateTurnState({
    history: msg.history.map(v2 => fromRedactedCommunicateUpdateHistoryEntry(v2, purpose, opts)),
    finalSummary: msg.finalSummary?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    completedSubtitle: msg.completedSubtitle?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubagentPersistedState(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    conversationState: msg.conversationState !== void 0 ? toRedactedConversationStateStructure(msg.conversationState, privacyMode) : void 0,
    createdTimestampMs: msg.createdTimestampMs,
    lastUsedTimestampMs: msg.lastUsedTimestampMs,
    subagentType: msg.subagentType !== void 0 ? toRedactedSubagentType(msg.subagentType, privacyMode) : void 0,
    modelId: msg.modelId,
    environment: msg.environment,
    cloudSubagent: msg.cloudSubagent !== void 0 ? toRedactedCloudSubagentReference(msg.cloudSubagent, privacyMode) : void 0,
    firstClassBcId: msg.firstClassBcId,
    cloudRequestedEnvironmentBuildId: msg.cloudRequestedEnvironmentBuildId,
    machine: msg.machine !== void 0 ? toRedactedTargetMachine(msg.machine, privacyMode) : void 0
  };
}
function fromRedactedSubagentPersistedState(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentPersistedState({
    conversationState: msg.conversationState !== void 0 ? fromRedactedConversationStateStructure(msg.conversationState, purpose, opts) : void 0,
    createdTimestampMs: msg.createdTimestampMs,
    lastUsedTimestampMs: msg.lastUsedTimestampMs,
    subagentType: msg.subagentType !== void 0 ? fromRedactedSubagentType(msg.subagentType, purpose, opts) : void 0,
    modelId: msg.modelId,
    environment: msg.environment,
    cloudSubagent: msg.cloudSubagent !== void 0 ? fromRedactedCloudSubagentReference(msg.cloudSubagent, purpose, opts) : void 0,
    firstClassBcId: msg.firstClassBcId,
    cloudRequestedEnvironmentBuildId: msg.cloudRequestedEnvironmentBuildId,
    machine: msg.machine !== void 0 ? fromRedactedTargetMachine(msg.machine, purpose, opts) : void 0
  });
}
function toRedactedCloudSubagentReference(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    bcId: msg.bcId,
    transcriptPath: msg.transcriptPath !== void 0 ? createRedactedString(msg.transcriptPath, DataClassification.PATH, "transcript_path", privacyMode) : void 0
  };
}
function fromRedactedCloudSubagentReference(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CloudSubagentReference({
    bcId: msg.bcId,
    transcriptPath: msg.transcriptPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedTrackedGitRepo(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    repoPath: createRedactedString(msg.repoPath, DataClassification.PATH, "repo_path", privacyMode),
    branchName: msg.branchName
  };
}
function fromRedactedTrackedGitRepo(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TrackedGitRepo({
    repoPath: msg.repoPath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    branchName: msg.branchName
  });
}
function toRedactedConversationStateStructure(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    rootPromptMessagesJson: msg.rootPromptMessagesJson,
    turns: msg.turns,
    todos: msg.todos,
    pendingToolCalls: msg.pendingToolCalls.map(v2 => createRedactedString(v2, DataClassification.CODE, "pending_tool_calls", privacyMode)),
    tokenDetails: msg.tokenDetails !== void 0 ? toRedactedConversationTokenDetails(msg.tokenDetails, privacyMode) : void 0,
    summary: msg.summary,
    plan: msg.plan,
    previousWorkspaceUris: msg.previousWorkspaceUris.map(v2 => createRedactedString(v2, DataClassification.PATH, "previous_workspace_uris", privacyMode)),
    mode: msg.mode,
    summaryArchive: msg.summaryArchive,
    fileStates: new Map(Object.entries(msg.fileStates).map(([k2, v2]) => [createRedactedString(k2, DataClassification.PATH, "file_states", privacyMode), v2])),
    fileStatesV2: new Map(Object.entries(msg.fileStatesV2).map(([k2, v2]) => [createRedactedString(k2, DataClassification.PATH, "file_states_v2", privacyMode), toRedactedFileStateStructure(v2, privacyMode)])),
    summaryArchives: msg.summaryArchives,
    turnTimings: msg.turnTimings.map(v2 => toRedactedStepTiming(v2, privacyMode)),
    subagentStates: new Map(Object.entries(msg.subagentStates).map(([k2, v2]) => [k2, toRedactedSubagentPersistedState(v2, privacyMode)])),
    selfSummaryCount: msg.selfSummaryCount,
    readPaths: msg.readPaths.map(v2 => createRedactedString(v2, DataClassification.PATH, "read_paths", privacyMode)),
    activeBranchName: msg.activeBranchName,
    plans: new Map(Object.entries(msg.plans).map(([k2, v2]) => [k2, toRedactedPlanRegistryEntry(v2, privacyMode)])),
    trackedGitRepoBranches: msg.trackedGitRepoBranches.map(v2 => toRedactedTrackedGitRepo(v2, privacyMode)),
    agentType: msg.agentType,
    communicateUpdateHistory: msg.communicateUpdateHistory.map(v2 => toRedactedCommunicateUpdateHistoryEntry(v2, privacyMode)),
    subagentThreads: new Map(Object.entries(msg.subagentThreads)),
    communicateUpdateFinalSummary: msg.communicateUpdateFinalSummary !== void 0 ? createRedactedString(msg.communicateUpdateFinalSummary, DataClassification.CODE, "communicate_update_final_summary", privacyMode) : void 0,
    communicateUpdateCompletedSubtitle: msg.communicateUpdateCompletedSubtitle !== void 0 ? createRedactedString(msg.communicateUpdateCompletedSubtitle, DataClassification.CODE, "communicate_update_completed_subtitle", privacyMode) : void 0,
    communicateUpdateStatesByParentToolCallId: new Map(Object.entries(msg.communicateUpdateStatesByParentToolCallId).map(([k2, v2]) => [k2, toRedactedCommunicateUpdateTurnState(v2, privacyMode)])),
    subagentRunsByParentToolCallId: new Map(Object.entries(msg.subagentRunsByParentToolCallId).map(([k2, v2]) => [k2, toRedactedSubagentRunState(v2, privacyMode)])),
    conversationStartedTimestampMs: msg.conversationStartedTimestampMs,
    conversationStartedTimeZone: msg.conversationStartedTimeZone,
    subagentStateRefs: new Map(Object.entries(msg.subagentStateRefs)),
    goalState: msg.goalState !== void 0 ? toRedactedGoalState(msg.goalState, privacyMode) : void 0,
    isRootProjectConversation: msg.isRootProjectConversation,
    completedAskQuestionToolCallIds: msg.completedAskQuestionToolCallIds,
    durableSkillBlocks: msg.durableSkillBlocks.map(v2 => createRedactedString(v2, DataClassification.CODE, "durable_skill_blocks", privacyMode)),
    durableCustomModeId: msg.durableCustomModeId !== void 0 ? createRedactedString(msg.durableCustomModeId, DataClassification.PATH, "durable_custom_mode_id", privacyMode) : void 0,
    messageCountAtLastCompaction: msg.messageCountAtLastCompaction,
    recentUserMessageIds: msg.recentUserMessageIds,
    recentUserMessageIdsOlderTurnCount: msg.recentUserMessageIdsOlderTurnCount,
    turnTelemetry: msg.turnTelemetry !== void 0 ? toRedactedTurnTelemetryState(msg.turnTelemetry, privacyMode) : void 0,
    mentionedAgentIds: msg.mentionedAgentIds
  };
}
function fromRedactedConversationStateStructure(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ConversationStateStructure({
    rootPromptMessagesJson: msg.rootPromptMessagesJson.map(v2 => v2),
    turns: msg.turns.map(v2 => v2),
    todos: msg.todos.map(v2 => v2),
    pendingToolCalls: msg.pendingToolCalls.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    tokenDetails: msg.tokenDetails !== void 0 ? fromRedactedConversationTokenDetails(msg.tokenDetails, purpose, opts) : void 0,
    summary: msg.summary !== void 0 ? msg.summary : void 0,
    plan: msg.plan !== void 0 ? msg.plan : void 0,
    previousWorkspaceUris: msg.previousWorkspaceUris.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    mode: msg.mode,
    summaryArchive: msg.summaryArchive !== void 0 ? msg.summaryArchive : void 0,
    fileStates: Object.fromEntries(Array.from(msg.fileStates.entries()).map(([k2, v2]) => [k2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }), v2])),
    fileStatesV2: Object.fromEntries(Array.from(msg.fileStatesV2.entries()).map(([k2, v2]) => [k2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }), fromRedactedFileStateStructure(v2, purpose, opts)])),
    summaryArchives: msg.summaryArchives.map(v2 => v2),
    turnTimings: msg.turnTimings.map(v2 => fromRedactedStepTiming(v2, purpose, opts)),
    subagentStates: Object.fromEntries(Array.from(msg.subagentStates.entries()).map(([k2, v2]) => [k2, fromRedactedSubagentPersistedState(v2, purpose, opts)])),
    selfSummaryCount: msg.selfSummaryCount,
    readPaths: msg.readPaths.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    activeBranchName: msg.activeBranchName,
    plans: Object.fromEntries(Array.from(msg.plans.entries()).map(([k2, v2]) => [k2, fromRedactedPlanRegistryEntry(v2, purpose, opts)])),
    trackedGitRepoBranches: msg.trackedGitRepoBranches.map(v2 => fromRedactedTrackedGitRepo(v2, purpose, opts)),
    agentType: msg.agentType,
    communicateUpdateHistory: msg.communicateUpdateHistory.map(v2 => fromRedactedCommunicateUpdateHistoryEntry(v2, purpose, opts)),
    subagentThreads: Object.fromEntries(msg.subagentThreads.entries()),
    communicateUpdateFinalSummary: msg.communicateUpdateFinalSummary?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    communicateUpdateCompletedSubtitle: msg.communicateUpdateCompletedSubtitle?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    communicateUpdateStatesByParentToolCallId: Object.fromEntries(Array.from(msg.communicateUpdateStatesByParentToolCallId.entries()).map(([k2, v2]) => [k2, fromRedactedCommunicateUpdateTurnState(v2, purpose, opts)])),
    subagentRunsByParentToolCallId: Object.fromEntries(Array.from(msg.subagentRunsByParentToolCallId.entries()).map(([k2, v2]) => [k2, fromRedactedSubagentRunState(v2, purpose, opts)])),
    conversationStartedTimestampMs: msg.conversationStartedTimestampMs,
    conversationStartedTimeZone: msg.conversationStartedTimeZone,
    subagentStateRefs: Object.fromEntries(Array.from(msg.subagentStateRefs.entries()).map(([k2, v2]) => [k2, v2])),
    goalState: msg.goalState !== void 0 ? fromRedactedGoalState(msg.goalState, purpose, opts) : void 0,
    isRootProjectConversation: msg.isRootProjectConversation,
    completedAskQuestionToolCallIds: msg.completedAskQuestionToolCallIds,
    durableSkillBlocks: msg.durableSkillBlocks.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    durableCustomModeId: msg.durableCustomModeId?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    messageCountAtLastCompaction: msg.messageCountAtLastCompaction,
    recentUserMessageIds: msg.recentUserMessageIds,
    recentUserMessageIdsOlderTurnCount: msg.recentUserMessageIdsOlderTurnCount,
    turnTelemetry: msg.turnTelemetry !== void 0 ? fromRedactedTurnTelemetryState(msg.turnTelemetry, purpose, opts) : void 0,
    mentionedAgentIds: msg.mentionedAgentIds
  });
}
function toRedactedTextDeltaUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    isServerNotice: msg.isServerNotice
  };
}
function fromRedactedTextDeltaUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TextDeltaUpdate({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    isServerNotice: msg.isServerNotice
  });
}
function toRedactedRoutedModelUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    displayName: msg.displayName
  };
}
function fromRedactedRoutedModelUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new RoutedModelUpdate({
    displayName: msg.displayName
  });
}
function toRedactedToolCallStartedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    callId: msg.callId,
    toolCall: msg.toolCall !== void 0 ? toRedactedToolCall(msg.toolCall, privacyMode) : void 0,
    modelCallId: msg.modelCallId
  };
}
function fromRedactedToolCallStartedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ToolCallStartedUpdate({
    callId: msg.callId,
    toolCall: msg.toolCall !== void 0 ? fromRedactedToolCall(msg.toolCall, purpose, opts) : void 0,
    modelCallId: msg.modelCallId
  });
}
function toRedactedToolCallCompletedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    callId: msg.callId,
    toolCall: msg.toolCall !== void 0 ? toRedactedToolCall(msg.toolCall, privacyMode) : void 0,
    modelCallId: msg.modelCallId
  };
}
function fromRedactedToolCallCompletedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ToolCallCompletedUpdate({
    callId: msg.callId,
    toolCall: msg.toolCall !== void 0 ? fromRedactedToolCall(msg.toolCall, purpose, opts) : void 0,
    modelCallId: msg.modelCallId
  });
}
function toRedactedToolCallDeltaUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    callId: msg.callId,
    toolCallDelta: msg.toolCallDelta !== void 0 ? toRedactedToolCallDelta(msg.toolCallDelta, privacyMode) : void 0,
    modelCallId: msg.modelCallId
  };
}
function fromRedactedToolCallDeltaUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ToolCallDeltaUpdate({
    callId: msg.callId,
    toolCallDelta: msg.toolCallDelta !== void 0 ? fromRedactedToolCallDelta(msg.toolCallDelta, purpose, opts) : void 0,
    modelCallId: msg.modelCallId
  });
}
function toRedactedPartialToolCallUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    callId: msg.callId,
    toolCall: msg.toolCall !== void 0 ? toRedactedToolCall(msg.toolCall, privacyMode) : void 0,
    argsTextDelta: createRedactedString(msg.argsTextDelta, DataClassification.CODE, "args_text_delta", privacyMode),
    modelCallId: msg.modelCallId
  };
}
function fromRedactedPartialToolCallUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PartialToolCallUpdate({
    callId: msg.callId,
    toolCall: msg.toolCall !== void 0 ? fromRedactedToolCall(msg.toolCall, purpose, opts) : void 0,
    argsTextDelta: msg.argsTextDelta.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    modelCallId: msg.modelCallId
  });
}
function toRedactedThinkingDeltaUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    thinkingStyle: msg.thinkingStyle
  };
}
function fromRedactedThinkingDeltaUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ThinkingDeltaUpdate({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    thinkingStyle: msg.thinkingStyle
  });
}
function toRedactedThinkingCompletedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    thinkingDurationMs: msg.thinkingDurationMs
  };
}
function fromRedactedThinkingCompletedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new ThinkingCompletedUpdate({
    thinkingDurationMs: msg.thinkingDurationMs
  });
}
function toRedactedTokenDeltaUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    tokens: msg.tokens
  };
}
function fromRedactedTokenDeltaUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new TokenDeltaUpdate({
    tokens: msg.tokens
  });
}
function toRedactedSummaryUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    summary: createRedactedString(msg.summary, DataClassification.CODE, "summary", privacyMode)
  };
}
function fromRedactedSummaryUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SummaryUpdate({
    summary: msg.summary.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSummaryStartedUpdate(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}
function fromRedactedSummaryStartedUpdate(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SummaryStartedUpdate({});
}