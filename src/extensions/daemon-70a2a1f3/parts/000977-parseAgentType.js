function parseAgentType(agentType) {
  switch (agentType) {
    case AgentType.IDE:
    case AgentType.CLI:
    case AgentType.BACKGROUND:
    case AgentType.BUGBOT:
      return agentType;
    case void 0:
      return void 0;
    default:
      return void 0;
  }
}
function toTrackedGitRepoBranches(gitRepos) {
  return gitRepos.map(repo => ({
    repoPath: repo.path,
    branchName: repo.branchName
  }));
}
function collectTrackedGitBranchChanges(previousRepos, currentRepos) {
  if (previousRepos.length === 0 || currentRepos.length === 0) {
    return [];
  }
  const previousByPath = new Map(previousRepos.map(repo => [repo.repoPath, repo.branchName]));
  const changes = [];
  for (const currentRepo of currentRepos) {
    const previousBranchName = previousByPath.get(currentRepo.repoPath);
    if (previousBranchName === void 0) {
      continue;
    }
    if (previousBranchName === currentRepo.branchName) {
      continue;
    }
    changes.push({
      repoPath: currentRepo.repoPath,
      from: previousBranchName,
      to: currentRepo.branchName
    });
  }
  return changes;
}
function buildLegacyTrackedGitRepoBranchReminder(changes) {
  if (changes.length === 0) {
    return "";
  }
  const changedLines = changes.map(c => `${c.repoPath} changed from ${c.from} to ${c.to}.`);
  return `<system_reminder>
The active branch changed since the last turn:
${changedLines.join("\n")}
Assume these branch changes were intentional and use the new branch state as the current working context.
</system_reminder>`;
}
function buildTrackedGitRepoBranchReminder(previousRepos, currentGitRepos, enhancedBranchChangeReminder) {
  const currentTracked = toTrackedGitRepoBranches(currentGitRepos);
  const changes = collectTrackedGitBranchChanges(previousRepos, currentTracked);
  if (changes.length === 0) {
    return "";
  }
  if (!enhancedBranchChangeReminder) {
    return buildLegacyTrackedGitRepoBranchReminder(changes);
  }
  const repoByPath = new Map(currentGitRepos.map(r => [r.path, r]));
  const bodyLines = [];
  let anyAncestor = false;
  for (const c of changes) {
    let line = `${c.repoPath}: changed from "${c.from}" to "${c.to}".`;
    const repo = repoByPath.get(c.repoPath);
    if (repo?.previousBranchIsAncestor === true) {
      line += " The previous branch is an ancestor of the current HEAD.";
      anyAncestor = true;
    }
    bodyLines.push(line);
  }
  const footer = anyAncestor ? "Prior edits should be present on the current branch." : "Use the current branch as the working context.";
  return `<system_reminder>
The active git branch changed since the last turn:
${bodyLines.join("\n")}
${footer}
</system_reminder>`;
}
function extractWorkspaceUris(_ctx, requestContext) {
  const workspacePaths = requestContext.env?.workspacePaths ?? [];
  const uris = [];
  for (const workspacePath of workspacePaths) {
    if (typeof workspacePath !== "string") {
      continue;
    }
    const trimmedPath = workspacePath.trim();
    if (trimmedPath.length === 0) {
      continue;
    }
    if (trimmedPath.includes("://")) {
      uris.push(trimmedPath);
      continue;
    }
    try {
      uris.push((0, import_node_url7.pathToFileURL)(trimmedPath).toString());
    } catch {}
  }
  const sortedUris = uris.slice().sort((a, b2) => a.localeCompare(b2));
  return sortedUris.map(uri => createRedactedString(uri, DataClassification.PATH, "workspaceUri", PrivacyMode.UNSPECIFIED));
}
function isSendMessageStep(step) {
  return step.message.case === "toolCall" && step.message.value.tool.case === "sendMessageToolCall";
}
function isAppSecretsRequestStep(step) {
  if (step.message.case !== "toolCall" || step.message.value.tool.case !== "mcpToolCall") {
    return false;
  }
  const args = step.message.value.tool.value.args;
  return args?.providerIdentifier === APP_SECRETS_REQUEST_MCP_SERVER_ID && args.toolName === APP_SECRETS_REQUEST_MCP_TOOL_NAME;
}
function ensureUserMessageTiming(message) {
  const timestampMs = message.startedAtMs !== void 0 && message.startedAtMs > BigInt(0) ? message.startedAtMs : message.completedAtMs !== void 0 && message.completedAtMs > BigInt(0) ? message.completedAtMs : BigInt(Date.now());
  message.startedAtMs = timestampMs;
  message.completedAtMs = timestampMs;
  return timestampMs;
}
function computeSubagentTracking(subagentStates) {
  let lastUsedSubagentId;
  let maxTimestamp = BigInt(0);
  const typeMaxTimestamps = new Map();
  for (const [subagentId, state] of subagentStates) {
    const timestamp2 = state.lastUsedTimestampMs;
    const subagentType = state.subagentType;
    if (timestamp2 > maxTimestamp) {
      maxTimestamp = timestamp2;
      lastUsedSubagentId = subagentId;
    }
    if (subagentType) {
      const typeName = getSubagentTypeName(subagentType);
      const existing = typeMaxTimestamps.get(typeName);
      if (!existing || timestamp2 > existing.timestamp) {
        typeMaxTimestamps.set(typeName, {
          id: subagentId,
          timestamp: timestamp2
        });
      }
    }
  }
  const lastSubagentByType = new Map();
  for (const [typeName, {
    id
  }] of typeMaxTimestamps) {
    lastSubagentByType.set(typeName, id);
  }
  return {
    lastUsedSubagentId,
    lastSubagentByType
  };
}
function buildRecentlyAddedPluginReminder(plugin) {
  if (!plugin || !plugin.displayName) {
    return "";
  }
  const caps = [];
  if (plugin.skills.length) {
    caps.push(`Skills:
${plugin.skills.map(s3 => `  - ${s3.name}${s3.description ? `: ${s3.description}` : ""}`).join("\n")}`);
  }
  if (plugin.subagents.length) {
    caps.push(`Subagents:
${plugin.subagents.map(s3 => `  - ${s3.name}${s3.description ? `: ${s3.description}` : ""}`).join("\n")}`);
  }
  if (plugin.hooks.length) {
    caps.push(`Hooks:
${plugin.hooks.map(h => `  - ${h.name}${h.description ? `: ${h.description}` : ""}`).join("\n")}`);
  }
  if (plugin.rules.length) {
    caps.push(`Rules:
${plugin.rules.map(r => `  - ${r.name}${r.description ? `: ${r.description}` : ""}`).join("\n")}`);
  }
  if (plugin.commands.length) {
    caps.push(`Commands:
${plugin.commands.map(c => `  - ${c.name}${c.description ? `: ${c.description}` : ""}`).join("\n")}`);
  }
  if (plugin.mcpServers.length) {
    caps.push(`MCP Servers:
${plugin.mcpServers.map(s3 => `  - ${s3}`).join("\n")}`);
  }
  let prompt = `The user just installed the "${plugin.displayName}" plugin`;
  if (plugin.description) {
    prompt += ` (${plugin.description})`;
  }
  if (caps.length) {
    prompt += ` with the following capabilities:

${caps.join("\n\n")}`;
  }
  prompt += `

Provide them with an overview of what is contained in the plugin. Keep in mind that:
- Commands can be invoked with \`/\`
- Skills and subagents can be invoked directly with \`/\` or will be used by the agent automatically
- Rules and hooks will be applied automatically`;
  if (plugin.mcpServers.length) {
    prompt += `
- MCP servers likely require authentication. After providing an overview of the plugin, check the STATUS.md file in the server's folder to see if it needs authentication, and follow the instructions in the file to authenticate.`;
  }
  prompt += `

Do NOT do any other searches over file system contents, search the web, etc. and do not think for too long. Just give the user an overview of the plugin they installed.`;
  return `<system_reminder>
${prompt}
</system_reminder>`;
}
var import_node_url7, __addDisposableResource58, __disposeResources58, __classPrivateFieldGet2, _ConversationStateHandle_instances, _ConversationStateHandle_suppressesMultitask, _ConversationStateHandle_createAgentTurn, _logger3, textDecoder2, MODEL_SWITCH_REMINDER, NO_SIMULATED_MESSAGE_FIELDS, DYNAMIC_TOOL_OFFLOAD_REMINDER_MIN_GROWTH, PREVIOUS_RECORDED_DYNAMIC_TOOL_COUNT_SCAN_LIMIT, SERIALIZE_MESSAGE_SLOW_THRESHOLD_MS, stateSnapshotDuration, snapshotJoinWaitDuration, overlapSavedDuration, dynamicToolsOffloadReminderInjected, userMessageBlobDuration, previousRecordedDynamicToolCountScanTurns, conversationStateRestoreDurationMs, conversationStateRestoreRootPromptMessageCount, conversationStateRestoreTurnReferenceCount, conversationStateRestoreFileStatePathCount, conversationStateRestoreTotalBytes, conversationStateRestorePhaseMs, conversationStateRestoreBlobFetchConcurrency, conversationStateComputeRootPromptMode, askQuestionStepSettlement, ASK_QUESTION_SETTLEMENT_MAX_TURNS, ASK_QUESTION_SETTLEMENT_MAX_STEP_READS, LARGE_RESTORE_TOTAL_BYTES, LARGE_RESTORE_IMAGE_BYTES, SLOW_RESTORE_DURATION_MS, RESTORE_BLOB_FETCH_CONCURRENCY, MENTIONED_AGENT_IDS_LIMIT, serializedMessageCache, coreToRedactedMap, serializedSubagentStateCache, ShellConversationTurnHandle, AgentConversationTurnHandle, ConversationStateHandle;