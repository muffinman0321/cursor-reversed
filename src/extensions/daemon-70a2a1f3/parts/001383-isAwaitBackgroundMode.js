function isAwaitBackgroundMode(args) {
  const isAwaitSentinel = Boolean(args.resumeAgentId && !hasSubagentPrompt(args.prompt) && args.readonly === true && args.runInBackground !== true);
  if (!isAwaitSentinel) {
    return false;
  }
  const parentConversationId = args.parentConversationId ?? "";
  if (parentConversationId.trim().length === 0) {
    throw new Error(`Missing parentConversationId for subagent await/status check (subagentId: ${args.resumeAgentId})`);
  }
  return true;
}
async function awaitBackgroundRun(runs, agentId, ctx) {
  const entry = runs.getTrackedBackgroundRun(agentId);
  if (!entry) {
    if (runs.isBackgroundRunBusy(agentId)) {
      return awaitBusyLifecycleRun(runs, agentId, ctx);
    }
    if (runs.isHostedTaskRunClaimed?.(agentId) === true) {
      return {
        status: "error",
        error: RUNNING_SUBAGENT_FOLLOWUP_ERROR
      };
    }
    return {
      status: "error",
      error: `No background subagent found for id: ${agentId}`
    };
  }
  return awaitBackgroundEntry(entry, ctx.signal);
}
async function awaitBusyLifecycleRun(runs, agentId, ctx) {
  while (runs.isBackgroundRunBusy(agentId)) {
    if (ctx.signal.aborted) {
      return {
        status: "error",
        error: AWAIT_TIMEOUT_ERROR_MESSAGE
      };
    }
    const entry = runs.getTrackedBackgroundRun(agentId);
    if (entry) {
      return awaitBackgroundEntry(entry, ctx.signal);
    }
    await onceAborted(ctx.withDetached().withTimeout(50).signal);
  }
  return {
    status: "completed",
    toolCallCount: 0
  };
}
function onceAborted(signal) {
  return new Promise(resolve31 => {
    if (signal.aborted) {
      resolve31();
      return;
    }
    signal.addEventListener("abort", () => resolve31(), {
      once: true
    });
  });
}
async function awaitBackgroundEntry(entry, signal) {
  if (signal.aborted) {
    return {
      status: "error",
      error: AWAIT_TIMEOUT_ERROR_MESSAGE
    };
  }
  const timeoutResult = {
    status: "error",
    error: AWAIT_TIMEOUT_ERROR_MESSAGE
  };
  return new Promise(resolve31 => {
    const onAbort = () => {
      resolve31(timeoutResult);
    };
    signal.addEventListener("abort", onAbort, {
      once: true
    });
    void entry.promise.then(resolve31).finally(() => signal.removeEventListener("abort", onAbort));
  });
}
async function awaitBackgroundRunBounded(runs, ctx, args) {
  const agentId = args.agentId;
  const entry = runs.getTrackedBackgroundRun(agentId);
  if (entry === void 0) {
    if (runs.isBackgroundRunBusy(agentId)) {
      return stillRunningAwaitResult(agentId);
    }
    if (runs.isHostedTaskRunClaimed?.(agentId) === true) {
      return stillRunningAwaitResult(agentId);
    }
    return new SubagentAwaitResult({
      result: {
        case: "notFound",
        value: new SubagentAwaitNotFound({
          agentId
        })
      }
    });
  }
  const outcome = await raceBackgroundEntry(entry, args.timeoutMs, ctx);
  if (outcome === void 0) {
    return stillRunningAwaitResult(agentId, entry.transcriptPath);
  }
  switch (outcome.status) {
    case "completed":
      return new SubagentAwaitResult({
        result: {
          case: "complete",
          value: new SubagentAwaitComplete({
            agentId,
            toolCallCount: outcome.toolCallCount ?? 0,
            transcriptPath: entry.transcriptPath,
            ...(outcome.finalMessage === void 0 ? {} : {
              finalMessage: outcome.finalMessage
            })
          })
        }
      });
    case "background":
      return stillRunningAwaitResult(agentId, entry.transcriptPath);
    case "aborted":
    case "error":
      return new SubagentAwaitResult({
        result: {
          case: "error",
          value: new SubagentAwaitError({
            agentId,
            error: outcome.error ?? "Subagent was aborted"
          })
        }
      });
    default:
      {
        const _exhaustive = outcome;
        return _exhaustive;
      }
  }
}
function createSubagentAwaitExecutor(runs) {
  return {
    async execute(ctx, args) {
      return awaitBackgroundRunBounded(runs, ctx, args);
    }
  };
}
function stillRunningAwaitResult(agentId, transcriptPath) {
  return new SubagentAwaitResult({
    result: {
      case: "stillRunning",
      value: new SubagentAwaitStillRunning({
        agentId,
        transcriptPath
      })
    }
  });
}
function raceBackgroundEntry(entry, timeoutMs, ctx) {
  if (ctx.signal.aborted) {
    return Promise.resolve(void 0);
  }
  const [windowCtx, cancelWindow] = ctx.withTimeoutAndCancel(Math.max(0, timeoutMs));
  return new Promise(resolve31 => {
    const onAbort = () => {
      resolve31(void 0);
    };
    windowCtx.signal.addEventListener("abort", onAbort, {
      once: true
    });
    void entry.promise.then(resolve31).finally(() => {
      windowCtx.signal.removeEventListener("abort", onAbort);
      cancelWindow();
    });
  });
}
var AWAIT_TIMEOUT_ERROR_MESSAGE;
var init_subagent_background_await = __esm({
  "../agent-host/dist/engine/subagent-background-await.js"() {
    "use strict";

    init_dist8();
    init_subagent_exec_pb();
    AWAIT_TIMEOUT_ERROR_MESSAGE = "Await timed out while task is still running";
  }
});
function activeLocalSubagentStoreMounters() {
  const existing = Reflect.get(globalThis, ACTIVE_LOCAL_SUBAGENT_STORE_MOUNTERS);
  if (existing instanceof Set) {
    return existing;
  }
  const mounters = new Set();
  Reflect.set(globalThis, ACTIVE_LOCAL_SUBAGENT_STORE_MOUNTERS, mounters);
  return mounters;
}
function getActiveLocalSubagentStoreMounter() {
  return activeLocalSubagentStoreMounters().values().next().value;
}
var ACTIVE_LOCAL_SUBAGENT_STORE_MOUNTERS;
var init_local_subagent = __esm({
  "../agent-store/sync/dist/local-subagent.js"() {
    "use strict";

    ACTIVE_LOCAL_SUBAGENT_STORE_MOUNTERS = Symbol.for("anysphere.agent-store-sync.local-subagent-store-mounters.v1");
  }
});
var MAX_VERIFIED_DURABLE_REPLAY_CHILD_IDS, DurableSubagentInvocationCoordinator;
var init_durable_subagent_invocation = __esm({
  "../agent-host/dist/engine/durable-subagent-invocation.js"() {
    "use strict";

    init_agent_pb();
    MAX_VERIFIED_DURABLE_REPLAY_CHILD_IDS = 100;
    DurableSubagentInvocationCoordinator = class {
      constructor(options2) {
        this.options = options2;
        this.replayByToolCallId = new Map();
        this.executionByToolCallId = new Map();
        this.verifiedReplayChildIds = new Set();
      }
      clearReplayForExplicitContinuation(args) {
        if (args.resumeAgentId || args.forkAgentId) {
          this.replayByToolCallId.delete(args.toolCallId.trim());
        }
      }
      async findIndexedReplayChild(args, skipLookup) {
        const findExistingChildSessionId = this.options.findExistingChildSessionId;
        const parentToolCallId = this.freshToolCallId(args);
        if (findExistingChildSessionId === void 0 || skipLookup || parentToolCallId === void 0) {
          return void 0;
        }
        const childSessionId = (await findExistingChildSessionId({
          parentToolCallId
        }))?.trim();
        return childSessionId !== void 0 && this.options.isValidChildSessionId(childSessionId) ? childSessionId : void 0;
      }
      rememberVerifiedReplayChild(childSessionId) {
        if (!this.verifiedReplayChildIds.has(childSessionId) && this.verifiedReplayChildIds.size >= MAX_VERIFIED_DURABLE_REPLAY_CHILD_IDS) {
          const oldest = this.verifiedReplayChildIds.values().next().value;
          if (oldest !== void 0) {
            this.verifiedReplayChildIds.delete(oldest);
          }
        }
        this.verifiedReplayChildIds.add(childSessionId);
      }
      takeVerifiedReplayChild(childSessionId) {
        return this.verifiedReplayChildIds.delete(childSessionId);
      }
      async claim({
        args,
        proposedChildSessionId,
        indexedChildSessionId
      }) {
        const store = this.options.store;
        const parentToolCallId = this.freshToolCallId(args);
        if (!this.options.enabled || store === void 0 || parentToolCallId === void 0) {
          return void 0;
        }
        const claim = await store.claim({
          parentSessionId: this.options.parentSessionId,
          rootSessionId: this.rootSessionId(),
          parentToolCallId,
          proposedChildSessionId: indexedChildSessionId ?? proposedChildSessionId
        });
        if (!this.options.isValidChildSessionId(claim.invocation.childSessionId)) {
          throw new Error(`Durable Task invocation has invalid child session id: ${claim.invocation.childSessionId}`);
        }
        let replayResumeAgentId;
        if (claim.kind === "existing") {
          replayResumeAgentId = claim.invocation.childSessionId;
        } else if (indexedChildSessionId !== void 0 && indexedChildSessionId === claim.invocation.childSessionId) {
          replayResumeAgentId = indexedChildSessionId;
        }
        if (replayResumeAgentId !== void 0) {
          this.replayByToolCallId.set(parentToolCallId, claim.invocation);
          return {
            replayResumeAgentId
          };
        }
        return {
          claimedChildSessionId: claim.invocation.childSessionId
        };
      }
      completedOutcome({
        parentToolCallId,
        childSessionId
      }) {
        const replay2 = this.replayByToolCallId.get(parentToolCallId.trim());
        if (replay2?.kind !== "completed" || replay2.childSessionId !== childSessionId) {
          return void 0;
        }
        return replay2.outcome;
      }
      runOnce(args, execute) {
        const parentToolCallId = this.freshToolCallId(args);
        if (!this.options.enabled || this.options.store === void 0 || parentToolCallId === void 0) {
          return execute();
        }
        const existing = this.executionByToolCallId.get(parentToolCallId);
        if (existing !== void 0) {
          return existing;
        }
        const execution = execute();
        this.executionByToolCallId.set(parentToolCallId, execution);
        const cleanup = () => {
          if (this.executionByToolCallId.get(parentToolCallId) === execution) {
            this.executionByToolCallId.delete(parentToolCallId);
          }
        };
        void execution.then(cleanup, cleanup);
        return execution;
      }
      async shouldResumeCheckpoint(args, childSessionId, state) {
        const parentToolCallId = args.toolCallId.trim();
        const replay2 = this.replayByToolCallId.get(parentToolCallId);
        const shouldResume = replay2?.kind === "checkpointed" || replay2?.kind === "started" && state.toBinary().length > 0;
        if (!shouldResume) {
          return false;
        }
        this.replayByToolCallId.delete(parentToolCallId);
        if (replay2?.kind === "started") {
          await this.markCheckpointed(args, childSessionId);
        }
        return true;
      }
      async createConversationAction(args, childSessionId, state, mode) {
        if (await this.shouldResumeCheckpoint(args, childSessionId, state)) {
          return new ConversationAction({
            action: {
              case: "resumeAction",
              value: new ResumeAction()
            }
          });
        }
        return new ConversationAction({
          action: {
            case: "userMessageAction",
            value: new UserMessageAction({
              userMessage: new UserMessage({
                text: args.prompt,
                mode,
                ...(args.selectedContext === void 0 ? {} : {
                  selectedContext: args.selectedContext
                })
              })
            })
          }
        });
      }
      async markCheckpointed(args, childSessionId) {
        const key = this.key(args, childSessionId);
        if (key !== void 0) {
          await this.options.store?.markCheckpointed(key);
        }
      }
      async markCompleted(args, childSessionId, outcome) {
        if (outcome.status !== "completed" && outcome.status !== "background") {
          return;
        }
        const key = this.key(args, childSessionId);
        if (key !== void 0) {
          await this.options.store?.markCompleted({
            ...key,
            outcome
          });
        }
      }
      key(args, childSessionId) {
        const parentToolCallId = this.freshToolCallId(args);
        if (this.options.store === void 0 || parentToolCallId === void 0) {
          return void 0;
        }
        return {
          parentSessionId: this.options.parentSessionId,
          rootSessionId: this.rootSessionId(),
          parentToolCallId,
          childSessionId
        };
      }
      freshToolCallId(args) {
        const parentToolCallId = args.toolCallId.trim();
        if (args.resumeAgentId || args.forkAgentId || !parentToolCallId) {
          return void 0;
        }
        return parentToolCallId;
      }
      rootSessionId() {
        return this.options.getRootSessionId?.() ?? this.options.rootSessionId;
      }
    };
  }
});
function completionFinalMessage(outcome) {
  if (outcome.status === "completed") {
    return outcome.finalMessage ?? "";
  }
  if (outcome.status === "error") {
    return outcome.error;
  }
  return "Subagent was aborted by the user";
}
var SubagentChildCompletionLedger;
var init_subagent_child_completions = __esm({
  "../agent-host/dist/engine/subagent-child-completions.js"() {
    "use strict";

    SubagentChildCompletionLedger = class {
      constructor(options2) {
        this.options = options2;
        this.childParentIds = new Map();
        this.parentChildIds = new Map();
        this.queuedChildCompletions = new Map();
        this.childCompletionWaiters = new Map();
        this.pendingCleanups = new Set();
      }
      registerParentChildLink(agentId, parentConversationId) {
        const parentId = parentConversationId?.trim();
        if (!parentId || parentId === agentId) {
          return;
        }
        if (!this.options.isTrackedSpawner(parentId)) {
          return;
        }
        const previousParentId = this.childParentIds.get(agentId);
        if (previousParentId === parentId) {
          return;
        }
        if (previousParentId) {
          this.parentChildIds.get(previousParentId)?.delete(agentId);
          if ((this.parentChildIds.get(previousParentId)?.size ?? 0) === 0) {
            this.parentChildIds.delete(previousParentId);
          }
        }
        this.childParentIds.set(agentId, parentId);
        const childIds = this.parentChildIds.get(parentId) ?? new Set();
        childIds.add(agentId);
        this.parentChildIds.set(parentId, childIds);
      }
      removeParentChildLink(agentId) {
        const parentId = this.childParentIds.get(agentId);
        if (!parentId) {
          return;
        }
        this.childParentIds.delete(agentId);
        const childIds = this.parentChildIds.get(parentId);
        childIds?.delete(agentId);
        if ((childIds?.size ?? 0) === 0) {
          this.parentChildIds.delete(parentId);
        }
      }
      enqueueChildCompletion(agentId, outcome) {
        const parentId = this.childParentIds.get(agentId);
        if (!parentId) {
          return false;
        }
        const queue = this.queuedChildCompletions.get(parentId) ?? [];
        queue.push({
          agentId,
          success: outcome.status === "completed",
          finalMessage: completionFinalMessage(outcome)
        });
        this.queuedChildCompletions.set(parentId, queue);
        this.removeParentChildLink(agentId);
        const waiters = this.childCompletionWaiters.get(parentId);
        if (waiters !== void 0) {
          this.childCompletionWaiters.delete(parentId);
          for (const notifyWaiter of waiters) {
            notifyWaiter();
          }
        }
        return true;
      }
      releaseLinkedChild(agentId) {
        const parentId = this.childParentIds.get(agentId);
        this.removeParentChildLink(agentId);
        if (parentId === void 0) {
          return;
        }
        const waiters = this.childCompletionWaiters.get(parentId);
        if (waiters === void 0) {
          return;
        }
        this.childCompletionWaiters.delete(parentId);
        for (const notifyWaiter of waiters) {
          notifyWaiter();
        }
      }
      async collectAvailableChildCompletions(parentId, signal) {
        for (;;) {
          const queued = this.drainChildCompletions(parentId);
          if (queued.length > 0) {
            return queued;
          }
          if (!this.hasPendingChildSubagents(parentId)) {
            return [];
          }
          await this.waitForChildCompletion(parentId, signal);
        }
      }
      deferCleanup(agentId) {
        this.pendingCleanups.add(agentId);
      }
      hasDeferredCleanup(agentId) {
        return this.pendingCleanups.has(agentId);
      }
      cleanupChildCompletionState(agentId) {
        this.pendingCleanups.delete(agentId);
        const childIds = this.parentChildIds.get(agentId);
        if (childIds !== void 0) {
          for (const childId of childIds) {
            this.childParentIds.delete(childId);
          }
        }
        this.removeParentChildLink(agentId);
        this.parentChildIds.delete(agentId);
        this.queuedChildCompletions.delete(agentId);
        this.childCompletionWaiters.delete(agentId);
      }
      hasPendingChildSubagents(parentId) {
        return (this.parentChildIds.get(parentId)?.size ?? 0) > 0;
      }
      drainChildCompletions(parentId) {
        const queued = this.queuedChildCompletions.get(parentId) ?? [];
        this.queuedChildCompletions.delete(parentId);
        return queued;
      }
      async waitForChildCompletion(parentId, signal) {
        if (signal.aborted) {
          throw new Error("aborted");
        }
        await new Promise((resolve31, reject2) => {
          const waiters = this.childCompletionWaiters.get(parentId) ?? new Set();
          const notifyWaiter = () => {
            cleanup();
            resolve31();
          };
          const onAbort = () => {
            cleanup();
            reject2(new Error("aborted"));
          };
          const cleanup = () => {
            waiters.delete(notifyWaiter);
            if (waiters.size === 0) {
              this.childCompletionWaiters.delete(parentId);
            }
            signal.removeEventListener("abort", onAbort);
          };
          waiters.add(notifyWaiter);
          this.childCompletionWaiters.set(parentId, waiters);
          signal.addEventListener("abort", onAbort, {
            once: true
          });
        });
      }
    };
  }
});
async function executeSubagentWithContinuation(ctx, agentId, args, config2, runner) {
  const hostedCollect = config2.collectBackgroundChildren ? runner.hostedCollectControl : void 0;
  hostedCollect?.enableCollect();
  try {
    const maxLoops = config2.maxLoops > 0 ? config2.maxLoops : Number.POSITIVE_INFINITY;
    let lastOutcome = await runContinuationLoop(ctx, agentId, args, config2, maxLoops, runner);
    if (!config2.collectBackgroundChildren || lastOutcome.status !== "completed") {
      return lastOutcome;
    }
    const maxWakeupRounds = 500;
    for (let wakeupRound = 0; wakeupRound < maxWakeupRounds; wakeupRound++) {
      if (ctx.signal.aborted) {
        return {
          status: "aborted",
          error: "Subagent was aborted"
        };
      }
      let childCompletions;
      try {
        childCompletions = await (hostedCollect ?? runner).collectAvailableChildCompletions(ctx.signal);
      } catch {
        return {
          status: "aborted",
          error: "Subagent was aborted"
        };
      }
      if (childCompletions.length === 0) {
        return lastOutcome;
      }
      const wakeupMessage = buildChildrenCompletedMessage([...childCompletions], config2.childrenCompletedMessageTemplate);
      lastOutcome = await runContinuationLoop(ctx, agentId, new SubagentArgs({
        ...args,
        prompt: wakeupMessage,
        resumeAgentId: agentId,
        runInBackground: false
      }), config2, maxLoops, runner);
      if (lastOutcome.status !== "completed") {
        return lastOutcome;
      }
    }
    return lastOutcome;
  } finally {
    hostedCollect?.cleanup();
  }
}
async function runContinuationLoop(ctx, agentId, args, config2, maxLoops, runner) {
  let idleIterations = 0;
  let pendingEscapeToken;
  let lastOutcome;
  for (let loopCount = 0; loopCount < maxLoops; loopCount++) {
    if (ctx.signal.aborted) {
      return {
        status: "aborted",
        error: "Subagent was aborted"
      };
    }
    const loopArgs = loopCount === 0 ? new SubagentArgs({
      ...args,
      runInBackground: false
    }) : new SubagentArgs({
      ...args,
      prompt: computeContinuationNudge(config2, idleIterations, pendingEscapeToken),
      resumeAgentId: agentId,
      runInBackground: false
    });
    lastOutcome = await runner.runTurn(ctx, loopArgs);
    if (lastOutcome.status !== "completed") {
      return lastOutcome;
    }
    const toolCallCount3 = lastOutcome.toolCallCount ?? 0;
    const finalMessage = lastOutcome.finalMessage ?? "";
    if (pendingEscapeToken !== void 0 && finalMessage.includes(pendingEscapeToken)) {
      return lastOutcome;
    }
    if (toolCallCount3 > 0) {
      idleIterations = 0;
      pendingEscapeToken = void 0;
      continue;
    }
    idleIterations += 1;
    pendingEscapeToken = idleIterations >= config2.idleThreshold ? `DONE_${(0, import_node_crypto53.randomUUID)().replace(/-/g, "").slice(0, 8)}` : void 0;
  }
  return lastOutcome ?? {
    status: "error",
    error: "Subagent continuation exited unexpectedly"
  };
}
function computeContinuationNudge(config2, idleIterations, pendingEscapeToken) {
  if (idleIterations >= config2.idleThreshold && pendingEscapeToken !== void 0) {
    return config2.escapeMessageTemplate.replace("{idle_count}", String(idleIterations)).replace("{escape_token}", pendingEscapeToken);
  }
  return config2.nudgeMessage;
}
var import_node_crypto53;
var init_subagent_continuation = __esm({
  "../agent-host/dist/engine/subagent-continuation.js"() {
    "use strict";

    import_node_crypto53 = require("node:crypto");
    init_subagent_exec_pb();
    init_subagent_run_contract();
  }
});
var AgentHostNoActiveParentTurnError;
var init_interaction_errors = __esm({
  "../agent-host/dist/session-core/interaction-errors.js"() {
    "use strict";

    AgentHostNoActiveParentTurnError = class extends Error {
      constructor(sessionId) {
        super(`Agent host bubbled interaction has no active parent turn: ${sessionId}`);
        this.name = "AgentHostNoActiveParentTurnError";
      }
    };
  }
});
function resolveSubagentInteractionPolicy(policy) {
  if (policy === void 0 || policy === SubagentInteractionPolicy.UNSPECIFIED) {
    return SubagentInteractionPolicy.AUTO_REJECT;
  }
  return policy;
}
function buildChildSessionOptions(policy) {
  if (policy === void 0) {
    return void 0;
  }
  return {
    interactionPolicy: resolveSubagentInteractionPolicy(policy)
  };
}
function buildSubagentAutoRejectResponse(query, reason = SUBAGENT_INTERACTION_NOT_AVAILABLE_REASON) {
  const response = createFailClosedInteractionResponse(query, reason);
  if (response === void 0) {
    throw new Error(`Unhandled interaction query type for subagent auto-reject: ${String(query.query.case)}`);
  }
  return response;
}
function resolveSubagentInteractionRoute(query) {
  const queryCase = query.query.case;
  if (queryCase === void 0) {
    return "auto-reject";
  }
  return SUBAGENT_INTERACTION_ROUTE_BY_QUERY_CASE[queryCase] ?? "auto-reject";
}
function buildSubagentSwitchModeUnsupportedReason(targetModeId) {
  return `Mode '${targetModeId}' is not supported for subagent mode switches`;
}
function evaluateSubagentSwitchModeQuery(ctx, query, correlation) {
  if (query.query.case !== "switchModeRequestQuery") {
    throw new Error(`Expected switchModeRequestQuery, got ${String(query.query.case)}`);
  }
  const targetModeId = query.query.value.args?.targetModeId?.trim() ?? "";
  const logFields = {
    childSessionId: correlation.childSessionId,
    parentToolCallId: correlation.parentToolCallId,
    targetModeId
  };
  if (!LOOP_EXECUTABLE_MODE_IDS.has(targetModeId)) {
    logger132.info(ctx, "Subagent switch-mode target is not loop-executable; rejecting", logFields);
    return Responses.switchModeRejected(query.id, buildSubagentSwitchModeUnsupportedReason(targetModeId));
  }
  logger132.info(ctx, "Subagent switch-mode host-approved", logFields);
  return Responses.switchModeApproved(query.id);
}
async function enforceSubagentInteractionPolicy(ctx, args) {
  const policy = resolveSubagentInteractionPolicy(args.policy);
  const route = resolveSubagentInteractionRoute(args.query);
  const rejectLogged = message => {
    logger132.info(ctx, message, {
      childSessionId: args.correlation.childSessionId,
      parentToolCallId: args.correlation.parentToolCallId,
      queryCase: args.query.query.case
    });
    return buildSubagentAutoRejectResponse(args.query);
  };
  switch (policy) {
    case SubagentInteractionPolicy.BUBBLE_TO_PARENT:
      if (route === "host-execute") {
        return evaluateSubagentSwitchModeQuery(ctx, args.query, args.correlation);
      }
      if (route !== "bubble-to-parent") {
        return rejectLogged("Subagent interaction query kind does not bubble to parent; auto-rejecting");
      }
      return bubbleQueryToParentOrFallback(ctx, args);
    case SubagentInteractionPolicy.SURFACE_TO_USER:
      if (route === "host-execute") {
        return evaluateSubagentSwitchModeQuery(ctx, args.query, args.correlation);
      }
      if (route === "bubble-to-parent") {
        return bubbleQueryToParentOrFallback(ctx, args);
      }
      if (route === "surface-to-user") {
        if (args.surfaceToUser === void 0) {
          return rejectLogged("SURFACE_TO_USER has no child interaction surface; auto-rejecting");
        }
        return args.surfaceToUser(ctx, args.query, args.correlation);
      }
      return rejectLogged("Subagent interaction query kind does not surface to user; auto-rejecting");
    case SubagentInteractionPolicy.AUTO_REJECT:
    case SubagentInteractionPolicy.UNSPECIFIED:
      return buildSubagentAutoRejectResponse(args.query);
    default:
      {
        const _exhaustive = policy;
        return _exhaustive;
      }
  }
}
async function routeSubagentHostQuestion(ctx, args) {
  return bubbleToParentOrFallback(ctx, {
    ...args,
    kind: args.question.case,
    reject: reason => rejectHostQuestion(args.question, reason)
  });
}
function bubbleQueryToParentOrFallback(ctx, args) {
  return bubbleToParentOrFallback(ctx, {
    ...args,
    question: args.query,
    kind: args.query.query.case,
    reject: reason => buildSubagentAutoRejectResponse(args.query, reason)
  });
}
async function bubbleToParentOrFallback(ctx, args) {
  const {
    question,
    correlation
  } = args;
  const parentIdle = args.parentHasActiveTurn?.() === false;
  if (!parentIdle) {
    try {
      return await args.bubbleToParent(ctx, question, correlation);
    } catch (error3) {
      if (!(error3 instanceof AgentHostNoActiveParentTurnError)) {
        throw error3;
      }
    }
  }
  if (args.surfaceToUser !== void 0) {
    logger132.info(ctx, "Parent has no active turn; surfacing bubbled subagent interaction on the child channel", {
      childSessionId: correlation.childSessionId,
      parentToolCallId: correlation.parentToolCallId,
      queryCase: args.kind
    });
    return args.surfaceToUser(ctx, question, correlation);
  }
  logger132.info(ctx, "Parent has no active turn and the child has no interaction surface; auto-rejecting bubbled subagent interaction", {
    childSessionId: correlation.childSessionId,
    parentToolCallId: correlation.parentToolCallId,
    queryCase: args.kind
  });
  return args.reject(SUBAGENT_PARENT_TURN_NOT_RUNNING_REASON);
}
function createBubbleToParentBridge(parentListener) {
  return async (ctx, query, correlation) => {
    if (parentListener.queryFromChild !== void 0) {
      return parentListener.queryFromChild(ctx, query, correlation);
    }
    return parentListener.query(ctx, query);
  };
}
var logger132, SUBAGENT_INTERACTION_NOT_AVAILABLE_REASON, SUBAGENT_PARENT_TURN_NOT_RUNNING_REASON, SUBAGENT_INTERACTION_ROUTE_BY_QUERY_CASE, LOOP_EXECUTABLE_MODE_IDS;
var init_subagent_interaction_policy = __esm({
  "../agent-host/dist/session-core/subagent-interaction-policy.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_agent_host_pb();
    init_interaction_errors();
    init_interaction_registry();
    logger132 = createLogger("agent-host:subagent-interaction-policy");
    SUBAGENT_INTERACTION_NOT_AVAILABLE_REASON = "Interaction not available to subagent";
    SUBAGENT_PARENT_TURN_NOT_RUNNING_REASON = "Parent turn is not running, so the subagent's approval could not be shown";
    SUBAGENT_INTERACTION_ROUTE_BY_QUERY_CASE = {
      webSearchRequestQuery: "bubble-to-parent",
      webFetchRequestQuery: "bubble-to-parent",
      askQuestionInteractionQuery: "surface-to-user",
      createPlanRequestQuery: "surface-to-user",
      mcpAuthRequestQuery: "surface-to-user",
      connectScmRequestQuery: "surface-to-user",
      switchModeRequestQuery: "host-execute",
      setupVmEnvironmentArgs: "auto-reject",
      prManagementRequestQuery: "auto-reject",
      generateImageRequestQuery: "auto-reject",
      replaceEnvArgs: "auto-reject"
    };
    LOOP_EXECUTABLE_MODE_IDS = new Set(["agent", "chat", "plan", "debug", "triage", "multitask"]);
  }
});
function resolveLiveRootSessionId(options2) {
  return options2.getRootSessionId?.() ?? options2.rootSessionId ?? options2.parentConversationId;
}
function argsWithLearnedRoot(args, options2) {
  const liveRoot = resolveLiveRootSessionId(options2);
  const stamped = args.rootParentConversationId?.trim() ?? "";
  const parent = args.parentConversationId?.trim() ?? "";
  if (stamped === liveRoot || stamped.length > 0 && stamped !== parent && stamped !== options2.parentConversationId) {
    return args;
  }
  const next = args.clone();
  next.rootParentConversationId = liveRoot;
  return next;
}
var init_subagent_learned_root = __esm({
  "../agent-host/dist/engine/subagent-learned-root.js"() {
    "use strict";
  }
});
function isSubagentSpawnCancellation(error3, signal) {
  return signal.aborted || error3 instanceof Error && (error3.name === "AbortError" || error3.name === "CancellationError");
}
var logger133, LocalSubagentStoreMountTracker;
var init_subagent_store_mounts = __esm({
  "../agent-host/dist/engine/subagent-store-mounts.js"() {
    "use strict";

    init_dist();
    logger133 = createLogger("agent-host:subagent-store-mounts");
    LocalSubagentStoreMountTracker = class {
      constructor(options2) {
        this.options = options2;
        this.activeRunsByChildId = new Map();
        this.applyByChildId = new Map();
        this.mountedChildIds = new Set();
      }
      async applyForRun(ctx, agentId, args) {
        const activeRuns = this.activeRunsByChildId.get(agentId) ?? 0;
        this.activeRunsByChildId.set(agentId, activeRuns + 1);
        if (activeRuns > 0) {
          return (await this.applyByChildId.get(agentId)) ?? "unavailable";
        }
        const mounter = this.options.resolveMounter();
        if (mounter === void 0) {
          return "unavailable";
        }
        const apply = (async () => {
          try {
            await mounter.applySubagentStoreMounts({
              signal: ctx.signal,
              parentStoreId: this.options.resolveParentStoreId(agentId, args),
              childStoreId: agentId
            });
            this.mountedChildIds.add(agentId);
            return "ok";
          } catch (error3) {
            logger133.warn(ctx, "Subagent store-mount apply failed", {
              error: String(error3)
            });
            return isSubagentSpawnCancellation(error3, ctx.signal) ? "aborted" : "error";
          }
        })();
        this.applyByChildId.set(agentId, apply);
        try {
          return await apply;
        } finally {
          this.applyByChildId.delete(agentId);
        }
      }
      async clearAfterRun(ctx, agentId) {
        const activeRuns = this.activeRunsByChildId.get(agentId) ?? 0;
        if (activeRuns > 1) {
          this.activeRunsByChildId.set(agentId, activeRuns - 1);
          return;
        }
        this.activeRunsByChildId.delete(agentId);
        if (!this.mountedChildIds.delete(agentId)) {
          return;
        }
        const mounter = this.options.resolveMounter();
        if (mounter === void 0) {
          return;
        }
        try {
          await mounter.clearSubagentStoreMounts({
            childStoreId: agentId
          });
        } catch (error3) {
          logger133.warn(ctx, "Subagent store-mount clear failed", {
            error: String(error3)
          });
        }
      }
    };
  }
});
function localSubagentSpawnMode(args) {
  if (args.resumeAgentId) {
    return "resume";
  }
  return args.forkAgentId ? "fork" : "create";
}
function spawnOutcomeFromError(error3, signal) {
  return isSubagentSpawnCancellation(error3, signal) ? "aborted" : "error";
}
function spawnOutcomeFromExecution(outcome) {
  return outcome.status === "aborted" || outcome.status === "error" ? outcome.status : "ok";
}
function clampSubagentSpawnDurationMs(durationMs2) {
  return Number.isFinite(durationMs2) ? Math.round(Math.min(durationMs2, MAX_SPAWN_DURATION_MS)) : 0;
}
var import_node_perf_hooks4, LOCAL_SUBAGENT_SPAWN_MS_STAT, MAX_SPAWN_DURATION_MS, logger134, HostLocalSubagentSpawnMetrics;