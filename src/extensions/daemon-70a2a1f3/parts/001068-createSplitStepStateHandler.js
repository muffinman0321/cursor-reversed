function createSplitStepStateHandler(stateHandler, turn) {
  const stateOps = [];
  const splitStateHandler = new Proxy(stateHandler, {
    get(target, property, receiver) {
      if (property === "setActiveBranchName") {
        return branchName => {
          stateOps.push({
            type: "setActiveBranchName",
            branchName
          });
          return target.setActiveBranchName(branchName);
        };
      }
      if (property === "persistSubagentState") {
        return (ctx, subagentId, subagentType, state) => {
          stateOps.push({
            type: "persistSubagentState",
            subagentId,
            subagentType,
            state
          });
          return target.persistSubagentState(ctx, subagentId, subagentType, state);
        };
      }
      if (property === "setPlan") {
        return plan => {
          stateOps.push({
            type: "setPlan",
            plan: plan === void 0 ? void 0 : fromRedactedConversationPlan(plan, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
          });
          return target.setPlan(plan);
        };
      }
      if (property === "setMode") {
        return mode => {
          stateOps.push({
            type: "setMode",
            mode
          });
          return target.setMode(mode);
        };
      }
      if (property === "setTodos") {
        return todos => {
          stateOps.push({
            type: "setTodos",
            todos: todos.map(todo => fromRedactedTodoItem(todo, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED))
          });
          return target.setTodos(todos);
        };
      }
      if (property === "upsertPlanEntry") {
        return entry => {
          stateOps.push({
            type: "upsertPlanEntry",
            entry
          });
          return target.upsertPlanEntry(entry);
        };
      }
      if (property === "setGoalState") {
        return goalState => {
          stateOps.push({
            type: "setGoalState",
            goalState
          });
          return target.setGoalState(goalState);
        };
      }
      if (property === "appendCommunicateUpdateHistoryEntry") {
        return entry => {
          stateOps.push({
            type: "appendCommunicateUpdateHistoryEntry",
            entry
          });
          return target.appendCommunicateUpdateHistoryEntry(entry);
        };
      }
      if (property === "recordReadPath") {
        return path57 => {
          stateOps.push({
            type: "recordReadPath",
            path: path57.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
          });
          return target.recordReadPath(path57);
        };
      }
      if (property === "markAskQuestionCompleted") {
        return originalToolCallId => {
          stateOps.push({
            type: "markAskQuestionCompleted",
            originalToolCallId
          });
          return target.markAskQuestionCompleted(originalToolCallId);
        };
      }
      const value = Reflect.get(target, property, receiver);
      return typeof value === "function" ? value.bind(target) : value;
    }
  });
  const splitToolCallRecorder = {
    recordToolCall(toolCall, toolCallId) {
      stateOps.push({
        type: "recordToolCall",
        toolCall: fromRedactedToolCall(toolCall, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED),
        toolCallId
      });
    },
    async recordPendingToolCall(ctx, toolCall, toolCallId) {
      await turn.upsertToolCall(ctx, toolCall, toolCallId);
    },
    async upsertToolCall(_ctx, toolCall, toolCallId) {
      stateOps.push({
        type: "recordToolCall",
        toolCall: fromRedactedToolCall(toolCall, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED),
        toolCallId
      });
    }
  };
  return {
    stateHandler: splitStateHandler,
    toolCallRecorder: splitToolCallRecorder,
    stateOps
  };
}
async function applyConversationStateOp(ctx, stateHandler, toolCallRecorder, stateOp) {
  switch (stateOp.type) {
    case "setActiveBranchName":
      stateHandler.setActiveBranchName(stateOp.branchName);
      break;
    case "persistSubagentState":
      await stateHandler.ensureSubagentStatesLoaded(ctx);
      stateHandler.persistSubagentState(ctx, stateOp.subagentId, stateOp.subagentType, stateOp.state);
      break;
    case "setPlan":
      stateHandler.setPlan(stateOp.plan === void 0 ? void 0 : toRedactedConversationPlan(stateOp.plan, stateHandler.getPrivacyMode()));
      break;
    case "setMode":
      stateHandler.setMode(stateOp.mode);
      break;
    case "setTodos":
      stateHandler.setTodos(stateOp.todos.map(todo => toRedactedTodoItem(todo, stateHandler.getPrivacyMode())));
      break;
    case "upsertPlanEntry":
      stateHandler.upsertPlanEntry(stateOp.entry);
      break;
    case "setGoalState":
      stateHandler.setGoalState(stateOp.goalState);
      break;
    case "appendCommunicateUpdateHistoryEntry":
      stateHandler.appendCommunicateUpdateHistoryEntry(stateOp.entry);
      break;
    case "recordToolCall":
      if ((stateOp.toolCall.tool.case === "askQuestionToolCall" || stateOp.toolCall.tool.case === "mcpAuthToolCall") && stateOp.toolCallId !== void 0 && toolCallRecorder.upsertToolCall !== void 0) {
        await toolCallRecorder.upsertToolCall(ctx, toRedactedToolCall(stateOp.toolCall, stateHandler.getPrivacyMode()), stateOp.toolCallId);
      } else {
        toolCallRecorder.recordToolCall(toRedactedToolCall(stateOp.toolCall, stateHandler.getPrivacyMode()), stateOp.toolCallId);
      }
      break;
    case "recordReadPath":
      stateHandler.recordReadPath(safeString(stateOp.path));
      break;
    case "markAskQuestionCompleted":
      if (typeof stateHandler.markAskQuestionCompleted === "function") {
        stateHandler.markAskQuestionCompleted(stateOp.originalToolCallId);
      }
      break;
    default:
      {
        const exhaustiveCheck = stateOp;
        throw new Error(`Unhandled conversation state op: ${exhaustiveCheck}`);
      }
  }
}
function incrementProviderDecodeRetryOutcome(ctx, outcome) {
  providerDecodeRetryOutcome.increment(ctx, 1, {
    outcome
  });
}
function willRetryProviderDecodeError(error3, maxOutputTokenRetryDebug) {
  return maxOutputTokenRetryDebug !== void 0 && maxOutputTokenRetryDebug.didRetryAfterProviderDecodeError !== true && (maxOutputTokenRetryDebug.retryLoopIteration ?? 0) < MAX_RETRY_ITERATIONS - 1 && isProviderDecodeError(error3) && failedBeforeAnyToolExecution(error3);
}
function stepModelCallContext(ctx, maxOutputTokenRetryDebug) {
  return maxOutputTokenRetryDebug?.didRetryAfterProviderDecodeError === true ? ctx.with(constrainedDecodingRetryKey, true) : ctx;
}
function incrementLoopRetryOutcome(ctx, outcome, loopKind, loopedAgainAction) {
  loopRetryOutcome.increment(ctx, 1, {
    outcome,
    loop_kind: loopKind ?? "unknown",
    looped_again_action: loopedAgainAction
  });
}
function observeLoopedAgain(policy, onLoopedAgain) {
  return {
    ...policy,
    responseAction: "observe",
    reporting: {
      kind: "privacy_safe",
      onDetection: observation => {
        const {
          loopKind
        } = observation;
        if (observation.candidateMitigation === "single_message_retry" && isSingleMessageLoopKind(loopKind)) {
          onLoopedAgain({
            ...observation,
            loopKind
          });
        }
        policy.reporting?.onDetection(observation);
      },
      onMitigation: policy.reporting?.onMitigation
    }
  };
}
function sendToAgentTargetNamesSender(agentId, sender) {
  const target = agentId.trim();
  return target === sender.id || sender.kind === MessageSender_Kind.MAIN_BOT && target === MAIN_BOT_AGENT_TOKEN;
}
function classifyTurnError(error3) {
  if (error3 instanceof RetryableToolOrchestrationError || error3 instanceof DeferredInteractionResponseError || isAgentStreamStartTimeoutRecoveryTurnError(error3)) {
    return "tool";
  }
  if (error3 instanceof ConnectError || error3 instanceof StepRetriesExhaustedError || error3 instanceof EmptyResponseRetryError || error3 instanceof OutputTokensLimitExceededError || error3 instanceof InputTokenLimitError) {
    return "backend";
  }
  return "loop";
}
function hasEmptyAssistantText(messages) {
  for (const msg of messages) {
    if (msg.role !== "assistant") continue;
    if (typeof msg.content === "string") {
      if (msg.content.trim().length > 0) return false;
    } else {
      for (const part of msg.content) {
        if (part.type === "text" && (part.text?.trim().length ?? 0) > 0) {
          return false;
        }
      }
    }
  }
  return true;
}
function hasStreamedAssistantOutput(messages) {
  if (!hasEmptyAssistantText(messages)) return true;
  return messages.some(message => message.role === "assistant" && Array.isArray(message.content) && message.content.some(part => part.type === "reasoning" && part.text.trim().length > 0));
}
function countImagePartsInMessages(messages) {
  const countImagesInValue = value => {
    if (Array.isArray(value)) {
      let total2 = 0;
      for (const item of value) {
        total2 += countImagesInValue(item);
      }
      return total2;
    }
    if (typeof value !== "object" || value === null) {
      return 0;
    }
    let total = 0;
    if ("type" in value && typeof value.type === "string" && (value.type === "image" || value.type === "image_url" || value.type === "input_image")) {
      total += 1;
    }
    if ("content" in value) {
      total += countImagesInValue(value.content);
    }
    if ("experimental_content" in value) {
      total += countImagesInValue(value.experimental_content);
    }
    return total;
  };
  let imageCount = 0;
  for (const msg of messages) {
    imageCount += countImagesInValue(msg.content);
  }
  return imageCount;
}
var import_node_crypto31, __addDisposableResource62, __disposeResources62, logger73, singleMessageLoopRetry, singleMessageLoopKeep, DEFAULT_CLI_REFLECT_GENERAL_REMINDER_INTERVAL, DEFAULT_CLI_REFLECT_GENERAL_MAX_FOLLOW_UPS_PER_TURN, DEFAULT_CLI_REFLECT_GENERAL_REMINDER_TEXT, IMAGE_SUMMARIZATION_TRIGGER_COUNT, AGENT_RESPONSE_COMPARISON_TIMEOUT_MS, MAX_RESPONSE_COMPARISON_WARMUPS_PER_TURN, FINAL_ASSISTANT_MESSAGE_UX_STAT_NAMES, agentStepCount, agentStoreConflictBarrier, steerIdleSamplePreempted, steerIdleSamplePreemptedAfterMs, firstStepSetupDuration, agentTurnDuration, agentTurnResult, agentToolCallsPerTurn, finalAssistantMessageCharacters, finalAssistantMessageUxStatsMetric, unifiedHandlerNumberOfToolCalls, unfinishedTodosMetric, emptyResponseRetryClassification, projectSendMessageMissingAfterReminder, loopRetryOutcome, providerDecodeRetryOutcome, EMPTY_RESPONSE_CONTINUATION_MESSAGE, EmptyResponseRetryError, StepRetriesExhaustedError, MaxStepsReachedError2, MAX_RETRY_ITERATIONS, MAX_EMPTY_RESPONSE_RETRIES_PER_TURN, MAX_KEPT_LOOPED_AGAIN_REPLIES_PER_TURN, toolCallArgsOutputTokens, toolCallArgsCacheWriteTokens, toolCallResultInputTokens, toolCallResultCachedReadTokens, numberOfParallelToolCalls, numberOfParallelToolCallsWithAtLeastOneCall, AbstractUserMessageActionHandler;