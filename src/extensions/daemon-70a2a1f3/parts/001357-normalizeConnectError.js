function normalizeConnectError(error3) {
  const errorChain2 = [];
  const seen = new Set();
  let current = error3;
  while (current !== null && (typeof current === "object" || typeof current === "function") && !seen.has(current)) {
    errorChain2.push(current);
    seen.add(current);
    current = "cause" in current ? current.cause : void 0;
  }
  for (const candidate of errorChain2) {
    if (isConnectErrorLike(candidate)) {
      return new ConnectError(candidate.rawMessage, candidate.code, void 0, void 0, candidate);
    }
  }
  for (const candidate of errorChain2) {
    if (!(candidate instanceof Error)) {
      continue;
    }
    const match2 = /^\[([a-z_]+)\](?:\s+(.*))?$/.exec(candidate.message);
    if (match2 === null) {
      continue;
    }
    const code = codeFromString(match2[1] ?? "");
    if (code !== void 0) {
      return new ConnectError(match2[2] ?? "", code, void 0, void 0, candidate);
    }
  }
  return ConnectError.from(error3);
}
function isConnectErrorLike(error3) {
  if (error3 === null || typeof error3 !== "object") {
    return false;
  }
  const candidate = error3;
  return typeof candidate.code === "number" && candidate.code >= Code.Canceled && candidate.code <= Code.Unauthenticated && typeof candidate.rawMessage === "string";
}
var init_background_composer_rpc = __esm({
  "../agent-host/dist/network/background-composer-rpc.js"() {
    "use strict";

    init_esm3();
    init_protocol_connect();
  }
});
async function resolveCloudSubagentRepositoryBinding(args) {
  const collection = await collectWorkspaceGitRemotes(args.gitExecutor, args.workspacePaths, args.preferredRepos);
  if (!collection.everyWorkspaceResolved) {
    return {
      kind: "fallback",
      reason: "workspace_not_resolved"
    };
  }
  const repoKeys = new Set(collection.repositories.map(repository => repoIdentityKey(repository.repoUrl)));
  if (repoKeys.size !== 1) {
    return {
      kind: "fallback",
      reason: "repository_not_unique"
    };
  }
  const portsByTransportScheme = new Map();
  for (const repository of collection.repositories) {
    const port = portsByTransportScheme.get(repository.transportScheme);
    if (port === void 0) {
      portsByTransportScheme.set(repository.transportScheme, repository.transportPort);
    } else if (port !== repository.transportPort) {
      return {
        kind: "fallback",
        reason: "repository_not_unique"
      };
    }
  }
  const selectedRepository = pickPreferredTransport(collection.repositories, args.preferredRepos);
  if (selectedRepository === void 0) {
    return {
      kind: "fallback",
      reason: "repository_not_unique"
    };
  }
  const requestedBaseBranch = args.requestedBaseBranch?.trim();
  const baseBranch = requestedBaseBranch !== void 0 && requestedBaseBranch.length > 0 ? normalizeCloudBaseBranchName(requestedBaseBranch) : await resolveCurrentBranch(args.gitExecutor, collection.repositories.map(repository => repository.workspacePath));
  if (baseBranch === void 0) {
    return {
      kind: "fallback",
      reason: "branch_not_unique"
    };
  }
  return {
    kind: "resolved",
    binding: {
      repoUrl: selectedRepository.repoUrl,
      fullRepoUrl: selectedRepository.fullRepoUrl,
      baseBranch
    }
  };
}
function pickPreferredTransport(candidates, preferredRepos) {
  const preferred = preferredRepos === void 0 || preferredRepos.transportUrls.size === 0 ? void 0 : candidates.find(candidate => preferredRepos.transportUrls.has(candidate.fullRepoUrl));
  return preferred ?? candidates[0];
}
async function collectWorkspaceGitRemotes(gitExecutor, workspacePaths, preferredRepos) {
  const remotes = [];
  let everyWorkspaceResolved = workspacePaths.length > 0;
  for (const workspacePath of workspacePaths) {
    const result = await gitExecutor.exec(createContext(), workspacePath, ["config", "--get-regexp", "^remote\\..*\\.url$"], {
      caller: "cloudSubagentRepositoryResolver"
    }).catch(() => void 0);
    if (result?.exitCode !== 0) {
      everyWorkspaceResolved = false;
      continue;
    }
    const candidates = parseGitRemoteUrls(result.stdout).map(rawUrl => normalizeRepositoryGitRemote(rawUrl, workspacePath)).filter(candidate => candidate !== void 0);
    const lead = (preferredRepos === void 0 || preferredRepos.identityKeys.size === 0 ? void 0 : candidates.find(candidate => preferredRepos.identityKeys.has(repoIdentityKey(candidate.repoUrl)))) ?? candidates[0];
    if (lead === void 0) {
      everyWorkspaceResolved = false;
      continue;
    }
    const leadKey = repoIdentityKey(lead.repoUrl);
    const sameRepository = candidates.filter(candidate => repoIdentityKeysEqual(repoIdentityKey(candidate.repoUrl), leadKey));
    remotes.push(pickPreferredTransport(sameRepository, preferredRepos) ?? lead);
  }
  return {
    repositories: remotes,
    everyWorkspaceResolved
  };
}
function parseGitRemoteUrls(stdout) {
  const urls = [];
  for (const line of stdout.split("\n")) {
    const separator = line.search(/\s/);
    if (separator === -1) {
      continue;
    }
    const key = line.slice(0, separator);
    const url2 = line.slice(separator + 1).trim();
    if (key.startsWith("remote.") && key.endsWith(".url") && url2.length > 0) {
      urls.push(url2);
    }
  }
  return urls;
}
function normalizeRepositoryGitRemote(rawUrl, workspacePath) {
  const url2 = rewriteScpGitUrl(rawUrl);
  const scheme = url2.match(/^([a-z][a-z0-9+.-]*):\/\//i)?.[1]?.toLowerCase();
  if (scheme === void 0 || !["http", "https", "ssh", "git"].includes(scheme)) {
    return void 0;
  }
  const repoUrl = sanitizeRemoteUrl(url2);
  const fullRepoUrl = sanitizeRemoteUrlForHttpUrl(url2);
  if (repoUrl.length === 0 || fullRepoUrl.length === 0) {
    return void 0;
  }
  return {
    repoUrl,
    fullRepoUrl,
    workspacePath,
    transportScheme: transportSchemeOf({
      rawUrl,
      rewrittenUrl: url2,
      scheme
    }),
    transportPort: explicitTransportPort({
      url: url2,
      scheme
    })
  };
}
function transportSchemeOf(args) {
  if (args.rewrittenUrl !== args.rawUrl || args.scheme === "ssh") {
    return "ssh";
  }
  if (args.scheme === "http" || args.scheme === "https") {
    return args.scheme;
  }
  return "git";
}
function explicitTransportPort(args) {
  try {
    const port = new URL(args.url).port;
    return port === TRANSPORT_DEFAULT_PORTS[args.scheme] ? "" : port;
  } catch {
    return "";
  }
}
async function resolveCurrentBranch(gitExecutor, workspacePaths) {
  const branches = new Set();
  for (const workspacePath of new Set(workspacePaths)) {
    const result = await gitExecutor.exec(createContext(), workspacePath, ["branch", "--show-current"], {
      caller: "cloudSubagentRepositoryResolver"
    }).catch(() => void 0);
    const branch = result?.exitCode === 0 ? result.stdout.trim() || void 0 : void 0;
    if (branch === void 0) {
      return void 0;
    }
    branches.add(normalizeCloudBaseBranchName(branch));
  }
  return branches.size === 1 ? branches.values().next().value : void 0;
}
function normalizeCloudBaseBranchName(branchName) {
  let branch = branchName.trim();
  for (const prefix of ["refs/heads/", "heads/", "refs/remotes/", "remotes/"]) {
    if (branch.startsWith(prefix)) {
      branch = branch.slice(prefix.length);
      break;
    }
  }
  if (branch.startsWith("origin/")) {
    branch = branch.slice("origin/".length);
  }
  if (!isValidGitRef(branch)) {
    throw new Error(`Invalid cloud base branch: ${branchName}`);
  }
  return branch;
}
var TRANSPORT_DEFAULT_PORTS;
var init_repository_resolver = __esm({
  "../agent-host/dist/engine/cloud-subagent/repository-resolver.js"() {
    "use strict";

    init_dist2();
    init_dist();
    init_dist3();
    TRANSPORT_DEFAULT_PORTS = {
      ssh: "22",
      git: "9418"
    };
  }
});
function createNativeCloudSubagentRunnerForHost(options2) {
  return createNativeCloudSubagentRunner({
    creator: createNativeCloudSubagentCreator({
      ...options2,
      resolveCloudSubagentStorePreparer: getActiveCloudSubagentStorePreparer
    }),
    backend: options2.backend,
    logWarning: options2.nativeCloudSubagents.logWarning,
    logTrace: options2.nativeCloudSubagents.logTrace
  });
}
function createNativeCloudSubagentRunner(options2) {
  const remoteSessions = new Map();
  const verifyAndAdopt = async (ctx, bcId, args) => {
    const requestedParentId = args.parentConversationId?.trim();
    if (!requestedParentId) {
      throw new Error("Missing parent conversation id for cloud subagent resume.");
    }
    const knownSession = remoteSessions.get(bcId);
    if (knownSession !== void 0) {
      if (knownSession.parent.parentSessionId !== requestedParentId) {
        throw new Error("Cloud subagent parent mismatch for resume.");
      }
      traceCloudSubagent(options2.logTrace, "resume-ownership", {
        agentId: bcId,
        source: "in-memory"
      });
      return;
    }
    const persistedParent = await verifyCloudSubagentParent({
      ctx,
      backend: options2.backend,
      bcId,
      requestedParentId
    });
    remoteSessions.set(bcId, {
      kind: "remote-cloud",
      sessionId: bcId,
      parent: {
        parentSessionId: requestedParentId,
        parentToolCallId: persistedParent.parentToolCallId,
        rootSessionId: args.rootParentConversationId?.trim() || requestedParentId
      }
    });
    traceCloudSubagent(options2.logTrace, "resume-ownership", {
      agentId: bcId,
      source: "server-record"
    });
  };
  return {
    createOrResumeCloudSubagent: async (ctx, args) => {
      if (args.forkAgentId !== void 0) {
        throw new Error('environment: "cloud" does not support forkAgentId/resume="self" yet.');
      }
      if (args.continuationConfig !== void 0) {
        throw new Error('environment: "cloud" does not support continuation subagents yet.');
      }
      const resumeAgentId = args.resumeAgentId?.trim();
      if (resumeAgentId) {
        await verifyAndAdopt(ctx, resumeAgentId, args);
        return resumeAgentId;
      }
      const parentSessionId = args.parentConversationId?.trim();
      if (!parentSessionId) {
        throw new Error("Cloud subagent creation requires a parent conversation id.");
      }
      const agentId = await options2.creator.create(ctx, args);
      remoteSessions.set(agentId, {
        kind: "remote-cloud",
        sessionId: agentId,
        parent: {
          parentSessionId,
          parentToolCallId: args.toolCallId.trim(),
          rootSessionId: args.rootParentConversationId?.trim() || parentSessionId
        }
      });
      traceCloudSubagent(options2.logTrace, "create-fresh", {
        agentId,
        toolCallId: args.toolCallId,
        runInBackground: args.runInBackground
      });
      return agentId;
    },
    runCloudSubagent: async (ctx, agentId, args) => {
      const resumeAgentId = args.resumeAgentId?.trim();
      if (resumeAgentId && !remoteSessions.has(resumeAgentId)) {
        await verifyAndAdopt(ctx, resumeAgentId, args);
      }
      return runNativeCloudSubagentToTerminal({
        ctx,
        agentId,
        args,
        backend: options2.backend,
        logWarning: options2.logWarning,
        logTrace: options2.logTrace
      });
    },
    ownsCloudChildLifecycle: true
  };
}
function createNativeCloudSubagentCreator(options2) {
  return new NativeCloudSubagentCreatorImpl(options2);
}
function traceCloudSubagent(logTrace, event, details) {
  logTrace?.(`[native-cloud-subagent] ${event} ${JSON.stringify(details)}`);
}
async function runNativeCloudSubagentToTerminal(options2) {
  const watch = deriveNativeCloudSubagentWatch(options2);
  traceCloudSubagent(options2.logTrace, "watch-start", {
    agentId: options2.agentId,
    toolCallId: options2.args.toolCallId,
    watch: watch.kind,
    runInBackground: options2.args.runInBackground
  });
  try {
    const finalMessage = await waitForNativeCloudSubagentTurn(options2, watch);
    traceCloudSubagent(options2.logTrace, "watch-terminal", {
      agentId: options2.agentId,
      watch: watch.kind,
      outcome: "completed",
      hasSummary: finalMessage !== void 0
    });
    return {
      status: "completed",
      ...(finalMessage === void 0 ? {} : {
        finalMessage
      })
    };
  } catch (error3) {
    if (options2.ctx.signal.aborted) {
      try {
        const pauseCtx = createContext().withTimeout(1e4);
        await (await options2.backend.backgroundComposerClientProvider()).pauseBackgroundComposer(new PauseBackgroundComposerRequest({
          bcId: options2.agentId,
          source: BackgroundComposerSource.AS_SUBAGENT_FROM_LOCAL
        }), cloudRequestOptions(pauseCtx, (0, import_node_crypto52.randomUUID)()));
      } catch (pauseError) {
        options2.logWarning?.(`Failed to pause aborted native cloud subagent ${options2.agentId}: ${errorMessage(pauseError)}`);
      }
      traceCloudSubagent(options2.logTrace, "watch-terminal", {
        agentId: options2.agentId,
        watch: watch.kind,
        outcome: "aborted"
      });
      return {
        status: "aborted",
        error: "Cloud subagent was aborted"
      };
    }
    traceCloudSubagent(options2.logTrace, "watch-terminal", {
      agentId: options2.agentId,
      watch: watch.kind,
      outcome: "error",
      errorName: error3 instanceof Error ? error3.name : typeof error3
    });
    return {
      status: "error",
      error: errorMessage(error3)
    };
  }
}
function deriveNativeCloudSubagentWatch(options2) {
  const resumeAgentId = options2.args.resumeAgentId?.trim();
  if (!resumeAgentId) {
    return {
      kind: "initial",
      targetMessageId: options2.args.toolCallId
    };
  }
  if (options2.args.prompt.trim().length > 0) {
    const followupId = (0, import_node_crypto52.randomUUID)();
    const parentSessionId = options2.args.parentConversationId?.trim() ?? "";
    const maxMode = options2.backend.getParentEffectiveMaxMode(parentSessionId);
    return {
      kind: "followup",
      targetMessageId: followupId,
      submit: ctx => submitNativeCloudFollowup({
        ctx,
        agentId: options2.agentId,
        args: options2.args,
        followupId,
        maxMode,
        backend: options2.backend,
        logWarning: options2.logWarning,
        logTrace: options2.logTrace
      })
    };
  }
  return {
    kind: "await-idle"
  };
}
async function submitNativeCloudFollowup(options2) {
  const addFollowupRequestId = (0, import_node_crypto52.randomUUID)();
  traceCloudSubagent(options2.logTrace, "followup-submit", {
    agentId: options2.agentId,
    followupId: options2.followupId,
    interrupt: options2.args.interrupt === true,
    requestId: addFollowupRequestId
  });
  const resolvedModelParameters = await resolveEffectiveModelParameters({
    ctx: options2.ctx,
    backend: options2.backend,
    parentSessionId: options2.args.parentConversationId?.trim() ?? "",
    maxMode: options2.maxMode,
    args: options2.args,
    logWarning: options2.logWarning
  });
  const client = await options2.backend.backgroundComposerClientProvider();
  await client.addAsyncFollowupBackgroundComposer(new AddAsyncFollowupBackgroundComposerRequest({
    bcId: options2.agentId,
    synchronous: false,
    followupConversationAction: buildNativeCloudUserMessageAction({
      prompt: options2.args.prompt,
      messageId: options2.followupId,
      selectedContext: options2.args.selectedContext
    }),
    followupId: options2.followupId,
    followupSource: BackgroundComposerSource.AS_SUBAGENT_FROM_LOCAL,
    requestedModel: buildNativeCloudRequestedModel(options2.args, options2.maxMode, resolvedModelParameters)
  }), cloudRequestOptions(options2.ctx, addFollowupRequestId));
  if (options2.args.interrupt === true) {
    await client.submitPendingFollowupNow(new SubmitPendingFollowupNowRequest({
      bcId: options2.agentId,
      followupId: options2.followupId
    }), cloudRequestOptions(options2.ctx, (0, import_node_crypto52.randomUUID)()));
  }
}
async function waitForNativeCloudSubagentTurn(options2, watch) {
  let offsetKey;
  let sawTargetMessage = false;
  let sawTurnActivity = false;
  let submitted = false;
  let retryAttempt = 0;
  let summaryPendingAttempts = 0;
  let latestConversationState;
  let baselineTurnCount;
  let followupHadActiveTurnAtSubmit;
  let followupPrecedingTurnEnded = false;
  let followupTargetDurable = false;
  let pendingFollowupTurnEnded;
  const targetMessageId = watch.kind === "await-idle" ? void 0 : watch.targetMessageId;
  const noteOffsetProgress = nextOffsetKey => {
    if (nextOffsetKey.length === 0 || nextOffsetKey === offsetKey) {
      return;
    }
    offsetKey = nextOffsetKey;
    retryAttempt = 0;
  };
  const redeemDurableFollowup = async currentConversationState => {
    latestConversationState = currentConversationState ?? latestConversationState;
    baselineTurnCount ??= latestConversationState?.turns.length;
    if (watch.kind === "followup" && currentConversationState !== void 0 && (await conversationStateContainsTargetTurn({
      ctx: options2.ctx,
      agentId: options2.agentId,
      backend: options2.backend,
      conversationState: currentConversationState,
      minimumTurnIndex: Math.max(0, (baselineTurnCount ?? 1) - 1),
      targetMessageId: watch.targetMessageId
    }))) {
      followupTargetDurable = true;
      const redeemed = pendingFollowupTurnEnded;
      pendingFollowupTurnEnded = void 0;
      return redeemed;
    }
    return void 0;
  };
  while (true) {
    throwIfCancelled(options2.ctx);
    const [streamCtx, cancelStream] = options2.ctx.withCancel();
    let inactivityTimer;
    const resetInactivityTimer = () => {
      if (inactivityTimer !== void 0) {
        clearTimeout(inactivityTimer);
      }
      inactivityTimer = setTimeout(() => cancelStream(new Error("Cloud subagent stream became inactive")), CLOUD_TERMINAL_STREAM_INACTIVITY_MS);
    };
    try {
      resetInactivityTimer();
      const client = await options2.backend.backgroundComposerClientProvider();
      const requestId = (0, import_node_crypto52.randomUUID)();
      const stream3 = client.streamConversation(new StreamConversationRequest({
        bcId: options2.agentId,
        offsetKey,
        filterHeavyStepData: true,
        shouldSendPrefetchedBlobsFirst: false,
        prefetchOnlyLastStepPerTurn: true,
        maxBlobsAfterPrefetch: 0,
        allowStreamingWhenTerminalStatus: true,
        includeStreamHeartbeats: true,
        purpose: StreamConversationPurpose.LIVE
      }), cloudRequestOptions(streamCtx, requestId));
      for await (const response of stream3) {
        resetInactivityTimer();
        const message = response.message;
        if (watch.kind === "followup" && !submitted) {
          const statusAtSubmit = message.case === "initialState" ? message.value.workflowStatus : message.case === "workflowStatusWithOffset" ? message.value.workflowStatus : void 0;
          if (statusAtSubmit !== void 0) {
            const attachTerminal = inspectWorkflowStatus({
              status: statusAtSubmit,
              watchKind: watch.kind,
              sawTargetMessage,
              sawTurnActivity
            });
            if (attachTerminal?.kind === "error") {
              throw new CloudTerminalStateError(attachTerminal.message);
            }
            followupHadActiveTurnAtSubmit = isActiveWorkflowStatus(statusAtSubmit);
          }
          submitted = true;
          try {
            await watch.submit(options2.ctx);
          } catch (error3) {
            throw new CloudFollowupSubmitError(`Cloud subagent follow-up submit failed for ${options2.agentId}: ${errorMessage(error3)}`);
          }
        }
        let terminal;
        switch (message.case) {
          case "initialState":
            {
              terminal = await redeemDurableFollowup(message.value.cloudAgentState?.conversationState);
              if (isActiveWorkflowStatus(message.value.workflowStatus)) {
                sawTurnActivity = true;
              }
              const inspectedStatus = inspectWorkflowStatus({
                status: message.value.workflowStatus,
                watchKind: watch.kind,
                sawTargetMessage,
                sawTurnActivity
              });
              terminal ??= watch.kind === "followup" && inspectedStatus?.kind !== "error" ? void 0 : inspectedStatus;
              traceCloudSubagent(options2.logTrace, "workflow-status", {
                agentId: options2.agentId,
                status: message.value.workflowStatus,
                source: "initial-state"
              });
              break;
            }
          case "interactionUpdateWithOffset":
            {
              noteOffsetProgress(message.value.offsetKey);
              const update = message.value.interactionUpdate;
              if (update?.message.case === "userMessageAppended") {
                if (targetMessageId !== void 0 && update.message.value.userMessage?.messageId === targetMessageId) {
                  sawTargetMessage = true;
                }
              } else if (update?.message.case === "turnEnded") {
                if (watch.kind === "initial" && (sawTargetMessage || sawTurnActivity)) {
                  terminal = {
                    kind: "completed",
                    requireSummary: false
                  };
                } else if (watch.kind === "followup" && sawTargetMessage) {
                  const completed = {
                    kind: "completed",
                    requireSummary: false
                  };
                  if (followupTargetDurable) {
                    terminal = completed;
                  } else if (followupHadActiveTurnAtSubmit === true && !followupPrecedingTurnEnded) {
                    followupPrecedingTurnEnded = true;
                  } else {
                    pendingFollowupTurnEnded = completed;
                  }
                }
              }
              break;
            }
          case "workflowStatusWithOffset":
            {
              noteOffsetProgress(message.value.offsetKey);
              const status = message.value.workflowStatus;
              if (isActiveWorkflowStatus(status)) {
                sawTurnActivity = true;
              }
              const inspectedStatus = inspectWorkflowStatus({
                status,
                watchKind: watch.kind,
                sawTargetMessage,
                sawTurnActivity
              });
              terminal = watch.kind === "followup" && inspectedStatus?.kind === "completed" && !followupTargetDurable ? void 0 : inspectedStatus;
              traceCloudSubagent(options2.logTrace, "workflow-status", {
                agentId: options2.agentId,
                status,
                source: "stream-update"
              });
              break;
            }
          case "cloudAgentStateWithIdAndOffset":
            {
              noteOffsetProgress(message.value.offsetKey);
              terminal = await redeemDurableFollowup(message.value.cloudAgentState?.conversationState);
              break;
            }
        }
        if (terminal?.kind === "error") {
          throw new CloudTerminalStateError(terminal.message);
        }
        if (terminal?.kind === "completed") {
          if (watch.kind === "followup" && !followupTargetDurable) {
            continue;
          }
          const summary = await fetchTurnSummary(options2);
          if (terminal.requireSummary && !summary) {
            if (summaryPendingAttempts >= CLOUD_TERMINAL_SUMMARY_MAX_PENDING_ATTEMPTS) {
              throw new CloudSummaryUnavailableError(`Cloud subagent summary was unavailable after ${CLOUD_TERMINAL_SUMMARY_MAX_PENDING_ATTEMPTS} retries for ${options2.agentId}`);
            }
            summaryPendingAttempts += 1;
            throw new CloudSummaryPendingError(`Cloud subagent summary is not ready for ${options2.agentId}`);
          }
          return summary;
        }
      }
      throw new Error("Cloud subagent stream ended before the turn completed");
    } catch (error3) {
      throwIfCancelled(options2.ctx);
      if (!isRetryableCloudStreamError(error3)) {
        throw error3;
      }
      if (retryAttempt >= CLOUD_TERMINAL_STREAM_MAX_RETRIES_WITHOUT_PROGRESS) {
        throw new Error(`Native cloud subagent stream failed after ${CLOUD_TERMINAL_STREAM_MAX_RETRIES_WITHOUT_PROGRESS} retries without progress for ${options2.agentId}: ${errorMessage(error3)}`, {
          cause: error3
        });
      }
      const retryDelayMs = calculateBackoffDelay(retryAttempt, CLOUD_TERMINAL_STREAM_BASE_RETRY_MS, CLOUD_TERMINAL_STREAM_MAX_RETRY_MS);
      retryAttempt += 1;
      options2.logWarning?.(`Native cloud subagent stream disconnected for ${options2.agentId}; retrying in ${retryDelayMs}ms: ${errorMessage(error3)}`);
      await delayWithSignal(retryDelayMs, options2.ctx.signal);
    } finally {
      if (inactivityTimer !== void 0) {
        clearTimeout(inactivityTimer);
      }
      cancelStream();
    }
  }
}
async function conversationStateContainsTargetTurn(options2) {
  const turns = options2.conversationState?.turns;
  if (turns === void 0) {
    return false;
  }
  const client = await options2.backend.backgroundComposerClientProvider();
  for (let index = turns.length - 1; index >= options2.minimumTurnIndex; index -= 1) {
    const turnBlob = await fetchAgentKvBlob({
      client,
      ctx: options2.ctx,
      bcId: options2.agentId,
      blobId: turns[index]
    });
    if (turnBlob === void 0) {
      continue;
    }
    const turn = ConversationTurnStructure.fromBinary(turnBlob);
    if (turn.turn.case !== "agentConversationTurn") {
      continue;
    }
    const userMessageBlobId = turn.turn.value.userMessage;
    if (userMessageBlobId.length === 0) {
      continue;
    }
    const userMessageBlob = await fetchAgentKvBlob({
      client,
      ctx: options2.ctx,
      bcId: options2.agentId,
      blobId: userMessageBlobId
    });
    if (userMessageBlob === void 0) {
      continue;
    }
    if (UserMessage.fromBinary(userMessageBlob).messageId === options2.targetMessageId) {
      return true;
    }
  }
  return false;
}
async function fetchAgentKvBlob(options2) {
  const blob = await options2.client.getBlobForAgentKV(new GetBlobForAgentKVRequest({
    bcId: options2.bcId,
    blobId: new Uint8Array(options2.blobId)
  }), cloudRequestOptions(options2.ctx, (0, import_node_crypto52.randomUUID)()));
  if (blob.blobData.length === 0) {
    return void 0;
  }
  return blob.blobData;
}
function isActiveWorkflowStatus(status) {
  return status === CloudAgentWorkflowStatus.RUNNING || status === CloudAgentWorkflowStatus.WAITING_FOR_BACKGROUND_WORK;
}
function inspectWorkflowStatus(options2) {
  switch (options2.status) {
    case CloudAgentWorkflowStatus.IDLE:
    case CloudAgentWorkflowStatus.ARCHIVED:
      if (options2.watchKind === "followup") {
        return options2.sawTargetMessage ? {
          kind: "completed",
          requireSummary: false
        } : void 0;
      }
      if (options2.watchKind === "await-idle") {
        return {
          kind: "completed",
          requireSummary: false
        };
      }
      return {
        kind: "completed",
        requireSummary: !(options2.sawTargetMessage || options2.sawTurnActivity)
      };
    case CloudAgentWorkflowStatus.ERROR:
    case CloudAgentWorkflowStatus.EXPIRED:
      return {
        kind: "error",
        message: `Cloud subagent ended with workflow status ${options2.status}`
      };
    default:
      return void 0;
  }
}
async function fetchTurnSummary(options2) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const requestId = (0, import_node_crypto52.randomUUID)();
      const response = await (await options2.backend.backgroundComposerClientProvider()).getTurnSummaryBackgroundComposer(new GetTurnSummaryBackgroundComposerRequest({
        bcId: options2.agentId,
        sourceType: BackgroundComposerSource.AS_SUBAGENT_FROM_LOCAL
      }), cloudRequestOptions(options2.ctx, requestId));
      return response.summary.trim() || void 0;
    } catch (error3) {
      throwIfCancelled(options2.ctx);
      if (!isRetryableCloudStreamError(error3) || attempt === 2) {
        options2.logWarning?.(`Failed to hydrate native cloud subagent summary for ${options2.agentId}: ${errorMessage(error3)}`);
        return void 0;
      }
      await delayWithSignal(calculateBackoffDelay(attempt, CLOUD_TERMINAL_STREAM_BASE_RETRY_MS, CLOUD_TERMINAL_STREAM_MAX_RETRY_MS), options2.ctx.signal);
    }
  }
  return void 0;
}
async function verifyCloudSubagentParent(options2) {
  const requestId = (0, import_node_crypto52.randomUUID)();
  let response;
  try {
    response = await (await options2.backend.backgroundComposerClientProvider()).getBackgroundComposerInfo(new GetBackgroundComposerInfoRequest({
      bcId: options2.bcId,
      includeDiff: false,
      doNotThrowIfSetupNotFinished: true
    }), cloudRequestOptions(options2.ctx, requestId));
  } catch (error3) {
    throw new Error(`Cloud subagent ownership check failed: ${errorMessage(error3)} (cloud subagent ${options2.bcId}, server request ID ${requestId})`, {
      cause: error3
    });
  }
  const parent = response.composer?.composer?.cloudSubagentParent;
  if (parent?.parentAgentType !== CloudSubagentParentAgentType.LOCAL || parent.parentAgentId.trim() !== options2.requestedParentId) {
    throw new Error("Cloud subagent parent mismatch for resume.");
  }
  return {
    parentToolCallId: parent.parentToolCallId
  };
}
function isDefinitiveCloudStartRejection(error3) {
  return error3.code === Code.InvalidArgument || error3.code === Code.NotFound || error3.code === Code.PermissionDenied || error3.code === Code.FailedPrecondition || error3.code === Code.Unauthenticated || error3.code === Code.Unimplemented || error3.code === Code.ResourceExhausted;
}
function isRetryableCloudStreamError(error3) {
  if (error3 instanceof CloudSummaryPendingError) {
    return true;
  }
  if (error3 instanceof CloudTerminalStateError || error3 instanceof CloudFollowupSubmitError || error3 instanceof CloudSummaryUnavailableError) {
    return false;
  }
  const connectError = normalizeConnectError(error3);
  return connectError.code === Code.Canceled || connectError.code === Code.Unknown || connectError.code === Code.DeadlineExceeded || connectError.code === Code.NotFound || connectError.code === Code.ResourceExhausted || connectError.code === Code.Aborted || connectError.code === Code.Internal || connectError.code === Code.Unavailable || connectError.code === Code.DataLoss;
}
function delayWithSignal(ms2, signal) {
  if (signal.aborted) {
    return Promise.reject(signal.reason ?? new Error("Cloud subagent cancelled"));
  }
  return new Promise((resolve31, reject2) => {
    const timer2 = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve31();
    }, ms2);
    const onAbort = () => {
      clearTimeout(timer2);
      reject2(signal.reason ?? new Error("Cloud subagent cancelled"));
    };
    signal.addEventListener("abort", onAbort, {
      once: true
    });
    if (signal.aborted) {
      onAbort();
    }
  });
}
function buildNativeCloudUserMessageAction(options2) {
  return new ConversationAction({
    action: {
      case: "userMessageAction",
      value: new UserMessageAction({
        userMessage: new UserMessage({
          text: options2.prompt,
          messageId: options2.messageId,
          selectedContext: options2.selectedContext,
          mode: AgentMode.AGENT
        }),
        sendToInteractionListener: true
      })
    }
  });
}
async function resolveEffectiveModelParameters(options2) {
  if (options2.args.modelParameters.length > 0) {
    return options2.args.modelParameters;
  }
  const resolveSavedModelParameters = options2.backend.resolveSavedModelParameters;
  if (resolveSavedModelParameters === void 0) {
    return void 0;
  }
  try {
    const saved = await resolveSavedModelParameters({
      ctx: options2.ctx,
      parentSessionId: options2.parentSessionId,
      rootSessionId: options2.args.rootParentConversationId?.trim() || options2.parentSessionId,
      modelId: options2.args.modelId,
      ...(options2.maxMode === void 0 ? {} : {
        maxMode: options2.maxMode
      })
    });
    return saved?.map(parameter => ({
      id: parameter.id,
      value: parameter.value
    }));
  } catch (error3) {
    options2.logWarning?.(`Saved model parameter lookup degraded to the bare model id for ${options2.args.modelId}: ${errorMessage(error3)}`);
    return void 0;
  }
}
function buildNativeCloudRequestedModel(args, maxMode, resolvedParameters) {
  return new RequestedModel({
    modelId: args.modelId,
    ...(maxMode === void 0 ? {} : {
      maxMode
    }),
    parameters: (resolvedParameters ?? args.modelParameters).map(parameter => new RequestedModel_ModelParameterValue({
      id: parameter.id,
      value: parameter.value
    }))
  });
}
function describeCloudRepositoryPreflightFailure(reason) {
  switch (reason) {
    case "workspace_not_resolved":
      return 'environment: "cloud" requires every workspace folder to be a git repository with a supported remote.';
    case "repository_not_unique":
      return 'environment: "cloud" requires exactly one known git remote for the parent workspace.';
    case "branch_not_unique":
      return 'environment: "cloud" requires a base branch; no cloud_base_branch was provided and the current branch could not be determined.';
  }
}
async function prepareCloudSubagentStores(options2) {
  if (options2.preparer === void 0) {
    return [];
  }
  try {
    throwIfCancelled(options2.ctx);
    const preparedStoreIds = await options2.preparer.prepareCloudSubagentStores({
      signal: options2.ctx.signal,
      parentStoreId: options2.parentStoreId,
      additionalStoreIds: options2.additionalStoreIds
    });
    throwIfCancelled(options2.ctx);
    return dedupeStoreIds(preparedStoreIds);
  } catch (error3) {
    if (options2.ctx.signal.aborted) {
      throw error3;
    }
    options2.logWarning?.("Cloud subagent store preparation degraded to none.");
    return [];
  }
}
function dedupeStoreIds(storeIds) {
  return [...new Set(storeIds.map(id => id.trim()).filter(Boolean))];
}
function deriveLocalTaskSubagentComposerBcId(params) {
  return `bc-${uuidV5(`local-task:${params.parentConversationId}:${params.parentToolCallId}`, SUBAGENT_COMPOSER_BCID_NAMESPACE)}`;
}
function uuidV5(name17, namespace) {
  const namespaceBytes = Buffer.from(namespace.replaceAll("-", ""), "hex");
  const digest = (0, import_node_crypto52.createHash)("sha1").update(namespaceBytes).update(name17, "utf8").digest();
  const bytes = Buffer.from(digest.subarray(0, 16));
  bytes[6] = bytes[6] & 15 | 80;
  bytes[8] = bytes[8] & 63 | 128;
  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
function throwIfCancelled(ctx) {
  if (ctx.signal.aborted) {
    throw ctx.signal.reason ?? new Error("Cloud subagent creation cancelled");
  }
}
function waitForCaller(promise, ctx) {
  if (ctx.signal.aborted) {
    return Promise.reject(ctx.signal.reason ?? new Error("Cloud subagent creation cancelled"));
  }
  return new Promise((resolve31, reject2) => {
    const onAbort = () => {
      reject2(ctx.signal.reason ?? new Error("Cloud subagent creation cancelled"));
    };
    ctx.signal.addEventListener("abort", onAbort, {
      once: true
    });
    void promise.then(resolve31, reject2).finally(() => {
      ctx.signal.removeEventListener("abort", onAbort);
    });
  });
}
var import_node_crypto52, AGENT_HOST_CLOUD_CREATE_OUTCOME_UNKNOWN_ERROR_NAME, CLOUD_TERMINAL_STREAM_BASE_RETRY_MS, CLOUD_TERMINAL_STREAM_MAX_RETRY_MS, CLOUD_TERMINAL_STREAM_MAX_RETRIES_WITHOUT_PROGRESS, CLOUD_TERMINAL_SUMMARY_MAX_PENDING_ATTEMPTS, CLOUD_TERMINAL_STREAM_INACTIVITY_MS, CLOUD_ENVIRONMENT_REPO_PREFERENCE_TTL_MS, CLOUD_ENVIRONMENT_LIST_TIMEOUT_MS, CloudTerminalStateError, CloudFollowupSubmitError, CloudSummaryPendingError, CloudSummaryUnavailableError, NativeCloudSubagentCreatorImpl, CloudCreateOutcomeUnknownError;