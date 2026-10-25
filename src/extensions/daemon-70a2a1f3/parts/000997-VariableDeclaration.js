var FileOperationLockManager;
var init_file_operation_lock_manager = __esm({
  "../agent/dist/tools/core/file-operation-lock-manager.js"() {
    "use strict";

    init_common4();
    FileOperationLockManager = class {
      constructor() {
        this.lockedFiles = new Set();
        this.exclusiveLockActive = false;
        this.waitQueue = [];
        this.nextAcquisitionOrder = BigInt(0);
      }
      get activeFileOperationCount() {
        return this.lockedFiles.size;
      }
      async waitForLock(ctx, targetPath, options2) {
        if (ctx.signal.aborted) {
          throw new ToolCallAbortedError();
        }
        const needsToWait = this.exclusiveLockActive || this.lockedFiles.has(targetPath) || this.hasExclusiveWaiterAhead();
        if (needsToWait) {
          let wasGranted = false;
          await new Promise(resolve31 => {
            const wrappedResolve = () => {
              wasGranted = true;
              ctx.signal.removeEventListener("abort", onAbort);
              resolve31();
            };
            const onAbort = () => {
              const idx = this.waitQueue.findIndex(w2 => w2.type === "file" && w2.path === targetPath && w2.resolve === wrappedResolve);
              if (idx >= 0) {
                this.waitQueue.splice(idx, 1);
              }
              resolve31();
            };
            ctx.signal.addEventListener("abort", onAbort, {
              once: true
            });
            this.waitQueue.push({
              type: "file",
              path: targetPath,
              resolve: wrappedResolve
            });
          });
          if (ctx.signal.aborted) {
            if (wasGranted) {
              this.releaseFileLock(targetPath);
            }
            throw new ToolCallAbortedError();
          }
        } else {
          this.lockedFiles.add(targetPath);
        }
        let released = false;
        const dispose2 = () => {
          if (released) return;
          released = true;
          this.releaseFileLock(targetPath);
        };
        return {
          acquisitionOrder: options2?.trackAcquisitionOrder === true ? ++this.nextAcquisitionOrder : void 0,
          [Symbol.dispose]: dispose2
        };
      }
      async waitForExclusiveLock(ctx) {
        if (ctx.signal.aborted) {
          throw new ToolCallAbortedError();
        }
        const needsToWait = this.exclusiveLockActive || this.activeFileOperationCount > 0;
        if (needsToWait) {
          let wasGranted = false;
          await new Promise(resolve31 => {
            const wrappedResolve = () => {
              wasGranted = true;
              ctx.signal.removeEventListener("abort", onAbort);
              resolve31();
            };
            const onAbort = () => {
              const idx = this.waitQueue.findIndex(w2 => w2.type === "exclusive" && w2.resolve === wrappedResolve);
              if (idx >= 0) {
                this.waitQueue.splice(idx, 1);
              }
              resolve31();
            };
            ctx.signal.addEventListener("abort", onAbort, {
              once: true
            });
            this.waitQueue.push({
              type: "exclusive",
              resolve: wrappedResolve
            });
          });
          if (ctx.signal.aborted) {
            if (wasGranted) {
              this.releaseExclusiveLock();
            }
            throw new ToolCallAbortedError();
          }
        } else {
          this.exclusiveLockActive = true;
        }
        let released = false;
        const dispose2 = () => {
          if (released) return;
          released = true;
          this.releaseExclusiveLock();
        };
        return {
          [Symbol.dispose]: dispose2
        };
      }
      hasExclusiveWaiterAhead() {
        return this.waitQueue.some(w2 => w2.type === "exclusive");
      }
      releaseFileLock(pathKey) {
        this.lockedFiles.delete(pathKey);
        this.processQueue();
      }
      releaseExclusiveLock() {
        this.exclusiveLockActive = false;
        this.processQueue();
      }
      processQueue() {
        if (this.exclusiveLockActive) {
          return;
        }
        let i = 0;
        while (i < this.waitQueue.length) {
          const waiter = this.waitQueue[i];
          if (waiter.type === "exclusive") {
            if (i === 0 && this.activeFileOperationCount === 0) {
              this.exclusiveLockActive = true;
              this.waitQueue.shift();
              waiter.resolve();
            }
            return;
          }
          if (this.lockedFiles.has(waiter.path)) {
            i++;
            continue;
          }
          this.lockedFiles.add(waiter.path);
          this.waitQueue.splice(i, 1);
          waiter.resolve();
        }
      }
    };
  }
});
function recordKey(ctx, taskId) {
  const scope = getConversationId(ctx) ?? getConversationGroupId(ctx);
  if (scope === void 0) {
    return void 0;
  }
  return `${scope}:${taskId}`;
}
function evictOldest() {
  while (records.size > MAX_TRACKED_SHELLS) {
    const oldest = records.keys().next().value;
    if (oldest === void 0) {
      return;
    }
    records.delete(oldest);
  }
}
function recordBackgroundShellStarted(ctx, info2) {
  const key = recordKey(ctx, String(info2.shellId));
  if (key !== void 0) {
    records.set(key, {
      ...info2,
      exitReported: false
    });
    evictOldest();
  }
  logger63.info(ctx, "agent.background_shell_started", {
    event: "agent.background_shell_started",
    shell_id: info2.shellId,
    pid: info2.pid,
    conversation_id: info2.conversationId,
    tool_call_id: info2.toolCallId,
    has_output_notification: info2.hasOutputNotification,
    source: info2.source
  });
}
function recordBackgroundShellExited(ctx, taskId, outcome) {
  const id = taskId.trim();
  if (id.length === 0) {
    return;
  }
  const key = recordKey(ctx, id);
  let record3 = key === void 0 ? void 0 : records.get(key);
  if (record3?.exitReported === true) {
    return;
  }
  if (record3 === void 0) {
    const parsedShellId = Number(id);
    record3 = {
      shellId: Number.isFinite(parsedShellId) ? parsedShellId : void 0,
      pid: void 0,
      conversationId: void 0,
      toolCallId: void 0,
      hasOutputNotification: void 0,
      source: void 0,
      exitReported: false
    };
    if (key !== void 0) {
      records.set(key, record3);
      evictOldest();
    }
  }
  record3.exitReported = true;
  logger63.info(ctx, "agent.background_shell_exited", {
    event: "agent.background_shell_exited",
    shell_id: record3.shellId,
    pid: record3.pid,
    conversation_id: record3.conversationId,
    tool_call_id: record3.toolCallId,
    has_output_notification: record3.hasOutputNotification,
    source: record3.source,
    exit_code: outcome.exitCode,
    aborted: outcome.aborted,
    reason: outcome.aborted ? "aborted" : "exited"
  });
}
var logger63, MAX_TRACKED_SHELLS, records;
var init_background_shell_lifecycle = __esm({
  "../agent/dist/tools/core/shell/background-shell-lifecycle.js"() {
    "use strict";

    init_dist();
    init_request_id();
    logger63 = createLogger("tools/shell/background-shell-lifecycle");
    MAX_TRACKED_SHELLS = 4096;
    records = new Map();
  }
});
async function reactivatePausedGoalForTurn(ctx, stateHandler, onStateUpdate) {
  const current = stateHandler.goalState;
  if (current === void 0 || current.status !== GoalStatus.PAUSED) {
    return;
  }
  const resumed = current.clone();
  resumed.status = GoalStatus.ACTIVE;
  resumed.idleContinuationsWithoutToolCalls = 0;
  Object.assign(resumed, goalClockOnActivation(resumed, Date.now()));
  stateHandler.setGoalState(resumed);
  await onStateUpdate(ctx, await stateHandler.computeNewStructure(ctx));
}
var init_reactivate_paused_goal = __esm({
  "../agent/dist/actions/reactivate-paused-goal.js"() {
    "use strict";

    init_dist7();
    init_goal_tool_pb();
  }
});
function metricTags(config2) {
  return {
    arm: config2.arm,
    threshold_tokens: String(config2.thresholdTokens),
    delay_calls: String(config2.delayCalls)
  };
}
function recordLongReasoningReminderLifecycle(ctx, config2, event) {
  lifecycle.increment(ctx, 1, {
    event,
    ...metricTags(config2)
  });
}
function advanceLongReasoningReminder(config2, pending, reasoningTokens) {
  const opportunity = reasoningTokens !== void 0;
  const crossedThreshold = opportunity && Number.isFinite(reasoningTokens) && reasoningTokens >= config2.thresholdTokens;
  if (pending !== void 0) {
    return {
      nextPending: {
        remainingDelayCalls: Math.max(0, pending.remainingDelayCalls - 1)
      },
      opportunity,
      scheduled: false,
      coalesced: crossedThreshold && config2.enabled
    };
  }
  if (!config2.enabled || !crossedThreshold) {
    return {
      nextPending: void 0,
      opportunity,
      scheduled: false,
      coalesced: false
    };
  }
  return {
    nextPending: {
      remainingDelayCalls: config2.delayCalls
    },
    opportunity,
    scheduled: true,
    coalesced: false
  };
}
function recordLongReasoningReminderOpportunity(ctx, config2, reasoningTokens) {
  recordLongReasoningReminderLifecycle(ctx, config2, "opportunity");
  observedReasoningTokens.histogram(ctx, reasoningTokens, {
    arm: config2.arm
  });
}
var lifecycle, observedReasoningTokens;
var init_long_reasoning_reminder = __esm({
  "../agent/dist/long-reasoning-reminder.js"() {
    "use strict";

    init_dist4();
    lifecycle = createCounter("agent.long_reasoning_reminder.lifecycle", {
      description: "Lifecycle transitions for the delayed long-reasoning reminder experiment",
      labelNames: ["event", "arm", "threshold_tokens", "delay_calls"]
    });
    observedReasoningTokens = createHistogram("agent.long_reasoning_reminder.reasoning_tokens", {
      description: "Per-call hidden reasoning tokens at eligible experiment opportunities",
      labelNames: ["arm"]
    });
  }
});
function withholdLoopingOutboundToolArgs(ctx, policy, toolName, argsStream) {
  if (policy?.responseAction !== "retry_once" || policy.isOutboundMessageTool === void 0 || !policy.isOutboundMessageTool(toolName)) {
    return argsStream;
  }
  const caller = getAgentLoopRuntime(ctx);
  return (async function* () {
    const args = new JsonStringContentStream();
    const detector = new SingleMessageLoopDetector2();
    for await (const chunk of argsStream) {
      if (detector.addText({
        newText: args.push(chunk),
        caller
      })) {
        const singleLine2 = detector.getSingleLineLoopInfo();
        throw new AgentLoopError({
          loopType: "singleMessage",
          loopKind: singleLine2 !== null ? "single_message_single_line" : "single_message_multi_line",
          repetitions: singleLine2?.repetitions ?? detector.getMultiLineLoopInfo()?.repetitions ?? 0,
          period: singleLine2?.period
        });
      }
      yield chunk;
    }
  })();
}
var init_outbound_message_loop = __esm({
  "../agent/dist/loop-detection/outbound-message-loop.js"() {
    "use strict";

    init_agent_loop_runtime();
    init_agent_loop_detector();
    init_json_string_content_stream();
  }
});
var ToolStep, toolStepKey;
var init_tool_step = __esm({
  "../agent/dist/shims/tool-step.js"() {
    "use strict";

    init_dist();
    ToolStep = class {
      constructor() {
        this.calls = [];
        this.settleReminders = new Map();
      }
      track(toolCallId, toolName, execution, isFailure = () => false) {
        const call = {
          toolCallId,
          toolName,
          done: false,
          failed: false,
          settled: execution.then(value => {
            call.done = true;
            call.failed = isFailure(value);
          }, () => {
            call.done = true;
            call.failed = true;
          })
        };
        this.calls.push(call);
      }
      async waitForEarlierCalls(toolCallId, maxWaitMs, options2) {
        const earlier = this.earlierCalls(toolCallId, options2?.toolNames);
        if (earlier === void 0) return void 0;
        const running = earlier.filter(call => !call.done);
        if (running.length === 0) {
          if (options2?.includeSettled !== true || earlier.length === 0) return void 0;
          return {
            waitedOn: earlier.map(call => call.toolName),
            settled: true,
            waitMs: 0
          };
        }
        const startMs = Date.now();
        let timer2;
        const settled = await Promise.race([Promise.all(running.map(call => call.settled)).then(() => true), new Promise(resolve31 => {
          timer2 = setTimeout(() => resolve31(false), maxWaitMs);
        })]);
        clearTimeout(timer2);
        return {
          waitedOn: running.map(call => call.toolName),
          settled,
          waitMs: Date.now() - startMs
        };
      }
      async earlierCallsSettled(toolCallId, toolNames2) {
        const earlier = this.earlierCalls(toolCallId, toolNames2) ?? [];
        await Promise.all(earlier.map(call => call.settled));
        return earlier.map(call => call.toolCallId);
      }
      failedCalls() {
        return this.calls.filter(call => call.failed).map(call => call.toolCallId);
      }
      remindOnSettle(toolCallId, reminder) {
        this.settleReminders.set(toolCallId, reminder);
      }
      takeSettledReminders() {
        const bodies = new Map();
        for (const [toolCallId, reminder] of this.settleReminders) {
          const body = reminder();
          if (body !== void 0) bodies.set(toolCallId, body);
        }
        this.settleReminders.clear();
        return bodies;
      }
      earlierCalls(toolCallId, toolNames2) {
        const index = this.calls.findIndex(call => call.toolCallId === toolCallId);
        if (index === -1) return void 0;
        return this.calls.slice(0, index).filter(call => toolNames2?.has(call.toolName) ?? true);
      }
    };
    toolStepKey = createKey(Symbol.for("@anysphere/agent/toolStep"), void 0);
  }
});
function withModelStreamChunkObserver(ctx, observer) {
  return ctx.with(modelStreamChunkObserverKey, observer);
}
function createIdleModelSamplePreempter(signal, cancel) {
  const policy = signal?.idleModelSamplePreemption;
  if (signal === void 0 || policy === void 0 || policy.graceMs < 0) {
    return void 0;
  }
  return new IdleModelSamplePreempter({
    signal,
    policy,
    cancel
  });
}
var modelStreamChunkObserverKey, IDLE_ENDING_CHUNK_TYPES, THINKING_CHUNK_TYPES, STEER_IDLE_SAMPLE_PREEMPTED_REASON, IdleModelSamplePreempter;
var init_steer_idle_sample_preemption = __esm({
  "../agent/dist/steer-idle-sample-preemption.js"() {
    "use strict";

    init_dist();
    modelStreamChunkObserverKey = createKey(Symbol("modelStreamChunkObserver"), void 0);
    IDLE_ENDING_CHUNK_TYPES = new Set(["text-delta", "tool-call-streaming-start", "tool-call-delta", "tool-call"]);
    THINKING_CHUNK_TYPES = new Set(["reasoning", "reasoning-signature", "redacted-reasoning"]);
    STEER_IDLE_SAMPLE_PREEMPTED_REASON = "steer_preempted_idle_sample";
    IdleModelSamplePreempter = class {
      constructor(options2) {
        this.options = options2;
        this.idle = true;
        this.sawThinking = false;
        this.stopped = false;
        this.didPreempt = false;
        this.now = options2.now ?? (() => Date.now());
        this.setTimer = options2.setTimer ?? ((fn, ms2) => setTimeout(fn, ms2));
        this.clearTimer = options2.clearTimer ?? (handle => clearTimeout(handle));
        this.startedAtMs = this.now();
      }
      get preempted() {
        return this.didPreempt;
      }
      get preemptedAfterMs() {
        return this.didPreempt ? this.now() - this.startedAtMs : void 0;
      }
      get phase() {
        return this.sawThinking ? "thinking" : "no_output";
      }
      start() {
        if (this.stopped) {
          return;
        }
        this.unsubscribe = this.options.signal.onUserInjectionAdmitted(() => this.arm());
        if (this.options.signal.hasPendingUserInjections()) {
          this.arm();
        }
      }
      observeChunk(type2) {
        if (THINKING_CHUNK_TYPES.has(type2)) {
          this.sawThinking = true;
          return;
        }
        if (this.idle && IDLE_ENDING_CHUNK_TYPES.has(type2)) {
          this.idle = false;
          this.disarm();
        }
      }
      stop() {
        if (this.stopped) {
          return;
        }
        this.stopped = true;
        this.disarm();
        this.unsubscribe?.();
        this.unsubscribe = void 0;
      }
      arm() {
        if (this.stopped || !this.idle || this.didPreempt || this.timer !== void 0) {
          return;
        }
        const pendingSinceMs = this.options.policy.pendingSinceMs();
        const waitedMs = pendingSinceMs === void 0 ? 0 : Math.max(0, this.now() - pendingSinceMs);
        const delayMs = Math.max(0, this.options.policy.graceMs - waitedMs);
        this.timer = this.setTimer(() => {
          this.timer = void 0;
          this.fire();
        }, delayMs);
      }
      disarm() {
        if (this.timer !== void 0) {
          this.clearTimer(this.timer);
          this.timer = void 0;
        }
      }
      fire() {
        if (this.stopped || !this.idle || this.didPreempt || !this.options.signal.hasPendingUserInjections()) {
          return;
        }
        this.didPreempt = true;
        this.options.cancel({
          intentional: true,
          reason: STEER_IDLE_SAMPLE_PREEMPTED_REASON
        });
      }
    };
  }
});
function identifier(value) {
  return typeof value === "string" && IDENTIFIER.test(value) ? value : void 0;
}
function declaredTelemetryName(error3) {
  return identifier(error3.constructor?.telemetryName);
}
function errorClassName(error3) {
  const declared = declaredTelemetryName(error3);
  if (declared !== void 0) {
    return declared;
  }
  if (error3 instanceof ConnectError) {
    return "ConnectError";
  }
  for (const [builtIn, name17] of BUILT_IN_ERROR_CLASSES) {
    if (error3 instanceof builtIn) {
      return name17;
    }
  }
  return "Error";
}
function errorNameTag(error3) {
  return declaredTelemetryName(error3) ?? identifier(error3.name) ?? "Error";
}
var IDENTIFIER, BUILT_IN_ERROR_CLASSES;
var init_error_class_name = __esm({
  "../agent/dist/telemetry/error-class-name.js"() {
    "use strict";

    init_esm3();
    IDENTIFIER = /^[A-Za-z_$][\w$]{0,63}$/;
    BUILT_IN_ERROR_CLASSES = [...(typeof DOMException === "function" ? [[DOMException, "DOMException"]] : []), [AggregateError, "AggregateError"], [EvalError, "EvalError"], [RangeError, "RangeError"], [ReferenceError, "ReferenceError"], [SyntaxError, "SyntaxError"], [TypeError, "TypeError"], [URIError, "URIError"]];
  }
});
function toolCallAuditOutcomeOf(error3) {
  if (typeof error3 !== "object" || error3 === null) return void 0;
  const outcome = error3.toolCallAuditOutcome;
  return outcome === "denied" || outcome === "cancelled" ? outcome : void 0;
}
function toolCallTransientKindOf(error3) {
  if (typeof error3 !== "object" || error3 === null) return void 0;
  const kind = error3.toolCallTransientKind;
  return typeof kind === "string" ? kind : void 0;
}
function toolCallFailureDetailLogFields(error3) {
  if (typeof error3 !== "object" || error3 === null) return {};
  const detail = error3.toolCallFailureDetail;
  if (typeof detail !== "object" || detail === null) return {};
  return {
    ...(typeof detail.kind === "string" ? {
      failureKind: detail.kind
    } : {}),
    ...(typeof detail.cause === "string" ? {
      failureCause: detail.cause
    } : {}),
    ...(typeof detail.waitedMs === "number" && Number.isFinite(detail.waitedMs) ? {
      failureWaitedMs: detail.waitedMs
    } : {})
  };
}
function toolCallErrorClassOf(error3) {
  if (error3 instanceof DeferredInteractionResponseError) {
    return TOOL_CALL_EVENT_DEFERRED_ERROR_CLASS;
  }
  return error3 instanceof Error ? errorClassName(error3) : TOOL_CALL_EVENT_UNKNOWN_ERROR_CLASS;
}
function measureRenderedToolResult(rendered) {
  let resultChars = 0;
  let resultImages = 0;
  for (const part of rendered.content) {
    if (part.type === "text") {
      resultChars += part.text.length;
    } else if (part.type === "image") {
      resultImages += 1;
    }
  }
  return {
    resultChars,
    resultImages
  };
}
function recordToolCallSettled(recorder, ctx, observation) {
  try {
    recorder.recordToolCall(ctx, observation);
  } catch {}
}
function toToolCallEvent(ctx, observation, step) {
  const conversationId = ctx.get(conversationIdKey);
  const subagentType = ctx.get(subagentTypeKey);
  const parentRequestId = ctx.get(parentRequestIdKey);
  const rootParentRequestId = ctx.get(rootParentRequestIdKey);
  const parentAgentToolCallId = ctx.get(parentAgentToolCallIdKey);
  const requestId = ctx.get(requestIdKey);
  return {
    ...(conversationId !== void 0 ? {
      conversationId
    } : {}),
    ...(subagentType !== void 0 ? {
      subagentType
    } : {}),
    ...(parentRequestId !== void 0 ? {
      parentRequestId
    } : {}),
    ...(rootParentRequestId !== void 0 ? {
      rootParentRequestId
    } : {}),
    ...(parentAgentToolCallId !== void 0 ? {
      parentAgentToolCallId
    } : {}),
    ...(requestId !== void 0 ? {
      requestId
    } : {}),
    ...(step.invocationId !== void 0 ? {
      invocationId: step.invocationId
    } : {}),
    ...(step.modelId !== void 0 ? {
      modelId: step.modelId
    } : {}),
    ...observation
  };
}
function createToolCallEventMiddleware(options2) {
  return executor => ({
    appendMessages(messages) {
      executor.appendMessages(messages);
      return this;
    },
    getMessages() {
      return executor.getMessages();
    },
    getState() {
      return executor.getState();
    },
    clearMessages() {
      executor.clearMessages();
    },
    executeToolStream(ctx, state, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook) {
      const tracker = new ToolCallStepTracker(options2);
      const result = executor.executeToolStream(ctx.with(toolCallEventRecorderKey, tracker), state, interactionHandler, tools, extraT, recordToolCallResult, descriptionProps, firstToolCallHook);
      tracker.attachStep(result);
      return result;
    },
    executeModelStreamOnly(ctx, state, interactionHandler, tools, descriptionProps, firstToolCallHook) {
      return executor.executeModelStreamOnly(ctx, state, interactionHandler, tools, descriptionProps, firstToolCallHook);
    },
    stream(ctx, invocationId, tools, options3) {
      return executor.stream(ctx, invocationId, tools, options3);
    },
    async runWithToolCallEventRecorder(ctx, fn) {
      const tracker = new ToolCallStepTracker(options2);
      try {
        return await fn(ctx.with(toolCallEventRecorderKey, tracker));
      } finally {
        tracker.endStep(getInvocationId(ctx));
      }
    }
  });
}
var TOOL_CALL_EVENT_DEFERRED_ERROR_CLASS, TOOL_CALL_EVENT_RESULT_ERROR_CLASS, TOOL_CALL_EVENT_TOOL_NOT_FOUND_ERROR_CLASS, TOOL_CALL_EVENT_UNKNOWN_ERROR_CLASS, toolCallEventRecorderKey, ToolCallStepTracker;
var init_tool_call_events = __esm({
  "../agent/dist/telemetry/tool-call-events.js"() {
    "use strict";

    init_dist7();
    init_dist();
    init_invocation_id();
    init_request_id();
    init_error_class_name();
    TOOL_CALL_EVENT_DEFERRED_ERROR_CLASS = "DeferredInteractionResponseError";
    TOOL_CALL_EVENT_RESULT_ERROR_CLASS = "tool_result_error";
    TOOL_CALL_EVENT_TOOL_NOT_FOUND_ERROR_CLASS = "tool_not_found";
    TOOL_CALL_EVENT_UNKNOWN_ERROR_CLASS = "Error";
    toolCallEventRecorderKey = createKey(Symbol("toolCallEventRecorder"), void 0);
    ToolCallStepTracker = class {
      constructor(options2) {
        this.options = options2;
        this.pending = [];
        this.stepEnded = false;
      }
      recordToolCall(ctx, observation) {
        if (observation.errorClass === TOOL_CALL_EVENT_DEFERRED_ERROR_CLASS) {
          return;
        }
        this.pending.push({
          ctx,
          observation
        });
        this.flush();
      }
      attachStep(result) {
        result.invocationId.then(id => {
          this.invocationId = id;
        }, () => void 0);
        result.response.then(() => this.endStep(), () => this.endStep());
      }
      endStep(invocationId) {
        if (invocationId !== void 0) this.invocationId = invocationId;
        this.stepEnded = true;
        this.flush();
      }
      flush() {
        if (!this.stepEnded || this.pending.length === 0) {
          return;
        }
        const modelId = this.options.getModelId?.();
        const batch = this.pending.splice(0).map(({
          ctx,
          observation
        }) => toToolCallEvent(ctx, observation, {
          invocationId: this.invocationId,
          modelId
        }));
        try {
          this.options.onEvents(batch);
        } catch {}
      }
    };
  }
});
function getToolOwnerTeam(toolIdentifier) {
  return BUILT_IN_TOOL_OWNER_TEAMS.get(toolIdentifier) ?? "agent-quality";
}
var TOOL_OWNER_TEAM_MAP, BUILT_IN_TOOL_OWNER_TEAMS;
var init_all_tools = __esm({
  "../agent/dist/tools/all-tools.js"() {
    "use strict";

    TOOL_OWNER_TEAM_MAP = {
      ANTHROPIC_COMPUTER_USE: "async",
      GEMINI_COMPUTER_USE: "async",
      OPENAI_COMPUTER_USE: "async",
      CODE_LINEAGE: "core",
      RECORD_SCREEN: "async",
      REFLECT: "async",
      REFLECT_GENERAL: "async",
      REPLACE_ENV: "async",
      SETUP_VM_ENVIRONMENT: "async",
      BLAME_BY_FILE_PATH_BUGBOT: "bugbot",
      GREP_BUGBOT: "bugbot",
      LS_BUGBOT: "bugbot",
      READ_BUGBOT: "bugbot",
      FINISH_AND_REPORT_BUGS: "bugbot",
      REPORT_BUG: "bugbot",
      REPORT_BUGFIX_RESULTS: "bugbot",
      PR_MANAGEMENT: "async",
      FETCH_CLOUD_AGENT_DATA: "async",
      PLATFORM_ACTION: "async",
      PI_BASH: "data-infra",
      PI_EDIT: "data-infra",
      PI_FIND: "data-infra",
      PI_GREP: "data-infra",
      PI_LS: "data-infra",
      PI_READ: "data-infra",
      PI_WRITE: "data-infra",
      APPLY_PATCH: "agent-quality",
      ASK_QUESTION: "agent-quality",
      AWAIT: "agent-quality",
      CREATE_PLAN: "agent-quality",
      CREATE_PLAN_V2: "agent-quality",
      CREATE_GOAL: "agent-quality",
      COMMUNICATE_UPDATE: "async",
      SEND_FINAL_SUMMARY: "async",
      SEND_MESSAGE: "async",
      SEND_TO_USER: "agent-quality",
      CREATE_TASK: "async",
      DELETE: "agent-quality",
      EDIT_NOTEBOOK: "agent-quality",
      FETCH: "agent-quality",
      FETCH_MCP_RESOURCE: "connectors-manager",
      GENERATE_IMAGE: "agent-quality",
      GENERATE_VIDEO: "agent-quality",
      GET_MCP_TOOLS: "connectors-manager",
      GET_PR_CODE_TOUR: "async",
      GLOB: "agent-quality",
      GREP: "agent-quality",
      LIST_MCP_RESOURCES: "connectors-manager",
      LS: "agent-quality",
      MCP: "connectors-manager",
      MCP_AUTH: "connectors-manager",
      MINI_SWE_AGENT_BASH: "data-infra",
      CONNECT_SCM: "bugbot",
      MOCK_READ_LINTS: "agent-quality",
      MULTI_STR_REPLACE: "agent-quality",
      READ: "agent-quality",
      READ_LINTS: "agent-quality",
      SEMANTIC_SEARCH: "agent-quality",
      SEARCH_CONVERSATIONS: "agent-quality",
      SET_ACTIVE_BRANCH: "agent-quality",
      SEND_TO_TASK: "async",
      SHELL: "agent-quality",
      STR_REPLACE: "agent-quality",
      SWITCH_MODE: "agent-quality",
      TASK: "agent-quality",
      CLOUD_AGENT: "async",
      TODO_WRITE: "agent-quality",
      RECORD_CI_INVESTIGATION_FINDINGS: "async",
      UPDATE_PR_CODE_TOUR: "async",
      UPDATE_GOAL: "agent-quality",
      WEB_FETCH: "agent-quality",
      WEB_SEARCH: "agent-quality",
      X_SEARCH: "agent-quality",
      WRITE_CANVAS: "extensibility",
      READ_CANVAS: "extensibility",
      WRITE: "agent-quality",
      BROWSER_NAVIGATE: "async",
      BROWSER_SNAPSHOT: "async",
      BROWSER_TAKE_SCREENSHOT: "async",
      BROWSER_WAIT_FOR_LOAD: "async",
      BROWSER_CLICK: "async",
      BROWSER_TYPE: "async",
      BROWSER_FILL: "async",
      BROWSER_SECURE_FILL: "async",
      BROWSER_SELECT_OPTION: "async",
      BROWSER_PRESS_KEY: "async",
      BROWSER_SCROLL: "async",
      BROWSER_DRAG: "async",
      BROWSER_HIGHLIGHT: "async",
      BROWSER_GET_BOUNDING_BOX: "async",
      BROWSER_MOUSE_CLICK_XY: "async",
      BROWSER_TABS: "async",
      BROWSER_CDP: "async",
      BROWSER_LOCK: "async",
      BROWSER_UNLOCK: "async",
      DESKTOP_EXECUTOR: "async",
      REQUEST_USER_HELP: "async",
      REQUEST_BOX_HELP: "async",
      REQUEST_USER_FORM: "async",
      REQUEST_VIRTUAL_CARD: "async",
      UPLOAD_FILE: "async",
      DOWNLOAD_FILE: "async",
      SEND_FEEDBACK: "async",
      CHECK_SUBSCRIPTION_USAGE: "async",
      OFFER_TEAM_ACCESS: "async",
      OFFER_SLACK_CONNECT: "async",
      REQUEST_SCM_CONNECT: "async",
      REQUEST_ONEPASSWORD_CONNECT: "async",
      SET_ONEPASSWORD_PREFERENCE: "async",
      SET_STATUS: "async",
      CLEAR_STATUS: "async",
      SEARCH_MCP_SERVERS: "connectors-manager",
      INSTALL_MCP_SERVER: "connectors-manager",
      ENABLE_TEAM_MCP_SERVER: "connectors-manager",
      ADD_MCP_SERVER: "connectors-manager",
      UNINSTALL_MCP_SERVER: "connectors-manager",
      SEARCH_PLUGINS: "extensibility",
      GET_PLUGIN: "extensibility",
      INSTALL_PLUGIN: "extensibility",
      UNINSTALL_PLUGIN: "extensibility",
      GET_MCP_SERVER_STATUS: "connectors-manager",
      SET_MCP_INSTRUCTIONS: "connectors-manager",
      RESTART_MCP_SERVERS: "connectors-manager",
      AUTHENTICATE_MCP_SERVER: "connectors-manager",
      REMOVE_MCP_ACCOUNT: "connectors-manager",
      RENAME_MCP_ACCOUNT: "connectors-manager",
      LIST_CREDENTIALS: "extensibility",
      FILL_CREDENTIAL: "extensibility",
      LIST_AVAILABLE_SECURE_VALUES: "async",
      CHECK_SUBAGENT: "async",
      MESSAGE_SUBAGENT: "async",
      STOP_SUBAGENT: "async",
      READ_AGENT_ACTIVITY: "async",
      LIST_MACHINES: "async",
      COPY_TO_BOX: "async",
      COPY_FROM_BOX: "async",
      WAKE_PARENT: "async",
      FETCH_CONNECTED_ACTIVITY: "async",
      FIND_IMESSAGE_CHATS: "async",
      CHAT_ITEMS: "async",
      SEARCH_IMESSAGES: "async",
      IMESSAGE_ACTIVITY: "async",
      FETCH_IMESSAGE_ATTACHMENT: "async",
      SEND_IMESSAGE: "async",
      CHECK_IMESSAGE_PERMISSIONS: "async",
      FIND_CONTACTS: "async"
    };
    BUILT_IN_TOOL_OWNER_TEAMS = new Map(Object.entries(TOOL_OWNER_TEAM_MAP));
  }
});
function renderToolSystemReminderBlocks(reminders) {
  if (reminders === void 0) {
    return [];
  }
  return reminders.flatMap(reminder => {
    const block = renderSystemReminderBlock(reminder);
    return block === void 0 ? [] : [block];
  });
}
function foldSystemRemindersIntoContent(result) {
  const blocks = renderToolSystemReminderBlocks(result.systemReminders);
  if (blocks.length === 0) {
    if (result.systemReminders === void 0) {
      return result;
    }
    const {
      systemReminders: _dropped,
      ...rest
    } = result;
    return rest;
  }
  const suffix = blocks.join(SYSTEM_REMINDER_SEPARATOR);
  const content = [...result.content];
  const lastTextIndex = content.findLastIndex(part => part.type === "text");
  if (lastTextIndex === -1) {
    content.push({
      type: "text",
      text: suffix
    });
  } else {
    const lastText = content[lastTextIndex];
    if (lastText?.type === "text") {
      content[lastTextIndex] = {
        type: "text",
        text: `${lastText.text}${SYSTEM_REMINDER_SEPARATOR}${suffix}`
      };
    }
  }
  return {
    content,
    isError: result.isError
  };
}
function appendSystemReminderToToolResultMessage(message, reminder) {
  const block = renderSystemReminderBlock(reminder);
  if (block === void 0 || message.role !== "tool") {
    return message;
  }
  return {
    ...message,
    content: message.content.map(part => part.type !== "tool-result" ? part : {
      ...part,
      result: typeof part.result === "string" ? `${part.result}
${block}` : part.result ?? block,
      experimental_content: [...(part.experimental_content ?? []), {
        type: "text",
        text: block
      }]
    })
  };
}
var SYSTEM_REMINDER_SEPARATOR;
var init_tool_result_system_reminders = __esm({
  "../agent/dist/tools/tool-result-system-reminders.js"() {
    "use strict";

    init_dist20();
    SYSTEM_REMINDER_SEPARATOR = "\n\n";
  }
});
function isRecord5(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function loggableKeys(keys) {
  const loggable = keys.filter(key => LOGGABLE_KEY.test(key));
  return {
    keys: loggable.slice(0, MAX_LOGGED_KEYS).join(","),
    unlogged: keys.length - loggable.length
  };
}
function nestedArgumentsType(value) {
  if (value === null) return "null";
  return Array.isArray(value) ? "array" : typeof value;
}
function nestedArgumentsFields(args) {
  if (!Object.hasOwn(args, "arguments")) return {};
  const nested = args.arguments;
  if (!isRecord5(nested)) {
    return {
      nestedArguments: nestedArgumentsType(nested)
    };
  }
  return {
    nestedArguments: "object",
    nestedKeys: loggableKeys(Object.keys(nested)).keys
  };
}
function objectShape(args) {
  const keys = Object.keys(args);
  if (keys.length === 0) return {
    kind: "empty_object",
    keyCount: 0
  };
  const logged = loggableKeys(keys);
  return {
    kind: "object",
    keyCount: keys.length,
    keys: logged.keys,
    ...(logged.unlogged > 0 ? {
      unloggedKeys: logged.unlogged
    } : {}),
    ...nestedArgumentsFields(args)
  };
}
function parseRecord(text4) {
  try {
    const parsed = JSON.parse(text4);
    return isRecord5(parsed) ? parsed : void 0;
  } catch {
    return void 0;
  }
}
function textShape(text4) {
  if (text4.trim() === "") return {
    kind: "empty_text",
    textLength: text4.length
  };
  const parsed = parseRecord(text4);
  return parsed === void 0 ? {
    kind: "text",
    textLength: text4.length
  } : {
    ...objectShape(parsed),
    textLength: text4.length
  };
}
function describeToolCallArgumentShape(args) {
  if (isRecord5(args)) return objectShape(args);
  if (Array.isArray(args)) return {
    kind: "array",
    keyCount: args.length
  };
  if (typeof args === "string") return textShape(args);
  return {
    kind: "other"
  };
}
async function settledArgs(fallback3, completed) {
  if (completed === void 0) return fallback3;
  let timer2;
  const timeout2 = new Promise(resolve31 => {
    timer2 = setTimeout(() => resolve31(fallback3), COMPLETED_ARGS_WAIT_MS);
  });
  try {
    return await Promise.race([completed.catch(() => fallback3), timeout2]);
  } finally {
    clearTimeout(timer2);
  }
}
async function invalidArgsLogFields({
  classification,
  args,
  completedArgs
}) {
  if (classification !== "invalid_args") return {};
  return {
    argumentShape: describeToolCallArgumentShape(await settledArgs(args, completedArgs))
  };
}
var LOGGABLE_KEY, MAX_LOGGED_KEYS, COMPLETED_ARGS_WAIT_MS;
var init_tool_call_argument_shape = __esm({
  "../agent/dist/tool-call-argument-shape.js"() {
    "use strict";

    LOGGABLE_KEY = /^[A-Za-z_$@][A-Za-z0-9_.$@-]{0,63}$/;
    MAX_LOGGED_KEYS = 25;
    COMPLETED_ARGS_WAIT_MS = 50;
  }
});
function getToolResultsCompletedBeforeDeferral(error3) {
  return completedToolResultsByDeferredError.get(error3) ?? [];
}
function failedBeforeAnyToolExecution(error3) {
  return error3 instanceof Error && streamErrorsBeforeToolExecution.has(error3);
}
function hasCustomToolFormat(tool) {
  return tool !== void 0 && "customToolFormat" in tool && tool.customToolFormat !== void 0;
}
function isJsonText(text4) {
  try {
    JSON.parse(text4);
    return true;
  } catch {
    return false;
  }
}
function auditOutcomeField(error3) {
  const auditOutcome = toolCallAuditOutcomeOf(error3);
  return auditOutcome === void 0 ? {} : {
    auditOutcome
  };
}
function conversationStateOpsInReplayOrder(toolCallResults) {
  return toolCallResults.flatMap(result => result.stateOps ?? []);
}
function collectRawErrorMessages(error3) {
  const messages = [];
  const queue = [error3];
  const seen = new Set();
  while (queue.length > 0) {
    const current = queue.shift();
    if (current === void 0 || seen.has(current)) {
      continue;
    }
    seen.add(current);
    if (current instanceof Error) {
      if (current.message.length > 0) {
        messages.push(truncateOutput(current.message, RAW_ERROR_MESSAGE_CHARACTER_BUDGET, true).output);
      }
      const cause = current.cause;
      if (cause !== void 0) {
        queue.push(cause);
      }
    }
  }
  return Array.from(new Set(messages));
}